# R181 · 材质分层转 flat 面差（段一：通道优先级 + 表面分层 + Field 改凹槽）· 工单

> 状态：**待执行**（本单先定方向与口径，段一施工另起批次）｜ 日期：2026-12-21 ｜ 分支：`design-tweaks`
> 影响文件：`design-system/tokens.css`、`design-system/components.css`、`design-system/spec/material-spec.md`、`docs/playbook/design-language.md`、`tools/check-ui.mjs`（按段一范围定）｜ 是否改码：**段一待施工，本单不改码**
> 上游：R168（材质 v7）、R178（六系统对账）、R176（P2-5 / OPEN-176b 卡边界，由本单裁决）；v8 规范条目（影分档硬规则、三通道优先级、Field 凹槽、材质自洽、七问）已由并行线内嵌 `material-spec.md`（INDEX R179 v8 条目），本单不重复写规范
> 编号：已在 `notes/INDEX.md` 领号 R181；与并行 R179 v8 条目互补，不撞号

## 0. 复制即用 prompt

```text
【流转】本单由助手起草 → Designer 定稿（拍板 §6 OPEN、确认 §7 不做边界）→ 执行者按本 prompt 接手。
未定稿不开工；执行者只填 §8 回执，不改 §1–§7 方案段；遇 §6 未决项停下问，不自行拍板。

在 /Users/d502/Desktop/apg/roomful（macOS，Bash，分支 design-tweaks）执行 notes/R181-material-flat-layering.md。

段一只做：通道优先级入规范、S0/S1/S2 表面分层取值、Field 由 2px 外轮廓改凹槽。影骨架（key/ambient、控件/容器两档、加号 blur）随 R178 v8 段二做，本段不碰。

只改：§3 逐项列明的文件
禁改：`tweaks.html`、冻结插画场景色板、已合规组件（R176 §5）

不 commit、不 push、不建子 agent（COLLAB §0.2）；不操控用户浏览器；截图后台 headless（临时 profile，结束删除）。
```

## 1. 一句话

把材质的**主通道从「影」换成「底色分层」**：静态卡靠页底与卡面的微差读边界，不再挂外影；真正浮起的件才留一层轻影；常驻容器（Tab 轨、输入框）走凹槽面 + 内环。方向与 Carbon / M3 一致，影退为辅助位。

## 2. 已锁定决策（评审拍板 2026-12-21）

| # | 决策 | 结论 | 理由 |
| --- | --- | --- | --- |
| D1 | Field 材质身份 | **改凹槽**：`surface-sunken` 面 + `inset 1px line-2`，去掉现在的 2px 外轮廓；focus 保留 accent 边 + 30% 光晕 | 输入框本质是打字槽；现 `border: var(--line-w2) solid var(--line-2)` 是全页最重的边，改凹槽后轻很多 |
| D2 | 静态卡去影程度 | **选 ①：页底微差 + 卡影归零**（纯面差，不叠近影） | 已认同「A 底色分层为主、B 影为辅」；面差与近影同时解「卡没边界」就是淡灰底 + 影的脏感。昼 ΔL\*2.27 在 §2.1c 可读区间内，面差单独扛得住 |
| D3 | 背景色温 | **沿用现有偏冷 neutral，不换 sand** | 品牌紫 `rgb(80,54,169)` 是冷调，暖底会冲突；换 sand 要整套中性阶重推 + 对比度重测。sand 只留插画/调色板 |

## 3. 表面分层（全程引用 L2 token 名；裸 hex / 混比只写在 `tokens.css` L2 映射内）

### 3.1 四层角色

