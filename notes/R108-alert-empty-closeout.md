# R108 · 施工单：Alert / Empty 收口（不重做布局）

> 编号：R108 ｜ 状态：**已落码** ｜ 日期：2026-12-20 ｜ 分支：`design-tweaks`

> 前提（实测）：R106 的**布局规格已经被另一条线落进工作树**（未提交）——`.alert-dialog` 已是 `max-width:320 / radius-20 / 0 0 0 1px line-2 + 0 8 24 12%`，`.empty-state` 已分 page/inline 两变体，`<480` 已改 `order:-1`。
> **本单只做收口**：4 个小缺口 + 验收。**不要重排布局、不要改圆角/内距数值**。

## 0.0 复制即用 prompt

```
在 /Users/d502/Desktop/apg/roomful（分支 design-tweaks）执行 notes/R108-alert-empty-closeout.md。
只做 T1–T3 三处，不要动 .alert-dialog / .empty-state 的尺寸、圆角、内距、颜色。
每处改完贴 diff 并说明验收结果；遇到与本文不符的现状先停下问我。
```

## 1. 现状核对（别重复改）

| 规格项 | 现状 | 位置 |
|---|---|---|
| 320 / r20 / 1px `line-2` + `0 8 24 12%` | ✅ 已落 | `components.css` `.alert-dialog` |
| scrim `ink-950 40%` | ✅ 已落 | `.alert-dialog__scrim` |
| media 120 高、`line-2` 下边 | ✅ 已落 | `.alert-dialog__media` |
| badge 40 / r12 / accent 12% | ✅ 已落 | `.alert-dialog__badge` |
| title display `--type-heading` / 2 行钳制 | ✅ 已落 | `.alert-dialog__title` |
| actions `8 20 20` / gap 12 / 主用 `btn--primary` | ✅ 已落 | `.alert-dialog__actions` |
| danger 主键面 = `feedback-danger` + `sand-50` | ✅ 已落 | `.alert-dialog--danger` |
| `<480` 竖排、主键在上 | ✅ 已落 | `@media (max-width:480px)` |
| Empty page/inline 两变体 | ✅ 已落 | `.empty-state` / `--inline` |
| 进场 160ms | ✅ 已落 | `@keyframes alert-in` |

## 2. T1 · 退出动效（现在只有进没有出）

**问题**：关闭时直接 `hidden=true`，弹窗瞬间消失，与 160ms 的进场不对称。

**改**（`components.css`，紧接 `alert-in` 之后）：

```css
@keyframes alert-out{from{opacity:1;transform:none}to{opacity:0;transform:translateY(4px)}}
.alert-dialog__scrim.is-closing .alert-dialog{animation:alert-out 120ms cubic-bezier(.4,0,1,1) forwards}
@media (prefers-reduced-motion:reduce){.alert-dialog__scrim.is-closing .alert-dialog{animation:none}}
```

**JS**（`house-app.html`）：新增统一关闭函数，三条路径（Esc / 点 scrim / close 按钮）都走它：

```js
let addClosing=false;
function closeAdd(){
  if(addPopup.hidden||addClosing)return;
  addClosing=true;
  addPopup.classList.add('is-closing');
  setTimeout(()=>{
    addPopup.classList.remove('is-closing');
    addPopup.hidden=true;addClosing=false;
    if(UI.opener)UI.opener.focus();
  },120);
}
```

- Esc 分支（现在 `addPopup.hidden=true`）改成 `closeAdd()`。
- scrim 的 `pointerup` 关闭分支同样改 `closeAdd()`。
- 连点两次不得触发两次动画（`addClosing` 已挡）。

## 3. T2 · 初始焦点与焦点闭环

**问题**：`openAdd()` 现在 `addClose.focus()`，焦点落在右上关闭键；规格要求落在**次按钮**（破坏性场景绝不让焦点先落在危险键）。

**改**：

```js
function openAdd(){UI.opener=addFab;addPopup.hidden=false;
  (addPopup.querySelector('.btn--secondary')||addClose).focus();}
```

**补 Tab 闭环**（弹窗内不得跑出去）：

```js
addPopup.addEventListener('keydown',e=>{
  if(e.key!=='Tab')return;
  const f=[...addPopup.querySelectorAll('button:not(:disabled),input:not(:disabled),[tabindex]:not([tabindex="-1"])')];
  if(!f.length)return;
  const first=f[0],last=f[f.length-1];
  if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}
  else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}
});
```

验收：打开后 `document.activeElement` 是 Cancel；Tab 到最后一个按钮再按 Tab 回到第一个；Esc 关闭后焦点回到 `.tab-add`。

## 4. T3 · 清掉同类 hack（`notice`）

`components.css:828` 还有一条与弹窗同源的写法：

```css
.notice__actions .btn:not([aria-pressed="true"]){--face:var(--color-surface-sunken);--sheen:none}
```

它会把 `.btn--primary` 的面一起改回 sunken，字色仍是 cream → 1.14:1。改成：

```css
/* 次键走语义类，不再改 --face；主键保持 action-primary */
.notice__actions .btn{flex:1 1 0;min-width:0;justify-content:center}
```

并在 HTML 侧把 notice 的次按钮加 `.btn--secondary`、主按钮加 `.btn--primary`（`storybook-ui.html` 与 `index.html` 各若干处，用 Grep 定位，不要全量重构）。

## 5. 验收

数值（与 R106 §4 一致，复算不得偏离）：

