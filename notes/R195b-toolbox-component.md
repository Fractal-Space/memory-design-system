# R195b · Tool box 升为组件 + 玻璃/字形/尺度三轮修正

> 同日撞号：R195 已被 `R195-memory-display-design.md`（Memory 页陈列意象）占用，按 a/b 规则改 b。

> 触发：用户指「icon 太大了，而且实心底色太生硬，做成组件」。
> 落码：`design-system/components.css` 新增 §14、`house-app.html` 删同义页面规则。

## 1. 诊断（实测）

| 项 | 改前 | 问题 |
| --- | --- | --- |
| 底 `background-color` | `--color-chrome-surface` = `#FFF` **92%** | 92% 白 + blur 10px 在像素画上读成**实心白板**，与背景完全割裂 |
| 字形 | 20px（`--size-icon − --space-4`） | 44 的格里占 45%，像素字形笔画粗，读成「满格」 |
| 把手分隔 | `inset 0 -1px 0 --line-1` | 白底上一条灰杠，是全条最硬的一条线 |
| 外环 | 昼 `inset 0 0 0 1px --line-3`（3.37:1） | 玻璃板上描重环，越描越像贴片 |
| 归属 | 全部写在 `house-app.html` `<style>`（69–144 行） | **没有组件**，storybook 与 house 无法共用同一套规格 |

## 2. 落点

- `design-system/components.css` 新增 **§14 Tool box**：宽/内距/圆角/玻璃/影骨架/把手/格子态/字形尺寸全部收进组件，颜色与间距全走 token，0 新增 token。
- `house-app.html` 的 69–144 行整段替换为 4 行：`.toolbox{top/right/z-index}` + `@media(max-width:380px){--tool-size:44px}`。页面只剩定位与窄屏尺寸差异。

## 3. 定稿值

| 项 | 值 | 依据 |
| --- | --- | --- |
| 底 | `color-mix(in srgb, var(--color-surface-overlay) 78%, transparent)` | 92 → 78：留 22% 环境色透上来 |
| 顶光 | `linear-gradient(180deg, 白 34% → 白 12%)` | 只给**一道软顶光**（playbook 单侧光条款），读玻璃厚度 |
| 模糊 | `blur(calc(--blur-chrome-raised × 2.2))` = 22px，`saturate(1.02)` | 62% 时背后家具轮廓还透得出来，读成脏板；22px 才被平均成色晕 |
| 外环 | `inset 0 0 0 1px chrome-line 72%` | 弱环收边，昼不再描 `line-3` |
| 底影 | `var(--shadow-rest)` | 不加自定义影 |
| 字形 | `calc(var(--size-icon) − var(--space-8))` = **16** | 44 格里 16 = 36%，命中区不动 |
| 把手 | 32 高 + `margin-bottom: var(--space-4)`，**无分隔线** | 靠间距分组，不加第四条分隔手段 |
| 夜态顶光 | 白 14% → 白 4% | 34% 在深底上会把上半段冲成灰雾 |

## 3b. 尺度收口（第三轮，用户指「尺寸也是有点太大了」）

改前 52×182，占 375 舞台 **13.9% 宽 / 22.4% 高**；3 个 16 字形浮在 44 格里，**填充率仅 27%**（16/61 节距），读成一条细长白板。

| 项 | 改前 | 改后 | 依据 |
| --- | --- | --- | --- |
| 格 | 44（375）/ 48（390）**两档** | **40**（`calc(--size-icon + --space-16)`）**单档** | 40 格里 16 字形填充率 **40%**；两档并存是 R117 遗留，借本次一并收掉 |
| 宽 | `格 + 8` = 52 | `格 + 4` = **44** | 内距 4 → `--space-1`(2)，竖条不需要 4px 的呼吸 |
| 把手 | 32 + 4 = 36 | **20 + 2 = 22** | 一个 6 点把手吃掉 20% 条高，是最大的空白浪费 |
| 内距 | `--space-4` | `--space-1` | 同上 |
| 圆角 | `--radius-14` | **`--radius-10`** | 10/44 = 23%，与旧 14/52 = 27% 同一弧度观感，不因变小而变胶囊 |
| 字形 | `calc(--size-icon − --space-8)` | `--size-icon-sm`（仍 16） | 同一个值换成语义 token，不写算式 |
| 高 | 182 | **152** | 2+20+4+40+2+40+2+40+2 |

