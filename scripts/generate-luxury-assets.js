const fs = require('fs');
const path = require('path');

const decDir = path.join(__dirname, '..', 'public', 'images', 'decorations');
if (!fs.existsSync(decDir)) {
  fs.mkdirSync(decDir, { recursive: true });
}

// 1. Royal Floral Corner Ornament (Rich botanical roses, lavender sprigs, gold leaves, filigree)
const royalFloralCorner = `<svg width="360" height="360" viewBox="0 0 360 360" fill="none" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="goldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#C7A77B" />
      <stop offset="50%" stop-color="#DFCCA9" />
      <stop offset="100%" stop-color="#9E7D4E" />
    </linearGradient>
    <linearGradient id="lilacGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#E9DDF0" />
      <stop offset="50%" stop-color="#DCC9E8" />
      <stop offset="100%" stop-color="#B89BCA" />
    </linearGradient>
    <linearGradient id="roseGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#FFF5FA" />
      <stop offset="50%" stop-color="#E9DDF0" />
      <stop offset="100%" stop-color="#D3B8E2" />
    </linearGradient>
    <filter id="softGlow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="3" result="blur" />
      <feComposite in="SourceGraphic" in2="blur" operator="over" />
    </filter>
  </defs>

  <!-- Baroque Gold Filigree Corner Scroll -->
  <path d="M12 12 C60 12, 110 35, 140 80 C165 118, 180 170, 180 230" stroke="url(#goldGrad)" stroke-width="2" stroke-linecap="round" fill="none" />
  <path d="M12 12 C12 60, 35 110, 80 140 C118 165, 170 180, 230 180" stroke="url(#goldGrad)" stroke-width="2" stroke-linecap="round" fill="none" />
  <path d="M16 16 C55 16, 95 38, 120 75" stroke="url(#goldGrad)" stroke-width="1.2" stroke-dasharray="4 4" fill="none" opacity="0.8" />
  <path d="M16 16 C16 55, 38 95, 75 120" stroke="url(#goldGrad)" stroke-width="1.2" stroke-dasharray="4 4" fill="none" opacity="0.8" />

  <!-- Corner Crest Medallion -->
  <circle cx="28" cy="28" r="14" fill="#FFFCFE" stroke="url(#goldGrad)" stroke-width="1.5" />
  <circle cx="28" cy="28" r="8" fill="url(#goldGrad)" opacity="0.3" />
  <path d="M28 20 L28 36 M20 28 L36 28" stroke="url(#goldGrad)" stroke-width="1.5" stroke-linecap="round" />

  <!-- Botanical Vine Swirls -->
  <path d="M40 30 Q70 20 95 45 T140 70 T190 75" fill="none" stroke="url(#goldGrad)" stroke-width="1.5" />
  <path d="M30 40 Q20 70 45 95 T70 140 T75 190" fill="none" stroke="url(#goldGrad)" stroke-width="1.5" />

  <!-- Champagne Gold Leaves -->
  <path d="M70 28 C75 15, 90 20, 85 35 C80 45, 68 40, 70 28 Z" fill="url(#goldGrad)" opacity="0.85" />
  <path d="M28 70 C15 75, 20 90, 35 85 C45 80, 40 68, 28 70 Z" fill="url(#goldGrad)" opacity="0.85" />
  <path d="M105 50 C118 40, 130 52, 120 65 C110 75, 100 62, 105 50 Z" fill="url(#goldGrad)" opacity="0.8" />
  <path d="M50 105 C40 118, 52 130, 65 120 C75 110, 62 100, 50 105 Z" fill="url(#goldGrad)" opacity="0.8" />
  <path d="M150 90 C165 80, 175 95, 162 108 C150 118, 140 102, 150 90 Z" fill="url(#goldGrad)" opacity="0.75" />
  <path d="M90 150 C80 165, 95 175, 108 162 C118 150, 102 140, 90 150 Z" fill="url(#goldGrad)" opacity="0.75" />

  <!-- Lush Watercolor Rose (Center Main Flower) -->
  <g transform="translate(62, 62)">
    <circle cx="0" cy="0" r="32" fill="url(#roseGrad)" filter="url(#softGlow)" />
    <!-- Outer Petals -->
    <path d="M-28 -8 C-35 -24, -12 -38, 8 -30 C28 -22, 35 5, 20 22 C5 38, -22 32, -28 12 Z" fill="#DCC9E8" opacity="0.85" />
    <!-- Mid Petals -->
    <path d="M-20 -15 C-12 -28, 15 -25, 22 -10 C28 5, 15 22, -5 20 C-22 18, -25 -2, -20 -15 Z" fill="#E9DDF0" opacity="0.95" />
    <path d="M-12 -8 C-5 -18, 14 -15, 16 -4 C18 8, 8 16, -4 14 C-14 12, -16 2, -12 -8 Z" fill="#FFF5FA" />
    <!-- Center Rosebud Core -->
    <circle cx="0" cy="0" r="7" fill="url(#goldGrad)" />
    <path d="M-4 -3 Q0 -7 4 -3 Q7 2 2 5 Q-3 7 -4 1 Z" fill="#9E7D4E" />
  </g>

  <!-- Secondary Lilac Blossom (Right) -->
  <g transform="translate(142, 54)">
    <circle cx="0" cy="0" r="20" fill="url(#lilacGrad)" opacity="0.9" />
    <path d="M-14 -12 C-6 -22, 14 -18, 16 -6 C18 6, 6 16, -6 14 C-16 12, -18 -2, -14 -12 Z" fill="#FFF8FE" opacity="0.9" />
    <circle cx="0" cy="0" r="5" fill="url(#goldGrad)" />
  </g>

  <!-- Secondary Lilac Blossom (Bottom) -->
  <g transform="translate(54, 142)">
    <circle cx="0" cy="0" r="20" fill="url(#lilacGrad)" opacity="0.9" />
    <path d="M-12 -14 C-2 -22, 18 -14, 16 -2 C14 10, 4 18, -8 14 C-18 10, -18 -4, -12 -14 Z" fill="#FFF8FE" opacity="0.9" />
    <circle cx="0" cy="0" r="5" fill="url(#goldGrad)" />
  </g>

  <!-- Jasmine Star Florets -->
  <g transform="translate(112, 112)">
    <path d="M0 -10 L2 -3 L9 -3 L4 1 L6 8 L0 4 L-6 8 L-4 1 L-9 -3 L-2 -3 Z" fill="#FFFCFE" stroke="url(#goldGrad)" stroke-width="0.8" />
  </g>
  <g transform="translate(185, 65)">
    <path d="M0 -8 L2 -2 L8 -2 L3 1 L5 7 L0 3 L-5 7 L-3 1 L-8 -2 L-2 -2 Z" fill="#FFFCFE" stroke="url(#goldGrad)" stroke-width="0.8" />
  </g>
  <g transform="translate(65, 185)">
    <path d="M0 -8 L2 -2 L8 -2 L3 1 L5 7 L0 3 L-5 7 L-3 1 L-8 -2 L-2 -2 Z" fill="#FFFCFE" stroke="url(#goldGrad)" stroke-width="0.8" />
  </g>

  <!-- Pearl & Gold Accent Beads -->
  <circle cx="165" cy="40" r="3" fill="url(#goldGrad)" />
  <circle cx="40" cy="165" r="3" fill="url(#goldGrad)" />
  <circle cx="130" cy="85" r="2.5" fill="#C7A77B" />
  <circle cx="85" cy="130" r="2.5" fill="#C7A77B" />
  <circle cx="210" cy="78" r="2" fill="url(#goldGrad)" />
  <circle cx="78" cy="210" r="2" fill="url(#goldGrad)" />
</svg>`;

