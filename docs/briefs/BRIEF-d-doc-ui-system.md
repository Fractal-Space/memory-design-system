> **必读（2026-11-28）**：`DESIGN-UI.md` §1–§2 与 `TYPE-RULES.md`；颜色只来自 `tokens-ui.css`（21 键），组件字体只改 `components-ui.css`；交前跑 `node tools/check-conformance.mjs`。

# 交接 Prompt · D-doc · App UI 的字与色（UI-only 存档）

> 交给 D-doc（命名与"怎么讲"归你）。这份不是施工单，是**提案任务**：产出 `PROPOSAL-doc-ui.md`，由 PM 合并进 `DESIGN.md`，再由实现层落 `tokens.css` / `components.css`。你可以直接改 `storybook-ui.html` 里的样张与文字，但**不改 token 值、不改 `DESIGN.md`**。

---

## 0. 现在工作在哪个文件

两份新存档，原文件冻结不动：

| 文件 | 角色 | 你能否改 |
|---|---|---|
| `storybook-ui.html` | UI-only 设计系统文档站，只有 Foundations / Atoms / Components 三章 | 可以改样张与文案 |
| `house-ui.html` | App 外壳 + 外部插画；画面色板已冻结成 `ART` 表，不读 `--palette-*` | 可以改外壳样式引用，不动画面代码 |

两条已经定死的前提：

1. **插画不受设计系统约束**。`house-ui.html` 的 20 键画面色值在文件内冻结（`ART.night` / `ART.day`），改 UI token 不会改画面。验收方式是对比截图 `pixdiff pixels=0`。
2. **画面与外壳已经解耦**，所以这次换字体、换色不会连带动到像素画，可以放心重排外壳。

---

## 1. 字体

| 用途 | 字体 | 规格 |
|---|---|---|
| 标题 / 数字大字（Latin） | **Doto**（可变字重 100–900，含 `ROND` 轴） | `font-weight:800`（hero）/ `700`（章标题）；`font-variation-settings:"ROND" 100`；`line-height:1`；`letter-spacing:.01em` |
| 正文 | **DM Sans**（可变 100–1000） | 16px / 1.55；weight 400；长文段落宽度 ≤ 620px |
| 小字、编码、数值、脚注 | **DM Mono**（300/400/500） | 12–13px；`letter-spacing:.02em`；用于 hex、token 名、尺寸标注、图注 |

四条硬约束：

- **Doto 只做 ≥ 24px 的拉丁标题**。它每个字母由点阵构成，40px 时点已经变细（见 `preview/ui-type-color-specimen-1x.png` 的 `FOUNDATIONS`），24px 以下会读成一排噪点，禁止用于正文、按钮、导航。
- **Doto 没有中文字形**。中文标题必须显式指定回退，这是本轮的**待拍板项**（见 §5），先不要自己定。
- 字体文件已落地：`fonts/doto-latin-var.woff2`（5.3 KB）、`fonts/dm-mono-latin-400.woff2`、`fonts/dm-sans-latin-var.woff2`。全部走本地 `@font-face`，不引 Google Fonts CDN，避免 `file://` 下断网。
- **大小写按下面的规则写死**，不是可选风格。

### 1.1 大小写（新增硬规则）

| 层级 | 规则 | 例子 |
|---|---|---|
| 标题（Doto，≥24px） | **全大写** | `THE APP, NOT THE CANVAS.` / `FOUNDATIONS` / `TAB BAR` |
| 正文、说明、图注、段落 | **全小写**，句首也不大写 | `body copy runs lowercase by design.` / `a room, drawn in pixels.` |
| 例外（保持原样） | 专有名词、产品名、token 名、代码、hex、缩写、单位、文件名、URL | `DM Sans`、`Memory House`、`--color-action-primary`、`#87A8CD`、`WCAG`、`16px`、`Doto` |

实现方式，按优先级：

1. **正文靠书写，不靠 CSS**。正文内容在源文件里就写成小写，专有名词按原样书写；**不要**用 `text-transform:lowercase` 批量转，否则 `DM Sans`、`#87A8CD` 会被一起压平。
2. 标题用 `text-transform:uppercase` 挂在 `.type-display` / `.type-title` 上，确保新增标题不用逐条改字。
3. `.mono` / `.token-name` / `.hex` / 代码块显式 `text-transform:none`，防继承。
4. 中文不受大小写影响，无需处理；中英混排时英文专有名词保持原样。

