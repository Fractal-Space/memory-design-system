# SB89 · Color Preview 改为同色阶

> 2026-11-29 16:31 · `storybook-ui.html` · 只改 Palette 的 Preview 内容，不动颜色 token、ramp 板、语义角色。

## 一、问题

- 旧 Preview 是一块 `#palette-preview` 纯色块：`selectStep()` 只写 `style.background=hex`，右侧只能看到**当前一个色**。
- 颜色作为 ramp 系统，单色预览无法表达同一 family 的步进关系，也看不到 selected step 在 13 阶中的位置。

## 二、改动

- `selectStep()` 不再给 `#palette-preview` 上整块底色；改调 `renderPaletteRamp(family, name)`。
- 新增 `RAMP_BY_FAMILY`；Preview 渲染：
  - 顶部 `family + steps.length`；
  - 13 列 step 轨，按 `PALETTE_STEPS` 的真实列位摆放（短 family 会落在对应 100–950 列）；
  - 每个 step 是色块 + 阶标，当前 step 用 action 色 2px outline 标记。
- CSS：`.palette-preview` 从固定高度改为 `height:auto + min-height`；`.workpreview` 的最小高度 180px；窄容器（<340px，例如未激活时留在 264px 栏里的 inspector）通过 `@container` 隐藏阶标并收窄 gap；≤719px 同样隐藏阶标。
- 选中 token / hex / use 文案、Copy token 行为不变；hover、focus、click、family tab 仍走 `selectStep()`，因此 Preview 会跟随 family 与 step 更新。

## 三、验收

- **静态**：CSS 括号平衡；7 段 inline JS `node --check` 全过。
- `node tools/check.mjs`：**0 error / 1 warn**（仅 `notes/storybook-audit-2026-11-29.md` 多余施工单）。
- `node tools/check-ui.mjs`：**1 error**，为既有 `[UI-15] icons-ui.js 图标数应为 16，实测 25`，与本次 Palette 改动无关；不是本轮回归。
- 按当前约束**未启动 / 接管 Chrome、Safari**，没有动态截图；1440 与 1024 的视觉需在正常浏览器中复核。
- 快照：`archive/storybook-ui-2026-11-29-1631-palette-ramp-preview.html`。

## 四、下一位不要回退

> Palette 的 Preview 是**同 family 的 ramp**，不是单色块。不要恢复 `palettePreview.style.background=hex`，也不要把 13 列 step 轨改成按 family 步数拉伸；短 family 依赖空列表达它在 0–975 中的位置。窄栏隐藏阶标是 `@container` 的预期行为，不是丢内容。
