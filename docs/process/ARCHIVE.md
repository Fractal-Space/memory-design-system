# ARCHIVE.md — 四份 HTML 的角色、状态与基线

> **导航**：版本/目录/改名对照以 `VERSION-INDEX.md` 为准；本文件是 2026-11-28 时点的历史验收记录，文中旧文件名（`house-ui.html`、`tokens-ui.css`、`components-ui.css` 等）见 VERSION-INDEX §6 对照。

2026-11-28 18:05 建档。仓库无 git，版本只靠本表和 `daily/` 记录区分。
**改动前先查表，查完再动手。**

## 1. 四份存档

| 文件 | 角色 | 状态 | 对应脚本 | 基线图 |
|---|---|---|---|---|
| `archive/v1/storybook.html` | 文档站 v1：画面 + 外壳全套 | **冻结**（reference；R36 hero 修正例外） | `check-doc.mjs`、`check-hero.mjs`、`check-fonts.mjs` | `preview/ui/storybook-*.png`、`preview/hero-fixed-1x.png` |
| `archive/v1/memory_house_base.html` | 主屏 v1：外壳 + 实时插画 | **冻结**（reference，勿改） | `check-house.mjs` | `preview/house/r*-1x.png` 系列 |
| `storybook-ui.html` | 文档站 v2：**只管画面以外的 App 外壳** | 活动 | `check-ui.mjs --only=doc` | `preview/ui/ui-baseline-storybook-ui-1440.png`（1440×8585 全页）、`preview/ui/storybook-ui-narrow.png`（900 宽） |
| `house-ui.html` | App v2：插画外置、外壳待换新系统 | 活动 | `check-ui.mjs --only=house` | `preview/house/ui-baseline-house-ui-*.png` |

冻结含义：两份 v1 只作为对照，不再接新规则；改它们会同时打断 4 个旧检查脚本的基线。

## 2. 两份 v2 的差异（相对 v1）

- `storybook-ui.html`：+23 / −356 行。删 `03 Objects`（Item card / Cat / Lamp / Window / Frame / Character）与 `04 Scenes`（Stacked / Other scenes）；导航 3 章；hero 只留文案，删 8 件像素件、光照底板与 `hero-piece` / `hero-mat` 脚本；死 CSS 71 行、死脚本 `portrait.js` / `objects.js` 已清；统计统一为 `20 Colors / 10 Roles / 7 Atoms / 3 Chapters`。
- `house-ui.html`：+22 / −12 行。`data-scope="ui-only"`；两个 canvas 标 `data-asset="external-illustration"`；色板冻结为 `ART={night,day}` 各 20 键，`recolor()` 不再读 `--palette-*`。像素回归：与 `memory_house_base.html` 同参数（`?shot=1&mode=night|day&t=0`，900×1000 窗、裁 376×812）`IDENTICAL pixels=0`。

## 3. 验收现状（2026-11-28 18:04 实跑）

| 脚本 | 目标 | 结果 |
|---|---|---|
| `check.mjs` | tokens / components | 0 error / 0 warn |
| `check-house.mjs` | `memory_house_base.html` | 0 error / 0 warn |
| `check-fonts.mjs` | fonts | 0 error / 0 warn |
| `check-doc.mjs` | `storybook.html` | 0 error / 0 warn |
| `check-ui.mjs` | **两份 v2** | 0 error / 0 warn（4 条记录：色板 20 格 / 角色 10 行 / 3 章 / ART 20+20） |
| `check-hero.mjs`（opt-in） | `archive/v1/storybook.html` | 0 error / 0 warn；不计入默认五绿，显式 `--only=v1` 跑。断言已同步“一屏一个立面”（六件 3×、墙 4 / 地 4、240 左对齐、无 `heroFloat`） |

`check-hero` 仍是 v1 专项、不进默认五绿。2026-11-28 R36 修 hero 时一并重写了尺寸、foot、文字碰撞与入场断言；页面同步把 CTA 上距 26→16、页脚去 16px 内缩，cat 不再压按钮。现在 `--only=v1` 为 0 error。

## 4. 资源位置（2026-11-28 19:30 更新）

