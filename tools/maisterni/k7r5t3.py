import sys;sys.path.insert(0,"/home/claude/w")
from sc8 import *
with sync_playwright() as p:
    g=S8(p,82,sys.argv[1]);q=g.p
    def s(a,b):g.F("sa",a);g.F("sb",b);g.K_("so")
    g.K_("rec");g.busy();g.R();g.S("mic","usb");g.K_("rec");g.busy();g.R();g.sh("a");s("0","3,4");g.K_("del");g.R();g.N()
    g.R();s("4","6");g.K_("pf");s("0","2,5");g.sh("b");g.K_("pf","sa1","rm");g.R();g.sh("c");g.N()
    g.R();g.K_("ps","im");g.R();g.V("g",30);g.sh("d");g.R();g.N()
    g.R();s("0","2");g.K_("fi");g.R();s("9","12");g.K_("fo");g.sh("e");g.R();g.K_("sa1","vo");g.R();g.N()
    g.R();g.S("tr","1");s("8,4","12");g.K_("del");g.R();g.S("f","mp3");g.R();g.F("n","Кібербаза голос");g.sh("f");g.R();g.end("82")
