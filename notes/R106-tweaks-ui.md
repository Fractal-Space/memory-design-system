
## 8. 按 v6 设计语言 / 材质 v8 复核本页（2026-12-21）

读 `docs/playbook/design-language.md`（v6）、`design-system-standards.md`、`engineering-architecture.md` 后，对 `tweaks.html` 逐条复核，改 7 处（只动本页，不碰 tokens / components / house-app）：

| # | 位置 | 改前 | 改后 | 依据 |
| --- | --- | --- | --- | --- |
| 1 | `.tweaks-rail__group` border-top | `line-2` | `line-1` | R184 用线收敛：缝只走 line-1，line-2 是「框」的档 |
| 2 | `.tweak-view--device` 画布底 | `--color-chrome-surround`（设备外壳角色） | `--color-surface-default`（S0 页底） | 层级只由 S0/S1/S2 表达；chrome-surround 不是页面底 |
| 3 | `.tweaks-device` | 无边界 | `box-shadow: var(--shadow-float)` | 设备是真正浮起的容器级件；blur 24 ≤ 短边 416×25% |
| 4 | `.theme-card` | 与画布同色、无圆角、无边界 | S1 `surface-overlay` + `--radius-16` + `--shadow-card`（昼 none / 夜 45% 环） | 卡不挂影、边界交给面差；夜态环是 token 自带口径 |
| 5 | `reset()` / `paintReset()` | 复位回 `night`；只更新第一个 Reset 钮 | 复位回 R102 W0 默认 `day`；两个 Reset 钮同步 disabled | 与根节点 `data-mode="day"` 对齐 |
| 6 | `fitDevice()` | 抄写 416 / 868 / 32 三个数值 | 读 `--tweaks-device-w/h` 与 `--space-16` | 唯一来源：尺寸不复制第二份 |
| 7 | 竖栏 | 只有点击 | 补 ↑↓←→ / Home / End 漫游（role=tablist） | 键盘可达；page-only 已注释 |

复核后仍保留的两处「已知口径」：`.theme-chip` 选中是 1px 边 + 内嵌白环（色卡选中标记，非容器边界的第二道环）；`--tweaks-off-opacity` 是页面独占值（DS 无 disabled 透明度 token，已注释）。

## 9. 预览区改为两层（2026-12-21）

改前每个近版视图四层：`section.tweak-view > .view-bar` + `.tweak-canvas`（grid 居中 + padding）+ `.tweaks-device`（416×868 × `--fit`，overflow 裁切）+ `iframe`（416×868，`transform-origin: top left`）。两套尺寸要对齐：外层盒按 `--fit` 缩，内层 iframe 按 `--fit` 再缩一次，改一处就得同时改两处。

改后两层：`section.tweak-view--device`（自己就是画布，`display:grid; grid-template-rows: var(--size-target) 1fr`）> `.view-bar` + `iframe`（`grid-row:2; align-self:center`，`transform:scale(var(--fit))`，origin 默认中心）。

- 缩放只写一处：`iframe.style.--fit`；`fitDevice()` 直接量 `view.clientWidth` 与 `view.clientHeight - bar.offsetHeight`，仍只扣 `--space-16 × 2`。
- 影落在 iframe 上（`--shadow-float`），随缩放一起缩，不再需要盒子承载。
- 删除 `.tweak-canvas` / `.tweaks-device` 两条规则与三层 DOM；`.tweak-view iframe` 的旧默认规则收窄为 `.tweak-view:not(.tweak-view--device) iframe`，只服务历史视图。

核验：1280×900 与改前逐像素对比，墙体宽度 355 → 354（小数位取整差 1px），设备仍在 64–884、94%；`#industrial` 直达仍算 84%（813 视口）；check-ui / elevation / dom-balance 0；preflight 11/11。

## 10. 预览只放屏幕（替换 §9 的 grid 版，2026-12-21）

