import sys;sys.path.insert(0,"/home/claude/w")
from sc8 import *
with sync_playwright() as p:
    g=S8(p,74,sys.argv[1]);q=g.p
    X=lambda:q.input_value('.ms [data-f=code]')
    def n(i,v):g.c('.pyN [data-n="%d"]'%i);g.V("num",v)
    n(0,140);n(1,90);g.R();n(2,200);n(3,120);g.sh("a");g.R();n(0,0);n(1,300);n(2,400);n(3,0);g.R();g.N()
    g.R();g.F("code",X().replace("# друга діагональ:\n","pygame.draw.line(screen, cyan, (400, 0), (0, 300), 4)\n"));g.sh("b");g.R();g.N()
    g.F("code",X().replace("___","(320, 100)",1).replace("___","(160, 100)",1));g.R();g.sh("c");g.F("code",X().replace("False","True"));g.R();g.N()
    x=X();g.F("code",x.replace("# рамка:\n","pygame.draw.rect(screen, violet, (100, 60, 200, 180))\n"));g.R();g.F("code",x.replace("# прямокутник:\n","pygame.draw.rect(screen, violet, (100, 60, 200, 180))\n").replace("# рамка:\n","pygame.draw.rect(screen, black, (100, 60, 200, 180), 6)\n"));g.R();g.N()
    g.U(0,1,2,4,3,5,6);g.sh("d");g.R();g.K_("w4","up");g.R();g.R();g.F("code",X().replace("# твої фігури:\n","pygame.draw.rect(screen, (255, 0, 0), (50, 50, 60, 60))\npygame.draw.circle(screen, (0, 255, 120), (300, 80), 40, 6)\npygame.draw.line(screen, (255, 255, 255), (0, 280), (400, 280), 8)\n"));g.sh("e");g.R();g.sh("f");g.end("74")
