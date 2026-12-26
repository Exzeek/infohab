import sys;sys.path.insert(0,"/home/claude/w")
from sc8 import *
with sync_playwright() as p:
    g=S8(p,87,sys.argv[1]);q=g.p
    for k in "000212":g.U("p"+k);g.busy()
    g.pr(1);g.K_("rs")
    for k in "2100":g.U("p"+k);g.busy()
    g.sh("a")
    for k in "120":g.U("p"+k);g.busy()
    g.pr(1);g.N()
    g.U("a1","a3","a5","a4");g.sh("b");g.R();g.U("a4");g.R();g.N()
    g.S("t","a");g.S("s","a");g.S("g","g");g.S("p","y");g.S("f","r");g.R();g.S("s","u");g.R();g.sh("c");g.S("f","w");g.sh("d");g.R();g.N()
    g.U("lf");g.R();g.U("lo");g.sh("e");g.R();g.U("ls");g.K_(*["n+"]*9);g.R();g.U("la");g.K_("n+");g.R();g.sh("f");g.end("87")