用户口径：**「只要展示手机屏幕内容，加圆角，不要嵌套」**。§9 虽然只剩两层 DOM，但 iframe 还是 416×868，把 APP 自带的 8px surround + 亮圈 + 暗边一起带了进来——看起来仍像「框里套手机」。

改法：

1. **iframe 改成屏幕本身**：`--tweaks-screen-w/h: 376px / 812px`（= `--size-stage-width/height`）。APP 的 `.stage` 正好 376×812，外圈那几层 shadow 全落在框外，被 iframe 自己裁掉 → 视觉上只有屏幕。
2. **圆角由本页给**：`border-radius: var(--tweaks-screen-radius)` = `--radius-20`（圆角档最大档；再大就要新开 token，不在页面造值）。iframe 内容随圆角裁切，角上直接露出画布底色。
3. **居中改法**：屏幕按 1:1 尺寸布局（812 高），视口不够时靠 `transform: translate(-50%,-50%) scale(--fit)` 缩，`left:50% / top: calc(50% + var(--size-target)/2)` 定位在「顶栏以下」的中心。**grid 的 `align-self:center` 不能用**——元素比单元格高时 Chrome 按 start 对齐（实测 800 高视口下屏顶被推出 24px、底部被裁 12px），绝对定位 + translate 才是对称溢出。
4. 影仍是 iframe 自带 `--shadow-float`，随缩放缩。

核验：1280×900 / 500 宽 = 100%，1280×800 = 89%，四种状态（House / 简单版UI / House-Dot / 夜间）都是整屏完整、四角圆、无外壳、无裁切；check-ui / elevation / dom-balance 0 error。

## 11. 按 design-system-standards 复核（对账，2026-12-21）

按 skill 的「审查既有实现」四步反查 `tweaks.html`，机械扫描 + 人工读判定树：

| 项 | 结果 | 证据 |
| --- | --- | --- |
| 裸 hex / `rgb()` / `rgba()`（CSS） | 0 | `<style>` 内 0 处 |
| `!important` | 0 | — |
| 裸 `ms` / 曲线 | 0 | 动效全走 `--motion-*` |
| 裸 px（声明处） | 0；仅 `:root` 7 个页面级局部变量 | 168 / 248 / 376 / 812 / 520 / 56（窄屏覆盖）/ `.45`，已在 L19 注明缺口 |
| 圆角 | 全引 `--radius-*`，屏用 `--radius-20` | check-surface-radius 0 error |
| 写死坐标 | 1 处，**固定画布例外** | `.tweak-view--device iframe` 的 `left:50% / top:calc(50% + --size-target/2)`：舞台恒 376×812，只做居中，不含魔法偏移、不定宽（standards §5 末条「固定画布与普通页面布局分开」），已在该规则上方写 page-only 例外注释 |
| 页面里的美术值 | 143 个 hex（`PALETTE_ANCHOR` / `PALETTE_FULL`） | 全项目仅此页一份（house-app 无同名表，走 `roomful:tweaks` 传参），不构成第二份来源；若哪天 House 要独立读同表，再提共享层 `palette-grid.js`（R191 前置件之一） |
| 页面脚本造组件 DOM | 1 处，**保留** | L370 `paletteBox.innerHTML` 生成 `.list__row` + `.pal-swatch`：四套预设色块数不同（4 / 6），静态化要留空槽位，反而造补丁值；只组合既有类、无第二份样式 |
| 文案 | 单页中文硬写，无第二份译文 | 本页不进产品，i18n 双轨问题在 APP 侧，不在此页 |
| 门禁 | check-ui / elevation / dom-balance / surface-radius / contrast 全 0 error | 本轮复跑一次 |

结论：无新增红线；两处「例外」都有单一来源与理由，已在代码注释与本表留痕，不再改动 DOM/视觉。

## 12. 竖栏图标收到 Storybook 目录导航的尺度（2026-12-21）

问题（用户原话：「目录导航的 icon 什么的这么大呀？都复用那个 Storybook 网页的就好了」）：

