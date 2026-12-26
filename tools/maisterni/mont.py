import sys
from PIL import Image
o=sys.argv[1];c=int(sys.argv[2]);w=int(sys.argv[3]);fs=sys.argv[4:]
im=[Image.open(f).convert("RGB") for f in fs if __import__("os").path.exists(f)];im=[i.resize((w,int(i.height*w/i.width))) for i in im]
rows=[im[i:i+c] for i in range(0,len(im),c)];H=sum(max(i.height for i in r) for r in rows)
M=Image.new("RGB",(w*c,H),"white");y=0
for r in rows:
    for j,i in enumerate(r):M.paste(i,(j*w,y))
    y+=max(i.height for i in r)
M.save(o)
