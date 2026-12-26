> **外部 APP 先读 `spec/ui-contract.md`**；本文件是本项目完整内部规范，含 Storybook / House 页面细节，外部 APP 只把它当参考。
>
> **本文件管什么**：`storybook-ui.html` / `tweaks.html` 的**外壳**（标题、字体、色板、图标、材质、验收）。画面与插画不在这里；材质数值与用法见 `spec/material-spec.md`；v1 组件历史口径不在本包，不作 v2 依据。

# DESIGN-UI.md — App 外壳规范（v2）

适用范围：`storybook-ui.html` / `tweaks.html` 里「画面以外」的一切——导航、卡片、标签栏、控件、文字。
**不适用**：房间插画。插画是外部资产，色板在 `house-app.html` 内的 `ART` 冻结表，本文件不定义它的一根线。

**状态**：v2 现行规范；最后核对 2026-11-30。本文只写“应该是什么”，实现现状与已知偏差见 §7.4 / §9。
**唯一来源**：字号 / 语义色 / 线色 / 切角 / 动效 token 在 `design-system/tokens.css`；材质数值与用法在 `spec/material-spec.md`；图标在 `design-system/icons.js`；组件样式在 `design-system/components.css`。本文不复制这些数值的第二份。

## 0. 速查

### 0.1 改什么，先读哪节

| 要改的东西 | 先读 | 落点 / 门禁 |
| --- | --- | --- |
| 标题层级、大小写、翻译 | §1 | 页面 `h1`–`h4` / `.type-title`；`check-ui` UI-11 |
| 字号、字族、行高 | §2 | `tokens.css` 的 `--type-*` / `--font-*` |
| 色板、语义色、夜昼 | §3 | `tokens.css` 21 键；`check-contrast` |
| 图标选型、按钮内图标 | §4 / §4.0.1 | `design-system/icons.js`；禁止自绘 |
| 按钮、底栏、Tab、Toggle、Badge、切角 | §4.0–§4.4 | `components.css` |
| 线、描边、受光、暗边 | §5 | `tokens.css` 的 `--line-*` / `--rim-*` / `--bevel-*` |
| 玻璃、模糊、透明底 | §6 | `spec/material-spec.md`；`--alpha-*` / `--blur-*` |
| 动效时长、曲线、入场顺序 | §7 | `--motion-*`；禁止裸 `ms` |
| 顶栏、章节 tab、Open room | §8 | `storybook-ui.html` 顶栏；`check-ui` |
| 交付前验收 | §9 | `check-conformance` / `check-ui` / `check-contrast` |

### 0.2 三条总原则

> 全局底线（唯一值来源、红线、交付自检）见根目录 `DESIGN-RULES.md`；本节是外壳细则。

1. **只读 L2**：组件只读语义层（`--color-*` / `--type-*` / `--line-*` / `--motion-*`），不直接读 primitive，不写裸 hex / px / 字族。
2. **先角色，后样式**：新增控件先选语义角色；选不到才提案新角色，不在组件 CSS 里造第三套值。
3. **圆角是形状的唯一来源**（R112 覆盖 11-29 版）：控件与容器按 §4.4 的高度档取 `--radius-*`，`r ≤ h/3`；切角台阶、四向 bevel、硬投影全部退出。只有插画画布内的像素件保留直角。

## 目录

1. 标题层级与大小写
2. 字体：3 层 / 7 档 / 8 角色
3. 颜色：49 原始阶 / 21 语义键
4. 图标与控件：Button / 底栏 / Tab / Toggle / Badge / 切角
5. 线：唯一规范
6. 界面件材质
7. 动效：时间、槽位、入场
8. 顶部导航
9. 验收
10. 修订记录

## 1. 标题层级与大小写（2026-11-28 定）

| 层级 | 例子 | 大小写 | 语言 |
| --- | --- | --- | --- |
| 页面最高层级 | `h1` / `.hero-title` / `.type-display-xl` | **全大写** | **只用英文，不翻译** |
| 其下所有标题 | `h2` / `h3` / `h4` / `.type-title` | **全小写** | **英文，不翻译** |
| 正文 | 段落、说明 | **sentence case**：句首大写，其余自然 | 随内容 |
| 底栏标签 | `home` / `memory` / `me` | **全小写**（源文案，不用 `text-transform`） | 英文 |
| 例外 | `.mono` / `.hex` / `code` / `.type-label` / `.brand` | 原样 | 原样 |

- 大小写只发生在显示层：`h1` 挂 `text-transform:uppercase`，`h2/h3/h4` 挂 `lowercase`；导航、状态、样张说明、组标签也在显示层落 `lowercase`。正文不挂 `text-transform`，按 sentence case 书写。
- **所有标题不翻译**：`h1`–`h4` 与 `.type-title` 切到 zh 仍保持英文；词典不保留这些标题词条，避免中英两套标题。
- **标签分工**：pill / token / 代码 / 品牌 / 图标说明保持原样；导航、状态 chip、样张说明、组标签全小写；微标签 `.nav-label` / `.eyebrow` 全大写。
- 中文只出现在正文、说明、按钮与数据标签；标题不进翻译表，也不参与像素网格。
- **标签块不是胶囊**：`.meta-label` / `.tag-pill` / `.rule-label` 用 12px mono、全大写、`surface-sunken` 底、4px action 方点；角部走 **1 步切角** `--cut-corner-sm`，不是 `999px` 圆角。它是层级标记，不是可点击控件。
- **计数标签**：`.card-layer`（`49 steps` / `21 roles`）同一字阶，opacity .6，不加底块；与标签块区分“分类”和“数量”。
- 微字行高三档是有意设计：`--leading-micro` 16（主）/ `line-height:1` 12（单行 chip）/ `--leading-caption` 18（两行图注）。色板键名 `b` 允许 500，其余微字 400。

## 2. 字体（3 层 / 7 档 / 8 语义角色）

### 2.1 三层，只向下引用

| 层 | 载体 | 内容 | 规则 |
|---|---|---|---|
| L1 Primitive | `--font-primitive-*` / `--type-size-*` / `--type-leading-*` / `--weight-*` | 字族 3 个、字号 7 档、行高 3 档、字重 3 档 | 只允许在这里写字体名和 px；业务样式不直接读 |
| L2 Semantic | `--font-display/text/mono` / `--type-*` | 8 个角色 | 页面与组件唯一读取层；角色只指向 L1 |
| L3 Component map | 文档映射，不新增字号 | h1 / h2 / h3 / h4 / 正文 / 控件 / 微字 | 组件槽位映射到 L2；不出现第 8 个字号 |

L3 固定映射：`h1` → `display-xl`；章节 `h2` → `display-l`；区块 `h3` 与首屏统计 → `display-m`；卡片标题 / sheet → `heading`；`h4` → `heading-s`；段落 / lead → `body`；按钮 / 输入 / tab / 工具条 → `ui`；色值 / 计数 / 图注 / crumb → `micro`。

### 2.2 L2 的 8 个角色

| 角色 | Token | 字族 | 字号 / 行高 | 字重 | 用在哪 |
|---|---|---|---|---|---|
| Display XL | `--type-display-xl` | Doto | 60 / 1 | 800 | `h1`、`.hero-title`，全大写、只用英文 |
| Display L | `--type-display-l` | Doto | 40 / 1 | 700 | 章节 `h2`，全小写 |
| Display M | `--type-display-m` | Doto | 30 / 1 | 700 | 区块 `h3`、首屏统计数字、弹层大标题 |
| Heading | `--type-heading` | Doto | 20 / 1（sheet 1.2） | 700 | 卡片标题、sheet 标题 |
| Heading S | `--type-heading-s` | DM Mono | 18 / 1 | 400 | `h4`、分组小标题；Doto 在 18 会塌成横线，降到 Mono |
| Body | `--type-body-size` / `--type-body-leading` | DM Mono | 14 / 20 | 400 | 段落、说明、表格描述；measure ≤ 620 |
| UI | `--type-ui` | DM Mono | 14 / 1 | 400 | 按钮、输入、下拉、tab、工具条、导航项 |
| Micro | `--type-micro` / `--leading-micro` | DM Mono | 12 / 16 | 400 | **数据类**小字：色值、hex、token 名、计数、序号、代码、tag、图注 |
| Micro S | `--type-micro-s` / `--leading-micro-s` | DM Mono | 11 / 16 | 400 | **标签类**小字：eyebrow、nav label、层名、目录组头、crumb。仅全大写 + tracking 场景，中文不用 |
| Micro XS | `--type-micro-xs` / `--leading-micro-xs` | DM Mono | 10 / 16 | 400 | **刻度读数**专用：色阶刻度（0/50/100/450）、单位、极微角标。中文不用 |

微字另有 `--leading-caption` 18，仅给两行图注；单行 chip 可用 `line-height:1`，不另立字号。

### 2.3 规则

- **Micro 与 Micro S 怎么分（R190）**：问一句「这是给人抄的数据，还是给人读的标签」——数据留 12（等宽数字、hex、序号要可读），标签降 11（全大写 + tracking 在 12 显笨重）。**中文微标一律 12**，11 只服务拉丁字母与数字；Doto / DM Mono 无 CJK，11 的中文会糊。

**字号阶梯与相邻比（R190 校准）**

| 值 | 相对前档 | 承担 |
| --- | --- | --- |
| 10 | — | 刻度读数（色阶 0/50/100/450）、单位、极微角标 |
| 11 | +10.0% | 全大写标签（eyebrow / nav label / 层名 / 目录组头） |
| 12 | +9.1% | 数据小字（hex、token 名、计数、序号、代码） |
| 14 | +16.7% | 正文、按钮、输入、tab |
| 18 | +28.6% | `h4`（DM Mono；Doto 18 在 Chrome 会塌成横线） |
| 20 | +11.1% | 卡片标题、sheet 标题 |
| 30 | +50.0% | `h3`、区块标题 |
| 40 | +33.3% | 章节 `h2` |
| 60 | +50.0% | `h1`、hero |

规律：**小字区 1px 步进（+9~17%），中字区 2–10px（+11~29%），大字区 10–20px（+33~50%）**——步进随字号单调放大，每档都可辨，又不留空档。10/11/12 连排不是「太密」：Apple HIG 的小字区就是 10/11/12/13 连排，小字对 1px 的感知本来就更细。

已知最大断层：**20→30 是 +50%，中间 24 空缺**。暂不补 24 —— 当前无消费方，补了就是死 token；等真有 24 的用途（如弹层大标题）再补，届时按 +20% 校验。
- **正文不许超过 14**：16 档已取消，正文、控件、标签统一 DM Mono 14；不再引入第三个正文字族。
- **Doto 只做标题，最低 20**：20/30/40/60 可用；18 的 h4 走 DM Mono 18/1，因为 Doto 18 在 Chrome 关闭平滑后点阵会塌成横线。Doto 最长一行不超过 24 个字符；正文、说明、表格不进 Doto。
- **字体只有三个用途角色（R114）**：`--font-body`（段落、说明、卡片/弹窗正文）、`--font-label`（按钮、字段、列表行、菜单、tab、微标）、`--font-numeric`（色值、计数、ID、代码、标本注记）。三者都指回 L1 primitive：换字族只改 `--font-primitive-text` / `--font-primitive-mono` 两行，组件与页面只写 `var(--font-*)`。
- **DM Sans 在 v2 停用**：`--font-text` 指向 DM Mono；任何 v2 文件出现 DM Sans 声明都算错，由 `check-ui` UI-20 拦。
- **字族只剩 3 个**：`--font-display`（Doto）、`--font-text` / `--font-mono`（DM Mono，同源）均指向 L1；`--font-system` 只给状态栏样例，保留系统字原始链。
- **中文**：Doto 与 DM Mono 都没有 CJK，标题与正文中文一律落系统字（PingFang SC / Noto Sans SC），字号与行高不变。**Fusion Pixel / FPF10 不再作为 v2 回退**；`--font-pixel` 在 `tokens.css` 里单向映射到 DM Mono，防止 v1 组件把像素中文带回来。
- 所有字体自托管在 `fonts/`，不引 CDN。加载顺序：`tokens.css` → `components.css`。DM Mono Latin 400 使用 Google Fonts 官方子集（8.6KB / 229 glyphs）；2026-11-28 替换过旧坏子集，旧文件在 Chrome 下不加载，整页会回退系统字。

## 3. 颜色（3 层 / 49 原始阶 / 37 语义角色：33 静态键 + 4 混合角色 / 单一来源）

- 唯一来源是 `design-system/tokens.css`；基础 token、字体、间距、尺寸、alpha 与 v2 色板都在同一文件，v2 段后置覆盖。
- v1 存档色板冻结在 `archive/v1/tokens-v1.css`，`archive/v1/tokens.css` 是指向它的软链，改动 v2 不影响 v1。

### 3.1 三层，不混用

