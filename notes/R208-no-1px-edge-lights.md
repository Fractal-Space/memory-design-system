# R208 · 凸起件不画 1px 亮线（按钮 / 滑块 / 加号）

- 日期：2026-12-22
- 触发：用户连着两轮指「按钮的最上面和最下面的线」，并在 Material 卡的 Light 故事上再指一次「这些不还是错误的材质吗」
- 范围：`design-system/components.css`（`.btn::before` / `.pillbar__thumb::before` / `.tabbar .tab-add::before`）、`design-system/tokens.css`

## 诊断（可复现）

1. 6× 放大主按钮（`.btn--primary`，48 高 r10）：顶边一条亮线之外，**左右两侧各有一段亮弧、底边还有一线**。
2. 成因不是某一档数值没调好，而是几何：
   - `inset 0 1px 0 white .55`（`--edge-inner`）：inset 阴影沿圆角走，横向 0 宽的边在圆角处仍会抗锯齿出一段；
   - 1px 顶部光带（渐变）：色带在圆角处必然绕到两侧；
   - `inset 0 1px 1px white .26`（`--edge-soft`，R206/R207 用的「柔光」）：只是变淡，绕边依旧，且 blur 让底边也留一道。
3. 结论：**任何 1px 光在圆角上都不可能只停在顶边**。要么接受绕边，要么不画。

## 落码

- `.btn::before`：`background-image: var(--sheen)`（去掉 `--edge-top` 层）；`box-shadow:none`；`border:1px solid transparent` 保留（`prefers-contrast` 时才着色）。
- `.pillbar__thumb::before` / `.tabbar .tab-add::before`：`border:0` + `box-shadow:none`，光只由 `--sheen-face-action` 出。
- token 下线：`--edge-soft`、`--edge-soft-lg`、`--edge-top`（昼/夜两处定义一并删除），`tokens.css` 留 R208 说明。
- 保留：`--edge-inner`（10 处浅底件仍在用）；1px 只留给「环」语义——`--line-frame-weak`（secondary）、`--line-on-fill`（badge solid）。

## 断言（当前实测）

- `grep -c "var(--edge-soft" components.css storybook-ui.html house-app.html` → 0 / 0 / 0
- `grep -c "var(--edge-top" …` → 0
- house 375×812@3× 底栏：滑块顶边无亮线、底边纯面色；加号四边无环。
- `node tools/preflight.mjs` → 11/11 PASS。

## 规范同步

- `material-spec` v10 版本行 + §3.8 例外段改为「凸起件不画 1px 亮线」+ §3.9 表与规则条
- `design-spec` §4.1 加号 / Tab 立体 / 4.1.1 ③ / §5.2 高光强
- `DESIGN-RULES.md §6`
- Storybook：`Material` 卡（Line & light 章）四个故事 `Surfaces / Glass / Light / Reuse`，Light 故事即本条的活标本

## 不做

- 不动玻璃两档（清 48% / 雾面 78%）与浮条材质
- 不动 `--edge-inner` 在浅底件上的用法

## 追加 · R208b（同轮第二次交付）

- 用户要求「直接复用 house 底栏滑块的材质代码」。查证后两者配方本来就相同，问题在**实现重复**与**一个隐蔽属性**：
  - 重复：`.btn::before` / `.pillbar__thumb::before` / `.tab-add::before` 各写一份 → 合成一条共用规则，各件只给 `--face` / `--sheen`（tone 变体也改成改变量）。
  - 隐蔽属性：共用层保留 `border:1px solid transparent`（secondary 的环需要），而 `background-image` 默认 `background-origin:padding-box` → 渐变被挤进边框内，边框那一圈只有底色。实测主按钮顶行 `rgb(80,54,169)`（纯底色）、第二行 `rgb(114,93,185)`（有顶光）；滑块顶行 `rgb(188,168,255)` vs 次行 `rgb(221,211,255)` —— 这就是用户一直看到的「最上面和最下面那条线」，方向是暗线不是亮线。
  - 修法：`background-origin:border-box`。
- 断言：改后拨点剖面顶行直接是顶光值、逐行单调过渡，底行等于面色；`storybook .btn--primary`、`house .pillbar__thumb`、`house .tab-add` 三处一致。
- 门禁：`preflight` 11/11 PASS。

## 追加 · R208c（用户第二次退回：上方那道光是假的）

- 用户放大底栏截图指出「上方是有个光的」。实测：R208b 之后顶行已无 1px 阶跃，但 `--sheen-face-action`（白 .20 → 0 @50%）在 40 高滑块上占前 20px，视觉上就是一层亮罩——1px 线没了，光还在。
- 处置：深填件 `--sheen:none` —— `.btn--primary`、`.btn--danger`、`.btn--secondary[aria-pressed=true]`、`.pillbar__thumb`（含 tone 变体）、`.tab-add`、`.badge--solid`（顺带去掉 `--line-on-fill` 亮环）。面 = 纯 `--face`，深度只靠面色 + 外影 + 容器面差。
- 断言（3× 拨点）：主按钮顶行/第 5 行/底行全部 `rgb(80,54,169)`；滑块 `rgb(188,168,255)`；加号 `rgb(80,54,169)`——顶行不再高于面色。
- 门禁：`preflight` 11/11 PASS。
