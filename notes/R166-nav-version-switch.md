# R166 · 顶栏版本切换（Current / Legacy）落码

- 日期：2026-12-21
- 状态：**已落码 + 已实测**（preflight PASS 10/10，含 sync 门禁）
- 上游：`R136-version-switch.md`（设计），`R129-hero-and-nav.md`（顶栏）
- 用户口径："优先把顶部导航栏改好，设计系统版本切换还没加"

## 1. 改了什么

| # | 位置 | 改前 | 改后 |
| --- | --- | --- | --- |
| 1 | 顶栏 `.nav-version` | 静态 `<span>v1.0</span>`，title 还写 **2026-11-29** | 按钮 + 菜单：`v1.0 · 2026-12-21 ⌄`，`aria-haspopup="menu"` |
| 2 | 版本菜单 | 无 | 两项：`v1.0 · Soft flat / Now`（`aria-checked`）+ `Legacy · Pixel native / 2026-12-20`（跳旧版） |
| 3 | 旧版目标 | `archive/legacy-site/` 不存在，链接必然 404 | 新建可运行副本 **7.5M**（摊平 + 补 assets/preview 3 张/exports/objects-legacy.js） |
| 4 | 旧版返回 | 进了旧版回不来 | 四页底部各一条 `← Back to current version · v1.0 soft flat · 2026-12-21`（fixed，34 高） |
| 5 | ≤1279 | 整块 `display:none`，版本切换彻底不可达 | 切换器仍隐藏（保 375 不溢出），但 ⋯ 菜单新增 **Legacy site** 一项兜住入口 |
| 6 | 间距 | `.nav-version` `margin-left:-8px`，与 brand 仅 8px | `-6px` + 按钮内 6px，实测 brand 尾 181 → 按钮 191（10）/ 按钮尾 339 → 章节 355（16） |
| 7 | caret | 无 | `⌄`，`--type-micro` + `scale(.86)`（**没有硬编码 10px**，UI-13 会拦） |

## 2. 实测（`index.html`，1440 / 1280 / 1024 / 390）

| 断点 | 版本按钮 | ⋯ 菜单 Legacy 项 | 溢出 |
| --- | --- | --- | --- |
| 1440 | 148×28 @(191,14) | `display:none`（已有切换器，不重复） | 无 |
| 1280 | 148×28 @(191,14) | `display:none` | 无 |
| 1024 | 隐藏（0×0） | `display:flex` | 无 |
| 390 | 隐藏 | `display:flex`，菜单 x=136 w=230（右界 366 < 390） | 无 |

- 菜单宽 340（252 时 `Legacy · Pixel native` 被截成 `Pixe…`，300 仍截，340 才 `scrollWidth == clientWidth`）；右界 531。
- 开合：点击开、点外部关、`aria-expanded` 同步 true/false，`ArrowDown/Up` 循环、`Esc` 回到按钮。
- 夜态：菜单底 `srgb(0.127,0.103,0.184)`，选中行 `primary 12%`，对比正常。
- 旧版：`broken images 0`、body `rgb(8,7,13)`（快照默认夜态，非 bug）、样式表 6、31 张卡、返回条 href `../../storybook-ui.html` 正确。

## 3. 自检四项

- **层级**：版本是元信息，无底、12px、secondary；视觉权重明显低于章节 tab（56 高、14px、选中紫底）。✓
- **padding**：按钮 28 高 / 左右 6 / 圆角 8 / hover 6% 主色面，与 32 高工具键同一节奏。✓
- **移动端**：≤1279 隐藏切换器、入口进 ⋯ 菜单；390 实测无横向溢出。✓
- **多语言**：版本项文案是「版本号 + 版本代号（Soft flat / Pixel native）+ 日期」，属产品标识不翻译；Appearance/Language 的 hint 仍走各自脚本。✓

## 4. 门禁

- `preflight` **PASS 10/10**（`sync` 项刚由并行线并入，第 10 项就是它与生成物一致）。
- 一次返工记录：首版 caret 写 `font-size:10px`，被 `check-conformance` + `check-ui` 同时判 UI-13 硬编码字号（2 error / 1 error），改用 `--type-micro` + `transform:scale(.86)` 后归零。

## 5. 留档

- 旧版副本说明：`archive/legacy-site/README.md`（来源、摊平原因、补齐清单、已知两处不完美）。
- 旧版是**副本**，源头是 `archive/pre-depixel-2026-12-20/` 冻结快照，不在副本里改设计。

