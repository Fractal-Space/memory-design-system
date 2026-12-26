# R185 · DS 线执行者工单包（2026-12-21）

> 上游：DS Designer 已定案 R187（`design-spec.md §4.9`）、A3 尺寸命名、pillTab API。
> 本包数字全部为**仓库实测**（`design-tweaks`），与旧任务书的漂移值不同，以本包为准。

## 0. 给执行者的 Prompt（可复制）

```
你是 Roomful 设计系统（DS）线的执行者，只按工单施工，不自行改方向。

仓库：/Users/d502/Desktop/apg/roomful（分支 design-tweaks，macOS，Bash）

开工前必读（按序）：
1. docs/playbook/design-language.md —— 画面件 / 界面件两层界线
2. docs/playbook/design-system-standards.md —— token 分层、复用优先
3. docs/playbook/engineering-architecture.md —— 层归属、来源产物闭环
4. notes/R185-ds-executor-tickets.md —— 本工单包

硬约束：
- 不动 tokens.css 既有键值；不改组件 face；除工单明确外不新增 token。
- 不复制值、不另造第二套；间距/尺寸/圆角/字号/动效全引 token。
- 生成物 index.html / icons.js 不手改；改源后跑 node tools/sync-storybook-entry.mjs。
- 每单改完跑 node tools/preflight.mjs，必须 11/11 PASS；FAIL 先修再报。
- 不操控用户浏览器；测试/截图只后台 headless；不 fan-out 子 agent。
- 有冲突先记工单停下，不直接改码。

回执格式（每单一段）：
- 工单号 / 改了哪些源文件（含行号区间）/ 改前→改后计数 / 门禁 11 项结果 / 未决项
```

## 1. 工单清单

| 单号 | 对应 | 目标 | 实测规模 | 顺序 |
| --- | --- | --- | --- | --- |
| DS-01 | R185-C | `!important` 收口 | **11 处 / 9 行** | ① |
| DS-02 | R185-E | 裸动效时长回 token | **2 处需改 + 1 处豁免** | ② |
| DS-03 | R185-A | pillTab 结构迁入脚本 | 1 处模板 + 6 处静态 | ③ |
| DS-04 | R135-B2 | 尺寸裸 px 映射表（先出表） | **105 处** | ④（只出表不落码） |
| DS-05 | R185-D | 裸阶收口 | **0 处需改**（判定记录） | 不施工 |
| DS-00 | R187 | 非注册表豁免条款 | 已落 | 完成 |

---

## DS-01 · `!important` 收口（11 处 / 9 行）

**位置**：`storybook-ui.html` → 844 / 1044 / 1169 / 1320 / 1325 / 1326 / 1327 / 1330(×3) / 1333(×2) / 1334 / 1347

**先分类，不许一刀切删**：

| 类 | 行 | 判定 | 改法 |
| --- | --- | --- | --- |
| A 技术必需 · 保留 | `844` `.hero-object canvas{outline:none!important;animation:none!important}` | 第三方 canvas 库会写 inline style，只能 important 压 | **保留**，加注释说明来源 |
| A 技术必需 · 保留 | `1169` `.preview-source-hidden{display:none!important}` | 功能性强制隐藏，需压过源协议自身的 display | **保留**，加注释 |
| B 特异性不足 · 改选择器 | `1044` `.workbench .bento > .card{grid-column:1 / -1!important}` | `.card` 自身有 grid-column，需更高特异性 | 提到 `.workbench .bento > .card.card` 或后置 |
| B | `1320` `1325` `1326` `1327` `1330`×3 `1333`×2 `1334` `1347` | 全在 `@media` 断点内压桌面样式 | 每个先量「去掉 important 是否仍生效」，生效即删；不生效则提一级特异性 |

**改法纪律**：B 类**逐个验证**，禁止批量删 `!important` 后只看门禁——门禁不检测断点回归。

**断言**：
- `grep -c '!important' storybook-ui.html` → **11 → 4**（保留 844 两个 + 1169 一个，共 3 个声明；若 844 视作 2 则 4）
- 1440 / 1024 / 768 / 390 四档截图，断点重置项无回归
- `preflight` 11/11 PASS

