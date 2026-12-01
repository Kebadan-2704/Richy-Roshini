import { NextRequest, NextResponse } from "next/server";
import {
  ADMIN_COOKIE_NAME,
  createSessionToken,
  getClientIp,
  isAdminConfigured,
  isHttpsRequest,
  verifyAdminPassword,
} from "@/lib/adminAuth";
import { checkRateLimit } from "@/lib/sanitizer";

export async function POST(request: NextRequest) {
  if (!isAdminConfigured()) {
    return NextResponse.json(
      { success: false, error: "Admin portal is not configured on this server." },
      { status: 503 }
    );
  }

  const ip = getClientIp(request);
  const rate = checkRateLimit(`admin-login-${ip}`, 8, 60 * 1000);
  if (!rate.success) {
    return NextResponse.json(
      { success: false, error: "Too many sign-in attempts. Please wait one minute." },
      { status: 429 }
    );
  }

  let body: { password?: unknown };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { success: false, error: "Invalid request payload." },
      { status: 400 }
    );
  }

  const password = typeof body.password === "string" ? body.password : "";
  if (!verifyAdminPassword(password)) {
    return NextResponse.json(
      { success: false, error: "Unauthorized access." },
      { status: 401 }
    );
  }

  const token = createSessionToken();
  if (!token) {
    return NextResponse.json(
      { success: false, error: "Unable to initialize admin session." },
      { status: 500 }
    );
  }

  const response = NextResponse.json({ success: true });
  response.cookies.set(ADMIN_COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: "strict",
    secure: isHttpsRequest(request),
    path: "/",
    maxAge: 12 * 60 * 60,
  });

  return response;
}
