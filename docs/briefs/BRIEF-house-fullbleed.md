> **必读（2026-11-28）**：`DESIGN-UI.md` §1–§2 与 `TYPE-RULES.md`；颜色只来自 `tokens-ui.css`（21 键），组件字体只改 `components-ui.css`；交前跑 `node tools/check-conformance.mjs`。

# PROMPT · house 线：画面满屏 + 底栏改 TabBar + 图标换真图标

> 用法：整段复制给执行者（另一个 agent 或人）。仓库 `/Users/d502/Desktop/apg/roomful`。

你是 house 线执行者。本轮只有一个活动件要改：`house-ui.html`。

**不许动**：`house-ui.html` 里 `ART` 表的 20 个画面色键、`archive/v1/**`、`tokens.css` 的色值（新增 token 允许）、`?scene=ref` 以外的画面逻辑。

---

## 任务 1 · 画面满屏：等比放大 + 只裁右侧

**现状**：`.scene-ref` 是 `background: #404B92 url(assets/illustration/illustration_definition.png) top center/375px 600px`，图只到 600 高，底部 212px 是纯色块。

**改成**：

```css
.scene-ref{ … background:#404B92 url(assets/illustration/illustration_definition.png) left top/507px 812px no-repeat; overflow:hidden }
```

- 507 = round(750 × 812 / 1200)，等比 **1.351×**，元素不变形。
- `left top` 左对齐，右侧溢出 **131px（26%）** 由 `overflow:hidden` 裁掉。
- 不要用 508（多压 0.2% 会糊）；`image-rendering:pixelated` 必须保留。

**预期出画（方案结果，不是缺陷，不许补件）**：书架整件、左盆栽、右盆栽；右墙留空不许加墙饰。

**完整保留**：窗（含左竖框/上檐/窗台盆栽）、地毯、桌与桌上静物、台灯、人、猫、相框、照片串。

**禁**：纵向拉伸、贴回件或重排构图（`preview/ref/scene-upscale-fit.png` 是废案）、`center` 居中裁、`100% 100%`、`contain`、`cover`。

---

## 任务 2 · 底栏改 TabBar：三格连体 + 一个独立加号

**定稿形态是 C 版**（`preview/ref/tabbar-c.png`）：左三格连体、**组内无竖线**、加号独立且为琥珀实底。早先 `tabbar-takes.png` 里的 B 版带 1px 竖线，已被否，不要照 B 做。

**当前状态（先看这个，别按图纸重做已完成的）**

- 图标与文案**已改完**：`house-ui.html:159-161` 三格是 `sofa-sharp` / `images-sharp` / `smile-sharp`，标签 `Home` / `Memory` / `Me`。这部分不要动。
- 结构**没改**：`components.css:156` 仍是 `display:grid;grid-template-columns:repeat(4,1fr)`，`house-ui.html:35` 覆盖成 `repeat(3,1fr)`；`<nav class="tabbar">` 里只有 3 个 button，**没有加号**；加号还在 `#toolbox` 的 `.add-fab` 上（位置反了）。

**目标结构**

```html
<nav class="tabbar" aria-label="Main">
  <div class="tab-group">
    <button type="button" data-icon="sofa-sharp" aria-current="page"><i class="tick"></i><span class="label">Home</span></button>
    <button type="button" data-icon="images-sharp"><i class="tick"></i><span class="label">Memory</span></button>
    <button type="button" data-icon="smile-sharp"><i class="tick"></i><span class="label">Me</span></button>
  </div>
  <button type="button" class="tab-add" data-icon="plus" aria-label="Add an object"></button>
</nav>
```

**尺寸（算死，别估）**

| 项 | 值 | 来源 |
|---|---|---|
| 底栏左右留白 | 4 | `--space-tab-inset` |
| 加号块 | **48 × 49** | 新 token `--size-tab-add: 48`；高 `--size-tab: 49` |
| 组与加号间距 | **8** | `--space-8` |
| 每格宽 | (376 − 4×2 − 48 − 8) / 3 = **104** | |
| 图标 | 24 × 24 | `--size-tab-icon` |
| 组内间距 | **0** | 连体，不设缝 |

**CSS 要点**

