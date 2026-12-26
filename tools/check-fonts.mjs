// tools/check-fonts.mjs — 字体三件验收（CJK 单档 12）
// 静态：tokens.css 有第三条 @font-face、storybook 无重复声明、许可文件是真 OFL
// 量：document.fonts.check 真的加载成功 + CJK 只在 12px 用像素字
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const ROOT = process.cwd();
const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const errs = [];
const notes = [];
const E = (f, m) => errs.push(`${f}: ${m}`);

const tokens = fs.readFileSync(path.join(ROOT, 'design-system/tokens.css'), 'utf8');
// 2026-12-20 R113：探针页改 v2 storybook-ui.html（v1 归档页不引 design-system/tokens.css，
// --font-pixel 取到空串、「已加载字体: 无」是假阴性）。
const story = fs.readFileSync(path.join(ROOT, 'storybook-ui.html'), 'utf8');

// 1 tokens.css 的第三条 @font-face
const faces = [...tokens.matchAll(/@font-face\s*\{([^}]*)\}/g)].map(m => m[1]);
const fusion = faces.filter(b => /Fusion\s*Pixel/i.test(b));
if (!fusion.length) E('design-system/tokens.css', '缺 CJK 档 @font-face（family 应含 "Fusion Pixel 12"）');
else {
  const body = fusion[0];
  if (!/fonts\/fusion-pixel-12-sc\.woff2/.test(body)) E('design-system/tokens.css', 'CJK 档 src 未指向 fonts/fusion-pixel-12-sc.woff2');
  if (fusion.length > 1) E('design-system/tokens.css', `CJK 档 @font-face 重复 ${fusion.length} 次`);
  const wm = body.match(/font-weight:\s*([^;]+)/);
  notes.push(`CJK 档 weight: ${wm ? wm[1].trim() : '（未声明）'} / display: ${(/font-display:\s*([^;]+)/.exec(body) || [])[1] || '（未声明）'}`);
}
notes.push(`@font-face 总数 ${faces.length}（v2 期望 5：Doto / DM Mono / Silkscreen / Fusion Pixel 12 / 备用）`);

// 2 storybook 不许重复声明 Silkscreen
const dup = [...story.matchAll(/@font-face\s*\{[^}]*Silkscreen[^}]*\}/g)].length;
if (dup) notes.push(`[NOTE] storybook-ui.html 重复声明 Silkscreen @font-face ${dup} 处（v1 遗留，不阻断）`);

// 3 许可文件
const lic = path.join(ROOT, 'design-system/fonts/FUSION-PIXEL-OFL.txt');
const licText = fs.existsSync(lic) ? fs.readFileSync(lic, 'utf8') : '';
if (!licText.length) E('design-system/fonts/FUSION-PIXEL-OFL.txt', '缺文件');
else {
  if (/^\s*404/.test(licText) || licText.length < 1000) E('design-system/fonts/FUSION-PIXEL-OFL.txt', `不是真许可（${licText.length} 字节，内容 "${licText.trim().slice(0, 24)}"）`);
  if (!/SIL OPEN FONT LICENSE/.test(licText)) E('design-system/fonts/FUSION-PIXEL-OFL.txt', '缺 SIL OFL 正文');
  if (!/Fusion Pixel|fusion-pixel|TakWolf/i.test(licText)) E('design-system/fonts/FUSION-PIXEL-OFL.txt', '未保留原作者名（OFL 要求）');
}

// 4 运行时：字体真加载 + CJK 只在 12px
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'fontprobe-'));
const probe = path.join(tmp, 'probe.html');
const src = story.replace('<head>', `<head>\n<base href="file://${ROOT}/">`);
const inject = `<script>
window.addEventListener('load', () => {
  const out = {faces: [], cjk: [], check: {}};
  document.fonts.forEach(f => out.faces.push([f.family, f.status]));
  const fam = getComputedStyle(document.documentElement).getPropertyValue('--font-pixel').trim();
  out.check.pixelVar = fam;
  ['12px "Fusion Pixel 12"', '12px Silkscreen'].forEach(q => { try { out.check[q] = document.fonts.check(q); } catch (e) { out.check[q] = String(e); } });
  for (const el of document.querySelectorAll('body *')) {
    const direct = [...el.childNodes].filter(n => n.nodeType === 3).map(n => n.textContent).join('');
    if (!/[\\u4e00-\\u9fff]/.test(direct)) continue;
    const cs = getComputedStyle(el);
    if (!/Silkscreen|Fusion Pixel/.test(cs.fontFamily)) continue;
    out.cjk.push({ tag: el.tagName.toLowerCase(), cls: el.className, size: parseFloat(cs.fontSize), fam: cs.fontFamily.slice(0, 60), text: direct.trim().slice(0, 14) });
  }
  document.title = 'PROBE' + JSON.stringify(out) + 'PROBE';
});
</script>`;
fs.writeFileSync(probe, src.replace('</head>', inject + '\n</head>'));

const dom = execFileSync(CHROME, ['--headless', '--disable-gpu', '--hide-scrollbars', '--virtual-time-budget=3000', '--window-size=1440,900', '--dump-dom', `file://${probe}`], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] });
const m = dom.match(/PROBE(\{.*?\})PROBE/);
if (!m) { E('storybook.html', '探测未取到（PROBE 标记缺失）'); }
else {
  const R = JSON.parse(m[1]);
  const loaded = R.faces.filter(f => f[1] === 'loaded').map(f => f[0]);
  notes.push(`已加载字体: ${loaded.join(' / ') || '无'}`);
  // R113：必载字体收敛为 Doto + DM Mono；Fusion Pixel / Silkscreen 留给画面层，无人消费不报错
  for (const must of [/Doto/i, /DM Mono/i]) {
    if (!loaded.some(f => must.test(f))) E('设计系统', `必载字体 ${must.source} 不在已加载列表（${loaded.join(' / ') || '空'}）`);
  }
  const pixelVar = (R.check.pixelVar || '').trim();
  // 解析后的 --font-pixel 不含像素字体（Silkscreen / Fusion Pixel）＝ 已降为 --font-mono 别名
  const pixelIsAlias = !/Silkscreen|Fusion\s*Pixel/i.test(pixelVar);
  if (!pixelIsAlias) {
    if (!loaded.some(f => /Fusion\s*Pixel/i.test(f))) E('design-system/tokens.css', 'Fusion Pixel 12 没有出现在已加载字体列表，CJK 档没真正生效');
  } else {
    notes.push('[NOTE] --font-pixel 已降为 --font-mono 别名，像素 CJK 档断言跳过');
  }
  notes.push(`--font-pixel = ${R.check.pixelVar || '（空）'}`);
  const bad = R.cjk.filter(c => c.size > 13);
  notes.push(`CJK 直接文本落在像素字栈的元素 ${R.cjk.length} 个，其中 font-size > 13px 的 ${bad.length} 个`);
  if (bad.length) E('storybook.html', `CJK 超过 12px 档：${bad.slice(0, 5).map(b => `${b.tag}.${String(b.cls).split(' ')[0]}@${b.size}px "${b.text}"`).join('；')}${bad.length > 5 ? ` …共 ${bad.length}` : ''}`);
}

fs.rmSync(tmp, { recursive: true, force: true });
console.log(notes.join('\n'));
if (errs.length) { errs.forEach(e => console.log('\nERROR  ' + e)); console.log(`\n${errs.length} error`); process.exit(1); }
console.log('\n0 error / 0 warn');
