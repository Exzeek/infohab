import sys;sys.path.insert(0,"/home/claude/w")
from shot import *
with sync_playwright() as p:
    g=G(p,38,sys.argv[1]);q=g.p;C=g.C
    def R(n):g.vis(".ms-go");g.go();g.pr(n)
    C('[data-p=vid]');g.busy();g.pr(1);C('[data-p=type]');q.wait_for_timeout(200);g.shot("38a");g.busy();q.fill('[data-f=t]','горох рс');g.pr(1);q.fill('[data-f=t]','горох росте швидко');g.pr(1)
    for k in ["tour","crs","cls"]:C('[data-p=%s]'%k);g.busy();g.pr(1)
    g.next()
    def sl(k,v):q.eval_on_selector('[data-r=%s]'%k,"(e,v)=>{e.value=v;e.dispatchEvent(new Event('input'))}",str(v))
    R(2);sl("l",12);sl("w",150);R(2);sl("w",100);R(2);sl("l",16);R(2);q.fill('[data-f=h]','16');C('[data-a="1"]');g.pr(2);sl("l",20);R(2);g.shot("38b");C('[data-a="1"]');g.pr(2);sl("w",200);R(2) if 0 else None
    sl("l",16);sl("w",100);R(2);sl("w",200);R(2);g.shot("38c");g.next()
    for i,k in enumerate(["s1","s2","mv","ey","fo","s3","no","sl"]):g.put(k,"t%d"%i)
    g.shot("38d");R(3);C('[data-u="1"]');C('[data-u="2"]');g.put("mv","t1");g.put("s2","t2");C('[data-u="4"]');C('[data-u="5"]');g.put("s3","t4");g.put("tv","t5");R(3);C('[data-u="5"]');g.put("fo","t5");R(3);g.next()
    q.fill('[data-f=g]','Малювати анімацію у Scratch');C('[data-c=crs]');q.fill('[data-f=m]','25');q.fill('[data-f=d]','7');q.fill('[data-f=c]','Покажу мультик класу');g.shot("38e");R(4);q.fill('[data-f=d]','4');R(4);g.shot("38f");g.end("38")
