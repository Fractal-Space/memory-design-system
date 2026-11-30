# SB99 · Storybook 动效与交互精修

> 2026-11-29。不是规范；只改页面状态切换的手感，不改变组件视觉规范。

## 1. 预览切换

- `buildPreview()` 先把 `#workpreview-body.scrollTop` 归零，卡片 / story 切换从同一阅读线开始。
- `.workpreview__live` 加 `previewIn` 320ms 入场：`opacity 0→1` + `translate 6px→0`；不再硬替换。
- Palette 分支保持原有 inspector 逻辑，不额外套 live 动画。
- `#workpreview-context` 文本变化时重播 `contextIn` 120ms（`opacity 0→1` + `translate -2px→0`），避免标题硬切。

## 2. TOC 与状态反馈

- `.worktoc__item` 的 color / background / border-left 改为 `--motion-feedback` 过渡，不再瞬间跳。
- `ensureTocItem()` 改用 `toc.scrollTo({behavior:'smooth'})`；`prefers-reduced-motion` 下回 `auto`。仍只滚目录自身，不调用 `scrollIntoView`。
- `.card.is-active .card-seq` 颜色过渡 200ms。

## 3. 复制按钮

- 点击后按钮即时变 `Copied` / `Blocked`（中文 `已复制` / `复制失败`），1200ms / 1600ms 后回到原 label；同时保留底部 toast，toast 也按当前语言输出。
- `:active` 下沉 1px；`is-copied` 用 action 色描边，`is-blocked` 用 feedback danger。
- 只改按钮文字与状态类，不改变复制内容。

## 4. 边界

- 所有新增过渡只动 color / background / border / translate / opacity；不动 width / height / left / top，避免重排。
- `prefers-reduced-motion:reduce` 下全部关闭；保留原有 reduced-motion 分支。
- 未接管浏览器；视觉和手感由用户刷新确认。`node --check` 通过 7 段内联脚本 + `copy-manifest.js`。
- `site/` 已同步并 commit `18671b9`。
