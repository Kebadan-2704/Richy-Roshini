import { NextRequest, NextResponse } from "next/server";
import { storage } from "@/lib/storage";
import { checkRateLimit } from "@/lib/sanitizer";
import {
  getClientIp,
  isAdminConfigured,
  isAdminRequestAuthorized,
} from "@/lib/adminAuth";

function unauthorizedOrThrottled(request: NextRequest): NextResponse {
  if (!isAdminConfigured()) {
    return NextResponse.json(
      { error: "Admin authentication is not configured." },
      { status: 503 }
    );
  }
  const ip = getClientIp(request);
  const rate = checkRateLimit(`admin-auth-${ip}`, 8, 60 * 1000);
  if (!rate.success) {
    return NextResponse.json(
      { error: "Too many failed attempts. Please wait one minute." },
      { status: 429 }
    );
  }
  return NextResponse.json({ error: "Unauthorized access." }, { status: 401 });
}

export async function GET(request: NextRequest) {
  if (!isAdminRequestAuthorized(request)) {
    return unauthorizedOrThrottled(request);
  }

  try {
    const blessings = await storage.getBlessings("all");
    const pendingCount = blessings.filter((b) => b.status === "pending").length;
    const approvedCount = blessings.filter((b) => b.status === "approved").length;
    const rejectedCount = blessings.filter((b) => b.status === "rejected").length;

    return NextResponse.json({
      success: true,
      blessings,
      stats: {
        totalBlessings: blessings.length,
        pendingCount,
        approvedCount,
        rejectedCount,
      },
      storageType: storage.backendName,
    });
  } catch {
    return NextResponse.json({ error: "Failed to load admin data." }, { status: 500 });
  }
}

export async function PATCH(request: NextRequest) {
  if (!isAdminRequestAuthorized(request)) {
    return unauthorizedOrThrottled(request);
  }

  let body: { id?: unknown; status?: unknown };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const id = typeof body.id === "string" ? body.id.trim() : "";
  const status = typeof body.status === "string" ? body.status : "";

  if (!id || !["approved", "rejected", "pending"].includes(status)) {
    return NextResponse.json({ error: "Invalid blessing id or status." }, { status: 400 });
  }

  try {
    const updated = await storage.updateBlessingStatus(
      id,
      status as "approved" | "rejected" | "pending"
    );
    if (!updated) {
      return NextResponse.json({ error: "Blessing record not found." }, { status: 404 });
    }
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: "Failed to update blessing status." }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest) {
  if (!isAdminRequestAuthorized(request)) {
    return unauthorizedOrThrottled(request);
  }

  const id = request.nextUrl.searchParams.get("id")?.trim();
  if (!id) {
    return NextResponse.json({ error: "Missing id parameter." }, { status: 400 });
  }

  try {
    const deleted = await storage.deleteBlessing(id);
    if (!deleted) {
      return NextResponse.json({ error: "Blessing record not found." }, { status: 404 });
    }
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: "Failed to delete record." }, { status: 500 });
  }
}
