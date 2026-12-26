> **必读（2026-11-28）**：`DESIGN-UI.md` §1–§2 与 `TYPE-RULES.md`；颜色只来自 `tokens-ui.css`（21 键），组件字体只改 `components-ui.css`；交前跑 `node tools/check-conformance.mjs`。

# 施工单 · 交互 v3（storybook-ui → bento / 键盘 / 深链接）

> 给执行者。输入两份：规格 `docs/proposals/DRAFT-interaction-v3.md`，原型 `preview/interaction-v3.html`（可直接打开点，`?flat=1` 是整页截图态）。
> 只改 `storybook-ui.html` 一份文件。`house-ui.html` 的舞台 radiogroup 是第二阶段，等 PM 单独点头，这单不做。

## 0. 边界

- 改：`storybook-ui.html`（结构、样式、脚本都在这一个文件里）。
- 不改：`tokens.css` 的任何值、`components.css`、`DESIGN.md`、`archive/v1/` 两份冻结件、`tools/check*.mjs` 的规则。
- 不新增 token。焦点环用现成的 `--focus-width`(3px) / `--focus-color`(action-primary) / `--space-focus-offset`(4px)。
- 不改节 id（`palette` `roles` `alpha` `space` `type` `icons` `label` `button` `input` `selection` `slider` `container` `tab` `hint` `popup` `empty`）——它们是锚点，也是脚本的取值源。
- 不新增第 20 个色键、不加新字号档（只用 10/20/30/40/60）。

## 1. 现有资产（别重造）

`storybook-ui.html` 已具备：手风琴（`setChapterOpen` / `openChapter`，同时只开一章）、`manualChapter` 抑制跟随、`spyNav()`、`aria-expanded`、`aria-current="page"`、统一即时滚动（文件末尾 `addEventListener('click', …)`）。

**这单只补它缺的四件**：真按钮语义、键盘、取焦、深链接还原；再加 bento 重排。

## 2. 任务 A · 章 toggle 换成真按钮

现在（`:251` / `:261` / `:273`）：

```html
<a class="type-label nav-toggle" role="button" tabindex="0" aria-expanded="false" data-chapter="foundations">…</a>
```

改成：

```html
<button type="button" class="type-label nav-toggle" aria-expanded="false" aria-controls="sect-foundations" data-chapter="foundations"><span class="no">01</span>Foundations<em>5</em></button>
```

同时给三张 `<ul>` 加 `id="sect-<chapter>"`。选择器联动要一起改：

| 位置 | 原 | 新 |
|---|---|---|
| `:31–35` CSS | `.nav-chapter > a` | `.nav-chapter > .nav-toggle` |
| `:44` CSS | `nav a:not(.brand):focus-visible` | 追加 `.nav-chapter > .nav-toggle:focus-visible` |
| `:182–183`（窄屏） | `.nav-chapter > a` | 同名替换 |
| 脚本 `chapterToggle` | `querySelector(':scope > a')` | `':scope > button'` |
| 脚本 `navTargets` / `activateNav` | `g.querySelector(':scope > a')` | 同上，共 3 处 |

`button` 默认样式要清掉：`background:none;border:0;padding:var(--space-8) 0;width:100%;text-align:left`，其余沿用 `.nav-chapter > .nav-toggle` 现有排版。`<em>` 的 `flex:0 0 16px;margin-left:auto` 保留。

## 3. 任务 B · 键盘

在 `navGroups.forEach` 里扩 `keydown`（现在是只有 Enter/空格）：

```
↓ / ↑      → 焦点在 3 个 toggle 间下移/上移（循环）
Home / End → 第一个 / 最后一个
Enter / 空格 → toggle()（现有行为）
Esc        → 若本组展开：setChapterOpen(g,false) + manualChapter=key + 焦点留在本 toggle
```

节链接 `ul a` 是普通链接，不加自定义键。

## 4. 任务 C · 点完要取焦

文件末尾现有的锚点滚动处理里，`scrollTo` 之后补两行：

```js
target.setAttribute('tabindex','-1');
target.focus({preventScroll:true});
```

`tabindex="-1"` 只加在被跳到的 section / card 上，不给导航加。取焦后浏览器会把键盘后续 Tab 从该 section 继续，这是验收第 2 条的前提。

## 5. 任务 D · 深链接还原

`spyNav()` 末尾那行 `spyNav()` 之前插入：

```js
function restoreHash(){
  const id=location.hash.slice(1);
  if(!id)return;
  const t=document.getElementById(id);
  if(!t)return;
  scrollTo({top:t.getBoundingClientRect().top+scrollY-24,behavior:'instant'});
  activateNav(id);
}
restoreHash();
addEventListener('hashchange',restoreHash);
```

顺序必须是：先 `spyNav()` 建基线，再 `restoreHash()` 覆盖，否则 spy 会把用户拽回首节。

## 6. 任务 E · 正文改 bento（排在 F 之后）

栅格：`grid-template-columns:repeat(12,1fr); gap:16px`。卡：`background:var(--color-surface-overlay); border:1px solid var(--color-border-subtle); padding:24px; min-height:148px; display:flex; flex-direction:column; gap:12px`。卡标题 `h3.type-title` 由 30 改 20，行高 1。卡悬停只换 `border-color` 到 `action-primary`，不加位移、不加透明度。

