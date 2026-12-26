# R211 · 凸起件顶线贴顶 + primary 面回 action-primary

## 症状
- 用户：「多了一个，多了一条线」。同一颗 `.btn--primary` 顶边纵向出现两段亮。
- 另一轮：「这个颜色下的材质怎么没了」——primary 面被换成浅紫后材质感消失。

## 归因（实测，3× dpr 折算 CSS px）
| 位置 | y0（第 1 行） | y3（第 2 个 1px） | 面 |
|---|---|---|---|
| 改前 `.btn--primary` | `rgb(221,211,255)` 顶光 | `rgb(239,234,255)` 线 | `rgb(188,168,255)` |
| `house` `.pillbar__thumb` | `rgb(240,235,255)` 线 | `rgb(219,209,255)` 顶光 | `rgb(188,168,255)` |

- 根因：`.btn::before` 上的 `border:1px solid transparent` 占位（给 secondary 留环）把 padding box 推下 1px，
  `inset 0 1px 0` 的线落在第二条像素 → 顶边 1px 面 + 下面 1px 线 = 两条。

## 收口
1. 共用 `::before` 改 `border:0`；`.btn--secondary::before` 自带 `border:1px solid var(--line-frame-weak)`。
2. 线回 `--edge-inner`（昼白 .55 / 夜白 .10）。
3. 撤回 R210：`.btn--primary` 面回 `--color-action-primary`、顶光 `--sheen-face-action`、字 `--color-text-on-action`。
4. Material 卡从 `Motion & depth` 组挪进 `Line & light` 组（目录：`line, light, material`）。

## 作废方案（勿重复）
- 「线强跟面走」`box-shadow: inset 0 1px 0 color-mix(in srgb, var(--face) 73%, #fff)`：
  深紫面上实测线 `rgb(127,108,192)`、顶光 `rgb(113,92,185)`，只差 14 级 → 材质消失。
- 改 primary 的面去对齐基准件（R210）：面是品牌信号，不因对齐线而换。

## 断言
- 按钮顶行 `rgb(192,182,224)`（线，比顶光 +79）、第 2 行起 `rgb(113,92,185)`、底行 = 面色 `rgb(80,54,169)`。
- 滑块与按钮顶线都在第 1 行，纵向只有一段亮。
- `preflight` **PASS — 0 项未过**。
