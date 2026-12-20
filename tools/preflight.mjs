// 交前自检：一条命令，全部跑完，只输出 PASS / FAIL。（R150 起 10 项含生成物最新性；R174 起 11 项，并入工作台结构门禁）
// 用法：node tools/preflight.mjs        正常
//       node tools/preflight.mjs --full 连全页基线也重出（慢）
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import crypto from 'node:crypto';

const CHECKS = [
  ['conformance', 'check-conformance.mjs'],
  ['ui', 'check-ui.mjs'],
  ['contrast', 'check-contrast.mjs'],
  ['doc', 'check-doc.mjs'],
  ['house', 'check-house.mjs'],
  ['fonts', 'check-fonts.mjs'],
  ['radius', 'check-surface-radius.mjs'],
  ['source', 'check-single-source.mjs'],
  ['elevation', 'check-elevation.mjs'],   // R130 · UI-28，warn 级（永远 exit 0）
  ['sync', 'sync-storybook-entry.mjs', ['--check']], // R150 · 生成物是否最新（只读，不写盘）
  ['workbench', 'check-workbench.mjs'],              // R174 · W1–W4 结构断言（原本要单独跑，最容易漏）
];
/* R174：每个检查器都有硬超时。此前 execFileSync 不设 timeout，Chrome 起不来时
   preflight 会永久挂住，并留下 headless 僵尸进程（曾堆到 26 个把盘写满）。 */
const CHECK_TIMEOUT = 300_000;
const rows = [];
let failed = 0;
for (const [name, file, args = []] of CHECKS) {
  try {
    const out = execFileSync('node', [`tools/${file}`, ...args], { encoding: 'utf8', timeout: CHECK_TIMEOUT, killSignal: 'SIGKILL' });
    const last = (out.trim().split('\n').pop() || '').trim();
    // 自检（R113）：既无 PASS 也无 FAIL 字样、或整段空输出，按 FAIL 记，不再显示成空行。
    if (!last || !/(PASS|FAIL|error|warn|PASS|NOTE)/i.test(out.trim())) {
      failed++;
      rows.push([name, 'FAIL', '无输出']);
      continue;
    }
    const bad = /([1-9]\d*) error/.test(last) || /ERROR/.test(out);
    if (bad) failed++;
    rows.push([name, bad ? 'FAIL' : 'PASS', last]);
  } catch (e) {
    failed++;
    // 失败时 checklist 脚本以 exit 1 结束，stdout 尾部可能被截断（node process.exit 丢 flush），
    // 因此不再取最后一行，而是回找含 "N error" / ERROR 的那一行（R113）。
    // 有的检查器把 error 明细写 stderr（check-ui），两路都收（R113）
    const lines = [String(e.stderr || ''), String(e.stdout || ''), String(e.message || '')]
      .join('\n').trim().split('\n').map((l) => l.trim()).filter(Boolean);
    const hit = [...lines].reverse().find((l) => /(\d+) error/.test(l) || /^ERROR/.test(l)) || lines[lines.length - 1] || '';
    rows.push([name, 'FAIL', hit.slice(0, 90)]);
  }
}
const hashes = ['design-system/tokens.css', 'design-system/components.css', 'design-system/icons.js', 'storybook-ui.html', 'tweaks.html', 'house-app.html']
  .filter((f) => fs.existsSync(f))
  .map((f) => [f, crypto.createHash('sha1').update(fs.readFileSync(f)).digest('hex').slice(0, 8)]);
const receipt = {
  at: new Date().toISOString(),
  verdict: failed ? 'FAIL' : 'PASS',
  failed,
  rows,
  files: Object.fromEntries(hashes),
};
fs.mkdirSync('.preflight', { recursive: true });
fs.writeFileSync('.preflight/last.json', JSON.stringify(receipt, null, 2));

for (const [n, st, msg] of rows) console.log(`${st.padEnd(4)} ${n.padEnd(12)} ${msg}`);
console.log('\n来源指纹：' + hashes.map(([f, h]) => `${f}@${h}`).join('  '));
console.log(`\n${failed ? 'FAIL' : 'PASS'} — ${failed} 项未过；回执 .preflight/last.json`);
process.exit(failed ? 1 : 0);
