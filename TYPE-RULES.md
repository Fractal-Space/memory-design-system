# 派单必读：字体与大小写四条（2026-11-28 定稿）

1. **标题一律英文、不翻译**：`h1` 全大写；`h2/h3/h4/.type-title` 全小写，靠书写保证。切中文时所有标题保持英文，词典不保留标题词条。
2. **三层，不混用**：L1 只放字族 / 7 档字号 / 3 档行高 / 3 档字重；L2 只放 8 个角色（Display XL·L·M / Heading / Heading S / Body / UI / Micro）；L3 只做组件映射，不新增字号。`Doto` 只做 20/30/40/60 标题；18 的 h4 走 `DM Mono` 18/1（Doto 18 点阵会塌）。`DM Mono` 做 12/14/18 正文、控件、标签、微字与 h4。**16 档取消，正文 14/20；UI 14/1；DM Sans 在 v2 停用**。中文一律落系统字，**Fusion Pixel / FPF10 不得作为 v2 回退**。
3. **字号只准用 token**：`--type-micro 12` / `--type-ui 14` / `--type-body-size 14` / `--type-heading-s 18` / `--type-heading 20` / `--type-display-m 30` / `--type-display-l 40` / `--type-display-xl 60`；页面里不写 px，不写裸字族。改字号只改 L1 的 `--type-size-*`，角色自动跟随。
4. **像素字（Silkscreen / FPF10）在 v2 停用**；v2 只动 `design-system/tokens.css` 与 `design-system/components.css`。`components.css` 前半段是 House 共享几何，后半段是 v2 覆盖，不能拆散。改完跑 `node tools/check-ui.mjs`（UI-11/12/13/14/20 会拦大小写、字族、字号、像素字与 DM Sans 回潮）。

细则见 `DESIGN-UI.md` §1–§2；现状盘点见 `docs/process/TYPE-AUDIT.md`。

## 5. 图标

- 只用 `icons/pixelarticons/`（MIT，24 网格 / 2px 块）；**默认 base（default）变体**，仅源头无 base 版时才用 `-sharp` 并在注册表登记（R171 反转，2026-12-21）。
- 当前唯一 sharp 例外：`calendar-sharp`（未挂界面）；其余在册图标均为 base。
- 禁止自绘、禁止混第二套图标集；找不到就不加钮，先补录源 SVG 再重建注册表。
- 底栏 `sofa` / `images` / `smile`（base）；工具栏只有拖拽把手、`flag`、`moon`+`sun`。
- v2 只加载 `design-system/icons.js`（由 `node tools/build-icons.mjs` 生成），不加载根目录旧图标文件。
