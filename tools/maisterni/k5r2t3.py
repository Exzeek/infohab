import sys;sys.path.insert(0,"/home/claude/w")
from shot import *
with sync_playwright() as p:
    g=G(p,8,sys.argv[1]);q=g.p;C=g.C
    def F(k,t):q.fill('[data-f="%s"]'%k,t)
    def R(n):g.vis(".ms-go");g.go();g.pr(n)
    g.shot("8a");F("addr","biblioteka.shkola");R(1);F("addr","bibloteka@shkola.ua");R(1);F("addr","biblioteka@shkola.ua");R(1);F("sub","Продовження книжки");F("body","Продовжіть книжку");R(1);g.shot("8b");F("body","Добрий день! Продовжіть, будь ласка, мою книжку ще на тиждень.");R(1);g.shot("8c");g.next()
    R(2);C('[data-c="old"]');R(2);C('[data-c="old"]');C('[data-c="new"]');R(2);C('[data-c="vid"]');R(2);g.shot("8d");C('[data-c="vid"]');C('[data-c="link"]');R(2);g.next()
    C('[data-w="0"]');R(3);C('[data-w="0"]')
    W="Добрий день! Наш клас довго готувався, і ось нарешті: у п'ятницю о 14:00 концерт у спортзалі. Буде весело, приходьте всією родиною!".split(" ")
    for w in ["п'ятницю","14:00","спортзалі."]:C('[data-w="%d"]'%W.index(w))
    R(3);g.shot("8e");g.next()
    def Z(*a):
        for i,z in a:g.put(i,z)
    g.shot("8f");Z(("coach","cc"),("dir","to"));R(4);g.shot("8g");Z();C('.ph-r button >> nth=0');C('.ph-r button >> nth=0');Z(("coach","to"),("dir","cc"));R(4)
    Z(("m1","to"),("m2","to"),("m3","to"));R(4);g.shot("8h")
    for _ in range(3):C('.ph-r button >> nth=0')
    Z(("m1","bcc"),("m2","bcc"),("m3","bcc"));R(4);Z(("mar","to"),("and","to"));R(4);g.next()
    F("ans","Так, візьму з сиром");C('[data-c="all"]');R(5);g.shot("8i");C('[data-c="one"]');R(5);F("ans","Я за четвер");C('[data-c="all"]');R(5);g.next()
    C('[data-l="pie"]');g.pr(6);C('[data-l="bus"]');F("note","Привіт! Ось розклад");C('[data-c="mar"]');g.shot("8j");R(6);C('[data-a="ps"]');R(6);g.next()
    C('[data-c="mar"]');C('[data-c="coach"]');F("sub","День народження");F("body","Привіт! Приходьте до мене на піцу і настільні ігри.");R(7);F("body","Привіт! Приходьте у суботу о 15:00 до мене на піцу й настільні ігри.");C('[data-c="🎂"]');R(7);g.shot("8k");g.end("8")
