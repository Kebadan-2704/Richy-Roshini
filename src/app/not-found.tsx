import Link from "next/link";
import { ArrowLeft, Heart } from "lucide-react";

export default function NotFound() {
  return (
    <main className="min-h-screen bg-lilac-50 flex items-center justify-center px-4 py-12">
      <div className="max-w-md w-full royal-parchment-card p-8 text-center">
        <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-lilac-100 border border-gold-300 flex items-center justify-center text-gold-700">
          <Heart className="w-6 h-6" aria-hidden="true" />
        </div>
        <p className="font-cinzel text-xs tracking-[0.2em] uppercase text-gold-700 font-bold mb-2">
          Page Not Found
        </p>
        <h1 className="font-serif text-3xl font-bold text-lilac-950 mb-3">
          Invitation Section Unavailable
        </h1>
        <p className="font-sans text-sm text-lilac-800 leading-relaxed mb-6">
          The page you requested could not be found. Return to Richy &amp; Roshini&apos;s wedding celebration page below.
        </p>
        <Link
          href="/"
          className="inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[44px] bg-lilac-900 hover:bg-lilac-950 text-pearl font-serif font-semibold text-sm rounded-xl shadow-md transition"
        >
          <ArrowLeft className="w-4 h-4 text-gold-300" aria-hidden="true" />
          <span>Return to Wedding Invitation</span>
        </Link>
      </div>
    </main>
  );
}
