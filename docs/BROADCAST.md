# 给各条线的开工一句话

> 用法：按对方角色复制一条，整段粘贴即可；不要改命令。旧代号对照：D-doc = Designer Storybook，D-room = Designer Room。

## 0. 通用（第一次接入的 chat）

> 以后动 roomful 前先跑 `node tools/status.mjs` 看门禁和当天最后两条播报，再按根 `README.md` 的「按任务找文件」读你那一份；只改你名下的文件、同一文件不双写，开工和收工都写进当天 `daily/`，交前 `node tools/preflight.mjs` 必须 PASS 再 `node tools/changelog.mjs "改了什么"`。

## 0.1 浏览器硬约束

> 任何线、任何 agent 都不允许操控用户的浏览器，包括 Chrome 和 Safari。不弹窗、不接管标签页、不点击、不登录、不注入脚本、不读页面状态，也不使用 browser-use / computer-use / AppleScript / 远程调试代操作。需要浏览器结果时，由用户手动提供；违反即停止并在 `daily/` 写明。

## 0.2 单线执行

> 本仓单线执行。任何线、任何 agent 都不得创建子 Agent / Organizer，也不得拆子任务派活；需要并行时由用户开窗口。已派出的立即停止，并在 `daily/` 写明原因、停止时间和已有产出；子 Agent 结论只作线索，必须回本线复核后才能落文件。

## 1. Designer Storybook（设计/派活）

> 你只负责定稿与派活：把 Storybook 要改什么写进 `notes/storybook.md`，交给 Storybook 执行；`storybook-ui.html` 由它改，你不直接动。开工前跑 `node tools/status.mjs`，收工把结论写进 `daily/`。

## 2. Storybook（执行 storybook-ui.html）

> 你只改 `storybook-ui.html`；旧的 `storybook.html` 和 `objects.js` 已冻结在 `archive/v1/`，别再动，样式值只引 `tokens-ui.css` / `components-ui.css`。开工先跑 `node tools/status.mjs`，红灯先查当天 `daily/` 有没有人声明 in-flight，别当自己的 bug；改完 `preflight` PASS 再 `changelog`，同一文件不双写。

## 2b. Storybook 交互交接（2026-11-29）

> 先读 `docs/process/SB86-storybook-preview-follow.md`，再读 `SB85-storybook-card-interactions.md` 与 `daily/2026-11-29.md` 的 15:35–16:01。`storybook-ui.html` 已落：卡片正文 14px / 标签栏 56px；Preview 滚到哪里显示哪里（首个 `bottom > cutoff` 即停），TOC 点击锁目标到滚动结束；Case/Edge/Toggle 补 live preview；卡标题/meta 可点（1024 开抽屉）；卡 active 2px 顶线已移除；Preview 故事标签支持方向键；1024 抽屉焦点进出。不要回退这些，也不要动 Hero 像素动效 / 鼠标灯 / 点击环。验收：check-ui 0/0、check-house 0/0、check-contrast 0/0；preflight 余 conformance 旧样张与 doc 旧探针，不是本轮 Storybook 回归。

## 2c. Storybook 首屏入场（2026-11-29）

> 先读 `docs/process/SB87-storybook-hero-entrance.md`。Hero 文字逐元素入场，像素幕落完挂 `is-copy-in`；Hero 全部落定（`heroready`，最后一个统计 `.56s+320ms`）前下方工作台保持隐藏，之后 TOC → 章节头 → 导语 → 卡片 → Preview 按 DOM 顺序每 70ms 起一个，各走 320ms `revealIn`。已删 `:has(#worktoc:empty)` 空目录兜底，网格首帧固定 224 / 1fr / 570；3s 兜底防止 Hero 标记异常。不要恢复 `animation:none`，不要把内容提前到 Hero 完成前，也不要把左右栏移出队列。

## 2d. Storybook Preview 内容统一（2026-11-29）

> 先读 `docs/process/SB90-storybook-preview-content-spec.md`。Preview 内部统一为 bar 56 / switch 44 / body padding 20 / 内容 gap 24；桌面右栏、1024 抽屉、720 sheet 共用一份 shared chrome，不再各写一份。所有直接预览源 `margin:0 auto` 清掉自带 18px 顶距；固定画布居中，块级源自然拉满；Hint / Alert / Notice 继续带 `.preview-source--fill`。Palette 在 Preview 内固定单列 ramp，窄栏不切双列。不要恢复 `max-width:none` / `margin-inline:auto`，也不要把 bar / switch / body 复制回 media。

## 2e. Storybook 规范全覆盖（2026-11-29）

> 先读 `docs/process/SB92-storybook-spec-coverage.md`。Ground 新增 `#light`（7 个 alpha 受光角色）与 `#material`（四档 surface + glass / 无模糊降级）；Line 的 `#edge-states` 补 `w2 + line-5 · toggle seat`。`PREVIEW_SOURCE` 已加 `light` / `material`；新增后 Ground 10，SB93 移动 `line` 后运行时 9，TOC 29 张。不要并回 Light，不要把 `line-5` 当灰框，也不要恢复旧 Edge 独立卡。

