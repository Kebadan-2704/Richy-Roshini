import { NextRequest, NextResponse } from "next/server";
import { storage } from "@/lib/storage";
import {
  checkRateLimit,
  getClientIp,
  MAX_BLESSING_MESSAGE_LENGTH,
  MIN_BLESSING_MESSAGE_LENGTH,
  sanitizeText,
} from "@/lib/sanitizer";

export async function GET() {
  try {
    const blessings = await storage.getBlessings("approved");
    return NextResponse.json({
      success: true,
      blessings,
      total: blessings.length,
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
  const ip = getClientIp(request);
  const rate = checkRateLimit(`blessings-post-${ip}`, 5, 60 * 1000);
  if (!rate.success) {
    return NextResponse.json(
      {
        success: false,
        error: "Too many submissions. Please wait a moment before sending another blessing.",
      },
      { status: 429 }
    );
  }

  let body: { name?: unknown; message?: unknown; relationship?: unknown };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { success: false, error: "Invalid JSON payload." },
      { status: 400 }
    );
  }

  const name = sanitizeText(typeof body.name === "string" ? body.name : "");
  const message = sanitizeText(typeof body.message === "string" ? body.message : "");
  const relationship = sanitizeText(typeof body.relationship === "string" ? body.relationship : "");

  if (!name || name.length < 2) {
    return NextResponse.json(
      { success: false, error: "Please enter your name (at least 2 characters)." },
      { status: 400 }
    );
  }

  if (name.length > 80) {
    return NextResponse.json(
      { success: false, error: "Name is too long (maximum 80 characters)." },
      { status: 400 }
    );
  }

  if (relationship.length > 80) {
    return NextResponse.json(
      { success: false, error: "Relationship note is too long (maximum 80 characters)." },
      { status: 400 }
    );
  }

  if (!message || message.length < MIN_BLESSING_MESSAGE_LENGTH) {
    return NextResponse.json(
      {
        success: false,
        error: `Please write a heartfelt blessing message (at least ${MIN_BLESSING_MESSAGE_LENGTH} characters).`,
      },
      { status: 400 }
    );
  }

  if (message.length > MAX_BLESSING_MESSAGE_LENGTH) {
    return NextResponse.json(
      {
        success: false,
        error: `Blessing message is too long (maximum ${MAX_BLESSING_MESSAGE_LENGTH} characters).`,
      },
      { status: 400 }
    );
  }

  try {
    const saved = await storage.addBlessing({
      name,
      message,
      relationship: relationship || undefined,
    });

    return NextResponse.json({
      success: true,
      message:
        "Thank you so much! Your blessing has been added to the Wall of Blessings.",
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
