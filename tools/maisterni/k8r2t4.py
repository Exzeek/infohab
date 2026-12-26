import sys;sys.path.insert(0,"/home/claude/w")
from sc8 import *
with sync_playwright() as p:
    g=S8(p,95,sys.argv[1]);q=g.p
    fx=lambda t,d=0:(g.F("fx",t),d and g.K_("fd"),g.R())
    fx("=B2/C2*100",1);fx("=B2/C2",1);g.sh("a");fx("=COUNT(A2:A6)");fx("=COUNTA(A2:A6)");g.N()
    fx('=A2&"—"&B2&"очок"',1);fx('=A2&" — "&B2&" очок"',1);fx('="Вовки попереду!"');fx('="Неймовірно! "&A2&" має вже "&B2');g.sh("b");g.N()
    fx("=LEFT(A2;3)",1);fx("=RIGHT(A2,3)",1);fx("=RIGHT(A2,2)",1);fx('=B2&" №"&C2',1);fx('=UPPER(B2)&" №"&C2',1);g.sh("c");g.end("95")
