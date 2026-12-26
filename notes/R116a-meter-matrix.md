# R116a · Meter 点阵进度（3×20）

> 编号：R116a ｜ 状态：**已落码** ｜ 日期：2026-12-20 ｜ 分支：`design-tweaks`

> 编号唯一化：**R116a**（原始编号 R116 同日有 2 份；同组：R116b-acceptance-closeout.md）。索引见 `notes/INDEX.md`。

日期：2026-12-20 ｜ 状态：已施工 + 规范已写 ｜ 文件：`design-system/components.css`、`storybook-ui.html`、`index.html`、`design-system/spec/design-spec.md`

## 需求

用户给了参考图：Trial / AI credits 三行点阵进度，左标题右数值。要求「类似这种，但符合现有设计语言」。

## 做法：同一个 Meter，加一种形态

不新开组件 —— 条形与点阵共用 `data-n / data-on` 粒度（20 单位），换形态不换精度。

| 项 | 条形（原） | 点阵（新） |
| --- | --- | --- |
| 记号 | `.meter[data-n][data-on]` | `.meter[data-rows="3"]` |
| 高 | 8 | 40（3×12 + 2×2） |
| 单位 → 像素 | 1 格 = 1 单位 | 1 列 = 1 单位，整列 3 点同亮同灭 |
| 亮面 | `--color-action-primary` | 同 |
| 空面 | `--color-surface-sunken` | 主色 16% 调 `surface-overlay` |
| 圆角 | 直角像素格 | 圆件 `--radius-pill`（§4.4「圆件例外」） |

CSS 落点：`components.css` 的 Meter 段之后（`/* R116 · Meter 点阵变体 */`），约 20 行；低态补两条，先把格块底色清成透明再压点面，否则亮点外会多一个方底。

铺格脚本改成 rows-aware：`total = n × rows`、点亮 `on × rows`；DOM 顺序配合 `grid-auto-flow:column` 就是「整列推进」。storybook 与 index 两份同步。

## 走过的弯路（已修）

第一版行高写 `--space-8`、点径写 `--space-12`：12px 点放在 8px 行里，上下各溢出 2px，三行在 2× 屏上粘成一串竖胶囊。修法：行高与点径同取 `--space-12`。

## 验收

- 实测：plate 352 宽 × 40 高，60 格，`on=6` → 18 点亮；点 12×12、列距 17.6。
- 三处 demo：trial 6/20、AI credits 130/200、低态走 30% 调和。
- 规范：§4.5 新增（两形态 + 7 条硬规则），修订记录 v2.2。
- 门禁：contrast 0/0（26 键）、house 0/0、conformance 0/0、check-ui 16 条（与改动前同一批，无一来自本单）。
- 截图：`/tmp/r116_b.png`（storybook 预览），`/tmp/r116_zoom.png`（特写）。
- 回滚：`/tmp/components.before-r116.css` + 两页各删一段 demo / 还原 `rows` 脚本三行。

## 顺手修的 R115 遗留

R115 加的 `html{scroll-padding-top: 76}` 与 §8「锚点偏移交给 JS `navOffset`」冲突（`scroll-margin-top` 68 已存在，native 跳转会双叠）。已删；实测 TOC 跳转仍落 148，不需要它。
