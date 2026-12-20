# R112a · 容器 / 卡片 / 列表项收圆角（去像素化 W1）

> 编号：R112a ｜ 状态：**已落码** ｜ 日期：2026-12-20 ｜ 分支：`design-tweaks`

> 编号唯一化：**R112a**（原始编号 R112 同日有 2 份；同组：R112b-chrome-surface.md）。索引见 `notes/INDEX.md`。

日期：2026-12-20 · 分支 `design-tweaks` · 已落工作树（未提交）· 覆盖 R102 W1 的容器部分

## 1. 用户要求

「改容器、卡片和列表项，特别是圆角规范。」

## 2. 圆角规范（唯一口径，已写入 spec §4.4）

| token | 值 | 用在哪 | 高 | r/h |
|---|---|---|---|---|
| `--radius-6` | 6 | tag(20)、`.meta-label` 组 | 20 | 0.30 |
| `--radius-8` | 8 | Badge(24)、Choice 框(24) | 24 | 0.33 |
| `--radius-10` | 10 | Button sm(32)、list/menu 行(40–48)、Tab 滑块(40) | 32–48 | ≤0.31 |
| `--radius-12` | 12 | Button md(48)、Field(48)、工具栏键(48)、Notice(56) | 48–56 | ≤0.25 |
| `--radius-14` | 14 | Button lg(56)、tab-add(48)、Tab 轨(48)、sheet 取消条(56)、顶栏提示卡 | 48–56 | ≤0.29 |
| `--radius-16` | 16 | **Card / item-card、plate、list--boxed、Menu、Hint** | 自由 | — |
| `--radius-20` | 20 | **Sheet 面板（上两角）、Dialog** | 自由 | — |
| `--radius-pill` | 999 | Toggle 轨/拇、Slider 轨/拇、圆点 | 24 | 圆件例外 |

四条硬规则：`r ≤ h/3`；同心（内层 = 外层 − 内缩）；边就是 `border`（不再铺两层）；容器二选一（静态卡只给影，围合容器 1px `line-3` + 影）。

## 3. 逐件改动（`design-system/components.css`）

| 件 | 改前 | 改后 | 一并删掉的东西 |
|---|---|---|---|
| `.plate` | 本色铺底 + 切角 4 + `::before` 内缩面 | 1px `border-subtle` + r16 | `clip-path`、`::before` 整块 |
| `.list--boxed` | 同上双层 | 1px `line-3`（`data-outline` 改 `border-color`）+ r16 + `overflow:hidden` | `clip-path`、`padding:1px`、`::before` |
| `.menu` | 切角 + `filter:drop-shadow(2px 2px 0)` + 两层 inset | 1px `line-2` + r16 + `--shadow-raised` | 切角、硬投影、inset 层 |
| `.menu__cancel` | 切角 + 硬投影 + inset | 1px `line-2` + r14 + `--shadow-rest` | 同上 |
| `.notice` | 切角 + 硬投影 + inset | 1px `line-2` + r12 + `overflow:hidden` + `--shadow-rest` | 同上（4px 左侧色条靠 overflow 裁到弧内） |
| `.badge` | 铺轮廓 + `::before` 内缩面 + 2 级切角 | 1px `line-2` + r8，面/影直挂本体 | `isolation`、`::before`、`clip-path`；`--solid` / `data-status` 由 `background` 改 `border-color` |
| `.badge__dot` | 8×8 方块 | 8 圆点 | — |
| `.item-card` | **无圆角**（只有影） | r16 | — |
| `.sheet__panel` | 只有 `border-top` | 上两角 r20 + `overflow:hidden` | — |
| `.toggle__track` / `__thumb` | 切角 + `--cut-corner-inset` 内缩 | pill 轨 + 16 圆拇；`::before{inset:var(--cut-inset)}` 同时兼任 focus 环厚度 | 切角（focus 行为保持：`--cut-inset:3px` → 3px 环） |
| `.slider` 轨/拇 | 直角 | pill（webkit + moz 两套） | — |
| `.field` | 直角 + 2px 边 | r12 + 1px `line-2` | — |
| `.hint::after` / `.ctx-tip` | 三级像素台阶 polygon | 8×8 旋转 45° 方块（r2） | 两处 `clip-path` |

`components.css` 里 `clip-path` 从 12 处降到 3 处（且 3 处都是 `none` 的覆写残留，非台阶）。

## 4. 验收（可量）

