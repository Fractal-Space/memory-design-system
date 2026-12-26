# R115a · Storybook 容器与导航收口（色板提亮后遗症）

> 编号：R115a ｜ 状态：**已落码** ｜ 日期：2026-12-20 ｜ 分支：`design-tweaks`

> 编号唯一化：**R115a**（原始编号 R115 同日有 2 份；同组：R115b-hero-alignment.md）。索引见 `notes/INDEX.md`。

日期：2026-12-20 ｜ 文件：`storybook-ui.html` ｜ 状态：已施工，待验收

## 起因

R110 把昼底提亮（`surface-default #FFFFFF`、`surface-overlay #FCFCFD`），页面与卡片的色差从 3 L\* 掉到 1 L\*。Storybook 原来靠「不同灰底」区分三栏与卡片，于是出现三类显性问题：栏底压出一条时有时无的硬边、卡片变成没有边界的白块、粘性栏与导航之间漏一条内容。用户反馈「改颜色之后各个容器导航之间都有问题」。

## 六个具体问题与修法

| # | 现象（可验证） | 数值证据 | 修法 |
|---|---|---|---|
| 1 | 左 TOC / 右预览栏在页面上压出浅灰竖带，滚动时带子随栏高出现/消失 | 栏 `background:#FCFCFD`，页面 `#FFF`，Δ≈1 L\*；命中测试 (42–49, 200) = `#FCFCFD`、(42–49, 760) = `#FFFFFF` | 两栏 `background:transparent`，边界交给内容自身 |
| 2 | 卡片与页面同白、0 圆角，读成「没有容器」 | `.card{border-radius:0;box-shadow:none}`，与已 r12/r16 的按钮、行、弹层不成一套 | `.card{ border-radius:var(--radius-16); box-shadow:var(--shadow-card) }`（与 house 的 item-card 同一套「影代替框」） |
| 3 | 预览舞台是一块 0 圆角灰矩形，悬在面板里 | `.spec-frame{background:#F4F3F7; border-radius:0}` | `r12 + surface-sunken + inset 0 0 0 1px var(--line-2)` |
| 4 | 粘性偏移三套值，导航下漏一条 23px 缝 | 导航 57 / TOC·预览 80 / 色板检查器 88 / 评审条 64 | `.workbench{--sb-top:calc(56px + 8px)}`，四者统一；高度改 `100svh - var(--sb-top) - 24` |
| 5 | 锚点跳转后标题压在导航下 | `html{scroll-padding-top:0}` | `scroll-padding-top:calc(56px + 20px)`，跳转后标题落在 148px（导航底 57） |
| 6 | 色阶最亮三档（0 / 50 / 100）融进白卡，ramp 像从 200 开始 | `.palette-ramp-step i` 无边框，`#FFFFFF` 压在 `#FCFCFD` 上 | 每档 `inset 0 0 0 1px`（`border-subtle` 42%），13 档全部可辨 |
| 7 | TOC 当前项是整条 0 圆角灰带，横切到栏边 | `.worktoc__item.is-current{background:overlay;border-left:2px}` 无圆角 | 行 `border-radius:var(--radius-8)`，当前项底色改 `surface-sunken`，左侧 2px 主色条保留 |

## 代码位置

在 `storybook-ui.html` 第一个 `<style>` 末尾追加一段带 `R115` 注释的收口样式（约 40 行），不动原有规则 —— 便于逐条回滚。副本：`/tmp/storybook.before-r115.html`。

## 验收

| 项 | 结果 |
|---|---|
| 导航 / 栏顶对齐 | nav bottom 57，`.worktoc` 与 `.workpreview` top 均 64（56 + 8），缝 7px |
| 锚点 | 点 TOC「01 Color ramp」→ 落位标题 top 148，不再被 57px 导航遮住 |
| 昼态 | `/tmp/r115_btn.png`、`/tmp/r115_mid.png` |
| 夜态 | `/tmp/r115_night.png`：卡片靠 `shadow-card` 的 1px 线站住，栏底无灰带 |
| 色阶 | `/tmp/r115_ramp.png`：0 / 50 / 100 三档可见 |
| 门禁 | contrast 0/0（26 键）、house 0/0、check-ui 14（剩余全部为既有项：UI-04/05/09/11/14/15/17/20/23）、preflight 5 FAIL（既有） |

## 未做（下一单）

- 预览面板顶部横线止于卡边（1417 vs 1418）1px 溢出，待统一 `--line-1` 收边。
- 移动端 375 下三栏塌成单列时的卡片间距未复核。
- 章节标题与卡片之间的垂直节奏（48 / 32 / 24）未统一，属版式单。
