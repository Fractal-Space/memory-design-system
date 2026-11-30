# SB87 — Storybook 首屏入场（2026-11-29）

> 接在 `SB86-storybook-preview-follow.md` 之后。主要文件：`storybook-ui.html`。快照：`archive/storybook-ui-2026-11-29-1612-hero-entrance.html`。
> 只改首屏 Hero 的开场动画，不动 Preview、卡片排版和 Edge / Motion token。

## 一、问题

- `storybook-ui.html` 原第 557 行把 `.hero .eyebrow / h1 / deck / hero-actions` 的 `heroTextIn` 全部 `animation:none` 掉；首屏文字实际只靠 `showHeroCopy()` 对父级 `.hero-center` 做一次 `.45s` opacity。
- 父级整组 fade 看不出 eyebrow / 标题 / 副文 / 按钮的先后，hero-foot 四个统计也没有入场。
- `showHeroCopy()` 原来在 `Promise.all(revealObjects)` 之后才调用，要等最后一颗对象粒子落定，首屏会先出现一段文字空窗。

## 二、改动

- 新增 `.hero.is-copy-in` 触发槽位：eyebrow / h1 / deck / actions 分别 `320ms` 入场，延迟 `.10/.18/.26/.34s`；hero-foot 四个统计 `.38/.44/.50/.56s`。
- 去掉第 557 行的 `animation:none`；父级 `.hero-center` / `.hero-foot` 只负责“是否可见”，不再做整组 fade。
- `runReveal()` 在像素幕落完、隐藏 overlay 后立即 `hero.classList.remove('revealing')` + `showHeroCopy()`，文字/统计与对象逐件显现并行；`revealObjects()` 末尾的调用保留为兜底。
- `prefers-reduced-motion` 下 `.hero.is-copy-in ...` 全部 `animation:none`，直接落终态。

## 三、验收

- 静态：内联 CSS 括号平衡；7 段 inline JS `node --check` 全过。
- 浏览器视觉：按用户 16:10 的硬约束，本线未启动 / 接管 Chrome 或 Safari，未截图；首屏观感需用户手动打开确认。
- 重点看：像素幕落完后，eyebrow→标题→副文→按钮→四个统计是否依次出现；对象是否仍在逐件显现；reduced-motion 是否直接终态。

## 三·追加 左右栏入场（16:15）

- 用户指出：真正“硬切”的是 Storybook 工作台的左 TOC 和右 Preview；此前 `.reveal` observer 只收 `main` 的章节头 / 卡片 / 导语，左右两栏没有入场。
- `reveal` observer 增加 `.workbench > .worktoc,.workbench > .workpreview`；当时先给两栏 `40ms` / `90ms` 独立延迟（16:35 已统一改为 hero-ready 队列）。
- 仍走同一条 `--motion-enter`（320ms + 8px），reduced-motion 直接终态；中间卡片原有 4 槽延迟不变。
- 验收：静态 CSS 括号与 7 段 JS `node --check` 通过；浏览器视觉按硬约束未跑，需用户手动看左右两栏进入视口的表现。

## 三·追加 整体 reveal 收口（16:20）

- 左右栏加入 observer 后仍可能是“硬切”的根因在更底层：旧 `.js .reveal` 走 `transition`，当 IO 在首帧就命中（带锚点打开、恢复滚动位置、rail 已进入视口），`.reveal` 与 `.is-in` 同一帧写入会被浏览器合并成一次跳变。
- 改为 `@keyframes revealIn`：`.is-in` 一挂上就真实跑 `320ms`，延迟仍由 `--reveal-delay` 控制；章节头 / 卡片 / 导语 / 左右 rail 同一套。
- 当时加 900ms 兜底（16:35 改为 hero-ready + 3s 兜底）。
- 清理历史遗留：删除未被任何规则引用的 `heroPieceIn` keyframes、无效的 `.hero-objects.ready .hero-object{animation:none}`；合并两份重复的 `prefers-reduced-motion` block。
- 验收：CSS 括号平衡、7 段 inline JS `node --check` 通过；浏览器视觉按硬约束未跑。

## 三·追加 左目录一开始不存在（16:26）

- 用户反馈“一开始没有左边目录”。根因不在 reveal，而在旧布局兜底：
  - `.shell.workbench:has(#worktoc:empty){grid-template-columns:minmax(0,1fr) 400px}`
  - `.shell.workbench:has(#worktoc:empty) .worktoc{display:none}`
- `#worktoc` 在 HTML 里是空 `<aside>`，TOC 由页尾 JS 生成。首帧 `:empty` 成立，左栏被 `display:none`、网格退成两列（中栏 + 400px Preview）；TOC 生成后 `:has` 失效，网格瞬间变三列（224 + 中栏 + 570），左目录才“突然出现”，右 Preview 也从 400 跳到 570。
- 已删除这两条空目录兜底：`.shell.workbench` 从首帧就固定 `224px minmax(0,1fr) 570px`，TOC 生成只填内容，不再触发整页列宽跳变。
- 与 reveal 的关系：左栏有内容后仍走 `revealIn`，进入视口时 320ms 渐入；不会因 `:empty` 被 `display:none` 跳过。
- 验收：静态 CSS 括号/JS 语法通过；浏览器视觉按硬约束未跑。

## 三·追加 等 Hero 完全落定再逐个入场（16:35）

- 用户新口径：下方内容必须等 Hero 全部出完，再一个一个出来。原 observer 在 Hero 动画还没结束时就可能把下方节点标成 `is-in`，左右栏和章节会抢跑。
- 新增 `heroready`：Hero 的幕、物件、文字、四个统计全部落定后，`markHeroReady()` 写 `documentElement.dataset.heroReady='1'` 并派发 `heroready`；计时覆盖“最后一个统计 `.56s` 起步 + `320ms`”，不是幕一落就放行。
- reveal 改为 hero-gated 队列：Hero 完成前所有下方节点保持隐藏；完成后按 DOM 顺序排队（TOC → 章节头 → 导语 → 卡片 → Preview），每 `70ms` 起一个，`revealIn` 320ms 各自跑。
- 进入视口只加入 `visible` 集合，不直接 `is-in`；队列一次只取一个，滚动中新进入的节点接在队尾；3s 兜底防止 hero 标记异常时永远隐身。
- `:has(#worktoc:empty)` 的列宽兜底已删除，工作台首帧固定 224 / 1fr / 570；TOC 生成不再触发布局跳变。
- 验收：静态 CSS 括号、7 段 inline JS `node --check` 通过；浏览器视觉按硬约束未跑。

## 四、不要回退

- 不要把 hero 文字重新改成父级整组 `.45s` fade，也不要恢复第 557 行的 `animation:none`。
- 不要把 `showHeroCopy()` 移回所有对象 reveal 完成之后；幕落即起。
- 不改 Preview 跟随、SB85 映射、SB86 的 `holdSpy` 和 active 卡无描边口径。
