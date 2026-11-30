# SB103 — Color Preview 显示修复

## 问题

- Preview 的 JS 仍在输出 `palette-ramp-head` / `palette-ramp-track` / `palette-ramp-step`，但样式只剩外层 `.palette-ramp`。
- 子级规则在 SB98 去掉 `.palette-preview` 外层框时被一并删除：step 的 `i` 没有高度、track 不是 grid、label 没有排版，Preview 表现为空白或塌缩。
- 不是 token 缺失，也不是 JS 没渲染。

## 改动

- 在 `.palette-ramp` 后恢复子级样式，适配无框容器：
  - head：family 名 + 当前阶 / 总阶数；
  - track：`repeat(var(--ramp-cols,7),minmax(0,1fr))`、4px gap；
  - step：色块 40px 高、阶标 12px 居中；
  - 当前阶：2px action outline + action 阶标；hover/focus 保留 2px 位移与硬投影。
- 不加边框、不加 padding，不恢复 `.palette-preview` 外层容器；Preview 仍是 `ramp → token → hex → use`。
- Semantic 的 `.role-inspector` 维持既有隐藏，不改信息架构。

## 验收

- `node tools/check.mjs`：0 error / 1 warn（notes 既有多线）。
- `node tools/check-ui.mjs`：1 error，`[UI-23]` Colors 进翻译词典，属既有/并发检查口径，非本修复。
- 未接管浏览器；快照 `archive/storybook-ui-2026-11-29-1849-color-preview-fix.html`，hash `facd333b06da`。
