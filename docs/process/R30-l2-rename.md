# R30 · L2 语义色改名（施工单）

口径已定，代码未动。来源：`DESIGN.md` §TOKEN `:726–820`、§COLOR `:881–1080`、§NOTYET `:1327`、§LOG `:1383`。

一句话：**把 13 条外观色换成 19 条角色色，205 处引用，只改名不换值。**

## 铁律（违反任何一条就退回）

1. **不改任何色值。** 20 键的 hex 一个不动，`LIT` 表一个不动。这单只改名。
2. **不加色板键。** 索引冻结，0–19 只读。新角色只能指向已有键。
3. **一次只改一个文件，改完跑脚本，绿了再下一个。** 顺序：`tokens.css` → `components.css` → `storybook.html` → `memory_house_base.html`。四文件并行或按块切字符串替换已经误删过 5 KB。
4. **不许顺手改别的区块。** 这单之外看到的问题记进 `notes/house.md`，不在这轮修。
5. **改前先备份**：`cp tokens.css /tmp/tokens-before-r30.bak`，另三个同理。

## 映射（逐条照抄）

| 旧名 | 新名 |
| --- | --- |
| `--color-cream` | `--color-text-primary`（29 处） |
| `--color-ink` | `--color-surface-overlay`（25 处） |
| `--color-mute` | `--color-text-secondary`（42 处） |
| `--color-edge` | `--color-border-subtle`（40 处） |
| `--color-amber` | `--color-action-primary`（43 处，含 `tokens.css:185` 的 `--focus-color`） |
| `--color-amber-dark` | `--color-action-primary-pressed`（3 处） |
| `--color-wall` | `--color-surface-default`（7 处） |
| `--color-floor` | `--color-surface-sunken`（2 处） |
| `--color-highlight` | `--color-action-primary-hover`（3 处） |
| `--color-error` | `--color-feedback-danger`（2 处） |
| `--color-system` | `--color-chrome-status`（3 处） |
| `--color-island` | `--color-chrome-island`（2 处） |
| `--color-surround` | `--color-chrome-surround`（3 处） |

## 两条特例（不能机械替换）

1. **`components.css:200`**（物品卡的反相块）现在写的是 `background:var(--color-cream);color:var(--color-ink)`。
   要改成 `background:var(--color-surface-inverse);color:var(--color-text-on-inverse)`。
   这一行的 `cream` 不能并进 `text-primary` 的批量替换里，否则底和字会指向同一色。
2. **`memory_house_base.html:60` 的 `raw-ok` 豁免**（加号压亮底的硬判断）保持直连，不改。那是唯一允许的 `var(--palette-`。

## 六条新 token 的取值（`tokens.css` 夜块）

```
--color-text-disabled:     var(--palette-s);   /* 夜 */
--color-text-on-action:    var(--palette-k);   /* 昼夜同键 */
--color-text-on-inverse:   var(--palette-k);   /* 夜 */
--color-surface-inverse:   var(--palette-W);   /* 夜 */
--color-feedback-success:  var(--palette-g);   /* 昼夜同键 */
--color-feedback-warning:  var(--palette-a);   /* 昼夜同键 */
```

day 块（`:root[data-mode="day"]`）必须补三条显式覆盖，这三条夜昼不同键：

```
--color-text-disabled:    var(--palette-S);
--color-text-on-inverse:  var(--palette-W);
--color-surface-inverse:  var(--palette-k);
```

其余七条（`text-on-action`、`feedback-*`）靠继承，不要重复写。

## 验收（命令级，缺一不算完）

1. 旧名归零（**裸名，不只 `var()`**——23:59 那轮只换了 `var(--color-*)`，漏掉脚本里 `'--color-ink'` 这类字符串 20 处，Semantic 表 10 行色块全空）：
   `grep -rn -- "--color-\(cream\|ink\|mute\|edge\|amber\|wall\|floor\|highlight\|error\|system\|island\|surround\)" tokens.css components.css storybook.html memory_house_base.html`
   → 输出必须为空（`amber-dark` 会被 `amber` 前缀吃掉，先换 `amber-dark` 再换 `amber`）。
   文档站另有机器判据：`node tools/check-doc.mjs --only R30`，会同时查裸名与「语义表每行是否解析出真色」。
2. `node tools/check.mjs` → 0 error。
3. 动了 house 之后：`node tools/check-house.mjs` → 0 error。
4. 出两张同帧截图（夜 / 昼），与改前对比必须**像素级一致**（只改名不该有视觉差异；有差异说明值被动了）：

```
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless --disable-gpu \
  --force-device-scale-factor=1 --window-size=520,880 \
  --screenshot=/tmp/r30-night.png "file:///Users/d502/Desktop/apg/roomful/memory_house_base.html?shot=1&mode=night"
```
   昼版把 `mode=night` 换 `mode=day`，输出 `/tmp/r30-day.png`。改前的两张请先截好。
5. storybook 另跑 `node tools/check-hero.mjs`、`node tools/check-fonts.mjs`。

## 断点（停之前写，配合 QUEUE 机制）

在 `notes/house.md` 末尾写 3 行：

```
断点 HH:MM · R30-L2 改名 · 第 N/4 个文件
已改：<文件:行段>
当前：node tools/check.mjs → <error 数>
下一步：<下一个文件或未替换的条目>
```

## 排期建议

按文件拆 4 张卡，每张 8–10 分钟：`tokens.css`（1 张，含新 6 条 + day 三条覆盖）→ `components.css`（87 处，1 张）→ `storybook.html`（94 处，1–2 张）→ `memory_house_base.html`（23 处，1 张）。`tokens.css` 必须先做完，其余三个文件才有所指。
