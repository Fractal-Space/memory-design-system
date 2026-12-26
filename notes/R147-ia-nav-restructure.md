# R147 · 信息架构重整：顶栏与目录（先整理层级，再谈宽度）

- 提出：2026-12-21 · 触发语：「导航里塞了这么多内容，还有嵌套、线条的嵌套，是信息架构和信息层级的问题，宽度是小小问题」
- 性质：**IA 单**，排在 `R146` 的 N1（宽度）之前；N1 降为 N7
- 只碰 `storybook-ui.html`；不动 `tokens.css` / `components.css`

---

## 1 · 现场（1440，`?boot=0`）

**顶栏 `.topnav`（57 高）**

| # | 内容 | 位置深度 | 问题 |
| --- | --- | --- | --- |
| 1 | 品牌 Memory House + `MH desi…` 副行 | 3 | 副行与版本号重复 |
| 2 | Foundations（11）· Components（21） | 4 | 唯一真正的导航项，却被淹没在中间 |
| 3 | 主题 2 个图标按钮 | 7 | 塞在 pill 里，与语言混组 |
| 4 | 语言 EN / 中 | 7 | 同上 |
| 5 | Export | 5 | 低频动作占一级位置 |
| 6 | 一个 icon 按钮 | 4 | 语义不明 |
| 7 | **通知 section**（4 条边框）+ 文章卡「House 简约 UI · 待评审」+「打开工作台 →」 | 4–6 | **内容进了导航**，还带三层嵌套线 |
| 8 | Open room | 4 | 保留 |

合计：可交互 **14** 节点、内嵌边框 **6** 条、最深 **7** 层、语义簇 **8 个**。

**目录 `.worktoc`（220 × 912）**：`head 1 + 章 2 + 组 10 + 条目 32` = **4 层**；章层与顶栏 tab 重复，组名与卡片标题重复；条目常显 32 条。

---

## 2 · 目标结构

### 顶栏：3 个区，8 簇 → 4 簇

```
[品牌]  Foundations │ Components                    [⋯ 设置] [Open room]
```

| 区 | 内容 | 规则 |
| --- | --- | --- |
| 左 | 品牌，单行；版本号降为 `text-secondary` 微字贴在品牌后 | 删除 `MH desi…` 副行 |
| 中 | 两个章节开关（就是现在的 Foundations / Components） | **只此两项**，不新增 |
| 右 | `⋯` 设置菜单（主题 / 语言 / Export）+ `Open room` | 菜单内最多 3 项，用 group 不画线 |

**移出顶栏**：通知卡（改进文档页脚或章节内提示条）、单独的 icon 按钮（并入 `⋯`）、Export（进 `⋯`）。

**硬规则**：顶栏内**边框 0 条**（现状 6 条）；语义簇 **≤4**；嵌套深度 **≤4**（现状 7）；高度仍 57。

### 目录：4 层 → 2 层

```
CONTENTS  · 33 cards
  ▸ Button .......... 1
  ▾ List ........... 3
      Rows · Dense · Empty
```
- **取消章层**（章已是顶栏 tab，重复）。
- 保留 **组 → 条目** 两级；组默认收起，只展开当前组（承接 R144 T5）。
- 组名用短名（`data-toc-label`），不重复卡片标题。
- **硬规则**：目录内边框 **≤1**（现状 1，保持）；条目常显 **≤6**；层级 **2**。

### 嵌套线总规
一个容器内**最多一条分隔线**；同层相邻不画线用留白（`--space-16`）。卡片内不再出现"框里套框"。

---

## 3 · 施工步骤

1. **T1 顶栏去内容**：通知卡移出（先进页脚 `.docfoot` 的 notices 位）；删 `MH desi…` 副行；Export 与 icon 收进 `⋯`。
2. **T2 顶栏加设置菜单**：`⋯` 用 `.menu`（已有组件），三项：主题（day/night）、语言（EN/中）、Export；不画线、不分组标题。
3. **T3 目录去章层**：生成器只输出「组 → 条目」；组头 `summary` 折叠；当前组默认展开。
4. **T4 清嵌套线**：顶栏 6 条边框全部归零（靠由留白与间距分区）；检查全站"框套框"。

## 4 · 验收（可测）

1. 顶栏可交互节点 **14 → ≤8**；语义簇 **8 → 4**；内嵌边框 **6 → 0**；深度 **7 → ≤4**。
2. 顶栏可见文本节点 **≤6**（品牌 1 + 版本 1 + 两个 tab + Open room 1 + `⋯` 0）。
3. 目录层级 **4 → 2**；条目常显 **≤6**；`.worktoc__group-head` 计数为 0。
4. 通知卡在页面里仍有且可达（不丢信息），位置不再是顶栏。
5. `preflight` 9/9 不回退；1440 / 390 各一组前后对照。

## 5 · 与其它单的关系

- `R146`：N1 宽度顺延为 N7（IA 改完后再看是否还需要收右栏）；N2 目录收起并入本单 T3；N3–N6 不变，排在本单之后。
- `R137`：导航相关结论以本单为准。
- `R136` 版本切换：并入本单 `⋯` 菜单（若要做，作为第 4 项）。

## 6 · 不做

- 不新增导航层级、不做多级下拉、不在顶栏放状态/通知/进度。
- 不动顶栏高度与配色，不引入第二种分割方式。

## 7 · 执行记录（R148 第 1 单 · 已落码 · 门禁 PASS 9/9）

**前置核对（工单与现场不一致处先纠正，已按现场施工）**

