"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import confetti from "canvas-confetti";
import { Send, Sparkles, TreePine, MoonStar } from "lucide-react";

interface LanternItem {
  id: string | number;
  text: string;
  x: number;
  y: number;
}

interface LeafItem {
  id: string | number;
  initials: string;
  color: string;
  x: number;
  y: number;
}

export default function InteractiveCelebrations() {
  const [lanternPrayer, setLanternPrayer] = useState("");
  const [lanternError, setLanternError] = useState<string | null>(null);
  const [lanterns, setLanterns] = useState<LanternItem[]>([]);
  const [selectedLantern, setSelectedLantern] = useState<LanternItem | null>(null);

  const [treeLeaves, setTreeLeaves] = useState<LeafItem[]>([]);
  const [selectedLeafColor, setSelectedLeafColor] = useState("#DCC9E8");
  const [leafInitials, setLeafInitials] = useState("");

  useEffect(() => {
    fetch("/api/interactions")
      .then((r) => r.json())
      .then((data) => {
        if (!data.success) return;
        if (Array.isArray(data.lanterns)) {
          setLanterns(data.lanterns);
          if (data.lanterns.length > 0) setSelectedLantern(data.lanterns[0]);
        }
        if (Array.isArray(data.treeLeaves)) setTreeLeaves(data.treeLeaves);
      })
      .catch(() => {});
  }, []);

  const handleReleaseLantern = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = lanternPrayer.trim();
    if (trimmed.length < 3) {
      setLanternError("Please write a short blessing (at least 3 characters).");
      return;
    }
    setLanternError(null);
    setLanternPrayer("");
    confetti({ particleCount: 28, spread: 50, origin: { y: 0.8 }, colors: ["#FFEAA7", "#DCC9E8"] });

    try {
      const res = await fetch("/api/interactions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "add_lantern", text: trimmed }),
      });
      const data = await res.json();
      if (data.success && Array.isArray(data.lanterns)) {
        setLanterns(data.lanterns);
        if (data.lanterns.length > 0) setSelectedLantern(data.lanterns[0]);
      }
    } catch {}
  };

  const handleAddLeaf = async (e: React.FormEvent) => {
    e.preventDefault();
    const initials = leafInitials.trim().toUpperCase().slice(0, 3);
    if (!initials) return;
    setLeafInitials("");

    try {
      const res = await fetch("/api/interactions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "add_leaf", initials, color: selectedLeafColor }),
      });
      const data = await res.json();
      if (data.success && Array.isArray(data.treeLeaves)) {
        setTreeLeaves(data.treeLeaves);
      }
    } catch {}
  };

  const swatchOptions = [
    { hex: "#DCC9E8", label: "Pastel Lilac" },
    { hex: "#E9DDF0", label: "Soft Lavender" },
    { hex: "#C7A77B", label: "Champagne Gold" },
    { hex: "#A78BAE", label: "Muted Mauve" },
  ];

  const stars = [
    { x: 10, y: 14, r: 1.4 }, { x: 24, y: 9, r: 1.0 }, { x: 38, y: 18, r: 1.5 },
    { x: 54, y: 11, r: 1.1 }, { x: 67, y: 21, r: 1.6 }, { x: 79, y: 13, r: 1.0 },
    { x: 91, y: 19, r: 1.3 }, { x: 15, y: 36, r: 0.9 }, { x: 47, y: 32, r: 1.1 },
    { x: 73, y: 38, r: 0.9 }, { x: 86, y: 42, r: 1.2 }, { x: 31, y: 44, r: 1.0 },
  ];

  return (
    <section className="py-16 sm:py-20 px-4 sm:px-6 bg-pearl/65 relative overflow-hidden royal-bg border-t border-gold-200/60">
      <div className="max-w-5xl mx-auto text-center mb-12">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-lilac-100 border border-gold-300 text-lilac-950 text-xs font-cinzel tracking-widest uppercase mb-3 shadow-sm font-semibold">
          <Sparkles className="w-3.5 h-3.5 text-gold-700" />
          Interactive Blessings
        </div>
        <h2 className="font-serif text-3xl sm:text-5xl font-bold text-lilac-950 mb-3">
          Sky Lantern Prayers &amp; Tree of Life
        </h2>
        <p className="text-sm sm:text-base text-lilac-800 max-w-2xl mx-auto italic font-serif">
          Release a prayer lantern into the night sky or place your leaf upon Richy &amp; Dr. Roshini&apos;s shared Tree of Life.
        </p>
      </div>

      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-7 items-stretch">
        {/* 1. Redesigned Atmospheric Night Sky Prayer Lanterns */}
        <div className="royal-parchment-card p-6 sm:p-7 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-3 mb-4 pb-3.5 border-b border-gold-200/70">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-lilac-900 to-lilac-700 border border-gold-400 flex items-center justify-center text-gold-200 shadow-md shrink-0">
                  <MoonStar className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-serif text-xl font-bold text-lilac-950 leading-tight">
                    Night Sky Prayer Lanterns
                  </h3>
                  <p className="text-[11px] text-gold-800 font-cinzel font-bold tracking-wider uppercase">
                    Coimbatore Twilight Sky
                  </p>
                </div>
              </div>
              <span className="px-2.5 py-1 rounded-full bg-lilac-900 text-gold-200 font-cinzel text-[10px] font-bold tracking-wider uppercase shrink-0">
                {lanterns.length} Lit
              </span>
            </div>

            {/* Starry Night & Nilgiri Horizon Stage */}
            <div className="relative h-60 rounded-2xl overflow-hidden border-2 border-gold-400/60 shadow-inner bg-gradient-to-b from-[#170E23] via-[#2B1B40] to-[#472D5D] flex flex-col justify-between">
              {/* Twinkling Starfield + Crescent Moon + Mountain Silhouette */}
              <svg
                aria-hidden="true"
                viewBox="0 0 400 220"
                preserveAspectRatio="none"
                className="absolute inset-0 w-full h-full pointer-events-none"
              >
                {stars.map((s, idx) => (
                  <circle
                    key={idx}
                    cx={s.x * 4}
                    cy={s.y * 2}
                    r={s.r}
                    fill="#FFF6D6"
                    opacity={0.45 + (idx % 3) * 0.22}
                  />
                ))}
                {/* Crescent Moon */}
                <circle cx="348" cy="36" r="15" fill="#FDE68A" opacity="0.16" />
                <path
                  d="M352 24 A12 12 0 1 0 360 44 A10 10 0 1 1 352 24 Z"
                  fill="#FDE68A"
                  opacity="0.9"
                />
                {/* Distant & Foreground Hills */}
                <path
                  d="M0 185 Q75 150 155 175 T310 165 T400 180 L400 220 L0 220 Z"
                  fill="#211330"
                  opacity="0.7"
                />
                <path
                  d="M0 198 Q100 172 215 194 T400 188 L400 220 L0 220 Z"
                  fill="#130A1D"
                  opacity="0.92"
                />
              </svg>

              {/* Floating Interactive Lanterns */}
              <div className="relative flex-1 w-full">
                {lanterns.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center px-6 text-center">
                    <span className="text-gold-200/80 text-xs font-serif italic">
                      Light the evening sky — send the first prayer lantern below
                    </span>
                  </div>
                ) : (
                  lanterns.map((lantern, idx) => {
                    const isSelected = selectedLantern?.id === lantern.id;
                    return (
                      <motion.button
                        key={lantern.id}
                        type="button"
                        onClick={() => setSelectedLantern(lantern)}
                        animate={{ y: [0, -5, 0] }}
                        transition={{
                          duration: 3.4 + (idx % 3) * 0.6,
                          repeat: Infinity,
                          ease: "easeInOut",
                          delay: idx * 0.35,
                        }}
                        style={{ left: `${lantern.x}%`, top: `${lantern.y}%` }}
                        className={`absolute -translate-x-1/2 -translate-y-1/2 p-1.5 rounded-xl transition cursor-pointer focus:outline-none ${
                          isSelected
                            ? "ring-2 ring-gold-300 bg-white/10 scale-110 z-20"
                            : "hover:scale-110 z-10"
                        }`}
                      >
                        <span className="sr-only">Read lantern prayer: {lantern.text}</span>
                        <svg aria-hidden="true" width="28" height="36" viewBox="0 0 28 36" fill="none">
                          <ellipse cx="14" cy="17" rx="13" ry="15" fill="#F59E0B" opacity="0.22" />
                          <path
                            d="M6 6 C6 2.5, 22 2.5, 22 6 L24 23 C24 27, 4 27, 4 23 Z"
                            fill="url(#lanternGlow)"
                            stroke="#FDE68A"
                            strokeWidth="1"
                          />
                          <ellipse cx="14" cy="24" rx="5" ry="2.2" fill="#FFFBEB" opacity="0.9" />
                          <rect x="10.5" y="25.5" width="7" height="2" rx="1" fill="#78350F" />
                          <defs>
                            <linearGradient id="lanternGlow" x1="14" y1="3" x2="14" y2="26" gradientUnits="userSpaceOnUse">
                              <stop offset="0%" stopColor="#F59E0B" />
                              <stop offset="55%" stopColor="#FBBF24" />
                              <stop offset="100%" stopColor="#FEF3C7" />
                            </linearGradient>
                          </defs>
                        </svg>
                      </motion.button>
                    );
                  })
                )}
              </div>

              {/* Clean Integrated Reader Strip (Zero Overflow Clipping!) */}
              {selectedLantern && (
                <div className="relative z-20 mx-3 mb-3 px-3.5 py-2 rounded-xl bg-lilac-950/90 backdrop-blur-md border border-gold-400/50 text-left shadow-lg">
                  <p className="text-[10px] font-cinzel uppercase tracking-widest text-gold-300 font-bold">
                    Guest Prayer • Tap lanterns above to read
                  </p>
                  <p className="text-xs text-pearl font-serif italic line-clamp-2 mt-0.5">
                    &ldquo;{selectedLantern.text}&rdquo;
                  </p>
                </div>
              )}
            </div>
          </div>

          <div className="mt-5 pt-4 border-t border-gold-200/70">
            <form onSubmit={handleReleaseLantern} className="flex gap-2">
              <input
                type="text"
                aria-label="Sky lantern prayer message"
                placeholder="Write a prayer for Richy & Dr. Roshini..."
                value={lanternPrayer}
                onChange={(e) => {
                  setLanternPrayer(e.target.value);
                  if (lanternError) setLanternError(null);
                }}
                maxLength={80}
                className="flex-1 px-3.5 py-2.5 text-xs rounded-xl border border-lilac-300 bg-white text-lilac-950"
              />
              <button
                type="submit"
                className="px-4 py-2.5 bg-lilac-900 hover:bg-lilac-950 text-pearl rounded-xl text-xs font-semibold flex items-center gap-1.5 transition shrink-0 shadow-sm"
              >
                <Send className="w-3.5 h-3.5 text-gold-300" />
                <span>Release</span>
              </button>
            </form>
            {lanternError && <p className="text-[11px] text-rose-700 mt-1.5">{lanternError}</p>}
          </div>
        </div>

        {/* 2. Redesigned Heirloom Botanical Tree of Life */}
        <div className="royal-parchment-card p-6 sm:p-7 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-3 mb-4 pb-3.5 border-b border-gold-200/70">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-gold-500 to-gold-300 border border-gold-400 flex items-center justify-center text-white shadow-md shrink-0">
                  <TreePine className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-serif text-xl font-bold text-lilac-950 leading-tight">
                    Heirloom Tree of Life
                  </h3>
                  <p className="text-[11px] text-gold-800 font-cinzel font-bold tracking-wider uppercase">
                    Family Blessing Canopy
                  </p>
                </div>
              </div>
              <span className="px-2.5 py-1 rounded-full bg-lilac-100 border border-gold-300 text-lilac-950 font-cinzel text-[10px] font-bold tracking-wider uppercase shrink-0">
                {treeLeaves.length} {treeLeaves.length === 1 ? "Leaf" : "Leaves"}
              </span>
            </div>

            {/* Illustrated Botanical Canvas */}
            <div className="relative h-60 rounded-2xl overflow-hidden border-2 border-gold-300/80 shadow-inner bg-gradient-to-b from-[#FAF7FC] via-[#FFFDF9] to-[#F3ECF7]">
              {/* Botanical Canopy Watercolor Halos + Sculpted Trunk & Roots + Blossoming Lawn */}
              <svg
                aria-hidden="true"
                viewBox="0 0 400 230"
                className="absolute inset-0 w-full h-full pointer-events-none"
              >
                {/* Soft Canopy Backdrop Clouds */}
                <circle cx="200" cy="88" r="76" fill="#E9DDF0" opacity="0.55" />
                <circle cx="135" cy="98" r="52" fill="#DCC9E8" opacity="0.45" />
                <circle cx="265" cy="98" r="52" fill="#F0E7D2" opacity="0.55" />
                <circle cx="200" cy="54" r="50" fill="#F3ECF7" opacity="0.65" />

                {/* Fine Gold Architectural Arch Frame */}
                <path
                  d="M20 222 L20 28 Q20 12 36 12 L364 12 Q380 12 380 28 L380 222"
                  stroke="#C7A77B"
                  strokeWidth="1"
                  strokeDasharray="3 3"
                  opacity="0.55"
                  fill="none"
                />

                {/* Ground Meadow & Blossoms */}
                <path
                  d="M60 224 Q200 198 340 224 Z"
                  fill="#DCC9E8"
                  opacity="0.55"
                />
                <ellipse cx="200" cy="218" rx="95" ry="10" fill="#8E6A3C" opacity="0.18" />

                {/* Sculpted Gnarled Trunk & Sweeping Branches */}
                <path
                  d="M190 218 C192 184, 195 160, 194 134 C176 116, 152 106, 126 92 C110 83, 100 72, 92 58
                     M194 146 C172 136, 148 134, 124 128
                     M198 132 C188 106, 178 78, 166 50
                     M202 128 C202 98, 200 68, 204 38
                     M206 134 C224 112, 248 102, 276 86 C294 76, 306 64, 314 52
                     M208 148 C232 138, 256 134, 282 126
                     M148 102 C142 84, 134 72, 122 62
                     M252 100 C260 84, 268 70, 278 58
                     M210 218 C208 184, 205 160, 206 134"
                  stroke="#5B4263"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="5"
                  fill="none"
                />
                <path
                  d="M193 218 Q200 175 200 138 Q203 175 207 218 Z"
                  fill="#5B4263"
                />
                {/* Root Flares */}
                <path
                  d="M193 214 Q178 218 166 220 M207 214 Q222 218 234 220"
                  stroke="#5B4263"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                  fill="none"
                />
                {/* Delicate Gold R&R Heart Engraving on Trunk */}
                <circle cx="200" cy="176" r="9" fill="#FAF7FC" stroke="#C7A77B" strokeWidth="1.2" />
                <text
                  x="200"
                  y="179"
                  textAnchor="middle"
                  fill="#70522A"
                  fontSize="6.5"
                  fontFamily="Georgia, serif"
                  fontWeight="bold"
                >
                  R&amp;R
                </text>
              </svg>

              {/* Placed Sculpted Tear-Drop Guest Leaves */}
              {treeLeaves.length === 0 ? (
                <div className="relative z-10 h-full flex items-end justify-center pb-14 px-6 pointer-events-none">
                  <span className="px-3 py-1 rounded-full bg-white/90 border border-gold-300/70 text-[11px] font-serif italic text-lilac-900 shadow-sm">
                    Place the first initial leaf on our canopy
                  </span>
                </div>
              ) : (
                treeLeaves.map((leaf, idx) => (
                  <motion.div
                    key={leaf.id}
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: "spring", stiffness: 240, damping: 18 }}
                    style={{ backgroundColor: leaf.color, left: `${leaf.x}%`, top: `${leaf.y}%` }}
                    className={`absolute -translate-x-1/2 -translate-y-1/2 w-8 h-6 rounded-tl-none rounded-tr-full rounded-bl-full rounded-br-sm border border-lilac-900/40 flex items-center justify-center shadow-md select-none z-10 ${
                      idx % 2 === 0 ? "-rotate-6" : "rotate-6"
                    }`}
                  >
                    <span className="text-[10px] font-serif font-bold text-lilac-950 tracking-tight">
                      {leaf.initials}
                    </span>
                  </motion.div>
                ))
              )}
            </div>
          </div>

          <div className="mt-5 pt-4 border-t border-gold-200/70">
            <form onSubmit={handleAddLeaf} className="space-y-2.5">
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  aria-label="Your initials (e.g. RS)"
                  placeholder="Initials (e.g. RS)"
                  value={leafInitials}
                  onChange={(e) => setLeafInitials(e.target.value)}
                  maxLength={3}
                  required
                  className="w-28 px-3 py-2 text-xs rounded-xl border border-lilac-300 uppercase bg-white text-lilac-950 font-bold"
                />
                <div className="flex gap-1.5 flex-1 justify-end" role="group" aria-label="Leaf color">
                  {swatchOptions.map((col) => (
                    <button
                      key={col.hex}
                      type="button"
                      onClick={() => setSelectedLeafColor(col.hex)}
                      aria-label={`Select ${col.label} leaf color`}
                      aria-pressed={selectedLeafColor === col.hex}
                      className="p-1 rounded-full flex items-center justify-center"
                    >
                      <span
                        className={`w-6 h-6 rounded-full border block transition ${
                          selectedLeafColor === col.hex
                            ? "ring-2 ring-gold-700 scale-110 border-lilac-950"
                            : "border-lilac-400"
                        }`}
                        style={{ backgroundColor: col.hex }}
                      />
                    </button>
                  ))}
                </div>
              </div>
              <button
                type="submit"
                className="w-full py-2.5 bg-lilac-900 hover:bg-lilac-950 text-pearl rounded-xl text-xs font-semibold shadow-sm transition"
              >
                Add Leaf to Tree
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
