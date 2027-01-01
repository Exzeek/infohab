/* Спокійний екран уроку: лишаються етап, загальний прогрес, одна головна кнопка й XP.
   Таймер, рівень, серія та помилки — під кнопкою «Деталі», а потім у результаті.
   Підключений на всіх уроках із вправами (tools/zmist_apply.py). Оцінювання й збереження не чіпає. */
(function(){
var D=document,H=D.documentElement,$=function(s,r){return(r||D).querySelector(s)},head=$("header.top"),tabs=$("nav.tabs"),hud=$(".hud",head||D);
if(!window.__LF||!head||!tabs||!hud||window.__SP)return;window.__SP=1;
function mk(t,c,x){var e=D.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;if(t==="button")e.type="button";return e}
function put(e,x){if(e&&e.textContent!==x)e.textContent=x}
H.classList.add("sp");
var css=mk("style");css.id="spCss";css.textContent=
/* до старту: назва, коротка історія, одна кнопка */
"html.sp header.top .fmt,html.sp .hud #hudEx,html.sp .hud #hudM,html.sp:not(.sp-t) .hud #hudT,html.sp:not(.lf) .hud,html.sp .gx-hud,html.sp .lf-s,html.sp:not(.lf) #p-warm,html.sp #jFab,html.sp .gx-allclear p,html.sp:not(.lf) .sp-b{display:none!important}"+
"html.sp:not(.lf) .lf-go{justify-self:start;min-width:min(100%,280px);min-height:54px}"+
/* рядок уроку */
"html.sp.lf header.top .hud #hudXp{display:inline-block;background:none;padding:0;font-size:16px;font-weight:800;color:var(--ink)}"+
".sp-b{font:inherit;font-size:15px;font-weight:700;min-height:40px;padding:0 12px;border-radius:12px;border:1px solid var(--line);background:var(--surface);color:var(--ink);cursor:pointer}.sp-b[aria-expanded=true]{border-color:var(--class);color:var(--class)}"+
".sp-d{order:10;flex:1 1 100%;background:var(--surface);border:1px solid var(--line);border-radius:14px;padding:12px 14px}.sp-d dl{display:grid;grid-template-columns:repeat(auto-fit,minmax(128px,1fr));gap:10px 16px;margin:0}.sp-d dt{font-size:14px;color:var(--muted)}.sp-d dd{margin:0;font-size:17px;font-weight:800;font-variant-numeric:tabular-nums}html.sp:not(.lf) .sp-d{display:none}.sp-i{font:inherit;font-size:15px;font-weight:700;background:none;border:0;padding:8px 0;margin-top:6px;min-height:40px;color:var(--class);text-decoration:underline;cursor:pointer}"+
"html.sp.lf header.top .story{order:11}"+
/* етапи уроку = загальний прогрес */
"html.sp nav.tabs{gap:6px!important;padding:6px 0!important;flex-wrap:nowrap!important;overflow:visible}"+
"html.sp nav.tabs button{flex:1 1 0!important;min-width:0!important;min-height:44px;padding:6px 2px 12px!important;border:0;border-radius:0;color:var(--muted);font-size:15px!important;letter-spacing:0;text-align:left;white-space:nowrap;background:linear-gradient(var(--class),var(--class)) 0 100%/var(--f,0%) 6px no-repeat,linear-gradient(var(--line),var(--line)) 0 100%/100% 6px no-repeat}"+
"html.sp nav.tabs button.star::after{content:none}html.sp nav.tabs button[aria-selected=true]{color:var(--ink)!important;font-weight:800;background:linear-gradient(var(--class),var(--class)) 0 100%/var(--f,0%) 6px no-repeat,linear-gradient(color-mix(in srgb,var(--class) 30%,var(--line)),color-mix(in srgb,var(--class) 30%,var(--line))) 0 100%/100% 6px no-repeat}"+
".sp-e{margin:0;font-size:15px;font-weight:700;color:var(--muted)}.sp-e b{color:var(--ink)}html.sp:not(.lf) .sp-e{display:none}"+
/* номери завдань: тонка смужка, номер лишається для вчителя */
"html.sp .lf-p{gap:5px}html.sp .lf-n{height:34px;max-width:none;border:0;border-radius:0;padding:0 0 8px;font-size:14px;font-weight:700;color:var(--muted);background:linear-gradient(var(--line),var(--line)) 0 100%/100% 5px no-repeat}"+
"html.sp .lf-n.ok{color:var(--ok);background:linear-gradient(var(--ok),var(--ok)) 0 100%/100% 5px no-repeat}html.sp .lf-n.sk{color:var(--bad);background:repeating-linear-gradient(90deg,var(--bad) 0 5px,transparent 5px 9px) 0 100%/100% 5px no-repeat}html.sp .lf-n.on{color:var(--ink);font-weight:900;background:linear-gradient(var(--class),var(--class)) 0 100%/100% 5px no-repeat}"+
/* картка завдання: без рамки-рівня й позначок */
"html.sp #warmList>.card,html.sp #exList>.card{border:1px solid var(--line)!important;box-shadow:none!important;padding:20px}html.sp .qhead .gx-l,html.sp .qhead .lvl{display:none}html.sp .qhead h3{display:block;font-size:15px;color:var(--muted);font-weight:700}html.sp .card .q{font-size:20px;line-height:1.35}"+
"html.sp .card .skipx{justify-self:start;width:auto;background:none!important;border:0;box-shadow:none;padding:8px 0;min-height:40px;font-size:15px;font-weight:700;color:var(--muted);text-decoration:underline}html.sp .card .skipx.armed{color:var(--bad)}"+
/* одна головна кнопка: «Далі» з'являється, коли завдання зроблено */
"html.sp .lf-next.ghost{display:none}html.sp .lf-f .btn.ghost{background:none;border:0;box-shadow:none;color:var(--muted);padding:8px 0;text-decoration:underline}html.sp .lf-f.hot .btn.ghost{background:var(--bg);padding:8px 10px;border-radius:12px}"+
"html.sp .card.gx-unlock,html.sp .lf-next.hot{animation:none!important}html.sp #p-mission #mStat{display:none}"+
"@media (max-width:560px){html.sp .wrap{--sp:1}html.sp #warmList>.card,html.sp #exList>.card{padding:16px}html.sp nav.tabs{gap:4px!important;padding:2px 0 6px!important}html.sp nav.tabs button{min-height:36px;font-size:0!important;text-align:center}html.sp nav.tabs button::before{content:attr(data-n);font-size:14px}html.sp nav.tabs button[aria-selected=true]{flex:0 0 auto!important;min-width:30%!important;max-width:64%;font-size:14px!important;text-align:left}html.sp nav.tabs button[aria-selected=true]::before{content:attr(data-n) \". \"}html.sp:not(.lf) nav.tabs button{min-height:44px}.sp-b{min-height:40px;padding:0 10px}}";
D.head.append(css);

/* ---- «Деталі» ---- */
var b=mk("button","sp-b","Деталі"),d=mk("div","sp-d"),dl=mk("dl"),V={};b.setAttribute("aria-expanded","false");b.setAttribute("aria-controls","spD");d.id="spD";d.hidden=true;
[["lv","Рівень завдання"],["se","Серія без помилок"],["er","Помилок"],["ti","Час"]].forEach(function(x){var w=mk("div");w.append(mk("dt","",x[1]),V[x[0]]=mk("dd"));dl.append(w)});
d.append(dl);var story=$(".story",head);
var ib=mk("button","sp-i","Історія уроку");ib.setAttribute("aria-expanded","false");if(story)d.append(ib);
function hist(o){H.classList.toggle("lf-st",o);ib.setAttribute("aria-expanded",o)}ib.onclick=function(){hist(!H.classList.contains("lf-st"))};
b.onclick=function(){var o=d.hidden;d.hidden=!o;b.setAttribute("aria-expanded",o);if(!o)hist(false);draw()};
head.append(b);if(story)story.before(d);else head.append(d);

/* ---- етап і загальний прогрес ---- */
var line=mk("p","sp-e");tabs.after(line);
var T=[].slice.call(tabs.querySelectorAll("[data-t]")),seen={},best=0;
T.forEach(function(t,i){t.dataset.n=i+1});
function cards(id){var x=D.getElementById(id);return x?[].filter.call(x.children,function(n){return n.classList.contains("card")&&!n.classList.contains("gx-allclear")&&!n.classList.contains("gx-left")}):[]}
function made(a){return a.filter(function(c){return c.classList.contains("done")}).length}
function part(k){var a;
 if(k==="warm"||k==="ex"){a=cards(k+"List");return[made(a),a.length]}
 if(k==="mission"){a=/(\d+)\/(\d+)/.exec(($("#hudM")||{}).textContent||"");return a?[+a[1],+a[2]]:[0,0]}
 return[0,0]}
function streak(){var m=0;D.querySelectorAll(".gx-streak").forEach(function(e){if(e.closest("[hidden]"))return;m=Math.max(m,+(/\d+/.exec(e.textContent)||[0])[0])});return m}
function draw(){var sel=$("[aria-selected=true]",tabs),cur=sel?sel.dataset.t:"warm",fin=$("#again"),A=0,N=0,ci=0;
 D.querySelectorAll(".gx-streak").forEach(function(e){best=Math.max(best,+(/\d+/.exec(e.textContent)||[0])[0])});
 T.forEach(function(t,i){var k=t.dataset.t,p=part(k),f;if(k===cur){ci=i;if(H.classList.contains("lf"))seen[k]=1}A+=p[0];N+=p[1];
  f=p[1]?p[0]/p[1]:k==="res"?(fin&&!fin.hidden?1:0):seen[k]?1:0;f=Math.round(f*100)+"%";if(t.style.getPropertyValue("--f")!==f)t.style.setProperty("--f",f)});
 var txt="Етап "+(ci+1)+" з "+T.length+" · зроблено "+A+" з "+N;put(line,txt);
 H.classList.toggle("sp-t",!!(window.OTS&&OTS.time))/* контрольна, де вчитель рахує час: годинник завжди на видноті */;
 ["warmList","exList"].forEach(function(id){var c=cards(id);c.forEach(function(x,i){var h=$(".qhead h3",x);if(h&&!$(".sp-z",h)&&/^(РІВЕНЬ \d+)?(Вправа|Пригадай) \d+/.test(h.textContent)){var z=mk("span","sp-z"," з "+c.length),n=[].filter.call(h.childNodes,function(q){return q.nodeType===3})[0],m=n&&/^(\D+\d+)(.*)$/.exec(n.data);if(m){n.data=m[1];n.after(z);if(m[2])z.after(m[2])}}})});
 /* у відгуку серію не показуємо: вона в «Деталях» */
 D.querySelectorAll(".gx-pop").forEach(function(e){if(/🔥/.test(e.textContent)){if(/XP/.test(e.textContent))put(e,e.textContent.replace(/\s*·?\s*🔥\s*\d+/,""));else e.remove()}});
 var ac=D.querySelectorAll(".gx-allclear h3");ac.forEach(function(h){put(h,h.textContent.replace("усі рівні пройдено","усе зроблено"))});
 if(!d.hidden){var on=$("#p-"+cur+" .gx>.card:not(.lf-off)"),lv=on&&$(".lvl",on);V.lv.parentNode.hidden=!lv;if(lv)put(V.lv,lv.textContent.replace(/^[^а-яіїєґ]+/i,""));
  put(V.se,String(streak())+(best?" · найдовша "+best:""));var r=window.computeGrade&&computeGrade();put(V.er,String(r?r.errors:0));put(V.ti,($("#hudT")||{textContent:""}).textContent.replace(/[^\d:]/g,""))}
 var bs=$("#spBest");if(bs)put(bs,String(best))}
/* найдовша серія — у результаті поруч із помилками й часом */
var er=$("#rErr");if(er){var w=mk("div","stat"),bb=mk("b");bb.id="spBest";w.append(mk("small","","Найдовша серія"),bb);er.parentNode.after(w)}
var q=0;function soon(){if(q)return;q=1;requestAnimationFrame(function(){q=0;draw()})}
new MutationObserver(soon).observe($(".wrap"),{childList:true,subtree:true,attributes:true,attributeFilter:["class","aria-selected"]});
setInterval(function(){if(!d.hidden)draw()},1000);draw();
})();