| 项 | 目标 |
|---|---|
| 主键 cream on `violet-700` | 8.10 |
| danger 主键 `sand-50` on `rose-600` | 5.47 |
| 次键 text-primary on overlay | 15.72 |
| 边 `line-2` 对卡 | 2.00（装饰） |
| 进场 / 退场 | 160ms / 120ms |
| 弹窗高上限 | `min(90vh,640px)`，正文区滚动 |

门禁：

```bash
node tools/preflight.mjs      # 不新增 FAIL
node tools/check-ui.mjs       # 不超过 18 error（当前基线 18，多的一条是 UI-09 导航章数）
node tools/check-contrast.mjs # 0 error / 0 warn
node tools/check-house.mjs    # 0 / 0
node tools/changelog.mjs "R108 alert/empty closeout: exit motion, focus ring, notice face fix"
```

## 6. 回执模板

```
R108 ·
- T1 退出动效：alert-out 120ms + closeAdd()，三条关闭路径已统一
- T2 焦点：openAdd 落 .btn--secondary；Tab 闭环已加；Esc 回焦 .tab-add
- T3 notice：删除 --face:sunken hack，改 .btn--secondary / .btn--primary
- 门禁：preflight 同基线 · check-ui 18 · check-contrast 0/0 · check-house 0/0
- 未做：OPEN-16…21
```

## 7. 禁改 / 未决

- 禁改：`.alert-dialog` / `.empty-state` 的尺寸·圆角·内距·面与边；`tokens.css`；夜间；`archive/`。
- OPEN-16：day `--sheen-face` 50% 是否压到 30%（按钮上显洗白）。
- OPEN-17：`.alert-dialog` 是否正式改名 `.alert`。
- OPEN-19：标题 display 20 已落，若要 mono 15 需回退。
- OPEN-20：Empty 默认透明底已落，确认保留。
- OPEN-21：Toggle 关态拇指 ink / 白。

---

## 8. 验收回执（2026-12-20，对已落工作树的 R105 + R106 布局）

### 8.1 数值：全部与规格一致（2 位小数）

| 项 | 规格 | 实测 |
|---|---|---|
| 主字 / 页 | 15.72 | 15.72 |
| 次级字 / 页 | 7.10 | 7.10 |
| 禁用字 / 页 | 3.33 | 3.33 |
| border / 页 · 卡 | 3.15 · 3.39 | 3.15 · 3.39 |
| 卡 / 页 | 1.08 | 1.08 |
| 页 / 沉面 | 1.11 | 1.11 |
| `line-3` / 卡 · 页 | 3.72 · 3.45 | 3.72 · 3.45（`#858193`） |
| `line-2` / 卡 | 2.00 | 2.00 |
| cream on violet-700 | 8.10 | 8.10 |
| sand-50 on rose-600 | 5.47 | 5.47 |

### 8.2 计算样式（headless，375×812@2x，真实 components.css，无覆盖）

- `.alert-dialog`：`max-width 320` / `r20` / `shadow 0 0 0 1px line-2 + 0 8 24 12%` / `max-height 640` ✓
- badge `40×40 r12`；title `20/700, lh 24, clamp 2`；text `14/21.7` + `#545159` ✓
- actions `padding 8 20 20, gap 12`；两键实测 **134 / 134 等宽** ✓
- `btn--primary` 面 `violet-700 #5036A9` + 20% 白顶光 + `0 2 6 14%`（OPEN-3 取 A）；danger 面 `rose-600 #9C4D58`、无顶光 ✓
- close `32×32 r10`；Empty page `32 24 / minH 240 / glyph 48 r12`；inline `24 16 / minH 160 / glyph 40 r10 / sunken` ✓

### 8.3 不通过项（需修，编号接 T 序号）

| 编号 | 问题 | 证据 |
|---|---|---|
| **T4** | `index.html` / `storybook-ui.html` 四个弹窗里**只有第 1 个换成 `btn--secondary/btn--primary`，另 3 个（warning/danger/info）仍是 `class="btn"` + `aria-pressed`**。`.btn` 默认面 = `surface-overlay`，与弹窗面同色 → 两键都是无边白块，Delete 字 `sand-50 on #FDFDFE` = **1.04:1**（截图实测几乎不可见） | `/tmp/acc2.png` 上「现 storybook」vs 下「应为」 |
| **T5** | `house-app.html` 的 Add 弹窗只有 **1 个 disabled 的 `btn--secondary`**，无 Cancel / 主键 → 双键排布、danger 变体、`<480` 主键在上三件事在产品里**零覆盖** | `house-app.html:804-817` |
| **T6** | Empty 标题实测 **18px**（`--type-heading-s`），R106 §3 写的是 16 → 二选一，不能留两套口径 | `getComputedStyle(.empty-state h4)` |
| **T7** | 图标表里**没有 trash / alert**，danger 的 badge 无图可放（规则禁自绘，所以只能换件） | `grep trash design-system/icons.js` → 0 |
| **T8** | `role`：house 用 `role="dialog"`，storybook 四个用 `role="alertdialog"`；同一组件两套语义 | `house-app.html:804` |
| — | 既有、非本次引入：`preflight` 4 FAIL（doc S6 色板标签空、fonts 1、base `tools/check.mjs` 仍找根 `/tokens.css` 而文件早已在 `design-system/`）、`check-ui` 18（基线 18） | `.preflight/last.json` |

### 8.4 判定

- **R105（Day 近白）**：通过，数值零偏差。
- **R106 布局**：CSS 通过；**DOM 一半没跟上（T4/T5）**，故不能算完成，T4 并入本单一起做。
