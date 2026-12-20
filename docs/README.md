# docs/ — 文档分区

> 先看根 `README.md` 的「按任务找文件」。这里只放过程与派单，不放正在跑的活动页。

## 目录

```
docs/
├── README.md          ← 本页
├── BROADCAST.md       给各条线的开工一句话（复制即用）
├── spec/              已交付规格（只读）
│   └── NAV-MODEL.md    v1 目录模型（历史口径；当前底栏以 DESIGN-UI.md 为准）
├── briefs/            PM 委托书，一次任务一份
├── proposals/         设计师回执，一份提案一个文件
└── process/           过程记录、盘点、存档索引、检查说明
```

## 过程文件速查

| 文件 | 是什么 | 不是 |
| --- | --- | --- |
| `process/PREFLIGHT.md` | 交前手动自检：命令、指纹、群发文案 | 不是规范，不改判定 |
| `process/TYPE-AUDIT.md` | 2026-11-28 字体实测盘点（DOM computed style） | 不是字体规范；规范在 `DESIGN-UI.md §2` |
| `process/VERSION-INDEX.md` | 设计系统/页面版本、目录与改名对照索引 | 不是当前交付页；历史验收记录看 ARCHIVE.md |
| `process/ARCHIVE.md` | 四份 HTML 与软链的存档索引（2026-11-28 历史记录） | 不是当前交付页；版本导航以 VERSION-INDEX.md 为准 |
| `process/QUEUE.md` | 自动接卡板（`next-task --publish` 写） | 不是施工单，勿手改 |
| `process/SB85-storybook-card-interactions.md` | Storybook 卡片与交互交接（2026-11-29） | 不是规范；给 Storybook/设计线交接用 |
| `process/SB86-storybook-preview-follow.md` | Storybook Preview 跟手与无选中态交接（2026-11-29） | 不是规范；SB85 的后续修正 |
| `process/SB87-storybook-hero-entrance.md` | Storybook 首屏与下方内容入场交接（2026-11-29） | 不是规范；Hero 落定后逐个出场、TOC/Preview 与列宽修正 |
| `process/SB88-storybook-alert-hint-display.md` | Storybook Alert / Hint 显示修正（2026-11-29） | 不是规范；Preview fill 与 1024 两列修正 |
| `process/SB89-storybook-palette-preview-ramp.md` | Color Preview 同色阶交接（2026-11-29） | 不是规范；Palette Preview 从单色块改为 family ramp |
| `process/SB90-storybook-preview-content-spec.md` | Preview 内部内容统一规范（2026-11-29） | 不是规范；bar / switch / body / source / palette 统一 |
| `process/SB91-storybook-color-sections-unified.md` | Color 两节格式统一交接（2026-11-29 v3） | 不是规范；group 标签 + 按组数填满的 role 板 + Preview-only inspector |
| `process/SB92-storybook-spec-coverage.md` | 规范全覆盖：Light / Material / line-5（2026-11-29） | 不是规范；补 §5.2 光角色、§6 材质与 line-5 座圈 |
| `process/SB93-storybook-nav-numbering.md` | 导航与标题编号（2026-11-29） | 不是规范；动态章节计数、TOC 与卡标题共用 01–29 |
| `process/SB94-storybook-line-audit.md` | 线条审计与外轮廓（2026-11-29） | 不是规范；左右栏去外框、Preview 去双线、补章节顶线 |
| `process/SB95-storybook-color-family-preview.md` | Color 中栏单色 / Preview 完整家族（2026-11-29） | 不是规范；每族单色带 + 完整家族换行 + Roles 反查 |
| `process/SB96-storybook-visual-pass-line.md` | 可见化扩面 + 线条收敛（2026-11-29） | 不是规范；Space 间距条 + Type 单字样张 + 实色面去灰边 |
| `process/SB97-storybook-atom-card-specimens.md` | Parts 原子卡单件样张（2026-11-29） | 不是规范；1440 卡片内保留一个静态样张，完整状态仍在 Preview |
| `process/SB98-storybook-color-inspector-simplified.md` | Color Inspector 简化（2026-11-29） | 不是规范；去 Copy token 按钮、去 preview 外框，中栏点击复制 |
| `process/SB101-storybook-card-copy-cta.md` | 卡片级 Tokens / Code 复制 CTA（2026-11-29） | 不是规范；32px 按钮 + copy icon + check 成功态 |
| `process/SB103-storybook-color-preview-fix.md` | Color Preview 显示修复（2026-11-29） | 不是规范；恢复 ramp head/track/step 子级样式 |
| `process/SB104-storybook-line-role-ladder.md` | Line 语义组五档线色（2026-11-29） | 不是规范；1 role × 5 steps 的可视化 |
| `process/SB105-storybook-hint-refined.md` | Hint 精修（2026-11-29） | 不是规范；箭头 + 墨影 + 抽屉目标 specimen |
| `process/SB102-storybook-alphabetical-index.md` | Storybook 目录命名与组内 A–Z（2026-11-29，历史口径） | 已被 SB105 两章 + 命名组取代 |
| `process/SB105-storybook-taxonomy.md` | Storybook 分类体系重做（2026-11-29） | Foundations / Components 两章；Colors、Typography 成组；Tabs / Menu 合并 |
| `process/SB107-storybook-brand-lockup.md` | 顶栏品牌 identity（2026-11-29） | 不是规范；32px mark + Memory House / ROOMFUL 两行 lockup |
| `process/SB106-storybook-motion-spec.md` | Storybook 动效规范与工作台入场串联（2026-11-29） | 不是另一套规范；落 `DESIGN-UI §7` 的页面入场顺序与组头 reveal |
| `process/SB98-storybook-copy-and-deploy.md` | Storybook Token / Code 复制与静态包（2026-11-29） | 不是规范；30 卡 Tokens、20 卡 Code、`site/` 部署包 |
| `process/SB99-storybook-motion-interaction.md` | Storybook 动效与交互精修（2026-11-29） | 不是规范；Preview 入场、TOC 跟手、复制按钮状态反馈 |
| `process/SB100-app-drawer-motion.md` | App Drawer 出场动效（2026-11-29） | 不是规范；hidden→visible 时序、320/200/120 与 reduced-motion |
| `process/ROADMAP.md` | 阶段与已知问题 | 不是派单 |
| `spec/NAV-MODEL.md` | v1 四段目录模型 | v2 三 tab 不看它 |

## briefs 索引（按用途）

| 文件 | 用途 |
| --- | --- |
| `BRIEF-d-doc-ui-system.md` | 文档站外壳系统 |
| `BRIEF-storybook-2lines.md` | 文档站首屏两行标题 |
| `BRIEF-nav-desktop.md` | 桌面导航 |
| `BRIEF-house-fullbleed.md` | 主屏满屏 |
| `BRIEF-interaction-v3.md` | 交互 v3 |
| `BRIEF-objects.md` | 物件 |
| `BRIEF-token-hygiene.md` | token 卫生 |
| `BRIEF-type-tiers.md` | 字号层级 |
| `BRIEF-design-split.md` | 设计与执行分工（2026-11-28 两设计师旧版） |
| `BRIEF-r101-four-lines.md` | R101 四线分工：Storybook 设计/执行 + House App 设计/执行 |
| `BRIEF-chrome-material.md` | 界面件材质分界（§CHROME 同步） |
| `BRIEF-scene-morandi.md` / `-v2.md` | 莫兰迪场景资产包两轮 |

规则：brief 是委托书，验收后结论进 `DESIGN.md` / `DESIGN-UI.md`；执行者不必读全部 brief，只读自己那张。
