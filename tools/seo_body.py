# Статичний блок «Про цей матеріал» для сторінок a/<id>/.
# Навіщо: движок уроку малює все в порожній <div id="app"> через JS, тому в HTML,
# який першим отримує Google, немає ані тексту, ані посилань → 300 сторінок висіли
# у Search Console як «Виявлено – наразі не проіндексовано».
# Блок видимий (внизу сторінки), корисний учителю і містить: крихти, опис, сюжет,
# ключові поняття з карток, сторінки підручника, сусідні теми розділу.
# Потребує /tmp/topics.json (rebuild.sh), /tmp/meta.json (seo_meta.py), /tmp/Ls.json (extract_L.js).
# Ідемпотентний: блок між <!--seobody--> і <!--/seobody--> перезаписується.
import json, re, os, html
os.chdir('/home/claude/infohab')
E = lambda s: html.escape(str(s), quote=True)
D = json.load(open('/tmp/topics.json')); T = D['T']; S = D['S']
M = json.load(open('/tmp/meta.json'))
LS = json.load(open('/tmp/Ls.json')) if os.path.exists('/tmp/Ls.json') else {}

CL = {0: ('instrumenty', 'Інструменти для уроку'), 1: ('chytannia', 'Читання'), 2: ('2-klas', '2 клас'), 3: ('3-klas', '3 клас'),
      4: ('4-klas', '4 клас'), 5: ('5-klas', '5 клас'), 6: ('6-klas', '6 клас'), 7: ('7-klas', '7 клас'), 8: ('8-klas', '8 клас'),
      9: ('9-klas', '9 клас'), 10: ('10-11-klas', '10–11 клас'), 12: ('matematyka', 'Математика')}
SECSLUG = {'g': 'ihry', 'p': 'praktychni', 'a': 'uroky', 'x': 'pidsumok'}
def sslug(r): return f'rozdil-{r}' if isinstance(r, int) else SECSLUG.get(r, str(r))
def secname(k, r):
    for s in S.get(str(k), []):
        if str(s[0]) == str(r): return s[1]
    return None
def clean(s): return html.unescape(re.sub(r'\s+', ' ', re.sub(r'<[^>]+>', ' ', str(s or ''))).strip())  # знаки < > ' кодує лише E()
def aid(u):
    m = re.match(r'(?:\.\./|/)?a/([A-Za-z0-9]+)/', u or ''); return m.group(1) if m else None

# де використовується кожна сторінка + порядок тем у розділі
uses, order = {}, {}
for t in T:
    for r in t.get('res', []):
        i = aid(r.get('url'))
        if not i: continue
        uses.setdefault(i, []).append((t, r))
        if r.get('who') != 't' and r.get('kind') != 'Архів':
            order.setdefault((t['k'], t['r']), [])
            if i not in [x[0] for x in order[(t['k'], t['r'])]]:
                order[(t['k'], t['r'])].append((i, clean(t['title']), clean(r.get('label'))))

import sys; sys.path.insert(0, '/home/claude/infohab/tools')
from ih_style import KC
from temy import temy_for, MAPS
from dopysy import dopys, za_html
# Блок «Про цей урок» у стилі «Інфо-хаб»: токени лише всередині .uis (сторінка уроку має власну палітру),
# колір класу — клас .kN на секції. Тексти й розмітка блоку не залежать від стилю.
CSS = ('<style>.uis{--u-bg:#fff;--u-2:#e9edf5;--u-ink:#18202f;--u-mut:#5b6578;--u-line:#dfe4ee;--u-c:#2f5bea;'
       'box-sizing:border-box;width:calc(100% - 20px);max-width:860px;margin:28px auto 20px;padding:12px 18px 14px;border:1px solid var(--u-line);border-top:4px solid var(--u-c);border-radius:16px;'
       'font:15px/1.55 Nunito,system-ui,sans-serif;color:var(--u-mut);background:var(--u-bg);text-align:left}'
       + ''.join(f'.uis.k{k}{{--u-c:{v[0]}}}' for k, v in KC.items()) +
       '.uis a{color:var(--u-c);font-weight:700;text-decoration:none}.uis a:hover{text-decoration:underline}'
       '.uis h1,.uis h2{font:700 18px/1.3 Unbounded,Nunito,system-ui,sans-serif;color:var(--u-ink);margin:8px 0 8px;letter-spacing:-.01em}'
       '.uis h3{font:800 13px Nunito,system-ui,sans-serif;text-transform:uppercase;letter-spacing:.07em;color:var(--u-mut);margin:16px 0 6px}'
       '.uis .bc{font-size:13px;color:var(--u-mut)}.uis .bc a{color:var(--u-mut);font-weight:400;text-decoration:underline}.uis b{color:var(--u-ink)}'
       '.uis details{margin-top:8px}.uis summary{cursor:pointer;font:800 14px Nunito,system-ui,sans-serif;color:var(--u-ink);padding:6px 12px;border-radius:999px;background:var(--u-2);display:inline-block;list-style-position:inside}'
       '.uis summary:hover{color:var(--u-c)}.uis details[open] summary{margin-bottom:6px}'
       '.uis ul{margin:4px 0;padding-left:20px;display:block}.uis li{display:list-item;margin:3px 0}.uis li[aria-current]{font-weight:800;color:var(--u-ink)}'
       '.uis .nx{display:flex;gap:8px;flex-wrap:wrap;margin-top:8px}.uis .nx a{padding:5px 12px;border:1px solid var(--u-line);border-radius:12px;background:var(--u-bg)}'
       '@media (prefers-color-scheme:dark){.uis{--u-bg:#1a1f2a;--u-2:#232a38;--u-ink:#e8ecf4;--u-mut:#9aa4b6;--u-line:#2b3242;--u-c:#7d9bff}'
       + ''.join(f'.uis.k{k}{{--u-c:{v[1]}}}' for k, v in KC.items()) + '}</style>')

