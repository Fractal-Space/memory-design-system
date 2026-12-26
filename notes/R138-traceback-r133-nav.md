# R138 · R133 顶栏落码追溯（违规补单）

> 状态：**待 Designer 定稿** ｜ 日期：2026-12-21 ｜ 分支：`design-tweaks`
> 影响文件：`storybook-ui.html`、`index.html`、`design-system/components.css`
> 是否改码：**已改**（本单是追溯，不是施工派活）
> 上游：`COLLAB.md` §1.1（2026-12-21 强化）、R133（并行线 tab 六态）

## 0. 复制即用 prompt

```text
【流转】本单是违规追溯：助手（PM 角色）在 R133 期间直接编辑了交付页与唯一来源，违反 COLLAB §1.1。
请 Designer 只做一件事：判定 §3 那 9 项是「保留 / 部分回滚 / 全回滚」，并在 §7 拍板。
保留的项目由执行者原地核对一遍（不重写、不重排），核对完填 §8；回滚的项目按 §3 的「原值」列逐条还原。
禁改：本单 §1–§3 的事实描述（那是实测记录），只许可 Designer 在 §7 加判定。
```

## 1. 一句话

2026-12-21 处理顶栏与规范口径期间，助手（PM 角色）**直接编辑了交付页 `storybook-ui.html` / `index.html` 与唯一来源 `design-system/components.css`**，违反 `COLLAB.md` §1.1「非执行角色只派活，不直接落码」。改动已在工作树（未提交），`preflight` 9/9 PASS。按 §1.1 违规处理条款补本单追溯，交由 Designer 判定保留或回滚。

**同批不违规的部分**（PM 可直接动，无需追认）：`design-system/spec/material-spec.md`（v5 定调）、`design-system/spec/design-spec.md`（§4.1.1 三级 tab、§4 图标变体）、`DESIGN-RULES.md`、`notes/*`、`daily/*`。

## 2. 事实（实测，2026-12-21）

| 位置 | 现值 | 依据 |
| :--- | :--- | :--- |
| `.topnav__bar` 的原生规则 | `gap:16`、`.nav-toggle{padding:0 12}`、`.topnav__chapters{flex:0 1 auto}` 三条**无媒体查询**的裸规则，覆盖了更早的紧凑头 | 375 实测：`chapters` 被压到 **28px**（只剩一枚残图标），`Export` 与 `Open room` 整体 `display:none`（主 CTA 消失），`prefs` 宽 **159** |
| `.topnav .nav-prefs`（`storybook-ui.html:165`） | `padding:2px`、`gap:2px` | R133 前的白框套白框：外圈 `radius-10` + 内块 `surface-overlay + inset 1px line-2` |
| xs item 的 `min-width` | `calc(--size-32 + --space-4)` = **36px**（`components.css:1225-1228`） | 只写 `width:24` 覆盖不掉，实测窄屏仍 36 |
| `.field` 注释 | 写「1px line-2 边」，代码 `border:var(--line-w2)` = **2px**（`components.css:472`） | 注释与代码不符 |
| `.menu` 注释 | 写「same 4px cut, same 2px hard drop」 | R109 废切角、R120 废硬影，注释过时 |

## 3. 施工（**已发生**，逐条列出供 Designer 判定）

