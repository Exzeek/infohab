#!/usr/bin/env python3
"""Посадкові сторінки уроків для вчителя: /<k>-klas/rozdil-<r>/tema-<n>/
Під запити «інформатика 7 клас мережі урок», «… презентація», «… конспект», «… тест».
Що на сторінці: сторінки підручника, план на 45 хв, цілі, що всередині, середовища з кодами,
презентація, приклади завдань (Quiz), ключові поняття, відповідники в програмах інших авторів, FAQ.
Потребує: /tmp/topics.json, /tmp/meta.json, /tmp/Ls.json (rebuild.sh), site/ktp.json, site/ktp_authors.json.
Список шляхів → /tmp/landing.json (для build_pages і sitemap)."""
import json, re, os, html
ROOT = '/home/claude/infohab'; B = 'https://urokinfo.com.ua'
os.chdir(ROOT)
E = lambda s: html.escape(str(s), quote=True)
clean = lambda s: html.unescape(re.sub(r'\s+', ' ', re.sub(r'<[^>]+>', ' ', str(s or ''))).strip())  # звичайний текст: знаки ' " < > кодує лише E()
D = json.load(open('/tmp/topics.json')); T = D['T']
M = json.load(open('/tmp/meta.json'))
LS = json.load(open('/tmp/Ls.json')) if os.path.exists('/tmp/Ls.json') else {}
KTP = json.load(open('site/ktp.json'))
from urllib.parse import quote
_CAT = {x['i']: x for x in json.load(open('site/catalog.json'))}
READYD = {}
READY = {}  # aid → код готового уроку (site/ready.json, tools/ready_lessons.py)
for _r in (json.load(open('site/ready.json')) if os.path.exists('site/ready.json') else []):
    for _b in _r['d']['b']:
        _u = _CAT.get(_b[0], {}).get('u', '')
        if _u.startswith('/a/'): READY.setdefault(_u.split('/')[2], _r['id']); READYD.setdefault(_r['id'], _r)
AU = json.load(open('site/ktp_authors.json'))
TT = json.load(open('site/tema_texts.json')) if os.path.exists('site/tema_texts.json') else {}  # окремий текст «Про тему» для кожної теми
SHORT = {'morze': 'Морзе, Барна', 'rivkind': 'Ривкінд та ін.', 'korsh': 'Коршунова, Завадський'}

def path_for(k, r, n): return f'/{k}-klas/rozdil-{r}/tema-{n}/'

# хто з інших авторів має тему, до якої підібрано цей код
alt = {}
for a, d in AU.items():
    for k, v in d['k'].items():
        for s in v['s']:
            for row in s['rows']:
                for m in row['m']:
                    alt.setdefault(m['c'], []).append((a, int(k), row['t']))

def seob(aid, h):
    try: s = open(f'a/{aid}/index.html', encoding='utf-8').read()
    except OSError: return []
    m = re.search(r'<h3>' + h + r'</h3><ul>(.*?)</ul>', s, re.S)
    return [x for x in re.findall(r'<li>(.*?)</li>', m.group(1), re.S)] if m else []

def plural(n, a, b, c):
    n = abs(n); return a if n % 10 == 1 and n % 100 != 11 else (b if 2 <= n % 10 <= 4 and not 12 <= n % 100 <= 14 else c)

