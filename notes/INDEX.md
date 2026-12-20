# notes/ 工单索引

**为什么有这份文件**：2026-12-20 当天有两条会话并行在同一工作树施工，各自从 R110 起编号，同一天撞了 **10 组、21 份**工单。自本文件起，编号唯一，状态只此一份。

**2026-12-20 重排**：旧账本里 4 项（R118b 的 §三、R121 全部、R123 提案 B、R119 的 z-index / 60ms）已在并行线落码但状态没改，照旧单施工会重复改同一处。本轮按**实测**重写状态表，只留真开口（见「当前待办总表」）。旧版备份 `/tmp/INDEX.before-r125.md`。

## 规则

1. **一个编号一份工单**。同日同号多份，按落盘时间加 `a` / `b` / `c`，文件头写 `> 编号：R110a`，H1 与文件名同号。
2. **新建前先查本索引**：取「领号板」的当前号再 +1，领不到就等，不新开号、不复用空号。
3. **文件名**：`R<号><后缀>-<英文主题>.md`；一单一事，两个主题拆两份。
4. **状态只能五种**：`待执行` / `施工中` / `已落码` / `已验收` / `撤回`·`被 R### 取代`；档期状态（待决 / 部分落码）写在同一行备注里。
5. **验收通过不删文件**，改状态即可；只有 `house.md` / `storybook.md` 按脚本要求处理。
6. 历史文档（`daily/`、旧工单正文）里的裸编号按末尾「旧号映射」理解，不回改历史正文。
7. **状态以实测为准**：写 `待执行` 前必须用选择器或计数验一遍（`getComputedStyle` / `el.matches` / `grep`），不许照抄上一版索引。

## 领号板

- **下一个可用号：R145**（R135 = 非颜色 token 补语义层，待执行；R134 = 17 类组件优先改好，P0 已落码；R133 = Tab 六态 + 去下划线 + 材质，已落码；R132 = 文档站收敛 pass，已落码；R131 = 目录三级默认收起，已落码；R130 = 线/影规范 v4 + UI-28 门禁，已落码；R129 = hero 对位 + 顶栏工单，待施工；R128 = 影/线/材质/工具条批量落码，已落码）。
  `R127 → 点阵 meter 收小（本线，已落码）`
  `R128 → 影 A2 + 章节去线 + §4.5/4.6 + R117 三项 + D1（本线，已落码）`
  `R129 → hero 对位 + 顶栏 1440/375（本线，待施工 · R129-hero-and-nav.md）`
  `R131 → 线套线清理（本线，已落码）`
  `R133 → Tab 六态 + 去下划线 + 材质（本线，已落码 · R133-tab-states.md；原 R132，撞号已改）`
  `R130 → 线/影规范 v4 + check-elevation UI-28（本线，已落码 · R130-line-shadow-spec.md）`
  `R131 → 目录三级默认收起（本线，已落码 · R131-toc-collapse.md）`
  `R132 → 文档站收敛 pass：卡片家具去盒子（本线，已落码 · R132-quiet-pass.md）`
  `R134 → 17 类组件优先改好（本线，P0 + 六项待决已落码 · R134-component-pass.md）`
  `R136 → 文档站版本切换 Current / Legacy（本线，待执行 · R136-version-switch.md）`
  `R137 → 导航与目录可用性（本线，已落码 · R137-nav-toc-usability.md · 证据 preview/p4/r137-nav-toc.png）`
  `R138 → R133 顶栏落码追溯（违规补单，待 Designer 定稿 · R138-traceback-r133-nav.md）`
  `R139 → Preview 统一协议（本线，A 段已落码、B 段待 §7 拍板 · R139-preview-unification.md · 证据 preview/p4/r139-preview-a.png）`
  `R140 → 整站冷启动（本线，已落码 · 待 R141 重做 · 证据 /tmp/boot3_still.png）`
  `R144 → 批 1 施工单：R142 M1+M2 · R141 关站 · R139 B 段（待放行 · R144-batch1-execution.md）`
  `R143 → 全站盘账与优先级：完成 8 / 未完成 13 / 三批排期 / 提交切 4（R143-roadmap-audit.md）`
  `R142 → 整站变干净：M1 文案压到 3 段 / M2 12px 退回标注 / M3 字距 1 套 / M4 拆组 / M5 圆角 3 档 / M6 去 inset 环 / M7 右栏收起（待选 · R142-site-cleanup.md）`
  `R141 → 冷启动页重做：先 C 线框窗、再 A 像素房间（待 Designer 选方向 · R141-cold-start-redesign.md）`
  `R135 → 非颜色 token 补语义层（本线，待执行 · R135-token-semantic-layer.md）`
