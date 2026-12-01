"use client";

import React from "react";
import { Sparkles } from "lucide-react";
import { weddingData } from "@/config/weddingData";

export default function PhotoGallery() {
  return (
    <section
      id="gallery"
      className="py-16 sm:py-20 px-4 bg-pearl/65 relative royal-bg scroll-mt-24 border-t border-gold-200/60"
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-lilac-100 border border-gold-300 text-lilac-950 text-xs font-cinzel tracking-widest uppercase mb-3 shadow-sm font-semibold">
            <Sparkles className="w-3.5 h-3.5 text-gold-700" aria-hidden="true" />
            Cherished Gallery
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-lilac-950">
            Moments in Pastel Lilac &amp; Gold
          </h2>
          <div className="flex items-center justify-center gap-3 my-3" aria-hidden="true">
            <div className="h-[1px] w-14 bg-gradient-to-r from-transparent to-gold-400" />
            <span className="text-gold-700 text-sm">✦ ❦ ✦</span>
            <div className="h-[1px] w-14 bg-gradient-to-l from-transparent to-gold-400" />
          </div>
          <p className="font-serif italic text-base text-lilac-800 max-w-xl mx-auto">
            Portraits and joyful memories leading up to our holy matrimony.
          </p>
        </div>

        {/* Uncropped Natural-Aspect Masonry Couple Gallery (no captions, no click-to-zoom) */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {weddingData.gallery.map((photo, idx) => (
            <div
              key={photo.id}
              className="break-inside-avoid rounded-3xl overflow-hidden p-3 bg-gradient-to-tr from-gold-300/80 via-cream to-gold-400/80 shadow-luxury select-none"
            >
              <div className="bg-pearl p-2 rounded-2xl border border-gold-300/60 w-full">
                <div className="relative rounded-xl overflow-hidden bg-lilac-100 border border-lilac-200 w-full">
                  <img
                    src={photo.src}
                    alt={`${photo.title} (${idx + 1})`}
                    loading="lazy"
                    draggable={false}
                    className="w-full h-auto block object-cover object-top"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
