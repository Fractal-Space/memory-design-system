# Design System 发布需求

状态：执行中  
日期：2026-11-30  
目标：把现有 UI 外壳整理成唯一来源的 `design-system/`，供本仓三个页面与外部 APP 共同引用。

## 1. 范围

### 1.1 要交付

- 根目录 `design-system/`：唯一的设计 token 与组件样式来源。
- 两个 CSS：
  - `tokens.css`：只含 token、字体声明、主题模式，不含组件选择器。
  - `components.css`：只含组件规则、v2 覆盖、大小写/标题规则，不含 token 定义。
- 行为与图标：
  - `icons.js`：图标注册表。
  - `pill-tab.js`：pill tab 滑块行为。
- 资源：
  - `fonts/`：woff2 与 OFL 授权。
  - `assets/logo/logo-mark-48.png`：品牌标记。
- 规范与接入：
  - `spec/ui-contract.md`：外部 APP 公共契约。
  - `spec/design-spec.md`：内部完整规范与实现注记。
  - `spec/material-spec.md`：界面件材质用法。
  - `README.md`：人读接入说明。
  - `AI-GUIDE.md`：给外部 AI 的硬规则与组件清单。
- 本仓三个页面全部改为引用 `design-system/`，不再引用根目录旧 CSS/JS。
- 删除 `site/`；删除前保留站点独有的 `index.html`、README、workflow、`.nojekyll`、logo、站点版 legacy 文件到 `archive/site-2026-11-30/`。

### 1.2 不做

- 不改视觉方向，不新增第二套色板、第二套图标或第二套网格。
- 不启动 Chrome / Safari，不用 headless 浏览器做截图验收。
- 不调用子 agent。
- 不为合并而删除 House 专用组件几何；只做分层合并。
- 不把 `preview/`、`archive/` 伪装成设计系统内容。

## 2. 单一来源约束

- `design-system/tokens.css` 是唯一 token 物理文件。
- `design-system/components.css` 是唯一组件样式物理文件。
- 根目录不得保留 `tokens.css`、`components.css`、`tokens-ui.css`、`components-ui.css`、`icons-ui.js`、`pill-tab.js`、`fonts/` 副本。
- 三个页面与示例只能通过 `design-system/` 路径加载。
- `icons.js` 是生成物，source 为 `icons/pixelarticons` + `tools/build-icons.mjs`；构建输出必须写回 `design-system/icons.js`。
- `exports/figma` 是导出物，不是手改源；如保留，必须标注 generated。
- 规范文本以 `design-system/spec/design-spec.md` 为准；实现值以两个 CSS 为准，冲突时先修文档或代码，不允许两边并存。

## 3. 合并规则

原始加载顺序：

```text
tokens.css → components.css → tokens-ui.css → components-ui.css
```

目标两个文件：

```text
tokens.css → components.css
```

- `tokens.css` 接收 `tokens.css` 全文，再接 `tokens-ui.css` 的 token 段（`@font-face`、`html` 原始色、`:root` 语义色、day 模式）。
- `components.css` 接收 `components.css` 全文，再接 `tokens-ui.css` 末尾的标题/大小写规则，最后接 `components-ui.css` 全文。
- 原因：`tokens-ui.css` 末尾的 `.type-*` / `h1` 规则必须在 `components.css` 之后，否则会丢失 v2 标题大小写。
- 同名 token 保留后出现的 v2 值；不允许手工改值。

## 4. 文件命名

- 不使用 `index.css`、`roomful.css` 等单文件入口名。
- 使用内容明确的通用名：`tokens.css`、`components.css`、`icons.js`、`pill-tab.js`。
- 规范文件用 `design-spec.md`，不再使用带项目名的文件名。

## 5. 交付边界

- 包内不放大页面、不放假数据、不放日报和过程草稿。
- `components.css` 同时包含 House 专用的绝对定位外壳；AI 指引必须明确标注“普通 APP 不要整段照搬”。
- `preview/` 和 `archive/` 保留在项目仓，但不进入设计系统包。