- 并行会话领号前在下一行登记：`R125 → 材质规范 v3（本线，已落码 · `R125-material-spec-v3.md`）
R126 → 行语法统一（本线，已落码 · `R126-row-syntax.md`）`。

## 当前待办总表（按「改一处影响多大」排 · 2026-12-20 实测）

> 只列**还没做**的。做过的见末尾「已消账」，不要重开。

### P0 · 规范与代码已经对不上 —— **已由 R125 落码（2026-12-20），不再列**

`material-spec.md` 已升 v3：E1/E3 去掉「+ 1px `line-2`」结构线（改为「线与影二选一 + 四种例外」）、新增 §2.1 线预算、Field 从凹槽档摘出、§5「已下线」补一行。零 CSS 改动。详见 `R125-material-spec-v3.md`。

**M2 的事实更正**：`.nav-help` 是 `<div role="tooltip">`（`storybook-ui.html:1400`），**不是按钮**；触发器 `<a class="nav-export">` 实测 `border 0` / `box-shadow none`。所以「按钮挂影」这条规则从未被违反，问题只在规范没说「面板层按 E3 看」，v3 已补。

### P1 · 影减重 + R117 工具条 —— **已由 R128 落码（2026-12-20）**

| 项 | 落成值（实测） | 验收 |
| --- | --- | --- |
| 昼 `--shadow-card` | `0 1px 2px ink 6% + 0 10px 40px ink 5%`（R123 提案 A2） | 最外 blur **40px**、总不透明度 **11%** ✅ |
| 昼 `--shadow-raised` | `0 8px 24px ink 10%` | 单层、无第二投影 ✅ |
| 夜 `--shadow-card` | `0 0 0 1px color-mix(--line-2 45%)`，无影 | 除该环外 `box-shadow` 只剩 `rest` ✅ |
| R117 §7 板外线 | **inset 环不占布局**：昼 `line-3`、夜 `chrome-line`（真 border 吃 2px，48 命中区会变 46，实测后回滚） | 白板对浅墙 **3.37:1**、板仍 56×190、钮仍 48 ✅ |
| R117 §9 `:active` | `.tools button:not(.btn):active>*{transform:scale(.96)}` | 无 `translateY` 残留 ✅ |
| R117 §6 分隔 | 复用既有 `inset 0 -1px 0 var(--line-1)`，未加第二条线 | 单线 ✅ |
| R117 **十项全落** | §1 图标已无 `crispEdges`（仅 `me__avatar` 像素头像保留，属像素资产）；≤380 板 44 / 图标 20 在 `@media (max-width:380px)` | 见 R117 行 |

### P2 · 已定案（2026-12-20，用户授权按推荐决定）

| # | 结论 | 落点 |
| --- | --- | --- |
| D1 | **去 `design system`**：`.brand__meta{display:none}`，DOM 与 i18n JS 不动，回滚删一行 | `storybook-ui.html:96` / `index.html:97` |
| D2 | 375 顶栏转 **R129 W3**（章节只剩 28px 宽、Export 整颗消失、语言挤成 `en 中`） | `notes/R129-hero-and-nav.md` |
| D3 | **删 `--tex-glass`**，留一行下线注释；消费方 0 处 | `tokens.css`（原 :62） |
| D4 | `data-dock` **保持默认关**，面板里给开关，不改 | `house-app.html` |

### P3 · 小尾巴 —— **S1 / S2 已并入 R126 落码（2026-12-20）**

| 项 | 状态 |
| --- | --- |
| S1 `.stat-demo` 18px | 已改 `var(--space-20)` |
| S2 R122 注释写死色值 | 已改指 token 名 |
| S3 UI-27 门禁 | 已完成（14:50 并入 preflight，7 项） |

