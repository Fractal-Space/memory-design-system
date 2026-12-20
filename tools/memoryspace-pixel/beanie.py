# -*- coding: utf-8 -*-
"""MemorySpace 像素物件 · 48×48 · 玫红毛线帽自拍

参考附图：亮玫粉针织毛线帽（罗纹帽口、帽檐左低右高）/ 黑猫眼眼镜 /
长直黑发过肩 / 黑上衣 + 米白肩带 / 暖光浅肤色。
不生图：48 网格手工排布 + 青蓝→靛紫三停渐变背景（4×4 Bayer 抖动）。
用法：python3 selfie9.py <输出png> [scale]   DRAW=1 打印网格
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


# ================= 1. 黑上衣（最底层，肩线） =================
TOP = {32: (13, 34), 33: (11, 36), 34: (9, 38), 35: (7, 40),
       36: (5, 42), 37: (3, 44)}
spans(TOP, 'K')
for y in range(38, 48):
    band(y, 0, 47, 'K')

# ================= 2. 米白肩带（斜向，左肩） =================
spans({34: [(14, 16)], 35: [(13, 15)], 36: [(13, 15)]}, 'i')
for y in range(34, 48):
    band(y, 13, 14, 'i')

# ================= 3. 长直黑发（两片，过肩垂到底） =================
HAIR_L = {
 13: (10, 14), 14: (9, 14), 15: (9, 14), 16: (8, 14), 17: (8, 14),
 18: (8, 14), 19: (7, 14), 20: (7, 14), 21: (7, 14), 22: (6, 14),
 23: (6, 14), 24: (6, 14), 25: (6, 14), 26: (5, 14), 27: (5, 14),
 28: (5, 13), 29: (5, 13), 30: (4, 13), 31: (4, 13), 32: (4, 13),
 33: (4, 13), 34: (3, 13), 35: (3, 13), 36: (3, 13), 37: (2, 13),
 38: (2, 13), 39: (2, 13), 40: (2, 13), 41: (1, 12), 42: (1, 12),
 43: (1, 12), 44: (1, 12), 45: (1, 12), 46: (1, 12), 47: (1, 12),
}
for y, (a, b) in HAIR_L.items():
    band(y, a, b, 'h')
    band(y, N - 1 - b, N - 1 - a, 'h')

for y, (a, b) in HAIR_L.items():
    G[y][N - 1 - a] = 'Q'

# ================= 4. 脸 / 脖子 =================
FACE = {
 14: (16, 31), 15: (15, 32), 16: (15, 32), 17: (15, 32), 18: (15, 32),
 19: (15, 32), 20: (15, 32), 21: (15, 32), 22: (15, 32), 23: (15, 32),
 24: (15, 32), 25: (15, 32), 26: (15, 32), 27: (16, 31), 28: (16, 31),
 29: (17, 30), 30: (18, 29), 31: (20, 27),
}
spans(FACE, 's')
for y, (a, b) in FACE.items():
    if y >= 22:
        G[y][b] = 'd'
spans({15: [(19, 25)]}, 'S')                                    # 额头受光
spans({33: [(16, 31)]}, 'n')                                     # 圆领口
spans({31: [(21, 26)]}, 'd')                      # 脖影
spans({32: [(21, 26)]}, 's')                      # 脖子

# ================= 5. 五官 =================
spans({16: [(15, 20), (28, 33)]}, 'b')            # 粗平眉
LENS = {19: (15, 20), 20: (14, 21), 21: (14, 21), 22: (15, 21),
        23: (15, 21), 24: (16, 20)}
ring(LENS, 's', 'K', mirror=True)
spans({19: [(13, 14), (34, 35)]}, 'K')            # 猫眼外角上挑
spans({20: [(23, 24)]}, 'K')                      # 鼻梁架
spans({21: [(17, 19), (29, 31)], 22: [(17, 19), (29, 31)]}, 'e')   # 眼
spans({21: [(19, 19), (29, 29)]}, 'w')            # 眼里高光（靠内侧）
spans({26: [(24, 24)]}, 'd')                      # 鼻侧一点阴影
spans({29: [(22, 24)]}, 'p')                      # 嘴

# ================= 6. 玫红毛线帽 =================
CROWN = {1: (21, 27), 2: (19, 29), 3: (17, 31), 4: (15, 33), 5: (14, 34),
         6: (13, 35), 7: (12, 36), 8: (12, 36)}
spans(CROWN, 'P')
spans({1: [(21, 23)], 2: [(20, 21)], 3: [(18, 20)], 4: [(16, 18)],
       5: [(14, 16)]}, 'L')                       # 左上受光
spans({2: [(27, 29)], 3: [(29, 31)], 4: [(31, 33)], 5: [(32, 34)],
       6: [(33, 35)], 7: [(34, 36)], 8: [(34, 36)]}, 'q')   # 右下压暗
# 罗纹帽口：右侧高、左侧低
CUFF = {9: (11, 37), 10: (10, 38), 11: (10, 38), 12: (10, 38),
        13: (10, 38), 14: (19, 38), 15: (27, 38)}
for y, (a, b) in CUFF.items():
    band(y, a, b, 'R')
    for x in range(a, b + 1):
        if (x - a) % 4 in (2, 3):
            G[y][x] = 'r'
spans({14: [(19, 38)], 15: [(27, 38)]}, 'r')      # 帽檐下沿压深

# 发际处补 1 格，别漏底色
spans({14: [(15, 15)]}, 'h')

# 前发压两颊
STRAND = {23: (15, 15), 24: (15, 16), 25: (15, 16), 26: (15, 16),
          27: (15, 16), 28: (15, 16), 29: (16, 16), 30: (16, 17),
          31: (16, 17)}
for y, (a, b) in STRAND.items():
    band(y, a, b, 'h')
    band(y, N - 1 - b, N - 1 - a, 'h')

# 轮廓内不留底色空洞（下颌/颈侧）
for y in (27,):
    G[y][15] = G[y][32] = 'h'
for y in range(28, 34):
    for x in range(14, 34):
        if G[y][x] == 'A':
            G[y][x] = 'h'

# ================= 7. 出图 =================
COL = {
 'P': (0xDE, 0x2F, 0x82),
 'L': (0xF0, 0x6A, 0xA8),
 'q': (0xA3, 0x1E, 0x5C),
 'R': (0xE0, 0x44, 0x8C),
 'r': (0xCB, 0x3A, 0x7E),
 'h': (0x17, 0x13, 0x14),
 'H': (0x2A, 0x24, 0x26),
 'Q': (0x0D, 0x0B, 0x0C),
 's': (0xDC, 0xA6, 0x83),
 'S': (0xEB, 0xBD, 0x99),
 'd': (0xB9, 0x81, 0x57),
 'K': (0x24, 0x21, 0x2A),
 'i': (0xE8, 0xDF, 0xCF),
 'n': (0x2E, 0x2A, 0x34),
 'b': (0x2A, 0x22, 0x24),
 'e': (0x24, 0x1C, 0x1C),
 'w': (0xF5, 0xF2, 0xEA),
 'p': (0xC8, 0x6F, 0x72),
}

S = int(sys.argv[2]) if len(sys.argv) > 2 else 32
W = H = N * S
img = bytearray(W * H * 3)
TOP_C, MID_C, BOT_C = (0x0D, 0x2E, 0x45), (0x1B, 0x5E, 0x78), (0x3B, 0x31, 0x79)
BAYER = ((0, 8, 2, 10), (12, 4, 14, 6), (3, 11, 1, 9), (15, 7, 13, 5))


def lerp(a, b, t):
    return tuple(x + (y - x) * t for x, y in zip(a, b))


for y in range(H):
    t = y / (H - 1)
    base = lerp(TOP_C, MID_C, t / 0.5) if t < 0.5 else lerp(MID_C, BOT_C, (t - 0.5) / 0.5)
    row = BAYER[y & 3]
    o = y * W * 3
    for x in range(W):
        c = lerp(base, (base[0] + 5, base[1] + 3, base[2] + 6), x / (W - 1) * 0.5)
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

out = sys.argv[1] if len(sys.argv) > 1 else '/tmp/mk3/hat.png'
write_png(out, W, H, img)
print('wrote', out, W, H)
if os.environ.get('DRAW'):
    print('    ' + ''.join(str(i % 10) for i in range(N)))
    for j, row in enumerate(G):
        print('%2d  ' % j + ''.join(row))
