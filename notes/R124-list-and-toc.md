# R124 · 列表样式 + 目录（TOC）样式

> 编号：R124 ｜ 状态：**已落码** ｜ 日期：2026-12-20 ｜ 分支：`design-tweaks`
> 影响文件：`storybook-ui.html`、`index.html`（末尾 `/* R124 列表 + 目录 */` 补丁块）、目录条目模板（`title` 属性）
> 上游：R118b（三栏 200px + TOC 短名）、R123（线预算方向）

## 一、问题（改前实测，1440×900 dpr3）

| 件 | 实测 | 问题 |
| --- | --- | --- |
| 目录条目文字宽 | **87 px** | 7 条被截：Semantic roles 104、Corner radius 97、Line weights 89、Motion tokens 97、Opacity levels 104、Material surfaces 126、Alert dialog 89 |
| 三级标签 | group / subgroup / item 全部 uppercase + 同字号 | 层级只靠缩进，读起来是 31 行平铺 |
| 当前项 | 2px 左边线 + overlay 底 + 紫数字 | 线与 `r8` 圆角打架，三重信号 |
| 目录线 | head 下 1 条 + foot 上 1 条 | 一栏两条通栏线 |
| `.menu__item` | hover 与 `[aria-checked]` 都带 2px 文字下划线 | 与 14% 底 + 4px 左条叠加，选中行三重信号 |
| 组头 | `.menu__group` / `.list__group` 40 高、字距 .08em | 比行还高，节奏压过内容 |

## 二、改法

1. **宽度**：`@media (min-width:1360px){.shell.workbench{grid-template-columns:220px minmax(0,1fr) 424px}}`。**必须同媒体同选择器**——媒体里原规则是 `.shell.workbench`（0,2,0），补丁块写在 `</style>` 前若只写 `.workbench` 会被压回 200px（本轮踩过）。
2. **条目**：`padding 6px 4px 6px 20px`、`gap 6`、`idx` `2.4em → 1.7em`、去 `letter-spacing`、去 `border-left`。
3. **层级**：subgroup 去 `text-transform:uppercase`、去 `.06em`，字体 `--type-micro`、字重 400、`--color-text-secondary`；group head 保持大写（唯一一级大写）。
4. **当前项**：只留 `--color-surface-overlay` pill（`r8`）+ 紫 `idx`。
5. **吸顶**：`.worktoc__group-head{position:sticky;top:-4px;background:var(--color-surface-default)}`（`.worktoc` 本身 `overflow:auto`，吸顶有效）。
6. **线**：`.worktoc__foot{border-top:0}`，只留 head 下 1 条。
7. **列表 / 菜单**：`.menu__item` 删两处 2px 下划线；组头 40 → 32、字距 .08 → .04；`.list__row` hover 12% → 8%、active 20% → 14%。
8. **兜底**：目录条目加 `title="${title}"`，名字再变长时悬停可看全名。

## 三、验收（实测）

- 目录溢出条目：**0**（`over: []`）；栅格 `220px 700px 424px`。
- 条目文字宽 87 → **118 px**；Material surfaces 126 也放下。
- 门禁：`check-contrast` 0/0（26 键）、`check-ui` 0/0（4 条记录）、`check-conformance` 0/0、`check-house` 0/0 → **preflight PASS 6/6**。
- 截图：`/tmp/r124_toc_before.png`、`/tmp/r124_toc_after.png`、`/tmp/r124_menu.png`、`/tmp/r124_list.png`、`/tmp/r124_menu_night.png`。
- 回滚：`/tmp/storybook.before-r124.html`、`/tmp/index.before-r124.html`（整文件）。

## 四、不做

- 不动 `tokens.css`（影 / 线值归 R123 提案 A，未拍板）。
- 不动列表行高（48 是 `--size-target`，属 R112 口径）。
- 不做目录搜索框 / 折叠组（用户本轮只要样式）。
