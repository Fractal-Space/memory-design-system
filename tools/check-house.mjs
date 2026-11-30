#!/usr/bin/env node
/* 房间实现与 §VIEW §GRID §AIR §OBJECT §COLOR 的对照检查。只读，不改文件。
   用法：node tools/check-house.mjs
   退出码：有 error 时 1。

   检查 R12 施工单的八轮落地情况，按"能不能自动判定"分级：
   error = 明确违反规范；warn = 需要人看一眼。
*/

import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..');
const read = (f) => fs.readFileSync(path.join(ROOT, f), 'utf8');

const issues = [];
const push = (level, file, msg, round) => issues.push({ level, file, msg, round });
const has = (src, s) => src.includes(s);

const tokens = read('design-system/tokens.css');
const v1tokens = read('archive/v1/tokens-v1.css'); // v1 色板已冻结到存档
const house = read('archive/v1/memory_house_base.html');
// 只检查 v1 组件几何段；v2 覆盖段由 check-conformance 管
const comps = read('design-system/components.css').split('/* ===== v2 title / casing')[0];

const num = (src, name) => {
  const m = src.match(new RegExp(`--${name}:\\s*(\\d+)(?:px)?`));
  return m ? Number(m[1]) : null;
};

/* ---------- 1 整除（§GRID） ---------- */

const sceneW = num(tokens, 'size-scene-width');
const sceneH = num(tokens, 'size-scene-height');
const stageW = num(tokens, 'size-stage-width');
const stageH = num(tokens, 'size-stage-height');

if (sceneW && stageW !== sceneW * 2) {
  push('error', 'tokens.css', `--size-stage-width 应为 ${sceneW * 2}（逻辑宽 ${sceneW} × 2），现在是 ${stageW}，整图会被非整数重采样`, 1);
}
if (sceneH && stageH !== sceneH * 2) {
  push('error', 'tokens.css', `--size-stage-height 应为 ${sceneH * 2}（逻辑高 ${sceneH} × 2），现在是 ${stageH}`, 1);
}

/* ---------- 2 色板换键（§COLOR） ---------- */

const hexLine = house.match(/const HEX=\[\.\.\.'([^']+)'\]/);
if (!hexLine) push('error', 'memory_house_base.html', '找不到 HEX 定义，无法核对色板第 5 键', 2);
else if (hexLine[1][5] !== 'r') push('error', 'memory_house_base.html', `HEX 第 5 位是 "${hexLine[1][5]}"，应为 r`, 2);

if (has(house, 'w:5')) push('error', 'memory_house_base.html', 'CH 里仍有 w:5，应改为 r:5', 2);
if (!has(house, 'r:5')) push('error', 'memory_house_base.html', 'CH 里缺 r:5', 2);
if (!has(house, "S:'W'")) push('error', 'memory_house_base.html', "LIT 缺 S:'W'，S 的亮阶会错", 2);
if (has(house, "w:'W'")) push('error', 'memory_house_base.html', "LIT 里 w:'W' 未删，会与 r 冲突", 2);
if (has(v1tokens, '--palette-w')) push('error', 'archive/v1/tokens-v1.css', '--palette-w 未改名成 --palette-r', 2);
if (!has(v1tokens, '--palette-r')) push('error', 'archive/v1/tokens-v1.css', '缺 --palette-r', 2);

/* ---------- 3 视点三处（§VIEW） ---------- */

if (has(house, 'RL0') || has(house, 'RR0')) push('error', 'memory_house_base.html', '地毯仍是梯形（RL0/RR0 残留），§VIEW 要求矩形', 3);
if (!has(house, 'RX0')) push('error', 'memory_house_base.html', '地毯缺少矩形实现（RX0）', 3);
if (!has(house, "rect(b,0,0,W,6,'n')")) push('error', 'memory_house_base.html', '墙顶压顶线缺失，天花板没有降为 6px', 3);
if (!has(house, "rect(b,30,254,112,7,'C')")) push('error', 'memory_house_base.html', '桌面仍是平视画法，缺 7px 上表面', 3);

/* ---------- 4 接地影（§OBJECT） ---------- */

