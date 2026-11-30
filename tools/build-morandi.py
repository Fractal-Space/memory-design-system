#!/usr/bin/env python3
"""把 illustration_definition.png 的 20 件重绘成莫兰迪 14 色矢量件。

做法：源图 2× 裁出 → 逐像素映射到最近 token → 按 2×2 块取众数压到逻辑网格
（顺手把原图抖动压成平色分阶）→ 环境色置 alpha 0 → 同行合并成 rect 输出 SVG/PNG。
sofa 在原图里被人整个挡住（裁出来就是人头），按结构手写。
"""
import json, os, colorsys
from collections import Counter
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, 'assets/illustration/illustration_definition.png')
OUT = os.path.join(ROOT, 'assets/scene-morandi')

TOKENS = [
    ('m-wall', '#BCBED4'), ('m-wall-shade', '#A7A9C2'),
    ('m-floor', '#8B90B5'), ('m-floor-dark', '#707AA4'),
    ('m-rug', '#C19EB0'), ('m-rug-dark', '#A8869A'),
    ('m-wood', '#B79A8E'), ('m-wood-dark', '#96796F'),
    ('m-leaf', '#9DB3A1'), ('m-leaf-light', '#B9C6B2'),
    ('m-light', '#E8D3A8'), ('m-ink', '#4A4854'),
    ('m-paper', '#F2EEE6'), ('m-glass', '#5E6A86'),
]
NAME = [t[0] for t in TOKENS]
HEX = dict(TOKENS)
RGB = {t[0]: tuple(int(t[1][i:i+2], 16) for i in (1, 3, 5)) for t in TOKENS}

# 每件里算“环境”（要变透明）的 token
BG = {
    'window': ['m-wall', 'm-wall-shade'],
    'window-glass': [],
    'moon': ['m-glass', 'm-wall', 'm-wall-shade'],
    'frame': ['m-wall', 'm-wall-shade'],
    'photos': ['m-wall', 'm-wall-shade'],
    'shelf': ['m-wall', 'm-wall-shade'],
    'sconce': ['m-wall', 'm-wall-shade'],
    'desk': ['m-wall', 'm-wall-shade', 'm-floor', 'm-floor-dark'],
    'box': ['m-wood', 'm-wood-dark'],
    'books-desk': ['m-wood', 'm-wood-dark'],
    'mug': ['m-wood', 'm-wood-dark'],
    'lamp': ['m-wall', 'm-wall-shade', 'm-wood', 'm-wood-dark'],
    'rug': ['m-floor', 'm-floor-dark'],
    'sofa': [],
    'character': ['m-rug', 'm-rug-dark', 'm-wall', 'm-wall-shade'],
    'cat': ['m-rug', 'm-rug-dark'],
    'plant-left': ['m-floor', 'm-floor-dark', 'm-wall', 'm-wall-shade'],
    'plant-right': ['m-floor', 'm-floor-dark', 'm-wall', 'm-wall-shade'],
    'plant-sill': ['m-glass', 'm-wood', 'm-wood-dark'],
}


def _lab(rgb):
    def f(u):
        u = u / 255.0
        return ((u + 0.055) / 1.055) ** 2.4 if u > 0.04045 else u / 12.92
    r, g, b = f(rgb[0]), f(rgb[1]), f(rgb[2])
    X = (0.4124 * r + 0.3576 * g + 0.1805 * b) / 0.95047
    Y = 0.2126 * r + 0.7152 * g + 0.0722 * b
    Z = (0.0193 * r + 0.1192 * g + 0.9505 * b) / 1.08883

    def g_(t):
        return t ** (1 / 3) if t > 0.008856 else 7.787 * t + 16 / 116
    fx, fy, fz = g_(X), g_(Y), g_(Z)
    return (116 * fy - 16, 500 * (fx - fy), 200 * (fy - fz))


LAB = {n: _lab(c) for n, c in RGB.items()}


_CACHE = {}


