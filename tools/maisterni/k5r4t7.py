import sys;sys.path.insert(0,"/home/claude/w")
from shot import *
with sync_playwright() as p:
    g=G(p,23,sys.argv[1]);q=g.p;C=g.C
    def R(n,t=40000):g.vis(".ms-go");g.go(t);g.pr(n)
    A=lambda *a:[C('[data-p="%s"]'%x) for x in a]
    N=lambda v,i=0:(g.vis('.ms-scr [data-num]'),q.locator('.ms-scr [data-num]').nth(i).fill(str(v)))
    O=lambda o,i=0:q.locator('.ms-scr [data-opt=iff]').nth(i).select_option(o)
    S=lambda o,i=0:q.locator('.ms-scr [data-str=say]').nth(i).fill(o)
    def X(a):
        g.vis(".ms-go");q.click(".ms-go");q.wait_for_selector("[data-f=ask]",timeout=15000);q.fill("[data-f=ask]",a);g.shot("Mx");q.keyboard.press("Enter");g.busy()
    for v in "12 9 20 12 16 7".split():q.fill("[data-f=h]",v);R(1)
    g.shot("Ma");g.next()
    A("ask","iff","say");S("Доброго ранку!");O(">");R(2);O("<");R(2);g.shot("Mb");g.next()
    R(3);A("iff","say");O("=",1);S("Полудень!",1);C('.ms-out');A("iff","say");O(">",2);S("Добрий день!",2);R(3);g.shot("Mc");g.next()
    R(4);N(21);O("=",1);R(4);g.vis('.ms-scr > li:last-child');q.locator('.ms-scr > li:last-child > .ms-row').click(position={"x":12,"y":12});C('.ms-scr > li:last-child button[aria-label="Прибрати"]');q.locator('.ms-scr > li:last-child > .ms-row').click(position={"x":12,"y":12});A("say");S("Дзень! Час вставати!",1);R(4);g.shot("Md");g.next()
    A("iff","say");S("Мало!");N(5);C('.ms-out');A("iff","say");O(">",1);N(5,1);S("Ого!",1);X("два");g.pr(5);X("2");g.pr(5);X("9");g.pr(5);g.shot("Me");g.end("M")
