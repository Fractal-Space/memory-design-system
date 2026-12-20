# -*- coding: utf-8 -*-
"""MemorySpace 像素物件 · 48×48 · 黑长直发墨镜女孩 + 史迪仔灵感连帽

来源：用户附图 1080×1080（skill 示例角色：紫头套 / 黑长直 / 墨镜 / 白领 / 炭灰衣 / 上深紫下玫粉二分背景）
做法：不调用任何生图模型。先按 1080/48 网格众数采样还原结构，再手工重画头套（史迪仔）、
     修掉采样噪点、重排领口与身体，最后按 蓝→青→绿 三停渐变背景 + 4×4 Bayer 抖动导出。
用法：python3 stitch.py <输出png> [scale] [源图png]
"""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from png import read_png, write_png
from collections import Counter

N = 48
SRC = sys.argv[3] if len(sys.argv) > 3 else '/tmp/s2.png'

SPAL = {
 'A': (50, 35, 97), 'R': (212, 99, 150), 'K': (28, 28, 28), 'k': (66, 66, 66),
 'C': (65, 65, 65), 'V': (128, 98, 254), 'v': (96, 72, 200), 'P': (253, 193, 224),
 'I': (247, 237, 227), 'W': (253, 253, 253), 'M': (157, 213, 177),
 'B': (200, 45, 110), 'N': (45, 45, 85),
}

def snap(c):
    best, bd = 'K', 1e18
    for k, v in SPAL.items():
        d = sum((a - b) ** 2 for a, b in zip(c, v))
        if d < bd:
            bd, best = d, k
    return best

w, h, ch, px = read_png(SRC)
cell = w / N

def at(x, y):
    x = min(w - 1, max(0, int(x))); y = min(h - 1, max(0, int(y)))
    i = (y * w + x) * ch
    return (px[i], px[i + 1], px[i + 2])

G = []
for j in range(N):
    row = []
    for i in range(N):
        cnt = Counter()
        for yy in range(8, 19):
            for xx in range(8, 19):
                cnt[at(cell * i + cell * xx / 26.0, cell * j + cell * yy / 26.0)] += 1
        row.append(snap(cnt.most_common(1)[0][0]))
    G.append(row)

def band(y, x0, x1, k, mirror=False):
    for x in range(x0, x1 + 1):
        if 0 <= x < N:
            G[y][x] = k
    if mirror:
        for x in range(N - 1 - x1, N - x0):
            if 0 <= x < N:
                G[y][x] = k

# ---------- 1. 修采样噪点 ----------
FIX = [(18, 31, 'K'), (25, 24, 'P'), (28, 15, 'K'), (33, 21, 'P'), (33, 34, 'K'),
       (44, 35, 'K'), (26, 24, 'P'), (27, 24, 'P')]
for y, x, k in FIX:
    G[y][x] = k
for y in (46, 47):
    for x in range(N):
        if G[y][x] == 'A':
            G[y][x] = 'N'

# ---------- 2. 帽子：史迪仔灵感（实心蓝兜帽 + 长耳 + 大黑眼 + 深蓝鼻） ----------
for y in range(0, 17):
    for x in range(N):
        if G[y][x] in ('V', 'v', 'W', 'I', 'M'):
            G[y][x] = 'A'

HOOD = {9: (15, 32), 10: (13, 34), 11: (12, 35), 12: (12, 35), 13: (11, 36),
        14: (11, 36), 15: (11, 36), 16: (11, 36), 17: (10, 37), 18: (10, 37), 19: (10, 37), 20: (10, 37),
        21: (10, 37), 22: (10, 37), 23: (10, 37), 24: (10, 37), 25: (10, 37),
        26: (10, 37), 27: (11, 36), 28: (11, 36), 29: (12, 35), 30: (13, 35),
        31: (14, 34)}
for y, (a, b) in HOOD.items():
    band(y, a, b, 'V')

EAR = {4: (11, 13), 5: (10, 13), 6: (9, 14), 7: (8, 14),
       8: (8, 14), 9: (9, 15), 10: (10, 16), 11: (11, 17)}
INNER = {5: (11, 12), 6: (10, 13), 7: (9, 13), 8: (9, 13), 9: (10, 14), 10: (11, 14)}
for y, (a, b) in EAR.items():
    band(y, a, b, 'V', mirror=True)
for y, (a, b) in INNER.items():
    band(y, a, b, 'L', mirror=True)

# 史迪仔的脸：大黑眼（带奶白高光）+ 深藏蓝鼻
for y in (13, 14, 15):
    band(y, 16, 19, 'K')
    band(y, 28, 31, 'K')
band(13, 16, 17, 'W')
band(13, 30, 31, 'W')
band(15, 22, 25, 'D')
band(16, 21, 26, 'D')

# 暗面：兜帽右外缘 + 耳根内侧
for y in range(17, 27):
    band(y, 37, 37, 'v')
for y in range(27, 30):
    band(y, 36, 36, 'v')
band(9, 15, 15, 'v')
band(10, 16, 16, 'v')

