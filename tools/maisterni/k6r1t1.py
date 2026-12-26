import sys;sys.path.insert(0,"/home/claude/w")
from shot import *
with sync_playwright() as p:
    g=G(p,30,sys.argv[1]);q=g.p;C=g.C
    def R(n):g.vis(".ms-go");g.go();g.pr(n)
    O=lambda i,t=None,v=None:(C('.dz-m [data-o=%s]'%i),t and C('.dz-b [data-t=%s]'%t),v and C('.dz-po [data-v="%s"]'%v))
    def ed(i,t):O(i,"ed");q.fill('[data-f=ed]',t);C('[data-v=ok]')
    R(1);ed("a","Мікроферма «Класний Врожай»");R(1);ed("b","Автори: 6-А клас");R(1);g.shot("30a");O("a","font","u");O("b","font","n");g.shot("30b");R(1)
    if not q.query_selector(".ms-next"):O("a","minus");O("a","minus");g.shot("30b");R(1)
    g.next();R(2);g.shot("30c")
    cat=q.evaluate("()=>[...document.querySelectorAll('.pz-g [data-s]')].findIndex(b=>/кіт/.test(b.getAttribute('aria-label')))");C('.pz-g [data-s="%d"]'%cat);C('.dz-b [data-t=del]')
    K=["Титульний","Що це таке","Як вирощуємо","Урожай","Запрошення"]
    for i,k in enumerate(K):
        for _ in range(6):
            L=q.evaluate("()=>[...document.querySelectorAll('.pz-g [data-s]')].map(b=>b.getAttribute('aria-label').split(': ')[1])");j=L.index(k)
            if j==i:break
            if not q.query_selector('.pz-g .on[aria-label$="%s"]'%k):C('.pz-g [data-s="%d"]'%j)
            C('.dz-b [data-t=lt]')
        if i==1:R(2)
    g.shot("30d");R(2);g.next()
    R(3);[O(i,"note") for i in ("l2","l4","l6")];g.shot("30e");R(3);O("p","prop");R(3);g.shot("30f");g.next()
    R(4);ed("a","Чому кіт муркоче");ed("b","Марійка, 6-Б");C('[data-a=Т3]');C('.pz-t [data-s="1"]');ed("a","Це приємно й корисно");ed("b","Муркотіння заспокоює і кота, і людину");C('[data-a=Ф2]');g.shot("30g");R(4);C('.pz-t [data-s="2"]');ed("a","Погладь свого кота");ed("b","А ваш кіт муркоче?");R(4);g.shot("30h")
    g.end("30")
