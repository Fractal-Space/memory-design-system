# R137 · 导航与目录可用性（工单）

> 状态：**待执行** ｜ 日期：2026-12-21 ｜ 分支：`design-tweaks`
> 影响文件：`storybook-ui.html`、`index.html`（顶栏与 `.worktoc`）
> 是否改码：**是**（目录结构 / 交互 / 窄屏抽屉）
> 上游：R131 目录三级收起、R124 目录重排、R133 顶栏

## 0. 复制即用 prompt

> 修 `storybook-ui.html`（与 `index.html` 同构）的导航与目录可用性问题，按下面 P0→P2 顺序：① `≤1359` 目录消失但没有替代入口，照 `workpreview` 的 toggle + scrim + `is-open` 做目录抽屉；② 首屏 12 组 `details` 全 closed 导致 31 条条目一条不可见，改成「默认展开含当前项的组」+ 目录内部滚动；③ 当前项只有字色、31 条里定位不到，给 12% 紫面与 `radius-8`；④ 条目从 `<button>` 改 `<a href="#id">`、`aria-current` 只在当前项写；⑤ 顶栏两颗 tab 统一 `min-width:138`。改完 1440/1280/390 三档出图，`preflight` 保持 9/9。

---

## 1. 实测（2026-12-21，headless 1440 dpr2 / 390 dpr3）

| 事实 | 数值 |
| :--- | :--- |
| `.worktoc` 消失断点 | `≤1359px` → `display:none`（`storybook-ui.html:1103-1104`） |
| 375/390 下目录 | `display:none`、`w=0`，**无抽屉、无按钮、无替代入口** |
| `workpreview` 对比 | 同断点有 `__toggle` + `__scrim` + `is-open` 抽屉兜底 |
| `details` 状态 | `total:12`、`open:0` → **31 条 `.worktoc__item` 全部 h=0** |
| 首屏目录可见行 | 只剩 9 个 `.worktoc__subgroup`（28 高）+ 2 个章头 |
| 条目尺寸 | 32 高、12px、`padding-left:34`、`border-left:2px transparent` |
| 全展开后 | `scrollHeight 1466` vs `clientHeight 912`（`overflow:auto`，可滚 554） |
| 当前项样式 | `.is-current{border-left-color:transparent;color:text-primary}` + `.idx` 转紫，**无面块** |
| 条目语义 | `<button>`（无 href），每条都写 `aria-current="false"` |
| 顶栏 tab | `Foundations` **138×56** vs `Components` **130×56**（`padding:0 12` + 文本宽） |
| 可聚焦元素 | **127** 个，无 skip link |

## 2. P0-A · 1360 以下没有目录（最硬的一条）

**问题**：`@media (max-width:1359px){.workbench .worktoc{display:none}}` 把目录整块关掉，而右侧 `workpreview` 在这个断点有抽屉兜底。结果是 **1280 / 1024 / 768 / 390 全部无目录**——文档站最核心的「跳章节」在这些宽度直接断掉，用户只能从头滚到 31 条末尾。

**改法**：照 `workpreview` 的三件套做目录抽屉，不另设计一套。

1. 顶栏 tools 区加按钮（与 `Preview` 并列，顺序在它左边）：`<button class="worktoc__toggle" id="toc-toggle" aria-expanded="false" aria-controls="worktoc">Toc</button>`；`≤760` 只留图标（`grid`），`aria-label="Contents"`。
2. 目录本体在 `≤1359` 从 `display:none` 改成抽屉：`position:fixed; left:0; top:0; bottom:0; width:min(320px,86vw); transform:translateX(-100%); transition:transform var(--motion-slide)`，`is-open` 时 `transform:none`。
3. 复用同一个 `scrim` 元素（现已存在，用于 preview）——**不要加第二个遮罩层**，两个抽屉共用、按打开者记 `data-owner="toc|preview"`。
4. 关闭：scrim 点击 / Esc / 选完条目后自动关。

**验收**：1280 与 390 下点 `Toc` 抽屉滑入、目录可滚、点条目后关闭并滚到锚点；两个抽屉不会同时打开。

## 3. P0-B

> **2026-12-21 复核：本项已被 R144 T5 覆盖** —— Designer 要求恢复「三级默认收起」，改取混合方案（只展开当前章节组，其余收起，手动开合不被抢）。P0-B 的「常显」不再有效。
 · 首屏 12 组全收起，31 条一条看不见

**问题**：`details{total:12, open:0}`。首屏目录只有 9 个组标题（`Colors 2` / `Typography 2` / `Space & form 2`…）+ 2 个章头，**任何一条实际章节名都看不到**。想浏览结构必须连点 12 次；而当前项在第 1 组，收起状态下连「我在哪」也看不见。

**改法（二选一，建议 B2）**

