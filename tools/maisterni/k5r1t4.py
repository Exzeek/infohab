import sys;import os;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from shot import *
scr=sys.argv[1]
with sync_playwright() as p:
    g=G(p,4,scr);q=g.p;C=g.C
    P=lambda k:C(".na-nav [data-p=%s]"%k)
    def S(n,v):
        e=q.locator('[data-s="%s"]'%n)
        if e.evaluate("e=>e.tagName")=="SELECT":e.select_option(label=v)
        else:e.evaluate("(e,v)=>{e.value=v;e.dispatchEvent(new Event('input'));e.dispatchEvent(new Event('change'))}",str(v))
    n=[0]
    def go(x=0):
        C(".ms-go");q.wait_for_timeout(80);q.wait_for_function("!document.querySelector('.ms-busy')",timeout=15000);print(g.say().replace("\n"," "));n[0]+=1;g.shot("4%s"%"abcdefghijklmnopqrstuvw"[n[0]])
    g.shot("4a");go();P("mouse");S("Основна кнопка","Права");go();g.next()
    go();P("time");S("Часовий пояс","Варшава (UTC+1)");go();S("Часовий пояс","Київ (UTC+2)");go();g.next()
    go();P("disp");S("Роздільна здатність","1366×768");go();g.next()
    P("apps");C('[data-del="Paint"]');go();C('[data-del="Космогра"]');go();C('[data-s=back]');go();g.next()
    go();P("snd");S("Браузер",30);S("Відеоурок",85);go();g.next()
    P("pers");C('[data-wall="Кіт"]');go();P("mouse");S("Рядків за оберт",8);go();g.next()
    go();P("time");S("Часовий пояс","Київ (UTC+2)");P("snd");S("Уся гучність",70);P("disp");S("Роздільна здатність","1920×1080 (рекомендовано)");P("apps");C('[data-del="Сміхобот"]');P("pers");C('[data-wall="Космос"]');go()
    print(g.info());g.next();q.wait_for_timeout(300);q.wait_for_function("!document.querySelector('.ms-busy')",timeout=15000);g.shot("4z",True);print(g.info())
