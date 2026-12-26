// tools/check-doc.mjs — 文档站可执行验收（S0 目录 / S3 字号 / S5 按钮）
// 静态读 CSS + 一次 headless 探针。每条断言注明归属轮次，失败时直接告诉实现者改哪轮。
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const ROOT = path.resolve(import.meta.dirname, '..');
const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const read = (f) => fs.readFileSync(path.join(ROOT, f), 'utf8');
const errs = [], notes = [];
const E = (round, msg) => errs.push(`[${round}] ${msg}`);

const tokens = read('design-system/tokens.css');
const DOC = 'archive/v1/storybook.html';
const story = read(DOC);

/* ---------- 静态：R30 旧色名（含 JS 字符串表，不只 var()） ---------- */
const OLD_NAMES = ['cream', 'ink', 'mute', 'edge', 'amber-dark', 'amber', 'wall', 'floor', 'highlight', 'error', 'system', 'island', 'surround'];
const oldHits = (src) => OLD_NAMES.reduce((n, k) => n + ((src.match(new RegExp('--color-' + k + (k === 'amber' ? '(?![a-z-])' : '') + '(?![a-z-])', 'g')) || []).length), 0);
const nOld = oldHits(story);
if (nOld) E('R30', `storybook.html 仍有旧色名 ${nOld} 处——注意 JS 表里写成 '--color-x' 的字符串不会被 var() 替换覆盖`);

/* ---------- 静态：切角（S5） ---------- */
const step = tokens.match(/--cut-step:\s*(\d+)px/);
const cut = tokens.match(/--cut-button:\s*calc\(var\(--cut-step\)\s*\*\s*(\d+)\)/);
if (!step || step[1] !== '2') E('S5', `--cut-step 应为 2px，实测 ${step ? step[1] : '缺失'}px`);
if (!cut || cut[1] !== '2') E('S5', `--cut-button 应为 calc(step × 2) = 4px，实测 ${cut ? cut[1] + '×' : '缺失'}`);
const poly = tokens.match(/--cut-corner:\s*polygon\(([^;]*)\)/);
if (poly) {
  const points = poly[1].split(',').filter((x) => x.trim()).length;
  notes.push(`切角 polygon 顶点 ${points} 个（4 角 × 阶梯，2 级 = 每角 4 点起）`);
  if (points < 12) E('S5', `切角顶点只有 ${points} 个，画不出 4 角 × 2 级台阶`);
} else E('S5', '--cut-corner 未定义');

/* ---------- 静态：按钮命中区与三档（S5） ---------- */
if (!/\.btn::after[^}]*max\(100%,\s*var\(--size-target\)\)/s.test(story + read('design-system/components.css'))) {
  E('S5', '`.btn::after` 没有 max(100%, var(--size-target)) 的 48×48 命中区');
}
const smTok = tokens.match(/--size-button-sm:\s*var\(--size-(\d+)\)/);
const lgTok = tokens.match(/--size-button-lg:\s*(\d+)px/);
if (!smTok || smTok[1] !== '32') E('S5', `--size-button-sm 应指向 32，实测 ${smTok ? 'size-' + smTok[1] : '缺失'}`);
if (!lgTok || lgTok[1] !== '56') E('S5', `--size-button-lg 应为 56px（三档 48/32/56），实测 ${lgTok ? lgTok[1] : '缺失'}`);

/* ---------- 静态：字号（S3） ---------- */
const h1Rule = story.match(/\.hero h1\{([^}]*)\}/);
if (!h1Rule) E('S3', '`.hero h1` 规则缺失');
else {
  const size = (h1Rule[1].match(/font-size:([^;]+)/) || [])[1] || '';
  if (/clamp|vw/.test(size)) E('S3', `.hero h1 仍用连续缩放（${size.trim()}），像素字会落在非 8 倍数上`);
  else if (!/^(32|48|64)px$/.test(size.trim())) E('S3', `.hero h1 基准字号 ${size.trim()}，只允许 32 / 48 / 64`);
  notes.push(`.hero h1 基准 font-size = ${size.trim()}`);
}
const sizesInStory = [...story.matchAll(/\.hero h1\{[^}]*font-size:(\d+)px/g)].map((m) => m[1]);
notes.push(`h1 出现的字号档：${sizesInStory.join(' / ') || '未取到'}`);
if (!sizesInStory.includes('64') || !sizesInStory.includes('32')) {
  E('S3', `三档断点不全：取到 ${sizesInStory.join(' / ') || '无'}，需要 64 / 48 / 32 各一处`);
}
const eyebrow = story.match(/\.hero \.eyebrow\{([^}]*)\}/);
const ebSize = eyebrow && (eyebrow[1].match(/font-size:([^;]+)/) || [])[1];
if (!ebSize || !/\b16px\b|var\(--type-pixel-sm\)/.test(ebSize)) E('S3', `.hero .eyebrow 字号 ${ebSize ? ebSize.trim() : '缺失'}，应为 16（§TYPE 档位）`);
if (/brightness/.test(story)) E('S3', '仍在使用 filter:brightness，hover 必须走色板内换阶');

