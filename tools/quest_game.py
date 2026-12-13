"""Доповнення рушія квестів: читабельність результатів (для всіх квестів) і кібер-гейміфікація
розминки та вправ (вмикається полем L.gamify). Підключає tools/quest_engine.py."""

# ---------- читабельність: фідбек, підсумки, нічого не ховається під плаваючими кнопками ----------
READ_CSS = (
 "body{padding-bottom:96px}"
 "body .fb{font-size:17px;font-weight:700;line-height:1.45;border:1px solid transparent}"
 "body .fb.ok{color:var(--ink);background:color-mix(in srgb,var(--ok) 22%,var(--surface));border-color:var(--ok);border-left:6px solid var(--ok)}"
 "body .fb.bad{color:var(--ink);background:color-mix(in srgb,var(--bad) 20%,var(--surface));border-color:var(--bad);border-left:6px solid var(--bad)}"
 "body .fb.info{border-color:var(--line)}body .fb div,body .fb b{color:inherit}"
 ".card.done .actions .btn:disabled,#mRoot .card.done .btn:disabled{display:none}"
 ".q-ban .ban-tx{position:static;display:block;padding:10px 12px 0;color:var(--ink);font-size:12px}.q-ban{background:color-mix(in srgb,var(--class) 10%,var(--surface));border:1px solid var(--line)}.q-ban .ar>rect:first-child{display:none}"
 ".sc-st{background:color-mix(in srgb,#ffd43b 24%,var(--surface))!important;color:var(--ink)}.sc-st p,.sc-st .muted{color:var(--ink);font-weight:800}.sc-st small.muted{font-weight:700;opacity:.85}"
 ".q-win{position:relative;overflow:hidden;text-align:center;border:0!important;color:#2b1d00!important;background:linear-gradient(135deg,#fff3bf,#ffd43b 45%,#fab005)!important;box-shadow:0 0 0 3px #f59f00,0 0 34px #fcc41999!important}"
 ".q-win h3{font-size:24px!important;color:#2b1d00!important;letter-spacing:.02em}.q-win p,.q-win .muted{color:#3d2a00!important;font-weight:700}.q-win .btn{background:#2b1d00!important;color:#ffe066!important;border-color:#2b1d00!important}"
 ".q-win::before{content:\"\";position:absolute;inset:-40%;background:conic-gradient(from 0deg,transparent 0 20deg,#ffffff55 30deg,transparent 45deg 160deg,#ffffff44 175deg,transparent 190deg);animation:winspin 8s linear infinite;pointer-events:none}.q-win>*{position:relative}@keyframes winspin{to{transform:rotate(360deg)}}"
 "@media (prefers-reduced-motion:reduce){.q-win::before{animation:none}}"
)
READ_JS = r'''
/* видимий результат: фідбек не ховається під липкою смужкою чи кнопкою «Надіслати вчителю» */
function readable(){ let act=0; addEventListener("pointerdown",()=>{ act=Date.now(); },true); addEventListener("keydown",()=>{ act=Date.now(); },true);
  const topCover=()=>{ let t=0; document.querySelectorAll("nav.tabs,.q-top,.gx-hud").forEach(n=>{ const r=n.getBoundingClientRect(); if(getComputedStyle(n).position==="sticky"&&r.top<120&&r.height) t=Math.max(t,r.bottom); }); return t; };
  const show=fb=>{ if(Date.now()-act>2500||!fb.textContent.trim()||fb.closest("[hidden]")) return; const r=fb.getBoundingClientRect(), bot=innerHeight-96, top=topCover()+8;
    if(r.bottom>bot) scrollBy({top:Math.min(r.bottom-bot,r.top-top),behavior:A.reduced?"auto":"smooth"}); };
  new MutationObserver(ms=>{ const seen=new Set(); ms.forEach(m=>{ const n=m.target.nodeType===1?m.target:m.target.parentElement; const fb=n&&n.closest&&n.closest(".fb"); if(fb&&!seen.has(fb)){ seen.add(fb); setTimeout(()=>show(fb),60); } }); })
    .observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:["class"],characterData:true});
  const win=n=>{ if(n.nodeType!==1||!n.matches(".card")) return; const h=n.querySelector("h3"); if(h&&(/^🏁/.test(h.textContent)||(C.finale&&h.textContent===C.finale.title))) n.classList.add("q-win"); };
  new MutationObserver(ms=>ms.forEach(m=>m.addedNodes.forEach(win))).observe(A.root,{childList:true});
  const mp=document.querySelector("#mission")||A.root.parentElement; if(mp) new MutationObserver(ms=>ms.forEach(m=>m.addedNodes.forEach(win))).observe(mp,{childList:true,subtree:true}); }
'''