- **B1 最小改动**：初始化时只 `open` 含当前项的那一组，其余保持收起；并在 summary 上补 `aria-expanded`。代价：仍要点 11 次才能看全貌。
- **B2 去掉折叠，改常显 + 内部滚动**（推荐）：31 条 × 32 + 9 组头 × 28 = **1244**，目录可用高 **912**，`overflow:auto` 实滚 332——目录本来就能滚，折叠省下的高度换不到可用性。
  - 组头从 28 压到 24（`padding:8px 4px 4px 26px` → `4px 4px 2px 26px`），总高 31×32 + 9×24 = **1208**。
  - 当前项进入目录时自动 `scrollIntoView({block:'nearest'})`（R131 已有滚动同步逻辑，改为不依赖 `details`）。
  - `details` 保留 DOM 但不作为显示开关（`open` 恒真），或直接换成 `<div>`——**不要留一个永远 open 的 details**，屏幕阅读器会念「可折叠」却点不动。

**验收**：1440 首屏能看到 `01 Color ramp` … `31 Alert dialog` 全部 31 条（允许滚动）；当前项在可视区内。

## 4. P1-C · 当前项只靠字色，31 条里定位不到

**问题**：`.worktoc__item.is-current` 只把文字从 `text-secondary` 提到 `text-primary`，外加 `.idx` 转紫。31 条同字号同位置，字色差在 12px 上是**最弱的一档信号**；而列表行、顶栏 tab、pillbar 的选中态都是 12% 紫面。同一套系统里「当前」有四种表达。

**改法**：`is-current` 加 `background:color-mix(in srgb,var(--color-action-primary) 12%,transparent)` + `border-radius:var(--radius-8)`，`padding-left` 34→26（让面块左缘与组头对齐，编号仍在 2.4em 处）；删掉 `border-left:2px solid transparent` 这个已无用途的占位（`is-current` 里那句 `border-left-color:transparent` 是死规则）。

**验收**：当前项面块左右边缘与组头文字左缘对齐（`padding-left:26` + 面块无额外 inset）；夜态 12% 紫仍可辨（不足则按 R133 一级 tab 的夜态补偿抬到 18–22%）。

## 5. P1-D · 条目是 button 不是链接

**问题**：`.worktoc__item` 全为 `<button>`，无 `href`。后果：不能新标签打开、不能复制「某章节」的 URL 给同事、浏览器后退不回上一节——这是文档站最常见的两个动作。

**改法**：`<button class="worktoc__item">` → `<a class="worktoc__item" href="#<组件 id>">`；样式选择器随之从 `button.worktoc__item` 改为 `.worktoc__item`（现有规则已用类名，无需改）。`aria-current` **只在当前项写 `="true"`，其余不写属性**——现在 31 条全带 `aria-current="false"`，读屏会逐条播报状态，属噪音。

**验收**：`document.querySelectorAll('.worktoc__item[aria-current]').length === 1`；`getAttribute('href')` 均非空；Cmd+点击能开新标签。

## 6. P1-E · 三级层级靠缩进，字号全是 12px

**问题**：章头（`FOUNDATIONS 11`）、组头（`Colors 2`）、条目（`01 Color ramp`）**同为 12px mono**，层级只靠 `padding-left` 4 / 26 / 34 与全大写/句首大写。

**改法**（不新增字号档，只用现有 token 拉开节奏）：

- 章头：`--type-micro` 12 + `letter-spacing:.1em` 全大写 + `color:text-primary`，上间距 24、下 8。
- 组头：12 + 全大写 + `color:text-secondary`，上间距 **16**（现在 8）、下 4，计数 `em` 右对齐用 `text-disabled`（现在是 secondary，与标题同色）。
- 条目：12 + 句首大写 + `text-secondary`，当前项 `text-primary`。
- 组头与条目之间不再用额外留白——层级靠「大写 vs 句首大写 + 间距 16 vs 0」。

**验收**：收起缩进差后仍能一眼分出三级；`FOUNDATIONS` 与 `Colors` 不再只是字重相同、只差缩进。

## 7. P2-F · 顶栏两颗 tab 不等宽

`Foundations` 138 vs `Components` 130（`padding:0 12` + 文本差 8px）。切换时面块宽度变化、左缘跳动。

**改法**：`.nav-toggle{min-width:138px;justify-content:center}`；窄屏 `≤760` 时改 `min-width:auto`（不然两颗缩名后留白过大）。**不动** `inset:8px 0` 与 12% 面色。

## 8. P2-G · 无 skip link

127 个可聚焦元素，键盘用户从 `brand` 走到正文要过 10 个顶栏控件 + 目录 43 个。

**改法**：`<body>` 第一个子元素加 `<a class="skip" href="#workbench">Skip to content</a>`，`:focus` 时出现在左上（`position:fixed; top:8px; left:8px; z-index:...`），样式沿用 `.btn.btn--sm.btn--secondary`。列表页 `index.html` 同构。

