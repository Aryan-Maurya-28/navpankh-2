const { execFile } = require('child_process');

const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

const child = execFile(chromePath, [
  '--headless=new',
  '--remote-debugging-port=9223',
  '--no-sandbox',
  'http://localhost:3000'
]);

setTimeout(async () => {
  try {
    const listRes = await fetch('http://127.0.0.1:9223/json');
    const tabs = await listRes.json();
    const tab = tabs.find(t => t.url.includes('3000'));
    if (!tab) {
      console.log('No tab found');
      child.kill();
      return;
    }

    const ws = new WebSocket(tab.webSocketDebuggerUrl);
    ws.onopen = () => {
      ws.send(JSON.stringify({
        id: 1,
        method: 'Runtime.evaluate',
        params: {
          expression: `(() => {
            const art = document.querySelector('article');
            if (!art) return 'No article found';
            const cs = window.getComputedStyle(art);
            return {
              tagName: art.tagName,
              className: art.className,
              bgColor: cs.backgroundColor,
              color: cs.color,
              htmlClass: document.documentElement.className,
              surfaceVar: getComputedStyle(document.documentElement).getPropertyValue('--surface')
            };
          })()`,
          returnByValue: true
        }
      }));
    };

    ws.onmessage = (msg) => {
      const data = JSON.parse(msg.data);
      if (data.id === 1) {
        console.log('EVAL RESULT:', data.result.result.value);
        ws.close();
        child.kill();
      }
    };
  } catch (err) {
    console.error('Error:', err.message);
    child.kill();
  }
}, 2000);
