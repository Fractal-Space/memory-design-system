# R132 · 文档站收敛 pass（卡片家具去盒子）

用户原话：「整个网站更收敛干净一点」。不重排版式，只减「每张卡上重复出现的盒子」。

## 一、先测再动（1440 昼，可见盒口径）

- 39 处 = 31 × `.meta-label` 紫药丸 + 15 × `.ramp-tag` 灰 chip + 19 × `.edge-tags/.light-tags span` 灰 chip，另加 31 × `.fold > summary`（灰条 + 24px 紫方块 + `OPEN` 字样）与 31 × `Tokens` 按钮（sunken 底）。
- 三页对比：`storybook` 可见元素 1347 / 小色块 65；`house-app` 49 / 0；`tweaks` 113 / 少量。噪音集中在文档站，应用页本来就静，本轮不动。

## 二、五处落码（全部 `storybook-ui.html`）

| # | 位置 | 改前 | 改后 | 减掉 |
| :-- | :-- | :-- | :-- | :-- |
| 1 | `.bento .card .meta-label`（新覆盖，490 后） | sunken 药丸 + 8px 内距 + r6 + 紫字 | 裸 kicker：无底、无内距、`text-secondary`、`letter-spacing .04em`，保留 4px 紫点 | 31 个色块 |
| 2 | `.fold > summary`（515–531） | sunken 灰条 r8 + 24px 紫方块（plus/minus）+ `OPEN/CLOSE` 大写 | 透明行：`padding 6px 0`、16px `chevron-right`（展开 CSS `rotate:90deg`）、`::after` 清空 | 31 条灰条 + 31 个紫方块 + 62 处大写 |
| 3 | `.ramp-tag`（344） | 12% 灰 chip，高 20 | 裸 12px 文本，`.ramp-tag + .ramp-tag::before` 补 `·`（还原「surface · text · border」的句子形态） | 15 个 chip |
| 4 | `.edge-tags span` / `.light-tags span`（581/592） | sunken chip | 裸文本，`span:not(:last-child)::after` 补 `·`（点跟词尾，换行不以「·」开头） | 19 个 chip |
| 5 | `.bento .card-copy > button`（1337） | sunken 底常亮 | ghost：透明 + `text-secondary`，hover 才出 sunken | 31 个常亮按钮 |
| 6 | `.bento[data-toc-group] + .bento`（272） | 40 | 56 | 章节间靠留白分隔（R125/R126 口径延续） |

`.tag-pill` / `.rule-label` 保持药丸：它们是**被记录的组件样本**，不是页面家具——覆盖只写 `.bento .card .meta-label`，避免连样本一起改掉。

## 三、验收

- 小色块（≤30 高、有底色）普查：**65 → 2**（只剩 `.rule-label` 样本 ×2）。
- `preflight` **PASS 9/9**（含 elevation UI-28）；`sync-storybook-entry` 已重生成 `index.html`。
- 视觉：`preview/p2/r132-quiet-pass.png`（调色板卡 / 线重卡 / 受光卡，BEFORE 左 AFTER 右）；夜间与展开态另测：`/tmp/r132/night-palette.png`、`/tmp/r132/open-palette.png`（caret 转 90°，fold-body 10px 起）。
- 卡片外框高度略降（palette 811→803、line 461→443、light 412→404），因家具内距变小。

## 四、留给下一轮

- `tweaks.html` 9 条 border 颜色仍杂（62% / 30% / transparent / green），未收口；`house-app` 无需动。
- `USE / SPEC / NEVER` 三行仍是大写 rail（63 处），本轮保留（是手册结构，不是装饰）；若要再静，可只把 rail 字号从 micro 提到 ui 并去大写——需先确认手册可读性。
- 31 张卡的白面仍带 `--shadow-card` 雾影（E2）。若要读成「一叠纸」，需要把文档站卡定义成 E1 并写进 `material-spec.md`；本轮未动，等「文档卡算不算浮层」定了再做。
