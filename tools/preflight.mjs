// 交前自检：一条命令，六项全跑，只输出 PASS / FAIL。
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
  ['base', 'check.mjs'],
];
const rows = [];
let failed = 0;
for (const [name, file] of CHECKS) {
  try {
    const out = execFileSync('node', [`tools/${file}`], { encoding: 'utf8' });
    const last = (out.trim().split('\n').pop() || '').trim();
    const bad = /([1-9]\d*) error/.test(last) || /ERROR/.test(out);
    if (bad) failed++;
    rows.push([name, bad ? 'FAIL' : 'PASS', last]);
  } catch (e) {
    failed++;
    rows.push([name, 'FAIL', (String(e.stdout || e.message).trim().split('\n').pop() || '').slice(0, 90)]);
  }
}
const hashes = ['design-system/tokens.css', 'design-system/components.css', 'design-system/icons.js', 'storybook-ui.html', 'house-ui.html', 'house-app.html']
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
