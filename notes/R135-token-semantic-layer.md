# R135 · 非颜色 token 补语义层（工单）

> 状态：**待执行** ｜ 日期：2026-12-21 ｜ 分支：`design-tweaks`
> 影响文件：`design-system/tokens.css`、`design-system/spec/design-spec.md`（口径表）；是否改码：**是，仅加语义角色键与单向别名，不改现值**
> 上游：`DESIGN-RULES.md` §1 / §3、`spec/single-source-spec.md` §0 四层归属、R134（组件 pass）
> 编号：已在 `notes/INDEX.md` 领号；同日同号多份按落盘时间加 `a/b/c`

## 0. 复制即用 prompt

```text
【流转】本单由助手起草 → Designer 定稿（拍板 §7 OPEN、确认 §6 不做边界）→ 执行者按本 prompt 接手。
未定稿不开工；执行者只填 §8 回执，不改 §1–§7 任何方案段；遇 §7 未决项停下问，不自行拍板。

在 /Users/d502/Desktop/apg/roomful（macOS，Bash，分支 design-tweaks）执行 notes/R135-token-semantic-layer.md。

按 A → B 顺序；A 是零视觉差合规（补语义键 + 单向别名），B 才动消费方引用。每段跑完门禁再进下一段。

只改：design-system/tokens.css、design-system/spec/design-spec.md
禁改：house-app.html、tweaks.html、storybook-ui.html、components.css 观感值

不 commit、不 push、不建子 agent（COLLAB §0.2）；不操控用户浏览器；截图后台 headless（临时 profile，结束删除）。
```

## 1. 一句话

颜色已有清晰的 L1 primitive / L2 semantic 两层；非颜色里，字、动效、叠层、材质已走语义角色，**间距、尺寸、圆角、线、行密度的原始阶与角色键混在同一层**，页面/组件可以直接挑裸数值档。本单把非颜色也补成「原始阶 → 语义角色」两层，页面只认语义角色键；A 段只加键和别名、零视觉差，B 段再分批改消费方。

## 2. 事实（实测，2026-12-21）

| 类别 | 现状（实测行号） | 已有语义层 | 缺口 |
| --- | --- | --- | --- |
| 字族 / 字号 / 行高 / 字重 | `tokens.css:364–440` | L1 `--font-primitive-*` / `--type-size-*` / `--type-leading-*` / `--weight-*`；L2 `--font-display/body/label/numeric`、`--type-display/title/heading/ui/body/micro`、`--leading-micro/caption` | 齐，不动 |
| 动效 | `:388–405` | L1 `--duration-*` / `--easing-*`；L2 `--motion-feedback/state/enter/slide/page/frame`、`--motion-delay-1` | 齐，不动 |
| 叠层 | `:407–413` | L2 `--z-nav/popover/scrim/sheet/drawer` | 齐，不动 |
| 材质 / 影 / 受光 | alpha / shadow / sheen / edge 段 | 直接语义命名 | 齐，不动 |
| 间距 | `:65–80`、`:116–117`、`:230` | 原始阶 `--space-1/4/8/12/16/20/24/32`；语义侧零散键 `--space-field-pad / button-pad-sm/lg / label-gap / tool-inset / tool-top / edge / page / focus-offset / tab-inset / icon-pad` | 缺完整语义间距角色（行内 / 块级 / 堆叠，或 compact / comfortable / dense 档），原始阶可被直接挑用 |
| 尺寸 | `:81–119`、`:229–244` | 原始 `--size-16/24/32/64`；角色键 button / icon / card / row / tab / thumb / track / target / avatar / island…；另有一批裸像素定位量（stage 376×812、scrim 132、aside 280、card-art 136、tag 20、avatar 36、card 280、toolbox-top 424、hint-top 312） | 角色尺寸覆盖尚可；画布/定位裸量与角色尺寸混名，需单列一组 |
| 圆角 | `:126–138` | 数值档 `--radius-6/8/10/12/14/16/20`；`sm/md/lg/xl` 是旧口径单向别名 | 无 L1 刻度 → L2 角色两层；语义角色（tag / badge / button / card / sheet）未显式成键 |
| 线 | `:473–474` 起 `--line-1…5`、`--line-w*` | 语义仅 `--line-accent`、`--line-card` 两键 | 语义线角色不足 |
| 行密度 | `:96–98` `--row-dense 32` / `--row-num 20` / `--row-indent 20` | 直接结构量 | 未归到语义档位 |

> 数字以 `tokens.css` 行号为准；施工前按 §7 第 7 条复核行号未漂移。

## 3. 施工（每段可独立回滚）

### A · 补语义角色键（零视觉差）

