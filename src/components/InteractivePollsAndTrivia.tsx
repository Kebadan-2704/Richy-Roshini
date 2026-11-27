"use client";

import React, { useState } from "react";
import { Lock, CheckCircle2 } from "lucide-react";

export default function InteractivePollsAndTrivia() {
  const [capsuleName, setCapsuleName] = useState("");
  const [capsuleMsg, setCapsuleMsg] = useState("");
  const [capsuleSealed, setCapsuleSealed] = useState(false);
  const [capsuleError, setCapsuleError] = useState<string | null>(null);

  const handleCapsuleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setCapsuleError(null);
    if (capsuleName.trim().length < 2 || capsuleMsg.trim().length < 5) {
      setCapsuleError("Please enter your name and at least 5 characters.");
      return;
    }
    try {
      const res = await fetch("/api/interactions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "time_capsule", name: capsuleName, message: capsuleMsg }),
      });
      const data = await res.json();
      if (data.success) {
        setCapsuleSealed(true);
        setCapsuleName("");
        setCapsuleMsg("");
      } else {
        setCapsuleError(data.error || "Unable to seal message.");
      }
    } catch {
      setCapsuleError("Network error. Please retry.");
    }
  };

  return (
    <section className="py-12 sm:py-16 px-4 sm:px-6 bg-pearl/65 relative overflow-hidden">
      <div className="max-w-5xl mx-auto">
        <div className="bg-gradient-to-r from-lilac-950 via-lilac-900 to-lilac-950 rounded-3xl p-6 sm:p-10 text-pearl shadow-xl border border-gold-400/40">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="max-w-xl">
              <div className="flex items-center space-x-2 text-gold-300 text-xs font-bold uppercase tracking-widest mb-2">
                <Lock className="w-4 h-4" />
                <span>Saved Until 28 January 2032</span>
              </div>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-pearl mb-2">
                Seal a Message in Our 5-Year Anniversary Time Capsule
              </h2>
              <p className="text-xs sm:text-sm text-lilac-100 leading-relaxed">
                Write a prayer or keepsake note stored privately for Richy &amp; Dr. Roshini to read on their 5th Wedding Anniversary.
              </p>
            </div>

            <div className="w-full md:w-80 bg-white/10 p-5 rounded-2xl border border-white/20 backdrop-blur-sm">
              {capsuleSealed ? (
                <div className="text-center py-4">
                  <CheckCircle2 className="w-8 h-8 text-gold-300 mx-auto mb-2" />
                  <h3 className="font-bold text-sm text-pearl">Message Digitally Sealed!</h3>
                  <p className="text-xs text-lilac-100 mt-1">
                    Your note has been securely archived for 2032.
                  </p>
                  <button
                    type="button"
                    onClick={() => setCapsuleSealed(false)}
                    className="mt-3 text-xs text-gold-200 underline font-semibold"
                  >
                    Seal another note
                  </button>
                </div>
              ) : (
                <form onSubmit={handleCapsuleSubmit} className="space-y-3">
                  <input
                    type="text"
                    aria-label="Your name for time capsule"
                    placeholder="Your Name"
                    value={capsuleName}
                    onChange={(e) => setCapsuleName(e.target.value)}
                    className="w-full px-3 py-2 text-xs rounded-lg bg-white/15 text-pearl placeholder-lilac-200 border border-white/30"
                    required
                  />
                  <textarea
                    rows={3}
                    aria-label="Time capsule message"
                    placeholder="Your note for their 5th anniversary in 2032..."
                    value={capsuleMsg}
                    onChange={(e) => setCapsuleMsg(e.target.value)}
                    className="w-full px-3 py-2 text-xs rounded-lg bg-white/15 text-pearl placeholder-lilac-200 border border-white/30 resize-none"
                    required
                  />
                  {capsuleError && <p className="text-xs text-rose-200">{capsuleError}</p>}
                  <button
                    type="submit"
                    className="w-full py-2.5 bg-gradient-to-r from-gold-300 to-gold-400 text-lilac-950 font-bold rounded-lg text-xs uppercase tracking-wider hover:opacity-95 transition"
                  >
                    🔒 Seal in 5-Year Vault
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
