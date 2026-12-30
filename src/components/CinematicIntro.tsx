import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { motion, AnimatePresence } from 'framer-motion';
import { SkipForward, Sparkles, ArrowRight, Volume2, VolumeX } from 'lucide-react';
import { weddingConfig } from '../config/weddingConfig';
import { KolamMandala, PeacockFeatherCrest, VelEmblem, LotusFlourish } from './SacredMotifs';

interface CinematicIntroProps {
  onComplete: () => void;
  isMusicPlaying: boolean;
  onToggleMusic: () => void;
}

export const CinematicIntro: React.FC<CinematicIntroProps> = ({
  onComplete,
  isMusicPlaying,
  onToggleMusic,
}) => {
  const introVideo = weddingConfig.videos.introSequence[0];
  const [isReady, setIsReady] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [videoEnded, setVideoEnded] = useState(false);
  const [progress, setProgress] = useState(0);

  const stageRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || hasError) return;

    const tryPlay = () => {
      const playPromise = video.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {
          // If autoplay is blocked, show Enter Invitation button immediately
          setVideoEnded(true);
        });
      }
    };

    if (video.readyState >= 2) {
      setIsReady(true);
    }
    tryPlay();
  }, [hasError]);

  const handleEnterInvitation = () => {
    const video = videoRef.current;
    if (video && !video.paused) {
      video.pause();
    }
    if (!stageRef.current) {
      onComplete();
      return;
    }
    gsap.to(stageRef.current, {
      autoAlpha: 0,
      duration: 0.5,
      ease: 'power2.inOut',
      onComplete,
    });
  };

  return (
    <section
      ref={stageRef}
      aria-label="Opening Royal Wedding Cinematic Video"
      className="fixed inset-0 z-40 overflow-hidden bg-[#19040A] text-[#FAF5EB] select-none"
    >
      {/* Devotional fallback visual shown briefly until the first video frame renders */}
      {(!isReady || hasError) && (
        <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-b from-[#26060E] via-[#4A0E1C] to-[#1A050A]">
          <img
            src="/src/assets/images/royal_temple_sanctum_1797404623511.jpg"
            alt=""
            decoding="async"
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full object-cover opacity-25"
          />
          <div className="relative z-10 flex flex-col items-center justify-center px-6">
            <div className="relative flex items-center justify-center">
              <KolamMandala className="w-64 h-64 sm:w-80 sm:h-80 animate-mandala-slow opacity-55" />
              <div className="absolute flex items-center gap-4">
                <PeacockFeatherCrest className="w-20 h-20 -rotate-12 animate-feather-sway" />
                <VelEmblem className="w-16 h-36" />
                <PeacockFeatherCrest className="w-20 h-20 rotate-12 animate-feather-sway" />
              </div>
            </div>
            <LotusFlourish className="w-36 h-10 mt-2" />
          </div>
        </div>
      )}

      {/* Single Full-Screen Fast-Start Intro Video */}
      {!hasError && introVideo?.src && (
        <video
          ref={videoRef}
          src={introVideo.src}
          muted
          playsInline
          autoPlay
          preload="auto"
          onLoadedData={() => setIsReady(true)}
          onCanPlay={() => setIsReady(true)}
          onTimeUpdate={(e) => {
            const el = e.currentTarget;
            if (el.duration > 0) {
              setProgress(Math.min(1, el.currentTime / el.duration));
            }
          }}
          onEnded={() => {
            setProgress(1);
            setVideoEnded(true);
          }}
          onError={() => {
            setHasError(true);
            setVideoEnded(true);
          }}
          className={`absolute inset-0 w-full h-full object-contain sm:object-cover bg-[#19040A] transition-opacity duration-300 ${
            isReady ? 'opacity-100' : 'opacity-0'
          }`}
        />
      )}

      {/* Subtle top scrim only so the video invitation card stays bright & clear */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-28 z-20 bg-gradient-to-b from-[#180308]/75 to-transparent" />

      {/* Top Controls Bar */}
      <div className="relative z-30 flex items-center justify-between px-5 sm:px-10 pt-5 sm:pt-7">
        <span className="text-xs tracking-[0.2em] text-[#F3D578]">
          {weddingConfig.tamilInvocation}
        </span>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            data-music-toggle="true"
            onClick={onToggleMusic}
            aria-label={isMusicPlaying ? 'Pause wedding music' : 'Play wedding music'}
            aria-pressed={isMusicPlaying}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#D4AF37]/50 bg-[#26060E]/92 px-3.5 py-2 text-xs font-medium tracking-wider text-[#FAF5EB] transition-colors hover:border-[#F3D578] hover:bg-[#4A0E1C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F3D578] whitespace-nowrap shrink-0 cursor-pointer"
          >
            {isMusicPlaying ? (
              <>
                <Volume2 className="w-3.5 h-3.5 text-[#F3D578]" />
                <span className="hidden sm:inline">Music On</span>
              </>
            ) : (
              <>
                <VolumeX className="w-3.5 h-3.5 text-[#F3D578]" />
                <span className="hidden sm:inline">Play Music</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handleEnterInvitation}
            className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/50 bg-[#26060E]/92 px-4 py-2 text-xs font-medium tracking-wider text-[#FAF5EB] transition-colors hover:border-[#F3D578] hover:bg-[#4A0E1C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F3D578] whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Skip Intro</span>
            <SkipForward className="w-3.5 h-3.5 text-[#F3D578]" />
          </button>
        </div>
      </div>

      {/* Bottom Enter Invitation CTA (appears on completion without blocking the video) */}
      <AnimatePresence>
        {videoEnded && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-x-0 bottom-8 sm:bottom-10 z-30 flex justify-center px-6"
          >
            <button
              type="button"
              onClick={handleEnterInvitation}
              className="group inline-flex items-center gap-3 rounded-full border border-[#F3D578] bg-gradient-to-r from-[#B68B28] via-[#D4AF37] to-[#B68B28] px-8 py-3.5 font-display text-sm sm:text-base font-semibold tracking-wider text-[#26060E] shadow-[0_0_32px_rgba(212,175,55,0.45)] transition hover:scale-[1.02] hover:shadow-[0_0_44px_rgba(243,213,120,0.65)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F3D578] whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Sparkles className="w-4 h-4" />
              <span>Enter Invitation</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Thin Golden Progress Line */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-1 z-30 bg-[#FAF5EB]/15"
      >
        <div
          className="h-full origin-left bg-gradient-to-r from-[#B68B28] via-[#F3D578] to-[#D4AF37] transition-transform duration-200 linear"
          style={{ transform: `scaleX(${progress})` }}
        />
      </div>
    </section>
  );
};
