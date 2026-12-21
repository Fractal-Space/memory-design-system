# roomful — Memory House

像素风房间 App 的设计系统仓。房间插画是外部资产；本仓管**外壳**（导航、控件、卡片、底栏、弹层）、token、文档站与过程记录。

## 先读哪个（按任务）

| 你要做的事 | 先读 | 不要读错 |
| --- | --- | --- |
| 动手改任何外壳 UI 前 | `DESIGN-RULES.md`（全局铁律：唯一值来源 + 红线 + 自检） | 细则再查 `DESIGN-UI.md`，不要绕过铁律直接改 |
| 改外壳样式、字体、色板、图标、材质 | `DESIGN-UI.md`、`TYPE-RULES.md`、`COLLAB.md` | `DESIGN.md §COMPONENT` 是 v1 历史，不作 v2 依据 |
| 改房间、家具、插画、空气层 | `DESIGN.md` §PIXEL / §GRID / §LIGHT / §AIR / §OBJECT | 外壳规则不在 `DESIGN.md` 里找 |
| 派单、验收、交接 | `COLLAB.md`、`docs/process/PREFLIGHT.md` | `docs/briefs/*` 是委托书，不是规范 |
| 沉淀的跨项目规范（设计语言 / token / 组件 / auto layout / 工程分层） | `docs/playbook/design-language.md`、`docs/playbook/design-system-standards.md`、`docs/playbook/engineering-architecture.md` | 项目内细则仍以 `DESIGN-RULES.md` / `DESIGN-UI.md` 为准 |
| 查历史、旧稿、旧口径 | `docs/process/VERSION-INDEX.md`（版本/目录索引）、`docs/process/ARCHIVE.md`（旧验收记录）、`archive/` | 历史文件不参与当前系统 |
| 查某天发生了什么 | `daily/YYYY-MM-DD.md` | 日报是唯一播报口 |

## 根目录（只放正在跑的）

```
roomful/
├── README.md            本页：地图与入口
├── .gitignore           仓库忽略规则
├── COLLAB.md            协作协议：写前播报、单写者、交接模板
├── DESIGN-RULES.md      全局铁律：唯一值来源、红线、交付自检（动手前先读）
├── DESIGN.md            画面 + v1 组件规范（历史口径，§CHROME 除外）
├── DESIGN-UI.md         → design-system/spec/design-spec.md 的入口
├── TYPE-RULES.md        派单必读六条（可整段转发）
├── design-system/       唯一设计系统来源：tokens、components、icons、字体、规范
│   ├── tokens.css       全部 token（基础 + v2 语义色 / 昼夜）
│   ├── components.css   全部组件与 v2 覆盖
│   ├── icons.js         pixelarticons 生成物（勿手改；跑 build-icons）
│   ├── pill-tab.js      pill tab 滑块行为
│   ├── fonts/           woff2 + OFL
│   └── spec/            设计规范与 AI 指引
├── storybook-ui.html    文档站 v2
├── tweaks.html        House 工作台入口
├── house-app.html       工作台内的原版与简约 UI 主屏
├── portrait.js          主屏角色调度（v2 在跑）
├── copy-manifest.js     Storybook Token / Code 复制契约注册表
├── i18n/                中/英翻译数据表 + 运行时（唯一收录处，见 i18n/README.md）
├── icons/pixelarticons/ 图标源 SVG（MIT）
├── tools/               检查、构建、截图、播报脚本
├── docs/                过程与派单（接卡板在 docs/process/QUEUE.md）
├── notes/               施工单、R101 主线提案与历史记录（索引见 notes/README.md）
├── daily/               每天一份施工与变更记录
├── exports/             Figma token 导出
├── preview/             截图证据（本地工作资料，不入库）
├── assets/              画面资产（插画 / logo / 评审 / 场景包 / 探针存档，索引见 assets/README.md）
├── archive/             v1 冻结与站点归档（只读）
└── reference/           来源稿与灵感图（本地工作资料，不入库）
```

## 样式加载顺序（固定）