三条副作用，写提案时要一起交代：

- 全大写会让 Doto 的横向占宽增加约 8–12%（`W` 与 `M` 变宽），标题必须重新量 64/48/32 三档的换行位置，`check-hero` 的标题宽度断言会因此报错，先改文案再调字号。
- 全小写正文会让 DM Sans 的 x-height 占比更重，行距 1.55 需要复核，必要时降到 1.5。
- 按钮、页签这些控件标签既不是标题也不是正文，按第三档处理：**首字母大写、其余小写**（`Primary action`、`Tab bar`），不跟着全大写跑；这条是我按现有组件定的，若你要按钮也全大写，回复一句我就改规则。

---

## 2. 色彩：先分家，再取值

**品牌色**只承担识别（hero 眉标、wordmark、封面、留白处的气口），**功能色**承担交互与状态。两者不共用同一组变量，避免「品牌蓝」被拿去当按钮色后，整套 UI 变成一片同色。

### 2.1 夜（默认）

| Token | Hex | OKLCH | 用途 | 对比度（vs `surface-default #2D2C3C`） |
|---|---|---|---|---|
| `--color-brand` | `#7B79B1` | L60 C.085 H285 | 品牌识别、hero 眉标 | 3.39（只许 ≥16px 半粗或图形） |
| `--color-brand-deep` | `#4E4A82` | L44 C.090 H285 | 品牌底、暗部块 | 1.71（仅作底，不作文字） |
| `--color-action-primary` | `#87A8CD` | L72 C.065 H252 | CTA、当前页签、focus | 5.54 |
| `--color-action-primary-pressed` | `#688CB6` | L63 C.075 H252 | 按压态 | 3.90 |
| `--color-feedback-success` | `#7A9C85` | L66 C.050 H155 | 成功态 | 4.50 |
| `--color-feedback-warning` | `#C8AC87` | L76 C.060 H75 | 警告态 | 6.31 |
| `--color-feedback-danger` | `#B17272` | L62 C.080 H20 | 错误态 | 3.59（作填充/描边；小字需加深） |
| `--color-feedback-info` | `#6B93A3` | L64 C.050 H225 | 中性提示 | 4.12（作填充/图标） |
| `--color-text-primary` | `#EAE8E2` | L93 C.008 H90 | 正文、标题 | 11.15 |
| `--color-text-secondary` | `#A4A4AB` | L72 C.010 H285 | 说明、次级 | 5.51 |
| `--color-text-disabled` | `#717176` | L55 C.008 H285 | 禁用 | 2.81（不可承载必要信息） |
| `--color-text-on-action` | `#0F0E18` | L17 C.020 H290 | 落在 action 上的字 | 7.76 |
| `--color-border-subtle` | `#52515D` | L44 C.020 H288 | 描边、分隔 | 1.75 |
| `--color-surface-default` | `#2D2C3C` | L30 C.030 H288 | 外壳底 | — |
| `--color-surface-sunken` | `#1E1C28` | L23 C.022 H290 | 下沉区、画布外框 | — |
| `--color-surface-overlay` | `#3B3A4A` | L35 C.028 H288 | 玻璃板、浮层 | — |
| `--color-chrome-status` | `#EAE8E2` | — | 状态栏字 | — |
| `--color-chrome-island` | `#0F0E18` | — | 灵动岛 | — |
| `--color-chrome-surround` | `#14131C` | — | 手机外的幕布 | — |

### 2.2 昼

| Token | Hex | 对比度（vs `surface-default #EAEAF0`） |
|---|---|---|
| `--color-brand` | `#5E5B97` | 5.13 |
| `--color-brand-deep` | `#3E3972` | 8.62 |
| `--color-action-primary` | `#406C9B` | 4.57 |
| `--color-action-primary-pressed` | `#214F7F` | — |
| `--color-feedback-success` | `#395F47` | 6.04 |
| `--color-feedback-warning` | `#7E5C2A` | 5.08 |
| `--color-feedback-danger` | `#8B4647` | 5.72 |
| `--color-feedback-info` | `#2C5C6E` | 6.12 |
| `--color-text-primary` | `#21202B` | 13.42 |
| `--color-text-secondary` | `#5A5A63` | 5.70 |
| `--color-text-disabled` | `#86858C` | 3.05 |
| `--color-text-on-action` | `#F5F5F9` | 5.03 |
| `--color-border-subtle` | `#B7B6BF` | 1.68 |
| `--color-surface-default` | `#EAEAF0` | — |
| `--color-surface-sunken` | `#D7D7DE` | — |
| `--color-surface-overlay` | `#F5F5F9` | — |

