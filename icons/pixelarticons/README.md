# icons/pixelarticons — 图标源 SVG

pixelarticons（MIT，Gerrit Halfmann）24×24 网格、2px 块。这里是**源文件**；活动页面不直接引 SVG，只加载生成物 `design-system/icons.js`。

## 流水线

```
icons/pixelarticons/*.svg  →  node tools/build-icons.mjs  →  design-system/icons.js
```

- 只允许规范名单内的图标（`build-icons.mjs` 的 `SHARP` / `BASE_FALLBACK`）。
- 默认 `base` 变体；仅 `SHARP` 名单（当前 `calendar-sharp`）为源无 base 版的例外并登记。
- 24 网格校验：`viewBox` 必须是 `0 0 24 24`，否则构建抛错。
- 禁止自绘 path、禁止混第二套图标集；注册表没有的图标就不加钮，或先在源 SVG 补录再重跑构建。
- `icons.js` 是生成物，不手改；改源 SVG 后必须重跑 `build-icons.mjs`。
- 来源版本：`book` / `table` / `grid` 取自 1.3.1-0（2.4.2 已更名/移除），其余取自 2.4.2；未注册的存档源（`album` / `chart-bar-big` / `grid-2x2-2` / `play` / `user`）不在名单内。

细则见根目录 `TYPE-RULES.md` §5 与 `DESIGN-RULES.md` §5。
