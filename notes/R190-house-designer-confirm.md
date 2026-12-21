# R190 · House APP 线 Designer 确认回执（R185 B 段 / A3 / 裸 px / 豁免）

> 状态：**已确认（未改码）** ｜ 日期：2026-12-21 ｜ 分支：`design-tweaks` ｜ `house-app.html@0398774a`
> 角色：House APP 线 Designer（确认页面表现与落点；组件变体规格交 DS 侧执行者落）
> 输入：R185（SS-1 收口）· R187（非注册表字形豁免边界）· 三份 playbook 已通读

## 1 · R185 B 段：确认「提升为 `data-size` 变体」，实测零几何变化

**事实**（行号现测，已漂）

| 行 | 声明 | 性质 |
| --- | --- | --- |
| 180 | `#palette-popup{overflow:hidden}` | 容器行为，不在 SS-1 FACE 正则内 → 可保留 |
| 181 | `#palette-popup .sheet__body{height:100%;justify-content:flex-start;overflow:hidden}` | 改组件 face（height） |
| 182 | `#palette-popup .sheet__panel{height:100%;flex:1 1 auto;min-height:0;display:flex;flex-direction:column;overflow-y:auto;overscroll-behavior:contain}` | 改组件 face（height / min-height） |

**组件侧现状**：`.sheet`（`components.css:1376`）= `position:absolute; top:var(--size-status); bottom:0; align-items:flex-end`；`.sheet__panel`（1388）只有 width + radius + `overflow:hidden`，**无 height** → 组件默认「内容撑高」；`.sheet__body`（1395）flex column。页面用 `height:100%` 把它掰成「满高」，属 §2.1 禁止的重写 face。**SS-1 报这 2 条属实。**

**方案取舍**

- ❌ `max-height` + 内容推导：做不到满高（内容高 ≠ 视口高），抽屉变半屏 → 改观感，否决。
- ✅ `.sheet` 加 `data-size="full"` 变体：顺既有 `data-open` 变体机制（1386 / 1400），页面只声明非默认形态（§3.2）。

**实测**（headless 只读探针，三档舞台高，A=现状 / B=迁移后；测前已等 320ms 过渡结束）

| 舞台高 | 方案 | panel 顶 | panel 高 | body 高 |
| --- | --- | --- | --- | --- |
| 812 | A | 45 | 674 | 768 |
| 812 | B | 45 | 674 | 768 |
| 700 | A | 101 | 563 | 656 |
| 700 | B | 101 | 563 | 656 |
| 568 | A | 167 | 432 | 524 |
| 568 | B | 167 | 432 | 524 |

→ **三档逐值全等：迁移不改任何几何，观感不变。** 矮到 568 时 panel 仍有 432 高、内部可滚 1168px，可用。

**交 DS 侧的变体规格（照抄）**

```css
.sheet[data-size="full"] .sheet__panel{height:100%;flex:1 1 auto;min-height:0;display:flex;flex-direction:column;overflow-y:auto;overscroll-behavior:contain}
.sheet[data-size="full"] .sheet__body{height:100%;justify-content:flex-start;overflow:hidden}
```

页面侧改动：删 181 / 182 两行；889 行 `<div class="sheet" id="palette-popup" ...>` 加 `data-size="full"`；180 保留。

**实测否决的一个诱惑**：顺手把 211 行 `.pal-group .menu__group{margin-top:var(--space-16)}` 改成 `.pal-group{display:flex;flex-direction:column;gap:var(--space-16)}` —— panel 可滚量 **+96px**（926→1022 / 1037→1133 / 1168→1264），因为组内 3 个子件之间都吃了 gap。**不做**：`margin` 不在 `check-single-source.mjs:25` 的 FACE 正则里，属合法布局调整，保留原写法。

## 2 · OPEN-185-A3 落点拍板

**事实**：`buildGroups()` 在 2884–2910；容器 **2 个**（`#palette-groups` 903 / `#palette-groups-side` 1015）→ 命中判定树「两处以上复用 + 需造 DOM + 绑监听」= **L3 共享脚本**，不是页面私有。脚本给 head 挂 `menu__group`（组件家族部件，`components.css:783`）= §3.1「页面借组件部件造第二份实现」；211 行又给它补 margin，说明此处只当「小标题文字」用。

**拍板（三件）**