| 层 | 载体 | 数量 | 规则 |
|---|---|---|---|
| L1 Primitive | `--color-neutral/violet/ink/sand/green/amber/rose/blue-*` | 49 | 只供 L2 取值；组件、页面、JS 都不得直接引用 |
| L2 Semantic | `--color-surface/text/border/brand-mark/action/feedback/chrome/shadow/scrim-*` | 37 | 所有界面唯一读取层；夜昼只换指向，不换角色（R182 补缺：thumb / selected×3 / action-strong·soft·soft-hover / text-on-strong·soft / shadow-ink / scrim） |
| L3 Component map | 文档映射，不新增 token | — | 组件槽位写死到 L2 的某个角色；不造第三套色 |

L3 常用映射：tab bar / card → `surface-overlay`；页面底 → `surface-default`；凹槽 → `surface-sunken`；主操作与焦点 → `action-primary`；错误 → `feedback-danger`；状态栏 → `chrome-status`。新增组件时先选角色，选不到才提案新角色，不允许在组件 CSS 里写 hex。

### 3.2 L1 的 8 个色族（49）

| 色族 | 阶 | 数量 | 服务什么 |
|---|---|---|---|
| `neutral` | 0 / 50 / 100 / 200 / 300 / 400 / 500 / 600 / 700 / 800 / 900 / 950 / 975 | 13 | surface、border、secondary / disabled text |
| `violet` | 100–900 | 9 | brand、action、focus、pressed |
| `ink` | 800 / 900 / 950 | 3 | chrome island、on-inverse、day primary text |
| `sand` | 50–300 | 4 | 主文字、奶油反相岛 |
| `green` | 100 / 300 / 400 / 600 / 700 | 5 | success |
| `amber` | 100 / 300 / 500 / 600 / 700 | 5 | warning |
| `rose` | 100 / 300 / 400 / 600 / 700 | 5 | danger / destructive |
| `blue` | 100 / 300 / 400 / 600 / 700 | 5 | info |

**Room art 不是 primitive。** `k/n/N/m/...` 20 个房间色只作为插画快照放在 Primitives 卡底部的 Room art 资产块，冻结、不进 L1、不被任何组件读取；插画换色与 UI 换色互不影响。

### 3.3 L2 的 8 个语义分组（37）

| 组 | Token | 用途 |
|---|---|---|
| Surface（8） | `surface-default` `surface-sunken` `surface-overlay` `surface-inverse` `surface-thumb` `surface-selected` `surface-selected-hover` `surface-selected-pressed` | 页面底、凹槽、卡片/玻璃、反相奶油岛、开关拇指凸起面、选中面三档（R182） |
| Text（8） | `text-primary` `text-secondary` `text-disabled` `text-on-action` `text-on-danger` `text-on-inverse` `text-on-strong` `text-on-soft` | 标题正文、说明、禁用、主操作上的字、danger 上的字、奶油岛上的字、强面（violet-700）上的字、柔面（violet-300）上的字 |
| Line（1） | `border-subtle` | 只作派生源；具体线走 §5 的 `line-*` 角色 |
| Action（10） | `brand-mark` `brand-deep` `action-primary` `action-primary-pressed` `action-secondary` `action-strong` `action-soft` `action-soft-hover` `action-danger` `action-danger-pressed` | 品牌标记、深品牌底、主操作/焦点、按下、次动作、恒深强面、恒浅柔面及其 hover、破坏性与其按下 |
| Feedback（4） | `feedback-success` `feedback-warning` `feedback-danger` `feedback-info` | 成功、警告、错误/破坏性、信息 |
| Chrome（4） | `chrome-status` `chrome-island` `chrome-surround` `chrome-text` | 压在插画上的状态栏、硬件开孔、手机外包围、壳内文字 |
| Shadow（1） | `shadow-ink` | 投影压暗基色，只进 `color-mix` 的 alpha 步进，不当面色用 |
| Scrim（1） | `scrim`（`color-mix` 角色） | 弹层幕：只用 ink×alpha，overlay×alpha 在亮底会起白雾 |

> R182 注：`scrim` 与 `surface-selected*` 是 `color-mix` 角色，`check-contrast` 的静态解析跳过了它们（只收 hex 与 `var()` 形），因此这 4 个角色的对比度靠实拍/取样复测，不进门禁计数。

### 3.4 约束

- `brand-mark` 与 `action-primary` 夜昼同值，但语义不同：`brand-mark` 不做点击、不写正文；`action` 只承担交互。**不合并**，避免以后品牌换色时误伤按钮。
- `surface-inverse + text-on-inverse` 是反相岛，夜昼同值；`chrome-status` / `chrome-island` 恒不翻转，`chrome-surround` 跟主题。
- 禁区：`danger` 不承载小字；`border-subtle` 不直接画线；任何 `--color-neutral/violet/ink/sand/green/amber/rose/blue-*` 原始阶不进组件，组件只读 L2 角色。
- 闸门：`node tools/check-contrast.mjs`（8 组硬阈值 + 6 组软规则 + 33 键封顶与夜昼成对）；`check-ui` 额外守 49 阶 / 8 族 / 39 角色（含 color-mix 角色）与 **UI-12 裸阶断言**（组件/页面规则不得直挑 L1，豁免 swatch/ramp/demo/edge-box/material-*/hero 冻结插画）。
- **2026-11-28 调色**：`neutral` 0–975 重新分阶拉开暗底表面层级，`violet` 100–900 提高品牌/动作分离度，feedback 四色降灰提纯；语义角色仍 21 键。Night `text-disabled` / `border-subtle` 改指 `neutral-500`，Day `feedback-info` 改指 `blue-700`，均由对比度闸门验过。

### 3.5 插画色板 tweaks（调试态，不进正式界面）

**定位**：开发 / 预览态调试台，只服务房间原型 `house-app.html`；不进产品界面，不承担用户可感知的设置。第一版只做插画 ART 20 键调色，不做精灵参数、角色行为、调试 overlay。

**资产分层（与外壳 token 互不耦合）**

| 资产 | 性质 | 说明 |
| --- | --- | --- |
| `ART` | 冻结基线，只读 | 20 键夜昼 hex；帧数据存键名索引，消费方是 canvas `pal32` |
| `ART_OVERRIDE` | 运行时覆盖表（内存） | picker / hex 写回；改值触发现有 `recolor()` 重算 `pal32`，帧索引不动；Reset 清对应键 |
| `PALETTE_PRESETS` | 预设表 | `baseline` + 15 套，共 16 套；完整 id 与夜昼 20 键值以 `house-app.html` 的 `PALETTE_PRESETS` 为准。代表套：`morandi`（灰粉/灰蓝/灰绿/灰米/灰紫，中性偏暖）、`monet`（雾蓝绿/薰衣草/灰青，冷中带暖）、`dusk`（暖棕/赤陶/砖红/暮紫，温馨傍晚）、`forest`（松绿/苔藓/雾青/月光银，沉静自然）、`rose`（藕粉/莓紫/烟粉/奶咖，柔媚暖粉）、`ocean`（深海蓝/湖蓝/薄荷/月白，清冷水系）、`peach`（蜜桃/珊瑚/奶杏/暖棕，暖调粉橘）、`slate`（石板蓝灰/雾银/冷灰，中性灰蓝） |
| `PALETTE_GROUPS` | 展示配置 | 6 组归属 + 每键语义标注，不参与取色 |

取值链：**override → preset → ART 基线**。

**容器形态（C：House APP 无侧栏；review/board 态宽屏侧栏 + 抽屉回退）**

- **House APP（默认）**：不带右侧调试台，舞台在视口居中；宽窄视口都只用底部抽屉 `#palette-popup`（开发钩子 `?palette=1` 唤起）。R99 起产品界面不挂常驻 aside。
- **review / board 态（`?tweak=industrial`）**：宽视口（≥760px）才把 `#palette-side` 作为 body 直挂的右侧 aside 露出，280 宽、高对齐舞台，与舞台并排；这是 index 画板的控件面板，不是产品界面。
- **窄视口（<760px）**：aside 一律隐藏，回退底部抽屉。
- **一套状态双容器共享**：`PAL_MODE / PAL_SEL / ART_OVERRIDE / PALETTE_ACTIVE` 单一数据源；两组控件同构，渲染、写回、预设 / random / reset 同步到两个容器。
- aside 材质（§CHROME 浮起件）：一层 `surface-overlay` 按 `--alpha-chrome-raised` 混入透明底，叠 `--tex-glass` 2px 网格；模糊走 `--blur-chrome-raised` + `--sat-chrome`；`@supports` 不支持时退 88% 实底去网格，`prefers-reduced-transparency` 关模糊、抬到 92% 实底；底色 / 线 / 字体只引外壳 token，不新造 CSS 变量。

**已落地控件（第一版）**

- **分区结构（aside / 抽屉同构，自上而下）**：① 标题头（`--font-display` Heading + `.note` 副标题）；② 操作行 `.pal-ctas`——randomize / reset / export 三钮同级 secondary sm；③ 预设切换网格；④ 滚动主体：分组色卡 → 单键 editor → 读数行。
- **标准件口径**：动作钮全用 `.btn.btn--secondary.btn--sm`，主操作靠位置不靠 primary；randomize / export `flex:1 1 0` 伸长等分，reset 为纯图标钮 `.btn--icon.btn--sm`（32×32，`flex:0 0 auto`，命中区由 `::after` 撑到 48）；预设用两栏 `.pal-preset` 色卡：4×16 色块（跨 base/wood/textile/plant 四组取 k/A/r/M 代表色——深底 / 亮驼木 / 红织物点缀 / 亮绿互补，拉开明度与色相；不取族内偏灰的深档 a/P/g）+ 12px 名，选中 inset `--line-w2` `--line-accent`；hex 输入用 `.field`；微字读数用 `.note`；分组标签用 `.menu__group`。色格样本靠间距 + 底色分组，不画外框。有色族（ocean/teal/forest/rose/berry/peach/sand/dusk/monet）点缀 `r` 与互补绿 `M` 提饱和拉开对比；中性灰族（slate/morandi/lavender）保留低饱和柔调，不强推艳色。
- **图标**：night `moon`、day `sun`、randomize `gallery-thumbnails`、reset `undo`、export `arrow-up`；图标走 `design-system/icons.js` 注册表，不在表内不兜底自绘。
- **单键写回**：色格点选 → 原生 color picker / hex 输入；hex 校验 6 位合法色后写入 override；不做 HSL 滑杆。
- **预设切换**：16 套整套夜昼套用，机器键 `baseline / morandi / monet / dusk / forest / rose / ocean / peach / slate / lavender / sand / teal / berry / honey / mint / plum`；切预设清当前模式手动覆盖，落到预设后再改才进 override（预设可被继续 tweaks）。预设 chip 由 `PALETTE_PRESETS` 键动态生成，双容器同步。
- **预设命名**：机器键 id 保持不变（`setPreset` / `?preset=` URL 钩子 / 读数行仍用 id）；色卡上呈现统一的英文自然意象显示名，经 `PALETTE_LABELS` 映射（`baseline→indigo`、`morandi→mauve`、`monet→lagoon`，未列名者直接用 id）。
- **预设容器**：色卡网格限高 `max-height:calc(--space-32 * 9)` 内部纵向滚动（`overscroll-behavior:contain`），不占过多高度；底部 32 内距用 mask 渐变渐隐（不铺遮挡色）+ 居中纯文字提示钮（透明底、无 plate 面 / 切角 / 投影，一行次级灰 micro 小字 `arrow-down` + `more`，hover 升到 primary 文字色；点按平滑下滚 0.8 倍容器高）提示还有内容；滚到底后 mask 与按钮一并隐藏（`.is-end`）。
- **导出配色**：export 钮把当前面板实值（手改 override > 预设 > 基线，随机扰动一并体现）下载为 JSON 文件；夜昼各 20 键，键序固定 base→wood→textile→character→plant→light（`k,s,n,N,m,W,S,q,c,a,C,A,p,P,r,b,B,g,M,Y`）；`name` = 当前预设 id + `-MMDD`，文件名 `${name}.json`，值统一大写 hex、不换行。下载链：`Blob(application/json)` → `URL.createObjectURL` → 临时 `<a download>` 触发点击 → `revokeObjectURL`；下载异常时降级在 `.pal-export-hint` 展示只读可手选文本；成功 label 临时变 `saved`，1200ms 复原，焦点留钮；不用 alert / confirm / 自定义 toast，不写 localStorage，不写剪贴板。
- **Randomize**：以某套有配色的预设为骨架做有限扰动（色相 ±22°、饱和 0.15–0.78、亮度 0.10–0.88 限定在族内区间），不出脱板色、暗部不塌；夜昼各自独立随机；结果只在内存 override，不落库。护栏：昼上衣/下装 `B/b` 锁蓝青–蓝紫 H195°–285°；脸 `P` 锁暖粉/肤 H295°–350°（排除蓝紫冷区）、L≥0.60、s≥0.25。
- **读数行**：实时显示当前 mode / 20 slots / preset 名（random 标 `random`）/ 本模式 edits 键数。
- **Reset**：清当前模式 override，回 baseline。

