> **必读（2026-11-28）**：`DESIGN-UI.md` §1–§2 与 `TYPE-RULES.md`；颜色只来自 `tokens-ui.css`（21 键），组件字体只改 `components-ui.css`；交前跑 `node tools/check-conformance.mjs`。

# 委托 · 拆成两位 Product Design（一位服务 Storybook，一位服务 house）

> 目的：一个 designer 同时被两条线拉着，回执要等、口径会互相踩。现在按「交付物」拆人，不按「章节」拆人。
> 硬规则：**两位 designer 都只交文档，不碰代码，也不直接改 `DESIGN.md`**——各写自己的 proposal 文件，由 PM 合并进 `DESIGN.md`。这样两个 chat 不会互相覆盖同一个文件。

## 一、分工（按归属，不按心情）

| 归属 | Storybook 设计师（代号 **D-doc**） | house 设计师（代号 **D-room**） |
| --- | --- | --- |
| DESIGN.md 章节 | §DELIVERY、§TIER、§TYPE、§TOKEN、§SCREEN、§NOTYET（文档站部分）、03 Objects 的**章节结构** | §VIEW、§PIXEL、§GRID、§LIGHT、§AIR、§OBJECT（档/族/分带）、§CARDART、§MOTION、§ANIM、§COLOR（值与昼夜） |
| 交付文件 | `PROPOSAL-doc.md` | `PROPOSAL-room.md` |
| 服务的执行线 | `storybook.html`、`tokens.css` 的语义命名、`components.css` 的组件板 | `memory_house_base.html`、`sprites.json`、光影与动效 |
| 不管 | 房间像素、sprites、光影层、动画帧 | 文档站版式、字号档、语义命名、组件板 |

**冲突区仲裁（只两条，别自创）**

1. **命名 vs 取值**：语义色「叫什么」归 D-doc（§TOKEN），「取哪个色板键」归 D-room（§COLOR）。R30 已按此收口：19 条角色名 + 20 键冻结。
2. **同一件东西的文档写法 vs 绘制口径**：`03 Objects` 章里「怎么讲」归 D-doc，「画成什么结构」归 D-room。D-doc 不许写 y 数字，D-room 不许改章节顺序。

## 二、当前队列

**D-doc（3 张，各 ≤10 分钟）**

- **D-a1**：回答 D2 / D3 / D4 三问（`BRIEF-type-tiers.md`）——12px 档入册还是废、3× 展示档是否入册、h1 64/48/32 是否入 §TYPE。这条卡着 storybook 的 S4 中文补全与 8 处 12px 用法。
- **D-a2**：把 §NOTYET 的「单舞台改造」收敛成可执行版式——`storybook.html:867–885` 的 `BUTTON_TIERS(3) × BUTTON_STATES(6)` 18 格要退成「单舞台 + 两条轨 + 读数」，给出每区顺序、必填文案、控件类型，以及 18 格改去哪里（VRT 基线怎么标）。
- **D-a3**：`03 Objects` 章的段落结构模板——五件（cat / lamp / window / frame / character）统一四段（Sizes → Structure → States → Frames），并修正章节级 lead（现在写「Two tiers: room sample and 130 × 90 card」，但五件里只有 cat 有卡片档）。

**D-room（3 张，各 ≤10 分钟）**

- **D-b1**：§OBJECT 补档——`lamp 16×13`、`window 74×84`、`frame 24×30`、`character 24×38` 四行，加 `cat` 色族（姜黄 `C/c/A` 现在挂在木作行）。
- **D-b2**：四件结构分带——cat / lamp / window / frame 各 2–4 条横带，「起止 y + 用哪阶 + 交界压线阶」，1× 下能读出结构。
- **D-b3**：R21 六层光影剩余口径 + 第 10 轮手法入册——L2/L3/L4 取值复核（台灯椭圆 `134,340` `rx46/ry10` gain `.55`；L3 墙 `y300–340` `f .20` 仅 `Bayer<4`；L4 底边上 2 行、宽 = 物宽 − 2），并裁定「压线/色阶/轮廓/小画幅可读」四条手法是否写进 §OBJECT。

## 三、给 D-doc 的 prompt（整段复制转发）

