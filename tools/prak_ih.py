#!/usr/bin/env python3
"""Практичні й творчі роботи 2–4 класу (коди 2104–2111, 3104–3113, 4104–4109) — у стилі «Інфо-хаб».
• Токени «Інфо-хаб» і колір класу (світлий/темний) замість власної палітри й кольору з window.P.
• «📤 Надіслати вчителю»: рядок v1|… (16 полів) через посилання з entry.1997531456 — його
  перехоплює site/live.js і шле в Пульт; window.__urow дає живий прогрес у Пульті.
Ідемпотентний: уже оброблені сторінки (позначка /*ih-send*/) не змінює."""
import json, os, re, sys
ROOT = '/home/claude/infohab'
sys.path.insert(0, ROOT + '/tools')
from ih_style import KC
C = json.load(open(ROOT + '/tools/data/codes.json'))
CODES = [*range(2104, 2112), *range(3104, 3114), *range(4104, 4110)]

ROOTCSS = '''<style>
:root{--c:%s;--c2:color-mix(in srgb,var(--c) 16%%,#fff);--ink:#18202f;--muted:#5b6578;--bg:#f4f6fb;--card:#fff;--surface-2:#e9edf5;--line:#dfe4ee;--ok:#2e7d32;--okbg:#ebfbee;--bad:#c92a2a;--badbg:#fff5f5;--send:#ffb020;--send-ink:#1d1d24;--r:18px}
@media (prefers-color-scheme:dark){:root{--c:%s;--c2:color-mix(in srgb,var(--c) 22%%,#fff);--ink:#e8ecf4;--muted:#9aa4b6;--bg:#11141b;--card:#1a1f2a;--surface-2:#232a38;--line:#2b3242;--okbg:#17321f;--badbg:#3a1a1a}}
'''
EXTRA = '''/*ih*/.wrap{padding:14px 16px 96px}.head{background:var(--card);border:1px solid var(--line);border-top:6px solid var(--c);border-radius:var(--r);padding:12px 16px 14px;margin:4px 0 10px}
.eyebrow.bdg{display:inline-flex;font:800 12px Nunito,sans-serif;text-transform:uppercase;letter-spacing:.06em;color:#fff;background:var(--c);border-radius:999px;padding:3px 10px}
h1{color:var(--ink);font-weight:700;font-size:clamp(20px,4.6vw,26px)}.story{margin-bottom:0}
.send{border-color:var(--send);background:color-mix(in srgb,var(--send) 10%,var(--card))}.send .row{display:flex;gap:8px;flex-wrap:wrap;margin-top:8px}
.send input{flex:1 1 220px;min-width:0;font:700 18px Nunito,sans-serif;padding:10px 12px;border:2px solid var(--line);border-radius:14px;background:var(--card);color:var(--ink)}
.btn.snd,#fab{background:var(--send);color:var(--send-ink)}
#fab{position:fixed;right:14px;bottom:max(14px,env(safe-area-inset-bottom));z-index:20;border:0;border-radius:999px;padding:12px 18px;font:800 16px Nunito,sans-serif;box-shadow:0 8px 24px #0003;cursor:pointer}
@media(max-width:480px){#fab{padding:10px 14px;font-size:14px;right:10px}}
'''
SEND_JS = r'''/*ih-send*/
const FORM="https://docs.google.com/forms/d/e/1FAIpQLSeaDGNzqpEMjZyDt4WUwg3k3FAhGGW4pG1E8IcOk8b4LQsBVw/viewform?usp=pp_url&entry.1997531456=";
const clean=s=>String(s==null?"":s).replace(/[|\n\r]+/g," ").trim()||"—";
const hm=ms=>{const s=Math.round(ms/1000);return Math.floor(s/60)+" хв "+String(s%60).padStart(2,"0")+" с";};
function score(){const s=P.tasks.reduce((a,t)=>a+(st[t.id]||0),0),max=3*P.tasks.length,done=P.tasks.every(t=>st[t.id]);return{s,max,done,g:Math.max(1,Math.round(12*s/max))};}
function rowOf(name,cls){const c=score(),E=st.e||{},errs=P.tasks.reduce((a,t)=>a+(E[t.id]||0),0);
  const tasks=P.tasks.map((t,i)=>"З"+(i+1)+":"+(E[t.id]||0)+(st[t.id]?"":"н")).join(",");
  return["v1",P.grade,P.title,clean(cls),clean(name),1,"практична",c.done?c.g:"—",c.s+" з "+c.max+" ⭐",Math.round(100*c.s/c.max),errs,hm(st.t0?Date.now()-st.t0:0),"—","практична",c.done?"завершено":"не завершено",tasks].join("|");}
window.__urow=(n,c)=>rowOf(n,c);
function sendBox(){const c=score(),inp=el("input",{id:"jName",maxlength:"40",autocomplete:"off",placeholder:"Ім'я та перша літера прізвища",value:st.name||""}),fb=el("div",{class:"fb","aria-live":"polite"});
  const go=()=>{const nm=(inp.value||"").trim();if(nm.length<2){fb.className="fb bad";fb.textContent="Впиши ім'я, щоб учитель знав, чия це робота.";inp.focus();return;}
    st.name=nm;save();window.open(FORM+encodeURIComponent(rowOf(nm,P.grade+" клас")),"_blank");fb.className="fb ok";fb.textContent=c.done?"✅ Надіслано!":"Надіслано. Виконай решту завдань і надішли ще раз.";};
  inp.addEventListener("keydown",e=>{if(e.key==="Enter")go();});
  return el("div",{class:"card send",id:"sendBox"},el("h2",{},"📤 Надіслати вчителю"),
    el("p",{class:"eyebrow",style:"margin:0"},c.done?"Учитель побачить зірки й оцінку.":"Виконано "+P.tasks.filter(t=>st[t.id]).length+" з "+P.tasks.length+". Можна надіслати й зараз, а потім ще раз."),
    el("div",{class:"row"},inp,el("button",{class:"btn snd",type:"button",onclick:go},"Надіслати")),fb);}
'''

