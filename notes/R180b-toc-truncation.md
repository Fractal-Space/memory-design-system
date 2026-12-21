# R180b · 目录 3 条标题被省略号截断（R124「零截断」回归）

## 1 现象（实测，1440×900）

`#worktoc` 三条 `worktoc__item` 的文字列溢出被截断：

| 条目 | 需要宽 | 实得宽 | 显示 |
| --- | --- | --- | --- |
| 02 Semantic roles | 118 | 115 | `Semantic rol…` |
| 10 Opacity levels | 118 | 115 | `Opacity level…` |
| 11 Material surfaces | 143 | 115 | `Material surf…` |

行盒模型（实测）：行宽 **167**（面板 200 − 左 16 − 右 17），内部 `padding-left 20 / idx 20 / gap 8 / label 115 / padding-right 4`。
缺口 3–28px，靠调 padding 补不回来（把 indent 与 gap 全清零也只到 135 < 143），所以必须让文案变短。

## 2 改动（`storybook-ui.html`，3 处）

1. 三张卡挂短名：`#roles data-toc-short="Roles"`、`#alpha="Opacity"`、`#material="Surfaces"`。
2. 生成 toc 行时把短名写成 `data-short`，`title` 仍保留全名做悬浮提示。
3. 插入后加一次 fit pass：**只在量出溢出时**替换成短名（`label.scrollWidth > clientWidth + 1`）。

为什么不用无脑缩短：中文标题（「材质表面」等）本来只有 4 字，不溢出；fit pass 用实测宽度判断，中文模式不会被误改成英文短名，也不需要给 i18n 加键。

## 3 改后实测

- 溢出行 **3 → 0**；目录渲染为 `01 Color ramp / 02 Roles / … / 10 Opacity / 11 Surfaces / 12 Button …`。
- `docH` 12,543 不变（行高仍 32，行数不变）。
- 门禁：preflight 0 项未过、workbench 4/4。
- 证据：`preview/p4/r180-1440-toc.png`（左侧目录 `02 Roles`，无省略号）。

## 4 剩余

面板只有 200 宽是硬约束（1440 三栏 200+720+424+48+48 = 1440 已满）。再出现更长标题时，同一套 `data-toc-short` 照抄即可；若想彻底不依赖短名，就得在 R157 M6 里把左栏加宽或改两级目录。
