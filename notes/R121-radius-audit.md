# R121 · 圆角 token 漏挂审计（已落码 · 并行线 7 类全挂；余门禁 UI-27）

> 编号：R121 ｜ 状态：**7 类已落码 + UI-27 已建（warn）** ｜ 日期：2026-12-20 ｜ 分支：`design-tweaks`

日期 2026-12-20 · 分支 design-tweaks · 对象 `storybook-ui.html` / `index.html`（两页同构，改一处要双写）

## 一、结论

不是「圆角 token 坏了」，是**页面层自己写的一套文档小件压根没写 `border-radius`**。组件层（`components.css`）全部走 `--radius-*`，页面层的 tag 行、折叠头、色板 chip、色阶条、卡内按钮是独立 CSS，R112 建梯子时没扫到。全页扫描（1440×900、昼、dpr1）结果：38 个面状元素 `border-radius:0`，去掉「只有 border-top 的规则线」后是 **7 类真问题**。

扫描口径：`background-color` 非透明或 `background-image` 非 none，尺寸 ≥20×14，`border-radius` 计算值为 0，排除 canvas / 插画 / 预览台。house-app 同口径只命中 1 处（`main.stage` 整幅底，合规），所以要修的就是这两张文档页。

## 二、真问题（按视觉影响排序）

| # | 位置 | 实测 | 现状 | 改为 | 依据 |
| --- | --- | --- | --- | --- | --- |
| 1 | `.role-swatch::before`（色阶色板 chip） | 每页 50 阶，chip 40 高；hover 位移 −2px + `box-shadow:2px 2px 0` | 0 圆角 + 硬影 | `--radius-6`（chip 40 高，r≤h/3）+ 影改 `--shadow-raised` | 页面最扎眼的一片方块；硬影违反 material-spec §2 规则 4 |
| 2 | `.edge-tags span` / `.light-tags span`（token 标签） | 19 个/页，20 高，`surface-sunken` 底 | 0 圆角 | `--radius-6` | 同页 `.tag-pill`（487 行）是同款视觉：20 高、sunken、micro、`--radius-6` —— 同家族一个有圆一个没有 |
| 3 | `details.fold > summary`（折叠头） | 8 个/页，656×34，sunken 底 | 0 圆角 | `--radius-8` | 方头里再叠一个 24px 方标（`.fold-mark`），形成「方砖套方砖」 |
| 4 | `.fold > summary .fold-mark` | 24×24，紫底 + 像素化 +/−（`image-rendering:pixelated`） | 0 圆角 | `--radius-6`；若坚持像素标则 `--radius-4` 折中 | UI chrome 不做像素化（R85）；像素感只留在插画件 |
| 5 | `.card-copy button`（Tokens / Code） | 77×32、62×32，白底 + 1px `line-2` | 0 圆角 | `--radius-10` | 同高 32 的 `.btn--sm` 走 `--btn-radius:var(--radius-10)`（components 215），两个 32 高小按钮一个圆一个方 |
| 6 | `.motion-tier`（动效档位条） | 4 条/页，sunken 底，padding 10/12 | 0 圆角 | `--radius-8` | 行内面；同组 `.edge-box` 已 r16，档位条不该是裸矩形 |
| 7 | `.swatch i`（色板样本）/ `.ramp-family i`（色阶条） | 88×48 / 448×40×5 | 0 圆角 | `--radius-10` / `--radius-6`（父级加 `overflow:hidden`） | 卡内样本面；两边直角在卡片里最突兀 |

## 三、不要动的方块（避免误修）

| 元素 | 为什么保持方 |
| --- | --- |
| `.topnav` 1440×57 | 全出血顶栏，R118 已定「压在页面上」，不是浮岛。要圆角是另一个方案（浮岛顶栏），单独提。 |
| `.tabs-variant` / `.menu-variant` | 只有 `border-top`，是分组规则线，不是面。 |
| `.say--hard` | 只有 `border-top` 规则线（951 行）。 |
| `.worktoc__foot` | 只有 `border-top`（1169 行）。 |
| `section.chapter` / `main.stage` / `body` | 整幅底。 |
| canvas / `.hero-object` / 房间画布 | 画面件，走 material-spec §1，不用 `border-radius`。 |

