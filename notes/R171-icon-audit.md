# R171 · 图标规范对账与补图（审计工单）

- 号：R171（领号 2026-12-21）
- 状态：**已落库（2026-12-21）**；preflight 10/10 PASS、check-ui 0 error、check-doc 0 error
- 上游基线：pixelarticons 2.4.2（GitHub `halfmage/pixelarticons`）；本地 `book` / `table` / `grid` 来自 npm 旧 prerelease 1.3.1-0（2.4.2 已更名/移除，保留旧源并在规范标注）
- 范围：R134 §1c 反转（base 默认）落地收口 + 注册表 / 源 SVG / 页面引用三方对账 + 上游可补候选盘点

---

## §1 三方对账结论（实测 2026-12-21）

### 1.1 页面引用 → 注册表：无缺失

在用 23 个图标名全部在注册表 28 键内，不存在「页面引用但注册表没有」。`uiIcon()` 查不到键返回空串，所以本单不补未被引用的图标。

### 1.2 注册表 28 键现状（当前 22 base + 6 sharp；目标 25 base + 3 sharp）

| 变体 | 注册表键 | 挂载 | 上游来源（实测） |
| --- | --- | --- | --- |
| sharp（现） | `sofa-sharp` | 底栏 Home / 上下文菜单 | 2.4.2 |
| sharp（现） | `images-sharp` | 底栏 Memory / 相册 | 2.4.2 |
| sharp（现） | `smile-sharp` | 底栏 Me | 2.4.2 |
| sharp（现） | `info-box-sharp` | 顶栏 Review 通知 | 2.4.2 |
| sharp（现） | `calendar-sharp` | 未挂载 | 2.4.2 |
| sharp（现） | `undo-sharp` | 调色板 Reset | 2.4.2 |
| base | `plus` / `minus` / `close` / `flag` / `moon` / `sun` / `arrow-down` / `arrow-up` / `chevron-right` / `check` / `home` / `gallery-thumbnails` / `box` / `frame` / `image` / `package` / `archive` / `monitor` / `copy` | 见 §1.3 | 2.4.2 |
| base | `book` / `table` / `grid` | `book` 1×（tweaks rail）；`grid` 6×；`table` 未挂载 | **npm 1.3.1-0** |
| base | `image` | 相册筛选 wall | 2.4.2 |

> 计数核对：`minus` 当前无任何 `data-icon` / JS 调用点（R132 已用 caret 顶替折叠加号），属「保留未挂载」；`table` / `package` / `copy` / `calendar-sharp` 同为保留未挂载。

### 1.3 源 SVG → 注册表：5 个孤儿源（未进注册表，页面也未引用）

| 源文件 | 注册表 | 说明 |
| --- | --- | --- |
| `album` | 否 | 2.4.2 有同名；规范未挂用途 |
| `chart-bar-big` | 否 | 2.4.2 有同名；旧图表类已下线 |
| `grid-2x2-2` | 否 | 2.4.2 有同名 |
| `play` | 否 | §4 line 264 已声明下线 |
| `user` | 否 | §4 line 264 已声明下线 |

### 1.4 上游溯源（逐 path 比对）

- 本地 base `sofa` / `images` / `smile` 与 2.4.2 逐 path **一致**（MATCH）。
- `book` / `table` / `grid` 与 npm 1.3.1-0 逐 path **一致**；2.4.2 无此名（见 §3-D4）。
- 其余本地源在 2.4.2 均 200，24 网格 `viewBox="0 0 24 24"` 校验通过。

---

## §2 已确认落地项：R134 §1c 反转收口（顺序不可反）

R134 §1c 已定为「默认 base，sharp 仅在源头无 base 时用并登记」，但代码仍停在旧口径。施工顺序（R134 §1c 固定，先 1 后 3，否则 68 处图标静默消失、门禁抓不到）：

1. **引用改名（68 处 sharp → base）**

   | 旧名 | 新名 | 分布（实测） |
   | --- | --- | --- |
   | `sofa-sharp` | `sofa` | storybook-ui 12、index 12、house-app 2 = 26 |
   | `images-sharp` | `images` | storybook-ui 11、index 11、house-app 3 = 25 |
   | `smile-sharp` | `smile` | storybook-ui 8、index 8、house-app 1 = 17 |

   - JS 模板内同步改：`storybook-ui.html:3941/3942`、`index.html:3936/3937`（上下文菜单 `mhIcon('sofa')` 锚点 + `row('sofa'…)` / `row('images'…)`）。
   - 已落地：`info-box` / `undo` 一并换上游 base（见 D1）；`calendar-sharp` 保留 sharp、未挂载。
2. **`tools/build-icons.mjs`**：`SHARP` 收窄为 `['calendar-sharp']`；`BASE_FALLBACK` 含 `sofa` / `images` / `smile` / `info-box` / `undo` / `languages` / `download` / `circle-info` 等 30 颗；脚本头部与生成模板改为「默认 base，无 base 才 sharp」。
3. **重建** `node tools/build-icons.mjs` → 31 个（30 base + 1 sharp），生成物 `design-system/icons.js` 未手改。
4. **校验**：
   - 全页 `data-icon` 无越界键（脚本核对 4 页）；`grep` 无旧 `*-sharp` 名残留。
   - headless 实拍底栏三键 16px：base 四角内缩未读成缺角，`memory`/`me` 字形完整（`preview/house/` 外的临时探针在 /tmp）。
