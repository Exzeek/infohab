# Готові уроки на 45 хв: для кожної сторінки уроку (каталог, y=ex, для учня) збирає план
# у форматі Конструктора: організаційний момент → презентація → урок (розминка, вправи, місія)
# → середовище за темою (якщо знайдено) → рефлексія. Результат: site/ready.json.
# Запускається з rebuild.sh після build_lib.js (потрібен site/catalog.json).
import json, re, collections
R = '/home/claude/infohab/'
C = json.load(open(R + 'site/catalog.json', encoding='utf-8'))
stem = lambda s: {w[:5] for w in re.findall(r'[а-яіїєґa-z]{4,}', s.lower())}
STOP = stem('урок тема розділ клас робота завдання завдань рівні нових')

slides = collections.defaultdict(list)
env = collections.defaultdict(list)
for x in C:
    if x['y'] == 'slides': slides[(x['k'], x['ti'])].append(x)
    if x['y'] == 'env' and x['w'] == 's': env[(x['k'], x['s'])].append(x)

def best_env(x):
    t = stem(x['ti']) - STOP
    if not t: return None
    sc = []
    for e in env.get((x['k'], x['s']), []):
        n = len(t & (stem(e['l']) - STOP))
        if n: sc.append((n, e))
    sc.sort(key=lambda p: -p[0])
    return sc[0][1] if sc else None

out, seen = [], set()
for x in C:
    if x['y'] != 'ex' or x['w'] != 's' or x['n'] not in ('Урок', 'Урок 1', 'Урок 2', 'Уроки'): continue
    if x['u'] in seen: continue
    seen.add(x['u'])
    sl = slides.get((x['k'], x['ti']), [])
    e = best_env(x)
    b = [['_', 3, 'Код уроку на екрані — учні входять на urokinfo.com.ua/klas', '👋 Вхід за кодом']]
    if sl: b.append([sl[0]['i'], 10, 'Пояснення: слайд «Передбач» — спершу думки учнів, потім відповідь'])
    else: b.append(['_', 10, 'Нові поняття теми: 2–3 приклади на дошці', '📢 Пояснення вчителя'])
    b.append([x['i'], 20 if e else 27, 'Розминка → вправи → місія; наприкінці «Надіслати вчителю»'])
    if e: b.append([e['i'], 7, 'Практика в середовищі; хто не встиг — удома'])
    b.append(['_', 5, 'Що нового? Що було складно? Де це знадобиться?', '🔁 Рефлексія'])
    out.append({'id': x['c'] or x['i'], 'k': x['k'], 's': x['s'], 'ti': x['ti'], 'l': x['l'],
                'd': {'n': x['ti'] + ' — урок 45 хв', 'k': str(x['k']), 'b': b}})

# 2–4 клас: острови (2), сторінки щоденника (3), зали музею (4) — гра на великий екран, без оцінок, урок 40 хв.
import os
MAPS = {2: ('N8nWk6s9qJxtMWec8NqHsV', 'Острів'), 3: ('Uwp87XtSAtqkAf14gCRYmR', 'Сторінка'), 4: ('6Y1an4szqVVtwZXv39sRtr', 'Зала')}
for x in C:
    if x['y'] != 'slides' or x['k'] not in MAPS: continue
    aid, word = MAPS[x['k']]
    m = re.match(word + r' (\d+) · (.*)', x['l'])
    if not m: continue
    num, ti = int(m.group(1)), m.group(2).strip()
    page = f'/a/{aid}/t{num:02d}.html'
    if not os.path.exists(R + page.lstrip('/')): continue
    b = [['_', 3, 'Що ми дізналися минулого разу? 2–3 питання класу', '🎒 Початок: пригадуємо'],
         [x['i'], 10, 'Показати на великому екрані; на слайді «Передбач» — спершу відповіді дітей'],
         ['_', 15, 'Гра на великий екран: діти по черзі виходять до дошки, клас підказує. Без оцінок', f'🎮 {word} {num}: {ti}', page],
         ['_', 2, 'Рухлива хвилинка', '🤸 Фізкультхвилинка'],
         ['_', 5, 'Обговорення або завдання в зошиті за темою', '✍️ Обговорення / зошит'],
         ['_', 5, 'Світлофор: зелений — зрозуміло, жовтий — є питання, червоний — потрібна допомога', '🔁 Рефлексія']]
    out.append({'id': f'o{x["k"]}{num:02d}', 'k': x['k'], 's': x['s'], 'ti': ti, 'l': f'{word} {num} · гра на великий екран', 'screen': 1,
                'd': {'n': f'{ti} — урок 40 хв', 'k': str(x['k']), 'b': b}})
out.sort(key=lambda o: (o['k'], o['id']))
json.dump(out, open(R + 'site/ready.json', 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
print('ready', len(out), '(2–4 кл:', sum(1 for o in out if o.get('screen')), ') з середовищем', sum(1 for o in out if not o.get('screen') and len(o['d']['b']) == 5))
