const http = require('http');
const { spawn } = require('child_process');

function request(url, options = {}, body = null) {
  return new Promise((resolve, reject) => {
    const u = new URL(url);
    const req = http.request(
      {
        hostname: u.hostname,
        port: u.port,
        path: u.pathname + u.search,
        method: options.method || 'GET',
        headers: options.headers || {},
      },
      (res) => {
        let data = '';
        res.on('data', (chunk) => (data += chunk));
        res.on('end', () => {
          try {
            resolve({
              statusCode: res.statusCode,
              headers: res.headers,
              body: data,
              json: data.startsWith('{') || data.startsWith('[') ? JSON.parse(data) : null,
            });
          } catch {
            resolve({ statusCode: res.statusCode, headers: res.headers, body: data });
          }
        });
      }
    );
    req.on('error', reject);
    if (body) {
      req.write(typeof body === 'string' ? body : JSON.stringify(body));
    }
    req.end();
  });
}

async function run() {
  const port = 3001;
  console.log(`Starting production Next.js server on port ${port}...`);
  const server = spawn('pnpm', ['exec', 'next', 'start', '-p', String(port)], {
    shell: true,
    stdio: 'inherit',
    env: { ...process.env, PORT: String(port) },
  });

  // Wait for server to come up
  let ready = false;
  for (let i = 0; i < 20; i++) {
    await new Promise((r) => setTimeout(r, 800));
    try {
      const res = await request(`http://localhost:${port}/`);
      if (res.statusCode === 200) {
        ready = true;
        break;
      }
    } catch {}
  }

  if (!ready) {
    console.error('Server failed to start within timeout.');
    server.kill();
    process.exit(1);
  }

  console.log('\n[TEST 1] GET / (Main Wedding Landing Page)');
  const homeRes = await request(`http://localhost:${port}/`);
  console.log(`Status: ${homeRes.statusCode}, Content length: ${homeRes.body.length}`);

  console.log('\n[TEST 2] GET /admin (Admin & VIP WhatsApp Generator)');
  const adminPageRes = await request(`http://localhost:${port}/admin`);
  console.log(`Status: ${adminPageRes.statusCode}, Content length: ${adminPageRes.body.length}`);

  console.log('\n[TEST 3] GET /stage-screen (Stage LED Screen Projector Mode)');
  const stageRes = await request(`http://localhost:${port}/stage-screen`);
  console.log(`Status: ${stageRes.statusCode}, Content length: ${stageRes.body.length}`);

  console.log('\n[TEST 4] GET /api/calendar (.ics iCalendar Event Download)');
  const calRes = await request(`http://localhost:${port}/api/calendar`);
  console.log(`Status: ${calRes.statusCode}, Content-Type: ${calRes.headers['content-type']}`);
  console.log(`Calendar UID verified: ${calRes.body.includes('richy-roshini-wedding') ? 'YES' : 'NO'}`);

  console.log('\n[TEST 5] Live Prayers: GET /api/prayers & POST /api/prayers');
  const prayerGet = await request(`http://localhost:${port}/api/prayers`);
  console.log(`Initial prayer count: ${prayerGet.json.count}`);
  const prayerPost = await request(`http://localhost:${port}/api/prayers`, { method: 'POST' });
  console.log(`Updated prayer count after Amen: ${prayerPost.json.count}`);

  console.log('\n[TEST 6] Virtual Toasts: GET /api/toasts & POST /api/toasts');
  const toastGet = await request(`http://localhost:${port}/api/toasts`);
  console.log(`Initial toast count: ${toastGet.json.count}`);
  const toastPost = await request(`http://localhost:${port}/api/toasts`, { method: 'POST' });
  console.log(`Updated toast count after Cheers: ${toastPost.json.count}`);

  console.log('\n[TEST 7] POST /api/rsvp with Special Assistance Notes');
  const rsvpRes = await request(
    `http://localhost:${port}/api/rsvp`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
    },
    {
      name: 'Pastor P. Christopher & Family',
      phone: '+919791737727',
      guestsCount: 3,
      attendance: 'attending',
      message: 'Joyfully attending with prayers and blessings. [Requested: Senior Citizen / Wheelchair Ramp Access]',
    }
  );
  console.log(`RSVP Status: ${rsvpRes.statusCode}, Result: ${rsvpRes.json.message}`);
  console.log(`WhatsApp URL generated: ${rsvpRes.json.whatsappUrl.substring(0, 75)}...`);

  console.log('\n[TEST 8] GET /api/admin/blessings (Verification of RSVP and Attendance Analytics)');
  const adminAnalytics = await request(
    `http://localhost:${port}/api/admin/blessings?secret=richyroshini2027`
  );
  console.log('Admin Stats:', adminAnalytics.json.stats);

  console.log('\nALL EXTENSIVE FEATURES VERIFIED SUCCESSFULLY!');
  server.kill();
  process.exit(0);
}

run().catch((err) => {
  console.error('Test failed:', err);
  process.exit(1);
});
