// 一条命令看当前状态：门禁、指纹、当天最后几条播报。
// 用法：node tools/status.mjs  （可加 --full 打印失败项细节）
import fs from 'node:fs';

const TZ = 'Asia/Shanghai';
const now = new Date();
const fmt = (d) => new Intl.DateTimeFormat('zh-CN', { timeZone: TZ, month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hour12: false }).format(d);
const today = new Intl.DateTimeFormat('en-CA', { timeZone: TZ, year: 'numeric', month: '2-digit', day: '2-digit' }).format(now);

const gatePath = '.preflight/last.json';
if (!fs.existsSync(gatePath)) {
  console.log('无门禁回执：先跑 node tools/preflight.mjs');
} else {
  const g = JSON.parse(fs.readFileSync(gatePath, 'utf8'));
  const pass = g.rows.filter((r) => r[1] === 'PASS').length;
  console.log(`roomful 状态  ${fmt(now)}`);
  console.log(`门禁：${g.verdict} ${pass}/${g.rows.length}  ·  回执时间 ${fmt(new Date(g.at))}`);
  if (g.verdict !== 'PASS') {
    for (const r of g.rows.filter((r) => r[1] !== 'PASS')) console.log(`  红：${r[0]} — ${r[2]}`);
    console.log('  先看当天日报有没有人声明这条红；无人声明再按 bug 查。');
  }
  const f = g.files || {};
  console.log('指纹：' + Object.entries(f).map(([k, v]) => `${k}@${v}`).join('  '));
}

const daily = `daily/${today}.md`;
if (fs.existsSync(daily)) {
  const lines = fs.readFileSync(daily, 'utf8').split('\n');
  const heads = lines.map((l, i) => [l, i]).filter(([l]) => /^## \d{2}:\d{2}/.test(l)).slice(-2);
  console.log(`\n当天最后 ${heads.length} 条播报（${daily}）：`);
  for (const [h, i] of heads) {
    console.log(h);
    for (let j = i + 1; j < lines.length && !/^## /.test(lines[j]); j++) {
      const l = lines[j].trim();
      if (l && !l.startsWith('|') && !l.startsWith('- 门禁')) console.log('  ' + l.slice(0, 120));
    }
  }
} else {
  console.log(`\n今天还没有日报：${daily}`);
}
console.log('\n读：README「按任务找文件」→ COLLAB §2 写前 → 当天日报；交前 preflight PASS，再 changelog。');
