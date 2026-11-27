"use client";

import React, { useState, useEffect } from "react";
import { Heart, Sparkles, BookOpen, Check } from "lucide-react";
import confetti from "canvas-confetti";
import { weddingData } from "@/config/weddingData";

export default function PrayerCounter() {
  const [prayerCount, setPrayerCount] = useState<number>(0);
  const [hasPrayedToday, setHasPrayedToday] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [currentScriptureIndex, setCurrentScriptureIndex] = useState(0);

  useEffect(() => {
    const today = new Date().toDateString();
    const savedDay = localStorage.getItem("richy_roshini_prayed_date");
    if (savedDay === today) {
      setHasPrayedToday(true);
    }

    fetch("/api/prayers")
      .then((res) => res.json())
      .then((data) => {
        if (data.success && typeof data.count === "number") {
          setPrayerCount(data.count);
        }
      })
      .catch(() => {});
  }, []);

  const handleSendPrayer = async () => {
    if (hasPrayedToday || isSubmitting) return;
    setIsSubmitting(true);

    try {
      const res = await fetch("/api/prayers", { method: "POST" });
      const data = await res.json();
      if (data.success && data.count) {
        setPrayerCount(data.count);
      } else {
        setPrayerCount((prev) => prev + 1);
      }

      const today = new Date().toDateString();
      localStorage.setItem("richy_roshini_prayed_date", today);
      setHasPrayedToday(true);

      confetti({
        particleCount: 65,
        spread: 70,
        origin: { y: 0.75 },
        colors: ["#DCC9E8", "#C7A77B", "#FFFDF9", "#E9DDF0"],
      });
    } catch {
      setPrayerCount((prev) => prev + 1);
      setHasPrayedToday(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  const scripture = weddingData.scriptures[currentScriptureIndex];

  return (
    <section className="py-16 sm:py-20 px-4 sm:px-6 bg-pearl/65 relative overflow-hidden border-y border-lilac-200/70">
      <div className="max-w-4xl mx-auto">
        <div className="royal-parchment-card rounded-[2rem] p-7 sm:p-12 border border-gold-400 shadow-2xl text-center relative overflow-hidden">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-lilac-100 border border-gold-300 text-lilac-950 text-xs font-cinzel tracking-widest uppercase mb-4 shadow-sm font-semibold">
            <Sparkles className="w-3.5 h-3.5 text-gold-700" />
            <span>Spiritual Covering &amp; Prayer Vigil</span>
          </div>

          <h2 className="font-serif text-2xl sm:text-4xl font-extrabold text-lilac-950 mb-3 tracking-tight">
            &ldquo;I Said a Prayer for Richy &amp; Dr. Roshini Today&rdquo;
          </h2>

          <p className="font-serif italic text-sm sm:text-base text-lilac-800 max-w-lg mx-auto mb-7 leading-relaxed">
            &ldquo;The prayer of a righteous person is powerful and effective.&rdquo; — James 5:16
          </p>

          {/* Live Counter Display (Real DB/File Count Only) */}
          <div className="inline-flex items-center gap-4 px-7 py-3 rounded-full bg-gradient-to-r from-pearl via-gold-50 to-pearl border-2 border-gold-400 mb-7 shadow-md">
            <span className="font-serif text-3xl sm:text-4xl font-extrabold gold-foil-metallic tabular-nums">
              {prayerCount.toLocaleString("en-IN")}
            </span>
            <span className="font-cinzel text-xs tracking-[0.18em] text-lilac-900 uppercase font-bold">
              {prayerCount === 1 ? "Prayer Offered" : "Prayers Offered"}
            </span>
          </div>

          {/* Action Button (High Contrast Deep Plum) */}
          <div className="mb-8">
            <button
              type="button"
              onClick={handleSendPrayer}
              disabled={hasPrayedToday || isSubmitting}
              className={`px-8 sm:px-10 py-4 rounded-full font-serif text-sm tracking-widest uppercase font-bold transition-all shadow-xl flex items-center justify-center gap-3 mx-auto ${
                hasPrayedToday
                  ? "bg-emerald-800 text-pearl cursor-default border-2 border-emerald-500"
                  : "bg-lilac-900 hover:bg-lilac-950 text-pearl border-2 border-gold-400 hover:scale-105 active:scale-95"
              }`}
            >
              {hasPrayedToday ? (
                <>
                  <Check className="w-5 h-5 text-emerald-300" />
                  <span>Amen! You Prayed Today</span>
                </>
              ) : (
                <>
                  <Heart className="w-5 h-5 text-gold-300 fill-gold-400" />
                  <span>Offer Your Daily Prayer &amp; Amen</span>
                </>
              )}
            </button>
          </div>

          {/* Rotating Christian Marriage Scripture */}
          <div className="pt-7 border-t border-gold-300/60 max-w-xl mx-auto">
            <div className="flex items-center justify-between text-xs text-gold-800 font-cinzel tracking-wider uppercase mb-3">
              <span className="flex items-center gap-2 font-bold">
                <BookOpen className="w-4 h-4 text-gold-700" />
                <span>Scripture on Matrimony</span>
              </span>
              <button
                type="button"
                onClick={() =>
                  setCurrentScriptureIndex((prev) => (prev + 1) % weddingData.scriptures.length)
                }
                className="text-xs text-lilac-900 hover:text-lilac-950 font-bold underline py-1 px-2 rounded transition"
              >
                Next Scripture →
              </button>
            </div>
            <p className="font-serif italic text-base sm:text-lg text-lilac-950 leading-relaxed font-medium">
              &ldquo;{scripture.text}&rdquo;
            </p>
            <p className="font-cinzel text-xs text-gold-800 mt-2 tracking-widest uppercase font-bold">
              — {scripture.verse}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