5. **规范文档同步**（见 §4）：位置映射两处旧名、§4 表计数与口径、`minus` 未挂载、`grid` 误列下线清单。

---

## §3 决策与落地结果（2026-12-21 拍板）

### D1 · 三颗「仅 sharp」是否换上游 base —— 已换 `info-box` / `undo`，`calendar` 保留 sharp

R134 §1c 与规范原写 `info-box` / `undo` / `calendar`「只有 sharp 版」，**这是本地目录口径，上游 2.4.2 其实有 base**（24 网格，角部内缩 2px，与 sofa 同理）：

| 候选 base | 落地 | 说明 |
| --- | --- | --- |
| `info-box` | **换 base** | 拉取 `info-box.svg`；底栏/通知位 hydrated 2 处，16px 观感正常 |
| `undo` | **换 base** | 拉取 `undo.svg`；house-app Reset 2 处 hydrated |
| `calendar` | **保留 sharp** | 未挂载；`calendar-sharp` 为注册表唯一 sharp 例外，规范标注「本地仅备 sharp」 |

### D2 · ⋯ 菜单逐项图标 —— 已补

| 菜单项 | 落地图标 | 说明 |
| --- | --- | --- |
| Language | `languages` | 2.4.2 新拉源 |
| Export variables | `download` | 2.4.2 新拉源 |
| Review · House UI | `circle-info` | 2.4.2 新拉源；`bell` 未选 |
| Legacy site | `archive` | 本地已注册，直接挂 |
| Open room | `home` | 原有 |
| Appearance | 无逐项图标 | opener 仍用 `monitor` |

**已淘汰（不许再拉）**：
- `more-horizontal`：R166c 实测 16px 碎成空心环 `◌◌◌`，已撤。
- `gear`：路径坐标越出 0–24（`V24` / `H0` / `24V13`），不合 24 网格。
- `more-vertical`：九圆点密集，16px 风险同 `more-horizontal`。
- 硬规则：找不到合适就不加那颗钮，不画替代形状。

### D3 · 孤儿源清理 —— 保留存档，未删

`album` / `chart-bar-big` / `grid-2x2-2` / `play` / `user` 保留在源目录，`README` 与规范注明「未注册存档源」；不进 `build-icons.mjs` 名单。后续若确认无归档价值再移除。

### D4 · `book` / `table` / `grid` 版本对齐 —— 保留旧源 + 标注版本

三颗来自 npm 1.3.1-0 旧 prerelease，2.4.2 已无此名。本轮**保留旧源**，规范 §4 来源行与源目录 README 标注：其余取自 2.4.2，不混入第三套字形。未来对齐 2.4.2 时再替换 `book` → `book-open`、`grid` → `grid-3x3`；`table` 未挂载，可先退役。

> 注：`grid` 曾被误列 §4 旧图标下线清单，但页面在用 6 处，本轮已移出。

---

## §4 规范文档漂移清单（落库时同批改 `design-spec.md`）

| # | 位置 | 现状 | 落地 |
| --- | --- | --- | --- |
| 1 | §4 line 216 | 注册表计数 25 base + 3 sharp；生成物曾是 22 base + 6 sharp | ✅ 已改：31 个 = 30 base + 1 sharp（`calendar-sharp`） |
| 2 | §4 line 216 | `info-box` / `undo` / `calendar`「只有 sharp 版」 | ✅ 已改：`info-box` / `undo` 换 base；`calendar-sharp` 标注本地仅备 sharp |
| 3 | §4 line 258 / 263 | 位置映射写 `sofa-sharp` / `images-sharp` / `smile-sharp` | ✅ 已改为 `sofa` / `images` / `smile` |
| 4 | §4 line 230 | `minus`「折叠 JS 动态注入」 | ✅ 已改：保留未挂载（R132 折叠改用 caret） |
| 5 | §4 line 264 | `grid` 列旧图标下线清单 | ✅ 已移出下线清单 |
| 6 | §4 硬规则 | 豁免只列 iOS 状态栏系统符号 | ⏳ 待补：非控件图标（头像 sprite / loader 圆环 / 角色 SVG，见 §5）豁免定义 |

## §5 非字形集对象（非本轮改动，规范豁免待定义）

- `house-app.html:828/829`：平滑曲线角色 SVG（非像素块，非控件图标）。
- `house-app.html:949`：12×12 像素头像 sprite（rect 拼合，非注册表字形）。
- `storybook-ui.html:3743` / `index.html:3744`：loader 圆环动画 path（按帧切帧，非控件图标）。

以上不属于「第二套字形集」，但规范豁免条款目前没覆盖，需在 §4 补一条边界定义。

## §6 边界与遗留

- 本轮按用户授权直接落库：源 SVG（5 颗新拉）、`tools/build-icons.mjs`、`design-system/icons.js`（生成物重建）、`tools/check-ui.mjs` 门禁、`design-spec.md` 与源目录 README 表述。
- 遗留：§6 第 6 项非控件图标豁免定义待补；§5 角色 SVG / 头像 sprite / loader 圆环不进注册表；孤儿源（D3）保留存档未删。
- 禁改：页面内联自绘装饰/头像/loader（§5），不在本单范围。
