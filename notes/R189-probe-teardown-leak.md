# R189 · 门禁探针 teardown 残留（headless chrome 泄漏 + 主进程不退）

> 状态：**待施工（只出单，未动码）** ｜ 日期：2026-12-21 ｜ 分支：`design-tweaks`
> 影响文件：`tools/check-ui.mjs`（`runProbe` finally）、`tools/check-elevation.mjs`（同型，需核）
> 是否改码：**是**（未动）｜ 上游：R186 C1 已修后的基线复跑实测

## 0. 复制即用 prompt

```text
【流转】助手起草 → 执行者施工，单段。

在 /Users/d502/Desktop/apg/roomful（macOS，Bash，分支 design-tweaks）修 notes/R189-probe-teardown-leak.md。
只改 tools/check-ui.mjs 与 tools/check-elevation.mjs 的探针清理段；断言一条不动。
不 commit、不 push、不建子 agent；不用用户 Chrome/Safari。
验收：连跑两次 preflight，ps 中 --user-data-dir=*ui* 计数为 0，进程 3 分钟内自然退出。
```

## 1. 一句话

`preflight` 结果 PASS，但**跑完不退出**、并留下 **4 个 headless chrome**：清理段先删 profile 目录、从不杀进程，删完路径消失就再也定位不到。

## 2. 事实（2026-12-21 22:27 实测）

| 项 | 数值 |
| --- | --- |
| preflight 结果 | PASS 11/11，回执 `2026-12-21T14:27:57Z` |
| Node 主进程 | 8 分钟未退出（被后台化后手工 stop） |
| 残留进程 | 4 个：`.../T/ui-Ywo7SD/prof` ×2、`.../T/ui28-gXEiI0` ×2 |
| 清理方式 | 只能按 `--user-data-dir` 路径手工 `pkill`（已清，非本线的一律没动） |
| 同期其他残留 | `/tmp/r179prof` ×3（41 分钟前，并行线 R179 探针所有，未动） |

根因在 `tools/check-ui.mjs:403–409`：

```js
const prof = path.join(tmp, 'prof');
try { dom = execFileSync(CHROME, [... `--user-data-dir=${prof}` ...]); }
catch (e) { ...; return null; }
finally { try { fs.rmSync(tmp, { recursive: true, force: true }); } catch {} }   // ← 只删目录，从不 kill
```

- `execFileSync` 只等**主进程**退出；Chrome 的 gpu/renderer 子进程仍挂在该 `--user-data-dir` 上。
- `rmSync` 把目录删掉后，进程的 `--user-data-dir` 路径已不存在，后续无法按路径定位 → 只能靠 `ps` 人工认。
- 两个 `ui-` 前缀（check-ui）与 `ui28-`（check-elevation）同时残留，说明是**同型缺陷**，不只一处。

## 3. 施工（单段）

1. **先 kill 再删**：`finally` 内顺序改成 ① 按 `--user-data-dir=${prof}` 反查并结束进程（`pkill -f -- "--user-data-dir=${prof}"`，或 spawn 时 `detached:true` 后 `process.kill(-pid)` 整组回收）② 短暂等待 ③ `rmSync`。
2. **同型对齐**：把清理抽成 `tools/probe-teardown.mjs` 之类的单函数，`check-ui` / `check-elevation` / `check-house` / `check-workbench` 统一调用，不再各写一份（避免第 5 处再漏）。
3. **兜底超时**：给探针加显式 timeout，超时按失败报 `RUN`，但**先 kill 再报**，不留孤儿。

## 4. 可测断言

1. 连跑 `node tools/preflight.mjs` 两次，`ps -eo command | grep -c 'user-data-dir=.*ui'` 为 **0**。
2. 两次运行的 Node 进程在 **3 分钟内**自然退出（不再需要手工 stop）。
3. 门禁结论、条目数、指纹逻辑**不变**（仍 11/11，断言一条未动）。

## 5. 不做清单

- 不 kill 并行线的探针（`/tmp/r179prof` 等），不全局 `pkill chrome`。
- 不改任何检查断言与阈值。
- 不动 `--headless=new` / 独立 profile 这套设置（R 前序已定，是本单的前提）。

## 6. 回执模板

```text
R189 回执 · <日期>
改了什么：<抽函数名 / 覆盖哪几个 check-*.mjs>
证据：连跑两次 preflight，残留进程 0，Node 退出耗时 <...>
门禁：11/11 PASS（指纹 <...>）
```
