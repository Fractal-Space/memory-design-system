# SB98 — Color Inspector 去 Copy token 按钮与外层框

## 问题

- Primitives / Roles 的右轨 Preview 各有一行 `Selected step · Copy token` 头部，头部用一个 `.palette-inspector__head` flex 容器包住。
- `.palette-preview` 再给色阶 ramp 套一层 `10px padding + 1px line-2` 框；右轨实际是「头部 + 框 + 色阶 + 读数」四层。
- 中栏色带 / role 色块已经承接选中状态，copy 动作应就近放在中栏，不需要右轨再放一次按钮。

## 改动

- 删除 Primitives 与 Roles 的 `Copy token` 按钮和 `palette-inspector__head` 整行；右轨不再出现“Selected step/role”标签。
- 删除 `.palette-preview` 外层框，改为无边框 `.palette-ramp`，直接放 ramp + token + hex + use；右轨少一层容器。
- 中栏 `.ramp-family` 点击改为“选中 + 复制该族代表阶”；`.role-swatch` 点击改为“选中 + 复制该角色 token”。右轨 ramp 阶格点击仍复制。
- `aria-label` / `title` 补 token 名与 click to copy 提示；不新增视觉按钮。
- CSS 清理 `.palette-inspector__head`、`.palette-key`、`.palette-copy` 与 `.palette-preview` 断点规则。

## 验收

- `node tools/check.mjs`：0 error / 1 warn（notes 多文件，既有多线）。
- `node tools/check-ui.mjs`：2 error，均为既有/并发线（icons 26/16、house glass）。
- 自检：右轨层级 `ramp > token > hex > use`；无新增 padding；≤1180 / ≤719 规则同步改到 `.palette-ramp`；中栏 title 为英文系统串。
- 快照：`archive/storybook-ui-2026-11-29-1823-inspector-simplified.html`。
