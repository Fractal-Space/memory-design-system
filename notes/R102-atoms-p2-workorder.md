# R102 · P2 原子组件施工单（只含已决策 · 可直接交接）

> 编号：R102 ｜ 状态：**部分落码** ｜ 日期：2026-12-20 ｜ 分支：`design-tweaks`

> 接手方式：读本文件 + `notes/R101-p2-atoms.md` §2–§4 + §9，然后按 W0→W6 顺序做，每批一次收工。
> 本单**只包含已决策项**；`R101 §10` 的 OPEN-1…OPEN-6 一律不动，遇到就跳过并在回执里写「等 OPEN-x」。
> 分支：`design-tweaks`。改动集中在两个文件：`design-system/tokens.css`、`design-system/components.css`，外加四个页面根节点的默认模式。

## 0.0 交给执行 chat 的 prompt（复制即用）

```text
你在 /Users/d502/Desktop/apg/roomful（macOS，Bash，分支 design-tweaks）执行一份已定稿的施工单。

先按顺序读这三份，别先改代码：
1. notes/R102-atoms-p2-workorder.md —— 施工单（W0→W5、每批验收数值、门禁命令）
2. notes/R101-p2-atoms.md 的 §2–§4、§9–§10 —— 规格与「已决策 D1–D12 / 待决策 OPEN-1…6」
3. COLLAB.md §0–§6 —— 写前播报、单线执行、收工回执格式

执行规则：
- 严格按 W0→W5 顺序，一次只做一批；每批做完立刻跑门禁、写回执，再进下一批。
- 只允许改 design-system/tokens.css、design-system/components.css，以及四个页面根节点的默认 data-mode 和 house-app.html 里 MODE 的默认值。
- 禁改：assets/、preview/、portrait.js、house-app 的 ART/pal32/帧索引、archive/、design-system/icons.js、icons/pixelarticons/、design-system/fonts/、tools/、README.md、docs/process/。
- 不 commit、不 push、不建分支；不创建子 agent（COLLAB §0.2 单线执行）。
- 不操控用户的 Chrome/Safari；截图只能用独立 headless 实例（临时 profile，结束 Browser.close）。
- OPEN-1…OPEN-6 一律跳过，不许自行选 A/B；卡住就在回执「未做/待决」写「等 OPEN-x」。
- 门禁基线：contrast 0/0、house 0/0、check-ui 17 error、preflight FAIL 3/7（doc S6 / fonts / base）。不新增即合格；不要为了让老红灯变绿去改 tools/ 或规范。

开工第一个动作：
  node tools/status.mjs
然后在 daily/2026-12-20.md 追加一行「开工 · R102 W0 / 影响 design-system tokens / 预计 X 分钟」，再动文件。

每批收工按 COLLAB §6 模板回执：改了什么、影响、门禁、指纹、截图、未做待决。
现在只做 W0，做完停下等确认，不要连做 W1。
```

续接用（换会话/被叫停后）：

```text
继续 R102。先读 notes/R102-atoms-p2-workorder.md 与你上次的回执，从「未做/待决」里的下一步开工，不要重新调研。
```

## 0. 一句话

把原子组件从「切角台阶 + 四向 bevel + 硬投影」换成「偏大圆角方形（6/8/10/12/14/16/20）+ 三通道薄材质 + 两档柔影」，并把默认模式切成 Day。

## 1. 边界

**可改**

- `design-system/tokens.css`、`design-system/components.css`
- `storybook-ui.html`、`index.html`、`tweaks.html`、`house-app.html` 的**根节点默认 `data-mode` 与 `MODE` 默认值**（仅此）
- `daily/2026-12-20.md`（追加播报）

**禁改**

- 画面层：`assets/`、`preview/`、`portrait.js`、`house-app.html` 的 ART 表 / pal32 / 帧索引、`archive/`（当前另有线在做归档重组）
- 图标：`design-system/icons.js`、`icons/pixelarticons/`、`tools/build-icons.mjs`
- 字体：`design-system/fonts/`、`--font-*` 链
- `README.md`、`docs/process/*`、`tools/*`（判据改写属 P4）
- 不 commit、不 push；不建分支、不建子 agent（COLLAB §0.2 单线执行）

