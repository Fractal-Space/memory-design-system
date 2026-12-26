# R182 · Token 语义层收口（直挑 L1 裸阶回 L2 + 补缺角色）· backlog 工单

> 状态：**已落码**（2026-12-21，与 R135 B 段同批）｜ 日期：2026-12-21 ｜ 分支：`design-tweaks`
> 影响文件：`design-system/tokens.css`、`design-system/components.css`、`house-app.html`、`tools/check-ui.mjs`、`design-system/spec/design-spec.md` ｜ 是否改码：**待批次施工，本单不改码**
> 上游：standards §2.1 三层颜色模型（L1 原始阶 / L2 语义角色 / L3 组件槽位映射）；R181（表面分层与通道优先级）
> 编号：已在 `notes/INDEX.md` 领号 R182

## 0. 复制即用 prompt

```text
【流转】本单由助手起草 → Designer 定稿（拍板 §4 新增角色与命名）→ 执行者按本 prompt 接手。
未定稿不开工；执行者只填 §8 回执，不改 §1–§7 方案段。

在 /Users/d502/Desktop/apg/roomful（macOS，Bash，分支 design-tweaks）执行 notes/R182-token-semantic-cleanup.md。

目标：组件/页面规则不再直挑 L1 原始阶（--color-<族>-<阶>），一律引用 L2 语义角色；缺的语义键先提案补到 tokens.css，再回填引用。

豁免：冻结插画场景（ART/ROOM/skin 调色板）、色板演示 swatch 的裸阶名展示、注释里的 hex 举例。

不 commit、不 push、不建子 agent；不操控用户浏览器；截图后台 headless（临时 profile，结束删除）。
```

## 1. 一句话

三层模型已经立好，但组件层仍有 **11 处直挑 L1 裸阶**、页面幕色直挑 `ink-950`；同时 L2 缺「选中/着色面」「scrim 压暗面」两个语义角色。本单把这些回映射到既有/新增 L2 角色，并补门禁断言，防止再绕开语义层。

## 2. 现状实测（2026-12-21，grep `var(--color-(neutral|violet|sand|ink)-`）

### 2.1 `components.css` 11 处直挑裸阶（UI 组件，需回 L2）

| # | 行 | 选择器 / 用途 | 直挑的裸阶 | 应归的 L2 角色 | 备注 |
| --- | --- | --- | --- | --- | --- |
| 1 | 588 | `.toggle__thumb` 拇指面 | `--color-sand-200` | `--color-surface-overlay`（凸起拇指面） | 复测拇指对轨道对比度 |
| 2 | 597 | checked 轨 `::before` | `--color-violet-700`（与 action-primary 60% 混） | `--color-action-secondary` / 新增选中面角色 | 60% 混比落成 token 内取值 |
| 3 | 602 | checked 态拇指面 | `--color-sand-200` | `--color-surface-overlay` | 同 #1 |
| 4 | 617 | hover checked 轨 | `--color-violet-700`（66% 混） | `--color-action-secondary` 悬停档 | 66% 步进进 token |
| 5 | 620 | active checked 轨 | `--color-violet-700`（74% 混） | `--color-action-secondary` 按下档 | 74% 步进进 token |
| 6 | 831 | `.menu__row` 昼拇指面 | `--color-sand-200` | `--color-surface-overlay` | 同 #1 |
| 7 | 982 | `.alert-dialog__scrim` 幕 | `--color-ink-950` 40% | **新增** `--color-scrim` | 见 §3.1 |
| 8 | 1543 | minimal 底栏选中项面 | `--color-violet-700` | 选中面 / `--color-action-secondary` | 面与字成对 |
| 9 | 1544 | 选中项文字 | `--color-neutral-0` | `--color-text-on-action` | 字随面走 |
| 10 | 1550 | minimal `tab-add` 面 | `--color-violet-300`；`color: black` 硬编码 | `--color-action-secondary` + `--color-text-on-action` | `black` 必须改成语义字色 |
| 11 | 1556 | minimal `tab-add` hover | `--color-violet-400` | `--color-action-secondary` 悬停档 | 步进进 token |

### 2.2 页面层

