# R139 · Preview 统一协议（布局 + 交互）（工单）

> 状态：**施工中（A 段 + B3/B4/B7 已落码；B1/B2 全量、B5 待续）** ｜ 日期：2026-12-21 ｜ 分支：`design-tweaks`
> 影响文件：`storybook-ui.html`、`index.html`（同构）
> 是否改码：**否**（纯工单，由执行者施工）
> 上游：R137（目录抽屉，**本单不动 `worktoc` 与共用 scrim**）、R124（目录/list）、`material-spec` v5
> 编号：已在 `notes/INDEX.md` 领号；与 R137 并行时只改 `.workpreview` 与卡内 demo 容器，不碰 `.worktoc`

## 0. 复制即用 prompt

```text
【流转】本单由助手起草 → Designer 定稿（拍板 §7 OPEN-1/2）→ 执行者按本 prompt 接手。
未定稿不开工；执行者只填 §8 回执，不改 §1–§7 方案段；遇 §7 未决项停下问。

在 /Users/d502/Desktop/apg/roomful（macOS，Bash，分支 design-tweaks）执行 notes/R139-preview-unification.md。

按 A → B 顺序；A 是零视觉差的协议归一，B 才动布局观感。每段跑完 preflight 再进下一段。

只改：storybook-ui.html、index.html（顶栏与 .worktoc 一行不动）
禁改：design-system/tokens.css、design-system/components.css、design-system/icons.js、house-app.html、tweaks.html、archive/

不 commit、不 push、不建子 agent（COLLAB §0.2）；不操控用户浏览器；截图后台 headless（临时 profile，结束删除）。
```

## 1. 一句话

32 张文档卡各自发明预览容器，右栏预览靠「克隆 + 逐卡补丁」维持，导致同一件事有 7 种容器类、预览源数量从 0 到 10 不等、面板本身没有材质边界、切换机制存在两套。本单建立一个 Preview 协议：**每卡一个预览源 + 一个容器类 + 三种布局 + 一套切换**，并把为个别卡打的补丁删掉。

## 2. 事实（实测 2026-12-21，headless 1440 dpr2）

| 位置 | 现值 | 依据 |
| :--- | :--- | :--- |
| 卡内 demo 容器类名 | **16 种**：`atom-visual`(8) / `states`(6) / `rows`(2) / `corner-row`(2) / `badge-row`(2) / `stat-demo`(2) / `type-row` / `case-demo` / `line-demo` / `edge-demo` / `light-demo` / `motion-demo` / `material-demo` / `toggle-demo` / `list-demo` / `item-card-demo` | 逐卡 `.children` 扫描 |
| 预览源数量分布 | `.preview-source-hidden` 共 **57** 个，落在 30 卡：`tabs:10`、`notice:5`、`alert-dialog:5`、`motion:3`、8 张卡各 2、其余各 1；`palette` 与 `workpreview-stage` 为 **0** | `querySelectorAll('.preview-source-hidden')` |
| `.preview-source--fill` | **DOM 0 处使用**，CSS 有 3 条规则 → **死规则** | `:1068` 等 |
| 为个别卡打的 override | `.workpreview .type-row` / `.palette-inspector` / `.palette-ramp` / `.palette-token` / `.palette-hex` / `.palette-use` 共 **6 条**（`:1066`–`:1083`） | 同上 |
| 卡内可见 demo 与预览源并存 | `icons` 卡的 `.atom-visual` **636×40 可见**，同时另有 2 个隐藏源；`button`/`input`/`selection`/`slider`/`toggle`/`container` 同样是「可见示意 + 隐藏源」 | 逐卡 rect |
| 右栏面板材质 | `.workpreview` 与 `.workpreview__body` 背景均 **`rgba(0,0,0,0)`**、`border-left:0`、`box-shadow:none` | `getComputedStyle` |
| 左栏对照 | `.worktoc` 有 `surface-default` 面 + `overflow:auto` 内部滚动 | `:1103` 起 |
| 标题条 | `.workpreview__bar` 高 **56**、pad **24**；内容 `Preview` + `Color ramp · L1 · Color`（`·` 三段） | 实测 |
| 切换器 | `.workpreview__switch` 仅 **1 个**、当前 `hidden`；高 44 | `:1042` |
| 第二套切换 | 卡底 `Theme preview` / `Board preview` 两个 `.btn.btn--sm.btn--secondary.tweaks-entry` | `:1066` 区外，DOM 实测 |
| bar 分隔线 | 靠 `:has(+ .workpreview__switch[hidden])` 动态加 `border-bottom` | `:1025` |
| 空态 | `.workpreview__empty`（`:1084`）`min-height:160` + `pad 24` | 同上 |

