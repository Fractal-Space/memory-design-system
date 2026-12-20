// 规范遵从闸门：任何 v2 页面都必须接到同一套来源，任何新页面不许自带字号/色值/像素字。
// 运行：node tools/check-conformance.mjs
import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const errors = [];
const notes = [];
const read = (p) => fs.readFileSync(path.join(ROOT, p), 'utf8');
// v2 六角色（tokens.css L2）：display / mono / body / label / numeric；
// text 是 body 的兼容别名，system 是系统字族（status/chapter 用），一并放行。
// pixel 仍禁：它是别名，§7 不许外壳正文消费。
const FONTS = ['var(--font-display)', 'var(--font-mono)', 'var(--font-text)', 'var(--font-system)', 'var(--font-body)', 'var(--font-label)', 'var(--font-numeric)'];
const DS = 'design-system/';
const TOKENS = `${DS}tokens.css`;
const COMPONENTS = `${DS}components.css`;
const ICONS = `${DS}icons.js`;
const ICON_BLOCK = fs.readFileSync(path.join(ROOT, ICONS), 'utf8');
const ICON_ALLOWED = [...ICON_BLOCK.slice(ICON_BLOCK.indexOf('UI_ICON_PATHS = {'), ICON_BLOCK.indexOf('UI_ICON_REGISTRY'))
  .matchAll(/^\s{2}"([a-z0-9-]+)":/gm)].map((m) => m[1]);
const ICON_LIBS = /(lucide|heroicons|fontawesome|font-awesome|feather-icons|material-icons|ionicons)/i;

const SKIP_DIRS = new Set(['archive', 'reference', 'node_modules', '.git', 'preview', 'daily', 'docs', 'site']);
function walk(dir, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (SKIP_DIRS.has(e.name) || e.name.startsWith('.') || e.name.startsWith('_')) continue; /* R117：`_probe*.html` 是临时探针，不进验收 */
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, out);
    else out.push(p);
  }
  return out;
}
const files = walk(ROOT).map((f) => path.relative(ROOT, f));
const v2Pages = files.filter((f) => f.endsWith('.html'));

if (!/--font-text:\s*(?:'DM Mono'|var\(--font-primitive-text\))/.test(read(TOKENS))) errors.push(`${TOKENS} 的 --font-text 未指向 DM Mono`);
for (const f of v2Pages) {
  const s = read(f);
  for (const link of [TOKENS, COMPONENTS, ICONS]) {
    if (!s.includes(link)) errors.push(`[${f}] 未加载 ${link}，说明没用统一来源`);
  }
  if (/font-family:var\(--font-pixel\)/.test(s) || /@font-face[^}]*FPF10/.test(s)) errors.push(`[${f}] 出现像素字（v2 已停用）`);
  const fams = [...s.matchAll(/font-family:([^;}"']+)/g)].map((m) => m[1].trim());
  if (/font-family:[^;{}]*DM Sans/.test(s)) errors.push(`[${f}] 仍声明 DM Sans（v2 已停用）`);
  const badFams = fams.filter((x) => !FONTS.includes(x));
  if (badFams.length) errors.push(`[${f}] 字族越界：${[...new Set(badFams)].join(', ')}`);
  const sizes = [...s.matchAll(/font-size:([^;}"']+)/g)].map((m) => m[1].trim());
  const rawSizes = sizes.filter((x) => /^\d/.test(x));
  if (rawSizes.length) errors.push(`[${f}] 硬编码字号：${[...new Set(rawSizes)].join(', ')}`);
  if (/var\(--type-pixel-/.test(s)) errors.push(`[${f}] 引用 v1 字号 token`);
  // 图标：只认 pixelarticons 登记名
  if (!s.includes(ICONS)) errors.push(`[${f}] 未加载 ${ICONS}（图标必须来自单一来源）`);
  if (/<script src="icons\.js">/.test(s)) errors.push(`[${f}] 仍加载根目录旧 icons.js`);
  if (ICON_LIBS.test(s)) errors.push(`[${f}] 混入第二套图标集`);
  const usedIcons = [...s.matchAll(/data-icon="([a-z0-9-]+)"/g)].map((m) => m[1]);
  const badIcons = usedIcons.filter((n) => !ICON_ALLOWED.includes(n));
  if (badIcons.length) errors.push(`[${f}] 图标未登记：${[...new Set(badIcons)].join(', ')}`);
}

// CSS 层：唯一源是两个 design-system 文件
const v2Css = [TOKENS, COMPONENTS];
// House 组件保留像素字引用；v2 页面层已在上方拦截。
for (const f of files.filter((x) => x.endsWith('.css') && !v2Css.includes(x))) {
  const s = read(f);
  if (/--color-[a-z0-9-]+\s*:|#[0-9A-Fa-f]{6}/.test(s)) errors.push(`[${f}] 自建色值；颜色只能来自 ${TOKENS}`);
}

// 存档区豁免，但存档页面必须真的指向冻结 tokens
const frozen = 'archive/v1/tokens-v1.css';
if (!fs.existsSync(path.join(ROOT, frozen))) errors.push(`缺 ${frozen}`);
else if (!read('archive/v1/tokens.css').length) notes.push('archive/v1/tokens.css 是软链，跳过内容比对');

for (const f of ['TYPE-RULES.md', 'DESIGN-UI.md']) if (!files.includes(f)) errors.push(`缺 ${f}`);

if (errors.length) {
  errors.forEach((e) => console.log('ERROR ', e));
  console.log(`\ncheck-conformance: ${errors.length} error / ${notes.length} note`);
  process.exit(1);
}
console.log(`· 扫描 ${v2Pages.length} 个 v2 页面、${files.filter((x) => x.endsWith('.css')).length} 个 CSS`);
notes.forEach((n) => console.log('NOTE   ' + n));
console.log(`check-conformance: 0 error / ${notes.length} note`);