## 6. R166b · 用户复看后的一轮修正（同日晚）

用户反馈"顶部导航我认为还是有问题"。复看后确认问题不在版本切换本身，而在**它被放在了品牌与章节之间**，把顶栏的分组关系压平了。

| # | 问题（改前实测，1440） | 修法 | 改后实测 |
| --- | --- | --- | --- |
| 1 | 版本按钮占 191–339，**章节 tab 被顶到 355**（原 197），"品牌区 → 导航区"之间插进一个低频元信息 | 整块移到 `.topnav__tools` 最左，顺序变成 `version · ⋯ · Open room`；菜单改 `right:0` 对齐 | 章节回到 **205**；tools 起 1081，version 1081–1230、⋯ 1250–1282、CTA 1294–1416 |
| 2 | `.topnav__bar` 在 ≥761 是 `gap: space-16`，**品牌与章节只隔 16**，两块粘在一起 | `gap: var(--space-24)` | 品牌尾 181 → 章节 205，**24** |
| 3 | `.topnav__tools{gap: space-8}`，**右侧三项各只隔 8**，版本/设置/CTA 挤成一坨 | 组内 `space-12`；版本再 `margin-right: space-8`（组间 20） | version↔⋯ **20**、⋯↔CTA **12** |
| 4 | 移动端与断点 | 不变 | 1024/390 版本仍隐藏，⋯ 里 Legacy site 兜底；四断点 `scrollWidth == innerWidth`，无溢出 |

移动 DOM 时踩了一个坑并已修正：第一次用字符串删除（缩进前缀多了一层空格）没匹配上，导致 `.nav-version` **被复制成两份**（brand 后 197–346 + tools 里 1097–1246），章节被推到 362。按「brand 之后、chapters 之前」定位清理后只剩一份，`grep -c 'class="nav-version"'` = 1。

门禁：`sync --check` PASS；`preflight` **PASS 11/11**。

### 仍未解决的顶栏项（不在本轮范围，列出来待拍板）

1. **390 下 Open room 整颗消失**，只剩 `⋯`；R129 W3 的结论是"收到更多菜单，别直接删功能"，尚未落。
2. **390 下章节只剩 `fnd` / `cmp`**（两个 54 宽 tab），文字读不懂；R129 W3 提的"换成章节图标按钮 + 48 命中区"未落。
3. **1024–1279 看不到当前版本**（切换器隐藏），只能从 ⋯ 进旧版，属于信息缺失而非功能缺失。
4. **顶栏可交互节点现在是 6 个**（brand / Foundations / Components / version / ⋯ / Open room），R147 账本记的是 5，需要更新账。

## R166c · 顶栏图标合规复核（2026-12-21）

用户问"你的这些 icon 不是我们规范规定的 icon 样式吧？"，据此按 `design-system/spec/design-spec.md` §4.0 逐条复查，确认前一轮确实有 3 处不合规，已改。

**规范原文（口径）**：唯一来源 `icons/pixelarticons/`（MIT），24×24 网格、2px 块、`currentColor`、按 16 / 24 / 48 整数落点、`shape-rendering: crispEdges`；默认取 base 变体，`-sharp` 只在源无 base 时使用且必须登记；**禁止自绘 path、禁止混第二套字形、找不到合适图标就不加那颗钮、不画替代形状**；注册表 28 个（25 base + 3 sharp）。

| # | 不合规项 | 位置 · 实测 | 判断 | 处理 |
| --- | --- | --- | --- | --- |
| 1 | 版本按钮的 caret 用 `chevron-right` + `rotate(90deg)` | `.nav-version__caret`，16×16 | 属"替代形状"：`chevron-right` 登记用途是"列表行右向入口"，顶栏下拉指示不在位置映射表内；旋转后 2px 横向块变竖向碎块，与旁边图标不同粒度 | **撤掉**，版本按钮不带箭头 |
| 2 | `⋯` 用字符当图标 | `.nav-more` | 字符不是图标 | 先试 `more-horizontal`（jsdelivr 取到源 SVG、入 `icons/pixelarticons/`、登记、重建 29 个）；**实测 16px 落点下三点碎成空心环 `◌◌◌`**，2px 块已不成块 → 撤销该图标（删源、名单回 28 个），改用表内已登记 `monitor`，`title="Appearance, language and export"` |
| 3 | 两处 `✕` 字符 | `#workpreview-close` / `#worktoc-close` | 同上 | 换 `close`；**toc 那条是 `toc.innerHTML` 模板生成的，兜底 hydration 在 4241 行早已跑完** → 模板里必须直接 `${mhIcon('close')}`，写 `data-icon` 不会生效 |

