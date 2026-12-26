import sys;sys.path.insert(0,"/home/claude/w")
from sc8 import *
with sync_playwright() as p:
    g=S8(p,64,sys.argv[1]);q=g.p
    pg=lambda x:g.c('.st-m [data-pg=%s]'%x);b=lambda i:(g.c('.st-p [data-b="%d"]'%i),q.wait_for_timeout(80),g.pr(1))
    g.c('.st-bt button');g.pr(1);g.sh("a");pg("golovna");g.K_("fix");b(1);b(0);g.c('.st-p [data-b="2"]') if False else q.locator('.st-p [data-b="2"]').click(position={"x":6,"y":6});g.pr(1)
    pg("proekty");b(1);g.K_("ph");g.sh("b");b(1);g.K_("ph");pg("komanda");b(1);pg("kontakty");b(1);g.N()
    g.F("a","кібербаза");g.R();g.F("a","shkola");g.R();g.F("a","kiberbaza-7");g.R();g.S("ac","all");g.R();g.sh("c");g.S("ed","team");g.K_("qr");g.R();g.N()
    q.evaluate("""()=>{const K={'ПК монтажу':'cab','Звіт':'bck','ПК сам':'net','Учень':'prm','Де взяти':'off','На зустрічі':'kick','Диск':'bck','Файли':'net','Хтось із':'prm'};window.__i=setInterval(()=>{const n=document.querySelector('.rl-a [data-u]:not(.ok):not(.bad)');if(!n)return;const k=Object.keys(K).find(k=>n.textContent.startsWith(k));if(!k)return;document.querySelector('.ms-task [data-k='+K[k]+']').click();n.click()},300)}""")
    g.vis(".ms-go");q.click(".ms-go");q.wait_for_timeout(1500);g.sh("d");g.busy(60000);g.pr(3);g.end("64")
