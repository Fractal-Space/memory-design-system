# R152 · 验收缺陷单（QA pass 2026-12-21）

状态：**P0 已落码 · P1 已被 R161/R164 覆盖 · P2 待核**（2026-12-21 盘点）。本单只记录，不落码。
- P0：i18n 抛错 + 中英双轨，已落码（见文末执行记录）。
- P1：768 离屏可聚焦 → R161 visibility 门修（4 断点 0）；Preview 不跟手 → R164 收口（32/32 匹配）。
- P2：章节标题/图标间隙、390 pillbar 溢出，尚未复测，留待批次核。
验收对象：`storybook-ui.html` / `index.html`（生成物）/ `house-app.html` / `tweaks.html`，宽度 1440 / 768 / 390，`?boot=0`，无头 CDP 实测。

## 0. 先说我自己的事故（已回退）

为查「切中文没反应」，我改过 `storybook-ui.html:4425` 一行（把 `I18N.lookup` 改成 `window.I18N.lookup` 守卫），结果**切 zh 后正文出现双份中文**（`window.__errs` 清空但页面重复 35 处），已**原样回退**，现文件与改动前一致。
教训并进 P0-2：**这一行不能单独修**，必须先定「中英双轨留哪一套」。

## P0-1 `I18N.lookup` 首屏必抛 TypeError

- 现象：四页里 `storybook-ui.html` / `index.html` 首屏即报 `Uncaught TypeError: I18N.lookup is not a function`（1440 与 390 均复现，各 1 条）。
- 位置：`storybook-ui.html:4425` `const entry=I18N.lookup(key);`（`set(lang)` 的 TreeWalker 内）。
- 根因：`i18n/messages.js` 顶层是 `const I18N = {...}` **数据表**；词法绑定会遮住 `window.I18N`，所以 `I18N.lookup` 是 `undefined`。同文件 `5493` 行注释已写明这一点，`5494` 行也已按 `window.I18N && window.I18N.lookup` 写对——**只有 4425 漏了**。
- 后果：`set()` 在第一个文本节点就抛错中断 → 语言开关实际不工作（`data-lang` 变了，正文不变）。
- 修法（择一，见 P0-2 约束）：A 4425 改成 `(window.I18N && window.I18N.lookup) ? window.I18N.lookup(key) : null`；B 把 `messages.js` 的 `const I18N` 改成 `window.I18N`，全站统一。

## P0-2 中英双轨并存（决策项，需拍板）

同一句中文在页面上有**三套**机制：
1. `details.say-zh`「中文」折叠 —— 实测 **32 个**（`.say-zh{...} summary::before{content:"+"}`，`storybook-ui.html:973-978`）；
2. `.--zh` 类块 —— `.deck--zh` / `.lead--zh` / `.stat-zh`（靠 `data-lang` 显隐）；
3. JS 文本替换 —— `set()` 的 TreeWalker。

只要 P0-1 修好、且浏览器 `localStorage.roomlang=zh`，第 3 套就会把正文换成中文，同时 1、2 两套仍显示 → **整页中文重复**（我实测复现）。用户侧观感就是「多了很多莫名其妙的中文折叠块」。
建议：**留 2（`--zh` 类）**，删 1（32 个「中文」折叠），3 改为只处理 `data-i18n` 显式标注的字符串，或直接不启用以避免与 2 冲突。

## P1 Preview 不跟手（对应"很多 preview 显示不了"）

- 实测：连点前 6 张卡（`#palette #roles #type #case #space #corner`），`#workpreview-context` 恒为 `Color ramp · L1 · Color`，`.workpreview__body` 文本恒为 124 字符不刷新。
- 首屏那一次是对的（`bodyLen 5413`，NEUTRAL 色阶齐全），说明**只有初始卡有预览，换卡不更新**。
- 归属：**R139 B 段**（6 条逐卡 override、每卡 1 源、16 种容器类名）未执行。建议直接并入 R139 B，不另开。

## P1 768 右栏离屏但可聚焦

- 实测 `#workpreview`：`x=768 w=460`，`transform: translateX(460)` → 完全在视口外，但 `visibility:visible`、`display:flex`。
- 后果：键盘 Tab 会走进一块看不见的区域；读屏也会读到。视口无横向溢出（`hOverflow=0`），所以只是 a11y 缺陷。
- 修法：`<1180px` 时加 `visibility:hidden` + `inert`，`openPreview()` 里再放开。

## P2 章节大标题与图标间隙偏挤

- 实测几何：`.chapter-icon` 268–300，`H2` 起于 312，`gap:12px` —— 不重叠，但 Doto 字形左侧留白小，视觉上图标像粘在首字母上（截图 `/tmp/hero_copy_after.png`、`/tmp/qa_chapterhead.png`）。
- 修法：`gap` 12 → 16，或给 `h2` 加 `padding-left:2px`；属 N4 拆组时顺手。

## P2 390 下 pillbar 子项溢出视口

- 实测：`pillbar__item` 6 个 `right > 390`，靠内部横滚承载，但无滚动提示/渐隐遮罩。R147 T2 把语言/主题收进 `⋯` 后该项数应下降，施工完复测再定。

## 施工顺序（给执行者）

