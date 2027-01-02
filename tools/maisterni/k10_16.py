from k10h import *
with sync_playwright() as p:
    g=T(p,16,sys.argv[1])
    g.im();g.F("w","Ось ваш застосунок: він дуже гарний і робить усе, що ви просили, користуйтеся на здоров'я!");g.bad();g.K_("zr");g.good();g.N()
    g.im()
    for i in range(4):
        g.K_("t%d"%i);g.p.wait_for_timeout(500);g.S("v%d"%i,"y")
    g.im();g.bad();g.S("v2","n");g.S("v3","n");g.im();g.good();g.N()
    g.im();g.F("i","порожній список");g.F("o","повідомлення");g.F("g","нічого немає");g.F("w","<!doctype html><html><body><textarea></textarea><button>Створити</button><script>document.querySelector('button').onclick=()=>{}</script></body></html>");g.bad();g.im();g.K_("zr");g.good();g.N()
    g.im();g.bad();g.im();g.r("innerHTML","textContent");g.good();g.im();g.F("n",3);g.bad();g.F("n",0);g.good();g.N()
    g.im();g.F("n","Команди за мить");g.F("a","Ділить клас на команди");g.K_("pn");g.bad();g.im();g.K_("py");g.good();g.fin()
