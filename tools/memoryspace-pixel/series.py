# -*- coding: utf-8 -*-
"""MemorySpace 像素物件 · 三连系列 · 48×48

同一副骨（圆脸 / 大白眼黑瞳 / 黑色长发 / 白色抽绳 / U 形口袋 / 粉爪 / 藏蓝下摆 /
三停渐变背景），只换「头套物种 + 卫衣配色 + 背景色系」。
1) 圆耳熊卫衣 · 黄 + 金 → 蓝紫渐变
2) 史迪仔头套 · 蓝 + 薰衣草 → 蓝绿渐变
3) 蜥蜴卫衣 · 绿 + 黄绿 → 黄紫渐变

不生图，纯代码逐格绘制。
用法：python3 series.py <输出目录> [scale]
"""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from png import write_png

N = 48

# ---------------- 共用骨：脸 + 身体 ----------------
# 兜帽侧壁（行16..31），左右镜像另画
FACE = {
 16: [('K', 19, 28)],
 17: [('K', 18, 29)],
 18: [('K', 18, 21), ('P', 22, 25), ('K', 26, 29)],
 19: [('K', 17, 20), ('P', 21, 26), ('K', 27, 30)],
 20: [('K', 17, 18), ('P', 19, 28), ('K', 29, 30)],
 21: [('P', 15, 32)],
 22: [('P', 15, 19), ('W', 20, 22), ('P', 23, 28), ('W', 29, 31), ('P', 32, 32)],
 23: [('P', 15, 19), ('W', 20, 22), ('P', 23, 28), ('W', 29, 31), ('P', 32, 32)],
 24: [('P', 15, 19), ('W', 20, 20), ('K', 21, 22), ('W', 23, 23), ('P', 24, 27),
      ('W', 28, 28), ('K', 29, 30), ('W', 31, 31), ('P', 32, 32)],
 25: [('P', 15, 19), ('W', 20, 20), ('K', 21, 22), ('W', 23, 23), ('P', 24, 27),
      ('W', 28, 28), ('K', 29, 30), ('W', 31, 31), ('P', 32, 32)],
 26: [('P', 15, 19), ('W', 20, 20), ('K', 21, 22), ('W', 23, 23), ('P', 24, 27),
      ('W', 28, 28), ('K', 29, 30), ('W', 31, 31), ('P', 32, 32)],
 27: [('p', 15, 16), ('P', 17, 30), ('p', 31, 32)],
 28: [('p', 15, 16), ('P', 17, 23), ('M', 24, 26), ('P', 27, 30),
      ('p', 31, 32)],
 29: [('P', 14, 33)],
 30: [('P', 17, 30)],
 31: [('P', 17, 30)],
}
# 兜帽侧壁：行16..31 两侧各 2 格
WALL = {16: (13, 15), 17: (13, 15), 18: (12, 14), 19: (12, 14), 20: (12, 14),
        21: (12, 14), 22: (12, 14), 23: (12, 14), 24: (12, 14), 25: (12, 14),
        26: (12, 14), 27: (12, 14), 28: (12, 14), 29: (12, 14), 30: (13, 16),
        31: (14, 16)}

BODY = {
 32: [('B', 14, 20), ('W', 21, 22), ('B', 23, 24), ('W', 25, 26), ('B', 27, 31)],
 33: [('B', 14, 20), ('W', 21, 22), ('B', 23, 24), ('W', 25, 26), ('B', 27, 32)],
 34: [('B', 13, 20), ('W', 21, 22), ('B', 23, 24), ('W', 25, 26), ('B', 27, 33)],
 35: [('B', 13, 20), ('W', 21, 22), ('B', 23, 24), ('W', 25, 26), ('B', 27, 33)],
 36: [('B', 12, 35)],
 37: [('B', 12, 15), ('d', 16, 16), ('B', 17, 28), ('d', 29, 29), ('B', 30, 35)],
 38: [('B', 12, 15), ('d', 16, 16), ('B', 17, 28), ('d', 29, 29), ('B', 30, 35)],
 39: [('B', 12, 15), ('d', 16, 29), ('B', 30, 35)],
 40: [('B', 13, 34)],
 41: [('B', 13, 18), ('P', 19, 22), ('B', 23, 24), ('P', 25, 28), ('B', 29, 34)],
 42: [('B', 13, 18), ('P', 19, 23), ('B', 24, 24), ('P', 25, 29), ('B', 30, 34)],
 43: [('B', 14, 18), ('P', 19, 23), ('B', 24, 24), ('P', 25, 29), ('B', 30, 33)],
 44: [('N', 14, 19), ('P', 20, 23), ('N', 24, 25), ('P', 26, 29), ('N', 30, 33)],
 45: [('P', 10, 13), ('N', 14, 19), ('P', 20, 22), ('N', 23, 26), ('P', 27, 29),
      ('N', 30, 34), ('P', 35, 37)],
 46: [('P', 10, 12), ('N', 13, 35), ('P', 36, 37)],
 47: [('P', 10, 12), ('N', 13, 35), ('P', 36, 37)],
}

