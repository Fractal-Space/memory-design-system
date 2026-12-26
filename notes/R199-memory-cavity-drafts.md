# R199 · 柜腔凹陷感 A/B/C 三版设计稿（回执）

> 订单：`notes/R199-memory-cavity-depth.md` §4。口径：**只准 `background` 多层渐变 + `box-shadow: inset`，只作用 `.memory__cabinet` 与 `.memory__shelf`；不新增任何 DOM 层；位置全由 grid/flex + gap 算出；`house-app.html` 一行不改。**

## §1 一句话

三版都可运行：柜内顶暗底亮、承板有 4px 板体（亮线 + 板身）、板下投影落进下一格；B/C 昼态腔体上下面差 38.9 / 43.9 L*（基线 6.3），A 是单层 inset 对照下限（4.1，不过线）。

## §2 产物

- `preview/memory-cavity-a.html`（179,308 B）· `-b.html`（181,268 B）· `-c.html`（181,984 B）——由 `house-app.html` 复制 + 资源路径升一层（`../design-system/`、`../portrait.js`）+ 只替换 `.memory__cabinet` / `.memory__shelf` 两段 CSS，另删注视影用的 `.memory__cabinet::before` 与 `.memory__shelf::after`（顶影/亮线并入渐变）。
- 截图（380 宽、`clip scale 2` × dpr 2 = 4 px/css，含柜体 + 10px 外沿）：`preview/p2/r199-cav-{a,b,c}-{day,night}.png` 六张；基线 `r199-cav-base-day.png`、`r199-cav-base-night.png`。

## §3 三版做法（全部 token 引用，无裸 hex、无坐标声明）

| | 柜体 | 承板 |
|---|---|---|
| A | `background: color-mix(sunken, action-primary 6%)` + `inset 0 --space-4 --space-12 ink-900 12%` + `--shadow-float` | 1 层：底部 4px 板体（`--line-1` 亮线 + overlay 混 ink-900 4%→12%） |
| B | 4 层渐变：顶 `ink-900 18%→0@22%`、底 `overlay 10%→0@16%`、**左右对称** `ink-900 7%→0@9% / 0@91%→7%`、背板 `sunken 混 primary 8%`；+ `inset 0 2px 8px ink-900 10%` + `--shadow-float` | 3 层：板体（5%/14%）+ 板顶接触影 `ink-900 9%→0@8px` + 格顶投影 `ink-900 15%→0@8px` |
| C | B + `radial-gradient(120% 70% at 50% -10%, ink-900 14%→透明 42%)`（共 5 层）+ 三条 inset（顶 12/24/−8 ·26%、左右 12/16/−12 ·22%、底 8/12/−8 ·9%） | 4 层：板体（6%/16%）+ 接触影 10% + 格顶投影 16% + 底部 `overlay 6%` 受光 |

夜态各一套：B 顶 `ink-950 26%→0@24%`、底 `primary 6%`、左右 10%、格顶投影 32%；C 另加 `radial ink-950 20%` 与顶 `30%`。

承板位置：`grid-template-columns:repeat(var(--n),minmax(0,1fr))` + `gap: var(--space-8)` + `padding: 0 var(--space-4) var(--space-4)`（板体画在盒底 4px，故留同值下内边距让物件坐在板顶面），`border-bottom: 0`。

## §4 断言实测（380×812 dpr2，`?tab=memory`）

| 项 | A | B | C | 基线 |
|---|---|---|---|---|
| D1 柜体渐变层数 / 承板渐变层数 | 0 / 1 | 4 / 3 | 5 / 4 | 0 / 0（承板 1px border） |
| D2 腔体顶 8px vs 底 8px（昼 L*） | 221.6 / 225.7 = **4.1** ✗ | 175.4 / 214.3 = **38.9** ✓ | 146.3 / 190.2 = **43.9** ✓ | 6.3 |
| D2 夜 | 0.3 ✗ | **10.8** ✓ | **11.4** ✓ | 0.2 |
| D3 口沿 2px vs 腔体中段（昼） | −4.6 ✗ | **20.9** ✓ | **16.1** ✓ | 4.2 |
| D4 格顶 8px vs 其下 24px（昼） | 0.0 ✗ | **4.4** ✓ | **4.2** ✓ | 0.0 |
| D6 条带（4px/css 逐行差） | — | 首 5px 内 ≤5 L*，其后 ≤1.0，无平台段 | 同 | — |
| D8 四件 canvas CSS 尺寸 | 68×26 / 48×60 / 148×164 / 72×128 | 同 | 同 | 同 |
| D10 `childElementCount` | 2 | 2 | 2 | 2 |
| 柜高 / 横溢 | 367 / `scrollW 380` | 同 | 同 | 361 / 380 |

- 柜高 361→367：每层 `+4 padding −1 border` ×2 层，物件仍无横溢；`shelfBorder 0px`；`::before/::after` content 已消除（grep 0）。
- 柜体 inset 影条数（`box-shadow` 展开）：A 4 / B 4 / C 6（含 `--shadow-float` 自身多层）。
- **A 版不过 D2/D3 是设计意图**：单层 `inset` 只能压出 4.1 级，作为「最低成本方案」的对照下限。
- **夜态 D4 读数 0.2–0.3**：暗上加暗（`ink-950 32%` 叠在近黑面），感知存在但 L* 差不可测；不作为放行依据。

## §5 未做 / 待拍板

- 未做 B2（删 `.memory__row` 压到 4 层）：三版均保留 row（`childElementCount 2`），DOM 深度未变 → OPEN-199-E 仍未决。
- 未采用 note §4.3 的 `::before` 板下投影写法（本轮口径禁伪元素），改为「格顶投影画在承板渐变里 + 板顶接触影」。
- OPEN-199-1：板厚 4px（`--space-4`）与 note 里「厚度 ≤3px」口径冲突，4px 是本轮选定值，待 Designer 拍板是否收成 `--line-w2` 视觉（3px 需新档，按禁新增 token 不落）。
- OPEN-199-2：`--space-8` 作为「8px 影长」与间距同源语义，读起来是否算「几何型 space」待 Playbook 口径。
- OPEN-199-3（既有，非本单引入）：夜态铭牌序号 `01 · 34×34` 为暗字压暗底（基线同样如此，`labelColor rgb(241,235,221)` 只作用于名称），对比不足。
- 未动：`house-app.html`（mtime 停在 2026-12-21 23:57，本轮零改动）、`tokens.css`、`components.css`。

## §6 复现

`python3 /tmp/r199/build.py` 重生成三页；`node /tmp/r199/shoot.mjs`（出六图，端口 9338）、`node /tmp/r199/geo.mjs`（几何/层数）、`node /tmp/r199/base-night.mjs`（基线夜态）。
