import { readFileSync, writeFileSync } from 'node:fs';

const source = new URL('../storybook-ui.html', import.meta.url);
const entry = new URL('../index.html', import.meta.url);
const html = readFileSync(source, 'utf8');
const generated = html.replace(
  /^(<!doctype html>)(\r?\n)/i,
  '$1$2<!-- Generated from storybook-ui.html by tools/sync-storybook-entry.mjs. -->$2',
);

if (process.argv.includes('--check')) {
  if (readFileSync(entry, 'utf8') !== generated) {
    console.error('index.html is out of date. Run node tools/sync-storybook-entry.mjs.');
    process.exitCode = 1;
  }
} else {
  writeFileSync(entry, generated);
}
