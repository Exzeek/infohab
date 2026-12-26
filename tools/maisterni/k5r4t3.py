import sys;sys.path.insert(0,"/home/claude/w")
from shot import *
with sync_playwright() as p:
    g=G(p,19,sys.argv[1]);q=g.p;C=g.C
    def R(n):g.vis(".ms-go");g.go();g.pr(n)
    A=lambda *a:[C('[data-p="%s"]'%x) for x in a]
    N=lambda v,i=0:(g.vis('[data-num]'),q.locator('[data-num]').nth(i).fill(str(v)))
    R(1);A("flag");g.shot("Ia");R(1);R(1);N(3);R(1);N(120);R(1);N(90);R(1);g.next()
    g.shot("Ib");C('[data-cat=snd]');A("sound");C('[data-cat=mot]');A("jump");C('[data-cat=looks]');A("say","next");R(2);q.select_option('[data-opt=sound]',"bell");g.shot("Ic");R(2);g.next()
    A("sound","step","say");R(3);q.select_option('[data-opt=sound]',"bell");N(90);q.fill('[data-str=say]',"Концерт о 12:00!");g.shot("Id");R(3);g.next()
    C('[data-cat=looks]');A("say","next","say");C('[data-cat=snd]');A("sound");C('[data-cat=mot]');A("jump","jump");R(4)
    q.locator('.ms-scr [data-str=say]').nth(0).fill("Вітаю, школо!");q.locator('.ms-scr [data-str=say]').nth(1).fill("Сьогодні вафлі!");R(4);g.shot("Ie");g.end("I")
