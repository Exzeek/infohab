from k10h import *
with sync_playwright() as p:
    g=T(p,5,sys.argv[1]);W=[0,1,2,3,2,3,0,1]
    g.im()
    for i,z in enumerate(W):g.put(i,"z%d"%(2 if i==3 else z))
    g.im();g.bad();g.im();g.put(3,"z3");g.good();g.N()
    g.im();g.bad();g.V("n0",50);g.V("n1",50);g.V("n2",50);g.im();g.good();g.N()
    g.im();g.R();g.im();g.U("t0");g.bad();g.U("t0","t1","t3","t5","t7","t9","t11") if 0 else None
    for i in range(12):
        want=i in(0,1,4,5,8,9);l=g.p.locator('.ms [data-u="t%d"]'%i)
        if ("іспит" in l.get_attribute("aria-label"))!=want:g.U("t%d"%i)
    g.im();g.good();g.N()
    g.im();g.F("pc",23);g.bad();g.F("pc",77);g.good();g.U("c21");g.bad();g.U("c10");g.im();g.good();g.K_("pa","pc");g.bad();g.K_("pc","pb");g.good();g.N()
    g.im();g.bad();g.V("t",65);g.good();g.fin()
