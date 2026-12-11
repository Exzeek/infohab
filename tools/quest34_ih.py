#!/usr/bin/env python3
"""Квест-уроки 3–4 класу старого зразка (302 «Що я знаю про Інтернет?», 401 «Чат-патруль»,
402 «Схеми класифікації», 403 «Дії над об'єктами») — у стилі «Інфо-хаб».
Зміст (LEVELS, рушій, оцінка G6Q, рядок G6Jline) не змінюється. Скрипт:
• міняє темну палітру на токени «Інфо-хаб» (світла й темна тема) з кольором класу;
• ховає вікно «Ім'я та прізвище» на старті — квест відкривається одразу;
• додає шапку й вкладки «🗺️ Квест · 🃏 Пам'ятки · 🏆 Результат»;
• «Пам'ятки» — пояснення до завдань рівня, відкриваються після проходження рівня;
• «Результат» — зірки, XP, помилки, час, оцінка й «📤 Надіслати вчителю» (рядок v1|…, 16 полів,
  через entry.1997531456 → site/live.js → Пульт); window.__urow для живого прогресу.
Ідемпотентний (позначка ih-quest34).
301 «Як я можу структурувати інформацію» вже має вкладки, «Результат» і рядок v1 — йому скрипт лише
міняє палітру й шрифт заголовків (Comfortaa з Google Fonts → Unbounded з /site/fonts.css), як у 303."""
import json, os, re, sys, html
ROOT = '/home/claude/infohab'
sys.path.insert(0, ROOT + '/tools')
from ih_style import KC
C = json.load(open(ROOT + '/tools/data/codes.json'))
CODES = ['302', '401', '402', '403']

ROOTV = '''  :root{
    --c:%s; --bg:#f4f6fb; --panel:#fff; --panel-2:#e9edf5; --line:#dfe4ee;
    --text:#18202f; --dim:#5b6578; --gold:#b26a00; --teal:var(--c); --violet:var(--c);
    --red:#c92a2a; --green:#2e7d32; --send:#ffb020; --r:16px; font-size:17px;
  }
  @media (prefers-color-scheme:dark){:root{
    --c:%s; --bg:#11141b; --panel:#1a1f2a; --panel-2:#232a38; --line:#2b3242;
    --text:#e8ecf4; --dim:#9aa4b6; --gold:#ffc857; --red:#ef6a6a; --green:#4fd18c;
  }}'''

OVR = '''<link rel="stylesheet" href="/site/fonts.css"><style>/*ih-quest34*/
#nameModal{display:none!important}
.wrap{padding-top:8px}
h1,h2,.ihh h1{font-family:Unbounded,Nunito,sans-serif;letter-spacing:-.01em}
#app h1{font-size:clamp(1.15rem,3.4vw,1.5rem);margin:10px 0 4px}
.btn{background:var(--c);box-shadow:0 4px 14px color-mix(in srgb,var(--c) 30%,transparent);font-family:Nunito,sans-serif;font-weight:800}
.btn.ghost{color:var(--text)}
.card{box-shadow:0 2px 10px #18202f0d}
.node:hover:not(.locked){border-color:var(--c)}
.opt.sel,.mi.sel{border-color:var(--c);box-shadow:inset 0 0 0 1px var(--c)}
.chip{border-color:color-mix(in srgb,var(--c) 55%,var(--line))}.chip.sel{background:color-mix(in srgb,var(--c) 18%,var(--panel));box-shadow:0 0 0 2px var(--c)}
.fb.ok,.fb.bad{color:var(--text)}
.chatbox{background:var(--panel-2)}.chat-h{background:color-mix(in srgb,var(--c) 10%,var(--panel))}.msg .bb{background:var(--panel)}
.howto .ht{color:var(--text)}
.hud .pill:first-child{display:none}
.ihh{background:var(--panel);border:1px solid var(--line);border-top:6px solid var(--c);border-radius:var(--r);padding:12px 16px 12px;margin:4px 0 12px}
.ihh .bdg{display:inline-flex;font:800 12px Nunito,sans-serif;text-transform:uppercase;letter-spacing:.06em;color:#fff;background:var(--c);border-radius:999px;padding:3px 10px}
.ihh h1{font-size:clamp(1.3rem,4vw,1.9rem);line-height:1.2;margin:8px 0 4px;color:var(--text)}.ihh p{margin:0;color:var(--dim)}
.ihtabs{display:flex;gap:6px;flex-wrap:wrap;margin:0 0 12px}.ihtabs button{font:800 15px Nunito,sans-serif;border:1px solid var(--line);background:var(--panel);color:var(--text);border-radius:12px;padding:8px 14px;cursor:pointer}
.ihtabs button[aria-selected=true]{background:var(--c);border-color:var(--c);color:#fff}
.ihp[hidden]{display:none!important}
.ihcards{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:10px}
.ihcard{background:var(--panel);border:1px solid var(--line);border-top:4px solid var(--c);border-radius:14px;padding:12px 14px}
.ihcard h3{margin:0 0 6px;font:700 16px/1.3 Unbounded,Nunito,sans-serif}.ihcard ul{margin:0;padding-left:18px}.ihcard li{margin:4px 0;font-size:.92rem}
.ihcard.lk{border-top-color:var(--line);opacity:.75}.ihcard.lk p{color:var(--dim);margin:0}
.ihres .stats{margin:10px 0}.ihsend{margin-top:14px;padding:14px;border:2px solid var(--send);border-radius:14px;background:color-mix(in srgb,var(--send) 10%,var(--panel))}
.ihsend h3{margin:0 0 6px;font:700 17px Unbounded,Nunito,sans-serif}.ihsend .f{display:flex;gap:8px;flex-wrap:wrap;margin:8px 0}
.ihsend input{flex:1 1 200px;min-width:0;font:700 16px Nunito,sans-serif;padding:10px 12px;border:2px solid var(--line);border-radius:12px;background:var(--panel);color:var(--text)}.ihsend input#jCls{flex:0 1 130px}
.ihsend .go{background:var(--send);color:#1d1d24;box-shadow:none}
#ihFab{position:fixed;right:14px;bottom:max(14px,env(safe-area-inset-bottom));z-index:40;border:0;border-radius:999px;padding:12px 18px;font:800 16px Nunito,sans-serif;background:var(--send);color:#1d1d24;box-shadow:0 8px 24px #0003;cursor:pointer}
@media(max-width:480px){#ihFab{padding:10px 14px;font-size:14px;right:10px}.ihtabs button{padding:7px 11px;font-size:14px}}
</style>'''

