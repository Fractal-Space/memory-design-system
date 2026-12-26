# R101a · 外壳去像素化迁移规划（UI 组件层，画面层不动）

> 编号：R101a ｜ 状态：**已验收（P1 tokens）· 后续见 R101b** ｜ 日期：2026-12-20 ｜ 分支：`design-tweaks`

> 编号唯一化：**R101a**（原始编号 R101 同日有 2 份；同组：R101b-p2-atoms.md）。索引见 `notes/INDEX.md`。

> 状态：**P1 tokens 已落地（2026-12-20）**；P2 组件 / P3 页面 / P4 规范门禁待开工。基线快照见 `archive/pre-depixel-2026-12-20/`。
> 日期：2026-12-20。

## 1. 背景

评审结论：UI 部分（尤其组件）不再使用像素原生风格。房间插画/角色 sprite/帧动画/音效属于画面层，保留像素风，不在本次范围。

## 2. 锁定决策（用户拍板）

| 项 | 决策 |
| --- | --- |
| 圆角 | 用最常见的标准圆角；弃用切角台阶 |
| 图标 | **保留**现有 pixelarticons 体系：不换集、不圆化重绘；`crispEdges`、24 网格、28 个登记名不变 |
| 字体 | **保留**现有字体系统：Doto 标题 + DM Mono 正文/控件/微字，中文落系统字；不换字族 |

## 3. 执行线决策（自定，待确认后落地）

### 3.1 圆角档位（新增 `--radius-*` token）

| token | 值 | 用在哪 |
| --- | --- | --- |
| `--radius-sm` | 6px | 24h 小标记：Badge / 标签 / Choice 方框 |
| `--radius-md` | 8px | 标准控件：Button / Field / 普通 Pill |
| `--radius-lg` | 12px | 卡片 / Sheet / Dialog / 弹层 |
| `--radius-xl` | 16px | 大容器（备用） |
| `--radius-pill` | 999px | Toggle 轨道与拇指、三级底栏选中块、全圆角 pill |

- 保留硬件示意例外：`--radius-island` 18.33（手机外框）、`--radius-home` 100（home 指示条）。
- 现有 `minimal` 变体借 `--size-tab`(64)/`--size-target`(48) 当半径的临时写法（`components.css:1418/1427`）收进正式半径 token。
- 按钮不做胶囊；FAB 加号先用 12px 圆角方块，P2 再定是否圆形。

### 3.2 光照与投影（去立体像素边）

- 移除 `--rim-* / --bevel-* / --sheen-*` 在组件上的消费：不再画四向受光/暗边、不再叠高光渐变。
- 新投影 token：
  - `--shadow-rest`：`0 1px 2px rgb(0 0 0 / .08)`，静态件
  - `--shadow-raised`：`0 2px 8px rgb(0 0 0 / .12)`，浮起 / primary
- 面级语言：
  - Primary：实色面 + `--shadow-raised`，无四向边
  - Secondary：`surface-overlay` 面 + 1px `--line-2` 细描边，无投影
- 去掉按钮硬投影 `drop-shadow(2px 2px 0 …)`；按下保留 `translateY(1px)` 轻微下沉反馈，位移不再走 2px 硬档。
- 焦点环口径不变：3px `--focus-color` 内嵌环，不用外 outline。

### 3.3 材质（去像素网格毛玻璃）

- 移除界面件底板的 `--tex-glass` 2×2 网格平铺；保留一层 `backdrop-filter` blur + 半透明底。
- `--alpha-chrome* / --blur-chrome* / --sat-chrome*` 数值区间沿用（静止 42%/38%、浮起 32%/30%，blur 6/10）；`@supports` 与 `prefers-reduced-transparency` 降级策略保留。
- `--tex-glass` token 在 P1 标记弃用，P2 清完消费方后删除。

### 3.4 组件内图形

- Loader：2×2 块像素环 → 常规细线圆环 spinner（`currentColor`，2px 线宽，旋转动画）；仍为组件内图形，不进图标注册表。
- Badge dot / Choice dot / checkmark：8×8 方块 → 圆点（状态点）或常规对勾；Choice 方框走 `--radius-sm`。
- Toggle 拇指：方形台阶 → `--radius-pill` 圆形；轨道 pill。

### 3.5 线与动效（基本保留）

- 线档 `--line-1…5` 保留；控件默认细描边 1px `--line-3`；`--line-w2/w4` 不再作控件描边主力。
- UI 动效继续 linear 四档；`steps(16,end)` 只留给插画帧，不变。

## 4. 现状盘点（改动落点）

### 4.1 tokens.css

