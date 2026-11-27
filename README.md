# Richy John Samuel & Dr Roshini — Luxury Digital Wedding Invitation Website

A bespoke, production-ready digital wedding invitation website crafted for **Richy John Samuel & Dr Roshini** for their wedding on **Thursday, 28 January 2027** at **TKV Palani Mahal, Coimbatore**.

Built around the visual direction: **Pastel Lilac × Romantic Elegance × Modern Luxury**.

---

## 🌸 Authoritative Wedding Details

- **Groom:** Richy John Samuel *(Senior Manager, Target)*
- **Groom's Parents:** Mr. Ebenezer Nehamiah A *(Retd HM)* & Mrs. Daisy Rani A *(Teacher, CCMAGGHS School, Coimbatore)*
- **Bride:** Dr Roshini *(Head of Department – Physiotherapy, Kinder Trust)*
- **Bride's Parents:** Daughter of Mr. Loganathan R & Mrs. Kumudha L, Coonoor
- **Date:** Thursday, 28 January 2027
- **Time:** 5:00 PM onwards (IST, UTC+05:30)
- **Venue:** TKV Palani Mahal, Mettupalayam – Annur Road, Pogalur/Belladi, Coimbatore district, Tamil Nadu, India
- **Solemnized by:** Rev. Vasanth Sathyanathan *(Trinity Prayer House, Madukkarai)*
- **In the presence of:** Pastor P. Christopher *(Miracle AG Church, Wellington)*
- **Followed by:** Reception at the same premises
- **With best compliments from:** Lydia Grace Priscilla - Shajar Stelin & Dr. Keran Susan
- **RSVP WhatsApp:** `+91 97917 37727`

---

## ✨ Features & User Experience

1. **Cinematic Opening Experience (`EnvelopeOpening.tsx`):**
   - 3D perspective fold opening animation mimicking a luxury physical wedding envelope.
   - Monogram seal debossed with "R & R" and wedding date.
   - Gentle floating lilac petals with subtle ambient lighting.
   - Respectful audio trigger & instant bypass option for accessibility.

2. **Recreated Printed Invitation Card (`WeddingInvitation.tsx`):**
   - Faithful recreation of the family's physical printed invitation card in pure HTML & Tailwind typography.
   - Inset gold-foil dashed border, corner floral filigrees, and Christian family wording.
   - Modal viewer allowing guests to inspect the original printed card scan.

3. **Live Countdown Experience (`Countdown.tsx`):**
   - Real-time countdown calculating remaining time to 28 January 2027, 5:00 PM IST.
   - Day / Hour / Minute / Second cards with smooth numerical transitions.
   - Contextual wedding-day message when the date arrives.

4. **Our Love Story Timeline (`LoveStory.tsx`):**
   - Intimate timeline ("Every Love Story Is Beautiful, But Ours Is Our Favourite").
   - 5 editable chapters with milestones easily configurable in `src/config/weddingData.ts`.

5. **Pre-Wedding Photography Gallery (`PhotoGallery.tsx`):**
   - Editorial asymmetrical and masonry photography layout.
   - Interactive Lightbox with keyboard navigation (Esc, Arrow keys), swipe indicators, and captions.
   - Pre-configured asset pipeline ready for direct image swap once real photos are provided.

6. **Order of Celebration (`EventTimeline.tsx`):**
   - Ceremony, Felicitation & Reception, and Traditional Festive Feast cards with icons.

7. **Venue & Google Maps Integration (`VenueSection.tsx`):**
   - Verified location at TKV Palani Mahal, Mettupalayam - Annur Road.
   - Embedded interactive Google Map, "Get Directions", "Open in Maps", and 1-click "Copy Address" with toast feedback.
   - Highlights AC hall, lift/wheelchair accessibility, and spacious parking.

8. **RSVP Attendance System (`RSVPForm.tsx`):**
   - Attendance choice (Joyfully Accepting / Regretfully Declining), guest count selector, name, phone, and optional message.
   - Instant pre-formatted WhatsApp chat redirection directly to `+91 97917 37727`.
   - Simultaneous backend persistence to secure server storage so RSVPs are never lost.
   - Festive confetti burst upon acceptance.

9. **Wall of Blessings (`WallOfBlessings.tsx`):**
   - Public interactive guestbook where friends, relatives, and colleagues submit prayers and blessings.
   - Rate limiting and input sanitization to prevent spam or XSS.
   - Moderation queue (`pending` status) ensuring only approved blessings appear on the public wall.