### P3′ · 旧表（留档）

| 项 | 事实 | 落点 | 改法 |
| --- | --- | --- | --- |
| S1 | `.stat-demo` 上边距 18px 裸值，而 `--space-20` 已在 `tokens.css:71` | `storybook-ui.html` / `index.html` | 18 → `var(--space-20)`（2px 差可忽略；若要整帧 0 差则新增 `--space-18`） |
| S2 | R122 注释写「昼 `#F2F1F5`」，实际 token `--hero-reveal-field: var(--color-sand-50)` = `#FBF8EF` | `storybook-ui.html:2886` | 注释只写 token 名，不写死值 |
| S3 | 圆角漏挂已全清，但**没有门禁**挡复发 → **已完成（14:50）** | `tools/check-surface-radius.mjs`（新）+ `preflight.mjs:15` | 已建 UI-27 并直接升 **error**：实测两页（`index.html` / `storybook-ui.html`）0 命中，warn 档等于没人看。白名单补 `.worktoc__group-head`（sticky 贴顶遮罩，圆角会漏出下层文字）。已并入 preflight，**6 项 → 7 项** |

### 已消账（照旧单会重复改，别再列）

| 旧单条目 | 实测证据 |
| --- | --- |
| R121 七类圆角（色阶 chip / tags / fold / 按钮 / motion-tier / swatch / ramp） | 现全挂：`.role-swatch::before` **6px**（21 个）、`.edge-tags span` 6、`.light-tags span` 6、`details.fold>summary` 8、`.fold-mark` 6、`.card-copy button` 10、`.motion-tier` 8、`.swatch i` 10、`.ramp-family i` 6 |
| R123 提案 B 线收敛 | `.say--hard` / `.chapter-subhead` / `.card-copy button` 均 `border-top-width:0`；页面 border 元素 97 → **58**；线影同体的 `.nav-help` 已只留影 |
| R118b §二 6 项 + §三 6 项 | 回执 §五：tab 计数删、品牌单行、nav-ink 92.4 贴字、Export 96（B 方案）、flag 24 + 未读点、版本号 1280 以下退场、TOC 短名、z-index token、`--motion-delay-1`、`chapter-subhead` 32 |
| R119 的 z-index 五档 + `60ms` | 已进 `tokens.css`（`--z-nav/popover/scrim/sheet/drawer`、`--motion-delay-1`），R118b §三-9/10 落的 |
| R124 列表 + 目录 | 目录零截断（`over:[]`）、三级靠字号分层、当前项只留 pill、组头吸顶、菜单去 2px 下划线 |
| R117 十项里的 §2–§5、§8 | 六点把手 48×32、`gap 2`、板 56×190、三钮 `aria-pressed`、选中 14% 紫 + 1px `line-accent` |
| R131 线套线 6 处 | `.menu`（昼）与 `.notice` 不再挂影、`.menu__cancel` 改 sunken 面、`.badge` 改 sunken + `edge-inner`、`.tabbar[data-variant=minimal]` 影回 `--shadow-rest`、`.bubble` 删影、`nav-help` 删死 border；UI-28 新增 E5（静态扫同规则「实体边 + 非 inset 影」），0 warn |
| P0 · 材质规范 E1/E3 与代码矛盾（M1 + M2） | R125 升 v3：E1/E3 不再要求 1px 结构线、新增 §2.1 线预算（轮廓 3 / 分界缝 7）；M2 前提本身错误——`nav-help` 是 `div role=tooltip` 不是按钮 |

## 现行工单（状态以此为准）