| # | 文件 / 位置 | 原值 | 新值（现工作树） |
| :--- | :--- | :--- | :--- |
| 1 | `storybook-ui.html:1366` / `index.html` 同步 | 三条裸规则无媒体查询（§2 第 1 行） | 收进 `@media (min-width:761px){…}` |
| 2 | `storybook-ui.html:1375-1388` | `prefs` 宽 159、xs item 36×32 | `≤560` 收窄：`nav-prefs{padding:2;gap:2}`、`pillbar xs{width:48}`、`item{width/min-width/flex-basis:24px;height:28;padding:0}`、`glyph 16×16` → 实测 prefs **107**、tools **147**、chapters **108**、`scrollW=375` |
| 3 | 顶栏 `foundations` tab 的 `<span>` | 裸 `<span>Foundations</span>`，窄屏不缩名 | 包 `.nav-word` → `<span class="nav-full">Foundations</span><span class="nav-short">Fnd</span>` |
| 4 | `.topnav__tools::before` | 1px 竖线 | **删除**（前面章节空档、后面弱信息版本号，无主分隔） |
| 5 | `.topnav .nav-version`（`:150`） | `color:var(--color-text-disabled)` | `color-mix(text-secondary 72%, transparent)` |
| 6 | `.nav-toggle[aria-current]::before` 夜态 | 无 | `html[data-mode="night"] …{background:…action-primary 22%}`（12% 在深底读不出「当前」） |
| 7 | `xs` 选中块 `::before` | `surface-overlay` + `inset 1px line-2` | `text-primary 10%` 轻面 + `box-shadow:none` |
| 8 | `components.css:466`（`.field` 注释） | 「1px line-2 边」 | 改为 2px + 写出「为什么 2px 且旁边不许叠影」 |
| 9 | `components.css:724`（`.menu` 注释） | 「4px cut + 2px hard drop」 | 改为现口径 + 注明旧注释在 R109/R120 已失效 |

> 说明：第 6 项的一级 tab 三态（`::before` 承载、12% 紫、`inset:8px 0`）由并行线落码，不属于本单越权范围；本单只列助手改的夜态补偿一行。

## 4. 验收断言（已测）

| 量 | 改前 | 现测 | 怎么量 |
| :--- | :--- | :--- | :--- |
| 375 `chapters` 宽 | 28 | **108** | `getBoundingClientRect().width` |
| 375 `prefs` 宽 | 159 | **107** | 同上 |
| 375 `tools` 宽 | 195 | **147** | 同上 |
| 375 横向溢出 | 是 | **否**（`scrollWidth 375`） | `documentElement.scrollWidth` |
| 375 主 CTA 可见 | `display:none` | 可见 | `getComputedStyle(…).display` |
| 一级 tab 夜态面 | 12% 不可辨 | 22% | `getComputedStyle(::before).backgroundColor` |
| `.field` 边宽 | 注释 1px / 实际 2px | 注释与代码一致 | 读文件 |

## 5. 门禁

```bash
node tools/preflight.mjs
```

现测：**PASS 9/9**。指纹 `tokens.css@5de9acb9`、`components.css@d583fb6b`、`icons.js@5f3e83c7`、`storybook-ui.html@b8cf49c4`、`tweaks.html@ca255bfe`、`house-app.html@cb8bfa51`。

## 6. 不做

- 不重写 §3 的任何值（追溯单只记录，不许「顺手再调」）。
- 不把本单并进 R133（R133 是并行线的 tab 六态，本单只覆盖助手那 9 项）。
- 不动 `design-system/spec/*` 与 `DESIGN-RULES.md`（属 PM 可动范围，已在 R134/R137 记录）。

## 7. 待决 OPEN

| # | 问题 | 默认 |
| :--- | :--- | :--- |
| OPEN-1 | §3 的 9 项：**全部保留** / **部分回滚（列号）** / **全回滚** | 建议**全部保留**——9 项均有实测依据（§4）且门禁 PASS；回滚会让 375 重新出现主 CTA 消失 |
| OPEN-2 | 这批改动归到哪个号（R133 附属 / 独立 R138） | 建议挂在 R138，作为 R133 的补丁记录 |
| OPEN-3 | 是否需要在 `daily/` 标红后，再写一条「恢复工单流程」的声明 | 建议写，按 §1.1「违规处理」原文 |

## 8. 执行回执（施工者填）

- 执行时间：2026-12-21（改动当时，未走工单）
- 实际改动：§3 共 9 项，全部已落工作树、未提交
- 门禁回执：`preflight` PASS 9/9；conformance / ui / contrast(26 键) / doc / house / fonts / radius / source(8 open 不阻断) / elevation 均 0 error
- 证据：`/tmp/r133b_1440.png`（昼）、`/tmp/r133b_night.png`（夜）、`/tmp/r133b_375.png`（375）、`/tmp/r133_prefs375.png`（prefs 拆框后）
- 遗留：OPEN-1…3 待 Designer 拍板
- 断言变更：无（未动 `tools/check*.mjs`）
