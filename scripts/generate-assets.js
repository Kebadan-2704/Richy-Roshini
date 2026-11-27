const fs = require('fs');
const path = require('path');

function createFloralCorner() {
  return `<svg width="240" height="240" viewBox="0 0 240 240" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 12C36 12 54 30 54 54C54 78 72 96 96 96" stroke="#C7A77B" stroke-width="1.5" stroke-linecap="round"/>
    <path d="M12 24C44 24 68 48 68 80C68 112 92 136 124 136" stroke="#DCC9E8" stroke-width="1.5" stroke-linecap="round"/>
    <circle cx="54" cy="54" r="8" fill="#F3ECF7" stroke="#A78BAE" stroke-width="1.5"/>
    <circle cx="96" cy="96" r="6" fill="#FAF7FC" stroke="#C7A77B" stroke-width="1.2"/>
    <path d="M48 50C48 40 54 36 60 42C66 48 62 56 52 56" fill="#DCC9E8" opacity="0.7"/>
    <path d="M22 18C28 14 36 16 38 24C40 32 30 36 24 30" fill="#E9DDF0" opacity="0.8"/>
    <circle cx="34" cy="40" r="3" fill="#C7A77B"/>
    <circle cx="70" cy="76" r="2.5" fill="#A78BAE"/>
    <circle cx="112" cy="116" r="3.5" fill="#C7A77B"/>
    <path d="M12 12L12 120M12 12L120 12" stroke="#C7A77B" stroke-width="1.5" stroke-dasharray="3 3"/>
  </svg>`;
}

function createMonogramSeal() {
  return `<svg width="200" height="200" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <radialGradient id="sealGrad" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#E9DDF0"/>
        <stop offset="70%" stop-color="#DCC9E8"/>
        <stop offset="100%" stop-color="#B595C7"/>
      </radialGradient>
      <linearGradient id="goldRim" x1="0" y1="0" x2="200" y2="200">
        <stop offset="0%" stop-color="#DFCCA9"/>
        <stop offset="50%" stop-color="#C7A77B"/>
        <stop offset="100%" stop-color="#917045"/>
      </linearGradient>
      <filter id="sealShadow" x="-20%" y="-20%" width="140%" height="140%">
        <feDropShadow dx="0" dy="6" stdDeviation="8" flood-color="#49364F" flood-opacity="0.25"/>
      </filter>
    </defs>
    <circle cx="100" cy="100" r="88" fill="url(#sealGrad)" filter="url(#sealShadow)"/>
    <circle cx="100" cy="100" r="82" stroke="url(#goldRim)" stroke-width="2.5" stroke-dasharray="4 2"/>
    <circle cx="100" cy="100" r="76" stroke="#49364F" stroke-width="0.8" opacity="0.4"/>
    <text x="100" y="94" font-family="'Great Vibes', cursive, 'Playfair Display', serif" font-size="44" font-weight="600" fill="#49364F" text-anchor="middle" dominant-baseline="middle">R &amp; R</text>
    <text x="100" y="130" font-family="'Cinzel', serif" font-size="11" letter-spacing="4" fill="#C7A77B" text-anchor="middle">28 . 01 . 2027</text>
  </svg>`;
}

function createDividerOrnament() {
  return `<svg width="320" height="32" viewBox="0 0 320 32" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M10 16H120M200 16H310" stroke="#C7A77B" stroke-width="1" stroke-linecap="round" opacity="0.6"/>
    <circle cx="120" cy="16" r="2.5" fill="#C7A77B"/>
    <circle cx="200" cy="16" r="2.5" fill="#C7A77B"/>
    <path d="M160 8C154 13 148 16 140 16C148 16 154 19 160 24C166 19 172 16 180 16C172 16 166 13 160 8Z" fill="#DCC9E8" stroke="#A78BAE" stroke-width="1"/>
    <circle cx="160" cy="16" r="3" fill="#C7A77B"/>
  </svg>`;
}

