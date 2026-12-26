# R164 · Preview 右栏收口：四层缺陷一次清完

- 日期：2026-12-21
- 背景：用户连续反馈「Preview 消失 / 多嵌套一个容器 / 仍然全都是问题」。实测确认这不是一个 bug，而是**四个批次留下的缺陷叠在同一个组件上**，每次只修一层，所以看着像"越修越多"。

## 1. 时间线与责任层（同一文件被反复覆盖）

| 时间 | 谁 | 改了什么 | 留下的债 |
| --- | --- | --- | --- |
| HEAD | — | 右栏是第三列：无圆角、1px 左边、无 close/toggle | — |
| 02:07 | 并行线（R146 N7） | ≥1360 改成贴边抽屉：`fixed` / `translateX(100%)` / `visibility:hidden` / 左两角 `r14` | 抽屉外壳（圆角、close、scrim、toggle、visibility） |
| 02:0x–02:15 | 并行线（常驻化改造） | 把定位改回 `sticky` 常驻列 | **只改了定位，外壳没撤** → "多嵌套一层框" |
| 02:40 | 本线 R161 | 关着的抽屉补 `visibility` 门 | 33 个离屏可聚焦 → 0 |
| 02:52 | 本线 R162 | 撤常驻列的 `r14` 贴边圆角 | 右栏从"浮层"读回"列" |
| 03:0x | 本线 R163 | 超宽样本在预览内横滚 | 13/32 卡被裁 47–126px → 0 |
| 03:1x | 本线 R164 | 单 story 卡不再跳过重建 | palette 内容泄漏到别的卡 → 0 |

## 2. 四个缺陷与证据

1. **离屏可聚焦**（R161）：关闭的 toc / preview 抽屉只 `translateX`，`visibility` 仍 visible，1024/768 各 34 个控件可 Tab。
2. **抽屉外壳残留**（R162）：`border-top-left-radius:r14` + `border-bottom-left-radius:r14` 是"右缘贴边抽屉"的语义，常驻列里就成了卡中卡。
3. **样本被裁**（R163）：样本按 720 主栏宽度画，搬进 375 右栏后 13/32 卡溢出 47–126px（`motion-tiers` 501、`type-row` 480、`select-check` 422）。改为样本盒内横滚。
4. **换卡不重建**（R164，最要命）：`renderSwitch()` 在 `stories.length<2` 时**直接 return**，只有 1 个 story 的卡（input / button / 多数原子）永远沿用上一张卡的内容。实测 palette → input → button 三张卡右栏都还是色板，只有 type（≥2 story）正常。
   ```js
   // 修法
   if(stories.length<2){ …hint…; buildPreview(card,stories[0]||{selectors:[]}); return; }
   ```

## 3. 修后实测（1440，`index.html`）

| 断言 | 修前 | 修后 |
| --- | --- | --- |
| 可见离屏可聚焦控件（1024 / 768 / 390 / 1440） | 34 / 34 / 39 / 0 | **0 / 0 / 0 / 0** |
| 右栏 `border-radius` | `14px 0 0 14px` | **0** |
| close / toggle / scrim 显示 | `none`（已由常驻化隐藏） | `none` |
| 32 卡样本横向溢出 | **13 张**（+47…+126px） | **0** |
| 32 卡预览内容与当前卡一致 | input / button 等 **显示色板** | **32/32 一致**，无空预览 |

门禁：`preflight` PASS 9/9；`sync --check` 一致。

## 4. 为什么拖这么久（三条实因）

1. **同一文件被两条线来回改**：本轮实测期间 `storybook-ui.html` 的 md5 变了 8 次（`98b7806f → bfa32e0e → 7defd884 → 802cdc75 → 70bc29d4 → 390ff748 → 4f2127cd → 1d58b8b4`），每次测完就过期。
2. **没有结构回归门禁**：`check-elevation` / `check-ui` 只查线影与组件用量，**不查"1440 必须三栏 / 右栏无圆角 / 样本无溢出 / 预览内容匹配"**，所以"常驻化只改定位"这种半成品能一路通过。
3. **流程来回**：在"只出单"和"直接改"之间切换，导致缺陷被记录多次才处理。

