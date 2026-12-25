import sys;import os;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from shot import *
scr=sys.argv[1]
with sync_playwright() as p:
    g=G(p,3,scr);q=g.p;C=g.C;T=scr in("tel","mal","plan")
    F=lambda n:'.fy-f[data-n="%s"]'%n;A=lambda a:'.fy-b [data-a=%s]'%a;L=lambda t:'.fy-l button:has-text("%s")'%t
    def nm(t):q.fill(".fy-rn input",t);C(".fy-rn [data-a=ok]")
    def dbl(n):C(F(n));C(F(n)) if 0 else q.locator(F(n)).first.click()
    def say(k):q.wait_for_timeout(60);print(k,g.say().replace("\n"," "))
    def pred(i=None):q.wait_for_timeout(50);g.vis(".ms-po button");C('.ms-po button:has-text("%s")'%i)
    g.shot("3a");C(A("new"));g.shot("3b");nm("Новини");say(1);C(F("Новини"));C(A("ren"));nm("Газета");say(1);g.next()
    C(A("new"));nm("Фото");say(2);g.drag(F("Фото"),F("Газета"));q.wait_for_timeout(300);say(2);g.shot("3c");g.next()
    C(F("план.docx"));C(A("copy"));say(3);pred("Два");g.shot("3d");g.drag(F("план.docx"),L("Газета"));q.wait_for_timeout(1800);say(3)
    C(F("план.docx"));C(A("copy"));C(L("Газета"));C(A("paste"));say(3);g.shot("3e");g.next()
    pred("Копія");g.drag(F("море.jpg"),L("Фото"));q.wait_for_timeout(400);say(4);g.shot("3f");g.next()
    dbl("Новий документ (7).txt") ;q.wait_for_timeout(100);g.shot("3g");C(".pk-w .x");C(F("Новий документ (7).txt"));C(A("ren"));nm("аааа");say(5);C(F("аааа.txt"));C(A("ren"));nm("Питання кухарю");say(5);g.next()
    C(F("Газета"));C(A("send"));g.shot("3h");C("[data-m=lnk]");q.wait_for_timeout(900);say(6);pred("Лишиться");g.shot("3i");C(".fy-f:has-text('ярлик')");C(A("del"));q.wait_for_timeout(900);say(6);g.next()
    C(F("Газета"));C(A("send"));C("[data-m=usb]");say(7);g.shot("3j");C(A("send"));C("[data-m=zip]");say(7);C(F("Газета.zip"));C(A("send"));C("[data-m=usb]");q.wait_for_timeout(1300);say(7);g.shot("3k");g.next()
    C(L("Кошик"));C(A("empty"));q.wait_for_timeout(1500);say(8);C(L("Кошик"));C(F("стаття.docx"));C(A("back"));say(8);C(A("empty"));say(8);g.shot("3l");g.next()
    def mk(n):C(L("Робочий стіл"));C(A("new"));nm(n)
    mk("Звук");mk("Картинки");mk("Тексти");g.shot("3m");C(L("Робочий стіл"))
    for f,d in[("море.jpg","Картинки"),("команда.jpg","Картинки"),("логотип.png","Картинки"),("гімн.mp3","Звук"),("інтерв'ю.mp3","Звук"),("стаття.docx","Тексти")]:g.drag(F(f),L(d));q.wait_for_timeout(200)
    C(".ms-go");say(9);g.drag(F("кросворд.docx"),L("Тексти"));q.wait_for_timeout(250);C(".ms-go");q.wait_for_timeout(300);g.shot("3n");q.wait_for_function("!document.querySelector('.ms-busy')");say(9);g.shot("3o");print(g.info());g.next();q.wait_for_timeout(400);q.wait_for_function("!document.querySelector('.ms-busy')");g.shot("3z",True);print(g.info())
