# Hero v3 · 夜里墙上的一扇亮窗

> 原型：`preview/hero-v3.html`　证据：`preview/hero-v3.png`（1440×900）、`preview/hero-v3-narrow.png`（900）
**依赖（2026-11-28 18:47 起）**：`tokens.css`（L1/L3）+ `tokens-ui.css`（语义色/字体/字号）两个都要链；页面里**禁止**再写 `:root` 覆盖或 `@font-face`，否则真站换规范时不会传导。插画色只允许来自 `ART` 冻结表（`--art-room`/`--art-floor` 由脚本注入）。

> 状态：桌面稿可用，窄屏走"去插图"分支；等 PM 在"v1 复原（施工单任务 F）"与本方案之间拍板。

## 1. 为什么要换

v1 的房间是**铺满整屏的底色**，文字压在同一块紫上：

| 层 | v1（紫面 #5347D6） | v3（外壳色 #14131C） |
|---|---|---|
| text-primary #EAE8E2 | **5.29** | **15.04** |
| text-secondary #A8A8AF | 3.80 | **7.80** |
| action-primary #87A8CD | — | **7.47** |

> 数值按 2026-11-28 18:47 的 token 拆分后重算：`tokens.css` 只剩 L1/L3，语义色迁到 `tokens-ui.css`（夜 `--color-chrome-surround:#14131C`、`--color-text-secondary:#A8A8AF`），`--palette-*` 已删，插画改用 `house-ui.html` 里的 `ART` 冻结表。

也就是说，v1 的正文对比度只比 AA 大字的 3:1 高一点，副文案 3.80 已经踩线。v3 把房间从"底"降成"物"，文字回到暗处，三个角色全部过 AA 甚至 AAA。

## 2. 构图

- 左列文案：`left:6.11%`，宽 440，`top:24%`；eyebrow 10px `Room 01 / Night`，h1 FPF10 **60**，deck 16/1.45，主入口 `↓ Three chapters`（48px 暗板 + `inset 0 -3px 0`），次入口 `Components` 文本链。
- 右侧房间：`left:44% / right:4% / top:12% / bottom:12%`（1440 下 748×684），四边 **48px 2px Bayer 抖动带**（`CELL=2, OUT=48`，`lv=round((1-dist/OUT)*11)`，色 `#7B6CE6`），带外立即回到底色，形成"漏光"。
- 地板：`.hero-floor` `top:66.72%`（= 房间内 0.72），`--color-surface-sunken` #2A2278，与抖动带缝隙 `h*0.6672` 的 2px 黑缝对齐——这条缝是全页唯一"地平线"，必须只出现一次。
- 8 件：墙 4 `top:21.9%`（lamp 48% / frame 56% / window 71% / character 87%），地 4 `bottom:33.3%`（palette 47% / cat 55% / atoms 62% / detail 74%）。底沿压地平线，不再悬空。
- 左列下半改造成**三章小目录**（`top:66%`，行高 32，`24px / 1fr / auto`）：`01 Foundations 5 sections` / `02 Atoms 7 sections` / `03 Components 4 sections`，让 hero 自己就是入口，删掉 v1 页脚里重复的 `3 Chapters` 链接。
- 页脚：`left:6.11% / bottom:40`，只留 `20 Colors / 19 Roles / 16 Sections`。

## 3. 与 v1 的四处刻意差异

1. **房间不再是底色**：这是全部改动的根，其它三条都是它的后果。
2. **多了地平线**：v1 的"地 4 件"是 `bottom:28%` 悬在紫面上，v3 有真地板面承接。
3. **Bayer 带从"整圈紫面漏光"变成"物体边缘漏光"**：48px、2px 格、11 级，比 v1 的 16 级稀一档，因为背景是黑，亮部不能再抢。
4. **首屏承担导航**：v1 hero 只有一条 `3 Chapters` 下滑链；v3 把三章和节数直接列出来。

## 4. 窄屏规则（≤1019px）

- `.hero` 变 `height:auto`，文案转静态流；h1 降到 30px。
- `.hero-figure` **整体隐藏**：插图需要 52% 横向面积才成立，900 宽下缩放会让 3× 的 8 件互相压住（已实测，见早前窄屏稿），所以窄屏只给"文案 + 三章目录 + 统计"，不做残图。
- 若 PM 要窄屏也见房间，正确做法是另画一版 1× 单件（不复用 3× canvas），不是把桌面稿等比缩。

## 5. 落地成本（若采纳）

- 新增 1 个 `.hero-floor` div + 3 段 CSS（`.hero-figure` / `.hero-floor` / `.index`）。
- `drawMat()` 改 3 个常量：`ROOM={l:.44,r:.96,t:.12,b:.88}`、`FLOOR=0.6672`、`EXCLUDE` 内部（`dist<0.5`）；`OUT/CELL/BAYER` 不变。
- 8 件的 `top/bottom/left` 全部换坐标（见 §2），尺寸不变。
- 文案、`tokens.css`、`check.mjs` 规则一条都不动。

## 6. 验收

1. 1440×900 首屏非底色像素 ≥ 45%（v1 基准 55.4%；v3 实测 45.3%，房间 40% + 抖动带）。
2. 三个文字角色对比度 ≥ 7（实测 15.04 / 7.80 / 7.47，均在 AA 之上）。
3. 地平线只出现一条：`.hero-floor` 顶边与 mat 2px 缝同像素行。
4. 抖动带只出现在房间外缘，房间内部无第二个色阶。
5. 900 宽无横向滚动、无插图残片、三章目录可点。
6. 三章目录 3 行的 `n` 列右对齐，与 h1 左沿同为 6.11%。

## 7. 待拍板

- v1 复原（任务 F，整屏紫面）vs 本方案（亮窗 + 目录）：**互斥，只走一条**。
- 地板面（600–792，约 190px）目前是空的，是否加一层极淡的 8px 格纹或缩短地平线到 0.78 未定。
- 窄屏是否接受"无插图"。
