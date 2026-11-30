#!/usr/bin/env node
/* 把 assets/sprites.json 烘进 memory_house_base.html 的 #sprites-data 块。
   file:// 下不能 fetch 本地 json，所以数据以 JSON 形式内联；assets/sprites.json 是唯一真源。
   用法：node tools/build-sprites.mjs */
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..');
const json = fs.readFileSync(path.join(ROOT, 'assets/sprites.json'), 'utf8');
const html = fs.readFileSync(path.join(ROOT, 'archive/v1/memory_house_base.html'), 'utf8');

const block = /<script type="application\/json" id="sprites-data">[\s\S]*?<\/script>/;
if (!block.test(html)) throw new Error('找不到 #sprites-data 块，先检查页面结构');

const data = JSON.parse(json);
const out = html.replace(block, `<script type="application/json" id="sprites-data">${JSON.stringify(data)}</script>`);
fs.writeFileSync(path.join(ROOT, 'archive/v1/memory_house_base.html'), out);

const n = Object.keys(data).length;
const chars = out.length - html.length;
console.log(`baked ${n} sprites (${chars >= 0 ? '+' : ''}${chars} bytes) into memory_house_base.html`);
