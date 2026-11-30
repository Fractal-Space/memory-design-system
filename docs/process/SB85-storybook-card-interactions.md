# SB85 — Storybook 卡片与交互交接（2026-11-29）

> 给 Storybook 线、设计线、只读方共用。先读这页，再看 `daily/2026-11-29.md` 的 15:35–16:01。
> **后续修正（SB86，16:01）**：Preview 选中循环已在首个命中处 `break`；active 卡 2px 顶线已移除。当前口径以 `SB86-storybook-preview-follow.md` 为准。
> 主要文件：`storybook-ui.html`。快照：`archive/storybook-ui-2026-11-29-1556-interactions-focus.html`。

## 一、这轮改了什么

### A. 卡片正文与规格栏（15:35）

- `.say` / `.card > .lead` 正文 `12px → 14px`（`--type-ui`），行高 `1.65 → 1.6`。
- `Use / Spec / Never` 标签栏 `48px → 56px`，栏距 `4px → 8px`；正文 `max-width:64ch`。
- 1440 workbench 卡 `min-height:260px → 0`，卡片按内容收高；active 卡 demo 搬去右栏后不再留固定空白。
- Hero 原子统计 `7 → 8`；Parts lead 明确“Line 与两组菜单分子也归在这里”，与 11 sections 对齐。

### B. Preview 与交互（15:52–15:56）

- **Preview 跟随修正**：`updateActive()` 从“最后一张 `top <= cutoff`”改为“第一张 `bottom > cutoff`”目标；SB86 补上首个命中处 `break`，否则实际会走到页底最后一张。修复章节头把首卡推到 cutoff 以下时，可见 Pill tab、Preview 还停在上一张卡。
- **补全空预览**：`PREVIEW_SOURCE` 增加
  - `case: ['.case-demo']`
  - `edge: ['.edge-demo']`
  - `toggle: ['.toggle-demo']`
  28 张卡全部有预览：`palette` 走 inspector，其余 27 张有 `PREVIEW_SOURCE`。
- **TOC 点击**：先 `setActive(target,true)` 再 `smooth` 滚动，右栏立即切到目标卡；TOC 同步 `aria-current`。
- **卡标题 / meta 成为预览入口**：桌面点标题切右栏；1024 点标题直接开 Preview 抽屉。demo、button、input、label、`[role=tab]` 等控件点击被过滤。
- **active 卡标识（SB86 已移除）**：`.card.is-active` 曾加 `2px` 顶部 `--color-action-primary` 线。
- **Preview 故事标签键盘**：roving tabindex + `← → ↑ ↓ Home End`。
- **1024 Preview 抽屉焦点**：打开后焦点移到 Close；关闭后回到触发元素（`previewReturnFocus`）。

## 二、不要回退 / 不要撞车

- Hero 的像素物件、角色转头、鼠标灯忽闪、点击光环属于另一条线，**不要改**；这轮没动这段代码。
- Preview 是“移动真实 demo 节点”，不是 clone。不要为了卡片同时显示而复制 source，否则状态/交互会分叉。
- `setActive()` 依赖 `cards`、`storiesFor()`、`buildPreview()` 已初始化；它们都在同一 IIFE 内，事件触发时已就绪。不要在 `cards` 定义前调用。
- 1440 右栏 sticky、1024 抽屉是两套布局；改预览时两边都要过。
- 并发状态：15:54 另一位同事改过 `storybook-ui.html` / `components-ui.css`，本页只记录本线增量，不把整份 hash diff 都算到 SB85。

## 三、验收状态（要如实转述）

- `node tools/check.mjs`：`0 error / 1 warn`。
- 7 段内联脚本 `node --check`：全过。
- `node tools/preflight.mjs`：**FAIL 5/7**，不是本轮的 UI 回归：
  - `conformance`：`archive/hero-room/hero-room-v2.html` / `hero-room-v3.html` 未加载 `icons-ui.js`（归档旧样张）。
  - `doc`：`archive/v1/storybook.html` 探针 S6 色板标签为空；`#room-grid` 是旧存档页，不是当前 `storybook-ui.html`。
- **动态截图未重跑**：本轮本机 headless Chrome 被系统回收，交互态需要用正常浏览器复拍后再对外说“已验收”。

## 四、可直接粘贴给下一位的 prompt

> 你在 Roomful 的 Storybook 线工作，只改 `storybook-ui.html`。开工前先读 `docs/process/SB86-storybook-preview-follow.md`、`docs/process/SB85-storybook-card-interactions.md`、`COLLAB.md` §2–§4 和 `daily/2026-11-29.md` 的 15:35–16:01；先跑 `node tools/status.mjs`，看到红先查当天日报是否有人声明 in-flight。
>
> 这轮已经定了：卡片正文 14px、标签栏 56px；Preview 跟随“第一张 bottom > cutoff”的卡，命中即 `break`；点 TOC 立即切 Preview 并锁目标到滚动结束；Case/Edge/Toggle 必须有 live preview；点卡标题/meta 切 Preview（1024 开抽屉）；卡 active 不要 2px 顶线；Preview 故事标签支持方向键/Home/End；1024 抽屉焦点进出要回到触发元素。不要回退这些行为，也不要动 Hero 的像素动效、鼠标灯、点击环。
>
> 继续做交互时优先看：palette 色块点击是否应只选中、不自动复制；Preview 抽屉是否要加 Tab 焦点陷阱；Notice/Alert demo 是否需要 reset；整卡点击是否需要显式 Preview 标识。改完跑 `check`；`preflight` 若仍红，先确认是 conformance/doc 两项既存问题，不要误判成本轮回归。
