# SB86 — Storybook Preview 跟手与无选中态（2026-11-29）

> 接在 `SB85-storybook-card-interactions.md` 之后读。主要文件：`storybook-ui.html`。快照：`archive/storybook-ui-2026-11-29-1601-preview-follow.html`。
> 这轮只修 Preview 跟随与 active 卡视觉，不动 SB84/SB85 的排版、映射、抽屉焦点。

## 一、问题

- SB85 把 `updateActive()` 写成“第一张 `bottom > cutoff`”，但循环没有在首个命中处 `break`，实际会一路走到页底最后一张卡。
- 结果：页面在顶部时 Preview 仍停在 Alert；点击 TOC 后平滑滚动途中，Preview 会被中间卡抢走。
- SB85 同时加回了 `.card.is-active` 的 2px 顶部紫线，与用户“删掉选中态”的口径冲突。

## 二、改动

- `updateActive()`：命中第一张 `bottom > cutoff` 的卡即 `break`，当前阅读线落在哪张卡就显示哪张。
- TOC 点击：先 `holdSpy()` 锁 900ms，再 `setActive(target,true)` + smooth 滚动；`scrollend` / `wheel` / `touchstart` 释放，点击目标不会被中间卡覆盖。
- 卡片标题点击仍是即时预览入口；点击先 `holdSpy()`，避免 demo 搬动引起页面高度变化时被 scroll 事件弹回；桌面只切右栏，1024 下开抽屉。
- 删除 `.bento > .card.is-active{box-shadow:inset 0 2px 0 var(--color-action-primary)}`；`setActive` / `is-active` 逻辑保留，仅去掉视觉选中态。
- `DESIGN-UI.md §7.4` 补一条现状：Preview 跟随首个 `bottom > cutoff`，点击锁到滚动结束，active 卡不画描边。

## 三、验收

- 1440 Night 顶部：Preview 为 `Primitives · L1 · Color`，不再停在 Alert。
- 1440 Night `#list`：Preview 为 `List · Component · List`，TOC 当前项为 List。
- 顶部与 `#list` 的 active 卡都没有顶部紫线。
- `check-ui` 0/0、`check-house` 0/0、`check-contrast` 0/0；`preflight` 余 2 项旧问题：`conformance` 的 `hero-room-v2/v3` 未加载 `icons-ui.js`，`doc` 的 `[S6]` 旧 `.nav-chapter` / `#room-grid` 探针，不是本页回归。

## 四、不要回退

- 不要恢复“遍历到最后一张 `bottom > cutoff`”的写法和 active 卡 2px 顶线。
- 不要动 SB85 的 `PREVIEW_SOURCE` 映射、TOC `aria-current`、故事标签键盘、1024 抽屉焦点。
- 不要重新引入卡片/章节的程序化焦点框；输入类控件自身的 `:focus-visible` 仍保留。
