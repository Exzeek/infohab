#!/usr/bin/env python3
"""Хвиля 2 «25 бібліотек»: додає ФізЛаб і ГраЛаб у каталог (index.html, TOPICS). Ідемпотентно:
спершу прибирає попередні записи цих середовищ, потім вставляє знову. Запускати вручну, потім tools/rebuild.sh."""
import os, re
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
P = os.path.join(R, "index.html"); s = open(P, encoding="utf-8").read()
def env(slug, key, label): return '{kind:"Середовище",label:"%s",url:"seredovyshcha/%s/?set=%s",who:"s"}' % (label, slug, key)
T = [
 (5, 4, "ГраМайстерня: катапульта", "Програма для катапульти: кут, сила, повторення. Справжня фізика польоту й журнал недольотів", [("fizlab", "f1", "Постріл у ціль"), ("fizlab", "f2", "Повторення: серія пострілів")]),
 (6, 4, "ГраМайстерня: автоприціл", "Повторення з умовами «якщо недоліт — сильніше»: катапульта сама знаходить кошик", [("fizlab", "f3", "Автоприціл: якщо недоліт — сильніше")]),
 (8, 5, "ГраМайстерня: гра кодом", "JavaScript і KAPLAY: гравець, стрибок, монетки й рахунок на екрані", [("hralab", "g1", "Перша гра: монетки й рахунок")]),
 (9, 4, "ГраМайстерня: вороги й кінець гри", "JavaScript і KAPLAY: ворог, сцени, кінець гри й перезапуск, поява ворогів за таймером", [("hralab", "g2", "Вороги й кінець гри")]),
]
s = re.sub(r',\{k:\d+,r:\d+,t:"Середовище",sum:true,title:"(?:ФізЛаб|ГраЛаб|ГраМайстерня: (?:катапульта|автоприціл|гра кодом|вороги й кінець гри))[^"]*",story:"[^"]*",res:\[[^\]]*\]\}', "", s)
add = ['{k:%d,r:%d,t:"Середовище",sum:true,title:"%s",story:"%s",res:[%s]}' % (k, r, t, st, ",".join(env(*x) for x in res)) for k, r, t, st, res in T]
anchor = '{k:8,r:4,t:"Середовище",sum:true,title:"ВекторЛаб"'
assert s.count(anchor) == 1 and s[s.find(anchor) - 1] == ","
s = s.replace(anchor, ",".join(add) + "," + anchor, 1)
open(P, "w", encoding="utf-8").write(s); print("ok", len(add))
