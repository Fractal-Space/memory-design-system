# R174 · 列表的样式与用线口径收紧

> 编号：R174。执行者本线，只改 `storybook-ui.html`（`#list` 示例的生成串与 `#list-states` 演示容器）+ `sync`。
> **未动** `design-system/components.css` —— 见 §5 的边界说明。

## 1. 依据（原文）

- `material-spec.md` §2.1「线是稀缺资源：它只回答『这两个面不是同一个东西』，不用来描边。」
- §2.1b 规矩 1「边界信号只留一种：同一条边上，线 / 影 / 面差 / 留白 四选一。」
- `tokens.css` 对 `--line-3` 的注释：「标准框：卡、列表、输入」——列表容器本来就该是 `line-3`，不动。

## 2. 改前的问题

一个 boxed list 里同时有三个「这是另一组」的信号：

1. 容器 1px `--line-3` 一圈（正确，保留）；
2. 组与组之间一条 `.rule`（1px 线，左右内缩 icon-pad）；
3. 组标题本身（32 高、`ROOM` / `ACTIONS`、micro 大写）。

②和③说的是同一句话，且②还多占 17px 竖向预算（1px 线 + 上下各 8 的 margin）。另外演示容器两处离群值：`.list-demo` 的 `margin-top:18`、`gap:8`（与四阶 24/32/16/8 不同档）。

## 3. 落码

| 位置 | 改前 | 改后 |
| --- | --- | --- |
| 组间分隔 | `<div class="rule"></div>` ×2（两个示例各 1 条） | **删除**，靠组标题 + 8px 组距 |
| 组距 | 由 `.rule` 自带 8+8+1 | `#list-states .list__row + .list__group{margin-top:8}` |
| `.list-demo` 上距 | `18px` | `var(--space-16)` |
| `.list-demo` 列距 | `var(--space-8)` | `var(--space-16)`（块间档） |
| 容器线 | 1px `--line-3`（选中 `--line-4`） | 不变 |

口径一句话：**一个 boxed list 只有 1 圈线；组内不画线，组间不画线，分组靠组标题 + 8px 组距。**

## 4. 实测（1440×900，点目录选 `List` 后读右栏舞台）

| 指标 | 改前 | 改后 |
| --- | --- | --- |
| 每个 boxed list 内的 `.rule` 条数 | 1 | **0** |
| 单个 list 高度（宽 280） | 275 | **266**（−9 = 1px 线 + 16 组距 − 8 新组距，分毫不差） |
| 组标题高 / 组距 | 32 / — | **32 / 8** |
| 行高 | 48 | **48**（`--size-target`） |
| 容器线 | 1px `line-3`（选中 `line-4`） | 同 |
| 预览横向溢出 | 0 | **0**（375/375） |
| 演示容器列距 | 8 | **16** |

`docH` 与预览舞台高度都未变（舞台 621，页 12,259 —— 节点是搬进右栏渲染的）。

## 5. 边界（为什么行间分隔线没做）

行与行之间要不要 1px `--line-1` 内缩分隔，属于 **components.css 的组件 API**（例如 `data-rule="inset"`），而这个文件在本条线上是禁区（并行线昨日 00:52 刚改完，117 行改动）。所以本轮只在**示例的线经济**上收口，不新增库能力。若要做，收口顺序应为：

1. `components.css` 加 `.list[data-rule="inset"] > .list__row + .list__row::before{...}`（1px `line-1`，`left: calc(icon-pad + mark + 8)`，最后一行不画）；
2. `house-app.html` 三处 `.list--boxed` 逐个加 `data-rule`；
3. 本文件示例跟上，`check-ui` 加一条「分隔线只出现在 `[data-rule]` 上」。

## 6. 门禁

`preflight` **PASS 0 项未过（10/10）**（`storybook-ui.html@0be7946d`）、`check-workbench` **0 error / 4 条**、`check-dom-balance` 0、`check-surface-radius` 0/0。

## 7. 证据

`preview/p4/r174-list-after.png`（424 栏、`data-mode="day"`、2×）—— 容器 1 圈线、两组靠组标题分隔、组距 8。
