import sys;sys.path.insert(0,"/home/claude/w")
from sc8 import *
with sync_playwright() as p:
    g=S8(p,117,sys.argv[1]);q=g.p;f=g.f
    g.sh("a");g.R();[g.S("c%d"%i,"#1971c2") for i in range(3)];g.R();[g.S("i%d"%i,"🦁") for i in range(3)];g.R();[g.S("c%d"%i,"#f08c00") for i in range(3)];g.R();g.N()
    [g.S("d%d"%i,v) for i,v in enumerate("021002")];g.sh("b");g.R();g.S("d4","1");g.R();g.N()
    g.F("v","Перемога будь-якою ціною і завжди");g.R();g.F("v","Чесність");g.F("m","Щоб кожен учень міг грати");g.F("z","Грати далі всім");g.R();g.F("z","До 2030 року станемо лігою міста");g.F("g","Разом!");g.sh("c");g.R();g.N()
    g.R();f("l",x=12,y=12);g.K_("fillf08c00","Lf","fill18202f","Lt","fillffffff","Lg","fillffffff");g.R();g.F("vtxt","разом");g.sh("d");g.R()
    f("l",x=12,y=12);g.K_("fillf08c00","Lt","fill18202f","Lg","fill18202f");g.F("vtxt","Разом!");g.K_("Lt");g.S("font","Nunito");f("t",y=110);g.sh("e");g.R();g.end("117")
