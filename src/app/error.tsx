"use client";

import React from "react";
import Link from "next/link";
import { RefreshCw, ArrowLeft } from "lucide-react";

export default function Error({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="min-h-screen bg-lilac-50 flex items-center justify-center px-4 py-12">
      <div className="max-w-md w-full royal-parchment-card p-8 text-center">
        <p className="font-cinzel text-xs tracking-[0.2em] uppercase text-gold-700 font-bold mb-2">
          Temporary Interrupt
        </p>
        <h1 className="font-serif text-3xl font-bold text-lilac-950 mb-3">
          Something Went Wrong
        </h1>
        <p className="font-sans text-sm text-lilac-800 leading-relaxed mb-6">
          We encountered a brief display issue. Please reload this section or return to the invitation home page.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <button
            type="button"
            onClick={reset}
            className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] bg-lilac-900 hover:bg-lilac-950 text-pearl font-serif font-semibold text-sm rounded-xl transition"
          >
            <RefreshCw className="w-4 h-4 text-gold-300" aria-hidden="true" />
            <span>Try Again</span>
          </button>
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] border border-gold-400 text-lilac-950 hover:bg-lilac-100 font-serif font-semibold text-sm rounded-xl transition"
          >
            <ArrowLeft className="w-4 h-4 text-gold-700" aria-hidden="true" />
            <span>Home</span>
          </Link>
        </div>
      </div>
    </main>
  );
}
