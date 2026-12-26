# R110a · 施工单：主页外壳去像素化（Day 覆盖件 / 气泡 / 工具栏）

> 编号：R110a ｜ 状态：**部分被 R112b 取代** ｜ 日期：2026-12-20 ｜ 分支：`design-tweaks`

> 编号唯一化：**R110a**（原始编号 R110 同日有 2 份；同组：R110b-day-white.md）。索引见 `notes/INDEX.md`。

> 状态：**待执行，本文不改任何代码**。
> 日期：2026-12-20。分支 `design-tweaks`。上游口径：`R101-p2-atoms.md` D1/D3/D11、`R104-day-palette.md` §5、`R109-button-levels.md`。
> 写入时刻指纹：`tokens@4e2a58f5` · `components@2d117769` · `house-app@14c39da5`。开工前重记一次。

## 0.0 复制即用 prompt

```text
在 /Users/d502/Desktop/apg/roomful（macOS，Bash，分支 design-tweaks）执行 notes/R110-home-shell.md。

先读三份，别先改代码：
1. 本文件（H1→H5）
2. notes/R101-p2-atoms.md §2.2、§2.3（D1/D3/D11）
3. notes/R109-button-levels.md §2（按钮四级口径，别回潮）

执行规则：
- 严格按 H1→H5 顺序，一批一收工，跑门禁、写回执，再进下一批。
- 只允许改：design-system/tokens.css、design-system/components.css、house-app.html（仅本单点名的段落）、daily/2026-12-20.md。
- 禁改：assets/、preview/（只增截图）、portrait.js、house-app 的 ART / pal32 / 帧索引、archive/、design-system/icons.js、icons/、fonts/、tools/、README.md、docs/process/。
- 不 commit、不 push、不建分支、不建子 agent（COLLAB §0.2）。
- 不操控用户的 Chrome/Safari；截图只用独立 headless 实例（临时 profile）。
- 先跑 §3 前置闸门；OPEN-6 未回填就停，不要自行选 A/B。
```

## 1. 一句话

主页的“旧感”不在房间，而在压在房间上的外壳：Day 下 `tabscrim` 把底部 132px 洗成近白、底栏胶囊变白、气泡和工具条读的是“页面表面色”。本单给覆盖件一层**不随模式翻的暗玻璃**，并把气泡与工具条收进圆角体系。

## 2. 现状（实测，不是推断）

| 项 | 实测/代码事实 | 位置 |
| --- | --- | --- |
| 底栏衬底 Day | 采样 `rgb(248,248,251)`，最底一格 **100% 不透明** | `house-app.html:114–118` |
| 底栏衬底 Night | 采样 `rgb(34,28,49)`，与 Day 是两套语义 | 同上 |
| 底栏胶囊轨 | Day 采样 `rgb(253,253,254)`，对衬底 **1.02:1**，只剩 1px `line-2` | `components.css:1152–1161` |
| 气泡 | 直角、1px `action-primary` 边、`alpha-hint` 86% overlay、`nowrap` | `house-app.html:41–50` |
| 工具条 | 48 宽竖条，无圆角；`inset 1px border-subtle` + 顶部 30% 内光；Day 下是浅灰玻璃 | `house-app.html:61–90` |
| 工具条按钮 | 已 r12，但 hover 面 = `surface-overlay 88% + default`（Day 变白），字色 `text-primary`（Day 变深墨） | `components.css:54–97` |
| 画布 aria | 写死 `A room at night…`，Day 下不成立 | `house-app.html:778` |
| 加号 | `#5036A9` / 48 / r14 / `shadow-raised` | 已新，**不动** |

## 3. 前置闸门（不过就停）

1. **OPEN-6 回填 = A（覆盖件恒暗玻璃）**。理由是房间插画恒为深蓝，Day 只提亮外壳页面；白底栏压深蓝会糊成白块。若回填 B，本单 H1/H2/H4 全部作废，只留 H3/H5。
2. 工作树有未提交改动（R105/R106/R109 与 W1/W4）；先 `git status` 记录，再重记三个文件指纹，与本文不一致就在回执里写清差异。
3. 基线门禁（执行前实测）：`check-contrast` 25 键 0/0 · `check-house` 0/0 · `check-ui` 18 error · `preflight` 既有 FAIL，条目不得增多。

