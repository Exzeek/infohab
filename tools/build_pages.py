import json,re,html,os
from vidminky import pl
D=json.load(open('/tmp/topics.json'));T=D['T'];S=D['S']
M=json.load(open('/tmp/meta.json'))
PR=json.load(open('/home/claude/infohab/tools/data/prohrama.json'))
ROOT='/home/claude/infohab';B='https://urokinfo.com.ua'
E=lambda s:html.escape(str(s),quote=True)
clean=lambda s:re.sub(r'<[^>]+>','',str(s or '')).strip()
CL={0:('instrumenty','Інструменти для уроку'),1:('chytannia','Читання'),2:('2-klas','2 клас'),3:('3-klas','3 клас'),4:('4-klas','4 клас'),5:('5-klas','5 клас'),6:('6-klas','6 клас'),7:('7-klas','7 клас'),8:('8-klas','8 клас'),9:('9-klas','9 клас'),10:('10-11-klas','10–11 клас'),12:('matematyka','Математика')}
ORDER=[2,3,4,5,6,7,8,9,10,12,1,0]
SECSLUG={'g':'ihry','p':'praktychni','a':'uroky','x':'pidsumok'}
def sslug(r): return f'rozdil-{r}' if isinstance(r,int) else SECSLUG.get(r,str(r))
def res_url(u):
  if re.match(r'https?://',u): return u,True
  return '/'+u.lstrip('/'),False