**边界（硬约束）**

- ART 20 键**不进** L1 / L2、不生成 `--color-art-*` CSS 变量、不被任何组件读取；插画换色与外壳换色互不影响。
- 不新增、不删除色键；第一版夜昼独立编辑，不做 night→day 互拷。
- 面板底色 / 线 / 字体只引外壳 token；色值只出现在 JS 配置，组件 CSS 不写裸 hex。
- 不做 HSL / 全局饱和滑杆、第二套图标集、自由动效时长滑杆（脱板色 / 违反图标唯一来源 / 违反动效档位）。

**6 组分组**（组内按明度暗 → 亮排；夜 / 昼是顶部切换，不参与分组）

| 组 | 键 | 用途 |
| --- | --- | --- |
| base | `k` `s` `n` `N` `m` `W` `q` | 墙、地、夜空、窗套、淡紫点缀 |
| wood | `c` `a` `C` `A` | 桌、书架、窗框、桌腿 |
| textile | `p` `P` `r` | 地毯、坐垫、书脊 |
| character | `b` `B` | 上衣、猫 |
| plant | `g` `M` | 叶绿暗 / 亮 |
| light | `Y` | 灯、月亮旁、黄铜、高光 |

**待定项**（接口已留，未拍板）：持久化（内存 + URL hash vs localStorage）；分组表内联 vs 抽独立 `art-palette.js`；覆盖 JSON 导出片段。入口形态已按 C 落地（House APP 无侧栏、只留抽屉 + 钩子；review/board 态宽屏才出右侧栏）。

## 4. 图标

**唯一来源**：`icons/pixelarticons/`（MIT，Gerrit Halfmann）。24×24 网格，2px 块，一格对一屏像素；渲染用 `currentColor`，按 16 / 24 / 48 的整数落点，`shape-rendering: crispEdges`。底栏图标 16，独立图标键 24；不做 0.83 倍缩放。

**默认取 `base` 变体（R134 反转，2026-12-21）**。只有源头没有 base 版时才用 `-sharp`，且必须在下表登记。注册表 **31 个**：**30 个 base + 1 个 sharp**（`calendar-sharp`——该源在 `icons/pixelarticons/` 里只有 sharp 版，且当前未挂界面）。

**为什么不再优先 sharp**：sharp 把四角填满成直角，base 的四角内缩 2px。同一颗沙发对比——`sofa.svg` 顶梁 `M5 3h14`（左右各让 2），`sofa-sharp.svg` 顶梁 `M3 3h18`（铺满到边）。内缩的 2px 就是 **2px 像素圆角**，与 §4.4「角部只有一个来源：`border-radius`」同一条语言；sharp 的四角是实心直角，在 16 尺寸上读成「四角填了块」，是全场唯一不带圆角的形状。所以 default 是默认，sharp 才是例外。

**来源版本**：除 `book` / `table` / `grid` 取自 pixelarticons 1.3.1-0（2.4.2 已更名 / 移除，保留旧源以维持在册图标观感，不混入第三套字形）外，其余取自 2.4.2；后续对齐 2.4.2 时再替换为 `book-open` / `grid-3x3` 等等价物。

下表是页面在用的图标；`calendar-sharp` / `table` / `package` / `copy` / `minus` 保留在 `design-system/icons.js`，当前未挂界面，不在下表。

| 图标 | 变体 | 用途 |
|---|---|---|
| `sofa` | base | 底栏 Home |
| `images` | base | 底栏 Memory / 相册入口 |
| `smile` | base | 底栏 Me |
| `info-box` | base | 顶栏 Review 通知 |
| `undo` | base | Tweaks / 调色板 Reset |
| `plus` | base | 独立加号 FAB / 折叠展开 |
| `minus` | base | 保留未挂载（R132 折叠改用 caret，不再由 JS 注入） |
| `close` | base | 弹层关闭 |
| `flag` | base | 工具栏「摆位」 |
| `moon` / `sun` | base | 工具栏 Mode 两态 |
| `arrow-down` | base | Hero「3 Chapters」锚点 / Input 下一状态 / 顶栏 Export |
| `arrow-up` | base | Input 上一状态 |
| `chevron-right` | base | 列表行右向入口 |
| `check` | base | 多选勾选 |
| `home` | base | 顶栏 Open room |
| `gallery-thumbnails` | base | Randomize |
| `box` | base | Foundations 章节 / Tweaks rail |
| `grid` | base | Components 章节 / 相册筛选 `all` / Tweaks rail |
| `frame` | base | 卡片角标 |
| `image` | base | 相册筛选 `wall` |
| `archive` | base | Tweaks Legacy rail / 顶栏 Legacy site 菜单 |
| `monitor` | base | 相册筛选 `desk` / 顶栏 Appearance 菜单 |
| `languages` | base | ⋯ 菜单 Language |
| `download` | base | ⋯ 菜单 Export variables |
| `circle-info` | base | ⋯ 菜单 Review · House UI |
| `book` | base | Tweaks rail v1 文档站 |

**硬规则**

- 禁止自绘：不得在页面或 `icons.js` 里手写 `<path d=…>`；`icons.js` 已停用，v2 只加载 `design-system/icons.js`。
- 禁止混别的图标集：出现第二套字形即判不合规。
- 找不到合适的图标，就**不加那颗钮**，不画替代形状。
- 生成方式固定：`node tools/build-icons.mjs` 从 SVG 拼 `design-system/icons.js`，手改无效。
- 选中态不是图标：用 8×8 实心方块 `.checkmark`（CSS），不引入第六种字形。
- 例外：iOS 状态栏的系统符号（信号 / 电量）属设备系统 UI，保留原图形，不算界面图标。

**位置映射**

- 底栏：Home `sofa`、Memory `images`、Me `smile`；独立加号 `plus` 不占 tab。
- 工具栏只留三件：拖拽把手（两点，非图标）、摆位 `flag`、Mode `moon` + `sun`。
- 折叠：收起 / 展开由 caret 承担（R132），不再用 `plus` / `minus`；状态切换由 `[data-fold-mark]` 重绘，不再用 CSS `content:"+"` / `"−"`。
- Hero 章节锚点：`arrow-down`，以 `[data-icon]` 注入，不写 inline `<path>`。
- Input 状态上一步 / 下一步：`arrow-up` / `arrow-down`，由 `mhIcon()` 注入，不用 `↑` / `↓` 文本。
- Pill tab 图标：`sofa` / `images` / `smile`，以 `[data-icon]` 注入，不复制路径。
- ⋯ 菜单逐项：Language `languages`、Export `download`、Review `circle-info`、Legacy `archive`、Open room `home`。
- 旧 `play` / `card-text` / `user` / `chart-bar` 全部下线，不保留别名按钮。

### 4.0 Button 四级 · 一套材质（R109，2026-12-20 定）

**材质只有三通道，四档共用同一条公式**：面（`--face` + 顶光渐变 `--sheen`）、1px 内光（`--edge-inner`）、外框与柔影（`::before` 的 1px `border` + `box-shadow`）。
禁止四向 bevel、双色 edge（上亮下暗各 2–4px）、`2px 2px 0` 硬投影、6px 硬停 sheen —— 这四样是 2026-11-29 的旧材质，已废；页面不许再给按钮写 `::before` 覆盖。

| 级别 | class | 面 | 字 | 外框 / 影 | 用在哪 |
| --- | --- | --- | --- | --- | --- |
| Primary | `.btn--primary` | `action-primary` + `sheen-face-action` | `text-on-action` | 无框（transparent）+ `shadow-raised` | 一屏一个 commit：Open room / Unplug / Let in |
| Secondary | `.btn--secondary` | `surface-overlay` + `sheen-face` | `text-primary` | 1px `line-2` + `shadow-rest` | 常态键：Cancel / Keep / Export / Later |
| Tertiary | `.btn--tertiary` | 全透明，hover/pressed 落 `surface-sunken` | `text-secondary` → hover `text-primary` | 无框无影 | 安静键：Not now / Skip / 行内文字动作 |
| Danger | `.btn--danger` | `action-danger`（rose-600）+ `sheen-face-action` | `text-on-danger`（sand-50） | 无框 + `shadow-raised` | 破坏提交：Delete / Remove |

- **等级只看语义，不看视觉重量**：同一屏允许 primary 一颗 + secondary 任意 + tertiary 任意；Danger 只在破坏性动作上出现，不许拿它当"红色 primary"装饰。
- **危险色不靠容器染**：`.alert-dialog--danger` 只染 badge，主键自己写 `.btn--danger`。容器改按钮 `--face` 的写法一律视为越权（曾把 primary 打成 sunken 面 = 1.04:1）。
- **选中态**：primary → `action-primary-pressed`；secondary → `action-secondary`（violet-700/300）+ `sheen-face-action`；tertiary 不吃 `[aria-pressed]`，选中改用 `.btn--secondary`。
- **按下**：只换 `--face-press` + 去掉顶光 + 子元素 1px 下沉；不叠第二道环、不改圆角。
- **Disabled**：面退 `surface-sunken` + 1px `line-1`，字 `text-disabled`，去掉影；tertiary 禁用保持透明面（无边可退）。
- **尺寸正交**：`sm 32 / md 48 / lg 56`，圆角 10 / 12 / 14（`r ≤ h/3`）；`.btn--icon` 仍是同一个 `.btn`，不许另起一套。

对比实测（2 位小数）：primary 8.10（夜 6.53）、danger 5.47（按下 8.80）、secondary 15.72、tertiary 7.10、disabled 3.33（禁用豁免）。
#### 4.0.1 图标 · 尺寸与位置（2026-11-29 定）

按钮里的图标只有三档，全是整数、全部会被设备像素整除：

| 高度 | 图标 | 位置 |
| --- | --- | --- |
| 32（`.btn--sm`） | 16 | 文字按钮左内边距 8 起排；图标按钮正居中（四周各 8） |
| 48（默认 md） | 20 | 文字按钮左内边距 16 起排，与字距 8；图标按钮正居中（四周各 14） |
| 56（`.btn--lg`） | 24 | 文字按钮左内边距 20 起排；图标按钮正居中（四周各 16） |

- **图标按钮不是第二个组件**：它仍是 `.btn`，只多一个 `.btn--icon`（方形、`padding:0`、`justify-content:center`）。层级仍走 `.btn--primary` / `.btn--secondary`，面、受光、暗边、投影、按下位移与文字按钮完全共用。任何“另起一套 icon 按钮 class”的写法都不作数。
- 旧值 18（`--size-icon-sm × 1.125`）、12（`× .75`）、20（`× 1.25`）已废：18 在 2× 屏上落在半像素，像素图标会糊。
- 图标跟 `currentColor` 走，因此配色永远等于该级别自己的字色，不再单独给图标写颜色。

#### 4.0.2 状态与配色 · 六态一张表

| 态 | primary / danger 面 · 字 | secondary 面 · 字 | tertiary 面 · 字 | 信号 |
| --- | --- | --- | --- | --- |
| Default | `action-primary` · `text-on-action`；danger 换 `action-danger` | `surface-overlay` · `text-primary` | 透明 · `text-secondary` | 面即层级 |
| Hover | 面混 8% `text-primary` | 同左 | 落 `surface-sunken`、字升 `text-primary` | 只有面动 |
| Pressed | `--face-press` + 去顶光 | 同左 | `surface-sunken` | 面换 + 子元素 1px 下沉 |
| Selected | `action-primary-pressed`（同紫深一档）/ 字不变 | `action-secondary` / `text-primary` | **只换面，不叠第二道环** |
| Focus | 面不变 + 外环 3px `focus-color`、偏移 2（`--focus-width` / `--space-focus-offset`） | 同左 | 只有环在说话 |
| Disabled | `surface-sunken` + 1px `line-1` / `text-disabled` | 同左 | 保持透明面 / `text-disabled` | 面退成死键，影去掉 |
| Loading | 面不变 + 像素环三档，每档一套原生格：16 / 20 用 2×2 块（band 5.4–7.6），24 用 2×2 块（band 7.4–9.4）；每帧按角度**定量切 3 块**，8 帧、110ms | 同左 | 缺口按块数切，不按角度窗口——窗口会导致某几帧缺口突然变大 |

