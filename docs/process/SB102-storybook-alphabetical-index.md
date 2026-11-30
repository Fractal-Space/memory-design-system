# SB102 · Storybook 目录：大分组保留，组内 A–Z

> 2026-11-29。用户明确：大标题 / 大分组仍按 Ground / Parts / Assembly 走，只在每个分组内部按字母表排序；不是把整页拆成 A–Z 字母段。

## 1. 命名

目录标题先消除同名泛称：

- Primitives → Color ramp
- Roles → Semantic roles
- Type → Type scale
- Case → Letter case
- Space → Space scale
- Line → Line weights
- Corner → Corner steps
- Light → Light roles
- Motion → Motion tokens
- Opacity → Opacity levels
- Material → Material surfaces
- Icon → Icon set
- Tab · tier 2 → Tab tier 2
- Menu / Dropdown → Menu dropdown
- Menu / Long-press → Menu long-press

卡片 h3 与 TOC 共用同一标题，不再出现「目录叫一个、卡片叫另一个」。

## 2. 分组与排序

- 分组仍是 `01 Ground` / `02 Parts` / `03 Assembly`。
- `Line weights` 和 `Menu dropdown` / `Menu long-press` 仍归 Parts，不按首字母重新分章。
- 每个 chapter 的 `.bento` 内按 `data-title` 的 A–Z 排序；跨组不混排。
- 排序在 DOM 移动后进行，再重建 chapter map 与 TOC；编号仍全局 `01–32`，与卡片标题上的 `.card-seq` 一一对应。

## 3. 当前结果（组内顺序）

- Ground：Color ramp, Corner steps, Letter case, Light roles, Material surfaces, Motion tokens, Opacity levels, Semantic roles, Space scale, Type scale。
- Parts：Button, Container, Icon set, Input, Label, Line weights, Menu dropdown, Menu long-press, Selection, Slider, Toggle。
- Assembly：Alert dialog, Badge, Empty state, Hint, List, Notice, Pill tab, Sheet, Tab bar, Tab tier 2, Tools。

## 4. 规范检修

- 去掉 `components.css` toggle 拇指上的 `cubic-bezier(.2,0,0,1)`，统一走 `--motion-slide` 的 linear；DESIGN-UI §7 对应描述同步改为 linear。
- App drawer bar 延迟从裸 `.08s` 改 `var(--duration-120)`；hero cloud 的裸 `.32s` 改 `var(--motion-enter)`。
- 保留 hero 插画件自身的逐帧时长（`DESIGN.md §ANIM` 管），不把它们误改成 UI token。
- 未接管浏览器；视觉排序与目录滚动由用户刷新确认。
