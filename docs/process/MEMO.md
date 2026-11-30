# MEMO · roomful 未完成项

更新：2026-11-26 02:28 ｜ 口径：状态一律以 `node tools/check*.mjs` 的输出为准，不凭记忆

图例：✅ 已交付待验收 ｜ 🟡 在做、未验收 ｜ ⬜ 未开始 ｜ 🔴 等拍板才能动

---

## 〇、角色与边界（23:26 PM 定，执行以本节为准）

| 角色 | 是谁 | 交付物 | 不许做 |
| --- | --- | --- | --- |
| PM | 助手 | 需求与可执行判据（`notes/` 两线）、脚本验收（`tools/check*.mjs`）、流程文档（本文件 / `BRIEF-*.md` / `daily`） | 拍设计意图、替设计师写定义、直接改实现 |
| Product Design | 设计师 | **只交文档**：方案与定义（新增 `*.md`，规则落 `DESIGN.md`） | 改 `storybook.html` / `memory_house_base.html` / `.css` / `.js` |
| Storybook | 执行者 | 文档站实现（`storybook.html` 及其样式） | 自定字号/档位/规则，缺档应报 PM 转设计师 |
| house html | 执行者 | 房间实现（`memory_house_base.html`） | 同上 |

**文件归属（本轮拍定）**

- `DESIGN.md` = 设计师文档，只有设计师能写规则正文；PM 不改，执行者不改。
- `tokens.css` / `components.css` = **实现层**，归两位执行者：按设计师已定口径落值，不自行发明档位或色阶。
- `notes/house.md` / `notes/storybook.md` = PM 的派单口，一条线一份，同名覆盖、验收通过即删。
- `BRIEF-*.md`（根目录）= PM 给设计师的委托书，与执行者施工单互不引用。
- 判据只认脚本：`check.mjs`（规范）、`check-hero`（hero 结构）、`check-house`（房间）、`check-fonts`（字体）、`check-doc`（文档站 S0/S3/S5）。

## 一、房间线 R12（七轮已完，第 8 轮待做）

| 轮 | 状态 | 卡在哪 / 下一步 |
| --- | --- | --- |
| 1–5 整除 / 色板 / 视点 / 影 / 描边 | ✅ | 证据 `preview/r12-1…r12-5` 与 `r12-3-*` / `r12-4-*` / `r12-5-*` |
| 6 空气层 | ✅ 02:23 | `preview/r12-6.png` / `r12-6-4x.png` / `r12-6-air-4x.png`；`4 error → 1 error` |
| 7 动效 | ⬜ | 等第 6 轮验收后派单，不并轮 |

**第 7 轮要做的事**（施工单已写好，照做不再另立文档）：

1. 五行 `lift`（壁灯 161,68 / 桌面 52,266 / 蜡烛 134,246 / 书架 172,126 / 地毯 104,332）全部挂到 `lampOn`，灯灭不执行
2. 猫、兔、植物从 `drawBase()` 拆出，按底边 y 排序独立层——现在烤在 base 位图里，走位必穿模
3. `lampOn` 布尔 + 五项联动（灯体降阶、光锥移除、墙面桌面回基阶、桌下影加深、猫与书同步降），0.2s 防抖
4. 单一 tick：像素层 0.5s 帧长，空气层 100ms 一次
5. 帧数据外置 `sprites.json`（帧序、帧长、锚点）

**验收**：猫能走到相邻节点不穿桌腿；灯开关 10 次色阶回原值；页面不可见无动画；减少动态下无循环、功能不丢。

---

## 二、等用户拍板 🔴

1. **这套系统只服务 Memory House，还是多产品共用**：决定 `ROADMAP.md` 的 P3/P4 怎么写。
2. **CJK 字体方案**：22:56 用户拍板 **12 一档**（不做 12+24）。工单已派 `notes/spec.md`，验收脚本 `tools/check-fonts.mjs`（基线 6 error）。`fonts/FUSION-PIXEL-OFL.txt` 仍是 14 字节 404，发布前必须换真 OFL。
3. **底栏 alpha 以谁为准**：§COLOR 写 `120/185/225`，`tokens.css` 是 `174/225/245`。差得不小（最上一格 47% 对 68%），核清之前两份都不动。
4. **`r`（`#7A2233`）启用还是标 reserved**：R8 定为布族暗阶，`objects.js` 至今 0 次。若布族实际不用，就写明唯一去处是毯的描边。
5. **绿族与青族补阶还是封存**：各只有 2 阶，物件里没有植物也没有玻璃。近期不做就标 reserved，「缺阶」才不像 bug。

