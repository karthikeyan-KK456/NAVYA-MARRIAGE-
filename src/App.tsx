import { useState, useEffect, useRef, useCallback } from 'react';
import { MotionConfig } from 'framer-motion';
import { weddingConfig } from './config/weddingConfig';
import { LoadingCurtain } from './components/LoadingCurtain';
import { CinematicIntro } from './components/CinematicIntro';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { DivineBlessingsSection } from './components/DivineBlessingsSection';
import { CoupleSection } from './components/CoupleSection';
import { StorySection } from './components/StorySection';
import { EventsSection } from './components/EventsSection';
import { VenueMapSection } from './components/VenueMapSection';
import { GallerySection } from './components/GallerySection';
import { GuestbookWishesSection } from './components/GuestbookWishesSection';
import { FamilyRsvpThankYou } from './components/FamilyRsvpThankYou';
import { FloatingControls } from './components/FloatingControls';

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [introActive, setIntroActive] = useState(true);
  const [introRunKey, setIntroRunKey] = useState(0);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);

  const musicMediaRef = useRef<HTMLAudioElement | null>(null);
  const userPausedRef = useRef(false);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setIsLoading(false);
    }, 1250);
    return () => window.clearTimeout(timer);
  }, []);

  const attemptStartMusic = useCallback(async () => {
    const mediaEl = musicMediaRef.current;
    if (!mediaEl || !weddingConfig.audio.trackUrl || userPausedRef.current) return false;
    try {
      mediaEl.volume = 0.85;
      await mediaEl.play();
      setIsMusicPlaying(true);
      return true;
    } catch {
      return false;
    }
  }, []);

  // Attempt autoplay on landing and unlock seamlessly on first user interaction if blocked by browser policy
  useEffect(() => {
    if (!weddingConfig.audio.trackUrl) return;

    void attemptStartMusic();

    const handleFirstInteraction = async (event: Event) => {
      if (userPausedRef.current) return;
      const target = event.target as HTMLElement | null;
      if (target?.closest('[data-music-toggle="true"]')) return;
      const started = await attemptStartMusic();
      if (started) {
        window.removeEventListener('pointerdown', handleFirstInteraction);
        window.removeEventListener('keydown', handleFirstInteraction);
      }
    };

    window.addEventListener('pointerdown', handleFirstInteraction, { passive: true });
    window.addEventListener('keydown', handleFirstInteraction, { passive: true });

    return () => {
      window.removeEventListener('pointerdown', handleFirstInteraction);
      window.removeEventListener('keydown', handleFirstInteraction);
    };
  }, [attemptStartMusic]);

  const handleToggleMusic = useCallback(async () => {
    const mediaEl = musicMediaRef.current;
    if (!mediaEl) return;

    if (isMusicPlaying) {
      userPausedRef.current = true;
      mediaEl.pause();
      setIsMusicPlaying(false);
    } else {
      userPausedRef.current = false;
      try {
        mediaEl.volume = 0.85;
        await mediaEl.play();
        setIsMusicPlaying(true);
      } catch {
        setIsMusicPlaying(false);
      }
    }
  }, [isMusicPlaying]);

  const handleReplayIntro = () => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    setIntroRunKey((prev) => prev + 1);
    setIntroActive(true);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#FAF5EB] text-[#2D0711]">
        {/* Persistent Wedding Audio Track playing seamlessly from landing intro through the entire site */}
        {weddingConfig.audio.trackUrl && (
          <audio
            ref={musicMediaRef}
            src={weddingConfig.audio.trackUrl}
            loop
            preload="metadata"
            onPlay={() => setIsMusicPlaying(true)}
            onPause={() => setIsMusicPlaying(false)}
            className="hidden"
            aria-hidden="true"
          />
        )}

        {/* Initial Royal Temple Loading Curtain */}
        <LoadingCurtain visible={isLoading} />

        {/* Single Opening Cinematic Intro Video */}
        {!isLoading && introActive && (
          <CinematicIntro
            key={introRunKey}
            onComplete={() => setIntroActive(false)}
            isMusicPlaying={isMusicPlaying}
            onToggleMusic={handleToggleMusic}
          />
        )}

        {/* Main 12-Section Royal Wedding Invitation Homepage */}
        {!introActive && (
          <>
            <Navbar />
            <main>
              <HeroSection onReplayIntro={handleReplayIntro} />
              <DivineBlessingsSection />
              <CoupleSection />
              <StorySection />
              <EventsSection />
              <VenueMapSection />
              <GallerySection />
              <GuestbookWishesSection />
              <FamilyRsvpThankYou onReplayIntro={handleReplayIntro} />
            </main>
            <FloatingControls
              isMusicPlaying={isMusicPlaying}
              onToggleMusic={handleToggleMusic}
            />
          </>
        )}
      </div>
    </MotionConfig>
  );
}
