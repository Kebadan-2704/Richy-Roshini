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

  // Directly set input value to 0 and dispatch React synthetic event
  const result = await send('Runtime.evaluate', {
    expression: `
      (() => {
        const input = document.querySelector('input[type="range"]');
        if (!input) return 'no-input';
        const nativeInputValueSetter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value').set;
        nativeInputValueSetter.call(input, 0);
        input.dispatchEvent(new Event('input', { bubbles: true }));
        input.dispatchEvent(new Event('change', { bubbles: true }));
        return 'set-to-0';
      })()
    `,
  });
  console.log('Result of setting to 0:', result.result.value);

  await new Promise((r) => setTimeout(r, 1000));

  const { data: nowData } = await send('Page.captureScreenshot', { format: 'png' });
  fs.writeFileSync(path.join(artifactsDir, 'slider_now_couple.png'), Buffer.from(nowData, 'base64'));
  console.log('✓ Captured slider_now_couple');

  ws.close();
  chromeProcess.kill();
}

main().catch(console.error);