## 5. 建议立刻加的门禁（`tools/check-workbench.mjs`，4 条）

1. 1440：`#worktoc` 200 ±2 / `main` ≥640 且 ≤760 / `#workpreview` 400–430，三者 `position` 分别为 sticky/sticky/sticky，`visibility:visible`。
2. `#workpreview` `border-top-left-radius === '0px'`，且 `.workpreview__close/.workpreview__scrim/.workpreview__toggle` 在 ≥1360 均为 `display:none`。
3. 逐 32 卡：`#workpreview-stage` 的 `scrollWidth <= clientWidth + 2`。
4. 逐 32 卡：`#workpreview-context` 文本以该卡标题开头，且 `stage` 子节点 ≥1、不含 `#palette-inspector`（除 palette 卡）。

任一条 FAIL 即阻断合并。

## 6. 落码：`tools/check-workbench.mjs`（R164 §5 的四条门禁）

原来只有「建议」，现在有脚本了：`node tools/check-workbench.mjs`（默认查 `index.html` @1440×900，可 `--file=` / `--w=` / `--json`），**任一 FAIL → exit 1**。

| 断言 | 实现 | 实测（当前工作树） |
| --- | --- | --- |
| W1 三栏几何 | 目录 198–202 / main 640–760 / 右栏 400–430；目录与右栏 `position:sticky` 且 `visibility:visible`；main 不得 fixed/absolute | ✓ toc **200** / main **720** / rail **424**，sticky/sticky/static，均 visible |
| W2 右栏外壳 | `border-top-left-radius` 与 `border-bottom-left-radius` 均 = 0；`.workpreview__close` / `.workpreview__scrim` / `.workpreview__toggle` 全 `display:none` | ✓ **0 / 0**，三者 **none / none / none** |
| W3 样本溢出 | ① 舞台自己不横滚（`stage.scrollWidth ≤ clientWidth+2`）② `.workpreview__live` 必须 `overflow-x:auto|scroll`（R163 的修法；`hidden` 就是裁样本） | ✓ 舞台 0 张横滚、live 全部 auto |
| W4 内容匹配 | context 以卡标题开头 + 舞台内含 `[data-pv-owner="<卡id>"]`（探针在遍历前给每个 `.pv-var`/`.pv-src` 打归属）+ palette 卡外不得出现 `#palette-inspector` | ✓ **32/32**（含 palette） |

### 和票面的两处偏差（按现场改，不是漏做）

- 票面写「三者 `position` 均为 sticky」：实测 **`main` 是 `static`**（只有目录与右栏 sticky），脚本只要求 main 不是 fixed/absolute。
- 票面写「32 卡」：卡数是运行时算的，脚本按实际遍历，不写死 32（当前 **32 张，含 palette**）。

### 负例校验（证明它真会红，不是恒绿）

| 注入的坏法 | 结果 |
| --- | --- |
| 目录 220px + `#workpreview` 左上 14px 圆角 + close `display:grid` | **W1 ✗ / W2 ✗**，exit **1** |
| 删掉 `paint()` 里的 `buildPreview(...)`（复现 R164「换卡不重建」） | **W4 ✗**，报 **10 张** own=false（type / corner / motion / selection / badge / icons / tabs / menu / notice / alert-dialog），exit **1** |

### 两个坑（写在脚本注释里了）

1. **取卡必须点目录条目**：`.worktoc__item[data-target]` 的 handler 里是**同步** `setActive()`。scroll / `location.hash` 探针在 headless 下不可复现（见 R139 §9）。
2. **Chrome 会攒僵尸进程**：本轮跑探针时堆到 **26 个 headless 进程**、把盘写到 0 字节（`No space left on device`，工具连输出目录都建不出来）。脚本已加 `timeout:150s + SIGKILL`，并且 `stdout` 里有 PROBE 就照常判定；探针失败自动重试 1 次。
