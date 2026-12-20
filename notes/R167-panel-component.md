# R167 · 目录栏与预览栏做成同一个 Panel 组件

状态：**已落码（本线）** ｜ 2026-12-21 ｜ 分支 `design-tweaks`
触发：用户原话「你把 preview 和 contents 都做成组件吧，不然实在是太乱了。」

## 1. 乱在哪（改前实测，非估计）

两根栏是同一件东西，但各写一套骨架，`worktoc__* / workpreview__*` 里属于「栏壳」的那一层共 **57 处**：

| 一件东西 | 目录栏 | 预览栏 |
| --- | --- | --- |
| 吸顶/栏高 | `.workbench .worktoc`（80 / `100svh-104`） | `.shell.workbench > .workpreview`（64 / `100svh-64-24`）→ R165 才追平 |
| 底色 | `.worktoc` 透明 | `.workpreview` surface-default |
| 边 | 桌面 0；抽屉 `border-right` | 桌面 `border-left`；抽屉 `border-left`；≤719 `border-top` |
| 滚动 | 整个 panel `overflow:auto`（栏头会跟着滚走） | `__body` 滚动（栏头钉住） |
| 栏头 | `.worktoc__head` + `margin:-16px -12px 0` 抵内距 | `.workpreview__bar`（R165 才合并成 `.panel-head`） |
| 关闭键 | 自写 32×32 / r8 / hover mix | `.btn--icon.btn--sm.btn--tertiary` / r10 |
| 行条 | 无 | `__switch` / `__subswitch` 两条，线归谁写了两遍 |
| 浮动开关 | `.worktoc__toggle` 自写 left/bottom/48 | `.workpreview__toggle` 自写 right/bottom/48 |
| 遮罩 | 借用 `.workpreview__scrim` | 自己的 |

## 2. 改法：一个 `.panel` 组件，两个变体

```html
<aside class="workrail panel panel--lead"  id="worktoc">
  <div class="panel__head"><b class="panel__title">Contents</b><span class="panel__meta">32 cards</span><button class="… panel__close">✕</button></div>
  <div class="panel__body">…条目…</div>
</aside>

<aside class="workrail panel panel--trail" id="workpreview">
  <div class="panel__head"><b class="panel__title">Preview</b><span class="panel__meta" id="workpreview-context">…</span><button class="… panel__close">✕</button></div>
  <div class="panel__row panel__row--top" id="workpreview-switch" hidden></div>
  <div class="panel__row panel__row--sub" id="workpreview-subswitch" hidden></div>
  <div class="panel__body" id="workpreview-body"><div class="workpreview__stage card" id="workpreview-stage"></div></div>
</aside>
```

| 类 | 职责 | 规格 |
| --- | --- | --- |
| `.panel` | 外壳 | 纵向 flex、`min-width/min-height:0`、`overflow:hidden`、底色吃 `--panel-surface` |
| `.panel__head` | 栏头 | 56 高 / `0 16px` / center / gap 8 / 恒 1px 下边线（R165 的 `.panel-head` 并入此名，没有第二份实现） |
| `.panel__title` / `__meta` | 标题 / 副文 | 14·400·.06em·uppercase·primary ／ 12·16·.02em·secondary·省略号 |
| `.panel__close` | 关闭键 | 只定「何时出现」；32×32、r10 全吃 `.btn--icon.btn--sm.btn--tertiary` |
| `.panel__row` | 行条 | 44 高、`padding:0 var(--panel-px)`、可横滚；`--sub` 变体高度自适应 + 1px 下边线 |
| `.panel__body` | 唯一滚动容器 | `flex:1 1 auto` + `overflow:auto` + 内距 `--panel-py/px/pb` |
| `.panel__toggle` | 浮动开关 | 48 高、`--lead` 贴左 / `--trail` 贴右、24 边距（≤719 收 16） |
| `.panel__scrim` | 共用遮罩 | 两栏一份 |
| `--lead` / `--trail` | 变体 | 只差三件：面的颜色、边在哪一侧、内距（12 / 24） |

栏内内容不塞进组件：目录条目仍是 `.worktoc__item/fold/groups/foot`，舞台仍是 `.workpreview__stage/__live/__empty`。

