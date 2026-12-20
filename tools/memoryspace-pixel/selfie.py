# -*- coding: utf-8 -*-
"""MemorySpace 像素物件 · 48×48 · 自拍肖像

参考附图：齐肩微卷深棕发（发尾浅灰挑染）/ 黑圆框大眼镜 / 黑高领打底 +
黑白宽竖块针织开衫 / 银项链星形吊坠 / 暖棕肤色。
不生图：48 网格手工排布 + 蓝紫三停渐变背景（4×4 Bayer 抖动）。
用法：python3 selfie7.py <输出png> [scale]   DRAW=1 打印网格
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


# ================= 1. 头发 =================
HAIR = {
 6: (17, 30), 7: (15, 32), 8: (14, 33), 9: (13, 34), 10: (13, 34),
 11: (12, 35), 12: (12, 35), 13: (11, 36), 14: (11, 36), 15: (11, 36),
 16: (11, 36), 17: (11, 36), 18: (11, 36), 19: (10, 37), 20: (10, 37),
 21: (10, 37), 22: (10, 37), 23: (10, 37), 24: (10, 37), 25: (9, 38),
 26: (9, 38), 27: (9, 38), 28: (9, 38), 29: (8, 39), 30: (8, 39),
 31: (6, 41), 32: (5, 42), 33: (5, 42), 34: (7, 40), 35: (10, 37),
}
FLIP = {}
spans(HAIR, 'h', mirror=True)
spans(FLIP, 'h', mirror=True)
for y, (a, b) in list(HAIR.items()) + list(FLIP.items()):
    if y <= 14:
        G[y][a] = 'H'
        if a + 1 <= b:
            G[y][a + 1] = 'H'
    G[y][b] = 'q'
# 发尾浅灰挑染：贴着发梢的细丝
spans({31: [(6, 7), (40, 41)], 32: [(5, 6), (41, 42)],
       33: [(5, 6), (41, 42)], 34: [(7, 8), (39, 40)],
       }, 'l')

# ================= 2. 脸（收窄，露出更少的裸脸） =================
FACE = {
 13: (18, 29), 14: (17, 30), 15: (16, 31), 16: (16, 31), 17: (16, 31),
 18: (15, 32), 19: (15, 32), 20: (15, 32), 21: (15, 32), 22: (15, 32),
 23: (15, 32), 24: (15, 32), 25: (15, 32), 26: (15, 32), 27: (15, 32),
 28: (16, 31), 29: (17, 30), 30: (19, 28), 31: (21, 26),
}
spans(FACE, 's')
for y, (a, b) in FACE.items():
    if y >= 20:
        G[y][b] = 'd'


# ================= 3. 刘海（偏分两片 + 发丝缺口） =================
spans({12: [(12, 35)],
       13: [(12, 20), (26, 35)],
       14: [(11, 18), (28, 35)],
       15: [(11, 16), (30, 35)],
       16: [(11, 14), (32, 35)]}, 'h')
spans({12: [(12, 14)], 13: [(12, 14)], 14: [(11, 13)],
       15: [(11, 12)], 16: [(11, 11)]}, 'H')
spans({13: [(18, 20), (26, 27)], 14: [(16, 18), (32, 35)],
       15: [(14, 16), (30, 35)]}, 'q')

# ================= 4. 黑圆框大眼镜 =================
LENS = {17: (17, 20), 18: (16, 21), 19: (15, 22), 20: (15, 22),
        21: (15, 22), 22: (16, 21), 23: (17, 20)}
ring(LENS, 's', 'K', mirror=True)
spans({18: [(18, 18), (29, 29)]}, 'W')            # 镜片一点反光
spans({19: [(23, 25)], 20: [(23, 25)]}, 'K')       # 鼻梁架

# ================= 5. 五官 =================
spans({16: [(16, 21), (26, 31)]}, 'b')             # 眉
spans({19: [(17, 20), (27, 30)], 20: [(17, 20), (27, 30)]}, 'e')   # 眼
spans({19: [(18, 18), (28, 28)]}, 'w')             # 眼里高光
spans({24: [(24, 25)], 25: [(23, 25)]}, 'd')       # 鼻
spans({27: [(22, 26)], 28: [(23, 25)]}, 'p')       # 嘴

# ================= 6. 颈 / 黑高领 / 针织开衫 =================
spans({31: [(21, 26)], 32: [(20, 27)], 33: [(19, 28)], 34: [(19, 28)]}, 'T')

KNIT = {34: [(12, 18), (29, 35)], 35: [(9, 18), (29, 38)],
        36: [(5, 18), (29, 42)], 37: [(2, 18), (29, 45)]}
spans(KNIT, 'K')
for y in range(35, 39):            # 领口以下的中路（开衫内里=黑）
    band(y, 19, 28, 'K')
for y in range(38, 48):                     # 肩膀到底：满幅
    band(y, 0, 47, 'K')
CREAM = {34: [(14, 17)], 35: [(12, 17)], 36: [(9, 16)], 37: [(6, 15)],
         38: [(4, 13)]}
for y, seg in CREAM.items():
    for a, b in seg:
        band(y, a, b, 'c', mirror=True)
for y in range(39, 48):
    band(y, 4, 12, 'c', mirror=True)
for y in range(40, 48):                     # 门襟中线
    band(y, 24, 24, 't')

# ================= 7. 银项链（细 V + 小吊坠） =================
spans({32: [(21, 21), (26, 26)],
       33: [(22, 22), (25, 25)],
       34: [(23, 24)]}, 'v')

# ================= 8. 出图 =================
COL = {
 'h': (0x3C, 0x2E, 0x26),
 'H': (0x4C, 0x3A, 0x30),
 'q': (0x24, 0x1B, 0x16),
 'l': (0x8C, 0x78, 0x68),
 's': (0xC9, 0x9B, 0x78),
 'd': (0xA9, 0x76, 0x4F),
 'K': (0x14, 0x11, 0x0F),
 'T': (0x1E, 0x1A, 0x16),
 't': (0x2E, 0x28, 0x23),
 'c': (0xE9, 0xE2, 0xD4),
 'v': (0x9A, 0x9A, 0xA8),
 'b': (0x3C, 0x2B, 0x22),
 'e': (0x24, 0x1A, 0x15),
 'w': (0xF7, 0xF4, 0xEE),
 'W': (0xE8, 0xE2, 0xD8),
 'p': (0xB5, 0x7A, 0x6E),
}

S = int(sys.argv[2]) if len(sys.argv) > 2 else 32
W = H = N * S
img = bytearray(W * H * 3)
TOP, MID, BOT = (0x17, 0x22, 0x5E), (0x33, 0x28, 0x78), (0x6A, 0x2C, 0x92)
BAYER = ((0, 8, 2, 10), (12, 4, 14, 6), (3, 11, 1, 9), (15, 7, 13, 5))


def lerp(a, b, t):
    return tuple(x + (y - x) * t for x, y in zip(a, b))


for y in range(H):
    t = y / (H - 1)
    base = lerp(TOP, MID, t / 0.5) if t < 0.5 else lerp(MID, BOT, (t - 0.5) / 0.5)
    row = BAYER[y & 3]
    o = y * W * 3
    for x in range(W):
        c = lerp(base, (base[0] + 5, base[1] + 4, base[2] + 7), x / (W - 1) * 0.5)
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

out = sys.argv[1] if len(sys.argv) > 1 else '/tmp/mk3/me.png'
write_png(out, W, H, img)
print('wrote', out, W, H)
if os.environ.get('DRAW'):
    print('    ' + ''.join(str(i % 10) for i in range(N)))
    for j, row in enumerate(G):
        print('%2d  ' % j + ''.join(row))
