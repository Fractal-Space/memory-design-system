# tools/pixdiff.py — 像素级比对：只改名不该有视觉差异，差一格就报出来
# 用法：python3 tools/pixdiff.py <before.png> <after.png>
# 退出码：0 完全一致；1 有差异或尺寸不同（打印差格数与包围盒）
import sys
from PIL import Image, ImageChops

def main():
    if len(sys.argv) != 3:
        print("usage: python3 tools/pixdiff.py <before.png> <after.png>")
        return 2
    a, b = (Image.open(p).convert("RGB") for p in sys.argv[1:])
    if a.size != b.size:
        print(f"SIZE DIFF  {a.size} -> {b.size}")
        return 1
    diff = ImageChops.difference(a, b).convert("L")
    bbox = diff.getbbox()
    if bbox is None:
        print(f"IDENTICAL  {a.size[0]}x{a.size[1]}  pixels=0")
        return 0
    hist = diff.histogram()
    n = sum(hist[1:])
    print(f"DIFF  {a.size[0]}x{a.size[1]}  pixels={n}  bbox={bbox}")
    # 逐行列出差异最集中的 5 行，便于定位是哪一层被动了
    px = diff.load()
    rows = {}
    for y in range(a.size[1]):
        c = sum(1 for x in range(a.size[0]) if px[x, y])
        if c:
            rows[y] = c
    for y, c in sorted(rows.items(), key=lambda kv: -kv[1])[:5]:
        print(f"  y={y}  diff={c}")
    return 1

if __name__ == "__main__":
    sys.exit(main())