- `.tabbar` 由 grid 改 `display:flex;align-items:stretch;gap:var(--space-8)`，并删掉 `house-ui.html:35` 那条 `repeat(3,1fr)` 覆盖。
- `.tab-group{flex:1 1 auto;min-width:0;display:flex;background:color-mix(in srgb, var(--color-surface-overlay) calc(var(--alpha-chrome, --alpha-tool) * 100% / 255), transparent);box-shadow:inset 0 0 0 var(--space-edge) var(--color-border-subtle)}`——组是一块连体板，**不加任何内部分隔线**。
- `.tab-group>button{flex:1 1 0;min-width:0}`；**不要**写 `button+button{box-shadow:inset 1px 0 0 …}`（那是 B 版）。
- `.tab-add{flex:0 0 var(--size-tab-add);height:100%;background:var(--color-action-primary);color:var(--color-text-on-action);box-shadow:inset 0 -2px 0 <同族暗一档>}`，无文字、无 `.label`。
- 选中态沿用现有：`aria-current="page"` → 图标与文字翻 `--color-action-primary`，`.tick` 亮起。加号是**动作**不是状态，不加 `aria-pressed`、不加 `.tick`。
- `--tab-gap: var(--space-1)` = 2 是四等分时代遗留，组内不再使用；组与加号之间用 `--space-8`。

**文案硬约束：第二格用 `Memory`，不要 `Memories`**

- Silkscreen 16px 等宽，单字母约 16px：`MEMORIES` 8 字 ≈ 128px > 104px，会压到 Me 格（三版探针都验证过）；`MEMORY` 6 字 ≈ 96px 刚好。
- 页面标题与正文仍可写 Memories，只有底栏这一格缩成 `Memory`。
- 不许降到 12 档去塞：§TYPE 明令 12 档禁止落在 `--font-pixel`。

**规范同步**（§SCREEN 的「三项连体 + 一项独立主操作」已在本轮改过，只剩 token 表没补）

- `DESIGN.md §SCREEN` 尺寸表补两行：`--size-tab-add | 48 | 底栏独立加号块宽`、组与加号间距直接引用 `--space-8` 不必新增 token。
- `ARCHIVE.md` 记一笔「底栏改三项连体 + 独立加号」。

---

## 任务 3 · 图标：全站统一 pixelarticons 的 `-sharp` 方角变体

**一句话规则**：全站图标只用 pixelarticons（MIT，24 网格 / 2px 块 / 一格对一屏像素），一律取 `-sharp` 方角变体；没有 sharp 版的仅 `plus`、`close`、`flag`、`moon`、`sun` 五个退回 base 并登记，其余禁止自绘、禁止混别的图标集、找不到就不加那颗钮。

现状：`icons.js` 是自绘 outline（注释误称 pixelarticons）；`icons/pixelarticons/` 里的 SVG **一个都没接进页面**。

**分配（文件已就位在 `icons/pixelarticons/`，直接接）**

| 位置 | 用哪个 | 备注 |
|---|---|---|
| Tab · Home | `sofa-sharp` | 正视双人沙发（扶手 / 靠背 / 坐垫分层） |
| Tab · Memory | `images-sharp` | 两张叠图带画面内容，就是「图集」 |
| Tab · Me | `smile-sharp` | 方脸 + 两点眼 + 上扬嘴 |
| Tab · 加号 | `plus` | 无 sharp 版；本身直角十字，混排不违和 |
| 工具列 · 摆位 | `flag` | 无 sharp 版。插旗=指定落点，替掉语义错的 `play` |
| 工具列 · 昼夜 | `moon` / `sun` | 两个都无 sharp 版；`sun.svg` 已在目录里，昼夜两颗都要，别只挂 moon |
| 弹窗关闭 | `close` | 无 sharp 版 |

**不许做的事**：不许自绘、不许从别的图标集补、不许给 base 版加 `-sharp` 后缀糊弄、不许为了「凑方角」改 SVG 路径。缺图形先在 `halfmage/pixelarticons` 的 `svg/` 里搜名字（共 1036 个，332 个带 `-sharp`），真没有再报，不要自己画。

**接入方式（我实测过三种，按这个来）**

