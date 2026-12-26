import sys;sys.path.insert(0,"/home/claude/w")
from sc8 import *
def cm(g,*a):
    for x in a:g.F("cmd",x);g.K_("ent")
with sync_playwright() as p:
    g=S8(p,147,sys.argv[1]);q=g.p
    g.R();cm(g,"G Z 2");g.sh("a");g.R();cm(g,"G Z 1");g.R();cm(g,"r z 90");g.R();cm(g,"S 0,5");g.R();cm(g,"Shift+D X 3");g.R();cm(g,"Alt+D X 3");g.R();g.sh("b");g.N()
    cm(g,"Shift+A Циліндр","S Z 0.05","G Z 1.2");g.R();g.sh("c");g.K_("b0");q.locator('.ms .chip:text-is("Del")').click();cm(g,"Shift+A Циліндр","S 0.12","S Z 9","G Z 0.1","Shift+A Тор","S 0.35","S Z 0.571","G Z 1.3","G X -0.4","Alt+D X 0.9");g.K_("undo");g.sh("d");g.R();cm(g,"Alt+D X 0.8");g.R();g.sh("e");g.N()
    g.K_("mshift");g.R();g.K_("malt");g.R();g.sh("f");g.K_("malt");g.R();g.K_("mshift");g.R();g.K_("mctrl");g.R();g.N()
    g.K_("tm","ax");g.V("v",1.5);g.sh("g");g.R();g.K_("ts","ay");g.R();g.K_("tr","ay");g.V("v",90);g.sh("h");g.R();g.K_("ts","az");g.V("v",2);g.R();g.sh("i");g.N()
    g.R();g.K_("ol");g.R();g.sh("j");g.K_("oc");g.R();g.K_("ob");g.R();g.sh("k");g.R();g.V("x",1);g.V("y",-.5);g.R();g.sh("l")
    g.end("147")
