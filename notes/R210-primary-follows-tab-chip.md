# R210 · primary 按钮改用底栏选中块的材质实样

## 判定过程
- 用户以 house 底栏选中块（`data-tone="secondary"` 的 pillbar 滑块）为「唯一正确的那一格」，反复退回按钮材质。
- 逐属性对账（`getComputedStyle` 的 `::before`）后确认：两边材质规则本来就是同一条，差异只有两个变量——
  - 滑块：面 `action-secondary` 昼 `#BCA8FF`（`violet-300`）、顶光 `--sheen-face`（白 50%）、字 `text-primary`；
  - 按钮：面 `action-primary` 昼 `#5036A9`、顶光 `--sheen-face-action`（白 20%）、字白。
- 同一条 1px 白 .55 线：在 `#5036A9` 上是 +103 级（读成强光），在 `#BCA8FF` 上是 +67 级（读成淡影）——这就是「同一份代码两种材质」的根因，和线的几何无关。

## 落码
- `.btn--primary`：`--face-base: var(--color-action-secondary)`、`--sheen: var(--sheen-face)`、`color: var(--color-text-primary)`；
  按下 `--face-press: color-mix(in srgb, var(--color-action-secondary) 88%, var(--color-text-primary))`。
- `.btn::before` 共用规则回到 `box-shadow: var(--edge-inner)`（= 滑块实样的线，不加自定义白）。

## 断言（3×，设备像素）
- storybook `.btn--primary`：面 `rgb(188,168,255)`、顶 1px `rgb(221,211,255)`、线 `rgb(239,234,255)`、底行 `rgb(188,168,255)`。
- house `.pillbar__thumb`：面 `rgb(188,168,255)`、顶 1px `rgb(240,235,255)`、线 `rgb(239,235,255)`。
- 两处面值完全相同，线值差 ≤1 级。

## 影响面
- 全站主 CTA 由「深紫底 + 白字」变为「浅紫底 + 深字」；`--color-action-primary` 仍用于选中项、badge、强调色，未改。
