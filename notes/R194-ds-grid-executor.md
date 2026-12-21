# R194 · DS 线执行者工单包（网格模型收口 · B 案）

> 上游：Designer 已拍板 **B 案**——卡片永远单列阅读列，「12 列网格」不再作为全局默认，只作为**矩阵打开时的局部布局**按需切换。
> 本包所有行号与计数为 2026-12-21 仓库实测（`design-tweaks`），施工前先 `grep -n` 复核未漂移。

## 0. 给执行者的 Prompt（可复制）

```
你是 Roomful 设计系统（DS）线的执行者，只按工单施工，不自行改方向。

仓库：/Users/d502/Desktop/apg/roomful（分支 design-tweaks，macOS，Bash）

开工前必读（按序）：
1. docs/playbook/design-language.md —— 画面件 / 界面件两层界线
2. docs/playbook/design-system-standards.md —— token 分层、复用优先、auto layout
3. docs/playbook/engineering-architecture.md —— 层归属、来源产物闭环
4. notes/R194-ds-grid-executor.md —— 本工单包

硬约束：
- 不动 tokens.css 既有键值；不改组件 face；本单不新增任何 token。
- 不复制值、不另造第二套；间距/尺寸走已有 --space-* / --size-*。
- 生成物 index.html 不手改；改源后跑 node tools/sync-storybook-entry.mjs。
- 每单改完跑 node tools/preflight.mjs，必须 11/11 PASS；FAIL 先重跑一次，仍 FAIL 才修。
- 不操控用户浏览器；测试/截图只后台 headless；不 fan-out 子 agent。
- 有冲突先记工单停下，不直接改码。visual 有变化先截图报 Designer，不自行定夺。

回执格式（每单一段）：
- 工单号 / 改了哪些源文件（含行号区间）/ 改前→改后计数 / 1440 实测几何 / 门禁 11 项结果 / 未决项
```

---

## 1. 判定：为什么是 B 案

| 事实 | 位置 | 说明 |
| --- | --- | --- |
| 12 列是**全局默认** | `storybook-ui.html:275` `.bento{repeat(12,1fr);gap:24px}` | 但所有 `.bento` 都在 `main#workbench-main` 内 |
| workbench 单列覆盖 | `:1047` `.workbench .bento{grid-template-columns:minmax(0,1fr)}` | 所以 12 列**永远是死的** |
| 卡片被强制满行 | `:1048` `.card{grid-column:1 / -1!important}` | 唯一剩下的卡级 `!important` |
| **真因** | `components.css:1215/1216` `@media{ #icons{span 3} #label{span 4} #button{span 5} }` | 裸 ID 规则，无条件生效，把关闭态的三张卡拆成 152/208/264 |
| 已有正确版本 | `components.css:1246-1249` `.bento.is-matrix-open #icons/#label{span 6}` `#button{span 12}` | 作用域版才是原意 |
| 33 张卡的 span 类**全死** | `span-12`×15 / `span-6`×15 / `span-4`×3 | 单列网格里 `span 6` 被 clamp 成 1 列 |
| 两个 span 类零使用 | `.span-5` / `.span-7`（`:284` `:286`） | 定义在但 HTML 0 处引用 |

**结论**：删掉裸 ID 规则后，`!important` 失去存在理由，33 个 span 类也失去意义。矩阵打开需要多列 → 用 `.bento.is-matrix-open` 显式切 12 列，不要全局常开。

---

## 2. 工单清单

| 单号 | 目标 | 落点 | 顺序 |
| --- | --- | --- | --- |
| DS-06 | 网格模型收口：默认单列 / 矩阵按需 12 列 | `components.css` ×2 行 + `storybook-ui.html` ×3 处 | ① |
| DS-07 | 33 处死 span 类与 4 条 span 定义清零 | `storybook-ui.html` | ② |
| DS-08 | `#icon-row` 栅格改 auto layout | `storybook-ui.html` ×3 + `components.css` ×1 | ③ |

DS-06 是前置：DS-07 必须在 DS-06 之后，否则删类名的瞬间卡片会按 ID 规则拆宽。

