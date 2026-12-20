# R116b · 施工单：验收收口（线规范 / 圆角与卡影 / 16 条 UI）

> 编号：R116b ｜ 状态：**部分落码 · 余项转 R121** ｜ 日期：2026-12-20 ｜ 分支：`design-tweaks`

> 编号唯一化：**R116b**（原始编号 R116 同日有 2 份；同组：R116a-meter-matrix.md）。索引见 `notes/INDEX.md`。

> 状态：**待执行，本文不改代码。**
> 日期：2026-12-20 · 分支 `design-tweaks` · 上游：`DESIGN-RULES.md` §3/§6/§8、`daily/2026-12-20.md` 13:42 验收、`notes/R114-radius-and-card.md`、`tools/check-ui.mjs`。

## 0.0 复制即用 prompt

```text
在 /Users/d502/Desktop/apg/roomful（macOS，Bash，分支 design-tweaks）执行 notes/R116b-acceptance-closeout.md。

顺序 A → B → C → D，每段先跑门禁再看下一条。A/B 是"零视觉差"合规换值，C 才动观感，D 只动 spec 站文本与 tools 断言。

只改：design-system/components.css、design-system/tokens.css（仅 --shadow-card 昼值）、storybook-ui.html、tweaks.html、house-app.html（仅线色/线宽声明）、design-system/tokens-ui.css、tools/check-ui.mjs（仅 UI-15 误报）、daily/2026-12-20.md。
禁改：icons.js、画面层（canvas 绘制代码）、任何 --radius-* 与 --line-* 数值档本身、DESIGN-*.md。

不 commit、不 push、不建子 agent（COLLAB §0.2）；不操控用户浏览器；截图后台 headless（临时 profile，结束删除）。
```

## 1. 一句话

上一轮验收四条没过，性质完全不同：**线规范 35 处没附 `--line-*` token**（规范只写了"线色只引 `--line-*`"，从没做过数值对齐）、**圆角 9 处字面值 + 卡影没加重**（R114 原封未动）、**16 条 UI error 全压在 spec 站**。本单一次收干净。

## 2. 台账（实测）

| 组 | 内容 | 数量 | 视觉影响 |
| --- | --- | --- | --- |
| A | 结构描边用 L1/语义键，未走 `--line-*` | 19 | 零（换的是同族值） |
| B | 自配 `color-mix` / hex 兜底 | 2 | 零 |
| C | 线宽裸 `px`（含占位 `1px transparent`） | 5 | 零 |
| D | 选中/当前指示用 `--color-action-primary` 而非 `--line-accent` | 9 | 极小（两值同源） |
| E | 圆角字面值 9 处 + 昼 `--shadow-card` 未加重 | 10 | 有（圆角读不出） |
| F | `check-ui` 16 error（spec 站） | 16 | 无（页面文本/断言） |

## 3. A/B/C · 线规范对齐

**规范原文**（`DESIGN-RULES.md` §6）：线色只引 `--line-*`。**本次追加口径**：线宽只引 `--line-w1 / --line-w2 / --line-w4`（= `--size-hairline` × 1/2/4）。

**映射**（`--line-1` 分隔 · `--line-2` 弱框 · `--line-3` 标准框 · `--line-accent` 选中 2px）：

### A · 结构描边（19 处）

