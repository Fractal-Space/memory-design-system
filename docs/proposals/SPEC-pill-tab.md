# 组件规格：Pill Tab（像素分段胶囊）

> 状态：原型 `preview/pill-tab.html` / `preview/pill-tab.png`，未并入 `storybook-ui.html`
> 日期：2026-11-28 · 第二版（第一版用了 border-radius + DM Mono，不是素，已废弃）

## 0. 第一版错在哪（存档，避免回退）

| 错 | 症状 | 正解 |
| --- | --- | --- |
| `border-radius: 4px/2px` | 角是连续弧线，3× 放大后边缘糊 | `clip-path: var(--cut-corner)`（4px 两级台阶） |
| `border: 1px solid` | 1px 边在缩放里变成灰影 | `box-shadow: inset 0 0 0 var(--space-edge)`（2px 硬边） |
| `font-family: var(--font-mono)` | DM Mono 是矢量字，字口是圆的 | `var(--font-pixel)` + `-webkit-font-smoothing:none` + `font-smooth:never` |
| 面直接画在按钮盒上 | 裁切会把命中区切掉 | 面放 `::before` 独立裁切层，盒子不裁（照抄 `.btn` 结构） |

## 1. 为什么是"方的 pill"

真 pill 是 `border-radius:100px`，端点是半圆 → 在像素风里等于一条连续弧线，与"角只走 2px 两级台阶"冲突。这里把 pill 定义成**方胶囊**：切角 4px（2 步 × 2px），侧边完全竖直，任何倍数放大都不产生亚像素。

## 2. 解剖

| 部位 | 值 | 说明 |
| --- | --- | --- |
| 轨高 | 40px（lg）/ 32px（sm） | 落在 8pt 网格上 |
| 内距 | 2px（= `--space-edge`） | 与边框同宽，item 底沿正好贴住轨道内底 |
| item 高 | 36px（lg）/ 28px（sm） | 轨高 − 2×2px |
| 间距 | 2px | 选中块的底沿不会连成一片 |
| item 内距 | 0 16px（lg）/ 0 8px（sm） | 触摸命中 ≥44px 由命中层保证 |
| 角 | `clip-path: var(--cut-corner)`，lg 4px 两级 / sm 2px 一级（`--cut-button: var(--cut-step)`） | 不新造第三档 |
| 轨底 | `#1A1629`（`surface-sunken`） | 比卡片底再沉 1 档 |
| 轨边 | `inset 0 0 0 2px #74718C`（`border-subtle`） | 3.63:1，是必要边界 |
| 字 | `var(--font-pixel)` 12px，`letter-spacing:0` | 像素字体，关抗锯齿 |
| 未选中字 | `#A9A8B4`（`text-secondary`）7.25:1 | |
| 选中字 | `#EAE8E2`（`text-primary`）13.89:1 | |
| 选中面 | `#262140`（`surface-overlay`），只比轨亮 1 档 | 不给全描边，否则读成三个独立按钮 |
| 选中断言 | `inset 0 -2px 0 #8A80EC`（`action-primary`） | 和 `.btn` 的"底沿"是同一个语言与同一个 2px |

## 3. 状态

| 态 | 视觉 |
| --- | --- |
| default | 轨道 + 全 secondary 字，无面 |
| hover | 字升到 primary；**不加描边、不位移**（避免和选中抢信号） |
| selected | 面亮 1 档 + 2px 紫底沿 + primary 字 |
| pressed | 面下沉 2px、底边收 2px，字跟着 `translateY(2px)`（同 `.btn:active`） |
| focus | 3px `#8A80EC` 外描边，offset 2（画在未裁切的盒子上） |
| disabled | 字降到 `#615F76`，无 hover、无 focus |

## 4. 行为

- `role="tablist"` + `role="tab"` + `aria-selected`；轨道 `aria-label` 必填。
- roving tabindex：仅选中项 `0`。
- `←/→` 循环、`Home/End` 跳首尾、`Space` 选中。
- 2–5 项等宽；>5 横向滚动（`scroll-snap-type:x mandatory`，移动端轨高抬到 40）。
- 与底部 Tab bar 区分：Tab bar 是图标导航（`#tab` 卡），本组件是页面内分段选择。

## 5. 验收

- [ ] 3× 放大：角是 2 级台阶、边是 2px 实心、字口无灰阶
- [ ] 选中底沿贴住轨道内底，两端各缺 2px（台阶角），不越界
- [ ] 与 `.btn` 并排时都走 `--cut-corner` 与 2px 边，看不出两套角
- [ ] `←/→` 可切、焦点环可见、`aria-selected` 同步

## 6. 待定

1. sm 档保留（切角退成 2px 一级），还是干脆只留 lg 一档？
2. hover 现在只换字色，要不要加 2px 顶亮线（会与底沿形成上下夹层，可能过重）。