## 2f. Storybook 导航与标题编号（2026-11-29）

> 先读 `docs/process/SB93-storybook-nav-numbering.md`。顶栏章节映射改为运行时从 DOM 重建，三张卡移动后 workbench 调 `window.refreshChapterNav()`；Ground / Parts / Assembly 计数同步为 9 / 11 / 9。每张卡写 `data-seq` 并在 `h3` 前插 `.card-seq`，TOC 读同一个序号，卡标题 01–29 与目录一一对应；TOC group head 加 `01/02/03`。跳转锁 950ms 导航 spy，默认 smooth；`ensureTocItem()` 只滚目录自身让当前项跟手，不要改成 `scrollIntoView` 带动整页，也不要把 `holdChapterNav()` 删掉。

## 2g. Storybook 线条审计（2026-11-29）

> 先读 `docs/process/SB94-storybook-line-audit.md`。左右栏不再用 1px `--line-1` 四面围框，改为 `border:0`，只靠底色差和 24px 间距分区；`topnav` 降到 `line-1`。Preview 的 bar / switch 原来各有一条底边，已改为只留 switch 一条，bar 仅在 switch 隐藏时用 `:has(+ [hidden])` 补回。`card-seq` 右侧短竖线已去掉；`#hint-slot` 外层 2px + 内层 1px 的双框改为单层 `line-2`。`workbench` 第二、三章补回一条 `line-1` 顶线，第一章不画。不要恢复左右栏外框，也不要把 bar 底边加回来。


## 2h. Storybook Token / Code 复制（2026-11-29）

> 先读 `docs/process/SB98b-storybook-copy-and-deploy.md`。30 张卡页脚加 `Tokens`，20 张组件卡再加 `Code`；复制按当前主题从 live DOM + CSSOM 取 token、CSS、canonical markup 和真实状态机，不另存静态样张。`copy-manifest.js` 是 registry 与复制 UI 的唯一入口，`storybook-ui.html` 末尾已引。Code 全选择器 scoped，去掉 `#id` / `html` / `body` / `!important`；纯 CSS 组件不塞空 script。静态包在 `site/`，只带被引用资源；`index.html` 跳 `storybook-ui.html`，`house-ui.html` 作为 Secondary 保留。复制功能以 HTTP 打开为准，`file://` 下 CSSOM 可读性依浏览器而定。


## 2i. Storybook 动效与交互精修（2026-11-29）

> 先读 `docs/process/SB99-storybook-motion-interaction.md`。Preview 切换先归零 `workpreview-body` 滚动，再给 `.workpreview__live` 320ms `previewIn`（opacity + 6px translate）；上下文 120ms 重播。TOC 当前项改 color / bg / border 过渡，`ensureTocItem()` 改自身 `scrollTo smooth`，reduced-motion 回 auto。复制按钮点击后即时 `Copied` / `Blocked` 并在 1.2s / 1.6s 复位。只动 color / background / border / translate / opacity，不动尺寸与位置。


## 2j. App Drawer 出场动效（2026-11-29）

> 先读 `docs/process/SB100-app-drawer-motion.md`。抽屉不是缺规范，是 `hidden` 移除后 before-change style 不稳定。现在 `hidden=false` 后强制读一次布局再加 `is-open`：panel 320ms 滑入、scrim 同步、bar 120ms 后 120ms 淡入；关闭 200ms，220ms 后 hidden。iframe 不做淡入，避免 lazy load 空面板。


## 2k. Storybook 目录：组内 A–Z（2026-11-29）

> 先读 `docs/process/SB102-storybook-alphabetical-index.md`。Ground / Parts / Assembly 三个大分组保留，只把每组内卡片按标题 A–Z 排序；`Line weights` 和两个 menu 仍归 Parts。标题已去泛称：Color ramp / Semantic roles / Type scale / Letter case / Space scale / Line weights 等。不是全页 A–Z 字母段。

## 3. Designer Room（设计/派活）

> 你只负责定稿与派活：把 Room html 要改什么写进 `notes/house.md`，交给 Room html 执行；`house-ui.html` 由它改，你不直接动。开工前跑 `node tools/status.mjs`，收工把结论写进 `daily/`。

## 4. Room html（执行 house-ui.html）

> 你只改 `house-ui.html` 外壳（工具栏、底栏、弹层），`memory_house_base.html` 已冻结在 `archive/v1/`，`ART` 画面色板也不动。开工先跑 `node tools/status.mjs`，红灯先查当天 `daily/` 有没有人声明 in-flight，别当 bug；改完 `preflight` PASS 再 `changelog`，同一文件不双写。

## 5. 只读方（产品 / 外部）

> 你不需要改文件：状态看 `node tools/status.mjs`，口径看根 `README.md` 的「按任务找文件」，历史看 `docs/` 与 `daily/`；看到红灯先查当天日报有没有人声明 in-flight，别直接当 bug。