```
design-system/tokens.css → design-system/components.css
```

- 颜色只来自 `design-system/tokens.css`（L2 语义层，7 类：surface / text / border / brand / action / feedback / chrome）；字号只 7 档 + 正文/行高 token；字族四个；图标只 `design-system/icons.js`。
- 材质只来自 `design-system/tokens.css`：底板 `--alpha-chrome*` / `--blur-chrome*` / `--sat-chrome`，表面 `--sheen-face` / `--edge-inner` / `--shadow-rest` / `--shadow-raised`；`--tex-glass` 已按 D3 定案删除（消费方 0，注释改为下线说明），旧 rim / bevel / sheen 边缘件已弃用。用法见 `design-system/spec/material-spec.md`。
- 页面不写裸字族、不写 `px` 字号、不新建 `--color-*`。
- 根目录不再保留 `tokens.css` / `components.css` / `tokens-ui.css` / `components-ui.css` / `icons-ui.js` / `pill-tab.js` / `fonts/` 副本。

## 检查与播报

`check-ui` / `preflight` / `check-fonts` 涉及 Chrome 探针；在不启动浏览器的环境中只跑静态检查。

```bash
node tools/status.mjs                    # 先看：门禁 + 指纹 + 当天最后两条播报
node tools/preflight.mjs                 # 9 项聚合，必须 PASS
node tools/changelog.mjs "改了什么"       # 文件 hash diff + 门禁结果写进当天日报
```

单项：`check` / `check-house` / `check-fonts` / `check-doc` / `check-ui` / `check-contrast` / `check-conformance` / `check-radius`（UI-27 圆角）/ `check-source`（SS-1 单一来源）/ `check-elevation`（UI-28 线影，warn 级）。
`check-hero` 只管 v1 存档，默认不跑。

## 角色与寿命

| 类型 | 文件 | 谁写 | 活多久 |
| --- | --- | --- | --- |
| 规范 | `DESIGN-UI.md` → `design-system/spec/design-spec.md`、`TYPE-RULES.md`、`COLLAB.md` | 规范所有者 | 永久，只增订 |
| 唯一值 | `design-system/tokens.css`、`design-system/components.css` | 单写者 | 永久 |
| 图标 | `design-system/icons.js` | 生成物，跑 `build-icons` | 永久 |
| 交付页 | `storybook-ui.html` ← Storybook；`house-app.html` ← Room html | 两位执行者；PM / Designer 只派活、不直接落码（`COLLAB.md` §1.1） | 永久 |
| 施工单 | `notes/house.md`、`notes/storybook.md` | PM | 一个版本周期，验收即删 |
| 过程 | `docs/`、`daily/` | 所有人 | 永久，按天/按任务分文件 |
| 证据 | `preview/` | 执行线 | 每轮留最终一张，作废进 `archive/` |

## 仓库与页面

- 源码仓：`https://github.com/Fractal-Space/memory-design-system`
- 线上入口：`https://fractal-space.github.io/memory-design-system/`
- Storybook：`https://fractal-space.github.io/memory-design-system/storybook-ui.html`
- House：`https://fractal-space.github.io/memory-design-system/tweaks.html`
- GitHub Pages 从 `main` 的根目录发布，推送后会自动部署。
- 站点根目录直接显示 Storybook。修改 `storybook-ui.html` 后，运行 `node tools/sync-storybook-entry.mjs` 同步生成 `index.html`。
- `preview/` 与 `reference/` 是本地工作资料，已在 `.gitignore` 排除；截图与来源图不随仓库发布。
- `design-system/` 可单独作为外部引用包；`archive/site-2026-11-30/` 只保留旧站归档。

## 已知边界

- 房间插画是外部资产，`house-app.html` 的 `ART` 表冻结画面色板，和 UI token 互不影响。
- `archive/v1/` 是冻结旧稿，引用旧路径；不跟随当前 `design-system/` 更新，动前先看 `docs/process/ARCHIVE.md`。
- Git 仓库的版本记录以提交为准；`daily/` 继续记录每天施工与变更。
