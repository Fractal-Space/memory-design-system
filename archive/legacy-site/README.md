# legacy-site · 旧版文档站可运行副本

- 来源：`archive/pre-depixel-2026-12-20/`（快照 HEAD `d72c442`，含当时未提交的 `house-app.html` / `tweaks.html`）。
- 用途：现版顶栏「Version」菜单里的 **Legacy · pixel-native** 目标页。
- 为什么摊平：快照把页面放在 `pages/` 下，而页面引用的是 `design-system/...`（相对 `pages/`），直接打开会全部断样式。这里把 `pages/*.html` 与 `portrait.js` 移到了根，`design-system/` `docs/` `assets/` `exports/` `preview/`（仅 3 张）同层。
- 补齐项：`assets/`（整包）、`preview/` 仅 `alert-media.png` / `notice-media.png` / `room-backdrop-v8.png`（`preview/` 全量 112M，未复制）、`exports/`、`copy-manifest.js`、`archive/v1/objects-legacy.js`（取自 `dcaa460`）。
- 体积：7.5M。
- **本目录是副本，源头是冻结快照，不要在这里改设计**；要改回现版。
- 已知不完美（可接受）：`tweaks.html` 内 `archive/origin_tweaks.html` / `origin_tweaks_v2.html` 两个历史链接指向不存在的文件；旧版默认夜态（body 底 `rgb(8,7,13)`），不是 bug。
