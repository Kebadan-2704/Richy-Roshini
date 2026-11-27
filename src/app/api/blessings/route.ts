import { NextRequest, NextResponse } from "next/server";
import { storage } from "@/lib/storage";
import { sanitizeText, checkRateLimit } from "@/lib/sanitizer";

export async function GET(request: NextRequest) {
  try {
    const blessings = await storage.getBlessings("approved");
    return NextResponse.json({
      success: true,
      blessings,
      total: blessings.length,
      storageType: storage.isConfiguredWithSupabase ? "supabase" : "local_json",
    });
  } catch (error) {
    console.error("GET blessings error:", error);
    return NextResponse.json(
      { success: false, error: "Failed to retrieve blessings." },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const ip =
      request.headers.get("x-forwarded-for")?.split(",")[0] ||
      request.headers.get("x-real-ip") ||
      "anonymous-client";

    const rate = checkRateLimit(ip, 5, 60 * 1000);
    if (!rate.success) {
      return NextResponse.json(
        {
          success: false,
          error: "Too many submissions. Please wait a moment before sending another blessing.",
        },
        { status: 429 }
      );
    }

    const body = await request.json();
    const name = sanitizeText(body.name);
    const message = sanitizeText(body.message);
    const relationship = sanitizeText(body.relationship || "");

    if (!name || name.length < 2) {
      return NextResponse.json(
        { success: false, error: "Please enter your name (at least 2 characters)." },
        { status: 400 }
      );
    }

    if (!message || message.length < 5) {
      return NextResponse.json(
        { success: false, error: "Please write a heartfelt blessing message (at least 5 characters)." },
        { status: 400 }
      );
    }

    if (message.length > 800) {
      return NextResponse.json(
        { success: false, error: "Blessing message is too long (maximum 800 characters)." },
        { status: 400 }
      );
    }

    const saved = await storage.addBlessing({
      name,
      message,
      relationship: relationship || undefined,
    });

    return NextResponse.json({
      success: true,
      message:
        "Thank you so much! Your blessing has been submitted with warmth and will be displayed on the Wall of Blessings once approved.",
      blessing: saved,
    });
  } catch (error) {
    console.error("POST blessing error:", error);
    return NextResponse.json(
      { success: false, error: "An unexpected error occurred while saving your blessing." },
      { status: 500 }
    );
  }
}