def patch(s, grade):
    if '/*ih-send*/' in s: return s
    l, d = KC[grade]
    # 1) палітра
    s, n = re.subn(r'<style>\n:root\{--c:#364fc7;.*?\n@media \(prefers-color-scheme:dark\)\{:root\{[^\n]*\}\}\n', lambda m: ROOTCSS % (l, d), s, count=1, flags=re.S)
    assert n == 1, 'root'
    s = s.replace('@media (prefers-reduced-motion:reduce)', EXTRA + '@media (prefers-reduced-motion:reduce)', 1)
    s = s.replace('<meta name="theme-color" content="#5b3cc4">', f'<meta name="theme-color" content="{l}">', 1)
    # 2) колір більше не з window.P
    s = s.replace('document.documentElement.style.setProperty("--c",P.color);document.documentElement.style.setProperty("--c2",P.color2);\n', '', 1)
    # 3) шапка-картка
    old = 'function header(){ return [el("div",{class:"eyebrow"},"Інформатика · "+P.grade+" клас · "+P.section),el("h1",{},P.title),el("div",{class:"story"},el("div",{class:"hero"},P.hero),el("div",{html:P.story}))]; }'
    assert old in s, 'header'
    s = s.replace(old, 'function header(){ return [el("header",{class:"head"},el("div",{class:"eyebrow bdg"},P.grade+" клас · "+P.section),el("h1",{},P.title),el("div",{class:"story"},el("div",{class:"hero"},P.hero),el("div",{html:P.story})))]; }', 1)
    # 4) надсилання
    s = s.replace('const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(st));}catch(e){}};\n', 'const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(st));}catch(e){}};\n' + SEND_JS, 1)
    old = '"Оцінка: "+Math.max(1,Math.round(12*s/max))+" з 12"))); }\n'
    assert old in s, 'menu'
    s = s.replace(old, '"Оцінка: "+Math.max(1,Math.round(12*s/max))+" з 12"))); }\n  if(done===P.tasks.length) app.append(sendBox());\n', 1)
    s = s.replace('app.append(el("p",{class:"eyebrow",style:"margin-top:14px"},"Скануй QR-код', 'if(done!==P.tasks.length) app.append(sendBox());\n  app.append(el("p",{class:"eyebrow",style:"margin-top:14px"},"Скануй QR-код', 1)
    old = 'function task(k){ const t=P.tasks[k]; app.innerHTML=""; let errs=0;'
    assert old in s, 'task'
    s = s.replace(old, old + ' if(!st.t0){st.t0=Date.now();save();}', 1)
    old = 'const win=()=>{ const s=errs===0?3:errs<=2?2:1; st[t.id]=Math.max(st[t.id]||0,s);'
    assert old in s, 'win'
    s = s.replace(old, 'const win=()=>{ const s=errs===0?3:errs<=2?2:1; st.e=st.e||{}; if(!st[t.id]||s>st[t.id]) st.e[t.id]=errs; st[t.id]=Math.max(st[t.id]||0,s);', 1)
    old = 'function route(){'
    s = s.replace(old, 'document.getElementById("fab").onclick=()=>{ if(location.hash){ location.hash=""; } setTimeout(()=>{ const b=document.getElementById("sendBox"); if(b){ b.scrollIntoView({block:"center"}); const i=b.querySelector("input"); if(i) i.focus({preventScroll:true}); } },50); };\n' + old, 1)
    s = s.replace('<body><div class="wrap" id="app"></div>', '<body><div class="wrap" id="app"></div><button id="fab" type="button">📤 Надіслати вчителю</button>', 1)
    return s

n = 0
for c in CODES:
    f = ROOT + C[str(c)]['url'] + 'index.html'
    s = open(f, encoding='utf-8').read()
    s2 = patch(s, c // 1000)
    if s2 != s:
        open(f, 'w', encoding='utf-8').write(s2); n += 1
print('prak_ih', n, 'з', len(CODES))