def block(i):
    m = M.get(i); us = uses.get(i, [])
    if not m or m.get('noindex'): return None
    studs = [x for x in us if x[1].get('who') != 't' and x[1].get('kind') != 'Архів'] or us
    L = LS.get(i) or {}
    if L.get('_err'): L = {}
    p = []
    ctx = studs[0] if studs else None
    # крихти
    bc = ['<a href="/">Головна</a>']
    if ctx and ctx[0]['k'] in CL:
        k, r = ctx[0]['k'], ctx[0]['r']; slug, cname = CL[k]
        bc.append(f'<a href="/{slug}/">{E(cname)}</a>')
        sn = secname(k, r)
        if sn and os.path.exists(f'{slug}/{sslug(r)}/index.html'):
            bc.append(f'<a href="/{slug}/{sslug(r)}/">{E(("Розділ %s. " % r) if isinstance(r, int) else "")}{E(sn)}</a>')
    else:
        bc.append('<a href="/vse/">Усі матеріали</a>')
    # H1 — у видимій частині блоку (SEO-аудит: назва уроку має бути в H1), якщо на сторінці свого H1 немає
    top = '<nav class="bc" aria-label="Навігація">' + ' › '.join(bc) + '</nav>' + ('' if HAS_H1.get(i) else f'<h1>{E(m["name"])}</h1>'); nxh = ''
    if HAS_H1.get(i): p.append(f'<h2>{E(m["name"])}</h2>')
    p.append(f'<p>{E(m["desc"])}</p>')
    story = clean(L.get('story'))
    if story: p.append(f'<p>{E(story)}</p>')
    p += dopys(i, ctx, [x[1] for x in order.get((ctx[0]['k'], ctx[0]['r']), [])] if ctx else [])
    # що всередині
    items = []
    if L:
        n_ex, n_w = len(L.get('ex') or []), len(L.get('warm') or [])
        ms = L.get('mission') or {}
        if n_w: items.append(f'розминка на повторення ({n_w} питання)')
        if L.get('cards'): items.append(f'картки з поняттями ({len(L["cards"])})')
        if n_ex: items.append(f'{n_ex} інтерактивних вправ із різними варіантами при кожному проходженні')
        if ms.get('title'): items.append(f'місія «{clean(ms["title"])}»' + (f' — {clean(ms.get("format"))}' if ms.get('format') else ''))
        items.append('оцінка за точність, час на неї не впливає, результат можна надіслати вчителю')
    else:
        for t, r in studs[:4]:
            lab = clean(r.get('label'))
            if lab and lab not in items: items.append(lab)
    if items:
        p.append('<h3>Що всередині</h3><ul>' + ''.join(f'<li>{E(x)}</li>' for x in items) + '</ul>')
    cards = L.get('cards') or []
    if cards:
        p.append('<h3>Ключові поняття</h3><ul>' + ''.join(
            f'<li><b>{E(clean(c[0]) or str(c[0]))}</b> — {E(clean(c[1]))}</li>' for c in cards[:15] if isinstance(c, list) and len(c) >= 2) + '</ul>')
    if L.get('pages'):
        p.append(f'<p>За підручником «Інформатика» (Біос), {E(L.get("grade") or (ctx[0]["k"] if ctx else ""))} клас, с. {E(L["pages"])}. '
                 'Працює в браузері на комп\'ютері, планшеті й телефоні — без реєстрації.</p>')
    p.append(za_html(i))
    # інші контексти (ігри для кількох класів)
    others = [(t, r) for t, r in studs[1:] if t['k'] in CL]
    if others:
        seen = set(); li = []
        for t, r in others:
            key = (t['k'], t['r'])
            if key in seen: continue
            seen.add(key); slug, cname = CL[t['k']]; sn = secname(t['k'], t['r'])
            # розділ може не мати власної сторінки (напр. «uroky» у 2 класі) — тоді посилання на сторінку класу
            href = f'/{slug}/{sslug(t["r"])}/' if os.path.exists(f'{slug}/{sslug(t["r"])}/index.html') else f'/{slug}/'
            li.append(f'<li><a href="{href}">{E(cname)}' + (f' — {E(sn)}' if sn else '') + f'</a>: {E(clean(t["title"]))}</li>')
        if li: p.append('<h3>Також використовується</h3><ul>' + ''.join(li[:8]) + '</ul>')
    # сусідні теми розділу
    if ctx:
        lst = order.get((ctx[0]['k'], ctx[0]['r']), [])
        ids = [x[0] for x in lst]
        if len(lst) > 1:
            li = []; same = [x[1] for x in lst]
            for j, tt, lab in lst[:20]:
                name = lab if lab and same.count(tt) > 1 else tt if tt else lab  # «Практичні роботи Тимка» ×10 → назва самої роботи
                li.append(f'<li aria-current="page">{E(name)}</li>' if j == i else f'<li><a href="/a/{j}/">{E(name)}</a></li>')
            p.append('<h3>Інші теми розділу</h3><ul>' + ''.join(li) + '</ul>')
            if i in ids:
                x = ids.index(i); nx = []; nm = lambda y: y[2] if y[2] and same.count(y[1]) > 1 else y[1]
                if x > 0: nx.append(f'<a href="/a/{ids[x-1]}/" rel="prev">← {E(nm(lst[x-1]))}</a>')
                if x < len(ids) - 1: nx.append(f'<a href="/a/{ids[x+1]}/" rel="next">{E(nm(lst[x+1]))} →</a>')
                if nx: nxh = '<div class="nx">' + ''.join(nx) + '</div>'
    # добірки за темою: той самий матеріал в інших класах (tools/temy.py)
    tg = []
    if i not in MAPS:
        for t, r in studs:
            for x in temy_for(t['k'], t['r'], t.get('t'), clean(t['title'])):
                if x not in tg: tg.append(x)
    if tg: nxh += '<div class="nx" style="align-items:center"><b>🗂️ Більше на цю тему:</b>' + ''.join(f'<a href="{u}">{E(n)}</a>' for u, n in tg[:2]) + '</div>'
    p.append('<p class="bc"><a href="/vse/">Усі матеріали</a> · <a href="/kody/">Коди уроків</a> · <a href="/vchyteliu/">Як провести урок</a></p>')
    # 📚 Google Classroom: учитель одним натиском задає урок класу (офіційне посилання Classroom, без входу й ключів)
    from urllib.parse import quote as _q
    crh = ('https://classroom.google.com/share?url=' + _q(f'https://urokinfo.com.ua/a/{i}/', safe='') + '&title=' + _q(clean(m['name'])[:100], safe='')
           + '&body=' + _q('Відкрий урок, пройди розминку, вправи й місію, а наприкінці натисни «Надіслати вчителю», збережи картку результату й прикріпи її сюди.', safe='') + '&itemtype=assignment')
    crb = ('<p class="ucr" style="margin:8px 0 2px"><a class="cr" target="_blank" rel="noopener" href="' + E(crh) + '" style="display:inline-flex;align-items:center;gap:6px;border:2px solid #1e8e3e;border-radius:999px;padding:6px 14px;color:#1e7a36;font-weight:800;text-decoration:none">'
           '📚 Задати в Google Classroom</a></p>')
    return ('<!--seobody-->' + CSS + '<section class="uis' + (f' k{ctx[0]["k"]}' if ctx and ctx[0]['k'] in KC else '') + '" aria-label="Про цей матеріал">' + top + nxh + crb +
            '<details><summary>ℹ️ Про цей урок (для вчителя)</summary>' + ''.join(p) + '</details></section><!--/seobody-->')

HAS_H1 = {}
for i in os.listdir('a'):
    f = f'a/{i}/index.html'
    if os.path.isfile(f):
        HAS_H1[i] = bool(re.search(r'<h1[\s>]', re.sub(r'<script[\s\S]*?</script>|<!--seobody-->.*?<!--/seobody-->', '', open(f, encoding='utf8').read(), flags=re.S)))
n = skip = 0
for i in sorted(os.listdir('a')):
    f = f'a/{i}/index.html'
    if not os.path.isfile(f): continue
    s = open(f, encoding='utf8').read()
    s2 = re.sub(r'<!--seobody-->.*?<!--/seobody-->', '', s, flags=re.S)
    b = block(i)
    if b:
        j = s2.rfind('</body>')  # останній: перші </body> бувають у JS-рядках (srcdoc, вправи з HTML)
        s2 = s2[:j] + b + s2[j:] if j >= 0 else s2 + b
        n += 1
    else: skip += 1
    if s2 != s: open(f, 'w', encoding='utf8').write(s2)
print('seobody', n, 'skip', skip)
