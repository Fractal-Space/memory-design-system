# R170 · Preview 展示逻辑统一（一张表）

用户原话：「在改布局间距以及 auto layout 之前，你先统一一下 Preview 这部分的展示逻辑吧，这样可能会好一点。」
执行口径：先把「右栏显示什么」收敛成一份声明式数据，动过的间距一律回退；本单不改任何观感尺寸。

## 1 改之前：三套机制并存

| 机制 | 位置 | 问题 |
| --- | --- | --- |
| `PREVIEW_SOURCE` | 32 条 `card → 选择器数组` | 只有「默认源」，没有 label；`palette` / `hint` / `notice` 等特例靠 `card.id!=='palette'` 手写判断 |
| `STORIES` | 10 张卡的 `label + selectors｜pick{selector,index}` | 与上一张表并行；`pick` 是「取第 n 个」，第三种写法 |
| `selectorsForCard()` | 把两表再并一遍 | 每加一张卡要改三处；`stories[].rows[].pick` 的选择器**没有**被登记（见 §4 的 bug） |
| `buildPreview()` 的 fill | `source.matches('#hint-slot, .alert-dialog-demo > div, .notice-demo > div')` | 铺满与否靠运行期匹配字符串，加卡必忘 |

计数：源表 32 行、故事表 10 张卡 25 个变体、两处选择器合并逻辑、1 条 matches 字符串。

## 2 改之后：一张 `PREVIEW` 表

每个变体只允许三种写法，全是数据：

```js
of:   ['#a','.b']        // 取多个源，按数组顺序显示
at:   {selector,index}   // 只取该选择器命中的第 index 个
rows: [{label,of|at}]    // 二级变体（当前只有 tabs）
```

卡级两个标志：

- `fill:true` → 该卡所有变体按 375 满宽铺（hint / notice / alert-dialog）。
- `hide:[...]` → 示例容器：正文里藏起来，但本身不是预览源（notice 的 `.notice-demo`、alert-dialog 的 `#alert-dialog-demo`）。**这是本轮唯一新增的语义**，理由见 §4。

`palette` 写成 `stories:[]`，删掉 `if(card.id==='palette')return []` 这条特判。

派生函数各只做一件事：`selectorsForCard`（登记所有 `of/at/rows/hide` 选择器）、`storiesFor`（直接返回表）、`nodesFor`（解析 `of` 或 `at`）、`sourcesFor`（= nodesFor）、`isFillCard`（读 `fill`）。

## 3 验收：32 张卡逐一等价

做法：`/tmp/pvlogic.py` 逐卡点开每一个一级变体、每一个二级变体，记录
「一级标签 / 二级标签 / 舞台里的源节点签名 / 是否 empty / 是否 fill / 栏头 context」，改前改后各跑一次比对。

| 结果 | 数值 |
| --- | --- |
| 比对卡数 | 32 |
| 完全一致的卡 | 31 |
| 有不一致的卡 | `tabs`（唯一，且是修 bug，见 §4） |
| 有变体切换的卡 | 10（type / corner / motion / icons / selection / badge / tabs / menu / notice / alert-dialog） |
| 单变体但栏头正确的卡 | 22 |

同时量到的「没动」证据：

| 指标 | 改前 | 改后 |
| --- | --- | --- |
| `docH` @1440×900 | 12,259 | **12,259** |
| `.preview-source-hidden` 节点数 | 58 | **58** |
| 每卡预览体高度 | — | 32 张逐张与改前相同（差 0） |
| 预览体横向溢出 | 0 | 0 |

## 4 顺带修掉的一个真 bug（`tabs` 的 Line 二级变体）

`selectorsForCard()` 原来只登记 `STORIES[].selectors` 和 `STORIES[].pick.selector`，**不登记 `rows[].pick.selector`**。
所以 `tabs` → `Line` → 三个二级行（Rest / States / Overflow）的 `.t2-row` 从来没进过 `sourceIndex`：

- 改前：选中 `Line` 时右栏显示 `No live preview is defined for this card.`（空白态），三个二级行点了也一样。
- 改后：三行各自解析到正确的 `.t2-row`，实测内容分别是
  `Specimen / Spec / States12 + rest · selected…`、`Selected / Hover / Focus / Disabled + …`、`Overview…Changelog + overflow · 6 items…`。

这也是 §2 里 `hide` 标志的由来：新表把 notice / alert-dialog 的源从「容器」改成了「容器里的 4 个 div」，
容器不再被隐藏，正文里就漏出一行 kicker（实测 `docH` 12,259 → 12,291，+32px）。
加 `hide` 后 `docH` 回到 12,259、隐藏节点回到 58，与改前完全一致。

## 5 没做的事（明确留白）

- **间距与 auto layout 一行没留**：本轮先按用户要求做展示逻辑；此前试写的 R169 块（四阶 token：24/32/16/8、示例统一 stretch、caption 统一 8）已整块回退，原文存在 `/tmp/r169-block.css`，等这单定稿后再谈。
- 未改 `.pv` / `.pv-var` 的 `display:contents`：`.pv-var` 同时是 toggle / tools 这类示例自己的布局容器，改 display 会把 4 行并列压成一列（实测 tools +244px、toggle +48px）。
- 未合并 `tabs` 的三个 `.t2-row` 为一条变体轴（那属于产品口径，不是展示逻辑）。

## 6 门禁

| 门禁 | 结果 |
| --- | --- |
| `node tools/preflight.mjs` | PASS 10/10（指纹 `storybook-ui.html@92c25af2`） |
| `node tools/check-workbench.mjs` | 4/4（toc 200·sticky / main 720·static / rail 424·sticky、外壳 0/0、舞台 0 横滚、32 卡 context 与归属一致） |
| `node tools/check-dom-balance.mjs` | 0 error |
| `node tools/check-surface-radius.mjs` | 0 error / 0 warn |
