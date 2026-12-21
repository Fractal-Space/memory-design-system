# R183 · 窄屏三件：章节全称、贴底壳、章节标题间距

> 承接 R152 的 P2 两项 + R129 W3 的「章 tab 读不懂」。本单只动 `storybook-ui.html`，CSS 为主。

## 1 章节图标的间距（R152 P2-1）

- 改前 `.chapter-title-row{gap:12px}`：390 实测 icon `20→52`、`h2` 起于 `64`，间隔 **12**。Doto 字形左侧留白小，12 时图标看着粘在首字母上。
- 改成 `gap:var(--space-16)`：间隔 **16**，`h2` 起于 `68`，`h2` 高仍 **48**（未换行），1440 下 `h2` 268 宽不变、`docH` 12,543 不变。

## 2 窄屏章节名从「Fnd / Cmp」改回全称

- 局部实测（390，iframe 真实视口）：`.topnav__chapters` 容器 **238** 宽；缩写 tab 各 54（合计 108，空着 130）；两个全称只需 **215**（111 + 104）。
- 也就是说缩写在还有 23px 余量时就开始缩，不是空间不够，是断点设在 **760** 太早 —— 屏幕上显示成 `fnd` / `cmp`，读起来像拼错。
- 改法：把 `nav-full:none / nav-short:inline` 从 760 与 560 两段移出，新建 `@media (max-width:359px)` 才缩写。
- 实测四档（全称宽度 / 容器宽 / 页面横溢）：

| 视口 | 章节名 | tab 宽 | 容器 | 页宽溢出 |
| --- | --- | --- | --- | --- |
| 390 | foundations / components | 111 + 104 | 238 | 0 |
| 375 | 同上 | 111 + 104 | 275 | 0 |
| 360 | 同上 | 111 + 104 | 260 | 0 |
| 320 | fnd / cmp | 54 + 54 | 220 | **+24**（既有问题，见 §4） |

## 3 ≤560 两颗浮动键改成贴底一条壳

- 实测（390）：`#worktoc-toggle` **109×48** @ `(16, 836)`、`#workpreview-toggle` **101×48** @ `(273, 836)` —— 两颗圆角药丸永久压在正文段落中段上（截图 `preview/p4/r183-390-chapters.png` 里「…ads.」「…s only. No value ou…」被盖住）。
- 改成贴底一条：`left/right:0; bottom:0; height:56`，上下各占一半（`--lead` 右边界 50%、`--trail` 左边界 50%），`border-top:1px line-1`，`box-shadow:none`、`border-radius:0`，面取 `--panel-surface`（与页底同面，符合 §3.7「壳：单边 1px、无影无圆角」）。
- 保留功能与 z 序：`z-index` 仍是 popover 档（40），抽屉与遮罩在其上（50）/ 下；`--trail` 的 `.is-aside` 隐藏规则在窄屏取消（贴底壳不会被 hero 的 CTA 压到）。
- 实测（390）：两颗各 **195×56** @ y=844，正文段落不再被药丸切断（截图 `preview/p4/r183-390-dock.png`）。

## 4 顺带量到、本单不修

- **320 下页面横溢 24px**（`scrollWidth 344`）：来自标本的固定宽 —— `.field-stack/.field/.choice` 280 宽（起点 48 → 右 328）与 `FIGURE.on-wall` 312 宽（起点 32 → 右 344）。要修得动 `.card` 内距与标本最小宽，属另一单。
  - **2026-12-21 复核（CDP Emulation，视口 320 真实）**：`scrollWidth 320 == innerWidth 320`，横溢已消失（后续单修掉）。本条可结。
- 390 下 `.pillbar__item` 有 5 个右边界 >390（408/482/458/404/475），全部在组件标本自己的横滚轨道里，页面 `scrollWidth == 390`，不是页面溢出。

## 5 落码与门禁

- 落点：`storybook-ui.html` 三处（`.chapter-title-row` gap、两个断点的缩写规则、新增 ≤560 贴底壳块）。
- 门禁：preflight 11/11 PASS（`storybook-ui.html@cdfe800d`）、workbench 4/4、dom-balance 0、surface-radius 0/0。
- 证据：`preview/p4/r183-390-chapters.png`（改前，药丸压正文 + `fnd/cmp`）、`preview/p4/r183-390-dock.png`（改后，全称 + 贴底壳）。
