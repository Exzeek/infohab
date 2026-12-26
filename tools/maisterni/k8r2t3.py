import sys;sys.path.insert(0,"/home/claude/w")
from sc8 import *
with sync_playwright() as p:
    g=S8(p,94,sys.argv[1]);q=g.p
    fx=lambda t,d=0:(g.F("fx",t),d and g.K_("fd"),g.R())
    fx("8",1);fx("=B2+C2+D2");fx("=B2+C2+D2",1);g.sh("a");fx("=B2*3+C2",1);fx("=E2+E3+E4+E5+E6");fx("=SUM(E2:E6)");g.sh("b");g.N()
    fx("20");fx("=max(b2:b6)");fx("=MIN(B2:B6)");fx("=AVERAGE(B2:B8)");fx("=СРЗНАЧ(B2:B6)");g.sh("c");g.N()
    fx("=SUM(E2:E6)");fx("=B4*3+С4");fx("=B4*3+C4");g.sh("d");fx("=B2*3+C2",1);fx("=B2+C2*2",1);fx("=B2*2+C2*2",1);g.sh("e");g.end("94")
