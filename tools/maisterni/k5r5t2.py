import sys;sys.path.insert(0,"/home/claude/w")
from shot import *
with sync_playwright() as p:
    g=G(p,26,sys.argv[1],1);q=g.p;C=g.C
    def R(n):g.vis(".ms-go");g.go();g.pr(n)
    O=lambda i,t=None,v=None:(C('[data-o=%s]'%i),t and C('[data-t=%s]'%t),v and C('.dz-po [data-v="%s"]'%v))
    def ed(i,t):O(i,"ed");q.fill('[data-f=ed]',t);C('[data-v=ok]')
    def mv(i,dx,dy):
        g.vis('[data-o=%s]'%i);b=q.locator('[data-o=%s]'%i).bounding_box();P=q.locator('.dz-p').bounding_box();x=b["x"]+min(20,b["width"]/2);y=b["y"]+b["height"]/2
        q.mouse.move(x,y);q.mouse.down();q.mouse.move(x+P["width"]*dx/200,y+P["height"]*dy/200,steps=3);q.mouse.move(x+P["width"]*dx/100,y+P["height"]*dy/100,steps=3);q.mouse.up()
    C('.pt-g button >> nth=0');g.pr(1);g.shot("Pa");q.fill('[data-f=q]','ярмарок');C('.pt-g button >> nth=1');g.pr(1);q.select_option('[data-f=l]','uk');g.shot("Pb");C('.pt-g button >> nth=0');g.pr(1);g.next()
    O("pr","del");R(2);g.shot("Pc");O("f7","del");O("dr","del");O("ad","del");R(2);g.shot("Pd");g.next()
    R(3);O("ti");[C('[data-t=plus]') for _ in range(8)];O("ti","col","#c2255c");R(3);g.shot("Pe");O("da","col","#18202f");R(3);O("ti","font","u");O("da","font","n");O("pl","font","n");R(3);g.shot("Pf");g.next()
    O("k1","col","#e03131");R(4);O("k2","col","#c2255c");g.shot("Pg");R(4);ed("da","26 травня, 12:00");R(4);C('[data-a=t]');C('[data-t=ed]');q.fill('[data-f=ed]',"Приходь, буде смачно!");C('[data-v=ok]');R(4);g.shot("Ph")
    if not q.query_selector(".ms-next"):mv("n1",0,8);C('[data-t=minus]');g.shot("Ph");R(4)
    g.next()
    R(5);ed("ti","Кіно просто неба");ed("da","5 червня, 21:00");ed("pl","Шкільний стадіон");ed("ca","Бери плед і приходь!");C('[data-a=kontsert]');C('[data-a="6"]');R(5);g.shot("Pi")
    for i in ("ti","da","pl","ca"):O(i,"col","#ffffff")
    C('[data-a=prapor]');g.shot("Pj");C('[data-t=del]');R(5)
    if not q.query_selector(".ms-next"):O("ti","minus");O("da");mv("da",0,8);mv("pl",0,8);g.shot("Pj");R(5)
    g.shot("Pk");g.end("P")