| 现状 | 位置 | 处置 |
| --- | --- | --- |
| 切角台阶 `--cut-corner / -sm / -inset / -sm-inset / --cut-step / --cut-button / --cut-mark / --cut-inset` | `tokens.css:117–202` | P1 弃用映射；P2 清完消费后删除 |
| `--tex-glass` 2×2 网格 data-URI | `tokens.css:67` | 弃用，P2 后删 |
| `--rim/--bevel/--sheen*` 光 token | `tokens.css:439–445` | 组件不再消费；新 shadow token 替代 |
| 旧 v1 别名 `--type-pixel-*`、`--font-pixel` 指向 | `tokens.css:225, 381, 402–407` | 保留单向映射兜底，不回潮 |
| 字族链 Doto / DM Mono | `tokens.css:337–341, 378–381` | **不动** |

### 4.2 components.css

- 切角消费：27 处 `clip-path`；Button(`:151/159`)、工具栏按钮(`:68`)、Hint 三角尾(`:286` 自定义 polygon)、tab-add(`:323`)、Toggle 轨道/拇指(`:536/541/553`)、Field(`:621/626/640/649`)、Choice(`:696`)、menu/弹层(`:774/792/826/842/937`)、Badge(`:1384/1388`)、Pillbar(`:1208/1213/1221/1236`)。
- 光消费：35 处 `bevel/rim/sheen`；硬投影 `filter:drop-shadow(...)`。
- 像素图形：Loader svg `crispEdges`(`:449`)、方块 dot/checkmark、Choice 方块。
- 保留：`.glyph svg` 的 `crispEdges`（图标体系不动）。

### 4.3 规范文档

- `design-spec.md`：§4.0 Button 两级/bevel 硬投影、§4.0.1 图标尺寸（保留）、§4.0.2 Loader 块环与六态、§4.1 底栏、§4.1.1 Tab 三级、§4.2 Toggle、§4.3 Badge、§4.4 角部台阶、§5.2 光不是线、§6 材质。
- `material-spec.md`：「像素化毛玻璃」四条约束（第 3 条强制 2×2 网格）改写为常规毛玻璃。
- `ui-contract.md`：§4 token 示例里的 `--cut-corner` 换成半径 token；§7 图标规则不变。
- `TYPE-RULES.md`：图标/字体规则保留；角部相关表述同步。

### 4.4 门禁脚本

- 保留：像素字拦截（UI-12/13/14/22）、图标单一来源（UI-15/16）、DM Sans 回潮拦截、`--type-pixel-*` 拦截。
- 新增检查：控件不再消费 `--cut-*` / `--rim/--bevel/--sheen` / `--tex-glass`；`clip-path` 台阶不出现在控件上。
- 复跑：`check-contrast`（22 键夜昼成对）、`check-ui`、`check-conformance`、`check-house`。

### 4.5 页面残留

- `storybook-ui.html`：材质面板 `--tex-glass` 标签与样本(`:559/1618/1625`)、边标签、minimal 变体临时半径。
- `house-app.html`：`:66` 注释里的像素网格表述。
- `tweaks.html`：跟随组件层口径复核。

## 5. 迁移阶段（确认后执行）

| 阶段 | 内容 | 验收 |
| --- | --- | --- |
| P1 | tokens.css：新增 `--radius-*` / `--shadow-*`；弃用 cut/光/网格 token 的消费映射 | ✅ 已落地：contrast/conformance/house 0 error，check-ui 17 error 同基线 |
| P2 | components.css：逐组件换圆角/平面化/常规图形；清 clip-path 台阶与硬投影 | 375 无横向溢出；焦点可见；夜昼对比 |
| P3 | 三页面残留规则、文案标签、minimal 变体收口 | check-ui / check-house 0 error |
| P4 | 规范文档 + 门禁脚本同步改写 | preflight 7 项口径更新 |
| P5 | 夜/昼基线截图重拍，替换 `preview/` 旧参照 | 视觉 + 静态检查双过 |

## 6. 边界与风险

- **不动**：房间插画、角色 sprite、`portrait.js`、ART 20 键、帧动画、Web Audio 音效、`assets/memoryspace/`、`archive/v1/`。
- 风险 1：新底色/描边/投影需夜昼复跑 `check-contrast`；secondary 无外框的 1.09:1 取舍保留 `prefers-contrast: more` 开关。
- 风险 2：`ui-contract.md` 是外部 APP 契约，token 名变更必须同批改契约，避免外部引用断掉。
- 风险 3：外壳与画面层共用 `chrome-* / line-* / space-*`，迁移时别动插画色板与 ART 键。
- 风险 4：图标注册表、`icons.js` 生成物、`build-icons.mjs` 本轮不碰。

## 7. 待确认

- §3.1 圆角档位与 §3.2 投影语言是否照此落地；如有偏好（如按钮要胶囊、卡片圆角更大），开工前指出。
