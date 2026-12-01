"use client";

import React, { useState } from "react";
import { Share2, Copy, Check, MessageCircle, X, AlertCircle } from "lucide-react";
import { weddingData } from "@/config/weddingData";
import AccessibleModal from "./AccessibleModal";

interface ShareModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ShareModal({ isOpen, onClose }: ShareModalProps) {
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState(false);

  const currentUrl = typeof window !== "undefined" ? window.location.href : weddingData.seo.url;
  const shareText = `With praise and thanksgiving to God, you are cordially invited to celebrate the holy matrimony of Richy John Samuel & Roshini on Thursday, 28 January 2027 at TKV Palani Mahal, Coimbatore.\n\nView digital invitation: ${currentUrl}`;

  const handleCopyLink = async () => {
    setCopyError(false);
    try {
      if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
        await navigator.clipboard.writeText(currentUrl);
        setCopied(true);
        setTimeout(() => setCopied(false), 2500);
        return;
      }
    } catch {}

    try {
      const ta = document.createElement("textarea");
      ta.value = currentUrl;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand("copy");
      document.body.removeChild(ta);
      if (ok) {
        setCopied(true);
        setTimeout(() => setCopied(false), 2500);
        return;
      }
    } catch {}

    setCopyError(true);
    setTimeout(() => setCopyError(false), 3000);
  };

  const handleNativeShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: weddingData.seo.title,
          text: shareText,
          url: currentUrl,
        });
        onClose();
      } catch {}
    } else {
      await handleCopyLink();
    }
  };

  const handleWhatsAppShare = () => {
    const url = `https://api.whatsapp.com/send?text=${encodeURIComponent(shareText)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <AccessibleModal isOpen={isOpen} onClose={onClose} labelledBy="share-modal-title">
      <div className="bg-pearl max-w-md w-full rounded-3xl p-6 sm:p-8 border-2 border-gold-400 shadow-luxury relative">
        <button
          type="button"
          onClick={onClose}
          className="absolute top-3 right-3 p-2.5 min-w-[44px] min-h-[44px] flex items-center justify-center text-lilac-700 hover:text-lilac-950 hover:bg-lilac-100 rounded-full transition"
          aria-label="Close Share Modal"
        >
          <X className="w-5 h-5" aria-hidden="true" />
        </button>

        <div className="text-center mb-6">
          <div className="w-12 h-12 mx-auto mb-3 rounded-full bg-lilac-200 flex items-center justify-center text-lilac-900">
            <Share2 className="w-6 h-6 text-gold-700" aria-hidden="true" />
          </div>
          <h3 id="share-modal-title" className="font-serif text-2xl font-bold text-lilac-950">
            Share the Invitation
          </h3>
          <p className="text-xs text-slateMuted mt-1">
            Spread the joy of Richy &amp; Roshini&apos;s wedding with friends and family.
          </p>
        </div>

        <div className="space-y-3">
          <button
            type="button"
            onClick={handleWhatsAppShare}
            className="w-full py-3.5 min-h-[48px] px-4 bg-emerald-700 hover:bg-emerald-800 text-pearl font-serif text-sm tracking-wide rounded-2xl shadow-sm transition flex items-center justify-center gap-2.5 font-semibold"
          >
            <MessageCircle className="w-5 h-5" aria-hidden="true" /> Share on WhatsApp
          </button>

          <button
            type="button"
            onClick={handleNativeShare}
            className="w-full py-3.5 min-h-[48px] px-4 bg-lilac-900 hover:bg-lilac-950 text-pearl font-serif text-sm tracking-wide rounded-2xl shadow-sm transition flex items-center justify-center gap-2.5 font-semibold"
          >
            <Share2 className="w-4 h-4 text-gold-300" aria-hidden="true" /> Share via Other Apps
          </button>

          <button
            type="button"
            onClick={handleCopyLink}
            className="w-full py-3 min-h-[44px] px-4 bg-lilac-100 hover:bg-lilac-200 text-lilac-950 rounded-2xl text-xs font-semibold flex items-center justify-center gap-2 transition border border-lilac-300"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4 text-emerald-700" aria-hidden="true" /> Link Copied to Clipboard!
              </>
            ) : copyError ? (
              <>
                <AlertCircle className="w-4 h-4 text-amber-700" aria-hidden="true" /> Clipboard Unavailable
              </>
            ) : (
              <>
                <Copy className="w-4 h-4 text-lilac-800" aria-hidden="true" /> Copy Invitation Link
              </>
            )}
          </button>
        </div>
      </div>
    </AccessibleModal>
  );
}
