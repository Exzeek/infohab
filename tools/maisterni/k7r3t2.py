import sys;sys.path.insert(0,"/home/claude/w")
from sc8 import *
with sync_playwright() as p:
    g=S8(p,68,sys.argv[1]);q=g.p
    g.put("nm","h0");g.put("dt","h2");g.put("n1","f1");g.sh("a");g.R()
    g.put("nf","f1");g.put("df","h2");g.R();g.sh("b");g.N()
    g.R();g.K_("fp");g.R();g.R();g.K_("oe");g.sh("c");g.R();g.S("ev","l");g.R();g.sh("d");g.N()
    g.R();g.S("fm","d");g.R();g.S("fm","1");g.K_("s-");g.R();g.sh("e");g.S("fm","r");g.K_("s+","s+","s+");g.R();g.sh("f");g.N()
    g.K_("v");g.sh("g");g.U(1)
    for i in (3,2,4,14):q.wait_for_timeout(80);g.U(i)
    g.busy();g.pr(4);g.end("68")