1. **DOM 生成落 L3**：新建 `design-system/palette-grid.js`，入参容器 + groups 数据；house 只留 `paletteGrid.mount(el, PALETTE_GROUPS)`。依据 = 2 容器复用，不是"脚本丑"。
2. **分组标题改页面私有类 `.pal-group__label`**：样式只引 `--type-*` / `--color-text-secondary`，不再借 `menu__group`。若 DS 认为「分组小标题」值得做通用件，另提 `.group-label` 提案，不夹带本单。
3. **不选"全静态标记"**：分组来自 `PALETTE_GROUPS` 配置（组数与键数随配置变），静态化会把数据抄第二份 → 违反 §6。所以 A3 取 (a) 共享脚本 + 私有类名，不是 (b)。

**新发现（必须补，比 A3 本身更实）**：2898–2900 的 swatch 只加 `is-sel` class，**无 `aria-pressed`**。`role=button` 却不暴露选中状态 → 键盘/读屏用户不知道当前选哪个。要求：选中态同步 `aria-pressed="true"`，`is-sel` 只做视觉。

## 3 · 裸 px：实际 3 处（你给了 2 处，漏 142）

| 位置 | 值 | 判定 |
| --- | --- | --- |
| 71 `.toolbox{gap:2px}` | 2px | **配平值，用局部变量不引间距阶**。注释已推导 4+把手32+48×3+2×3+4=190（R117）。`--space-1` 实际是 **2px**（`tokens.css:36` `--unit:2`），数值上能直接引，但**不该引**：配平值必须与 190 的硬约束同生共死，间距阶要随 `--unit` 变，两者共用会让改 `--unit` 时静默破坏工具条配平。→ 局部 `--toolbox-gap:2px` + 注释「配平值，非间距阶，不要外借」 |
| 192 `.pal-more .glyph{12px}` | 12px | **判豁免，不新增档**。`.pal-more` 自身 `font-size:var(--type-micro)`=12px，改 `1em` 让图标随字号走、与旁 `.label` 同源，视觉等价。独立图标档只服务真图标，行内提示箭头跟字号 |
| 142 `@media(max-width:380px){.toolbox .glyph svg{20×20}}` | 20px | **你未列**。20 也无档。**改结构推导**：`calc(var(--size-icon) - var(--space-4))` = 24−4 = 20，不加新档。⚠️ 初版误写 `--space-1`（实际 `--unit:2` → `--space-1`=2px，会得 22px），已纠正，执行者按 `--space-4` 落码 |

## 4 · 豁免核对（按 R187 边界）：三条都成立，不补注册表

- **828/829 状态栏 wifi / battery**：`aria-hidden="true"` + `fill="currentColor"`（随语义文字色走，无裸 hex），纯装饰、无控件语义 → 豁免。小数 `width/height`（19.333×14.333 / 29.333×13.6667）是 FigJam 导出原始值，属装饰 SVG 豁免。
- **949 `me__avatar`**：`role="img"` + `aria-label="matti, pixel portrait"`，12×12 viewBox + `shape-rendering:crispEdges`，颜色全走 `--sprite-avatar-*`（`tokens.css:586–589`，画面件冻结色板）→ 属**画面件**（§2），嵌在界面壳内按 §5「像素画布内插画件保留直角」合规 → 豁免。
- 无第二套字形集、无自绘控件图标 → 与 R187 边界一致，不拉进 `icons.js`。

## 5 · 门禁计数（前 / 后）

本轮**未改码**（只跑只读探针，产物已删），前后一致：

| 项 | before | after |
| --- | --- | --- |
| `preflight` | 11/11 PASS | 11/11 PASS |
| `check-single-source` | 8 open / 16 note | 8 open / 16 note |
| `check-house` | 0 error / 0 warn | 0 error / 0 warn |
| `check-conformance` | 0 error / 0 note | 0 error / 0 note |

house 占 SS-1 的 3 条：`[build] buildGroups/menu__group` ×1、`[overlap] sheet__body height` ×1、`[overlap] sheet__panel height,min-height` ×1。B 段落完即消 2 条 overlap；A3 落完消 1 条 build。

## 6 · 未决（需 DS 侧定）

1. `--size-icon-xs:12px` 提案是否立项；142 用 `calc()` 还是新档（我推荐 calc）。
2. `.pal-group__label` 是否升通用 `.group-label`。
3. `palette-grid.js` 独立新文件，还是并入现有 `pill-tab.js`（我倾向独立，职责不同）。
4. 192 改 `1em` 后的粗细目视需过一眼（数值等价，视觉可能有半像素）。
