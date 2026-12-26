# R168 · 材质规范 v6：补「壳」、裁决 <32px、同色大面判据

**状态**：已落码（本轮只改 `design-system/spec/material-spec.md`，零视觉改动）
**触发**：用户问「我发现所有地方的材质好像有些是不统一的，是没有刷上规范，还是说规范本身这个材质制定的就不够好？」

## 0. 先回答那个二选一

**两者都有，但主因是「没刷上」。** 三条是规范写了、实现没做；两条是规范自己缺档或自相矛盾。

全页审计口径：`index.html`，1440×900，`deviceScaleFactor=1`，昼夜各跑一遍，取 72 个可见节点的 `background / box-shadow / border(四边分开) / border-radius`，按 zone 分组（topnav / menu / toc / preview / card / hero / foot / drawer / other）。

## 1. 实测（昼夜，改前）

| 件 | 尺寸 / 圆角 | 面（昼 / 夜） | 边（四边分开） | 影 |
| --- | --- | --- | --- | --- |
| `body` | — | `#FCFCFD` / `#181222` | — | — |
| `article.card` | 720×829 / **r16** | `#FCFCFD` / `#181222` **与 body 同值** | 四边 **0** | E2（昼 1px 6% + 40px 5% / 夜 1px 环 27%） |
| `.panel--trail` | 424×812 / **r0** | `#FCFCFD` / `#181222` | 仅 左 1px `line-1` 30% | 无 |
| `.panel--lead` | 200×812 / **r0** | **`transparent`** | **四边 0** | 无 |
| `.topnav` | 1440×57 / r0 | `color-mix(overlay 78%, surround)` = `0.9888` / `0.1078` | 仅 下 1px `line-1` 30% | 无 |
| `header.hero` | 1392×560 / r20 | `sunken` `#F2F1F5` | **四边 1px `line-2` 60%** | 无 |
| `.menu` ×3 | — / r16 | `0.9991`≈255 / `0.1266` | 1px transparent（夜回 `line-2`） | E3 |
| `.rule-label` / `.meta-label` / `.tag-pill` | 51×20 / r6 | `sunken` `#F4F3F7` | 无 | **`box-shadow: none`** |
| `.btn-layouts` | ?×120 / r12 | `sunken` | 无 | **`box-shadow: none`** |

两条初版审计的虚警已排除：`.topnav` 的线是 `border-bottom`（只取 `borderTopWidth` 会误判为 0）；`.panel--trail` 的线在**左侧**（同理）。

## 2. 三条「没刷上」

1. **卡与页面同色却只留影不留线。** 实测 ΔL\* = **0**（昼 98.99 对 98.99；夜 6.71 对 6.71）。`material-spec` §2.1b 规矩 3 原文是「同色件 ΔL<2 时，线必须留、影必须删」，实现正好反着做——**留影、删线**。后果可复现：昼夜两态截图里卡边都读不出来。
2. **并列壳一根有面一根没面。** `.panel--trail` 有 `surface-default` + 左缝，`.panel--lead` 面是 `transparent`、四边 0。R167 里这是被当作「两变体的三处差异」之一保留的，但它同时缺面缺缝，左栏整片只剩选中项那块紫 12% 撑着。
3. **凹槽面无内环。** `.tag-pill` / `.meta-label` / `.rule-label`（高 20）与 `.btn-layouts`（高 120+）都是 `surface-sunken`，`box-shadow` 实测 `none`，既没内环也没顶光，处在「有面、零边界修饰」的空档。

## 3. 两条「规范本身不够好」

4. **没有「壳」这一档。** `topnav`（78% overlay + 底线）、`.panel--trail`（default + 左缝）、`.panel--lead`（全透明）三个常驻容器，§3 的五种面里一个都对不上，只能各自拍脑袋。这是缺口，不是实现错。
5. **§2.1「<32px 不描线」与 §3「凹槽必须内环」互斥。** 标签件高 20，两条硬规则同时命中，任选一条都违反另一条。

## 4. 改了哪五处（全部在 `material-spec.md`）

