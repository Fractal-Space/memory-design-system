# R134 · 17 类组件优先改好（工单）

- 号：R134（领号 2026-12-21）
- 状态：**P0 已落码（2026-12-21）**；§6 记实现、六项待决的判定与剩余项
- 上游：R133（Tab 六态）+ `material-spec.md` **v5**（soft-flat 定调、四问判定、品牌色两角色）
- 范围：用户 2026-12-21 给的 17 类清单，按「外壳 → 容器 → 选择与输入 → 浮层与反馈 → 基础」顺序施工

---

## §0 判定口径（三句，施工时只认这三句）

1. **四问定材质**：浮起来多少 → 影；是不是两个独立物 → 线；凹进去 → 面差（`surface-sunken` + `inset 1px`）；只是分组 → 留白。例外只有 `material-spec` §2 硬规则 7 那五个。
2. **品牌色两个角色**：提交级动作（`action-primary` 面）+ 选中/当前态唯一定色（12% 面 / `nav-ink` / `toc-no` / 未读点）。**除此之外不染品牌色**——尤其「未选中 / 未完成」不许用紫。
3. **线预算**：常态边 `line-1/2`；`line-3` 只给 E0′ 围合（且不挂影）；`line-accent` 只作 **2px 侧条 / 1px 教练框**（语义标记），**不许描在按钮/开关面上当选中边**。

---

## §1 P0：四处已确认违规（有数值，先修这四处）

| # | 位置 | 现状（实测） | 违规 | 改成 |
| :--- | :--- | :--- | :--- | :--- |
| 1 | `.alert-dialog`（`components.css:948`） | `box-shadow:0 0 0 1px var(--line-2), var(--shadow-raised)` | **线影同体**（硬规则 7 第 ⑤ 条）；R130/R131 清过同类 6 处，这处漏了。UI-28 的 E5 只扫「`border` 实体边 + 非 inset 影」，抓不到 `box-shadow` 里的 `0 0 0 1px` 环 | 昼：只留 `--shadow-raised`；夜：只留 `0 0 0 1px var(--line-2)`（与 `.menu` 同口径）。对话框在白卡上是**浮起来**的，不是「影读不出的幕上」，所以取影 |
| 2 | `.tools button[aria-pressed="true"]::before`（`:80`） | `background: 14% 紫` + `border-color: var(--line-accent)` | **线套线**：紫面上再描一道紫边（`line-accent` ≡ `action-primary`）；且 `line-accent` 的角色是 2px 侧条/1px 教练框 | `border-color: transparent`；选中只靠「14% 紫面 + `--sheen-face` + `--edge-inner`」 |
| 3 | `.meter[data-rows] .meter__cell::before`（`:1400`） | 空点 `color-mix(action-primary 16%, surface-overlay)` | 两处：①「未完成」染了品牌色，违反角色 2；② 8px 点上 16% 与 100% 的浓度差读不出「还差多少」 | 空点改 `var(--color-surface-sunken)`；完成点仍 `action-primary`。`data-state="low"` 的降压规则同步改成压**完成点**、不碰空点 |
| 4 | `.sheet__panel`（`:1298`） | `border-top: 1px var(--line-1)` + `radius 20 20 0 0`，无影 | 遮罩（`alpha-popup`）已经提供面差，再描 1px 是**同一处重复信号**（四问：这只是分组 → 留白/面差，不是线） | 删 `border-top`；面板边界交给遮罩面差。若实测在上沿看不出边界，改用 `--shadow-raised` 朝上，不许「线 + 影」同时上 |
| 5 | 图标变体（`tools/build-icons.mjs` + 4 个页面的 `data-icon`） | 全仓 `-sharp` 引用 **76 处**：`sofa-sharp` 26 / `images-sharp` 25 / `smile-sharp` 17（**68 处，有 base 版**）+ `info-box-sharp` 6 / `undo-sharp` 2（8 处，源头只有 sharp） | 规范原写「一律取 `-sharp`」，是**用户 2026-12-21 明确否掉的口径**：sharp 把四角填满成直角，是全场唯一不带圆角的形状 | 见 §1c：68 处换回 base，8 处保留并登记 |

