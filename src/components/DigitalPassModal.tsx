"use client";

import React from "react";
import { Download, X, MapPin, Calendar } from "lucide-react";
import AccessibleModal from "./AccessibleModal";

interface DigitalPassModalProps {
  isOpen: boolean;
  onClose: () => void;
  guestName: string;
  guestsCount: number;
}

export default function DigitalPassModal({
  isOpen,
  onClose,
  guestName,
  guestsCount,
}: DigitalPassModalProps) {
  return (
    <AccessibleModal isOpen={isOpen} onClose={onClose} labelledBy="digital-pass-title">
      <div className="bg-pearl max-w-sm w-full rounded-3xl overflow-hidden shadow-luxury border-2 border-gold-400 relative">
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-lilac-100 hover:bg-lilac-200 text-lilac-900 flex items-center justify-center transition"
          aria-label="Close celebration pass"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="p-6 text-center bg-pearl relative">
          <div className="w-12 h-12 mx-auto mb-2 rounded-full bg-lilac-200 border border-gold-400 flex items-center justify-center font-serif font-bold text-lilac-950 text-base shadow-sm">
            R&amp;R
          </div>

          <p className="font-cinzel text-[11px] tracking-widest text-gold-800 uppercase font-bold">
            Official Celebration Pass
          </p>

          <h3 id="digital-pass-title" className="font-serif text-xl font-bold text-lilac-950 my-1">
            Richy &amp; Dr. Roshini
          </h3>

          <div className="my-4 py-3 border-y border-lilac-200 bg-lilac-50 rounded-xl px-3">
            <p className="font-cinzel text-[10px] tracking-wider text-slateMuted uppercase font-semibold">
              Esteemed Guest
            </p>
            <p className="font-serif text-lg font-bold text-lilac-950">
              {guestName || "Cherished Guest"}
            </p>
            <p className="text-xs text-emerald-700 font-semibold mt-0.5">
              Confirmed for {guestsCount} Guest(s)
            </p>
          </div>

          <div className="space-y-1.5 text-xs text-lilac-900 mb-4 text-left">
            <div className="flex items-center gap-2">
              <Calendar className="w-3.5 h-3.5 text-gold-700 shrink-0" />
              <span>Thursday, 28 Jan 2027 • 5:00 PM Onwards</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="w-3.5 h-3.5 text-gold-700 shrink-0" />
              <span className="truncate">TKV Palani Mahal, Mettupalayam</span>
            </div>
          </div>

          <div className="w-28 h-28 mx-auto p-2 bg-white rounded-xl border border-lilac-300 flex items-center justify-center shadow-sm">
            <img
              src={`https://api.qrserver.com/v1/create-qr-code/?size=100x100&data=${encodeURIComponent(
                `Richy & Roshini Wedding Pass: ${guestName} (${guestsCount} guests)`
              )}`}
              alt="Digital Wedding Pass QR Code"
              className="w-full h-full"
            />
          </div>
          <p className="text-[11px] text-slateMuted mt-1.5">
            Screenshot or save this pass for easy venue welcome
          </p>
        </div>

        <div className="p-3 bg-lilac-100 border-t border-lilac-200 text-center">
          <button
            type="button"
            onClick={() => window.print()}
            className="w-full py-2.5 bg-lilac-900 hover:bg-lilac-950 text-pearl rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition"
          >
            <Download className="w-3.5 h-3.5 text-gold-300" /> Save / Print Pass
          </button>
        </div>
      </div>
    </AccessibleModal>
  );
}
