# R125 · 材质规范 v3（线与影二选一 + 线预算）

> 编号：R125 ｜ 状态：**已落码** ｜ 日期：2026-12-20 ｜ 分支：`design-tweaks`

## 一、要解决什么

`design-system/spec/material-spec.md` 是 v2（R120 重写），其中两处与代码不符，属于「下一轮必踩」：

| # | 规范写的 | 代码实测 | 后果 |
| --- | --- | --- | --- |
| M1 | §2 E1「`--shadow-rest` **+ 1px `--line-2`**」、E3「`--shadow-raised` **+ 1px `--line-2`**」 | `nav-help` 是 `border:0` + 只挂 `rgba(0,0,0,.14) 0 2px 6px`；`.bento .card .say--hard` / `.chapter-subhead` / `.bento .card-copy > button` 均 `border:0` | 照规范做 = 给已有影的件再描一圈线，回到 R123 提案 B 之前（页面 border 元素翻倍） |
| M2 | §2 硬规则 2「按钮只在提交级挂外影」 | `.nav-help` 有影 | 读成「这个按钮违规」 |

**M2 的前提本身是错的**：`.nav-help` 的 DOM 是 `<div class="nav-help" role="tooltip">`（`storybook-ui.html:1400`），它是**浮层面板**，不是按钮；触发器是 `<a class="nav-export">`，实测 `border-width:0`、`box-shadow:none`。所以 M2 不需要任何例外条款，需要的是把规范的话说清楚「按钮层级规则只约束按钮自身，面板层按 E3 看」。

## 二、决策：线与影二选一

同一个面**不要既描一圈结构线又挂影**。能挂线的只有四种情况：

1. 影在深底 / 幕上读不出来（夜态、E4 幕上）；
2. 玻璃（`chrome-line`，§3）；
3. 围合件 E0′（`line-3`，且明确不浮）；
4. 语义标记（`.hint` 的 `line-accent`——它是教练标记，不是轮廓，可与影并存）。

其余一律只挂影。推论：`.hint` 保留「影 + accent 线」是对的（第 4 条例外），`nav-help` 只留影也是对的（第 1 条例外不成立，本来就不该有线）。

## 三、改了什么（纯文档，**零 CSS 改动**）

`design-system/spec/material-spec.md` v2 → v3：

- 抬头改 v3 + 一段 v2→v3 差异说明。
- §2 E1 / E3 行：「+ 1px `--line-2`」删掉，改成「**不描结构轮廓**」；E3 保留 Hint 的 `line-accent` 但标注为**语义标记**；E2 夜的 `0 0 0 1px line-2 + rest` 补注「线**替**影，不是线加影」。
- §2 硬规则 2 补一条子句：只约束按钮自身，popover / tooltip 面板层按 E3 看。
- §2 新增硬规则 7：线与影二选一 + 四种例外。
- **新增 §2.1 线预算**：轮廓线（一个面 ≤1 圈 / 有影不描 / <32px 控件不描）与分界缝（只出现在条状件交界 / 同屏 ≤6 条 / 不用它隔章节）两类，附当前实测。
- §3 凹槽行把 Field 摘出去，补「输入框是第六种但不属于面材质」：`.field` = `surface-overlay` α 底 + **2px** `--line-2` + r12、无影（实测 `border:var(--line-w2)`）。
- §5 已下线新增一行：E1 / E3 的 1px `line-2` 结构轮廓。

## 四、实测（1440 昼，口径：可见盒 ≥4×4 且任一 `border-width>0`）

| 类 | 条数 | 明细 |
| --- | --- | --- |
| 分界缝 | 6 | `nav.topnav` 底 / `worktoc__head` 底 / `workpreview__bar` 底 / `tabs-variant` 顶 ×2 / `menu-variant` 顶 |
| 轮廓线 | 3 | `header.hero` 1px 四边 / `div.plate` 1px 四边（E0′）/ `input.field` 2px 四边（输入框口径） |
| 合计 | **9** | R126 复查：`section.chapter` 顶无通栏缝，初记的 10 含一条不存在的线 |

**口径修正**：旧账「页面 border 元素 97 → 58」与本口径不可比——旧数含隐藏节点（`.preview-source-hidden` 等 `display:none` 子树）与无尺寸节点。规范里的验收数字用 **10（本口径）**，不再引用 58。

## 五、验收

- `node tools/preflight.mjs` → **PASS 7/7**（conformance / ui / contrast / doc / house / fonts / radius）。
- 规范里点名的例子逐条能在页面找到同值：`nav-help` 无边有影 ✓、`hint` 影 + 1px accent ✓、`.card-copy button` 无边 ✓、`.field` 2px 轮廓无影 ✓、`plate` 1px 围合无影 ✓。
- 视觉零改动（本轮没碰任何 CSS）。

## 六、留给下一轮

- 影减重（R123 提案 A2）：昼 `--shadow-card` 6% + 5%@40px、`--shadow-raised` `0 8px 24px` 10%；夜 card 去方形 1px 框。仍在 P1 待拍板。
- `section.chapter` 顶的 1px 分界缝是否也去掉（R124 已让目录不靠线，章节仍有一条通栏缝）：属视觉判断，需拍板。
