import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

interface CountdownTimerProps {
  targetISO: string;
}

interface TimeRemaining {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isPast: boolean;
}

function getTimeRemaining(targetISO: string): TimeRemaining {
  const diff = new Date(targetISO).getTime() - Date.now();
  if (Number.isNaN(diff) || diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isPast: diff <= 0 };
  }
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
    isPast: false,
  };
}

const pad = (n: number) => String(n).padStart(2, '0');

export const CountdownTimer: React.FC<CountdownTimerProps> = React.memo(({ targetISO }) => {
  const [countdown, setCountdown] = useState<TimeRemaining>(() => getTimeRemaining(targetISO));

  useEffect(() => {
    const interval = window.setInterval(() => {
      setCountdown(getTimeRemaining(targetISO));
    }, 1000);
    return () => window.clearInterval(interval);
  }, [targetISO]);

  const units = [
    { label: 'Days', value: pad(countdown.days) },
    { label: 'Hours', value: pad(countdown.hours) },
    { label: 'Minutes', value: pad(countdown.minutes) },
    { label: 'Seconds', value: pad(countdown.seconds) },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.25, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      aria-label="Live countdown to February 18, 2027 wedding"
      className="mt-8 w-full max-w-xl rounded-2xl border border-[#D4AF37]/45 bg-[#26060E]/92 px-4 py-5 sm:px-7 sm:py-6 shadow-[0_18px_50px_rgba(0,0,0,0.45)]"
    >
      <p className="text-[11px] sm:text-xs tracking-[0.22em] text-[#F3D578] font-medium uppercase mb-4">
        {countdown.isPast
          ? 'Auspicious Wedding Day · 18 February 2027'
          : 'Countdown to 18 February 2027 · Subha Muhurtham'}
      </p>

      <div className="grid grid-cols-4 gap-2.5 sm:gap-4">
        {units.map((item) => (
          <div
            key={item.label}
            className="flex flex-col items-center justify-center rounded-xl border border-[#D4AF37]/30 bg-[#19040A]/85 py-3 px-2"
          >
            <span className="font-display text-2xl sm:text-4xl font-bold text-[#F3D578] tabular-nums">
              {item.value}
            </span>
            <span className="mt-1 text-[10px] sm:text-xs tracking-[0.16em] text-[#FAF5EB]/80 uppercase">
              {item.label}
            </span>
          </div>
        ))}
      </div>
    </motion.div>
  );
});

CountdownTimer.displayName = 'CountdownTimer';
