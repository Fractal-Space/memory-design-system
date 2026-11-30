# SB101 — 卡片级 Tokens / Code 复制 CTA

## 问题

- 截图里的两个小按钮来自 `copy-manifest.js` 的 `.card-copy`，每张卡底部右侧注入 `Tokens` / `Code`。
- 旧样式 `height:24px`、`padding:0 8px`、`line-2` 边框、`surface-sunken` 底、12px 纯文字；没有 icon，看起来像卡片 tag，不像可点的 CTA。
- 用户反馈“太不明显、没有人能懂”，实际不是 Color 右轨的读数。

## 改动

- `.card-copy` 按钮：24 → 32px 高；`padding:0 6px`；`line-2` → `line-3`；`surface-sunken` → `surface-overlay`；文字用 primary，hover 边框/文字转 action。
- 每枚按钮前加 16px pixelarticons `copy`；label 仍为 `Tokens` / `Code`，`title` / `aria-label` 明确 Copy。
- 复制成功：label 换 `Copied / 已复制`，icon 换 `check`；失败换 `close`；1.2s / 1.6s 后恢复，toast 保留。
- 宽度按 190px 卡片校：`Tokens` 75 + `Code` 61 + 4 gap = 140 ≤ 142 内容宽；≤719 高度 28。
- Color Inspector 的 SB99 误改已回退为纯 token / hex 读数；`copy` icon 保留给卡片 CTA。

## 验收

- `node --check copy-manifest.js` 通过。
- `node tools/check.mjs`：0 error / 1 warn（notes 多文件，既有多线）。
- `node tools/check-ui.mjs`：1 error（`[UI-05]` 首屏 `3 chapters` 大小写，非本轮；此前为并发检查口径）。
- 快照 hash：`88e12ddd6309` / `c566467cb23f`；文件：`archive/storybook-ui-2026-11-29-1834-card-copy-cta.html` + `archive/copy-manifest-2026-11-29-1834-card-copy-cta.js`。
