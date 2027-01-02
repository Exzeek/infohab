from k10h import *
with sync_playwright() as p:
    g=T(p,1,sys.argv[1])
    g.K_("x0");g.bad();g.im();g.K_("x2");g.good();g.im();g.K_("x0","x1","x2");g.good();g.K_("x1");g.good();g.N()
    g.im();g.bad();g.im();g.V("w0",2);g.V("w1",-4);g.V("w2",2);g.V("b",-1);g.good();g.N()
    g.im();g.P("Похибка вибухне");g.R();g.im();g.S("lr","0.02");g.bad();g.im();g.S("lr","0.2");g.good();g.N()
    g.im();g.F("fx","=B2*C2+B3*C3");g.bad();g.F("fx","=B2*C2+B3*C3+B4*C4+B5*C5");g.good();g.im();g.F("fx","=IF(C6>0;1;0)");g.good();g.N()
    g.im();g.bad();[g.K_("v+") for _ in range(3)];g.good();g.fin()
