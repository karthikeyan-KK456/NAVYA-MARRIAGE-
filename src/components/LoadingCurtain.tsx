import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { KolamMandala, VelEmblem } from './SacredMotifs';
import { weddingConfig } from '../config/weddingConfig';

interface LoadingCurtainProps {
  visible: boolean;
}

export const LoadingCurtain: React.FC<LoadingCurtainProps> = ({ visible }) => {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="royal-loading-curtain"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.75, ease: [0.16, 1, 0.3, 1] } }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#26060E] text-[#FAF5EB]"
          role="status"
          aria-label="Preparing wedding invitation"
        >
          <div className="relative flex items-center justify-center">
            <KolamMandala className="w-56 h-56 animate-mandala-slow opacity-70" />
            <motion.div
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="absolute flex items-center justify-center"
            >
              <VelEmblem className="w-14 h-28" />
            </motion.div>
          </div>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="mt-6 font-display text-sm tracking-[0.22em] text-[#F3D578] uppercase"
          >
            {weddingConfig.tamilInvocation}
          </motion.p>
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1.1, ease: 'easeInOut' }}
            className="mt-4 h-[1px] w-44 origin-center bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent"
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
};