10. **Admin Moderation Portal (`/admin`):**
    - Private passcode-protected dashboard (`richyroshini2027`).
    - One-click approval / rejection / deletion of blessings.
    - Full RSVP review table with 1-click **Export to CSV** for catering and seating arrangements.

11. **Music Player (`MusicPlayer.tsx`):**
    - Floating music player widget with play/pause, volume control, mute/unmute, and animated visualizer waves.
    - Configured for "A Thousand Years" with non-intrusive voluntary activation.

12. **Social Sharing & WhatsApp Previews (`ShareModal.tsx`):**
    - Open Graph metadata and dedicated social sharing image (`/images/og-wedding-preview.jpg`).
    - Native mobile share sheet support and WhatsApp share link with prefilled invitation message.

---

## 🛠️ Technology Stack

- **Framework:** Next.js 14 (App Router)
- **UI Library:** React 18, TypeScript
- **Styling:** Tailwind CSS with custom Pastel Lilac & Champagne Gold design system tokens
- **Animations:** Framer Motion
- **Icons:** Lucide React
- **Celebrations:** Canvas Confetti
- **Storage / Backend:** Dual-mode persistence (Local JSON zero-config engine + Supabase PostgreSQL Cloud ready)

---

## 📁 Project Structure

```text
├── public/
│   ├── audio/
│   │   └── invitation_preview.mp3    # Family reference / "A Thousand Years" preview audio
│   ├── images/
│   │   ├── couple/                   # Replaceable couple portraits
│   │   ├── gallery/                  # Pre-wedding photo gallery captures
│   │   ├── venue/                    # TKV Palani Mahal venue imagery
│   │   ├── decorations/              # Floral corners, monogram seals, ornamental dividers
│   │   ├── invitation_original.jpg   # Scanned physical wedding invitation card
│   │   └── og-wedding-preview.jpg    # Social & WhatsApp preview banner
│   └── favicon.ico
├── src/
│   ├── app/
│   │   ├── admin/page.tsx            # Passcode-protected Moderation Portal
│   │   ├── api/
│   │   │   ├── admin/blessings/      # Admin API for moderation
│   │   │   ├── blessings/            # Public blessings submission & wall API
│   │   │   └── rsvp/                 # RSVP submission & WhatsApp format API
│   │   ├── globals.css               # Luxury design tokens, fonts, and glassmorphism
│   │   ├── layout.tsx                # Metadata, fonts, and Open Graph tags
│   │   └── page.tsx                  # Main cinematic landing page experience
│   ├── components/                   # Modular UI components
│   ├── config/
│   │   └── weddingData.ts            # Centralized configuration for all names, dates, & texts
│   └── lib/
│       ├── sanitizer.ts              # XSS sanitization & IP rate limiting
│       └── storage.ts                # Dual-layer storage (Local JSON + Supabase)
├── supabase/
│   └── schema.sql                    # Production Supabase PostgreSQL schema & RLS policies
├── data/                             # Server-side persistent storage files (blessings.json, rsvps.json)
└── package.json
```

---

## 🚀 Running the Project Locally

```bash
# 1. Install dependencies
pnpm install

# 2. Run development server
pnpm run dev

# 3. Open in browser
http://localhost:3000

# 4. Open Admin Portal
http://localhost:3000/admin (Default passcode: richyroshini2027)
```

---

## ☁️ Deployment Instructions (e.g. Vercel)

1. Push this repository to GitHub or GitLab.
2. Import the project into **Vercel** (`https://vercel.com`).
3. Set Environment Variables in Vercel project settings:
   - `ADMIN_PASSWORD`: Your chosen admin secret (e.g. `richyroshini2027`).
   - *(Optional)* `NEXT_PUBLIC_SUPABASE_URL`: Your Supabase Project URL.
   - *(Optional)* `NEXT_PUBLIC_SUPABASE_ANON_KEY`: Your Supabase Anon Key.
   - *(Optional)* `SUPABASE_SERVICE_ROLE_KEY`: Your Supabase Service Role Key.
4. Deploy! Vercel will build the production output automatically.

---

## 🖼️ How to Swap Pre-Wedding Photographs

When the couple provides their official photography:
1. Copy the portrait image to `public/images/couple/couple_hero.jpg`.
2. Copy the gallery photographs to `public/images/gallery/photo_1.jpg` through `photo_6.jpg`.
3. To customize captions or add more photos, simply edit `src/config/weddingData.ts`!
