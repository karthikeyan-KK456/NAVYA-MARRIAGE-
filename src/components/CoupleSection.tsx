import React from 'react';
import { motion } from 'framer-motion';
import { weddingConfig } from '../config/weddingConfig';
import { KolamMandala, LotusFlourish, PeacockFeatherCrest, VelEmblem } from './SacredMotifs';
import { MalaiMattruRitual } from './MalaiMattruRitual';

export const CoupleSection: React.FC = () => {
  const { bride, groom } = weddingConfig.couple;

  const profiles = [
    {
      id: 'bride-intro',
      sectionLabel: '03. The Bride · மணமகள்',
      accentColor: 'border-[#D4AF37]/40 bg-[#FAF5EB]',
      person: bride,
      slideFromX: -24,
    },
    {
      id: 'groom-intro',
      sectionLabel: '04. The Groom · மணமகன்',
      accentColor: 'border-[#D4AF37]/40 bg-[#FAF5EB]',
      person: groom,
      slideFromX: 24,
    },
  ];

  return (
    <section
      id="bride-groom"
      className="relative overflow-hidden bg-[#FAF5EB] text-[#2D0711] py-20 sm:py-28 border-b border-[#D4AF37]/20"
    >
      {/* Subtle Rotating Kolam Background Accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 opacity-15 contain-paint"
      >
        <KolamMandala className="w-[28rem] h-[28rem] animate-mandala-slow" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-2xl mx-auto"
        >
          <div className="flex items-center justify-center gap-3 mb-2">
            <PeacockFeatherCrest className="w-10 h-10 -rotate-12 opacity-75 animate-feather-sway" />
            <p className="text-xs tracking-[0.22em] text-[#9E781E] font-semibold">
              Bride &amp; Groom Introductions
            </p>
            <PeacockFeatherCrest className="w-10 h-10 rotate-12 opacity-75 animate-feather-sway" />
          </div>
          <h2 className="mt-1 font-display text-3xl sm:text-4xl font-semibold text-[#4A0E1C] text-balance">
            Two Heritage Households United in Grace
          </h2>
          <LotusFlourish className="w-36 h-8 mx-auto mt-4" />
        </motion.div>

        <div className="relative mt-14 grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-14 items-stretch">
          {/* Central Sacred Vel Connector on Desktop */}
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="hidden lg:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20 flex-col items-center justify-center w-14 h-14 rounded-full border border-[#D4AF37]/60 bg-[#FAF5EB] shadow-[0_8px_28px_rgba(74,14,28,0.12)]"
          >
            <VelEmblem className="w-6 h-11" />
          </motion.div>

          {profiles.map((item, idx) => (
            <motion.article
              key={item.id}
              id={item.id}
              initial={{ opacity: 0, x: item.slideFromX, y: 18 }}
              whileInView={{ opacity: 1, x: 0, y: 0 }}
              whileHover={{ y: -6 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, delay: idx * 0.12, ease: [0.16, 1, 0.3, 1] }}
              className={`group flex flex-col rounded-2xl border ${item.accentColor} p-5 sm:p-7 shadow-[0_14px_40px_rgba(74,14,28,0.06)] transition-shadow duration-300 hover:border-[#D4AF37] hover:shadow-[0_22px_54px_rgba(74,14,28,0.12)]`}
            >
              <p className="text-xs tracking-[0.2em] text-[#0B4F6C] font-semibold">
                {item.sectionLabel}
              </p>

              {/* Editorial Portrait Frame */}
              <div className="mt-4 relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-[#D4AF37]/30 bg-[#F1E7D5]">
                <img
                  src={item.person.portraitSrc}
                  alt={`${item.person.name} ceremonial portrait`}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#26060E]/65 via-transparent to-transparent" />
                <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-xs text-[#FAF5EB]/95">
                  <span>{item.person.tamilName}</span>
                  <span className="text-[#F3D578]">{item.person.hometown}</span>
                </div>
              </div>

              <div className="mt-6 flex-1 flex flex-col text-center">
                <p className="text-xs font-semibold tracking-[0.2em] text-[#9E781E] uppercase">
                  {item.person.title}
                </p>
                <h3 className="mt-1.5 font-display text-2xl sm:text-[1.65rem] font-semibold text-[#4A0E1C] whitespace-nowrap">
                  {item.person.name}
                </h3>
                <p className="mt-2 text-sm text-[#0B4F6C] font-medium">
                  {item.person.parentsLine}
                </p>
                <div className="my-4 h-[1px] bg-[#D4AF37]/25 transition-colors group-hover:bg-[#D4AF37]/60" />
                <p className="text-sm sm:text-base text-[#2D0711]/85 leading-relaxed">
                  {item.person.bio}
                </p>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Interactive Malai Mattru (Garland Exchange) Ritual */}
        <MalaiMattruRitual />
      </div>
    </section>
  );
};