| 编号 | 文件 | 主题 | 状态 | 余项 / 下一步 |
| --- | --- | --- | --- | --- |
| R101a | `R101a-depixel-shell.md` | 外壳去像素化迁移规划 | 已验收（P1 tokens） | 转 R101b / R102 |
| R101b | `R101b-p2-atoms.md` | P2 原子组件重设计（提案） | 待决 | OPEN-1…6（OPEN-6 已被 R112b 推翻） |
| R102 | `R102-atoms-p2-workorder.md` | P2 原子施工单 | 已落码 | 与 R109 / R112 对齐 |
| R103 | `R103-containers.md` | P2 容器 / 浮层 / 导航组 | 待决 | OPEN-7…10 |
| R104 | `R104-day-palette.md` | Day 配色诊断与计算 | 已落码 | OPEN-11…14 仅存档 |
| R105 | `R105-day-w1-workorder.md` | Day 近白配色 W1 | 已落码 | — |
| R106a | `R106a-alert-empty.md` | Alert + Empty（提案） | 被 R108 取代 | — |
| R106b | `R106b-tweaks-ui.md` | Tweaks 页套回设计系统 | 已落码 | — |
| R106c | `R106c-tweaks-ui-fragment.md` | Tweaks 窗口高度裁切 | 被 R106b 取代 | 仅存档 |
| R107 | `R107-ticket-audit.md` | 工单盘点（12-20 上午） | 历史 | 被本文件取代 |
| R108 | `R108-alert-empty-closeout.md` | Alert / Empty 收口 | 已落码 | — |
| R109 | `R109-button-levels.md` | 按钮材质统一 + 语义四级 | 已落码 · 未提交 | — |
| R110a | `R110a-home-shell.md` | 主页外壳去像素化 | 部分被 R112b 取代 | 余项见 R112b |
| R110b | `R110b-day-white.md` | 昼底提亮：白底 + 柔影 | 已落码 | — |
| R111a | `R111a-button-layout.md` | 顶栏 Export 收进按钮规范 | 已落码 | — |
| R111b | `R111b-floor-pool.md` | 清地板杂光 | 已落码 | — |
| R112a | `R112a-containers-radius.md` | 容器 / 卡 / 列表收圆角 W1 | 已落码 | — |
| R112b | `R112b-chrome-surface.md` | Chrome 表面五键 + Day 底栏翻白 | 已落码 | — |
| R113a | `R113a-dm-sans.md` | 正文改 DM Sans | **撤回**（用户叫停） | 字体已回退 |
| R113b | `R113b-gate-baseline.md` | 门禁基线复位 | 已落码 | — |
| R114a | `R114a-font-roles.md` | 字体语义角色 | 已落码 | — |
| R114b | `R114b-topnav.md` | 顶栏设计 + 昼夜切换 | 已落码 | — |
| R114c | `R114c-radius-and-card.md` | 圆角字面值清零 + Day 卡影 | 已落码 | 页面层漏挂另立 R121 |
| R115a | `R115a-containers-nav.md` | 容器与导航收口 | 已落码 | — |
| R115b | `R115b-hero-alignment.md` | Hero 昼夜底图对位 | 已落码 | — |
| R116a | `R116a-meter-matrix.md` | Meter 点阵 3×20 | 已落码 | — |
| R116b | `R116b-acceptance-closeout.md` | 线规范 35 处 + 16 条 UI | 已落码 | OPEN-31 未决 |
| R117 | `R117-toolrail.md` | 右侧工具条规范化 | **已落码** | §1–§10 全落（R128 + 并行线）；`me__avatar` 的 `crispEdges` 是像素资产，不算工具条图标 |
| R118a | `R118a-hero-day-recolor.md` | Hero 昼图用夜图重配 | 已落码 | — |
| R118b | `R118b-shell-and-nav.md` | 外壳收口 + 顶栏优化 | **已落码** | D1 已落（R128）；D2 375 遗留转 R129 W3 |
| R119 | `R119-token-audit.md` | Token 审计 | 部分落码 | 剩 S1；`#fff` 只在注释 |
| R120 | `R120-material-elevation.md` | 材质与投影规范 v2 | 已落码 | 两处矛盾已由 R125 升 v3 解决 |
| R121 | `R121-radius-audit.md` | 圆角漏挂审计 | **已落码**（7 类全挂） | 无（门禁 S3 已 14:50 完成，见该单 §八 回执） |
| R122 | `R122-hero-reveal-field.md` | hero 出场底面 | 已落码 · 并行线 | 注释色名不一致 → S2 |
| R123 | `R123-lines-and-shadow.md` | 线收敛 + 影减重 | 提案 B **已落码**；提案 A 待决 | 影阶梯见 P1 |
| R124 | `R124-list-and-toc.md` | 列表 + 目录样式 | 已落码 | 目录零截断；日报 `daily/2026-12-20.md` |
| R125 | `R125-material-spec-v3.md` | 材质规范 v3（线与影二选一 + 线预算） | **已落码** | border 实测口径 **9**（R126 复查，chapter 顶无通栏缝） |
| R126 | `R126-row-syntax.md` | 行语法统一：一套语言两档密度 | **已落码** | OPEN-10 定案删 4px 左条；菜单不降 32（命中区 8px 重叠）；S1/S2 一并完成 |
| R127 | — | 点阵 meter 收小（12/40 → 8/28） | **已落码** | 行高只有 `--space-8` 可用，`--space-6` 不存在 |
| R128 | — | 影 A2 + 章节去通栏线 + §4.5/§4.6 + `--tex-glass` 删除 + R117 三项 + D1 | **已落码** | 门禁 `preflight` PASS 9/9（含 elevation UI-28 warn 级） |
| R129 | `R129-hero-and-nav.md` | hero 物品对位 + 顶栏 1440/375 + §10 ≤380 阶梯 | **待执行** | W1 hero `oy=(h-dh)/2` 与 `object-position:100%` 不一致（差 112px） |
| R131 | — | 线套线清理：menu / cancel / notice / badge / tabbar-minimal / bubble；UI-28 补 E5 规则级检查 | **已落码** | 线影同体归零；门禁 `preflight` 9/9 PASS |
| R133 | `R133-tab-states.md` | Tab 去下划线 + 六态对齐按钮 + 加材质（轨道凹槽 / 滑块凸起） | **已落码** | 推翻 §4.1.1「裸文字 + 底线」；下划线 **4 处**（`:1256` hover 文字／`:1316` 1px 基线／`:1331` 2px 底线／`nav-ink`）全删；一级改 40 胶囊（UI-27 硬约束）；preflight 9/9 |
| R130 | `R130-line-shadow-spec.md` | 线/影规范 v4（判定 + 落码 + UI-28 门禁） | **已落码** | 门禁 preflight 9/9；UI-28 现 warn 级，稳定两轮后升 error；余项见该单 §五 |
| R131 | `R131-toc-collapse.md` | 目录三级默认收起（章→组→条目，条目收进 `<details>`） | **已落码** | 首屏 9 组全收；滚动后当前项所在组自动展开；用户手动收起不被强开 |
| R132 | `R132-quiet-pass.md` | 整站收敛：kicker 去药丸、折叠行按行语法、role/token 标签去 chip、Tokens 按钮转 ghost、章节间距 40→56 | **已落码** | 小色块 65→2（仅剩样本自身）；preflight 9/9 PASS |
| R134 | `R134-component-pass.md` | 17 类组件四问收口：P0 四处（对话框线影 / 工具条紫边 / 空点染紫 / 抽屉上沿线）+ 六项待决判定 | **P0 已落码** | alert-dialog 昼只影夜只线；meter 空点 `ink 14%`（surface-sunken 实测 1.05:1 读不出）；stat low 换 warning（700 是空操作，computed 400）；field focus 改单框；toggle 补 hover/按下；preflight 9/9 |
| R135 | `R135-token-semantic-layer.md` | 非颜色 token 补语义层：间距 / 圆角 / 尺寸 / 线 / 行密度分层，页面只认语义角色键 | **待执行** | A 段零视觉差加键与单向别名；B 段分批收口消费方；优先级 间距 > 圆角 > 尺寸 > 线/行密度 |
| R141 | `R141-cold-start-redesign.md` | 冷启动页重做：现状 7 项丑陋判据 + A 像素房间 / B 纯排版 / C 线框窗 | **待选方向** | 现状 = 匿名紫块 + 一截虚线；品牌色占画布 3.3%（目标 ≤2%）；快链路单帧闪块 |
| R142 | `R142-site-cleanup.md` | 整站变干净：7 条候选方法 + 执行顺序 + 8 条可测断言 | **待选** | 15,707px／33 卡／12px 占 55%／171 行卡内说明／6 档圆角／4 套字距；乱在文案与微字，不在面与色 |
| R143 | `R143-roadmap-audit.md` | 全站盘账：已结案 8 · 回炉 2 · 只出单 6 · 老单挂起 5 · 新发现 2；P0–P3 与三批排期 | **待放行** | P0 = R142 M1+M2（15,707→≈11,000）· R141 关站 · R139 B 段；工作树 16 改 5 新待按线切 4 提交 |
| R144 | `R144-batch1-execution.md` | 批 1 施工单：R142 M1+M2（文案 3 行 + 12px 退回标注）· R141 整站层临时关闭 · R139 B 段 Preview 收口 | **待放行** | 只碰 `storybook-ui.html`（+`i18n/messages.js`）；验收 docH ≤11,500、say+lead ≤80、12px ≤35%、每卡 1 源 |

