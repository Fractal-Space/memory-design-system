# SB93 · 导航与标题编号

> 2026-11-29 17:00 · `storybook-ui.html` · 章节导航按运行时 DOM 重建；TOC 序号与每张卡标题共用同一组 01–29；章节、分组、卡标题的编号统一为等宽数字。

## 一、问题

- 顶栏 `Ground 10 / Parts 11 / Assembly 9` 与运行时 TOC 的 `9 / 11 / 9` 对不上：`line` 与两组菜单在脚本里被移进 Parts，但静态计数和 chapter head 没有跟着移动。
- 顶栏 `chapterSections` 是手写旧表：缺 `case / light / material`，把 `line` 留在 Ground，导致滚到新卡时顶栏章节不激活。
- TOC 有 `01–29` 序号，但卡标题没有对应编号；两套编号无法一一对应。
- 顶栏点击仍是硬跳；长距离跳转时滚动 spy 会穿过中间章节，顶栏 active 来回切。

## 二、改动

- **导航映射动态化**：`refreshChapterNav()` 从 `#foundations / #atoms / #components .bento > .card` 重建 `chapterSections` 与 `navTargets`；三张卡移动后由 workbench 调 `window.refreshChapterNav()`，顶栏 `em` 与 chapter `.count` 同时按实际卡数写回。
- **同一套序号**：workbench 在移动后给每张卡写 `data-seq`，并在 `h3` 前插入 `.card-seq`；TOC 直接读同一个 `data-seq`，所以卡标题 `01` 与目录 `01` 一一对应。当前是 `01–29`。
- **分组编号**：TOC group head 增加 `01 / 02 / 03`，与顶栏、chapter head 的章节号同源。
- **数字样式**：`.card-seq` 12px mono、右侧 1px `--line-2` 分隔、等宽数字；TOC `.idx` 固定 `2.4em` 右对齐；chapter / topnav / group 编号统一 `font-variant-numeric:tabular-nums` 与 `letter-spacing`；active 卡和当前 TOC 项编号转 `--color-action-primary`。
- **跳转交互**：`scrollToTarget()` 在点击后锁 950ms 导航 spy，默认 `smooth`，`prefers-reduced-motion` 回 `auto`；TOC / 卡标题点击同时锁 workbench spy 与顶栏 chapter；TOC `focus-visible` 用 inset focus ring，不再无焦点。
- **TOC 跟手**：`setActive()` 里新增 `ensureTocItem()`，只在 TOC 容器内调整 `scrollTop`，把当前项拉进可视区（上下各留 12px），不带动页面滚动。滚到 Alert dialog（29）时，目录必须同时滚到 29，而不是停在顶部。

## 三、当前计数

- Ground `9`：palette / roles / type / case / space / light / motion / alpha / material。
- Parts `11`：icons / label / button / input / selection / toggle / slider / container / line / menu-dropdown / menu-context。
- Assembly `9`：pill-tab / tab / sheet / list / tools / hint / empty / notice / alert-dialog。
- 合计 29 卡，TOC `29 cards`。

## 四、验收

- 29 个 `article` / 29 个 `</article>`，3 个 `section` / 3 个 `</section>`，无重复 id。
- 8 段 inline JS `node --check` 全过。
- 未启动 / 接管 Chrome、Safari；1440 / 1024 / 390 的实际滚动与编号视觉需用户手动刷新复核。
- 快照：`archive/storybook-ui-2026-11-29-1705-toc-follow.html`（SHA1 `832fe316`）。

## 五、下一位不要回退

> 不要把手写 `chapterSections` 加回来；不要在移动前固定顶栏计数。TOC 序号和卡标题必须继续读同一个 `data-seq`，分组 `01/02/03` 与顶栏同源。跳转的 950ms 锁是为了不让 smooth scroll 穿过中间章节，不要把 `holdChapterNav()` 删掉；`ensureTocItem()` 只滚目录自身，别改成 `scrollIntoView` 带动整页。
