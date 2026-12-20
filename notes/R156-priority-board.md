# R156 · 全局工单优先级板（2026-12-21 实测版）

口径：INDEX 规则 7 —— 状态以实测为准。本表每一条都在 1440×900、`?boot=0` 下用 `getComputedStyle` / 计数 / `onerror` 复验过。
`preflight` 现状：**PASS 9/9**（`storybook-ui.html@035f870c` 之后又有并行改动，重跑请以最新回执为准）。

## 一、实测快照

| 指标 | 当前值 | 应有值 | 结论 |
| --- | --- | --- | --- |
| `window.onerror` | **0** | 0 | ✅ R152-a 已落码（`I18N.lookup` 已修） |
| `details.say-zh` | **0** | 0 | ✅ R152-b 已落码（32 个「中文」折叠已删） |
| `#workpreview` 父节点 / display / 宽 | **BODY / none / 0** | `div.shell.workbench` / flex / 424 | ❌ **R155 仍坏** |
| `main` 宽 | **700** | ≥1,100（右栏在时） | ⏸ 被 R155 挡住，先修 R155 再谈 N7 |
| `.tier-pill` / `.badge--solid` | **4 / 2** | 0 / 6 | ❌ R154 未做 |
| 目录条目 / 组 | 32 / 9 | 32 / 9 | ✅ 结构在（R147 T3 已落码） |
| 顶栏可交互节点 | **8** | 5（R147 记「10→5」） | ⚠️ 与 R147 的记账不符，需复核 |

## 二、优先级（按“坏了 → 丑了 → 未来再坏”）

### P0 · 功能缺失，今天必须修

| # | 单号 | 做什么 | 为什么是 P0 | 验收 |
| --- | --- | --- | --- | --- |
| 1 | **R155** | 删 `storybook-ui.html:2404-2405` 两行多余闭合；跑 `sync-storybook-entry.mjs` | 右栏整块 `display:none`，右侧 472px 空白，**所有 preview 不可达** | rail 父节点含 `workbench`、`display:flex`、宽 424；`main` 右边接面板 |

### P1 · 结构对但用不了

| # | 单号 | 做什么 | 依赖 |
| --- | --- | --- | --- |
| 2 | **R146 N7** | 右栏存在时的栏宽：主栏 700 → ≥1,100（右栏 424 收起为按需抽屉） | **必须先修 R155**，否则右栏不可见，改宽度没意义 |
| 3 | **R154** | 4 处 `span.tier-pill` → `span.badge.badge--solid`，删 `.tier-pill` 规则 | 无。现成件在 `components.css:1451/1459` |
| 4 | **R139 B 段** | preview 逐卡 override（6 条），每卡 1 源 | 修完 R155 才验得出对错 |

### P2 · 观感与可达性

| # | 项目 | 做什么 |
| --- | --- | --- |
| 5 | 768 右栏 | `.workpreview` 离屏仍 `visibility:visible` → 加 `inert`，Tab 不进去 |
| 6 | `.workpreview__close` | 裸 `<button>` → `.btn--icon.btn--sm`（32×32、radius-10） |
| 7 | 章节标题 | icon 与 `h2` 的 `gap` 12 → 16（Doto 左侧留白小） |
| 8 | 390 pillbar | 溢出视口无提示 → 渐隐遮罩；R147 T2 后复测项数 |
| 9 | 文案 | `.spec-caption` 38 条（`6 tag 20 ｜ 8 badge 24 ｜…`）收进折叠；页面级写作规则句可删 —— **待拍板** |

### 门禁 · 每条都对应一类已发生的事故

| # | 单号 | 拦什么 | 已发生的事故 |
| --- | --- | --- | --- |
| 10 | **R150** | 生成物落后于源即 FAIL（`sync --check`） | 我手改 `index.html` + 漏跑生成器，两文件分叉 |
| 11 | 新 | `check-doc` 补 DOM 闭合配平（报失配行号） | R155：删节点忘删闭合，无工具能拦 |
| 12 | 新 | `check-surface-radius` 要求零圆角小色块挂 `data-square` | `.tier-pill` 方形徽标、`--radius-4` 未定义致 0 |

## 三、已消账（不要重开）

R152-a（i18n 报错 0）、R152-b（32 折叠已删）、R147（顶栏 4 簇 + 目录两级）、R146 N3（12px 76%→32.9%）、R146 N4（21 卡拆 4 组）、R149（hero 对位）、R153（`--radius-4` 收口）、R141（冷启动三像素点）。

## 四、待 Designer 拍板

1. `.spec-caption` 38 条：收折叠 / 删？
2. R155 那两行：本线直接修，还是等执行者手头批次结束？
3. 顶栏可交互节点实测 8（R147 记 5）：是记账误差，还是 R147 T1 未完全落？需复核后再决定要不要追加一条。

## 五、建议派单顺序（一句话）

**R155 → R146 N7 → R154 → R139 B → P2 四项 → 门禁三条**。
R155 只有两行，却是唯一让页面“少一块”的问题，先修它，其它验证才有意义。

---

## 执行记录（2026-12-21 · 本线）

| # | 项 | 实测 |
| --- | --- | --- |
| 2 | R146 N7 | 先按 N7 落抽屉（main 1,148），再按 R159 收回到常驻三栏 **200/720/424**（见 R159 记录） |
| 3 | R154 | `span.tier-pill` **4 → 0**、`.badge--solid` **2 → 6**；badge **28×24 r8**；`.tier-pill` 规则删净 |
| 5 | 768 右栏 `inert` | 1440 `inert=false`（常驻可见）、768 `inert=true`；开关写在 `openPreview/closePreview/syncLayout` 三处 |
| 6 | 关闭键 | `btn btn--icon btn--sm btn--tertiary workpreview__close`，768 实测 **32×32、radius 10**；旧的自写尺寸/边/悬停面 5 行删除 |
| 7 | 标题 gap | `.chapter-subhead` gap **12 → 16**（`var(--space-16)`） |
| 8 | 390 pillbar | **未做**：`.pillbar` 无横向滚动，R161 记 390 下 5 个 `pillbar__item` 被裁；而「渐隐遮罩」= 渐变，撞风格红线「无渐变」，需换手法（裁切 + 1px 硬边提示 / 横向滚动条 / 让子项换行），待拍板 |
| 9 | `.spec-caption` 38 条 | 待拍板，未动 |
| 11 | DOM 闭合配平 | **已建** `tools/check-dom-balance.mjs`：四页 0 error；把 R155 那对多余 `</div></section>` 塞回去复测，报 **4 处**（`2428: </section> 与栈顶 <body> 不匹配` …）。**未并入 preflight**（会把 9 项变 10 项，动全站验收口径），待拍板 |
| 12 | `data-square` | 未做 |
