# R150 · 生成物校验缺口（sync --check）

状态：**待施工（工具层，不动任何页面样式）**
起因：2026-12-21 我改 hero 对位时直接手改了 `index.html`（生成物），且漏跑生成器，导致源文件 `storybook-ui.html` 与 `index.html` 分叉约 40 分钟，用户刷新后看到的是旧版，反馈「没看到你改」。

## 1. 事实

- `index.html` 不是手写页，是**生成物**：首行 `<!-- Generated from storybook-ui.html by tools/sync-storybook-entry.mjs. -->`。
- 生成器存在且可用：`node tools/sync-storybook-entry.mjs`，跑完两文件 `diff` 只剩那一行 header。
- `preflight` 会跑 `check-single-source`（当前 8 open / 17 note），但**没有任何一项检查「生成物是否最新」**。
- 所以「改源 → 漏跑生成器」这一类错误，门禁看不出来，只能靠人记。今天就是这么漏的。

## 2. 要做的事

给 `tools/sync-storybook-entry.mjs` 加只读校验模式，并在 `preflight` 里作为第 10 项：

| 项 | 要求 |
| --- | --- |
| `--check` 模式 | 不写盘；把「按当前 `storybook-ui.html` 生成的内容」与磁盘上的 `index.html` 比对 |
| 判据 | 逐行比对，**忽略唯一那行 header 注释**；有差异即 `FAIL`，并打印第一条差异行号 |
| 输出 | `PASS sync  生成物与源一致（index.html ← storybook-ui.html@<指纹>）` |
| 失败文案 | `FAIL sync  index.html 落后于源，先跑 node tools/sync-storybook-entry.mjs` |
| 接入 | `tools/preflight.mjs` 增加该步，计入回执 `.preflight/last.json`，总数 9 → 10 |

## 3. 验收

1. `node tools/preflight.mjs` 在一致状态下输出 `PASS sync`，总数 10/10。
2. 手工把 `index.html` 改一个字 → 再跑 `preflight` → 必须 `FAIL sync` 且退出码非 0。
3. 跑 `node tools/sync-storybook-entry.mjs` → 再跑 `preflight` → 恢复 `PASS 10/10`。
4. 该步不得写入任何文件（`git status` 跑完 `--check` 前后无变化）。

## 4. 顺带更正（流程，不是代码）

- 本线的并线改动一律：**只写 `storybook-ui.html`（或 `design-system/*`）→ 跑生成器 → 跑门禁**，永不手改 `index.html`。
- `check-single-source` 那 8 个 open（`pillbar`/`pillbar__scroll`/`pillbar__item` 页内脚本生成 ×4 + `menu__group` ×1 + `house-app` `#palette-popup` 两处高度覆写）**与本次无关**，仍按 SS-1 §7 批次收口，不并进这张单。

## 4. 执行记录（2026-12-21 · 本线）

### 改法

1. `tools/sync-storybook-entry.mjs` 的 `--check` 重写：**不再整串比对**（旧法把生成头也算进去，谁先跑生成器就会翻转判定），改为逐行比对并先剔除那行 `<!-- Generated from … -->` 头；首个差异行号进文案；只读，不写盘。
2. `tools/preflight.mjs` 的 `CHECKS` 支持第三步参数，新增 `['sync','sync-storybook-entry.mjs',['--check']]` → **总项数 9 → 10**。

### 验收对照（票面 §3 四条）

| # | 要求 | 实测 |
| --- | --- | --- |
| 1 | 一致时输出 `PASS sync`，10/10 | ✅ `PASS sync 生成物与源一致（index.html ← storybook-ui.html@0dd8b37e）`，末行 `PASS — 0 项未过` |
| 2 | 手改 `index.html` 一个字 → `FAIL sync` 且退出码非 0 | ✅ 在 `<html>` 行插一个 `X`：`sync --check: 1 error（index.html 落后于源，首个差异行 2）`，exit **1**；`preflight` 记 FAIL、exit 1 |
| 3 | 跑生成器 → 恢复 PASS 10/10 | ✅ 复原后 `PASS`，指纹回到 `0dd8b37e` |
| 4 | `--check` 不写任何文件 | ✅ 前后 `git status --short` **53 行完全相同**（diff 无输出） |

### 顺带解掉的一处红

本轮开工时 `preflight` 是 7/9：`check-conformance` 报 `font-size:10px`（`.topnav .nav-version__caret`）。跑第一条 `sync` 时并行线已把该规则改掉，现在 `conformance / ui` 均 **0 error**；`radius` 曾因我 `pkill` 误杀探针 Chrome 报过一次「探针未跑起来」，复跑恢复 0 error。

### 一条运行环境提醒

`preflight` 现在 10 项里有 9 项要起 headless Chrome，**谁都不带超时**：本轮探针堆到 26 个僵尸进程、把盘写到 0 字节。短期处置是杀 `--headless=new` 残留；根治（给各 `check-*.mjs` 加 `timeout + SIGKILL`）建议单开一单，别混在 R150 里。
