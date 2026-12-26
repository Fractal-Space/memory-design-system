# 单一来源规范（SS · Single Source）

> **本文件管什么**：一件东西（数值 / 样式 / 行为 / 形态开关）在整个项目里**只允许有一个定义处**；页面只写"用哪个、放哪里"，不写"长什么样、怎么长出来"。
>
> **为什么有它**：2026-12-20 的 meter 事故。`components.css` 已经规定「点阵每单位 3 点」，但 `house-app.html` 自己的脚本仍按旧规则铺 20 点 → 20 列只画出 7 列。组件层是对的、页面没跟，**7 项门禁全绿也发现不了**，因为这个缺口本来没有检查。
>
> **现状**：`node tools/check-single-source.mjs` → **8 open / 16 note**（B1 完成后，见 §6）。open 不阻断，按 §7 批次收口。

## 0. 四层与归属

**复用优先**：已有 token / 组件 / 共享脚本先查先引，引用唯一来源，不复制值、不造平行实现；确无对应才按 §1 判定树新建。

| 层 | 唯一来源 | 页面可以做什么 | 页面不能做什么 |
| --- | --- | --- | --- |
| **L1 数值** | `design-system/tokens.css` | 用 `var(--*)`，或写 `--` 局部变量（作用域 ≤ 一个组件实例） | 写裸 hex、裸 px 圆角、裸 ms 时长、裸阴影 |
| **L2 样式** | `design-system/components.css` | 改**布局**（grid/flex、span、gap、order）、加页面小件（`.card-eyebrow` 这类不与组件同名的） | 重写组件的 face 属性：`background* / border* / box-shadow / color / font-* / height / padding / border-radius / backdrop-filter` |
| **L3 行为** | `design-system/<component>.js`（`icons.js`、`pill-tab.js`、`meter.js` 已是） | 调 API、绑业务事件 | 在页面 `<script>` 里 `createElement` + 组件类名（= 造第二份实现） |
| **L4 用法** | 页面 HTML 的 `data-*` 属性 | 声明"用哪种形态、什么状态" | 让形态没有默认值来源（见 §4） |

## 1. 判定树：新代码该放哪一层

按顺序问，第一个"是"就停：

1. **是数值吗？**（颜色、间距、圆角、时长、字号、阴影）→ L1，进 `tokens.css`。
2. **≥2 个页面会用到，且外观成套？**（一个组件有若干部件、若干状态）→ L2 `components.css`。
3. **≥2 个页面会用到，且需要造 DOM / 绑监听 / 算状态？** → L3，建 `design-system/<component>.js`，页面各引一行。
4. **只有本页一处、且不构成组件？** → 留在页面，但必须：① 类名不与组件同名；② 不写 L1 的裸值；③ 注释标 `/* page-only: 为什么只此一处 */`。
5. **是生成物？**（`index.html` 由 `storybook-ui.html` 出）→ 改源 + 跑 `node tools/sync-storybook-entry.mjs`，**不许直接改生成物**。

## 2. 页面层白名单（穷举，超出即违规）

| 允许 | 例 | 理由 |
| --- | --- | --- |
| 布局容器 | `.bento`、`.palette-shell`、`.grid` | 只决定"放哪儿"，不影响组件长相 |
| 页面小件 | `.card-eyebrow`、`.spec-caption`、`.worktoc__*` | 只在本页出现、不构成组件 |
| 演示状态 | `#button-states .btn:hover`、`#tab-states .phone .tabbar` | 文档站必须展示状态；**只在 `storybook-ui.html` 内成立** |
| 内容与文案 | 全部 | 不属于设计系统 |

**产品页（`house-app.html` / `tweaks.html`）没有"演示状态"豁免**：在真实界面里改组件状态样式，就是在给用户看第二套组件。

## 3. 受管组件（IDENT）

页面不得自行实例化这些类的 DOM，也不得重写其 face 属性：

`btn` `card` `list` `meter` `pillbar` `badge` `field` `sheet` `stat` `nav` `tabbar` `tabs` `segmented` `fold` `alert-dialog` `swatch` `chip` `slider` `plate` `tools` `picker` `dialog` `menu`

判据是**类名 + 部件后缀**：`meter__cell`、`pillbar__item`、`sheet__body` 这类带 `__` / `--` 的一定算；短名（`row` `sample` `mark` `choice` `phone`）与页面元素重名，按名字判不了，只看选择器级检查（SS-1a）。

