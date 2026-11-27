import { NextRequest, NextResponse } from "next/server";
import fs from "fs";
import path from "path";
import { checkRateLimit } from "@/lib/sanitizer";

const prayersFile = path.join(process.cwd(), "data", "prayers.json");

function getPrayerCount(): number {
  try {
    if (fs.existsSync(prayersFile)) {
      const data = JSON.parse(fs.readFileSync(prayersFile, "utf-8"));
      return Number(data.count) || 0;
    }
  } catch {}
  return 0;
}

function savePrayerCount(count: number) {
  try {
    fs.writeFileSync(prayersFile, JSON.stringify({ count, lastUpdated: new Date().toISOString() }, null, 2), "utf-8");
  } catch {}
}

export async function GET() {
  const count = getPrayerCount();
  return NextResponse.json({ success: true, count });
}

export async function POST(request: NextRequest) {
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0] ||
    request.headers.get("x-real-ip") ||
    "anonymous-client";

  const rate = checkRateLimit(`prayer-${ip}`, 20, 60 * 1000);
  if (!rate.success) {
    return NextResponse.json({ success: false, error: "Prayer recorded. Thank you for your continued devotion." }, { status: 429 });
  }

  const current = getPrayerCount();
  const updated = current + 1;
  savePrayerCount(updated);

  return NextResponse.json({ success: true, count: updated, message: "Amen! Your prayer has ascended with love." });
}
