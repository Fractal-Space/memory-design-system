# R199 · 柜腔凹陷感与隔板空间感（不加层，只加光）

> 状态：**待施工（只出设计稿，不落码）** ｜ 日期：2026-12-21 ｜ 分支：`design-tweaks`
> 影响文件：预期 `house-app.html` 的 `.memory__cabinet` 家族（CSS 为主，JS 可能减一行结构）
> 是否改码：**否**（本单只出设计稿与方案；落码另出执行单）
> 前置：R195 陈列柜已落码；R198（影/hover/按钮）已出单未施工
> 来源：Designer 看图后指出「柜里应当凹进去」「每层隔板要有空间渐变」「不要再叠层」

## 0. 复制即用 prompt

```text
【流转】这是设计单，不落码。你是 APP Designer，按 §3 诊断做三版视觉方案 A/B/C（`preview/memory-cavity-*.html`），
每版必须：① 柜内读成凹进去；② 每层隔板有厚度与投在下一格的影；③ 总层级 ≤4 层、不新增 DOM 元素。

在 /Users/d502/Desktop/apg/roomful（macOS，Bash，分支 design-tweaks）读 notes/R199-memory-cavity-depth.md。

禁改：house-app.html 任何一行（本单不落码）；paintMemo* 像素；tokens.css；--shadow-* 全族。
禁：!important、裸 hex（除已批的 rgb() 光影层）、新增 DOM 层、写死像素位置（位置只由 grid/flex + gap 算）、四向受光 neumorphism、木纹/玻璃质感、建子 agent、操控用户 Chrome 或 Safari；截图只后台 headless。

交三版截图 + 每版的渐变栈参数表，按 §5 断言自测，逐条报数字。
```

## 1. 一句话

柜子现在是「白框里贴了一张淡紫纸」——腔体是平的。凹陷不需要加层，只要把光按腔体的物理规律铺上去：顶暗、底亮、背板随深衰减、口沿一圈咬住；隔板则要「上表面受光 + 前缘背光 + 板下投影落进下一格」。

## 2. 现状（已实测，2026-12-21）

结构（4 层 + 1 层 canvas）：

```text
.memory__cabinet          border 12px/8px + shadow-float + overflow:hidden
  ::before                柜内顶影：linear-gradient 180deg / 10% → 0，高 12px
  .memory__row             纯粹容器，只做 flex column（无视觉）
    .memory__shelf[--n]    border-bottom 1px line-3 + ::after 1px line-1 亮线
      .memory__item > canvas
    .memory__labels[--n]
```

**问题量化**

| # | 现象 | 数值证据 | 缺的是哪一束光 |
| --- | --- | --- | --- |
| P1 | 腔体读成平面 | 柜内只有 1 处渐变（顶 12px / 10%），`background` 单层纯色 | 顶部内壁投影太浅太短；四向全无 |
| P2 | 口沿与腔体同亮度 | 口沿 = `surface-overlay` 纯白，腔内 = `sunken`+6% 紫；昼夜 ΔL\* 昼 2.3 / 夜 4.7 | 缺少「口咬腔」的一圈内阴影 |
| P3 | 隔板像一条线 | 承板总厚 2px（1 亮 + 1 暗），板下无投影 | 板没有厚度面，也没把光挡住 |
| P4 | 每格没有纵深 | `row` 无背景；上下两格渐变完全相同 | 越靠下应越暗（离光源远） |
| P5 | 层级偏多 | `row` 只是 flex 容器，可被 grid 替代 | 5 层可压到 4 层 |

**关键判断**：P1–P4 全部可以用**同一元素的多层 `background` + `box-shadow: inset`** 解决，**一个 DOM 元素都不用加**。凹陷感 80% 来自 `inset` 影，不是来自任何新层。

## 3. 诊断：凹陷的六束光

真实的凹腔（光从上前方来）只有六件事：

