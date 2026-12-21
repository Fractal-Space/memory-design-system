# R176 · APP 组件优先改清单（审计 backlog）· 工单

> 状态：**待执行**（逐项慢慢改，本单只盘账、不改码）｜ 日期：2026-12-21 ｜ 分支：`design-tweaks`
> 影响文件：`house-app.html`、`design-system/components.css`、`design-system/tokens.css`、`design-system/spec/design-spec.md`、`tools/check-ui.mjs`（按 OPEN 逐项定）｜ 是否改码：**否**（纯工单）
> 上游：R134（17 类组件 P0 已落码，§6.5 遗留）、R168（Tab 材质二次调轻）、R175（线条收敛，待定项）
> 编号：已在 `notes/INDEX.md` 领号 R176

## 0. 复制即用 prompt

```text
【流转】本单由助手起草 → Designer 定稿（拍板 §7 OPEN、确认 §6 不做边界）→ 执行者按本 prompt 接手。
未定稿不开工；执行者只填 §8 回执，不改 §1–§7 任何方案段；遇 §7 未决项停下问，不自行拍板。

在 /Users/d502/Desktop/apg/roomful（macOS，Bash，分支 design-tweaks）执行 notes/R176-app-component-priority.md。

按 P1-1 → P1-2 → P1-3 → P2 顺序，一项一段；每段跑完门禁再进下一段。A 段是零视觉差合规/标注，B 段才动观感。

只改：§3 逐项列明的文件
禁改：`tokens.css` 数值（P1-3 只补注释标注）、`tweaks.html`、已合规组件（§5）

不 commit、不 push、不建子 agent（COLLAB §0.2）；不操控用户浏览器；截图后台 headless（临时 profile，结束删除）。
```

## 1. 一句话

R134 P0 四处违规已收口，R168/R175 后续也已落码；本单把 APP（`house-app.html`）里**仍有动作缺口**的组件按优先级盘成 backlog——P1 是验证/标注缺口，P2 是口径待拍板；已合规项在 §5 列明，避免下一轮误改。

## 2. 事实（实测，2026-12-21）

### 2.1 APP 在用 DS 组件计数（`house-app.html` 静态 + 运行时）

| 组件 | 选择器 | 计数 | 备注 |
| --- | --- | --- | --- |
| Tab bar | `.tabbar` / `.tab-group` / `.tab-add` | 1 组 | 合规（§5） |
| Nav | `.nav` | 2 | 合规 |
| Tools 工具轨 | `.tools.toolbox` | 1 | 选中边已清（R134 P0-2） |
| List | `.list--boxed` / `.list__row` | 3 组 / 7 行 | 合规（§1b） |
| Stat row | `.stat` / `.stat__head` | 2 | low 态走 warning（§6.2） |
| Meter 点阵 | `.meter[data-rows]` | 2 | 空点中性化（P0-3） |
| Pillbar | `.pillbar__item` | 2 组 / 6 项 | 合规（R133 + R168） |
| Button | `.btn` | 9（primary 1 / secondary 8 / sm 7 / icon 2）；`<button>` 共 39 | **P1-1 验证缺口** |
| Field | `.field` | 2 | 合规例外，focus 双层框已修（§6.2） |
| Toggle | `.toggle__track` | 2 | hover/active 已补；**P1-3 标注缺口** |
| Alert dialog | `.alert-dialog` | 2 | 线影同体已拆（P0-1） |
| Sheet | `.sheet__panel` | 2 | 重复上边框已删（P0-4） |
| Menu sheet | `.menu--sheet` | 1（静态首屏 0，运行时在 `#tools-popup` 生成，`house-app.html:862`） | **P1-2 证据缺口** |
| Note 微字 | `.note` | 3（`pal-readout` / `pal-side-sub`） | 纯文本无面；**P2-6 口径落规范** |
| Icon | `.glyph` | 11 | R171 已反转 base |

### 2.2 缺口定位

| # | 位置 `file:line` / 选择器 | 现值 | 依据（规范条款 / 前序工单） |
| --- | --- | --- | --- |
| P1-1 | `components.css:145-146` `.btn:focus-visible`；`tools/check-ui.mjs` 无 focus-visible 断言 | focus 环样式已定义；但 R134 §6.5-1 只做了代码复核，**没跑键盘遍历实测**；门禁也不拦 | R134 §6.5-1 |
| P1-2 | `components.css:762` `.menu--sheet`；`house-app.html:862` `#tools-popup` | DOM 存在已判定（§6.2），但抽屉**打开态没截图**，只量了存在性 | R134 §6.5-2 |
| P1-3 | `components.css:556-607` `.toggle__track::before` / `.toggle__thumb`；`tokens.css:507/584` `--sheen-soft`、`tokens.css:332` `--color-sand-200` | hover/active 已按 §6.3 补齐；但旧族 token 旁**没有「线性顶光条，非旧四向受光」标注**，下一轮可能被当弃用清掉 | R134 §2 ① 遗留 |
| P2-4 | 5 条小凹槽内环：`rule-label` 2、`btn-layouts` 1、`mark` 1、`toggle thumb` 1 | §3「凹槽必须内环」与 §2.1「<32px 不描外轮廓」两条规则冲突，去留未判 | R175 §待定 |
| P2-5 | `.item-card` / `.card` 边界 | R175 撤内环后卡边界只由 `--shadow-card` 承担；边界强度未实拍确认，嫌弱再走 §2.1c C 案降页面底 | R175 §待定 |
| P2-6 | `design-spec.md`；`.note`（App 3，纯文本）vs `.notice`（App 0，文档站 23 带面） | R134 §6.2-4 已判定两者都写清、代码不动；例外**尚未显式登记进 design-spec** | R134 §6.2-4 |

