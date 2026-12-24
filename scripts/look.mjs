// Opens a page of a running site in a hidden Chrome, acts on it and takes pictures. No packages needed.
//   node scripts/look.mjs /projects/niwas --w 390 --h 844 --touch --out /tmp/niwas- --steps '[["wait",800],["full","all"]]'
// Flags: --base URL (http://127.0.0.1:3000)  --w --h --dpr  --touch  --reduced  --nogl  --dark  --out PREFIX  --steps JSON
// Steps: ["wait",ms] ["ready"] (3D drawn) ["shot",name] ["full",name] ["eval",js] (prints the result) ["to",css,screens]
//        ["click",css] ["tap",x,y] ["hover",x,y] ["drag",x1,y1,x2,y2] ["wheel",dy] ["key",Tab] ["down",x,y] ["move",x,y] ["up"] ["keydown",key] ["keyup",key] ["type",text] ["goto",path] ["back"] ["forward"]
// Exits with 1 if the page threw, logged an error or failed to load something.
import { spawn } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

export async function open({ width = 1440, height = 900, dpr = 1, touch = false, reduced = false, nogl = false, dark = false } = {}) {
  const dir = mkdtempSync(join(tmpdir(), 'look-'));
  const chrome = spawn(process.env.CHROME ?? 'google-chrome', [
    '--headless=new', '--remote-debugging-port=0', `--user-data-dir=${dir}`, '--no-first-run', '--hide-scrollbars', '--mute-audio',
    ...(nogl ? ['--disable-gpu', '--disable-3d-apis'] : ['--use-angle=gl', '--enable-gpu', '--ignore-gpu-blocklist']), 'about:blank',
  ], { stdio: 'ignore' });
  let port;
  for (let i = 0; i < 100 && !port; i += 1) {
    await sleep(100);
    try { port = readFileSync(join(dir, 'DevToolsActivePort'), 'utf8').split('\n')[0]; } catch { /* still starting */ }
  }
  if (!port) { chrome.kill(); throw new Error('Chrome did not start'); }
  const [target] = (await (await fetch(`http://127.0.0.1:${port}/json/list`)).json()).filter((t) => t.type === 'page');
  const socket = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((r) => { socket.onopen = r; });
  const waiting = new Map();
  const errors = [];
  let id = 0;
  const send = (method, params = {}) => new Promise((resolve, reject) => {
    id += 1;
    waiting.set(id, { resolve, reject });
    // Chrome sometimes never answers a full-page picture of a page with video
    setTimeout(() => reject(new Error(`${method} took over 40 s`)), 40000).unref();
    socket.send(JSON.stringify({ id, method, params }));
  });
  socket.onmessage = ({ data }) => {
    const m = JSON.parse(data);
    if (m.id) {
      const w = waiting.get(m.id);
      waiting.delete(m.id);
      if (m.error) w.reject(new Error(m.error.message)); else w.resolve(m.result);
    } else if (m.method === 'Runtime.exceptionThrown') {
      errors.push(`threw: ${(m.params.exceptionDetails.exception?.description ?? m.params.exceptionDetails.text).slice(0, 300)}`);
    } else if (m.method === 'Runtime.consoleAPICalled' && m.params.type === 'error') {
      errors.push(`console: ${m.params.args.map((a) => a.value ?? a.description ?? '').join(' ').slice(0, 300)}`);
    } else if (m.method === 'Network.responseReceived' && m.params.response.status >= 400) {
      errors.push(`${m.params.response.status}: ${m.params.response.url}`);
    }
  };
  await Promise.all([send('Page.enable'), send('Runtime.enable'), send('Network.enable')]);
  await send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: dpr, mobile: touch });
  if (touch) await send('Emulation.setTouchEmulationEnabled', { enabled: true });
  await send('Emulation.setEmulatedMedia', { features: [
    { name: 'prefers-reduced-motion', value: reduced ? 'reduce' : 'no-preference' },
    { name: 'prefers-color-scheme', value: dark ? 'dark' : 'light' },
  ] });
  const evaluate = async (expression) => {
    const r = await send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true, userGesture: true });
    if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description ?? r.exceptionDetails.text);
    return r.result.value;
  };
  const goto = async (url) => {
    await send('Page.navigate', { url });
    for (let i = 0; i < 150; i += 1) {
      await sleep(100);
      if (await evaluate('document.readyState').catch(() => '') === 'complete') return;
    }
    throw new Error(`${url} did not finish loading`);
  };
  const shoot = async (file, full) => {
    const clip = full ? { x: 0, y: 0, width, height: await evaluate('document.documentElement.scrollHeight'), scale: 1 } : undefined;
    const { data } = await send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: Boolean(full), clip });
    writeFileSync(file, Buffer.from(data, 'base64'));
  };
  const mouse = (type, x, y, extra = {}) => send('Input.dispatchMouseEvent', { type, x, y, ...extra });
  const close = async () => {
    const gone = new Promise((r) => { chrome.once('exit', r); });
    await Promise.race([send('Browser.close').catch(() => {}), sleep(1000)]);
    await Promise.race([gone, sleep(3000).then(() => chrome.kill())]);
    // Chrome's helpers can still be writing here; a leftover temp folder is harmless
    try { rmSync(dir, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 }); } catch { /* leave it */ }
  };
  return { send, evaluate, goto, shoot, mouse, errors, close };
}

