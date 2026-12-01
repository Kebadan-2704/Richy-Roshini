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
      `With praise and thanksgiving to God, Richy John Samuel and Roshini invite you to celebrate their holy matrimony and reception at TKV Palani Mahal, Coimbatore.\n\nInvitation: ${siteUrl}`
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
    <div className="max-w-lg mx-auto mt-6 px-4 py-3.5 sm:px-5 rounded-2xl bg-white/95 backdrop-blur-md border border-gold-300/80 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-3">
      <div className="flex items-center gap-2 text-xs font-cinzel tracking-[0.16em] text-gold-800 font-bold uppercase shrink-0">
        <Calendar className="w-4 h-4 text-gold-700" aria-hidden="true" />
        <span>Save the Date</span>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-2.5 w-full sm:w-auto">
        <a
          href={getGoogleCalendarUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="px-4 py-2.5 min-h-[44px] bg-lilac-50 hover:bg-lilac-100 text-lilac-950 border border-gold-400/80 rounded-xl text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition"
        >
          <Calendar className="w-3.5 h-3.5 text-gold-700" aria-hidden="true" />
          <span>Google Calendar</span>
        </a>

        <button
          type="button"
          onClick={handleDownloadIcs}
          className="px-4 py-2.5 min-h-[44px] bg-lilac-900 hover:bg-lilac-950 text-pearl rounded-xl text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition shadow-sm"
        >
          {downloaded ? (
            <>
              <Check className="w-3.5 h-3.5 text-emerald-300" aria-hidden="true" />
              <span>Saved!</span>
            </>
          ) : (
            <>
              <Download className="w-3.5 h-3.5 text-gold-300" aria-hidden="true" />
              <span>Apple / Outlook</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}
