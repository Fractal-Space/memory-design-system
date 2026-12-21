# R178b · Panel 收边 + 晋升为组件标本 · 工单

> 状态：**已落码** ｜ 日期：2026-12-21 ｜ 分支：`design-tweaks`
> 影响文件：`storybook-ui.html`（CSS 3 处 + 新组件卡 + PREVIEW 注册）；`index.html`（重出）｜ 是否改码：**是**（已落）
> 上游：R167（两栏合并成 `.panel`）· R162/R159（常驻列圆角归零，W2 门禁）
> 编号：已在 `notes/INDEX.md` 领号。**同日撞号**：`R178-material-reference-audit.md`（21:22:16）先落盘占 R178，本单 21:37:57 后落，按「同日同号加 a/b/c」改 **R178b**。

## 0. 复制即用 prompt

```text
【流转】本单已落码，仅存查阅与回退依据。

在 /Users/d502/Desktop/apg/roomful（macOS，Bash，分支 design-tweaks）复核 notes/R178b-panel-radius.md。

只改：storybook-ui.html 的 `.panel--lead` / `.panel--trail` 基础圆角、@media(min-width:1360px) 归零、`#panel` 卡片与 `.panel-demo*`
禁改：house-app.html；.panel 的壳职责（吸顶 / 栏高 / 单一滚动容器）；W2 的「常驻右栏 0/0」断言

不 commit、不 push、不建子 agent（COLLAB §0.2）；不操控用户浏览器；截图后台 headless（临时 profile，结束删除）。
```

## 1. 一句话

全站扫了一遍"有面却没圆角"的元素，只剩两种：左右两根栏，和它们的抽屉态。常驻态的 0 是 R162 刻意决定（"读作列不是框"，W2 钉死），不能动；**抽屉态的直角是漏的**——浮层贴边滑出却方角收边，与卡片、按钮两套语汇。补齐抽屉态圆角，并把 `.panel` 这个"已经是组件、却没进文档站"的东西补成标本。

## 2. 事实（实测）

扫描口径：非 transparent 背景或 background-image 或任一 border，面积 ≥16×8，四角均 0，排除页面底 / 全宽细线 / clip-path。

| 页面 | 四角为 0 的面 | 判定 |
| --- | --- | --- |
| `house-app` home/memory/me | `main.stage` 376×812 白 | 屏幕底，不该圆 |
| `house-app` memory/me | `.page-scrim` 376×132 渐变 | 全宽渐隐，不是面 |
| `storybook` @1440 | `nav.topnav` 1440×57 白 | 站级通栏，保留 |
| `storybook` @1440 | `#worktoc` 200×725 / `#workpreview` 424×725 | 常驻列 = R162 决定为 0 |
| `storybook` ≤1359 | 两栏变抽屉浮层 | **直角是漏的** |

`.panel` 本身在 R167 已是组件（7 个部件），但文档站 33 张卡里没有它 —— 属"用了组件却没标本"。

## 3. 施工（已落）

| # | 位置 | 改前 | 改后 | 依据 |
| --- | --- | --- | --- | --- |
| A1 | `.panel--lead` | 只有面 + 右边线 | 加 `border-radius:var(--radius-16)` | 抽屉态浮层要收边 |
| A2 | `.panel--trail` | 只有面 + 左边线 | 同上 | 同上 |
| A3 | `@media(min-width:1360px)` `.workbench > .panel` 后 | 左栏无归零，右栏在 1419 段归零 | 补 `.shell.workbench > .panel--lead{border-radius:0}` | 常驻两栏必须同一种收边，否则一圆一方 |
| B1 | components 区 | 无 panel 卡 | 新增 `<article class="card span-12" id="panel">`，两个态上下排（Rooms 3 行 / Preview 1 样本） | 组件必须有标本（记忆硬规则） |
| B2 | `PREVIEW` 表 | 无 | `panel:{stories:[{label:'Rails',of:['.panel-demo-row']}]}` | 文档站每张卡都要能进右栏，否则 W4 失败 |

B1 的两处妥协：
- 演示**不做左右并排**：本页 demo 统一搬进右栏，可用宽 376；200 + 16 + 剩余只剩 160，栏头会被截。改上下排。
- 栏头文案用 `Rooms` 不用 `Contents`：`Contents` 在 `i18n/messages.js` 的 en 词条里，触发 UI-23（标题不得进翻译表）。

## 4. 可测断言

1. `#workpreview` 在 1440 下 `borderTopLeftRadius === 0 && borderBottomLeftRadius === 0`（W2 不变）
2. `#worktoc` 在 1440 下同样为 0
3. `<1360` 时两栏作为抽屉，靠内两侧圆角 = 16px
4. `#panel` 卡进目录（第 31 位）、进 PREVIEW、`context` 以 Panel 开头、舞台节点归属该卡
5. `preflight` 11/11 PASS；卡片数 32 → 33

## 5. 门禁目标值

`node tools/preflight.mjs` → 11/11；`check-workbench` W1–W4 全绿且扫到 33 张卡。

## 6. 不做

- 不动常驻列圆角（R162 已定；W2 钉死 0/0）
- 不动 `nav.topnav`（站级通栏，圆角化要改 sticky 与 `--sb-top`，属另一件事）
- 不给 panel 加影（壳用面差，卡才用影）
- 不改 `.panel` 的壳职责（吸顶 / 栏高 / 单一滚动容器）
- 不改 house-app（APP 内没有 panel）

## 7. 待决 OPEN

- **OPEN-33**：顶栏要不要也收边成浮条？现在 1440×57 通栏直角，与 hero/卡/按钮的圆角语汇不同。收边需同步改 sticky 顶距、`--sb-top`、`border-bottom`；判定为独立议题，不在本单。
- **OPEN-34**：`.panel` 的 `--lead / --trail` 现在只差"面 / 边在哪侧 / 内距"三件，是否把 `--panel-surface` 也收进一个 tone 键（`panel--tone="sunken"` 之类），避免第三态再开一个修饰类。

## 8. 执行回执

| 日期 | 执行者 | 结果 |
| --- | --- | --- |
| 2026-12-21 | 助手 | A1–A3、B1–B2 落码。`preflight` 11/11 PASS；`check-workbench` 33 张卡 W1–W4 全绿（toc 200 / main 720 / rail 424，右栏 radius 0/0）。证据：`preview/p2/panel-component.png`（1440，panel 卡 + 右栏双态）。 |

过程中被门禁拦下两次，均属真问题：`W3/W4` 因新卡未注册 PREVIEW 而失败；`UI-23` 因栏头写 `Contents` 触发标题进翻译表。两次都已按规范改，没有放宽断言。
