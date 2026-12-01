import crypto from "node:crypto";
import { NextRequest } from "next/server";

export const ADMIN_COOKIE_NAME = "rr_admin_session";
const SESSION_TTL_MS = 12 * 60 * 60 * 1000; // 12 hours

function getAdminSecret(): string | null {
  const secret = process.env.ADMIN_PASSWORD?.trim();
  return secret && secret.length >= 8 ? secret : null;
}

function sha256(value: string): Buffer {
  return crypto.createHash("sha256").update(value, "utf8").digest();
}

function getSigningKey(secret: string): Buffer {
  return crypto
    .createHmac("sha256", sha256(secret))
    .update("rr-wedding-admin-cookie-key-v1")
    .digest();
}

export function isAdminConfigured(): boolean {
  return getAdminSecret() !== null;
}

export function verifyAdminPassword(candidate: string): boolean {
  const secret = getAdminSecret();
  if (!secret || !candidate) return false;
  return crypto.timingSafeEqual(sha256(candidate), sha256(secret));
}

export function createSessionToken(): string | null {
  const secret = getAdminSecret();
  if (!secret) return null;

  const expiresAt = Date.now() + SESSION_TTL_MS;
  const nonce = crypto.randomBytes(16).toString("hex");
  const payload = `${expiresAt}.${nonce}`;
  const sig = crypto
    .createHmac("sha256", getSigningKey(secret))
    .update(payload)
    .digest("base64url");
  return `${payload}.${sig}`;
}

export function verifySessionToken(token: string | undefined | null): boolean {
  const secret = getAdminSecret();
  if (!secret || !token) return false;

  const parts = token.split(".");
  if (parts.length !== 3) return false;
  const [expiresAtStr, nonce, sig] = parts;
  const expiresAt = Number(expiresAtStr);
  if (!Number.isFinite(expiresAt) || expiresAt < Date.now() || !nonce || !sig) {
    return false;
  }

  const expectedSig = crypto
    .createHmac("sha256", getSigningKey(secret))
    .update(`${expiresAtStr}.${nonce}`)
    .digest("base64url");

  const sigBuf = Buffer.from(sig);
  const expectedBuf = Buffer.from(expectedSig);
  if (sigBuf.length !== expectedBuf.length) return false;
  return crypto.timingSafeEqual(sigBuf, expectedBuf);
}

export function isAdminRequestAuthorized(request: NextRequest): boolean {
  const cookieToken = request.cookies.get(ADMIN_COOKIE_NAME)?.value;
  if (verifySessionToken(cookieToken)) {
    return true;
  }

  const authHeader = request.headers.get("authorization") || "";
  const bearer = authHeader.replace(/^Bearer\s+/i, "").trim();
  if (bearer && verifyAdminPassword(bearer)) {
    return true;
  }

  return false;
}

export function isHttpsRequest(request: NextRequest): boolean {
  const proto = request.headers.get("x-forwarded-proto") || request.nextUrl.protocol;
  return proto.replace(":", "").toLowerCase() === "https";
}

export function getClientIp(request: NextRequest): string {
  return (
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip")?.trim() ||
    "anonymous-client"
  );
}
