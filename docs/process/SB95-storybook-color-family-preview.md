# SB95 · Color：中间栏单色 / Preview 完整家族

> 2026-11-29 17:08 · `storybook-ui.html` · Primitives 中间栏压成每族一条单色，Preview 展开完整色阶家族并换行；Roles 的 Preview 同理。

## 一、问题

- Primitives 中间栏一屏 8 族 × 13 阶，49 个格子同时出现，中栏比右侧 Preview 还密。
- Preview 原来把 13 阶硬塞进一行，右侧只有 240px 宽，单格约 15px，色阶和阶标都看不清。
- Roles 的 Preview 只列当前组的 3–5 个角色，看不到该角色所属的完整色阶家族。

## 二、最终结构

- **中间栏 = 每族一条单色**：`.ramp-family` 是一条 40px 高的实色带，取该族代表阶（neutral 500 / violet 500 / ink 900 / sand 200 / green 400 / amber 500 / rose 400 / blue 400）。族名、tag、13/9/5 阶数保留；49 个阶格和 13 列阶标从板上去掉，板高约 390px。
- **点族带 = 选代表阶**：hover / focus / click 更新 Preview 到该族代表阶；当前族用 2px outline。要选具体阶，在 Preview 里点。
- **Preview = 完整家族 + 换行**：13 阶按 7 列换 2 行（7+6），9 阶 7+2，5 阶一行 5 个；阶格 40px 高、阶标保留，selected 用 2px outline。`--ramp-cols` 取 `min(7, steps.length)`，短族不会被拉成巨块。
- **Preview 阶格可点**：Primitives 的阶格是 button，click 选中并复制；同族内只换 current，不重绘，键盘焦点不会丢。
- **Roles 的 Preview 同步**：`findRampToken()` 用 `token()` 的当前 hex 反查 primitive family/step，Night/Day 都成立；Preview 显示该角色所属的完整 primitive 家族，并 outline 当前阶。角色 token / hex / use / copy 不变。
- **卡片结构**：`h3 → 单色族列表 → notes`；Primitives inspector 在 1440 右轨、1024 抽屉；Roles inspector 始终只在 Preview。

## 三、验收

- `check-ui`：`ramp 49 阶`（8 条 `.ramp-family` 的 `data-steps` 求和）/ 语义 21 行 6 组 / 字体 8/8 全过。
- `check`：**0 error / 1 warn**（仅 notes 多余施工单 `R91.md`、`storybook-audit-2026-11-29.md`、`R92-tweaks-preset-cards.md`）。
- `check-ui`：**1 error**，仅既有 `[UI-15] icons-ui.js 16 / 实测 26`。
- CSS 括号 0 差；inline JS `node --check` 全过。
- 未接管 Chrome / Safari，无动态截图；1440 / 1024 视觉需浏览器复核。
- 快照：`archive/storybook-ui-2026-11-29-1708-color-family-preview.html`。

## 四、下一位不要回退

> 不要把 49 个阶格塞回中间栏，也不要让 Preview 的 13 阶回到单行；Preview 必须保留完整家族 + 7 列换行。`findRampToken()` 是 Roles Preview 的依据，不要改回只列组内角色。
