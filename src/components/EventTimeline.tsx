"use client";

import React from "react";
import { Church, Sparkles, Clock, Calendar } from "lucide-react";
import { weddingData } from "@/config/weddingData";

export default function EventTimeline() {
  return (
    <section
      id="event-details"
      className="py-16 sm:py-24 px-4 sm:px-6 bg-pearl/65 relative overflow-hidden royal-bg border-t border-gold-200/60 scroll-mt-24"
    >
      <div className="max-w-5xl mx-auto">
        {/* Editorial Section Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-lilac-100 border border-gold-300 text-lilac-950 text-xs font-cinzel tracking-widest uppercase mb-3 shadow-sm font-semibold">
            <Clock className="w-3.5 h-3.5 text-gold-700" aria-hidden="true" />
            Order of Celebration
          </div>

          <h2 className="font-serif text-3xl sm:text-5xl font-extrabold text-lilac-950 tracking-tight">
            Wedding Day Program
          </h2>

          <div className="flex items-center justify-center gap-3 my-4" aria-hidden="true">
            <div className="h-[1px] w-16 bg-gradient-to-r from-transparent to-gold-400" />
            <span className="text-gold-700 text-sm">✦ ✝ ✦</span>
            <div className="h-[1px] w-16 bg-gradient-to-l from-transparent to-gold-400" />
          </div>

          <p className="font-cinzel text-xs sm:text-sm tracking-[0.18em] text-lilac-900 uppercase font-semibold">
            <span className="text-gold-800 font-bold">Thursday, 28 January 2027</span> • 5:00 PM Onwards IST • Coimbatore
          </p>
        </div>

        {/* Architectural Program Suite */}
        <div className="relative rounded-[2rem] bg-gradient-to-b from-cream via-pearl to-lilac-50/50 border-2 border-gold-400/80 shadow-luxury p-5 sm:p-10 lg:p-12 overflow-hidden">
          <div
            aria-hidden="true"
            className="absolute inset-3 sm:inset-5 border border-gold-300/50 rounded-[1.5rem] pointer-events-none"
          />
          <div
            aria-hidden="true"
            className="hidden sm:block absolute top-0 left-0 w-28 h-28 opacity-45 pointer-events-none select-none"
          >
            <img src="/images/decorations/royal_floral_corner.svg" alt="" className="w-full h-full object-contain" />
          </div>
          <div
            aria-hidden="true"
            className="hidden sm:block absolute top-0 right-0 w-28 h-28 opacity-45 rotate-90 pointer-events-none select-none"
          >
            <img src="/images/decorations/royal_floral_corner.svg" alt="" className="w-full h-full object-contain" />
          </div>

          <div className="relative z-10">
            {/* Part 1: Two-Act Evening Timeline */}
            <div className="grid grid-cols-1 lg:grid-cols-11 gap-6 items-stretch">
              {/* Act I */}
              <div className="lg:col-span-5 rounded-3xl bg-white/95 border border-gold-300/80 shadow-md p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden group">
                <div className="flex items-center justify-between gap-3 mb-5">
                  <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-lilac-900 text-gold-200 font-cinzel text-xs font-bold tracking-widest uppercase shadow-sm">
                    <Calendar className="w-3 h-3" aria-hidden="true" />
                    5:00 PM Onwards IST
                  </span>
                  <span
                    aria-hidden="true"
                    className="font-serif italic text-3xl font-bold text-gold-700/80 select-none leading-none"
                  >
                    I
                  </span>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-gold-800 to-gold-600 border-2 border-gold-400 flex items-center justify-center text-white shadow-md shrink-0 group-hover:scale-105 transition-transform">
                    <Church className="w-6 h-6" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <span className="font-cinzel text-xs tracking-[0.2em] text-gold-800 uppercase font-bold block mb-0.5">
                      Ceremony
                    </span>
                    <h3 className="font-serif text-xl sm:text-2xl font-bold text-lilac-950 leading-snug">
                      {weddingData.timeline[0].title}
                    </h3>
                  </div>
                </div>
              </div>

              {/* Central Connecting Bridge */}
              <div
                aria-hidden="true"
                className="lg:col-span-1 flex lg:flex-col items-center justify-center gap-2 py-1"
              >
                <div className="h-[1px] flex-1 lg:h-full lg:w-[1px] bg-gradient-to-r lg:bg-gradient-to-b from-transparent via-gold-400 to-transparent" />
                <div className="w-11 h-11 rounded-full bg-gradient-to-tr from-gold-400 to-gold-200 border-2 border-pearl shadow-md flex items-center justify-center text-lilac-950 font-serif text-lg font-bold shrink-0">
                  ✝
                </div>
                <div className="h-[1px] flex-1 lg:h-full lg:w-[1px] bg-gradient-to-r lg:bg-gradient-to-b from-transparent via-gold-400 to-transparent" />
              </div>

              {/* Act II */}
              <div className="lg:col-span-5 rounded-3xl bg-white/95 border border-gold-300/80 shadow-md p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden group">
                <div className="flex items-center justify-between gap-3 mb-5">
                  <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-gold-100 text-lilac-950 border border-gold-400 font-cinzel text-xs font-bold tracking-widest uppercase shadow-sm">
                    <Sparkles className="w-3 h-3 text-gold-700" aria-hidden="true" />
                    Following Ceremony
                  </span>
                  <span
                    aria-hidden="true"
                    className="font-serif italic text-3xl font-bold text-gold-700/80 select-none leading-none"
                  >
                    II
                  </span>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-gold-800 to-gold-600 border-2 border-gold-400 flex items-center justify-center text-white shadow-md shrink-0 group-hover:scale-105 transition-transform">
                    <Sparkles className="w-6 h-6" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <span className="font-cinzel text-xs tracking-[0.2em] text-gold-800 uppercase font-bold block mb-0.5">
                      Fellowship
                    </span>
                    <h3 className="font-serif text-xl sm:text-2xl font-bold text-lilac-950 leading-snug">
                      {weddingData.timeline[1].title}
                    </h3>
                  </div>
                </div>
              </div>
            </div>

            {/* Part 2: Officiating Ministry Showcase */}
            <div className="mt-9 pt-8 border-t border-gold-300/60">
              <div className="text-center mb-6">
                <p className="font-cinzel text-xs tracking-[0.22em] text-gold-800 uppercase font-bold">
                  In Pastoral Ministry &amp; Blessing
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 max-w-4xl mx-auto">
                <div className="p-5 sm:p-6 rounded-2xl bg-white border border-gold-300/80 shadow-sm flex items-center gap-4 sm:gap-5 hover:shadow-md transition">
                  <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full overflow-hidden border-2 border-gold-400 shadow-md shrink-0 bg-lilac-100">
                    <img
                      src={weddingData.event.officiants.solemnizedByImage}
                      alt={weddingData.event.officiants.solemnizedBy}
                      loading="lazy"
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                  <div className="min-w-0">
                    <span className="inline-block px-2.5 py-0.5 rounded-full bg-lilac-100 border border-lilac-200 text-gold-800 font-cinzel text-xs tracking-wider uppercase font-bold mb-1.5">
                      Solemnized By
                    </span>
                    <h4 className="font-serif text-lg sm:text-xl font-bold text-lilac-950 leading-tight">
                      {weddingData.event.officiants.solemnizedBy}
                    </h4>
                    <p className="text-xs text-lilac-800 font-medium mt-1">
                      {weddingData.event.officiants.solemnizedByChurch}
                    </p>
                  </div>
                </div>

                <div className="p-5 sm:p-6 rounded-2xl bg-white border border-gold-300/80 shadow-sm flex items-center gap-4 sm:gap-5 hover:shadow-md transition">
                  <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full overflow-hidden border-2 border-gold-400 shadow-md shrink-0 bg-lilac-100">
                    <img
                      src={weddingData.event.officiants.presenceOfImage}
                      alt={weddingData.event.officiants.presenceOf}
                      loading="lazy"
                      className="w-full h-full object-cover object-[50%_18%]"
                    />
                  </div>
                  <div className="min-w-0">
                    <span className="inline-block px-2.5 py-0.5 rounded-full bg-lilac-100 border border-lilac-200 text-gold-800 font-cinzel text-xs tracking-wider uppercase font-bold mb-1.5">
                      In the Presence of
                    </span>
                    <h4 className="font-serif text-lg sm:text-xl font-bold text-lilac-950 leading-tight">
                      {weddingData.event.officiants.presenceOf}
                    </h4>
                    <p className="text-xs text-lilac-800 font-medium mt-1">
                      {weddingData.event.officiants.presenceOfChurch}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