## §1c 图标：sharp → base（用户指令，2026-12-21）

**结论**：**默认用 base（default）**；`-sharp` 只在源头没有 base 版时用，且必须登记。`design-spec` §4 已按此改写（R134，2026-12-21）。

**依据（可复核）**：`sofa.svg` 顶梁 `M5 3h14`（左右各让 2），`sofa-sharp.svg` 顶梁 `M3 3h18`（铺满到边）。base 内缩的那 2px 就是 2px 像素圆角，与 §4.4「角部只有一个来源」同一条语言；sharp 的四角是实心直角，16px 下读成「四角填了块」。

**可换 / 不可换**（`icons/pixelarticons/` 实测）

| 图标 | base 版 | sharp 版 | 处置 |
| :--- | :--- | :--- | :--- |
| `sofa` / `images` / `smile` | 有 | 有 | **换回 base**（引用 68 处） |
| `info-box` / `undo` / `calendar` | **无** | 有 | 保留 sharp，规范表内已标「sharp（无 base）」 |

**施工顺序（顺序错了图标会消失，不会报错）**

1. 先改引用：`sofa-sharp` → `sofa`、`images-sharp` → `images`、`smile-sharp` → `smile`。分布：`house-app.html` 10、`index.html` 33、`storybook-ui.html` 33。
2. 再改 `tools/build-icons.mjs`：`SHARP` 收窄为 `['info-box-sharp','calendar-sharp','undo-sharp']`；`BASE_FALLBACK` 追加 `'sofa','images','smile'`；脚本头部注释与生成模板里的「规则：一律 -sharp 方角变体」同步改成「默认 base，无 base 才 sharp」。
3. 最后 `node tools/build-icons.mjs` 重建 `design-system/icons.js`。
   - **为什么必须先 1 后 3**：`uiIcon(name)` 找不到键时**返回空串**、不抛错——先重建会让 68 处图标静默消失，页面只是变空，门禁抓不到。
4. 校验：`grep -rho "[a-z-]*-sharp" house-app.html index.html storybook-ui.html | sort | uniq -c` 应只剩 `info-box-sharp 6` + `undo-sharp 2`；`calendar-sharp` 未挂界面。
5. 实拍：底栏三键 16px 下 base 版的四角内缩（2/16）会不会读成「缺角」——若糊，改用 **24px 绘制再缩到 16 的整数落点已经不允许**（§4 禁 0.83 缩放），只能接受或换颗图标。这条必须出图判定，不许口头通过。

## §1b 已核为合规（不要动，避免下一轮误改）

- `.list--boxed`：`1px line-3` + `radius 16` + **无影** = 标准 E0′ 围合（`material-spec` §2 第 61 行原话）。**不是越级**。
- `.list__row` 三态：hover `ink 8%` / active `ink 14%` / selected `紫 12%` + `idx` 转紫 + 无 4px 左条（R126 OPEN-10）= 合规。
- `.tab-add`：`sheen-face-action` + `edge-inner` + `shadow-raised`，`:active` 回落 `shadow-rest` + `translateY(1px)` = 三通道齐、按下有回弹，**作为其余按钮的参照样板**。
- `.pillbar[data-surface="chrome"]`：`chrome-surface` + `inset 1px chrome-line` + `backdrop-filter` = 玻璃例外（硬规则 7 ②），保留。
- `.field` 的 `2px line-2` 边：**唯一例外，保留**（注释已写明理由）。要在 §2.2 线预算表加一行登记，否则会被人当错误「纠正」回 1px。

---

## §2 逐类清单（17 类，按施工顺序）

