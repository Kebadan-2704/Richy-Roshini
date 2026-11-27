/**
 * Input sanitization and security helpers
 * Note: React JSX auto-escapes rendered text, so we strip dangerous tags/control chars
 * instead of HTML-entity encoding '&' into '&amp;' at storage time.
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

// Simple in-memory rate limiter per IP address / key
const rateLimitMap = new Map<string, { count: number; firstRequestTime: number }>();

export function checkRateLimit(
  identifier: string,
  maxRequests = 5,
  windowMs = 60 * 1000
): { success: boolean; remaining: number } {
  const now = Date.now();
  const record = rateLimitMap.get(identifier);

  if (!record) {
    rateLimitMap.set(identifier, { count: 1, firstRequestTime: now });
    return { success: true, remaining: maxRequests - 1 };
  }

  if (now - record.firstRequestTime > windowMs) {
    rateLimitMap.set(identifier, { count: 1, firstRequestTime: now });
    return { success: true, remaining: maxRequests - 1 };
  }

  if (record.count >= maxRequests) {
    return { success: false, remaining: 0 };
  }

  record.count += 1;
  return { success: true, remaining: maxRequests - record.count };
}