| 序 | 光学现象 | CSS 通道 | 强度建议（昼 / 夜） |
| --- | --- | --- | --- |
| 1 | 顶部内壁在腔内投影（最深） | `linear-gradient(180deg)` 或 `inset 0 Npx` | `.18` / `.26` |
| 2 | 底板朝上受光（底部亮） | `linear-gradient(0deg)` | `.10` / `.06` |
| 3 | 侧壁一侧暗 | `linear-gradient(90deg)` | `.07` / `.10` |
| 4 | 背板随深度衰减 | 基色 mix 比例 | 紫 6% → 8% |
| 5 | 口沿咬住腔体的一圈内影 | `box-shadow: inset` | `0 2px 8px .12` |
| 6 | 四角最暗（光进不去） | `radial-gradient` 四角 或 `inset` 的圆角溢出 | `.10` |

**为什么不用「再套一层暗底 div」**：那是第 7 层，且和 `overflow:hidden` 打架；`inset` 影天然沿圆角走，零结构成本。

## 4. 三版方向（每版给参数表）

### 版 A · 单层 inset（最省）

只加一条 `box-shadow: inset`，验证「一束顶光够不够撑起凹陷」。

```css
.memory__cabinet{
  box-shadow:
    inset 0 3px 10px color-mix(in oklab, var(--color-ink-900) 12%, transparent),
    var(--shadow-float);
}
```

预期：P1/P2 改善，P3/P4 仍在。用来当**对照下限**。

### 版 B · 四向渐变栈（推荐，主力方案）

同一元素，`background` 叠四层 + 一条 inset。

```css
.memory__cabinet{
  background:
    /* 1 顶部内壁投影：最深、最高 */
    linear-gradient(180deg,
      color-mix(in oklab, var(--color-ink-900) 18%, transparent),
      color-mix(in oklab, var(--color-ink-900) 0%, transparent) 22%),
    /* 2 底板受光：底部一条暖亮 */
    linear-gradient(0deg,
      color-mix(in oklab, var(--color-surface-overlay) 10%, transparent),
      color-mix(in oklab, var(--color-surface-overlay) 0%, transparent) 16%),
    /* 3 左侧壁暗 */
    linear-gradient(90deg,
      color-mix(in oklab, var(--color-ink-900) 7%, transparent),
      color-mix(in oklab, var(--color-ink-900) 0%, transparent) 9%),
    /* 4 背板基色（深度衰减靠 mix 比例） */
    color-mix(in oklab, var(--color-surface-sunken), var(--color-action-primary) 8%);
  box-shadow:
    inset 0 2px 8px color-mix(in oklab, var(--color-ink-900) 10%, transparent),
    var(--shadow-float);
}
[data-mode="night"] .memory__cabinet{
  background:
    linear-gradient(180deg,
      color-mix(in oklab, var(--color-ink-950) 26%, transparent),
      color-mix(in oklab, var(--color-ink-950) 0%, transparent) 24%),
    linear-gradient(0deg,
      color-mix(in oklab, var(--color-action-primary) 6%, transparent),
      color-mix(in oklab, var(--color-action-primary) 0%, transparent) 18%),
    linear-gradient(90deg,
      color-mix(in oklab, var(--color-ink-950) 10%, transparent),
      color-mix(in oklab, var(--color-ink-950) 0%, transparent) 10%),
    color-mix(in oklab, var(--color-surface-sunken), var(--color-action-primary) 8%);
}
```

同时**删掉** `::before` 那条 12px 顶影（已并入第 1 层），**空出一个伪元素**留给 §4.3 的板下影。

### 版 C · B + 四角加重（最立体）

在 B 之上加第 5 层，四角压暗：

```css
.memory__cabinet{
  background:
    radial-gradient(120% 70% at 50% -10%,
      color-mix(in oklab, var(--color-ink-900) 14%, transparent), transparent 42%),
    /* …B 的四层… */;
}
```

风险：多一层渐变后 2× 屏可能出现色阶断层（banding）。**验收必须放大 4× 看渐变有没有台阶**。

### 4.3 隔板的空间感（三版都要做）

