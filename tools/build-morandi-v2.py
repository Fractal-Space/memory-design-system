#!/usr/bin/env python3
"""莫兰迪场景资产包 v2：看着参考图，用 14 色重画 20 件（path 轮廓，非描摹）。

每件在“旧裁切框”的逻辑坐标里画（方便对齐参考图），然后按内容 bbox 重新定框、
四周留白到前景占比 ≤0.73（checker 要求 ≤0.75），导出 SVG(path) 与 PNG(@2x)。
"""
import json, os
from PIL import Image, ImageDraw

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, 'assets/scene-morandi')
TOK = [('m-wall','#BCBED4'),('m-wall-shade','#A7A9C2'),('m-floor','#8B90B5'),('m-floor-dark','#707AA4'),
       ('m-rug','#C19EB0'),('m-rug-dark','#A8869A'),('m-wood','#B79A8E'),('m-wood-dark','#96796F'),
       ('m-leaf','#9DB3A1'),('m-leaf-light','#B9C6B2'),('m-light','#E8D3A8'),('m-ink','#4A4854'),
       ('m-paper','#F2EEE6'),('m-glass','#5E6A86')]
HEX = dict(TOK)
RGB = {n: tuple(int(v[i:i+2],16) for i in (1,3,5)) for n,v in TOK}


def R(x, y, w, h):
    return [(x,y),(x+w,y),(x+w,y+h),(x,y+h)]


def star(pts):
    return pts


# ---------- 20 件：shapes = [(token, opacity, polygon)]，坐标 = 旧裁切框逻辑坐标 ----------
P = {}

P['window'] = [
    ('m-wood',1,R(4,4,143,10)), ('m-wood',1,R(4,124,143,15)),
    ('m-wood',1,R(4,14,10,110)), ('m-wood',1,R(137,14,10,110)),
    ('m-wood',1,R(71,14,8,110)), ('m-wood',1,R(14,66,123,8)),
    ('m-glass',1,R(14,14,57,52)), ('m-glass',1,R(79,14,58,52)),
    ('m-glass',1,R(14,74,57,50)), ('m-glass',1,R(79,74,58,50)),
    ('m-ink',1,R(14,112,57,12)), ('m-ink',1,R(79,112,58,12)),
    ('m-light',1,[(104,22),(114,22),(117,28),(117,32),(113,36),(105,36),(101,32),(101,28)]),
    ('m-paper',1,R(108,26,4,4)),
    ('m-paper',1,R(24,30,2,2)), ('m-paper',1,R(48,44,2,2)), ('m-paper',1,R(92,50,2,2)),
    ('m-paper',1,R(36,88,2,2)), ('m-paper',1,R(120,92,2,2)),
    ('m-wood',1,R(0,139,151,8)), ('m-wood-dark',1,R(2,147,147,4)),
    ('m-wood-dark',1,R(18,127,14,11)),
    ('m-leaf',1,[(14,127),(22,127),(20,116),(16,118)]),
    ('m-leaf',1,[(22,127),(28,127),(29,114),(24,118)]),
    ('m-leaf-light',1,[(17,127),(22,127),(11,112),(8,118)]),
]

P['window-glass'] = [
    ('m-glass',1,R(2,2,124,126)),
    ('m-floor-dark',1,R(2,102,124,3)),
    ('m-ink',1,R(2,105,124,23)),
    ('m-ink',1,R(18,88,10,17)), ('m-ink',1,R(46,82,12,23)), ('m-ink',1,R(74,92,9,13)),
    ('m-light',1,[(90,16),(102,16),(106,24),(104,32),(96,34),(88,28),(86,22)]),
    ('m-paper',1,R(94,20,6,6)),
    ('m-paper',1,R(16,20,2,2)), ('m-paper',1,R(34,34,2,2)), ('m-paper',1,R(58,26,2,2)),
    ('m-paper',1,R(70,52,2,2)), ('m-paper',1,R(24,66,2,2)), ('m-paper',1,R(112,60,2,2)),
]

