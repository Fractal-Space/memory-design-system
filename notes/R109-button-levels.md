# R109 · 按钮材质统一 + 语义四级

> 编号：R109 ｜ 状态：**已落码 · 未提交** ｜ 日期：2026-12-20 ｜ 分支：`design-tweaks`

日期：2026-12-20 · 分支 `design-tweaks` · 状态：已落工作树（未提交）

## 1. 为什么两个按钮长得不一样

同一屏里存在**三套来源**，谁也没服谁：

| 来源 | 写法 | 结果 |
|---|---|---|
| `components.css` 的 `.btn` | 三通道：面+顶光 `--sheen` / 1px 内光 `--edge-inner` / 外框+柔影 | 「Dream」那种平脸柔光 |
| `index.html` / `storybook-ui.html` 的 `.topnav .nav-open::before` | 四向 bevel：`inset 0 ±2` + `inset ±3` 亮/暗边 + `--sheen-strong` 55% 硬停 | 「Open room」那种带侧壁和底唇的立体块 |
| `.alert-dialog--danger ... .btn--primary` | 容器改按钮 `--face-base` | 曾把主键打成 sunken 面，字 1.04:1 |

页面级 `::before` 覆写就是元凶：`components.css:103` 早就写了「变量名不用 `--btn-face`，页面里有历史补丁直接写在 `::before` 上，会把态改吃掉」，但补丁一直没删。规格文档 §4.0 也还停在 2026-11-29 的「两级 + bevel 受光/暗边 + 无外轮廓」口径，等于官方还在教旧材质。

## 2. 改了什么

### 2.1 tokens.css（+3 键，夜昼同值）

```css
--color-action-danger: var(--color-rose-600);          /* #9C4D58 */
--color-action-danger-pressed: var(--color-rose-700);   /* #73323B */
--color-text-on-danger: var(--color-sand-50);           /* #FBF8EF */
```

- 不直接复用 `--color-feedback-danger`：夜里它是 rose-400 `#C8737E`，配 sand 只有 **2.62**，配深字 7.20 但按下变深后跌破 4.5。danger 面固定走深档，两模式同值。
- 实测：`5.47`（默认）/ `8.80`（按下），昼与夜相同。

### 2.2 components.css：一条公式，四个级别

材质只有三通道，四档共用：面（`--face` + `--sheen`）、1px 内光（`--edge-inner`）、外框 + 柔影（`::before` 的 1px border + `box-shadow`）。

| 级别 | 面 | 字 | 边 / 影 | 语义 |
|---|---|---|---|---|
| `.btn--primary` | `action-primary` + `sheen-face-action` | `text-on-action` | 无框 + `shadow-raised` | 一屏一个 commit |
| `.btn--secondary` | `surface-overlay` + `sheen-face` | `text-primary` | 1px `line-2` + `shadow-rest` | 常态键 |
| `.btn--tertiary` | 透明；hover/pressed 落 `surface-sunken` | `text-secondary` → `text-primary` | 无 | 安静键 |
| `.btn--danger` | `action-danger` + `sheen-face-action` | `text-on-danger` | 无框 + `shadow-raised` | 破坏提交 |

- 新增 `.btn--tertiary`（含 `:disabled` 保持透明面）与 `.btn--danger`（`is-pressed` 影降到 `shadow-rest`，与 primary 同节奏）。
- 删除 `.alert-dialog--danger ... .btn--primary` 整块：容器只准染 badge，主键自己写 `.btn--danger`。
- 禁用：primary/secondary/danger 统一退 `surface-sunken` + 1px `line-1`；tertiary 无面可退，保持透明 + `text-disabled`。

### 2.3 页面里的越权写法全清

| 文件 | 删除 | 原因 |
|---|---|---|
| `index.html` · `storybook-ui.html` | `.topnav .nav-open::before{…}` + `:active::before` | 四向 bevel，唯一的立体块 |
| 同上 | `.hero-actions .btn--primary::before{--btn-face:…}`（含 day 的 brand-deep） | `--btn-face` 已死，属越权写法 |
| 同上 | `.edge-btn` 标本：`inset 0 2px sheen-strong + inset 0 -2px bevel-shade` → `sheen-face-action + edge-inner + shadow-rest` | 标本页不能教旧材质 |
| 同上（各 7 处） | 弹窗里 `class="btn"` + `aria-pressed` → `btn--secondary` / `btn--primary` / `btn--danger` | 无边白块，Delete 字 1.04:1 |

### 2.4 规格文档

`design-system/spec/design-spec.md` §4.0 整段重写为「四级 · 一套材质」，§4.0.2 六态表补 tertiary 列与 Hover 行，§4.0.3 从「线 + 光（rim/bevel/sheen）」改为三通道，并写明：**页面文件不得为按钮写 `::before` 覆盖**。

### 2.5 门禁同步

- `tools/check-contrast.mjs`：+2 对（`text-on-danger/action-danger` 5.47、`/action-danger-pressed` 8.80），封顶 22 → 26。
- `tools/check-ui.mjs` UI-10：语义色键 22 → 25（22 旧键 + danger 三键）。

## 3. 验收

| 项 | 值 |
|---|---|
| primary 面 / 字 | `#5036A9` / `#FBF8EF` = 8.10 |
| danger 面 / 字 | `#9C4D58` / `#FBF8EF` = 5.47（按下 8.80） |
| secondary 面 / 字 | `#FDFDFE` / `#1D1926` = 15.72，框 `line-2` 62% |
| tertiary 默认 | 面 transparent、border transparent、box-shadow none、字 `#545159` |
| nav-open（32）与 hero CTA（48）与 Dream | 同一 `::before` 公式，无侧壁、无底唇 |
| 门禁 | contrast 0/0（25 键）· house 0/0 · check-ui 18（同基线）· preflight 5 FAIL（含并发线新增 `[tweaks.html] 9px`） |

素材：`/tmp/cmp_btn.png`（旧 bevel / 旧 Dream / 现在 三联）、`/tmp/btn_day.png`、`/tmp/btn_night.png`（四级 + 状态 + 尺寸）、`/tmp/acc2b.png`（弹窗按钮前后）。

## 4. 未做 / 待定

- `.btn--tertiary` 尚无产品用例，接入时注意 `[aria-pressed]` 不适用（选中改用 `.btn--secondary`）。
- T5 `house-app.html` Add 弹窗仍只有一颗 disabled 次键（缺 Cancel + 主键）。
- T6 Empty 标题 18 vs 规格 16；T7 图标表无 trash（danger badge 空）。
- `.alert-dialog--danger` 现在只染 badge；若 badge 也没有合适图标，视觉上 danger 只能靠主键表达。
