# SB107 · Storybook 顶栏品牌 identity（2026-11-29）

## 问题

顶栏左侧原来只有 24px mark + 12px 紫色 mono “Memory House”，与右侧 chapters 同级、同色、同字号，读起来像第三个导航项，而不是品牌。

## 处理

- mark 24 → 32px，和 56px 顶栏形成 1:1.75 的稳定比例。
- 改成两行 lockup：
  - `MEMORY HOUSE`：`--font-display` / 14px / 800 / `letter-spacing:.06em` / uppercase / `--color-text-primary`；
  - `design system`：`--font-mono` / `--type-micro` 12px / `letter-spacing:.06em` / lowercase / `--color-text-secondary`。
- 品牌区不再整块使用 action 紫；只有 hover 时 wordmark 转 action，`ROOMFUL` 保持 secondary。
- 品牌右侧留 8px 内距，与 chapters 的 24px 间距分开；active tab 不再贴着品牌。
- 响应式：
  - ≤1020px 隐藏 `design system`，保留 mark + `MEMORY HOUSE`，给 chapters 让宽；
  - ≤560px mark 24px、显示 `MH`、隐藏 descriptor。

## 验收

- `node tools/check.mjs`：0 error / 1 warn（notes 既有）。
- 快照：`archive/storybook-ui-2026-11-29-2020-brand-design-system.html`。
- 未接管浏览器；用静态渲染复核 1440 顶栏，移动端按断点自检。
