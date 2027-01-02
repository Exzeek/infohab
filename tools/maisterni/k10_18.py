from k10h import *
with sync_playwright() as p:
    g=T(p,18,sys.argv[1])
    g.im();g.bad();g.K_("up1");g.bad();g.im();g.F("w2","принтер");g.bad();g.K_("add");g.F("w3","субот");g.im();g.good();g.N()
    g.im();g.bad();g.r("def reply(text):\n","def reply(text):\n    text = text.lower()\n");g.im();g.good();g.r('14:00–18:00"\n','14:00–18:00"\n    return "Не знаю, є /help"\n');g.good();g.bad();g.r('    return "Не знаю','    elif "кава" in text:\n        return "Їдальня до 15:00"\n    return "Не знаю');g.r('print(','print(reply("кава"))\nprint(');g.im();g.good();g.N()
    g.im()
    for q in ["Розклад?","КАВА!","анекдот"]:
        g.F("q",q);g.K_("send")
    g.im();g.good();g.N()
    g.im();g.bad();g.im();g.r('stan["krok"]','stan[user]','stan.get("krok")','stan.get(user)','stan["krok"]','stan[user]');g.good();g.N()
    g.im();g.K_("alt");g.F("a","Хакатон 12 грудня");g.F("b","привіт");g.F("w","потрібен токен і програма");g.bad();g.im();g.F("b","Напиши /help");g.good();g.fin()