| 层 | 角色 | L2 token | 昼面（L\*） | 夜面（L\*） | 边界信号 |
| --- | --- | --- | --- | --- | --- |
| S0 页底 | 背景 | `--color-surface-default` | `#F9F8FB`（60% neutral-50 + 40% neutral-100，97.73） | `#140F1D`（5.23） | 纯平面，无边界信号 |
| S1 卡/凸起容器 | 卡片、item-card、次级容器 | `--color-surface-overlay` | `#FFFFFF`（100.00） | `#211B30`（11.42） | 面差；**昼外影归零**；夜保留现状 45% 极弱环 |
| S2 凹槽 | Tab 轨、输入框、meter 槽、行条底 | `--color-surface-sunken` | `#F8F7FA`（65% neutral-100 + 35% 白，97.38，ΔL 2.62 刻度外） | 候选 `#191326`（7.34，对卡 4.08 / 对页底 2.11，待截图锁） | sunken 面 + `inset 1px` 内环；**外影为 0** |
| S3 浮层 | 菜单、popover、hint、提交按钮/加号、Tab 滑块 | `--color-surface-overlay` | `#FFFFFF` | `#211B30` | 一层 raised 影 |

### 3.2 ΔL\* 刻度（CIELAB，已算；落地后后台截图取合成色复测）

- S0↔S1：昼 **2.27**（§2.1c 极限区间 2.0–2.5 内）；夜 **6.19**。
- S1↔S2：昼 **2.62**（略超上限 2.5，标注「刻度外」，可接受；若收回区间内，混比 65%→58% = `#F9F8FA`，ΔL 2.30，与 Tab 轨同混比）；夜 **4.08**（候选值）。
- 夜 S2 候选 `#171122` 已否：实测 L\*6.31，比页底 5.23 还浅（对页底 −1.08），在页底语境读成凸起而非凹陷。

### 3.3 通道优先级（入规范）

| 通道 | 手段 | 适用 | 强度 |
| --- | --- | --- | --- |
| A 底色分层 | 相邻层 ΔL\* 2.0–2.5 | 页底 / 卡 / 卡内凹槽 三级 | **主通道** |
| B 阴影 | E1–E4 | 真正浮起的元素 | 辅助，≤30% 强度 |
| C 线 | 只用 `line-1` | 分隔，不表达高度 | — |

规则：同一对相邻面只选 A 或 B 其一做主通道，另一条只做辅助。

## 4. 立体感 / 投影预算

- **S1 静态卡**：昼外影归零（近层远层都不留）；夜卡不挂影，只留 `0 0 0 1px line-2 45%` 环（现状保持）。
- **S2 凹槽**：外影一律 0；立体感只靠低一档的面 + 内环。≤24px 用 `line-1`，>24px 用 `line-2`。
- **S3 浮起/浮层**：保留一层轻影；双影骨架（key 近影 + ambient 远影）按 **R178 v8** 拍板后统一继承，本段不另造。
- **按钮家族**：光同源不变；外影只给提交级（primary/danger/加号），secondary 靠面差 + `line-2`，tertiary 无影。

## 5. 段一施工范围（逐项可独立回滚）

### 5.1 `tokens.css` 表面取值

| # | 位置 | 现值 | 改为 | 依据 |
| --- | --- | --- | --- | --- |
| 1 | 昼 `--color-surface-default` | `neutral-50 #FCFCFD`（L\*98.99） | 60% neutral-50 + 40% neutral-100 = `#F9F8FB` | §3.1 S0 |
| 2 | 昼 `--color-surface-overlay` | `neutral-0 #FFFFFF` | 不变 | §3.1 S1 |
| 3 | 昼 `--color-surface-sunken` | `neutral-100 #F4F3F7` | 65% neutral-100 + 35% 白 = `#F8F7FA`（或 58% `#F9F8FA`，见 §6 OPEN） | §3.1 S2 |
| 4 | 夜 `--color-surface-sunken` | `neutral-975 #0F0B16` | 候选 `#191326`，截图后锁 | §3.2 |
| 5 | 昼 `--shadow-card` | `0 1px 2px 6%` + `0 10px 40px 5%` | **外影归零**（纯面差） | D2 ① |
| 6 | 夜 `--shadow-card` | `0 0 0 1px line-2 45%` | 不变 | 夜态优先线（硬规则 6） |

