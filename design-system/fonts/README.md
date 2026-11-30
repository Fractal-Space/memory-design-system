# Fonts

全部自托管，不走 CDN。字族与字号角色由 `../tokens.css` 声明。

## v2 实际使用

| 文件 | 字族 | 许可 |
| --- | --- | --- |
| `doto-latin-var.woff2` | Doto | `DOTO-OFL.txt` |
| `dm-mono-latin-400.woff2` | DM Mono | `DM-MONO-OFL.txt` |

## v1 兼容保留

v2 的展示字用 Doto，正文/控件/像素别名用 DM Mono。以下字面仍被 `tokens.css` 的 v1 段声明，但 v2 不再使用：

- `dm-sans-latin-var.woff2` + `DM-SANS-OFL.txt`
- `silkscreen-latin-400.woff2` + `SILKSCREEN-OFL.txt`
- `fusion-pixel-12-sc.woff2` + `FUSION-PIXEL-OFL.txt`

未再引用的 Fusion Pixel 10、Instrument Sans、Till Text 已从本包移除。
