# R179b · 三栏轨道与右栏宽度对不上（1440 下右页边距被吃掉 24）

## 1 现象（实测，1440×900）

- `.shell.workbench` 实测 `grid-template-columns:200px 720px 400px`，但 `#workpreview` 仍是 `width:424px`（R159 定的 424 = 24 内距 ×2 + 376 舞台）。
- 栏比轨道宽 24 → 溢出到右侧页边距；`justify-content:center` 又把富余的 12+12 摊到两边，最后：**左页边距 36 / 右 12**，两栏不对称。
- 参照：main 实测 `x=260 → 968`、右栏 `x=1004 → 1428`（视口 1440，右侧只剩 12）。

## 2 来源

`storybook-ui.html:1603`（R124 时代的一行覆盖，无注释）：

```
@media (min-width:1360px){.shell.workbench{grid-template-columns:200px minmax(0,720px) 400px}}
```

它和 1261 行 R159 的 `200 / minmax(0,720px) / 424` 同媒体查询、位置更靠后 → 覆盖生效，把轨道压回 400。

## 3 改动

删掉这行覆盖，留一段注释说明为什么轨道必须等于栏宽（424 = 24×2 + 376，376 容 `--size-stage-width:375` + 1px 余量）。CSS only，JS 未碰。

## 4 改后实测

| 宽度 | 轨道 | main | 右栏 | 两侧留白 | docH |
| --- | --- | --- | --- | --- | --- |
| 1440 | 200 / 720 / 424 | 248 → 968（720） | 992 → 1416（424） | 24 / 24 | 12,543（不变） |
| 1360 | 200 / 640 / 424 | 248 → 888（640） | 912 → 1336（424） | 24 / 24 | 12,581 |
| 1600 | 200 / 720 / 424 | 328 → 1048 | 1072 → 1496 | 居中，32 / 104 | 12,543 |

- 预览舞台 `clientWidth = scrollWidth = 375`（无横溢）。
- 页面 `scrollWidth == innerWidth`（1440 / 1360 / 1600 三点均无横滚）。
- 门禁：preflight 0 项未过、workbench 4/4、dom-balance 0、surface-radius 0/0。
- 证据：`preview/p4/r179-1440-columns.png`（首屏，左 24 / 右 24 对称）。

## 5 附带复核：R159 已达标

同轮实测 1440：右栏常驻 `424`，`.panel__close` 两个均 `display:none`、`#workpreview-scrim` `display:none`，main `720`。R159 的三条验收（三栏常驻、主列 720、隐藏 close/scrim）全部成立 → 状态改「已落码」。