## 3. 施工

### A · 协议归一（零视觉差）

| # | 位置 | 现值 | 改为 | 依据 |
| :--- | :--- | :--- | :--- | :--- |
| A1 | 每卡预览源 | 57 个 `.preview-source-hidden`，类名各异 | 统一加协议类 `.pv-src`（保留原类名，**不动 DOM 顺序与数量**，先只加类）；页面内仍 `display:none` | 零视觉差前提：只加属性/类，不改盒模型 |
| A2 | `.preview-source--fill` | CSS 3 条规则、DOM 0 用 | **删除**这 3 条规则 | 死规则 |
| A3 | `.workpreview__bar` 分隔线 | `:has(+ .workpreview__switch[hidden])` 动态判断 | 改为 JS 在切换时给 `.workpreview` 设 `data-switch="on|off"`，CSS 用 `[data-switch="off"] .workpreview__bar{border-bottom:1px solid var(--line-1)}` | `:has()` 在这里承担布局判断，脆弱且不可测 |
| A4 | 右栏面板材质 | 背景透明、无边界 | `.workpreview{background:var(--color-surface-default);border-left:var(--line-w1) solid var(--line-1)}`；`__body` 背景回 `transparent` | 与左栏 `.worktoc` 同一套「rails 是面」的口径；四问：两个独立物 → 线 |
| A5 | `__empty` | `min-height:160;padding:24` | `min-height:calc(var(--space-8)*20)`（=160，走 token）、`padding:var(--space-24)` | 禁写死像素 |

**A 段验收**：`document.querySelectorAll('.pv-src').length === 57`；`.preview-source--fill` 计数 0；1440 整帧像素差 ≤ 2（除 A4 的 1px 边）。

### B · 布局与交互统一（动观感）

| # | 位置 | 现值 | 改为 | 依据 |
| :--- | :--- | :--- | :--- | :--- |
| B1 | 容器协议 | 16 种类名各写各的 | 引入唯一容器 `.pv` + 三个布局档：`.pv--single`（单件居中）、`.pv--stack`（纵排 `gap:var(--space-24)`）、`.pv--grid`（≤3 列，`gap:var(--space-16)`）。原 16 个类降级为「语义保留、不再承担布局」——布局只由 `.pv--*` 决定 | 一张卡只允许一种布局；现在同一个 gap 值在 16 处各写一遍 |
| B2 | 每卡源数量 | 0 / 1 / 2 / 3 / 5 / 10 | **每卡恰好 1 个 `.pv-src`**。多出来的（`tabs:10`、`notice:5`、`alert-dialog:5`、`motion:3`、8 张卡各 2）合并进同一个 `.pv` 内，用 `.pv--variant` 分组，由 `__switch` 切换 | 一个「预览」只能有一个入口 |
| B3 | `__switch` 显隐 | 只有 1 个且常 hidden | 当且仅当该卡 `.pv--variant` ≥ 2 时显示；pillbar 项由 variant 名生成（`default` / `pressed` / `focus`…）；选中态沿用 `pillbar` 12% 紫面 | 切换只在一处 |
| B4 | 第二套切换 | 卡底 `Theme preview` / `Board preview` 两个 `.btn--sm` | 移入 `__bar` 右侧（`Theme` / `Board` 两个 `btn--icon btn--sm` + `aria-label`），卡底删除 | 现在两个「preview」入口并列，用户无法判断哪个是切换预览 |
| B5 | 6 条逐卡 override | `.workpreview .type-row` / `.palette-*` ×5 | **删除**：由 B1 的 `.pv--stack` / `.pv--grid` 承担 | override 是「协议缺失」的补丁，协议建立后不该存在 |
| B6 | 卡内可见示意 | `icons`/`button`/`input`/`selection`/`slider`/`toggle`/`container` 的 `.atom-visual` 在卡内可见 **且**另有隐藏源 | 卡内只留一份：`.atom-visual` 保留（它是卡的「证件照」），隐藏源删掉 | 同一组件在卡内与右栏各画一次，右栏内容与卡内重复 |
| B7 | 交互 | 右栏切换需点 pillbar；窄屏靠抽屉 | 方向键 `↑↓` 在 `.pv--variant` 间切换、`Esc` 关抽屉（沿用 `workpreview` 现有关闭逻辑） | 键盘可达；现有 `aria-live="polite"` 已具备播报条件 |

