import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Navigation, Compass, CheckCircle2 } from 'lucide-react';
import { weddingConfig } from '../config/weddingConfig';
import { PeacockFeatherCrest, TempleArchDivider } from './SacredMotifs';

export const VenueMapSection: React.FC = () => {
  const { venue } = weddingConfig;
  const [selectedVenue, setSelectedVenue] = useState<'temple' | 'mandapam'>('temple');

  const activeDetails =
    selectedVenue === 'temple'
      ? {
          name: venue.name,
          hall: venue.hall,
          addressLine1: venue.addressLine1,
          addressLine2: venue.addressLine2,
          cityStatePin: venue.cityStatePin,
          landmark: venue.landmark,
          directionsUrl: venue.googleMapsDirectionsUrl,
          embedQuery: venue.googleMapsEmbedQuery,
          eventLabel: 'Marriage (Subha Muhurtham) · 18 Feb 2027, 7:35 AM',
        }
      : {
          name: venue.receptionVenue.name,
          hall: venue.receptionVenue.hall,
          addressLine1: venue.receptionVenue.addressLine1,
          addressLine2: venue.receptionVenue.addressLine2,
          cityStatePin: venue.receptionVenue.cityStatePin,
          landmark: venue.receptionVenue.landmark,
          directionsUrl: venue.receptionVenue.googleMapsDirectionsUrl,
          embedQuery: venue.receptionVenue.googleMapsEmbedQuery,
          eventLabel: 'Engagement (17 Feb, 6:00 PM) & Reception (18 Feb, 8:00 AM)',
        };

  const mapEmbedSrc = `https://maps.google.com/maps?q=${encodeURIComponent(
    activeDetails.embedQuery
  )}&t=&z=13&ie=UTF8&iwloc=&output=embed`;

  return (
    <section
      id="venue"
      className="relative overflow-hidden bg-[#FAF5EB] text-[#2D0711] py-20 sm:py-28 border-b border-[#D4AF37]/20"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none hidden lg:block absolute -left-8 top-24 opacity-30 animate-feather-sway"
      >
        <PeacockFeatherCrest className="w-24 h-24 -rotate-12" />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none hidden lg:block absolute -right-8 top-24 opacity-30 animate-feather-sway"
      >
        <PeacockFeatherCrest className="w-24 h-24 rotate-12" />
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
            07 &amp; 08. Wedding Venues &amp; Google Maps Navigation
          </p>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#4A0E1C] text-balance">
            {activeDetails.name}
          </h2>
          <TempleArchDivider className="w-60 h-8 mx-auto mt-4" />

          {/* Animated Venue Switcher Tabs */}
          <div
            role="tablist"
            aria-label="Select wedding venue"
            className="mt-6 inline-flex flex-wrap items-center justify-center gap-1.5 rounded-full border border-[#D4AF37]/35 bg-[#F3EBDC] p-1.5"
          >
            {[
              { id: 'temple' as const, label: 'Theertha Thotti Murugan Temple' },
              { id: 'mandapam' as const, label: 'TNHB Thirumana Mandapam' },
            ].map((tab) => {
              const isSelected = selectedVenue === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedVenue(tab.id)}
                  className={`relative px-4 py-2 rounded-full text-xs font-semibold tracking-wider transition whitespace-nowrap shrink-0 cursor-pointer ${
                    isSelected ? 'text-[#F3D578]' : 'text-[#2D0711]/80 hover:text-[#4A0E1C]'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="venue-tab-indicator"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-[#4A0E1C] shadow-sm"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Section 7: Wedding Venue Showcase */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex flex-col rounded-2xl border border-[#D4AF37]/35 bg-[#F3EBDC] overflow-hidden shadow-[0_14px_40px_rgba(74,14,28,0.06)]"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedVenue}
                initial={{ opacity: 0, scale: 1.02 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.35 }}
                className="relative aspect-[4/3] w-full overflow-hidden"
              >
                <img
                  src={
                    selectedVenue === 'temple'
                      ? '/src/assets/images/royal_temple_sanctum_1797404623511.jpg'
                      : '/src/assets/images/muhurtham_mandapam_pavilion_1797404624044.jpg'
                  }
                  alt={`${activeDetails.name} ceremonial venue`}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#26060E]/75 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-5 right-5 text-[#FAF5EB]">
                  <p className="text-xs tracking-widest text-[#F3D578]">{activeDetails.hall}</p>
                  <p className="font-display text-lg font-semibold mt-0.5">{activeDetails.name}</p>
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedVenue}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25 }}
                >
                  <p className="text-xs font-semibold tracking-wider text-[#0B4F6C] mb-3">
                    {activeDetails.eventLabel}
                  </p>

                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-[#9E781E] shrink-0 mt-0.5" />
                    <div className="text-sm sm:text-base text-[#2D0711]/90 leading-relaxed">
                      <p className="font-semibold text-[#4A0E1C]">{activeDetails.addressLine1}</p>
                      <p>{activeDetails.addressLine2}</p>
                      <p>{activeDetails.cityStatePin}</p>
                      <p className="mt-1 text-xs text-[#0B4F6C] font-medium">
                        Landmark: {activeDetails.landmark}
                      </p>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>

              <div>
                <div className="my-5 h-[1px] bg-[#D4AF37]/25" />

                <p className="text-xs font-semibold tracking-wider text-[#9E781E] mb-3">
                  Guest Hospitality &amp; Facilities
                </p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm text-[#2D0711]/85">
                  {venue.amenities.map((amenity, idx) => (
                    <motion.li
                      key={amenity}
                      initial={{ opacity: 0, x: -8 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{ duration: 0.4, delay: idx * 0.08 }}
                      className="flex items-start gap-2"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#1B5E4A] shrink-0 mt-0.5" />
                      <span>{amenity}</span>
                    </motion.li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>

          {/* Section 8: Google Maps Navigation */}
          <motion.div
            id="navigation"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex flex-col rounded-2xl border border-[#D4AF37]/35 bg-[#FAF5EB] p-5 sm:p-7 shadow-[0_14px_40px_rgba(74,14,28,0.06)]"
          >
            <div className="flex items-center justify-between gap-4 mb-4">
              <div>
                <p className="text-xs tracking-[0.18em] text-[#0B4F6C] font-semibold">
                  Interactive Route &amp; Map
                </p>
                <h3 className="font-display text-xl font-semibold text-[#4A0E1C] mt-0.5">
                  Google Maps Navigation
                </h3>
              </div>
              <div className="animate-compass-sway">
                <Compass className="w-6 h-6 text-[#9E781E] shrink-0" />
              </div>
            </div>

            <div className="relative flex-1 min-h-[300px] sm:min-h-[360px] w-full overflow-hidden rounded-xl border border-[#D4AF37]/30 bg-[#F1E7D5]">
              <iframe
                key={selectedVenue}
                title={`Map showing ${activeDetails.name}`}
                src={mapEmbedSrc}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full min-h-[300px] sm:min-h-[360px] border-0"
                allowFullScreen
              />
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-3 text-xs text-[#2D0711]/75">
                <a
                  href={venue.googleMapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline decoration-[#D4AF37] underline-offset-4 hover:text-[#4A0E1C]"
                >
                  Temple Pin
                </a>
                <span aria-hidden="true">·</span>
                <a
                  href={venue.receptionVenue.googleMapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline decoration-[#D4AF37] underline-offset-4 hover:text-[#4A0E1C]"
                >
                  Mandapam Pin
                </a>
              </div>

              <motion.a
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                href={activeDetails.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#4A0E1C] bg-[#4A0E1C] px-6 py-2.5 text-xs font-semibold tracking-wider text-[#F3D578] transition hover:bg-[#26060E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4A0E1C] whitespace-nowrap shrink-0"
              >
                <Navigation className="w-3.5 h-3.5" />
                <span>Open Google Maps Directions</span>
              </motion.a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
