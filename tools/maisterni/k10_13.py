from k10h import *
with sync_playwright() as p:
    g=T(p,13,sys.argv[1])
    g.im();g.bad();g.U("d3");g.im();g.V("n",30);g.bad();g.K_("mm");g.V("n",40);g.good();g.N()
    FD="=SUM(B2:B6)|=AVERAGE(B2:B6)|=MAX(B2:B6)|=(B7-B5)/4|=MEDIAN(B2:B6)".split("|")
    g.im();g.fx("275");g.bad();g.im()
    for q in FD:g.fx(q);g.good()
    g.N()
    g.im();g.K_("gd","v2");g.im();g.bad();g.K_("gt","v0");g.im();g.good();g.N()
    g.im();g.V("a",50);g.im();g.bad();g.V("a",0);g.good();g.F("p",104);g.bad();g.F("p",4);g.im();g.good();g.N()
    g.im();g.bad();g.im();g.K_("wb");g.V("n",150);g.bad();g.im();g.K_("wr");g.good();g.fin()
