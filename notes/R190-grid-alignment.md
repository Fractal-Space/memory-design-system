# R190 · 网格与对齐落码（2026-12-21）

## 改了什么

| # | 位置 | 改动 | 效果 |
| --- | --- | --- | --- |
| 1 | `tokens.css:116-118` | 新增 `--col-lead:200px` / `--col-main:720px` / `--col-trail:424px` | 三栏宽从裸 px 变 token |
| 2 | `storybook-ui.html:1254` | `200px minmax(0,720px) 424px` → `var(--col-lead) minmax(0,var(--col-main)) var(--col-trail)`；`gap:24px` → `var(--space-24)` | 同值替换，零视觉差 |
| 3 | `storybook-ui.html:1072` | `.panel__head{padding:0 16px}` → `padding:0 var(--panel-px)` | **一规则修两栏** |
| 4 | `storybook-ui.html:1367` `:1710` | `.worktoc__group-head` / `.worktoc__fold-head` `gap:7px` → `var(--space-8)` | 组头文字与子项序号同基线 |

## 实测对比（1440 昼）

| 项 | 改前 | 改后 | 误差 |
| --- | --- | --- | --- |
| 左栏 栏头标题 vs 内容组 | 40 / 36 | **36 / 36** | 4 → 0 |
| 右栏 栏头标题 vs 舞台 | 1009 / 1017 | **1017 / 1017** | 8 → 0 |
| 组头文字 vs 子项序号 | 65 / 66 | **66 / 66** | 1 → 0 |

根因：`.panel__head` 硬写 16，而 `.panel` 的 `--panel-px` 是 12（lead）/ 24（trail），栏头与内容各用一套内距。改成引 `--panel-px` 后，两栏各自归位。

## 门禁

`preflight` **11/11 PASS，0 error**（`index.html ← storybook-ui.html@bc5abc16`）。

## 冲突（未硬改，留单）

**R190-C1 · W3 断言 vs 收回横向滚动兜底**

- 实测：58 个 `.pv-src` 逐个解除 `overflow-x:auto` 后测真实内容宽，**真溢出 0**。
- 断言：`check-workbench.mjs:154` 按 R163 要求 `liveOverflow ∈ ['auto','scroll']`，注释写明「hidden/clip 就是把样本裁掉」。
- 冲突：规范要求「不许横向滚动兜底」，门禁要求「必须可滚」。两者不能同时成立。
- 处置：**已回滚**该处改动，在 CSS 注释记明。待 W3 改为「`stageScroll == 0` 且逐卡 `sw ≤ cw+2` 即通过、不强制 `auto`」后一并收。

## 未做（下一步）

1. **卡内 8 列栅格**：现在 `.bento` 内卡片靠 `.span-*` 定宽，未校验是否都落 76 / 168 列；
2. **`.count` 11 处 11 个位置**（x 325–410.4）—— 标题后缀，是否钉列待定；
3. **42 条 `#workpreview-stage …` `#id` 补丁** → 容器查询（属原批 3）。