# дизайн-система «Інфо-хаб»: токени, шрифти й кольори класів (project/tokens.json); 2, 7 і 10 класи токенів не мають — додано свої
KC={2:('#d9480f','#ff922b'),3:('#1e8fd6','#5ab6f0'),4:('#7a4fd8','#a98af0'),5:('#c2255c','#f06595'),6:('#2f9e4f','#5cc77a'),7:('#3b5bdb','#7c94ff'),8:('#e0661b','#f59152'),9:('#0f8a8a','#3cc0bf'),10:('#5f3dc4','#b197fc')}
CSS='''<link rel="stylesheet" href="/site/fonts.css"><style>:root{--bg:#f4f6fb;--surface:#fff;--surface-2:#e9edf5;--ink:#18202f;--muted:#5b6578;--line:#dfe4ee;--accent:#2f5bea;--c:var(--accent);--send:#ffb020;--ok:#276b2b;
--fg:var(--ink);--mut:var(--muted);--card:var(--surface);--acc:var(--c)}
@media(prefers-color-scheme:dark){:root{--bg:#11141b;--surface:#1a1f2a;--surface-2:#232a38;--ink:#e8ecf4;--muted:#9aa4b6;--line:#2b3242;--accent:#7d9bff;--ok:#5cc77a}}
*{box-sizing:border-box}html{scroll-padding-top:110px}body{margin:0;font:16px/1.55 Nunito,system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;background:var(--bg);color:var(--ink)}main{max-width:1040px;margin:auto;padding:14px 16px 48px}
a{color:var(--c)}nav.bc{font-size:14px;color:var(--muted)}nav.bc a{color:var(--muted)}
h1{font:700 clamp(22px,3.6vw,32px)/1.18 Unbounded,Nunito,sans-serif;margin:8px 0 8px;letter-spacing:-.01em}h2{font:700 19px/1.25 Unbounded,Nunito,sans-serif;margin:30px 0 10px}
p.lead{color:var(--muted);max-width:72ch;margin:0 0 10px}
.hero{background:var(--surface);border:1px solid var(--line);border-top:6px solid var(--c);border-radius:16px;padding:14px 18px 12px;margin:10px 0 14px}
.badge{display:inline-flex;align-items:center;gap:6px;font:800 12px Nunito,sans-serif;text-transform:uppercase;letter-spacing:.06em;color:#fff;background:var(--c);border-radius:999px;padding:3px 10px}
.cl{display:flex;flex-wrap:wrap;gap:6px;margin:10px 0 0}.cl a{padding:4px 12px;border-radius:999px;background:var(--surface-2);text-decoration:none;color:var(--ink);font-size:14px;font-weight:600}.cl a.on{background:var(--c);color:#fff}
.sb{position:sticky;top:52px;z-index:20;display:flex;gap:6px;overflow-x:auto;scrollbar-width:none;padding:8px 2px;margin:0 -2px 6px;background:color-mix(in srgb,var(--bg) 92%,transparent);backdrop-filter:blur(6px)}.sb::-webkit-scrollbar{display:none}
.sb a{flex:none;padding:6px 12px;border-radius:999px;border:1px solid var(--line);background:var(--surface);text-decoration:none;color:var(--ink);font:700 14px Nunito,sans-serif;white-space:nowrap}.sb a b{color:var(--c)}.sb a.on{background:var(--c-btn,var(--c));border-color:var(--c-btn,var(--c));color:var(--c-on,#fff)}.sb a.on b{color:var(--c-on,#fff)}
.sec{margin:18px 0 26px}.sh{display:flex;align-items:baseline;gap:10px;flex-wrap:wrap;margin:0 0 10px}.sh h2{margin:0;font-size:clamp(17px,2.4vw,21px)}.sh .no{font:800 12px Nunito,sans-serif;color:var(--c);text-transform:uppercase;letter-spacing:.08em;display:block}
.sh small{color:var(--muted);font-size:14px}.sh .go{margin-left:auto;font-weight:700;font-size:14px;text-decoration:none;white-space:nowrap}
ol.path{list-style:none;margin:0;padding:0;position:relative}ol.path:before{content:"";position:absolute;left:21px;top:20px;bottom:20px;border-left:3px dotted color-mix(in srgb,var(--c) 45%,transparent)}
ol.path>li{position:relative;margin:0 0 8px}
details.tp{background:var(--surface);border:1px solid var(--line);border-radius:12px;margin-left:0}details.tp[open]{border-color:color-mix(in srgb,var(--c) 55%,var(--line));box-shadow:0 2px 14px color-mix(in srgb,var(--c) 12%,transparent)}
details.tp>summary{list-style:none;cursor:pointer;display:grid;grid-template-columns:44px 1fr auto;gap:4px 10px;align-items:center;padding:10px 12px 10px 0;min-height:56px}details.tp>summary::-webkit-details-marker{display:none}
.n{width:32px;height:32px;margin-left:6px;border-radius:50%;background:var(--c);color:#fff;display:grid;place-items:center;font:800 14px Unbounded,Nunito,sans-serif;position:relative;z-index:1;box-shadow:0 0 0 4px var(--surface)}.n.x{background:var(--surface-2);color:var(--c);font-size:16px}
.tt b{display:block;font-size:16px;line-height:1.3}.tt small{display:block;color:var(--muted);font-size:14px;line-height:1.35}
.kk{display:flex;gap:4px;flex-wrap:wrap;margin-top:4px}.kk i{font-style:normal;font-size:12px;font-weight:700;padding:1px 8px;border-radius:999px;background:var(--surface-2);color:var(--muted)}
.ch{width:28px;height:28px;border-radius:50%;display:grid;place-items:center;color:var(--muted);transition:transform .15s}details[open]>summary .ch{transform:rotate(180deg)}
.all{display:grid;grid-template-columns:1fr 1fr;gap:10px 22px;padding:2px 16px 14px 56px}.all h4{margin:6px 0 4px;font:800 12px Nunito,sans-serif;text-transform:uppercase;letter-spacing:.07em;color:var(--muted)}
.all h4.s{color:var(--c)}ul.m{list-style:none;margin:0;padding:0}ul.m li{display:flex;gap:8px;align-items:baseline;padding:5px 0;border-bottom:1px dashed var(--line);font-size:15px;line-height:1.35}ul.m li:last-child{border-bottom:0}
ul.m .ic{flex:none;width:22px;text-align:center}ul.m .lb{flex:1;min-width:0}ul.m .lb small{display:block;color:var(--muted);font-size:12px;font-weight:700}ul.m a{font-weight:700;text-decoration:none}ul.m a:hover{text-decoration:underline}
.cd{font:700 12px "JetBrains Mono",ui-monospace,Menlo,monospace;padding:1px 6px;border-radius:6px;background:color-mix(in srgb,var(--c) 14%,transparent);color:var(--c);margin-left:6px;white-space:nowrap}
.t{font-size:11px;padding:1px 6px;border-radius:6px;background:#ffb02033}
.xt{margin:14px 0 0}.xt>h3{font:800 13px Nunito,sans-serif;text-transform:uppercase;letter-spacing:.07em;color:var(--muted);margin:0 0 8px}.xg{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:8px}
.xg details.tp>summary{grid-template-columns:44px 1fr auto}.xg .tt small{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}.xg details[open] .tt small{display:block}.xg .all{grid-template-columns:1fr;padding-left:16px}
.tools{display:flex;gap:8px;flex-wrap:wrap;justify-content:flex-end;margin:0 0 -4px}.tools button{font:700 13px Nunito,sans-serif;border:1px solid var(--line);background:var(--surface);color:var(--ink);border-radius:999px;padding:5px 12px;cursor:pointer}
.nx{display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;margin:18px 0}.nx a{font-weight:700;text-decoration:none;background:var(--surface);border:1px solid var(--line);border-radius:12px;padding:8px 12px}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:10px}.card{background:var(--surface);border:1px solid var(--line);border-radius:12px;padding:12px 14px}.card h3{margin:0 0 4px;font-size:16px}.card p{margin:0 0 6px;color:var(--muted);font-size:14px}
details.sk{background:var(--surface);border:1px solid var(--line);border-radius:12px;padding:10px 14px;margin:24px 0 0}details.sk>summary{cursor:pointer;font:700 16px Unbounded,Nunito,sans-serif}
ul.sk{margin:8px 0 0;padding-left:0;list-style:none;display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:6px 18px}ul.sk li{padding-left:24px;position:relative;font-size:15px}ul.sk li::before{content:"✓";position:absolute;left:2px;color:var(--ok);font-weight:800}
.pm{overflow-x:auto;border:1px solid var(--line);border-radius:12px;background:var(--surface)}.pm table{border-collapse:collapse;min-width:980px;font-size:13px}.pm th,.pm td{border-bottom:1px solid var(--line);border-right:1px solid var(--line);padding:7px 8px;vertical-align:top;text-align:left}.pm thead th{background:var(--bg);font-size:13px;position:sticky;top:0}.pm thead th a{font-weight:800}.pm tbody th{white-space:nowrap;background:var(--bg);font-size:13px}.pm td.e{color:var(--line)}
.prog{display:grid;grid-template-columns:repeat(auto-fill,minmax(160px,1fr));gap:8px}.prog a{display:block;text-decoration:none;color:var(--ink);background:var(--surface);border:1px solid var(--line);border-left:4px solid var(--accent);border-radius:10px;padding:8px 10px;font-size:14px}.prog a b{display:block;color:var(--accent)}
footer{margin-top:36px;font-size:14px;color:var(--muted)}
@media(max-width:640px){main{padding:10px 12px 40px}.cl{flex-wrap:nowrap;overflow-x:auto;scrollbar-width:none;margin-right:-14px;padding-right:14px}.cl a{flex:none}.hero{padding:12px 14px 10px}.all{grid-template-columns:1fr;padding:0 12px 12px 14px;gap:4px}.sh .go{margin-left:0}.xg{grid-template-columns:1fr}details.tp>summary{grid-template-columns:44px 1fr 24px;padding-right:8px}}
@media(min-width:900px){.sb{flex-wrap:wrap}}
@media print{.sb,.tools,.cl{display:none}details.tp .all{display:grid}}</style>'''
def cvars(k):
  if k not in KC: return ''
  l,d=KC[k];return f'<style>:root{{--c:{l}}}@media(prefers-color-scheme:dark){{:root{{--c:{d}}}}}</style>'
