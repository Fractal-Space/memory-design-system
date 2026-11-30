# SB100 · App Drawer 出场动效

> 2026-11-29。按 `DESIGN-UI.md §7` 的现有槽位补，不新增时长 / 曲线。

## 1. 问题

抽屉原本已有 `--motion-slide` / `--motion-enter` 声明，但打开流程是：

```js
drawer.hidden = false;
requestAnimationFrame(() => requestAnimationFrame(() => drawer.classList.add('is-open')));
```

`hidden` 移除后元素第一次拿到布局，过渡的 before-change style 不一定稳定；表现就是用户看到的「直接出现」。这不是缺规范，是触发时序不稳。

## 2. 改法

- `hidden=false` 后强制读一次 `drawer.getBoundingClientRect()`，再在同一任务加 `is-open`。
- panel：`translateX(100%) → 0`，`--motion-enter` 320ms，linear；scrim 同步 320ms。
- close：移除 `is-open`，panel / scrim 走 `--motion-slide` 200ms；220ms 后 `hidden=true`。
- drawer bar 在 panel 开始后 `120ms` 用 `--motion-feedback` 做 120ms opacity 入场；只让 chrome 落定，不叠第二套位移动画。
- iframe 不做 opacity 动画：`loading="lazy"` 下若内容未到，fade 结束会先看到空面板，随后内容硬出现，反而更差。

## 3. 规范结论

- 抽屉出场 = 一个位移动画组（panel / scrim 同步）+ 一个 chrome 淡入，属于「入场」，不是两个并列状态。
- 时长只用 320 / 200 / 120；曲线只用 linear；不引入 spring / cubic-bezier / blur / scale。
- `prefers-reduced-motion:reduce` 下 panel / scrim transition 与 bar animation 全关，直接落终态。
- 新元素要带动的检查项：进入是否有 transition / animation、是否有 reduced-motion 分支、是否只动允许属性、是否复用 `--motion-*` 而非裸 ms。

## 4. 验证

- `storybook-ui.html` 内联脚本 `node --check` 通过。
- 未接管浏览器；抽屉实际手感由用户刷新确认。
- `site/` 同步 commit 见交付记录。
