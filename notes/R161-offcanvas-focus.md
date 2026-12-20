# R161 · 关着的抽屉仍在可聚焦序列里（P0 可访问性，已落码）

- 日期：2026-12-21
- 体检口径：`index.html` × 1440 / 1024 / 768 / 390，逐宽统计"几何在视口外、但 visibility 可见"的 `a/button/input/[tabindex]`
- 结论：**修前 1024 与 768 各有 34 个**（其中 33 个在 `#worktoc`：32 个章节链接 + 1 个关闭键；1 个在 `#workpreview`）。抽屉只是 `transform:translateX(±100%)`，`visibility` 仍 `visible`，所以键盘 Tab 和读屏都能摸到视口外的东西。

## 改法（CSS only，`storybook-ui.html` ≤1359 断点）

```css
.shell.workbench > .worktoc{
  transform:translateX(-100%);visibility:hidden;
  transition:transform var(--motion-slide),visibility 0s linear var(--motion-slide);
}
.shell.workbench > .worktoc.is-open{
  transform:none;visibility:visible;
  transition:transform var(--motion-enter),visibility 0s;
}
/* .workbench .workpreview 同构：同样加 visibility 门 */
```

关抽屉时延迟 0s 线性隐藏（滑出动画结束后才不可见），开抽屉立刻可见。JS / DOM / 组件未动。

## 验收（已测）

| 宽度 | 修前可见离屏控件 | 修后 | 抽屉可开 |
| --- | --- | --- | --- |
| 1440 | 0 | 0 | 常驻三栏不受影响（toc/rail `visible/sticky`） |
| 1024 | **34** | **0** | 点 Contents → `visible`，32 个链接可聚焦 |
| 768 | **34** | **0** | 同上 |
| 390 | 34 | 0（另有 5 个 `pillbar__item` 离屏，见 R152 P2） | — |

门禁：`preflight` PASS 9/9（`storybook-ui.html@802cdc75`）；控制台 0 error / 0 broken image。

## 同类隐患（未改，留档）

- 抽屉内其余 `aria-hidden` 语义仍未补（`inert` 更彻底），但 `visibility:hidden` 已让它离开可聚焦序列与 a11y 树，够用。
- `.pillbar` 是 `width:max-content;max-width:100%;flex-wrap:nowrap`，**没有横向滚动**，390 下 5 个子项直接溢出被裁。
