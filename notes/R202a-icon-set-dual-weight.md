# R202a · 图标全集双字重 + 收成唯一组件 · 工单

> 状态：**已落码（本线）** ｜ 日期：2026-12-22 ｜ 分支：`design-tweaks`
> 影响文件：`icons/pixelarticons/*.svg`（新增 122）、`tools/build-icons.mjs`、`tools/check-ui.mjs`、`design-system/icons.js`、`design-system/components.css`（§15）、`storybook-ui.html`（`#icons` 卡）
> 是否改码：**是**（用户「再多拉点 icon 下来…分为 filled 和 outline…所有 icons 全部做成一个组件」= 明确动码）
> 上游：pixelarticons 2.4.2（MIT，Gerrit Halfmann）；项目铁律「禁止自绘 / 禁止混入其他图标集 / 找不到就不加」
> 编号：R201 已被 TabBar 线占用；本单落盘 00:45:14，与 Memory 线 `R202-memory-board-slab.md`（00:45:42）同号撞车 → 按「同日同号加 a/b/c」本单记 **a**、彼单记 b

## 1. 一句话

图标卡原来只摆 7 个样本、字形走 `mhIcon` 裸 `<svg>`、没有字重维度。本轮把源里可用的图标一次拉齐成 **127 个**、按源分成 **outline / filled** 两档（29 个有 filled），并收成唯一组件 `.icon` + `uiIcon(name, weight)`；图标卡随之变成可切换字重的全集网格。

## 2. 事实（实测）

| 位置 | 现值 | 说明 |
| --- | --- | --- |
| `icons/pixelarticons/` | **161 个 svg** | 127 outline + 30 solid + 4 个未注册 sharp；全部 `viewBox="0 0 24 24"` 且有 path（bad=[]） |
| pixelarticons 2.4.2 全包 | 651 base / 332 sharp / **53 solid** | `base∩solid` = 53，且多为品牌 logo（github/slack/react…），UI 常用约 30 → 最终 29 个有 filled |
| `design-system/icons.js` | `UI_ICON_PATHS` = 127 项 | 每项 `{outline:[...], filled:[...]}`；`UI_ICON_REGISTRY` 记 `weights` / `filledFromSource` |
| 旧卡片 | `#icon-row` 只 3 个可见样本 | R194-C2 记录的「7 样本只渲染 3 个」本轮随重做消解 |
| `#icon-row` 舞台列数 | 修前 `179.5px 179.5px`（2 列） | 根因：`#workpreview-stage .states{repeat(auto-fit,minmax(120px,1fr))}`（1 id+1 class）压过 `#icon-row`（1 id） |
| 修后 | **4 列 × 81.75px**、gap 16、figure 82×58 | 375 舞台；名称 10 号截断省略号 |

## 3. 施工（已落）

| # | 位置 | 改为 |
| --- | --- | --- |
| 1 | `tools/build-icons.mjs` | 重写为扫描式：outline = 非 `-solid`/非 `-sharp`（`calendar-sharp` 例外），filled = 存在 `<n>-solid.svg`；导出 `uiIcon / uiGlyph / uiIconWeights / uiIconNames / uiCheck`，保留 `mhIcon/mhGlyph/mhCheck` 兼容别名 |
| 2 | `tools/check-ui.mjs` | `allowed.length !== 31` → `< 31`（只许增不许减），否则 127 个必炸 |
| 3 | `components.css` §15 | 新增 `.icon`：inline-grid、`--icon-size` 默认 `--size-icon`(24)、`color:currentColor`；`.icon>svg` 撑满 + `shape-rendering:crispEdges`；`[data-size=sm|lg]` → `--size-icon-sm`(16) / `--size-32`(32)；`[data-weight="filled"]` 仅作语义标记（字形来自源，不造） |
| 4 | `storybook-ui.html` 图标卡 | `.icon-demo` 包 Outline/Filled 两个 `btn--sm` 切换 + `#icon-count` + 全集网格；`catalog.icons.stories` = `Set` / `States`；JS 用 `uiIconNames()/uiIconWeights()` 一次排完，切换只换 `uiIcon` 第二参数 |
| 5 | `#icon-row` | 摘掉 `.states` 类改 `.icon-grid`，`grid-template-columns:repeat(auto-fill,minmax(64px,1fr))` → 舞台内 4 列；caption 10 号 + ellipsis |
| 6 | `#icon-states`（Colour roles） | `mhIcon` + `.glyph` → `uiIcon` + `.icon`，三态（Default / Disabled / Current）同源 |

## 4. 验收断言（实测）

| 量 | 结果 |
| --- | --- |
| 全集格数 | Outline 档 **127**、Filled 档 **29**；计数文案 `127 icons · 29 with filled · showing 127 / 29` |
| 网格 | `grid`、`81.75px × 4`、gap 16，无横向溢出 |
| 字形 | 默认 24、sm 16、lg 32；单 `.icon` 组件承担尺寸与颜色 |
| 门禁 | `preflight` **11/11 PASS**（`storybook-ui.html@ee3f4f80`、`icons.js@edc2388b`、`components.css@2efeb258`） |

证据：`/tmp/ic_outline.png`（Outline 全集）、`/tmp/ic_filled.png`（Filled 29 个）。

## 5. 门禁

`node tools/sync-storybook-entry.mjs && node tools/preflight.mjs` → 11/11 PASS；`ui` 0 error / 0 warn；`source` 5 open（历史，不阻断）。

## 6. 不做

- 不补画 solid：源里没有 `-solid` 的 98 个图标只出 outline，不近似、不混入 Heroicons/Lucide。
- 不动 token（0 新增），不新增图标尺寸档。
- 不把全站 `mhIcon` / `.glyph` 调用点改名 —— 二者是别名（同一实现），但 `.toolbox .glyph svg{16}` 这类后代选择器仍依赖 `.glyph`，改名会改动 Tool box 观感，属另一单。
- 不动 `house-app.html`、`tweaks.html`。

## 7. 待决 OPEN

| # | 问题 | 默认 |
| --- | --- | --- |
| OPEN-202-A | 是否要求「每颗都有 filled」。当前 127 里 29 个有；补齐唯一干净解是换双风格图标集（与「禁止混入其他图标集」铁律冲突） | 缺则只出 outline |
| OPEN-202-B | `grid` / `book` / `table` 三个本地旧名在 2.4.2 已不存在（保留旧文件不删），是否按新名（`book-open` / `calendar`）重新对齐文案 | 暂保留 |
| OPEN-202-C | 棋子是否要按业务分组（导航 / 内容 / 媒体 / 状态）再排版 | 目前字母序 |

## 8. 执行回执

- 执行时间：2026-12-22 00:40 前后
- 实际改动：与 §3 六条逐条一致；额外把 `#icon-row` 从 `.states` 摘出（否则舞台规则压过 id，只有 2 列）
- 门禁回执：11/11 PASS
- 证据：`/tmp/ic_outline.png`、`/tmp/ic_filled.png`
- 遗留：OPEN-202-A/B/C；全站 `mhIcon/.glyph` 归一另开单
- 断言变更：`tools/check-ui.mjs` `allowed.length !== 31` → `< 31`（**放宽**：图标注册表只许增不许减）
