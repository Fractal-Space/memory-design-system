# VERSION-INDEX.md — 设计系统与页面版本索引

> 本仓所有「在跑的 / 冻结的 / 快照的」设计系统与页面清单、位置、角色和对照关系。
> 历史验收记录见 `ARCHIVE.md`（2026-11-28 时点，含旧文件名）；过程稿见文末第 5 节。
> 最后核对：2026-12-20。

## 1. 一页速览

| 版本 | 时间 | 状态 | 设计系统位置 | 页面位置 | 规范依据 |
| --- | --- | --- | --- | --- | --- |
| **v2 当前外壳** | 2026-11-28 起，演进中 | **活动** | `design-system/` | 根目录 `storybook-ui.html` / `house-app.html` / `tweaks.html` / `index.html` | `design-system/spec/`、`TYPE-RULES.md`、`COLLAB.md` |
| **v1 像素风外壳** | 2026-11-26 ~ 11-28 | **冻结只读** | `archive/v1/tokens-v1.css`、`archive/v1/components.css`、`archive/v1/icons-legacy.js` | `archive/v1/storybook.html`、`archive/v1/memory_house_base.html` | `DESIGN.md` §COMPONENT（v1 四段底栏） |
| **旧静态站构建** | 2026-11-30 | **冻结归档** | 无独立 DS（引当时根目录件） | `archive/site-2026-11-30/` | 该目录 `README.md` |
| **去像素化前基线快照** | 2026-12-20 | **冻结对照** | `archive/pre-depixel-2026-12-20/design-system/` | `archive/pre-depixel-2026-12-20/pages/` | `archive/pre-depixel-2026-12-20/docs/` |
| **House-Dot 整套快照** | 2026-12-20（`a8391a6` 时点） | **探索中（继续探索）** | `archive/skin-dot-a8391a6/design-system/`（`tokens.css` 22,642 B） | `archive/skin-dot-a8391a6/house-app.html?tweak=dot` | 见 `tweaks.html` 竖栏 title |
| **简单版 UI（industrial）整套快照** | 2026-12-10（`23197d9` 时点） | **已通过 review** | `archive/skin-industrial-23197d9/design-system/`（同名同指纹） | `archive/skin-industrial-23197d9/house-app.html?tweak=industrial` | 该提交 `daily/2026-12-10.md` |

冻结含义：不再接新规则、不跟随当前 `design-system/` 更新；改动会打断旧检查脚本基线，动前先查本表。

## 2. v2 · 当前活动外壳（唯一在跑的系统）

### 2.1 设计系统 `design-system/`（唯一值来源）

```text
design-system/
├── tokens.css          全部 token：基础刻度 + v2 语义色（21 L2 键，夜/昼成对）
├── components.css       全部组件与 v2 覆盖
├── icons.js            pixelarticons 生成物（28 个登记名，勿手改；跑 tools/build-icons.mjs 重建）
├── pill-tab.js         pill tab 滑块行为
├── fonts/              自托管 woff2 + OFL（Doto / DM Mono / DM Sans；Silkscreen、Fusion Pixel 为停用兜底字体，文件保留）
├── assets/logo/        品牌标 logo-mark-48.png
├── tweaks/             industrial（简单版 UI 画板，已通过 review）主题覆盖
└── spec/
    ├── design-spec.md  内部完整规范（根目录 `DESIGN-UI.md` 软链到这里）
    ├── material-spec.md 材质 token 与用法（外部 APP 契约子集）
    └── ui-contract.md  外部 APP 公开契约
```

- 加载顺序固定：`tokens.css` → `components.css`；颜色只来自 `tokens.css`，图标只来自 `icons.js`。
- 外部引用包：整包链接 `design-system/`，不要单独拷贝 CSS 到 App。

### 2.2 交付页面（根目录）

| 文件 | 角色 | 备注 |
| --- | --- | --- |
| `storybook-ui.html` | 文档站 v2： Foundations / Colors / Components 目录与实时样张 | 站点根入口由 `tools/sync-storybook-entry.mjs` 同步生成 `index.html` |
| `house-app.html` | App 主屏（375×812 舞台）；`ART` 表冻结画面 20 色，与 UI token 解耦 | 状态：`?tweak=dot` 点阵变体；`?tweak=industrial` 简单版 UI（已通过 review）画板态；`?mode=night|day` |
| `tweaks.html` | 工作台：主题/预览轨 + 双 iframe 同步 | 调试态，不进产品界面 |
| `index.html` | GitHub Pages 根入口（Storybook 直达） | 生成物，不手改；改 storybook 后跑同步脚本 |
| `portrait.js` | 主屏角色调度 | 被 `house-app.html` 加载 |

### 2.3 素材与工具

- `icons/pixelarticons/`：图标源 SVG（MIT, Gerrit Halfmann），36 个源文件；登记名以 `icons.js` 为准。
- `assets/`：插画、`sprites.json`、`reviews/`、`memoryspace/`、`scene-morandi/`（画面层，不进外壳 token）。
- `tools/`：检查、构建、截图、播报脚本（`check-ui` / `check-house` / `check-contrast` / `check-conformance` / `preflight` / `changelog` 等）。
- `copy-manifest.js`：Storybook Token / Code 复制契约（注册表 + 实时 DOM）。

### 2.4 当前进行中的迁移

R101 外壳去像素化（规划单 `notes/R101-depixel-shell.md`）：
- P1 token 已落地：标准圆角档位、柔和投影；切角/受光/高光/网格毛玻璃标记弃用，定义保留到 P2 清完消费。
- 锁定口径：圆角走标准常见圆角；图标保留 pixelarticons 体系；字体保留 Doto + DM Mono。
- 待开工：P2 组件迁移 → P3 页面残留 → P4 规范/门禁同步。

