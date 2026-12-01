import { NextRequest, NextResponse } from "next/server";
import { ADMIN_COOKIE_NAME, isHttpsRequest } from "@/lib/adminAuth";

export async function POST(request: NextRequest) {
  const response = NextResponse.json({ success: true });
  response.cookies.set(ADMIN_COOKIE_NAME, "", {
    httpOnly: true,
    sameSite: "strict",
    secure: isHttpsRequest(request),
    path: "/",
    maxAge: 0,
  });
  return response;
}
