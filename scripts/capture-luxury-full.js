const { execSync } = require('child_process');
const path = require('path');
const fs = require('fs');

const qaDir = path.join(__dirname, '..', 'qa', 'screenshots');
if (!fs.existsSync(qaDir)) {
  fs.mkdirSync(qaDir, { recursive: true });
}

const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

const captures = [
  { name: '01_envelope_screen', width: 1440, height: 900, url: 'http://localhost:3000' },
  { name: 'desktop_invitation', width: 1440, height: 1600, url: 'http://localhost:3000/?open=true#invitation' },
  { name: 'desktop_full', width: 1440, height: 9500, url: 'http://localhost:3000/?open=true' },
  { name: 'mobile_invitation', width: 390, height: 1400, url: 'http://localhost:3000/?open=true#invitation' },
  { name: 'mobile_full', width: 390, height: 9500, url: 'http://localhost:3000/?open=true' },
];

console.log('Capturing verified screenshots with virtual-time-budget...');

for (const cap of captures) {
  const outFile = path.join(qaDir, `${cap.name}.png`);
  // Use virtual time budget to allow framer-motion and Next.js hydrations to finish
  const cmd = `"${chromePath}" --headless=new --no-sandbox --disable-gpu --virtual-time-budget=6000 --run-all-compositor-stages-before-draw --window-size=${cap.width},${cap.height} --screenshot="${outFile}" "${cap.url}"`;
  try {
    execSync(cmd, { stdio: 'ignore' });
    if (fs.existsSync(outFile)) {
      const stats = fs.statSync(outFile);
      console.log(`✓ [${cap.name}] (${(stats.size / 1024).toFixed(1)} KB)`);
    } else {
      console.warn(`✗ File not created: ${cap.name}`);
    }
  } catch (err) {
    console.error(`Error on ${cap.name}:`, err.message);
  }
}

console.log('\nCaptures finished!');
