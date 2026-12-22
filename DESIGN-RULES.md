# DESIGN-RULES.md — 全局设计铁律（外壳）

> 所有页面与执行者动手前先读这一份。细则在 `DESIGN-UI.md`、`TYPE-RULES.md`、`design-system/spec/ui-contract.md`；本文件只列**不可破的底线**。
>
> 适用范围：外壳——导航、控件、卡片、底栏、弹层、文档站。房间插画 / 画面层（ART 色板、sprites、角色、音效）见 `DESIGN.md`，不在本规范内。

## 0. 改动优先级（排序原则）

排期与改单先按两条主轴，**同为高优先**；两条冲突时，站点大效果先于单点组件打磨。

1. **Storybook 站点层大效果优先**：整站观感、布局与信息密度、导航 / 底栏 / chrome、整体 polish 先改；先让站点整体变整，再抠单个组件细节。
2. **House App 实际消费的组件优先**：先修被 `house-app.html` 引用的家族；App 未消费、仅文档站展示的组件靠后。

- **App 已用通用家族（当前 `house-app.html` DOM 实测，随消费变化复扫）**：Button、List、Pillbar、Menu、Alert dialog、Sheet、Toggle、Stat、Field、Meter、Hint、Badge。
- **App 未用（文档站展示，靠后）**：Choice、Loader、Empty state、Notice、Item card（以现场 DOM 复扫为准）。
- `.tag` / `.bubble` / `.note` 是 House 本地类或排版类，不计入通用组件家族。
- `tweaks.html` 配置台跟随 App 口径；House 专用外壳（`.tools` / `.toolbox` / `.pal-*` / `.scene` / `.stage`）是 375×812 房间实现，不在通用组件优先级内。

## 1. 唯一值来源（Single Source of Truth）

外壳一切值、样式、行为、文案都只来自下表唯一来源；页面只写「用哪个、放哪里」，不写「长什么样、怎么长出来」。

| 层 | 唯一来源 | 提供什么 | 不许做 |
| --- | --- | --- | --- |
| L1 数值 | `design-system/tokens.css` | 颜色、间距、尺寸、圆角、字号、字族、行高、动效、材质、投影 | 页面写裸 hex / 裸 px / 裸 ms |
| L2 样式 | `design-system/components.css` | 组件 face 属性（面 / 边 / 影 / 字 / 尺寸 / 圆角） | 页面重写组件 face、建平行组件 |
| L3 行为 | `design-system/icons.js` | 图标注册表（生成物，不手改；源 SVG 在 `icons/pixelarticons/`，改源后跑 `node tools/build-icons.mjs` 重建） | 手改生成物、自绘 SVG path、混第二套图标集 |
| L3 行为 | `design-system/pill-tab.js` | `.pillbar` 滑块行为（选中定位、键盘 ←→ / Home / End） | 页面另写一套滑动 / 选中逻辑 |
| L3 行为 | `design-system/meter.js` | `Meter.render(root)` 点阵铺格 / 亮列 | 页面本地 `createElement` 铺格子、重写计数规则 |
| L4 文案 | `i18n/messages.js` | 中 / 英词条唯一收录处（见 `i18n/README.md`） | 页面另写一份译文；标题 / 代码 / token 名保持英文不译 |

- **复用优先（先查已有，再谈新增）**：动手前先查上表已有 token / 组件 / 脚本 / 词条；命中就直接 `var(--*)` + 既有类名 + 既有 API 引用唯一来源，**不复制数值、不另写 hex / 第二套网格 / 第二份组件实现 / 第二份脚本**。查无对应才按 §9 走缺口流程，不在页面临时兜底。
- 交付页（`storybook-ui.html` / `house-app.html` / `tweaks.html`）只**组合**现有组件、token 与脚本，不自建第二套值。
- 可见文案只来自 `i18n/messages.js`；页面不另写中文译文，key 只含字母 / 数字 / 下划线。
- 不把 CSS / token / 脚本复制进页面另写一套；不为单页面在 `tokens.css` 塞一次性值。
- 加载顺序固定，不能反：CSS `tokens.css` → `components.css`；JS `icons.js` → `meter.js` → `pill-tab.js`；文案 `messages.js` → `i18n.js`。

