# R185 · DS-04 尺寸裸 px 映射表（只出表，不改 CSS）

> 实测日期 2026-12-21（`design-tweaks`）。扫描口径：`design-system/components.css` 里
> `height|width|min-height|min-width|font-size|gap|line-height: <n>px`，已排除 1/2px 发丝与 `@media` 条件里的像素。
> **实到 93 处**（工单记 105 处，差额来自并行线改动与本轮口径收紧，以本表为准）。

## 汇总

| 去向 | 处数 | 说明 |
| --- | --- | --- |
| 已有键 | 65 | 值在 tokens 里有同值键，施工单直接换名字 |
| 新增角色键提案 | 14 | 同属性同值 ≥2 处才提，命名 `--size-{role}-{n}` |
| 一次性 | 14 | 单条规则、无复用，不进 token，组件内注释说明 |

## 提案明细

| 提案 | 处数 | 当前行 |
| --- | --- | --- |
| `--size-control-40`（控件高 40） | 9 | 285 · 1270/1271/1272/1288/1339/1347（+369/1051 的高度侧） |
| `--size-thumb-40`（宽 40） | 3 | 369 · 1051 · 1367 |
| `--size-control-15`（高 15） | 2 | 32 · 36 |

## 全表

| 行 | 现值 | 去向 | 命中的键 / 提案 | 上下文选择器 |
| --- | --- | --- | --- | --- |
| 32 | `height: 15px` | 新增提案 | --size-control-15（2 处） | .status .levels |
| 36 | `height: 15px` | 新增提案 | --size-control-15（2 处） | .status .levels svg |
| 40 | `height: 11px` | 一次性 | — | .status .cell i:nth-child(2) |
| 135 | `width: 20px` | 已有键 | --size-tag | .btn>* |
| 135 | `height: 20px` | 已有键 | --size-tag | .btn>* |
| 208 | `width: 20px` | 已有键 | --size-tag | .btn--icon.btn--lg |
| 208 | `height: 20px` | 已有键 | --size-tag | .btn--icon.btn--lg |
| 210 | `width: 24px` | 已有键 | --size-24 | .btn--icon.btn--sm .glyph |
| 210 | `height: 24px` | 已有键 | --size-24 | .btn--icon.btn--sm .glyph |
| 246 | `width: 24px` | 已有键 | --size-24 | .demo-tool.btn--lg |
| 246 | `height: 24px` | 已有键 | --size-24 | .demo-tool.btn--lg |
| 282 | `height: 48px` | 已有键 | --size-target | .tab-group |
| 285 | `height: 40px` | 新增提案 | --size-control-40（9 处） | .tabbar .pillbar__item |
| 353 | `min-height: 240px` | 一次性 | — | .empty-state |
| 357 | `width: 48px` | 已有键 | --size-target | .empty-state .glyph |
| 357 | `height: 48px` | 已有键 | --size-target | .empty-state .glyph |
| 361 | `width: 22px` | 一次性 | — | .empty-state .glyph |
| 361 | `height: 22px` | 一次性 | — | .empty-state .glyph |
| 366 | `min-height: 160px` | 一次性 | — | .empty-state--inline |
| 369 | `width: 40px` | 新增提案 | --size-thumb-40（3 处） | .empty-state--inline |
| 369 | `height: 40px` | 新增提案 | --size-control-40（9 处） | .empty-state--inline |
| 370 | `width: 20px` | 已有键 | --size-tag | .empty-state--inline .glyph |
| 370 | `height: 20px` | 已有键 | --size-tag | .empty-state--inline .glyph |
| 479 | `width: 20px` | 已有键 | --size-tag | .btn:disabled |
| 479 | `height: 20px` | 已有键 | --size-tag | .btn:disabled |
| 485 | `width: 24px` | 已有键 | --size-24 | .btn--sm .loader |
| 485 | `height: 24px` | 已有键 | --size-24 | .btn--sm .loader |
| 749 | `width: 16px` | 已有键 | --size-16 | .list__chevron |
| 749 | `height: 16px` | 已有键 | --size-16 | .list__chevron |
| 1014 | `width: 320px` | 一次性 | — | .alert-dialog |
| 1038 | `height: 120px` | 一次性 | — | .alert-dialog__media |
| 1051 | `width: 40px` | 新增提案 | --size-thumb-40（3 处） | .alert-dialog__badge |
| 1051 | `height: 40px` | 新增提案 | --size-control-40（9 处） | .alert-dialog__badge |
| 1184 | `line-height: 16px` | 已有键 | --type-pixel-sm | .hint |
| 1188 | `line-height: 16px` | 已有键 | --type-pixel-sm | .on-wall |
| 1194 | `line-height: 16px` | 已有键 | --type-pixel-sm | .item-card h3 |
| 1197 | `line-height: 16px` | 已有键 | --type-pixel-sm | .item-card .card-head span |
| 1198 | `line-height: 16px` | 已有键 | --type-pixel-sm | .item-card p,.item-card .card-text |
| 1202 | `line-height: 16px` | 已有键 | --type-pixel-sm | #box-title,.item-card #box-title |
| 1205 | `line-height: 16px` | 已有键 | --type-pixel-sm | #card-state,#card-place,#card-no,#card-text |
| 1207 | `line-height: 16px` | 已有键 | --type-pixel-sm | .note |
| 1211 | `width: 8px` | 已有键 | --size-mark-dot | .sample .spec.body.mute |
| 1211 | `height: 8px` | 已有键 | --size-mark-dot | .sample .spec.body.mute |
| 1217 | `gap: 10px` | 一次性 | — | .checkmark |
| 1220 | `min-height: 132px` | 已有键 | --size-scrim | .card-specimen |
| 1222 | `min-height: 104px` | 一次性 | — | .spec-frame |
| 1224 | `min-width: 280px` | 已有键 | --size-aside | .card-specimen[data-specimen="selection"] .spec-frame |
| 1225 | `min-height: 96px` | 一次性 | — | .card-specimen[data-specimen="selection"] .choice |
| 1226 | `min-height: 120px` | 一次性 | — | .card-specimen[data-specimen="slider"] .spec-frame |
| 1232 | `gap: 4px` | 已有键 | --space-4 | .spec-frame > * |
| 1232 | `height: 32px` | 已有键 | --size-32 | .spec-frame > * |
| 1234 | `min-width: 56px` | 已有键 | --size-nav | .spec-rail::-webkit-scrollbar |
| 1234 | `height: 28px` | 一次性 | — | .spec-rail::-webkit-scrollbar |
| 1238 | `height: 32px` | 已有键 | --size-32 | .spec-chip:focus,.spec-chip:focus-visible |
| 1243 | `gap: 8px` | 已有键 | --space-8 | .spec-matrix[hidden] |
| 1251 | `gap: 8px` | 已有键 | --space-8 | .bento.is-matrix-open #icon-row |
| 1253 | `gap: 8px` | 已有键 | --space-8 | #button-states .spec-rail .spec-chip |
| 1255 | `gap: 4px` | 已有键 | --space-4 | .spec-matrix .on-wall |
| 1255 | `height: 32px` | 已有键 | --size-32 | .spec-matrix .on-wall |
| 1256 | `height: 32px` | 已有键 | --size-32 | .spec-select |
| 1257 | `width: 24px` | 已有键 | --size-24 | .spec-step |
| 1257 | `height: 24px` | 已有键 | --size-24 | .spec-step |
| 1260 | `height: 32px` | 已有键 | --size-32 | .spec-step:focus,.spec-step:focus-visible |
| 1262 | `gap: 16px` | 已有键 | --space-16 | .spec-select select:focus,.spec-select select:focus-visible |
| 1265 | `gap: 8px` | 已有键 | --space-8 | .spec-inline--tab |
| 1268 | `line-height: 16px` | 已有键 | --type-pixel-sm | .spec-inline--tab .phone |
| 1270 | `height: 40px` | 新增提案 | --size-control-40（9 处） | .spec-caption |
| 1271 | `height: 40px` | 新增提案 | --size-control-40（9 处） | .spec-rail |
| 1272 | `height: 40px` | 新增提案 | --size-control-40（9 处） | .spec-chip |
| 1288 | `height: 40px` | 新增提案 | --size-control-40（9 处） | .pillbar |
| 1297 | `height: 48px` | 已有键 | --size-target |  |
| 1321 | `height: 32px` | 已有键 | --size-32 | .pillbar__thumb |
| 1339 | `height: 40px` | 新增提案 | --size-control-40（9 处） | .pillbar__thumb::before |
| 1346 | `min-width: 88px` | 一次性 | — | .pillbar__scroll::-webkit-scrollbar |
| 1346 | `height: 32px` | 已有键 | --size-32 | .pillbar__scroll::-webkit-scrollbar |
| 1347 | `min-width: 112px` | 一次性 | — | .pillbar__item |
| 1347 | `height: 40px` | 新增提案 | --size-control-40（9 处） | .pillbar__item |
| 1364 | `width: 16px` | 已有键 | --size-16 | .pillbar__label |
| 1364 | `height: 16px` | 已有键 | --size-16 | .pillbar__label |
| 1365 | `width: 16px` | 已有键 | --size-16 | .pillbar__icon |
| 1365 | `height: 16px` | 已有键 | --size-16 | .pillbar__icon |
| 1366 | `width: 32px` | 已有键 | --size-32 | .pillbar__icon svg |
| 1367 | `width: 40px` | 新增提案 | --size-thumb-40（3 处） | .pillbar--icon-only .pillbar__item |
| 1368 | `width: 16px` | 已有键 | --size-16 | .pillbar--icon-only[data-size="md"] .pillbar__item |
| 1368 | `height: 16px` | 已有键 | --size-16 | .pillbar--icon-only[data-size="md"] .pillbar__item |
| 1369 | `width: 24px` | 已有键 | --size-24 | .pillbar--icon-only .pillbar__icon |
| 1369 | `height: 24px` | 已有键 | --size-24 | .pillbar--icon-only .pillbar__icon |
| 1370 | `width: 24px` | 已有键 | --size-24 | .pillbar--icon-only[data-size="md"] .pillbar__icon |
| 1370 | `height: 24px` | 已有键 | --size-24 | .pillbar--icon-only[data-size="md"] .pillbar__icon |
| 1450 | `height: 44px` | 已有键 | --size-row | .pillbar[data-variant="bar"] |
| 1455 | `height: 44px` | 已有键 | --size-row | .pillbar[data-variant="bar"] .pillbar__scroll |
| 1459 | `height: 44px` | 已有键 | --size-row | .pillbar[data-variant="bar"] .pillbar__item |
| 1506 | `height: 8px` | 已有键 | --size-mark-dot | .nav__meta |

## 施工纪律（下一单用）

1. 只换值不改结构：一行一处 `var(--key)`，改完 `node tools/sync-storybook-entry.mjs` + `preflight`。
2. 已有键优先语义键：24 → `--size-icon`、48 → `--size-target`、44 → `--size-row`，不要挑同值的 `--space-*`。
3. 提案键要等 Designer 确认再落 `tokens.css`，本单**不动 CSS**。
