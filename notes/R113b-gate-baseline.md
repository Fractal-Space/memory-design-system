# R113b · 施工单：门禁基线复位（只修工具，不动设计）

> 编号：R113b ｜ 状态：**已落码** ｜ 日期：2026-12-20 ｜ 分支：`design-tweaks`

> 编号唯一化：**R113b**（原始编号 R113 同日有 2 份；同组：R113a-dm-sans.md）。索引见 `notes/INDEX.md`。

> 状态：**待执行。** 本单不改任何 token 值、不改组件样式、不改画面。
> 日期：2026-12-20 · 分支 `design-tweaks` · 目标：把「假 error」和「真崩溃」清掉，让后面 R111/R112 的改动有可信基线。

## 0.0 复制即用 prompt

```text
在 /Users/d502/Desktop/apg/roomful（macOS，Bash，分支 design-tweaks）执行 notes/R113-gate-baseline.md。

只碰：tools/、tweaks.html 的 1 行、storybook-ui.html 的色板标签。
禁碰：design-system/tokens.css、components.css、house-app.html 的任何样式与值、DESIGN-*.md、design-system/spec/*。

每步跑完贴输出；不 commit、不 push、不建子 agent（COLLAB §0.2）。
```

## 0. 当前基线（实测）

| 门禁 | 结果 |
| --- | --- |
| `check-contrast` | **0 / 0（26 键）** |
| `check-house` | **0 / 0** |
| `check-ui` | **18 error** |
| `check-conformance` | **4 error** |
| `check-fonts` | **1 error** |
| `check-doc` | S6 报错（色板标签渲染为空） |
| `preflight` | **5 项 FAIL**，其中 `base` 是脚本崩溃 |

来源指纹：`tokens.css@5884f6e9` · `components.css@61e552b8` · `house-app.html@9cd7d1d0`。

## 1. 四件事是「工具没跟上」，不是页面错

| # | 现象 | 真相 |
| --- | --- | --- |
| 1 | `preflight` 的 `base` 步 `Node.js v22.23.2` 崩溃 | `tools/check.mjs:27` 读根 `tokens.css`，该文件已迁到 `design-system/`；整个脚本是 v1 口径（画幅 130×90、`archive/v1/storybook.html`、`notes` 只许 `house.md`/`storybook.md`） |
| 2 | `check-conformance` 说 `--font-label / -body / -numeric` 字族越界 | `tools/check-conformance.mjs:10` 白名单还是 v1 的 `font-display/font-text/font-mono/font-system`；v2 六角色在 `tokens.css:404–406` 早已定义 |
| 3 | `UI-25` primitive 应有 49 实测 50 | R105 新增 `--color-neutral-450`（昼禁用字），合法 |
| 4 | `UI-10` 语义色应有 25 实测 31 | Der 键随 R105/R109 增长，常量没动 |

## 2. 两件是真缺陷

| # | 现象 | 位置 |
| --- | --- | --- |
| 5 | `tweaks.html` 硬编码 `font-size:10px` | `tweaks.html:35` `.tweaks-rail__flag` |
| 6 | 色板标签渲染为空串，应为 `knNmWrSsAaCcMgBbPpYq` | `check-doc.mjs:267–269` 判据正确，错在 `storybook-ui.html` 的色板块不再输出字母 |

## 3. 步骤

### P1 · base 步退役（不删文件）

1. `tools/preflight.mjs:15` 删掉 `['base', 'check.mjs']` 行。
2. `tools/check.mjs` → `git mv tools/check.mjs archive/v1/tools/check.mjs`，并在文件头补一行：`/* v1 遗留检查器，2026-12-20 由 R113 退役；口径见 design-system/spec/。 */`
3. 在 preflight 末尾加自检：若某步既无 PASS 也无 FAIL 文字，直接 `FAIL 无输出`，避免"崩了还显示成一条空行"。

验收：`preflight` 只出 6 行，且不再出现 `Node.js v22.23.2`。

### P2 · 字族白名单对齐 v2

`tools/check-conformance.mjs:10`：

```js
const FONTS = [
  'var(--font-display)', 'var(--font-mono)', 'var(--font-body)',
  'var(--font-label)', 'var(--font-numeric)',
];
```

