"use client";

import React, { useState } from "react";
import { Share2, Copy, Check, MessageCircle, X } from "lucide-react";
import { weddingData } from "@/config/weddingData";
import AccessibleModal from "./AccessibleModal";

interface ShareModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ShareModal({ isOpen, onClose }: ShareModalProps) {
  const [copied, setCopied] = useState(false);

  const currentUrl = typeof window !== "undefined" ? window.location.href : weddingData.seo.url;
  const shareText = `With praise and thanksgiving to God, you are cordially invited to celebrate the holy matrimony of Richy John Samuel & Dr Roshini on Thursday, 28 January 2027 at TKV Palani Mahal, Coimbatore.\n\nView digital invitation: ${currentUrl}`;

  const handleCopyLink = () => {
    navigator.clipboard.writeText(currentUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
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
      handleCopyLink();
    }
  };

  const handleWhatsAppShare = () => {
    const url = `https://api.whatsapp.com/send?text=${encodeURIComponent(shareText)}`;
    window.open(url, "_blank");
  };

  return (
    <AccessibleModal isOpen={isOpen} onClose={onClose} labelledBy="share-modal-title">
      <div className="bg-pearl max-w-md w-full rounded-3xl p-6 sm:p-8 border-2 border-gold-400 shadow-luxury relative">
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-lilac-700 hover:text-lilac-950 hover:bg-lilac-100 rounded-full transition"
          aria-label="Close Share Modal"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="text-center mb-6">
          <div className="w-12 h-12 mx-auto mb-3 rounded-full bg-lilac-200 flex items-center justify-center text-lilac-900">
            <Share2 className="w-6 h-6 text-gold-700" />
          </div>
          <h3 id="share-modal-title" className="font-serif text-2xl font-bold text-lilac-950">
            Share the Invitation
          </h3>
          <p className="text-xs text-slateMuted mt-1">
            Spread the joy of Richy &amp; Dr. Roshini&apos;s wedding with friends and family.
          </p>
        </div>

        <div className="space-y-3">
          <button
            type="button"
            onClick={handleWhatsAppShare}
            className="w-full py-3.5 px-4 bg-emerald-700 hover:bg-emerald-800 text-pearl font-serif text-sm tracking-wide rounded-2xl shadow-sm transition flex items-center justify-center gap-2.5 font-semibold"
          >
            <MessageCircle className="w-5 h-5" /> Share on WhatsApp
          </button>

          <button
            type="button"
            onClick={handleNativeShare}
            className="w-full py-3.5 px-4 bg-lilac-900 hover:bg-lilac-950 text-pearl font-serif text-sm tracking-wide rounded-2xl shadow-sm transition flex items-center justify-center gap-2.5 font-semibold"
          >
            <Share2 className="w-4 h-4 text-gold-300" /> Share via Other Apps
          </button>

          <button
            type="button"
            onClick={handleCopyLink}
            className="w-full py-3 px-4 bg-lilac-100 hover:bg-lilac-200 text-lilac-950 rounded-2xl text-xs font-semibold flex items-center justify-center gap-2 transition border border-lilac-300"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4 text-emerald-700" /> Link Copied to Clipboard!
              </>
            ) : (
              <>
                <Copy className="w-4 h-4 text-lilac-800" /> Copy Invitation Link
              </>
            )}
          </button>
        </div>
      </div>
    </AccessibleModal>
  );
}