- 夜：primary 字 `#0E0B14` 对 `#9B82FF` = **6.53:1**；日：`#FBF8EF` 对 `#5036A9` = **8.10:1**；夜 secondary 字 `#F1EBDD` 对 `#5036A9` = **7.24:1**。都过 4.5，不需要为对比度另开一档面。
- Disabled 不再保留 primary 彩度，统一沉面并加 1px 轮廓，否则深底上只剩一条投影尾巴、读成“图标浮着”。禁用字 `text-disabled` 对沉面 3.59:1，属禁用态豁免（不可点故不作正文对比要求）。
- 图标按钮的选中态不许复用 primary 面：primary 选中要落到 `action-primary-pressed`，否则 Default 与 Selected 长得一样。
- **Loading 的两种死法**：把点色写死成 `action-primary`（紫点压紫面 1:1，等于没画）；用 2×2 方块点（在 48 面里太小、且和像素图标抢语言）。环必须吃 `currentColor`，尺寸跟着档走 16 / 20 / 24。
- **加载环不撒谎**：图标库里没有 loader（`icons/pixelarticons/` 41 个 svg 无 loader / spinner，注册表也只收 pixelarticons 的 sharp/base，禁止自绘入表），所以它画成**组件内的图形**：每个尺寸用自己的原生格（16 / 20 / 24 三套 viewBox，2×2 块 1:1 渲染），拼 20 块整环，再按 45° 切掉 3 块做缺口，预生成 8 帧（每帧转 45°）、ticker 每 110ms 换一次 `d`。缺口是**切在网格上的几何**，全程不做 `transform`，所以块始终落在整数格。两条死路已实测：45° 旋转让 2×2 块落到半像素；拿 24 格缩到 16 也一样（16/24=0.667，块变 1.33px），`crispEdges` 会把它切成散块——所以环必须按尺寸单独生成，不能缩放复用。它是唯一带圆弧观感的东西，但不进 §4.4 的角部规则，也不当成一颗 icon 去复用。

#### 4.0.3 边与光 · 见 §5

按钮只剩三通道：**面 + 顶光**（`--face` / `--sheen-face(-action)`）、**1px 内光**（`--edge-inner`）、**外框 + 柔影**（`line-2` 或 transparent / `--shadow-rest|raised`）。

- `--rim-*` / `--bevel-*` / `--sheen-strong` 仅存于非按钮的示意件（房间、标本对照），按钮不再引用；Day 外框取 `neutral-400`。
- 页面文件不得为按钮写 `::before` 覆盖：材质只有一个来源（`components.css` 的 `.btn`）。

#### 4.0.4 布局三型 · 一套槽位（R111，2026-12-20 定）

按钮的「长什么样」= **级别 × 尺寸 × 布局**，三者正交。规范里能查到的只有前两维时，页面就会自己长出第三维（顶栏 `Export` 就是这么长出来的）。

| 布局 | 结构 | sm 32 | md 48 | 用在哪 |
| --- | --- | --- | --- | --- |
| 纯文字 | `.label` | 文字、内距 12、字号 12 | 文字、内距 16、字号 14 | 弹窗键、sheet 行、表单提交 |
| 前置图标 | `.glyph` + `.label`，图标 16/20/24、图标-字距 4/8/8 | 图标 16 | 图标 20 | Dream / Invite / Open room |
| 前置图标 + 尾随提示 | `.glyph` + `.label` + `.btn__hint` | hint 16、不占内距、`opacity .66`（hover 1） | — | 顶栏 `Export`（hint 指向 `aria-describedby` 的说明卡） |
| 图标按钮 | `.btn--icon`，方宽 = 高度、`padding:0` | 32×32 | 48×48 | 更多、关闭、工具键 |

- **hint 不是第二颗按钮**：`.btn__hint` 只是说明锚点（`aria-hidden="true"` + 按钮自身的 `aria-describedby`），不许挂 `onclick`、不许单独 `tabindex`、不许自带边框或面。按钮里出现「第二个带框的东西」时，读起来就是两个控件。
- **标签字号只有一个旋钮**：`--btn-label`，`md` 默认 `--type-ui`、`sm` 默认 `--type-micro`、`lg` 默认 `--type-body-size`。页面要改字重/字阶只能改这个 token；直接写 `.label{font-size:…}` 视为越权（曾被顶栏覆写成 14，sm 键于是长得不像 sm）。
- **chrome 密度**：顶栏 56 高、键高 32，`sm` 的 12px 标签在条里失重，所以 `.topnav` 把 `--btn-label` 提到 `--type-ui`——这是唯一的密度例外，写在此处，不许再散落到 `.nav-open`/`.nav-export` 各自的 class 上。
- **布局不新增 class**：三型都还是 `.btn` + 级别 class，禁止 `.btn--with-icon` / `.nav-export` 之类另起一套。

### 4.1 底栏（v2 权威）

结构只有一层：`.tabbar > .tab-group > .pillbar[data-tone="secondary"] > .pillbar__item ×3`，右侧独立 `.tab-add`。`tab-group` 只做布局，不带底板、不带 2px 描边。

| 项 | 值 |
| --- | --- |
| 底栏高 | 64（8 padding + 48 pill） |
| pill | 48 高，三项均分，每项 40 高 |
| 图标 / 标签 | 16 / 14；二级选中字 `text-primary` |
| 选中块 | `action-secondary`（violet-700），实心，不是描边 |
| 加号 | 48×48，圆角 `--radius-button-lg`（14），无 2px 底沿；外影 `--shadow-raised`，按下沉 1px；`::before` 不画边、也不画 1px 光（R208） |

**硬规则**：文档卡与产品共用 `components.css` 这一层，页面不再各自覆盖底栏尺寸；`amber` 不是底栏状态色。

- **Tab 立体**（R201/R204/R206 收口，取代像素期的「轨道 line-2 + 滑块 line-w2 + 加号 line-w4 硬投影」）：轨只有一条 `--line-1` 内环 + 一道 `rim-shade` 42% 上沿内影（5/9/−5，无下沿回光）；滑块与加号**都不画边**，立体感只由「顶光渐变 + 一级影」给（R208：不再有 1px 柔光），不再有 2px/4px 硬投影。
- **文档内切换统一 Tab**：Button 的 state/size/level、Checkbox/Radio state、预览 stories 一律用 `.pillbar[data-variant="line"]`（口径见 4.1.1），不再使用 `.spec-chip` 私有下划线，也不再用带边框的私有按钮。
- **Tone 两档**：`data-tone="primary"` 用 `action-primary` + `text-on-action`，给当前目的地；`data-tone="secondary"` 用 `action-secondary` + `text-primary`，退到 CTA 后面。**`data-surface="chrome"` 不改写 tone**（R198 收口）：chrome 只标「这是底栏玻璃槽」，滑块色与字色由页面声明的 tone 决定——house 房号底栏是 `data-tone="secondary"`（滑块 `action-secondary`，昼 `#BCA8FF` / 夜 `violet-700`，字 `text-primary`，实测 `rgb(188,168,255)`），storybook 底栏样张并排两态：`Primary · selected` 与 `Secondary · selected`。R133 那句「chrome 面固定 primary 滑块」是按当时代码写的，现与 DOM 不符，已废；「同一屏不出现第二个 primary 轨」仍然成立。

#### 4.1.1 Tab 层级（2026-11-29 定）

层级只有三级，一级与二级共用“12% 轻面”这一种语言，三级是 App 底栏的实心滑块，不与之混用。**全站 tab 不画任何下划线**（R133：一级的 `nav-ink`、二级的 1px 基线与 2px 选中底线、hover 的文字下划线全部下线）。

三个维度分开叫，别混称：**层（tier）** 只看高度和位置（56 / 32 / 48）；**变体（variant）** 只描述外观，现在只有 `line` 一个；**色（tone）** 只给三级底栏分主次（`primary` / `secondary`）。所以“line”是一种变体，不是“二级”本身——二级目前唯一用 line 外观，但层与外观是两件事；“secondary tier”这类写法禁止（`secondary` 已经被 tone 和 `.btn--secondary` 占用）。**注意：故事书卡片上的 `L1 ·` 标签是页面层级，不是这里的 tab 层级。**

| 层 | 用在哪 | 类 | 高 | 文字 | 边界 | 选中 |
| --- | --- | --- | --- | --- | --- | --- |
| ① 一级 | 顶栏章节：Ground / Parts / Assembly | `.nav-toggle` | 56 | `--type-ui` 14 | 顶栏自身 1px `--line-1` 底边（chrome 与页面的分界，**不是** tab 指示） | `action-primary` **12% 轻面**（`inset:8px 0` + `--radius-8`，即 40 高、左右铺满条目）；字转 `action-primary` |
| ② 二级 | 卡片内的 stories、模式切换（Specimen / Spec / States） | `.pillbar[data-variant="line"]` | 32 | `--type-micro` 12 | 无基线、无外框 | `action-primary` **12% 轻面**（`--radius-8`，铺满条目）；字转 `text-primary`；夜底 18% |
| ③ 三级 | 产品底栏：home / memory / me | `.pillbar`（玻璃槽，`data-tone`） | 48 轨 / 40 项 | `--type-ui` 14 | 轨道 `surface-sunken` **48%**（夜 **60%**）+ `inset 0 0 0 1px line-1`（底栏例外，深底上 60% 会读成白描边）+ `inset 0 5px 9px -5px`（`rim-shade` 混 42% 透明，不加下沿 `rim-light` 回光） + 一层 `backdrop-filter blur(--blur-chrome-raised) saturate(--sat-chrome)`；`@supports` 不支持时退实心 `sunken`（R194b / R198 / R201，见 material-spec §3.9） | 滑块实心，色随 `data-tone`（`secondary` 浅紫 / `primary` 深紫）+ `--sheen-face-action`（secondary 换 `sheen-face`）+ `--shadow-rest`；**不画边、不画 1px 光**：`::before` 用 `border:0` + `box-shadow:none`，厚度只由 `--sheen-face-action` 出（R208） |

**硬规则**

1. **一屏只有一个一级**；二级可以有多组，但不允许“二级里面再套二级”。
2. **三级只属于 App chrome**：文档页面不出现实心底栏，产品底栏也不改用一、二级的 12% 轻面式。
3. **一、二级不画任何线**：选中只长一块 12% 轻面——不加底线、不加外框，也不回到 `.spec-chip` 那类私有下划线。两级同材质，靠**位置与高度**（56 贴顶栏 / 32 在卡内）和**字色**（一级 `action-primary` / 二级 `text-primary`）区分，不再引入第二种材质。
4. **面块铺满条目宽度**：左右从条目内边到内边，不缩进 12——「线比条目短」是底线的做法，面块不沿用。纵向按高度收：二级（32）用 `inset:0` 铺满，一级（56）用 `inset:8px 0` 收到 40，读成「贴在文字上的一块」，而不是填满顶栏的横幅；两级都 `--radius-8`。
5. **hover 落 8% 面、字转 `text-primary`**：一、二、三级同一档（`text-primary` 8%）；**不给文字加下划线**。
6. **按下 14%、字与图标一起下沉 1px**：一级按到 18%（56 高的大块，14% 读不出反馈）；`prefers-reduced-motion` 下只换面不下沉。
7. **动效分开**：颜色与面切换 `--motion-state`（200ms）；只有三级实心滑块做位移 `--motion-slide`，一、二级的面只淡入、不滑动。
8. **选中块不能只靠滑块画**：滑块在被隐藏的容器里量出来是 0×0，只靠它上色，选中项会整块消失、读成“少了一项”。滑块量到 0 时不许挂 `is-ready`，先让选中项用自己 `::before` 的实心底兜住；量到真实尺寸后再交给滑块。宿主把节点搬走（预览抽屉、折叠展开）必须重放一次测量。

**二级 · 状态与溢出（2026-11-29 定，代码在 `components.css` 的 `.pillbar[data-variant="line"]`）**

| 态 | 表现 |
| --- | --- |
| rest | 字 `--type-micro` 12 / `text-secondary`，无块无框、**无基线**（R133 删了 1px `line-1`） |
| hover | `text-primary` 8% 面 + 字 `text-primary`，**不加文字下划线** |
| selected | `action-primary` 12% 轻面（`--radius-8`，铺满条目）+ 字 `text-primary`；夜底 18%（12% 在深底上读不出） |
| pressed | 14% 面 + 子元素 `translateY(1px)`，`prefers-reduced-motion` 只换面 |
| focus | 3px `--focus-color` **内嵌环**（`box-shadow: inset`）。不用 `outline`：条目在 `overflow-x:auto` 的滚动容器里，画到框外的环会被裁掉，只剩左右两根竖条（已实测复现） |
| disabled | `text-disabled`，且不画面块（即使带 `aria-selected` 也不画） |

