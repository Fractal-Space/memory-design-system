# R101b · P2 原子组件重设计（提案 v1，本轮不动代码）

> 编号：R101b ｜ 状态：**待决 · 老提案待销账**（2026-12-21 盘点：OPEN-1…6 多数已被 R102/R109/R112b 落码覆盖，待逐条核对关单；OPEN-6 已被 R112b 推翻）｜ 日期：2026-12-20 ｜ 分支：`design-tweaks`

> 编号唯一化：**R101b**（原始编号 R101 同日有 2 份；同组：R101a-depixel-shell.md）。索引见 `notes/INDEX.md`。

> 状态：**提案，未落代码**。依据 `notes/R101-depixel-shell.md` 锁定决策 + `design-system/tokens.css` 已落地的 `--radius-*` / `--shadow-*`。
> 范围：`design-system/components.css` 里的原子层。分子/容器（plate、list、menu、item-card、tabbar 底板）只在被原子引用处提口径。
> 不动：画面层、图标体系（pixelarticons + `crispEdges`）、字族（Doto / DM Mono）、色彩 21 键、尺寸梯（32/48/56、图标 16/20/24）、linear 四档动效。

## 1. 现状问题（位置 + 数值）

| 问题 | 位置 | 实测/代码事实 |
| --- | --- | --- |
| 形状靠台阶裁切 | `components.css` 27 处 `clip-path:var(--cut-corner*)` | Button `:151/159`、工具栏 `:68`、Hint `:283`、tab-add `:323`、Toggle `:536/541`、Field `:621/626/640/649`、Choice `:696`、Menu `:792/842`、Badge `:1384/1388`、Pillbar `:1208/1213/1221/1236` |
| 立体靠四向边 + 高光 | 35 处 `rim/bevel/sheen` | `.btn::before` 一条规则叠 4 个 inset + 1 条 6px sheen 渐变；`.toggle__track::before` 叠 3 个 inset |
| 硬投影 | `drop-shadow(2px 2px 0 …)` | 工具栏 `:68`、Button `:195`（`--b-drop`）、Hint `:279`、tab-add `:331`、Menu `:777` |
| 描边必须双层裁剪 | Toggle `:536/541`、Badge `:1384/1388`、Pillbar `:1208/1213` | 因为矩形 `inset` 描边会被台阶切断，只能“本色铺底 + 内缩 1px 面” |
| 文字垂直位移补偿 | `.btn` `:163` `padding:0 16px var(--space-edge)` | 为 2px 底沿补的 1px，按下时字比面慢半拍 |
| 像素图形 | Loader `:448`（`crispEdges`）、Badge dot 8×8 方块、Choice 方块 | 与“标准控件”语言冲突 |

## 2. 总则（新规范的 6 条）

1. **形状只有圆角**：删掉一切 `clip-path` 台阶；圆角按高度取档，同心圆角 = 外层 − 内缩。
2. **面与边**：控件默认 1px `--line-3`；`--line-w2/w4` 退出控件描边，只留强调线（底栏、分组线）。
3. **立体两档**：`--shadow-rest`（静态件）、`--shadow-raised`（浮起/primary/浮层）。删除 `--rim/--bevel/--sheen`、硬投影、Pressed 位移里的 2px 档。
4. **焦点**：3px `--focus-color` 外环 + 2px offset；有圆角后 `outline` 会跟随圆角，不再需要 inset 环。
5. **图形标准化**：Loader = 细线圆环；状态点 = 圆点；勾选 = 常规对勾；加号 = 12px 圆角方块。
6. **保留**：字体、图标集、尺寸梯、色彩键、动效曲线。去像素化只动“形状/立体/图形”，不动排版与色彩身份。

### 2.1 圆角档位（唯一口径）

| token | 值 | 用在 | 不用于 |
| --- | --- | --- | --- |
| `--radius-sm` | 6 | 高 ≤24 的小件：Badge、Choice 框、tag(20)、内嵌在 12 容器里的行 | 按钮、输入框 |
| `--radius-md` | 8 | 32–56 控件：Button(sm/md/lg)、Field、工具栏按钮、Menu 行、Tab 滑块 | 卡片、浮层 |
| `--radius-lg` | 12 | 容器：plate、list--boxed、Menu 面板、Hint、tab-add、卡片、Sheet 头 | 24 高小件 |
| `--radius-xl` | 16 | 顶层 Sheet / Dialog 面板（本轮不给控件） | — |
| `--radius-pill` | 999 | 圆件：Toggle 轨/拇指、Slider 轨/拇指、纯文字 tag | **按钮**（不做胶囊） |

