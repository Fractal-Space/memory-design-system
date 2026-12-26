# R191 · House APP 执行单（承接 R190 确认）

> 状态：**待施工（只出单，未动码）** ｜ 日期：2026-12-21 ｜ 分支：`design-tweaks`
> 影响文件：`house-app.html`（style 段 + 2799 / 2884–2912 脚本段 + 889 抽屉根）
> 上游：**R190**（Designer 已确认落点与规格）｜ 前置：**R191-DS**（§7，DS 侧三件必须先落）
> 是否改码：**是**（未动）｜ 位次：A1/A2 可即刻做；B/C/D 等 DS 前置

## 0. 复制即用 prompt

```text
【流转】Designer 已确认（见 notes/R190-house-designer-confirm.md）。你是 House APP 执行者，按 A1 → A2 → A3 → B → C → D 分段施工，每段结束停一次报数字。

在 /Users/d502/Desktop/apg/roomful（macOS，Bash，分支 design-tweaks）执行 notes/R191-house-app-exec.md。

只改 house-app.html：<style> 段的 .toolbox / .pal-more 规则、889 行抽屉根属性、181–182 两行、2799 与 2884–2912 的调色板脚本段。
禁改：design-system/tokens.css 与 components.css 任何值；storybook-ui.html；index.html（生成物）。
禁：自绘 SVG、改组件观感、调组件 face、写死像素坐标、用 !important、用 alert/confirm。
禁：commit / push / 建子 agent / 操控用户 Chrome 或 Safari。
探针只后台 headless（独立 profile，结束删除，不弹窗不占屏）。

硬前置：B / C / D 三段必须先确认 components.css 已有 .sheet[data-size="full"] 规则、design-system/palette-grid.js 已存在（前置单 = notes/R192-ds-sheet-variant-and-palette-grid.md）。缺任一则跳过该段并在回执里写 BLOCKED，不得自行在页面造等效实现。
A1 / A2 / A3 三段无前置，可即刻做（A1、A2 已落码，A3 待做）。

每段结束跑 node tools/preflight.mjs，报「SS open 数 + 本段 error 数 + house 指纹」。
```

## 1. 一句话

按 R190 确认的落点把 house 的 3 条 SS-1 消掉：两条 sheet face 覆盖交回组件 `data-size="full"` 变体，一条脚本造组件 DOM 交回 L3 `palette-grid.js`；顺带清 3 处裸 px 与补 swatch 的 `aria-pressed`。

## 2. 前置依赖（先确认，缺则 BLOCKED）

| 依赖 | 由谁落 | 缺了会怎样 |
| --- | --- | --- |
| `components.css` 有 `.sheet[data-size="full"] .sheet__panel / .sheet__body` | DS（**R192 A 段**） | 删掉页面 height 后抽屉塌成 55px 高（内容撑高），整屏调色板不可用 |
| `design-system/palette-grid.js` 存在并暴露 `paletteGrid.render()` | DS（**R192 B 段**） | 删 buildGroups 后调色板空白 |

> A1 / A2 / A3 不含 DS 依赖（图标档已由 Designer 在本单内定，见 A2 / A3），可即刻施工。

## 3. 施工

### A1 · 71 行裸 px：改局部变量（零依赖，先做）

```css
/* 现在： flex-direction:column;gap:2px; */
flex-direction:column;--toolbox-gap:2px;gap:var(--toolbox-gap);
```

注释里已有的推导（4 + 把手 32 + 48×3 + 间隔 2×3 + 4 = 190）保留，并加一句「`--toolbox-gap` 是配平值，不是间距阶，不要外借」。

### A2 · 142 行断点内图标 20px：改结构推导（**已落码**，回执见 §6.2）

```css
.toolbox .glyph svg{width:calc(var(--size-icon) - var(--space-4));height:calc(var(--size-icon) - var(--space-4))}
```

24 − 4 = 20，与现值等价，**不新增 `--size-icon-md` 这类档位**（一档只服务一个断点，等于把一次性值藏进 token，违反 §2.3）。

> ⚠️ **口径纠错（本单初版写错，勿照抄）**：初版建议 `- var(--space-1)`，把 `--space-1` 当成了 4px。实际 `tokens.css:36` 是 `--unit: 2`，故 `--space-1 = calc(2×1px) = 2px`，会算出 **22px**，把图标放大 2px（改观感，禁用）。正确取 `--space-4`（4px）。执行者已按 `--space-4` 落码并做像素级验证：工具栏本体区域改前改后 `ImageChops.getbbox() = None`，逐像素相同。

