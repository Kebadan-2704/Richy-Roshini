const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');

const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const artifactsDir = 'C:\\Users\\Keba\\.gemini\\antigravity\\brain\\a4d8840f-b0cb-4eab-b7a7-015a513b89a7\\screenshots';

async function main() {
  const chromeProcess = spawn(chromePath, [
    '--headless=new',
    '--remote-debugging-port=9222',
    '--no-sandbox',
    '--disable-gpu',
    '--window-size=1440,1100',
    'about:blank',
  ]);

  await new Promise((r) => setTimeout(r, 1500));
  const listRes = await fetch('http://127.0.0.1:9222/json/list');
  const targets = await listRes.json();
  const pageTarget = targets.find((t) => t.type === 'page') || targets[0];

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
      if (msg.error) reject(new Error(msg.error.message));
      else resolve(msg.result);
    }
  };

  await send('Page.enable');
  await send('Runtime.enable');

  await send('Page.navigate', { url: 'http://localhost:3000/?open=true' });
  await new Promise((r) => setTimeout(r, 3500));

  // Scroll to Then & Now
  await send('Runtime.evaluate', {
    expression: `
      const headings = Array.from(document.querySelectorAll('h3'));
      const thenNowH3 = headings.find(h => h.textContent.includes('Childhood Days to Holy Matrimony'));
      if (thenNowH3) {
        thenNowH3.parentElement.scrollIntoView({ behavior: 'instant', block: 'center' });
      }
    `,
  });
  await new Promise((r) => setTimeout(r, 1200));

  // Capture Mode 1: Two Roots (default 50% split)
  const { data: d1 } = await send('Page.captureScreenshot', { format: 'png' });
  fs.writeFileSync(path.join(artifactsDir, 'view_1_two_roots_split.png'), Buffer.from(d1, 'base64'));
  console.log('✓ Captured view_1_two_roots_split');

  // Switch to Richy's Journey
  await send('Runtime.evaluate', {
    expression: `
      const btns = Array.from(document.querySelectorAll('button'));
      const b = btns.find(el => el.textContent.includes("Richy's Journey"));
      if (b) b.click();
    `,
  });
  await new Promise((r) => setTimeout(r, 1000));
  const { data: d2 } = await send('Page.captureScreenshot', { format: 'png' });
  fs.writeFileSync(path.join(artifactsDir, 'view_2_richys_journey.png'), Buffer.from(d2, 'base64'));
  console.log('✓ Captured view_2_richys_journey');

  // Switch to The Groom & Bride
  await send('Runtime.evaluate', {
    expression: `
      const btns = Array.from(document.querySelectorAll('button'));
      const b = btns.find(el => el.textContent.includes("The Groom & Bride"));
      if (b) b.click();
    `,
  });
  await new Promise((r) => setTimeout(r, 1000));
  const { data: d3 } = await send('Page.captureScreenshot', { format: 'png' });
  fs.writeFileSync(path.join(artifactsDir, 'view_3_groom_and_bride.png'), Buffer.from(d3, 'base64'));
  console.log('✓ Captured view_3_groom_and_bride');

  ws.close();
  chromeProcess.kill();
  console.log('All 3 views captured successfully!');
}

main().catch(console.error);
