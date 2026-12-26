# R178 材质规范横向对账：六个开源系统的结构与我们的缺口

状态：调研完成，**v8 待拍板**（未改 tokens / 未改组件）
上游：R168 材质规范 v7。

## 0 取样

| 系统 | 授权 | 看的是什么 |
|---|---|---|
| Fluent 2（微软） | MIT（`@fluentui`） | 双影源（key + ambient）、按 n 生成公式、彩色面亮度补偿 |
| Primer（GitHub） | MIT | 阴影按「用途」而非尺寸命名：resting / floating / inset |
| Radix Themes | MIT | 6 级阶梯的**组件归属**分配（1=inset，2–3=卡片，4–5=小浮层，6=大浮层） |
| Carbon（IBM） | Apache-2.0 | 层级用**底色**（background → layer-01/02/03），阴影只给真正浮起 |
| Material 3 | Apache-2.0 | 同上路线的极端版：tonal elevation，影只留给 FAB / 菜单 |
| Geist（Vercel） | 公开 | shadow-as-border + 四层 stack，每层有独立职责，opacity ≤ 0.1 |

## 1 六条提炼

**① Fluent：一个影子由两部分合成，不是一条。**
`key`（锐利、定向、贴地）定义**边缘**；`ambient`（柔和、扩散、大模糊）暗示**距离**。生成公式：shadow *n* → blur = 1×*n*、y = 0.5×*n*、x = 0；6 档 = 2/4/8/16/28/64；另分 low / high 两条 ramp，近距低透明度、远距高透明度。

**② Fluent：彩色面上的影要按亮度重算 opacity。**
`luminosity = 0.2126R + 0.7152G + 0.0722B`；`shadow1 = round(42 − 0.116·L)`、`shadow2 = round(34 − 0.09·L)`。同一影值在品牌色面上不等于同一高度感。

**③ Primer：阶梯按用途二分，不按数字。**
`shadow-resting-xs/sm/md`（静态元素）/ `shadow-floating-sm/md/lg/xl`（浮层）/ `inset-shadow` / `shadow-none`。命名本身回答「什么时候用哪级」。

**④ Radix：每级绑定组件类别。**
`--shadow-1` = inset（**内影就是阶梯第一级**）；2–3 = Card 这类 classic 面板；4–5 = Hover Card / Popover；6 = Dialog。级别不靠设计师猜。

**⑤ Carbon：层级优先走底色，影只给真正浮起的。**
`background → layer-01 → layer-02 → layer-03` 四级底色，组件按所在层成套取 token；阴影只留 dropdown / tooltip / modal。原话精神：*当这套系统里有东西浮起来，它一定很重要。*

**⑥ Geist：四层 stack，每层一个职责，全部 whisper 级。**
`0 0 0 1px rgba(0,0,0,.08)`（当边框）+ `0 2px 2px 4%`（近距）+ `0 8px 8px -8px 4%`（远距）+ `#fafafa 0 0 0 1px`（内亮环）。opacity 上限 0.1。

## 2 对账：我们的六个缺口

### 缺口 1（硬伤）凸起面只有单影，卡片才有双影 —— 这就是「材质不统一」的根

实测 `tokens-ui.css`：

| token | 实测值 | 结构 |
|---|---|---|
| `--shadow-card` | `0 1px 2px 6%` + `0 10px 40px 5%` | **双影**（key + ambient） |
| `--shadow-raised` | `0 8px 24px 10%` | **单影**（纯 ambient，无贴地 key） |
| `--shadow-rest` | `0 1px 2px 10%` | 单影（这个恰好等于 key，缺 ambient） |

后果直接可见：卡片有「贴地 + 悬浮」两层，读起来是实体；按钮、滑块、加号只有一团远雾，缺底部 1–2px 的贴地影，所以看着**浮在纸上而不是压在纸上**。用户说的「加号材质和按钮不匹配、缺上边缘」，一半是 `edge-inner` 被抗锯齿吃掉（v7 §3.8 已修），另一半是**这里**——加的号没有 key 影，而卡片有。

→ 缺口 1 是最该先修的：**同一套凸起语言，必须同一个双影骨架**。

### 缺口 2 阶梯是纯数字 E0–E4，命名不回答「何时用」

Primer 用 resting / floating 二分，Radix 用组件类别绑定。我们的 `E0/E1/E2/E3/E4` 只说明大小，不说明归属，于是每处实现都靠直觉挑。

### 缺口 3 层级只有「阴影」一条通道

Carbon / M3 都是「底色分层为主、阴影为辅」。我们只有阴影这一条路，所以 R175 一撤卡的 `inset` 环，卡边界立刻消失（页底白 + 卡白 + 6% 雾影，ΔL\*=0）——因为不存在第二条通道。这不是谁的失误，是规范缺一层。

### 缺口 4 内光不在阶梯里，也没有「属于哪一层」的定义

Radix 把 inset 放在 `--shadow-1`。我们的 `--edge-inner` 是游离 token，规范里只说了「1px 白内光」，没说它和 elevation 阶梯的关系、也没说凹槽内环和它是不是同一族。

### 缺口 5 彩色面没有亮度补偿

紫 `rgb(80,54,169)` 的 luminosity = **67.83**。按 Fluent 公式：白色面 shadow2 ≈ **11%**，紫面 shadow2 ≈ **28%**。我们两处都用同一个 10%。反过来，影落**在白底上**的紫按钮不需要补偿（对比度够），需要补偿的是「玻璃底上的滑块」「紫色 hero 上的卡」这类「影落在彩色面上」的场景。规范现在完全没区分这两种。