function createPlaceholderSvg(title, subtitle, category = "Portrait Placeholder", aspect = "3:4") {
  const isLandscape = aspect === "16:9" || aspect === "landscape";
  const width = isLandscape ? 800 : 600;
  const height = isLandscape ? 500 : 780;

  return `<svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="bgGrad" x1="0" y1="0" x2="${width}" y2="${height}">
        <stop offset="0%" stop-color="#FFFCFE"/>
        <stop offset="50%" stop-color="#F3ECF7"/>
        <stop offset="100%" stop-color="#E9DDF0"/>
      </linearGradient>
      <linearGradient id="borderGrad" x1="0" y1="0" x2="${width}" y2="${height}">
        <stop offset="0%" stop-color="#DFCCA9"/>
        <stop offset="50%" stop-color="#C7A77B"/>
        <stop offset="100%" stop-color="#A78BAE"/>
      </linearGradient>
      <pattern id="damask" width="60" height="60" patternUnits="userSpaceOnUse">
        <path d="M30 10C24 16 20 22 20 28C20 34 24 38 30 38C36 38 40 34 40 28C40 22 36 16 30 10Z" fill="#DCC9E8" fill-opacity="0.12"/>
      </pattern>
    </defs>
    
    <rect width="${width}" height="${height}" fill="url(#bgGrad)"/>
    <rect width="${width}" height="${height}" fill="url(#damask)"/>
    
    <!-- Outer Inset Border -->
    <rect x="24" y="24" width="${width - 48}" height="${height - 48}" rx="16" stroke="url(#borderGrad)" stroke-width="1.5" stroke-dasharray="6 3" fill="none"/>
    <rect x="32" y="32" width="${width - 64}" height="${height - 64}" rx="12" stroke="#49364F" stroke-width="0.75" stroke-opacity="0.2" fill="none"/>

    <!-- Corner Accents -->
    <circle cx="32" cy="32" r="5" fill="#C7A77B"/>
    <circle cx="${width - 32}" cy="32" r="5" fill="#C7A77B"/>
    <circle cx="32" cy="${height - 32}" r="5" fill="#C7A77B"/>
    <circle cx="${width - 32}" cy="${height - 32}" r="5" fill="#C7A77B"/>

    <!-- Central Aesthetic Composition -->
    <g transform="translate(${width / 2}, ${height / 2 - 40})">
      <!-- Wreath / Laurel -->
      <circle cx="0" cy="0" r="70" stroke="#C7A77B" stroke-width="1.5" stroke-dasharray="4 2" fill="#FAF7FC" fill-opacity="0.8"/>
      <circle cx="0" cy="0" r="58" stroke="#DCC9E8" stroke-width="1"/>
      <text x="0" y="10" font-family="'Great Vibes', cursive, serif" font-size="42" font-weight="600" fill="#49364F" text-anchor="middle">R &amp; R</text>
    </g>

    <!-- Content Labels -->
    <text x="${width / 2}" y="${height / 2 + 75}" font-family="'Cinzel', serif" font-size="12" letter-spacing="4" fill="#C7A77B" text-anchor="middle" font-weight="600">${category.toUpperCase()}</text>
    <text x="${width / 2}" y="${height / 2 + 105}" font-family="'Cormorant Garamond', Georgia, serif" font-size="24" font-weight="600" fill="#49364F" text-anchor="middle">${title}</text>
    <text x="${width / 2}" y="${height / 2 + 130}" font-family="'Inter', sans-serif" font-size="12" fill="#77717A" text-anchor="middle" letter-spacing="0.5">${subtitle}</text>
    <text x="${width / 2}" y="${height / 2 + 155}" font-family="'Inter', sans-serif" font-size="11" fill="#A78BAE" text-anchor="middle" font-style="italic">Pre-Wedding Photographs Coming Soon</text>
  </svg>`;
}

// Generate files
const publicDir = path.join(__dirname, '..', 'public');

// Decorations
fs.writeFileSync(path.join(publicDir, 'images', 'decorations', 'floral_corner.svg'), createFloralCorner());
fs.writeFileSync(path.join(publicDir, 'images', 'decorations', 'monogram_seal.svg'), createMonogramSeal());
fs.writeFileSync(path.join(publicDir, 'images', 'decorations', 'divider_ornament.svg'), createDividerOrnament());

// Hero & Couple
fs.writeFileSync(path.join(publicDir, 'images', 'couple', 'couple_hero.jpg'), createPlaceholderSvg("Richy & Dr Roshini", "Two hearts, one journey, blessed by God", "Couple Portrait", "portrait"));
fs.writeFileSync(path.join(publicDir, 'images', 'couple', 'groom.jpg'), createPlaceholderSvg("Richy John Samuel", "Senior Manager, Target", "The Groom", "portrait"));
fs.writeFileSync(path.join(publicDir, 'images', 'couple', 'bride.jpg'), createPlaceholderSvg("Dr Roshini", "Head of Dept – Physiotherapy, Kinder Trust", "The Bride", "portrait"));

// Venue
fs.writeFileSync(path.join(publicDir, 'images', 'venue', 'tkv_palani_mahal.jpg'), createPlaceholderSvg("TKV Palani Mahal", "Mettupalayam – Annur Road, Coimbatore", "The Wedding Venue", "landscape"));

// Gallery
for (let i = 1; i <= 6; i++) {
  const isLandscape = i === 2 || i === 5;
  fs.writeFileSync(
    path.join(publicDir, 'images', 'gallery', `photo_${i}.jpg`),
    createPlaceholderSvg(`Cherished Moment 0${i}`, "Pre-wedding memory in pastel elegance", `Gallery Capture 0${i}`, isLandscape ? "landscape" : "portrait")
  );
}

// Story
for (let i = 1; i <= 5; i++) {
  fs.writeFileSync(
    path.join(publicDir, 'images', 'gallery', `story_${i}.jpg`),
    createPlaceholderSvg(`Chapter 0${i} Memory`, "A beautiful milestone in our journey of love", `Milestone Chapter 0${i}`, "landscape")
  );
}

// OG image for WhatsApp / Social
fs.writeFileSync(
  path.join(publicDir, 'images', 'og-wedding-preview.jpg'),
  createPlaceholderSvg("Richy John Samuel & Dr Roshini", "Thursday, 28 January 2027 • TKV Palani Mahal, Coimbatore", "Wedding Invitation Preview", "landscape")
);

console.log('All aesthetic placeholder assets generated successfully.');
