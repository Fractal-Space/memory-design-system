# R146 · 站级急单：先把「大效果」做干净（导航 / 目录 / 版面 / 密度）

- 提出：2026-12-21 · 触发语：「网站大效果优先，导航、目录这些大的重要的先改，整体更干净收敛，先不要扣细节」
- 性质：**急单**，取代 `R144` 的任务顺序（任务内容沿用，顺序按本单）；**只做站级**，不碰 house-app
- 口径：只碰 `storybook-ui.html`（+`i18n/messages.js`）；不碰 `tokens.css` / `components.css`
- 实测基线（1440×1000，`?boot=0`）：`docH` **13,378**；顶栏 **57** 高；左栏 **220×912**；右栏 **424×912**；主栏只剩 **700** 宽；目录 **32 条常显**

---

## 核心判断（为什么先改这些）

1440 下 `220 + 700 + 424` —— **固定块占 644，正文只剩 700**，这是"看起来乱"的第一因：内容被挤成窄条，密度自然显高。所以急单第一刀不是改字，是**抢回宽度**。

---

## 步骤（严格按此顺序，一步一验收）

> **2026-12-21 顺序调整**：`R147`（IA 重整：顶栏/目录层级）排在本单之前；N1 宽度降为 N7，N2 并入 R147 T3。

### N1 · 右栏默认收起，把宽度还给正文（最大收益）
- 现状：`.workpreview` 常驻 424，无选中时是空面（背景 `rgba(0,0,0,0)`、无面无线）。
- 改法：默认 `display:none`；点卡头 `Preview` 或按 `E` 滑出 424；关闭回到满宽。收起态主栏 **700 → ≥1,100**。
- 不做：不给右栏补面/补线（留给 R139 收尾）。
- 验收：默认态 `main` 宽 **≥1,100**；打开/关闭各一次，滚动位置不跳。

### N2 · 目录三级恢复「默认收起」（原 R144 T5）
- 现状：`32` 条条目常显、10 个分组行，912 高里要滚。
- 改法：混合方案 —— **只默认展开当前章节所在组**，其余收起；`setActive()` 仅在该组未被手动关闭时展开（`tocClosedByUser` WeakSet）；`<details>/<summary>` + 12px chevron，行高 32。
- 验收：首屏目录可见 **3–6 条**；点组头可开合；关掉的组不被滚动强开；键盘可开合。

### N3 · 卡内密度：文案 8 段 → 3 段 + 12px 退回标注（原 R144 T1/T2）
- 现状：`.say+.lead` 171 行；12px 占 55%。
- 改法：每卡三行（meta / EN 一句 ≤90 字符 / 中文折 `<details>`）；正文 14px、行高 1.55；12px 只留 meta、`.card-layer`、`.spec-caption`、代码 token。
- 验收：`.say+.lead ≤80`；12px ≤35%；`docH ≤11,500`。

### N4 · 章节中继：components 21 卡拆 4 组（每组 ≤6）
- 改法：按「输入 / 容器 / 反馈 / 导航」加 `chapter-subhead`；目录二级跟着变。
- 验收：单组高度 ≤3,000；任一 `chapter-subhead` 下 ≤6 卡；目录组名与章节头一致。

### N5 · 顶栏收一层（不新增控件）
- 现状：57 高，右侧并排版本号 / 主题 / 语言 / Export / Open room。
- 改法：版本号降为 `text-secondary` 小字贴左；主题与语言并成一个「设置」入口（菜单内两项）；Export / Open room 保持按钮。
- 不做：不新增图标、不改顶栏高度。
- 验收：顶栏可见控件 **≤5**；1440 与 390 各一张证据。

### N6 · 首屏对位（原 R129，最后做）
- hero 物品 `object-position` 与 `oy=(h-dh)/2` 差 **112px**，先修到一致。
- 验收：1440 与 375 下物品与标题基线对齐，误差 ≤2px。

---

## 明确「先不扣」的清单（降级到批 3）

- 字距收成 1 套、圆角 6 档收 3 档（R142 M3/M5）。
- 删 inset 环/高光、影层级（R142 M6）。
- 未被 house-app 消费的组件（slider / notice / empty-state / selection / tabs / container）。
- token 语义层（R135）、版本切换（R136）、历史老单 OPEN 十条。

> 理由：这些改完，一眼看过去几乎没差别；先做会把"大效果"拖住。

## 验收（整单）

1. `main` 默认宽 ≥1,100；右栏空态消失。
2. 目录首屏 3–6 条，可开合，不被强开。
3. `docH ≤11,500`；`.say+.lead ≤80`；12px ≤35%。
4. `preflight` 9/9 不回退。
5. 证据：1440 / 1280 / 390 各一组前后对照；抽屉开态一张。

## 顺序与工作量

