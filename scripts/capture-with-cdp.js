const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');

const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const qaDir = path.join(__dirname, '..', 'qa', 'screenshots');

async function main() {
  console.log('Launching Chrome with remote debugging on port 9222...');
  const chromeProcess = spawn(chromePath, [
    '--headless=new',
    '--remote-debugging-port=9222',
    '--no-sandbox',
    '--disable-gpu',
    '--window-size=1440,1200',
    'about:blank',
  ]);

  // Wait 1.5s for Chrome to bind port 9222
  await new Promise((r) => setTimeout(r, 1500));

  // Get list of targets and pick the page target
  const listRes = await fetch('http://127.0.0.1:9222/json/list');
  const targets = await listRes.json();
  const pageTarget = targets.find((t) => t.type === 'page') || targets[0];
  console.log('Target found:', pageTarget.title, pageTarget.webSocketDebuggerUrl);

  const ws = new WebSocket(pageTarget.webSocketDebuggerUrl);

  let idCounter = 1;
  const pending = new Map();

  function send(method, params = {}) {
    return new Promise((resolve, reject) => {
      const id = idCounter++;
      pending.set(id, { resolve, reject });
      ws.send(JSON.stringify({ id, method, params }));
    });
  }

  await new Promise((resolve, reject) => {
    ws.onopen = resolve;
    ws.onerror = reject;
  });

  ws.onmessage = (event) => {
    const msg = JSON.parse(event.data);
    if (msg.id && pending.has(msg.id)) {
      const { resolve, reject } = pending.get(msg.id);
      pending.delete(msg.id);
      if (msg.error) {
        reject(new Error(msg.error.message));
      } else {
        resolve(msg.result);
      }
    }
  };

  // Enable Page & Runtime
  await send('Page.enable');
  await send('Runtime.enable');

  // Navigate to page with ?open=true
  console.log('Navigating to http://localhost:3000/?open=true...');
  await send('Page.navigate', { url: 'http://localhost:3000/?open=true' });

  // Wait 3 seconds for Next.js to hydrate and load
  await new Promise((r) => setTimeout(r, 3000));

  // Sections to capture
  const sections = [
    { name: '01_cinematic_envelope', selector: null, navigateUrl: 'http://localhost:3000' },
    { name: '02_hero_and_countdown', selector: 'header, #countdown', scrollY: 0 },
    { name: '03_formal_invitation_card', selector: '#invitation' },
    { name: '04_prayer_counter', selector: '#prayers' },
    { name: '05_love_story_chapters', selector: '#story' },
    { name: '06_photo_gallery', selector: '#gallery' },
    { name: '07_event_timeline', selector: '#event-details' },
    { name: '08_venue_palani_mahal', selector: '#venue' },
    { name: '09_grand_feast_menu', selector: '#feast' },
    { name: '10_travel_concierge', selector: '#travel' },
    { name: '11_dress_code_guide', selector: '#dress-code' },
    { name: '12_rsvp_and_pass', selector: '#rsvp' },
    { name: '13_wall_of_blessings', selector: '#blessings' },
  ];

  for (const sec of sections) {
    if (sec.navigateUrl) {
      await send('Page.navigate', { url: sec.navigateUrl });
      await new Promise((r) => setTimeout(r, 2000));
    } else {
      // If we previously navigated away, navigate back to ?open=true
      await send('Page.navigate', { url: 'http://localhost:3000/?open=true' });
      await new Promise((r) => setTimeout(r, 2000));

      if (sec.selector) {
        await send('Runtime.evaluate', {
          expression: `
            const el = document.querySelector('${sec.selector}');
            if (el) {
              el.scrollIntoView({ behavior: 'instant', block: 'start' });
            }
          `,
        });
        await new Promise((r) => setTimeout(r, 1200));
      }
    }

    const { data } = await send('Page.captureScreenshot', { format: 'png' });
    const buffer = Buffer.from(data, 'base64');
    const outFile = path.join(qaDir, `${sec.name}.png`);
    fs.writeFileSync(outFile, buffer);
    console.log(`✓ Captured [${sec.name}] (${(buffer.length / 1024).toFixed(1)} KB)`);
  }

  // Full page desktop screenshot
  console.log('Capturing full page desktop screenshot...');
  await send('Page.navigate', { url: 'http://localhost:3000/?open=true' });
  await new Promise((r) => setTimeout(r, 2500));
  const { data: fullData } = await send('Page.captureScreenshot', {
    format: 'png',
    captureBeyondViewport: true,
  });
  const fullBuffer = Buffer.from(fullData, 'base64');
  fs.writeFileSync(path.join(qaDir, 'desktop_full_master.png'), fullBuffer);
  console.log(`✓ Captured [desktop_full_master] (${(fullBuffer.length / 1024).toFixed(1)} KB)`);

  ws.close();
  chromeProcess.kill();
  console.log('\nAll verified screenshots captured successfully!');
}

main().catch(console.error);
