import { readFileSync, writeFileSync } from 'node:fs';
import crypto from 'node:crypto';

const source = new URL('../storybook-ui.html', import.meta.url);
const entry = new URL('../index.html', import.meta.url);
const html = readFileSync(source, 'utf8');
const generated = html.replace(
  /^(<!doctype html>)(\r?\n)/i,
  '$1$2<!-- Generated from storybook-ui.html by tools/sync-storybook-entry.mjs. -->$2',
);

// R150：生成物与源只差这一行头注释，比对应先把它排除，否则「谁先跑生成器」会改变判定。
const HEADER = /^<!-- Generated from storybook-ui\.html by tools\/sync-storybook-entry\.mjs\. -->$/;
const strip = (t) => t.split(/\r?\n/).filter((l) => !HEADER.test(l.trim()));

if (process.argv.includes('--check')) {
  // 只读校验：不写盘。判据 = 逐行比对（忽略生成头），首个差异行号进文案。
  const want = strip(generated);
  const have = strip(readFileSync(entry, 'utf8'));
  let firstDiff = -1;
  const max = Math.max(want.length, have.length);
  for (let i = 0; i < max; i++) {
    if (want[i] !== have[i]) { firstDiff = i + 1; break; }
  }
  const fp = crypto.createHash('sha1').update(html).digest('hex').slice(0, 8);
  if (firstDiff > 0) {
    console.error(`sync --check: 1 error（index.html 落后于源，首个差异行 ${firstDiff}）`);
    console.error('运行 node tools/sync-storybook-entry.mjs 后重跑。');
    process.exit(1);
  }
  console.log('sync --check: PASS');
  console.log(`生成物与源一致（index.html ← storybook-ui.html@${fp}）`);
} else {
  writeFileSync(entry, generated);
}
