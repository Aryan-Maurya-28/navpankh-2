const { execFile } = require('child_process');
const fs = require('fs');

const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function capture() {
  const child = execFile(chromePath, [
    '--headless=new',
    '--remote-debugging-port=9230',
    '--no-sandbox',
    '--disable-gpu',
    'http://localhost:3000',
  ]);

  await sleep(2500);

  try {
    const listRes = await fetch('http://127.0.0.1:9230/json');
    const tabs = await listRes.json();
    const tab = tabs.find((t) => t.url.includes('3000'));
    if (!tab) {
      console.log('No tab found on port 9230');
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

    await new Promise((resolve) => {
      ws.onopen = resolve;
    });

    console.log('Connected to CDP websocket');

    async function takeScreenshot(filename, width, height, setupFn) {
      await send('Emulation.setDeviceMetricsOverride', {
        width,
        height,
        deviceScaleFactor: 1,
        mobile: width < 600,
      });

      if (setupFn) {
        await send('Runtime.evaluate', {
          expression: `(${setupFn.toString()})()`,
        });
      }

      await sleep(600);

      const result = await send('Page.captureScreenshot', { format: 'png' });
      fs.writeFileSync(filename, Buffer.from(result.result.data, 'base64'));
      console.log(`Saved: ${filename} (${width}x${height})`);
    }

    // 1. Feed Left Sidebar Dynamic ProfileCard
    await takeScreenshot('navpankh-feed-profile-card.png', 1280, 800, () => {
      const buttons = Array.from(document.querySelectorAll('button'));
      const homeBtn = buttons.find(b => b.textContent && b.textContent.includes('Home'));
      if (homeBtn) homeBtn.click();
    });

    // 2. Full Profile Overview (Vault/Profile tab)
    await takeScreenshot('navpankh-perfect-profile-overview.png', 1280, 850, () => {
      const buttons = Array.from(document.querySelectorAll('button'));
      const vaultBtn = buttons.find(b => b.textContent && b.textContent.includes('Vault'));
      if (vaultBtn) vaultBtn.click();
    });

    // 3. Interactive Resume Builder tab
    await takeScreenshot('navpankh-perfect-resume-builder.png', 1280, 850, () => {
      const buttons = Array.from(document.querySelectorAll('button'));
      const rbBtn = buttons.find(b => b.textContent && b.textContent.includes('Interactive Resume Designer'));
      if (rbBtn) rbBtn.click();
    });

    // 4. Encrypted Document Vault tab
    await takeScreenshot('navpankh-perfect-vault.png', 1280, 850, () => {
      const buttons = Array.from(document.querySelectorAll('button'));
      const vBtn = buttons.find(b => b.textContent && b.textContent.includes('Encrypted Document Vault'));
      if (vBtn) vBtn.click();
    });

    ws.close();
  } catch (err) {
    console.error('CDP error:', err);
  } finally {
    child.kill();
  }
}

capture();
