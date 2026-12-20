# PROPOSAL-doc-ui · D-doc 提案：App UI 的字与色

D-doc 提案 · 交接「App UI 的字与色」 · 2026-11-28 · 只提案，不改 token 值、不改 DESIGN.md

---

## 0. 三句话结论

- **色表 25 组对比度全部复算通过**（唯一差值是 action-pressed 3.90 → 3.91 的进位），但新表漏了 2 个代码在跑的角色（`surface-inverse` / `text-on-inverse`），真实键数是 **21 不是 19**，所以铁律 5 的「不新增第 21 个色键」要改成「21 键封顶」。
- **交接里「全大写让 Doto 横向占宽 +8~12%」实测不成立**：Doto 是等宽点阵，大写/小写/`W`/`I` 的 advance 都一样（比值 **1.000**）。真正会炸的是文案：64px 单行 `THE APP, NOT THE CANVAS.` 要 **936.95px**，hero 标题列只有 **460px**。
- **正文行距定 24px（=1.5），不是 1.55**：`--type-body-leading: 24px` 正好落在 8px 网格；1.55 得 24.8px，非整数、破网格，视觉收益为 0。

---

## 1. Token 命名与映射

### 1.1 数量先对齐：13 / 10 / 19 / 20 / 21 是五个不同的数

| 数 | 是什么 | 依据 |
|---|---|---|
| **19** | 交接新色表里实际列出的 UI 语义键 | 逐条数 |
| **20** | 画面 ART 色板（`knNmWrSsAaCcMgBbPpYq`），不是 UI 键 | `tokens.css:40–59` |
| **21** | 换表后 UI 真正需要的键数 = 19 + 反色 2 | 见 §1.3 |
| **13 / 10** | 页面与中文词条各自的旧数，谁都不对 | `storybook-ui.html:287` 写 13 roles，`:898` 中文词条写 10 个角色 |

- 铁律 5 原文「不新增第 21 个色键」，在新表下正好卡边界：**第 21 个是必须补的**。改写为「21 键封顶；第 22 个先问复用，不能复用才新增，且必须同时给夜昼两值与对比度」。

### 1.2 映射表（改名 0 / 新增 3 / 删除 1 / 补 2 / 保留 16）

| 处置 | Token | 职责 | 禁止用途 |
|---|---|---|---|
| 新增 | `--color-brand` | 品牌识别：hero 眉标、wordmark、留白气口 | 按钮填充、页签选中、focus ring、正文 |
| 新增 | `--color-brand-deep` | 品牌暗部「面」 | 任何文字（1.71） |
| 新增 | `--color-feedback-info` | 中性提示填充 / 图标 | 小字正文（4.12） |
| 删除 | `--color-action-primary-hover` | — | 见 §1.4 |
| 补 | `--color-surface-inverse` | 奶油卡底（`components.css:200`） | 大面积底 |
| 补 | `--color-text-on-inverse` | 奶油卡唯一前景 | 奶油卡上的次级层级 |
| 保留 | `action-primary` / `-pressed` | CTA、当前页签、focus | 品牌识别 |
| 保留 | `feedback-success/warning/danger` | 状态填充 / 描边 | danger 小字（3.59） |
| 保留 | `text-primary/secondary/disabled` | 正文 / 说明 / 禁用 | disabled 承载必要信息（2.81） |
| 保留 | `text-on-action` | 落在 action 上的字 | 落在 brand 上（未验） |
| 保留 | `border-subtle`、`surface-default/sunken/overlay`、`chrome-*` | 分隔、底、手机外框 | 见 §1.6 第 2 条 |

**零改名**：`tokens.css` 只需换值 + 加 3 行 + 删 1 行 + 补 2 行；使用处只动 2 处（`components.css:194`、`:200`）。

### 1.3 新表漏掉的两个角色（不补，卡脚掉色）

- `components.css:200`：`.item-card .card-memory{background:var(--color-surface-inverse);color:var(--color-text-on-inverse)}`
- 现值 `--palette-W #F4F1E4` / `--palette-k #0E0B1A`，实测 **16.92**，全表最高。删了会退回 `surface-default`，`#0F0E18` 落在 `#2D2C3C` 上只剩 **1.61**。
- 定位：**反相岛**——只在奶油卡内生效，夜昼同值，不参与「只换值」的翻转。

