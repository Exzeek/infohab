"""Доповнення рушія квестів: читабельність результатів (для всіх квестів) і гейміфікація у стилі «Інфо-хаб»
(трек Бульбика, серія, XP, штамп «ДОВЕДЕНО», нитки детектива) для розминки та вправ (вмикається полем L.gamify). Підключає tools/quest_engine.py."""

# ---------- читабельність: фідбек, підсумки, нічого не ховається під плаваючими кнопками ----------
READ_CSS = (
 ".q-hint{display:grid;gap:6px;justify-items:start}.q-hint-l{margin:0;padding-left:20px;display:grid;gap:6px;font-size:16px;line-height:1.45}.q-hint-l:empty{display:none}"
 ".q-roles{display:grid;gap:6px;border-left:6px solid var(--accent)}.q-roles-r{display:flex;flex-wrap:wrap;gap:6px}.q-roles-r span{padding:4px 10px;border-radius:99px;background:var(--surface-2);font:700 14px var(--f-body)}.q-roles small{color:var(--muted);font-size:14px}"
 ".q-roles.flash{animation:yes .6s}.q-win h4,.card.done>h4{margin:14px 0 2px}.q-learn{margin:4px 0 8px;padding-left:22px;display:grid;gap:4px;font-size:16px;text-align:left}.q-refl{display:flex;flex-wrap:wrap;gap:8px;justify-content:center}.q-refl [aria-pressed=true]{border-color:var(--accent);outline:2px solid var(--accent)}"
  "body{padding-bottom:96px}"
 "body .fb{font-size:17px;font-weight:700;line-height:1.45;border:1px solid transparent}"
 "body .fb.ok{color:var(--ink);background:color-mix(in srgb,var(--ok) 22%,var(--surface));border-color:var(--ok);border-left:6px solid var(--ok)}"
 "body .fb.bad{color:var(--ink);background:color-mix(in srgb,var(--bad) 20%,var(--surface));border-color:var(--bad);border-left:6px solid var(--bad)}"
 "body .fb.info{border-color:var(--line)}.skipb,.skipx{margin-top:10px}.card.done>.skipb,.card.done>.skipx{display:none}.skipb.armed,.skipx.armed{border-color:var(--warn);color:var(--warn)}.card.skipped{opacity:.92}.skipnote{margin:10px 0 0;padding:8px 12px;border-radius:10px;border:2px dashed var(--line);font-weight:700;color:var(--ink)}body .fb div,body .fb b{color:inherit}"
 ".card.done .actions .btn:disabled,#mRoot .card.done .btn:disabled{display:none}"
 ".q-ban .ban-tx{position:static;display:block;padding:10px 12px 0;color:var(--ink);font-size:13px}.q-ban{background:color-mix(in srgb,var(--class) 10%,var(--surface));border:1px solid var(--line)}.q-ban .ar>rect:first-child{display:none}"
 ".sc-st{background:color-mix(in srgb,#ffd43b 24%,var(--surface))!important;color:var(--ink)}.sc-st p,.sc-st .muted{color:var(--ink);font-weight:800}.sc-st small.muted{font-weight:700;opacity:.85}"
 ".q-win{position:relative;overflow:hidden;text-align:center;border:0!important;color:#2b1d00!important;background:linear-gradient(135deg,#fff3bf,#ffd43b 45%,#fab005)!important;box-shadow:0 0 0 3px #f59f00,0 0 34px #fcc41999!important}"
 ".q-win h3{font-size:24px!important;color:#2b1d00!important;letter-spacing:.02em}.q-win p,.q-win .muted{color:#3d2a00!important;font-weight:700}.q-win .btn{background:#2b1d00!important;color:#ffe066!important;border-color:#2b1d00!important}"
 ".q-win::before{content:\"\";position:absolute;inset:-40%;background:conic-gradient(from 0deg,transparent 0 20deg,#ffffff55 30deg,transparent 45deg 160deg,#ffffff44 175deg,transparent 190deg);animation:winspin 8s linear infinite;pointer-events:none}.q-win>*{position:relative}@keyframes winspin{to{transform:rotate(360deg)}}"
 "@media (prefers-reduced-motion:reduce){.q-win::before{animation:none}}"
)
READ_JS = r'''

/* ігрова біблія: сходинки підказок — 1-ша безкоштовна, 2-га ділить XP етапу навпіл, 3-тя — розбір прикладу */
function hintLadder(S,i,card,fb){ if(S.type==="safe") return; const H=(S.hints||[]).filter(Boolean); if(!H.length&&S.hintWrong) H.push(S.hintWrong); if(!H.length) return;
  const LB=["💡 Підказка (безкоштовно)","💡 Ще підказка (XP етапу ×0,5)","📖 Розбір прикладу"], NM=["Підказка","Підказка 2","Приклад"]; let k=0;
  const b=A.el("button",{class:"btn ghost small",type:"button"},LB[0]), out=A.el("ol",{class:"q-hint-l","aria-live":"polite"}), box=A.el("div",{class:"q-hint"},b,out);
  b.addEventListener("click",()=>{ if(items[i].done||k>=H.length) return; if(k>=1) items[i].half=true; out.append(A.el("li",{},A.el("b",{},NM[k]+": "),H[k])); k++; if(k>=H.length) b.remove(); else b.textContent=LB[k]; });
  fb.before(box); }
/* ролі в команді: пілот · штурман · перевіряльник, зміна кожні 2 етапи */
let roleN=0;
function questRoles(i){ let R=document.querySelector(".q-roles"); const ROLE=[["🕹️","Пілот","тримає мишку"],["🧭","Штурман","читає брифінг уголос"],["✅","Перевіряльник","звіряє відповідь до «Перевірити»"]];
  const paint=(note)=>{ R.innerHTML=""; R.append(A.el("b",{},"👥 Ролі команди · зміна кожні 2 етапи"),A.el("div",{class:"q-roles-r"},...ROLE.map((r,k)=>A.el("span",{},r[0]+" "+r[1]+" — "+r[2]))),A.el("small",{},note||"Сядьте так, щоб мишка переходила по колу.")); };
  if(!R){ R=A.el("div",{class:"q-roles card",role:"status","aria-live":"polite"}); const first=A.root.querySelector(":scope > .card"); A.root.insertBefore(R,first||null); paint(); return; }
  const done=items.filter(x=>x.done).length; if(done&&done%2===0&&done<items.length&&done/2>roleN){ roleN=done/2; paint("🔄 Зміна ролей! Мишку — штурману, штурман стає перевіряльником, перевіряльник — пілотом."); R.classList.remove("flash"); void R.offsetWidth; R.classList.add("flash"); } }
/* кінець квесту — підсумок, а не рейтинг: що вивчили + одне питання на рефлексію */
function finaleMore(){ const F=C.finale||{}, out=[]; if(F.learned&&F.learned.length) out.push(A.el("h4",{},"📚 Що ми вивчили"),A.el("ul",{class:"q-learn"},...F.learned.map(t=>A.el("li",{},t))));
  if(F.reflect){ const fb=A.el("p",{class:"muted","aria-live":"polite"}), row=A.el("div",{class:"q-refl"},...[["😌","спокійно"],["😐","так собі"],["😣","неприємно"]].map(([e,w])=>{ const b=A.el("button",{class:"btn ghost",type:"button","aria-label":w},e+" "+w);
      b.addEventListener("click",()=>{ row.querySelectorAll("button").forEach(x=>x.setAttribute("aria-pressed",String(x===b))); window.__REFL=w; fb.textContent="Дякуємо! Помилка — це підказка, а не кара."; }); return b; }));
    out.push(A.el("h4",{},"🤔 "+F.reflect),row,fb); }
  return out; }
/* пропуск: будь-яку справу місії (0 балів, цифру коду видно) і будь-яку вправу (можна повернутися) */
function skipper(){
  const confirmBtn=(b,label,go)=>{ let armed=0; b.addEventListener("click",()=>{ if(!armed){ armed=1; b.textContent="Точно? Натисни ще раз"; b.classList.add("armed"); setTimeout(()=>{ armed=0; b.textContent=label; b.classList.remove("armed"); },3500); return; } go(); }); };
  cards.forEach((card,i)=>{ if(card.querySelector(".skipb")||items[i].done) return; const lab="⏭ Пропустити справу (0 балів)", sb=A.el("button",{class:"btn ghost small skipb",type:"button"},lab);
    confirmBtn(sb,lab,()=>{ if(items[i].done) return; items[i].skip=true; sb.remove(); finish(i,0); cards[i].append(A.el("div",{class:"fb info"},"⏭ Справу пропущено. Цифру коду відкрито, щоб можна було йти далі. Розбери цю справу з учителем.")); });
    card.append(sb); });
  const lists=["warmList","exList"].map(id=>document.getElementById(id)).filter(Boolean);
  lists.forEach(box=>{ const cardsOf=()=>[...box.children].filter(n=>n.classList&&n.classList.contains("card")&&!n.classList.contains("gx-allclear")&&!n.classList.contains("gx-left"));
    const go=card=>{ const cs=cardsOf(), k=cs.indexOf(card), nx=cs.slice(k+1).concat(cs.slice(0,k)).find(c=>!c.classList.contains("done")&&!c.classList.contains("skipped")&&c!==card);
      box.dispatchEvent(new CustomEvent("gx-skip",{detail:{card,next:nx}}));
      if(nx){ const r=nx.getBoundingClientRect(), hud=box.previousElementSibling&&box.previousElementSibling.classList.contains("gx-hud")?box.previousElementSibling:null, tabs=document.querySelector("nav.tabs"), off=(tabs&&getComputedStyle(tabs).position==="sticky"?tabs.getBoundingClientRect().bottom:0)+(hud?hud.offsetHeight:0)+12; scrollBy({top:r.top-off,behavior:A.reduced?"auto":"smooth"}); } };
    const add=card=>{ if(card.querySelector(":scope > .skipx")||card.classList.contains("done")) return; const b=A.el("button",{class:"btn ghost small skipx",type:"button"},"⏭ Пропустити");
      b.addEventListener("click",()=>{ if(card.classList.contains("done")) return; card.classList.add("skipped"); if(!card.querySelector(":scope > .skipnote")) card.append(A.el("p",{class:"skipnote"},"⏭ Пропущено. Повернися сюди будь-коли — бали ще можна отримати.")); go(card); });
      card.append(b); };
    const sync=()=>cardsOf().forEach(c=>{ add(c); if(c.classList.contains("done")&&c.classList.contains("skipped")){ c.classList.remove("skipped"); const n=c.querySelector(":scope > .skipnote"); if(n) n.remove(); } });
    new MutationObserver(sync).observe(box,{childList:true,subtree:true,attributes:true,attributeFilter:["class"]}); sync(); }); }
/* видимий результат: фідбек не ховається під липкою смужкою чи кнопкою «Надіслати вчителю» */
function readable(){ let act=0, actIn=null; addEventListener("pointerdown",e=>{ act=Date.now(); actIn=e.target; },true); addEventListener("keydown",()=>{ act=Date.now(); },true);
  const topCover=()=>{ let t=0; document.querySelectorAll("nav.tabs,.q-top,.gx-hud").forEach(n=>{ const r=n.getBoundingClientRect(); if(getComputedStyle(n).position==="sticky"&&r.top<120&&r.height) t=Math.max(t,r.bottom); }); return t; };
  const show=fb=>{ if(actIn&&actIn.closest&&actIn.closest(".lp-ph")) return; if(Date.now()-act>2500||!fb.textContent.trim()||fb.closest("[hidden]")) return; const r=fb.getBoundingClientRect(), bot=innerHeight-96, top=topCover()+8;
    if(r.bottom>bot) scrollBy({top:Math.min(r.bottom-bot,r.top-top),behavior:A.reduced?"auto":"smooth"}); };
  new MutationObserver(ms=>{ const seen=new Set(); ms.forEach(m=>{ const n=m.target.nodeType===1?m.target:m.target.parentElement; const fb=n&&n.closest&&n.closest(".fb"); if(fb&&!seen.has(fb)){ seen.add(fb); setTimeout(()=>show(fb),60); } }); })
    .observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:["class"],characterData:true});
  const win=n=>{ if(n.nodeType!==1||!n.matches(".card")) return; const h=n.querySelector("h3"); if(h&&(/^🏁/.test(h.textContent)||(C.finale&&h.textContent===C.finale.title))) n.classList.add("q-win"); };
  new MutationObserver(ms=>ms.forEach(m=>m.addedNodes.forEach(win))).observe(A.root,{childList:true});
  const mp=document.querySelector("#mission")||A.root.parentElement; if(mp) new MutationObserver(ms=>ms.forEach(m=>m.addedNodes.forEach(win))).observe(mp,{childList:true,subtree:true}); }
'''
# ---------- гейміфікація розминки й вправ у стилі «Інфо-хаб»: детективний трек Бульбика ----------
from urllib.parse import quote as _q