| 检查 | 期望 | 实测 |
|---|---|---|
| 容器 `border-radius` | plate/list/menu/card 16，sheet 上两角 20 | 已复核 |
| 行是否有独立圆角 | 0（靠容器裁） | 0 |
| `clip-path` 台阶（容器层） | 0 | 3 处均 `none` |
| 硬投影 `Npx Npx 0` | 0 | menu/notice/cancel 已清 |
| `check-contrast` | 0/0 | 0/0（25 键） |
| `check-house` | 0/0 | 0/0 |
| `check-ui` | 18（基线） | 18 |
| `preflight` | 5 FAIL（既有） | 5 FAIL |

`2×` 屏四角连续性：r16 / r20 在 2× 上是 32 / 40 物理像素弧，无半像素锯齿；pill 轨道用 `inset` + `border-radius:inherit`，避免两层裁剪错位。

## 5. 仍未做（下一单）

- **house-app 内页**：`.tools.toolbox > button` 仍有 1 处 `clip-path:none` 覆写残留；工具面板另有一套 `.menu--sheet` 行高与圆角需按行高复核。
- **storybook 标本**：`index.html` 的 `Corner` 卡（`.corner-box--sm/md`、`.edge-box`、`.line-edge`）仍在演示切角台阶，与新规范矛盾，应改画「半径档 + 同心嵌套」。
- **R108 T5–T8**、**OPEN-1…21** 仍未回填。
- `tweaks.html` 的 `.theme-chip::after` 仍用 `clip-path` 画色片（属色板示意，可保留）。

## 6. 风险与回滚

- 改动集中在 `components.css`，页面无需改 class；回滚即 `git checkout design-system/components.css`（改动前副本在 `/tmp/components.before-r112.css`）。
- `.list--boxed` 由 `padding:1px` 改成真 `border`，内部行宽少 2px；行本身通栏，文字左内距不变，截图比对无位移。
- `.badge` 去掉 `::before` 后，若外部有 `::before` 定位依赖需复核（storybook 与 house 均已截图确认）。

## 7. 回填（2026-12-20 · 本节补 §5 的三条尾巴）

| 件 | 改前 | 改后 |
|---|---|---|
| `house-app.html` `.tools.toolbox>button::before` | 规则里仍带 `clip-path:none` | 删掉（`!important` 级别的残留清完，house-app 全文 `clip-path` 计数 0） |
| `.menu__cancel` | `border:0` 后又写 `border:1px`；昼主题另挂两条 `inset` 阴影补边 | 只留 1px `--line-2` + `--shadow-rest`；删昼块 `inset` 两条（「边就是 border」，不再补第二层） |
| `.menu--sheet` 行 | — | 复核：行高 56、左内距 16，行本身无圆角，靠 sheet 面板 r20 + `overflow:hidden` 裁（符合 §4.4 硬规则 2） |
| 故事书 Corner 卡 | 切角台阶（`--cut-corner-sm/md`）+ 「never 圆角/胶囊/圆」 | 重画为**半径档**（6 tag 20 ｜ 8 badge 24 ｜ 10 btn sm 32 ｜ 12 btn md 48 ｜ 14 btn lg 56 ｜ 16 card 72 ｜ 20 sheet 96）+ **同心反例**（16−8=8 vs 内层重复 16）；卡面文案同步改成 `r ≤ h/3` 口径 |
| `.line-edge` | 本色层 + `::before` 内缩面，两层 `clip-path` | 1px `--line-3` + `border-radius:var(--radius-16)`，面只铺一次 |
| `.edge-box`（1/2/4/5 档） | 同上两层 + 切角 | 轮廓改真 `border`（w1/w2/w4 + line-2/3/4/5）+ r16；`seat` 的面与 sheen 用 `border-radius:calc(16 − 2)` 贴边 |
| `.edge-sheen` | 切角死规则（页面已无引用） | 删除 |
| `.meta-label` / `.rule-label` / `.tag-pill` / `.ramp-tag` | 20 高、`clip-path:var(--cut-corner-sm)` | `border-radius:var(--radius-6)`（§4.4 第一行点名） |
| `.color-tweaks__chip` | 切角 + 同色 `::after` 内缩层 | r8，删 `::after` |

验收：`clip-path` 在 `storybook-ui.html` / `index.html` / `house-app.html` 均为 **0**（只剩正文里的一句说明文字）；`check-contrast` 0/0、`check-house` 0/0、`check-ui` **18 → 16**（`UI-17` 的两条 mono 20px 来自旧 Corner 卡的图注，已随卡一起消失）、`check-conformance` 1（`tweaks.html` 10px，并发线）。

素材：`preview/p2/r112-corner-line-day.png`、`r112-corner-line-night.png`。
