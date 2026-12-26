# R193 · House APP 收口复核（R191 / R192 已落码，交执行者独立验）

> 状态：**已复核（零改码）**：双态 / 键盘 / 样张三件签收，812 档几何命中；700/568 档卡「舞台固定 812 vs 跟随视口」口径，待 Designer 拍板（见 §6.1） ｜ 日期：2026-12-21 ｜ 分支：`design-tweaks`
> 上游：R191（App 执行单，A1/A2/A3/B/C/D 已全部落码）、R192（DS 前置二件，已落码）
> 是否改码：**默认不改**；仅当复验发现偏差时按本节 §4 处置，改动面最小化
> 位次：本单在 R191 之后、R185 批次之前

## 0. 复制即用 prompt

```text
【流转】Designer 已把 R191 的 A3/B/C/D 与 R192 的 A/B 全部落码（见 notes/R191-house-app-exec.md §9、notes/R192-...md §8）。你是 House APP 执行者，本单只做独立复验 + 补测，默认不改码。

在 /Users/d502/Desktop/apg/roomful（macOS，Bash，分支 design-tweaks）执行 notes/R193-house-app-closeout-check.md。

只读：house-app.html、design-system/components.css、design-system/palette-grid.js、storybook-ui.html。
禁改：tokens.css 任何键值；不改 Designer 已落的「template + L3 脚本」写法；不动 storybook 的 pillbar（属另单）；不改组件观感。
禁：commit / push / 建子 agent / 操控用户 Chrome 或 Safari；截图与探针只后台 headless，独立 profile，跑完删。

必须补测的三件（Designer 的 headless 做不到）：
1. 真 380 宽三档：CDP Emulation.setDeviceMetricsOverride 设 380×812 / 380×700 / 380×568，
   量 #palette-popup .sheet__panel 的 top / height、.sheet__body 的 height，
   对表 R190 基线：812 → 45 / 674 / 768；700 → 101 / 563 / 656；568 → 167 / 432 / 524（±1px）。
2. 昼 / 夜双态各出一张抽屉截图，确认 light 下抽屉不是深色、圆角与上沿与迁移前一致。
3. storybook #sheet 卡的「Sheet · full」样张：panel 满高、内部可滚、无内容溢出、圆角正常。

每步结束报数字；有偏差先停下报差异，不要自行改 Designer 的写法。
```

## 1. 一句话

Designer 已经把 R191 / R192 六段落完、门禁 11/11、SS-1 的 house 三条清零；本单让执行者独立复验，重点补 Designer 环境做不到的三项测量（真 380 宽几何、双态视觉、样张滚动），确认能签收。

## 2. 已落事实（施工者核对用，别重做）

| 段 | 落点 | 现状 |
| --- | --- | --- |
| A1 | `house-app.html` `.toolbox` | `--toolbox-gap:2px` + `gap:var(--toolbox-gap)` + 配平注释 |
| A2 | `house-app.html` `@media(max-width:380px)` | `.toolbox .glyph svg{width/height:calc(var(--size-icon) - var(--space-4))}` = 24−4 = 20 |
| A3 | `house-app.html` `.pal-more .glyph` | `width/height:1em`（随 `--type-micro`=12px） |
| B | `house-app.html` `#palette-popup` | 抽屉根 `data-size="full"`；三条页面尺寸覆盖已删，只留注释 |
| C | `house-app.html` | `buildGroups()` 已删；`<template id="pal-group-tpl">` 静态骨架 + `renderGroups(box)` 调 `paletteGrid.render(...)`；脚本接在 `pill-tab.js` 之后 |
| D | `design-system/palette-grid.js` | `makeSwatch()` 设 `aria-pressed` 与 `is-sel`，click + Enter/Space（`preventDefault`） |
| R192-A | `design-system/components.css` `.sheet` 段末 | 三条 `.sheet[data-size="full"]` 规则（overflow / body / panel） |
| R192-A2 | `storybook-ui.html` `#sheet` 卡 | `.sheet-frame--full` 样张 + `PREVIEW` 表 `Sheet · full` 条目 |

**Designer 已验（同一环境）**：preflight 11/11 PASS；`check-single-source` 8 open → **5 open**（house 3 条清零，剩 5 条全在 storybook pillbar）；同 vp 下 panel/body/popup 几何与改前逐值相同（可滚量 926 不变）；色块 20 个、`aria-pressed` 20/20 带属性；`window.paletteGrid = object`；控制台 0 error。

## 3. 复验清单

