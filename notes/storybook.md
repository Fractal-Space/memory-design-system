> **2026-11-28 20:30 现行口径（优先于下方旧内容）**
>
> 1. 开工先跑 `node tools/status.mjs`；看到红灯先查当天 `daily/` 有没有人声明 in-flight，别当自己的 bug。
> 2. 本单目标已过期：`storybook.html` 与 `objects.js` 已冻结在 `archive/v1/`，现行只改 **`storybook-ui.html`**；样式值只引 `tokens-ui.css` / `components-ui.css`。
> 3. 只改自己名下文件，同一文件不双写；开工/收工都写当天 `daily/`。
> 4. 交前 `node tools/preflight.mjs` 必须 PASS，再 `node tools/changelog.mjs "改了什么"`。
>
> 规范入口：根 `README.md`「按任务找文件」→ `DESIGN-UI.md` → `TYPE-RULES.md`。

# 施工单 · Storybook · R13

更新：2026-11-26 02:40 ｜ 目标文件：`storybook.html`（A 段）、`objects.js`（B 段）

先读 `DESIGN.md` 的 §CARDART（含 R13 新增的「每层怎么下笔」）、§PIXEL、§OBJECT、§TIER，以及 §LOG 的 R13。引用只认 §ID。

**纪律**：四轮按顺序做，一轮一交付，不合并。每轮结束提供 1× 与 4× 截图各一张。读不到的停下来报缺口，不要自己发明数值。

**这次不是"加细节"，是重画。** 卡片档是独立画幅，不是把 16×12 的场景档放大。现有 `catCardArt` 的形是程序生成的（模板 + 三角函数），所以无论加多少细节都不会好看——先换掉生成方式，再谈细节。

## 进度

这份没有自动脚本（hero 与结构要量尺寸、看构图），靠勾选。每交付一轮，在第三列写证据文件名，并把「当前」一行的数字更新。

| 段 | 状态 | 证据 |
| --- | --- | --- |
| A1 hero 居中环绕 | ✅ 21:44 静态 / 21:53 收尾 / 22:30 改票 | `preview/hero-a1c-1x.png` |
| A1b 局部件与浮动 | ✅ 21:53 | `preview/hero-a1b-1x.png`、`hero-a1b-4x.png` |
| A2 结构 6→5 章 | ✅ 22:20 | `preview/r13-nav.png` |
| A3 导航（可选） | ⬜ | |
| A4 按钮三档与切角 | ✅ 23:20（18 格矩阵） | `preview/s5-btn-1x.png`、`s5-btn-4x.png` |
| B0 PAL 换键 | ⬜ | 色板截图 |
| B1 剪影 | ⬜ | 单色 1× |
| B2 形体 | ⬜ | 2× |
| B3 结构 | ⬜ | 4× |
| B4 表面与手法 | ⬜ | 1× + 灰度 |

当前：A1 静态已验收（见下），**A1b 是唯一在跑的**；A2 / A4 都动 `storybook.html`，必须串行，不许并行。

**验收有了脚本**：`node tools/check-hero.mjs`（`--w` / `--h` 换视口，`VERBOSE=1` 看中间量）。它把票面判据逐条跑：文案中轴差 ≤ 8、八件显示宽、到中心矩形 ≥ 48、出画件 ≥ 2、`hero-foot` = 5 Chapters、局部件裁切窗不许过中轴竖框、±3px 浮动关键帧在不在、导航章数与 `<section>` 数是否对得上。交付前自己先跑到 0 error，再发截图——截图说明构图，脚本说明数值。

> 22:20 现状（脚本输出）：**0 error / 0 warn**。A2 已落地：5 章 01 Foundations 5 / 02 Atoms 7 / 03 Objects 6 / 04 Scenes 2 / 05 Components 5；`Molecules` 撤章，`Empty state` 归 Components；`Objects` 独立成章（Item card / Cat / Lamp / Window / Frame / Character 六节，窗/相框/角色从 `scene-pieces` 拆出来各占一节）；`System chrome` 降为 Components 下的一节，status / home 收成两小块；每章 `h2` 下补一行禁止条款；导航无死链、无漏节；`check.mjs` 仍 0 error / 0 warn。

> **22:30 用户拍板：按新排版定稿**（`palette left:48px`、`character left:calc(100% - 104px)`、`detail` canvas 102 × 102、`detail bottom:64px`）。规范线那次回滚（`left:-24px` / `100% - 32px` / 136 那版）作废，不要再改回 `left:-24px` / `100% - 32px` / 136。判据同步改票：八件宽 `32 / 200 / 48 / 160 / 222 / 48 / 32 / 102`，出画件要求由「≥2」改为「0」，`detail` 的语义由 4× 改为 **3×**（34 格 × 3 = 102）。改完 `check-hero` 0 error / 0 warn，证据 `preview/hero-a1c-1x.png`、`hero-a1b-3x.png`。
> 22:34 复查（规范线接手 hero 后，`check-hero` 回到 **2 error**）：`detail` 的 canvas 被改成 102 × 102（`:97`，票面要 136），出画件 **0**（`palette` 挪到 `left:48px`、`character` 挪到 `left:calc(100% - 104px)`，两件都不再被边界裁）。`detail bottom:64px` 与 56.5px 间距这一条已对齐。修法二选一：回滚这两处，或先改票面的「八件宽 / 两件出画」再重测。A1b 已落地——局部件裁切改 `x 2–36 / y 50–84`（避开中轴竖框，读成左窗格的灯火与窗台）、`detail` 下移到 `top:calc(50% + 222px)`（到中心矩形 72）、浮动 8 件全挂 `heroFloat`（周期 1s / 2.4s 交替，相位 0 / 0.3 / 0.6 / 0.9，只动 canvas、脚下暗块不动，`prefers-reduced-motion` 关掉）。
> 过项数值：中轴差 0；八件宽全对；间距 70 / 72 / 48 / 304 / 48 / 416.2 / 48 / 72；出画 2 件；`hero-foot` = 5 Chapters。
> 剩的 3 error：导航 6 章、仍出现 `Molecules`、导航 `em` 合计 23 而 `<section>` 31 个——都在 A2 里，串行做完这一轮就清零。

**A1 静态验收（PM 02:44，1440 × 900）**

- 文案中轴 = hero 中轴 = 720，差 0 ✓
- 八件显示宽 32 / 200 / 48 / 160 / 222 / 48 / 32 / 136 ✓
- 四带都有件、重心偏右下（窗 3× 在右下、左带最轻）✓
- 到中心矩形（x 440–1000、y 220–600）最近距离：相框 48、窗 48、猫 48、局部 48、原子 72、灯 70 ✓
- 两件出画：色板左裁、角色右裁一半 ✓
- 1440 × 900 内 hero 满屏，下方不露下一节 ✓
- `hero-foot` = 20 Colors / 10 Roles / 7 Atoms / 5 Chapters ✓
- 不通过的一项：下带 4× 局部裁的是窗右上（x 40–74 / y 8–42），含竖框与窗框边，读起来是「第二扇窗」；且与 3× 窗只隔 6px、同一列，被当成一组叠窗。

---

## A 段 · 站点（先做）

hero 与结构是门面，先立起来；B 段的猫画完之后直接落进新的 Objects 章。

---

## A1 · hero 改居中环绕（大改）

**现在是两列 grid**：左文案 + 右 328 截图。**改成 centred**：hero 占一屏（`100svh - header`），文案居中落在页面中轴上，八件物件环绕在文案四周的环带上。

依据 taste-skill `layout-v4.md`：`centred` 是「文案居中」的唯一例外，而且**只许压页面中轴**；同时「文字压在图的复杂部分」是明确 fail——所以物件只能在文字外侧，不许钻到字底下。

**中心区（不变量）：**

| 元素 | 规格 |
| --- | --- |
| eyebrow | `Room 01 / Night`，14px，距 h1 16px |
| h1 | 三行以内，居中，随屏 48–72 |
| deck | 一行，居中，宽 ≤ 560 |
| 按钮 | 两个，横排居中，间距 12 |
| 中心矩形 | 宽 560、高 380，水平居中，垂直中心上移 40 |

**八件环绕，分四带：**

| 带 | 元素 | 倍率 | 显示 |
| --- | --- | --- | --- |
| 上 | 灯（lit）、七原子 | 2× / 1× | 32×26、200×24 |
| 左 | 相框、色板条（20 色） | 2× / 1× | 48×60、160×8 |
| 右 | 窗、角色 | 3× / 2× | 222×252、48×76 |
| 下 | 猫、窗的 3× 局部 | 2× / 3× | 32×24、102×102 |

**五条环绕规则：**

1. **四带都有件，但重心偏右下**：3× 的窗是最重的，落在右带偏下；左带最轻。
2. **间距 48**：任何物件到中心矩形的最近距离 ≥ 48px。字幕不压物件，物件也不碰字。
3. **不对称**：四带的件数与倍率都不同（上 2×+1×、左 2×+1×、右 3×+2×、下 2×+3×），不许左右镜像。
4. **两件出画**：角色右裁一半，色板条左裁一段，环带才有「延续到画外」的意思。
5. **重叠 ≤ 25%**，只许前景压中景；1× 不许压 3×。

**悬浮（三条，不许加别的）：**

1. 每件脚下 2px 实心暗块，`rgba(0,0,0,.35)`，宽 = 元素宽 − 8、居中。不做模糊阴影。
2. 每件 2 帧上下 ±3px，位移取整，周期 0.5s 与 1.2s 交替，相位 0 / 0.3 / 0.6 / 0.9 错开。
3. 禁 `filter: blur`、禁 `transform: scale` 过渡、禁 spring，只用 `translateY`。

**结构改动：**

- 删掉 `.hero-body` 的两列 grid
- `.hero` 改 `min-height: calc(100svh - var(--nav))` + `position: relative`
- 中心区 `position: relative; z-index: 3; width: 560; margin: 0 auto`，垂直中心上移 40
- 八件各一个独立 canvas，`position: absolute`，宽高写死整数倍，`image-rendering: pixelated`
- `.hero-foot` 保留，贴 hero 底边，五个数字

**移动端（< 1020）：** 环绕作废，改「文案在上、物件两行横排」；每件仍整数倍，不许为排满而缩放。

**验收：**

- 文案块中轴与 hero 中轴差 ≤ 8px
- 四带每带都有物件，且重心明显偏右下
- 任一物件到中心矩形 ≥ 48px
- 八件宽是整数倍：32 / 200 / 48 / 160 / 222 / 48 / 32 / 102（局部件 = 34 格 × 3）
- 八件都完整落在画面内，**0 件出画**（22:30 改票：原「两件出画」作废，改为全部收进画面）
- 1440 × 900 下 hero 内看不到下一节的任何内容
- `hero-foot` 显示 `5 Chapters`

**先做静态。** 八件摆定、环绕关系过验收，再加浮动。构图错了，动效只会放大错误。

---

## A1b · 局部件与浮动（A1 收尾，先做这一轮）

A1 静态只差一处构图，不是重画。**只改三样，别顺手改别的。**

> 现状核对（21:40）：`detail` 已被挪到 `left:calc(50% + 182px)`（`storybook.html:70`），只是更贴窗，不算修好；裁切窗仍是 `(y+8)*74+(x+40)`（`:1302`），画面里月亮 + 右竖框 + 框边，还是「第二扇窗」。`@keyframes` 仍是 0 个。三样都还没动。

1. **换裁切窗**：`hero-detail` 现在是 `src[(y+8)*74+(x+40)]`，切到窗的右上——竖框 + 窗框边都在里头，读成第二扇窗。改成切**左窗格的城市灯火与窗台**：`src[(y+50)*74+(x+2)]`（即 34 × 34 取 x 2–36 / y 50–84）。中轴竖框大约在 x 37，取到 36 正好避开；画面里只该有横框、几粒灯和窗台边。
2. **拉开竖向间隔**：`[data-piece="detail"]` 的 `top` 从 `calc(50% + 198px)` 改到 `calc(50% + 230px)` 左右，与 3× 窗之间留 ≥ 24px，别贴成一列；改完仍要满足「到中心矩形 ≥ 48」。
3. **补浮动**（A1 原文三条，此前只做了静态）：
   - 每件 `translateY` 两帧 ±3px，整数位移
   - 周期 0.5s 与 1.2s 交替，相位 0 / 0.3 / 0.6 / 0.9 错开
   - 只用 `translateY`，禁 `filter: blur`、禁 `transform: scale` 过渡、禁 spring

交付：`preview/hero-a1b-1x.png`（1440 × 900）与 `preview/hero-a1b-3x.png`（局部件 3× 近邻）。浮动用两帧截图证明位移，其余不动。

做完这一轮，立刻接 A2，不要停在 A1b 等人回话。

---

## A2 · 站点结构：6 章改 5 章

**现状四处问题**：

1. `Molecules` 章只有 1 节（Empty state），而规范侧分子层还没开始，空章是在骗人
2. `Components` 里混进了 `item card` / `room objects` / `scene pieces` 三类物件事，层级错位
3. `System chrome` 只有 2 节（status / home），单独立章太薄
4. `Scenes` 排最后，但它是这个产品的主体

**目标 5 章**：

| 序 | 章 | 节 |
| --- | --- | --- |
| 01 | Foundations | Palette / Roles / Alpha / Space / Type |
| 02 | Atoms | Icon / Label / Button / Input / Selection / Slider / Container |
| 03 | **Objects** | Item card / Cat / Lamp / Window / Frame / Character |
| 04 | **Scenes** | Stacked / Other scenes |
| 05 | **Components** | Tab bar / Hint / Popup / Empty state / Chrome |

规则：

- `scene-pieces` 里的三件（窗、相框、角色）拆成 Objects 章下三节，各有自己的 id，不再挤在一张卡里
- Empty state 从 Molecules 挪进 Components，放在末位
- Chrome 合并成 Components 里的一节，内部 status / home 两小节保留
- 每章 `h2` 下面加一行「本章不允许做什么」，一句话，写在 lead 的位置
- 章节编号 `01`–`05` 与导航 `em` 里的数字必须等于实际子节数，改完用脚本断言，不许手数
- 没有内容的章不进导航，也不留空壳

验收：

- 导航 5 章，子节总数与 `<section>` 一一对应，无死链
- 页面上不再出现 `6 Chapters`、`Molecules` 字样
- 每个 `h2` 下有一行禁止条款

---

## A3 · 导航（可选，做不动就跳过）

27 个子节全部折叠在章标题里，找东西只能靠记。若有余力：顶部加一条 sticky 的章级条（5 个），左侧导航只展开当前章的子节。改动大时可以只做「当前章默认 `is-open`」，其余不动。

---

## A4 · 按钮三档与切角（§ATOM · Button）

**排期**：排在 A1 之后。A1 与 A4 都改 `storybook.html`，不能并行；`components.css` 与 house 线共用，动手前先 `stat`。

**现状**：`.btn` 已在 R14 改成「底板 `::before` + 命中区 `::after` + 子层 `position:relative`」，三档 token 与切角 token 也在。缺的是把 `.demo-tool` 图标钮接上同一套，以及展示。

**做四件**：

1. `components.css`：`.demo-tool` 与 `.tools button:not(.btn)` 仍用元素自带 `background` + `box-shadow`，没有切角。改成与 `.btn` 同构——底板挪进 `::before`、加 `clip-path:var(--cut-corner)`、元素上写 `background:none;border:0`、`aria-pressed` 的 Amber 框也挪到 `::before`。
2. `components.css` 按下态：现在是 `.btn:active,.btn.is-pressed{transform:translateY(2px)}` 整块平移。改成面与内容分离——面 `inset:2px 0 0 0`（底边被吃进 2px），内容 `transform:translateY(2px)`。整块平移会让底边跟着走，读起来是浮起来而不是压下去。
3. `storybook.html` 的 `#button` 节：从「一档 × 五态」改成「三档 × 三态」六格——图标钮 sm/md/lg、文字钮 sm/md/lg，每档各跑 idle / down / on。
4. `toolButton()` 加 `opt.size`，映射到 `btn--sm` / `btn--lg`，不写第三套 class；`buttonStates` 按档循环。

**别做**：
- 不加 `border-radius`、不加 45° `clip-path` 斜切、不加半透明遮角。这三样都会在角上留插值灰阶。
- 不改 `--cut-step` / `--cut-button` 的值。4px 深是 R14 定案，要变先提案。
- 不碰房间、家具、卡片、精灵的角。切角只属于界面件。
- 不顺手改底栏按钮。底栏有 Home Indicator，等下一轮统一。

**验收**：
- 1× 截图：三档都看得出角上缺口，且不缺口术语义。
- 8× 最近邻放大：角部只出现三种颜色（底板、Edge、背景），零中间色。基线是 `preview/r13-button-cut-8x.png`。
- sm 档在 32 高的按钮外 8px 处仍点得到（命中区 48）。
- 按下时底边消失、顶部露出 2px 背景，松手回弹。

**四个已知坑**（都踩过一次，会再踩）：

- `::before` 是定位元素，绘制在行内内容之上。子层不加 `position:relative`，78% 的底板就盖住图标和字，文字会从 Cream 变成 `#403D45` 那种半叠色。
- `<button>` 有 UA 默认 `background` 和 `border`。底板挪走后必须在元素上写 `background:none;border:0`，否则透出 `buttonface` 的浅灰。
- `clip-path` 裁掉元素内所有子盒，包括命中区伪元素。所以命中区必须放在不裁的那一层，否则 sm 档回到 32。
- 同一种底板压在墙上和压在地板上是两个结果色。要预混实色就得按底色分两档，别指望一个值通吃。

**证据**：`preview/button-a4-1x.png`、`preview/button-a4-8x.png`。

---

## A5 · hero 出场与 hover（§ANIM 新增两节）

A1 只把静态构图做对了。**R20 已落地 hover 与构图修正**（见 `DESIGN.md` §SCREEN「展示层 hero」），A5 剩下的只有出场：逐格显现。

**基线页**：`preview/r17-hero-reveal.html` 已跑通，十件环绕 + 逐格显现 + hover，参数直接抄，别重新设计。`?t=<ms>` 定格某时刻、`?full=1` 终态、`?hover=p3` 强制某件进 hover。

1. **逐格显现**
   - 最小单位是 **1 逻辑像素**（不是 1 屏幕像素，否则四倍速看不见）
   - 排序键 `z = (h-1-y)*8 + BAY[(x&3)*4 + ((y*2)&3)]`，从底边往上扫、行内 Bayer 抖散
   - 每件 0.5s，相邻错开 0.15s，N 件总 `0.5 + 0.15*(N-1)`
   - 顺序：地面件先 → 墙面件次 → 顶部件最后（不按顺时针绕圈）
2. **hover**（三件套，缺一件就读不出"浮起来"）
   - `translateY(-4px)`，0.15s linear
   - 底影不跟着走：留原位、`opacity` 0.45 → 0.75、宽度不变
   - `filter: brightness(1.12)`
3. **禁**：opacity 淡入、`transform: scale`（像素网格非整数缩放宽定糊）、spring、外发光、hover 推动邻居。

