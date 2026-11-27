"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, MessageCircle, Heart, Sparkles, AlertCircle, Accessibility, Baby } from "lucide-react";
import confetti from "canvas-confetti";
import { weddingData } from "@/config/weddingData";
import DigitalPassModal from "./DigitalPassModal";

export default function RSVPForm() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    guestsCount: 1,
    attendance: "attending",
    message: "",
    needsWheelchair: false,
    needsHighChair: false,
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successResponse, setSuccessResponse] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [showPassModal, setShowPassModal] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      const guest = params.get("guest") || params.get("to");
      const guests = params.get("guests") || params.get("count");
      if (guest) {
        try {
          setFormData((prev) => ({
            ...prev,
            name: decodeURIComponent(guest),
            guestsCount: guests ? Math.min(10, Math.max(1, Number(guests))) : prev.guestsCount,
          }));
        } catch {
          setFormData((prev) => ({
            ...prev,
            name: guest,
            guestsCount: guests ? Math.min(10, Math.max(1, Number(guests))) : prev.guestsCount,
          }));
        }
      }
    }
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMessage(null);
    setSuccessResponse(null);

    try {
      const extraNotes = [
        formData.message,
        formData.needsWheelchair ? "[Requested: Senior Citizen / Wheelchair Ramp Access]" : null,
        formData.needsHighChair ? "[Requested: Infant / High Chair Seating]" : null,
      ]
        .filter(Boolean)
        .join(" | ");

      const res = await fetch("/api/rsvp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          message: extraNotes,
        }),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        throw new Error(data.error || "Failed to submit RSVP.");
      }

      if (formData.attendance === "attending") {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 },
          colors: ["#DCC9E8", "#C7A77B", "#E9DDF0", "#B595C7"],
        });
      }

      setSuccessResponse(data.message);

      if (formData.attendance === "attending") {
        setTimeout(() => {
          setShowPassModal(true);
        }, 700);
      }

      if (data.whatsappUrl) {
        setTimeout(() => {
          window.open(data.whatsappUrl, "_blank");
        }, 1400);
      }
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "An unexpected error occurred. Please try again.";
      setErrorMessage(msg);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="rsvp" className="py-16 sm:py-20 px-4 bg-pearl/65 relative overflow-hidden scroll-mt-24">
      <div className="max-w-3xl mx-auto relative z-10">
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-lilac-100 border border-lilac-300 text-lilac-950 text-xs font-cinzel tracking-widest uppercase mb-3 font-semibold">
            <CheckCircle2 className="w-3.5 h-3.5 text-gold-700" />
            RSVP Attendance
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-lilac-950">
            We Would Love to Celebrate With You
          </h2>
          <p className="font-serif italic text-base text-lilac-800 max-w-xl mx-auto mt-3">
            &ldquo;Your presence and blessings would make our special day even more meaningful.&rdquo;
          </p>
        </div>

        <div className="royal-parchment-card rounded-[2rem] p-6 sm:p-10 border border-gold-400 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-lilac-400 via-gold-400 to-lilac-500" />

          {successResponse ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ scale: 1, opacity: 1 }}
              className="text-center py-8"
            >
              <div className="w-16 h-16 mx-auto mb-4 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-700 shadow-sm">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h3 className="font-serif text-2xl font-bold text-lilac-950 mb-2">
                RSVP Successfully Recorded!
              </h3>
              <p className="font-sans text-sm text-lilac-900 max-w-md mx-auto mb-6">
                {successResponse}
              </p>
              <div className="p-4 bg-lilac-100/80 rounded-2xl max-w-md mx-auto text-xs text-lilac-900 mb-6">
                <p className="font-semibold">WhatsApp Confirmation</p>
                <p className="text-slateMuted mt-1">
                  A WhatsApp window connects with our coordinator at{" "}
                  <span className="font-bold text-lilac-950">{weddingData.rsvp.displayNumber}</span>.
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-3">
                {formData.attendance === "attending" && (
                  <button
                    type="button"
                    onClick={() => setShowPassModal(true)}
                    className="px-5 py-2.5 bg-gold-700 hover:bg-gold-800 text-pearl rounded-xl text-xs font-semibold shadow-sm transition"
                  >
                    View &amp; Save Celebration Pass
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => {
                    setSuccessResponse(null);
                    setFormData({
                      name: "",
                      phone: "",
                      guestsCount: 1,
                      attendance: "attending",
                      message: "",
                      needsWheelchair: false,
                      needsHighChair: false,
                    });
                  }}
                  className="px-5 py-2.5 bg-lilac-900 text-pearl rounded-xl text-xs font-semibold hover:bg-lilac-950 transition"
                >
                  Submit Another Response
                </button>
              </div>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <p className="block text-xs font-cinzel tracking-wider text-lilac-950 uppercase font-bold mb-2.5">
                  Attendance Confirmation *
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3" role="group" aria-label="Attendance selection">
                  <button
                    type="button"
                    onClick={() => setFormData({ ...formData, attendance: "attending" })}
                    aria-pressed={formData.attendance === "attending"}
                    className={`py-3.5 px-4 rounded-2xl border text-sm font-serif font-bold transition flex items-center justify-center gap-2 ${
                      formData.attendance === "attending"
                        ? "bg-lilac-900 text-pearl border-lilac-950 shadow-md"
                        : "bg-white text-lilac-900 border-lilac-300 hover:bg-lilac-100"
                    }`}
                  >
                    <Heart
                      className={`w-4 h-4 ${
                        formData.attendance === "attending" ? "text-gold-300 fill-gold-400" : "text-lilac-500"
                      }`}
                    />
                    Joyfully Accepting
                  </button>

                  <button
                    type="button"
                    onClick={() => setFormData({ ...formData, attendance: "declined" })}
                    aria-pressed={formData.attendance === "declined"}
                    className={`py-3.5 px-4 rounded-2xl border text-sm font-serif font-bold transition flex items-center justify-center gap-2 ${
                      formData.attendance === "declined"
                        ? "bg-lilac-900 text-pearl border-lilac-950 shadow-md"
                        : "bg-white text-lilac-900 border-lilac-300 hover:bg-lilac-100"
                    }`}
                  >
                    Regretfully Declining
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="rsvp-name"
                    className="block text-xs font-cinzel tracking-wider text-lilac-950 uppercase font-bold mb-1.5"
                  >
                    Your Full Name *
                  </label>
                  <input
                    id="rsvp-name"
                    name="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. Samuel & Family"
                    className="w-full px-4 py-3 rounded-xl border border-lilac-300 bg-white text-sm text-lilac-950"
                  />
                </div>

                <div>
                  <label
                    htmlFor="rsvp-phone"
                    className="block text-xs font-cinzel tracking-wider text-lilac-950 uppercase font-bold mb-1.5"
                  >
                    WhatsApp Phone Number *
                  </label>
                  <input
                    id="rsvp-phone"
                    name="phone"
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="e.g. +91 97917 37727"
                    className="w-full px-4 py-3 rounded-xl border border-lilac-300 bg-white text-sm text-lilac-950"
                  />
                </div>
              </div>

              {formData.attendance === "attending" && (
                <div>
                  <p className="block text-xs font-cinzel tracking-wider text-lilac-950 uppercase font-bold mb-2">
                    Number of Guests Attending
                  </p>
                  <div className="flex flex-wrap items-center gap-2 sm:gap-2.5" role="group" aria-label="Guest count">
                    {[1, 2, 3, 4, 5, 6].map((num) => (
                      <button
                        key={num}
                        type="button"
                        onClick={() => setFormData({ ...formData, guestsCount: num })}
                        aria-pressed={formData.guestsCount === num}
                        className={`w-10 h-10 sm:w-11 sm:h-11 rounded-xl border text-sm font-bold transition flex items-center justify-center ${
                          formData.guestsCount === num
                            ? "bg-lilac-900 text-pearl border-lilac-950 shadow-sm"
                            : "bg-white text-lilac-900 border-lilac-300 hover:bg-lilac-100"
                        }`}
                      >
                        {num}
                      </button>
                    ))}
                    <span className="text-xs text-slateMuted font-medium ml-1">guest(s)</span>
                  </div>
                </div>
              )}

              {formData.attendance === "attending" && (
                <div className="p-4 bg-lilac-100/70 rounded-2xl border border-lilac-200 space-y-2.5">
                  <p className="text-xs font-cinzel tracking-wider text-lilac-950 uppercase font-bold">
                    Special Assistance Requests (Optional)
                  </p>
                  <label className="flex items-center gap-2.5 text-xs text-lilac-900 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formData.needsWheelchair}
                      onChange={(e) => setFormData({ ...formData, needsWheelchair: e.target.checked })}
                      className="rounded text-lilac-800"
                    />
                    <Accessibility className="w-4 h-4 text-gold-700 shrink-0" />
                    <span>Senior Citizen / Wheelchair Ramp Assistance at entrance</span>
                  </label>
                  <label className="flex items-center gap-2.5 text-xs text-lilac-900 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formData.needsHighChair}
                      onChange={(e) => setFormData({ ...formData, needsHighChair: e.target.checked })}
                      className="rounded text-lilac-800"
                    />
                    <Baby className="w-4 h-4 text-gold-700 shrink-0" />
                    <span>Infant / Toddler Seating Assistance</span>
                  </label>
                </div>
              )}

              <div>
                <label
                  htmlFor="rsvp-message"
                  className="block text-xs font-cinzel tracking-wider text-lilac-950 uppercase font-bold mb-1.5"
                >
                  Personal Message or Blessing Note (Optional)
                </label>
                <textarea
                  id="rsvp-message"
                  name="message"
                  rows={3}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Share a sweet prayer or message with Richy and Dr. Roshini..."
                  className="w-full px-4 py-3 rounded-xl border border-lilac-300 bg-white text-sm text-lilac-950 resize-none"
                />
              </div>

              {errorMessage && (
                <div
                  role="alert"
                  className="p-3 bg-rose-50 border border-rose-300 rounded-xl text-xs text-rose-800 flex items-center gap-2 font-medium"
                >
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{errorMessage}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-4 bg-lilac-900 hover:bg-lilac-950 text-pearl font-serif text-lg tracking-wide rounded-2xl shadow-luxury transition flex items-center justify-center gap-3 disabled:opacity-75 font-semibold"
              >
                {isSubmitting ? (
                  <>
                    <Sparkles className="w-5 h-5 animate-spin text-gold-300" />
                    <span>Confirming...</span>
                  </>
                ) : (
                  <>
                    <MessageCircle className="w-5 h-5 text-emerald-400" />
                    <span>Confirm Your Presence via WhatsApp</span>
                  </>
                )}
              </button>

              <p className="text-center pt-1 text-xs text-slateMuted font-sans">
                RSVP Contact: <span className="font-bold text-lilac-950">{weddingData.rsvp.displayNumber}</span>
              </p>
            </form>
          )}
        </div>
      </div>

      <DigitalPassModal
        isOpen={showPassModal}
        onClose={() => setShowPassModal(false)}
        guestName={formData.name}
        guestsCount={formData.guestsCount}
      />
    </section>
  );
}
