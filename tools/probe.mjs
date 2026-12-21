#!/usr/bin/env node
/* CDP 一次性求值探针：node tools/probe.mjs <url> '<expr>'
   跑完即删临时 profile，不占屏。 */
import { spawn } from 'node:child_process';
import fs from 'node:fs';

const url = process.argv[2];
const expr = process.argv[3];
const PORT = 9800 + Math.floor(Math.random() * 300);
const PROF = `/tmp/cdpprobe-${PORT}`;
const chrome = spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', [
  '--headless=new', '--disable-gpu', '--hide-scrollbars',
  `--remote-debugging-port=${PORT}`, `--user-data-dir=${PROF}`,
  '--no-first-run', '--no-default-browser-check', 'about:blank',
], { stdio: 'ignore' });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function main() {
  let wsUrl = null;
  for (let i = 0; i < 60; i++) {
    try {
      const list = await (await fetch(`http://127.0.0.1:${PORT}/json/list`)).json();
      const p = list.find((t) => t.type === 'page');
      if (p) { wsUrl = p.webSocketDebuggerUrl; break; }
    } catch {}
    await sleep(150);
  }
  const ws = new WebSocket(wsUrl);
  let id = 0; const pending = new Map();
  const send = (method, params = {}) => new Promise((res, rej) => {
    const mid = ++id; pending.set(mid, { res, rej });
    ws.send(JSON.stringify({ id: mid, method, params }));
  });
  ws.addEventListener('message', (ev) => {
    const m = JSON.parse(ev.data);
    if (m.id && pending.has(m.id)) {
      const { res, rej } = pending.get(m.id); pending.delete(m.id);
      m.error ? rej(new Error(JSON.stringify(m.error))) : res(m.result);
    }
  });
  await new Promise((r) => ws.addEventListener('open', r, { once: true }));
  await send('Page.enable');
  await send('Emulation.setDeviceMetricsOverride', { width: 376, height: 812, deviceScaleFactor: 2, mobile: true });
  await send('Page.navigate', { url });
  await sleep(2200);
  const r = await send('Runtime.evaluate', { expression: expr, returnByValue: true, awaitPromise: true });
  console.log(JSON.stringify(r.result.value ?? r.result, null, 2));
  if (r.exceptionDetails) console.error('EXC', r.exceptionDetails.text);
  ws.close();
}
main().catch((e) => { console.error('FAIL', e.message); process.exitCode = 1; })
  .finally(async () => { chrome.kill('SIGKILL'); await sleep(200); fs.rmSync(PROF, { recursive: true, force: true }); });