**同心公式**：`内层 = 外层 − 内缩`。Tab 轨 12 / 内缩 4 → 滑块 8；Menu 面板 12 / 内缩 4 → 行 8；Card 12 / 内缩 1 → 内嵌块 11（取 12，差值 <2 一律同档）。

### 2.2 v2 方向（2026-12-20 定）：细腻材质 + 偏大圆角方形，不做 pill

**这一节覆盖 2.1 的数值**；2.1 的档位语义（sm/md/lg）保留，只是值往上提。

圆角改为数值档，按高度比例取，硬上限 `r ≤ h / 3`（超过就自动读成 pill）：

| 档 | 件 | 高 | 圆角 | 比例 |
| --- | --- | --- | --- | --- |
| `--radius-6` | tag(20) | 20 | 6 | 0.30 |
| `--radius-8` | Badge、Choice 框 | 24 | 8 | 0.33（上限） |
| `--radius-10` | Button sm、Menu 行(44)、Tab 滑块(40 档用 8) | 32 / 44 | 10 | 0.31 / 0.23 |
| `--radius-12` | Button md、Field、工具栏按钮、Tab 滑块(48 档) | 48 | 12 | 0.25 |
| `--radius-14` | Button lg、tab-add、Tab 轨(48) | 56 / 48 | 14 | 0.25 / 0.29 |
| `--radius-16` | Card、plate、list、Menu 面板、Hint | — | 16 | — |
| `--radius-20` | Sheet / Dialog | — | 20 | — |
| `--radius-pill` | Toggle 轨/拇、Slider 轨/拇、纯文字 tag | — | 999 | 圆件例外 |

- 旧 `--radius-sm/md/lg/xl` 保留为单向别名（sm→8 / md→12 / lg→16 / xl→20），避免已消费处断裂；新代码只写数值档。
- 同心：Tab 轨 14 / 内缩 4 → 滑块 10；Menu 面板 16 / 内缩 4 → 行 12（44 高取 10）。

**材质只开 3 个通道**（这是“细腻”的全部来源，不再是四向 bevel）：

| 通道 | 夜 | 昼 | 用在哪 |
| --- | --- | --- | --- |
| 面渐变 | `linear-gradient(180deg, rgb(255 255 255 / .06), transparent 55%)` 叠基色 | `rgb(255 255 255 / .50)` | 控件与容器 |
| 上沿内光 | `inset 0 1px 0 rgb(255 255 255 / .10)` | `inset 0 1px 0 rgb(255 255 255 / .55)` | 只有 1px，只在顶边 |
| 外框 + 柔影 | 1px `--line-3`（控件）/ `--line-2`（容器）+ `--shadow-rest` / `--shadow-raised` | 同 | 控件 / 浮起件 |

- 大面（Card / plate / Sheet）可加 `--tex-grain` 噪点（2% 不透明、1×1 随机、`background-repeat`），控件不加——小件加噪点会赃。
- 明确禁止（就是上一轮被否的那套）：四向受光/暗边、双色 edge、`2px 2px 0` 硬投影、6px sheen 高光条、按下位移 2px。

**四条护栏**

1. `r ≤ h/3`：Badge(24) 只能 8，Tab 滑块(40) 只能 10，任何想给 24 高件 12 的写法直接违规。
2. 材质分三级（控件 / 容器 / 浮层），同屏同级只有一档；hover 不新增材质层，只改面色。
3. 圆角 + 1px 内光在 2× 下要过夜昼复测：内光不参与对比，边框仍走 `--line-*`。
4. 16px 图标槽、32 高控件是圆角的压力位：`r=10` 在 32 高上只剩 12 直边，必须先出 2× 截图再定。

### 2.3 模式优先级（2026-12-20 定）：Day 为主，Night 为次态