| 组 | 组件 | 类 | 实测 | 判定 | 动作 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| 外壳 | Tab bar | `.tabbar` | 1 组；`.tab-group` 1、`.tab-add` 1；48 高、`radius 14` | 合规 | 只补 `:focus-visible` 断言；`chrome` 面不动 |
| 外壳 | Nav | `.nav` | 2（memory / me）；顶栏 `.topnav` 已在 R133 完工 | 合规 | 不动；本轮只核 `.nav` 与 `.topnav` 的**同名规则是否分叉**（两处 `nav-*` 前缀不同，勿合并） |
| 外壳 | Tools | `.tools` | 1；48 方块、静默无底、hover 出面 | P0-2 修选中边 | 见 §1 #2 |
| 容器 | List | `.list` / `.list__row` | 3 组、7 行 | 合规（§1b） | 只补 disabled 态核对：`.list__row:disabled` 有 `text-disabled` + `cursor:default`，但**没有禁用面**——disabled 行与普通行视觉只差字色，需实测 390 下是否够 |
| 容器 | Stat row | `.stat` | 2（trial / AI credits）；`padding 2 12` | 待定 | 读数走 `action-primary`（属「强调」角色，允许）；`data-state="low"` 用 **700 字重**表达——像素字体加粗会糊边，改 `letter-spacing` 收紧或给数值加 12% 底色块，二选一后实测 |
| 容器 | Meter（点阵） | `.meter[data-rows]` | 2 条、60 格 ×2；点径 8、行距 2、总高 28 | P0-3 | 见 §1 #3 |
| 选择与输入 | Pillbar | `.pillbar` / `.pillbar__item` | 2 组（mode / lang）、6 项；R133 已有 hover 8% / active 14% / `scale(.96)` | 合规 | 不动；`xs` 下 `thumb` 隐藏、选中走 `::before` 10% ink，需在 `design-spec` 补一句「xs 无滑块」 |
| 选择与输入 | Button | `.btn` | 9（primary 1 / secondary 8 / `--sm` 7 / `--icon` 2） | 待验 | 六态（rest/hover/active/selected/disabled/focus）已有定义，但要逐条实测 `--sm` 与 `--icon` 两种尺寸下 **pressed 是否是 1px 下沉 + 面降一档**；`.btn` 不许再用 `::before` 页面级覆写（R122 回滚过） |
| 选择与输入 | Field | `.field` | 2；48 高、`radius 12`、2px 边 | 合规（例外） | 见 §1b；核 `:focus` 时 `outline 3px` 与 2px 边**同时存在**会不会读成双层框——若会，focus 时把边降到 `line-accent` 1px（衬在 outline 内侧） |
| 选择与输入 | Toggle | `.toggle` | 2；轨 `line-3`、选中 `line-5`、thumb `sheen-face + sand-200` | 待定 | ① `.toggle__track::before` 用 `--sheen-soft`（旧族），需在 `tokens.css` 该 token 旁标注「线性顶光条，非旧四向受光」，否则下轮会被当弃用清掉；② 补 `:checked` 的 **hover/active**（现在只有 `:checked` 静态态） |
| 浮层与反馈 | Alert dialog | `.alert-dialog` | 2（add-popup 等）；`radius 20`、L3 面 | P0-1 | 见 §1 #1 |
| 浮层与反馈 | Sheet | `.sheet` | 2（调色板、面板）；`radius 20 20 0 0` | P0-4 | 见 §1 #4 |
| 浮层与反馈 | Menu | `.menu--sheet` | **DOM 实测 0**（表里写「1 组 3 项」） | **阻塞** | 先查 `house-app.html` 的 JS：是运行时生成（则改动后要在打开态下测），还是 R13x 已下线（则从清单剔除、改记 `.menu` 本身）。不确认不动手 |
| 浮层与反馈 | Notice | `.note` | 3 | 待定 | `.note` 只有字体规则、**没有面**（`components.css:1133`）；带面的是 `.notice`（`:843`，R131 已去影留线）。表里「提示条」若指 `.notice`，需把工单口径写清 `.note` ≠ `.notice`，否则会照着错名字改 |
| 基础 | Icon | `.glyph` | 52；只有 `display:grid` + svg 尺寸，`shape-rendering:crispEdges` | **P0-5 变体反转** | 见 §1c：68 处 sharp→base、3 颗无 base 保留；`.glyph` 本身不动，尺寸走 `--size-icon` / `--size-icon-sm` |
| 基础 | Label | `.label` | 9 | 待定 | `.label` **不是独立类**（是 `.pillbar__label` / 按钮内 span）。若要它成为基础件，需先在 `components.css` 定义 `.label` 的字号/行高/不许继承，否则「9 个 label」无法统一 |

