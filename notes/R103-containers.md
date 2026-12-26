# R103 · P2 容器 / 浮层 / 导航组设计（提案，未落代码）

> 编号：R103 ｜ 状态：**待决 · 老提案待销账**（2026-12-21 盘点：OPEN-7…10 多数已被 R112b/R115a/R133/R134 覆盖，待逐条核对关单）｜ 日期：2026-12-20 ｜ 分支：`design-tweaks`

> 承接 `notes/R101-p2-atoms.md`（原子层 D1–D12）与 `notes/R102-atoms-p2-workorder.md`（施工单）。
> 本组只管**结构件**：Card、Plate、List、Menu、Sheet、Empty state、底栏容器；原子（Button/Field/Toggle/Badge/Tab/Loader）不在这里重复。
> 同一套总则：偏大圆角方形 + 三通道薄材质 + 两档柔影 + Day 主态。

## 1. 表面层级（Surface ladder）

| 级 | 件 | 面 | 边 | 影 | 备注 |
| --- | --- | --- | --- | --- | --- |
| L0 | 页面底 | `--color-surface-default` | — | — | 不再铺第二层面板 |
| L1 | Card / Plate / List--boxed | `--color-surface-overlay` | 1px `--line-2`（plate/list 用 `--line-3`） | `--shadow-rest`（Plate 不带影） | 静态件只浮 1 步 |
| L2 | Menu / Popover / Tooltip | overlay | 1px `--line-2` | `--shadow-raised` | 必须与锚点 4px 间距 |
| L3 | Sheet / Dialog | overlay | 无外边（靠影 + scrim） | `--shadow-raised` + scrim | 唯一可压内容的层 |
| 凹面 | 输入井 / 禁用面 / 关态开关 | `--color-surface-sunken` | 1px `--line-1`~`3` | 无 | 不参与阶梯，只表示“凹” |

- 材质三通道（面渐变 / 1px 上沿内光 / 柔影）在这组里**只给 L1 及以上**；L0 与凹面平涂。
- scrim：`--color-ink-950` 40%（夜）/ 32%（昼），不用 `--alpha-popup` 的 overlay 混色——亮底混 overlay 会变成“白雾”，压不住内容。
- 一屏只允许一个 L3；L2 可以叠在 L3 上（sheet 里的 menu）。

## 2. Card（`.item-card`）

| 项 | 现值 | 新值 |
| --- | --- | --- |
| 宽 | 280 | 280 |
| 圆角 | 0 | 16 |
| 边 | 无 | 1px `--line-2` |
| 面 | `surface-default`（和页面同色，靠底色分不出卡） | `surface-overlay` + 面渐变 |
| 影 | 无 | `--shadow-rest` |
| 内距 | 24 | 16（`--space-16`） |
| 块间距 | 16 | 12 |
| 图 | 满宽、直角 | 满宽减内距、圆角 12（16−4）、`image-rendering:pixelated` 保留 |
| memory 块 | `surface-inverse`、内距 8/12、直角 | 同面 + 圆角 12 + 内距 10/12 |
| 标题 | 20 Doto lower | 保持（`--type-heading`） |
| 脚注 | 12 mono secondary，末项 primary | 保持 |

- hover：只抬影到 `--shadow-raised`，**不位移**（卡片位移会和内部像素图对不齐）；press：回 rest + `translateY(1px)`。
- 焦点：`outline:3px solid var(--focus-color);outline-offset:2px`（卡片若可点）。
- 行卡 `[data-layout="row"]`：图 88×88、圆角 12、图左文右，内距同 16；角标压在图上时向内缩 8。

## 3. Plate（`.plate`，静态容器）

| 项 | 现值 | 新值 |
| --- | --- | --- |
| 结构 | 本色铺底 + 内缩 1px 面（两层裁剪） | 单层：1px `--line-3` 边 + `surface-overlay` 面 |
| 圆角 | 台阶 | 16 |
| 内距 | 12 + 1 | 12 |
| 影 | 无 | 无（静止件不浮） |
| 分隔 | `.rule` 1px `--line-3` | 1px `--line-1`，左右缩进 12，上下 12 |