| 步 | 事项 | 预估 | 依赖 |
| --- | --- | --- | --- |
| N1 | 右栏收起 | 0.3 天 | 无（先做，立刻见宽） |
| N2 | 目录收起 | 0.3 天 | 无 |
| N3 | 文案 + 字号 | 0.5 天 | 无 |
| N4 | 拆组 | 0.4 天 | N3 后（文案变了再拆，免得改两遍） |
| N5 | 顶栏收层 | 0.3 天 | 无 |
| N6 | hero 对位 | 0.2 天 | 无 |

合计约 **2 天**，做完 `docH` 预期 13,378 → **≈10,500**。

## 与既有单的关系

- `R144`：任务内容保留（T1/T2/T4/T5 = 本单 N3/N3/N2/N1 对应项），顺序以本单为准；T3/T6（冷启动）已落码。
- `R142`：M1/M2/M4 进本单；M3/M5/M6/M7 降批 3（M7 与 N1 合并）。
- `R139`：B 段的"删 6 条 override / 每卡 1 源"跟随 N1 一起做，只做与右栏相关的部分。
- `R129`：并入 N6。

---

## 执行记录（R148 第 2 单 · N3 + N4 · 已落码 · 门禁 PASS 9/9）

### N3（原 R144 T1/T2）

- **文案 8 段 → 3 段**：R144 T1 已把卡内文案收到 `meta / EN 一句 / 中文折叠`；R152 又把 32 个「中文」折叠删掉，现在是 `meta / EN 一句` 两行。实测量：`<p class="say">` **32** + `<p class="lead">` **3** = **35**（验收 ≤80 ✓，改前 171）。
- **12px 退回「只做标注」**：在页面 CSS 末尾加一组消费方覆盖（不动 `--type-*` token、不动 `components.css`）：
  `.card-seq` / `.ramp-tag` / `.ramp-count` / `.kicker` / `.worktoc__item > span` / `.worktoc__fold-head > b|em` / `.chapter-subhead .count` / `.type-map span` / `.card-copy__label` / `.card .label` → `var(--type-ui)`（14px）/ `1.55`；`.card-seq` 因 components.css 里 `.bento > .card h3 .card-seq` 具体度更高，单独抬到同具体度才生效。
- **实测 12px 占比：76.0% → 32.9%**（1440×1000 可见文本叶 517 → 492，12px 393 → 162，验收 ≤35% ✓）。
- 12px 现在只剩四类：`.meta-label` 32 / `.card-layer` 11 / `.spec-caption` 4 / 色板与 role 的 token 标注（`.swatch b|span`、`.role-swatch b`、`.palette-ramp-step b`，属「代码 token」一档）。

### N4（21 卡拆 4 组）

- 结构改成 4 组，每组 ≤6：**Input 6 / Container 6 / Navigation 3 / Feedback 6**（合计 21）。
  - `icons` 卡从 Display 移到 Navigation（导航/工具行图标集）；`splash` 卡从已取消的 App screens 并进 Feedback。
  - 子标题 `chapter-subhead` 与 `data-toc-label` 同步改名（Input / Container / Navigation / Feedback），目录二级组名与章节头一致。
  - 章节计数 18 → 21。
- 实测（1440）：组数 **4**、每组卡数 **6/6/3/6**、组高 **2,038 / 1,594 / 1,016 / 1,510**（验收单组 ≤3,000 ✓）；目录折组 **9**（foundations 5 + components 4），条目数 2/2/2/2/3/6/6/3/6；`window.onerror` **0**；`#icon-row` 与 `#boot-demo` 移动后仍正常渲染。

### 没做到的：docH ≤11,500

| 场景 | main 宽 | docH |
| --- | --- | --- |
| 改前 | 700 | 13,378 |
| 本单改后 | 700 | **12,521** |
| 模拟 N7 右栏收起（临时覆盖 grid 两列） | 1,148 | **12,489** |

- 结论：宽度几乎不影响总高（−32px），因为中间是**单卡单列**的阅读栏（`.workbench .bento` 明确写成一行一卡），卡片高度由 demo 撑起（palette 829 / roles 724 / button 465）。
- 要落到 ≤11,500 还差 **1,021px**，只能靠删/压卡内 demo 或减少卡片数量 —— 这两件事 N3/N4 都没有授权，也不该在「密度」单里顺手做。**按工单默认值停在这里，等你定**：① 给 demo 加高度上限（会裁掉色阶/角色板的一部分）② 把未上线的卡（empty/notice/splash 等 3 张标注 NOT SHIPPED / 1 state）从正文撤下 ③ 放弃 ≤11,500，按「实测 12,521」结案。

**门禁**：`preflight` **PASS 9/9**；证据图 `preview/p4/r146-n3n4.png`（Input 组 / Feedback 组）。

---

## N7 · 右栏常驻 → 按需抽屉（R156 P1 #2，已落码 · 门禁 PASS）

### 现场与工单的差异（先纠正再施工）

