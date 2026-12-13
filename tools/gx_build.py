#!/usr/bin/env python3
"""Збирає site/gx.js — спільний ігровий модуль для ВСІХ уроків з розминкою/вправами (ігрова біблія «Інфо-хаб»):
трек Бульбика, серія 🔥, XP, реакції Бульбика/Маскобота, штамп «ДОВЕДЕНО», кольорові нитки, «⏭ Пропустити» у кожній вправі,
читабельний фідбек. Джерело — ті самі рядки, що й у квестах (tools/quest_game.py), тож правиться в одному місці.
Запуск: python3 tools/gx_build.py (check.sh звіряє, що файл свіжий)."""
import os, sys, re, json
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from quest_game import READ_CSS, READ_JS, GAME_ART, GAME_JS, GAME_CSS
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "site", "gx.js")

# зі спільного READ_JS беремо лише те, що не залежить від рушія квестів
def fn(src, name):
    a = src.index("function " + name + "(")
    d = 0; k = src.index("{", a)
    for j in range(k, len(src)):
        if src[j] == "{": d += 1
        elif src[j] == "}":
            d -= 1
            if d == 0: return src[a:j + 1]
skip_src = fn(READ_JS, "skipper")
# частина про етапи місії тут не потрібна: у місії пропуск дає сам рушій (addSkip, tools/mission_skip.py)
skip_src = re.sub(r'\n  cards\.forEach\(\(card,i\)=>\{[\s\S]*?\n    card\.append\(sb\); \}\);', '', skip_src, count=1)
assert "cards.forEach" not in skip_src
read_src = fn(READ_JS, "readable")

JS = """/* АВТОГЕНЕРОВАНО tools/gx_build.py з tools/quest_game.py — не правити вручну.
   Ігровий шар уроку «Інфо-хаб»: вмикається сам на сторінках з #warmList/#exList (крім квестів, де він уже вбудований). */
(function(){
if(window.__GX||document.querySelector(".gx-hud,.skipx,.q-roles")||!(document.getElementById("warmList")||document.getElementById("exList"))) return;
if(window.L&&window.L.gamify===false) return;
window.__GX=1;
const A={ reduced:!!(window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches),
  root:document.getElementById("mission")||document.querySelector("main")||document.body,
  el(tag,attrs,...kids){ const e=document.createElement(tag); attrs=attrs||{}; for(const k in attrs){ const v=attrs[k]; if(v==null||v===false) continue; if(k==="class") e.className=v; else if(k==="html") e.innerHTML=v; else e.setAttribute(k,v===true?"":v); } for(const c of kids.flat()){ if(c==null||c===false||c==="") continue; e.append(c.nodeType?c:document.createTextNode(c)); } return e; },
  confetti(){ if(A.reduced) return; const c=document.createElement("canvas"); c.setAttribute("aria-hidden","true"); c.style.cssText="position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:9999"; document.body.append(c);
    const x=c.getContext("2d"); c.width=innerWidth; c.height=innerHeight; const P=Array.from({length:90},()=>({x:Math.random()*c.width,y:-20-Math.random()*c.height*.4,v:2+Math.random()*3,w:6+Math.random()*6,a:Math.random()*6,c:["#2f9e44","#2f5bea","#f59f00","#e64980","#7a4fd8"][Math.floor(Math.random()*5)]})); let t=0;
    (function f(){ x.clearRect(0,0,c.width,c.height); P.forEach(p=>{ p.y+=p.v; p.a+=.1; x.fillStyle=p.c; x.fillRect(p.x+Math.sin(p.a)*6,p.y,p.w,p.w*.6); }); if(++t<150) requestAnimationFrame(f); else c.remove(); })(); } };
const C={finale:null};
""" + GAME_ART + "\n" + skip_src + "\n" + read_src + "\n" + GAME_JS + """
const css=document.createElement("style"); css.id="gx-css"; css.textContent=""" + json.dumps(READ_CSS + GAME_CSS, ensure_ascii=False) + """; document.head.append(css);
function go(){ readable(); skipper(); game((window.L&&window.L.gamify)||{}); }
if(document.readyState==="loading") document.addEventListener("DOMContentLoaded",()=>setTimeout(go,0)); else setTimeout(go,0);
})();
"""
if __name__ == "__main__":
    old = open(OUT, encoding="utf-8").read() if os.path.exists(OUT) else ""
    if "--check" in sys.argv:
        sys.exit(0 if old == JS else "site/gx.js застарів: запусти python3 tools/gx_build.py")
    if old != JS:
        open(OUT, "w", encoding="utf-8").write(JS); print("site/gx.js оновлено,", len(JS), "байт")
    else: print("site/gx.js без змін")
