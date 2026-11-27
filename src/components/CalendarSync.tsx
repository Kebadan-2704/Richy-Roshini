"use client";

import React, { useState } from "react";
import { Calendar, Download, Check } from "lucide-react";
import { weddingData } from "@/config/weddingData";

export default function CalendarSync() {
  const [downloaded, setDownloaded] = useState(false);

  const getGoogleCalendarUrl = () => {
    const startTime = "20270128T113000Z";
    const endTime = "20270128T163000Z";
    const siteUrl = typeof window !== "undefined" ? window.location.origin : weddingData.seo.url;
    const title = encodeURIComponent(
      `Wedding: ${weddingData.couple.groom.fullName} & ${weddingData.couple.bride.fullName}`
    );
    const details = encodeURIComponent(
      `With praise and thanksgiving to God, Richy John Samuel and Dr Roshini invite you to celebrate their holy matrimony and reception at TKV Palani Mahal, Coimbatore.\n\nInvitation: ${siteUrl}`
    );
    const location = encodeURIComponent(weddingData.event.venue.fullAddress);

    return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&dates=${startTime}/${endTime}&details=${details}&location=${location}`;
  };

  const handleDownloadIcs = () => {
    setDownloaded(true);
    window.location.href = "/api/calendar";
    setTimeout(() => setDownloaded(false), 3000);
  };

  return (
    <div className="royal-parchment-card p-6 max-w-xl mx-auto mt-8 text-center">
      <div className="flex items-center justify-center gap-2 mb-2 text-xs font-cinzel tracking-widest text-gold-700 font-bold uppercase">
        <Calendar className="w-4 h-4 text-gold-700" />
        Sync With Your Personal Calendar
      </div>
      <p className="text-xs text-lilac-900 mb-5 font-sans">
        Save the holy solemnization and reception directly into your Google, Apple, or Outlook calendar.
      </p>

      <div className="flex flex-wrap items-center justify-center gap-3">
        <a
          href={getGoogleCalendarUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="px-5 py-2.5 bg-white hover:bg-lilac-50 text-lilac-950 border border-gold-400 rounded-xl text-xs font-semibold flex items-center gap-2 transition shadow-sm"
        >
          <Calendar className="w-3.5 h-3.5 text-gold-700" />
          Google Calendar
        </a>

        <button
          type="button"
          onClick={handleDownloadIcs}
          className="px-5 py-2.5 bg-lilac-900 hover:bg-lilac-950 text-pearl rounded-xl text-xs font-semibold flex items-center gap-2 transition shadow-md"
        >
          {downloaded ? (
            <>
              <Check className="w-3.5 h-3.5 text-emerald-300" /> Calendar File Saved!
            </>
          ) : (
            <>
              <Download className="w-3.5 h-3.5 text-gold-300" /> Apple &amp; Outlook (.ics)
            </>
          )}
        </button>
      </div>
    </div>
  );
}
