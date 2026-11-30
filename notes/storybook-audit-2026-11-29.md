# Storybook 交互组件走查 · 2026-11-29

结论一句话：**文档里有一半演示的是旧默认，产品的最新形态藏在 `house-ui.html` 的页面级覆盖里。** 照文档做会复刻旧版。

## P0 · 会让执行者做错

### 1. 底栏结构：文档演示的是一代前的写法
- 文档：`storybook-ui.html:2302-2312` 的 `demoBar()` 生成 `.tabbar > button ×3`，无 `tab-group`、无 `pillbar`、无加号键。
- 产品：`house-ui.html:216-228` = `.tabbar > .tab-group > .pillbar[data-tone="secondary"] > .pillbar__item ×3` + `.tab-add`。
- 后果：执行者按 tab 卡写，得到"三个按钮直接铺在 tabbar 上"的旧底栏。

### 2. 底栏图标两套尺寸
- 文档 tab 卡："Icon 24"（`--size-tab-icon:24px`，components.css:76）。
- 产品：16（`house-ui.html:114` `.tabbar .pillbar__item .glyph svg{width:16px}`）。
- 文档 pill 卡又写 "Icon 16 with text; 24 only when alone" → 同一位置两个数字。

### 3. 底栏选中色三套说法，两套实现，一个不存在
- `components.css:226` `.tabbar button[aria-current] → --color-action-primary`（violet-400 浅紫）。
- 产品 `house-ui.html:217` + `components-ui.css:181`：thumb `--color-action-secondary`（实测 `#5036A9` violet-700），字 `--color-text-on-action`（实测 `#F1EBE1`）。
- 文档文案 "Current item reads Amber"（`storybook-ui.html:696`、`871`）：**全仓库 grep 不到任何 amber 实现**。这是最硬的一条——文案指向一个不存在的颜色。

### 4. 底栏高度
- 共享 CSS：`--size-tab: 49px`。
- 产品：`house-ui.html:98` 覆盖 `height:64px`（8 padding + 48 内容）。

### 5. 缺加号键（`.tab-add`）
- 产品必有的动作键（48×48、4px cut、`box-shadow:none`、"与块同高不要 2px 底沿"，house:116）。
- 文档三个底栏演示里一次都没出现。

### 6. 权威值放在页面覆盖里，组件库默认是旧的
- `house-ui.html:98-120` 覆盖 8 条：tabbar 64 / pillbar 48 / item 40 均分 / 字号 14 / 图标 16 / tab-add 48 无底沿 / tab-group 撤底板与 2px 描边 / 选中字 on-action。
- 共享 CSS 的默认值全部与之不符：`--size-tab 49`、`.tab-group{inset 0 0 0 2px 描边}`、`.pillbar__item{min-width:112}`、`.pillbar{width:max-content}`。
- 这是根因：**最新样式没有一处权威可读的地方**，只有 house 的覆盖注释。

## P1 · 组件缺失 / 过时注释

### 7. 工具键 `.tools` 没有卡
- 产品右上角常驻三键（`components.css:43-90`：48 键、4px cut、`aria-pressed` 只换 2px 紫描边、press 下沉 2px、`::after` 扩 48）。
- storybook 0 演示，只在 icon 卡文案里提了一句 "tool rows"。
- 这是全房间最常被点的控件，文档里不存在。

### 8. `.sheet` 注释还是旧 popup 版
- `components-ui.css:164-167` 注释："四件：标题行 48（标题 **Amber** / 关 48 不铺底）→ 工具行 →（正文）→ 主按钮"。
- 实际 R61 已改成 `.menu--sheet`（组标题居中 32、行 56、无 close、Cancel 独立块）。
- 注释与实现整段错位，且再次出现 amber。

### 9. Menu / Sheet 卡与 Sheet 卡重复且结构不同
- `storybook-ui.html:2098`：`.menu--sheet` 直接贴在假手机里，没有 `.sheet > .sheet__body > .sheet__panel`。
- `886-908` 的 Sheet 卡才是完整容器结构。
- 两张卡都叫 sheet，演示的是两个东西 → 执行者会选错。

### 10. notice 没有产品实例
- `house-ui.html` grep `notice` = 0。
- 文档 4 个演示（inline 64 / banner 96 / compact 32 / icon fallback）全部只有文档里存在，没有真机验证。