fs.writeFileSync(path.join(decDir, 'royal_floral_corner.svg'), royalFloralCorner);

// 2. Ornate Royal Filigree Divider
const royalDivider = `<svg width="800" height="70" viewBox="0 0 800 70" fill="none" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="divGold" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#C7A77B" stop-opacity="0" />
      <stop offset="20%" stop-color="#C7A77B" stop-opacity="0.6" />
      <stop offset="50%" stop-color="#EAD5B5" stop-opacity="1" />
      <stop offset="80%" stop-color="#C7A77B" stop-opacity="0.6" />
      <stop offset="100%" stop-color="#C7A77B" stop-opacity="0" />
    </linearGradient>
  </defs>
  <!-- Center Medallion Flourish -->
  <path d="M100 35 H350 M450 35 H700" stroke="url(#divGold)" stroke-width="1.5" stroke-linecap="round" />
  <path d="M160 30 H345 M455 30 H640" stroke="url(#divGold)" stroke-width="0.8" stroke-dasharray="3 3" opacity="0.6" />

  <g transform="translate(400, 35)">
    <!-- Central Christian Cross & Floral Heart -->
    <circle cx="0" cy="0" r="16" fill="#FFFCFE" stroke="#C7A77B" stroke-width="1.5" />
    <circle cx="0" cy="0" r="13" fill="#FBF7FD" />
    <path d="M0 -8 L0 8 M-6 -3 L6 -3" stroke="#9E7D4E" stroke-width="1.8" stroke-linecap="round" />
    <!-- Winged flourishes -->
    <path d="M-18 -2 C-30 -14, -45 5, -24 10 C-36 12, -40 2, -28 -5" stroke="#C7A77B" stroke-width="1.2" fill="none" />
    <path d="M18 -2 C30 -14, 45 5, 24 10 C36 12, 40 2, 28 -5" stroke="#C7A77B" stroke-width="1.2" fill="none" />
    <circle cx="-38" cy="4" r="2" fill="#C7A77B" />
    <circle cx="38" cy="4" r="2" fill="#C7A77B" />
  </g>
</svg>`;

fs.writeFileSync(path.join(decDir, 'royal_divider.svg'), royalDivider);

console.log('Luxury SVG assets successfully generated in public/images/decorations/');