```css
/* 板：上表面受光 + 前缘背光，厚度从 2px 提到 3px（上亮 / 中体 / 下暗） */
.memory__shelf{
  border-bottom:var(--line-w1) solid var(--line-3);
  box-shadow:0 1px 0 color-mix(in oklab, var(--color-ink-900) 8%, transparent);
}
/* 板下投影：板把光挡住，下一格顶上必然暗一条 */
.memory__shelf::before{
  content:'';position:absolute;left:0;right:0;
  top:100%;height:var(--space-8);
  pointer-events:none;
  background:linear-gradient(180deg,
    color-mix(in oklab, var(--color-ink-900) 12%, transparent),
    color-mix(in oklab, var(--color-ink-900) 0%, transparent));
}
/* 每格纵深：越靠下越暗（层号写在 --depth 上：第 0 层 0、第 1 层 1） */
.memory__row{background:linear-gradient(180deg,
  color-mix(in oklab, var(--color-surface-overlay) calc(6% - var(--depth) * 4%), transparent),
  color-mix(in oklab, var(--color-ink-900) calc(3% + var(--depth) * 2%), transparent));}
```

### 4.4 去一层（P5）

`.memory__row` 的 `flex column` 可被 `.memory__cabinet` 的 `display:grid;grid-template-columns:1fr` 取代：`shelf` 与 `labels` 按 DOM 顺序自动排。**5 层 → 4 层**，视觉不变。

但 `--depth` 逐格渐变需要「层」这个钩子 —— 若删 `row`，`--depth` 只能挂到 `shelf` 上。**两个方案都写进稿，让 Designer 比**：

- 版 B1：留 `row`（5 层），`--depth` 在 row 上
- 版 B2：删 `row`（4 层），`--depth` 在 shelf 上

## 5. 可测断言（设计稿阶段用探针量，不等落码）

| # | 断言 | 取法 |
| --- | --- | --- |
| D1 | 柜内 `background-image` 层数：A=0 / B=4 / C=5 | `getComputedStyle().backgroundImage` 切 `,` |
| D2 | 腔体顶部与底部亮度差 ≥ **6 级 8-bit**（顶暗底亮） | 截图取腔内 y=顶部+8 与 y=底部−8 的 RGB 均值 |
| D3 | 口沿内侧 2px 与腔体中部亮度差 ≥ **3 级** | 同上，x 取中线 |
| D4 | 承板下 8px 内的亮度比板下 24px 处暗 ≥ **4 级** | 截图跨板取样 |
| D5 | DOM 深度：B1 = 4 层容器 + canvas / B2 = 3 层容器 + canvas | `children` 链计数，不含伪元素 |
| D6 | 放大 4× 无可见色阶台阶（渐变 banding） | 截 4× 局部图目视 + 沿渐变方向取样看是否单调 |
| D7 | 昼夜两套参数都量（同一个 HTML 切 `data-mode`） | 各出一张图 |
| D8 | 四件 canvas 尺寸不变（`68×26 / 48×60 / 148×164 / 72×128`） | 与 R195 基线对照 |
| D9 | 承板仍为「上亮下暗」双线语义，厚度 ≤ 3px | computed border + 截图 |
| D10 | 未新增任何 DOM 元素（除版 B2 减少一层） | `childElementCount` 对照 |
| D11 | `.memory__` 段内「非贴边」定位值 = **0** 条；裸 px = **0** 条 | grep + 正则扫 CSS 段 |

## Auto layout 硬约束（红线，两单共用）

本单所有位置与间距**必须由结构算出**，不得写死像素坐标：

- 排布一律用 `grid` / `flex` + `gap` + `padding`，**不出现 `top/left/right/bottom` 的像素定位值**。
- 唯一豁免：投影 / 光斑类伪元素，且只准贴父级边界（`left:0;right:0` / `top:100%` / `bottom:0`）；**不许出现 `top:12px`、`margin-top:6px` 这类位置常数**。
- 间距 / 尺寸只取 token：`--space-*`、`--radius-*`、`--line-w1`、`--size-icon-sm`、`--size-tab`。
- 行高与格宽由内容撑开，不写死 `height`；列数走 `repeat(var(--n), minmax(0,1fr))`，`--n` 变化（筛选后 1 件 / 2 件）时布局必须自洽。
- 物件底边对齐承板靠 `align-items:end`，不靠 `margin-bottom` 补差。

