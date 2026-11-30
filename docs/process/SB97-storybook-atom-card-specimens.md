# SB97 — Parts 原子卡保留单件样张

## 问题

- 1440 下 `PREVIEW_SOURCE` 会把 Icon / Label / Button / Input / Selection / Toggle / Slider / Container 的完整 demo 搬进右轨 570px Preview。
- 卡片本级只剩标题与说明，8 张原子卡在 1440 全部是纯文字；Icon / Label / Button 三张还是 190px 宽（span-4），视觉密度更差。

## 改动

- 8 张原子卡在 `h3` 后各加一个 `.atom-visual` 单件样张：3 枚 24px 图标、3 级 Label、1 枚 primary Button、1 个 Input、1 个 checked Checkbox、1 个 on Toggle、1 条 40% Slider、1 个 Plate。
- `>=1280` 显示；`<=1279` 隐藏，此时卡片直接显示完整 demo，不出现双份。
- 样张父层 `aria-hidden="true"`、`pointer-events:none`，内部控件 `tabindex="-1"`；不进入 Tab 序，也不抢卡片点击。
- 不新增灰色容器框；只用控件自身边线与 Plate 的既有 rule。

## 验收

- `node tools/check.mjs`：0 error / 1 warn（notes 多文件，既有多线）。
- `node tools/check-ui.mjs`：2 error，均为既有/并发线（`[UI-15] icons 26/16`、`[UI-18] house-ui glass`）。
- 自检：层级 h3 > 样张 > 说明；`.atom-visual` 无额外 card padding；≤1279 隐藏；样张内仅系统英文串，不新增待翻译文案。
- 快照：`archive/storybook-ui-2026-11-29-1724-atom-specimens.html`。
