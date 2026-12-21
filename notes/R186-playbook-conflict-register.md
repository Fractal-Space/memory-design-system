# R186 · Playbook（L0）口径冲突登记

> 状态：**待决策（只登记，未改码 / 未改文档）** ｜ 日期：2026-12-21 ｜ 分支：`design-tweaks`
> 影响文件：`docs/playbook/design-language.md` §3.2、`docs/playbook/design-system-standards.md` §8/§12（**均未动**）
> 是否改码：**否** ｜ 上游：R184（线三身份已验收）· R182（token 语义层已验收）
> 立单依据：开工 SOP「有冲突先记工单，不直接改码」；`design-system-standards` §11「规范变更必须同批改门禁断言」

## 0. 复制即用 prompt

```text
【流转】助手起草 → designer 拍板 → 改文档 + 同批改门禁注释，一次提交。

在 /Users/d502/Desktop/apg/roomful（macOS，Bash，分支 design-tweaks）处理 notes/R186-playbook-conflict-register.md。
只改 docs/playbook/*.md 的表述与 tools/check-*.mjs 的注释口径；不改 tokens.css / components.css / 任何页面。
逐条按 C1→C3 确认，每条给出「采用哪一侧口径」再动笔。不 commit、不 push、不建子 agent。
```

## 1. 一句话

三份 playbook 读毕，方向与仓内实现**一致**；但文档层有 **3 处口径漂移**，其中 C1 会直接误导施工（照字面执行会推翻 R184 刚验收的线口径），需 designer 拍板后与门禁同批修。

## 2. 冲突事实（2026-12-21 实测）

### C1 · 线的档位：playbook 说只用 `line-1`，材质规范说分三档（**P1，会误导施工**）

| 出处 | 原文 | 指向 |
| --- | --- | --- |
| `design-language.md` §3.2 通道表（第 67 行） | 「C 线 ｜ **只用 `line-1`** ｜ 分隔，不表达高度」 | 线只有 30% 一档 |
| `design-language.md` §3.3 四问表 | 线的取值依据「**线色梯度** + 既定厚度」 | 线有多档 |
| `material-spec.md` §2.0 三通道表（第 75 行） | 「C 线（分隔）｜**`line-1/2/3`** ｜ 只做分隔与最小边界，不表达高度」 | 线有三档可选 |
| `material-spec.md` §2.1d | 缝 `line-1`(30%) / 框 `line-2`(60%) / 标记 `line-3`(90%+紫) | 线有三身份 |

- **定性：转写笔误，不是设计分歧。** `design-language` 抄的是 `material-spec` §2.0 那句「只分隔、不表达高度」，但把「`line-1/2/3`」错抄成「只用 `line-1`」，多加了档位限定；§3.3 又保留了「线色梯度」的原文，于是同一份文档内自相矛盾。三档口径在 `material-spec` 侧从未变过（§2.1d 是 R184 刚验收的版本）。
- 后果：新执行者照 §3.2 字面施工，会把所有**框**降成 30%，与 R184「框只有 60%、`line-3` 是状态色不是结构色」的已验收机检口径直接冲突；照 §3.3 施工则不会。同一份文档里两条规则指向相反动作。
- 判断：§3.2 是「通道优先级」表，本来只想说「线不表达高度，且分隔用最轻一档」，被写成了绝对档位。

### C2 · 语义色键数量：三处数字并存（**P2，口径歧义**）

| 出处 | 数字 | 实际含义 |
| --- | --- | --- |
| `design-system-standards.md` §12 迁移表 | 「21 个语义键」 | 实为文档站**角色表 21 行**（`check-ui` UI-08 断言 `roles === 21`） |
| `tools/check-contrast.mjs:76` | 封顶 **33** 键 | `tokens.css` 语义色键计数（R182 补角色后从 26 重算） |
| `tools/check-ui.mjs:82` | 应有 **39** 键 | `tokens-ui.css` 语义色键计数 |

- 三个数都对，但名字都叫「语义键」。**旧口径「26 键封顶」已作废**（R182 补 `scrim/thumb/selected×3/action-strong·soft·soft-hover/text-on-strong·soft` 后实测 33），此前口头/笔记里流传的 26 已过期。
- 后果：引用「语义色键封顶多少」时无法自证，容易按 26 误判超标。

### C3 · 门禁清单条目数：文档 9 项，实际 11 项（**P3，清单漂移**）

| 出处 | 列出 | 实际 `preflight` |
| --- | --- | --- |
| `design-system-standards.md` §8 | conformance / ui / contrast / doc / house / fonts / radius / single-source / elevation = **9** | **11**（多 `sync` 产物新鲜度、`workbench` 三栏断言） |

- §8 已写「按项目裁剪」，属可接受宽松表述；但漏掉的正好是工程闭环最关键的两项（产物新鲜度、工作台结构），与本文档「生成物进流水线」的主张不匹配。

## 3. 建议改法（等拍板，勿直接改）

| 条 | 建议动作 | 影响 |
| --- | --- | --- |
| C1 | 把 §3.2「C 线」一行改回「`line-1/2/3`，只做分隔与最小边界，不表达高度；档位分工见 `material-spec §2.1d`」；§3.3 的「线色梯度」不动 | 纯表述回归原文，与 R184 门禁一致，不动断言 |
| C2 | §12 把「21 个语义键」改成「语义键数量按项目自定（本项目 `tokens.css` 33 / `tokens-ui.css` 39 / 角色表 21 行，三者为不同口径）」；`check-contrast.mjs` 注释同步去掉「26 键」历史值 | 纯注释与表述，不动断言 |
| C3 | §8 清单补 `sync`、`workbench` 两项，并把「按项目裁剪」保留为限定语 | 纯表述 |

## 4. 可测断言（改完自检）

1. `docs/playbook/design-language.md` 内「只用 `line-1`」不再以绝对档位形式出现（grep `只用 \`--*line-1\`` 命中 0）。
2. `design-language.md` §3.2 的 C 线取值与 `material-spec.md:75` 逐字一致（`line-1/2/3`）。
2. 三份 playbook 中出现的数字（33 / 39 / 21）各自带口径说明，无孤立数字。
3. `node tools/preflight.mjs` 仍 11/11 PASS，指纹除 docs 外不变（文档不进指纹，预期零变化）。

## 5. 不做清单

- 不改 `tokens.css` / `components.css` / 任何页面 —— 本单纯 L0 表述层。
- 不调整 `check-contrast` 33 封顶与 `check-ui` 39 应有数 —— 数值由 R182 实测决定，非本单范围。
- 不在本单合并 R178 v8（影分档）与 R176 P2 待拍板项。

## 6. 回执模板

```text
R186 回执 · <日期>
C1 <采用哪侧口径> / C2 <三数是否加口径说明> / C3 <清单是否补两项>
改动文件：<list>
门禁：preflight 11/11 PASS（指纹 <...>）
未决：<...>
```
