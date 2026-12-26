# R122 · hero 出场像素的底面（昼不再从黑场里长）

> 编号：R122 ｜ 状态：**已落码** ｜ 日期：2026-12-20 ｜ 分支：`design-tweaks`

日期 2026-12-20 · 分支 design-tweaks · 对象 `storybook-ui.html`（`index` 为生成物，`node tools/sync-storybook-entry.mjs` 重出）

## 一、问题（实测）

hero 的出场是「整块底面 → 8px 格按径向逐格清除 → 露出房间图」。底面在 JS 里这样取：

```js
og.fillStyle = getComputedStyle(document.documentElement).getPropertyValue('--hero-scrim').trim() || '#08070D';
```

`--hero-scrim` 只定义在 `.hero`（本地 token），`documentElement` 上取到的是空串，于是**昼夜都回落 `#08070D`**。结果：昼间房间图从一块近黑场里长出来（截图 `preview/p2/r122-reveal-day-before-after.png` 上半）。

## 二、设计（为什么不是「白」）

- 出场底面应当 = 这块 hero 在**空态**时的颜色，房间是「从空里长出来」，不是「从另一张图里叠出来」。
- 夜：`--color-ink-950 #08070D`，正好等于夜间 `.hero` 自身底色 → 夜里看起来是「黑色空卡长出房间」。保留。
- 昼：如果直接给页白 `--color-surface-default #FCFCFD`，日间房间图（墙 ≈ `#E9E7F0`）只低 2–4 个 L 点，像素边缘几乎看不见，等于 0.7s 里渲染一张白卡——「有像素但读不出像素」。
- 取 **`--color-sand-50 #FBF8EF`（沙白纸）**：与冷调房间拉出「暖纸 / 冷房」的**色相差**，掀开的每一格靠色相分辨，不只靠亮度；同时它是品牌里已有的暖白（`hero h1` 的 text-shadow 也用它），不新增色。

结论：一个 token `--hero-reveal-field`，昼 `sand-50`、夜 `ink-950`；半径序、8px 格、720ms 二次缓出、中心 44% 高度全部不动。

## 三、落码

- `.hero` 加 `--hero-reveal-field:var(--color-ink-950)`；`:root[data-mode='day'] .hero` 覆写 `--hero-reveal-field:var(--color-sand-50)`。
- JS 改成读 `getComputedStyle(overlay).getPropertyValue('--hero-reveal-field')`（`overlay` 在 `.hero` 内，能继承到本地 token），兜底仍是 `#08070D`。

## 四、验收

- 昼 45% 帧：沙纸被逐格吃掉，边缘是「暖白→冷紫灰」的方角台阶，可读（`preview/p2/r122-reveal-day.png`）。
- 夜 45% 帧：黑场 → 紫房间，未变（`preview/p2/r122-reveal-night.png`）。
- 终态（`--force-prefers-reduced-motion` 走 `POOL` 分支跳过出场）：hero 图、标题、统计、物件齐全。
- 门禁：check-ui 0/0 · contrast 0/0（26 键）· house 0/0 · conformance 0/0 · doc 0/0。

## 五、注意（截图方法）

headless 的 `--virtual-time-budget` 下 rAF 只在截图那一帧跑一次，**永远拍不到出场终态**（会停在半场或空场）。要拍中间帧就用「冻结副本」：把 `const t=Math.min(1,(now-start)/720)` 换成常量 `t=1,p=0.45` 并把 `if(t<1){requestAnimationFrame…}` 改成 `if(true)return;`；要拍终态就加 `--force-prefers-reduced-motion`。

## 六、留口

- 若嫌沙纸太重，可退到 `--color-neutral-100 #F4F3F7`（中性灰纸），代价是边缘只剩亮度差 ~5，弱一档。
