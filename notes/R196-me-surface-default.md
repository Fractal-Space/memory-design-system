# R196 · Me 页底色归位（页面底走 `surface-default`）

> 状态：**待施工** ｜ 日期：2026-12-21 ｜ 分支：`design-tweaks`
> 影响文件：`house-app.html`（`.me` / `.me__nav` 两条）
> 是否改码：**是**（两行）｜ 位次：独立，不阻塞 R193 / R185
> 来源：Designer 审阅「memory 页与 me 页底色不一致」的质疑后实测定位

## 0. 复制即用 prompt

```text
【流转】Designer 已定位问题并给出两行改法（本单 §3）。你是 House APP 执行者，按 §3 改、按 §4 自测。

在 /Users/d502/Desktop/apg/roomful（macOS，Bash，分支 design-tweaks）执行 notes/R196-me-surface-default.md。

只改：house-app.html 的 .me 与 .me__nav 两条 background。
禁改：tokens.css 任何键值；.stage 底色；.list--boxed 的边框与底色；.memory 段任何声明。
禁：自绘、写裸 hex、!important；commit / push / 建子 agent / 操控用户 Chrome 或 Safari；截图只后台 headless。

改完按 §4 五条断言自测，逐条报数字。
```

## 1. 一句话

Me 页把「浮起面」当成了页面底，导致它和页内容器同色（ΔL\* = 0），既不合 `design-spec` 的 L3 映射，也让 Memory 页与 Me 页的容器边界看起来是两套做法。把页底改回 `surface-default` 即可，`sticky` 顶栏跟随。

## 2. 事实（实测，2026-12-21）

**规范原文**（`design-system/spec/design-spec.md:140`）：
> L3 常用映射：tab bar / card → `surface-overlay`；**页面底 → `surface-default`**；凹槽 → `surface-sunken`；主操作与焦点 → `action-primary`；错误 → `feedback-danger`；状态栏 → `chrome-status`。

**现状对照**

| 层 | Memory 页 | Me 页 | 判定 |
| --- | --- | --- | --- |
| 页面底 | `.memory` → `surface-default` | `.me` → `surface-overlay` | Me 违反 L3 映射 |
| sticky 顶栏 | `.memory__nav` → `surface-default`（跟随页底） | `.me__nav` → `surface-overlay`（跟随页底） | 两页各自跟随，逻辑一致 |
| 容器 | 卡片 `surface-overlay` | `.list--boxed` → `surface-overlay` | 一致 |
| 容器 vs 页底 | **ΔL\* 2.27**（昼）／**4.71**（夜） | **0.00 / 0.00** | Me 容器没有面差 |

**实测色值**：昼 `surface-default #F9F8FB` L\*97.73 / `surface-overlay #FFFFFF` L\*100.00；夜 `#181222` L\*6.71 / `#211B30` L\*11.42。

**连带影响（非本单修，仅记录）**：`.list--boxed` 的注释写着「页底已有 ΔL\* 2.13 面差，所以外轮廓从 `line-3` 降到 `line-1`」——该前提在 Me 页当前是 0，边框独自承担全部分界；本单改完前提即成立，边框无需再动。

## 3. 施工

```css
/* house-app.html:310 */
.me{
  position:absolute;inset:var(--size-status) 0 0;z-index:3;display:flex;flex-direction:column;
  padding:0 var(--space-page) calc(var(--size-tab) + var(--size-home-area));
  background:var(--color-surface-default);     /* R196：页面底走 default；容器 overlay 才有面差 */
  overflow-y:auto;overscroll-behavior:contain;
  scrollbar-width:none;-ms-overflow-style:none;
}

/* house-app.html:318 */
.me__nav{...;background:var(--color-surface-default)}   /* R196：sticky 跟随页底，避免露出浮起色带 */
```

两行都是把 `--color-surface-overlay` 换成 `--color-surface-default`，别的不动。

## 4. 断言（逐条报数字）

1. `.me` 与 `.memory` 的 computed `background-color` **完全相等**（昼、夜各测一次）。
2. `.me` 与 `.me__nav` 的 computed `background-color` **完全相等**（sticky 不露色带）。
3. `.me .list--boxed` 与 `.me` 的亮度差 **昼 ≥ 2.0、夜 ≥ 4.0**（ΔL\*，按 CIE L\* 算；当前 0.00）。
4. 昼 / 夜各一张 Me 页截图：容器有可见面差、无中途断层、无滚动残影。
5. `node tools/preflight.mjs` **11/11 PASS**；`check-single-source` 仍 **5 open**（house 0）。

## 5. 不做清单

- 不动 `.stage` 的 `surface-overlay`：那会让「屏幕底 = 页面底」，但要同时评估 Home 房间画布、tweaks 与所有页，属另一批次（缺口已记 §2 连带段）。
- 不动 `.memory` 段任何声明（它是对的，别拿它去对齐 Me）。
- 不动 `.list--boxed` 的 `background` 与 `border-color`：改底后面差恢复，`line-1` 正好回到 R179 的成立前提。
- 不新增 token、不改 `surface-default` / `surface-overlay` 的值（这两个键正被并行线调整）。
- 不给 `.stat`（无底色，贴页底）补底：它本来就不带壳。

## 6. 回执

```text
R196 回执 · <日期>
改动：house-app.html:310 .me → surface-default；:318 .me__nav → surface-default
断言1：me=<rgb…> memory=<rgb…> → <相等/不等>（昼）
断言2：me__nav=<rgb…> → <与 me 相等/不等>（昼）
断言3：ΔL* 昼=<x.xx>（≥2.0）夜=<x.xx>（≥4.0）
断言4：截图 <路径>；视觉 <ok/问题>
断言5：preflight <11/11>；source <5 open>
未决：
```
