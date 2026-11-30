# Archive

旧稿与冻结对照，不进当前系统。规则以 `../DESIGN.md` 为准，这里只作历史对照。

## v1/ — 冻结对照（2026-11-28 18:25 移入）

| 文件 | 是什么 | 被谁读 |
| --- | --- | --- |
| `v1/storybook.html` | 文档站 v1（画面 + 外壳全套） | `check.mjs`、`check-doc.mjs`、`check-hero.mjs`、`check-fonts.mjs` |
| `v1/memory_house_base.html` | 主屏 v1（外壳 + 实时插画） | `check.mjs`、`check-house.mjs`、`build-sprites.mjs` |

`v1/` 内是 `tokens.css`、`components.css`、`icons.js`、`portrait.js`、`objects.js`、`sprites.json`、`fonts/`、`icons/` 的相对软链（指回根目录），所以直接打开页面仍能加载样式与画布；**原件只有根目录一份，不要在这里改值**。

## probes/ — 一次性探针页（20 个）

字体测量、hero 三版、房间结构板，跑完即弃，无脚本引用。分组见 `probes/README.md`。

## 更早旧稿（10 份）

| 文件 | 日期 | 是什么 |
| --- | --- | --- |
| `memory_house_home.html` | 2026-11-22 | 最早的 Home 版 |
| `memory_house_pixel.html` | 2026-11-22 | 像素房间探索 |
| `memory_house_v3.html` | 2026-11-22 | Home 迭代 |
| `memory_house_v4.html` | 2026-11-22 | Home 迭代 |
| `memory_house_v5.html` | 2026-11-22 | 完整房间版 |
| `memory_house_v6.html` | 2026-11-23 | 组件并入前的整页 |
| `origin_tweaks.html` | 2026-11-24 | origin 的 pixel native 调参 |
| `origin_tweaks_v2.html` | 2026-11-25 | 调参第二版 |
| `memory_house_2x.html` | 2026-11-25 | 2 倍显示的像素原型 |
| `memory_house_shell.html` | 未记录 | 旧页骨架，`DESIGN.md` 规定不改 |

`preview-early/` 是早期截图参照。

## 边界

- 根目录只有 `storybook-ui.html`、`house-ui.html` 两个活动 HTML，不在这里。
- 改 `v1/` 会同时打断五个检查脚本的基线，且软链指向根目录原件，改根目录等于改 v1——两边都别动。
