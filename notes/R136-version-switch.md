# R136 · 文档站版本切换（Current / Legacy）（工单）

> 状态：**待执行** ｜ 日期：2026-12-21 ｜ 分支：`design-tweaks`
> 影响文件：`storybook-ui.html`、`index.html`（顶栏）、`archive/legacy-site/`（**新增**，旧版可运行副本）
> 是否改码：**是**（顶栏 DOM/CSS/JS + 旧版 4 页各加一条返回条）
> 上游：`archive/pre-depixel-2026-12-20/`（冻结快照，**不改它**）、R133 顶栏、`material-spec` v5

## 0. 复制即用 prompt

> 在 `storybook-ui.html` 与 `index.html` 的顶栏，把静态版本号 `.nav-version` 换成版本切换（按钮 + `.menu` 下拉），两项：`v1.0 · 2026-12-21（soft-flat）` 与 `Legacy · 2026-12-20（pixel-native）`，后者跳 `archive/legacy-site/storybook-ui.html`。前置先按 §2 建 `archive/legacy-site/`（旧版可运行副本，7.3M），并在旧版 4 页底部各加一条返回当前版的细条。窄屏 ≤1279 不显示切换器（现规则已隐藏 `.nav-version`，不要为它破 375 布局）。改完出 1440 昼/夜 + 菜单打开态 + 旧版首屏四张图，`preflight` 保持 9/9 PASS。

---

## 1. 目标

文档站顶栏现在是一行静态版本号 `v1.0 · 2026-11-29`，读不出「还有别的版本」。改成可切换的两个版本：

| 项 | 值 | 行为 |
| :--- | :--- | :--- |
| Current | `v1.0 · 2026-12-21`，副标 `soft-flat` | 当前页，`aria-checked="true"`，点了只关闭菜单 |
| Legacy | `Legacy · 2026-12-20`，副标 `pixel-native` | `location.href = 'archive/legacy-site/storybook-ui.html'` |

**为什么不做成第三个 `pillbar`**：375 实测已无余量——brand 51.8 + chapters 108 + tools 147 + padding 48 = **354.8**，再塞 46px 段控就溢出 375。版本切换是低频动作，用菜单吃回宽度。

## 2. 前置：旧版可运行副本 `archive/legacy-site/`

**问题**：`archive/pre-depixel-2026-12-20/` 是冻结快照，但页面在 `pages/` 子目录里、引用的是 `design-system/...`（相对 `pages/`），**直接双击会全部断样式**。

**做法**（已验证可跑，2026-12-21）：

1. 复制快照并摊平：`cp -R archive/pre-depixel-2026-12-20/{design-system,docs} archive/legacy-site/`；把 `pages/*.html` 与 `pages/portrait.js` **移到 `legacy-site/` 根**。
2. 补齐页面引用但快照没带的资产：
   - `assets/`（整包，5.1M）
   - `preview/` **只取 3 张**：`alert-media.png`、`notice-media.png`、`room-backdrop-v8.png`（`preview/` 全量 **112M**，不许整包复制）
   - `exports/`、`copy-manifest.js`
   - `archive/v1/objects-legacy.js` —— 仓里没有，用 `git show dcaa460:archive/v1/objects-legacy.js > archive/legacy-site/archive/v1/objects-legacy.js`
3. 结果体积 **7.3M**。
4. 写 `archive/legacy-site/README.md`：来源（快照 HEAD `d72c442` + 当时未提交的 `house-app.html`/`tweaks.html`）、补齐了什么、**为什么摊平**、以及「本目录是副本，源头冻结快照不要改」。

**已知不完美的两处**（可接受，写进 README）：`tweaks.html` 里 `archive/origin_tweaks.html` / `origin_tweaks_v2.html` 两个历史链接指向不存在的文件；旧版**默认夜态**（body 底 `rgb(8,7,13)`），不是 bug。

## 3. 现版控件（两个文件同构，index 行号 +1）

### 3.1 DOM：替换 `.nav-version` 那一行

现在（`storybook-ui.html:1447`）：

```html
<span class="nav-version" title="Version 1.0 · Updated 2026-11-29" …>
  <span class="nav-version__no">v1.0</span><span class="nav-version__sep">·</span><span class="nav-version__date">2026-11-29</span>
</span>
```

改成：

```html
<div class="nav-version nav-version--switch">
  <button type="button" class="nav-version__btn" id="version-btn" aria-haspopup="menu" aria-expanded="false" aria-label="Design system version">
    <span class="nav-version__no">v1.0</span>
    <span class="nav-version__sep" aria-hidden="true">·</span>
    <span class="nav-version__date">2026-12-21</span>
    <span class="glyph nav-version__caret" data-icon="chevron-right" aria-hidden="true"></span>
  </button>
  <div class="menu menu--version" id="version-menu" role="menu" hidden>
    <button class="menu__item" type="button" role="menuitemradio" aria-checked="true" data-version="current">
      <span class="menu__label">v1.0 · 2026-12-21</span><span class="menu__hint">soft-flat</span>
    </button>
    <button class="menu__item" type="button" role="menuitemradio" aria-checked="false" data-version="legacy">
      <span class="menu__label">Legacy · 2026-12-20</span><span class="menu__hint">pixel-native</span>
    </button>
  </div>
</div>
```

`chevron-right` 旋转 90° 当 down 用——注册表没有 `chevron-down`，**不许为此新增图标**。

### 3.2 CSS（加在 `.topnav .nav-version` 规则附近，`:150` 之后）