---

## 三、规范缺口（属设计师定义域，PM 提需求、设计师写进 DESIGN.md）

- **§AIR 3 公式歧义**：原文 `BAY < d*0.6`、`d` 为到光源中心的归一化距离，照字面读越靠边缘越密，光晕会成中空的环。第 6 轮按 `(1-d)*0.6` 落地（暗角用 `(d-0.55)*1.5`，夹 `d≤1`）。等确认后把措辞补进 §AIR 3。
- **§TYPE 缺 CJK 档**：已拍板 12 一档，等规范线补（见 `notes/spec.md`）。

---

## 四、文档站线 R13（A 段在跑，B 段没动）

| 段 | 状态 | 事实 |
| --- | --- | --- |
| A1 hero 居中环绕 | 🟡 | `.hero-center` / `.hero-pieces` 八个 canvas / `hero-foot` 已是 `5 Chapters`，02:23 仍在改；六条验收没量过（整数倍 32·200·48·160·222·48·32·136、两件出画、任一物件距中心矩形 ≥48、1440×900 看不到下一节） |
| A2 结构 6→5 章 | ⬜ | 页面仍是 6 章：导航有 `03 Molecules`，`<section>` 共 31 个，与 `5 Chapters` 自相矛盾 |
| A3 导航（可选） | ⬜ | 做不动可跳过 |
| B0 PAL 换键 | ⬜ | `PAL` 仍含 `w`，第 6 格取到空值 |
| B1 剪影 → B4 表面 | ⬜ | `catCardArt` 生成式画法原样：`Math.sin`、`block(18,49)`、`block(29,22)`、`cut(18,76,4,3)` 都在 |

**施工单已补**：三档按钮的 Size 展示已写进 `notes/storybook.md` 的 A4（`#button` 节六格、`toolButton()` 加 `opt.size`），排期在 A1 之后——同一份 `storybook.html`，不能并行。

---

## 五、工程债

- **截图没有脚本**：今天摸出来的命令行（headless Chrome 窗口 ≥500、舞台居中、按 x 262 / y 94 裁 376×812，2× 按 524 / 188）只写在 `daily` 里，每轮都要重踩。建议落成 `tools/shot.mjs`。
- **施工单与脚本不同步已发生两次**：`check-house` 只覆盖房间线，storybook 全靠手勾。需要一条断言：导航章数、子节数、`<section>` 数三者相等。
- **`reference/示意图2.html` 与 `origin.html` 字节级重复**：删留待定，不影响当前系统。
- **当天记录未定稿**：`daily/2026-11-26.md` 还在追加，收工前补一段总结。

---

## 六、色彩 R15（分步）

| 步 | 状态 | 内容 |
| --- | --- | --- |
| S1 补文档 | ✅ 03:10 | §COLOR 已补族表（9 族 20 键）、两条契约、索引冻结、Surround 角色，见 §LOG R15 |
| S2 修 5 处违规前景 | ⬜ | 卡名牌 `W on a` → `k`（2.96 → 5.80）；Kept `Y on a` → `k`（2.93 → 11.39）；其余三处在 storybook 的示例。验收：文字 ≥ 4.5，图标与描边 ≥ 3.0 |
| S3 阶距按用法收 | ⬜ | `c/C` 2.09、`r/p` 1.84、`n/N` 1.70 三处，禁同族相邻阶直接相邻。改用法不改色值 |
| S4 索引成文 + 断言 | ⬜ | `check-house.mjs` 增一条：色键不在 `knNmWrSsAaCcMgBbPpYq` 内即 error |

---

这份是待办台账，不是规范。每完成一项就地改状态；条目清完即删，不往 `DESIGN.md` 里搬。

## 七、昼夜模式 R16（分步）