## 4. 批次

### H1 · tokens：覆盖件表面五键 + tabscrim（0.5h）

`tokens.css` 的 `:root` 基块（**不要**放进 `[data-mode='day']`，这几个值夜昼同值）：

```css
/* 覆盖件表面（R110）：压在插画上的外壳层，不随 data-mode 翻。 */
--color-surface-chrome: color-mix(in srgb, var(--color-ink-900) 82%, transparent);
--color-surface-chrome-raised: color-mix(in srgb, var(--color-ink-900) 88%, transparent);
--color-line-chrome: rgb(255 255 255 / .10);
--color-accent-chrome: var(--color-violet-300);
--color-text-on-chrome: var(--color-sand-200);
```

`house-app.html:114–118` 整段替换（高度 `--size-scrim` 132 不动，停点 34 / 98 / 132 不动）：

```css
.tabscrim{background:linear-gradient(to top,
  color-mix(in srgb,var(--color-ink-950) 86%,transparent) 0,
  color-mix(in srgb,var(--color-ink-950) 62%,transparent) var(--size-home-area),
  color-mix(in srgb,var(--color-ink-950) 34%,transparent) calc(var(--size-home-area) + var(--size-tab)),
  transparent 100%)}
```

验收：

| 量 | 期望 |
| --- | --- |
| 衬底采样 `y=790` | **≤60**（目标 40–55） |
| 房间采样 `y=560` | 与改前差 ≤3/通道 |
| 132px 内抬亮 | 不超过 8 级 |

### H2 · 底栏胶囊：chrome 变体 + 选中色（0.5h）

`components.css` 在 `.tabbar .pillbar` 段之后新增（**不改 `.pillbar` 默认**，storybook 样张仍走页面表面）：

```css
.tabbar .pillbar[data-surface="chrome"]{
  background:var(--color-surface-chrome-raised);
  box-shadow:inset 0 0 0 var(--line-w1) var(--color-line-chrome);
  -webkit-backdrop-filter:blur(var(--blur-chrome)) saturate(var(--sat-chrome));
  backdrop-filter:blur(var(--blur-chrome)) saturate(var(--sat-chrome));
}
.tabbar .pillbar[data-surface="chrome"] .pillbar__thumb{background:var(--color-accent-chrome)}
.tabbar .pillbar[data-surface="chrome"] .pillbar__item{color:color-mix(in srgb,var(--color-text-on-chrome) 74%,transparent)}
.tabbar .pillbar[data-surface="chrome"] .pillbar__item[aria-selected="true"]{color:var(--color-ink-900)}
```

`house-app.html:887` 的 `.pillbar` 加 `data-surface="chrome"`，其余属性不动。

验收：轨 48 / 滑块 40 / 内缩 4；滑块对轨 ≥3:1；选中字对滑块 ≥4.5:1（`ink-900` on `violet-300` 实测 ≈9）。

### H3 · 气泡（0.3h）

`house-app.html:41–50`，只改这几行：

```css
background:var(--color-surface-chrome-raised);
border:var(--line-w1) solid var(--color-line-chrome);
border-radius:var(--radius-12);
color:var(--color-text-on-chrome);
box-shadow:var(--shadow-rest);
max-width:min(320px,calc(100% - var(--space-32) * 2));
white-space:normal;
```

`top` / 字 12 / `line-height:1.5` 不动。验收：r12、边 1px、rest 影；320 宽两行不溢出，`top=416` 与角色底 347 留 69。

### H4 · 工具条（0.5h）

`house-app.html` 的 `.toolbox`（`61–77`）：

```css
width:auto;padding:var(--space-4);
border-radius:var(--radius-14);
background-color:var(--color-surface-chrome-raised);
box-shadow:inset 0 0 0 var(--line-w1) var(--color-line-chrome),var(--shadow-rest);
```

同段补三条（否则 Day 下按钮读页面表面色，白面深字压暗玻璃）：

