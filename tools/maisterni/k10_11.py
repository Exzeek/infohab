from k10h import *
with sync_playwright() as p:
    g=T(p,11,sys.argv[1])
    g.im();g.P("Упевнено вигадає");g.good();g.K_("dold");g.bad();g.im();g.K_("dnew");g.good();g.N()
    g.im();g.V("n",90);g.im();g.bad();g.V("n",200);g.bad();g.V("n",120);g.V("o",20);g.im();g.good();g.N()
    g.im();g.V("k",3);g.V("p",20);g.bad();g.im();g.K_("ms");g.V("p",10);g.bad();g.V("p",50);g.good();g.N()
    g.im();g.K_("pq");g.bad();g.K_("pf","pv");g.im();g.bad();g.K_("pv","pl","pr","pm");g.im();g.good();g.N()
    g.im();g.U("s0");g.bad();g.U("s2");g.good();g.U("s1");g.good();g.U("s2");g.bad();g.U("s1");g.good();g.fin()
