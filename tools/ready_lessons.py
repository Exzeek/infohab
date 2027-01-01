# Готові уроки на 45 хв: для кожної сторінки уроку (каталог, y=ex, для учня) збирає план
# у форматі Конструктора: організаційний момент → презентація → урок (розминка, вправи, місія)
# → гра класом або середовище за темою → рефлексія. Результат: site/ready.json.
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

games = collections.defaultdict(list)
for x in C:
    if x['y'] == 'game' and x['k'] >= 5: games[x['k']].append(x)
def best_game(x):
    """Закріплення на 5 хв усім класом: «Матч» розділу → «Ігри розділу» (великий екран) (великий екран, весь клас разом)."""
    same = [g for g in games.get(x['k'], []) if g['s'] == x['s']]
    for pref in ('Матч', 'Ігри розділу', 'Гра наживо'):
        for g in same:
            if (g['ti'].startswith(pref) or g['l'].startswith(pref)) and g['w'] == 't': return g
    # ігри для учнів (квест-кімнати, 3D) довші за 5 хв — їх у закріплення не ставимо
    m = re.match(r'Р(\d+)\.', x['s'] or '')
    if m:
        for g in games.get(x['k'], []):
            if re.match(r'Розділ ' + m.group(1) + r' ·', g['l']) and g['w'] == 't': return g
    return None

def best_env(x):
    t = stem(x['ti']) - STOP
    if not t: return None
    sc = []
    for e in env.get((x['k'], x['s']), []):
        n = len(t & (stem(e['l']) - STOP))
        if n: sc.append((n, e))
    sc.sort(key=lambda p: -p[0])
    return sc[0][1] if sc else None

# норма часу самого уроку: та сама, що учень бачить на екрані результату (L.norm на сторінці уроку)
def norma(u):
    try: h = open(R + u.split('?')[0].split('#')[0].strip('/') + '/index.html', encoding='utf-8').read()
    except OSError: return None
    m = re.search(r'"?norm"?\s*:\s*\{\s*"?ex"?\s*:\s*(\d+)\s*,\s*"?mission"?\s*:\s*(\d+)', h)
    return [int(m[1]), int(m[2])] if m else None

def plan(x, sl, T, nr, env=None, game=None):
    """План на T хвилин навколо норми уроку N: вхід 3 → пояснення → урок N → [середовище 7] → [гра 5] → рефлексія 5.
    Пояснення забирає решту часу (від 6 до 12 хв); що лишилося понад 12 — запас уроку. Не вміщається — None."""
    N = sum(nr) if nr else 22
    P = T - 3 - 5 - N - (7 if env else 0) - (5 if game else 0)
    if P < (6 if game else 5): return None
    zap = max(0, P - 12); P -= zap
    b = [['_', 3, 'Код уроку на екрані — учні входять на urokinfo.com.ua/klas', '👋 Вхід за кодом']]
    b.append([sl['i'], P, 'Пояснення: слайд «Передбач» — спершу думки учнів, потім відповідь'] if sl else ['_', P, 'Нові поняття теми: 2–3 приклади на дошці', '📢 Пояснення вчителя'])
    b.append([x['i'], N + zap, 'Розминка → вправи → місія; наприкінці «Надіслати вчителю»'])
    if env: b.append([env['i'], 7, 'Практика в середовищі; хто не встиг — удома'])
    if game: b.append([game['i'], 5, 'Закріплення грою' + (' на великому екрані: клас відповідає разом' if game['w'] == 't' else ': хто швидше й без помилок')])
    return b + [['_', 5, 'Що нового? Що було складно? Де це знадобиться?', '🔁 Рефлексія']]

# Два плани (аудит, робота 3): d — «базовий» (пояснення, урок за нормою, гра), p — «з практикою» (замість гри — середовище за темою).
# nr — норма уроку [вправи, місія] у хвилинах, та сама, що на екрані результату учня.
out, seen = [], set()
for x in C:
    if x['y'] != 'ex' or x['w'] != 's' or x['n'] not in ('Урок', 'Урок 1', 'Урок 2', 'Уроки'): continue
    if x['u'] in seen: continue
    seen.add(x['u'])
    sl = (slides.get((x['k'], x['ti'])) or [None])[0]
    T = 40 if x['k'] <= 4 else 45; nr = norma(x['u'])
    b = plan(x, sl, T, nr, game=best_game(x)) or plan(x, sl, T, nr)
    assert b and sum(z[1] for z in b) == T, (x['u'], nr)
    o = {'id': x['c'] or x['i'], 'k': x['k'], 's': x['s'], 'ti': x['ti'], 'l': x['l'],
         'd': {'n': f"{x['ti']} — урок {T} хв", 'k': str(x['k']), 'b': b}}
    e = best_env(x); pr = plan(x, sl, T, nr, env=e) if e else None
    if pr: o['p'] = pr
    elif e: o['e'] = e['i']  # середовище є, але в урок не вміщається: лише як порада «вдома»
    if nr: o['nr'] = nr
    out.append(o)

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
print('ready', len(out), 'з грою', sum(1 for o in out if any(isinstance(z[0], str) and z[0] != '_' and z[2].startswith('Закріплення') for z in o['d']['b'])), '(2–4 кл:', sum(1 for o in out if o.get('screen')), ') з середовищем', sum(1 for o in out if 'p' in o))
