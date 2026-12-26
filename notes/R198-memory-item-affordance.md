# R198 · Memory 陈列物件可点击化（接触影 + Hover + 铭牌升按钮）

> 状态：**待施工** ｜ 日期：2026-12-21 ｜ 分支：`design-tweaks`
> 影响文件：`house-app.html`（`.memory__cabinet` 家族 CSS 段 + `buildCabinet()`）
> 是否改码：**是**（CSS 约 30 行、JS 约 6 行）｜ 前置：R195 陈列柜已落码
> 来源：Designer 看图后指出「四件只是摆着」——影子没有、hover 没有、没有进入路径

## 0. 复制即用 prompt

```text
【流转】R195 的陈列柜已落码，本单在它上面补三件可点性。你是 House APP 执行者，按 §3 三段改、按 §4 自测。

在 /Users/d502/Desktop/apg/roomful（macOS，Bash，分支 design-tweaks）执行 notes/R198-memory-item-affordance.md。

只改：house-app.html 里 .memory__cabinet 家族的 CSS 段，与 buildCabinet() 里生成 .memory__label 的那几行。
禁改：paintMemo* 的任何像素与坐标；tokens.css 任何键值；--shadow-* 全族；.memory 页底与 .memory__nav；.memory__shelf 的 2px 承板。
禁：!important、裸 hex、自绘 SVG、第二套图标集、scale 缩放或位移、写死像素位置（auto layout 红线见对应章节）、commit / push、建子 agent、操控用户 Chrome 或 Safari；截图只后台 headless。

三段按顺序落，每段落完按 §4 对应断言自测，逐条报数字。
```

## 1. 一句话

四件藏品现在是「摆着但摸不到」：没有接触影所以漂在板上，没有 hover 所以不知道能点，铭牌是 `div` 所以进不去。补三样——形贴的影子、可感知的 hover、能聚焦的铭牌按钮。

## 2. 现状基线（R195 已落码，2026-12-21 实测）

结构（`house-app.html` `buildCabinet()`）：

```text
.memory__grid#memory-grid
└ .memory__cabinet                     ← 上下 12px / 左右 8px 壁厚 + shadow-float
  └ .memory__row                      ← 一层
    ├ .memory__shelf[--n]             ← 2px 承板（::after 亮线）
    │ └ .memory__item > canvas        ← memoArt 出图：透明底、2× 颗粒、内联 w/h
    └ .memory__labels[--n]
      └ .memory__label                ← 现在是 div，不可聚焦、无事件
```

| 项 | 现状 | 缺口 |
| --- | --- | --- |
| 接触影 | 无。物件底边压承板亮线 | 亮线是 1px，读不出「有重量压在板上」 |
| hover / focus | 无 | 不可感知可点 |
| 铭牌 | `div.memory__label`（name + `No. · 尺寸`） | 非按钮、无命中区语义、无进入路径 |
| 命中区 | 无 | — |

**已实测的画布尺寸**（`--probe`，昼）：box `136×52 / css 68×26`、portrait `96×120 / 48×60`、window `296×328 / 148×164`、case `144×256 / 72×128`。四件 `opaque` 均 > 0，`image-rendering:pixelated`。

## 3. 三段施工

### 段一 · 接触影（形贴影，不画椭圆）

加在 `.memory__item canvas`：

```css
.memory__item canvas{
  filter:
    drop-shadow(0 1px 0 color-mix(in oklab, var(--color-ink-900) 26%, transparent))
    drop-shadow(0 3px 6px color-mix(in oklab, var(--color-ink-900) 10%, transparent));
}
.memory__item canvas{transition:filter var(--motion-feedback)}
[data-mode="night"] .memory__item canvas{
  filter:
    drop-shadow(0 1px 0 color-mix(in oklab, var(--color-ink-950) 16%, transparent))
    drop-shadow(0 3px 6px color-mix(in oklab, var(--color-ink-950) 6%, transparent));
}
```

**为什么用 `drop-shadow` 而不是椭圆伪元素**：四件轮廓都不规则（画框外框、书架层板、窗十字棂、音乐盒盖沿）。椭圆影会在物件外露出一个和形状无关的暗斑，读到「卡片投影」；`drop-shadow` 跟 canvas 的 alpha 走，影贴着真实轮廓。

**为什么不像场景里那样用 `contact()` 画三行像素**：Memory 页的 canvas 是已经裁好 bbox 的独立图，往里补行会撑大 bbox，破坏「底边压承板亮线」的对齐关系。影必须落在 canvas 之外。

