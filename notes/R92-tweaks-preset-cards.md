# R92 · tweaks 预设色卡（验收 + 待修）

> 编号：R92 ｜ 状态：**历史 · 已验收** ｜ 日期：2026-12-20 ｜ 分支：`design-tweaks`

验收对象：`house-ui.html` 预设区已从 `pillbar` Tab 改为两栏色卡（`house-ui.html:139–145`、`:402`、`:509`、渲染 `presetBoxes` ~`:2015`）。
依据：`DESIGN-UI.md §3.5`（插画色板 tweaks）。

## 已达标（5 项，PASS）

| 项 | 实测 |
| --- | --- |
| 两栏布局 | `.pal-presets` = `grid-template-columns:repeat(2,1fr)`，`gap:8`，内距 `0 16` |
| 色卡内容 | 4 枚 `16×16` 色块（`--size-icon-sm`）+ 12px 名（`--type-micro`、`line-height:16`） |
| 选中态 | `box-shadow: inset 0 0 0 2px var(--line-accent)` + `aria-pressed="true"`，不占位 |
| 双容器同构 | `#pal-presets-pop` 与 `#pal-presets-side` 同一外壳，均 `role="group"`，已去 `tablist` |
| 数据 | 仍从 `PALETTE_PRESETS` 取，未新增 CSS 变量、未写裸 hex |

## 待修（4 条）

| 编号 | 问题 | 位置 | 实测 | 改法 |
| --- | --- | --- | --- | --- |
| T1 | 卡片内距用 6，不在刻度（只允许 2 / 8 / 16 / 24 / 32） | `house-ui.html:141` `.pal-preset{padding:6px 8px}` | 内容 16 + 4 + 16 = 36，加 padding 得 **48**，目标 40 | `padding: var(--space-1) var(--space-8)` → 36 + 2×2 = 40 |
| T2 | `min-height:40` 与实际 48 矛盾，声明失效成摆设 | 同 T1 | 声明值 40，渲染 48 | 跟着 T1 改完自然 40，`min-height` 保留作下限即可 |
| T3 | 动作钮过大，压制"极小色卡" | `house-ui.html:403–404`、`:510–511` `.btn--lg` | 48 高 × 168 宽，两枚占满一行，是 9 张卡片的 1.4 倍面积 | 按 §3.5:135 改 `.btn--secondary.btn--sm`（randomize 保留 primary 语义可升一档，但高度 32） |
| T4 | 9 套为奇数，末行 `slate` 单侧、右半空 | `.pal-presets` 数据共 9 条 | 第 5 行只有左栏 168 宽，右侧 168 空 | 不改数据；接受落单，或用 `grid-auto-flow:dense` 让末行居中（二选一，需拍板） |

## 待办（规范同批）

- `DESIGN-UI.md:135` 仍写「预设 chip 用 `.btn.btn--secondary.btn--sm`」，与已落地的色卡冲突 → 改成「预设用两栏 `.pal-preset` 色卡：4×16 色块 + 12px 名，选中 `inset 2px --line-accent`」

## 验收门禁

- `node tools/check-house.mjs` = 0 error / 0 warn
- `node tools/check-ui.mjs --only=house` = 0/0
- 证据图：`preview/house/presets-cards.png`（夜 / 昼）

## R97 · tweaks 收口 + 导出当前配色（2026-11-29）

现场实测（`house-ui.html`）：预设已从 9 套增至 **16 套**（baseline + morandi/monet/dusk/forest/rose/ocean/peach/slate/lavender/sand/teal/berry/honey/mint/plum），两栏 grid 正好 8 行，**R92 T4「9 套落单」自动消解，不必再处理**。

### A 组 · 形态（改前先读现场，行号会漂）