### 1.4 hover：删键不删态

- 新表没有 hover，`components.css:194` 仍有 1 处在用（`.card-head span` 标签色）。
- 处置：**删键**，交互态统一 `filter:brightness(1.12)`（与 §ANIM 一致）；`:194` 改绑 `--color-action-primary`（5.54，作 12–13px 标签色达标）。
- 理由：像素系统不该出现半档亮度色，多一个键就多一组夜昼值要维护。

### 1.5 对比度复算：25/25 一致，另有 4 组掉档

复算方式：WCAG 相对亮度公式，Python 逐对，夜 `#2D2C3C` / 昼 `#EAEAF0`。

- 25 组交接数字全部命中，唯一差值 `action-pressed` 3.90 → **3.91**。
- 补算、新表没写但会用到的组合：

| 对 | 值 | 门槛 | 判定 |
|---|---|---|---|
| 夜 `text-secondary` / `surface-overlay` | **4.48** | 4.5 | ✗ 差 0.02，浮层上的说明字不可用 |
| 夜 `brand` / `surface-overlay` | **2.76** | 3 | ✗ 眉标不许压在玻璃板上 |
| 夜 `border-subtle` / `surface-overlay` | **1.43** | 3 | ✗ 浮层边框看不见 |
| 昼 `border-subtle` / `surface-overlay` | **1.85** | 3 | ✗ 同上 |
| 夜 `action` / `surface-overlay` | 4.50 | 3 | ✓ 压线 |
| `on-action` / `action-pressed` | 5.49（昼 7.76） | 4.5 | ✓ 按压态不掉字 |
| 奶油卡上放 secondary / action | **2.19 / 2.18** | 4.5 | ✗ 奶油底不许有二级色 |

### 1.6 用色规则：保留 5 条 + 增补 3 条

1. **反相岛单前景**：`surface-inverse` 上只许 `text-on-inverse`（16.92）；需要次级走 `--alpha-*` 叠层，不许加第 22 键。
2. **`border-subtle` 只作装饰分隔，不作必要边界**（1.75 / 1.68 与「UI 边界 ≥3」冲突）。输入框、focus、可选区的边界用 `action`（5.54）或 surface 明度差承载。
3. **`brand` 不进 overlay、不进 sunken 上的文字层**（2.76 / 4.16 只有后者勉强达标）；只压在 `surface-default` 上（3.39），且 ≥16px 半粗或纯图形。

---

## 2. Foundations 讲法

### 2.1 章节数仍是 5 个 h3，把 `Semantic` 改造成 `Color` + 5 个 h4

- 现状五个 h3：Palette / Semantic / Opacity / Space / Type（R36 后在 `:287` 附近起）。
- 建议 `#roles` → `#color`，h3 文案 `Semantic` → `Color`，内部按 **品牌 → 功能 → 表面 → 文字 → 描边** 排 5 个 h4。nav 只改 1 条子项文案，项数不变，不触发 H-A2 的入口改造。
- 层级因此是 **页面标题 > 卡片章节 > 小节 > 折叠项**，符合既有层级规约。
- 不拆 5 个 h3 的原因：nav 会从 5 变 9，顶部导航位置在 H-A2 拍板前不许动。

### 2.2 每节一句「负责什么、不负责什么」

| 节 | 负责 | 不负责 |
|---|---|---|
| Brand | 识别：眉标、wordmark、封面气口 | 任何点击、任何文字承载 |
| Function | CTA、当前页签、focus、三态反馈 | 品牌识别、大面积底 |
| Surface | 三档底：default / sunken / overlay | 文字、边界 |
| Text | 四级前景 + 落在 action 上的那一级 | 落在 brand、落在奶油卡（走反相岛） |
| Border | 装饰性分隔 | 必要边界（§1.6 第 2 条） |

### 2.3 过期文案与词条缺陷 7 条（只报不改）