### 段二 · Hover（同一 `filter` 串联，不新增元素）

```css
.memory__item:hover canvas,
.memory__item:focus-within canvas{
  filter:
    drop-shadow(0 1px 0 color-mix(in oklab, var(--color-ink-900) 26%, transparent))
    drop-shadow(0 3px 6px color-mix(in oklab, var(--color-ink-900) 10%, transparent))
    drop-shadow(0 0 6px color-mix(in oklab, var(--color-violet-400) 30%, transparent));
}
/* 承板聚光：物件正下方一条横向光斑，交代「灯照着这一格」 */
.memory__item{position:relative}
.memory__item::before{
  content:'';position:absolute;left:0;right:0;bottom:0;height:var(--space-12);
  z-index:-1;pointer-events:none;opacity:0;
  background:radial-gradient(60% 100% at 50% 100%,
    color-mix(in oklab, var(--color-action-primary) 12%, transparent), transparent);
  transition:opacity var(--motion-feedback);
}
.memory__item:hover::before,
.memory__item:focus-within::before{opacity:1}
@media (prefers-reduced-motion:reduce){
  .memory__item canvas,.memory__item::before,.memory__label,.memory__label .glyph{transition:none}
}
```

**不做 `scale(1.04)`**：非整数缩放会让 4 设备像素/源像素的块边缘发毛，直接毁掉 R195 的颗粒基准。**不做 `translateY(-2px)`**：物件一离开承板，整张稿「摆在柜里」的前提就没了。

### 段三 · 铭牌升按钮

`buildCabinet()` 里把 `div.memory__label` 换成按钮（约 6 行）：

```js
const lab=document.createElement('button');
lab.type='button';lab.className='memory__label';
lab.setAttribute('data-act','memo-open');
lab.setAttribute('data-no',m.no);
lab.setAttribute('aria-label','打开 No. '+m.no+' '+m.name);
lab.innerHTML='<span class="memory__name">'+m.name+'</span>'+
  '<span class="memory__meta"><b>'+m.no+'</b> · '+m.dim+'</span>'+
  '<span class="glyph memory__go" aria-hidden="true">'+mhGlyph('chevron-right')+'</span>';
```

CSS：

```css
.memory__label{
  display:flex;flex-direction:column;align-items:center;gap:var(--space-1);
  min-height:44px;padding:var(--space-4) 0;   /* 命中区：44 起，宽 = 列宽 */
  border:0;background:none;font:inherit;text-align:center;cursor:pointer;
  appearance:none;color:inherit;
  border-radius:var(--radius-8);
  transition:color var(--motion-feedback);
}
.memory__label .memory__go{
  width:var(--size-icon-sm);height:var(--size-icon-sm);
  color:var(--color-text-tertiary);opacity:0;
  transition:opacity var(--motion-feedback);
}
.memory__label .memory__go svg{width:var(--size-icon-sm);height:var(--size-icon-sm)}
.memory__label:hover,.memory__label:focus-visible{color:var(--color-text-primary)}
.memory__label:hover .memory__go,.memory__label:focus-visible .memory__go{opacity:.7}
.memory__label:focus-visible{
  outline:var(--focus-width) solid var(--focus-color);
  outline-offset:var(--space-focus-offset);
}
```

**为什么只把铭牌做成按钮、不把整块 canvas 包进去**：canvas 上还要留滚动与长按手势的余量；铭牌是天然的文字命中区，宽=列宽、高 44，正好落在 HIG 触控下限。

## 4. 可测断言（逐条报数字）

| # | 断言 | 取法 |
| --- | --- | --- |
| A1 | 4 个 canvas 的 computed `filter` 均含 **2** 个 `drop-shadow` | `getComputedStyle(c).filter` 计数 |
| A2 | 加影后 canvas `getBoundingClientRect()` 的 `w/h` 与 §2 基线**逐值相等** | 对照 `68×26 / 48×60 / 148×164 / 72×128` |
| A3 | hover 后 `filter` 中 `drop-shadow` 数量 = **3** | 派发 `mouseover` 后取 computed |
| A4 | `.memory__item canvas` 的 `transition-duration` = **0.12s** | 期望 = `--motion-feedback` |
| A5 | 夜态 canvas 首层影的 alpha **≤ 昼态 65%** | 昼 26% / 夜 16% → 61.5% |
| A6 | `button.memory__label` 数量 = **4**，`type` 全为 `button` | `querySelectorAll` |
| A7 | 每个铭牌 `getBoundingClientRect().height` **≥ 44** | 逐件取 |
| A8 | Tab 键依次可达 4 个铭牌（`document.activeElement` 序列命中） | CDP `Input.dispatchKeyEvent` |
| A9 | Enter 在铭牌上派发一次 `memo-open`（`data-no` 与 `aria-label` 对得上） | 挂临时监听计数 |
| A10 | `prefers-reduced-motion: reduce` 下四个 transition `duration` = `0s` | emulateMediaFeatures |
| A11 | `preflight` **11/11 PASS** | `node tools/preflight.mjs` |
| A12 | 首页场景逐像素无差（`?t=0` 昼，改前/改后 diff = 0 字节） | 复用 R195 的对比脚本 |
| A13 | `.memory__` 段内「非贴边」定位值 = **0** 条；裸 px = **0** 条（`min-height:72px` 已换 `calc(--size-tab + --space-8)`） | grep + 正则扫 CSS 段 |

