# R206 · 底栏两件去「假描边」：滑块 + 加号不画边

**触发**：用户「你优先把材质线条的问题解决一下，就是最上面和最下面的线」→ 我先误判成容器玻璃槽（R205 方向，已全部回滚）→ 用户纠正：「不是，你完全搞错了，我指的是**按钮的最上面和按钮的最下面**，不是背景，不是容器。」
**对象**：底栏选中滑块 `.pillbar__thumb`（含 `::before`）、底栏加号 `.tab-add`（含 `::before`）。
**结论**：问题不是「光太强」，是 **占位边框 + 1px 硬内光在深紫面上叠成一圈假描边**。改法 = `border:0` + 内光换柔光。

## 1. 诊断

### 1.1 改前实测（house 375×812 @3×，竖切设备像素列 x=200，CSS x≈66.7 落在 home 滑块内）

| 位置 | 改前 | 说明 |
| --- | --- | --- |
| 滑块顶行 | `rgb(240,235,255)`（3 设备 px ≈ 1 CSS px） | 一条独立的亮线，与面色差 **52 级** |
| 滑块底行 | `rgb(221,211,255)` | 第二条亮线，差 **33 级** |
| 滑块面色 | `rgb(188,168,255)` | — |
| 加号顶行 | `rgb(251,248,239)` 系暖白 | 48×48 上更明显，四边都有 |

### 1.2 逐属性归因（受控注入，一次只改一条）

| 变量 | 结果 |
| --- | --- |
| `--edge-inner: none` | 滑块顶线消失 → 顶线 = `--edge-inner`（`inset 0 1px 0` 白 55%，实测 computed 值）+ `--sheen-face-action` 叠加 |
| `.pillbar__thumb::before{border:0}` | **底线消失** → 底线来自 §3.8 的 `1px solid transparent` 边框占位 |
| `border-color: var(--color-action-primary)` | 变成一圈**深色**描边（更糟），否掉 |
| 加号：`border:1px solid transparent` + `--edge-inner` 共存（c1） | 四边一圈亮描边，顶边最亮 —— 复现用户看到的现象 |
| 加号：`border:0` + `--edge-inner`（c2） | 只剩顶边一条**硬**亮行 `rgb(191,182,224)`，仍读成线 |
| 加号：`border:1px solid transparent` + 无内光（c3） | 干净 → 环是「边框带 × 内光」的合成，不是单方 |

证据：`/tmp/aw3_stack.png`（c0 改后 / c1 原始 / c2 只去边框 / c3 只去内光）。

### 1.3 为什么 `.btn` 家族没暴露同一个毛病

同一套结构在白卡上读不出环：白卡底本身亮，环与底同色。**占位边框的收益（防圆角抗锯齿吃掉 1px 顶光）只在浅底成立；深色填件上它的代价是一圈假描边。** 这条已写进 §3.8「例外」段。

## 2. 施工

| 文件 | 位置 | 改动 |
| --- | --- | --- |
| `design-system/components.css` | `.pillbar__thumb::before` | `border:1px solid transparent` + `box-shadow:var(--edge-inner)` → `border:0` + `box-shadow: inset 0 1px 1px rgb(255 255 255 / .26)` |
| 同上 | `.tabbar .tab-add::before` | 同上口径，柔光取 2px：`inset 0 2px 2px -1px rgb(255 255 255 / .26)` |
| `design-system/spec/material-spec.md` | 版本注 | 新增 v8 行（含实测三组 RGB） |
| 同上 | §3.8 | 硬规则后加「例外 · 底栏两件不画边（R206）」，写明判据与适用边界（浅底 vs 深填件） |
| 同上 | §3.9 表「默认/md」滑块格 + 规则 3 | 占位边框 + `--edge-inner` → `border:0` + 柔光 |
| 同上 | §6 表「`::before` 占位层同理」 | 补例外指向 §3.8 |
| 同上 | §3 形态表「凸起面」行、§3.9「滑块与按钮的对应关系」（R168b） | 补「深色填件例外」，把「受光三件必须完全一致」改成「受光源头同源，边上那道 1px 不共享」 |
| `design-system/spec/design-spec.md`（`DESIGN-UI.md` 为软链） | 4.1 底栏表「加号」行、Tab 立体条、4.1.1 表 ③三级滑块列、§5.2 高光强行 | 前三条改 R206 口径（不画边 + 柔光、撤 2px/4px 硬投影）；高光强 `--sheen-strong` 标「消费 0」并挂 OPEN-207 |
| `DESIGN-RULES.md` §6 | 材质条 | 新增「内光不是万能的（R206）」：占位边框只对浅底成立，深填件不画边 |
| `docs/playbook/design-language.md` §3.1 | 三通道后 | 新增 3.1a「内光要分底色深浅（跨项目适用）」，带实测值 |

