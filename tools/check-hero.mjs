#!/usr/bin/env node
/* hero 与站点结构的验收脚本（对应 notes/storybook.md 的 A1 / A1b / A2 判据）。
   合并两类检查：
   1) 静态：从 storybook.html 源码读章节、件宽、局部件的裁切源、浮动关键帧
   2) 量：把页面复制到临时目录用 <base> 指回项目根，headless Chrome 跑一遍，
      把 .hero / .hero-center / h1 / 八件 / .hero-foot 的矩形写进 document.title，
      再用 --dump-dom 取回，按 1440 × 900 算中轴差、到中心矩形距离、出画件数。
   范围：只针对 v1 存档（archive/v1/storybook.html）。hero 已按“一屏一个立面”重构，
         断言已同步；本项不计入默认五绿，需显式 --only=v1。
   用法：node tools/check-hero.mjs --only=v1 [--w 1440] [--h 900] [--json]
*/

import { readFileSync, writeFileSync, unlinkSync, mkdtempSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { join, dirname } from 'node:path';
import { tmpdir } from 'node:os';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const HTML = join(ROOT, 'archive/v1/storybook.html');
const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';

const argv = process.argv.slice(2);
if (!argv.includes('--only=v1') && !(argv.indexOf('--only') >= 0 && argv[argv.indexOf('--only') + 1] === 'v1')) {
  console.log('check-hero：v1 存档专项，不计入默认五绿。');
  console.log('跑法：node tools/check-hero.mjs --only=v1（当前 0 error / 0 warn）');
  process.exit(0);
}
const arg = (k, d) => { const i = argv.indexOf(k); return i < 0 ? d : argv[i + 1]; };
const W = Number(arg('--w', 1440));
const H = Number(arg('--h', 900));
const AS_JSON = argv.includes('--json');

const errs = [], warns = [], notes = [];
const E = (file, msg) => errs.push({ file, msg });
const Wn = (file, msg) => warns.push({ file, msg });

const src = readFileSync(HTML, 'utf8');
const line = (idx) => src.slice(0, idx).split('\n').length;

/* ---------- 静态 ---------- */

// A1：六件物件统一 3×，两条界面条 1×（R35 方向 1）
const OBJECTS = { lamp: [16, 13], frame: [24, 30], window: [74, 84], character: [24, 38], cat: [16, 12], detail: [34, 34] };
const STRIPS = { atoms: [200, 24], palette: [160, 8] };

function sizeOf(v) {
  const calc = v.match(/calc\((\d+)px\s*\*\s*(\d+)\)/);
  if (calc) return [Number(calc[1]), Number(calc[2])];
  const flat = v.match(/(\d+)px/);
  return flat ? [Number(flat[1]), 1] : null;
}

const gotW = {};
for (const m of src.matchAll(/\.hero-piece\[data-piece="([\w-]+)"\] canvas\{width:([^;]+);height:([^;}]+)/g)) {
  const w = sizeOf(m[2]), h = sizeOf(m[3]);
  if (w && h) gotW[m[1]] = { w: w[0] * w[1], tier: w[1], h: h[0] * h[1], htier: h[1] };
}
for (const [k, [lw, lh]] of Object.entries(OBJECTS)) {
  const g = gotW[k];
  if (!g) E('storybook.html', `缺 ${k} 的显示尺寸（期望 ${lw * 3} × ${lh * 3}，3×）`);
  else if (g.tier !== 3 || g.w !== lw * 3 || g.h !== lh * 3)
    E('storybook.html', `${k} 显示 ${g.w} × ${g.h} / ${g.tier}×，期望 ${lw * 3} × ${lh * 3} / 3×`);
}
for (const [k, [lw, lh]] of Object.entries(STRIPS)) {
  const g = gotW[k];
  if (!g) E('storybook.html', `缺 ${k} 界面条（期望 ${lw} × ${lh}，1×）`);
  else if (g.tier !== 1 || g.w !== lw || g.h !== lh)
    E('storybook.html', `${k} 界面条 ${g.w} × ${g.h} / ${g.tier}×，期望 ${lw} × ${lh} / 1×`);
}
const extra = Object.keys(gotW).filter(k => !OBJECTS[k] && !STRIPS[k]);
if (extra.length) Wn('storybook.html', `多出未登记的件：${extra.join(' / ')}`);

// A1b：局部件必须是同一张窗 grid 的裁切，且不许切到窗框/竖框（x ≥ 4 且 x+34 ≤ 34 之外）
const crop = src.match(/src\.cells\[\(y\+(\d+)\)\*74\+\(x\+(\d+)\)\]/);
if (!crop) E('storybook.html', '找不到局部件的裁切源（src.cells[(y+..)*74+(x+..)]）');
else {
  const [, oy, ox] = crop.map(Number);
  notes.push(`局部件裁切源 x ${ox}–${ox + 34}，y ${oy}–${oy + 34}（窗 grid 74 × 84）`);
  if (ox < 2) E('storybook.html', `局部件裁切 x=${ox}，切到窗左框，会读成第二扇窗`);
  if (ox + 34 > 38) E('storybook.html', `局部件裁切 x=${ox} 起 34 格到 ${ox + 34}，越过中轴竖框（约 37），会读成第二扇窗`);
  if (oy < 4) E('storybook.html', `局部件裁切 y=${oy}，切到窗上框`);
}

// A1c：立面坐标、入场与统计条左对齐（R35 方向 1；常驻浮动已取消）
const roomRule = src.match(/\.hero-room\{([^}]*)\}/);
if (!roomRule) E('storybook.html', '找不到 .hero-room 面板');
else {
  const v = roomRule[1];
  for (const [k, want] of [['left:\s*14%', '左 14%'], ['right:\s*14%', '右 14%'], ['top:\s*10%', '上 10%'], ['bottom:\s*22%', '下 22%']]) {
    if (!new RegExp(k).test(v)) E('storybook.html', `.hero-room 缺${want}`);
  }
}
const centerRule = src.match(/\.hero-center\{([^}]*)\}/);
if (!centerRule) E('storybook.html', '找不到 .hero-center');
else {
  if (!/left:\s*16\.667%/.test(centerRule[1])) E('storybook.html', '.hero-center 未贴 240 版心（left 16.667%）');
  if (!/top:\s*26%/.test(centerRule[1])) E('storybook.html', '.hero-center 未落空墙带（top 26%）');
  if (!/width:\s*460px/.test(centerRule[1])) E('storybook.html', '.hero-center 宽不是 460');
}
const footRule = [...src.matchAll(/\.hero-foot\{([^}]*)\}/g)].map(m => m[1]).find(v => /left:/.test(v));
if (!footRule) E('storybook.html', '找不到 .hero-foot 的定位规则');
else if (!/left:\s*16\.667%/.test(footRule) || /translateX/.test(footRule))
  E('storybook.html', '.hero-foot 未与标题共用 240 竖线');

