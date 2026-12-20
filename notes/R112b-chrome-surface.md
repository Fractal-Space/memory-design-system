# R112b · 施工单：Chrome 表面重定义（Day 翻白）+ 五键合规改名

> 编号：R112b ｜ 状态：**已落码** ｜ 日期：2026-12-20 ｜ 分支：`design-tweaks`

> 编号唯一化：**R112b**（原始编号 R112 同日有 2 份；同组：R112a-containers-radius.md）。索引见 `notes/INDEX.md`。

> 状态：**待执行，本文不改代码。** 本文件同时充当 §2 要求的新色键提案。
> 日期：2026-12-20 · 分支 `design-tweaks` · 上游：`DESIGN-RULES.md` §2/§3/§6/§8、D11。
> 关系：**取代** `R110-home-shell.md` 的 H1/H2/H4 键定义；`R111-floor-pool.md` 不动（只碰画面层，不涉 token）。

## 0.0 复制即用 prompt

```text
在 /Users/d502/Desktop/apg/roomful（macOS，Bash，分支 design-tweaks）执行 notes/R112-chrome-surface.md。

先读：DESIGN-RULES.md、本文件、notes/R110-home-shell.md（被取代的键）。

按 P1 → P2 → P3 走，P1 必须零视觉差，P2 才变脸，中间不许合并成一次提交式改法。

硬规则：
- 只改 design-system/tokens.css、design-system/components.css、house-app.html、daily/2026-12-20.md。
- 禁改 tools/（另一条线在动）、design-system/icons.js、assets/、preview/（只增图）。
- 禁裸 hex / rgb() / rgba() 写进任何消费处；color-mix 只允许出现在 tokens.css 的 L2 定义里。
- 不 commit、不 push、不建子 agent（COLLAB §0.2）；不操控用户浏览器。
- 每阶段跑门禁 + 出昼夜双图，写回执。
```

## 1. 一句话

把 5 个不合规的 chrome 键重定义成 5 个合规键（昼亮 / 夜暗），顺带解掉 Day 底栏黑条：**底栏是常驻导航，跟页面模式；不是压在插画上的暗玻璃。**

## 2. 提案（§2 末条要求：角色 / 数值依据 / 落点）

### 2.1 为什么要改

现工作树里 5 个键不合 `DESIGN-RULES.md`：

| 现键 | 问题 | 依据 |
| --- | --- | --- |
| `--color-surface-chrome` | 命名不在 `--color-chrome-*` 组内 | §2 组名表 |
| `--color-line-chrome` | 值 `rgb(255 255 255 / .10)` = **裸 rgb 新字面量** | §8 红线 |
| `--color-accent-chrome` | 与 `action-primary` 语义重复，造成同屏两种紫 | 实测 |
| `--color-text-on-chrome` | 命名不在组内 | §2 |
| `--color-surface-chrome-raised` | 把 alpha 编进色值，绕过 `--alpha-chrome*` | §6 |

### 2.2 新键表（5 个，全部在 `tokens.css` 定义，消费处只读键）

| 键 | 夜 | 昼 | 角色 |
| --- | --- | --- | --- |
| `--color-chrome-surface` | `color-mix(in srgb, var(--color-ink-900) 88%, transparent)` | `color-mix(in srgb, var(--color-neutral-0) 92%, transparent)` | 覆盖件表面：底栏轨 / 工具条 / 气泡 |
| `--color-chrome-line` | `color-mix(in srgb, var(--color-sand-50) 10%, transparent)` | `var(--line-card)` | 面上 1px 内描边 |
| `--color-chrome-text` | `var(--color-sand-200)` | `var(--color-text-primary)` | 面上的字与图标 |
| `--color-chrome-hover` | `color-mix(in srgb, var(--color-sand-200) 12%, transparent)` | `color-mix(in srgb, var(--color-ink-800) 8%, transparent)` | hover 面 |
| `--color-chrome-selected` | `color-mix(in srgb, var(--color-violet-300) 22%, transparent)` | `color-mix(in srgb, var(--color-action-primary) 12%, transparent)` | 选中面（非 thumb） |

