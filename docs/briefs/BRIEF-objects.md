> **必读（2026-11-28）**：`DESIGN-UI.md` §1–§2 与 `TYPE-RULES.md`；颜色只来自 `tokens-ui.css`（21 键），组件字体只改 `components-ui.css`；交前跑 `node tools/check-conformance.mjs`。

# 委托 · Objects 章（§OBJECT 补档 + 03 Objects 信息结构）

> 给 Product Design。**只交文档，不改代码**：只动 `DESIGN.md` 的 §OBJECT（新增/修订），不碰 `storybook.html`、`sprites.json`、`tokens.css`、`components.css`、`memory_house_base.html`。代码落值由两位执行者按你的口径做。

## 为什么现在派

`storybook.html` 的 03 Objects 已经有五块（Cat / Lamp / Window / Frame / Character），但每块的 `spec-ref` 都在自证缺口：

- `Cat`：`§OBJECT has no cat family`
- `Lamp`：`§OBJECT has no 16×13 row; measured from memory_house_base.html`
- `Window` / `Frame` / `Character`：`§OBJECT · base measured`

`§OBJECT` 的档位表只有「小物 6×8 / 中物 16×12 / 大物 32×32 / 家具 34–148×26–136」，色族表七行里没有猫。结果是文档站反过来给代码做注释——"这个尺寸是从代码量出来的"，而不是"代码照这条定义画"。这一轮要反过来。

## 三组缺口（都已实测，不用再查）

**1. 档位表缺 4 行**
现有五件的逻辑尺寸：`cat 16×12`、`lamp 16×13`、`window 74×84`、`frame 24×30`、`character 24×38`。其中只有 cat 能落到「中物 16×12」；lamp 的 13 行、frame 的 24×30、character 的 24×38 在表里**无档可依**，window 74×84 只能勉强归「家具」但家具写的是 26–136 高。

请补档，或明确写「非档位件，按结构定尺寸」并给出判据——两种都行，但不能继续留空。

**2. 色族缺猫**
猫是姜黄（`C / c / A`），与「木作 c / C / a / A」同键。要么单列一行 `cat`，要么在木作行写「窗框桌柜与猫共用，猫必须 ≥3 阶且头身尾各一阶」。现在 storybook 只能写"没有这个族"。

**3. 状态与帧归谁**
lamp 有 lit/off 两态、cat 有呼吸 2 帧 + walk 2 帧、character 有呼吸 2 帧。§MOTION 已有「物件状态」与 §ANIM 已有帧表——请划一条线：**哪些必须写进 §OBJECT**（尺寸、结构分带、色阶数、压线位置），**哪些留在 §MOTION / §ANIM**（触发、时长、相位）。别让两处都写一半。

## 要交的四样

1. **§OBJECT 档位表**：补齐上述四件，每行仍是「逻辑像素 / 用在哪 / 色数 / 特征数」。
2. **§OBJECT 色族表**：`cat` 行（或木作行的共用规则）。
3. **新小节「四件的结构分带」**：每件 2–4 条横向结构带，逐条给「起止 y + 用哪一阶 + 交界处压线用哪阶」。示例口径：
   - lamp：灯罩（顶部 5 行 `A/Y`）→ 灯杆（中间 4 行 `a`）→ 底座（底 4 行 `A/a`），灯罩与灯杆交界压 1px `a`。
   - window：外框 / 玻璃 / 窗中框 / 窗台四带，要求 1× 下能读出"三层"。
   - frame：外圈木边 1–2 格 `C` + 内腔 `k`，内腔里那张"脸"最少几格。
   - cat：头 / 身 / 尾三带 + 耳与头交界压线，1× 下三秒能说出"趴着、头朝哪"。
4. **03 Objects 的信息结构**：五块（Cat / Lamp / Window / Frame / Character）各自固定四段——尺寸档 → 结构分带 → 状态 → 帧，并指名每段引用 §OBJECT / §MOTION / §ANIM 的哪一条。目标是执行者照着填，`spec-ref` 里不再出现 "measured"。

## 验收（我这边机器判）

- `grep -c "measured" storybook.html` 在 03 Objects 段（第 449–552 行）应为 0（现在是 4 处）。
- `DESIGN.md` 的 §OBJECT 表里能 grep 到 `16×13`、`74×84`、`24×30`、`24×38`、`cat`。
- 结构分带每条都带 y 数字；不出现"适度""自然""一点"这类不可判词。

## 不做

- 不改任何代码/样式/sprites。
- 不重画物件本身（形体由第 10 轮执行，`notes/house.md` 里有四条手法判据）。
- 不动 §CARDART 的 130×90 卡片档（那是 B 段的事）。
