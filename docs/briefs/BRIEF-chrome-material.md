> **必读（2026-11-28）**：`DESIGN.md §CHROME`（唯一定义处）、`DESIGN-UI.md §5`；材质参数只引 §CHROME token，不另立一套。

# BRIEF · 界面件材质分界（同步 PRD + 组件清单）

> 给 PRD / 组件清单维护者。目的：把「画面件 / 界面件」的分界写成可执行条款，以后不再逐个组件讨论“这个能不能模糊”。

## 0. 一句话

判据不看组件名，只看图层：**画进房间网格的算画面件**（§PIXEL 四条禁止照旧）；**压在房间上面的算界面件**（允许一层半透明底 + 一层模糊）。这条是通用分界，不是给工具栏单独开口子。

## 1. 可直接粘进 PRD 的条文

> **界面件材质**
> 判定按图层，不按组件名。画面件指画进房间网格的内容：房间、家具、插画、图标、空气层；界面件指压在房间上面的内容：底栏、工具栏、提示、物品卡、弹窗、遮罩。
> 画面件禁止半透明底、模糊、渐变、柔和投影。
> 界面件允许**一层**半透明底和**一层** `backdrop-filter`，只采自身背后，不嵌套、不叠加。
> 界面件底板不透明度必须落在 30%–42% 才允许开模糊；不在区间不得开模糊。
> 必须提供降级：`@supports` 不支持时退回不透明底；`prefers-reduced-transparency` 时关模糊、抬不透明度。
> 唯一参数来源是 `DESIGN.md §CHROME` 的 `--alpha-chrome`、`--alpha-chrome-raised`、`--blur-chrome`、`--blur-chrome-raised`、`--sat-chrome`、`--tex-glass`。组件内禁止另写 `rgba()`、`blur(6px)`，禁止新建 `--alpha-*` / `--blur-*`。
> 新界面件先落 token，再写组件；PRD 只描述行为与分层，不复制具体数值。

## 2. 组件清单同步表

| 组件 | 层 | 材质 | 需在 PRD 里写的验收 |
| --- | --- | --- | --- |
| 底栏 `tabbar` | 界面件 | §CHROME 一层 | 背后房间轮廓仍可辨认；1 倍不糊字 |
| 工具栏 `toolbox` | 界面件 | §CHROME 一层；浮起切 raised | 拖动时只换 alpha / blur 两值，无过渡曲线 |
| 提示 `hint` / `bubble` | 界面件 | §CHROME 一层 | 文字实底，文字不参与模糊 |
| 物品卡 `item-card` | 界面件 | §CHROME 一层 | 卡内不嵌第二层模糊 |
| 弹窗 `popup` / `popup-panel` | 界面件 | §CHROME 一层 | 背后已有界面件时不再参与模糊链 |
| 遮罩 `tabscrim` / `scrim` | 界面件 | 只 alpha，不加模糊 | 遮罩不叠网格、不开 blur |
| 房间 / 家具 / 插画 / 图标 / 空气层 | 画面件 | 禁 | 四条禁止逐条过 |
| 状态栏 / Home Indicator | 系统层 | 不套用 | 保持苹果系统呈现 |

## 3. 数值（只引用，不复制）

- `--alpha-chrome`：夜 107（42%）/ 昼 97（38%）
- `--alpha-chrome-raised`：夜 82（32%）/ 昼 76（30%）
- `--blur-chrome` 6px；`--blur-chrome-raised` 10px
- `--sat-chrome` 夜 .9 / 昼 .88
- `--tex-glass`：2×2 px，一格 alpha 10%

白纸黑字两条硬约束：底色不在 30–42% 不许开模糊；开模糊必须带降级。

## 4. 现状（2026-11-28 已落地）

- 6 个 token 已写进 `tokens.css`，夜昼成对（`--alpha-chrome` 107/97、`--alpha-chrome-raised` 82/76、`--sat-chrome` .9/.88）。
- `.toolbox` 已切 §CHROME：静止 `42%/6px`（昼 `38%/6px`），拖动 `32%/10px`（昼 `30%/10px`）；`@supports` 与 `prefers-reduced-transparency` 降级已带。
- 其他界面件（底栏、提示、卡片、弹窗、遮罩）仍走旧值，按 `DESIGN.md §COMPONENT` 清单逐个迁移；迁移时只引 token。

## 5. 异议

对条文有异议，不改本文，统一回 `DESIGN.md §CHROME` 同一处，由规范所有者合并。