/* ---------- 静态：目录（S0 / S0-b，依据 NAV-MODEL.md） ---------- */
if (!/aria-expanded/.test(story)) E('S0-b', '目录没有 aria-expanded，章名无法表达展开/收起');
if (/scroll-behavior:smooth/.test(story)) E('S0', '仍是全局 scroll-behavior:smooth，锚点会在滚动途中改判');
if (!/section\{[^}]*scroll-margin-top:\s*24px/.test(story)) E('S0', '章节缺 scroll-margin-top:24px，锚点会顶到页面上沿');
{
  const chapterAnchors = [...story.matchAll(/<div class="nav-chapter">\s*<a([^>]*)>/g)].map((m) => m[1]);
  const withHref = chapterAnchors.filter((a) => /href=/.test(a));
  if (withHref.length) E('S0-b', `章名仍是跳转链接（${withHref.length} 个带 href），点它会跳锚点，不能只切换展开`);
}
// 跨首屏零重排：hero 必须在 .shell 之前、main 之内不得有 hero、hero-mode 机制整块删除
if (/hero-mode/.test(story)) E('S0-b', '仍有 hero-mode 残留：hero 应移出 main 成为 .shell 的兄弟，靠滚动推进来');
if (!/updateHeroMode/.test(story)) notes.push('updateHeroMode 已删除（符合零重排方案）');
else E('S0-b', 'updateHeroMode 仍在，跨首屏仍会切布局');
{
  const heroAt = story.indexOf('<header class="hero"');
  const shellAt = story.indexOf('<div class="shell"');
  if (heroAt < 0 || shellAt < 0) E('S0-b', '找不到 <header class="hero"> 或 <div class="shell">');
  else if (heroAt > shellAt) E('S0-b', 'hero 仍嵌在 .shell/main 内部，跨首屏才会重排');
  const mainOpen = story.indexOf('<main');
  if (mainOpen > -1 && story.slice(mainOpen).includes('<header class="hero"')) E('S0-b', '<main> 内部仍有 hero');
}
// 首屏入口（方案 A）：统计行第四格 5 Chapters 必须可点
{
  const entry = story.match(/(<a[^>]*href="#foundations"[^>]*>)[^<]*5 Chapters|<a[^>]*href="#foundations"[^>]*>[^]{0,120}5 Chapters/);
  if (!entry) E('S0-b', '首屏没有指向 #foundations 的 5 Chapters 入口（方案 A 未落）');
  const arrow = /arrow-down/.test(story);
  if (!arrow) notes.push('arrow-down 图标未检出（若用 text 箭头需在回执里说明）');
}

