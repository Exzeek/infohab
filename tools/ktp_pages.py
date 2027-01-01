#!/usr/bin/env python3
"""Генерує сторінки КТП: /ktp/ і /ktp/5/ … /ktp/9/ з попередньо відмальованою таблицею (для пошуковиків)."""
import json, re, os, html
from vidminky import pl
ROOT = '/home/claude/infohab'
D = json.load(open(ROOT + '/site/ktp.json'))
AU = json.load(open(ROOT + '/site/ktp_authors.json'))
SHORT = {'bios': 'Біос', 'morze': 'Морзе, Барна', 'rivkind': 'Ривкінд та ін.', 'korsh': 'Коршунова, Завадський'}
E = lambda s: html.escape(str(s or ''), quote=True)
YEAR = "2026/2027"

def build(S, H=35):
    L = []
    for s in S:
        L.append({"sec": f"Розділ {s['r']}. {s['name']}"})
        for r in s['rows']:
            L.append({"kind": "t", "title": r['title'], "p": r['p'], "m": [r['les']] if r.get('les') else [], "sec": s['r']})
        if s['proj']:
            L.append({"kind": "proj", "title": "Проєкт: " + s['proj'][0]['l'], "m": s['proj'][:1], "sec": s['r']})
        L.append({"kind": "ctl", "title": f"Узагальнення й контроль за розділом «{s['name']}»", "m": (s['sum'][:1] + s['game'][:1]), "sec": s['r']})
    n = sum(1 for x in L if x.get('kind'))
    for i in range(len(L) - 1, -1, -1):
        if n <= H: break
        if L[i].get('kind') == 'proj': L.pop(i); n -= 1
    while n > H:
        best = -1
        for i in range(len(L) - 1):
            a, b = L[i], L[i + 1]
            if a.get('kind') == 't' and b.get('kind') == 't' and a['sec'] == b['sec'] and not a.get('mg') and not b.get('mg'): best = i
        if best < 0: break
        a, b = L[best], L[best + 1]
        L[best:best + 2] = [{"kind": "t", "title": a['title'] + ". " + b['title'], "p": ", ".join(x for x in [a['p'], b['p']] if x), "m": a['m'] + b['m'], "sec": a['sec'], "mg": 1}]
        n -= 1
    i = 1
    while n < H:
        L.append({"kind": "res", "title": "Підсумкове повторення за рік" if n == H - 1 and i == 1 else "Резерв: повторення, захист проєктів", "m": []}); n += 1; i += 1
    return L

def rows_html(L):
    h, no = "", 0
    for r in L:
        if not r.get('kind'):
            h += f'<tr class="sec"><td colspan="6">{E(r["sec"])}</td></tr>'; continue
        no += 1
        mats = "<br>".join(f'<a href="{E(m["u"])}">{("<b>"+E(m["c"])+"</b> ") if m.get("c") else ""}{E(m["l"])}</a>' if m.get('u') else E(m['l']) for m in r['m'] if m) or '<span class="mut">—</span>'
        h += f'<tr class="{r["kind"]}"><td>{no}</td><td></td><td>{E(r["title"])}</td><td>{E(r.get("p",""))}</td><td class="m">{mats}</td><td></td></tr>'
    return h

def sel(k, cur):
    opts = [('bios', 'Біос («Лінгвіст»)')] + [(a, AU[a]['name']) for a in AU if str(k) in AU[a]['k']]
    return '<label>Програма / підручник<select id="src">' + ''.join(f'<option value="{a}"{" selected" if a == cur else ""}>{E(n)}</option>' for a, n in opts) + '</select></label>'