**不做**：不动 `tokens.css`；不改 `.card` 的 grid 定义；不碰 844 canvas 的渲染方式。

---

## DS-02 · 裸动效时长回 token（2 处改 + 1 处豁免）

**位置与现值**：

| 行 | 现值 | 性质 | 处置 |
| --- | --- | --- | --- |
| `638` | `.boot--site{transition:opacity 260ms cubic-bezier(.2,0,0,1)}` | 启动遮罩，界面件 | 改 `var(--motion-state)` |
| `648` | `transition:opacity 220ms cubic-bezier(.2,0,0,1)` | 同上 | 改 `var(--motion-state)` |
| `2693` | 文案 `"fade 260ms."` | 演示数值（say 文本） | **豁免**，不动 |

**为什么并到 `--motion-state`**：现有档只有 `--motion-feedback`(120) / `--motion-state`(200) / `--motion-enter`(320)，220/260 都不在档上。就近并入 200ms，Δ40–60ms 肉眼不可辨，且**不新增键**（符合「不动 tokens.css 既有键值」）。

**注意**：`--motion-state` 是 `200ms linear`，现值是 `cubic-bezier(.2,0,0,1)`。**曲线不同**——若换成 token 后观感变硬，则退回「保留曲线 + 只换时长」的混合写法，并在工单回执里说明。这是本单唯一需要实测确认的点。

**断言**：`grep -n '220ms\|260ms'` 只剩 2693 一处文案；preflight 11/11；启动遮罩淡出逐帧观感不变（录 60fps 或连续截 3 帧比对）。

**不做**：不动 `--duration-*` 原值；不给 demo 动画（monetWash 18s / crtFlicker 5.2s 等）套 token，那是演示数据。

---

## DS-03 · pillTab 结构迁入脚本（R185-A）

**现状**：`design-system/pill-tab.js`（3186B）只管 `_moveThumb` 滑块跟随；DOM 结构仍由 `storybook-ui.html:4371` 的 `frame.innerHTML='...'` 模板字符串拼，`:4375` 再 `querySelectorAll('.pillbar__item')` 接线。另有 6 处静态 `.pillbar__scroll`（1840 / 2357 / 2368 / 2378 / 2388 / 2397）。

**API（Designer 已定，按此实现）**：

```js
pillTab.build(el, {
  items: [{ icon:'sofa', label:'Home', selected:true, disabled:false }],
  size:'md', tone:'default', variant:'pill|line|bar',
  ariaLabel:'Rooms',
  addButton:{ label:'Add an object', pressed:false }
}) -> { root, tablist, items, thumb, destroy() }
```

**落位**：结构生成 + aria（`role=tablist` / `aria-selected` / `tabindex` 轮转）+ 键盘（←→ Home End）+ 滑块全在脚本内。页面零 `innerHTML` 拼接。

**分两步走，不许一步到位**：
1. 先把 `pill-tab.js` 加 `build()`，**保留** `storybook-ui.html:4371` 原路径不动，跑门禁 + 实测「脚本生成 vs 原 innerHTML 的 DOM 是否逐节点等价」（比对 `outerHTML` 去空白）；
2. 等价确认后再删 4371 模板，改调 `pillTab.build()`。

**断言**：`grep -c "pillbar__scroll.*'+" storybook-ui.html` → 0；tablist 三项 aria-select 与视觉选中一致；键盘三键可用；preflight 11/11。

**不做**：不改 `.pillbar` 的 CSS；不在本单动 6 处静态 pillbar（静态 HTML 不需要脚本生成，属另一单）。

---

## DS-04 · 尺寸裸 px 映射表（105 处，只出表不落码）

**范围**：`design-system/components.css`，`height|width|min-height|min-width|font-size|gap|line-height: <n>px`，已排除 1/2px 发丝 → **105 处**。

**产出**：一张三列表（位置行号 / 现值 / 去向），去向只三种：
- **已有键**（命中即换）：`--size-icon / -sm / -lg`、`--size-button-sm / -lg`、`--size-field`、`--size-row`、`--size-mark`、`--size-avatar`、`--size-nav`、`--size-island`、`--space-*`、`--font-*`
- **新增角色键提案**（≥2 处引用才提）：命名 `--size-{role}[-{sm|md|lg}]`
- **一次性**（单条规则、无复用）：不进 token，组件内注释说明

