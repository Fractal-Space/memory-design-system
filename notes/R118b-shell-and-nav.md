# R118b · 外壳整体收口 + 顶栏优化 · 工单

> 编号：R118b ｜ 状态：**已落码**（§二 6 项 + §三 6 项；余 D1 品牌宽度 / D2 375 顶栏待拍板） ｜ 日期：2026-12-20 ｜ 分支：`design-tweaks`

> 编号唯一化：**R118b**（原始编号 R118 同日有 2 份；同组：R118a-hero-day-recolor.md）。索引见 `notes/INDEX.md`。

日期：2026-12-20 ｜ 状态：**§二 6 项已落码、§三 5 项已落码 / 1 项（375）只复核未改** ｜ 文件：`storybook-ui.html`（末尾 `/* R118 外壳整体收口 */` 补丁块）

## 一、这轮已改（可回滚，不带副作用）

| # | 问题（实测） | 改法 | 验收值 |
| --- | --- | --- | --- |
| 1 | hero 全出血压在纯白页上，底部米色带与白页硬接，读成「一块没边的海报」 | hero 收成媒体卡：`margin 24`、`r20`、1px `line-2`、`shadow-card`（与 §4.4「围合容器 = 1px + 影」同一套） | hero 24/81/1392/560 |
| 2 | 顶栏右侧五件控件五种形：prefs 28 高胶囊、Export 32、通知 32、Open room 32 | 控件统一 32 高、间距 8；prefs 改 32（padding 3 + 格 26）；Export/通知/Open room 同步 32 | 四件同高 32 |
| 3 | 章节 tab 带 `action 7%` 面 + 2px 底线，56 高的面贴到导航上边，读成折叠卡 | 去掉面，只留文字 + 2px 下划线；tab 间距 8、内边 12；hover 6% 面 | 面 = 0 |
| 4 | 章节 tab 与目录挤在一起（`11` 直接贴下一格图标） | `.topnav__chapters{gap:8}` | 间隔 8 |
| 5 | 三栏首行不在一条线：章标题 / CONTENTS / PREVIEW 各自 padding | `.workbench{align-items:start}`、`.chapter-head{padding-top:8}` | 三者 top 均 665 |
| 6 | 品牌 mark 32 在 56 高导航里压边 | mark 28 | 28 |

截图：`/tmp/r118_b.png`（昼）、`/tmp/r118_night.png`（夜）、`/tmp/r118_mid.png`（中段）。

## 二、顶栏设计优化（待施工，按顺序）

现状一整行有 **4 个数字 + 6 种容器**：`foundations 11`、`components 20`、`v1.0 · 2026-11-29`、`EN/中`、`Export ⓘ`、`flag`、`Open room`。数字和容器都在抢注意力，这是「乱」的主要来源。

1. **删 tab 计数**：`11 / 20` 与章节头的 `11 entries` 重复；删掉后顶栏只剩 1 个数字（版本日期）。DOM 保留 `<em>`，CSS `display:none` 即可回滚。
2. **品牌单行**：现在 `MEMORY HOUSE` + `design system` 两行 32 高块，在 56 高里偏上。建议 mark 24 + 单行 `Memory House / design system`（14 + 12 竖直居中）；单行后左段宽度 210 → 168，给章节多出 42。
3. **章节 tab 的当前态收敛到一条**：下划线宽度贴文字（现在贴 tab 边，视觉长度 155 而文字只有 96）。做法：`nav-ink` 宽度取 `.nav-toggle` 内文字盒，而不是 tab 盒。
4. **Export 的尾随 ⓘ（R111 悬案 A/B 仍未拍板）**：B 方案（去掉 ⓘ，宽 116→96）+ 悬停仍出 `nav-help`。本单建议直接落 B。
5. **flag 图标在 16px 下读成字母 F**（截图可见）：三点方案 —— ① 保持 flag 但给 18px；② 换 `info-box-sharp`（与 Export 提示重复）；③ 加 6px 未读点（右下 45°）。建议 ①+③。
6. **版本号降级**：`v1.0 · 2026-11-29` 是元信息，建议降到 `text-disabled` 并只在 ≥1280 显示（现在 1180）。

## 三、其余外壳问题（待施工）

7. **预览面板横向溢出**：`display / 60` 的 `CABINET` 右缘到 1520，超出 1440 视口 80px（`/tmp/r118_mid.png`）。修法二选一：给 `.workpreview__body{overflow-x:clip}` + 60px 档按面板宽缩到 `clamp(40px,5vw,60px)`；或让 60 档单独换行。
8. **TOC 分组标签换行**：`MOTION & DEPTH` 两行、`SPACE & FORM` 一行，节奏不齐。建议短名（`MOTION` / `SPACE`）+ 计数右对齐，或 `white-space:nowrap` 并允许 200 栏内缩字距。
9. **z-index 字面量**：页面 27 处、`30 / 40 / 45 / 50 / 80` 五档散写。建议 token 化：`--z-nav:30`、`--z-popover:40`、`--z-toast:50`、`--z-drawer:80`。
10. **裸延迟**：`app-drawer__body` 的 `both 60ms`（storybook/index 各 1 处）无 token。建议 `--motion-delay-1: 60ms`。
11. **375 未复核**：hero `margin 16 / r16`、min-height 440 已给，但章节 tab 在 375 只剩 `Cmp`、控件组顺序未测。
12. **章节头节奏**：`chapter-subhead` 上边 40 / 内 16 / 与卡 24，三段不统一；建议 32 / 16 / 24。

