# 交付前自检（所有线通用）

两条硬规则：①不新建色值；②不新建字号/字族。若与现有规范冲突，先改规范再改样式。

三条执行约束：只改 `tokens-ui.css` / `components-ui.css`；颜色只取 21 键；字号只用 7 档 token。

## 一、跑命令

```bash
cd /Users/d502/Desktop/apg/roomful
node tools/preflight.mjs
```

- 输出最后一行是 `PASS` 才算交付；`FAIL` 会列出哪一项没过。
- 回执写到 `.preflight/last.json`，含当次 `tokens-ui.css`、`components-ui.css` 等文件的 sha1 指纹——交付时把这段指纹一起贴出来，就能证明你用的是同一份来源。
- 基线图另跑 `tools/shot.mjs`（不在这条命令里，避免每次交付都等截图）。

## 二、发这段给任何一条执行线（可直接复制）

> 交付前先做两件事：①`cd /Users/d502/Desktop/apg/roomful && node tools/preflight.mjs`，必须看到 `PASS`；②把 `.preflight/last.json` 里的「来源指纹」一行贴进交付说明。
> 改样式只允许动 `tokens-ui.css`（值）与 `components-ui.css`（组件字体/字号）；颜色只取 21 键，字号只取 7 档 token，页面里不写 px、不写裸字族、不用像素字（Silkscreen / FPF10）；**正文 14/20，18 以上只做 Doto 标题，DM Sans 在 v2 停用**。
> 大标题 `h1` 全大写且只用英文；`h2/h3/h4` 全小写靠书写。规范见 `DESIGN-UI.md` §1–§2 与 `TYPE-RULES.md`。

## 三、抽查清单（不想跑脚本时，人工看这五条）

1. 页面 `<head>` 里有 `tokens.css`、`tokens-ui.css`、`components-ui.css` 三个 link。
2. 全文搜 `font-size:`，值里不出现 `px`。
3. 全文搜 `#` + 6 位十六进制，除样张/ART 区外不应有。
4. 全文搜 `Silkscreen`、`FPF10`、`font-pixel`，应为 0。
5. `h1` 里没有中文，`h2/h3` 渲染为小写。
