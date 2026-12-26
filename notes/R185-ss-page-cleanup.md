# R185 · 页面层合规收口（SS-1 open 8 + 文档站裸值）

> 状态：**待施工（只出单，未动码）** ｜ 日期：2026-12-21 ｜ 分支：`design-tweaks`
> 影响文件：`storybook-ui.html`（style 块 + 页面脚本）、`design-system/pill-tab.js`（接 DOM 生成）、`house-app.html`（`#palette-popup` 两处覆盖 + `buildGroups()` 脚本造 `menu__group`）
> 是否改码：**是**（未动）｜ 上游：R139（Preview 统一，施工中）· R182（token 语义层收口）
> 位次：R139 收口后再动本单，两者都碰 storybook 的 Preview 段

## 0. 复制即用 prompt

```text
【流转】助手起草 → designer 复核 → 执行者施工，按 A→F 分段，段间停一次报数字。

在 /Users/d502/Desktop/apg/roomful（macOS，Bash，分支 design-tweaks）执行 notes/R185-ss-page-cleanup.md。

只改：storybook-ui.html 的 <style> 与页面脚本、design-system/pill-tab.js 的 DOM 生成侧、house-app.html 的 #palette-popup 两处覆盖与 buildGroups() 脚本造 DOM
禁改：tokens.css 任何键值；components.css 的组件 face；index.html（生成物，改源后跑 sync）
不 commit、不 push、不建子 agent；不操控用户浏览器；截图/探针后台 headless（独立 profile，结束删除）。
每段结束跑 node tools/preflight.mjs 并报「SS open 数量 + 本段 error 数」。
```

## 1. 一句话

`preflight` 十项全绿，但 `check-single-source` 还有 **8 条 open**（6 条页面脚本造组件：5 处 sb pillbar + 1 处 house `menu__group`；2 条页面覆盖组件 face），文档站另有 **18 处直挑 L1 裸阶、15 处 `!important`、19 行裸动效时长**——这些门禁当前不阻断，属「绿着但不对」。本单按 Playbook 分层把它们收干净。

## 2. 事实（2026-12-21 实测，去注释口径）

先纠正一个流传的口径：**`components.css` 是干净的**。先前统计到的 7 处 hex / 1 处 rgba / 6 处 ms 全部在注释里（301 / 336 / 497 / 566 / 1484 等行），去注释后 **0 违规**。违规只在页面层。

| 类别 | 数量 | 位置 |
| --- | --- | --- |
| SS-1 [build] 页面脚本造组件 DOM | 6 | `storybook-ui.html:1376/1380/2765/2771/2778`（pillbar__scroll/item）；`house-app.html:2890`（`buildGroups()` 挂 `menu__group`/`pal-group`/`pal-grid`/`pal-swatch`/`pal-use`） |
| SS-1 [overlap] 页面覆盖组件 height | 2 | `house-app.html` `#palette-popup .sheet__body`(height) / `.sheet__panel`(height, min-height) |
| 直挑 L1 裸阶 | 18 | `575`、`607`（材质演示 2）；`780/781/795/804/814/815/828/840/886`（hero 段）；`1826–1830`（色板 demo 5） |
| `!important` | 15 | `841`(×2)、`1041`、`1154`、`1291`、`1296`、`1297`、`1298`、`1301`(×3)、`1304`(×2)、`1305`、`1318` |
| 裸动效时长 | 19 行 | `635 260ms`、`645 220ms`、`651 1.4s`；`854–860` 八处 5.2–10.4s；`815 18s`、`830`；`1393/1395/1413/1415` 的 `0s` |
| mask 用 `#000` | 8 | `-webkit-mask-image:linear-gradient(90deg,#000 …)` —— 遮罩色不参与渲染，属技术必需 |

## 3. 施工

### A · 6 处页面脚本造组件 DOM → 挪进 L3 共享脚本

| # | 位置 | 现值 | 改为 |
| --- | --- | --- | --- |
| A1 | `storybook-ui.html:1376/1380` | 页面脚本 `createElement('div'/'button')` + `pillbar__scroll`/`pillbar__item` 类名 | 调 `pillTab.build(el, {items})`，DOM 生成侧进 `design-system/pill-tab.js` |
| A2 | `2765/2771/2778` | 同上（第二处标本） | 同上，同一 API |
| A3 | `house-app.html:2884–2910` `buildGroups()` | 页面脚本 `createElement` 造 `.pal-group`/`.menu__group`/`.pal-grid`/`.pal-swatch`/`.pal-use`，swatch 挂 `role=button` + click/keydown 事件 | 分组标题 `menu__group` 不再由页面脚本直接挂；调色板分组选择器的 DOM 生成与事件绑定抽到 L3 共享脚本（若仅 house 一处复用，先记缺口，不就地复制一套类名） |