**B 段验收**：`document.querySelectorAll('.card[id]:not(#palette):not(#workpreview-stage)')` 每张恰好 1 个 `.pv` 与 1 个 `.pv-src`；`.workpreview .type-row` 等 6 条 override 计数 0；`.pv--*` 只有 3 种值；卡底不再出现 `Theme preview` 文本按钮。

## 4. 验收断言（可测）

| 量 | 现在 | 目标 | 怎么量 |
| :--- | :--- | :--- | :--- |
| `.pv-src` 总数 | — | **31**（32 卡 − `palette` − `workpreview-stage`） | `querySelectorAll('.pv-src').length` |
| 每卡 `.pv` 数 | 0–3 不定 | 每卡 **1** | 逐卡 `querySelectorAll('.pv').length` |
| `.pv--*` 取值种类 | — | **3**（single/stack/grid） | 收集 `className` 去重 |
| 预览源数量极差 | 0–10 | **1** | 逐卡计数 |
| `.workpreview` 边界 | 透明无界 | `1px line-1` 左边界 | `getComputedStyle().borderLeftWidth === '1px'` |
| 右栏宽 | 424 | **424**（不变） | `getBoundingClientRect().width` |
| 窄屏抽屉 | 已有 | 不回归 | 1280/390 各测一次开合 |
| 整帧像素差（A 段） | — | **Δ ≤ 2** | 同视口 1440×1000 逐像素比对 |

## 5. 门禁

```bash
node tools/preflight.mjs
node tools/check-ui.mjs
node tools/check-contrast.mjs
node tools/check-conformance.mjs
node tools/changelog.mjs "R139 统一 Preview 协议"
```

目标：`preflight` **9/9 PASS**；未达写清哪项、为什么、是否新引入。

## 6. 不做

- 不改 `.worktoc`、`.topnav`、共用 scrim（R137 正在施工，冲突即停）。
- 不改 `design-system/components.css`（预览容器只活在文档站，不属于组件库）。
- 不把 `.pv` 做成组件库里的公开组件（它是文档站的排版协议，不是产品件）。
- 不改 `tweaks.html` / `house-app.html` 的预览。
- 不为「好看」重排卡片顺序或改任何 `.say` 文案。

## 7. 待决 OPEN

| # | 问题 | 默认 |
| :--- | :--- | :--- |
| OPEN-1 | `Theme preview` / `Board preview` 移入 `__bar` 后，卡底是否留一行文字链指过去 | 默认**不留**（bar 里已有） |
| OPEN-2 | `tabs` 卡有 10 个预览源，是否允许拆成「一条 variant 轴 × 3 变体」而不是 10 个 pill | 默认拆成 **3 变体**（pill/line/bar），与 §4.1.1 三级 tab 对齐 |
| OPEN-3 | 卡内 `.atom-visual` 与右栏源重复的 7 张卡，右栏是否直接复用 `.atom-visual`（删隐藏源） | 默认**复用**，删隐藏源 |

## 8. 执行回执（施工者填，**不改上文任何方案段**）

- 执行时间：
- 实际改动：
- 门禁回执：
- 证据：
- 遗留：
- 断言变更：

---

## §8 执行回执（施工者填）

### 8.1 A 段落码（2026-12-21）

| # | 落成 | 实测 |
| --- | --- | --- |
| A1 | 预览源在索引阶段统一打 `.pv-src`（保留原类名、DOM 顺序与数量不变，仍在 `display:none`） | `document.querySelectorAll('.pv-src').length === 57` ✅ |
| A2 | **未删**（工单事实有误，见 8.2-①） | `.preview-source--fill` DOM 0 处，但 `buildPreview` 运行时会给 `#hint-slot / .alert-dialog-demo > div / .notice-demo > div` 加这个类（页面里这三类选择器命中 **26 处**），规则不是死代码 |
| A3 | `:has(+ .workpreview__switch[hidden])` → `.workpreview[data-switch="off"] .workpreview__bar{border-bottom:…}`；JS 在初始化、`renderSwitch()`、`closePreview()` 三处写 `dataset.switch` | `document.styleSheets` 里已无 `:has(+ .workpreview__switch` 规则 ✅；初始 `data-switch="off"` ✅ |
| A4 | 右栏加 **1px `line-1` 左边线**（没加面，见 8.2-②） | `border-left:1px solid`、rail 仍 **424** 宽、左缘仍 992 ✅ |
| A5 | `__empty` 的 `160px / 24px` 换成 `calc(var(--space-8)*20)` / `var(--space-24)` | 视觉值等价 160 / 24，且不再出现两份重复声明 |

