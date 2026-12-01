"use client";

import React, { useState, useEffect } from "react";
import { weddingData } from "@/config/weddingData";

export default function StoryMapAndInfographic() {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isInteracting, setIsInteracting] = useState(false);

  // Smooth auto-glide paused when user interacts or prefers-reduced-motion is active
  useEffect(() => {
    if (isInteracting) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    let rafId = 0;
    const start = performance.now();

    const animate = (now: number) => {
      const elapsed = (now - start) / 1000;
      const nextPos = 50 + 36 * Math.sin((elapsed * Math.PI * 2) / 7);
      setSliderPosition(nextPos);
      rafId = requestAnimationFrame(animate);
    };

    rafId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafId);
  }, [isInteracting]);

  const roundedPercent = Math.round(sliderPosition);

  return (
    <section
      id="roots-transition"
      className="py-16 sm:py-20 px-4 sm:px-6 bg-pearl/65 relative overflow-hidden royal-bg border-t border-gold-200/60"
    >
      <div className="max-w-5xl mx-auto">
        <div className="royal-parchment-card rounded-3xl p-6 sm:p-10 border border-gold-300 shadow-luxury">
          <div className="text-center mb-7">
            <h2 className="font-serif text-3xl sm:text-5xl font-extrabold text-lilac-950 mb-2">
              Two Roots to One Love
            </h2>
            <p className="text-xs sm:text-sm text-lilac-800 max-w-xl mx-auto">
              From childhood footsteps in Coimbatore &amp; Coonoor to celebrating together on 28 January 2027.
            </p>
          </div>

          <div
            onMouseEnter={() => setIsInteracting(true)}
            onMouseLeave={() => setIsInteracting(false)}
            onTouchStart={() => setIsInteracting(true)}
            onTouchEnd={() => setIsInteracting(false)}
            className="max-w-xl mx-auto relative rounded-3xl overflow-hidden border-2 border-gold-400 shadow-2xl h-[410px] sm:h-[490px] select-none bg-lilac-950"
          >
            {/* NOW Layer */}
            <div className="absolute inset-0">
              <img
                src={weddingData.couple.togetherHeroImage}
                alt="Richy John Samuel and Roshini today"
                loading="lazy"
                className="w-full h-full object-cover object-top"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-lilac-950/85 via-transparent to-black/35 pointer-events-none" />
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
                    src="/images/couple/groom_child.webp"
                    alt="Childhood portrait of standing Richy John Samuel"
                    loading="lazy"
                    className="w-full h-full object-cover object-top"
                  />
                  <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-lilac-950/80 to-transparent pointer-events-none" />
                </div>
                <div className="relative h-full overflow-hidden">
                  <img
                    src="/images/couple/bride_child.webp"
                    alt="Childhood portrait of standing Roshini"
                    loading="lazy"
                    className="w-full h-full object-cover object-top"
                  />
                  <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-lilac-950/80 to-transparent pointer-events-none" />
                </div>
              </div>
            </div>

            {/* Stationary Unclipped Overlay Badges — never sliced mid-word by the divider */}
            <div
              aria-hidden="true"
              className="absolute top-3.5 left-3.5 z-20 bg-lilac-950/90 px-3 py-1 rounded-full border border-gold-400 shadow-lg pointer-events-none transition-opacity duration-200"
              style={{ opacity: sliderPosition > 22 ? 1 : 0.25 }}
            >
              <span className="text-xs uppercase tracking-wider text-gold-200 font-bold block">
                THEN • ROOTS
              </span>
            </div>

            <div
              aria-hidden="true"
              className="absolute top-3.5 right-3.5 z-20 bg-lilac-950/90 px-3 py-1 rounded-full border border-gold-400 shadow-lg pointer-events-none transition-opacity duration-200"
              style={{ opacity: sliderPosition < 78 ? 1 : 0.25 }}
            >
              <span className="text-xs uppercase tracking-wider text-gold-200 font-bold block">
                NOW • 2027
              </span>
            </div>

            <div
              aria-hidden="true"
              className="hidden sm:block absolute bottom-3.5 left-3.5 z-20 bg-lilac-950/90 px-3.5 py-2 rounded-xl border border-gold-400/70 shadow-xl text-left pointer-events-none transition-opacity duration-200"
              style={{ opacity: sliderPosition > 28 ? 1 : 0.25 }}
            >
              <span className="inline-block text-xs uppercase tracking-wider font-bold text-gold-200">
                Childhood Roots
              </span>
              <p className="font-serif text-xs font-bold text-pearl leading-tight">
                Coimbatore &amp; Coonoor
              </p>
            </div>

            <div
              aria-hidden="true"
              className="hidden sm:block absolute bottom-3.5 right-3.5 z-20 bg-lilac-950/90 px-3.5 py-2 rounded-xl border border-gold-400/70 shadow-xl text-right pointer-events-none transition-opacity duration-200"
              style={{ opacity: sliderPosition < 72 ? 1 : 0.25 }}
            >
              <span className="inline-block text-xs uppercase tracking-wider font-bold text-gold-200">
                One Love
              </span>
              <h3 className="font-serif text-xs sm:text-sm font-bold text-pearl leading-tight">
                Richy &amp; Roshini
              </h3>
            </div>

            {/* Divider Line */}
            <div
              aria-hidden="true"
              className="absolute top-0 bottom-0 w-1 bg-gold-400 shadow-[0_0_12px_#C7A77B] pointer-events-none z-20"
              style={{ left: `${sliderPosition}%` }}
            >
              <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-11 h-11 rounded-full bg-gold-300 border-2 border-pearl shadow-lg flex items-center justify-center text-lilac-950 font-bold text-sm">
                ↔
              </div>
            </div>

            <input
              type="range"
              min={0}
              max={100}
              step={0.5}
              value={sliderPosition}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={roundedPercent}
              aria-valuetext={`${roundedPercent}% childhood roots view`}
              onFocus={() => setIsInteracting(true)}
              onBlur={() => setIsInteracting(false)}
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
