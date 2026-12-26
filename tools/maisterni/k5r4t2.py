import sys;sys.path.insert(0,"/home/claude/w")
from shot import *
with sync_playwright() as p:
    g=G(p,18,sys.argv[1]);q=g.p;C=g.C
    def R(n):g.vis(".ms-go");g.go();g.pr(n)
    A=lambda *a:[C('[data-p="%s"]'%x) for x in a]
    def X(ans):
        g.vis(".ms-go");q.click(".ms-go")
        for a in ans:q.wait_for_selector("[data-f=ask]",timeout=15000);q.fill("[data-f=ask]",a);q.keyboard.press("Enter")
        g.busy();
    g.shot("Ha");A("cut","wash","bowl","juice","cold");R(1);q.locator('.ms-scr .ms-tl button[aria-label="Нижче"]').first.click();g.shot("Hb");R(1);g.next()
    for i,k in enumerate("ov re re di pa ov".split()):g.put(k,"n%d"%i)
    g.shot("Hc");R(2);g.put("pa","n1");R(2);g.next()
    C('.ms-po button >> nth=1');q.select_option("[data-f=no]","sug");R(3);g.shot("Hd");q.select_option("[data-f=yes]","cold");R(3);g.next()
    A("say");R(4);A("ask");X(["Марта"]);g.pr(4);A("sayans");X(["Марта"]);g.pr(4);g.next()
    g.shot("He");C('[data-cat=sen]');A("ask");C('[data-cat=looks]');A("sayans","say","next");C('[data-cat=snd]');A("sound");X(["Піца"]);g.pr(5);g.shot("Hf");g.end("H")
