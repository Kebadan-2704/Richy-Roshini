"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Calendar, MapPin, Crown, ScrollText } from "lucide-react";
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
      className="relative min-h-[calc(100vh-1rem)] flex items-center justify-center pt-20 sm:pt-24 pb-12 px-4 sm:px-6 overflow-hidden bg-transparent scroll-mt-24"
    >
      {/* Decorative Ornamental Corner Florals (cleanly scaled on mobile so text remains unobstructed) */}
      <div
        aria-hidden="true"
        className="hidden sm:block absolute top-12 left-0 w-44 h-44 lg:w-56 lg:h-56 pointer-events-none select-none z-[1] opacity-40"
      >
        <img
          src="/images/decorations/royal_floral_corner.svg"
          alt=""
          className="w-full h-full object-contain"
        />
      </div>
      <div
        aria-hidden="true"
        className="hidden sm:block absolute top-12 right-0 w-44 h-44 lg:w-56 lg:h-56 pointer-events-none rotate-90 select-none z-[1] opacity-40"
      >
        <img
          src="/images/decorations/royal_floral_corner.svg"
          alt=""
          className="w-full h-full object-contain"
        />
      </div>
      <div
        aria-hidden="true"
        className="hidden sm:block absolute bottom-0 left-0 w-48 h-48 pointer-events-none -rotate-90 select-none z-[1] opacity-35"
      >
        <img
          src="/images/decorations/royal_floral_corner.svg"
          alt=""
          className="w-full h-full object-contain"
        />
      </div>
      <div
        aria-hidden="true"
        className="hidden sm:block absolute bottom-0 right-0 w-48 h-48 pointer-events-none rotate-180 select-none z-[1] opacity-35"
      >
        <img
          src="/images/decorations/royal_floral_corner.svg"
          alt=""
          className="w-full h-full object-contain"
        />
      </div>

      {/* Soft Ambient Auras */}
      <div
        aria-hidden="true"
        className="absolute top-1/4 left-1/4 w-96 h-96 bg-lilac-200/40 rounded-full blur-3xl pointer-events-none z-[1]"
      />
      <div
        aria-hidden="true"
        className="absolute bottom-1/4 right-1/4 w-96 h-80 bg-gold-200/30 rounded-full blur-3xl pointer-events-none z-[1]"
      />

      <div className="max-w-6xl mx-auto w-full relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        {/* Left Column: Typography, Highlights & CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="lg:col-span-7 text-center lg:text-left"
        >
          {vipGuestName && (
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gradient-to-r from-lilac-100 via-gold-100 to-lilac-100 border border-gold-400 text-lilac-950 text-xs font-serif font-bold mb-3 shadow-sm">
              <Crown className="w-3.5 h-3.5 text-gold-700" aria-hidden="true" />
              <span>Warmly Welcoming {vipGuestName}</span>
            </div>
          )}

          <div className="mb-2 sm:mb-3 pt-1">
            <p className="font-serif italic text-base sm:text-xl text-gold-800 font-semibold leading-relaxed max-w-xl mx-auto lg:mx-0">
              With Praise &amp; Thanksgiving to God we invite you to The Holy Matrimony of
            </p>
          </div>

          <h1
            className="font-script text-[2.65rem] sm:text-6xl lg:text-[4.35rem] xl:text-[4.85rem] font-normal tracking-normal normal-case leading-[1.2] text-[#5E3F19] overflow-visible"
            style={{ WebkitTextStroke: "0.75px #5E3F19" }}
          >
            <span className="inline-block px-1 sm:px-2 py-0.5 drop-shadow-[0_1px_1px_rgba(255,252,254,0.85)]">
              Richy John Samuel
            </span>
            <span className="flex items-center justify-center lg:justify-start gap-4 my-1 h-10 sm:h-14">
              <span
                aria-hidden="true"
                className="h-[1px] w-14 sm:w-24 bg-gradient-to-r from-transparent via-gold-500 to-transparent"
              />
              <span className="font-script text-4xl sm:text-6xl text-gold-700 font-normal leading-none px-1">
                &amp;
              </span>
              <span
                aria-hidden="true"
                className="h-[1px] w-14 sm:w-24 bg-gradient-to-r from-transparent via-gold-500 to-transparent"
              />
            </span>
            <span className="inline-block px-1 sm:px-2 py-0.5 drop-shadow-[0_1px_1px_rgba(255,252,254,0.85)]">
              Roshini
            </span>
          </h1>

          <p className="font-serif italic text-sm sm:text-xl text-lilac-800 max-w-xl mx-auto lg:mx-0 my-4 sm:my-5 leading-relaxed">
            &ldquo;{weddingData.couple.tagline}&rdquo;
          </p>

          {/* Compact Date & Venue Highlights */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 bg-white/95 backdrop-blur-md p-3.5 sm:p-5 rounded-2xl border border-gold-300 shadow-luxury mb-5 sm:mb-6 text-left">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-gradient-to-br from-gold-100 to-lilac-100 border border-gold-300 flex items-center justify-center shrink-0">
                <Calendar className="w-5 h-5 text-gold-700" aria-hidden="true" />
              </div>
              <div>
                <p className="font-serif font-bold text-lilac-950 text-sm sm:text-base leading-snug">
                  Thursday, 28 Jan 2027
                </p>
                <p className="text-xs text-slateMuted font-medium">5:00 PM Onwards IST</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-gradient-to-br from-gold-100 to-lilac-100 border border-gold-300 flex items-center justify-center shrink-0">
                <MapPin className="w-5 h-5 text-gold-700" aria-hidden="true" />
              </div>
              <div>
                <p className="font-serif font-bold text-lilac-950 text-sm sm:text-base leading-snug">
                  TKV Palani Mahal
                </p>
                <p className="text-xs text-slateMuted font-medium">Mettupalayam – Annur Rd, Coimbatore</p>
              </div>
            </div>
          </div>

          {/* Action Row — guaranteed >=44px touch targets */}
          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3">
            <a
              href="#venue"
              className="px-6 py-3.5 min-h-[44px] bg-lilac-900 hover:bg-lilac-950 hover:-translate-y-0.5 text-pearl font-serif font-semibold text-sm tracking-wide rounded-xl shadow-luxury transition-all inline-flex items-center justify-center gap-2"
            >
              <MapPin className="w-4 h-4 text-gold-300" aria-hidden="true" />
              <span>Venue &amp; Directions</span>
            </a>
            <a
              href="#event-details"
              className="px-6 py-3.5 min-h-[44px] bg-white/95 hover:bg-lilac-50 hover:-translate-y-0.5 text-lilac-950 border border-gold-400 font-serif font-semibold text-sm tracking-wide rounded-xl shadow-sm transition-all inline-flex items-center justify-center gap-2"
            >
              <ScrollText className="w-4 h-4 text-gold-700" aria-hidden="true" />
              <span>Wedding Program</span>
            </a>
          </div>
        </motion.div>

        {/* Right Column: Decorated Square Couple Portrait */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1, ease: "easeOut" }}
          className="lg:col-span-5 max-w-xs sm:max-w-md lg:max-w-lg mx-auto w-full relative group"
        >
          <div
            aria-hidden="true"
            className="absolute -inset-3 rounded-[2.5rem] bg-gradient-to-tr from-gold-300/40 via-lilac-200/40 to-gold-400/40 blur-xl pointer-events-none"
          />

          <div className="p-2.5 sm:p-4 bg-white/95 rounded-[2rem] ornate-gold-border relative overflow-hidden shadow-2xl">
            <div className="relative aspect-square rounded-[1.5rem] overflow-hidden bg-lilac-100 border border-gold-300/70 shadow-inner">
              <img
                src={weddingData.couple.togetherHeroImage}
                alt="Richy John Samuel and Roshini smiling together"
                width={1080}
                height={1080}
                fetchPriority="high"
                className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-lilac-950/75 via-lilac-950/20 to-transparent pointer-events-none" />

              <div className="absolute bottom-3 sm:bottom-4 left-3 right-3 sm:left-4 sm:right-4 text-center">
                <span className="font-cinzel text-xs tracking-[0.14em] text-pearl uppercase bg-lilac-950/90 backdrop-blur-md px-3.5 py-2 rounded-full border border-gold-400/60 shadow-md inline-block font-semibold">
                  A Covenant of Love &amp; Faith
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