SHELL = '''<div class="wrap" style="padding-bottom:0"><header class="ihh"><span class="bdg">%(k)s клас · квест</span><h1>%(title)s</h1><p>Пройди рівні квесту. Після кожного рівня відкривається пам'ятка, а наприкінці надішли результат учителю.</p></header>
<nav class="ihtabs" role="tablist"><button type="button" role="tab" data-t="q" aria-selected="true">🗺️ Квест</button><button type="button" role="tab" data-t="c" aria-selected="false">🃏 Пам'ятки</button><button type="button" role="tab" data-t="r" aria-selected="false">🏆 Результат</button></nav>
<section class="ihp" id="ihC" hidden></section><section class="ihp ihres" id="ihR" hidden></section></div>
<button id="ihFab" type="button">📤 Надіслати вчителю</button>
'''

JS = r'''<script>/*ih-quest34 shell*/
(function(){
const K=%(k)s, FORM="https://docs.google.com/forms/d/e/1FAIpQLSeaDGNzqpEMjZyDt4WUwg3k3FAhGGW4pG1E8IcOk8b4LQsBVw/viewform?usp=pp_url&entry.1997531456=";
const $=s=>document.querySelector(s), app=document.getElementById("app");
const E=t=>String(t==null?"":t).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
let NM="";try{NM=localStorage.getItem("ih-name")||""}catch(e){}
/* квест одразу, без вікна імені */
try{ $("#inName").value=NM; $("#startBtn").click(); if(S.name==="Учень (без імені)") S.name=""; }catch(e){}
app.classList.add("ihp");
function tab(t){ document.querySelectorAll(".ihtabs button").forEach(b=>b.setAttribute("aria-selected",b.dataset.t===t));
  app.hidden=t!=="q"; $("#ihC").hidden=t!=="c"; $("#ihR").hidden=t!=="r";
  if(t==="c") cards(); if(t==="r") res(); }
document.querySelectorAll(".ihtabs button").forEach(b=>b.onclick=()=>{ tab(b.dataset.t); if(b.dataset.t!=="q") scrollTo({top:0}); });
function cards(){ $("#ihC").innerHTML='<div class="ihcards">'+LEVELS.map((L,i)=>{ const ok=(S.stars[i]||0)>0;
  return ok?'<div class="ihcard"><h3>'+L.icon+' '+E(L.name)+'</h3><ul>'+L.ch.filter(c=>c.e).map(c=>'<li>'+E(c.e)+'</li>').join("")+'</ul></div>'
           :'<div class="ihcard lk"><h3>🔒 '+E(L.name)+'</h3><p>Пройди рівень '+(i+1)+' у квесті, і тут з’явиться пам’ятка.</p></div>'; }).join("")+'</div>'; }
function stat(){ const Q=window.G6Q||{}; let r={}; try{ r=Q.frozen||(window.G6Qcompute?window.G6Qcompute():{}); }catch(e){}
  const st=LEVELS.reduce((a,_,i)=>a+(S.stars[i]||0),0); return {Q,r,st,done:LEVELS.every((_,i)=>(S.stars[i]||0)>0)}; }
const mmss=s=>{s=Math.max(0,Math.round(s||0));return Math.floor(s/60)+":"+String(s%%60).padStart(2,"0")};
function res(){ const {Q,r,st,done}=stat();
  $("#ihR").innerHTML='<div class="card"><h2 style="margin:0 0 4px">🏆 Результат</h2><p class="dim" style="margin:0">'+(done?"Квест пройдено!":"Пройдено рівнів: "+LEVELS.filter((_,i)=>(S.stars[i]||0)>0).length+" з "+LEVELS.length+". Можна надіслати й зараз, а потім ще раз.")+'</p>'+
   '<div class="stats"><div class="stat"><b>'+(Q.frozen&&r.grade!=null?r.grade+" / 12":"—")+'</b>оцінка'+(Q.frozen?"":" (після всіх рівнів)")+'</div><div class="stat"><b>'+st+" / "+LEVELS.length*3+'</b>зірок</div><div class="stat"><b>'+S.xp+" / "+maxXP()+'</b>XP</div><div class="stat"><b>'+(r.errors!=null?r.errors:S.totalMist)+'</b>помилок</div><div class="stat"><b>'+mmss(r.T)+'</b>час</div></div>'+
   '<table class="res">'+LEVELS.map((L,i)=>'<tr><td>'+L.icon+' '+E(L.name)+'</td><td style="color:var(--gold);white-space:nowrap">'+starStr(S.stars[i]||0)+'</td></tr>').join("")+'</table>'+
   '<div class="ihsend"><h3>📤 Надіслати вчителю</h3><p class="dim" style="margin:0;font-size:.9rem">Учитель побачить зірки, помилки й оцінку.</p><div class="f"><input id="jName" maxlength="40" autocomplete="off" placeholder="Ім\'я та прізвище" value="'+E(S.name||NM)+'"><input id="jCls" maxlength="6" autocomplete="off" placeholder="Клас, '+K+'-А" value="'+E(S.cls||"")+'"></div><button class="btn go" type="button" id="ihGo">Надіслати</button><div class="fb" id="ihMsg"></div></div></div>';
  $("#ihGo").onclick=send; $("#jName").onkeydown=e=>{if(e.key==="Enter")send()}; }
function send(){ const n=$("#jName"),c=$("#jCls"),m=$("#ihMsg"),nm=(n.value||"").trim();
  if(nm.length<2){ m.className="fb show bad"; m.textContent="Впиши ім'я та прізвище, щоб учитель знав, чия це робота."; n.focus(); return; }
  S.name=nm; S.cls=(c.value||"").trim(); try{localStorage.setItem("ih-name",nm)}catch(e){}
  window.open(FORM+encodeURIComponent(G6Jline(nm,S.cls||K+" клас")),"_blank");
  m.className="fb show ok"; m.textContent=stat().done?"Надіслано ✔":"Надіслано. Пройди решту рівнів і надішли ще раз."; }
window.__urow=(n,c)=>G6Jline(n,c);
$("#ihFab").onclick=()=>{ tab("r"); setTimeout(()=>{const b=$(".ihsend");if(b){b.scrollIntoView({block:"center"});$("#jName").focus({preventScroll:true})}},30); };
/* фінал квесту: замість старої форми — перехід до «Результату» */
const _f=showFinal; showFinal=function(){ _f.apply(this,arguments); const sb=document.querySelector(".card.center .sendbox"); if(sb) sb.remove();
  const card=document.querySelector(".card.center"); if(card&&!card.querySelector(".ihgo")){ const b=document.createElement("div"); b.className="row ihgo"; b.style.justifyContent="center";
    b.innerHTML='<button class="btn go" type="button" style="background:var(--send);color:#1d1d24">📤 До результату й надсилання</button>'; b.firstChild.onclick=()=>$("#ihFab").click(); card.append(b); } };
})();
</script>
'''

