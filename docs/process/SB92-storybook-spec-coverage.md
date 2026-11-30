# SB92 · 规范全覆盖：Light / Material / line-5

> 2026-11-29 16:50 · `storybook-ui.html` · 把 `DESIGN-UI.md` 里仍无可视样本的 §5.2 光角色、§6 材质图层，以及 §5.1 的 `line-5` 座圈补进 Storybook。

## 一、盘点结论

- §5.1 Line：`line-2 / line-3 / line-4` 已在 Line + Stroke 样本中；`line-5` 只在 token 标签里，没有环。
- §5.2 Light：7 个受光角色没有独立卡；Button / Stroke 只顺带出现 sheen / bevel，读不出“光不是线”。
- §6 Material：没有独立卡；Hint 只露一格玻璃，四档 surface、alpha、blur、`--tex-glass`、无模糊降级都没有同屏对照。
- §8 Top nav：页面 live 顶栏本身就是样本，不另做卡。
- §5.3–5.6、§9 是行为规则，不硬做成卡；用本交接记录其归属。

## 二、改动

- 新增 `#light`（Ground，`span-12`）：Well / Face / Action / Rail / Hover 五个面，覆盖 `--rim-light`、`--rim-shade`、`--bevel-light`、`--bevel-shade`、`--sheen-strong`、`--sheen-soft`、`--sheen`；全部只用 token，不写白/黑。
- 新增 `#material`（Ground，`span-12`）：四档 surface（chrome-surround / default / overlay / sunken）+ glass 与无模糊降级并排。glass 用 `--alpha-chrome`、`--blur-chrome`、`--tex-glass`；降级面用 `--color-surface-overlay` + 2px `--line-2`。
- Line 卡的 `#edge-states` 补第 5 格：`w2 + line-5 · toggle seat`；用 `--line-5` 做 2px 环，内面为 action 60% + violet-700，保留 rim/sheen。
- `PREVIEW_SOURCE` 增加 `light:['#light-states']`、`material:['#material-states']`；TOC 从 `.bento > .card` 自动得到 29 张。
- Ground 计数：新增卡后为 10；SB93 把 `line` 移进 Parts 后运行时为 9；Parts 11、Assembly 9。

## 三、自检

- **层级**：Ground 章节头 > 卡片章节 > 卡片正文；Light / Material 与 Line / Motion / Opacity 同属 L1/L2 卡。
- **padding**：新卡沿用卡内 `--space-*`，glass 面板 `--space-16`；没有写死 px。
- **移动端**：`≤560` Light 5→2 列，Material surfaces 4→2、glass 对照 2→1；Line / Stroke 5→2。
- **多语言**：Light / Material 均有英文 Use/Never 与中文“用于/禁止”；token 标签保持原文。
- **静态检查**：29 个 `<article>` / 29 个 `</article>`，3 个 `<section>` / 3 个 `</section>`，无重复 id；6 段 inline JS `node --check` 全过。

## 四、验收状态

- 未启动 / 接管 Chrome、Safari；没有动态截图。1440 / 1024 / 390 的实际视觉需用户手动刷新复核。
- 快照：`archive/storybook-ui-2026-11-29-1655-light-material.html`（SHA1 `18ff5c1b`）。

## 五、下一位不要回退

> Light 是独立卡，不并回 Line / Stroke；Material 的四档 surface 与 glass 降级必须同屏。`line-5` 是座圈，不能当普通灰框；TOC 现在 29 张；SB93 后 Ground 运行时计数是 9，另有动态同步。