| # | 位置 | 现文 | 问题 |
|---|---|---|---|
| 1 | `:287` | `20 colors. 13 roles. One grid.` | 13 与 19 都不对；应 `19 roles. 20 art values.` |
| 2 | `:292` | `The 20 room colors, kept only as a source of values for the chrome.` | 与新前提「画面冻结、外壳不读 palette」**语义相反** |
| 3 | `:313` | `Silkscreen for display. DM Sans for body.` | 字体已换 FPF10 / DM Sans / DM Mono |
| 4 | `tokens.css:174` | `--font-pixel: "Silkscreen", "Fusion Pixel 12", monospace` | R36 已在 storybook-ui 内本地覆盖为 FPF10，tokens.css 未动，合并时需同步 |
| 5 | 词条 `:898` | 中文写 `10 个角色`，正文写 13 roles | 同一句话两个数 |
| 6 | 词条 `:899` | key `The 20 room colors. Pixels are the source.` | 与 `:292` 正文**对不上** → **死词条**，中文模式下 `:292` 永远显示英文 |
| 7 | 词条 `:903` | 仍写 Silkscreen | 改字体后必须同步改 key，否则不命中 |

---

## 3. 字体

### 3.1 Doto 实测：等宽点阵，大写不加宽（推翻 +8~12%）

| 字号 | `THE APP, NOT THE CANVAS.` | `the app, not the canvas.` | 大写/小写 |
|---|---|---|---|
| 72 | 1054.08 | 1054.08 | **1.000** |
| 64 | 936.95 | 936.95 | **1.000** |
| 48 | 702.72 | 702.72 | **1.000** |
| 32 | 468.48 | 468.48 | **1.000** |
| 24 | 351.36 | 351.36 | **1.000** |

- `W` 与 `I` 在 64px 都是 **39.05** → 等宽。大小写不改变占宽，`check-hero` 不会因 `text-transform:uppercase` 报错。
- 会报错的是文案变长：单行 936.95px > 标题列 **460px**（`.hero-center` `:49`）。
- 结论：交接里「先改文案再调字号」的顺序反了——文案不必为大小写让路，只要守住 460 列。

### 3.2 Doto 三档换行（天花板 460）

| 档 | `THE APP,` | `NOT THE` | `CANVAS.` | 最宽 / 460 |
|---|---|---|---|---|
| 64 | **312.33** | 273.28 | 273.28 | 67.9% |
| 48 | **234.25** | 204.97 | 204.97 | 50.9% |
| 32 | **156.17** | 136.64 | 136.64 | 34.0% |

### 3.3 Doto 点阵节距与最小字号

- 256px 取样：点 **23px** + 缝 **5px** → 节距 **≈28px = 0.107em**。
- 点直径：64 → 6.9px；48 → 5.1；40 → 4.3；32 → 3.4；24 → **2.6**（1× 屏发虚）。
- 建议下限 32px。**这是建议**，见 §6。

### 3.4 大小写落地三处 + 例外

- 标题：`.type-display` / `.type-title` 挂 `text-transform:uppercase`，源文件不手写大写。
- 正文：靠书写小写，不用 `text-transform:lowercase`（否则 `DM Sans`、`#87A8CD` 被压平）。
- 例外：`.mono` / `.token-name` / `.hex` / `pre` 显式 `text-transform:none`。
- 控件标签第三档「首字母大写」，与现状 `.btn .label` 一致。

### 3.5 Type 章要出的 6 块样张

1. 标题档 60 三行，标 264 / 460。
2. 40 与 30 单行，标 176 / 132。
3. 说明行 12px DM Mono：`FUSION PIXEL 10 · 60 / 1.0`。
4. DM Sans 400 / 16 / 24px 行距、max 620px 段落（全小写）。
5. DM Mono 400 / 12 行内码：`--color-action-primary: #87A8CD`，`.02em`。
6. 例外清单单列：`DM Sans`、`Memory House`、`#87A8CD`、WCAG、16px。

### 3.6 正文行距 24px，不用 1.55

- 现 `--type-body-leading: 24px`（`tokens.css:181`），16/24 = 8 网格 3 格；1.55 得 **24.8px**，非整数。
- 全小写使 x-height 变重的问题用**段间距 24 → 32** 解，不动行距。

---

