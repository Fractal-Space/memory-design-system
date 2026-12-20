# R133 · Tab 三态 + 材质：去掉所有下划线

> 编号更正（2026-12-21）：原写 R132，与已落码的 R132（文档站收敛 pass · `R132-quiet-pass.md` · commit fa45d25）撞号，改为 **R133**；文件名同步。

> 状态：**已落码（2026-12-21，用户「先按你推荐改好就好了」）**。§7 记实现与工单的差异；待验收的只剩规范同步复核。
> 消息来源：用户「Tab bar 的下划线样式去掉，不要加下划线；选中态和按下态补充一下，还有 hover 态；跟按钮对齐就好了，并且要添加那个材质」。

## 0. 这是一次规范级改动，不是修 bug

`design-spec.md` §4.1.1 **明文规定**一、二级 tab「必须是裸文字 + 底线」：

- 表格里「基线」列：一级「顶栏自身 1px `line-2` 底边」，二级「1px `line-1`，长度 = 条目总宽」
- 表格里「选中」列：一、二级都是「2px `line-accent`，左右各内缩 12」
- 硬规则 3：「一、二级必须是『裸文字 + 底线』：不加底板块、不加外框」
- 硬规则 5：「未选 `text-secondary`，hover 只转 `text-primary`：线条一条都不加」

所以本单**推翻 §4.1.1**，§5 的规范同步必须同批做，否则代码与规范当场打架（R125/R130/R131 的教训）。

另附一条事实更正：一级 tab 的 2px 底线在代码里**早已不存在**——`storybook-ui.html:107` `.topnav .nav-toggle::after{display:none}`，R118b 改的，规范表格至今没改。这一项不是新决定，是补账。

## 0.1 补正（2026-12-21 复核：一级 tab 的下划线**还在**）

原 §0 写「一级 tab 的 2px 底线在代码里早已不存在，只需补账」——**这条是错的**。R118b 删掉的是 `.nav-toggle::after`，但同一轮补上了 **`.nav-ink`**：

- `storybook-ui.html:105`（`index.html:106`）`.topnav .nav-ink{height:2px;background:var(--color-action-primary);opacity:0;transform:translateX(0)}`，`:1332` 再补 `border-radius:var(--radius-pill)`；
- 标记在 `:1409` `<span class="nav-ink">`，运行时由 `:4246` / `:4291-4300` 的 `navInk` 按当前按钮 `width + translateX` 定位、`opacity=1`。
- 截图上「foundations」下面那道紫线就是它，不是 `::after`。

所以：**下划线共 4 处**，不是 3 处（①`:1256` hover 文字下划线 ②`:1316` 二级 1px 基线 ③`:1331` 二级 2px 选中底线 ④`nav-ink` 一级 2px 墨条）。W4 除了补 `:active`，还要**删除 `nav-ink` 元素 + 其 CSS + `:4246/:4291-4300` 的定位脚本**（或降级为 `display:none` 留 API），并同步 §4.1.1。

连带后果：一级选中只剩「7% 紫面 + 字紫」，比现在更弱——本单 §6 的风险 ② 因此从「建议」升级为**必须先定**。

## 1. 现状实测（2026-12-21，1440/dpr2）

