# tools/ — 脚本索引

> 门禁脚本只读校验，不改文件；生成物脚本改完对应真源后重跑。命令用法见根 `README.md` 的「检查与播报」。

## 门禁与状态

| 脚本 | 作用 |
| --- | --- |
| `preflight.mjs` | 9 项聚合交前检查（conformance / ui / contrast / doc / house / fonts / radius / source / elevation） |
| ~~`check.mjs`~~ | v1 遗留检查器，2026-12-20 由 R113 退役 → `archive/v1/tools/check.mjs` |
| `check-ui.mjs` | 文档站 UI 规范校验 |
| `check-house.mjs` | House App 外壳校验 + 工单进度表核对 |
| `check-contrast.mjs` | 夜昼语义键对比度成对校验 |
| `check-conformance.mjs` | token / 规范一致性校验 |
| `check-doc.mjs` | 文档结构与内容校验 |
| `check-fonts.mjs` | 字体族 / 字号 / 字重校验 |
| `check-surface-radius.mjs` | UI-27 页面状元素圆角漏挂校验 |
| `check-single-source.mjs` | SS-1 单一来源：页面不许重写组件 face / 自造第二份实现 |
| `check-elevation.mjs` | UI-28 线影校验（warn 级，永远 exit 0） |
| `check-hero.mjs` | v1 存档 hero 校验（默认不跑） |
| `check-workbench.mjs` | R164 工作台结构回归：三栏几何 / 右栏外壳无圆角无关闭件 / 32 卡样本可滚不裁 / 预览内容归属当前卡（FAIL → exit 1） |
| `status.mjs` | 一条命令看门禁、指纹、当天最后几条播报 |
| `patrol.mjs` | 只读巡检：跑默认检查、比上次快照，有变化才报 |

## 播报与接卡

| 脚本 | 作用 |
| --- | --- |
| `changelog.mjs` | 文件 hash diff + 门禁结果写进当天日报 |
| `next-task.mjs` | 两条线各出下一张卡（文件区块 + ≤3 判据 + 1 条命令）；`--publish` 写 `docs/process/QUEUE.md` |

## 生成物构建

| 脚本 | 作用 | 真源 |
| --- | --- | --- |
| `build-icons.mjs` | 生成 `design-system/icons.js` | `icons/pixelarticons/*.svg` |
| `build-sprites.mjs` | 把 `sprites.json` 内联进基线页 `#sprites-data` 块 | `assets/sprites.json` |
| `sync-storybook-entry.mjs` | 从 `storybook-ui.html` 同步生成根 `index.html`（生成物，勿手改） | `storybook-ui.html` |
| `export-figma-variables.py` | 导出 DTCG JSON + Figma Variables zip 到 `exports/` | `design-system/tokens.css` |
| `build-morandi.py` / `build-morandi-v2.py` | 重绘莫兰迪场景资产件（v1 / v2） | 参考插画 |

## 测量、比对与探针

| 脚本 | 作用 |
| --- | --- |
| `pixdiff.py` | 像素级截图比对：差一格就报出来 |
| `measure-light.py` | P1c 光线区间覆盖 / 空白行 / 落点中位数判据 |
| `measure-shelf.py` | P2 书架判据 |
| `check-morandi.py` | 莫兰迪资产包验收闸门 |
| `extract-ref-assets.py` | 从参考插画按 bbox 拆件到 `assets/illustration/` |
| `shot.mjs` | 舞台截图（headless，不弹窗） |

## 子目录

| 目录 | 作用 |
| --- | --- |
| `memoryspace-pixel/` | MemorySpace 像素肖像探针脚本（早期 Phase A 风格验证，不在外壳主线） |