同时 `link` 项：`.brand__mark` 此前无圆角（28×28 直角），与 §4.4「角部只有一个来源：`border-radius`」冲突，补 `var(--radius-8)`。

**改后实测**：`#worktoc-close svg` / `#workpreview-close svg` / `.nav-more svg` 均存在；`.nav-more .glyph svg` **16×16**、`shape-rendering: crispedges`、无溢出（按钮 32×32 @x1250）；`.topnav button` 与 `.panel__close` 内**纯字符标签 0 个**；注册表仍 **28 个**（25 base + 3 sharp），`more-horizontal` 已从名单与 spec 表移除。

**门禁**：`preflight` **PASS 11/11**。首跑 `check-ui` 报 `[UI-07] 探针无返回` 2 error，单跑 `check-ui` 为 0 error、复跑 preflight 全绿 —— 并行会话正在写 `storybook-ui.html` 时探针取不到页面，属瞬时失败，非本次改动。

**仍未解决**：`monitor` 只覆盖菜单首项 Appearance，Language / Export / Legacy 靠 `title` 补足语义；规范里没有"设置/更多"类图标，若后续要更贴切，得先在 `icons/pixelarticons/` 补源并在 spec 表登记。

## R166d · 顶栏七条遗留收口（2026-12-21）

用户追问"顶部导航相关的，你确定都改好了吗？"——**没有**。按六断点实测（1440/1280/1024/900/768/390）逐条量，查出 4 条真问题，已改；2 条属既有设计取舍，1 条仍待拍板。

| # | 问题（改前实测） | 判断 | 处理 · 改后实测 |
| --- | --- | --- | --- |
| 1 | 390 下 `Open room` **整颗消失**（`@media(max-width:760px){.nav-open{display:none}}`，功能直接删掉） | 真问题：违反 R129 W3「收进更多菜单，别删功能」 | ⋯ 菜单加 `.menu__item--openroom`（`home` 图标 + `Workbench` 提示），`≤760` 显示。390 菜单现 5 项，`Open room` 可见 |
| 2 | `.nav-more` 32×32、`.nav-version__btn` 高 28，**命中区只有视觉尺寸** | 真问题：违反 §4.0.1「命中区由 `::after` 撑到 `--size-target`」 | 两者加 `::after`（同 `.btn::after` 口径）。实测 `::after` 48×48 / 高 48 |
| 3 | 1024–1279 **看不到当前版本**（`@media(max-width:1279px)` + `@media(max-width:1180px)` 两条叠加隐藏） | 真问题：1024 时 tools 起 818、章节止 489，中间空 **329px**，纯属保守估算 | 删 1180 那条、1279 改 1023。1024 现显示 `v1.0`（sep/date 由既有 1180 规则收起），`gap` 到章节 **283** |
| 4 | 修 #3 时踩坑：替换 `@media(max-width:1180px){…}` 丢了闭合 `}`，**把 `.app-drawer` 等后续规则全吞进 media 块** | 严重回归：1440 `scrollWidth` 变 1800、章节撑到 1045 | 整条空 media 删除，`brace balance 0`，`.app-drawer` 回 `fixed`，四断点 `scrollWidth == innerWidth` |
| 5 | 1024 版本号被压成 42px（flex 收缩） | 真问题：文字会被截 | `.nav-version` / `.nav-version__btn` 加 `flex:none;white-space:nowrap`；42px 是 `v1.0` 本身（日期按既有断点收起），非截断 |

**判定为设计取舍、不改**：390 品牌收成 `MH`、章节收成 `Fnd` / `Cmp`（`nav-full` / `nav-short` 双 span 是既有响应式方案，不是回归）；≤1023 版本号收起（已由 ⋯ 里 `Legacy site` 兜住旧版入口）。

**仍待拍板**：`Fnd` / `Cmp` 在 390 的可读性（R129 W3 提的「换章节图标按钮 + 48 命中区」未落）；⋯ 菜单里 `Open room` 与 `Legacy site` 两项都是"离开本站"，是否该合并成一个「More」分区。

**验证**：七断点 `scrollWidth == innerWidth`；`.app-drawer` position 全断点 `fixed`；键盘 Enter/ArrowDown/Esc 正常（真实 `Input.dispatchKeyEvent` 验证：ArrowDown 进菜单首项、Esc 关闭并回 `nav-more`，`aria-expanded` 同步）。`preflight` **PASS 11/11**。