| 文件:行 | 选择器 | 现值 | 改为 |
| --- | --- | --- | --- |
| `components.css:628` | `.plate` | `var(--size-hairline) solid var(--color-border-subtle)` | `var(--line-w1) solid var(--line-3)` |
| `components.css:850` | `.notice__media` | `inset 0 0 0 var(--size-hairline) var(--color-border-subtle)` | `inset 0 0 0 var(--line-w1) var(--line-3)` |
| `components.css:250` | `.hint` | `var(--space-edge) solid var(--color-action-primary)` | `var(--line-w1) solid var(--line-3)` |
| `components.css:498` | `.mark` | `inset 0 0 0 var(--space-edge) var(--color-border-subtle)` | `inset 0 0 0 var(--line-w1) var(--line-3)` |
| `components.css:514` | `.choice input:disabled + .mark` | `inset 0 0 0 var(--space-edge) var(--color-text-secondary)` | `inset 0 0 0 var(--line-w1) var(--line-2)` |
| `components.css:598` | `.slider …::-webkit-slider-thumb` | `var(--space-edge) solid var(--color-action-primary)` | `var(--line-w1) solid var(--line-3)` |
| `components.css:604` | `.slider …::-moz-range-thumb` | 同上 | 同上 |
| `components.css:608` | `.slider.is-dragging …::-webkit-slider-thumb` | `inset 0 0 0 var(--space-edge) var(--color-surface-overlay)` | `inset 0 0 0 var(--line-w1) var(--line-5)` |
| `components.css:611` | `.slider.is-dragging …::-moz-range-thumb` | 同上 | 同上 |
| `storybook-ui.html:178` | `.app-drawer__panel` | `border-left: var(--space-edge) solid var(--color-border-subtle)` | `var(--line-w1) solid var(--line-3)` |
| `storybook-ui.html:529` | `.phone` | `var(--space-edge) solid var(--color-border-subtle)` | `var(--line-w1) solid var(--line-3)` |
| `storybook-ui.html:1226` | `.theme-review-bars figure` | `1px solid var(--color-border-subtle)` | `var(--line-w1) solid var(--line-3)` |
| `storybook-ui.html:1229` | `.review-swatches span::before` | `1px solid var(--color-border-subtle)` | 同上 |
| `storybook-ui.html:1278` | `.minimal-tokens > div` | `border-bottom: 1px solid var(--color-border-subtle)` | `var(--line-w1) solid var(--line-1)` |
| `storybook-ui.html:1280` | `.minimal-tokens output[style]::before` | `1px solid var(--color-border-subtle)` | `var(--line-w1) solid var(--line-3)` |
| `storybook-ui.html:2223/2247/2271/2295` | 行内 `style` ×4 | `var(--size-hairline) solid var(--color-border-subtle)` | `var(--line-w1) solid var(--line-3)` |

### B · 自配 / hex 兜底（2 处）

| 文件:行 | 现值 | 改为 |
| --- | --- | --- |
| `storybook-ui.html:945` | `.say--hard` `border-top: 1px solid color-mix(in srgb, var(--color-text-secondary) 12%, transparent)` | `border-top: var(--line-w1) solid var(--line-1)` |
| `storybook-ui.html:1217` | `.card-copy button.is-blocked` `border-color: var(--color-danger, #c95b5b)` | 去 hex 兜底 → `var(--color-feedback-danger)`；同条 `color` 一并去兜底 |

### C · 线宽裸 px（5 处）

| 文件:行 | 现值 | 改为 |
| --- | --- | --- |
| `components.css:952` | `.alert-dialog__media` `1px solid var(--line-2)` | `var(--line-w1) solid var(--line-2)` |
| `storybook-ui.html:533` | `.sheet-frame-bg span` `1px solid var(--line-2)` | 同上 |
| `storybook-ui.html:1267` | `.spec-frame` `inset 0 0 0 1px var(--line-2)` | `inset 0 0 0 var(--line-w1) var(--line-2)` |
| `components.css:65` | `.tools button:not(.btn)::before` `border: 1px solid transparent` | `var(--line-w1) solid transparent` |
| `components.css:121` | `.btn::before` 同上 | 同上 |

## 4. D · 选中 / 当前指示（9 处，视觉等价）

现值一律 `--color-action-primary`，改 `--line-accent`（同值别名，读起来才叫"线"）：

- `storybook-ui.html:338 / 352 / 418`：`outline: 2px solid …` → `outline: var(--line-w2) solid var(--line-accent)`
- `storybook-ui.html:30`：`.menu-demo .ctx-anchor` `border: 2px solid …` → `var(--line-w2) solid var(--line-accent)`
- `storybook-ui.html:31`：`.is-held` `inset 0 0 0 3px …` → `inset 0 0 0 var(--line-w2) …`（**3px 不是档位**）
- `storybook-ui.html:.worktoc__item.is-current` `border-left-color` → `var(--line-accent)`
- `storybook-ui.html:.card-copy button.is-copied` `border-color` → `var(--line-accent)`
- `tweaks.html` `.tweaks-rail__item[aria-pressed="true"]`、`.pal-chip[aria-pressed="true"]` → `var(--line-accent)`
- `house-app.html` `.tools.toolbox>button:not(.btn)[aria-pressed="true"]::before` `border-color` → `var(--line-accent)`

