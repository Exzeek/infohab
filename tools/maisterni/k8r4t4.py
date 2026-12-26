import sys;sys.path.insert(0,"/home/claude/w")
from sc8 import *
with sync_playwright() as p:
    g=S8(p,108,sys.argv[1]);q=g.p
    f=g.f;drag=g.dr
    g.R();g.V("ls",2);g.R();g.V("lh",50);g.R();g.V("lh",30);g.R();g.R();g.K_("fill1c2a4a");g.sh("a");g.R();g.R()
    for i in range(4):g.K_("Ls%d"%i);g.S("font","Unbounded" if i<2 else "Nunito")
    g.R();g.N()
    g.R();g.S("font","Comic Sans MS, cursive");g.sh("b");g.R();g.S("font","Georgia");g.R();g.S("font","JetBrains Mono");g.R();g.S("font","Unbounded");g.R();g.N()
    g.R();g.K_("La");g.F("vtxt","ФІНАЛ ЛІГИ");g.S("font","Unbounded");g.V("size",34);g.K_("fillffffff","w900");f("a",x=160,y=80);g.R()
    g.K_("Lb");g.S("font","Nunito");g.V("size",20);g.K_("fillffd43b");f("b",x=160,y=120);g.K_("Lc");g.S("font","Nunito");g.V("size",13);g.K_("fillffffff");f("c",x=160,y=170);g.sh("c");g.R();g.N()
    g.R();g.V("tb",0);g.R();g.V("bb",4);g.V("ow",4);g.V("sh",8);g.sh("d");g.R();g.N()
    g.R();g.S("f","Nunito");g.S("g","Nunito");g.V("h",72);g.V("b",15);g.V("l",1.4);g.R();g.V("h",35);g.R();g.sh("e");g.end("108")