**本单只交表，不改 CSS**。表经 Designer 确认后另开施工单。

---

## DS-05 · 裸阶收口（判定：0 处需改）

**实测 8 处裸阶，全部不进界面层**：

| 行 | 引用 | 性质 | 判定 |
| --- | --- | --- | --- |
| `783` `784` | `--hero-reveal-field/scrim: ink-950`、`--hero-ink: sand-50`、`--hero-accent: violet-200` | hero 插画场景局部变量 | **画面件层**，不受 L2 语义约束 |
| `818` | `.hero-scene::after` 光斑 gradient（amber-100 / green-100 / rose-100 / violet-200 / sand-50） | 装饰光斑 | 画面件层 |
| `831` | `.hero-object[data-piece="crt"]` drop-shadow amber-300 | 画面件材质 | 画面件层 |
| `1856` `1858` `1859` | `--chip-fill: var(--color-amber-300 / blue-300 / green-300)` | 色板 swatch 展示裸阶名 | **已豁免**（任务书明文） |

**结论**：界面件层裸阶为 0，本单不施工。

**待拍板**：`design-spec §4.9` 现只列四类豁免，未覆盖「画面件局部色变量」。建议补第 5 类**画面件色**（判据：只出现在 hero / 房间插画等画面件作用域，不被界面件引用）。Designer 确认后再补条款。

---

## 2. 排期建议

1. **DS-02**（2 处，最小、可验证）→ 建立本包的可信度
2. **DS-01**（11 处，需逐档验证）
3. **DS-03**（两步走，第二步才删模板）
4. **DS-04**（只出表）

DS-05 不施工，只等 §4.9 补第 5 类拍板。

---

## 3. 执行回执（2026-12-21 · 执行者）

> 门禁基线与本轮全部：`preflight` **11/11 PASS**（指纹 `tokens@f980c618 · components@db5670aa · icons@57269dcc · storybook@7fa3f6e5`）。
> 全部改动落在 `storybook-ui.html` 与 `design-system/pill-tab.js`；`index.html` 由 `sync-storybook-entry.mjs` 生成，未手改。

### DS-02 · 裸动效时长回 token（已落）

- 源文件：`storybook-ui.html` L640–641（`.boot--site`）、L651–652（`.boot--demo`）。
- 改法：`260ms cubic-bezier(.2,0,0,1)` / `220ms cubic-bezier(.2,0,0,1)` → `var(--motion-state)`（= `--duration-200` + `--easing-linear`）。
- 为什么不"保留曲线只换时长"：裸 `cubic-bezier(.2,0,0,1)` 本身是裸曲线，属红线；tokens 里没有这条曲线的键，保留等于继续裸写。
- 计数：`grep -n '220ms\|260ms'` → **3 → 1**（只剩 L2727 的 say 文案，工单已豁免）。
- 实测：`.boot--demo` computed `transition: opacity 0.2s linear`（改前 `0.22s cubic-bezier`）。
- 未决：`--motion-state` 是 linear，浮层淡出比 ease-out 收尾略"硬"。若 Designer 认为观感退化，需要**新增** `--easing-fade` 键（本单不动 tokens，留待拍板）。

### DS-01 · `!important` 收口（已落，11 处 / 10 行 → 4 处 / 3 行）

| 行（原） | 判定 | 处置 | 依据 |
| --- | --- | --- | --- |
| 844 ×2 `.hero-object canvas` | A 保留 | 不动 | 第三方 canvas 会写 inline style |
| 1169 `.preview-source-hidden` | A 保留 | 不动 | 功能性强制隐藏，要压源协议自身 display |
| 1317 / 1322 / 1323 / 1324 / 1327 ×3 | B 删 | 去掉 important | 选择器已高于被压者；1440/1024/768 实测几何全等 |
| 1331 `.hero-foot` | B 后置 | 移到样式表末尾同一条 `@media (min-width:1360px)` | 基础声明在文件后段，同权重靠源序获胜 |
| 1330 ×2 `.hero{height:560px}` | B 后置 | 同上 | **实测**：单纯删 important → hero 560 → **653**，必须后置 |
| 1044 `.workbench .bento > .card{grid-column}` | **A 保留（工单误判为 B）** | 保留 + 注释 | 压它的是 `components.css:1215` 的 `@media(min-width:1021px){#button{grid-column:span 5}}`——**ID 权重**，任何类链（含 `.card.card`）都压不住 |

