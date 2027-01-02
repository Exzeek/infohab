from k10h import *
with sync_playwright() as p:
    g=T(p,4,sys.argv[1])
    g.im();g.R();g.K_("zr");g.bad();g.im();g.F("c","Друга відповідь конкретна, три книжки таблицею");g.good();g.N()
    g.im();g.K_("zr");g.bad();g.im();g.F("j",'[{"title":"Дюна","author":"Ф. Герберт","year":1965},{"title":"Марсіянин","author":"Е. Вейр","year":2011},]');g.bad();g.F("j",'[{"title":"Дюна","author":"Ф. Герберт","year":1965},{"title":"Марсіянин","author":"Енді Вейр","year":2011},{"title":"451° за Фаренгейтом","author":"Рей Бредбері","year":1953}]');g.good();g.N()
    g.im();g.K_("zr");[g.S("m%d"%i,v) for i,v in enumerate("−+−+−")];g.bad();g.F("pc",80);g.im();g.good();g.N()
    g.im();g.K_("zr");g.K_("vh");g.bad();g.im();g.K_("vf");g.F("d","каталог бібліотеки");g.good();g.fin()
