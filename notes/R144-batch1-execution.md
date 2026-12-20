
---

## 执行记录（2026-12-21，执行者填）

### 已落码

| 任务 | 做法 | 实测 |
| --- | --- | --- |
| T1 文案三行 | 32 张卡：`meta` 行不动 → 一行 EN（`.say--single`，85 字符封顶）→ `<details class="say-zh">` 折中文（EN 的 Never 折成 `Do not: …` 有一并进，中文折成「不要：…」）。删掉 132 个 `.say` 里的双语并列 + 34 个 `.lead`/`.lead--zh` 对 | `.say` 132 → **32**、`.card > .lead` 34 → **0**、`.say + .lead` 166 → **37**（含 5 条章节导语） |
| T3 冷启动 | `<body>` 首段脚本改为「只有 `?boot=1` 才留 `#boot`，`?boot=still` 仍定格」，其余直接 `remove()`；`#splash` 与标本循环未动；R141 顶部已加一行说明 | 普通访问 `document.getElementById('boot') === null`；`?boot=1` 复现 R140 |
| 附带 | `.say--single` 单栏（否则 `.say-text{grid-column:2}` 会挤到 56px 标签栏右侧）；`.say-zh` 全部走 `--type-ui` / `--space-*`，12px 不外溢 | — |
| 门禁 | `node tools/sync-storybook-entry.mjs` + `preflight` | **PASS 9/9**；`storybook-ui.html` 指纹见 `.preflight/last.json`；`changelog.mjs` 已写 |

### 数字对比（1440×1000 dpr2，同视口）

| 量 | 改前 | 改后 | 目标 | 判定 |
| --- | --- | --- | --- | --- |
| `docH` | 15,729 | **13,378** | ≤11,500 | 未达（缺 1,878） |
| `.say + .lead` | 166 | **37** | ≤80 | 达成 |
| 12px 占比（含隐藏节点） | 68.8%（903/1313） | **69.4%（771/1111）** | ≤35% | **未达，且是口径冲突，见下** |
| `.card > .lead` | 34 | **0** | 0 | 达成 |
| `#boot` 默认 | 展示 | **移除** | 移除 | 达成 |

### 卡住的两件（工单与现场冲突，按红线停下不猜）

**① T2 的 12px 口径与组件标本冲突。** 12px 现存 771 个，按父级分布：`figure` 91（图注）、目录项 62、按钮 50、`h3.type-title` 32（卡片标题本身就是小号 mono）、`button.pillbar__item` 28、`div.row` 28、`span.space-use` 22、`button.role-swatch` 21……要让占比 ≤35%，等于把目录、卡片标题、pillbar/btn 这套**组件标本**一起放大到 14px；而工单同时禁止改 `components.css`，页面这边单方面放大就会让文档里的标本和产品里的真实组件不一致。正文类（`.say-text` / `.lead` / `<p>`）现在本来就是 14px / 1.55，T2 第一条其实已满足。

**② T4 与已拍板结论、与 DOM 现实冲突。**
- 「删掉卡底两个 `.tweaks-entry` 手工按钮」：现场这两颗按钮在 **Colors 章节标题行右侧**（`storybook-ui.html:1759`），不是卡底；且上一轮 Designer 已明确 **改名不搬家**（`Theme tokens` / `Board tokens`），本单要求删除与那条决定相反。
- 「每卡恰好 1 个预览源」：现 57 个 `.preview-source-hidden` 分属 16 种容器，其中 `notice` / `alert-dialog` / `hint` 的源靠 `.notice-demo > div`、`.alert-dialog-demo > div` 这类**父级选择器**取样式（页面里 26 处）。把它们搬进统一 `.pv` 容器会同时改变父级匹配，属于会塌展示区的结构改动，不是加类就能收的。
- 另：`B6` 已在上一轮拍板「`.atom-visual` 与状态板两份都留」，与 T4「收敛到一份」冲突。

### 证据

- `preview/p4/r144-batch1.png`（1440 组件章 / 500 窄屏；zh 展开另测：EN 隐藏、中文含「不要：」）。
- 说明：改前截图未留 —— 上一轮把 8 段文案一次性替换时没有先落快照，`git` 里该文件同时带着并行线的改动，取不到「只差 R144」的基线；上表改前数值来自替换前的同一支探针。