1. **真 380 三档几何**（必须 CDP，headless `--window-size` 压不到 380）：见 §0 第 1 条的表值。
2. **昼 / 夜双态**：`document.documentElement.dataset.mode` 切 `day` / `night`，抽屉各截一张；确认 light 抽屉底不是深色、上沿与圆角与 R190 一致。
3. **键盘全链路**：Tab 进抽屉 → 焦点在第一个色块 → Enter 换色 → `aria-pressed="true"` 恰好 1 个、`is-sel` 同步 → 方向/滚动不被打断。
4. **storybook 样张**：`#sheet-demo-full` 的 panel 满高、`scrollHeight > clientHeight`、滚到底无溢出、`.menu__cancel` 仍贴底可见。
5. **入口两条**：`house-app.html` 正常路径点 FAB 开抽屉，与 `?palette=1` 直开，控制台都 0 error。
6. **门禁**：`node tools/preflight.mjs` 11/11 PASS；`check-single-source` 5 open（house 0）。

## 4. 发现偏差时怎么处置

- **几何偏差 ≤1px**：记数，不算缺陷。
- **几何偏差 >1px**：停，报「哪个量 / 改前值 / 现值 / 视口」，不要自己改 `.sheet` 变体或模板写法。
- **视觉偏差**（圆角、上沿、抽屉底色、样张溢出）：停，报截图与数值，交 Designer 判。
- **控制台报错**：贴首条错误全文，停。

## 5. 不做清单

- 不改 R192 的 `.sheet` 变体声明，不改 `palette-grid.js` 的模板克隆方案（`menu__group` 必须留在静态标记里，改了 SS-1 `[build]` 会回来）。
- 不新增 token、不动 `tokens.css`、不给 `.pal-more .glyph` 补 `--size-icon-xs`。
- 不动 storybook 的 pillbar 脚本（另单）、不动 `tweaks.html`。
- 不把 `renderPalette()` 里的 `industrialMode` 分支改掉（review/board 态走右侧栏是既有行为）。

## 6. 回执

```text
R193 回执 · 2026-12-21
三档几何：812 → 44(舞台内/视口同) / 674 / 768；700 → 44(舞台内) / −12(视口) / 674 / 768；568 → 44 / −78 / 674 / 768
          （812 命中基线 ±1；700/568 高度不缩，见 §6.1 口径差异）
双态：昼 ok（panel 白 rgb(255,255,255)、上沿 device y=88 与 R191 批次逐像素同位置、圆角 20 20 0 0）；夜 ok（rgb(33,27,48)，同 y=88）
键盘：Tab 第 19 键进第一个色块（k），共 20 个色块可达；pressed 可见面恰 1（document 级 2，为未显示的 #palette-groups-side 镜像）
样张：panel 满高（frame 375×360 → sheet 314 / body 314 / panel 226）；scrollHeight−clientHeight=262；无横溢
门禁：preflight 11/11 PASS；source 5 open / 16 note；house 0 error / 0 warn
控制台：0 error（house ?palette=1 与 storybook 全程）
未决：① 三档几何口径（舞台固定 812 vs 跟随视口）；② 基线 101/167 两个「顶」的来源；③ 568 视口抽屉底部被切 28px；④ 样张舞台 360 是否要手机尺寸
```

### 6.1 三档几何：口径差异（**停，未改码**）

真 380 宽（`Emulation.setDeviceMetricsOverride` 380×dpr2，抽屉打开等 380ms）：

| 视口高 | 舞台顶 | 舞台高 | panel 顶（舞台内 / 视口） | panel 高 | body 高 | R190 基线 |
| --- | --- | --- | --- | --- | --- | --- |
| 812 | 0 | 812 | **44 / 44** | **674** | **768** | 45 / 674 / 768 |
| 700 | −56 | 812 | **44 / −12** | **674** | **768** | 101 / 563 / 656 |
| 568 | −122 | 812 | **44 / −78** | **674** | **768** | 167 / 432 / 524 |

- 812 档对表命中（高度逐值相等，顶 Δ1，已知）。
- 700/568 档的高度**不随视口缩**：`--size-stage-height: 812px` 是固定 token，页面无 `svh` / 无 `max-height` 媒体查询（`design-system/tokens.css:123`、`house-app.html` grep `svh|max-height` 无命中），所以舞台恒 812、垂直居中后上下溢出，抽屉跟着舞台走，`panel 顶（舞台内）恒 44`、`panel 674 / body 768` 恒定。
- 基线 563/656、432/524 在 R191 是用**覆写 `--size-stage-height`**（舞台＝视口高）复现的，不是真视口。
- 基线 101/167 两个「顶」在本模型里**不可复现**：view 顶实测 −12 / −78，舞台内恒 44。两值恰好等于 `45 + (812 − H) / 2`（101=45+56、167=45+122），像是「舞台在视口里居中」被反向记账的产物。**请 Designer 判口径**：(a) 舞台固定 812（现状，几何与视口无关）；(b) 舞台跟随视口（需加 `svh` 或媒体查询，本单不改）。
- 顺带实证一个真实风险：568 视口下 `panel 底 = −78 + 674 = 596 > 568`，`.sheet[data-size="full"]{overflow:hidden}` 且 `docH 568` 无页滚 → 抽屉最底部（编辑器 + Cancel）约 **28px 被切且不可达**。380×568 是 SE 级尺寸，是否兜底由 Designer 定。

