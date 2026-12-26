#!/usr/bin/env node
// check-workbench.mjs — R164 §5：文档站「工作台」结构回归门禁
//
// 为什么需要它：R146 N7 → 常驻化 → R161/R162/R163/R164 四层缺陷能在 `preflight` 全绿的情况下
// 一路通过，因为 check-ui / check-elevation 只查组件用量与线影，**不查页面结构**。
// 「抽屉外壳残留」「常驻列圆角」「样本被 375 右栏裁掉」「单 story 卡沿用上一张卡」四件事，
// 肉眼看像同一个 bug，机器看是四件不同的事。这里把它们各自钉成一个断言。
//
// 断言（R164 §5 四条）：
//   W1 1440 三栏几何：目录 200±2 / main 640–760 / 右栏 400–430；目录与右栏 sticky 且可见
//   W2 右栏外壳：左上/左下圆角 = 0；close / scrim / toggle 在 ≥1360 全部 display:none
//   W3 逐卡样本不溢出：`#workpreview-stage` 的 scrollWidth ≤ clientWidth + 2
//   W4 逐卡内容匹配：`#workpreview-context` 以该卡标题开头、舞台至少 1 个子节点、
//      除 palette 卡外不得出现 `#palette-inspector`
//
// 与票面的两处偏差（现场为准）：
//   ① 票面写「三者 position 均为 sticky」，实测 `main` 是 static（只有目录与右栏 sticky），
//      故 W1 只要求目录/右栏 sticky，main 只要不是 fixed/absolute。
//   ② 票面写「32 卡」，实测卡片数是运行时算的（当前 31 张卡 + palette 舞台），W3/W4 按实际数量遍历，
//      不写死 32。
//
// 取卡的做法：点目录条目（`.worktoc__item[data-target]`）——它的 handler 里是**同步**的
// `setActive()`，比 scroll / hash 探针稳定得多（scroll 探针在 headless 下不可复现，见
// R139-preview-unification.md §9 的探针死路）。
//
// 用法：node tools/check-workbench.mjs [--file=index.html] [--json] [--w=1440]
// 判定：任一 FAIL → exit 1（票面「任一条 FAIL 即阻断合并」）。