| # | 位置 | 现状 | 应改 |
| --- | --- | --- | --- |
| A1 | `.pal-preset` :151 | `padding:6px 8px` + `min-height:40px` → 实高 48 | `padding:var(--space-8)`，实高 40，min-height 与实高一致 |
| A2 | `.pal-editor` :169 | `border-top:…solid var(--line-row)`，**`--line-row` 未定义** → 顶线画不出来 | 换 `var(--line-1)` |
| A3 | `.pal-ctas` :157–158 | randomize `btn--primary` / reset `btn--secondary`，同级动作一主一次不同款 | 见 B1 布局方案 |
| A4 | 注释 :156 | 仍写「两个 lg 按钮」 | 改为 sm 双钮现行描述 |
| A5 | `PALETTE_GROUPS` :621 | 6 组共 **19 键**，预设是 **20 键** → **`S` 未归任何组**，编辑器改不到它，导出按组遍历必漏 | 把 `S` 并入 `base`（`keys:['k','s','n','N','m','W','S','q']`），label 不变 |

### B 组 · 导出当前配色（新增）

**B1 位置与布局**：`.pal-ctas` 三颗，顺序 randomize / reset / export。
- `randomize`：`btn--primary btn--sm`，`flex:1 1 0`，保留唯一主操作强调
- `reset`：`btn--icon btn--sm btn--secondary`，`flex:0 0 auto`（32×32，`aria-label="Reset palette"`），腾出宽度
- `export`：`btn--secondary btn--sm`，`flex:1 1 0`，`data-icon="arrow-up"`，label `export`
- 容器仍 `gap:var(--space-8); padding:var(--space-8) var(--space-16) 0`

**B2 导出什么**：导出**面板当前实值**，不是预设常量——`randomize` 的扰动、编辑器手改都要体现。取 `resolveArtHex(ch)` 在 night / day 两个模式各跑一遍。

**B3 结构**（可直接回填 `PALETTE_PRESETS`）：
```json
{"name":"custom-1129","night":{"k":"#26222B","s":"#453F4A","n":"#686072","N":"#928A98","m":"#B5AFB6","W":"#E6E1DF","S":"#C4BECB","q":"#B3A6B4","c":"#745849","a":"#96765E","C":"#A67C68","A":"#C49A7E","p":"#7C5864","P":"#B78A96","r":"#AA6879","b":"#4A5058","B":"#86909C","g":"#68806A","M":"#97B88C","Y":"#E6D6AC"},"day":{…同 20 键…}}
```
- 键序固定：`k,s,n,N,m,W,S,q,c,a,C,A,p,P,r,b,B,g,M,Y`（base→wood→textile→character→plant→light，S 紧跟 W 之后），保证两次导出 diff 干净
- `name` 取当前预设 id + 日期，如 `forest-1129`
- 值统一大写 hex，空格不换行由复制方处理

**B4 复制与反馈**：`navigator.clipboard.writeText()` → 失败回退隐藏 `textarea` + `select()` + `execCommand('copy')` → 再失败用 `.hint` 展示只读可手选文本。**禁止 `alert`**。成功时按钮 label 临时变 `copied` 1200ms 后复原，焦点留在按钮；`aria-label="Export current palette as JSON"`。

**B5 不做**：不写 `localStorage`、不改 `tokens.css`、不新增 token、不加文件下载（手机画布场景用不上）、不把导出做成第二个 sheet。

### C 组 · 规范同步
`DESIGN-UI.md:135` 仍写「预设 chip 用 `.btn.btn--secondary.btn--sm`」→ 改为两栏 `.pal-preset` 色卡描述 + 导出按钮一句；与实现同批落。

### 验收
1. `node tools/check-house.mjs` 0/0、`node tools/check-ui.mjs --only=house` 0/0
2. 导出 JSON 解析通过、**20 键齐全**、night/day 都在、值等于面板显示值（抽 3 键比对像素）
3. 连点两次导出，文本逐字节相同（键序稳定）
4. 剪贴板被禁用时（headless）能出可手选回退，无 `alert`
5. 三颗按钮同一基线、等高 32、右缘 352；夜/昼各截一张
