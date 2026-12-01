"use client";

import React, { useState } from "react";
import {
  MapPin,
  Navigation,
  Copy,
  Check,
  Compass,
  ExternalLink,
  AlertCircle,
} from "lucide-react";
import { weddingData } from "@/config/weddingData";

export default function VenueSection() {
  const [copied, setCopied] = useState(false);
  const [copyFailed, setCopyFailed] = useState(false);

  const handleCopyAddress = async () => {
    const text = weddingData.event.venue.fullAddress;
    setCopyFailed(false);

    try {
      if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
        await navigator.clipboard.writeText(text);
        setCopied(true);
        setTimeout(() => setCopied(false), 2500);
        return;
      }
    } catch {
      // Fall through cleanly to legacy execCommand fallback
    }

    try {
      const textarea = document.createElement("textarea");
      textarea.value = text;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      const succeeded = document.execCommand("copy");
      document.body.removeChild(textarea);
      if (succeeded) {
        setCopied(true);
        setTimeout(() => setCopied(false), 2500);
        return;
      }
    } catch {}

    setCopyFailed(true);
    setTimeout(() => setCopyFailed(false), 3000);
  };

  return (
    <section
      id="venue"
      className="py-16 sm:py-24 px-4 sm:px-6 bg-pearl/65 relative scroll-mt-24 border-t border-gold-200/60"
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-10 sm:mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-lilac-100 border border-gold-300 text-lilac-950 text-xs font-cinzel tracking-widest uppercase mb-3 shadow-sm font-semibold">
            <MapPin className="w-3.5 h-3.5 text-gold-700" aria-hidden="true" />
            The Wedding Destination
          </div>

          <h2 className="font-serif text-3xl sm:text-5xl font-extrabold text-lilac-950 tracking-tight">
            Where We Begin Our Forever
          </h2>

          <div className="flex items-center justify-center gap-3 my-4" aria-hidden="true">
            <div className="h-[1px] w-16 bg-gradient-to-r from-transparent to-gold-400" />
            <span className="text-gold-700 text-sm">✦ ✝ ✦</span>
            <div className="h-[1px] w-16 bg-gradient-to-l from-transparent to-gold-400" />
          </div>

          <p className="font-serif italic text-base text-lilac-800 max-w-xl mx-auto">
            Join us for both the Holy Matrimony solemnization and evening reception at {weddingData.event.venue.name}.
          </p>
        </div>

        <div className="relative rounded-[2rem] overflow-hidden border-2 border-gold-400/80 shadow-[0_24px_70px_-18px_rgba(50,35,55,0.2)] bg-cream grid grid-cols-1 lg:grid-cols-12">
          {/* Left Wing: Velvet Plum Dossier */}
          <div className="lg:col-span-5 relative bg-gradient-to-br from-[#2B1D31] via-[#35243D] to-[#231628] text-pearl p-7 sm:p-10 lg:p-11 flex flex-col justify-between overflow-hidden">
            <div
              aria-hidden="true"
              className="absolute inset-3 sm:inset-4 rounded-[1.35rem] border border-gold-300/20 pointer-events-none"
            />
            <div
              aria-hidden="true"
              className="hidden sm:block absolute -top-2 -right-2 w-28 h-28 opacity-15 rotate-90 pointer-events-none select-none"
            >
              <img src="/images/decorations/royal_floral_corner.svg" alt="" className="w-full h-full object-contain" />
            </div>

            <div className="relative z-10">
              <div className="flex items-center gap-2 text-gold-300 font-cinzel text-xs tracking-[0.2em] uppercase font-semibold mb-3">
                <span>Solemnization &amp; Reception</span>
                <span aria-hidden="true" className="text-gold-400/60">·</span>
                <span>{weddingData.event.venue.city}</span>
              </div>

              <h3 className="font-serif text-3xl sm:text-4xl font-bold text-pearl tracking-tight leading-[1.12]">
                {weddingData.event.venue.name}
              </h3>

              <div className="h-[1px] w-full bg-gradient-to-r from-gold-400/70 via-gold-300/25 to-transparent my-6" />

              <div>
                <span className="font-cinzel text-xs tracking-[0.18em] text-gold-300 uppercase font-semibold block mb-1.5">
                  Venue Address
                </span>
                <p className="font-sans text-sm text-lilac-100/95 leading-relaxed">
                  {weddingData.event.venue.fullAddress}
                </p>
              </div>
            </div>

            {/* Touch-Friendly Action Buttons >=44px */}
            <div className="relative z-10 pt-7 mt-7 border-t border-gold-300/20 space-y-2.5">
              <a
                href={weddingData.event.venue.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3.5 px-5 min-h-[48px] rounded-xl bg-gradient-to-r from-[#DFCCA9] via-[#C7A77B] to-[#B69467] hover:brightness-105 text-lilac-950 font-serif text-sm tracking-[0.12em] uppercase font-bold shadow-lg transition flex items-center justify-center gap-2"
              >
                <Navigation className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Get Directions</span>
                <ExternalLink className="w-3.5 h-3.5 opacity-80" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={handleCopyAddress}
                className="w-full py-3 px-4 min-h-[44px] rounded-xl bg-white/10 hover:bg-white/15 border border-gold-300/35 text-lilac-100 text-xs font-semibold transition flex items-center justify-center gap-1.5"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-300 shrink-0" aria-hidden="true" />
                    <span className="text-emerald-200">Address Copied</span>
                  </>
                ) : copyFailed ? (
                  <>
                    <AlertCircle className="w-4 h-4 text-amber-300 shrink-0" aria-hidden="true" />
                    <span className="text-amber-200">Copy Blocked — Select Text Above</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 text-gold-300 shrink-0" aria-hidden="true" />
                    <span>Copy Address</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Right Wing: Reliable Interactive Pinned Google Map + External 360° Trigger */}
          <div className="lg:col-span-7 flex flex-col bg-pearl/95 border-t lg:border-t-0 lg:border-l border-gold-300/60">
            <div className="px-4 sm:px-5 py-3 border-b border-gold-200/80 bg-cream/90 flex flex-wrap items-center justify-between gap-2.5">
              <div className="inline-flex items-center gap-2 px-3.5 py-2 min-h-[38px] rounded-full bg-lilac-950 text-gold-200 text-xs font-semibold shadow-sm">
                <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Interactive Map</span>
              </div>

              <a
                href={weddingData.event.venue.streetView360Url}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 min-h-[44px] rounded-full bg-white hover:bg-lilac-50 border border-gold-300/80 text-lilac-950 text-xs font-semibold inline-flex items-center gap-1.5 transition shadow-sm"
              >
                <Compass className="w-3.5 h-3.5 text-gold-700" aria-hidden="true" />
                <span>Full 360° Street View</span>
                <ExternalLink className="w-3 h-3 text-gold-700" aria-hidden="true" />
              </a>
            </div>

            <div className="relative flex-1 min-h-[380px] sm:min-h-[450px] lg:min-h-[500px] bg-lilac-100">
              <iframe
                title="TKV Palani Mahal — Google Maps Location"
                src={weddingData.event.venue.embedMapUrl}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0 w-full h-full"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
