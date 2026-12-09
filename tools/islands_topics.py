#!/usr/bin/env python3
"""2–4 клас: окрема картка на кожен острів / сторінку / залу (гра на великий екран, презентація, готовий урок 40 хв).
Слайди переносяться з великої картки карти року в картки тем. Ідемпотентно: блок між маркерами перебудовується.
Запуск: python3 tools/islands_topics.py (після додавання нового острова й презентації до великої картки)."""
import re

R = '/home/claude/infohab/'
P = R + 'index.html'
MAPS = {2: ('N8nWk6s9qJxtMWec8NqHsV', 'Острів', 'Карта року з Дослідиком'),
        3: ('Uwp87XtSAtqkAf14gCRYmR', 'Сторінка', 'Щоденник відкриттів Тимка'),
        4: ('6Y1an4szqVVtwZXv39sRtr', 'Зала', 'Цифровий музей Сортика')}
s = open(P, encoding='utf-8').read()
J = lambda x: x.replace('\\', '\\\\').replace('"', '\\"')

for k, (aid, word, big) in MAPS.items():
    beg, end = f'/* ISLANDS-{k} START (tools/islands_topics.py) */', f'/* ISLANDS-{k} END */'
    old = {}
    if beg in s:  # попередній блок → повернути слайди з нього
        a = s.index(beg); b = s.index(end) + len(end)
        for m in re.finditer(r'\{kind:"Слайди",label:"(' + word + r' (\d+) · [^"]*)",url:"([^"]+)"', s[a:b]):
            old[int(m.group(2))] = (m.group(1), m.group(3))
        s = s[:a].rstrip(' ') + s[b:].lstrip('\n')
    # велика картка
    i = s.index(f'title:"{big}"')
    st = s.rindex('\n {k:', 0, i) + 1
    en = s.index(']},\n', i) + 4
    card = s[st:en]
    items = dict(old)
    for m in re.finditer(r'\n\s*\{kind:"Слайди",label:"(' + word + r' (\d+) · [^"]*)",url:"([^"]+)",who:"t"\},?', card):
        items[int(m.group(2))] = (m.group(1), m.group(3))
    card2 = re.sub(r'\n\s*\{kind:"Слайди",label:"' + word + r' \d+ · [^"]*",url:"[^"]+",who:"t"\},?', '', card)
    card2 = re.sub(r',(\s*\]\},\n)$', r'\1', card2)
    s = s[:st] + card2 + s[st + len(card):]
    en = st + len(card2)
    lines = []
    for n in sorted(items):
        label, url = items[n]
        title = label.split(' · ', 1)[1].strip()
        page = f'a/{aid}/t{n:02d}.html'
        res = (f'{{kind:"Гра",label:"{word} {n} · гра на великий екран",url:A("{aid}")+"t{n:02d}.html",who:"s"}},'
               f'{{kind:"Слайди",label:"{J(label)}",url:"{url}",who:"t"}},'
               f'{{kind:"Готовий урок",label:"📡 Провести урок 40 хв (готовий план)",url:"konstruktor/#r=o{k}{n:02d}&go=1",who:"t"}}')
        # 4 клас: якщо вже є картка «Зала N» — дописати в неї, а не дублювати
        ex = re.search(r'\n \{k:%d,r:"a",t:"%s %d",[^\n]*res:\[' % (k, word, n), s)
        if ex:
            j = s.index(']},\n', ex.end())
            seg = s[ex.end():j]
            if f't{n:02d}.html' not in seg:
                add = (f'\n   {{kind:"Гра",label:"{word} {n} · гра на великий екран",url:A("{aid}")+"t{n:02d}.html",who:"s"}},'
                       f'\n   {{kind:"Готовий урок",label:"📡 Провести урок 40 хв (готовий план)",url:"konstruktor/#r=o{k}{n:02d}&go=1",who:"t"}}')
                if f'"{url}"' not in seg:
                    add += f',\n   {{kind:"Слайди",label:"{J(label)}",url:"{url}",who:"t"}}'
                s = s[:j].rstrip() + (',' if not s[:j].rstrip().endswith('[') else '') + add + '\n  ' + s[j:]
                if j < en: en += len(add) + 3
            continue
        lines.append(f' {{k:{k},r:"a",t:"{word} {n}",title:"{J(title)}",story:"{big} · {word.lower()} {n}: гра на великий екран, презентація, готовий урок 40 хв",res:[{res}]}},')
    block = beg + '\n' + '\n'.join(lines) + '\n' + end + '\n'
    s = s[:en] + block + s[en:]
    print(k, word, 'тем', len(items), 'нових карток', len(lines))
open(P, 'w', encoding='utf-8').write(s)
