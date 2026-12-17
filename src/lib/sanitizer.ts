import type { NextRequest } from "next/server";

export const MIN_BLESSING_MESSAGE_LENGTH = 5;
export const MAX_BLESSING_MESSAGE_LENGTH = 2000;

/**
 * Input sanitization and bounded rate-limiting helpers.
 * React JSX escapes rendered text safely, so we strip dangerous HTML tags
 * and control characters rather than entity-encoding '&' on write.
 */

export function sanitizeText(input: string): string {
  if (!input || typeof input !== "string") return "";
  return decodeLegacyEntities(input)
    .replace(/<[^>]*>?/gm, "")
    .replace(/[\u0000-\u001F\u007F]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export function decodeLegacyEntities(input: string): string {
  if (!input || typeof input !== "string") return "";
  return input
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#039;|&#39;/g, "'");
}

export function validatePhone(phone: string): boolean {
  if (!phone) return false;
  const cleaned = phone.replace(/[\s\-\(\)]/g, "");
  return /^(\+?\d{10,15})$/.test(cleaned);
}

/** Extract best-effort client IP from reverse proxy headers for rate limiting. */
export function getClientIp(request: NextRequest): string {
  return (
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip")?.trim() ||
    "anonymous-client"
  );
}

// Bounded in-memory rate limiter with periodic expired-entry pruning
const rateLimitMap = new Map<string, { count: number; expiresAt: number }>();
const MAX_RATE_LIMIT_ENTRIES = 5000;

function pruneExpiredEntries(now: number) {
  if (rateLimitMap.size < MAX_RATE_LIMIT_ENTRIES) return;
  rateLimitMap.forEach((rec, key) => {
    if (now >= rec.expiresAt) {
      rateLimitMap.delete(key);
    }
  });
  while (rateLimitMap.size >= MAX_RATE_LIMIT_ENTRIES) {
    const oldestKey = rateLimitMap.keys().next().value;
    if (!oldestKey) break;
    rateLimitMap.delete(oldestKey);
  }
}

export function checkRateLimit(
  identifier: string,
  maxRequests = 5,
  windowMs = 60 * 1000
): { success: boolean; remaining: number } {
  const now = Date.now();
  pruneExpiredEntries(now);

  const record = rateLimitMap.get(identifier);
  if (!record || now >= record.expiresAt) {
    rateLimitMap.set(identifier, { count: 1, expiresAt: now + windowMs });
    return { success: true, remaining: maxRequests - 1 };
  }

  if (record.count >= maxRequests) {
    return { success: false, remaining: 0 };
  }

  record.count += 1;
  return { success: true, remaining: maxRequests - record.count };
}