- **条目尺寸**：高 32、左右内边距 12，宽度 = 文字宽 + 24（`Specimen` 82 / `Spec` 53 / `States`+计数 96，实测 1440/dpr2）。`flex:0 0 auto` + `white-space:nowrap`，**不许被挤瘦或换行**。
- **溢出**：超宽时横向滚动，滚动条隐藏（`scrollbar-width:none`）；露半个条目是唯一的“还能滑”提示，不加渐隐遮罩、不加箭头。
- **计数**：`.pillbar__count` 距文字 6、tabular 数字，未选 `text-secondary`、选中转 `text-primary`（与文字同步，别单独上色）。
- **键盘**：← / → / Home / End / Enter 由 `pill-tab.js` 统一接管，和三级共用一套；二级没有滑块，不做位移动画，只有颜色与面块的 `--motion-state` 淡入。
- **`xs` 没有滑块（R134 补）**：`.pillbar[data-size="xs"]` 的 `.pillbar__thumb` 隐藏，选中由条目自己的 `::before` 画 12% 面（夜 18%），所以 xs 不存在「滑块量到 0」的兜底问题；断言：xs 下 `getComputedStyle(thumb).display === 'none'`。
- **`.label` 不是基础件（R134 定）**：它只作为子选择器存在（`.btn .label`、`.pillbar__label`、`.nav-word`…），**不定义裸 `.label`**。定义成全局类会改到所有按钮文字的行高与字重；「9 个 label」要统一的是字号（`--type-ui` 14 / `--type-micro` 12 两档），不是新增一个类。
### 4.2 Toggle（2026-11-29 定）

开关只承接“会一直保持的设置”：钉住工具条、夜间模式、同步房间。提交动作走 Button，不借用开关。

| 项 | 值 |
| --- | --- |
| 轨道 | 48 × 24 方块槽（`--size-mark` ×2 宽、24 高），`--cut-corner` 四角切角（与全站控件同一套台阶）。**描边不用 inset box-shadow**（矩形内描边会被切角切在四处，读成断线）：槽本色铺 `--line-3`，上层 `::before` 用 `--cut-corner-inset`（内缩 1px 的同款台阶）画面 = `linear-gradient(180deg, --sheen-soft 0 45%, transparent)` + `--color-chrome-island`；上沿 `--bevel-light`、下沿 2px `--bevel-shade` 打在面上 |
| 拇指 | 16 × 16（`--size-icon-sm`），距外沿 4 = `calc(--space-1 × 2)`（刻度只有 2/8/16/24/32，4 要算出来；`--space-edge` 是 1px 的线位，不能当边距用），垂直用 `top:50%` + `translateY(-50%)` 居中；切角同轨道。四个边距实测 L4 / T4 / B4 / R4。位移 = 48 − 4 − 4 − 16 = 24。面 = `linear-gradient(180deg, --sheen-strong 0 55%, transparent)` 压 + 奶油 `--color-sand-200`（开关两态同色，靠槽色区分）；上沿 1px `--rim-light`、下沿 2px `--rim-shade` |
| 灰态 | 玻璃槽（`--line-3` 轮廓 + chrome-island 面）+ 奶油拇指停在左（4 边距）；槽不变色，读“暗” |
| 亮态 | 槽面转 `color-mix(action-primary 60%, violet-700)`（上沿 `sheen-strong`），轮廓升 `--line-4`；拇指右移 24，底色转 `text-primary`（夜主题同为奶油，昼主题转深墨） |
| 焦点 | 3px `--focus-color` 环：槽本色换成 focus 色，面收到 `--cut-inset: --focus-width`，环也跟着台阶走满一圈；不用 `outline`——轨道有 `clip-path`，外环会被裁掉 |
| 禁用 | 槽本色 `--line-2`、面 `surface-sunken` 去高光；拇指 `text-disabled` 去高光；文字 `text-disabled` |
| 命中 | 整行 `min-height: --size-target` 48，文字与轨道同一 hit area |
| 动效 | 拇指 `transform: translate(24px, -50%)`，走 `--motion-slide`（200ms，linear）；底色同 200ms。只动 transform 与颜色，不重排 |

**硬规则**

- 不画胶囊、不画全圆角、不画内发光：外轮廓只用 `--cut-corner` 的四角台阶，全圆角只属于标签 pill（§1）。
- 描边一律“本色 + `--cut-corner-inset` 内层”，禁止 `inset 0 0 0 1px` 直接画在带 `clip-path` 的形状上——矩形内描边到四角会被切掉，看着像断线（2026-11-29 实测修正）。
- 状态只用三件事表达：槽的底色、拇指的底色、拇指的位置。不加投影、不加 scale、不加外发光。
- 语义用 `<input type="checkbox" role="switch">`，不用 `aria-pressed` 的按钮冒充；键盘 Space / Enter 由原生 input 承担。
- 滑动只允许 `transform: translateX`，时长 200ms（`--motion-slide`）；禁止用 `left` / `width` 做动画（会触发重排）。关→开与开→关同一条曲线。
- 一个屏里只用一种开关形态；不出现“开关 + checkbox”并存的同一设置。
**无障碍（WCAG 2.2，按渲染色实测；夜主题聚焦 #181222 卡片底）**

| 判据 | 要求 | 实测 |
| --- | --- | --- |
| 1.4.11 非文本对比 | 轨道、拇指、两者边界 ≥ 3:1 | 关态轨描边 `--line-3` 3.38:1；开态轨道 4.13:1；拇指对关态轨道 15.6:1、对开态轨道 3.73:1 |
| 1.4.1 不只靠颜色 | 至少两条通道 | 拇指位移 24px（位置）+ 槽明暗 + 文字标签 |
| 2.5.8 目标尺寸 | ≥ 24×24（AA）/ 44（AAA） | 整行 48，拇指 16 只是视觉体 |
| 2.4.7 焦点可见 | 有独立焦点指示 | 3px `--focus-color` inset 环，不用外 outline（防 `clip-path` 裁切） |
| 1.3.1 / 4.1.2 语义 | role + 状态 | `<input type="checkbox" role="switch">`，checked 即 aria-checked |
| 3.2.2 On Input | 切换不产生上下文跳转 | 只改本行状态 |

开态轨道取 `color-mix(--color-action-primary 60%, --color-violet-700)`：`#9B82FF` 单独用时奶油拇指只有 2.51:1，压到 `#7D64DD` 后对卡片 4.13、对拇指 3.73，两条都过；昼主题 action 本身就是 violet-700（5.4:1），同一表达式两主题都合规。

### 4.3 Badge（2026-11-29 定）

角标只承担一句短标记：**一个状态**，或**一个数字**。超过三个词就不是角标，改用 `.type-label` 或正文。

| 项 | 值 |
| --- | --- |
| 尺寸 | 单一档：高 `--space-24`（24）、内边距 `calc(--space-1 × 3)` = 6、字 `--type-micro` 12、`line-height:1`。**没有 sm/lg**，别开第二档 |
| 切角 | 走 1 步 `--cut-corner-sm`（2 × 2px，见 §4.4 档位按高度：≤24 → 1 步）。24 高下四角各让 2，中间留 20 直边 |
| 轮廓 | 本色铺 `--line-2`，`::before` 用 `--cut-corner-sm-inset` 压 1px 面。inset 阴影会被台阶切断，只有两层裁剪能让 1px 环沿着台阶走完（同 §5） |
| 面 | `--color-surface-overlay` + `--sheen-soft` 上沿。`::before` 必须 `z-index:-1`：它是定位元素，`z-index:0` 会盖住正文字（行内匿名盒不是 `.badge > *`，已复现整块空白） |
| 实心 | `.badge--solid`：面 `action-primary` + 字 `text-on-action`，轮廓抬到 `--line-5`（座圈，和 Toggle 开态同档）。给 new / 计数 |
| 状态 | `.badge[data-status=success|warning|danger|info]`：轮廓与字都取 `--color-feedback-*`，面仍是 overlay。实测 12px 字对 overlay：绿 6.29 / 黄 8.77 / 红 4.91 / 蓝 5.92（夜），昼 7.76 / 5.44 / 5.81 / 8.50 |
| 方块 | `.badge__dot` 8×8 像素块（`--space-8`），**不是圆点**；用 `currentColor` 跟字色走 |

**硬规则**

1. **一档尺寸**。字号最小 12，别在 16 高的块里塞 12px 字。
2. **不用圆角、不用胶囊**：切角只有台阶（`--cut-corner` / `--cut-corner-sm` 两档，见 §4.4）。
3. **状态只有四色**：feedback 的 success / warning / danger / info，不自造第五种；不表达状态的角标走 `line`（中性）或 `solid`（计数）。
4. **tab 上的计数不是角标**：`.pillbar__count` 是文字（6px 左距、tabular 数字），别换成 badge 块。
5. **正文不写句子**：超过 3 个词改用 `.type-label` 或正文。
6. 角标不承担交互：不可点击、不加 hover/active；要能点就换成 `.btn--sm`。

### 4.4 角部 · 圆角档（R112，2026-12-20 重写）

**角部只有一个来源：`border-radius`，按高度取档。** 2026-11-29 的「四角切像素台阶 + 两层裁剪」整套已废——切角是切出来的假圆，放大是楼梯，且每加一个容器就要补一层 `::before` 内缩面。

| token | 值 | 用在哪 | 高 | r / h |
| --- | --- | --- | --- | --- |
| `--radius-6` | 6 | tag(20)、`.meta-label` / `.rule-label` 标签块 | 20 | 0.30 |
| `--radius-8` | 8 | Badge(24)、Choice 框(24) | 24 | 0.33（上限） |
| `--radius-10` | 10 | Button sm(32)、list / menu 行(40–48)、Tab 滑块(40) | 32–48 | ≤0.31 |
| `--radius-12` | 12 | Button md(48)、Field(48)、工具栏键(48)、Notice(56) | 48–56 | ≤0.25 |
| `--radius-14` | 14 | Button lg(56)、tab-add(48)、Tab 轨(48)、sheet 取消条(56)、顶栏提示卡 | 48–56 | ≤0.29 |
| `--radius-16` | 16 | **Card / item-card、plate、list--boxed、Menu 面板、Hint** | 自由 | — |
| `--radius-20` | 20 | **Sheet 面板（只上两角）、Dialog** | 自由 | — |
| `--radius-pill` | 999 | Toggle 轨/拇、Slider 轨/拇、状态圆点 | 24 | 圆件例外 |

**硬规则**

1. **`r ≤ h / 3`**：超过就自动读成胶囊。胶囊只允许出现在「圆件」一行（轨道、拇指、圆点），按钮、卡片、面板一律方形大圆角。
2. **同心**：内层 = 外层 − 内缩。容器给 16 时，行**不单独给圆角**——行是容器的一部分，hover / 选中面靠容器 `overflow:hidden` 裁到弧内；只有脱离容器的独立块才自己给圆角。
3. **边就是 `border`**：有圆角之后 1px 线会沿弧走完，删掉「外层铺轮廓色 + `::before` 内缩面」的第二层。`inset` 阴影同理，不再需要。
4. **容器二选一**：静态卡片只给影（`--shadow-card`，R110）；需要围合的容器给 1px `--line-3` + 影（plate、list--boxed、Menu、Notice）。
5. **尾巴跟着圆走**：Hint / 菜单尾巴用 8×8 旋转 45° 方块（r2），不再是三级像素台阶。
6. **禁止**：容器上出现 `clip-path` 台阶；同一个件同时有切角和圆角；给卡片补 `4px 4px 0` 硬投影。

**保留直角的只有两类**：① 线、分隔条、1px 边框本身；② 像素画布内的插画件（房间、记忆画）——它们是「画」，不是「壳」。

**自检四问**：这个件多高 → 落在哪一档；`r ≤ h/3` 吗；容器里的行有没有多余的圆角；四角在 2× 屏上是否连续无锯齿。

### 4.5 Meter / Stat · 读数与进度（R116 定形，R127 收小，R128 定规则）

一个数据、两种形态。**形态由「读数怎么用」决定，不由版面剩多少空间决定。**

**形态选择三问（依次问，第一个 yes 就停）**

| 问 | yes → | 理由 |
| --- | --- | --- |
| 用户会去**数**还剩几个（≤40 个离散单位，且「一个」有现实含义：1 天、1 次、1 个额度） | 点阵 | 点阵读的是格数，不是比例；数得清才有意义 |
| 读数要**跨行比长短**（同屏两条以上、看谁多） | 条形 | 条形共享基线，长度可比；点阵列宽随容器变，不可比 |
| 都不满足（百分比、下载、上传、消耗比例） | 条形 | 比例用连续长度表达，点阵会诱导去数、数出来又是错的 |

**几何（数值不许各页自定）**

| 项 | 值 | 推导 |
| --- | --- | --- |
| 条形高 | 8（`--space-8`） | 与 1px 线同屏时仍是「面」，不是「线」 |
| 点径 d | 8（`--space-8`） | 取 `--space` 已有档；**不许插 6 / 10 / 12**，插档等于开第二个密度 |
| 行数 | 3 | 3 行在 28 高内仍能看出「整列亮」，2 行读成斑马、4 行超过一行文字高 |
| 行距 | 2 | 行距=2 时 3 行总高 = 3d+2×2 = **28**；行距大于 3 会散成三个独立圆点 |
| 列 | `data-n` 列，`grid-auto-columns:minmax(0,1fr)` | 列数=单位数，**列宽由容器等分**，不写死像素 |
| 列距 | 容器宽/n − d（最小 6） | 列距不设固定值，否则窄屏会把点挤成椭圆 |