- 默认渲染 day；night 保留为可切换次态（`tweaks.html` / `index.html` 的模式条仍可用），不删夜值。
- 载体做法不改 token 结构：`:root` 仍保留夜为基底，四个页面根节点默认写 `data-mode="day"`；`house-app.html` 的 `MODE` 默认值由 `industrial?'day':'night'` 改为 `'day'`（`:1191`）。
- **画面层与外壳层分开**：`ART.day` 只把调色板提亮（`k #1B2B58 → #2A3A66`），房间仍是深蓝。因此压在画面上的件（底栏、Hint、工具栏、`tabscrim`）继续走暗玻璃（`chrome-island`），只有页面/文档壳走 light，否则亮底栏会糊成一块白。
- Day 侧材质要重给一遍（夜值在亮底上不成立）：
  - 面渐变：`rgb(255 255 255 / .50)`，只压顶部 40%；
  - 上沿内光：`inset 0 1px 0 rgb(255 255 255 / .55)`；
  - 投影：`--shadow-rest: 0 1px 2px rgb(0 0 0 / .10)`、`--shadow-raised: 0 2px 6px rgb(0 0 0 / .14)`（夜仍 .08 / .12）。
- Day 侧必须复测的组件对（夜为默认时没被压过）：secondary 面 `overlay #F7F4FA` 对卡片 `#ECE7F3`（≈1.06:1，只能靠 1px `line-2` 定形）、disabled 字对 `surface-sunken`、Badge 四 status 字对 overlay、3px focus 环对 `surface-default`。
- 门禁：`check-contrast` 22 键夜昼成对 + `check-house` + `check-ui`，并补一套 day 基线截图（现 `preview/` 多为夜）。

## 3. 逐组件规格

### 3.1 Button（`.btn`，两级三尺寸 + `.btn--icon`）

**几何**（hit area 仍是 48，不随视觉高度缩）：

| 档 | 高 | 圆角 | 左右内距 | 图标 | 图标-字距 | 字号 |
| --- | --- | --- | --- | --- | --- | --- |
| `--sm` | 32 | 10 | 12 | 16 | 4 | 12 |
| 默认 md | 48 | 12 | 16 | 20 | 8 | 14 |
| `--lg` | 56 | 14 | 20 | 24 | 8 | 16 |
| `--icon` | 32/48/56 方 | 10/12/14 | 0（正居中） | 16/20/24 | — | — |

- 垂直内距归零：删 `padding-bottom: var(--space-edge)`，字面居中，按下的 1px 由 `transform` 承担。

**面/边/投影**

| 级别 | 面 | 边 | 投影 | 字 |
| --- | --- | --- | --- | --- |
| Primary | `--color-action-primary` | 无（或 1px `action-primary-pressed` 仅 `prefers-contrast: more`） | `--shadow-raised` | `--color-text-on-action` |
| Secondary | `--color-surface-overlay` | 1px `--line-2` | 无 | `--color-text-primary` |

- 删除：`--btn-face` 的 `98% overlay + 8% default` 混色、六层 `--b-*` 边、`--b-drop`、`filter:drop-shadow`、`.btn::before` 独立裁切层。
- 实现改为：`.btn` 本体带 `border-radius` 与面，不再需要 `::before` 画面（保留 `::before` 只给 hover/pressed 覆盖色，`inset:0` + 同圆角）。

**六态**

| 态 | Primary | Secondary | 备注 |
| --- | --- | --- | --- |
| Default | 紫面 + raised | overlay 面 + 1px line-2 | |
| Hover | 面 `color-mix(面 92%, text 8%)` | 面 `color-mix(overlay 94%, text 6%)` | 只动一个属性 |
| Pressed | 面 `action-primary-pressed` + `translateY(1px)`，投影降 rest | 面 `surface-sunken` + `translateY(1px)` | 子元素不再单独位移 |
| Selected | 面 `action-primary-pressed`（字不变） | 面 `action-secondary` | 只换面，不叠环 |
| Focus | 3px `--focus-color` 环，offset 2 | 同左 | 取消 `is-focus` 的 outline 双写，统一 `:focus-visible` |
| Disabled | 面 `surface-sunken` + 1px `--line-1` + `text-disabled`，无投影 | 同左 | |
| Loading | 面不变 + Loader 16/20/24（见 3.9），字保留 | 同左 | 命中区不缩 |

**图标按钮**：仍是一个 `.btn` 加 `.btn--icon`（方宽、`padding:0`）。选中态 primary 走 `action-primary-pressed`，secondary 走 `action-secondary`，不加第二道环。

### 3.2 工具栏按钮（`.tools button` / `.demo-tool`）

