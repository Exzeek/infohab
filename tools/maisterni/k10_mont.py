import sys,glob
from PIL import Image
n,scr=sys.argv[1],sys.argv[2];F=sorted(glob.glob(f"/home/claude/w/s10/{n}-[0-9]*-{scr}.png"));
if len(sys.argv)>3:F=[f for f in F if f.split(n+"-",1)[1][0] in sys.argv[3]]
I=[Image.open(f).convert("RGB") for f in F]
if scr in("nout","dark"):I=[i.crop((80,0,1290,768)) for i in I];w=800;c=2
else:w=360;c=5
I=[i.resize((w,int(i.height*w/i.width))) for i in I];h=max(i.height for i in I);r=-(-len(I)//c)
o=Image.new("RGB",(c*w+(c-1)*6,r*(h+6)),"#888")
for k,i in enumerate(I):o.paste(i,((k%c)*(w+6),(k//c)*(h+6)))
o.save(f"/home/claude/w/m-{n}-{scr}.png");print(len(I),o.size,[f.split('/')[-1][:5] for f in F])
