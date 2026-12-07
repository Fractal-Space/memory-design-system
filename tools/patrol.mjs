// tools/patrol.mjs — 只读巡检：跑五个默认检查、比上次快照、有变化才说话
// 用法：node tools/patrol.mjs          正常巡检
//      node tools/patrol.mjs --reset  重置快照（第一次或大改后）
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const ROOT = path.resolve(import.meta.dirname, '..');
const SNAP = path.join(ROOT, '.patrol/last.json');
const CHECKS = ['check', 'check-house', 'check-fonts', 'check-doc', 'check-ui', 'check-contrast','check-conformance'];
const WATCH = ['archive/v1/storybook.html', 'archive/v1/memory_house_base.html', 'storybook-ui.html', 'house-ui.html', 'house-app.html', 'tokens.css', 'components.css', 'notes/house.md', 'notes/storybook.md', 'tokens-ui.css', 'components-ui.css', 'TYPE-RULES.md'];

const run = (args) => {
  try { return execFileSync('node', args, { cwd: ROOT, encoding: 'utf8' }); }
  catch (e) { return String(e.stdout || ''); }
};
const errorsOf = (out) => Number((out.match(/(\d+) error/) || [0, 0])[1]);
const groupsOf = (out) => {
  const g = {};
  for (const m of out.matchAll(/ERROR\s+\[(\w[\w-]*)\]/g)) g[m[1]] = (g[m[1]] || 0) + 1;
  return g;
};

const now = new Date();
const snapshot = { at: now.toISOString(), checks: {}, watch: {} };
for (const c of CHECKS) {
  const out = run(['tools/' + c + '.mjs']);
  snapshot.checks[c] = { errors: errorsOf(out), groups: groupsOf(out) };
}
for (const f of WATCH) {
  const p = path.join(ROOT, f);
  snapshot.watch[f] = fs.existsSync(p) ? fs.statSync(p).mtime.toISOString() : null;
}

const dir = path.dirname(SNAP);
if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
const reset = process.argv.includes('--reset') || !fs.existsSync(SNAP);
const prev = reset ? null : JSON.parse(fs.readFileSync(SNAP, 'utf8'));
fs.writeFileSync(SNAP, JSON.stringify(snapshot, null, 2));

if (reset) { console.log('快照已写入（首次或重置），本轮不比较。'); process.exit(0); }

const lines = [];
for (const c of CHECKS) {
  const a = prev.checks[c].errors, b = snapshot.checks[c].errors;
  if (a !== b) lines.push(`${c}: error ${a} → ${b}${b > 0 ? '（' + Object.entries(snapshot.checks[c].groups).map(([k, v]) => k + ' ' + v).join(' / ') + '）' : ' 全绿'}`);
  if (a === 0 && b > 0) lines.push(`回归！${c} 从全绿变成 ${b} error`);
}
for (const f of WATCH) {
  if (prev.watch[f] !== snapshot.watch[f]) lines.push(`改动：${f}（${new Date(snapshot.watch[f]).toLocaleTimeString('zh-CN', { hour12: false })}）`);
}

if (!lines.length) { console.log('无变化'); process.exit(0); }
const card = run(['tools/next-task.mjs', '--publish']).trim().split('\n').slice(0, 4).join('\n');
console.log(lines.join('\n'));
console.log('\n下一张卡：\n' + card);
