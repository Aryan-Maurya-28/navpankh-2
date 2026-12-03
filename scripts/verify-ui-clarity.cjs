const { execFile } = require('child_process');
const fs = require('fs');

const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function capture() {
  const child = execFile(chromePath, [
    '--headless=new',
    '--remote-debugging-port=9232',
    '--no-sandbox',
    '--disable-gpu',
    'http://localhost:3000',
  ]);

  await sleep(2500);

  try {
    const listRes = await fetch('http://127.0.0.1:9232/json');
    const tabs = await listRes.json();
    const tab = tabs.find((t) => t.url.includes('3000'));
    if (!tab) {
      console.log('No tab found on port 9232');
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

    console.log('Connected to CDP websocket on 9232');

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

      await sleep(1000);

      const result = await send('Page.captureScreenshot', { format: 'png' });
      fs.writeFileSync(filename, Buffer.from(result.result.data, 'base64'));
      console.log(`Saved: ${filename} (${width}x${height})`);
    }

    // 1. Home Feed
    await takeScreenshot('navpankh-clear-feed.png', 1280, 850, () => {
      const buttons = Array.from(document.querySelectorAll('button'));
      const homeBtn = buttons.find(b => b.textContent && b.textContent.includes('Home'));
      if (homeBtn) homeBtn.click();
    });

    // 2. Jobs Portal with Split-Pane View
    await takeScreenshot('navpankh-clear-jobs.png', 1280, 850, () => {
      const buttons = Array.from(document.querySelectorAll('button'));
      const jobsBtn = buttons.find(b => b.textContent && b.textContent.includes('Jobs'));
      if (jobsBtn) jobsBtn.click();
    });

    // 3. LMS Hub
    await takeScreenshot('navpankh-clear-learn.png', 1280, 850, () => {
      const buttons = Array.from(document.querySelectorAll('button'));
      const learnBtn = buttons.find(b => b.textContent && b.textContent.includes('Learn'));
      if (learnBtn) learnBtn.click();
    });

    // 4. Profile & Vault
    await takeScreenshot('navpankh-clear-profile.png', 1280, 850, () => {
      const buttons = Array.from(document.querySelectorAll('button'));
      const vaultBtn = buttons.find(b => b.textContent && b.textContent.includes('Vault'));
      if (vaultBtn) vaultBtn.click();
    });

    ws.close();
  } catch (err) {
    console.error('Error during capture:', err);
  } finally {
    child.kill();
  }
}

capture();
