const fs = require('fs');
const path = require('path');

const rootDir = path.join(__dirname, '..');
const photosDir = path.join(rootDir, 'Photos');
const publicDir = path.join(rootDir, 'public', 'images');

// Ensure target directories exist
const dirs = [
  path.join(publicDir, 'couple'),
  path.join(publicDir, 'gallery'),
  path.join(publicDir, 'venue'),
  path.join(publicDir, 'pastors'),
];

for (const dir of dirs) {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
}

console.log('Copying real photos from Photos/ directory...');

const copyMap = [
  // 1. Couple Hero & Profiles
  { src: 'Couple/Couple 2.jpeg', dest: 'couple/couple_hero.jpg' },
  { src: 'Couple/Richy.jpeg', dest: 'couple/groom.jpg' },
  { src: 'Couple/Roshini.png', dest: 'couple/bride.png' },
  { src: 'Couple/Roshini.png', dest: 'couple/bride.jpg' },

  // 2. Photo Gallery
  { src: 'Couple/Couple 1.jpeg', dest: 'gallery/photo_1.jpg' },
  { src: 'Couple/Couple 2.jpeg', dest: 'gallery/photo_2.jpg' },
  { src: 'Couple/Richy.jpeg', dest: 'gallery/photo_3.jpg' },
  { src: 'Couple/Roshini.png', dest: 'gallery/photo_4.png' },
  { src: 'Couple/Roshini.png', dest: 'gallery/photo_4.jpg' },
  { src: 'Couple/Bride Child.png', dest: 'gallery/photo_5.png' },
  { src: 'Couple/Bride Child.png', dest: 'gallery/photo_5.jpg' },
  { src: 'Couple/Groom.jpeg', dest: 'gallery/photo_6.jpg' },

  // 3. Love Story Chapters
  { src: 'Couple/Bride Child.png', dest: 'gallery/story_1.png' },
  { src: 'Couple/Bride Child.png', dest: 'gallery/story_1.jpg' },
  { src: 'Couple/Groom.jpeg', dest: 'gallery/story_2.jpg' },
  { src: 'Couple/Roshini.png', dest: 'gallery/story_3.png' },
  { src: 'Couple/Roshini.png', dest: 'gallery/story_3.jpg' },
  { src: 'Couple/Couple 1.jpeg', dest: 'gallery/story_4.jpg' },
  { src: 'Couple/Couple 2.jpeg', dest: 'gallery/story_5.jpg' },

  // 4. Pastors & Officiants
  { src: 'Pastor/Vasanth.jpeg', dest: 'pastors/rev_vasanth.jpg' },
  { src: 'Pastor/Chrsitoper.jpeg', dest: 'pastors/pastor_christopher.jpg' },
];

for (const item of copyMap) {
  const sourcePath = path.join(photosDir, item.src);
  const destPath = path.join(publicDir, item.dest);
  if (fs.existsSync(sourcePath)) {
    fs.copyFileSync(sourcePath, destPath);
    const stats = fs.statSync(destPath);
    console.log(`✓ Copied ${item.src} -> images/${item.dest} (${(stats.size / 1024).toFixed(1)} KB)`);
  } else {
    console.warn(`✗ Missing source file: ${sourcePath}`);
  }
}

// Generate Social Share OG Preview Card
// Also copy Couple 2 as og-wedding-preview.jpg
const heroSource = path.join(photosDir, 'Couple', 'Couple 2.jpeg');
if (fs.existsSync(heroSource)) {
  fs.copyFileSync(heroSource, path.join(publicDir, 'og-wedding-preview.jpg'));
  console.log(`✓ Copied Couple 2.jpeg -> images/og-wedding-preview.jpg`);
}

console.log('\nAll real photographs successfully integrated into public/images/!');