| # | 位置 | 直挑裸阶 | 应归角色 | 备注 |
| --- | --- | --- | --- | --- |
| 12 | `house-app.html` 幕 / 投影混色（`:23`、`:156-158`） | `--color-ink-950` | `--color-scrim` | 幕色与投影压暗分开取角色 |

### 2.3 豁免（不收口）

- `storybook-ui.html` hero 场景 sand/violet/ink 混色：冻结插画场景，自有调色板。
- 色板演示 swatch 显示 `--color-violet-400` 等裸阶名：展示用途，不是消费规则。
- 注释、`design-spec` / `material-spec` 正文里的 hex 举例：说明用途，不参与渲染。

## 3. 缺的 L2 语义角色（先提案补键，再回填）

### 3.1 新增 `--color-scrim`（幕 / 压暗面）

- 用途：弹层幕、压暗遮罩；只能用 ink 系 ×alpha，overlay×alpha 在亮底会起白雾（现注释已注明）。
- 昼夜成对：昼 `ink-950 ×40%` 量级，夜另取值；配 `--color-text-on-inverse` 一类反压字时成对定义。
- 取值落在 `tokens.css` L2，组件规则只引 `var(--color-scrim)`。

### 3.2 新增选中/着色面角色（命名待 Designer 定）

- 候选名：`--color-surface-selected` 或 `--color-action-tint`。
- 用途：选中行、chip、滑块选中面、低透明度着色底；现规则里直接 `action-primary` 混 `overlay`，没有可复用角色。
- 步进（rest / hover / pressed）进 token，不在组件规则里写 60% / 66% / 74% 混比。

### 3.3 复核既有角色是否够

- 拇指凸起面是否复用 `--color-surface-overlay`，还是单列 `--color-surface-thumb`；按对比度与复用面数定。
- `--color-action-secondary` 是否需要补 hover / pressed 档；与 `--color-action-primary-pressed` 口径对齐。

## 4. 施工（逐项可独立回滚）

| # | 位置 | 动作 | 依据 |
| --- | --- | --- | --- |
| 1 | `tokens.css` | 补 `--color-scrim`；补选中/着色面角色及步进；昼夜成对、配 `on-*` 反压字 | §3 |
| 2 | `components.css` §2.1 #1–11 | 裸阶引用改 L2 角色；混比从规则挪进 token；`black` 硬编码改 `--color-text-on-action` | §2.1 |
| 3 | `house-app.html` §2.2 #12 | 幕/压暗色改 `--color-scrim` | §2.2 |
| 4 | `tools/check-ui.mjs` | 补断言：组件/页面规则不得直挑 L1 裸阶（豁免清单 §2.3 除外）；不放宽既有判据 | §5 |
| 5 | `design-spec.md` | 回填 L2 角色清单与新键用途；L1 不得被界面直挑的口径写死 | standards §2.1 |

## 5. 验收断言（可测）

| 量 | 现在 | 目标 | 怎么量 |
| --- | --- | --- | --- |
| 组件/页面直挑 L1 裸阶 | 11 + 1 处 | 0（豁免除外） | grep `var(--color-(neutral|violet|sand|ink)-` 规则行 |
| 新增角色昼夜成对 | 缺 | scrim / 选中面各有成对值与反压字 | tokens.css 核对 + `check-contrast` |
| 硬编码字色 | `black` 1 处 | 0 | grep 规则行裸字色 |
| 视觉回归 | — | 昼/夜截图无面色、对比度回归 | 后台 headless 成对截图 |
| 门禁 | 无裸阶断言 | `check-ui` 拦直挑 L1 | 静态断言 |

## 6. 不做

- 不改 L1 原始阶色值（只调整 L2 指向）。
- 不把插画场景色板收进 UI token。
- 不在组件规则里保留新的混比兜底；混比一律进 token。
- 不碰 R181 段一的表面取值与影预算；两单分工：R181 定分层方向，R182 清语义层引用。

## 7. 待决 OPEN

| # | 问题 | 默认 |
| --- | --- | --- |
| OPEN-182a | 选中/着色面命名：`surface-selected` 还是 `action-tint` | 待 Designer 拍板 |
| OPEN-182b | 拇指面复用 overlay 还是单列 thumb 角色 | 按对比度与复用面数定 |
| OPEN-182c | action-secondary 是否补 hover/pressed 档 | 复核现有步进后定 |

