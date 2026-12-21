#!/usr/bin/env node
/* CDP 截图：真设备宽 + 等页面自建 DOM 完成后再抓帧。
   用法： node tools/shot-cdp.mjs <out.png> <url> [--w 376] [--h 812] [--dpr 2] [--wait "expr"]
*/
import { spawn } from 'node:child_process';
import fs from 'node:fs';

const argv = process.argv.slice(2);
const out = argv[0];
const url = argv[1];
const flag = (k, d) => { const i = argv.indexOf('--' + k); return i >= 0 && argv[i + 1] ? argv[i + 1] : d; };
const W = Number(flag('w', 376)), H = Number(flag('h', 812)), DPR = Number(flag('dpr', 2));
const WAIT = flag('wait', "document.querySelectorAll('.vit__item').length>=4 && [...document.querySelectorAll('.vit canvas')].every(c=>{try{const d=c.getContext('2d').getImageData(68,68,1,1).data;return d[3]>0}catch(e){return false}})");
const PORT = 9333 + Math.floor(Math.random() * 400);
const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const PROF = `/tmp/cdpshot-${PORT}`;

const chrome = spawn(CHROME, [
  '--headless=new', '--disable-gpu', '--hide-scrollbars',
  `--remote-debugging-port=${PORT}`, `--user-data-dir=${PROF}`,
  '--no-first-run', '--no-default-browser-check', '--no-sandbox', 'about:blank',
], { stdio: 'ignore' });

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function main() {
  let wsUrl = null;
  for (let i = 0; i < 60; i++) {
    try {
      const r = await fetch(`http://127.0.0.1:${PORT}/json/list`);
      const list = await r.json();
      const page = list.find((t) => t.type === 'page');
      if (page) { wsUrl = page.webSocketDebuggerUrl; break; }
    } catch {}
    await sleep(150);
  }
  if (!wsUrl) throw new Error('no devtools target');

  const ws = new WebSocket(wsUrl);
  let id = 0;
  const pending = new Map();
  const send = (method, params = {}) => new Promise((res, rej) => {
    const mid = ++id;
    pending.set(mid, { res, rej });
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
  await send('Emulation.setDeviceMetricsOverride', { width: W, height: H, deviceScaleFactor: DPR, mobile: true });
  await send('Page.navigate', { url });
  await sleep(1200);

  // 轮询等待条件成立
  let ok = false;
  for (let i = 0; i < 40; i++) {
    const r = await send('Runtime.evaluate', { expression: WAIT, returnByValue: true });
    if (r.result && r.result.value === true) { ok = true; break; }
    await sleep(150);
  }
  if (argv.includes('--night')) {
    await send('Runtime.evaluate', { expression: "document.documentElement.dataset.mode='night'" });
    await sleep(700);
  }
  const hoverSel = flag('hover', '');
  if (hoverSel) {
    const box = await send('Runtime.evaluate', { expression: `(()=>{const e=document.querySelector(${JSON.stringify(hoverSel)});if(!e)return null;const r=e.getBoundingClientRect();return {x:r.left+r.width/2,y:r.top+r.height/2}})()`, returnByValue: true });
    const pt = box.result && box.result.value;
    if (pt) {
      await send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: pt.x, y: pt.y });
      await sleep(Number(flag('hover-wait', 300)));
    }
  }
  const probe = flag('probe', '');
  if (probe) {
    const pr = await send('Runtime.evaluate', { expression: probe, returnByValue: true });
    console.log('PROBE ' + JSON.stringify(pr.result.value ?? pr.result));
  }
  await sleep(Number(flag('settle', 400))); // 让过渡与字体稳定
  const shot = await send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: false });
  fs.writeFileSync(out, Buffer.from(shot.data, 'base64'));
  console.log(ok ? 'OK' : 'WARN not-ready', out, fs.statSync(out).size, 'B');
  ws.close();
}

main().catch((e) => { console.error('FAIL', e.message); process.exitCode = 1; })
  .finally(async () => { chrome.kill('SIGKILL'); await sleep(200); fs.rmSync(PROF, { recursive: true, force: true }); });
