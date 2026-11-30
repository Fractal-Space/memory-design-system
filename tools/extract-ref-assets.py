# 从 reference 插画（illustration_definition.png）按 bbox 拆件，落 assets/illustration/
# 用法: python3 tools/extract-ref-assets.py <src.png>
import json, sys
from collections import deque
from PIL import Image

SRC = sys.argv[1] if len(sys.argv) > 1 else '/Users/d502/Downloads/illustration_definition.png'
OUT = 'assets/illustration'
# (slug, label, l, t, r, b, cut_out_background)
P = [
 ('window',       '窗（含窗台与台面盆栽）',        30,  66, 332, 372, False),
 ('window-glass', '窗玻璃四格（星空/月/城市）',    46,  84, 302, 344, False),
 ('moon',         '月亮',                        214, 124, 254, 164, False),
 ('frame',        '挂墙相框',                    426,  60, 530, 214, False),
 ('photos',       '照片串（挂绳+两张）',          460, 218, 582, 304, False),
 ('shelf',        '书架（五层含书与盆）',         596, 146, 732, 626, False),
 ('sconce',       '壁灯（罩+光晕）',              592, 100, 682, 180, False),
 ('desk',         '长桌（含桌上静物整组）',       126, 682, 566, 796, False),
 ('box',          '桌上开盖箱',                  154, 684, 270, 766, False),
 ('books-desk',   '桌上书摞',                    304, 694, 422, 766, False),
 ('mug',          '桌上双杯',                    420, 688, 498, 762, False),
 ('lamp',         '台灯（罩+杆+光晕）',           484, 634, 564, 770, False),
 ('rug',          '地毯（含人猫）',               78, 848, 670, 1096, False),
 ('sofa',         '沙发（人占中）',              262, 922, 384, 1022, False),
 ('character',    '人物（坐姿）',                272, 880, 378, 1020, False),
 ('cat',          '黑猫',                        348,1058, 416, 1114, False),
 ('plant-left',   '左盆栽',                      6, 932,  84, 1048, False),
 ('plant-right',  '右盆栽',                    670, 988, 748, 1096, False),
 ('plant-sill',   '窗台盆栽',                    78, 300, 140, 364, False),
 ('beam',         '窗光斜束',                    162, 350, 528, 684, False),
]

def cut_bg(im, tol=14):
    im = im.convert('RGBA'); w, h = im.size; px = im.load()
    seen = bytearray(w * h); q = deque()
    def near(a, b):
        return max(abs(a[0]-b[0]), abs(a[1]-b[1]), abs(a[2]-b[2])) <= tol
    for x in range(w):
        q.extend([(x, 0), (x, h-1)])
    for y in range(h):
        q.extend([(0, y), (w-1, y)])
    while q:
        x, y = q.popleft()
        if not (0 <= x < w and 0 <= y < h): continue
        i = y * w + x
        if seen[i]: continue
        cur = px[x, y]; seen[i] = 1; cur = (cur[0], cur[1], cur[2], 0); px[x, y] = cur
        for dx, dy in ((1,0),(-1,0),(0,1),(0,-1)):
            nx, ny = x+dx, y+dy
            if not (0 <= nx < w and 0 <= ny < h): continue
            if seen[ny*w+nx]: continue
            r,g,b,a = px[nx, ny]
            if near((r,g,b), cur): q.append((nx, ny))
    return im

src = Image.open(SRC).convert('RGBA')
entries = []
for slug, label, l, t, r, b, cut in P:
    im = src.crop((l, t, r, b))
    if cut: im = cut_bg(im)
    f = f'{OUT}/{slug}.png'; im.save(f)
    entries.append({'slug': slug, 'label': label, 'file': f.split('/')[-1],
                    'px': {'x': l, 'y': t, 'w': r-l, 'h': b-t},
                    'logical': {'w': (r-l)//2, 'h': (b-t)//2}, 'alpha': cut})
manifest = {'source': SRC.split('/')[-1], 'source_size': list(src.size),
            'scale': 2, 'count': len(entries), 'items': entries}
open(f'{OUT}/manifest.json', 'w').write(json.dumps(manifest, ensure_ascii=False, indent=1))
print('done', len(entries))
