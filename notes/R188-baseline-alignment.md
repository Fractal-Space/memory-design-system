# R188 · 开工前对齐与缺口工单（只记不改）

> 按团队开工约定：通读 `docs/playbook/` 三份 → 确认基线 → 对照审计 → 冲突只记工单，不直接改码。
> 基线：`preflight` **11/11 PASS，0 error**（`index.html ← storybook-ui.html@b38e9def`，`components.css@2c66cbb3`，`tokens.css@c1b94bc2`）。

## 1. 对齐结论：本轮（R179 / R184 / R184b）落在哪条规则上

| 本轮改动 | 对应 playbook 条款 | 判定 |
| --- | --- | --- |
| 页底改 `#F9F8FB` 面差、卡删影、Tab 轨/凹槽走 `sunken` 混色 | `design-language` §3.2 通道优先级（A 底色分层为主、B 影为辅） | ✓ 合规，且是把实现拉回规范 |
| `.card` 去影、`.card:hover` 用 1px 内环 | §3.4 同一处只留一个信号 | ✓ 合规 |
| R184 撤组间缝 / 章节线 / `.rule` 降 30% | §3.2「C 线只做分隔」+ §3.3 四问判定（同属一组走留白） | ✓ 合规 |
| `line-3` 从「标准框」改判状态色 | §4「品牌色只承担两个角色」+「线是独立预算，指示条是品牌色唯一的线用法」 | ✓ 合规，反向补齐 |
| L1 bar 用 `--line-accent` 画 2px 指示条 | 同上：品牌色唯一的线用法 | ✓ 合规 |
| 色阶只给最亮 2 档描内环（`:nth-child(-n+2)`） | §4 auto layout「结构推导优先」+ §3.4 单信号 | ✓ 合规 |
| 抬起用 `translate` 不借影 | §5.3 边界信号只保留一种 | ✓ 合规 |

## 2. 三张缺口工单（不直接改码，等排期）

> 号段说明：本单原拟 R185，现场核号发现 R185（页面层合规收口）与 R186（Playbook 冲突登记）已被占用，改挂 **R188**。
> 与既有单的关系：G-2（预览栏 CSS `content` 硬写英文）属 R185「页面层合规收口」的同类问题，可并入其批次；G-3（规范即断言缺失）与 R186 C3（门禁清单 9 vs 11）同源，建议同批处理。

### G-R188-1 · 裸尺寸：bar 变体漏引 `--row-comfortable`

- **位置**：`design-system/components.css` `.pillbar[data-variant="bar"]{height:44px}` 与 `.pillbar[data-variant="bar"] .pillbar__scroll{height:44px}`
- **冲突条款**：`design-system-standards` §2.2 / §5「尺寸只引 token」；红线「裸 px」
- **事实**：`tokens.css:106` 已有 `--row-comfortable: var(--size-row)` = **44**，与本次取值同值，属「已有 token 未引」
- **落点**：两处 `44px` → `var(--row-comfortable)`；影响面 = bar 高度跟随行密度语义键，日后调行密度自动同步
- **风险**：低（同值替换，零视觉差）

### G-R188-2 · 文案：预览栏维度标签硬写在 CSS `content`

- **位置**：`storybook-ui.html` `#workpreview-switch::before{content:"Indicator"}`、`#workpreview-subswitch::before{content:"Content"}`
- **冲突条款**：`design-system-standards` §6「可见文案有唯一收录处，页面不另写一份译文」；红线「页面硬写第二份译文」
- **事实**：仓内文案唯一来源是 `i18n/messages.js`；CSS `content` 里的英文既不入表、也不可被替换、切中文时不会跟随（`storybook-ui.html:1037` 写明中文走 `i18n/messages.js` 替换）
- **落点**：两个标签改为真实节点（`<span class="panel__row-label" data-i18n="...">`）+ `messages.js` 两条词条；或退回「不放标签」而用别的层级手段
- **风险**：中（改 DOM 结构，牵动预览栏行内的 JS 注入顺序）

### G-R188-3 · 规范即断言：§2.1d 的机检口径没有实现

- **位置**：`design-system/spec/material-spec.md` §2.1d 末段写了两条口径——
  ① 90% 系列色值出现在 `border-*` 判 error；② 同屏 `inset` 环 > 20 判 warn
- **冲突条款**：`engineering-architecture` §3.4「规范即断言」+ §5 缺口表「规范与门禁脱钩」；`design-system-standards` §11「规范变更必须同批改门禁断言」
- **事实**：`tools/check-ui.mjs` 里没有对应断言，当前 11 项门禁都不拦这两类
- **落点**：`check-ui.mjs` 新增 UI-29（line-3 越界用于 border）与 UI-30（同屏 inset 环计数）；两条都是纯静态扫描，不依赖运行时
- **风险**：低，但**未落之前 §2.1d 属于「纸面规范」**，下一个人按旧习惯写 90% 缝不会被拦

### 注记 G-R188-4 · 新增 `--shadow-float` 未走提案

`R179 段二` 新增 `--shadow-float`（昼夜各一档）。按 `design-system-standards` §2.3「新增 token 先走提案评审」。本次由用户在对话中直接拍板「影按尺寸分档」，视为授权，但**提案记录缺失**，补一条到后台 backlog 即可，不改值。

## 3. 现场提示：共享文件正在多线混改

`git status` 显示 `tweaks.html`（+29/−13）、`pill-tab.js`、`design-spec.md`、`docs/playbook/design-language.md` 等 20+ 文件均为未提交修改。
按 `design-system-standards` §11「共享文件单写者」：本轮对 `components.css` / `storybook-ui.html` 只做增量 replace，无整文件覆盖；后续同类改动继续保持增量 diff。

## 4. 本轮状态

- 方向：不改，三份 playbook 与已锁定口径一致
- 码：三张工单**未落**，等排期
- 门禁：11/11 PASS
