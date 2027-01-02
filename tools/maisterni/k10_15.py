from k10h import *
with sync_playwright() as p:
    g=T(p,15,sys.argv[1])
    g.p.wait_for_timeout(500);g.im();g.bad();g.S("r","4");g.bad();g.S("e","1");g.bad();g.p.wait_for_timeout(500);g.im();g.S("t","1");g.good();g.N()
    g.im();g.bad();g.V("n",9);g.good();g.im();g.V("n",0);g.good();g.V("n",8);g.K_("wt");g.good();g.N()
    g.im();g.bad();g.im();g.r("Math.floor","Math.ceil");g.good();g.bad();g.r("innerHTML","textContent");g.good();g.bad();g.r("const k","if (imena.length < 3 return 'мало';\n  const k");g.bad();g.r("3 return","3) return");g.im();g.good();g.N()
    g.im();g.U("v3");g.K_("chk");g.U("v5");g.K_("chk");g.im();g.R();g.U("v3");g.K_("chk");g.U("v5");g.K_("chk");g.U("v4");g.K_("chk");g.im();g.good();g.N()
    g.im();g.F("p","Створи застосунок для тренування таблиці множення з полем і кнопкою, щоб було красиво і зручно");g.bad();g.im();g.F("p","Створи одну HTML-сторінку в одному файлі: поле і кнопка, 10 прикладів на множення. Якщо поле порожнє, показати підказку. Тест: 7x8 має дати 56.");g.good();g.fin()
