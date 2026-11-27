"use client";

import React, { useState } from "react";
import {
  MapPin,
  Navigation,
  Copy,
  Check,
  Compass,
  ExternalLink,
  Car,
  Sparkles,
  Accessibility,
  Globe,
  Map as MapIcon,
} from "lucide-react";
import { weddingData } from "@/config/weddingData";

type MapViewMode = "satellite" | "road" | "streetview";

export default function VenueSection() {
  const [copied, setCopied] = useState(false);
  const [mapMode, setMapMode] = useState<MapViewMode>("satellite");

  const handleCopyAddress = () => {
    navigator.clipboard.writeText(weddingData.event.venue.fullAddress);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const currentMapEmbedUrl =
    mapMode === "streetview"
      ? "https://maps.google.com/maps?q=&layer=c&cbll=11.27803,76.9797&cbp=11,0,0,0,0&output=svembed"
      : mapMode === "satellite"
      ? "https://maps.google.com/maps?q=TKV+Palani+Mahal+Mettupalayam+Annur+Road+Pogalur+Coimbatore&t=k&z=17&ie=UTF8&iwloc=&output=embed"
      : "https://maps.google.com/maps?q=TKV+Palani+Mahal+Mettupalayam+Annur+Road+Pogalur+Coimbatore&t=m&z=15&ie=UTF8&iwloc=&output=embed";

  return (
    <section
      id="venue"
      className="py-16 sm:py-24 px-4 sm:px-6 bg-pearl/65 relative scroll-mt-24 border-t border-gold-200/60"
    >
      <div className="max-w-6xl mx-auto">
        {/* Editorial Section Header */}
        <div className="text-center mb-10 sm:mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-lilac-100 border border-gold-300 text-lilac-950 text-xs font-cinzel tracking-widest uppercase mb-3 shadow-sm font-semibold">
            <MapPin className="w-3.5 h-3.5 text-gold-700" />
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

        {/* Unified Two-Tone Architectural Venue Folio */}
        <div className="relative rounded-[2rem] overflow-hidden border-2 border-gold-400/80 shadow-[0_24px_70px_-18px_rgba(50,35,55,0.2)] bg-cream grid grid-cols-1 lg:grid-cols-12">
          {/* Left Wing: Deep Velvet Plum Editorial Dossier */}
          <div className="lg:col-span-5 relative bg-gradient-to-br from-[#2B1D31] via-[#35243D] to-[#231628] text-pearl p-7 sm:p-10 lg:p-11 flex flex-col justify-between overflow-hidden">
            {/* Subtle Inner Gold Hairline & Floral Watermark */}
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
              {/* Venue Identity */}
              <div className="flex items-center gap-2 text-gold-300 font-cinzel text-[10px] tracking-[0.26em] uppercase font-semibold mb-3">
                <span>Solemnization &amp; Reception</span>
                <span aria-hidden="true" className="text-gold-400/60">·</span>
                <span>{weddingData.event.venue.city}</span>
              </div>

              <h3 className="font-serif text-3xl sm:text-4xl font-bold text-pearl tracking-tight leading-[1.12]">
                {weddingData.event.venue.name}
              </h3>

              <div className="h-[1px] w-full bg-gradient-to-r from-gold-400/70 via-gold-300/25 to-transparent my-6" />

              {/* Single Clean Address Block */}
              <div className="space-y-5">
                <div>
                  <span className="font-cinzel text-[10px] tracking-[0.22em] text-gold-300 uppercase font-semibold block mb-1.5">
                    Venue Address
                  </span>
                  <p className="font-sans text-sm text-lilac-100/95 leading-relaxed">
                    {weddingData.event.venue.fullAddress}
                  </p>
                </div>

                {/* Pure Typographic Two-Column Metadata */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-gold-300/15">
                  <div>
                    <span className="font-cinzel text-[10px] tracking-[0.22em] text-gold-300 uppercase font-semibold block mb-1">
                      GPS Coordinates
                    </span>
                    <span className="font-mono text-xs text-pearl/90 block">
                      11°16&apos;41&quot;N, 76°58&apos;47&quot;E
                    </span>
                    <span className="font-mono text-[11px] text-lilac-200/75 block mt-0.5">
                      Plus Code: 7J3R7XHH+6V
                    </span>
                  </div>

                  <div>
                    <span className="font-cinzel text-[10px] tracking-[0.22em] text-gold-300 uppercase font-semibold block mb-1.5">
                      Hall Facilities
                    </span>
                    <ul className="space-y-1 text-xs text-lilac-100/90">
                      <li className="flex items-center gap-2">
                        <Sparkles className="w-3.5 h-3.5 text-gold-300 shrink-0" />
                        <span>Air-Conditioned Hall</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <Accessibility className="w-3.5 h-3.5 text-gold-300 shrink-0" />
                        <span>Lift &amp; Ramp Access</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <Car className="w-3.5 h-3.5 text-gold-300 shrink-0" />
                        <span>On-Site Parking</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            {/* Grounded Action Suite */}
            <div className="relative z-10 pt-7 mt-7 border-t border-gold-300/20 space-y-2.5">
              <a
                href={weddingData.event.venue.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3.5 px-5 rounded-xl bg-gradient-to-r from-[#DFCCA9] via-[#C7A77B] to-[#B69467] hover:brightness-105 text-lilac-950 font-serif text-sm tracking-[0.12em] uppercase font-bold shadow-lg transition flex items-center justify-center gap-2"
              >
                <Navigation className="w-4 h-4 shrink-0" />
                <span>Get Directions</span>
                <ExternalLink className="w-3.5 h-3.5 opacity-80" />
              </a>

              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => setMapMode(mapMode === "streetview" ? "satellite" : "streetview")}
                  className={`py-2.5 px-3 rounded-xl text-xs font-semibold border transition flex items-center justify-center gap-1.5 ${
                    mapMode === "streetview"
                      ? "bg-gold-300/20 border-gold-300 text-gold-200"
                      : "bg-white/5 hover:bg-white/10 border-gold-300/30 text-lilac-100"
                  }`}
                >
                  <Compass className="w-3.5 h-3.5 text-gold-300 shrink-0" />
                  <span>{mapMode === "streetview" ? "Back to Aerial" : "360° Preview"}</span>
                </button>

                <button
                  type="button"
                  onClick={handleCopyAddress}
                  className="py-2.5 px-3 rounded-xl bg-white/5 hover:bg-white/10 border border-gold-300/30 text-lilac-100 text-xs font-semibold transition flex items-center justify-center gap-1.5"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-300 shrink-0" />
                      <span className="text-emerald-200">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-gold-300 shrink-0" />
                      <span>Copy Address</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Right Wing: Edge-to-Edge Interactive Map & Live 360° Viewport */}
          <div className="lg:col-span-7 flex flex-col bg-pearl/95 border-t lg:border-t-0 lg:border-l border-gold-300/60">
            {/* Sleek Architectural View Control Strip (zero overlap with Google map widgets) */}
            <div className="px-4 sm:px-5 py-3 border-b border-gold-200/80 bg-cream/90 flex flex-wrap items-center justify-between gap-2.5">
              <div
                role="tablist"
                aria-label="Venue map view modes"
                className="inline-flex items-center rounded-full p-1 bg-lilac-100/90 border border-lilac-200 text-xs"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={mapMode === "satellite"}
                  onClick={() => setMapMode("satellite")}
                  className={`px-3 sm:px-3.5 py-1.5 rounded-full font-semibold transition inline-flex items-center gap-1.5 ${
                    mapMode === "satellite"
                      ? "bg-lilac-950 text-gold-200 shadow-sm"
                      : "text-lilac-900 hover:bg-lilac-200/60"
                  }`}
                >
                  <Globe className="w-3.5 h-3.5" />
                  <span>Satellite</span>
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={mapMode === "road"}
                  onClick={() => setMapMode("road")}
                  className={`px-3 sm:px-3.5 py-1.5 rounded-full font-semibold transition inline-flex items-center gap-1.5 ${
                    mapMode === "road"
                      ? "bg-lilac-950 text-gold-200 shadow-sm"
                      : "text-lilac-900 hover:bg-lilac-200/60"
                  }`}
                >
                  <MapIcon className="w-3.5 h-3.5" />
                  <span>Road Map</span>
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={mapMode === "streetview"}
                  onClick={() => setMapMode("streetview")}
                  className={`px-3 sm:px-3.5 py-1.5 rounded-full font-semibold transition inline-flex items-center gap-1.5 ${
                    mapMode === "streetview"
                      ? "bg-lilac-950 text-gold-200 shadow-sm"
                      : "text-lilac-900 hover:bg-lilac-200/60"
                  }`}
                >
                  <Compass className="w-3.5 h-3.5" />
                  <span>Street View 360°</span>
                </button>
              </div>

              <a
                href={
                  mapMode === "streetview"
                    ? weddingData.event.venue.streetView360Url
                    : weddingData.event.venue.mapsSearchUrl
                }
                target="_blank"
                rel="noopener noreferrer"
                className="px-3.5 py-1.5 rounded-full bg-white hover:bg-lilac-50 border border-gold-300/80 text-lilac-950 text-xs font-semibold inline-flex items-center gap-1.5 transition shadow-sm"
              >
                <span>{mapMode === "streetview" ? "Full 360°" : "Open Maps"}</span>
                <ExternalLink className="w-3 h-3 text-gold-700" />
              </a>
            </div>

            {/* Full-Bleed Map / Panorama Frame */}
            <div className="relative flex-1 min-h-[390px] sm:min-h-[450px] lg:min-h-[500px] bg-lilac-100">
              <iframe
                key={mapMode}
                title={`TKV Palani Mahal — ${mapMode} view`}
                src={currentMapEmbedUrl}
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