- Plate 是“容器基线”：Card 比它多一层影，Menu 多一层影 + L2 边。

## 4. List（`.list` / `.list--boxed` / `.list__row`）

| 项 | 现值 | 新值 |
| --- | --- | --- |
| 外层 | `--boxed` 两层裁剪 | 圆角 16 + 1px `--line-2` + overlay + 内缩 4 |
| 行高 | 48 | 48（不改） |
| 行圆角 | 0 | 12（16 − 4 内缩） |
| 行内距 | 12 | 12；glyph 24、value 12、chevron 16 不变 |
| hover | text 12% 平涂 | text 6% 平涂（圆角后重色块显脏） |
| press | text 20% | text 10% |
| 选中 | 14% 紫 + 左侧 2px 竖条 | 12% 紫 + `inset 0 0 0 1px color-mix(primary 40%)`；**删竖条**（圆角内竖条会顶出弧边） |
| 分组 | 32 高、12 mono、letter-spacing .08em | 保持，颜色 secondary |
| danger | 字红 | 保持 |

- 行与行之间**不加分隔线**；需要分组时用 `.list__group` 标签 + 8 间距，不用 rule 切。
- 命中：整行 48 已是 target，不加 `::after` 扩展。

## 5. Menu（`.menu`）

| 项 | 现值 | 新值 |
| --- | --- | --- |
| 宽度 | 224 | 224（`--space-8 × 28`），最小 160 |
| 圆角 | 台阶 | 16 |
| 边/影 | 两层 inset + 2px 硬投影 | 1px `--line-2` + `--shadow-raised` |
| 内距 | 8 0 | 6 |
| 行 | 40 面 / 48 命中、直角 | 40 面 / 48 命中、圆角 10、内距 10、gap 8 |
| 分组标签 | 32 高 | 32 高，内距 10 |
| 分隔 | 无 | 1px `--line-1`，margin 6 10 |
| 危险项 | 红字 | 红字 + hover 红 8% 面 |

- 定位：与锚点 4px 间距，右对齐锚点右边；视口边距 8。向上弹出时 4px 反向。
- 动效：`opacity 0→1 + translateY(-4px)→0`，120ms linear；关闭不等动画。
- 键盘：上下键移动、Enter 触发、Esc 关闭、focus 跟随高亮项（roving tabindex）。

## 6. Sheet（`.sheet` / `.sheet__panel` / `.sheet__body`）

| 项 | 现值 | 新值 |
| --- | --- | --- |
| 遮罩 | overlay × `--alpha-popup` | `ink-950` 40%（夜）/ 32%（昼），160ms |
| 面板 | 满宽、直角、1px top 边 | 满宽、**上圆角 20 / 下角 0**、overlay、无 top 边、`--shadow-raised` |
| 把手 | 无 | 36×4、圆角 2、`--line-2`，距顶 8 居中 |
| 头 | 无固定结构 | 56 高：标题 20 Doto + 右侧关闭 32 视觉/48 命中 |
| 内距 | 0（内容各写各的） | 头 0 20；主体 0 20 20；块间距 12 |
| 底 | `padding-bottom:--size-home-area` | 同（34）+ 动作区 48 按钮满宽、间距 8 |
| 进入 | `translateY(100%)` 320ms | `translateY(16px) + opacity 0→1`，200ms linear（不做整屏上滑，避免和像素图错帧） |
| 高度 | 内容撑开 | `max-height:80vh`，主体内部滚动，头/底固定 |

- 语义：`role="dialog" aria-modal="true" aria-labelledby`；打开时焦点进面板首元素，Esc 与点遮罩关闭，关闭后焦点回触发点。
- 一屏一个 sheet；sheet 内不再开第二个 sheet（用 menu 或分段）。

## 7. Empty state（`.empty-state`）