**硬规则**

1. **粒度只认 `data-n`**：条形 1 格 = 1 单位；点阵 1 列 = 1 单位（3 点同亮同灭）。换形态不换精度；`data-on` 永远 ≤ `data-n`。
2. **点亮从左往右、整列推进**：不做中间亮、不做两端向内；点亮顺序就是「已用掉」的顺序。
3. **只有两档面，且空点不是品牌色**（R134）：亮 = `--color-action-primary`；空 = **`ink 14%` 调和 `--color-surface-overlay`**（实测 `#DFDEDF`，对白卡 ≈1.36:1，亮度与原 16% 紫相当）。原写法「空 = 主色 16%」违反「品牌色只给选中/当前与提交级动作」——未点亮的格子不是「选中」。`surface-sunken`（`#F4F3F7`，对卡 1.05:1）在 8px 点上读成没有格子，同样不用。不给空格描边。
4. **形状**：点阵是圆件（`--radius-pill`），归 §4.4 圆件例外；条形保持直角像素格，不加圆角、不加胶囊端。
5. **读数在 head，不在 meter 上**：标题左、数值右，数值取 `action-primary`；meter 只表达量，不叠百分比。
6. **组合节奏**：head 14 / head→meter 8 / 两条 stat 之间 16 / 卡内上边距 20。同屏只允许一种 meter 形态。
7. **低态（R134 更正）**：`.stat[data-state="low"]` 数值转 **`--color-feedback-warning`**，亮格同步转 warning 55% 调和。原写法「数值加粗」是**空操作**——`--font-numeric` 只有 400，且全站 `font-synthesis:none`，`font-weight:700` 的 computed 仍是 400（实测），等于低态只剩「亮点变暗」这一个反向信号。原注「夜里 2.62:1 读不出」也不成立：warning 实测昼 `#8A6227` on `#FCFCFD` = **5.31:1**、夜 `#DBB86C` on `#211B30` = **8.77:1**。
8. **禁止**：圆头/渐变条、条纹动画、自带百分比、点阵当百分比用、第二种点阵密度、点数 ≠ 单位×3。

**断言（可测，写单时照抄）**

- `getComputedStyle(meter).height === '28px'`（点阵）/ `'8px'`（条形）
- `getComputedStyle(cell,'::before').width === '8px'`（点阵）
- `meter.querySelectorAll('.meter__cell').length === data-n × 3`
- 亮列数 `=== data-on`；同一屏 `document.querySelectorAll('.meter[data-rows]').length` 与 `.meter:not([data-rows])` 不同时 > 0

### 4.6 Row · 列表 / 菜单 / 目录（R124–R126 定）

三处都是「行」，只允许一套语法、两档密度。**语法定行为，密度定触达。**

| 档 | 行高 | 用在哪 | 为什么 |
| --- | --- | --- | --- |
| dense | 32 | 目录、设置组、菜单项（`.worktoc__item` / `.menu__item`） | 一屏要放 20–30 行，48 会翻三屏 |
| comfortable | 48（`--size-target`） | 可点列表、列表页（`.list__row`） | 手指目标 ≥44，且每行常带图标 + 值 + 箭头 |

**共用（两档完全一致，改一处三处生效）**

1. **内距**：左 `--space-icon-pad` 12（dense 目录另加 20 缩进为一级），右 12；行内 gap 8。
2. **状态面**：hover = `ink 8%`；active = `ink 14%`；selected = `action 12%` + 文字升 primary + 编号转 `action-primary`。
3. **不画左条**：选中不再用 4px 左竖条（线与行圆角冲突，R126 删）；几何信号只留 focus ring。
4. **圆角**：行 r8；容器 r16 + `overflow:hidden`（行不单独成卡）。
5. **组头**：32 高、`--type-micro`、lowercase、字距 .04、`--color-text-secondary`；章级（目录一级）允许 uppercase，用来分章。
6. **编号列**：定宽 20、tabular-nums、右对齐；数字与标签 gap 6。
7. **右值 / 箭头**：`list__value` micro secondary；可跳转才有 16px chevron，纯切换不留箭头（菜单项 hover 不再加下划线）。

**断言**：`dense` 行高 32±0.5、`comfortable` 48±0.5；三处 hover 背景取色都等于 `ink 8%`；`[aria-selected]::before` 宽度为 0；行圆角 8、容器 16。

### 4.7 响应式阶梯（R129 定，2026-12-21）

**一句话：断点不是"缩放"，是「这一档换掉哪些东西」——每一次收窄只允许撤件、换位，不允许等比缩字号。**

| 档 | 触发 | 撤掉 / 换掉 | 保留 |
| --- | --- | --- | --- |
| 桌面 | ≥1360 | — | 三栏 `200 / minmax(0,720px) / 424`，右栏 424 = 24×2 内距 + 376 舞台 |
| 抽屉 | ≤1359 | 左右栏转浮层（`.panel--lead/trail` 走 scrim + toggle） | 主栏单列阅读 |
| 中 | ≤1019 | hero 装饰件（`hero-objects` / `sparks` / `lamp`）不渲染；标题转 `--type-display-m` | 正文块、CTA、统计条 |
| 窄 | ≤719 | 统计条转 2×2、贴底 24；hero `min-height` 560 | 三颗 CTA |
| 手机 | ≤560 | hero 第三颗 `Export` 撤（已在 `⋯` 的 Export variables）；hero 高度 `min(100svh−128, 660)`；`hero-copy::before` 换成上下羽化的雾带（14%→86%）；统计条抬到贴底 80 让开浮动键 | 主次两颗 CTA 同一行（110 + 206 + 8 = 324 ≤ 343） |
| 小屏 | ≤380 | 页边距 20 → 16（`main` 12/16/88）、hero 边距 16 → 12、顶栏品牌只留 mark（52 → 24）、hero 高度 `min(100svh−116, 620)` | 两颗 CTA 允许换行成两行 |

四条硬规则：

1. **字阶不越档**：只有 `--type-size-12/14/18/20/30/40/60` 七档。窄屏标题只能落到 `--type-display-m`（30），**没有 26 这一档**，要 26 必须先加档（见 §2.1），不许在媒体查询里写裸 px。
2. **后写胜**：同选择器同特异性的覆盖必须排在基样式之后。`.hero{height:min(720px,…)}` 在 `storybook-ui.html` 里位于中段，窄屏 `height` 只能写在它后面，否则被盖回 720。
3. **只撤不加**：窄屏不新增卡片、不加边框、不加阴影；需要"让字离开花纹"时用**雾带**（`linear-gradient` 上下羽化），不用圆角底卡。
4. **不许横向滚**：任何一档 `document.documentElement.scrollWidth ≤ 视口宽`。已知例外见 OPEN-129a（320 下内容区演示块 `figure / .on-wall` 溢出 24，属章节内容，不在 hero/顶栏）。

**断言**：375 下 hero 高度 ≤ 660 且底部统计条不与浮动键相交；CTA 行宽 ≤ 343；≤380 时 `.brand__type` 为 `display:none`。

### 4.8 非颜色语义角色（R135 A 段，2026-12-21）

**一句话：数值档只住在 `tokens.css` 里，组件与页面写角色键。** 颜色早就是 L1 原始阶 / L2 语义角色两层；这一节把间距、圆角、线、行密度补平，A 段只加键与单向指向，**不改任何 px**。

| 类别 | 角色键 | 指向 | 用在哪 |
| --- | --- | --- | --- |
| 间距·密度 | `--density-compact` 8 / `--density-comfortable` 16 / `--density-airy` 24 | `--space-8/16/24` | 三档密度，与 R126 行密度同一套词（OPEN-135-1 取密度档） |
| 间距·关系 | `--gap-inline` / `--gap-stack` / `--inset-card` 20 / `--inset-panel` | compact / comfortable / space-20 / comfortable | 行内、纵向、卡内距、栏内距 |
| 圆角 | `--radius-tag` 6 / `--radius-badge` 8 / `--radius-choice` 10 / `--radius-control` 12 / `--radius-button-lg` 14 / `--radius-card` 16 / `--radius-panel` 20 | 同名数值档 | 按件高取档（r ≤ h/3 硬上限不变） |
| 线 | `--line-seam` / `--line-frame-weak` / `--line-frame` / `--line-frame-strong` / `--line-on-fill` | `--line-1…5` | 场缝 / 弱围合 / 标准围合 / 强调 / 填色面上的环（用途表见 §5.1） |
| 行密度 | `--row-dense` 32 / `--row-comfortable` 44 | `--size-row` | 目录与菜单 / 列表行 |

三条口径：

1. **单向**：角色键 → 数值档，不许反向（数值档不许写成 `var(--radius-card)` 的反推）。
2. **不改值**：A 段是零视觉差改动，`--radius-sm/md/lg/xl` 旧别名继续保留，不删不挪。
3. **收口分批**：消费方从数值档改引角色键属 B 段，按「间距 > 圆角 > 尺寸 > 线/行密度」分批做，本段不动消费方。

**断言（A 段）**：`preflight` 11/11；同视口逐像素比对 Δ=0（无消费方改写，构造上成立）；`check-single-source` 的 open 数不增。

### 4.9 非注册表字形对象豁免（R187，2026-12-21 定）

§4「禁止自绘」管的是**承担控件语义的图标**。下列四类不在此列，可直接写 path 或用图，但必须在下表登记，不得借豁免扩张。

**判定三问**——三问全「是」才可豁免，任一为「否」即回注册表：

1. **不承担控件语义**：不点、不表达动作或状态，只做装饰或画面；
2. **不可映射 24 网格 base**：不是 24×24 / 2px 块 / 单色 `currentColor` 的像素字形；
3. **技术必需**：只能用遮罩、逐帧 path 或位图 sprite 表达。

| 类别 | 典型对象 | 判定依据 | 白名单口径 |
| --- | --- | --- | --- |
| 角色 / 装饰 SVG | 房间插画、hero 章节图标、空态插画 | 装饰，无交互语义 | 按**文件**登记，不按目录通配 |
| 头像 sprite | 头像拼图、sticker 表 | 位图切片，非字形 | 按文件登记 |
| loader 帧切 path | 转场 / 加载逐帧 | 帧序列无法压成单 path | 只许在 loader 模块内，页面不得复用 |
| mask `#000` | `mask-image` 的纯黑填充 | 遮罩只取 alpha，颜色无语义 | 仅豁免 `mask` / `-webkit-mask` 属性值里的 `#000`、`black` |

**门禁口径**

- 「裸 path」断言只扫 `design-system/icons.js` 与页面 inline `<path d=`；登记文件整体跳过。
- `#000` 白名单只匹配 `mask*` 属性值；其他位置出现 `#000` 仍判 error。
- 豁免随文件增删同步维护——未登记的新文件一律按违规处理。

**边界**：承担控件语义的图标（可点、表达动作或状态）仍必须走 `icons.js` 注册表，不自绘 path、不混第二套字形。本条与 §4 硬规则不冲突，是它的适用范围澄清。

## 5. 线 · 单一规范（2026-11-29 合并 edge / line）

**一句话：线只做三件事——分章、围合可操作控件、标记状态；其余全部用间距和底色解决。**

一条线由两个正交轴决定：**颜色档（`--line-1…5` / `--line-accent`）× 厚度（`--line-w1/w2/w4`）**。故事书只有一张 **Line** 卡：上半讲用法（能不能画），下半讲取值（梯度 × 粗细）。以前并存的 `--line-row` / `--line-control` / `--line-indicator` / `--edge-outline-1…3` / `--edge-seat` 已合并进这一张表；不再允许出现第四套命名（`edge-*` 一词已从 tokens 移除，只保留在历史归档里）。

### 5.1 颜色档（唯一的线色梯度）

| 档 | token | 派生 | 对 surface-default（夜 / 昼） | 只允许用在哪 |
| --- | --- | --- | --- | --- |
| 1 分隔 | `--line-1` | border-subtle 28% | 1.32 / 1.30 | 章节顶线；>8 行的密集表每 4 行分组线；**不围合** |
| 2 弱框 | `--line-2` | border-subtle 62% | 2.05 / 1.86 | tab 轨道、次要容器、未激活凹槽 |
| 3 标准框 | `--line-3` | border-subtle 90% + action-primary 10% | 3.59 / 3.20 | 列表、输入/选择外框、需要围合的调试容器（默认档）；**卡片默认无外框**（见 §5.3）；**按钮不画** |
| 4 强调 | `--line-4` | line-3 78% + text-secondary 22% | 4.27 / 4.18 | 选中容器、嵌套容器比外框再实一档 |
| 5 座圈 | `--line-5` | violet-900 78% + ink-950 22% | 对开态紫面 3.69（夜）/ 1.90（昼）；对卡 1.12 / 13.5 | 填色面上的环（开关 on 轨、选中块）：灰线压紫面只有 1.81:1，又脏又硬 |
| accent | `--line-accent` | action-primary | — | 选中指示，只作 2px 底/侧条，不围合 |

