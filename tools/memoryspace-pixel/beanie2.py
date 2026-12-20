# -*- coding: utf-8 -*-
"""MemorySpace 像素物件 · 48×48 · 米白熊耳毛线帽自拍

参考附图：米白绒感熊耳毛线帽（两只圆耳横长在帽身两侧肩上、帽口厚）/
黑大圆框眼镜 / 齐肩深棕微卷发（浅棕挑染、发尾外翻）/
黑高领 + 黑白宽竖块针织开衫 / 银项链星形吊坠 / 暖棕肤。
不生图：48 网格手工排布 + 李子紫→干玫瑰三停渐变背景（4×4 Bayer 抖动）。
用法：python3 beanie2.py <输出png> [scale]   DRAW=1 打印网格
"""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from png import write_png

N = 48
G = [['A'] * N for _ in range(N)]


def band(y, x0, x1, k, mirror=False):
    for x in range(x0, x1 + 1):
        if 0 <= x < N:
            G[y][x] = k
    if mirror:
        for x in range(N - 1 - x1, N - x0):
            if 0 <= x < N:
                G[y][x] = k


def spans(d, k, mirror=False):
    for y, seg in d.items():
        for a, b in (seg if isinstance(seg, list) else [seg]):
            band(y, a, b, k, mirror)


def ring(shape, kin, kring, mirror=False):
    inner = set()
    for y, (a, b) in shape.items():
        for x in range(a, b + 1):
            inner.add((y, x))
            if mirror:
                inner.add((y, N - 1 - x))
    for (y, x) in list(inner):
        for dy, dx in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            p = (y + dy, x + dx)
            if 0 <= p[0] < N and 0 <= p[1] < N and p not in inner:
                G[p[0]][p[1]] = kring
    for (y, x) in inner:
        G[y][x] = kin


# ================= 1. 头发（蓬松微卷、发尾外翻） =================
HAIR = {
 11: (13, 15), 12: (11, 16), 13: (10, 16), 14: (9, 16),
 15: (8, 16),  16: (8, 16),  17: (7, 16),  18: (7, 16),
 19: (6, 16),  20: (7, 16),  21: (6, 16),  22: (6, 16),
 23: (5, 16),  24: (6, 16),  25: (5, 16),  26: (5, 16),
 27: (4, 16),  28: (5, 17),  29: (4, 17),  30: (4, 17),
 31: (3, 17),  32: (4, 17),  33: (3, 18),  34: (4, 18),
 35: (4, 19),  36: (5, 19),  37: (6, 20),  38: (8, 20),
 39: (10, 20), 40: (12, 20), 41: (14, 20), 42: (16, 20),
}
spans(HAIR, 'h', mirror=True)
for y, (a, b) in HAIR.items():
    G[y][b] = 'q'
    G[y][N - 1 - b] = 'q'
# 外缘受光（上半段，1 格，连续）
spans({13: [(10, 10)], 14: [(9, 9)], 15: [(8, 8)], 16: [(8, 8)],
       17: [(7, 7)], 18: [(7, 7)], 19: [(6, 6)], 20: [(7, 7)],
       21: [(6, 6)], 22: [(6, 6)]}, 'H', mirror=True)
# 浅棕挑染：两段连着
spans({33: [(3, 4)], 34: [(4, 5)], 35: [(4, 5)]}, 'l', mirror=True)

# ================= 2. 脸 =================
FACE = {
 15: (17, 30), 16: (16, 31), 17: (15, 32), 18: (15, 32), 19: (15, 32),
 20: (15, 32), 21: (15, 32), 22: (15, 32), 23: (15, 32), 24: (15, 32),
 25: (15, 32), 26: (15, 32), 27: (15, 32), 28: (16, 31), 29: (17, 30),
 30: (19, 28), 31: (21, 26), 32: (22, 25),
}
spans(FACE, 's')
for y, (a, b) in FACE.items():
    if y >= 22:
        G[y][b] = 'd'

# ================= 3. 前发（压住两颊，只吃 1–2 格） =================
spans({15: [(15, 16)], 16: [(15, 16)], 17: [(15, 16)], 18: [(15, 16)],
       19: [(15, 16)], 20: [(15, 16)], 21: [(15, 16)], 22: [(15, 16)],
       23: [(15, 16)], 24: [(15, 17)], 25: [(15, 17)], 26: [(15, 17)],
       27: [(15, 17)], 28: [(16, 17)], 29: [(16, 18)], 30: [(17, 19)],
       31: [(18, 19)]}, 'h', mirror=True)

# ================= 4. 米白熊耳毛线帽 =================
CROWN = {2: (17, 30), 3: (15, 32), 4: (13, 34), 5: (12, 35),
         6: (11, 36), 7: (11, 36), 8: (11, 36)}
spans(CROWN, 'C')
EAR = {1: (11, 14), 2: (9, 16), 3: (9, 17), 4: (10, 17)}
spans(EAR, 'C', mirror=True)


CUFF = {9: (11, 36), 10: (10, 37), 11: (10, 37), 12: (10, 37),
        13: (11, 36)}
spans(CUFF, 'C')
spans({14: (12, 35)}, 'C')
spans({15: [(14, 26)]}, 'C')

