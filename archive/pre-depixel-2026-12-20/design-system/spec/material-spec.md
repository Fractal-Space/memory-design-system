# 界面件材质 · Material Spec

本文件是 `tokens.css` 中 `--alpha-chrome*` / `--blur-chrome*` / `--sat-chrome` / `--tex-glass` 的说明与用法，面向外部 APP。数值以 `tokens.css` 为准。

## 界面层材质 · §CHROME

> 本文件只覆盖界面件（UI chrome）。房间插画/画面件的 §PIXEL 规则不在本包，外部 APP 不需要。界面件是另一套：它们压在房间上面，必须让用户看见"下面是房间"，所以允许一层半透明和一层模糊。这条界线不按组件名画，按图层画——**画进房间网格的算画面件，压在房间上面的算界面件**。

| | 画面件 | 界面件 |
| --- | --- | --- |
| 是什么 | 房间、家具、插画、图标、空气层 | 工具栏、底栏、提示、卡片、弹窗、遮罩 |
| 半透明底板 | 禁 | 允许，限一层 |
| 模糊 | 禁 | 允许一层 `backdrop-filter`，只采自身背后 |
| 渐变 | 禁 | 禁 |
| 圆角 | 禁，走 `clip-path` 阶梯切角 | 同上，禁 `border-radius` |
| 柔和投影 | 禁 | 禁，只许 1px 内描边 |
| 半透明遮角 | 禁 | 禁 |

界面件的材质只有一种，叫**像素化毛玻璃**。四条约束少一条就不成立：

1. **只一层**。不叠加、不嵌套、不做位移和缩放，一个界面件只有一层模糊。
2. **只采自身背后**。背后若还有界面件，不许自己再参与模糊链。
3. **必须像素化**。模糊输出是连续渐变，会和像素语言打架，所以底板必须平铺 `--tex-glass`（2×2 px，一格 alpha 10%），把模糊压成 1 逻辑像素台阶。不叠网格的裸 `backdrop-filter` 算违规。
4. **必须降级**。`@supports` 不支持时退回不透明底；`prefers-reduced-transparency` 时关模糊、抬不透明度，不靠降低对比度糊过去。

底色不透明度是观感的主变量，模糊半径是配角。78% 的底加模糊等于没加——背后被压成暗块，模糊没有可观察对象。**底色落到 30%–42% 才允许开模糊**，低于 30% 文字对比度不够。

| token | 夜 | 昼 | 用途 |
| --- | --- | --- | --- |
| `--alpha-chrome` | 107（42%） | 97（38%） | 静止态底板 |
| `--alpha-chrome-raised` | 82（32%） | 76（30%） | 拖动、浮起态 |
| `--blur-chrome` | 6px | 6px | 静止态 |
| `--blur-chrome-raised` | 10px | 10px | 浮起态 |
| `--sat-chrome` | .9 | .88 | 压饱和，防背后艳色穿透 |
| `--tex-glass` | 2×2 data-URI，一格 `rgba(255,255,255,.10)` | 同 | 像素网格 |

数值是屏幕像素，不走房间格。底板写法固定成这一组，任何界面件都引 token，不许自写 `rgba()`：

```
background-color: color-mix(in srgb, var(--color-surface-overlay) calc(var(--alpha-chrome) * 100% / 255), transparent);
background-image: var(--tex-glass); background-size: 2px 2px; background-repeat: repeat;
backdrop-filter: blur(var(--blur-chrome)) saturate(var(--sat-chrome));
-webkit-backdrop-filter: blur(var(--blur-chrome)) saturate(var(--sat-chrome));
box-shadow: inset 0 0 0 var(--space-edge) var(--color-border-subtle),
            inset 0 1px 0 color-mix(in srgb, var(--color-text-primary) 30%, transparent);
```

浮起态（拖动、聚焦）只换两个值：底色切 `--alpha-chrome-raised`，模糊切 `--blur-chrome-raised`，其余不动。切得瞬时，不加过渡曲线（见 `design-spec.md` §7）。

`clip-path` 裁角与 `backdrop-filter` 共存：Chromium 正常；Safari 上会丢模糊，此时用 `mask-image` 保裁角，不许为了模糊放弃裁角。

界面件仍然不做：渐变、`border-radius`、柔和投影、多层模糊、模糊位移、给文字和图标加模糊——文字永远实底，图标永远走 pixelarticons。

验收：1 倍看背后物件是否还认得出轮廓（认不出就是底色太重）、4 倍看网格是否落在 2px 上（出现 1px 交错就是 background-size 写错）、`getComputedStyle` 读出的 `backdrop-filter` 必须含 `blur(6px)`。