| 步 | 状态 | 内容 |
| --- | --- | --- |
| M1 调色板两套值 | ✅ | `tokens.css` 的 `[data-mode="day"]`：20 索引各给日间值，索引号与族位不动 |
| M2 角色翻转 | ✅ | 昼下 Ink→`W`、Cream→`k`、Mute→`s`、Amber→`a`、System→`k`、Surround→`S`；Island 不翻 |
| M3 房间活调色板 | ✅ | `HEX` 活读、`recolor()`、`?mode=day`、`MutationObserver`；夜图未动（`preview/r16-day-night.png`） |
| M4 内容层四件 | ⬜ | 窗外景 / 灯 / 空气层 / 接地影，已写进 `notes/house.md` 第 8 轮，等 house |
| M5 日间对比度验算 | ✅ | 13 对已算：`k on m` 7.57 / `k on N` 4.95 过线；`k on n` 2.78、`W on a·C·A` 2.06–2.15、`s on N` 1.03 三处禁用，已写进 §COLOR 的日间限制表 |
| M6 storybook 变量页 | ⬜ | 变量表要同时显示两套值（夜/昼并排），并给一个切换开关演示 `data-mode` |
| M7 模式入口 | ✅ | 用户拍板手动开关。工具行第三颗钮，夜显太阳／昼显月亮（动作语义）；`?mode` > `localStorage` > 夜；`theme-color` 取 `--palette-k`（自定义属性不递归解析 `var()`，取 `--color-ink` 会拿到字面量） |

模式判断这件事还牵连一件事：**色板外的四层内容各自有夜/昼两套，等于房间要维护两套绘制分支**。如果之后还要加黄昏、雨天，这条线会膨胀——所以先只做两种，第三种等真有人要。

---

## 八、待办台账说明

这份是待办台账，不是规范。每完成一项就地改状态；条目清完即删，不往 `DESIGN.md` 里搬。

## 文档站 ↔ 房间首页 冲突清单（22:52 实测）

1. `storybook.html:43` `.hero h1` `font-size:clamp(48px,5vw,72px)`：1440 下 72px、1024 下 51.2px。§TYPE 像素字只用 16 / 24 / 32，且只认 8 的倍数——vw 连续值必然出现 51.2px 这类非整倍数，像素字直接失效。
2. `storybook.html:45` `.hero .eyebrow` `font-size:14px`：裸值，不在档位，也不是 8 的倍数。
3. 12px 档三方不一致：`tokens.css:102 --type-pixel-xs:12px`、`:161 --type-tab-size:12px` 存在并被两端使用，§TYPE 正文只列 16 / 24 / 32。
4. 3× 不在两档内：hero `window` 222×252 = 74×84 ×3、`detail` 102 = 34×3；§TIER 只认场景档 1 格 = 2px、卡片档 1 格 = 1px，铁律 1 禁「场景档放大」。22:30 已拍板保留 3×，需在 §TIER 补「展示层」档或改倍率。
5. `storybook.html:79` hover 用 `filter:brightness(1.12)`：场景档 4 色被调成任意色，§PIXEL 禁连续明暗；房间首页的物件反馈只有抬升与换帧。
6. 位移非整格：hover `translate:0 -4px`、`heroFloat` 关键帧 −3px；1 逻辑格 = 2 屏幕 px，−3 是 1.5 格。
7. 底栏列数：`memory_house_base.html:24` 覆写成 `repeat(3,1fr)`（Home / Collect / Me），`components.css` 与文档演示是 `repeat(4,1fr)`（多一个 Guide）→ 文档示范的形态 app 里不存在。
8. 只有夜：`storybook.html` 无 `data-mode="day"`；app 有昼夜双模式（昼改 `r #7A2233→#9E4A57`、`p #C0364F→#C25D6B`）。
9. 间距裸值：`main{padding:28px 36px 96px}`、`gap:12px`、`margin:26px`、`padding:5px 6px` 未走 `--space-*`，28 / 36 / 26 / 5 / 6 都不是 8 的倍数。
10. 字体：CJK 档未落（`check-fonts` 6 error），中文标题靠 `html[data-lang="zh"]` 切 `--font-text` 绕；app 的 UI 全英文（中文只在注释里），不共享此问题。

一致项：色板 20 色 × 2 模式（40 个 `--palette-*` 键）、13 个语义色与页脚数字一致、八件里 2× 的件（lamp / frame / character / cat）合规。

