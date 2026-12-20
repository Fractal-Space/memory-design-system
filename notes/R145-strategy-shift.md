# R145 · 策略变更：站级大效果优先 + House App 在用组件优先

- 提出：2026-12-21 · 触发语：「Storybook 网站的大效果优先改；House App 里用到的组件优先改，这两个大策略落实一下」
- 性质：**策略单**，替代 `R143` §4 的排序；不改码、不改规范
- 判定口径（可测，不靠感觉）
  - **站级大效果**：影响整页观感的东西 —— 文档高/密度、目录与导航、预览区、入口与首屏、站点级动效。判定=改完 `docH` 或首屏可见元素数会变。
  - **House App 在用组件**：`design-system/components.css` 里的组件族，在 `house-app.html` 中出现次数 > 0。判定=`\b<族名>\b` 计数，实测见 §2。

---

## 1 · 两条策略（顺序即优先级）

**策略 A（P0）· Storybook 站级大效果优先**
> 每一批里，先做"整页一眼能看到"的：密度、目录、预览、入口、站点动效。组件级细节只在合同批里做。

**策略 B（P1）· 只改 House App 用到的组件**
> 组件排期按"是否被 house-app 消费"过滤。没被消费的组件（slider / notice / empty / selection / tabs / container…）一律降到 P2，不占批。

**推导结论**：批 1 只做站级；批 2 做 house-app 在用组件；批 3 才是 token 语义层 / 未用组件 / 版本切换 / 历史老单。

---

## 2 · 实测：谁在用（`house-app.html` 计数）

`components.css` 共 **112** 个组件族，house-app 里出现 **54** 个。核心 21 族：

| 族 | 次数 | 对应卡片 |
| --- | --- | --- |
| button / btn | 157 / 59 | Button |
| label | 96 | Label |
| tools | 26 | Toolrail |
| list | 12 | List |
| hint | 12 | Hint |
| stat | 9 | Stat |
| sheet | 5 | Sheet |
| alert-dialog | 4 | Alert dialog |
| toggle | 3 | Toggle |
| item-card | 3 | Item card |
| badge | 2 | Badge |
| menu | 1 | Menu |
| field / meter / tabbar / tab-add / pillbar / nav / island / rule / dot / status | 1–4 | Field / Meter / Tabbar / Tab / Nav |

**零消费（P2，不排期）**：`slider`、`notice`、`empty-state`、`selection`、`tabs`、`container`、`case`、`corner`、`icons`（作为组件卡）、`splash`（站点自己的，不在 house 里）。

> 注意：`splash` 计数 0 是**正确**的 —— 冷启动属于站点层（策略 A），不属 house 组件。

---

## 3 · 站级大效果清单（P0，按影响排序）

| # | 事项 | 现状 | 影响面 |
| --- | --- | --- | --- |
| S1 | R142 M1 卡内文案 8 段 → 3 段 | `.say+.lead` **171 行** | 文档高 −25~30% |
| S2 | R142 M2 12px 退回标注 | 12px 占 **55%** | 全页密度 |
| S3 | R144 T5 目录三级恢复收起 | 现常显 **31 条** | 左栏一目了然 |
| S4 | R142 M4 components 拆 4 组 ≤6 卡 | 单节 **21 卡 / 9,131px** | 中继、可扫 |
| S5 | R139 B 段 Preview 收口 | 空槽 **424px** + 16 种类名 | 右栏 |
| S6 | R142 M3+M5 字距 1 套 / 圆角 3 档 | 6 套 / 6 档 | 差分不出的噪音 |
| S7 | 冷启动（三像素点，已落码） | 已定稿 | 首秒 |
| S8 | R129 hero 对位 + 顶栏 1440/375 | 差 **112px** | 首屏 |

## 4 · 批 2 · House App 在用组件清单（P1）

只动上面 21 族；每族只做三件事：**六态齐（默认/hover/按下/焦点/禁用/选中）+ 材质二选一（线或影）+ token 只认语义键**。

优先顺序（按 house-app 曝光量）：
1. `button` / `btn`（157/59）
2. `label`（96）
3. `tools`（26）
4. `list`（12）+ `hint`（12）
5. `stat`（9）
6. `sheet`（5）+ `alert-dialog`（4）
7. `toggle` / `item-card` / `badge` / `menu`（1–3）
8. `field` / `meter` / `tabbar` / `tab-add` / `pillbar` / `nav`（1–4）

`R134` 六项待决里，属于这批的只有：对话框线影、工具条紫边、空点染紫、抽屉上沿线（**P0 已落**），剩 toggle hover/按下、field 单框复核。

## 5 · 边界与教训

- **house-app 改动必须 Designer 显式授权**（R133 越权直改的教训；R138 追溯单仍在）。批 2 开工前要一句"可以改 house-app"。
- 站级批只碰 `storybook-ui.html`（+`i18n/messages.js`），不碰 `tokens.css` / `components.css`。
- 未消费组件即使发现毛病也**先记不修**，进 P2 池。
- 不新增组件维度、不上第二套主题语言（承接 R143 §7）。

## 6 · 对既有单的影响

| 单 | 变化 |
| --- | --- |
| `R143` | §4 的 P0–P3 被本单替代；盘账结论（数字）仍有效 |
| `R144` | 收窄为「批 1 · 站级大效果」，T3/T6 标注为站级；不再含 house 组件 |
| `R142` | M1/M2/M4/M3/M5 全部归入策略 A；M6/M7 归 P2 |
| `R134` | 只保留在用族部分，进批 2；未用族项移出 |
| `R135` | 语义 token 层归批 3（零视觉差，不占观感批） |
| `R136` | 版本切换归批 3 |

## 7 · 验收（策略是否真落实）

1. 批 1 合并后：`docH ≤ 11,500`、目录首屏 3–6 条、每卡预览源 =1、12px ≤35%。
2. 批 2 的 diff 里，**不得出现**未消费族的类名改动（`git diff | grep -E '\.(slider|notice|empty-state|selection|tabs|container)\b'` 为空）。
3. 两份批单各自只碰自己那两行文件白名单。
4. 每批收工在日报写「本批属策略 A 还是 B」。