- 证据图：`preview/ui/`（文档站）、`preview/house/`（房间）、`preview/refs/`（外部参考）。

- v2 组件层：`components-ui.css`（控件/标签字体收敛，只读 token，不碰 v1）
- 外壳规范：`DESIGN-UI.md`（2026-11-28 定）——页面最高层级 h1 全大写、只用英文不翻译；h2/h3/h4 全小写；Doto ≥30px；21 色封顶。
- 外壳 token 层：`tokens-ui.css`（21 语义色、Doto / DM Sans / DM Mono、大小写规则），只被两份 v2 加载，v1 与插画不读。
- 字体：`fonts/doto-latin-var.woff2`（5360 B）、`fonts/dm-mono-latin-400.woff2`（5700 B）、`fonts/dm-sans-latin-var.woff2`（既有）。
- 图标：`icons/pixelarticons/` 10 个 SVG（MIT, Gerrit Halfmann），**尚未接进页面**；`storybook-ui.html` 仍用旧 `icons.js`（自绘 outline，注释误称 pixelarticons）。
- 提案：`PROPOSAL-doc-ui.md`（D-doc，已回执：21 色键、Doto 等宽 1.000、行距 24px），待 PM 合并；`BRIEF-d-doc-ui-system.md` 为原始委托。

## 5. 归档边界（2026-11-28 18:20）

- 2026-11-28 18:25 起，v1 两份已移入 `archive/v1/`，根目录只剩 `storybook-ui.html`、`house-ui.html` 两份活动件。
- `archive/v1/` 内放了 `tokens.css`、`components.css`、`icons.js`、`portrait.js`、`objects.js`、`sprites.json`、`fonts/`、`icons/` 的相对软链，页面直接打开仍能加载样式与画布；原件只有根目录一份。
- `check` / `check-doc` / `check-hero` / `check-house` / `check-fonts` / `build-sprites` 的读取路径已改为 `archive/v1/…`；`check-doc` 的 headless 探针仍注入 `base=ROOT`，所以取的是根目录 CSS。
- `archive/probes/` 是 20 个一次性探针页（字体测量、hero 三版、房间结构板），无脚本引用。

## 6. 纪律

- 四份 HTML 中，v1 两份冻结；v2 两份是活动件。
- `tokens.css` / `components.css` / `DESIGN.md` 归实现层与设计师，PM 只读。
- 新增改动：先跑 `check-ui.mjs` 再跑对应旧脚本，两项都绿才算完成；结果追加到 `daily/`。

## 7. 迁移验收（2026-11-28 18:34 实跑）

| 项 | 命令 / 条件 | 结果 |
|---|---|---|
| 渲染不断链（夜） | `archive/v1/memory_house_base.html?shot=1&mode=night&t=0`，900×1000 裁 376×812 | 与 `house-ui.html` 同参数 **IDENTICAL pixels=0** |
| 渲染不断链（昼） | 同上 `?mode=day` | **IDENTICAL pixels=0** |
| 复跑稳定性 | 同一文件连拍两次 | **IDENTICAL pixels=0**（无随机相位） |
| `shot.mjs` | `node tools/shot.mjs r34-arch-night --q "shot=1&mode=night&t=0"` | 输出与手裁帧 **IDENTICAL pixels=0** |
| 五绿 | `check` / `check-house` / `check-doc` / `check-fonts` / `check-ui` | 0 error / 0 warn |
| 已知红 | 无 | 五脚本全 0；`check-hero --only=v1` 亦 0 |

**顺手修的一个工具缺陷**：`shot.mjs` 原本按「舞台在窗口里居中」算 origin（900×1000 → ox=262, oy=94），但当前 `components.css` 里 body 不再居中，舞台贴左上，于是每次报 `EVAL 舞台左边缘对不上`。已改为 `ox=oy=0` + 断言：若哪天版式回到居中，直接报 EVAL，不会悄悄挪基线。

**新基线**：`preview/house/r34-arch-night.png`、`preview/house/r34-arch-day.png`（376×812，18:34 拍）。

- R35 · 底栏改「三项连体 + 独立加号」C 版：组内无竖线、加号 48×49 独立一块；`#toolbox` 的加号删除，工具列高 120。