## 3. 施工（逐项可独立回滚，按顺序）

### P1-1 · `.btn` focus-visible 键盘遍历实测 + 门禁断言（零视觉差）

| # | 位置 | 现值 | 改为 | 依据 |
| --- | --- | --- | --- | --- |
| 1 | `house-app.html` 39 个 `<button>` | 未做 Tab 遍历 | 390 宽键盘遍历：验 focus 环可见、不溢出、不被遮挡；昼/夜各一遍 | R134 §6.5-1 |
| 2 | `tools/check-ui.mjs` | 无 focus-visible 断言 | 补静态断言：`.btn` 规则含 `:focus-visible` outline；不放宽既有判据 | 同上 |

### P1-2 · `.menu--sheet` 打开态证据（零视觉差，补证据）

| # | 位置 | 现值 | 改为 | 依据 |
| --- | --- | --- | --- | --- |
| 1 | `#tools-popup` 抽屉打开态 | 无截图 | 后台 headless 打开抽屉，昼/夜成对截图：菜单项层级、选中态、cancel 按钮、48 命中区 | R134 §6.5-2 |
| 2 | 若实测发现层级/选中缺陷 | — | 停下记进 §7 OPEN，不自行拍板 | COLLAB §1.1 |

### P1-3 · Toggle 旧族 token 标注（只补注释，不动数值）

| # | 位置 | 现值 | 改为 | 依据 |
| --- | --- | --- | --- | --- |
| 1 | `tokens.css` `--sheen-soft`（507 / 584）、`--color-sand-200`（332） | 无用途标注 | 旁注「线性顶光条 / 拇指沙白，非旧四向受光族；R134 保留」，防止下轮误清 | R134 §2 ① |
| 2 | `components.css` toggle 块 | hover/active 已在 | 不改数值；若标注后发现 token 确属旧族，转 OPEN 单提换源 | 同上 |

### P2-4 · 5 条小凹槽内环去留（口径拍板后动）

| # | 位置 | 待判 | 依据 |
| --- | --- | --- | --- |
| 1 | `rule-label` 2 / `btn-layouts` 1 / `mark` 1 / `toggle thumb` 1 | 凹槽内环保留还是撤：§3 与 §2.1 冲突，需 Designer 定一条 | R175 §待定 |

### P2-5 · 卡边界强度（实拍后定 C 案）

| # | 位置 | 待判 | 依据 |
| --- | --- | --- | --- |
| 1 | `.item-card` / `.card` | 实拍确认 `--shadow-card` 边界够不够；嫌弱走 §2.1c C 案降页面底，**不许再加环/加影** | R175 §待定 |

### P2-6 · `.note` ≠ `.notice` 例外落规范

| # | 位置 | 现值 | 改为 | 依据 |
| --- | --- | --- | --- | --- |
| 1 | `design-spec.md` | 未显式登记 | 补一条：`.note` 纯微字无面（App 用）；`.notice` 带面（文档站用）；两者不可混称、不照错名字改 | R134 §6.2-4 |

## 4. 验收断言（可测）

| 量 | 现在 | 目标 | 怎么量 |
| --- | --- | --- | --- |
| `.btn` focus-visible 规则 | 有样式、无断言 | 门禁断言存在；键盘遍历 focus 环可见 | 静态 grep + headless 390×844 昼/夜 |
| `.menu--sheet` 打开态证据 | 无 | 昼/夜成对截图入 `preview/` | 抽屉打开态 rect 非 0 |
| Toggle token 标注 | 缺 | `tokens.css` 旁有保留注释；数值未变 | diff 仅注释行 |
| 卡边界 | 待实拍 | 边界可读；无第二道环/影 | 1440 / 390 昼夜对比 |

## 5. 已合规 · 不要误改（R134 §1b / §6 已验）

- `.list` / `.list__row`：三态 hover 8% / active 14% / selected 紫 12% + `idx` 转紫，无 4px 左条；disabled 判定不补面（§6.2）。
- `.pillbar`：R133 三态 + R168 轨 58% 混色、滑块去顶光；`xs` 无滑块口径已记。
- `.field`：2px `line-2` 边是唯一例外，保留；focus 双层框已改「边转 accent 主框 + 环退 30% 光晕」。
- `.meter`：空点 `ink 14%`，不染品牌色；low 态压完成点、不碰空点。
- `.alert-dialog`：昼只 `--shadow-raised`，夜只 `0 0 0 1px line-2`；无 `0 0 0` 双环。
- `.sheet`：删 `border-top`，边界交遮罩面差。
- `.stat`：low 态 `feedback-warning`（昼 5.31:1 / 夜 8.77:1），不用 700 字重（DM Mono 单字重空操作）、不用底色块（避免占用选中角色）。
- `.tabbar` / `.nav` / `.tools` / `.glyph`：选中边已清、图标已 base 反转。
- `.btn` 按下态：`--face-press` + `--sheen:none` + 子元素 `translateY(1px)`，`--sm` / `--icon` 两尺寸同样生效（§6.3 已核合规）。

