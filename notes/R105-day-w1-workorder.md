# R105 · 施工单：Day 近白配色（W1）落地

> 编号：R105 ｜ 状态：**已落码** ｜ 日期：2026-12-20 ｜ 分支：`design-tweaks`

> 交接单。基于 `notes/R104-day-palette.md` §10（W1 近白中性 + 材质 A），用户已确认。
> 分支 `design-tweaks`，HEAD 至少含 `bb7e913`（R104 提案）。**改色 + 换层 + 卡片边**，共 4 处文件段。

## 0.0 复制即用的 prompt

```
在 /Users/d502/Desktop/apg/roomful（分支 design-tweaks）执行 notes/R105-day-w1-workorder.md。
只做 T0→T2 三段，不要做 T4 之外的任何重构，不要碰夜间配色、minimal 主题、组件结构与圆角。
每段改完停下报数：贴出实际 diff 行 + 复跑 node tools/check-contrast.mjs 的结果。
OPEN-12/13/14 一律跳过不要自选；遇到与本文不符的代码，先停下问我，不要自行改道。
```

续接 prompt：

```
继续 R105 的 T2/T3：按 notes/R105-day-w1-workorder.md §2.3、§3 执行，完成后按 §5 模板回执。
```

## 1. 边界

**只允许改这 3 个文件：**

| 文件 | 段 |
|---|---|
| `design-system/tokens.css` | L1 neutral 亮阶 7 行 + 昼语义块 5 行 |
| `house-app.html` | `.memory` / `.memory__nav` / `.memory__filters` 的 background（3 处） |
| `design-system/components.css` | `.item-card` 的 background + box-shadow（1 条规则） |

**禁改**：夜间 `:root{}` 任何值、`--color-neutral-500`（夜间禁用字与边框在用）、`[data-theme="minimal"]` 段、`--line-1…5` 定义、任何 `--radius-*`、任何组件结构/尺寸、`ART` 画面调色板、`archive/`、`docs/process/`。

**不许**：写死 hex 到语义层（L2 仍只引用 L1）、新增 `!important`、改 `check-contrast.mjs` 的判据来「变绿」、批量格式化。

## 2. 改动

### 2.1 T0 · `design-system/tokens.css` L1 亮阶（≈293–300）

逐行替换（只改值，不动注释）：

| 行 | 旧 | 新 |
|---|---|---|
| `--color-neutral-0` | `#F7F4FA` | `#FDFDFE` |
| `--color-neutral-50` | `#ECE7F3` | `#F5F4F7` |
| `--color-neutral-100` | `#DED8E8` | `#EAE8EE` |
| `--color-neutral-200` | `#C9C1D6` | `#E4E2E9` |
| `--color-neutral-300` | `#AAA1BC` | `#D8D6DE` |
| `--color-neutral-400` | `#8D83A1` | `#8B8991` |
| `--color-neutral-600` | `#574D68` | `#545159` |
| `--color-neutral-450` | （无） | `#87858B` ← **新增一行**，放在 400 与 500 之间，注释「昼禁用字」 |

`--color-neutral-500` 保持 `#706583`：夜间 `text-disabled` 与 `border-subtle` 在引用它，动了会压暗夜间边框。头注释 `13` 改成 `14`。

### 2.2 T0 · 同文件昼语义块（`:root[data-mode='day']`）

| 行 | 旧 | 新 |
|---|---|---|
| `--color-surface-sunken` | `var(--color-neutral-200)` | `var(--color-neutral-100)` |
| `--color-surface-inverse` | `var(--color-sand-100)` | `var(--color-ink-800)` |
| `--color-text-secondary` | `var(--color-neutral-800)` | `var(--color-neutral-600)` |
| `--color-text-disabled` | `var(--color-neutral-500)` | `var(--color-neutral-450)` |
| `--color-chrome-surround` | `var(--color-neutral-100)` | `var(--color-neutral-200)` |

inverse 的理由：现在白天 inverse 是奶油 `#F7F1E4`，落在近白卡上 1.03:1，等于隐形；翻成 ink 才有反差。

### 2.3 T1 · `house-app.html` 记忆页换层

三处 `background:var(--color-surface-overlay)` → `background:var(--color-surface-default)`：

- `.memory{ … background:var(--color-surface-overlay);overflow-y:auto … }`（≈220 行）
- `.memory__nav{ … background:var(--color-surface-overlay)}`（≈223 行）
- `.memory__filters{ … background:var(--color-surface-overlay)}`（≈226 行）

