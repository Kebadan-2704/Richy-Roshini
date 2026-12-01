"use client";

import React, { useState, useEffect, useCallback, useRef } from "react";
import { Volume2, VolumeX, Pause, Play } from "lucide-react";
import EnvelopeOpening from "@/components/EnvelopeOpening";
import FloatingPetals from "@/components/FloatingPetals";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import Countdown from "@/components/Countdown";
import CalendarSync from "@/components/CalendarSync";
import ScriptureBanner from "@/components/ScriptureBanner";
import LoveStory from "@/components/LoveStory";
import StoryMapAndInfographic from "@/components/StoryMapAndInfographic";
import PhotoGallery from "@/components/PhotoGallery";
import EventTimeline from "@/components/EventTimeline";
import VenueSection from "@/components/VenueSection";
import GuestConcierge from "@/components/GuestConcierge";
import DressCodeGuide from "@/components/DressCodeGuide";
import WallOfBlessings from "@/components/WallOfBlessings";
import FamilySection from "@/components/FamilySection";
import Footer from "@/components/Footer";
import { weddingData } from "@/config/weddingData";

export default function WeddingPage() {
  const [invitationOpened, setInvitationOpened] = useState(false);
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [userMuted, setUserMuted] = useState(false);
  const [motionPaused, setMotionPaused] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const attemptAudioPlay = useCallback(() => {
    const audio = audioRef.current;
    if (!audio || userMuted) return;
    audio.muted = false;
    audio.volume = 0.75;
    if (audio.paused) {
      audio
        .play()
        .then(() => setIsPlayingAudio(true))
        .catch(() => {});
    }
  }, [userMuted]);

  useEffect(() => {
    const isOpened = sessionStorage.getItem("invitation_opened");
    const params = new URLSearchParams(window.location.search);
    if (isOpened === "true" || window.location.hash || params.get("open") === "true") {
      setInvitationOpened(true);
    }

    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) {
      setMotionPaused(true);
    }
    const onMqChange = (e: MediaQueryListEvent) => setMotionPaused(e.matches);
    mq.addEventListener?.("change", onMqChange);
    return () => mq.removeEventListener?.("change", onMqChange);
  }, []);

  // Control background floral video safely per reduced-motion / user preference
  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    if (motionPaused) {
      v.pause();
    } else if (invitationOpened) {
      v.play().catch(() => {});
    }
  }, [motionPaused, invitationOpened]);

  // Autoplay immediately on load/open and keep an unlocker listener attached until playing
  useEffect(() => {
    if (userMuted) return;

    const unlockPlayback = () => {
      const audio = audioRef.current;
      if (!audio || userMuted) return;
      audio.muted = false;
      audio.volume = 0.75;
      if (audio.paused) {
        audio
          .play()
          .then(() => {
            setIsPlayingAudio(true);
            cleanup();
          })
          .catch(() => {});
      } else {
        setIsPlayingAudio(true);
        cleanup();
      }
    };

    const cleanup = () => {
      window.removeEventListener("pointerdown", unlockPlayback, true);
      window.removeEventListener("touchstart", unlockPlayback, true);
      window.removeEventListener("click", unlockPlayback, true);
      window.removeEventListener("keydown", unlockPlayback, true);
    };

    window.addEventListener("pointerdown", unlockPlayback, { capture: true, passive: true });
    window.addEventListener("touchstart", unlockPlayback, { capture: true, passive: true });
    window.addEventListener("click", unlockPlayback, { capture: true, passive: true });
    window.addEventListener("keydown", unlockPlayback, { capture: true, passive: true });

    return cleanup;
  }, [userMuted]);

  const handleOpenInvitation = useCallback(() => {
    setInvitationOpened(true);
    sessionStorage.setItem("invitation_opened", "true");
    attemptAudioPlay();
    if (!window.location.hash) {
      window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    }
  }, [attemptAudioPlay]);

  const handleToggleAudio = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (userMuted || audio.paused) {
      setUserMuted(false);
      audio.muted = false;
      audio.volume = 0.75;
      audio
        .play()
        .then(() => setIsPlayingAudio(true))
        .catch(() => {});
    } else {
      audio.pause();
      setUserMuted(true);
      setIsPlayingAudio(false);
    }
  }, [userMuted]);

  const handleScrollToBlessings = useCallback(() => {
    const blessingsElement = document.getElementById("blessings");
    if (blessingsElement) {
      blessingsElement.scrollIntoView({ behavior: "smooth" });
    }
  }, []);

  return (
    <div className="relative min-h-screen bg-pearl text-lilac-900 overflow-x-clip selection:bg-lilac-300 selection:text-lilac-900">
      {/* Unmuted Background Wedding Music (loaded on demand when invitation opens) */}
      <audio
        ref={audioRef}
        src={weddingData.music.src}
        loop
        preload="none"
        playsInline
        onPlay={() => setIsPlayingAudio(true)}
        onPause={() => setIsPlayingAudio(false)}
        aria-hidden="true"
      />

      {/* 1. Dismissible Opening Envelope Overlay (does not block SSR main content) */}
      <EnvelopeOpening
        isOpen={invitationOpened}
        onOpen={handleOpenInvitation}
        onStartAudio={attemptAudioPlay}
      />

      {/* 2. Full SSR-Rendered Main Website Experience */}
      <div className="relative">
        {/* Site-Wide Fixed White Roses Video Background & Soft Pastel Veil */}
        <div className="fixed inset-0 z-0 pointer-events-none select-none overflow-hidden">
          <video
            ref={videoRef}
            autoPlay={!motionPaused}
            loop
            muted
            playsInline
            preload="none"
            poster="/videos/flower-bg-poster.jpg"
            aria-hidden="true"
            className="w-full h-full object-cover opacity-35 scale-105"
          >
            <source src="/videos/flower-bg.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-gradient-to-b from-pearl/85 via-lilac-50/82 to-pearl/88 backdrop-blur-[1px]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_30%,rgba(255,252,254,0.75)_100%)]" />
        </div>

        <FloatingPetals paused={motionPaused || !invitationOpened} />
        <Navbar onOpenBlessings={handleScrollToBlessings} />

        <main id="main-content" className="relative z-10" tabIndex={-1}>
          <HeroSection />

          <section
            id="countdown"
            className="py-14 px-4 bg-pearl/65 relative overflow-hidden border-y border-lilac-200/70 scroll-mt-24"
          >
            <Countdown />
            <CalendarSync />
          </section>

          <LoveStory />

          <StoryMapAndInfographic />

          <EventTimeline />

          <VenueSection />

          <GuestConcierge />

          <DressCodeGuide />

          <WallOfBlessings />

          <PhotoGallery />

          <ScriptureBanner />

          <FamilySection />
        </main>

        <Footer />

        {/* Floating Media Controls (visible once opened) */}
        {invitationOpened && (
          <div className="fixed bottom-4 right-4 z-40 flex items-center gap-2">
            <button
              type="button"
              onClick={() => setMotionPaused((prev) => !prev)}
              aria-label={motionPaused ? "Play background motion" : "Pause background motion"}
              title={motionPaused ? "Play Motion" : "Pause Motion"}
              className="w-11 h-11 rounded-full bg-lilac-950/85 hover:bg-lilac-900 text-gold-200 border border-gold-400/60 shadow-luxury backdrop-blur-md flex items-center justify-center transition hover:scale-105 active:scale-95"
            >
              {motionPaused ? (
                <Play className="w-4 h-4" aria-hidden="true" />
              ) : (
                <Pause className="w-4 h-4" aria-hidden="true" />
              )}
            </button>

            <button
              type="button"
              onClick={handleToggleAudio}
              aria-label={userMuted ? "Play background music" : "Mute background music"}
              title={userMuted ? "Play Music" : isPlayingAudio ? "Mute Music" : "Music On"}
              className="w-11 h-11 rounded-full bg-lilac-950/90 hover:bg-lilac-900 text-gold-200 border border-gold-400/70 shadow-luxury backdrop-blur-md flex items-center justify-center transition hover:scale-105 active:scale-95"
            >
              {userMuted ? (
                <VolumeX className="w-5 h-5 opacity-80" aria-hidden="true" />
              ) : (
                <Volume2
                  className={`w-5 h-5 ${!isPlayingAudio ? "animate-pulse" : ""}`}
                  aria-hidden="true"
                />
              )}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
