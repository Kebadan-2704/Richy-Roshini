import { NextRequest, NextResponse } from "next/server";
import fs from "fs";
import path from "path";
import { checkRateLimit } from "@/lib/sanitizer";

const toastsFile = path.join(process.cwd(), "data", "toasts.json");

function getToastCount(): number {
  try {
    if (fs.existsSync(toastsFile)) {
      const data = JSON.parse(fs.readFileSync(toastsFile, "utf-8"));
      return Number(data.count) || 0;
    }
  } catch {}
  return 0;
}

function saveToastCount(count: number) {
  try {
    fs.writeFileSync(toastsFile, JSON.stringify({ count, lastUpdated: new Date().toISOString() }, null, 2), "utf-8");
  } catch {}
}

export async function GET() {
  const count = getToastCount();
  return NextResponse.json({ success: true, count });
}

export async function POST(request: NextRequest) {
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0] ||
    request.headers.get("x-real-ip") ||
    "anonymous-client";

  const rate = checkRateLimit(`toast-${ip}`, 30, 60 * 1000);
  if (!rate.success) {
    return NextResponse.json({ success: false, error: "Cheers! Toast acknowledged." }, { status: 429 });
  }

  const current = getToastCount();
  const updated = current + 1;
  saveToastCount(updated);

  return NextResponse.json({ success: true, count: updated, message: "Cheers to Richy & Dr Roshini!" });
}