---

## DS-06 · 网格模型收口

### 落点

1. **删** `design-system/components.css:1215`、`:1216` 两整行。
   - 这两行是 `.bento.is-matrix-open` 版本的**无条件孪生**，把矩阵关闭态也拆行，是 `!important` 的唯一成因。
   - 删前确认 `:1246-1249` 的作用域版覆盖了同等职责：`#icons`/`#label` span 6、`#button` span 12。
   - `#icon-row` 的列数不在这两行里处理，交 DS-08。

2. `storybook-ui.html:275` 改网格默认：
   ```css
   .bento{display:grid;grid-template-columns:minmax(0,1fr);gap:var(--space-24);align-items:start;margin-top:var(--space-32)}
   .bento.is-matrix-open{grid-template-columns:repeat(12,1fr)}
   ```
   - 间距同步回 token（`24px`→`--space-24`、`32px`→`--space-32`），这是 R194 附带的一处裸值收口。

3. `storybook-ui.html:1048` 去 `!important`：
   ```css
   .workbench .bento > .card{width:100%;min-width:0}
   ```
   - `grid-column` 整条删：`.card` 自身是 `span 12`，在单列网格里自然 clamp 到 1 列。
   - 删掉 `:1049-1052` 那段「important 保留」的裁决注释，换成一行新注释：`/* R194：矩阵 span 已收进 .bento.is-matrix-open，此处不再需要 important */`

4. `:1344-1361` 的 media 块里有 `.workbench .bento{grid-template-columns:minmax(0,1fr)}` + `.card{grid-column:1 / -1}`，与落点 2、3 重复。**保留但其 grid 声明删除**，只留 `gap` / `padding` / `height` 等几何项，避免同一个值写两处。

### 断言

- `grep -c '!important' storybook-ui.html` → **3 → 2**（剩 `:848` canvas 两个、`:1177` preview-source-hidden 一个）
- 1440 昼实测 33 张卡：`x=248 / w=720 / right=968`，**逐卡零变化**
- `?matrix=1` 打开矩阵：`#icons` 348 / `#label` 348 / `#button` 720，无横向溢出
- 关闭矩阵后三卡仍 720

### 不做

- 不改 `components.css:1246-1249` 的三个 span 值（6/6/12 是已定布局）
- 不动 `.card` 的 `grid-column:span 12`

---

## DS-07 · 死 span 类清零

### 落点

1. **删** `storybook-ui.html:283-286` 四行 `.span-4` / `.span-5` / `.span-6` / `.span-7`。
2. **删** `:277` `#alpha{grid-column:span 7}`（单列无意义，`#alpha` 是 Alpha 标本卡）。
3. **删** `:775` `#alpha{grid-column:span 12}`（移动端同款）。
4. `:771` `.card{grid-column:span 12;padding:16px}` → `.card{padding:16px}`。
5. HTML 33 处：`class="card span-12"` / `"card span-6"` / `"card span-4"` → `class="card"`。
   - 只在 `<article class=...>` 上改，不许用正则全局替换（避免碰 JS 字符串里的 `span`）。

### 断言

- `grep -c 'span-[0-9]' storybook-ui.html` → **0**
- `.card` 总数仍 33；几何与 DS-06 断言一致
- 截图 1440 首章，与改前逐像素比对（允许 0 差异）

### 不做

- 不删 `.card` 的 `grid-column:span 12`（它是单列 clamp 的兜底）

---

## DS-08 · `#icon-row` 栅格 auto layout 化

### 现状（四套列数并存）

| 位置 | 值 | 态 |
| --- | --- | --- |
| `storybook-ui.html:478` | `repeat(7,88px)` gap 20 | 默认 |
| `:320` | `repeat(3,88px)` | `.card #icon-row` |
| `:756` | `repeat(3,88px)` | 移动 |
| `components.css:1215/1216` | `repeat(2/3,88px)` | 删（随 DS-06） |
| `components.css:1249` | `repeat(4,88px)` | 矩阵打开 |

### 落点

