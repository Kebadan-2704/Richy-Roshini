"use client";

import React, { useState, useRef, useEffect } from "react";
import { FileText, Check, RotateCcw } from "lucide-react";

export default function KeepsakesAndMedia() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [hasSigned, setHasSigned] = useState(false);
  const [signatureSaved, setSignatureSaved] = useState(false);
  const [guestSignerName, setGuestSignerName] = useState("");
  const [signaturesCount, setSignaturesCount] = useState(0);

  useEffect(() => {
    fetch("/api/interactions")
      .then((r) => r.json())
      .then((d) => {
        if (d.success && typeof d.signaturesCount === "number") {
          setSignaturesCount(d.signaturesCount);
        }
      })
      .catch(() => {});

    const canvas = canvasRef.current;
    if (canvas) {
      const ctx = canvas.getContext("2d");
      if (ctx) {
        ctx.strokeStyle = "#8E6A3C";
        ctx.lineWidth = 2.5;
        ctx.lineCap = "round";
        ctx.lineJoin = "round";
      }
    }
  }, []);

  const startDrawing = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    setIsDrawing(true);
    setHasSigned(true);
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    const clientX = "touches" in e ? e.touches[0].clientX : e.clientX;
    const clientY = "touches" in e ? e.touches[0].clientY : e.clientY;
    ctx.beginPath();
    ctx.moveTo((clientX - rect.left) * scaleX, (clientY - rect.top) * scaleY);
  };

  const draw = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    if (!isDrawing) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    const clientX = "touches" in e ? e.touches[0].clientX : e.clientX;
    const clientY = "touches" in e ? e.touches[0].clientY : e.clientY;
    ctx.lineTo((clientX - rect.left) * scaleX, (clientY - rect.top) * scaleY);
    ctx.stroke();
  };

  const stopDrawing = () => setIsDrawing(false);

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    setHasSigned(false);
    setSignatureSaved(false);
  };

  const saveSignature = async () => {
    if (!hasSigned || signatureSaved) return;
    setSignatureSaved(true);
    try {
      const res = await fetch("/api/interactions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "signature",
          name: guestSignerName.trim() || "Esteemed Guest",
        }),
      });
      const data = await res.json();
      if (data.success && typeof data.signaturesCount === "number") {
        setSignaturesCount(data.signaturesCount);
      }
    } catch {}
  };

  return (
    <section className="py-16 sm:py-20 px-4 sm:px-6 bg-pearl/65 relative overflow-hidden">
      <div className="max-w-5xl mx-auto text-center mb-10">
        <span className="text-xs uppercase tracking-[0.25em] text-gold-700 block mb-2 font-bold">
          Digital Keepsake
        </span>
        <h2 className="font-serif text-3xl sm:text-4xl font-bold text-lilac-950 mb-3">
          Digital Guest Registry
        </h2>
        <div className="w-24 h-0.5 bg-gradient-to-r from-transparent via-gold-400 to-transparent mx-auto mb-3" />
        <p className="text-sm sm:text-base text-lilac-800 max-w-xl mx-auto italic font-serif">
          Leave your handwritten gold-ink signature in Richy &amp; Dr. Roshini&apos;s commemorative guest registry.
        </p>
      </div>

      {/* Centered Editorial 2-Column Digital Signature Card */}
      <div className="max-w-4xl mx-auto royal-parchment-card p-6 sm:p-10 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
        <div className="md:col-span-5 text-center md:text-left">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-gold-500 to-gold-300 border border-gold-400 flex items-center justify-center text-white shadow-md mx-auto md:mx-0 mb-4">
            <FileText className="w-6 h-6" />
          </div>
          <h3 className="font-serif text-2xl font-bold text-lilac-950 mb-2">
            Gold Ink Signature Book
          </h3>
          <p className="text-xs sm:text-sm text-lilac-900 leading-relaxed mb-4">
            Sign with your finger or mouse to leave a timeless personal mark in the couple&apos;s wedding keepsake book.
          </p>
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-lilac-100 border border-lilac-200 text-xs font-serif font-bold text-lilac-950">
            <span>
              {signaturesCount} {signaturesCount === 1 ? "Signature" : "Signatures"} Recorded
            </span>
          </div>
        </div>

        <div className="md:col-span-7">
          <input
            type="text"
            aria-label="Your full name for registry"
            placeholder="Enter your full name..."
            value={guestSignerName}
            onChange={(e) => setGuestSignerName(e.target.value)}
            className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-lilac-300 mb-3 bg-white text-lilac-950"
          />

          <div className="relative bg-gradient-to-b from-pearl to-lilac-50 rounded-xl border border-gold-300 p-2 shadow-inner">
            <canvas
              ref={canvasRef}
              width={420}
              height={140}
              aria-label="Signature drawing pad"
              onMouseDown={startDrawing}
              onMouseMove={draw}
              onMouseUp={stopDrawing}
              onMouseLeave={stopDrawing}
              onTouchStart={startDrawing}
              onTouchMove={draw}
              onTouchEnd={stopDrawing}
              className="w-full h-32 touch-none cursor-crosshair bg-white rounded-lg"
            />
            {!hasSigned && (
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none text-slateMuted text-xs italic">
                ✍️ Sign your name with finger or mouse
              </div>
            )}
          </div>

          <div className="flex justify-between items-center mt-2.5">
            <button
              type="button"
              onClick={clearCanvas}
              className="text-xs text-lilac-800 hover:text-lilac-950 flex items-center space-x-1 font-medium"
            >
              <RotateCcw className="w-3 h-3" />
              <span>Clear Pad</span>
            </button>
            {signatureSaved && (
              <span className="text-xs text-emerald-700 font-bold flex items-center space-x-1">
                <Check className="w-3.5 h-3.5" />
                <span>Saved to Registry!</span>
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={saveSignature}
            disabled={!hasSigned || signatureSaved}
            className={`mt-4 w-full py-3 px-4 rounded-xl text-xs font-semibold tracking-wider uppercase transition ${
              signatureSaved
                ? "bg-emerald-100 text-emerald-900 border border-emerald-300 cursor-default"
                : hasSigned
                ? "bg-lilac-900 text-pearl hover:bg-lilac-950 shadow-md"
                : "bg-lilac-100 text-slateMuted cursor-not-allowed"
            }`}
          >
            {signatureSaved ? "✓ Signature Preserved" : "Sign Digital Registry"}
          </button>
        </div>
      </div>
    </section>
  );
}
