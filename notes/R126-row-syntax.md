# R126 · 行语法统一：一套语言，两档密度（+ S1/S2 尾巴）

> 编号：R126 ｜ 状态：**已落码** ｜ 日期：2026-12-20 ｜ 分支：`design-tweaks`

## 一、问题（改前实测，1440 昼）

| 维度 | `.list__row` | `.worktoc__item` |
| --- | --- | --- |
| 行高 | 48 | 28（padding 6 + 内容 16） |
| 内距 | `0 12` | `6/4/6/20` |
| hover | ink 12% | `surface-overlay` 灰面 |
| 选中 | `action 14%` + **4px 左条** | overlay pill + 紫编号 |
| 组头 | 32 · lowercase · .04（R124 已改） | 32 → 实测 28 |
| 编号列 | 无 | `1.7em`，字距 0 |

同屏能看到两套状态色（灰 vs 紫）和两种「选中」表达。

## 二、决策

**一套语法，两档密度**，语法 = `[编号] [图标?] 标签 … 右值 / 箭头`：

- 编号列定宽 **20**（`--row-num`），tabular 右对齐，gap **8**；
- 行 `r8`，容器 `r16 + overflow:hidden`（原样）；缩进 `--row-indent:20`；
- 状态只一套：hover **ink 8%**、active **ink 14%**、selected **action 12% + 文字 primary + 编号转紫**；
- 组头一套：32 高、micro、lowercase、字距 .04、secondary；只有一级目录组头保留 uppercase（表示「章」）。

## 三、OPEN-10 定案（用户点名的那个决定）

**删掉 list 选中的 4px 左条。** 理由：

1. **和 r8 冲突**：4px 直条从行顶拉到行底，在 8 圆角处必然切角；R124 已经因为同一原因删过目录的那一条，list 留着就不成立。
2. **信号重复**：选中已经有「12% 面 + 文字升 primary + 编号转紫」三件事，左条是第四件。
3. **几何信号让位**：唯一保留的几何信号是 focus ring，它和 selected 不共时，不会打架。
4. 代价诚实说：列表快速扫读时少一条竖直参照。补偿是把面从 14% 收到 12%（更淡）同时把编号转紫（更聚焦）——一眼找「紫编号」比找「紫条」更准，因为编号列是唯一对齐的列。

## 四、一处刻意偏离：菜单没降到 dense 32

规格原话是「dense 32 用于目录、设置、菜单」。**菜单只降到 44（保持原 `--size-row`），不降到 32**：

- `.menu__item::after` 是 48 的命中区（`height:max(100%,48)`，居中）。行面 32 时，命中区向上下各外扩 8，相邻两行重叠 8px；重叠带全落在上一行的**可见面**内（A 面 0–32，命中 −8…40；B 面 32–64，命中 24…72，重叠 24–40，其中 24–32 是 A 的脸）。
- 后绘制的行接管重叠带 → 点 A 行下半部分会命中 B 行。行面 44 时重叠只有 4px（42–46），侵入可见面 2px，与改前一致。
- 结论：**32 只给鼠标驱动的目录**（无命中区外扩）；触摸行继续 44，命中区外扩 2px。这是「两档密度」的第三条边界，写进 tokens 注释。

## 五、落码

**`design-system/tokens.css`**：新增
```css
--row-dense: 32px;   /* 目录等鼠标密集行 */
--row-num: 20px;     /* 编号列 */
--row-indent: 20px;  /* 行缩进 */
```

**`design-system/components.css`**
- `.list__group` 字距 `.08em → .04em`（与 `.menu__group` 一致）。
- `.list__row`：`gap 12 → 8`、加 `border-radius: var(--radius-8)`；hover `12% → 8%`、active `20% → 14%`、selected `14% → 12%` + `color: primary`；**删 `::before` 4px 左条**，换成 `.idx` 转紫。
- 新增共用编号列：`.list__row .idx, .menu__item .idx, .worktoc__item .idx { flex:0 0 var(--row-num); text-align:right; tabular }`。
- `.menu__item`：加 `border-radius: var(--radius-8)`；hover `surface-sunken → ink 8%`、active → ink 14%；checked `14% → 12%`、**删 `::before` 左条**；高度保持 44（见 §四）。

**`storybook-ui.html`**（页面层，改完 `node tools/sync-storybook-entry.mjs`）
- `.worktoc__item`：`height: var(--row-dense)`（28 → 32）、`padding: 0 4 0 var(--row-indent)`、`gap: 8`、`r8`；hover `surface-overlay → ink 8%`；`.is-current` `surface-overlay → action 12%` + 文字 primary；`.idx` `1.7em → var(--row-num)`。
- `.worktoc__group-head`：`height:32px`、`padding:0 4px`、字距 `.04em`（仍 uppercase）。
- `.worktoc__subgroup`：`text-transform: lowercase`、字距 `.04em`（原 `none` / `0`）。
- 早期块里与上面打架的 `.worktoc__item:hover` / `.is-current` 灰面 / 左条色全部让位（改成透明或删掉），避免层级互相覆盖。

**顺带做完 S1 / S2**
- S1：`.stat-demo` 的 `margin-top: 18px → var(--space-20)`（差 2px）。
- S2：`storybook-ui.html:2887` 的注释不再写死 `#F2F1F5`，改为指向 token 名（`--color-ink-950` / `--color-sand-50`）。

## 六、验收（实测，1440 昼 / 夜各一遍）

| 项 | 目标 | 实测 |
| --- | --- | --- |
| 目录行高 | dense 32 | **32**（31 条） |
| 目录 gap / 圆角 / 编号列 | 8 / 8 / 20 | **8px / 8px / 20px** |
| 目录当前项 | action 12% + 编号紫 | `color(srgb .314 .212 .663 / **0.12**)`，编号 `rgb(80,54,169)` |
| 列表行高 | comfortable 48 | 48（组件单测页复现） |
| 列表选中 | action 12%，无左条 | 12%，`::before` 计算值 `normal` |
| 菜单行高 | 44（命中 48） | 44 |
| 菜单 checked | action 12%，无左条 | 12%，`::before` `normal` |
| 组头 | 32 / .04 / 列表 lowercase、目录 uppercase | 32 / 0.48px / 分别 lowercase、uppercase |
| 4px 左条 | 0 处 | 0 处（`.list__row` / `.menu__item` 双清） |
| 门禁 | 全 0 | `preflight` **PASS 7/7** |

图：`preview/p2/r126-rows-before-after.png`（上＝改前旧规则复刻，下＝改后）、`/tmp/r126/toc-both.png`（目录昼/夜，483 宽三联）。

## 七、给下一轮

- 影减重 A2 已定调（见日报同日段）：昼 `--shadow-card` 改 `0 1px 2px 8% + 0 8px 24px 5%`、`--shadow-raised` 改 `0 8px 24px 10%`；夜 card 去方形 1px 框。属视觉件，另开 R127 验证。
- `.menu__row`（设置行，`min-height:48`）本轮未并入：它是「开关行」，语法是 `标签 … Toggle`，不参与编号列。若要彻底统一，需先拍板设置行是否也要 32。
