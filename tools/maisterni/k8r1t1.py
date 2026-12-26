import sys;sys.path.insert(0,"/home/claude/w")
from sc8 import *
with sync_playwright() as p:
    g=S8(p,85,sys.argv[1]);q=g.p
    g.U("b0");g.R();g.U("b0","b1","b2");g.sh("a");g.R();g.U("b0","b1","b3");g.R();g.U("b0");g.R();g.K_("add");g.U("b0","b1","b2","b4");g.R();g.F("n",10);g.R();g.F("n",11);g.sh("b");g.R();g.N()
    g.V("r",255);g.V("g",0);g.V("b",0);g.R();g.V("g",140);g.sh("c");g.R();g.V("r",255);g.V("g",230);g.V("b",0);g.R();g.F("h","#FFEEAA");g.R();g.F("h","#1A5CB0");g.sh("d");g.R();g.N()
    g.U(*["p2%d"%i for i in range(1,7)]);g.U(*["p3%d"%i for i in range(8)]);g.U("p62");g.R();g.U("p62","p63","p64");g.sh("e");g.R()
    g.U("p11","p12","p15","p16","p20","p23","p24","p27","p30","p37","p41","p46","p52","p55","p63","p64");g.sh("f");g.R();g.N()
    g.F("w","GOAT");g.R();g.F("w","goal");g.sh("g");g.R();g.F("w","5A 4F 4G");g.R();g.F("w","54 4f 50");g.sh("h");g.R();g.end("85")