## 4. 字体换成 Fusion Pixel 10（PM 于 2026-11-28 定）

### 4.1 字库缺口已补

- 仓库原有 `fusion-pixel-12-sc.woff2`（602,304 B，12 格），**没有 10 格**。
- 已取官方 release `2026.11.10` 的 10px proportional 版：`fonts/fusion-pixel-10-sc.woff2`（416,692 B）、`fonts/fusion-pixel-10-latin.woff2`（417,004 B）。`OFL.txt` 与仓内 `FUSION-PIXEL-OFL.txt` 逐字节一致。

### 4.2 为什么非整数倍会糊（算术，不是手感）

一格 = `字号 / 10` 设备像素；笔画宽 = 格数 × 一格。

\[
w_{\text{实际}} = \left\lceil\, k\cdot\frac{S}{10}\,\right\rceil \ \text{或}\ \left\lfloor\, k\cdot\frac{S}{10}\,\right\rfloor
\]

取上还是取下由该笔画的起点小数决定；起点又由前面的 advance 累加决定（拉丁 advance 5.5 格，32px 下 = 17.6px，逐字漂）。所以 32px 时 1 格笔在 3 / 4 之间摆，**同笔粗细差 33%**。

| 字号 | 一格 | 笔画宽度实测（前 5） | 判定 |
|---|---|---|---|
| 20 | 2.0 | 2 / 6 / 4 / 12 / 10 | 干净 |
| 30 | 3.0 | 3 / 9 / 6 / 18 / 15 | 干净 |
| 40 | 4.0 | 4 / 12 / 8 / 24 / 20 | 干净 |
| 60 | 6.0 | 6 / 18 / 12 / 36 / 30 | 干净 |
| **32** | 3.2 | 4 / **7 · 6 · 13** | 混排 |
| **48** | 4.8 | 6 / **5 · 11 · 15** | 混排 |
| **64** | 6.4 | 7 / **5 · 8 · 6** | 混排 |

- 2× 屏救不了：`一格 × DPR` 仍是小数（32@2× = 6.4 设备像素）。
- 所以 64 / 48 / 32 必须改成 **60 / 40 / 30**（6/4/3 模块）。

### 4.3 已落地（R36，只改 storybook-ui.html）

| 位置 | 改动 |
|---|---|
| `:16–17` | 新增 `@font-face 'FPF10'` + 本地 `:root`：`--font-pixel:'FPF10',…`、`--type-pixel-sm:10px`、`--type-pixel-md:30px`、`--type-pixel-lg:40px`、`--type-hint-size:10px`（`--type-pixel-xs` 保持 12 给 mono） |
| `:52` / `:217` / `:218` | h1 64/48/32 → **60/40/30** |
| `:51` | eyebrow 16 → 10 |
| `:215` | 中英切换的「中」12 → 10 |
| 原 `:209–212` | 删除三条「中文回退黑体」覆盖（FPF10 自带 CJK，不再需要） |

- 复核：`tools/check.mjs` = **0 error / 0 warn**。`tools/check-hero.mjs` 的 16 error 全部来自 `storybook.html`（上一阶段那条线，本次未触碰）。
- 笔画宽度实测（h1 区）：EN **6 / 18 / 12 / 24 / 30**，ZH **6 / 18 / 12 / 24** —— 全是 60px 下 6 的整数倍，无 1px 抖动。

### 4.4 换档后占宽（天花板仍是 460）

| 档 | `THE APP,` | `NOT THE` | `CANVAS.` | 最宽 / 460 |
|---|---|---|---|---|
| 60 | 264 | 246 | 234 | 57.4% |
| 40 | 176 | 164 | 156 | 38.3% |
| 30 | 132 | 123 | 117 | 28.7% |

- 拉丁安全；**中文不安全**：60px 每字 60px → 一行最多 **7 字**（420px）。现中文 h1「这个 App，」/「不是那块」/「插画。」实测均 ≤460，安全。
- 混排样例 `Memory House 记忆之屋` 在 60px = **660px**，超 43%，不许进 h1。

### 4.5 落地后暴露的 3 个新问题（等 PM 定）

