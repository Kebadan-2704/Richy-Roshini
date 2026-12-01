"use client";

import React from "react";
import { PhoneCall, MessageCircle, MapPin, Car, Phone } from "lucide-react";
import { weddingData } from "@/config/weddingData";

export default function GuestConcierge() {
  const destinationAddress = encodeURIComponent(weddingData.event.venue.fullAddress);
  const { latitude, longitude } = weddingData.event.venue;
  const uberUrl = `https://m.uber.com/ul/?action=setPickup&pickup=my_location&dropoff[formatted_address]=${destinationAddress}&dropoff[latitude]=${latitude}&dropoff[longitude]=${longitude}`;

  return (
    <section
      id="guest-assistance"
      className="py-16 sm:py-20 px-4 sm:px-6 bg-pearl/65 relative overflow-hidden scroll-mt-24"
    >
      <div className="max-w-5xl mx-auto text-center mb-10">
        <span className="text-xs uppercase tracking-[0.25em] text-gold-700 block mb-2 font-bold">
          Global Fellowship &amp; Assistance
        </span>
        <h2 className="font-serif text-3xl sm:text-4xl font-bold text-lilac-950 mb-3">
          Guest Assistance
        </h2>
        <div
          aria-hidden="true"
          className="w-24 h-0.5 bg-gradient-to-r from-transparent via-gold-400 to-transparent mx-auto mb-3"
        />
        <p className="text-sm sm:text-base text-lilac-800 max-w-2xl mx-auto italic font-serif">
          Direct wedding coordinator assistance for traveling loved ones.
        </p>
      </div>

      <div className="max-w-5xl mx-auto space-y-8">
        <div className="bg-gradient-to-r from-lilac-950 via-lilac-900 to-lilac-950 rounded-3xl p-6 sm:p-9 text-pearl shadow-xl border border-gold-400/40">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="max-w-xl">
              <span className="text-xs uppercase tracking-widest text-gold-300 font-bold block mb-1.5">
                Direct Family &amp; Wedding Desk
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-pearl mb-2">
                Questions About Travel or Accommodation?
              </h3>
              <p className="text-xs sm:text-sm text-lilac-100 leading-relaxed flex items-start gap-2">
                <MapPin className="w-4 h-4 text-gold-300 shrink-0 mt-0.5" aria-hidden="true" />
                <span>{weddingData.event.venue.fullAddress}</span>
              </p>
            </div>

            <div className="flex flex-wrap sm:flex-nowrap gap-3 w-full md:w-auto">
              <a
                href={`tel:${weddingData.rsvp.whatsappNumber}`}
                className="flex-1 sm:flex-initial px-5 py-3 min-h-[44px] rounded-xl bg-white/15 hover:bg-white/25 border border-white/25 text-pearl text-xs font-semibold flex items-center justify-center gap-2 transition whitespace-nowrap"
              >
                <PhoneCall className="w-4 h-4 text-gold-300" aria-hidden="true" />
                <span>Call {weddingData.rsvp.displayNumber}</span>
              </a>

              <a
                href="https://wa.me/919791737727"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 sm:flex-initial px-5 py-3 min-h-[44px] rounded-xl bg-gradient-to-r from-gold-300 to-gold-400 text-lilac-950 text-xs font-bold flex items-center justify-center gap-2 hover:opacity-95 transition whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>WhatsApp Desk</span>
              </a>
            </div>
          </div>
        </div>

        {/* Local Taxi & Cab Booking */}
        <div className="royal-parchment-card p-7 sm:p-8 text-center">
          <h3 className="font-serif font-bold text-2xl text-lilac-950 mb-2">
            Local Taxi &amp; Cab Booking
          </h3>
          <p className="text-xs sm:text-sm text-lilac-800 mb-6 max-w-lg mx-auto">
            Launch Uber with TKV Palani Mahal coordinates prefilled, open Ola Cabs, or call Coimbatore&apos;s trusted Red Taxi service directly.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              href={uberUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-3 min-h-[44px] bg-neutral-900 hover:bg-black text-white rounded-xl text-xs font-semibold flex items-center justify-center gap-2 transition"
            >
              <Car className="w-4 h-4" aria-hidden="true" /> Book Uber to Venue
            </a>

            <a
              href="https://www.olacabs.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-3 min-h-[44px] bg-amber-400 hover:bg-amber-500 text-neutral-950 rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition"
            >
              <Car className="w-4 h-4" aria-hidden="true" /> Open Ola Cabs
            </a>

            <a
              href="tel:+914224567890"
              className="px-5 py-3 min-h-[44px] bg-rose-700 hover:bg-rose-800 text-white rounded-xl text-xs font-semibold flex items-center justify-center gap-2 transition"
            >
              <Phone className="w-4 h-4" aria-hidden="true" /> Call Red Taxi (+91 422 4567890)
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