- 这两个混色只写在 `tokens.css` 里；`components.css` / `house-app.html` 一律 `var(--color-chrome-*)`，不再自己 `color-mix`。
- **`--color-accent-chrome` 删除**：选中 thumb 直接用 `--color-action-primary` + `--color-text-on-action`（白 on `#5036A9` = **8.6:1**）。加号与选中态从此同一支紫。
- **home 指示条不加键**：`.home` 继续用 `--color-chrome-status`。它现在"消失"是因为 Day 铺了黑幕；幕撤掉后 `ink-800` 压粉地毯 **5.6:1**，本来就对。
- 落点：`tokens.css` 基块（夜值）+ `[data-mode='day']` 块（昼值），各 5 行，与既有 `--color-chrome-status / -island / -surround` 相邻。

## 3. P1 · 纯改名 + 去裸字面量（**零视觉差**）

### 3.1 改什么

1. `tokens.css` 删除 `--color-surface-chrome` / `-surface-chrome-raised` / `--color-line-chrome` / `--color-accent-chrome` / `--color-text-on-chrome`，按 §2.2 新增 5 键（**先按现值等义写**：昼=夜=暗玻璃，先不加昼值）。
2. 替换全部消费点（共 15 处，逐条核对，不许漏）：

| 文件 | 行 | 原键 → 新键 |
| --- | --- | --- |
| `components.css` | 309 | `surface-chrome-raised` → `chrome-surface` |
| | 310 | `line-chrome` → `chrome-line` |
| | 314 | `accent-chrome` → `action-primary` |
| | 315 | `text-on-chrome 74% mix` → `chrome-text`（去掉 mix） |
| | 316 | `ink-900` → `text-on-action` |
| `house-app.html` | 48 | `surface-chrome-raised` → `chrome-surface` |
| | 49 | `line-chrome` → `chrome-line` |
| | 52 | `text-on-chrome` → `chrome-text` |
| | 80 | `surface-chrome-raised` → `chrome-surface` |
| | 84 | `line-chrome` → `chrome-line` |
| | 119 | `text-on-chrome` → `chrome-text` |
| | 121 | `color-mix(text-on-chrome 12%)` → `chrome-hover` |
| | 124 | `accent-chrome` → `action-primary` |
| | 126 | `color-mix(accent-chrome 22%)` → `chrome-selected` |
| | 127 | `border-color:accent-chrome` → `action-primary` |
| | 129 | `color-mix(text-on-chrome 58%)` → `chrome-text` + `opacity:.58` |

### 3.2 断言（这一步不许有视觉变化）

- 昼夜各出一张 376×812，和 `preview/p2/r110-verify-day.png` / `-night.png` 逐像素比：**最大 Δ ≤ 2**（抗锯齿容差）。
- 若 Δ > 2，就地回滚这一步，别继续 P2。
- `grep -rn "surface-chrome\|line-chrome\|accent-chrome\|text-on-chrome" design-system house-app.html` 必须为空。

## 4. P2 · 值翻转（这一步才变脸）

### 4.1 底栏（`.tabbar .pillbar[data-surface="chrome"]`）

`--color-chrome-surface` 加昼值 = 白 92%。配合 `--blur-chrome-raised`(10px) + `--sat-chrome`。撤掉 `.tabbar .pillbar__thumb{background:var(--color-action-secondary)}` 的覆盖，直接吃 `--color-action-primary`。

### 4.2 Day 撤幕

`house-app.html:114–118` 的 `.tabscrim` 只在夜态出现：

```css
.tabscrim{display:none}
:root[data-mode='night'] .tabscrim{display:block}
```

高度 `--size-scrim` 132 与三段停点**不动**，夜态原样。