| # | 位置 | 文件:行 | 现在的样子 | 状态覆盖 |
| --- | --- | --- | --- | --- |
| ① | 三级 pill（底栏 / 段控） | `components.css:1254-1256` | 选中 = 实心滑块 `action-primary` + 字 `text-on-action`；轨道 `surface-overlay` + `inset 0 0 0 1px line-2` | rest / hover（**2px 文字下划线**，`offset 3px`）/ selected / disabled / focus（3px 外环）· **无 `:active`** |
| ② | 二级 line（卡内切换） | `components.css:1316`、`1331`、`1333` | 整条 1px `line-1` 基线 + 选中 2px `line-accent` 底线（`inset:auto 12px 0`，`height: var(--space-1)` = **2px**，左右内缩 12） | rest / hover（只提色）/ selected / focus（内嵌 3px 环）/ disabled · **无 `:active`** |
| ③ | xs（顶栏语言 en/中） | `components.css:1220-1236` | 32 高，无轨道；选中 = `surface-overlay` 面 + `inset 1px line-2` + 字 `text-primary` | 同 ①，**无 `:active`** |
| ④ | 一级（顶栏章节） | `storybook-ui.html:105` + `:1409` + `:4246` | 选中 = 字 `action-primary` + 底 `7% 紫` + **`nav-ink` 2px 紫墨条**（JS 定位）；`::after{display:none}` | hover 变 74% 白面 + 字紫；**无 `:active`** |
| ⑤ | 底栏 chrome 面 | `components.css:309-321` | `data-surface="chrome"` 时滑块 `action-primary`、未选字 `chrome-text .74` | 无独立状态 |

**三处下划线**（用户要去的）：① `:1256` 的 `text-decoration:underline`、② `:1316` 的 1px 基线、② `:1331` 的 2px 选中底线。

## 2. 目标模型：Tab 六态对齐 Button 六态（§4.0.2）

同一套信号，不许 Tab 自己长一套：

| 态 | Button（§4.0.2 原文） | Tab 取同一条 |
| --- | --- | --- |
| Default | 面即层级 | 三级：轨道凹槽 + 未选字 `text-secondary`；二级：无轨无面 |
| Hover | 面混 **8% `text-primary`** | 同值，落在条目自己的 `::before` 上（**不加任何下划线**） |
| Pressed | `--face-press` + 子元素 1px 下沉 | 面混 **14%** + 子元素 `transform:scale(.96)`（R128 已在工具条定过这条） |
| Selected | 面换成选中色，**不叠第二道环** | 三级：滑块实心紫；二级：**轻面块 12% 紫** + 字 primary |
| Focus | 3px `focus-color` 环、偏移 2 | 不变（二级仍内嵌环，因为滚动容器会裁外侧） |
| Disabled | 面退 `surface-sunken` + `line-1`，字 `text-disabled` | 三级退无面；字 disabled；**不画指示** |

**材质**（用户要的「加材质」）——按 §3 三通道，一处不加第四样：

| 件 | 现在 | 目标 |
| --- | --- | --- |
| 轨道（三级 pill） | `surface-overlay` + inset 1px `line-2` | **凹槽**：`surface-sunken` + `inset 0 0 0 1px line-2`（§3 凹槽定义，不改结构） |
| 滑块（thumb） | 纯色 `action-primary`，无光无影 | **凸起面**：`background: var(--sheen-face-action), var(--color-action-primary)` + `box-shadow: var(--edge-inner), var(--shadow-rest)` |
| 选中块（二级） | 2px 底线 | **轻面块**：`background: color-mix(action-primary 12%)` + `border-radius: var(--radius-8)`，无光无影（比三级轻一档，这是两级唯一的区别） |
| 条目文字 | 不变 | 不变（`z-index:1` 已在 `.pillbar__label` 上） |

## 3. 逐处改法

### W1 三级 pill（`components.css:1254-1256`）

```css
/* 删：:1256 整行（hover 文字下划线） */
/* 加：hover / active 走面，不走 text-decoration */
.pillbar__item:not(:disabled):hover::before{background:color-mix(in srgb,var(--color-text-primary) 8%,transparent)}
.pillbar__item:not(:disabled):active::before{background:color-mix(in srgb,var(--color-text-primary) 14%,transparent)}
.pillbar__item:not(:disabled):active>*{transform:scale(.96)}
/* 选中项 hover 不能把紫块压灰：在紫上提亮，不用 ink */
.pillbar__item[aria-selected="true"]:hover::before{background:color-mix(in srgb,var(--color-text-on-action) 8%,var(--color-action-primary))}
```

