# -*- coding: utf-8 -*-
"""MemorySpace 像素物件 · 48×48 视觉网格重绘

来源：用户附图（1504 版「黄外套连帽女孩」，2508×2508，上深靛紫/下玫粉水平二分背景）
做法：不调用任何生图模型。按 2508/48 = 52.25 px 的网格对源图取众数还原结构，
     再手工修整（对称化、眼神、嘴、肩线、兜帽椭圆），最后按 scale 放大导出。
改动：背景换成「蓝 → 蓝紫 → 紫」的竖向渐变（+ 4×4 有序抖动，避免 8bit 色阶断带）。
用法：python3 draw.py <输出png> [scale] [源图png]
"""
import sys
import os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from png import read_png, write_png
from pal import snap

N = 48
SRC = sys.argv[3] if len(sys.argv) > 3 else '/tmp/src.png'

# ---------- 1. 网格采样（结构底稿） ----------
w, h, ch, px = read_png(SRC)
cell = w / N

def at(x, y):
    x = min(w - 1, max(0, int(x)))
    y = min(h - 1, max(0, int(y)))
    i = (y * w + x) * ch
    return (px[i], px[i + 1], px[i + 2])

G = [['A'] * N for _ in range(N)]
for j in range(N):
    for i in range(N):
        cnt = {}
        for yy in range(6, 20):
            for xx in range(6, 20):
                c = at(cell * i + cell * xx / 26.0, cell * j + cell * yy / 26.0)
                cnt[c] = cnt.get(c, 0) + 1
        G[j][i] = snap(max(cnt.items(), key=lambda kv: kv[1])[0])

# 左右对称（角色正面，取左半镜像）
for j in range(N):
    for x in range(24):
        G[j][47 - x] = G[j][x]

def band(y, x0, x1, k):
    for x in range(x0, x1 + 1):
        if 0 <= x < N:
            G[y][x] = k

# ---------- 2. 头：兜帽椭圆 + 头发 + 脸 ----------
HOOD = {6: (21, 26), 7: (19, 28), 8: (18, 29), 9: (17, 30), 10: (16, 31),
        11: (15, 32), 12: (15, 32), 13: (14, 33), 14: (14, 33), 15: (13, 34),
        16: (13, 34), 17: (11, 36), 18: (11, 36), 19: (10, 37), 20: (10, 37),
        21: (10, 37), 22: (10, 37), 23: (10, 37), 24: (10, 37), 25: (10, 37),
        26: (11, 36), 27: (13, 34), 28: (14, 33)}
HAIR = {11: (21, 26), 12: (19, 28), 13: (18, 29), 14: (16, 31), 15: (15, 32),
        16: (14, 33), 17: (14, 33), 18: (14, 33), 19: (13, 34), 20: (13, 34),
        21: (13, 34), 22: (13, 34), 23: (13, 34), 24: (13, 34), 25: (13, 34),
        26: (14, 33), 27: (15, 32), 28: (17, 30)}
for y, (a, b) in HOOD.items():
    band(y, a, b, 'Y')
for y, (a, b) in HAIR.items():
    band(y, a, b, 'K')

# 兜帽顶的两点奶白星芒（原图记忆锚点）
band(8, 23, 23, 'w')
band(9, 22, 23, 'w')

HEAD = {
 19: [('K', 13, 18), ('P', 19, 28), ('K', 29, 34)],
 20: [('K', 13, 17), ('P', 18, 29), ('K', 30, 34)],
 21: [('K', 13, 17), ('P', 18, 18), ('E', 19, 19), ('e', 20, 20), ('E', 21, 21),
      ('W', 22, 22), ('P', 23, 24), ('W', 25, 25), ('E', 26, 26), ('e', 27, 27),
      ('E', 28, 28), ('P', 29, 29), ('K', 30, 34)],
 22: [('K', 13, 17), ('P', 18, 18), ('E', 19, 19), ('e', 20, 20), ('E', 21, 21),
      ('W', 22, 22), ('P', 23, 24), ('W', 25, 25), ('E', 26, 26), ('e', 27, 27),
      ('E', 28, 28), ('P', 29, 29), ('K', 30, 34)],
 23: [('K', 13, 17), ('P', 18, 18), ('E', 19, 19), ('e', 20, 20), ('E', 21, 21),
      ('W', 22, 22), ('P', 23, 24), ('W', 25, 25), ('E', 26, 26), ('e', 27, 27),
      ('E', 28, 28), ('P', 29, 29), ('K', 30, 34)],
 24: [('K', 13, 17), ('P', 18, 18), ('E', 19, 20), ('W', 21, 22), ('P', 23, 24),
      ('W', 25, 26), ('E', 27, 28), ('P', 29, 29), ('K', 30, 34)],
 25: [('K', 14, 17), ('P', 18, 29), ('K', 30, 33)],
 26: [('K', 16, 18), ('P', 19, 22), ('B', 23, 24), ('P', 25, 28), ('K', 29, 31)],
 27: [('K', 16, 20), ('P', 21, 26), ('K', 27, 31)],
 28: [('K', 17, 21), ('P', 22, 25), ('K', 26, 30)],
}