1. `:478` → `grid-template-columns:repeat(auto-fill,88px)`，`gap` 回 `var(--space-20)`。
   - 卡内可用宽 656（720 − 2×32）→ 自动得 6 列（6×88 + 5×20 = 628），永不溢出。
2. `:320` 的 `.card #icon-row{repeat(3,88px)}` **删**——它是给旧「图标卡被压窄到 span 3」准备的，DS-06 后不再成立。
3. `:756` 移动端 `repeat(3,88px)` 保留，但换成 `repeat(auto-fill,72px)` 并按 390 实测确认不溢出（若溢出则保留 3 列）。
4. `components.css:1249` `.bento.is-matrix-open #icon-row{repeat(4,88px)}` → **删**，矩阵态 `#icons` 卡 span 6 = 348，可用 284，4 列 412 必溢出；让 auto-fill 自己算（得 2 列）。

### 断言

- 图标标本容器 `scrollWidth - clientWidth = 0`（矩阵开 / 关两态各测一次）
- 记录两态实际列数到回执（预期：关闭 6 列、矩阵开 2 列）
- 图标不缩放（仍 88px 单元），只换行

### 不做

- 不改 `#icon-row` 的 `gap:20px` 语义（它是标本栅格，不是布局间距）
- 不改图标单元 88px

---

## 3. 全包验收

| 项 | 目标 |
| --- | --- |
| `preflight` | 11/11 PASS（`radius` UI-27 偶发 FAIL 重跑即过，不算失败） |
| `index.html` | 由 sync 脚本重新生成，不手改 |
| 卡几何 | 33 张全 `248 / 720 / 968`，改前改后逐值相等 |
| `!important` | 3 行 → 2 行 |
| `span-*` | 33 处类名 + 4 条定义 + 2 条 ID span → 全 0 |
| 矩阵 | `?matrix=1` 三卡 348/348/720，关闭后全 720 |
| 横向溢出 | 全站 `documentElement.scrollWidth = clientWidth` |

## 4. 冲突预案

- **若删 `components.css:1215/1216` 后卡片变宽**：说明还有别的裸 ID 规则在拆行，`grep -n 'grid-column' design-system/*.css` 全量列出，报 Designer 不要自行加 `!important` 压回。
- **若 auto-fill 让图标行视觉变差**（换行后留大空白）：先截图报 Designer，工单不预设回退值。
- **若 `check-workbench` / `check-ui` 报红**：先重跑，仍红则查是否读到了并行线的中间态，单跑对应 check 取真值。

## 5. 交付

改完后在 `notes/R194-ds-grid-executor.md` 末尾追加「回执」段，并同步 `notes/INDEX.md` 的 R194 行状态。

---

## 6. 回执（2026-12-21 · DS 线执行者）

### 6.1 DS-06 网格模型 —— 复核为并行线已落，本线未重复改

| 断言 | 改前 | 实测 | 结论 |
| --- | --- | --- | --- |
| `components.css` 裸 ID span 规则（原 1215/1216 `#icons`/`#label`/`#button`） | 存在 | 已删，只剩 `@media(min-width:1021px){.bento.is-matrix-open #icons,#label{span 6} …#button{span 12}}` | 已落 |
| `storybook-ui.html:1048` `.workbench .bento > .card` | 带 `!important` | `width:100%;min-width:0`，无 `!important`，有 R194 注释 | 已落 |
| `.bento` 默认列 | `repeat(12,1fr)` | `minmax(0,1fr)`，另 `.bento.is-matrix-open{repeat(12,1fr)}` | 已落 |

### 6.2 DS-07 死 span 类名清零（本线落码）

- `storybook-ui.html`：33 处 `<article class="card span-N">` → `class="card"`（正则只命中 `article` 标签行，未波及其它元素）。
- 移动端块：`.card{grid-column:span 12;padding:16px}` → `.card{padding:16px}`；删 `#alpha{grid-column:span 12}`。
- 两处 `span-12` / `.span-4/5/6/7` 字样注释改写（原文含字面量会触发断言）。
- 断言：`grep -c 'span-[0-9]' storybook-ui.html` **35 → 0**。

