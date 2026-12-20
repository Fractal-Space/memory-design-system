# COLLAB.md — roomful 协作协议

> 目的：共享文件只有一份真相，任何人改了什么、影响到哪、是否通过检查，都能在 `daily/` 里查到。避免再出现「看到红灯就以为改出 bug」。

## 0. 一条原则

**先播报，再动手；改完就跑门禁，跑完写回执。** 没有回执的改动视为未完成；没有播报的改动视为可疑改动。

## 0.1 浏览器硬约束（2026-11-29）

**任何线、任何 agent 都不允许操控用户的浏览器，包括 Chrome 和 Safari。** 不弹窗、不接管标签页、不点击、不登录、不注入脚本、不读页面状态，也不使用 browser-use / computer-use / AppleScript / 远程调试代操作。需要浏览器结果时，由用户手动提供；违反即停止，并在 `daily/` 写明。

## 0.2 单线执行（2026-11-29）

**本仓单线执行。任何线、任何 agent 都不得创建子 Agent / Organizer，也不得把任务拆成子任务派活；需要并行时，由用户开窗口，不得自行 fan-out。** 已派出的子 Agent 立即停止，并在 `daily/` 写明派出原因、停止时间和是否已有产出；子 Agent 的结论只能作为线索，必须回到本线复核后才能落文件。

## 1. 文件所有权

| 范围 | 文件 | 谁改 |
| --- | --- | --- |
| 规范（只读给执行线） | `DESIGN.md`、`DESIGN-UI.md`、`TYPE-RULES.md`、`COLLAB.md` | 规范所有者 |
| 唯一值来源 | `design-system/tokens.css`、`design-system/components.css` | 只允许一条线在同一时间改 |
| 交付页 | `storybook-ui.html` ← Storybook（Designer Storybook 派活）<br>`tweaks.html` ← Room html（Designer Room 派活） | 执行者只改自己那页；设计只派活，不直接改 |
| 图标 | `design-system/icons.js`（生成物）、`icons/pixelarticons/` | 只改源 SVG 后跑 `node tools/build-icons.mjs`，不手改生成物 |
| 检查 | `tools/check*.mjs`、`tools/preflight.mjs` | 只读检查；判据变更必须同一次改 `DESIGN.md` / `DESIGN-UI.md` |
| 播报 | `daily/YYYY-MM-DD.md` | 所有改动方都必须写；这是唯一播报口 |

## 2. 写前（3 分钟）

1. 跑 `node tools/status.mjs`：看门禁、指纹、当天最后两条播报。
2. 读 `DESIGN-UI.md §1–§5`、`TYPE-RULES.md`、本文件。
3. 看 `daily/` 当天最后 30 分钟：有没有人正在改同一文件。
4. 在 `daily/` 写一行「开工」：`我要改 <文件>` / `影响 <页面或 token>` / `预计 <时间>`。
5. 同一文件已有他人在改，等对方写「收工」或改不冲突的文件；不并发写同一文件。

## 3. 写中（越短越好）

- 一次只改一件事；共享 token 与页面不要混在同一个批次。
- 不新建第二套值：颜色/字号/图标/材质只引 `design-system/tokens.css`、`design-system/components.css` 与 `design-system/icons.js`。
- 临时文件一律放 `/tmp`，**根目录不留 `_s.html`、`tmp.html`、`test*.html`**：`check.mjs` 会把它们当交付页扫。
- 规范变更必须同批改文档与检查；否则下一个人按旧规范改，必然冲突。

## 4. 写后（必须做）

```bash
node tools/preflight.mjs          # 9 项，必须 PASS
node tools/changelog.mjs "一句话说明改了什么"
```

`changelog.mjs` 会把本次变动的文件、旧→新 hash、门禁结果写进当天 `daily/`，并更新 `.changelog.json` 快照。**不跑这一步，别人只看到文件变了、不知道是谁改的。**

## 5. 红绿灯语义（关键）

- 🔴 **in-flight**：文件正在被改，门禁红是过程态。播报里必须写「in-flight，预计 X 分钟收口」，不要对外说「坏了」。
- ✅ **PASS**：`preflight` 9/9 PASS + 指纹。只有这个状态可以交付。
- ❌ **broken**：PASS 之后又变红，且没有任何人声明在改。这时才按 bug 处理，先查 `daily/` 与 `.changelog.json` 的 diff。

看到红灯先查当天日报最后三条；没有播报的红灯才升级。

## 6. 交接模板（复制即用）

```
[收工] <时间>
改了什么：<文件>，<一句话>
影响：<页面/组件/token>
门禁：preflight 9/9 PASS，check-ui 0 error
指纹：design-system/tokens.css@xxxx  design-system/components.css@xxxx  design-system/icons.js@xxxx  storybook-ui.html@xxxx  tweaks.html@xxxx
未做/待决：<无 或 列表>
```

## 7. 冲突与回滚