def page(path,title,desc,h1,lead,body,crumbs,k=None,top=''):
  url=B+path
  bl={"@context":"https://schema.org","@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":i+1,"name":n,"item":B+u} for i,(n,u) in enumerate(crumbs)]}
  cp={"@context":"https://schema.org","@type":"CollectionPage","name":h1,"description":desc,"url":url,"inLanguage":"uk","isAccessibleForFree":True}
  bc=' › '.join(f'<a href="{u}">{E(n)}</a>' if j<len(crumbs)-1 else E(n) for j,(n,u) in enumerate(crumbs))
  cls=''.join(f'<a href="/{CL[q][0]}/"{" class=on" if path.startswith("/"+CL[q][0]+"/") else ""}>{CL[q][1]}</a>' for q in ORDER)
  za='«ШІ-лабораторія» — власний курс urokinfo для старших класів.' if k==10 else 'Безкоштовні інтерактивні уроки інформатики для 2–11 класу за підручниками Біос.'
  h=f'''<!DOCTYPE html><html lang="uk"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{E(title)}</title><meta name="description" content="{E(desc)}"><link rel="canonical" href="{url}">
<meta property="og:type" content="website"><meta property="og:site_name" content="Інтерактивні уроки інформатики"><meta property="og:locale" content="uk_UA"><meta property="og:title" content="{E(title)}"><meta property="og:description" content="{E(desc)}"><meta property="og:url" content="{url}">
<script type="application/ld+json">{json.dumps(bl,ensure_ascii=False)}</script><script type="application/ld+json">{json.dumps(cp,ensure_ascii=False)}</script>
{CSS}{cvars(k)}</head><body><main><nav class="bc">{bc}</nav><header class="hero">{top}<h1>{E(h1)}</h1><p class="lead">{lead}</p><nav class="cl">{cls}</nav></header>{body}
<footer>{za} Відкриваються без реєстрації — посилання можна давати учням. <a href="/vse/">Усі матеріали одним списком</a> · <a href="/bah-dnia/">Баг дня</a> · <a href="/tyzhden/">Мій тиждень для вчителя</a> · <a href="/">Головна</a></footer></main></body></html>'''
  d=ROOT+path;os.makedirs(d,exist_ok=True);open(d+'index.html','w',encoding='utf8').write(h)
