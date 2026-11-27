const { execSync } = require('child_process');
const path = require('path');
const fs = require('fs');

const qaDir = path.join(__dirname, '..', 'qa', 'screenshots');
if (!fs.existsSync(qaDir)) {
  fs.mkdirSync(qaDir, { recursive: true });
}

const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

const viewports = [
  { name: '01_envelope_screen', width: 1440, height: 900, url: 'http://localhost:3000' },
  { name: '02_hero_and_countdown', width: 1440, height: 1200, url: 'http://localhost:3000/?open=true' },
  { name: '03_formal_invitation_card', width: 1440, height: 1600, url: 'http://localhost:3000/?open=true#invitation' },
  { name: '04_prayer_and_celebrations', width: 1440, height: 1400, url: 'http://localhost:3000/?open=true#prayers' },
  { name: '05_story_and_map', width: 1440, height: 1600, url: 'http://localhost:3000/?open=true#story' },
  { name: '06_photo_gallery', width: 1440, height: 1200, url: 'http://localhost:3000/?open=true#gallery' },
  { name: '07_timeline_and_venue', width: 1440, height: 1400, url: 'http://localhost:3000/?open=true#timeline' },
  { name: '08_feast_and_travel', width: 1440, height: 1400, url: 'http://localhost:3000/?open=true#feast' },
  { name: '09_concierge_and_keepsakes', width: 1440, height: 1400, url: 'http://localhost:3000/?open=true#concierge' },
  { name: '10_trivia_and_polls', width: 1440, height: 1400, url: 'http://localhost:3000/?open=true#trivia' },
  { name: '11_rsvp_and_pass', width: 1440, height: 1200, url: 'http://localhost:3000/?open=true#rsvp' },
  { name: '12_wall_of_blessings', width: 1440, height: 1400, url: 'http://localhost:3000/?open=true#blessings' },
  { name: '13_charity_and_footer', width: 1440, height: 1200, url: 'http://localhost:3000/?open=true#charity' },
  { name: 'mobile_hero_390px', width: 390, height: 844, url: 'http://localhost:3000/?open=true' },
  { name: 'mobile_invitation_390px', width: 390, height: 1200, url: 'http://localhost:3000/?open=true#invitation' },
];

console.log('Capturing section screenshots with Chrome Headless...');

for (const vp of viewports) {
  const outFile = path.join(qaDir, `${vp.name}.png`);
  const cmd = `"${chromePath}" --headless=new --no-sandbox --disable-gpu --screenshot="${outFile}" --window-size=${vp.width},${vp.height} "${vp.url}"`;
  try {
    execSync(cmd, { stdio: 'ignore' });
    if (fs.existsSync(outFile)) {
      const stats = fs.statSync(outFile);
      console.log(`✓ [${vp.name}] (${(stats.size / 1024).toFixed(1)} KB)`);
    } else {
      console.warn(`✗ File not created: ${vp.name}`);
    }
  } catch (err) {
    console.error(`Error on ${vp.name}:`, err.message);
  }
}

console.log('\nAll section screenshots captured in qa/screenshots/');
