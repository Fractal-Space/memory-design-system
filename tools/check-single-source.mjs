#!/usr/bin/env node
// check-single-source.mjs — SS-1（页面不许重写组件实现）
//
// 为什么需要它（2026-12-20 instance）：`components.css` 已经规定「点阵 meter 每单位 3 点」，
// 但 house-app.html 自己的生成脚本仍按旧规则铺 20 点，20 列只画出 7 列。
// 组件层改对了、页面没跟，任何门禁都发现不了——因为这个缺口本来没有检查。
//
// 检查两项：
//   SS-1a  页面 <style> 里重写组件「face 属性」（background / border / shadow / color / font / 尺寸 / 圆角 / 透明与滤镜）
//          选择器里的类必须全部属于 components.css；命中即报。
//          文档站的演示容器（.bento / .states / .*-specimen / .button-tier-row 等）只允许改布局，
//          改到 face 属性同样算命中，但标 [demo] 提示它可能是排版需要，需要人工判一次。
//   SS-1b  页面 <script> 里给「组件层类名」赋 className（= 页面在造组件 DOM）
//          命中即报；修法是把这段挪进 design-system/<component>.js，两页共用。
//
// 档位：warn（不阻断，exit 0）。基线见 design-system/spec/single-source-spec.md §6。
// 用法：node tools/check-single-source.mjs [--json]

import { readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const ROOT = new URL('..', import.meta.url).pathname;
const PAGES = ['house-app.html', 'storybook-ui.html', 'tweaks.html'];

const FACE = /^(background|background-|border|border-|box-shadow|color$|font-|font$|height$|min-height|max-height|padding|padding-|border-radius|backdrop-filter)/;

// 受管组件宿主类：这些类代表「一个组件」，页面自己造它就是不成立的第二份实现。
// 不在表里的短名（row / sample / mark / choice / phone…）在 components.css 里虽然也有同名规则，
// 但它们与页面自己的排版元素重名，按名字无法判定，交由 SS-1a 的选择器级检查处理。
const IDENT = ['btn', 'card', 'list', 'meter', 'pillbar', 'badge', 'field', 'sheet', 'stat', 'nav',
               'tabbar', 'tabs', 'segmented', 'fold', 'alert-dialog', 'swatch', 'chip', 'slider',
               'plate', 'tools', 'picker', 'dialog', 'menu'];

const DEMO = ['.bento', '.states', '.button-tier-row', '.label-rows', '.on-wall', 'specimen',
              '#button-states', '.tools.sheet', '.topnav .nav-toggle', '.stretch', '.pick'];

function stripComments(css) { return css.replace(/\/\*[\s\S]*?\*\//g, ''); }

function rules(css) {
  const out = [];
  const re = /([^{}]+)\{([^{}]*)\}/g;
  let m;
  while ((m = re.exec(stripComments(css)))) {
    const sel = m[1].trim();
    if (!sel || sel.startsWith('@')) continue;
    const props = [...m[2].matchAll(/([a-z-]+)\s*:/g)].map(x => x[1]);
    out.push({ sel, props });
  }
  return out;
}

// 组件层：类名 -> 声明过的属性集合
const compCss = readFileSync(join(ROOT, 'design-system/components.css'), 'utf8');
const compProps = new Map();
for (const { sel, props } of rules(compCss)) {
  for (const c of sel.matchAll(/\.([a-zA-Z][\w-]*)/g)) {
    if (!compProps.has(c[1])) compProps.set(c[1], new Set());
    for (const p of props) compProps.get(c[1]).add(p);
  }
}

const findings = { overlap: [], build: [] };

for (const page of PAGES) {
  const p = join(ROOT, page);
  if (!existsSync(p)) continue;
  const src = readFileSync(p, 'utf8');

  // SS-1a：页面 <style> 覆盖组件 face 属性
  const css = [...src.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/g)].map(m => m[1]).join('\n');
  for (const { sel, props } of rules(css)) {
    const classes = [...sel.matchAll(/\.([a-zA-Z][\w-]*)/g)].map(m => m[1]);
    if (!classes.length || !classes.every(c => compProps.has(c))) continue;
    // 选择器必须至少含一个「受管组件」的宿主类，纯短名规则不算
    if (!classes.some(c => IDENT.includes(c) || c.includes('__'))) continue;
    const hit = props.filter(p => FACE.test(p));
    if (!hit.length) continue;
    // 文档站必须展示各种状态（hover / active / 变体），页面级覆盖是职责，不是漂移
    const demo = DEMO.some(d => sel.includes(d)) || page === 'storybook-ui.html';
    findings.overlap.push({ page, sel: sel.slice(0, 70), props: [...new Set(hit)].slice(0, 5), demo });
  }

  // SS-1b：页面 <script> 给组件类名赋 className（= 在页面里造组件）
  const js = [...src.matchAll(/<script(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/g)].map(m => m[1]).join('\n');
  for (const m of js.matchAll(/className\s*=\s*['"]([\w-]+)['"]/g)) {
    const cls = m[1];
    if (!compProps.has(cls)) continue;
    const managed = cls.includes('__') || cls.includes('--') || IDENT.includes(cls);
    if (!managed) continue;
    const at = js.slice(0, m.index).split('\n').length;
    // 文档站造的多数是「演示样本」（十几个变体并排），属页面职责，记 warn；
    // 但 meter / pillbar 已有（或该有）共享脚本，文档站自己造同样是第二份实现，仍记 error。
    const SHARED = ['meter__cell', 'pillbar', 'pillbar__scroll', 'pillbar__item'];
    const doc = page === 'storybook-ui.html' && !SHARED.includes(cls);
    findings.build.push({ page, cls, line: at, demo: doc });
  }
}

const hard = findings.overlap.filter(f => !f.demo).length + findings.build.filter(f => !f.demo).length;
const demo = findings.overlap.filter(f => f.demo).length;

if (process.argv.includes('--json')) {
  console.log(JSON.stringify({ ...findings, hard, demo }, null, 2));
  process.exit(0);
}

for (const f of findings.build.filter(x => !x.demo)) console.log(`  ✗ [build] ${f.page}:${f.line}  ${f.cls} 由页面脚本生成 → 应挪进 design-system/`);
for (const f of findings.overlap.filter(x => !x.demo)) console.log(`  ✗ [overlap] ${f.page}  ${f.sel}  → ${f.props.join(', ')}`);
for (const f of findings.build.filter(x => x.demo)) console.log(`  · [demo-build] ${f.page}:${f.line}  ${f.cls}`);
for (const f of findings.overlap.filter(x => x.demo)) console.log(`  · [demo] ${f.page}  ${f.sel}  → ${f.props.join(', ')}`);
console.log(`  基线：组件层 ${compProps.size} 类；明细见 design-system/spec/single-source-spec.md §6`);
console.log(`check-single-source: ${hard} open / ${demo} note（SS-1 页面不许重写组件实现；open 不阻断，按 §7 批次收口）`);
process.exit(0);