const KEYS = { Tab: 9, Enter: 13, Escape: 27, ' ': 32, ArrowLeft: 37, ArrowUp: 38, ArrowRight: 39, ArrowDown: 40, Home: 36, End: 35, KeyW: 87, KeyA: 65, KeyS: 83, KeyD: 68 };

async function main() {
  const args = process.argv.slice(2);
  const flag = (name) => args.includes(`--${name}`);
  const value = (name, fallback) => (flag(name) ? args[args.indexOf(`--${name}`) + 1] : fallback);
  const base = value('base', 'http://127.0.0.1:3000');
  const out = value('out', join(tmpdir(), 'look-'));
  const page = await open({
    width: Number(value('w', 1440)), height: Number(value('h', 900)), dpr: Number(value('dpr', 1)),
    touch: flag('touch'), reduced: flag('reduced'), nogl: flag('nogl'), dark: flag('dark'),
  });
  const button = { button: 'left', clickCount: 1 };
  let at = { x: 0, y: 0 };
  const press = async (x, y) => { await page.mouse('mouseMoved', x, y); await page.mouse('mousePressed', x, y, button); await page.mouse('mouseReleased', x, y, button); };
  try {
    await page.goto(base + (args[0] ?? '/'));
    for (const [step, ...v] of JSON.parse(value('steps', '[["wait",800],["shot","page"]]'))) {
      if (step === 'wait') await sleep(v[0]);
      else if (step === 'ready') { for (let i = 0; i < 100 && !(await page.evaluate("!document.querySelector('.pf.boot')")); i += 1) await sleep(100); }
      else if (step === 'shot' || step === 'full') { const f = `${out}${v[0]}.png`; await page.shoot(f, step === 'full'); console.log('saved', f); }
      else if (step === 'eval') console.log(await page.evaluate(v[0]));
      else if (step === 'to') await page.evaluate(`void window.scrollTo({behavior:'instant',top:document.querySelector(${JSON.stringify(v[0])}).getBoundingClientRect().top+scrollY+${v[1] ?? 0}*innerHeight})`);
      else if (step === 'click') await page.evaluate(`[...document.querySelectorAll(${JSON.stringify(v[0])})].find((e)=>e.getClientRects().length).click()`);
      else if (step === 'tap') await press(v[0], v[1]);
      else if (step === 'hover') await page.mouse('mouseMoved', v[0], v[1]);
      else if (step === 'down' || step === 'move' || step === 'up') {
        const points = step === 'up' ? [] : [{ x: v[0], y: v[1] }];
        if (flag('touch')) await page.send('Input.dispatchTouchEvent', { type: { down: 'touchStart', move: 'touchMove', up: 'touchEnd' }[step], touchPoints: points });
        else {
          if (points.length) at = points[0];
          await page.mouse({ down: 'mousePressed', move: 'mouseMoved', up: 'mouseReleased' }[step], at.x, at.y, { ...button, buttons: step === 'up' ? 0 : 1 });
        }
      } else if (step === 'keydown' || step === 'keyup') await page.send('Input.dispatchKeyEvent', { type: step === 'keydown' ? 'keyDown' : 'keyUp', key: v[0], code: v[0], windowsVirtualKeyCode: KEYS[v[0]] });
      else if (step === 'drag') {
        const [x1, y1, x2, y2] = v;
        await page.mouse('mouseMoved', x1, y1);
        await page.mouse('mousePressed', x1, y1, button);
        for (let i = 1; i <= 12; i += 1) { await page.mouse('mouseMoved', x1 + ((x2 - x1) * i) / 12, y1 + ((y2 - y1) * i) / 12, { button: 'left', buttons: 1 }); await sleep(16); }
        await page.mouse('mouseReleased', x2, y2, button);
      } else if (step === 'wheel') await page.mouse('mouseWheel', 400, 400, { deltaX: 0, deltaY: v[0] });
      else if (step === 'key') {
        const k = { key: v[0], code: v[0], windowsVirtualKeyCode: KEYS[v[0]], ...(v[0] === 'Enter' ? { text: '\r' } : {}) };
        await page.send('Input.dispatchKeyEvent', { type: 'keyDown', ...k });
        await page.send('Input.dispatchKeyEvent', { type: 'keyUp', ...k });
      } else if (step === 'type') await page.send('Input.insertText', { text: v[0] });
      else if (step === 'goto') await page.goto(base + v[0]);
      else if (step === 'back' || step === 'forward') await page.evaluate(`history.${step}()`);
      else throw new Error(`unknown step ${step}`);
    }
  } finally {
    await page.close();
  }
  console.log(page.errors.length ? `ERRORS\n  ${[...new Set(page.errors)].join('\n  ')}` : 'no errors');
  process.exitCode = page.errors.length ? 1 : 0;
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) await main();