## 2. 颜色：只读 L2 语义层

- 只用 L2 语义键：`--color-surface-*` / `--color-text-*` / `--color-border-*` / `--color-brand-*` / `--color-action-*` / `--color-feedback-*` / `--color-chrome-*`。
- **禁止**直接用 L1 primitive（如 `--color-violet-400`）；L1 只在 `tokens.css` 内部定义 L2。
- **禁止**裸 hex / `rgb()` / `rgba()` / 自配 `color-mix`。
- 昼夜不写两套 class：只靠根节点 `data-mode` 换语义目标，不为同一组件维护 day / night 两套样式。
- 新色键先走提案评审，不在页面或组件里临时加。

## 3. 间距 / 尺寸 / 圆角 / 字号 / 动效：一律引 token

- 间距 `--space-*`、尺寸 `--size-*`、圆角 `--radius-*`、字号 `--type-*` / 字族 `--font-*`、动效 `--motion-*`。
- **已有语义角色键优先引用**；原始数值阶（`--space-*` 阶、`--radius-*` 档、`--line-*` 阶）只在 `tokens.css` 内部被引用，页面 / 组件不直挑裸阶（非颜色语义层收口见 R135）。
- 页面不写裸 px 字号、不写裸字族、不写裸 `ms` 与第二套缓动曲线；不建第二套字号表 / 栅格。
- 没有对应 token 时，**先停下报缺口**，不在页面临时写 `px` / `rem` / `rgba()` / hex 兜底。

## 4. 组件：只用现有家族，不自攒控件

- 可用家族（`components.css`）：Button、Field、Choice、Toggle、Pillbar、Item card、List、Menu、Tab bar、Hint、Badge、Stat、Loader、Empty state、Alert dialog。
- 不改名、不重写、不建平行组件；页面不自攒控件。新组件先走提案，评审回填后落 `components.css`。
- **布局走 auto layout，不写死位置**：排列与尺寸只由 flex / grid 和结构索引（DOM 顺序、`--i` / `--n`、容器等分）算出；**不写死像素坐标**，不用「百分比 × 像素」定宽，也不用「块半宽 + 圆角补偿」这类补丁值贴边；间距 / 尺寸只引 `--space-*` / `--size-*`。
- **独立件一律组件化**：每个独立交互 / 展示件都做成 `components.css` 注册家族，在文档站成独立标本（`article` + `id` + 分段 canvas）；页面只组合既有类，**不单写一份、不复制平行实现**。
- House 专用外壳（`.status` / `.tools` / `.homebar` / `.toolbox` / `.palette-side` / `.scene` / `.stage`）是 375×812 房间的绝对定位实现，**不是通用 APP 布局**，不许复制到普通页面。

## 5. 图标：只走注册表

- 只用 `uiIcon()` / `uiGlyph()` / `uiCheck()`；不自绘 SVG path，不混第二套图标集。
- 注册表没有的图标就不加钮，或申请补录。
- 不手改 `icons.js`：改源 SVG 后跑 `node tools/build-icons.mjs` 重新生成。

## 6. 材质 / 圆角 / 投影 / 线