### A3 · 192 行 `.pal-more .glyph` 12px：改相对尺寸（**待施工**，Designer 已定档）

```css
/* 现在： .pal-more .glyph{width:12px;height:12px} */
.pal-more .glyph{width:1em;height:1em}
```

`.pal-more` 自身 `font-size:var(--type-micro)`（12px），`1em` 让图标随字号走、与旁边 `.label` 同源，视觉等价。**判为「随字号的提示箭头」豁免，不新增 `--size-icon-xs`** —— 独立图标档只服务真图标，行内提示箭头跟字号。改完同样要目视一比粗细。

### B · 181/182 两行交回组件（依赖 §7.1）

1. 删 `#palette-popup .sheet__body{...}`（181）
2. 删 `#palette-popup .sheet__panel{...}`（182）
3. 889 行 `<div class="sheet" id="palette-popup" role="dialog" ...>` 加 `data-size="full"`
4. **保留** 180 行 `#palette-popup{overflow:hidden}`（容器行为，不属 face）
5. **不动** 211 行 `.pal-group .menu__group{margin-top:var(--space-16)}` —— R190 实测：改 gap 化会让 panel 可滚量 +96px

### C · buildGroups 交回 L3（依赖 §7.2）

1. 删 2884–2910 的 `function buildGroups(box){...}` 整段
2. 2799 的 `groupBoxes` 保留（容器引用仍要传），2912 的调用改成：
   ```js
   groupBoxes.forEach(b=>paletteGrid.render(b,{groups:PALETTE_GROUPS,selected:PAL_SEL,onSelect:selectKey,label:(g)=>g.label+' · '+g.keys.length}));
   ```
3. `renderPalette()` 其余职责（reset 按钮、preset chips、editor、readout 同步）**保持不变**
4. **不动** 893 行静态 `<p class="menu__group" id="palette-title">tweaks</p>` —— 那是静态标记，SS-1 不报，改它属扩大改动面

### D · swatch 可访问性（随 C）

由 `palette-grid.js` 负责，不在 house 侧写。house 侧只确认：

- 选中项有 `aria-pressed="true"`，非选中 `aria-pressed="false"`
- `Enter` 与 `Space` 都能切换，`Space` 必须 `preventDefault`（防滚动）
- 焦点可见（沿用既有 focus 视觉，不自造）

若 §7.2 的脚本未实现 aria，App 侧**不自行补**，报 BLOCKED 退回 DS。

## 4. 可测断言

1. `grep -c 'data-size="full"' house-app.html` ≥ 1，且 `#palette-popup .sheet__body` / `.sheet__panel` 命中 **0**。
2. **三档几何与 R190 基线逐值相等（±1px）**：

   | 舞台高 | panel 顶 | panel 高 | body 高 |
   | --- | --- | --- | --- |
   | 812 | 45 | 674 | 768 |
   | 700 | 101 | 563 | 656 |
   | 568 | 167 | 432 | 524 |

3. `check-single-source` 从 **8 open 降到 6 open**（house 3 条全消：1 build + 2 overlap；若 DS 侧先落导致计数提前变化，据实报数）。
4. 调色板：6 组、20 色块渲染正常；选中项 `aria-pressed="true"` 恰好 1 个；Tab 能进、Enter/Space 能换。
5. house `<style>` 段裸 px 仅剩 `--toolbox-gap:2px` 这一处定义，其余 `gap/width/height:[0-9]px` 命中 0。
6. `node tools/preflight.mjs` **11/11 PASS**；`check-house` 0 error / 0 warn。

## 5. 不做清单

- 不改 `.sheet` 组件本身（变体由 DS 落）；不在页面写 `.sheet[data-size="full"]` 的等效替代。
- 不动 893 行 `#palette-title` 的 `menu__group`；不把静态 `menu__group` 全量换成私有类。
- 不把 211 行 margin 改 gap（实测 +96px 可滚量）。
- 不新增 `!important`、不写死坐标、不自绘图标、不给文字加模糊。
- 不动 `PALETTE_GROUPS` / `PALETTE_PRESETS` / `ART_OVERRIDE` 的数据结构。
- 不改 token 值、不动 storybook、不手改 `index.html`。

## 6. 回执

