"use client";

import React, { useState } from "react";
import { ArrowUp, Share2, MapPin, CheckCircle2, MessageSquareHeart, Lock } from "lucide-react";
import Link from "next/link";
import ShareModal from "./ShareModal";

export default function Footer() {
  const [shareOpen, setShareOpen] = useState(false);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <footer className="bg-lilac-950/95 text-pearl pt-14 pb-12 px-4 relative z-10 overflow-hidden backdrop-blur-sm">
        <div className="max-w-5xl mx-auto text-center relative z-10">
          <div className="w-14 h-14 mx-auto mb-5 rounded-full bg-lilac-900 border border-gold-400/70 flex items-center justify-center font-serif text-xl font-bold text-gold-200 shadow-md">
            R&amp;R
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl font-bold tracking-wide mb-2 text-pearl">
            RICHY &amp; DR. ROSHINI
          </h2>

          <p className="font-cinzel text-xs tracking-[0.22em] text-gold-300 uppercase mb-4 font-semibold">
            28 JANUARY 2027 • TKV PALANI MAHAL • COIMBATORE
          </p>

          <p className="font-serif italic text-sm text-lilac-200 max-w-md mx-auto mb-8">
            &ldquo;Made with love, faith and blessings.&rdquo;
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 mb-10">
            <a
              href="#event-details"
              className="px-4 py-2 rounded-full bg-lilac-900 hover:bg-lilac-800 border border-lilac-700 text-xs font-cinzel tracking-wider text-lilac-100 transition"
            >
              Wedding Program
            </a>
            <a
              href="#venue"
              className="px-4 py-2 rounded-full bg-lilac-900 hover:bg-lilac-800 border border-lilac-700 text-xs font-cinzel tracking-wider text-lilac-100 transition flex items-center gap-1.5"
            >
              <MapPin className="w-3.5 h-3.5 text-gold-300" /> Venue Directions
            </a>
            <a
              href="#rsvp"
              className="px-4 py-2 rounded-full bg-lilac-900 hover:bg-lilac-800 border border-lilac-700 text-xs font-cinzel tracking-wider text-lilac-100 transition flex items-center gap-1.5"
            >
              <CheckCircle2 className="w-3.5 h-3.5 text-gold-300" /> Confirm RSVP
            </a>
            <a
              href="#blessings"
              className="px-4 py-2 rounded-full bg-lilac-900 hover:bg-lilac-800 border border-lilac-700 text-xs font-cinzel tracking-wider text-lilac-100 transition flex items-center gap-1.5"
            >
              <MessageSquareHeart className="w-3.5 h-3.5 text-gold-300" /> Wall of Blessings
            </a>
            <button
              type="button"
              onClick={() => setShareOpen(true)}
              className="px-4 py-2 rounded-full bg-lilac-800 hover:bg-lilac-700 border border-gold-400/60 text-xs font-cinzel tracking-wider text-gold-200 transition flex items-center gap-1.5 font-semibold"
            >
              <Share2 className="w-3.5 h-3.5" /> Share Invitation
            </button>
          </div>

          <div className="mb-8">
            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-2 text-xs text-lilac-200 hover:text-pearl transition uppercase tracking-widest font-cinzel py-1.5 px-3 rounded-lg"
            >
              <ArrowUp className="w-4 h-4 text-gold-300" /> Back to Top
            </button>
          </div>

          <div className="pt-6 border-t border-lilac-800 flex flex-col sm:flex-row items-center justify-between text-xs text-lilac-300 gap-3">
            <p>© 2027 Richy John Samuel &amp; Dr Roshini. All Rights Reserved.</p>
            <div className="flex items-center gap-4">
              <Link
                href="/stage-screen"
                className="hover:text-gold-200 transition underline underline-offset-4"
              >
                Stage Screen
              </Link>
              <Link
                href="/admin"
                className="hover:text-gold-200 transition flex items-center gap-1 font-medium"
                title="Moderation Portal"
              >
                <Lock className="w-3.5 h-3.5" /> Admin Portal
              </Link>
            </div>
          </div>
        </div>
      </footer>

      <ShareModal isOpen={shareOpen} onClose={() => setShareOpen(false)} />
    </>
  );
}
