# R203 · Memory 陈列柜：板块面 + 像素横向投影

状态：**已落码（2026-12-22）**。原号 R202 与 `R202a-icon-set-dual-weight.md` 撞号，本单改 R203。

## 1 背景

R199 的「板」由描边组织（1px 线 + 亮线 + 板下渐变），用户三次否掉：

1. 「你不要用描边去组织，你就那一块面凸起的是亮色的就可以了」
2. 「在上面这一排物品凹陷和下面这一排物品凹陷之间的是一整块亮面」
3. 「里面不要加圆角，而且不要加左右的」「你又改太多了，为什么又嵌套容器啊」

结论：**柜体保持腔色（下沉），亮面只能是那一块板本身**；板横贯柜体左右、直角、不新增容器层。

## 2 落码点

### 2.1 柜体（去外投影，只留一道内影）

```css
.memory__cabinet{
  --board:var(--color-surface-overlay);
  padding:var(--space-8) 0;
  box-shadow:inset 0 12px 16px -12px rgb(28 14 48 / .10);
}
:root[data-mode="night"] .memory__cabinet{
  --board:var(--color-surface-overlay);
  box-shadow:inset 0 12px 16px -12px rgb(0 0 0 / .55);
}
```

- 撤 `var(--shadow-rest)` —— 容器是往里凹的，外投影方向会做反。
- 左右 padding 归 0，让板贯通到柜壁。

### 2.2 板（一块直角亮面，不加圆角、不加描边）

```css
.memory__cabinet::before{ /* 柜顶同厚亮面 */
  content:'';position:absolute;left:0;right:0;top:0;height:var(--space-12);
  background:var(--board);z-index:4;
}
.memory__shelf{
  margin-inline:0;
  padding:var(--space-8) var(--space-8) 0;
  border-bottom:var(--space-12) solid var(--board);
  box-shadow:none;
}
.memory__shelf::after,.memory__shelf::before{display:none}
```

一个 `border-bottom` 就是板，不加 `::after` 亮线、不加板下渐变、不加内圆角、不新增 DOM。

### 2.3 物件投影（像素硬影，沿板面横向铺开）

撤 CSS `filter:drop-shadow` 与 hover 外发光。改在 `memoArt()` 里烘进 canvas：

- canvas 尺寸 `W=(bw*4+12) × H=(bh*4+8)`，物件仍画在 `(0,0)`，显示宽 `bw*2+6`、高 `bh*2+4`，`margin-bottom:-4px` 让物件底边仍压在板顶。
- 量出物件**底边**跨度 `minX..maxX` 与 `baseY`（`alpha(x,y)>0 && alpha(x,y+4)==0`）。
- 横向硬带：`x` 从 `minX-4` 到 `maxX+12`（左出 1 颗粒、右出 3 颗粒，光在左上），两层：
  - `baseY+4`：昼 `rgba(38,20,62,.50)` / 夜 `rgba(0,0,0,.66)`
  - `baseY+8`：昼 `rgba(38,20,62,.20)` / 夜 `rgba(0,0,0,.32)`
- 无 blur、无外发光，硬边像素块。
- hover：`filter:brightness(1.05)`（只提亮，不加光晕）。

### 2.4 铭牌与标签

- 铭牌保持 `button.btn.btn--secondary.btn--sm.memory__open`（R198）。
- 尺寸行已撤；标签换成两枚 pill：

```css
.memo-meta{display:flex;align-items:center;justify-content:center;gap:var(--space-4);pointer-events:none}
.memo-meta .tag{
  display:inline-flex;align-items:center;gap:var(--space-1);
  border-radius:var(--radius-pill);
  height:var(--size-tag);padding-inline:var(--space-4);
  background:var(--color-surface-overlay);color:var(--color-text-secondary);
}
.memo-meta .tag .glyph{width:12px;height:12px;display:inline-flex;flex:none;opacity:.7}
```

- `MEMO_VIEW` 增 `date` / `count`；渲染 `calendar-sharp + 12.08` / `images + 4`。
- 编号 `No.01` 继续只存 `data-no` + `aria-label`，不进视觉。


### 2.5 微交互（按 `pointerenter` 一次）

**扫光 —— 在 canvas 内逐像素推进，不用 CSS 渐变**（CSS 渐变会露出矩形光块，物件透明区不该被照亮）：

- 缓存 `getImageData` 底图；`620ms` 内把一条斜带（`dx<18` 内部 px、随 y 每行右移 `0.45px`）推到右侧。
- 带内按 `amt = 0.75k² + 0.15k` 把像素向白混合；只作用于 `alpha>0` 的物件像素 → 光带贴着物件轮廓走。
- 结束回写底图，`dataset.sw` 解锁，避免连点叠加。

**sparkle —— 像素十字星**：

```css
.sparkle{
  position:absolute;width:3px;height:3px;pointer-events:none;background:#fff;
  box-shadow:0 -3px 0 #fff,0 3px 0 #fff,-3px 0 0 #fff,3px 0 0 #fff;
  filter:drop-shadow(1px 1px 0 rgb(28 14 48 / .40));   /* 1px 硬描边，暗底/彩色物件上都不丢 */
  animation:spark 640ms steps(3,end) forwards;
}
@keyframes spark{0%{opacity:0;transform:scale(.4)}28%{opacity:1;transform:scale(1)}72%{opacity:1}100%{opacity:0;transform:scale(.5)}}
```

