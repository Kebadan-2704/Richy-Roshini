import { NextRequest, NextResponse } from "next/server";
import { storage } from "@/lib/storage";
import { checkRateLimit } from "@/lib/sanitizer";
import { readInteractions } from "@/lib/interactionsStorage";

const ADMIN_SECRET = process.env.ADMIN_PASSWORD || "richyroshini2027";

function getClientIp(request: NextRequest): string {
  return (
    request.headers.get("x-forwarded-for")?.split(",")[0] ||
    request.headers.get("x-real-ip") ||
    "anonymous-admin"
  );
}

function isAuthorized(request: NextRequest): boolean {
  const authHeader = request.headers.get("authorization") || "";
  const token = authHeader.replace(/^Bearer\s+/i, "").trim();
  return Boolean(token && token === ADMIN_SECRET);
}

export async function GET(request: NextRequest) {
  const ip = getClientIp(request);
  if (!isAuthorized(request)) {
    const rate = checkRateLimit(`admin-auth-${ip}`, 8, 60 * 1000);
    if (!rate.success) {
      return NextResponse.json(
        { error: "Too many failed attempts. Please wait one minute." },
        { status: 429 }
      );
    }
    return NextResponse.json({ error: "Unauthorized access." }, { status: 401 });
  }

  try {
    const blessings = await storage.getBlessings("all");
    const rsvps = await storage.getRSVPs();
    const interactions = readInteractions();

    const pendingCount = blessings.filter((b) => b.status === "pending").length;
    const approvedCount = blessings.filter((b) => b.status === "approved").length;
    const rejectedCount = blessings.filter((b) => b.status === "rejected").length;

    const attendingGuests = rsvps
      .filter((r) => r.attendance === "attending")
      .reduce((sum, r) => sum + r.guestsCount, 0);

    return NextResponse.json({
      success: true,
      blessings,
      rsvps,
      interactions: {
        songRequests: interactions.songRequests,
        timeCapsules: interactions.timeCapsules,
        signatures: interactions.signatures,
        bellsCount: interactions.bellsCount,
      },
      stats: {
        totalBlessings: blessings.length,
        pendingCount,
        approvedCount,
        rejectedCount,
        totalRSVPs: rsvps.length,
        attendingGuests,
      },
      storageType: storage.isConfiguredWithSupabase ? "supabase" : "local_json",
    });
  } catch {
    return NextResponse.json({ error: "Failed to load admin data." }, { status: 500 });
  }
}

export async function PATCH(request: NextRequest) {
  if (!isAuthorized(request)) {
    return NextResponse.json({ error: "Unauthorized access." }, { status: 401 });
  }

  try {
    const body = await request.json();
    const { id, status } = body;

    if (!id || !["approved", "rejected", "pending"].includes(status)) {
      return NextResponse.json({ error: "Invalid blessing id or status." }, { status: 400 });
    }

    const updated = await storage.updateBlessingStatus(id, status);
    return NextResponse.json({ success: updated });
  } catch {
    return NextResponse.json({ error: "Failed to update blessing status." }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest) {
  if (!isAuthorized(request)) {
    return NextResponse.json({ error: "Unauthorized access." }, { status: 401 });
  }

  try {
    const id = request.nextUrl.searchParams.get("id");
    const type = request.nextUrl.searchParams.get("type") || "blessing";
    if (!id) {
      return NextResponse.json({ error: "Missing id parameter." }, { status: 400 });
    }

    const deleted =
      type === "rsvp" ? await storage.deleteRSVP(id) : await storage.deleteBlessing(id);
    return NextResponse.json({ success: deleted });
  } catch {
    return NextResponse.json({ error: "Failed to delete record." }, { status: 500 });
  }
}