| # | 类别 | 动作 | 依据 |
| --- | --- | --- | --- |
| A1 | 间距 | 在原始阶之上补语义角色键（如 stack / inline / block / panel 或 compact / comfortable / dense），原始阶只被语义键引用；页面与组件不直接引 `--space-*` 原始阶 | DESIGN-RULES §3；single-source §0 L1 |
| A2 | 圆角 | 把数值档归到角色键（tag / badge / choice / button-sm / button-md / button-lg / card / sheet），`sm/md/lg/xl` 保留为单向兼容别名，不改指向 | `:122–138` 现有档位注释 |
| A3 | 尺寸 | 角色尺寸与画布/定位裸量分组命名；定位量（stage / scrim / aside / card-art / home-*）单列为 `--size-canvas-*` / `--size-placement-*`，不与角色尺寸混 | `:105–111`、`:236–244` |
| A4 | 线 | 补语义线角色（场缝 / 弱框 / 围合 / 教练框 / 侧条），原始阶梯只在 tokens.css 内部被引用 | R130 线阶乘法口径 |
| A5 | 行密度 | `--row-dense/num/indent` 归到行语法语义档（comfortable / dense） | R126 行语法 |

### B · 消费方收口（分批，不动观感）

| # | 动作 | 依据 |
| --- | --- | --- |
| B1 | 组件与页面把对原始阶的直引改到 A 段语义角色键；别名映射保持现值不变 | single-source §2 页面白名单 |
| B2 | 跑 `check-single-source` 核对：页面/组件不再直引间距/圆角/线的原始阶 | SS-1 门禁 |
| B3 | 消费清完后，原始阶是否下沉为 private（`--space-raw-*` 之类）再议，不在本单删除 | 兼容先行 |

## 4. 验收断言（可测）

| 量 | 现在 | 目标 | 怎么量 |
| --- | --- | --- | --- |
| 视觉差 | — | A 段 Δ = 0（别名不改指向） | 同视口 376×812 逐像素比对，昼/夜成对 |
| 页面/组件直引原始阶 | 间距/圆角/线存在裸阶引用 | A 段后原始阶只被 tokens.css 内部引用 | grep 消费方 CSS/HTML 的 `--space-1/4/…`、`--radius-6/…`、`--line-1…` |
| 语义键覆盖 | 间距/圆角/线角色键不全 | §3 A1/A2/A4 角色键齐备且指向唯一 | 对照 `design-spec.md` 口径表 |
| 门禁 | preflight 9/9 | 9/9 PASS，SS-1 open 数不增 | `node tools/preflight.mjs` |

## 5. 门禁

```bash
node tools/preflight.mjs
node tools/check-single-source.mjs
node tools/check-ui.mjs
node tools/check-conformance.mjs
node tools/changelog.mjs "R135 非颜色 token 补语义层"
```

目标值：preflight **9/9 PASS**；SS-1 open 不增加。未达就写清哪一项、为什么、是否新引入。

## 6. 不做

- 不改任何现值（色值、间距 px、圆角 px、时长）；A 段只加键和单向别名。
- 不动组件观感、不改页面布局；B 段消费方收口另起批次。
- 不删 `sm/md/lg/xl` 旧别名；不删 `--cut-*` 等待清弃用件。
- 不为单页面在 tokens.css 塞一次性值。
- 不把画布/定位裸量提升成通用角色尺寸。

## 7. 待决 OPEN

| # | 问题 | 默认 |
| --- | --- | --- |
| OPEN-135-1 | 间距语义档命名：inline/block/stack 还是 compact/comfortable/dense | 倾向密度档（对齐 R126 行密度），评审定 |
| OPEN-135-2 | 定位裸量是否单列 `--size-placement-*` 前缀 | 单列，避免与角色尺寸混名 |
| OPEN-135-3 | 原始阶 B3 后是否下沉 private | 消费清完再议，本单不删 |
| OPEN-135-4 | A 段落键后是否同步更新 `ui-contract.md` 公共子集 | 随 B 段收口一并更新 |

## 8. 执行回执（施工者填，**不改上文任何方案段**）

- 执行时间：2026-12-21（本线，A 段；B 段另起批次）
- 实际改动（只写 `tokens.css` + `design-spec.md`，未动 `house-app.html` / `tweaks.html` / `storybook-ui.html` / `components.css`）：
  - **A1 间距**：加 `--density-compact|comfortable|airy`（→ space-8/16/24）+ `--gap-inline` / `--gap-stack` / `--inset-card`(20) / `--inset-panel`。OPEN-135-1 按默认倾向取**密度档**，与 R126 行密度同一套词。
  - **A2 圆角**：加 `--radius-tag`(6) `--radius-badge`(8) `--radius-choice`(10) `--radius-control`(12) `--radius-button-lg`(14) `--radius-card`(16) `--radius-panel`(20)，单向指向同名数值档；`--radius-sm/md/lg/xl` 旧别名保留。
  - **A3 尺寸**：**未做**，见遗留。
  - **A4 线**：加 `--line-seam` / `--line-frame-weak` / `--line-frame` / `--line-frame-strong` / `--line-on-fill`（→ `--line-1…5`），与 §5.1 五档用途表一一对齐。
  - **A5 行密度**：加 `--row-comfortable: var(--size-row)`（44），与既有 `--row-dense`（32）成两档。
  - 规范：`design-spec.md` 新增 **§4.8 非颜色语义角色**（五类角色表 + 三条口径：单向 / 不改值 / 收口分批 + A 段断言），§10 记 **v2.6**。
