# R107 · 工单盘点（2026-12-20）

> 编号：R107 ｜ 状态：**历史 · 盘点记录** ｜ 日期：2026-12-20 ｜ 分支：`design-tweaks`

## 1. 现有工单与状态（实测，非记忆）

| 文档 | 性质 | 状态 | 证据 |
|---|---|---|---|
| `R102-atoms-p2-workorder.md` | 施工单（W0→W5） | **W0 已提交，W1–W5 未开工** | `git log` 有 `414ee10 W0: numeric radius tokens…` |
| `R105-day-w1-workorder.md` | 施工单（Day W1） | **已执行，在工作树未提交** | `git diff` 显示 neutral 0/50/100/200/300/400 全换、450/600 已加、`.memory` 已换 `surface-default`、`.item-card` 已换 `overlay` + `box-shadow:0 0 0 1px var(--line-2), var(--shadow-rest)` |
| `R106-alert-empty.md` | 提案（不是工单） | **缺可执行工单** | 只有规格与 OPEN-17…20，没有步骤/验收命令 |
| `R101-p2-atoms.md` §9–10 | 决策 + 待决 | D1–D12 已定；OPEN-1…10 未回填 | 文件内 |
| `R103-containers.md` §12 | 待决 | OPEN-7…10 未回填 | 文件内 |

## 2. 门禁实测（当前工作树）

```
check-contrast: 0 error / 0 warn（22 键，夜昼成对）
  昼 border-subtle/surface-default = 3.15（达标）
  昼 border-subtle/surface-overlay = 3.39（达标）
check-house:    0 / 0
check-ui:       18 error   ← 基线 17，多的一条是 [UI-09] 导航应有 3 章，实测 2
```

结论：R105 的色板数值已进工具校验且通过；`check-ui` 的 +1 与配色无关（导航章节数），属另一条线的改动。

## 3. 需要回填/修订的地方

1. **R102 与 R105 有重叠**：R102 的 W0 曾把「day 投影 / day 材质」写进执行项；R105 之后 day 语义与投影以 R105 为准。R102 需加一句「W0 中 day 部分已由 R105 取代，勿重复改」。
2. **R102 W3（Toggle/Slider）缺三条**：① 轨道 pill 是 D1「r ≤ h/3」的唯一例外，需写明；② 拇指颜色有 A（ink，规格原值）/ B（白 + 影，实拍更清爽）两案，未定；③ 尺寸只有 48×24 一档，是否有 40×22 的小档未定。
3. **R102 W1（Button）需同步**：R105 把 `neutral-450/600` 定义成「昼禁用字 / 昼次级字」，Button 的 disabled 与 secondary 文本现在依赖它们，验收值要按 R105 §3 的表（15.72 / 7.10 / 3.33）改。
4. **OPEN-15 关闭**：`line-3` 是不透明混合，正确值为对卡 3.72 / 对页 3.45，达标。此前按 alpha 合成算出的 2.92 是错的，R105 §3 表需改。
5. **R106 的 `<480` 堆叠顺序**：R106 建议「主在上」，与现有 `column-reverse`（主在下）相反，属行为改动，必须用户拍板后才能进工单。

## 4. 缺的工单（按可执行度排序）

| 优先级 | 建议新工单 | 来源 | 阻塞项 |
|---|---|---|---|
| P0 | **R108 Alert + Empty 施工单** | R106 提案 | OPEN-17/18/19/20 未拍板（可先按建议值写，标「待确认」） |
| P0 | **R105 验收与提交** | 已在工作树 | 只需按 §5 模板回执 + 提交，不需新工单 |
| P1 | **R102 补丁版（W1/W3/W5 数值同步 R105）** | R102 | OPEN-21（拇指颜色）、OPEN-3 是否仍取 A |
| P2 | Tag + Badge 合并口径 | 缺口表 A 组 | 需要先定「Tag 与 Badge 的语义边界」 |
| P2 | Stat + Meter | 缺口表 A 组 | 无 |
| P3 | Field 家族扩容（textarea / search / select） | 缺口表 C 组 | 无 |

## 5. 待决策总账（当前所有 OPEN）

| 编号 | 内容 | 现状 |
|---|---|---|
| OPEN-1…6 | Field 字号、噪点、Primary 投影、sm 圆角、tab-add 圆角、底栏恒暗 | 未回填 |
| OPEN-7…10 | Card hover、Sheet 圆角、Empty 图标座、List 选中 | 未回填（R106 的 Empty 规格已给出建议值） |
| OPEN-11 | 卡片是否降到 L97.6 留材质 | **已答：A，保持 99.3，材质走边 + 影** |
| OPEN-12 | 是否拆 `--color-chrome-thumb` | 未回填 |
| OPEN-13 | minimal 主题去留 | 未回填 |
| OPEN-14 | warning 用 amber-600 / 700 | 未回填 |
| OPEN-15 | line-3 是否达 3:1 | **已关闭：3.72 / 3.45 达标** |
| OPEN-16 | day `--sheen-face` 50% 太强 | 未回填 |
| OPEN-17 | `.alert-dialog` 是否改名 `.alert` | 未回填 |
| OPEN-18 | `<480` 按钮堆叠主在上 | 未回填 |
| OPEN-19 | 弹窗标题 display 20 / mono 15 | 未回填 |
| OPEN-20 | Empty 默认透明底 | 未回填 |
| OPEN-21 | Toggle 关态拇指 ink / 白 | 未回填（新） |
