# R106a · 待办第 1 组：Alert Dialog + Empty State（提案）

> 编号：R106a ｜ 状态：**被 R108 取代** ｜ 日期：2026-12-20 ｜ 分支：`design-tweaks`

> 编号唯一化：**R106a**（原始编号 R106 同日有 2 份；同组：R106b-tweaks-ui.md）。索引见 `notes/INDEX.md`。

> 依据 R101 新规范（D1 圆角方形非 pill / D3 材质三通道 / D11 Day 主态）、R103 表面阶梯、R105 W1 近白。
> 本文只定规格，**未改代码**。图：`/tmp/r106.png`（420 宽，4 tone + 2 变体）。

## 1. 先说两个现存缺陷（都有实测）

1. **主按钮等于隐形**。`components.css` 里 `.alert-dialog__actions .btn:not([aria-pressed="true"]){--face:var(--color-surface-sunken)}` 会把 `.btn--primary` 的面一起改回 sunken，而 `.btn--primary` 的字色是 `--color-text-on-action`（cream）。实测计算值 `--face = #EAE8EE`，cream 压在上面 **1.14:1**。Add an object 弹窗里的「Choose a photo」就是这个状态。
2. **弹窗仍是像素立体**。`.alert-dialog` 还用 `clip-path:var(--cut-corner)` + `filter:drop-shadow(4px 4px 0 …)` + 两条 inset edge，属 P1 已弃用的切角/硬投影，与 D1/D3 直接冲突。
3. 附带：`.empty-state` 用 `surface-sunken` 整块铺底（屏上就是一块灰紫），无图标座、无宽度约束，`glyph` 24px 无底色。

## 2. Alert Dialog 规格

### 2.1 结构分层

```
.alert-dialog__scrim      全屏遮罩
└ .alert-dialog           L3 面
  ├ [.alert-dialog__media]   可选，120 高，顶部圆角
  ├ .alert-dialog__body
  │ ├ [.alert-dialog__badge] 可选 40×40
  │ ├ [.alert-dialog__meta]  可选，mono 11
  │ ├ .alert-dialog__title
  │ └ .alert-dialog__text
  ├ .alert-dialog__actions
  └ [.alert-dialog__close]   可选 32×32
```

### 2.2 数值

| 项 | 值 | 说明 |
|---|---|---|
| 宽 | `min(calc(100vw - 48px), 320px)` | 375 屏两侧留 24 |
| 圆角 | 20 | 不用 pill；media 顶角 20/20/0/0 |
| 面 | `surface-overlay` | L3；不再 `overlay 88% + default` 混色 |
| 边 | `0 0 0 1px var(--line-2)` | 近白底上必须靠边线立住（3.15:1 对页） |
| 影 | `0 8px 24px rgb(0 0 0 / .12)` | 删 `filter:drop-shadow` 与全部 inset edge |
| 内距 | body `20 20 12`，actions `8 20 20` | |
| 间距 | body gap 10，actions gap 12 | |
| media | 高 120，`surface-sunken`，1px 下边 `line-2` | 删 4px 内影 |
| badge | 40×40，r12，accent 12% 底，图标 22 | tone 只染 badge，不染面 |
| title | display 20 / 700 / 1.2，最多 2 行 | 现为 mono 17，太小 |
| text | 13 / 1.55 / secondary，最多 3 行，超出滚动（`max-height:4.65em`） | |
| meta | mono 11 / secondary | |
| close | 32×32，r10，右上 14，命中区 44 | hover 面 `sunken` |
| 按钮 | 主 = `.btn--primary`，次 = `.btn--secondary` | **删掉 `--face:sunken` 那条 hack** |
| `<480` | actions 变 `column`，主在上、次在下，全宽 | 现在是 `column-reverse`（主在下），改掉 |
| scrim | 昼 `ink-950 40%`，夜同值 40% | 不用 `overlay×alpha`（亮底会白雾） |
| 动效 | 进 160ms：opacity 0→1 + translateY 8→0；出 120ms 只淡 | `cubic-bezier(.2,.8,.2,1)` |

### 2.3 tone

| tone | accent | 用途 |
|---|---|---|
| info | `feedback-info` | 说明/引导（Add an object） |
| success | `feedback-success` | 完成确认 |
| warning | `feedback-warning` | 到期/额度 |
| danger | `feedback-danger` | 破坏性操作；主按钮面 = `feedback-danger`，字 `sand-50`（8.1:1） |

tone 只影响 badge 底与图标色 + danger 的主按钮面，不染 title/text/边。

### 2.4 行为与 a11y

- `role="alertdialog" aria-modal="true"`，`aria-labelledby` 指向 title，`aria-describedby` 指向 text。
- 打开时焦点落在**次按钮**（破坏性场景绝不让焦点落在危险键）；Tab 在弹窗内循环；Esc 关闭仅当 `dismissible`。
- scrim 点击关闭仅当 `dismissible`；不可关闭时不响应。
- 关闭后焦点回到触发元素。

## 3. Empty State 规格

### 3.1 两个变体