1. **P0-1 + P0-2 一起做**（先删 32 个「中文」折叠，再修 4425，最后再验切 zh 无双份）。
2. P1 preview 并入 R139 B。
3. P1 768 离屏可聚焦（3 行 CSS + 1 行 JS）。
4. P2 两项随手。

## 断言

1. 修完 `node tools/preflight.mjs` 仍 PASS，且 `sync-storybook-entry.mjs` 跑过。
2. 切 zh 后 `document.querySelectorAll('details.say-zh').length === 0`，且正文不出现同一句中文两次。
3. 1440 与 390 首屏 `window.onerror` 计数为 0。
4. 1440 点任意卡，`#workpreview-context` 必须随卡变化（逐卡断言 6 张）。
5. 768 下 `#workpreview` 的 `visibility` 为 `hidden` 且带 `inert`。

## 并发提醒

执行者正在同一工作树改 `storybook-ui.html`（`_r147before*.html` 等临时文件在根目录、`components.css` 已改 117 行），本单任何改动前先 `git status` 确认没有撞车。

---

## 执行记录（第 1 步：i18n 双轨收口 · 已落码 · 门禁 PASS 9/9）

**做之前先核对了事故原因**：P0-2 里的三套机制同时开着才是「中文重复」的根；只修 4425 一行必然双份（我在 R147 阶段已实测到「同一句中文出现 2 次」的 3 处）。所以按顺序做：

**A · 删 32 个「中文」折叠块**
- `grep -c 'class="say-zh"'` **32 → 0**；`grep -n "say-zh"` **0 行**（含 CSS：`.say-zh` 规则族 7 条全删）。
- 顺手清掉 `.palette-notes` 里因此多出的空行，`.say` 那条 EN 一句保留不动。

**B · 修 `I18N.lookup` TypeError**
- `storybook-ui.html` TreeWalker 内改为 `const entry=(window.I18N&&window.I18N.lookup)?window.I18N.lookup(key):null;`。
- 首屏 `window.onerror` **1 → 0**（1440 与 390 均 0）。

**C · 双轨只剩一套（这一步是 P0-2 的决策项，按「留 JS 文本替换」落地）**
- 删掉 3 个 `--zh` 孪生节点（hero `.deck--zh`、两处 `lead--zh`）、对应 13 行显隐 CSS、以及往 `.deck--zh` 写文案的那行脚本。
- 理由：`--zh` 全网只有 3 处，而 `messages.js` 有 234 条词条；反过来保留 `--zh` 会让 zh 模式下 **删掉英文原文后整块内容消失**（原 `html[data-lang=zh] .card .say{display:none}` 就是这种写法）。
- 现在是：zh 模式不隐藏任何内容，词条命中则换中文，未命中保持英文。

**实测（无头 CDP，1440×1000 / 500×900）**

| 断言 | 结果 |
| --- | --- |
| `details.say-zh` 数量 | **0** |
| 首屏 `window.onerror` | **0**（改前 1 条 TypeError） |
| 同一句中文出现两次 | **0 处**（可见文本去重比对） |
| zh 下 `.hero-copy .deck` | **外壳，不是画布。** |
| 切回 en | 恢复 `The chrome, not the canvas.` |
| 可见文本叶（en / zh） | 518 / **518**（zh 不吞内容） |
| 横向溢出 | 无（1440、500 均 `scrollWidth ≤ innerWidth`） |
| docH | 12,290（1440） |

**新增词条**：`the_chrome_not_the_canvas`（"The chrome, not the canvas." → "外壳，不是画布。"）。原表只有带后半句的长句 key，R151 把 hero deck 截短后失配。key 只含字母/下划线，234 条全部合规。

**遗留（新问题，不在本单）**：词表覆盖 **48/518 可见文本叶 ≈ 9%**。切中文后大量正文仍是英文（`Color ramp`、`surface · text · border`、卡内 `.say` 等），因为 R151 精简过文案、key 的 `en` 串与现值不再逐字相等。这属于「词表与正文对齐」的独立一单，不是 walker 的 bug。

---

## 收账（2026-12-21 晚复核 · 全部实测）

| 项 | 结论 | 实测 |
| --- | --- | --- |
| P1 preview 不跟手 | **已由 R170 修复** | 依次点 `palette/roles/type/case/space/corner/alpha/material` 8 张，`#workpreview-context` 8/8 都对（如 `Semantic roles · L2 · Semantic`、`Opacity levels · L2 · Opacity`），舞台 innerHTML 长度逐卡不同（5335/2301/1939/517/4331/789/948/1075） |
| P1 768 离屏可聚焦 | **已由 R161 修复** | 390 实测 `#workpreview` 与 `#worktoc` 均 `visibility:hidden`，且带 `inert` 属性 |
| P2-1 章标题与图标间隙 | **R183 已改** | `gap 12 → var(--space-16)`，390 下间隔 16、h2 高仍 48 |
| P2-2 390 pillbar 溢出 | **不是页面溢出** | 5 个 `pillbar__item` 右边界 404–482，全在组件标本的横滚轨道内；页面 `scrollWidth == 390`，无横滚 |
| 新发现 320 横溢 | 未修，另立 | 320 页面 `scrollWidth 344`：`.field/.choice` 280（起点 48）、`FIGURE.on-wall` 312（起点 32） |