依据：SSOT §1 L3——页面脚本禁止 `createElement` + 组件类名造第二份实现；`pill-tab.js` 已管滑块与 aria 同步，缺的正是 DOM 生成侧。

> **OPEN-185-A3**：调色板分组选择器是否已有可复用的共享脚本承载；若没有，是新建 palette 选择器脚本，还是先把 `menu__group` 改为静态标记、选择器留页面私有（类名不撞组件、不写裸值）。评审定。

### B · `#palette-popup` 两处 height 覆盖 → 交回组件（L2）

| # | 位置 | 现值 | 改为 |
| --- | --- | --- | --- |
| B1 | `house-app.html` `#palette-popup .sheet__body` | 页面写 `height` | 删；由宿主容器 `max-height` + 内容推导 |
| B2 | `house-app.html` `#palette-popup .sheet__panel` | 页面写 `height`、`min-height` | 删；如确需定高，提升为 `.sheet` 的 `data-size` 变体 |

依据：红线「页面重写组件 face」。B 段与 R176 P1 的 `.menu--sheet` 打开态证据同批做，可一次验完。

### C · 18 处裸阶 → 语义角色（L1）

| 簇 | 位置 | 处理 |
| --- | --- | --- |
| 材质演示 | `575`（`.edge-box[data-edge="seat"]` 混 `violet-700`）、`607`（`.material-glass` 渐变） | 换 L2：`--color-action-primary` / `--color-feedback-info`；确实要阶差的，走提案新增 `--color-material-*` 角色 |
| hero 段 | `780/781/795` 局部变量 `--hero-*` 指向 `ink-950`/`sand-50`；`804/814/815/828/840/886` 直接调用 | 局部变量本身允许（作用域单实例），但**取值必须走 L2**：新增或复用 `--color-surface-inverse` / `--color-text-on-inverse` 一类角色，不在页面直挑 primitive |
| 色板 demo | `1826–1830` | **豁免**：色板演示本就要展示原始阶，按 R182 口径登记，不参与计数 |

### D · 15 处 `!important` → 特异性或顺序

| 位置 | 现值 | 处理 |
| --- | --- | --- |
| `841` | `.hero-object canvas{outline:none!important;animation:none!important}` | 改 `:where()` 降权或提高选择器特异性 |
| `1041`、`1318` | `.bento > .card{grid-column:1/-1!important}` | 用 `.workbench .bento > .card` 前缀即可，不需 `!important` |
| `1154` | `.preview-source-hidden{display:none!important}` | 与 R139 的 Preview 协议合并处理，由统一机制给 `hidden` |
| `1291`–`1305` | `.workbench main .chapter` / `.hero` 的一段覆盖（`padding:0!important`、`height:560px!important` 等） | 这批是「工作台里压扁章节」的补丁堆，应按 Playbook auto layout 铁律改成由容器高度推算，不写死 560 |

### E · 裸动效时长 → `--motion-*`

- `635 260ms` / `645 220ms` / `651 1.4s`：boot 段，进 `--motion-enter` / 新增 `--motion-boot`。
- `854–860` 八处物件呼吸（5.2/6.4/7.2/9.6/10.4s）：属环境动效，新增 `--motion-ambient-{s,m,l}` 三档，别八个数各写一遍。
- `815 18s`、`830`：同上。
- `1393/1395/1413/1415` 的 `visibility 0s linear`：**豁免**，`0s` 是「立即切换」的技术表达。

### F · mask `#000` 8 处

登记为豁免（遮罩不参与渲染，颜色值无语义）。若后续要做主题化遮罩，再统一。

## 4. 可测断言（写进门禁，不靠肉眼）

1. `check-single-source`：**open 8 → 0**（note 不增）。
2. 新增 `check-dom-balance` 或 `check-ui` 一条：`storybook-ui.html` 的 `<style>` 去注释后 `!important` 计数 = **0**（豁免行白名单显式列出）。
3. 新增一条：页面 `<style>` 内 `var(--color-<族>-<数字>)` 计数 = **0**（色板 demo 段整段白名单）。
4. 新增一条：`transition`/`animation` 里的裸时长计数 = **0**（`0s` 与 `--motion-*` 豁免）。
5. `preflight` 仍 **11/11 PASS**；`check-workbench` 33 卡 W1–W4 不回归。

## 5. 不做清单

- 不动 `tokens.css` 任何既有键值（新增角色键另开提案，且受 26 键封顶约束）。
- 不改 `components.css` 的组件 face（本单只删页面覆盖）。
- 不手改 `index.html`，改源后跑 `node tools/sync-storybook-entry.mjs`。
- 不合并单点补丁：C/D/E 三段必须一次改完同一簇，不做「先修一处试试」。
- 不动 `archive/` 与 `preview/`。

## 6. 回执（施工后填）

- 改动文件 + 指纹：
- SS-1 open 前后：
- `!important` / 裸阶 / 裸时长 前后计数：
- preflight：
- 未决项：
