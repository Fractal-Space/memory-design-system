# R32 施工单 · 12 转「行内码档」+ h1 行高

规则出处：`DESIGN.md` §TYPE「12 档」（R32 已定稿）、§TOKEN「删 `--type-tab-*`」、§TYPE「h1 展示标题档 · 判据三条」。
一句话：**12 只留给行内码（token 名 / 色值 / alpha / 比值）**，其余 12 全改 16；`--type-tab-*` 两条 L3 删掉；h1 行高 `1.04` 改 `1`。

四条铁律：
1. **一次只改一个文件**，改完跑 `node tools/check.mjs`，绿了（0 error）再下一个。
2. 行号会漂，**动手前先 grep 确认锚点**，别按本单行号盲改。
3. 只改名不换值：`--type-pixel-*` 的 px 值一律不动。
4. 中途停，按断点格式写 `notes/storybook.md`（卡号 / 已改文件与区块 / 当前 error / 下一步）。

---

## 一、锚点实测（2026-11-27 00:40，改前先重读）

| 文件 | 行 | 内容 | 处置 |
| --- | --- | --- | --- |
| `tokens.css` | 183 | `--type-tab-size: var(--type-pixel-xs);` | **删** |
| `tokens.css` | 184 | `--type-tab-weight: 400;` | **删** |
| `components.css` | 118 | `.btn--sm` … `font-size:var(--type-tab-size)` | **改** `--type-pixel-sm` |
| `components.css` | 163 | `.tabbar button` … `font-size:var(--type-tab-size);font-weight:var(--type-tab-weight)` | **改** `--type-pixel-sm` + `font-weight:400` |
| `storybook.html` | 20 | `code{…font-size:var(--type-tab-size)…}` | **留 12** → `--type-pixel-xs`，补 `line-height:16px` |
| `storybook.html` | 113 | `.swatch b,.swatch span{…font-size:var(--type-tab-size)…}` | **删** 这一条 `font-size`（被 114/115 双覆盖） |
| `storybook.html` | 115 | `.swatch span{…font-size:var(--type-tab-size)}` | **留 12** → `--type-pixel-xs` + `line-height:16px` |
| `storybook.html` | 129 | `#alpha-row figcaption span{…}` | **留 12** → `--type-pixel-xs` + `line-height:16px` |
| `storybook.html` | 122 | `.row em` | 改 `--type-pixel-sm` |
| `storybook.html` | 130 | `.states figcaption` | 改 `--type-pixel-sm`；同行 `line-height:1.4` → `1.5` |
| `storybook.html` | 141 | `.label-rows .row .note` | 改 `--type-pixel-sm` |
| `storybook.html` | 180 | `.object-footnote` | 改 `--type-pixel-sm` |
| `storybook.html` | 182 | `.spec-ref` | 改 `--type-pixel-sm` |
| `storybook.html` | 183 | `.page-legend` | 改 `--type-pixel-sm` |
| `storybook.html` | 184 | `.tier-label`（像素字） | 改 `--type-pixel-sm` |
| `storybook.html` | 204 | `.frame-cell span`（像素字） | 改 `--type-pixel-sm` |
| `storybook.html` | 205 | `.frame-strip figcaption`（像素字） | 改 `--type-pixel-sm` |
| `storybook.html` | 223 | `@media ≤1019 .nav-chapter > a`（像素字） | 改 `--type-pixel-sm` |
| `storybook.html` | 260 | `.lang-toggle span`（像素字） | 改 `--type-pixel-sm` |
| `storybook.html` | 262 | `.lang-note` | 改 `--type-pixel-sm` |
| `storybook.html` | 45 | `.hero h1{… font-size:64px … line-height:1.04 …}` | `1.04` → `1` |
| `storybook.html` | 824 | 样张表 `['Display','type-display','32 / Cream']` | 改 `'h1 · 64 / 48 / 32','type-display','64 / 48 / 32 · 只用于 .hero h1'` |

