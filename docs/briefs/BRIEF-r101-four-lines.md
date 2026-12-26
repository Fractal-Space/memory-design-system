# 委托 · R101 四线分工（Storybook 设计/执行 + House App 设计/执行）

> 沿用 `BRIEF-design-split.md` 的拆法：**按交付物拆线，不按章节拆线**。两位 designer 只交文档，不碰代码；两位 executor 只落自己名下页面。
> 硬约束（COLLAB §0.2）：本仓单线集成，不在会话内 fan-out 子 agent；并行由用户开独立窗口，四份 proposal / 页面回执回到本线复核后落文件。
> 权威依据：决策记录 `notes/R101-p2-atoms.md` §9（D1–D12 已定）、待决项 §10（OPEN-1…6，未定前执行跳过）；施工批次 `notes/R102-atoms-p2-workorder.md`（W0→W5）。

## 一、四条线归属

| 角色 | 代号 | 服务对象 | 只写的文件 | 不碰 |
| --- | --- | --- | --- | --- |
| Storybook 设计师 | **D-doc** | 组件板、文档站版式、类型档、token 语义命名、atom 规格定稿 | `docs/proposals/P2-doc.md`（提案文档） | 不改任何 HTML/CSS/JS；不改规范正本 |
| Storybook 执行者 | **E-doc** | `storybook-ui.html` 标本与演示；`design-system/components.css` 原子层；`tokens.css` 数值档与材质 token；`index.html` / `tweaks.html` 根节点默认模式 | `storybook-ui.html`、`components.css`、`tokens.css`、`index.html`、`tweaks.html`（仅根节点 `data-mode`） | 不改 `house-app.html`、`portrait.js`、画面素材 |
| House App 设计师 | **D-room** | 舞台外壳：工具栏、底栏、Hint、Menu、tab-add、tabscrim、侧栏面板；day 主态下暗玻璃/亮壳分层与对比口径 | `docs/proposals/P2-room.md`（提案文档） | 不改组件板版式、类型档、token 键名 |
| House App 执行者 | **E-room** | `house-app.html` 外壳残留；`MODE` 默认值；消费组件类，不另写值 | `house-app.html`（仅外壳与根节点默认模式） | 不改 `ART` 画面色板、`sprites.json`、`portrait.js`、素材精灵 |

## 二、文件所有权（沿用 COLLAB §1，补充 R101 归属）

| 范围 | 文件 | 归属线 |
| --- | --- | --- |
| 规范正本 | `design-system/spec/design-spec.md`、`material-spec.md`、`ui-contract.md`、`TYPE-RULES.md` | 规范所有者合并；designer 提案里给「可替换成段原文」，不直接改 |
| 唯一值来源 | `design-system/tokens.css`、`design-system/components.css` | **同一时间只允许一条线改**；W0–W5 原子层先由 E-doc 落地，E-room 只消费 |
| 文档站 | `storybook-ui.html`、`index.html`、`tweaks.html` | E-doc |
| House 舞台 | `house-app.html` | E-room（`tweaks.html` 为调试台，双帧同步归 E-doc） |
| 图标 | `design-system/icons.js`（生成物）、`icons/pixelarticons/` | 本轮不动；要改只改源 SVG 后跑 `node tools/build-icons.mjs` |
| 播报 | `daily/YYYY-MM-DD.md` | 四线都写，唯一播报口 |

## 三、冲突仲裁（只三条，别自创）

1. **命名 vs 取值**：token 键名、类型档、组件板写法归 D-doc；色板键取值、昼夜对比数值、舞台观感归 D-room。
2. **组件规格 vs 舞台表现**：atom 规格以 `components.css` 为准；storybook 标本照规格呈现，house 舞台只接组件类，不另写圆角/投影/面色。
3. **共享文件撞车**：`tokens.css` / `components.css` 后到者先读对方最新内容，只做增量 diff；开工前在日报声明 in-flight，收工跑门禁再写回执。

## 四、当前队列

### D-doc（只交 `docs/proposals/P2-doc.md`，逐条回填 OPEN 项状态）

> 口径：每条写「结论 A/B + 理由 + 落点（组件/token 名）+ 可判数值」；未定项不许自行选 A/B。

- **D-c1 · OPEN-1 Field 文字**：16（现状）还是 14（对齐 `--type-ui`）；给行高与 48 高内呼吸感结论。
- **D-c2 · OPEN-2 大面噪点**：Card / plate / Sheet 加 2% `--tex-grain`，还是全平涂只靠面渐变；给起步口径与真机复测条件。
- **D-c3 · OPEN-3 Primary 投影**：带 `--shadow-raised` 还是全平只靠面色；界定 raise 只给 commit 级件。
- **D-c4 · OPEN-4 sm(32) 圆角**：10 还是 8；给 2× 放大判据（糊就退 8）。
- **D-c5 · OPEN-5 tab-add 圆角**：14 还是 12；与 lg 按钮/FAB 观感对照。
- **D-c6 · 标本板清单**：按 `R101-p2-atoms.md §6` 硬规则，列每个组件 `article.card` + `id` + 分段 canvas（anatomy / sizes / states / tokens / dont）与色板键清单，对齐 W1→W5 批次。

### E-doc（按 R102 W0→W5 落代码，一批一交付）

- **W0**：tokens 数值圆角 + 材质三件套 + Day 投影；四页根节点默认 `data-mode="day"`。
- **W1**：Button 家族 + 工具栏按钮 + tab-add。
- **W2**：Field + Choice。
- **W3**：Toggle + Slider。
- **W4**：Badge + Pillbar。
- **W5**：Loader + Hint + Menu + plate/list。
- 每批跑完 `check-contrast`、`check-conformance`、`check-ui`；回执写数值（高 / 圆角 / 边宽 / 对比），不写「已优化」。OPEN 项未回填前跳过，回执标「等 OPEN-x」。