| 项 | 新值 |
| --- | --- |
| 布局 | 垂直居中，gap 8，内距 24 |
| 图标座 | 48×48、圆角 12、面 `color-mix(primary 10%, overlay)`、图标 24 primary |
| 标题 | 20 Doto lower，primary |
| 正文 | 14/20，secondary，`max-width:28em` |
| 动作 | 可选一颗 `.btn--secondary.btn--sm`；没有就只留两行字 |
| 面 | 不需要自己的底色（旧版平涂 `surface-sunken` 会读成“坏块”） |

## 8. 底栏容器（`.tabbar`，只定容器层）

- 高 64 = 8 padding + 48 pill；底部 `--size-home-area` 34 不进容器。
- 覆盖件恒暗玻璃（`chrome-island` + `--alpha-*`），Day 主态也不改——它压在深蓝房间上（R101 §2.3、OPEN-6）。
- 底板圆角：跟 pillbar 轨（14），外层不再加第二层容器；`tab-add` 圆角 14（OPEN-5）。
- 底栏不投影、不描边；可读性靠 scrim 渐变（`tabscrim` 保留）。

## 9. 间距与内距（唯一表）

| 位置 | 值 | token |
| --- | --- | --- |
| 卡片 / plate 内距 | 16 / 12 | `--space-16` / `--space-icon-pad` |
| 列表行内距 | 12 | `--space-icon-pad` |
| 弹层内距 | 20 | `calc(var(--space-16) + var(--space-1) * 2)` |
| 页边 | 24 | `--space-page` |
| 块间距 | 12 | `--space-icon-pad` |
| 图标-字 | 8（sm 4） | `--space-label-gap` |
| 浮层与锚点 | 4 | `calc(--space-1 × 2)` |

## 10. 层级与动效

| 层 | z | 动效 |
| --- | --- | --- |
| 页面内容 | 0 | — |
| 顶栏 / sticky | 3 | — |
| 底栏 | 4 | — |
| scrim | 5 | 160ms opacity |
| Sheet | 6 | 200ms opacity + 16px 位移 |
| Menu | 7 | 120ms opacity + 4px 位移 |
| Toast | 8 | 进入 160ms / 停留 4s / 退出 120ms |
| Tooltip | 9 | 120ms |

- 全部 linear（沿用 `--easing-linear`）；不用 spring，不用 `scale`。

## 11. 验收数值

| 件 | 量什么 | 期望 |
| --- | --- | --- |
| Card | 圆角 / 内距 / 边 | 16 / 16 / 1px |
| Plate | 圆角 / 边 | 16 / 1px，无影 |
| List boxed | 外圆角 / 行圆角 / 内缩 | 16 / 12 / 4 |
| Menu | 宽 / 圆角 / 行高 / 行圆角 | 224 / 16 / 40 / 10 |
| Sheet | 上圆角 / 把手 / 头高 / 最大高 | 20 / 36×4 / 56 / 80vh |
| Empty | 图标座 / 圆角 | 48 / 12 |
| 底栏 | 高 / pill / 覆盖件面 | 64 / 48 / chrome-island |
| 全站 | `clip-path` 台阶 / 硬投影 / 四向 bevel | 容器层 0 |

## 12. 待决策（OPEN-7…10）

| # | 问题 | 选项 | 建议 |
| --- | --- | --- | --- |
| OPEN-7 | Card hover 是否抬影 | A 抬到 raised / B 不动 | A，抬影是最轻的“可点”提示 |
| OPEN-8 | Sheet 上圆角 | A 20 / B 16 | A，浮层比卡片大一档才分层 |
| OPEN-9 | Empty 图标座 | A 48 圆角 12 + 10% 紫底 / B 裸图标 | A，裸图标在空态里撑不住视觉 |
| OPEN-10 | List 选中 | A 12% 紫 + 1px 内环 / B 保留左侧 2px 竖条 | A，圆角内竖条会顶出弧边 |