章节结构：每章 `<section class="chapter">` 里，章头之后包一层 `<div class="bento">`，把原来的 `<section id=…>` 换成 `<article class="card <span>" id=…>`，内部容器（`#palette-grid` / `#role-rows` / `#type-row` …）原样搬进去，一个不动。

**分栏表（16 张卡，照抄）**

| 章 | 卡（按 DOM 顺序） | span |
|---|---|---|
| 01 Foundations | Palette / Roles | 5 / 7 |
| | Type / Space | 7 / 5 |
| | Opacity | 12 |
| 02 Atoms | Icon / Label / Button | 4 / 4 / 4 |
| | Input / Selection | 6 / 6 |
| | Slider / Container | 6 / 6 |
| 03 Components | Tab bar / Hint | 6 / 6 |
| | Popup / Empty state | 6 / 6 |

章头：编号 10px 一行在上（`color:var(--color-action-primary)`），`h2` 40px 在下，节数 10px 绝对定位右下。已开合的章 `is-current` 状态样式不动。

窄屏（现有 `@media` 块内加）：`.bento` 单列、所有卡 `grid-column:span 12`、卡内距 16、`main` 底 padding 由 64 抬到 96（桌面已是 96，不动）。


## 6.5 任务 F · hero 复原（优先级高于 bento）

`storybook-ui.html` 的 hero 只剩文字：`:221–243` 里没有 `.hero-pieces`、没有 `.hero-light`。首屏非底色像素 **1.9%**（1440×900，与左角底色差 >6 的像素占比）；R35 设计稿 `preview/hero-fixed-1x.png` 是 **55.4%**。art 没在迁移中带过来。

照 v1 原样搬，不改设计：

1. CSS：从 `archive/v1/storybook.html:43–105` 取 `.hero-light / .hero-room / .hero-mat / .hero-pieces / .hero-piece / 8 个 data-piece 定位 / 3× 尺寸 / 入场 0.76s / hover 抬 4px / reduced-motion`。
   `.hero h1` 与 `.hero .eyebrow` 保留 v2 的 FPF10 60 / 10，不回到 Silkscreen 64。
2. 结构：`:302–315` 的 `.hero-pieces`（8 个 canvas：lamp/atoms/frame/palette + window/character/cat/detail）+ `:322` 的 `.hero-light`，插在 `.hero-actions` 之后、`.hero-foot` 之后按原层级（light z1 / pieces z2 / center z3 / foot z4）。
3. 脚本：`<script src="icons.js">`、`<script src="objects.js">`，再接 `:1212–1276`（画 8 件 + atoms 7 图标 + 20 色条 + detail 裁切）与 `:1447–1528`（`drawMat()` Bayer 抖动带 + hover 奶油变琥珀）。
   `ROOM={l:.14,r:.86,t:.10,b:.78}` 与 `.hero-room` 的 14/86/10/22 必须同步，改一处就要改另一处。
4. 文案沿用 v2（`The app, not the canvas.`），页脚数字改 `20 / 19 / 16 / 3 Chapters`，`3 Chapters` 仍是 `#foundations` 入口。

验收：整页截图非底色 ≥40%；四边各有 48px 抖动带、边界无硬线；8 件在 R35 位（挂 4 顶沿 0.13H、地 4 底沿 0.72H）；入场总长 ≤0.8s 且只做 clip 与位移；`prefers-reduced-motion` 下动画全停；`check.mjs` 仍 0 error / 0 warn。

## 7. 验收（改完逐条过）

1. `node tools/check.mjs` → 0 error / 0 warn；若有新 error，报告原文，不许改 `check.mjs` 迁就。
2. Tab 第一下 `SKIP TO CONTENT`（若原来没有 skip link，这单不加，记为已知缺口）。
3. 只用 `↓ / Enter / Esc`：3 章 16 节可遍历；Esc 后焦点仍在章 toggle 上。
4. 点任意节链接后 `document.activeElement` 是被点到的 `<article>`，且 `tabindex="-1"`。
5. 直接开 `storybook-ui.html#popup`：卡片顶距视口 24px，左栏 03 Components 自动展开。
6. 已展开的章手动 Esc 收起后，向下滚 500px 不被自动展开。
7. 1440 / 900 两档截图：无横向滚动条；卡宽只出现 1/2、1/3、1/4、全宽四种。
8. `?lang=zh` 下 16 张卡的标题与正文不溢出卡（`scrollWidth === clientWidth`），行高 1.2 下中文标题不贴边。

## 8. 交付

- `storybook-ui.html`（唯一被改的文件）。
- `preview/ui/interaction-v3-1440.png`、`preview/ui/interaction-v3-900.png`。
- 一段文字回报：`check.mjs` 结果原文、8 条验收的逐条 pass/fail、任何为过 lint 而做的妥协（如果有，先报不改）。

## 9. 已知不计入本单

- skip link（现站没有，加不加等 PM）。
- `house-ui.html` 舞台 radiogroup + `?mode=` 双向同步（第二阶段）。
- 左栏 240 宽度、顶部导航位置——前者不动，后者红线仍在。