## 四、根因

1. 圆角只在组件层落地（`.btn` / `.card` / `.field` / `.chip`…），页面层的「文档小件」是 R114–R118 期间为排版临时加的，没回填 token。
2. `check-ui.mjs` 只验组件契约，不验页面层的面。所以门禁全绿，页面还是方。

## 五、建议门禁 UI-27

**页面层面状元素必须有圆角**：命中条件 = `background-color` 非透明 或 `background-image` 非 none；尺寸 ≥20×14；`border-radius` 计算值 0；不在白名单（`.topnav` / `section.chapter` / `main.stage` / `canvas` / `.hero-object` / `.say--hard` / `.tabs-variant` / `.menu-variant` / `.worktoc__foot`）。
起步先报 warn + 明细，把上面 7 类清完再升 error。

## 六、施工顺序

1 → 2（数量最多、视觉最明显）→ 5（卡内按钮，每卡都在）→ 3/4（折叠）→ 6 → 7 → 门禁。

## 七、顺带发现（非圆角）

- `.role-swatch:hover::before` 的 `box-shadow:2px 2px 0`（424 行）是硬影，R120 已把 `.hint` 的同类写法清掉，这里漏了。
- `.color-tweaks__swatch` 的 `--cut-inset` 切换面（217 行）用的是「内缩面」老写法，R112 后应走 `border-radius` + 1px 边，建议一并对齐。

## 八、执行回执（2026-12-20 · 本线施工）

**改动清单**（全部在页面层 `<style>`，`storybook-ui.html` → `node tools/sync-storybook-entry.mjs` 重生成 `index.html`）

| # | 选择器 | 改动 | 值 |
| --- | --- | --- | --- |
| 1 | `.role-swatch::before` | 加圆角 | `--radius-6`（40 高 → r≤13，取 6 与 `.tag-pill` 同档） |
| 1b | `.role-swatch:hover/:focus-visible::before` | 硬影 → 光 | `2px 2px 0 border-subtle` → `--shadow-raised` |
| 2 | `.edge-tags span` / `.light-tags span` | 加圆角 | `--radius-6`（19 个/页） |
| 3 | `.fold > summary` | 加圆角 | `--radius-8`（34 高 → 上限 11） |
| 4 | `.fold > summary .fold-mark` | 加圆角 + 去像素化 | `--radius-6`，同时删 `image-rendering:pixelated`（24 网格图标 1:1 渲染本锐，chrome 不做像素化 = R85） |
| 5 | `.card-copy button` | 加圆角 | `--radius-10`（32 高，对齐 `.btn--sm`） |
| 6 | `.motion-tier` | 加圆角 | `--radius-8`（只出现在预览台 `.preview-source-hi` 内） |
| 7 | `.swatch i` | 加圆角 | `--radius-10`（88×48） |
| 7b | `.ramp-family i` | 加圆角 | `--radius-6`（428×40）；**未**给父级加 `overflow:hidden`——hover `translate:0 -2px` 会被裁掉 2px，圆角加在 `i` 自身就够 |
| 7c | `.ramp-family:hover/:focus-visible i` | 硬影 → 光 | `--shadow-raised` |
| 7d | `.palette-ramp-step i`（工单未列，同家族漏项） | 加圆角 + 换影 | `--radius-6`；hover 硬影 → `--shadow-raised` |
| **8** | **`.mark`（Choice 框 24×24）** | **加圆角** | **`--radius-8`，改在 `components.css`**——tokens 注释里 `--radius-8` 明写「Badge(24) / Choice 框(24)」，代码一直没写。这是唯一落在组件层的一处 |

**验证**
- 新门禁 `node tools/check-surface-radius.mjs`：改前 **64 命中** → 改后 **0 命中**（同一口径、同一页面、1440×900 昼）。
- 旧口径门禁全绿未回退：check-ui 0/0（4 条记录）、contrast 0/0（26 键）、house 0/0、conformance 0/0、doc 0/0。
- 视觉抽查：色阶 chip 圆角 + 焦点环跟着圆；折叠头 r8 里套 r6 的「+」不再方砖套方砖；Tokens 键 r10 与 `.btn--sm` 齐；标签行读成 pill；Choice 框圆角后勾仍在正中。

