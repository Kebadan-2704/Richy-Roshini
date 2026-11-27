"use client";

import React from "react";
import { Plane, Train, Car, CloudSun, Phone } from "lucide-react";
import { weddingData } from "@/config/weddingData";

export default function TravelGuide() {
  const destinationAddress = encodeURIComponent(weddingData.event.venue.fullAddress);

  const getUberUrl = () =>
    `https://m.uber.com/ul/?action=setPickup&pickup=my_location&dropoff[formatted_address]=${destinationAddress}`;

  return (
    <section className="py-16 sm:py-20 px-4 bg-pearl/65 relative overflow-hidden royal-bg border-t border-gold-200/60">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-lilac-100 border border-gold-300 text-lilac-950 text-xs font-cinzel tracking-widest uppercase mb-3 shadow-sm font-semibold">
            <Plane className="w-3.5 h-3.5 text-gold-700" />
            Travel &amp; Hospitality
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-lilac-950">
            Guest Travel Concierge
          </h2>
          <p className="font-serif italic text-base text-lilac-800 max-w-xl mx-auto mt-2">
            Welcoming family &amp; friends arriving from Coonoor, Coimbatore, Chennai, Bangalore, and overseas.
          </p>
        </div>

        {/* Transit Grid (proper h3 under h2) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-7 mb-10">
          <div className="royal-parchment-card p-6 sm:p-7 text-center">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-gold-500 to-gold-300 border border-gold-400 mx-auto mb-4 flex items-center justify-center text-white shadow-md">
              <Plane className="w-6 h-6" />
            </div>
            <h3 className="font-serif font-bold text-lg text-lilac-950 mb-1">
              Coimbatore Airport (CJB)
            </h3>
            <p className="font-cinzel text-xs text-gold-800 font-bold tracking-widest uppercase mb-2.5">
              {weddingData.event.venue.transit.airport.distance}
            </p>
            <p className="text-xs text-lilac-900 font-medium leading-relaxed">
              Accessible via Annur / NH544 connecting cleanly to Mettupalayam – Annur Road.
            </p>
          </div>

          <div className="royal-parchment-card p-6 sm:p-7 text-center">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-gold-500 to-gold-300 border border-gold-400 mx-auto mb-4 flex items-center justify-center text-white shadow-md">
              <Train className="w-6 h-6" />
            </div>
            <h3 className="font-serif font-bold text-lg text-lilac-950 mb-1">
              Coimbatore Junction (CBE)
            </h3>
            <p className="font-cinzel text-xs text-gold-800 font-bold tracking-widest uppercase mb-2.5">
              {weddingData.event.venue.transit.railwayJunction.distance}
            </p>
            <p className="text-xs text-lilac-900 font-medium leading-relaxed">
              Major rail hub serving express trains from Chennai, Bangalore &amp; across South India.
            </p>
          </div>

          <div className="royal-parchment-card p-6 sm:p-7 text-center">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-gold-500 to-gold-300 border border-gold-400 mx-auto mb-4 flex items-center justify-center text-white shadow-md">
              <Car className="w-6 h-6" />
            </div>
            <h3 className="font-serif font-bold text-lg text-lilac-950 mb-1">
              Mettupalayam Station (MTP)
            </h3>
            <p className="font-cinzel text-xs text-gold-800 font-bold tracking-widest uppercase mb-2.5">
              {weddingData.event.venue.transit.mettupalayamStation.distance}
            </p>
            <p className="text-xs text-lilac-900 font-medium leading-relaxed">
              Nearest railway station at the Nilgiri foothills near TKV Palani Mahal.
            </p>
          </div>
        </div>

        {/* Cab Launchers (honest links + real tel: dial for Red Taxi) */}
        <div className="royal-parchment-card p-7 sm:p-8 text-center mb-8">
          <h3 className="font-serif font-bold text-2xl text-lilac-950 mb-2">
            Local Taxi &amp; Cab Booking
          </h3>
          <p className="text-xs sm:text-sm text-lilac-800 mb-6 max-w-lg mx-auto">
            Launch Uber with TKV Palani Mahal prefilled, open Ola Cabs, or call Coimbatore&apos;s trusted Red Taxi service directly.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              href={getUberUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 bg-neutral-900 hover:bg-black text-white rounded-xl text-xs font-semibold flex items-center gap-2 transition"
            >
              <Car className="w-4 h-4" /> Book Uber to Venue
            </a>

            <a
              href="https://www.olacabs.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 bg-amber-400 hover:bg-amber-500 text-neutral-950 rounded-xl text-xs font-bold flex items-center gap-2 transition"
            >
              <Car className="w-4 h-4" /> Open Ola Cabs
            </a>

            <a
              href="tel:04224567890"
              className="px-5 py-2.5 bg-rose-700 hover:bg-rose-800 text-white rounded-xl text-xs font-semibold flex items-center gap-2 transition"
            >
              <Phone className="w-4 h-4" /> Call Red Taxi (0422 4567890)
            </a>
          </div>
        </div>

        <div className="flex items-center justify-center gap-3 p-4 bg-lilac-100/80 rounded-2xl border border-lilac-200 text-center text-xs text-lilac-900 font-sans">
          <CloudSun className="w-4 h-4 text-gold-700 shrink-0" />
          <span>
            <strong>January Weather:</strong> Evenings in Coimbatore &amp; Mettupalayam are gently mild and breezy in late January.
          </span>
        </div>
      </div>
    </section>
  );
}