| 位置 | 改动 |
| --- | --- |
| 版本头 | v5 → **v6**，补 v5→v6 段（写清三处冲突各自的原文与实测） |
| §0 判定表 | 加第五行「是不是贴着边常驻 → 壳：单边 `line-1`，无影无圆角」；「四条只许选一条」→ **五条** |
| §2 硬规则 7 | 「能挂线的五种情况」→ **六种**，补 ⑥ 同色件。此前 §2.1b 规矩 3 已经引用了「第 ⑥ 种例外」但硬规则 7 只列到 ⑤，引用一直悬空 |
| §2.1 | 新增裁决：**<32px 只管外轮廓（`border`，占位），不管内环（`inset`，不占位）**；内环补小面档 **高 ≤24px 用 `line-1`、>24px 用 `line-2`** |
| §2.1c（新） | **同色大面判据**：CIELAB ΔL\* < 2 即同色；附实测表与三条路取舍 |
| §3 | 凹槽行补「≤24px 用 `line-1`」；标题注明另有输入框、壳两种专用 |
| §3.7（新） | **壳**：E0 无影 / 面 `surface-default` / 只出一条 1px `line-1` / r0 / 不挂 sheen 与 edge-inner / **并列壳的面必须一致**；附实测三行与「不是壳的三种」 |
| §5 下线 | 补三条：卡同色只挂影、并列壳一有一无、`<32px` 一刀切连内环一起免 |
| §6 | 自检四问 → **五问**，新增「和父面同色吗 / 是并列壳之一吗」 |

## 5. 同色大面：三条路的实测 ΔL\*（这是本轮最硬的数字）

| 走法 | 昼 | 夜 | 判定 |
| --- | --- | --- | --- |
| A 只抬卡（`default`→`overlay`） | 98.99 → 100.00 = **1.01** | 6.71 → 11.42 = 4.71 | ✗ **淘汰**：昼不过阈值，白改 |
| B 降影（`shadow-card`→`border 1px line-1`） | 不依赖 ΔL | 同 | ✓ 可落，但轮廓线 9 → 41 圈，阵列显硬 |
| C 降页面（页面→`sunken`，卡→`overlay`） | 96.02 → 100.00 = **3.98** | 3.60 → 11.42 = **7.82** | ✓ 最佳观感，代价是整站底色降一档 |

夜三档面已实测互不相同：`default #181222` / `sunken #0F0B16` / `overlay #211B30`，所以 C 在夜态同样成立（此前担心夜 `overlay` 与 `default` 同值，实测不是）。

**落码建议**：先按 **B** 落——不依赖全局变量，改一张卡就是一张卡。C 需要用户先拍板是否接受整站底色变灰。

## 6. 落码（同轮已完成）

先试 **B**（卡加 `border:1px line-1`、删影），被 `check-ui` 的 **UI-21**「`.card{…}` 不得出现 `border:` 非 0」直接判 error。这条机检规则不是失误，它在表达一个既定设计决定——**卡不用框**。于是规范让步、改走 **C**：

| 改动 | 位置 | 前 → 后 | 实测 |
| --- | --- | --- | --- |
| 页底降一档（二次调浅） | `storybook-ui.html:78` | `html,body` 背景 `surface-default` → 先 `sunken`、再定稿 `sunken 40% + default 60%` = `#F9F8FB`；卡与两壳 → `surface-overlay` 纯白 | 页面 `#F9F8FB`（L\* 97.73）/ 卡 `#FFFFFF`（100），ΔL\* = **2.27**（夜 `#140F1D` → `#211B30`，5.2）；卡**仍无框**、保留 `--shadow-card`，UI-21 满足 |
| 目录栏补面补缝 | 新增 `.panel--lead{--panel-surface:surface-default;border-right:1px line-1}` | 改前 `transparent` + 四边 0 | 200×812 / `rgb(252,252,253)` / 右边 1px `line-1`；与 `--trail`（424 / 同面 / 左边 1px）完全对称 |
| 凹槽补内环（大） | `.btn-layouts` / `.hint-stage` / `.motion-tier` | `box-shadow:none` | `inset 0 0 0 1px line-2`（60%） |
| 凹槽补内环（小） | `.meta-label,.rule-label,.tag-pill` | `box-shadow:none` | `inset 0 0 0 1px line-1`（30%）；`.bento .card .meta-label` 补 `box-shadow:none`（卡内 kicker 无底，不该有环） |
| 预览舞台去框 | `.workpreview__stage.card` | 只有 `background/box-shadow/border-radius` 归零 | 补 `border:0`，避免吃 `.card` 的新规则 |