import { execFileSync } from 'node:child_process';
import { mkdtempSync, writeFileSync, readFileSync, unlinkSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const ROOT = new URL('..', import.meta.url).pathname;
const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';

const PROBE = `<script>
window.requestAnimationFrame=cb=>setTimeout(()=>cb(performance.now()),16);
window.addEventListener('load',()=>setTimeout(()=>{
  const px = v => Math.round(parseFloat(v) * 100) / 100;
  const toc = document.getElementById('worktoc');
  const main = document.querySelector('main');
  const rail = document.getElementById('workpreview');
  const stage = document.getElementById('workpreview-stage');
  const cs = el => el ? getComputedStyle(el) : null;
  const geo = {
    tocW: toc ? px(toc.getBoundingClientRect().width) : null,
    mainW: main ? px(main.getBoundingClientRect().width) : null,
    railW: rail ? px(rail.getBoundingClientRect().width) : null,
    tocPos: cs(toc)?.position || null,
    mainPos: cs(main)?.position || null,
    railPos: cs(rail)?.position || null,
    tocVis: cs(toc)?.visibility || null,
    railVis: cs(rail)?.visibility || null,
    railRTL: rail ? px(cs(rail).borderTopLeftRadius) : null,
    railRBL: rail ? px(cs(rail).borderBottomLeftRadius) : null,
    /* R167：两栏合并成 .panel，关闭键/遮罩/浮动开关都只按 --lead / --trail 分。 */
    closeDisp: cs(document.querySelector('.panel--trail .panel__close'))?.display || 'missing',
    scrimDisp: cs(document.querySelector('.panel__scrim'))?.display || 'missing',
    toggleDisp: cs(document.querySelector('.panel__toggle--trail'))?.display || 'missing'
  };
  const cards = [...document.querySelectorAll('.bento > .card[id]')].filter(c => c.id !== 'workpreview-stage');
  /* 预览源打上归属卡：buildPreview() 会把节点搬进右栏，搬走后仍能认回是哪张卡的。 */
  cards.forEach(c => c.querySelectorAll('.pv-var, .pv-src').forEach(n => { n.dataset.pvOwner = c.id; }));
  const per = [];
  for (const card of cards) {
    const item = document.querySelector('.worktoc__item[data-target="' + card.id + '"]');
    if (item) item.click();
    const ctx = (document.getElementById('workpreview-context')?.textContent || '').trim();
    const box = stage.getBoundingClientRect();
    const live = stage.querySelector('.workpreview__live');
    per.push({
      id: card.id,
      title: (card.dataset.title || card.querySelector('h3')?.textContent || card.id).trim(),
      ctx,
      kids: stage.children.length,
      own: !!stage.querySelector('[data-pv-owner="' + card.id + '"]'),
      inspector: !!stage.querySelector('#palette-inspector'),
      sw: Math.round(stage.scrollWidth),
      cw: Math.round(stage.clientWidth),
      liveOverflow: live ? getComputedStyle(live).overflowX : 'missing',
      h: Math.round(box.height)
    });
  }
  document.title = 'PROBE::' + encodeURIComponent(JSON.stringify({ geo, per, docH: document.documentElement.scrollHeight }));
},2200));</script>`;

const fileArg = process.argv.find(a => a.startsWith('--file='));
const target = fileArg ? fileArg.slice(7) : 'index.html';
const width = (process.argv.find(a => a.startsWith('--w=')) || '--w=1440,900').slice(4);
const asJson = process.argv.includes('--json');

function run() {
  const src = readFileSync(join(ROOT, target), 'utf8');
  const probePath = join(ROOT, '_workbench-probe.html');
  writeFileSync(probePath, src.replace('</head>', PROBE + '</head>'));
  let dom = '';
  try {
    dom = execFileSync(CHROME, [
      '--headless=new', '--disable-gpu', '--no-first-run', '--hide-scrollbars',
      '--force-prefers-reduced-motion',
      '--user-data-dir=' + mkdtempSync(join(tmpdir(), 'wb-')),
      '--window-size=' + width, '--virtual-time-budget=20000',
      '--dump-dom', 'file://' + probePath,
    ], {
      encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'], maxBuffer: 64 << 20,
      // Chrome 偶尔不退出（会攒成几十个僵尸 headless 进程，把盘写满）——到点强杀，只要 stdout 里有 PROBE 就照常判定。
      timeout: 150000, killSignal: 'SIGKILL'
    });
  } catch (e) {
    // Chrome 偶发以 exit 2 结束（收尾报错），只要 stdout 里有 PROBE 就照样解析。
    dom = (e && e.stdout) || '';
  } finally {
    try { unlinkSync(probePath); } catch {}
  }
  const m = dom.match(/<title>PROBE::([^<]*)/);
  if (!m) throw new Error('NO_PROBE');
  return JSON.parse(decodeURIComponent(m[1]));
}

/* Chrome 偶发起不来（尤其在磁盘吃紧时），重试一次再判失败——否则门禁会假红。 */
let res = null, lastErr = null;
for (let attempt = 1; attempt <= 2 && !res; attempt++) {
  try { res = run(); } catch (e) { lastErr = e; }
}
if (!res) {
  console.error('check-workbench: 探针没跑起来（' + target + ' @' + width + '）：' + (lastErr && lastErr.message));
  process.exit(1);
}
const rows = [];
const push = (id, ok, detail) => rows.push({ id, ok, detail });

// ── W1 三栏几何
const g = res.geo;
const inRange = (v, lo, hi) => typeof v === 'number' && v >= lo && v <= hi;
const w1 = inRange(g.tocW, 198, 202) && inRange(g.mainW, 640, 760) && inRange(g.railW, 400, 430)
  && g.tocPos === 'sticky' && g.railPos === 'sticky'
  && !/^(fixed|absolute)$/.test(g.mainPos || '')
  && g.tocVis === 'visible' && g.railVis === 'visible';
push('W1 三栏几何@1440', w1,
  `toc ${g.tocW}±2/${g.tocPos}/${g.tocVis} · main ${g.mainW} 640–760/${g.mainPos} · rail ${g.railW} 400–430/${g.railPos}/${g.railVis}`);

// ── W2 右栏外壳
const w2 = g.railRTL === 0 && g.railRBL === 0
  && g.closeDisp === 'none' && g.scrimDisp === 'none' && g.toggleDisp === 'none';
push('W2 右栏外壳', w2,
  `radius ${g.railRTL}/${g.railRBL}（须 0/0）· close ${g.closeDisp} · scrim ${g.scrimDisp} · toggle ${g.toggleDisp}`);

// ── W3 逐卡「宽样本可滚、不被裁」
// R163 的修法是：右栏本体不横滚，宽样本在 `.workpreview__live` 里滚（overflow-x:auto）。
// 所以两条都要成立：① 舞台自己不横滚；② live 确实是滚动容器（hidden/clip 就是把样本裁掉）。
const stageScroll = res.per.filter(c => c.sw > c.cw + 2);
// palette 卡舞台里是色板 inspector（不是样本），没有 .workpreview__live，单独排除。
const clipped = res.per.filter(c => c.id !== 'palette' && !['auto', 'scroll'].includes(c.liveOverflow));
push('W3 样本溢出', stageScroll.length === 0 && clipped.length === 0,
  (stageScroll.length ? `舞台横滚 ${stageScroll.length} 张：` + stageScroll.map(c => `${c.id} +${c.sw - c.cw}`).join(' / ') + ' · ' : '舞台 0 张横滚 · ')
  + (clipped.length ? `不可滚 ${clipped.length} 张：` + clipped.map(c => `${c.id} overflow-x:${c.liveOverflow}`).join(' / ')
    : `live 全部 overflow-x:auto`));

// ── W4 逐卡内容匹配
// R164 的真 bug 是「换卡不重建」——context 会更新，但舞台里还是上一张卡的东西。
// 所以只比 context 不够，必须认定舞台里的节点确实属于当前卡（探针已给源打 data-pv-owner）。
const bad = res.per.filter(c => {
  const ctxOk = c.ctx.toLowerCase().startsWith(c.title.toLowerCase());
  const ownOk = c.id === 'palette' ? c.kids >= 1 : (c.own && c.kids >= 1);
  const inspOk = c.id === 'palette' || !c.inspector;
  return !(ctxOk && ownOk && inspOk);
});
push('W4 内容匹配', bad.length === 0,
  bad.length ? `${bad.length} 张不符：` + bad.map(c => `${c.id}[ctx="${c.ctx.slice(0, 20)}" own=${c.own} kids=${c.kids} insp=${c.inspector}]`).join(' / ')
    : `${res.per.length} 张：context 一致、舞台节点归属当前卡、无 palette 泄漏`);

const fails = rows.filter(r => !r.ok);
if (asJson) {
  console.log(JSON.stringify({ target, width, docH: res.docH, rows, cards: res.per }, null, 2));
} else {
  console.log(`check-workbench（${target} @${width}, docH ${res.docH}）`);
  rows.forEach(r => console.log(`  ${r.ok ? '✓' : '✗'} ${r.id.padEnd(16)} ${r.detail}`));
  console.log(`check-workbench: ${fails.length} error（${rows.length} 条断言）`);
}
process.exit(fails.length ? 1 : 0);
