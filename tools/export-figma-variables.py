#!/usr/bin/env python3
"""Build Figma-native DTCG token files for Roomful UI.

Figma's Variables panel imports DTCG JSON, but it creates one mode per file.
So the export is two files with the same key/type set: Night and Day.
Run from the project root: python3 tools/export-figma-variables.py
"""
from __future__ import annotations

import json
import zipfile
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "exports" / "figma"

# 8 families / 49 steps. Values are the L1 source of truth in tokens-ui.css.
PRIMITIVES = {
    "neutral": {
        "0": "#F7F4FA", "50": "#ECE7F3", "100": "#DED8E8", "200": "#C9C1D6",
        "300": "#AAA1BC", "400": "#8D83A1", "500": "#706583", "600": "#574D68",
        "700": "#423A52", "800": "#2E2840", "900": "#211B30", "950": "#181222",
        "975": "#0F0B16",
    },
    "violet": {
        "100": "#ECE6FF", "200": "#D5CAFF", "300": "#BCA8FF", "400": "#9B82FF",
        "500": "#8266EF", "600": "#684CD0", "700": "#5036A9", "800": "#3C2782",
        "900": "#2A1A5C",
    },
    "ink": {"800": "#1D1926", "900": "#0E0B14", "950": "#08070D"},
    "sand": {"50": "#FBF8EF", "100": "#F7F1E4", "200": "#F1EBDD", "300": "#D8CEBC"},
    "green": {"100": "#CBE9D6", "300": "#8DC7A2", "400": "#68AE80", "600": "#3F7A56", "700": "#2A5C41"},
    "amber": {"100": "#F8E3AE", "300": "#DBB86C", "500": "#B68A45", "600": "#8A6227", "700": "#654513"},
    "rose": {"100": "#F4C5CB", "300": "#DB929B", "400": "#C8737E", "600": "#9C4D58", "700": "#73323B"},
    "blue": {"100": "#C2E0F2", "300": "#83BBD5", "400": "#5FA3C0", "600": "#33728D", "700": "#1E526A"},
}

# L2 roles → L1 step. Night and Day differ only in which step they point at.
SEMANTIC = {
    "surface": {
        "default": ("neutral", "950", "neutral", "50"),
        "sunken": ("neutral", "975", "neutral", "200"),
        "overlay": ("neutral", "900", "neutral", "0"),
        "inverse": ("sand", "100", "sand", "100"),
    },
    "text": {
        "primary": ("sand", "200", "ink", "800"),
        "secondary": ("neutral", "300", "neutral", "800"),
        "disabled": ("neutral", "500", "neutral", "500"),
        "on-action": ("ink", "900", "sand", "50"),
        "on-inverse": ("ink", "950", "ink", "950"),
    },
    "border": {"subtle": ("neutral", "500", "neutral", "400")},
    "brand": {
        "mark": ("violet", "400", "violet", "700"),
        "deep": ("violet", "900", "violet", "900"),
    },
    "action": {
        "primary": ("violet", "400", "violet", "700"),
        "primary-pressed": ("violet", "500", "violet", "900"),
        "secondary": ("violet", "700", "violet", "300"),
    },
    "feedback": {
        "success": ("green", "400", "green", "700"),
        "warning": ("amber", "300", "amber", "600"),
        "danger": ("rose", "400", "rose", "600"),
        "info": ("blue", "400", "blue", "700"),
    },
    "chrome": {
        "status": ("sand", "200", "sand", "200"),
        "island": ("ink", "900", "ink", "900"),
        "surround": ("ink", "950", "neutral", "100"),
    },
}

# Edge outline colours: 1 = 62% border, 2 = border alias, 3 = 72% border + 28% text-secondary.
OUTLINE_COLORS = {
    "night": {
        "1": ((112, 101, 131), 0.62),
        "3": ((128, 118, 147), 1.0),
    },
    "day": {
        "1": ((141, 131, 161), 0.62),
        "3": ((114, 106, 134), 1.0),
    },
}

# Edge material colours are alpha, not line roles. Night / Day differ in alpha only.
EDGE_COLORS = {
    "rim-light": ((255, 255, 255), 0.30, 0.35),
    "rim-shade": ((0, 0, 0), 0.40, 0.26),
    "bevel-light": ((255, 255, 255), 0.16, 0.18),
    "bevel-shade": ((0, 0, 0), 0.24, 0.14),
    "sheen": ((255, 255, 255), 0.08, 0.10),
    "sheen-soft": ((255, 255, 255), 0.06, 0.08),
    "sheen-strong": ((255, 255, 255), 0.10, 0.12),
}

