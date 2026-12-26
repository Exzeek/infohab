import sys;sys.path.insert(0,"/home/claude/w")
from sc8 import *
with sync_playwright() as p:
    g=S8(p,76,sys.argv[1]);q=g.p
    X=lambda:q.input_value('.ms [data-f=code]')
    def n(i,v):g.c('.pyN [data-n="%d"]'%i);g.V("num",v)
    P=lambda t:g.c('.ms-pred .chip:text-is("%s")'%t)
    g.R();n(1,6);g.R();n(0,5);n(1,20);n(2,5);g.R();n(1,21);g.sh("a");g.R();P("5");g.R();g.sh("b");g.N()
    g.R();g.F("code",X().replace("pygame.draw.line(screen, (0, 255, 120), (20, 30), (380, 30), 2)","for i in range(6):\n    pygame.draw.line(screen, (0, 255, 120), (20, 30 + i * 45), (380, 30 + i * 45), 2)"));g.R();g.N()
    x=X();g.F("code",x.replace("___","0, 400, 50"));g.R();g.sh("c");g.F("code",x.replace("___","0, 401, 50"));g.R();g.N()
    g.U(0,1,2,3,4,5);g.R();g.sh("d");g.N()
    x=X();g.F("code",x.replace("___","180"));g.R();g.F("code",x.replace("___","x1 + r1 + r2"));g.R();g.R();g.F("code",X().replace("range(5)","range(16)").replace("i * 50","i * 15").replace("i * 60 + 80","i * 25"));g.R();g.sh("e");g.end("76")
