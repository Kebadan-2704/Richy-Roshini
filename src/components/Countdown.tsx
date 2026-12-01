"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Heart, Sparkles } from "lucide-react";

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isWeddingDay: boolean;
  isAfterWedding: boolean;
}

export default function Countdown() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
    isWeddingDay: false,
    isAfterWedding: false,
  });

  useEffect(() => {
    const targetDate = new Date("2027-01-28T17:00:00+05:30").getTime();

    const calculateTime = () => {
      const now = Date.now();
      const difference = targetDate - now;
      const weddingDayEnd = targetDate + 24 * 60 * 60 * 1000;

      if (difference <= 0 && now < weddingDayEnd) {
        setTimeLeft({
          days: 0,
          hours: 0,
          minutes: 0,
          seconds: 0,
          isWeddingDay: true,
          isAfterWedding: false,
        });
        return;
      }

      if (now >= weddingDayEnd) {
        setTimeLeft({
          days: 0,
          hours: 0,
          minutes: 0,
          seconds: 0,
          isWeddingDay: false,
          isAfterWedding: true,
        });
        return;
      }

      setTimeLeft({
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / 1000 / 60) % 60),
        seconds: Math.floor((difference / 1000) % 60),
        isWeddingDay: false,
        isAfterWedding: false,
      });
    };

    calculateTime();
    const timer = setInterval(calculateTime, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="max-w-4xl mx-auto text-center relative z-10">
      <div className="mb-7">
        <p className="font-cinzel text-xs tracking-[0.22em] text-gold-700 uppercase font-bold mb-2">
          Counting Down To Our Matrimony
        </p>
        <h2 className="font-serif text-3xl sm:text-4xl font-bold text-lilac-950">
          Until We Say &ldquo;I Do&rdquo;
        </h2>
        <div className="flex items-center justify-center gap-3 mt-3" aria-hidden="true">
          <span className="w-12 h-[1px] bg-lilac-300" />
          <Heart className="w-4 h-4 text-gold-600 fill-gold-500/20" />
          <span className="w-12 h-[1px] bg-lilac-300" />
        </div>
      </div>

      {timeLeft.isWeddingDay ? (
        <motion.div
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="p-8 rounded-3xl bg-gradient-to-r from-lilac-200 via-pearl to-lilac-200 border border-gold-400 shadow-luxury"
        >
          <Sparkles className="w-10 h-10 text-gold-700 mx-auto mb-3" aria-hidden="true" />
          <h3 className="font-serif text-3xl font-bold text-lilac-950 mb-2">
            Our Forever Begins Today!
          </h3>
          <p className="font-serif italic text-lg text-lilac-900">
            We joyfully welcome you to celebrate with us at TKV Palani Mahal.
          </p>
        </motion.div>
      ) : timeLeft.isAfterWedding ? (
        <motion.div
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="p-8 rounded-3xl bg-lilac-100 border border-lilac-300 shadow-luxury"
        >
          <Heart className="w-10 h-10 text-gold-600 fill-gold-400 mx-auto mb-3" aria-hidden="true" />
          <h3 className="font-serif text-3xl font-bold text-lilac-950 mb-2">
            Joined in Holy Matrimony
          </h3>
          <p className="font-serif italic text-base text-lilac-900">
            Thank you for showering Richy &amp; Roshini with your cherished prayers and blessings.
          </p>
        </motion.div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-5 max-w-2xl mx-auto">
          {[
            { label: "Days", value: timeLeft.days },
            { label: "Hours", value: timeLeft.hours },
            { label: "Minutes", value: timeLeft.minutes },
            { label: "Seconds", value: timeLeft.seconds },
          ].map((unit) => (
            <div
              key={unit.label}
              className="bg-white rounded-2xl p-5 sm:p-6 border border-gold-300 shadow-md relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-lilac-400 via-gold-400 to-lilac-400" />
              <div className="font-serif text-4xl sm:text-5xl font-bold text-lilac-950 tabular-nums">
                {String(unit.value).padStart(2, "0")}
              </div>
              <div className="font-cinzel text-xs tracking-[0.18em] text-gold-700 uppercase font-bold mt-2">
                {unit.label}
              </div>
            </div>
          ))}
        </div>
      )}

      <p className="text-xs text-slateMuted mt-5 flex flex-wrap items-center justify-center gap-1.5 font-sans">
        <span>Targeting Indian Standard Time (IST, UTC+05:30)</span>
        <span aria-hidden="true">•</span>
        <span>28 Jan 2027, 5:00 PM</span>
      </p>
    </div>
  );
}