- 门禁：`node tools/sync-storybook-entry.mjs` + `node tools/preflight.mjs` → **PASS 9/9**（`storybook-ui.html@9c9316db`）。
- 证据：`preview/p4/r139-preview-a.png`（rail 左缘 2× 放大，BEFORE 无界 / AFTER 1px 边）。

### 8.2 工单事实更正（三处，均有实测）

1. **A2「`.preview-source--fill` 是死规则」不成立**：DOM 里 0 处只是因为它由 `buildPreview()` 在预览时动态加。删掉这 3 行（实际只有 **1** 条规则，不是 3 条），`notice`(5 源) / `alert-dialog`(5 源) / `hint` 的预览会从满宽塌成内容宽 —— 属于 A 段的「零视觉差」破功。**保留**，已在 A2 行写入理由。
2. **A4「rail 是面」按字面做会撞 UI-27**：`check-surface-radius` 报 *页面层面状元素必须有圆角*（424×725 的 `rgb(252,252,253)` 面）。给 rail 补 16 圆角又会把它读成「一张卡」，与 R115「rails 不用面、边界交给内容」的决定相抵。**取线不取面**：只留 1px 左边线，边界固定、不随栏高时有时无。
3. **§4 的「31 张卡各 1 个 `.pv-src`」应为 30**：32 张卡减 `palette`、`workpreview-stage` 后实测 **30** 张带预览源（57 个源）。
4. 另：`.workpreview__body` 的 `surface-default` 被 R115 `.workpreview__body{background:transparent}` 覆盖，所以「面板无材质」的判断在 computed 上成立；但补面同样会触发 UI-27，结论同上。

### 8.3 B 段：等拍板（见 §7 OPEN-1/2/3）

B1/B2/B6 是把 57 个源重排成 30 个 `.pv`（每卡 1 个），并删掉 7 张卡里与右栏重复的卡内可见件——这三条互相咬合，动手前必须先定 OPEN-1/2/3，否则返工面覆盖 30 张卡。

### 8.4 §7 OPEN 拍板结果（2026-12-21，用户逐条确认）

| OPEN | 用户结论 | 落地 |
| --- | --- | --- |
| OPEN-1（Theme/Board 入口） | **改名不搬家** | `Theme preview → Theme tokens`、`Board preview → Board tokens`（按钮 label、抽屉标题、Open/Close `aria-label` 共 6 处）；入口仍常驻 Colors 章节头，不放进只在选卡时才出现的右栏 |
| OPEN-2（tabs 收法） | **A 两级** | 一级 3 个变体 + 二级该变体的示例，见 8.5 |
| OPEN-3（.atom-visual 与状态板） | **两份都留** | 未删任何源：证件照只放 1 个基础样本，状态板继续供右栏完整矩阵 |

- 事实更正：工单说 tabs「10 个源平铺成 10 个 pill」不成立 —— 实测切换条本来就是 **3 个 pill（Pill / Line / Bar）**，每条只显示 **1 行**示例（`.workpreview__live` 子元素数 = 1）。真正缺的是「同一个变体里的另外 2 行在右栏看不到」，所以两级是**补可达**，不是收数量。

### 8.5 B3 落码：变体二级切换