| 项 | 新值 |
| --- | --- |
| 尺寸 | 48×48（不变），圆角 12，`background:none` |
| 静默态 | 无底板，只有 20 图标 |
| Hover | 面 `color-mix(overlay 88%, default)` |
| Selected | 面 `color-mix(action-primary 14%, overlay)` + 1px `action-primary` + 图标 `action-primary` |
| Pressed | 面 `surface-sunken`，`translateY(1px)` |
| 删除 | `::before` 裁切层、`drop-shadow(2px 2px 0)`、`space-edge` 下的暗边 |

### 3.3 Field（`.field` / `.field-note`）

| 项 | 现值 | 新值 |
| --- | --- | --- |
| 高 | 48 | 48 |
| 圆角 | 0（方块） | 12 |
| 边 | 2px `--line-2` | 1px `--line-3` |
| 面 | `overlay × alpha-tool` 半透 | `--color-surface-overlay` 实色（玻璃只留给 chrome 层） |
| 内距 | 12 | 12 |
| 字 | 16（`--font-pixel`→DM Mono） | 14 `--type-ui`，line-height 1.4 |
| 占位 | `text-secondary` | 不变 |
| Focus | 3px 外环 offset 2 | 不变（圆角后 outline 自然跟随），边不变色 |
| Error | 2px danger 边 | 1px danger 边 + 外环 danger（`0 0 0 1px` 内嵌不用） |
| Disabled | 字降级 | 面 `surface-sunken`、边 `--line-1`、字 `text-disabled` |

- `.field-note`：字 12、行高 16、`--color-feedback-danger`、距上 8，与 Field 左边对齐。

### 3.4 Choice（`.choice` + `.mark`，checkbox / radio 共用）

| 项 | 现值 | 新值 |
| --- | --- | --- |
| 框 | 24×24 方块 + 1px 内嵌 | 24×24，圆角 8（radio 走 pill） |
| 边 | `inset 0 0 0 1px border-subtle` | 1px `--line-3` 实边（圆角后不需 inset 技巧） |
| 面 | overlay 半透 | `--color-surface-overlay` |
| 选中 | 框变紫边 + 8×8 紫方块/自绘对勾 | 框面 `action-primary` + 12 对勾 `text-on-action` |
| 半选 | 8×8 方块横杠 | 10×2 圆角 1 横杠 `text-on-action` |
| 焦点 | 3px 环 offset 2 | 同左 |
| 禁用 | 边/点降灰 | 边 `--line-1`、面 `surface-sunken`、字 `text-disabled` |

- 对勾用 `icons.js` 的 `check`（pixelarticons），16 档，`crispEdges` 保留；**不自绘**。

### 3.5 Toggle（`.toggle`）

| 项 | 现值 | 新值 |
| --- | --- | --- |
| 轨道 | 48×24 方块切角 + 双层裁剪 | 48×24，圆角 pill，1px 边 |
| 关态 | 暗井面 + sheen + 3 层 inset | 面 `--color-surface-sunken`、边 `--line-3` |
| 开态 | `action-primary 60% + violet-700` + sheen | 面 `--color-action-primary`、边 1px `action-primary-pressed` |
| 拇指 | 16 方块切角 + 双色高光 | 16 圆，`left:4`、`top:50%`、位移 24 |
| 拇指色 | 两态 sand-200 | 关态 `--color-text-primary`（夜奶油/昼深墨）；开态 `--color-text-on-action` |
| 焦点 | 本色换 focus + 内缩环 | 3px 外环 offset 2（圆角能做外环了） |
| 禁用 | 槽 line-2、面 sunken、拇指灰 | 同口径，去掉全部 inset |
| 动效 | `translate` 200ms | 不变 |

- 拇指对轨道对比：夜 奶油 `#F1EBDD` / 暗井 `#0F0B16` ≈ 14:1；开态 深墨 `#0E0B14` / `#9B82FF` = 6.53:1；昼 深墨 / 浅沉面 ≈ 13:1、奶油 / `#5036A9` = 8.10:1。四组都过 3:1（非文本对比）。

### 3.6 Slider（`.slider`）

| 项 | 新值 |
| --- | --- |
| 轨 | 4 高，圆角 pill；已选段 `action-primary`，未选段 `--line-2` |
| 拇 | 16 圆，面 `--color-surface-overlay`，1px 边 `action-primary` |
| 拖动 | 拇面转 `action-primary`（反相），不加内阴影 |
| 焦点 | 3px 外环 offset 2 |
| 禁用 | 轨 `--line-1`、拇边 `text-disabled` |