# 胸前：领口三角 + 拉链高光 + L 形口袋（按原图 src-chest 重排，替换采样的「八字」）
BODY = {
 29: [('G', 21, 26)],
 30: [('G', 22, 25)],
 31: [('G', 23, 24)],
 33: [('G', 17, 18), ('G', 29, 30)],
 34: [('G', 17, 18), ('G', 29, 30)],
 35: [('G', 17, 20), ('G', 27, 30)],
 37: [('G', 20, 22), ('G', 25, 27)],
 38: [('G', 21, 22), ('G', 25, 26)],
}
for y, segs in BODY.items():
    for k, a, b in segs:
        band(y, a, b, k)
        band(y, 47 - b, 47 - a, k)

for y, segs in HEAD.items():
    for k, a, b in segs:
        band(y, a, b, k)

# ---------- 3. 胸前奶白高光（原图那块竖条） ----------
for y in (32, 33, 34):
    band(y, 23, 24, 'w')

# ---------- 4. 出图 ----------
COL = {
 'K': (0x22, 0x1A, 0x1C),   # 墨黑 头发
 'Y': (0xFF, 0xD5, 0x34),   # 亮黄 外套
 'G': (0xC7, 0x97, 0x2D),   # 暗金 绗线/暗部
 'P': (0xFD, 0xC3, 0xD4),   # 粉 皮肤
 'S': (0xF4, 0x8D, 0xB5),   # 珊瑚粉 大腿
 'N': (0x19, 0x1B, 0x39),   # 深海蓝 裙
 'B': (0xDB, 0x2C, 0x7F),   # 莓红 嘴
 'E': (0x7A, 0xB8, 0x6D),   # 绿 瞳孔
 'e': (0x3F, 0x76, 0x3C),   # 深绿 瞳仁
 'W': (0xFB, 0xFB, 0xFB),   # 白 眼白
 'w': (0xF5, 0xEB, 0xDF),   # 象牙白 高光
}

S = int(sys.argv[2]) if len(sys.argv) > 2 else 32
W = H = N * S
img = bytearray(W * H * 3)

TOP = (0x17, 0x22, 0x5E)   # 蓝
MID = (0x33, 0x28, 0x78)   # 蓝紫
BOT = (0x6A, 0x2C, 0x92)   # 紫

def lerp(a, b, t):
    return tuple(x + (y - x) * t for x, y in zip(a, b))

BAYER = ((0, 8, 2, 10), (12, 4, 14, 6), (3, 11, 1, 9), (15, 7, 13, 5))

for y in range(H):
    t = y / (H - 1)
    base = lerp(TOP, MID, t / 0.58) if t < 0.58 else lerp(MID, BOT, (t - 0.58) / 0.42)
    row = BAYER[y & 3]
    o = y * W * 3
    for x in range(W):
        c = lerp(base, (base[0] + 6, base[1] + 4, base[2] + 10), x / (W - 1) * 0.55)
        d = (row[x & 3] - 7.5) / 7.5 * 0.9
        img[o] = max(0, min(255, round(c[0] + d)))
        img[o + 1] = max(0, min(255, round(c[1] + d)))
        img[o + 2] = max(0, min(255, round(c[2] + d)))
        o += 3

for j in range(N):
    for i in range(N):
        k = G[j][i]
        if k in ('A', 'R'):
            continue
        c = COL[k]
        for yy in range(j * S, (j + 1) * S):
            base = yy * W * 3
            for xx in range(i * S, (i + 1) * S):
                o = base + xx * 3
                img[o], img[o + 1], img[o + 2] = c

out = sys.argv[1] if len(sys.argv) > 1 else '/tmp/mk/out.png'
write_png(out, W, H, img)
print('wrote', out, W, H, 'grid=48 scale=%d' % S)