P['moon'] = [
    ('m-light',1,[(10,2),(15,4),(17,8),(19,11),(17,15),(14,17),(10,18),(6,17),(3,15),(2,11),(4,7),(6,4)]),
    ('m-paper',1,[(8,5),(12,5),(13,8),(12,11),(9,12),(7,10),(7,7)]),
]

P['frame'] = [
    ('m-wood',1,R(3,9,46,64)),
    ('m-wall-shade',1,R(8,14,36,54)),
    ('m-wood-dark',1,R(8,63,36,5)),
    ('m-ink',1,R(17,22,18,11)),
    ('m-ink',1,R(24,18,5,4)),
    ('m-light',1,R(19,33,14,13)),
    ('m-ink',1,R(19,36,14,3)),
    ('m-paper',1,R(21,37,5,2)), ('m-paper',1,R(27,37,5,2)),
    ('m-wall',1,R(16,46,20,16)),
    ('m-ink',1,R(23,49,6,10)),
]

P['photos'] = [
    ('m-wood-dark',1,[(2,2),(24,8),(24,10),(2,4)]),
    ('m-wood-dark',1,[(24,8),(44,4),(44,6),(24,10)]),
    ('m-wood-dark',1,[(44,4),(59,8),(59,10),(44,6)]),
    ('m-paper',1,R(6,11,20,27)), ('m-wall-shade',1,R(8,14,16,22)),
    ('m-ink',1,R(13,19,7,5)), ('m-wall',1,R(12,24,9,10)),
    ('m-paper',1,R(34,13,20,27)), ('m-wall-shade',1,R(36,16,16,22)),
    ('m-ink',1,R(41,21,7,5)), ('m-rug',1,R(40,26,9,10)),
]

P['shelf'] = [
    ('m-wood-dark',1,R(4,4,60,232)),
    ('m-wood',1,R(1,4,4,232)), ('m-wood',1,R(63,4,4,232)),
    ('m-wood',1,R(4,4,60,4)), ('m-wood',1,R(4,44,60,4)), ('m-wood',1,R(4,84,60,4)),
    ('m-wood',1,R(4,124,60,4)), ('m-wood',1,R(4,164,60,4)), ('m-wood',1,R(4,204,60,4)),
    ('m-wood',1,R(4,236,60,4)),
    ('m-rug',1,R(8,12,8,32)), ('m-leaf',1,R(18,14,7,30)), ('m-light',1,R(27,10,6,34)),
    ('m-wall',1,R(35,14,9,30)), ('m-paper',1,R(46,12,8,32)),
    ('m-leaf',1,R(8,52,9,32)), ('m-rug',1,R(19,56,8,28)), ('m-wall',1,R(29,50,7,34)),
    ('m-paper',1,R(38,54,8,30)), ('m-light',1,R(48,58,6,26)),
    ('m-rug',1,R(8,92,10,32)), ('m-paper',1,R(20,96,7,28)), ('m-leaf',1,R(29,90,9,34)),
    ('m-light',1,R(40,94,8,30)), ('m-wall',1,R(50,98,9,26)),
    ('m-wall',1,R(8,132,9,32)), ('m-light',1,R(19,136,8,28)), ('m-rug',1,R(29,130,10,34)),
    ('m-leaf',1,R(41,134,7,30)), ('m-paper',1,R(50,138,8,26)),
    ('m-paper',1,R(8,172,10,32)), ('m-rug',1,R(20,176,8,28)), ('m-leaf',1,R(30,170,9,34)),
    ('m-wall',1,R(41,174,9,30)), ('m-light',1,R(52,178,7,26)),
    ('m-rug',1,R(8,212,52,6)), ('m-paper',1,R(12,218,44,5)),
    ('m-wood-dark',1,R(8,223,52,4)),
    ('m-leaf',1,R(50,8,10,10)), ('m-wood-dark',1,R(51,18,8,6)),
]