原因（实测）：白天记忆页页面底吃 `surface-overlay`、卡片吃 `surface-default`，**卡片比页面暗 4.3 L\***，卡片被画成内凹块，与 R103 的「页 L0 < 卡 L1」相反。换层后页面 `#F5F4F7`、卡片 `#FDFDFE`。

### 2.4 T2 · `design-system/components.css` `.item-card`

```css
/* 旧 */
padding:var(--space-page);background:var(--color-surface-default);
/* 新 */
padding:var(--space-page);background:var(--color-surface-overlay);
box-shadow:0 0 0 1px var(--line-2), var(--shadow-rest);
```

**材质 A 的落地口径**：白卡上「面渐变 + 上沿内光」是白压白，物理上不成立（L\*99.3 只剩 0.7 余量），所以卡片材质只由 **1px `line-2` 边 + `--shadow-rest` 影**承担，卡上不加 `--sheen-face` / `--edge-inner`。
`--sheen-face`、`--edge-inner` 继续给按钮、Sheet、Menu 等非白面用，不动它们的值。

## 3. 验收数值（全部要复算一致，误差 ≤0.03）

| 配对 | 目标 |
|---|---|
| `text-primary(#1D1926)` / page `#F5F4F7` | 15.72 |
| `text-secondary(#545159)` / page | 7.10 |
| `text-disabled(#87858B)` / page | 3.33 |
| `border-subtle(#8B8991)` / page | 3.15 |
| `border-subtle` / card `#FDFDFE` | 3.39 |
| page / card | 1.08 |
| page / sunken `#EAE8EE` | 1.11 |
| `line-2`（62%）在卡上 | 2.00（装饰弱框，不承担控件边界） |
| `line-3`（90%）在卡上 | **2.92 → 已知不达 3.0**，见 §7 OPEN-15 |
| `text-on-action(#FBF8EF)` / `action-primary(#5036A9)` | 8.10 |
| `action-primary` / page | 7.85 |
| feedback on card | green 7.64 / amber 5.36 / rose 5.71 / blue 8.36 |

## 4. 门禁与自检

```bash
node tools/status.mjs                       # 开工前，确认没有别人在写同一文件
node tools/preflight.mjs                    # 不许新增 FAIL（基线：doc S6 / fonts / base / ui-runtime）
node tools/check-ui.mjs                     # 不许超过 17 error
node tools/check-contrast.mjs               # 必须仍是 0 error / 0 warn
node tools/check-house.mjs                  # 必须 0 / 0
node tools/changelog.mjs "R105 day W1 near-white palette"
```

**注意**：`check-contrast.mjs` 现在测的 22 个键对不覆盖 `border/overlay`、`disabled/page`、`inverse/overlay`、组件级 day 组合，0 error 不代表色板对。§3 的数值必须另外用脚本或手算复核，不能只靠门禁。

像素复核（可选，headless，不得占屏）：记忆页截图后采样——页面应为 `(245,244,247)`，卡片应为 `(253,253,254)`。

## 5. 回执模板

```
R105 ·
- 改动：tokens neutral 0/50/100/200/300/400/450/600 与 day 5 键；house-app .memory 3 处；components .item-card 1 条
- diff 行数：+X / -Y
- 复算：primary 15.7x / secondary 7.1x / disabled 3.3x / border 3.1x·3.3x / page-card 1.0x / page-sunken 1.1x
- 门禁：preflight 同基线 · check-ui 17 · check-contrast 0/0 · check-house 0/0
- 未做：OPEN-12/13/14/15
- 截图：/tmp/…（375×812@2x）
```

## 6. 回滚

单提交，`git revert <sha>` 即可；不涉及结构，回滚后夜间不受影响。

## 7. 未决（遇到跳过，不要自选）

- **OPEN-12**：`action-secondary` 是否拆 `--color-chrome-thumb`。目前底栏 thumb 仍 `violet-300`（对 ink-950 底 9.73），不拆也能用。
- **OPEN-13**：`minimal` 主题去留（现在是与 W1 并存的第二套亮色，`#f5f5f2/#fafaf8/#e5e6e2`）。
- **OPEN-14**：`feedback-warning` 白天 5.36（amber-600）是否换 amber-700（≈7.0）。
- **OPEN-15**：`line-3` 在近白卡上仅 2.92。两个候选：把定义改成 `border 96% + action 4%`（卡上 ≈3.35，夜间同步变重一点），或明确「控件边界一律用 `border-subtle`，`line-3` 只做装饰」。**本单不处理**。
- **OPEN-16**：白天 `--sheen-face` 仍是 50% 白压顶 40%，用在紫主按钮上会显洗白；白卡已不用它，但按钮上的表现待单独看。