- 注意既有顺序问题：`is-ready` 时选中项 `::before` 被置 `transparent`（`:1247`），靠滑块。若滑块量到 0×0（`is-ready` 未挂），`:1247` 不生效，选中项自己的 `::before` 兜底为实心紫——这条兜底**必须保留**（§4.1.1 硬规则 7 记过：滑块 0×0 会让选中项整块消失）。所以 hover 规则要用 `:not([aria-selected="true"])` 收窄，别把兜底块盖成 8%。

### W2 二级 line（`components.css:1316`、`1331`、`1333`、`1337-1339`）

```css
/* 删：:1316 `.pillbar[data-variant="line"]::before` 整块（1px 基线） */
/* 改：:1331 由「2px 底线」改「整块面」 */
.pillbar[data-variant="line"] .pillbar__item::before{
  inset:0;height:auto;border-radius:var(--radius-8);
  background:transparent;transition:background-color var(--motion-state);
}
.pillbar[data-variant="line"] .pillbar__item[aria-selected="true"]::before{
  background:color-mix(in srgb,var(--color-action-primary) 12%,transparent);
}
.pillbar[data-variant="line"] .pillbar__item:not(:disabled):not([aria-selected="true"]):hover::before{
  background:color-mix(in srgb,var(--color-text-primary) 8%,transparent);
}
.pillbar[data-variant="line"] .pillbar__item:not(:disabled):active::before{
  background:color-mix(in srgb,var(--color-text-primary) 14%,transparent);
}
.pillbar[data-variant="line"] .pillbar__item:not(:disabled):active>*{transform:scale(.96)}
```

- `:1337` 那条「hover 去下划线」可以删（下划线源头已没了），`:1338` 的「hover 提色」保留（叠在 8% 面上）。
- `margin-bottom: var(--space-8)`（`:1313`）原本是给基线留的气口，去线后可保留，等于给面块留呼吸。
- **两级怎么区分**：三级是**实心紫块 + 光 + 影**（凸起），二级是**12% 轻面块**（贴地）。这与 R126 定的列表选中（12% 紫 + 字 primary）同源，不新增第三套语言。

### W3 xs（`components.css:1233`）

- 选中兜底已有「`surface-overlay` + inset 1px `line-2`」，保留。
- 补 `:active` 14% + `scale(.96)`；hover 8%（W1 的规则会通过 `.pillbar__item` 继承，确认 `::before` 的 inset 不被 xs 覆盖）。

### W4 一级（`storybook-ui.html:106-110` / `index.html` 同）

- 已经不画底线，只需补 `:active`：`background: color-mix(action-primary 14%)` + `:active>*{transform:scale(.96)}`。
- 顺手把规范里「2px `line-accent` 内缩 12」改成「7% 紫面 + 字紫」（补 §4.1.1 表格的账）。

### W5 材质（`components.css:1238` 滑块、`:1208` 轨道）

```css
.pillbar{background:var(--color-surface-sunken);box-shadow:inset 0 0 0 var(--line-w1) var(--line-2)}
.pillbar__thumb{
  background:var(--sheen-face-action),var(--color-action-primary);
  box-shadow:var(--edge-inner),var(--shadow-rest);
}
```

- `.tabbar .pillbar[data-surface="chrome"]`（`:309-321`）里的局部 `background` / `box-shadow` 覆盖要一起核：chrome 面是玻璃语义，滑块仍是紫块，别让 `surface-sunken` 把底栏轨画成灰槽（在房间深底上会脏）。
- `data-tone="secondary"`（`:1306`）的滑块是 `action-secondary`，材质规则同样要套到它（用 `--sheen-face-action` + `edge-inner`）。

## 4. 规范同步（同批，不然后面对不上）

