#!/usr/bin/env node
/* 舞台截图。headless Chrome 不能把窗口压到 376×812（macOS 最小宽度 500），
   所以在 900×1000 的窗口里居中渲染 376×812 的舞台，再按舞台框裁切。
   用法：
     node tools/shot.mjs r12-7a
     node tools/shot.mjs r12-7a --q "f=0&noair=1" --scale 2
   参数：
     --q      查询串（不带 ?），默认 f=0
     --scale  1 或 2，默认 1（2 出 752×1624，即 1 逻辑像素 = 4 屏幕像素）
     --file   默认 archive/v1/memory_house_base.html
     --out    默认 preview/house/<名字>.png
   只读源文件，只写截图。裁切用 python3 + Pillow，可用 `python3 -c "import PIL"` 自检。
*/

import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..');
const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const WIN = [900, 1000];
const STAGE = [376, 812];

const argv = process.argv.slice(2);
const name = argv.find((a) => !a.startsWith('--'));
if (!name) {
  console.error('用法：node tools/shot.mjs <名字> [--q "f=0"] [--scale 2] [--file x.html] [--out x.png]');
  process.exit(2);
}
const flag = (k, d) => {
  const i = argv.indexOf('--' + k);
  return i >= 0 && argv[i + 1] ? argv[i + 1] : d;
};

const q = flag('q', 'f=0');
const scale = Number(flag('scale', '1'));
const file = flag('file', 'archive/v1/memory_house_base.html');
const out = flag('out', `preview/house/${name}.png`);

if (!fs.existsSync(CHROME)) {
  console.error('找不到 Chrome：' + CHROME);
  process.exit(1);
}

/* 舞台在窗口里居中：origin 只由窗口尺寸决定，不靠肉眼找 */
const raw = path.join(ROOT, '.shot-raw.png');
const url = `file://${path.join(ROOT, file)}?${q}`;

execFileSync(
  CHROME,
  [
    '--headless=new', '--disable-gpu', '--hide-scrollbars',
    '--force-device-scale-factor=' + scale,
    '--window-size=' + WIN.join(','),
    '--virtual-time-budget=1200',
    '--screenshot=' + raw,
    url,
  ],
  { stdio: 'ignore' }
);

/* 舞台在页面里贴左上（body 不再居中）：origin 固定 0，靠下面的断言兜底。
   若哪天版式改成居中，断言会直接报出来，别悄悄挪基线。 */
const ox = 0;
const oy = 0;
if (WIN[0] < STAGE[0] * scale || WIN[1] < STAGE[1] * scale) {
  console.error(`EVAL 窗口 ${WIN.join('×')} 装不下舞台 ${STAGE.join('×')} @${scale}x`);
  process.exit(2);
}

const py = `
import sys
from PIL import Image
src, dst, ox, oy, w, h, sc = sys.argv[1], sys.argv[2], int(sys.argv[3]), int(sys.argv[4]), int(sys.argv[5]), int(sys.argv[6]), int(sys.argv[7])
im = Image.open(src).convert('RGB')
if im.size[0] < ox * 2 + w or im.size[1] < oy * 2 + h:
    print('EVAL', '截图比舞台还小，窗口尺寸不对', im.size); sys.exit(3)
cut = im.crop((ox, oy, ox + w, oy + h))
bg = im.getpixel((im.size[0] - 1, im.size[1] - 1))  # 页面底色取右下角空白
edge = cut.getpixel((0, 40))
if edge == bg:
    print('EVAL', '舞台左边缘对不上，origin 偏移')
    sys.exit(4)
cut.save(dst)
print('OK', dst, cut.size)
`;

const dst = path.join(ROOT, out);
execFileSync('python3', ['-c', py, raw, dst, ox, oy, STAGE[0] * scale, STAGE[1] * scale, scale], { stdio: 'inherit' });
fs.unlinkSync(raw);
console.log(`${out}  ←  ${file}?${q}  @${scale}x`);
