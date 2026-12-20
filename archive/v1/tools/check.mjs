#!/usr/bin/env node
/* v1 遗留检查器，2026-12-20 由 R113 退役；口径见 design-system/spec/。 */
/* 规范与实现的对照检查。只读，不改任何文件。
   用法：node tools/check.mjs
   退出码：有 error 时 1，只有 warn 时 0。

   检查项：
   1 规范里的画幅与实现里的卡片档画布是否一致
   2 物件状态名是否越界
   3 Kept 是否只出现在卡面名牌
   4 行号锚点是否还在用
   5 硬编码 hex 是否与色板重复
   6 时长是否超出三档
   7 施工单是否堆积（notes 只许每线一份）
*/

import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..');
const read = (f) => fs.readFileSync(path.join(ROOT, f), 'utf8');

const issues = [];
const push = (level, file, msg) => issues.push({ level, file, msg });

const design = read('DESIGN.md');
const storybook = read('archive/v1/storybook.html');
const tokens = read('tokens.css');

/* ---------- 1 画幅 ---------- */

const card = (() => {
  const m = design.match(/画幅 \|\s*宽\s*(\d+)、高\s*(\d+)/);
  return m ? { w: Number(m[1]), h: Number(m[2]) } : null;
})();

if (!card) {
  push('error', 'DESIGN.md', '§CARDART 的画幅表解析失败：找不到「画幅 | 宽 130、高 90」。这条不能默认，先修规范格式。');
} else {
  const tags = [...storybook.matchAll(/<canvas[^>]*class="card-art"[^>]*>/g)].map((m) => m[0]);
  if (!tags.length) push('warn', 'storybook.html', '没找到 card-art 画布，可能已重构');
  tags.forEach((tag) => {
    const w = tag.match(/width="(\d+)"/);
    const h = tag.match(/height="(\d+)"/);
    if (!w || !h) return push('error', 'storybook.html', 'card-art 画布缺 width / height 属性');
    if (Number(w[1]) !== card.w || Number(h[1]) !== card.h) {
      push('error', 'storybook.html', `卡片档画布 ${w[1]}×${h[1]}，规范是 ${card.w}×${card.h}`);
    }
  });
  [...storybook.matchAll(/card\.width\s*=\s*(\d+)\s*;\s*card\.height\s*=\s*(\d+)/g)].forEach((m) => {
    if (Number(m[1]) !== card.w || Number(m[2]) !== card.h) {
      push('error', 'storybook.html', `脚本里 card 设为 ${m[1]}×${m[2]}，规范是 ${card.w}×${card.h}`);
    }
  });
}

/* ---------- 2 物件状态 ---------- */

const ALLOWED_STATES = ['default', 'locked'];

const stateLine = storybook.split('\n').find((l) => l.includes('OBJECT_STATES') && l.includes('='));
if (!stateLine) {
  push('warn', 'storybook.html', '找不到 OBJECT_STATES，物件状态需人工确认');
} else {
  const ids = [...stateLine.matchAll(/'([a-z]+)'/g)].map((m) => m[1]);
  const bad = ids.filter((n) => !ALLOWED_STATES.includes(n));
  if (bad.length) {
    push('error', 'storybook.html', `物件状态出现 ${bad.join(' / ')}。§MOTION 只认 ${ALLOWED_STATES.join(' / ')}。`);
  }
}

/* ---------- 3 Kept 的位置 ---------- */

storybook.split('\n').forEach((line, i) => {
  if (!/Kept/.test(line)) return;
  if (/<span>\s*Kept\s*<\/span>/.test(line)) return;
  push('warn', `storybook.html:${i + 1}`, 'Kept 只允许出现在物品卡名牌的 <span>Kept</span>，别拿它当状态名');
});

/* ---------- 4 行号锚点 ---------- */

const anchors = [...storybook.matchAll(/DESIGN\.md\s*L[\w, ]+/g)].map((m) => m[0].trim());
if (anchors.length) {
  const uniq = [...new Set(anchors)];
  push('error', 'storybook.html', `${uniq.length} 处行号锚点已失效，换成 §ID：${uniq.slice(0, 6).join(' | ')}${uniq.length > 6 ? ' …' : ''}`);
}

/* ---------- 5 硬编码 hex ---------- */