# ---------- кібер-гейміфікація розминки й вправ ----------
GAME_ART = r'''
const GXART={
 iceberg:'<svg viewBox="0 0 220 130" aria-hidden="true"><rect width="220" height="130" rx="10" fill="#0b1d3a"/><rect y="46" width="220" height="84" fill="#0e3a6b"/><path d="M0 46 Q30 40 60 46 T120 46 T180 46 T220 46" stroke="#7dd3fc" stroke-width="2" fill="none"/><path d="M84 46 L104 14 L118 28 L130 10 L148 46Z" fill="#e0f2fe"/><path d="M60 46 L148 46 L176 80 L150 118 L84 122 L46 92Z" fill="#7dd3fc" opacity=".55"/><text x="114" y="40" text-anchor="middle" font-size="10" font-weight="800" fill="#0b1d3a">АКТИВНИЙ</text><text x="112" y="92" text-anchor="middle" font-size="11" font-weight="800" fill="#e0f2fe">ПАСИВНИЙ СЛІД</text><g fill="#a5f3fc" font-size="9"><text x="20" y="70">cookies</text><text x="166" y="66">гео</text><text x="22" y="112">історія</text><text x="172" y="108">лайки</text></g></svg>',
 hook:'<svg viewBox="0 0 220 130" aria-hidden="true"><rect width="220" height="130" rx="10" fill="#1a0f33"/><path d="M110 0 V52" stroke="#a78bfa" stroke-width="3"/><path d="M110 52 Q110 74 96 74 Q84 74 84 62" stroke="#c4b5fd" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M84 62 l-6 8 l10 -2z" fill="#c4b5fd"/><rect x="74" y="78" width="72" height="44" rx="6" fill="#f43f5e"/><rect x="104" y="78" width="12" height="44" fill="#fde047"/><rect x="74" y="92" width="72" height="10" fill="#fde047"/><rect x="152" y="16" width="60" height="22" rx="11" fill="#fde047"/><text x="182" y="31" text-anchor="middle" font-size="10" font-weight="800" fill="#1a0f33">пароль?</text><g fill="#22d3ee" font-size="18"><text x="22" y="52">⚡</text><text x="184" y="100">⚡</text></g><text x="14" y="120" font-size="11" font-weight="900" fill="#f0abfc" letter-spacing="1">ФІШИНГ</text></svg>',
 idcard:'<svg viewBox="0 0 220 130" aria-hidden="true"><rect width="220" height="130" rx="10" fill="#0f172a"/><rect x="36" y="22" width="148" height="88" rx="10" fill="#1e293b" stroke="#22d3ee" stroke-width="2"/><circle cx="72" cy="58" r="18" fill="#a78bfa"/><circle cx="72" cy="52" r="7" fill="#ede9fe"/><path d="M60 70 q12 -12 24 0" fill="#ede9fe"/><g fill="#94a3b8"><rect x="100" y="42" width="70" height="7" rx="3"/><rect x="100" y="56" width="56" height="7" rx="3"/><rect x="100" y="70" width="62" height="7" rx="3"/></g><rect x="50" y="88" width="120" height="10" rx="4" fill="#22d3ee" opacity=".7"/><text x="110" y="122" text-anchor="middle" font-size="10" font-weight="800" fill="#67e8f9">ЦЕ ВСЕ — ПРО ТЕБЕ</text></svg>',
 shield:'<svg viewBox="0 0 220 130" aria-hidden="true"><rect width="220" height="130" rx="10" fill="#0c1a12"/><path d="M110 14 L150 28 V62 Q150 98 110 116 Q70 98 70 62 V28Z" fill="#16a34a" stroke="#86efac" stroke-width="3"/><path d="M92 64 l12 12 l24 -26" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/><g fill="#86efac" font-size="11" font-weight="800"><text x="14" y="62">НЕ</text><text x="14" y="78">МОВЧИ</text><text x="160" y="62">ДІЙ</text><text x="160" y="78">РАЗОМ</text></g></svg>'
};
'''
GAME_JS = r'''
function game(cfg){ if(!cfg) return; let gAct=0; addEventListener("pointerdown",()=>{ gAct=Date.now(); },true); addEventListener("keydown",()=>{ gAct=Date.now(); },true); const NS="http://www.w3.org/2000/svg", R=A.reduced, brief=cfg.brief||{};
  const lists=[["warmList","warm","Розминка"],["exList","ex","Вправи"]].map(([id,key,name])=>({box:document.getElementById(id),key,name})).filter(x=>x.box);
  lists.forEach(Lx=>{ const box=Lx.box; box.classList.add("gx"); Lx.st={energy:cfg.energy0??40,combo:0,best:0,tries:{},done:{}};
    const bar=A.el("i",{}), eTxt=A.el("b",{class:"gx-ev"},""), combo=A.el("span",{class:"gx-combo"}), dots=A.el("span",{class:"gx-dots"});
    const hud=A.el("div",{class:"gx-hud",role:"status","aria-live":"polite"},A.el("span",{class:"gx-e"},"⚡",A.el("span",{class:"gx-bar"},bar),eTxt),combo,dots);
    box.parentNode.insertBefore(hud,box); Lx.hud={hud,bar,eTxt,combo,dots};
    const cardsOf=()=>[...box.children].filter(n=>n.classList&&n.classList.contains("card"));
    const draw=()=>{ const s=Lx.st, cs=cardsOf(); bar.style.width=s.energy+"%"; eTxt.textContent=s.energy+"%"; combo.textContent=s.combo>1?"×"+s.combo+" КОМБО":"КОМБО ×"+Math.max(1,s.combo); combo.classList.toggle("hot",s.combo>1);
      dots.innerHTML=""; cs.forEach((c,k)=>dots.append(A.el("i",{class:c.classList.contains("done")?"on":k===cs.findIndex(x=>!x.classList.contains("done"))?"cur":""})));
      cs.forEach((c,k)=>c.classList.toggle("gx-cur",k===cs.findIndex(x=>!x.classList.contains("done")))); };
    const top=()=>{ const t=document.querySelector("nav.tabs"); hud.style.top=(t?t.offsetHeight:0)+"px"; }; top(); addEventListener("resize",top);
    function fx(card,good){ if(R){ card.classList.add(good?"gx-okflash":"gx-badflash"); setTimeout(()=>card.classList.remove("gx-okflash","gx-badflash"),400); return; }
      const f=A.el("div",{class:"gx-fx "+(good?"good":"bad"),"aria-hidden":"true"});
      if(good){ f.innerHTML='<svg viewBox="0 0 100 100" preserveAspectRatio="none"><path class="bolt" d="M58 0 L38 46 L54 46 L34 100 L72 38 L54 38 L70 0Z"/></svg>'; for(let q=0;q<14;q++){ const sp=A.el("i",{class:"sp"}); const a=Math.PI*2*q/14, d=60+Math.random()*70; sp.style.setProperty("--dx",(Math.cos(a)*d).toFixed(0)+"px"); sp.style.setProperty("--dy",(Math.sin(a)*d).toFixed(0)+"px"); f.append(sp); } }
      else f.innerHTML='<div class="glitch"></div>';
      card.append(f); card.classList.add(good?"gx-okflash":"gx-badflash"); setTimeout(()=>{ f.remove(); card.classList.remove("gx-okflash","gx-badflash"); },good?1100:600); }
    function pop(card,t,cls){ const p=A.el("div",{class:"gx-pop "+(cls||""),"aria-hidden":"true"},t); card.append(p); setTimeout(()=>p.remove(),R?700:1300); }
    function levelUp(k){ const t0=Date.now(), cs=cardsOf(), nx=cs.slice(k+1).find(c=>!c.classList.contains("done"));
      if(!nx){ if(cs.every(c=>c.classList.contains("done"))&&!box.querySelector(".gx-allclear")){ const b=A.el("div",{class:"card gx-allclear q-win"},A.el("h3",{},"🏆 "+Lx.name+": усі рівні пройдено!"),A.el("p",{},"Енергія "+Lx.st.energy+"% · найкраще комбо ×"+Math.max(1,Lx.st.best))); const nb=box.querySelector(".actions.next,.next")||null; box.insertBefore(b,cs[cs.length-1].nextSibling); if(!R) A.confetti(); } return; }
      const lv=cs.indexOf(nx)+1; nx.classList.add("gx-unlock"); const t=A.el("div",{class:"gx-lvl-t","aria-hidden":"true"},"РІВЕНЬ "+lv+" ▶"); nx.append(t); setTimeout(()=>{ t.remove(); nx.classList.remove("gx-unlock"); },R?600:1600);
      setTimeout(()=>{ if(gAct>t0) return; const r=nx.getBoundingClientRect(), off=hud.getBoundingClientRect().bottom+10; if(r.top<off||r.top>innerHeight*0.6) scrollBy({top:r.top-off,behavior:R?"auto":"smooth"}); },R?100:900); }
    function onResult(card,k,ok){ const s=Lx.st; if(ok){ if(s.done[k]) return; s.done[k]=1; const first=!s.tries[k]; if(first){ s.combo++; s.best=Math.max(s.best,s.combo); } else s.combo=0;
        const gain=first?12+4*Math.min(s.combo-1,4):6; s.energy=Math.min(100,s.energy+gain); fx(card,true); pop(card,"+⚡"+gain+(s.combo>1?" · ×"+s.combo:""),"good"); draw(); setTimeout(()=>levelUp(k),R?50:650); }
      else { s.tries[k]=(s.tries[k]||0)+1; s.combo=0; s.energy=Math.max(0,s.energy-8); fx(card,false); pop(card,"−⚡8","bad"); draw(); } }
    function decorate(card){ if(card.dataset.gx) return; card.dataset.gx=1; const cs=cardsOf(), k=cs.indexOf(card); if(k<0) return; const h=card.querySelector(".qhead h3");
      if(h&&!h.querySelector(".gx-l")) h.prepend(A.el("span",{class:"gx-l"},"LVL "+String(k+1).padStart(2,"0")));
      const bf=brief[Lx.key+":"+k]; if(bf&&GXART[bf[0]]&&!card.querySelector(".gx-brief")){ const q=card.querySelector("p.q"); const fig=A.el("figure",{class:"gx-brief"},A.el("div",{html:GXART[bf[0]]}),A.el("figcaption",{},A.el("b",{},"📡 Брифінг: "),bf[1])); (q||h).after(fig); }
      const fb=card.querySelector(':scope > [aria-live="polite"]'); if(fb){ let last=fb.className+"|"+fb.textContent;
        new MutationObserver(()=>{ const now=fb.className+"|"+fb.textContent; if(now===last) return; last=now; const i=cardsOf().indexOf(card); if(/\bok\b/.test(fb.className)&&card.classList.contains("done")) onResult(card,i,true); else if(/\bbad\b/.test(fb.className)) onResult(card,i,false); })
          .observe(fb,{attributes:true,attributeFilter:["class"],childList:true,characterData:true,subtree:true});
        if(/\bbad\b/.test(fb.className)&&!card.classList.contains("done")) setTimeout(()=>onResult(card,k,false),0); }
      card.querySelectorAll(".match").forEach(bolts); }
    new MutationObserver(()=>{ cardsOf().forEach(decorate); draw(); }).observe(box,{childList:true});
    cardsOf().forEach(c=>{ const k=cardsOf().indexOf(c); if(c.classList.contains("done")) Lx.st.done[k]=1; decorate(c); }); draw(); });
  /* блискавки між з'єднаними парами */
  function bolts(m){ if(m.dataset.gxb) return; m.dataset.gxb=1; const svg=document.createElementNS(NS,"svg"); svg.setAttribute("class","gx-bolts"); svg.setAttribute("aria-hidden","true");
    svg.innerHTML='<defs><linearGradient id="gxg'+Math.random().toString(36).slice(2,7)+'" x1="0" x2="1"><stop offset="0" stop-color="#a78bfa"/><stop offset="1" stop-color="#22d3ee"/></linearGradient></defs>'; const gid=svg.querySelector("linearGradient").id; m.append(svg);
    const cols=m.querySelectorAll(".col"); let shown=new Set(); const PAL=["#a78bfa","#22d3ee","#f472b6","#f59e0b","#34d399","#60a5fa"], ord=[];
    const jag=(a,b)=>{ const n=7, pts=[a]; for(let q=1;q<n;q++){ const t=q/n, x=a[0]+(b[0]-a[0])*t, y=a[1]+(b[1]-a[1])*t, dx=b[0]-a[0], dy=b[1]-a[1], L=Math.hypot(dx,dy)||1, j=(Math.random()*2-1)*7; pts.push([x-dy/L*j,y+dx/L*j]); } pts.push(b); return "M"+pts.map(p=>p[0].toFixed(1)+" "+p[1].toFixed(1)).join(" L"); };
    function draw(fresh){ const mb=m.getBoundingClientRect(); if(!mb.width) return; svg.setAttribute("viewBox","0 0 "+mb.width+" "+mb.height); [...svg.querySelectorAll("g")].forEach(g=>g.remove());
      [...cols[0].querySelectorAll(".mi.paired")].forEach(l=>{ const r=cols[1].querySelector('.mi.paired[data-i="'+l.dataset.i+'"]'); if(!r) return; const a=l.getBoundingClientRect(), b=r.getBoundingClientRect();
        const p1=[a.right-mb.left-2,a.top+a.height/2-mb.top], p2=[b.left-mb.left+2,b.top+b.height/2-mb.top], d=jag(p1,p2), g=document.createElementNS(NS,"g"), isNew=fresh&&!shown.has(l.dataset.i); shown.add(l.dataset.i); if(!ord.includes(l.dataset.i)) ord.push(l.dataset.i); const pc=PAL[ord.indexOf(l.dataset.i)%PAL.length]; l.style.setProperty("--pc",pc); r.style.setProperty("--pc",pc); g.style.setProperty("--pc",pc);
        g.setAttribute("class","gx-b"+(isNew&&!R?" new":"")); g.innerHTML='<path class="glow" d="'+d+'"/><path class="core" d="'+d+'"/><circle class="end" cx="'+p1[0]+'" cy="'+p1[1]+'" r="4"/><circle class="end" cx="'+p2[0]+'" cy="'+p2[1]+'" r="4"/>'; svg.append(g); }); }
    new MutationObserver(()=>draw(true)).observe(m,{subtree:true,attributes:true,attributeFilter:["class"]}); if(window.ResizeObserver) new ResizeObserver(()=>draw(false)).observe(m); draw(false);
    if(!R) setInterval(()=>{ if(document.hidden||!m.isConnected) return; const g=[...svg.querySelectorAll("g")]; if(!g.length) return; const one=g[Math.floor(Math.random()*g.length)]; one.classList.add("zap"); setTimeout(()=>one.classList.remove("zap"),180); },1400); }
}
'''
GAME_CSS = (
 ".gx-hud{position:sticky;z-index:4;display:flex;flex-wrap:wrap;align-items:center;gap:8px 12px;margin:0 0 12px;padding:8px 12px;border-radius:14px;"
 "background:linear-gradient(90deg,color-mix(in srgb,#7c3aed 16%,var(--surface)),color-mix(in srgb,#06b6d4 12%,var(--surface)));border:1px solid color-mix(in srgb,#8b5cf6 55%,var(--line));box-shadow:0 0 18px -6px #8b5cf6;font:800 13px var(--f-mono);color:var(--ink)}"
 ".gx-e{display:flex;align-items:center;gap:6px;flex:1;min-width:150px}.gx-bar{flex:1;height:10px;border-radius:99px;background:color-mix(in srgb,var(--ink) 14%,transparent);overflow:hidden}.gx-bar i{display:block;height:100%;border-radius:inherit;background:linear-gradient(90deg,#8b5cf6,#22d3ee);box-shadow:0 0 10px #22d3ee;transition:width .5s ease}"
 ".gx-combo{padding:2px 8px;border-radius:8px;border:1px solid var(--line)}.gx-combo.hot{color:#fff;background:linear-gradient(90deg,#f43f5e,#f59f00);border-color:transparent;box-shadow:0 0 12px #f43f5e88}"
 ".gx-dots{display:flex;gap:4px}.gx-dots i{width:9px;height:9px;border-radius:2px;background:color-mix(in srgb,var(--ink) 18%,transparent);transform:rotate(45deg)}.gx-dots i.on{background:#22d3ee;box-shadow:0 0 6px #22d3ee}.gx-dots i.cur{background:#a78bfa;box-shadow:0 0 6px #a78bfa}"
 ".gx>.card{position:relative;overflow:hidden;border:1px solid color-mix(in srgb,#8b5cf6 45%,var(--line));background:linear-gradient(160deg,color-mix(in srgb,#7c3aed 9%,var(--surface)),color-mix(in srgb,#06b6d4 6%,var(--surface)));box-shadow:0 0 0 1px #8b5cf61f,0 0 24px -10px #8b5cf6aa}"
 ".gx>.card.gx-cur{border-color:#a78bfa;box-shadow:0 0 0 2px #a78bfa66,0 0 26px -6px #a78bfa}.gx>.card.done{border-color:color-mix(in srgb,#22d3ee 55%,var(--ok));box-shadow:0 0 0 1px #22d3ee44,0 0 20px -10px #22d3ee}"
 ".gx>.card.done{padding-bottom:40px}.gx>.card.done::after{content:\"✓ РІВЕНЬ ПРОЙДЕНО\";position:absolute;bottom:0;right:16px;border-radius:9px 9px 0 0;padding:4px 14px;font:900 10px var(--f-mono);letter-spacing:.08em;color:#04202a;background:linear-gradient(90deg,#67e8f9,#22d3ee)}"
 ".gx .qhead h3{display:flex;align-items:center;gap:8px;flex-wrap:wrap}.gx-l{padding:2px 7px;border-radius:6px;font:900 11px var(--f-mono);letter-spacing:.08em;color:#fff;background:linear-gradient(90deg,#7c3aed,#0891b2);box-shadow:0 0 10px #7c3aed88}"
 ".gx .opt,.gx .chip,.gx .mi{transition:box-shadow .15s,border-color .15s}.gx .opt:hover,.gx .chip:hover,.gx .mi:hover{box-shadow:0 0 0 2px #a78bfa66,0 0 14px -4px #a78bfa}.gx .opt[aria-pressed=true],.gx .chip[aria-pressed=true],.gx .mi.sel{border-color:#a78bfa!important;box-shadow:0 0 0 2px #a78bfa,0 0 16px -2px #a78bfa}"
 ".gx .match{position:relative;column-gap:40px}.gx .mi.paired{border-color:var(--pc,#22d3ee);border-width:2px;background:color-mix(in srgb,var(--pc,#22d3ee) 16%,var(--surface));box-shadow:0 0 12px -4px var(--pc,#22d3ee)}"
 ".gx-bolts{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;overflow:visible;z-index:2}.gx-b .glow{fill:none;stroke:var(--pc,#a78bfa);stroke-width:7;opacity:.35;filter:blur(2px)}.gx-b .core{fill:none;stroke:var(--pc,#22d3ee);stroke-width:3;stroke-linejoin:round}.gx-b .end{fill:var(--pc,#22d3ee);stroke:#fff;stroke-width:1.5;filter:drop-shadow(0 0 4px var(--pc,#22d3ee))}"
 ".gx-b.new .core,.gx-b.new .glow{stroke-dasharray:400;stroke-dashoffset:400;animation:boltin .35s ease-out forwards}@keyframes boltin{to{stroke-dashoffset:0}}.gx-b.zap .glow{opacity:.85}.gx-b.zap .core{stroke-width:4}"
 ".gx-brief{margin:4px 0;display:grid;grid-template-columns:minmax(0,150px) minmax(0,1fr);gap:10px;align-items:center;padding:8px;border-radius:12px;background:color-mix(in srgb,#0f172a 6%,var(--surface-2));border:1px dashed color-mix(in srgb,#8b5cf6 50%,var(--line))}.gx-brief svg{display:block;width:100%;height:auto;border-radius:8px}.gx-brief figcaption{font-size:15px;line-height:1.4}@media (max-width:420px){.gx-brief{grid-template-columns:1fr}.gx-brief svg{max-width:240px;margin:0 auto}}"
 ".gx-fx{position:absolute;inset:0;pointer-events:none;z-index:5;display:grid;place-items:center}.gx-fx svg{width:42%;height:80%;filter:drop-shadow(0 0 10px #fde047) drop-shadow(0 0 22px #22d3ee);animation:boltflash .7s ease-out forwards}.gx-fx .bolt{fill:#fde047;stroke:#fff;stroke-width:1.5}@keyframes boltflash{0%{opacity:0;transform:scale(.6)}15%{opacity:1;transform:scale(1.05)}30%{opacity:.4}45%{opacity:1}100%{opacity:0;transform:scale(1.15)}}"
 ".gx-fx .sp{position:absolute;left:50%;top:50%;width:6px;height:6px;border-radius:50%;background:#fde047;box-shadow:0 0 8px #22d3ee,0 0 4px #fff;animation:spark .8s ease-out forwards}@keyframes spark{to{transform:translate(var(--dx),var(--dy)) scale(.2);opacity:0}}"
 ".gx-fx .glitch{position:absolute;inset:0;background:repeating-linear-gradient(0deg,#f43f5e22 0 3px,transparent 3px 7px);mix-blend-mode:normal;animation:glitch .5s steps(5) forwards}@keyframes glitch{0%{transform:translateX(-6px);opacity:1}25%{transform:translateX(5px)}50%{transform:translateX(-3px);opacity:.7}75%{transform:translateX(2px)}100%{transform:none;opacity:0}}"
 ".gx>.card.gx-okflash{box-shadow:0 0 0 3px #22d3ee,0 0 40px #22d3ee99!important}.gx>.card.gx-badflash{box-shadow:0 0 0 3px var(--bad),0 0 30px color-mix(in srgb,var(--bad) 60%,transparent)!important}"
 ".gx-pop{position:absolute;right:14px;top:44px;z-index:6;padding:4px 10px;border-radius:10px;font:900 18px var(--f-mono);pointer-events:none;animation:gxpop 1.3s ease-out forwards}.gx-pop.good{color:#04202a;background:linear-gradient(90deg,#67e8f9,#fde047);box-shadow:0 0 14px #22d3ee}.gx-pop.bad{color:#fff;background:#e11d48;box-shadow:0 0 12px #e11d48}@keyframes gxpop{0%{opacity:0;transform:translateY(10px) scale(.8)}15%{opacity:1;transform:none}80%{opacity:1}100%{opacity:0;transform:translateY(-16px)}}"
 ".gx-lvl-t{position:absolute;inset:0;display:grid;place-items:center;z-index:6;pointer-events:none;font:900 34px var(--f-mono);letter-spacing:.1em;color:#fff;text-shadow:0 0 8px #a78bfa,0 0 22px #22d3ee;background:color-mix(in srgb,#0b0f1f 55%,transparent);animation:lvlin 1.6s ease-out forwards}@keyframes lvlin{0%{opacity:0;letter-spacing:.6em}20%{opacity:1;letter-spacing:.1em}75%{opacity:1}100%{opacity:0}}"
 ".gx>.card.gx-unlock{animation:unlock .6s ease-out}@keyframes unlock{from{transform:scale(.97);filter:brightness(1.6)}}"
 "@media (prefers-reduced-motion:reduce){.gx-bar i,.gx .opt,.gx .chip,.gx .mi{transition:none}.gx-b.new .core,.gx-b.new .glow{animation:none;stroke-dashoffset:0}.gx-pop,.gx-lvl-t,.gx>.card.gx-unlock{animation:none}}"
)