## 待决 OPEN 汇总

| # | 问题 | 默认建议 | 归属 |
| --- | --- | --- | --- |
| OPEN-1 | Field 文字 16 还是 14 | B：14 | R101b |
| OPEN-2 | 大面噪点 | B：不加 | R101b |
| OPEN-3 | Primary 投影 | A：带 `--shadow-raised` | R101b |
| OPEN-4 | sm(32) 按钮圆角 10 还是 8 | A：10 | R101b |
| OPEN-5 | tab-add 圆角 14 还是 12 | A：14 | R101b |
| OPEN-6 | 底栏 / 覆盖件恒暗玻璃 | **已被 R112b 推翻**，待改结论 | R101b |
| OPEN-7 | Card hover 是否抬影 | A：抬到 raised | R103 |
| OPEN-8 | Sheet 上圆角 20 还是 16 | A：20 | R103 |
| OPEN-9 | Empty 图标座 48 / r12 / 10% 紫底 | A | R103 |
| OPEN-10 | List 选中：紫底 + 内环 vs 左竖条 | A（现为紫底 + 4px 左条） | R103 |
| OPEN-11…14 | Day 底 / `action-secondary` 拆分 / `minimal` 主题 / warning 色阶 | 已由 R105 落地，条目存档 | R104 |
| OPEN-31 | `.slider` 拖动态缺「填色面内环」线键 | 待提案 | R116b |
| OPEN-32 | Export 尾随 ⓘ | **已落 B**（宽 96） | R118b |
| **D1–D4** | 品牌宽度 / 375 顶栏 / `--tex-glass` / `data-dock` 默认 | 见 P2 表 | — |

