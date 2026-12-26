# Figma Variables 导出 · 功能设计

> 日期：2026-11-29 · 状态：已接入 `storybook-ui.html`
> 出口：顶部 `Export` → `exports/roomful-figma-variables.zip`

## 1. Figma 侧事实

- Figma 原生 Variables 导入吃 **DTCG JSON**，不是自造的 `collections/variables` JSON，也不是 Figma REST API 的 `meta` 结构。
- 原生导入入口是 Variables 画布：先建 collection，再把 **一个或多个 JSON 拖进去**。
- **一个文件 = 一个 mode**。Figma 没有“一个 JSON 里写 multiple modes”的原生导入路径；因此 Day / Night 必须拆成两个文件，且一次一起拖。
- 多文件导入只创建 **所有文件都出现、类型一致** 的 token；任一文件缺失的 token 会被跳过。
- 支持类型：`color` / `dimension`（px）/ `fontFamily` / `duration`（s）/ `number` / `string`；`boolean` 走 `com.figma.type`。
- 语义色可以用 DTCG alias（`{color.neutral.950}`）保持到 L1 阶；跨 collection 才用 `com.figma.aliasData`。
- 没有 Easing 的原生导入类型；本轮 `motion/easing` 只导出为 string 记录，不误标成 Easing variable。

## 2. 出口结构

`roomful-figma-variables.zip`

- `Night.tokens.json` — Night mode，默认
- `Day.tokens.json` — Day mode
- `README.md` / `README.txt` — 拖入顺序与口径

两个 JSON 的 key 路径与 `$type` 完全一致，共 **156 个变量**：

| 类型 | 数量 | 内容 |
| --- | ---  | --- |
| color | 71 | 49 个 L1 阶 + 22 个 L2 语义色 |
| dimension | 64 | space / size / radius / shape / blur / type |
| number | 11 | weight / alpha |
| fontFamily | 4 | display / text / mono / pixel |
| duration | 4 | 120 / 200 / 320 / 420 |
| string | 2 | linear / frame easing（仅记录） |

- 语义色在 Night / Day 指向不同 L1 阶，保留 alias，不写成死 hex。
- 房间插画的 20 个 ART 冻结色不导出；它是 asset，不是 UI token。
- 一个 collection：`Roomful`；导入后 Night 拖到最左作为 default，Day 保留第二列。

## 3. 命名

```
color/neutral/950
color/surface/default
color/text/primary
color/action/primary
space/8
size/target
type/heading/default
font/display
motion/duration/200
```

DTCG 用嵌套 key；Figma 导入会归一成 `color/neutral/950` 这样的斜杠名。

## 4. 按钮

- 桌面：顶栏工具区，`Export` 位于语言 Pill tab 与 `Open app` 之间；`.btn--sm`，32 高，和语言控件、`Open app` 同高。
- ≤560：顶栏隐藏 `Export`（避免挤压章节滚动），在 hero actions 里出现 `Export`；hero actions 允许换行，375 无横向溢出。
- 点击即下载 zip；按钮是原生 `<a download>`，不依赖新 JS，不对页面状态做写入。
- title / aria-label：`Export Figma variables · DTCG JSON, Night + Day`。

## 5. 验收

- `Night.tokens.json` / `Day.tokens.json` 的叶子路径一致，`$type` 一致，alias 目标全部存在。
- 下载链接从 `storybook-ui.html` 相对 `exports/roomful-figma-variables.zip` 可达；CDP 点击实测落盘。
- 1440：工具区 269.55×32，`Export` 68.09×32，`Open app` 85.45×32，右缘 1400。
- 1024：工具区 269.55×32，章节 `clientWidth=scrollWidth=467`，无压缩。
- 375：顶栏仍只有语言控件；hero `Export` 91.28×48，actions 换行，章节 244 无溢出。

## 6. 后续

- 若 token 改动，运行 `python3 tools/export-figma-variables.py` 重建 zip；按钮不再需要改。
- 若 Figma 后续原生支持单文件多 mode，可合并成单 JSON，但仍保留两文件作为兼容出口。
