# SB91 · Color 两节统一格式（v3 填满与紧凑）

> 2026-11-29 16:58 · `storybook-ui.html` · Primitives 与 Semantic 共用“组标签 + 填满色带”，去掉空列与多余行高。

## 一、问题

- v2 的 role 板固定 5 列、最大 112px：1440 中卡只有 Surface 4 / Text 5 / Line 1 / Action 4 / Feedback 4 / Chrome 3，5 个组各留空列；1024 宽卡上又只剩右侧空白。
- role 标签 `min-height:48px` 允许 3 行，短标签也撑 3 行，6 行板被拉高，和 Primitives 的 40px 色阶行不成比例。
- Line 只有 1 个 role，固定 5 列时出现一条巨型色块，既不是线、也占满视觉。

## 二、最终结构

- **按组数填满**：`.role-group` 用 `--role-count` 决定列数，`grid-template-columns: 192px repeat(var(--role-count), minmax(0,1fr))`；5 个 role 在 1440 中卡约 64px/格，4 个约 80px，3 个约 103px。没有空列。
- **role 行压到 59px**：色块 40px + 3px gap + 单行标签 16px；不再为短标签保留 48px。
- **板内用短标签**：`ROLE_SHORT` 只用于色带（Page / Recessed / Titles / On fill / Error / Status…），完整 label 保留在 `title`、`aria-label` 和 Preview；一行 16px，超出省略。
- **Line 是线，不是巨块**：只有 1 个 role 的组加 `.role-group--single`，色块变成贯穿整行的 2px 线样张；Preview 里的 `role-ramp-track--single` 同样画 2px 线，不再出现大方块。
- **组标签居中于色块**：`role-group__name` 14/18，`padding-top` 按 40px 色块居中；计数 12。role 标签 12/16；Preview 的完整 role 名允许 2 行、32px。
- **Preview**：group 标签 + `--role-count` 列色带 + token/hex/use；不再固定 5 列留空。≤340px 容器隐藏 role 标签，只留色块。
- **响应式**：≤719 组标签独占一行，色块按组数横排；Line 单组仍是一条 2px 线。
- **卡片**：`h3 → 色带 → Use / Never`；`role-inspector` 在卡片里始终隐藏，只在 Preview（1440 右轨 / 1024 抽屉）出现，避免同一组色带在卡内重复一次。无重复 lead，无 `role-tip` 浮层。

## 三、验收

- `node tools/check.mjs`：**0 error / 1 warn**（仅 notes 多余施工单 `R91.md`、`storybook-audit-2026-11-29.md`）。
- `node tools/check-ui.mjs`：**1 error**，仅既有 `[UI-15] icons-ui.js 16 / 实测 26`；`语义 21 行 6 组`通过。
- CSS 括号 0 差；7 段 inline JS `node --check` 全过。
- 未接管 Chrome / Safari，无动态截图；1440 / 1024 视觉需浏览器复核。
- 快照：`archive/storybook-ui-2026-11-29-1659-color-role-fill-preview.html`。

## 四、下一位不要回退

> 不要再把 role 板改回固定 5 列或留空列；不要给 role 标签加回 48px 最小高度；Line 必须保留 2px 线样张；Preview 的列数跟随 group 的 `--role-count`，不写死 5 列。
