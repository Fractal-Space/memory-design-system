# R173 · 预览里 inspector 的复位块丢了（色板/语义角色被顶下 72、色块被拉高到 110）

> 编号：R173。执行者本线，只改 `storybook-ui.html` + `sync`。
> 触发：用户贴了两张右栏截图（`Color ramp · L1 · Color` 与 `Semantic roles · L2 · Semantic`），内容分别被推到 ~106 起、色块高达 ~110、说明行距 ~20/25。

## 1. 根因（git 对账，不是猜）

HEAD 的 `storybook-ui.html` 里有 **`.workpreview .palette-inspector`** 复位块（1 处），内容为：
`position:static; top:auto; width:100%; grid-template-columns:minmax(0,1fr); padding:0; gap:12px`，
外加 `.workpreview .palette-ramp{min-height:0}`。

- `git show HEAD:storybook-ui.html | grep -c "workpreview .palette-inspector"` → **1**
- `/tmp/sb-before-r169.html`（R169 前快照）→ **0**
- 当前 `storybook-ui.html` → **0**（本轮补写前）

也就是说：这条复位在 R168 之前就丢了，之后 palette / roles 两个 inspector 直接以**页面态**进入 375 舞台：

1. `.palette-inspector{position:sticky; top:calc(56px+16px)}` → 在预览滚动体里被顶下 72px，加上 24 舞台内距 = 内容起 **~106**（用户图 1 的上空就是它）。
2. `.role-ramp-track{flex:1 1 auto}` + `.role-swatch::before{flex:1 1 auto}` 本来是让色块吸收**卡片**余高的；进了预览仍会吸收，INK 三格被拉到 **~110** 高（页面里是 40）。
3. `.palette-inspector{gap:8}` 与 caption `margin-top:8` 叠加 → 说明行间距 **16**。

## 2. 落码（`#workpreview-stage` 作用域，写在 R171/R172 块之后）

```
#workpreview-stage .palette-inspector{position:static;top:auto;width:100%;box-sizing:border-box;
  grid-template-columns:minmax(0,1fr);padding:0;gap:var(--pv-line);background:transparent;border:0;align-content:start}
#workpreview-stage .palette-ramp,.palette-token,.palette-hex,.palette-use{grid-column:auto;grid-row:auto;margin-top:0}
#workpreview-stage .palette-ramp{min-height:0}
#workpreview-stage .palette-inspector .palette-token,  …hex, …use{margin-top:0}
#workpreview-stage .palette-ramp .role-ramp-track{flex:0 0 auto;min-height:0;align-items:start}
#workpreview-stage .palette-ramp .role-swatch::before{flex:0 0 auto;height:calc(var(--space-8)*5);min-height:0}
```

要点：**只复位、不新造版式**——所有值都回到页面里那套（静态、单列、行内 8、色块 40），没有改演示数据（色阶 3px 步距、space 6px 都保留）。

## 3. 实测（1440×900，点目录选卡后）

| 指标 | 改前 | 改后 |
| --- | --- | --- |
| palette inspector `position` | sticky | **static** |
| palette inspector 距舞台顶 | ~72（+24） | **0** |
| roles inspector 距舞台顶 | ~72（+24） | **6**（`previewIn` 动画起始帧，实测不占位） |
| inspector 行距（ramp→token / token→hex / hex→use） | 20 / 25 / 25 | **8 / 8 / 8** |
| 色块尺寸 | INK 3 格 ≈120×110 | **50×40**（`--ramp-cols` 决定列宽，行高固定 40） |
| inspector 高 | 252 | **228**（palette 与 roles 一致） |
| 横溢 | 0 | **0**（375/375） |

## 4. 门禁

`preflight` **PASS 0 项未过（10/10）**（`storybook-ui.html@16ebe681`）、`check-workbench` **0 error / 4 条断言**（W3 舞台 0 横滚、W4 无 palette 泄漏）、`check-dom-balance` 0、`check-surface-radius` 0/0。

## 5. 证据

- `preview/p4/r173-after-roles-ramp.png` — 当前样式下 roles 预览（14 阶中性，40 高、行距 8、从 24 起）。
- `preview/p4/r173-before-palette.png` / `r173-after-palette.png` — palette 预览前后（隔离页渲染，sticky 在无滚动容器里不生效，故两张上方都是 24；行距差异见图）。

## 6. 未解

用户图 2 的「INK 三格 110 高」在隔离页复现不出 110（隔离页无滚动容器 + 无动画），只能在真页面复现；本轮已用 `role-ramp-track/role-swatch` 两条复位把该路径按住，若仍复现需拿到用户窗口宽高。