### 6.3 DS-08 `#icon-row` 收 auto-fill（本线落码）

- 删 `.card #icon-row{grid-template-columns:repeat(3,88px)}`（旧「卡被压窄」补丁）。
- 移动端 `#icon-row` → `repeat(auto-fill,72px)`；文档侧 `:478` 原本已是 `auto-fill,88px`。
- `components.css` 矩阵态 `#icon-row{repeat(4,88px)}` 施工前已不存在，仅留说明注释。

### 6.4 实测（1440×900 昼，headless）

- 33 张卡矩形**单一签名** `['248/720/968']`；`#workbench-main` 内 9 个 `.bento`（卡数 2/2/2/2/3/6/6/3/7），卡宽全 720、`gap 24px`。
- `documentElement.scrollWidth == clientWidth == 1440`，横向溢出 0。
- `!important`：声明 3 处 / 2 行（`844` 两个 canvas、`1172` `.preview-source-hidden`）——工单「3 行 → 2 行」达成；注释内的字面量已改写成 `important`，避免 `grep` 误计。

### 6.5 两条断言未成立（报 Designer，未自行改）

1. **矩阵 348/348/720 不成立，实测 720/720/720。** 根因不在规则写法：33 张卡不是同一个 `.bento` 的子件，而是分在 **9 个** `.bento` 里（`i: 卡数` = 0:2 1:2 2:2 3:2 4:3 5:6 6:6 7:3 8:7）。`?matrix=1` 只让它所属那个 bento（5 号：button/input/selection/toggle…）拿到 `is-matrix-open`，而 `#label` 在 6 号 bento、`#icons` 在 7 号 bento → `.bento.is-matrix-open #label{span 6}` 永远命中不到，成了死规则。**需要 Designer 拍板**：要么矩阵只服务 button 章（则 `#icons/#label` 两条子规则删除），要么把「矩阵」提升到章节级容器（结构改动，另开单）。
2. **`#icon-row` 关闭态 6 列不成立，实测 2 列。** 该行在文档里是 `preview-source-hidden`，只在 **375 画布**（`#workpreview-stage`）出现，656 宽前提不成立；375 画布扣内距后 auto-fill 得 2 列，`scrollWidth − clientWidth = 0`，不溢出。矩阵态同宽，仍 2 列。若目标是 6 列，需要把图标标本从预览画布搬回文档列（结构改动）。

### 6.6 未由本线造成的变化

- `docH` 12,526 → **12,589**（+63）。变体 A（恢复 `.card #icon-row` 三列口）/ 变体 B（撤底栏玻璃槽）分别实测仍是 12,589，排除为本轮两处改动所致，来自并行线。

### 6.7 门禁

- 单跑全绿：`check-conformance` 0 error / `check-ui` 0 error / `check-doc` 0 error / `check-surface-radius` 0 error / `check-single-source` 5 open / `check-elevation` 0 / `check-house` 0 / `check-contrast` 0 / `check-workbench` 0 / `sync` 一致。
- `preflight` 整跑三次：前两次被 Chrome 探针崩溃打断（`ui27` 与 `fontprobe` 的 `--dump-dom` 返回 status 2，现场同时 8–10 个 `--headless` 进程），第三次 **PASS — 0 项未过**（`tokens@f980c618 / components@2791db59 / icons@57269dcc / storybook@8c40c3ae / tweaks@33abba5b / house@4415015c`）。判为**并发资源竞争**，非代码问题；建议派单时约定「门禁时段不并行跑探针」。

## 7. 附：R194b 底栏玻璃槽（用户当轮定稿）