**没走 B 的收益**：轮廓线仍 3 圈（未涨到 41），32 张卡不加边；`docH` **12,259 不变**；七断点（1440/1360/1280/1024/900/768/390）`scrollWidth == innerWidth` 全部 0 横溢。

**副作用（需知情）**：页底从 `#FCFCFD` 变成 `#F9F8FB`——只降了 3 个色阶，肉眼几乎不脏，但足够把白面上的边界托出来。层级变成「页底 97.73 → 壳/卡 100 → 浮层 100 + 影」。`header.hero` 是 `#F2F1F5`，比页底暗 1.71，靠自身 1px `line-2` 站住（E2′，合规）。

**二次调浅的原因**：第一版把页底直接降到 `sunken`（`#F4F3F7`，ΔL\* 2.97），用户看后反馈「太深、有点脏」。记录一条刻度：**ΔL\* 2.0–2.5 是「看得见但不脏」的极限区间**，超过 2.5 就开始显灰。要再浅就跌破 2，等价回到「同色 + 只影」的老问题。

**顺带改的一处**：`.card:hover` 原来靠 `background: overlay` 变亮表达 hover，卡面提到 overlay 后这条失效，改挂 `--shadow-raised`（E3）——卡基础是 E2，hover 抬一级，仍是一次一层影。

**按钮与 Tab（同轮补规范 §3.8 / §3.9）**：用户指出「按钮材质根本没写进规范」「Tab bar 材质全部不对」。实测后发现**实现其实是对的**——按钮四级共用「顶光 + 1px 内光 + 外框占位」，Tab 是凹槽轨 + 凸起滑块——但规范里只有一句「凸起面用于 Button 各级」，四级分别什么面、Tab 三种形态各长什么样，一个字都没有，所以读规范根本判不出对错。补了两节：

- **§3.8 按钮**：primary（紫面 + `raised`）/ secondary（白面 + 顶光 + 内光 + 1px `line-2` 框 + 无影）/ tertiary（全透明，hover 落 sunken）/ danger（同 primary 公式换 rose）/ icon（同 tertiary + 48 命中区）；圆角按高度 r ≤ h/3。并在 §2.1b 规矩 1 补了例外：**secondary 是全规范唯一允许「面差 + 内光 + 框」三件套的件**，理由是按钮要在 32 高时明确「能点」，边界是功能信号。
- **§3.9 Tab**：三形态（默认/md 凹槽轨 + 紫滑块；`xs` 无轨 + 12%/18% 紫轻块；`chrome` 底栏 chrome 面）+ 三条硬规则（轨只有凹槽一种、滑块是唯一挂影的件、`is-ready` 后选中 `::before` 必须转透明否则双层紫）。

**一个实测坑**：`.btn` 的背景全在 `::before` 上，`getComputedStyle(el).backgroundColor` 恒为 `rgba(0,0,0,0)`——量按钮材质必须量 `::before`，量元素本身会把四级全判成「无面」。这条已写进 §3.8。

## 7. 仍未动（留待拍板）

- `span.mark` 选中态用 `inset 0 0 0 1px var(--line-accent)`（纯品牌紫环）——属于 §2.2 允许的「选中」用法，但 §0 又写「不做紫边」，这条口径仍待裁。
- `.docfoot__notice`（`storybook-ui.html:1577`，`sunken` + r14、无环）——页脚整块已在 R166e 删掉，这条 CSS 现为死代码，是否清掉未定。
- `.row i`（28×28 `sunken` 色块）按「图形块不是槽」豁免，未加环；如果希望色阶 chip 也统一，需另说。

## 8. 门禁

`node tools/preflight.mjs` → **PASS 11/11**（`conformance` / `ui` / `contrast` / `doc` / `house` / `fonts` / `radius` / `source` / `elevation` / `sync` 全绿）。`check-ui` 0 error（UI-21 卡无框仍满足）、`check-elevation` 0 error（无线影同体、影层 ≤2）。

施工中遇到一次 `UI-21 [.card 不得有外框]` —— 由 B 路触发，是门禁在替设计意图说话，不是误报；改走 C 后消失。另有一次 `conformance 3 error` / `sync 落后` 属并行线写 `storybook-ui.html` 的瞬时态，单跑与复跑均 0。

指纹：`tokens.css@5e43c4d9` `components.css@b794f43f` `icons.js@5f3e83c7` `storybook-ui.html@16ebe681`。

## 6b. Tab（`.pillbar`）材质调轻（同轮，用户「Tab bar 材质赶紧优化」）