P['sconce'] = [
    ('m-wood-dark',1,R(17,2,12,10)),
    ('m-wood-dark',1,R(22,12,4,9)),
    ('m-light',1,[(7,21),(38,21),(33,33),(12,33)]),
    ('m-wood-dark',1,R(11,33,23,3)),
]

P['desk'] = [
    ('m-wood',1,R(2,6,216,14)),
    ('m-wood-dark',1,R(2,20,216,5)),
    ('m-wood-dark',1,R(10,25,9,26)), ('m-wood-dark',1,R(64,25,9,26)),
    ('m-wood-dark',1,R(148,25,9,26)), ('m-wood-dark',1,R(203,25,9,26)),
    ('m-floor',1,R(6,50,210,4)),
    ('m-floor-dark',1,R(10,48,9,3)), ('m-floor-dark',1,R(203,48,9,3)),
]

P['box'] = [
    ('m-rug-dark',1,[(4,4),(54,4),(54,13),(4,17)]),
    ('m-rug-dark',1,[(8,6),(50,6),(50,11),(8,13)]),
    ('m-rug',1,R(4,17,50,20)),
    ('m-rug-dark',1,R(4,37,50,3)),
    ('m-light',1,R(26,24,6,7)),
    ('m-ink',1,R(22,10,15,7)),
    ('m-light',1,R(24,16,11,8)),
    ('m-ink',1,R(26,19,3,2)), ('m-ink',1,R(31,19,3,2)),
]

P['books-desk'] = [
    ('m-wall',1,R(2,25,44,7)), ('m-paper',1,R(4,27,40,2)),
    ('m-rug',1,R(4,18,42,7)), ('m-paper',1,R(6,20,38,2)),
    ('m-leaf',1,R(7,11,38,7)), ('m-paper',1,R(9,13,34,2)),
    ('m-light',1,R(11,4,30,6)), ('m-paper',1,R(13,6,26,2)),
]

P['mug'] = [
    ('m-wall',1,R(9,2,10,7)),
    ('m-paper',1,R(4,12,14,13)),
    ('m-rug-dark',1,R(6,12,10,2)),
    ('m-paper',1,[(17,14),(21,14),(21,21),(20,21),(20,15),(17,15)]),
    ('m-paper',1,R(20,6,14,15)),
    ('m-rug-dark',1,R(22,6,10,2)),
    ('m-paper',1,[(33,9),(37,9),(37,16),(36,16),(36,10),(33,10)]),
    ('m-rug-dark',1,R(2,25,35,4)),
    ('m-rug-dark',1,R(6,29,27,2)),
]

P['lamp'] = [
    ('m-light',1,[(9,10),(31,10),(37,22),(3,22)]),
    ('m-wood-dark',1,R(3,22,34,3)),
    ('m-wood-dark',1,R(18,25,4,28)),
    ('m-wood-dark',1,R(11,53,18,5)),
    ('m-wood-dark',1,R(5,58,30,4)),
]

P['rug'] = [
    ('m-rug',1,[(4,12),(292,12),(292,112),(4,112)]),
    ('m-rug-dark',1,R(4,12,288,5)), ('m-rug-dark',1,R(4,107,288,5)),
    ('m-rug-dark',1,R(4,17,5,90)), ('m-rug-dark',1,R(287,17,5,90)),
    ('m-rug',1,[(4,4),(14,4),(14,12),(4,12)]),
    ('m-rug',1,[(24,4),(34,4),(34,12),(24,12)]),
    ('m-rug',1,[(44,4),(54,4),(54,12),(44,12)]),
    ('m-rug',1,[(64,4),(74,4),(74,12),(64,12)]),
    ('m-rug',1,[(84,4),(94,4),(94,12),(84,12)]),
    ('m-rug',1,[(104,4),(114,4),(114,12),(104,12)]),
    ('m-rug',1,[(124,4),(134,4),(134,12),(124,12)]),
    ('m-rug',1,[(144,4),(154,4),(154,12),(144,12)]),
    ('m-rug',1,[(164,4),(174,4),(174,12),(164,12)]),
    ('m-rug',1,[(184,4),(194,4),(194,12),(184,12)]),
    ('m-rug',1,[(204,4),(214,4),(214,12),(204,12)]),
    ('m-rug',1,[(224,4),(234,4),(234,12),(224,12)]),
    ('m-rug',1,[(244,4),(254,4),(254,12),(244,12)]),
    ('m-rug',1,[(264,4),(274,4),(274,12),(264,12)]),
    ('m-rug',1,[(284,4),(292,4),(292,12),(284,12)]),
    ('m-rug-dark',1,[(58,40),(66,40),(72,50),(66,60),(58,60),(52,50)]),
    ('m-rug-dark',1,[(146,46),(154,46),(160,56),(154,66),(146,66),(140,56)]),
    ('m-rug-dark',1,[(232,38),(240,38),(246,48),(240,58),(232,58),(226,48)]),
    ('m-paper',1,R(60,46,4,4), ),
]

