# SB88 · Alert / Hint 显示修正

> 2026-11-29 16:21 · `storybook-ui.html` · 追补 SB87。本轮只修显示，不动 Hero、鼠标灯、点击环与既有卡片交互。

## 一、实测问题

- **1440 Preview · Hint**：`#hint-slot` 在 `.workpreview__live` 里只有 **4px 宽**；内部 `.hint` 仍是 152×30，于是只剩一条竖线加溢出文字。
- **1440 Preview · Alert**：预览源包装 `div` 约 **115px**，内部 `.alert-dialog` 约 **89×484px**；标题逐词换行、正文整段竖排。
- **1024 页面 · Alert**：`.alert-dialog-demo` 仍是四列，每列 **218px**；Info 变体 dialog 高 **446px**，被 380px 高的预览舞台裁掉。
- 根因不是组件自身宽度，而是 `.workpreview__live > * { margin-inline:auto }` 与 flex 收缩叠加：`width:100%` 的源被自动外边距压到 max-content。

## 二、改动

- `buildPreview()` 移动真实节点前，对 `#hint-slot`、`.alert-dialog-demo > div`、`.notice-demo > div` 追加 `.preview-source--fill`。
- 新增 `.workpreview__live > .preview-source--fill { flex:0 0 auto; width:100%; max-width:100%; margin-inline:0; align-self:stretch }`，桌面 Preview 与 1024 抽屉两份样式块同步。
- Alert 的 2 列断点 `max-width:1020px` → `max-width:1200px`；1024 走 2×2，不再四列硬塞。

## 三、验收

- 1440 Preview：Hint 源 **4 → 536px**；Alert dialog **89 → 400px**，Warning 高 221.9px，不再折行。
- 1024 页面：Alert 四列 218px → 2×2，列宽 **444px**；Info dialog **446 → 337px**，在 368px 舞台内完整显示。
- `node tools/check.mjs`：**0 error / 1 warn**（仅 `notes/storybook-audit-2026-11-29.md` 多余施工单）。
- `node tools/check-ui.mjs`：**0 error / 0 warn**。
- 7 段 inline JS `node --check`：全过。
- 快照：`archive/storybook-ui-2026-11-29-1621-alert-hint.html`。

## 四、下一位不要回退

> 只改 `storybook-ui.html`。Preview 搬真实节点，不要 clone；Hint / Alert / Notice 的预览源必须带 `.preview-source--fill`，否则又会被 `margin-inline:auto` 压成 4px 竖线。Alert 在 ≤1200px 必须 2 列；不要把断点退回 1020。不要动 Hero 像素动效、角色转头、鼠标灯呼吸/忽闪、点击环透明度消散。

## 五、仍存疑（未动）

- 1440 桌面仍执行 `hideAllSources()`，主卡片只留文案、demo 仅在右侧 Preview 显示。这是既有设计路径，本轮没有扩大范围改它；如果要求主卡片也常驻 demo，需要另开一轮。