## Auto layout 硬约束（红线，两单共用）

本单所有位置与间距**必须由结构算出**，不得写死像素坐标：

- 排布一律用 `grid` / `flex` + `gap` + `padding`，**不出现 `top/left/right/bottom` 的像素定位值**。
- 唯一豁免：投影 / 光斑类伪元素，且只准贴父级边界（`left:0;right:0` / `top:100%` / `bottom:0`）；**不许出现 `top:12px`、`margin-top:6px` 这类位置常数**。
- 间距 / 尺寸只取 token：`--space-*`、`--radius-*`、`--line-w1`、`--size-icon-sm`、`--size-tab`。
- 行高与格宽由内容撑开，不写死 `height`；列数走 `repeat(var(--n), minmax(0,1fr))`，`--n` 变化（筛选后 1 件 / 2 件）时布局必须自洽。
- 物件底边对齐承板靠 `align-items:end`，不靠 `margin-bottom` 补差。

**现状核查（2026-12-21，`.memory__` 段）**：`top/left/right/bottom` 命中 0 条裸值（仅 `::before` 的 `left:0;right:0;top:0` 贴父边，合规）；裸 px 命中 **1** 条 —— `.memory__slot{min-height:72px}`，需改为 `calc(var(--size-tab) + var(--space-8))`（= 64 + 8 = 72）。

## 5. 不做清单

- 不改 `paintMemo*` 任何一行像素与坐标（唯一来源，改一处首页与 Memory 同时变）
- 不用 `scale` / `translate` 做 hover（糊颗粒 / 脱离承板）
- 不画椭圆或多边形伪元素投影（与不规则轮廓不符）
- 不动 `.memory__shelf` 的 2px 承板、不动 `--shadow-*` 全族
- 不新增 token；不写裸 hex（除既有 `--color-ink-*` / `--color-violet-*` 语义引用）
- 不加 `!important`
- 不引入第二套图标（`chevron-right` 已在 `design-system/icons.js`）
- 不把整件 canvas 变成按钮
- 不改 `.memory` 页底、`.memory__nav`（属 R196 已定口径）

## 6. OPEN（需 Designer 拍板）

- **OPEN-198-A**：铭牌点击后落到哪 —— 详情页 / 底部抽屉 / 弹窗？本单只做「可点态 + `data-act="memo-open"` 钩子」，落点另单。
- **OPEN-198-B**：hover 轮廓光 30% 是否偏强（参考夜态发光权重 26%）。若读作「灯亮了」过火，降到 20%。
- **OPEN-198-C**：命中区只做铭牌，还是「物件 + 铭牌」整列连通？当前取前者，因为 canvas 上要留滚动手势。
- **OPEN-198-D**：铭牌升按钮后，`No. · 尺寸` 两行是否还保留 —— 现在信息量偏大，可考虑 hover 时才显尺寸。

## 7. 回执模板

```text
R198 回执 · <日期> · <执行者>
A1 filter 影数：<4×2 / 实测>
A2 canvas 尺寸：<68×26 / 48×60 / 148×164 / 72×128 对照结果>
A3 hover 影数：<3 / 实测>
A4 transition：<0.12s / 实测>
A5 夜/昼 alpha 比：<0.615 / 实测>
A6 按钮数：<4 / 实测>
A7 命中区高：<逐件 px>
A8 Tab 序列：<activeElement 序列>
A9 Enter 派发：<次数 / data-no>
A10 reduced-motion：<0s ×4 / 实测>
A11 preflight：<11/11>
A12 首页 diff：<0 字节 / 实测>
截图：preview/p2/r198-memo-day.png、r198-memo-hover.png、r198-memo-night.png
未过项与原因：<逐条>
```
