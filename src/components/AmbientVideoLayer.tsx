import React, { useState, useRef, useEffect } from 'react';

interface AmbientVideoLayerProps {
  src: string;
  className?: string;
  fit?: 'cover' | 'contain';
  lazy?: boolean;
  fallback: React.ReactNode;
}

/**
 * Viewport-aware decorative MP4 video layer.
 * Skips mounting <video> when src is empty, pauses automatically when scrolled off-screen,
 * and renders the devotional visual fallback seamlessly.
 */
export const AmbientVideoLayer: React.FC<AmbientVideoLayerProps> = React.memo(
  ({ src, className = '', fit = 'cover', lazy = true, fallback }) => {
    const containerRef = useRef<HTMLDivElement | null>(null);
    const videoRef = useRef<HTMLVideoElement | null>(null);
    const [shouldMountVideo, setShouldMountVideo] = useState(!lazy && Boolean(src));
    const [isInView, setIsInView] = useState(!lazy);
    const [hasVideoError, setHasVideoError] = useState(false);
    const [isReady, setIsReady] = useState(false);

    useEffect(() => {
      if (!src) return;
      const node = containerRef.current;
      if (!node || typeof IntersectionObserver === 'undefined') {
        setShouldMountVideo(true);
        setIsInView(true);
        return;
      }

      const observer = new IntersectionObserver(
        (entries) => {
          const visible = entries.some((entry) => entry.isIntersecting);
          setIsInView(visible);
          if (visible) {
            setShouldMountVideo(true);
          }
        },
        { rootMargin: '160px' }
      );
      observer.observe(node);
      return () => observer.disconnect();
    }, [src]);

    // Pause decoding/playback immediately when scrolled off-screen
    useEffect(() => {
      const video = videoRef.current;
      if (!video || !isReady || hasVideoError) return;
      if (isInView) {
        const playPromise = video.play();
        if (playPromise && typeof playPromise.catch === 'function') {
          playPromise.catch(() => {
            // Ignore autoplay interruption
          });
        }
      } else {
        video.pause();
      }
    }, [isInView, isReady, hasVideoError]);

    const hasExplicitPosition = /\b(absolute|fixed|sticky|relative|static)\b/.test(className);
    const positionClass = hasExplicitPosition ? '' : 'relative';

    if (!src) {
      return (
        <div className={`${positionClass} overflow-hidden ${className}`.trim()}>
          <div className="absolute inset-0">{fallback}</div>
        </div>
      );
    }

    return (
      <div
        ref={containerRef}
        className={`${positionClass} overflow-hidden ${className}`.trim()}
      >
        <div
          className={`absolute inset-0 transition-opacity duration-500 ${
            isReady && !hasVideoError ? 'opacity-0 pointer-events-none' : 'opacity-100'
          }`}
        >
          {fallback}
        </div>
        {shouldMountVideo && !hasVideoError && (
          <video
            ref={videoRef}
            src={src}
            autoPlay
            loop
            muted
            playsInline
            preload="metadata"
            onCanPlay={() => setIsReady(true)}
            onError={() => setHasVideoError(true)}
            className={`relative w-full h-full ${
              fit === 'contain' ? 'object-contain' : 'object-cover'
            } transition-opacity duration-500 ${isReady ? 'opacity-100' : 'opacity-0'}`}
          />
        )}
      </div>
    );
  }
);

AmbientVideoLayer.displayName = 'AmbientVideoLayer';