- 结构：`#workpreview-subswitch`（`.workpreview__subswitch`）挂在 `#workpreview-switch` 之后；`STORIES.tabs` 改成 `rows:[…]`，Pill 3 行（Text / Icon / In-card）、Line 3 行（Rest / States / Overflow）、Bar 1 行（Dock，无二级）。
- 逻辑：`renderSwitch` 拆成 `paint()`（重画一级 aria、按当前变体建二级、`data-sub` 写 on/off、再 `buildPreview`），`storyRow()` 负责「变体 + 行」到具体源；`rowMemory` 按 `卡片@变体` 记住行选择；`closePreview` 复位 `subSwitch` 与 `data-sub`；`setActive` 不再二次 `showStory`。
- 视觉分层：一级沿用 12%/18% 底色（`.pillbar[data-variant=line]`），**二级只用文字 + 2px `--color-action-primary` 下划线**，并用 `#workpreview-subswitch …::before` 的 id 选择器压掉继承来的底色（只写类选择器时被 `.pillbar[data-variant=line] .pillbar__item[aria-selected=true]::before` 的 0,4,1 特异性盖掉）。
- 键盘：`previewArrowNav()` 同时绑一级与二级（←/→/↑/↓/Home/End + click）。
- 实测：`top:[Pill,Line,Bar]`、`sub:[Text,Icon,In-card]`（Text 选中，caption = `compact text · disabled + selected`）→ 点 Icon 后 `sub` 选中 Icon、caption = `md + icon 16 · selected memory` → 点 Bar 后 `subHidden:true`、caption = `Primary · selected`。
- 证据：`preview/p4/r139-preview-b3.png`（1440 昼 / 1440 夜 / 500 抽屉三格）。

### 8.6 未做（事实）

- B1/B2 全量（30 张卡统一 `.pv` 三布局、把 notice:5 / alert-dialog:5 / motion:3 的多源并成变体）未动；B5 的 6 条逐卡 override 未清；B6 按 8.4 结论无需动。
- 门禁：`storybook-ui.html@0c3c9b4a`，`preflight` 全部 PASS；`source` 项 note 由 16 → **17**（新增的 `#workpreview-subswitch` 覆盖规则计入 SS-1 备注，不阻断）。

## §8 执行回执 · B 段现状盘点（2026-12-21 · 实测，未动码）

### 先说三件已经不需要做/前提已过期

- **B4（卡底 `Theme preview` / `Board preview` 两个按钮）**：全站已无这两个按钮（`grep "Theme preview\|Board preview"` 0 命中）。现存的是**章头** `Theme tokens` / `Board tokens` 两枚 `.tweaks-entry`（`storybook-ui.html:1685`，在 `#foundations` 的 `chapter-subhead` 里，开的是颜色抽屉），与「切换预览」不是同一个对象，**不建议按 B4 搬动**。
- **B5（6 条逐卡 override）**：**已删净**（`.workpreview .type-row` / `.palette-*` 计数 **0**），R146 N7 时连同误删的 `.preview-source--fill` 一起收口。
- **B7（方向键在 variant 间切换）**：已具备 —— `renderSwitch()` 里对一级/二级 pillbar 都调 `previewArrowNav()`，`↑↓←→` / `Home` / `End` 全在；`Esc` 关抽屉沿用 `workpreview` 现有关闭逻辑。

### B 段实测底数（1440×900，`?boot=0`）

| 量 | 工单写的 | 实测 | 差在哪 |
| --- | --- | --- | --- |
| 容器类名（承载布局的） | 16 种 | **30 种组合** | 工单按「类」计，实际是「类组合 × 卡」：`DIV`(14) / `states`(5) / `pill-row`(5) / `pill-row.t2-row`(3) / `corner-row`(2) / `stat-demo`(2) / `menu-demo`(2) / `type-primitives` / `type-row` / `case-demo` / `rows` / `line-demo` / `edge-demo` / `light-demo` / `motion-tiers` / `motion-easing` / `motion-demo` / `material-demo` / `toggle-demo` / `rows.label-rows` / `badge-row--tones` / `badge-row--status` / `states.start` / `list-demo` / `item-card-demo` / `empty-state` / `notice-demo` / `phone.sheet-frame` / `alert-dialog-demo` / `boot--demo` |
| `.pv-src` 总数 | 57（A 段回执） | **57** | 一致 |
| 每卡源数分布 | 0–10 | **1:19 卡 / 2:8 卡 / 3:1 卡 / 5:2 卡 / 9:1 卡**（0 源卡 **0** 张，最大 9 不是 10） | 工单的 `tabs:10` 实为 **9**；无 0 源卡 |
| 卡数（排除 palette / stage） | 31 | **31** | 一致 |
| 要合并的富余源 | — | **26 个**（57 − 31） | 分布在 12 张卡：tabs 8 / notice 4 / alert-dialog 4 / motion 2 / type·corner·line·selection·badge·stat·icons 各 1 / menu 1 |
| 右栏 | 424 + 1px 边 | **424 / `border-left:1px`** | 一致（A4 保持） |
| `#workpreview-switch` 项 | 有变体时才显示 | 首屏 **0**（当前卡是 palette，无 stories） | 不是 bug：切到有多 story 的卡才渲染 |