# «усе до теми»: матеріали теми + середовища з готового уроку + план у Конструкторі
CODES=json.load(open(ROOT+'/tools/data/codes.json'));U2C={}
for c_,v_ in sorted(CODES.items(),key=lambda x:(len(x[0]),x[0])): U2C.setdefault(v_['url'],c_)
try:
  READY={x['id']:x for x in json.load(open(ROOT+'/site/ready.json'))};CAT={c_['i']:c_ for c_ in json.load(open(ROOT+'/site/catalog.json'))}
except Exception: READY={};CAT={}
ICON={'Урок':'📘','Уроки':'📘','Квест':'🗝️','Тренажер':'⌨️','Середовище':'🧪','Слайди':'🖼️','Гра':'🎮','Пульт':'📡','Екран':'🖥️','Проєкт':'🛠️','Практична':'✍️','Творчий':'🎨','Картки':'🃏','Контрольна':'📝','Підсумок':'🏁','Документ':'📄','Папка':'📁','Інструмент':'🧰','Відео':'🎬','План':'📋'}
def ico(kind): return ICON.get(kind) or ICON.get(re.sub(r'\s*\d+$','',kind)) or ('📘' if kind.startswith('Урок') else '•')
def mats(t):
  st,te,seen,code=[],[],set(),None
  for r in t.get('res',[]):
    if r.get('kind')=='Архів': continue
    u,ext=res_url(r['url'])
    m=re.match(r'/a/([A-Za-z0-9]+)/',u)
    if m and M.get(m.group(1),{}).get('noindex'): continue
    kind=r.get('kind','');lab=clean(r.get('label') or kind)
    li=f'<li><span class="ic">{ico(kind)}</span><span class="lb"><small>{E(kind)}</small><a href="{E(u)}"{" target=_blank rel=noopener" if ext else ""}>{E(lab)}</a></span></li>'
    seen.add(u.split('#')[0]);(te if r.get('who')=='t' else st).append((kind,li))
    if not code and not ext and (kind.startswith('Урок') or kind in('Квест','Тренажер')): code=U2C.get(u.split('#')[0])
  rd=READY.get(code) if code else None
  if rd:
    for b in rd['d']['b']+rd.get('p',[])+[[rd.get('e')]]:
      c_=CAT.get(b[0])
      if not c_ or c_.get('y')!='env': continue
      u=c_['u']
      if u.split('#')[0] in seen: continue
      seen.add(u.split('#')[0]);cd=f'<span class="cd e">{E(c_["c"])}</span>' if c_.get('c') else ''
      st.append(('Середовище',f'<li><span class="ic">🧪</span><span class="lb"><small>Середовище · практика</small><a href="{E(u)}">{E(clean(c_.get("ti")))}</a>{cd}</span></li>'))
    te.append(('План',f'<li><span class="ic">📋</span><span class="lb"><small>План уроку · 45 хв</small><a href="/konstruktor/#r={E(code)}">Готовий урок у Конструкторі</a></span></li>'))
  return st,te
