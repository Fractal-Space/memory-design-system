# R113a · 正文改 DM Sans（已撤回）

> 编号：R113a ｜ 状态：**已撤回** ｜ 日期：2026-12-20 ｜ 分支：`design-tweaks`

> 编号唯一化：**R113a**（原始编号 R113 同日有 2 份；同组：R113b-gate-baseline.md）。索引见 `notes/INDEX.md`。

日期：2026-12-20 ｜ 状态：**用户叫停，代码已全部回滚**

## 结论

当天按「正文字体改成 DM Sans」落地过一版（token L0 + 控件收口 + 12 个组件 + spec §2.2/§2.3 + check-ui UI-17/UI-20 口径），用户决定**暂不改字体**，已原样回滚到 R112 之后的 mono 状态。回滚后 `tokens.css` 与 R113 前逐字节一致（差异 0 行），`components.css` / `storybook-ui.html` / `design-spec.md` / `check-ui.mjs` 的字体相关改动逐条反向替换，门禁回到原基线。

## 回滚清单

| 文件 | 动作 |
|---|---|
| `design-system/tokens.css` | 用 R113 前副本整文件覆盖（`--font-primitive-text` 回 `'DM Mono'`、L2 注释回原文、`[data-theme="minimal"]` 恢复 `--font-text: var(--font-primitive-mono)`） |
| `design-system/components.css` | `.btn`/`.list__row`/`.menu__item`/`.menu__row`/`.menu__cancel`/`.field`/`.tabbar` 标签/`.toggle` 标签/`.pillbar__item`/`.item-card p`/`#card-*`/`.notice__title`/`.hint`/`em`/`.field-note` 全部回 `--font-mono`；L1080 控件收口块回 mono + `letter-spacing:.02em`；`.field` 回 `line-w2` + 像素字 12 |
| `design-system/spec/design-spec.md` | §2.2 Body/UI/Micro 字族列回 DM Mono；§2.3 恢复「DM Sans 在 v2 停用」原文 |
| `storybook-ui.html` | 字阶标本、lead 文案、Typing 卡描述、`.theme-review-bars figcaption` 全部回 DM Mono |
| `tools/check-ui.mjs` | UI-20 回「`--font-text` 必须指向 DM Mono / 页面不得出现 DM Sans」；UI-17 输入框回「必须 DM Mono」 |

## 回滚后门禁

- `check-contrast` 0 / 0（25 键，夜昼成对）
- `check-house` 0 / 0
- `check-ui` **18**（= R112 后基线；含既有 UI-09「导航应有 3 章，实测 2」、UI-17 三个 mono>14 节点、UI-23 两条）
- `.btn` 计算字族 `DM Mono`，index 页视觉与 R112 一致（`/tmp/r113_reverted.png`）

## 为什么这一改牵扯这么广（本次真正的发现）

1. **token 只管「值」，不管「用法」**：`components.css` 有 53 条 `font-family`，其中 34 条硬写 `var(--font-mono)`，只有 3 条走 `var(--font-text)`；token 翻了也不会传导。
2. **一条高优先级「控件收口」块**（L1080 `button,input,select,textarea,.btn,.field…`）把所有控件钉回 mono，盖过 `.btn` 自身声明 —— 只改 token 时按钮纹丝不动。
3. **页面各有一份复制**：`storybook-ui.html` 94 条、`index.html` 94 条、`house-app.html` 10 条本地 mono 声明，同一组件三处各写一遍。
4. **规范与门禁是反向锁**：spec §2.3 明文「DM Sans 在 v2 停用」，`check-ui` UI-20/UI-17 直接断言必须是 DM Mono；换字体必须同时改文本 + 脚本，否则门禁红。

**建议（未执行，待拍板）**：加语义层 `--font-body` / `--font-label` / `--font-numeric`，把 235 处声明收敛到 3 个角色；`check-ui` 加「font-family 只允许 `var(--font-*)`」；删掉控件收口块或改成 `font:inherit`；三页本地重复样式回抽 components.css。这样以后换字体 = 改 1 个 token + 跑门禁。
