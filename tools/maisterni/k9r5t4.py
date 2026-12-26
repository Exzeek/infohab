import sys;sys.path.insert(0,"/home/claude/w")
from sc8 import *
with sync_playwright() as p:
    g=S8(p,146,sys.argv[1]);q=g.p
    g.sh("a");g.R();g.S("l","uk");g.R();g.V("s",2.2);g.R();g.sh("b");g.V("s",1.3);g.R();g.S("z","m");g.R();g.S("u","cm");g.R();g.sh("c");g.N()
    g.R();g.K_("tShading","urou");g.R()
    for a,b in (("Layout","mv"),("Sculpting","grab"),("Shading","rou"),("Modeling","ext")):g.K_("t"+a,"u"+b);g.R();g.sh("d"+b[0])
    g.N()
    g.K_("num1");g.sh("e");g.K_("num3","num7","ctrl+num7");g.F("c","7414");g.R();g.F("c","7419");g.R();g.K_("scup","ctrl0");g.R();g.K_("scam");g.sh("f");g.K_("ctrl0");g.R();g.K_("num0");g.R();g.sh("g");g.N()
    g.R();g.K_("yctrl","yspc");g.R();g.K_("yalt");g.R();g.K_("yctrl","yalt","yq");g.R();g.sh("h");g.K_("yrmb");g.R();g.K_("yalt","yq","yctrl");g.R();g.K_("yq","yctrl","ywhl");g.R();g.N()
    g.F("e","Num1");g.R();g.F("e","num 7");g.R();g.F("e","Ctrl + Num7");g.R();g.sh("i");g.F("e","5");g.R();g.F("e","Палітра");g.R();g.F("e","Структуратор");g.R();g.sh("j");g.F("e","F12");g.R()
    g.end("146")