## 2. 开工前（COLLAB §2）

```bash
node tools/status.mjs
```

1. 记基线：`preflight` 当前 **FAIL 3/7**（doc S6 / fonts / base，均为迁移前既有），`check-ui` **17 error**，`check-contrast` 0/0，`check-house` 0/0。**只要不新增，就算这批没弄坏。**
2. `daily/` 写一行「开工 · P2 原子层 / 影响 tokens+components / 预计 X」。
3. 截图基线先存一份 day 现状（`preview/p2/before-*.png`），交付物只增不改。

## 3. 批次

### W0 · tokens：数值圆角 + 材质三件套 + Day 投影

落点 `design-system/tokens.css:118–126`（圆角段）与 `:449–450`（投影段）、day 覆盖块（`:480` 之后）。

- 圆角追成数值档，旧名只留单向别名：

```css
--radius-6:6px; --radius-8:8px; --radius-10:10px; --radius-12:12px;
--radius-14:14px; --radius-16:16px; --radius-20:20px;
--radius-sm:var(--radius-8);  --radius-md:var(--radius-12);
--radius-lg:var(--radius-16); --radius-xl:var(--radius-20);
```

- 新增材质 token（夜，`:root` 基块）：

```css
--sheen-face:linear-gradient(180deg,rgb(255 255 255 / .06),rgb(255 255 255 / 0) 55%);
--edge-inner:inset 0 1px 0 rgb(255 255 255 / .10);
```

- day 覆盖块同三件 + 投影加重：

```css
--sheen-face:linear-gradient(180deg,rgb(255 255 255 / .50),rgb(255 255 255 / 0) 40%);
--edge-inner:inset 0 1px 0 rgb(255 255 255 / .55);
--shadow-rest:0 1px 2px rgb(0 0 0 / .10);
--shadow-raised:0 2px 6px rgb(0 0 0 / .14);
```

- `--cut-*`、`--rim/--bevel/--sheen-*`、`--tex-glass` 本轮**保留定义**，只停消费（P4 才删）。
- 默认 Day：四个页面根节点写 `data-mode="day"`；`house-app.html:1191` 的

```js
const MODE=[qMode,savedMode].find(...)||(industrialMode?'day':'night');
```

  改为 `... || 'day';`。`index.html` 模式条的 `aria-selected` 在 Night/Day 之间对调。
- 验收：`node tools/check-contrast.mjs` 仍 22 键 0 error；四页首屏截图各一张（day）。
- 风险：`localStorage` 里存过 `night` 的会话仍会进夜——属预期，不算 bug。

### W1 · Button 家族 + 工具栏按钮 + tab-add

落点 `components.css:52–96`（工具栏）、`:145–260`（`.btn` 与级别/尺寸）、`:318–335`（tab-add）。

- 面留在 `::before`（hover/press 只换一个槽），但改成圆角面：

```css
.btn{--btn-radius:var(--radius-12);border-radius:var(--btn-radius);padding:0 var(--space-16);}
.btn--sm{--btn-radius:var(--radius-10)}
.btn--lg{--btn-radius:var(--radius-14)}
.btn::before{inset:0;border-radius:inherit;background:var(--sheen-face),var(--btn-face);box-shadow:var(--edge-inner)}
.btn--secondary::before{--btn-face:var(--color-surface-overlay);box-shadow:var(--edge-inner);border:1px solid var(--line-2);box-sizing:border-box}
.btn--primary{box-shadow:var(--shadow-raised)}   /* OPEN-3 若否决，删这一行 */
.btn:active>*,.btn.is-pressed>*{transform:translateY(1px)}
```

