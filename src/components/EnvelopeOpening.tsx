"use client";

import React, { useState, useEffect, useCallback, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, Crown, Heart } from "lucide-react";
import { weddingData } from "@/config/weddingData";

interface EnvelopeOpeningProps {
  onOpen: () => void;
  isOpen: boolean;
}

/* ------------------------------------------------------------------ */
/*  Luxury 3D Satin-Ribbon & Unfolding Envelope Splash Screen         */
/*  Pure CSS + Framer Motion — no video, fully responsive              */
/* ------------------------------------------------------------------ */

/* Floating petal data (memoised so it's stable across renders) */
function usePetals(count: number) {
  return useMemo(() => {
    const rng = (seed: number) => {
      let s = seed;
      return () => { s = (s * 16807 + 0) % 2147483647; return s / 2147483647; };
    };
    const r = rng(42);
    return Array.from({ length: count }, (_, i) => ({
      id: i,
      left: `${r() * 100}%`,
      size: 6 + r() * 14,
      delay: r() * 8,
      duration: 7 + r() * 9,
      drift: (r() - 0.5) * 60,
      rotation: r() * 360,
      color: i % 4 === 0
        ? "rgba(220,201,232,0.45)"   // lilac
        : i % 4 === 1
        ? "rgba(199,167,123,0.35)"   // gold
        : i % 4 === 2
        ? "rgba(255,235,245,0.5)"    // blush pink
        : "rgba(255,255,255,0.55)",  // pearl white
    }));
  }, [count]);
}

