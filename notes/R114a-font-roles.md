# R114a · 字体语义角色（body / label / numeric）

> 编号：R114a ｜ 状态：**已落码 · 待验收** ｜ 日期：2026-12-20 ｜ 分支：`design-tweaks`

> 编号唯一化：**R114a**（原始编号 R114 同日有 3 份；同组：R114b-topnav.md、R114c-radius-and-card.md）。索引见 `notes/INDEX.md`。

日期：2026-12-20 ｜ 分支：design-tweaks ｜ 状态：**已施工，待验收** ｜ 关联：R113（DM Sans 落地后撤回）

## 0. 一页摘要

| 项 | 结论 |
|---|---|
| 病根 | token 只有「值」没有「用途」：`components.css` 53 条 `font-family` 里 34 条直写 `var(--font-mono)`，`storybook-ui.html` / `index.html` 各 94 条、`house-app.html` 10 条页面级复制；再叠一条高优先级「控件收口」块，改 token 不生效 |
| 处方 | 加 3 个语义角色 `--font-body` / `--font-label` / `--font-numeric`，全部指回 L1 primitive；232 处声明按角色归位；门禁新增 UI-26「只许 `var(--font-*)`」 |
| 效果 | **本次零视觉变化**（三角色今天同源，全是 DM Mono）；以后换字族 = 改 `--font-primitive-text` 一档，body + label 同时生效，数字档不动 |
| 验收 | contrast 0/0、house 0/0、check-ui **18**（= 改前基线，UI-26 报 0）、preflight 5 FAIL（既有） |
| 回滚 | 逐文件副本在 `/tmp/{components,storybook,index,house}.before-r114.*` |

## 1. 角色定义（写进 `tokens.css` L2，紧跟 `--font-mono`）

```css
/* R114 字体语义角色：换字族只动上面 3 个 primitive，页面与组件只认这三档 */
--font-body:var(--font-primitive-text);      /* 正文：段落、说明、卡片正文、弹窗正文 */
--font-label:var(--font-primitive-text);     /* 标签/控件：按钮、字段、列表行、菜单、tab、微标 */
--font-numeric:var(--font-primitive-mono);   /* 数值：色值、计数、ID、代码、标本注记 */
```

- `--font-text` / `--font-mono` 保留为兼容别名（v1 组件仍在引用），**新代码只写三角色**。
- 三角色今天都指向 DM Mono，所以渲染不变；要换正文只需把 `--font-primitive-text` 改成 `'DM Sans'`，body 与 label 一起走，numeric 保持等宽。

## 2. 归位规则（唯一口径）

| 角色 | 判定 | 落点举例 |
|---|---|---|
| `body` | 句子级文字 | `body`、`.sample .spec.body`、`.notice__text`、`.alert-dialog__text`、`.empty-state p`、`.nav-help p` |
| `label` | 控件与标签 | `.btn`、`.field`、`.list__row`、`.menu__item/.menu__row/.menu__cancel`、`.tabbar`、`.toggle`、`.pillbar__item`、`.hint`、`.field-note`、`em`、`.item-card p`、`#card-*`、`.me__name`、`.topnav` 系列 |
| `numeric` | 数值与注记 | `.spec-*`、`.palette-*`、`.ramp-*`、`.swatch`、`.meta-label`、`.stat__head`、`.note`、`.type-*`、`.badge`、`.tag`、`.chip`、`.foot`、`.version` |

## 3. 逐文件改动

| 文件 | 改动 | 计数 |
|---|---|---|
| `design-system/tokens.css` | 新增 3 个角色键（L2，指回 L1） | +3 键，0 处值变化 |
| `design-system/components.css` | `var(--font-mono)` → `var(--font-label)` / `var(--font-numeric)`；`body`、`.sample .spec.body(.mute)` → `var(--font-body)` | label 20 / numeric 14 / body 3 |
| `storybook-ui.html` | 同上，含 `body`、`.nav-help p`、`.theme-review-bars figcaption` | label 49 / numeric 45 / body 2 |
| `index.html` | 同上 | label 49 / numeric 45 / body 2 |
| `house-app.html` | 同上 | label 8 / numeric 2 |
| `design-system/spec/design-spec.md` | §2.3 新增「字体只有三个用途角色」一条 | +1 条 |
| `tools/check-ui.mjs` | 新增 **UI-26**：三角色必须存在且指回 L1；`components.css` + 三页的 `font-family` 只许 `var(--font-body/label/numeric/display/pixel/system)` 或 `inherit`，出现字面量即报错。UI-13 / UI-14 的字族白名单补三角色 | +1 规则，白名单 +3 |

保留未动：「控件收口」块（L1080）仍在，但它现在写的是 `var(--font-label)`，不再是硬编码字族 —— 它承担 14/1 的字号归一并与角色不冲突，删它风险大于收益，留待下一次字号收敛时处理。

## 4. 验收

| 项 | 命令 | 结果 |
|---|---|---|
| 对比度 | `node tools/check-contrast.mjs` | 0 error / 0 warn（25 键，夜昼成对） |
| house | `node tools/check-house.mjs` | 0 / 0 |
| UI 门禁 | `node tools/check-ui.mjs` | **18**（改前基线 18；UI-26 = 0 报错） |
| 预检 | `node tools/preflight.mjs` | FAIL 5 项（doc S6 / fonts / base / conformance / ui 运行时，均既有） |
| 视觉不变 | 三页计算字族探针 | index / storybook / house：`body` `DM Mono`、`.btn` `DM Mono`、`.field` `DM Mono`、`.list__row` `DM Mono`、`.item-card h3` `Doto` |

## 5. 回滚

```
cp /tmp/components.before-r114.css  design-system/components.css
cp /tmp/storybook.before-r114.html  storybook-ui.html
cp /tmp/index.before-r114.html      index.html
cp /tmp/house.before-r114.html      house-app.html
# tokens 只需删掉 3 个角色键；spec 删 §2.3 新增条；check-ui 删 UI-26 段与白名单 3 项
```

## 6. 下一步（本单不做）

1. **换字族**：改 `--font-primitive-text` 一行（DM Sans 或其它），验收即 R113 那套截图 + 门禁。
2. **字号收敛**：把「控件收口」块拆成 `--type-control` 角色，消掉 L1080 的优先级覆盖。
3. **页面瘦身**：三页各 94 条本地样式回抽 `components.css`，页面只留布局（预计减 250+ 行）。
4. UI-26 可再收紧：禁止在 `@media` 内重定义字体族。
