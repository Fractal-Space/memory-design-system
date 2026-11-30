# SB90 · Preview 内容统一规范

> 2026-11-29 16:52 · `storybook-ui.html` · 只统一 Preview 内部，不动 Hero 入场、卡片内容、Preview 跟手逻辑。

## 一、实测不一致（改前）

| 位置 | 改前 | 问题 |
| --- | --- | --- |
| Preview 顶栏 | 无固定高度；桌面 / 抽屉各写一份 `padding:14px 16px` | 三端高度靠文字撑，彼此不等 |
| Story switch | `padding:8px 16px`，无固定高度 | 有 / 无 switch 的卡内容起始线不同 |
| Preview body | `padding:16px` | 内容离顶栏只有 16，和顶栏 14+文字不成节奏 |
| `.workpreview__live` | `gap:16px` | 演示块之间间距偏紧 |
| 直接预览源 | `.case-demo` / `.line-demo` / `.edge-demo` / `.toggle-demo` 自带 `margin-top:18px` | 第一条内容实际从 body 16 + 18 = 34 起，且每类源不同 |
| 宽度 | `max-width:none` 统一拉满 | 375 手机、407 pill 被强制吃满，固定画布失去中心 |
| Palette inspector | `gap:10px`、`palette-preview 168px`；≤1180 又切成 88px 双列 | 同一 Preview 在不同断点不是同一张图 |
| CSS 维护 | 桌面块与 ≤1279 块各复制一份 bar / switch / body / stage / live | 改一处漏一处，必然漂移 |

## 二、统一后的值

- `--preview-pad: 20px`
- `--preview-bar-h: 56px`
- `--preview-switch-h: 44px`
- `--preview-gap: 24px`
- Close：`32 × 32`，只在 ≤1279 抽屉 / sheet 显示；桌面右栏无 close。
- 直接预览源：`margin: 0 auto`，固定宽度（375 手机 / 407 pill）居中，块级源自然拉满；`.preview-source--fill` 仍 `width:100%; margin-inline:0`。
- Palette：单列、`gap:12px`、`min-height:180px`；≤1180 的双列布局在 Preview 内被强制单列。
- Empty：`min-height:160px`，垂直居中。
- Body：`overscroll-behavior:contain` + thin scrollbar，滚动不把页面带着走。

## 三、改动

- 新增一份 shared Preview chrome（`.workpreview` 变量 + bar / switch / body / stage / live / palette / empty），桌面右栏、1024 抽屉、720 底部 sheet 共用；删除两处重复定义。
- `.workpreview__live > *` 改为 `flex:0 0 auto; margin:0 auto`：清掉所有源自带的 `margin-top:18px`，固定画布回到中心，同时保留 SB88 的 `.preview-source--fill` 规则。
- 删除 `max-width:none`，不再强行取消 `.pill-row` / `.phone` 自有最大宽度。
- Palette 在 Preview 内统一 `grid-template-columns:minmax(0,1fr)`，`palette-preview` 的断点列位重置为 `auto`。
- 顶栏 56、switch 44、body 20、gap 24 全部走 `--preview-*`；三端不再各自写 padding。

## 四、自检

- 层级：Preview 顶栏 56 → story switch 44 → body 20；标题 14 / 上下文 12 保持主次。
- Padding：桌面 570 → 内容 530；1280 右栏 490 → 450；1024 抽屉 460 → 420；390 sheet → 350，统一 20。
- 移动端：≤1279 close 32×32 可见；≤719 sheet 沿用同一 bar / body；body 滚动不穿透。
- 多语言：没有新增硬编码文案；`Preview` / 空态沿用既有英文口径，上下文仍由卡片标题 + meta 动态拼接。
- 静态：CSS 括号平衡；7 段 inline JS `node --check` 全过。按浏览器硬约束未启动 / 接管 Chrome、Safari。

## 五、不要回退

- 不要把 bar / switch / body / stage / live 的样式复制回 `@media` 里；只允许在 media 写位置、宽度、高度、border 方向。
- 不要恢复 `.workpreview__live > * { max-width:none; margin-inline:auto }`；这正是 18px 顶距和宽度压缩的来源。
- 不要删除 `.preview-source--fill`，Hint / Alert / Notice 仍依赖它。
- 不要把 Palette 在 ≤1180 切回双列；Preview 内只允许单列。
