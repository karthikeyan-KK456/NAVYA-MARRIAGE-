import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  limit,
  onSnapshot,
  query,
  serverTimestamp,
  where,
  Timestamp,
} from 'firebase/firestore';
import { onAuthStateChanged, signInWithPopup, signOut, User } from 'firebase/auth';
import {
  Heart,
  Send,
  LogIn,
  LogOut,
  Trash2,
  CheckCircle2,
  AlertCircle,
  MessageSquareHeart,
} from 'lucide-react';
import {
  auth,
  db,
  googleProvider,
  handleFirestoreError,
  HOST_ADMIN_EMAIL,
  OperationType,
} from '../firebase';
import { LotusFlourish, PeacockFeatherCrest } from './SacredMotifs';
import { ErrorBoundary } from './ErrorBoundary';

const RELATIONSHIPS = [
  "Bride's Family",
  "Groom's Family",
  'Friend',
  'Elder & Well-Wisher',
  'Colleague',
] as const;

const CATEGORIES = ['Blessings', 'Congrats', 'Advice', 'Celebration'] as const;

type WishRelationship = (typeof RELATIONSHIPS)[number];
type WishCategory = (typeof CATEGORIES)[number];

interface GuestWish {
  id: string;
  authorUid: string;
  authorName: string;
  relationship: WishRelationship;
  blessingCategory: WishCategory;
  message: string;
  isPublic: boolean;
  createdAtMs: number;
  createdAtLabel: string;
}

const MAX_AUTHOR_NAME = 60;
const MIN_AUTHOR_NAME = 2;
const MAX_MESSAGE = 500;
const MIN_MESSAGE = 5;

function formatTimestamp(raw: unknown): { ms: number; label: string } {
  if (raw instanceof Timestamp) {
    const date = raw.toDate();
    return {
      ms: date.getTime(),
      label: date.toLocaleDateString(undefined, {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }),
    };
  }
  return { ms: Date.now(), label: 'Just now' };
}