- 全表从 `--color-border-subtle` 派生，**只在夜块定义一次**；昼块靠惰性 var 替换自动跟随，不重复写线色。
- 线色带 10% 的紫（`--line-3`），压掉灰在中性紫底上的脏感；强调档不再另起一个颜色，直接从 `--line-3` 派生。
- 厚度三档：`--line-w1`（1px：轨、凹槽、分隔）、`--line-w2`（2px：控件描边主力）、`--line-w4`（4px：唯一 commit、大件外框）。
- **`--line-5` 不承诺 3:1**：昼主题的开态面本身就是深紫 `#5036A9`，任何更暗的环最多只能做到 2.2:1（往黑的物理上限是 2.6），所以它在填色面上是"暗缘"而不是"对比线"；开态控件对外仍然靠面与卡的对比（夜 4.13、昼 5.40）达标。
- 页面里不写 hex / rgba / px；线一律引 token。

### 5.2 光不是线

`--rim-*` / `--bevel-*` / `--sheen-*` 是面上的受光与暗边，纯 alpha 白/黑，**不承担边界语义，也不许拿来当描边**。

| 角色 | token | 夜 | 昼 | 用在哪 |
| --- | --- | --- | --- | --- |
| 槽受光 | `--rim-light` | white 30% | white 35% | 轨道 / 凹槽上沿 |
| 槽暗边 | `--rim-shade` | black 40% | black 26% | 轨道 / 凹槽下沿 |
| 面受光 | `--bevel-light` | white 16% | white 18% | 控件左 / 上内侧 |
| 面暗边 | `--bevel-shade` | black 24% | black 14% | 控件右 / 下内侧 |
| 高光 | `--sheen` | white 8% | white 10% | 按钮面上沿渐变 |
| 高光软 | `--sheen-soft` | white 6% | white 8% | tab 轨道面 |
| 高光强 | `--sheen-strong` | white 10% | white 12% | **消费 0**（滑块/加号只走 `--sheen-face-action` 顶光，R208；余下 `--bevel-*` / `--rim-light` 同为零消费，待下线，见 OPEN-207） |

- 组件里禁止写 `rgb(255 255 255 / …)` / `rgb(0 0 0 / …)`；只读 `--rim-* / --bevel-* / --sheen-*`。Night/Day 的 alpha 只在 `tokens.css` 里换值。
- 线色永不使用 danger / action（`--line-accent` 是唯一例外，只作 2px 指示条）；错误、成功、警示只放文字、图标和专门的 feedback 层。

### 5.3 七条硬规则

1. **卡片无外框**：容器靠 `surface-overlay` 底色 + 24px 内边距 + 16px 间距分组；hover 只换底色，不加边。
2. **一个容器最多一条线**：有外框就不再画内部分隔；有章节顶线就不再给卡片加顶线。禁止“框中框”。
3. **默认不画行线**：普通列表、字号样张、色板、图标表、空间表一律用 8/16px 间距对齐；只有超过 8 行、需要逐行比数的紧凑数据表，才允许每 4 行一条 `--line-1`，且不画外框和竖线。
4. **相邻容器不各带边**：并排卡片靠 16px gap 分开；两张卡各画 1px 会在视觉上变成 2px 双线，一律禁止。
5. **切角形状上的线必须能闭合**：`clip-path` 的台阶会把矩形描边（`border` 或 `inset 0 0 0 Npx`）在四角切断，读成断线。一律用“本色层 + `--cut-corner-inset` 内缩面”，厚度靠 `--cut-inset` 调（1/2/4px）。
6. **同一条线的档位与厚度要成对写**：`--line-3` 配 `--line-w2` 是标准控件；配 `--line-w4` 只给唯一动作；跨档组合（`--line-1` + 4px）一律禁止。
7. **不许自己调 alpha 造线色**：组件里出现 `color-mix(border-subtle N%, transparent)` 或 `rgb(255 255 255 / …)` 当描边，就是绕过阶梯。线只能从 `--line-1…5` 里挑；确实缺一档，先改 §5.1，再改组件。

### 5.4 替代手段（按优先级）

1. 先加间距：8 / 16 / 24 / 32，同一组内不跨档。
2. 再换底色：`surface-default` / `surface-sunken` / `surface-overlay` 三档，最多差一档。
3. 最后才用线：只有“不留线就读错边界或状态”时才画，且只画一条。

### 5.5 允许的例外

- 交互控件的可点击边界（输入、选择、分段控件、浮动工具条外框）；**按钮不在此列**——按钮用面 + bevel + 硬投影表达形状。
- 开关 on 轨的环走 `--line-5`（座圈），不是灰线。
- **`.field` 的 2px 边（R134 登记）**：全站唯一 2px 常态边。输入框要在 `surface-overlay` 近白面上被认出是「可输入」，1px `line-2` 只有 1.5:1；2px 把它抬到可辨。焦点态不叠第二道框：边转 `--line-accent` 当主框、3px 环退成 30% 光晕（原「2px 边 + 3px 实环 + 2px 缝」实测读成框里套框）。
- **`.pal-preset` 选中内环（`inset 0 0 0 2px --line-accent`）**：色卡的面就是数据本身，不能染色卡或加 12% 面（会改掉用户要看的颜色），选中只能靠环。这是 `line-accent` 作「1px 教练框」的放大版，不推广到按钮。
- 焦点环：`--focus-width` 3px，仅键盘焦点。
- 像素画与场景画布自身的画框，按 `§CHROME` 图层规则，不归本节管。
- 透明样本需要读 alpha 时，用棋盘底，不加描边。
- **按钮无边的非文本对比（已知取舍）**：Secondary 面 `surface-overlay 88% + surface-default` 对卡只有 **1.09:1**，低于 WCAG 1.4.11 的 3:1。按“按钮不画外轮廓”的决定，默认模式不补线；改用 `@media (prefers-contrast: more)` 自动补 1px `--line-3` 环（本色层 + `--cut-corner-inset`，不破坏切角）。这条不是豁免，是给需要对比度的人留的开关。

### 5.6 自检

- 遮住所有线，页面分组还读得懂吗？读不懂说明间距/底色不够，不是加线。
- 任一卡片内出现 3 条以上横线，退回重做。
- 两张相邻卡片之间能看到 2px 深线，说明双边，删掉其中一条。
- 任何一个 `clip-path` 切角的元素里出现 `border:` 或 `inset 0 0 0 …`，就是断线，退回。

## 6. 界面件材质（§CHROME 同步）

判据只看图层，不看组件名：**画进房间网格 = 画面件**，画面件规则属于房间插画，不在本包；**压在房间上面 = 界面件**，允许一层半透明底 + 一层模糊。底栏、工具栏、提示、物品卡、弹窗、遮罩都按这条自动成立，不用逐个确认。

- 允许：`tabbar`、`toolbox`、`hint`/`bubble`、`item-card`、`popup`/`popup-panel`。
- 只许 alpha 不加模糊：`tabscrim`、`scrim`。
- 不适用：房间、家具、插画、图标、空气层；状态栏与 Home Indicator 属系统层。
- 硬约束：清玻璃底色不在 30–42% 不许开模糊；**雾面玻璃另有一档 78%**（背后是像素房间时才成立，见 `material-spec.md` §3.11，只给浮条）；必须 `@supports` 降级；`prefers-reduced-transparency` 关模糊、抬不透明度；禁铺 `--tex-glass` 2px 网格（R85：网格把模糊量化成网点）；只一层、只采自身背后、不嵌套。

**唯一参数来源**：`material-spec.md`，本节不复制数值。组件只引 `--alpha-chrome` / `--alpha-chrome-raised` / `--blur-chrome` / `--blur-chrome-raised` / `--sat-chrome` / `--tex-glass`，浮条另引 `--alpha-raft` / `--blur-raft` / `--sat-raft` / `--sheen-raft` / `--ring-raft`（R207）；禁止另写 `rgba()`、`blur(6px)`，禁止页面临时新建 `--alpha-*` / `--blur-*`（要加档先落 `material-spec` 再加 token）。新界面件先落 token 再写样式。

### 6.1 Tool rail（右侧竖条 · R117）

| 项 | 规格（R195b 尺寸 / R207 材质） |
| --- | --- |
| 板 | **44 × 152**（`--tool-size` + `--space-4` 宽、`grip 20` + 3×`40` + padding 2 + gap 2）、`--radius-10`、**雾面玻璃**（面 `--alpha-raft` 78% + `--sheen-raft` 顶光 + `--blur-raft` 22px + `--ring-raft` 1px 环 + `--edge-inner` 内光 + rest **E2**），见 material-spec §3.11 |
| 把手 | `20` 高、六点 grip（2 列 × 3 行、点 2px、间距 6），`cursor:grab`；**不画分隔线**（面部差异已经够），键盘 ←/→ 或 ↑/↓ 移动 16px |
| 格 | `40` 方块、`--radius-10`、字形 **16**（`--size-icon-sm`），格底透明、只在态里出面 |
| 态 | rest 透明 ／ hover `chrome-hover` 面 ／ 选中 `chrome-selected` 面 + `action-primary` 图标 ／ 按下 `chrome-island` @26% + `scale(.96)` ／ **拖动** 面 88% + 影升 E3 + 六点转 `action-primary` |
| 禁止 | 第二个把手样式、0 间距（选中面会粘成一块）、每格独立白卡、像素字形图标、圆角不按高度取档、**拖动描紫框**（R207 已废）、把 78% 拆回清玻璃档 |

**现状（R207，2026-12-22）**：材质已全部 token 化——`--alpha-raft 78` / `--blur-raft 22px` / `--sat-raft 1.02` / `--sheen-raft`（昼 34→12%，夜 14→4%）/ `--ring-raft`（`chrome-line` 72%），组件里不再有 `blur × 2.2` 的魔法乘数、不再写 `rgba()`；拖动从「2px 紫环」改成「面 88% + E3 影」。实测 `color(srgb 1 1 1 / .78)` + `blur(22px) saturate(1.02)`（夜 `color(srgb .129 .106 .188 / .78)`）。**上面 2026-11-28 的 42%/38% + `blur(6/10px)` 是 R195b 之前的清玻璃档，已废**。

### 6.2 Note / Notice（R176 P2-6）

两个名字长得很像，但不是一个件的两面，**不可混称、不可互相"补齐"**：

| 件 | 面 | 用在哪 | 规则 |
| --- | --- | --- | --- |
| `.note` | 无面、无边框、无影 | APP 微字读数（`house-app.html` 3 处：`pal-readout` / `pal-side-sub`） | 只做 12px 微字，挂在组件内部；不许加底色撑成条，不许"补面"当提示块 |
| `.notice` | 有面（`--shadow-rest` + 1px `line-2`） | 文档站提示块（23 处） | 面与影按 §2 E1；不进 APP |

判据：**有面 = `notice`，无面 = `note`**。看到 APP 里 3 处 `.note` 是无面，是口径不是缺失；看到文档站 `.notice` 有面 + 影，是 R120 回的真值，也不要拆面退成 `note`。

## 7. 动效（UI Motion）

UI 动效只做三件事：反馈、状态切换、入场。房间插画的逐帧动效不在本包；外部 APP 只使用本节 UI 动效。

### 7.1 时间与曲线

L1 只留四档时间、一条 UI 曲线，外加一条只给插画逐格用的帧曲线。UI 不再用步进，避免整页入场被切成一段段：

| L1 token | 值 | 用在哪 |
| --- | --- | --- |
| `--duration-120` | 120ms | hover、label 出现、颜色/位移微反馈 |
| `--duration-200` | 200ms | 选中态、tab thumb、组件状态切换 |
| `--duration-320` | 320ms | 章节 reveal、样张入场、hero 文本组 |
| `--duration-420` | 420ms | 仅保留给首屏留白，不挂在整页 |
| `--easing-linear` | `linear` | **所有 UI 动效**：opacity / translate / color / clip |
| `--easing-frame` | `steps(16,end)` | 仅插画逐格揭示，不用于 UI |

### 7.2 语义槽位

组件只引 L2，不直接写 L1：