- **风格定位（锁定）**：**有光感的扁平（soft-flat）**——触感只来自三通道：`--sheen-face` 顶光 + `--edge-inner` 1px 内光 + E0–E4 一级影；**E0 / E0′ / E2′ 明确不挂外影**。不做四向受光，不做 neumorphism 的同色双影挤出，硬影与色影一律禁止。边界信号只留一种（线 / 影 / 面差 / 留白；四问判定与五个例外见 `design-system/spec/material-spec.md` §0 与 §2 硬规则 7），小件不描边，去多余盒子；柔影低不透明度、大留白、`--radius-*` 七档圆角。**品牌色**只承担两个角色——提交级动作、选中/当前态的唯一定色；不做紫边紫影、不做同色大面。
- **凸起件 = 顶光 + `--edge-inner` 1px 线（R209 定稿）**：`.btn` / `.pillbar__thumb` / `.tab-add` 的 `::before` = `--sheen` 顶光 + `--edge-inner`（`inset 0 1px 0`，昼 .55 / 夜 .10），这条线随圆角在左右肩各带一小段弧，这就是本设计系统锁定的「一撇线」，不要再换成背景层限宽淡出之类的替身。三个凸起件共用一条规则（只给 `--face` / `--sheen`）；带 1px 透明边框时渐变必须 `background-origin:border-box`。`--edge-soft` / `--edge-soft-lg` / `--edge-top` 已下线。
- 底板：`--alpha-chrome*` / `--blur-chrome*` / `--sat-chrome`；表面：`--sheen-face` / `--edge-inner` / `--shadow-rest` / `--shadow-raised`。
- 圆角用 `--radius-*` 数值档；线色只引 `--line-*`。
- **弃用件（新控件不得消费）**：`--cut-*` 切角、`--rim-*` / `--bevel-*` / 旧 `--sheen*` 受光暗边、`--tex-glass` 网格毛玻璃。定义保留到消费清完后删，不在新样式里引用。

## 7. 字体

遵循 `TYPE-RULES.md` 四条 + 图标条：字族 / 字号 / 行高只引 `--type-*` / `--font-*`；像素字体只属插画层，不进外壳正文。

## 8. 红线（出现即不合格）

- 新 hex / 新调色板 / 第二套字号 / 第二套栅格 / 第二套图标集
- 组件直接读 L1 primitive；裸字族、裸 px 字号、裸 `ms` 曲线
- 手改 `icons.js`；把 CSS / token 复制进页面另建一套值
- 用 `!important` 抢层级；为单页面往 `tokens.css` 塞一次性值
- 为同一组件写 day / night 两套 class；把 House 外壳当通用布局
- 写死像素坐标 / 百分比 × 像素定宽；用补丁值贴边；页面单写一份组件实现
- 自绘图标或混图标集

## 9. 缺口与新增值流程

1. 缺 token / 组件 / 图标 → 记提案（`notes/` 或 `docs/proposals/`），写清角色、数值依据与落点。
2. 评审回填后，再落 `tokens.css` / `components.css`；页面不临时兜底。
3. 共享 tokens / components 同一时间只一条线改（流程见 `COLLAB.md`）。

## 10. 交付前自检

- [ ] 两个 CSS 按顺序加载，`icons.js` / `meter.js` / `pill-tab.js` 在位
- [ ] 颜色全走 L2 语义键；无裸 hex / `rgb()` / `rgba()`
- [ ] 间距 / 尺寸 / 圆角 / 字号 / 动效全引 token；无裸 px 字号、裸 `ms`
- [ ] 组件用现有 class，无自攒控件；图标全来自注册表；共享行为只调既有脚本 API，未本地重铺
- [ ] 布局为 flex / grid auto layout，无写死像素坐标、无补丁贴边；独立件已组件化，页面无单写平行实现
- [ ] 可见文案全来自 `messages.js`，页面无第二份译文
- [ ] 无 day / night 两套 class；`data-mode` 切换昼夜都正常
- [ ] 375px 无横向溢出；focus 可见
- [ ] 门禁：`check-conformance` / `check-house` / `check-contrast` 0 error；`check-ui` 不新增 error

## 11. 细则导航

| 主题 | 细则 |
| --- | --- |
| 组件 / 颜色 / 线 / 材质 / 动效 | `DESIGN-UI.md`（`design-system/spec/design-spec.md`） |
| 字体与大小写 | `TYPE-RULES.md` |
| 外部 APP 公共契约 | `design-system/spec/ui-contract.md` |
| 协作流程 / 播报 / 写前写中纪律 | `COLLAB.md` |
| 历史版本与归档对照 | `docs/process/VERSION-INDEX.md` |
