# R129 · Hero 场景对位 + 顶部导航（1440 / 375 两档）工单

> 状态：**未落码，待施工**。R128 只做了实测定位与 1440 顶栏的 D1（品牌去 meta）。
> 所有数值为 2026-12-20 现场 `getComputedStyle` / `getBoundingClientRect` 实测，不是估算。

---

## W1 · Hero 物品没落到表面上（P0，用户直接指出的问题）

### 症状（1440×900，dpr2）
- 花盆（plant .052 / palette2 .177）悬在墙上，没坐在窗台。
- 调色板、CRT、猫、plant2（desk 组）沉到桌面线以下约 112px，读成「摆在桌肚里」。
- 相框（frame）单独偏高一截，因为它走的是 `FALLBACK_Y .300` 硬编码，不参与表面计算。

### 根因
`storybook-ui.html` 约 2717 行 `function layout()` 用

```js
const oy = (h - dh) / 2;   // ← 居中对齐
```

反算 sill / desk / floor，但 CSS 里底图是

```css
.hero-scene img{object-fit:cover;object-position:50% 100%}   /* ← 底对齐 */
```

两者错开 `(h - dh) / 2`，本例 = **112px**，正好等于实测偏差。横向 `ox` 用 `(w-dw)/2`，与 `50%` 一致，所以只有纵向错。

### 修复
1. `layout()` 里改 `const oy = h - dh;`，与 `object-position:50% 100%` 对齐。
2. 删除 `FALLBACK_Y`（frame 唯一硬编码项），frame 也进 `SURFACE`，落 desk 或 floor（看设计意图）。
3. 上面两条是**同一件事**：把 cover 的计算收敛成一个函数，位置只由它算，别处不许再写死像素或比例。

```js
function cover(w, h){
  const s = Math.max(w / 1800, h / 1015);
  return { s, dw: 1800 * s, dh: 1015 * s, ox: (w - 1800 * s) / 2, oy: h - 1015 * s };
}
```

### 验收（写成自动断言，不靠肉眼）
- 每件物品 `Math.abs(objBottom - surfaceY(obj)) <= 1`，8 件全过。
- 在 1440×900 / 1280×800 / 375×812 三档都跑；375 下允许 `SIZES` 换档，但断言不变。
- 截图：`/tmp/r126_hero_crop.png` 是修前基准，修完同框重截对比。

---

## W2 · 顶部导航 @1440（P2，已做一半）

R128 已落：品牌去 `design system`（`.brand__meta{display:none}`，DOM 与 i18n JS 保留，回滚一行）。

剩下的：
| 项 | 现状 | 建议 |
|---|---|---|
| 品牌块与 nav 起点 | 品牌宽 **157**，nav 从 **224** 起，中间 67px 空 | 保留空档（nav 与目录 220 栏对齐，是栅格的一部分），不要拉大字号去填 |
| 品牌 mark | 32×32 深色方块贴在浅底上，与 14px 文字并排偏重 | mark 收到 24，或给 `border-radius:var(--radius-6)` 收边 |
| 章 tab 下划线 | 91px 宽，正好压在文字下 | 不动 |

---

## W3 · 顶部导航 @375（P0，真的是坏的）

375 实测：`brand 52` / `chapters 28` / `tools 215`，页面 `scrollWidth = 375` 不溢出，但**内容被压死**：

| 问题 | 实测 | 修法 |
|---|---|---|
| 章 tab 只剩一个菱形图标 | `.topnav__chapters` 宽 **28px**，文字全被裁 | ≤480：chapters 换成一个「章节」图标按钮（`--size-target` 48 命中区，图标 24），点开左栏目录 sheet；不要留一个读不懂的残图标 |
| Export 消失 | 375 下整颗按钮 `display:none` | 收到「更多」溢出菜单，别直接删功能 |
| 语言按钮挤成 `en 中` | 两段并排 96px | 合成一颗，只显示当前语言（`en` / `中`），点开 Action Sheet 选 |
| 主题日月 | 两段并排 96px | 合成一颗切换按钮，图标随当前模式，`aria-pressed` 表达状态 |
| 品牌 | mark 24 + `MH`，mark 自带深底 | mark 24 + 圆角 6；`MH` 与 mark 间距 8 保留 |

预算：375 - 24×2(padding) = 327。品牌 52 + 章节 48 + 主题 48 + 语言 44 + flag 44 = **236**，剩 91 余量，安全。

---

## W4 · Hero @375 响应式崩了（P0）

375×812 实测（`/tmp/r128_375.png`）：
- hero 高 **1024px**，是视口的 1.26 倍，一屏看不到底。
- 主标题三行被窗格中梃切开（"ONE ROOM," 正好压在竖框上），可读性差。
- 副标题 "The chrome, not the canvas. / Read Foundations, Components in that order." 换行成 3 行，第三行 "order." 掉到 CTA 下面。
- CTA 三个按钮竖排堆叠（Open room / Start at Foundations / Export），Export 挤到第二行居中，像误落的。
- 右下 `Preview` 浮动按钮压住 stat 数字（`19 components` / `2 chapters`）。

修法：
1. hero 高度改 `min(100svh, 1024px)` → 375 下 `max-height: 620px`，`object-position` 改 `50% 60%` 保住桌沿线。
2. ≤480 时 hero 内容左对齐、标题 `--type-display` 降一档（现约 44 → 32），并把文字块整体下移到桌线以上，别压在窗框竖线上。
3. CTA 只留 `Open room` 一颗，`Start at Foundations` 降为文字链，Export 收进 W3 的溢出菜单。
4. `Preview` 浮动按钮 ≤480 改 `position:sticky` 或直接隐藏（hero 下沿已无空间）。

---

## W5 · spec §10 缺 ≤380 尺寸阶梯（P3）

`design-spec.md` §10 现有阶梯到 380 就断了，380 以下全是继承值。补一档：

| token | ≥380 | ≤380 |
|---|---|---|
| `--space-page` | 16 | 12 |
| `--type-display` | 32 | 26 |
| `--size-target` | 48 | 48（不变，命中区不许缩） |
| 章 tab | 图标 + 文字 | 仅图标 |

---

## 不做 / 已定
- `data-dock` 默认值：**保持关闭**（R117 原单口径），不改。
- hero 底图不重画，只修对位；若要重画窗格让中梃避开标题，另开单。