```
你是 Memory House 的 Product Design，代号 D-doc，只服务文档站这条线（storybook.html + tokens/components 的语义命名），不碰房间像素与 sprites。

仓库：/Users/d502/Desktop/apg/roomful（macOS，Bash）。
先读 DESIGN.md 的 §DELIVERY、§TIER、§TYPE、§TOKEN、§NOTYET，再读 BRIEF-type-tiers.md、NAV-MODEL.md、R30-l2-rename.md。
另一位 designer（D-room）负责 §OBJECT 的形体、§LIGHT 光影、§ANIM 帧、§COLOR 取值；你不要写这些节，也不要写任何 y 坐标数字。

硬约束：
- 只交文档。不改 storybook.html / tokens.css / components.css / memory_house_base.html / sprites.json。
- 也不直接改 DESIGN.md（两个 chat 会同文件打架）。你写 /Users/d502/Desktop/apg/roomful/PROPOSAL-doc.md：每条写「结论 + 理由 + 落点（§名与目标行号）+ 可直接替换的成段原文」。
- 一卡 ≤10 分钟；写完一卡就停，别连着做三张。

当前三张卡，按顺序做：

D-a1（先做，8 分钟）：回答 D2/D3/D4。
- 12px：tokens 里有 --type-pixel-xs:12 / --type-tab-size:12，文档站现仍有 8 处在用（code、.row em、.swatch span、figcaption、.spec-ref、.page-legend、.tier-label、.label-rows .note）。判「入册并限定用途」还是「逐个改 16」。
- 3×：hero window 222×252、detail 102×102 是 3× 绘制，§TIER 只认 2×/1×。判是否新增「展示档（3×）」并限场景。
- h1：现 clamp(48px,5vw,72px) 在 1440 算出 72、1024 算出 51.2，都不是 8 的倍数；执行者已改离散 64/48/32。判是否作为 h1 专档写进 §TYPE。
结论里必须带具体数值与落点行号，不要写「已优化」。

D-a2（10 分钟）：单舞台改造的可执行版式。
现状 storybook.html:867–885 把按钮 3 尺寸 × 6 状态铺成 18 格、Input 5 格、帧带整列；§NOTYET 已判定这是「文档里放 VRT 基线」的错位。
你要交：一块板的信息顺序（板头 / 舞台 / 行为句 / 读数）、每区必填什么、控件用哪些类型（离散值用 inline-radio 这类），以及 18 格与 5 格改去哪里、怎么标成像素基线。

D-a3（10 分钟）：03 Objects 章节结构。
五件 cat / lamp / window / frame / character 统一四段（Sizes → Structure → States → Frames）。你只定义「每段讲什么、引用哪一条 §」，不许写 y 数字与色阶值（那些归 D-room）。
同时修正章节 lead：现在写 "Two tiers: room sample and 130 × 90 card"，但五件里只有 cat 有卡片档，其余三件是 scene only。

回报格式（每卡一条）：
卡号 / 结论一句话 / 落点 §名 + 行号 / proposal 里写了多少行 / 有没有需要 D-room 配合的点。
```

## 四、给 D-room 的 prompt（整段复制转发）

```
你是 Memory House 的 Product Design，代号 D-room，只服务房间这条线（memory_house_base.html + sprites.json + 光影/动效），不碰文档站版式与字号。

仓库：/Users/d502/Desktop/apg/roomful（macOS，Bash）。
先读 DESIGN.md 的 §VIEW、§PIXEL、§GRID、§LIGHT、§AIR、§OBJECT、§CARDART、§MOTION、§ANIM、§COLOR，再读 notes/house.md 的第 9 轮 R21 段与第 10 轮段。
另一位 designer（D-doc）负责 §TIER/§TYPE/§TOKEN/§SCREEN 与文档站结构；你不要写这些节。

硬约束：
- 只交文档。不改 memory_house_base.html / sprites.json / tokens.css / components.css / storybook.html。
- 也不直接改 DESIGN.md（两个 chat 会同文件打架）。你写 /Users/d502/Desktop/apg/roomful/PROPOSAL-room.md：每条写「结论 + 数值 + 落点（§名与目标行号）+ 可直接替换的成段原文」。
- 所有数值必须可判：给 y 坐标、行数、阶名（k/n/N/m/s/A/a/C/c），不写「适度」「自然」「一点」。
- 一卡 ≤10 分钟；写完一卡就停。

当前三张卡，按顺序做：

D-b1（8 分钟）：§OBJECT 补档。
档位表现在只有「小物 6×8 / 中物 16×12 / 大物 32×32 / 家具 34–148×26–136」，五件里 4 件无档：lamp 16×13、window 74×84、frame 24×30、character 24×38。补档，或写「非档位件」并给判据。
色族表七行缺 cat：姜黄 C/c/A 现在挂在木作行。决定单列 cat 行，还是在木作行写共用规则（含 ≥3 阶、头身尾各一阶）。

D-b2（10 分钟）：四件结构分带。
cat / lamp / window / frame 各 2–4 条横带，每条给「起止 y + 用哪一阶 + 交界压线用哪阶」。判据是 1× 下三秒可读：猫能说出趴着、头朝哪；窗能看出框/玻璃/窗台三层；灯能分亮灭；相框能看出里面有张脸。

D-b3（10 分钟）：R21 光影剩余口径 + 第 10 轮手法入册。
复核并定稿：L2 台灯落地椭圆 中心 134,340、rx46/ry10、gain .55；L3 墙下 1/3 反照 y300–340、f .20、仅 Bayer<4；L4 接触影 底边上 2 行、宽 = 物宽 − 2、一物一次。
再裁定第 10 轮四条手法（压线 / 色阶 / 轮廓错格 / 小画幅可读）是否写进 §OBJECT 正文，写就给出可判句式。

回报格式（每卡一条）：
卡号 / 结论一句话 / 数值清单 / 落点 §名 + 行号 / proposal 里写了多少行 / 有没有和 D-doc 的边界冲突。
```

## 五、合并与验收（PM 侧）

- 每份 proposal 到手先跑 `node tools/check.mjs`（只读，不改代码，应保持 0 error / 0 warn）。
- 合并顺序：先 D-a1（卡着 S4 与 8 处 12px），再 D-b1/B2（卡着 house 第 10 轮），D-a2/A3 与 D-b3 按回执先后。
- 合并后必须跑一遍全部脚本（`check` / `check-hero` / `check-house` / `check-fonts` / `check-doc`），口径进脚本才算落地。