合计 **18 处引用**：3 处改 12（20 / 115 / 129）、14 处改 16、1 处删（113）。

---

## 二、六张卡（按文件串行）

### 卡 1 · `tokens.css`
删 183–184 两行。立刻 grep 校验：`grep -c "type-tab" tokens.css` → 0。

### 卡 2 · `components.css`
118 与 163 各把 `--type-tab-size` 换 `--type-pixel-sm`；163 再删 `font-weight:var(--type-tab-weight)` 换 `font-weight:400`。
校验：`grep -c "type-tab" components.css` → 0。

### 卡 3 · `storybook.html` 的 3 处留 12
20 / 115 / 129 换 `--type-pixel-xs`，并各补 `line-height:16px`（块级元素不继承 24）。
注意：20 行的 `code` 是行内元素，也要写 `line-height:16px`，否则会按正文 24 撑高。
校验：`grep -c "type-pixel-xs" storybook.html` → 3。

### 卡 4 · 删冗余声明
113 行那条规则只删 `font-size:var(--type-tab-size);` 这一段，`display:block;margin-top:6px;font-weight:500` 保留。
校验：114（`b`→16）与 115（`span`→xs）仍然各有一条 font-size。

### 卡 5 · 12 处改 16
122 / 130 / 141 / 180 / 182 / 183 / 184 / 204 / 205 / 223 / 260 / 262 → `--type-pixel-sm`；130 顺手把 `line-height:1.4` 改 `1.5`。
校验：`grep -c "type-tab" storybook.html` → 0；`grep -c "font-size:var(--type-pixel-xs)" storybook.html` → 3。

### 卡 6 · h1 行高 + 样张表
45 行 `line-height:1.04` → `line-height:1`；824 行按上表改。
校验：`grep -c "line-height:1.04" storybook.html` → 0；`grep -n "h1 · 64 / 48 / 32" storybook.html` → 1 条。

### 卡 7 · 断言（`tools/check-doc.mjs` 加 `[R32]` 一组）
1. `tokens.css` 里 `--type-tab-size` / `--type-tab-weight` 命中 0；`components.css` / `storybook.html` 同样 0。
2. `storybook.html` 里 `font-size:var(--type-pixel-xs)` 恰好 3 处，且这 3 处所在规则都含 `line-height:16px`。
3. `.hero h1` 规则里不许出现 `line-height:1.04`；`font-size` 只许 64 / 48 / 32（断点写在 media 里），不许 `clamp` / `vw`。
4. 样张表里必须有一条含 `h1 · 64 / 48 / 32` 的行。
块的位置：**必须插在 `const errors = issues.filter(...)` 之前**，否则打印了也不计入汇总（R21 踩过）。

---

## 三、验收（全绿才算完）

```
node tools/check.mjs          # 0 error
node tools/check-doc.mjs      # 0 error，且新增 [R32] 全过
grep -rc "type-tab" tokens.css components.css storybook.html   # 三行全是 0
```

截图（1440×900，先去 hero 或按需注入 `main > section{display:none}`）：
- `preview/r32-type-1x.png`：字号节整段（12 行内码 / 16 正文 / h1 三档）。
- `preview/r32-h1-1x.png`：首屏 h1，确认三行标题行高收紧后不跳行。
- `preview/r32-swatch-1x.png`：色板 20 格，确认色值仍是 12 等宽、未变 16。

**像素验收**：R32 会改变 12→16 的行高，**允许行高变化**，但颜色与布局宽度不许变；用 `python3 tools/pixdiff.py` 对比改名前后同一区块，差异只应出现在字号为 12 的元素上。

---

## 四、断点格式（停就写这几行进 `notes/storybook.md`）

```
### R32 断点 · {时间}
- 卡号：卡 N（文件）
- 已改：{区块 / 行}
- 当前 error：{check 结果原文}
- 下一步：{下一张卡第一件事}
```
