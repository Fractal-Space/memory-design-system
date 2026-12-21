# R192 · DS 前置二件（解锁 House APP 的 B / C / D 段）

> 状态：**待施工（只出单，未动码）** ｜ 日期：2026-12-21 ｜ 分支：`design-tweaks`
> 影响文件：`design-system/components.css`（`.sheet` 家族）、`design-system/palette-grid.js`（新建）、`storybook-ui.html`（sheet 标本补一行）
> 上游：R190（Designer 已确认落点）· R191（App 侧执行单，被本单阻塞）
> 是否改码：**是**（未动）｜ 位次：本单落完，R191 的 B / C / D 才可开工

## 0. 复制即用 prompt

```text
【流转】Designer 已定规格（notes/R190-house-designer-confirm.md §1–§2）。你是 DS 执行者，按 A → B 两段施工，段间停一次。

在 /Users/d502/Desktop/apg/roomful（macOS，Bash，分支 design-tweaks）执行 notes/R192-ds-sheet-variant-and-palette-grid.md。

只改：design-system/components.css 的 .sheet 家族段末、新建 design-system/palette-grid.js、storybook-ui.html 的 sheet 标本卡与 PREVIEW 表。
禁改：tokens.css 任何键值（本单不新增 token）；house-app.html（属 R191）；index.html（生成物，改源后跑 node tools/sync-storybook-entry.mjs）。
禁：自绘 SVG、写裸 hex / 裸 px / 裸 ms、!important、改既有组件观感。
禁：commit / push / 建子 agent / 操控用户 Chrome 或 Safari；截图只后台 headless。
写完 palette-grid.js 后，确认 <script> 引入顺序：icons.js / meter.js 之后、页面脚本之前。

每段结束跑 node tools/preflight.mjs，报「本段 error 数 + 三份指纹」。
```

## 1. 一句话

补两件被 House APP 依赖而 DS 侧还没有的东西：`.sheet` 的满高变体，和调色板网格的 L3 共享脚本。两件都是「页面本来在私自实现、现在收回组件层」。

## 2. 事实与依据

| 件 | 现状 | 依据 |
| --- | --- | --- |
| `.sheet` 无满高形态 | `components.css:1376–1402` 只有 `data-open` 变体，`.sheet__panel` 无 height → 默认内容撑高。house 用页面 `height:100%` 硬掰成满高（SS-1 报 2 条 overlap） | R190 §1 实测：满高形态是必要的，且用变体等价替换后三档几何逐值不变 |
| 调色板网格无共享脚本 | house `2884–2910` 的 `buildGroups()` 在页面造 `.pal-group` / `.pal-grid` / `.pal-swatch`，容器有 2 个（`#palette-groups` / `#palette-groups-side`） | playbook §2 判定树：两处以上复用 + 造 DOM + 绑监听 → L3 |

## 3. 施工

### A · `.sheet` 满高变体（`components.css`，接在 `.sheet` 家族段末）

```css
/* R192：满高形态。默认形态是内容撑高（.sheet__panel 不设 height）；
   full 用于内容远高于一屏、需要整屏抽屉 + 内部滚动的场景（当前唯一消费方：#palette-popup）。
   声明与页面原先的覆盖逐条等价，R190 实测三档几何零变化。 */
.sheet[data-size="full"] .sheet__panel{height:100%;flex:1 1 auto;min-height:0;display:flex;flex-direction:column;overflow-y:auto;overscroll-behavior:contain}
.sheet[data-size="full"] .sheet__body{height:100%;justify-content:flex-start;overflow:hidden}
```

**文档站标本同步**（playbook §3.3：通用组件状态要在文档站可见）：`storybook-ui.html:2541` 的 `<article class="card span-6" id="sheet">` 内，在现有 demo 之后加一行 full 变体样张（同一个 `.sheet` 结构 + `data-size="full"`，容器限高避免撑爆标本）；`PREVIEW` 表 `sheet:` 条目的 `stories` 增加一项 `{label:'Sheet · full', of:[...]}`。

**不要**把 full 写成默认；不要给 `.sheet` 本体加 height。

### B · `design-system/palette-grid.js`（新 L3 共享脚本）

对外一个方法，页面只传数据与回调：

```js
paletteGrid.render(container, { groups, selected, onSelect, label })
```

**契约**

| 参数 | 类型 | 说明 |
| --- | --- | --- |
| `container` | Element | 挂载点（当前 2 个：`#palette-groups` / `#palette-groups-side`） |
| `groups` | `[{label, keys:[...], use}]` | 由页面传入（`PALETTE_GROUPS`），脚本不内置任何文案 |
| `selected` | string \| null | 当前选中色键 |
| `onSelect` | `(key)=>void` | 点选 / 键盘确认时回调 |
| `label` | `(group)=>string` | 分组标题文本，默认 `g.label + ' · ' + g.keys.length`；页面可传以走自己的文案来源 |

**DOM 与类名**（全部页面私有前缀，不借 `menu__group` 等组件部件）

```text
container
└─ .pal-group                 （flex column，间距由 house 样式给）
   ├─ p.pal-group__label      （标题，样式只引 --type-* / --color-text-*）
   ├─ .pal-grid
   │   └─ .pal-swatch × n     （role=button, tabIndex=0, aria-pressed）
   │        └─ i（色块，background 由 JS 上色）/ b（色键名）/ span（hex）
   └─ p.pal-use               （用法说明，来自 group.use）
```

**行为要求**