# Leaf-only values: these are the same in both modes.
DIMENSIONS = {
    "space": {
        "1": 2, "8": 8, "icon-pad": 12, "label-gap": 8, "tool-inset": 8,
        "tool-top": 48, "tab-inset": 4, "focus-offset": 2, "home-top": 21,
    },
    "size": {
        "16": 16, "24": 24, "32": 32, "64": 64, "icon": 24, "target": 48,
        "tab": 49, "scrim": 132, "hairline": 1, "stage-width": 376,
        "stage-height": 812, "card": 280, "button-sm": 32, "button-lg": 56,
        "icon-sm": 16, "icon-lg": 32, "status": 44, "status-col": 140,
        "status-group": 132, "island": 95, "island-height": 36.67,
        "home-area": 34, "home-width": 144, "home-height": 5,
    },
    "edge": {"line": 1, "soft": 2, "hard": 4},
    "radius": {"island": 18.33, "home": 100},
    "shape": {"cut-step": 2, "cut-button": 4},
    "blur": {"chrome": 6, "chrome-raised": 10},
}

TYPE_SIZES = {"size": {"12": 12, "14": 14, "18": 18, "20": 20, "30": 30, "40": 40, "60": 60},
              "leading": {"16": 16, "18": 18, "20": 20}}
# Semantic type values, already resolved to pixels.
TYPE_SEMANTIC = {
    "display": {"xl": 60, "l": 40, "m": 30, "default": 40},
    "title": {"default": 30},
    "heading": {"default": 20, "s": 18},
    "ui": {"default": 14},
    "body": {"size": 14, "leading": 20},
    "micro": {"default": 12},
    "leading": {"micro": 16, "caption": 18},
    "mono": {"size": 12, "leading": 16},
}
WEIGHTS = {"regular": 400, "bold": 700, "display": 800}
FONT_FAMILIES = {"display": "Doto", "text": "DM Mono", "mono": "DM Mono", "pixel": "DM Mono"}
DURATIONS_MS = {"120": 0.12, "200": 0.20, "320": 0.32, "420": 0.42}
EASINGS = {"linear": "linear", "frame": "steps(16,end)"}
ALPHAS = {"tool": 200, "tab-1": 174, "tab-2": 225, "tab-3": 245, "hint": 220, "popup": 210,
          "chrome": 107, "chrome-raised": 82}


def hex_to_components(value: str) -> dict:
    h = value.lstrip("#")
    if len(h) != 6:
        raise ValueError(f"Expected #RRGGBB, got {value}")
    rgb = [int(h[i:i + 2], 16) for i in (0, 2, 4)]
    return {
        "colorSpace": "srgb",
        "components": [round(c / 255, 6) for c in rgb],
        "alpha": 1,
        "hex": value.upper(),
    }


def put(tree: dict, path: str, obj: dict) -> None:
    node = tree
    parts = path.split(".")
    for part in parts[:-1]:
        node = node.setdefault(part, {})
    node[parts[-1]] = obj


def color_token(value: str) -> dict:
    return {"$type": "color", "$value": hex_to_components(value)}


def alpha_color_token(rgb: tuple[int, int, int], alpha: float) -> dict:
    return {
        "$type": "color",
        "$value": {
            "colorSpace": "srgb",
            "components": [round(c / 255, 6) for c in rgb],
            "alpha": alpha,
            "hex": "#" + "".join(f"{c:02X}" for c in rgb),
        },
    }


def color_alias(family: str, step: str) -> dict:
    return {"$type": "color", "$value": f"{{color.{family}.{step}}}"}


def dimension_token(value: float) -> dict:
    return {"$type": "dimension", "$value": {"value": value, "unit": "px"}}


def number_token(value: float) -> dict:
    return {"$type": "number", "$value": value}