def kinds(st,te):
  seen=[]
  for kind,_ in st+te:
    kk=re.sub(r'\s*\d+$','',kind)
    if kk not in seen: seen.append(kk)
  return ''.join(f'<i>{E(x)}</i>' for x in seen[:5])
NUMRE=r'(?:Т|Острів |Сторінка |Зала )(\d+)$'
def topic_html(t,r,num,opened=False):
  st,te=mats(t)
  if not st and not te: return ''
  tt=t.get('t') or '';story=clean(t.get('story'));title=clean(t['title'])
  m=re.match(NUMRE,tt)
  badge=f'<span class="n">{m.group(1)}</span>' if m else f'<span class="n x">{ico(tt.replace("🎮 ","").split()[0] if tt else "")}</span>'
  lab=(f'{tt} · ' if tt and not m else '')
  lp=f'<!--lp:{r}:{tt}-->' if m and tt.startswith('Т') else ''
  body=(f'<div><h4 class="s">Учням</h4><ul class="m">{"".join(x for _,x in st)}</ul></div>' if st else '')+(f'<div><h4>Учителю</h4><ul class="m">{"".join(x for _,x in te)}{lp}</ul></div>' if te or lp else '')
  return f'<details class="tp"{" open" if opened else ""}><summary>{badge}<span class="tt"><b>{E(lab)}{E(title)}</b>'+(f'<small>{E(story)}</small>' if story else '')+f'<span class="kk">{kinds(st,te)}</span></span><span class="ch" aria-hidden="true">▾</span></summary><div class="all">{body}</div></details>'
def sec_html(k,slug,sid,sname,lst,link=True):
  topics=[t for t in lst if re.match(NUMRE,t.get('t') or '')];extra=[t for t in lst if t not in topics]
  topics.sort(key=lambda t:int(re.match(NUMRE,t['t']).group(1)))
  title_sec=(f'Розділ {sid}' if isinstance(sid,int) else '')
  ss=sslug(sid)
  cnt=', '.join(x for x in [(pl(len(topics),'тема','теми','тем') if topics else ''),(('ще ' if topics else '')+pl(len(extra),'матеріал','матеріали','матеріалів') if extra else '')] if x)
  h=f'<section class="sec" id="{ss}"><div class="sh"><div><span class="no">{E(title_sec or "Розділ класу")}</span><h2>{E(sname)}</h2></div><small>{cnt}</small>'+(f'<a class="go" href="/{slug}/{ss}/">сторінка розділу →</a>' if link else '')+'</div>'
  if topics: h+='<ol class="path">'+''.join(f'<li>{topic_html(t,sid,i)}</li>' for i,t in enumerate(topics))+'</ol>'
  if extra: h+=f'<div class="xt">{"<h3>Також у розділі</h3>" if topics else ""}<div class="xg">'+''.join(topic_html(t,sid,0) for t in extra)+'</div></div>'
  return h+'</section>'