from ih_style import BASE, cvars
from temy import temy_for
from dopysy import za_html
CSS = BASE + '''<style>.facts{display:flex;flex-wrap:wrap;gap:6px;margin:10px 0}.facts span{background:var(--surface-2);border-radius:99px;padding:3px 12px;font-size:14px;font-weight:600}
.cta{display:flex;flex-wrap:wrap;gap:8px;margin:10px 0 0}.btn{display:inline-flex;align-items:center;gap:6px;padding:10px 16px;border-radius:12px;border:1px solid var(--line);background:var(--surface);color:var(--ink);text-decoration:none;font-weight:800}.btn:hover{border-color:var(--c)}.btn.p{background:var(--c-btn,var(--c));border-color:var(--c-btn,var(--c));color:var(--c-on,#fff)}
table.plan{border-collapse:collapse;width:100%;font-size:15px}table.plan td{border-bottom:1px solid var(--line);padding:8px 6px;vertical-align:top}table.plan tr:last-child td{border-bottom:0}table.plan td:first-child{white-space:nowrap;font:700 13px "JetBrains Mono",monospace;color:var(--c);width:84px;padding-top:10px}
ul.ok{list-style:none;padding:0;margin:4px 0}ul.ok li{padding-left:26px;position:relative;margin:4px 0}ul.ok li::before{content:"✓";position:absolute;left:4px;color:var(--ok);font-weight:800}
ul.mt{list-style:none;padding:0;margin:0;background:var(--surface);border:1px solid var(--line);border-radius:12px}ul.mt li{padding:9px 14px;border-bottom:1px dashed var(--line)}ul.mt li:last-child{border-bottom:0}ul.mt a{font-weight:700;text-decoration:none}ul.mt a:hover{text-decoration:underline}
.cd{font:700 12px "JetBrains Mono",ui-monospace,monospace;padding:1px 6px;border-radius:6px;background:color-mix(in srgb,var(--c) 14%,transparent);color:var(--c);margin-left:6px;white-space:nowrap}
ol.q{padding-left:22px}ol.q li{margin:10px 0}ol.q .o{color:var(--muted);font-size:15px}details summary{cursor:pointer;color:var(--c);font-size:14px;font-weight:700}
.nx{display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;margin-top:26px}.nx a{font-weight:700;text-decoration:none;background:var(--surface);border:1px solid var(--line);border-radius:12px;padding:8px 12px}
.faq{background:var(--surface);border:1px solid var(--line);border-radius:12px;padding:4px 16px 10px}.faq h3{font-size:16px;margin:14px 0 2px}.faq p{margin:0 0 6px;color:var(--muted)}p.nt{font-size:14px;color:var(--muted)}h3.pl{margin:0 0 6px;font-size:17px}details.plp{margin-top:10px}details.plp summary{font-size:16px}
.yk{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin:14px 0 4px}.yk h2{grid-column:1/-1;margin:0;font-size:18px}.yk>div{display:flex;flex-direction:column;align-items:flex-start;gap:8px;border:2px solid var(--line);border-radius:16px;padding:14px 16px;background:var(--surface)}.yk>div.g{border-color:var(--c)}.yk h3{margin:0;font-size:18px;line-height:1.25}.yk p{margin:0 0 auto;font-size:16px}.yk p b{font-family:"JetBrains Mono",ui-monospace,monospace;font-size:1.12em}.yk .cta{margin:4px 0 0}
@media(max-width:640px){.yk{grid-template-columns:1fr}.btn{padding:9px 12px;font-size:15px}table.plan td:first-child{width:70px}}</style>'''