### 11. empty state 没有组件定义
- `.empty-state` 只在 `storybook-ui.html:218-222` 内联，`components.css` 无此段。
- 产品也没有实例 → 组件只活在文档里。

### 12. button 缺 loading 态
- `components.css:300` 有 `.loader`，`toolButton()` 支持 `opt.loading`，但 `BUTTON_STATES`（2070-2075）只有 5 态：default / pressed / selected / focus / disabled。

## P2 · 状态缺口、交互反馈、立体感、版式

### 13. 立体感：5 个有，4 个该有却没有
- 已有 2px hard drop（`filter:drop-shadow(2px 2px 0 …)`）：`.btn`、`.menu`、`.menu__cancel`、`.notice`、`.alert-dialog`。
- 缺口：
  - `.tools button`（浮在房间上的键）—— 只有 inset 边；
  - `.hint` —— 只有 2px 边框，浮在柜面上；
  - `.tab-add` —— 只有 `inset 0 -2px` 底沿，且 `:active` 时 `box-shadow:none` 直接塌掉（components.css:217）；
  - `.pillbar` —— 只有 `::after` 实底。底栏内嵌在槽里，不加是对的；**若以后做浮起的顶栏胶囊，必须补 drop**。

### 14. 演示点了没反应
- notice 的三个 close（948 / 959 / 967）、alert 六个键（1008 / 1032 / 1056）、sheet 卡 Cancel（905）、menu 三卡所有行：**全部没有事件绑定**。
- 唯一活的是 pillbar（引了 `pill-tab.js:2630`）、button 的 is-pressed 静态图、input/slider 的状态切换器。

### 15. 状态缺口
- icon：`#icon-row` 7 个图标全部 `--color-text-primary`，`#icon-states` 只有 default / disabled，缺 current（产品里当前项是紫）。
- slider：default / dragging / disabled，缺 focus。
- selection：只有 checked / unchecked / focus / disabled，缺 indeterminate（多选照片"部分选中"必用）。
- alert：warning / danger / info，缺 success。

### 16. hint 演示的是"去掉定位后的样子"
- `storybook-ui.html:2332` 用 `position:static;transform:none` 覆写，把它变成一个普通 inline 药丸。
- 真实 hint 是 `position:absolute;top:312px` 浮在柜面上（components.css:179-187）→ 演示完全看不出"浮在画上"这件事。

### 16b. tab 卡没有 press / hover 演示
- 只有两条静态态，选中没有实心块，按下也没有反馈。

### 17. 版式：统一 376 之后的空白
- alert 卡宽 1384，三列 376 = 1128，右侧空 ~200。
- pill 卡宽 1384，三条演示只占左 408，右侧空 ~900。
- notice 卡四列 376 折行后左下空 ~500。
- 这是"比例尺统一"的副作用：画布定了，卡没跟着收。

## 建议的优化顺序

1. **先立权威（P0 1-6）**：把产品底栏 8 条覆盖搬进 `components.css` 的 `.tabbar / .tab-group / .pillbar(底栏档)`，house 的覆盖只保留页面级差异；storybook 的 tab 卡按 house 结构重画（tab-group + pillbar secondary + tab-add），图标 16、选中深紫 + cream 字，删掉"Amber"四个字。
2. **补工具键卡 + 立体感（P0-7、P2-13）**：新增 Tools 卡；tools / hint / tab-add / pillbar 四处补 2px hard drop（tab-add 的 active 也补 2px 下沉，别只 `box-shadow:none`）。
3. **让演示可点（P2-14）**：notice 的 × 关掉自己、alert 键关掉 scrim、menu 项点击切换 checked、sheet Cancel 关抽屉 —— 只做演示级行为，不改组件 API。
4. **清重（P1-8/9/10/11/12）**：sheet 注释重写；Menu/Sheet 卡改名为 "Menu / Row set" 或直接删，只留 Sheet 卡；notice / empty 要么在 house 落一个最小实例，要么标注 "not shipped"。
5. **补态（P2-15/16）**：icon selected、slider focus、selection indeterminate、alert success、button loading。
6. **收版式（P2-17）**：span-12 的 alert / notice / pill 卡改 `repeat(auto-fill,376px)` 排满，或降到 span-6。