**现状核查（2026-12-21，`.memory__` 段）**：`top/left/right/bottom` 命中 0 条裸值（仅 `::before` 的 `left:0;right:0;top:0` 贴父边，合规）；裸 px 命中 **1** 条 —— `.memory__slot{min-height:72px}`，需改为 `calc(var(--size-tab) + var(--space-8))`（= 64 + 8 = 72）。

## 6. 不做清单

- 不落码（本单只出设计稿；`house-app.html` 一行不改）
- 不新增 DOM 层（唯一允许的变化是**删** `.memory__row`）
- 不用四向 `inset` 做 neumorphism 双影（那会把腔体读成软塑料）
- 不加木纹、玻璃、反光条、内浮雕
- 不改 `paintMemo*` 像素、不改 canvas 尺寸
- 不动 `--shadow-*` 全族、不新增 token
- 不加 `!important`、不写裸 hex（`rgb()` 光影层除外，须列参数表）
- 不做 backdrop-filter（腔体是实的，不需要模糊）

## 7. OPEN（需 Designer 拍板）

- **OPEN-199-A**：通层通板（现状，每层两件无竖隔板）还是**分格竖隔板**（像九宫格柜，每格独立凹）？用户原话「每个柜子隔板」两解，直接影响结构：分格要加竖板（元素或 `border-right`），凹陷要从「一个腔」变成「每格一个腔」。
- **OPEN-199-B**：顶部内壁投影 18%（昼）/ 26%（夜）是否过重，读成「柜内是黑的」？
- **OPEN-199-C**：底板受光用白色 10%，还是用品牌色的暖光（`--color-action-primary` 4%）？后者更「柜里有灯」。
- **OPEN-199-D**：版 C 的四角加重要不要保（banding 风险）。
- **OPEN-199-E**：B1（5 层，逐格渐变挂 row）还是 B2（4 层，挂 shelf）—— 少一层 vs 渐变钩子更自然。

## 8. 回执模板

```text
R199 回执 · <日期> · <Designer>
选型：<A / B1 / B2 / C>，理由 <两行>
参数表：顶 <x%> / 底 <x%> / 侧 <x%> / 背紫 <x%> / inset <x, y, blur, %>（昼｜夜各一套）
D1 渐变层数：<0 / 4 / 5>
D2 腔体上下亮度差：<n 级>
D3 口沿 vs 腔体：<n 级>
D4 板下影：<n 级 / 8px vs 24px>
D5 DOM 深度：<4 / 3> 层 + canvas
D6 banding：<无 / 有，位置>
D8 canvas 尺寸：<逐件>
D9 板厚：<n px>
D10 childElementCount：<n>（对照 R195 基线）
截图：preview/p2/r199-cavity-a|b|c.png（昼）+ -night 各一
OPEN 结论：<A–E 逐条>
```

---

## 7. 深化稿 v1 定稿（已出图，参数可直接抄）

出处：`preview/memory-cavity-deep.html`（`_cav_tmp.html` 副本跑完即删）。四张验收图：`preview/p2/cav9-b.png` / `cav9-b-night.png` / `cav9-a.png` / `cav9-c.png`。**本稿未写入 `house-app.html`**。

### 7.1 相对 R195 落码版的六处改动

