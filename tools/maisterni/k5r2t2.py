import sys;sys.path.insert(0,"/home/claude/w")
from shot import *
with sync_playwright() as p:
    g=G(p,7,sys.argv[1]);q=g.p;C=g.C
    def f(t):q.fill(".nt-u input",t);C("[data-a=go]")
    g.shot("7a");f("океани Землі скільки");g.pr(1);g.shot("7b");C("[data-d=shok]");g.pr(1);C('[aria-label="Назад"]');f("океани");C("[data-d=wiki]");g.shot("7c");C("[data-s='1']");g.pr(1);g.next()
    C("[data-g='Синій кит']");g.shot("7d");g.busy();C("[data-a=free]");C("[data-g='Кит із фонтаном']");g.pr(2);g.next()
    f("риф");g.pr(3);f("що таке риф");q.fill(".ok-tr input","коралів");g.shot("7e");C("[data-a=ok]");g.pr(3);g.next()
    f("24*60");g.pr(4);f("24*60*60");g.pr(4);g.shot("7f");g.next()
    C("[data-a=put]");g.pr(5);C("[data-a=sw]");g.shot("7g");C("[data-a=put]");g.pr(5);g.next()
    q.fill(".nt-p textarea","Зазвичай виділяють п'ять океанів: Тихий, Атлантичний, Індійський океан");C("[data-a=ok]");g.pr(6);q.fill(".nt-p textarea","Уявіть, що майже вся наша планета вкрита солоною водою, а суходолу зовсім трохи!");g.shot("7h");C("[data-a=ok]");g.pr(6);g.next()
    g.put("shok","x-fact");g.pr(7)
    for a,b in[("wiki","fact"),("foto","img"),("shuk","word"),("tr","tr")]:
        g.put(a,"x-"+b)
        if a=="foto":g.shot("7i")
    g.pr(7);g.end("7")
