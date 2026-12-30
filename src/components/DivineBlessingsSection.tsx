import React from 'react';
import { motion } from 'framer-motion';
import { weddingConfig } from '../config/weddingConfig';
import { AmbientVideoLayer } from './AmbientVideoLayer';
import { FloatingPetals } from './FloatingPetals';
import {
  KolamMandala,
  KuthuvilakkuLamp,
  PeacockFeatherCrest,
  TempleArchDivider,
  VelEmblem,
} from './SacredMotifs';

export const DivineBlessingsSection: React.FC = () => {
  return (
    <section
      id="divine-blessings"
      className="relative overflow-hidden bg-[#062D3E] text-[#FAF5EB] py-20 sm:py-28"
    >
      {/* Floating Flower Background Video (clip08-flowers.mp4) */}
      <AmbientVideoLayer
        src={weddingConfig.videos.ambient.flowers}
        className="absolute inset-0 w-full h-full opacity-35"
        fallback={
          <div className="w-full h-full bg-[radial-gradient(circle_at_25%_20%,rgba(247,214,208,0.18),transparent_48%),radial-gradient(circle_at_80%_75%,rgba(212,175,55,0.18),transparent_50%)]" />
        }
      />

      {/* Decorative Lamps Backdrop Accent */}
      <AmbientVideoLayer
        src={weddingConfig.videos.ambient.lamps}
        className="pointer-events-none absolute inset-0 w-full h-full opacity-25"
        fallback={
          <div className="w-full h-full bg-[radial-gradient(circle_at_50%_100%,rgba(243,213,120,0.14),transparent_60%)]" />
        }
      />

      {/* Ambient Floating Petals */}
      <FloatingPetals count={5} className="absolute inset-0 z-0 opacity-65" />

      {/* Slowly Rotating Temple Kolam Aura */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden lg:block absolute -right-24 -top-20 opacity-25 contain-paint"
      >
        <KolamMandala className="w-80 h-80 animate-mandala-slow" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Narrative & Devotional Verse with Staggered Motion */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
            variants={{
              hidden: {},
              visible: {
                transition: { staggerChildren: 0.12 },
              },
            }}
            className="lg:col-span-7"
          >
            <motion.p
              variants={{
                hidden: { opacity: 0, y: 14 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.55 } },
              }}
              className="text-xs tracking-[0.22em] text-[#F3D578] font-medium"
            >
              02. Divine Blessings · திருவருள்
            </motion.p>

            <motion.h2
              variants={{
                hidden: { opacity: 0, y: 18 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.16, 1, 0.3, 1] } },
              }}
              className="mt-3 font-display text-3xl sm:text-4xl font-semibold text-[#FAF5EB] leading-snug text-balance"
            >
              {weddingConfig.divineBlessings.heading}
            </motion.h2>

            <motion.div
              variants={{
                hidden: { opacity: 0, scaleX: 0.6 },
                visible: { opacity: 1, scaleX: 1, transition: { duration: 0.6 } },
              }}
              className="origin-left"
            >
              <TempleArchDivider className="w-64 h-8 my-6 mx-0" />
            </motion.div>

            <motion.div
              variants={{
                hidden: { opacity: 0, y: 16 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
              }}
              className="flex items-start gap-4"
            >
              <KuthuvilakkuLamp className="w-9 h-18 shrink-0 hidden sm:block" />
              <div>
                <p className="font-display text-lg sm:text-xl text-[#F7D6D0] leading-relaxed">
                  {weddingConfig.divineBlessings.tamilVerse}
                </p>
                <p className="mt-3 text-base sm:text-lg italic text-[#F3D578]/90 leading-relaxed">
                  “{weddingConfig.divineBlessings.verseTranslation}”
                </p>
              </div>
            </motion.div>

            <motion.p
              variants={{
                hidden: { opacity: 0, y: 16 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
              }}
              className="mt-5 text-base text-[#FAF5EB]/85 leading-relaxed max-w-2xl"
            >
              {weddingConfig.divineBlessings.narrative}
            </motion.p>
          </motion.div>

          {/* Royal Peacock Mascot Showcase (clip09-mascot.mp4) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            whileHover={{ y: -6 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 relative"
          >
            <div className="relative rounded-2xl border border-[#D4AF37]/45 bg-[#0B4F6C]/50 p-3 shadow-[0_24px_60px_rgba(0,0,0,0.45)] transition-shadow duration-300 hover:shadow-[0_26px_70px_rgba(212,175,55,0.22)]">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#062D3E]">
                <AmbientVideoLayer
                  src={weddingConfig.videos.ambient.mascot}
                  fit="cover"
                  className="w-full h-full"
                  fallback={
                    <div className="relative w-full h-full flex flex-col items-center justify-center p-6 bg-gradient-to-br from-[#0B4F6C] via-[#062D3E] to-[#1B5E4A]">
                      <img
                        src="/src/assets/images/sacred_vel_peacock_altar_1797404626206.jpg"
                        alt="Ceremonial South Indian altar with peacock blue silk and golden brass lamps"
                        decoding="async"
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        className="absolute inset-0 w-full h-full object-cover opacity-50 transition-transform duration-700 hover:scale-105"
                      />
                      <div className="relative z-10 flex items-center gap-3 animate-gentle-float">
                        <PeacockFeatherCrest className="w-20 h-20 animate-feather-sway" />
                        <VelEmblem className="w-12 h-28" />
                        <PeacockFeatherCrest className="w-20 h-20 animate-feather-sway" />
                      </div>
                    </div>
                  }
                />
              </div>
              <div className="px-3 pt-3 pb-1 flex items-center justify-between text-xs text-[#FAF5EB]/85">
                <span>Sacred Peacock &amp; Golden Vel Motif</span>
                <span className="text-[#F3D578]">Mayil Vahanam</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