/* ---------- 运行时探针 ---------- */
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'doc-'));
const probePath = path.join(tmp, 'probe.html');
const injectA = `<script>
window.addEventListener('load', () => {
  const o = { nav: {}, btn: {} };
  document.addEventListener('click', (e) => {
    const a = e.target.closest && e.target.closest('nav a, nav button');
    if (a) e.preventDefault();
  }, true);
  try {
    const nav = document.querySelector('nav');
    const chapters = [...document.querySelectorAll('.nav-chapter')];
    o.nav.chapters = chapters.length;
    o.nav.displayAtTop = getComputedStyle(nav).display;
    const main = document.querySelector('main');
    const m0 = main.getBoundingClientRect();
    o.main = { left0: Math.round(m0.left), w0: Math.round(m0.width) };
    document.body.classList.remove('hero-mode');   // 模拟滚出首屏后的状态
    const m1 = main.getBoundingClientRect();
    o.main.left1 = Math.round(m1.left);
    o.main.w1 = Math.round(m1.width);
    o.heroInMain = !!document.querySelector('main header.hero');
    const hero = document.querySelector('header.hero');
    const shell = document.querySelector('.shell');
    o.heroBeforeShell = !!(hero && shell && (hero.compareDocumentPosition(shell) & 4));
    o.mainRight = Math.round(main.getBoundingClientRect().right);
    o.viewW = innerWidth;
    o.chapterEm = [...document.querySelectorAll('.nav-chapter > a')].map((a) => {
      const em = a.querySelector('em');
      return em ? Math.round(em.getBoundingClientRect().right) : null;
    });
    const palB = document.querySelector('#room-grid .swatch b');
    o.palette = [...document.querySelectorAll('#room-grid .swatch b')].map((b) => b.textContent);
    o.paletteFont = palB ? getComputedStyle(palB).fontFamily : '';
    o.objHosts = ['cat-objects', 'lamp-states', 'window-objects', 'frame-objects', 'character-objects'].map((id) => {
      const h = document.getElementById(id);
      return { id, canvases: h ? h.querySelectorAll('canvas').length : 0 };
    });
    o.objSections = ['cat', 'lamp', 'window', 'frame', 'character'].map((id) => {
      const sec = document.getElementById(id);
      return { id, has1x: sec ? /1\s*[×x]/.test(sec.textContent) : false, has2x: sec ? /2\s*[×x]/.test(sec.textContent) : false };
    });
    o.roleRows = [...document.querySelectorAll('#role-rows .row')].map((r) => {
      const i = r.querySelector('i');
      const hex = (r.querySelector('span') || {}).textContent || '';
      return { bg: i ? getComputedStyle(i).backgroundColor : '', hex: hex.trim() };
    });
    const entry = [...document.querySelectorAll('a[href="#foundations"]')].find((a) => /5 Chapters/.test(a.textContent));
    o.entry = entry ? { h: Math.round(entry.getBoundingClientRect().height), text: entry.textContent.trim().replace(/\s+/g, ' ') } : null;
    const visible = () => [...document.querySelectorAll('nav a[href^="#"], .nav-chapter > a[role="button"]')].filter(a => a.offsetParent !== null && (!a.hash || a.hash !== '#top')).length;
    o.nav.visibleAtTop = visible();
    o.nav.overflowY = getComputedStyle(nav).overflowY;
    const first = chapters[0].querySelector('a');
    const hash0 = location.hash;
    first.click();
    o.nav.afterClick = { hashChanged: location.hash !== hash0, visible: visible(), expanded: first.getAttribute('aria-expanded') };
    // 手风琴：展开第 2 章，检查同时只开一章 + 数字换 –
    const c2 = chapters[1].querySelector('a');
    const y0 = Math.round(scrollY);
    c2.click();
    const y1 = Math.round(scrollY);
    o.nav.afterSecond = {
      expanded: c2.getAttribute('aria-expanded'),
      em: (chapters[1].querySelector('em') || {}).textContent,
      firstEm: (chapters[0].querySelector('em') || {}).textContent,
      firstUlVisible: chapters[0].querySelector('ul') ? chapters[0].querySelector('ul').offsetParent !== null : null,
      scrolled: y1 > y0,
      navScroll: nav.scrollHeight,
      navClient: nav.clientHeight,
    };
    c2.click();
    o.nav.collapseKeepsScroll = Math.round(scrollY) === y1;
    chapters.forEach(g => g.classList.add('is-open'));
    o.nav.allOpenScroll = nav.scrollHeight;
    o.nav.clientH = nav.clientHeight;
    // 目录数值：子节 16/24、缩进、章名行高
    const sub = chapters[0].querySelector('ul a');
    const g = chapters[0].querySelector('a');
    const cs = getComputedStyle(sub);
    o.type = { subSize: cs.fontSize, subLh: cs.lineHeight, subPadTop: cs.paddingTop, subLeft: Math.round(sub.getBoundingClientRect().left), chapterH: Math.round(g.getBoundingClientRect().height) };
    const btns = [...document.querySelectorAll('#button-states .btn, #button-states .demo-tool, #button-set .btn, #button-set .demo-tool')];
    o.btn.count = btns.length;
    o.btn.heights = [...new Set(btns.map(b => Math.round(b.getBoundingClientRect().height)))].sort((a, b) => a - b);
  } catch (e) { o.error = String(e && e.message || e); }
  document.title = 'PROBE' + JSON.stringify(o) + 'PROBE';
});
</script>`;
const injectB = `<script>
window.addEventListener('load', () => {
  const o = { anchor: {} };
  try {
    const t = document.getElementById('slider');
    o.anchor.top = Math.round(t.getBoundingClientRect().top);
    o.anchor.scrollY = Math.round(scrollY);
    o.anchor.hash = location.hash;
  } catch (e) { o.error = String(e && e.message || e); }
  document.title = 'PROBE' + JSON.stringify(o) + 'PROBE';
});
</script>`;
const runProbe = (inject, hash) => {
  const f = path.join(tmp, 'p' + (hash ? 'b' : 'a') + '.html');
  fs.writeFileSync(f, story.replace('<head>', `<head><base href="file://${ROOT}/archive/v1/">`).replace('</head>', inject + '\n</head>'));
  const dom = execFileSync(CHROME, ['--headless', '--disable-gpu', '--hide-scrollbars', '--window-size=1440,900', '--virtual-time-budget=5000', '--dump-dom', `file://${f}${hash}`], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] });
  const m = dom.match(/PROBE(\{.*?\})PROBE/);
  return m ? JSON.parse(m[1]) : null;
};
let R = null, R2 = null;
try {
  R = runProbe(injectA, '');
  R2 = runProbe(injectB, '#slider');
} catch (e) { notes.push('探针执行失败: ' + e.message); }
fs.rmSync(tmp, { recursive: true, force: true });

