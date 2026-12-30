import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, RotateCcw, Sparkles, Heart } from 'lucide-react';
import { weddingConfig } from '../config/weddingConfig';
import { KuthuvilakkuLamp, LotusFlourish, VelEmblem } from './SacredMotifs';

type RitualRound = 0 | 1 | 2 | 3;

const ROUND_META: Record<
  RitualRound,
  { tamil: string; title: string; caption: string; buttonLabel: string }
> = {
  0: {
    tamil: 'மாலை மாற்றல் · பாரம்பரிய சடங்கு',
    title: 'Interactive Malai Mattru (Garland Exchange)',
    caption:
      'Tap below to witness the joyous Tamil tradition where the bride and groom exchange fragrant jasmine and damask rose garlands three times.',
    buttonLabel: 'Begin Round 1 · Bride’s Garland',
  },
  1: {
    tamil: 'முதல் சுற்று · முதல் மாலை',
    title: 'Round I — Grace & Playfulness',
    caption:
      'With smiles and laughter from both families, Navya Shri.S places the first fragrant garland upon Bhuvaneshwaran.M.',
    buttonLabel: 'Continue Round 2 · Groom’s Garland',
  },
  2: {
    tamil: 'இரண்டாம் சுற்று · இரண்டாம் மாலை',
    title: 'Round II — Mutual Devotion',
    caption:
      'In joyful response, Bhuvaneshwaran.M adorns Navya Shri.S with a garland of jasmine, lotus buds, and damask rose.',
    buttonLabel: 'Complete Round 3 · Final Exchange',
  },
  3: {
    tamil: 'மூன்றாம் சுற்று · இரு மனமும் இணைந்தது',
    title: 'Round III — Sacred Union Sealed',
    caption:
      'With the third exchange amid showers of rose and jasmine petals, both souls are joyfully bound under Lord Murugan’s grace.',
    buttonLabel: 'Replay Garland Exchange',
  },
};

const JasmineRoseGarland: React.FC<{
  variant: 'rose' | 'lotus';
  className?: string;
}> = ({ variant, className = '' }) => {
  const accent = variant === 'rose' ? '#E57A84' : '#F3A6B0';
  const deep = variant === 'rose' ? '#B93C4C' : '#C95D70';
  const dots = Array.from({ length: 13 }, (_, i) => {
    const t = i / 12;
    const angle = Math.PI * (0.1 + 0.8 * t);
    const x = 60 + Math.cos(angle) * 44;
    const y = 22 + Math.sin(angle) * 46;
    const isBlossom = i % 2 === 0;
    return { i, x, y, isBlossom };
  });

  return (
    <svg
      viewBox="0 0 120 90"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Golden silk core cord */}
      <path
        d="M18 36C24 72 96 72 102 36"
        stroke="#D4AF37"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      {/* Jasmine & Rose blossoms along U-curve */}
      {dots.map(({ i, x, y, isBlossom }) =>
        isBlossom ? (
          <g key={i}>
            <circle cx={x} cy={y} r="6.5" fill={accent} stroke={deep} strokeWidth="0.8" />
            <circle cx={x} cy={y} r="2.8" fill="#FFF3C9" />
          </g>
        ) : (
          <circle
            key={i}
            cx={x}
            cy={y}
            r="5"
            fill="#FAF5EB"
            stroke="#D4AF37"
            strokeWidth="0.7"
          />
        )
      )}
      {/* Center gold pendant & hanging tassels */}
      <circle cx="60" cy="70" r="6" fill="#D4AF37" stroke="#FFF2B2" strokeWidth="1.2" />
      <path d="M60 76V86" stroke="#F3D578" strokeWidth="2.2" strokeLinecap="round" />
      <circle cx="60" cy="87" r="2.4" fill="#B93C4C" />
    </svg>
  );
};

interface BurstPetal {
  id: number;
  xEnd: number;
  yEnd: number;
  rotate: number;
  delay: number;
  color: string;
}

