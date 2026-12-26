import sys;sys.path.insert(0,"/home/claude/w")
from pyh import *
with sync_playwright() as p:
    g=S8(p,140,sys.argv[1]);h=H(g)
    g.K_("q0","q2","q4","q3","q1");g.R();g.sh("a");g.K_("qr0","qr2","qr4","qr3","qr1","q2","q4","q0","q3","q1");g.R();g.sh("b");g.N()
    [g.S("m%d"%i,v) for i,v in enumerate(["src","src","src","root","root"])];g.R();g.sh("c");g.S("m2","tests");g.R();g.N()
    g.R();h.r("<<<<<<< olia\n","",">>>>>>> marko\n","","=======\n","");g.sh("d");g.N()
    g.R();h.r("A=45","latte = 45","B=20","tea = 20","A>B","latte>tea"," print(A+B)"," print(latte + tea)");g.sh("e");h.r("latte>tea","latte > tea","\n print","\n    print");g.end("140")