- 竖栏行用的是 DS List `.list__row`，它的图标吃 `--size-mark`（= `--size-icon` = **24px**，是 APP 列表档），配 `--size-target` 48 的行高、`--type-ui` 行字；
- 放到 168 宽的站点侧栏里，24px 像素图标 + 48 行读起来「一坨黑」，和 Storybook 顶栏 `.topnav .nav-icon`（14px）/ 左目录 `.worktoc__group-head .toc-ico`（16px）完全不是一个尺度。

改法（只动本页，1 行）：

```
.tweaks-rail .list__row .glyph{flex:0 0 var(--size-icon-sm);width:var(--size-icon-sm);height:var(--size-icon-sm)}
```

- 取 **16px**（`--size-icon-sm`）而不是照抄 Storybook 顶栏的 14px 裸值：DS 没有 14 档，页面不造裸 px；16 与 Storybook 目录组头 `.toc-ico` 同档。
- 不改 `.list__row` 的共享 face（图标尺寸、行高、字档都还是组件层的），只在本页侧栏收一层；窄屏 56 栏（`.list__row{justify-content:center;padding:0}`）自动跟着居中。
- 行高保持 `--size-target` 48、行字保持 `--type-ui`：用户只点了图标，字号未动，等验收再决定要不要连字档一起收到 `--type-micro`（Storybook 目录条是 12px）。

核验：1280×900 / 1280×800 / 500 宽三档截图，图标 16、竖直居中、选中块仍是 48 行；check-ui / elevation / dom-balance / surface-radius / contrast 全 0 error，preflight 见下。

## 13. 组件用法复查：badge 与「借组件类当样式」（2026-12-21）

用户口径：「badge 用的也不对吧？有哪些没有用正确组件的，自己改掉」。按 `components.css` 逐个对形，改掉 5 处：

| # | 位置 | 原写法（错在哪） | 改成 |
| --- | --- | --- | --- |
| 1 | 竖栏「简单版UI」行 | `<span class="badge" data-status="success" aria-label="已通过 review">✓</span>`——把 badge 当图标位塞 ✓ 字符；DS badge 是「文字 + 可选 `.badge__dot`」的状态标签，且这一行上方组头已写「已通过评审」，同一个状态说两遍 | 删掉该 badge（组头已承载状态），行回到 图标 + 文字 |
| 2 | 视图顶栏「已通过评审」badge | 有 `data-status="success"` 却没有状态点 | 补 `<span class="badge__dot" aria-hidden="true"></span>`（= storybook badge 标本 §status 同款） |
| 3 | 视图顶栏「探索中」badge | 状态语却没有状态档、没有点 | `data-status="info"` + `.badge__dot` |
| 4 | 竖栏组头右注「继续探索 / 只读」、面板头「House」 | 借 `.list__value`（`.list__row` 的行内部件）当页头右注 | 本页小件 `.tweaks-rail__note` / `.tweaks-panel__target`，只引 token（micro / secondary / disabled） |
| 5 | 品牌行 `tweaks` | 借 `.list__group`（列表组头）当品牌行 | `.tweaks-rail__brand` 自带样式（同批 token，视觉不变） |

附带一处层级问题：Theme 卡里 `<h4>Mode/Accent</h4>` 在只有 h2 的页面里是跳级 → 改 `<h3>`（CSS 选择器同步）。

保留口径：
- 顶栏「当前版本」「调参」两枚保持中性 `.badge`（是标签不是状态，不加点、不加档）。
- 面板里的 `mode` / `palette` 仍用 `.list__group`：它就是 DS 的组头，用在该面板的列表上是对的。
- `.notice` 没有拿来套这些脚注：它是带左侧 4px 强调条 + 92% 底板的告示板，一句 mono 注脚套上去是过度分级。

核验：1280×900 与 `#industrial` 两版截图看 badge 有点/无点、图标行无 ✓ 块；check-conformance / ui / elevation / dom-balance / surface-radius / contrast 0 error，preflight 见下。

## 14. 第 1–3 批收口：一套标签体例 / 状态单点 / 面差取代线（2026-12-21）

