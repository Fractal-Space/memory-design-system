# R201 · 底栏玻璃槽去掉「槽底白线」：撤下沿回光 + 内环降档（产品 / 样张 / 规范三处同改）

> 状态：**已落码** ｜ 日期：2026-12-21 ｜ 分支：`design-tweaks`
> 影响文件：`design-system/components.css`（`.tabbar .pillbar` 玻璃槽段）、`design-system/spec/material-spec.md`（§3.9 底栏玻璃槽表）、`design-system/spec/design-spec.md`（401 ③ 三级轨）、`storybook-ui.html`（Tab 卡样张 caption）、`index.html`（生成物，`sync`）
> 是否改码：**是**（1 段 CSS + 2 处规范文本 + 1 处文案）｜ 位次：接 R194b / R198 / R200，不与 R194 网格、R195/R196/R199 Memory 线冲突
> 来源：用户反馈「那几个材质继续优化，底部好像还是有一条白线，不确定是不是错误」

## 1. 一句话

不是错误，但确实是多余的层：R194b 给槽底加的 `inset 0 -1px 0 var(--rim-light)`（白 35%）在半透明面上烧成一条亮边；同时内环 `--line-2`（60%）压在房间插画上会被读成白描边。两条一起撤/降，槽深只留「上沿内影 + 内环」。

## 2. 归因（实测，2026-12-21，改前）

| 可疑层 | 改前值 | 为什么读成白线 |
| --- | --- | --- |
| 下沿回光 | `inset 0 -1px 0 var(--rim-light)`，昼 white 35% | 48% 透明的槽底本来已经透出房间，再叠一条纯白 1px，边缘像素直接打到近白（`#FFF` 附近），就是用户看到的那条线 |
| 内环 | `inset 0 0 0 1px var(--line-2)`（60% ≈ `#8B898F`） | 槽压深色插画上，60% 浅灰 = 一圈亮轮廓，尤其底边与地面交界处最扎眼 |
| 上沿内影 | `inset 0 7px 12px -7px var(--rim-shade)` | **不是**白线来源，是唯一正确的「槽深」信号，保留 |

## 3. 改动（三处合一，不新增 token / 不新增层）

1. `components.css` §`.tabbar .pillbar`：`box-shadow` 由三条降为两条——
   `inset 0 0 0 var(--line-w1) var(--line-1), inset 0 7px 12px -7px var(--rim-shade)`；删掉下沿 `--rim-light`。注释写明「玻璃槽底下是房间插画而不是白卡」的降档理由。
2. `material-spec.md` §3.9：内环行改 `--line-1`（30%）并写明**底栏例外**（>24px 凹槽默认 60%，这里压深底会读成白描边）；「下沿回光」行改为**撤**并记原因，防止后人加回；实测行由「内影三条」改「内影两条」。
3. `design-spec.md` 401 ③：配方串去掉 `+ inset 0 -1px 0 rim-light`，`line-2` → `line-1`；出处补 R201。
4. `storybook-ui.html` Tab 卡 caption：`line-2 ring + rim-shade top + rim-light bottom` → `line-1 ring + rim-shade top shadow`；`index.html` 由 `sync` 重生成。

## 4. 断言与结果

| # | 断言 | 结果 |
| --- | --- | --- |
| 1 | 产品面 == 样张面（昼） | ✅ 双方 `color(srgb .976471 .972549 .980392 / .48)` |
| 2 | 产品面 == 样张面（夜） | ✅ 产品 `color(srgb .0980392 .0745098 .14902 / .6)` |
| 3 | 内影**两条**且逐值相等 | ✅ `color(srgb .5451 .5373 .5686 / .3) 0 0 0 1px inset` + `rgba(0,0,0,.26) 0 7px 12px -7px inset`（夜 shade 换 `.4`）；无第 3 条 |
| 4 | 模糊一致 | ✅ 双方 `blur(10px) saturate(.88)` 昼 / `.9` 夜 |
| 5 | 槽底无亮边（像素扫描） | ✅ 底边过渡为灰环，无近白像素 |
| 6 | 规范三处不再对打 | ✅ `material-spec` / `design-spec` / caption 均写两条内影 + `line-1` |
| 7 | 文档站 Tab 卡样张（`#tab-states .tabbar .pillbar`） | ✅ 与产品同值：`color(srgb .9765 .9725 .9804 / .48)` + `color(srgb .5451 .5373 .5686 / .3) 0 0 0 1px inset` + `rgba(0,0,0,.26) 0 7px 12px -7px inset` + `blur(10px) saturate(.88)`；primary / secondary 两态样张目视无白线 |
| 8 | 门禁 | `preflight` **11/11 PASS**（`components.css@0545fc39`、`storybook-ui.html@53ab030c`、`house-app.html@4d99652d`） |

证据：`/tmp/groove_ab.png`（改前/改后 × 房间底 / 白卡 / 夜间五段对比）、`/tmp/zc_white.png`、`/tmp/zc_night.png`、`/tmp/zc_rug.png`（放大）。

## 5. 不做 / 待拍板

- **不改**：48% / 夜 60% 的透明度（用户已二次定稿）、`--blur-chrome-raised`、滑块与加号的受光、`tokens.css` 任何键值。
- **E5 warn 归属**：`check-elevation` 现报 1 warn「`.memory__cabinet` 规则级线影同体」，在 `house-app.html`，由并行 Memory 线（R195/R199）引入，与本单无关；门禁不阻断。
- **OPEN-201-A**：白卡场景（柜内白底）现在凹感只靠上沿内影 + 30% 环，若读平，两条候选：上沿内影 7px → 10px，或给上沿再加 1px `--line-3` 实线（等于多开一条边界通道）。等 Designer / 用户看图定。
- **OPEN-201-B**：`material-spec` 的「玻璃槽」仍是「玻璃外壳」例外通道，设计语言层（半透明/模糊）尚未落正式条款。