本体未动：`.pillbar__thumb` 的 `box-shadow: var(--shadow-rest)`、`background-image: var(--sheen-face-action)`、`border-radius: var(--thumb-radius)`；`.tab-add` 的 `box-shadow: var(--shadow-raised)`、hover/pressed 面、1px 位移。

## 3. 断言（实测）

| 断言 | 改后昼 | 改后夜 |
| --- | --- | --- |
| 滑块顶行是**渐变**不是线 | `rgb(229,222,255)` → `rgb(227,220,255)` → … → `rgb(216,205,255)`（11 行单调衰减，无色阶断点） | `rgb(130,112,194)` → `rgb(89,65,174)` |
| 滑块底行无亮边 | `rgb(188,168,255)` 纯面色 × 8 行直到槽面 | `rgb(80,54,169)` 纯面色 |
| 加号顶行是渐变 | `rgb(142,126,199)` → `rgb(124,104,190)` | `rgb(186,168,255)` → `rgb(175,155,255)` |
| 加号底行无亮边 | `rgb(80,54,169)`（面色） | `rgb(155,130,255)`（面色） |
| 外影没动 | `--shadow-rest` / `--shadow-raised` 仍在 | 同 |

## 4. 门禁

`node tools/preflight.mjs` → **11/11 PASS**（`conformance` / `ui` / `contrast` / `doc` / `house` / `fonts` / `radius` / `source` / `elevation` / `sync` / `workbench`）。0 新增 token。

## 5. 不做

- 不改面值（`action-primary` / `action-secondary`）、不改 `--sheen-face-action`、不改 `--edge-inner`（`.btn` 家族还在用）。
- 不动容器玻璃槽（R204 已收浅，R205 的误改已回滚）。
- 不给滑块加回任何「1px 有线」的通道。

## 6. OPEN

- **OPEN-206-A**：`.btn` 家族（primary/danger）用的是同一结构，白卡上不显；若将来上深色底（如 dark hero 上的 primary 按钮）会复现同一圈假描边，是否要给「深底场景」单独一条分支？
- **OPEN-206-B**：`--edge-inner` 现在只剩 `.btn` / `.toggle` / `.badge` 消费，是否要把它从「通用内光」降级为「浅底专用」并改名？
- **OPEN-206-C**：加号柔光取 2px（`inset 0 2px 2px -1px`）而滑块取 1px，是尺寸差异（48 vs 40）还是应该统一？当前按「件越大、柔光可略宽」处理，未进门禁。

## 6b. OPEN-207（本轮顺带体检发现）

`design-system/spec/design-spec.md` §5.2 受光表里 **`--sheen-strong` / `--bevel-light` / `--bevel-shade` / `--rim-light` 在 `components.css` 消费均为 0**（`grep -c "var(--k)"` = 0/0/0/0）。`DESIGN-RULES.md` 已把它们列进「弃用件」，但 `tokens.css` 定义未删、`design-spec` §5.2 仍当活键在用。要么下线（删定义 + 改表），要么补消费点；本轮只标注，不动 token。

## 7. 回执

- 改动来源文件：`design-system/components.css`（2 处 `::before`）、`design-system/spec/material-spec.md`（5 处）。
- 门禁前后：前 11/11 PASS（`components.css@257b4990`）→ 后 11/11 PASS。
- 证据：`/tmp/bars.png`（昼/夜底栏同屏）、`/tmp/thumb_day.png`、`/tmp/thumb_night.png`（滑块 1.4×）、`/tmp/aw3_stack.png`（归因四态）。
- 未决：OPEN-206-A/B/C。