const GuestbookInner: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [wishes, setWishes] = useState<GuestWish[]>([]);
  const [loadingWishes, setLoadingWishes] = useState(true);
  const [activeFilter, setActiveFilter] = useState<'All' | WishCategory>('All');

  // Form state
  const [authorName, setAuthorName] = useState('');
  const [relationship, setRelationship] = useState<WishRelationship>("Bride's Family");
  const [blessingCategory, setBlessingCategory] = useState<WishCategory>('Blessings');
  const [message, setMessage] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [authError, setAuthError] = useState<string | null>(null);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (nextUser) => {
      setUser(nextUser);
      setAuthReady(true);
      if (nextUser?.displayName) {
        setAuthorName((prev) => prev || nextUser.displayName!.slice(0, MAX_AUTHOR_NAME));
      }
    });
    return unsubscribe;
  }, []);

  // Bounded live public guestbook listener (no composite index required — sorted client-side)
  useEffect(() => {
    const wishesPath = 'wishes';
    const q = query(
      collection(db, wishesPath),
      where('isPublic', '==', true),
      limit(50)
    );

    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const loaded: GuestWish[] = snapshot.docs.map((snap) => {
          const data = snap.data();
          const { ms, label } = formatTimestamp(data.createdAt);
          return {
            id: snap.id,
            authorUid: String(data.authorUid ?? ''),
            authorName: String(data.authorName ?? 'Guest'),
            relationship: (RELATIONSHIPS.includes(data.relationship)
              ? data.relationship
              : 'Friend') as WishRelationship,
            blessingCategory: (CATEGORIES.includes(data.blessingCategory)
              ? data.blessingCategory
              : 'Blessings') as WishCategory,
            message: String(data.message ?? ''),
            isPublic: Boolean(data.isPublic),
            createdAtMs: ms,
            createdAtLabel: label,
          };
        });
        loaded.sort((a, b) => b.createdAtMs - a.createdAtMs);
        setWishes(loaded);
        setLoadingWishes(false);
      },
      (error) => {
        setLoadingWishes(false);
        handleFirestoreError(error, OperationType.LIST, wishesPath);
      }
    );

    return unsubscribe;
  }, []);

  const filteredWishes = useMemo(() => {
    if (activeFilter === 'All') return wishes;
    return wishes.filter((wish) => wish.blessingCategory === activeFilter);
  }, [wishes, activeFilter]);

  const isHostAdmin = Boolean(user?.emailVerified && user.email === HOST_ADMIN_EMAIL);

  const handleSignIn = async () => {
    setAuthError(null);
    try {
      await signInWithPopup(auth, googleProvider);
    } catch {
      setAuthError('Google sign-in was cancelled or blocked. Please try again.');
    }
  };

  const handleSignOut = async () => {
    setConfirmDeleteId(null);
    await signOut(auth);
  };

  const handleSubmitWish = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    setSubmitSuccess(false);

    if (!user || !user.emailVerified) {
      setFormError('Please sign in with a verified Google account to post your wish.');
      return;
    }

    const cleanName = authorName.trim();
    const cleanMessage = message.trim();

    if (cleanName.length < MIN_AUTHOR_NAME || cleanName.length > MAX_AUTHOR_NAME) {
      setFormError(`Please enter a name between ${MIN_AUTHOR_NAME} and ${MAX_AUTHOR_NAME} characters.`);
      return;
    }
    if (cleanMessage.length < MIN_MESSAGE || cleanMessage.length > MAX_MESSAGE) {
      setFormError(`Please write a message between ${MIN_MESSAGE} and ${MAX_MESSAGE} characters.`);
      return;
    }

    setIsSubmitting(true);
    try {
      await addDoc(collection(db, 'wishes'), {
        authorUid: user.uid,
        authorName: cleanName,
        relationship,
        blessingCategory,
        message: cleanMessage,
        isPublic: true,
        createdAt: serverTimestamp(),
      });
      setMessage('');
      setSubmitSuccess(true);
    } catch (error) {
      setFormError('Unable to post your blessing right now. Please try again.');
      handleFirestoreError(error, OperationType.CREATE, 'wishes');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDeleteWish = async (wishId: string) => {
    setDeletingId(wishId);
    try {
      await deleteDoc(doc(db, 'wishes', wishId));
      setConfirmDeleteId(null);
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, `wishes/${wishId}`);
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8">
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        className="text-center max-w-2xl mx-auto"
      >
        <div className="flex items-center justify-center gap-3 mb-2">
          <PeacockFeatherCrest className="w-9 h-9 -rotate-12 opacity-75 animate-feather-sway" />
          <p className="text-xs tracking-[0.22em] text-[#9E781E] font-semibold">
            Wishes Wall · வாழ்த்து மடல்
          </p>
          <PeacockFeatherCrest className="w-9 h-9 rotate-12 opacity-75 animate-feather-sway" />
        </div>
        <h2 className="mt-1 font-display text-3xl sm:text-4xl font-semibold text-[#4A0E1C] text-balance">
          Guestbook Wishes &amp; Blessings
        </h2>
        <p className="mt-3 text-sm sm:text-base text-[#2D0711]/75">
          Share your heartfelt blessings, advice, and warm congratulations for Navya Shri.S &amp; Bhuvaneshwaran.M.
        </p>
        <LotusFlourish className="w-36 h-8 mx-auto mt-4" />
      </motion.div>

      <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
        {/* Left: Wish Composer */}
        <motion.div
          initial={{ opacity: 0, x: -18 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-5 rounded-2xl border border-[#D4AF37]/45 bg-[#F3EBDC] p-6 sm:p-7 shadow-[0_14px_40px_rgba(74,14,28,0.06)]"
        >
          <div className="flex items-center justify-between gap-3 mb-5">
            <h3 className="font-display text-xl font-semibold text-[#4A0E1C]">
              Leave a Blessing
            </h3>
            {authReady && user && (
              <button
                type="button"
                onClick={handleSignOut}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#0B4F6C] hover:text-[#4A0E1C] cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Sign Out</span>
              </button>
            )}
          </div>

          {!authReady ? (
            <p className="text-sm text-[#2D0711]/70 py-6 text-center">Preparing guestbook...</p>
          ) : !user ? (
            <div className="rounded-xl border border-[#D4AF37]/30 bg-[#FAF5EB] p-6 text-center">
              <MessageSquareHeart className="w-9 h-9 text-[#9E781E] mx-auto mb-3" />
              <p className="text-sm text-[#2D0711]/85 leading-relaxed">
                Sign in with Google to add your personal blessing directly to our shared family guestbook wall.
              </p>
              {authError && (
                <p className="mt-3 text-xs text-[#9E1C28] flex items-center justify-center gap-1.5">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                  <span>{authError}</span>
                </p>
              )}
              <button
                type="button"
                onClick={handleSignIn}
                className="mt-5 inline-flex items-center justify-center gap-2 rounded-full border border-[#4A0E1C] bg-[#4A0E1C] px-6 py-2.5 text-xs font-semibold tracking-wider text-[#F3D578] transition-colors hover:bg-[#26060E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4A0E1C] cursor-pointer"
              >
                <LogIn className="w-4 h-4" />
                <span>Sign in with Google</span>
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmitWish} noValidate className="space-y-4">
              <div>
                <label
                  htmlFor="wish-author-name"
                  className="block text-xs font-semibold tracking-wider text-[#4A0E1C] mb-1.5"
                >
                  Your Name or Family *
                </label>
                <input
                  id="wish-author-name"
                  type="text"
                  maxLength={MAX_AUTHOR_NAME}
                  value={authorName}
                  onChange={(e) => setAuthorName(e.target.value)}
                  placeholder="e.g., Ramesh & Family"
                  className="w-full rounded-xl border border-[#D4AF37]/45 bg-[#FAF5EB] px-4 py-2.5 text-sm text-[#2D0711] placeholder:text-[#2D0711]/40 focus:border-[#4A0E1C] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label
                    htmlFor="wish-relationship"
                    className="block text-xs font-semibold tracking-wider text-[#4A0E1C] mb-1.5"
                  >
                    Relationship
                  </label>
                  <select
                    id="wish-relationship"
                    value={relationship}
                    onChange={(e) => setRelationship(e.target.value as WishRelationship)}
                    className="w-full rounded-xl border border-[#D4AF37]/45 bg-[#FAF5EB] px-3 py-2.5 text-sm text-[#2D0711] focus:border-[#4A0E1C] focus:outline-none"
                  >
                    {RELATIONSHIPS.map((rel) => (
                      <option key={rel} value={rel}>
                        {rel}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="wish-category"
                    className="block text-xs font-semibold tracking-wider text-[#4A0E1C] mb-1.5"
                  >
                    Wish Type
                  </label>
                  <select
                    id="wish-category"
                    value={blessingCategory}
                    onChange={(e) => setBlessingCategory(e.target.value as WishCategory)}
                    className="w-full rounded-xl border border-[#D4AF37]/45 bg-[#FAF5EB] px-3 py-2.5 text-sm text-[#2D0711] focus:border-[#4A0E1C] focus:outline-none"
                  >
                    {CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label
                    htmlFor="wish-message"
                    className="text-xs font-semibold tracking-wider text-[#4A0E1C]"
                  >
                    Blessing or Message *
                  </label>
                  <span className="text-[11px] text-[#2D0711]/55 tabular-nums">
                    {message.length}/{MAX_MESSAGE}
                  </span>
                </div>
                <textarea
                  id="wish-message"
                  rows={4}
                  maxLength={MAX_MESSAGE}
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    if (submitSuccess) setSubmitSuccess(false);
                  }}
                  placeholder="Write your warm wishes for Navya Shri.S & Bhuvaneshwaran.M..."
                  className="w-full rounded-xl border border-[#D4AF37]/45 bg-[#FAF5EB] px-4 py-3 text-sm text-[#2D0711] placeholder:text-[#2D0711]/40 focus:border-[#4A0E1C] focus:outline-none"
                />
              </div>

              {formError && (
                <p className="flex items-start gap-1.5 text-xs text-[#9E1C28]">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                  <span>{formError}</span>
                </p>
              )}

              {submitSuccess && (
                <p className="flex items-center gap-1.5 text-xs text-[#1B5E4A] font-medium">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>Your blessing has been posted to the Wishes Wall.</span>
                </p>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full inline-flex items-center justify-center gap-2 rounded-full border border-[#D4AF37] bg-[#4A0E1C] px-6 py-3 text-xs font-semibold tracking-wider text-[#F3D578] transition-colors hover:bg-[#26060E] disabled:opacity-60 cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" />
                <span>{isSubmitting ? 'Posting Wish...' : 'Post Blessing'}</span>
              </button>
            </form>
          )}
        </motion.div>

        {/* Right: Live Shared Wishes Wall */}
        <div className="lg:col-span-7">
          {/* Category Filter Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
            <div
              role="tablist"
              aria-label="Filter guestbook wishes"
              className="flex flex-wrap items-center gap-2"
            >
              {(['All', ...CATEGORIES] as const).map((cat) => {
                const active = activeFilter === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveFilter(cat)}
                    className={`relative px-3.5 py-1.5 rounded-full text-xs font-medium tracking-wider transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'text-[#F3D578]'
                        : 'border border-[#D4AF37]/35 bg-[#F3EBDC] text-[#2D0711]/80 hover:border-[#D4AF37]'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="wish-filter-indicator"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                        className="absolute inset-0 rounded-full bg-[#4A0E1C]"
                      />
                    )}
                    <span className="relative z-10">{cat}</span>
                  </button>
                );
              })}
            </div>

            <span className="text-xs text-[#0B4F6C] font-semibold tabular-nums">
              {filteredWishes.length} {filteredWishes.length === 1 ? 'wish' : 'wishes'}
            </span>
          </div>

          {loadingWishes ? (
            <div className="rounded-2xl border border-[#D4AF37]/30 bg-[#F3EBDC]/60 p-10 text-center text-sm text-[#2D0711]/70">
              Loading blessings...
            </div>
          ) : filteredWishes.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-[#D4AF37]/50 bg-[#F3EBDC]/60 p-10 text-center">
              <Heart className="w-8 h-8 text-[#9E781E]/75 mx-auto mb-3" />
              <p className="font-display text-lg font-semibold text-[#4A0E1C]">
                {activeFilter === 'All'
                  ? 'Be the First to Leave a Blessing'
                  : `No ${activeFilter} Wishes Yet`}
              </p>
              <p className="mt-2 text-sm text-[#2D0711]/75 max-w-md mx-auto">
                Sign in with Google on the left to share your heartfelt message for Navya Shri.S &amp; Bhuvaneshwaran.M.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-h-[540px] overflow-y-auto pr-1">
              <AnimatePresence>
                {filteredWishes.map((wish, idx) => {
                  const canDelete = Boolean(
                    user?.emailVerified && (user.uid === wish.authorUid || isHostAdmin)
                  );
                  const isConfirming = confirmDeleteId === wish.id;

                  return (
                    <motion.article
                      key={wish.id}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ duration: 0.3, delay: Math.min(idx * 0.04, 0.2) }}
                      className="flex flex-col justify-between rounded-2xl border border-[#D4AF37]/35 bg-[#F3EBDC] p-5 shadow-sm transition-[border-color,box-shadow] hover:border-[#D4AF37]/75 hover:shadow-[0_12px_28px_rgba(74,14,28,0.08)]"
                    >
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <span className="text-[11px] font-semibold tracking-wider text-[#0B4F6C] uppercase">
                            {wish.blessingCategory}
                          </span>
                          {canDelete && (
                            <div className="flex items-center gap-1.5">
                              {isConfirming ? (
                                <>
                                  <button
                                    type="button"
                                    disabled={deletingId === wish.id}
                                    onClick={() => handleDeleteWish(wish.id)}
                                    className="text-[11px] font-semibold text-[#9E1C28] hover:underline cursor-pointer"
                                  >
                                    {deletingId === wish.id ? 'Removing...' : 'Confirm'}
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => setConfirmDeleteId(null)}
                                    className="text-[11px] text-[#2D0711]/60 hover:text-[#2D0711] cursor-pointer"
                                  >
                                    Cancel
                                  </button>
                                </>
                              ) : (
                                <button
                                  type="button"
                                  onClick={() => setConfirmDeleteId(wish.id)}
                                  aria-label={`Delete wish from ${wish.authorName}`}
                                  className="text-[#2D0711]/45 hover:text-[#9E1C28] transition-colors cursor-pointer"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              )}
                            </div>
                          )}
                        </div>

                        <p className="mt-3 text-sm text-[#2D0711]/90 leading-relaxed whitespace-pre-line">
                          “{wish.message}”
                        </p>
                      </div>

                      <div className="mt-4 pt-3 border-t border-[#D4AF37]/25 flex items-center justify-between gap-2">
                        <div className="min-w-0">
                          <p className="font-display text-sm font-semibold text-[#4A0E1C] truncate">
                            {wish.authorName}
                          </p>
                          <p className="text-[11px] text-[#9E781E]">{wish.relationship}</p>
                        </div>
                        <span className="text-[11px] text-[#2D0711]/55 shrink-0">
                          {wish.createdAtLabel}
                        </span>
                      </div>
                    </motion.article>
                  );
                })}
              </AnimatePresence>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export const GuestbookWishesSection: React.FC = () => {
  return (
    <section
      id="wishes"
      className="relative overflow-hidden bg-[#FAF5EB] text-[#2D0711] py-20 sm:py-28 border-b border-[#D4AF37]/20"
    >
      <ErrorBoundary fallbackTitle="Guestbook Wishes Wall is temporarily unavailable">
        <GuestbookInner />
      </ErrorBoundary>
    </section>
  );
};
