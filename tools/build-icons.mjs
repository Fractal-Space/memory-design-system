// 从 icons/pixelarticons/*.svg 生成 design-system/icons.js。
// 一套两个字重：`*.svg` = outline，`*-solid.svg` = filled（源里没有 solid 的就不提供 filled，不补画）。
// 运行：node tools/build-icons.mjs
import fs from 'node:fs';

const DIR = 'icons/pixelarticons';
/* 历史名：-sharp 是源里另一套四角直角变体，规范不采用；仅保留已在册的这条，不再新增。 */
const LEGACY_SHARP = ['calendar-sharp'];

const files = fs.readdirSync(DIR).filter((f) => f.endsWith('.svg'));
const isSolid = (f) => f.endsWith('-solid.svg');
const isSharp = (f) => f.endsWith('-sharp.svg');
const name = (f) => f.replace(/\.svg$/, '');

const outline = files
  .filter((f) => !isSolid(f) && (!isSharp(f) || LEGACY_SHARP.includes(name(f))))
  .map(name)
  .sort();

const pathsOf = (n) => {
  const svg = fs.readFileSync(`${DIR}/${n}.svg`, 'utf8');
  const ds = [...svg.matchAll(/<path[^>]*\sd="([^"]+)"/g)].map((m) => m[1]);
  if (!ds.length) throw new Error(`${n}.svg 没有 path`);
  const vb = (svg.match(/viewBox="([^"]+)"/) || [])[1] || '0 0 24 24';
  if (vb !== '0 0 24 24') throw new Error(`${n}.svg 不是 24 网格：${vb}`);
  return ds;
};

const map = {};
const registry = {};
for (const n of outline) {
  const filled = files.includes(`${n}-solid.svg`);
  map[n] = { outline: pathsOf(n), filled: filled ? pathsOf(`${n}-solid`) : [] };
  registry[n] = { weights: filled ? ['outline', 'filled'] : ['outline'], filledFromSource: filled };
}
const filledCount = outline.filter((n) => map[n].filled.length).length;

const js = `/* icons.js — 自动生成，勿手改。运行 node tools/build-icons.mjs 重建。
   Source: pixelarticons (MIT, Gerrit Halfmann) — https://github.com/halfmage/pixelarticons
   Grid: 24 × 24, 2px blocks, one block = one screen pixel at 2×.
   一套两个字重：outline（源 *-solid 之外的全部）与 filled（源 *-solid）。源里没有 solid 的图标
   只有 outline —— 不补画、不近似、不混入其他图标集。
   ${outline.length} 个图标，其中 ${filledCount} 个有 filled。 */
const UI_ICON_PATHS = ${JSON.stringify(map, null, 2)};
const UI_ICON_REGISTRY = ${JSON.stringify(registry, null, 2)};

/* 唯一的图标出口。weight 默认 outline；要 filled 但源里没有，回落 outline 而不是画一个出来。 */
function uiIcon(icon, weight){
  const entry = UI_ICON_PATHS[icon];
  if (!entry) return '';
  const ds = (weight === 'filled' && entry.filled && entry.filled.length) ? entry.filled : entry.outline;
  return '<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" focusable="false" shape-rendering="crispEdges">' +
    ds.map((d) => '<path fill="currentColor" d="' + d + '"/>').join('') + '</svg>';
}
function uiGlyph(icon, weight){
  const svg = uiIcon(icon, weight);
  return svg ? '<span class="glyph">' + svg + '</span>' : '';
}
function uiIconWeights(icon){
  const entry = UI_ICON_REGISTRY[icon];
  return entry ? entry.weights.slice() : [];
}
function uiIconNames(){ return Object.keys(UI_ICON_PATHS).sort(); }
/* 多选标记：pixelarticons 的 check（24 网格像素勾）。单选仍用 8×8 方块。 */
function uiCheck(){ return uiIcon('check'); }

if (typeof window !== 'undefined') {
  window.UI_ICONS = UI_ICON_PATHS;
  window.UI_ICON_REGISTRY = UI_ICON_REGISTRY;
  window.uiIcon = uiIcon; window.uiGlyph = uiGlyph; window.uiIconWeights = uiIconWeights;
  window.uiIconNames = uiIconNames; window.uiCheck = uiCheck;
  // 兼容旧调用点，名字仍走同一张表；不在表里的返回空，调用方不得兜底自绘。
  window.mhIcon = uiIcon; window.mhGlyph = uiGlyph; window.mhCheck = uiCheck;
}
`;
fs.mkdirSync('design-system', { recursive: true });
fs.writeFileSync('design-system/icons.js', js);
console.log(`design-system/icons.js  ${outline.length} 个图标；filled ${filledCount}`);