spans({9: [(11, 36)]}, 'D')
spans({15: [(14, 26)]}, 'D')
spans({10: [(11, 15)], 11: [(10, 14)], 12: [(10, 13)]}, 'B')

# ================= 5. 黑大圆框眼镜 =================
LENS = {18: (17, 20), 19: (16, 21), 20: (15, 22), 21: (15, 22),
        22: (15, 22), 23: (16, 21), 24: (17, 20)}
ring(LENS, 's', 'K', mirror=True)

# ================= 6. 五官 =================
spans({20: [(17, 20), (27, 30)], 21: [(17, 20), (27, 30)]}, 'e')
spans({20: [(18, 18), (29, 29)]}, 'w')
spans({26: [(23, 24)]}, 'd')
spans({28: [(22, 25)], 29: [(23, 24)]}, 'p')

# ================= 7. 黑高领 / 针织开衫 / 项链 =================
spans({32: [(22, 25)], 33: [(20, 27)], 34: [(18, 29)],
       35: [(17, 30)]}, 'T')
KNIT = {35: [(12, 18), (29, 35)], 36: [(9, 18), (29, 38)],
        37: [(5, 18), (29, 42)], 38: [(2, 18), (29, 45)]}
spans(KNIT, 'K')
for y in range(36, 40):
    band(y, 19, 28, 'K')
for y in range(39, 48):
    band(y, 0, 47, 'K')
CREAM = {37: [(13, 17)], 38: [(10, 16)], 39: [(6, 15)], 40: [(4, 13)]}
for y, seg in CREAM.items():
    for a, b in seg:
        band(y, a, b, 'c', mirror=True)
for y in range(41, 48):
    band(y, 4, 12, 'c', mirror=True)
for y in range(41, 48):
    band(y, 24, 24, 't')
spans({35: [(20, 20), (27, 27)],
       36: [(21, 21), (26, 26)],
       37: [(22, 22), (25, 25)],
       38: [(23, 24)]}, 'v')

# 下颌两侧 / 颈侧不留底色
for y in range(29, 34):
    for x in range(14, 34):
        if G[y][x] == 'A':
            G[y][x] = 'h'

# ================= 8. 出图 =================
COL = {
 'h': (0x45, 0x33, 0x2A),
 'H': (0x5C, 0x45, 0x35),
 'q': (0x2B, 0x1F, 0x19),
 'l': (0x8A, 0x65, 0x47),
 's': (0xC9, 0x9B, 0x78),
 'd': (0xA9, 0x76, 0x4F),
 'K': (0x14, 0x11, 0x0F),
 'T': (0x1E, 0x1A, 0x16),
 't': (0x2E, 0x28, 0x23),
 'c': (0xE9, 0xE2, 0xD4),
 'C': (0xF1, 0xE9, 0xDA),
 'B': (0xFB, 0xF7, 0xEC),
 'D': (0xD9, 0xCB, 0xB4),
 'E': (0xE7, 0xD9, 0xC0),
 'v': (0xA6, 0xA7, 0xB4),
 'e': (0x24, 0x1A, 0x15),
 'w': (0xF7, 0xF4, 0xEE),
 'p': (0xB5, 0x6B, 0x66),
}

S = int(sys.argv[2]) if len(sys.argv) > 2 else 32
W = H = N * S
img = bytearray(W * H * 3)
TOP, MID, BOT = (0x22, 0x1A, 0x3C), (0x4E, 0x2A, 0x52), (0x8E, 0x54, 0x68)
BAYER = ((0, 8, 2, 10), (12, 4, 14, 6), (3, 11, 1, 9), (15, 7, 13, 5))


def lerp(a, b, t):
    return tuple(x + (y - x) * t for x, y in zip(a, b))


for y in range(H):
    t = y / (H - 1)
    base = lerp(TOP, MID, t / 0.5) if t < 0.5 else lerp(MID, BOT, (t - 0.5) / 0.5)
    row = BAYER[y & 3]
    o = y * W * 3
    for x in range(W):
        c = lerp(base, (base[0] + 6, base[1] + 3, base[2] + 6), x / (W - 1) * 0.5)
        d = (row[x & 3] - 7.5) / 7.5 * 0.9
        img[o] = max(0, min(255, round(c[0] + d)))
        img[o + 1] = max(0, min(255, round(c[1] + d)))
        img[o + 2] = max(0, min(255, round(c[2] + d)))
        o += 3

for j in range(N):
    for i in range(N):
        k = G[j][i]
        if k not in COL:
            continue
        c = COL[k]
        for yy in range(j * S, (j + 1) * S):
            base = yy * W * 3
            for xx in range(i * S, (i + 1) * S):
                o = base + xx * 3
                img[o], img[o + 1], img[o + 2] = c

out = sys.argv[1] if len(sys.argv) > 1 else '/tmp/mk4/me.png'
write_png(out, W, H, img)
print('wrote', out, W, H)
if os.environ.get('DRAW'):
    print('    ' + ''.join(str(i % 10) for i in range(N)))
    for j, row in enumerate(G):
        print('%2d  ' % j + ''.join(row))
