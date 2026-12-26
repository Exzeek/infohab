import sys;sys.path.insert(0,"/home/claude/w")
from shot import *
with sync_playwright() as p:
    g=G(p,29,sys.argv[1]);q=g.p;C=g.C
    def R(n):g.vis(".ms-go");g.go();g.pr(n)
    O=lambda i,t=None,v=None:(C('[data-o=%s]'%i),t and C('[data-t=%s]'%t),v and C('.dz-po [data-v="%s"]'%v))
    def ed(i,t):O(i,"ed");q.fill('[data-f=ed]',t);C('[data-v=ok]')
    def to(i,x,y):
        g.vis('.dz-p');g.still();b=q.locator('[data-o=%s]'%i).bounding_box();P=q.locator('.dz-p').bounding_box();a=b["x"]+min(18,b["width"]/2);c=b["y"]+min(12,b["height"]/2)
        X=P["x"]+P["width"]*x/100+a-b["x"];Y=P["y"]+P["height"]*y/100+c-b["y"]
        q.mouse.move(a,c);q.mouse.down();q.mouse.move((a+X)/2,(c+Y)/2,steps=2);q.mouse.move(X,Y,steps=3);q.mouse.up()
    R(1);C('[data-t=col]');C('.dz-po [data-v="#ffffff"]');g.shot("Sa");R(1);R(1);C('[data-t=fx]');g.shot("Sb");C('.dz-po [data-v=ou]');R(1);R(1);to("a",14,72);g.shot("Sc");print(q.evaluate("()=>{const p=document.querySelector(\".dz-p\").getBoundingClientRect(),n=document.querySelector(\"[data-o=a]\"),r=n.getBoundingClientRect();return [n.style.left,n.style.top,n.style.width,(r.bottom-p.top)/p.height,(r.right-p.left)/p.width]}"));R(1);g.next()
    g.put("s1","m")
    for a in ("s1","s2","n1","n2","m1","m2"):g.put(a,a[0])
    g.pr(2);g.shot("Sd");g.next()
    R(3);O("t2","font","n");O("t3","font","n");g.shot("Se");R(3);R(3);q.select_option('[data-f=fm]','BMP');R(3);q.select_option('[data-f=fm]','PNG');R(3);C('[data-c=kit]');R(3);C('[data-c=klas]');g.shot("Sf");R(3);ed("t1","Запрошуємо!");R(3);g.shot("Sg");g.next()
    R(4);g.shot("Sh");to("p",57,42);to("c",7,48);to("b",6,30);to("a",6,6);to("d",6,66);g.shot("Si");R(4)
    if not q.query_selector(".ms-next"):print([q.evaluate("i=>{const p=document.querySelector('.dz-p').getBoundingClientRect(),r=document.querySelector('[data-o='+i+']').getBoundingClientRect();return [(r.left-p.left)/p.width*100,(r.top-p.top)/p.height*100]}",i) for i in "abcdp"])
    g.next()
    R(5);ed("b","Бабусю, на свято класу");ed("c","28 травня, 13:00");ed("d","Чекаю тебе, буде весело!");C('[data-a=kvity]');R(5);g.shot("Sj")
    if q.query_selector(".ms-next"):pass
    else:C('[data-a=m1]');[O(i,"fx","pl") for i in "abcd"];R(5)
    g.shot("Sk");g.end("S")
