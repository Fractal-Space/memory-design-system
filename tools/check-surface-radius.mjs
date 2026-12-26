#!/usr/bin/env node
// check-surface-radius.mjs — UI-27（页面层面状元素必须有圆角）
//
// 为什么需要它：components.css 里的组件都有圆角契约（check-ui 验的是组件契约），
// 但页面层（storybook-ui.html 的 <style>）自己写的文档小件从来没进过任何门禁，
// 于是「门禁全绿、页面还是方的」。这个脚本补的就是这一段。
//
// 命中条件（与 notes/R121-radius-audit.md §五 一致）：
//   1) 计算样式里 background-color 非透明，或 background-image 不是 none
//   2) 盒子尺寸 >= 20 x 14（更小的点/线不要求圆角）
//   3) 计算 border-radius 为 0
// 白名单（画面件 / 整幅底 / 全出血 / sticky 遮罩）：
//   canvas、img、svg、.hero-object、.room*、body、main、main.stage、section.chapter、
//   .topnav（全出血条）、.preview-*（预览台）、.worktoc__group-head（sticky 贴顶遮罩，
//   圆角会让下层目录项从弧角缝里透出来，必须切齐）、以及只有 border-top 的规则线（bg 透明，天然不命中）
//
// 2026-12-20 R121 收口：7 类真问题已清，本检查从 warn 升为 error（exit 1），并入 preflight。
// 默认扫 index.html + storybook-ui.html 两页；`--file=x.html` 只扫指定页；`--json` 打印明细。
//
// 用法：node tools/check-surface-radius.mjs [--file=storybook-ui.html] [--json]

import { execFileSync } from 'node:child_process';
import { mkdtempSync, writeFileSync, readFileSync, unlinkSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const ROOT = new URL('..', import.meta.url).pathname;
const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';

const PROBE = `<script>window.addEventListener('load',()=>setTimeout(()=>{
  // SELF：只豁免元素自身（整幅底 / 全出血条 / sticky 遮罩）；AREA：连同子孙一起豁免（画面件 / 预览台）
  // .panel__scrim：R146 N7 把右栏改成抽屉后，抽屉遮罩在 1440 也出现；
  // 它是全出血的按压遮罩（inset:0），和 .topnav / .worktoc__group-head 同类，不该有圆角。
  // .panel--trail：R159 收口后它是贴右边、通高的常驻列（424×725 @1440，左 1px 边、方角），
  // 和 .topnav 同属「整幅 / 通高、贴视口边」这一类；R167 起两栏共用 .panel，改名不改性质。
  const SELF = ['body','main','.stage','.chapter','.topnav','.worktoc__group-head','.panel__scrim','.panel--trail','.panel--lead'];
  const AREA = ['canvas','img','svg','video','.hero-object','.room','.room-art','.room-backdrop',
                '.preview','.preview-pane','.preview-stage'];
  const bad = [];
  for (const el of document.querySelectorAll('body *')) {
    if (SELF.some(s => el.matches(s))) continue;
    if (AREA.some(s => el.matches(s) || el.closest(s))) continue;
    const cs = getComputedStyle(el);
    const r = el.getBoundingClientRect();
    if (r.width < 20 || r.height < 14) continue;
    const hasBg = cs.backgroundColor !== 'rgba(0, 0, 0, 0)' && cs.backgroundColor !== 'transparent';
    const hasImg = cs.backgroundImage && cs.backgroundImage !== 'none';
    if (!hasBg && !hasImg) continue;
    if (parseFloat(cs.borderTopLeftRadius) > 0) continue;
    const id = el.tagName.toLowerCase() +
      (el.className && typeof el.className === 'string' ? '.' + el.className.trim().split(/\\s+/).join('.') : '');
    bad.push({ el: id, w: Math.round(r.width), h: Math.round(r.height),
               bg: hasBg ? cs.backgroundColor : cs.backgroundImage.slice(0, 40) });
  }
  document.title = 'PROBE::' + encodeURIComponent(JSON.stringify(bad));
},1400));</script>`;

const fileArg = process.argv.find(a => a.startsWith('--file='));
const TARGETS = fileArg ? [fileArg.slice(7)] : ['index.html', 'storybook-ui.html'];

function scan(rel) {
  const src = readFileSync(join(ROOT, rel), 'utf8');
  const probePath = join(ROOT, '_surface-radius-probe.html');
  writeFileSync(probePath, src.replace('</body>', PROBE + '</body>'));
  let dom;
  try {
    dom = execFileSync(CHROME, [
      '--headless=new', '--disable-gpu', '--no-first-run', '--hide-scrollbars',
      '--force-prefers-reduced-motion',
      '--user-data-dir=' + mkdtempSync(join(tmpdir(), 'ui27-')),
      '--window-size=1440,900', '--virtual-time-budget=9000',
      '--dump-dom', 'file://' + probePath,
    ], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'], maxBuffer: 64 << 20 });
  } finally {
    try { unlinkSync(probePath); } catch {}
  }
  const m = dom.match(/<title>PROBE::([^<]*)/);
  if (!m) return null;
  return JSON.parse(decodeURIComponent(m[1]));
}

const all = [];
for (const t of TARGETS) {
  const hits = scan(t);
  if (hits === null) {
    console.log(`check-surface-radius: 1 error（UI-27 探针未跑起来：${t}）`);
    process.exit(1);
  }
  for (const h of hits) all.push({ page: t, ...h });
}

if (process.argv.includes('--json')) {
  console.log(JSON.stringify(all, null, 2));
  process.exit(0);
}

if (all.length === 0) {
  console.log('check-surface-radius: 0 error / 0 warn（UI-27 两页面状元素全部有圆角）');
  process.exit(0);
}
console.log(`check-surface-radius: ${all.length} error / 0 warn（UI-27 页面层面状元素必须有圆角）`);
for (const h of all) console.log(`  ✗ [${h.page}] ${h.el}  ${h.w}×${h.h}  ${h.bg}`);
process.exit(1);