## 9. 验收汇总

- `node tools/preflight.mjs` → **PASS 9/9**。
- 三档出图：`preview/p5/r137-1440.png`（首屏 31 条可见 + 当前项面块）、`r137-1280-toc.png`（抽屉打开）、`r137-390-toc.png`（抽屉 + 图标按钮）。
- 断言：`details` 不再承担显示开关；`.worktoc__item[aria-current]` 计数 = 1；`.worktoc__item` 全部 `tagName === 'A'` 且 `href` 非空；`.nav-toggle` 两颗 `width` 相等；两个抽屉不会同时 open；375 下 `scrollW == 375`。
- 四项自检：层级（章/组/条目三级可辨）· padding（面块与组头左缘对齐，无补偿值）· 移动端（抽屉可开合、不遮顶栏）· 多语言（`Contents` / `目录` 文案变长不改行高）。

## 10. 不做

- 不重做顶栏结构（R133 已定版，只动 `min-width` 与 tools 里的 Toc 按钮）。
- 不给目录加搜索框（31 条不值得一次检索交互；等条目过 60 再说）。
- 不改 `workpreview` 的既有行为，只把 scrim 变成两个抽屉共用。
- 不在目录里加第二套图标。

## 0.1 复核（2026-12-21，读单时实测，1440 / 1280 / 390 三档）

复核方式：`index.html` 注入探针，`load+2s` 取 DOM 与 computed。结论：**§1 表绝大多数成立，三处要改数**。

| 条目 | 工单写 | 实测 | 处置 |
| :--- | :--- | :--- | :--- |
| `.worktoc__fold` 数量 | 12 | **9**（章 2 + 组…；`document.querySelectorAll('.worktoc__fold').length`） | 改数；P0-B 的「连点 12 次」→ 9 次 |
| 当前项样式 | 只靠字色，**无面块** | **已有** `background:action-primary 12%` + `radius 8` + `padding-left 20`（computed `color(srgb .31 .21 .66 / .12)`） | **P1-C 只剩「左缘对齐」**，不需要再加面块；`padding-left` 现值 20 不是工单写的 34 |
| `aria-current="false"` | 31 条全带 | 1440：**31 条带属性**；1280 / 390（目录 `display:none`）：**0 条** | P1-D 断言要写清视口，否则会在窄屏误判「已修好」 |

其余复核为**成立**：

- `@media (max-width:1359px){.workbench .worktoc{display:none}}` → 1280/390 `display:none`、`w=0`、`#toc-toggle` 不存在、无 skip link（`hasSkip:false`）。
- `details`：9 个 fold、`open:0`、31 条 `.worktoc__item` **`visibleItems:0`**（全部 h=0）。
- 条目全是 `<button>`（`itemTags:["BUTTON"]`），无 `href`。
- 顶栏：`Foundations` **138×56** / `Components` **130×56**（P2-F 成立）；`≤500` 下两颗同 54×52。
- `.workpreview__scrim` 已存在（可直接复用给目录抽屉）。
- 可聚焦元素：1440 下 **116**（工单写 127，量法略差，量级一致）。

**另记一条**：1440 下 `.worktoc` `scrollHeight === clientHeight === 725`（全收起时本来就不滚），所以 P0-B 选 B2「常显 + 内部滚动」后要用展开态重量一次（工单算的 1244 vs 912 是展开后数据，方向一致）。

---

## §7 落码记录（2026-12-21）

### 7.1 七项落码对照