TOOLS='<div class="tools"><button type="button" onclick="document.querySelectorAll(\'details.tp\').forEach(function(d){d.open=true})">Розгорнути все</button><button type="button" onclick="document.querySelectorAll(\'details.tp\').forEach(function(d){d.open=false})">Згорнути</button></div>'
def items(t):
  out=[]
  for r in t.get('res',[]):
    if r.get('kind')=='Архів': continue
    u,ext=res_url(r['url'])
    m=re.match(r'/a/([A-Za-z0-9]+)/',u)
    if m and M.get(m.group(1),{}).get('noindex'): continue
    out.append(f'<li><span class="k">{E(r.get("kind",""))}</span><a href="{E(u)}"{" target=_blank rel=noopener" if ext else ""}>{E(clean(r.get("label") or r.get("kind")))}</a>{" <span class=t>вчителю</span>" if r.get("who")=="t" else ""}</li>')
  return out
REMAP={(3,'2'):'p'}
FB={(2,'a'):'Острови Карти року: уроки з Піксиком',(5,'x'):'Підсумкові роботи',(7,'x'):'Підсумкові роботи'}
pages=[]
# «Про розділ»: окремий текст для сторінок розділів, де самих тем замало (site/rozdil_texts.json, ключ «клас-розділ»)
RT=json.load(open(ROOT+'/site/rozdil_texts.json'))
def about(x):
  L=lambda s:re.sub(r'\[([^\]]+)\]\((/[^)]*)\)',r'<a href="\2">\1</a>',E(s))
  h='<style>.ab{max-width:76ch}.ab p{margin:0 0 10px}.ab h3{font:800 16px/1.35 Nunito,sans-serif;margin:14px 0 2px}.ab ol{margin:0;padding-left:22px}.ab ol li{margin:0 0 8px}.ab .sk{margin:0}.ab .card p{font-size:16px;color:var(--ink)}</style><section class="ab"><h2>Про розділ</h2>'+''.join(f'<p>{L(p)}</p>' for p in x['about'])
  h+='<h2>Що вмітимуть учні</h2><ul class="sk">'+''.join(f'<li>{L(p)}</li>' for p in x['results'])+'</ul>'
  h+='<h2>Як провести</h2><ol>'+''.join(f'<li>{L(p)}</li>' for p in x['plan'])+'</ol>'
  h+='<h2>Питання вчителів</h2><div class="card">'+''.join(f'<h3>{E(q)}</h3><p>{L(a)}</p>' for q,a in x['faq'])+'</div>'
  return h+'</section>'
