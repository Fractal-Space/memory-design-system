# assets/scene-morandi — 莫兰迪场景包

莫兰迪 14 色场景资产：每件拆件 PNG + SVG 成对，另有拼合场景与色板。

| 文件类 | 内容 |
| --- | --- |
| `<slug>.png` / `<slug>.svg` | 19 件拆件（窗、玻璃、月、相框、照片串、书架、壁灯、长桌、箱、书摞、杯、台灯、地毯、沙发、人物、猫、左右盆栽、窗台盆栽、光束） |
| `scene.svg` | 按层序拼合的整景 |
| `palette.json` | 14 个莫兰迪色键（`m-wall` / `m-floor` …） |

## 再生成

```bash
python3 tools/build-morandi-v2.py   # v2 场景包
python3 tools/build-morandi.py      # v1（历史）
```

脚本先清空输出目录的 SVG / PNG 再重绘；改色板或形体后重跑，不要手改导出件。验收闸门：`tools/check-morandi.py`。
