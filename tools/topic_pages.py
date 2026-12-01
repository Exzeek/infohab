# Тематичні SEO-сторінки /tema/<slug>/ : матеріали з усіх класів за однією темою (Скретч, таблиці, Python…)
import json,re,html,os,glob,datetime
ROOT='/home/claude/infohab';B='https://urokinfo.com.ua'
os.chdir(ROOT)
E=lambda s:html.escape(str(s),quote=True)
C=json.load(open('site/catalog.json'))
KL={2:'2 клас',3:'3 клас',4:'4 клас',5:'5 клас',6:'6 клас',7:'7 клас',8:'8 клас',9:'9 клас',10:'10–11 клас'}
KS={2:'2-klas',3:'3-klas',4:'4-klas',5:'5-klas',6:'6-klas',7:'7-klas',8:'8-klas',9:'9-klas',10:'10-11-klas'}
YN={'ex':'Урок','game':'Гра','env':'Тренажер','proj':'Проєкт','other':'Матеріал','island':'Тема гри'}
# slug, назва, H1-фраза, опис, регулярний вираз
TOP=[
 ('skretch','Скретч (Scratch)','Скретч','Уроки, тренажери й ігри зі Скретч (Scratch): спрайти, рух, малювання олівцем, цикли, умови, змінні, власні ігри.',r'scratch|скретч|спрайт'),
 ('alhorytmy','Алгоритми і виконавці','Алгоритми','Алгоритми, команди й виконавці, блок-схеми, цикли та розгалуження — інтерактивні вправи, роботи-виконавці й ігри.',r'алгоритм|виконав|блок-схем|розгалуж|\bцикл|повторенн|умова припин|план, інструкц|інструкці'),
 ('python','Python','Python','Уроки Python для школярів: змінні, введення й виведення, умови, цикли, списки, функції — з пропусками в коді й автоперевіркою.',r'python|пайтон'),
 ('elektronni-tablytsi','Електронні таблиці','Електронні таблиці','Електронні таблиці (Excel, Google Таблиці): формули, функції, адреси клітинок, сортування, фільтри й діаграми — у справжньому міні-редакторі.',r'електронн\w* таблиц|табличн\w* процесор|формул|функці\w* (sum|сум)|excel|google табл|діаграм|клітин'),
 ('bazy-danykh','Бази даних','Бази даних','Бази даних: таблиці, поля, записи, запити, сортування й фільтрація, звіти — інтерактивні уроки й конструктор запитів.',r'баз\w* даних|субд|\bзапит(и|ів)?\b|sql'),
 ('tekstovyi-redaktor','Текстовий редактор','Текстовий редактор','Текстовий редактор: введення тексту, абзаци, форматування символів, таблиці, зображення, друк документа — тренажери й вправи.',r'текстов\w* (редактор|процесор|документ)|форматуван\w* (текст|символ|шрифт)|абзац|документ|шрифт|вводити текст'),
 ('prezentatsii','Комп’ютерні презентації','Комп’ютерні презентації','Як створювати комп’ютерні презентації: слайди, макети, малюнки, переходи й анімація, підготовка виступу.',r'презентац\w*(?! для вчителя)|слайд|переходи та анімац|виступ'),
 ('hrafika','Графічний редактор і дизайн','Графіка й дизайн','Графічний редактор, малювання, зображення й формати файлів, фотоколаж, інфографіка, дизайн у Canva.',r'графічн|малюв|малювалк|зображен|колаж|інфографік|дизайн|canva|плакат|орнамент|лінії|заливк|tux|тукс'),
 ('internet','Інтернет і браузер','Інтернет і браузер','Інтернет, браузер, пошук інформації, сайти й електронна пошта — тренажери «Інтернет-місто», «Таємна пошта» та уроки.',r'інтернет|браузер|пошук|сайт|пошт|e-?mail|\bмереж'),
 ('bezpeka','Безпека в інтернеті','Безпека в інтернеті','Кібербезпека для школярів: паролі, фішинг, шахрайство, особисті дані, безпечне спілкування й цифровий слід.',r'безпек|шахра|фішинг|парол|особист\w* дан|цифров\w* (простір|слід|компетент)|чат-патруль|етикет|спілкуван'),
 ('fajly-i-papky','Файли, папки й операційна система','Файли й папки','Файли, папки, провідник і операційна система: як упорядковувати інформацію на комп’ютері — тренажер «Провідник» та уроки.',r'файл|папк|провідник|операційн|робоч\w* (місц|стіл)|структурув'),
 ('prystroi','Комп’ютер і пристрої','Комп’ютер і пристрої','Пристрої комп’ютера, миша й клавіатура, апаратне й програмне забезпечення — вправи, ігри й тренажер «Мій перший ПК».',r'пристро|клавіатур|мишк|апаратн|програмн\w* забезпеч|комп.ютер[иі]? (та|і) пристр|мій перший пк'),
 ('robototekhnika','Робототехніка й Micro:Bit','Робототехніка й Micro:Bit','Роботи, датчики, Micro:Bit, MakeCode та Інтернет речей — інтерактивні уроки й ігри для молодших і середніх класів.',r'micro:?bit|makecode|робот(?![иа]\b|ою|-помічник)|бджілка|датчик|інтернет речей|arduino'),
 ('shi','Штучний інтелект','Штучний інтелект','Штучний інтелект для школярів: як думає нейромережа, промпт-інженерія, чат-боти й відповідальне використання ШІ.',r'штучн\w* інтелект|\bші\b|нейрон|нейромереж|промпт|чат-бот'),
 ('modeli','Моделі та моделювання','Моделі й моделювання','Інформаційні моделі, класифікація об’єктів, схеми, таблиці й математичні моделі — вправи та ігри.',r'модел(?!ювання 3d)|класифікац|об.єкт'),
 ('vebstorinky','Створення вебсторінок (HTML, CSS)','Вебсторінки HTML і CSS','Створення вебсторінок: HTML-теги, CSS-стилі, структура сайту — конструктор сторінки й вправи з автоперевіркою.',r'html|css|вебсторін|веб-сторін|створення сайт'),
]
# острови / зали / сторінки ігрових карт 2–4 класу як окремі теми
ISL=[]
for mid,k,word in [('N8nWk6s9qJxtMWec8NqHsV',2,'Острів'),('Uwp87XtSAtqkAf14gCRYmR',3,'Сторінка'),('6Y1an4szqVVtwZXv39sRtr',4,'Зала')]:
  for f in sorted(glob.glob(f'a/{mid}/t*.html')):
    m=re.search(r'^window\.G = (.*);\s*$',open(f,encoding='utf8').read(),re.M)
    if not m: continue
    G=json.loads(m.group(1));n=int(re.search(r't(\d+)\.html',f).group(1))
    learn=', '.join(re.sub(r'<[^>]+>','',x) for x in G.get('learn',[]))
    ISL.append({'k':k,'y':'island','ti':G['title'],'l':f'{word} {n}: {learn}','u':'/'+f,'n':n,'s':''})
