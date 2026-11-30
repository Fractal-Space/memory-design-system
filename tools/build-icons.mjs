// 从 icons/pixelarticons/*.svg 生成 design-system/icons.js。只允许规范名单，缺 sharp 版的退回 base 并登记。
// 运行：node tools/build-icons.mjs
import fs from 'node:fs';

const SHARP = ['sofa-sharp', 'images-sharp', 'smile-sharp', 'info-box-sharp', 'calendar-sharp', 'undo-sharp'];
const BASE_FALLBACK = ['plus', 'minus', 'close', 'flag', 'moon', 'sun', 'arrow-down', 'arrow-up', 'chevron-right', 'check', 'home', 'gallery-thumbnails', 'table', 'box', 'frame', 'book', 'image', 'package', 'archive', 'monitor', 'grid', 'copy'];
const ALLOWED = [...SHARP, ...BASE_FALLBACK];
const registry = Object.fromEntries([...SHARP, ...BASE_FALLBACK].map((n) => [n,
  n.endsWith('-sharp') ? { variant: 'sharp', fallback: false } : { variant: 'base', fallback: true }]));

const pathsOf = (name) => {
  const svg = fs.readFileSync(`icons/pixelarticons/${name}.svg`, 'utf8');
  const ds = [...svg.matchAll(/<path[^>]*\sd="([^"]+)"/g)].map((m) => m[1]);
  if (!ds.length) throw new Error(`${name}.svg 没有 path`);
  const vb = (svg.match(/viewBox="([^"]+)"/) || [])[1] || '0 0 24 24';
  if (vb !== '0 0 24 24') throw new Error(`${name}.svg 不是 24 网格：${vb}`);
  return ds;
};

const map = Object.fromEntries(ALLOWED.map((n) => [n, pathsOf(n)]));
const js = `/* icons.js — 自动生成，勿手改。运行 node tools/build-icons.mjs 重建。
   Source: pixelarticons (MIT, Gerrit Halfmann) — https://github.com/halfmage/pixelarticons
   Grid: 24 × 24, 2px blocks, one block = one screen pixel at 2×.
   规则：一律 -sharp 方角变体；无 sharp 版的仅 ${BASE_FALLBACK.join(' / ')} 退回 base 并在此登记。
   禁止自绘、禁止混入其他图标集、找不到就不加那颗钮。 */
const UI_ICON_PATHS = ${JSON.stringify(map, null, 2)};
const UI_ICON_REGISTRY = ${JSON.stringify(registry, null, 2)};

function uiIcon(name){
  const ds = UI_ICON_PATHS[name];
  if (!ds) return '';
  return '<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" shape-rendering="crispEdges">' +
    ds.map((d) => '<path fill="currentColor" d="' + d + '"/>').join('') + '</svg>';
}
function uiGlyph(name){
  const svg = uiIcon(name);
  return svg ? '<span class="glyph">' + svg + '</span>' : '';
}
/* 多选标记：pixelarticons 的 check（24 网格像素勾）。单选仍用 8×8 方块。 */
function uiCheck(){ return uiIcon('check'); }

if (typeof window !== 'undefined') {
  window.UI_ICONS = UI_ICON_PATHS;
  window.UI_ICON_REGISTRY = UI_ICON_REGISTRY;
  window.uiIcon = uiIcon; window.uiGlyph = uiGlyph; window.uiCheck = uiCheck;
  // 兼容旧调用点，名字仍走同一张表；不在表里的返回空，调用方不得兜底自绘。
  window.mhIcon = uiIcon; window.mhGlyph = uiGlyph; window.mhCheck = uiCheck;
}
`;
fs.mkdirSync('design-system',{recursive:true});
fs.writeFileSync('design-system/icons.js', js);
console.log('design-system/icons.js', ALLOWED.length, '个图标；sharp', SHARP.length, '；base 退回', BASE_FALLBACK.length);