made = []
for ks, secs in KTP.items():
    k = int(ks)
    for si, sec in enumerate(secs):
        r = sec['r']
        if not isinstance(r, int): continue
        rows = sec['rows']
        for i, row in enumerate(rows):
            les = row.get('les') or {}
            m = re.match(r'/a/([A-Za-z0-9]+)/', les.get('u', ''))
            n = re.match(r'Т(\d+)', row.get('t', ''))
            if not (m and n): continue
            aid, num = m.group(1), int(n.group(1))
            if M.get(aid, {}).get('noindex'): continue
            title = clean(row['title']); code = les.get('c', ''); p = row.get('p') or ''
            L = LS.get(aid, {})
            topic = next((t for t in T if t['k'] == k and str(t.get('r')) == str(r) and t.get('t') == row['t']), {})
            story = clean(L.get('story') or topic.get('story') or '')
            slides = next((x['url'] for x in topic.get('res', []) if x.get('kind') == 'Слайди'), '')
            inside = seob(aid, 'Що всередині'); concepts = seob(aid, 'Ключові поняття')
            mis = L.get('mission') or {}
            mtitle = clean(mis.get('title', '')); mfmt = clean(mis.get('format', ''))
            if not mtitle:
                mm = next((clean(x) for x in inside if x.startswith('місія')), '')
                mtitle = re.sub(r'^місія\s*', '', mm).strip('«»').split('» —')[0].strip('«» ')
            nex = len(L.get('ex', [])) or 10
            norm = L.get('norm') or {}
            envs = [e for e in sec.get('env', []) if re.search(rf'\bТ{num}\b\.?', e['l'])] or []
            sec_env = [e for e in sec.get('env', []) if e not in envs]
            games = sec.get('game', [])
            prev_r = rows[i - 1] if i > 0 else None; next_r = rows[i + 1] if i + 1 < len(rows) else None
            path = path_for(k, r, num); url = B + path
            secname = sec['name']
            terms = [clean(re.sub(r'</b>.*', '', c)) for c in concepts][:8]
            # ---- тексти
            h1 = f'{title} — урок інформатики, {k} клас'
            ttl = next(x for x in [f'{title} — урок інформатики {k} клас: план і презентація', f'{title} — урок інформатики, {k} клас', f'{title} — інформатика {k} клас', title] if len(x) <= 65 or x == title)
            desc = f'Готовий урок «{title}» з інформатики для {k} класу НУШ (Біос, розділ {r}, тема {num}{", с. " + p if p else ""}): план на 45 хв, інтерактивні вправи, місія, тренажер і презентація. Без реєстрації.'
            if len(desc) > 160: desc = desc[:159].rsplit(' ', 1)[0] + '…'
            lead = (f'Розділ {r} «{E(secname)}», тема {num}' + (f', підручник Біос с. {E(p)}' if p else '') + '. ' + E(story))
            facts = ([f'Підручник с. {p}'] if p else []) + ['45 хв', 'без реєстрації'] + ([f'код {code}'] if code else [])
            # план уроку — той самий, що в «Провести урок» і Конструкторі (site/ready.json): базовий і, де є середовище, з практикою
            rdd = READYD.get(READY.get(aid)) or {}
            vst = 'Учні відкривають urokinfo.com.ua і вводять код із 5 цифр, який покаже Пульт.' + (f' Без оцінок досить коду <b>{E(code)}</b>.' if code else '')
            def rows_of(bl):
                t, out_ = 0, []
                for z in bl:
                    c = _CAT.get(z[0]) or {}; y = c.get('y')
                    if y == 'slides' or z[0] == '_' and 'Пояснення' in z[3]:
                        x = 'Нове: ' + ('презентація на екрані й ' if y else '') + 'картки з поняттями' + (f' ({", ".join(E(w) for w in terms[:4])}…)' if terms else '') + '.'
                    elif y == 'ex':
                        nr = rdd.get('nr'); zz = z[1] - sum(nr) if nr else 0
                        x = (f'Інтерактивний урок: розминка на повторення, {nex} вправ' + (f' ({nr[0]} хв)' if nr else '') + ' і місія' + (f' «{E(mtitle)}»' if mtitle else '') + (f' ({nr[1]} хв)' if nr else '')
                             + ('.' if zz <= 0 else f'. Ще {zz} хв запасу для тих, хто читає повільніше.'))
                    elif y == 'env': x = f'Практика: <a href="{E(c["u"])}">{E(c["ti"])}</a>. Хто не встиг, закінчить удома.'
                    elif y == 'game': x = f'Гра всім класом: <a href="{E(c["u"])}">{E(c["ti"])}</a>.'
                    elif 'Вхід' in z[3]: x = vst
                    else: x = 'Підсумок: оцінки вже у вашому Пульті. Без коду з 5 цифр учні показують картку результату. Рефлексія: що нового, що було складно.'
                    out_.append((f'{t}–{t + z[1]} хв', x)); t += z[1]
                return ''.join(f'<tr><td>{a_}</td><td>{b_}</td></tr>' for a_, b_ in out_)
            goals = []
            if terms: goals.append('пояснює поняття: ' + ', '.join(E(t) for t in terms[:6]))
            goals.append(f'застосовує знання теми «{E(title)}» у практичній сюжетній задачі')
            if rdd.get('p'): goals.append('виконує практичні дії в середовищі, що імітує справжню програму чи сервіс')
            goals.append('бачить, з чого складається оцінка')
            # приклади завдань (з даних уроку)
            qs = []
            for e in (L.get('ex') or []):
                if e.get('type') == 'choice' and isinstance(e.get('a'), int) and e.get('o'):
                    qs.append((clean(e['q']), [clean(o) for o in e['o']], clean(e['o'][e['a']])))
                elif e.get('type') == 'input' and e.get('a'):
                    qs.append((clean(e['q']), [], clean(e['a'][0] if isinstance(e['a'], list) else e['a'])))
                if len(qs) >= 4: break
            # інші програми
            al = []
            for a, kk, tt in alt.get(code, []):
                s = f'<a href="/ktp/{kk}/{a}/">{SHORT[a]}, {kk} клас</a>: «{E(tt)}»'
                if s not in al: al.append(s)
            # ---- HTML
            hero = f'<div class="facts">' + ''.join(f'<span>{E(x)}</span>' for x in facts) + '</div>'
            # вибір учителя: потренуватися за кодом теми чи отримати оцінки за кодом із 5 цифр (аудит, робота 1)
            rd = READY.get(aid)
            hero += ('<section class="yk" aria-labelledby="ykH"><h2 id="ykH">Як проведете урок?</h2>'
                     f'<div><h3>Просто потренуватися</h3><p>Дайте учням код <b>{E(code)}</b>. Свою оцінку кожен бачить на екрані, до вас вона сама не приходить. Учень може показати картку результату.</p><div class="cta"><a class="btn" href="/a/{aid}/">▶ Відкрити урок для учнів</a></div></div>'
                     '<div class="g"><h3>Отримати оцінки</h3><p>Сайт покаже код із <b>5</b> цифр. Учні вводять його' + (f' замість {E(code)}' if code else '') + ', і оцінки самі приходять вам у Пульт і в журнал.</p><div class="cta">'
                     + (f'<a class="btn p" href="/konstruktor/#r={rd}&go=1">📡 Почати урок з оцінками</a><a class="btn" href="/konstruktor/#r={rd}&go=hw">📚 Задати додому</a>' if rd else '<a class="btn p" href="/pult/">📡 Відкрити Пульт</a>') + '</div></div></section>')
            hero += '<div class="cta">' + (f'<a class="btn" href="{E(slides)}" target="_blank" rel="noopener">🖥 Презентація для вчителя</a>' if slides else '') + (f'<a class="btn" href="/konstruktor/#r={rd}">🧩 Змінити план у Конструкторі</a>' if rd else '') + '</div>'
            hero += ('<div class="cta"><span class="ush"><a class="cr" target="_blank" rel="noopener" href="https://classroom.google.com/share?url=' + quote(f'{B}/a/{aid}/', safe='') + '&title=' + quote(title, safe='') + '&body=' + quote('Відкрий урок, пройди розминку, вправи й місію, а наприкінці натисни «Надіслати вчителю», збережи картку результату й прикріпи її сюди.', safe='') + '&itemtype=assignment">🏫 Поділитися в Classroom</a>'
                     + f'<button type="button" class="col" data-u="{B}{path_for(k, r, num)}" data-t="{E(title)}">👩‍🏫 Надіслати колезі</button></span></div>')
            body = ''
            if TT.get(f'{k}-{r}-{num}'): body += f'<h2>Про тему «{E(title)}»</h2><p>{E(TT[f"{k}-{r}-{num}"])}</p>'
            if aid in READY:  # «Пакет уроку»: усе, що потрібно на урок, і кнопка «усе в Конструктор»
                ICO = {'slides': '🖥', 'ex': '📘', 'env': '🧪', 'game': '🎮', 'proj': '🛠️'}
                pk = []
                for z in rdd['d']['b'][:-1] + [q for q in rdd.get('p', []) + [[rdd.get('e')]] if (_CAT.get(q[0]) or {}).get('y') == 'env']:
                    c = _CAT.get(z[0])
                    if c: pk.append(f'<li><a href="{E(c["u"])}"' + (' target="_blank" rel="noopener"' if c['u'].startswith('http') else '') + f'>{ICO.get(c["y"], "📄")} {E(c["n"])}: {E(c["ti"])}</a></li>')
                body += ('<h2>📦 Пакет уроку</h2><div class="card"><p>Усі матеріали теми в одному місці. Скільки на що відвести часу, видно в плані нижче.</p>'
                         f'<ul class="ok">{"".join(pk)}</ul></div>')
            if rdd:
                T_ = sum(z[1] for z in rdd['d']['b']); nr = rdd.get('nr')
                body += f'<h2>План уроку на {T_} хвилин</h2><div class="card">' + ('<h3 class="pl">Базовий</h3>' if rdd.get('p') else '') + f'<table class="plan">{rows_of(rdd["d"]["b"])}</table></div>'
                if rdd.get('p'):
                    en = next(_CAT[z[0]]['ti'] for z in rdd['p'] if (_CAT.get(z[0]) or {}).get('y') == 'env')
                    body += (f'<details class="card plp"><summary>З практикою: {E(en)} замість гри, теж {T_} хвилин</summary><table class="plan">{rows_of(rdd["p"])}</table>'
                             f'<p class="cta"><a class="btn" href="/konstruktor/#r={rd}&p=1">🧩 Відкрити цей план у Конструкторі</a></p></details>')
                if nr: body += f'<p class="nt">На сам інтерактивний урок норма {sum(nr)} хв.</p>'
                # скорочений урок (site/korotko.js): той самий план на 35 або 30 хвилин
                body += f'<p class="sk">Урок скорочено? Візьміть цю ж тему за <a href="/provesty/#r={rd}&t=35">35 хвилин</a> або <a href="/provesty/#r={rd}&t=30">30 хвилин</a>.</p>'
            body += '<h2>Очікувані результати</h2><p>Після уроку учень:</p><ul class="ok">' + ''.join(f'<li>{g}</li>' for g in goals) + '</ul>'
            if inside: body += '<h2>Що є в інтерактивному уроці</h2><ul class="ok">' + ''.join(f'<li>{x}</li>' for x in inside) + '</ul>'
            mats = [f'<li><a href="/a/{aid}/">Інтерактивний урок «{E(title)}»</a><span class="cd">{E(code)}</span></li>']
            mats += [f'<li><a href="{E(e["u"])}">Тренажер: {E(e["l"])}</a><span class="cd">{E(e["c"])}</span></li>' for e in envs]
            if slides: mats.append(f'<li><a href="{E(slides)}" target="_blank" rel="noopener">Презентація Canva (для вчителя)</a></li>')
            mats += [f'<li><a href="{E(g["u"])}">{E(g["l"])}</a> — гра на великий екран для повторення розділу</li>' for g in games[:1]]
            mats += [f'<li><a href="{E(e["u"])}">Також у розділі: {E(e["l"])}</a><span class="cd">{E(e["c"])}</span></li>' for e in sec_env[:3]]
            mats += [f'<li><a href="{E(x["u"])}">Практичний проєкт розділу: {E(x["l"])}</a><span class="cd">{E(x.get("c",""))}</span></li>' for x in sec.get('proj', [])[:1]]
            body += '<h2>Матеріали до уроку</h2><ul class="mt">' + ''.join(mats) + '</ul><p class="nt">Код біля матеріалу учні вводять на головній urokinfo.com.ua — і одразу потрапляють на потрібну сторінку. Оцінки за таким кодом учень бачить лише в себе.</p>'
            if qs:
                body += '<h2>Приклади завдань з уроку</h2><p style="color:var(--mut);font-size:15px">У самому уроці вправи щоразу інші: змінюються варіанти, порядок і числа.</p><ol class="q">'
                for q, o, a in qs:
                    body += f'<li>{E(q)}' + (f'<div class="o">{" · ".join(E(x) for x in o)}</div>' if o else '') + f'<details><summary>Відповідь</summary>{E(a)}</details></li>'
                body += '</ol>'
            if concepts: body += '<h2>Ключові поняття</h2><ul class="mt">' + ''.join(f'<li>{c}</li>' for c in concepts) + '</ul>'
            if al: body += '<h2>Працюєте за іншою програмою?</h2><p>Цей урок підходить до тем:</p><ul>' + ''.join(f'<li>{x}</li>' for x in al[:6]) + '</ul>'
            faq = [(f'Чи потрібна учням реєстрація для уроку «{title}»?', f'Ні. Учні відкривають urokinfo.com.ua, вводять код {code} і працюють у браузері на телефоні чи комп\'ютері. Акаунти не потрібні.'),
                   ('Як побачити результати учнів?', 'Натисніть «Почати урок з оцінками» і дайте учням код із 5 цифр: результати кожного з’являються в Пульті наживо, з помилками за кожним завданням, і лишаються в журналі на вашому комп’ютері. За кодом ' + str(code) + ' оцінки до вас не надходять: учень може показати картку результату з кодом перевірки.'),
                   ('Чи можна дати цей урок як домашнє завдання?', 'Так. Натисніть «Задати додому» і вкажіть термін здачі: учні отримають код із 5 цифр, а ви побачите, хто здав і де помилявся.'),
                   (f'Чи є презентація й КТП до теми «{title}»?', ('Так, презентація Canva для вчителя є в матеріалах вище. ' if slides else '') + f'Тема входить у готове КТП для {k} класу з датами — його можна завантажити для Word або Excel.')]
            body += '<h2>Питання вчителів</h2><div class="faq">' + ''.join(f'<h3>{E(q)}</h3><p>{E(a)}</p>' for q, a in faq) + '</div>'
            body += za_html(aid, 'h2')
            tg = temy_for(k, r, row['t'], title)
            if tg: body += '<h2>Ця тема в інших класах</h2><p>Уроки, тренажери й ігри на цю тему з різних класів: для повторення, для сильніших учнів або щоб побачити, що діти вже проходили.</p><div class="cta">' + ''.join(f'<a class="btn" href="{u}">🗂️ {E(nm)}</a>' for u, nm in tg) + '</div>'
            body += '<div class="nx">' + (f'<a href="{path_for(k, r, int(re.match(r"Т(\d+)", prev_r["t"]).group(1)))}">← {E(clean(prev_r["title"]))}</a>' if prev_r and re.match(r'Т\d', prev_r.get('t', '')) and (prev_r.get('les') or {}).get('u') else '<span></span>') + \
                    (f'<a href="{path_for(k, r, int(re.match(r"Т(\d+)", next_r["t"]).group(1)))}">{E(clean(next_r["title"]))} →</a>' if next_r and re.match(r'Т\d', next_r.get('t', '')) and (next_r.get('les') or {}).get('u') else '') + '</div>'
            # ---- schema.org
            crumbs = [('Головна', '/'), (f'{k} клас', f'/{k}-klas/'), (f'Розділ {r}. {secname}', f'/{k}-klas/rozdil-{r}/'), (title, path)]
            ld = [{"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [{"@type": "ListItem", "position": j + 1, "name": nm, "item": B + u} for j, (nm, u) in enumerate(crumbs)]},
                  {"@context": "https://schema.org", "@type": "LearningResource", "name": f'{title} — урок інформатики, {k} клас', "description": desc, "url": url, "inLanguage": "uk",
                   "isAccessibleForFree": True, "educationalLevel": f'{k} клас', "about": "Інформатика", "timeRequired": "PT45M", "learningResourceType": ["План уроку", "Інтерактивний урок", "Вправи"],
                   "teaches": terms[:8] or [title], "audience": {"@type": "EducationalAudience", "educationalRole": "teacher"},
                   "isPartOf": {"@type": "Course", "name": f"Інформатика {k} клас", "url": f"{B}/{k}-klas/"}, "hasPart": {"@type": "LearningResource", "name": title, "url": f"{B}/a/{aid}/"}},
                  {"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": q, "acceptedAnswer": {"@type": "Answer", "text": a}} for q, a in faq]}]
            if qs:
                ld.append({"@context": "https://schema.org", "@type": "Quiz", "name": f'Приклади завдань: {title}', "about": title, "educationalLevel": f'{k} клас', "inLanguage": "uk",
                           "hasPart": [{"@type": "Question", "name": q, "eduQuestionType": "Multiple choice" if o else "Short answer", "acceptedAnswer": {"@type": "Answer", "text": a}} for q, o, a in qs]})
            bc = ' › '.join(f'<a href="{u}">{E(nm)}</a>' if j < len(crumbs) - 1 else E(nm) for j, (nm, u) in enumerate(crumbs))
            h = f'''<!DOCTYPE html><html lang="uk"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{E(ttl)}</title><meta name="description" content="{E(desc)}"><link rel="canonical" href="{url}"><link rel="icon" href="/favicon.svg" type="image/svg+xml"><link rel="stylesheet" href="/site/fonts.css">
<meta property="og:type" content="article"><meta property="og:site_name" content="Інтерактивні уроки інформатики"><meta property="og:locale" content="uk_UA"><meta property="og:title" content="{E(ttl)}"><meta property="og:description" content="{E(desc)}"><meta property="og:url" content="{url}">
{"".join(f'<script type="application/ld+json">{json.dumps(x, ensure_ascii=False)}</script>' for x in ld)}{CSS}{cvars(k)}</head><body><main><nav class="bc">{bc}</nav><header class="hero"><span class="badge">{k} клас · розділ {r} · тема {num}</span><h1>{E(h1)}</h1><p class="lead">{lead}</p>{hero}</header>{body}
<footer>Безкоштовні інтерактивні уроки інформатики для 2–11 класу за підручниками «Біос». <a href="/{k}-klas/rozdil-{r}/">Усі теми розділу</a> · <a href="/ktp/{k}/">КТП {k} клас</a> · <a href="/tema/">Теми</a> · <a href="/">Головна</a></footer></main><script src="/site/share.js" defer></script><script src="/site/nav.js" defer></script></body></html>'''
            os.makedirs(ROOT + path, exist_ok=True)
            open(ROOT + path + 'index.html', 'w', encoding='utf-8').write(h)
            made.append({"k": k, "r": r, "t": row['t'], "aid": aid, "path": path})
