"use client";

import React from "react";
import { Clock, PhoneCall, MessageCircle, MapPin } from "lucide-react";
import { weddingData } from "@/config/weddingData";

export default function GuestConcierge() {
  return (
    <section className="py-16 sm:py-20 px-4 sm:px-6 bg-pearl/65 relative overflow-hidden">
      <div className="max-w-5xl mx-auto text-center mb-12">
        <span className="text-xs uppercase tracking-[0.25em] text-gold-700 block mb-2 font-bold">
          Global Fellowship &amp; Assistance
        </span>
        <h2 className="font-serif text-3xl sm:text-4xl font-bold text-lilac-950 mb-3">
          Ceremony Timings &amp; Guest Assistance
        </h2>
        <div className="w-24 h-0.5 bg-gradient-to-r from-transparent via-gold-400 to-transparent mx-auto mb-3" />
        <p className="text-sm sm:text-base text-lilac-800 max-w-2xl mx-auto italic font-serif">
          Convenient timezone reference and direct wedding coordinator contact for traveling loved ones.
        </p>
      </div>

      <div className="max-w-5xl mx-auto space-y-8">
        {/* 1. Global Time Zone Sync Bar */}
        <div className="bg-white/95 backdrop-blur-md rounded-2xl p-6 sm:p-7 border border-lilac-200 shadow-md">
          <div className="flex items-center space-x-3 mb-5">
            <div className="w-10 h-10 rounded-full bg-gold-100 text-gold-800 flex items-center justify-center shrink-0">
              <Clock className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-serif text-lg sm:text-xl font-bold text-lilac-950">
                Global Ceremony Time Reference
              </h3>
              <p className="text-xs text-slateMuted">
                Thursday, 28 January 2027 • 5:00 PM Onwards IST
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
            {weddingData.globalTimezones.map((tz) => (
              <div
                key={tz.city}
                className="p-3.5 rounded-xl bg-lilac-50 border border-lilac-200 text-center"
              >
                <span className="inline-block px-2 py-0.5 rounded-md bg-lilac-900 text-gold-200 font-cinzel text-[10px] font-bold tracking-widest mb-1.5">
                  {tz.code}
                </span>
                <span className="text-xs font-bold text-lilac-950 block truncate">{tz.city}</span>
                <span className="font-serif text-base font-bold text-lilac-900 block mt-0.5">
                  {tz.time}
                </span>
                <span className="text-[11px] text-slateMuted font-medium block">{tz.offset}</span>
              </div>
            ))}
          </div>
        </div>

        {/* 2. Honest Wedding Coordinator & Quick Assistance Banner */}
        <div className="bg-gradient-to-r from-lilac-950 via-lilac-900 to-lilac-950 rounded-3xl p-6 sm:p-9 text-pearl shadow-xl border border-gold-400/40">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="max-w-xl">
              <span className="text-xs uppercase tracking-widest text-gold-300 font-bold block mb-1.5">
                Direct Family &amp; RSVP Assistance
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-pearl mb-2">
                Questions About Travel or Attendance?
              </h3>
              <p className="text-xs sm:text-sm text-lilac-100 leading-relaxed flex items-start gap-2">
                <MapPin className="w-4 h-4 text-gold-300 shrink-0 mt-0.5" />
                <span>{weddingData.event.venue.fullAddress}</span>
              </p>
            </div>

            <div className="flex flex-wrap sm:flex-nowrap gap-3 w-full md:w-auto">
              <a
                href={`tel:${weddingData.rsvp.whatsappNumber}`}
                className="flex-1 sm:flex-initial px-5 py-3 rounded-xl bg-white/15 hover:bg-white/25 border border-white/25 text-pearl text-xs font-semibold flex items-center justify-center gap-2 transition whitespace-nowrap"
              >
                <PhoneCall className="w-4 h-4 text-gold-300" />
                <span>Call {weddingData.rsvp.displayNumber}</span>
              </a>

              <a
                href="https://wa.me/919791737727"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 sm:flex-initial px-5 py-3 rounded-xl bg-gradient-to-r from-gold-300 to-gold-400 text-lilac-950 text-xs font-bold flex items-center justify-center gap-2 hover:opacity-95 transition whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp Desk</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