## 四、验收与回滚

- 回滚：`/tmp/storybook.before-r118.html`（改前整文件）。
- 门禁：contrast 0/0（26 键）、house 0/0、conformance 0/0、check-ui 16（与改前同一批）。
- 截图：只后台无头 CDP，1440×900@1.5、390×844@3；夜态 `document.documentElement.dataset.mode='night'`。


## 五、执行回执（§二 + §三）

### §二 顶栏 6 项

| # | 做法 | 实测验收 |
| --- | --- | --- |
| 1 | `.topnav .nav-toggle em{display:none}`，DOM 保留 | 顶栏数字 4 → 1（只剩版本日期） |
| 2 | `.brand__type` grid→inline-flex（baseline + gap 8），mark 32→24 | 一行、mark 24；**但左段 157 → 268**（见下「没拿到的」） |
| 3 | `moveNavInk` 量 `.nav-toggle` 内文字盒（`.nav-word` 优先） | 线宽 155 → **92.4**，与文字盒 92.4 等宽；左端 341.9 ＝ 文字左端 |
| 4 | 删 Export 尾随 `ⓘ`（B 方案），`nav-help` 悬停不动 | 宽 116 → **96** |
| 5 | flag ①+③：图标 24 + 6px 未读点（子元素，右下 6/6） | 不再读成字母 F；点不占 `.btn::after` 命中区 |
| 6 | `--color-text-disabled` + `@media(max-width:1279px){display:none}` | 1280 显示、1180 退场 |

三处实现坑（都已修）：
- 未读点不能挂 `.nav-notifications::after`——`.btn::after` 是 32px 命中区，被判成「点」后命中区缩到 6px。
- `.glyph` 是 flex item，`width:18` 会被压成 8（`flex:none` 才生效）；svg 又被 `width:100%` 拉成 8×24，「F」其实是压扁的画。
- `const host=navInk.parentElement.getBoundingClientRect()` 后取 `host.scrollLeft` → NaN → `translateX(NaNpx)` 整条声明被丢弃，线永远停在章节左端 0。

### §三

| # | 结论 |
| --- | --- |
| 7 | **不复现**：1440 下 `clientWidth 424 = scrollWidth 424`，最右元素 1392 < 面板右缘 1416。未加 `overflow-x:clip`（无溢出可截） |
| 8 | 已改：`data-toc-label` 短名（Motion / Feedback），章节头仍用全名；subgroup 加 `white-space:nowrap`、`em` `flex:none`。9 个分组头全部 1 行 16px，`scrollWidth == clientWidth == 168` |
| 9 | 已改：`tokens.css` 新增 `--z-nav:30 / --z-popover:40 / --z-scrim:45 / --z-sheet:50 / --z-drawer:80`；页面 6 处字面量全替换 |
| 10 | 已改：新增 `--motion-delay-1:60ms`，`.app-drawer__body` 的 `both 60ms` 换 token |
| 11 | 只复核：375 顶栏只剩 1 个章节图标（`overflow-x:auto` 里），Components 需横滑才够到；见下 |
| 12 | 已改：`.chapter-subhead` 上 40 → **32**（内 16 / 与卡 24 不变），节奏 32/16/24 |

### 没拿到的（要拍板）

- **§2-2 品牌单行反而变宽**：旧两行 `brand__type` 111、整块 157；新单行 222、整块 **268**（+111），工单预估的「210→168」没成立——名字 14px DOTO 大写 + 22% 字距本身 128，`design system` 12px 又占 86。1440 仍有 271 余量、960/1024 也放得下，所以没回退；若要拿回宽度，只有两条：① 顶栏去掉 `design system`（整块回到 ~160）② 名字降到 12。**建议 ①**。
- **§3-11 375 顶栏**：`.topnav__chapters{overflow-x:auto}` 让章节变成横向滚动，375 下只露出 Foundations 的图标，Components 完全不可见（不是被截，是要滑）。可选：① 375 把外观/语言胶囊收成一枚图标键 + popover，给章节腾 ~110px ② ≤480 章节换第二行。**建议 ①**，但要改 DOM 层级，单独立单。
- 375 无法用 `--window-size` 复现（headless 最小 500，`clientWidth` 恒 500）；本轮用 375×812 的 iframe 包裹截图，别再用窗口尺寸骗自己。

### 门禁

`check-ui 0/0 · contrast 0/0（26 键）· house 0/0 · conformance 0/0 · doc 0/0` → **preflight PASS 6/6**（本轮之前 ui 项是 FAIL）。

图：`preview/p2/r118b-topnav-before-after.png`（上=改前 / 下=改后）、`-1440`、`-night-1440`、`-1024`、`-960`、`-375`。
