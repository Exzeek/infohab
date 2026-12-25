import sys;sys.path.insert(0,"/home/claude/w")
from shot import *
with sync_playwright() as p:
    g=G(p,13,sys.argv[1]);q=g.p;C=g.C
    def R(n):g.vis(".ms-go");g.go();g.pr(n)
    m=lambda c:C('[data-m="%s"]'%c)
    t=lambda n:C('[data-tab="%s"]'%n)
    g.shot("Da");C('[data-w="p:4"]');m("sub");R(1);C('[data-w="p:4"]');m("sup");g.shot("Db");R(1);C('[data-w="p:3"]');m("sub");R(1);C('[data-w="p:0"]');t("Шрифт…");m("ucol-#e03131");R(1);g.next()
    C("[data-b=h]");m("caps");m("spp");R(2)
    C("[data-b=h]")
    for _ in range(14):
        x=q.inner_text(".gz-r");import re;n=re.findall(r"\d+",x)
        if n and int(n[0])>=84:break
        m("spp")
    print(q.inner_text(".gz-r"));g.shot("Dc");R(2);g.next()
    m("brd");C("[data-l=double]");C('[data-c="#1864ab"]');C("[data-s=top]");C("[data-s=left]");g.shot("Dd");C("[data-a=ok]");R(3);m("brd");C("[data-s=left]");C("[data-s=bottom]");C("[data-a=ok]");R(3)
    m("brd");C("[data-l=dashed]");C('[data-c="#e03131"]')
    for s in "top left right bottom".split():C("[data-s=%s]"%s)
    C("[data-a=ok]");R(3);g.shot("De");g.next()
    C("[data-b=a]");m("shift");C("[data-b=b]");m("ind");m("al-j");R(4);g.shot("Df");C("[data-b=b]");m("aft");C("[data-b=c]");m("hang");R(4);g.shot("Dg");g.end("D")
