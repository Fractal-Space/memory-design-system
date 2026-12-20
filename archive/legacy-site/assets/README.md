# assets/ — 画面资产

> 画面层资产，不进外壳 token；外壳规范见根目录 `DESIGN-RULES.md`。房间插画 / 角色 / 场景色板与 UI token 互不影响。

| 路径 | 内容 | 来源 / 再生成 |
| --- | --- | --- |
| `illustration/` | 参考插画拆件库（20 件 PNG + 定义图） | `tools/extract-ref-assets.py`，bbox 表在脚本内 |
| `logo/` | 品牌标记 48 / 96 | 设计定稿，无构建脚本 |
| `reviews/house/` | 主屏评审 / 调试输入：颗粒感 PNG 三档 + 房间 SVG 两版 | `house-app.html` 按 `id + '-room.' + 扩展名` 动态加载 |
| `scene-morandi/` | 莫兰迪场景包：每件 PNG + SVG 成对，`palette.json` 色板，`scene.svg` 层序拼合 | `tools/build-morandi-v2.py`（v1 见 `build-morandi.py`） |
| `memoryspace/` | 早期 Phase A 像素肖像探针存档（照片对比图 + 角色变体 + series 组图） | 探针脚本在 `tools/memoryspace-pixel/`；当前活动页面不加载 |
| `sprites.json` | 角色精灵帧唯一真源（尺寸 / 锚点 / 走路与待机动画帧） | `tools/build-sprites.mjs` 内联进基线页；改动后重跑 |

## 纪律

- 画面件的冻结 ART 色板不导出为 UI token（见 `exports/README.md`）。
- 探针 / 对比图属于过程证据，不被活动页面引用；新增探针放本地 `preview/` 或临时目录，不入库根目录。
