"use client";

import React, { useState, useEffect } from "react";
import { Menu, X, CheckCircle2 } from "lucide-react";

interface NavbarProps {
  onOpenRSVP: () => void;
}

export default function Navbar({ onOpenRSVP }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");

  const navLinks = [
    { name: "Home", href: "#hero" },
    { name: "Our Story", href: "#story" },
    { name: "Gallery", href: "#gallery" },
    { name: "Program & Venue", href: "#event-details" },
    { name: "Travel & Attire", href: "#travel" },
    { name: "Blessings", href: "#blessings" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);

      const trackedSections = [
        { id: "hero", target: "hero" },
        { id: "story", target: "story" },
        { id: "gallery", target: "gallery" },
        { id: "event-details", target: "event-details" },
        { id: "venue", target: "event-details" },
        { id: "travel", target: "travel" },
        { id: "dress-code", target: "travel" },
        { id: "rsvp", target: "blessings" },
        { id: "blessings", target: "blessings" },
      ];
      const scrollPos = window.scrollY + 180;

      for (const sec of trackedSections) {
        const el = document.getElementById(sec.id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(sec.target);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileMenuOpen(false);
    };
    window.addEventListener("keydown", handleEsc);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleEsc);
    };
  }, [mobileMenuOpen]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          scrolled ? "glass-floating py-2.5 shadow-sm" : "bg-pearl/80 backdrop-blur-md py-3.5 border-b border-lilac-200/40"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between gap-4">
          {/* Logo / Couple Portrait Medallion — visible text matches accessible name */}
          <a
            href="#hero"
            className="flex items-center gap-2.5 group rounded-xl py-0.5 pr-1"
          >
            <img
              src="/icon-couple.png"
              alt=""
              className="w-10 h-10 rounded-full object-cover shadow-sm group-hover:scale-105 transition-transform shrink-0"
            />
            <div className="text-left shrink-0">
              <span className="font-serif font-bold text-sm tracking-wide text-lilac-950 block leading-tight whitespace-nowrap">
                Richy &amp; Dr Roshini
              </span>
              <span className="font-cinzel text-[10px] tracking-widest text-gold-700 font-semibold block whitespace-nowrap">
                28 JAN 2027
              </span>
            </div>
          </a>

          {/* Desktop Navigation — clean 7 items (no duplicate RSVP) */}
          <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-4 xl:gap-6">
            {navLinks.map((link) => {
              const targetId = link.href.substring(1);
              const isActive = activeSection === targetId;
              return (
                <a
                  key={link.name}
                  href={link.href}
                  className={`text-xs uppercase tracking-wider font-medium transition-colors whitespace-nowrap py-1 ${
                    isActive
                      ? "text-lilac-950 font-bold border-b-2 border-gold-500"
                      : "text-slateMuted hover:text-lilac-950"
                  }`}
                >
                  {link.name}
                </a>
              );
            })}
          </nav>

          {/* Right Action Buttons */}
          <div className="flex items-center gap-2.5">
            <a
              href="#rsvp"
              onClick={onOpenRSVP}
              className="px-4 py-2 bg-lilac-900 hover:bg-lilac-950 text-pearl font-serif text-xs tracking-wider uppercase rounded-full shadow-md transition flex items-center gap-1.5 font-semibold"
            >
              <CheckCircle2 className="w-3.5 h-3.5 text-gold-300" /> RSVP
            </a>

            {/* Mobile Hamburger Button */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2.5 text-lilac-900 hover:bg-lilac-200/60 rounded-xl transition"
              aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Menu (z-50 sits cleanly above fixed bottom widgets) */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden bg-pearl/98 backdrop-blur-xl flex flex-col pt-6 px-6 pb-8 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation menu"
        >
          <div className="flex items-center justify-between mb-4">
            <span className="font-cinzel text-xs tracking-widest text-gold-700 font-bold uppercase">
              Menu
            </span>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              className="p-2.5 rounded-xl bg-lilac-100 text-lilac-900 hover:bg-lilac-200 transition"
              aria-label="Close navigation menu"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="text-center mb-5">
            <div className="w-12 h-12 mx-auto mb-2 rounded-full bg-lilac-200 border border-gold-400 flex items-center justify-center font-serif text-xl font-bold text-lilac-900">
              R&amp;R
            </div>
            <p className="font-serif text-lg font-bold text-lilac-950">
              Richy John Samuel &amp; Dr. Roshini
            </p>
            <p className="font-cinzel text-[11px] tracking-widest text-gold-700 font-semibold mt-0.5">
              THURSDAY, 28 JANUARY 2027
            </p>
          </div>

          <nav aria-label="Mobile navigation" className="flex flex-col gap-1.5 my-auto py-2">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`py-2.5 px-4 rounded-xl text-center text-sm font-serif tracking-wide transition ${
                  activeSection === link.href.substring(1)
                    ? "bg-lilac-200 text-lilac-950 font-bold"
                    : "text-lilac-900 hover:bg-lilac-100"
                }`}
              >
                {link.name}
              </a>
            ))}
          </nav>

          <div className="pt-4 pb-4 border-t border-lilac-200 flex flex-col gap-2">
            <a
              href="#rsvp"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenRSVP();
              }}
              className="w-full py-3.5 bg-lilac-900 hover:bg-lilac-950 text-pearl text-center font-serif font-semibold rounded-xl text-sm shadow-md"
            >
              Confirm RSVP Attendance
            </a>
          </div>
        </div>
      )}
    </>
  );
}
