/* Зручний урок: після старту шапка стискається в рядок, вправи йдуть по одній, є смужка 1–10 і «Далі».
   Працює поверх готового рушія уроку (#warmList, #exList), оцінювання не чіпає. Режим «усі разом» — для вчителя (localStorage lf-all). */
(function(){
var D=document,$=function(s,r){return(r||D).querySelector(s)},head=$("header.top"),tabs=$("nav.tabs");
if(!head||!tabs||window.__LF||!($("#exList")))return;window.__LF=1;
function mk(t,c,x){var e=D.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;if(t==="button")e.type="button";return e}
var all=false;try{all=localStorage.getItem("lf-all")==="1"}catch(e){}
var RM=matchMedia("(prefers-reduced-motion: reduce)").matches;
var css=mk("style");css.id="lfCss";css.textContent=
".lf-go{display:block;margin:12px 0 0;font-size:19px;padding:13px 26px}"+
"html.lf .lf-go,html.lf .eyebrow,html.lf header.top .fmt,html.lf:not(.lf-st) header.top .story,html.lf #hudM,html.lf #p-warm>.card.flat,html.lf .gx-hud{display:none!important}"+
"html.lf header.top{display:flex;flex-wrap:wrap;align-items:center;gap:6px 10px;margin:0;padding:0}"+
"html.lf .wrap{padding-top:8px;row-gap:8px;gap:8px}"+
"html.lf header.top h1{flex:1 1 90px;min-width:0;margin:0;font-size:17px!important;line-height:1.3;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}"+
"html.lf header.top .hud{margin:0;gap:4px;flex-wrap:nowrap}html.lf header.top .hud span{padding:4px 9px;font-size:13px;white-space:nowrap}"+
"html.lf header.top .story{order:9;flex:1 1 100%;margin:0}"+
".lf-s{display:none}html.lf .lf-s{display:inline-grid;place-items:center;width:40px;height:40px;padding:0;border-radius:12px;border:1px solid var(--line);background:var(--surface);color:var(--ink);font-size:18px;cursor:pointer}"+
"html.lf nav.tabs{flex-wrap:nowrap!important;overflow-x:auto;scrollbar-width:none;gap:4px;padding:4px 0}html.lf nav.tabs button{flex:1 0 auto;min-height:42px}"+
".lf-p{display:flex;gap:4px;align-items:center;margin:0}.lf-p[hidden]{display:none}"+
".lf-n{flex:1 1 0;min-width:0;max-width:64px;height:40px;padding:0;border-radius:10px;border:2px solid var(--line);background:var(--surface);color:var(--ink);font:800 15px var(--f-body,inherit);cursor:pointer}"+
".lf-n.ok{background:var(--ok-bg);border-color:var(--ok);color:var(--ok)}.lf-n.sk{border-style:dashed;border-color:var(--bad)}.lf-n.on{background:var(--class);border-color:var(--class);color:var(--class-ink,#fff)}"+
".lf-n:focus-visible,.lf-s:focus-visible{outline:3px solid var(--class);outline-offset:2px}"+
"html.lf-w #jFab{display:none!important}.lf-1>.lf-off~*:not(.card){margin-top:10px}.lf-f{display:flex;gap:8px;align-items:center;margin:10px 0 0}html:not(.lf) .lf-f{display:none}.lf-f.hot{position:sticky;bottom:10px;z-index:6;pointer-events:none}.lf-f>*{pointer-events:auto}.lf-f.hot .btn{box-shadow:0 4px 14px rgba(20,30,60,.22)}.lf-f .btn{min-height:46px}.lf-f .lf-next{margin-left:auto}.lf-next.hot{animation:lfh 1.1s ease 2}@keyframes lfh{50%{transform:scale(1.05)}}"+
".lf-a{display:block;margin:12px auto 0;background:none;border:0;color:var(--muted,var(--ink));text-decoration:underline;font:inherit;font-size:14px;padding:10px;cursor:pointer}"+
"html:not(.lf) .lf-e{display:none}.lf-e{margin-top:4px}.lf-v{margin:10px 0 0;font-size:16px;font-weight:700;color:var(--ok)}html.lf .lf-v{display:none}"+
".lf-i{font-size:14px;margin-top:8px}.lf-i summary{cursor:pointer;padding:8px 0;font-weight:700}"+
"@media screen{.lf-1>.lf-off{display:none!important}}"+
"@media (max-width:560px){html.lf #hudXp{display:none}html.lf nav.tabs button{padding:6px 3px;font-size:12.5px;letter-spacing:-.01em}html.lf nav.tabs{gap:3px}html.lf nav.tabs button{flex:1 0 auto}html.lf nav.tabs [data-t=mission]{flex:1 1 44px;min-width:44px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.lf-n{font-size:14px;border-radius:9px}"+
/* «З'єднай пари» на телефоні: стовпчики вміщаються, довге слово переноситься, а не лягає під сусідній стовпчик */
"html body .match{column-gap:14px;grid-template-columns:minmax(0,1fr) minmax(0,1fr)}html body .match .col{grid-template-columns:minmax(0,1fr)}html body .match .mi{min-width:0;padding:9px 7px;font-size:15px;line-height:1.3;overflow-wrap:anywhere;hyphens:auto}}"+
"@media (prefers-reduced-motion:reduce){.lf-next.hot{animation:none}}";
D.head.append(css);
/* ---- шапка ---- */
var on=false,st=mk("button","lf-s","📖");st.title="Історія уроку";st.setAttribute("aria-label","Показати історію уроку");st.setAttribute("aria-expanded","false");
st.onclick=function(){var o=D.documentElement.classList.toggle("lf-st");st.setAttribute("aria-expanded",o)};head.append(st);
var go=mk("button","btn lf-go","▶ Почати урок");head.append(go);
function compact(){if(on)return;on=true;D.documentElement.classList.add("lf")}
function top(){scrollTo({top:0,behavior:"auto"})}
go.onclick=function(){compact();var b=$('[data-t="warm"]',tabs);if(b)b.click();top()};
tabs.addEventListener("click",function(e){if(e.target.closest("button")){compact();top();paint()}});
["warmList","exList"].forEach(function(id){var b=D.getElementById(id);if(b)b.addEventListener("click",compact)})/* на click: інакше шапка зникає під пальцем і перше натискання губиться */;
/* пояснення про бали — під завданням, а не над ним */
var ex=$("#exList"),note=ex.previousElementSibling;while(note&&!(note.tagName==="P"&&note.classList.contains("muted")))note=note.previousElementSibling;
/* ---- по одній ---- */
var P=[];
function pager(id){var box=D.getElementById(id);if(!box)return;
 var o={i:0,box:box},bar=mk("nav","lf-p"),foot=mk("div","lf-f"),prev=mk("button","btn ghost","← Назад"),next=mk("button","btn lf-next","Далі →");
 bar.setAttribute("aria-label","Номери завдань");foot.append(prev,next);box.before(bar);box.after(foot);
 function cards(){return[].filter.call(box.children,function(n){return n.classList.contains("card")&&!n.classList.contains("gx-allclear")&&!n.classList.contains("gx-left")})}
 function done(c){return c.classList.contains("done")}
 o.draw=function(){var cs=cards(),n=cs.length;if(!n)return;o.n=n;if(o.i>n)o.i=n;
  box.classList.toggle("lf-1",!all);bar.hidden=false;foot.hidden=all;if(all)foot.style.display="none";else foot.style.display="";
  if(bar.children.length!==n+1){bar.textContent="";for(var k=0;k<=n;k++)(function(k){var b=mk("button","lf-n",k<n?k+1:"🏁");b.onclick=function(){o.to(k)};bar.append(b)})(k)}
  [].forEach.call(bar.children,function(b,k){var c=cs[k],no=c&&c.classList.contains("ots-no")/* закрита без бала (site/otsinka.js) */,ok=c&&!no&&done(c),sk=c&&!ok&&(no||c.classList.contains("skipped")),cl="lf-n"+(k===o.i&&!all?" on":ok?" ok":sk?" sk":"");if(b.className!==cl)b.className=cl;
   var t=k===n?"🏁":k!==o.i&&(ok||no)?(no?"✕":"✓"):String(k+1);if(b.textContent!==t)b.textContent=t;b.setAttribute("aria-label",k===n?"Підсумок":"Завдання "+(k+1)+(ok?", виконано":no?", без бала":sk?", пропущено":""));if(k===o.i&&!all)b.setAttribute("aria-current","step");else b.removeAttribute("aria-current")});
  [].forEach.call(box.children,function(c){var k=cs.indexOf(c),off=k<0?o.i!==n:k!==o.i;if(c.classList.contains("lf-off")!==off)c.classList.toggle("lf-off",off)});
  prev.style.visibility=o.i?"":"hidden";next.hidden=o.i>=n;
  var cur=cs[o.i],d=cur&&done(cur);next.classList.toggle("ghost",!d);foot.classList.toggle("hot",!!d);if(d&&!next.classList.contains("hot"))next.classList.add("hot");if(!d)next.classList.remove("hot");
  next.textContent=o.i===n-1?"До підсумку →":"Далі →"};
 o.to=function(k){o.i=Math.max(0,Math.min(cards().length,k));o.draw();fab();
  if(all){var c=cards()[k];if(c)c.scrollIntoView({behavior:RM?"auto":"smooth",block:"center"})}
  else{var r=bar.getBoundingClientRect(),y=tabs.getBoundingClientRect().bottom;if(r.top<y||r.top>innerHeight*.4)scrollBy({top:r.top-y-6,behavior:"auto"});
   var h=cards()[o.i]&&$("h3",cards()[o.i]);if(h){h.tabIndex=-1;h.style.outline="none";h.focus({preventScroll:true})}}};
 prev.onclick=function(){o.to(o.i-1)};next.onclick=function(){o.to(o.i+1)};
 box.addEventListener("gx-skip",function(e){var cs=cards(),k=cs.indexOf(e.detail.next);setTimeout(function(){o.to(k<0?cs.length:k)},RM?0:350)});
 box.addEventListener("click",function(e){var b=e.target.closest(".gx-left button"),m=b&&/\d+/.exec(b.textContent);if(m&&!all){e.stopImmediatePropagation();o.to(+m[0]-1)}},true);
 new MutationObserver(function(){o.draw()}).observe(box,{childList:true,subtree:true,attributes:true,attributeFilter:["class"]});
 P.push(o);o.draw()}
pager("warmList");pager("exList");
if(note){var d=mk("details","lf-i"),s=mk("summary","","ℹ️ Як рахуються бали");d.append(s,note);$("#p-ex").append(d)}
var T=[];
function fab(){var w=!all&&P.some(function(o){return!o.box.closest("[hidden]")&&o.i<o.n});D.documentElement.classList.toggle("lf-w",on&&w)}
function paint(){P.forEach(function(o){o.draw()});fab();T.forEach(function(b){b.textContent=all?"Показувати по одній":"Показати всі вправи разом"})}
["#p-warm","#p-ex"].forEach(function(q){var p=$(q);if(!p)return;var b=mk("button","lf-a");b.onclick=function(){all=!all;try{localStorage.setItem("lf-all",all?"1":"0")}catch(e){}paint();top()};p.append(b);T.push(b)});
/* «Знайшли помилку?» під завданням: форма вже знає, про яке завдання мова */
["#p-warm","#p-cards","#p-ex","#p-mission"].forEach(function(q){var p=$(q);if(!p)return;var b=mk("button","lf-a lf-e","🐞 Знайшли помилку?");b.onclick=function(){
 var c=$(".lf-1>.card:not(.lf-off)",p),h=c&&($(".q",c)||$("h3",c)),n=c&&[].indexOf.call(c.parentNode.children,c)+1,t=$('[data-t="'+q.slice(3)+'"]',tabs);
 window.UFB_CTX={set:((t?t.getAttribute("aria-label")||t.textContent:"")+(n?" · завдання "+n:"")+(h?" · «"+h.textContent.trim().slice(0,160)+"»":"")).trim()};
 if(window.UFBgo)UFBgo("bug")};p.append(b)});
/* дата, коли зміст перевірив учитель (tools/data/zmist/perevireno.json). Немає дати — немає рядка */
var pv=$('meta[name="zmist-perevireno"]');if(pv){var pd=new Date(pv.content+"T12:00:00");if(!isNaN(pd)){var pa=mk("a","","✓ Зміст перевірив учитель: "+pd.toLocaleDateString("uk-UA",{day:"numeric",month:"long",year:"numeric"}));pa.href="/pro-proekt/#perevirka";pa.style.color="inherit";var pp=mk("p","lf-v");pp.append(pa);go.before(pp)}}
paint();
})();
