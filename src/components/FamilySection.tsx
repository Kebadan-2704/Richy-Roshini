"use client";

import React from "react";
import { Heart } from "lucide-react";
import { weddingData } from "@/config/weddingData";

export default function FamilySection() {
  return (
    <section className="py-16 sm:py-20 px-4 bg-pearl/65 relative overflow-hidden royal-bg border-t border-gold-200/60">
      <div className="max-w-4xl mx-auto text-center relative z-10">
        <div className="mb-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-lilac-100 border border-gold-300 text-lilac-950 text-xs font-cinzel tracking-widest uppercase mb-3 shadow-sm font-semibold">
            <Heart className="w-3.5 h-3.5 text-gold-700 fill-gold-600/30" />
            Family &amp; Blessings
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-lilac-950">
            With Grateful Hearts
          </h2>
          <p className="font-serif italic text-base text-lilac-800 max-w-xl mx-auto mt-2">
            &ldquo;{weddingData.invitationWording.closingThankYou}&rdquo;
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-7 mb-10">
          <div className="royal-parchment-card p-7 text-center">
            <span className="font-cinzel text-xs tracking-[0.2em] text-gold-800 uppercase font-bold block mb-3 pb-2 border-b border-gold-200/70">
              Groom&apos;s Parents
            </span>
            <h3 className="font-serif text-xl sm:text-2xl font-bold text-lilac-950 mb-1">
              Mr. Ebenezer Nehamiah A
            </h3>
            <p className="font-sans text-xs text-gold-800 font-semibold mb-3">
              (Retd. Headmaster)
            </p>
            <div className="w-12 h-[1px] bg-gold-400 mx-auto my-3" />
            <h3 className="font-serif text-xl sm:text-2xl font-bold text-lilac-950 mb-1">
              Mrs. Daisy Rani A
            </h3>
            <p className="font-sans text-xs text-lilac-900 font-medium">
              (Teacher, CCMAGGHS School, Coimbatore)
            </p>
          </div>

          <div className="royal-parchment-card p-7 text-center">
            <span className="font-cinzel text-xs tracking-[0.2em] text-gold-800 uppercase font-bold block mb-3 pb-2 border-b border-gold-200/70">
              Bride&apos;s Parents
            </span>
            <h3 className="font-serif text-xl sm:text-2xl font-bold text-lilac-950 mb-1">
              Mr. Loganathan R
            </h3>
            <div className="w-12 h-[1px] bg-gold-400 mx-auto my-3" />
            <h3 className="font-serif text-xl sm:text-2xl font-bold text-lilac-950 mb-1">
              Mrs. Kumudha L
            </h3>
            <p className="font-sans text-xs text-gold-800 font-semibold mt-3">
              Coonoor, The Nilgiris
            </p>
          </div>
        </div>

        <div className="royal-parchment-card p-7 max-w-2xl mx-auto text-center border-2 border-gold-300">
          <p className="font-serif italic text-sm text-gold-800 tracking-wider mb-3 font-semibold uppercase">
            With best compliments from
          </p>
          <div className="space-y-2">
            <h3 className="font-serif text-xl sm:text-2xl font-bold text-lilac-950">
              Lydia Grace Priscilla - Shajar Stelin
            </h3>
            <div className="w-10 h-[1px] bg-gold-400 mx-auto my-2" />
            <h3 className="font-serif text-xl sm:text-2xl font-bold text-lilac-950">
              Dr. Keran Susan
            </h3>
          </div>
        </div>
      </div>
    </section>
  );
}