**两条真踩过的坑，别重复**：
- canvas 里逐格调 `getComputedStyle()` 会卡到页面假死——出帧前先取一次色板，循环里只用局部数组。
- 每件一个独立 canvas，`forEach` 里任何一件抛错会**中断后面所有件**（r17 上真实发生：`need` 没 clamp，第一件画满后 `cells[total]` 是 undefined，后面七件一件都没建出来，截图只剩一只猫）。

验收：`preview/r17-hero-reveal-strip.png`（五帧出场）、`preview/r17-hero-hover.png`（hover × 常态 4×）。

---

## B 段 · 卡片档猫（后做）

---

## B0 · 前置（§COLOR）

`PAL` 仍是 `'knNmWwSsAaCcMgBbPpYq'`，而 `tokens.css` 已经把 `--palette-w` 换成了 `--palette-r`。色板第 6 格现在取到空值。

`PAL` 第 6 位 `w` → `r`。验收：色板 20 格都有色值，控制台无 `undefined`。

---

## B1 · 剪影（§CARDART · 每层怎么下笔）

**删掉** `catCardArt()` 现有全部绘制代码（尾巴的 `Math.sin` 循环、身体 `block`、腿 `fill`、耳循环、头 `block`、眼 `block`、口鼻 `block`、所有压力线），只保留背景两行：

```js
fill(0, 0, w, h, 'n');
fill(0, 78, w, 1, 's');  fill(0, 79, w, 11, 'k');
```

**换成**一个只用 `fill` / `set` 逐点画的剪影，整只猫填单一色 `C`，先不管明暗。锚点坐标：

| 部位 | 包围盒 | 关键转折点 |
| --- | --- | --- |
| 头 | x 18–50，y 22–54（32×32） | 下巴 (34,54)、额顶 (34,22) |
| 左耳 | 尖 (22,14) | 外缘 (18,30)，内缘 (28,24) |
| 右耳 | 尖 (44,12) | 外缘 (50,28)，内缘 (39,22) |
| 身体 | x 40–112，y 40–78 | 背最高 (78,40)、臀 (110,52) |
| 前腿 | x 52–66，y 56–78 | 肘 (52,62)、掌 (66,78) |
| 后腿 | x 96–110，y 50–78 | 髋 (96,50)、掌 (110,78) |
| 尾 | 根 (110,64) → 尖 (124,42) | 一次 90° 转向上，宽 8 收到 4 |

进格节奏严格按 §CARDART 的阶距表：半径 3–6 每 1px 进一格、7–12 每 2px、13–22 每 3px、23–40 每 4px。

**四个角度必须做出来**：耳尖 ≤ 55°、肩约 100°、臀约 120°、尾根一次 90°（不许三段渐转）。

**不许用**：`block()` 画头 / 身 / 腿 / 尾 / 耳；`Math.sin` 或任何循环算轮廓；`cut()` 切 4×3（本轮只许 2×2 或不切）。

验收：单色剪影缩到 130px 宽看三秒，能说出「趴着、头朝左、尾巴右上」。说不出就回本轮重画，不要进第 2 轮。

---

## B2 · 形体（§CARDART · 每层怎么下笔）

不要「描边 + 填色」，沿光向切带（光从左上）：

| 带 | 色 | 位置 | 宽 |
| --- | --- | --- | --- |
| 背脊亮带 | `A` | 背线内侧，从 (62,42) 到 (104,50) | 4–5 |
| 主带 | `C` | 头与身体主体 | 最大，45–55% |
| 侧腹暗带 | `c` | 腹底上方，从 (46,66) 到 (104,66) | 8–12 |
| 头部受光 | `A` | 额头左上角，(24,26) 起 | 6–9 |
| 耳内 | `c` | 两耳内侧三角 | 3–4 |

带宽必须不等（6 / 9 / 14 / 5 这种节奏），**禁 8 / 8 / 8**。亮带面积 ≤ 15%，暗带 ≤ 25%。头部与身体的色阶要连成一体，不许头亮身暗像两块拼的。

腿的处理：前腿外侧留 1px `C` 亮边，不许整条 `c` 压在身体 `C` 上（同族 1 阶差在 1× 下读不出来）。

---

## B3 · 结构（§OBJECT · 遮挡）

五处压线，每处 1px `c`，宽度按表：

| 压线 | 位置 | 宽 |
| --- | --- | --- |
| 耳与头 | 耳根下方 1px | 耳宽 −2 |
| 眼窝下缘 | 眼下方 1px | 眼宽 +1 |
| 前腿与胸 | 腿外侧竖贯 20 | 1 |
| 尾与臀 | 尾根压 3 | 3 |
| 爪趾缝 | 每爪 2–3 段，段长 3 | 1 |

眼睛按 §CARDART 尺寸：虹膜 5×5（`a`），瞳 2×2（`K`），高光 1×1（`Y`），两只眼的高光都在左上。删掉现在的 8×7 `block` 眼眶。

鼻 3×2（`a`），鼻梁 1px `c`，胡须 2 条 1px 短线、长短不等。

---

## B4 · 表面与三条手法（§CARDART）

表面只放一处：毛流在背脊 3 段（每段 3–4px 的 1px 短线，方向随背线）与脸颊 2 段。别铺满。

1. **色块切边代替线描**：形体交界靠色阶，`K` 只留瞳孔与内腔，不许给整只猫描一圈黑边。
2. **1 格抖动做毛边**：轮廓每 3–4 格错开 1 格，方向不重复（左 / 右 / 左左）。整齐锯齿判不合格。
3. **对比给脸**：全图明度差最大的三个像素必须落在两只眼与鼻子上，其余区域主动压平。

---

## 出图工具（一次看全部验收）

新建 `preview/card-cat-check.html`：同一份 grid 画五遍，五个视图并排。

1. 1×（130px 宽）
2. 2×（260px 宽，实际卡面尺寸）
3. 4×（520px 宽，看占格）
4. 灰度（`ctx.filter='grayscale(1)'` 或逐像素转灰）
5. 32×32（把 grid 每 4 格采样一次，再看 4× 放大）

用 canvas 重画，不要截图拼图。

---

## 完成标准 · A 段

六条全过才算完：

1. 八件宽度是 222 / 102 / 32 / 32 / 48 / 48 / 160 / 200 的整数倍，八件全部落在画面内，文字安全区干净
2. hero 里不再有 `<img src="preview/`
3. 导航 5 章，子节总数与 `<section>` 一一对应，无死链
4. 页面里不再出现 `6 Chapters`、`Molecules`
5. 每个章 `h2` 下有一行「本章不允许做什么」
6. `node tools/check.mjs` 0 error

---

## 完成标准 · B 段

八条全过才算完，缺一条不算：

1. 1× 三秒识别：物种、姿态、朝向
2. 灰度看明暗仍成立，不靠色相分辨结构
3. 32×32 降采样仍可读
4. ≥ 3 处压线有暗阶
5. 主体 ≥ 3 色阶
6. 特征尺寸至少 3 个不是 8 的倍数
7. 除眼睛、鼻尖、高光外无孤立单点
8. 无等宽色带（banding）

附：`node tools/check.mjs` 输出 0 error；留档 `preview/r13-cat-1x.png` 与 `preview/r13-cat-4x.png`。

做完把这份文件删掉。

---

### 规范线分节 · 字体三件（CJK 单档 12）

> 22:33 用户拍板：**CJK 只走 12 一档**，不做 12 + 24 两档。
> 验收命令：`node tools/check-fonts.mjs`（22:33 基线 **6 error**）。全部过 → 0 error，本单删除。

## 基线（22:52 实测）

- `tokens.css` 只有 2 个 `@font-face`（Silkscreen / DM Sans），无 CJK 档；`--font-pixel = "Silkscreen", monospace`
- `storybook.html:12` 有一份重复的 Silkscreen `@font-face`
- `fonts/FUSION-PIXEL-OFL.txt` 14 字节，内容是 `404: Not Found`
- `document.fonts` 加载列表里没有 Fusion Pixel 12
- CJK 直接文本落在像素字栈的元素 1 个，`font-size > 13px` 的 0 个

## 三件

1. **`tokens.css` 第三条 `@font-face`**：family 名 `"Fusion Pixel 12"`，`src: url("fonts/fusion-pixel-12-sc.woff2") format("woff2")`，`font-weight: 400`，`font-display: swap`，**只一条**。`--font-pixel` 链改成 `"Silkscreen", "Fusion Pixel 12", monospace`——Latin 先吃 Silkscreen，CJK 因为 Silkscreen 无字形自动落到 12 档。
2. **许可**：`fonts/FUSION-PIXEL-OFL.txt` 换成真 OFL 正文（≥ 1KB，含 `SIL OPEN FONT LICENSE` 与作者名 TakWolf / Fusion Pixel）。`woff2` 不动。
3. **`DESIGN.md` §TYPE** 加一条 CJK 档：单档 12px、来源 `fusion-pixel-12-sc`、Latin 与 CJK 的分工、**禁止 ≥ 14px 用像素字**。同时把 `storybook.html:259` 那个 `html[data-lang="zh"]` 标题绕法从「临时手法」升格成这条规则的实现（不是撤掉）。

## 12 一档的直接后果（写清楚，别踩）

- 12px 及以下的中文：像素字，清晰。
- ≥ 14px 的中文：走 `--font-text`，不再有「中文大标题也是像素字」这条路——这是 12 一档的代价，已由用户拍板接受。

## 验收（全部要过）

- `node tools/check-fonts.mjs` → **0 error**
- 静态：`tokens.css` 恰 3 个 `@font-face` 且含 `fonts/fusion-pixel-12-sc.woff2`；`storybook.html` 0 处 Silkscreen `@font-face`；许可 ≥ 1KB 且含 OFL 正文与作者名
- 量：已加载字体列表含 `Fusion Pixel 12`（status `loaded`）
- 量：CJK 落在像素字栈且 `font-size > 13px` 的元素数 = **0**
- `node tools/check.mjs` 仍 0 / 0

回执：脚本输出 + `preview/f-1x.png`（1440 × 900，`zh` 全页）+ `preview/f-nav-4x.png`（导航中文 4× 近邻）。读不到的自报缺口，不许自己改字号阈值。

---

## 派活 · 22:52（用户「Storybook 改好了，先派活」）

上一版结构已验收：5 章 / 26 小节 / 5 条禁止条款、导航无死链无漏节、`check-hero` 0 / 0、`check.mjs` 0 / 0。下面四轮按顺序做，一轮一交付，不合并。

### S1 · 移动端（**22:56 起推迟**：用户先修网页端，移动端等 S0–S3 完成后再说）

现状：整页只有 1020px 两处断点，只调了属性列与个别间距；窄屏没有抽屉、没有汉堡，八件插画按 560 宽的居中区排，375 宽必溢出。

- 侧栏：≤1020 改成抽屉，右上角汉堡按钮，触控区 ≥ 44 × 44；打开时遮罩、Esc 与点遮罩可关；`aria-expanded` 跟着变。
- hero：≤1020 撤掉 `hero-center` 的 560 × 380 固定框，改流式；八件仍全部落在画面内，倍率允许降到 2× / 1×（3× 只在 ≥ 1280 用）。
- 内容区：`main{padding:28px 36px 96px}` 在 ≤700 收到 16 / 12；属性表改单列（已有）。
- 浮动的 `heroFloat` 在 ≤1020 关掉（已有断点，确认还把 hover 的 `translate` 一起关）。

判据（缺一不算过）：

- `node tools/check-hero.mjs --w 375 --h 812`：出画件 0、八件宽 ∈ 各自档位、导航可读
- `node tools/check-hero.mjs --w 768 --h 1024`、`--w 1440 --h 900` 同样 0 error
- 375 / 768 / 1440 三张全页截图，`scrollWidth ≤ clientWidth`（无横向滚动），脚本量 `document.documentElement.scrollWidth`
- 汉堡、抽屉内每个链接触控区 ≥ 44 × 44（脚本量 `getBoundingClientRect`）

### S0 · 目录：入口 + 手风琴 + 零重排（✅ 23:42 验收通过）

> **23:42 验收**：`check-doc` 24 → **0 error**（S0-b 18 / S0 2 / S3 4 全清）；回执 `preview/s0b-hero-1x.png`（首屏 5 Chapters + ↓，hero 满宽 1440）、`preview/s0b-nav-4x.png`（01 展开 + `–`、子节 16/24、02–05 带计数）已看，符合 `NAV-MODEL.md`。S3 四条同时清零。`check` / `check-hero` / `check-fonts` 均 0/0。
>
> 原始基线记录：_（S0-b 18 / S0 2 / S3 4 / S5 1，23:07 实测，对方正在改，数字会动）。本单每条判据都由它执行，**交回来只认它的输出**。
> 设计来源：`NAV-MODEL.md`（product designer，23:02 回复）。**执行者不得自定档位 / 字号 / 圆角 / 色阶；缺档一律报 PM 转设计师**，别自己拍一个数凑过脚本。已采纳：首屏入口**方案 A**、折叠**手风琴单开**、跨首屏**方案 B（零重排）**。改动行号以该文件 P6 表为准。

**A · 首屏入口（方案 A，零新增遮挡）**

- 底部统计行第四格 `5 Chapters` → `<a href="#foundations">5 Chapters <arrow-down 16×16></a>`。
- hover 只做两件：颜色 `cream → amber`、整格抬 **2px**（1 逻辑格）。不许滤镜、不许透明渐变。
- 判据：该格 `rect.height` **32±1**（不改变统计行行高）；hero 内元素数只多这一个箭头；`check-hero` 仍 0 / 0。

**B · 跨首屏零重排（方案 B）**

- `<header class="hero">` 移出 `<main>`，成为 `.shell` 的前序兄弟；`body.hero-mode` 四条覆盖、`updateHeroMode`、两处监听全部删除。
- `.shell` 加 `padding-top:28` + 一条 1px `--color-edge` 过渡带；`nav` 改 `sticky top:0`。
- 判据：`main` 左边界与宽度在任何滚动位置**恒定**——实测应为 `left 240 / width 1228`，变化量 0；`main` 内不得有 hero；`hero-mode` / `updateHeroMode` 字符串 0 处。

**C · 手风琴（单开）**

- 默认展开当前章（初始 01）；**同时只开一章**；点章名：未展开 → 展开并滚到该章首节（`scroll-margin` 24），已展开 → 原地折叠、不滚。
- 开合指示不新增元素：`<em>` 在展开时由数字换成 `–`（Silkscreen 16，`--color-mute`，当前章 amber）。
- 自动跟随不抢：滚到新章自动切；用户手动折叠当前章 → 记 `manual`，本章区间内不再自动展开，进入下一章清掉。
- 判据：点第 2 章 → `aria-expanded=true`、滚动发生、第 1 章 `ul` 不可见、`em` 变 `–`；再点一次 → 折叠且 `scrollY` 不变（±2）；单开时 `nav.scrollHeight ≤ clientHeight+2`（不用内部滚动）。

**D · 目录数值（全为现有 token，不新增档）**

| 项 | 值 | 现状 |
| --- | --- | --- |
| 章名字号 / 行高 | 16 / **32** | 已符合 |
| 子节字号 / 行高 | **16** / **24** | 现 12 / 34 → 要改 |
| 子节 `padding-top` | **0** | 现 5 → 要改 |
| 缩进 | **16** | 现 18 → 要改 |
| 子节文字 x | **50**（22+16+4+8） | 现 42 |
| 章间距 | **0** | 现 `margin-bottom:2px` → 删 |

- 判据：实测 `font-size 16px`、`line-height 24px`、`padding-top 0`、子节 `x=50±1`、章名 `h=32±1`。

**E · 一并收掉的两条**

- 语言按钮常驻宿主：DOM 父节点在首屏与滚出后为同一个（`hero-lang` 不再搬家）。
- 去全局 `scroll-behavior:smooth`；点击锚点用 `scrollTo({top: target.top + scrollY - 24, behavior:'instant'})`。

**回执**：`node tools/check-doc.mjs` 输出 + `preview/s0b-nav-4x.png`（展开态 4×）+ `preview/s0b-hero-1x.png`（首屏全局 1×），外加一句人工说明「手动折叠当前章后在章内滚动不自动展开」。

**不做**：移动端（推迟到 S1）、顶部导航、常驻侧栏、任何淡入淡出。

### O1 · 03 Objects 三档对照（✅ 00:15 收，`--only O1` 0 error，回执 `o1-cat-1x.png` / `o1-window-1x.png`）

> 验收：`node tools/check-doc.mjs --only O1` → 0 error。实拍复核（`preview/o1-check-1x.png`）：cat 三档并排 64×48 / 32×24 / 16×12，caption 都标了倍数与逻辑尺寸，1× 那张带 `1 logical px = 1 screen px`。
> **留两条**：① 五节的 `spec-ref` 文案还写 `4× / 2×`，实际已三档，应改 `4× / 2× / 1×`；② cat 的 4× 形体本身糊（腿与身连成一块），那是第 10 轮物品形体的事，等 D-room 分带。

_原单留档：_现状：`#window-objects` / `#frame-objects` / `#character-objects` 各只有 **1 张画布**（4×）；五节的 caption 都只写 `4× / 2×`，**没有一处真的标 1×**——规格说三档，页面只出一档。

- **卡 1 · 三档并排**：五件（cat / lamp / window / frame / character）每件 `4×`（主体大图）+ `2×`（实际屏幕倍数）+ `1×`（实尺 16×12 / 16×13 / 74×84 / 24×30 / 24×38）三张画布，同一行左对齐，间距沿用 `--space-8`。
- **卡 2 · caption 标倍数**：每张 caption 写「倍数 · 逻辑尺寸」，如 `4× · 74 × 84`；`1×` 那张额外标 `1 logical px = 1 screen px`。五节都要有，缺一节即不算完。
- **禁止**：不写结构分带、不改那 4 处 `measured` 文案、不新增任何尺寸数值——尺寸只从现有 `SCENE_PIECES` / sprite 取，等设计师 §OBJECT 分带给口径再补。
- 回执：`preview/o1-cat-1x.png`、`o1-window-1x.png` 两张（含三档并排整块）。

### R30-3b · 改名收尾：JS 表里的裸字符串（✅ 00:09 归零，`check-doc` R30 0 error）

> 23:59 那一轮把 `var(--color-*)` 全换了，但漏了脚本里写成字符串的 17 行 / 20 处，`check-doc` 已能判（`[R30]` 两条）。

- **行 655–660 的 6 个常量**：`INK / CREAM / AMBER / AMBER_D / MUTE / EDGE` 现在全部 `parseColor(undefined)`，凡是用它们的 canvas 绘制（色板说明、alpha 行、部件示意）都在画空。
- **行 713–722 的 ROLES 表**：10 行语义色名还是旧名，`token()` 查不到 → Semantic 表 10 行**色块透明、hex 空白**（截图 `preview/r30-after-storybook-1x.png` 下半部分就是这景象）。
- **行 810 / 1268 / 1495**：`Default` 态、两处 `ctx.fillStyle` 同样指向旧名。
- 映射照施工单第 2 节；`Amber dark` 顺带改名后，`Unused on this screen` 这句描述保留（它确实还没被用）。

