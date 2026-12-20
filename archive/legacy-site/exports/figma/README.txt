Roomful UI → Figma Variables
=============================

这个压缩包是 Figma 原生 Variables 导入格式：DTCG JSON，每个 mode 一个文件。

导入步骤
1. 解压，得到 Night.tokens.json 和 Day.tokens.json。
2. Figma 左侧打开 Variables。
3. 新建一个 collection，命名 Roomful。
4. 一次选中两个 JSON，拖进 Variables 画布（不要只拖一个，否则只有单 mode）。
5. Figma 会为每个文件建一个 mode。若 mode 名称来自文件名，保留 Night / Day；
   把 Night 拖到最左列，作为默认 mode。
6. 颜色名是 color/*；语义色指向 L1 阶的 alias。数值/字体/字号在同一 collection 内。

口径
- 49 个 L1 色阶 + 22 个 L2 语义色（surface / text / border / brand / action / feedback / chrome）+ 7 个 edge 材质色（rim / bevel / sheen）+ 3 个 edge 轮廓色（outline 1/2/3）。
- 语义色在 Night 和 Day 指向不同 L1 阶，导入后保持 alias，不改写为死 hex。
- 另外含 space / size / radius / shape / blur / edge / type / font / motion / alpha。
- 房间插画的 20 个冻结 ART 色不导出：它是 asset，不是 UI token。
- 只使用 Figma 原生支持的 DTCG 类型：color / dimension / fontFamily / duration / number / string。
- Figma 原生导入表没有 Easing 类型；motion/easing 会作为 string 变量导入，只作记录，不会自动变成 Easing variable。

注意
- Figma 原生导入以“文件 = mode”工作；一个 JSON 不能同时表达两个 mode。
- 若已有同名 collection，请用 “Import mode” 逐 mode 更新，而不是重新拖成新 collection。
- 令牌改过之后，在项目根运行：python3 tools/export-figma-variables.py
