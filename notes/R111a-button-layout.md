# R111a · 顶栏 Export 收进按钮规范（布局第三维）

> 编号：R111a ｜ 状态：**已落码** ｜ 日期：2026-12-20 ｜ 分支：`design-tweaks`

> 编号唯一化：**R111a**（原始编号 R111 同日有 2 份；同组：R111b-floor-pool.md）。索引见 `notes/INDEX.md`。

日期：2026-12-20 · 分支 `design-tweaks` · 已落工作树（未提交）

## 1. 用户指认

顶栏 `Export` 看起来「像个按钮，但规范里查不到」。

## 2. 事实核对

它**是** `.btn .btn--sm .btn--secondary`，实测 `116×32 · r10 · padding 0 12 · gap 4 · 图标 16 · 标签 14（chrome 密度）`。查不到的原因不是「不在体系里」，而是**规范只写了「级别 × 尺寸」，没写布局**，而页面又给它加了三处私货：

| 私货 | 位置 | 与规范的关系 |
|---|---|---|
| `.nav-info` 16px 尾随徽标 | `index.html:126-128`（storybook 同） | 页面自建，`.btn` 体系里没有槽位；框套框，读成第二个控件 |
| 标签字号覆写 14 | `index.html:209` `.nav-open/.nav-export .label{font-size:var(--type-ui)}` | 规范 sm 是 `--type-micro` 12；覆写后它长得不像 sm |
| `.nav-help` 提示卡 | 同上 `:128` | `clip-path:var(--cut-corner)` + `4px 4px 0` 硬影，R101 已废的像素件 |

## 3. 改动

- **`--btn-label` 单一旋钮**（components.css）：`md → --type-ui`、`sm → --type-micro`、`lg → --type-body-size`；`.btn .label{font-size:var(--btn-label)}`。页面只许改这个 token，不许直接写 `.label` 字号。
- **顶栏密度例外写进规格**：`.topnav .btn--sm{--btn-label:var(--type-ui)}`（后代选择器才压得过 `.btn--sm` 自身声明），替换掉原来逐 class 的字号覆写。
- **`.btn__hint` 进 `.btn` 体系**：16、`opacity .66`（hover 1）、`color:currentColor`、不占内距；页面 `.nav-info` 三条规则删除，HTML 类名改 `btn__hint`。
- **`.nav-help` 去像素化**：`clip-path` + `4px 4px 0` → `r14` + 1px `line-2` + `--shadow-card`；删掉 `::before` 内缩补丁。
- **storybook 补标本**：按钮卡新增 `Layouts · sm 32` 四格（纯文字 / 前置图标 / 前置图标 + hint / 图标按钮）；`BUTTON_LEVELS` 从二级补到四级（+ tertiary / danger），"Show all states" 矩阵随之覆盖 4×3×6。
- **规格新增 §4.0.4 布局三型**：三型 × 三尺寸的槽位表、hint 不是第二颗按钮、标签字号只有 `--btn-label` 一个旋钮、chrome 密度例外、不许新增 `.btn--with-icon` 之类 class。

## 4. 门禁

- `check-contrast` 0/0（25 键）
- `check-house` 0/0
- `check-ui` **18**（回到基线；此前 19 的那条在这次改动后消失）
- `preflight` 5 FAIL（既有：conformance `tweaks.html` 9px、ui 运行时画布、doc S6 色板标签、fonts、base 路径）

## 5. 待定

- ⓘ 去留：`/tmp/r111_ab.png` 给出「保留（框套框）」与「去掉（说明卡仍靠 hover/focus 出现）」两版；未删，等确认。
- 规范内部还有一套旧口径没被 R101/R109/R110 覆盖：§0.2 第 3 条「像素件不靠圆角」、§4.4「角部只有台阶」、§3「49 阶 / 21 键」（实际 50 阶 / 28 键）。建议单开一单统一，否则规范里仍是两套说法。
