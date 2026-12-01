"use client";

import React, { useState, useEffect } from "react";
import { BookOpen, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { weddingData } from "@/config/weddingData";

export default function ScriptureBanner() {
  const [currentScriptureIndex, setCurrentScriptureIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const total = weddingData.scriptures.length;
  const scripture = weddingData.scriptures[currentScriptureIndex];

  useEffect(() => {
    if (isPaused || total <= 1) return;
    const timer = setInterval(() => {
      setCurrentScriptureIndex((prev) => (prev + 1) % total);
    }, 5000);
    return () => clearInterval(timer);
  }, [isPaused, total, currentScriptureIndex]);

  return (
    <section
      id="scriptures"
      aria-labelledby="scriptures-heading"
      className="py-12 sm:py-16 px-4 sm:px-6 bg-pearl/65 relative overflow-hidden border-b border-lilac-200/70 scroll-mt-24"
    >
      <div className="max-w-3xl mx-auto">
        <div
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          className="royal-parchment-card rounded-[2rem] p-7 sm:p-10 border border-gold-400/80 shadow-luxury text-center relative overflow-hidden"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-gold-800 font-cinzel tracking-wider uppercase mb-6 pb-3 border-b border-gold-200/70">
            <h2 id="scriptures-heading" className="inline-flex items-center gap-2 font-bold text-xs">
              <BookOpen className="w-4 h-4 text-gold-700" aria-hidden="true" />
              <span>Scripture on Matrimony</span>
            </h2>

            <button
              type="button"
              onClick={() => setCurrentScriptureIndex((prev) => (prev + 1) % total)}
              className="inline-flex items-center gap-1 text-xs text-lilac-900 hover:text-lilac-950 font-bold underline underline-offset-4 min-h-[44px] py-2 px-3 rounded-lg transition"
            >
              <span>Next Scripture</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>

          <div className="min-h-[110px] flex flex-col items-center justify-center overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={scripture.verse}
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -24 }}
                transition={{ duration: 0.45, ease: "easeInOut" }}
              >
                <blockquote className="font-serif italic text-lg sm:text-2xl text-lilac-950 leading-relaxed font-medium">
                  &ldquo;{scripture.text}&rdquo;
                </blockquote>

                <p className="font-cinzel text-xs sm:text-sm text-gold-800 mt-4 tracking-[0.2em] uppercase font-bold">
                  — {scripture.verse}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Interactive Slide Controls with Accessible Touch Hit Area */}
          <div
            className="flex items-center justify-center gap-1 mt-5"
            role="tablist"
            aria-label="Scripture slides"
          >
            {weddingData.scriptures.map((item, idx) => (
              <button
                key={item.verse}
                type="button"
                role="tab"
                aria-selected={idx === currentScriptureIndex}
                aria-label={`View ${item.verse}`}
                onClick={() => setCurrentScriptureIndex(idx)}
                className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full group"
              >
                <span
                  className={`h-2 rounded-full transition-all duration-300 ${
                    idx === currentScriptureIndex
                      ? "w-6 bg-gold-600"
                      : "w-2 bg-gold-400/70 group-hover:bg-gold-600/80"
                  }`}
                />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
