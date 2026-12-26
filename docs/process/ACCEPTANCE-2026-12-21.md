# 工单验收盘点 · 2026-12-21（凌晨）

> 验收口径：本轮由 PM 线独立复核，状态以**现场源码 / 无头 DOM / 门禁**为准，不照抄索引。测量时刻：2026-12-21 02:30 前后，分支 `design-tweaks`。
> 分类：✅ 已落码且本轮复核通过 ｜ 🟡 已落码但有偏差 / 未完全达标 ｜ ⛔ 仍待执行 / 待拍板 / 待放行 ｜ ℹ️ 规范或证据单（无实现代码）。

## 0. 基线门禁（本轮实测）

| 检查 | 结果 |
| --- | --- |
| `preflight.mjs` | **9/9 PASS**（conformance / ui / contrast / doc / house / fonts / radius / source / elevation） |
| `check-dom-balance.mjs` | 标签栈配平 **0** 处（index / storybook / house-app / tweaks） |
| `check-single-source.mjs` | **8 open / 17 note**（open 不阻断，按 §7 批次收口；均为 demo / 页面态） |
| 无头 `?lang=zh` 控制台 | **0** onerror / TypeError（仅一条 Canvas2D 性能 INFO） |
| App 在用家族抽样 | btn / list / pillbar / menu / sheet / toggle / stat / field / meter / hint / badge 均在 `house-app.html` 命中，与 `DESIGN-RULES.md §0` 清单一致 |

## 1. ✅ 已落码，本轮复核通过

| 编号 | 主题 | 本轮实测证据 |
| --- | --- | --- |
| R147 | IA 重整：顶栏去内容 + 目录两级 | 顶栏顶层可交互 **5** 个（brand / 2 章节 / ⋯设置 / Open room）；menu 三行收起；`.worktoc__group-head` **0**；目录 4 层 → 2 层；无通知卡 / Export 按钮 / 帮助图标留在顶栏 |
| R152 P0 | i18n 抛错 + 中英双轨收口 | `say-zh` 类 **0**；无头加载无 `I18N.lookup is not a function`；i18n 同名遮蔽已按根因修（数据表改名 `I18N_TABLE`，API 挂 `window.I18N`） |
| R154 | 序号徽标走 `.badge--solid`，删 `.tier-pill` | `.tier-pill` 命中 **0** |
| R161 | 关着的抽屉离屏可聚焦 | `#worktoc` / `#workpreview` 均有 `visibility:hidden` 门，滑出 `is-open` 才 `visibility:visible`（源码 1211/1215/1242/1246） |
| R153 | 圆角 token 收口 | 未定义 `--radius-4` 残留；既有圆角落在 2/6/8/10/12/14/16/20/pill 档内（以门禁 radius 0 error 为准） |
| R149 | hero 物品对位（R146 N6） | 与 `object-position` 底对齐一致；门禁 PASS |
| R133 | Tab 去下划线 + 六态对齐按钮 | hover `text-decoration:none` 在位；components.css 无遗留 nav/tab 下划线规则；门禁 PASS（六态材质细节建议补 1440/390 对照截图） |
| R134 P0 | 四处已确认违规（对话框线影 / 工具条紫边 / 空点染紫 / 抽屉上沿线） | 门禁 9/9、UI-28 E5 断言未增加；P0 四处视觉复核以工单回执为准 |
| R145 | 策略变更：站级大效果优先 > 在用组件优先 | 主轴已写入 `DESIGN-RULES.md §0`；属规范定稿，无在途代码 |

## 2. 🟡 已落码，但有偏差 / 未完全达标（需跟进）

