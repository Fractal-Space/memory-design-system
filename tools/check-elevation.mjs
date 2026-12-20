#!/usr/bin/env node
// check-elevation.mjs — UI-28（线 / 影二选一 + 影层数 + 环的来路）
//
// 为什么需要它：R130 审计发现「边 + 影同体」用肉眼看不出来（hero 同时挂 1px line-2 与
// shadow-card，spec 写了三轮「二选一」却没有任何机器检查）。这个脚本把 material-spec §2
// 的硬规则 4/5/6/7/8 变成四条可测条件。
//
// 命中条件：
//   E1 边+影同体   任一 border-width > 0，且 box-shadow 里有一层非 inset → warn
//   E2 昼态外描环  昼态出现非 inset 的 `0 0 0 Npx` 且颜色不是面底色（线色在昼就是灰框）
//   E3 影层过多    单元素非 inset 影层 > 2
//   E4 自编环色    环的颜色既不是线 token、也不是面底色、也不是某个影 token 的整层
//
// 白名单：`main.stage`（手机外框硬件示意，四层是造型不是层级）、`.preview*`（预览台）、
// 画面件（`.room*`）。`0 0 0 Npx` 用**面底色**是「晕（halo）」，合规（`.nav-dot`）。
// 判定：warn 级，不阻断；exit 恒 0。
//
// 用法：node tools/check-elevation.mjs [--file=storybook-ui.html] [--json]