用户判词：「现在还是有点混乱」。按提案 P1–P3 施工（P4 信息架构未动，等单独拍板）。

### P3 主次：三块 chrome 只跟画布留一种边界（面差），拆掉 1px 线

| 位置 | 改前 | 改后 |
| --- | --- | --- |
| 左栏 | `border-right: 1px line-1` | 删线，靠 `surface-overlay(白)` vs `surface-default(#F9F8FB)` 的面差 |
| 顶栏 | `border-bottom: 1px line-1` | 同上，删线 |
| 右栏 | `border-left: 1px line-1` | 同上，删线 |

理由：原来「面差 + 线」同一个交界说了两遍，是 DS 材质四选一（线 / 影 / 面差 / 留白）里最典型的双信号；中间画布本就比 chrome 暗一档，线是多余的。屏仍是全页唯一带影的物体（`--shadow-float`）。

### P1 一套标签体例 + 一套语言

- 面板标题 `tweaks`：`--type-heading / 700 / text-primary` → **`--type-micro / 400 / .04em / lowercase / text-secondary`**，与左栏品牌行、组头完全同档；原来它是全页唯一的大字，把内容压下去了。
- 面板组头 `mode / palette` → **`模式 / 配色`**；分段控件 `night / day` → **`夜间 / 白天`**（Theme 卡内同）；`Reset` → **`复位`**。全页 chrome 统一中文，只留产品名 `tweaks` 与色板名（Memphis / Scandinavian / Bauhaus / 原版）为拉丁。

### P2 状态单点 + Reset 不装主操作

- 左栏组头只当分类，不再复述状态：`当前版本→当前`、`已通过评审→评审版`、`探索版本→探索版`、`历史版本→历史版`；状态只在顶栏 badge（当前版本 / 已通过评审 / 探索中 / 调参）。
- 「探索版」组头原带的右注「继续探索」删掉（与顶栏「探索中」重复）；「历史版」的「只读」保留（那是可用性约束，不是状态）。
- `复位`：删 `.tweaks-panel__foot .btn{flex:1}`，改 `justify-content:flex-end` —— 原来是通栏 44 高的块，读成面板主 CTA，实际是危险复位。

核验：1280×900 截图 `preview/tweaks/s8-1280x900.png`；check-ui / conformance / elevation 0 error，preflight 见下。

## 15. 「没有用 components 的都换成组件」（2026-12-21）

一轮对形，改 3 处真正「该用组件却在页里自搭」的地方：

| # | 位置 | 原写法 | 改成 |
| --- | --- | --- | --- |
| 1 | 面板「配色」4 条预设 | 脚本 `paletteBox.innerHTML = chips.map(...)` 拼 `.list__row` 整行（行结构、色块、文案都在字符串里）——页面在造组件 DOM（SS-1 build 条，与 R192 给 house 清掉的是同一类） | 4 行**直接写进标记**（预设本来就是固定的），脚本只做 `paintPalette()`：把色值刷进已有 `<i>` + 同步 `aria-selected`。`ANCHOR_BASE` 单独提出来作为原版四色的唯一数据处 |
| 2 | 2×2 配色预览块 | 类名借 `.pal-swatch` —— 而 `.pal-swatch` 是 `palette-grid.js`(L3) 造色块用的类（house-app 侧 `i + b + span` 三段结构），本页是 4 个 `<i>` 的另一套东西：同名不同物 | 改名 **`.pal-mini`**（本页独占），不再搭共享类名 |
| 3 | 面板 hint、Theme 卡脚注 | 各自写 `font-family: var(--font-mono); font-size: var(--type-micro)` 等一整套 | 挂 DS 的 **`.note`**（mono 12 / letter-spacing .02em / 行高 16），页面只留颜色与 margin |

保留（查过没有对应组件，硬套会更差，逐条记理由）：