### 3.7 Badge（`.badge`）

| 项 | 现值 | 新值 |
| --- | --- | --- |
| 尺寸 | 24 高、内距 6、字 12 | 不变（单档，不开 sm/lg） |
| 圆角 | 1 步台阶 `--cut-corner-sm` | 8 |
| 轮廓 | 双层裁剪 | 1px `--line-2` 实边 |
| 面 | overlay + sheen 上沿 | `--color-surface-overlay` 平涂 |
| 实心 | `action-primary` + 抬边 line-5 | `action-primary` + 1px `action-primary-pressed` 边 + 字 `text-on-action` |
| 状态 | 边/字取 feedback | 同口径，边取 `color-mix(feedback 45%, transparent)`，字取 feedback |
| 点 | 8×8 方块 | 8×8 圆点（`border-radius:var(--radius-pill)`），`currentColor` |
| 删除 | `::before` 裁剪层、`isolation/z-index:-1` 的规避写法 | 圆角 + 真边不需要夹层 |

### 3.8 Tab（`.pillbar` 通用 / `.tabbar` 底栏 / `[data-variant=line]`）

| 变体 | 轨 | 滑块 | 字 |
| --- | --- | --- | --- |
| 通用 md（48） | 48 高，圆角 14，1px `--line-2`，面 `--color-surface-overlay` | 40 高，圆角 10，面按 tone（primary/secondary） | 14 |
| 通用 默认（40） | 40 高，圆角 12，内缩 4 | 32 高，圆角 8 | 12 |
| `xs`（32，语言切换） | 32 高，圆角 8，无轨底板（纯按钮组） | 无滑块，选中=面 `overlay` | 12 |
| 底栏 `.tabbar .pillbar` | 48 高，圆角 14，1px `--line-2` | 40 高，圆角 10，面 `action-secondary` | 14 |
| `line` | 无容器、无圆角 | 无滑块，仅 2px 底线 + 1px 基线 | 14 |

- 取消原「轮廓层 + 内缩面」两层裁剪：圆角容器直接 `border`。
- 选中色只换面，不加描边、不加投影。
- **与 R101 §3.1 的差异**：原计划「三级底栏选中块用 pill」改为 12/8。理由：同一条轨只能有一个形状；pill 留给 Toggle / Slider / 纯文字 tag。若你要胶囊底栏，只改这一行。

### 3.9 Loader（`.loader`）

- 形态：**1/4 缺口的细线圆环**，`stroke-width: 2`，`currentColor`，`stroke-linecap: butt`。
- 三档原生：16 / 20 / 24（`viewBox` 同尺寸，`r = (size − 2)/2`），不再按尺寸缩放复用。
- 动画：`transform: rotate(360deg)`，`900ms linear infinite`；`prefers-reduced-motion` 下停转，保留 3/4 环（静态仍能读出“加载中”）。不做 opacity 脉冲、不做换帧 `d`。
- 实现：内联 SVG `<circle cx cy r fill=none stroke=currentColor stroke-width=2 stroke-dasharray="0.75C C">`，整组 `transform-origin:center`。
- 仍属**组件内图形**，不进 `icons.js` 注册表。
- 三档直径与按钮档对齐：sm 16、md 20、lg 24；与图标槽同宽，文字按钮里与字距 8。

### 3.10 组件内小图形

| 件 | 现值 | 新值 |
| --- | --- | --- |
| tab-add | 48 方块、4px 切角、4 层 inset、2px 硬投影、按下 `translate(2px,2px)` | 48×48、圆角 14、面 `action-primary` + 面渐变、`--shadow-raised`、按下 `translateY(1px)` + `action-primary-pressed` |
| Hint | 方块 + 台阶三角尾 + 硬投影 | 圆角 16、1px `action-primary` 边、`--shadow-rest`；尾巴改 8×8 方块旋转 45°（圆角 2） |
| Menu 面板 | 切角 + 硬投影 + 2 层 inset | 圆角 16、1px `--line-2`、`--shadow-raised`；行 10 / 高 44 |
| plate / list--boxed | 切角 + 本色铺底夹层 | 圆角 16、1px `--line-3`、面 `overlay`，大面可加 `--tex-grain` |

## 4. 每件验收点（可量）

