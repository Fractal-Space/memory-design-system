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

- **下一个可用号：R204** · R203 = Memory 陈列柜板块面 + 像素横向投影，**已落码** · R202a/R202b 归图标线（R200 = TabBar 规范同步：`[data-surface="chrome"]` 实心面退役、R194b 玻璃槽成唯一实现，规范补 §3.9「底栏玻璃槽」，**已落码**（产品/样张昼夜色值逐项全等，preflight 11/11）；（R199 = 柜腔凹陷感与隔板空间感，**已落码（A+ 档：去白厚框 + 连续凹腔 + 4px 实体板 + 板下影 + 每格竖隔）**；R198 = Memory 陈列物件可点击化：接触影 / hover / 铭牌升按钮，**已落码（并入 R199 落码）**）（R197 = 工单宏观调度单：20 条未闭环分 P0 地基/P1 口径拍板/P2 DS 收口/P3 App 落码，8 组冲突处置 + 双线顺序，**待执行（调度方案不改码）**；R196 = Me 页底色归位（`.me`/`.me__nav` 两行改 `surface-default`），**已落码**（ΔL\* 0.00→2.27/4.71，preflight 11/11）；R195 = Memory 页陈列意象深化单，**已落码**（弃场景截图，改 `paintMemo*` 源复用 + `memoArt` 2× 重放；柜体 12/8 壁厚 + 2px 承板 + 两行四件；首页 diff 0 字节）；R194 = DS 网格模型收口 B 案，**待施工**；R193 = House 收口复核，**已复核（零改码）**：双态 / 键盘 / 样张三件签收，812 档几何命中 674/768、700/568 档卡「舞台固定 812 vs 跟随视口」口径待拍板（另证 568 视口抽屉底部被切 28px）；R192 = DS 前置二件（.sheet 满高变体 + palette-grid.js），**待施工**；R191 = House APP 执行单，**A1–D 五段全落码**（A1/A2 本线，A3 与 R192 前置由并行线，B/C/D 复测通过；SS 8→5 open）；R190 = House APP 线 Designer 确认回执（B 段 data-size 变体 / A3 落 L3 / 裸 px 3 处 / 豁免三条），**已确认未改码**；R189 = 门禁探针 teardown 残留，**待施工**；R187 = 非注册表字形对象豁免边界收口：design-spec §4 补角色 SVG / 头像 sprite / loader 帧切 path / mask `#000` 四类豁免条款 + 门禁白名单，不拉进注册表，**待执行**；R186 = Playbook（L0）口径冲突登记，**C1 已修 · C2/C3 待拍板**（C1 曾把 C 线 `line-1/2/3` 错抄成「只用 `line-1`」，已回归原文并加引 `material-spec §2.1d`；C2 语义键 21/33/39 三数并存，「26 封顶」作废；C3 §8 清单 9 vs 实跑 11）；R182 = Token 语义层收口，**已落码**（11 处组件 + 4 处页面裸阶归 L2，补 scrim/shadow-ink/thumb/selected×3/action-strong·soft·soft-hover/text-on-strong·soft，UI-12 裸阶断言）；R181 = 材质分层转 flat 面差：段一已落码（S0 #F9F8FB / S2 昼 #F9F8FA·夜 #191326 / 昼卡影归零 / Field 面直取 sunken），段二归 R178 v8；R180b = 目录标题截断，已落码；R179b = 三栏轨道对齐，已落码；R179 = 材质 v8 规范条目 + 页底/两栏/Field/list/hover 全段落码，已落码；R183 = 窄屏三件（章节全称/贴底壳/标题间距），已落码；R178 = 材质规范横向对账，见本节；R177 = 房号底栏回归 data-tone="secondary"，已落码；R176 = APP 组件优先改清单，P1 三项 + P2-6 已落码（P2-4/P2-5 待拍板）；R175 = 全站线条收敛、撤卡内环 62→30，已落码；R174 = 列表用线口径收紧，已落码；R173 = 预览 inspector 复位块找回，已落码；R172 = Preview 间距 / auto layout 统一，已落码；R171 = 图标规范对账与补图收口，已落库；R135 = 非颜色 token 补语义层，**A 段 + B 段圆角/线已落码**（A1 间距密度 / A2 圆角角色 / A4 线角色 / A5 行密度；B 段已收圆角 33 处、线 30 处、间距关系型 22 处（gap 20 + dialog 内距 4），裸档引用 0；剩 63 处几何型 space-8 挂 OPEN-135-5，A3 尺寸并入 OPEN-135-2）；R134 = 17 类组件优先改好，P0 已落码；R133 = Tab 六态 + 去下划线 + 材质，已落码；R132 = 文档站收敛 pass，已落码；R131 = 目录三级默认收起，已落码；R130 = 线/影规范 v4 + UI-28 门禁，已落码；R129 = hero 对位 + 顶栏 1440/375 + ≤380 阶梯，已落码（W4/W5 本线落，W1 收口径，W2/W3 前序已满足）；R128 = 影/线/材质/工具条批量落码，已落码）。
  `R127 → 点阵 meter 收小（本线，已落码）`
  `R128 → 影 A2 + 章节去线 + §4.5/4.6 + R117 三项 + D1（本线，已落码）`
  `R129 → hero 对位 + 顶栏 1440/375 + ≤380 阶梯（已落码：W4 hero 375/320、W5 §4.7、W1 FALLBACK_Y→HANG；W2/W3 前序已满足 · R129-hero-and-nav.md）`
  `R131 → 线套线清理（本线，已落码）`
  `R133 → Tab 六态 + 去下划线 + 材质（本线，已落码 · R133-tab-states.md；原 R132，撞号已改）`
  `R130 → 线/影规范 v4 + check-elevation UI-28（本线，已落码 · R130-line-shadow-spec.md）`
  `R131 → 目录三级默认收起（本线，已落码 · R131-toc-collapse.md）`
  `R132 → 文档站收敛 pass：卡片家具去盒子（本线，已落码 · R132-quiet-pass.md）`
  `R134 → 17 类组件优先改好（本线，P0 + 六项待决已落码 · R134-component-pass.md）`
  `R136 → 文档站版本切换 Current / Legacy（本线，**已由 R166 落码** · R136-version-switch.md）`
  `R166 → 顶栏版本切换 + legacy-site 副本（本轮，已落码·已实测 · R166-nav-version-switch.md）`
  `R137 → 导航与目录可用性（本线，已落码 · R137-nav-toc-usability.md · 证据 preview/p4/r137-nav-toc.png）`
  `R138 → R133 顶栏落码追溯（违规补单，待 Designer 定稿 · R138-traceback-r133-nav.md）`
  `R139 → Preview 统一协议（本线 · A 段全落 + B3/B4/B5/B7 已达成；B1/B2/B6 拆 4 批，批 1（Input 6 接 `.pv`/`.pv-var`，57→56 源）已落码，批 2–4 待做 · R139-preview-unification.md §8 B 段盘点）`
  `R140 → 整站冷启动（本线，已落码 · 待 R141 重做 · 证据 /tmp/boot3_still.png）`
  `R149 → hero 物品对位（本线，已落码 · R146 N6）`
  `R150 → sync --check 门禁（已由并行线落码：preflight 9→10 项，实测 PASS 10/10）`
  `R151 → 文案废话审计（证据）`
  `R152 → 验收缺陷单（P0 已落码 · onerror 1→0、中英双轨并一套 · R152-defects.md · 证据 preview/p4/r152-i18n.png）`
  `R153 → 圆角 token 收口（已落码）`
  `R154 → 序号徽标改走 badge 组件（已落码，实测 tier-pill 0 残留）`
  `R155 → 右栏 Preview 消失（P0 · 已消账，2026-12-21 实测复核）`
  `R156 → 全局工单优先级板（实测，2026-12-21；P2 #5 inert / #6 关闭键改组件 / #7 标题 gap 已落码，见文末执行记录）`
  `R157 → Storybook 大效果优化建议（M1–M6，待拍板）`
  `R158 → 1440 抽屉化后主栏/卡宽失守（Preview「消失」真因，待拍板 A/B/C）`
  `R159 → 恢复 1440 常驻第三栏 200·720·424（施工单 · 并行线已落码 200·720·400 · 本线复核 8/9，宽 400 vs 424 待拍板 · 证据 preview/p4/r159-sticky.png）`
  `R148 → 执行者派单队列（R147 → R146 N3/N4 → R146 N7/右栏 → 停；批 2 待授权 · R148-executor-queue.md）`
  `R147 → IA 重整（本线，已落码 · 顶栏 8→4 簇、边框 5→0、可交互 10→5；目录 4→2 层、首屏条目 32→2 · R147-ia-nav-restructure.md · 证据 preview/p4/r147-ia.png）`
  `R146 → 站级急单（本线 · N2 目录并 R147 / N3 文案 35·12px 76%→32.9% / N4 21 卡 4 组 6-6-3-6 / N5+N6 已落码 / N7 右栏改抽屉 · main 700→1,148 已落码 · 证据 preview/p4/r146-n3n4.png、preview/p4/r146-n7.png）`
  `R145 → 策略变更：A 站级大效果优先 / B 只改 house-app 在用组件（已定 · R145-strategy-shift.md）`
  `R144 → 批 1 施工单：R142 M1+M2 · R141 关站 · R139 B 段（待放行 · R144-batch1-execution.md）`
  `R143 → 全站盘账与优先级：完成 8 / 未完成 13 / 三批排期 / 提交切 4（R143-roadmap-audit.md）`
  `R142 → 整站变干净：M1 文案压到 3 段 / M2 12px 退回标注 / M3 字距 1 套 / M4 拆组 / M5 圆角 3 档 / M6 去 inset 环 / M7 右栏收起（待选 · R142-site-cleanup.md）`
  `R141 → 冷启动页重做：先 C 线框窗、再 A 像素房间（待 Designer 选方向 · R141-cold-start-redesign.md）`
  `R135 → 非颜色 token 补语义层（A 段已落码 2026-12-21；B 段消费方收口待排 · R135-token-semantic-layer.md）`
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
| R101b | `R101b-p2-atoms.md` | P2 原子组件重设计（提案） | 待决 · 老提案待销账 | OPEN-1…6（OPEN-6 已被 R112b 推翻）；多数已被 R102/R109/R112b 落码覆盖，待逐条核对后关单 |
| R102 | `R102-atoms-p2-workorder.md` | P2 原子施工单 | 已落码 | 与 R109 / R112 对齐 |
| R103 | `R103-containers.md` | P2 容器 / 浮层 / 导航组 | 待决 · 老提案待销账 | OPEN-7…10；多数已被 R112b/R115a/R133/R134 覆盖，待逐条核对后关单 |
| R104 | `R104-day-palette.md` | Day 配色诊断与计算 | 已落码 | OPEN-11…14 仅存档 |
| R105 | `R105-day-w1-workorder.md` | Day 近白配色 W1 | 已落码 | — |
| R106a | `R106a-alert-empty.md` | Alert + Empty（提案） | 被 R108 取代 | — |
| R106b | `R106b-tweaks-ui.md` | Tweaks 页套回设计系统 | 已落码 · 12-21 再收口（§10–§17） | 未决：第 4 批结构（当前+评审版合组 / Theme 独立工具组 / 历史版折叠）、屏圆角是否加 24/28 档（需共享层）、简单版UI 的 Palette/Reset 是否真可切 |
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
| R119 | `R119-token-audit.md` | Token 审计 | 部分落码 · 残留并入 R135 | 待提案 4 项：1/2 已由 R118b 落码，剩 1 条 `18px → --space-20`（token 已存在）；`#fff` 仅注释不处理 |
| R120 | `R120-material-elevation.md` | 材质与投影规范 v2 | 已落码 | 两处矛盾已由 R125 升 v3 解决 |
| R121 | `R121-radius-audit.md` | 圆角漏挂审计 | **已落码**（7 类全挂） | 无（门禁 S3 已 14:50 完成，见该单 §八 回执） |
| R122 | `R122-hero-reveal-field.md` | hero 出场底面 | 已落码 · 并行线 | 注释色名不一致 → S2 |
| R123 | `R123-lines-and-shadow.md` | 线收敛 + 影减重 | 提案 B **已落码**；提案 A 待决 | 影阶梯见 P1 |
| R124 | `R124-list-and-toc.md` | 列表 + 目录样式 | 已落码 | 目录零截断；日报 `daily/2026-12-20.md` |
| R125 | `R125-material-spec-v3.md` | 材质规范 v3（线与影二选一 + 线预算） | **已落码** | border 实测口径 **9**（R126 复查，chapter 顶无通栏缝） |
| R126 | `R126-row-syntax.md` | 行语法统一：一套语言两档密度 | **已落码** | OPEN-10 定案删 4px 左条；菜单不降 32（命中区 8px 重叠）；S1/S2 一并完成 |
| R127 | — | 点阵 meter 收小（12/40 → 8/28） | **已落码** | 行高只有 `--space-8` 可用，`--space-6` 不存在 |
| R128 | — | 影 A2 + 章节去通栏线 + §4.5/§4.6 + `--tex-glass` 删除 + R117 三项 + D1 | **已落码** | 门禁 `preflight` PASS 9/9（含 elevation UI-28 warn 级） |
| R129 | `R129-hero-and-nav.md` | hero 物品对位 + 顶栏 1440/375 + §10 ≤380 阶梯 | **已落码**（W4 375/320、W5 §4.7+v2.5、W1 改名 HANG 零位移；W2/W3 前序已满足） | 375：hero 351×620、CTA 26…350 同一行、Export 撤（已在 ⋯）、统计条 544…612 让开浮动键；320：hero 296×620、品牌 52→24、顶栏 12…308；1440 不变（1392×560，面线 379/482/533）。`preflight` 11/11 PASS。OPEN-129a 已修（320 下 .states/.spec-frame/.pv-src/.pv-var 在盒内横滚，scrollW 344→320，沿用 R163 口径）；遗留 OPEN-129b（无 375 hero 断言） |
| R131 | — | 线套线清理：menu / cancel / notice / badge / tabbar-minimal / bubble；UI-28 补 E5 规则级检查 | **已落码** | 线影同体归零；门禁 `preflight` 9/9 PASS |
| R133 | `R133-tab-states.md` | Tab 去下划线 + 六态对齐按钮 + 加材质（轨道凹槽 / 滑块凸起） | **已落码** | 推翻 §4.1.1「裸文字 + 底线」；下划线 **4 处**（`:1256` hover 文字／`:1316` 1px 基线／`:1331` 2px 底线／`nav-ink`）全删；一级改 40 胶囊（UI-27 硬约束）；preflight 9/9 |
| R130 | `R130-line-shadow-spec.md` | 线/影规范 v4（判定 + 落码 + UI-28 门禁） | **已落码** | 门禁 preflight 9/9；UI-28 现 warn 级，稳定两轮后升 error；余项见该单 §五 |
| R131 | `R131-toc-collapse.md` | 目录三级默认收起（章→组→条目，条目收进 `<details>`） | **已落码** | 首屏 9 组全收；滚动后当前项所在组自动展开；用户手动收起不被强开 |
| R132 | `R132-quiet-pass.md` | 整站收敛：kicker 去药丸、折叠行按行语法、role/token 标签去 chip、Tokens 按钮转 ghost、章节间距 40→56 | **已落码** | 小色块 65→2（仅剩样本自身）；preflight 9/9 PASS |
| R134 | `R134-component-pass.md` | 17 类组件四问收口：P0 四处（对话框线影 / 工具条紫边 / 空点染紫 / 抽屉上沿线）+ 六项待决判定 | **P0 已落码** | alert-dialog 昼只影夜只线；meter 空点 `ink 14%`（surface-sunken 实测 1.05:1 读不出）；stat low 换 warning（700 是空操作，computed 400）；field focus 改单框；toggle 补 hover/按下；preflight 9/9 |
| R135 | `R135-token-semantic-layer.md` | 非颜色 token 补语义层：间距 / 圆角 / 尺寸 / 线 / 行密度分层，页面只认语义角色键 | **A 段已落码** · B 段待排 | A1 加 `--density-*` / `--gap-*` / `--inset-*`；A2 加 7 个 `--radius-角色`（tag/badge/choice/control/button-lg/card/panel）；A4 加 `--line-seam|frame-weak|frame|frame-strong|on-fill`；A5 加 `--row-comfortable`(44)；全部单向指向数值档、零视觉差，preflight 11/11。A3 尺寸裸量并入 OPEN-135-2；B 段按 间距>圆角>尺寸>线/行密度 分批，`ui-contract.md` 随 B 段更新 |
| R139 | `R139-preview-unification.md` | Preview 统一协议：`PREVIEW_SOURCE`+`STORIES`+fill 三套机制并一张表，删 palette 特判 | **施工中** | A 段 + B3/B4/B7 已落码；B1/B2 全量、B5 待续；批 1 Input 6 接 `.pv`/`.pv-var`（57→56 源）已落；**批 2 组盒在画布里成真已落**（`.pv` 只在舞台成真 gap 16/组间 32、删无消费的 `--pv-pad`、投影按 `data-pv` 归组；33 卡高度 diff 0、docH 12,526、横溢 0/33；补 2 条守恒规则：子项 margin 归零、卡体保持 contents）；批 3–4 待做 |
| R141 | `R141-cold-start-redesign.md` | 冷启动页重做：现状 7 项丑陋判据 + A 像素房间 / B 纯排版 / C 线框窗 | **待选方向** | 现状 = 匿名紫块 + 一截虚线；品牌色占画布 3.3%（目标 ≤2%）；快链路单帧闪块 |
| R142 | `R142-site-cleanup.md` | 整站变干净：7 条候选方法 + 执行顺序 + 8 条可测断言 | **已收口** | M1/M2/M4 并入 R146/R147 落码；M3/M5/M6 明说不做；原基线 15,707px／33 卡／12px 占 55%／171 行卡内说明，乱在文案与微字 |
| R143 | `R143-roadmap-audit.md` | 全站盘账：已结案 8 · 回炉 2 · 只出单 6 · 老单挂起 5 · 新发现 2；P0–P3 与三批排期 | **被 R146/R147 取代** | 盘账排期已被 R145 策略 + R146 站级急单 + R147 IA 重整吸收；原 P0 排序作废 |
| R144 | `R144-batch1-execution.md` | 批 1 施工单：R142 M1+M2 · R141 整站层临时关闭 · R139 B 段 · T5 目录三级恢复收起（混合） | **部分落码 · 被 R146/R147 吸收** | T1 文案三行、T3 冷启动关站已落码；T2 12px 口径与组件标本冲突停下、T4 与「改名不搬家」冲突；余项由 R146 N3/N4、R147 覆盖，不再单独派 |
| R145 | `R145-strategy-shift.md` | 策略变更：A 站级大效果优先（S1–S8）· B 只改 house-app 在用组件（112 族中 54 族在用，核心 21）· 批 3 = token/未用组件/版本切换 | **已定** | 判定可测：站级=改完 docH 或首屏变；在用=house-app 计数>0；批 2 diff 不得出现未用族 |
| R146 | `R146-urgent-site-pass.md` | 站级急单：先抢宽度再谈密度。N1 右栏收 424→0（主栏 700→≥1,100）· N2 目录 32→3–6 条 · N3 文案 171→≤80 + 12px ≤35% · N4 21 卡拆 4 组 · N5 顶栏 ≤5 控件 · N6 hero 112px | **N2/N3/N4/N5/N6 已落码 · N7 已落码** | 基线 docH 13,378 → 12,489（≤11,500 未达成，见 N7 记录三条路）；main 700 → 1,148；字距/圆角/inset/未用组件降批 3 |
| R147 | `R147-ia-nav-restructure.md` | IA 重整：通知卡/Export/icon 撤出顶栏，只留 品牌 + 2 章节 + ⋯设置 + Open room；目录取消章层、组→条目两级 | **已落码 · 门禁 PASS** | 顶栏 14 节点/6 边框/7 层 → ≤8/0/≤4；目录 4 层/32 条 → 2 层/≤6 条 |
| R148 | `R148-executor-queue.md` | 执行者派单队列 + 粘贴用 prompt：先 R147（顶栏/目录 IA），再 R146 N3/N4（文案/字号/拆组），再 N7（右栏宽度）；批 2 需授权 | **已就绪** | 每步停一次报数字；R144 不再单独派 |
| R149 | — | hero 物品对位（R146 N6）：`oy` 由居中改底对齐 `h-dh` | **已落码（本线并线）** | 与 `object-position:50% 100%` 一致；1440 物品整体上移约 112px 落到桌面；preflight 9/9 |
| R150 | `R150-sync-gate.md` | 生成物校验：`sync-storybook-entry --check` 进 preflight（9→10） | **已落码（本线）** | 逐行比对忽略生成头、报首个差异行、只读；一致 → `PASS 10/10`，手改 index 一个字 → FAIL exit 1；`--check` 前后 git status 53 行不变 | 
| R151 | `R151-copy-audit.md` | 全站废话审计（计数 + 重复 + 归属） | **证据单**（并入 N3/N4/R147） | 本线只改 hero 副标题重复句 |
| R152 | `R152-defects.md` | 验收缺陷单：P0 i18n 抛错 + 中英双轨、P1 preview 不跟手 / 768 离屏可聚焦、P2 图标间隙 / pillbar 溢出 | **P0 已落码 · P1 已被 R161/R164 覆盖 · P2 已核（R183 改 gap 16；pillbar 实测非页面溢出）** | P0：32 个「中文」折叠 + 3 个 `--zh` 孪生已删、4425 已修；onerror 1→0、dupH 0；词表覆盖仅 9% 另立单。P1：离屏可聚焦 R161  visibility 门修（4 断点 0）、Preview 不跟手 R164 收口（32/32 匹配）。P2：标题/图标间隙、390 pillbar 溢出未复测，留待批次核 |
| R153 | — | 圆角 token 收口：全站扫 `border-radius`，修 2 处未定义的 `--radius-4`（tweaks） | **已落码（本线）** | 其余 200+ 处计算值全在 2/6/8/10/12/14/16/20/pill 档位内 |
| R154 | `R154-badge-not-onepoff.md` | 序号徽标改走 `.badge badge--solid`（删 `.tier-pill` 一次性类）+ 零圆角色块裁定表 | **已落码（本线）** | 4 处 pill→`badge--solid`（2→6 个），`.tier-pill` 规则删净；`.motion-tier` 首轨 24px→auto；rail 内 motion 横溢 +102px 属 R139 B |
| R155 | `R155-preview-rail-dom.md` | P0：右栏 Preview 整块消失（`2404-2405` 重复闭合把 `.workbench` 提前关闭） | **已消账（实测复核）** | 现 parent=`DIV.shell workbench`/flex/424×812/sticky 64/opacity 1；并行线已修 |
| R157 | `R157-big-effect.md` | 大效果优化建议：M1 换场 / M2 卡三档 / M3 色面轮转 / M4 补 16 档 / M5 线只留一条 / M6 目录与预览进度 | **待拍板（只出单不动实现）** | 基线：12,517 高 / 32 卡全 700 全白 / 组标题 14·400 / 48 条线 |
| R158 | `R158-main-width-overshoot.md` | 1440 抽屉化后 `main` 700→1,148、32 卡全 1,148、正文仍 12px；Preview 改默认收起抽屉（浮动按钮） | **被 R159 取代（销账）** | R158 推荐 B 常驻三栏，已被 R159 落码（200/720/424，main/卡 720）；main 1148/摊平/抽屉盖标本问题已解除，不重复派抽屉/限宽方案 |
| R159 | `R159-preview-column-restore.md` | 撤销 R146 N7 抽屉：≥1360 右栏回常驻第三列（200 / 720 / 424），主列限宽 720，隐藏 close/scrim/toggle | **已落码（并行线）+ 本线复核通过** | 残留冲突已清：1603 行同断点同选择器的 `200/720/400` 会盖回 400（栏 424 塞进 400 轨道，舞台 375 放不下），已删并留注释；实测 1440 = 200/720/**424**、main/卡 720、scrollW 1440、docH 12,543；1360 = 200/640/424 不溢出；1280 仍走抽屉（-320 / 1280 460） |
| R161 | `R161-offcanvas-focus.md` | 关着的 toc / preview 抽屉 visibility 未隐藏，1024·768 各 34 个离屏控件可 Tab 到 | **已落码（本线）** | visibility 门（滑出后隐藏）；修后 4 个断点均 0；preflight 9/9 |
| R164 | `R164-preview-closeout.md` | Preview 四层缺陷收口：离屏可聚焦 / 抽屉外壳 r14 / 样本 13 张被裁 / 单 story 卡不重建（palette 泄漏） | **已落码（本线）+ 门禁已建** | 32/32 预览匹配、样本溢出 0、四断点离屏控件 0；`tools/check-workbench.mjs` W1–W4 实测全绿、两个负例均 exit 1（未并入 preflight，避免 9→10 项动全站口径） |
| R165 | `R165-panel-head.md` | 栏头统一：Contents / Preview 标题高度·内距·对齐·吸顶·分隔线 6 项不一致，抽 `.panel-head` | **已落码（本线）** | 两侧 64px/725 同高、标题同基线 691/691、左距 16/17、五项排版全等、栏头单线 1px（切换条 0px）；1024/768/500 抽屉同 56/16；`preflight` 10/10、`check-workbench` 4/4 |
| R166 | `R166-nav-version-switch.md` | 顶栏版本切换 Current/Legacy + 旧版可运行副本 + 日期修正 + 窄屏入口 + c 轮图标合规复核 | **已落码·已实测** | 1440/1280 按钮 148×28、1024/390 走 ⋯ 菜单；旧版 0 破图、返回条正确；preflight 10/10 |
| R167 | `R167-panel-component.md` | 目录栏与预览栏做成同一个 `.panel` 组件：壳/栏头/行条/滚动体/关闭键/浮动键/遮罩各只一份，只留 `--lead`/`--trail` 两变体 | **已落码（本线）** | 1440 像素级 0 位移（docH 12,521、200/720/424、栏头 56、舞台 375×621 全同）；栏头改钉住（体滚 133 头不动）；壳类 57 处归 0、新组件 57；抽屉改满高（预览 64→789 → 0→813，需知情）；preflight 10/10、check-workbench 4/4 |
| R168 | `R168-material-shell-spec.md` | 材质规范 v7（§3.8 三层结构硬规则 / §3.9 五规则 / §6 六问；§3.7「壳」、§3.8 按钮四级矩阵、§3.9 Tab 三形态；裁决 §2.1「<32px 不描线」与 §3「凹槽必须内环」的互斥；新增 §2.1c 同色大面判据；同轮落码 | **已落码（本线）** | 卡与 body 改前 ΔL\*=0；B 路被 UI-21「卡不得有外框」挡 → 走 C：页底 `#F9F8FB`、卡壳纯白、**ΔL\*=2.27/5.2**（刻度：2.0–2.5 是「看得见不脏」极限）；目录栏 `transparent`+四边0 → 白面+右缝；凹槽 5 处补内环；按钮四级与 Tab 三形态此前规范零定义；docH 12,259、七断点 0 横溢；R168d 三层结构落码（加号/滑块材质住进 ::before，与 .btn 逐项同值）；preflight 11/11 |
| R170 | `R170-preview-logic.md` | Preview 展示逻辑统一：`PREVIEW_SOURCE`+`STORIES`+fill 匹配串三套机制并成一张 `PREVIEW` 表（of / at / rows / fill / hide），删 palette 特判 | **已落码（本线）** | 32 卡逐一比对 31 张完全一致、唯一差异是 tabs Line 由空白态变正确内容（修 bug）；docH 12,259 不变、隐藏节点 58 不变、逐卡预览高度差 0；间距与 auto layout 未动；preflight 10/10、check-workbench 4/4 |
| R171 | `R171-icon-audit.md` | 图标规范对账 + R134 §1c 反转收口：68 处 sharp→base；info-box/undo 换 base，calendar-sharp 保留；菜单补 languages/download/circle-info/archive；book/table/grid 保留 1.3.1-0 旧源并标注 | **已落库（本线）** | 注册表 31 个（30 base + 1 sharp）；全页无越界键；preflight 10/10、check-ui 0 error、check-doc 0 error；淘汰 more-horizontal/gear/more-vertical；孤儿源存档未删 |
| R172 | `R172-preview-spacing.md` | Preview 内部间距与 auto layout：四阶 token（24/32/16/8）+ 直接子级 stretch 取消内容宽居中 + caption 统一 8 + `motion-tier` 375 四行重排（meter 整行保留） | **已落码（本线）** | 32 卡 0 横溢、左基线全 0；12 张高度变化（roles +24 / type +16 / case +16 / stat +16 / corner +8 / tabs +8 / icons −12 / button −8 / hint −4 / motion −40 / input −2 / selection −2），20 张不变；docH 12,259 不变；preflight 10/10、check-workbench 4/4、dom-balance 0、radius 0 |
| R173 | `R173-preview-inspector-reset.md` | 预览里 inspector 复位：把 HEAD 已丢失的 `.workpreview .palette-inspector` 复位按 `#workpreview-stage` 作用域补回（static / 单列 / gap 8 / 色块 40），并去掉 caption margin 叠加 | **已落码（本线）** | inspector 距顶 72+24 → 0/6；行距 20/25 → 8/8/8；色块 110 → 40（50×40）；inspector 高 252 → 228；0 横溢；preflight 10/10、check-workbench 4/4 |
| R174 | `R174-list-line.md` | 列表用线收紧：删组间 `.rule`（容器线 + 组标题已是两条边界信号）、组距改 8、`.list-demo` 18/8 → 16/16；行间分隔线留给 components.css 的 `data-rule` API | **已落码（本线）** | 每个 list `.rule` 1→0；list 高 275→266（−9 = 1px+16−8）；行 48 / 组 32 / 组距 8；容器线仍 1px line-3（选中 line-4）；0 横溢；preflight 10/10 |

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
| R179b | `R179b-shell-column.md` | 三栏轨道与右栏宽度对齐：删掉 1603 行 R124 残留的 `400px` 覆盖（与 1261 行 424 同媒体查询、位置更靠后），右栏不再溢出轨道 | **已落码（本线）** | 同日撞号 21:39:33，改 b | 1440 轨道 200/720/424、main 248→968、右栏 992→1416、两侧 24/24（原 36/12）；1360 中列 640；1600 居中；舞台 375 无横溢；docH 12,543 不变；preflight 0/10、workbench 4/4 |
| R180b | `R180b-toc-truncation.md` | 目录 3 条标题被省略号截断：卡挂 `data-toc-short` + 生成行带 `data-short` + 插入后按实测溢出替换（中文不触发） | **已落码（本线）** | 同日撞号 21:39:33，改 b | 溢出行 3→0（Semantic roles/Opacity levels/Material surfaces 需 118/118/143，实得 115）；渲染为 Roles / Opacity / Surfaces；行高 32、docH 不变；preflight 0/10 |
| R175 | `R175-line-restraint.md` | 全站线条收敛：撤掉 32 张卡的 `inset 0 0 0 1px` 内环（§2 硬规则 5 禁双描边 / §2.1b 线影同体），卡边界交回 `--shadow-card` | **已落码（本线）** | 线条 62→30（−32）；剩余：缝 6/6 上限、轮廓 3、栏边 2、色阶环 14、凹槽环 5；线色统一 line-1 30%；inset 不占位 → 布局零变化；preflight 0/10、workbench 4/4、dom-balance 0、surface-radius 0/0、elevation 0 warn |
| R176 | `R176-app-component-priority.md` | APP 组件优先改清单（审计 backlog）：P1 = `.btn` focus-visible 实测+断言、`.menu--sheet` 打开态证据、Toggle 旧族 token 标注；P2 = 凹槽内环去留、卡边界强度、note/notice 落规范 | **P1 三项 + P2-6 已落码**（P2-4/P2-5 待拍板） | 键盘遍历 390 真 Tab：可达 8 个控件全 3px 紫环 + offset 2（dock 开后工具条 3 钮 48×48 加入）；`check-ui` 新 HU-07/08（环必须是 `--focus-width solid --focus-color` + offset，负例 inset / 去 offset 均 FAIL）；`menu--sheet` 打开态 376×768、行高 56、Place 选中 12% 紫面、`aria-checked`→`aria-pressed`（与工具条一致，CSS 加别名）；dock 行图标 info-box→monitor（语义）；`tokens.css` 补 `--color-sand-200` / 夜 `--sheen-soft` 保留注释；`design-spec` 新增 §6.2 + v2.4。preflight 11/11。APP 在用：alert-dialog 2 / sheet 2 / menu--sheet 1 运行时 / list 3 组 7 行 / meter 2 / pillbar 6 项 / field 2 / toggle 2 / note 3 / btn 9（`<button>` 39）/ glyph 11；已合规项见 §5 |
| R177 | `R177-tabbar-secondary-tone.md` | 房号底栏回归 `data-tone="secondary"`：删 chrome 段对 thumb / 选中字的覆盖，面与字交回 tone 规则 | **已落码 · 已验收（2026-12-21）** | 零新增 token；昼 thumb `#BCA8FF`+`#1D1926` 8.35:1、夜 `#5036A9`+`#F1EBDD` 7.24:1；加号仍 `action-primary`，位置指示与主动作分层；preflight 11/11 · 证据 preview/p2/tabbar-secondary-day.png、-night.png；验收补丁：chrome 段未选字加 `:not([aria-selected="true"])`，选中字固定交回 tone，防 chrome-text 与 text-primary 分叉；实测夜态须先禁 `transition` 再读（0.2s color 过渡会把读取钉在起始值，曾误判 2.00:1） |
| R178b | `R178b-panel-radius.md` | Panel 收边：抽屉态补 `--radius-16`、常驻态两栏统一归零；`.panel` 晋升为组件标本（第 31 卡，双态） | **已落码** | 同日撞号，21:37:57 后落于 R178（材质对账），按 a/b/c 规则改号；常驻仍 0/0（R162 + W2）；卡片 32→33；preflight 11/11 · 证据 preview/p2/panel-component.png |
| R178 | `R178-material-reference-audit.md` | 材质规范横向对账：Fluent / Primer / Radix / Carbon / M3 / Geist 六系统提炼（双影 key+ambient、按用途命名、按组件绑定级别、底色分层优先、四层 stack）；对出六缺口，首伤为「卡片双影、按钮单影」；出 v8 提案（五槽配方 / 双影骨架 / 双通道 / 亮度补偿 / 内光归族） | **调研完成，v8 待拍板** | `--shadow-card` 双影 vs `--shadow-raised` 单影是为「材质不统一」主因；紫 L=67.83，白面 ambient 11% vs 紫面 28%；未动代码 |
| R181 | `R181-material-flat-layering.md` | 材质分层转 flat 面差：A 底色分层主通道 / B 影辅 / C 线分隔；S0 页底 `#F9F8FB`、S1 卡纯白（昼外影归零）、S2 凹槽 sunken；Field 由 2px 外轮廓改凹槽 inset；D3 沿用冷 neutral 不换 sand；影骨架与加号 blur 挂账段二随 v8 | **段一已落码**（段二归 R178 v8） | 实测（CIELAB 现值）昼 S0 97.73 / S1 100.00 / S2 97.70 → 2.27 / 2.30；夜 6.71 / 11.42 / 7.34 → 4.71 / 4.08（改前昼 S1↔S2 3.98、夜 7.82）。落点：tokens 三档 + 昼 `--shadow-card:none`；`.field` 面直取 sunken（原 65% 混比）；`.card` 零改（实测无影无框）。OPEN-181a 取 58%、OPEN-181b 取 `#191326`（对卡 4.08）、OPEN-181c 未触发；新增 OPEN-181d（页底级 sunken 条失去对比，转 R182 补角色）。`preflight` 11/11 PASS；证据 `preview/p2/r181-cards-day|night.png`、`r181-field-day.png` |
| R182 | `R182-token-semantic-cleanup.md` | Token 语义层收口：`components.css` 11 处 + 页面幕色直挑 L1 裸阶回 L2；补 `--color-scrim` 与选中/着色面角色（昼夜成对）；门禁补「不得直挑 L1 裸阶」断言；豁免插画场景与色板演示 | **已落码** 2026-12-21（与 R135 B 段同批） | 裸阶 grep：components **11→0**、house **4→0**；新增 11 个 L2 角色（scrim / shadow-ink / surface-thumb / surface-selected×3 / action-strong·soft·soft-hover / text-on-strong·soft），L2 共 37 角色；`black` 硬编码已改 `text-on-soft`；UI-12 裸阶断言上线（收紧），两处计数封顶放宽（contrast 26→33、UI-10 30→39）；OPEN-182a 取 `surface-selected`、182b 取「单列 thumb」、182c 用 `surface-selected-hover/pressed` 三档；遗留：color-mix 角色不进 contrast 计数（归工具线），`shadow-ink` 属投影基色、不与页面级 strip 角色混用 |
| R183 | `R183-mobile-chrome.md` | 窄屏三件：章节图标间距 gap 12→`--space-16`；章节名缩写断点挪 <360 改回全称；≤560 浮动键改贴底一条壳 | **已落码** | 390：icon 20→52、h2 起 68、高 48 不换行；全称 215/容器 238，0 溢出；贴底壳 195×56 @ y844、1px line-1 上沿、面同页底、无影无圆角。遗留：320 横溢 24px 出自标本固定宽（field/choice 280、FIGURE.on-wall 312），未修记档；preflight 11/11 · 证据 preview/p4/r183-390-chapters.png、r183-390-dock.png |
| R179 | （规范 v8 内嵌于 `design-system/spec/material-spec.md`，工单待立） | 材质规范 v8：① 影按尺寸分档（硬规则 9，blur ≤ 短边 × 25%，控件级 / 容器级两档，容器级新起 `--shadow-float`）；② 三通道优先级 §2.0（A 底色分层为主 / B 影为辅 / C 线只分隔）；③ §3.10 组件材质必须自洽、不许依赖宿主页 `button{border:0}` reset；④ Field 从 2px 外轮廓改凹槽（R179 落码）；⑤ 夜凹槽取 `#171122` 按「所在面」量落差；⑥ §6 六问 → 七问 | **规范已落 · 码未动** | 实测：加号 48 短边挂 `0 8 24` → blur/短边 50%，按钮 40 → 60%，卡 104 → 38%；UA 黑边框根因 `el.borderWidth 1.76px / borderColor rgb(0,0,0)`；门禁 preflight 11/11 PASS；待决：页底 `#F9F8FB`（ΔL 2.27）vs 纯白（现状，ΔL 0），二选一 |
| R185 | `R185-ss-page-cleanup.md` | 页面层合规收口：6 处页面脚本造组件 DOM（5 处 sb pillbar + 1 处 house `buildGroups` 挂 `menu__group`）挪进 L3 共享脚本、`#palette-popup` 两处 height 覆盖交回组件、文档站 18 处裸阶 / 15 处 `!important` / 19 行裸时长清零（mask `#000` 与色板 demo 豁免） | **待施工（只出单）** | SS-1 open 8→0 为目标；components.css 去注释后实测 0 违规，违规只在页面层；A3 留 OPEN-185-A3 待决调色板选择器落点；位次在 R139 收口后；**DS 执行包 `R185-ds-executor-tickets.md` 已施工**：DS-02 动效 2 处回 `--motion-state`、DS-01 `!important` 11 处/10 行 → 4 处/3 行（hero 后置、卡规则因 `components.css:1215` 的 ID span 必须保留）、DS-03 `pillTab.build()` 落地（DOM 逐字符等价、键盘可用）、DS-04 表见 `R185-DS-04-size-px-map.md`（93 处），门禁 11/11 PASS |
| R188 | `R188-baseline-alignment.md` | 开工前对齐（三份 playbook 通读 + 基线确认）+ 三张缺口工单：G1 bar 变体 `height:44px` 裸尺寸未引已有 `--row-comfortable`；G2 预览栏维度标签用 CSS `content:"Indicator"/"Content"` 硬写英文，绕过 `i18n/messages.js`；G3 §2.1d 写的两条机检口径（90% 用于 border 判 error、同屏 inset >20 判 warn）未实现成 `check-ui` 断言 | **只记未改码** | 基线 `preflight` 11/11 PASS（`index.html@b38e9def`）；G2 建议并入 R185 批次，G3 与 R186-C3 同源；原拟号 R185 已被占，改挂 R188 |
| R189 | `R189-probe-teardown-leak.md` | 门禁探针 teardown 残留：`check-ui.mjs:403–409` 的 `finally` 只 `rmSync` 删 profile 目录、从不 kill 进程，删完路径消失无法再定位；`ui-`（check-ui）与 `ui28-`（check-elevation）同型双残 | **待施工（只出单）** | 实测 preflight PASS 但 Node 8 分钟不退、残留 4 个 headless chrome，需手工 `pkill`（已清，非本线探针未动）；修法：先 kill 再删 + 抽公共 teardown 给 4 个 check 复用 + 探针加显式 timeout；断言一条不动 |
| R186 | `R186-playbook-conflict-register.md` | Playbook（L0）口径冲突登记：C1 `design-language §3.2` 把 C 线「`line-1/2/3`」错抄成「只用 `line-1`」（与 §3.3、`material-spec:75`、§2.1d 三处相悖）；C2 语义键三数并存（角色表 21 行 / tokens 33 / tokens-ui 39，「26 封顶」已作废）；C3 §8 门禁清单 9 项 vs 实际 11 项 | **C1 已修复 · C2/C3 待决策** | C1 定性与修复：转写笔误，`design-language §3.2` C 线取值已回归 `line-1/2/3` 并加引 `material-spec §2.1d`（2026-12-21 22:3x，纯 1 行表述，断言未动）；C2/C3 需 designer 拍板后与门禁注释同批改；本单未涉码 |
| R190 | `R190-house-designer-confirm.md` | House APP 线 Designer 回执四项：① R185 B 段确认「提升 `.sheet` `data-size="full"` 变体」并附三档实测（812/700/568 下 A/B 逐值全等 = 迁移零几何变化）；② OPEN-185-A3 拍板取 (a) DOM 生成落 L3 `palette-grid.js` + 分组标题改私有 `.pal-group__label`，不选全静态；③ house 裸 px 实为 3 处（补 142 `svg 20px`），71 归复刻豁免、192 走 `--size-icon-xs` 提案、142 建议 `calc(--size-icon − --space-1)`；④ 828/829 状态栏 SVG 与 949 头像 sprite 判豁免不补注册表 | **已确认（未改码）** | 实测否决两处诱惑：`max-height` 方案做不到满高（会变半屏）；211 行 margin 改 gap 化会让 panel 可滚量 +96px（926→1022）。新发现 swatch 缺 `aria-pressed`（2898–2900 只有 `is-sel` class），需随 A3 一起补。门禁前后一致：preflight 11/11、SS-1 8 open/16 note、house 0/0 |
| R191 | `R191-house-app-exec.md` | House APP 执行单（承接 R190）：A1 71 行 `gap:2px` 改局部变量 `--toolbox-gap`；A2 142 行断点图标 20px 改 `calc(--size-icon − --space-4)`（初版误写 `--space-1`，实际 =2px 会得 22px，已纠）+ A3 192 行 12px 改 `1em`；B 删 181/182 两行 sheet face 覆盖 + 889 行加 `data-size="full"`；C 删 2884–2910 `buildGroups` 改调 L3 `palette-grid.render()`；D swatch 补 `aria-pressed`（由 L3 脚本负责，App 不自行补）；§7 附 DS 并行前置单三件 | **已落码（A1/A2/A3/B/C/D 全落；待 R193 复核）** | A1 `--toolbox-gap:2px`、A2 改 `calc(--size-icon − --space-4)`（`--space-1` 实为 2px，原口径会算成 22px）；工具栏区逐像素无差、preflight 11/11、SS 8 open 未变；B 缺 `.sheet[data-size="full"]`、C/D 缺 `palette-grid.js` → 跳过且未造等效实现。原硬前置：B/C/D 需 DS 先落 `.sheet[data-size="full"]` 变体与 `palette-grid.js`，缺则 BLOCKED 不得在页面造等效实现；断言含三档几何与 R190 基线逐值相等（45/674/768、101/563/656、167/432/524 ±1px）、SS open 8→6 |
| R192 | `R192-ds-sheet-variant-and-palette-grid.md` | DS 前置二件（解锁 R191 的 B/C/D）：A `.sheet[data-size="full"]` 满高变体落 `components.css` + 文档站 sheet 标本补 full 样张与 PREVIEW 表项；B 新建 `design-system/palette-grid.js`，对外 `paletteGrid.render(container,{groups,selected,onSelect,label})`，类名全私有（不借 `menu__group`）、自带 `aria-pressed` 与 Enter/Space、不写色值不写 px | **已落码（A/B 全落；待 R193 复核）** | 本单不新增任何 token；A 段声明与页面原覆盖逐条等价（R190 实测三档几何零变化）；落完后 R191 的 B/C/D 按 45/674/768、101/563/656、167/432/524（±1px）复测 |
| R193 | `R193-house-app-closeout-check.md` | House APP 收口复核（R191/R192 已由 Designer 落码）：执行者独立验三件 Designer 做不到的 —— 真 380 宽三档几何（CDP setDeviceMetricsOverride，对表 45/674/768、101/563/656、167/432/524 ±1px）、昼/夜双态抽屉截图、storybook `Sheet · full` 样张滚动；含键盘全链路与两入口 0 error | **已复核（零改码；1 处口径待拍板）** | 真 380 三档：812 → 44/674/768（对表 ±1）；700/568 → 舞台内顶恒 44、panel 674 / body 768 不缩（`--size-stage-height:812px` 固定，无 svh），基线 563/656、432/524 只在「覆写舞台高」模型成立、101/167 两顶不可复现 → 口径待 Designer 判；568 视口 panel 底 596>568、`overflow:hidden` 无页滚 → 底部含 Cancel 被切 28px。双态 ok（昼 `rgb(255,255,255)` / 夜 `rgb(33,27,48)`，上沿 device y=88 与 R191 批次逐像素同位，圆角 20 20 0 0）。键盘 ok（第 19 键进首个 swatch，20 个可达；Enter/Space 生效，Space 面板 scrollTop 378→378；document 级 pressed=2 系未显示镜像副本，可见面恰 1）。样张 ok（frame 375×360 → sheet 314 / panel 226 满高、可滚 262、无横溢、Cancel 完整）。门禁 11/11 PASS、SS 5 open、house 0/0；house@4415015c 未改。工单口径错误两条：「点 FAB 开抽屉」实为 openAdd 弹窗、`openPalette()` 仅 `?palette=1` | 默认不改码；偏差 >1px 或视觉差异停下报 Designer，不得自行改 `.sheet` 变体或模板克隆方案 |
| R187 | `R187-non-registry-glyph-exemption.md` | 非注册表字形对象豁免边界收口：design-spec §4 补角色/装饰 SVG、头像 sprite、loader 帧切 path、mask `#000` 四类豁免条款 + 判定标准 + 门禁白名单；不拉进 `icons.js`，不动 R171 落库的 31 键 | **待执行（只出单）** | 上游 R171 §4-6 ⏳ 遗留 / §5 已列对象；OPEN-187-1 角色 SVG 转控件图标须先补注册表 base |
| R184 | `material-spec.md` §2.1d + 6 处码 | 用线收敛：① 缝只有 `line-1`、框只有 `line-2`、`line-3` 从「标准框」改判状态色（只给选中/激活）；② 间距与线二选一——撤 `tabs-variant`×2 / `menu-variant` 顶缝（改 gap 32）、撤 `.chapter-subhead` 顶线（margin 40）、`.rule` 降 30%；③ 内环只服务「白到看不见」——色阶 14 圈收 2 圈；④ 抬起用 `translate` 不借影（`.card:hover` / 色阶 `:hover`）；⑤ §5 补 5 条下线、§6 六→八问 | **已落码（本线）** | 实测 BORDERS 10→7、INSETS 20→10；`preflight` 11/11 PASS（`index.html@657c398e`）；风险：tabs 演示壳撤线后只剩标题，若显空改间距 40 不加回线 |
| R194 | `R194-ds-grid-executor.md` | 网格模型收口（B 案，Designer 拍板）：DS-06 删 `components.css:1215/1216` 裸 ID span 规则（matrix-open 作用域版已存在，裸版才是拆卡真因）→ `.bento` 默认单列、`.bento.is-matrix-open` 才切 12 列 → `storybook-ui.html:1048` 去 `!important`；DS-07 清 33 处死 `span-*` 类名 + 4 条定义 + 2 条 ID span；DS-08 `#icon-row` 四套列数收敛为 `repeat(auto-fill,88px)` | **已落码（DS-07/08 本线落，DS-06 复核为并行线已落；两条断言待 Designer 拍板）** | 断言：`!important` 3 行→2 行、`span-[0-9]`→0、33 卡仍 248/720/968 逐值相等、`?matrix=1` 三卡 348/348/720；基线 `preflight` 11/11 PASS（`index.html@7fa3f6e5`、source 5 open）；DS-06 必须前置，否则删类名瞬间卡片会按 ID 规则拆宽 回执见 §6：`span-[0-9]` 35→0、`!important` 3 处/2 行、33 卡单一签名 248/720/968、横溢 0；未成立两条 —— 矩阵 348/348/720 实测 720/720/720（33 卡分在 9 个 `.bento`，`?matrix=1` 只开自身容器，`.bento.is-matrix-open #label` 成死规则）、`#icon-row` 只存在于 375 预览画布故 2 列而非 6 列；`docH` +63 已用 A/B 变体排除与本轮改动相关；附 R194b 底栏玻璃槽（`sunken` 72% 透明 + `line-2` 内环 + `blur(--blur-chrome)`，不新增 token） ；落码实测：`!important` 3 行→2 行、`span-[0-9]`→0、1440/390 卡宽 720/350 全等、`?matrix=1` bento 12 列且卡仍 720、`preflight` 11/11 PASS（`index.html@4301c97f`）；新记 R194-C1（matrix 三卡分属三个 bento，`#icons/#label` span 6 为死规则）、C2（图标卡 7 样本只渲染 3 个，`.pv-src` 被预览接管）、C3（12 列塌陷兜底已加） |
| R195b | `R195b-toolbox-component.md` | Tool box 升为组件（用户指「icon 太大、实心底色太生硬」）：底 92%→78% + 顶光渐变 34%→12% + blur 10→22/saturate 1.02（原 92% 白读成白板）；字形 20→**16**；**尺度 52×182 → 44×152**（格 44/48 两档收成单档 **40**、填充率 27%→40%；把手 36→22；内距 4→2；圆角 14→10；面积 −29.3%）；删把手 1px 分隔线改间距分组；昼外环 `line-3`→`chrome-line 72%` 弱环；全套从 `house-app.html` 69–144 行迁入 `components.css §14`，页面只留 top/right/z-index 与窄屏 `--tool-size:44` | **已落码（本线）** | 0 新增 token；实测 375/390/夜三档均 **44×152**、按钮 40×40，字形两档均 16；`preflight` 11/11 PASS（`components.css@a57ea9dc`、`house-app.html@0acda8b8`）；storybook `#tools` 补 `Rail` 故事（Rest/Selected/Drag 三态标本，`catalog.tools.stories` 1→2），夜态走整页 Day/Night 不造假板；未决：格 40 低于 HIG 44 命中区（已声明取舍）；门禁 10/11，唯一红为并行 Memory 线 `.memory__cabinet` 直挑 `--color-violet-400`（UI-12，非本单） |
| R195 | `R195-memory-display-design.md` | Memory 页陈列意象深化设计单（交 APP Designer）：在 V1 层板收藏柜 / V2 徽章陈列册 / V3 方格展柜三版低保真（`preview/memory-display-lowspec.html`）上深化对比、选定方向并做深；375×812 昼态为主附夜态判断；实施改为**不用场景截图**：把 `drawBase()` 里四件物件的绘制抽成 `paintMemoBox/Frame/Win/Case(b,ox,oy)`，`memoArt()` 在独立透明 buffer 重放后取 2× 颗粒——首页与 Memory 共用同一份像素，改一处两边同步；含选型对比、铭牌信息取舍、空态、分组与筛选并存/合并、组件落点（item-card 变体或新 family 回 DS 提案） | **已落码（v5 源复用版；增量见 R198）** | 界面壳不拟物（禁木纹/玻璃/厚层板挤出/四向受光/双影 neumorphism）；单信号；token-only 本批不新增 token；复用 item-card 家族优先；网格 auto layout 不写死坐标；图标走注册表；OPEN-195-1~5 选型/铭牌/空槽/分组/组件落点待决；落码另出执行单 | 落码实测：`.memory__cabinet > .memory__row > .memory__shelf[--n] + .memory__labels`；四件 `136×52 / 96×120 / 296×328 / 144×256`（css `68×26 / 48×60 / 148×164 / 72×128`）；首页 `?t=0` 昼态改前/改后 **diff 0 字节**；柜体上下 12px / 左右 8px 壁厚 + `--shadow-float` + `::before` 柜内顶影；承板 2px（`--line-1` 亮线 + `--line-3` 暗线）；分组 01+02 / 03+04 靠 `row` 写死；筛选改 `buildCabinet()` 重排；空槽 `+ add a memory`。踩坑三条：`px()` 用绝对坐标故 `fn(buf,0,0)` 偏移必须传 0；`pal32` 而非 `HEX` 才是渲染调色板；页面级 `canvas{position:absolute;width:var(--size-stage-width)}` 需 `.memory__item canvas{position:static;flex:none}` + 内联 w/h 覆盖
| R196 | `R196-me-surface-default.md` | Me 页底色归位：`.me` 与 `.me__nav` 由 `surface-overlay` 改 `surface-default`（两行）。依据 `design-spec.md:140`「页面底 → surface-default」；实测量化：Me 页容器与页底 ΔL\*=**0.00**（昼/夜均 0），Memory 页同项 **2.27 / 4.71**。改后面差恢复，`.list--boxed` 的 `line-1` 边框回到 R179 成立前提 | **已落码（五条断言全过）** | 断言1 me==memory 昼 `rgb(249,248,251)` / 夜 `rgb(24,18,34)`；断言2 me__nav 与 me 逐值相等（滚动到底 `scrollTop 82=max`、nav 停 top 0 高 56，无浮起色带）；断言3 ΔL\* 昼 **2.27** / 夜 **4.71**（改前均 0.00）；断言4 截图 `preview/p2/r196-me-day.png`、`r196-me-night.png`；断言5 preflight **11/11 PASS**、SS 5 open / 16 note、house 0/0。未动 `.stage` / `.memory` / `.list--boxed`、未新增 token；`.stage` 换 default 属另批次 |
| R197 | `R197-roadmap-priority-sequence.md` | 工单宏观调度：20 条未闭环分 P0 地基（R189 探针/R193 House 复核/R196 Me 底色）→ P1 口径拍板（R186 C2/C3、R188 G3、R178 v8、R179 页底色、R176 P2、R141 方向、R157 复核、R138 追溯）→ P2 DS 收口（R194 网格/R139 B 段/R185 页面层/R135 B 段/R187 豁免/R188 G1）→ P3 App 落码（R195 设计稿/R176 P2 动码）；含 9 组冲突处置（R158 并入 R159 销账、R146 N7 作废、材质三条同轮、R139 前置 R185、R194 DS-06 前置、G2 并入 R185、C3/G3 合并、R157 基线复核、R101b/R103 销账） | **待执行（调度方案，不改产品码）** | 门禁真值 11/11 PASS、SS-1 5 open；整跑探针崩溃属中间态单跑取真值；前置链：R189→复验可信、R194 DS-06→07、R139→R185、R178 v8→R181 段二、R195 稿→落码单；销账：R158 并入 R159、R154 更正已落码（tier-pill 0 残留）、OPEN-31/135-5/2 归 R135 B 段 |
| R198 | `R198-memory-item-affordance.md` | Memory 陈列物件可点击化（承接 R195 落码）：段一接触影用 `drop-shadow` 形贴影（`--color-ink-900` 26%/10%，夜压到 16%/6%），不用椭圆伪元素、不进 canvas 像素；段二 hover 用同一 `filter` 串联第三层轮廓光（`--color-violet-400` 30%）+ 承板聚光 `::before` 径向 12%，`--motion-feedback` 120ms，禁 `scale`/`translate`；段三 `.memory__label` 由 `div` 升 `button`（`data-act="memo-open"`、`aria-label`、`chevron-right` 16px 淡入、`min-height:44px`、`:focus-visible` 走 `--focus-width`/`--focus-color`） | **已落码**（随 R199 A+ 一并落：接触影 `1px -1px 0 .10 + 0 2px 2px .22`、hover 双圈 4px/60% + 8px/28%、铭牌 `BUTTON` + `data-act="memo-open"` + `aria-label` + 聚焦环；A3 断言实测通过） | 12 条断言：影数 2→hover 3、canvas 尺寸与 R195 基线逐值相等、夜/昼 alpha 比 0.615、按钮 4 个且命中区 ≥44、Tab 四连可达、Enter 派发 `memo-open`、reduced-motion 四过渡归 0、preflight 11/11、首页 diff 0；不新增 token、不加 `!important`、不改 `paintMemo*` 与承板；OPEN-198-A 落点 / B 光强 / C 命中区范围 / D 尺寸行去留待拍板 |
| R199 | `R199-memory-cavity-depth.md` | 柜腔凹陷感与隔板空间感（设计单，不落码）：诊断「柜内是平的」为五条缺光（顶部内壁投影太浅、口沿无咬边、承板无厚度与板下影、每格无纵深、`row` 空容器多一层）；给三版视觉 A 单条 inset（对照下限）/ B 四向渐变栈（推荐，`background` 四层 + `inset 0 2px 8px`，昼夜两套 18%/26%）/ C 四角加重；隔板部分给「板上亮下暗 3px + `::before` 板下投影 8px + `--depth` 逐格压暗」；并给去一层方案 B1 留 row（5 层）/ B2 删 row 走 grid（4 层） | **已落码（清爽版 + 铭牌升按钮，2026-12-22 三次收；A+ 因「油膜感」被否）**：`.memory__cabinet` 去 `border`（白厚框退役，E5 线影同体随之消失）→ `padding:12px 8px` + 三层 `background`（顶灯径向白 .85 / 纵向 .12→.06→.02→.06 / 整体压 .03）+ 五条 `inset`；`.memory__shelf` `border-bottom:4px` 实体板 + `::after` 板顶 1px `--line-1` + `::before` 板下 4px 渐隐影；每格靠板压暗 .09 + 每格左右 5% 竖隔（`calc(100% / var(--n))` repeat-x）；夜态板面取 `--color-surface-overlay`。实测 `border:0` / `inset:5` / `shelfBorder:4px` / `label:BUTTON` / `gap:4`(板厚) / 首页 diff 0；preflight 11/11（elevation 由 1 note → 0 warn）。（另有三版设计稿存档：`notes/R199-memory-cavity-drafts.md`：`preview/memory-cavity-{a,b,c}.html` + 昼夜 6 图 + 基线 2 图；只替换 `.memory__cabinet`/`.memory__shelf` 两段、删两组伪元素、零新 DOM、house 零改动；昼态腔体上下差 A 4.1 / B 38.9 / C 43.9 L*，D3 B 20.9 · C 16.1、D4 B 4.4 · C 4.2，夜 B/C 10.8/11.4） | 10 条断言（渐变层数 A0/B4/C5、腔体上下亮度差 ≥6 级、口沿咬边 ≥3 级、板下影 ≥4 级、DOM 深度 4/3 层、4× 放大无 banding、canvas 尺寸与 R195 基线相等、板厚 ≤3px、childElementCount 未增）；不新增 DOM 层、不做 neumorphism 双影、不加木纹玻璃、不改 paintMemo*、不新增 token |
| R200 | `R200-tabbar-spec-sync.md` | TabBar 规范同步（用户问「为什么 TabBar 没同步组件库规范」）：R194b 玻璃槽只挂在 `.tabbar .pillbar`(0,2,0)，被 R110 的 `.tabbar .pillbar[data-surface="chrome"]`(0,3,0) 按特异性+源序盖成实心 chrome 面 → house 走 92% 白 / 样张走 48% 槽 / 规范两句话对打（`design-spec:401` sunken+line-2 vs `material-spec:443` chrome 面夜昼同值）。收口：chrome 段只留语义标记；§3.9 新增「底栏玻璃槽」七行表 + 实测；`389` tone 句改「chrome 不改写 tone（house=secondary `#BCA8FF`）」；`401` 三级轨改完整配方；storybook 眉标 `3 variants`→`3 layers · size × surface` + 导语 + 样张 caption | **已落码（产品与样张逐值相等）** | 8 条断言全过：昼面 `color(srgb .976471 .972549 .980392 / .48)`、夜 `…/ .6`、内影三条（`line-2` 60% + `rgba(0,0,0,.26) 7/12/−7` + `rgba(255,255,255,.35)`）、`blur(10px) saturate(.88/.9)`、未选/选中字 `rgb(84,81,89)`/`rgb(29,25,38)`、滑块 `rgb(188,168,255)`/`rgb(80,54,169)`，house 与 `#tab-states` 逐项相等（`EQ track/shadow/bf true`）；未动 tokens 键值、R194b 数值、pill-tab.js；OPEN-200-A `--color-chrome-surface` 无消费点待销账、OPEN-200-B 昼夜混比无门禁断言；旁证 `UI-12 house-app.html:209` 为并行 Memory 线中间态，非本单 |
| R201 | `R201-tabbar-groove-no-bottom-light.md` | 底栏玻璃槽去「槽底白线」（用户：「材质底部好像还有一条白线」）：归因 R194b 的下沿回光 `inset 0 -1px 0 --rim-light`（白 35%）在半透明面上烧成亮边 + 内环 `--line-2`（60%）压房间插画读成白描边。收口：`box-shadow` 三条降两条（`line-1` 30% 环 + `rim-shade` 7/12/−7 上沿内影）；`material-spec §3.9` 内环行改写「底栏例外」、下沿回光行改「撤·不要加回」、实测改「内影两条」；`design-spec:401` 配方同步；storybook 样张 caption 同步；`index.html` 由 sync 重生成 | **已落码** | 产品与样张逐值相等（昼 `.48` / 夜 `.6`、内影两条 `color(…/.3) 0 0 0 1px` + `rgba(0,0,0,.26) 7/12/−7`、`blur(10px) saturate(.88/.9)`）；像素扫描槽底无近白像素；`preflight` **11/11 PASS**（`components@0545fc39`、`storybook@53ab030c`、`house@4d99652d`）；E5 warn `.memory__cabinet` 属并行 Memory 线，非本单；未动 48%/60%、blur 键、滑块受光、tokens 键值 |
| R202a | `R202a-icon-set-dual-weight.md` | 图标全集双字重 + 收成唯一组件：从 pixelarticons 2.4.2（MIT）拉到 **127 个 outline / 29 个 filled**（源里 53 个 `-solid`，UI 常用约 30；不补画、不混集）；`tools/build-icons.mjs` 重写为扫描式双字重构建器，`icons.js` 出 `uiIcon(name,weight)` / `uiIconWeights` / `uiIconNames`（保留 `mhIcon` 别名）；`components.css §15 .icon` 尺寸 24/16/32 走 token；`#icons` 卡改 Outline/Filled 切换 + 全集网格（舞台 **4 列 × 81.75px**，修前被 `#workpreview-stage .states` 压成 2 列 179.5px） | **已落码（本线）** | 0 新增 token；`check-ui` 图标白名单 `!==31` → `<31`（放宽：只许增不许减）；`preflight` **11/11 PASS**（`storybook-ui.html@ee3f4f80`、`icons.js@edc2388b`、`components.css@2efeb258`）；证据 `/tmp/ic_outline.png`、`/tmp/ic_filled.png`；OPEN-202-A 是否要求每颗都有 filled（补齐须换双风格图标集，与混集铁律冲突）/ B 旧名 `grid`·`book`·`table` 已不在源内 / C 是否按业务分组 | 不补画 solid、缺则只出 outline；不动 Tool box 的 `.glyph` 后代选择器 |
| R203 | `R203-memory-board-slab.md` | Memory 陈列柜板块面（用户连否五版后定稿）：取消描边组织，隔板改成一块 12px 直角亮面（`border-bottom: var(--space-12) solid var(--board)`、`margin-inline:0`、无圆角、不新增容器），柜体撤 `--shadow-rest` 只留一道内影，柜顶补 12px 亮带；物件影烘进 canvas（沿底边横摊的像素硬带，左出 1 颗粒/右出 3 颗粒、3 颗粒递减），撤 `drop-shadow` 与 hover 光晕；铭牌下改两枚 pill（日期 `calendar-sharp` / 回忆数 `images`，`--radius-pill`）；hover 加 canvas 内扫光 + 三颗像素十字星；二轮：撤柜顶白杠、扫光收宽、行最小高度按满载最高件算、切筛选走 320ms 线性高度收 + 物件按 `--i` 依次抬起；三轮（用户连否两版多层方案）：材质收到**两层**（柜体腔色 + 一道口沿内影 `inset 0 8px 28px -8px .075/.30`；隔板纯色块 + 板下影），板下影改**斜线四边形**（`clip-path` 底边两端内收 8px，昼 `.07→.058@45%→.016@80%→0`）、柜体加一道极浅围合线（`--line-seam` 再混 42%，昼实测差 23 级），物件影 **4 档**（`.34/.20/.10/.04`）+ 越出物件的横向端部线性淡出、影色改中性 `rgb(40 34 54)`、原画伸出影统一抹平，扫光改**硬光暖色**（带宽两档 `.16/.07`、向 `(255,238,202)` 混、无 blur） | **已落码** | 门禁 **11/11 PASS**（`house@19769478`）；首页 `?tab=home&t=0` 像素 diff `None`；样张 `preview/p2/r203-{day,night,day-hover,night-hover,desk,wall}.png`；`tools/shot-cdp.mjs` 补 `--hover-wait` / `--settle` 两个参数 |
| R204 | `R204-tabbar-groove-shadow-lighten.md` | 底栏玻璃槽上沿内影收浅（用户「内阴影有点太深」）：`inset 0 7px 12px -7px --rim-shade`（昼 α .26 / 夜 .40）→ `inset 0 5px 9px -5px`（`rim-shade` 混 42% → 昼 **.109** / 夜 **.168**）；偏移/模糊各收 2/3px，槽深改由「48% 半透面 + `line-1` 内环 + 一道淡咬边」合力；顺带修正 material-spec 形态表 chrome 行残留的 `line-2` / `rim-light` 回光口径（R198/R201 已废） | **已落码（本线）** | 0 新增 token、未改 `--rim-shade`（§5.2 共享键）；槽口行均值昼 `(171,150,166)→(181,159,175)`、夜 `(63,49,71)→(67,51,75)`；`preflight` **11/11 PASS**（`components.css@257b4990`）；证据 `/tmp/fin_day.png`、`/tmp/fin_night.png`；OPEN-204-A 槽口/槽底最小 L\* 差是否加门禁断言 / B 夜态是否单独一档 | 不改面 48%/60%、不加回下沿回光、不动滑块与字色 |
| R206 | `R206-thumb-no-edge-lines.md` | 底栏两件去「假描边」（用户连纠两次：「最上面和最下面的线」指的是**按钮**，不是容器/背景；R205 方向已全部回滚）：归因 = §3.8 `1px solid transparent` 占位边框 + 整档 `--edge-inner`（白 55%）在紫面上叠成**一圈亮描边**（改前滑块顶 `rgb(240,235,255)` / 底 `rgb(221,211,255)`，面色 `rgb(188,168,255)`）。收口：`.pillbar__thumb::before` 与 `.tabbar .tab-add::before` 改 `border:0` + 柔光（滑块 `inset 0 1px 1px` / 加号 `inset 0 2px 2px -1px`，皆白 26%）；`material-spec` 加 v8 行 + §3.8「例外·底栏两件不画边」+ §3.9 滑块格与规则 3 改写 + §6 补例外；`design-spec` 4.1 加号/Tab 立体/4.1.1 ③§5.2 四处残留一并修，`DESIGN-RULES §6` 与 `docs/playbook/design-language §3.1a` 补跨项目口径；新挂 OPEN-207（`--sheen-strong`/`--bevel-*`/`--rim-light` 零消费） | **已落码（本线）** | 0 新增 token；改后滑块顶 `rgb(229,222,255)`→`rgb(216,205,255)` 11 行单调衰减（柔光非线）、底 `rgb(188,168,255)` 纯面色；夜顶 `rgb(130,112,194)`→`rgb(89,65,174)`、底 `rgb(80,54,169)`；`preflight` **11/11 PASS**；证据 `/tmp/bars.png`、`/tmp/aw3_stack.png`；OPEN-206-A `.btn` 上深底会复现 / B `--edge-inner` 是否降级为「浅底专用」/ C 滑块 1px 与加号 2px 柔光是否统一 | 不改面值、不改 `--sheen-face-action`/`--edge-inner`、不动容器玻璃槽、不给滑块加回 1px 线 |
| R184b | `components.css` L1 bar + `storybook-ui.html` 预览栏 | 预览栏去乱 + Tab 三层级：① 删副切换器的 2px 内下划线页面补丁（宽=文字宽、贴着字底、下面无轨，读成文字下划线），回归 line 的 12% 面块；② 两切换器加 `INDICATOR`/`CONTENT` 维度标签，间距 11→20；③ 撤 `.panel__row--sub` 底缝；④ 新增 L1 分区级 `.pillbar[data-variant="bar"]`（整宽等分 + 容器底 1px 轨 + 2px 压轨条）；⑤ §3.9 补三层级与「下划线三件套」+ `::after` 命中热区陷阱 | **已落码（本线）** | L1 实测 44h / 375w / 轨 1px / 条 2px×109（项宽 125−16）；caption 同步改；`preflight` 11/11 PASS（`index.html@8b50677f`） |
| R208 | 凸起件不画 1px 亮线（按钮/滑块/加号） | components.css / tokens.css | notes/R208-no-1px-edge-lights.md |
| R209 | [凸起件顶边 1px 亮线](R209-top-1px-line.md) | 材质 · 按钮/滑块/加号 | 2026-12-22 |
| R210 | [primary 跟随底栏选中块](R210-primary-follows-tab-chip.md) | 材质 · CTA | 2026-12-22 |
| R211 | [凸起件顶线贴顶 + primary 面回滚](R211-top-line-flush.md) | 材质 · 按钮/滑块/加号 | 2026-12-22 |
