# R131 · 目录三级默认收起

用户一句话：「三级目录可以默认收起。」
目录三层是 **章（01 FOUNDATIONS / 02 COMPONENTS）→ 组（colors / typography / …，共 9 个）→ 条目（31 张卡）**。原来 9 组 × 全部条目一直摊开，右栏（424px 预览）旁边那条 220px 的目录几乎从头滚到尾。这次只动第三层的开合，章和组仍然常显。

## 一、做法

- **`<details>` 当开关，`<summary>` 就是原来那条二级行。** 没有自绘 toggle：键盘（Enter/Space）、读屏（expanded 状态）、点击外部关闭、浏览器查找（Ctrl+F 打开被隐藏的目标）都是白拿的。
- 结构：`<details class="worktoc__fold"><summary class="worktoc__subgroup">…<em>N</em><span class="toc-caret">›</span></summary><div class="worktoc__items">条目</div></details>`
- **默认全收起**（首屏一组都不开）。计数留在行尾，收着也知道这组几张卡。
- **chevron 是新增可见信号**：收起 `›`、展开转 90° 成 `⌄`，12px，走 `--motion-state`。焦点环沿用条目那套 `inset 0 0 0 var(--focus-width)`。
- **首屏不自动开**：页面真的滚动过之后，才允许「当前项所在组」自动展开（否则首屏那条 `is-current` 会把第一组直接撑开，看起来像没收起）。
- **用户手动收起的组优先**：`tocClosedByUser`（WeakSet）记下来，滚动时不再强行弹开；用户再点开就解除。

## 二、踩到的两个坑

1. **作者写的 `display` 会压过 UA 的 `details:not([open])` 隐藏规则。** 给 `.worktoc__items` 写了 `display:flex` 之后，收起状态下条目仍然占布局（实测 31 条全在，只有视觉被裁），高度一路顶到 725。补一条 `.worktoc__fold:not([open]) > .worktoc__items{display:none}` 才真收。
2. **原 `Navigation` 组的图标就是 `chevron-right`**，和新的开合 chevron 撞成一行两个 `›`。改成 `archive`（抽屉/分组），配图标池里现成的键，没有自绘。

另：headless 里读 `transform` 永远拿到单位矩阵，是因为 `--virtual-time-budget` 把 CSS transition 冻在起始帧（`getAnimations()` 里挂着一条 `CSSTransition`），**不是 rotate 没生效**；验旋转要先 `transition:none` 或直接看截图。

## 三、验收

- 首屏：`folds=9`、`openNow=0`、条目 `drawnItems=0`；`summary` 高 26（展开态 30）、条目仍 32。
- 交互：点 Typography 的 summary → `open:true`、该组条目高 0→32；chevron 转 90°（截图）。
- 几何：summary 40→228（宽 188），caret 右边 224，`worktoc__groups` 右边 232 —— 不贴边、不裁切。
- 门禁：`preflight` **PASS 9/9**、`check-ui` 0 error / 0 warn。
- 证据：`preview/p2/r131-toc-collapse.png`（左全收、右两组展开）。

## 四、留给下一轮

1. 展开态条目与组标签只差 7px 缩进，层级靠字号/大小写区分；若之后觉得糊，可以把 `.worktoc__items` 提到 `--row-indent`。
2. 现在默认收起后，右栏 TOC 只剩 9 行，底部 `Build order` 那行 `margin-top:auto` 会把它压到底；若目录再长（超过 12 组）要考虑分组虚拟化——目前不需要。
3. 没做「全部展开/收起」总开关，也没记忆展开状态到 localStorage；需要再说。
