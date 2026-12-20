# 交互 v3：入口 / 目录 / 章内 / 舞台

原型：`preview/interaction-v3.html`（`?flat=1` 用于整页截图，非交互状态）。
对象：`storybook-ui.html`（文档站）、`house-ui.html`（App 外壳）。
替代：`NAV-MODEL.md`（v1 时代，5 章 26 节，行号已随归档失效）。

## 一、现在哪里不对（数值）

| # | 问题 | 实测 |
| --- | --- | --- |
| 1 | 目录只 3 章 16 节，但章与节的层级靠颜色区分，行高没差 | 章行 32（10/10 + 上下 8）、节行 24，差 8px；缩进 16 |
| 2 | 手风琴有 `aria-expanded`，没有键盘模型 | ↑↓/Home/End/Esc 全无；`role="button"` 挂在 `<a>` 上，语义重复 |
| 3 | 点节链接不落焦点，屏幕阅读器不跟读 | `scrollTo` 后焦点仍在导航 `<a>`，目标 section 无 `tabindex="-1"` |
| 4 | 深链接不还原 | `#atoms` 打开时停在首屏，无 `hashchange` 处理 |
| 5 | 焦点环只覆盖 button 与 nav a | `--focus-width:3px` / `--focus-color:action-primary` / `--space-focus-offset:4px` 已存在（`tokens.css:100,189,190`），但 section、卡片、radiogroup 没有这条规则 |
| 6 | hero 只剩文字，R35 art 未迁 | 首屏非底色 v2 1.9% vs R35 稿 55.4%（1440×900，差 >6 的像素占比） |
| 7 | 章内是长条单栏，章节间的节奏全靠间距 | Foundations 5 节纵向堆叠 ≈ 2600px 高，滚动 3 屏才到 Atoms |
| 8 | `house-ui.html` 无 stage 选择语义 | 只有 `?mode=` 读取，无 radiogroup、无 `aria-checked`、无 ←→ |

## 二、模型

四层，每层只回答一个问题。

| 层 | 问题 | 载体 | 规则 |
| --- | --- | --- | --- |
| L1 入口 | 我在哪、能去哪 | hero | 满屏不动；`Three chapters ↓` 是唯一门；点它滚到 01 并把焦点交给当前章 toggle |
| L2 目录 | 站里有几章、开哪章 | 左 240 栏 | 手风琴，同时只开一章；章行 32，节行 24；数字↔`–` 表示开合；spy 跟随但不抢焦点 |
| L3 章内 | 这一章有什么 | bento 12 栏 | 每节一张卡；标题 20px，正文 16/24；章头编号在上、标题 40、节数右对齐 |
| L4 舞台 | 现在看的是哪一版 | 底部 48 条 | 3 选 1 的 radiogroup，夜/昼/自动；`←→` 切换；URL `?mode=` 还原 |

状态机（L2）：`折叠 → 展开（点击/跟随）→ 折叠（点击/Esc）`。手动折叠记 `manual`，本章区间内不再自动展开，滚出本章清标记。

## 三、Bento 规范

| 项 | 值 | 理由 |
| --- | --- | --- |
| 栅格 | 12 栏，`gap:16px` | 16 = 8 网格 2 格，与卡片内 24 同族 |
| 卡宽 | `span 4 / 5 / 6 / 7 / 12` | 只有这五种，禁 3 与 8（会出 1/4 与 2/3 的碎列） |
| 卡最小高 | 148 | = 24 内距 ×2 + 标题 20 + 正文 48 + 余量 |
| 卡内距 | 24 | 与章节间 56、章头下 24 成节奏 |
| 卡标题 | 20px FPF | 20 是字级第 2 档，低于章标题 40，高于正文 16 |
| 数据行 | 28 高，三列 `104 / 1fr / auto` | 数值右对齐，读色卡对比度时成列 |
| 卡内动作 | 无按钮 | 整卡不可点，卡里只放证据；避免「卡片即链接」的歧义 |

分栏实例：01 Foundations = `7 + 5` / `4 + 4 + 4`；02 Atoms = `4 + 4 + 4` / `6 + 6` / `6 + 6`；03 Components = `6 + 6` / `12`。