def patch(s, code):
    if 'ih-quest34' in s: return s
    k = int(code[0]); l, d = KC[k]
    title = html.unescape(re.search(r'<title>([^<]*?)\s+—\s+інформатика', s).group(1))
    s, n = re.subn(r'  :root\{\s*--bg:#0e1020;.*?\n  \}', lambda m: ROOTV % (l, d), s, count=1, flags=re.S); assert n == 1, 'root'
    s, n = re.subn(r'background:\s*radial-gradient\(900px 500px.*?var\(--bg\);', 'background:var(--bg);', s, count=1, flags=re.S); assert n == 1, 'bg'
    s, n = re.subn(r'font-family:"Segoe UI",Avenir,Arial,sans-serif;', 'font-family:Nunito,system-ui,sans-serif;', s, count=1); assert n == 1, 'font'
    # норма часу для рядка (у 302 і 401 її не віддавали в window)
    if 'window.G6Qnorm=NORM' not in s:
        s, n = re.subn(r'(const NORM = LEVELS\.reduce\(\(s,L,i\)=>s\+lvlNorm\(i\),0\);)', r'\1 window.G6Qnorm=NORM;', s, count=1); assert n == 1, 'norm'
    # власні стилі — після основного <style> вкладеного документа
    i = s.find('</style>', s.find('--violet')); assert i > 0
    s = s[:i + 8] + OVR + s[i + 8:]
    s = s.replace('<meta name="theme-color" content="#5b3cc4">', f'<meta name="theme-color" content="{l}">', 1)
    s, n = re.subn(r'(<div class="wrap" id="app"></div>)', lambda m: SHELL % {'k': k, 'title': html.escape(title)} + m.group(1), s, count=1); assert n == 1, 'app'
    # оболонка — після блоку журналу (G6Jline), перед <!--seobody-->
    j = s.find('</script>', s.find('window.G6Jline=')); assert j > 0
    s = s[:j + 9] + '\n' + JS % {'k': k} + s[j + 9:]
    return s

