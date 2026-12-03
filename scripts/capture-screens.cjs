const { execFile } = require('child_process');
const fs = require('fs');
const path = require('path');
const os = require('os');

const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const tempDir = path.join(os.tmpdir(), 'navpankh-chrome-' + Date.now());

const screenshots = [
  { name: 'desktop-1280.png', width: 1280, height: 900 },
  { name: 'tablet-900.png', width: 900, height: 1000 },
  { name: 'mobile-390.png', width: 390, height: 844 },
];

async function capture() {
  fs.mkdirSync(tempDir, { recursive: true });

  for (const s of screenshots) {
    const outFile = path.join(__dirname, '..', s.name);
    const args = [
      '--headless=new',
      '--no-sandbox',
      '--disable-gpu',
      `--user-data-dir=${tempDir}`,
      `--window-size=${s.width},${s.height}`,
      `--screenshot=${outFile}`,
      'http://localhost:3000',
    ];

    console.log(`Capturing ${s.name} (${s.width}x${s.height})...`);
    await new Promise((resolve, reject) => {
      execFile(chromePath, args, (err) => {
        if (err) console.error(`Error capturing ${s.name}:`, err.message);
        resolve();
      });
    });

    if (fs.existsSync(outFile)) {
      const stats = fs.statSync(outFile);
      console.log(`✓ ${s.name} created (${stats.size} bytes)`);
    } else {
      console.log(`✗ ${s.name} not found`);
    }
  }

  // Clean up
  try {
    fs.rmSync(tempDir, { recursive: true, force: true });
  } catch {}
}

capture();
