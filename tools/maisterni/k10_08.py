from k10h import *
with sync_playwright() as p:
    g=T(p,8,sys.argv[1])
    g.im();g.bad();g.K_("zai","zcrop");g.good();g.im();g.bad();g.K_("zsign");g.good();g.K_("zshot");g.im();g.good();g.N()
    g.im();g.P("Зміниться майже все число");g.U("p33");g.im();g.good();g.im();g.U("p00");g.bad();g.U("p00","p45");g.good();g.N()
    g.im();g.bad();g.im();g.S("a","o");g.bad();g.S("b","f");g.S("c","n");g.good();g.N()
    g.im();g.F("y",2021);g.bad();g.V("t",40);g.im();g.bad();g.V("t",16);g.im();g.bad();g.F("y",2019);g.good();g.N()
    g.im();g.ck();g.K_("a-так");g.F("i","C2PA Test");g.K_("b-так");g.F("w","Скриншот це новий файл без паспорта");g.bad();g.im();g.K_("b-ні");g.good();g.fin()
