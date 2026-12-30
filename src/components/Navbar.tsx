import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { weddingConfig } from '../config/weddingConfig';

const NAV_LINKS = [
  { label: 'Blessings', href: '#divine-blessings' },
  { label: 'Couple', href: '#bride-groom' },
  { label: 'Events', href: '#events' },
  { label: 'Venue', href: '#venue' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Wishes', href: '#wishes' },
];

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-30 transition-colors duration-300 ${
        scrolled
          ? 'bg-[#26060E]/96 border-b border-[#D4AF37]/25 text-[#FAF5EB] shadow-md'
          : 'bg-gradient-to-b from-[#19040A]/85 to-transparent text-[#FAF5EB]'
      }`}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-8 px-5 sm:px-8 h-16">
        {/* Zone 1: Single-line Wordmark */}
        <a
          href="#welcome"
          className="font-display text-base sm:text-lg font-semibold tracking-wider text-[#F3D578] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#F3D578] rounded"
        >
          {weddingConfig.siteTitle}
        </a>

        {/* Zone 2: 5 concise single-line text links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#FAF5EB]/85"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 hover:text-[#F3D578] transition-colors whitespace-nowrap shrink-0 after:absolute after:left-0 after:bottom-0 after:h-[1px] after:w-0 after:bg-[#F3D578] after:transition-all hover:after:w-full focus-visible:outline-2 focus-visible:outline-[#F3D578] rounded"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Menu Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#rsvp"
            className="hidden sm:inline-flex items-center justify-center rounded-full border border-[#D4AF37] bg-[#D4AF37] px-5 py-2 text-xs font-semibold tracking-wider text-[#26060E] transition hover:bg-[#F3D578] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F3D578] whitespace-nowrap shrink-0"
          >
            RSVP Now
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-full border border-[#D4AF37]/40 bg-[#26060E]/70 text-[#F3D578] cursor-pointer focus-visible:outline-2 focus-visible:outline-[#F3D578]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
            aria-label="Mobile navigation"
            className="md:hidden bg-[#26060E]/98 border-b border-[#D4AF37]/30 px-6 py-5"
          >
            <div className="flex flex-col gap-3">
              {[
                { label: 'Welcome Invitation', href: '#welcome' },
                { label: 'Divine Blessings', href: '#divine-blessings' },
                { label: 'Bride & Groom', href: '#bride-groom' },
                { label: 'Malai Mattru Ritual', href: '#malai-mattru' },
                { label: 'Our Story', href: '#our-story' },
                { label: 'Events & Muhurtham', href: '#events' },
                { label: 'Venue & Maps', href: '#venue' },
                { label: 'Photo Gallery', href: '#gallery' },
                { label: 'Guestbook Wishes', href: '#wishes' },
                { label: 'Family Message', href: '#family-message' },
                { label: 'RSVP Form', href: '#rsvp' },
              ].map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={handleLinkClick}
                  className="py-2 text-base font-medium text-[#FAF5EB] hover:text-[#F3D578] border-b border-[#D4AF37]/15 last:border-b-0 transition-colors"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
};