验收：`node tools/check-doc.mjs --only R30` → 0 error（含"语义表 10 行解析失败 0 行"）；再截 `preview/r30-after-storybook-1x.png` 复核 Semantic 表有色块。

### S6 · 正文几何与标签（✅ 23:56 三条归零，回执 `preview/s6-after-1x.png`）

> 验收：`node tools/check-doc.mjs --only S6` → 0 error。实测：`main` 现在 `left 240 / right 1440 / width 1200`，5 章 `em` 右端全部 200，色板 20 格标签恢复 `k/n/N/m/W/r/S/s/A/A/C/c/M/g/B/b/P/p/Y/q` 大小写（改走 mono）。
>
> **S7 已收（00:27）**：`main` 右侧 28px（`main 240–1440`，内容右缘 1412）；`#role-rows` name 列 288px、hex 列 88px，`--color-action-primary-pressed` 不再折行；回执 `preview/s7-semantic-1x.png`。

_原单留档：_

- **卡 1 · 正文右溢出 28px**：`main` 的 rect 是 `left 240 / right 1468 / width 1228`，视口 1440 → 右端越界 28。后果：Semantic 表的 hex 列（`#0E0B1A`）与说明列贴到视口边缘被裁。`main` 当前 `box-sizing:border-box`、`padding:28px 28px 96px 0`。要 `main` 右端 ≤ 1440（留 28 更稳），改 `.shell` 列宽或 main 的 padding，别缩正文宽度。
- **卡 2 · 章名开关指示不齐**：5 章 `<em>` 右端 `200 / 188 / 188 / 188 / 198`，最大差 **12px**（01 的 `–` 在 200、05 的 `5` 在 198、其余 188）。要同一列、右端差 ≤ 1px；建议 `em` 用固定列宽（如 16px 右对齐）。
- **卡 3 · 色板标签丢大小写**：`#palette-grid .swatch b` 用 `--font-pixel`（Silkscreen 只有大写字形），`k/n/N/m/r/S/s/A/a/C/c` 全部显示成大写 → 20 格里 8 对重复（K/N/N、S/S、A/A、C/C），读者分不出暗阶/亮阶。改法：标签改 DM Sans / mono，或改成「族名 + 阶号」两行；不许为了大小写新造字体。

**附带证据（转设计师 D2）**：12px 档在 storybook 里仍被 8 处使用——`code`、`.row em`、`swatch span`、`figcaption`、`.spec-ref`、`.page-legend`、`.tier-label`、`.label-rows .note`（都走 `--type-tab-size`）。所以 D2 不是“没人用的死 token”，要么入册、要么逐个改成 16。

### S3 · 字号与位移（✅ 23:42 随 S0 一起清，`check-doc` 0 error）

_原单留档：_

- `.hero h1`：`clamp(48px,5vw,72px)` 作废，改离散档——≥ 1280 用 64、1020–1279 用 48、< 1020 用 32。理由：§TYPE 像素字只认 8 的倍数，vw 会算出 51.2px 这种半像素，字必糊。
- `.hero .eyebrow`：`14px` → 16（§TYPE 现有档位）。若想用 12，必须先等规范线把 12 档写进 §TYPE（见 D1）。
- hover：删 `filter:brightness(1.12)`，改换**色板内**的亮一阶（`--color-cream` → `--color-amber` 或按 §COLOR 指定），不许滤镜。
- 位移：hover `-4px` 保留，`heroFloat` 的 −3px 改 −2px（1 逻辑格），周期仍只取 0.3 / 0.5 / 1.2。
- 判据：1440 / 768 / 375 三档实测 h1 字号 ∈ {64,48,32}；hover 前后取样色都在色板 20 色内（脚本对 canvas 取样比对 `PAL`）；关键帧位移量全是 2 的倍数；`check.mjs` 0 / 0。

### S4 · 中文补全（等 D1 字体落地后做）

- 字典现有 114 条，补到覆盖全部 `h2 / h3 / lead / 表格表头 / 按钮与状态名`。
- 术语白名单：组件名（Button / Slider / Tab bar）、§ 引用、颜色键名一律保留英文，不翻译。
- `html[data-lang="zh"]` 的字体绕法收成正式规则实现，不再散写。
- 判据：切到中文后，正文中文比例 ≥ 90%（脚本按文本字符统计）、术语白名单命中 0 例被译、`check-fonts` 0 error。

### 前置 / 依赖（规范线那边，编号见下）

- D1 字体三件（`tokens.css` 第三条 `@font-face` + 许可 + §TYPE CJK 档）：`check-fonts` 现 6 error，S4 卡在这。
- D2 12px 档：`tokens.css:102 / :161` 有，§TYPE 正文没列，三方不一致，需明确「入册」还是「删掉」。
- D3 3× 展示档：hero 的 window 222 / detail 102 都是 3×，§TIER 只认 2× 与 1×，需补「展示层」档。
- D4 hero 标题档位：S3 给了 64 / 48 / 32 的默认值，规范线若不认，报缺口，别自己改。


## R32 · 12 转行内码 + h1 行高（00:42 派下 · ✅ 已收口）

施工单在根目录 `R32-type-inline.md`（7 张卡，按文件串行：`tokens.css` → `components.css` → `storybook.html` 三段 → `check-doc` 断言）。
- 只改字号引用与行高，**不碰 §SHOW 版式**（单舞台大改是 R33，另派）。
- 18 处：3 留 12（`code` / `.swatch span` / alpha 值）、14 改 16、1 删（`storybook.html:113` 冗余声明）。
- `tokens.css:183–184` 两条 L3 删；`components.css:163` 的 `font-weight` 改字面 400。
- `storybook.html:45` `line-height:1.04` → `1`；样张表 `Display` 行改「h1 · 64 / 48 / 32」。
- 验收：`check` 0 error、`check-doc` 0 error 且 `[R32]` 全过、三文件 `type-tab` 计数全 0。
- 收口：7 卡全过，每卡后 `check.mjs` 0/0；`check-doc --only R32` 0、全量 `check-doc` 0、`check-hero` 0。
- 实测：三文件 `type-tab` 全 0；storybook `--type-pixel-xs` 恰 3 条且都带 `line-height:16px`；`.hero h1` 64/64、行盒 192（3 行），48/48、32/32；样张表在 824 行。
- 像素：Type 节前后 `pixdiff` IDENTICAL（该节标签原本已 16）；Palette 仅 y229–360 的标签行因 12 档 line-height 变动，色块区 145–218 未动。
- 证据：`preview/r32-type-1x.png`、`r32-h1-1x.png`、`r32-swatch-1x.png`。
- 未做：§SHOW 版式未碰；R32 断言在 `onlyArg` / `shown` 之前（现行脚本无 `const errors`）。

## Chrome 示例移除（00:46 按用户口头）

- 问题不是截图裁切：`Status bar` / `Home Indicator` 两块仍挂在 05 Components 末尾，导航还有 `Chrome` 入口。
- 已从 `storybook.html` 删除：`section#chrome`、`div#status`、`div#home`、对应 `statusHost` / `homeHost` 渲染代码；导航 05 Components 5 → 4。
- 保留 `--color-chrome-*`、`--size-status*`、`--size-home-*` 与 Semantic / Space 表：房间本体仍用这些值，只删 Storybook 示例块。
- 证据：`preview/components-no-chrome-1x.png`（Empty state 下直接接页面 legend，无两块）；`check.mjs` 0/0、`check-doc` 0/0。

## R32 收（00:56）

- 18 处引用按施工单落完：3 留 12（`code` / `.swatch span` / alpha 值）、14 改 16、1 删（`:113` 冗余声明）；`tokens.css` 两条 L3 已删；`storybook.html:45` 行高 `1.04`→`1`；样张表 `Display` 行改「h1 · 64 / 48 / 32」。
- 补一处施工单漏项：语言切换的「中」由 12→16 后触发 `check-fonts`「CJK 超过 12px 档」。结论不是改字体族——Silkscreen 无 CJK 字形，汉字本就落 Fusion Pixel 12，**12 才是它的网格**。已把 `.lang-toggle .zh` 定为 12 / `line-height:16`，并把这条 CJK 例外写进 `DESIGN.md` §TYPE；`check-doc` 的 `[R32]` 断言按「3 + 1 例外」计数。
- 五个脚本全绿：`check` 0/0、`check-doc` 0/0、`check-fonts` 0/0、`check-hero` 0/0、`check-house` 0/0。

## 双线队列（00:56 派下）

见根目录 `BRIEF-storybook-2lines.md`。执行顺序：**A 线 S-A1 → S-A2 → S-A3 → S-A4**，B 线的 S-B1 在 S-A3 骨架落地后接；S-B2..S-B4 随 S-B1。

## R33 · 真话小修（01:12 派下 · 不等提案）

两张卡，互不相关，改完各跑一次脚本。都不碰 hero 版式与画廊画幅（那两块等 A / B 回执）。

### 卡 R33-1 · hero 的角色画幅 24×38 与 39 不符
- 实测：`storybook.html:297` `<canvas id="hero-character" width="24" height="38">`，而 `sprites.json` 的 character 是 `24×39`（39 行帧，末行是鞋底影）。§OBJECT 也写 39。
- 先判：把 canvas 改成 `height="39"` 出一张 hero 截图，与改前同帧对比（`pixdiff.py`），确认差异只出现在角色底部一行、且是补全而非变形。若 hero 靠 canvas 高度裁行，这就是缺一行；若改完比例变了，说明 hero 有独立的取景逻辑，**改回原样并报给 PM**，别自己硬调。
- 验收：`check` 0 error；截图 `preview/r33-hero-character-1x.png`。

### 卡 R33-2 · S7 留白 + 语义表 name 列折行
- `main` 现在 `padding: 28px 0 96px`（右侧 0），Semantic 表最后一列 hex 贴 1440 右缘。改 `padding-right` 24px（与左侧 nav 212 + 28 的呼吸对称），表宽随容器收，别改列宽。
- 长名折行：`--color-surface-overlay` 一类在 name 列被连字符断成两行。给 name 列 `white-space:nowrap`（列宽取最长的 26 字符 + 8），或把 `word-break` 改 `keep-all` + 允许横向滚动。选前者，画廊与表都不许出现横向滚动条。
- 验收：`check` 0 error、`check-doc` 0 error；截图 `preview/r33-s7-1x.png`（1440×900，含表右缘 24px 留白、name 列单行）。

断点四行照旧。

> 注意：`check-doc` 的 S6 几何断言写死了 `main` 的 `left 240 / right 1440 / width 1200`。加 `padding-right` 只该让内容宽变窄、外边仍到 1440；若 S6 因此报错，说明改的是 margin 不是 padding，改回来报 PM，别去动断言。

## R33-3 · Button 板改单舞台（01:22 派下 · 先做一块）

依据：`DESIGN.md` §SHOW 已换成六区（板头 / 尺寸轨 / 舞台 / 状态轨 / 行为句 / 读数），轨只放「名字 + 码」，句子只在行为句出现一次。**只改 Button 一块**，其余组件原样，先证明一块板能跑。

1. 板头：`Button` + 一句规格（`32 / 48 / 64，4px 切角两步`）。
2. 尺寸轨：`radiogroup` + `radio` / `aria-checked`，三项 `32 / 48 / 64`，默认 48。
3. 舞台：唯一一件，`aria-label` 带 `Button / 48 / pressed` 三要素；底 `surface-sunken`。
4. 状态轨：五项 `default / hover / pressed / focus / disabled`（顺序按用户遇见，不按枚举），每项一行 `名字 + 码`，码 ≤ 8 字符；default 写 `—`。**不许**把差分句子写进轨。
5. 行为句：16px，中文 ≤ 28 字 / 英文 ≤ 56 字符；default 写「无变化」。
6. 读数：`48 · pressed · −2px`，切轨即变。
7. 18 格代码**先不删**，整段移到 `.states` 容器并 `hidden`，等 B 线建好 `preview/states.html` 再由人搬走；这轮不碰画廊画幅。

验收：`check` 0 error、`check-doc` 0 error；截图 `preview/r33-board-button-1x.png`（1440×900）、`r33-board-button-narrow-1x.png`（< 720，轨横排）；用键盘 Tab + 方向键能切尺寸与状态，焦点环可见。

## R34 · Pill tab 收编（11-28 20:50 派下 · 先接管再决定留不留）

**先说清现状，别从零做。** 20:36–20:44 PM 侧已越界把这张卡写进了 `storybook-ui.html`，你要做的是**接管与复核**：确认它是否合规，保留或按本单重写，不允许整文件覆盖（仓里另有 hero 改造在跑）。

已落盘的现状（可作参考，也可推翻，推翻要写理由）：
- 位置：`#components` 的 `.bento` 里**第 1 张**，`<article class="card span-12" id="pill-tab">`，排在 `#tab` 之前；卡数 4→5，`chapter-head` 的 `count` 与导航 `em` 都已改 5。
- 卡内 4 行 `.pill-row`：选中首 / 选中中 / 选中尾（前两项 disabled）/ sm 两选（Night·Day），每行右侧 `.spec-caption`。
- 页内 style 末尾 `.pt` / `.pt__item`（约 400 行处），全部 var 引用，无写死色值字号。

### 规格（这版数值是量过像素的，照做；要改先报 PM）

| 部位 | 值 |
| --- | --- |
| 轨高 | 40（lg）/ 32（sm），`box-sizing:border-box` |
| 内距 | `var(--space-edge)` = 2 |
| item 高 | `calc(100% - 4px)`（32 / 24）；底留 2px 空气，选中底沿才不会和外框连成 4px 粗线 |
| 间距 | `var(--space-1)` = 2 |
| 角 | `clip-path: var(--cut-corner)`（4px 两级台阶）；sm 档 `--cut-button: var(--cut-step)` 退成 2px 一级 |
| 边 | `::before` 上 `box-shadow: inset 0 0 0 var(--space-edge) var(--color-border-subtle)`，**不是** `border` |
| 选中 | `background: var(--color-surface-overlay)` + `box-shadow: inset 0 calc(var(--space-edge) * -1) 0 var(--color-action-primary)`，**不给全描边**（全描边会读成三个独立按钮） |
| 字 | `var(--font-mono)` / `var(--type-micro)` / `letter-spacing:.02em` + `font-synthesis:none` / `-webkit-font-smoothing:none` |

**硬禁**：`border-radius`、`border:… solid`、`var(--font-pixel)`、`opacity` 过渡、写死十六进制色与字号。面必须挂在 `::before`（独立裁切层），按钮盒子不裁，命中区不能被切掉——和 `.btn` 同构。

### 要做的事

1. **复核几何**：40 轨里应有 36 内容高，item 32、上下各 2；量一张 3× 截图确认角是「2→2」两级台阶、边是 2px 实心、字口无灰阶。紫底沿与轨道底边框的间隔应 ≥2px，量法见验收。
2. **收编位置**：`.pt` / `.pt__item` 若归属 `components-ui.css`，迁进去（只加不改别人的规则）；不归属就留页内并在回执里写「待迁」。别为了迁样式重排别人的段。
3. **补行为**：`role="tablist"` + `role="tab"` + `aria-selected` 已有；补 roving tabindex（仅选中项 `tabindex=0`）、`←/→` 循环、`Home`/`End` 跳首尾、`Space` 选中、`:focus-visible` 3px `action-primary` 外环（画在未裁切的盒子上）。
4. **sm 档另行报**：PM 还没定 sm 去留。**先保留**，回执里给一张 sm 和 lg 并排的 1× 图，别自己删。

### 验收

- `node tools/check.mjs` 0 error、`node tools/check-ui.mjs --only=doc` 0 error。
- 截图 `preview/r34-pill-tab-card-1x.png`（1440×900，卡片完整入画）与 `preview/r34-pill-tab-3x.png`（组件 3×）。
- 像素量：紫底沿 y 与轨道底边框 y 之间 ≥2px；item 总高 32±0；轨道 40±0。
- 键盘能 Tab 进轨道、方向键切换、焦点环可见。

### 顺带报给 PM，不要自己改

`check-ui` 的 DEAD 清单把 `hero-piece` / `hero-pieces` 判成死样式，但 `storybook-ui.html:283–327` 现在的 hero 正是这套 canvas 件，`569–570` 还加载 `archive/v1/icons.js` + `objects-legacy.js`。这是**判据与实现冲突**：动判据必须同批改 `DESIGN-UI`，所以本轮只出事实清单（哪几行、哪个键），由 PM 决定是改页面还是改判据。同理 `house-ui.html:97` 的 `:root{--size-tab:48px}` 转 Room 线，别在我们这单里顺手删。

### R34 修订（20:58 · 数值以本条为准，覆盖上表）

上面那张几何表是 20:50 的早期版（轨 40 / 内距 2 / 描边选中），**作废**。定稿改成"实心块 + 三层裁切"，内距取中间值，不再在 0 与 8 之间二选一：

| 部位 | 定稿值 | 说明 |
| --- | --- | --- |
| 轨高 | 48px（6×8） | `box-sizing:border-box` |
| 内距 | `calc(var(--space-1) * 2)` = 4 | 系统只有 2 / 8 两档，4 用 token 运算表达，不写字面量 |
| 项间距 | `calc(var(--space-1) * 2)` = 4 | 同上一行 |
| 块高 | 40px（5×8，`height:100%` 撑满内容盒） | 块与框四周视觉 4（含 2px 边） |
| 块内左右 | `var(--space-icon-pad)` = 12 | 不是 16，块不会被拉太长 |
| 外框角 | 6px 三级台阶 | `.pt::before`，背景 `var(--color-border-subtle)` |
| 内层 | `inset: var(--space-edge)`，4px 两级台阶 | `.pt::after`，背景 `var(--color-chrome-island)` |
| 选中块 | 4px 两级台阶，`var(--color-brand-deep)` 实心 | `.pt__item::before`，**不给描边** |
| 字 | `var(--font-mono)` / `var(--type-micro)` / `letter-spacing:.02em` / `font-synthesis:none` / `-webkit-font-smoothing:none` | |
| 三态色 | 未选中 `var(--color-text-primary)`；禁用 `var(--color-text-disabled)`；focus `var(--focus-width) solid var(--color-action-primary)` | 全部语义键，无 hex |

三层都是裁切色块，**不要在裁切元素上叠 `box-shadow`**（会出现断线）。3× 检视不要用 `transform:scale(3)`（Chrome 会把阶梯边拆成短段）；用 `--force-device-scale-factor=3` 截图。

样张：`preview/pill-tab-v2.html` / `preview/pill-tab-v2.png` / `preview/pill-tab-v2-3x.png`。执行线按这版落进 `storybook-ui.html` 的 `#pill-tab` 卡，`check` 与 `check-ui --only=doc` 均需 0 error。

### R35 · Pill tab 宽高比例（21:06）

问题：旧版块宽跟着标签字数走，同一条里 40(夜) / 62(Atoms) / 104(Foundations) 混排，比例从 1.3:1 到 2.6:1 全不同一种，看起来像几个不同尺寸的按钮拼在一起；块高 40 对 12px 字也偏高，上下各空 14。

