# Design System 验收规范

状态：执行中  
日期：2026-11-30

## 1. 验收原则

只看可复现证据，不看“应该没问题”。

- A 级：文件结构、引用、哈希、语法、链接，可自动验收。
- B 级：CSS 合并完整性、token 覆盖、组件规则位置，可静态验收。
- C 级：视觉一致性，必须有浏览器截图或人工目视；本次按约束不启动 Chrome，交给页面所有者在浏览器中确认。

## 2. 结构与单一来源

### DS-01 包结构

`design-system/` 必须包含：

```text
design-system/
├── tokens.css
├── components.css
├── icons.js
├── pill-tab.js
├── fonts/
├── assets/logo/logo-mark-48.png
├── spec/ui-contract.md
├── spec/design-spec.md
├── spec/material-spec.md
├── README.md
└── AI-GUIDE.md
```

不得包含：`storybook-ui.html`、`house-ui.html`、`tweaks.html`、`daily/`、`preview/`、`archive/`。

### DS-02 根目录去重

以下路径在根目录必须不存在：

```text
tokens.css
components.css
tokens-ui.css
components-ui.css
icons-ui.js
pill-tab.js
fonts/
```

验收命令：

```bash
for f in tokens.css components.css tokens-ui.css components-ui.css icons-ui.js pill-tab.js fonts; do
  [ -e "$f" ] && echo "DUPLICATE $f" || echo "OK $f"
done
```

### DS-03 页面引用

三个页面只能出现：

```text
design-system/tokens.css
design-system/components.css
design-system/icons.js
design-system/pill-tab.js
```

不能出现根目录裸名：

```bash
rg -n 'href="(tokens|components|tokens-ui|components-ui)\.css"|src="(icons-ui|pill-tab)\.js"' \
  storybook-ui.html house-ui.html tweaks.html
```

结果必须为 0。

## 3. 合并正确性

### DS-04 token 文件只含 token

`design-system/tokens.css` 允许：

- 注释
- `@font-face`
- `html {}`
- `:root {}`
- `:root[data-mode] {}`
- CSS 变量声明

不允许组件选择器，例如 `.btn`、`.field`、`.pillbar`、`.item-card`、`.type-title`。

### DS-05 组件文件含完整组件层

`design-system/components.css` 必须包含：

- 原 `components.css` 的组件几何与 House 外壳。
- 原 `tokens-ui.css` 末尾的标题/大小写规则。
- 原 `components-ui.css` 的 v2 覆盖。

必须保留这些选择器：

```text
.btn
.field
.tabbar
.pillbar
.item-card
.type-display
.type-title
```

### DS-06 关键覆盖顺序

在 `components.css` 内，以下文本顺序必须成立：

```text
/* ---------- 大小写规则 ---------- */
```

出现在 `components-ui.css` 合并段之前，且在 `components.css` 原组件几何之后。

### DS-07 变量覆盖

`tokens.css` 内重复变量必须以后值胜出。重点抽查：

```css
--font-text
--font-pixel
--type-body-size
--type-pixel-sm
--focus-color
```

值必须取 v2 段，不得被旧值反覆盖。

## 4. 资源与语法

### DS-08 字体

`fonts/` 必须包含 `tokens.css` 引用的全部 woff2：

```text
silkscreen-latin-400.woff2
dm-sans-latin-var.woff2
fusion-pixel-12-sc.woff2
doto-latin-var.woff2
dm-mono-latin-400.woff2
```

### DS-09 CSS 可解析

用静态解析器检查：

- 花括号平衡；
- 没有未闭合注释；
- 没有空 `url()`；
- `@font-face` 的 `src` 路径存在。

### DS-10 JS 可解析

`icons.js`、`pill-tab.js` 以及三页内联脚本通过：

```bash
node --check <file>
```

不允许 `SyntaxError`。

### DS-11 链接

对 `design-system/README.md`、`AI-GUIDE.md`、`spec/ui-contract.md`、`spec/design-spec.md`、`spec/material-spec.md` 与三页做本地路径检查：

- `href` / `src` 指向的本地文件必须存在。
- 0 missing。

## 5. 页面回归

### DS-12 静态门禁

在允许的静态范围内执行：

```bash
node tools/check-conformance.mjs
```

必须 `0 error / 0 note`。

`check-ui` / `preflight` 涉及 Chrome 探针，本次不执行，不得写成 PASS。

### DS-13 人工目视

页面所有者需在浏览器中确认：

- 标题大小写：H1 全大写，h2/h3/h4 小写。
- 按钮：`.btn` 主/次/图标三态正常。
- 输入：`.field` 边框、focus、placeholder 正常。
- Tab：`.pillbar` 滑块位置与宽度正确。
- 卡片：`.item-card` 标题、正文、状态字号正常。
- 主题：day / night 切换后语义色正确。
- 移动端：375 宽无横向溢出。

任意一项失败，合并验收不通过。

## 6. 外部 AI 指引

### DS-14 AI-GUIDE 完整

`AI-GUIDE.md` 必须包含：

- 两个 CSS 的加载顺序。
- token 只读 L2 语义色，不直接用 L1 原始阶。
- 禁止新增 hex / rgba / 第二套色板。
- 图标只能 `uiIcon()` / `uiGlyph()`。
- 组件最小示例。
- House 专用绝对定位类的禁用清单。
- 验收清单。

## 7. 仓库与部署

### DS-15 仓库

- 根目录为完整项目；`site/` 不存在。
- 站点独有文件已归档到 `archive/site-2026-11-30/`。
- `git status` 干净；新仓库远端在推送前配置。
- 不保留旧 Pages workflow 作为自动部署入口。

### DS-16 线上旧站

删除 `site/` 不等于自动下线旧 Pages；线上旧站是否保留由仓库所有者决定。本次只停止继续发布旧包，不伪称已下线。

## 8. 结果记录

验收完成后在 `daily/YYYY-MM-DD.md` 记录：

- 执行命令与结果；
- 通过 / 失败项；
- 未执行项与原因；
- 人工目视是否完成。

禁止只写“已优化”。
