"use client";

import React, { useState, useEffect, useCallback, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, Crown, Heart } from "lucide-react";
import { weddingData } from "@/config/weddingData";

interface EnvelopeOpeningProps {
  onOpen: () => void;
  onStartAudio?: () => void;
  isOpen: boolean;
}

function usePetals(count: number) {
  return useMemo(() => {
    const rng = (seed: number) => {
      let s = seed;
      return () => {
        s = (s * 16807) % 2147483647;
        return s / 2147483647;
      };
    };
    const r = rng(42);
    return Array.from({ length: count }, (_, i) => ({
      id: i,
      left: `${r() * 100}%`,
      size: 6 + r() * 12,
      delay: r() * 8,
      duration: 7 + r() * 9,
      drift: (r() - 0.5) * 50,
      rotation: r() * 360,
      color:
        i % 4 === 0
          ? "rgba(220,201,232,0.45)"
          : i % 4 === 1
          ? "rgba(199,167,123,0.35)"
          : i % 4 === 2
          ? "rgba(255,235,245,0.5)"
          : "rgba(255,255,255,0.55)",
    }));
  }, [count]);
}

function useShimmer(count: number) {
  return useMemo(() => {
    const rng = (seed: number) => {
      let s = seed;
      return () => {
        s = (s * 48271) % 2147483647;
        return s / 2147483647;
      };
    };
    const r = rng(99);
    return Array.from({ length: count }, (_, i) => ({
      id: i,
      left: `${5 + r() * 90}%`,
      top: `${5 + r() * 90}%`,
      size: 2 + r() * 3,
      delay: r() * 6,
      duration: 3 + r() * 4,
    }));
  }, [count]);
}