## 4. 形态开关三条规矩

组件有多种形态时（条形/点阵、line/boxed、day/night）：

1. **默认形态写在组件层**，页面只写"非默认"的那一种。例：`.meter` 默认条形，`data-rows="3"` 才切点阵。
2. **一个开关只有一个实现**。铺格子、切 class、同步 aria 都在 `design-system/*.js`，页面不重复写。
3. **合法值写进 `spec/ui-contract.md`**，否则下一个人不知道 `data-rows` 只能是 `2/3`。

> 反例（本次）：`data-rows` 在 house 与 storybook 各有一套生成脚本，house 那套连 `rows` 参数都没有。

## 5. 门禁映射

| 层 | 守它的检查 | 档位 |
| --- | --- | --- |
| L1 数值 | `check-conformance`（tokens 加载 / 硬编码字号）、`check-contrast` | error |
| L2 样式 | `check-ui`（组件契约）、`check-surface-radius`（UI-27 页面层圆角） | error |
| L3 行为 | **`check-single-source`（SS-1）** ← 本规范新增 | open（不阻断） |
| L4 用法 | `check-doc`（文档口径）、本规范 §4 人工核对 | error / 人工 |

`preflight` 现为 **9 项**（conformance / ui / contrast / doc / house / fonts / radius / single-source / elevation）；elevation（UI-28）为 warn 级，永远 exit 0。

## 6. 基线（2026-12-20 实测）

组件层 181 类 / 524 条规则。

| 类 | 数 | 明细 |
| --- | --- | --- |
| **open · build** | 6 | `house:menu__group`；`storybook` 里 `pillbar`×5（`pill-tab.js` 已存在却仍自造）——**B1（meter）已于 15:40 收口** |
| **open · overlap** | 2 | `house #palette-popup .sheet__body / .sheet__panel` 改 `height` |
| note · demo | 16 | 文档站演示容器与状态（`#button-states`、`#tab-states`、`.worktoc__item`、`btn`/`field`/`slider`/`plate` 样本）——合法，不需改 |

**B1 收口证据（2026-12-20 15:40）**：新增 `design-system/meter.js`（`Meter.render(root)`，`n×rows` 铺格、`on×rows` 亮列）；`house-app.html` 删 2704 段本地实现改引脚本（1025 行），`storybook-ui.html` 删 5330 段改引（5332 行），`index.html` 由 `sync-storybook-entry.mjs` 重出。实测：house 两组 `rows=3` 各 60 格 / 亮 18、39；storybook 条形三组 20 格 / 亮 6、13、2，点阵两组 60 格 / 亮 18、39。

## 7. 收口批次（按"一次改一类"排，不做单点补丁）

| 批次 | 内容 | 影响面 | 验收断言 |
| --- | --- | --- | --- |
| **B1 行为归位** ✅ 已完成 15:40 | 建 `design-system/meter.js`（铺格子 + 默认黄条 / `data-rows` 点阵），house 与 storybook 各引一行、删掉各自实现 | 2 页各 1 处 | `meter__cell` 命中 **0**；两页渲染一致（60/18、60/39） |
| **B2 行为归位** | `pillbar` 统一走 `design-system/pill-tab.js`（已有），storybook 5 处自造删除 | 文档站 5 处 | `pillbar*` 命中归 0；tab 切换行为不变（键盘 ←→ / Home / End 仍可用） |
| **B3 内容重叠** | `house #palette-popup` 的两处 `height` 判一次：要么进 `.sheet` 的 `--sheet-max-h` token，要么进页面白名单并注释 | 产品页 1 处 | SS-1a 命中归 0 或白名单已注释 |
| **B4 门禁升档** | `check-single-source` 从 `open` 升 `error`，并入 preflight 阻断 | — | `preflight` 9/9 PASS 且 SS 命中 0 |

**共同验收**：每批做完 `node tools/preflight.mjs` 9/9 PASS；`check-surface-radius` 仍 0；两页 376×812 与 1440×900 截图无意外变化（B1/B2 只换实现，不换外观）。

## 8. 一句话记法

> **数值进 token，样式进组件，行为进共享脚本，页面只写"用哪个"。**

页面里出现第二份"长什么样 / 怎么长出来"，就是本规范要拦的东西；门禁暂时只报 open，是因为存量还没清完，不是因为允许。