# ---------- 3. 头（发型 / 刘海 / 墨镜 / 脸）与身体，手排 ----------
HEADROWS = {
 17: [('K', 18, 29)],
 18: [('K', 17, 30)],
 19: [('K', 16, 31)],
 20: [('K', 15, 32)],
 21: [('K', 14, 33)],
 22: [('K', 14, 16), ('P', 17, 18), ('K', 19, 20), ('P', 21, 22), ('K', 23, 25),
      ('P', 26, 27), ('K', 28, 31)],
 23: [('K', 14, 16), ('P', 17, 31), ('K', 32, 33)],
 24: [('K', 14, 16), ('P', 17, 17), ('K', 18, 22), ('M', 21, 22), ('P', 23, 25),
      ('K', 26, 30), ('M', 26, 27), ('P', 31, 31), ('K', 32, 33)],
 25: [('K', 14, 16), ('P', 17, 17), ('K', 18, 22), ('P', 23, 25), ('K', 26, 30),
      ('P', 31, 31), ('K', 32, 33)],
 26: [('K', 14, 16), ('P', 17, 17), ('K', 18, 30), ('P', 31, 31), ('K', 32, 33)],
 27: [('K', 14, 16), ('P', 17, 31), ('K', 32, 33)],
 28: [('K', 14, 16), ('P', 17, 31), ('K', 32, 33)],
 29: [('K', 14, 16), ('P', 17, 20), ('B', 21, 23), ('P', 24, 31), ('K', 32, 33)],
 30: [('K', 14, 17), ('P', 18, 30), ('K', 31, 34)],
 31: [('K', 15, 18), ('P', 19, 29), ('K', 30, 33)],
 32: [('K', 12, 19), ('P', 20, 28), ('K', 29, 35)],
 33: [('K', 13, 20), ('P', 21, 27), ('K', 28, 34)],
}
BODYROWS = {
 34: [('K', 13, 19), ('I', 20, 27), ('K', 28, 34)],
 35: [('K', 13, 18), ('I', 19, 20), ('C', 21, 26), ('I', 27, 28), ('K', 29, 34)],
 36: [('K', 13, 16), ('I', 17, 18), ('C', 19, 30), ('I', 31, 32), ('K', 33, 36)],
 37: [('K', 13, 16), ('I', 17, 18), ('C', 19, 30), ('I', 31, 32), ('K', 33, 36)],
 38: [('K', 13, 15), ('I', 16, 18), ('C', 19, 30), ('I', 31, 33), ('K', 34, 36)],
 39: [('K', 13, 15), ('I', 16, 18), ('C', 19, 30), ('I', 31, 33), ('K', 34, 36)],
 40: [('K', 12, 14), ('I', 15, 18), ('C', 19, 31), ('I', 32, 34), ('K', 35, 36)],
 41: [('K', 12, 14), ('I', 15, 18), ('C', 19, 31), ('I', 32, 34), ('K', 35, 37)],
 42: [('K', 12, 14), ('I', 15, 18), ('C', 19, 31), ('I', 32, 34), ('K', 35, 37)],
 43: [('K', 12, 14), ('I', 15, 18), ('C', 19, 31), ('I', 32, 34), ('K', 35, 37)],
 44: [('K', 13, 14), ('I', 15, 19), ('C', 20, 30), ('I', 31, 34), ('K', 35, 36)],
 45: [('K', 13, 15), ('I', 16, 19), ('C', 20, 30), ('I', 31, 33), ('K', 34, 36)],
 46: [('N', 14, 19), ('P', 20, 22), ('N', 23, 25), ('P', 26, 28), ('N', 29, 33)],
 47: [('N', 14, 19), ('P', 20, 22), ('N', 23, 25), ('P', 26, 28), ('N', 29, 33)],
}
for rows in (HEADROWS, BODYROWS):
    for y, segs in rows.items():
        for k, a, b in segs:
            band(y, a, b, k)
G[37][22] = 'k'
G[43][29] = 'k'

# ---------- 4. 配色 ----------
COL = {
 'K': (0x1C, 0x1C, 0x1C),   # 墨黑 头发 / 墨镜
 'k': (0x3A, 0x3A, 0x3A),   # 灰 发丝亮面
 'V': (0x4C, 0x86, 0xC6),   # 史迪仔蓝 帽子
 'v': (0x2E, 0x5C, 0x8F),   # 帽子暗面
 'D': (0x18, 0x2B, 0x4A),   # 深藏蓝 鼻/斑
 'L': (0xC7, 0xB3, 0xE6),   # 薰衣草 耳内
 'P': (0xFD, 0xC1, 0xE0),   # 粉 皮肤
 'B': (0xC4, 0x2A, 0x6B),   # 莓红 嘴
 'M': (0x9D, 0xD5, 0xB1),   # 薄荷 镜片高光
 'I': (0xF7, 0xED, 0xE3),   # 象牙白 衬衫
 'W': (0xFB, 0xFB, 0xFB),   # 白 眼白
 'C': (0x41, 0x41, 0x41),   # 炭灰 上衣
 'N': (0x2B, 0x2B, 0x55),   # 藏蓝 裙
}

S = int(sys.argv[2]) if len(sys.argv) > 2 else 32
W = H = N * S
img = bytearray(W * H * 3)

TOP = (0x0F, 0x3A, 0x63)   # 深蓝
MID = (0x10, 0x70, 0x7C)   # 青
BOT = (0x3A, 0xA3, 0x7B)   # 绿

def lerp(a, b, t):
    return tuple(x + (y - x) * t for x, y in zip(a, b))

BAYER = ((0, 8, 2, 10), (12, 4, 14, 6), (3, 11, 1, 9), (15, 7, 13, 5))

for y in range(H):
    t = y / (H - 1)
    base = lerp(TOP, MID, t / 0.55) if t < 0.55 else lerp(MID, BOT, (t - 0.55) / 0.45)
    row = BAYER[y & 3]
    o = y * W * 3
    for x in range(W):
        c = lerp(base, (base[0] + 5, base[1] + 6, base[2] + 4), x / (W - 1) * 0.55)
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

out = sys.argv[1] if len(sys.argv) > 1 else '/tmp/mk2/out.png'
write_png(out, W, H, img)
print('wrote', out, W, H, 'grid=48 scale=%d' % S)
if os.environ.get('DUMP'):
    print('    ' + ''.join(str(i % 10) for i in range(N)))
    for j, row in enumerate(G):
        print('%2d  ' % j + ''.join(row))