## R166e · 评审通知回到导航（2026-12-21）

用户："评审通知呢？你还是没有放进去啊？"——确实没做。`House 简约 UI · 待评审` 这张卡从 R147-T1 起一直在**文档页脚** `.docfoot__notice`，我在前面几轮顶栏返工里都没把它放回导航。

**与 R147 的关系（要先说清）**：R147 的结论是"通知退出一级导航"，理由是当年把整张带 4 条边框的通知卡塞进顶栏，顶栏变成 14 节点 / 6 边框 / 7 层。这次不是回退那条结论，而是换形态：**入口（32 按钮）+ 8×8 待办点 + popover 卡片**，顶栏只多 1 个节点、0 条边框。

| 项 | 值 |
| --- | --- |
| 按钮 | `.nav-review__btn` 32×32，`info-box-sharp`（表内已登记），`::after` 命中区 **48** |
| 待办点 | 8×8 `var(--space-8)`、`--radius-2`、`--color-action-primary`，`right:1px/top:1px` 压在图标外角 |
| popover | `.nav-review__menu` 300 宽、`right:0`、`top:calc(100% + var(--space-16))`，`padding: var(--space-16)`；内容=原页脚那段（Notice · Review / House 简约 UI · 待评审 / 描述 / 打开工作台） |
| 开合 | 点开合、点外关、Esc 关并回按钮；**不用 `role=menu`**（内容是卡片不是选项），只维护 `aria-expanded` |
| ≤760 | 按钮隐藏，内容进 ⋯ 菜单 `.menu__item--review`（`Review · House UI` / `1`），与 `Open room`、`Legacy site` 同一套兜底 |
| 去重 | 页脚 `.docfoot` 整块删除（R151 曾把"同一条通知同时出现在顶栏与页脚"记为问题）；`docH` 1440 **12,517 → 12,259** |

**五断点实测（tools 内从左到右）**

| 断点 | version | review | ⋯ | Open room | `scrollWidth/innerWidth` |
| --- | --- | --- | --- | --- | --- |
| 1440 | 1050（136） | 1206（32） | 1250 | 1294（122） | 1440/1440 |
| 1024 | 728（42，只留 v1.0） | 790 | 834 | 878（122） | 1024/1024 |
| 900 | — | 756 | 800 | 844（32，图标） | 900/900 |
| 760 | — | 进 ⋯ | 704 | 进 ⋯ | 760/760 |
| 390 | — | 进 ⋯ | 334 | 进 ⋯ | 390/390 |

**踩坑 2 次**

1. 写 `@media (max-width:760px){.menu__item--review{display:flex};.nav-review{display:none}}`——两条规则中间的分号让后一条被整个丢弃，390 下按钮没隐藏、与章节 `chEnd 324` 撞到 `x290`。拆成两条 `@media` 后正常。
2. 首版图标用 `flag`，旗面偏左上，8×8 点落在右上空白处，读成"悬空的紫方块"；换 `info-box-sharp`（实心方框）后，点贴在角上才读成角标。

**门禁**：`preflight` **PASS 11/11**。

## R166f · 三块浮层互斥（2026-12-21）

用户截图：**版本菜单、⋯ 菜单、评审 popover 同时打开**，三块在顶栏右侧叠成一团，互相遮挡。原因是三块各自独立 toggle，谁也不知道还有谁开着。

**修法**：加一段 capture 阶段的互斥脚本（`R166f`），在按钮自己的 toggle 之前先把另外两块关掉。

- 捕获 `click`：命中 `#version-btn` / `#nav-more` / `#review-btn` 任一，关闭另外两个菜单并同步 `aria-expanded="false"`。
- 捕获 `ArrowDown` / `Enter` / `Space`：键盘打开时同样互斥。
- 直接改 `hidden` 属性是安全的：三块脚本都以 `menu.hidden` 判断状态，不会脏。

**实测**（点序列 → 打开状态 `ver / nav / rev`）：

| 操作 | 结果 |
| --- | --- |
| 点版本 | `true / false / false` |
| 点 ⋯ | `false / true / false` |
| 点评审 | `false / false / true` |
| 版本 → 评审 | `false / false / true` |
| ⋯ → 版本 | `true / false / false` |

`aria-expanded` 三枚每次同步，无残留。`preflight` **PASS 11/11**。
