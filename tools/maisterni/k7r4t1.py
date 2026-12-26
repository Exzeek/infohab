import sys;sys.path.insert(0,"/home/claude/w")
from sc8 import *
with sync_playwright() as p:
    g=S8(p,72,sys.argv[1]);q=g.p
    for i,k in enumerate("oprrpo"):g.put(k,"n%d"%i)
    g.sh("a");g.R();g.put("d","n2");g.R();g.N()
    g.R();g.F("code",'print("Кібербаза вітає")\n');g.R();g.R();g.F("code",'print("Кібербаза вітає")\nprint("Привіт, Ада")\n');g.R();g.R();g.F("code",'print("Годин у тижні:")\nprint(24 * 7)\n');g.sh("b");g.R();g.N()
    def n(i,v):g.c('.pyN [data-n="%d"]'%i);g.V("num",v)
    n(0,200);g.R();n(1,150);g.sh("c");g.R();n(0,370);n(1,270);g.R();X=q.input_value('.ms [data-f=code]');g.F("code",X.replace("___",'20',1).replace("___","30",1));g.R();g.F("code",X.replace("___",'380',1).replace("___","20",1));g.R();g.N()
    X=q.input_value('.ms [data-f=code]');g.R();g.sh("d");g.F("code",X.replace("___","pygame",1).replace("___","400",1).replace("___","255",1).replace("___","update",1));g.R();g.R();g.sh("e");X=q.input_value('.ms [data-f=code]');g.F("code",X+"pygame.display.update()\n");g.R();g.N()
    n(0,255);g.R();n(1,255);n(2,0);g.R();n(1,40);n(2,205);g.R();g.R();n(0,20);n(1,90);n(2,120);g.sh("f");g.R();g.end("72")