### 6.2 双态：ok

真入口 `?palette=1`（`openPalette()` 全仓唯一调用点 `house-app.html:3098`），380×812 dpr2：

- 昼：panel 底 `rgb(255,255,255)`，上沿 device **y=88**（css 44），圆角 `20 20 0 0`（`--radius-panel`）。与 R191 批次 `preview/p2/palette-day.png` 的上沿 y=88 **同位置**。
- 夜：panel 底 `rgb(33,27,48)`，同 y=88 起步，圆角同；`preview/p2/palette-night.png` 同点同色。
- light 下抽屉是白面，不是深面 ✓；scrim 只在上沿之上。

### 6.3 键盘全链路：ok（含一处口径提醒）

- Tab 顺序：16 个 `.pal-preset` → 2 个 `.btn`（randomize / export）→ **第 19 键**进第一个 `.pal-swatch`（`data-key=k`）→ 依次 `s / n / N / m / W / S / q / c / a …`，20 个色块全可达。
- `Enter` 选中：`aria-pressed` 与 `is-sel` 同步；`Space` 选中下一个且 panel `scrollTop` **378 → 378**（`preventDefault` 生效，没把面板滚走）。
- **口径提醒**：document 级 `aria-pressed="true"` 计到 **2**，因为 `#palette-groups-side` 镜像副本也渲染 20 个 swatch（`offsetParent=null`、0×0、不显示，380 下不可点）；**可见面上恰好 1 个**。R191 D 段「恰 1 个」按「可见容器内」读才成立，别按 `${document}` 全量断言。

### 6.4 storybook「Sheet · full」样张：ok

1440×960 dpr2，Contents → Sheet 卡 → rail（源被搬进 `.pv` 后测量）：

- frame **375×360**；sheet 从 frame 顶 **+45** 起、高 **314**；body **314**（＝sheet 满高，`height:100%` 生效）；panel **+45** 起、高 **226**、`flex:1 1 auto`、`min-height:0`、`overflow-y:auto`；圆角 `20 20 0 0`。
- `scrollHeight 488 / clientHeight 226` → 可滚 **262**；滚到底 262/262，Cancel 完整在框内（底距 frame **35px**）；`scrollWidth − clientWidth = 0`，无横溢。
- 说明：`.sheet-frame--full` 没有独立高度规则（`storybook-ui.html:550` 只有 `.sheet-frame{height:360px}`），所以「满高」是满 360 框，不是满 812。若要手机尺寸样张，另开一条（本单不改）。

### 6.5 入口与门禁

- `?palette=1`：`hidden=false`、`dataset.open="true"`、16 preset + 20 swatch、焦点落 `#palette-popup`、**0 error**。
- 单上「点 FAB 开抽屉」不成立：`.tab-add` 绑的是 `openTools`→`openAdd`（加号弹窗，`house-app.html:2760`），`openPalette()` 只有 `?palette=1` 一处调用。属工单口径错误，**未改码**。
- 门禁：`preflight` **11/11 PASS**（中途 3 次 FAIL 全是中间态：两轮 `doc` 探针启动失败 / `radius` 探针崩 / 我的探针 Chrome 与磁盘争用，单跑 `check-doc` **0 error** 后复跑全绿）；`check-single-source` **5 open / 16 note**；`check-house` **0/0**。
- 指纹：`tokens@f980c618`、`components@2791db59`、`icons@57269dcc`、`storybook@8c40c3ae`、`tweaks@33abba5b`、`house@4415015c`（house 与 Designer 交付值一致 —— 本线未改任何码）。
- 证据：`preview/p2/r193-drawer-day.png`、`r193-drawer-night.png`、`r193-sb-sheet-full.png`（皆后台 headless dpr2）。

### 6.6 结论

四件（几何 / 双态 / 键盘 / 样张）里 **三件签收**（双态、键盘、样张），几何的 812 档签收、700/568 档卡在「舞台固定 812 vs 跟随视口」的口径上，等 Designer 拍板再决定要不要加 `svh`/媒体查询。本单零改码。