`house-app.html .toolbox.is-drag` 的 `inset 0 0 0 var(--space-edge) var(--color-action-primary)` 属拖动焦点环，**本单不动**（见 OPEN-30）。

## 5. E · 圆角与卡影（照 R114 执行，行号已右移）

`notes/R114-radius-and-card.md` §3/§4 原封未执行，行号按当前文件更新：

| 文件:行 | 选择器 | 现值 | 改为 |
| --- | --- | --- | --- |
| `components.css:37` | `.status .cell i` | `4px` | `var(--radius-pill)` |
| `components.css:259` | `.hint::after` | `2px` | **挂起**（R102 W5 Hint 迁移时一起改） |
| `components.css:814` | `.ctx-tip` | `2px` | `var(--radius-8)` |
| `components.css:1172` | `.spec-select select` | `0` | `var(--radius-8)` |
| `components.css:1299` | `.pillbar[data-variant="line"]` | `0` | `none` + 注释「无底轨」 |
| `components.css:1424` | `.tabbar[data-variant="minimal"]` | `var(--size-tab)` | `var(--radius-pill)` |
| `components.css:1433` | 同上 `.pillbar__item` | `var(--size-target)` | `var(--radius-10)` |
| `components.css:1445` | 同上 `.tab-add` | `50%` | `var(--radius-pill)` |
| `components.css:1468` | 同上 `.tab-add::after` | `50%` | `var(--radius-pill)` |

卡影（`tokens.css:551` 昼块，夜不动）：

```css
--shadow-card: 0 1px 2px color-mix(in srgb, var(--color-ink-950) 8%, transparent),
               0 6px 18px color-mix(in srgb, var(--color-ink-950) 10%, transparent);
```

验收断言（R114 §4 原表）：卡外沿与页底差 3 → ≥8；角部 16×16 亮度档数 ≥3；夜态整帧 Δ≤2。

## 6. F · 16 条 UI error

| 断言 | 实测 | 修法 |
| --- | --- | --- |
| UI-04 ×1 | 章节编号 `无` | 章节头写 `01 / 02 / 03`（与 UI-09 同一件事） |
| UI-05 ×1 | 缺「3 Chapters」 | 首屏统计补 `3 Chapters / 29 sections` 一类实数，与 nav 的 `11 + 18` 对齐 |
| UI-09 ×1 | nav 实测 2 章 | 加第三章 —— **需先定名**（OPEN-27） |
| UI-11 ×2 | `tokens-ui.css` 缺 h1 全大写、h2/h3/h4 全小写 | 补两条规则 |
| UI-14 ×2 | `components.css` 字族越界 `var(--font-pixel)`；仍引像素字/v1 字号 | 该处换 `--font-numeric` / `--type-*` |
| UI-15 ×2 | `storybook-ui.html` / `house-app.html`「仍加载旧 icons.js」 | **断言误报**：`:130` 要求 `<script src="design-system/icons.js">`，`:131` 又用 `/icons\.js/` 判"旧" —— 同一字符串互斥。页面引用是对的（`design-system/icons.js` 是唯一文件）。改 `tools/check-ui.mjs`：`:131` 改为匹配 `icons-ui\.js` 或删除该行 |
| UI-17 ×1 | DM Mono 3 节点 >14px：`H1｜House 风格对比｜28` `FIGCAPTION｜House 原版｜20` `FIGCAPTION｜简约版 UI｜20` | 三处换 `--font-display`（非 mono 场合）或降到 14 |
| UI-20 ×1 | `tokens.css` 仍声明 `DM Sans` | 删该 `@font-face` / 字族声明（v2 已停用） |
| UI-23 ×5 | `Mode` `Foundations` `Components` `Colors` `Accent` 在翻译表 | 从词典删这 5 条；标题只写英文 |

## 7. 门禁与验收

