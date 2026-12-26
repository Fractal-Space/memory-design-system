# R120 · 材质与投影：规范重写 + 代码归一

> 编号：R120 ｜ 状态：**已落码** ｜ 日期：2026-12-20 ｜ 分支：`design-tweaks`

日期 2026-12-20 · 分支 design-tweaks

## 一、问题（审计结论）

1. **`spec/material-spec.md` 一直停在 v1 口径**，与 R85/R110/R112/R115 的实际决定正面冲突：
   - 旧文：「界面件禁 border-radius（走 clip-path 阶梯）/ 禁柔和投影（只许 1px 内描边）/ 必须铺 `--tex-glass` 2×2 网格 / `--alpha-chrome` 30–42% 才许开模糊」。
   - 现行：圆角是形状唯一来源（R112）、卡片只给 `--shadow-card`（R110/R115）、`--tex-glass` 已下线（R85，2px 网格会把模糊量化成网点）、按钮用 `--sheen-face` + `--edge-inner`（R111）。
2. **投影从来没有独立成文**：`--shadow-rest / -raised / -card` 只在 tokens 里，没有任何文档说「哪一层用在哪、能不能叠」。
3. **「受光」同时存在三套写法**：`--edge-inner`（按钮，现行）、`--rim-light/-shade` 双向内影（Toggle 轨道/拇指）、`--bevel-light/-shade`（Toggle 轨道内层）。同一屏里三个方向的光。
4. **硬影仍在线上**：`.hint` 用 `drop-shadow(2px 2px 0 紫)`，与「禁硬影」直接打架，且紫影违反「影不带色」。

## 二、规范重写：`design-system/spec/material-spec.md` → v2

- §1 画面件/界面件界线：圆角、投影、渐变、网格各自的口径按现行版本改写（不再有「禁圆角、禁柔和投影」）。
- §2 **投影阶梯**（新增）：L0 平面 / L1 静态卡 `--shadow-card` / L1′ 围合容器（卡影 + 1px）/ L2 浮起 `--shadow-raised` / L3 弹层（L2 + 1px）。六条硬规则：一次一层、影不上按钮/行/图标、影不带色、禁硬影、禁双描边、夜态优先线。
- §3 面材质五种：实面 / 凸起面（sheen + edge-inner）/ 凹槽（sunken + inset 线）/ 玻璃（alpha + blur + sat + chrome-line + rest，仅顶栏底栏工具条）/ 反相岛。
- §4 数值表：sheen、edge-inner、三级影、alpha、blur 的夜昼现值。
- §5 已下线清单：tex-glass（R85）、rim/bevel（R109→R120 组件层清零）、切角/四向 bevel/2px 硬影（R109/R112）、hint 紫硬影（R120）。
- §6 自检四问。

## 三、代码归一（已落）

| 位置 | 改前 | 改后 |
| --- | --- | --- |
| `components.css` `.hint` | `filter:drop-shadow(2px 2px 0 紫)` | `box-shadow:var(--shadow-raised)`（L2） |
| `components.css` `.toggle__track::before` | `inset 0 1px bevel-light + inset 0 -2px bevel-shade` | `var(--edge-inner)` |
| `components.css` Toggle 拇指 / 选中轨 ×3 | `inset 0 1px rim-light + inset 0 -2px rim-shade` | `var(--edge-inner)` |
| storybook/index `#light` 卡 | 5 个演示格（rim / bevel / sheen-strong / soft / base），文案教 rim+bevel | 3 格：Well（sunken + inset 1px line-2）/ Plate（sheen-face + edge-inner）/ Action（sheen-face-action + edge-inner）；计数 7 roles → 3 roles |
| storybook/index Material 卡 | 玻璃面板铺 `background-image:var(--tex-glass)`；文案「alpha + blur + 2px tex」 | 去掉网格；文案改为「alpha + blur + saturation, closed by a 1px chrome-line」，并明写「Never a pixel grid on top of the blur」 |
| storybook/index 降级面 | 2px line-2 | 1px line-2（与 §3 一致） |
| storybook/index Toggle 文案 | 「Square track … stepped notch」「Never a capsule」 | 「Pill track 48×24, thumb 16, outline = inset 1px（--cut-inset）」「Never a square track or stepped notch」 |
| storybook/index Hint 文案 | 「Ink glass.」 | 「Overlay fill + 1px line-3 + shadow-raised (L2).」 |
| tokens | rim/bevel 只标 DEPRECATED | 注释改成「受光归一口径：面只允许一条 sheen + 一条 edge-inner；rim/bevel 组件层零引用」；`--tex-glass` 加下线注释 |

`--rim-*` / `--bevel-*` 在 `storybook-ui.html`、`index.html` 的引用数：**各 5 → 0**；组件层 4 → 0。token 本身保留，只作历史页面回放。

## 四、门禁

- `check-contrast` 0 error / 0 warn（26 键）
- `check-ui` 0 error / 0 warn（4 条记录）
- `check-conformance` 0 error / 0 note
- `check-house` 0 error / 0 warn

## 五、遗留（待拍板）

1. 玻璃 alpha 现值夜 42/32%、昼 38/30%，与规范写的 30–42% 一致，但**顶栏**实际是实面还是玻璃要复核一次（R118 后顶栏底色来源改过）。
2. `.material-glass` 演示底的斜纹 `--material-glass__art` 是「背景艺术」，不是材质，可保留；若觉得像纹理需另议。
3. 「MOTION & DEPTH」组的 Motion 卡仍是 4 tiers 文案，未与材质包交叉引用，可在下一版补一句「深度只看 §2」。
