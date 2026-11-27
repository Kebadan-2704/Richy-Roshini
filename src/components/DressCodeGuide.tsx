"use client";

import React, { useState } from "react";
import { Sparkles, Check } from "lucide-react";
import { weddingData } from "@/config/weddingData";

export default function DressCodeGuide() {
  const [copiedHex, setCopiedHex] = useState<string | null>(null);

  const handleCopy = (hex: string) => {
    navigator.clipboard.writeText(hex);
    setCopiedHex(hex);
    setTimeout(() => setCopiedHex(null), 2000);
  };

  return (
    <section className="py-16 sm:py-20 px-4 bg-pearl/65 relative overflow-hidden royal-bg border-t border-gold-200/60">
      <div className="max-w-4xl mx-auto text-center">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-lilac-100 border border-gold-300 text-lilac-950 text-xs font-cinzel tracking-widest uppercase mb-3 shadow-sm font-semibold">
          <Sparkles className="w-3.5 h-3.5 text-gold-700" />
          Style &amp; Attire Guidance
        </div>

        <h2 className="font-serif text-3xl sm:text-5xl font-bold text-lilac-950 mb-3">
          {weddingData.dressCode.theme}
        </h2>

        <p className="font-sans text-xs sm:text-sm text-lilac-900 max-w-xl mx-auto mb-10 leading-relaxed font-medium">
          {weddingData.dressCode.description}
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-4 max-w-3xl mx-auto">
          {weddingData.dressCode.palette.map((color) => (
            <button
              key={color.name}
              type="button"
              onClick={() => handleCopy(color.hex)}
              className="royal-parchment-card p-4 sm:p-5 cursor-pointer transition text-center group hover:scale-105 duration-300"
            >
              <span className="sr-only">Copy hex swatch </span>
              <div
                aria-hidden="true"
                className="w-14 h-14 mx-auto rounded-full mb-3 border-2 border-gold-400 shadow-md group-hover:scale-110 transition-transform"
                style={{ backgroundColor: color.hex }}
              />
              <p className="font-serif font-bold text-sm text-lilac-950">{color.name}</p>
              <p className="font-mono text-xs text-gold-800 mt-1 font-semibold">
                {copiedHex === color.hex ? (
                  <span className="text-emerald-700 font-bold flex items-center justify-center gap-1">
                    <Check className="w-3 h-3" /> Copied!
                  </span>
                ) : (
                  color.hex
                )}
              </p>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
