import sys;sys.path.insert(0,"/home/claude/w")
from sc8 import *
with sync_playwright() as p:
    g=S8(p,143,sys.argv[1]);q=g.p
    g.sh("a");g.K_("myak");g.R();g.K_("mdruk");g.R();g.K_("mskan");g.R();g.sh("b");g.K_("myak");g.R();g.K_("myak");g.R();g.K_("mskan");g.R();g.N()
    g.R();g.sh("c");g.V("t",16);g.K_("n3");g.R();g.sh("d");g.N()
    g.R();g.sh("e");g.K_("ppodr","pvidb","ppyl");g.R();g.K_("pruch","plogo");g.R();g.V("r",4);g.V("h",6);g.K_("c#ffd8a8");g.R();g.sh("f");g.N()
    g.T3(0,-.85,0);g.R();g.turn(200);g.turn(100);g.sh("g");g.T3(-.38,.76,.1);g.R();g.R();g.V("g",8);g.R();g.F("v",1);g.R();g.F("v",10);g.R();g.sh("h")
    g.end("143")