P['sofa'] = [
    ('m-rug',1,R(8,4,46,24)),
    ('m-rug-dark',1,R(8,4,46,4)),
    ('m-rug',1,R(2,16,9,30)), ('m-rug',1,R(50,16,9,30)),
    ('m-rug-dark',1,R(2,16,9,4)), ('m-rug-dark',1,R(50,16,9,4)),
    ('m-rug',1,R(9,28,44,14)),
    ('m-rug-dark',1,R(9,28,44,3)),
    ('m-rug-dark',1,R(2,43,57,4)),
    ('m-rug-dark',1,R(5,47,50,3)),
]

P['character'] = [
    ('m-ink',1,R(15,6,22,13)),
    ('m-ink',1,R(25,2,7,5)),
    ('m-light',1,R(18,19,16,14)),
    ('m-ink',1,R(18,22,16,4)),
    ('m-paper',1,R(20,23,5,2)), ('m-paper',1,R(27,23,5,2)),
    ('m-light',1,R(22,33,7,4)),
    ('m-wall',1,R(11,37,31,16)),
    ('m-wall',1,R(11,37,5,8)), ('m-wall',1,R(37,37,5,8)),
    ('m-floor-dark',1,R(15,53,9,12)), ('m-floor-dark',1,R(29,53,9,12)),
    ('m-ink',1,R(13,65,12,5)), ('m-ink',1,R(28,65,13,5)),
]

P['cat'] = [
    ('m-ink',1,[(4,10),(30,10),(30,26),(23,26),(23,18),(21,18),(21,26),(11,26),(11,18),(9,18),(9,26),(4,26)]),
    ('m-ink',1,[(4,8),(9,8),(9,10),(4,10)]),
    ('m-ink',1,[(5,4),(9,4),(10,8),(5,8)]),
    ('m-ink',1,[(25,4),(29,4),(29,8),(24,8)]),
    ('m-ink',1,[(30,17),(33,17),(33,23),(30,23)]),
]

P['plant-left'] = [
    ('m-wood-dark',1,[(10,40),(29,40),(27,54),(12,54)]),
    ('m-wood-dark',1,R(10,38,19,3)),
    ('m-leaf',1,[(18,40),(20,40),(14,18),(9,26)]),
    ('m-leaf',1,[(19,40),(23,40),(26,16),(20,24)]),
    ('m-leaf-light',1,[(16,40),(20,40),(11,24),(6,32)]),
    ('m-leaf-light',1,[(20,40),(24,40),(31,20),(30,30)]),
    ('m-leaf',1,[(21,40),(25,40),(33,30),(32,36)]),
]

P['plant-right'] = [
    ('m-wood-dark',1,[(11,38),(28,38),(26,50),(13,50)]),
    ('m-wood-dark',1,R(11,36,17,3)),
    ('m-leaf',1,[(19,38),(22,38),(28,18),(23,24)]),
    ('m-leaf',1,[(18,38),(21,38),(15,16),(10,24)]),
    ('m-leaf-light',1,[(17,38),(20,38),(6,28),(9,34)]),
    ('m-leaf-light',1,[(20,38),(24,38),(33,26),(32,34)]),
    ('m-leaf',1,[(23,38),(26,38),(30,32),(28,38)]),
]