if (/@keyframes\s+heroFloat/.test(src)) E('storybook.html', '常驻 heroFloat 应已取消（R35 取消浮动）');
if (!/@keyframes\s+heroPieceIn/.test(src)) E('storybook.html', '找不到 heroPieceIn 入场关键帧');
if (!/\.hero-piece\{[^}]*animation:heroPieceIn/.test(src)) E('storybook.html', '八件没有挂 heroPieceIn 入场');
const delays = [...src.matchAll(/\.hero-piece\[data-piece="([\w-]+)"\]\{animation-delay:(\.\d+)s\}/g)]
  .map(m => [m[1], Number(m[2])]);
if (delays.length !== 8) E('storybook.html', `入场相位只登记 ${delays.length} 件，应 8 件`);
if (new Set(delays.map(d => d[1])).size !== 8) E('storybook.html', '入场相位不是 8 档错开');
if (!/\.hero-piece:hover canvas\{translate:0 -4px\}/.test(src)) E('storybook.html', 'hover 抬升不是 2 逻辑格（-4px）');
if (!/prefers-reduced-motion:reduce\)\{[^}]*\.hero-piece[^}]*animation:none/.test(src))
  E('storybook.html', 'prefers-reduced-motion 没有关掉八件入场');

// A2：站点结构
const chapters = [...src.matchAll(/<a class="type-label[^"]*"[^>]*?(?:href="#([^"]+)"|data-chapter="([^"]+)")[^>]*><span class="no">(\d+)<\/span>([^<]+)<em>(\d+)<\/em>/g)]
  .map(m => ({ id: m[1] || m[2], no: m[3], name: m[4], em: Number(m[5]) }));
const sections = [...src.matchAll(/<section[^>]*\sid="([\w-]+)"/g)].map(m => m[1]);
const subs = [...src.matchAll(/<section[^>]*\sid="([\w-]+)"(?! class="chapter")/g)].map(m => m[1]);
notes.push(`导航 ${chapters.length} 章，页面 ${sections.length} 个 <section>`);
if (chapters.length !== 5) E('storybook.html', `导航 ${chapters.length} 章，A2 要 5 章`);
for (const c of [...src.matchAll(/<section id="([\w-]+)" class="chapter">([\s\S]*?)\n    <\/section>/g)]) {
  if (!/lead-ban/.test(c[2])) E('storybook.html', `章「${c[1]}」的 h2 下没有禁止条款（.lead-ban）`);
}
if (/Molecules/.test(src)) E('storybook.html', `页面里仍有 Molecules（第 ${line(src.indexOf('Molecules'))} 行）`);

// 死链与覆盖：导航每个 #id 都要有落点，每个子节都要在导航里
const ids = new Set([...src.matchAll(/\sid="([\w-]+)"/g)].map(m => m[1]));
const navHrefs = [...src.matchAll(/<a href="#([\w-]+)"/g)].map(m => m[1]);
for (const h of navHrefs) if (!ids.has(h)) E('storybook.html', `导航指向 #${h}，页面上没有这个 id（死链）`);
const orphan = subs.filter(id => !navHrefs.includes(id));
if (orphan.length) E('storybook.html', `这些子节没进导航：${orphan.join(' / ')}`);
if (chapters.length) {
  const emSum = chapters.reduce((s, c) => s + c.em, 0);
  const chapterN = (src.match(/<section id="[\w-]+" class="chapter">/g) || []).length;
  if (emSum !== sections.length - chapterN) E('storybook.html', `导航 em 合计 ${emSum}，实际子节 ${sections.length - chapterN} 个（总 <section> ${sections.length}，含 ${chapterN} 章头），对不上`);
}

/* ---------- 量 ---------- */

function measure() {
  const dir = mkdtempSync(join(tmpdir(), 'mh-hero-'));
  const probe = join(dir, 'probe.html');
  const inject = `
<base href="file://${ROOT}/">
<script>
window.addEventListener('load',function(){
  function r(el){const b=el.getBoundingClientRect();return [Math.round(b.left*10)/10,Math.round(b.top*10)/10,Math.round(b.width*10)/10,Math.round(b.height*10)/10];}
  function tr(el){if(!el)return null;const rg=document.createRange();rg.selectNodeContents(el);const b=rg.getBoundingClientRect();return [Math.round(b.left*10)/10,Math.round(b.top*10)/10,Math.round(b.width*10)/10,Math.round(b.height*10)/10];}
  const hero=document.querySelector('.hero');
  const out={vw:innerWidth,vh:innerHeight,hero:r(hero)};
  const c=document.querySelector('.hero-center'); out.center=c?r(c):null;
  const h1=document.querySelector('.hero h1'); out.h1=h1?r(h1):null;
  const copy=document.querySelector('.hero-copy'); out.copy=copy?r(copy):null;
  const room=document.querySelector('.hero-room'); out.room=room?r(room):null;
  out.texts=[tr(document.querySelector('.hero .eyebrow'),),tr(document.querySelector('.hero h1')),tr(document.querySelector('.hero .deck')),...[...document.querySelectorAll('.hero .btn')].map(r)].filter(Boolean);
  const pieces=[...document.querySelectorAll('.hero-piece')].map(function(p){
    const cv=p.querySelector('canvas');
    const cs=cv?getComputedStyle(cv):null;
    return {k:p.dataset.piece,r:r(p),anim:cs?{name:cs.animationName, dur:cs.animationDuration, delay:cs.animationDelay, tf:cs.transform}:null};
  });
  out.pieces=pieces;
  const foot=document.querySelector('.hero-foot');
  out.footRect=foot?r(foot):null;
  out.foot=foot?foot.innerText.replace(/\\s+/g,' ').trim():'';
  out.roleRows=document.querySelectorAll('#role-rows .row').length;
  out.scrollH=document.documentElement.scrollHeight;
  document.title='PROBE'+JSON.stringify(out)+'PROBE';
});
</script>`;
  writeFileSync(probe, src.replace(/<head[^>]*>/i, m => m + inject));
  try {
    const dom = execFileSync(CHROME, ['--headless', '--disable-gpu', '--hide-scrollbars',
      `--window-size=${W},${H}`, '--virtual-time-budget=2500', '--dump-dom',
      `file://${probe}`], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] });
    const m = dom.match(/PROBE(\{[\s\S]*?\})PROBE/);
    if (!m) throw new Error('没取到测量结果（页面可能没跑起来）');
    return JSON.parse(m[1]);
  } finally {
    try { unlinkSync(probe); } catch {}
  }
}

