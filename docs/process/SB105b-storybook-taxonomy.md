# SB105b · Storybook 分类体系重做（2026-11-29）

## 问题

- `Ground / Parts / Assembly` 是建造隐喻，不是 Storybook 分类；用户看目录无法判断组件在哪。
- `Colors` 只在 Ground 内做子组，Typography 未合并，Tab 被拆成 `Pill tab / Tab tier 2 / Tab bar` 三张带编号的卡；同一组件被写成两个顶层标题，目录像施工清单而不是组件库。
- TOC 与卡片编号仍按旧 32 卡生成，分类变动后编号会错位。

## 结论

顶层只保留两章，按 Storybook 语义：

| 章 | 组 | 条目 |
| --- | --- | --- |
| 01 Foundations | Colors | Color ramp / Semantic roles |
| | Typography | Type scale / Letter case |
| | Space & form | Space scale / Corner steps |
| | Line & light | Line weights / Light roles |
| | Motion & depth | Motion tokens / Opacity levels / Material surfaces |
| 02 Components | Controls | Button / Input / Selection / Toggle / Slider / Tools |
| | Display | Icon set / Label / Badge / Container / List |
| | Navigation | Tabs / Menu |
| | Feedback & overlays | Hint / Empty state / Notice / Sheet / Alert dialog |

- 总计 11 + 18 = 29 张卡；编号 01–29 由 DOM 顺序生成，TOC 与卡标题一一对应。
- 同一组件只保留一个卡：`Tabs` 合并 pill / line / bar 三种形态，`Menu` 合并 dropdown / long-press 两种打开方式；变体在卡内，Preview 用 story 切换。
- 不再在运行时移动 `line` / `menu`，也不再做组内 A–Z 排序；分类与 authored order 直接写进 DOM，TOC 只跟随。

## 文件

- `storybook-ui.html`：两章 DOM、`data-toc-group` 9 组、TOC 两章、`PREVIEW_SOURCE` / `STORIES` 改为 `tabs` / `menu`。
- `copy-manifest.js`：删除 `pill-tab` / `tab2` / `tab` / `menu-dropdown` / `menu-context` 五个 registry entry；新增 `tabs` / `menu`，补齐 `badge`；18 个组件卡全部有 Tokens / Code 入口。
- `archive/storybook-ui-2026-11-29-1900-before-storybook-taxonomy.html`：改动前快照。

## 验收边界

- 静态结构校验：29 个 `article`、无重复 ID、所有 `#hash` 有目标、7 段内联脚本 `node --check` 通过。
- 视觉验收需用户手动刷新；agent 不操控 Chrome / Safari。