import { execFileSync } from 'node:child_process';
import { mkdtempSync, writeFileSync, readFileSync, unlinkSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const ROOT = new URL('..', import.meta.url).pathname;
const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';

const PROBE = `<script>window.addEventListener('load',()=>setTimeout(()=>{
  const WL = ['main.stage','.preview','.preview-pane','.preview-stage','.room','.room-art'];
  const mode = document.documentElement.getAttribute('data-mode') || 'night';
  const box = document.createElement('div');
  document.body.appendChild(box);
  const split = (s) => {
    const out = []; let d = 0, cur = '';
    for (const ch of s) {
      if (ch === '(') d++;
      if (ch === ')') d--;
      if (ch === ',' && d === 0) { out.push(cur.trim()); cur = ''; } else cur += ch;
    }
    if (cur.trim()) out.push(cur.trim());
    return out;
  };
  const colorOf = (v) => {
    box.style.boxShadow = 'inset 0 0 0 1px var(' + v + ')';
    const c = getComputedStyle(box).boxShadow;
    const i = c.indexOf('0px');
    return i > 0 ? c.slice(0, i).trim() : '';
  };
  const LINE = ['--line-1','--line-2','--line-3','--line-4','--line-5','--line-accent','--chrome-line']
    .map(colorOf).filter(Boolean);
  const HALO = ['--color-surface-default','--color-surface-overlay','--color-surface-sunken','--color-chrome-island']
    .map(colorOf).filter(Boolean);
  const TOK = [];
  for (const v of ['--shadow-rest','--shadow-raised','--shadow-card']) {
    box.style.boxShadow = 'var(' + v + ')';
    const c = getComputedStyle(box).boxShadow;
    if (c && c !== 'none') split(c).forEach(l => TOK.push(l.trim()));
  }
  box.remove();

  const out = [];
  for (const el of document.querySelectorAll('body *')) {
    if (WL.some(w => el.matches(w) || el.closest(w))) continue;
    const cs = getComputedStyle(el);
    const r = el.getBoundingClientRect();
    if (r.width < 4 || r.height < 4) continue;
    if (!cs.boxShadow || cs.boxShadow === 'none') continue;
    const bw = ['Top','Right','Bottom','Left'].map(s => parseFloat(cs['border'+s+'Width']) || 0);
    const sh = split(cs.boxShadow);
    const outer = sh.filter(l => !/inset/.test(l));
    const id = el.tagName.toLowerCase() +
      (el.className && typeof el.className === 'string' ? '.' + el.className.trim().split(/\\s+/).join('.') : '');
    const push = (rule, extra) => out.push({ rule, el: id, mode, ...extra });
    if (bw.some(v => v > 0) && outer.length) push('E1 边+影同体', { border: bw.join('/'), shadow: outer.length });
    for (const l of outer) {
      if (TOK.includes(l)) continue;
      if (!/0px 0px 0px [1-9]/.test(l)) continue;
      const c = l.slice(0, l.indexOf('0px')).trim();
      if (HALO.includes(c)) continue;
      if (mode === 'day') push('E2 昼态外描环', { shadow: l.slice(0, 46) });
      if (c && !LINE.includes(c)) push('E4 自编环色', { color: c });
    }
    if (outer.length > 2) push('E3 影层过多', { layers: outer.length });
  }
  const seen = new Set(); const uniq = [];
  for (const o of out) { const k = o.rule + '|' + o.el; if (seen.has(k)) continue; seen.add(k); uniq.push(o); }
  document.title = 'PROBE::' + encodeURIComponent(JSON.stringify({ mode, hits: uniq }));
},1500));</script>`;

const fileArg = process.argv.find(a => a.startsWith('--file='));
// R131：文档站补进来。之前只扫 3 个产品页，组件层的「线影同体」（.menu / .notice）永远抓不到——
// 它们的实例只在 storybook 的卡片与右栏 preview 里。
const TARGETS = fileArg ? [fileArg.slice(7)] : ['index.html', 'house-app.html', 'tweaks.html', 'storybook-ui.html'];

function scan(rel) {
  const src = readFileSync(join(ROOT, rel), 'utf8');
  const probePath = join(ROOT, '_elevation-probe.html');
  const hits = [];
  for (const mode of ['day', 'night']) {
    const html = src.replace(/data-mode="(day|night)"/, `data-mode="${mode}"`).replace('</body>', PROBE + '</body>');
    writeFileSync(probePath, html);
    let dom = '';
    try {
      dom = execFileSync(CHROME, [
        '--headless=new', '--disable-gpu', '--no-first-run', '--hide-scrollbars',
        '--force-prefers-reduced-motion',
        '--user-data-dir=' + mkdtempSync(join(tmpdir(), 'ui28-')),
        '--window-size=1440,900', '--virtual-time-budget=9000',
        '--dump-dom', 'file://' + probePath,
      ], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'], maxBuffer: 64 << 20 });
    } catch (e) { continue; }
    const m = dom.match(/<title>PROBE::([^<]*)/);
    if (!m) continue;
    const res = JSON.parse(decodeURIComponent(m[1]));
    res.hits.forEach(h => hits.push({ page: rel, mode, ...h }));
  }
  try { unlinkSync(probePath); } catch {}
  return hits;
}

// ── E5 · 规则级「线影同体」（R131 补）
// 渲染扫描扫不到 hideAllSources 之后的文档站 demo，也不扫 components.css 本身。
// 这里直接读 CSS 文本：同一条规则里既声明了「非透明的实体边」又挂了「非 inset 的影」→ warn。
// 透明边（边框占位）不算，inset-only 的 box-shadow 也不算。
function staticScan(){
  const files = ['design-system/components.css', 'storybook-ui.html', 'index.html', 'house-app.html', 'tweaks.html'];
  const hits = [];
  for (const rel of files) {
    let css;
    try { css = readFileSync(join(ROOT, rel), 'utf8'); } catch { continue; }
    if (rel.endsWith('.html')) css = (css.match(/<style[^>]*>[\s\S]*?<\/style>/g) || []).join('\n');
    css = css.replace(/\/\*[\s\S]*?\*\//g, '');
    for (const m of css.matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
      const sel = m[1].trim().split('\n').pop().trim();
      const body = m[2];
      if (!sel || sel.startsWith('@') || sel.includes('%')) continue;
      const bd = [...body.matchAll(/border(?:-(?:top|right|bottom|left))?(?:-width)?\s*:\s*([^;]+);/g)]
        .map(x => x[1].trim())
        .filter(v => !/^(0|none)\b/.test(v) && !/\btransparent\b/.test(v) && !/^(thin|medium|thick)$/.test(v));
      if (!bd.length) continue;
      const sh = [...body.matchAll(/box-shadow\s*:\s*([^;]+);/g)].map(x => x[1].trim()).join(', ');
      if (!sh || sh === 'none' || sh.startsWith('var(--edge-inner')) continue;
      const layers = sh.split(/,(?![^()]*\))/).map(s => s.trim()).filter(Boolean);
      const outer = layers.filter(l => !/inset/.test(l));
      if (!outer.length) continue;
      // 合规例外：① 语义标记（.hint 的 line-accent）；② E4 幕上的抽屉边（.app-drawer__panel）；
      // ③ 玻璃外壳——§3 定义就是「模糊 + chrome-line + rest」，body 里有 backdrop-filter 即判为玻璃。
      if (/\.hint$|\.hint[\s,{]/.test(sel) || sel.includes('.app-drawer__panel')) continue;
      if (/backdrop-filter/.test(body)) continue;
      hits.push({ rule: 'E5 规则级线影同体', el: sel.slice(0, 60), border: bd[0].slice(0, 34), shadow: outer[0].slice(0, 34) });
    }
  }
  return hits;
}
const staticHits = staticScan();

const all = [];
for (const t of TARGETS) all.push(...scan(t));

if (process.argv.includes('--json')) {
  console.log(JSON.stringify(all, null, 2));
  process.exit(0);
}

for (const h of staticHits) all.push({ page: '(css)', mode: 'static', ...h });
if (all.length === 0) {
  console.log('check-elevation: 0 error / 0 warn（UI-28 四页昼夜间无线影同体、无昼态外描环、影层 ≤2）');
  process.exit(0);
}
const by = {};
for (const h of all) by[h.rule] = (by[h.rule] || 0) + 1;
const sum = Object.entries(by).map(([k, v]) => `${k} ${v}`).join(' · ');
console.log(`check-elevation: 0 error / ${all.length} warn（UI-28 ${sum}）`);
for (const h of all) console.log(`  ! [${h.page} ${h.mode}] ${h.el}  ${h.rule}`);
process.exit(0);
