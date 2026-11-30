#!/usr/bin/env python3
# P1c 判据 v3（22:20）：区间覆盖 + 空白行 + 每行落点中位数
import sys
from PIL import Image

W=(0x8F,0x95,0xD5); WM=(0xA9,0xAD,0xE7)
DW=(0xA8,0xAD,0xDE); DM=(0xC3,0xC6,0xF0)
BOX=(80,131,148,236); MAIN=(80,131,148,231)

def load(p):
    im=Image.open(p).convert('RGB'); return im, im.width/188

def main(after, mode, base=None):
    im,s=load(after); wall,m=(W,WM) if mode=='night' else (DW,DM)
    if base:
        b,_=load(base); diff=0
        x0,y0,x1,y1=[int(v*s) for v in BOX]
        for py in range(im.height):
            for px in range(im.width):
                if py/s > 340: continue          # 底栏已换 pill，不参与 diff
                if x0<=px<x1 and y0<=py<y1: continue
                pa=im.getpixel((px,py)); pb=b.getpixel((min(px,b.width-1),min(py,b.height-1)))
                if max(abs(u-v) for u,v in zip(pa,pb))>6: diff+=1
        print(f'  1. 框外 diff = {diff}   要求 0')
    else:
        print('  1. 框外 diff = 未测（未给 --base）')
    # 每行落点
    per=[]
    for cy in range(MAIN[1],MAIN[3]):
        n=0
        for cx in range(MAIN[0],MAIN[2]):
            p=im.getpixel((int(cx*s),int(cy*s)))
            if sum(abs(u-v) for u,v in zip(p,wall))>12: n+=1
        per.append(n)
    cov=sum(per)*100.0/(len(per)*(MAIN[2]-MAIN[0]))
    # 连续空白
    mx=run=0
    for n in per:
        run=run+1 if n==0 else 0
        mx=max(mx,run)
    med=sorted(per)[len(per)//2]
    print(f'  2. 框内覆盖 = {cov:.1f}%   要求 12%-30%')
    print(f'  3. 连续空白行 = {mx}   要求 <=3')
    print(f'  4. 每行落点中位数 = {med}   要求 >=3')

if __name__=='__main__':
    args=sys.argv[1:]; base=None
    if '--base' in args:
        i=args.index('--base'); base=args[i+1]; args=args[:i]+args[i+2:]
    main(args[0], args[1] if len(args)>1 else 'night', base)
