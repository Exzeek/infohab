import sys;sys.path.insert(0,"/home/claude/w")
from sc8 import *
with sync_playwright() as p:
    g=S8(p,97,sys.argv[1]);q=g.p
    fx=lambda t,d=0:(g.F("fx",t),d and g.K_("fd"),g.R())
    fx("=B2*F1",1);g.sh("a");fx("=B2*25",1);fx("=B2*$F$1",1);fx("=B2/B6",1);fx("=B2/$B$6",1);g.sh("b");g.N()
    fx('=IF(B2>B6;"Дорожчий";"Дешевший")',1);fx('=IF(B2>$B$6;"Дорожчий";"Дешевший")',1);g.N()
    fx("=A2*B1",1);fx("=$A2*B1",1);g.sh("c");fx("=$A2*B$1",1);g.sh("d");g.end("97")
