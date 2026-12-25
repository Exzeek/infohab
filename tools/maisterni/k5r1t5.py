import sys;import os;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from shot import *
scr=sys.argv[1]
with sync_playwright() as p:
    g=G(p,5,scr);q=g.p;C=g.C;T=scr in("tel","mal","plan")
    def say(k=""):q.wait_for_timeout(60);print(k,g.say().replace("\n"," "))
    def k(a):
        if T:C("[data-k=%s]"%a)
        else:q.keyboard.press({"copy":"Control+c","cut":"Control+x","paste":"Control+v","del":"Delete","ren":"F2","ok":"Enter"}[a])
    t=lambda i:C('.ch-t[data-i="%d"]'%i)
    g.shot("5a");t(1);k("copy");k("paste");k("paste");say();t(1);k("cut");t(4);k("paste");say();t(1);k("del");say();g.shot("5b")
    t(0);k("ren");q.wait_for_timeout(80);q.fill(".ch-t input","Чемпіони");g.shot("5c");q.keyboard.press("Enter");t(1);k("copy");k("paste");say();g.next()
    q.wait_for_timeout(500);g.shot("5d");C('.ch-tm button:has-text("Paint")');C("[data-a=end]");say();C('.ch-tm button:has-text("Не від")');C("[data-a=end]");q.wait_for_function("!document.querySelector('.ms-busy')");
    for _ in(1,2):
        C('.ch-tm button:has-text("Не від")');C("[data-a=end]");q.wait_for_timeout(100);g.shot("5e");q.wait_for_function("!document.querySelector('.ms-busy')");q.wait_for_timeout(100)
    say();g.next()
    for i in range(8):
        t_=q.inner_text(".ch-q")
        if i in(0,3):g.shot("5f%d"%i)
        O=lambda x:C('[data-o="%s"]'%x)
        if "пищить" in t_:
            O("Блок живлення");say();O("Оперативна пам'ять")
        elif "Гра" in t_:g.shot("5g");C(".pk-w .m")
        elif "Старт" in t_:O("Відновити")
        elif "тихіше" in t_:q.locator(".ch-ar input").evaluate("e=>{e.value=30;e.dispatchEvent(new Event('input'));e.dispatchEvent(new Event('change'))}")
        elif "точка" in t_:q.fill(".ch-ar input","Піксель");C("[data-a=ok]")
        elif "байтів" in t_:q.fill(".ch-ar input","1024");C("[data-a=ok]")
        elif "Перерва" in t_:C(".pk-bar .st");g.shot("5h");C('[data-m="Сон"]')
        else:O("Лише читання")
        q.wait_for_timeout(100);print(i,g.say().replace("\n"," "));q.wait_for_function("!document.querySelector('.ms-busy')");q.wait_for_timeout(80)
    g.shot("5i");g.next();q.wait_for_timeout(200);C(".ch-us");q.wait_for_timeout(500);say();g.shot("5j");q.wait_for_timeout(700)
    q.wait_for_function("document.querySelector('.ch-dv').innerText.includes('Скопійовано')");C("[data-d=usb]");C("[data-a=ej]");q.wait_for_function("document.querySelector('.pk-w').innerText.includes('можна вийняти')");g.shot("5k");C(".ch-us");q.wait_for_function("!document.querySelector('.ms-busy')");say()
    print(g.info());g.next();q.wait_for_timeout(300);q.wait_for_function("!document.querySelector('.ms-busy')",timeout=15000);g.shot("5z",True);print(g.info())
