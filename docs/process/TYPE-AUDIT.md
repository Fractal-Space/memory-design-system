# 字体现状盘点（2026-11-28 22:40 · 定稿）

> 21:56 备注：Typography 已改为 L0 / L1 / L2 三层，样张由 5 行扩到 8 个语义角色；下表组合数与节点数是改版前实测，**尚未复测**。

口径：CDP 读取 v2 页面里每条有文字叶子节点的 computed style，按「字族 | 字号 | 字重 | 行高」聚合。

## 定稿口径

- 正文 **DM Mono 14 / 20**；控件 DM Mono 14；微字 DM Mono 12。
- 标题 **Doto 18 / 20 / 30 / 40 / 60**；18/20 只用于短标题。
- **DM Sans 在 v2 停用**，16 档取消；只保留在 `archive/v1`。
- 字族只剩 Doto、DM Mono，以及状态栏样例的系统字；不引入第三个正文字族。

## 实测

| 页面 | 组合数 | 文本节点 | 字族 | 判定 |
| --- | --- | --- | --- | --- |
| `storybook-ui.html`（1440） | 20 | 336 | Doto / DM Mono | 正文 14/20；≥18 全是 Doto；DM Sans 0 |
| `house-ui.html`（376） | 5 | 17 | Doto / DM Mono / 系统字 | 正文与控件 14；sheet 标题 Doto 20；状态栏时间系统字 |

storybook 主要组合（按节点数）：

| 节点 | 字族 | 字号 | 字重 | 行高 | 用在哪 |
| --- | --- | --- | --- | --- | --- |
| 110 | DM Mono | 12 | 400 | 16 | 导航项、计数、`code`、色值、eyebrow、语言切换 |
| 53 | DM Mono | 12 | 400 | 12 | 单行标签（`Scope / App chrome`、`Colors`…） |
| 41 | DM Mono | 14 | 400 | 20 | 正文、卡片说明、目录链接、参数说明 |
| 27 | DM Mono | 12 | 400 | 18 | 两行图注 `figcaption` |
| 20 | DM Mono | 12 | 500 | 20 | 色板键名 `k` / `n` / `N` / `m` |
| 19 | DM Mono | 14 | 400 | 20 | 样张正文与属性说明 |
| 17 | Doto | 20 | 700 | 20 | 卡片标题 `h3` |
| 8 | DM Mono | 12 | 400 | normal | 下拉选项样例 |
| 6 | DM Mono | 14 | 400 | 14 | 按钮、控件文字 |
| 4 | DM Mono | 14 | 700 | 20 | 加粗术语 `strong` |
| 3 | Doto | 40 | 700 | 40 | 章节标题 `h2` |
| 4 | Doto | 30 | 700 | 30 | 首屏统计数字、弹层标题 |
| 1 | Doto | 60 | 800 | 60 | `h1` |

house：`home / memory / me`、标签与按钮均 DM Mono 14；卡片状态 12；sheet 标题与弹层标题 Doto 20/30；系统状态栏 17.67 系统字。

## 已修与例外

- `.popup .sheet-title` 曾被 `.popup span` 压成 mono，已显式改 Doto 并加选择器权重。
- `section h3, section h4` 曾把 h4 的 18 覆盖成 30，已拆开，只给 h3 30。
- 有意保留：色板键名 `b` 用 500；单行 chip 行高 1（12）；两行图注 18。

## 复现

```bash
node /tmp/typeaudit.mjs "file://$PWD/storybook-ui.html" 1440
node /tmp/typeaudit.mjs "file://$PWD/house-ui.html" 376
```