### 缺口 6 没有「材质配方」这一层抽象

Fluent 的材质 = key + ambient 两件必齐；Geist = 四层各有职责。我们的规范是「一张 face 表 + 一张 shadow 阶梯表」，中间缺了「一个材质由哪几个件组成、哪些必填」的这层，于是每个实现自由拼装——同一个「凸起」，有的有顶光有的没有，有的一层影有的两层，有的住本体有的住 `::before`。这正是用户反复感知到的「不统一」。

## 3 v8 提案（待拍板，不动代码）

### 3.1 把「材质」定义成五槽配方

| 槽 | 作用 | 必填条件 | 现 token |
|---|---|---|---|
| 1 face 面 | 填色 | 恒必填 | `--color-surface-*` / `--color-action-*` |
| 2 sheen 顶光 | 受光方向 | 凸起面必填，凹槽禁止 | `--sheen-face` / `--sheen-face-action` |
| 3 edge 内光 | 1px 上沿，住 `::before` | 凸起面必填 | `--edge-inner` |
| 4 key 近影 | 贴地、定下边缘 | E1 起必填 | **新增** `--shadow-key-{1,2,3}` |
| 5 ambient 远影 | 暗示悬浮高度 | E2 起必填 | 现有远影部分 |

组件只准引用配方名（`material--raised` / `material--sunken` / `material--chrome`），不准自己拼槽。这才是治「不统一」的那一刀。

### 3.2 影阶梯改为双影骨架（照 Fluent 公式）

`blur = 1×n`、`y = 0.5×n`，key 另给 0.5–2px 小模糊：

| 级 | key | ambient | 用途（照 Radix 归属） |
|---|---|---|---|
| E0 | 无 | 无 | 页底、平面 |
| E1 | `0 1px 2px 6%` | `0 2px 4px 4%` | 输入框、卡内小件、滑块槽内 |
| E2 | `0 1px 2px 8%` | `0 8px 24px 10%` | 按钮、加号、卡（= 现 `--shadow-card` 骨架） |
| E3 | `0 2px 4px 8%` | `0 16px 48px 12%` | popover、菜单、评审通知 |
| E4 | `0 4px 8px 10%` | `0 32px 64px 16%` | dialog、抽屉 |

关键动作：**把 `--shadow-card` 的骨架提升为 E2 的公共骨架**，按钮/加号/滑块全部继承，卡片不再是特例。

### 3.3 命名加语义二分（照 Primer）

token 保留数字级，但规范正文只允许用两个语义名选级：
- `surface--resting`（静止元素，E1）
- `surface--floating`（浮起元素，E2–E4）

### 3.4 层级双通道，并规定「只能选一条主通道」

| 通道 | 手段 | 适用 |
|---|---|---|
| A 底色分层 | 相邻层 ΔL\* 2.0–2.5 | 页面 / 卡 / 卡内凹槽 三级 |
| B 阴影 | E1–E4 | 真正浮起的元素 |
| C 线 | 只用 `line-1` | 分隔，不表达高度 |

规则：同一对相邻面**只能选 A 或 B 其一**做主通道，另一条只做辅助（≤30% 强度）。这直接给 R175 之后「卡边界不可辨」一个规范级答案。

### 3.5 彩色面补偿（条件启用）

新增 `--shadow-on-tint-*`，按 Fluent 公式算好紫面一套：
- 紫 `rgb(80,54,169)`，L = 67.83 → key ≈ **8%**、ambient ≈ **28%**
- 白 `#FFFFFF`，L = 255 → key ≈ **4%**、ambient ≈ **11%**

只在「影落在彩色面上」时启用（玻璃底滑块、紫色 hero 上的卡），白底上的紫按钮仍用标准 E2。

### 3.6 内光归族

`--edge-inner` 归入 `inset` 族，与「凹槽内环」并列，明确：**内光不是 elevation，只表达受光 / 凹入**。阶梯里不占级（这点与 Radix 不同，取 Fluent 的做法）。

## 4 优先级建议

1. **3.2 双影骨架 + 把 card 骨架提为公共 E2** —— 一条改动消掉「材质不统一」的主因，风险低，可立即做。
2. **3.1 五槽配方** —— 规范层抽象，写进 v8，组件逐步收口。
3. **3.4 双通道规矩** —— 顺带解掉卡边界未决项。
4. 3.3 / 3.5 / 3.6 —— 命名与边缘场景，随后补。

## 5 引用

- Fluent 2 Elevation：https://fluent2.microsoft.design/elevation/
- Fluent 2 色彩 alias token（shadow 族）：https://fluent2.microsoft.design/color-tokens
- Primer shadow token 命名：https://www.npmjs.com/package/@primer/tailwind-config
- Radix Shadows：https://www.radix-ui.com/themes/docs/theme/shadows
- Carbon 分层模型：https://www.carbondesignsystem.com/building-blocks/foundations/color/guidelines
- Material 3 Color roles：https://m3.material.io/styles/color/roles
- Material 3 tone-based surfaces（surface container 五档来源）：https://m3.material.io/blog/tone-based-surface-color-m3
- Geist 多层 stack 结构：http://raw.githubusercontent.com/nexu-io/open-design/main/design-systems/vercel/DESIGN.md
- Chassis shadow 几何公式（blur = 4×y、spread = −y 的另一种写法）：https://chassis-ui.com/tokens/docs/design-tokens/shadow-tokens/
