import { NextRequest, NextResponse } from "next/server";
import { storage } from "@/lib/storage";
import { sanitizeText, validatePhone, checkRateLimit } from "@/lib/sanitizer";
import { weddingData } from "@/config/weddingData";

export async function POST(request: NextRequest) {
  try {
    const ip =
      request.headers.get("x-forwarded-for")?.split(",")[0] ||
      request.headers.get("x-real-ip") ||
      "anonymous-client";

    const rate = checkRateLimit(`rsvp-${ip}`, 8, 60 * 1000);
    if (!rate.success) {
      return NextResponse.json(
        {
          success: false,
          error: "Too many RSVP attempts. Please wait a minute before retrying.",
        },
        { status: 429 }
      );
    }

    const body = await request.json();
    const name = sanitizeText(body.name);
    const phone = sanitizeText(body.phone);
    const guestsCount = Number(body.guestsCount) || 1;
    const attendance = body.attendance === "declined" ? "declined" : "attending";
    const message = sanitizeText(body.message || "");

    if (!name || name.length < 2) {
      return NextResponse.json(
        { success: false, error: "Please enter your full name." },
        { status: 400 }
      );
    }

    if (!phone || !validatePhone(phone)) {
      return NextResponse.json(
        { success: false, error: "Please provide a valid 10-digit WhatsApp phone number." },
        { status: 400 }
      );
    }

    if (guestsCount < 1 || guestsCount > 10) {
      return NextResponse.json(
        { success: false, error: "Guest count must be between 1 and 10." },
        { status: 400 }
      );
    }

    // Save record securely
    const saved = await storage.addRSVP({
      name,
      phone,
      guestsCount,
      attendance,
      message: message || undefined,
    });

    // Formulate official WhatsApp redirection URL to Richy & Roshini's RSVP contact (+91 97917 37727)
    const formattedText = weddingData.rsvp.defaultMessageTemplate(
      name,
      guestsCount,
      attendance,
      message
    );
    const whatsappCleanNumber = weddingData.rsvp.whatsappNumber.replace(/[^0-9]/g, "");
    const whatsappUrl = `https://wa.me/${whatsappCleanNumber}?text=${encodeURIComponent(formattedText)}`;

    return NextResponse.json({
      success: true,
      message:
        attendance === "attending"
          ? "Thank you! We joyfully look forward to celebrating with you."
          : "Thank you for letting us know. Your prayers and blessings are cherished.",
      rsvp: saved,
      whatsappUrl,
      storageType: storage.isConfiguredWithSupabase ? "supabase" : "local_json",
    });
  } catch (error) {
    console.error("POST RSVP error:", error);
    return NextResponse.json(
      { success: false, error: "Failed to process your RSVP. Please try again." },
      { status: 500 }
    );
  }
}