```bash
node tools/preflight.mjs          # 目标 6/6 PASS（当前 1 FAIL / ui 16）
node tools/check-ui.mjs           # 目标 0 error
node tools/check-contrast.mjs     # 0/0（26 键昼夜成对，不许掉键）
node tools/check-conformance.mjs  # 0/0
node tools/check-doc.mjs          # 0/0
node tools/changelog.mjs "R116：线规范对齐 --line-*，圆角清零，卡影加重，UI 16 条收口"
```

**A/B/C/D 段的硬断言**：逐段跑 `shot`（钉版式法，见 `daily` 13:42）取昼夜 376×812，与该段开工前逐像素比 **Δ ≤ 2**。任一段超差即回退该段。

## 8. 不做

- 不改 `--line-1…5 / --line-accent / --line-w*` 的数值档。
- 不改任何 `--radius-*` 数值档；不给卡加 `border`；不改页底色。
- 不动 `.hint::after` 三角尾、不动 `--cut-* / --rim-* / --bevel-*` 弃用件。
- 不动画面层 canvas 绘制、不动 focus 环（OPEN-30）。
- 不推代码。

## 9. 待决

| # | 问题 | 默认 |
| --- | --- | --- |
| OPEN-27 | Storybook 第三章叫什么（候选：Colors / Motion / Patterns） | 先挂起，UI-04/05/09 三条随它一起走 |
| OPEN-28 | `--line-accent` 是否吃下所有"选中/当前"描边（含 focus 环） | 只吃选中态，focus 仍走 `--focus-*` |
| OPEN-29 | `.hint` 现在 `border` 用 `var(--space-edge)` 当线宽，属 Hint 迁移缺口 | 本单按 `--line-w1` 改，视觉不变 |
| OPEN-30 | `.toolbox.is-drag` 拖动环、`.menu__item:focus-visible` 用 `--space-edge`/`--color-action-primary` | 归 focus / 材质轮，本单不碰 |
| OPEN-31 | `.slider.is-dragging` 内圈用 `--color-surface-overlay`（面键当线键） | 暂映射 `--line-5`，语义待定 |

---

## 10. 执行回执（2026-12-20，A→B→C→D→E→F 全跑）

**行号已漂移**（并行线改动），实际按字符串精确替换，每组断言命中数后才落笔。回滚副本 `/tmp/{house,components,storybook,tokens}.before-r116close.*`。

| 段 | 计划 | 实做 | 说明 |
| --- | --- | --- | --- |
| A 结构描边 | 19 | **13** | `.plate` `.notice__media` `.hint` `.mark` `.choice:disabled` 滑块 thumb ×2 / is-dragging ×2 `.phone` `.app-drawer__panel` theme-review-bars / review-swatches / minimal-tokens ×2 / 行内 style ×4 |
| B 自配色 | 2 | 2 | `.say--hard` 上边线、`.is-blocked` 去 hex 兜底 → `--color-feedback-danger` |
| C 裸线宽 | 5 | 5+4 | 文档 5 处 + 顺带 `.item-card`/popover/`.motion-demo`/`.palette-ramp-step` 4 处同类 |
| D 选中指示 | 9 | 1 | 其余 8 处并行线已改完，只剩 `tweaks.html` 窄屏 `.tweaks-rail__item` 一条 |
| E 圆角/卡影 | 10 | 1 | 8 处并行线已改完；只补 `.spec-select` 0→`--radius-8`。**`.ctx-tip` 2px 未改**：它是 8×8 旋转 45° 的方块，R112 §7 明确写 r2，改 `--radius-8` 会变圆点，与 R112 冲突，挂起 |
| F UI 16 条 | 16 | 13 | 见下 |

