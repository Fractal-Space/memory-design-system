# R200 · TabBar 规范同步：底栏玻璃槽收口（产品 / 样张 / 规范三处合一）

> 状态：**已落码（产品与样张逐值相等）** ｜ 日期：2026-12-21 ｜ 分支：`design-tweaks`
> 影响文件：`design-system/components.css`（`[data-surface="chrome"]` 段退役）、`design-system/spec/material-spec.md`（§3.9 新增「底栏玻璃槽」+ 形态表 chrome 行 + §3 玻璃处数）、`design-system/spec/design-spec.md`（389 tone 句 + 401 ③ 三级的轨）、`storybook-ui.html`（Tab 卡眉标 / 导语 / 底栏样张 caption）、`index.html`（生成物，`node tools/sync-storybook-entry.mjs`）
> 是否改码：**是**（1 段 CSS + 3 处规范文本 + 3 处文档站文案）｜ 位次：独立，不阻塞 R194 / R195 / R197
> 来源：用户提问「为什么 TabBar 这个组件没有同步更新组件库的规范啊？」

## 1. 一句话

不是忘写规范，是 R194b 的玻璃槽**从未落到真实底栏**：`.tabbar .pillbar[data-surface="chrome"]`(0,3,0) 源序在 `.tabbar .pillbar`(0,2,0) 之后，把 48%/60% 的槽整块盖成 R110 的实心 chrome 面；而 house 底栏恰好带这个属性 → 产品走旧面、storybook 样张走新槽、规范里两句话各站一边。本单把三条并成一条。

## 2. 事实（实测，2026-12-21，改造前）

| 位置 | 昼 | 夜 | 内影 | blur |
| --- | --- | --- | --- | --- |
| house 底栏 `.tabbar .pillbar` | `color(srgb 1 1 1 / .92)` | `color(srgb .098 .0745 .149 / .6)` | 1 条 `inset 0 0 0 1px` | `blur(6px) saturate(.88)` |
| storybook 样张 `#tab-states` | `color(srgb .9765 .9725 .9804 / .48)` | 同上 `.6` | `line-2` 60% + `rgba(0,0,0,.26) 7/12/−7` + `rgba(255,255,255,.35) 1px` | `blur(10px)` |

- 规范对打：`design-spec:401` 写「轨道 `surface-sunken` + `inset line-2`」，`material-spec:443` 写「chrome 面（夜昼同值）」；`material-spec` 全文 0 处 48%/60%、`rim-shade`、`rim-light`、`blur-chrome-raised` 的底栏条款。
- tone 讲反：house 底栏 `data-tone="secondary"`（滑块实测 `rgb(188,168,255)` = `action-secondary` 昼），规范 `design-spec:389` / `material-spec:443` 却写「chrome 面固定 `action-primary`」。
- 未消费标记：`data-surface="chrome"` 的 `background` 让 `@supports` 回退（`components.css:305`）连同 R194b 整段在 house 里失效。

## 3. 改动（逐处）

1. `components.css` §`.tabbar` 段：删 `[data-surface="chrome"]` 的 `background` / `box-shadow` / `backdrop-filter` 三条与两条 item 字色 `chrome-text` + `opacity .74` 覆盖，只留空语义标记位与 R200 注释（面 / 环 / 受光 / 模糊由 R194b 那段唯一实现）。**未动** `tokens.css`；`--color-chrome-surface` 转无消费点（键保留），`-line` / `-text` 仍被气泡等壳件读取。
2. `material-spec.md` §3.9：形态表 `data-surface="chrome"` 行改为「玻璃槽（48%/60% + `line-2` + `rim-shade` + `rim-light` + `blur(-chrome-raised)`）」；新增「**底栏玻璃槽**」七行表（面 / 内环 / 上沿内影 / 下沿回光 / 模糊 / 回退 / 语义标记）+ 实测行；`427` 句改「chrome 不是第四种面」；§3 材质表「玻璃只三处」→「两处（底栏自 R194b 起是槽）」。
3. `design-spec.md`：`389` tone 句改为「`data-surface="chrome"` 不改写 tone」，写明 house=secondary（`#BCA8FF` 昼 / `violet-700` 夜，字 `text-primary`）与样张两态（Primary / Secondary）；`401` ③ 三级轨改为槽的完整配方 + `@supports` 回退，选中列改为「滑块色随 `data-tone`」。
4. `storybook-ui.html`：Tab 卡眉标 `3 variants` → `3 layers · size × surface`；导语补「the bottom bar is a sunken groove, never a plate」；底栏样张 caption（`newSpecimen('tab', …)`）写全槽口径。`index.html` 由 sync 重生成（`sync` 门禁按指纹校验）。

