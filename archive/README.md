# Archive

旧稿与冻结对照，不进当前系统。规则以 `../DESIGN.md` 为准，这里只作历史对照；版本/目录/改名索引见 `../docs/process/VERSION-INDEX.md`。

## 目录结构

```text
archive/
├── v1/                         冻结对照：v1 像素风外壳（页面 + token + 组件 + 图标）
├── early-drafts/               2026-11-22 ~ 11-25 最早的整页原型
├── snapshots-2026-11-29/       11-29 Storybook 逐轮快照（页面 / CSS / JS / sha1 / 旧交接稿）
├── site-2026-11-30/            旧静态站构建归档（launcher + legacy 原稿）
├── pre-depixel-2026-12-20/     去像素化迁移前基线快照（design-system + pages + docs）
├── hero-room/                  首屏房间稿 v2 / v3
├── preview-early/              早期场景帧与呼吸动画样张
├── probes/                     一次性测量 / 对照 / 排错探针页
├── samples/                    背景样稿
└── scratch-2026-11-29/          临时截图占位与 macOS 缓存
```

## v1/ — 冻结对照（2026-11-28 18:25 移入）

| 文件 | 是什么 | 被谁读 |
| --- | --- | --- |
| `v1/storybook.html` | 文档站 v1（画面 + 外壳全套） | `check-doc.mjs`、`check-hero.mjs`、`check-fonts.mjs` |
| `v1/memory_house_base.html` | 主屏 v1（外壳 + 实时插画） | `check-house.mjs`、`build-sprites.mjs` |

`v1/` 内是 `tokens.css`、`components.css`、`icons.js`、`portrait.js`、`objects.js`、`sprites.json`、`fonts/`、`icons/` 的相对软链（指回根目录 / `design-system/`），直接打开页面仍能加载样式与画布；**原件只有当前系统一份，不要在这里改值**。

## early-drafts/ — 最早整页原型（2026-11-22 ~ 11-25）

| 文件 | 日期 | 是什么 |
| --- | --- | --- |
| `memory_house_home.html` | 2026-11-22 | 最早的 Home 版 |
| `memory_house_pixel.html` | 2026-11-22 | 像素房间探索 |
| `memory_house_v3.html` | 2026-11-22 | Home 迭代 |
| `memory_house_v4.html` | 2026-11-22 | Home 迭代 |
| `memory_house_v5.html` | 2026-11-22 | 完整房间版 |
| `memory_house_v6.html` | 2026-11-23 | 组件并入前的整页 |
| `memory_house_2x.html` | 2026-11-25 | 2 倍显示的像素原型 |
| `memory_house_shell.html` | 未记录 | 旧页骨架，`DESIGN.md` 规定不改 |
| `origin_tweaks.html` | 2026-11-24 | origin 的 pixel native 调参 |
| `origin_tweaks_v2.html` | 2026-11-25 | 调参第二版 |

`tweaks.html` 的 legacy iframe 指向本目录；页面内路径为归档时记录的相对位置。

## snapshots-2026-11-29/ — 逐轮快照（2026-11-29）

- `pages/`：49 个 Storybook 逐轮 HTML 快照；`css/`：4 个组件 CSS 快照；`js/`：2 个 copy-manifest 快照；`*.sha1`：快照指纹；`handoff-storybook-stale.md`：旧交接 prompt 留档。
- 快照内的相对引用（`tokens-ui.css`、`components-ui.css`、`house-ui.html` 等旧名）按归档时点原样保留，不接当前系统；改名对照见 `../docs/process/VERSION-INDEX.md` §6。

## probes/ — 一次性探针页（20 个）

字体测量、hero 三版、房间结构板，跑完即弃，无脚本引用。分组见 `probes/README.md`。

## 边界

- 根目录活动件只有 `storybook-ui.html`、`house-app.html`、`tweaks.html`、`index.html`，不在这里。
- 改 `v1/` 会同时打断旧检查脚本基线，且软链指向当前系统原件，两边都别动。
- `preview-early/` 是早期截图参照；`reference/`（仓库外）是来源稿与灵感图，已 gitignore 不发布。
