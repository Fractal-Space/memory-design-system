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

---

## 回执 · 2026-12-21（本线施工）

**结论：W4 全落、W5 以「不越字阶」的方式落、W1 收口径（零位移）、W2/W3 判定为已被前序吃掉，不再重复改。** 门禁 `preflight` 11/11 PASS。

### W4 · hero@375/320（真改，原状是坏的）

改在 `@media (max-width:560px)` 与新增的 `@media (max-width:380px)`，**且必须写在 `storybook-ui.html` 中段 `.hero{height:min(720px,…)}` 之后**：同选择器同特异性、靠后胜，写前面会被盖回 720（第一次落码就踩了这个，实测 hero 仍 720）。

| 项 | 改前（375×812） | 改后 |
|---|---|---|
| hero 盒 | 343×720 @(16,73) | 351×620 @(12,69)（≤380 档） |
| CTA | `Open room` 110 + `Start at Foundations` 206 一行，`Export` 84 **掉第二行居中** | 两颗同一行，x 26…350（居左起 18），`Export` 撤 |
| 统计条 | y≈660–712，被浮动 `Contents/Preview` 药丸（y≈745–793）压住，`19 components` 被切 | 贴底 80 → y 544…612，与药丸无交叠 |
| 文字块 | h1 30 直接压在窗格中梃上 | `hero-copy::before` 改**上下羽化雾带**（`linear-gradient` 14%→86%，`inset:-44px -80px`，雾面 = `surface-default` 90%），窗上沿与地面仍露 |

- `Export` 撤的判据：它已在 `⋯`（`#nav-menu`）的 **Export variables** 里，hero 第三颗是 ≤560 时被 `display:inline-flex` 复活出来的孤儿。改 `display:none` 并留注释，i18n 词条不动。
- 试过但否掉的两种做法：① 96% 径向遮罩 → 整幅发灰、窗被糊掉；② 圆角磨砂底卡（`surface-overlay` + `blur`）→ 读作"卡"，违反「窄屏只撤不加」。最终用雾带，不加卡不加边。
- 320×720 实测：hero 296×620 @(12,69)，两颗 CTA 换行成两行（居左），统计条完整；`.brand__type` 隐藏后顶栏 12…308 无重叠（品牌 52→24）。

### W5 · ≤380 阶梯（落成可执行的值，不是票面 32→26）

- 票面要 `--type-display` 32→26，但字阶只有 **12/14/18/20/30/40/60 七档，没有 26**。按 §2.1「字阶只向下引用」不改档，≤380 标题保持 `--type-display-m`（30），并在 spec 里把「要 26 必须先加档」写成硬规则（不许在媒体查询写裸 px）。
- 实落：`main` 内距 20→16（12/16/88）、hero 边距 16→12、hero 高度 `min(100svh−116, 620)`、统计条贴底 76、顶栏内距 12、品牌只留 mark。
- spec 新增 **§4.7 响应式阶梯**（六档表格 + 四条硬规则 + 断言口径）与 §10 **v2.5** 行。

### W1 · 对位（收口径，零位移）

- `const FALLBACK_Y={'frame':.300}` → **`HANG`**，并写清「相框挂墙、没有落座面，.300 是墙高比例」。
- **没有**按票面改成 `oy+dh*(300/1015)`：1440 下 `oy=-224.9`，那一点算出来 y≈7，相框会飞到天花（实测差值 161px）。所以只改名 + 注释，像素零变化。
- 1440 复测：hero 1392×560 @(24,81)，面线 sill 379 / desk 482 / floor 533，CTA y 484 —— 与改前一致。

### W2 / W3 · 判定已被前序满足，不改

- W2（顶栏 1440）：`.brand__mark` 24 + `r8` 基线已存在（desktop 覆盖 28）、`.brand__meta` 已 `display:none`（R128 D1）。
- W3（顶栏 375）：只剩 brand + 两章 tab + `⋯`，菜单含 Appearance / Language / **Export variables** / Review / Open room / Legacy（R147/R166 已收）。

### 门禁与证据

- `preflight`：**PASS 11/11**（conformance / ui / contrast / doc / house / fonts / radius / source / elevation / sync / workbench）；`sync` 已跑 `tools/sync-storybook-entry.mjs`，index 与 storybook-ui 双写一致。
- 截图（后台 headless，dpr2，禁动画）：`preview/p2/r129-hero-1440.png`、`r129-hero-375.png`、`r129-hero-320.png`。

### 遗留

- **OPEN-129a**：320 下 `scrollW = 344`（横向滚 24px），源是章节内容里的演示块（`figure` / `.on-wall` 右缘 344、`.pillbar__item` 溢出），不在 hero/顶栏；试过把内距改回 20 反而 348，故保持 16。要修需动章节演示块宽度，另开单。
- **OPEN-129b**：W1 票面要的「八件底边 vs 面线自动断言」没加。`tools/check-hero.mjs` 只覆盖 `archive/v1`，`check-workbench` 是 1440 结构门禁；加 375 hero 断言要给 workbench probe 加第二视口，属新工单。