- 仍然**禁** `var(--font-pixel)`（它是别名，§7 不许外壳正文消费）。
- 重跑：`house-app.html` / `index.html` / `storybook-ui.html` 三条字族越界应消失，只剩 `tweaks.html` 的硬编码字号。

### P3 · UI 常量同步

| 位置 | 现值 | 改为 |
| --- | --- | --- |
| `check-ui.mjs:191` | `prim !== 49` | `!== 50` |
| `check-ui.mjs:279` | `r.ramps !== 49` | `!== 50` |
| `check-ui.mjs:63` | `uniq.size !== 25` | `!== 31` |
| `check-ui.mjs:47` | 断言文案含 `49 primitives. 21 roles.` | 先跑脚本数出真实两个数，再**同时**改判据与 `storybook-ui.html` 的统计行 |

**只改常量，不动结构类规则**：UI-04（章节编号）、UI-05（3 Chapters）、UI-09（3 章）、UI-11（大小写规则）、UI-14（像素字）、UI-15（旧 icons.js）、UI-17（mono >14px）、UI-20（DM Sans）、UI-23（标题进词典）——这些是真待办，属 P2 文档与页面改造，本单不许顺手改。

验收：`check-ui` 从 **18 → ≤16**（清掉 UI-25、UI-10 两类）。

### P4 · 硬编码字号

`tweaks.html:35`：`font-size:10px` → `font-size:var(--type-micro)`。

- 尺寸会 10 → 12，`tweaks-rail__flag` 是右侧预设列表的绿标，须出前后对比图确认不挤、不换行。
- 若确实挤：不许改回 px，先报缺口（§3「没有对应 token 时先停下」），提 `--type-micro-xs` 提案。

### P5 · 字体检查对齐 D12

1. `--font-pixel` 允许为空（现在它 = `var(--font-mono)`），跳过"像素 CJK 档"断言。
2. 必载字体收敛为 **Doto + DM Mono** 两个；Fusion Pixel / Silkscreen 若仍留 `@font-face` 但无人消费，在回执里列出，**不擅自删**（可能要留给画面层）。
3. 「已加载字体: 无」这条检测本身失效（永远取不到值），修成能真实解析，或明确降级为 NOTE。

验收：`check-fonts` 1 → 0 error（或 0 error + 1 明确 NOTE）。

### P6 · 色板标签补回

在 `storybook-ui.html` 色板块找到 `knNmWrSsAaCcMgBbPpYq` 这 20 个字母的渲染点：现在输出空串。补回后：

- `check-doc` 的 S6 标签比对通过；
- 20 格标签必须两两不同（`k` 与 `K`、`n` 与 `N` 不能同形），字体仍用非像素字。

验收：`node tools/check-doc.mjs` 不再报 S6 标签项（S5 的 `--cut-*` 判据属 P2，本单不动）。

## 4. 目标态

| 门禁 | 现在 | 做完 |
| --- | --- | --- |
| contrast | 0/0 | 0/0 |
| house | 0/0 | 0/0 |
| conformance | 4 error | **0 error** |
| fonts | 1 error | **0 error** |
| ui | 18 error | **≤16**（假 error 清零） |
| preflight | 5 FAIL | **≤2 FAIL**（doc 剩 S5/S6 结构项） |

## 5. 证据

- 六条门禁输出原文贴回执。
- `preflight` 六行表截图。
- `preview/p2/r113-tweaks-flag-before.png` / `-after.png`（10px → 12px 对比）。

## 6. 不做

- 不改任何 token 值、不改组件样式、不改页面布局。
- 不改 `README.md` / `DESIGN-*.md` / `design-system/spec/*`（P2 文档轮）。
- 不推代码、不合并 git。

## 7. 待决

| # | 问题 | 默认 |
| --- | --- | --- |
| OPEN-20 | `check-fonts` 是否彻底退役（它要读运行时已加载字体，静态跑不到） | 先修，修不动就降 NOTE |
| OPEN-21 | UI-05 的「21 roles」真实值 | 脚本数出来再定，不猜 |
| OPEN-22 | UI-23 五个标题进翻译词典 | **已消账**：`Mode / Accent / Foundations / Colors / Components` + `Chapters` 死词条已从 `messages.js` 剔除，标题保持英文不译（2026-12-20） |
| OPEN-23 | `notes/` 里两份 R110 撞号 | 本单不处理；建议并入 R112 时统一改名 |
