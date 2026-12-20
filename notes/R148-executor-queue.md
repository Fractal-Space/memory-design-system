# R148 · 执行者派单队列（现在就能派）

- 提出：2026-12-21 · 「执行者释放了，接下来优先改哪几个」
- 结论：**只派 3 个，按序执行，每步停一次报数字**。其余单不派（理由见 §3）

---

## 1 · 派单顺序

| 序 | 单号 | 内容 | 预估 | 依赖 | 需要授权 |
| --- | --- | --- | --- | --- | --- |
| 1 | **R147** | IA 重整：顶栏 8 簇→4（通知卡移出、Export/icon 收进 `⋯`、删 `MH desi…`）、目录 4 层→2 层（去章层、组收起、条目 ≤6）、顶栏内嵌边框 6→0 | 1 天 | 无 | 不需要（只碰 `storybook-ui.html`） |
| 2 | **R146 N3 + N4** | 卡内文案 8 段→3 段（中文折 `<details>`）+ 12px 退回标注 + components 21 卡拆 4 组（≤6） | 0.9 天 | R147 完成（目录结构变了再拆组，免得改两遍） | 不需要 |
| 3 | **R146 N7（原 N1）** | 右栏默认收起，主栏 700→≥1,100；顺带删 R139 的 6 条逐卡 override | 0.3 天 | R147 完成（顶栏/目录腾出的宽度要一起看） | 不需要 |

**做完这 3 个就停，回来验收。** 不要连做 N5/N6 与批 2。

---

## 2 · 粘贴给执行者的 prompt

```text
你是这个仓库的执行者。现在按顺序做 3 个工单，每做完一个停下来报数字，等我确认再进下一个。

仓库 /Users/d502/Desktop/apg/roomful，分支 design-tweaks。macOS + Bash（无 timeout，sed -i 需空参数）。完全访问，不要请求权限。
同一工作树有并行线在改，开工前 git status --short + 现场 Read，别信旧行号。
只允许改 storybook-ui.html（增删 i18n 词条时可动 i18n/messages.js，key 只用字母数字下划线）。
禁止改：house-app.html、tweaks.html、design-system/tokens.css、design-system/components.css、任何 DESIGN*.md / spec / COLLAB.md。

【第 1 步 · R147，先读 notes/R147-ia-nav-restructure.md】
T1 顶栏去内容：把顶栏里的通知卡（"House 简约 UI · 待评审" + "打开工作台 →"）整体移出顶栏，放到文档页脚提示位；删品牌后的 "MH desi…" 副行；Export 与那个无名 icon 按钮从顶栏移除。
T2 顶栏加设置菜单：右侧一个 "⋯" 按钮，用已有 .menu 组件，三项：主题（day/night）、语言（EN/中）、Export。菜单内不画线、不加分组标题。
T3 目录去章层：生成器只输出「组 → 条目」两级（去掉 Foundations/Components 那层，它们已经是顶栏 tab）；组头改回 <details><summary> 折叠，只默认展开当前组；组名用 data-toc-label 短名；条目常显 ≤6。
T4 清嵌套线：顶栏内边框归 0（用留白分区）。
验收：顶栏可交互节点 ≤8、语义簇 4、顶栏内边框 0、深度 ≤4；目录层级 2、.worktoc__group-head 计数 0、条目常显 ≤6；.worktoc__item 仍可键盘 Tab 且锚点能跳；preflight 9/9。给出 1440 与 390 前后对照截图 + 上面每个数字的实测值。

【第 2 步 · R146 N3 + N4，先读 notes/R146-urgent-site-pass.md 的 N3/N4】
N3：每卡文案压到三行 —— ① meta（role · token · 尺寸，沿用 .meta-label 不折）② EN 一句话 ≤90 字符（Use/Copy/Exit/Never 合并，Never 统一 "Do not: …" 且最多一条）③ 中文进 <details class="say-zh"><summary>中文</summary>…</details>；正文 .say-text/.lead/表格单元/<p> 统一 14px、行高 1.55；12px 只留 .meta-label/.card-layer/.spec-caption/代码 token。不改 --type-* token 定义。不碰 .preview / demo 容器 DOM。
N4：components 一节按「输入 / 容器 / 反馈 / 导航」加 4 个 chapter-subhead，每组 ≤6 卡。
验收：.say + .lead ≤80、12px 占比 ≤35%、docH ≤11,500、任一 chapter-subhead 下 ≤6 卡、preflight 9/9。报数字 + 截图。

【第 3 步 · R146 N7，右栏】
.workpreview 默认收起（display:none），点卡头 Preview 或按 E 滑出 424；关闭回满宽。顺带删 notes/R139-preview-unification.md B 段里的 6 条逐卡 override（.workpreview .type-row + .palette-*）。不给右栏补面补线。
验收：默认态 main ≥1,100；开合各一次滚动位置不跳；override 6 → 0；preflight 9/9。

每步收工：node tools/changelog.mjs "<一句话>"，并在 daily/2026-12-21.md 追加一节，写明本批属策略 A（站级）。
风格红线：无影无渐变无模糊、色只用 token、不加 spinner/百分比、不扩大范围；工单与现场冲突就停下说明，不要猜。
```

---

## 3 · 现在**不派**的单（及原因）

| 单 | 状态 | 原因 |
| --- | --- | --- |
| R144 批 1 | 被取代 | 任务已被 R147 + R146 吸收，单独派会重复改同一块 |
| R141 冷启动 | 等方向 | 现形态（三像素点）已定稿，重做需先定 A/B/C |
| R142 | 部分并入 | M1/M2/M4 → R146；M3/M5/M6 明说"先不扣" |
| R134 批 2 | 等授权 | 要改 `house-app.html`，必须 Designer 一句"可以改 house-app" |
| R135 / R136 | 批 3 | 零视觉差 / 功能型，不占观感批 |
| R138 / R129 / 老 OPEN | 批 3 | 追溯与历史项，随批顺带 |

## 4 · 停点检查（执行者回来时你要看的三件事）

1. 顶栏内边框是否真为 **0**、可交互节点 **≤8**。
2. 目录是否只剩 **2 层**、条目常显 **≤6**、点组头能开合。
3. `docH` 是否 ≤ **11,500**、主栏是否 ≥ **1,100**。