def fam(rgb):
    """按色相/明度把源色归到莫兰迪的语义族，再按明度选亮/暗档。"""
    if rgb in _CACHE:
        return _CACHE[rgb]
    r, g, b = [c / 255.0 for c in rgb]
    h, sat, v = colorsys.rgb_to_hsv(r, g, b)
    deg = h * 360
    if v < 0.22 or (sat < 0.10 and v < 0.72) or (230 <= deg < 300 and v < 0.32):
        t = 'm-ink'
    elif sat < 0.10:
        t = 'm-paper'
    elif deg >= 300 or deg < 15:
        t = 'm-rug' if v >= 0.55 else 'm-rug-dark'
    elif deg < 22:
        t = 'm-rug' if v >= 0.55 else 'm-rug-dark'
    elif deg < 47:
        t = 'm-wood' if v >= 0.52 else 'm-wood-dark'
    elif deg < 62:
        t = 'm-light'
    elif deg < 175:
        t = 'm-leaf-light' if v >= 0.55 else 'm-leaf'
    elif deg < 200:
        t = 'm-wall-shade'
    elif deg < 270:
        t = 'm-wall' if v >= 0.70 else ('m-floor' if v >= 0.52 else ('m-floor-dark' if v >= 0.32 else 'm-glass'))
    else:
        t = 'm-wall-shade' if v >= 0.55 else 'm-floor-dark'
    _CACHE[rgb] = t
    return t


def nearest(rgb):
    lab = _lab(rgb)
    best, bd = None, 1e9
    for n, c in LAB.items():
        d = sum((lab[i] - c[i]) ** 2 for i in range(3))
        if d < bd:
            best, bd = n, d
    return best


