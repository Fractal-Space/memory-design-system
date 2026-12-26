# SB98b · Storybook Token / Code 复制与静态包

> 2026-11-29。不是规范；落地 `copy-manifest.schema.json` 的复制契约，并把 Storybook 收成可部署的静态包。

## 1. 复制入口

- 所有 30 张卡页脚加 `Tokens`；20 张组件卡再加 `Code`。
- 按钮不改变卡片点击区：仍在 `.card` 内，但不进标题 / meta 的跳转监听。
- Tokens / Code 都按**当前主题**解析；当前页面未设 `data-mode="day"`，默认 `night`。

## 2. Tokens

- 只复制组件实际使用的 token，沿 `var()` 递归取依赖。
- 输出单个 scoped 块：`[data-rf="key"]{ --token: value; }`。
- token 值从 `:root` / `:root[data-mode="day"]` 的 CSSOM 读取，并保留 `color-mix()`、字体栈等原值；不写死 hex。
- token 卡（无 code registry 的 10 张）复制当前主题的全量 root token；组件卡只复制该组件链。

## 3. Code

- 输出一个 `[data-rf="key"]` 根节点：
  - `<style>`：当前主题 token 块 + 从 `document.styleSheets` 过滤出的组件 CSS；
  - `.rf-copy-stage`：当前 Preview 的 canonical 变体（clone 去掉 id / aria-controls / 非 tab 的 `tabindex=-1`）；
  - `<script>`：仅在该组件需要状态时输出真实状态机；
  - `<!-- Behaviour / States / Aria -->` 注释。
- 所有选择器加 `[data-rf="key"]` 前缀；去掉 `html` / `body` / `:root` / `#id` 选择器与 `!important`。
- 纯 CSS / 原生控件 `hasJS=false`，不塞空 `<script>`；事件只派 `rf:press / rf:change / rf:select / rf:longpress / rf:close / rf:toggle / rf:dismiss`。
- 字体不内嵌二进制，用 token 字体栈与 fallback；不引外部 CSS / JS。

## 4. 实现

- `copy-manifest.js`：`COMPONENTS` registry（key / card / source / states / behavior / aria / js），`SCRIPTS` 状态机，card→entry 映射，复制 UI。
- `storybook-ui.html` 末尾在 `</body>` 前加载 `copy-manifest.js`。
- 复制按钮 `data-copy-mode="tokens|code"`；`navigator.clipboard` 优先，`execCommand` fallback；toast 在底部。
- 代码用 `document.currentScript.closest('[data-rf]')` 找根；IIFE + `dataset.rfReady` 幂等；菜单 / tabs / sheet / dialog 都有键盘路径。
- 运行时 CSS 读取失败时，`Code` 返回 `Copy unavailable`；不伪造静态样张。

## 5. 静态包

- 输出到 `site/`，只带 Storybook 真正引用的文件：
  - `storybook-ui.html`、`index.html`、`house-ui.html`、`.nojekyll`、`README.md`
  - `tokens.css`、`tokens-ui.css`、`components.css`、`components-ui.css`
  - `icons-ui.js`、`pill-tab.js`、`portrait.js`、`copy-manifest.js`、`archive/v1/objects-legacy.js`
  - `assets/logo/roomful-mark-48.png`
  - `preview/room-backdrop-v8.png`、`notice-media.png`、`alert-media.png`
  - `fonts/` 5 个被引用的 woff2
  - `exports/roomful-figma-variables.zip`
- 不带整个 `preview/`（约 90MB，Storybook 只用 3 张）。
- `index.html` 0 秒跳 `storybook-ui.html`；`house-ui.html` 作为 Secondary 保留，避免 Open room / 抽屉 iframe 断链。
- 本地校验用 `python3 -m http.server`；`file://` 下 CSSOM 可读性依浏览器而定，复制功能以 HTTP 为准。

## 6. 验证

- `node --check copy-manifest.js` 通过；10 段内联状态机分别 `node --check` 通过。
- 29 个 card id 存在；`icons`（不是 `icon`）已映射到 `#icon-row > figure`。
- 依赖链接扫描：所有 `src` / `href` 本地文件在 `site/` 中存在。
- 未接管浏览器；视觉由用户刷新确认。