def build_author(a, k):
    L = []; d = AU[a]['k'][str(k)]
    extra = max(0, d['h'] - sum(len(s['rows']) for s in d['s']))
    for i, s in enumerate(d['s']):
        L.append({"sec": f"Тема {i+1}. {s['name']}"})
        for r in s['rows']:
            m = [{"c": x['c'], "l": x['l'], "u": x['u']} for x in r['m']]
            L.append({"kind": "t", "title": r['t'], "p": "", "m": m})
            if extra > 0 and m and not re.search(r"проєкт|практикум|оцінюван|тестуван|узагальн|підсумков", r['t'], re.I):
                extra -= 1
                L.append({"kind": "t", "title": re.sub(r"\. Тематичне оцінювання$", "", r['t']) + " (практична робота)", "p": "", "m": m})
    if extra > 0:
        L.append({"sec": "Резерв"})
        L += [{"kind": "t", "title": "Резервний урок (повторення, проєкти)", "p": "", "m": []} for _ in range(extra)]
    return L

CSS = """:root{--bg:#f6f7fb;--s:#fff;--ink:#1b1e28;--mut:#5c6375;--line:#e3e6ee;--acc:#c2255c;--ok:#2b8a3e}
@media (prefers-color-scheme:dark){:root{--bg:#12141b;--s:#1b1e28;--ink:#eef0f5;--mut:#a3a9b8;--line:#2c3040;--acc:#f06595;--ok:#69db7c}}
*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--ink);font:16px/1.5 Nunito,system-ui,sans-serif}a{color:var(--acc)}@media (prefers-color-scheme:dark){tr.proj td:nth-child(3){color:#b197fc}}
main{max-width:1150px;margin:0 auto;padding:20px 14px 40px}h1{font:800 clamp(22px,4.5vw,32px)/1.15 Unbounded,sans-serif;margin:0 0 6px}
h2{font:800 18px Unbounded,sans-serif;margin:24px 0 10px}.lead{color:var(--mut);margin:0 0 12px;max-width:820px}.mut{color:var(--mut)}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:10px}
.c{background:var(--s);border:1px solid var(--line);border-radius:14px;padding:12px 14px;display:flex;flex-direction:column;gap:4px;color:var(--ink);text-decoration:none}a.c:hover{border-color:var(--acc)}.c b{font-size:18px}.c span{color:var(--mut);font-size:14px}
.card{background:var(--s);border:1px solid var(--line);border-radius:14px;padding:12px 14px}
#ctl{display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:10px;align-items:end}#ctl label{display:grid;gap:4px;font-weight:700;font-size:14px}
#ctl input,#ctl select,#ctl textarea{font:600 14px Nunito,sans-serif;padding:7px 9px;border:1px solid var(--line);border-radius:9px;background:var(--bg);color:var(--ink)}
.wd{display:flex;gap:6px;flex-wrap:wrap}.wd label{display:flex!important;gap:3px;align-items:center;font-weight:700}
.btns{display:flex;gap:8px;flex-wrap:wrap;margin:12px 0}.btn{border:1px solid var(--line);background:var(--s);color:var(--ink);border-radius:10px;padding:8px 13px;font:800 14px Nunito,sans-serif;cursor:pointer;text-decoration:none}.btn.p{background:var(--acc);color:#fff;border-color:transparent}
table{width:100%;border-collapse:collapse;background:var(--s);border-radius:12px;overflow:hidden;font-size:14px}th,td{border-bottom:1px solid var(--line);padding:6px 8px;text-align:left;vertical-align:top}th{background:var(--bg);font-size:13px}
td:first-child{width:36px;color:var(--mut)}td:nth-child(2){width:64px}td:nth-child(4){width:70px;color:var(--mut)}td.m{font-size:13px;width:34%}td.m a{color:var(--ink)}td.m b{color:var(--acc)}
tr.sec td{background:color-mix(in srgb,var(--acc) 10%,var(--s));font-weight:800}tr.proj td:nth-child(3){color:#5f3dc4;font-weight:700}tr.ctl td:nth-child(3){font-weight:800}tr.res td:nth-child(3){color:var(--mut)}
[contenteditable]:focus{outline:2px solid var(--acc);border-radius:4px}[contenteditable]:hover{background:color-mix(in srgb,var(--acc) 6%,transparent)}
#ctl select{max-width:100%;min-width:0}
@media (max-width:640px){#plan{display:block;overflow-x:auto;-webkit-overflow-scrolling:touch}}
@media print{header,nav,#ctl,.btns,.noprint,.lead{display:none!important}body{background:#fff;color:#000}table{font-size:11px}td.m a{color:#000}}"""

