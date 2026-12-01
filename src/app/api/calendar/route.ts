import { NextRequest, NextResponse } from "next/server";
import { weddingData } from "@/config/weddingData";

export async function GET(request: NextRequest) {
  const siteUrl =
    process.env.NEXT_PUBLIC_SITE_URL?.trim() ||
    request.nextUrl.origin ||
    weddingData.seo.url;

  const icsLines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Richy and Roshini Wedding//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    "UID:richy-roshini-wedding-20270128@wedding-invitation",
    "DTSTAMP:20261201T000000Z",
    "DTSTART:20270128T113000Z",
    "DTEND:20270128T163000Z",
    "SUMMARY:Wedding Ceremony & Reception: Richy John Samuel & Roshini",
    "DESCRIPTION:With praise and thanksgiving to God\\, Richy John Samuel and Roshini cordially invite you to celebrate their holy matrimony followed by reception at TKV Palani Mahal\\, Coimbatore.",
    "LOCATION:TKV Palani Mahal\\, Mettupalayam - Annur Road\\, Pogalur/Belladi\\, Coimbatore district\\, Tamil Nadu 641301\\, India",
    `URL:${siteUrl}`,
    "STATUS:CONFIRMED",
    "BEGIN:VALARM",
    "TRIGGER:-P1D",
    "ACTION:DISPLAY",
    "DESCRIPTION:Tomorrow: Wedding of Richy & Roshini at TKV Palani Mahal!",
    "END:VALARM",
    "END:VEVENT",
    "END:VCALENDAR",
  ];

  return new NextResponse(icsLines.join("\r\n"), {
    status: 200,
    headers: {
      "Content-Type": "text/calendar; charset=utf-8",
      "Content-Disposition": 'attachment; filename="Richy-and-Roshini-Wedding-2027.ics"',
    },
  });
}