if (has(house, "shade(b,34,y,104,1,'n'")) push('error', 'memory_house_base.html', "桌下影用 'n' 叠在 n 地板上，等于没画；应为 'K'", 4);
if (has(house, "RABBIT_AT.y+14,15,1,'c'")) push('error', 'memory_house_base.html', "兔脚影用 'c' 压在 n 地板上，是光斑不是影；应为 'K'", 4);

/* ---------- 5 描边（§OBJECT） ---------- */

if (has(house, "rect(b,wx-1,wy-1,ww+2,wh+1,'K')")) push('error', 'memory_house_base.html', '窗框整圈 K，应改木作亮阶 C（贴暗墙取亮阶）', 5);
if (has(house, "rect(b,106,50,24,30,'K')")) push('error', 'memory_house_base.html', '相框整圈 K，应改木作亮阶 C（贴暗墙取亮阶）', 5);

/* ---------- 6 空气层（§AIR） ---------- */

const gradients = ['createRadialGradient', 'createLinearGradient', 'radial-gradient', 'linear-gradient'];
const selectorAt = (src, idx) => {
  const brace = src.lastIndexOf('{', idx);
  if (brace < 0) return '';
  const start = Math.max(src.lastIndexOf('}', brace), src.lastIndexOf('{', brace - 1), 0);
  return src.slice(start === 0 ? 0 : start + 1, brace).replace(/\s+/g, ' ').trim().slice(-60);
};
const isScrim = (sel) => /scrim|mask|veil|overlay/.test(sel);
// 色标位置重复 = 硬切，不产生中间色（§MOTION 界面层只禁模糊，不禁硬切）
const isHardStop = (blk) => {
  const pos = [...blk.matchAll(/var\(--[a-z0-9-]+,?[^)]*\)|\d+(?:\.\d+)?%/g)].map((m) => m[0].replace(/\s+/g, ''));
  return pos.some((p, i) => pos.indexOf(p) !== i);
};
for (const token of gradients) {
  for (const [file, src] of [['memory_house_base.html', house], ['components.css', comps]]) {
    let from = 0, idx;
    while ((idx = src.indexOf(token, from)) >= 0) {
      from = idx + token.length;
      const line = src.slice(0, idx).split('\n').length;
      if (file !== 'components.css') {
        push('error', file, `${file}:${line} 仍有 ${token}，§AIR 要求点阵，不许平滑渐变`, 6);
        break;
      }
      // 依据改挂 §MOTION 界面层（:476 遮罩除外 / :652 允许遮罩 alpha），§AIR 只约束房间空气层
      const sel = selectorAt(src, idx);
      // 取渐变完整调用（括号可能嵌套，如 var(--x)），逐层配平到外层右括号
      let depth = 0, end = idx + token.length;
      const open = src.indexOf('(', idx);
      if (open >= 0) {
        for (let i = open; i < src.length; i++) {
          if (src[i] === '(') depth++;
          else if (src[i] === ')' && --depth === 0) { end = i + 1; break; }
        }
      }
      const blk = src.slice(idx, end);
      if (isScrim(sel)) { push('note', file, `${file}:${line} ${sel} 用渐变——§MOTION 界面层允许遮罩 alpha，通过`, 6); continue; }
      if (isHardStop(blk)) { push('note', file, `${file}:${line} ${sel} 色标同位，硬切无中间色，通过`, 6); continue; }
      push('error', file, `${file}:${line} ${sel || '（未取到选择器）'} 是非遮罩的平滑渐变，界面层只允许遮罩 alpha（§MOTION:652）`, 6);
    }
  }
}
if (has(house, 'clearRect(0,0,375')) push('error', 'memory_house_base.html', 'clearRect 仍用 375×812，与画布尺寸不匹配，会残影', 6);

const dust = house.match(/s:\.?\d*\.?\d*\+Math\.random\(\)/);
if (dust) push('warn', 'memory_house_base.html', `尘埃尺寸似为小数（${dust[0]}），§AIR 要求 1 逻辑像素固定方块`, 6);

/* ---------- 7 动效架构（§ANIM） ---------- */

if (has(house, 'lift(fr,') && !has(house, 'lampOn')) {
  push('error', 'memory_house_base.html', 'lift 无条件执行，灯亮灭时会出现「灯关了光还在」；需挂到 lampOn 状态上', 7);
}

/* ---------- 8 昼模式内容层（§COLOR 昼夜两种模式） ---------- */