P['plant-sill'] = [
    ('m-wood-dark',1,[(10,22),(21,22),(20,30),(11,30)]),
    ('m-leaf',1,[(15,22),(18,22),(14,10),(11,16)]),
    ('m-leaf',1,[(16,22),(19,22),(22,9),(19,15)]),
    ('m-leaf-light',1,[(14,22),(17,22),(7,17),(9,21)]),
    ('m-leaf-light',1,[(17,22),(20,22),(25,16),(23,21)]),
]

P['beam'] = [
    ('m-light',0.12,[(26,0),(110,0),(183,163),(96,163)]),
    ('m-light',0.06,[(110,0),(126,0),(183,120),(183,163),(170,163)]),
]

CONTENT = {'window':(0,0,151,153),'window-glass':(0,0,128,130),'moon':(0,0,20,20),'frame':(0,0,52,77),
 'photos':(0,0,61,43),'shelf':(0,0,68,240),'sconce':(0,0,45,40),'desk':(0,0,220,57),'box':(0,0,58,41),
 'books-desk':(0,0,59,36),'mug':(0,0,39,37),'lamp':(0,0,40,68),'rug':(0,0,296,124),'sofa':(0,0,61,50),
 'character':(0,0,53,70),'cat':(0,0,34,28),'plant-left':(0,0,39,58),'plant-right':(0,0,39,54),
 'plant-sill':(0,0,31,32),'beam':(0,0,183,167)}


def d_of(poly):
    return 'M' + ' L'.join('%d,%d' % (x, y) for x, y in poly) + ' Z'


