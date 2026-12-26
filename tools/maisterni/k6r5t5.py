import sys;sys.path.insert(0,"/home/claude/w")
from shot import *
with sync_playwright() as p:
    g=G(p,57,sys.argv[1]);q=g.p;C=lambda s:g.C('.ms '+s)
    def R(n,t=30000):g.vis(".ms-go");g.go(t);g.pr(n)
    def F(k,v):g.vis('.ms [data-f="%s"]'%k);q.fill('.ms [data-f="%s"]'%k,v)
    X=lambda s,n=1:[C('[data-n="%s"]'%s) for _ in range(n)]
    F("t","Урожай");X("0+",2);R(1);C('[data-k="10"]');X("0+",4);X("1+",3);X("2+",1);X("3+",8);R(1);g.shot("57a");F("t","Наш урожай 2026");R(1);g.next()
    g.put("v2","v0");g.put("v1","v1");g.put("v3","v2");g.put("v4","v3");g.put("t1","s0");g.pr(2);R(2);C('[data-dz=v0]');C('[data-dz=v1]');g.put("v1","v0");g.put("v2","v1");R(2);g.put("t1","t0");g.put("t4","t3");R(2);g.shot("57b");g.put("z1","s0");R(2);g.next()
    H=lambda a:(C('[data-u="%s"]'%a),g.busy(),g.pr(3))
    for a in "10235":H(a);a=="2" and g.shot("57c")
    g.next()
    g.vis(".ms-go");q.evaluate("""()=>{const K={'Датчик':'zb','Копія':'zg','Сума':'op','Лист':'pe','Опитування':'zb','Сортування':'op','Фото':'zg','Оголошення':'pe','Графік':'op','Зважуємо':'zb'};window.__i=setInterval(()=>{const n=[...document.querySelectorAll('.vr-k .c')].pop();if(!n||n.dataset.z)return;const k=Object.keys(K).find(k=>n.textContent.startsWith(k));if(k){n.dataset.z=1;setTimeout(()=>document.querySelector('.vr-z [data-u='+K[k]+']').click(),500)}},60)}""")
    q.click(".ms-go");q.wait_for_timeout(700);g.shot("57d");g.busy(60000);g.pr(4);g.next()
    F("n","Морквоманія");R(5);C('[data-g=a1]');C('[data-g=a2]');R(5);[C('[data-g=p5]') for _ in range(5)];C('[data-g="🍓"]');g.shot("57e");R(5)
    if not q.query_selector(".ms-next"):C('[data-g=a4]');R(5)
    g.end("57")
