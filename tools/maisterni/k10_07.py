from k10h import *
with sync_playwright() as p:
    g=T(p,7,sys.argv[1])
    g.im();g.U("n0");g.bad();g.U("n1","n2","n3");g.im();g.good();g.U("n2");g.bad();g.U("n5");g.good();g.N()
    g.im();g.K_("ee","ed");g.bad();g.K_("ee");g.bad();g.im();g.K_("ea","ed","eb");g.good();g.N()
    g.im();g.K_("ob");g.bad();g.im();g.K_("oa");g.bad();g.K_("oc");g.R();g.im();g.K_("oe");g.bad();g.K_("od");g.R();g.F("w","Клас, сьогодні був дуже дивний день у нас");g.bad();g.F("w","Клас, це шахраї з підробленим голосом. Не переказуйте гроші, передзвоніть!");g.im();g.good();g.N()
    g.im();g.V("w",100);g.im();g.U("zd","zb");g.bad();g.U("zb","zv","zp");g.im();g.good();g.N()
    g.im();g.bad();g.im();g.V("c",30);g.V("d",20);g.good();g.fin()