- 工单写「点卡头 Preview 或按 E 滑出」。现场没有「卡头 Preview」这个控件：唯一入口 `#workpreview-toggle` 是 `.docfoot` 里那颗 `Preview` 按钮，≥1360 被 `.workpreview__toggle{display:none}` 藏掉，`openPreview()` 也有 `if(desktopMQ.matches)return` 的桌面闸门 —— 所以「桌面能开」这件事本身要新建，不是改样式。
- 6 条逐卡 override 实测是 **7 个规则块 / 10 个选择器**（`.type-row` 1、`.palette-inspector` 1、`.palette-ramp|token|hex|use` 合 1 块 4 选择器、`.palette-ramp` 1、`.palette-token` 1、`.palette-hex` 1、`.palette-use` 1）。全删。
- 样式层还有两处晚出的同权规则会把新规则压回去：`1459` 行那条 `@media (min-width:1360px){…220px … 424px}` 重复声明、以及 R115「栏底色归零 / top / height」那段（`.workbench .workpreview`，0,2,0）。新规则因此抬到 `.shell.workbench > .workpreview`（0,3,0）并单独成块。

### 改法

1. `@media (min-width:1360px)` 的 `.shell.workbench` 由 `220px minmax(0,1fr) 424px` 改 **`220px minmax(0,1fr)`**（两处重复声明同改），右栏退出栅格。
2. 新增一块 ≥1360 的抽屉规则（位置放在 ≤719 抽屉块之后）：`position:fixed; top:var(--size-nav); right:0; bottom:0; width:424px; display:flex`，收起 `translateX(100%) + visibility:hidden`，`.is-open` 归位；左两角 `--radius-14`、`border-left` 一条；滚动体 `background:transparent`，面由抽屉本身给。
3. 桌面同时启用 scrim + 右下 `Preview` 按钮（`height:var(--size-target)`、`padding:0 var(--space-20)`、`right/bottom:var(--space-24)`）；同一颗按钮开与关。
4. `openPreview()` 去掉 `desktopMQ.matches` 闸门；`E` / `Esc` 开合（输入框内不触发）。
5. **关抽屉不能 `showAllSources()`**：≥1360 的正文本来就不放 demo（`syncLayout` 桌面分支统一 `hideAllSources()`），关抽屉时放回会把 32 张卡的预览体全冒出来 —— 实测 docH **12,489 → 23,380**。改为桌面 `hideAllSources()`、移动端仍 `showAllSources()`。
6. `Preview` 按钮与 hero 的 `hero-actions` 同在右下（首屏会压到 Export）：hero 未滚出视野时按钮 `opacity:0` 让位，滚过 hero 再出现。
7. 删 7 个逐卡 override 时连带误删了紧邻的 `.preview-source-hidden` 与 `.workpreview__live > .preview-source--fill`（这两条是运行时必需的：26 处 `--fill` 由 `buildPreview()` 加类），已原样放回。
8. UI-27 门禁因抽屉面变可见报 2 条（`aside.workpreview` 424×757、`div.workpreview__body` 423×701）：面改由抽屉自持并给左两角 r14，滚动体转透明；全出血 scrim 加进 `check-surface-radius.mjs` 的 SELF 白名单（与 `.topnav` / `.worktoc__group-head` 同类）。

### 实测（1440×900，`?boot=0`，transition 置零后取值）

| 指标 | 改前 | 改后 |
| --- | --- | --- |
| `main` 宽 | 700 | **1,148**（验收 ≥1,100 ✓） |
| 右栏默认态 | 常驻第三列 424（sticky，x=992…） | **`visibility:hidden`，x=1,440（视口外）** |
| 按按钮 / 按 `E` | 桌面无入口（`openPreview` 直接 return） | 打开后 `x=1016, 424×757`，`body.preview-open` ✓ |
| 再按按钮 / `Esc` | — | 关闭回 `x=1,440`，`visibility:hidden` ✓ |
| 滚动位置 | — | 开/关前后 `scrollY` 均 3,000（不跳） |
| docH | 12,521 | **12,489**（−32，与 R146 里「模拟右栏收起」的预测值一致） |
| 横向溢出 | 0 | 0（`scrollWidth 1,440 = innerWidth`） |
| `.preview-source--fill` | 26 处运行时加类 | 26 处不变（规则已放回） |
| 390（iframe 真 390 视口） | 抽屉 | 抽屉（`Contents` / `Preview` 两枚 FAB 不叠、无横向溢出） |
| `window.onerror` | 0 | 0 |

**门禁**：`preflight` **PASS 9/9**。证据图 `preview/p4/r146-n7.png`（BEFORE 1440 三栏 / AFTER 1440 两栏 / 按 E 滑出 / 390）。

**没做的**：docH 仍 12,489 > 11,500（N7 只授权改栏宽与删 override，未授权裁 demo 或撤卡）；rail 打开后多数卡仍是空面（Button 等），属 **R139 B**。
