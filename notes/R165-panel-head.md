# R165 · 栏头（Contents / Preview）应统一为一个 spec

- 日期：2026-12-21
- 触发：用户判断"Contents 和 Preview 至少标题的结构与样式要完全一致，其余是 Preview 内部自己的交互与布局"。
- 结论：**判断成立，且现在不一致**。两侧头部在结构上是同一个对象（栏头 = label + 计数/上下文 + 可选关闭键），视觉上却来自两个批次写的两套 CSS。

## 1. 现状实测（1440×900，`index.html`，scrollY=0）

| 项 | Contents `.worktoc__head` | Preview `.workpreview__bar` | 差异 |
| --- | --- | --- | --- |
| 栏吸顶 `top` | **64px** | **80px** | 差 16 |
| 栏高 | 812（`100svh-88`） | 796（`100svh-104`） | 差 16（底部同为 876） |
| 头部盒 | 176×38 @(48,689) | 423×56 @(1005,673) | 高 38 vs 56 |
| 内边距 | `0 4px 16px 4px` | `0 24px 0 24px` | 底部 16 vs 0 |
| 垂直对齐 | `align-items:baseline` | `center` | 不同 |
| `gap` | 8px | 12px | 不同 |
| 标题盒 | 73.9×21 @ y=689 | 64.7×14 @ y=693.5 | 基线差 ≈4.5px |
| 标题 `line-height` | 21px（继承） | 1 → 14px | 不同 |
| 副文 `line-height` / `letter-spacing` | 18px / normal | 16px / .02em | 不同 |
| 文字相对栏左 | **16px**（栏 pad 12 + head 4） | **24px** | 差 8 |
| 下边框 | 恒有 1px line-1 | 仅 `data-switch="off"` 时才有 | 状态依赖 |
| **标题字号/字重/字距/大小写/色** | 14 / 400 / .06em / uppercase / text-primary | **同** | ✅ 唯一已对齐项 |
| 副文字号/色 | 12 / text-secondary | **同** | ✅ |

即：**8 项排版参数里只有 2 项一致**。这就是两栏顶看起来"不在一条线上、字号却像一样"的原因。

## 2. 分层口径（定调）

- **栏头 = 一个组件**：`label` + `count/context` + 可选 `close`。两侧必须同高、同内距、同对齐、同分隔线、同吸顶值。
- **栏内各自**：Contents 的 group/fold/item 行高与缩进；Preview 的 switch/subswitch 控制条与 stage 样本。互不同 spec。
- 两侧栏头与栏内控制条的分工：栏头 56（标题行）、切换条 44（控制行），水平内距共用同一值。

## 3. 建议 spec（`.panel-head`，抽公共类）

```css
.panel-head{
  display:flex;align-items:center;justify-content:space-between;gap:8px;
  flex:0 0 auto;height:56px;padding:0 16px;box-sizing:border-box;
  border-bottom:var(--line-w1) solid var(--line-1);
}
.panel-head b{font-family:var(--font-label);font-size:var(--type-ui);font-weight:400;
  line-height:20px;letter-spacing:.06em;text-transform:uppercase;color:var(--color-text-primary)}
.panel-head span{font-family:var(--font-label);font-size:var(--type-micro);line-height:16px;
  letter-spacing:.02em;color:var(--color-text-secondary);
  margin-left:auto;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
```

落法：

1. **吸顶统一**：`#worktoc` 与 `#workpreview` 同一 `top:80px`、同一 `height:calc(100svh - 104px)`（现 64 / 80 与 812 / 796 是两批写的）。
2. **Contents**：`.worktoc__head` → `class="worktoc__head panel-head"`，用 `margin:0 -12px` 抵消栏内 `padding:16px 12px`，使标题落在栏左 +16。
3. **Preview**：`.workpreview__bar` → `class="workpreview__bar panel-head"`，`padding` 由 `--preview-pad`（24）改为 16；`--preview-pad:24` 只留给 switch / stage。
4. **分隔线**：栏头恒有下边框；`.workpreview__switch` 撤自己的 `border-bottom`（改为 `data-sub="on"` 时由 subswitch 承接），避免 `data-switch="on"` 时出现双线（线/影二选一 + 一容器一条线）。
5. **关闭键**：继续吃 `.btn--icon.btn--sm.btn--tertiary`，栏头只给 `flex:0 0 auto`。

## 4. 影响面（写清代价）

