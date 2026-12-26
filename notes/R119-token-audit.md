# R119 · Token 审计与清扫

> 编号：R119 ｜ 状态：**部分落码 · 残留并入 R135**（2026-12-21 盘点）｜ 日期：2026-12-20 ｜ 分支：`design-tweaks`

日期：2026-12-20 ｜ 状态：已清扫 5 处 / 待提案 4 项；1/2 已由 R118b 落码，剩 1 条 `18px → --space-20`（token 已存在），并入 R135 批次；`#fff` 仅注释不处理

## 一、审计口径

只扫 CSS 与页面样式层（`<style>` 内），脚本里的像素画色板不算（§0.2 例外②：插画画布内保留自己的颜色）。

| 文件 | `<style>` 内裸 hex | 裸 `border-radius:Npx` | 裸 `box-shadow` | 裸 `ms` | `z-index` 字面量 |
| --- | --- | --- | --- | --- | --- |
| `design-system/components.css` | 2（`#000` 掩码） | **2 → 已清 0** | **1 → 已清 0** | **2 → 已清 0** | 17 |
| `storybook-ui.html` | 10（8×`#000` 掩码 + `#fff`/`#fcfcfd`） | 0 | 0 | **1（60ms 延迟）** | 27 |
| `index.html` | 12（+2× `#c95b5b` → **已清 0**） | 0 | 0 | **1（60ms 延迟）** | 27 |
| `house-app.html` | 0（747 全在 `<script>` 的 ART/PAL 冻结表） | 0 | 0 | 0 | 18 |
| `tweaks.html` | 0 | 0 | 0 | 0 | 0 |

结论：**形状与字号已经基本 token 化**（全仓 CSS 里 `border-radius:Npx` 0 处、`font-size:Npx` 0 处），残留集中在「颜色兜底、裸影、裸时长、层级」。

## 二、已清扫（本轮）

1. `tokens.css` 新增 `--radius-2: 2px`（Hint / 菜单尾巴的 8×8 45° 方块，§4.4 规则 5 说的 r2 之前没有 token）。
2. `components.css` 两处 `border-radius:2px` → `var(--radius-2)`。
3. `components.css` `.alert-dialog` 的 `0 8px 24px rgb(0 0 0/.12)` → `var(--shadow-raised)`。
4. `components.css` 弹层动画 `160ms` / `120ms` → `var(--motion-state)` / `var(--motion-feedback)`。
5. `index.html` `.card-copy button.is-blocked` 的 `var(--color-danger,#c95b5b)`（引用了不存在的键 + 裸 hex 兜底）→ `var(--color-feedback-danger)`，2 处。

## 三、判定为「合法、不扫」

- `#000` 用于 `mask-image` 与 `mix-blend-mode` 的 alpha 掩码，不是界面色，不走色板。
- `house-app.html` 747 个 hex 全在 `<script>` 的 `ART` / `PAL` 像素画冻结表，规范明文保留。
- `box-shadow:-7px 0, -3.5px 0 …` 是像素十字准星，属插画。

## 四、待提案（需拍板后再改）

> 2026-12-20 16:40 回填：第 1、2 条（z-index 五档 / 60ms）已由 R118b §三-9/10 落码进 `tokens.css`；只剩第 3 条 `18px` → `--space-20`（token 已存在于 `tokens.css:71`）。第 4 条 `#fff` 仅在注释，不处理。

1. **`z-index` 五档字面量**（30/40/45/50/80，页面 27 处）→ 提 `--z-nav/--z-popover/--z-toast/--z-drawer`。改 token 需要四页同步，建议单独一单。
2. **`60ms` 入场延迟**（两处）→ 提 `--motion-delay-1`。
3. **页面级尺寸常量**：`18px`（`.stat-demo` 上边距）、`gap:2px`（meter 格缝）散写；后者已进 §4.5 规范，前者建议 `--space-20`。
4. **`#fff` / `#fcfcfd` 出现 2 处**在注释文本里（R115 补丁的说明），不是声明，无需处理；若后续出现真实声明，统一走 `surface-default` / `surface-overlay`。

## 五、验收

- 门禁：contrast 0/0（26 键）、house 0/0、conformance 0/0、check-ui 16（与改前同一批，无新增）。
- 回滚：`/tmp/tokens.before-r119.css`；`components.css` 与 `index.html` 改动均为逐行替换，可反向替换。