```css
.toolbox button:not(.btn){color:var(--color-text-on-chrome);border-radius:var(--radius-10)}
.toolbox button:not(.btn):hover::before{background-color:color-mix(in srgb,var(--color-text-on-chrome) 12%,transparent);background-image:none}
.toolbox button:not(.btn)[aria-pressed="true"]{color:var(--color-accent-chrome)}
.toolbox button:not(.btn)[aria-pressed="true"]::before{background-color:color-mix(in srgb,var(--color-accent-chrome) 22%,transparent);border-color:var(--color-accent-chrome);background-image:none}
.toolbox .tb-grip .dots i{background:color-mix(in srgb,var(--color-text-on-chrome) 58%,transparent)}
```

- 外框 56×184（grip 32 + 3×48 + 上下各 4），`top:424` / `right:24` 不动；内钮 48×48 命中区不变。
- 若 56 宽压到书架墨线 422/423：**不要自行缩按钮**，回执写 `OPEN-11：工具条外宽 56 与书架线冲突` 并停。

验收：外框 r14、内钮 r10（同心 14−4=10）、四边内缩 4；图标对玻璃底 ≥4.5:1；hover / 选中 / 按下三态都在暗玻璃上可读。

### H5 · 细节（0.2h）

- `house-app.html:778`：`aria-label` 改为随模式；在 `setMode(m)`（`:2558`）末尾同步：

```js
scene.setAttribute('aria-label', m==='day'
  ? 'A room in daylight, with a music box on the table'
  : 'A room at night, with a music box on the table');
```

- `data-mode` 初始为 day 时也要执行一次（初始化调用 `setMode` 或直接写一行）。
- **不改** `.stage` 的 4 层外框：那是浏览器预览的手机壳，产品内不复用。

## 5. 全局门禁（每批收工都跑）

```bash
node tools/check-contrast.mjs    # 25 键 0/0（本单不新增配对，见 §8）
node tools/check-house.mjs       # 0/0
node tools/check-ui.mjs          # ≤18，且不新增类别
node tools/preflight.mjs         # 既有 FAIL 条目不得增多
node tools/changelog.mjs "R110-<批>：<一句话>"
```

## 6. 证据

- 每批 2× 截图：`preview/p2/r110-<批>-day.png` / `-night.png`，画布裁到 376×812。
- 至少一张组合图：底栏 + 气泡 + 工具条同框，证明不是单件好看。
- 采样脚本结果贴进回执：`y=790` / `y=660` / 胶囊轨 / 选中字四处 RGB。

## 7. 收工回执（COLLAB §6）

```
[收工] HH:MM · R110 H2
改了什么：tokens 五键 + tabscrim；底栏 chrome 变体；house-app 加 data-surface
影响：Home 底栏与底部 132px 衬底（Memory/Me 页 page-scrim 不受影响）
门禁：contrast 25 键 0/0，house 0/0，ui 18（无新增），preflight 同基线
指纹：tokens@xxxx components@xxxx house-app@xxxx
截图：preview/p2/r110-h2-day.png / -night.png
采样：底栏 48,44,58 · 房间 560 行 Δ0 · 胶囊轨 40,36,49
未做/待决：OPEN-6 已回填 A；工具条 56 宽待真机确认（OPEN-11）
```

## 8. 明确不做

- 不改 `--size-scrim:132`、底栏 64 / home-area 34 / 页面内距 24 的几何。
- 不改加号（已 r14 + raised）、不改按钮四级（R109 已定）、不给按钮加第二道环。
- 不给房间 / 家具 / 角色 / 精灵加圆角、描边、阴影。
- 不碰 Sheet / Menu / Toggle：那是 R102 W3 / W5 的范围，本单只登记依赖，不重复施工。
- 不给 `tools/check-contrast.mjs` 新增 chrome 配对（属 P4 门禁改写）；本单用脚本手算，把数字写进回执。

## 9. 待决（不阻塞本单）

| # | 问题 | 建议 |
| --- | --- | --- |
| OPEN-11 | 工具条外宽 56 是否压书架线 | 先出 2× 图再定；压线则外宽回 48、去 padding、内钮仍 r10 |
| OPEN-12 | chrome 五键是否进 `check-contrast` 门禁 | 等 P4 统一加，避免本单改 tools/ |
| OPEN-13 | `.page-scrim`（Memory/Me）是否也换 chrome 口径 | 现在用紫雾 5%/2%，白纸上成立；先不动 |
| OPEN-14 | Day 下房间本体是否再提亮一档 | 画面层，另单 |