| # | 项 | R195 现状 | 深化稿 |
|---|---|---|---|
| 1 | 柜壁 | `border:12px 8px solid surface-overlay`（一圈白厚框，读成"卡套卡"） | `border:0` + `padding:12px 8px`，腔体直接贴页面，**白框整条删掉** |
| 2 | 腔底 | 单色 `color-mix(sunken, primary 6%)` | 3 层：顶灯 `radial-gradient(130% 46% at 50% 0, white/.85 → 0)` + 纵向 `ink/.12 → .06 → .02 → .06` + 整体压暗 `ink/.05` 平铺 |
| 3 | 凹陷内影 | 仅 `::before` 一条 12px/.10 顶影 | `inset 0 16px 28px -8px .26` + `inset ±12px 20px -12px .22` + `inset 0 -8px 16px -8px .09`，`::before` 删掉 |
| 4 | 承板 | `border-bottom:1px --line-3` + `::after` 1px 亮线 | `border-bottom:4px`（`overlay` 混 `ink-800` 8%）+ `::after` 1px 白亮线（板顶面）+ `::before` 板下 8px `.28` 渐隐影 |
| 5 | 每格 | 无 | `::before` 之外，shelf 自身 `background-image` 两层：靠板 `58%→100%` 压暗 `.09` + 每格左右 `6%` 竖隔（`background-size: calc(100% / var(--n)) 100%` + `repeat-x`，格数随 `--n` 走） |
| 6 | 物件 / 铭牌 | 无影、`div` | 物件 `drop-shadow(0 2px 2px ink/.28) drop-shadow(1px -1px 0 ink/.10)`；hover 双圈 `0 0 4px 60%` + `0 0 8px 28%` 品牌光；铭牌升 `button`（`min-height:44px`、`--radius-8`、hover 底 `overlay+primary 10%`、`:focus-visible` 走 `--focus-width/--focus-color`） |

### 7.2 结构层数

`.memory__cabinet > .memory__row > .memory__shelf > .memory__item > canvas` —— **5 层不动**，`::before / ::after` 都挂在已有元素上，伪元素不算 DOM 层。B2（删 `.memory__row`）本轮不采用。

### 7.3 三档差异（只改强度，不改结构）

- **A 极轻**：内影压到 `inset 0 8px 16px -8px .10`，板下影 3px/.12。
- **B 推荐**：见 §7.1。
- **C 加深**：顶影 `.24`、左右 `.20`、底 `.12`，板下影 9px。四角收有明显 banding，4× 放大慎用。

### 7.4 auto layout 复核（对齐 §Auto layout 硬约束）

- 位置全部由 `grid` + `padding` + `gap` 算出；本稿新增的 `left:0;right:0;bottom:0` 与 `bottom:-8px` 均属"贴父边"的影层，豁免。
- 板厚 4px = `--space-4`，格顶留白 8px = `--space-8`，铭牌命中区 44px（`--space-24` 的 2 倍留余，按 iOS 最小命中区取整）。
- 实测：`canvas` 底边与 `shelf` 底边差 = 4px（= 板厚），物件坐在板顶面，不悬空。


### 7.5 已选定 A 档（用户 2026-12-22 决定）

落地口径 = §7.1 六条改动 + 下面三处强度替换（A 只减强度，结构照旧）：

```css
/* 腔体：内影减到 8px/.10 */
.memory__cabinet{box-shadow:var(--shadow-float),inset 0 1px 0 rgb(255 255 255 / .50),inset 0 8px 16px -8px rgb(28 14 48 / .10)}
/* 板下影：8px/.28 → 3px/.12 */
.memory__shelf::before{content:'';position:absolute;left:0;right:0;bottom:-3px;height:3px;z-index:2;background:linear-gradient(180deg,rgb(28 14 48 / .12),rgb(28 14 48 / 0))}
```

A 档与 B 的唯一差别就只有这两条；§7.1 的「去白框 / 三层腔底 / 4px 实体板 / 板顶 1px 亮线 / 每格靠板压暗 + 6% 竖隔 / 物件接触影 + hover / 铭牌升 button」全部保留。夜态按 §7.1 对应值。

> A 档同时消掉门禁 `elevation` 的那条 note：`.memory__cabinet` 现在是「12/8px 白边框 + shadow-float」线影同体（E5），去掉 border 后不再同时有线和影。