面积 9464 → **6688（−29.3%）**；`--tool-size` 全局 token（= `--size-target` 48，还被 `.tools` / `.btn--icon` 消费）**未动**，只在 `.toolbox` 作用域内本地覆写。`house-app.html` 的 `@media(max-width:380px)` 覆盖已删，页面只剩 `top/right/z-index` 三行。

**取舍（需知情）**：格 40 高，低于 HIG 44 的最小命中区。缓解项是宽仍 44、相邻只隔 2px、且这是常驻次级工具条。若要严格 44pt，唯一解是格回 44 + 只紧 chrome（48×166，−8.8% 高度、宽度反增）—— 也就是回到「看着还是大」。

## 3c. 实测（尺寸收口后）

| 档 | 条 | 按钮 | 字形 | 右缘 |
| --- | --- | --- | --- | --- |
| 375 昼 | **44 × 152** | 40 × 40 | 16 | 352 |
| 390 昼 | **44 × 152** | 40 × 40 | 16 | 359 |
| 375 夜 | **44 × 152** | 40 × 40 | 16 | 352 |

两档已统一，`--tool-size` 不再有 44/48 分叉。

## 3d. storybook 标本（第四轮，补「一组件一标本」）

原 `#tools` 卡只演 4 个**单按钮**状态（Default / Pressed / Selected / Focus），组件升成竖条后**没有容器标本**，`#tools` 的文案还停在「Place and Mode」两键时代。

- **新增故事**：`catalog.tools.stories` 由 1 条变 2 条 —— `Button states`（原样）+ `Rail`（`of:['.rail-demo']`）。
- **标本内容**：`Rest → Selected → Drag` 三条 44×152 竖条并排（各落一张 `--color-chrome-surround` 底板读玻璃），下方一行说明。
- **不复刻组件值**：`storybook-ui.html` 侧只加 4 条 —— `.rail-demo`（flex 列，gap 12）、`.rail-row`（flex wrap，gap 12）、`.rail-fig`（`flex:0 0 auto` + 16 内距 + `chrome-surround` 底）、`.rail-fig .toolbox{position:static}`（`.tools` 自带 absolute，进卡片要退回文档流，同 `.tools.sheet` 的做法）+ `.tb-grip{pointer-events:none}`。
- **夜态不造假板**：mode token 解析在 `:root`，嵌套 `[data-mode]` 翻不动 `--color-surface-overlay`，一造假夜板就得复制一遍值。改法是把组件选择器从 `:root[data-mode="night"] .toolbox` 放宽成 `[data-mode="night"] .toolbox`（行为不变，根节点仍匹配），标本里只写一句「flip Day/Night in the top bar」。
- **图标**：标本用 `<span class="glyph" data-icon="…">` 包一层。storybook 的 catch-all 水合只插裸 `<svg>`（`mhIcon`），不包 `.glyph` 就吃不到 `.toolbox .glyph svg{16}`，会还原成 24 —— 这是本轮实测抓到的坑。

实测（1440 视口，Preview 舞台 375 宽）：三条均 **44 × 152**、按钮 **40 × 40**、字形 **16**；夜态 `bg = ink 78%`、`gradient 14% → 4%`。

## 4. 实测（玻璃/字形那轮）

| 档 | 条尺寸 | 底 | 字形 |
| --- | --- | --- | --- |
| 375 昼 | 52 × 182 | `#FFF 78%` + blur 22 | 16 |
| 375 夜 | 52 × 182 | `ink 78%` + 顶光 14% | 16 |
| 390 昼 | 56 × 194（`--tool-size:48`） | 同上 | 16 |

命中区仍 44 / 48，未因字形缩小而变；`is-drag` / `prefers-reduced-transparency` / 无 backdrop 三档降级均保留。

## 5. 门禁

`preflight` **11/11 PASS**（`components.css@e21195c9`、`house-app.html@4832ebd5`）。
中途 `ui` 2 error / `doc` 探针缺失 / `radius` Node 崩，均因并行线写文件与 headless 残留；单跑各自 0 error，清 `headless=new` 后重跑全绿。

## 6. 未决

- ~~`--tool-size` 两档并存~~ → **已收**：单档 40，见 §3b。
- ~~storybook 没有 Tool box 标本~~ → **已补**：`#tools` 新增 `Rail` 故事（Rest / Selected / Drag 三态），见 §3d。
