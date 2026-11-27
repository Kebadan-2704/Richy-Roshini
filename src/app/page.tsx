"use client";

import React, { useState, useEffect, useCallback } from "react";
import EnvelopeOpening from "@/components/EnvelopeOpening";
import FloatingPetals from "@/components/FloatingPetals";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import Countdown from "@/components/Countdown";
import CalendarSync from "@/components/CalendarSync";
import PrayerCounter from "@/components/PrayerCounter";
import LoveStory from "@/components/LoveStory";
import StoryMapAndInfographic from "@/components/StoryMapAndInfographic";
import PhotoGallery from "@/components/PhotoGallery";
import EventTimeline from "@/components/EventTimeline";
import VenueSection from "@/components/VenueSection";
import TravelGuide from "@/components/TravelGuide";
import GuestConcierge from "@/components/GuestConcierge";
import DressCodeGuide from "@/components/DressCodeGuide";
import InteractiveCelebrations from "@/components/InteractiveCelebrations";
import KeepsakesAndMedia from "@/components/KeepsakesAndMedia";
import InteractivePollsAndTrivia from "@/components/InteractivePollsAndTrivia";
import RSVPForm from "@/components/RSVPForm";
import VirtualToast from "@/components/VirtualToast";
import WallOfBlessings from "@/components/WallOfBlessings";
import FamilySection from "@/components/FamilySection";
import Footer from "@/components/Footer";

export default function WeddingPage() {
  const [invitationOpened, setInvitationOpened] = useState(false);

  useEffect(() => {
    const isOpened = sessionStorage.getItem("invitation_opened");
    const params = new URLSearchParams(window.location.search);
    if (isOpened === "true" || window.location.hash || params.get("open") === "true") {
      setInvitationOpened(true);
    }
  }, []);

  const handleOpenInvitation = useCallback(() => {
    setInvitationOpened(true);
    sessionStorage.setItem("invitation_opened", "true");
    if (!window.location.hash) {
      window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    }
  }, []);

  const handleScrollToRSVP = useCallback(() => {
    const rsvpElement = document.getElementById("rsvp");
    if (rsvpElement) {
      rsvpElement.scrollIntoView({ behavior: "smooth" });
    }
  }, []);

  return (
    <div className="relative min-h-screen bg-pearl text-lilac-900 overflow-x-hidden selection:bg-lilac-300 selection:text-lilac-900">
      {/* 1. Cinematic Opening Envelope Screen (locks background until opened) */}
      <EnvelopeOpening isOpen={invitationOpened} onOpen={handleOpenInvitation} />

      {/* 2. Main Website Experience (mounted cleanly once opened with site-wide living floral canvas) */}
      {invitationOpened && (
        <div className="transition-opacity duration-700 relative">
          {/* Site-Wide Fixed White Roses Video Background & Soft Semi-Opaque Pastel Veil */}
          <div className="fixed inset-0 z-0 pointer-events-none select-none overflow-hidden">
            <video
              autoPlay
              loop
              muted
              playsInline
              preload="metadata"
              aria-hidden="true"
              className="w-full h-full object-cover opacity-35 scale-105"
            >
              <source src="/videos/flower-bg.mp4" type="video/mp4" />
            </video>
            <div className="absolute inset-0 bg-gradient-to-b from-pearl/85 via-lilac-50/82 to-pearl/88 backdrop-blur-[1px]" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_30%,rgba(255,252,254,0.75)_100%)]" />
          </div>

          <FloatingPetals />
          <Navbar onOpenRSVP={handleScrollToRSVP} />

          <main id="main-content" className="relative z-10">
            <HeroSection />

            <section id="countdown" className="py-14 px-4 bg-pearl/65 relative overflow-hidden border-y border-lilac-200/70 scroll-mt-24">
              <Countdown />
              <CalendarSync />
            </section>

            <div id="prayers" className="scroll-mt-24">
              <PrayerCounter />
            </div>

            <LoveStory />

            <StoryMapAndInfographic />

            <PhotoGallery />

            <EventTimeline />

            <VenueSection />

            <div id="travel" className="scroll-mt-24">
              <TravelGuide />
            </div>

            <GuestConcierge />

            <div id="dress-code" className="scroll-mt-24">
              <DressCodeGuide />
            </div>

            <InteractiveCelebrations />

            <KeepsakesAndMedia />

            <InteractivePollsAndTrivia />

            <RSVPForm />

            <VirtualToast />

            <WallOfBlessings />

            <FamilySection />
          </main>

          <Footer />
        </div>
      )}
    </div>
  );
}
