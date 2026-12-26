import sys;sys.path.insert(0,"/home/claude/w")
from sc8 import *
with sync_playwright() as p:
    g=S8(p,123,sys.argv[1]);q=g.p
    g.K_("x0","x1","x5");g.R();g.sh("a");g.K_("x2");g.R();g.K_("x6");g.R();g.N()
    g.V("t",2);g.K_("mk");g.R();g.K_("cl");g.V("t",6);g.K_("mk");g.sh("b");g.R();g.V("t",9);g.sh("c");g.K_("mk");g.R();g.N()
    g.K_("a4");g.R();g.K_("a2");g.sh("d");g.R();g.K_("a4");g.R();g.K_("a0");g.R();g.K_("a4");g.R();g.N()
    g.F("q","кава");g.R();g.F("q","байт безкоштовно кава");g.R();g.sh("e");g.F("q","заява школи кав'ярня байт");g.R();g.F("q","як розпізнати діпфейк");g.R();g.N()
    g.K_("vn","d0","d1","d2");g.R();g.K_("d1","d5");g.R();g.F("p","Перш ніж поширити, перевір на сайті школи");g.sh("f");g.R();g.end("123")