先定位，再动手。1440 昼实测 `#workpreview-stage .pillbar`（Tabs 卡在右侧 Preview 的实例）：

| 件 | 改前 | 改后 |
| --- | --- | --- |
| 轨面 | `surface-sunken` `#F4F3F7`（L\* 96.02，对白卡 ΔL\* **3.98**） | `sunken 58% + overlay` = `rgb(248.6,248,250.3)`（L\* 97.83，ΔL\* **2.17**） |
| 轨内环 | `inset 0 0 0 1px` `line-2`（60%） | `inset 0 0 0 1px` `line-1`（30%） |
| 滑块面 | `sheen-face-action` + `action-primary` | **`action-primary` 纯面**（去顶光） |
| 滑块影 | `edge-inner` + `shadow-rest` | 不变 |

三条理由：

1. 卡面在 R168 已提到纯白，轨再用整档 `sunken` 就是白纸上贴了一块灰板，再配 60% 内环等于「灰板又描一道深边」。和页底那次是同一个刻度问题：**ΔL\* >2.5 就开始显灰**，3.98 明显超了。
2. 紫是深饱和面，`sheen-face-action`（昼 20% 白）压在顶边会让紫发灰、带塑料味；滑块要的是「一块平的实心紫」。
3. 轨与滑块的主次关系本来是「槽沉、块浮」，两个都重就没有主次。

**回归检查**：`house-app` 底栏走 `data-surface="chrome"`，轨面被 `--color-chrome-surface`（昼 `rgba(255,255,255,.92)`）覆盖，内环走 `--color-chrome-line`，**不受这次改动影响**；唯一变化是滑块少了顶光，与文档站同步。实测底栏 `bg rgba(255,255,255,.92)`、`ring 45%`、`thumb rgb(80,54,169)`，截图确认可读。

**顺带说明一个容易误判的现象**：文档站 ≥1360 时，`#tabs` 卡里 PILL / LINE / BAR 三行是空白的——这不是材质问题，是 R146/R170 的 Preview 单实例设计：`syncLayout()` 在桌面断点调 `hideAllSources()`，把示例源节点藏起来（否则 docH 12.5k → 23.4k），示例只在右侧 Preview 里通过 `Pill/Line/Bar` 小节切换显示。要改这个交互是另一件事，不在这轮。

**门禁**：`preflight` **11/11 PASS**（conformance / ui / contrast / doc / house / fonts / radius / elevation / workbench 全 0 error）。

## 6c. 滑块回到「与按钮同源受光」（用户：tabbar 材质和按钮还不匹配）

6b 的「去顶光」被推翻，理由是并排看：滑块是一块死紫，紧挨着有 `sheen-face-action` 的 primary 按钮和加号，读成两套材质。用户原话「tabbar 的材质依然是不对的，和按钮还不是匹配的」。

改回来：

| 件 | 6b（错） | 6c（现） |
| --- | --- | --- |
| 滑块面 | `action-primary` 纯色 | `sheen-face-action` + `action-primary` |
| 内光 | `edge-inner` | `edge-inner`（不变） |
| 影 | `shadow-rest` | `shadow-rest`（不变） |
| `data-tone="secondary"` 滑块 | `action-secondary` 纯色 | `sheen-face`（弱一档）+ `action-secondary` |
| `data-surface="chrome"` 滑块 | `action-primary` 纯色 | `sheen-face-action` + `action-primary` |

**留下的唯一差异是影**：按钮 E2（`shadow-raised`）、滑块 E1（`shadow-rest`）。这是几何让步——槽 padding 只有 4px，E2 的 `0 8px 24px` 会溢到轨外，看着像紫块从槽里掉出来。**影让位，不让光**。

## 6d. 顺带修掉一个真 bug：滑块与选中项脱开

把 `.pillbar` 压到 200 宽（内容 372）制造横向溢出，`scrollLeft` 滚到 172 后实测：

- 改前：thumb `[1125,1213]`，选中项 `[953,1041]` —— 滑块停在原地，盖在别的条目上。
- 原因：thumb 是 `.pillbar__scroll` 的子元素，但 `scroll` 没有 `position`，absolute 定位跑到 `.pillbar` 上；`pill-tab.js` 又用 `list.getBoundingClientRect()` 算位移基准。
- 改法：`.pillbar__scroll{position:relative}`；`pill-tab.js` 与 storybook 内 tabbar 构造函数的基准改成 `(thumb.offsetParent||list)`。
- 改后：thumb `[953,1041]` = 选中项 `[953,1041]`，跟随滚动。

