const { execFile } = require('child_process');
const fs = require('fs');
const path = require('path');

const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function capture() {
  const child = execFile(chromePath, [
    '--headless=new',
    '--remote-debugging-port=9224',
    '--no-sandbox',
    '--disable-gpu',
    'http://localhost:3000',
  ]);

  await sleep(2500);

  try {
    const listRes = await fetch('http://127.0.0.1:9224/json');
    const tabs = await listRes.json();
    const tab = tabs.find((t) => t.url.includes('3000'));
    if (!tab) {
      console.log('No tab found');
      child.kill();
      return;
    }

    const ws = new WebSocket(tab.webSocketDebuggerUrl);

    let msgId = 1;
    const callbacks = new Map();

    ws.onmessage = (event) => {
      const data = JSON.parse(event.data);
      if (data.id && callbacks.has(data.id)) {
        callbacks.get(data.id)(data);
        callbacks.delete(data.id);
      }
    };

    function send(method, params = {}) {
      return new Promise((resolve) => {
        const id = msgId++;
        callbacks.set(id, resolve);
        ws.send(JSON.stringify({ id, method, params }));
      });
    }

    await new Promise((resolve) => (ws.onopen = resolve));

    // Helper to evaluate JS in page
    async function evaluate(expression) {
      const res = await send('Runtime.evaluate', { expression, returnByValue: true });
      return res.result?.result?.value;
    }

    // Helper to set viewport
    async function setViewport(width, height) {
      await send('Emulation.setDeviceMetricsOverride', {
        width,
        height,
        deviceScaleFactor: 1,
        mobile: width < 760,
      });
    }

    // Helper to take screenshot
    async function takeScreenshot(fileName) {
      await sleep(400);
      const res = await send('Page.captureScreenshot', { format: 'png' });
      if (res.result?.data) {
        fs.writeFileSync(path.join(__dirname, '..', fileName), Buffer.from(res.result.data, 'base64'));
        console.log(`✓ Saved ${fileName}`);
      }
    }

    // 1. Desktop Light (1280px)
    console.log('1. Capturing Desktop Light (1280x900)...');
    await setViewport(1280, 900);
    await evaluate(`(() => {
      localStorage.setItem('navpankh_dark_mode', 'false');
      localStorage.setItem('navpankh_high_contrast', 'false');
      document.documentElement.classList.remove('dark', 'high-contrast-mode');
    })()`);
    await sleep(200);
    await takeScreenshot('desktop-1280-light.png');

    // 2. Desktop Dark (1280px)
    console.log('2. Capturing Desktop Dark (1280x900)...');
    await evaluate(`(() => {
      localStorage.setItem('navpankh_dark_mode', 'true');
      document.documentElement.classList.add('dark');
    })()`);
    await sleep(200);
    await takeScreenshot('desktop-1280-dark.png');

    // 3. Tablet Light (900px)
    console.log('3. Capturing Tablet Light (900x1000)...');
    await setViewport(900, 1000);
    await evaluate(`(() => {
      localStorage.setItem('navpankh_dark_mode', 'false');
      document.documentElement.classList.remove('dark');
    })()`);
    await sleep(200);
    await takeScreenshot('tablet-900-light.png');

    // 4. Mobile Light (390px)
    console.log('4. Capturing Mobile Light (390x844)...');
    await setViewport(390, 844);
    await takeScreenshot('mobile-390-light.png');

    // 5. Mobile Dark (390px)
    console.log('5. Capturing Mobile Dark (390x844)...');
    await evaluate(`(() => {
      localStorage.setItem('navpankh_dark_mode', 'true');
      document.documentElement.classList.add('dark');
    })()`);
    await sleep(200);
    await takeScreenshot('mobile-390-dark.png');

    // 6. Desktop Accessibility Panel Open
    console.log('6. Capturing Accessibility Panel Open...');
    await setViewport(1280, 900);
    await evaluate(`(() => {
      document.documentElement.classList.remove('dark');
      const btn = document.querySelector('button[aria-controls=\"accessibility-panel\"]');
      if (btn) btn.click();
    })()`);
    await sleep(300);
    await takeScreenshot('desktop-access-panel.png');

    // 7. Desktop Apply Modal Open
    console.log('7. Capturing Apply Modal Open...');
    await evaluate(`(() => {
      // Close access panel if open
      const accessBtn = document.querySelector('button[aria-controls=\"accessibility-panel\"]');
      if (accessBtn && accessBtn.getAttribute('aria-expanded') === 'true') accessBtn.click();
      
      // Click Apply on first post card
      const applyBtn = document.querySelector('article button');
      if (applyBtn) applyBtn.click();
    })()`);
    await sleep(400);
    await takeScreenshot('desktop-modal-apply.png');

    // 8. Desktop Link UDID Modal Open
    console.log('8. Capturing Link UDID Modal Open...');
    await evaluate(`(() => {
      // Close apply modal
      const closeBtn = document.querySelector('div[role=\"dialog\"] button[aria-label*=\"Close\"]');
      if (closeBtn) closeBtn.click();

      // Open Link UDID from left profile card
      const udidBtn = document.querySelector('aside button');
      if (udidBtn) udidBtn.click();
    })()`);
    await sleep(400);
    await takeScreenshot('desktop-modal-udid.png');

    // 9. High Contrast Mode
    console.log('9. Capturing High Contrast Mode...');
    await evaluate(`(() => {
      const closeBtn = document.querySelector('div[role=\"dialog\"] button[aria-label*=\"Close\"]');
      if (closeBtn) closeBtn.click();
      localStorage.setItem('navpankh_high_contrast', 'true');
      document.documentElement.classList.add('high-contrast-mode');
    })()`);
    await sleep(300);
    await takeScreenshot('desktop-high-contrast.png');

    ws.close();
  } catch (err) {
    console.error('Error during capture:', err);
  } finally {
    child.kill();
  }
}

capture();
