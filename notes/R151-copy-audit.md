# R151 · 全站「废话」审计（Evidence，不单独派单）

状态：**证据单**，结论已按归属拆进 R146 N3·N4 / R147；本线只改不冲突的部分（见 §5）。
口径：废话 = 对读者（设计师/工程师查文档）不产生新信息、或同一信息在页面上出现两次以上的文本。

## 1. 计数（`storybook-ui.html` 静态统计）

| 选择器 | 数量 | 性质 |
| --- | --- | --- |
| `.say` | 96 | 卡内说明句（含 `Do not:` 9 条） |
| `details.say-zh` | 32 | 每张卡多一个「中文」折叠行 |
| `.spec-caption` | 38 | 实现细节微字（`data-rows="3" · 20 单位 × 3 行…`、`6 tag 20 ｜ 8 badge 24 ｜…`） |
| `.count` | 12 | 章头/段头计数（`2 entries`、`11 entries`） |
| `.meta-label` | 33 | 卡片 eyebrow（`L2 · Semantic`、`Notice · Review`） |
| `.card-layer` | 11 | 卡片右上微字（`21 roles`、`8 roles`） |
| `<details class="fold">` | 2 | 长表折叠 |

## 2. 已确认的重复（同一信息出现≥2 次）

1. **计数三处**：目录行尾 `32 cards` / 章头 `11 entries` / 段头 `2 entries`。读者只需要目录那一处。
2. **卡片身份三处**：`eyebrow` 的 `L2 · Semantic` + `card-layer` 的 `21 roles` + 标题本身。
3. **中英双轨**：所有正文都有 `<p class="say">` + `<details class="say-zh">中文</details>`，而顶栏已有 EN/中 语言开关 → 同一句在 DOM 里存两套，且页面上多出 32 个「中文」折叠行。
4. **页脚通知**：`House 简约 UI · 待评审` 曾同时出现在顶栏与页脚 → 顶栏那份已由执行者 R147 T1 移走（CSS 116 行注释），此条已解决。

## 3. 属「给实现者看的、读者用不上」的文本

- `.spec-caption` 38 条，例如 `6 tag 20 ｜ 8 badge 24 ｜ 10 button sm 32 ｜…`、`w2 + line-3 · card / control`、`sheen-face-action + edge-inner`。
- 页面级 lead：`Every component is one entry. Variants live as stories inside it, not as separate cards.`（讲的是文档站自身的写法规则，属内部约定，不是读者要查的内容）。

## 4. 归属（避免重复派单）

| 项 | 归谁 |
| --- | --- |
| 卡内 `.say` 收紧到 ≤3 段、`Do not:` 句式去重 | **R146 N3**（执行者队列第 2 步） |
| `.say-zh` 32 个折叠行 → 是否并进语言开关 | **R146 N3**（同上），需拍板：删折叠 or 保留 |
| `.count` 三处重复 → 只留目录 | **R147 T3**（目录去章层时一并） |
| `card-layer` 与 `eyebrow` 二选一 | **R146 N4**（21 卡拆 4 组时一并） |
| `.spec-caption` 38 条降级（收进 fold / 只留 title） | **待拍板**，建议并进 N3 之后一批 |
| 页面级 lead（写作规则） | **待拍板**：删，或降为 12px 一行 |

## 5. 本线已直接改的（不与执行者冲突）

- **hero 副标题第二句删除**：`Read Foundations, Components in that order.` —— 与正下方按钮 `Start at Foundations` 完全同义，重复。中文同步删 `按 Foundations、Components 的顺序读。`
  - 改后：`The chrome, not the canvas.` / `外壳，不是画布。`（1440 实测截图 `/tmp/hero_copy_after.png`）
  - `preflight` PASS（`storybook-ui.html@82dfa8d8`）。

## 6. 顺手记录的真 bug（不是文案）

- 1440 下正文区 `Foundations` 大标题左侧的章节图标与其文字**重叠**（`✳` 压在 `F` 上），`Language` 段 `Foundations` 同样。位置：`.chapter-head` 的 icon 与 `h2` 间距。归 **R146 N4 拆组**时一并修，或单开小单。

## 7. 断言

1. 不动 `topnav`、不动 `.worktoc`、不动卡内 `.say`/`.say-zh`/`.spec-caption`——这三块在执行者 R147 / R146 N3·N4 手上，本线改即撞车。
2. 本单不产生代码改动（§5 除外，已单独记账）。
