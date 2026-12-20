# R155 · 右栏 Preview 整块消失（DOM 提前闭合）· P0

状态：**已落码 · 门禁 PASS 9/9**（2026-12-21）。
用户报障：「很多 Preview 无法正常显示」。实测结论：**不是“很多”，是宽屏全部不显示**。

## 1. 实测证据（1440×900，`?boot=0`）

| | 当前工作树 | `git show HEAD` 基线 |
| --- | --- | --- |
| `#workpreview` 的 `parentElement` | `BODY` | `div.shell.workbench` |
| `closest('.workbench')` | **false** | true |
| `display` | **none** | flex |
| 尺寸 / 位置 | 0×0 | 424×912 @ x=992 |
| `main` 宽度 | 700（右侧空 472px） | 700 + 右栏并排 |

`.workbench .workpreview{display:flex}` 在 `@media (min-width:1360px)` 里，选择器要求 asdie 在 `.workbench` 内；它现在在 `body` 下，所以规则永不命中 → `display:none`。右侧那 472px 是网格列留着、面板消失。

## 2. 根因：两行重复闭合

`storybook-ui.html:2401-2406`（`#splash` 卡片之后）：

```html
</article>
      </div>
    </section>
      </div>        ← 多余
    </section>      ← 多余
```

- 第 2404 行的 `</div>` 把 `div.shell.workbench`（起始 1663 行）提前关掉；
- 第 2405 行的 `</section>` 再把外层 section 关掉；
- 于是其后的一切——`<footer class="docfoot">`、`</main>`、`#workpreview-scrim`、`aside#workpreview`、两个抽屉按钮、末尾 `</div>`——全部失配，浏览器把它们提到 `body`。

用 `HTMLParser` 配平扫描当前文件，第一条失配事件就是 `MISMATCH div @2404`（栈里是 `div(1663) > main(1667)`），随后 `section@2405`、`main@2415`、`div@2428` 连续失配。
该 bug 与 R147（把通知卡挪进 `<footer class="docfoot">`）同时引入：footer 是新增节点，插入时多留了一对闭合。

## 3. 修法（最小改动）

1. 删除 `2404`、`2405` 两行（`</div>` 与 `</section>`）。
2. 确认 `#splash` 之后仍是：`</div>`（bento） → `</section>`（chapter） → `<footer class="docfoot">` → `</main>` → scrim → `aside`。
3. `node tools/sync-storybook-entry.mjs`（`index.html` 是生成物，必须同步）。
4. `node tools/preflight.mjs`。

## 4. 验收断言

1. `document.getElementById('workpreview').parentElement.className` 含 `workbench`。
2. `getComputedStyle(#workpreview).display === 'flex'`，宽度 ≥ 420（1440 下）。
3. 1440 首屏右侧无空白带：`main` 右边接一个 424 宽的面板。
4. 滚动到 `#button`、`#sheet`、`#notice` 三张卡，`#workpreview-context` 分别显示对应卡名。
5. `preflight` PASS；`HTMLParser` 配平扫描 0 失配。

## 5. 顺带记录（防止再误判）

- 我先前判成「preview 换卡不刷新」是**误报**：滚动侦测按“阅读线上的第一张卡”取 active（`updateActive()`），测试用 `scrollIntoView({block:'center'})` 时前一张卡的底边仍压在阅读线下方，所以显示上一张是设计行为。真正的故障是本单的“整块不显示”。
- 建议加门禁：`check-doc` 里补一条 **DOM 闭合配平**（div/section/main/aside 计数 + 失配行号），这类“删一个节点忘了删闭合”的回归目前没有任何工具能拦。


## 6. 执行记录（已落码）

- 删掉 `storybook-ui.html` 里 `#splash` 卡片之后那两行多余闭合（`</div>` + `</section>`）；`sync-storybook-entry.mjs` 已跑，`index.html` 与源一致。
- **DOM 配平扫描（HTMLParser，div/section/main/aside 栈）**：改前 4 条失配（`div@2404` 栈里是 `div(1663)>main(1667)`，随后 `section@2405`、`main@2415`、`div@2428`）→ 改后 **0 失配、栈空**。

| 断言 | 改前 | 改后 |
| --- | --- | --- |
| `#workpreview.parentElement.className` | `BODY` | **`shell workbench`** |
| `closest('.workbench')` | false | **true** |
| `display` | none | **flex** |
| 尺寸 / 位置（1440×900） | 0×0 | **424×725 @ x=992** |
| `main` 宽 | 700（右侧 472 空） | 700 + 424 并排 |
| `docH` | 12,521 | 12,521（不变） |

- **逐卡上下文（1440，滚到卡再取值）**：`#button` → `Button · Atom · Button`；`#sheet` → `Sheet · Component · Sheet`；`#notice` → `Notice · Molecule · Notice · not shipped`；`#splash` → `Cold start · Screen · Cold start`。
- **测法备注（避免再误判）**：`--dump-dom` 模式下 `requestAnimationFrame` 根本不触发，而 scroll spy 走 `requestAnimationFrame` 节流 —— 直接滚屏读值会一直停在首卡，看起来像「换卡不刷新」。正确做法：临时在 `<head>` 里把 rAF 换成 `setTimeout(cb,16)`，并在 `scrollTo` 后手动 `dispatchEvent(new Event('scroll'))`。
- **遗留（不在本单）**：rail 回来了，但除 `palette`/`roles` 外的卡在 rail 里是**空面**（Button 只显示标题，无预览内容）—— 这是 R139 B「每卡 1 个预览源 / 16 种容器类名」的范围，R155 只修「整块不显示」。
- 证据 `preview/p4/r155-rail.png`（BEFORE 右侧空白 / AFTER rail 回来 / AFTER 滚到 Button 上下文正确）。