| L2 token | 组合 | 映射 |
| --- | --- | --- |
| `--motion-feedback` | 120 + linear | 卡片数量标签、色族说明、role 行、hover |
| `--motion-state` | 200 + linear | `pillbar[data-variant=line]` 选中、`specSwap`、状态方块 |
| `--motion-slide` | 200 + linear | `pillbar__thumb` 的位移与宽度 |
| `--motion-enter` | 320 + linear | `.reveal`、章节内容、hero 文本 |
| `--motion-page` | 420 + linear | 保留槽位；不再挂 body，避免整页合成抖动 |
| `--motion-frame` | 320 + frame | hero 插画件逐格揭示，组件不用 |

### 7.3 规则

- 一个状态变化只动一个属性组：`translate` 最多 2px；需要强调时再加 `background`，不叠 `scale` / `rotate` / `filter`。
- 透明度渐变只用于“本来不存在”的信息：label、tooltip、reveal；常驻内容不靠 fade 切换。
- 禁 `cubic-bezier`、spring、外发光、旋转、模糊进场；这些和像素静帧不是一套语言。
- 同一屏同时只跑一组状态动效；循环动效只属于房间插画，不属于 UI。
- `@media (prefers-reduced-motion: reduce)` 下所有 `transition` / `animation` 置 `none`，直接落终态；关掉动效后版面必须仍成立。
- 组件 CSS 里禁止裸 `ms` / `s` / `ease` / `steps()`；一律引 `--motion-*`。新组件先确认槽位，再写 transition。UI 不用 `steps()`；步进只留给插画帧。

### 7.3.1 页面入场时序

首屏与工作台是一条连续时间线，不是每个区块各跑一套：

| 顺位 | 对象 | 时序 | 动作 |
| --- | --- | --- | --- |
| 0 | Hero 幕 / 物件 / 文案 / 统计 | 现有 hero 时间线 | 像素幕落 → `is-copy-in` → 文案逐行 |
| 1 | `worktoc` + `workpreview` | `heroready` 后同时起步 | 两栏先成立，避免先出正文再出导航 |
| 2 | `.chapter-head` | 两栏后 `60ms` 起 | `revealIn` 320 |
| 3 | `.lead` / `.chapter-rule` | 顺延 `60ms` | `revealIn` 320 |
| 4 | `.chapter-subhead`（含 Tweaks 入口） | 顺延 `60ms` | `revealIn` 320 |
| 5 | `.bento > .card` | 组头后 `60ms` 起，逐张 | `revealIn` 320，间隔 60 |

- `heroready` 前下方一律不挂 `is-in`；任何组头、Tweaks 按钮、卡片不得提前露出。
- 滚动入场用 `rootMargin: 0 0 -4% 0`、`threshold: .02`；卡片在进入视口前 4% 起步，不再贴边才出现。
- 同一屏只跑一条 stagger 队列；快速滚动时队列按 DOM 顺序补发，不按滚动时间另起一条。
- `.chapter-subhead` 是章节内容，不是外壳；它必须和卡片同组入场，不能常驻。
- 首帧即由 `html.js` gate 压住 `.worktoc / .workpreview / .chapter-head / .lead / .chapter-rule / .chapter-subhead / .bento > .card`；reveal 脚本未挂载前不得露内容。
- `prefers-reduced-motion` 或无 `IntersectionObserver` 时移除 `js`，直接落终态，不允许内容卡在隐藏态。

### 7.4 现状对齐

- `storybook-ui.html`：hover / label / role / reveal / hero 已切到 `--motion-feedback` / `--motion-state` / `--motion-enter` / `--motion-page` / `--motion-frame`；`body` 的 `siteIn` 已移除，hero 云漂移改 `linear`，hero 件不再叠第二套 `steps(16)` 位移。
- `components.css`：`specSwap` 已切到 `--motion-state`；`pillbar__thumb` 从 `.18s linear` 切到 `--motion-slide`。文档内 tab 统一走 line variant，旧 `.spec-chip` 不再被新页面引用。
- `components.css` Button 已从裸 `60ms` 切到 `--motion-feedback`；Preview / app drawer 打开 320、关闭 200，遮罩同步。App drawer 在 `hidden=false` 后强制读一次布局再加 `is-open`，保证 320ms 滑入；bar 120ms opacity，body 在 60ms 后跑 200ms opacity/4px translate 入场。
- `storybook-ui.html` Preview：滚动按首个 `bottom > cutoff` 的卡，TOC / 卡标题点击把目标锁到滚动结束；active 卡不画描边，避免把跟随关系误读成选中态。
- `storybook-ui.html` Preview 内容统一：顶栏 `56` / story switch `44` / body padding `20` / 内容 gap `24`；桌面右栏、1024 抽屉、720 sheet 共用。直接预览源 `margin:0 auto`，清掉源内 `margin-top`；固定画布居中，块级源与 `.preview-source--fill` 拉满。Palette Preview 固定单列 ramp、最小高 `180`；空态 `160`。
- `storybook-ui.html` Hero 开场：像素幕落完挂 `is-copy-in`，eyebrow / h1 / deck / actions / 四个统计各自 `320ms` 入场，与对象逐件显现并行；父级不再做整组 fade。
- `storybook-ui.html` 工作台入场：Hero 全部落定（`heroready`）前下方保持隐藏；之后 TOC + Preview 两栏先成立，再章节头 → 导语/rule → `.chapter-subhead`（含 Controls 的 Tweaks 入口）→ 卡片，按 DOM 顺序每 `60ms` 起一个，各走 `320ms` `revealIn`。
- `storybook-ui.html` reveal 统一用 `revealIn` keyframes，不靠 transition；首帧命中也必跑 320ms，3s 兜底防止 Hero 标记异常时内容隐身。
- `storybook-ui.html` 顶栏 Navigation：无章节号；`box` / `grid` 图标；当前章 `7%` 主色底；单条 `nav-ink` 指示条 `200ms` 平移/改宽，语言切换与字体加载后重算。
- `storybook-ui.html` Preview：`previewIn` / `contextIn` 统一 `--motion-state` 200；TOC 当前项同步 200。
- `storybook-ui.html` 工作台三栏只在 **≥1360** 启用：`200px / minmax(0,1fr) / 424px`，gap `24`，最大宽 `1600`；卡片 `padding:32`、bento `gap:24`。旧的 `224 / 1fr / 570` 与 `1440` 上限已废，不得回流。
- `tweaks.html` 无 CSS transition；房间动效不在本包；本节时长只约束 APP/UI。

## 8. 顶部导航（2026-11-28 定）

- **单行 sticky 顶栏**：高 56（≤1020 为 52），`top:0`，不占侧栏，不再是左侧固定栏。结构固定为 `brand / 章节 tab / version / language pill / Export（内含 info） / Open room`；当前章节只有 **Foundations / Components** 两章，第 3 章若补，沿用同一 tab 模型，不改高度。
- **动作层级**：`Open room` 是唯一 primary；`Export` 为 secondary；语言切换用中性选中块，不抢主色。hover / focus Export 按钮时显示导入步骤。
- **Open room 行为**：不跳新页，从右侧滑入应用抽屉，内嵌 `tweaks.html`；抽屉宽 = 376 画布 + 32×2 gutter，抽屉条 32 高，标题左 32、close 右 8，≤560 标题左 8。点关闭 / 点遮罩 / Esc 收起；顶栏与 hero 的 Open room 均触发同一抽屉。
- **不做二级导航**：章节下不再常驻 section rail，也不放 dropdown。章节 tab 直接滚到章节起点；section 层级靠页面内卡片标题承担。必要时才另做“点开再关闭”的菜单，默认不做。
- **当前章节**：tab 用 `aria-current="page"` 标当前章，底部 2px action 下划线；滚动时按各 section 的 `top` 切换，不按点击锁定。
- **颜色**：顶栏 `surface-overlay 78% + chrome-surround`，底边 `border-subtle 52%`；当前 tab 用 `action-primary`。卡片 `--card-bg: surface-default`，hover `surface-overlay`；Night `#181222`，Day `neutral-50`，不再用暖白混色。
- **定位**：`section` / `.card` 的 `scroll-margin-top` 为 68（≤1020 为 64）；`html` 不再叠 `scroll-padding-top`，避免 native anchor 与 JS 双重偏移。
- **≤560**：隐藏 `Open room` 与 `Export`，隐藏章节计数；`components` 显示为 `comp`，保证 375 宽不裁切。hero 内仍有 Open room。
- **语言切换**：用标准 `.pillbar[data-size="xs"]`（`pillbar__scroll` + `pillbar__thumb` + 两个 `pillbar__item`），整体 32 高，与 `.btn--sm` 同高；不再写 `.lang-toggle` 私有组件。

## 9. 验收

- 遵从：`node tools/check-conformance.mjs`（所有 v2 页面必须接 design-system/tokens.css + design-system/components.css、无像素字、无裸字族、无硬编码字号、图标单一来源）
- 结构：`node tools/check-ui.mjs`（UI-11 大小写与英文 h1、UI-12 字体层级与控件 mono、21 键）
- 颜色：`node tools/check-contrast.mjs`
- 视觉：`preview/ui/ui-baseline-storybook-ui-1440.png`、`preview/house/ui-baseline-house-ui-{night,day}.png`

**2026-11-30 当前基线**：`check-conformance` 0/0、`check-house` 0/0、`check-contrast` 0/0；`check-ui` 8 条（UI-04 / UI-05 / UI-09、5× UI-23），`preflight` 2 FAIL（`ui` 运行时画布 2 个、`doc` 指向 `archive/v1/storybook.html`）。这 10 条是既存内容/工具项，不是本规范的“已通过”声明。

## 10. 修订记录

| 日期 | 版本 | 改动 |
| --- | --- | --- |
| 2026-11-30 | v2.1 | 补速查表与目录；修正标签块为 1 步切角（不再写 999px）；图标清单按注册表改为 28 个、页面在用 23 个；补 `4.0.3` 编号；`--line-3` 明确卡片默认无外框；工作台三栏改回 `200 / 1fr / 424`（≥1360、max 1600）；导航当前两章与 `Open room` 口径；补当前验收基线 |
| 2026-12-21 | v2.7 | L2 补缺角色 8 组 37 键（scrim / shadow-ink / surface-thumb / surface-selected×3 / action-strong·soft·soft-hover / text-on-strong·soft），组件 11 处 + 页面 4 处裸阶归 L2；`check-ui` 新增 UI-12 裸阶断言（R182） |
| 2026-12-21 | v2.6 | 新增 §4.8 非颜色语义角色：间距密度档 / 圆角角色 / 线角色 / 行密度，单向指向数值档，A 段零视觉差（R135） |
| 2026-12-21 | v2.5 | 新增 §4.7 响应式阶梯：六档各撤什么、字阶不越档（无 26）、覆盖后写胜、只撤不加、不许横向滚；窄屏 hero 雾带替代圆角底卡；记录 OPEN-129a 320 内容区溢出（R129） |
| 2026-12-21 | v2.4 | 新增 §6.2 Note / Notice：`.note` 无面（APP 微字）/ `.notice` 有面（文档站提示），两者不可混称、不互相补齐（R176 P2-6） |
| 2026-12-20 | v2.3 | §6 撤掉「必须叠 `--tex-glass` 网格」（R85 已下线，改禁铺）；新增 §6.1 Tool rail 几何与状态（R117） |
| 2026-12-20 | v2.2 | 新增 §4.5 Meter / Stat：条形 8 / 点阵 3×20 两形态共用 `data-n` 粒度、两档面、圆件例外；R115 撤掉 `scroll-padding-top` 误加，锚点仍走 JS `navOffset` |
| 2026-11-29 | v2.0 | Button 两级、线单一规范、Tab 三级、Toggle、Badge、角部台阶、动效槽位与工作台入场 |
| 2026-11-28 | — | 标题大小写、字体 3 层 / 7 档 / 8 角色、颜色 49 阶 / 21 键、顶部导航 v2 |

## 简约主题（评审候选）

评审问题：这套简约外观是否应该成为第二种可选主题？Storybook 顶部的「原版设计系统」与「简约设计系统」使用相同的 Foundations 和 Components 目录。进入「风格对比」可并排比较底栏、切换标签和昼夜配色。

在局部容器上设置 `data-theme="minimal"`，使用 tokens.css 中的语义色。默认浅色采用暖白表面、墨色正文与灰色次要文字。根节点设置 `data-mode="night"` 后，表面转为石墨色，正文转为近白，操作与用量读数使用浅紫。组件读取 surface、text、action 和 border 角色。

身份名与分组标题使用 Doto，分别取 heading（20px）与 heading-s（18px）。列表、导航与账户读数使用 DM Mono，操作正文取 UI（14px），标签、状态与右侧读数取 micro（12px）。设备状态栏沿用系统字族。

底栏复用现有 tabbar、pillbar 与键盘交互，在 nav 上添加 `data-variant="minimal"`。半透明胶囊内，选中项使用深紫底、近白图文，悬停以底色反馈，键盘焦点显示内描边。添加按钮使用淡紫底和居中的九点黑色加号。
