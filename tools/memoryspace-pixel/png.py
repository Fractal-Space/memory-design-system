import zlib, struct
def read_png(path):
    d=open(path,'rb').read(); pos=8; idat=b''; w=h=bd=ct=None; plte=None
    while pos<len(d):
        ln=struct.unpack('>I',d[pos:pos+4])[0]; typ=d[pos+4:pos+8]; data=d[pos+8:pos+8+ln]; pos+=12+ln
        if typ==b'IHDR': w,h,bd,ct,comp,filt,inter=struct.unpack('>IIBBBBB',data)
        elif typ==b'IDAT': idat+=data
        elif typ==b'PLTE': plte=data
        elif typ==b'IEND': break
    assert bd==8 and inter==0, (bd,inter)
    ch={0:1,2:3,3:1,4:2,6:4}[ct]
    raw=zlib.decompress(idat); stride=w*ch
    out=bytearray(h*stride); prev=bytearray(stride); p=0
    for y in range(h):
        f=raw[p]; p+=1; line=bytearray(raw[p:p+stride]); p+=stride
        if f==1:
            for i in range(ch,stride): line[i]=(line[i]+line[i-ch])&255
        elif f==2:
            for i in range(stride): line[i]=(line[i]+prev[i])&255
        elif f==3:
            for i in range(stride):
                a=line[i-ch] if i>=ch else 0
                line[i]=(line[i]+((a+prev[i])>>1))&255
        elif f==4:
            for i in range(stride):
                a=line[i-ch] if i>=ch else 0
                b=prev[i]; c=prev[i-ch] if i>=ch else 0
                pp=a+b-c; pa=abs(pp-a); pb=abs(pp-b); pc=abs(pp-c)
                pr=a if (pa<=pb and pa<=pc) else (b if pb<=pc else c)
                line[i]=(line[i]+pr)&255
        out[y*stride:(y+1)*stride]=line; prev=line
    if ct==3:
        rgb=bytearray(w*h*3)
        for i in range(w*h):
            q=out[i]*3; rgb[i*3:i*3+3]=plte[q:q+3]
        return w,h,3,rgb
    return w,h,ch,out

def write_png(path, w, h, rgb):
    raw=bytearray()
    for y in range(h):
        raw.append(0); raw+=rgb[y*w*3:(y+1)*w*3]
    def chunk(t,d):
        return struct.pack('>I',len(d))+t+d+struct.pack('>I', zlib.crc32(t+d)&0xffffffff)
    png=b'\x89PNG\r\n\x1a\n'
    png+=chunk(b'IHDR', struct.pack('>IIBBBBB', w,h,8,2,0,0,0))
    png+=chunk(b'IDAT', zlib.compress(bytes(raw),9))
    png+=chunk(b'IEND', b'')
    open(path,'wb').write(png)