- 三颗，位置由 canvas 显示宽高算出（`[W-18,6] [8,H-26] [W-12,H-16]`），不写死页面坐标。
- `animation-delay` 依次 `60 / 180 / 300ms`，`steps(3)` 闪三帧，`1400ms` 后移除节点。
- 星用 `#fff` + 1px 深紫硬描边：纯白在夜里会被深紫物件吃掉、纯品牌色会被同色物件吃掉，必须带描边。

**hover 不再加光晕**：`filter:brightness(1.05)` 撤掉，靠扫光 + 星表达「被点到」。

新增断言：

- A12 `.sparkle` 出现在 `pointerenter` 后 50ms 内，数量 3，`1400ms` 后归零。
- A13 扫光只在 `alpha>0` 像素上提亮：扫光中帧的透明区与底图逐像素 alpha 相等。
- A14 hover 后 `600ms` 内 canvas 回到与底图完全一致（回写底图，无残留）。

### 2.10 材质终稿：只用两层（2026-12-22 收敛，用户连否两版多层方案后定）

用户原话「为什么又莫名其妙搞这么多层？你疯了吗？」——材质只允许两层，其余一律撤：

- **柜体 = 腔色 + 一道口沿内影**，别无他物。
  - 昼 `background:color-mix(in oklab,var(--color-surface-sunken),var(--color-action-primary) 5%)`，`box-shadow:inset 0 8px 28px -8px rgb(28 14 48 / .075)`
  - 夜 腔色叠 `rgb(0 0 0/.26)`，内影 `rgb(0 0 0 / .30)`
- **柜体围合线**：`border: var(--line-w1) solid color-mix(in srgb, var(--line-seam) 42%, transparent)` —— DS 线档最浅的 `--line-1` 在白底上仍差 40 级（人眼读成一圈框），再混 42% 才落到「只看得见有边」的 23 级差。夜态同一表达式自动适配。
- **隔板 = 纯色块 + 板下影**。`border-bottom:var(--space-12) solid var(--board)`，无描边、无圆角、无 `border-image`、无格内渐变。
- **板下影（斜线四边形）**：`.memory__shelf::after` 高 `--space-12`，`clip-path:polygon(0 0,100% 0,calc(100% - var(--space-8)) 100%,var(--space-8) 100%)` —— 底边两端各内收 8px，影是往下收进去的斜切四边形，不是齐头横带。
  - 昼 `linear-gradient(180deg, rgb(40 34 54/.07) 0, .058 45%, .016 80%, 0 100%)`；夜同结构 `rgb(0 0 0/.13 → .06 → .018 → 0)`
  - 渐变必须中段保色（45% 处仍 .082），否则底部早已归零、斜切边看不见。
- **物件投影（canvas 内烘）**：4 档垂直衰减 + 横向端部线性淡出。
  - `A = [.34, .20, .10, .04]`（夜 `.40/.23/.12/.05`），从 `baseY+1` 往下 8 设备 px，每 2px 一档。
  - 横向 `k = x<minX ? .72 : x>maxX ? 1 - .75·(x-maxX)/(x1-maxX) : 1` —— 越过物件的那截线性淡掉，两端不一刀切。
  - 影色改中性 `rgb(40 34 54)`（原 `(38,20,62)` 偏紫）。
  - 原画自带的接触影常在底边外伸出一截且更深，须在 `baseY` / `baseY-1` 两行、物件跨度外统一抹成影首档，否则读成一块脏灰。
  - **影上边界必须用统一 `baseY`**：跟着每列轮廓走会抖成竖向栅栏（实测已翻车一次）。
- **扫光改硬光 + 暖色**：撤 `0.34·d^1.5` 距离衰减，带内两档 `d < 0.6·SWEEP_DX ? .16 : .07`，边界一刀切；颜色向暖白 `(255,238,202)` 混合（原来向纯白，读起来像漂白）。不加 `blur`。

## 3 可测断言

- A1 `.memory__cabinet` `box-shadow` 只有 inset 一条，无 `var(--shadow-rest)`。
- A2 `.memory__shelf` `border-bottom-width` = 12px、`border-bottom-style` = solid、`border-radius` = 0、`background-image` = none。
- A3 板左右端 x 坐标 == 柜体内容盒左右端（贯通，偏差 0）。
- A4 `.memory__shelf::before` `display:none`；`::after` 只作为板下影存在（`height` 12px、`pointer-events:none`、`clip-path` 为梯形）。
- A5 物件 canvas `filter` 昼/夜均为 `none`；`:hover` 只有 `brightness`。
- A6 canvas 显示宽 = `bw*2+6`，高 = `bh*2+4`；`margin-bottom` = -4px。
- A7 影带右端 > 物件右端 ≥ 3 个颗粒（2px/颗粒 = 6px）。
- A8 物件影只有 4 档 alpha（昼 .34/.20/.10/.04），且存在「越出物件右端后 alpha 递减」的像素（端部淡出生效）。
- A9 `.memo-meta .tag` `border-radius` 解析为 pill（= 高/2），高 = 20px。
- A10 两排之间亮面连续：`row:last-child` 底与 `row` 之间无腔色像素（逐像素扫描）。
- A11 `node tools/preflight.mjs` 11/11 PASS；首页 `?t=0` pixel diff = 0。

## 4 不做

- 不加 `--shadow-rest` 到柜体；不给板加圆角、描边、内影、渐变。
- 不为板新增 DOM 层或 wrapper。
- 不用 `drop-shadow` / `box-shadow` / `filter:blur` 做物件投影。
- 不动 `paintMemo*` 四件母本绘制坐标（只加影层与 canvas 边长）。
- 不动 R200/R201 的 TabBar 玻璃槽、R198 的按钮六态。