const palette = new Set(
  [...tokens.matchAll(/--palette-[\w-]+:\s*(#[0-9a-fA-F]{6})/g)].map((m) => m[1].toLowerCase())
);

for (const file of ['archive/v1/storybook.html', 'archive/v1/memory_house_base.html']) {
  const text = read(file);
  text.split('\n').forEach((line, i) => {
    if (/meta[^>]*theme-color/.test(line)) return;
    for (const m of line.matchAll(/#[0-9a-fA-F]{6}\b/g)) {
      if (palette.has(m[0].toLowerCase())) {
        push('warn', `${file}:${i + 1}`, `硬编码 ${m[0]} 与色板重复，应写 var(--palette-*)`);
      }
    }
  });
}

/* ---------- 6 时长 ---------- */

const OK_MS = ['0.2', '0.3', '0.5', '1.2'];

storybook.split('\n').forEach((line, i) => {
  for (const m of line.matchAll(/(\d+\.\d)\s*s\b/g)) {
    if (OK_MS.includes(m[1])) continue;
    /* 0.6s 不是第四档：只允许作为「2 帧 × 0.3s」的走位总时长，同一行必须出现 0.3 或 per node / total */
    if (m[1] === '0.6' && /0\.3|per node|total/i.test(line)) continue;
    push('warn', `storybook.html:${i + 1}`, `时长 ${m[1]}s 不在 0.3 / 0.5 / 1.2 三档（相位差 0.2 除外；0.6 = 2×0.3 的走位总时长不算）`);
  }
});

/* ---------- 7 notes ---------- */

const notesDir = path.join(ROOT, 'notes');
const ALLOWED_NOTES = ['house.md', 'storybook.md'];
if (fs.existsSync(notesDir)) {
  const extra = fs.readdirSync(notesDir).filter((f) => !f.startsWith('.') && !ALLOWED_NOTES.includes(f));
  if (extra.length) {
    push('warn', 'notes/', `notes/ 只许每线一份施工单（${ALLOWED_NOTES.join('、')}），多余：${extra.join('、')}。同名覆盖，验收通过即删。`);
  }
}

/* ---------- 9 三层不塌：组件不许直连 L1 色板 ---------- */

{
  const consumers = ['components.css', 'storybook.html', 'memory_house_base.html'];
  for (const f of consumers) {
    const abs = path.join(ROOT, f);
    if (!fs.existsSync(abs)) continue;
    read(f).split('\n').forEach((l, i) => {
      if (!l.includes('var(--palette-')) return;
      if (l.includes('raw-ok')) return;   // 行尾 /* raw-ok: 理由 */ 可豁免
      push('warn', `${f}:${i + 1}`, '越过语义层直连 L1 色板；先补语义槽 --color-* ，确属硬判断再写 /* raw-ok */');
    });
  }
}

/* ---------- 10 hero 件不许负偏移出界 ---------- */

{
  const lines = storybook.split('\n');
  lines.forEach((l, i) => {
    const m = l.match(/\.hero-piece\[data-piece="(\w+)"\]\{[^}]*left:-/);
    if (m) push('error', `storybook.html:${i + 1}`, `hero 件 ${m[1]} 用了负 left，会被 overflow:hidden 裁掉；距边至少 48px`);
  });
}


/* ---------- 11 token 卫生：页面不得自建第二套规范 ---------- */

function checkTokenHygiene() {
  const rootHtml = fs.readdirSync(ROOT).filter((f) => f.endsWith('.html'));
  const previewDir = path.join(ROOT, 'preview');
  const previewHtml = fs.existsSync(previewDir)
    ? fs.readdirSync(previewDir).filter((f) => f.endsWith('.html')).map((f) => `preview/${f}`)
    : [];
  const files = [...rootHtml, ...previewHtml].filter((f) => !f.startsWith('archive/v1/'));

  for (const rel of files) {
    const lines = read(rel).split('\n');
    const links = [];
    lines.forEach((line, i) => {
      for (const m of line.matchAll(/<link[^>]*href=["']([^"']+)["'][^>]*>/g)) {
        links.push({ href: m[1], line: i + 1 });
      }
    });
    const tokenLink = links.find((x) => /(^|\/)tokens\.css$/.test(x.href));
    const tokenUiLink = links.find((x) => /(^|\/)tokens-ui\.css$/.test(x.href));
    if (!tokenLink || !tokenUiLink) {
      const miss = [!tokenLink && 'tokens.css', !tokenUiLink && 'tokens-ui.css'].filter(Boolean).join(' / ');
      push('error', `${rel}:1`, `TOKEN-LINK 缺少 ${miss} 的 stylesheet 链接`);
    } else if (tokenLink.line > tokenUiLink.line) {
      push('error', `${rel}:${tokenLink.line}`, 'TOKEN-LINK 顺序反了：tokens.css 必须在 tokens-ui.css 之前');
    }

    lines.forEach((line, i) => {
      if (/:root\s*{/.test(line) || /html\s*{[^}]*--[\w-]+\s*:/.test(line)) {
        push('error', `${rel}:${i + 1}`, 'LOCAL-ROOT 页面内禁止再定义 :root / html 变量，字体与字号只读 tokens');
      }
      if (/@font-face/.test(line)) {
        push('error', `${rel}:${i + 1}`, 'FONT-DUP 页面内禁止自带 @font-face');
      }
      for (const m of line.matchAll(/font-family\s*:\s*([^;}]+)/g)) {
        const v = m[1].trim();
        if (/^var\(--font-[\w-]+/.test(v) || /^inherit$/.test(v)) continue;
        push('error', `${rel}:${i + 1}`, `FAMILY-RAW font-family 只能写 var(--font-*) 或 inherit，实际是 ${v}`);
      }
      for (const m of line.matchAll(/font-size\s*:\s*([0-9]+px)/g)) {
        push('error', `${rel}:${i + 1}`, `SIZE-RAW 禁止写死字号 ${m[1]}；改用 --type-micro / heading / display-m / display / display-xl`);
      }
    });
  }
}

checkTokenHygiene();

/* ---------- 输出 ---------- */

const errors = issues.filter((x) => x.level === 'error');
const warns = issues.filter((x) => x.level === 'warn');

const label = { error: 'ERROR', warn: 'WARN ' };

if (issues.length) {
  for (const it of [...errors, ...warns]) {
    console.log(`${label[it.level]}  ${it.file}\n      ${it.msg}`);
  }
} else {
  console.log('OK  没有发现问题');
}

console.log(`\n${errors.length} error / ${warns.length} warn`);

process.exit(errors.length ? 1 : 0);
