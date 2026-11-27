"use client";

import React, { useState, useEffect } from "react";
import { Sparkles } from "lucide-react";
import confetti from "canvas-confetti";

export default function VirtualToast() {
  const [toastCount, setToastCount] = useState<number>(0);
  const [hasToasted, setHasToasted] = useState(false);

  useEffect(() => {
    fetch("/api/toasts")
      .then((res) => res.json())
      .then((data) => {
        if (data.success && typeof data.count === "number") setToastCount(data.count);
      })
      .catch(() => {});
  }, []);

  const handleToast = async () => {
    setHasToasted(true);
    confetti({
      particleCount: 60,
      spread: 70,
      origin: { y: 0.8 },
      colors: ["#C7A77B", "#DFCCA9", "#DCC9E8"],
    });

    try {
      const res = await fetch("/api/toasts", { method: "POST" });
      const data = await res.json();
      if (data.success && data.count) {
        setToastCount(data.count);
      } else {
        setToastCount((prev) => prev + 1);
      }
    } catch {
      setToastCount((prev) => prev + 1);
    }
  };

  return (
    <div className="max-w-xl mx-auto my-12 p-6 bg-gradient-to-r from-lilac-100 via-pearl to-lilac-100 rounded-3xl border border-gold-400/50 shadow-soft-purple text-center">
      <div className="flex items-center justify-center gap-2 mb-2 text-xs font-cinzel tracking-widest text-gold-700 font-bold uppercase">
        <Sparkles className="w-4 h-4 text-gold-500" />
        Raise a Virtual Toast
      </div>

      <p className="font-serif italic text-base text-lilac-950 mb-4">
        "To a lifetime of love, laughter, and God's abundant grace!"
      </p>

      <div className="flex items-center justify-center gap-3 mb-5">
        <span className="font-serif text-2xl font-bold text-lilac-950 tabular-nums">
          {toastCount.toLocaleString("en-IN")}
        </span>
        <span className="text-xs text-slateMuted uppercase font-cinzel tracking-wider font-semibold">
          {toastCount === 1 ? "Toast Raised" : "Toasts Raised"}
        </span>
      </div>

      <button
        onClick={handleToast}
        disabled={hasToasted}
        className={`px-8 py-3 rounded-full font-serif text-sm tracking-wide transition shadow-md flex items-center justify-center gap-2 mx-auto ${
          hasToasted
            ? "bg-emerald-700 text-pearl cursor-default"
            : "bg-lilac-800 hover:bg-lilac-900 text-pearl"
        }`}
      >
        <span>🥂</span>
        <span>{hasToasted ? "Cheers! Toast Raised" : "Clink Glasses / Raise a Toast"}</span>
      </button>
    </div>
  );
}
