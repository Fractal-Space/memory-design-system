# R114b · 顶栏设计 + 白天/夜间切换

> 编号：R114b ｜ 状态：**已落码** ｜ 日期：2026-12-20 ｜ 分支：`design-tweaks`

> 编号唯一化：**R114b**（原始编号 R114 同日有 3 份；同组：R114a-font-roles.md、R114c-radius-and-card.md）。索引见 `notes/INDEX.md`。

日期：2026-12-20 · 分支 `design-tweaks` · 已落工作树（未提交）

## 1. 用户要求

「优化顶部导航的设计，增加白天夜间的切换。」

## 2. 设计决策

| 决策 | 理由 |
|---|---|
| 外观开关做成 2 格 `pillbar[data-size="xs"]`（`sun` / `moon`，icon-only，`title` + `aria-label`） | 顶栏已有语言 EN/中 的 xs pillbar，同一组件、同一档高度；不新造按钮。 |
| 外观 + 语言收进同一枚胶囊 `.nav-prefs`：轨道 `r10`、内格 `r8`、padding 2 | 同心（10 − 2 = 8）；四格散落在透明底上读成四个孤立件，收进底座才读成「设置」一组。 |
| 胶囊 `background:transparent` + `inset 0 0 0 1px --line-2` | 顶栏本身是 78% overlay 的 chrome 层；夜色里 `surface-sunken` 比栏底更黑，胶囊会消失（实测几乎不可见），弱框比填色稳。 |
| 选中格 = `--color-surface-overlay` + `--line-1` 1px | 与 `pillbar` xs 既有口径一致（选中才落面）。 |
| 胶囊与动作之间一根 hairline（`.nav-prefs__sep`，20 高 `--line-1`） | 「设置 / 动作」两段；工具组左端本来就有 `.topnav__tools::before`，两头成对。 |
| 版本号 ≤1180 退场；Export ≤1180 收成 32 见方图标键（`aria-label` 仍在） | 加胶囊后 1024 处章节被裁到 231/320（基线 314/320），必须还宽：实测改后 336/336，tools 399（基线 421）。 |
| 窄屏（≤560）隐藏版本号与外部分隔线 | 版本号被挤到 29px，`v1.0` 的字压到胶囊底上。 |

## 3. 行为

- 唯一真相：`document.documentElement.dataset.mode`（`day|night`）。
- 持久化：`localStorage['mh-mode']`；`<head>` 顶部同步落一次，避免刷新闪一帧。
- 键盘 / roving tabindex / `aria-selected`：复用 `design-system/pill-tab.js`（方向键、Home/End、Space/Enter），本次不另写。
- 与页面里既有的 `#tweak-mode` 面板双写：点顶栏 → 面板跟着选；面板选 → 顶栏跟着选（MutationObserver 监听 `aria-selected` / `data-mode`，相等即止，不成环）。

## 4. 验收（可量）

| 检查 | 期望 | 实测 |
|---|---|---|
| 点击 night | `data-mode=night`、`localStorage=mh-mode:night` | ✓ |
| 刷新（同 profile） | 仍是 night（head 脚本先落） | `data-mode="night"` |
| ArrowRight / ArrowLeft | day ⇄ night，焦点跟随 | ✓（`prevented` 为 false 只因合成事件默认不可取消） |
| `#tweak-mode` 同步 | 两处 `aria-selected` 一致 | ✓ |
| 胶囊同心 | 10 − 2 = 8 | ✓ |
| 1024 章节不裁 | ≥ 内容宽 | 336 / 336 |
| `check-contrast` | 0/0 | 0/0（25 键） |
| `check-house` | 0/0 | 0/0 |
| `check-ui` | 18（基线） | 18 |
| `check-conformance` | 0（本线） | 1（`tweaks.html` 10px 硬编码，并发线） |

素材：`preview/p2/r109-nav-day-1440.png`、`r109-nav-night-1440.png`、`r109-nav-day-1024.png`、`r109-nav-night-1024.png`、`r109-nav-day-500.png`、`r109-nav-night-500.png`。

## 5. 未做 / 待决

- `.topnav` 与 `index.html` 由 `tools/sync-storybook-entry.mjs` 从 `storybook-ui.html` 生成，改一处必须跑一次同步（本次已跑）。
- 窄屏（≤560）顶栏仍是「品牌 + 章节滚动 + 胶囊 + 通知」四段，500px 下品牌与本章块只隔 6px；若要更松，需要另开一单调 `.topnav__bar` 的 gap。
- 版本号在 1180–1440 仍显示，若嫌吵可以整段挪到 brand 的 `title` 里（需用户拍板）。

## 6. R114-2 · 中间宽度收口（同日补单）

### 病灶（改前实测）

| 视口 | 章节可用 / 内容宽 | 结果 |
|---|---|---|
| 700 | 68 / 250 | 两章文字被切成碎片，几乎只能看到一个图标 |
| 620 | 约 40 / 250 | 同上 |
| 800 | 168 / 250 | 仍被切 |

原因：561–1020 这一档沿用桌面口径 —— 品牌全名（161）+ `Open room` 文字键（122）+ Export（32）+ 通知（32）+ 胶囊（157），把 `flex:1` 的章节挤到几十像素。

### 改法

- `@media (max-width:900px)`：`Open room` 收成 32 见方图标键（`.label` 隐藏，markup 补 `aria-label="Open room"` + `title`），工具组 gap 12 → 10。
- `@media (max-width:760px)`：整体转「紧凑头」—— 品牌只留标 + `MH`、`meta` 隐藏；`Open room` / `Export` 退场；版本号与外部分隔线隐藏；bar gap 10、padding 0 16；章节 `flex:1` 且用短标签（`Cmp`）。

### 改后实测

| 视口 | 章节可用 / 内容 | 头部件 |
|---|---|---|
| 500 | 201 / 201 | 标 + MH · 章节 · 胶囊 · 通知 |
| 620 | 313 / 313 | 同上 |
| 700 | 393 / 393 | 同上 |
| 760 | 453 / 453 | 同上 |
| 800 | 264 / 264 | 全名 + 全标签 · 胶囊 · Export · 通知 · 房子图标键 |
| 900 | 364 / 364 | 同上 |
| 1024 | 336 / 336 | 桌面口径（Open room 文字键回归） |

- 所有档位章节 `scrollWidth == clientWidth`，无截断；右内距仍 16/24。
- 门禁：contrast 0/0（26 键）、house 0/0、check-ui 16、conformance 0。
- 素材：`preview/p2/r114-nav-compact.png`（700/800/500 × day/night）。

### 仍待拍板

- 版本号 `v1.0 · 2026-11-29` 在 1180–1440 仍显示（1180 以下已隐藏）。嫌吵可整段挪进 brand 的 `title`，需要你点头。
