# R177 · 房号底栏回归 data-tone="secondary" · 工单

> 状态：**已落码** ｜ 日期：2026-12-21 ｜ 分支：`design-tweaks`
> 影响文件：`design-system/components.css`（删 1 条、改 1 条）；`design-system/tokens.css`（仅注释）｜ 是否改码：**是**（已落）
> 上游：R168b/c（Tab 滑块同源受光）· OPEN-12（`--color-action-secondary` 一键两用）
> 编号：已在 `notes/INDEX.md` 领号，下一个可用号顺延 **R178**

## 0. 复制即用 prompt

```text
【流转】本单已落码，仅存查阅与回退依据。

在 /Users/d502/Desktop/apg/roomful（macOS，Bash，分支 design-tweaks）复核 notes/R177-tabbar-secondary-tone.md。

只改：design-system/components.css 的 `.tabbar .pillbar[data-surface="chrome"]` 段
禁改：house-app.html / storybook-ui.html 的 DOM（tone 声明本来就在）；tokens.css 键值

不 commit、不 push、不建子 agent（COLLAB §0.2）；不操控用户浏览器；截图后台 headless（临时 profile，结束删除）。
```

## 1. 一句话

房号底栏在 DOM 上一直声明 `data-tone="secondary"`，但 chrome 表面那两条覆盖把它硬改成 `action-primary` + `text-on-action`，等于把语义盖掉：选中块与加号同色同权重，"我在哪"和"我要加什么"分不开。删掉覆盖、让 tone 规则生效即可，零新增 token。

## 2. 事实（实测）

| 位置 `file:line` / 选择器 | 现值（改前） | 依据 |
| --- | --- | --- |
| `house-app.html:930` | `data-tone="secondary"` `data-surface="chrome"` | DOM 语义本已正确 |
| `components.css:316` | `.pillbar__thumb{background:var(--sheen-face-action),var(--color-action-primary)}` | 覆盖 tone 结果 |
| `components.css:322` | 选中字 `color:var(--color-text-on-action)` | 覆盖 tone 结果 |
| `components.css:1354-1357` | `[data-tone="secondary"]` → `sheen-face` + `action-secondary`；字 `text-primary` | 被 316/322 压住，未生效 |
| 现值 · 昼 | thumb `#5036A9` / 字 `#FBF8EF` = 8.1:1；加号同 `#5036A9` | 两块同色 |
| 现值 · 夜 | thumb `#9B82FF` / 字 `#0E0B14` = 6.58:1；加号同 `#9B82FF` | 两块同色 |

只换一面会掉到不可读，这是不能"顺手改个色"的原因：

| 组合 | 昼 | 夜 |
| --- | --- | --- |
| `secondary` 面 + `text-on-action`（错配） | **1.94:1** ✗ | **2.29:1** ✗ |
| `secondary` 面 + `text-primary`（正解） | 8.35:1 ✓ | 7.24:1 ✓ |

## 3. 施工

### A · 删 chrome 段的 tone 覆盖（动观感，已落）

| # | 位置 | 现值 | 改为 | 依据 |
| --- | --- | --- | --- | --- |
| A1 | `components.css:316` | thumb 硬写 `sheen-face-action`+`action-primary` | 整行删除，面交给 `[data-tone]` | 一处语义只写一遍（SS 规范） |
| A2 | `components.css:322` | `{color:text-on-action;opacity:1}` | `{opacity:1}`，颜色交给 1357 | 同上 |
| A3 | `components.css:319` | 未选字 `chrome-text` + `opacity:.74` | 不动 | 壳层职责（玻璃轨）保留 |
| A4 | `tokens.css` 两段注释 | 写"thumb 仍是 action-primary" | 改为说明 tone 负责面与字 | 注释不得与代码相反 |

chrome 段从此只做两件"壳"的事：轨是玻璃、未选字降不透明。

## 4. 可测断言

1. 底栏 thumb 昼 = `#BCA8FF`、夜 = `#5036A9`；加号昼 = `#5036A9`、夜 = `#9B82FF`（两块不同色）
2. 选中字 昼 = `ink-800 #1D1926`、夜 = `sand-200 #F1EBDD`
3. 对比度 ≥ 8.35:1（昼）/ 7.24:1（夜）
4. `[data-tone="primary"]` 的 pill 行为不变（1351 段仍在）
5. `preflight` 11/11 PASS，`check-contrast` 仍为 26 键

## 5. 门禁目标值

`node tools/preflight.mjs` → 11/11 PASS；`check-ui` 语义色 ≤26 键（初版曾加 `chrome-thumb/ink` 两键触发 UI-10 超限，已回退为复用现有键）。

## 6. 不做

- 不新增 token（`chrome-thumb` / `chrome-thumb-ink` 方案已试并回退）
- 不给 thumb 加描边（小件不描边）
- 不改 `data-tone="primary"` 的任何行为
- 不动 `--sheen-face` / `--sheen-face-action` 的档位（R168c 已定：secondary 用弱一档）

## 7. 待决 OPEN

- **OPEN-12 可结**：`--color-action-secondary` 不需要拆键，底栏复用即正确；唯一代价是"secondary"同时承担按钮次级与 Tab 选中两种语义——判定为可接受（同一"退到 CTA 后面"的语义）。
- 待定：storybook 的 Tab 演示默认 `tone=primary`，是否把底栏那一组改成 `secondary` 以对齐产品实况。

## 8. 执行回执

| 日期 | 执行者 | 结果 |
| --- | --- | --- |
| 2026-12-21 | 助手 | A1–A4 落码。门禁 11/11 PASS（`check-contrast` 26 键、`check-ui` 0 error、`check-elevation` 0 error）。证据：`preview/p2/tabbar-secondary-day.png`、`preview/p2/tabbar-secondary-night.png`（4×，1440 宽窗口 → 380×816 贴图后裁底栏）。 |

截图注意：`--force-prefers-reduced-motion` 必须加 —— 否则 `pill-tab.js` 的 `is-ready` 过渡会让滑块停在中间宽度（实测截到 7px / 50px 宽的错误帧）。