def build_grid(item, src):
    p = item['px']
    w, h = item['logical']['w'], item['logical']['h']
    crop = src.crop((p['x'], p['y'], p['x'] + p['w'], p['y'] + p['h']))
    px = [[crop.getpixel((x, y)) for x in range(p['w'])] for y in range(p['h'])]
    # 背景：从四条边取种子色，按 Lab 距离做区域生长
    border = [px[0][x] for x in range(p['w'])] + [px[p['h'] - 1][x] for x in range(p['w'])] + \
             [px[y][0] for y in range(p['h'])] + [px[y][p['w'] - 1] for y in range(p['h'])]
    # 背景只看边上的大簇：占比 ≥12% 的那几族，避免把细件当背景吃掉
    cl = Counter(tuple(v // 24 * 24 for v in c) for c in border)
    seed_lab = []
    for key, n in cl.most_common(3):
        if n < len(border) * 0.12:
            continue
        acc = [c for c in border if tuple(v // 24 * 24 for v in c) == key]
        mean = tuple(sum(c[i] for c in acc) // len(acc) for i in range(3))
        seed_lab.append(_lab(mean))
    bgmask = [[False] * p['w'] for _ in range(p['h'])]
    stack = []
    for x in range(p['w']):
        stack += [(x, 0), (x, p['h'] - 1)]
    for y in range(p['h']):
        stack += [(0, y), (p['w'] - 1, y)]
    while stack:
        x, y = stack.pop()
        if x < 0 or y < 0 or x >= p['w'] or y >= p['h'] or bgmask[y][x]:
            continue
        lab = _lab(px[y][x])
        d = min(sum((lab[i] - q[i]) ** 2 for i in range(3)) for q in seed_lab)
        if d > 10 ** 2:
            continue
        bgmask[y][x] = True
        stack += [(x + 1, y), (x - 1, y), (x, y + 1), (x, y - 1)]
    grid = [[None] * w for _ in range(h)]
    for y in range(h):
        for x in range(w):
            sx, sy = x * 2, y * 2
            blk, tok = [], []
            for dy in range(2):
                for dx in range(2):
                    if sy + dy < p['h'] and sx + dx < p['w']:
                        blk.append(bgmask[sy + dy][sx + dx])
                        tok.append(fam(px[sy + dy][sx + dx]))
            if sum(blk) * 2 > len(blk):
                continue
            nb = [tok[i] for i in range(len(blk)) if not blk[i]] or tok
            cnt = Counter(nb)
            top = max(cnt.values())
            grid[y][x] = next(t for t in nb if cnt[t] == top)
    # 去噪：邻域强势色压掉孤立点
    for _ in range(2):
        src_g = [r[:] for r in grid]
        for y in range(h):
            for x in range(w):
                if src_g[y][x] is None:
                    continue
                nb = []
                for dy in (-1, 0, 1):
                    for dx in (-1, 0, 1):
                        yy, xx = y + dy, x + dx
                        if 0 <= yy < h and 0 <= xx < w and src_g[yy][xx] is not None:
                            nb.append(src_g[yy][xx])
                c = Counter(nb)
                t, n = c.most_common(1)[0]
                if t != src_g[y][x] and n >= 7:
                    grid[y][x] = t
    return grid


def hole_fill(grid, src_boxes, origin, token):
    """地毯被人物/猫遮住的块按结构补成平色；src_boxes 用源图绝对 px"""
    ox, oy = origin
    for b in src_boxes:
        for y in range((b['y'] - oy) // 2, (b['y'] + b['h'] - oy) // 2):
            for x in range((b['x'] - ox) // 2, (b['x'] + b['w'] - ox) // 2):
                if 0 <= y < len(grid) and 0 <= x < len(grid[0]) and grid[y][x] is None:
                    grid[y][x] = token


def runs_of_row(row):
    out, i, w = [], 0, len(row)
    while i < w:
        t = row[i]
        j = i
        while j < w and row[j] == t:
            j += 1
        if t is not None:
            out.append((i, j - i, t))
        i = j
    return out


def rects(grid):
    """横向游程 + 纵向合并同段"""
    h, w = len(grid), len(grid[0])
    cur = {(x, wd): (c, 1) for (x, wd, c) in runs_of_row(grid[0])}
    done = []
    for y in range(1, h):
        row = {(x, wd): c for (x, wd, c) in runs_of_row(grid[y])}
        nxt = {}
        for k, c in row.items():
            if k in cur and cur[k][0] == c:
                nxt[k] = (c, cur[k][1] + 1)
            else:
                nxt[k] = (c, 1)
        for k, (c, n) in cur.items():
            if k not in nxt:
                done.append((k[0], y - n, k[1], n, c))
        cur = nxt
    for k, (c, n) in cur.items():
        done.append((k[0], h - n, k[1], n, c))
    return done


def write_svg(path, w, h, rs, extra=''):
    parts = ['<svg xmlns="http://www.w3.org/2000/svg" width="%d" height="%d" viewBox="0 0 %d %d" shape-rendering="crispEdges">' % (w, h, w, h), extra]
    by = {}
    for x, y, rw, rh, c in rs:
        by.setdefault(c, []).append((x, y, rw, rh))
    for t in NAME:
        if t not in by:
            continue
        parts.append('<g fill="var(--%s, %s)">' % (t, HEX[t]))
        parts.append(''.join('<rect x="%d" y="%d" width="%d" height="%d"/>' % r for r in sorted(by[t], key=lambda r: (r[1], r[0]))))
        parts.append('</g>')
    parts.append('</svg>')
    body = ''.join(parts)
    with open(path, 'w') as f:
        f.write(body)
    return len(body)


def write_png(path, grid):
    w, h = len(grid[0]), len(grid)
    im = Image.new('RGBA', (w * 2, h * 2), (0, 0, 0, 0))
    for y in range(h):
        for x in range(w):
            t = grid[y][x]
            if t is None:
                continue
            c = RGB[t] + (255,)
            im.putpixel((2 * x, 2 * y), c); im.putpixel((2 * x + 1, 2 * y), c)
            im.putpixel((2 * x, 2 * y + 1), c); im.putpixel((2 * x + 1, 2 * y + 1), c)
    im.save(path)


# sofa：原图里被人物整个挡住，按结构画（61×50 逻辑）
SOFA = [  # (x,y,w,h,token)
    (6, 0, 49, 3, 'm-rug-dark'),   # 靠背上沿
    (6, 3, 49, 25, 'm-rug'),       # 靠背
    (0, 16, 6, 26, 'm-rug'),       # 左扶手
    (55, 16, 6, 26, 'm-rug'),
    (0, 16, 6, 3, 'm-rug-dark'),   # 扶手上沿
    (55, 16, 6, 3, 'm-rug-dark'),
    (6, 28, 49, 12, 'm-rug'),      # 坐垫
    (6, 28, 49, 2, 'm-rug-dark'),  # 坐垫缝
    (0, 42, 61, 4, 'm-rug-dark'),  # 座沿
    (2, 46, 57, 4, 'm-rug-dark'),  # 落地影
]

# beam：光锥是加法层，平色 + fill-opacity，不参与网格
BEAM_SVG = '''<svg xmlns="http://www.w3.org/2000/svg" width="183" height="167" viewBox="0 0 183 167" shape-rendering="crispEdges"><g fill="var(--m-light, #E8D3A8)" fill-opacity="0.12"><polygon points="26,0 110,0 183,163 96,163"/></g><g fill="var(--m-light, #E8D3A8)" fill-opacity="0.06"><polygon points="110,0 126,0 183,120 183,163 170,163"/></g></svg>'''


def sofa_grid():
    g = [[None] * 61 for _ in range(50)]
    for (x, y, w, h, t) in SOFA:
        for yy in range(y, y + h):
            for xx in range(x, x + w):
                g[yy][xx] = t
    return g


def main():
    os.makedirs(OUT, exist_ok=True)
    item_d = json.load(open(os.path.join(ROOT, 'assets/illustration/manifest.json')))
    src = Image.open(SRC).convert('RGB')
    used = {}
    scene_parts = ['<svg xmlns="http://www.w3.org/2000/svg" width="375" height="600" viewBox="0 0 375 600" shape-rendering="crispEdges">']
    order = ['beam', 'window', 'window-glass', 'moon', 'frame', 'photos', 'sconce', 'shelf', 'lamp',
             'desk', 'box', 'books-desk', 'mug', 'rug', 'sofa', 'character', 'cat',
             'plant-left', 'plant-right', 'plant-sill']
    by_slug = {it['slug']: it for it in item_d['items']}
    grids = {}
    for slug, it in by_slug.items():
        if slug == 'beam':
            open(os.path.join(OUT, 'beam.svg'), 'w').write(BEAM_SVG)
            im2 = Image.open(os.path.join(OUT, 'beam.svg')) if False else None
            grids[slug] = None
            continue
        if slug == 'sofa':
            grids[slug] = sofa_grid(); continue
        g = build_grid(it, src)
        if slug == 'rug':
            ch = by_slug['character']['px']; ca = by_slug['cat']['px']
            hole_fill(g, [ch, ca], (by_slug['rug']['px']['x'], by_slug['rug']['px']['y']), 'm-rug')
        grids[slug] = g
    for slug, g in grids.items():
        if g is None:
            continue
        it = by_slug[slug]
        w, h = it['logical']['w'], it['logical']['h']
        rs = rects(g)
        write_svg(os.path.join(OUT, slug + '.svg'), w, h, rs)
        write_png(os.path.join(OUT, slug + '.png'), g)
        for x, y, rw, rh, c in rs:
            used.setdefault(c, set()).add(slug)
    # scene.svg：按 manifest logical 坐标拼
    for slug in order:
        it = by_slug[slug]
        w, h = it['logical']['w'], it['logical']['h']
        scene_parts.append('<g transform="translate(%d,%d)">' % (it['px']['x'] // 2, it['px']['y'] // 2))
        scene_parts.append('<svg width="%d" height="%d" viewBox="0 0 %d %d" shape-rendering="crispEdges">' % (w, h, w, h))
        body = open(os.path.join(OUT, slug + '.svg')).read()
        body = body[body.index('>') + 1:body.rindex('</svg>')]
        scene_parts.append(body)
        scene_parts.append('</svg></g>')
    scene_parts.append('</svg>')
    open(os.path.join(OUT, 'scene.svg'), 'w').write(''.join(scene_parts))
    pal = {'tokens': [{'name': n, 'value': v} for n, v in TOKENS],
           'pieces': {s: sorted(used_tokens) for s, used_tokens in sorted((k, sorted(v)) for k, v in used.items())}}
    json.dump(pal, open(os.path.join(OUT, 'palette.json'), 'w'), ensure_ascii=False, indent=2)
    print('pieces', len(grids))
    for s in sorted(used):
        print(s, len(used[s]))


if __name__ == '__main__':
    main()