### 2.3 用色规则（写进 §COLOR 的那几条）

1. **品牌色不做交互**：`--color-brand` 不许出现在按钮填充、页签选中、focus ring。CTA 一律 `--color-action-primary`。
2. **一屏一个 action 色**：主按钮、当前页签、focus 三处同色；次级按钮只用描边 + `--color-action-primary` 文字，不填色。
3. **对比度门槛**：正文 ≥ 4.5（实测 11.15/5.51）；UI 边界与图形 ≥ 3（action 5.54）；禁用态 ≥ 2.5 且不得承载必要信息（2.81）。任何新色先算再进表。
4. **夜昼只换值，不换角色**：角色名不动，值成对出现；昼值不是把夜值提亮，是重新取（饱和度守住，明度上移）。
5. **不新增第 21 个色键**。需要新语义时先问「能不能复用现有角色」，不能才新增，且必须同时给夜昼两值与对比度。

---

## 3. 交付什么

`PROPOSAL-doc-ui.md`，四节：

1. **Token 命名**：给上表每个值一个语义名（`--color-*`），标明夜/昼、用途、禁止用途；给出与旧 13 个语义角色的映射（哪些改名、哪些删除、哪些保留）。
2. **讲法**：`storybook-ui.html` 的 Foundations 章怎么讲这套色——建议顺序：品牌 → 功能 → 表面 → 文字 → 描边；每节一句"它负责什么、不负责什么"，不写"高级、质感"这类形容词。
3. **字体样张**：Type 章要给出 Doto 800/700 的 64/48/32 三档与 DM Sans 16、DM Mono 12 的组合样张，并标出 Doto 的最小可用字号；样张本身必须已经按 §1.1 的大小写排版（标题全大写、正文全小写、控件首字母大写），例外清单单列一行。
4. **风险与回退**：中文标题回退方案、Doto 在 2× 屏上的点阵清晰度、字体文件缺失时的 fallback 栈。

---

## 4. 验收（提交前自检）

- 对比度：把上表每一对「文字 vs 底」用 WCAG 公式重算一遍，数字写进提案；`action vs surface ≥ 3`、`text vs surface ≥ 4.5`。
- 大小写：标题全部由 CSS 转大写、源文件里不再手写大写；正文段落无句首大写；`token` / `hex` / 产品名未被压平（抽查 `DM Sans`、`#87A8CD`、`Memory House` 三处）。
- 字体：`document.fonts.check('800 64px Doto')` 为 true；断网打开仍需命中本地 woff2。
- 画面零变化：`house-ui.html` 与 `memory_house_base.html` 同参数截图 `pixdiff` 必须 `pixels=0`（外壳改动不涉及 canvas）。
- 四项自检：层级（页面标题 > 卡片章节 > 小节 > 折叠项）、padding、移动端（≤1019px 单列）、多语言（中英切换后新文案不溢出）。

---

## 5. 待 PM 拍板（不要自己定）

1. **中文标题用什么**：Doto 无 CJK。候选：① 中文标题走 `Noto Sans SC 700`（放弃点阵感，最稳）；② 继续用 `Fusion Pixel 12` 三档（12/24/36，保住像素感，但与 Doto 的点阵是两种点）；③ 中文只用 DM Sans 回退（系统字体，最省事但最没性格）。
2. **Doto 最小字号**：我实测 40px 可读、24px 偏噪。定 40 还是 32？
3. **20 色画板是否还留在 Foundations**：现在它只是外壳取色源，画面已冻结。留（讲历史）还是撤（只讲 UI 色）？

---

## 6. 参考资产

- `preview/ui-type-color-specimen-1x.png`：本轮字体与色值的样张（Doto 72/40、DM Sans 16、DM Mono 13、夜昼色卡与对比度标注）。
- `fonts/doto-latin-var.woff2`、`fonts/dm-mono-latin-400.woff2`、`fonts/dm-sans-latin-var.woff2`。
- `house-ui.html`：外壳改动后请以它为准做回归，不要用旧的 `memory_house_base.html`。