def items_for(rx):
  R=re.compile(rx,re.I);out=[]
  for x in C+ISL:
    if x.get('k') not in KL: continue
    txt=x['ti']+(' '+x.get('l','') if x['y']=='island' else '')
    if R.search(txt): out.append(x)
  return out
CSS='''<style>:root{--bg:#f7f7fb;--fg:#1d1d2b;--mut:#62657a;--card:#fff;--line:#e3e4ee;--acc:#5b3cc4}@media(prefers-color-scheme:dark){:root{--bg:#14141c;--fg:#ececf3;--mut:#a3a6ba;--card:#1d1d28;--line:#2e2f3d;--acc:#a58cff}}
*{box-sizing:border-box}body{margin:0;font:16px/1.55 Nunito,system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;background:var(--bg);color:var(--fg)}main{max-width:900px;margin:auto;padding:18px 16px 48px}
nav.bc{font-size:14px;color:var(--mut)}nav.bc a{color:var(--acc)}h1{font:800 clamp(22px,4vw,30px)/1.2 Unbounded,system-ui,sans-serif;margin:10px 0 8px}h2{font:800 19px Unbounded,system-ui,sans-serif;margin:26px 0 8px}
p.lead{color:var(--mut);max-width:70ch}a{color:var(--acc)}.cl{display:flex;flex-wrap:wrap;gap:6px;margin:10px 0}.cl a{padding:4px 12px;border-radius:99px;background:var(--card);border:1px solid var(--line);text-decoration:none;color:var(--fg);font-size:14px}.cl a.on{border-color:var(--acc);color:var(--acc);font-weight:700}
.card{background:var(--card);border:1px solid var(--line);border-radius:12px;padding:6px 14px;margin:8px 0}ul.r{list-style:none;margin:0;padding:0}ul.r li{padding:7px 0;border-bottom:1px solid var(--line);display:flex;gap:8px;align-items:baseline;flex-wrap:wrap}ul.r li:last-child{border:0}
.k{display:inline-block;min-width:84px;font-size:12px;color:var(--mut)}.cd{margin-left:auto;font:700 13px "JetBrains Mono",monospace;color:var(--mut)}.sm{display:block;width:100%;font-size:13px;color:var(--mut);padding-left:92px}
.t{font-size:11px;padding:1px 6px;border-radius:6px;background:#ffb02033}.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:10px}.tc{display:block;background:var(--card);border:1px solid var(--line);border-radius:14px;padding:12px 14px;text-decoration:none;color:var(--fg)}.tc:hover{border-color:var(--acc)}.tc b{display:block}.tc small{color:var(--mut)}
footer{margin-top:36px;font-size:14px;color:var(--mut)}@media(max-width:520px){.sm{padding-left:0}.k{min-width:0}}</style>'''
def page(path,title,desc,h1,lead,body,crumbs,extra_ld=None):
  url=B+path
  bl={"@context":"https://schema.org","@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":i+1,"name":n,"item":B+u} for i,(n,u) in enumerate(crumbs)]}
  cp={"@context":"https://schema.org","@type":"CollectionPage","name":h1,"description":desc,"url":url,"inLanguage":"uk","isAccessibleForFree":True}
  ld=f'<script type="application/ld+json">{json.dumps(bl,ensure_ascii=False)}</script><script type="application/ld+json">{json.dumps(cp,ensure_ascii=False)}</script>'
  if extra_ld: ld+=f'<script type="application/ld+json">{json.dumps(extra_ld,ensure_ascii=False)}</script>'
  bc=' › '.join(f'<a href="{u}">{E(n)}</a>' if j<len(crumbs)-1 else E(n) for j,(n,u) in enumerate(crumbs))
  h=f'''<!DOCTYPE html><html lang="uk"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{E(title)}</title><meta name="description" content="{E(desc)}"><link rel="canonical" href="{url}"><link rel="icon" href="/favicon.svg" type="image/svg+xml"><link rel="stylesheet" href="/site/fonts.css">
<meta property="og:type" content="website"><meta property="og:site_name" content="Інтерактивні уроки інформатики"><meta property="og:locale" content="uk_UA"><meta property="og:title" content="{E(title)}"><meta property="og:description" content="{E(desc)}"><meta property="og:url" content="{url}">
{ld}{CSS}</head><body><main><nav class="bc">{bc}</nav><h1>{E(h1)}</h1><p class="lead">{lead}</p>{body}
<footer>Безкоштовні інтерактивні уроки інформатики для 2–11 класу за підручниками «Біос». Відкриваються без реєстрації — посилання можна давати учням. <a href="/tema/">Усі теми</a> · <a href="/start/">Старт за 5 хвилин</a> · <a href="/vse/">Уся бібліотека</a> · <a href="/">Головна</a></footer></main><script src="/site/nav.js" defer></script></body></html>'''
  d=ROOT+path;os.makedirs(d,exist_ok=True);open(d+'index.html','w',encoding='utf8').write(h)