---

## §3 验收断言（改完逐条跑）

- `node tools/preflight.mjs` → **PASS 9/9**，且 UI-28 的 E5 断言数**不增加**。
- 静态检查：`.alert-dialog` 的 `box-shadow` 里不再出现 `0 0 0`；`.tools` 选中态不再有 `border-color`；`.meter[data-rows]` 的 `::before` 初值不含 `action-primary`；`.sheet__panel` 无 `border-top`。
- 渲染检查（headless，390×844 dpr3 + 1440 dpr2，昼/夜各一遍）：`list` 7 行、`stat` 2、`meter` 2×60、`btn` 9、`field` 2、`toggle` 2、`alert-dialog` 2、`sheet` 2、`note` 3 的 rect 均非 0（需要先切对应视图/抽屉，静态首屏拿不到）。
- 四项自检：层级（面/线/影不混）· padding（无补偿值）· 移动端（375 不溢出）· 多语言（文案变化不改面宽）。
- 对比图存 `preview/p3/r134-*.png`，昼/夜成对，不许只给昼。

## §4 不做

- 不动 `.topnav`（R133 已定版，除 `:focus-visible` 断言外不再改）。
- 不给任何组件加第二道环、第二层边、第二个影。
- 不引入新 token；要新增必须在 `tokens.css` 定义 + 进 `material-spec` §5 下线表对照。
- 不为了「统一」把 `.field` 的 2px 改成 1px（§1b）。
- 不在页面级写 `.btn::before` 之类覆写（R122 教训）。

## §5 待决（施工前需一句确认）

1. **`.menu--sheet` 到底存不存在**——决定浮层组是 3 类还是 2 类。
2. **`.stat` low 态的表达方式**：700 字重（现状）vs 数值底色块。像素字体加粗会糊，倾向后者。
3. **`.field` focus 双层框**：2px 边 + 3px outline 是否读成两层，需实拍判定。
4. `.note` vs `.notice` 的命名口径：表里 3 个「提示条」实际是哪一个。

---

## §6 落码记录（2026-12-21，P0 四处 + 六项待决已判）

用户只发一个 `R134`，按「先修 P0，其余凡有实测可判的一并做掉、判不了的写清为什么」执行。

### 6.1 P0 四处（全改完）

| # | 文件 | 改法 | 实测断言（computed） |
| --- | --- | --- | --- |
| 1 | `components.css` `.alert-dialog` | `0 0 0 1px line-2 + shadow-raised` → 昼只 `--shadow-raised`；新增 `html[data-mode="night"] .alert-dialog{box-shadow:0 0 0 1px line-2}` | 昼 `rgba(0,0,0,.1) 0 8px 24px`（无 `0 0 0`）；夜 `0 0 0 1px`（无外影） |
| 2 | `components.css` `.tools …[aria-pressed]::before` **＋** `house-app.html:130`（页面层同一处） | `border-color:line-accent` → `transparent` | 选中按钮 `::before` `border-top-color = rgba(0,0,0,0)`、`border-width 1px`、面 12% 紫仍在 |
| 3 | `components.css` `.meter[data-rows] .meter__cell::before` | 空点 `action-primary 16%` → **`ink 14%` on overlay** | 空点 `#DFDEDF`；60 格生成正常（`data-n 20 × 3`） |
| 4 | `components.css` `.sheet__panel` | 删 `border-top:1px line-1` | `border-top-width 0px / style none`；昼夜间上沿靠遮罩面差仍分得开（证据第 ④ 行） |

> P0-3 与工单有出入：工单让改 `surface-sunken`，实测它相对卡片面只有 **1.05:1**（`#F4F3F7` on `#FFFFFF`），8px 点上等于没有格子；改 `ink 14%`（≈1.36:1），亮度与原 16% 紫相当，且不再染品牌色。已验证：`surface-sunken` 方案在截图里空点消失。

