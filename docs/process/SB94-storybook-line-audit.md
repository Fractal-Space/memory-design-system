# SB94 — Storybook 线条审计与外轮廓（2026-11-29）

## 结论

按 `DESIGN-UI.md §5` 的「线只做三件事：分章、围合可操作控件、标记状态」重新过了一遍。

左右栏不是可操作控件，也不是卡；它们只靠 `surface-default` 与 `chrome-surround` 的底色差分区，不应再用 1px 外框围起来。原来的 `--line-1` 虽然已是分隔档，但四条边围合后仍读成“框”，和中间的卡片比更硬。

## 修改（按文件位置）

| 位置 | 旧 | 新 | 原因 |
| --- | --- | --- | --- |
| `.topnav`（53 行） | `border-bottom: 1px --line-2` | `border-bottom: 1px --line-1` | 顶栏是页面 chrome，不是控件；降到分隔档，不再压一条弱框 |
| `.workbench .worktoc`（834 行） | `border: 1px --line-1` | `border: 0` | 左栏不是控件；去掉四面围合，交给底色和 24px 间距 |
| `.workbench .workpreview`（843 行） | `border: 1px --line-1` | `border: 0` | 右栏同理；桌面三栏之间只留底色差，不再画外框 |
| `.workpreview__bar`（750 行） | `border-bottom: 1px --line-1` | `border-bottom: 0`；仅当 switch 隐藏时用 `:has(+ .workpreview__switch[hidden])` 补回 | 原来 bar 一条、switch 一条，两条水平线上下相邻，读成双层分隔 |
| `.worktoc__item.is-current`（未改） | 2px action 左边条 | 保持 | 这是状态线，不属于围合；左栏外框去掉后它成为唯一竖线 |
| `.card-seq`（129 行） | 右侧 1px `--line-2` | 去掉，只留 10px 间距 | 标题编号不是控件，不需要一条短竖线；编号靠等宽数字和间距分组 |
| `#hint-slot`（3457 行） | 外层 `2px solid --color-border-subtle` + 内层 `1px solid --color-border-subtle` | 外层 `border: 0`；内层 `1px --line-2` | 同色两层框是明确的连续双线；只留内层一块面板 |

## 补线

`workbench` 里原本把 `.chapter` 的 `border-top` 置为 `0!important`，章节之间只靠 56px 空白。按 §5.1“章节顶线”补回一条：

```css
.workbench main .chapter + .chapter{
  border-top: var(--line-w1) solid var(--line-1) !important;
  padding-top: 28px !important;
}
```

只加在第二、三章之间；第一章不画顶线，避免和顶栏形成第二条横线。中间卡片仍然 `border: 0`，不加卡框。

## 保留的线

- `.worktoc__head` 底边、`.worktoc__foot` 顶边：固定头和脚的功能分隔，各一条 `line-1`。
- `.workpreview__switch` 底边：bar + switch + body 只留这一条，bar 不再重复。
- `.chapter-no` 2px action 左边条、`.worktoc__item.is-current` 2px action 左边条：状态/章节标记，按 §5.1 accent 只作侧条、不围合。
- 卡内控件自身的 `--line-2/3` 描边：属于可操作控件，保留。

## 验收

- 29 个 `<article>`，29 个唯一 id，无重复 id。
- 7 段 inline JS `node --check` 全过。
- 未接管 Chrome/Safari，未运行 `check-ui`；视觉待用户手动刷新。
- 快照：`archive/storybook-ui-2026-11-29-1708-line-audit.html`（SHA1 `8a151862336b`）。