| 变体 | 场景 | 内距 | 图标座 | 标题 | 正文 | 最小高 |
|---|---|---|---|---|---|---|
| page（默认） | 整页/整区为空 | 32 24 | 48×48 r12 | 16 / 700 display | 13 / 1.5 secondary，max 30em | 240 |
| inline（`--inline`） | 卡片/列表内空 | 24 16 | 40×40 r10 | 14 / 700 display | 12 / 1.5 secondary | 160 |

- 图标座：`color-mix(action-primary 10%, transparent)`，图标 22（inline 20），色 `action-primary`。
- 背景透明（不再整块 `surface-sunken`）；需要块感时由父容器给面，`inline` 才带 16 圆角 + `sunken` 底。
- 可选动作：只允许一个 `.btn--secondary.btn--sm`，文案是动词短语（"Add an object"），不写 "OK"。
- 文案：标题小写、句末不加句号；正文一句，≤ 2 行。
- 垂直居中于容器，不撑满视口。

## 4. 验收数值

| 检查 | 目标 |
|---|---|
| title 20px 在 320 宽内 | ≤ 2 行不截断（英文 26 字符 / 中文 16 字） |
| body padding | 计算值 20 / 20 / 12 |
| actions gap | 12；375 屏仍是横排 |
| 主按钮：cream on violet-700 | 8.10 |
| 次按钮：text-primary on overlay | 15.7 |
| danger 主按钮：sand-50 on rose-600 | 5.47 |
| 边线：`line-2` 对卡 | 2.0（装饰，允许） |
| scrim 下的正文 | 无白雾：scrim 只能是 ink 系 |
| 弹窗最大高 | `min(90vh, 640px)`，超出正文区滚动 |
| Empty page 内距 | 32/24，图标座 48，标题 16 |

## 5. 命名与 HIG 对照（回答「是否全部按 HIG 命名」）

**不是。** 现有 22 个公开组件里，约 8 个能对上 HIG 词，其余是自造或混用。

| 现名 | HIG 对应 | 判定 |
|---|---|---|
| `.alert-dialog` | Alert | ≈ 对上（本件含 media，属扩展） |
| `.sheet` | Sheet（iPad 模态）/ Action Sheet（iOS 动作） | ⚠ 混 |
| `.menu`（+`--sheet`/`--context`） | Menu / Popover / Action Sheet | ⚠ 三词混用一个类 |
| `.list` / `.list--boxed` | List（Grouped / Inset Grouped） | ✓ |
| `.toggle` | Toggle（iOS 又名 Switch） | ✓ |
| `.slider` | Slider | ✓ |
| `.badge` | Badge | ✓ |
| `.tag` | 无（Material: Chip） | ✗ 自造 |
| `.field` | Text Field | ✓ |
| `.choice` | 无父名（Checkbox / Radio Button） | ✗ 自造父类 |
| `.pillbar` | Segmented Control + Tab Bar | ⚠ 两个 HIG 件合体 |
| `.tabbar` | Tab Bar | ✓ |
| `.notice` | 无（Web: Alert/Banner；Material: Message） | ✗ 自造 |
| `.hint` | Tooltip / Popover | ⚠ 混 |
| `.ctx` | Context Menu（实为锚定 Popover） | ⚠ 名不符实 |
| `.plate` | 无（Grouped container） | ✗ 自造 |
| `.stat` / `.meter` | Gauge / Progress Indicator | ⚠ 混 |
| `.loader` | Activity Indicator | ✓（概念） |
| `.homebar` | Home Indicator | ✓ |
| `.nav` | Navigation Bar / Large Title | ✓ |
| `.empty-state` | 无（Material: Empty state） | ✗ 自造 |
| `.rule` | Separator | ✓ |
| `.item-card` | 无（Apple 用 Collection/Grouped） | ⚠ |
| `.tab-add` | Toolbar Button / FAB | ⚠ |

**建议：不整体改名。** 理由：`components.css` 1465 行、四页 + storybook + spec 全在引用，改名是纯噪音；而且 HIG 是 Apple 原生控件规范，不是 web 组件库标准，生搬会造出第二套词。

改走双轨：

- **代码层**：类名冻结，现有名字继续用。
- **规范层**：`design-spec.md` 每个组件加一列 `HIG`（上表第三列），给设计与工程一个共同语汇。
- **新件**：直接用 HIG 名词（Empty state 例外，业界通用），新做的三件按此定名：`alert`（保留 `.alert-dialog` 别名）、`empty-state`、`segmented`（若将来拆 `pillbar`）。

## 6. 待决策

- **OPEN-17**：`.alert-dialog` 是否改名 `.alert`（保留旧类名做别名）？建议保留，别名不加。
- **OPEN-18**：`<480` 按钮堆叠顺序改成「主在上」，会与现有「主在下」相反，需要确认手感。
- **OPEN-19**：title 用 display（Doto 20/700）还是 mono 15？现在实拍 20px Doto 略偏「机械」，但符合品牌。
- **OPEN-20**：Empty 是否保留 `surface-sunken` 块底（现在整块灰紫）？建议默认透明，只有 inline 带底。