### 6.2 六项待决的判定

| 待决 | 判定 | 依据 |
| --- | --- | --- |
| `.menu--sheet` 是否存在 | **存在**，运行时在 `#tools-popup` 内（`house-app.html:862`，静态首屏量到 0 是因为抽屉未开） | `grep` 命中 house-app/storybook/preview 三处 + `.menu--sheet` 组件规则 `components.css:762`；浮层组按 3 类算 |
| `.stat` low 表达 | **两条路都不选，换 feedback-warning** | `font-weight:700` 是空操作（computed 仍 400，DM Mono 单字重 + `font-synthesis:none`）；底色块会读成「选中」（品牌色角色 2 被占用）。warning 对比：昼 5.31:1 / 夜 8.77:1，工单原注「夜里 2.62:1」不成立 |
| `.field` focus 双层框 | **成立，会读成框里套框** | 2px 边 + 3px 实环 + 2px 缝（证据第 ⑦ 行 BEFORE/AFTER 对比）；改「边转 accent 当主框 + 环退 30% 光晕」，不缩边宽、无 1px 回排 |
| `.note` vs `.notice` | **两者都要写清，代码不动** | house-app 3 个全是 `.note`（`pal-readout` / `pal-side-sub`，纯文本无面）；`.notice` 在 house-app 为 0、在文档站 23 个（R131 已去影留线）。「提示条」不可混称 |
| `.label` 是否成基础件 | **不成**，只作子选择器 | 定义裸 `.label` 会改掉所有按钮文字的行高/字重；已写进 `design-spec` §4.1.1 尾注 |
| `.list__row:disabled` 是否补禁用面 | **不补**（只 `text-disabled` + `cursor:default`） | 补面会与 hover 8% / selected 12% 抢同一层信号；行本身可读，禁用是「降一级」而非「换材质」。已记入 `design-spec` §4.6 判定之外，留观察 |

### 6.3 顺带补的两处（工单 §2 里标「待定」）

- **Toggle 补 hover / 按下**：`components.css` 原有 rest / checked / focus / disabled 四态，缺 hover 与按下。按行语法补：未选 hover = 上层面 `ink 8%`、按下 `14%`；已选不换轨色，内面 60% → 66% / 74%。**不用 `--line-4/5`**——那两阶是「强调 / 座圈」语义，会被读成已选。
- **Button `--sm` / `--icon` 按下**：核为合规，不改码。`--face:--face-press` + `--sheen:none` + 子元素 `translateY(1px)` 在两种尺寸下同样生效（证据第 ⑧ 行）。

### 6.4 验收

- `node tools/preflight.mjs` → **PASS 9/9**；UI-28 E5 断言数未增加（elevation 0 error / 0 warn）。
- 静态：`components.css` 内 `.sheet__panel` 无 `border-top`；`.tools` 选中态无 `line-accent`（组件层与 house-app 页面层都清）；meter 空点初值不含 `action-primary`；alert-dialog 的 `box-shadow` 无 `0 0 0`（夜间分支除外）。
- 四项自检：层级（线/影/面差各归一处，无叠加）· padding（面块 inset 均取条目内边，无补偿值）· 移动端（430 真机截图 + 500 宽无溢出）· 多语言（本轮无新增文案，读数文案由 `data-days` 驱动，`1 day` / `N days` 单复数已有分支）。
- 证据：`preview/p3/r134-p0-pass.png`（7 组 × BEFORE day / AFTER day + AFTER night；BEFORE 用旧声明原件还原，不是凭记忆画的）。

### 6.5 剩余（未做，留号内）

1. `.btn` 的 `:focus-visible` 断言只做了代码复核，没跑键盘遍历实测。
2. `.menu--sheet` 运行时形态（抽屉打开态）没截图为证，只量了 DOM 存在。
3. `tweaks.html` 未过这一轮的四问（本轮只扫了 design-system + house-app + storybook）。
4. `material-spec` §2.1「分界缝」表未加 `.field` 的 2px 边（改登记在 `design-spec` §5.5，避免与并行会话正在改的 v5 冲突）。