### D-room（只交 `docs/proposals/P2-room.md`）

- **D-r1 · OPEN-6 底栏/覆盖件分层**：底栏、Hint、工具栏、`tabscrim`、tools-popup Menu 是恒暗玻璃（画面绑定），还是跟随模式变亮；给 day 主态下每件的层级归属与对比复测对（secondary 面对卡片面、disabled 字对 sunken、Badge status 字对 overlay、focus 环对 default）。
- **D-r2 · 舞台残留口径**：`MODE` 默认值改 `'day'`；材质面板 `--tex-glass` 标签；`minimal` 临时半径；侧栏面板限态（R99 已落，复核回归）。给每件执行口径与 2× 截图验收位。

### E-room（消费组件，跟进残留）

- 按 D-r1/D-r2 口径改 `house-app.html` 外壳与 `MODE` 默认值；`ART` 色板、`sprites.json`、`portrait.js` 不动。
- 每批跑 `check-house`，夜昼两态各出一张 2× 截图；组件类样式只引 `components.css`，不在页面私有覆写圆角/投影。

## 五、合并与验收顺序

1. D-c1…D-c5 回填对应 OPEN 项状态；未回填的 W 批次在执行时跳过。
2. E-doc W0 → W1 →（D-c6 标本清单对齐）→ W2 至 W5 逐批落地。
3. D-r1 口径与 E-doc 组件落地后，E-room 跟进 house 残留；D-r2 复核回归。
4. 全部批次后：P3 页面残留清尾；P4 规范文档 + 门禁补「控件不得消费 cut/rim/bevel/tex-glass」检查。
5. 每份 proposal 到手先跑只读门禁（`check-conformance` / `check-contrast`），保持 0 error；口径进脚本才算落地。

## 六、给 D-doc 的 prompt（整段复制转发）

```
你是 Memory Roomful 的 Product Design，代号 D-doc，只服务 Storybook 这条线（组件板 + 文档站 + 类型档 + token 语义命名），不碰 house 舞台外壳与画面素材。

仓库：/Users/d502/Desktop/apg/roomful（macOS，Bash）。
先读 COLLAB.md、design-system/spec/design-spec.md §1–§5、TYPE-RULES.md、notes/R101-depixel-shell.md、notes/R101-p2-atoms.md §9–§10、notes/R102-atoms-p2-workorder.md。
另一位 designer（D-room）负责 house 舞台 chrome 分层、昼夜对比与舞台观感；你不要写舞台定位与 y 坐标数字。

硬约束：
- 只交文档，不改 storybook-ui.html / components.css / tokens.css / house-app.html / portrait.js。
- 也不直接改规范正本；你写 docs/proposals/P2-doc.md：每条写「结论 + 理由 + 落点（§名 / 组件名）+ 可直接替换的成段原文」。
- OPEN 项未回填前不许自行选 A/B；一卡 ≤10 分钟，写完一卡就停。

按顺序做：
D-c1 OPEN-1 Field 文字（16/14）；D-c2 OPEN-2 大面噪点；D-c3 OPEN-3 Primary 投影；D-c4 OPEN-4 sm 圆角；D-c5 OPEN-5 tab-add 圆角；D-c6 标本板清单。

回报格式（每卡一条）：卡号 / 结论一句话 / 落点 / proposal 行数 / 有没有需要 D-room 配合的点。
```

## 七、给 D-room 的 prompt（整段复制转发）

```
你是 Memory Roomful 的 Product Design，代号 D-room，只服务 House App 舞台这条线（工具栏、底栏、Hint、Menu、tab-add、tabscrim、侧栏面板），不碰组件板版式与类型档。

仓库：/Users/d502/Desktop/apg/roomful（macOS，Bash）。
先读 COLLAB.md、notes/house.md、notes/R101-depixel-shell.md、notes/R101-p2-atoms.md §2.3 与 §10 OPEN-6、notes/R102-atoms-p2-workorder.md。
另一位 designer（D-doc）负责 atom 规格、类型档与 token 键名；你不要改组件规格与键名。

硬约束：
- 只交文档，不改 house-app.html / portrait.js / sprites.json / 素材精灵。
- 也不直接改规范正本；你写 docs/proposals/P2-room.md：每条写「结论 + 数值 + 落点（组件/区段）+ 可替换成段原文」。
- 所有数值可判：给对比比值、高度、层级归属；不写「适度」「自然」。
- 一卡 ≤10 分钟；写完一卡就停。

按顺序做：
D-r1 OPEN-6 底栏/覆盖件分层口径 + day 侧必复测对比对清单；
D-r2 舞台残留清单（MODE 默认 day、--tex-glass 标签、minimal 临时半径、侧栏限态复核）。

回报格式（每卡一条）：卡号 / 结论一句话 / 数值清单 / 落点 / 有没有和 D-doc 的边界冲突。
```

## 八、给 E-doc / E-room 的执行约束（两个 executor 共用）

- 开工先跑 `node tools/status.mjs`，查当天日报有无他人 in-flight；写一行开工播报。
- 一次只改一件事；共享 token 与页面不混在同一批次。
- 颜色 / 字号 / 图标 / 材质只引 `design-system/`，不新建第二套值；临时文件放 `/tmp`，根目录不留 `_s.html` / `tmp.html`。
- OPEN 项未回填前跳过，回执标「等 OPEN-x」；不自行选 A/B，不重命名现有 class，不拆新组件。
- 收工：`node tools/preflight.mjs` → `node tools/changelog.mjs "一句话说明"` → 按 COLLAB §6 交接模板写日报。
- 交前自查四项：层级（标题/标签大小写）、padding、移动端 376、多语言（中英切换）。
