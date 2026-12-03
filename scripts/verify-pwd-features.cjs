const { execFile } = require('child_process');
const fs = require('fs');

const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function capture() {
  const child = execFile(chromePath, [
    '--headless=new',
    '--remote-debugging-port=9231',
    '--no-sandbox',
    '--disable-gpu',
    'http://localhost:3000',
  ]);

  await sleep(2500);

  try {
    const listRes = await fetch('http://127.0.0.1:9231/json');
    const tabs = await listRes.json();
    const tab = tabs.find((t) => t.url.includes('3000'));
    if (!tab) {
      console.log('No tab found on port 9231');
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

    console.log('Connected to CDP websocket on 9231');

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

    // 1. Home Feed with PwD Exclusivity & Live RSS
    await takeScreenshot('navpankh-pwd-home-feed.png', 1280, 850, () => {
      const buttons = Array.from(document.querySelectorAll('button'));
      const homeBtn = buttons.find(b => b.textContent && b.textContent.includes('Home'));
      if (homeBtn) homeBtn.click();
    });

    // 2. Jobs Portal with Affirmative Action Quota & Live APIs
    await takeScreenshot('navpankh-pwd-jobs-portal.png', 1280, 850, () => {
      const buttons = Array.from(document.querySelectorAll('button'));
      const jobsBtn = buttons.find(b => b.textContent && b.textContent.includes('Jobs'));
      if (jobsBtn) jobsBtn.click();
    });

    // 3. LMS Hub with Skill India Digital Hub & YouTube Courses
    await takeScreenshot('navpankh-pwd-lms-hub.png', 1280, 850, () => {
      const buttons = Array.from(document.querySelectorAll('button'));
      const learnBtn = buttons.find(b => b.textContent && b.textContent.includes('Learn'));
      if (learnBtn) learnBtn.click();
    });

    // 4. Open Course Modal & Interactive YouTube Player
    await takeScreenshot('navpankh-pwd-lms-player.png', 1280, 850, () => {
      const courseCards = Array.from(document.querySelectorAll('.cursor-pointer'));
      if (courseCards.length > 0) {
        courseCards[0].click();
        setTimeout(() => {
          const lessonBtns = Array.from(document.querySelectorAll('button'));
          const videoLesson = lessonBtns.find(b => b.textContent && b.textContent.includes('1.1 YouTube Video'));
          if (videoLesson) videoLesson.click();
        }, 300);
      }
    });

    ws.close();
  } catch (err) {
    console.error('Error during capture:', err);
  } finally {
    child.kill();
  }
}

capture();