# посилання на посадкові сторінки: зі сторінок розділів і з блоку «Про цей урок»
import datetime
today = datetime.date.today().isoformat()
for x in made:
    k, r, tt, aid, path = x['k'], x['r'], x['t'], x['aid'], x['path']
    sp = f'{ROOT}/{k}-klas/rozdil-{r}/index.html'
    if os.path.exists(sp):
        s = open(sp, encoding='utf-8').read()
        s2 = re.sub(r'<h3>(' + re.escape(tt) + r' · )([^<]+)</h3>', lambda m: f'<h3>{m.group(1)}{m.group(2)} <a href="{path}" style="font-size:13px;font-weight:600">план уроку →</a></h3>', s, count=1)
        if s2 != s: open(sp, 'w', encoding='utf-8').write(s2)
    # нові сторінки класу й розділу: заглушка <!--lp:r:Т1--> у блоці «Учителю»
    for fp in (f'{ROOT}/{k}-klas/index.html', sp):
        if not os.path.exists(fp): continue
        s = open(fp, encoding='utf-8').read()
        s2 = s.replace(f'<!--lp:{r}:{tt}-->', f'<li><span class="ic">🧭</span><span class="lb"><small>Сторінка теми</small><a href="{path}">План уроку й питання вчителів</a></span></li>')
        if s2 != s: open(fp, 'w', encoding='utf-8').write(s2)
    lp = f'{ROOT}/a/{aid}/index.html'
    s = open(lp, encoding='utf-8').read()
    if 'class="lp"' not in s and '<!--seobody-->' in s:
        s2 = re.sub(r'(<section class="uis[^"]*"[^>]*>.*?<div class="nx">)', lambda m: m.group(1) + f'<a class="lp" href="{path}">📋 План уроку для вчителя</a>', s, count=1, flags=re.S)
        if s2 != s: open(lp, 'w', encoding='utf-8').write(s2)
sm = open(f'{ROOT}/sitemap.xml', encoding='utf-8').read()
add = ''.join(f'<url><loc>{B}{x["path"]}</loc><lastmod>{today}</lastmod><priority>0.8</priority></url>\n' for x in made if f'{B}{x["path"]}<' not in sm)
if add:
    sm = sm.replace('</urlset>', add + '</urlset>'); open(f'{ROOT}/sitemap.xml', 'w', encoding='utf-8').write(sm)
json.dump(made, open('/tmp/landing.json', 'w'), ensure_ascii=False)
print('landing', len(made))
