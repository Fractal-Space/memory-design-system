# R117 · Tool rail（右侧浮动工具栏）规范化 · 工单

> 编号：R117 ｜ 状态：**部分落码**（§2 六点把手 48×32 / §4 gap 2 / §5 选中 1px `line-accent` / §8 `aria-pressed` 已落；余 §1 `crispEdges` 像素笔、§6 rest 分隔、§7 板 `line-3`、§9 `scale(.96)`、§10 ≤380 阶梯） ｜ 日期：2026-12-20 ｜ 分支：`design-tweaks`

日期：2026-12-20 ｜ 状态：**只出工单，未改码** ｜ 目标文件：`house-app.html`（页面级）+ `design-system/components.css`（`.tools` 段）

参考：用户 2026-12-20 13:38 截图（Day 房间内，白色竖条：把手 → flag → info → moon）。

## 一、现状实测（390×844，dpr3，`data-dock="on"`）

| 件 | 现状 | 问题 |
| --- | --- | --- |
| 外板 `.toolbox` | 56 × 176，`r14`，`padding 4`，`gap 0`，`chrome-surface` 白 92% + 1px `line-card`(45%) | 1px 线在白玻璃上只有 1.34:1，进了浅色房间就消失；高度注释还写 168（实际 176） |
| 工具格 | 48 × 48，`r10`，图标 24 | 同心成立（14−4=10）；但 `gap 0` 让两格选中面贴成一整块「8」字 |
| 把手 `.tb-grip` | 48 × 24，三根 7×1 横条（gap 2） | ① 语义读成「菜单/hamburger」，不是拖动；② 命中区只有 48×24，低于 44 高 |
| flag | 24 矢量线（1.5 笔画） | 与 moon 不是一套走笔 |
| info-box | 24 矢量线 | 同上 |
| moon | **像素字形**（阶梯边、更粗更黑、占满 24 格） | **两套笔混在一个竖条里**，这就是截图里「材质不一样」的来源 |

## 二、要改的十处（按优先级）

1. **图标单一来源**：moon 换回 `design-system/icons-ui.js` 的 24 矢量（`moon`/`sun` 已在注册表），像素字形只允许留在插画画布内（§0.2 例外②）。这是「材质不一样」的根因，先修这条。
2. **把手改六点 grip**：2 列 × 3 行、点 2×2、间距 3，整体 7×10；hover/拖动时点变 `action-primary`。拖动语义用 grip，不用三条横线。
3. **把手命中区补到 48×24 → 48×32**（顶部仍留 4 内边），或给 `::after` 扩到 48×44；`aria-label` / `title` 已有，保留。
4. **格间隔 2**：`.toolbox{gap:2}`，板高变 4+32+48×3+2×2+4 = 188；选中面之间才有缝，两格同选不再粘成一块。
5. **选中面加 1px `action-primary` 线**：现在只有 16% 紫底 + 紫图标，底色对白玻璃只有 1.2:1；补线后非文本对比 ≥3:1（`action-primary` 昼 5.40）。
6. **静默态的「可点」提示**：rest 全透明，玻璃白板上只剩三个图标。方案 A：板内加两条 1px `line-1` 分隔（把手/工具/工具）；方案 B：hover 才出面（现状）+ 每格 `:focus-visible` 3px inset 环。建议 A，静止也读得出「三格」。
7. **外板 1px 线提到 `line-3`**（3.37:1），白板上站得住；夜态仍走 `chrome-line`。
8. **语义与状态对齐**：`placeBtn` 是模式开关却没有 `aria-pressed`；`infoBtn` 有；`modeBtn` 是动作。三者统一：模式类给 `aria-pressed`，动作类不加，并把 `aria-label` 写成动作（`Place an object` → `Placement mode`）。
9. **按压位移统一**：现在 `:active>*` 走 `translateY(1px)`，24 图标在 1px 位移下会糊；竖条内改 `scale(.96)`（与 `.btn` 的 1px 不同源，因为格子只有图标没有文字基线）。
10. **尺寸阶梯**：只做 48 一种没问题，但 ≤560 且 `data-dock` 打开时要保证 56 宽板不压住房间右侧热区；建议 ≤380 时板宽 52 / 格 44 / 图标 20，或改横向 bar 贴底栏上方。

## 三、目标规格（落码时照抄）

```
板   w 56 = 48 + 4×2 · r14 · padding 4 · gap 2 · 1px line-3 · chrome raised 玻璃
把手 48×32 · 六点 2px / 间距 3 · hover 点 action-primary
格   48×48 · r10（同心 14−4）· icon 24 矢量 · 命中 48
态   rest 透明 ｜ hover chrome-hover + sheen ｜ pressed action 16% 面 + 1px action 线 + 紫图标
     drag chrome-island 26% ｜ focus 3px inset action 环
变体 rail（竖，默认）/ bar（横，贴底栏）—— 只换 flex-direction 与 gap，尺寸不变
禁止 第二个把手样式、像素字形图标、每格独立白卡、0 间距、圆角不按高度取档
```

## 四、验收

- 视觉：390 宽 Day/Night 各一张，工具栏压白墙与压深色地毯两种底；截图只后台无头（CDP）。
- 尺寸探针：板 56×188、格 48、把手 48×32、gap 2、外线 `line-3`。
- 对比：选中态面 + 1px 线对白板 ≥3:1（用 `acc.py` 复算，不只靠肉眼）。
- 门禁：`check-conformance` / `check-ui` / `check-house` 不新增项；`preflight` 维持既有 FAIL。
- 回滚：改前 `cp house-app.html /tmp/house.before-r117.html`。

## 五、待拍板

- 方案 A（板内两条分隔线）还是 B（只 hover 出面）——本单默认 A。
- `data-dock` 默认是否开启（现在默认关，只有开面板才出现）。