| 组件 | 量什么 | 期望 |
| --- | --- | --- |
| Button md | 高 / 圆角 / 字中线偏移 | 48 / 12 / ≤0.5px |
| Button 三档 | 图标尺寸 | 16 / 20 / 24，且 svg 宽=槽宽 |
| Button | hit area | ≥48×48（`::after` 保留） |
| Field | 边宽 / 高 | 1 / 48 |
| Choice | 框 / 对勾 | 24 / 12 |
| Toggle | 轨 / 拇 / 位移 | 48×24 / 16 / 24 |
| Badge | 高 / 圆角 / 点 | 24 / 8 / 8 圆 |
| Tab md | 轨圆角 / 滑块圆角 / 内缩 | 14 / 10 / 4（四边等距） |
| Loader | 三档直径 / 线宽 | 16/20/24 / 2 |
| 全站 | `clip-path` 台阶 / `rim|bevel|sheen` / 硬投影 | 控件层 0 / 0 / 0 |

## 5. 代码落点（P2 执行清单）

| 文件:行 | 现状 | 改为 |
| --- | --- | --- |
| `components.css:52–96` 工具栏 | `::before` 裁切 + 硬投影 | 本体圆角面 + hover/selected/pressed 覆盖色 |
| `:145–200` `.btn` / `::before` | 6 层 inset + sheen + 裁切 + drop | 本体面/边/圆角 + 两档投影；`::before` 只做 hover/press 覆盖 |
| `:201–260` 级别与尺寸 | `--b-*` 边档 | 只留面/边/投影三属性 |
| `:271–288` Hint | 台阶尾 + 硬投影 | 圆角 + 旋转方块尾 |
| `:318–335` tab-add | 4 层 inset | 圆角 12 + raised |
| `:448–453` Loader | 像素环 + `crispEdges` | 细线圆环 + 旋转 |
| `:458–487` Field | 2px 边、方块 | 1px 边、圆角 8、字 14 |
| `:489–520` Choice/mark | inset 边、方块 | 1px 边、圆角 6、选中反相 + 对勾 |
| `:523–575` Toggle | 双层裁剪 + sheen | 圆角 pill + 双态面色 |
| `:577–612` Slider | 方块拇 | 圆拇 + pill 轨 |
| `:614–760` plate / list / menu | 切角 + 夹层 | 圆角 + 1px 边 |
| `:1199–1260` Pillbar | 三层裁切 | 圆角 12 / 滑块 8 |
| `:1376–1410` Badge | 台阶 + 夹层 + 方块点 | 圆角 6 + 1px 边 + 圆点 |
| `tokens.css:118–126` | `--radius-sm/md/lg/xl` | 追成数值档 `--radius-6/8/10/12/14/16/20`，旧名留单向别名 |
| `tokens.css:130–205` | `--cut-*` 定义 | P2 清完消费后删除（本轮保留） |
| `tokens.css`（新增） | 无材质 token | 加 `--sheen-face`（面渐变）、`--edge-inner`（1px 上沿内光）、`--tex-grain`（2% 噪点，大面专用） |

## 6. Storybook 标本（硬规则，P3 落地）

- 每个组件独立 `article.card` + `id`，内含分段 canvas：`#x-anatomy` / `#x-sizes` / `#x-states` / `#x-tokens` / `#x-dont`。
- 布局全部 auto layout：行用 grid + `--i/--n` 或 flex 顺序，**不写绝对坐标、不用百分比乘像素、不做“半宽 + 圆角补偿”贴边**。
- 每个组件卡带可见色板：列出该组件实际消费的语义键（例 Button：`action-primary` / `action-primary-pressed` / `text-on-action` / `surface-overlay` / `line-2` / `surface-sunken` / `line-1`），色块 + 键名，品牌色在内。
- 规格文字与样张不再同行（`sample` 两行结构：样本在上、规格在下右对齐）。

## 7. 批次

| 批 | 内容 | 风险/门禁 |
| --- | --- | --- |
| P2-a | Button（含 icon/sm/lg）+ 工具栏按钮 + tab-add | 面层从 `::before` 移到本体，注意子元素 z-index |
| P2-b | Field + Choice | 输入框字 16→14 会改行高与高度内的基线 |
| P2-c | Toggle + Slider | 拇指 4 边距、位移 24 需复测 |
| P2-d | Badge + Pillbar | 滑块与轨道内缩 4 需逐档量四边 |
| P2-e | Loader + Hint + Menu + plate/list | Loader 三档直径与 `stroke` 在 2× 下的清晰度 |
| P3 | 页面残留（材质面板 `--tex-glass` 标签、minimal 临时半径） | `check-ui` |
| P4 | 规范文档 + 门禁（新增“控件不得消费 cut/rim/bevel/tex-glass”检查） | 与 P2-e 同批跑 |