for k in ORDER:
  slug,cname=CL[k];tk=[t for t in T if t['k']==k]
  if not tk: continue
  secs=S.get(str(k),[])
  crumbs=[('Головна','/'),(cname,f'/{slug}/')]
  SL=[];secs=list(secs)
  # теми з розділів, яких немає в SECT, теж показуємо (острови 2 класу, підсумкові роботи)
  for t in tk:
    rr=REMAP.get((k,str(t.get('r'))))
    if rr: t['r']=rr
  have={str(x[0]) for x in secs}
  for t in tk:
    if str(t.get('r')) not in have and (k,str(t.get('r'))) in FB: secs.append([t['r'],FB[(k,str(t['r']))]]);have.add(str(t['r']))
  # спершу розділи підручника й уроки, потім ігри, практичні та підсумкові
  secs.sort(key=lambda x:0 if (isinstance(x[0],int) or x[0]=='a') else 1)
  for sid,sname in secs:
    st=[t for t in tk if str(t.get('r'))==str(sid)]
    lst=[t for t in st if items(t)]
    if lst: SL.append((sid,sname,lst))
  def bar(cur=None,anchor=True):
    return '<nav class="sb" aria-label="Розділи">'+''.join(f'<a href="{"#"+sslug(sid) if anchor else f"/{slug}/{sslug(sid)}/"}"{" class=on" if sid==cur else ""}>'+(f'<b>Р{sid}</b> ' if isinstance(sid,int) else '')+E(sname if not isinstance(sid,int) else (sname if len(sname)<=26 else sname[:24].rsplit(" ",1)[0]+"…"))+'</a>' for sid,sname,_ in SL)+'</nav>'
  allsec=''
  for i,(sid,sname,lst) in enumerate(SL):
    ss=sslug(sid);spath=f'/{slug}/{ss}/'
    title_sec=(f'Розділ {sid}. {sname}' if isinstance(sid,int) else sname)
    allsec+=sec_html(k,slug,sid,sname,lst)
    pv=SL[i-1] if i>0 else None;nx=SL[i+1] if i+1<len(SL) else None
    nav=('<div class="nx">'+(f'<a href="/{slug}/{sslug(pv[0])}/">← {E(pv[1])}</a>' if pv else f'<a href="/{slug}/">← Усі розділи</a>')+(f'<a href="/{slug}/{sslug(nx[0])}/">{E(nx[1])} →</a>' if nx else f'<a href="/{slug}/">Усі розділи →</a>')+'</div>')
    rt=RT.get(f'{k}-{sid}')
    body=bar(sid,False)+TOOLS+sec_html(k,slug,sid,sname,lst,link=False)+(about(rt) if rt else '')+nav
    names='; '.join(clean(t['title']) for t in lst)
    sh1=f'Інформатика {cname} — {title_sec}' if 2<=k<=10 else f'{cname} — {title_sec}'
    sdesc=f'{title_sec}: інтерактивні уроки, вправи, ігри й практичні роботи з інформатики, {cname}. Теми: {names}'
    sdesc=sdesc if len(sdesc)<=158 else sdesc[:157].rsplit(' ',1)[0]+'…'
    slead=E(f'{len(lst)} {"тема" if len(lst)%10==1 and len(lst)%100!=11 else "теми" if len(lst)%10 in (2,3,4) and len(lst)%100 not in (12,13,14) else "тем"} розділу «{sname}» для {cname}у. Натисніть на тему — відкриється все до неї: урок і середовища для учнів, презентація та готовий план для вчителя. Усе відкривається в браузері без реєстрації.') if 2<=k<=10 else E(f'{sname}: матеріали для уроку, що відкриваються в браузері без реєстрації.')
    if rt: sdesc,slead=rt['desc'],E(rt['lead'])
    stitle=(f'{title_sec} — інформатика {cname} | інтерактивні уроки' if 2<=k<=10 else f'{title_sec} — {cname} | інтерактивні уроки')
    page(spath,stitle,sdesc,sh1,slead,body,crumbs+[(title_sec,spath)],k,f'<span class="badge">{E(cname)}</span>')
    pages.append(spath)
  if 2<=k<=10:
    desc=f'Інтерактивні уроки інформатики для {cname}у за підручником Біос: вправи з автоперевіркою, квести, ігри на великий екран і практичні проєкти. Безкоштовно, без реєстрації.'
    lead=E(f'{len(tk)} {(lambda n:"тема" if n%10==1 and n%100!=11 else "теми" if 2<=n%10<=4 and not 12<=n%100<=14 else "тем")(len(tk))} і матеріали до них за розділами підручника. Оберіть розділ, натисніть на тему — і побачите все до неї: урок із кодом і середовища для учнів, презентацію й готовий план для вчителя. Учні відкривають сторінки в браузері на телефоні чи комп\'ютері й надсилають результат учителю.')
    title=f'Інформатика {cname} — інтерактивні уроки, вправи та ігри'
    h1=f'Інформатика {cname}: інтерактивні уроки'
    if k==10:  # власний курс «ШІ-лабораторія», не підручник; 10–12 клас ще розробляємо
      nu=sum(1 for t in tk for r in t.get('res',[]) if str(r.get('kind','')).startswith('Урок') and r.get('who')!='t')
      nw=(lambda n:"урок" if n%10==1 and n%100!=11 else "уроки" if 2<=n%10<=4 and not 12<=n%100<=14 else "уроків")(nu)
      desc=f'{nu} {nw} інформатики для старших класів: нейромережі, промпти, дипфейки, безпека ШІ, дані, Telegram-бот на Python і ШІ-агент. Безкоштовно, без реєстрації.'
      lead=E(f'«ШІ-лабораторія» — власний курс urokinfo про штучний інтелект і Python. Зараз відкрито {nu} {nw} у 10 темах, а курс для 10–12 класу ми розробляємо й оновлюємо. Оберіть тему й побачите все до неї: урок із кодом для учнів, презентацію й готовий план для вчителя.').replace('у 10 темах',f'у {len([t for t in tk if isinstance(t.get("r"),int) and not t.get("sum")])} темах')
      title='Уроки інформатики 10–11 клас: штучний інтелект і Python';h1='Інформатика 10–11 клас: ШІ та Python'
  else:
    desc=f'{cname}: інтерактивні матеріали й ігри для уроку. Безкоштовно, без реєстрації.';lead=E(desc);title=f'{cname} — інтерактивні матеріали для уроку';h1=cname
  sk=PR['grades'].get(str(k))
  skh=(f'<details class="sk"><summary>Що вміє учень після {cname}у</summary><p class="lead" style="margin:6px 0 0">{E(sk["hero"])} · <a href="/prohrama/">карта програми 2–11 →</a></p><ul class="sk">'+''.join(f'<li>{E(x)}</li>' for x in sk['skills'])+'</ul></details>') if sk else ''
  page(f'/{slug}/',title,desc,h1,lead,bar()+TOOLS+allsec+skh,crumbs,k,f'<span class="badge">{E(cname)}</span>')
  pages.append(f'/{slug}/')