- **视图顶栏**：DS `.nav` 是 56 高、`.nav__title` 20px 大写 700 + `--space-page` 边距，套到每个视图的 48 条上会把「House」喊成页面标题、压过画布；`--size-nav`/字号/内边距全是组件 face，页面不许改 → 保留本页 `.view-bar`。
- **Theme 卡**：DS `.plate` 是定宽 `--size-card`(280) 的样张围合框，本卡是 `min(520px,100%)` 的自适应板 → 保留。
- **Accent 色卡**：DS `.choice` 是「checkbox + 24 勾选块」的选择项，不是色卡；没有对应的色块选择件 → 保留 `.theme-swatch`。
- **组头「只读」**：可塞 `.badge`，但 32 高的组头里挂 24 高的角标只是加噪，12px 灰字已经是最静的表达 → 保持文字。

核验：1280×900 与 `#industrial` 两版截图（4 条预设色块按 `an[0],an[1],an[2],an[4]` 取色，与原 innerHTML 版取色一致），check-ui / conformance 0 error，preflight 见下。

### 侧记：门禁报 `[UI-07]/[HU-06] 探针无返回` 的真因

不是页面报错，是**磁盘写满**：`/System/Volumes/Data` 只剩 0.8G，Chrome 起不了临时 profile，`check-ui` 直接报「探针启动失败 / Command failed」。清了两类由自动跑页面留下的临时 profile（`$TMPDIR/ui-*` 887 个、`$TMPDIR/tmp*` 里带 `BrowserMetrics-spare.pma` 的 26 个），腾回 2.5G 后同一份文件复跑即 0 error。以后再见到这个报错，先 `df -h` 再怀疑代码。

## 16. 竖栏给「已通过评审」的行补状态 badge（2026-12-21）

用户要求：已通过评审的那一版，在目录导航里也标一个 badge。

- 行内补 DS 状态 badge：`<span class="badge" data-status="success" role="img" aria-label="已通过评审"><span class="badge__dot" aria-hidden="true"></span>已通过</span>`，文案取「已通过」而不是全称，是因为 168 宽时它会挤压版名（实测「简单版UI」被省略成「简单…」）。
- 竖栏宽度 **168 → 184**：`12 边距 + 16 图标 + 8 间距 + 62 版名 + 8 + 62 badge + 12 边距`，刚好不省略、badge 不出栏。`<560` 的图标窄栏里 badge 随标签一起 `display:none`（56 宽放不下，实测会溢出栏外）。
- 为什么不是「✓ 字符」也不是「只留一个点」：前者是把 badge 当图标位（上一轮刚按 DS 改掉），后者在 184 宽里完全放得下文字，没必要再省；`role="img" + aria-label` 保证读屏能读到完整状态，视觉只读「已通过」。
- 组头仍是「评审版」，和行内 badge 不重复——组头是分类，badge 是这一行的验收状态。

核验：`s10-1280x900.png`（1280 下 184 栏、badge 完整、屏仍 100%）、500 宽（窄栏、badge 隐藏、屏完整）。

## 17. 当前状态快照（12-21 23:51 收工）

- **文件**：`tweaks.html` 单文件（`<style>` 约 1–113 行、标记 116–280、脚本 285–530）。当天末次写入 23:50。
- **结构**：左栏 184（品牌行 + 4 组：当前/评审版/探索版/历史版；8 行 `.list__row`，图标 16、行 48、`简单版UI` 行带 success badge）｜中栏每个视图 = `.view-bar`(48) + iframe(376×812, 屏本体, r20, float 影)｜右栏 248（tweaks 12px 标签 + 目标名 · 模式 pillbar · 配色 4 条静态行 · 复位右对齐）。
- **配色数据**：`ANCHOR_BASE`（原版 4 色）+ `PALETTE_ANCHOR`（三套各 6 色，用于 2×2 预览）+ `PALETTE_FULL`（夜昼 × 三套 × 20 色，`roomful:tweaks` 下发给 iframe）。
- **已知未决**：第 4 批结构三条、屏圆角是否加档（需共享层）、简单版UI 的 Palette/Reset 是否真可切、R189 探针 teardown、`source` 5 open（storybook pillbar 一侧）。
