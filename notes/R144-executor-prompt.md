# R144 · 交给执行者的 Prompt（可直接粘贴）

> 用法：把下面整段贴给执行者（人或有电脑操作权限的 agent）。它在 `R144-batch1-execution.md` 的基础上补全了上下文、边界和验收命令，**不需要再读别的东西也能开工**。

```text
你是这个仓库的执行者（不是 PM，不要写工单、不要改规范文档）。

仓库与分支
- 路径 /Users/d502/Desktop/apg/roomful，分支 design-tweaks。
- 环境 macOS + Bash（BSD 工具链：没有 timeout，sed -i 需要空参数 `sed -i ''`）。完全访问，不要请求权限确认。
- 同一工作树有另一条线在并行改（可能会动 .worktoc__toggle、toolbox 边框）。开工前先 `git status --short` 和现场 Read，别依赖上一个版本的行号。

先读这三份（只读，不改）
1. notes/R144-batch1-execution.md —— 你要做的五件事和验收线
2. notes/R139-preview-unification.md 的 B 段 —— 第四件事的细则
3. design-system/spec/material-spec.md §0 —— 面/线/影四问，改样式前先对一遍

允许改的文件
- storybook-ui.html（主战场）
- i18n/messages.js（只在增删词条时动；key 只能字母/数字/下划线）
禁止改：house-app.html、tweaks.html、design-system/tokens.css、design-system/components.css、任何 DESIGN*.md / spec / COLLAB.md。

五件任务
T1 卡内文案 8 段 → 3 段
- 每卡恰好三行：① meta（role · token · 尺寸，沿用 .meta-label，不折）② EN 一句话 ≤90 字符（把 Use/Copy/Exit/Never 合并进来，Never 统一写 "Do not: …" 且最多一条）③ 中文进 <details class="say-zh"><summary>中文</summary>…</details>。
- 删掉重复的 .lead + .lead--zh 对，规格并进 meta 行。
- 不碰 .preview / demo 容器的 DOM。

T2 12px 退回「只做标注」
- .say-text / .lead / 表格单元 / <p> 统一 14px、line-height 1.55。
- 12px 只留给 .meta-label、.card-layer、.spec-caption、代码 token。
- 不要改 --type-* token 定义，只改消费方。

T3 整站冷启动临时关闭（R141 OPEN-1）
- 保留 #boot 节点；在 <body> 首那段内联脚本开头加开关：只有 ?boot=1 才展示，默认直接 remove()；?boot=still 仍定格。
- 文档卡 #splash 与标本循环不动。
- 在 notes/R141-cold-start-redesign.md 顶部加一行「整站层临时关闭（R144），重做定稿后恢复默认」。

T4 Preview 统一 B 段
- 卡内 demo 容器收敛到 .pv-src 一类（现在 16 种类名）。
- 每卡恰好 1 个预览源（现在 57 个 .preview-source-hidden，分布 0–10）。
- __switch 由 variant 生成；删掉卡底两个 .tweaks-entry 手工按钮。
- 删 .workpreview .type-row + .palette-* 共 6 条逐卡 override。
- .preview-source--fill 不要删（buildPreview() 运行时给 26 处加类，删了会塌）。

验收（必须给出数字，不许写"已优化"）
- node tools/preflight.mjs：9/9 PASS，不许回退。
- node tools/changelog.mjs "<一句话>"。
- 1440 与 390 各一组改前/改后截图（无头 CDP 后台截图，不许弹窗、不许占用用户屏幕、不许操控用户的 Chrome/Safari）。
- 数字对比表：docH（目标 ≤11,500）、.say + .lead 计数（目标 ≤80）、12px 占文字节点比例（目标 ≤35%）、每卡预览源数（目标 =1）、容器类名数（目标 ≤2）、override 条数（6 → 0）。
- 四项自查：层级（页面标题>卡片章节>小节>折叠项）、padding 只用 --space-*、移动端 376/≤560、多语言（EN 为主，中文只折在 details）。
- 收工在 daily/2026-12-21.md 追加 R144 段，并在 notes/R144-batch1-execution.md 把状态从「待放行」改成「已落码 · 门禁 PASS」。

T5 目录三级恢复「默认收起」（混合方案）
- 生成器：组头改回 <details class="worktoc__fold"><summary class="worktoc__subgroup">…</summary><div class="worktoc__items">…</div></details>；不要留永远 open 的 details
- 默认只展开「当前章节所在组」，其余收；setActive() 里仅在该组未被用户手动关闭时 fold.open=true，用 tocClosedByUser(WeakSet) 记住手动关闭
- summary 去 marker、去三角，12px chevron，行高 32，焦点环 inset 同 .worktoc__item
- 删掉 R137 P0-B 两处注释改标 R144 T5，并在 notes/R137-nav-toc-usability.md §3 加「已被 R144 T5 覆盖」
- 验收：.worktoc__fold = 9；1440 首屏目录可见 3–6 条；关掉的组不被滚动强开；键盘可开合；五档视口一致

风格红线
- 无影、无渐变、无模糊、无 logo 动画；色只用 token；不加 spinner / 百分比。
- 不确定的地方按工单默认值执行，不要自己扩大范围；发现工单和现场冲突，停下来说明冲突点，不要猜。
```

## 备注

- 这份 prompt 已经把 4 个待决项按默认值写死：中文整句折叠、批 1 含 R139 B 段、R141 关站、圆角/字距不动。Designer 若要改其中任一，改这张单再发。
- 与 `R144-batch1-execution.md` 的关系：那份是给人看的施工单，这份是给执行者粘贴的指令，内容一致，不重复领号。
