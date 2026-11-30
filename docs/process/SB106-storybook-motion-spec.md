# SB106 · Storybook 动效规范与工作台入场串联（2026-11-29）

## 问题

- `Colors` 组头（含 Component / Board Tweaks 入口）不在 reveal 队列里，页面进入时先露出，卡片后才出现。
- TOC / Preview、章节头、卡片各跑一套时间，快速滚动时会出现“先看到内容、再补动画”的断层。
- Review 只修局部，没有一条覆盖整页的入场顺序。

## 结论

规范落在 `DESIGN-UI.md §7`，本节只记录落地口径。

### 时间槽位

| L2 | 值 | 用途 |
| --- | --- | --- |
| `--motion-feedback` | 120 + linear | hover、按压、label |
| `--motion-state` | 200 + linear | 选中、TOC / Preview 切换、nav ink |
| `--motion-slide` | 200 + linear | thumb、关闭、遮罩 |
| `--motion-enter` | 320 + linear | 面板滑入、revealIn、hero 文本 |
| `--motion-page` | 420 + linear | 保留槽位，不挂整页 |

### 页面入场顺序

1. Hero 幕、物件、文案、统计按现有 hero 时间线落定。
2. `heroready` 后 **TOC + Preview 两栏先成立**。
3. 章节头 → lead / rule → `.chapter-subhead`（含 Tweaks 入口）→ 卡片，每 `60ms` 起一个，各 `320ms` `revealIn`。
4. 滚动入场 `rootMargin: 0 0 -4% 0`、`threshold: .02`；队列按 DOM 顺序补发，不按滚动另起一条。

## 落地

- `storybook-ui.html`：`body` reveal 选择器加入 `main .chapter > .chapter-subhead`；队列间隔 `70 → 60`；IO 触发 `-10% → -4%`；首帧用 `html.js` gate 压住工作台，reveal 挂载前不露 Colors 组头。
- 顶栏 Navigation：章节号去掉，`box/grid` 图标；单条 2px `nav-ink` 200ms 平移/改宽；当前章 7% 主色底。
- Preview / TOC：`previewIn`、`contextIn`、TOC 当前项统一 200ms。
- 抽屉：面板 320ms 滑入，bar 120ms opacity，body 60ms 后 200ms opacity + 4px translate。
- reduced-motion 下全部 `none`，直接落终态。

## 验收

- `Colors` 组头、两个 Tweaks 按钮、第一张 Color ramp 卡必须同组入场，不能提前露出。
- 从 hero 滚到任一 `.chapter-subhead`，组头与卡片按顺序出现，不出现“组头已在、卡片才来”。
- 快速滚动时只有一条队列，不重复重播。
- `prefers-reduced-motion` 下无过渡、无隐藏内容。
