import { NextResponse } from "next/server";
import { weddingData } from "@/config/weddingData";

export async function GET() {
  // Calendar event in iCalendar format (.ics)
  // Date: 28 January 2027, 5:00 PM IST (2027-01-28 17:00:00 IST = 2027-01-28 11:30:00 UTC)
  // Duration: 5 hours (until 10:00 PM IST = 16:30:00 UTC)
  const icsContent = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Richy and Roshini Wedding//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    "UID:richy-roshini-wedding-20270128@richy-roshini.wedding",
    "DTSTAMP:20261120T120000Z",
    "DTSTART:20270128T113000Z",
    "DTEND:20270128T163000Z",
    `SUMMARY:Wedding Ceremony & Reception: ${weddingData.couple.groom.fullName} & ${weddingData.couple.bride.fullName}`,
    `DESCRIPTION:With praise and thanksgiving to God\\, Richy John Samuel and Dr Roshini cordially solicit your esteemed presence and prayers at their holy matrimony and reception at TKV Palani Mahal\\, Coimbatore.`,
    `LOCATION:${weddingData.event.venue.fullAddress}`,
    `URL:${weddingData.seo.url}`,
    "STATUS:CONFIRMED",
    "BEGIN:VALARM",
    "TRIGGER:-P1D",
    "DESCRIPTION:Reminder: Richy & Roshini Wedding Tomorrow at 5:00 PM",
    "ACTION:DISPLAY",
    "END:VALARM",
    "BEGIN:VALARM",
    "TRIGGER:-PT2H",
    "DESCRIPTION:Reminder: Richy & Roshini Wedding in 2 hours at TKV Palani Mahal",
    "ACTION:DISPLAY",
    "END:VALARM",
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");

  return new NextResponse(icsContent, {
    status: 200,
    headers: {
      "Content-Type": "text/calendar; charset=utf-8",
      "Content-Disposition": 'attachment; filename="Richy_Roshini_Wedding_28Jan2027.ics"',
    },
  });
}