1. **中文行距挤**：60px CJK 墨迹高 **55px**（拉丁大写 43px），`line-height:1` 行盒 60px → 中文上下净空只剩 **5px**，三行几乎贴死。建议 zh h1 行距 **1.2**（72px，净空 17px），但改这条等于改红线，须你改口。
2. **中英同排高差**：同行 CJK 墨迹 55px、拉丁 43px，中文上下各多 **6px**（顶 8 / 底 62 vs 14 / 56）→ 视觉上中文大一号。这是 10 格字体固有比例，不换字改不掉。
3. **词条缺一条**：`10 Roles` 在 zh 下不翻译（MAP 里没有 `Roles`；`Colors` / `Chapters` / `Atoms` 都有）。

另记：EN 的 h1 在 60px 下小写 `v` 与 `y` 难分（截图读作 “canyas”）。若执行「标题全大写」，此项自动消失。

### 4.6 控件像素字 16px 的连锁

- `--type-pixel-sm` 已从 16 降到 **10**（1 格，最小档）：按钮标签、导航、图注、规格标签全部变小 **37.5%**。
- 若嫌小，只能去 **20**（2 格），那会把按钮/页签高度整体抬 4px，需重算 32/48/64 三档控件与 8 网格。

---

## 5. 验收自检（9 条，逐条可判）

1. **对比度**：25 组已复算通过；§1.5 的 4 组必须进「禁止组合」清单。
2. **大小写**：`grep -c 'text-transform:lowercase'` 为 0；`DM Sans` / `#87A8CD` / `Memory House` 三处未被压平。
3. **字体在位**：`await document.fonts.load('400 60px FPF10')` 后 `status==='loaded'`；断网仍命中本地 woff2。注意 `document.fonts.check('800 64px Doto')` 在冷启页返回 **false**（实测 faces=1、face unloaded、同页渲染正常），断言不能写成 `check===true`。
4. **字号**：h1 只 60/40/30，`line-height:1`；像素字所有字号 ∈ {10, 20, 30, 40, 60}。
5. **笔画整数**：h1 区笔画宽度直方图只出现 6 的倍数（R36 实测通过）。
6. **画面零变化**：`house-ui.html` 与 `memory_house_base.html` 同参截图 `pixdiff pixels=0`。
7. **层级**：Foundations > 5 个 h3 > 5 个 h4（Color 内）> 键行；修订记录保持顶层章节。
8. **Padding**：8 网格；正文行距 24px；段间距 24/32。
9. **移动端 + 多语言**：≤1019px 单列；中英切换后 h1 不溢 460；改任一条 visible 文案后 zh 词典必须有同 key（当前 `:899` 是死词条，先修）。

---

## 6. 待 PM 拍板

1. **中文标题**：FPF10 自带 CJK，§4.3 已删「回退黑体」三条覆盖 → 此项随「标题用 FPF10」关闭，只剩行距问题。
2. **中文 h1 行距**：1.0（净空 5px）还是 1.2（净空 17px）。
3. **标题全大写**：执行可解 v/y 混淆；不执行则 h1 维持句首大写。
4. **控件像素字**：10px（现状，不涨高）还是 20px（涨 4px 更好读）。
5. **20 色画板去留**：建议留但降级为「ART 冻结值，chrome 不读」的档案页；撤掉会让 hero 紫块的来源无处可查。

---

## 7. 证据文件

| 文件 | 内容 |
|---|---|
| `preview/probe-fpf10.png` | FPF10 在 20/30/40/60/32/48/64 的实拍（干净 vs 抖动） |
| `preview/probe-doto.png` / `probe-doto2.png` | Doto 四档实拍 + 256px 点阵取样 |
| `preview/measure-doto3.html` / `measure-fpf10.html` | 逐档宽度测量页（`--dump-dom` 可复跑） |
| `preview/r36-en.png` / `r36-zh.png` | R36 落地后 1440×900 夜版首屏（英 / 中） |
| `preview/ui-type-color-specimen.html` | 交接样张，三处不合规：正文句首大写、`.hex 10px`、caption 11px |

> 本轮未改 `tokens.css`、未改 `DESIGN.md`、未改 `storybook.html`。§2.3 的文案与词条修复待 PM 合并后再落。