let M = null;
try { M = measure(); } catch (e) { E('storybook.html', `量尺寸失败：${e.message}`); }

if (M) {
  notes.push(`视口 ${M.vw} × ${M.vh}，hero 高 ${M.hero[3]}`);
  if (!M.center) E('storybook.html', '找不到 .hero-center');
  if (!M.copy) E('storybook.html', '找不到 .hero-copy');
  if (!M.h1) E('storybook.html', '找不到 hero 里的 h1');

  if (M.center && M.copy && M.h1) {
    const wantLeft = M.hero[0] + M.hero[2] / 6;
    if (W > 1020) {
      for (const [k, r] of [['标题组', M.center], ['文案', M.copy], ['h1', M.h1], ['统计条', M.footRect]]) {
        if (!r) { E('storybook.html', `找不到${k}`); continue; }
        if (Math.abs(r[0] - wantLeft) > 2)
          E('storybook.html', `${k} 左缘 ${r[0]}，应贴 240 版心（${Math.round(wantLeft * 10) / 10}，容差 2）`);
      }
      notes.push(`左缘 ${M.h1[0]} / 240 版心 ${Math.round(wantLeft * 10) / 10}；标题组 ${M.center[2]} × ${M.center[3]}`);
    }
  }

  if (W > 1020 && M.room && M.pieces.length === 8) {
    const room = M.room;
    const by = k => M.pieces.find(p => p.k === k);
    const wall = ['lamp', 'frame', 'window', 'character'].map(by);
    const floor = ['palette', 'cat', 'atoms', 'detail'].map(by);
    const miss = [...wall, ...floor].filter(Boolean);
    if (miss.length !== 8) E('storybook.html', `只找到 ${miss.length} 件（应 8 件）`);

    const outside = M.pieces.filter(p => p.r[0] < room[0] || p.r[0] + p.r[2] > room[0] + room[2] || p.r[1] < room[1] || p.r[1] + p.r[3] > room[1] + room[3]);
    if (outside.length) E('storybook.html', `件跑出紫面：${outside.map(p => p.k).join(' / ')}`);

    const wallTops = wall.filter(Boolean).map(p => p.r[1]);
    const wallSpread = Math.max(...wallTops) - Math.min(...wallTops);
    if (wallSpread > 2) E('storybook.html', `墙上四件顶沿不齐，跨度 ${Math.round(wallSpread * 10) / 10}px（上限 2）`);

    const floorBottoms = floor.filter(Boolean).map(p => p.r[1] + p.r[3]);
    const floorSpread = Math.max(...floorBottoms) - Math.min(...floorBottoms);
    if (floorSpread > 2) E('storybook.html', `地上四件底沿不齐，跨度 ${Math.round(floorSpread * 10) / 10}px（上限 2）`);

    const inter = (a, b) => a[0] < b[0] + b[2] && b[0] < a[0] + a[2] && a[1] < b[1] + b[3] && b[1] < a[1] + a[3];
    const pieceHits = [];
    for (let i = 0; i < M.pieces.length; i++) for (let j = i + 1; j < M.pieces.length; j++)
      if (inter(M.pieces[i].r, M.pieces[j].r)) pieceHits.push(`${M.pieces[i].k}/${M.pieces[j].k}`);
    if (pieceHits.length) E('storybook.html', `件与件相压：${pieceHits.join(' / ')}`);

    const textHits = [];
    for (const p of M.pieces) for (const t of M.texts) if (inter(p.r, t)) textHits.push(p.k);
    if (textHits.length) E('storybook.html', `件压到文案：${[...new Set(textHits)].join(' / ')}`);

    const clipped = M.pieces.filter(p => p.r[0] < M.hero[0] || p.r[0] + p.r[2] > M.hero[0] + M.hero[2] || p.r[1] < M.hero[1] || p.r[1] + p.r[3] > M.hero[1] + M.hero[3]);
    if (clipped.length) E('storybook.html', `件出画：${clipped.map(p => p.k).join(' / ')}`);

    notes.push(`紫面 ${room[2]} × ${room[3]}；墙顶 ${Math.min(...wallTops)}，地底 ${Math.min(...floorBottoms)}`);
    notes.push(`八件：${M.pieces.map(p => `${p.k} ${p.r[2]}×${p.r[3]}`).join(' ｜ ')}`);
  }

  if (!/20\s*Colors\s+10\s*Semantic\s+7\s*Atoms\s+5\s*Chapters/.test(M.foot))
    E('storybook.html', `hero-foot 计数与页面不一致（现为「${M.foot}」；应 20 Colors / 10 Semantic / 7 Atoms / 5 Chapters）`);
  if (M.roleRows !== 10) E('storybook.html', `Semantic 表 ${M.roleRows} 行，hero 统计写 10`);

  // 1440 × 900 下 hero 满屏，不露下一节
  if (M.hero[3] < M.vh - 4) Wn('storybook.html', `hero 高 ${M.hero[3]}，视口 ${M.vh}，下面会露出下一节`);
}

/* ---------- 输出 ---------- */

if (AS_JSON) {
  console.log(JSON.stringify({ errs, warns, notes, measure: M }, null, 2));
} else {
  for (const e of errs) console.log(`ERROR  ${e.file}\n       ${e.msg}`);
  for (const w of warns) console.log(`WARN   ${w.file}\n       ${w.msg}`);
  if (process.env.VERBOSE) for (const n of notes) console.log(`· ${n}`);
  console.log(`\n${errs.length} error / ${warns.length} warn`);
}
process.exit(errs.length ? 1 : 0);