定稿分两档，结构完全一样，只换高度：

| 档 | 轨高 | 内距 | 块高 | 块最小宽 | 块比例 | item 左右 | icon | icon/块 | 图标→字 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 紧凑（推荐，进场默认） | 40（5×8） | 4 | 32（4×8） | 96（12×8） | 3:1 | `--space-button-pad-sm` 8 | 12（`calc(--size-icon-sm - --space-1 × 2)`） | 37.5% | `calc(--space-1 × 4)` 8 |
| 标准（空间宽裕时） | 48（6×8） | 4 | 40（5×8） | 104（13×8） | 2.6:1 | `--space-icon-pad` 12 | 16（`--size-icon-sm`） | 40% | 8 |

规则（比数值更重要，回归时按这个判）：

1. **同一组内所有块宽相等**：用 `min-width` 兜底，标签短的补白，不许出现 1.3:1 的小方块和 2.6:1 的长条混在一排。
2. **只有 icon-only 组允许 1:1**：块 40×40（紧凑档 32×32），`padding:0`，其余一律横向块。
3. **icon 是块的 37.5–40%**：40 档配 16、32 档配 12。icon 一旦超过块高一半，块会显得被图标塞住（现状 `.btn` 的 sm 档 icon 16 / 32 = 50% 就是这个问题，本文只记录，不改 components）。
4. **命中区不用块的尺寸**：视觉块 32，但 `::after` 补到 `--size-target` 48，照抄 `.btn::after` 的做法；块本身不放大。
5. 块内字距已从 `.02em` 收到 0 —— 加字距会让 Foundations 这类长标签多出 2px，撞破 104/96 的栅格。

样张：`preview/pill-tab-v3.html` / `.png` / `-3x.png`。执行线落进 `#pill-tab` 卡时按紧凑档（40/32/96/8/12），并把标准档作为 `data-size="md"` 的第二组展示。

### R36 · Pill tab 交执行线（21:20）· 含 icon 违规更正

**先认一个错：** `preview/pill-tab-v4.html` 里 Home / Memory / Me 那三颗 icon 是我用 `<rect>` 手画的 16×16 图形，不是仓库图标。违反 `DESIGN.md` §ICON 三条规则的第二条（"只用 set 里有的图形，不自己画"），也画错了语义（Home 该是沙发，我画成了房子）。**这三颗作废，不许搬进 storybook。**

正确来源只有一处：`icons-ui.js`（自动生成，勿手改，源 pixelarticons MIT），24×24 网格、2px 块、一格对一屏素。`svg` 用 `viewBox="0 0 24 24"` + `<path d="…">`，颜色吃 `currentColor`。底栏三颗按 §ICON 的表：

| tab | 图标名 | 说明 |
| --- | --- | --- |
| home | `sofa-sharp` | 不是 house |
| memory | `images-sharp` | |
| me | `smile-sharp` | |

标签文字一律全小写（`home` / `memory` / `me`，2026-11-28 定），不靠 `text-transform` 压。

**由此产生一条硬冲突，执行线必须按这个结论落，不要自己折中：**

- icon 是 24 网格，只能 24 或 48（整数倍）渲染。缩到 12 会把 2px 块压成 1px，`§ANIM` R10 已经因为 20px（0.83×）判过一次"改 24"。
- 所以 **compact 32 高的块装不下合规 icon**（24 在 32 里占 75%，塞满）。结论：**compact 只做纯文字 tab**，带 icon 的一律用 md 档（轨 48 / 块 40 / 宽 104 / pad 12），icon 24 = 块的 60%。
- icon-only 的 1:1 档同理只存在于 md 档：40×40 块配 24 icon，compact 不出 icon-only。

**要做的四件事（`storybook-ui.html`，我来派、你来改）：**

1. `#pill-tab` 卡改成两组：`text`（compact：轨 40 / 内距 4 / 块 32 / min-w 96 / pad `--space-button-pad-sm` / 字 `--type-micro` `--font-mono` 字距 0）与 `with-icon`（md：轨 48 / 块 40 / min-w 104 / pad `--space-icon-pad` / icon 24）。
2. icon 从 `icons-ui.js` 取 `sofa-sharp` / `images-sharp` / `smile-sharp`，标签小写；不要在卡里手写 rect。
3. 保留既有三层裁切（外框 6px 三级 / 内层 4px 两级 / 选中块 4px 两级）、`--color-brand-deep` 实心选中、命中高补 `--size-target` 48（横不外扩）。
4. 删掉旧 `.pt`（轨 40 / 内距 2 / 块 32 / 底沿选中那版）别留死样式，`UI-02` 就是死样式判据。

**验收：** `node tools/check.mjs` 0 error；`node tools/check-ui.mjs --only=doc` 0 error；卡里搜不到 `rect x=` 手绘图形、搜不到 `--font-pixel`、搜不到 `border-radius`；三颗 icon 的 `path d` 与 `icons-ui.js` 逐字一致。

#### R36 更正（21:24）· icon 可缩放

撤回上一条"compact 装不下合规 icon"的结论 —— 那条是照 `§ANIM` R10 的 24 整数倍推出来的，不适用于 UI 控件。**UI 组件不守 24 网格整数倍**，图标跟着块高缩，尺寸节奏优先。执行线按这条，别按上一条。

- compact（块 32）配 icon 16（50%）：24 网格缩 0.67×，sofa / images / smile 还认得出来。
- md（块 40）配 icon 24（60%）：原尺寸，最清晰。
- **12 不要用**：缩到 0.5× 只剩 6×6 逻辑块，沙发糊成一条横杠，已实测。

尺寸以外的规则不变：图形只能来自 `icons-ui.js`（`sofa-sharp` / `images-sharp` / `smile-sharp`），标签全小写 `home` / `memory` / `me`，不许自绘、不许混别的图标集。

R36 那四件事照做，只把第 1 条的 icon 尺寸改成 compact 16 / md 24。

### R37 · Pill tab 块宽定稿（21:40）

诊断：上一版去掉固定宽后组间跑飞 —— Night/Day 那组 52×32（1.63:1）、Foundations 组 95×32（2.97:1），同屏差 1.8 倍，看着就不是一个组件。固定 96 又让 home 这类短标签两侧各空 20。

定稿取中间：**最小宽 88（11×8）**，长标签自然溢到 95。实测全部横向块落在 2.75–3:1，只有 icon-only 是 1:1。

| 档 | 轨 | 块高 | 块最小宽 | 实测 | 比例 | pad | icon |
| --- | --- | --- | --- | --- | --- | --- | --- |
| compact | 40 | 32 | 88（11×8） | 88 / 95(Foundations) | 2.75–2.97 | 8 | 16 |
| md | 48 | 40 | 112（14×8） | 112 | 2.8 | 12 | 24 |
| icon-only（compact） | 40 | 32 | 32×32 定宽 | 32 | 1:1 | 0 | 16 |
| icon-only（md） | 48 | 40 | 40×40 定宽 | 40 | 1:1 | 0 | 24 |

实现要点：
- `min-width` 给 `.pt__item`，`justify-content:center` 让内容居中，短标签自然补白；**不要再写死 `width:96`**。
- icon-only 组不能用 1fr 列（会把 32 压成 16），用定宽 `width` + `min-width:0`。
- 换行/多语种时块宽会随最长标签涨，轨道跟着变宽，这是预期；不要加 `max-width` 硬截。

R36 四件事照旧，把宽度的数值换成上面这张表（compact 88 / md 112）。

### R38 · icon 与字的比例（21:47）· 这是根问题

上一版 md 档块 40 就配 icon 24，icon 是 12 号字的 **2 倍**，图标成了主体、文字成了注脚 —— 这就是"中等大小里 icon 比文本大那么多"的来源。用户的判断：**图标不许抢戏**。

规则（两档字号都是 `--type-micro` 12，所以图标只跟字号走，不跟块高走）：

| 场景 | icon | 与字的关系 |
| --- | --- | --- |
| 有文字（compact 32 / md 40 都一样） | 16 | 1.33× 字高，观感与字同量级 |
| 无文字 icon-only | 24 | 块高的 55–60%，此时图标是唯一主体，可以大 |

口诀：**有字就 16，没字才 24**。两档块高不同、图标不变。业界的比例是 icon 高 ≈ 1–1.5 倍字号，24/12=2 已经出了这个区间。

宽高汇总（R37 结论不变，md icon 改回 16）：

| 档 | 轨 | 块 | 最小宽 | 比例 | pad | icon |
| --- | --- | --- | --- | --- | --- | --- |
| compact | 40 | 32 | 88 | 2.75–3:1 | 8 | 16 |
| md | 48 | 40 | 112 | 2.8:1 | 12 | 16 |
| icon-only | 40 / 48 | 32 / 40 | 32 / 40 | 1:1 | 0 | 16 / 24 |

样张 `preview/pill-tab-v4.html` 已按这条改完。执行线落 `storybook-ui.html` 时照这张表，别再把 md 的图标放大。

### R40 · Pill tab 落地复核（21:52 · 交 Storybook）

现状：`#pill-tab` 卡已换成 `pillbar` 结构，数值（88 / 112 / pad 8 / 12 / icon 16 / 24 / brand-dark）与 R37、R38 一致，卡数 5/7/5 对得上，门禁 PASS 7/7。**但有 6 处要修**，前 4 条是功能问题。

**1. 外框台阶被压平（`:263`）**
`.pillbar::before,.pillbar::after` 共用 `var(--cut-corner)`（4px 两级），外框与内层、选中块三层同形，看不出"外框比内层钝一档"。外框要单独写 6px 三级，内层与选中块保持 `var(--cut-corner)`：

```
.pillbar::before{inset:0;z-index:0;background:var(--color-border-subtle);
  clip-path:polygon(6px 0,calc(100% - 6px) 0,calc(100% - 6px) 2px,calc(100% - 4px) 2px,calc(100% - 4px) 4px,calc(100% - 2px) 4px,calc(100% - 2px) 6px,100% 6px,100% calc(100% - 6px),calc(100% - 2px) calc(100% - 6px),calc(100% - 2px) calc(100% - 4px),calc(100% - 4px) calc(100% - 4px),calc(100% - 4px) calc(100% - 2px),calc(100% - 6px) calc(100% - 2px),calc(100% - 6px) 100%,6px 100%,6px calc(100% - 2px),4px calc(100% - 2px),4px calc(100% - 4px),2px calc(100% - 4px),2px calc(100% - 6px),0 calc(100% - 6px),0 6px,2px 6px,2px 4px,4px 4px,4px 2px,6px 2px)}
```

改完必须用 DPR3 出图核对四个角台阶闭合（之前 8px 那版就是右侧断口）。**不要改 `--cut-corner` 本身**，它还被别的控件用着。

**2. 命中区是死代码（`:269`）**
`pointer-events:none` 让 48 宽的 `::after` 不接收点击，按钮实际可点高只有 32。去掉它，并按下面第 3 条收窄横向。

**3. 命中区横向会压邻居（`:269`）**
现在 `width:max(100%,48px)` + `translate(-50%,-50%)`，32 宽的 icon-only 块会扩到 48，gap 只有 4，两侧各吃邻居 8px。改成只补竖：

```
.pillbar__item::after{content:"";position:absolute;left:0;top:50%;
  transform:translateY(-50%);width:100%;height:max(100%,var(--size-target))}
```

**4. 轨被做成横向滚动（`:258`）**
`.pillbar{overflow-x:auto}` 让 tab 在窄容器里滚，滚动时两侧台阶还被裁半。去掉 overflow，改 `flex-wrap:wrap`（多组时自然换行），或让块宽随容器收窄。

**5. hover 态缺失**
全文 0 条 `:hover`。R34 定的是字下划线：`text-underline-offset:3px`、`text-decoration-thickness:2px`：

```
.pillbar__item:hover .pillbar__label{text-decoration:underline;text-underline-offset:3px;text-decoration-thickness:2px}
```

**6. disabled 没有示例**
`:271–272` 有规则但卡里没有 disabled 按钮，验收看不见。在 compact text 那组补一条（第一项 `disabled` + `aria-disabled="true"` + 无 `aria-selected`）。

**验收**：`check.mjs` 0/0、`check-ui.mjs --only=doc` 0/0；1× 与 DPR3 各一张截图，四角台阶闭合；鼠标落在相邻块的交界 2px 内，必须命中视觉上的那一块；卡里不出现 `pointer-events:none`、`overflow-x:auto`、`border-radius`、`--font-pixel`、`:root`。

### R41 · 删外轮廓描边（22:05 · 定稿，覆盖 R40 第 1 条）

用户裁决：pill tab 不要外轮廓描边。**R40 第 1 条那张 6px 三级外框 polygon 作废，别再写。**

改法（`#pill-tab` 卡）：
1. 删掉外框层 —— 原来 `.pillbar::before{inset:0;background:var(--color-border-subtle)}` 整条删除。
2. 轨道底上提为唯一衬底 —— `.pillbar::after` 由 `inset:var(--space-edge)` 改 **`inset:0`**，背景由 `var(--color-chrome-island)` 改 **`var(--color-surface-overlay)`**。原来那 2px 缩进是为了露出外框，外框没了就必须贴边。
3. 轨道裁切保留 4px 两级（`var(--cut-corner)`），选中块 4px 两级不变。三层变两层。
4. 命中区按 R40 第 2、3 条继续改（去 `pointer-events:none`、横不外扩）。

**已知数值（决定要不要再调）**：

| 关系 | 夜 | 昼 |
| --- | --- | --- |
| 轨道 / 页底 | 1.27（`#262140` on `#0E0B1A`） | 1.24（`#F2F0F8` on `#DCD8EA`） |
| 选中块 / 轨道 | 1.16（`#2A2278` on `#262140`） | 7.8（昼侧没这个问题） |

夜侧选中块与轨道只差 1.16，靠色相（靛 vs 紫灰）撑住，3× 下可辨但不硬。若要更强，只有两条路：轨道压到 `#0F0E18`（与页底几乎同色，轨道会消失）或选中块提亮一档（需新语义键，属 tokens 变更，等 PM 拍）。**现在先按上表交付，不要自行改 token。**

验收：`check.mjs` 0/0、`check-ui --only=doc` 0/0；DPR3 截图看外沿只剩一层台阶（4px 两级）、四角闭合；卡里不再出现 `--color-border-subtle` 当外框、`--color-chrome-island` 当轨道底。

## R42 · pill tab 收成单一源（22:2x · PM 落地）
1. **组件样式只有一份**：`.pillbar*` 全部迁到 `components-ui.css` 的 L3 段（含 thumb、is-ready 过渡、icon-only、md）。`storybook-ui.html` 内不要再写 `.pillbar` 任何一行，只保留 `<link href="components-ui.css">`。
2. **交互只有一份**：`pill-tab.js`（roving focus + 共享滑块）。storybook 只在 body 末尾 `<script src="pill-tab.js"></script>`，勿再内嵌同名逻辑。
3. **结构必须三层**：`.pillbar` > `.pillbar__scroll` > `.pillbar__thumb`（首个子元素，aria-hidden）+ `.pillbar__item`。缺 thumb 就没有滑动块。
4. **层序（上一版踩过的坑）**：`.pillbar::after`(轨道) z-index 0 / `.pillbar__thumb` 1 / `.pillbar__item` 2。若轨道与 thumb 同为 1，`::after` 绘制在子元素之后会把块盖住，看起来"没有选中"。
5. **选中态**：块 `--color-action-primary`，字 `--color-text-on-action`；实测 夜 块/轨道 3.85、昼 6.7。
6. **轨道底 = `--color-chrome-island`（R41 的 overlay 判断作废）**：轨道坐在卡片的 `--color-surface-default` 上，不是压在页面底 `--color-chrome-surround` 上；overlay vs 卡片 1.27 才看不见，chrome-island vs 卡片 1.13 反而读成一格暗槽。实测 夜 块/槽 4.82、字/块 高对比；不改键、不动 21 键上限。
7. **tokens 变更**：`--color-brand` → `--color-brand-mark`。原因：check-ui 的键名正则不认 `--color-brand`（要求 `键-后缀`），而 check-contrast 卡 21 键，两边口径冲突，只能改名让两边都数满 21。
8. **回归**：`archive/v1/storybook.html` 无 `#room-grid`，check-doc 的 S6 色板断言取空 → preflight FAIL。属归档页缺容器，不在 pill tab 范围。

## R43 · Button 本体对齐控件档（22:4x）
1. **字**：`.btn` 由 `--font-pixel` + `--type-pixel-sm`(12) 改 **`--font-mono` + `--type-ui`(14)**。控件档 §2 就是 14，之前的像素字是 16 时代的遗留。
2. **图标**：新增 `.btn>.glyph{16×16}`（`--size-icon-sm`）。有字就 16，不跟块高走；`--sm` 原本就是 16，`--lg` 也统一 16。
3. **左右内距**：`--space-icon-pad`(12) → **16**（`calc(--space-8 * 2)`）。48 高的按钮配 12 会偏瘦，字几乎贴右沿。
4. 未改：48 / 32 / 64 三档、4px 两级切角、按 2px、focus 3px、底部 2px Edge。
5. **卡内展示仍是"一次一颗 + rail"**（`#button-states`），舞台 480×220 里只有一颗、上下各空约 90。若要改成「SM/MD/LG 三档同排 × 五状态」，需要重写 `renderButton`，等确认再动。

## R44 · Button 三档校正 + 立体（22:5x）
**bug 根因（我 R43 改错的地方）**：`.glyph svg` 是全局 `24px` 硬尺寸，我只把 `.btn>.glyph` 容器缩到 16 —— 容器裁不住 svg，**24 的图形从 16 的格子里溢出去**，SM（32 高）里尤其明显。修：`.btn .glyph svg{width:100%;height:100%}`，尺寸由容器决定。
**三档比例**（icon 跟字走，1:1 到 1.3）：
- SM 32 高 · 字 12（type-micro）· icon 12 · gap 4 · pad 8
- MD 48 高 · 字 14（type-ui）· icon 16 · gap 8 · pad 16
- LG 64 高 · 字 14（DM Mono 上限 14，UI-17 卡死，不能到 16）· icon 18 · gap 10 · pad 20
**立体（像素 bevel，无渐变无模糊）**：
- 面：`color-mix(surface-overlay 88%, surface-default)`，比卡片亮一档，块自己立起来；
- 底/右各 2px 暗边：`color-mix(chrome-island 78%/55%, border-subtle)` 读作厚度；
- 右下 2px 硬投影 `drop-shadow(2px 2px 0 surround 88%)`，读作浮起；
- 按下：面下沉 2px + **投影消失** + 底边加厚 → 物理压入（`.btn.is-pressed` / `:active`）。
- 试过并否掉：顶/左 1px 亮边（3x 下读成描边，不是受光）。

