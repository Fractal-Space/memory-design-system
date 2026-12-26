# R204 · 底栏玻璃槽上沿内影收浅 · 工单

> 状态：**已落码（本线）** ｜ 日期：2026-12-22 ｜ 分支：`design-tweaks`
> 影响文件：`design-system/components.css`（`.tabbar .pillbar` 一条）、`design-system/spec/material-spec.md`、`design-system/spec/design-spec.md`
> 是否改码：**是**（用户「Tab bar 容器的内阴影可以更浅一些，现在有点太深了」）
> 上游：R194b（玻璃槽定稿）/ R198（chrome 实心面退役，槽成唯一实现）/ R201（撤下沿 `rim-light` 回光）
> 编号：R203 已被 Memory 线 `R203-memory-board-slab.md` 占用，本单领 R204

## 1. 一句话

底栏玻璃槽的上沿内影直接吃整档 `--rim-shade`（昼 α .26 / 夜 .40），7px 偏移 + 12px 模糊在 48% 半透面上把槽口压成一条灰带、左上圆角还糊出一团深斑。收到「5/9/−5 + 42% 混透明」后槽口只剩一道淡咬边，槽深改由半透面 + `line-1` 内环 + 这一道淡影三条通道合力读出。

## 2. 事实（实测）

| 位置 | 现值（改前） | 依据 |
| --- | --- | --- |
| `components.css` `.tabbar .pillbar` box-shadow 第二条 | `inset 0 7px 12px -7px var(--rim-shade)` | R194b 定稿 |
| `--rim-shade` 昼 / 夜 | `rgb(0 0 0 / 0.26)` / `rgb(0 0 0 / 0.40)` | `tokens.css:556/648`（实测 house 默认取 .26、`data-mode="night"` 取 .40） |
| 槽口亮度（house 375，dpr3，槽顶 2 行均值） | 昼 `(171,150,166)` → `(189,161,179)`；夜 `(63,49,71)` → `(44,29,47)` | 槽口与槽底面差过大，读成灰带 |

## 3. 施工（已落）

| # | 位置 | 改为 |
| --- | --- | --- |
| 1 | `components.css` `.tabbar .pillbar` | `inset 0 5px 9px -5px color-mix(in srgb,var(--rim-shade) 42%,transparent)`——偏移 −2px、模糊 −3px、有效 α 昼 **.109** / 夜 **.168** |
| 2 | 同段注释 ③ | 写清取值理由与被否的旧值（防止回滚时又贴回 `7/12/−7`） |
| 3 | `material-spec` §3.9 上沿内影行 + 实测行 | 同步新值；形态表 chrome 行残留的 `line-2` / `rim-light` 回光一并改成 `line-1` / 无回光（R198/R201 已废，该行漏改） |
| 4 | `design-spec:401` 三级轨配方 | 同步新值 |

未动：`tokens.css`（`--rim-shade` 是 §5.2 槽受光族共享键，不动值）、48%/60% 面、`line-1` 内环、`backdrop-filter`、滑块与字色。

## 4. 验收断言（实测）

| 量 | 现在 | 目标 | 怎么量 |
| --- | --- | --- | --- |
| computed box-shadow | `color(srgb 0 0 0 / .1092) 0 5px 9px -5px inset`（昼）/ `.168`（夜） | 与工单逐字相等 | `getComputedStyle(.tabbar .pillbar)` |
| 槽口亮度 | 昼 `(181,159,175)` / 夜 `(67,51,75)` | 比改前各亮一档（改前 `(171,150,166)` / `(63,49,71)`） | 同视口同裁切逐行均值 |
| 槽仍读得出 | 槽口仍暗于槽底 | 不出现「平的」 | 目视 + 行均值单调 |
| 改动范围 | 只影响 `.tabbar .pillbar` 上沿 | 滑块/字色/内环 0 变化 | 差分 bbox |

证据：`/tmp/fin_day.png`（改前上 / 改后下）、`/tmp/fin_night.png`。

## 5. 门禁

`node tools/preflight.mjs` → **11/11 PASS**（`components.css@257b4990`、`storybook-ui.html@ee3f4f80`）。

## 6. 不做

- 不改 `--rim-shade` token（其它材质共用 .26/.40 的槽暗边口径）。
- 不再加回下沿 `rim-light` 回光（R201 已撤，用户实测「底部白线」）。
- 不动面透明度 48%/60%，不动内环 `line-1`。

## 7. 待决 OPEN

| # | 问题 | 默认 |
| --- | --- | --- |
| OPEN-204-A | 42% 是靠观感量的，没有对比度门禁兜底；要不要给「槽口 vs 槽底」加一条最小 L\* 差断言（如 ≥2） | 暂不加，先看实机 |
| OPEN-204-B | 夜态 .168 在深底上几乎看不出（行均值仅 +4），是否需要夜态单独一档（如 50%） | 现按同一 42% 处理 |

## 8. 执行回执

- 执行时间：2026-12-22 01:2x
- 实际改动：与 §3 四条一致
- 门禁回执：11/11 PASS；`doc` 0 error / 0 warn
- 证据：`/tmp/fin_day.png`、`/tmp/fin_night.png`（裁切 `/tmp/ab_{old,new}_{day,night}.png`）
- 遗留：OPEN-204-A/B
- 断言变更：无（未动 `tools/check*.mjs`）