SKIN = (0xF4, 0x8F, 0xB1)
BLUSH = (0xE0, 0x6E, 0x96)
WHITE = (0xFD, 0xFD, 0xFD)
INK = (0x1A, 0x1A, 0x1A)
MOUTH = (0xB4, 0x1E, 0x46)
NAVY = (0x1A, 0x2A, 0x4A)


def blank():
    return [['A'] * N for _ in range(N)]


def band(G, y, x0, x1, k, mirror=False):
    for x in range(x0, x1 + 1):
        if 0 <= x < N:
            G[y][x] = k
    if mirror:
        for x in range(N - 1 - x1, N - x0):
            if 0 <= x < N:
                G[y][x] = k


def seg(G, rows):
    for y, ss in rows.items():
        for k, a, b in ss:
            band(G, y, a, b, k)


# ---------------- 头套：三种物种，同一副骨架 ----------------
CROWN = {8: (20, 27), 9: (19, 28), 10: (18, 29), 11: (17, 30), 12: (16, 31),
         13: (16, 31), 14: (16, 31), 15: (15, 32)}

# 圆耳（熊）：两侧独立圆耳，与冠之间留谷
BEAR_EAR = {6: (12, 15), 7: (11, 16), 8: (10, 16), 9: (10, 16), 10: (10, 16),
            11: (11, 16), 12: (11, 16), 13: (12, 17), 14: (13, 18)}
BEAR_IN = {9: (12, 14), 10: (12, 14), 11: (12, 14)}

# 长耳（史迪仔）：外倾长耳，比熊耳高 4 行
STITCH_EAR = {4: (10, 12), 5: (9, 13), 6: (9, 14), 7: (10, 15), 8: (10, 16),
              9: (10, 16), 10: (11, 16), 11: (11, 16), 12: (11, 16),
              13: (12, 17), 14: (13, 18)}
STITCH_IN = {6: (10, 12), 7: (11, 13), 8: (11, 14), 9: (11, 14), 10: (11, 14),
             11: (12, 14)}

# 眼包（蜥蜴）：同位置的圆包 → 虹膜 + 竖裂瞳
LIZ_EAR = {6: (12, 15), 7: (11, 16), 8: (10, 16), 9: (10, 16), 10: (10, 16),
           11: (11, 16), 12: (11, 16), 13: (12, 17), 14: (13, 18)}
LIZ_IRIS = {9: (11, 15), 10: (11, 15), 11: (11, 15), 12: (12, 15)}

CHARS = [
    dict(key='bear', ear=BEAR_EAR, inner=BEAR_IN, inner_key='i',
         crest=None, extra='pleat',
         col={'B': (0xF5, 0xC5, 0x31), 'd': (0xC9, 0x97, 0x1A),
              'i': (0xFD, 0xEE, 0xC6)},
         bg=((0x17, 0x22, 0x5E), (0x33, 0x28, 0x78), (0x6A, 0x2C, 0x92))),
    dict(key='stitch', ear=STITCH_EAR, inner=STITCH_IN, inner_key='i',
         crest=None, extra='face',
         col={'B': (0x4C, 0x86, 0xC6), 'd': (0x2E, 0x5C, 0x8F),
              'i': (0xC7, 0xB3, 0xE6)},
         bg=((0x0F, 0x3A, 0x63), (0x10, 0x70, 0x7C), (0x3A, 0xA3, 0x7B))),
    dict(key='lizard', ear=LIZ_EAR, inner=LIZ_IRIS, inner_key='i',
         crest='spikes', extra=None,
         col={'B': (0x5E, 0x9E, 0x3C), 'd': (0x35, 0x62, 0x1F),
              'i': (0xC8, 0xDC, 0x7A)},
         bg=((0xF5, 0xBF, 0x3B), (0xC4, 0x86, 0x9E), (0x58, 0x3B, 0x9C))),
]