## R45 · 上下留白重算（22:5x）
测量口径：可见面 = 块高 − 2px 底边；内容行盒 = 标签字号 × 1（`line-height:1`）；上下留白 = (可见面 − 行盒)/2，并用 `padding-bottom:2px` 让内容在可见面内居中（否则会偏下 1px）。
- SM 32 → 可见 30 · 字 12 · 留白 9 / 9（+2 底边 = 9/11）
- MD 48 → 可见 46 · 字 **16**（原 14）· icon **18** · 留白 15 / 15
- LG 64 → 可见 62 · 字 **18**（原 14）· icon **20** · 留白 22 / 22
DM Mono 的 14px 上限由 UI-17 管；按钮标签因此挂 `.mono-heading` 豁免类（storybook 所有 `.label` 已加）。hero 的 Open app / Seven atoms 同步变 16，走同一类。
结论：MD 的 15 已经是 48 高 + 16 字下的理论下限；LG 的 22 要再收只能动块高（64→56 得 19）。

## R46 · LG 64 → 56（22:5x）
`--size-button-lg` 64 → **56**（7×8，仍在 8 网格）。可见面 54 − 行盒 18 = 36 → 上下 **18 / 18**。三档内容密度因此拉齐：SM 12/30=40%、MD 16/46=35%、LG 18/54=33%。卡上的 lead 文案与中文映射表同步成 `48 / 32 / 56`。`.demo-tool.btn--lg` 宽度走同一 token，自动跟到 56。

## R47 · 四态区分（23:0x）
**改前的真问题**（不是审美，是信号重叠）：
1. Pressed 只比 Default 少一个 2px 影、内容下移 2px，远看两态几乎一样。
2. Selected 用 2px 紫色内描边 + 紫字，和 Focus 的 3px 紫 outline 混。
3. Disabled 字还是 text-secondary、面照常亮、影还在，看起来可点。
4. Pressed 原实现 `inset:2px 0 2px 0`，面缩后底部露出 2px 背景，读成一条亮线。
**现在每态只用一个主信号**：
- Default：亮面（overlay 88%）+ 底右暗边 + 右下 2px 硬影（浮起）
- Pressed：面压暗到 `chrome-island 30% + default`（夜 ≈ #141020）+ **影归零** + 三边极暗 + 内容下移 2px（压进槽）
- Selected：面 **实心 action-primary**，字与图标翻 `text-on-action`（夜 4.82）；影保留（常驻态）
- Focus：3px `--focus-color` outline + 2px offset（叠加在上面任一态之上）
- Disabled：面 overlay 18%（沉）+ 无影 + 字 `text-disabled`
细节：Pressed 改成 `inset:0`，不再缩面 —— 缩面会露出背景，3x 下读成亮线。

