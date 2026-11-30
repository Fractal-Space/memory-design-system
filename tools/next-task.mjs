// tools/next-task.mjs — 给两条线出「10 分钟一张」的卡：一张卡 = 一个文件区块 + ≤3 条判据 + 1 条命令
// 用法：node tools/next-task.mjs           两条线各出下一张卡
//      node tools/next-task.mjs storybook  只看文档站
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..');
const read = (f) => fs.readFileSync(path.join(ROOT, f), 'utf8');
const run = (args) => {
  try { execFileSync('node', args, { cwd: ROOT, encoding: 'utf8' }); return ''; }
  catch (e) { return String(e.stdout || ''); }
};

const CARDS = [
  { id: 'A', name: '首屏入口（统计行第四格 5 Chapters → 可点）', est: 8, cmd: 'node tools/check-doc.mjs --only S0-b --card A' },
  { id: 'C', name: '手风琴单开（aria-expanded + 数字换 –）', est: 10, cmd: 'node tools/check-doc.mjs --only S0-b --card C' },
  { id: 'D', name: '目录数值（子节 16/24、x=50、padding-top 0）', est: 8, cmd: 'node tools/check-doc.mjs --only S0-b --card D' },
  { id: 'B', name: '跨首屏零重排（hero 移出 main、删 hero-mode）', est: 10, cmd: 'node tools/check-doc.mjs --only S0-b --card B' },
  { id: 'S3', name: '字号与位移四条（h1 三档 / eyebrow / 去 brightness）', est: 10, cmd: 'node tools/check-doc.mjs --only S3' },
  { id: 'S6', name: '正文几何与标签（右溢出 28 / em 同列 / 色板大小写）', est: 10, cmd: 'node tools/check-doc.mjs --only S6' },
  { id: 'O1', name: '03 Objects 三档对照（每件补 2× 与 1×，caption 标倍数）', est: 10, cmd: 'node tools/check-doc.mjs --only O1' },
];


const only = process.argv.slice(2).find((a) => !a.startsWith('--'));
const out = [];

// R30 · L2 语义色改名：四张卡按文件串行，剩多少处自己算，改完一张自动跳下一张
const R30_OLD = ['cream', 'ink', 'mute', 'edge', 'amber-dark', 'amber', 'wall', 'floor', 'highlight', 'error', 'system', 'island', 'surround'];
const countOld = (f) => R30_OLD.reduce((n, k) => n + ((read(f).match(new RegExp('--color-' + k + (k === 'amber' ? '(?![a-z-])' : '') + '(?![a-z-])', 'g')) || []).length), 0);
const R30_SEQ = [
  { id: 'R30-1', file: 'tokens.css', est: 8, cmd: 'node tools/check.mjs' },
  { id: 'R30-2', file: 'components.css', est: 10, cmd: 'node tools/check.mjs' },
  { id: 'R30-3', file: 'archive/v1/storybook.html', est: 10, cmd: 'node tools/check-hero.mjs --only=v1 && node tools/check-fonts.mjs' },
  { id: 'R30-4', file: 'archive/v1/memory_house_base.html', est: 8, cmd: 'node tools/check-house.mjs && python3 tools/pixdiff.py preview/house/r30-before-night.png preview/house/r30-after-night.png' },
];
let r30cur = null;
if (fs.existsSync(path.join(ROOT, 'docs/process/R30-l2-rename.md'))) {
  const left = R30_SEQ.map((c) => ({ ...c, left: countOld(c.file) }));
  r30cur = left.find((c) => c.left > 0) || null;
  if (r30cur) {
    out.push(`R30 · 改名字当前卡 ${r30cur.id}：${r30cur.file}（剩 ${r30cur.left} 处旧名）`);
    out.push(`  施工单 docs/process/R30-l2-rename.md；只改名不换值；预计 ${r30cur.est} 分钟`);
    out.push(`  验收：${r30cur.cmd}；旧名在该文件内归零`);
    out.push(`  排队：${left.filter((x) => x.left > 0).map((x) => `${x.id}(${x.left})`).join(' → ')}`);
  } else out.push('R30 · 四文件旧名全部归零，改名这条线收口');
}


if (!only || only === 'storybook') {
  const nextCard = CARDS.map((c) => {
    const cmd = ['S3', 'S6', 'O1'].includes(c.id) ? ['--only', c.id] : ['--only', 'S0-b', '--card', c.id];
    const o = run(['tools/check-doc.mjs', ...cmd]);
    const n = (o.match(/\d+ error/) || ['0 error'])[0].split(' ')[0];
    return { ...c, left: Number(n) };
  }).filter((c) => c.left > 0);
  if (nextCard.length) {
    const c = nextCard[0];
    out.push(`Storybook · 下一张卡 ${c.id}：${c.name}`);
    out.push(`  剩余 ${c.left} 条判据；预计 ${c.est} 分钟（只动一个区块，别顺手改别的）`);
    out.push(`  验收：${c.cmd}`);
    out.push(`  排队：${nextCard.map((x) => `${x.id}(${x.left})`).join(' → ')}`);
  } else out.push('Storybook · 全绿，无卡');
}

if (!only || only === 'house') {
  if (r30cur && r30cur.file === 'archive/v1/memory_house_base.html') {
    out.push(`house · 先接 R30-4：archive/v1/memory_house_base.html（剩 ${r30cur.left} 处旧名），第 10 轮顺延`);
  } else {
  const rows = read('notes/house.md').split('\n').filter((l) => /^\|.*⬜/.test(l));
  if (rows.length) {
    const r = rows[0].split('|').map((x) => x.trim()).filter(Boolean)[0];
    out.push(`house · 当前卡：${r}（未打勾中最靠前的一轮）`);
    out.push(`  验收：node tools/check-house.mjs --next（须 0 error，且本轮 ⬜ 打勾、回执图齐）`);
  } else out.push('house · 无待打勾轮次');
  }
}

const text = out.join('\n');
console.log(text);
// --publish：把当前卡写成 docs/process/QUEUE.md，执行者做完一张直接读它接下一张，不需要人转发
if (process.argv.includes('--publish')) {
  const stamp = new Date().toLocaleString('zh-CN', { hour12: false });
  const md = `# QUEUE · 自动接卡板

> 由 \`node tools/next-task.mjs --publish\` 在 ${stamp} 生成，每次运行覆盖。
> **规则：做完一张卡，立刻重跑这条命令（或重读本文件）接下一张，不要停等人派单。**

\`\`\`
${text}
\`\`\`

验收一律以脚本为准；卡做完先在聊天里回执（脚本输出 + 指定截图），再开下一张。

## 断点协议（被叫停 / 换会话时用）

停之前在自己那条线的 \`notes/*.md\` 末尾写 3 行断点，回来照着接：

\`\`\`
断点 HH:MM · 卡 <A|B|C|D|E|轮次>
已改：<文件:区块>
当前：node tools/check-doc.mjs --only S0-b --card <X> → N error（原文贴一行）
下一步：<一句话>
\`\`\`

## 续接指令（用户每次只需发这一句）

\`\`\`
继续。先读 docs/process/QUEUE.md 与你那条线 notes 里的「断点」，按上面的「下一步」开工，不要重新调研。
\`\`\`
`;
  fs.writeFileSync(path.join(ROOT, 'docs/process/QUEUE.md'), md);
  console.log('\n已写入 docs/process/QUEUE.md');
}