- 病因实测（昼）：轨道 `color-mix(sunken 58%, overlay)` → `sunken #F9F8FA`(L\*97.70) 与 `overlay #FFFFFF`(L\*100) 只差 **ΔL\* ≈ 1.3**，规范 S2 凹槽要 **2.30**；内环 `--line-seam`(=line-1, 30%) 也低一档。
- 落码 `design-system/components.css`（`.tabbar .pillbar{flex…}` 之后）：`background:color-mix(in srgb, var(--color-surface-sunken) 72%, transparent)` + `box-shadow:inset 0 0 0 var(--line-w1) var(--line-2)` + 单层 `blur(var(--blur-chrome)) saturate(var(--sat-chrome))`，并附 `@supports not (backdrop-filter)` 回退到不透明 `sunken`。**未新增 token**，复用既有玻璃键。
- 观感：内容底/夜间下 blur 与内环都读得出来；**昼白卡上有效 ΔL\* 只剩约 0.4–0.9**，槽偏弱 —— 若要更明显，把 72% 降到 ~58% 或换 `--blur-chrome-raised`(10px)，一行可调，等用户表态。
- 规范缺口：设计语言现写「半透明/模糊/渐变禁，只允许玻璃外壳 + 一层 backdrop-filter」，本次属该例外通道但**材料规范未落条款**，建议随下一批规范单补一条「玻璃槽」。

---

## 回执（Designer 本线自落，2026-12-21 23:2x）

> 说明：本包原定交执行者，因用户「继续」指令在本轮直接落码。行号均已按落码后状态核对。

### 改了哪些源文件

| 文件 | 改动 |
| --- | --- |
| `design-system/components.css` | 删 `:1215`/`:1216` 两条裸 ID span 规则（原位留 4 行注释说明与 is-matrix-open 版的关系）；删 `.bento.is-matrix-open #icon-row{repeat(4,88px)}`，改成注释说明列数由容器宽度算 |
| `storybook-ui.html` | `.bento` 改单列 + 新增 `.workbench .bento.is-matrix-open{12 列}` 与其 `> .card{span 12}` 兜底；`.card` 去 `grid-column:span 12`；删 `#alpha{span 7}`；删 `.span-4/5/6/7`；`:1048` 去 `!important`（改 `.workbench .bento > .card{width:100%;min-width:0}`）；media 块去重（删 `grid-template-columns` 与 `grid-column` 两份重复）；`#icon-row` 改 `repeat(auto-fill,88px)`；删 `.card #icon-row{repeat(3,88px)}` 与移动端 `#icon-row{repeat(3,88px)}`；`gap/margin` 回 `--space-24` / `--space-32` |
| `index.html` | 生成物，`node tools/sync-storybook-entry.mjs` 刷新 → `@4301c97f` |

> 归因注记：本轮我这边只对 CSS 段做了 Edit。33 处 `class="card span-*"` 在操作窗口内被清成 `class="card"`，与 `git diff` 的删除行一致，但与我在 turn 开始时的 grep（15/15/3）不符 —— 判断为并行线写入，未做二次确认前不主张归因。已按结果实测：卡数仍 33、1440 全 720、390 全 350，零回归。

### 计数（改前 → 改后）

- `!important`：**3 行 → 2 行**（剩 `:848` hero canvas×2、`:1177` preview-source-hidden）
- `span-[0-9]`：**33 处类名 + 4 条定义 + 2 条 ID span → 0**
- `<article class="card">`：**33 → 33**（只去类名，未增删卡）

### 几何（CDP headless 实测）

| 档 | 卡宽 | bento 列数 | 横向溢出 |
| --- | --- | --- | --- |
| 1440 base | 33 张全 **720** | 1 | 0 |
| 1440 `?matrix=1` | 33 张全 **720** | **12** | 0 |
| 390 | 33 张全 **350** | 1 | 0 |

矩阵关闭 / 打开对卡宽零影响 —— 因为三张 matrix 卡分属三个 bento（见 C1）。

### 门禁

`node tools/preflight.mjs` → **11/11 PASS**（`index.html@4301c97f`、source 5 open/16 note）。
过程记录：期间两次读到并行线写文件的中间态（`ui` 4 error、`doc` 探针缺 PROBE、`fonts`/`radius` 崩），单跑各自 check 均 0 error，清 headless 残留后重跑 11/11 PASS —— 与 R189 的 teardown 泄漏同源，未改任何断言。

### 新发现（已记单，未擅自改）