## R48 · 按态动效 + 昼间选中（23:1x）
1. **按压过渡 60ms**：`.btn::before{transition:background-color 60ms linear,box-shadow 60ms linear}`、`.btn>*{transition:transform 60ms linear}`；`prefers-reduced-motion` 关掉。原来是瞬时跳变，标签与面不同步。
2. **昼间 Selected 底改 `--color-brand-deep`**（violet-900）。对照实测：violet-400(#8A80EC) 在昼面 #E7E4F1 上偏淡；brand-deep 配 `text-on-action`(sand-50) 是深底浅字。
3. **昼间补丁（隐性 bug）**：边线原来混的是 `--color-chrome-island`，而该键**只有夜间值**，昼间拿到 #0F0E18 → 昼间底/右直接变黑。夜里正确，昼间是错的。改法：`:root[data-mode='day']` 下底/右改用 `--color-border-subtle` 混 `surface-sunken`，按下态面改 `surface-sunken`。
4. 昼间截图 `preview/button-states-day.png` 为证。

## R49 · Menu 组件（23:2x）
第一版，按按钮同族做：**它读作“按钮自己拉开的抽屉”，不是另一个系统**。
- 尺寸：宽 224（`--space-8`×28）· 条目 40（×5）· 命中 48（`::after` 延伸）· 左右 pad 12 · gap 8 · icon 16 · 字 14 mono · 分组标题 12 mono secondary · 分隔 1px（`--size-hairline`）
- 浮层质感：面 overlay 88% 混 default（同按钮）、4px 两级切角、底/右 2px 暗边、右下 2px 硬投影（`chrome-surround`）→ 与按钮是同一块板
- 状态各给一个主信号：
  - hover 面 `surface-sunken`（**压暗**，不是提亮——菜单面本来就亮，提亮无效）+ 标签下划线 2px
  - checked 面 `action-primary 14%` + 左 2px `action-primary` 竖条（单选/开关都用这一套，不再用紫字，避免和 focus 撞）
  - focus 3px 焦点环，`outline-offset:-3px` 内收，不越出菜单边
  - danger `--color-feedback-danger`（rose-400 夜 / rose-600 昼）
  - disabled `text-disabled`，无 hover
- 交互约定未写：键盘 roving（上下键/Home/End）、Esc 关闭、点击外部关闭——需要时照 `pill-tab.js` 的写法补一支 `menu.js`。
- 产出：`preview/menu.html`（示例页，含两种状态组），截图 `preview/menu-check.png`。

## R50 · Menu 手机版（23:3x）
用户指正：上一版是桌面 dropdown（224 定宽、hover、⌘O 快捷键）。手机形态另做 `.menu--sheet`，桌面版保留不动。
- 位置：贴底升起，左右各 8，底部安全区 24；遮罩 `chrome-island 66%` 叠底
- 尺寸：全宽（`border-box`，之前漏了这行会横溢出 16）· 行 **56**（×7）· 左右 pad 16 · icon **24** · 字 **16**（`--type-ui`+2）· 组标题 14 secondary，高 32 居中
- 结构：组标题 → 若干行 → 8px 间隙 → 独立 `Cancel` 块（同宽、56 高、同板质感）
- 状态：**没有 hover**。`@media (hover:hover)` 把桌面 hover 关在真指针里，触屏不会粘住；按下用 `overlay 58%` 混 default（原来直接用 sunken 会压成黑洞），选中仍 14% action 底 + 左 2px 竖条；danger / disabled 同桌面
- 命中：56 的整行就是目标，`::after` 的 48 探针在 sheet 里关掉
- 产出：`preview/menu-mobile.html`（390×844 画布 + 遮罩 + 底部 sheet）、截图 `preview/menu-mobile.png`

## R51 · Menu 长按（23:4x）
用户澄清 Menu 指**长按菜单**（长按物件、从指尖旁弹出），不是底部 sheet。sheet 保留可用。
- 形态：`.menu--context` · 宽 240（×30）· 行 48（×6）· 左右 pad 14 · icon 20 · 字 16 · 4px 切角 + 底右暗边 + 2px 硬投影（与按钮同板）
- **尖角**：`.ctx-tip` 8×6 三级台阶（polygon 三级），放在 `.ctx` 容器里而不是菜单里——菜单有 `clip-path`，尖角放进去会被裁掉。用 `bottom:-6px` 与面板重叠 1px，缝起来
- 缺少要时补：跟随触点的定位（上方优先、越界翻下）、长按 400ms 触发、抬起取消、点外部关闭
- 三形态并存：`.menu`（桌面 dropdown 224）· `.menu--sheet`（手机底部 56 行）· `.menu--context`（长按 48 行）
- 产出：`preview/menu-context.html`、`preview/menu-context.png`


## 施工单 R1 · Menu 交互层（2026-11-29）

更新：2026-11-29 ｜ 目标：`menu-context.js`（新）+ `storybook-ui.html`（`#menu` 卡）+ `house-ui.html`（接线）
样式已定（`components.css` R49–R51），本单只做**行为**与**入册**，不再动数值。

## 口径（PM 定，无需再确认）
1. 三种形态并存：`.menu` 桌面 dropdown / `.menu--sheet` 手机底部 / `.menu--context` 长按。本单只给 `.menu--context` 写 JS。
2. 一个源：JS 只写 `menu-context.js`，Storybook 与 house 都引用，禁止各写一份。
3. 样式值不回写：需要新数（位移、时长）先提案，不改 `components.css`。

## T1 定位
- 锚点 = 被长按元素的 `getBoundingClientRect()`；菜单水平中心对齐锚点中心。
- 垂直：**上方优先**，菜单底边距锚点顶 6px（尖角高度）；上方放不下（`top < 8`）翻到下方，尖角朝上（`.ctx--up`）。
- 水平钳制：左右各留 8；钳制后尖角仍指向锚点中心（`--tip-x` 自定义属性，超出 `[16, 宽-16]` 时贴边并保持指向）。
- 上下都放不下：钳到较宽的一侧，加 `.ctx--no-tip`（`display:none` 尖角）。
- 跟随滚动/resize：`scroll`（capture）与 `resize` 时重算，不关闭。

## T2 触发
- `pointerdown` 起计时 **400ms**；期间 `pointermove` 超 **12px** 或 `pointerup` 取消。
- 触发后：`navigator.vibrate?.(8)`（可选）、遮罩 `chrome-island 40%` 淡入 80ms、菜单**直接出现**（不加缩放，长按本身已是节奏）。
- 触发元素加 3px `action-primary` 内框（`.is-held`），关闭时移除。
- 右键（`contextmenu`）走同一入口，`preventDefault`，不等待 400ms。

## T3 关闭
- 点遮罩、按 `Esc`、选择任一项、滚动超过 24px → 关闭。
- 关闭后焦点回锚点元素（`focus({preventScroll:true})`）。
- 同时只允许一个菜单；打开新的先关旧的。

## T4 入册（Storybook）
- 新卡 `#menu`，`meta-label: "Molecule · Menu"`，lead 写 `224 / sheet 56 / context 48`。
- 卡内三栏并排：dropdown（静态）、sheet（静态，手机宽度 320 容器）、context（静态 + 一张"按住态"）。
- 交互演示按钮：「长按这里」按住 400ms 弹 context 菜单（真实脚本）。
- `check-ui --only=doc` 不得新增报错；卡内不得出现 `--font-pixel`。

## 验收
1. `node tools/check.mjs` 0 error；`check-ui --only=doc` / `--only=house` 0 error。
2. 三张截图：菜单在锚点上方 / 越界翻下 / 贴边钳制（含尖角指向正确）。
3. house：长按任一物件弹菜单，选「Remove」后菜单收起、焦点回物件。
4. 移动端视口（390×844）与桌面（1440）各过一遍，无横向溢出。

### R52 · Menu 入册（Storybook）
- 新卡 `#menu`（Molecule · Menu，span-6），放在 `#button` 与 `#input` 之间，三列静态：
  - `dropdown · 224`：分组 + ⌘O 提示 + checked（左 2px 竖条）+ danger + disabled
  - `long-press · 240`：4 行 + 尖角 + 下方 48 锚点块（3px `action-primary` 描边）说明尖角指向
  - `sheet · 280`：手机框（`--surface-default` 底 + 2px 边）+ 遮罩 `chrome-island 66%` + 组标题 + 4×56 行 + 独立 `Cancel`
- 尖角从 8×6 调到 **12×9**（`--space-1 * 4.5`），三级台阶 4/4/4 × 3/3/3，`bottom:-9px`；`.ctx--up` 同步
- 代价：`notes/menu.md` 违反"每线一份施工单"，内容已并回本单，原文件删除

## R53 · 重做 Menu 卡（提单给执行者，PM 已否决 R52）

PM 判定 R52 这张卡的呈现不合格，交回执行者重做。**R52 的三列并列结构作废**，不是微调。

### 现状问题（可复现）
1. 三形态塞在一张 `span-6`（内容宽约 620）里：224 + 240 + 280 + 两个 8 gap = 752 > 620 → flex-wrap 把 sheet 换到第二行单独居中，两行高度参差（176 / 232 / 420），顶部不再一条线。
2. `.menu-demo` 用 `align-items:flex-start`，三列底边差 240px，读成三个不相干的物件，不是一组。
3. sheet 卡里的手机框 280×420 是死尺寸：只留一条 40 高假背景行可见，其余被 sheet 压掉，遮罩 `chrome-island 66%` 看不出层次，像残影。
4. context 卡：锚点块 48 与菜单底之间是 `--space-1 * 4.5`（9px）对，但 9px 里塞 9px 尖角 + 0 缝，视觉上锚点像"掉在菜单下面"，不像"菜单由它长出"。锚点缺少被按住的证据（没有 `is-held` 内框）。
5. 自造 `.cap` / `.col` / `.col--sheet` / `.phone__*` 五个 demo class 塞进页面 `<style>`，与 `.kicker` / `.kicker` 语义重复。

### 要求（照做，不许改口径）
- **拆成三张 `span-4` 卡**，按类型各自成篇，标题 `Menu` 后缀区分：
  - `#menu-dropdown`：`meta-label: Molecule · Menu`，`h3: Menu / Dropdown`，lead `224 × 40 rows`
  - `#menu-sheet`：`Molecule · Menu`，`Menu / Sheet`，lead `full width · 56 rows · iOS-like`
  - `#menu-context`：`Molecule · Menu`，`Menu / Long-press`，lead `240 × 48 rows · 12×9 tip`
- 每张卡演示块 `padding: var(--space-icon-pad)` 上下，内容居中；三卡自上而下顺序插在 `#button` 与 `#input` 之间，保持网格行连续。
- **sheet 卡**：手机框 `320 × 480`，顶部 8px 状态条（`--color-surface-sunken` 底 + 三段 24×4 灰点），假背景 **4 条 40 高行 + 1 条 72 高头图块**（`--color-surface-overlay`），遮罩 `chrome-island 66%` 覆盖全部背景，sheet 贴底、左右 8、下留 24（安全区），内容 = 组标题 `Room` + 4 行 56 + `Cancel` 56 独立块。
- **context 卡**：锚点 48 块直接贴着尖角（0 缝），锚点带 `is-held` 3px `action-primary` 内框；菜单 → 12×9 尖角 → 锚点 三段垂直严格串联，总高 = 232 + 9 + 48 = 289，居中。
- **dropdown 卡**：6 行（含 1 分组标题、1 checked、1 danger、1 disabled、1 `⌘ O` hint），高度 6×40 + 2×32 = 304，与上两卡视觉等高即可（不强制同高）。
- **只允许两个新 class**：`.menu-demo`（布局容器）与 `.menu-demo__phone`（手机框）。其余全部复用既有 `.menu*` 与 `.kicker`，**禁止** `.cap` / `.col` / `.phone__*` 这类一次性别名。
- 不改 `components.css` 任何数值（尖角 12×9 已批准，保持）。
- 中文映射：卡内 lead 走 `<p class="lead">`，中文说明走既有中文 rail（`#menu` 卡无需双语行）。

### 验收
1. `node tools/check.mjs` 0 error；`node tools/check-ui.mjs --only=doc` 0 error（`monoBig` 不得因 16px 标签新增报错，label 必带 `mono-heading`）。
2. 1440 与 1024 两档截图：三卡同排或连续成行，无 flex-wrap 掉落、无横向溢出、卡片底边不参差超过 24。
3. 手机框内遮罩必须能看出"下面有内容"（遮罩后背景行仍可辨，不是一片黑）。
4. `node tools/preflight.mjs` 新增 FAIL 为 0（允许既存的 doc S6 与 `hero-room-v2/v3.html` 缺 icons 两项）。
5. 出图 `preview/menu-cards.png`（三卡整组，2x）。

### 交接
- 动手前先 `Read` 本单 R51 / R52 段与 `components.css` 尾部 `.menu` 段，确认三形态 class 名与数值，勿另起一套。
- 只改 `storybook-ui.html`，不动 `house-ui.html`，不动他人文件。
- 完成后在 `daily/` 记一行，并把本单 R53 标记为已完成。

### R54 · Alert（新组件 · 带图片位）
用户要"新的 alert，能配图片的样式"。全部落在 `components.css` 尾部新段 `.alert`，无新 token、无新色键。
- **板**：`surface-overlay 88% 混 default` + `--cut-corner` 4px 切角 + 底/右 2px 暗边（`chrome-island 78% / 55%` 混 `border-subtle`）+ 右下 2px 硬投影 `chrome-surround 88%`——与 Button / Menu 同板。
- **语义**：4px 左竖条 `::before`，色取 `--alert-accent`，由 `--info/--success/--warning/--danger` 四个修饰类映射到 `--color-feedback-*`。不做整块染色（像素风和菜单的 checked 竖条同源）。
- **三个媒体位**：
  - `inline`（默认）64×64 方槽，与标题行顶部对齐，gap 16；槽内 `object-fit:cover`、`image-rendering:pixelated`、1px hairline 内框、`surface-sunken` 底。
  - `--banner` 96 高通栏图，body 下移 pad 16；图底 2px 暗边（夜间 `chrome-island 72%`、昼间 `border-subtle 62%`），close 浮在右上 8/8。
  - `--compact` 32×32，`align-items:center`，标题降 14，供列表里一行提示。
- **无图回退**：`.alert__media > .glyph` 24px 着色为 `--alert-accent`，槽边框保留——空槽不会塌成洞。
- **排版**：标题 16 mono（`calc(--type-ui + --space-edge)`，HTML 必带 `mono-heading` 才过 UI-17）、正文 14 `text-secondary`、动作区 8 gap + 上边 8。按钮复用 `.btn--sm`(32)。
- **关闭**：24 视觉 / `::after inset -9` 做 42 命中；banner 版绝对定位。
- **昼间**：整体 `box-shadow` 换 `border-subtle` 基色（`chrome-island` 无昼间值，会拿到 #0F0E18 成黑边）；banner close 底色换 `border-subtle 34%`，否则昼间是黑块。
- 产出：`preview/alert.html`（夜/昼同页，`?day` 切）、`preview/alert-media.png`（512 像素画）、`preview/alert-night.png`、`preview/alert-day.png`。
- 未做（待定）：入 Storybook 卡、`dismiss` 与 `role=alert` 语义、堆叠上限（同时最多 3 条）。

### R55 · Alert dialog（真弹窗，R54 更名 inline notice）
用户指正：R54 做的 `.alert` 是 notification（内联/横幅提示），不是 alert。R54 保留可用，但口径更正：**`.alert` = 内联提示（notice），`.alert-dialog` = 真正的 alert 弹窗**。样式全部追加在 `components.css` `.alert` 段之后，未改 token 与色键。
- **结构**：`.alert-dialog__scrim`（fixed + 66% island 遮罩 + `place-items:center`）> `.alert-dialog` > [`__media` 可选 120 通栏图] + `__body`[`__badge` 40 可选 / `__title` / `__text`] + `__actions` 两颗 `.btn`。
- **面板**：宽 400（`--space-8 × 50`），pad 20（`×2.5`），4px 切角 + 底/右 2px 暗边 + 2px 硬投影，与 alert/button/menu 同板；`overflow:hidden` 让 banner 图跟随切角。
- **图片**：`--media` **120 高**（`×15`）通栏、`object-fit:cover`、`pixelated`、图底 2px 暗边（昼间换 `border-subtle 62%`）。无图时用 `__badge` 40 方框（2px 内框 + 16% 底），图标 20 取 `--alert-accent`。
- **语义**：`--info/--success/--warning/--danger` 四类映射 `feedback-*`，只影响 badge 与 danger 主键。
- **主键**：`aria-pressed="true"` 复用 `.btn` 实心；danger 版 `::before` 换 `--color-feedback-danger`（夜 rose-400 / 昼 rose-600），字不加改动（`text-on-action` 两侧都可读）。
- **次级键**：必须 `::before` 下沉到 `--color-surface-sunken`——原来和面板同色（overlay 88%），按钮只剩一条底边，读成"下划线文字"。这是 R55 的关键修正。
- **标题**：18 mono，**强制 `text-transform:none`**（全局 h2 规则会把它转小写，出现"delete this room?"）。
- **按钮区**：两颗等宽（`flex:1 1 0` + `justify-content:center` + `padding:0`），否则 label 挤在左端。
- **窄屏 ≤480**：面板 `max-width:none`、body pad 12、按钮**竖排 column-reverse**（主键在上）。
- **昼间**：遮罩降 40%（66% 黑罩在白底上过沉）、暗边换 border 基色、banner 图底换 border 基色。
- 产出：`preview/alert-dialog.html`、`preview/alert-dialog-night.png`、`preview/alert-dialog-day.png`。
- 未做：焦点陷阱（Tab 循环）、Esc 关闭、`role=alertdialog` 已写在 demo 上但无 JS 行为、堆叠上限。

### R56 · Notice 定稿（R54 改名 + 两处补修，可直接入册）
用户问"notification 要改吗，还是直接让另一个 chat 放进去"。判断：必须改三处再交，已改完。
1. **改名根治歧义**：`.alert` → `.notice`，`--alert-accent` → `--notice-accent`；正则 `.alert(?!-dialog)` 精确替换，`.alert-dialog` 23 处完好。命名口径从此：`.notice` = 内联提示，`.alert-dialog` = 弹窗。
2. **次级键下沉**：`.notice__actions .btn:not([aria-pressed="true"])::before{background:var(--color-surface-sunken)}`。原来 `.btn--sm` 面 = `overlay 88% 混 default`，与 notice 卡片同色，Undo / Open wall 读成"描边文字"。与 dialog 的修法一致。
3. **标题防御**：`.notice__title` 补 `text-transform:none`（全局 h2 规则会转小写，若将来换 `<h3>` 会中招）。
- 产出更正：`preview/notice.html`、`preview/notice-night.png`、`preview/notice-day.png`、`preview/notice-media.png`；旧 `preview/alert-night.png` / `alert-day.png` / `alert.html` 已删。
- 入册要点（交执行者照抄）：卡名 **Notice**，`meta-label: Molecule · Notice`，lead `64 / 96 / 32 media`；四块 = inline 64 + banner 96 + compact 32 + 无图回退；只准新增 `.notice-demo` 一个布局类；标题必带 `mono-heading`；动作键用 `.btn--sm`；不用 `.cap`；不改 `components.css` 任何数值；验收 `check` 0 error + `check-ui --only=doc` 0 error + 1440/1024 两档截图。

### R57 · 375×812 实测（发现并修 1 个真 bug）
用户追问"都是手机版吧？会放在 375×812 里，尺寸字号确定合适吗"——之前只按 520 桌面宽验过，375 未验。补测。
- **测法坑**：Chrome headless 的 `--window-size=375,812` 被钳到 **500** 宽，截出来右侧被裁，看着像溢出但其实是假象。真实 375 必须在 iframe（`width:375px;height:812px`）里跑，再截外层。
- **真 bug（已修）**：`@media (max-width:480px)` 里 `.alert-dialog__actions{flex-direction:column-reverse}` 与 `.btn{flex:1 1 0}` 冲突——主轴变列后 `flex-basis:0` 压的是**高度**，两颗键塌成 ~8px 横杠。修：该断点下 `.alert-dialog__actions .btn{flex:0 0 auto}`，高度回到 `.btn` 的 48。
- **375 实测结论**：
  - notice 卡片 **343** = 375 − 2×16；inline 的 body 宽 ≈ **207**（343 − 24 pad − 64 图 − 24 gap − 24 close），正文 14px 排 3 行、每行 ~24 字，不溢出。
  - banner 图 96 高（343 宽下 3.6:1）、compact 48 高、无图槽 64 保留边框。close 24 视觉、命中 42。
  - alert-dialog 面板 343、图 120、标题 18、正文 14 两行、按钮 **48 全宽竖排**（主键在上），总高 255，占 812 的 31%。
  - 已知取舍：`.btn--sm` 32 高在触屏偏小，但 `::after` 命中补到 48；如嫌小，动作区换 `.btn`(48)。
- 产出：`preview/notice-375.png`、`preview/alert-dialog-375.png`（均为 375×812 @3x 裁切）。

### R58 · Notice 375 优化（按键与可点尺寸）
按 R57 实测的两处欠缺做优化，全部落在 `components.css` `.notice` 段，未动 token。
1. **动作键 32 → 48**：`.notice__actions .btn{height:var(--size-target);min-width:var(--size-target);padding:0 var(--space-8)}`，label 降到 12（`.notice__actions .btn .label{font-size:var(--type-micro)}`）。即"大命中、小视觉"：48×48 方键，`Open wall` 约 78×48；两个键仍能并排进 199 宽。
   - 为什么不是直接 `.btn--sm`：32 高在触屏不达标（44 最小），且 `--sm` 的 label 12 与 pad 8 组合会让 `Open wall` 挤到 82 宽仍不达标高度。
2. **close 24 → 32 视觉**，`::after inset:-8` 命中 **48**；margin 改 -8 抵掉新增占位，右侧边距保持。
3. **正文行高 1.5 → 1.6**（移动端 343 宽下 24 字/行，1.5 偏挤）。
4. **compact 标题单行省略**：`nowrap + hidden + ellipsis`，长标题不再挤 close。
5. **动作区 `flex-wrap:wrap`**：两个键在极窄（<200 内容宽）时能换行而不是压扁。
- 实测（iframe 375）：`vw=375`，`btn=48.0×45.3→48`、`close=32.0`、`label=12px`，无横向溢出。
- 保留取舍：banner 图仍 96 高（343 宽下 3.6:1）；升到 112 会让 4 条堆叠超出 812，不加。
- 堆叠口径：同一屏最多 **2 条** notice（inline 卡约 190 高，2 条约占 380）。

### R59 · 撤销 R58 的 48 按键（用户否决）
用户明确"不用到 44，这么大干嘛"。R58 把动作键升 48 是把 iOS HIG 44 硬套到像素 chip，方向错。
- 动作键回到 **`.btn--sm` 原档：视觉 32 高 / 字 12 / pad 8**；命中仍由 `.btn--sm::after{height:calc(var(--size-target) + 2px)}` 补到 **50**（不可见，不靠高度撑）。
- close 回到 **24 视觉**，`::after inset: -9` → 命中 **42**（R58 的 32 一并撤销）。
- 保留 R58 的：正文行高 1.6、compact 单行省略、动作区 `flex-wrap`。
- 结论口径：**像素风的点击尺寸靠 `::after` 隐形命中，不靠可见高度**。可见控件一律小（32），命中 48–50。此口径适用于 notice / dialog / 任何 chip 类控件。

### R60 · Notice + Alert dialog 入册（2026-11-29）
按盘面已定稿样式入册，只加卡与证据，不改 `components.css` / token 数值，不动 `house-ui.html`。
- `#notice`（span-12，`Molecule · Notice`）：四形态 2×2：inline 64、banner 96、compact 32、无图 icon 回退；标题 `mono-heading`。
- `#alert-dialog`（span-12，`Overlay · Alert dialog`）：badge 无图、danger 120 图、info 长文本；动作键全部 `.btn--sm`，命中走既有 `::after`。
- 只新增布局容器 `.notice-demo`（alert 用同一 class + `#alert-dialog-demo` 3 列）；未引入 `.cap/.col/.phone__*`。
- 组件章计数与顶栏 `components` 计数同步 5→7。

验收记录：
- `node tools/check.mjs` → 0 error / 0 warn。
- `node tools/check-ui.mjs --only=doc` → 0 error / 0 warn；`--only=house` → 0。
- `node tools/preflight.mjs` → 2 项 FAIL：doc S6 既存，conformance 2 条为 hero-room-v2/v3 缺 icons（均既存）；本单无新增 FAIL。
- 1440 / 1024 / 375 截图；375 用 375×812 iframe 真视口，`scrollWidth=375`，无横向溢出。
- 证据：`preview/r60-notice-alert-1440.png`、`preview/r60-notice-alert-1024.png`、`preview/r60-notice-375.png`、`preview/r60-alert-375.png`（后者截到 badge 首屏；三块在 375 下按 1 列纵向连续）。

## R60 · Popup 下线收尾（2026-11-29）

- house 三处：#add-popup → `alert-dialog--info`（badge plus + 单键 disabled）；#tools-popup → `.sheet > .sheet__body > .sheet__close + .sheet__panel`；#box-popup → `alert-dialog--detail`（Kept / 标题 / 正文 / Table + No.00）。
- 结构补丁：`.sheet__body` 原本没有 CSS（只有 `.sheet__panel`），close 键在 body 里靠 `align-items:flex-end` 右对齐；`.sheet__title` 由 display 20 小写改为 mono 14 大写。
- 教训：house 里 sheet 的 close 键类名一度残留 `.popup-close`，`toolsClose=querySelector('.sheet__close')` 取到 null，`bindPress` 抛 TypeError，**房间 canvas 整块不绘制**——页面看起来像"房间消失"，其实是脚本中断。改类名必须同步 JS。
- 语义键：`--color-action-secondary` 未进 21 行色卡但被 check-contrast 的对比对使用，tokens-ui 实为 22 键；UI-10 断言已改为 22（21 色卡 + action-secondary）。
- storybook：`#popup` 卡原位换成 `#sheet` 卡（手机框 360 高 + 两行 48 演示），导航数组 `popup` → `sheet`。
- 剩余既存：check-doc 的 [S6] 色板标签为空（`#room-grid .swatch b` 在 puppeteer 里读不到），与本线无关。

## R61 · Sheet 用错，重做（2026-11-29）

- 错在：house 的 tools 面板只换了 `.sheet` 外壳，里面还是旧 popup 骨架 —— 标题在左、close 键悬浮在面板之上、两列 48 键并排、全宽 CTA 当主键。系统里 sheet 已定稿的语法是 `.menu--sheet`（对照 `preview/menu-mobile.png`）。
- 正解：`.sheet > .sheet__body > .sheet__panel > .menu--sheet`，组标题居中 32 高 mono 14 secondary；行 56 单列整行（icon 24 + label 16）；禁用项就是禁用行，不再是紫色 CTA；底部 `.menu__cancel` 独立块 56 收尾，**没有 close 键**，点遮罩或 Cancel 关。
- 容器职责随之调整：`.sheet__panel` padding 归零（内容留白交给 `.menu--sheet` 的 8 0 0），底部安全区移交 `.sheet__body` 的 `padding-bottom:var(--size-home-area)`，因为 Cancel 在面板之外。
- 行为同步：`toolsClose` 改绑 `.menu__cancel`；Place 的开关态从 `aria-pressed` 改 `aria-checked`（menu 行的选中语言：下划线 + 14% 底 + 左 2px 竖条）。
- 昼间修一处：`.menu__cancel` 的沉边原本 78% `chrome-island`（只有夜间值），昼间成一条纯黑横杠；已加 `:root[data-mode='day']` 覆盖到 `border-subtle` 62%/40%。
- 清掉死代码：`.sheet__head`/`__title`/`__tools`/`__tool`/`__cta`/`__close` 与 storybook 的 `.sheet__demo`。
- UI-17 对 sheet 行字号开例外：`.menu__label`/`.menu__cancel` 的 16px 是 menu sheet 既定语言（mono 的 14 上限只约束正文）。

## R62 — Storybook 叙事改造：从零件目录到建造说明书

- 方向判断：读者是执行者（另一个 chat 照着做），数字单独扛不住意图，空缺必被自由发挥（已致 4 次返工）。选定"建造说明书"，否决"规格契约/档案考古"。
- hero：eyebrow `Build manual / App chrome`；h1 三行 `One room, / built from / parts.`；deck 一句世界设定 + 一句读法；`Out of scope: the room canvas stays an illustration asset.` 独立一行；二键 `Open app` / `Read parts`。
- 三章改名落地：`Foundations/Atoms/Components` → `Ground/Parts/Assembly`，topnav 三个 nav-toggle 同步（窄屏 nav-short `Asm`）；章节 lead 去掉与 h2 重复的首词，RULE 行下移 12。
- 23 卡三段制：`Where`（在哪用）/ 规格（原 lead）/ `Hard line`（被驳回的那条线）。中文副行 `落在` / `硬口径` 由 `html[data-lang="zh"]` 显示，默认 en 只显英文。
- 文案层：`.say{12/1.7 secondary}`、`.say b` 不转大写（原 uppercase 太重）、`.say--hard b` warning、`.say--zh{1.85}`、`.lead--zh`；补 `html[data-lang="zh"] .hero-copy .deck--zh`（原缺显示规则，zh 下中文行不出现）。
- 版式：`.bento` 保持 `align-items:start`（试过 stretch，button 卡被拉到 612 高、icon 卡空 40%，撤回）；`section h2` 改为 `section .chapter-head h2`，`.chapter h2` 改为 `.chapter .chapter-head h2`；topnav 底 42% 混合导致滚动漏字 → 78%。
- 中文副行验证用 CDP：`--screenshot` 在 `?lang=zh` 下会出现 hero 文字整块不画的伪影（computed opacity=1、hitTest 命中 H1），改 CDP `Page.captureScreenshot` 正常。

## R63 — Alert dialog 卡演示回归修正（用户判"不可能通过"）

- 真凶：`.chapter h2{font-size:display-l;font-family:display;weight:700}` 与 `section h2{font-size:display-m}` 命中卡内 `.alert-dialog__title`，标题被渲染成 40px Doto 700，两行堆叠。改为 `.chapter .chapter-head h2` / `section .chapter-head h2` 后回到 18px DM Mono。
- 叠加问题：DM Mono 只有 400 一档，h2 默认 700 → 合成粗体。`.alert-dialog__title` 补 `font-weight:400;font-synthesis:none`（house 同步受益）。
- 演示键与自述矛盾：卡写 `48 keys`，演示用 `.btn--sm`（32）。6 个键全部改 `.btn` 48。
- 演示框：高 520、panel 垂直居中 → 三 panel 顶边 y=169/133/111 错落，info 长文本 321 高被裁。改框高 368（46×8）、scrim `align-items:flex-start` + `padding-top:24`，三 panel 顶边齐、全部键可见。
- 复用 `.notice-demo` 承载 alert → 新类 `.alert-dialog-demo`（grid + gap 8 + `.kicker` 下 6）。
- 落图：`preview/storybook-alert-card.png`、`preview/storybook-hero-zh.png`、`preview/storybook-hero-en.png`、`preview/storybook-chapter-ground.png`。

## R64 — 统一比例尺：所有演示按 376 画布绘制

- 用户痛点：同一组件在不同卡里"有的大有的小"。根因不是组件，是**演示画布宽有 6 种**：menu 手机框 320、sheet 376、tab 309×2、alert/notice 460（且 `1fr` 等分 → 面板随视口在 199~351 之间浮动）、empty 692、specimen 帧 592/692。
- 基准定 **376**，等于房子场景的 188 逻辑宽 × 2。先试过 375（更贴 iPhone），但 `check-house` 断言 `--size-stage-width` 必须 `sceneW × 2`，375 会让插画非整数重采样直接 ERROR —— 房子是硬约束，375 回滚。
- 裸控件（button/input/selection/slider/tab）：`.spec-frame` 宽 `calc(376 + 32)` = 408（376 内容 + 两侧 16 padding），`margin-inline:0`、`justify-items:start`，帧与卡内 `.meta-label` 同一条左基线（实测同 x=52）；不再居中飘在画布中间。
- 控件按 spec 宽：input `field` 280、selection `.choice` `min-width:280`（原 145 是无口径的内容宽）、slider/tab 内 376、button 内容宽 107。
- 状态控件条与帧同宽：`.spec-select`（↑ + select + ↓）、`.spec-rail`（unchecked/checked/focus/disabled 轨道）原本 `width:100%` 撑到 596，加 `max-width:408`。
- 设备画布：menu 手机框 376×480、sheet 手机框 376、tab 两条各 376（`.spec-inline--tab` 单列）、empty `.empty-figure` 376。
- alert / notice：`display:flex;flex-wrap:wrap`，每个演示 `flex:0 0 376`。宽屏并排（alert 3 列、notice 4 列），窄屏折行纵向，**永不压缩**；alert 面板 350（376-24-2 border）、notice 352（376-24）。不用 `grid auto-fit`：760 视口下 3×376 > 692 不折行会溢出被裁，flex-wrap 才会真的换行。
- `.pill-row` 限 408（原在 span-12 卡里撑到 1336）；但 `.pillbar` 保持 `width:max-content`（217/210）—— 它是胶囊条，与 house 满宽的 `.tabbar` 不是同一组件，不为"看起来一样宽"改组件语言。
- 验证口径：CDP 三档视口 760/1100/1440，alert 列恒 376 / 面板恒 350，notice 恒 376 / 352，specimen 帧恒 408，不随视口变。
- 工具坑：`check-ui` 的 Chrome 探针与外部 headless 调试实例（`--user-data-dir=/tmp/...`）抢同一 Chrome 会报 `HU-06 探针无返回 / UI-07`；关掉调试实例即 0 error。`preflight` 的 house 行走 `check-house.mjs`（不是 `check-ui --only=house`），改 token 后必须跑它。

## R65 — Selection 纠错：多选补真勾、未选清空标记

- 症状：selection 卡两组演示（check / radio）看着一样 —— 都是 24 框里套 8×8 紫方块，只差框边颜色；且未选态中心也带紫方块。
- 根因一（漏隐藏）：标记实际由 `icons-ui.js` 的 `uiCheck()` 产出 `<i class="checkmark">`（`components-ui.css:62` 8×8 `currentColor`），而 `components.css` 只写了 `.mark svg{display:none}` 与 `input:checked + .mark svg{display:block}`。svg 换成 `<i>` 后没有对应规则 → `.checkmark` 常驻显示，未选 = 灰边 + 紫心（实测 unchecked `kidDisplay:block`、8×8、`rgb(155,130,255)`）。
- 根因二（口径没落地）：`DESIGN.md:1311` 要求"多选用像素勾"，但 `icons/pixelarticons/` 里没有 check，`uiCheck()` 当年注释写"不引入第六种字形"直接退回 8×8 方块 → 多选与单选标记同形。
- 修法：取 pixelarticons 官方 `check.svg`（24 网格 2px 块，勾包围盒 x4–20 / y6–18，不碰 2px 内边）放进 `icons/pixelarticons/`；`tools/build-icons.mjs` 的 `BASE_FALLBACK` 登记 `check`（无 sharp 版），`uiCheck()` 改 `return uiIcon('check')`，重建 → 12 个图标。CSS 补 `.choice .mark .checkmark` 的隐藏 / 选中 / 禁用三条，作为旧 `<i>` 的兜底，svg 仍走原有 `.mark svg` 规则。
- 结果：check = 紫内边 + 像素勾；radio = 紫内边 + 8×8 方块；未选两形态都空框；禁用内边与标记同降 Mute。八态实测见 `preview/selection-states.png`。
- 术语澄清："Amber" 不是色值而是旧的 action 角色名（`DESIGN.md:853` 登记 `--color-action-primary` 旧名 amber；`:872` 明确 amber 作 token 名违规）。所以 selection 用 `action-primary` 紫是对的；此前问题单里"Amber 无实现"指字面字符串，不是配色错。
- 门禁：`check.mjs` 0 error / 1 warn（notes 多余文件，既存）；`check-ui` 0/0；`check-conformance` 仍 2 条既存（hero-room-v2/v3 未加载 icons-ui.js）。

## R66 — Sheet 开合动画 + 两张 sheet 卡分工

- 两卡本是一套东西：`Menu / Sheet`（Molecule · Menu，讲 `.menu--sheet` 的行：56 行、组标题 32、Cancel 48、无 close 键）与 `Component · Sheet`（讲壳：全宽贴底、上沿 2px、遮罩、底部 34 home 区、开合）。之前两卡共用同一份内容、几乎同一句 hard line，看着像重复。
- 分工落地：Sheet 卡文案改为壳 + 动效（`Full-bleed · 2px top edge · scrim · 320ms rise`，新增 Animation 一行）；Menu / Sheet 卡 Where 补一句 "These are the rows; the shell has its own card"。
- 动画：面板 `.sheet__body` 上滑 320ms linear（`--motion-enter`）、收起 200ms（`--motion-slide`）；遮罩 82% `--alpha-popup` 同一时长淡入淡出。不做缩放/回弹/下拉关闭。`DESIGN.md` §底部面板最后一条由"瞬现瞬隐"改为上述规格；弹窗仍是瞬现瞬隐。
- 结构改动：`.sheet` 自身背景改到 `::before`（只要遮罩做 alpha 过渡，不能连面板一起淡）；`.sheet__body` 补 `position:relative;z-index:1` —— 否则绝对定位的 `::before` 会盖住非定位的面板，把整块压成半透明（本次踩到，重截确认）。默认无 `data-open` 即打开态，`data-open="false"` 为收起；`.phone` 已 `overflow:hidden`，面板滑出会被裁。
- house 开关：`openTools` 先 `data-open="false"` + 解 hidden，rAF 后置 `true`；`closeTools` 置 false，200ms 后 hidden。共用关闭循环拆成弹窗（瞬隐）与 sheet（动画）两条，Esc 也走 `closeTools`。
- Storybook Sheet 卡加 `Replay the rise`（`.btn.btn--sm` + `<span class="label">`，`.btn` 的纯文本会被 `::before` 面盖住），点击收起再起，能看完整过程。
- 门禁：preflight 5 PASS / 2 FAIL（conformance hero-room-v2/v3、doc S6，均既存）；house 0 error（含改后开关逻辑）。
- 遗留（待拍板）：①卡内 `.sheet-frame` 高 360 < 面板全高，收起时整块滑空，看起来像"整屏抽屉"，真实屏 812 只占下半；②演示卡 phone 是纯 surface-default，遮罩 82% 压上去与面板 #211B30 只差 2 阶，藏住面板上沿的 2px 线（house 里有房间就看得见）。

## R67 — 取消 Menu / Sheet 与 Sheet 并存

- 判断：不并存。依据三条——`DESIGN.md` 的组件表里只有 `bottom sheet`，Menu 不是独立组件，只是 molecule 演示；产品里 sheet 只有「壳 + 行 + Cancel」一种用法（house 0 处空壳）；两卡并存要读者自己拼「壳 + 行 = 工具面板」，正是建造说明书最不该付的成本。
- 执行：删 `#menu-sheet`（Menu / Row set）卡，Menu 只留 Dropdown 与 Long-press 两形态，两张卡 `span-4` → `span-6` 并排；同步删 `renderMenuDemo` 里的 `sh` 与 `fakeBg/status/mask/line`、`menu-sheet-demo` 填充、`#menu-sheet` 的 CSS 与 aria 绑定，控制台 0 error。
- Sheet 卡承接整条手机纪律：Where 补 "Phone menus rise from the bottom; the Room menu lives here. Never a dropdown on a phone."，Hard line 并入 `Rows 56, title centred, Cancel closes`，保留几何与 320/200 动效。
- 卡总数 23（较删卡前少 1）；Menu 两卡实测各 672 宽（1440 视口、span-6），无空缺。

## R68 — Bottom Sheet 改名 Sheet，文档结构对齐实做

- 命名：`DESIGN.md` 组件表 `底部面板 bottom sheet` → `Sheet \`sheet\``；§标题 `### 底部面板 · bottom sheet` → `### Sheet`；`components-ui.css` 头注释同步。全仓（DESIGN / 四个 CSS / 两页 HTML）已无 `bottom sheet` 字面。
- 顺带把 §Sheet 的结构段对齐实做：删掉"标题行 48 + 右关闭钮 48 + 两列工具格 172 + 正文 + 主按钮"这五件旧弹窗骨架，改为实际三件——组标题 32 居中 / 行 56（图标 24 + 文字 16，左起 16，danger 整行 Error，选中 14% 紫底 + 左 2px 竖条）/ Cancel 56（切角 4、2px 硬投影、距上一行 8）。并明写"没有标题行、没有 48 关闭钮、没有两列工具格、没有主按钮"。
- 关闭路径随之改：点遮罩、Esc 两路 + Cancel 第三路（原来写"关闭钮"并把焦点交给它）。焦点还加号保持不变。
- 演示框加内容底：`.sheet-frame` 内补 `.sheet-frame-bg`（4 条 surface-overlay 横条，96 + 64×3，从状态栏下排），在 Sheet 之下、遮罩之上被压暗。这样收起时能看见遮罩下的内容，面板与遮罩不再糊成一块；frame 仍 360（面板 312，静态完整）。
- 实测：`.sheet` 相对 phone 顶偏移 46（44 状态栏 + 2 边框），打开 312 高；点 Replay 四帧见 `preview/sheet-replay.png`。
- 门禁：2 FAIL 既存（conformance hero-room-v2/v3、doc S6），其余 5 PASS。

## R68 — Colors Primitives 工具化

- 判断：L1 不该是“说明文字 + 小色块”的文档卡，是可扫、可比、可查、可复制的颜色工具。
- 结构：共享 13 列 step 轨道；family 名称与用途常显；右侧 inspector 显示 preview / token / hex / use；顶部 lead 下沉到 notes 的 `Scope`，颜色直接进入。
- 状态：选中阶加外环；hover/focus 更新 inspector；点击/Enter 复制 token，`Copy` 回 `Copied`；ink 800/900/950 用 `border-subtle` 保证深底边界。
- 响应：<=1180 inspector 横向堆叠；<=1020 名称移到色阶上方、step 头仍与 13 列对齐；<=719 只显示 active family，family tabs + 7 列（13=7+6），inspector 单列。
- 验收：check 0/1（notes 既存警告）；check-ui doc 0/0；preflight doc S6 与 conformance hero-room-v2/v3 仍为既存失败。

## R69 — 补线条 / 分割线规范

- `DESIGN.md` 新增 `### Line`，放在 §Container 之后、§COMPONENT 之前。口径：**只有一种粗细 1px（`--size-hairline`）**；只有两级浓度——弱分割 `sep` `border-subtle` 55%（同组内容之间：菜单分组、列表分段）、强分割 `rule` 100%（板内主段落分界）；上下各 8。
- 明确划界：2px 是容器四边的 Edge，不是分割线（拿 2px 分行会被读成"里面又套一块板"）；4px 是 notice / inline 的语义竖条，跟状态色走，不属于版式。
- 禁：靠间距已分开的行再画线（行 56 菜单之间不画）、虚线 / 渐变 / 发光 / 圆角 / 动的线、线单独承担语义、线出血到 padding 外。线宽与两侧内容同宽。
- Storybook 加卡 `#line`（Atom · Line，span-6，与 Container 并排填满那一行）。演示四块：weak sep / strong rule / 2px edge（空 plate，标 container not a divider）/ 4px accent（notice 竖条 96 通高）。
- 实测：`sep` 1px、`rgba(112,101,131,0.55)`；`rule` 1px、`rgb(112,101,131)`；两者宽均 252（plate 280 − 2×2 边框 − 2×12 内距），与规范写的 252 一致。现有两个实现 `.rule` / `.menu__sep` 都读 `--size-hairline`，无需改 CSS。
- 门禁 5 PASS / 2 FAIL 既存（conformance hero-room-v2/v3、doc S6）。图 `preview/line-card.png`。

## R70 — 计数贴回标签

- 问题：卡片 `data-layer` 与章节 `count` 都绝对贴右缘，宽屏下与左侧标签相隔一整行，数字失焦。
- 改法：6 张卡改为 `.card-eyebrow` 行内 `meta-label + card-layer`；章节 `count` 进 `.chapter-title-row`；`role-group h4` 计数改为 `flex-start`。所有计数与标签间隔 8–16px，不再用绝对右定位。
- 验收：`check-ui --only=doc` 0/0；`check-ui --only=house` 0/0；`check.mjs` 1 error（house-ui :root，本次未改 house）/1 warn；`preflight` 3 FAIL（doc S6、conformance、base house :root）。

## R71 — 章节索引收进标题行

- `01` 从独立 eyebrow 行改为标题行左侧索引：14px mono（`--type-ui`）、`line-height:28`、左侧 2px 紫线，不再单独成行。
- 标题行变为 `chapter-no + h2 + count`，baseline 对齐；`Ground / Parts / Assembly` 三章统一。
- 只做桌面，未做移动端适配。
- 验收：`check-ui --only=doc` 0/0；`check.mjs` 0 error / 1 warn（notes 既存警告）。

## R72 — 色板 family 标签列

- 标签列 120→144，角色串 `surface·text·border` 单行；family 名 14、角色 12，计数右对齐。
- 每个 family 名增加 10px 中间阶色块，作为行首颜色锚点；不改 step/roles 数据。
- 桌面 1440 卡高 761→711，1024 939→889。
- 验收：check-ui doc 0/0；check.mjs 0 error / 1 warn（notes 既存）；preflight 2 既存失败。

## R70 — 彩色按钮补立体：面派生亮棱与暗边

- 诊断（不是"紫的没高光"那么单）：旧实现两处问题——①暗边按 `chrome-island` 混色（底 92% / 右 78%），紫面混出来是脏灰紫；②整套按钮**没有任何受光侧亮边**（inset 全是暗），灰块靠"面比底亮 + 右下硬投影"读出体积，紫面亮度 L≈0.57 把 2px 暗边和贴边投影一起吞掉，只剩一块平色。
- 改法：面收成一个变量 `--btn-face`；顶部 1px 白 30%、左侧 1px 白 16% 是受光棱，底部 2px 黑 40%、右侧 2px 黑 24% 是暗边——全用半透明黑白叠，换色只换面，任何颜色自动拿到同族高光与暗边。选中的 `[aria-pressed="true"]::before` 从"两段 island 混紫"缩成一句 `--btn-face: var(--color-action-primary)`。
- 按下：原来压成 island 灰紫；改成整面叠 34% 黑 + 顶部 2px 凹棱 + 底部收薄，色相保留，紫面按下还是紫。
- 日间同一套 alpha，浅面高光提到 35%、暗边降到 26%/14%。
- 坑：第一版写了 `var(--space-hairline)`（不存在，真名 `--size-hairline`），整条 box-shadow 变 `none`，读计算样式才发现。
- 顺带清两条门禁：`[UI-17]` 章号 20px DM Mono（`.chapter-title-row .chapter-no` 改 Doto）；`[LOCAL-ROOT]` house 的 `html{--me-av-*}` 收进 `.me__avatar` 作用域。
- 门禁 2 FAIL 既存（conformance hero-room-v2/v3、doc S6），其余 5 PASS。图 `preview/button-before-after.png`、`preview/button-face.png`。

## R71 — 新增 List 组件

- 现状：全仓此前没有 List（无 CSS、无卡、无文档），列表只有两种存在形式——Menu 浮层与 Sheet 行。
- 定义：`Component · List`，住 Assembly 章、与 Empty state 并排（span-6）。行 48（`--size-target`）/ pad 左右 12 / gap 12 / 图标 24（`--size-mark`）/ 主文 14 / 右值 12 Mute 靠右 / 组标题 32（12 mono 全大写，字距 .08，Mute）。
- 分组线用 §Line 的强分割 `.rule`（1px 100%，上下 8），并 `.list .rule{margin:8 12}` 让线两侧各留 12、与内容同宽，不出血。
- 选中：左 2px 紫竖条 + 14% 紫底，文字不变色；danger：整行 Error（图标 currentColor 同色）；禁用：文字 Disabled，不响应。
- 不画：行不描框、行间不画线、List 自己不加遮罩 / 切角 / 投影——边由板来担。与 Menu 的分工写进 DESIGN。
- `DESIGN.md` 加 `### List`（§Sheet 之后、§LAYER 之前）+ 组件表加 `| 列表 list | 界面件 | 不接 §CHROME（实底） | 住在板上，行内不加框 |`。
- 实测：8 行、行高 48、板 280（`list-shell` 2px 边、切角 4）、行宽 276、pad 12、gap 12、字 14、选中底 `rgba(155,130,255,.14)`。
- 图 `preview/list-card.png`。

## R73 — 色板副标题对齐

- 标签列 144→160；role 副标题 padding-left 16，与 family 名左对齐。
- 副标题统一为单 token：`primary-text·cream`；分隔点 `padding:0 1px`，12px 下保持单行。
- 桌面 1440 卡高 711、1024 卡高 889，较上一版不变。
- 验收：check-ui doc 0/0；check.mjs 0 error / 1 warn（notes 既存）；preflight 2 既存失败。

## R72 — 板边改 1px、四角切 4；List 可自带壳

- 现状：`.plate`（components.css:422）用的是 `border: var(--space-edge) solid`，即 2px，而且**整条规则没有 clip-path** —— 四角一直是直角。"太粗"和"四角不对"两件都是真的。
- 改：边 1px（`--size-hairline`），四角 `--cut-corner`（2 级共 4px）。边不再是 `border`：`border` 会在切角处被 `clip-path` 裁成直角、四角缺边，所以改成填层——`.plate` 背景填 `border-subtle`，`::before` `inset:1px` 填 `surface-overlay`，两层同 `--cut-corner`。
- padding 12 → 13（`calc(--space-icon-pad + --size-hairline)`）抵掉少掉的 1px 边框，内容宽仍是 252。
- List 加 `.list--boxed`：同 1px + 4px 切角 + Ink 底，同一套层法。口径：裸行住在 plate 里；一页两个 List 并列时各带一个壳。卡里两个演示 List 现在都带壳。
- 文档：§Container "2px Edge 描边" → "1px Edge 描边，四角切 2 级共 4px，内边距 13"，并补一条层法说明；§List 表加"外壳"行。
- 实测：板 280 × 111，背景 `rgb(112,101,131)`，`::before inset: 1px`；四角阶梯沿 1px 边闭合。门禁 2 FAIL 既存。图 `preview/container-edge.png`、`preview/plate-corners.png`、`preview/list-card.png`。

## R74 — 色板 role 标签

- role 由文字串改为独立 tag：12px mono、height 20、padding 0 5px、gap 4、radius 1。
- tag 采用 12% text-secondary 混合填充，无 border；避免高密度描边像按钮。
- 标签列 160→192；最长标签组 170.5 落在 176 内容区；1024 下 swatch 从 272 起，仍单行。
- 验收：check-ui doc 0/0；check.mjs 0 error / 1 warn（notes 既存）；preflight 2 既存失败。

## R75 — 章节与卡片顺序重排

- 归类口径：Ground 只放"物理量"（色、语义、字、距、线、动、透明）；Parts 只放不带浮层的原子；Assembly 收浮层、组合件与反馈。
- Ground 6→7：`line` 从 Parts 上移，与 `space` 并排（`space` 原 span-5 留 7 列空，改 span-6）；line 的 meta 由 `Atom · Line` 改 `L1 · Line`。
- Parts 8→7：`menu-dropdown` / `menu-context` 移到 Assembly。剩下的顺序是 图标 / 标签 / 按钮 → 输入 / 选择 → 滑杆 / 容器，"Seven pieces" 文案终于与张数对上。
- Assembly 8→11：pill-tab 由 span-12 收 span-6，与 tab 并排（底栏两形态相邻）；menu×2、sheet+list、tools+hint 各自成对；`empty` 由 span-6 改 span-12 并挪到 hint 之后；notice / alert 收尾。
- 计数与导航同步：章头 7 / 7 / 11，topnav `em` 7 / 7 / 11。
- 验收：25 张卡全部覆盖、无丢卡；1440 下 bento 12 列 98.66，卡宽回到 328/443/557/672/1360；preflight 5 PASS / 2 FAIL（既存）。图 `preview/chapters-order.png`。

## R76 — List 的可点信号

- 诊断：行只有 48 高 + 图标 + 文字，没有任何"会跳转"的指示，也没有行态，所以读起来是纯文本清单。
- 改：每行右端 `chevron-right` 16（pixelarticons base 变体，pixelarticons 无 sharp 版），值 12 在箭头左侧、间距 8。图标总数 14→15，`build-icons.mjs` 与 `check-ui.mjs` 白名单同步登记，删掉临时用过的 arrow-right。
- 行态：hover 12% 文字色底、press 20%，120ms 线性；选中行不叠 hover；禁用行保留箭头但整行降 Disabled。
- 口径：**没有箭头 = 不跳转**；有值也可点（值 12 › 并存）。
- 顺带清两条 contraband：`.palette-token` / `.palette-hex`（含 workpreview 内的 18px 覆盖）压回 14，mono 只到 14 的规矩才成立；house 的 `.card-tags .tag` 用了未定义的 `--font-ui`，改回 `--font-mono`（UI-13）。
- 验收：check-ui 0/0；preflight 5 PASS / 2 FAIL（既存）。图 `preview/list-card.png`、`preview/list-states.png`。

## R77 — Hero 转头 sprite 与像素音符

- 主界面 `house-ui.html` 的 `ORIG_TURN` 是右侧 3/4 实际 sprite（24×39）；原样搬入，`mir()` 得左转帧，避免伪转头。
- 默认转头节拍 1.1s/帧：front → right → front → left；`paintCharacterRows()` 由 idle 调用，hover 时暂停以免覆盖 hover 帧。
- CRT hover 不再使用 `♪ ♫` 字体字形；改为 canvas 2×2 音符头 + 1×3 杆，颜色 Y/A/q，仍是 1px 像素语言。
- 验收：1024/1440 截图无 Runtime exception；check 0 error / 1 warn。

## R78 — Hero 鼠标灯效

- `pointermove` 只接受 mouse/pen，更新 hero 局部坐标并加 `.lamp-on`；`pointerleave/cancel` 关闭。
- 灯仍走 32×32 BAYER 像素，中心 4×4 白色核心保证 copy hole 内也有光标；不恢复平滑光晕。
- 验收：1024 三坐标 on=true，console 0 exception；check 0 error / 1 warn。

## R79 — 点击光晕

- `pointerdown` 在 hero 内生成 2px 网格光环；`flashes` 按 80ms 节拍重绘，2.5s 衰减，最多 6 个并自动回收。
- 光环移到独立 `#hero-rings` z5 层，位于 `.hero-center` 之上；点击 CTA/标题不会被遮住。
- 验收：1024 点击 650,600 有 448 个光环像素；console 0 exception；check 0 error / 1 warn。

## R80 — 点击光环透明度

- 逐环 `alpha=1-(dt/2500)^1.7`，density 连续从 1 降到 .12；先碎化后淡出，80ms 重绘。
- `#hero-rings` 提到 z7，避免 hover 物件的 z6 遮挡光环；点击角色/按钮均可见完整环。
- 验收：5 帧 120–2200ms 序列；check 0 error / 1 warn。

## R81 — 鼠标灯光呼吸

- 灯效改为独立 `lampLoop`，90ms 重绘：半径呼吸 ±1.05px、亮度 flicker、边缘 grain 在相邻 tick 间插值；中心白核稳定。
- 指针离开取消 `lampRaf`；reduced motion 下不启用。
- 验收：0.1–3.5s 六帧 filmstrip；check 0 error / 1 warn。

## R82 — 鼠标灯忽闪

- `flash` 脉冲叠加在原有呼吸/细尘上：约 1Hz，光晕半径与外圈透明度同步收缩；中心白核最低 .82，不丢失指针。
- 18 帧 90ms 采样 GIF；check 0 error / 1 warn。

## R83 — nav/Hero 收尾与固定按钮

- 1024 预览入口 `workpreview__toggle` 文字被 `.btn::before` 覆盖：`.label` 抬 `relative/z-index:1` 后恢复。
- 1024/1440 Hero 动效复测无回归；check 0 error / 1 warn。

## SB84 — 剩余卡片正文与规格栏

- `.say` / `.card > .lead`：12px → 14px（`--type-ui`），行高 1.6；标签 56px 固定栏，栏距 8px；正文 `max-width:64ch`。
- 1440 workbench 卡 `min-height:260px` → `0`，消除 active 卡 demo 搬入右栏后的固定空白。
- Hero 原子统计 7 → 8；Parts lead 补 Line/菜单归属，与 11 sections 对齐。
- 验收：1440/1024 Parts 截图；check 0 error / 1 warn。

## SB85 — 交互修正

- Preview 跟随卡片：由“最后一张 top<=cut”改为“第一张 bottom>cut”，修复章节头导致选中上一张卡。
- 补 Case / Edge / Toggle 的 `PREVIEW_SOURCE` 映射；TOC 点击立即 `setActive`。
- 卡标题/meta 点击切 Preview；2px 顶部 active 线；demo 控件点击过滤。
- Preview story 标签 roving tabindex + 方向键 / Home / End；TOC `aria-current`。
- 验收：check 0 error / 1 warn；快照 15:52。
- 追加：Preview 抽屉 focus return（open → close，close → trigger）；SB85 快照 15:56。

## SB86 — Preview 跟手 + 无选中态

- `updateActive()`：首个 `bottom > cutoff` 的卡即 `break`，修复滚到顶部仍显示页底 Alert 的问题。
- TOC 点击与卡标题点击：`holdSpy()` 锁 900ms，`scrollend` / `wheel` / `touchstart` 释放；点击目标不被平滑滚动或 demo 搬动引起的 scroll 事件覆盖。
- 删除 `.card.is-active` 的 2px 顶部紫线，保留 `setActive` 与 `is-active` 逻辑。
- 验收：顶部 Primitives、`#list` List；check-ui 0/0、check-house 0/0；preflight 余 conformance/doc 旧问题。
- 快照：`archive/storybook-ui-2026-11-29-1601-preview-follow.html`。

## SB87 — Hero 首屏入场

- 去掉 `.hero .eyebrow / h1 / deck / hero-actions { animation:none }`；改 `.hero.is-copy-in` 逐元素入场：.10/.18/.26/.34s，四个统计 .38–.56s。
- `showHeroCopy()` 不再给父级做 `.45s` fade；清 inline opacity 后挂 `is-copy-in`。
- `runReveal()` 在像素幕落完即调用，与对象逐件显现并行；末尾保留兜底。
- 验收：内联 CSS 括号平衡、7 段 JS `node --check` 全过；按浏览器硬约束未截图，需用户手动看。
- 追加：`reveal` observer 纳入 `.workbench > .worktoc` / `.workpreview`，两栏 40/90ms 渐入。
- 追加：旧 `.js .reveal` 的 transition 改为 `revealIn` keyframes，并在 900ms 对已在视口内的节点兜底；删除死 `heroPieceIn` keyframes、无效 `.hero-objects.ready` 规则，合并重复 reduced-motion block。
- 追加：删除 `:has(#worktoc:empty)` 的两条兜底（空目录时 `display:none` + 两列 400px），网格首帧固定 224 / 1fr / 570，修左目录生成后整页列宽跳变。
- 快照：`archive/storybook-ui-2026-11-29-1612-hero-entrance.html`。

## SB88 — Alert / Hint 显示修正

- 根因：`.workpreview__live > *{margin-inline:auto}` 让预览源在 flex 列里缩到 max-content；Hint 的 `#hint-slot` 实测只剩 4px，Alert 的 `alert-dialog-demo > div` 只剩 89–115px。
- 修法：`buildPreview()` 给 `#hint-slot` / `.alert-dialog-demo > div` / `.notice-demo > div` 加 `.preview-source--fill`；预览内 `width:100%; margin-inline:0; align-self:stretch; flex:0 0 auto`。
- 1024 的 Alert 4 列实测 218px，info 变体高 446px 被 380px 舞台裁切；`@media` 从 1020 提到 1200，1024 走 2×2（列 444px，info 337px < 368px 舞台）。
- 验收：1440 Preview 中 Hint 源 4→536px，Alert dialog 89→400px；1024 卡片 2×2；`check` 0 error / 1 warn；7 段 inline JS `node --check` 全过。
- 快照：`archive/storybook-ui-2026-11-29-1621-alert-hint.html`。

## SB87 追加 — 等 Hero 落定后逐个出场

- Hero 完成信号：`markHeroReady()` 写 `dataset.heroReady` 并派发 `heroready`；等最后一个统计 `.56s+320ms` 落定。
- 下方节点 Hero 完成前不挂 `is-in`；完成后按 DOM 顺序队列，每 70ms 起一个：TOC → 章节头 → 导语 → 卡片 → Preview。
- 进入视口只加入 visible 集合；3s 兜底。删除 `:has(#worktoc:empty)` 的两列兜底。
- 静态 CSS/JS 通过；未启动 / 接管 Chrome/Safari。

## SB89 — Color Preview 改为同色阶

- 旧 `#palette-preview` 只有 `selectStep()` 写的整块底色；改为 `renderPaletteRamp()` 输出当前 family 的 13 列 ramp。
- step 按 `PALETTE_STEPS` 真实列位摆放，当前 step 用 action outline；family/count 在顶部，token/hex/use 仍在下方。
- `@container (max-width:340px)` 与 ≤719px 隐藏阶标，防止窄栏挤压；`.workpreview` 预览最小高 180px。
- 验收：CSS 括号平衡、7 段 JS `node --check` 全过；`check` 0/1；`check-ui` 仅既有 icons 25/16 红项；未接管浏览器。
- 快照：`archive/storybook-ui-2026-11-29-1631-palette-ramp-preview.html`。

## SB90 — Preview 内容统一

- Preview chrome 收成一份：bar 56 / switch 44 / body padding 20 / gap 24；桌面、1024 抽屉、720 sheet 共用，删掉两处复制。
- 预览源统一 `margin:0 auto`，清掉 case / line / edge / toggle 自带的 18px 顶距；固定画布居中，块级与 `.preview-source--fill` 拉满；删除 `max-width:none`。
- Palette 在 Preview 内固定单列 ramp，`min-height:180`；空态 160。
- 静态 CSS 括号 + 7 段 inline JS `node --check` 通过；未启动 / 接管 Chrome、Safari。

## SB91 — Color 两节统一格式（v3）

- Semantic 6 组、21 个 role 不变；板内按 `--role-count` 填满，不再固定 5 列/空列。
- role 行 59px（40 色块 + 3 gap + 16 单行标签）；板内用短标签，完整名保留在 title / aria / Preview。
- Line 单组改为 2px 贯穿线样张（board + preview），不再出现巨型色块。
- `.role-group` 直接放标签和按钮，无 track 包裹、无 `<i>`；组标签 14/18 居中色块，role 标签 12/16；Preview 完整名 2 行。
- 卡片 `h3 → 色带 → inspector → notes`；无 role-tip。
- role inspector 在卡片里所有宽度隐藏，只在 Preview（1440 右轨 / 1024 抽屉）出现；719 组标签独占一行。
- `check-ui` 21/6；`check` 0/1；`check-ui` 仅既有 icons 26/16。
- 快照：`archive/storybook-ui-2026-11-29-1659-color-role-fill-preview.html`。

## SB92 — 规范全覆盖：Light / Material / line-5

- 新增 `#light`：Well / Face / Action / Rail / Hover 五面，覆盖 7 个 alpha 受光角色；`PREVIEW_SOURCE.light=#light-states`。
- 新增 `#material`：四档 surface + glass / 无模糊降级并排；`--alpha-chrome / --blur-chrome / --tex-glass`；`PREVIEW_SOURCE.material=#material-states`。
- Line 的 `#edge-states` 补第 5 格 `w2 + line-5 · toggle seat`；`line-5` 只做座圈，不当灰框。
- Ground 计数在移动后为 9；TOC 29 张。Parts 11 / Assembly 9。
- 验收：29 article 对、无重复 id、6 段 JS `node --check` 全过；未接管浏览器；快照 `archive/storybook-ui-2026-11-29-1655-light-material.html`。

## SB93 — 导航与标题编号

- 顶栏章节映射改为运行时从 DOM 重建，三张卡移动后 workbench 调 `window.refreshChapterNav()`；顶栏 `em` 与 chapter `.count` 同步为 9/11/9。
- 每张卡写 `data-seq` 并在 `h3` 前插 `.card-seq`；TOC 读同一个序号，卡标题 `01–29` 与目录一一对应。
- TOC group head 加 `01/02/03`；数字统一等宽、`letter-spacing`、TOC `.idx` 右对齐；active 编号转 action。
- 跳转锁 950ms 导航 spy，默认 smooth；TOC / 卡标题点击锁顶栏章节；TOC `focus-visible` 加 inset focus ring。
- TOC 跟手：`setActive` 调 `ensureTocItem()`，只在目录容器内滚 `scrollTop`，当前项上下留 12px，不带动页面。
- 验收：29 article 对、无重复 id、8 段 JS `node --check` 全过；未接管浏览器。
- 快照：`archive/storybook-ui-2026-11-29-1705-toc-follow.html`（SHA1 `832fe316`）。

## SB94 — 线条审计与外轮廓

- 左右栏外框从 `1px --line-1` 改 `border:0`；桌面不再四面围合，改用 `surface-default` 与 `chrome-surround` 的底色差 + 24px gap 分区。
- `topnav` 底边从 `line-2` 降 `line-1`。
- Preview `bar` 与 `switch` 原来各一条底边，改为只留 `switch` 一条；`bar` 仅在 `switch[hidden]` 时用 `:has` 补回。
- `card-seq` 右侧 1px `line-2` 去掉；标题编号只留 10px 间距。
- `#hint-slot` 外层 `2px border-subtle` + 内层 `1px border-subtle` 改为外层无框、内层单层 `line-2`。
- `workbench` 第二、三章补 `line-1` 顶线 + 28px padding；第一章保持无顶线，卡片仍无外框。
- 验证：29 article 对、无重复 id、7 段 inline JS `node --check` 全过；未接管浏览器。
- 快照：`archive/storybook-ui-2026-11-29-1708-line-audit.html`（SHA1 `8a151862336b`）。

## SB95 — Color 中间栏单色 / Preview 完整家族

- Primitives 中栏 8 族 × 13 阶压成每族一条 40px 实色带（代表阶），去掉 13 列阶标与 49 个阶格。
- Preview 展开完整家族；13 阶 7 列换 2 行，9 阶 7+2，5 阶一行；阶格可点、复制，同族不重绘。
- Roles Preview 用 `findRampToken()` 反查角色所属 primitive 家族，显示完整家族并 outline 当前阶。
- `check` 0/1；`check-ui` ramp 49 / 语义 21×6；仅既有 icons 26/16。
- 快照 `archive/storybook-ui-2026-11-29-1708-color-family-preview.html`。

## SB96 — 可见化扩面 + 线条收敛

- Space 22 行加 2px 间距条，宽度按 px/全表最大值；Type 加单字样张（1440 显示，≤1279 隐藏）。
- 去掉 8 族带 / 13 preview 阶格 / 21 role 色块的灰 border，共 42 条；palette inspector 去外层框，只留 preview 一道框。
- `check` 0/1；`check-ui` 仅既有 icons 26/16；ramp 49 / 21×6 / type 8/8。
- 快照 `archive/storybook-ui-2026-11-29-1713-visual-pass-line.html`。

## SB97 — Parts 原子卡单件样张

- 1440 下 8 张原子卡原本被 `PREVIEW_SOURCE` 搬空；各加一个 `.atom-visual` 静态样张，≥1280 显示、≤1279 隐藏。
- 样张 `aria-hidden` + `pointer-events:none` + 控件 `tabindex=-1`，不进 Tab 序。
- `check` 0/1；`check-ui` 2（icons 26/16、house glass，均非本轮）。


## SB98 — 复制 Tokens / Code + 静态包

- `copy-manifest.js` 落地 20 个组件 registry + 10 段状态机；30 张卡页脚都有 `Tokens`，20 张组件卡有 `Code`。
- Tokens 按当前主题递归解析组件实际使用的 token；Code 用 live DOM clone + CSSOM 过滤 + scoped CSS + canonical markup + 真实状态机，纯 CSS 组件不塞空 script。
- `storybook-ui.html` 末尾加载 `copy-manifest.js`；`icons` 卡（不是 `icon`）映射 `#icon-row > figure`。
- `site/` 静态包 2.0MB，只带 storybook / house / tokens / components / 3 preview 图 / 5 字体 / logo / zip；`index.html` 跳 `storybook-ui.html`。
- `node --check` 通过；本地链接扫描 missing 0；HTTP smoke 200；`site/.git` commits `da705fb` / `26dc5b7` / `877f1f9`。

## SB99 — 动效与交互精修

- Preview 切换归零滚动，`.workpreview__live` 320ms previewIn；context 120ms contextIn；TOC 项过渡 + 自身 smooth scroll。
- 复制按钮即时 Copied / Blocked，1.2s / 1.6s 复位；只改按钮状态，不改复制内容。
- 新增动效只用 color / background / border / translate / opacity；reduced motion 全关。
- `node --check` 7 段内联 + copy-manifest 通过；`site/` 同步 commit `18671b9`。

## SB98 — Color Inspector 简化

- Primitives / Roles 去掉右轨 `Copy token` 按钮与 `palette-inspector__head`；`.palette-preview` 外框删除，改无框 `.palette-ramp`。
- 中栏色带/角色块点击即选中并复制；右轨阶格点击仍复制。
- `check` 0/1；`check-ui` 2（icons 26/16、house glass，均非本轮）。


## SB100 — App Drawer 出场动效

- 抽屉已有 320/200 声明，但 `hidden=false` 后双 rAF 再开 `is-open`，部分时机 before-change style 不稳，视觉直接出现。
- 改为 `hidden=false` → `getBoundingClientRect()` → 同任务 `is-open`；panel 320 slide、scrim 同步、bar 120ms 后 120ms 淡入；close 200、220 后 hidden；iframe 不淡入。

## SB99 — Color Token / Code 复制 CTA

- 右轨两行纯文字改成两枚 `palette-copy-cta`：Token / Code，各带 copy icon 与边框；570 两列、≤719 单列。
- 点击复制后 check icon + Copied 1.2s；中栏色带/角色块复制保留。
- 新增 pixelarticons `copy`，图标 26→27；`check-ui` 0/0。


## SB101 — 卡片级 Tokens / Code 复制 CTA

- 截图两个小按钮来自 `copy-manifest.js` 的 `.card-copy`；旧 24px 纯文字无 icon，像 tag。
- 改 32px、line-3、surface-overlay、16px copy icon；成功 check + Copied；190px 卡宽 140px。
- SB99 的 Color 右轨 CTA 误改已回退；`copy` icon 保留给卡片 CTA。
- `copy-manifest.js` 语法通过；`check` 0/1；`check-ui` 1（UI-05 并发口径）。


## SB102 — 目录：大分组 + 组内 A–Z

- 保留 Ground / Parts / Assembly；组内按 h3 标题排序，Line / menu 仍归 Parts。
- 标题去泛称：Color ramp、Semantic roles、Type scale、Letter case、Space scale、Line weights 等；TOC 与卡片同源。
- 全局仍 32 张卡；编号 01–32；TOC 01/02/03 三个 group。

## SB103 — Color Preview 显示修复

- SB98 删 `.palette-preview` 外层时连带删了 head/track/step 子级规则；JS 仍渲染，Preview 空白/塌缩。
- 恢复 head、7 列 grid、40px 色块、16px 阶标；当前阶 action outline；仍无外框。
- `check` 0/1；`check-ui` 1（UI-23 并发口径）。快照 `archive/storybook-ui-2026-11-29-1849-color-preview-fix.html`。

## SB104 — Line 语义组五档线色

- `Line` 组仍 1 role，但色块改成 `line-1…5` 五条横线；组头 `1 role · 5 steps`。
- 修正 use 文案 three line aliases → line-1 to line-5；不把总角色数改成 25。
- 快照 `archive/storybook-ui-2026-11-29-1855-line-role-ladder.html`。


## SB105 — Storybook 分类体系（2026-11-29）

- 顶层两章：`Foundations`（Colors / Typography / Space & form / Line & light / Motion & depth，11 卡）与 `Components`（Controls / Display / Navigation / Feedback & overlays，18 卡）。
- 29 卡，编号 01–29；TOC 与卡标题一一对应。
- `Tabs` 一张卡含 pill / line / bar；`Menu` 一张卡含 dropdown / long-press；不再有 `Tab tier 2` / `Tab bar` 两个标题。
- `copy-manifest.js` 18 个组件全部有 Tokens / Code；旧 5 个 tab/menu entry 合并为 `tabs` / `menu`。
- 静态包 `site` commit `ff5d041`；无 remote，未 push。

- 2026-11-29 20:12 · 顶栏品牌 identity 重做：32px mark + `MEMORY HOUSE` 14/800 全大写 + `design system` 12 全小写；≤1020 隐藏 descriptor，≤560 收成 mark + MH。