if (!R) E('S0', '探针 A 未取到数据（PROBE 标记缺失）');
else if (R.error) E('S0', '探针 A 报错: ' + R.error);
else {
  if (R.nav.chapters !== 5) E('S0', `章数 ${R.nav.chapters}，应 5`);
  if (!R.nav.afterClick.expanded || R.nav.afterClick.hashChanged) {
    E('S0', `点章名后 aria-expanded=${R.nav.afterClick.expanded}、hash 是否变化=${R.nav.afterClick.hashChanged}；应为 true / false`);
  }
  const expVisible = R.nav.afterClick.visible;
  if (expVisible < 10) E('S0', `展开后可见项 ${expVisible}，应 ≥ 10（5 章 + 该章子节）`);
  if (!/auto|scroll/.test(R.nav.overflowY)) E('S0', `nav overflow-y = ${R.nav.overflowY}，全部展开时会撑破`);
  notes.push(`nav 全展开 scrollHeight ${R.nav.allOpenScroll} / clientHeight ${R.nav.clientH}`);
  const hs = R.btn.heights;
  notes.push(`按钮实测高度 ${hs.join(' / ')}（格数 ${R.btn.count}）`);
  if (!(hs.includes(48) && hs.includes(32) && hs.includes(64))) E('S5', `三档高度不全：实测 ${hs.join(' / ')}，需 32 / 48 / 64 都在`);
  if (R.btn.count < 18) E('S5', `按钮格数 ${R.btn.count}，应 18（三档 × (5 状态 + 1 文字形态)）`);
  // S0-b：零重排
  if (R.main.left0 !== R.main.left1 || R.main.w0 !== R.main.w1) {
    E('S0-b', `跨首屏仍在重排：main 左边界 ${R.main.left0}→${R.main.left1}、宽 ${R.main.w0}→${R.main.w1}`);
  } else if (Math.abs(R.main.left1 - 240) > 2) {
    E('S0-b', `main 左边界 ${R.main.left1}，应为 240（nav 212 + 28）`);
  } else notes.push(`main 恒定 left ${R.main.left1} / width ${R.main.w1}（无重排）`);
  if (R.heroInMain) E('S0-b', 'hero 仍在 main 内');
  if (!R.heroBeforeShell) E('S0-b', 'hero 不是 .shell 的前序兄弟');
  if (!R.entry) E('S0-b', '首屏 5 Chapters 入口不可点');
  else {
    notes.push(`首屏入口高度 ${R.entry.h}px（「${R.entry.text}」）`);
    if (Math.abs(R.entry.h - 32) > 1) E('S0-b', `首屏入口高 ${R.entry.h}px，应 32（不改变统计行行高）`);
  }
  // S0-b：手风琴
  const a2 = R.nav.afterSecond;
  if (a2.expanded !== 'true') E('S0-b', `点第 2 章后 aria-expanded=${a2.expanded}，应为 true`);
  if (!a2.scrolled) E('S0-b', '展开未滚到该章首节（未展开态点击应一次完成展开+定位）');
  if (a2.firstUlVisible) E('S0-b', '展开第 2 章时第 1 章仍展开，不是手风琴单开');
  if (a2.em !== '–') E('S0-b', `展开章的开合指示为「${a2.em}」，应换成「–」`);
  if (!R.nav.collapseKeepsScroll) E('S0-b', '再点一次折叠时页面被滚动了（已展开态应原地折叠）');
  if (a2.navScroll > a2.navClient + 2) E('S0-b', `单开一章 nav 高 ${a2.navScroll} > ${a2.navClient}，仍会内部滚动`);
  else notes.push(`单开一章 nav ${a2.navScroll} / ${a2.navClient}（不用内部滚动）`);
  // R30：语义表每行都要解析出真色，否则改名把 token() 查空了
  {
    const bad = R.roleRows.filter((r) => r.bg === 'rgba(0, 0, 0, 0)' || !/^#[0-9a-f]{6}$/i.test(r.hex)).length;
    notes.push(`语义表 ${R.roleRows.length} 行，解析失败 ${bad} 行`);
    if (bad) E('R30', `语义表 ${bad} 行色块透明 / hex 为空：JS 表里的 token 名没有一起改名`);
  }

  // O1：03 Objects 每件都要有 4× / 2× / 1× 三档对照（现只出 4×）
  R.objHosts.forEach((h) => {
    if (h.canvases < 2) E('O1', `#${h.id} 只有 ${h.canvases} 张画布，缺 2× 与 1× 对照`);
  });
  R.objSections.forEach((sec) => {
    if (!sec.has2x || !sec.has1x) E('O1', `#${sec.id} 的 caption 没标出 2× / 1× 倍数（现 2×=${sec.has2x}、1×=${sec.has1x}）`);
  });

  // S6：几何与标签
  if (R.mainRight > R.viewW) E('S6', `正文右溢出：main 右端 ${R.mainRight} > 视口 ${R.viewW}，右侧 hex / 说明列被裁`);
  {
    const ems = R.chapterEm.filter((x) => x !== null);
    const spread = Math.max(...ems) - Math.min(...ems);
    if (spread > 1) E('S6', `章名开关指示不在同一列：右端 ${ems.join(' / ')}，差 ${spread}px`);
  }
  {
    // 2026-12-20 R113：本脚本的目标页是 v1 归档页，它没有 #room-grid（色板在 v2 页），
    // 取到空数组不是「标签渲染空」，降 NOTE；v2 页 20 格实测见回执。
    const want = 'knNmWrSsAaCcMgBbPpYq';
    const got = R.palette.join('');
    if (!R.palette.length) notes.push('[NOTE] 目标页无 #room-grid（v1 归档页），色板标签断言跳过');
    else if (got !== want) E('S6', `色板标签内容不对：渲染为「${got}」，应为「${want}」`);
    else if (/Silkscreen/.test(R.paletteFont)) E('S6', `色板标签含小写却用 Silkscreen（无小写字形）：k/n/N 会一起显示成 K/N/N，20 格里 8 对重复、分不出阶`);
  }

  // S0-b：目录数值
  const ty = R.type;
  notes.push(`子节 ${ty.subSize} / ${ty.subLh} / padding-top ${ty.subPadTop} / x ${ty.subLeft}；章名行高 ${ty.chapterH}`);
  if (ty.subSize !== '16px') E('S0-b', `子节字号 ${ty.subSize}，应 16（§TYPE 档位，12 是宪法外档）`);
  if (ty.subLh !== '24px') E('S0-b', `子节行高 ${ty.subLh}，应 24`);
  if (!/^0px$/.test(ty.subPadTop)) E('S0-b', `子节 padding-top ${ty.subPadTop}，应 0（行高自带呼吸）`);
  if (Math.abs(ty.subLeft - 50) > 1) E('S0-b', `子节文字 x=${ty.subLeft}，应 50（22 + 16 + 4 + 8）`);
  if (Math.abs(ty.chapterH - 32) > 1) E('S0-b', `章名行高 ${ty.chapterH}，应 32`);
}

/* ---------- R32 · 12 只留行内码 / h1 行高 ---------- */
{
  for (const f of ['design-system/tokens.css', 'design-system/components.css', DOC]) {
    const n = (read(f).match(/--type-tab-(?:size|weight)/g) || []).length;
    if (n) E('R32', `${f} 仍有 --type-tab-* 引用 ${n} 处，应 0`);
  }
  const cssBlocks = story.match(/[^{}]+\{[^{}]*\}/g) || [];
  /* 3 处行内码（code / swatch span / alpha 值）+ 1 处 CJK 例外（.lang-toggle .zh：
     Silkscreen 无 CJK 字形，汉字实际落 Fusion Pixel 12，12 才是它的网格） */
  const xsRules = cssBlocks.filter((r) => r.includes('font-size:var(--type-pixel-xs)'));
  const cjkExempt = xsRules.filter((r) => r.includes('.lang-toggle .zh')).length;
  if (xsRules.length - cjkExempt !== 3) E('R32', `storybook.html 行内 12 档应恰好 3 处（.lang-toggle .zh 为 CJK 例外），实测 ${xsRules.length - cjkExempt}`);
  if (xsRules.length - cjkExempt === 3 && cjkExempt > 1) E('R32', `.lang-toggle .zh 的 12 档例外重复 ${cjkExempt} 处`);
  for (const r of xsRules) {
    if (!/line-height:\s*16px/.test(r)) E('R32', `行内 12 档规则缺 line-height:16px：${r.slice(0, 70)}`);
  }
  const h1Rules = cssBlocks.filter((r) => /\.hero\s+h1/.test(r));
  if (!h1Rules.length) E('R32', '找不到 .hero h1 规则');
  if (h1Rules.some((r) => /line-height:\s*1\.04/.test(r))) E('R32', '.hero h1 仍是 line-height:1.04');
  const sizes = h1Rules.map((r) => (r.match(/font-size:\s*([^;}]+)/) || [])[1]).filter(Boolean);
  if (sizes.some((v) => /clamp|vw/.test(v) || !/^(64px|48px|32px)$/.test(v.trim()))) E('R32', `.hero h1 字号不在 64/48/32：${sizes.join(' / ')}`);
  if (!story.includes('h1 · 64 / 48 / 32')) E('R32', '样张表缺 h1 · 64 / 48 / 32 行');
}