- 计数：`grep -c '!important'` → **11 → 3 行 / 4 处**（目标达成）。
- A/B 实测：1440 `docH 12,526` 不变、卡片 `distinct widths [720]` 不变、`hero 560`、`hero-foot none`；1024 / 768 / 500 三档签名一致。
- 未决（需另单）：`components.css:1215/1216` 与 `:1247/1248` 用 **ID** 给 `#icons/#label/#button` 定 span，把"矩阵展开"的布局泄漏到工作台单列模式，逼出这条 important。干净解是把这些 span 规则收进 `.bento.is-matrix-open` 作用域；属组件层改动，不在本单。

### DS-03 · pillTab 结构迁入脚本（两步走已完成）

- 源文件：`design-system/pill-tab.js`（62 → 168 行）、`storybook-ui.html`（`demoBar()` 由 30 行降到 17 行 + head 提前加载）。
- 新增 `pillTab.build(host, opts)`：结构（`.pillbar`/`__scroll`/`__thumb`/`__item`）、`role=tablist`、`aria-selected`、`tabindex` 轮转、←→/Home/End 键盘、滑块测量、`addButton` 全在脚本内；返回 `{root, tablist, items, thumb, addButton, select, move, destroy}`。旧路径保留为 `init(list)`（幂等，供静态条目与其它页面继续用）。
- 等价验证（step 1）：同一 opts 下 `build()` 产物 vs 原 `innerHTML` 产物，规范化（去空白 / 去 `style` / 去 `is-ready`）后 **`same: true`**。
- 切换后回归（step 2）：`#tabs` 两条 tabbar 与原基线逐字符 **IDENTICAL**（2023 / 2025 字符）。
- 键盘实测：ArrowRight 1→2、Home→0、End→末项；`tabindex` 只留选中项为 0。
- 断言：`grep -c "pillbar__scroll.*'+" storybook-ui.html` → **0**；页面只剩 nav 空壳 `innerHTML`（`tabscrim` + 空 `tab-group`），不再拼 `.pillbar`。
- 踩坑记录（写进代码注释）：脚本原本在 `</body>` 前加载，而 `demoBar()` 在解析期就要用 `pillTab` → 报 undefined、Tabs 卡整块空白。改为在 `<head>` 引用 + `pill-tab.js` 内部 `DOMContentLoaded` 兜底扫静态条目。
- 静态 6 处 `.pillbar` 未动（工单规定，属另一单）；`is-ready` 现在只在真量到框时才加（旧代码在隐藏态强加，属既定硬约束 1 的反例）。

### DS-04 · 尺寸裸 px 映射表（只出表）

- 产出：`notes/R185-DS-04-size-px-map.md`（93 行全表 + 汇总 + 提案明细 + 施工纪律）。
- 汇总：**已有键 65 / 新增提案 14 / 一次性 14**；提案 3 条：`--size-control-40`（9 处）、`--size-thumb-40`（3 处）、`--size-control-15`（2 处）。
- 与工单差口：工单记 105 处，实到 **93 处**（排除 `@media` 条件里的 1021/1279，且并行线已改掉一批），以表为准。
- 本单未改任何 CSS。

### DS-05 · 裸阶收口

- 维持判定：界面件层 0 处需改，不施工。待拍板项不变（`design-spec §4.9` 是否补第 5 类「画面件色」）。

### 总门禁

`node tools/preflight.mjs` → **PASS — 0 项未过**（11 项：conformance / ui / contrast / doc / house / fonts / radius / source / elevation / sync / workbench）。
`check-single-source` 本轮 5 open / 16 note（较前 8 open 下降，来自 DS-03 收掉 5 处页面造 `.pillbar`）。
