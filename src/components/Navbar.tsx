"use client";

import React, { useState, useEffect } from "react";
import { Menu, X, MessageSquareHeart } from "lucide-react";

interface NavbarProps {
  onOpenBlessings: () => void;
}

export default function Navbar({ onOpenBlessings }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");

  // Matches vertical page flow without duplicating the right-side Blessings CTA pill
  const navLinks = [
    { name: "Home", href: "#hero" },
    { name: "Our Story", href: "#story" },
    { name: "Program & Venue", href: "#event-details" },
    { name: "Attire", href: "#dress-code" },
    { name: "Gallery", href: "#gallery" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);

      const trackedSections = [
        { id: "hero", target: "hero" },
        { id: "story", target: "story" },
        { id: "event-details", target: "event-details" },
        { id: "venue", target: "event-details" },
        { id: "dress-code", target: "dress-code" },
        { id: "blessings", target: "blessings" },
        { id: "gallery", target: "gallery" },
      ];
      const scrollPos = window.scrollY + 180;

      const sorted = trackedSections
        .map((sec) => {
          const el = document.getElementById(sec.id);
          return el ? { ...sec, top: el.offsetTop, height: el.offsetHeight } : null;
        })
        .filter((item): item is { id: string; target: string; top: number; height: number } =>
          Boolean(item)
        )
        .sort((a, b) => a.top - b.top);

      for (const sec of sorted) {
        if (scrollPos >= sec.top && scrollPos < sec.top + sec.height) {
          setActiveSection(sec.target);
          break;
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
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:px-4 focus:py-2.5 focus:rounded-xl focus:bg-lilac-950 focus:text-pearl focus:text-xs focus:font-semibold focus:shadow-lg"
      >
        Skip to main content
      </a>

      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          scrolled
            ? "glass-floating py-2.5 shadow-sm"
            : "bg-pearl/90 backdrop-blur-md py-3 border-b border-lilac-200/50"
        }`}
      >
        <div className="max-w-7xl mx-auto px-3 sm:px-6 flex items-center justify-between gap-2 sm:gap-4 min-w-0">
          {/* Couple Brand Medallion */}
          <a
            href="#hero"
            className="flex items-center gap-2 sm:gap-2.5 group rounded-xl py-0.5 pr-1 min-w-0 min-h-[44px]"
          >
            <img
              src="/icon-couple-sm.webp"
              alt="Richy and Roshini portrait"
              width={40}
              height={40}
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-full object-cover shadow-sm group-hover:scale-105 transition-transform shrink-0"
            />
            <div className="text-left min-w-0">
              <span className="font-serif font-bold text-sm tracking-wide text-lilac-950 block leading-tight truncate">
                Richy &amp; Roshini
              </span>
              <span className="font-cinzel text-xs tracking-wider text-gold-700 font-semibold block whitespace-nowrap">
                28 JAN 2027
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-5 xl:gap-7">
            {navLinks.map((link) => {
              const targetId = link.href.substring(1);
              const isActive = activeSection === targetId;
              return (
                <a
                  key={link.name}
                  href={link.href}
                  className={`text-xs uppercase tracking-wider font-medium transition-colors whitespace-nowrap py-2 ${
                    isActive
                      ? "text-lilac-950 font-bold border-b-2 border-gold-600"
                      : "text-slateMuted hover:text-lilac-950"
                  }`}
                >
                  {link.name}
                </a>
              );
            })}
          </nav>

          {/* Right Action Controls (keeps hamburger safely inside 320px viewports) */}
          <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
            <a
              href="#blessings"
              onClick={onOpenBlessings}
              className="hidden min-[380px]:inline-flex px-3.5 sm:px-4 py-2 min-h-[40px] sm:min-h-[44px] bg-lilac-900 hover:bg-lilac-950 text-pearl font-serif text-xs tracking-wider uppercase rounded-full shadow-md transition items-center gap-1.5 font-semibold whitespace-nowrap"
            >
              <MessageSquareHeart className="w-3.5 h-3.5 text-gold-300" aria-hidden="true" />
              <span>Blessings</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2.5 min-w-[44px] min-h-[44px] flex items-center justify-center text-lilac-900 hover:bg-lilac-200/60 rounded-xl transition shrink-0"
              aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6" aria-hidden="true" />
              ) : (
                <Menu className="w-6 h-6" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Opaque Mobile Drawer Menu (zero background element bleed-through) */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden bg-[#FFFCFE] flex flex-col pt-6 px-6 pb-8 overflow-y-auto"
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
              className="p-2.5 min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl bg-lilac-100 text-lilac-900 hover:bg-lilac-200 transition"
              aria-label="Close navigation menu"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>

          <div className="text-center mb-5">
            <div className="w-12 h-12 mx-auto mb-2 rounded-full bg-lilac-200 border border-gold-400 flex items-center justify-center font-serif text-xl font-bold text-lilac-900">
              R&amp;R
            </div>
            <p className="font-serif text-lg font-bold text-lilac-950">
              Richy John Samuel &amp; Roshini
            </p>
            <p className="font-cinzel text-xs tracking-widest text-gold-700 font-semibold mt-0.5">
              THURSDAY, 28 JANUARY 2027
            </p>
          </div>

          <nav aria-label="Mobile navigation" className="flex flex-col gap-1.5 my-auto py-2">
            {[...navLinks, { name: "Blessings", href: "#blessings" }].map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`py-3 px-4 min-h-[44px] rounded-xl text-center text-sm font-serif tracking-wide transition flex items-center justify-center ${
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
              href="#blessings"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenBlessings();
              }}
              className="w-full py-3.5 min-h-[44px] bg-lilac-900 hover:bg-lilac-950 text-pearl text-center font-serif font-semibold rounded-xl text-sm shadow-md flex items-center justify-center"
            >
              Send Your Blessings
            </a>
          </div>
        </div>
      )}
    </>
  );
}
