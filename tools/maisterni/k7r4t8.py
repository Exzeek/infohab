import sys;sys.path.insert(0,"/home/claude/w")
from sc8 import *
with sync_playwright() as p:
    g=S8(p,79,sys.argv[1]);q=g.p
    X=lambda:q.input_value('.ms [data-f=code]')
    g.R();g.F("code",X().replace(", 20, 40, 30",", 20 + i * 40, 40, 30"));g.R();g.R();g.F("code",X().replace('input("Очки: ")','int(input("Очки: "))'));g.R();g.F("code",X().replace("score > 10","score >= 10"));g.R();g.N()
    g.U(0,1,2,3,5,4,6,7,8);g.sh("a");g.R();g.K_("w5","up");g.R();g.sh("b");g.N()
    g.R();x=X();g.sh("c");g.F("code",x.replace("    # зсув:\n","    x = x + 15\n"));g.R();g.F("code",x.replace("screen.fill((5, 15, 30))\n","").replace("range(20):\n","range(20):\n    screen.fill((5, 15, 30))\n").replace("    # зсув:\n","    x = x + 15\n"));g.R();g.N()
    g.R();g.F("code",X().replace("jump[frame]","jump[frame % 10]"));g.R();g.sh("d");g.N()
    x=X();g.F("code",x.replace("___","x > 380",1).replace("___","-dx",1));g.R();g.F("code",x.replace("___","x > 380 or x < 20",1).replace("___","-dx",1));g.R();g.R();g.F("code",X().replace("(255, 200, 0), (x, y), 20","(120, 255, 90), (x, y), 28"));g.R();g.sh("e");g.end("79")