## 3. v1 · 冻结像素风外壳（`archive/v1/`）

### 3.1 文件清单

| 类别 | 文件 | 说明 |
| --- | --- | --- |
| Token | `tokens-v1.css`（软链 `tokens.css`） | v1 三层 token：L1 原始值 / L2 语义 / L3 控件刻度；像素字体 Silkscreen + Fusion Pixel 12 |
| 组件 | `components.css` | v1 组件样式（切角台阶、四向受光边、硬投影） |
| 图标 | `icons-legacy.js`（软链 `icons.js`） | v1 自绘 outline 图标 |
| 画面脚本 | `objects-legacy.js`（软链 `objects.js`） | 房间物件调度 |
| 调度 | `portrait.js`（软链根目录） | 角色调度 |
| 画面数据 | `sprites.json`（软链 `assets/sprites.json`） | 精灵表 |
| 文档站 | `storybook.html` | v1 全套（画面 + 外壳） |
| 主屏 | `memory_house_base.html` | v1 外壳 + 实时插画 |
| 字体 | `fonts/` | Silkscreen / DM Sans / Fusion Pixel 12 共 6 件 |
| 图标源 | `icons/`（软链 `../../icons`） | 源 SVG |

### 3.2 基线与纪律

- 旧检查脚本以此为基线：`check-doc.mjs`（v1 storybook）、`check-house.mjs`（v1 主屏）、`check-hero.mjs`（v1 hero，opt-in）、`check-fonts.mjs`。
- v1 两份页面只作对照；**不要**在 v1 上改样式、接新 token 或换图标。
- 画面层规则仍可参考 `DESIGN.md` §PIXEL / §GRID / §LIGHT / §AIR / §OBJECT；外壳规则以 v2 `design-spec.md` 为准。

## 4. 归档快照

### 4.1 `archive/site-2026-11-30/` — 旧静态站构建

- `index.html`：三入口 launcher（Storybook / House board / Tweaks），不是第四个站点。
- `legacy/origin_tweaks_v2.html`：旧工作台原稿。
- `pages.yml`、`roomful-mark-48.png`、`README.md`：旧 Pages 部署配置与品牌标。
- 状态：旧部署根归档；当前发布从 `main` 根目录走 GitHub Pages，不再用此构建。

### 4.2 `archive/pre-depixel-2026-12-20/` — 去像素化前基线

- `design-system/`：迁移前整包（tokens / components / icons / pill-tab / fonts / spec / tweaks）。
- `pages/`：`storybook-ui.html`、`house-app.html`、`tweaks.html`、`index.html`、`portrait.js`。
- `docs/`：`DESIGN.md`、`DESIGN-UI.md`、`TYPE-RULES.md`。
- `README.md`：快照时 git HEAD、工作树状态、基线门禁实测、评审锁定决策、文件 sha1 指纹。
- 用途：迁移期间回滚或逐文件比对以本快照为准；目录冻结，不再修改。

## 5. 非版本类过程归档（证据稿，不进当前系统）

| 目录 | 内容 | 件数 |
| --- | --- | --- |
| `archive/early-drafts/` | 2026-11-22 ~ 11-25 最早整页原型（Home / 像素探索 / v3–v6 / 2x / shell / origin 调参两版） | 10 |
| `archive/snapshots-2026-11-29/` | 11-29 Storybook 逐轮快照：`pages/` 49 HTML、`css/` 4、`js/` 2、`*.sha1` 指纹、旧交接稿 | 58 |
| `archive/hero-room/` | 首屏房间稿 v2 / v3 | 2 |
| `archive/preview-early/` | 早期场景帧、呼吸动画样张 | 16 |
| `archive/probes/` | 一次性测量 / 对照 / 排错探针页（字宽、hero 三版、接缝、切角） | 20 |
| `archive/samples/` | 背景样稿 `hero-bg-a.html` | 1 |
| `archive/scratch-2026-11-29/` | 临时截图占位与 macOS 缓存（2 个 0 B 占位 + README） | 3 |
| `reference/` | 来源稿、交互参考、灵感图（`preview/`、`reference/` 已 gitignore，不随仓库发布） | — |

探针页不再被任何脚本引用；同批截图证据在 `preview/`。快照内旧文件名见 §6 对照。

## 6. v1 → v2 改名对照

旧文档/旧脚本里出现的文件名，对应到当前系统：

| v1 / 旧名 | v2 当前位置 |
| --- | --- |
| `tokens-ui.css` / `tokens.css`（v2 早期） | `design-system/tokens.css` |
| `components-ui.css` / `components.css`（v2 早期） | `design-system/components.css` |
| `icons-ui.js` / 旧 `icons.js` | `design-system/icons.js` |
| `house-ui.html` | `house-app.html` |
| `storybook-ui.html` | 同名，仍在根目录 |
| `fonts/`（根目录副本） | `design-system/fonts/` |

## 7. 纪律

- 新功能、新 token、新组件只落在 v2 `design-system/` 与根目录活动页；冻结件只读。
- 画面插画 / sprite / 帧动画 / 音效属于画面层，不在外壳迁移范围。
- 每次改完跑 `node tools/preflight.mjs`，变更指纹与结果写进当天 `daily/YYYY-MM-DD.md`。
- Git 历史以提交为准；本索引只做目录与角色导航，版本细节追溯查 `daily/` 与 `notes/`。
