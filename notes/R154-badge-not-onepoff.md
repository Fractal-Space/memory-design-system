# R154 · 序号徽标改走 `.badge` 组件（不许一次性类）

状态：**待施工**。本单只记录，代码未改（我试改过一行 `border-radius`，已回退）。
触发：用户截图层示 `01 feedback` 的紫色方块是直角，问「这就是你说的改好了？」；并明确要求 **用对应组件，不要现场补圆角**。

## 1. 根因：绕过了现成组件

`storybook-ui.html:452`
```css
.tier-pill{display:grid;place-items:center;width:24px;height:20px;background:var(--color-action-primary);color:var(--color-text-on-action);…}
```
- 这是**页面里自己写的一次性类**，不走 `design-system/components.css`。
- 后果：没有圆角、没有 `line-5` 边、没有 `--sheen-face-action` 主操作面光泽 —— 与 `material-spec` §3「凸起面」不一致，且尺寸 `24×20` 不是组件档位。
- 现成正确件存在：`.badge`（`components.css:1451`，高 `--space-24`，`border-radius:var(--radius-8)`）＋ `.badge--solid`（`1459`，主操作填色 + `line-5` 边 + `on-action` 字）。

## 2. 改法（唯一正解）

4 处替换，`storybook-ui.html` 约 `1854 / 1861 / 1868 / 1875` 行：

```html
<!-- 前 -->
<span class="tier-pill">01</span>
<!-- 后 -->
<span class="badge badge--solid">01</span>
```

然后**整条删除** `.tier-pill{…}` 规则（`452` 行），`grep -n "tier-pill"` 必须为 0。

- 不要改 `.badge` / `.badge--solid` 本身。
- 不要给 `.tier-pill` 补 `border-radius` —— 那是把一次性类续命。
- 字号沿用 badge 的 `--type-micro`，不再自写 `font-synthesis:none`。

## 3. 验收数字

1. `grep -c "tier-pill" storybook-ui.html` → **0**
2. `.badge--solid` 计数 → **4**，计算 `border-radius` → **8px**，`height` → **24px**
3. 1440 下 motion 卡片里 `01…04` 四块视觉高度一致、与 `.badge` 样例页一致
4. `node tools/sync-storybook-entry.mjs` → `node tools/preflight.mjs` → **PASS**
5. `check-ui` / `check-conformance` 不新增 error

## 4. 顺带裁定：其余零圆角小色块（**保留，不改**）

全站静态扫描（`background` + 固定 `width/height` + 无 `border-radius`）结果：

| 选择器 | 尺寸 | 裁定 |
| --- | --- | --- |
| `.row i` | 28×28 | **保留方块**：space/form 章节的「一个单位」标尺，方块即语义 |
| `.meta-label::before` / `.rule-label::before` / `.tag-pill::before` | 4×4 | **保留**：像素标记点，方形是本套设计语汇 |
| `.boot__dots i` | 12×12 | **保留**：冷启动三像素点（用户已确认过） |
| `.checkmark` | 8×8 | **保留**：spec 明写「选中态方块，不是图标」 |
| `.hint-stage__handle` | 40×2 | **保留**：发丝提手，不是面 |
| `.workpreview__close` | 32×32 | **应改**：预览栏关闭键，走 `.btn--icon.btn--sm`（`components.css:206`，32×32），不要留在裸 `<button>` |

## 5. 门禁建议（防复发）

1. `check-single-source` 增加一条：**页面 CSS 里出现 ≥2 处同名一次性类、且语义与组件库现有类重合 → note 提示**（`.tier-pill` 属于典型）。
2. `check-surface-radius` 增加一条：**有背景色且 ≤96px 的块，若 `border-radius` 为 0，必须挂 `data-square` 白名单属性**，否则 error。这样上面 §4 的 5 个方块要靠标记显式声明「故意方的」。

## 6. 与其他单的关系

- R153（圆角 token 收口）已修 `--radius-4` 未定义 2 处，与本单不冲突。
- R152（i18n 双轨 + preview）与本单不冲突，可并行。
- 本单只动 motion 卡片里的 4 个 span + 1 条 CSS 规则，**不碰顶栏、目录、右栏**。

---

## 执行记录（2026-12-21 · 已落码 · 门禁 PASS）

- **4 处 `span.tier-pill` → `span.badge.badge--solid`**（motion 卡 01–04），删掉一次性类 `.tier-pill` 规则（`display:grid;width:24px;height:20px;…`）。
- **连带一处必改**：`.motion-tier` 的首轨写死 `24px`（就是给 24×20 的一次性 pill 留的死宽），换 badge 后 28 宽会被裁/溢出 → 首轨改 `auto`，媒体查询里那条 `24px 1fr auto` 同改。这是「轨道跟着组件走」，不是新增逐卡 override。
- 实测（rail 424 / 舞台 375，1440×900）：`span.tier-pill` **4 → 0**、`.badge--solid` **2 → 6**、badge 盒 **28×24**（r8）、badge 与文案间距 **10**（= grid gap）、行 `scrollWidth−clientWidth = 0`（行自身不溢出）。
- **遗留（不属本单）**：motion 卡在 rail 里横溢 —— `.workpreview__body` `scrollWidth 525 / clientWidth 423`，**+102px**，右侧 `--motion-feedback · 120ms` 会被裁。根因是 `.motion-tier` 轨道最小宽 `92+160+90` 之和就 > 351（换 badge 前是 497，本来就溢出），属 **R139 B「每卡 1 个能进 375 的预览源」** 与组件层容器查询（`components.css` 禁改）两件事，另立单。
- 门禁 `preflight` **PASS 9/9**；证据 `preview/p4/r154-badge.png`。