def build(mode: str) -> dict:
    if mode not in ("night", "day"):
        raise ValueError(mode)
    tree: dict = {}

    for family, steps in PRIMITIVES.items():
        for step, value in steps.items():
            put(tree, f"color.{family}.{step}", color_token(value))

    for role_group, roles in SEMANTIC.items():
        for role, refs in roles.items():
            family, step = (refs[0], refs[1]) if mode == "night" else (refs[2], refs[3])
            put(tree, f"color.{role_group}.{role}", color_alias(family, step))

    for role, (rgb, alpha_night, alpha_day) in EDGE_COLORS.items():
        alpha = alpha_night if mode == "night" else alpha_day
        put(tree, f"color.edge.{role}", alpha_color_token(rgb, alpha))

    rgb, alpha = OUTLINE_COLORS[mode]["1"]
    put(tree, "color.edge.outline-1", alpha_color_token(rgb, alpha))
    put(tree, "color.edge.outline-2", color_alias("border", "subtle"))
    rgb, alpha = OUTLINE_COLORS[mode]["3"]
    put(tree, "color.edge.outline-3", alpha_color_token(rgb, alpha))

    # Shared metric / type / motion tokens.
    for group, items in DIMENSIONS.items():
        for name, value in items.items():
            put(tree, f"{group}.{name}", dimension_token(value))

    for group, items in TYPE_SIZES.items():
        for name, value in items.items():
            put(tree, f"type.{group}.{name}", dimension_token(value))

    for group, items in TYPE_SEMANTIC.items():
        for name, value in items.items():
            put(tree, f"type.{group}.{name}", dimension_token(value))

    for name, value in WEIGHTS.items():
        put(tree, f"type.weight.{name}", number_token(value))

    for name, value in FONT_FAMILIES.items():
        put(tree, f"font.{name}", {"$type": "fontFamily", "$value": value})

    for name, value in DURATIONS_MS.items():
        put(tree, f"motion.duration.{name}", {"$type": "duration", "$value": {"value": value, "unit": "s"}})

    for name, value in EASINGS.items():
        put(tree, f"motion.easing.{name}", {"$type": "string", "$value": value})

    for name, value in ALPHAS.items():
        put(tree, f"alpha.{name}", number_token(value))

    return tree


README = """Roomful UI → Figma Variables
=============================

这个压缩包是 Figma 原生 Variables 导入格式：DTCG JSON，每个 mode 一个文件。

导入步骤
1. 解压，得到 Night.tokens.json 和 Day.tokens.json。
2. Figma 左侧打开 Variables。
3. 新建一个 collection，命名 Roomful。
4. 一次选中两个 JSON，拖进 Variables 画布（不要只拖一个，否则只有单 mode）。
5. Figma 会为每个文件建一个 mode。若 mode 名称来自文件名，保留 Night / Day；
   把 Night 拖到最左列，作为默认 mode。
6. 颜色名是 color/*；语义色指向 L1 阶的 alias。数值/字体/字号在同一 collection 内。

口径
- 49 个 L1 色阶 + 22 个 L2 语义色（surface / text / border / brand / action / feedback / chrome）+ 7 个 edge 材质色（rim / bevel / sheen）+ 3 个 edge 轮廓色（outline 1/2/3）。
- 语义色在 Night 和 Day 指向不同 L1 阶，导入后保持 alias，不改写为死 hex。
- 另外含 space / size / radius / shape / blur / edge / type / font / motion / alpha。
- 房间插画的 20 个冻结 ART 色不导出：它是 asset，不是 UI token。
- 只使用 Figma 原生支持的 DTCG 类型：color / dimension / fontFamily / duration / number / string。
- Figma 原生导入表没有 Easing 类型；motion/easing 会作为 string 变量导入，只作记录，不会自动变成 Easing variable。

注意
- Figma 原生导入以“文件 = mode”工作；一个 JSON 不能同时表达两个 mode。
- 若已有同名 collection，请用 “Import mode” 逐 mode 更新，而不是重新拖成新 collection。
- 令牌改过之后，在项目根运行：python3 tools/export-figma-variables.py
"""


def main() -> None:
    OUT.mkdir(parents=True, exist_ok=True)
    for mode, label in (("night", "Night"), ("day", "Day")):
        data = build(mode)
        path = OUT / f"{label}.tokens.json"
        path.write_text(json.dumps(data, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
        print(path.relative_to(ROOT), "tokens:", count_tokens(data))

    (OUT / "README.md").write_text(README, encoding="utf-8")
    (OUT / "README.txt").write_text(README, encoding="utf-8")

    zip_path = OUT.parent / "roomful-figma-variables.zip"
    with zipfile.ZipFile(zip_path, "w", compression=zipfile.ZIP_DEFLATED) as z:
        for name in ("Night.tokens.json", "Day.tokens.json", "README.md", "README.txt"):
            z.write(OUT / name, arcname=name)
    print("zip:", zip_path.relative_to(ROOT))


def count_tokens(node: dict) -> int:
    return sum(1 for _ in walk(node))


def walk(node: dict):
    for key, value in node.items():
        if isinstance(value, dict) and "$type" in value:
            yield key
        elif isinstance(value, dict):
            yield from walk(value)


if __name__ == "__main__":
    main()