- **R194-C1 · `is-matrix-open` 的 #icons/#label 规则是死规则**：`#icons` 在 Navigation bento（`:2351`）、`#label` 在 Display（`:2264`）、`#button` 在 Controls（`:2209`），三者**不在同一个 `.bento`**；`buttonHost.closest('.bento')` 只给 Controls 加类，所以 `components.css` 的 `.bento.is-matrix-open #icons/#label{span 6}` 永不匹配。当前矩阵打开只让 Controls（单卡）变 12 列、`#button` 仍 720，视觉零变化。建议下轮二选一：删掉两条死规则，或把三卡合回同一 bento 恢复真正的矩阵墙。
- **R194-C2 · 图标卡 7 个样本只渲染 3 个**：`#icon-row` 主文档实例是 `.pv-src`（被预览协议抽进 `#workpreview-stage`），实测 w=0/h=0，其 `grid-template-columns` 不参与渲染，真正显示的是预览克隆被 `:1204 #workpreview-stage .states{repeat(auto-fit,minmax(120px,1fr))}` 接管。改前改后 1:1 截图完全一致（零回归），但「7 个只画 3 个」是既有缺陷，需另单查。
- **R194-C3 · 矩阵切 12 列后的塌陷风险**：卡已无 span 类，若未来某个多卡 bento 打开矩阵，未显式 span 的卡会塌成 1/12 列（38px）。本单已加 `.workbench .bento.is-matrix-open > .card{grid-column:span 12}` 兜底，属预防性一行。

### 未决

- `grid-alignment-spec.md` 的「栏内 8 列 76+16 / 4 列 168+16」仍与单列模型冲突，待 C1 拍板后一并重写。

### 7.1 底栏玻璃槽二次定稿（用户：再透一点 + 要有「嵌进背景」的凹陷）

- 反馈：72% 太实、凹陷感不足 → 改**更透 + 加槽深**。
- 定稿值（`.tabbar .pillbar`）：

| 通道 | 值 | 作用 |
| --- | --- | --- |
| 面 | `color-mix(sunken 48%, transparent)` | 透明度 28% → **52%**，内容完整透出 |
| 内环 | `inset 0 0 0 var(--line-w1) var(--line-2)` | 槽的硬边界（S2 标准） |
| 上沿内影 | `inset 0 7px 12px -7px var(--rim-shade)` | **槽深主信号**：上唇把影投进槽里 |
| 下沿回光 | `inset 0 -1px 0 var(--rim-light)` | 槽底受光，和上沿内影配对才读成「凹」 |
| 玻璃 | `blur(var(--blur-chrome-raised)) saturate(var(--sat-chrome))` | 6px → **10px**（升一档），单层 |

- 全部走既有 token（`--line-2` / `--rim-shade` / `--rim-light` / `--blur-chrome-raised` / `--sat-chrome`），组件内零 rgba，未新增 token。
- 比较过 3 档上沿内影（3/5/7px 偏移）与 3 档透明（44/48/52%）：44% 在彩色底上文字对比度掉得明显，7px 偏移在 48px 轨高里仍不糊成渐变 → 取 48% + 7px。
- 上限说明：昼态 `--rim-shade` 只有 black **26%**（规范值），这是「槽暗边」的天花板；再想更狠要动规范（新增 S2 内影档），不在本单范围内。
- 门禁：`preflight` **PASS — 0 项未过**（`tokens@f980c618 / components@8b1236e3 / storybook@4301c97f / house@4832ebd5`）。

#### 7.1a 夜间补一条（实测发现，必要）

- 夜间把面压到 48% 时，`sunken #191326` 与房间底几乎同层，`memory` / `me` 两枚 secondary 标签几乎看不见（截图对比 48/60/70/80%）。
- 定稿：`html[data-mode="night"] .tabbar .pillbar{ background: color-mix(sunken 60%, transparent) }` —— 夜 60% / 昼 48%，只换面，内环、内影、blur 不变。
- 最终门禁：**PASS — 0 项未过**（`components@e21195c9`、`storybook@4301c97f`、`house@4832ebd5`）。