- 两人撞同一文件：后到者先读对方最新内容，禁止整文件覆盖；只做增量 diff。
- 需要回退：日报写明「回退谁在几点改的哪一段」，用对方留下的旧内容或 `daily/` 记录恢复；本仓不是 git，**日报就是版本记录**。
- 色板/字号/图标任一项变更，必须同批跑 `check-contrast`、`check-ui`、`check-conformance`，并把数值写进日报。

## 8. 每日固定动作

- 开工：写「开工」一行。
- 收工：跑 `preflight` → 跑 `changelog.mjs` → 交接模板。
- 收工前自查四项：层级（标题/标签大小写）、padding、移动端 376、多语言（中英切换）。

## 9. 分支规范（2026-12-20）

### 9.1 分支层级

- **`main`**：验收基线，只放已通过的内容；任何人不直接在 `main` 上提交。
- **工作分支**：一条工作线一个短期分支，从最新 `main` 拉出；两人不共用同一分支。
- **跨迭代长期分支**（如 `design-tweaks`）：每次收口前先对齐 `main`，不长期脱离基线。

### 9.2 分支命名

格式：`<类型>/<作用域>-<工单号>-<短描述>`；全小写、连字符分隔，不用中文、空格或驼峰。

**必填（mandatory）**

| 字段 | 说明 |
| --- | --- |
| 类型 | `feature/` 新功能、新组件、新页面；`fix/` 修缺陷、修视觉还原、修裁切；`chore/` 杂项、配置、脚本、文档 |
| 作用域 | 见下表；取主要改动面，跨面改动按主责归类 |
| 短描述 | 2–4 个词，不带工单也能一眼看懂改什么 |

**选填（optional）**

| 字段 | 说明 |
| --- | --- |
| 工单号 `R###` | 有工单就带上，用于追溯工单与日报；**没有工单就省略该段，不硬编编号** |
| 负责人缩写 | 仅并行分支很多、需要区分谁在改时再加；默认不写 |

**作用域取值**

| 作用域 | 范围 |
| --- | --- |
| `ds` | 设计系统源 / 文档站 / i18n / 共享 JS |
| `app` | `house-app.html` 主屏 |
| `tweaks` | 调参工作台 |
| `tools` | 门禁 / 脚本 |
| `docs` | 规范文档 |

**不进日常分支名**：版本号、日期。版本留给 `release/` 分支；日期只在长期实验或归档分支备用；周次按 §9.3 仅在每周批量改动、连续多周分不清时选填。

**格式变体**

- 有工单：`<类型>/<作用域>-<工单号>-<短描述>`
- 无工单：`<类型>/<作用域>-<短描述>`

**示例分支名**

| 分支名 | 对应工作 | 是否带工单 |
| --- | --- | --- |
| `feature/ds-r131-toc-collapse` | R131 目录三级收起 | 带工单 R131 |
| `feature/app-room-stage` | App 首页房间舞台对位 | 无工单 |
| `fix/tweaks-panel-cut` | 工作台调参面板裁切修复 | 无工单 |
| `fix/tweaks-window-height` | 工作台窗口变矮导致的裁切修复 | 无工单 |
| `chore/docs-branch-guideline` | 补分支规范文档 | 无工单 |

### 9.3 每周批量改动

- 每周重复改动（如 DS）仍按短期分支：当周开、当周收口，不设常驻分支。
- 多条工单合一个批量分支时，按周主题命名：`feature/ds-weekly-tokens-pass`；工单清单写进日报与合并提交。
- 同一区域连续两周改：短描述写具体改动点（配色 / 圆角 / 影重），避免两个分支同名。
- 周次为选填：同一作用域连续多周、单靠主题仍分不清时，加周次段 `feature/ds-w51-<主题>`；默认不加。
- 周次/日期不用于追溯：回溯哪一周的改动，看日报条目与合并提交记录。

### 9.4 开发流程

**开工**：拉最新 `main` 建分支

```bash
git fetch origin
git switch -c feature/<作用域>-<短描述> origin/main   # 有工单：<作用域>-<工单号>-<短描述>
```

**工作中**：小步提交，定期对齐基线，避免大 diff 撞车

```bash
git rebase origin/main
```

**收口**：门禁通过后推分支，合并回 `main`，合并后删除已合分支

```bash
node tools/preflight.mjs   # 9/9 PASS
git push origin feature/<作用域>-<短描述>   # 有工单：<作用域>-<工单号>-<短描述>
```

### 9.5 冲突避让

- 共享 `tokens.css` / `components.css` / 交付页，同一时间只一条线改。
- 改前看当天日报，确认没人在改同一文件。
- 后到者只做增量 diff，禁止整文件覆盖。

### 9.6 版本维护分支（按需启用）

- **触发**：需要并行维护旧版本、给旧版打补丁、按版本冻结发版时。
- **命名**：`release/<版本>`；补丁分支可用 `patch/<版本>`。
- 与日常 `feature/`、`fix/` 分开；具体合并方向与打 tag 时机，到时再补规则。