**门禁状态（需知情）**：本轮改动本身 0 error，但全量 `preflight` 现在 **2 项红**——`[UI-10] tokens-ui.css 语义色应有 30 键，实测 32` 与 `check-contrast 语义色键 28 个，超过 26 键封顶`。这两个来自并行线的 token 增键（`chrome-hover` / `chrome-selected` 等），不是本轮 tab 改动引入；`components.css` / `pill-tab.js` 的 diff 里没有新增色键。改封顶值或删键是设计决定，留给 token 那条线收口。

另：R175（并行线）把 32 张卡的 `inset 0 0 0 1px line-1` 撤掉了，理由是「有线又有 E2 影＝双描边」。撤完之后 `.card` 只剩 `--shadow-card`，而页底已是纯白 —— 卡与页底 ΔL\*=0、只剩一层 5% 的雾影。这条要不要回头补一档面，等用户看实际效果再定。

## §6e 三层结构：材质必须住进 `::before`（规范 v7 + 落码）

**用户原话**：「右侧加号按钮的材质要跟按钮的材质一模一样才行，现在感觉缺了上边缘。」→「你这个材质做的还是不到位，你先优化一下规范。」

**诊断：不是配色错，是结构错。**

`.btn::before` 带 `border:1px solid transparent; box-sizing:border-box`，`--edge-inner`（`inset 0 1px 0` 白 55%）的 1px 亮线贴着 border 内侧画，是一条**直线**。而加号 `.tab-add` 和滑块 `.pillbar__thumb` 此前把 `background-color + background-image + box-shadow:edge-inner` 全挤在元素本体一层，1px 白线沿着 48×48/r14（滑块 32×/r8）的圆角轮廓走 —— 圆角处的抗锯齿把 1px 混进背景，半径越大丢得越多。表现就是「顶边亮线只有中间一段，两头断掉」，读起来像缺了上边缘。

**规范 v7 写入**（`design-system/spec/material-spec.md`，369 行）

- §3.8 新增硬规则「三层结构」：本体＝尺寸/圆角/外影/`background:none`；`::before`＝`inset:0` + `border-radius:inherit` + 面 + 顶光 + `1px solid transparent` + `box-sizing:border-box` + `edge-inner`；内容＝`position:relative;z-index:1`。附几何成因、三层结构表、同族件清单（`.btn--primary/--secondary/--danger`、`.pillbar__thumb`、`.tabbar .tab-add`、一切 FAB 与提交级按钮）、反例代码块。
- §3 面材质表「凸起面」行补：两者必须画在 `::before` 内层，见 §3.8。
- §3.9 硬规则 3 → 5 条，新增「滑块受光必须住进 `::before`」；实测表拆 `::before` / 本体四行。
- §6 自检五问 → 六问，第 6 问：与 `.btn--primary` 并排截图，顶边亮线应一样清楚。

**落码（`design-system/components.css`）**

- `.tabbar .tab-add`（294 行起）：本体留 `flex/width/height/position:relative/display:grid/place-items:center/padding:0/radius-14/background:none/color/shadow-raised`；新增 `::before` 承载面+`sheen-face-action`+1px transparent+`edge-inner`；`>*` 抬 `z-index:1`；hover/active 选择器改挂 `::before`。
- `.pillbar__thumb`（1294 行起）：本体 `background:none` + `shadow-rest`；新增 `::before`；`data-tone=primary/secondary` 与 chrome 的选择器改 `::before`。
- 实测（house 390×844 dsf2）：`.tab-add` 本体 `background rgba(0,0,0,0)` / `shadow 0 8px 24px 10%`；`::before` `rgb(80,54,169)` + `linear-gradient(白20%→0)` + `border 1px transparent` + `inset 0 1px 0 白55%` —— 与 `.btn--primary` 逐项同值。滑块同构，本体 `shadow 0 1px 2px 10%`。
- 截图：`/tmp/add_zoom.png`（加号 2.2×，顶边亮线从左上圆角贯通到右上）、`/tmp/sb_v7_thumb.png`（滑块 3×，顶边亮线完整）。

**门禁**：preflight **11/11 PASS**（并行线 token 增键已收口，此前 2 项红消失）。