### 为什么没有一把梭

B2 的字面要求是「每卡恰好 1 个 `.pv-src`」，但 `.pv-src` 现在是**每段 demo 本体**；要变 31 个，得把 B1 的 `.pv` 协议和预览引擎一起改：`buildPreview()` 现在按 story 的 selector 逐个搬 `source` 进 rail，改成「搬整块 `.pv`、再按 `.pv-var[data-story]` 切显隐」才成立。这是**引擎级改动 + 12 张卡的 DOM 重排**，和 B1/B6 是同一件事的三个面，不能只做一半（半做会出现「协议类在、引擎还按旧法搬」的分叉状态）。

### 建议分批（每批一停、报数字）

| 批 | 范围 | 内容 | 预估 |
| --- | --- | --- | --- |
| 1 | Input 6（button / input / selection / toggle / slider / tools） | 引擎：`buildPreview` 搬 `.pv`、按 `data-story` 切显隐；这 6 卡先接协议（其中 selection 有 2 源） | 0.5 天 |
| 2 | Container 6（container / list / item-card / stat / sheet / tabs） | tabs 9 源按 OPEN-2 收成 3 变体（pill / line / bar）；stat 2 源合并 | 0.5 天 |
| 3 | Navigation 3 + Feedback 6（含 notice 5 / alert-dialog 5 / motion 3） | 三张多源卡合并；`empty` / `splash` 走 `.pv--single` | 0.5 天 |
| 4 | Foundations 10（roles / type / case / space / corner / line / light / motion / alpha / material）+ B6 | 8 张 2 源卡合并；B6「`.atom-visual` 与隐藏源重复的 7 卡删隐藏源」在这一批一起做 | 0.4 天 |

每一批的验收沿用 §4：`.pv-src` 总数逐步 57 → 51 → 42 → 33 → **31**、每卡 `.pv` = 1、`.pv--*` 只 3 值、override 0（已达成）、`preflight` 9/9。**等拍板再动第一批**。

## §9 批 1 落码（2026-12-21 · Input 6 + 协议容器）

### 改法（三处）

1. **CSS**（`storybook-ui.html`，紧跟 `.preview-source-hidden`）：新增 `.pv` / `.pv--single` / `.pv--stack` / `.pv--grid`，三者当前都是 `display:contents`。**批 1 只做结构，不改观感**：卡内间距仍由原来的直接子级关系决定；批 2 起逐卡把间距交给 `.pv` 时才换 flex/grid。
2. **标记**：6 张卡的预览源各套一层 `<div class="pv pv--single" data-pv>`（`button` / `input` / `toggle` / `slider` / `tools`），`selection` 因 `#select-check` 与 `#select-radio` 中间隔着 `kicker`，用一个 `pv--stack` 容器把两对（kicker + demo）一起包住。
3. **索引**（`selectorsForCard` 之后那段）：`node.closest('[data-pv]')` 命中时，容器挂 `.pv-src`、demo 降为 `.pv-var`；未迁移的卡保持旧法（demo 直接 `.pv-src`）。**引擎未改**：`buildPreview()` 仍按 story selector 搬 `.pv-var` 节点，rail 行为与改前一致。

### 实测（1440×900 / 768×900，`?boot=still`）

| 量 | 改前 | 改后 |
| --- | --- | --- |
| `[data-pv]` | 0 | **6** |
| `.pv-src` | 57 | **56**（7 个 demo 收成 6 个容器） |
| `.pv-var` | 0 | **7** |
| 每卡 `.pv`（6 张已迁卡） | — | **各 1** |
| `docH` @1440 | 12,521 | **12,521** |
| 768 卡高 withWrap / noWrap | — | button 709/709 · input 368/368 · selection 599/599 · toggle 405/405 · slider 414/414 · tools 305/305 → **完全一致** |
| rail 内已迁卡渲染 | — | selection：`.pv-var` 1 个（`#select-check`）、154×375 |
| `check-dom-balance` | 0 | **0** |
| `preflight` | PASS 9/9 | **PASS 9/9** |

### 探针死路（新增，别再试）

