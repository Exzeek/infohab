import sys;sys.path.insert(0,"/home/claude/w")
from sc8 import *
with sync_playwright() as p:
    g=S8(p,61,sys.argv[1]);q=g.p
    g.R();q.evaluate("""()=>{const c=i=>document.querySelector('.n7-g [data-l="'+i+'"]').dispatchEvent(new MouseEvent('click',{bubbles:true}));c(0);document.querySelector('.ms-go').click();[2,4,5].forEach(c)}""");q.wait_for_timeout(500);g.sh("a");g.busy(30000);g.pr(1);g.N()
    g.R();W=["2100","2200","0022"]
    for i in range(3):
        for j in range(4):
            for _ in range(2-int(W[i][j])):g.U("%d%d"%(i,j))
        g.R()
        if i==0:g.sh("b")
    g.N()
    g.R();g.K_("co","ge","mi","sm","ca");g.sh("c");g.R();g.K_("ca");g.R();g.K_("ph","ca","co","sm");g.R();g.N()
    b=lambda *a:g.B(*['[data-k=%s]'%x for x in a]);b("pay","res");q.wait_for_timeout(1700);b("net","wip","chk","wip");g.sh("d");b("pwd","res");g.sh("e");b("pwd");g.end("61")
