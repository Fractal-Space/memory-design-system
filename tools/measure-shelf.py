#!/usr/bin/env python3
"""P2 书架判据（v1）。
用法：python3 tools/measure-shelf.py <after.png> night|day [--base <before.png>] [--dump]

四项：
 1. 框外 diff（框 x146–186 / y70–214，逐像素 max channel 差 >6 计差）必须 0
 2. 每层书数 ∈[3,5]（顶格例外：2 竖书 + 盆栽；底格 3 横书）
 3. 每层留空比 ≥40%（留空 = 内腔 26 格里没有书像素的列）
 4. 书色集合 ⊆{P,M,B,r}，且每层至少一本 P
"""
import sys
from PIL import Image

BOX = (146, 70, 186, 214)
INNER = (153, 178)                      # 含端点，共 26 列
COMPS = [(80, 103), (106, 131), (134, 159), (162, 187), (190, 207)
         ]                              # 五格，下界是层板上沿
# 书可见的颜色 = 本色 + 它受光那一阶（顶沿 1px）
BOOK = {
    'night': {'P': ['#C67BB7'], 'M': ['#8FB89A'], 'B': ['#7A99D4'], 'r': ['#AF5A87', '#825087']},
    'day':   {'P': ['#D695C4'], 'M': ['#A3C7AB'], 'B': ['#94AEDC'], 'r': ['#C46E97', '#96609C']},
}


def rgb(h):
    return (int(h[1:3], 16), int(h[3:5], 16), int(h[5:7], 16))


def main():
    args = [a for a in sys.argv[1:] if not a.startswith('--')]
    after = Image.open(args[0]).convert('RGB')
    mode = args[1]
    base = None
    if '--base' in sys.argv:
        base = Image.open(sys.argv[sys.argv.index('--base') + 1]).convert('RGB')
    dump = '--dump' in sys.argv

    s = after.width / 188
    hex2key = {}
    for k, hs in BOOK[mode].items():
        for h in hs:
            hex2key[rgb(h)] = k

    # 1 框外 diff
    if base is not None:
        diff = 0
        bx = (int(BOX[0] * s), int(BOX[1] * s), int(BOX[2] * s), int(BOX[3] * s))
        for y in range(after.height):
            for x in range(after.width):
                if bx[0] <= x < bx[2] and bx[1] <= y < bx[3]:
                    continue
                if max(abs(u - v) for u, v in zip(after.getpixel((x, y)), base.getpixel((x, y)))) > 6:
                    diff += 1
        print(f'  1. 框外 diff = {diff}   要求 0')
    else:
        print('  1. 框外 diff = 未跑（没给 --base）')

    # 2/3/4 逐格
    bad = []
    for i, (y0, y1) in enumerate(COMPS, 1):
        keys, cols, counts = set(), [], {}
        for x in range(INNER[0], INNER[1] + 1):
            c = 0
            for y in range(y0, y1 + 1):
                k = hex2key.get(after.getpixel((int((x + 0.5) * s), int((y + 0.5) * s))))
                if k:
                    c += 1
                    keys.add(k)
            if i == 5:
                if c:
                    cols.append(x)
            elif c >= 8:                       # 竖书列：整列够高；盆栽叶每列只有 1–2 格
                cols.append(x)
                counts[x] = c
        if i == 5:                             # 横放：按行分段数书
            rowskin = []
            for y in range(y0, y1 + 1):
                if any(hex2key.get(after.getpixel((int((x + 0.5) * s), int((y + 0.5) * s))))
                       for x in range(INNER[0], INNER[1] + 1)):
                    rowskin.append(y)
            bands = []
            for y in rowskin:
                if bands and y - bands[-1][1] == 1:
                    bands[-1][1] = y
                else:
                    bands.append([y, y])
            books = len(bands)
        else:
            runs = []
            for x in cols:
                if runs and x - runs[-1][1] == 1:
                    runs[-1][1] = x
                else:
                    runs.append([x, x])
            books = len(runs)
        empty = 1 - len(cols) / (INNER[1] - INNER[0] + 1)
        ok_n = (books == 2) if i == 1 else (3 <= books <= 5)
        ok_p = 'P' in keys
        ok_e = empty >= 0.40
        print(f'  L{i} 书 {books} 本{"" if ok_n else " ✗数"}｜留空 {empty*100:.0f}%{"" if ok_e else " ✗空"}'
              f'｜色 {"".join(sorted(keys))}{"" if ok_p else " ✗缺P"}｜列 {cols[0] if cols else "-"}–{cols[-1] if cols else "-"}')
        if not (ok_n and ok_e and ok_p):
            bad.append(i)
    print(f'  2–4 {"全过" if not bad else "未过 L" + ",".join(map(str, bad))}')
    if dump:
        sys.exit(0)


if __name__ == '__main__':
    main()