def build(ch):
    G = blank()
    # 冠
    for y, (a, b) in CROWN.items():
        band(G, y, a, b, 'B')
    # 耳 / 眼包（先铺实心剪影，再压内圈）
    for y, (a, b) in ch['ear'].items():
        band(G, y, a, b, 'B', mirror=True)
    if ch['key'] == 'lizard':
        for y, (a, b) in ch['inner'].items():
            band(G, y, a, b, 'i', mirror=True)
        for y in (9, 10, 11, 12):
            band(G, y, 13, 13, 'D', mirror=True)
    else:
        for y, (a, b) in ch['inner'].items():
            band(G, y, a, b, ch['inner_key'], mirror=True)

    # 头套装饰
    if ch['crest'] == 'spikes':
        band(G, 5, 22, 22, 'B'); band(G, 5, 25, 25, 'B')
        band(G, 6, 21, 23, 'B'); band(G, 6, 24, 26, 'B')
        band(G, 7, 20, 27, 'B')
    if ch['extra'] == 'pleat':
        band(G, 9, 23, 24, 'i')
    if ch['extra'] == 'face':
        # 史迪仔：冠上两只大黑眼 + 藏蓝尖鼻
        band(G, 10, 19, 22, 'K'); band(G, 10, 25, 28, 'K')
        band(G, 11, 19, 22, 'K'); band(G, 11, 25, 28, 'K')
        band(G, 10, 19, 19, 'i'); band(G, 10, 28, 28, 'i')
        band(G, 12, 21, 26, 'N'); band(G, 13, 22, 25, 'N')

    # 兜帽侧壁
    for y, (a, b) in WALL.items():
        band(G, y, a, b, 'B', mirror=True)
    # 脸
    seg(G, FACE)
    # 身体
    seg(G, BODY)
    return G


def render(G, ch, S):
    W = H = N * S
    img = bytearray(W * H * 3)
    TOP, MID, BOT = ch['bg']
    BAYER = ((0, 8, 2, 10), (12, 4, 14, 6), (3, 11, 1, 9), (15, 7, 13, 5))

    def lerp(a, b, t):
        return tuple(x + (y - x) * t for x, y in zip(a, b))

    for y in range(H):
        t = y / (H - 1)
        base = lerp(TOP, MID, t / 0.46) if t < 0.46 else lerp(MID, BOT, (t - 0.46) / 0.54)
        row = BAYER[y & 3]
        o = y * W * 3
        for x in range(W):
            c = lerp(base, (base[0] + 5, base[1] + 4, base[2] + 7), x / (W - 1) * 0.5)
            d = (row[x & 3] - 7.5) / 7.5 * 0.9
            img[o] = max(0, min(255, round(c[0] + d)))
            img[o + 1] = max(0, min(255, round(c[1] + d)))
            img[o + 2] = max(0, min(255, round(c[2] + d)))
            o += 3

    COL = {'P': SKIN, 'p': BLUSH, 'W': WHITE, 'K': INK, 'M': MOUTH, 'N': NAVY,
           'D': (0x1F, 0x2E, 0x14)}
    COL.update(ch['col'])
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
    return W, H, img


outdir = sys.argv[1] if len(sys.argv) > 1 else '.'
S = int(sys.argv[2]) if len(sys.argv) > 2 else 32
names = {'bear': '01-hooded-bear', 'stitch': '02-hooded-stitch', 'lizard': '03-hooded-lizard'}
for ch in CHARS:
    G = build(ch)
    w, h, img = render(G, ch, S)
    p = os.path.join(outdir, '%s-%d.png' % (names[ch['key']], 48 * S))
    write_png(p, w, h, img)
    print('wrote', p, w, h)