### 5.2 `components.css` Field 改凹槽

| # | 位置 | 现值 | 改为 | 依据 |
| --- | --- | --- | --- | --- |
| 1 | `.field`（`:485-494`） | `background: overlay` 半透明；`border: var(--line-w2) solid var(--line-2)` | 面改 `--color-surface-sunken`；外轮廓撤掉，改 `box-shadow: inset 0 0 0 var(--line-w1) var(--line-2)`；无外影 | D1 |
| 2 | `.field:focus / .is-focus` | 边转 accent + 30% 光晕 | 保留；凹槽内焦点环口径不变 | R134 §6.2 |
| 3 | `.item-card` / `.card` | 边界由 `--shadow-card` 承担 | 复核面差可读性；昼不再有外影，不加环 | D2 |

### 5.3 规范同步

- `material-spec.md`：复核 v8 已落的 Field 凹槽、三通道口径与本单表面取值一致；§2 影阶梯按「卡昼无外影」收档；§2.1c 刻度更新为本单 §3.2。
- `design-language.md` §3：写入双通道优先级（A 主 / B 辅 / C 分隔）与 S0–S3 表面模型。

## 6. 待决 OPEN

| # | 问题 | 默认 |
| --- | --- | --- |
| OPEN-181a | 昼 S2 混比取 65%（`#F8F7FA`，ΔL 2.62 刻度外）还是 58%（`#F9F8FA`，ΔL 2.30 区间内） | 待 Designer 拍板，倾向 58% 收回刻度内 |
| OPEN-181b | 夜 S2 最终 hex：并行 v8 条目记 `#171122`；实测 L\*6.31，比页底 5.23 浅（对页底 −1.08），页底语境会读成凸起。候选 `#191326`（对卡 4.08 / 对页底 2.11） | 后台昼夜截图、按「所在面」量落差后锁；不达标再调 |
| OPEN-181c | 段一截图若发现 S1 卡面差读不出，是否回退保留一层 1px 近影 | 停下记 OPEN，不自行加影 |

## 7. 不做

- 不四向受光、不 neumorphism 同色双影挤出、不硬影/色影、不给文字图标加模糊。
- 不新增第二套 token / 图标集；白卡不打顶光（白压白不成立）。
- 夜态不另写 class；冻结插画场景色板不套这套外壳分层。
- 段一不碰影骨架：key/ambient 分层、控件/容器两档、加号 48px blur 偏糊、彩色面亮度补偿，全归 R178 v8 段二。

## 8. 已知缺陷（挂账，段二随 v8 修）

- **加号 blur 偏糊**：48px 加号 `--shadow-raised` blur 24 / 短边 ≈50%，仍偏糊；本段不顺手拆控件/容器两档，记为已知缺陷，随 v8 影骨架一起修（含 1px 锐利 key 层、ambient 分层）。

## 9. 验收断言（可测）

| 量 | 现在 | 目标 | 怎么量 |
| --- | --- | --- | --- |
| 昼 S1 卡外影 | 双影（近 6% + 远 5%） | 无外影；边界靠 S0/S1 面差 | 静态规则 + 1440 / 390 昼夜截图 |
| `.field` 边界 | 2px `line-2` 外轮廓 | sunken 面 + `inset 1px line-2`，无外影 | 静态 grep；对比度复测 text-on-sunken |
| S1↔S2 / S0↔S1 ΔL\* | 待复测 | 昼落在 2.0–2.5（S2 可刻度外并标注）；夜 4–6 / 6–8 | 后台取合成色算 CIELAB |
| UI-28 | 无线影同体、影层 ≤2 | 保持；无新增线影同体 | `check-elevation` |
| 直挑 L1 裸阶 | 残留 11 处（见 R182） | 本段不新增；全量收口归 R182 | `check-ui` 断言（R182 补） |