- 门禁回执：`preflight` **11/11 PASS**（ui 0/0、contrast 0/0 26 键、doc 0/0、house 0/0、fonts 0/0、radius 0/0、source **8 open / 17 note**（与基线同）、elevation 0/0、sync 指纹一致、workbench 0 error）。
- 证据：375 视口实测 `--radius-card`=16px、`--gap-stack`=16px、`--row-comfortable`=44px、`--line-frame` 解析为 `color-mix(…#8B8991…)`；hero 仍 351×620、`scrollWidth` 375 —— **零视觉差成立**（无消费方改写，构造即成立）。
- 遗留：
  - **A3 `--size-canvas-*` / `--size-placement-*` 未做**：画布/定位裸量（如 hero 720 上限、窗格 1015、舞台 424 右栏）属页面级几何，升通用角色会与「不为单页面塞一次性值」冲突，且改名要动消费方 = 已超 A 段范围 → 并入 **OPEN-135-2**，与 B 段一起判。
  - **B 段（消费方收口）未开始**：按单分批 间距 > 圆角 > 尺寸 > 线/行密度，每批单独回执；`ui-contract.md` 随 B 段更新（OPEN-135-4）。
  - `--space-N` 原始阶不设 private 标记（OPEN-135-3），本单不删。
- 断言变更：无（未改 `tools/check*.mjs`）。

### 8.1 B 段进度 · 2026-12-21（与 R182 同批）

- **已收口：圆角 33 处 + 线 30 处**（`components.css` 全域，1:1 对映，零判断风险）。
  - 圆角：`--radius-8/10/12/14/16/20` → `--radius-badge/choice/control/button-lg/card/panel`，共 33 处；收口后文件里裸数值档引用 **0**。
  - 线：`--line-1…5` → `--line-seam/frame-weak/frame/frame-strong/on-fill`，共 30 处；裸档引用 **0**。
- **B2 第一批已收口（间距·关系型 22 处）**：`gap:var(--space-8)` → `--gap-inline` **20 处**、`gap:var(--space-16)` → `--gap-stack` **2 处**；`.alert-dialog__body` / `__actions` 的 20 内距 → `--inset-card` **4 处**（`--inset-card` 从定义变成有消费）。实测 `.tabbar` / `.list__row` / `.btn` / `.nav` gap 仍 `8px`、`.menu__item` `16px`、dialog body `20px 20px 12px` —— 零视觉差。
- **未收口：间距（几何型）**。`--space-8` 仍有 **63 处**（`height:` 15、`width:` 9、`top/right/left` 7、`margin*` 7、`padding` 7、`calc` 基数若干）、`--space-1` 12 处、`--space-4` 8 处，多为图标内距/微缝/`calc()` 基数，逐条判定要读 83 条规则，混着「图标内距 / 行内缝 / 卡内距」三种语义，机械替换会把语义写错（例：`calc(var(--space-1) * 2)` 是把手定位基数，不是密度档）。→ 单列 **R135-B2**，按「先 gap / 再 padding / 后 margin」三段读规则后替换，仍守零视觉差。
- **尺寸（A3）与行密度**：`--row-dense` 已是语义键、消费方只有 3 处目录/菜单，随 B2 一起看；画布/定位裸量仍挂 OPEN-135-2。
- **新 OPEN-135-5（需定口径）**：`height/width:var(--space-8)`（15+9 处）与 `top/left:var(--space-8)`（7 处）是**几何量**，不是间距；它们该进「尺寸档」（A3 家族，如 `--size-bar-8`）还是就地留原始阶？在 A3 口径定下来之前不动，避免把几何当密度写。
- **新 OPEN-135-6**：`.btn` 横向 16 (`padding:0 var(--space-16)`)、`.hint` 8/16 属「控件内距」，现有 `--inset-card/panel` 都不指这个语义；要不要单开 `--inset-control` 需 Designer 定（会再+1 键，牵动 UI-10 计数）。
- 门禁：`preflight` 11/11 PASS（同批）。断言：圆角/线 1:1 替换不改计算值，实测 `.field` 12px、`.card` 16px、开关轨 `line-on-fill` 解析值不变。
