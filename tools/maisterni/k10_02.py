from k10h import *
with sync_playwright() as p:
    g=T(p,2,sys.argv[1])
    g.im();g.P("Так, майже без помилок");g.good();g.im();g.P("Ні, похибка зависне");g.good();g.N()
    g.im();g.bad();g.im();g.K_("l+");g.K_("n0+");g.K_("n0+");g.good();g.im();g.N()
    g.P("Похибка скаче й не падає");g.R();g.im();g.S("lr","0.03");g.bad();g.im();g.S("lr","0.1");g.good();g.N()
    g.im();g.bad();g.im();g.V("n",100);g.V("e",100);g.good();g.N()
    g.im();g.ck();g.F("h","2");g.K_("a-Linear");g.F("l","0.05");g.bad();g.K_("a-Tanh");g.im()
    g.K_("alt");g.im();g.K_("l+");[g.K_("n0+") for _ in range(4)];[g.K_("n1+") for _ in range(4)];g.K_("tr");g.busy(30000);g.im();v=re.search(r"loss (\S+)\. ?",g.say());print(g.say());g.F("h","2");g.F("l",re.search(r"[\d]+,\d+",g.say()).group(0));g.good();g.fin()