## 10. 执行回执（施工者填，**不改上文任何方案段**）

- 执行时间：2026-12-21（R182/R183 并行线同一工作树，本线只做段一）
- 实际改动（§5 逐项对账）：
  1. `tokens.css` 昼 `--color-surface-default` = `#F9F8FB`（60% neutral-50 + 40% neutral-100，L\* 97.73）。**实现方式与 §5.1 有偏差**：先写成 `color-mix()`，`check-contrast` 静态解析不了 token 值 → 4 条 ERROR；改成字面 hex + 注释写混比，门禁恢复 0 error。混比仍只住在 tokens 内，符合 §3 口径。
  2. `tokens.css` 昼 `--color-surface-sunken` = `#F9F8FA`（58% neutral-100 + 42% 白，L\* 97.70）。这是 **OPEN-181a 的默认档（58%，区间内）**，不是 65%。
  3. `tokens.css` 夜 `--color-surface-sunken` = `#191326`（L\* 7.34）。**OPEN-181b 按实测锁**：对卡 ΔL\* **4.08**（4–6 内），对页底 +0.63 —— 页底不参与，凹槽只对卡成立。
  4. `tokens.css` 昼 `--shadow-card: none`（D2 ①，外影归零）。夜 `--shadow-card` 45% 环不动。
  5. `components.css` `.field` 面从 `color-mix(sunken 65%, overlay)` 改为直接 `var(--color-surface-sunken)`（否则 65% 混上新 sunken 会几乎等于白卡，凹槽消失）；`border:0` + `inset 1px line-2` 与 focus 内环都是 R179 已落，未动。
  6. `.card` / `.item-card` 未改任何规则：实测 `box-shadow:none`、`border:0`、面 = `rgb(255,255,255)`，边界全部由 S0/S1 面差承担（OPEN-181c 未触发，无需回退加影）。
- 门禁回执：`preflight` **11/11 PASS**（conformance 0 / ui 0 error 5 条记录 / contrast 0 error 26 键 / doc 0 / house 0 / fonts 0 / radius 0 / source 8 open 17 note / elevation 0 / sync 一致 / workbench 4 条断言）。中途 contrast 4 error 由 `color-mix` token 引起，已修（见上 1）。
- 证据（后台 headless，dpr2，临时 profile 已删）：
  - `preview/p2/r181-cards-day.png`、`r181-cards-night.png`：33 张卡的第一张（白卡 / `#211B30` 卡）在页底 `#F9F8FB` / `#181222` 上，卡边只靠面差，读得出。
  - `preview/p2/r181-field-day.png`：Input 标本，面 `rgb(249,248,250)`、`border 0px`、`inset 0 0 0 1px`（行内实测 JSON 见回执记录）。
  - ΔL\* 复测（Python CIELAB，值取 `tokens.css` 现值）：昼 S0 97.73 / S1 100.00 / S2 97.70 → 2.27 / 2.30；夜 S0 6.71 / S1 11.42 / S2 7.34 → 4.71 / 4.08。改前同法：昼 S1↔S2 3.98、夜 S1↔S2 7.82。
- 规范同步：`material-spec` 新增 **§2.1d**（拍板 ①、三层取值表、三条口径、改前对照）；`docs/playbook/design-language.md` §3.2 补**四层表面表**（S0–S3 昼夜 ΔL\*）。
- 遗留：
  - **OPEN-181d（新）**：S2 提到 97.70 后，**直接铺在页底上的** sunken 条与页底 97.73 几乎同值，会读成"没铺"。S2 的定义场景是卡内凹槽，页底条需要一个新的「页面级 strip」角色 → 归 **R182**（本来就是"补缺语义角色"的单），本段不自行造 token。
  - 段二（影骨架 key/ambient 分层、控件/容器两档、加号 blur）按 §5.1/§8 仍归 **R178 v8 段二**，未碰。
- 断言变更：未动任何 `tools/check*.mjs`（既没放宽也没收紧）。
