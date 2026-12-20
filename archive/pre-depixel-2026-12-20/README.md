# 快照 · 去像素化迁移前基线（2026-12-20）

> 用途：UI 外壳去像素化改造前的完整基线快照。迁移期间若需回滚或对照，以本目录为准；本目录冻结，不再修改。
> 快照时间：2026-12-20（Asia/Shanghai）；git HEAD `d72c442bbbd58da774b38ddab576bede08bb7dcf`。

## 1. 工作树状态（快照时）

- 已修改未提交：`house-app.html`、`tweaks.html`
- 未跟踪（Phase A 像素肖像产物，画面层，不属于本次迁移）：`assets/memoryspace/`、`tools/memoryspace-pixel/`
- 快照复制的是**工作树当前内容**（非 HEAD），关键文件 sha1 已逐一校验与源文件一致。

## 2. 基线门禁（迁移前实测，非通过声明）

`node tools/preflight.mjs`：5 项 FAIL，2 项 PASS。

| 门禁 | 结果 |
| --- | --- |
| conformance | FAIL · check-conformance 4 error / 0 note |
| ui | FAIL · 运行时画布 2 个（check-ui 17 error） |
| contrast | PASS · 0 error / 0 warn（22 键，夜昼成对） |
| doc | FAIL · [S6] 色板标签内容不对 |
| house | PASS · 0 error / 0 warn |
| fonts | FAIL · 1 error |
| base | FAIL · check.mjs 路径 ENOENT（工具项） |

来源指纹（preflight 输出）：
- `design-system/tokens.css@d9d951b5`
- `design-system/components.css@bb65a3a7`
- `design-system/icons.js@5f3e83c7`
- `storybook-ui.html@7e05d529`
- `tweaks.html@61e0437b`
- `house-app.html@56ca24a5`

## 3. 评审后锁定决策（2026-12-20）

| 项 | 决策 |
| --- | --- |
| 圆角 | 采用最常见的标准圆角；弃用切角台阶（`--cut-corner*`） |
| 图标 | **保留**现有 pixelarticons 像素图标体系：不换集、不圆化重绘、`crispEdges` 与登记名不变 |
| 字体 | **保留**现有字体系统：Doto 标题 + DM Mono 正文/控件/微字，中文落系统字；不换字族 |
| 其余项 | 由执行线按标准现代 UI 方案定（见下节「迁移范围」） |

### 迁移范围（执行线自定部分）

- 切角台阶几何 → 标准圆角档位；控件不再走 `clip-path` 多边形
- bevel / rim / sheen 四向受光暗边 + 硬投影 → 平面化标准件（底色 + 细描边或柔和低透明投影）
- `--tex-glass` 2×2 像素网格 → 常规毛玻璃（保留一层模糊与降级策略）
- 组件内像素图形：Loader 块环、8×8 方块 dot / checkmark → 常规形态
- 规范文档与检查门禁同步改写；画面层规则不动

### 边界（不动）

- **画面/插画层**：房间插画、家具、角色 sprite、`portrait.js` 逐格绘制、ART 20 键色板、插画帧动画 `steps(16,end)`、Web Audio 方波音效、`assets/memoryspace/` 像素肖像——保留像素风
- `archive/v1/` 与历史快照冻结，不改值

## 4. 目录清单

```
pre-depixel-2026-12-20/
├── design-system/          # 唯一值来源整包（tokens / components / icons / pill-tab / spec / fonts / tweaks / assets）
├── pages/                  # storybook-ui.html / tweaks.html / house-app.html / portrait.js / index.html
└── docs/                   # DESIGN.md（历史）、DESIGN-UI.md（= design-spec.md 副本）、TYPE-RULES.md
```

### 关键文件 sha1（前 8 位 → 全量）

| 文件 | sha1（前 8） |
| --- | --- |
| `design-system/tokens.css` | `d9d951b5` |
| `design-system/components.css` | `bb65a3a7` |
| `design-system/icons.js` | `5f3e83c7` |
| `design-system/pill-tab.js` | `4dd530f3` |
| `design-system/AI-GUIDE.md` | `20f22748` |
| `pages/storybook-ui.html` | `7e05d529` |
| `pages/tweaks.html` | `61e0437b` |
| `pages/house-app.html` | `56ca24a5` |
| `pages/portrait.js` | `ca050224` |
| `docs/TYPE-RULES.md` | `a2414793` |