export default function EnvelopeOpening({
  onOpen,
  onStartAudio,
  isOpen,
}: EnvelopeOpeningProps) {
  const [isOpening, setIsOpening] = useState(false);
  const [sealCracked, setSealCracked] = useState(false);
  const [vipGuestName, setVipGuestName] = useState<string | null>(null);

  const petals = usePetals(16);
  const shimmer = useShimmer(10);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      const guestParam = params.get("guest") || params.get("to");
      if (guestParam) {
        try {
          setVipGuestName(decodeURIComponent(guestParam));
        } catch {
          setVipGuestName(guestParam);
        }
      }
    }
  }, []);

  useEffect(() => {
    if (isOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [isOpen]);

  const handleOpenClick = useCallback(() => {
    if (isOpening) return;
    onStartAudio?.();
    if (typeof navigator !== "undefined" && navigator.vibrate) {
      try {
        navigator.vibrate([30, 20, 60]);
      } catch {}
    }
    setSealCracked(true);
    setIsOpening(true);
    setTimeout(() => onOpen(), 550);
  }, [isOpening, onOpen, onStartAudio]);

  if (isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        key="envelope-splash"
        initial={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className="fixed inset-0 z-50 flex items-center justify-center overflow-x-clip overflow-y-auto py-4"
        role="region"
        aria-label="Digital wedding envelope cover"
      >
        {/* Background */}
        <div
          className="absolute inset-0 z-0"
          style={{
            background:
              "linear-gradient(135deg, #FAF7FC 0%, #F5F0F8 30%, #EDE4F0 55%, #FFFCFE 100%)",
          }}
        >
          <div
            className="absolute inset-0 opacity-30"
            style={{
              background:
                "radial-gradient(ellipse 60% 50% at 50% 45%, rgba(199,167,123,0.25) 0%, transparent 70%)",
            }}
          />
        </div>

        {/* Falling Petals */}
        <div className="absolute inset-0 z-[1] pointer-events-none overflow-hidden">
          {petals.map((p) => (
            <motion.div
              key={`petal-${p.id}`}
              className="absolute"
              style={{
                left: p.left,
                top: -20,
                width: p.size,
                height: p.size * 0.7,
                borderRadius: "50% 50% 50% 0",
                background: p.color,
              }}
              animate={{
                y: [0, typeof window !== "undefined" ? window.innerHeight + 40 : 1000],
                x: [0, p.drift],
                rotate: [p.rotation, p.rotation + 180],
                opacity: [0, 0.8, 0.7, 0],
              }}
              transition={{
                duration: p.duration,
                repeat: Infinity,
                delay: p.delay,
                ease: "linear",
              }}
            />
          ))}
        </div>

        {/* Gold Shimmer Dots */}
        <div className="absolute inset-0 z-[2] pointer-events-none overflow-hidden">
          {shimmer.map((s) => (
            <motion.div
              key={`shm-${s.id}`}
              className="absolute rounded-full"
              style={{
                left: s.left,
                top: s.top,
                width: s.size,
                height: s.size,
                background:
                  "radial-gradient(circle, rgba(199,167,123,0.7) 0%, transparent 70%)",
              }}
              animate={{
                opacity: [0, 0.9, 0],
                scale: [0.5, 1.25, 0.5],
              }}
              transition={{
                duration: s.duration,
                repeat: Infinity,
                delay: s.delay,
                ease: "easeInOut",
              }}
            />
          ))}
        </div>

        {/* Decorative Viewport Corners */}
        <svg
          aria-hidden="true"
          className="hidden sm:block absolute top-6 left-6 w-24 h-24 z-[3] opacity-25 text-gold-600 pointer-events-none"
          viewBox="0 0 100 100"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.2"
        >
          <path d="M5 95 C5 50, 10 20, 40 10 C55 5, 70 8, 80 15" strokeLinecap="round" />
          <path d="M5 80 C10 55, 15 35, 35 20 C45 12, 55 15, 60 22" strokeLinecap="round" />
        </svg>
        <svg
          aria-hidden="true"
          className="hidden sm:block absolute top-6 right-6 w-24 h-24 z-[3] opacity-25 text-gold-600 scale-x-[-1] pointer-events-none"
          viewBox="0 0 100 100"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.2"
        >
          <path d="M5 95 C5 50, 10 20, 40 10 C55 5, 70 8, 80 15" strokeLinecap="round" />
          <path d="M5 80 C10 55, 15 35, 35 20 C45 12, 55 15, 60 22" strokeLinecap="round" />
        </svg>

        {/* Main Envelope Container */}
        <div
          className="relative z-10 w-full max-w-[21rem] sm:max-w-md md:max-w-lg mx-auto px-3 sm:px-4"
          style={{ perspective: "1400px" }}
        >
          {/* 3D Flap */}
          <motion.div
            className="absolute -top-[2px] left-3 right-3 sm:left-4 sm:right-4 h-16 sm:h-24 z-30 origin-top pointer-events-none"
            style={{ transformStyle: "preserve-3d" }}
            initial={{ rotateX: 0 }}
            animate={isOpening ? { rotateX: -180, opacity: 0 } : { rotateX: 0, opacity: 1 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            <div
              className="w-full h-full rounded-t-2xl"
              style={{
                background: "linear-gradient(180deg, #EDE4F0 0%, #F5F0F8 40%, #DCC9E8 100%)",
                clipPath: "polygon(0 0, 100% 0, 50% 100%)",
                borderBottom: "1.5px solid rgba(199,167,123,0.25)",
                backfaceVisibility: "hidden",
              }}
            />
          </motion.div>

          {/* Corner Filigree SVG on Card */}
          <div aria-hidden="true" className="hidden sm:block absolute top-0 left-4 w-16 h-16 pointer-events-none opacity-60 z-20">
            <img src="/images/decorations/royal_floral_corner.svg" alt="" className="w-full h-full" />
          </div>
          <div aria-hidden="true" className="hidden sm:block absolute top-0 right-4 w-16 h-16 pointer-events-none opacity-60 rotate-90 z-20">
            <img src="/images/decorations/royal_floral_corner.svg" alt="" className="w-full h-full" />
          </div>

          {/* Envelope Card Body */}
          <motion.div
            initial={{ scale: 0.96, y: 12, opacity: 0 }}
            animate={
              isOpening
                ? { scale: 1.03, y: -20, opacity: 0 }
                : { scale: 1, y: 0, opacity: 1 }
            }
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="rounded-2xl sm:rounded-[2rem] px-5 py-7 sm:p-10 md:p-12 text-center relative overflow-hidden border border-gold-400/50"
            style={{
              background:
                "linear-gradient(145deg, rgba(255,252,254,0.97) 0%, rgba(248,244,250,0.95) 50%, rgba(255,252,254,0.97) 100%)",
              boxShadow:
                "0 12px 48px rgba(73,54,79,0.12), inset 0 1px 0 rgba(255,255,255,0.8)",
            }}
          >
            <div className="absolute inset-3 sm:inset-4 rounded-xl sm:rounded-2xl border border-gold-400/20 pointer-events-none" />

            {vipGuestName && (
              <div className="mb-4 py-2 px-4 rounded-xl bg-gradient-to-r from-lilac-100/80 via-gold-100/60 to-lilac-100/80 border border-gold-400/50 inline-flex items-center gap-2">
                <Crown className="w-4 h-4 text-gold-700 shrink-0" aria-hidden="true" />
                <span className="font-serif italic text-xs sm:text-sm text-lilac-950 font-bold tracking-wide">
                  Specially Invited: {vipGuestName}
                </span>
              </div>
            )}

            {/* Monogram Wax Seal */}
            <button
              type="button"
              onClick={handleOpenClick}
              aria-label="Open wedding invitation seal"
              className="w-20 h-20 sm:w-24 sm:h-24 mx-auto mb-4 sm:mb-5 relative cursor-pointer group rounded-full block"
            >
              <img
                src="/images/decorations/monogram_seal.svg"
                alt="R & R Monogram Crest"
                className={`w-full h-full drop-shadow-lg group-hover:scale-105 transition-transform duration-300 ${
                  sealCracked ? "brightness-110 scale-110" : ""
                }`}
              />
              <span className="absolute inset-0 rounded-full border border-gold-400/40 pointer-events-none" />
            </button>

            <p className="font-serif italic text-sm sm:text-base text-gold-700 font-medium tracking-wide mb-1.5 sm:mb-2">
              &ldquo;With praise and thanksgiving to God&rdquo;
            </p>

            <p className="font-cinzel text-xs tracking-[0.18em] uppercase text-slateMuted font-semibold mb-2 sm:mb-3">
              Together with our families
            </p>

            {/* Splash Title uses semantic <p> so main Hero preserves unique page <h1> */}
            <div className="my-2 sm:my-3">
              <p className="font-serif text-3xl md:text-4xl font-bold text-lilac-950 tracking-tight leading-tight">
                {weddingData.couple.groom.shortName}
                <span className="flex items-center justify-center gap-3 my-1">
                  <span className="h-[1px] w-10 sm:w-12 bg-gold-400/70" aria-hidden="true" />
                  <Heart className="w-4 h-4 sm:w-5 sm:h-5 text-gold-600 fill-gold-400/40" aria-hidden="true" />
                  <span className="h-[1px] w-10 sm:w-12 bg-gold-400/70" aria-hidden="true" />
                </span>
                {weddingData.couple.bride.shortName}
              </p>
            </div>

            <p className="font-serif italic text-xs sm:text-sm text-lilac-800 mb-4 sm:mb-5">
              &ldquo;A celebration of love, faith and forever.&rdquo;
            </p>

            <div className="inline-block px-4 py-1.5 rounded-full bg-lilac-100/70 border border-lilac-300/60 text-xs font-cinzel tracking-widest text-lilac-950 font-semibold mb-5 sm:mb-6">
              {weddingData.event.date.fullDateString.toUpperCase()}
            </div>

            <div className="relative">
              <button
                type="button"
                onClick={handleOpenClick}
                disabled={isOpening}
                className="w-full py-3.5 sm:py-4 px-5 sm:px-6 min-h-[48px] bg-gradient-to-r from-lilac-900 via-lilac-800 to-lilac-950 hover:from-lilac-800 hover:to-lilac-900 text-pearl font-serif text-base sm:text-lg tracking-wide rounded-xl sm:rounded-2xl transition-all duration-300 flex items-center justify-center gap-2.5 shadow-lg group disabled:opacity-75"
              >
                <Sparkles
                  className={`w-5 h-5 text-gold-300 transition-transform ${
                    isOpening ? "animate-spin" : "group-hover:scale-110"
                  }`}
                  aria-hidden="true"
                />
                <span>{isOpening ? "Opening Your Invitation..." : "Open Your Invitation"}</span>
              </button>
            </div>
          </motion.div>

          {/* Skip Button — >=44px accessible touch height */}
          <div className="text-center mt-2">
            <button
              type="button"
              onClick={onOpen}
              className="text-xs font-medium text-lilac-900/80 hover:text-lilac-950 underline underline-offset-4 tracking-wider min-h-[44px] py-2.5 px-4 rounded-xl transition inline-flex items-center justify-center"
            >
              Skip intro &amp; view wedding details directly
            </button>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