def raster(shapes, w, h):
    im = Image.new('RGBA', (w, h), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    for tok, op, poly in shapes:
        c = RGB[tok] + (max(1, int(255 * op)),)
        d.polygon([(x, y) for x, y in poly], fill=c)
    return im


def build(slug, shapes, origin):
    ox, oy = origin
    pts = [(x + ox, y + oy) for _, _, p in shapes for x, y in p]
    x0, y0 = min(p[0] for p in pts), min(p[1] for p in pts)
    x1, y1 = max(p[0] for p in pts) + 1, max(p[1] for p in pts) + 1
    shapes = [(t, o, [(x + ox - x0, y + oy - y0) for x, y in p]) for t, o, p in shapes]
    w, h = x1 - x0, y1 - y0
    pad = 0
    while True:
        im = raster([(t, o, [(x + pad, y + pad) for x, y in p]) for t, o, p in shapes], w + 2 * pad, h + 2 * pad)
        a = im.getchannel('A')
        cover = sum(1 for v in a.getdata() if v > 0) / im.width / im.height
        corners = [a.getpixel(p) for p in ((0, 0), (im.width - 1, 0), (0, im.height - 1), (im.width - 1, im.height - 1))]
        if (cover <= 0.73 and max(corners) == 0) or pad > 40:
            break
        pad += 2
    W, H = w + 2 * pad, h + 2 * pad
    final = raster([(t, o, [(x + pad, y + pad) for x, y in p]) for t, o, p in shapes], W, H)
    # SVG：每条形状一条 path，按 token 分组
    parts = ['<svg xmlns="http://www.w3.org/2000/svg" width="%d" height="%d" viewBox="0 0 %d %d" shape-rendering="crispEdges">' % (W, H, W, H)]
    for tok, _h in TOK:
        grp = [(o, p) for t, o, p in shapes if t == tok]
        if not grp:
            continue
        if len(set(o for o, _ in grp)) == 1 and grp[0][0] == 1:
            g = '<g fill="var(--%s, %s)">' % (tok, HEX[tok])
        elif len(set(o for o, _ in grp)) == 1:
            g = '<g fill="var(--%s, %s)" fill-opacity="%.2f">' % (tok, HEX[tok], grp[0][0])
        else:
            g = ''
        if g:
            parts.append(g + ''.join('<path d="%s"/>' % d_of([(x + pad, y + pad) for x, y in p]) for _, p in grp) + '</g>')
        else:
            for o, p in grp:
                parts.append('<path d="%s" fill="var(--%s, %s)" fill-opacity="%.2f"/>' % (d_of([(x+pad,y+pad) for x,y in p]), tok, HEX[tok], o))
    parts.append('</svg>')
    open(os.path.join(OUT, slug + '.svg'), 'w').write(''.join(parts))
    # PNG @2x
    big = Image.new('RGBA', (W * 2, H * 2), (0, 0, 0, 0))
    px = final.load()
    for y in range(H):
        for x in range(W):
            p = px[x, y]
            if p[3]:
                for dy in range(2):
                    for dx in range(2):
                        big.putpixel((2 * x + dx, 2 * y + dy), p)
    big.save(os.path.join(OUT, slug + '.png'))
    return W, H, x0, y0, pad


def main():
    os.makedirs(OUT, exist_ok=True)
    for f in os.listdir(OUT):
        if f.endswith(('.svg', '.png')):
            os.remove(os.path.join(OUT, f))
    boxes = {}
    for slug, shapes in P.items():
        boxes[slug] = build(slug, shapes, (0, 0))
    # scene.svg：按层序拼
    m = json.load(open(os.path.join(ROOT, 'assets/illustration/manifest.json')))
    by = {i['slug']: i for i in m['items']}
    layers = [('floor', []), ('wall', []), ('rug', ['rug']), ('furniture', ['desk', 'shelf', 'sofa', 'frame', 'photos', 'sconce', 'box', 'books-desk', 'mug', 'lamp', 'plant-left', 'plant-right']),
              ('props', ['beam', 'plant-sill']), ('character', ['character', 'cat']), ('window', ['window', 'window-glass', 'moon'])]
    parts = ['<svg xmlns="http://www.w3.org/2000/svg" width="375" height="600" viewBox="0 0 375 600" shape-rendering="crispEdges">',
             '<g id="floor"><path d="%s" fill="var(--m-floor, #8B90B5)"/><path d="%s" fill="var(--m-floor-dark, #707AA4)"/></g>'
             % (d_of(R(0, 300, 375, 300)), d_of(R(0, 300, 375, 3))),
             '<g id="wall"><path d="%s" fill="var(--m-wall, #BCBED4)"/><path d="%s" fill="var(--m-wall-shade, #A7A9C2)"/></g>'
             % (d_of(R(0, 0, 375, 300)), d_of(R(0, 0, 375, 14)))]
    for lid, slugs in layers:
        if not slugs:
            continue
        parts.append('<g id="%s">' % lid)
        for s in slugs:
            W, H, x0, y0, pad = boxes[s]
            tx = by[s]['px']['x'] // 2 + x0 - pad
            ty = by[s]['px']['y'] // 2 + y0 - pad
            body = open(os.path.join(OUT, s + '.svg')).read()
            body = body[body.index('>') + 1:body.rindex('</svg>')]
            parts.append('<g id="%s" transform="translate(%d,%d)">%s</g>' % (s, tx, ty, body))
        parts.append('</g>')
    parts.append('</svg>')
    open(os.path.join(OUT, 'scene.svg'), 'w').write(''.join(parts))
    # palette.json
    used = {}
    for s in P:
        for tok, _o, _p in P[s]:
            used.setdefault(tok, set()).add(s)
    json.dump({'tokens': [{'name': n, 'value': v} for n, v in TOK],
               'pieces': {s: sorted({t for t, _o, _p in P[s] for t in [t]}) for s in P},
               'tokens_by_piece': {k: sorted(v) for k, v in used.items()}},
              open(os.path.join(OUT, 'palette.json'), 'w'), ensure_ascii=False, indent=2)
    for s, b in sorted(boxes.items()):
        print('%-13s %3dx%-3d' % (s, b[0], b[1]))


if __name__ == '__main__':
    main()