- 右侧栏头整体上移 4.5px、左移 8px；`switch` 条同步左移 8px（同一 `--preview-pad` 链）。
- `stage` 与样本的 24 padding 不变 —— 那是内容呼吸，不是栏边。
- 目录条目行高/缩进完全不动。
- ≤1359 抽屉态：`.worktoc__head` / `.workpreview__bar` 共用一个类，抽屉里同样 56 高 16 内距，不再需要两套。

## 5. 验收（6 条）

1. 1440：`#worktoc` 与 `#workpreview` 的 `top` 相等、`height` 相等。
2. 两侧 `b` 的 `getBoundingClientRect().top` 差 ≤1px。
3. 两侧 `b` 的左边缘相对各自栏左 = 16px（±1）。
4. 两侧 `b` 的 `font-size / weight / letter-spacing / text-transform / color` 五项全等。
5. 两侧副文 `12px / 16px / .02em / text-secondary` 四项全等。
6. Preview 有 switch 时**只出现一条**横线（栏头或切换条其一）。

## 6. 不做

- 不改目录 group/fold/item 任何排版。
- 不改 stage 样本、预览交互、切换逻辑。
- 不动 ≤759 的移动端栏头（另单）。

## 7. 执行记录（2026-12-21 · 本线）

### 先纠两处现场（票面 §1 的数字已过期）

- 票面「目录 `top` 64 / 右栏 80」成立；但**栏高不是 812/796**：headless 实测 `innerHeight 813`，两条规则分别是 `100svh-104`(709) 与 `100svh-64-24`(725)，实测 toc **725** / rail **709**。
- 票面建议「统一到 `top:80` / `height:calc(100svh-104)`」：按现场改为**统一到 R115 的 `--sb-top`（56+8=64）/ `calc(100svh - var(--sb-top) - var(--space-24))`**——这是后写、且目录栏已在用的那条；采纳票面值会让目录栏反而动 16px。验收只要求两侧相等，两者都满足。

### 改法（四处）

1. 新增 `.panel-head`（`storybook-ui.html`，Shared Preview chrome 段内）：56 高、`0 16px` 内距、`align-items:center`、`gap:8`、**恒有 1px 下边框**；`b` 与 `span` 的排版全在这一处。
2. `.workpreview__bar` 退化成只有 `flex:0 0 auto`，并挂 `panel-head`；删掉 `[data-switch="off"]` 的条件底边（栏头恒有线）。
3. `.worktoc__head` 只留 `margin:-16px -12px 0`（抵消目录栏 `padding:16px 12px` 并顶到栏口），挂 `panel-head`；删掉它自己那套 `b/span` 排版。
4. `.workpreview__switch` 撤掉自己的 `border-bottom`（否则栏头 + 切换条两条线叠成双线）；二级 `.workpreview__subswitch` 保留 1px，只在出现时算第二行。

### 验收对照（票面 §5 六条，1440×900 `?boot=still`）

| # | 要求 | 实测 |
| --- | --- | --- |
| 1 | 两栏 `top` 相等、`height` 相等 | ✅ 均 **64px / 725**（改前 64/80、725/709） |
| 2 | 两侧 `b` 的 `top` 差 ≤1 | ✅ **691 / 691**，差 **0**（改前 689/694，差 5） |
| 3 | 两侧 `b` 左缘相对栏左 = 16±1 | ✅ **16 / 17**（右栏含 1px 左边；改前 16/25） |
| 4 | `b` 五项排版全等 | ✅ 14 / 400 / .84px(.06em) / uppercase / rgb(29,25,38) 两侧一致 |
| 5 | 副文四项全等 | ✅ 12 / 16px / .24px(.02em) / rgb(84,81,89) 两侧一致 |
| 6 | 有 switch 时只有一条横线 | ✅ 栏头 **1px**、切换条 **0px**（二级 1px，仅出现时） |

断点旁证（1024 / 768 / 500）：两侧栏头均 **56 高 / `0 16px` / center / 1px**，关闭键 **32×32**，页面横溢 **0**。

### 影响面

- 右栏整体上移 16px、栏高 709→725；栏头文字左移 8px（24→16）并上移 3px 与目录标题同基线；`switch` 条同步左移 8px。
- 目录栏：栏头从「16px 下留白 + 内缩分割线」变成「贴栏口 + 通栏分割线」，条目排版一动未动。
- `stage` / 样本的 24 padding 未动。

> R167 起 `.panel-head` 并入 `panel` 组件，改名 `.panel__head`（同一份 spec，无第二实现）；本条下面的实测数字仍然成立。