- 不要用 `<img>`：SVG 里是 `fill="currentColor"`，`<img>` 不吃继承，实测渲染成黑色，深底上看不见。
- 也不要用 inline `<svg>` 直接内联：实测会把外层 `<div>` 从父容器里挤出去，DOM 嵌套错乱（踩了两次）。
- **用 mask + data-URI**：`-webkit-mask-image:url("data:image/svg+xml;base64,<b64>")` + `background:currentColor` + `-webkit-mask-size:100% 100%`，颜色跟随 `color`，尺寸用 `--size-tab-icon:24`。稳定。
- 视觉验收对 `preview/ref/tabbar-c.png`（全 sharp 实配）；base 与 sharp 的差别对 `preview/ref/icon-sharp-compare.png`。

---

## 任务 4 · 工具列去重（底栏接管后必须做的减法）

底栏有了 `+`（添加物件）和 Memory（回忆），工具列里原来的 `.add-fab`（加号）与 Recall（`card-text`）就是**重复入口**，且 `card-text` 根本不在 set 里（本来就不合规）。按 `§ICON` 规则 1「一个按钮一个动词」：

- 移除 `.add-fab` 整个按钮与其 `raw-ok` 硬取色（`--palette-A` / `--palette-a` / `--palette-Y` / `--palette-k` 四处，`house-ui.html:78/86/87/89/90`）。
- 移除 Recall 按钮。
- 工具列剩三项：**拖拽把手（两条 14×2 横杠，间距 4）+ 摆位（flag）+ 昼夜（moon）**。
- 高度重算：**24（把手）+ 48×2 + 2 = 122**（原注释写 226 = 24 + 48×3 + 2 + 56，其中 56 是已无规范的 FAB）。`.toolbox` 注释与 `tbLimit()` 里的 `90` 一并改。
- 加号的动作全部迁到 `.tab-add`，弹窗触发逻辑一起搬。

若你判断不能删（比如有流程依赖 Recall），先在 `notes/house.md` 写清冲突，别两条入口并存交付。

---

## 任务 5 · 几何复核（先量，再改）

| 检查项 | 规范值 |
|---|---|
| 工具列右缘距舞台右缘 | `--space-8` = **8** |
| 底栏贴边 | 左右各 `--space-tab-inset` = **4** |
| 每格宽 | **104 ±1** |
| 加号块 | **48 × 49** |
| 组与加号间距 | **8** |

量出溢出先查 `--size-stage-width:376`、`.toolbox{right:8}`，不要用 `overflow:hidden` 遮盖。

---

## 验收（缺任何一条都不算完）

1. 截图 376×812：画面满高满宽、无纯色带、底部地板连续到屏幕底边。
2. **不变形**：成品图里窗的宽高比与 `assets/illustration/window.png` 等比换算误差 **≤2px**（防「嘴上等比、手上拉伸」）。
3. 书架与两盆植物不在画面里 —— 预期，不补件。
4. TabBar 结构：nav 下恰好两个子节点（`.tab-group` + `.tab-add`），组内恰好 3 个 button；`Memory` 标签（或其像素宽度）≤ 96px，**不压到 Me 格**。
5. 加号块宽 48、高 49，与组间距 8，无文字、`aria-label="Add an object"`。
6. 全页 `grep '<img'` 结果为 0（图标必须走 mask 或 inline，不许 `<img>`）。
7. 工具列只剩 3 项（把手 / 摆位 / 昼夜），高度 122，无 `.add-fab`、无 Recall。
8. `?scene=ref` 下 `#scene` 与 `#air` 仍 `visibility:hidden`。
9. 不带参数渲染：与 `archive/v1/memory_house_base.html` 同参数（`?mode=night&t=0&noair=1`，536×900 窗裁 376×812）**0 像素差**（基线 305312 px / 0 diff）。
10. `node tools/check-ui.mjs --only=house` 与 `node tools/check.mjs` 各 **0 error / 0 warn**。

---

## 纪律

- 一个任务 8–10 分钟，做完立刻跑检查。
- 每条改动在 `daily/2026-11-28.md` 写 **old → new + 实测数值**，不许只写「已优化」。
- 没做完的写 `notes/house.md` 断点三行。
