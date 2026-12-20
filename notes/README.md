# notes/ — 施工单与过程记录

> 规范不在这里：当前外壳规范看 `DESIGN-UI.md`，画面规则看 `DESIGN.md`。本目录只放**派单施工单**、**提案/施工单记录**和**走查审计**。
>
> 纪律：现行施工单验收通过即删；历史记录只看不动；改文件名前先 grep `tools/`、根目录页面与 `docs/` 内的路径引用。

## 现行施工单（被脚本读取，勿改名）

| 文件 | 线 | 说明 |
| --- | --- | --- |
| `house.md` | Room html（House App） | 主屏外壳工单；`tools/check-house.mjs`、`tools/next-task.mjs` 会读取进度表，删单前先确认 0 轮未勾 |
| `storybook.md` | Storybook（文档站） | 文档站外壳工单；开工/收工断点写在本单 |

## R101 主线：外壳去像素化（当前提案与施工单）

| 文件 | 类型 | 说明 |
| --- | --- | --- |
| `R101-depixel-shell.md` | 迁移规划 | P1 tokens 已落地；P2 组件 / P3 页面 / P4 规范门禁批次；基线快照在 `archive/pre-depixel-2026-12-20/` |
| `R101-p2-atoms.md` | 提案 | P2 原子组件重设计；§9 决策 D1–D12，§10 待决 OPEN-1…6 |
| `R102-atoms-p2-workorder.md` | 施工单 | W0→W5 批次落点、验收数值与门禁命令；只含已决策项，OPEN 项未回填前跳过 |
| `R103-containers.md` | 提案 | P2 容器 / 浮层 / 导航组表面层级 L0–L3；OPEN-7…10 |
| `R104-day-palette.md` | 提案 | Day 配色诊断与重算（方案 B/A）；OPEN-11…14 |

## 历史记录（R91–R100，只看不动）

| 文件 | 内容 |
| --- | --- |
| `R91.md` | 旧描边 token 迁移：`--edge-outline-*` 下线与四处旧名处置 |
| `R93.md` | Room html 硬编码体检与优化单（裸 px / hex / rgb 盘点） |
| `R94.md` | Memories 图标与字号比例 |
| `R95.md` | Memories 文案大小写 + sheet 组标题轴心 |
| `R96.md` | Memories「add a memory」入口 |
| `R97.md` | tweaks 全量收口（按规范）+ 导出当前配色 |
| `R98.md` | Room html 全量对齐设计系统 |
| `R99.md` | 门禁清账：历史 FAIL 收口 |
| `R100.md` | Room html 音效设计（Web Audio 现场合成） |
| `R92-tweaks-preset-cards.md` | R92 · tweaks 预设色卡验收与待修（含 R97 段，正式版见 `R97.md`） |

## 走查审计

| 文件 | 内容 |
| --- | --- |
| `storybook-audit-2026-11-29.md` | Storybook 交互组件走查：文档演示旧默认、最新形态藏在页面级覆盖里；按文档做会复刻旧版 |
