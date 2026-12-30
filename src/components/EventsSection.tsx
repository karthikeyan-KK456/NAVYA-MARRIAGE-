import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, MapPin, Navigation } from 'lucide-react';
import { weddingConfig } from '../config/weddingConfig';
import { FloatingPetals } from './FloatingPetals';
import { KuthuvilakkuLamp, LotusFlourish } from './SacredMotifs';

export const EventsSection: React.FC = () => {
  return (
    <section
      id="events"
      className="relative bg-[#26060E] text-[#FAF5EB] py-20 sm:py-28 overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(212,175,55,0.14),transparent_55%)]"
      />

      <FloatingPetals count={5} className="absolute inset-0 z-0 opacity-45" />

      <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-2xl mx-auto"
        >
          <div className="flex items-center justify-center gap-4 mb-2">
            <KuthuvilakkuLamp className="w-7 h-14 hidden sm:block" />
            <p className="text-xs tracking-[0.22em] text-[#F3D578] font-medium">
              06. Wedding Events &amp; Muhurtham · சுப நிகழ்வுகள்
            </p>
            <KuthuvilakkuLamp className="w-7 h-14 hidden sm:block" />
          </div>
          <h2 className="mt-1 font-display text-3xl sm:text-4xl font-semibold text-[#FAF5EB] text-balance">
            Ceremonies &amp; Auspicious Timings
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#FAF5EB]/75">
            Join us across the Engagement, Temple Muhurtham, and Reception celebrations in Theni.
          </p>
          <LotusFlourish className="w-36 h-8 mx-auto mt-4" />
        </motion.div>

        <div className="mt-14 grid grid-cols-1 lg:grid-cols-3 gap-7 items-stretch">
          {weddingConfig.events.map((event, idx) => {
            const directionsHref =
              event.mapsUrl ||
              `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
                event.mapsQuery
              )}`;

            return (
              <motion.article
                key={event.id}
                initial={{ opacity: 0, y: 28, scale: 0.97 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                whileHover={{ y: -7 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.65, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
                className={`group relative flex flex-col rounded-2xl border p-6 sm:p-8 transition-[border-color,box-shadow] duration-300 ${
                  event.isMuhurtham
                    ? 'border-[#F3D578]/75 bg-gradient-to-b from-[#4A0E1C] to-[#2D0711] shadow-[0_18px_50px_rgba(212,175,55,0.18)] hover:shadow-[0_24px_65px_rgba(243,213,120,0.28)]'
                    : 'border-[#D4AF37]/30 bg-[#350A14]/85 hover:border-[#D4AF37]/70 hover:shadow-[0_20px_50px_rgba(0,0,0,0.35)]'
                }`}
              >
                <div className="flex items-center justify-between gap-2 text-xs text-[#F3D578]">
                  <span>{event.tamilName}</span>
                  {event.isMuhurtham && (
                    <span className="font-semibold text-[#F7D6D0]">Auspicious Muhurtham</span>
                  )}
                </div>

                <h3 className="mt-3 font-display text-xl sm:text-2xl font-semibold text-[#FAF5EB] leading-snug">
                  {event.name}
                </h3>

                <p className="mt-3 text-sm text-[#FAF5EB]/80 leading-relaxed">
                  {event.description}
                </p>

                <div className="my-5 h-[1px] bg-[#D4AF37]/25 transition-colors group-hover:bg-[#D4AF37]/55" />

                <dl className="space-y-3 text-sm text-[#FAF5EB]/90 flex-1">
                  <div className="flex items-start gap-3">
                    <Calendar className="w-4 h-4 text-[#F3D578] shrink-0 mt-0.5" />
                    <div>
                      <dt className="sr-only">Date</dt>
                      <dd>{event.date}</dd>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Clock className="w-4 h-4 text-[#F3D578] shrink-0 mt-0.5" />
                    <div>
                      <dt className="sr-only">Time</dt>
                      <dd>{event.time}</dd>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <MapPin className="w-4 h-4 text-[#F3D578] shrink-0 mt-0.5" />
                    <div>
                      <dt className="sr-only">Venue and Address</dt>
                      <dd className="font-medium text-[#F7D6D0]">{event.venue}</dd>
                      <dd className="text-xs text-[#FAF5EB]/70 mt-0.5">{event.address}</dd>
                    </div>
                  </div>
                </dl>

                <p className="mt-5 text-xs text-[#F3D578]/85">
                  Attire · {event.attire}
                </p>

                <motion.a
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  href={directionsHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center justify-center gap-2 rounded-full border border-[#D4AF37]/70 bg-[#26060E]/80 px-5 py-2.5 text-xs font-semibold tracking-wider text-[#F3D578] transition hover:bg-[#D4AF37] hover:text-[#26060E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F3D578] whitespace-nowrap shrink-0"
                >
                  <Navigation className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                  <span>Directions</span>
                </motion.a>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