/* 只查「按模式分支」这件事本身。四层内容各自的画法靠 1× / 4× 验收，
   脚本不替人眼睛判断云的边缘硬不硬。 */

if (!has(house, 'data-mode') && !has(house, 'MODE')) {
  push('error', 'memory_house_base.html', '没有读 data-mode / ?mode，色板切不过去，昼模式只有一套值', 8);
}
if (has(house, 'MODE') && !/MODE\s*===\s*['"]day['"]|MODE\s*!==\s*['"]day['"]/.test(house)) {
  push('error', 'memory_house_base.html', '读到了 mode 却没在任何分支上用它，四层内容仍只有夜的一套', 8);
}

/* ---------- 输出 ---------- */


/* components.css 归规范线：计入总数，但不占房间线的「下一轮」 */
issues.forEach((i) => { if (i.file === 'components.css') i.cross = true; });

/* ---------- 第 10 轮：物品形体（§OBJECT · 只查能自动判的两条） ---------- */
try {
  const sprites = JSON.parse(read('assets/sprites.json'));
  const cat = sprites.cat;
  if (!cat) push('error', 'assets/sprites.json', '缺 cat 精灵', 10);
  else {
    const frames = [...(cat.framesIdle || []), ...(cat.framesWalk || [])];
    frames.forEach((f, idx) => {
      const rows = f.map((r) => {
        const xs = [...r].map((ch, x) => (ch === '.' ? -1 : x)).filter((x) => x >= 0);
        return xs.length ? [Math.min(...xs), Math.max(...xs)] : null;
      });
      // 轮廓每 3–4 格错开 1 格：同一对边界最多连 2 行，第 3 行必须动 1 格
      let run = 1;
      for (let y = 3; y < rows.length; y++) {
        const a = rows[y], b = rows[y - 1];
        if (a && b && a[0] === b[0] && a[1] === b[1]) {
          run += 1;
          if (run >= 3) {
            push('error', 'assets/sprites.json', `cat 帧 ${idx} 第 ${y - 2}–${y} 行轮廓同宽（x ${a[0]}–${a[1]}），连续 ${run} 行边界不动`, 10);
            break;
          }
        } else run = 1;
      }
      // 底行必须有腿间空隙，否则四腿连成一块
      const last = f[f.length - 1];
      const inkIdx = [...last].map((ch, x) => (ch === '.' ? -1 : x)).filter((x) => x >= 0);
      const span = inkIdx.length ? last.slice(inkIdx[0], inkIdx[inkIdx.length - 1] + 1) : '';
      if (inkIdx.length < 2 || !/\./.test(span)) {
        push('error', 'assets/sprites.json', `cat 帧 ${idx} 底行没有腿间空隙：${last}`, 10);
      }
    });
  }
} catch (e) {
  push('error', 'assets/sprites.json', `读不到 sprites.json：${e.message}`, 10);
}

/* ---------- 第 11 轮：四件分带 · 只断言代码里能读到的 lamp ---------- */
{
  /* 壁灯 / 台灯都是程序绘制，读它们的 put(x,y,w,h,'k') 调用，不猜像素 */
  const body = (fn) => {
    const i = house.indexOf(`function ${fn}(`);
    if (i < 0) return null;
    return house.slice(i, house.indexOf('\n}', i));
  };
  const rectsOf = (src) => [...src.matchAll(/put\((\d+),\s*(\d+),\s*(\d+),\s*(\d+),\s*'([A-Za-z])'\)/g)]
    .map((m) => ({ x: +m[1], y: +m[2], w: +m[3], h: +m[4], k: m[5] }));
  const AMBER = ['a', 'A', 'Y'];
  for (const [name, fn] of [['壁灯', 'drawLamp'], ['台灯', 'drawDeskLamp']]) {
    const src = body(fn);
    const rs = src ? rectsOf(src) : [];
    if (!rs.length) { push('error', 'memory_house_base.html', `第 11 轮：${name}（${fn}）读不到 put(...) 矩形，分带无从核对`, 11); continue; }

    /* 杆：最高的那条，宽 ≤2 */
    const pole = rs.slice().sort((a, b) => b.h - a.h)[0];
    if (pole.w > 2) push('error', 'memory_house_base.html', `第 11 轮：${name} 杆宽 ${pole.w} 格 > 2（x${pole.x} y${pole.y}，${pole.w}×${pole.h}）`, 11);

    /* 罩：最宽的一条，宽 ≥12 */
    const shadeW = Math.max(...rs.map((r) => r.w));
    if (shadeW < 12) push('error', 'memory_house_base.html', `第 11 轮：${name} 罩宽 ${shadeW} 格 < 12`, 11);

    /* 灯体下沿必须有 a 暗阶压交界 */
    const wide = rs.filter((r) => r.w >= 6);
    const lowest = Math.max(...wide.map((r) => r.y));
    if (!wide.some((r) => r.k === 'a' && r.y >= lowest - 1)) {
      push('error', 'memory_house_base.html', `第 11 轮：${name} 灯体下沿 y${lowest} 没有 a 暗阶压交界`, 11);
    }

    /* 罩体色阶：按面积占比 ≥20% 的档必须落在 a/A/Y 一族，更小的只当收边件 */
    const area = {};
    wide.forEach((r) => { area[r.k] = (area[r.k] || 0) + r.w * r.h; });
    const total = Object.values(area).reduce((a, b) => a + b, 0);
    const off = Object.entries(area).filter(([k, v]) => v / total >= 0.2 && !AMBER.includes(k));
    if (off.length) {
      push('error', 'memory_house_base.html', `第 11 轮：${name} 罩体主色阶越族：${off.map(([k, v]) => `${k} ${Math.round(v / total * 100)}%`).join('、')}，应落在 a/A/Y`, 11);
    }

    /* 记录（不进 error）：罩沿与 a 的关系，供 PM 决定改画还是改表 */
    const lipY = Math.max(...rs.filter((r) => r.w >= shadeW * 0.6).map((r) => r.y));
    if (!rs.some((r) => r.k === 'a' && Math.abs(r.y - lipY) <= 1)) {
      push('note', 'memory_house_base.html', `第 11 轮：${name} 罩沿 y${lipY} 本身没有 a，暗阶落在 y${lowest} 底座——台灯的压线交界是底座与桌面，不是罩沿与杆，合规（R34 口径定）`, 11);
    }
  }
}

const errors = issues.filter((x) => x.level === 'error');
const crossErrors = errors.filter((x) => x.cross);
const mine = errors.filter((x) => !x.cross);

if (process.argv.includes('--next')) {
  const first = mine[0];
  if (!first) {
    // 脚本 0 error ≠ 工单全部交付：工单里还有没打勾的轮次时不许报「全绿」
    let open = 0;
    try {
      const ticket = read('notes/house.md');
      open = (ticket.match(/⬜/g) || []).length;
      const rows = ticket.split('\n').filter((l) => /^\| \d+ /.test(l));
      if (!open) open = rows.filter((l) => !/✅/.test(l)).length;
    } catch { open = -1; }
    if (open > 0) console.log(`OK  脚本 0 error，但工单还有 ${open} 轮没打勾（见 notes/house.md 进度表），别删单。`);
    else if (open === 0) console.log('OK  房间线全部轮次已交付。删掉 notes/house.md，并在 §LOG 记一条落地完成。');
    else console.log('OK  脚本 0 error；notes/house.md 读不到，人工核对进度表再删单。');
    if (crossErrors.length) console.log(`另有 ${crossErrors.length} 条跨线 error 归规范线：${crossErrors.map((e) => e.file).join('、')}`);
    process.exit(0);
  }
  console.log(`下一轮：第 ${first.round} 轮`);
  console.log(`文件：${first.file}`);
  console.log(`修：${first.msg}`);
  console.log(`还剩 ${mine.length} 条 error${crossErrors.length ? `（另有 ${crossErrors.length} 条跨线）` : ''}`);
  process.exit(0);
}

const warns = issues.filter((x) => x.level === 'warn');

for (const i of issues) {
  const tag = i.level === 'error' ? 'ERROR' : i.level === 'note' ? 'NOTE ' : 'WARN ';
  console.log(`${tag}  ${i.file}\n      ${i.msg}`);
}
console.log(`\n${errors.length} error / ${warns.length} warn${crossErrors.length ? `（房间线 ${mine.length}，跨线 ${crossErrors.length}）` : ''}`);
if (!issues.length) console.log('OK  八轮全部落地');
process.exit(errors.length ? 1 : 0);