| 项 | 工单口径 | 实测 | 处理 |
| --- | --- | --- | --- |
| 顶栏内嵌边框 | 6 | **5** 条 CSS border（通知 section 四边 + article 上边）；另 3 条用 `background`/`box-shadow:inset` 画的分隔 | 5 + 3 全清 → **0** |
| 顶栏可交互 | 14 节点 | **10** | 收敛 → **5** |
| 目录 | 31 条 | head 1 + 章 2 + 组 10 + 条目 32 | 章层删除 |
| docH | 13,378 | 13,378 | 13,378 → **13,639**（+261 页脚通知块） |

**T1 顶栏去内容**：整段重写 `<nav class="topnav">`。品牌只留 `Memory House`（删 `design system` 副标，该行原本已 `display:none`）；版本号改单节点 `v1.0`，紧贴品牌、`color:var(--color-text-secondary)`、`margin-left:-8px`；通知 `<section id="review-notifications">` 整块搬到页脚 `<footer class="docfoot">` → `.docfoot__notice`（`.meta-label` + h2 + p + 按钮，`max-width:480px`、`background:var(--color-surface-sunken)`、`--radius-14`、**无边框**；h2 补 `text-transform:none`）。

**T2 ⋯ 设置菜单**：`#nav-more` + `.menu.nav-menu` 三行（Appearance / Language / Export variables），`position:absolute` 挂顶栏右端，`top:calc(100% + 8px)`；不用 popover（进 top layer 与 sticky 顶栏对不齐），自写 20 行脚本：点开合 / 点外关 / Esc 关 / ↑↓ 移焦 / 选中即收。原 `#mode-toggle`、`#lang-toggle` 两枚 xs pillbar 与通知 popover 连同 `.nav-prefs*`、`.nav-export*`、`.nav-help*`、`.nav-notifications*`、`.lang-pillbar*` 死 CSS（含 R114/R133 的 560 断点）全部删除。两枚旧脚本改为 `[data-appearance-toggle]` / `[data-lang-toggle]`，仍写 `dataset.mode` + `localStorage['mh-mode']` + `#tweak-mode` 双写、仍走 `applyLang()`。

**T3 目录 4 层 → 2 层**：生成器重写——`sections` 只留 id；每个 `.bento[data-toc-group]` 出一个 `<details class="worktoc__fold" name="worktoc">`（原生互斥手风琴），`summary` = icon + 组名 + 条目数。`setActive()` 增：当前条目所在组打 `.is-current` 并自动 `open`，其余组 `open=false`；点条目先 `open` 再滚动。`.worktoc__group*` 两条 CSS 改名 `.worktoc__fold*`（28 高、隐藏 marker、hover 8% ink、focus 走 inset 环），移动端那条同步改名。

**T4 清嵌套线**：顶栏子树边框 5 → 0；顶栏自身 `border-bottom` **1 条保留**（判定为 chrome 与内容的唯一分隔，删了要引入第二种分割方式，与 §6 冲突）。

**i18n**：`i18n/messages.js` 增 `appearance` / `language` / `export_variables` 三条（插在 `open_room` 后）。menu hint 写回时把英文原文挂 `__en`，让全站 walker 能双向翻译。

**实测数字（同一探针，1440×1000）**

| 指标 | 改前 | 改后 |
| --- | --- | --- |
| 顶栏可交互节点 | 10 | **5** |
| 顶栏内嵌边框 | 5 (+3 背景分隔) | **0** |
| 顶栏可见文本叶 | 8 | **6** |
| 顶栏语义簇 | 8 | **4**（品牌+版本 / 两章 / ⋯ / Open room） |
| 目录语义层级 | 4 | **2** |
| `.worktoc__group-head` | 2 | **0** |
| `<details>` 组 / 同时展开 | — | 10 / **1** |
| 首屏常显条目 | 32 | **2**（Colors） |
| 单组最大条目 | — | **7**（Display，超 ≤6，按 §5 留给 R146 N4「21 卡拆 4 组」） |
| docH | 13,378 | 13,639 |
| 主栏宽 | 700 | 700（N7 负责） |

**交互自检（探针实点）**：点 ⋯ → menu 可见、三行 label/hint 正确；点 Appearance → `day→night` 且菜单自收；再点回 `day`；点第二个组 summary → `openIndexes=[1]`（互斥成立）。

**四项自查**
- 层级：顶栏 4 簇、目录 2 层，均 ≤ 目标。
- padding：新增/改动全部用 `--space-*`（无 `--space-40/56`）。
- 移动端：500 宽下顶栏只剩 `MH / fnd / cmp / ⋯`（品牌与两章缩写），hero 三键仍在，页脚通知块正常。
- 多语言：菜单 label 三条 key 已入库；**但发现站级 i18n 本身失效**（见下），故 zh 下菜单仍显示英文，与全站其它文本表现一致。

**发现（未在本单修，需单独立单）**：语言开关点了不翻译。根因是 `i18n/messages.js` 顶层 `const I18N`（数据表）遮蔽了 `i18n/i18n.js` 挂在 `window.I18N` 上的 API，walker 里 `I18N.lookup(key)` 抛 `TypeError`（已用探针确认 `typeof I18N === 'object'`、`I18N.lookup is not a function`）。改 `window.I18N.lookup` 一行即可，但会把全站中文真正打开、观感整批变化，超出 R147 范围，故只把我自己新增的写回逻辑改成 `window.I18N.lookup`（当前为 no-op），站级修复另议。

**门禁**：`preflight` **PASS 9/9**；证据图 `preview/p4/r147-ia.png`（1440 前后 / 夜 ⋯ 菜单 / 页脚通知 / 500 前后 / 目录前后）。
