# i18n — 中/英翻译数据表与运行时

所有中/英可见词条由本表统一收录，网页只引用本表，不在页面里另写一份词典。

## 文件

| 文件 | 作用 |
| --- | --- |
| `messages.js` | **数据表（唯一收录处）**：`id → { en, zh }`，234 条 |
| `i18n.js` | 运行时：读表、按英文原文命中条目、`t(id, lang)` 按 id 取译文；不写词条 |

页面通过 `<script src="i18n/messages.js">` + `<script src="i18n/i18n.js">` 引用；`index.html` 是生成物，由 `tools/sync-storybook-entry.mjs` 从 `storybook-ui.html` 带出，不手改。

## 数据表结构

```js
const I18N_TABLE = {
  "nav_foundations": { en: "Foundations", zh: "基础" },
  // ...
};
```

- **key**：稳定 id，只含字母 / 数字 / 下划线；不以文案改动为转移。
- `en`：默认英文文案（页面源文案）；`zh`：中文译文。
- 数据表全局名为 `I18N_TABLE`，运行时 API 挂在 `window.I18N`（`window.I18N.lookup(enText)` 按英文原文命中；`window.I18N.t(id, lang)` 按 id 取译文）；页面只能走 `window.I18N`，不要裸写 `I18N`，以免被数据表词法绑定遮蔽。

## 收录范围（v1）

- **已收录**：原 `storybook-ui.html` 内联词典（机制 A：JS 按 `data-lang="zh"` 替换文本节点），剔除标题/死词条后现 152 条。
- **第二批（词条已登记，HTML 待迁）**：页面里配对的 `.say--zh / deck--zh / lead--zh / stat-zh` 元素（机制 B：中文直接写在 HTML，靠 CSS `data-lang` 切显隐），78 条已在本表登记（含复用标签键 `say_use / say_spec / say_never`）；页面侧尚未改挂 `data-i18n`，配对元素与双轨显隐待后续工单拆除。
- `house-app.html`、`tweaks.html` 是英文外壳，v1 不接本表。

## 规则

- 标题（h1–h4、章节名）、代码、token 名、专有名词保持英文不译；数据表不保留标题词条。
- 新增可见文案：先在 `messages.js` 登记 `id / en / zh`，再在页面引用；不许在页面硬写中文译文。
- 切语言状态沿用既有实现：`localStorage` 键 `roomful.lang`，URL 参数 `?lang=zh|en`。
- 改译文只改本表；改页面结构不改动词条归属。

## 已知待修（另单，不在本轮改文案）

- **OPEN-22 / UI-23（已消账）**：`Mode / Accent / Foundations / Colors / Components` 五个标题词及 `Chapters` 死词条已从表中剔除；标题按规则保持英文不译，见 `notes/R113b-gate-baseline.md` OPEN-22。
- **词条缺陷 7 条**（`docs/proposals/PROPOSAL-doc-ui.md` §2.3）：角色数量与正文不符、语义相反、字体旧词条未同步、死词条（中文模式下永不命中）。迁移第二批前先逐条核对正文与译文。
- **陈旧计数 1 条**（`8_families_50_steps_21_roles`）：en `8 families / 50 steps / 21 roles.` ↔ zh `8 族 / 49 阶 / 21 个角色。`（50 vs 49）。本轮按既定口径**保留旧译文、不改文案**，记入待修清单；后续以正文实际计数为准统一订正 en/zh。