idx=[];made=[]
for slug,name,h1w,desc,rx in TOP:
  it=items_for(rx)
  stu=[x for x in it if x['y']!='slides'];sl=[x for x in it if x['y']=='slides']
  if len(stu)<3: continue
  ks=sorted({x['k'] for x in stu});kr=f"{KL[ks[0]].split()[0]}–{KL[ks[-1]]}" if len(ks)>1 else KL[ks[0]]
  body=['<nav class="cl">'+''.join(f'<a href="#k{k}">{KL[k]}</a>' for k in ks)+'</nav>']
  ilist=[]
  for k in ks:
    S=sorted([x for x in stu if x['k']==k],key=lambda x:(x['y']!='ex',x['y']=='island',x.get('n',0),x.get('c','')))
    li=[]
    for x in S:
      u=x['u'];ext=u.startswith('http')
      lab=E(x['ti']);sub=E(x.get('l',''))
      li.append(f'<li><span class="k">{YN.get(x["y"],"Матеріал")}</span><a href="{E(u)}"{" target=_blank rel=noopener" if ext else ""}>{lab}</a>{f"<span class=cd>код {E(x["c"])}</span>" if x.get("c") else ""}<span class="sm">{sub}</span></li>')
      ilist.append({"@type":"ListItem","position":len(ilist)+1,"name":x['ti'],"url":(u if ext else B+u)})
    ss=[x for x in sl if x['k']==k]
    if ss: li.append('<li><span class="k">Слайди <span class=t>вчителю</span></span><span>'+' · '.join(f'<a href="{E(x["u"])}" target=_blank rel=noopener>{E(x["ti"])}</a>' for x in ss[:12])+'</span></li>')
    body.append(f'<h2 id="k{k}">{h1w} — {KL[k]} <a href="/{KS[k]}/" style="font:600 14px Nunito,sans-serif">усі теми класу →</a></h2><div class="card"><ul class="r">{"".join(li)}</ul></div>')
  rel=[t for t in TOP if t[0]!=slug][:0]
  title=f'{name} — інтерактивні уроки інформатики {kr}'
  lead=f'{E(desc)} Усього {len(stu)} матеріалів для {kr}: відкриваються в браузері без реєстрації, учні входять за кодом.'
  page(f'/tema/{slug}/',title,f'{desc} {kr}, безкоштовно, без реєстрації.',f'{name}: уроки інформатики {kr}',lead,''.join(body),[('Головна','/'),('Теми','/tema/'),(name,f'/tema/{slug}/')],{"@context":"https://schema.org","@type":"ItemList","itemListElement":ilist[:100]})
  idx.append((slug,name,kr,len(stu)));made.append(slug)