def head(title, desc, canon):
    return f'''<!DOCTYPE html><html lang="uk"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{E(title)}</title><meta name="description" content="{E(desc)}">
<link rel="canonical" href="https://urokinfo.com.ua{canon}"><link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="/site/fonts.css"><style>{CSS}</style>
<link rel="manifest" href="/manifest.webmanifest"><meta name="theme-color" content="#5b3cc4"><link rel="apple-touch-icon" href="/site/apple-touch-icon.png">
<meta property="og:title" content="{E(title)}"><meta property="og:type" content="website"><meta property="og:locale" content="uk_UA"><meta property="og:url" content="https://urokinfo.com.ua{canon}"><meta property="og:description" content="{E(desc)}"><meta property="og:image" content="https://urokinfo.com.ua/site/og.png">'''

os.makedirs(ROOT + '/ktp', exist_ok=True)
for k in ['5', '6', '7', '8', '9']:
    S = D[k]; L = build(S)
    ntop = sum(len(s['rows']) for s in S); nles = sum(1 for s in S for r in s['rows'] if r.get('les'))
    title = f"КТП інформатика {k} клас НУШ {YEAR} (Біос) — з готовими уроками"
    desc = f"КТП з інформатики для {k} класу за підручником Біос: {pl(ntop,'тема','теми','тем')}, 35 або 70 годин, автоматичні дати, сторінки підручника й інтерактивний урок до кожної теми. Завантажте у Word чи Excel."
    ld = {"@context": "https://schema.org", "@type": "LearningResource", "name": title, "description": desc, "inLanguage": "uk",
          "educationalLevel": f"{k} клас", "learningResourceType": "Календарно-тематичне планування", "isAccessibleForFree": True,
          "about": "Інформатика", "url": f"https://urokinfo.com.ua/ktp/{k}/",
          "hasPart": [{"@type": "LearningResource", "name": r['title'], "url": "https://urokinfo.com.ua" + r['les']['u']} for s in S for r in s['rows'] if r.get('les')][:40]}
    other = " · ".join(f'<a href="/ktp/{x}/">{x} клас</a>' for x in ['5', '6', '7', '8', '9'] if x != k)
    page = head(title, desc, f"/ktp/{k}/") + f'''<script type="application/ld+json">{json.dumps(ld, ensure_ascii=False)}</script></head><body data-k="{k}"><main>
<p class="mut noprint"><a href="/ktp/">← КТП усіх класів</a> · {other}</p>
<h1>Календарно-тематичне планування з інформатики, {k} клас</h1>
<p class="lead">За підручником Дж. Е. Біос «Інформатика. {k} клас» (НУШ). {pl(ntop,'тема','теми','тем')}, для {nles} з них є готовий інтерактивний урок на urokinfo: розминка, вправи, місія з результатом, картки. Оберіть кількість годин і дні уроків — дати порахуються самі. Будь-яку клітинку «Дата», «Тема», «Примітка» можна виправити просто в таблиці.</p>
<div class="card noprint" id="ctl">
 {sel(k, 'bios')}
 <label>Годин на рік<select id="h"><option value="35">35 (1 год/тиждень)</option><option value="70">70 (2 год/тиждень)</option></select></label>
 <label>Перший урок<input type="date" id="start"></label>
 <label>Дні уроків<span class="wd"><label><input type="checkbox" data-wd="1">Пн</label><label><input type="checkbox" data-wd="2">Вт</label><label><input type="checkbox" data-wd="3">Ср</label><label><input type="checkbox" data-wd="4">Чт</label><label><input type="checkbox" data-wd="5">Пт</label></span></label>
 <label>Канікули й вихідні (пропустити)<textarea id="hol" rows="2" placeholder="напр.: 27.10–02.11; 22.12–11.01"></textarea></label>
 <label>Учитель (ПІБ)<input id="teacher" placeholder="для шапки документа"></label>
 <label>Заклад освіти<input id="school" placeholder="для шапки документа"></label>
</div>
<div class="btns noprint"><button class="btn p" id="word">⬇ Завантажити для Word</button><button class="btn" id="xls">⬇ Для Excel</button><button class="btn" id="print">🖨 Друк</button><button class="btn" id="reset">↺ Скинути правки</button><span class="mut" id="sum" style="align-self:center"></span></div>
<table id="plan"><thead><tr><th>№</th><th>Дата</th><th>Тема уроку</th><th>Стор.</th><th>Матеріали urokinfo (код)</th><th>Примітка</th></tr></thead><tbody id="tb">{rows_html(L)}</tbody></table>
<p class="mut" style="font-size:14px;margin-top:12px">Код біля матеріалу учні вводять на головній сторінці urokinfo.com.ua — і одразу потрапляють у потрібний урок. Ваші правки зберігаються лише в цьому браузері. Дати канікул затверджує ваш заклад освіти — впишіть їх, щоб уроки не потрапили на вихідні.</p>
</main><script src="/site/ktp-plan.js" defer></script><script src="/site/ktp.js?v=3" defer></script><script src="/site/nav.js" defer></script></body></html>'''
    os.makedirs(f"{ROOT}/ktp/{k}", exist_ok=True)
    open(f"{ROOT}/ktp/{k}/index.html", 'w', encoding='utf-8').write(page)