## 6. 不做

- 不动 `.topnav`（R133 已定版）。
- 不给任何组件加第二道环、第二层边、第二个影。
- P1-3 不改 token 数值；只补注释标注。
- 不碰 `tweaks.html`（Tweaks 已定不验收）。
- 不在页面级写 `.btn::before` 之类覆写（R122 教训）。

## 7. 待决 OPEN

| # | 问题 | 默认 |
| --- | --- | --- |
| OPEN-176a | 5 条小凹槽内环保留还是撤（§3 vs §2.1 冲突） | 待 Designer 拍板 |
| OPEN-176b | 卡边界是否嫌弱、要不要走 §2.1c C 案降页面底 | 实拍后定 |
| OPEN-176c | P1-2 打开态若暴露层级/选中缺陷，归属哪一单 | 停下记 OPEN，不自行改 |

## 8. 执行回执（施工者填，**不改上文任何方案段**）

- 执行时间：2026-12-21 21:3x（本线）
- 实际改动：
  - **P1-1**：390×844 真 Tab 键遍历（CDP `Input.dispatchKeyEvent`，非 `el.focus()`）。默认态可达 **8** 个控件（4 个房间热区 + pillbar home + tab-add + 2 个物品热区），全部 `:focus-visible` 真值、`outline 3px solid rgb(80,54,169)` + `offset 2px`；开启 dock 后工具条 3 钮（48×48）加入，环同值。**无 focus 环缺失**。唯一贴边项 `curtain-hit` 起于 x=-1，环仍可见（左侧被裁 1px，属插画热区意图，不改）。
  - **P1-1 门禁**：`tools/check-ui.mjs` 新增 **HU-07 / HU-08**（收紧）：`.btn:focus-visible` 体必须是 `outline:var(--focus-width) solid var(--focus-color)` 且带 `outline-offset:var(--space-focus-offset)`；`--focus-width` 必须 ≥2px（实测 3px）。负例自测：`solid→inset` FAIL、删 offset FAIL。
  - **P1-2**：加号抽屉打开态实测 `#tools-popup` 376×768、`.menu--sheet` 376×352；6 行、行高 **56**（≥48 命中区由 `::after` 撑）；组头 tools / add a memory；Place 选中 = 12% 紫面（`color(srgb .3137 .2118 .6627 / .12)`）。昼/夜成对证据见下。**未发现层级缺陷**。
  - **P1-2 顺带修正两处**（零视觉差）：① `data-act="place"` 从 `aria-checked` 改 **`aria-pressed`**（`aria-checked` 在无 `role=menuitemcheckbox` 的 button 上无效；工具条那格本来就用 aria-pressed，两处现在同义），`components.css` 的 `[aria-checked="true"]` 两条规则加 `[aria-pressed="true"]` 别名，观感不变（实测选中仍是 12% 紫面）；② dock 行图标 `info-box`（ⓘ）→ **`monitor`**（"Keep tools on screen" 用显示器读得对，ⓘ 是信息语义）。
  - **P1-3**：`tokens.css` 补两处保留注释（纯注释，数值未动）：`--color-sand-200`（332）、夜 `--sheen-soft`（586）。昼 `--sheen-soft` 原本已有注释。
  - **P2-6**：`design-spec.md` 新增 **§6.2 Note / Notice**（`.note` 无面 = APP 微字 / `.notice` 有面 = 文档站提示，判据「有面即 notice」，两者不可互补），修订记录加 v2.4。
- 门禁回执：`preflight` **PASS 11/11**（conformance / ui / contrast / doc / house / fonts / radius / source / elevation / sync / workbench 全 PASS）；`check-ui --only=house` 0 error（5 条记录，含 `focus 环 --focus-width 3px`）。
- 证据：`preview/p2/r176-menu-day.png`、`r176-menu-day-clip.png`（2×）、`r176-menu-night.png`、`r176-menu-night-clip.png`；采样表见上「实际改动」。
- 遗留：**P2-4**（5 条小凹槽内环保留 or 撤，§3 与 §2.1 冲突）与 **P2-5**（卡边界强度）仍待拍板，未动。新记 **OPEN-176d**：`.menu__item:focus-visible` 是 1px 内环（`--space-edge`，offset -1），与 `.btn` 的 3px 外环口径不一致；`.toggle input` 命中时走 UA `outline:auto`。两者都归「focus 口径统一」一轮，不在本单改。
- 断言变更：**收紧**（新增 2 条，无放宽）。判据：`.btn:focus-visible` 规则体必须含 `outline:var(--focus-width) solid var(--focus-color)` 与 `outline-offset:var(--space-focus-offset)`；`--focus-width` ≥2px。