cards=''.join(f'<a class="tc" href="/tema/{s}/"><b>{E(n)}</b><small>{kr} · {c} матеріалів</small></a>' for s,n,kr,c in idx)
page('/tema/','Теми з інформатики — уроки за темами для 2–11 класу','Інтерактивні уроки інформатики за темами: Скретч, алгоритми, Python, електронні таблиці, бази даних, презентації, безпека в інтернеті та інші — для 2–11 класу.',
     'Інформатика за темами','Шукаєте все про одну тему з різних класів? Тут матеріали зібрані за темами: від перших алгоритмів у 2 класі до Python і баз даних у старших.',f'<div class="grid">{cards}</div>',[('Головна','/'),('Теми','/tema/')])
# sitemap
s=open('sitemap.xml').read();d=datetime.date.today().isoformat();add=0
for u in ['tema/','prohrama/']+[f'tema/{x}/' for x in made]:
  loc=f'<loc>{B}/{u}</loc>'
  if loc not in s: s=s.replace('</urlset>',f'<url>{loc}<lastmod>{d}</lastmod><priority>0.7</priority></url>\n</urlset>');add+=1
open('sitemap.xml','w').write(s)
print('tema',len(made),'sitemap+',add,'; '.join(f'{a}:{c}' for a,_,_,c in idx))