n = 0
for c in CODES:
    f = ROOT + C[c]['url'] + 'index.html'
    s = open(f, encoding='utf-8').read(); s2 = patch(s, c)
    if s2 != s: open(f, 'w', encoding='utf-8').write(s2); n += 1
print('quest34_ih', n, 'з', len(CODES))

# ---- 301: та сама будова, що в 303 (вкладки, «Результат», рядок v1 уже є) — лише палітра й шрифти
P301 = [('--bg:#EEF4FA', '--bg:#f4f6fb'), ('--surface2:#E2ECF5', '--surface2:#e9edf5'), ('--fg:#1C2733', '--fg:#18202f'), ('--muted:#566676', '--muted:#5b6578'),
        ('--sky:#2F6FB3', '--sky:#1e8fd6'), ('--line:#C7D6E4', '--line:#dfe4ee'), ('--f-display:"Comfortaa",system-ui,sans-serif', '--f-display:"Unbounded","Arial Black",system-ui,sans-serif'),
        ('--bg:#121A22', '--bg:#11141b'), ('--surface:#1B2530', '--surface:#1a1f2a'), ('--surface2:#24313E', '--surface2:#232a38'), ('--fg:#E5EDF5', '--fg:#e8ecf4'),
        ('--muted:#9DB0C2', '--muted:#9aa4b6'), ('--sky:#86B6EE', '--sky:#5ab6f0'), ('--line:#33465A', '--line:#2b3242'),
        ('h1{font-size:clamp(1.6rem,5vw,2.3rem);color:var(--sky);line-height:1.2}', 'h1{font-weight:800;font-size:clamp(1.5rem,5vw,2.3rem);color:var(--sky);line-height:1.15}'),
        # Unbounded — лише для h1/h2 і великих цифр; вкладки, кнопки й h3 — Nunito, як у 303
        ('h1,h2,h3{font-family:var(--f-display);', 'h1,h2{font-family:var(--f-display)}h1,h2,h3{'),
        ('nav.tabs button{flex:0 0 auto;font-family:var(--f-display);font-weight:700;', 'nav.tabs button{flex:0 0 auto;font-family:var(--f-body);font-weight:800;'),
        ('.btn{font-family:var(--f-display);font-weight:700;', '.btn{font-family:var(--f-body);font-weight:800;'),
        ('[hidden]{display:none!important}', '[hidden]{display:none!important}@media(max-width:480px){#jFab{padding:10px 14px!important;font-size:14px!important;right:10px!important}}')]
def patch301(s):
    if '/*ih-301*/' in s: return s
    a = s.find(':root{', 1500); b = s.find('</style>', a); st = s[a:b]
    for x, y in P301:
        assert x in st, x
        st = st.replace(x, y)
    s = s[:a] + '/*ih-301*/' + st + s[b:]
    s = s.replace('<link rel="preconnect" href="https://fonts.googleapis.com">\n', '', 1)
    s = s.replace('<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Comfortaa:wght@600;700&family=Nunito:wght@400;600;700;800&display=swap">', '<link rel="stylesheet" href="/site/fonts.css">', 1)
    s = s.replace('<meta name="theme-color" content="#5b3cc4">', '<meta name="theme-color" content="#1e8fd6">', 1)
    assert 'googleapis' not in s
    return s
f = ROOT + C['301']['url'] + 'index.html'
s = open(f, encoding='utf-8').read(); s2 = patch301(s)
if s2 != s: open(f, 'w', encoding='utf-8').write(s2); print('301 оновлено')
