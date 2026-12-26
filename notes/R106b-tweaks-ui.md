# R106b · Tweaks 页外壳套回设计系统（只动页，不动 APP）

> 编号：R106b ｜ 状态：**已落码** ｜ 日期：2026-12-20 ｜ 分支：`design-tweaks`

> 编号唯一化：**R106b**（原始编号 R106 同日有 2 份；同组：R106a-alert-empty.md）。索引见 `notes/INDEX.md`。

日期：2026-12-20 · 文件：`tweaks.html` · 依据：`DESIGN-RULES.md`、`TYPE-RULES.md`、`design-system/AI-GUIDE.md`、`design-system/spec/*`

## 1. 改前的不合格项（逐条对规范）

| # | 位置 | 问题 | 规范条目 |
|---|---|---|---|
| 1 | 左竖栏 8 行 | 自攒 `.tweaks-rail__item`（40 高、`padding:8 12`、`aria-pressed`、自写 hover/选中面） | §4 组件只用现有家族 → 应为 DS List |
| 2 | 左竖栏行高/图标 | 行高 40 与 DS List 的 48 不一致；图标 16，DS 行占位 24 | `.list__row` 几何 |
| 3 | 「✓ / 继续探索 / 只读」 | 自定义 `.tweaks-rail__flag` / `__note` 文字 | 状态标签走 `.badge` / `.list__value` |
| 4 | 面板 Palette 4 行 | 自攒 `.pal-chip`（`border 1px` + `box-shadow` 造选中） | 应为 DS List 行（`.list--boxed` + `.list__row`） |
| 5 | 面板分组标题 | `MODE` / `PALETTE` 大写 + `letter-spacing .1em` | v2 casing：组标签一律小写（`.list__group`） |
| 6 | 面板标题 | `<span class="tweaks-panel__title">` 不是标题元素 | 用 `h2` 走 lowercase 规则 |
| 7 | Theme 卡色块 | `clip-path: var(--cut-corner)` + `::after` 内缩面 | §6 弃用件：`--cut-*` 新控件不得消费 |
| 8 | Theme 卡 | `padding:1px 4px`、`gap:2px` 等裸值 | §3 间距一律 token |
| 9 | 页面宽度 | `152px` / `248px` / `416px` / `520px` 散落各处 | 集中声明，见 §2 缺口 |
| 10 | 面板选中态 | `opacity:.45` 裸值 | 提升为页面变量 |

## 2. 改后结构

- **左竖栏**：`nav.tweaks-rail` 内 4 ×（`.list__group` 组头 + `.list[role=tablist]` + `.list__row[role=tab][aria-selected]`）
  - 行 = DS List 行：48 高、12 内边距、24 图标槽、12 间距、hover 12% 文字色、选中 = 主色 14% 面 + 2px 主色侧条
  - 「已通过评审」= `.badge[data-status=success]`；「继续探索」「只读」= 组头里的 `.list__value`
  - 竖栏宽 152 → **168**：`简单版UI` + ✓ 角标在 152 下会换行
- **右侧面板**：`h2.tweaks-panel__title` + `.list__value` 目标名；分组标题改 `.list__group`（小写 mono 12 / `.08em`）
  - Palette = `.list.list--boxed[role=listbox]`，4 × `.list__row[role=option]`，前导 24×24 2×2 色块 `.pal-swatch`（`--radius-4` + 1px 内线）
  - Mode 仍是 DS `.pillbar`（`.theme-mode` 里两格 `flex:1 1 0`）
  - Reset 仍是 `.btn.btn--sm.btn--secondary`，面板内 `flex:1` 撑满
- **Theme 卡**：色块改 `--radius-8` + 1px `--line-2`，选中改 2px 内环（`--color-text-on-action`），删 `--cut-corner` 与 `::after`

## 3. 缺口（需回填 tokens / components，页面暂以变量兜住）

1. **页宽档**：DS 没有「侧栏宽 / 面板宽 / 设备框宽」的尺寸 token。现集中声明在 `:root`：`--tweaks-rail-w:168px`、`--tweaks-panel-w:248px`、`--tweaks-device-w:416px`、`--tweaks-theme-card-w:520px`、`--tweaks-off-opacity:.45`。建议 tokens 补 `--size-rail` / `--size-panel` 两档。
2. **`.pillbar` 整行等分**：DS `.pillbar` 是 `inline-flex; width:max-content`，`data-size="md"` 时两格 `min-width:112px` 共 224 > 面板内容宽 216，放不下。整行两格等分因此写成 `.theme-mode .pillbar__item{flex:1 1 0;min-width:0}`。建议 DS 增加 `data-fill="1"` 变体。
3. **List 行文字截断**：`.list__row` 里文字是裸文本节点，无法省略号/窄屏隐藏。页面加了 `.tweaks-rail__label` 包一层（窄屏 56px 时隐藏）。建议 DS 补 `.list__row__label`。

## 4. 门禁

- `check-ui` **0 error / 0 warn**（改前 17 error）
- `check-conformance` 0 error / 0 note · `check-house` 0 error / 0 warn · `check-contrast` 0 error（26 键）
- 截屏：`preview/tweaks/ui-ds-1280.png`、`ui-ds-1024.png`、`ui-ds-900.png`、`ui-ds-500.png`、`ui-ds-theme.png`、`ui-ds-industrial.png`

## 5. 中间预览区重做（17:15）

改前：中间就是 `--color-chrome-surround` 上飘一个 416×868 的裸 iframe，没有版本信息、没有画布边界，切过去不知道在看哪个版本，也不知道缩放成了多少。

改后：

1. **视图顶栏 `.view-bar`**（48 高 = `--size-target`，`surface-overlay` 底 + 1px `--line-1` 下边线）：
   - 左：版本名（`--font-mono`、`--type-micro`、primary 色）+ 源文件路径（同字号 secondary，超长省略号）
   - 次：状态 `.badge`（当前版本 / 已通过评审 success / 探索中 / 调参）
   - 右：`376 × 812 · 94%`，百分比随窗口实时重算（`data-fit` 写回 `#fit-<view>`）
   - 四个历史视图原来的 `.legacy-bar` 也统一成 `.view-bar`，全站一处样式
2. **画布 `.tweak-canvas`**：`grid;place-items:center;padding:16`，设备居中，缩放以画布（而不是整个视图）为基准重算，顶栏不再吃掉缩放比例
3. **Theme 视图也补同一条顶栏**（`Theme / tweaks.html #theme / 调参 / 夜昼 + accent`）
4. 窄屏 ≤560：顶栏只留版本名 + 状态，路径与尺寸隐藏

核验：1280×900 → 94%，1280×800 → 83%，500 宽 → 顶栏收成两段；设备在画布内上下留白 16/17、左右对称。门禁四项仍 0 error。
