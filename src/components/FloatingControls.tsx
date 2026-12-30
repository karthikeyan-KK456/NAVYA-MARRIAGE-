import React, { useState, useEffect } from 'react';
import { Volume2, VolumeX, ArrowUp } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface FloatingControlsProps {
  isMusicPlaying: boolean;
  onToggleMusic: () => void;
}

export const FloatingControls: React.FC<FloatingControlsProps> = ({
  isMusicPlaying,
  onToggleMusic,
}) => {
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowBackToTop(window.scrollY > 480);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="fixed bottom-5 right-5 z-30 flex items-center gap-2.5">
      <AnimatePresence>
        {showBackToTop && (
          <motion.button
            key="back-to-top"
            type="button"
            initial={{ opacity: 0, scale: 0.85, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: 10 }}
            transition={{ duration: 0.2 }}
            onClick={scrollToTop}
            aria-label="Back to top"
            className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-[#D4AF37]/60 bg-[#26060E]/95 text-[#F3D578] shadow-lg transition-colors hover:bg-[#4A0E1C] focus-visible:outline-2 focus-visible:outline-[#F3D578] cursor-pointer"
          >
            <ArrowUp className="w-4 h-4" />
          </motion.button>
        )}
      </AnimatePresence>

      <button
        type="button"
        data-music-toggle="true"
        onClick={onToggleMusic}
        aria-label={isMusicPlaying ? 'Pause wedding music' : 'Play wedding music'}
        aria-pressed={isMusicPlaying}
        className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/70 bg-[#26060E]/95 px-4 h-11 text-xs font-medium tracking-wider text-[#FAF5EB] shadow-lg transition-colors hover:border-[#F3D578] hover:bg-[#4A0E1C] focus-visible:outline-2 focus-visible:outline-[#F3D578] whitespace-nowrap shrink-0 cursor-pointer"
      >
        {isMusicPlaying ? (
          <>
            <Volume2 className="w-4 h-4 text-[#F3D578]" />
            <span className="hidden sm:inline">Pause Music</span>
          </>
        ) : (
          <>
            <VolumeX className="w-4 h-4 text-[#F3D578]/80" />
            <span className="hidden sm:inline">Play Music</span>
          </>
        )}
      </button>
    </div>
  );
};
