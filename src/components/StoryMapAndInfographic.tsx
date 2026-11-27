"use client";

import React, { useState } from "react";
import { MapPin, Compass, Navigation, ArrowRight, Church } from "lucide-react";

export default function StoryMapAndInfographic() {
  const [sliderPosition, setSliderPosition] = useState(50);

  return (
    <section className="py-16 sm:py-20 px-4 sm:px-6 bg-pearl/65 relative overflow-hidden royal-bg border-t border-gold-200/60">
      <div className="max-w-6xl mx-auto text-center mb-12">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-lilac-100 border border-gold-300 text-lilac-950 text-xs font-cinzel tracking-widest uppercase mb-3 shadow-sm font-semibold">
          <Compass className="w-3.5 h-3.5 text-gold-700" />
          Heritage &amp; Milestones
        </div>
        <h2 className="font-serif text-3xl sm:text-5xl font-bold text-lilac-950 mb-3">
          From Coonoor to Coimbatore: Two Roots, One Love
        </h2>
        <p className="text-sm sm:text-base text-lilac-800 max-w-2xl mx-auto italic font-serif">
          Honoring Dr. Roshini&apos;s Nilgiri roots in Coonoor and Richy&apos;s family heritage in Coimbatore, uniting at TKV Palani Mahal.
        </p>
      </div>

      <div className="max-w-6xl mx-auto space-y-12">
        {/* 1. Illustrated Heritage Route */}
        <div className="royal-parchment-card p-6 sm:p-10 relative overflow-hidden">
          <div className="flex items-center space-x-3 mb-7 pb-4 border-b border-gold-200/70">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-gold-500 to-gold-300 border-2 border-gold-300 flex items-center justify-center text-white shadow-md">
              <Compass className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-serif text-2xl font-bold text-lilac-950">
                The Heritage Route
              </h3>
              <p className="text-xs text-gold-700 font-cinzel font-bold tracking-wider uppercase">
                Two Families Coming Together
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative">
            {/* Step 1: Coonoor */}
            <div className="p-6 rounded-2xl bg-gradient-to-b from-lilac-50 to-white border border-gold-300/70 shadow-sm text-left">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-gold-400 shadow-md shrink-0">
                  <img
                    src="/images/couple/bride.jpg"
                    alt="Dr. Roshini"
                    loading="lazy"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div>
                  <span className="text-[10px] font-cinzel text-gold-700 tracking-widest uppercase font-bold block">
                    STEP 01 • ORIGINS
                  </span>
                  <div className="flex items-center space-x-1 text-xs font-bold text-lilac-900 uppercase tracking-wide">
                    <MapPin className="w-3.5 h-3.5 text-gold-700" />
                    <span>Coonoor (Nilgiris)</span>
                  </div>
                </div>
              </div>
              <h4 className="font-serif text-lg font-bold text-lilac-950 mb-2">
                Home of Dr. Roshini
              </h4>
              <p className="text-xs text-lilac-900 leading-relaxed mb-4">
                Surrounded by misty tea estates. Daughter of Mr. Loganathan R &amp; Mrs. Kumudha L, serving as Head of Department – Physiotherapy at Kinder Trust.
              </p>
              <span className="text-[11px] bg-lilac-100 text-lilac-950 px-3 py-1 rounded-full font-semibold inline-block border border-lilac-200">
                Mountain Roots &amp; Healing
              </span>
            </div>

            <div className="hidden md:flex absolute top-1/2 left-[32%] -translate-y-1/2 z-10 text-gold-600">
              <ArrowRight className="w-6 h-6" />
            </div>

            {/* Step 2: TKV Palani Mahal (Architectural Sanctuary Icon instead of mismatched couple selfie) */}
            <div className="p-6 rounded-2xl bg-gradient-to-b from-gold-50/80 to-white border-2 border-gold-400 shadow-luxury text-left">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-14 h-14 rounded-full bg-lilac-900 border-2 border-gold-400 shadow-md shrink-0 flex items-center justify-center text-gold-300">
                  <Church className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-[10px] font-cinzel text-gold-800 tracking-widest uppercase font-bold block">
                    DESTINATION • UNION
                  </span>
                  <div className="flex items-center space-x-1 text-xs font-bold text-gold-800 uppercase tracking-wide">
                    <Navigation className="w-3.5 h-3.5 text-gold-700" />
                    <span>Mettupalayam – Annur Rd</span>
                  </div>
                </div>
              </div>
              <h4 className="font-serif text-lg font-bold text-lilac-950 mb-2">
                TKV Palani Mahal
              </h4>
              <p className="text-xs text-lilac-900 leading-relaxed mb-4">
                Where both families gather before God in Coimbatore district for sacred matrimonial vows and a joyful reception on 28 January 2027.
              </p>
              <span className="text-[11px] bg-gold-100 text-gold-900 px-3 py-1 rounded-full font-bold inline-block border border-gold-300">
                Holy Matrimony &amp; Reception
              </span>
            </div>

            <div className="hidden md:flex absolute top-1/2 left-[65%] -translate-y-1/2 z-10 text-gold-600">
              <ArrowRight className="w-6 h-6" />
            </div>

            {/* Step 3: Coimbatore */}
            <div className="p-6 rounded-2xl bg-gradient-to-b from-lilac-50 to-white border border-gold-300/70 shadow-sm text-left">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-gold-400 shadow-md shrink-0">
                  <img
                    src="/images/couple/groom.jpg"
                    alt="Richy John Samuel"
                    loading="lazy"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div>
                  <span className="text-[10px] font-cinzel text-gold-700 tracking-widest uppercase font-bold block">
                    STEP 02 • ORIGINS
                  </span>
                  <div className="flex items-center space-x-1 text-xs font-bold text-lilac-900 uppercase tracking-wide">
                    <MapPin className="w-3.5 h-3.5 text-gold-700" />
                    <span>Coimbatore City</span>
                  </div>
                </div>
              </div>
              <h4 className="font-serif text-lg font-bold text-lilac-950 mb-2">
                Home of Richy John Samuel
              </h4>
              <p className="text-xs text-lilac-900 leading-relaxed mb-4">
                Son of Mr. Ebenezer Nehamiah A (Retd. HM) &amp; Mrs. Daisy Rani A (Teacher). Serving with dedication as Senior Manager at Target.
              </p>
              <span className="text-[11px] bg-lilac-100 text-lilac-950 px-3 py-1 rounded-full font-semibold inline-block border border-lilac-200">
                Education, Leadership &amp; Faith
              </span>
            </div>
          </div>
        </div>

        {/* 2. High-Contrast Numbers Banner */}
        <div className="bg-gradient-to-r from-lilac-950 via-lilac-900 to-lilac-950 rounded-3xl p-8 sm:p-10 text-pearl shadow-xl border border-gold-400/40">
          <div className="text-center mb-8">
            <span className="text-xs uppercase tracking-[0.25em] text-gold-300 block mb-2 font-bold">
              By The Numbers
            </span>
            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-pearl">
              Two Lives United in Grace
            </h3>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-5 text-center">
            <div className="p-4 rounded-xl bg-white/10 border border-white/15">
              <span className="font-serif text-3xl sm:text-4xl font-bold text-gold-200 block mb-1">
                28 Jan
              </span>
              <p className="text-xs text-lilac-100">2027 • Thursday at 5:00 PM IST</p>
            </div>
            <div className="p-4 rounded-xl bg-white/10 border border-white/15">
              <span className="font-serif text-3xl sm:text-4xl font-bold text-gold-200 block mb-1">
                2
              </span>
              <p className="text-xs text-lilac-100">Families united from Coimbatore &amp; Coonoor</p>
            </div>
            <div className="p-4 rounded-xl bg-white/10 border border-white/15">
              <span className="font-serif text-3xl sm:text-4xl font-bold text-gold-200 block mb-1">
                1
              </span>
              <p className="text-xs text-lilac-100">Sacred covenant at TKV Palani Mahal</p>
            </div>
            <div className="p-4 rounded-xl bg-white/10 border border-white/15">
              <span className="font-serif text-3xl sm:text-4xl font-bold text-gold-200 block mb-1">
                ∞
              </span>
              <p className="text-xs text-lilac-100">A lifetime of love, faith &amp; blessing</p>
            </div>
          </div>
        </div>

        {/* 3. Then & Now Interactive Wipe */}
        <div className="bg-white rounded-3xl p-6 sm:p-10 border border-lilac-200 shadow-lg">
          <div className="text-center mb-7">
            <span className="text-xs uppercase tracking-[0.25em] text-gold-700 block mb-2 font-bold">
              Heritage &amp; Covenant
            </span>
            <h3 className="font-serif text-2xl sm:text-4xl font-extrabold text-lilac-950 mb-2">
              Two Roots to One Love
            </h3>
            <p className="text-xs sm:text-sm text-lilac-800 max-w-xl mx-auto">
              Slide across to compare early childhood roots in Coimbatore &amp; Coonoor with today&apos;s celebration.
            </p>
          </div>

          <div className="max-w-xl mx-auto relative rounded-3xl overflow-hidden border-2 border-gold-400 shadow-2xl h-[410px] sm:h-[490px] select-none bg-lilac-950">
            {/* NOW Layer */}
            <div className="absolute inset-0">
              <img
                src="/images/couple/couple_hero.jpg"
                alt="Richy John Samuel & Dr Roshini today"
                loading="lazy"
                className="w-full h-full object-cover object-top"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-lilac-950/85 via-transparent to-black/30 pointer-events-none" />

              <div className="absolute top-3.5 right-3.5 bg-lilac-950/90 px-3 py-1 rounded-full border border-gold-400 shadow-lg pointer-events-none">
                <span className="text-[10px] sm:text-xs uppercase tracking-[0.15em] text-gold-200 font-bold block">
                  NOW • 2027 MATRIMONY
                </span>
              </div>

              <div className="absolute bottom-3.5 right-3.5 max-w-[44%] bg-lilac-950/90 px-3 py-2.5 rounded-xl border border-gold-400/70 shadow-xl text-right pointer-events-none">
                <span className="inline-block text-[10px] uppercase tracking-wider font-bold text-gold-200">
                  One Divine Love
                </span>
                <h4 className="font-serif text-xs sm:text-sm font-bold text-pearl leading-tight">
                  Richy &amp; Dr. Roshini
                </h4>
              </div>
            </div>

            {/* THEN Layer — Full-Height Standing Childhood Portraits Side by Side */}
            <div
              className="absolute inset-0"
              style={{
                clipPath: `polygon(0 0, ${sliderPosition}% 0, ${sliderPosition}% 100%, 0 100%)`,
              }}
            >
              <div className="w-full h-full grid grid-cols-2 relative bg-lilac-950">
                <div className="relative h-full overflow-hidden border-r border-gold-300/40">
                  <img
                    src="/images/couple/groom_child.jpg"
                    alt="Childhood portrait of standing Richy John Samuel"
                    loading="lazy"
                    className="w-full h-full object-cover object-top"
                  />
                  <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-lilac-950/80 to-transparent pointer-events-none" />
                </div>
                <div className="relative h-full overflow-hidden">
                  <img
                    src="/images/couple/bride_child.jpg"
                    alt="Childhood portrait of standing Dr. Roshini"
                    loading="lazy"
                    className="w-full h-full object-cover object-top"
                  />
                  <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-lilac-950/80 to-transparent pointer-events-none" />
                </div>
              </div>

              <div className="absolute top-3.5 left-3.5 bg-lilac-950/90 px-3 py-1 rounded-full border border-gold-400 shadow-lg pointer-events-none">
                <span className="text-[10px] sm:text-xs uppercase tracking-[0.15em] text-gold-200 font-bold block">
                  THEN • TWO ROOTS
                </span>
              </div>

              <div className="absolute bottom-3.5 left-3.5 bg-lilac-950/90 px-3 py-2 rounded-xl border border-gold-400/70 shadow-xl text-left pointer-events-none">
                <span className="inline-block text-[10px] uppercase tracking-wider font-bold text-gold-200">
                  Childhood Roots
                </span>
                <p className="font-serif text-xs font-bold text-pearl leading-tight">
                  Coimbatore &amp; Coonoor
                </p>
              </div>
            </div>

            {/* Divider Line */}
            <div
              className="absolute top-0 bottom-0 w-1 bg-gold-400 shadow-[0_0_12px_#C7A77B] pointer-events-none z-20"
              style={{ left: `${sliderPosition}%` }}
            >
              <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-gold-300 border-2 border-pearl shadow-lg flex items-center justify-center text-lilac-950 font-bold text-sm">
                ↔
              </div>
            </div>

            <input
              type="range"
              min="0"
              max="100"
              value={sliderPosition}
              onChange={(e) => setSliderPosition(Number(e.target.value))}
              className="absolute inset-0 opacity-0 cursor-ew-resize w-full h-full z-30"
              aria-label="Comparison slider: Childhood Roots to Holy Matrimony"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