同步改到的文件：`tools/check-surface-radius.mjs`（SELF 白名单 `.workpreview` → `.panel--trail` + `.panel--lead`）、`tools/check-workbench.mjs`（W2 的 `.workpreview__close/scrim/toggle` → `.panel__close/.panel__scrim/.panel__toggle--trail`）。

## 3. 验收：1440×900 逐项与改前比（同一个探针，改前改后各跑一次）

| 项 | 改前 | 改后 |
| --- | --- | --- |
| `docH` | 12,521 | **12,521** |
| 目录栏 box | 36 / 673 / 200×725 | **同** |
| 预览栏 box | 1004 / 673 / 424×725 | **同** |
| 两栏栏头 | 56 高 / `0 16px` / 1px | **同** |
| 目录首条 | 777 / 左 52 / 168×32 | **同** |
| 目录页脚 | 1326 / 48 / 176×56 | **同** |
| 预览体 padding | 24 | **24** |
| 舞台 | 753 / 1029 / 375×621 | **同** |
| `main` | 260 / 665 / 720 | **同** |
| 首卡 | 908 / 260 / 720×829 | **同** |

结论：桌面 1440 落点 0 位移（像素级相同）。

**行为升级 1（栏头钉住）**：1440×600（栏高 425，内容溢出）把 `#worktoc .panel__body` 滚到底 `scrollTop 133` → 栏头仍在 `673`，首条从 777 上移到 644。改前滚动发生在 panel 上，栏头会跟着滚走。

**行为升级 2（行条）**：点 `type` 卡（两张 story）→ 一级行条 `44` 高、`padding 0 24`、`border-bottom 0`（线归栏头）、pill 32 高；二级行条 `auto` 高 + `0 24 8` + `border-bottom 1px`；预览体紧随其后 `padding 24`。

**断点（1024 / 768 / 500，探针读 box，非目测）**：

| 断点 | 目录抽屉 | 预览抽屉 |
| --- | --- | --- |
| 1024 | 0→813 满高 / 320 宽 / `border-right 1` / 头 56 / 体 757 `auto` / 关闭 32×32 r10 | 0→813 满高（**改前 64→789**）/ 460 宽 / `border-left 1` / 舞台 411 |
| 768 | 同上 320 | 460 宽 / 舞台 411 / 浮动键 101×48 |
| 500 | 320 | 底抽屉 78dvh（634）/ 满宽 / `border-top 1` / 头 56 / 体 577 |

页面横溢：1024/768/500 均 **0**。

## 4. 顺带改掉的一处（需用户知情）

**预览抽屉在 ≤1359 原来只有 64→789（725 高，底下露 103px 页面）**，因为吸顶规则 `.workbench .workpreview{top/height}` 的优先级压过了抽屉自己的 `inset:0`。两条栏合并成组件后抽屉几何只有一处，现在两栏抽屉都是 `inset:0` 满高。若用户要保留「顶栏下面起」的旧观感，把 `.panel--trail` 的 `inset:0 0 0 auto` 改回 `inset:64px 0 0 auto` 即可，一行。

## 5. 没做的事

- **没加 Components 章的标本卡**：`docH` 12,521 已经压着 ≤11,500 的验收线，加一张卡只会更远。Spec 先落在本文件 §2 与 `storybook-ui.html` 的 Panel 段注释里。要上标本，建议放 `components > container` 组第 5 张卡，等同组高度腾挪。
- 没动 `design-system/*`、`house-app.html`、`tweaks.html`、`i18n/*`（并行线在用）。

## 6. 门禁

`node tools/sync-storybook-entry.mjs` 已同步；`preflight` **10/10 PASS**（指纹 `storybook-ui.html@644b87e6`）；`check-workbench` **4/4**（W1 200/720/424 sticky·static·sticky；W2 close/scrim/toggle 全 none；W3 32 卡 0 横滚；W4 32/32 归属与 context 一致）。`check-surface-radius` 0 error（白名单改名后复测）。

## 7. 证据图

- `preview/p4/r167-panel-1440.png` — 1440 桌面两栏同高、栏头同基线、单线。
- `preview/p4/r167-drawer-lead.png` — 1024 目录抽屉：满高、栏头 + ✕ + 页脚钉底。
- `preview/p4/r167-drawer-trail.png` — 1024 预览抽屉：满高（改前 64→789）、460 宽、栏头单线。