for a in AU:
    for k in AU[a]['k']:
        L = build_author(a, k); n = sum(1 for x in L if x.get('kind'))
        nm = AU[a]['name']; sh = SHORT[a]
        title = f"КТП інформатика {k} клас НУШ {YEAR} ({sh})"
        desc = f"Календарно-тематичне планування з інформатики для {k} класу за модельною програмою {nm}: {n} год, автоматичні дати, до кожної теми — інтерактивний урок чи тренажер urokinfo. Word, Excel, друк."
        ld = {"@context": "https://schema.org", "@type": "LearningResource", "name": title, "description": desc, "inLanguage": "uk", "educationalLevel": f"{k} клас", "learningResourceType": "Календарно-тематичне планування", "isAccessibleForFree": True, "about": "Інформатика", "url": f"https://urokinfo.com.ua/ktp/{k}/{a}/"}
        other = " · ".join(f'<a href="/ktp/{x}/{a}/">{x} клас</a>' for x in AU[a]['k'] if x != k)
        page = head(title, desc, f"/ktp/{k}/{a}/") + f'''<script type="application/ld+json">{json.dumps(ld, ensure_ascii=False)}</script></head><body data-k="{k}" data-src="{a}"><main>
<p class="mut noprint"><a href="/ktp/">← КТП усіх класів</a> · <a href="/ktp/{k}/">{k} клас за Біос</a> · <a href="/{k}-klas/{a}/">Уроки й вправи {k} класу: {E(sh)}</a>{" · " + other if other else ""}</p>
<h1>КТП з інформатики, {k} клас — {E(sh)}</h1>
<p class="lead">За модельною програмою {E(nm)}. {n} год у порядку програми; до кожної теми підібрано інтерактивний урок або тренажер urokinfo з кодом для учнів. Оберіть дні уроків — дати порахуються самі; будь-яку клітинку можна виправити.</p>
<div class="card noprint" id="ctl">
 {sel(k, a)}
 <label>Перший урок<input type="date" id="start"></label>
 <label>Дні уроків<span class="wd"><label><input type="checkbox" data-wd="1">Пн</label><label><input type="checkbox" data-wd="2">Вт</label><label><input type="checkbox" data-wd="3">Ср</label><label><input type="checkbox" data-wd="4">Чт</label><label><input type="checkbox" data-wd="5">Пт</label></span></label>
 <label>Канікули й вихідні (пропустити)<textarea id="hol" rows="2" placeholder="напр.: 27.10–02.11; 22.12–11.01"></textarea></label>
 <label>Учитель (ПІБ)<input id="teacher" placeholder="для шапки документа"></label>
 <label>Заклад освіти<input id="school" placeholder="для шапки документа"></label>
 <select id="h" hidden><option value="35">35</option></select>
</div>
<div class="btns noprint"><button class="btn p" id="word">⬇ Завантажити для Word</button><button class="btn" id="xls">⬇ Для Excel</button><button class="btn" id="print">🖨 Друк</button><button class="btn" id="reset">↺ Скинути правки</button><span class="mut" id="sum" style="align-self:center"></span></div>
<table id="plan"><thead><tr><th>№</th><th>Дата</th><th>Тема уроку</th><th>Стор.</th><th>Матеріали urokinfo (код)</th><th>Примітка</th></tr></thead><tbody id="tb">{rows_html(L)}</tbody></table>
<p class="mut" style="font-size:14px;margin-top:12px">Перелік тем складено за модельною програмою та опублікованими календарними планами вчителів; сторінки підручника допишіть у стовпці «Стор.» або «Примітка». Матеріали urokinfo підібрано за змістом теми — урок може бути з іншого класу, якщо так зміст збігається найкраще. Код біля матеріалу учні вводять на головній urokinfo.com.ua.</p>
</main><script src="/site/ktp-plan.js" defer></script><script src="/site/ktp.js?v=3" defer></script><script src="/site/nav.js" defer></script></body></html>'''
        os.makedirs(f"{ROOT}/ktp/{k}/{a}", exist_ok=True)
        open(f"{ROOT}/ktp/{k}/{a}/index.html", 'w', encoding='utf-8').write(page)

