import React, { useMemo, useRef, useState, useEffect } from 'react';
import { useReducedMotion } from 'framer-motion';

interface PetalSpec {
  id: number;
  leftPercent: number;
  delay: number;
  duration: number;
  size: number;
  driftX: number;
  rotateEnd: number;
  kind: 'lotus' | 'jasmine';
}

export const FloatingPetals: React.FC<{ count?: number; className?: string }> = React.memo(
  ({ count = 10, className = '' }) => {
    const prefersReducedMotion = useReducedMotion();
    const containerRef = useRef<HTMLDivElement | null>(null);
    const [isVisible, setIsVisible] = useState(true);

    useEffect(() => {
      const node = containerRef.current;
      if (!node || typeof IntersectionObserver === 'undefined') return;
      const observer = new IntersectionObserver(
        (entries) => {
          setIsVisible(entries.some((entry) => entry.isIntersecting));
        },
        { rootMargin: '120px' }
      );
      observer.observe(node);
      return () => observer.disconnect();
    }, []);

    const petals = useMemo<PetalSpec[]>(() => {
      return Array.from({ length: count }, (_, idx) => ({
        id: idx,
        leftPercent: ((idx * 17 + 7) % 94) + 3,
        delay: -((idx * 1.4) % 10),
        duration: 12 + (idx % 5) * 2.4,
        size: idx % 3 === 0 ? 17 : 13,
        driftX: idx % 2 === 0 ? 26 : -26,
        rotateEnd: idx % 2 === 0 ? 210 : -190,
        kind: idx % 2 === 0 ? 'lotus' : 'jasmine',
      }));
    }, [count]);

    if (prefersReducedMotion) {
      return null;
    }

    return (
      <div
        ref={containerRef}
        className={`pointer-events-none overflow-hidden select-none contain-paint ${
          isVisible ? '' : 'anim-paused'
        } ${className}`}
        aria-hidden="true"
      >
        {petals.map((petal) => {
          const style = {
            left: `${petal.leftPercent}%`,
            animationDuration: `${petal.duration}s`,
            animationDelay: `${petal.delay}s`,
            '--petal-drift-x': `${petal.driftX}px`,
            '--petal-rot-end': `${petal.rotateEnd}deg`,
          } as React.CSSProperties;

          return (
            <div key={petal.id} className="petal-node" style={style}>
              {petal.kind === 'lotus' ? (
                <svg
                  width={petal.size}
                  height={petal.size * 1.35}
                  viewBox="0 0 20 28"
                  fill="none"
                >
                  <path
                    d="M10 1C15 8 18 16 10 26C2 16 5 8 10 1Z"
                    fill="#F7D6D0"
                    fillOpacity="0.82"
                    stroke="#D4AF37"
                    strokeOpacity="0.45"
                    strokeWidth="0.7"
                  />
                </svg>
              ) : (
                <svg width={petal.size} height={petal.size} viewBox="0 0 20 20" fill="none">
                  <circle cx="10" cy="5" r="3.2" fill="#FAF5EB" fillOpacity="0.85" />
                  <circle cx="14.8" cy="8.5" r="3.2" fill="#FAF5EB" fillOpacity="0.85" />
                  <circle cx="13" cy="14" r="3.2" fill="#FAF5EB" fillOpacity="0.85" />
                  <circle cx="7" cy="14" r="3.2" fill="#FAF5EB" fillOpacity="0.85" />
                  <circle cx="5.2" cy="8.5" r="3.2" fill="#FAF5EB" fillOpacity="0.85" />
                  <circle cx="10" cy="10" r="2" fill="#F3D578" fillOpacity="0.9" />
                </svg>
              )}
            </div>
          );
        })}
      </div>
    );
  }
);

FloatingPetals.displayName = 'FloatingPetals';
