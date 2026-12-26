import sys;sys.path.insert(0,"/home/claude/w")
from sc8 import *
with sync_playwright() as p:
    g=S8(p,81,sys.argv[1]);q=g.p
    T=lambda:print("   ",q.inner_text(".f7-a>b"))
    T();g.R();g.K_("jpg")
    for v in (90,70,50,30,15,5):g.V("q",v);T()
    g.sh("a");g.V("q",50);g.R();g.sh("b");g.R();g.K_("png");g.R();g.sh("c");g.R();g.K_("svg");g.sh("d");g.R();g.N()
    g.R();g.K_("mp3");T();g.R();g.S("b","64");T();g.R();g.S("b","192");T();g.sh("e");g.R();g.R();g.K_("wav");g.R();T();g.R();g.K_("mp3");g.S("b","64");T();g.R();g.N()
    g.R();g.S("c","mp4");g.R();g.S("v","h264");g.R();g.S("a","aac");g.sh("f");g.R();g.R();g.S("c","mkv");g.R();g.N()
    g.F("n","300");g.R();g.F("n","3000");g.R();g.F("n","600");g.R();g.F("n","7");g.R();g.sh("g");g.F("n","6");g.R();g.end("81")
