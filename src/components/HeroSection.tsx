"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Calendar, MapPin, Sparkles, Crown, CheckCircle2, ScrollText } from "lucide-react";
import { weddingData } from "@/config/weddingData";

export default function HeroSection() {
  const [vipGuestName, setVipGuestName] = useState<string | null>(null);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      const guest = params.get("guest") || params.get("to");
      if (guest) {
        try {
          setVipGuestName(decodeURIComponent(guest));
        } catch {
          setVipGuestName(guest);
        }
      }
    }
  }, []);

  return (
    <section
      id="hero"
      className="relative min-h-[calc(100vh-1rem)] flex items-center justify-center pt-24 pb-12 px-4 sm:px-6 overflow-hidden bg-transparent scroll-mt-24"
    >

      {/* Animated Ornamental Corner Floral Garlands */}
      <motion.div
        animate={{ scale: [1, 1.04, 1], opacity: [0.42, 0.62, 0.42] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-12 left-0 w-40 h-40 sm:w-64 sm:h-64 pointer-events-none select-none z-[1]"
      >
        <img src="/images/decorations/royal_floral_corner.svg" alt="" className="w-full h-full object-contain" />
      </motion.div>
      <motion.div
        animate={{ scale: [1, 1.04, 1], opacity: [0.42, 0.62, 0.42] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
        className="absolute top-12 right-0 w-40 h-40 sm:w-64 sm:h-64 pointer-events-none rotate-90 select-none z-[1]"
      >
        <img src="/images/decorations/royal_floral_corner.svg" alt="" className="w-full h-full object-contain" />
      </motion.div>
      <motion.div
        animate={{ scale: [1, 1.04, 1], opacity: [0.35, 0.55, 0.35] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 0.8 }}
        className="hidden sm:block absolute bottom-0 left-0 w-52 h-52 pointer-events-none -rotate-90 select-none z-[1]"
      >
        <img src="/images/decorations/royal_floral_corner.svg" alt="" className="w-full h-full object-contain" />
      </motion.div>
      <motion.div
        animate={{ scale: [1, 1.04, 1], opacity: [0.35, 0.55, 0.35] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 2.2 }}
        className="hidden sm:block absolute bottom-0 right-0 w-52 h-52 pointer-events-none rotate-180 select-none z-[1]"
      >
        <img src="/images/decorations/royal_floral_corner.svg" alt="" className="w-full h-full object-contain" />
      </motion.div>

      {/* Breathing Soft Pastel & Gold Ambient Auras */}
      <motion.div
        animate={{ scale: [1, 1.12, 1], opacity: [0.35, 0.55, 0.35] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/4 left-1/4 w-96 h-96 bg-lilac-200/45 rounded-full blur-3xl pointer-events-none z-[1]"
      />
      <motion.div
        animate={{ scale: [1.08, 0.96, 1.08], opacity: [0.25, 0.45, 0.25] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="absolute bottom-1/4 right-1/4 w-96 h-80 bg-gold-200/30 rounded-full blur-3xl pointer-events-none z-[1]"
      />

      <div className="max-w-6xl mx-auto w-full relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        {/* Left Column: Choreographed Animated Typography, Highlights & CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: "easeOut" }}
          className="lg:col-span-7 text-center lg:text-left"
        >
          {/* VIP Greeting Continuity Pill */}
          {vipGuestName && (
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.45 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gradient-to-r from-lilac-100 via-gold-100 to-lilac-100 border border-gold-400 text-lilac-950 text-xs font-serif font-bold mb-3 shadow-sm"
            >
              <Crown className="w-3.5 h-3.5 text-gold-700" />
              <span>Warmly Welcoming {vipGuestName}</span>
            </motion.div>
          )}

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="flex flex-col items-center lg:items-start mb-4"
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/90 backdrop-blur-sm border border-gold-400/80 text-lilac-950 text-[11px] font-cinzel tracking-[0.22em] uppercase font-semibold shadow-sm mb-3">
              <Sparkles className="w-3.5 h-3.5 text-gold-700 animate-pulse" />
              <span>With Praise &amp; Thanksgiving to God</span>
            </div>
            <p className="font-cinzel text-xs sm:text-sm tracking-[0.3em] uppercase text-lilac-800 font-semibold">
              The Holy Matrimony of
            </p>
          </motion.div>

          {/* Single semantic H1 for clean accessibility tree */}
          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="font-serif text-4xl sm:text-5xl xl:text-6xl font-extrabold tracking-tight gold-foil-metallic uppercase leading-[1.08]"
          >
            Richy John Samuel
            <span className="flex items-center justify-center lg:justify-start gap-4 my-2 h-12 sm:h-14">
              <motion.span
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.7, delay: 0.4 }}
                className="h-[1px] w-14 sm:w-24 bg-gradient-to-r from-transparent via-gold-500 to-transparent origin-right"
              />
              <span
                className="font-script text-5xl sm:text-6xl text-gold-700 normal-case font-normal leading-none"
                style={{ WebkitTextFillColor: "#70522A" }}
              >
                &amp;
              </span>
              <motion.span
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.7, delay: 0.4 }}
                className="h-[1px] w-14 sm:w-24 bg-gradient-to-r from-transparent via-gold-500 to-transparent origin-left"
              />
            </span>
            Dr. Roshini
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="font-serif italic text-base sm:text-xl text-lilac-800 max-w-xl mx-auto lg:mx-0 my-5 leading-relaxed"
          >
            &ldquo;{weddingData.couple.tagline}&rdquo;
          </motion.p>

          {/* Frosted Glass Date & Venue Highlights */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.42 }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 bg-white/90 backdrop-blur-md p-4 sm:p-5 rounded-2xl border border-gold-300 shadow-luxury mb-6 text-left"
          >
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-gold-100 to-lilac-100 border border-gold-300 flex items-center justify-center shrink-0">
                <Calendar className="w-5 h-5 text-gold-700" />
              </div>
              <div>
                <p className="font-cinzel text-[10px] tracking-widest text-gold-800 uppercase font-bold">
                  Matrimony Date
                </p>
                <p className="font-serif font-bold text-lilac-950 text-sm sm:text-base leading-snug">
                  Thursday, 28 Jan 2027
                </p>
                <p className="text-xs text-slateMuted font-medium">5:00 PM Onwards IST</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-gold-100 to-lilac-100 border border-gold-300 flex items-center justify-center shrink-0">
                <MapPin className="w-5 h-5 text-gold-700" />
              </div>
              <div>
                <p className="font-cinzel text-[10px] tracking-widest text-gold-800 uppercase font-bold">
                  Ceremony &amp; Reception
                </p>
                <p className="font-serif font-bold text-lilac-950 text-sm sm:text-base leading-snug">
                  TKV Palani Mahal
                </p>
                <p className="text-xs text-slateMuted font-medium">Mettupalayam – Annur Rd, Coimbatore</p>
              </div>
            </div>
          </motion.div>

          {/* Primary Action Row */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.52 }}
            className="flex flex-wrap items-center justify-center lg:justify-start gap-3"
          >
            <a
              href="#rsvp"
              className="px-6 py-3.5 bg-lilac-900 hover:bg-lilac-950 hover:-translate-y-0.5 text-pearl font-serif font-semibold text-sm tracking-wide rounded-xl shadow-luxury transition-all flex items-center gap-2"
            >
              <CheckCircle2 className="w-4 h-4 text-gold-300" />
              <span>Confirm Your RSVP</span>
            </a>
            <a
              href="#event-details"
              className="px-6 py-3.5 bg-white/95 hover:bg-lilac-50 hover:-translate-y-0.5 text-lilac-950 border border-gold-400 font-serif font-semibold text-sm tracking-wide rounded-xl shadow-sm transition-all flex items-center gap-2"
            >
              <ScrollText className="w-4 h-4 text-gold-700" />
              <span>Wedding Program</span>
            </a>
          </motion.div>
        </motion.div>

        {/* Right Column: Decorated Square Couple Portrait (11.49.29) with Gentle Halo & Floating Entrance */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.15, ease: "easeOut" }}
          className="lg:col-span-5 max-w-md lg:max-w-lg mx-auto w-full relative group"
        >
          {/* Decorative Halo behind Frame */}
          <motion.div
            animate={{ opacity: [0.4, 0.7, 0.4], scale: [0.98, 1.03, 0.98] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            aria-hidden="true"
            className="absolute -inset-3 rounded-[2.5rem] bg-gradient-to-tr from-gold-300/40 via-lilac-200/40 to-gold-400/40 blur-xl pointer-events-none"
          />

          <div className="p-3 sm:p-4 bg-white/95 rounded-[2rem] ornate-gold-border relative overflow-hidden shadow-2xl">
            <div className="relative aspect-square rounded-[1.5rem] overflow-hidden bg-lilac-100 border border-gold-300/70 shadow-inner">
              <img
                src={weddingData.couple.togetherHeroImage}
                alt="Richy John Samuel and Dr Roshini smiling together"
                fetchPriority="high"
                className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-lilac-950/75 via-lilac-950/20 to-transparent pointer-events-none" />

              <div className="absolute bottom-4 left-4 right-4 text-center">
                <span className="font-cinzel text-[11px] tracking-[0.18em] text-pearl uppercase bg-lilac-950/90 backdrop-blur-md px-4 py-2 rounded-full border border-gold-400/60 shadow-md inline-block font-semibold">
                  A Sacred Covenant of Love &amp; Faith
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
