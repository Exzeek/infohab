import sys;sys.path.insert(0,"/home/claude/w")
from sc8 import *
with sync_playwright() as p:
    g=S8(p,145,sys.argv[1]);q=g.p
    g.K_("o0","o1","o2","o3","o4","o5","o6");g.R();g.sh("a");g.K_("or0","or1","or2","or3","or4","or5","or6");g.K_("o1","o3","o6","o5","o0","o4","o2");g.R();g.sh("b");g.N()
    g.S("k","n");g.S("n","k");g.S("b","b");g.R();g.sh("c");g.S("k","k");g.S("n","n");g.R();g.sh("d");[g.S(a,a) for a in "knb"];g.R();g.sh("e");g.N()
    for t in ("Різкий","Зникне","Квадрати"):
        g.R();g.c('.chip:has-text("%s")'%t);g.R();g.sh("f"+t[0].replace("Р","1").replace("З","2").replace("К","3"))
    g.N()
    g.K_("c2","c6","c7","c8","c12");g.R();g.K_("c13");g.sh("g");g.R();g.K_("c13","c17");g.R();g.sh("h");g.N()
    g.R();g.sh("i");g.V("a",0);g.R();g.V("e",24);g.R();g.S("l","area");g.R();g.V("z",5);g.V("x",-3);g.R();g.sh("j")
    g.end("145")
