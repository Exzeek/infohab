from k10h import *
with sync_playwright() as p:
    g=T(p,19,sys.argv[1])
    g.im();g.K_("bu","bn");g.bad();g.im();g.K_("bn","bl");g.bad();g.K_("bl","br","bz","bl");g.im();g.good();g.N()
    g.im();g.bad();g.im();g.K_("tp","ta","td","tr","tz","tl");g.bad();g.K_("ts");g.good();g.N()
    g.im()
    for i in range(5):g.S("h%d"%i,"h")
    g.bad();g.im();g.S("h0","a");g.S("h1","a");g.S("h2","a");g.S("h3","a");g.bad();g.S("h3","h");g.good();g.N()
    g.im();g.bad();g.im();g.r('    # тут: якщо krok дорівнює 3, den стає "пт"','    if krok == 3:\n        den = "пт"');g.good();g.bad();g.r("1000","5");g.bad();g.r("Зупиняюся","Кличу Ніку");g.im();g.good();g.N()
    g.im();g.U("j3");g.bad();g.U("j4");g.im();g.good();g.K_("rv");g.bad();g.K_("rd");g.im();g.good();g.fin()
