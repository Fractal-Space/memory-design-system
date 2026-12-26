// tools/check-contrast.mjs — 外壳色板的对比度闸门（只查 design-system/tokens.css）
// 硬规则（低于即 error）：正文/说明/落点字 ≥4.5，禁用 ≥2.5，action 上的字 ≥4.5
// 软规则（记 note 不报错）：brand 只够 ≥16px 半粗或图形；danger 不承载小字；border 只作装饰分隔
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..');
const read = (f) => fs.readFileSync(path.join(ROOT, f), 'utf8');
const src = read('design-system/tokens.css');

const defs = {};
for (const m of src.matchAll(/--color-([a-z0-9-]+):\s*(#[0-9a-fA-F]{6}|var\(--color-([a-z0-9-]+)\))/g)) {
  defs[m[1]] = m[2].startsWith('#') ? m[2] : defs[m[3]];
}
const block = (start) => {
  const i = src.indexOf(start);
  const j = src.indexOf('}', i);
  const body = src.slice(i, j);
  const map = {};
  for (const m of body.matchAll(/--color-([a-z0-9-]+):\s*(#[0-9a-fA-F]{6}|var\(--color-([a-z0-9-]+)\))/g)) {
    map[m[1]] = m[2].startsWith('#') ? m[2] : defs[m[3]];
  }
  return map;
};
const night = block(':root{');
const day = block(":root[data-mode='day']");

const lum = (h) => {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255)
    .map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const ratio = (a, b) => {
  const [l1, l2] = [lum(a), lum(b)].sort((x, y) => y - x);
  return (l1 + 0.05) / (l2 + 0.05);
};

const errs = [], notes = [];
const hard = [
  ['text-primary', 'surface-default', 4.5, '正文'],
  ['text-secondary', 'surface-default', 4.5, '说明'],
  ['text-secondary', 'surface-overlay', 4.5, '浮层上的说明'],
  ['text-on-action', 'action-primary', 4.5, '按钮字'],
  ['text-on-action', 'action-primary-pressed', 4.5, '按压态字'],
  ['text-on-danger', 'action-danger', 4.5, '破坏键字'],
  ['text-on-danger', 'action-danger-pressed', 4.5, '破坏键按压字'],
  ['text-primary', 'action-secondary', 4.5, '次级选中字'],
  ['text-on-inverse', 'surface-inverse', 4.5, '奶油卡字'],
  ['text-disabled', 'surface-default', 2.5, '禁用（不上正文）'],
  ['text-primary', 'surface-sunken', 4.5, '沉底上的正文'],
];
const soft = [
  ['brand', 'surface-default', 3, 'brand 只做识别，≥16px 半粗或图形'],
  ['brand', 'surface-overlay', 3, 'brand 不进浮层'],
  ['feedback-danger', 'surface-default', 4.5, 'danger 不承载小字'],
  ['feedback-info', 'surface-default', 4.5, 'info 不做小字正文'],
  ['border-subtle', 'surface-default', 3, 'border 只作装饰分隔'],
  ['border-subtle', 'surface-overlay', 3, '浮层边框不可见'],
];

for (const [mode, m] of [['夜', night], ['昼', day]]) {
  for (const [fg, bg, min, why] of hard) {
    if (!m[fg] || !m[bg]) { errs.push(`${mode}：缺 --color-${fg} 或 --color-${bg}`); continue; }
    const r = ratio(m[fg], m[bg]);
    if (r < min) errs.push(`${mode} ${fg}/${bg} = ${r.toFixed(2)}，需 ≥${min}（${why}）`);
    else notes.push(`${mode} ${fg}/${bg} = ${r.toFixed(2)} ✓`);
  }
  for (const [fg, bg, min, why] of soft) {
    if (!m[fg] || !m[bg]) continue;
    const r = ratio(m[fg], m[bg]);
    notes.push(`${mode} ${fg}/${bg} = ${r.toFixed(2)}（${r >= min ? '达标' : '低于 ' + min + '：' + why}）`);
  }
}

const count = Object.keys(night).length;
if (count > 33) errs.push(`语义色键 ${count} 个，超过 33 键封顶`);  // 2026-12-20 R109：26 键；2026-12-21 R182 补缺角色（scrim/thumb/selected×3 等）后实测 33，封顶随角色补齐重算
for (const k of Object.keys(day)) if (!night[k]) errs.push(`昼有 ${k} 但夜没有，夜昼角色必须成对`);

for (const n of notes) console.log('· ' + n);
if (!errs.length) { console.log(`check-contrast: 0 error / 0 warn（${count} 键，夜昼成对）`); process.exit(0); }
for (const e of errs) console.error('ERROR ' + e);
console.error(`check-contrast: ${errs.length} error`);process.exit(1);
