import sys;sys.path.insert(0,"/home/claude/w")
from shot import *
with sync_playwright() as p:
    g=G(p,32,sys.argv[1]);q=g.p;C=g.C
    def R(n):g.vis(".ms-go");g.go();g.pr(n)
    def H(k,f):
        g.vis('.md-tl');g.still();b=q.locator('[data-h=%s]'%k).bounding_box();t=q.locator('.md-tl').bounding_box();x=b["x"]+22;y=t["y"]+40;X=t["x"]+t["width"]*f
        q.mouse.move(x,y);q.mouse.down();q.mouse.move((x+X)/2,y);q.mouse.move(X,y);q.mouse.up()
    R(1);g.shot("32a");H("a",.75);R(1);H("a",.5);R(1);R(1);q.fill('[data-f=fo]','20');R(1);q.fill('[data-f=fo]','5');R(1);R(1);C('[data-a=all]');g.shot("32b");R(1);C('[data-a=star]');R(1);C('[data-a=cc]');R(1);q.fill('[data-f=au]','Музика: Іван Грай');g.shot("32c");R(1);g.next()
    R(2);q.select_option('[data-f=st]','1');R(2);H("b",.3);H("a",.08);R(2);H("b",.58);H("a",.32);g.shot("32d");R(2);q.select_option('[data-f=vo]','50');R(2);g.next()
    R(3);[C('[data-n="%s"]'%n) for n in ("4-0","3-1","2-2","1-3","0-4","1-5","2-6","4-7")];R(3);q.fill('[data-f=nm]','Ранок на фермі');q.fill('[data-f=au]','Марко, 6-А');q.select_option('[data-f=li]','by');g.vis(".ms-go");q.click(".ms-go");q.wait_for_timeout(300);g.shot("32e");g.busy();g.pr(3);g.end("32")
