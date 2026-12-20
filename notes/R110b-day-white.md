# R110b · 昼底提亮：把「灰底 + 灰框」换成「白底 + 柔影」

> 编号：R110b ｜ 状态：**已落码** ｜ 日期：2026-12-20 ｜ 分支：`design-tweaks`

> 编号唯一化：**R110b**（原始编号 R110 同日有 2 份；同组：R110a-home-shell.md）。索引见 `notes/INDEX.md`。

日期：2026-12-20 · 分支 `design-tweaks` · 已落工作树（未提交）

## 1. 诊断：为什么还显得「深、不干净」

三处同时在压暗：

| 面 | 改前 | L\* | C\* | 问题 |
|---|---|---|---|---|
| 页底 `surface-default` | `#F5F4F7` | 96.3 | 1.6 | 比白卡暗 3 L\*，整页发灰；略偏紫 |
| 卡 `surface-overlay` | `#FDFDFE` | 99.3 | 0.5 | 不是白，和页底只差 3 L\*，靠 1px 框硬撑层级 |
| 沉面/标签 `sunken` | `#EAE8EE` | 92.3 | **3.2** | 彩度最高的一块，chip 读成脏灰块 |
| 外壳围场 `chrome-surround` | `#E4E2E9` | 90.2 | 3.7 | **文档页 body 直接用它当底**，整页灰 |
| 卡框 | `line-2` 62% | — | — | 2x 屏上成 2px 深灰线，卡像被框住 |

根因两条：① 页底/卡之间只有 3 L\*，靠框线补差；② 文档页 body 误用「外壳围场」灰（那是给设备围场用的），于是整页底色被拉到 L\*90。

## 2. 决策：白底 + 柔影，框线退场

- **卡顶到纯白 `#FFFFFF`**，页底只留一丝温差 `#FCFCFD`（L\*99.0）。
- **卡不再画框**，层级由 `--shadow-card`（`0 1 2 4%` + `0 4 12 5%`）承担；`prefers-contrast: more` 时补 `--line-card`（45%）细框兜底。
- 夜不变：深底上影不可靠，`--shadow-card` 在夜里仍等于「1px `line-2` + `shadow-rest`」。
- 沉面 `#F4F3F7`（L\*96.0，C\*2.1）：chip 仍有面，但不再比页底更暗一档。
- 文档页 body 从 `chrome-surround` 改回 `surface-default`。

## 3. 具体值

| token | 改前 | 改后 | L\* |
|---|---|---|---|
| `neutral-0`（卡/浮层） | `#FDFDFE` | `#FFFFFF` | 100.0 |
| `neutral-50`（页底） | `#F5F4F7` | `#FCFCFD` | 99.0 |
| `neutral-100`（沉面） | `#EAE8EE` | `#F4F3F7` | 96.0 |
| `neutral-200`（围场） | `#E4E2E9` | `#F2F1F5` | 95.3 |
| `--line-card`（新增） | — | `border-subtle 45%` | 1.75:1 |
| `--shadow-card`（新增） | — | 昼 柔影 / 夜 细框+影 | — |

`index.html` / `storybook-ui.html`：`html,body` 底色 `chrome-surround → surface-default`。
`components.css`：`.item-card` 由 `0 0 0 1px line-card + shadow-rest` 改成 `var(--shadow-card)`，并在 `prefers-contrast: more` 下补框。

## 4. 复算（全过）

| 对 | 值 |
|---|---|
| 主字 / 页 | 16.80 |
| 次级字 / 页 | 7.59 |
| 禁用字 / 页 | 3.56 |
| border / 页 · 卡 | 3.37 · 3.45 |
| 卡 / 页 | 1.03（靠影，不靠差） |
| 页 / 沉面 | 1.08 |
| 卡 / 沉面 | 1.10 |
| `line-card` / 卡 | 1.75（纯装饰） |

门禁：`check-contrast` 0/0（25 键）· `check-house` 0/0 · `check-ui` 19（基线 18；多的 `[UI-10] 28 键` 是并发线新加 chrome 系列键，非本次）· `preflight` 5 FAIL（同上并发线）。

## 5. 效果

- `/tmp/cmp_white_mem.png`：记忆页改前 / 改后（页底、卡、框、chip 四处差异）
- `/tmp/f_mem.png`、`/tmp/f_me.png`：终稿两页
- `/tmp/idx_n1.png`：文档页 body 由 `#EDECF2` 变 `#FCFCFD`

## 6. 未做

- 首页 hero 的深色房间是画布内容（恒深），不随 Day 变；若要把 hero 也做成白底浅色版，是另一件事。
- `.plate` / `.sheet` / `.menu` / `.badge` 仍是 `clip-path` 切角（去像素化 W1–W5 未开工），这是「不够干净」的另一半来源。
- `--line-card` 目前只 `.item-card` 用；列表行、菜单面板还没接。
