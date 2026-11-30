# SB104 — Line 语义组显示五档线色

## 问题

- Semantic roles 的 `Line` 组只有 1 个角色 `Control boundary`，`role-group--single` 把它画成一条 2px 线，看起来像“只有一种颜色”。
- 线本身有 `--line-1 … --line-5` 五档颜色；`Control boundary` 只是派生源，不是唯一一条线。

## 改动

- `Line` 组保留 1 个语义角色，但色块改为 40px 高的五条横线：`line-1 … line-5` 各 2px，间距按 5% / 20% 分档。
- 组头计数从 `1` 改为 `1 role · 5 steps`，说明这是 1 个源角色 × 5 档线色，不把总角色数虚增到 25。
- `Control boundary` 的 use 文案从 “three line aliases” 修正为 `Source for line-1 to line-5`。
- 角色仍可点击复制 `--color-border-subtle`；hover / focus / current outline 保持原样。

## 验收

- `node tools/check.mjs`：0 error / 1 warn（notes 既有多线）。
- 快照 `archive/storybook-ui-2026-11-29-1855-line-role-ladder.html`，hash `80b924ed713e`。
