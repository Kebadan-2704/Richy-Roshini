"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, Heart } from "lucide-react";
import { weddingData } from "@/config/weddingData";
import { decodeLegacyEntities } from "@/lib/sanitizer";

interface Blessing {
  id: string;
  name: string;
  message: string;
  relationship?: string;
}

export default function StageScreenPage() {
  const [blessings, setBlessings] = useState<Blessing[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [qrTargetUrl, setQrTargetUrl] = useState(`${weddingData.seo.url}/#blessings`);

  useEffect(() => {
    if (typeof window !== "undefined") {
      setQrTargetUrl(`${window.location.origin}/#blessings`);
    }

    const fetchBlessings = () => {
      fetch("/api/blessings")
        .then((res) => res.json())
        .then((data) => {
          if (data.success && data.blessings && data.blessings.length > 0) {
            setBlessings(data.blessings);
          }
        })
        .catch(() => {});
    };

    fetchBlessings();
    const interval = setInterval(fetchBlessings, 15000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (blessings.length === 0) return;
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % blessings.length);
    }, 8000);
    return () => clearInterval(timer);
  }, [blessings]);

  const activeBlessing = blessings[currentIndex];

  return (
    <div className="min-h-[100dvh] bg-lilac-950 text-pearl flex flex-col justify-between p-5 sm:p-10 lg:p-14 gap-6 relative overflow-x-hidden select-none">
      {/* Header */}
      <header className="relative z-10 flex items-center justify-between border-b border-lilac-800 pb-4 sm:pb-6 gap-4">
        <div className="flex items-center gap-3 sm:gap-4">
          <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-lilac-900 border-2 border-gold-400 flex items-center justify-center font-serif text-xl sm:text-3xl font-bold text-gold-200 shadow-gold-glow shrink-0">
            R&amp;R
          </div>
          <div>
            <h1 className="font-serif text-xl sm:text-3xl lg:text-4xl font-bold text-pearl tracking-wide leading-tight">
              RICHY JOHN SAMUEL &amp; DR. ROSHINI
            </h1>
            <p className="font-cinzel text-[11px] sm:text-sm tracking-[0.2em] text-gold-300 uppercase mt-0.5 font-semibold">
              HOLY MATRIMONY &amp; RECEPTION • TKV PALANI MAHAL
            </p>
          </div>
        </div>

        <div className="text-right hidden md:block shrink-0">
          <p className="font-cinzel text-sm text-gold-200 font-bold">28 JANUARY 2027</p>
          <p className="text-xs text-lilac-300">Coimbatore, Tamil Nadu</p>
        </div>
      </header>

      {/* Centerpiece Blessing Card — steady background avoids dark mid-fade contrast dips */}
      <main className="relative z-10 my-auto max-w-4xl mx-auto w-full text-center py-2">
        <div className="bg-lilac-900/90 backdrop-blur-xl rounded-3xl p-6 sm:p-12 border border-gold-400/50 shadow-2xl relative min-h-[240px] flex flex-col justify-center">
          <Heart className="w-8 h-8 text-gold-300 mx-auto mb-4 fill-gold-400/20" />
          <AnimatePresence mode="wait">
            {activeBlessing ? (
              <motion.div
                key={activeBlessing.id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.4, ease: "easeOut" }}
              >
                <p className="font-serif italic text-xl sm:text-3xl lg:text-4xl text-pearl leading-relaxed mb-6">
                  &ldquo;{decodeLegacyEntities(activeBlessing.message)}&rdquo;
                </p>

                <div className="flex flex-wrap items-center justify-center gap-3">
                  <span className="w-8 h-[1px] bg-gold-400 hidden sm:inline-block" />
                  <h2 className="font-serif text-lg sm:text-2xl font-bold text-gold-200">
                    {decodeLegacyEntities(activeBlessing.name)}
                  </h2>
                  {activeBlessing.relationship && (
                    <span className="text-xs text-lilac-100 bg-lilac-800 px-3 py-1 rounded-full border border-lilac-700">
                      {decodeLegacyEntities(activeBlessing.relationship)}
                    </span>
                  )}
                  <span className="w-8 h-[1px] bg-gold-400 hidden sm:inline-block" />
                </div>
              </motion.div>
            ) : (
              <div className="text-center text-lilac-200">
                <Sparkles className="w-8 h-8 mx-auto mb-3 text-gold-300 animate-pulse" />
                <p className="font-serif text-xl sm:text-2xl text-pearl">
                  With praise and thanksgiving to God
                </p>
                <p className="text-xs sm:text-sm text-lilac-300 mt-2">
                  Scan the QR code below to share the first blessing live on stage.
                </p>
              </div>
            )}
          </AnimatePresence>
        </div>
      </main>

      {/* Footer with Dynamic QR Code */}
      <footer className="relative z-10 flex flex-col sm:flex-row items-center justify-between border-t border-lilac-800 pt-5 pb-2 gap-4">
        <div className="flex items-center gap-4">
          <div className="w-20 h-20 bg-white p-1.5 rounded-xl border border-gold-400 shrink-0">
            <img
              src={`https://api.qrserver.com/v1/create-qr-code/?size=120x120&data=${encodeURIComponent(
                qrTargetUrl
              )}`}
              alt="Scan QR to leave a blessing"
              className="w-full h-full"
            />
          </div>
          <div className="text-left">
            <p className="font-serif text-base font-bold text-pearl">
              Scan from your phone to leave a blessing!
            </p>
            <p className="text-xs text-lilac-300">
              Approved prayers appear live on this stage screen.
            </p>
          </div>
        </div>

        <div className="text-center sm:text-right text-xs text-gold-300 font-cinzel tracking-widest uppercase font-semibold">
          &ldquo;Two Hearts, One Journey, Blessed by God&rdquo;
        </div>
      </footer>
    </div>
  );
}