### 4.3 工具条与气泡同族

`.toolbox`（`:67–90`）与 `.bubble`（`:41–50`）已经引用 `chrome-surface` / `chrome-line` / `chrome-text`，P1 改名后自动跟模式走，P2 只需要：

- 工具条 hover 面换 `--color-chrome-hover`，选中面换 `--color-chrome-selected`（P1 已换，确认昼值可读）。
- 气泡圆角与 `max-width` 按 R110 H3 保留（`--radius-12`、`min(320px, calc(100% - var(--space-32)*2))`）。

### 4.4 `.home` 不动

不改 `--color-chrome-status`，不改 `.home`。撤幕即自动恢复。**回执里要贴 y=810 的昼夜采样证明。**

## 5. 验收（数字说话）

| 量 | 改前 | 改后（Day） | 改后（Night） |
| --- | --- | --- | --- |
| 胶囊轨（x200,y760） | `21,18,29` | ≈ `249,249,250`（白 92% 叠地毯） | `16,15,27`（**Δ=0**） |
| 底栏区衬底（x10,y790） | `41,45,79` | 地毯原色（无幕，Δ 与 y=660 ≤ 6） | 不变 |
| memory 字对轨 | 8.8:1 | `#545159` on 白 **7.78:1** | 不变 |
| 选中字对 thumb | 9:1 | 白 on `#5036A9` **8.6:1** | 8.6:1 |
| home 指示条（y=810） | 夜 `240,234,220` / 昼 `32,35,62`（消失） | 昼 `ink-800` 压地毯 **5.6:1** | `240,234,220` |
| 工具条外框 | 56×175 暗玻璃 | 56×175 白玻璃 | 同改前 |
| 夜间整帧 | — | — | **与改前逐像素 Δ ≤ 2** |

## 6. 门禁

```bash
node tools/check-contrast.mjs   # 25 键 0 / 0（不改 tools，chrome 三对用脚本手算写回执）
node tools/check-house.mjs      # 0 / 0
node tools/check-ui.mjs         # ≤18，不新增
node tools/check-conformance.mjs# 0 error（DESIGN-RULES §10 要求）
node tools/preflight.mjs        # 既有 FAIL 不增项
node tools/changelog.mjs "R112：Chrome 表面昼夜化，Day 底栏翻白"
```

## 7. 证据

- `preview/p2/r112-p1-day.png` / `-night.png`（P1 零视觉差证明）
- `preview/p2/r112-p2-day.png` / `-night.png`（P2 变脸后）
- 同框：`r112-day-triptych.png` = Home / Memory / Me 三页在 Day 下的底栏一致
- 采样表贴回执：轨 / 衬底 / 选中字 / home 条四处 RGB

## 8. 不做

- 不改底栏几何：64 高、24 内距、`--size-home-area:34`、`--size-scrim:132`。
- 不改加号（r14 / `action-primary` / `shadow-raised`）。
- 不改 `.page-scrim`（Memory/Me 的紫雾，白纸上成立）。
- 不改画面层任何像素（R111 的事）。
- 不改 `tools/`（另一条线在动）；不新增 `check-contrast` 配对。

## 9. 待决

| # | 问题 | 默认 |
| --- | --- | --- |
| OPEN-6 | 覆盖件恒暗（A）还是跟模式（B） | **B**（本轮已按 B 定，A 作废） |
| OPEN-17 | 工具条在 Day 是否也白（本单按"同族同模式"= 白） | 白；若真机太飘，回退开关：`.toolbox{--color-chrome-surface: <暗值>}` |
| OPEN-18 | 气泡在 Day 白面是否太亮 | 先白，看真机 |
| OPEN-19 | chrome 三对是否进 `check-contrast` | 下一轮 P4 统一加，本单手算 |

编号：`R110` 两份冲突（home-shell / day-white），本单排 **R112**；`R111` 为地板杂光，不受影响。
