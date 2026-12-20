# R172 · Preview 内部布局边距 / 间距 / auto layout 统一

> 编号：R172（本线原先自报 R171，因并行线已用 R171 登记「图标规范对账」`R171-icon-audit.md`，按 INDEX 规则 1 改号）
> 执行者：本线。只改 `storybook-ui.html`（+ `sync`），不动规范文档、不动 `house-app.html` / `tweaks.html` / `design-system/*`。
> 前置：R168（窄版裁切修复）、R170（展示逻辑合表）均已落码并通过门禁。

## 1. 目标

把 `#workpreview` 右栏里 32 张卡的**版式来源**从「各卡自带 margin / gap 硬值」收敛为一套四阶间距 + 由容器决定的 auto layout（stretch / 左基线），消除同一张卡里 2 / 3 / 6 / 10 / 12 / 20 / 32 混排的随机感。

## 2. 改前实测分布（1440×900，32 卡，逐卡点卡后遍历节点）

- `margin-top`：`8px` × 29、`2px` × 22、`4px` × 7、`12px` × 1、`-8px` × 1、`-4px` × 1。
- `gap` 15 种：`8/8`×80、`16/16`×34、`32/32`×31（live）、`4/4`×29、`6/6`×29、`3/3`×14、`10/10`×10、`12/12`×7、`6/12`×8、`2/2`×6、`20/20`×2、`8/16`×4、`0/32`×1。
- 居中方式混乱：部分直接子级 `margin:auto` 按内容宽居中，部分左对齐；同一张卡内两种基线并存。

## 3. 落码：一条作用域规范块

写入 `#workpreview-stage` 作用域（插在 R168 窄版块之后）：

| 阶 | token | 值 | 管什么 |
| --- | --- | --- | --- |
| 舞台内距 | `--pv-pad` | 24 | 舞台边到第一张卡 |
| 组间 | `--pv-group` | 32 | 卡与卡（`.workpreview__live` 的 gap） |
| 块间 | `--pv-block` | 16 | 卡内不同块（specimen / 状态组 / 说明段） |
| 行内 | `--pv-line` | 8 | 同一块内的行距、caption 与主体之间 |

细则：

1. `#workpreview-stage .workpreview__live{gap:var(--pv-group)}` —— 32 保持原值，成为唯一卡距来源。
2. 直接子级统一 `flex:0 0 auto;width:100%;max-width:100%;margin:0;align-self:stretch` —— **取消按内容宽居中**，全部左基线 0。软换行仍交给容器宽度。
3. 块间 16：`#button-states` / `#icon-row` 20→16、`.card-specimen` 10→8→（组内）…；`.empty-state` 12→16。
4. 行内 8：caption 类（`figcaption` / `p` / `h4` / `.spec-caption` / `.field-note` / `.type-secondary` / `.kicker` / `.hint-caption`）统一 `margin-top:8`，且为其父级首子级时清零；`.pv-var > *{margin-top:0}`。
5. 收尾三处硬值归位：`.hint-caption` 12→8、`.badge` gap 6→4、`.alert-dialog__body` / `.boot__dots` 10→8。
6. **`.pv-var` 只清 margin、不改 `display`**：它同时是 `toggle` / `tools` 这类示例自己的布局容器，改 `display` 会把 4 行并列压成一列（实测 tools +244px、toggle +48px）。这条踩过。

### 3.1 `motion-tier` 在 375 内的四行重排（唯一结构性改动）

页面在 `≤719` 是 `auto 1fr auto` 三行并把 `.motion-meter` **隐藏**；右栏里 meter 是数据不能丢，所以改成显式网格四行：

```
① badge(1/1) + 名(1/2) + 关键词(1/3 右对齐)
② token(2, 2/4)
③ meter(3, 1/4, margin-top:4)
```

