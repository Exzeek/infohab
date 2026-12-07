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
json.dump(out, open(R + 'site/ready.json', 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
print('ready', len(out), 'з середовищем', sum(1 for o in out if len(o['d']['b']) == 5))
