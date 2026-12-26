# SB96 · 可见化扩面 + 线条收敛

> 2026-11-29 17:13 · `storybook-ui.html` · Space 变成间距条，Type 加一张单字样张；颜色面去掉灰色描边，inspector 去掉外层框。

## 一、其他组件的可视化

- **Space（22 行）**：每行在用途文字下加一条 **2px 间距条**，宽度 = 当前 px / 全表最大 px。`--space-1` 到 `--space-96` 直接变成可比较的长度；数值仍保留。22 行共用同一基线，不再只是 code / 文案 / 数字三列。
- **Type（8 roles）**：卡片内加一张**单字样张**——`Memory House`（display 40）+ `The room stays quiet.`（body 14）+ `display 40 · body 14` 元信息；1440 时完整 8 role 表在 Preview，卡片保留一眼可读的样张。≤1279 时样张隐藏，卡片直接显示完整 type row，不重复。
- Light / Opacity / Material / Motion / Line 本来已有 role face、alpha canvas、surface 对比、meter、edge demo，不再另造视觉；避免为了“可视化”再加一层装饰框。

## 二、线条收敛

- **实色面不再加灰描边**：去掉 8 条 `.ramp-family`、13 个 preview 阶格、21 个 role 色块的 `line-2` 1px border，共 **42 条灰色轮廓**。颜色本身是边界；选中仍用 2px action outline。
- **inspector 去掉外层框**：`.palette-inspector` 从 `padding:12 / surface-sunken / line-2 border` 改为 `padding:0 / transparent / border:0`，只留 `.palette-preview` 这一道线框。右侧从“框套框”变成“一个 preview 框 + 无框读数”。
- **Space 的条不是边框**：它是数据长度，统一 2px、`line-w2`、action 42%；不再为每行加分隔线。
- 保留：卡外框 0、Preview 单框、focus 的 2px outline、选中 2px outline；线仍只有“容器框 / 选中 / focus”三种职责。

## 三、验收

- `check`：0 error / 1 warn（notes 多余施工单 `R91.md`、`storybook-audit-2026-11-29.md`、`R92-tweaks-preset-cards.md`）。
- `check-ui`：1 error，仅既有 `[UI-15] icons-ui.js 16 / 实测 26`；ramp 49 / 语义 21×6 / type 8/8 通过。
- CSS 括号 0 差；inline JS 全过 `node --check`。
- 未接管 Chrome / Safari，无动态截图；1440 / 1024 视觉需浏览器复核。

快照：`archive/storybook-ui-2026-11-29-1713-visual-pass-line.html`

## 四、下一位不要回退

> 不要给实色色块/色带重新加灰 border；不要在 palette inspector 外套第二层框；Space 条保持 2px 数据线，不当分隔线用。
