> **必读（2026-11-28）**：`DESIGN-UI.md` §1–§2 与 `TYPE-RULES.md`；颜色只来自 `tokens-ui.css`（21 键），组件字体只改 `components-ui.css`；交前跑 `node tools/check-conformance.mjs`。

# BRIEF · Token 卫生（页面不得自建第二套规范）

> 给执行者。目标：所有页面的字体/字号/颜色只能来自 `tokens.css` + `tokens-ui.css`，页面内部不许再定义同名变量或 `@font-face`；并加一条检查规则防复发。

## 0. 起因（已发生的事故）

2026-11-28 18:47，`tokens.css` 被拆成 `tokens.css`（L1/L3）+ `tokens-ui.css`（L2 语义色 + 字体/字号），并新立字体层级：h1 = Doto、正文 DM Sans、控件与小字 DM Mono，**像素字停用**。

原型页没有跟着变，因为它在自己 `<style>` 里写了 `:root{--font-pixel:'FPF10'…}` 和 `@font-face`，还只链了 `tokens.css`。结果：token 更新完全没传导，出图字体仍停在 Fusion Pixel 10，中间一度连颜色都丢了（窄屏整页变白、8 件 canvas 全黑）。这不是 token 系统失效，是页面绕过了系统。

## 1. 现状审计（2026-11-28 实测）

| 文件 | 链 tokens.css | 链 tokens-ui.css | 本地 `:root` | `@font-face` | `--font-pixel` 用量 |
|---|---|---|---|---|---|
| `house-ui.html` | ✅ | ✅ | 0 | 0 | 0 |
| `storybook-ui.html` | ✅ | ✅ | **1**（6 个键） | 0 | 0 |
| `preview/interaction-v3.html` | ✅ | ❌ | **1** | **1** | **27** |
| `preview/hero-v3.html` | ✅ | ✅ | 0 | 0 | 0（已修） |

`house-ui.html` 是唯一干净样板，按它的头部写法对齐。

## 2. 任务

### A · `preview/interaction-v3.html` 全量迁移（P0）

- 头部加 `<link rel="stylesheet" href="../tokens-ui.css">`，位置在 `tokens.css` 之后。
- 删掉 `@font-face{font-family:'FPF10'…}`（`tokens-ui.css` 已自带 Doto / DM Mono，`tokens.css` 自带 DM Sans / Fusion Pixel 12）。
- 删掉整条本地 `:root{--font-pixel…--type-pixel-sm:10px…}`。
- 27 处 `var(--font-pixel)` 按语义替换：标题类（h1/h2/卡片标题）→ `var(--font-display)`；正文/说明 → `var(--font-text)`；≤14px 的标签、chip、按钮、数字键 → `var(--font-mono)`。
- 写死的字号 10 / 20 / 30 / 40 换成 `var(--type-micro)`(12) / `var(--type-heading)`(20) / `var(--type-display-m)`(30) / `var(--type-display)`(40)；h1 的 60 → `var(--type-display-xl)`。
- hero 区的房间与地板颜色不要读 `--color-surface-*`（那是外壳色，夜值是 `#2D2C3C`），改读 `ART` 冻结表（同 `house-ui.html:180`），经 `--art-room` / `--art-floor` 注入。
- 注意 Doto 最小 32px：任何 <32px 的标题改用 DM Sans 700，不要用 Doto。

### B · `storybook-ui.html` 拆本地别名（P1）

- `:16` 的 `:root{--type-pixel-xs:12px;--type-pixel-sm:12px;--type-pixel-md:30px;--type-pixel-lg:40px;--type-hint-size:12px;--type-mono-lg:14px}` 整行删除。
- 删除前先确认页面内 0 处引用（实测只有定义行本身命中，直接删安全）。
- 若确实需要 `--type-mono-lg`（14px），改用 `tokens-ui.css` 的 `--type-ui`（14），不要新造键。

### C · 加检查规则（P0，防复发）

在 `tools/check.mjs` 里新增 `checkTokenHygiene()`，扫 `*.html` 与 `preview/*.html`，命中即报 error（带 `file:line`）：

| 规则 | 判据 | 建议码 |
|---|---|---|
| 必须两链 | 页面含 `<link>` 到 `tokens.css` 且到 `tokens-ui.css`，顺序 tokens 在前 | `TOKEN-LINK` |
| 禁止本地变量 | 出现 `:root{` 或 `html{--…:` | `LOCAL-ROOT` |
| 禁止自带字面 | 出现 `@font-face` | `FONT-DUP` |
| 禁止写死族名 | `font-family:` 后既不是 `var(--font-*` 也不是 `inherit` | `FAMILY-RAW` |
| 禁止写死字号 | `font-size:[0-9]+px`（`@media` 内允许 `--type-*` 计算例外） | `SIZE-RAW` |

允许例外白名单：`archive/v1/**`（冻结件）、`objects.js` / `icons.js` / `portrait.js` 内的 canvas 绘制常量。

### D · 回归

- `node tools/check.mjs`、`check-doc.mjs`、`check-house.mjs`、`check-fonts.mjs` 全部 0 error（`check-hero.mjs` 现有 16 error 是历史红，本次不动，只报不改）。
- `preview/interaction-v3.html` 重出 1440 / 900 两档图，与 `preview/interaction-v3-hero.png`、`-bento.png`、`-narrow.png` 对比，字体应是 Doto / DM Sans / DM Mono，不出现像素字。
- 审计表四项指标复跑，全部归零。

## 3. 禁改

`DESIGN.md`、token 值本身、`archive/v1/` 两份冻结件与 8 条符号链接、`sprites/`、`objects.js` 的绘制算法。改的只是"页面怎么读 token"，不是 token 是什么。

## 4. 一句话给执行者

> 把所有页面的字体/字号/颜色来源收敛到 `tokens.css` + `tokens-ui.css` 两处：删掉页面里的 `:root` 覆盖和 `@font-face`，把 `--font-pixel` 换成语义字体变量，再加一条 check 规则禁掉这四种写法。插画色走 `ART` 冻结表，不读外壳 token。