## 8. 执行回执（施工者填，**不改上文任何方案段**）

- 执行时间：2026-12-21（与 R135 B 段同批施工）
- 实际改动（与 §4 逐项对齐）：
  - **§4-1 补 L2 角色（tokens.css 夜块一次定义，昼块只覆盖字色）**：`--color-scrim`（ink-950×40%，color-mix）、`--color-shadow-ink`（投影基色）、`--color-surface-thumb`（=sand-200，昼夜同值）、`--color-surface-selected` / `-hover` / `-pressed`（action-primary 60%/66%/74% 混 violet-700，原组件内联混比搬进 token）、`--color-action-strong`（violet-700 恒深）、`--color-action-soft`（violet-300 恒浅）、`--color-action-soft-hover`（violet-400）、`--color-text-on-strong`（neutral-0）、`--color-text-on-soft`（ink-950）。
  - **§4-2 components.css 11 处全清**：600/614/859 拇指面 → `surface-thumb`；609/629/632 选中轨三态 → `surface-selected*`；1010 幕 → `scrim`；1572/1573 minimal 选中项 → `action-strong` + `text-on-strong`；1579/1585 tab-add → `action-soft` + `text-on-soft`（`color:black` 硬编码已消除），hover → `action-soft-hover`。
  - **§4-3 house-app.html 4 处**：`color-mix(… var(--color-ink-950) …)` → `var(--color-shadow-ink)`（`:23`、`:156-158` 投影 alpha 栈）。**偏差**：这 4 处是「投影压暗」不是「幕」，直接合到 `scrim` 会把 85/86/62/34 四档 alpha 拍成一档、改观感，故单列 `shadow-ink` 基色角色，保留原 alpha 步进。
  - **§4-4 check-ui.mjs**：新增 **UI-12** 裸阶断言（扫 components.css / house-app.html / storybook-ui.html / tweaks.html 的规则行，命中 `var(--color-<族>-<阶>)` 即 error；豁免 swatch/ramp/demo/edge-box/material-*/hero 冻结插画）；UI-10 计数 30 → **39**。
  - **§4-5 design-spec §3**：L2 改为 8 组 **37 角色**（33 静态键 + 4 个 color-mix 角色）并逐组列名；闸门口径改写；§10 记 **v2.7**。
- 门禁回执：`preflight` **11/11 PASS**；`check-ui` 0 error（UI-10 实测 39 命中预期）；`check-contrast` **0 error / 0 warn（33 键，夜昼成对）**，封顶 33；裸阶 grep：components.css **11 → 0**、house-app.html **4 → 0**、storybook-ui.html 10 处均为豁免项（hero 场景 / material 演示 / edge-box 标本）。
- 证据：`preview/p2/r182-house-day.png`、`r182-house-night.png`、`r182-minimal-day.png`、`r182-minimal-night.png`；实测计算值改前改后同值——拇指 `rgb(241,235,221)`、选中轨夜 `color(srgb 0.4902 0.3906 0.8651)`（= 60% violet-400 + 40% violet-700）、幕 `color(srgb 0.0314 0.0275 0.0510 / 0.4)`、minimal tab-add `rgb(188,168,255)` / 字 `rgb(8,7,13)`、minimal 选中项 `rgb(80,54,169)` / `rgb(255,255,255)`。
- 遗留：
  - **scrim / surface-selected×3 不进门禁计数**（`check-contrast` 只解析 hex 与 `var()` 形，color-mix 角色被跳过）→ 已在 `design-spec §3.3` 写明靠实拍复测；要自动守，需给这 4 个角色补「解析后采样」能力，归下一轮工具线。
  - `shadow-ink` 是 page 级投影基色，不是可当面用的角色；若将来出「页面级 strip 角色」（OPEN-181d），两者不要混。
- 断言变更：**收紧** UI-12（新增裸阶禁令，4 个文件、只放行 5 类豁免模式）；**放宽** 两处封顶（`check-contrast` 26 → 33、`check-ui` UI-10 30 → 39），放宽判据 = 新增角色全部「昼夜成对 + 至少一处消费」，且 UI-12 与 UI-10 同批落地，避免只加不管。