- **删**：`--b-top/--b-left/--b-bottom/--b-right`、`--b-drop`、`:195` 的 `filter:drop-shadow`、`clip-path`、`padding` 里第三段的 `var(--space-edge)`、`background` 里 6px 的 sheen 条、`.btn.is-pressed::before` 的 200px 暗洗。
- 尺寸内距/字/图标：sm `0 12`/12/16、md `0 16`/14/20、lg `0 20`/16/24；图标-字距 sm 4、md/lg 8。`--icon` 仍方宽、`padding:0`。
- 工具栏（`:52–96`）：`::before` 保留做面，改 `border-radius:var(--radius-12)`、面 `var(--sheen-face),color-mix(...)`、`box-shadow:var(--edge-inner)`；选中加 `border:1px solid var(--color-action-primary)` + `color:action-primary`；删硬投影与 `space-edge` 暗边。
- tab-add（`:318–335`）：圆角 14、面 `var(--sheen-face),var(--color-action-primary)`、`box-shadow:var(--shadow-raised)`、按下 `translateY(1px)`；删 4 层 inset 与 `drop-shadow`，`translate(2px,2px)` 改 1px。
- 验收（2× 截图）：md 高 48 / 圆角 12；sm 32 / 10（若糊成圆角过重，回执写 OPEN-4，改 8）；图标 16/20/24 且 svg 宽=槽宽；hit 区 ≥48（`.btn::after` 不动）；字中线偏移 ≤0.5px。

### W2 · Field + Choice

落点 `:458–487`（field）、`:489–520`（choice/mark）。

- Field：`border:1px solid var(--line-3)`、`border-radius:var(--radius-12)`、`background:var(--color-surface-overlay)`、`padding:0 12px`；焦点维持 3px 外环 offset 2；error 与 disabled 见 R101 §3.3。字号**先不动**（OPEN-1）。
- `.field-note`：12/16，左对齐字段左边。
- Choice：`.mark{width:24px;height:24px;border:1px solid var(--line-3);border-radius:var(--radius-8);background:var(--color-surface-overlay);box-shadow:none}`；选中 `background:action-primary;border-color:action-primary;color:var(--color-text-on-action)`，对勾用注册表 `check`、显示尺寸 12；半选横杠 10×2、圆角 1；radio 走 `--radius-pill`。
- 删：`.mark` 的 `inset 0 0 0` 描边、`.mark svg` 的 `shape-rendering:crispEdges`（图标层保留 crispEdges，这一条只影响 12px 显示尺寸的缩放开销——如 2× 下出现毛边则保留）。
- 验收：边 1px / 高 48；框 24 / 勾 12；选中反相后勾对紫面 ≥4.5:1。

### W3 · Toggle + Slider

落点 `:523–575`、`:577–612`。

- Toggle：`.toggle__track{border:1px solid var(--line-3);border-radius:var(--radius-pill);background:var(--color-surface-sunken)}`，删 `::before` 整层；开态 `background:var(--color-action-primary);border-color:var(--color-action-primary-pressed)`；`.toggle__thumb{width:16px;height:16px;border-radius:var(--radius-pill);background:var(--color-text-primary);box-shadow:var(--shadow-rest)}`，开态 `background:var(--color-text-on-action)`；位移 `translate(var(--size-mark),-50%)` 不变；焦点改 `outline:3px solid var(--focus-color);outline-offset:2px`。
- Slider：轨 `height:4px;border-radius:var(--radius-pill)`；拇 `border-radius:var(--radius-pill)`、1px `action-primary` 边、面 overlay；拖动反相紫面（不加内阴影）；焦点外环。
- 验收：轨 48×24 / 拇 16 / 位移 24 / 四边等距 4；开态拇指对轨道 ≥3:1（夜 6.53、昼 8.10）；关态奶油拇对暗井 ≈14。

### W4 · Badge + Pillbar

落点 `:1199–1260`、`:1376–1410`。