# карта навчальної програми 2–11
G=[g for g in ['2','3','4','5','6','7','8','9','10']]
th=''.join(f'<th><a href="/{CL[int(g)][0]}/">{CL[int(g)][1]}</a><br><span style="font-weight:400;color:var(--mut)">{E(PR["grades"][g]["hero"])}</span></th>' for g in G)
rows=''.join('<tr><th>'+ic+' '+E(nm)+'</th>'+''.join((f'<td>{E(PR["grades"][g]["cells"].get(lid,""))}</td>' if PR["grades"][g]["cells"].get(lid) else '<td class="e">—</td>') for g in G)+'</tr>' for lid,ic,nm in PR['lines'])
prog=''.join(f'<a href="/{CL[int(g)][0]}/"><b>{CL[int(g)][1]}</b>{E(t)}</a>' for g,t in PR['prog'])
skills=''.join(f'<div class="card"><h3><a href="/{CL[int(g)][0]}/">{CL[int(g)][1]}</a> · {E(PR["grades"][g]["hero"])}</h3><ul class="sk" style="grid-template-columns:1fr">'+''.join(f'<li>{E(x)}</li>' for x in PR['grades'][g]['skills'])+'</ul></div>' for g in G)
body=('<style>main{max-width:1240px}.pm table{min-width:1100px;width:100%}</style><h2>🧩 Наскрізна лінія програмування</h2><p class="lead" style="margin-top:0">Від стрілок для робота у 2 класі до власного ШІ-агента в 11-му: кожен рік спирається на попередній.</p><div class="prog">'+prog+'</div>'
 '<h2>🗺️ Вісім ліній програми по класах</h2><div class="pm"><table><thead><tr><th>Лінія</th>'+th+'</tr></thead><tbody>'+rows+'</tbody></table></div>'
 '<h2>✓ Що вміє учень після кожного класу</h2><div class="grid">'+skills+'</div>')
page('/prohrama/','Карта програми з інформатики 2–11 клас — що вивчають і що вміють учні','Наскрізна програма інформатики з 2 до 11 класу: лінія програмування від Бджілки й Скретч до Python і ШІ-агентів, вісім змістових ліній і навички після кожного класу.','Карта програми з інформатики: 2–11 клас','Як курс інформатики на urokinfo вибудовується від 2 до 11 класу: вісім змістових ліній, наскрізна лінія програмування і конкретні навички, з якими учень виходить із кожного класу. Натисніть на клас, щоб перейти до його уроків.',body,[('Головна','/'),('Карта програми','/prohrama/')])
pages.append('/prohrama/')
json.dump(pages,open('/tmp/pages.json','w'))
print(len(pages));print(pages[:12])
