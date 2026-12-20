# exports/ — 导出产物

| 路径 | 内容 |
| --- | --- |
| `figma/` | 解压后的 DTCG JSON：`Night.tokens.json` / `Day.tokens.json` + 导入说明 `README.md` |
| `roomful-figma-variables.zip` | 打包好的 Figma Variables 导入包（两个 JSON + README） |

## 重新生成

```bash
python3 tools/export-figma-variables.py
```

脚本会重写 `figma/` 内两个 JSON、`README.md` / `README.txt`，并刷新根目录 zip。token 改完后重跑本命令，不要手改导出文件。

> 房间插画的冻结 ART 色板不导出：它是画面资产，不是 UI token。