title = "КТП з інформатики 5–9 клас НУШ " + YEAR + " — усі програми"
desc = "Готові КТП з інформатики для 5–9 класів НУШ за програмами Біос, Морзе й Барни, Ривкінда, Коршунової й Завадського: дати, готовий інтерактивний урок до кожної теми, Word і Excel."
cards = "".join(f'<a class="c" href="/ktp/{k}/"><b>{k} клас</b><span>{pl(sum(len(s["rows"]) for s in D[k]),'тема','теми','тем')} · {pl(len(D[k]),'розділ','розділи','розділів')}</span></a>' for k in ['5', '6', '7', '8', '9'])
hub = head(title, desc, "/ktp/") + f'''</head><body><main><h1>Календарно-тематичне планування з інформатики</h1>
<p class="lead">КТП для 5–9 класів НУШ за підручниками Біос і модельними програмами Морзе й Барни, Ривкінда та ін., Коршунової й Завадського. До кожної теми — сторінки підручника й готовий інтерактивний урок із кодом для учнів. Дати рахуються автоматично під ваш розклад і канікули; план можна відредагувати й завантажити у Word чи Excel.</p>
<div class="grid">{cards}</div>
<h2>За програмами інших авторів</h2><div class="grid">{"".join(f'<a class="c" href="/ktp/{k}/{a}/"><b>{k} клас</b><span>{E(AU[a]["name"])}</span></a>' for a in AU for k in AU[a]["k"])}</div>
<h2>Як це працює</h2><p>1. Оберіть клас, кількість годин (35 чи 70) і дні уроків. 2. Впишіть канікули свого закладу — дати перерахуються. 3. Виправте що потрібно просто в таблиці. 4. Завантажте у Word для подання або роздрукуйте.</p>
<p class="mut">Працюєте за підручником, якого тут ще немає? Теми інформатики в модельних програмах схожі — скористайтеся <a href="/vse/">пошуком уроків за темою</a> і напишіть нам, який підручник додати.</p>
</main><script src="/site/nav.js" defer></script></body></html>'''
open(ROOT + "/ktp/index.html", 'w', encoding='utf-8').write(hub)
print("ok")
