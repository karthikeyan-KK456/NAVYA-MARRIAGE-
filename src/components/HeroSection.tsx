import React from 'react';
import { motion } from 'framer-motion';
import { RotateCcw, Calendar, ArrowDown } from 'lucide-react';
import { weddingConfig } from '../config/weddingConfig';
import { AmbientVideoLayer } from './AmbientVideoLayer';
import { FloatingPetals } from './FloatingPetals';
import { CountdownTimer } from './CountdownTimer';
import { PeacockFeatherCrest, VelEmblem, LotusFlourish } from './SacredMotifs';

interface HeroSectionProps {
  onReplayIntro: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onReplayIntro }) => {

  return (
    <section
      id="welcome"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#1D040B] text-[#FAF5EB] pt-24 pb-24"
    >
      {/* Royal Stone Temple Sanctum Background */}
      <AmbientVideoLayer
        src={weddingConfig.videos.ambient.divineReveal}
        lazy={false}
        className="absolute inset-0 w-full h-full"
        fallback={
          <div className="relative w-full h-full">
            <img
              src="/src/assets/images/royal_temple_sanctum_1797404623511.jpg"
              alt="South Indian royal stone temple sanctum with brass lamps and jasmine garlands"
              decoding="async"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover opacity-55"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-[#1D040B]/75 via-[#2D0711]/45 to-[#1D040B]" />
          </div>
        }
      />

      {/* Contrast Scrim */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#180308]/80 via-[#26060E]/55 to-[#180308]/90"
      />

      {/* Floating Jasmine & Lotus Petals */}
      <FloatingPetals count={10} className="absolute inset-0 z-10" />

      {/* Decorative Corner Peacock Feathers */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden lg:block absolute left-8 top-28 z-10 opacity-75 animate-feather-sway"
      >
        <PeacockFeatherCrest className="w-24 h-24 -rotate-12" />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none hidden lg:block absolute right-8 top-28 z-10 opacity-75 animate-feather-sway"
      >
        <PeacockFeatherCrest className="w-24 h-24 rotate-12" />
      </div>

      {/* Main Centered Royal Welcome Content */}
      <div className="relative z-20 max-w-4xl mx-auto px-5 sm:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col items-center"
        >
          <VelEmblem className="w-9 h-18 mb-3" />

          <p className="text-xs sm:text-sm tracking-[0.22em] text-[#F3D578] font-medium">
            {weddingConfig.tamilInvocation}
          </p>

          <p className="mt-3 font-display text-lg sm:text-2xl text-[#F7D6D0] tracking-wide">
            {weddingConfig.tamilWeddingTitle}
          </p>

          <LotusFlourish className="w-40 h-9 my-3" />

          {/* Symmetrical Royal Couple Name Lockup */}
          <h1 className="flex flex-col items-center justify-center text-center leading-tight">
            <span className="font-display text-[1.75rem] sm:text-5xl lg:text-[3.5rem] font-bold tracking-wide text-gold-gradient whitespace-nowrap">
              {weddingConfig.couple.bride.name}
            </span>
            <span className="mt-1 text-xs sm:text-sm text-[#F7D6D0]/85 tracking-wide">
              {weddingConfig.couple.bride.parentsLine}
            </span>

            <span className="my-2.5 flex items-center justify-center gap-3 w-44" aria-hidden="true">
              <span className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-[#D4AF37]/70" />
              <span className="font-serif italic text-xl sm:text-3xl text-[#F3D578] font-normal">
                &amp;
              </span>
              <span className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-[#D4AF37]/70" />
            </span>

            <span className="font-display text-[1.75rem] sm:text-5xl lg:text-[3.5rem] font-bold tracking-wide text-gold-gradient whitespace-nowrap">
              {weddingConfig.couple.groom.name}
            </span>
            <span className="mt-1 text-xs sm:text-sm text-[#F7D6D0]/85 tracking-wide">
              {weddingConfig.couple.groom.parentsLine}
            </span>
          </h1>

          {/* Wedding Date & Muhurtham Window */}
          <div className="mt-5 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-sm sm:text-base text-[#FAF5EB]/90">
            <span className="inline-flex items-center gap-2 font-medium text-[#F3D578]">
              <Calendar className="w-4 h-4 shrink-0" />
              <span>{weddingConfig.date.displayDate}</span>
            </span>
            <span aria-hidden="true" className="text-[#D4AF37]/60">
              ·
            </span>
            <span>{weddingConfig.date.muhurthamWindow}</span>
          </div>

          <p className="mt-1.5 text-xs sm:text-sm text-[#F7D6D0]/85">
            {weddingConfig.date.tamilMonthDay} · {weddingConfig.venue.name}
          </p>

          {/* Live Countdown Timer to February 18, 2027 (isolated to avoid Hero re-renders) */}
          <CountdownTimer targetISO={weddingConfig.date.countdownTargetISO} />

          {/* Primary Actions */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <motion.a
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              href="#events"
              className="inline-flex items-center gap-2 rounded-full border border-[#F3D578] bg-[#D4AF37] px-7 py-3 text-sm font-semibold tracking-wider text-[#26060E] transition-colors hover:bg-[#F3D578] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F3D578] whitespace-nowrap shrink-0"
            >
              <span>View Wedding Schedule</span>
              <ArrowDown className="w-4 h-4" />
            </motion.a>

            <button
              type="button"
              onClick={onReplayIntro}
              className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/55 bg-[#26060E]/90 px-6 py-3 text-sm font-medium tracking-wider text-[#FAF5EB] transition-colors hover:border-[#F3D578] hover:bg-[#4A0E1C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F3D578] whitespace-nowrap shrink-0 cursor-pointer"
            >
              <RotateCcw className="w-4 h-4 text-[#F3D578]" />
              <span>Replay Intro</span>
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