| 编号 | 偏差 | 现状实测 / 记录 | 下一步 |
| --- | --- | --- | --- |
| R146 N3/N4/N7 | 密度与宽度未达工单目标 | 工单自记 docH **12,489**（目标 ≤11,500 未达成）；`main` 1,148；12px 占比 32.9%（≤35% 内）；21 卡拆 4 组 6-6-3-6 | 高度差 ~1,021px 三选一：限 demo 高度 / 撤未上线卡 / 改验收线，待拍板 |
| R159 | 右栏常驻第三列宽 | ≥1360 实测三栏 **200 / 720 / 400**；工单目标 **424**，差 24px；CSS only、JS 未碰 | 400 vs 424 待拍板 |
| R139 | Preview 统一协议 | A 段协议归一已落；B 段（每卡恰 1 源、6 条 override 删净、`.pv--*` 仅 3 种、右栏 424 边界）部分待续；`.preview-source--fill` 仍在 hint/alert/notice 条件加类 | 按 §4 表逐条探针复算计数后收口 |
| R152 余留 | 第二批 `--zh` 孪生 | `stat-zh` 源码 **7** 处仍在（第二批配对元素尚未迁 `data-i18n`，CSS 双轨未拆） | 随 i18n 迁移工单拆除 |
| R134 六项待决 | toggle hover/按下、field 单框复核等 | 索引记「P0 已落，六项待决」；其中 `.menu--sheet` 在 house-app DOM 实测 0，阻塞浮层组 | Designer 定稿后补落 |
| R137 | 导航与目录可用性 | 导航 / 目录结论已被 **R147** 取代；本单不再独立施工 | 关闭并在索引注明被 R147 取代 |

## 3. ⛔ 仍待执行 / 待拍板 / 待放行（确认未落码）

| 编号 | 状态 | 复核要点 |
| --- | --- | --- |
| R135 | 待执行 | 非颜色 token 语义层未开工：`space-*` / `size-*` 仍以裸数值档为主，`radius-*` 部分有语义键；A 段补键、B 段收口消费方均未动 |
| R136 | 待执行 | 顶栏 `.nav-version` 仍是静态 `v1.0` 标签，**无** Current / Legacy 切换控件，无 `archive/legacy-site/` 返回条 |
| R138 | 待 Designer 定稿 | R133 越权追溯单，OPEN-1…3 建议全保留，未拍板 |
| R141 | 待选方向 | 冷启动页重做：A 像素房间 / B 纯排版 / C 线框窗未定；旧 `.boot--site` 仍在站级冷启动 |
| R142 | 待选（部分被 R146 吸收） | 7 条清理方法未整体选；M1 文案 / M2 12px / M4 拆组已由 R146 N3/N4 吸收，M3 字距 / M5 圆角 / M6 inset 环 / M7 右栏待续 |
| R143 | 待放行 | 全站盘账与三批排期；结论数字沿用，未转施工单 |
| R144 | 待放行 | 批 1 施工单：有执行记录，两件卡住（T4 与已拍板 / DOM 现实冲突；B6 两份都留 vs T4 收敛一份冲突），按红线停下未猜 |
| R150 | 待施工（工具层） | `preflight` 仍 **9 项**，未接入 `sync-storybook-entry --check`；index 与 storybook 分叉尚无门禁拦截 |
| R157 | 待拍板 | 大效果优化建议 M1–M6（换场 / 卡三档 / 色面轮转 / 16 档 / 单线 / 目录预览进度），只出单未动实现 |
| R158 | 待拍板 | 主栏宽失守：A 限宽居中 / B 常驻三栏 / C 断点分层，三选一未定；与 R159 互为因果 |
| R151 | 证据单 | 废话审计结论已拆进 R146 N3/N4 / R147，不单独立项 |
| R148 | 已就绪（队列） | 执行者派单顺序：R147 → R146 N3/N4 → N7；批 2 需授权 |

## 4. 本轮未复算项（需浏览器探针 / 截图）

下列指标依赖 `getComputedStyle` / `getBoundingClientRect` / 逐像素比对，本轮无头 dump-dom 取不到，沿用工单回执值，下次探针复核：

- R146：docH、`main` 宽、12px 占比、单组高度、章节卡数
- R139：`.pv-src` 总数、每卡 `.pv` 数、`.pv--*` 取值种类、右栏边界 `1px`、整帧 Δ
- R133 / R134：六态材质、线影颜色的视觉对照（1440 与 390 各一）
- R155：右栏 Preview 量级（parent / flex / 宽 / sticky / opacity 五项 computed）

## 5. 建议收口顺序（按 R145 主轴）

1. **先解站级宽度 / 密度**：R158（A/B/C 拍板）→ R159（400 vs 424）→ R146 高度差三选一。
2. **再补在用组件**：R134 六项待决（浮层组阻塞项）→ R152 余留 `stat-zh` 孪生迁移。
3. **工具层与规范**：R150 sync 门禁接入；R137 索引关闭；R135 非颜色语义层排批 3。
4. **待拍板后再动**：R141 方向、R142 余留方法、R157 大效果建议。
