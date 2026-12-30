import React from 'react';
import { motion } from 'framer-motion';
import { weddingConfig } from '../config/weddingConfig';
import { TempleArchDivider } from './SacredMotifs';

export const StorySection: React.FC = () => {
  return (
    <section
      id="our-story"
      className="relative bg-[#F3EBDC] text-[#2D0711] py-20 sm:py-28 border-b border-[#D4AF37]/20"
    >
      <div className="max-w-5xl mx-auto px-5 sm:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-xs tracking-[0.22em] text-[#9E781E] font-semibold">
            05. Our Wedding Story · எங்கள் பயணம்
          </p>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#4A0E1C] text-balance">
            {weddingConfig.story.heading}
          </h2>
          <p className="mt-3 text-base text-[#2D0711]/80 leading-relaxed">
            {weddingConfig.story.intro}
          </p>
          <TempleArchDivider className="w-60 h-8 mx-auto mt-5" />
        </div>

        <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-7">
          {weddingConfig.story.milestones.map((milestone, idx) => (
            <motion.article
              key={milestone.id}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.6, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col rounded-2xl border border-[#D4AF37]/35 bg-[#FAF5EB] p-6 sm:p-7"
            >
              <div className="flex items-center justify-between gap-2 text-xs text-[#0B4F6C] font-semibold">
                <span>{milestone.chapter}</span>
                <span aria-hidden="true">·</span>
                <span className="text-[#9E781E]">{milestone.dateLabel}</span>
              </div>
              <h3 className="mt-4 font-display text-xl font-semibold text-[#4A0E1C] leading-snug">
                {milestone.title}
              </h3>
              <div className="my-4 h-[1px] bg-[#D4AF37]/20" />
              <p className="text-sm sm:text-base text-[#2D0711]/80 leading-relaxed">
                {milestone.description}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