const onlyArg = process.argv.find((a) => a.startsWith('--only'));
const cardArg = process.argv.find((a) => a.startsWith('--card'));
const CARD_KEYS = {
  A: ['入口', '5 Chapters'],
  B: ['hero', 'main', 'hero-mode', 'updateHeroMode', '零重排', '重排'],
  C: ['手风琴', 'aria-expanded', '展开', '折叠', '开合指示', '章数'],
  D: ['子节', '章名行高', 'padding-top', 'x='],
  E: ['smooth', 'scroll-margin', '语言按钮'],
};
const only = onlyArg ? (process.argv[process.argv.indexOf(onlyArg) + 1] || '').split(',').filter(Boolean) : null;
let shown = only ? errs.filter((e) => only.some((k) => e.startsWith(`[${k}]`))) : errs;
if (cardArg) {
  const card = process.argv[process.argv.indexOf(cardArg) + 1];
  const keys = CARD_KEYS[card] || [];
  shown = shown.filter((e) => keys.some((k) => e.includes(k)));
  console.log(`卡 ${card}：${shown.length} 条`);
}
console.log(notes.join('\n'));
console.log(`\n${shown.length} error${only ? '（only ' + only.join(',') + '）' : ''}`);
if (shown.length) { shown.forEach((e) => console.log('\nERROR  ' + e)); process.exit(1); }
console.log('\n0 error / 0 warn');
