import sys;sys.path.insert(0,"/home/claude/w")
from sc8 import *
with sync_playwright() as p:
    g=S8(p,88,sys.argv[1]);q=g.p
    g.U("s8","s3","s10");g.pr(1);g.U("s17","s12","s22");g.sh("a");g.K_("tc");g.R();g.K_("tf");g.R();g.N()
    g.K_("ws");g.R();g.K_("ws","wz");g.R();g.S("h","1");g.R();g.K_("wc");g.R();g.sh("b");g.S("v","7");g.R();g.N()
    g.F("r","4ч3б3ч");g.R();g.F("r","3ч4б3ч");g.sh("c");g.R();g.U(*["c%d"%i for i in range(2,8)]);g.sh("d");g.R();g.F("r","10");g.R();g.F("r","20");g.R();g.N()
    g.S("k0","0");g.S("k1","1");g.S("k2","10");g.S("k3","111");g.R();g.S("k0","110");g.S("k1","10");g.S("k2","0");g.R();g.S("k0","0");g.S("k2","110");g.sh("e");g.R();g.F("d","ГООЛ");g.R();g.F("d","гоool".replace("ool","ООЛ"));g.sh("f");g.R();g.end("88")