## 历史工单（12-20 之前）

| 编号 | 文件 | 主题 | 状态 |
| --- | --- | --- | --- |
| R91 | `R91.md` | 旧描边 token 迁移 | 历史 · 已验收 |
| R92 | `R92-tweaks-preset-cards.md` | tweaks 预设色卡 | 历史 · 已验收 |
| R93 | `R93.md` | room html 硬编码体检 | 历史 · 已验收 |
| R94 | `R94.md` | Memories 图标与字号比例 | 历史 · 已验收 |
| R95 | `R95.md` | Memories 文案大小写 + sheet 组标题轴心 | 历史 · 已验收 |
| R96 | `R96.md` | Memories「add a memory」入口 | 历史 · 已验收 |
| R97 | `R97.md` | tweaks 全量收口 + 导出配色 | 历史 · 已验收 |
| R98 | `R98.md` | room html 全量对齐设计系统 | 历史 · 已验收 |
| R99 | `R99.md` | 门禁清账 14 项历史 FAIL | 历史 · 已验收 |
| R100 | `R100.md` | room html 音效设计 | 历史 · 已验收 |

## 旧号映射（历史正文里的裸号）

`R110` → R110a + R110b ｜ `R111` → R111a + R111b ｜ `R112` → R112a + R112b ｜ `R113` → R113a + R113b ｜
`R114` → R114a + R114b + R114c ｜ `R115` → R115a + R115b ｜ `R116` → R116a + R116b ｜ `R118` → R118a + R118b ｜
`R101` → R101a + R101b ｜ `R106` → R106a + R106b（碎片 R106c）

指代原则：能确定主题就直接写别名（「R112b 的底栏翻白」）；不确定就写文件名。
