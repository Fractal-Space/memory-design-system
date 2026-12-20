#!/usr/bin/env node
// check-dom-balance.mjs — 门禁 #11：DOM 标签闭合配平（报失配行号）
//
// 为什么需要它：R155 的事故是「删节点忘删闭合」，`div.shell.workbench` 被提前关掉，
// 右栏整块被提到 body 外、display:none，页面右侧空 472px；而当时 9 条门禁全绿 ——
// conformance/ui/doc 都只看 CSS 与可测样式，没有一条读源码的标签栈。
//
// 判据：按源码顺序压栈，遇到闭合标签必须与栈顶同名；不匹配就报「行号 + 期望 + 实际」。
// 忽略：注释、<script>/<style>/<template> 内部、void 元素、自闭合写法。
// 用法：node tools/check-dom-balance.mjs [文件…]（默认扫四页）

import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const ROOT = new URL('..', import.meta.url).pathname;
const VOID = new Set(['area','base','br','col','embed','hr','img','input','link','meta','param','source','track','wbr']);
const RAW = new Set(['script','style','template']);
const TARGETS = process.argv.slice(2).length ? process.argv.slice(2)
  : ['index.html','storybook-ui.html','house-app.html','tweaks.html'];

let bad = 0;
for (const rel of TARGETS) {
  const src = readFileSync(join(ROOT, rel), 'utf8');
  const stack = [];
  const issues = [];
  const lineAt = (i) => src.slice(0, i).split('\n').length;
  let i = 0;
  while (i < src.length) {
    const lt = src.indexOf('<', i);
    if (lt < 0) break;
    if (src.startsWith('<!--', lt)) { const e = src.indexOf('-->', lt); i = e < 0 ? src.length : e + 3; continue; }
    if (src.startsWith('<!', lt) || src.startsWith('<?', lt)) { const e = src.indexOf('>', lt); i = e < 0 ? src.length : e + 1; continue; }
    const close = src[lt + 1] === '/';
    const name = (src.slice(lt + (close ? 2 : 1)).match(/^[a-zA-Z][a-zA-Z0-9-]*/) || [''])[0].toLowerCase();
    const gt = src.indexOf('>', lt);
    if (gt < 0) break;
    if (!name) { i = gt + 1; continue; }
    const selfClose = src[gt - 1] === '/';
    if (close) {
      if (!stack.length) issues.push(`${lineAt(lt)}: </${name}> 多余，栈已空`);
      else if (stack[stack.length - 1].name !== name) {
        const top = stack[stack.length - 1];
        issues.push(`${lineAt(lt)}: </${name}> 与栈顶 <${top.name}>（第 ${top.line} 行）不匹配`);
        const idx = stack.map((s) => s.name).lastIndexOf(name);
        if (idx >= 0) stack.length = idx; else stack.length = 0;
      } else stack.pop();
      i = gt + 1; continue;
    }
    if (RAW.has(name)) {
      /* 整段跳过 raw text：连自己的闭合标签一起吃掉，否则下一轮会把 </script> 当普通闭合。 */
      const end = src.toLowerCase().indexOf(`</${name}`, gt);
      const endGt = end < 0 ? -1 : src.indexOf('>', end);
      i = end < 0 ? src.length : (endGt < 0 ? src.length : endGt + 1);
      continue;
    }
    if (!VOID.has(name) && !selfClose) stack.push({ name, line: lineAt(lt) });
    i = gt + 1;
  }
  for (const s of stack) issues.push(`${s.line}: <${s.name}> 未闭合`);
  if (issues.length) {
    bad += issues.length;
    console.log(`  ✗ [${rel}] ${issues.length} 处`);
    for (const m of issues.slice(0, 8)) console.log(`      ${m}`);
    if (issues.length > 8) console.log(`      …另有 ${issues.length - 8} 处`);
  } else console.log(`  ✓ [${rel}] 配平 0 处`);
}
console.log(`check-dom-balance: ${bad} error（标签栈配平）`);
process.exit(bad ? 1 : 0);