- Badge：`.badge{border:1px solid var(--line-2);border-radius:var(--radius-8);background:var(--color-surface-overlay)}`，删 `::before` 夹层与 `isolation/z-index` 规避；solid 变体面 `action-primary` + 边 `action-primary-pressed` + 字 `text-on-action`；`.badge__dot{width:8px;height:8px;border-radius:var(--radius-pill)}`，状态四色不变。
- Pillbar：`.pillbar::before{border:1px solid var(--line-2);border-radius:var(--radius-14);background:var(--color-surface-overlay)}`，删 `::after`；`.pillbar__thumb{border-radius:var(--radius-10)}`（md 轨 14 / 滑块 10，默认档轨 12 / 滑块 8，xs 轨 8）；选中项 `::before` 同步 10；底栏 `.tabbar .pillbar` 同 md 口径，覆盖件恒暗玻璃（OPEN-6 未回前按恒暗）。
- 验收：轨 48 / 滑块 40 / 内缩 4 四边等距；`pillbar__thumb` 宽度=选中项宽；切档时滑块圆角与轨圆角差 4。

### W5 · Loader + Hint + Menu / plate / list

落点 `:448–453`（loader）、`:271–288`（hint）、`:700–760`（menu）、`:614–660`（plate/list）。

- Loader：组件内 SVG 细线环，三档原生（不再用 `loaderMark` 的 8 帧换 `d`）：

```html
<span class="loader" data-px="20"><svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true">
<circle cx="10" cy="10" r="9" fill="none" stroke="currentColor" stroke-width="2"
stroke-dasharray="42.4 14.1" transform="rotate(-90 10 10)"/></svg></span>
```

  16 档 `r=7 / 33 11`，24 档 `r=11 / 51.8 17.3`。动画 `rotate(360deg) 900ms linear infinite`；`prefers-reduced-motion` 停转。
- Hint：`border-radius:var(--radius-16)`、1px `action-primary` 边、`box-shadow:var(--shadow-rest)`；尾巴改 8×8 方块 `rotate(45deg)`、圆角 2。
- Menu / plate / list--boxed：圆角 16 + 1px 边（menu `line-2`、plate/list `line-3`）+ raised/rest；删夹层与 `clip-path`，内嵌行圆角 10。
- 验收：三档圆环 16/20/24、线宽 2、缺口 ≈1/4；Hint 尾与框同色无接缝；控件层 `clip-path` 0 处。

## 4. 全局门禁（每批收工都跑）

```bash
node tools/check-contrast.mjs    # 0 error / 0 warn，22 键夜昼成对
node tools/check-ui.mjs          # ≤17 error，且不新增类别
node tools/check-house.mjs       # 0 error
node tools/preflight.mjs         # 允许 FAIL 3/7，但条目不得变多
node tools/changelog.mjs "P2-<批>：<一句话>"
```

## 5. 证据

- 2× 截图：每批 `preview/p2/<批>-<件>-day.png`，夜对比各一张；OPEN-4 的 sm 按钮必须有一张 4× 放大。
- 组合样张：至少一张「Button md + 文字 + 图标 + Field + Toggle」同屏，证明不是单件好看。
- 截图用独立 headless Chrome（临时 profile、结束 `Browser.close`），**不碰用户 Chrome/Safari**（COLLAB §0.1）。

## 6. 收工回执（COLLAB §6）

```
[收工] HH:MM · R102 W1
改了什么：design-system/components.css（Button/工具栏/tab-add），一句话
影响：四个入口的按钮、底栏加号
门禁：contrast 0/0，ui 17 error（无新增），house 0/0，preflight FAIL 3/7（同基线）
指纹：tokens.css@xxxx components.css@xxxx
截图：preview/p2/w1-button-day.png
未做/待决：OPEN-3 未回（primary 投影暂按 raised 写，否决即删 .btn--primary{box-shadow}）
```

## 7. 明确不做

- P3 页面残留（`storybook-ui.html` 里 `--tex-glass` 标签样本、minimal 变体临时半径）、P4 规范与门禁改写、P5 基线重拍。
- OPEN-1…OPEN-6 任何一项的 A/B 选择。
- 不重命名现有 class、不拆新组件、不引入第二套 token。