const BURST_PETALS: BurstPetal[] = Array.from({ length: 16 }, (_, idx) => {
  const angle = (idx / 16) * Math.PI * 2;
  const distance = 90 + (idx % 3) * 42;
  return {
    id: idx,
    xEnd: Math.cos(angle) * distance,
    yEnd: Math.sin(angle) * distance * 0.72 - 16,
    rotate: idx % 2 === 0 ? 180 : -160,
    delay: (idx % 4) * 0.04,
    color: idx % 3 === 0 ? '#E57A84' : idx % 3 === 1 ? '#F7D6D0' : '#F3D578',
  };
});

export const MalaiMattruRitual: React.FC = () => {
  const [round, setRound] = useState<RitualRound>(0);
  const [burstKey, setBurstKey] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(false);
  const autoTimerRef = useRef<number | null>(null);

  const clearAutoTimer = useCallback(() => {
    if (autoTimerRef.current !== null) {
      window.clearTimeout(autoTimerRef.current);
      autoTimerRef.current = null;
    }
  }, []);

  useEffect(() => {
    return () => clearAutoTimer();
  }, [clearAutoTimer]);

  const triggerRound = useCallback((next: RitualRound) => {
    setRound(next);
    if (next > 0) {
      setBurstKey((prev) => prev + 1);
    }
  }, []);

  const handlePrimaryClick = () => {
    clearAutoTimer();
    setIsAutoPlaying(false);
    if (round >= 3) {
      triggerRound(0);
    } else {
      triggerRound((round + 1) as RitualRound);
    }
  };

  const handleAutoPlay = () => {
    clearAutoTimer();
    setIsAutoPlaying(true);
    triggerRound(1);

    autoTimerRef.current = window.setTimeout(() => {
      triggerRound(2);
      autoTimerRef.current = window.setTimeout(() => {
        triggerRound(3);
        setIsAutoPlaying(false);
      }, 1750);
    }, 1750);
  };

  const meta = ROUND_META[round];
  const brideHasGarland = round === 2 || round === 3;
  const groomHasGarland = round === 1 || round === 3;

  return (
    <motion.div
      id="malai-mattru"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className="mt-16 rounded-2xl border border-[#D4AF37]/45 bg-gradient-to-b from-[#26060E] via-[#340914] to-[#1E040B] text-[#FAF5EB] p-6 sm:p-10 shadow-[0_24px_60px_rgba(74,14,28,0.18)] overflow-hidden relative"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(212,175,55,0.16),transparent_62%)]"
      />

      {/* Header */}
      <div className="relative z-10 text-center max-w-2xl mx-auto">
        <p className="text-xs tracking-[0.22em] text-[#F3D578] font-medium">{meta.tamil}</p>
        <h3 className="mt-2 font-display text-2xl sm:text-3xl font-semibold text-[#FAF5EB] text-balance">
          {meta.title}
        </h3>
        <LotusFlourish className="w-32 h-7 mx-auto mt-3" />
      </div>

      {/* Interactive Garland Exchange Stage */}
      <div className="relative z-10 mt-8 max-w-3xl mx-auto">
        <div className="relative flex items-center justify-between gap-2 sm:gap-8 min-h-[250px] sm:min-h-[280px] px-2 sm:px-6 rounded-2xl border border-[#D4AF37]/25 bg-[#1A040A]/75 overflow-hidden">
          {/* Side Brass Lamps */}
          <KuthuvilakkuLamp className="w-8 h-16 hidden md:block shrink-0 opacity-85" />

          {/* Center Golden Vel Aura & Celebratory Petal Burst */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 flex items-center justify-center"
          >
            <motion.div
              animate={{
                scale: round === 3 ? [1, 1.35, 1.15] : round > 0 ? 1.08 : 0.9,
                opacity: round === 3 ? 0.95 : round > 0 ? 0.45 : 0.2,
              }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="w-36 h-36 sm:w-48 sm:h-48 rounded-full bg-[radial-gradient(circle,rgba(243,213,120,0.42)_0%,transparent_70%)]"
            />
            <div className="absolute flex flex-col items-center">
              <VelEmblem className="w-8 h-16 sm:w-10 sm:h-20 opacity-80" />
            </div>

            {/* Celebratory Petal Burst */}
            <AnimatePresence>
              {burstKey > 0 && (
                <div key={burstKey} className="absolute inset-0 flex items-center justify-center">
                  {BURST_PETALS.map((petal) => (
                    <motion.span
                      key={petal.id}
                      initial={{ x: 0, y: 0, scale: 0.4, opacity: 0.95, rotate: 0 }}
                      animate={{
                        x: petal.xEnd,
                        y: petal.yEnd,
                        scale: round === 3 ? 1.25 : 0.95,
                        opacity: 0,
                        rotate: petal.rotate,
                      }}
                      transition={{
                        duration: round === 3 ? 1.45 : 1.05,
                        delay: petal.delay,
                        ease: 'easeOut',
                      }}
                      style={{ backgroundColor: petal.color }}
                      className="absolute w-2.5 h-3.5 rounded-full"
                    />
                  ))}
                </div>
              )}
            </AnimatePresence>
          </div>

          {/* Flying Garland #1 (Bride -> Groom on Round 1 & 3) */}
          <AnimatePresence>
            {(round === 1 || round === 3) && (
              <motion.div
                key={`garland-to-groom-${round}`}
                initial={{ x: '-26%', y: -12, scale: 0.75, opacity: 0.9, rotate: -14 }}
                animate={{ x: '26%', y: 20, scale: 1, opacity: 1, rotate: 0 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                className="pointer-events-none absolute inset-x-0 top-14 sm:top-16 z-20 flex justify-center"
              >
                <JasmineRoseGarland variant="rose" className="w-24 sm:w-28 h-20" />
              </motion.div>
            )}
          </AnimatePresence>

          {/* Flying Garland #2 (Groom -> Bride on Round 2 & 3) */}
          <AnimatePresence>
            {(round === 2 || round === 3) && (
              <motion.div
                key={`garland-to-bride-${round}`}
                initial={{ x: '26%', y: -22, scale: 0.75, opacity: 0.9, rotate: 14 }}
                animate={{ x: '-26%', y: 20, scale: 1, opacity: 1, rotate: 0 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.95, delay: round === 3 ? 0.14 : 0, ease: [0.22, 1, 0.36, 1] }}
                className="pointer-events-none absolute inset-x-0 top-14 sm:top-16 z-20 flex justify-center"
              >
                <JasmineRoseGarland variant="lotus" className="w-24 sm:w-28 h-20" />
              </motion.div>
            )}
          </AnimatePresence>

          {/* Bride Medallion */}
          <motion.div
            animate={{
              y: round === 1 ? -10 : round === 2 ? 4 : 0,
              x: round === 3 ? 10 : 0,
              scale: round === 3 ? 1.04 : 1,
            }}
            transition={{ type: 'spring', stiffness: 200, damping: 18 }}
            className="relative z-10 flex flex-col items-center text-center w-32 sm:w-44"
          >
            <div className="relative">
              <div
                className={`w-24 h-24 sm:w-32 sm:h-32 rounded-full overflow-hidden border-2 transition-colors duration-500 ${
                  brideHasGarland
                    ? 'border-[#F3D578] shadow-[0_0_28px_rgba(243,213,120,0.45)]'
                    : 'border-[#D4AF37]/50'
                }`}
              >
                <img
                  src={weddingConfig.couple.bride.portraitSrc}
                  alt={weddingConfig.couple.bride.name}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Draped Garland when received */}
              {brideHasGarland && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.7 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.7, duration: 0.4 }}
                  className="pointer-events-none absolute -bottom-4 left-1/2 -translate-x-1/2 w-24 sm:w-28"
                >
                  <JasmineRoseGarland variant="lotus" className="w-full h-auto" />
                </motion.div>
              )}
            </div>
            <p className="mt-5 font-display text-sm sm:text-base font-semibold text-[#F3D578] whitespace-nowrap">
              {weddingConfig.couple.bride.name}
            </p>
            <p className="text-[11px] text-[#F7D6D0]/80">Bride · மணமகள்</p>
          </motion.div>

          {/* Groom Medallion */}
          <motion.div
            animate={{
              y: round === 2 ? -10 : round === 1 ? 4 : 0,
              x: round === 3 ? -10 : 0,
              scale: round === 3 ? 1.04 : 1,
            }}
            transition={{ type: 'spring', stiffness: 200, damping: 18 }}
            className="relative z-10 flex flex-col items-center text-center w-32 sm:w-44"
          >
            <div className="relative">
              <div
                className={`w-24 h-24 sm:w-32 sm:h-32 rounded-full overflow-hidden border-2 transition-colors duration-500 ${
                  groomHasGarland
                    ? 'border-[#F3D578] shadow-[0_0_28px_rgba(243,213,120,0.45)]'
                    : 'border-[#D4AF37]/50'
                }`}
              >
                <img
                  src={weddingConfig.couple.groom.portraitSrc}
                  alt={weddingConfig.couple.groom.name}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Draped Garland when received */}
              {groomHasGarland && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.7 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.7, duration: 0.4 }}
                  className="pointer-events-none absolute -bottom-4 left-1/2 -translate-x-1/2 w-24 sm:w-28"
                >
                  <JasmineRoseGarland variant="rose" className="w-full h-auto" />
                </motion.div>
              )}
            </div>
            <p className="mt-5 font-display text-sm sm:text-base font-semibold text-[#F3D578] whitespace-nowrap">
              {weddingConfig.couple.groom.name}
            </p>
            <p className="text-[11px] text-[#F7D6D0]/80">Groom · மணமகன்</p>
          </motion.div>

          <KuthuvilakkuLamp className="w-8 h-16 hidden md:block shrink-0 opacity-85" />
        </div>

        {/* Animated Ritual Caption */}
        <AnimatePresence mode="wait">
          <motion.p
            key={round}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.3 }}
            className="mt-5 text-center text-sm sm:text-base text-[#FAF5EB]/85 max-w-2xl mx-auto leading-relaxed min-h-[3.2rem]"
          >
            {meta.caption}
          </motion.p>
        </AnimatePresence>

        {/* Interactive Round Progress Indicator */}
        <div className="mt-4 flex items-center justify-center gap-3" role="group" aria-label="Garland exchange rounds">
          {([1, 2, 3] as RitualRound[]).map((step) => {
            const done = round >= step;
            return (
              <button
                key={step}
                type="button"
                onClick={() => {
                  clearAutoTimer();
                  setIsAutoPlaying(false);
                  triggerRound(step);
                }}
                aria-label={`Jump to round ${step}`}
                className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1 text-[11px] font-semibold tracking-wider transition-colors cursor-pointer ${
                  done
                    ? 'border-[#F3D578] bg-[#D4AF37]/20 text-[#F3D578]'
                    : 'border-[#D4AF37]/25 bg-transparent text-[#FAF5EB]/55 hover:border-[#D4AF37]/55 hover:text-[#FAF5EB]/85'
                }`}
              >
                <Heart className={`w-3 h-3 ${done ? 'fill-[#F3D578] text-[#F3D578]' : ''}`} />
                <span>Round {step}</span>
              </button>
            );
          })}
        </div>

        {/* Primary & Auto-Play Controls */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            type="button"
            onClick={handlePrimaryClick}
            className="inline-flex items-center gap-2 rounded-full border border-[#F3D578] bg-[#D4AF37] px-6 py-2.5 text-xs sm:text-sm font-semibold tracking-wider text-[#26060E] transition-colors hover:bg-[#F3D578] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F3D578] whitespace-nowrap shrink-0 cursor-pointer"
          >
            {round === 3 ? <RotateCcw className="w-4 h-4" /> : <Sparkles className="w-4 h-4" />}
            <span>{meta.buttonLabel}</span>
          </motion.button>

          <button
            type="button"
            onClick={handleAutoPlay}
            disabled={isAutoPlaying}
            className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/50 bg-[#26060E]/90 px-5 py-2.5 text-xs sm:text-sm font-medium tracking-wider text-[#FAF5EB] transition-colors hover:border-[#F3D578] hover:bg-[#4A0E1C] disabled:opacity-55 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Play className="w-3.5 h-3.5 text-[#F3D578]" />
            <span>{isAutoPlaying ? 'Exchanging...' : 'Auto-Play All 3'}</span>
          </button>
        </div>
      </div>
    </motion.div>
  );
};
