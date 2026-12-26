import sys;sys.path.insert(0,"/home/claude/w")
from sc8 import *
with sync_playwright() as p:
    g=S8(p,98,sys.argv[1]);q=g.p
    fx=lambda t,d=0:(g.F("fx",t),d and g.K_("fd"),g.R())
    fx("=B2+B3+B4");fx("=SUM(B2:B4)");fx("=B2/B5",1);fx("=B2/$B$5",1);g.sh("a");g.N()
    g.K_("tline");g.R();g.K_("tbar");g.R();g.S("x","tur");g.S("y","gl");g.K_("tline");g.R();g.S("y","och");g.sh("b");g.R();g.S("x","rez");g.K_("tpie");g.sh("c");g.R();g.S("x","ud");g.K_("tbar");g.R();g.K_("tdots");g.sh("d");g.R();g.N()
    g.R();g.S("r","6");g.R();g.sh("e");g.S("m","0");g.R();g.F("t","Вовки забивають найбільше");g.R();g.F("y","голів");g.R();g.S("h","2");g.sh("f");g.R();g.end("98")
