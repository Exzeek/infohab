#!/usr/bin/env python3
"""Семестрові контрольні: банк питань з уроків розділів семестру → kontrolna/data/<k>-<sem>.json.
Сторінка /kontrolna/?k=8&s=1 (kontrolna/index.html) збирає з банку свій варіант для кожного учня.
Пули на тему: ch — вибір (з вправ і згенеровані з карток), ty — вписати відповідь (input/number),
hd — складні (chips — розподілити, match — з'єднати)."""
import json, subprocess, random, re, os

R = '/home/claude/infohab/'
KTP = json.load(open(R + 'site/ktp.json'))
# розділи І семестру за КТП (35 год, 1 год/тиждень → ~16 уроків до кінця грудня)
SEM = {5: {1: [1, 2, 3]}, 6: {1: [1, 2, 3]}, 7: {1: [1, 2, 3]}, 8: {1: [1, 2]}, 9: {1: [1, 2, 3]}}
NAMES = {1: "І семестр", 2: "ІІ семестр"}


def getL(url):
    p = R + url.strip('/') + '/index.html'
    if not os.path.exists(p):
        return None
    try:
        return json.loads(subprocess.check_output(['node', R + 'tools/getL.js', p], stderr=subprocess.DEVNULL))
    except Exception:
        return None


def ok_len(opts, a):
    """правильна відповідь не єдина найдовша"""
    ls = [len(x) for x in opts]
    return not (ls[a] == max(ls) and ls.count(max(ls)) == 1)


TRIVIA = re.compile(r'у якому році|якого року|в якому році|коли (?:з.явил|створил|винайшл|заснова)|засноване? в|\((?:19|20)\d\d\s*р', re.I)


def trivia(q, a=None):
    """питання на запам'ятовування дат: у контрольну не беремо"""
    if TRIVIA.search(q or ''):
        return True
    return isinstance(a, (int, float)) and 1000 <= a <= 2100 and float(a).is_integer()


def card_choices(cards, rnd):
    """«Що таке X?» з визначень інших карток; дистрактори схожої довжини"""
    out = []
    cards = [c for c in cards if isinstance(c, list) and len(c) >= 2 and 12 <= len(c[1]) <= 110]
    for i, (term, df) in enumerate(cards[:14]):
        others = sorted([c[1] for j, c in enumerate(cards) if j != i], key=lambda d: abs(len(d) - len(df)))
        if len(others) < 3:
            continue
        opts = [df] + others[:3]
        if not ok_len(opts, 0):
            # прибрати найкоротший дистрактор, взяти довший
            longer = [d for d in others[3:] if len(d) > len(df)]
            if longer:
                opts = [df] + others[:2] + [longer[0]]
        if not ok_len(opts, 0):
            continue
        out.append({"q": "Що означає «%s»?" % term, "o": opts, "a": 0, "src": "card"})
    return out


def build(k, sem):
    rnd = random.Random(k * 10 + sem)
    secs = [s for s in KTP[str(k)] if s['r'] in SEM[k][sem]]
    topics = []
    for s in secs:
        for r in s['rows']:
            if not r.get('les'):
                continue
            L = getL(r['les']['u'])
            if not L:
                continue
            ch, ty, hd = [], [], []
            for e in L.get('ex', []):
                t = e.get('type')
                if t == 'choice' and e.get('o') and isinstance(e.get('a'), int) and ok_len(e['o'], e['a']) and not trivia(e['q']):
                    ch.append({"q": e['q'], "o": e['o'], "a": e['a']})
                elif t == 'number' and isinstance(e.get('a'), (int, float)) and not trivia(e['q'], e['a']):
                    ty.append({"q": e['q'], "a": e['a'], "t": "n", "tol": e.get('tol', 0)})
                elif t == 'chips' and e.get('cats') and e.get('rows') and len(e['rows']) >= 3:
                    hd.append({"t": "c", "q": e['q'], "cats": e['cats'], "rows": e['rows'][:5]})
                elif t == 'match' and e.get('pairs') and len(e['pairs']) >= 3:
                    hd.append({"t": "m", "q": e['q'], "pairs": e['pairs'][:5]})
            ch += card_choices(L.get('cards', []), rnd)
            topics.append({"r": s['r'], "t": r['t'], "title": r['title'], "ch": ch, "ty": ty, "hd": hd})
    out = {"k": k, "sem": sem, "name": NAMES[sem], "secs": [[s['r'], s['name']] for s in secs], "topics": topics}
    os.makedirs(R + 'kontrolna/data', exist_ok=True)
    json.dump(out, open(R + 'kontrolna/data/%d-%d.json' % (k, sem), 'w'), ensure_ascii=False, separators=(',', ':'))
    n = [(len(t['ch']), len(t['ty']), len(t['hd'])) for t in topics]
    print(k, sem, 'тем', len(topics), 'вибір', sum(a for a, b, c in n), 'вписати', sum(b for a, b, c in n), 'складні', sum(c for a, b, c in n))


if __name__ == '__main__':
    import sys
    ks = [int(x) for x in sys.argv[1:]] or [5, 6, 7, 8, 9]
    for k in ks:
        for sem in SEM[k]:
            build(k, sem)
