# R152 执行 prompt（第 1 步：i18n 双轨收口）

> 直接整段粘给执行者。上下文：`/Users/d502/Desktop/apg/roomful`，分支 `design-tweaks`，单线执行，不建子 Agent。
> 这一批**只做下面两件事**，别顺手改顶栏、目录、卡片文案、右栏——那些在 R147 / R146 手上。

## 任务 A：删掉 32 个「中文」折叠块

- 位置：`storybook-ui.html` 中形如
  `<details class="say-zh"><summary>中文</summary><p>…</p></details>`
- 数量：**32 处**（`grep -c 'class="say-zh"'` 应为 32）。
- 做法：整块删除，**连同它所在 `.palette-notes` 里多余的空行**；不要删同级的 `<p class="say">`。
- 同步删 CSS：`storybook-ui.html:973-978` 的 `.say-zh` 规则族（`margin` / `>summary` / `::-webkit-details-marker` / `::before{content:"+"}` / `[open]>summary::before` / `>p`），删完 `grep -n "say-zh"` 必须为 0。
- 中文内容去哪：不搬。中文只走 `data-lang` + `.--zh` 类块（`.deck--zh` / `.lead--zh` / `.stat--zh`）。

## 任务 B：修 `I18N.lookup` 首屏 TypeError

- 位置：`storybook-ui.html` 约 **4425** 行（`set(lang)` 的 TreeWalker 循环内）。
- 现状：`const entry=I18N.lookup(key);`
- 改为：`const entry=(window.I18N&&window.I18N.lookup)?window.I18N.lookup(key):null;`
- 原因：`i18n/messages.js` 顶层 `const I18N = {...}` 是数据表，词法绑定遮住 `window.I18N`，所以裸 `I18N.lookup` 是 undefined。同文件 **5494** 行已是正确写法，照抄。
- 不要改 `messages.js`。

## 跑完必须报的数字

1. `grep -c 'class="say-zh"' storybook-ui.html` → **0**
2. `grep -n "say-zh" storybook-ui.html` → **0 行**
3. 无头打开 1440 / 390，`window.onerror` 计数 → **0**（改前是 1 条 `I18N.lookup is not a function`）
4. 顶栏 `⋯` → 语言 → 切 zh：
   - `document.querySelectorAll('details.say-zh').length === 0`
   - 同一句中文不出现两次：抽查 `.hero-copy .deck` 只显示「外壳，不是画布。」
   - 再切回 en，正文恢复英文
5. `node tools/sync-storybook-entry.mjs` 后 `node tools/preflight.mjs` → **PASS**（不得低于改前项数）

## 冲突就停

- 若 `storybook-ui.html` 正被别的线改动（`git status` 里出现你没碰的文件变化、根目录有 `_r147*.html`），**先停手报一声**，不要覆盖。
- 若 `4425` 行号已漂移，按 `grep -n "I18N.lookup(key)"` 重新定位。

## 不在本单范围

R147（顶栏 4 簇 / 目录两级）、R146 N3（卡内文案 ≤3 段）、N4（21 卡拆 4 组）、N7（右栏收起）、R139 B（preview 逐卡 override）——一律不碰。
