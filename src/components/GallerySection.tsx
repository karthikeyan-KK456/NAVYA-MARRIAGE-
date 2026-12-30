import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, Expand } from 'lucide-react';
import { weddingConfig, GalleryItem } from '../config/weddingConfig';
import { KolamMandala, LotusFlourish } from './SacredMotifs';

const CATEGORIES = ['All', 'Sanctum', 'Mandapam', 'Traditions', 'Portrait Slot'] as const;

export const GallerySection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<(typeof CATEGORIES)[number]>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const items: GalleryItem[] =
    selectedCategory === 'All'
      ? weddingConfig.gallery
      : weddingConfig.gallery.filter((item) => item.category === selectedCategory);

  const openLightbox = (idx: number) => setLightboxIndex(idx);
  const closeLightbox = useCallback(() => setLightboxIndex(null), []);

  const showPrev = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev - 1 + items.length) % items.length
    );
  }, [items.length]);

  const showNext = useCallback(() => {
    setLightboxIndex((prev) => (prev === null ? null : (prev + 1) % items.length));
  }, [items.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex, closeLightbox, showPrev, showNext]);

  const activeItem = lightboxIndex !== null ? items[lightboxIndex] : null;

  return (
    <section
      id="gallery"
      className="relative overflow-hidden bg-[#F3EBDC] text-[#2D0711] py-20 sm:py-28 border-b border-[#D4AF37]/20"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none hidden lg:block absolute -right-24 -bottom-24 opacity-20 contain-paint"
      >
        <KolamMandala className="w-80 h-80 animate-mandala-slow" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-2xl mx-auto"
        >
          <p className="text-xs tracking-[0.22em] text-[#9E781E] font-semibold">
            09. Photo Gallery · நிழற்படத் தொகுப்பு
          </p>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#4A0E1C] text-balance">
            Sacred Traditions &amp; Royal Portraits
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#2D0711]/75">
            Curated temple imagery showcasing our South Indian wedding heritage.
          </p>
          <LotusFlourish className="w-36 h-8 mx-auto mt-4" />
        </motion.div>

        {/* Animated Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter gallery by category"
          className="mt-9 flex flex-wrap items-center justify-center gap-2"
        >
          {CATEGORIES.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => {
                  setSelectedCategory(category);
                  setLightboxIndex(null);
                }}
                className={`relative px-4 py-2 rounded-full text-xs font-medium tracking-wider transition whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#4A0E1C] ${
                  isActive
                    ? 'text-[#F3D578]'
                    : 'bg-[#FAF5EB] text-[#2D0711]/80 border border-[#D4AF37]/30 hover:border-[#D4AF37]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="gallery-filter-pill"
                    transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-[#4A0E1C] shadow-sm"
                  />
                )}
                <span className="relative z-10">{category}</span>
              </button>
            );
          })}
        </div>

        {/* Gallery Grid */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {items.map((item, idx) => (
            <motion.button
              key={`${selectedCategory}-${item.id}`}
              type="button"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              whileHover={{ y: -5 }}
              transition={{ duration: 0.35, delay: Math.min(idx * 0.04, 0.2), ease: [0.16, 1, 0.3, 1] }}
              onClick={() => openLightbox(idx)}
              aria-label={`Open ${item.caption} in lightbox`}
              className="group relative flex flex-col text-left rounded-2xl border border-[#D4AF37]/35 bg-[#FAF5EB] overflow-hidden shadow-sm transition-[border-color,box-shadow] hover:border-[#D4AF37] hover:shadow-[0_18px_40px_rgba(74,14,28,0.12)] focus-visible:outline-2 focus-visible:outline-[#4A0E1C] cursor-pointer"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#26060E]/10">
                <img
                  src={item.src}
                  alt={item.alt}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#19040A]/55 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <span className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-[#26060E]/90 text-[#F3D578] border border-[#D4AF37]/70 shadow-lg transform scale-90 group-hover:scale-100 transition-transform duration-300">
                    <Expand className="w-4 h-4" />
                  </span>
                </div>
              </div>

              <div className="p-4">
                <p className="text-[11px] text-[#0B4F6C] font-semibold tracking-wider">
                  {item.category}
                </p>
                <p className="mt-1 text-sm font-medium text-[#4A0E1C] line-clamp-2">
                  {item.caption}
                </p>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal with Spring Motion */}
      <AnimatePresence>
        {activeItem && lightboxIndex !== null && (
          <motion.div
            key="gallery-lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.caption}
            onClick={closeLightbox}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#140207]/96 p-4 sm:p-8"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ type: 'spring', stiffness: 320, damping: 28 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl flex flex-col items-center"
            >
              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Close lightbox"
                className="self-end mb-3 inline-flex items-center justify-center w-11 h-11 rounded-full border border-[#D4AF37]/50 bg-[#26060E] text-[#FAF5EB] hover:text-[#F3D578] cursor-pointer focus-visible:outline-2 focus-visible:outline-[#F3D578]"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="relative w-full overflow-hidden rounded-2xl border border-[#D4AF37]/40 bg-[#1F040C]">
                <motion.img
                  key={activeItem.id}
                  initial={{ opacity: 0.4, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3 }}
                  src={activeItem.src}
                  alt={activeItem.alt}
                  referrerPolicy="no-referrer"
                  className="w-full max-h-[72vh] object-contain mx-auto"
                />

                {items.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={showPrev}
                      aria-label="Previous photo"
                      className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-11 h-11 rounded-full border border-[#D4AF37]/50 bg-[#26060E]/80 text-[#F3D578] hover:bg-[#4A0E1C] cursor-pointer focus-visible:outline-2 focus-visible:outline-[#F3D578]"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <button
                      type="button"
                      onClick={showNext}
                      aria-label="Next photo"
                      className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-11 h-11 rounded-full border border-[#D4AF37]/50 bg-[#26060E]/80 text-[#F3D578] hover:bg-[#4A0E1C] cursor-pointer focus-visible:outline-2 focus-visible:outline-[#F3D578]"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </>
                )}
              </div>

              <div className="mt-4 text-center text-[#FAF5EB]">
                <p className="font-display text-base sm:text-lg text-[#F3D578]">
                  {activeItem.caption}
                </p>
                <p className="mt-1 text-xs text-[#FAF5EB]/70 tabular-nums">
                  {lightboxIndex + 1} of {items.length} · {activeItem.category}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