```css
.topnav .nav-version--switch{position:relative}
.topnav .nav-version__btn{
  display:inline-flex;align-items:center;gap:6px;
  height:24px;padding:0 6px;margin:0;border:0;border-radius:var(--radius-8);
  background:none;color:inherit;font:inherit;cursor:pointer;
  transition:background var(--motion-feedback);
}
.topnav .nav-version__btn:hover{background:color-mix(in srgb,var(--color-text-primary) 8%,transparent)}
.topnav .nav-version__btn:active{background:color-mix(in srgb,var(--color-text-primary) 14%,transparent)}
.topnav .nav-version__btn[aria-expanded="true"]{background:color-mix(in srgb,var(--color-text-primary) 8%,transparent)}
.topnav .nav-version__caret{width:12px;height:12px;transform:rotate(90deg);color:var(--color-text-secondary)}
.topnav .nav-version__caret svg{width:12px;height:12px;display:block}
.topnav .menu--version{
  position:absolute;top:calc(100% + 10px);right:0;z-index:20;
  width:232px;padding:var(--space-8) 0;
}
```

- 复用 `.menu`（`radius-16`、`shadow-raised`、夜态回 1px `line-2`）与 `.menu__item`（48 高、hover 8%、`aria-checked` 12% 紫），**不新起第二套菜单样式**。
- `.nav-version__btn` 的三态与 R133 一级 tab 同档（8% / 14% / 展开 8%），不许另编数值。

### 3.3 JS（加在 `#lang-toggle` 逻辑之后）

```js
(() => {
  const wrap = document.querySelector('.nav-version--switch');
  if (!wrap) return;
  const btn = wrap.querySelector('#version-btn');
  const menu = wrap.querySelector('#version-menu');
  const close = () => { menu.hidden = true; btn.setAttribute('aria-expanded', 'false'); };
  const open = () => {
    menu.hidden = false; btn.setAttribute('aria-expanded', 'true');
    (menu.querySelector('[aria-checked="true"]') || menu.querySelector('.menu__item')).focus();
  };
  btn.addEventListener('click', () => (menu.hidden ? open() : close()));
  document.addEventListener('pointerdown', (e) => { if (!wrap.contains(e.target)) close(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !menu.hidden) { close(); btn.focus(); } });
  menu.addEventListener('click', (e) => {
    const item = e.target.closest('.menu__item');
    if (!item) return;
    if (item.dataset.version === 'legacy') location.href = 'archive/legacy-site/storybook-ui.html';
    else { close(); btn.focus(); }
  });
})();
```

`index.html` 里跳转目标改成 `archive/legacy-site/index.html`。

## 4. 旧版 4 页加返回条

在 `archive/legacy-site/` 的 `storybook-ui.html` / `index.html` / `house-app.html` / `tweaks.html` 的 `<body>` 后各插一条：

```html
<a class="legacy-back" href="../../storybook-ui.html">← Back to current · v1.0</a>
<style>
.legacy-back{position:fixed;left:0;right:0;bottom:0;z-index:9999;display:flex;align-items:center;
  height:26px;padding:0 12px;background:rgb(8 7 13 / .92);border-top:1px solid rgb(255 255 255 / .16);
  color:rgb(255 255 255 / .82);font-family:"DM Mono",monospace;font-size:12px;letter-spacing:.02em;
  text-decoration:none;font-synthesis:none}
.legacy-back:hover{color:#fff;background:rgb(8 7 13)}
</style>
```

- **底部固定**而不是顶部：旧版 `house-app` 是 absolute 定位壳子，顶部插条会盖住状态栏；底部 26px 只压 home indicator 区，不挡按钮。
- 链接按页对应：三者分别指回 `../../index.html`、`../../house-app.html`、`../../tweaks.html`。
- 只在副本里加，**冻结快照 `pre-depixel-2026-12-20/` 一个字都不动**。

## 5. 窄屏取舍（明确写死）

`.nav-version` 现有规则在 `≤1279`（`:155`）与 `≤760`（`:159` / `:922` / `:950`）都是 `display:none`，**保持不变**。

- 375 实测无余量（§1），硬加会溢出或挤掉 `prefs`。
- 手机端要进旧版，直接开 URL：`…/archive/legacy-site/storybook-ui.html`。
- 不许为此把 `.nav-version` 在窄屏改成只显示 `v1`——那会多出 46px，必溢。

## 6. 验收

- `node tools/preflight.mjs` → **PASS 9/9**（新增文件不参与检查，但 `doc` 项会读 md，`legacy-site/README.md` 要能过）。
- 静态：`archive/legacy-site/` 下 `design-system/tokens.css` 与 `components.css` 的 sha1 **等于** `pre-depixel-2026-12-20/` 里那两份（证明只复制没改写）。
- 渲染（headless，1440 dpr2，昼/夜）：
  - 顶栏版本按钮宽 ≤ 96，展开后菜单宽 232、`top` 在按钮下方 10px、不遮 `Export`；
  - 点 Legacy → 落 `legacy-site/storybook-ui.html`，页面有样式（不是白页/裸 HTML）；
  - 旧版底部返回条高 26、点回当前版；
  - 375 下 `.nav-version` 仍是 `display:none`，`scrollW == 375`。
- 出图 4 张：`preview/p4/r136-nav.png`（1440 昼 + 菜单开）、`r136-nav-night.png`、`r136-legacy.png`（旧版首屏）、`r136-legacy-house.png`。

## 7. 不做 / 待确认

- 不把版本切换做成全局设置（不写 localStorage 自动跳转）——两个版本是两套独立文档，跨页记忆会造成「打开旧版后再点新标签还是旧版」的困惑。
- 不给旧版补任何新功能、不修旧版断链（那两份 `origin_tweaks*.html` 保持缺失）。
- **待确认**：`archive/legacy-site/` 7.3M 是否入库。要入库就按上述结构提交；不想让 git 变重，则加进 `.gitignore` 并在 README 写「本地用 `cp -R` 生成」的命令。
