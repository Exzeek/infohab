import sys;sys.path.insert(0,"/home/claude/w")
from sc8 import *
with sync_playwright() as p:
    g=S8(p,71,sys.argv[1]);q=g.p
    g.R()
    for i,s in {0:1,1:2,3:2,5:1,6:2,8:1,9:2}.items():g.U(i);g.K_(str(s))
    g.sh("a");g.R();g.U(5);g.K_("en");g.R();g.K_("cl");g.U(5);g.K_("pb");g.U(8);g.K_("pb");g.R();g.R();g.F("n","Марс");g.K_("add");g.R();g.K_("up");g.sh("b");g.R();g.N()
    t=lambda s:g.K_(*s.split())
    t("_x _= _- _b _a");g.R();t("< < <");t("f _- _b > _a");g.sh("c");g.R()
    t("_S _= _π _r _2");g.R();t("< < p _r > _2");g.sh("d");g.R()
    t("_c _= r p _a > _2");q.wait_for_timeout(50);g.R();t("> > _+ p _b > _2");g.sh("e");g.R();g.N()
    g.U("n");g.K_("qx");g.pr(3)
    for x in "nmtzow":g.U(x);g.K_("q"+x);g.busy();g.pr(3)
    g.sh("f");g.N()
    g.F("t","Довідник про котів");g.K_("i🐾");g.F("a","порода");g.F("b","Чому муркоче");g.F("c","Поради");g.S("f","r");g.R();g.F("a","Породи");g.sh("g");g.R();g.end("71")