/* Shimmer dot data */
function useShimmer(count: number) {
  return useMemo(() => {
    const rng = (seed: number) => {
      let s = seed;
      return () => { s = (s * 48271 + 0) % 2147483647; return s / 2147483647; };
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

export default function EnvelopeOpening({ onOpen, isOpen }: EnvelopeOpeningProps) {
  const [isOpening, setIsOpening] = useState(false);
  const [sealCracked, setSealCracked] = useState(false);
  const [vipGuestName, setVipGuestName] = useState<string | null>(null);

  const petals = usePetals(22);
  const shimmer = useShimmer(14);

  /* Parse VIP guest name */
  useEffect(() => {
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      const guestParam = params.get("guest") || params.get("to");
      if (guestParam) {
        try { setVipGuestName(decodeURIComponent(guestParam)); }
        catch { setVipGuestName(guestParam); }
      }
    }
  }, []);

  /* Lock background scroll */
  useEffect(() => {
    if (isOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = prev; };
  }, [isOpen]);

  const handleOpenClick = useCallback(() => {
    if (isOpening) return;
    if (typeof navigator !== "undefined" && navigator.vibrate) {
      try { navigator.vibrate([40, 30, 80]); } catch {}
    }
    setSealCracked(true);
    setIsOpening(true);
    setTimeout(() => onOpen(), 2400);
  }, [isOpening, onOpen]);

  if (isOpen) return null;

  /* ━━━━━━━━━━━━━━━━━━━━━━ RENDER ━━━━━━━━━━━━━━━━━━━━━━ */
  return (
    <AnimatePresence>
      <motion.div
        key="envelope-splash"
        initial={{ opacity: 1 }}
        exit={{ opacity: 0, scale: 1.04 }}
        transition={{ duration: 0.9, ease: "easeInOut" }}
        className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden"
      >
        {/* ═══════ ANIMATED GRADIENT BACKGROUND ═══════ */}
        <div className="absolute inset-0 z-0">
          {/* Base gradient — slow hue shift */}
          <motion.div
            className="absolute inset-0"
            animate={{
              background: [
                "linear-gradient(135deg, #FAF7FC 0%, #F5F0F8 25%, #EDE4F0 50%, #F8F4FA 75%, #FFFCFE 100%)",
                "linear-gradient(135deg, #FFF8F0 0%, #F8F0F6 25%, #F0E6F4 50%, #F5EDE8 75%, #FAF7FC 100%)",
                "linear-gradient(135deg, #FAF7FC 0%, #F5F0F8 25%, #EDE4F0 50%, #F8F4FA 75%, #FFFCFE 100%)",
              ],
            }}
            transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
          />
          {/* Soft radial glow — warm gold centre */}
          <div
            className="absolute inset-0 opacity-30"
            style={{
              background: "radial-gradient(ellipse 60% 50% at 50% 45%, rgba(199,167,123,0.25) 0%, transparent 70%)",
            }}
          />
          {/* Corner floral blush accents */}
          <div
            className="absolute -top-20 -left-20 w-72 h-72 sm:w-96 sm:h-96 rounded-full opacity-20 blur-3xl"
            style={{ background: "radial-gradient(circle, #DCC9E8 0%, transparent 70%)" }}
          />
          <div
            className="absolute -bottom-20 -right-20 w-72 h-72 sm:w-96 sm:h-96 rounded-full opacity-20 blur-3xl"
            style={{ background: "radial-gradient(circle, #E8D4C0 0%, transparent 70%)" }}
          />
          <div
            className="absolute top-1/3 -right-10 w-48 h-48 rounded-full opacity-15 blur-2xl"
            style={{ background: "radial-gradient(circle, #F0D4E0 0%, transparent 70%)" }}
          />
        </div>

        {/* ═══════ FALLING FLOWER PETALS ═══════ */}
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
                filter: "blur(0.5px)",
                transformOrigin: "center center",
              }}
              animate={{
                y: [0, typeof window !== "undefined" ? window.innerHeight + 40 : 1000],
                x: [0, p.drift],
                rotate: [p.rotation, p.rotation + 180 + (p.id % 2 === 0 ? 90 : -90)],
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

        {/* ═══════ GOLD SHIMMER PARTICLES ═══════ */}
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
                background: s.id % 2 === 0
                  ? "radial-gradient(circle, rgba(199,167,123,0.7) 0%, transparent 70%)"
                  : "radial-gradient(circle, rgba(255,255,255,0.8) 0%, transparent 70%)",
              }}
              animate={{
                opacity: [0, 1, 0],
                scale: [0.4, 1.3, 0.4],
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

        {/* ═══════ DECORATIVE CORNER FLOURISHES ═══════ */}
        {/* These vine-like ornamental lines frame the viewport edges */}
        <svg className="absolute top-3 left-3 sm:top-6 sm:left-6 w-16 h-16 sm:w-28 sm:h-28 z-[3] opacity-25 text-gold-600" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1.2">
          <path d="M5 95 C5 50, 10 20, 40 10 C55 5, 70 8, 80 15" strokeLinecap="round"/>
          <path d="M5 80 C10 55, 15 35, 35 20 C45 12, 55 15, 60 22" strokeLinecap="round"/>
          <circle cx="42" cy="8" r="3" fill="currentColor" opacity="0.3"/>
          <circle cx="82" cy="15" r="2.5" fill="currentColor" opacity="0.3"/>
        </svg>
        <svg className="absolute top-3 right-3 sm:top-6 sm:right-6 w-16 h-16 sm:w-28 sm:h-28 z-[3] opacity-25 text-gold-600 scale-x-[-1]" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1.2">
          <path d="M5 95 C5 50, 10 20, 40 10 C55 5, 70 8, 80 15" strokeLinecap="round"/>
          <path d="M5 80 C10 55, 15 35, 35 20 C45 12, 55 15, 60 22" strokeLinecap="round"/>
          <circle cx="42" cy="8" r="3" fill="currentColor" opacity="0.3"/>
          <circle cx="82" cy="15" r="2.5" fill="currentColor" opacity="0.3"/>
        </svg>
        <svg className="absolute bottom-3 left-3 sm:bottom-6 sm:left-6 w-16 h-16 sm:w-28 sm:h-28 z-[3] opacity-25 text-gold-600 scale-y-[-1]" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1.2">
          <path d="M5 95 C5 50, 10 20, 40 10 C55 5, 70 8, 80 15" strokeLinecap="round"/>
          <path d="M5 80 C10 55, 15 35, 35 20 C45 12, 55 15, 60 22" strokeLinecap="round"/>
          <circle cx="42" cy="8" r="3" fill="currentColor" opacity="0.3"/>
        </svg>
        <svg className="absolute bottom-3 right-3 sm:bottom-6 sm:right-6 w-16 h-16 sm:w-28 sm:h-28 z-[3] opacity-25 text-gold-600 scale-[-1]" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1.2">
          <path d="M5 95 C5 50, 10 20, 40 10 C55 5, 70 8, 80 15" strokeLinecap="round"/>
          <path d="M5 80 C10 55, 15 35, 35 20 C45 12, 55 15, 60 22" strokeLinecap="round"/>
          <circle cx="42" cy="8" r="3" fill="currentColor" opacity="0.3"/>
        </svg>

        {/* ═══════ MAIN ENVELOPE CONTAINER ═══════ */}
        <div
          className="relative z-10 w-full max-w-[22rem] sm:max-w-md md:max-w-lg mx-auto px-3 sm:px-4"
          style={{ perspective: "1400px" }}
        >
          {/* ── 3D Envelope Top Flap ── */}
          <motion.div
            className="absolute -top-[2px] left-3 right-3 sm:left-4 sm:right-4 h-20 sm:h-24 z-30 origin-top"
            style={{ transformStyle: "preserve-3d" }}
            initial={{ rotateX: 0 }}
            animate={isOpening ? { rotateX: -180, opacity: 0 } : { rotateX: 0, opacity: 1 }}
            transition={{
              duration: 1.4,
              ease: [0.22, 1, 0.36, 1],
              delay: isOpening ? 0.3 : 0,
            }}
          >
            <div
              className="w-full h-full rounded-t-2xl"
              style={{
                background: "linear-gradient(180deg, #EDE4F0 0%, #F5F0F8 40%, #DCC9E8 100%)",
                clipPath: "polygon(0 0, 100% 0, 50% 100%)",
                borderBottom: "1.5px solid rgba(199,167,123,0.25)",
                boxShadow: "0 4px 24px rgba(0,0,0,0.06)",
                backfaceVisibility: "hidden",
              }}
            />
          </motion.div>

          {/* ── Satin Ribbon Cross (before opening) ── */}
          <AnimatePresence>
            {!isOpening && (
              <>
                {/* Horizontal ribbon */}
                <motion.div
                  key="ribbon-h"
                  className="absolute top-1/2 -translate-y-1/2 left-3 right-3 sm:left-4 sm:right-4 z-[25] pointer-events-none"
                  exit={{ scaleX: 0, opacity: 0 }}
                  transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                  style={{ height: 7 }}
                >
                  <div className="w-full h-full rounded-full" style={{
                    background: "linear-gradient(90deg, transparent 0%, rgba(199,167,123,0.35) 15%, rgba(220,201,232,0.45) 50%, rgba(199,167,123,0.35) 85%, transparent 100%)",
                    boxShadow: "0 1px 6px rgba(199,167,123,0.15)",
                  }} />
                </motion.div>
                {/* Vertical ribbon */}
                <motion.div
                  key="ribbon-v"
                  className="absolute top-0 bottom-14 sm:bottom-12 left-1/2 -translate-x-1/2 z-[25] pointer-events-none"
                  exit={{ scaleY: 0, opacity: 0 }}
                  transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.05 }}
                  style={{ width: 7 }}
                >
                  <div className="w-full h-full rounded-full" style={{
                    background: "linear-gradient(180deg, transparent 0%, rgba(199,167,123,0.35) 10%, rgba(220,201,232,0.45) 50%, rgba(199,167,123,0.35) 90%, transparent 100%)",
                    boxShadow: "1px 0 6px rgba(199,167,123,0.15)",
                  }} />
                </motion.div>
                {/* Centre bow knot */}
                <motion.div
                  key="ribbon-bow"
                  className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-[26] pointer-events-none"
                  exit={{ scale: 0, opacity: 0 }}
                  transition={{ duration: 0.5 }}
                >
                  <div className="relative w-10 h-10 sm:w-12 sm:h-12">
                    {/* Left loop */}
                    <div className="absolute top-1/2 left-0 -translate-y-1/2 w-5 h-6 sm:w-6 sm:h-7 rounded-full border-2 border-gold-400/50" style={{
                      background: "linear-gradient(135deg, rgba(199,167,123,0.3) 0%, rgba(220,201,232,0.3) 100%)",
                      transform: "translateY(-50%) rotate(-15deg)",
                    }} />
                    {/* Right loop */}
                    <div className="absolute top-1/2 right-0 -translate-y-1/2 w-5 h-6 sm:w-6 sm:h-7 rounded-full border-2 border-gold-400/50" style={{
                      background: "linear-gradient(135deg, rgba(220,201,232,0.3) 0%, rgba(199,167,123,0.3) 100%)",
                      transform: "translateY(-50%) rotate(15deg)",
                    }} />
                    {/* Centre knot */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 sm:w-4 sm:h-4 rounded-full bg-gradient-to-br from-gold-400/60 to-lilac-300/50 border border-gold-500/40" />
                  </div>
                </motion.div>
              </>
            )}
          </AnimatePresence>

          {/* ── Ribbon Parting Animation (on open) ── */}
          <AnimatePresence>
            {isOpening && (
              <>
                {/* Left ribbon */}
                <motion.div
                  key="part-l"
                  className="absolute top-1/2 -translate-y-1/2 left-3 sm:left-4 z-[25] pointer-events-none"
                  style={{ height: 7, width: "48%" }}
                  initial={{ x: 0, opacity: 1 }}
                  animate={{ x: "-120%", opacity: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="w-full h-full rounded-full" style={{
                    background: "linear-gradient(90deg, transparent 0%, rgba(199,167,123,0.4) 50%, rgba(220,201,232,0.5) 100%)",
                  }} />
                </motion.div>
                {/* Right ribbon */}
                <motion.div
                  key="part-r"
                  className="absolute top-1/2 -translate-y-1/2 right-3 sm:right-4 z-[25] pointer-events-none"
                  style={{ height: 7, width: "48%" }}
                  initial={{ x: 0, opacity: 1 }}
                  animate={{ x: "120%", opacity: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="w-full h-full rounded-full" style={{
                    background: "linear-gradient(90deg, rgba(220,201,232,0.5) 0%, rgba(199,167,123,0.4) 50%, transparent 100%)",
                  }} />
                </motion.div>
                {/* Top vertical */}
                <motion.div
                  key="part-t"
                  className="absolute top-0 left-1/2 -translate-x-1/2 z-[25] pointer-events-none"
                  style={{ width: 7, height: "46%" }}
                  initial={{ y: 0, opacity: 1 }}
                  animate={{ y: "-120%", opacity: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.05 }}
                >
                  <div className="w-full h-full rounded-full" style={{
                    background: "linear-gradient(180deg, transparent 0%, rgba(199,167,123,0.4) 50%, rgba(220,201,232,0.5) 100%)",
                  }} />
                </motion.div>
                {/* Bottom vertical */}
                <motion.div
                  key="part-b"
                  className="absolute bottom-14 sm:bottom-12 left-1/2 -translate-x-1/2 z-[25] pointer-events-none"
                  style={{ width: 7, height: "46%" }}
                  initial={{ y: 0, opacity: 1 }}
                  animate={{ y: "120%", opacity: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.05 }}
                >
                  <div className="w-full h-full rounded-full" style={{
                    background: "linear-gradient(180deg, rgba(220,201,232,0.5) 0%, rgba(199,167,123,0.4) 50%, transparent 100%)",
                  }} />
                </motion.div>
              </>
            )}
          </AnimatePresence>

          {/* ── Corner Filigree SVG on the Card ── */}
          <div className="absolute top-0 left-3 sm:left-4 w-12 h-12 sm:w-20 sm:h-20 pointer-events-none opacity-60 z-20">
            <img src="/images/decorations/royal_floral_corner.svg" alt="" className="w-full h-full drop-shadow-sm" />
          </div>
          <div className="absolute top-0 right-3 sm:right-4 w-12 h-12 sm:w-20 sm:h-20 pointer-events-none opacity-60 rotate-90 z-20">
            <img src="/images/decorations/royal_floral_corner.svg" alt="" className="w-full h-full drop-shadow-sm" />
          </div>
          <div className="absolute bottom-14 left-3 sm:bottom-12 sm:left-4 w-12 h-12 sm:w-20 sm:h-20 pointer-events-none opacity-60 -rotate-90 z-20">
            <img src="/images/decorations/royal_floral_corner.svg" alt="" className="w-full h-full drop-shadow-sm" />
          </div>
          <div className="absolute bottom-14 right-3 sm:bottom-12 sm:right-4 w-12 h-12 sm:w-20 sm:h-20 pointer-events-none opacity-60 rotate-180 z-20">
            <img src="/images/decorations/royal_floral_corner.svg" alt="" className="w-full h-full drop-shadow-sm" />
          </div>

          {/* ═══════ ENVELOPE CARD BODY ═══════ */}
          <motion.div
            initial={{ scale: 0.92, y: 20, opacity: 0 }}
            animate={
              isOpening
                ? { scale: 1.03, y: -40, opacity: [1, 1, 0] }
                : { scale: 1, y: 0, opacity: 1 }
            }
            transition={
              isOpening
                ? { duration: 1.8, ease: [0.22, 1, 0.36, 1], delay: 0.6, times: [0, 0.7, 1] }
                : { duration: 0.7, ease: "easeOut" }
            }
            className="rounded-2xl sm:rounded-[2rem] px-5 py-7 sm:p-10 md:p-12 text-center relative overflow-hidden border border-gold-400/40"
            style={{
              background: "linear-gradient(145deg, rgba(250,247,252,0.95) 0%, rgba(248,244,250,0.92) 40%, rgba(245,240,248,0.9) 70%, rgba(250,247,252,0.95) 100%)",
              backdropFilter: "blur(20px) saturate(1.15)",
              boxShadow: "0 12px 64px rgba(139,100,167,0.1), 0 4px 24px rgba(199,167,123,0.06), inset 0 1px 0 rgba(255,255,255,0.7)",
            }}
          >
            {/* Inner decorative border */}
            <div className="absolute inset-3 sm:inset-4 rounded-xl sm:rounded-2xl border border-gold-400/15 pointer-events-none" />

            {/* ── VIP Guest Greeting ── */}
            {vipGuestName && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.5 }}
                className="mb-4 sm:mb-5 py-2 px-4 rounded-xl bg-gradient-to-r from-lilac-100/70 via-gold-100/50 to-lilac-100/70 border border-gold-400/40 inline-flex items-center gap-2"
              >
                <Crown className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-gold-700 shrink-0" />
                <span className="font-serif italic text-[11px] sm:text-sm text-lilac-950 font-bold tracking-wide">
                  Specially Invited: {vipGuestName}
                </span>
              </motion.div>
            )}

            {/* ── Monogram Wax Seal ── */}
            <button
              type="button"
              onClick={handleOpenClick}
              aria-label="Open wedding invitation seal"
              className="w-20 h-20 sm:w-24 sm:h-24 mx-auto mb-4 sm:mb-5 relative cursor-pointer group rounded-full block"
            >
              {/* Breathing glow ring */}
              <motion.span
                className="absolute inset-[-8px] rounded-full"
                style={{ border: "2px solid rgba(199,167,123,0.2)" }}
                animate={
                  sealCracked
                    ? { scale: [1, 1.4], opacity: [0.5, 0] }
                    : { scale: [1, 1.15, 1], opacity: [0.15, 0.4, 0.15] }
                }
                transition={{
                  duration: sealCracked ? 0.6 : 3.5,
                  repeat: sealCracked ? 0 : Infinity,
                  ease: "easeInOut",
                }}
              />
              <motion.img
                src="/images/decorations/monogram_seal.svg"
                alt="R & R Monogram Crest"
                fetchPriority="high"
                animate={
                  sealCracked
                    ? { scale: [1, 1.18, 0.88], rotate: [0, 10, -6, 0] }
                    : { rotate: [0, 1.5, -1.5, 0] }
                }
                transition={{
                  duration: sealCracked ? 0.5 : 6,
                  repeat: sealCracked ? 0 : Infinity,
                }}
                className={`w-full h-full drop-shadow-lg group-hover:scale-105 transition-transform duration-300 ${
                  sealCracked ? "brightness-110" : ""
                }`}
              />
              <span className="absolute inset-0 rounded-full border border-gold-400/40 pointer-events-none" />
            </button>

            {/* ── Quote ── */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="font-serif italic text-xs sm:text-sm md:text-base text-gold-700 font-medium tracking-wide mb-1.5 sm:mb-2"
            >
              &ldquo;With praise and thanksgiving to God&rdquo;
            </motion.p>

            <p className="font-cinzel text-[9px] sm:text-[11px] tracking-[0.2em] sm:tracking-[0.22em] uppercase text-slateMuted font-semibold mb-2 sm:mb-3">
              Together with our families
            </p>

            {/* ── Couple Names ── */}
            <div className="my-2 sm:my-3">
              <motion.h1
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.35, duration: 0.6 }}
                className="font-serif text-2xl sm:text-3xl md:text-4xl font-bold text-lilac-950 tracking-tight leading-tight"
              >
                {weddingData.couple.groom.shortName}
                <span className="flex items-center justify-center gap-2 sm:gap-3 my-1 sm:my-1.5">
                  <motion.span
                    className="h-[1px] w-8 sm:w-12 bg-gold-400/70"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ delay: 0.5, duration: 0.4 }}
                  />
                  <Heart className="w-4 h-4 sm:w-5 sm:h-5 text-gold-500 fill-gold-400/40" />
                  <motion.span
                    className="h-[1px] w-8 sm:w-12 bg-gold-400/70"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ delay: 0.5, duration: 0.4 }}
                  />
                </span>
                {weddingData.couple.bride.shortName}
              </motion.h1>
            </div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="font-serif italic text-xs sm:text-sm text-lilac-800 mb-4 sm:mb-5"
            >
              &ldquo;A celebration of love, faith and forever.&rdquo;
            </motion.p>

            {/* ── Date Badge ── */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.6 }}
              className="inline-block px-3 sm:px-4 py-1 sm:py-1.5 rounded-full bg-lilac-100/60 border border-lilac-300/50 text-[10px] sm:text-xs font-cinzel tracking-widest text-lilac-900 font-semibold mb-5 sm:mb-7"
            >
              {weddingData.event.date.fullDateString.toUpperCase()}
            </motion.div>

            {/* ── Open Invitation Button ── */}
            <div className="relative">
              <motion.button
                type="button"
                onClick={handleOpenClick}
                disabled={isOpening}
                whileHover={isOpening ? {} : { scale: 1.02, y: -1 }}
                whileTap={isOpening ? {} : { scale: 0.97 }}
                className="w-full py-3 sm:py-4 px-5 sm:px-6 bg-gradient-to-r from-lilac-900 via-lilac-800 to-lilac-950 hover:from-lilac-800 hover:to-lilac-900 text-pearl font-serif text-base sm:text-lg tracking-wide rounded-xl sm:rounded-2xl transition-all duration-300 flex items-center justify-center gap-2.5 sm:gap-3 group disabled:opacity-75"
                style={{
                  boxShadow: "0 6px 32px rgba(107,70,133,0.22), 0 2px 8px rgba(0,0,0,0.08)",
                }}
              >
                {isOpening ? (
                  <>
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                    >
                      <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 text-gold-300" />
                    </motion.div>
                    <span className="text-sm sm:text-lg">Opening Your Invitation...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 text-gold-300 group-hover:scale-125 transition-transform" />
                    <span className="text-sm sm:text-lg">Open Your Invitation</span>
                  </>
                )}
              </motion.button>
            </div>
          </motion.div>

          {/* ── Skip Link ── */}
          <div className="text-center mt-3 sm:mt-4">
            <button
              type="button"
              onClick={onOpen}
              className="text-[10px] sm:text-xs font-medium text-lilac-800/70 hover:text-lilac-950 underline underline-offset-4 tracking-wider py-2 px-3 rounded-lg transition"
            >
              Skip intro &amp; view wedding details directly
            </button>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