## 4. 断言与结果（实测，headless CDP，380×812 dpr2 / 1440 dpr2）

| # | 断言 | 结果 |
| --- | --- | --- |
| 1 | house 底栏面 == 样张面（昼） | ✅ 双方 `color(srgb .976471 .972549 .980392 / .48)` |
| 2 | house 底栏面 == 样张面（夜） | ✅ 双方 `color(srgb .0980392 .0745098 .14902 / .6)` |
| 3 | 内影三条齐且逐值相等 | ✅ `line-2` 60% + `rgba(0,0,0,.26) 7/12/−7` + `rgba(255,255,255,.35) 1px`，`EQ shadow true` |
| 4 | 模糊一致 | ✅ 双方 `blur(10px) saturate(.88)` 昼 / `.9` 夜（`EQ bf true`） |
| 5 | 条目字色一致（未选 / 选中） | ✅ `rgb(84,81,89)` / `rgb(29,25,38)` 昼；`rgb(216,214,222)` / `rgb(241,235,221)` 夜 |
| 6 | 滑块色随 tone | ✅ `rgb(188,168,255)` 昼 / `rgb(80,54,169)` 夜（secondary，未变） |
| 7 | 规范无对打措辞 | ✅ `material-spec` 不再出现「chrome 面（夜昼同值）」，`design-spec:401` 含 48%/60% 与双内影 |
| 8 | 门禁 | `preflight` **11/11 PASS**（`components.css@0545fc39`、`storybook-ui.html@dd582548`、`source` 5 open / 16 note 不变） |

证据：`preview/p2/r200-tabbar-day.png`、`preview/p2/r200-tabbar-night.png`（380×812 dpr2，底栏区域裁切；昼=浅灰透槽压在房间插画上，夜=深槽 + 深紫 secondary 滑块）。

## 5. 不做 / 待拍板

- **不改**：`tokens.css` 任何键值、`pill-tab.js`、`#tab-states` 样张结构、R194b 的 48%/60% 数值、house 底栏 DOM 上的 `data-surface="chrome"` 标记。
- **未做**：文档站里 Tab 卡的内联样张仍被 `.pv-src` 预览源协议整批隐藏（现有架构，R194-C2 已登记），本次只改文案与 caption，未动预览机制。
- **OPEN-200-A**：`--color-chrome-surface` 现无消费点，是否随下一批 token 清理销账（需 Designer 拍板，键数组口径受 `check-contrast` 33 键约束）。
- **OPEN-200-B**：夜态 60% 与昼 48% 的差异值尚未进 `check-contrast` 断言（当前 `color-mix` 值静态解析会跳过），是否补一条运行时断言待定。
- 旁证：本轮跑门禁期间曾见 `UI-12 house-app.html:209` 红（并行 Memory 线 `color-mix(in oklab, … violet-400)`），下次整跑已消失，属并行线的中间态，未由本单处理。

## 6. 修订记录（R201，2026-12-21）

- 用户看图指出「材质底部好像还有一条白线」→ §3 表里的**下沿回光 `inset 0 -1px 0 --rim-light` 已由 R201 撤掉**，内环 `--line-2` 降为 `--line-1`（底栏例外，深底会把 60% 浅灰环读成白描边）。
- 因此本文 §4 **断言 3 的「内影三条」作废，现为两条**；`material-spec §3.9` / `design-spec:401` / 样张 caption 已同步，见 `notes/R201-tabbar-groove-no-bottom-light.md`。§4 其余断言（面、模糊、字色、滑块色）仍成立。