`grid-template-columns:auto minmax(0,1fr) auto`、`gap:4px 8px`、`align-items:start`。结果：每 tier 86 高（改前 110 的挤行版整体 408 → 368）。

## 4. 实测结果（1440×900）

- **0 横溢**：32 卡 `scrollWidth == clientWidth == 375`；`check-workbench` W3 复验「舞台 0 张横滚」。
- **左基线全 0**：逐卡读 `getBoundingClientRect().left` 全部 `[0]`。
- 逐卡高度（改前→改后，只列有变化的 12 张）：

| 卡 | 改前 | 改后 | Δ | 原因 |
| --- | --- | --- | --- | --- |
| roles | 228 | 252 | +24 | 6 组色阶 caption 由 2/4 统一到 8 |
| type | 652 | 668 | +16 | 两列 sample 行距 8/12 |
| case | 80 | 96 | +16 | 三行 caption 统一 8 |
| stat | 414 | 430 | +16 | 数值下方注 8 |
| corner | 224 | 232 | +8 | caption 8 |
| tabs | 56 | 64 | +8 | 胶囊条下注 8 |
| icons | 260 | 248 | −12 | icon-row 20→16 |
| button | 324 | 316 | −8 | specimen 20→16 |
| hint | 188 | 184 | −4 | hint-caption 12→8 |
| motion | 408 | 368 | −40 | 四行重排、meter 整行 |
| input | 146 | 144 | −2 | 行内 8 |
| selection | 154 | 152 | −2 | 行内 8 |

其余 20 张高度不变（`space` 1,599 / `line` 677 / `light` 152 / `alpha` 404 / `material` 284 / `toggle` 192 / `slider` 192 / `tools` 228 / `label` 406 / `badge` 24 / `container` 171 / `list` 606 / `item-card` 208 / `menu` 370 / `empty` 240 / `notice` 178 / `sheet` 360 / `alert-dialog` 390 / `splash` 768）。

- **`docH` 12,259 不变**：间距只在右栏内改，主栏位置与页高未受影响。
- 改后分布收敛：`margin-top` = `8`×42、`4`×11、`-8`×1、`-4`×1；`gap` = `8/8`×90、`16/16`×37、`4/4`×36、`12/12`×6、`8/12`×8、`8/16`×4、`0`×13。

### 4.1 有意保留的 6 处非四阶值

- `-8` × 1、`-4` × 1：`tabs` 胶囊条上提、`notice` 关闭键贴边 —— 是位置手法，不是节奏，改成正数会把元素推离所属块。
- `6/6` × 22、`3/3` × 14、`2/2` × 6：`space` 标尺条距、`palette-ramp-step`、`meter` 段距 —— **演示标尺本身就是数据**，改成 8 就画错了。
- `0/32` × 1：`splash` 的刻意分段。

## 5. 没做的事

- `docH` 12,259 与工单 ≤11,500 的差口仍未动（属 R146 记录的三条路，待拍板）。
- `.spec-caption` 38 条内容层面未梳理（P2 #9），本轮只统一了它的 `margin-top`。
- 抽屉 ≤1359 满高、`tabs` 三个 `.t2-row` 是否并轴，均待产品口径。

## 6. 门禁

- `node tools/preflight.mjs` — **PASS 0 项未过（10/10）**，`storybook-ui.html@bc2d7785`。
- `node tools/check-workbench.mjs` — **0 error（W1–W4 全过）**，W3「舞台 0 张横滚」、W4「32 张 context 一致」。
- `node tools/check-dom-balance.mjs` — 0 error。
- `node tools/check-surface-radius.mjs` — 0 error / 0 warn（UI-27）。

## 7. 对照图

`preview/p4/r172-before|after-roles.png`、`r172-before|after-motion.png`、`r172-before|after-button.png`
（424 宽右栏模拟页，after 用当前 CSS，before 用 R170 前快照 `/tmp/sb-before-r169.html` 的 CSS，`data-mode="day"`，2×。）