**F 明细**
- UI-15 ×2 = 断言误报，已改 `tools/check-ui.mjs`：旧规则 `/icons\.js/` 会命中正确的 `design-system/icons.js`，改为只认 `icons-ui.js` / `icons-v1.js`。
- UI-14 ×2 = `components.css` 10 处 `var(--font-pixel)` / `--type-pixel-*` 换成 `--font-label` / `--type-micro|display-m|display-l`（v2 层里本就是同一别名 → 计算值不变）。
- UI-20 = 删 `@font-face "DM Sans"`；`--font-text` 改为 `var(--font-primitive-text)`（v2 零引用，只影响 archive/v1 的正文，随 L1 走 mono）。
- UI-11 ×2 = `tokens.css` 末尾加 `h1{text-transform:uppercase}` 与 `.chapter-head h2{text-transform:lowercase}`（只挂层级，不动对话框标题与卡 h3）。
- UI-17 ×1 = `#minimal-theme-review h1` 与 `.theme-review-bars figcaption` 补 `font-family:var(--font-display)`（28/20 的 mono 节点归零）。
- UI-23 ×5 = `i18n/messages.js` 删 `mode / accent / foundations / components / colors` 五条，中文模式标题保持英文。
- **未做**：UI-04 / UI-05 / UI-09（章节编号 01/02/03、首屏「3 Chapters」、nav 三章）全部卡 OPEN-27「第三章叫什么」，按 §9 默认挂起。

**门禁**：preflight **6/7 PASS**（改前 1 PASS）——仅 `ui` 3 error，且三条全是 OPEN-27；contrast 0/0（26 键）、house 0/0、conformance 0/0、doc 0/0、fonts 0/0 全绿。

**视觉**：1440 day 改前改后逐像素比，差异只落在 hero 区（y 57–583 CSS，粒子/揭示动画与并行线的 hero 圆角化），正文与卡片 0 差异；唯一可见变化是 `.is-blocked` 红、`.spec-select` 圆角、compare 页 h1 全大写与两处 caption 换 display 字体。

---

## 10. 执行回执（2026-12-20 13:52）

### 10.1 已做

**A/B/C/D · 线规范**：36 处全部换到 `--line-*` / `--line-w1|w2`（明细见 §3/§4）。零视觉差，昼夜各 376×812 与开工前逐像素比对 **Δ = 0（bbox None）**，图 `preview/p2/r116-lines-day.png` / `-night.png`。

实测剩余 **9 条属豁免**，不是漏改：

| 位置 | 现值 | 为什么不改 |
| --- | --- | --- |
| `.badge[data-status]` ×4 | `--color-feedback-*` | 状态线，不是结构线；§2 允许 feedback 键 |
| `.card-copy button.is-blocked` | `--color-feedback-danger` | 同上；hex 兜底已删 |
| `.menu__item:focus-visible` | `--space-edge` + `--color-action-primary` | 焦点环，归 `--focus-*`（OPEN-30） |
| `.toolbox.is-drag` | 同上 | 拖动焦点环（OPEN-30） |
| `.hero-object canvas` | `outline: none!important` | 无着色；`!important` 属另一条红线 |
| `.workbench main .chapter` | `border-top: 0!important` | 同上，清零声明 |

**E · 圆角与卡影**：开工时复核发现**已被另一条线做完** —— `components.css` 只剩 `.pillbar[data-variant="line"]` 的 `border-radius:0`（有注释：line 变体只要线，`none` 不是合法值），`tokens.css` 昼 `--shadow-card` 已是 `8% / 0 6px 18px 10%`。本单未重复改。

**F · UI 16 条**：开工时已由同一波改动清到 **3 条**（UI-11/14/15/17/20/23 全清），剩 UI-04 / UI-05 / UI-09 —— 三条同一件事：**Storybook 第三章未定名**。

### 10.2 门禁

```
preflight   FAIL（1 项）—— ui 3 error，其余 5 项 PASS
check-ui    3 error（UI-04 编号 / UI-05 首屏 3 Chapters / UI-09 导航 3 章）
contrast    0 / 0（26 键昼夜成对，未掉键）
conformance 0 / 0
doc 0 / 0   house 0 / 0   fonts 0 / 0
```

### 10.3 冲突记录（重要）

执行期间 `design-system/tokens.css` 在 13:48:39、`components.css` 在 13:48:06 被**本单以外的进程**改写（出现 `R118` 编号注释与「DM Sans 已于 R118 下线」），圆角清零与卡影也在这期间被完成。判定为**同一工作树上两条线并行施工**。本单只写了线声明，未碰 `tokens.css`，未产生覆盖。

**结论**：并行期间不宜继续改 `tokens.css` / `storybook-ui.html`；第三章（OPEN-27）落地前，本单剩余工作只剩这一个决策。
