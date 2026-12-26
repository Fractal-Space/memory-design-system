# R114c · 施工单：圆角 token 清零 + Day 卡片层级

> 编号：R114c ｜ 状态：**已落码 · 并行线完成** ｜ 日期：2026-12-20 ｜ 分支：`design-tweaks`

> 编号唯一化：**R114c**（原始编号 R114 同日有 3 份；同组：R114a-font-roles.md、R114b-topnav.md）。索引见 `notes/INDEX.md`。

> 状态：**待执行，本文不改代码。**
> 日期：2026-12-20 · 分支 `design-tweaks` · 上游：`DESIGN-RULES.md` §3/§6、R105、R110-day-white。

## 0.0 复制即用 prompt

```text
在 /Users/d502/Desktop/apg/roomful（macOS，Bash，分支 design-tweaks）执行 notes/R114-radius-and-card.md。

按 A → B 顺序：A 是纯合规（零视觉差），B 才动层级。

只改：design-system/components.css、design-system/tokens.css（仅 --shadow-card 昼值）、daily/2026-12-20.md。
禁改：页面 html、icons.js、house-app 的画面层、任何 radius 数值档本身、DESIGN-*.md。

不 commit、不 push、不建子 agent（COLLAB §0.2）；不操控用户浏览器；截图后台 headless。
```

## 1. 一句话

9 处圆角还是字面值；而"满页方角"的真正原因是白卡 `#FFF` 压在 `#FCFCFD` 页底上（差 3/255），16 的圆角和 1px 边都消失了。A 清字面值，B 加重卡影让形重新被看见。

## 2. 事实（实测）

### 2.1 圆角审计

`border-radius` 共 **46 处**，非 `var(--radius-*)` **18 处**，其中：

- 合规 **9 处**：`inherit` ×5（`.btn::before` / `.pillbar__item::before` / `.toggle__track::before` / `.pillbar__item` xs 态 / `.pillbar` xs 态）、局部变量 ×4（`--btn-radius` / `--track-radius` / `--thumb-radius`，定义在 `:109 / :215 / :237 / :1196–1208`，值全部指向 `var(--radius-*)`）。
- 真字面值 **9 处**（下表）。

### 2.2 卡片层级

Memory 页同一点实测：

| 面 | 值 |
| --- | --- |
| 页底 `neutral-50` | `252,252,253` |
| 卡内 `neutral-0` | `255,255,255` |
| 卡外沿 2px（影） | `249,249,250`，与页底差 **3** |

`.item-card` 确实写了 `--radius-16`，也确实渲染了；但 16 的圆角在这个色差里不存在。

## 3. A · 字面值清零（零视觉差）

| 行 | 选择器 | 现值 | 改为 |
| --- | --- | --- | --- |
| `:37` | `.status .cell i` | `4px` | `var(--radius-pill)`（宽 3.333） |
| `:814` | `.ctx-tip` | `2px` | `var(--radius-8)` |
| `:1172` | `.spec-select select` | `0` | `var(--radius-8)` |
| `:1299` | `.pillbar[data-variant="line"]` | `0` | `none` + 注释「无底轨，不是漏写」 |
| `:1406` | `.tabbar[data-variant="minimal"]` | `var(--size-tab)` | `var(--radius-pill)` |
| `:1415` | 同上 `.pillbar__item` | `var(--size-target)` | `var(--radius-10)` |
| `:1427` | 同上 `.tab-add` | `50%` | `var(--radius-pill)` |
| `:1450` | 同上 `.tab-add::after` | `50%` | `var(--radius-pill)` |

**挂起一处**：`:259 .hint::after`（`2px`，10 点 polygon 三角尾）——它要跟 Hint 整体迁移一起改，本单不动，在回执里写明。

合规化之后：

```bash
grep -n "border-radius:" design-system/components.css | grep -v "var(--radius\|inherit\|--btn-radius\|--track-radius\|--thumb-radius"
# 期望只剩 :259 .hint::after 一条（挂起）
```

验收断言：昼夜 376×812 各一张，与本单开工前的基线逐像素比 **Δ ≤ 2**（`--radius-pill` 与 64 / 50% 在 64 高容器里视觉等价）。

## 4. B · 卡片层级（推荐：加重影，不动页底色）

**为什么选这条**：加深页底会把整页拉回发灰（R110-day-white 刚否掉）；加框线会让卡"被框住"（同轮否掉）；影跟着圆角走，圆角自然被看见，且不占对比度预算。

`tokens.css` 昼块 `--shadow-card`：

```css
/* 前半段是原值；后半段 R114：扩散 12→18、alpha 5%→10%，
   让 16 圆角与 1px 边在白底上重新成立。夜值不动。 */
--shadow-card: 0 1px 2px color-mix(in srgb, var(--color-ink-950) 8%, transparent),
               0 6px 18px color-mix(in srgb, var(--color-ink-950) 10%, transparent);
```

- 夜态 `--shadow-card`（`0 0 0 1px var(--line-2), var(--shadow-rest)`）**一字不改**。
- `--shadow-rest` / `--shadow-raised` 不动。
- 不给卡加 `border`；`prefers-contrast: more` 下的 `--line-card` 兜底保留。

验收断言（Memory 页，卡左上角 x≈24, y≈204 一带）：

| 量 | 现在 | 目标 |
| --- | --- | --- |
| 卡外沿 2px 与页底差（y=250, x=22 vs x=8） | **3** | **≥ 8** |
| 卡内 vs 页底 | 3 | 3（不动页底） |
| 角部 16×16 区域亮度档数 | 1–2 | **≥ 3**（圆角被读出） |
| 夜态整帧 | — | **Δ ≤ 2** |

## 5. 门禁

```bash
node tools/check-ui.mjs         # ≤18，不新增
node tools/check-conformance.mjs# 4 error 不变（本单不碰 tools，R113 负责）
node tools/check-contrast.mjs   # 0 / 0
node tools/check-house.mjs      # 0 / 0
node tools/changelog.mjs "R114：圆角字面值清零，Day 卡影加重"
```

## 6. 证据

- `preview/p2/r114-a-before-day.png` / `r114-a-after-day.png`（A 零视觉差）
- `preview/p2/r114-card-before.png` / `r114-card-after.png`（4× 角部对比，同一像素区域）
- 采样表：卡外沿 / 卡内 / 页底 三处 RGB

## 7. 不做

- 不改任何 `--radius-6…20 / --radius-pill` 数值。
- 不改页底色、不改卡底色、不给卡加框。
- 不改 `.hint` 三角尾（属 R102 W5）。
- 不改 `tools/`（R113 在做）。
- 不推代码。

## 8. 待决

| # | 问题 | 默认 |
| --- | --- | --- |
| OPEN-24 | 影加重后夜间/深色下是否也要跟（现在只改昼） | 只改昼，夜保持细框+rest |
| OPEN-25 | `.tabbar[data-variant="minimal"]` 是否还有页面在用 | 有就改，没有就一并标 deprecated |
| OPEN-26 | `--line-card` 45% 是否够（昼 1.6:1），要不要提到 60% | 先不动，影起来后再看 |