| 项 | 工单要求 | 落码 | 实测结果 |
| --- | --- | --- | --- |
| P0-A | ≤1359 目录做成抽屉 | `@media (max-width:1359px)` 里把 `display:none` 换成 `position:fixed` 左抽屉（`width:min(320px,86vw)`、`height:100dvh`、`background:var(--color-surface-default)`、右边 1px 线），复用 `#workpreview-scrim`，`.is-open` 走 `--motion-enter`；新增 `#worktoc-toggle`（左下浮动，≤719 收 16px）与头部 ✕；`body.toc-open{overflow:hidden}`；Esc / scrim / 条目点击三路关闭；`matchMedia(1360)` 命中时自动收起 | 1280 / 1024 / 768 / 500 全部 `position:fixed`、`toggleVisible:true`；1440 `tocPos:sticky`、`tocToggleVisible:false`；两抽屉互斥（`openPreview` 先 `closeToc`，`closePreview` 不再粗暴撤 scrim） |
| P0-B | 折叠改常显（B2） | 生成器 `<details>/<summary>` → `<div>/<div>`；删 `toggle` 监听、`tocClosedByUser`(WeakSet)、`tocAutoOpen`、`setActive` 里的 `fold.open=true`；删 `.worktoc__fold:not([open])>.worktoc__items{display:none}` 与全部 summary/caret 样式 | `detailsInToc:0`、`foldOpen:0`、`visibleItems:31`（五档视口一致） |
| P1-C | 当前项面块对齐 | 复核后**不改 padding**：面块左缘 20 = 组头图标列左缘 20，本来就对齐；只删死声明 `border-left-color:transparent` | 1440 当前项面块与 FOUNDATIONS 图标列同一条竖线 |
| P1-D | 条目 button → 链接 | `worktoc__item` 改 `<a href="#id" data-target>`；`setActive` 只在当前项写 `aria-current="true"`，其余 `removeAttribute`；点击 `preventDefault` 后仍按 −80 偏移自滚 | `itemTags:["A"]`、`hrefsOk:true`、`ariaCurrent:1`、`ariaCurrentFalse:0`（1440） |
| P1-E | 三级层级 | 章头全大写 12px / 组头句首大写 12px（R131 已把组头转 lowercase）/ 上间距 20→16 档、章头 24；计数 `text-secondary → text-disabled` | 见证据图左列：CONTENTS → FOUNDATIONS → colors → 行，四级视觉重量递减 |
| P2-F | 两颗 tab 等宽 | `@media (min-width:761px){.topnav .nav-toggle{min-width:138px;justify-content:center}}` | `navWidths:[138,138]`（1440/1280/1024/768）；≤760 `[54,54]` |
| P2-G | skip link | `<a class="skip-link" href="#workbench-main">Skip to content</a>` + `<main id="workbench-main" tabindex="-1">`；仅 `:focus-visible` 出现（`translateY(-200%)→0`） | `skipLink:true`、`skipTarget:true`、`skipHref:"#workbench-main"` |

### 7.2 落码中撞到的三处（工单没写，属于实现细节）

1. **目录排版原嵌在 `@media (min-width:1360px)` 里**：抽屉一开，条目就丢掉 `display:flex` / 省略号 / idx 列，行会竖着堆。处理：把 `.worktoc__head|__groups|__group|__group-head|__subgroup|__item|__idx|__foot` 这 30 条提到顶层（只作用于 `.worktoc*`，桌面零影响），只把「吸顶高度」留在桌面媒体查询内。
2. **R115 的 `.workbench .worktoc{top/height/background}` 在后文**（`:1305`）用同特异度把抽屉的 `top:0`、`height:100dvh`、`background` 全部改回吸顶值，首版抽屉透出 hero。处理：抽屉选择器抬到 `.shell.workbench > .worktoc`。
3. **抽屉里组头 `position:sticky;top:-4px` 会骑到 CONTENTS 头上**：那是给 220 宽、无头部侧栏调的。处理：抽屉内 `.worktoc__group-head{position:static}`，并给 `__head span` 加 `nowrap`（首版「31 cards」被挤成两行）。

### 7.3 自检四项

- **层级**：页 > 章（CONTENTS）> 组（FOUNDATIONS/COMPONENTS）> 子组（colors…）> 行（01–31），只靠大小写 + 间距 + 计数色，不新增字号档、不新增线。
- **padding**：抽屉 16/12；行 32 高、`padding-left:20`（= `--row-indent`）；组头 26 起（保留 R131 缩进）。
- **移动端**：500（headless 下 375/390 被夹到 500）`scrollW==innerWidth`（500=500），抽屉 320 + scrim 关闭区；≤719 开关 16px 内缩，Contents 左下 / Preview 右下不打架。
- **多语言**：新增可见文案只有 `Contents` / `Skip to content` / `Close contents`，与既有 `Preview`、`Contents` 同族；未引入新 key，`messages.js` 未动。

### 7.4 门禁与证据

- `node tools/sync-storybook-entry.mjs` 已跑；`node tools/preflight.mjs` **PASS 9/9**（本章改动后的 `storybook-ui.html@f30b2346`；`house-app.html` 指纹随并行会话变动）。
- 证据：`preview/p4/r137-nav-toc.png`（1584×4130，3 行 × 2 列：1440 BEFORE/AFTER、1280 BEFORE/AFTER(抽屉开)、500 AFTER(抽屉开)/1280 AFTER night）。
- DOM 断言口径见 §9，五档视口（1440/1280/1024/768/500）实测全部通过。

### 7.5 遗留（未做，需拍板）

- 抽屉没有焦点陷阱（`role="dialog"` + 循环 Tab）；当前只有 Esc / scrim / ✕ 三路关闭 + 打开时聚焦当前项。
- P0-B 与 R131「三级默认收起」相反，是按本章 §3-B2 推荐执行的；代价：1440 侧栏可见行数从 9 个组头（全图）变成约 5 行（需内部滚动）。若更想保留全图，可退回「首屏展开当前组、其余收起」。