| 文件 | 位置 | 改什么 |
| --- | --- | --- |
| `design-spec.md` | §4.1.1 表格「基线」「选中」两列（一级/二级） | 一级：无底线 → 7% 紫面；二级：删基线 → 选中 12% 轻面块 |
| 同上 | §4.1.1 硬规则 3 | 「必须是裸文字 + 底线」→「裸文字 + 面块；一、二级不画任何线」 |
| 同上 | §4.1.1 硬规则 5 | 「hover 只转 `text-primary`，线条一条都不加」→「hover 落 8% 面，不动文字装饰」 |
| 同上 | §4.1.1「二级 · 状态与溢出」表 | 六行重写，补 `:active` |
| 同上 | §4.1「Tab 立体」一行 | 「滑块 2px `line-w2`」→「滑块 = 凸起面三通道（sheen + edge-inner + rest 影）」 |
| `material-spec.md` | §2.1 线预算「分界缝」 | tab 基线去掉后，分界缝从 **6 → 4**（`nav.topnav` 底、`worktoc__head` 底、`workpreview__bar` 底、`menu-variant` 顶） |

## 5. 验收（写成断言，不靠肉眼）

1. 三页 + 文档站：`getComputedStyle` 里 `textDecorationLine !== 'none'` 的 `.pillbar__item`、`.pillbar__label`、`.nav-toggle` = **0** 个。
2. `.pillbar[data-variant="line"]::before` 计算值 `height` 不再存在（或 `content:none`）；条目 `::before` 的 `height` = 条目自身高（32），不是 2。
3. 六态各有一处可见差异：rest / hover 8% / active 14%+`scale(.96)` / selected（三级实心紫 · 二级 12%）/ focus 环 / disabled 退面。
4. 滑块 `box-shadow` 含 `inset 0 1px 0`（`--edge-inner`）与一层非 inset（`--shadow-rest`）；`check-elevation` UI-28 `0 error`（滑块无边框，不触发 E1/E5）。
5. 第三章「槽位」不回归：条目高 32（md 40）不变、`flex:0 0 auto` + `nowrap` 不被挤瘦。
6. 夜态截图复核：底栏滑块加 `shadow-rest` 后不许在深底上读出灰边；二级 12% 紫面在夜底上对比不足时，改 `color-mix(action-primary 18%, transparent)`（夜单独一档，写进 token 注释）。

## 6. 风险 / 需要你一句话

- **二级去底线后，与三级靠什么区分**：本单定「二级 12% 轻面块（贴地）／三级实心紫块 + 光 + 影（凸起）」。若你觉得两级还是太像，备选是二级选中只加粗文字 + 面块全不要——但那会让「已选」在浅底上几乎读不出来（实测 12% 紫是这套系统里最弱但仍可辨的选中信号）。
- **一级顶栏**：7% 紫面在 56 高顶栏里很淡，去掉 2px 底线后「当前章节」可能不够抢眼。备选：字重 700 + 7% 面。这一条建议一并定。

## 7. 落码记录（2026-12-21，与工单的差异按此为准）

改了两个文件，`index.html` 已 sync；门禁 `preflight` **PASS 9/9**（UI-27 / UI-28 均 0）。

**`design-system/components.css`**

| 处 | 改法 | 实测 |
| --- | --- | --- |
| `.pillbar` 轨道 | `surface-overlay` → **`surface-sunken`** + 保留 `inset 0 0 0 1px line-2` | day `#F4F3F7` on `#FCFCFD`；night `#0F0B16` on `#181222`，两者都靠凹槽 + 内环读边界，夜间不需要换 overlay |
| `.pillbar__thumb` 滑块 | 加 `--sheen-face-action` + `--edge-inner` + `--shadow-rest`（三通道：光 / 内光 / 影） | computed：`linear-gradient(rgba(255,255,255,.2)…)` + `inset 0 1px 0 rgba(255,255,255,.55)` + `0 1px 2px rgba(0,0,0,.1)` |
| 下划线（第 1 处） | 删 `:hover` 的 `text-decoration:underline` + `offset 3px` + `thickness 2px` | 全站 `text-decoration-line` 非 none 计数 **0**（扫 4 类 tab 元素） |
| 六态 | hover `::before` 墨 8% / `:active` 墨 14% + 子元素 `scale(.96)` / selected 由滑块 | `.pillbar__label{display:inline-block}` 补上，否则 transform 不生效 |
| `line` 变体（第 2、3 处） | 删容器 `::before` 的 1px 基线；条目 `::before` 由「`inset:auto 12px 0` + 2px 底线」改 **`inset:0` + `radius-8` + 12% 紫面**，夜 18% | computed：容器 `::before` `content:none`；选中条目 `12% #5036A9`、`height:auto` |
| `xs` 选中 | `surface-overlay` + `inset 1px line-2` → **12% 紫面 / 夜 18%**，`box-shadow:none` | 与二级同语言，差别只在高度（32 vs 24） |
| 兜底 | 保留 `.pillbar.is-ready…[aria-selected]::before{background:transparent}` | 滑块接管后不留双层块 |

