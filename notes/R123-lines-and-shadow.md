# R123 · 线收敛 + 影减重（提案 B 已落码 97→58；提案 A 影阶梯待拍板）

> 编号：R123 ｜ 状态：**待决 · 建议 A2** ｜ 日期：2026-12-20 ｜ 分支：`design-tweaks`

日期 2026-12-20 · 分支 design-tweaks · 对象 `storybook-ui.html` / `index.html` / `tokens.css` / `material-spec.md`

> 状态：为了拿到真实数值，做过一轮实验（改 tokens + 加一段页面补丁），**已全部回滚**：`tokens.css` 与改前逐字一致，两页的补丁块已删除，`grep 线收敛` = 0。截图留在 `/tmp`，可直接看效果。

## 一、现状测量（1440×900、昼、dpr1、整页）

| 指标 | 实测 |
| --- | --- |
| 带可见 `border` 的元素 | **97** 个 |
| 带 `box-shadow` 的元素 | **52** 个 |
| 同时「线 + 影」 | 1 个（`.nav-help`） |
| 线的构成 | `.say--hard` 通栏线 **31**、卡内 Tokens/Code 按钮 1px 边 **49**、`.chapter-subhead` **9**、`.tabs/menu-variant` 3、其它 5 |

影的现值（太重的地方）：

| 位置 | 现值 | 观感 |
| --- | --- | --- |
| 昼卡 `--shadow-card` | `0 1px 2px ink 8%` + `0 6px 18px ink 10%` | 两层近影叠在一起，卡边发灰、发脏 |
| 夜卡 `--shadow-card` | `0 0 0 1px line-2(62%)` + `0 1px 2px 8%` | 一条 62% 硬框 + 影，就是「又线又影」 |
| 昼浮起 `--shadow-raised` | `0 2px 6px 14%` | 半径小、浓度高，像贴了张灰纸 |

**规范层的根因**：现行 `material-spec.md` 的 E1（贴条件）与 E3（浮起）都写成「影 **+ 1px line**」，E2 夜值也是「line-2 + rest」。组件照做，于是每一层都带线。

## 二、提案 A：昼靠影、夜靠线（推荐）

一条规则替代「影 + 线」双写：**亮底用影不画线，暗底画线不用影。**

| token | 现值（昼/夜） | 改为（昼/夜） |
| --- | --- | --- |
| `--shadow-rest` | 10% / 8% | **7% / 6%** |
| `--shadow-raised` | `0 2px 6px` 14% / `0 2px 8px` 12% | **`0 2px 12px` 10% / `0 2px 12px` 9%**（半径翻倍、浓度降三成） |
| `--shadow-card` | `8% + 10%` / `line-2 + rest` | **`0 1px 2px` 6% + `0 16px 40px` 5%** / **`0 0 0 1px` border-subtle **45%**（无影）** |

配套改规范：E1 / E3 去掉「+ 1px line」，只留影；E2 夜值改「45% 细线、无影」；E0′ 围合容器仍只走 1px，不接影。

**两个可选口径**（实验都跑过，截图对比）：
- A1 纯柔影、无环：最干净，但白卡在白页上边界偏柔，100% 视图下要凑近看。
- A2 柔影 + 28% 极弱内环：边界清楚一档，仍不构成「框」。**建议 A2**，用 `--line-1`（28%），不要回到 line-2 的 62%。

## 三、提案 B：线收敛四步（按数量排）

| # | 位置 | 现在 | 改为 | 减少 |
| --- | --- | --- | --- | --- |
| 1 | `.bento .card .say--hard` | 每条 NEVER 上一根 656px 通栏细线 | 去线；`margin-top` 6px + 琥珀 NEVER 标签认行 | −31 |
| 2 | `.bento .card-copy > button` | 白底 + 1px `line-3`、直角 | 去边；`sunken` 底 + `--radius-10`；hover 换 `overlay` | −49（同时闭 R121 #5） |
| 3 | `.chapter-subhead` | 每节一根通栏线 | 去线；靠 40px 间距分节 | −9 |
| 4 | `.topnav .nav-help` | 1px 边 + `--shadow-raised` | 去边，只留影（E3） | −1，且「线+影」归零 |

合计：**97 → 7 条**（实测；剩 7 条是 `field` 2px、`plate`、`material-fallback`、色板样本等真正的控件框）。

## 四、把「线的预算」写进规范（新增 §2.1）

| 规则 | 数值 |
| --- | --- |
| 线只做三件事 | 围合控件 / 画轨道 / 划表格行 |
| 一张卡内分隔线 | ≤1 条；警示行不画线 |
| 章节之间 | 不画通栏线，间距 ≥40 |
| 高 <32px 的控件 | 不画边，用 `sunken`/`overlay` 底 + `--edge-inner` |
| 可见 `border` 密度 | 每 1000px 页高 ≤6 条 |
| 线与影 | 同一元素二选一，禁叠加 |

## 五、验收

1. 三张对照图（实验产物，回滚后代码仍是现状）：
   - 改前：`/tmp/r122_before_card.png`
   - 昼（A1 柔影）：`/tmp/r122_day_final.png`
   - 夜（只线）：`/tmp/r122_night_final.png`
   - A/B（28% 极弱环 vs 无环）：`/tmp/r122_AB.png`
2. 门禁：`check-contrast` 26 键夜昼成对不受影响；`check-ui` 0 error；`check-conformance` 目前 4 error 全部来自仓库根的临时探针 `_probe2.html`（14:01 生成，未引 tokens/components），清掉即可回绿——与本次无关。
3. 不新增 token；只有 `--shadow-*` 三行数值变化 + 四条页面选择器。

## 六、施工顺序

A（tokens 三行）→ B1/B3（通栏线）→ B2（卡内按钮，顺带闭 R121 #5）→ B4（nav-help）→ 规范 §2/§2.1 → 双写 `index.html`。