- **headless 里靠 scroll 驱动 `setActive` 不可靠**：`scrollIntoView` + 手派 `scroll`、`location.hash` 直开、toc 点击三种都试过，`spyHold`（900ms）+ 平滑滚动 + `content-visibility` 三重叠加，同一份页面每次结果都不一样（selection 有时出、有时 0）。**验收 rail 别用 scroll 探针**，只能靠「已迁卡在 rail 里渲染成功」这一条单例证据 + 结构等价（容器 `display:contents`、节点原样）。

---

## 批 2 · 组盒在画布里成真（2026-12-21 晚）

**结论：结构改了，33 张卡零视觉差**（高度逐张与改前一致，`docH` 12,526 不变）。

### 问题（实测）

| # | 事实 | 读数 |
| --- | --- | --- |
| 1 | `.pv` 全家 `display:contents` | DOM 有组、布局无盒 → 组/块两级不存在 |
| 2 | 三阶间距只剩一阶 | 33 张卡 `.workpreview__live` `gap` 全是 **32**；`--pv-block`(16) / `--pv-line`(8) 只被个别 `#id` 补丁零星引用 |
| 3 | 投影丢组 | `buildPreview` 只把叶子 demo（`.pv-var`）搬进新 `.live`，**组容器不搬** → 组间 32 与块内 16 读不出层级 |
| 4 | `--pv-pad` 无消费点 | `var(--space-24)` 定义在 1217 行，全文件无人引用；舞台内距其实由 `.panel--trail` 的 `--preview-pad:24px` 提供 → 同一份 24 写两处，属第二套间距表 |
| 5 | 逐标本补丁 | `#workpreview-stage …` **42 条**，靠 `#id` 挨个改窄版 |

### 改动（3 处，storybook-ui.html）

1. 删 `--pv-pad`，保留 `--pv-group/--pv-block/--pv-line`，注释写明舞台内距只认 `--preview-pad`。
2. `.pv` 在卡体内保持 `display:contents`；**只在舞台里成真**：`#workpreview-stage .pv{display:flex;gap:var(--pv-block,16px)}`（`--single`/`--stack` 同列向，`--grid` 用 `auto-fit` 等分）。
3. `buildPreview` 按 `data-pv` 归组：同一组进同一个 `.pv` 壳（只建壳，不搬原容器，事件与 id 留在卡里），组间仍由 `.live` 的 32 给。

### 两条守恒规则（改完才发现的副作用，已修）

| 副作用 | 实测 | 处置 |
| --- | --- | --- |
| demo 不再是 `.live` 直系子级 → 卡体边距漏进舞台 | `toggle 192 → 206`（`.toggle-demo{margin-top:14}`） | 加 `#workpreview-stage .pv > *{margin-block:0}`（画布给间距，子项不带外边距） |
| 卡体内 `.pv` 若也成真 → demo 被搬走后留空壳 | 每卡 +16，`docH 12,526 → 12,606` | 卡体保持 `contents`（只改投影一侧），实测归零 |

### 验收（1440 · 33 张卡逐张点开）

| 量 | 改前 | 改后 |
| --- | --- | --- |
| 33 张卡舞台高度 | — | **与改前逐张一致，diff 0** |
| `docH` | 12,526 | **12,526** |
| 横向溢出（`scrollWidth - clientWidth`） | 0 | **0 / 33** |
| 有组壳的卡 | 0 | **6**（button / input / selection / toggle / slider / tools） |
| 组内 gap / 组间 gap | —（只有 32） | **16 / 32** |
| `#workpreview-stage` 补丁条数 | 42 | **47**（42 + 新增 5 条组盒规则，未删旧补丁） |

### 过程中的事故（如实记）

第一次替换用的切片范围过大，误删了 **R168 窄栏补丁整段**（type-row / motion-tier / alpha `.states` / selection / pidbar 横滚 / `.pv-var` min-width）与 `.preview-source--fill` 规则。33 卡回归时 `tools 228 → 106` 暴露了它（`.states` 掉了 grid）。已按原文逐条恢复，复查 `#workpreview-stage` 规则数 42→47 与实测高度全等，确认无残留丢失。

### 下一步（批 3）

42 条 `#workpreview-stage XXX` → 容器查询（`.pv-src{container-type:inline-size}` + `@container (max-width:400px)`），规则回 `components.css`（L2），页面归零补丁；批 4 再按 `pv--single/stack/grid/scene` 四类归组。