**`storybook-ui.html`（一级顶栏）**

- 删 `nav-ink` 全部：2 条 CSS（`:105` 定义 / `:1332` radius）、`<span class="nav-ink">`（`:1409`）、`const navInk`、`moveNavInk` 函数体、6 处调用（`refreshChapterNav` / `fonts.ready` / `resize` / `setChapter` / `window.moveNavInk` 导出 / `applyLang` 的 rAF）。这是第 4 处下划线，工单 §0.1 已补正。
- 一级的脸改画在 **`::before` 内嵌胶囊**：`inset:8px 0` + `--radius-8`，`>*` 提 `z-index:1`。hover 墨 8% → `[aria-current]` 紫 12%（夜 22%）→ `:active` 紫 18% + `>*{translateY(1px)}`。
- **为什么不在按钮本体铺面**：56 高的整块铺面触发 UI-27（页面层面状元素必须有圆角）2 条 error（`button.type-label.nav-toggle` 138×56、bg 0.31/0.21/0.66 @0.12）；收成 40 高胶囊后 UI-27 归零。
- **为什么不用「字重 700」加强已选**：DM Mono 只装了 400（`design-system/fonts/dm-mono-latin-400.woff2`），且 `nav-toggle` 带 `font-synthesis:none`，700 会被合成器拒绝。结论：用「面」表达已选，不用字重。

**四项自检**

1. **层级**：一级 56 贴顶栏（面 40）/ 二级 32 卡内 / 三级 48 轨；三者材质 12% 面 → 12% 面 → 实心紫 + 光 + 影，靠位置、高度、字色区分，未引入第四种语言。
2. **padding**：面块 `inset:0`（二级/xs）与 `inset:8px 0`（一级）均为条目内边，无「块半宽 + 圆角补偿」类补丁值；line 变体条目仍 12 左右内边、高 32 不变。
3. **移动端**：500 宽实测 nav 条目 54×52（收成短词 `Fnd`／`cmp`），`topnav__bar` scrollWidth 500 = clientWidth 500，**无横向溢出**；面块 36 高，不压字。375 在 headless 会被夹到 500，已验证做不通。
4. **多语言**：nav 全文为英文常量（`Foundations` / `Components` / `Assembly` + `nav-short`），面宽由 `flex:0 0 auto` 跟文本走，未写死宽度；二级条目文本 `Specimen / Spec / States` 同理。

**证据**：`preview/p2/r133-tab-states.png`（4 组 tab 层 × BEFORE day / AFTER day / AFTER night + 真实底栏 day/night）。

**与工单的出入（3 条，均以代码为准）**

- §4 说 `material-spec` §2.1「分界缝 6→4」——**不改**。那 6 条里没有 tab 基线（列的是 `nav.topnav` 底 / `worktoc__head` 底 / `workpreview__bar` 底 / `tabs-variant` 顶 ×2 / `menu-variant` 顶），`tabs-variant` 的两条是卡内章节分隔，不在本单范围；改完仍是 6。
- §2「一级 56 铺面」→ 实际 40 胶囊（UI-27 硬约束）。
- §2 备选「字重 700」→ 事实不可行（DM Mono 单字重 + `font-synthesis:none`），已在 §7 记明。

> 规范侧：`design-system/spec/design-spec.md` §4.1.1 已按本单口径重写（表格「边界/选中」两列、硬规则 3/4/5/6/8、二级状态表补 pressed），与本记录逐条对齐，无双口径。
