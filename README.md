# Richy John Samuel & Roshini — Digital Wedding Invitation

A Next.js 14 digital wedding invitation website crafted for **Richy John Samuel & Roshini** for their Holy Matrimony on **Thursday, 28 January 2027 at 5:00 PM IST**, hosted at **TKV Palani Mahal, Coimbatore**.

---

## Wedding Details

- **Bride & Groom:** Richy John Samuel & Roshini
- **Date & Time:** Thursday, 28 January 2027 • 5:00 PM onwards IST
- **Venue:** TKV Palani Mahal, Mettupalayam – Annur Road, Pogalur / Belladi, Coimbatore District, Tamil Nadu 641301, India
- **Solemnized by:** Rev. Vasanth Sathyanathan *(Trinity Prayer House, Madukkarai)*
- **In the presence of:** Pastor P. Christopher *(Miracle AG Church, Wellington)*
- **Reception:** Followed immediately at the same hall

---

## Core Architecture

- **Framework:** Next.js 14 (App Router), React 18, TypeScript (`strict`), Tailwind CSS
- **Routes:**
  - `/` — Invitation homepage (Hero, Countdown & Calendar Sync, Our Story, Two Roots Transition, Program & Pastors, Venue Map & Directions, Guest Assistance, Attire Guide, Wall of Blessings, Photo Gallery, Scriptures, Family)
  - `/admin` — HttpOnly cookie session portal (`noindex`) for moderating blessings and creating VIP WhatsApp invitation links
  - `/stage-screen` — Reception projector screen (`noindex`) with offline-generated QR code & live approved prayers
  - `/robots.txt` & `/sitemap.xml` — Dynamic SEO directives
- **Wall of Blessings Persistence (`src/lib/storage.ts`):**
  1. **Firebase Cloud Firestore (Primary)** — Uses `FIREBASE_PROJECT_ID` + Service Account credentials (`FIREBASE_CLIENT_EMAIL` & `FIREBASE_PRIVATE_KEY` or `FIREBASE_SERVICE_ACCOUNT_KEY`) or Web API key (`NEXT_PUBLIC_FIREBASE_API_KEY`) via Firestore REST API. Security rules are documented in `firestore.rules`.
  2. **Supabase PostgreSQL (Optional Fallback)** — Server `SUPABASE_SERVICE_ROLE_KEY` scoped via hardened `supabase/schema.sql`.
  3. **Atomic Local JSON Fallback** — Zero-config pre-seeded `data/blessings.json` with mutex-serialized atomic writes for local preview.

---

## Environment Setup

Copy `.env.local.example` to `.env.local` and configure required variables:

```bash
# Required: Set a strong secret (>= 12 chars) for /admin sign-in
ADMIN_PASSWORD=<your-strong-secret>

# Primary Cloud Storage: Firebase Cloud Firestore
FIREBASE_PROJECT_ID=
FIREBASE_CLIENT_EMAIL=
FIREBASE_PRIVATE_KEY=
```

*(Never commit `.env.local` or share `ADMIN_PASSWORD` in source control.)*

---

## Local Development & Verification

```bash
pnpm install
pnpm run lint
pnpm run build
pnpm run start
```