**UI-27 已建**：`tools/check-surface-radius.mjs`（headless + `--dump-dom` 探针，实现本单 §五 命中条件）。
- 白名单分两层：`SELF`（`body` / `main` / `.stage` / `.chapter` / `.topnav`，只豁免自身）与 `AREA`（`canvas` / `img` / `svg` / `video` / `.hero-object` / `.room*` / `.preview*`，连子孙一起豁免）。
- 补了一条口径：**背景色与页面底同色的遮挡条不算面**（`.worktoc__group-head` sticky 组头 188×28 抹 `surface-default` 盖滚动内容，没有可见边缘）。不加这条会误报 2 处。
- 起步只 warn：命中非 0 也 `exit 0`；`--json` 出明细；`--file=` 可对任意副本跑（用来做改前/改后对比）。
- **未接进 `preflight.mjs`**：现在已是 0 命中，但 `preflight` 改动归共享门禁，等下一轮统一接并升 error。

**踩坑记录**
- 探针第一版把 `SKIP` 统一用 `el.closest(s)`，`'body'` 把**所有元素**都豁免掉了 → 改前也报 0 命中，差点误判成"没问题"。白名单必须区分「只豁免自身」与「豁免子树」。
- `.motion-tier` 在页面上 `getBoundingClientRect()` 恒为 0×0：源块 `display:none`（`.preview-source-hi`），只在预览台渲染；不能靠截图验，只能看 CSS 单值。

**留给下一轮**
- §七 的 `.color-tweaks__swatch` 内缩面（217 行）本轮未动，属"老写法对齐"不是圆角漏挂。
- `preflight` 接 UI-27（升 error）。

## 八、执行回执（2026-12-20 14:50）

**§二 七类 CSS 落码**：交接时读到的磁盘状态已全部有圆角（并行线先落），逐条实测计算值（1440×900、headless、`getComputedStyle`）：

| # | 位置 | 目标 | 实测 | 尺寸 |
| --- | --- | --- | --- | --- |
| 1 | `.role-swatch::before` | `--radius-6` | **6px** | 50 阶 / 页 |
| 2 | `.edge-tags span` | `--radius-6` | **6px** | 98×20 |
| 2 | `.light-tags span` | `--radius-6` | **6px** | 98×20 |
| 3 | `.fold > summary` | `--radius-8` | **8px** | 636×34 |
| 4 | `.fold > summary .fold-mark` | `--radius-6` | **6px** | 24×24（并已去 `image-rendering:pixelated`） |
| 5 | `.card-copy button` | `--radius-10` | **10px** | 75×32 |
| 6 | `.motion-tier` | `--radius-8` | **8px** | 折叠内，首屏未渲染 |
| 7 | `.swatch i` | `--radius-10` | **10px** | 88×48 |
| 7 | `.ramp-family i` | `--radius-6` | **6px** | 428×40 |

**§七 顺带两条**：`.role-swatch:hover::before` 的硬影 `2px 2px 0` 已改 `var(--shadow-raised)`（424 行）；`.color-tweaks__swatch` 的 `--cut-inset` 未动（它是开关内环的刻线，不是面状圆角问题，保留）。

**§五 门禁 UI-27 已建成**（本轮新增）：
- `tools/check-surface-radius.mjs`：从「只报 warn、exit 0」改为 **error 级**；默认扫 `index.html` + `storybook-ui.html` 两页，失败 exit 1。
- 白名单补 `.worktoc__group-head`：它是 `position:sticky` 的贴顶遮罩（白底 188×28），圆角会让下层目录项从弧角缝里透出，必须切齐——这不是漏挂，是刻意。
- 已并入 `tools/preflight.mjs` 的 `CHECKS`，preflight 由 **6 项变 7 项**，当前 `radius 0 error`。

**门禁**：`preflight` **7/7 PASS**（conformance / ui / contrast / doc / house / fonts / radius）。

**遗留**：无。§三「不要动的方块」仍按白名单排除；`section.chapter`、`main.stage`、`body` 等整幅底不动。
