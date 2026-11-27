"use client";

import React, { useState, useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight, X, Sparkles, ZoomIn } from "lucide-react";
import { weddingData } from "@/config/weddingData";

export default function PhotoGallery() {
  const [selectedPhotoIndex, setSelectedPhotoIndex] = useState<number | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const lastFocusedRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (selectedPhotoIndex === null) return;
    lastFocusedRef.current = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    requestAnimationFrame(() => closeBtnRef.current?.focus());

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedPhotoIndex(null);
      } else if (e.key === "ArrowLeft") {
        setSelectedPhotoIndex((prev) =>
          prev !== null ? (prev > 0 ? prev - 1 : weddingData.gallery.length - 1) : null
        );
      } else if (e.key === "ArrowRight") {
        setSelectedPhotoIndex((prev) =>
          prev !== null ? (prev < weddingData.gallery.length - 1 ? prev + 1 : 0) : null
        );
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      lastFocusedRef.current?.focus();
    };
  }, [selectedPhotoIndex !== null]);

  const activePhoto = selectedPhotoIndex !== null ? weddingData.gallery[selectedPhotoIndex] : null;

  return (
    <section
      id="gallery"
      className="py-16 sm:py-20 px-4 bg-pearl/65 relative royal-bg scroll-mt-24"
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-lilac-100 border border-gold-300 text-lilac-950 text-xs font-cinzel tracking-widest uppercase mb-3 shadow-sm font-semibold">
            <Sparkles className="w-3.5 h-3.5 text-gold-700" />
            Cherished Gallery
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-lilac-950">
            Moments in Pastel Lilac &amp; Gold
          </h2>
          <div className="flex items-center justify-center gap-3 my-3">
            <div className="h-[1px] w-14 bg-gradient-to-r from-transparent to-gold-400" />
            <span className="text-gold-700 text-sm">✦ ❦ ✦</span>
            <div className="h-[1px] w-14 bg-gradient-to-l from-transparent to-gold-400" />
          </div>
          <p className="font-serif italic text-base text-lilac-800 max-w-xl mx-auto">
            Portraits and joyful memories leading up to our holy matrimony.
          </p>
        </div>

        {/* Balanced 8-Plate 3-Column Grid (Row 1: 2+1, Row 2: 3, Row 3: 3 — ZERO orphan gaps!) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
          {weddingData.gallery.map((photo, index) => {
            const isFeatured = Boolean(photo.featured);
            const plateNumber = String(index + 1).padStart(2, "0");

            return (
              <button
                key={photo.id}
                type="button"
                onClick={() => setSelectedPhotoIndex(index)}
                className={`group text-left relative rounded-3xl overflow-hidden p-3 bg-gradient-to-tr from-gold-300/80 via-cream to-gold-400/80 shadow-luxury hover:shadow-soft-purple transition-all duration-300 flex flex-col ${
                  isFeatured ? "sm:col-span-2 lg:col-span-2" : ""
                }`}
              >
                <div className="bg-pearl p-2 rounded-2xl border border-gold-300/60 w-full h-full flex flex-col justify-between">
                  <div
                    className={`relative rounded-xl overflow-hidden bg-lilac-100 border border-lilac-200 w-full ${
                      isFeatured ? "aspect-[16/10] sm:h-full sm:min-h-[340px]" : "aspect-[4/5]"
                    }`}
                  >
                    <img
                      src={photo.src}
                      alt=""
                      loading="lazy"
                      className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                    />

                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-lilac-950/85 via-lilac-950/20 to-transparent opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-5 text-pearl"
                    >
                      <span className="font-cinzel text-[11px] tracking-widest text-gold-200 uppercase font-semibold">
                        Plate {plateNumber} • Tap to Enlarge
                      </span>
                      <span className="font-serif text-xl sm:text-2xl font-bold text-pearl block">
                        {photo.title}
                      </span>
                      <span className="font-sans text-xs text-lilac-100 mt-0.5 line-clamp-2 block">
                        {photo.caption}
                      </span>
                    </div>

                    <div
                      aria-hidden="true"
                      className="absolute top-3.5 right-3.5 w-9 h-9 rounded-full bg-pearl/95 flex items-center justify-center text-lilac-950 opacity-0 group-hover:opacity-100 transition-opacity duration-300 shadow-md"
                    >
                      <ZoomIn className="w-4 h-4 text-gold-700" />
                    </div>
                  </div>

                  <div className="pt-2.5 px-1 flex items-center justify-between text-xs text-lilac-900">
                    <span className="font-cinzel tracking-wider text-[11px] font-bold text-gold-800">
                      PLATE {plateNumber}
                    </span>
                    <span className="font-serif italic text-xs text-slateMuted truncate max-w-[200px]">
                      {photo.title}
                    </span>
                    <span className="sr-only"> — View photo in lightbox</span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Accessible Lightbox Modal */}
      {selectedPhotoIndex !== null && activePhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Photo Lightbox: ${activePhoto.title}`}
          className="fixed inset-0 z-50 bg-lilac-950/92 backdrop-blur-xl flex items-center justify-center p-4"
          onClick={() => setSelectedPhotoIndex(null)}
        >
          <button
            ref={closeBtnRef}
            type="button"
            onClick={() => setSelectedPhotoIndex(null)}
            className="absolute top-5 right-5 w-11 h-11 rounded-full bg-white/20 hover:bg-white/35 text-pearl flex items-center justify-center transition z-20"
            aria-label="Close Lightbox"
          >
            <X className="w-6 h-6" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setSelectedPhotoIndex(
                selectedPhotoIndex > 0 ? selectedPhotoIndex - 1 : weddingData.gallery.length - 1
              );
            }}
            className="absolute left-3 sm:left-6 w-11 h-11 rounded-full bg-white/20 hover:bg-white/35 text-pearl flex items-center justify-center transition z-20"
            aria-label="Previous Photo"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setSelectedPhotoIndex(
                selectedPhotoIndex < weddingData.gallery.length - 1 ? selectedPhotoIndex + 1 : 0
              );
            }}
            className="absolute right-3 sm:right-6 w-11 h-11 rounded-full bg-white/20 hover:bg-white/35 text-pearl flex items-center justify-center transition z-20"
            aria-label="Next Photo"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          <div
            className="max-w-4xl w-full max-h-[88vh] flex flex-col items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={activePhoto.src}
              alt={activePhoto.title}
              className="max-w-full max-h-[70vh] rounded-2xl shadow-2xl border border-white/20 object-contain"
            />
            <div className="text-center text-pearl mt-4 px-5 py-3 rounded-2xl bg-lilac-950/90 backdrop-blur-md border border-gold-400/35 shadow-xl max-w-lg">
              <h3 className="font-serif text-xl sm:text-2xl font-bold tracking-wide text-pearl">
                {activePhoto.title}
              </h3>
              <p className="font-sans text-xs text-lilac-100 mt-1">
                {activePhoto.caption}
              </p>
              <p className="font-cinzel text-[11px] tracking-widest text-gold-300 mt-1.5 font-semibold">
                {selectedPhotoIndex + 1} OF {weddingData.gallery.length}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
