# SB105 — Hint 组件精修

## 问题（位置 / 数值）

- `.hint` 之前是 `padding:8px 12px`、`line-height:1`、`white-space:nowrap`，没有箭头；看起来像一块悬浮标签，不像指向抽屉的提示。
- `filter` 用的是 `action-pressed` 紫影，和按钮的硬投影同色，提示会抢按钮的层级。
- Specimen 是 180px 空舞台 + 内嵌 `inset:16px` 双框 + 底部一条 hint；没有目标物，hint 指向不明。

## 改动

- **组件本体**：`padding:8px 16px`、`line-height:1.5`（12px 字 → 36px 高）、`text-align:center`、`white-space:normal`、`max-width:min(320px, 100%-32px)`、`box-sizing:border-box`。
- **箭头**：`::after` 12×6px，三步像素切口，`action-primary`；向下指。
- **投影**：保留 2px 2px 硬影，但改用 `action-primary-pressed`，与按钮同源、比纯墨影有深度；边框仍 1px action。
- **不挡点击**：`pointer-events:none`。
- **Specimen**：去掉双框与内嵌容器，改成 `surface-sunken` 舞台 + 一个 `Music box` 抽屉面（`min(240px,100%-32px)` × 40px、`surface-overlay`、上 `line-1` / 下 `line-2`、16px `archive` icon、右侧 40×2 `line-3` 把手）；标签 12px，与 icon 16px 对齐；hint 在抽屉面上方 8px，箭头指向抽屉面；去掉左右边框，避免目标读成第二个按钮；`box` 24px 在 16px 下会糊成十字，改用 `archive` 16px。
- 新增 `.hint-specimen / .hint-stage / .hint-stage__target / .hint-stage__label / .hint-caption`；删掉原来的 inline 舞台，改为 160px。

## 验收

- `node tools/check.mjs`：0 error / 1 warn（notes 既有多线）。
- 快照 `archive/storybook-ui-2026-11-29-2004-hint-icon.html`（hash `ab4647346198`）+ `archive/components-2026-11-29-2004-hint-icon.css`（hash `ec63cf7cb3aa`）。
- 未接管浏览器；视觉需刷新页面复核。