1. 选中项 `aria-pressed="true"`，其余 `aria-pressed="false"`；`is-sel` class 只做视觉，不承担语义。
2. `click` 与 `keydown`（`Enter`、`Space`，`Space` 必须 `preventDefault`）都触发 `onSelect`。
3. 重复调用 `render()` 要能整体重建（原 `buildGroups` 第一行 `box.innerHTML=''` 的语义保留）。
4. **不写任何色值到 CSS**：色块 `background` 由入参 hex 内联，属数据非样式（与现状一致）。
5. **不引 token、不写 px**：尺寸/间距/字号全由 house 的 `.pal-*` 样式提供。

## 4. 可测断言

1. `components.css` 内 `.sheet[data-size="full"]` 命中 2 条规则；`.sheet__panel` 基础规则仍**无** height。
2. `storybook-ui.html` 的 `#sheet` 卡内出现 full 变体样张，`node tools/check-workbench.mjs` 仍 0 error（标本不溢出）。
3. `docs` 门禁与 conformance 不因新脚本报红；`palette-grid.js` 内 grep `#[0-9a-f]{3,6}` 命中 0（无裸色值）、grep `[0-9]+px` 命中 0。
4. 加载顺序：`palette-grid.js` 在 `icons.js` / `meter.js` 之后、页面脚本之前（grep `<script src=` 行号验证）。
5. `node tools/preflight.mjs` **11/11 PASS**；`check-single-source` 计数不变（本单不消 house 的 open，消 open 在 R191）。

## 5. 不做清单

- 不新增 token（`.sheet` 变体只用既有 `--size-status` / `--size-home-area` 等既有引用；palette-grid 不引 token）。
- 不改 `.sheet` 既有 `data-open` 行为、不改开合动效。
- 不把 `#palette-title` 的 `menu__group` 改动（那是 house 静态标记，属 R191 范围且明确不动）。
- 不动 `house-app.html`，不动 `tokens.css`。
- 不手改 `index.html`。

## 6. 回执模板

```text
R192 回执 · <日期>
A：components.css 加 <n> 条规则；sheet 标本 <已补/未补>；workbench <0 error>
B：palette-grid.js <行数>；裸色值 <0>；裸 px <0>；加载序 <位置>
门禁：preflight <11/11>；指纹 components@<...> storybook@<...> index@<...>
未决：<...>
```

## 7. 验收前置核对（Designer 独立实测，2026-12-21T16:0xZ）

单已出，码未落，四项检查全空：

| 检查 | 命令 | 结果 |
| --- | --- | --- |
| `.sheet` 满高变体 | `grep 'data-size="full"' design-system/components.css` | **0 命中** |
| 文档站标本 | `grep 'Sheet · full' storybook-ui.html` | **0 命中** |
| L3 脚本 | `ls design-system/palette-grid.js` | **不存在** |
| 页面侧可调 | `typeof window.paletteGrid`（headless） | **`undefined`** |
| token 新增 | `grep '--size-icon' tokens.css` | 仍是 24 / 16 / 32，**无新增**（符合本单「不新增 token」） |

判定：**0/2 未落**，R191 的 B / C / D 继续 BLOCKED。本单是唯一解阻件，位次应排在 R191 收口之前。

## 8. 施工记录（Designer 落码，2026-12-21T16:3xZ）

| 段 | 落点 | 内容 |
| --- | --- | --- |
| A | `design-system/components.css`（`.sheet` 家族段末、`prefers-reduced-motion` 之后） | 三条规则：`.sheet[data-size="full"]{overflow:hidden}`、`...[data-size="full"] .sheet__body{height:100%;justify-content:flex-start;overflow:hidden}`、`...[data-size="full"] .sheet__panel{height:100%;flex:1 1 auto;min-height:0;display:flex;flex-direction:column;overflow-y:auto;overscroll-behavior:contain}` —— 与 house 原三条页面覆盖逐条等价（含原 `#palette-popup{overflow:hidden}`，否则删页面覆盖会把溢出内容放出来） |
| A-标本 | `storybook-ui.html` `#sheet` 卡 | 加 `.phone.sheet-frame.sheet-frame--full` + `<div class="sheet" id="sheet-demo-full" data-size="full">`，8 条 `.menu__item` 撑出内部滚动；标题文案 `Tools · full` |
| A-PREVIEW | `storybook-ui.html` `PREVIEW` 表 | `sheet.stories` 增 `{label:'Sheet · full',of:['.sheet-frame--full']}`；已跑 `sync-storybook-entry.mjs` |
| B | `design-system/palette-grid.js`（新建） | `paletteGrid.render(container,{groups,template,selected,resolve,onSelect,label})`；克隆页面 `<template>`、造私有类 `pal-swatch`、设 `aria-pressed` / `is-sel`、绑 click 与 Enter/Space（`preventDefault`）；不写色值不写尺寸 |
| 图标 | 样张用的 `data-icon` | 首版误用未登记名（`sun-max`/`cube`/`ruler`/`trash`），`check-conformance` 与 UI-15 各报一次，已全部换成已登记图标（`sun`/`box`/`frame`/`minus`） |

**门禁**：`preflight` 11/11 PASS；`sync` PASS（`index.html ← storybook-ui.html@7fa3f6e5`）。

**契约微调（相对 §3 原文）**：原表写 `paletteGrid.render(container,{groups,selected,onSelect,label})`，实落多两个参数 —— `template`（页面声明骨架，避免脚本持有 `menu__group` 这类组件类名）和 `resolve(key)=>hex`（色值解析留在页面，脚本不碰色表）。其余一致。
