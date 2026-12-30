import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, AlertCircle, RotateCcw, ArrowUp, Send } from 'lucide-react';
import { weddingConfig } from '../config/weddingConfig';
import { LotusFlourish, PeacockFeatherCrest, TempleArchDivider, VelEmblem } from './SacredMotifs';

interface RsvpSubmission {
  fullName: string;
  email: string;
  phone: string;
  attending: 'yes' | 'no';
  guestCount: number;
  selectedEvents: string[];
  blessingNote: string;
  submittedAt: string;
}

const RSVP_STORAGE_KEY = 'tamil_royal_wedding_rsvp_v1';

interface FamilyRsvpThankYouProps {
  onReplayIntro: () => void;
}

export const FamilyRsvpThankYou: React.FC<FamilyRsvpThankYouProps> = ({ onReplayIntro }) => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [attending, setAttending] = useState<'yes' | 'no'>('yes');
  const [guestCount, setGuestCount] = useState(2);
  const [selectedEvents, setSelectedEvents] = useState<string[]>(
    weddingConfig.events.map((e) => e.id)
  );
  const [blessingNote, setBlessingNote] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [savedRsvp, setSavedRsvp] = useState<RsvpSubmission | null>(null);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(RSVP_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as RsvpSubmission;
        if (parsed && parsed.fullName) {
          setSavedRsvp(parsed);
        }
      }
    } catch {
      // Ignore malformed storage
    }
  }, []);

  const toggleEvent = (eventId: string) => {
    setSelectedEvents((prev) =>
      prev.includes(eventId) ? prev.filter((id) => id !== eventId) : [...prev, eventId]
    );
  };

  const validate = (): boolean => {
    const nextErrors: Record<string, string> = {};
    if (!fullName.trim() || fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name (at least 2 characters).';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.trim() || !emailPattern.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    const phoneDigits = phone.replace(/\D/g, '');
    if (!phone.trim() || phoneDigits.length < 7) {
      nextErrors.phone = 'Please enter a valid contact phone number.';
    }
    if (attending === 'yes') {
      if (guestCount < 1 || guestCount > 15) {
        nextErrors.guestCount = 'Please enter between 1 and 15 guests.';
      }
      if (selectedEvents.length === 0) {
        nextErrors.selectedEvents = 'Please select at least one ceremony you plan to attend.';
      }
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const submission: RsvpSubmission = {
      fullName: fullName.trim(),
      email: email.trim(),
      phone: phone.trim(),
      attending,
      guestCount: attending === 'yes' ? guestCount : 0,
      selectedEvents: attending === 'yes' ? selectedEvents : [],
      blessingNote: blessingNote.trim(),
      submittedAt: new Date().toLocaleDateString(undefined, {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
      }),
    };

    try {
      window.localStorage.setItem(RSVP_STORAGE_KEY, JSON.stringify(submission));
    } catch {
      // Non-fatal if storage restricted
    }
    setSavedRsvp(submission);
  };

  const handleResetRsvp = () => {
    if (savedRsvp) {
      setFullName(savedRsvp.fullName);
      setEmail(savedRsvp.email);
      setPhone(savedRsvp.phone);
      setAttending(savedRsvp.attending);
      setGuestCount(savedRsvp.guestCount || 1);
      setSelectedEvents(
        savedRsvp.selectedEvents.length
          ? savedRsvp.selectedEvents
          : weddingConfig.events.map((e) => e.id)
      );
      setBlessingNote(savedRsvp.blessingNote);
    }
    setSavedRsvp(null);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {/* Section 10: Family Invitation Message */}
      <section
        id="family-message"
        className="relative bg-[#0B4F6C] text-[#FAF5EB] py-20 sm:py-24 overflow-hidden"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_50%,rgba(212,175,55,0.14),transparent_55%)]"
        />
        <div className="relative z-10 max-w-4xl mx-auto px-5 sm:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65 }}
          >
            <p className="text-xs tracking-[0.22em] text-[#F3D578] font-medium">
              10. Family Invitation · குடும்பத்தினர் அழைப்பு
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#FAF5EB] text-balance">
              {weddingConfig.familyMessage.heading}
            </h2>

            <TempleArchDivider className="w-56 h-8 mx-auto my-6" />

            <p className="text-base sm:text-lg italic text-[#F7D6D0]">
              {weddingConfig.familyMessage.salutation}
            </p>
            <p className="mt-4 text-base sm:text-lg text-[#FAF5EB]/90 leading-relaxed max-w-2xl mx-auto">
              {weddingConfig.familyMessage.message}
            </p>

            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-2xl mx-auto">
              <div className="rounded-xl border border-[#D4AF37]/35 bg-[#062D3E]/70 px-6 py-5">
                <p className="text-xs tracking-[0.18em] text-[#F3D578]">Bride’s Family</p>
                <p className="mt-2 font-display text-base sm:text-lg text-[#FAF5EB]">
                  {weddingConfig.familyMessage.brideFamilySignature}
                </p>
              </div>
              <div className="rounded-xl border border-[#D4AF37]/35 bg-[#062D3E]/70 px-6 py-5">
                <p className="text-xs tracking-[0.18em] text-[#F3D578]">Groom’s Family</p>
                <p className="mt-2 font-display text-base sm:text-lg text-[#FAF5EB]">
                  {weddingConfig.familyMessage.groomFamilySignature}
                </p>
              </div>
            </div>

            <p className="mt-6 text-xs sm:text-sm text-[#F3D578]/85">
              Hospitality Desk · {weddingConfig.familyMessage.hostsContactPlaceholder}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Section 11: RSVP Form with Validation */}
      <section
        id="rsvp"
        className="relative bg-[#FAF5EB] text-[#2D0711] py-20 sm:py-28 border-b border-[#D4AF37]/20"
      >
        <div className="max-w-3xl mx-auto px-5 sm:px-8">
          <div className="text-center">
            <p className="text-xs tracking-[0.22em] text-[#9E781E] font-semibold">
              11. Kindly Respond · வருகை உறுதிப்படுத்தல்
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#4A0E1C] text-balance">
              RSVP for the Wedding Celebrations
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#2D0711]/75">
              Kindly share your attendance details so our families can warmly prepare your welcome and dining arrangements.
            </p>
            <LotusFlourish className="w-36 h-8 mx-auto mt-4" />
          </div>

          <div className="mt-10 rounded-2xl border border-[#D4AF37]/40 bg-[#F3EBDC] p-6 sm:p-10 shadow-[0_16px_44px_rgba(74,14,28,0.06)]">
            {savedRsvp ? (
              <div className="text-center py-4">
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-[#1B5E4A]/15 text-[#1B5E4A]">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="mt-4 font-display text-2xl font-semibold text-[#4A0E1C]">
                  Thank You, {savedRsvp.fullName}
                </h3>
                <p className="mt-2 text-sm sm:text-base text-[#2D0711]/85">
                  {savedRsvp.attending === 'yes'
                    ? `Your RSVP for ${savedRsvp.guestCount} ${
                        savedRsvp.guestCount === 1 ? 'guest' : 'guests'
                      } has been recorded.`
                    : 'Your warm wishes and response have been recorded.'}
                </p>
                {savedRsvp.blessingNote && (
                  <p className="mt-4 italic text-sm text-[#4A0E1C]/85 max-w-lg mx-auto">
                    “{savedRsvp.blessingNote}”
                  </p>
                )}
                <p className="mt-3 text-xs text-[#2D0711]/65">
                  Saved on {savedRsvp.submittedAt} · {savedRsvp.email}
                </p>

                <button
                  type="button"
                  onClick={handleResetRsvp}
                  className="mt-7 inline-flex items-center gap-2 rounded-full border border-[#4A0E1C]/40 bg-[#FAF5EB] px-6 py-2.5 text-xs font-semibold tracking-wider text-[#4A0E1C] transition hover:bg-[#4A0E1C] hover:text-[#F3D578] cursor-pointer focus-visible:outline-2 focus-visible:outline-[#4A0E1C]"
                >
                  Edit RSVP Details
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="rsvp-name"
                      className="block text-xs font-semibold tracking-wider text-[#4A0E1C] mb-1.5"
                    >
                      Full Name *
                    </label>
                    <input
                      id="rsvp-name"
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Enter your full name"
                      aria-invalid={Boolean(errors.fullName)}
                      className="w-full rounded-xl border border-[#D4AF37]/45 bg-[#FAF5EB] px-4 py-3 text-sm text-[#2D0711] placeholder:text-[#2D0711]/40 focus:border-[#4A0E1C] focus:outline-none"
                    />
                    {errors.fullName && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#9E1C28]">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.fullName}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="rsvp-email"
                      className="block text-xs font-semibold tracking-wider text-[#4A0E1C] mb-1.5"
                    >
                      Email Address *
                    </label>
                    <input
                      id="rsvp-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      aria-invalid={Boolean(errors.email)}
                      className="w-full rounded-xl border border-[#D4AF37]/45 bg-[#FAF5EB] px-4 py-3 text-sm text-[#2D0711] placeholder:text-[#2D0711]/40 focus:border-[#4A0E1C] focus:outline-none"
                    />
                    {errors.email && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#9E1C28]">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.email}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="rsvp-phone"
                      className="block text-xs font-semibold tracking-wider text-[#4A0E1C] mb-1.5"
                    >
                      Phone Number *
                    </label>
                    <input
                      id="rsvp-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98765 43210"
                      aria-invalid={Boolean(errors.phone)}
                      className="w-full rounded-xl border border-[#D4AF37]/45 bg-[#FAF5EB] px-4 py-3 text-sm text-[#2D0711] placeholder:text-[#2D0711]/40 focus:border-[#4A0E1C] focus:outline-none"
                    />
                    {errors.phone && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#9E1C28]">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.phone}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <span className="block text-xs font-semibold tracking-wider text-[#4A0E1C] mb-1.5">
                      Will You Attend? *
                    </span>
                    <div className="grid grid-cols-2 gap-2.5">
                      <button
                        type="button"
                        onClick={() => setAttending('yes')}
                        className={`py-3 px-3 rounded-xl text-xs font-semibold border transition cursor-pointer ${
                          attending === 'yes'
                            ? 'border-[#4A0E1C] bg-[#4A0E1C] text-[#F3D578]'
                            : 'border-[#D4AF37]/40 bg-[#FAF5EB] text-[#2D0711]/80 hover:border-[#4A0E1C]/50'
                        }`}
                      >
                        Joyfully Accepts
                      </button>
                      <button
                        type="button"
                        onClick={() => setAttending('no')}
                        className={`py-3 px-3 rounded-xl text-xs font-semibold border transition cursor-pointer ${
                          attending === 'no'
                            ? 'border-[#4A0E1C] bg-[#4A0E1C] text-[#F3D578]'
                            : 'border-[#D4AF37]/40 bg-[#FAF5EB] text-[#2D0711]/80 hover:border-[#4A0E1C]/50'
                        }`}
                      >
                        Send Blessings
                      </button>
                    </div>
                  </div>
                </div>

                {attending === 'yes' && (
                  <>
                    <div>
                      <label
                        htmlFor="rsvp-guests"
                        className="block text-xs font-semibold tracking-wider text-[#4A0E1C] mb-1.5"
                      >
                        Number of Guests (including you)
                      </label>
                      <input
                        id="rsvp-guests"
                        type="number"
                        min={1}
                        max={15}
                        value={guestCount}
                        onChange={(e) => setGuestCount(Number(e.target.value))}
                        className="w-32 rounded-xl border border-[#D4AF37]/45 bg-[#FAF5EB] px-4 py-2.5 text-sm text-[#2D0711] tabular-nums focus:border-[#4A0E1C] focus:outline-none"
                      />
                      {errors.guestCount && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#9E1C28]">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{errors.guestCount}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <span className="block text-xs font-semibold tracking-wider text-[#4A0E1C] mb-2">
                        Ceremonies Attending *
                      </span>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        {weddingConfig.events.map((event) => {
                          const checked = selectedEvents.includes(event.id);
                          return (
                            <label
                              key={event.id}
                              className={`flex items-start gap-2.5 rounded-xl border p-3 text-xs cursor-pointer transition ${
                                checked
                                  ? 'border-[#4A0E1C] bg-[#FAF5EB] text-[#4A0E1C]'
                                  : 'border-[#D4AF37]/30 bg-[#FAF5EB]/60 text-[#2D0711]/75'
                              }`}
                            >
                              <input
                                type="checkbox"
                                checked={checked}
                                onChange={() => toggleEvent(event.id)}
                                className="mt-0.5 accent-[#4A0E1C]"
                              />
                              <span className="font-medium leading-snug">{event.name}</span>
                            </label>
                          );
                        })}
                      </div>
                      {errors.selectedEvents && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#9E1C28]">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{errors.selectedEvents}</span>
                        </p>
                      )}
                    </div>
                  </>
                )}

                <div>
                  <label
                    htmlFor="rsvp-note"
                    className="block text-xs font-semibold tracking-wider text-[#4A0E1C] mb-1.5"
                  >
                    Blessings, Travel Note, or Dietary Preference
                  </label>
                  <textarea
                    id="rsvp-note"
                    rows={3}
                    value={blessingNote}
                    onChange={(e) => setBlessingNote(e.target.value)}
                    placeholder="Share a warm blessing for the couple or any dietary/arrival note..."
                    className="w-full rounded-xl border border-[#D4AF37]/45 bg-[#FAF5EB] px-4 py-3 text-sm text-[#2D0711] placeholder:text-[#2D0711]/40 focus:border-[#4A0E1C] focus:outline-none"
                  />
                </div>

                <div className="pt-2 flex justify-center">
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2.5 rounded-full border border-[#D4AF37] bg-[#4A0E1C] px-8 py-3.5 text-sm font-semibold tracking-wider text-[#F3D578] shadow-md transition hover:bg-[#26060E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4A0E1C] whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    <span>Confirm RSVP</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Section 12: Thank You Section & Quiet Footer */}
      <footer
        id="thank-you"
        className="relative bg-[#1D040B] text-[#FAF5EB] pt-20 pb-12 overflow-hidden"
      >
        <div className="max-w-4xl mx-auto px-5 sm:px-8 text-center">
          <div className="flex items-center justify-center gap-4 mb-5">
            <PeacockFeatherCrest className="w-16 h-16 -rotate-12 opacity-80 animate-feather-sway" />
            <VelEmblem className="w-10 h-20" />
            <PeacockFeatherCrest className="w-16 h-16 rotate-12 opacity-80 animate-feather-sway" />
          </div>

          <p className="text-xs sm:text-sm tracking-[0.22em] text-[#F3D578]">
            12. {weddingConfig.thankYou.tamilBlessing}
          </p>
          <h2 className="mt-3 font-display text-2xl sm:text-4xl font-semibold text-[#FAF5EB] text-balance">
            {weddingConfig.thankYou.heading}
          </h2>
          <p className="mt-4 text-sm sm:text-base text-[#FAF5EB]/80 max-w-xl mx-auto leading-relaxed">
            {weddingConfig.thankYou.message}
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={onReplayIntro}
              className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/50 bg-[#2D0711] px-6 py-2.5 text-xs font-semibold tracking-wider text-[#F3D578] transition hover:border-[#F3D578] hover:bg-[#4A0E1C] cursor-pointer focus-visible:outline-2 focus-visible:outline-[#F3D578] whitespace-nowrap shrink-0"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Replay Opening Sequence</span>
            </button>

            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/30 bg-transparent px-6 py-2.5 text-xs font-semibold tracking-wider text-[#FAF5EB]/85 transition hover:border-[#F3D578] hover:text-[#F3D578] cursor-pointer focus-visible:outline-2 focus-visible:outline-[#F3D578] whitespace-nowrap shrink-0"
            >
              <ArrowUp className="w-3.5 h-3.5" />
              <span>Back to Top</span>
            </button>
          </div>

          <div className="mt-14 pt-6 border-t border-[#D4AF37]/20 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#FAF5EB]/60">
            <span>
              {weddingConfig.couple.bride.name} &amp; {weddingConfig.couple.groom.name}
            </span>
            <span>{weddingConfig.date.displayDate}</span>
          </div>
        </div>
      </footer>
    </>
  );
};
