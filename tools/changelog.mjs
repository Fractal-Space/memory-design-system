// 变更播报：比对文件 hash，追加到 daily/YYYY-MM-DD.md，并更新 .changelog.json 快照。
// 用法：
//   node tools/changelog.mjs "一句话说明"          # 记录本次变动 + 最近一次门禁结果
//   node tools/changelog.mjs --init                # 只建快照，不写日报（首次接入用）
//   node tools/changelog.mjs "..." --note "补充说明"
import fs from 'node:fs';
import crypto from 'node:crypto';

const ROOT = process.cwd();
const TRACK = [
  'DESIGN.md', 'DESIGN-UI.md', 'TYPE-RULES.md', 'COLLAB.md',
  'design-system/tokens.css', 'design-system/components.css',
  'design-system/icons.js', 'storybook-ui.html', 'house-ui.html', 'house-app.html',
];
const SNAP = '.changelog.json';
const short = (p) => (fs.existsSync(p) ? crypto.createHash('sha1').update(fs.readFileSync(p)).digest('hex').slice(0, 8) : '—');
const now = new Date();
const stamp = new Intl.DateTimeFormat('zh-CN', { timeZone: 'Asia/Shanghai', hour: '2-digit', minute: '2-digit', hour12: false }).format(now);
const date = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Shanghai', year: 'numeric', month: '2-digit', day: '2-digit' }).format(now);

const args = process.argv.slice(2);
const init = args.includes('--init');
const noteIdx = args.indexOf('--note');
const note = noteIdx >= 0 ? args[noteIdx + 1] : '';
const title = args.filter((a, i) => !a.startsWith('--') && i !== noteIdx + 1).join(' ').trim() || '变更';

const prev = fs.existsSync(SNAP) ? JSON.parse(fs.readFileSync(SNAP, 'utf8')) : {};
const next = {};
const changed = [];
for (const f of TRACK) {
  next[f] = short(f);
  if (prev[f] !== next[f]) changed.push([f, prev[f] || '(new)', next[f]]);
}

if (init) {
  fs.writeFileSync(SNAP, JSON.stringify(next, null, 2));
  console.log('快照已建立：', changed.length, '个文件');
  process.exit(0);
}

let gate = '';
if (fs.existsSync('.preflight/last.json')) {
  const p = JSON.parse(fs.readFileSync('.preflight/last.json', 'utf8'));
  gate = `preflight ${p.verdict}（${p.rows.filter((r) => r[1] === 'PASS').length}/${p.rows.length}）`;
}

const lines = [];
lines.push('');
lines.push(`## ${stamp} · ${title}`);
lines.push('');
if (changed.length) {
  lines.push('| 文件 | 旧 | 新 |');
  lines.push('| --- | --- | --- |');
  for (const [f, a, b] of changed) lines.push(`| \`${f}\` | \`${a}\` | \`${b}\` |`);
} else {
  lines.push('- 本次无文件变动（只记录动作）。');
}
if (gate) lines.push('', `- 门禁：${gate}；证据 \`.preflight/last.json\`。`);
if (note) lines.push('', `- ${note}`);
lines.push('');

const dailyDir = `${ROOT}/daily`;
fs.mkdirSync(dailyDir, { recursive: true });
fs.appendFileSync(`${dailyDir}/${date}.md`, lines.join('\n'));
fs.writeFileSync(SNAP, JSON.stringify(next, null, 2));
console.log(`已写入 daily/${date}.md：${changed.length} 个文件变动${gate ? '，' + gate : ''}`);
