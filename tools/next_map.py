"""site/next.json — «Що далі» для сторінок уроків учня (site/next.js).
Ключ: шлях сторінки уроку (/a/<id>/ або /a/<id>/файл.html).
Значення: {n:[назва,url] наступної теми, g:[назва,url] гри розділу, b: id банку ib-bank (запасні питання)}.
Порядок тем — як у site/catalog.json (той самий, що на сторінках класів)."""
import json

R = '/home/claude/infohab/'
cat = json.load(open(R + 'site/catalog.json'))
try:
    bank = json.load(open(R + 'site/ib-bank.json'))['cats']
except Exception:
    bank = []
B = {(c['k'], c['n'].strip().lower()): c['id'] for c in bank}


def key(u):
    u = u.split('#')[0].split('?')[0]
    return u


def is_lesson(x):
    return x['y'] == 'ex' and x['u'].startswith('/a/') and 'білет' not in x['ti'].lower()


out = {}
by_k = {}
for x in cat:
    by_k.setdefault(x['k'], []).append(x)
for k, xs in by_k.items():
    les = [x for x in xs if is_lesson(x)]
    games = {}
    for x in xs:
        if x['y'] == 'game' and x['u'].startswith('/a/') and x['s'] not in games:
            games[x['s']] = x
    for i, x in enumerate(les):
        kk = key(x['u'])
        if kk in out:
            continue
        o = {}
        nx = next((y for y in les[i + 1:] if key(y['u']) != kk), None)
        if nx:
            o['n'] = [nx['ti'], nx['u']]
        g = games.get(x['s'])
        if g:
            o['g'] = [g['ti'], g['u']]
        b = B.get((k, x['ti'].strip().lower()))
        if b:
            o['b'] = b
        out[kk] = o
json.dump(out, open(R + 'site/next.json', 'w'), ensure_ascii=False, separators=(',', ':'))
print('next.json', len(out))