BUB_SVG = ('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><path fill="#3d2b1f" d="M9 13c2-8 20-8 22 0z"/>'
  '<rect fill="#3d2b1f" x="6" y="12" width="28" height="3" rx="1.5"/><circle cx="20" cy="17" r="6" fill="#222"/>'
  '<circle cx="17.5" cy="16.5" r="1.6" fill="#fff"/><circle cx="22.5" cy="16.5" r="1.6" fill="#fff"/>'
  '<ellipse cx="20" cy="28" rx="11" ry="10" fill="#e03131"/><path d="M20 19v19" stroke="#222" stroke-width="1.6"/>'
  '<circle cx="15" cy="25" r="2.2" fill="#222"/><circle cx="25" cy="25" r="2.2" fill="#222"/>'
  '<circle cx="15.5" cy="32" r="1.8" fill="#222"/><circle cx="24.5" cy="32" r="1.8" fill="#222"/></svg>')
MASK_SVG = ('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><path d="M20 4v6" stroke="#5b6578" stroke-width="2"/>'
  '<circle cx="20" cy="4" r="2.6" fill="#f06595"/><rect x="5" y="10" width="30" height="23" rx="6" fill="#5b6578"/>'
  '<rect x="8" y="13" width="24" height="17" rx="4" fill="#a5d8ff"/><path d="M6 17.5h28v7H6z" fill="#18202f"/>'
  '<circle cx="14" cy="21" r="2.4" fill="#fff"/><circle cx="26" cy="21" r="2.4" fill="#fff"/>'
  '<path d="M15 27q5 3 10-1" stroke="#18202f" stroke-width="1.7" fill="none" stroke-linecap="round"/>'
  '<rect x="15" y="33" width="10" height="4" fill="#5b6578"/></svg>')
