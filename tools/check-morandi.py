#!/usr/bin/env python3
"""莫兰迪资产包验收闸门。

用法：python3 tools/check-morandi.py [目录，默认 assets/scene-morandi]

判定「这件是不是真的重画过」，不看主观，只看六条可测事实：
  1 尺寸是否与旧矩形裁切框完全相同（相同 = 没重画）
  2 四角 alpha 是否为 0（不为 0 = 背景没去干净 / 被矩形截断）
  3 前景占面积比是否过高（过高 = 还是整块矩形）
  4 是否出现 14 色板以外的颜色
  5 svg 是否一条 path 都没有（0 条 = 位图逐格转 rect，不是矢量重绘）
  6 svg 里 rect 占图形总数的比例是否过高（>30% = 仍是像素格拼图）

退出码：0 全过；1 有 FAIL。
"""
import json
import os
import re
import subprocess
import sys
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
OUT_DIR = Path(sys.argv[1]) if len(sys.argv) > 1 else ROOT / "assets" / "scene-morandi"
CROP_MANIFEST = ROOT / "assets" / "illustration" / "manifest.json"
PALETTE = OUT_DIR / "palette.json"

# 阈值
CORNER_ALPHA_MAX = 0
COVER_MAX = 0.75
RECT_RATIO_MAX = 0.30
MIN_PATH = 1


def load_crop_boxes():
    data = json.loads(CROP_MANIFEST.read_text())
    return {
        it["slug"]: (it["px"]["w"], it["px"]["h"]) for it in data.get("items", [])
    }


def load_palette():
    data = json.loads(PALETTE.read_text())
    return {t["value"].upper().lstrip("#") for t in data.get("tokens", [])}


def svg_counts(path):
    text = path.read_text(errors="ignore")
    paths = len(re.findall(r"<path\b", text))
    rects = len(re.findall(r"<rect\b", text))
    images = len(re.findall(r"<image\b", text))
    return paths, rects, images


def main():
    boxes = load_crop_boxes()
    palette = load_palette()
    pngs = sorted(OUT_DIR.glob("*.png"))
    fails = []
    warns = []

    if not pngs:
        print(f"FAIL 目录里没有 png：{OUT_DIR}")
        return 1

    for slug, (cw, ch) in sorted(boxes.items()):
        png = OUT_DIR / f"{slug}.png"
        svg = OUT_DIR / f"{slug}.svg"
        if not png.exists():
            fails.append(f"{slug:16s} 缺 png")
            continue
        if not svg.exists():
            fails.append(f"{slug:16s} 缺 svg")
            continue

        im = Image.open(png).convert("RGBA")
        w, h = im.size

        if (w, h) == (cw, ch):
            fails.append(f"{slug:16s} 尺寸 {w}×{h} 与裁切框完全相同 → 未重画")

        a = im.getchannel("A")
        corners = [a.getpixel(p) for p in ((0, 0), (w - 1, 0), (0, h - 1), (w - 1, h - 1))]
        bad = [c for c in corners if c > CORNER_ALPHA_MAX]
        if bad:
            fails.append(f"{slug:16s} 四角 alpha {corners} → 背景未去净")

        cover = sum(1 for p in im.getdata() if p[3] > 0) / (w * h)
        if cover > COVER_MAX:
            fails.append(f"{slug:16s} 前景占比 {cover:.2f} > {COVER_MAX} → 仍是整块矩形")

        out_of_palette = set()
        for p in im.getdata():
            if p[3] > 0:
                hx = "%02X%02X%02X" % p[:3]
                if hx not in palette:
                    out_of_palette.add(hx)
        if out_of_palette:
            fails.append(f"{slug:16s} 色板外颜色 {sorted(out_of_palette)[:4]}")

        paths, rects, images = svg_counts(svg)
        if images:
            fails.append(f"{slug:16s} svg 内嵌位图 <image> ×{images}")
        if paths < MIN_PATH:
            fails.append(f"{slug:16s} svg path={paths} → 位图转 rect，不是矢量重绘")
        total = paths + rects
        if total and rects / total > RECT_RATIO_MAX:
            fails.append(
                f"{slug:16s} svg rect {rects}/{total} = {rects/total:.0%} > {RECT_RATIO_MAX:.0%} → 像素格拼图"
            )

    # 色板覆盖率只作提示：缺一色说明暗部没画
    used = set()
    for png in pngs:
        im = Image.open(png).convert("RGBA")
        for p in im.getdata():
            if p[3] > 0:
                used.add("%02X%02X%02X" % p[:3])
    missing = sorted(palette - used)
    if missing:
        warns.append(f"全局未使用色板色 {missing}（暗部或玻璃层缺一档）")

    for line in fails:
        print("FAIL " + line)
    for line in warns:
        print("WARN " + line)
    print(f"\n共 {len(pngs)} 件，FAIL {len(fails)} 条，WARN {len(warns)} 条")
    return 1 if fails else 0


if __name__ == "__main__":
    sys.exit(main())
