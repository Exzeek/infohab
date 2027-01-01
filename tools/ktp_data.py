#!/usr/bin/env python3
"""Готує site/ktp.json для календарно-тематичного планування (Біос, 5–9 кл.)
з даних TOPICS (/tmp/topics.json після rebuild.sh) і закріплених кодів."""
import json, re

D = json.load(open('/tmp/topics.json'))
T, S = D['T'], D['S']
codes = json.load(open('/home/claude/infohab/tools/data/codes_pinned.json'))
by_url = {}
for c, v in codes.items():
    by_url.setdefault(v['url'].lstrip('/'), c)

# сторінки підручника (зі змісту в проєкті)
PAGES = {
 5: {1: ["7", "15", "23", "32", "37"], 2: ["44", "51", "56", "66", "72", "77"], 3: ["80", "88", "92", "97", "104"],
     4: ["113", "119", "127", "132", "134", "141", "146", "151"], 5: ["157", "163", "166", "171", "174"]},
 6: {1: ["7–18", "19–21", "22–26", "27–30", "31–33"], 2: ["35–37", "38–46", "47–60", "61–73", "74–81"],
     3: ["83–87", "88–95", "96–99", "100–105", "106–112"]},
 7: {1: ["7–10", "11–16", "17–29", "30–39", "40–60"], 2: ["62–68", "69–70", "71–82", "83–88"],
     3: ["90–99", "100–104", "105–109", "110–116", "117–126"],
     4: ["128–135", "136–139", "140–144", "145–151", "152–156", "157–170", "171–172", "173–175"],
     5: ["177–184", "185–191", "192–196", "197–201", "202–210"]},
 8: {1: ["7", "11", "16", "25", "30", "35", "42"], 2: ["47", "52", "60", "64", "70", "80", "84", "90"],
     3: ["95", "99", "104", "107", "110"], 4: ["115", "119", "124", "131", "137", "141"],
     5: ["145", "152", "157", "160", "170", "182"], 6: ["192", "194", "201", "204"]},
 9: {1: ["7–12", "13–16", "17–24", "25–26"], 2: ["28–30", "31–34", "35–44", "45–47", "48–53", "54–56"],
     3: ["58–64", "65–68", "69–74", "75–79", "80–85"], 4: ["87–92", "93–100", "101–104", "105–113", "114–121", "122–125", "126–131"],
     5: ["133–134", "135–140", "141–145", "146–154", "155–158", "159–167", "168–186"]},
}

def res_of(t, kinds):
    return [r for r in t.get('res', []) if r.get('kind') in kinds or any(r.get('kind', '').startswith(k) for k in kinds)]

def item(r, title=None):
    u = (r.get('url') or '').lstrip('/')
    return {"l": (title or r.get('label') or '').strip()[:90], "u": "/" + u if u and not u.startswith('http') else u, "c": by_url.get(u, "")}

EXTRA = {7: {5: ("Медіадизайн", ["Мультимедіа", "Формати медіафайлів", "Запис звуку", "Обробка зображень", "Створення відео"])},
         8: {6: ("Дизайн-мислення", ["Бренд і фірмовий стиль", "Елементи стилю та брендбук", "Технології генерування ідей", "Дизайн-мислення"])}}
OUT = {}
for k in [5, 6, 7, 8, 9]:
    secs = []
    SL = [x for x in S[str(k)] if isinstance(x[0], int)]
    for r, (nm, _) in EXTRA.get(k, {}).items():
        if r not in [x[0] for x in SL]: SL.append([r, nm])
    for r, name in SL:
        tt = [t for t in T if t['k'] == k and t.get('r') == r]
        topics = sorted([t for t in tt if re.match(r'^Т\d+$', str(t.get('t')))], key=lambda t: int(t['t'][1:]))
        if not topics and r in EXTRA.get(k, {}):
            topics = [{"t": "Т%d" % (i + 1), "title": x, "res": []} for i, x in enumerate(EXTRA[k][r][1])]
        rows = []
        for i, t in enumerate(topics):
            les = res_of(t, ['Урок'])
            pg = (PAGES.get(k, {}).get(r) or [])
            rows.append({"t": t['t'], "title": t['title'], "p": pg[i] if i < len(pg) else "",
                         "les": item(les[0]) if les else None})
        env = []
        for t in tt:
            if t.get('t') == 'Середовище':
                for x in t.get('res', []):
                    env.append(item(x, t['title'] + ': ' + (x.get('label') or '')))
        proj = [item(x, t['title']) for t in tt if t.get('t') == 'Проєкт' for x in t.get('res', [])[:1]]
        summ = [item(x, t['title']) for t in tt if t.get('t') == 'Підсумок' for x in t.get('res', [])[:1]]
        game = [item(x, t['title']) for t in tt if 'Гра розділу' in str(t.get('t')) for x in t.get('res', [])[:1]]
        secs.append({"r": r, "name": name, "rows": rows, "env": env[:6], "proj": proj[:2], "sum": summ[:1], "game": game[:1]})
    OUT[k] = secs

# середовище саме до теми (з готового сценарію уроку) — для практичної роботи при 70 год; немає — практичною стає місія уроку
_R = {x['id']: x for x in json.load(open('/home/claude/infohab/site/ready.json'))}
_C = {x['i']: x for x in json.load(open('/home/claude/infohab/site/catalog.json'))}
for _s in (s for v in OUT.values() for s in v):
    for _r in _s['rows']:
        _x = _R.get((_r.get('les') or {}).get('c'), {}); _b = _x.get('d', {}).get('b', []) + _x.get('p', []) + [[_x.get('e')]]
        _e = [_C[x[0]] for x in _b if x[0] in _C and _C[x[0]]['y'] == 'env']
        if _e:
            _r['env'] = {'l': _e[0]['ti'] + ': ' + _e[0]['l'], 'u': _e[0]['u'], 'c': _e[0]['c']}
json.dump(OUT, open('/home/claude/infohab/site/ktp.json', 'w'), ensure_ascii=False, separators=(',', ':'))
for k, secs in OUT.items():
    print(k, sum(len(s['rows']) for s in secs), 'тем', [len(s['rows']) for s in secs], 'проєктів', sum(len(s['proj']) for s in secs))
