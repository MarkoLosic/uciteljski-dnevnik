// Pravi sličice radnih listova za katalog (`public/slike/listovi/<id>.webp`): crtež prve strane, bez zaglavlja lista.
// Bez argumenata pravi samo one koje nedostaju; `-- --sve` pravi sve iznova, a `-- <id> <id>` samo navedene.
// Slika stranicu lista iz dev servera u Chromeu bez prozora, pa sličica uvijek odgovara pravom listu.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { createServer } from 'vite';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const outDir = path.join(root, 'public/slike/listovi');
const WIDTH = 320;
const TABS = 4;
const CHROME =
  process.env.CHROME_PATH ??
  ['/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '/usr/bin/google-chrome', '/usr/bin/chromium'].find((p) => fs.existsSync(p));
if (!CHROME) throw new Error('Chrome nije pronađen; postavi CHROME_PATH.');

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const server = await createServer({ root, server: { port: 4310, host: '127.0.0.1' }, logLevel: 'error' });
await server.listen();
const base = `http://127.0.0.1:${server.httpServer.address().port}`;
const { WORKSHEET_IDS } = await server.ssrLoadModule('/src/games/ids.ts');

const args = process.argv.slice(2);
const wanted = args.filter((a) => !a.startsWith('--'));
const unknown = wanted.filter((id) => !WORKSHEET_IDS.includes(id));
const ids = wanted.length
  ? wanted
  : WORKSHEET_IDS.filter((id) => args.includes('--sve') || !fs.existsSync(path.join(outDir, `${id}.webp`)));

const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'slicice-'));
let chrome;
try {
  if (unknown.length > 0) throw new Error(`Nepoznat radni list: ${unknown.join(', ')}`);
  if (ids.length === 0) {
    console.log('Svi radni listovi već imaju sličicu.');
  } else {
    fs.mkdirSync(outDir, { recursive: true });
    chrome = spawn(CHROME, ['--headless=new', '--remote-debugging-port=0', `--user-data-dir=${profile}`, 'about:blank'], { stdio: 'ignore' });
    const queue = [...ids];
    const port = await debugPort();
    await Promise.all(Array.from({ length: Math.min(TABS, ids.length) }, () => worker(port, queue)));
    console.log(`Napravljeno sličica: ${ids.length}`);
  }
} finally {
  if (chrome) {
    const closed = new Promise((resolve) => chrome.once('exit', resolve));
    chrome.kill();
    await closed;
  }
  fs.rmSync(profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
  await server.close();
}

async function debugPort() {
  const file = path.join(profile, 'DevToolsActivePort');
  for (let i = 0; i < 100; i++) {
    if (fs.existsSync(file)) {
      const port = Number(fs.readFileSync(file, 'utf8').split('\n')[0]);
      if (port) return port;
    }
    await sleep(100);
  }
  throw new Error('Chrome se nije pokrenuo.');
}

async function worker(port, queue) {
  const tab = await (await fetch(`http://127.0.0.1:${port}/json/new?about:blank`, { method: 'PUT' })).json();
  const ws = new WebSocket(tab.webSocketDebuggerUrl);
  await new Promise((resolve, reject) => {
    ws.onopen = resolve;
    ws.onerror = reject;
  });
  let next = 0;
  const pending = new Map();
  ws.onmessage = (event) => {
    const message = JSON.parse(event.data);
    pending.get(message.id)?.(message);
    pending.delete(message.id);
  };
  const send = (method, params = {}) =>
    new Promise((resolve, reject) => {
      const id = ++next;
      pending.set(id, (m) => (m.error ? reject(new Error(`${method}: ${m.error.message}`)) : resolve(m.result)));
      ws.send(JSON.stringify({ id, method, params }));
    });
  // Ako se stranica osvježi usred provjere (prvo učitavanje sa dev servera), odgovor nikad ne stigne — zato rok.
  const evaluate = (expression) =>
    Promise.race([
      send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true }).then((r) => r.result?.value),
      sleep(3000).then(() => null),
    ]);

  await send('Page.enable');
  // Kartica u pozadini inače ne dekodira slike, pa bi `decode()` čekao zauvijek.
  await send('Emulation.setFocusEmulationEnabled', { enabled: true });
  await send('Emulation.setDeviceMetricsOverride', { width: 1000, height: 1400, deviceScaleFactor: 1, mobile: false });
  for (let id = queue.shift(); id; id = queue.shift()) {
    await send('Page.navigate', { url: `${base}/radni-listovi/${id}` });
    let box = null;
    for (let i = 0; i < 60 && !box; i++) {
      await sleep(100);
      // Crtež je <div> odmah iza zaglavlja prve strane; čekaju se i fontovi i slike u njemu.
      box = await evaluate(`(async () => {
        if (location.pathname !== '/radni-listovi/${id}') return null;
        const el = document.querySelector('.sheet > header + div');
        if (!el) return null;
        await document.fonts.ready;
        await Promise.all([...el.querySelectorAll('img')].map((img) => { img.loading = 'eager'; return img.decode(); }));
        const r = el.getBoundingClientRect();
        return { x: r.x + scrollX, y: r.y + scrollY, width: r.width, height: r.height };
      })()`);
    }
    if (!box) throw new Error(`Radni list "${id}" se nije iscrtao.`);
    const { data } = await send('Page.captureScreenshot', {
      format: 'webp',
      quality: 72,
      captureBeyondViewport: true,
      clip: { ...box, scale: WIDTH / box.width },
    });
    fs.writeFileSync(path.join(outDir, `${id}.webp`), Buffer.from(data, 'base64'));
  }
  ws.close();
}