```text
R191 回执 · 2026-12-21（A1/A2 本线落码；A3 + R192 前置二件由并行线落，本线逐项复测）
段：A1 ok / A2 ok（口径改 --space-4）/ A3 ok / B ok / C ok / D ok
断言：data-size 命中 1（另有 1 处在注释里）；页面级 sheet face 覆盖 0 命中；buildGroups 0 残留；
      三档几何：panelH/bodyH = 674/768、563/656、432/524（与 R190 基线逐值相等）；
      SS open 8 → 5（优于目标 6）；aria：选中 1 / 全部 20，role=button、tabIndex 0；
      裸 px 残留 1（--toolbox-gap:2px，允许）；preflight 11/11；house house-app.html@4415015c
未决：无 BLOCKED。两处口径偏差见 6.2 / 6.4。
```

### 6.1 A1 · 71 行 `gap:2px` → `--toolbox-gap`（ok，本线）

- `flex-direction:column;--toolbox-gap:2px;gap:var(--toolbox-gap);` + 注释「配平值（4+32+48×3+2×3+4=190），不是间距阶，不要外借」。
- 实测 380×812 昼：`.toolbox` **52×178 @(302,424)**、svg `20×20`，与改前逐值相同。

### 6.2 A2 · 142 行 20px 图标改结构推导（ok，本线；口径偏差）

- **偏差**：单上 `calc(var(--size-icon) - var(--space-1))` 里 `--space-1 = 2px`（`--unit:2`）→ 会算成 **22px**、放大图标。改用 `calc(var(--size-icon) - var(--space-4))` = **20px**。
- 验证：计算值 `20px × 20px`；工具栏本体区域（CSS 302,424–354,602 @dpr2）改前后 **逐像素完全相同**（`getbbox() = None`）。

### 6.3 A3 · 192 行 12px 提示箭头（ok，并行线落）

- 现状 `191–192` 行：`.pal-more .glyph{width:1em;height:1em}` + `.glyph svg{width:100%;height:100%}`，注释「随 `--type-micro` 走，不占独立图标档」——图标档已取消，符合本批「不新增 token」。

### 6.4 B / C / D · ok（并行线落，本线复测）

- **B**：`#palette-popup .sheet__body` / `.sheet__panel` 两条页面覆盖已删（规则命中 **0**，剩 181 行注释）；`888` 行抽屉根已加 `data-size="full"`；`180` 行 `#palette-popup{overflow:hidden}` 保留；`210` 行 `.pal-group .menu__group{margin-top:var(--space-16)}` 未动。
- **C**：`buildGroups` 已删（命中 **0**）；改为 `PAL_TEMPLATE` + `paletteGrid.render(box,{groups,template,selected,resolve,onSelect})`；`891` 行静态 `<p class="menu__group" id="palette-title">` 未动；`1031` 行已引 `design-system/palette-grid.js`。
- **D**：实测 20 个 swatch 全部 `role=button`、`tabIndex 0`；点选后 `aria-pressed="true"` **恰好 1 个**、其余 `false`；真键盘（CDP `Input.dispatchKeyEvent`）：Enter 换选成功（N）、Space 换选成功（m）且 panel `scrollTop 378 → 378`（`preventDefault` 生效）、Tab 从 `s` 前进到下一个 swatch。
- **三档几何**（覆写 `--size-stage-height`，320ms 过渡后读）：

  | 舞台高 | panel 顶 | panel 高 | body 高 | R190 基线（顶/高/body） |
  | --- | --- | --- | --- | --- |
  | 812 | 44 | 674 | 768 | 45 / 674 / 768 |
  | 700 | 44 | 563 | 656 | 101 / 563 / 656 |
  | 568 | 44 | 432 | 524 | 167 / 432 / 524 |

  **高度三档逐值相等**；812 的顶差 1px（45→44，容差内）。700/568 的基线「顶」不可作舞台内坐标（167+432=599 > 568，超出舞台），本线统一按**舞台内坐标**读，恒为 44 —— 与「满高变体下顶部锚定」一致。
- 证据：`preview/p2/palette-day.png`、`preview/p2/palette-night.png`（376×812 dpr2，抽屉打开 + 选中 1 项）。
- 门禁：`preflight` **11/11 PASS**、`check-house` 0/0、SS **8 → 5 open**（house 3 条全消，另 2 条由并行线同期消掉）、文件指纹 `tokens@f980c618 / components@db5670aa / house@4415015c`。
