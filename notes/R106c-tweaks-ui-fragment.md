# R106c · Tweaks 窗口高度裁切修复（碎片）

> 编号：R106c ｜ 状态：**碎片 · 被 R106b 取代** ｜ 日期：2026-12-20 ｜ 分支：`design-tweaks`

## 5. 追加修：窗口高度不足时预览上下被裁（16:40）

- **现象**：窗口高 < 900（如 1280×800）时，中间设备框里的 APP 顶部状态栏（9:41 / 灵动岛）被切掉一半、底部 home 条下沉出框。
- **根因**：`fitDevice()` 把缩放写成 `iframe.style.zoom = k`，而 iframe 同时是 `height:100%`。CSS `zoom` 会一起缩放布局盒，`100%` 的高度在 zoom 下被按 `1/k` 撑开（800 高时 k=0.885 → 布局高 ≈ 868/0.885），APP 的 812 画布在超高视口里居中后再整体缩放，于是上下各被裁一截。
- **修法**：缩放不再作用于 iframe 的百分比高度。
  - 新增 `.tweaks-device` 包装层：`width: calc(416px × --fit)`、`height: calc(868px × --fit)`、`overflow:hidden`
  - iframe 固定 `416 × 868`，`transform: scale(--fit)`、`transform-origin: top left`
  - `fitDevice()` 只算 `k = min(1, (w−32)/416, (h−32)/868)` 并写 `--fit`，不再用 zoom
- **核验**：1280×900 k=1、1280×800 k=0.885、1200×700 k=0.769，顶部状态栏与底部 home 条均完整；House-Dot / 简单版UI 同样正常。截屏 `preview/tweaks/fit-1280x900.png`、`fit-1280x800.png`、`fit-1200x700.png`，故障态对照 `fit-bug-1280x800.png`。

## 6. 追加修 2：切换版本时预览先缩成 42×87 的小点（16:55）

- **现象**：在 House / 简单版UI / House-Dot 之间点击切换，新视图第一次出现时设备框只有 **42×87**（`--fit:0.1`），等 iframe 触发 `load` 才恢复成 368×768。
- **根因**：`fitDevice()` 遍历所有设备视图；隐藏视图 `getBoundingClientRect()` 为 0，被 `Math.max(.1, …)` 兜成 0.1 写进 `--fit`。`showView()` 只切 `hidden`，没有重算，所以切过去的瞬间用的是 0.1。
- **修法**：
  - `fitDevice()` 里 `if(view.hidden)return;`，隐藏视图不写值，保留上次正确的 `--fit`
  - `showView()` 末尾 `requestAnimationFrame(fitDevice)`，视图可见后按真实宽高立刻重算
- **核验**（1280×800 窗口，脚本点击链路）：切简单版UI 后 box=**368×768**、切 House-Dot 后 box=**368×768**（修前均为 42×87）。截屏 `preview/tweaks/fit-switch-industrial.png`。