_uri = lambda s: 'url("data:image/svg+xml,' + _q(s, safe=' =:/,;"\'') .replace('"', "'") + '")'

GAME_ART = r"""
const GXBUB='""" + BUB_SVG.replace('xmlns="http://www.w3.org/2000/svg" ', '') + r"""', GXMASK='""" + MASK_SVG.replace('xmlns="http://www.w3.org/2000/svg" ', '') + r"""';
const GXART={
 iceberg:'<svg viewBox="0 0 220 130" aria-hidden="true"><rect width="220" height="130" fill="#dcebff"/><circle cx="186" cy="22" r="11" fill="#ffd43b"/><rect y="48" width="220" height="82" fill="#3b6fe0"/><path d="M0 48 Q30 42 60 48 T120 48 T180 48 T220 48" stroke="#fff" stroke-width="2.5" fill="none"/><path d="M84 48 L104 16 L118 30 L130 12 L148 48Z" fill="#fff" stroke="#9cc0ff" stroke-width="1.5"/><path d="M60 48 L148 48 L176 82 L150 118 L84 122 L46 92Z" fill="#a5c8ff" opacity=".9"/><text x="116" y="42" text-anchor="middle" font-size="9" font-weight="800" fill="#1d3f99">АКТИВНИЙ</text><text x="112" y="92" text-anchor="middle" font-size="11" font-weight="900" fill="#13306e">ПАСИВНИЙ СЛІД</text><g fill="#fff" font-size="9" font-weight="700"><text x="12" y="70">cookies</text><text x="178" y="70">гео</text><text x="12" y="114">історія</text><text x="172" y="112">лайки</text></g></svg>',
 hook:'<svg viewBox="0 0 220 130" aria-hidden="true"><rect width="220" height="130" fill="#fff3d6"/><path d="M110 0 V50" stroke="#5b6578" stroke-width="2.5"/><path d="M110 50 Q110 72 96 72 Q84 72 84 60" stroke="#5b6578" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M84 60 l-6 8 l10 -2z" fill="#5b6578"/><rect x="72" y="78" width="76" height="44" rx="6" fill="#e03131"/><rect x="104" y="78" width="12" height="44" fill="#ffb020"/><rect x="72" y="93" width="76" height="10" fill="#ffb020"/><rect x="146" y="14" width="66" height="24" rx="12" fill="#2f5bea"/><path d="M156 36 l-8 10 l14 -8z" fill="#2f5bea"/><text x="179" y="30" text-anchor="middle" font-size="11" font-weight="800" fill="#fff">пароль?</text><text x="10" y="24" font-size="11" font-weight="900" fill="#c2255c">🎁 ПРИЗ!</text><text x="10" y="120" font-size="11" font-weight="900" fill="#18202f" letter-spacing="1">ФІШИНГ</text></svg>',
 idcard:'<svg viewBox="0 0 220 130" aria-hidden="true"><rect width="220" height="130" fill="#e3f3e4"/><rect x="36" y="18" width="148" height="88" rx="10" fill="#fff" stroke="#2f9e44" stroke-width="3"/><circle cx="72" cy="56" r="18" fill="#2f5bea"/><circle cx="72" cy="50" r="7" fill="#dbe4ff"/><path d="M60 68 q12 -12 24 0" fill="#dbe4ff"/><g fill="#c5ccd8"><rect x="100" y="40" width="70" height="7" rx="3"/><rect x="100" y="54" width="56" height="7" rx="3"/><rect x="100" y="68" width="62" height="7" rx="3"/></g><rect x="50" y="86" width="120" height="10" rx="4" fill="#ffb020"/><text x="110" y="122" text-anchor="middle" font-size="10" font-weight="900" fill="#1f6b33">ЦЕ ВСЕ — ПРО ТЕБЕ</text></svg>',
 shield:'<svg viewBox="0 0 220 130" aria-hidden="true"><rect width="220" height="130" fill="#e7f5ff"/><path d="M110 14 L150 28 V62 Q150 98 110 116 Q70 98 70 62 V28Z" fill="#2f9e44" stroke="#1f6b33" stroke-width="3"/><path d="M92 64 l12 12 l24 -26" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/><g fill="#18202f" font-size="11" font-weight="900"><text x="12" y="62">НЕ</text><text x="12" y="78">МОВЧИ</text><text x="160" y="62">ДІЙ</text><text x="160" y="78">РАЗОМ</text></g></svg>'
};
"""
GAME_JS = r"""
function game(cfg){ if(!cfg) return; let gAct=0; addEventListener("pointerdown",()=>{ gAct=Date.now(); },true); addEventListener("keydown",()=>{ gAct=Date.now(); },true);
  const NS="http://www.w3.org/2000/svg", R=A.reduced, brief=cfg.brief||{};
  const YAY=["Влучно!","Є доказ!","Супер-детектив!","Так тримати!","Бульбик пишається!"], NAH=["Хе-хе, не те!","Майже… спробуй ще!","Маскобот радіє — не давай йому!"];
  const pick=a=>a[Math.floor(Math.random()*a.length)];
  const lists=[["warmList","warm","Розминка"],["exList","ex","Вправи"]].map(([id,key,name])=>({box:document.getElementById(id),key,name})).filter(x=>x.box);
  lists.forEach(Lx=>{ const box=Lx.box; box.classList.add("gx"); Lx.st={xp:0,streak:0,best:0,tries:{},done:{}};
    const track=A.el("div",{class:"gx-track"}), bug=A.el("span",{class:"gx-bug",html:GXBUB}), streak=A.el("span",{class:"gx-streak"}), xp=A.el("span",{class:"gx-xp"}), comp=A.el("span",{class:"gx-comp"});
    const hud=A.el("div",{class:"gx-hud",role:"status","aria-live":"polite"},A.el("div",{class:"gx-road"},track,bug),A.el("div",{class:"gx-stats"},streak,xp),comp);
    box.parentNode.insertBefore(hud,box); Lx.hud=hud;
    const cardsOf=()=>[...box.children].filter(n=>n.classList&&n.classList.contains("card")&&!n.classList.contains("gx-allclear")&&!n.classList.contains("gx-left"));
    const open_=c=>!c.classList.contains("done")&&!c.classList.contains("skipped");
    const draw=()=>{ const s=Lx.st, cs=cardsOf(), cur=cs.findIndex(open_);
      if(track.children.length!==cs.length){ track.innerHTML=""; cs.forEach((c,k)=>track.append(A.el("i",{},String(k+1)))); }
      [...track.children].forEach((d,k)=>{ const on=cs[k]&&cs[k].classList.contains("done"); const sk=!on&&cs[k]&&cs[k].classList.contains("skipped"); d.className=on?"on":sk?"skip":k===cur?"cur":""; d.textContent=on?"✓":sk?"–":String(k+1); });
      const at=cur<0?Math.max(0,cs.length-1):cur; bug.style.left="calc("+((at+.5)/Math.max(1,cs.length)*100).toFixed(2)+"% - 13px)";
      streak.textContent="🔥 "+s.streak; streak.classList.toggle("hot",s.streak>2); streak.title="Серія правильних з першої спроби (після помилки зберігається половина)";
      comp.textContent=cs.filter(c=>c.classList.contains("done")).length+"/"+cs.length+" · 🔥"+s.streak+" · "+s.xp+" XP";
      xp.textContent="⭐ "+s.xp+" XP"; cs.forEach((c,k)=>c.classList.toggle("gx-cur",k===cur)); };
    const top=()=>{ const t=document.querySelector("nav.tabs"); hud.style.top=(t?t.offsetHeight:0)+"px"; }; top(); addEventListener("resize",top);
    /* реакція персонажа — окремий рядок під відгуком: ніколи не лягає на текст запитання */
    function react(card,good,text,chip,chipCls){ const fb=card.querySelector(':scope > [aria-live="polite"]'); let r=card.querySelector(":scope > .gx-react");
      if(!r){ r=A.el("div",{class:"gx-react","aria-hidden":"true"}); (fb||card.lastElementChild).after(r); }
      r.className="gx-react "+(good?"good":"bad"); r.innerHTML=""; r.append(A.el("b",{class:"gx-say"},text));
      if(chip) r.append(A.el("span",{class:"gx-pop "+(chipCls||"")},chip)); void r.offsetWidth; r.classList.add("in"); }
    function fx(card,good){ card.classList.remove("gx-yes","gx-no"); void card.offsetWidth; card.classList.add(good?"gx-yes":"gx-no"); setTimeout(()=>card.classList.remove("gx-yes","gx-no"),900);
      if(good){ if(!R){ const st=A.el("div",{class:"gx-stamp","aria-hidden":"true"},"ДОВЕДЕНО"); card.append(st); setTimeout(()=>st.remove(),900); }
        card.querySelectorAll('.opt[aria-pressed="true"],.chip[aria-pressed="true"],.chip.sel,.mi.paired,.row,tbody tr,input').forEach((n,i)=>{ n.style.setProperty("--d",(i*70)+"ms"); n.classList.remove("gx-wave"); void n.offsetWidth; n.classList.add("gx-wave"); setTimeout(()=>n.classList.remove("gx-wave"),900+i*70); }); } }
    function bump(){ xp.classList.remove("bump"); void xp.offsetWidth; xp.classList.add("bump"); }
    function left(){ const cs=cardsOf(), sk=cs.filter(c=>!c.classList.contains("done")); let L=box.querySelector(".gx-left"); if(!sk.length||sk.some(open_)){ if(L) L.remove(); return; }
      if(!L){ L=A.el("div",{class:"card gx-left"}); box.insertBefore(L,cs[cs.length-1].nextSibling); } L.innerHTML=""; L.append(A.el("h3",{},"🐞 Майже все! Залишились пропущені:"),A.el("div",{class:"gx-left-b"},...sk.map(c=>{ const b=A.el("button",{class:"btn small",type:"button"},"Рівень "+(cs.indexOf(c)+1)); b.addEventListener("click",()=>{ const r=c.getBoundingClientRect(), off=hud.getBoundingClientRect().bottom+10; scrollBy({top:r.top-off,behavior:R?"auto":"smooth"}); }); return b; }))); }
    box.addEventListener("gx-skip",()=>{ Lx.st.streak=Math.floor(Lx.st.streak/2); draw(); left(); });
    function levelUp(k){ const t0=Date.now(), cs=cardsOf(), nx=cs.slice(k+1).find(open_)||cs.find(open_);
      if(!nx){ left(); if(cs.every(c=>c.classList.contains("done"))&&!box.querySelector(".gx-allclear")){ const b=A.el("div",{class:"card gx-allclear q-win"},A.el("span",{class:"gx-dance",html:GXBUB,"aria-hidden":"true"}),A.el("h3",{},"🏆 "+Lx.name+": усі рівні пройдено!"),A.el("p",{},"⭐ "+Lx.st.xp+" XP · найдовша серія 🔥 "+Lx.st.best)); box.insertBefore(b,cs[cs.length-1].nextSibling); if(!R) A.confetti(); } return; }
      const lv=cs.indexOf(nx)+1; nx.classList.remove("gx-unlock"); void nx.offsetWidth; nx.classList.add("gx-unlock"); const t=A.el("div",{class:"gx-lvl-t","aria-hidden":"true"},A.el("span",{html:GXBUB}),"Рівень "+lv+" відкрито!"); Lx.hud.append(t); setTimeout(()=>{ t.remove(); nx.classList.remove("gx-unlock"); },R?900:1900);
      setTimeout(()=>{ if(gAct>t0) return; const r=nx.getBoundingClientRect(), off=hud.getBoundingClientRect().bottom+10; if(r.top<off||r.top>innerHeight*0.6) scrollBy({top:r.top-off,behavior:R?"auto":"smooth"}); },R?100:900); }
    function onResult(card,k,ok){ const s=Lx.st; if(ok){ if(s.done[k]) return; s.done[k]=1; const first=!s.tries[k]; if(first){ s.streak++; s.best=Math.max(s.best,s.streak); } else s.streak=Math.floor(s.streak/2);
        const gain=first?10+2*Math.min(s.streak-1,5):5; s.xp+=gain; fx(card,true); react(card,true,pick(YAY),"+"+gain+" XP"+(s.streak>1?" · 🔥"+s.streak:""),"good"); draw(); bump(); setTimeout(()=>levelUp(k),R?50:950); }
      else { s.tries[k]=(s.tries[k]||0)+1; const had=s.streak; s.streak=Math.floor(s.streak/2); fx(card,false); react(card,false,pick(NAH),had>1?"🔥 серія збережена наполовину: "+s.streak:"","bad"); draw(); } }
    function decorate(card){ if(card.dataset.gx) return; card.dataset.gx=1; const cs=cardsOf(), k=cs.indexOf(card); if(k<0) return; const h=card.querySelector(".qhead h3");
      if(h&&!h.querySelector(".gx-l")) h.prepend(A.el("span",{class:"gx-l"},"РІВЕНЬ "+(k+1)));
      const bf=brief[Lx.key+":"+k]; if(bf&&GXART[bf[0]]&&!card.querySelector(".gx-brief")){ const q=card.querySelector("p.q"); const fig=A.el("figure",{class:"gx-brief"},A.el("div",{class:"gx-photo",html:GXART[bf[0]]}),A.el("figcaption",{},A.el("b",{},"🔎 Підказка детектива: "),bf[1])); (q||h).after(fig); }
      const fb=card.querySelector(':scope > [aria-live="polite"]'); if(fb){ let last=fb.className+"|"+fb.textContent;
        new MutationObserver(()=>{ const now=fb.className+"|"+fb.textContent; if(now===last) return; last=now; const i=cardsOf().indexOf(card); if(/\bok\b/.test(fb.className)&&card.classList.contains("done")) onResult(card,i,true); else if(/\bbad\b/.test(fb.className)) onResult(card,i,false); })
          .observe(fb,{attributes:true,attributeFilter:["class"],childList:true,characterData:true,subtree:true});
        if(/\bbad\b/.test(fb.className)&&!card.classList.contains("done")) setTimeout(()=>onResult(card,k,false),0); }
      card.querySelectorAll(".match").forEach(threads); }
    new MutationObserver(()=>{ cardsOf().forEach(decorate); draw(); }).observe(box,{childList:true});
    cardsOf().forEach(c=>{ const k=cardsOf().indexOf(c); if(c.classList.contains("done")) Lx.st.done[k]=1; decorate(c); }); draw(); });
  /* нитки детектива між з'єднаними парами: кожна пара — свій колір шпильки */
  function threads(m){ if(m.dataset.gxt) return; m.dataset.gxt=1; const svg=document.createElementNS(NS,"svg"); svg.setAttribute("class","gx-th"); svg.setAttribute("aria-hidden","true"); m.append(svg);
    const cols=m.querySelectorAll(".col"), PAL=["#2f9e44","#2f5bea","#f59f00","#e64980","#0f8a8a","#7a4fd8"], ord=[], shown=new Set();
    function draw(fresh){ const mb=m.getBoundingClientRect(); if(!mb.width) return; svg.setAttribute("viewBox","0 0 "+mb.width+" "+mb.height); svg.innerHTML="";
      [...cols[0].querySelectorAll(".mi.paired")].forEach(l=>{ const r=cols[1].querySelector('.mi.paired[data-i="'+l.dataset.i+'"]'); if(!r) return; const a=l.getBoundingClientRect(), b=r.getBoundingClientRect();
        if(!ord.includes(l.dataset.i)) ord.push(l.dataset.i); const pc=PAL[ord.indexOf(l.dataset.i)%PAL.length]; l.style.setProperty("--pc",pc); r.style.setProperty("--pc",pc);
        const x1=a.right-mb.left-3, y1=a.top+a.height/2-mb.top, x2=b.left-mb.left+3, y2=b.top+b.height/2-mb.top, sag=10+Math.abs(y2-y1)*.08, dx=(x2-x1)*.5;
        const d="M"+x1+" "+y1+" C"+(x1+dx)+" "+(y1+sag)+" "+(x2-dx)+" "+(y2+sag)+" "+x2+" "+y2, isNew=fresh&&!shown.has(l.dataset.i); shown.add(l.dataset.i);
        const g=document.createElementNS(NS,"g"); g.setAttribute("class","gx-t"+(isNew&&!R?" new":"")); g.style.setProperty("--pc",pc);
        g.innerHTML='<path class="sh" pathLength="1" d="'+d+'"/><path class="ln" pathLength="1" d="'+d+'"/><circle class="pin" cx="'+x1+'" cy="'+y1+'" r="5.5"/><circle class="pin" cx="'+x2+'" cy="'+y2+'" r="5.5"/><circle class="hl" cx="'+(x1-1.6)+'" cy="'+(y1-1.6)+'" r="1.6"/><circle class="hl" cx="'+(x2-1.6)+'" cy="'+(y2-1.6)+'" r="1.6"/>'; svg.append(g); }); }
    new MutationObserver(()=>draw(true)).observe(m,{subtree:true,attributes:true,attributeFilter:["class"]}); if(window.ResizeObserver) new ResizeObserver(()=>draw(false)).observe(m); draw(false); }
}
"""
GAME_CSS = (
 ":root{--class-text:color-mix(in srgb,var(--class) 72%,#000);--on-class:#fff}"
 "@media (prefers-color-scheme:dark){:root:not([data-theme=\"light\"]){--class-text:var(--class);--on-class:#11141b}}:root[data-theme=\"dark\"]{--class-text:var(--class);--on-class:#11141b}"
 ".gx{position:relative}"
 ".gx-hud{position:sticky;z-index:4;display:flex;flex-wrap:wrap;align-items:center;gap:6px 12px;margin:0 0 14px;padding:10px 12px 8px;border-radius:var(--r-lg);"
 "background:var(--surface);border:2px solid var(--line);box-shadow:0 4px 0 var(--line);color:var(--ink)}"
 ".gx-road{position:relative;flex:1 1 230px;padding-top:20px}.gx-track{display:flex;justify-content:space-between;position:relative}"
 ".gx-track::before{content:\"\";position:absolute;left:10px;right:10px;top:50%;border-top:3px dotted color-mix(in srgb,var(--ink) 25%,transparent)}"
 ".gx-track i{position:relative;width:22px;height:22px;border-radius:50%;display:grid;place-items:center;font:800 13px var(--f-body);font-style:normal;"
 "background:var(--surface-2);color:var(--muted);border:2px solid var(--line)}"
 ".gx-track i.on{background:var(--class-text);border-color:var(--class-text);color:var(--on-class)}.gx-track i.cur{background:var(--surface);border-color:var(--accent);color:var(--accent);box-shadow:0 0 0 3px color-mix(in srgb,var(--accent) 25%,transparent)}"
 ".gx-bug{position:absolute;top:-6px;width:26px;height:26px;transition:left .6s cubic-bezier(.4,1.6,.5,1);filter:drop-shadow(0 2px 0 rgba(0,0,0,.15))}.gx-bug svg{width:100%;height:100%;display:block}"
 ".gx-stats{display:flex;gap:8px;font:800 14px var(--f-display);white-space:nowrap}"
 ".gx-streak,.gx-xp{padding:3px 10px;border-radius:99px;background:var(--surface-2);border:2px solid var(--line)}"
 ".gx-streak{color:var(--muted)}.gx-streak.hot{color:#fff;background:linear-gradient(180deg,#c2410c,#9a3412);border-color:#7c2d12;animation:flame 1s ease-in-out infinite alternate}@keyframes flame{to{transform:scale(1.07) rotate(-2deg)}}"
 ".gx-xp{color:var(--send-ink);background:var(--send);border-color:color-mix(in srgb,var(--send) 70%,#000)}"
 ".gx>.card{position:relative;isolation:isolate;overflow:hidden;border:2px solid var(--line);box-shadow:0 4px 0 var(--line);transition:border-color .2s,box-shadow .2s}"
 ".gx>.card.gx-cur{border-color:var(--accent);box-shadow:0 4px 0 color-mix(in srgb,var(--accent) 70%,#000)}"
 ".gx>.card.done{border-color:var(--class);box-shadow:0 4px 0 color-mix(in srgb,var(--class) 70%,#000);padding-bottom:44px}"
 ".gx>.card.done::after{content:\"✓ ДОВЕДЕНО\";position:absolute;right:14px;bottom:10px;transform:rotate(-5deg);padding:2px 10px;border:2px solid var(--class);border-radius:6px;font:900 13px var(--f-mono);letter-spacing:.1em;color:var(--class-text);background:var(--surface)}"
 ".gx .qhead h3{display:flex;align-items:center;gap:8px;flex-wrap:wrap}.gx-l{padding:3px 8px;border-radius:6px;font:900 13px var(--f-mono);letter-spacing:.06em;color:var(--on-class);background:var(--class-text)}.gx>.card.gx-cur .gx-l{background:var(--accent)}"
 ".gx .opt,.gx .mi{border-width:2px;box-shadow:0 3px 0 var(--line);transition:transform .08s,box-shadow .08s,border-color .15s}"
 ".gx .opt:active,.gx .mi:active,.gx .chip:active{transform:translateY(2px);box-shadow:0 1px 0 var(--line)}"
 ".gx .opt[aria-pressed=\"true\"],.gx .mi.sel{border-color:var(--accent)!important;background:color-mix(in srgb,var(--accent) 10%,var(--surface));box-shadow:0 3px 0 color-mix(in srgb,var(--accent) 70%,#000)}"
 ".gx .match{position:relative;column-gap:40px}@media (max-width:560px){.gx .match.match{column-gap:14px;grid-template-columns:minmax(0,1fr) minmax(0,1fr)}.gx .match .col{grid-template-columns:minmax(0,1fr)}.gx .match .mi{min-width:0;padding:9px 7px;font-size:15px;line-height:1.3;overflow-wrap:anywhere;hyphens:auto}}.gx .mi.paired{border-color:var(--pc,var(--class))!important;background:color-mix(in srgb,var(--pc,var(--class)) 12%,var(--surface));box-shadow:0 3px 0 var(--pc,var(--class))}"
 ".gx-th{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;overflow:visible;z-index:2}"
 ".gx-t .ln{fill:none;stroke:var(--pc);stroke-width:2.6;stroke-linecap:round}.gx-t .sh{fill:none;stroke:#000;opacity:.18;stroke-width:2.6;transform:translate(1px,2px)}"
 ".gx-t .pin{fill:var(--pc);stroke:#fff;stroke-width:1.6}.gx-t .hl{fill:#fff;opacity:.8}"
 ".gx-t.new .ln,.gx-t.new .sh{stroke-dasharray:1;stroke-dashoffset:1;animation:thread .45s ease-out forwards}@keyframes thread{to{stroke-dashoffset:0}}.gx-t.new .pin{animation:pin .35s cubic-bezier(.3,1.8,.5,1)}@keyframes pin{from{r:0}}"
 ".gx-brief{margin:6px 0 4px;display:grid;grid-template-columns:minmax(0,170px) minmax(0,1fr);gap:14px;align-items:center}"
 ".gx-photo{position:relative;padding:7px 7px 9px;background:#fff;border-radius:6px;box-shadow:0 3px 10px rgba(0,0,0,.18);transform:rotate(-2deg)}"
 ".gx-photo::before{content:\"\";position:absolute;left:50%;top:-8px;width:56px;height:16px;transform:translateX(-50%) rotate(2deg);background:color-mix(in srgb,var(--send) 70%,transparent)}"
 ".gx-photo svg{display:block;width:100%;height:auto;border-radius:3px}.gx-brief figcaption{font-size:16px;line-height:1.45}"
 "@media (max-width:440px){.gx-brief{grid-template-columns:1fr}.gx-photo{max-width:250px;margin:6px auto 0}}"
 "body .gx .fb.ok,body .gx .fb.bad{position:relative;padding:12px 14px 12px 62px;min-height:52px;display:flex;align-items:center;border-radius:14px}"
 "body .gx .fb.ok::before,body .gx .fb.bad::before{content:\"\";position:absolute;left:12px;top:50%;width:38px;height:38px;transform:translateY(-50%);background:center/contain no-repeat}"
 "body .gx .fb.ok::before{background-image:" + _uri(BUB_SVG) + "}body .gx .fb.bad::before{background-image:" + _uri(MASK_SVG) + "}"
 ".gx>.card.gx-no{animation:shake .4s}@keyframes shake{20%{transform:translateX(-7px)}40%{transform:translateX(6px)}60%{transform:translateX(-4px)}80%{transform:translateX(2px)}}"
 ".gx>.card.gx-yes{animation:yes .5s}@keyframes yes{40%{transform:scale(1.015)}}"
 ".gx .gx-wave{animation:wave .5s ease-out var(--d,0ms) both}@keyframes wave{40%{transform:scale(1.05);box-shadow:0 0 0 4px color-mix(in srgb,var(--class) 40%,transparent)}}"
  ".gx-stamp{position:absolute;right:10px;bottom:4px;z-index:6;pointer-events:none;padding:2px 12px;border:4px double var(--class);border-radius:10px;font:900 18px var(--f-display);letter-spacing:.06em;"
 "color:var(--class-text);background:var(--surface);transform:rotate(-9deg);animation:stamp .9s ease-out forwards}"
 "@keyframes stamp{0%{opacity:0;transform:rotate(-9deg) scale(2.1)}18%{opacity:1;transform:rotate(-9deg) scale(.95)}26%{transform:rotate(-9deg) scale(1)}75%{opacity:1}100%{opacity:0}}"
 ".gx-react{display:flex;align-items:center;flex-wrap:wrap;gap:8px 10px;margin:8px 0 0;opacity:0}.gx-react.in{animation:reactin .35s cubic-bezier(.3,1.5,.5,1) forwards}"
 "@keyframes reactin{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}"
 ".gx-mas-i{width:40px;height:40px;flex:none;filter:drop-shadow(0 3px 0 rgba(0,0,0,.15))}.gx-mas-i svg{width:100%;height:100%;display:block}"
 ".gx-say{position:relative;max-width:70%;margin-left:12px;padding:6px 12px;border-radius:12px 12px 12px 2px;font:800 15px/1.35 var(--f-body);background:var(--surface);color:var(--ink);border:2px solid var(--line);box-shadow:0 3px 0 var(--line)}"
 ".gx-react.good .gx-say{border-color:var(--class)}.gx-react.bad .gx-say{border-color:var(--bad)}"
 ".gx-pop{padding:4px 12px;border-radius:99px;font:800 15px var(--f-display)}"
 ".gx-pop.good{color:var(--send-ink);background:var(--send);box-shadow:0 3px 0 color-mix(in srgb,var(--send) 60%,#000)}.gx-pop.bad{color:var(--bad);background:var(--bad-bg);border:2px solid var(--bad);font-size:14px}"
 ".gx-xp.bump{animation:bump .5s cubic-bezier(.3,1.5,.5,1)}@keyframes bump{40%{transform:scale(1.25)}}"
 ".gx-lvl-t{position:absolute;left:50%;top:50%;margin-top:-19px;z-index:6;display:flex;align-items:center;gap:8px;padding:6px 14px 6px 8px;border-radius:99px;pointer-events:none;white-space:nowrap;"
 "font:800 15px var(--f-display);color:var(--on-class);background:var(--class-text);box-shadow:0 4px 0 color-mix(in srgb,var(--class) 65%,#000);transform:translateX(-50%);animation:lvlin 1.9s ease-out forwards}"
".gx-lvl-t span{width:26px;height:26px}.gx-lvl-t svg{width:100%;height:100%;display:block}"
 "@keyframes lvlin{0%{opacity:0;transform:translate(-50%,-14px)}15%{opacity:1;transform:translate(-50%,0)}80%{opacity:1}100%{opacity:0;transform:translate(-50%,-6px)}}"
 ".gx>.card.gx-unlock{animation:unlock .7s cubic-bezier(.3,1.5,.5,1)}@keyframes unlock{from{transform:translateY(14px) scale(.97);opacity:.6}}"
 ".gx-track i.skip{background:var(--surface-2);border-style:dashed;border-color:var(--warn);color:var(--warn)}.gx-left{border-color:var(--warn)!important;box-shadow:0 4px 0 color-mix(in srgb,var(--warn) 60%,#000)!important}.gx-left-b{display:flex;flex-wrap:wrap;gap:8px}"
 ".gx-allclear{text-align:center}.gx-dance{display:block;width:64px;height:64px;margin:0 auto 4px;animation:dance .8s ease-in-out infinite alternate}.gx-dance svg{width:100%;height:100%}@keyframes dance{from{transform:rotate(-10deg) translateY(0)}to{transform:rotate(10deg) translateY(-6px)}}"
 ".gx-comp{display:none;font:800 15px var(--f-display);white-space:nowrap}"
 "@media (max-width:480px){.gx-hud{flex-wrap:nowrap;min-height:0;max-height:44px;padding:6px 12px;gap:10px;justify-content:space-between}.gx-road,.gx-stats{display:none}.gx-comp{display:block}.gx-comp::before{content:\"🐞 \"}}"
 "@media (max-height:600px){.gx-hud{position:static}}"
 "@media (prefers-reduced-motion:reduce){.gx-react.in{animation:none;opacity:1}.gx-xp.bump{animation:none}.gx-bug,.gx>.card,.gx .opt,.gx .mi{transition:none}.gx-streak.hot,.gx-dance,.gx>.card.gx-no,.gx>.card.gx-yes,.gx .gx-wave,.gx-lvl-t,.gx>.card.gx-unlock,.gx-t.new .ln,.gx-t.new .sh,.gx-t.new .pin{animation:none}.gx-t.new .ln,.gx-t.new .sh{stroke-dashoffset:0}}"
)