## 四、键盘与 aria

| 位置 | 键 | 行为 |
| --- | --- | --- |
| 章 toggle | `↑ ↓ Home End` | 在 3 个 toggle 间移动（roving，不做 roving tabindex，3 个都可达） |
| 章 toggle | `Enter / Space` | 开合；展开时滚动到该章首节 |
| 章 toggle | `Esc` | 折叠并留在 toggle 上 |
| 节链接 | `Enter` | 跳转 + 目标 section 取焦，`history.replaceState` 写 hash |
| 舞台 radiogroup | `← → ↑ ↓` | 换值并把焦点带到新 radio |
| 舞台 radiogroup | `Tab` | 整组只停一次（`tabindex 0 / -1`） |
| 全局 | `Tab` 首击 | 先落到 `SKIP TO CONTENT` |

aria：章 `role=button` 改为真 `<button>` + `aria-expanded` + `aria-controls`；节链接 `aria-current="true"`（不是 `page`，页只有一张）；舞台 `role=radiogroup` + 每个 `role=radio` + `aria-checked`；焦点环统一 `3px action-primary, offset 2`。

## 五、URL 与状态

- `#c-02` / `#s-button`：深链接，`replaceState` 不写历史（返回键仍回上一页，不堆栈）。
- `?mode=night|day|auto`：舞台；默认 `night`。
- 语言仍 `?lang=zh|en`，与上面两个参数互不覆盖。
- 载入顺序：先还原 stage，再还原 hash 滚动，最后跑 spy（避免 spy 把用户拽回首节）。

## 六、落地清单

`storybook-ui.html`（我这条线，可直接改）
0. **先复原 hero**：v2 首屏只剩文字（非底色 1.9%，R35 稿 55.4%），`.hero-pieces` 与 `.hero-light` 都没迁过来；按施工单任务 F 从 `archive/v1/storybook.html` 原样搬回，不改设计。
1. `.nav-chapter` 的 `<a role=button>` → `<button type=button aria-controls>`，`<ul>` 加 `id`。
2. 补 keyboard handler：↑↓/Home/End/Esc（现只处理 Enter/Space）。
3. 节链接点击后给目标 section `tabindex="-1"` 并 `focus({preventScroll:true})`。
4. 加 `hashchange` + 首次载入还原。
5. 焦点环复用现有 token（`--focus-width` 3px / `--focus-color` / offset 4），补到 section 与卡片上，不新增 token。
6. 正文 5 个 h3 段落改 bento 卡（12 栏，按上面分栏实例），节 id 迁到 card。

`house-ui.html`（另一条线，需点头）
7. 舞台 3 选 1 从 URL 读取升级为 radiogroup + `aria-checked` + ←→，`?mode=` 双向同步。

## 七、验收

1. Tab 第一下能看到 `SKIP TO CONTENT`，第二下是章 toggle。
2. 只用一个键（↑↓ + Enter + Esc）能遍历 3 章 16 节。
3. 手动折叠当前章后滚动，20 秒内不被自动展开。
4. `#s-popup` 直接打开，卡片顶距视口 24px 且取到焦点。
5. 1440 / 900 两档无横向滚动，卡不出现 1/4 宽碎列。
6. `?mode=day` 与 `?mode=night` 切换后刷新保持。
7. 焦点环在夜昼两套底色上均 ≥3:1（action 5.54 / 4.57）。
8. bento 卡数 = 16（5 + 7 + 3 + 1 章卡不计入）。

自检四项：层级（章头 40 > 卡标题 20 > 正文 16）、padding（卡 24 / 章间 56 / 栏 22）、移动端（≤1019 单列 + 横滚节 chip）、多语言（zh 卡标题行高 1.2）。

## 八、与 v1 的关系

`NAV-MODEL.md` 的结论里仍有效的三条：手风琴是算术决定的（不是偏好）；章 32 / 节 24 的层级差；跨首屏不做重排、不做透明度渐变。失效的四条：31 项、5 章数字、`spyNav()` 行号、`body.hero-mode` 的 240px 左边界跳变（v2 已是常驻左栏）。