## 8. 待你拍板

**已定（2026-12-20，v2 方向）**：细腻材质 + 偏大圆角方形，不做 pill；按钮 10/12/14，Tab 轨 14 / 滑块 10，卡片 16，浮层 20；材质只开“面渐变 + 1px 上沿内光 + 外框柔影”三通道。

**还需 3 个选择题**：

1. **Field 文字**：16（现状）还是 14（对齐 `--type-ui`，48 高里更松）？
2. **大面噪点**：Card / plate / Sheet 加 2% `--tex-grain`，还是全平涂只靠面渐变？
3. **Primary 投影**：带 `--shadow-raised`（提案），还是连 primary 也全平、只靠面色？

## 9. 决策记录（2026-12-20）

| # | 决策 | 状态 | 依据/备注 |
| --- | --- | --- | --- |
| D1 | 形状：偏大圆角方形，非 pill；`r ≤ h/3` | 已定 | 用户 12-20 口述方向 |
| D2 | 圆角数值档 6/8/10/12/14/16/20 + pill，旧 sm/md/lg/xl 留别名 | 已定 | §2.2 |
| D3 | 材质=面渐变 + 1px 上沿内光 + 外框/柔影三通道；禁四向 bevel / 硬投影 / 6px sheen | 已定 | §2.2 |
| D4 | Button 圆角 sm10 / md12 / lg14；内距 12/16/20；图标 16/20/24 | 已定 | §3.1 |
| D5 | Field 圆角 12、边 1px `--line-3`、面 overlay 实色 | 已定 | §3.3 |
| D6 | Choice 框 8、选中反相紫面 + 白勾 | 已定 | §3.4 |
| D7 | Toggle 轨 pill / 拇 16 圆 / 位移 24 | 已定 | §3.5 |
| D8 | Badge 高 24 / 圆 8 / 圆点 8 | 已定 | §3.7 |
| D9 | Tab 轨 14 / 滑块 10，**不做胶囊** | 已定 | §3.8，覆盖 R101 §3.1 原计划 |
| D10 | Loader 改细线圆环（2px、1/4 缺口、900ms），三档原生 16/20/24 | 已定 | §3.9 |
| D11 | Day 为主态、Night 为可切次态；页面壳 light，画面覆盖件（底栏/Hint/工具栏/scrim）保持暗玻璃 | 已定 | §2.3 |
| D12 | 保留：字体、图标集、尺寸梯、色彩 21 键、linear 动效 | 已定 | R101 §2 锁定 |

## 10. 待决策点（OPEN，未定前不许写进执行）

| # | 问题 | 选项 | 影响面 | 我的建议 |
| --- | --- | --- | --- | --- |
| OPEN-1 | Field 文字尺寸 | A 16（现状）/ B 14 | 输入框行高、48 高内的呼吸感、`--type-ui` 一致性 | B：14，和控件字统一 |
| OPEN-2 | 大面噪点 | A 加 `--tex-grain` 2%（Card/plate/Sheet）/ B 不加 | 质感厚度 vs 小屏噪点显脏；多一套 token + 生成器 | B 起步，先不加，等真机看后再补 |
| OPEN-3 | Primary 投影 | A 带 `--shadow-raised` / B 全平只靠面色 | 层级可读性 vs 纯平面一致性 | A：带，raise 只给 commit 级 |
| OPEN-4 | sm(32) 圆角 | A 10 / B 8 | 32 高只剩 12 直边，圆感 vs 方形识别 | 先按 10 出 2× 图，糊就退 8 |
| OPEN-5 | tab-add 圆角 | A 14 / B 12 | 与 lg 按钮统一 vs FAB 更圆 | A：14 |
| OPEN-6 | 底栏/覆盖件是否恒暗玻璃 | A 恒暗（画面绑定）/ B 跟随模式变亮 | 亮底栏压深蓝房间会糊成白块 | A |

> OPEN 项在执行时一律**先跳过**，不许自行选 A/B；回填后按 §10 更新状态再动。
