"use client";

import React from "react";
import { Sparkles } from "lucide-react";
import { weddingData } from "@/config/weddingData";

export default function DressCodeGuide() {
  return (
    <section
      id="dress-code"
      className="py-16 sm:py-20 px-4 bg-pearl/65 relative overflow-hidden royal-bg border-t border-gold-200/60 scroll-mt-24"
    >
      <div className="max-w-4xl mx-auto text-center">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-lilac-100 border border-gold-300 text-lilac-950 text-xs font-cinzel tracking-widest uppercase mb-3 shadow-sm font-semibold">
          <Sparkles className="w-3.5 h-3.5 text-gold-700" aria-hidden="true" />
          Style &amp; Attire Guidance
        </div>

        <h2 className="font-serif text-3xl sm:text-5xl font-bold text-lilac-950 mb-3">
          {weddingData.dressCode.theme}
        </h2>

        <p className="font-sans text-xs sm:text-sm text-lilac-900 max-w-xl mx-auto mb-10 leading-relaxed font-medium">
          {weddingData.dressCode.description}
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-3xl mx-auto">
          {weddingData.dressCode.palette.map((color) => (
            <div
              key={color.name}
              className="royal-parchment-card p-5 text-center group transition hover:scale-[1.03] duration-300"
            >
              <div
                aria-hidden="true"
                className="w-14 h-14 mx-auto rounded-full mb-3 border-2 border-gold-400 shadow-md group-hover:scale-110 transition-transform"
                style={{ backgroundColor: color.hex }}
              />
              <p className="font-serif font-bold text-sm text-lilac-950">{color.name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
