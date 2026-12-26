# UI Contract

面向外部 APP 的公共契约。只使用本文件列出的文件与 API；不要复制 CSS 到应用内另建一套值。

## 1. 包内什么是公共的

公共：

- `tokens.css`：全部 design tokens、字体声明、昼夜主题。
- `components.css`：公共组件样式；文件末尾的 House 专用外壳不在此列。
- `icons.js`：pixelarticons 注册表。
- `pill-tab.js`：`.pillbar` 滑块行为。
- `fonts/`：自托管 woff2 与 OFL。
- `spec/material-spec.md`：界面件材质用法。
- `assets/logo/logo-mark-48.png`：品牌标记。

非公共：

- `components.css` 里的 `.status` / `.tools` / `.homebar` / `.toolbox` / `.palette-side` / `.scene` / `.stage`，是 375×812 房间外壳的绝对定位实现，不应当作通用页面布局。
- `spec/design-spec.md` 是本项目完整内部规范与实现注记，含 Storybook / House 的页面细节；外部 APP 只把它当参考，不作契约。

## 2. 接入顺序

```html
<link rel="stylesheet" href="design-system/tokens.css">
<link rel="stylesheet" href="design-system/components.css">
<script src="design-system/icons.js"></script>
<script src="design-system/pill-tab.js"></script>
```

- 顺序不能反：`tokens.css` 先，`components.css` 后。
- `components.css` 含全局 `body` 字体规则；如应用已有 base/reset，把设计系统放在它之后，避免被应用自己的 `body` 规则覆盖。
- 不复制单个 CSS 文件，不建立第二套 token 文件。

## 3. 主题

默认夜间。只在根元素切换：

```html
<html data-mode="night">
<html data-mode="day">
```

不要在组件里写昼夜两套色值，也不要为同一组件维护 day/night 两个 class。

## 4. Token 规则

应用代码只用 L2 语义色：

```css
color: var(--color-text-primary);
background: var(--color-surface-overlay);
border-color: var(--color-border-subtle);
outline-color: var(--color-action-primary);
```

禁止在应用代码直接用 L1：

```css
/* forbidden */
color: var(--color-violet-400);
background: var(--color-neutral-950);
```

L1 只用于 `tokens.css` 内部定义 L2。其他 token：

```css
gap: var(--space-8);
padding: var(--space-16);
height: var(--size-32);
clip-path: var(--cut-corner);
border-radius: var(--radius-island);
transition: transform var(--motion-state);
```

没有对应 token 时，先停下报告缺口；不要临时写一个 `px`、`rem`、`rgba()` 或 hex。

## 5. 字体与标题

```css
font-family: var(--font-display);   /* Doto，展示标题 */
font-family: var(--font-mono);      /* DM Mono，标签、控件、正文 */
font-size: var(--type-ui);
line-height: var(--type-body-leading);
```

- 正文和控件使用 14px 档；不要引入第二套字号表。
- `h1` / `.type-display-xl` 全大写；`h2`–`h4` / `.type-title` 全小写。
- 专有名词、代码、token 名保持原大小写。
- 像素字体只属于插画层，不用于 APP 正文。

## 6. 组件

使用现有 class，不改名、不重写、不另建平行组件。

| 家族 | 入口 |
| --- | --- |
| Button | `.btn` / `.btn--primary` / `.btn--secondary` / `.btn--icon` / `.btn--sm` |
| Field | `.field` / `.field-stack` / `.field-note` |
| Choice | `.choice` |
| Toggle | `.toggle` / `.toggle__track` / `.toggle__thumb` |
| Pill tab | `.pillbar` / `.pillbar__scroll` / `.pillbar__item` / `.pillbar__thumb` / `.pillbar__label` |
| Item card | `.item-card` / `.card-head` / `.card-text` |
| Tab bar | `.tabbar` |
| Hint / Badge / Tag / Stat | `.hint` / `.badge` / `.tag` / `.stat` |

最小用法见 `../AI-GUIDE.md` §5。`pillbar` 必须只有一个 `thumb`，且恰好一个 item `aria-selected="true"`。

## 7. 图标

只用注册表：

```js
element.innerHTML = uiGlyph('arrow-down');
```

API：`uiIcon(name)`、`uiGlyph(name)`、`uiCheck()`。

- 不新增未知 icon 名。
- 不自绘 SVG path，不混第二套图标集。
- 注册表没有的图标就不加钮，或申请补录。

## 8. 材质与动效

- 界面件材质：读 `material-spec.md`；只引 `--alpha-chrome*` / `--blur-chrome*` / `--sat-chrome` / `--tex-glass`。
- 动效：只引 `--motion-feedback` / `--motion-state` / `--motion-enter` / `--motion-page`；不写裸 `ms`，不引入第二套曲线。
- 文字永远实底；不给文字/图标加模糊。

## 9. 响应式

- 本包给 tokens 与组件，不给页面栅格。
- 正常 APP 用 token spacing 和普通 CSS 布局即可。
- `--size-stage-width` 只用于复刻固定房间画布，不用于普通页面。
- 375px 宽必须无横向溢出。

## 10. 禁止项

- 新 hex / 新调色板 / 第二套字号 / 第二套栅格。
- 直接用 L1 primitive 当组件色。
- 只加载 `tokens.css` 或只加载 `components.css`。
- 用 `!important` 抢层级。
- 手改 `icons.js`。
- 为单个页面往 `tokens.css` 里加一次性值。
- 把 House 绝对定位外壳当通用 APP 布局。

## 11. 交付前自检

- [ ] 两个 CSS 按顺序加载。
- [ ] 根元素设置 `data-mode`，昼夜都能显示。
- [ ] 新 CSS 中没有裸色值。
- [ ] 所有颜色走 L2 语义 token。
- [ ] 所有图标来自 `icons.js`。
- [ ] `.pillbar` 只有一个 thumb、一个选中项。
- [ ] 375px 无横向溢出。
- [ ] focus 可见，未被移除。
- [ ] 没有把 House 外壳当页面布局。
- [ ] 与 `spec/material-spec.md`、`AI-GUIDE.md` 的规则一致；没有第二份规范。
