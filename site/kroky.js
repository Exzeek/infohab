/* 👣 Де учні кидають урок чи гру: лічильник кроків (зведення для автора — /kroky/).
   Рахує лише «+1» до спільних чисел: крок відкрили, пройшли, пропустили, взяли підказку, пішли саме тут; скільки хвилин працювали; які головні кнопки натискали.
   Без імен, кодів, оцінок, текстів відповідей, запису екрана й без ідентифікатора учня чи пристрою. Хто саме пішов, дізнатися неможливо.
   Firebase: kr/<місяць>/<сторінка>/<крок>/<позначка>; правила бази дозволяють тільки збільшити число на 1.
   Позначки кроку: v дійшли, d пройшли, s пропустили, h підказка, e три й більше помилок, x пішли, r повернулися (кинули = x−r), t1…t6 час на пройдений крок
   (до 30 с, 1, 2, 4, 8 хв, довше). Крок «0» — уся сторінка: v зайшли, d завершили, m1 m3 m5 m10 m20 — працювали стільки хвилин, b… — кнопки.
   Стан одного заходу лежить у sessionStorage цієї вкладки (kr-…) і зникає разом із нею; перерва понад 30 хв — новий захід.
   Не рахує: пристрій учителя, роботів, вбудовані вікна. На копії сайту пише лише в цей браузер (localStorage kr-log).
   Вантажить site/vidhuk.js на уроках, у середовищах та іграх; «Стежка Піксика» — власним рядком. Перевірка: tools/kroky_test.py */
(function(){
"use strict";
if(window.__kr)return;
try{if(window.self!==window.top)return}catch(e){return}
var LIVE_HOST=/(^|\.)urokinfo\.com\.ua$/.test(location.hostname),D=document,
 DB="https://urokinfo-fb77b-default-rtdb.europe-west1.firebasedatabase.app/";
function ls(k){try{return JSON.parse(localStorage.getItem(k)||"null")}catch(e){return null}}
if(LIVE_HOST&&(navigator.webdriver||/bot|crawl|spider|slurp|headless|lighthouse|preview/i.test(navigator.userAgent)))return;
function teacher(){var v=ls("vh")||{};try{if(localStorage.getItem("ufb-teacher")||localStorage.getItem("uk-forma")||localStorage.getItem("skipgc")==="t")return true}catch(e){}return !!v.tc&&Date.now()-v.tc<30*864e5}
if(teacher())return;
var FAST=0;try{if(!LIVE_HOST)FAST=+localStorage.getItem("kr-t")||0}catch(e){}
var SEC=FAST?200:1000,IDLE=600*SEC,AWAY=120*SEC,SEND=45*SEC,TOUCH=matchMedia("(pointer:coarse)").matches;
var P=location.pathname.replace(/index\.html$/,"").replace(/^\/Exzeek\/infohab\/[^/]+(?=\/)/,""),top1=P.split("/")[1]||"";
function base(){return P.replace(/\.html$/,"").replace(/\//g,"~").replace(/[^A-Za-z0-9~_-]/g,"_").slice(0,80)||"~"}
function key(x){return(base()+(x==null||x===""?"":String(x).replace(/[^A-Za-z0-9_-]/g,"_"))).slice(0,100)}
var LAT={"В":"v","Л":"l","К":"k","С":"s","П":"p","Р":"r","М":"m","Т":"t"};
function code(c){return String(c).trim().replace(/[А-ЯІЇЄҐ]/g,function(q){return LAT[q]||"x"}).replace(/[^A-Za-z0-9_-]/g,"_").slice(0,40)}

/* ---------- що зараз на сторінці: {p сторінка, it [{k крок,d пройдено,s пропущено,e помилок}], cur крок, fin завершено} ---------- */
var hit=null,rowFn,rowT=0,lastIt=null;
function vis(e){return !!(e&&e.getClientRects().length)}
function firstOpen(it,from){var i;for(i=from||0;i<it.length;i++)if(!it[i].d&&!it[i].s)return it[i].k;for(i=0;i<(from||0);i++)if(!it[i].d&&!it[i].s)return it[i].k;return null}
/* уроки 5–11 класів: вкладки, вправи й місія */
function aLesson(){var R=window.__LS,S=R&&R.S,L=R&&R.L;if(!S||!L||!L.ex)return null;
 var w=S.warm||[],X=S.ex||[],M=(S.m&&S.m.items)||[],it=[],b=D.getElementById("fcBar"),V=[],m=[];
 it.push({k:"w",d:(L.warm||[]).length>0&&L.warm.every(function(_,i){return w[i]&&w[i].done})});
 it.push({k:"c",d:!!b&&b.style.width==="100%"});
 L.ex.forEach(function(_,i){var s=X[i]||{};V.push({k:"v"+(i+1),d:!!s.done&&!s.skip,s:!!s.skip,e:s.tries||0})});
 M.forEach(function(x,i){m.push({k:"m"+(i+1),d:!!x.done&&!x.skip,s:!!x.skip,e:x.err||0})});
 var tb=D.querySelector('nav.tabs [aria-selected="true"]'),t=tb&&tb.dataset.t,cur="w";
 if(t==="cards")cur="c";else if(t==="res")cur="f";
 else if(t==="ex"){var box=D.getElementById("exList"),c=hit&&box&&box.contains(hit)&&hit.closest(".card"),i=c?[].indexOf.call(box.querySelectorAll(":scope>.card"),c):-1;
  if(i>=0)aLesson.i=i;i=aLesson.i||0;cur=V[i]&&!V[i].d&&!V[i].s?V[i].k:firstOpen(V,i)||V[V.length-1].k}
 else if(t==="mission")cur=firstOpen(m)||(m.length?m[m.length-1].k:"m1");
 return{p:key(),it:it.concat(V,m,[{k:"f",d:!!S.frozen}]),cur:cur,fin:!!S.frozen}}
/* острови 2–4 класів */
function aIsland(){var G=window.G;if(!G||!Array.isArray(G.stages)||!G.id)return null;var s=ls("g2:"+G.id)||{},d=s.done||[];
 var it=G.stages.map(function(_,i){return{k:"z"+(i+1),d:d.indexOf(i)>=0||d[i]===true||d[i]===1&&d.length===G.stages.length&&d.every(function(q){return q===0||q===1})}});
 var all=it.every(function(x){return x.d});return{p:key(),it:it,cur:firstOpen(it)||it[it.length-1].k,fin:all}}
/* практичні 2–4 класів */
function aPrak(){var A=window.P;if(!A||!Array.isArray(A.tasks)||!A.id)return null;var s=ls("prak-"+A.id);if(!s&&!D.getElementById("app"))return null;s=s||{};
 var it=A.tasks.map(function(t,i){return{k:"z"+(i+1),d:!!s[t.id]}}),m=/^#z(\d+)$/.exec(location.hash),c=m&&it[+m[1]-1];
 return{p:key(),it:it,cur:c&&!c.d?c.k:firstOpen(it)||it[it.length-1].k,fin:it.every(function(x){return x.d})}}
/* «Стежка Піксика» */
function aStezhka(){var s=ls("stezhka")||{},n=Math.min(7,s.n||0),it=[];for(var i=0;i<7;i++)it.push({k:"z"+(i+1),d:i<n});
 return{p:key("d"+((s.d||0)+1)),it:it,cur:"z"+Math.min(7,n+1),fin:n>=7}}
/* рядок для вчителя v1|…|В1:0,В2:2н — його має більшість уроків, середовищ та ігор */
function findRow(){if(typeof window.__urow==="function")return window.__urow;if(window.KIT&&typeof KIT.line==="function")return KIT.line;
 if(rowFn||rowT>3)return rowFn;rowT++;for(var k in window){try{if(/^on|^__/.test(k))continue;var f=window[k];if(typeof f!=="function"||f.length>3)continue;
  if(Function.prototype.toString.call(f).indexOf('"v1"')<0)continue;var r=f("·","·");if(typeof r==="string"&&r.indexOf("v1|")===0){rowFn=f;break}}catch(e){}}return rowFn}
function parse(x){return String(x||"").split(",").map(function(q){var a=q.split(":"),v=a[1]||"";return a.length<2?null:{k:code(a[0]),d:!/[нп]/.test(v),s:/п/.test(v),e:parseInt(v,10)||0}}).filter(Boolean)}
function aRow(){var f=findRow();if(!f)return null;var r;try{r=String(f("·","·")).split("|")}catch(e){return null}if(r[0]!=="v1"||r.length<15)return null;
 var it=parse((r[15]||"").trim());if(!it.length||it.some(function(x){return/__/.test(x.k)}))return null;var done=/^завершено/.test(r[14]||""),x="",q=D.getElementById("kSet");
 if(q&&q.value)x=q.value;else if(window.KIT){var h=(ls("ui-hist")||[]).filter(function(u){return u.u&&u.u.indexOf(location.pathname+"?set=")===0})[0];x=h?h.u.split("set=")[1]:new URLSearchParams(location.search).get("set")||""}
 /* поточний крок: той, де щойно щось змінилося, а якщо його пройдено — наступний */
 if(lastIt&&lastIt.length===it.length)it.forEach(function(a,i){var b=lastIt[i];if(b.d!==a.d||b.s!==a.s||b.e!==a.e)aRow.i=i});lastIt=it;
 var cur=firstOpen(it,aRow.i||0);it=it.concat([{k:"f",d:done}]);return{p:key(x),it:it,cur:cur||"f",fin:done}}
/* ігри з рівнями (site/game_live.js) */
function aGame(){var g=window.GL,q;if(!g||!g.calc||!g.row)return null;try{q=g.calc()}catch(e){return null}if(!q||!(q.t>1))return null;
 var k=String(g.row("·","·")).split("|")[1]||"",it=[],i,cur,txt=function(id){var e=D.getElementById(id);return e?parseInt(e.textContent,10):0},ses=function(n){try{return sessionStorage.getItem(n)}catch(e){return null}};
 for(i=0;i<q.t;i++)it.push({k:"r"+(i+1),d:false,e:0});
 if(top1==="rybalka"){it.forEach(function(x,j){x.d=j<q.d});cur=ses("ryb-mode")==="1"?"free":ses("ryb-mode")==="2"?"chas":"r"+Math.min(q.t,q.d+1)}
 else{parse(q.x).forEach(function(x){var j=+x.k.slice(1)-1;if(it[j]){it[j].d=x.d;it[j].e=x.e}});
  var n=top1==="kosmos"?((ls("kos-cur")||{})[k]||0)+1:top1==="ferma"?txt("msn"):top1==="fortetsia"?txt("stn"):0;
  if(top1==="kosmos"&&ses("kos-mode")==="free"||top1==="ferma"&&ses("ferma-mode")==="1"||top1==="fortetsia"&&ses("fort-mode")==="1")cur="free";
  else if(n>=1&&n<=q.t)cur=it[n-1].d?"menu":it[n-1].k;else cur=firstOpen(it)||it[q.t-1].k}
 return{p:key("k"+k),it:it,cur:cur,fin:it.every(function(x){return x.d})}}
/* Фрірайдер: траса зараз — body[data-tr] (ставить fririder/hra.js), пройдено — подія ih-done */
function aFrir(){return{p:key(),it:[],cur:D.body.dataset.tr||S&&S.p===key()&&cur||"menu",fin:false}}
/* Ательє героя: місія за назвою над столом */
var MIS=null;function aAtel(){var e=D.getElementById("et"),r=D.getElementById("ed"),c="menu";
 if(!MIS){MIS={};import("/atelie/misii.js").then(function(m){(m.MIS||[]).forEach(function(q){MIS[q.n]=q.id})},function(){})}
 if(e&&vis(r)||cur&&cur!=="menu"&&!vis(D.getElementById("home")))c=MIS[e.textContent.trim()]||(cur&&cur!=="menu"?cur:"vilno");return{p:key(),it:[],cur:code(c),fin:false}}
/* Інфо-двобій: вибір → бій → підсумок */
function aDvob(){var c=D.body.classList,f=c.contains("fight"),e=D.getElementById("end"),z=!!e&&e.classList.contains("on"),b=c.contains("vzf")?"vezha":"bii";
 return{p:key(),it:[{k:"vybir",d:f},{k:b,d:f&&z}],cur:f?b:"vybir",fin:f&&z}}
function aPlain(){return{p:key(),it:[],cur:null,fin:false}}
var OWN={fririder:aFrir,atelie:aAtel,infodvobii:aDvob,stezhka:aStezhka}[top1],GAME=/^(kosmos|ferma|fortetsia|rybalka)$/.test(top1);
function look(){try{return(OWN?OWN():GAME?aGame():aLesson()||aIsland()||aPrak()||aRow())||aPlain()}catch(e){return aPlain()}}

/* ---------- стан заходу й черга «+1» ---------- */
var S=null,cur=null,seen=null,Q={},timer=null,off=0,last=0,on=false,acts=0,t0=Date.now(),flips=0,awayT=null;
function store(){try{S.at=Date.now();sessionStorage.setItem("kr-"+S.p,JSON.stringify(S))}catch(e){}}
function open(p){var o=null;try{o=JSON.parse(sessionStorage.getItem("kr-"+p)||"null")}catch(e){}
 if(!o||Date.now()-o.at>18e5)o={p:p,m:{},T:{},l:null,at:Date.now()};S=o;cur=null;seen=null;Q={};flips=0}
function put(step,mk){Q[step+"/"+mk]=1;if(!timer)timer=setTimeout(flush,SEND)}
function mark(step,mk){if(!step||!S)return;var m=S.m[step]||(S.m[step]={});if(m[mk])return;m[mk]=1;put(step,mk)}
function flush(){clearTimeout(timer);timer=null;var ks=Object.keys(Q);if(!ks.length||off||!S)return;var q=Q,d=new Date(),mo=d.getFullYear()+"-"+("0"+(d.getMonth()+1)).slice(-2),pg=S.p;Q={};store();
 if(!LIVE_HOST){try{var L=ls("kr-log")||{},r=((L[mo]=L[mo]||{})[pg]=L[mo][pg]||{});ks.forEach(function(k){var a=k.split("/"),z=r[a[0]]=r[a[0]]||{};z[a[1]]=(z[a[1]]||0)+1});localStorage.setItem("kr-log",JSON.stringify(L))}catch(e){}return}
 var b={};ks.forEach(function(k){b[k]={".sv":{increment:1}}});
 try{fetch(DB+"kr/"+mo+"/"+pg+".json?print=silent",{method:"PATCH",body:JSON.stringify(b),keepalive:true}).then(function(r){if(r.status===401||r.status===403){off=1;try{sessionStorage.setItem("kr-off","1")}catch(e){}}},
  function(){if(S&&S.p===pg){for(var k in q)if(!Q[k])Q[k]=1;if(!timer)timer=setTimeout(flush,SEND)}})}catch(e){}}
try{if(sessionStorage.getItem("kr-off"))off=1}catch(e){}

/* пішов / повернувся: числа лише зростають, тому «кинули» = x − r */
function leave(){if(on&&S&&!S.l)sync(1);if(!on||!S||S.l||S.fin||!cur||flips>12){flush();return}
 var c=OWN&&OWN!==aStezhka&&S.m[cur]&&S.m[cur].d?"menu":cur;/* рівень пройдено й пішов: це пауза між рівнями, а не «кинув рівень» */
 mark(c,"v");S.l=c;flips++;if(Q[c+"/r"])delete Q[c+"/r"];else put(c,"x");store();flush()}
function back(){if(!S||!S.l)return;var c=S.l;S.l=null;if(Q[c+"/x"])delete Q[c+"/x"];else put(c,"r");store()}

function begin(){if(on)return;on=true;mark("0","v");if(S.l)back();if(cur)mark(cur,"v")}
function took(k){var s=S.T[k]||0;mark(k,"t"+(s<30?1:s<60?2:s<120?3:s<240?4:s<480?5:6))}
function sync(f){if(D.hidden&&!f)return;var a=look();
 if(f&&S&&a.p!==S.p)return;if(!S||a.p!==S.p){if(S)leave();var was=on;open(a.p);on=false;if(was){cur=a.cur;begin()}}
 if(!seen){seen={};a.it.forEach(function(x){seen[x.k]={d:x.d||x.s,e:x.e||0}})}
 else a.it.forEach(function(x){var b=seen[x.k]||(seen[x.k]={d:false,e:0});
  if((x.d||x.s)&&!b.d){b.d=true;mark(x.k,"v");if(x.d){mark(x.k,"d");took(x.k)}else mark(x.k,"s")}else if(b.d&&!x.d&&!x.s)b.d=false;
  if((x.e||0)-b.e>=3){mark(x.k,"v");mark(x.k,"e")}});
 if(a.cur!==cur){cur=a.cur;if(on&&cur)mark(cur,"v")}
 if(a.fin&&!S.fin&&on){S.fin=1;mark("0","d")}else if(!a.fin&&S.fin&&a.it.length)S.fin=0}

/* ---------- головні кнопки ---------- */
var BT=[["prop",/⏭|Пропустити/],["pidk",/💡|[Пп]ідказ/],["vchy",/📤|[Вв]чител/],["zdat",/Здати|Завершити/],["znov",/↺|🔁|Ще раз|[Зз]аново|спочатку/],["ryuk",/🎒|[Рр]юкзак/],["dali",/^\s*Далі|Наступн/],["zvuk",/🔊|🔈|🔇|Прочита|Озвуч/],["povn",/⛶|[Пп]овний екран/]];
function button(e){var b=e.target&&e.target.closest&&e.target.closest("button,a[href],[role=button],summary");if(!b)return;var t=(b.textContent||"").trim();if(t.length>70)return;t+=" "+(b.title||"")+" "+(b.getAttribute("aria-label")||"");
 for(var i=0;i<BT.length;i++)if(BT[i][1].test(t)){mark("0","b"+BT[i][0]);if(BT[i][0]==="pidk"&&cur)mark(cur,"h");return}}
var soon=null;
function act(e){last=Date.now();acts++;if(e.target&&e.target.nodeType===1)hit=e.target;if(!S)return;if(!on)begin();else if(S.l)back();if(!soon)soon=setTimeout(function(){soon=null;sync()},700)}
["pointerdown","keydown"].forEach(function(t){addEventListener(t,act,{capture:true,passive:true})});
addEventListener("click",function(e){if(S&&on)button(e)},{capture:true,passive:true});
/* рівень чи робота готові (site/xp.js): для ігор і студій без переліку кроків */
addEventListener("ih-done",function(e){var k=e.detail&&e.detail.key||"";if(!S||!on||/:skr$|^kosmos:friend|-fan:/.test(k))return;if(!cur)mark("0","d");else if(OWN===aFrir||OWN===aAtel&&cur!=="menu"){mark(cur,"d");took(cur)}});

/* ---------- час роботи: лише поки учень щось робить ---------- */
var MM=[1,3,5,10,20];
setInterval(function(){var now=Date.now();if(D.hidden||!S)return;if(!on){if(now-t0>4.5*SEC)begin();else return}
 if(last&&now-last>IDLE){leave();return}if(!last||now-last>60*SEC)return;
 S.T["0"]=(S.T["0"]||0)+5;if(cur)S.T[cur]=(S.T[cur]||0)+5;MM.forEach(function(m){if(S.T["0"]>=m*60)mark("0","m"+m)});sync();store()},5*SEC);
D.addEventListener("visibilitychange",function(){clearTimeout(awayT);if(D.hidden){if(TOUCH)leave();else{flush();awayT=setTimeout(leave,AWAY)}}else if(S){t0=Date.now();if(on)back()}});
addEventListener("pagehide",function(){leave()});
addEventListener("pageshow",function(e){if(e.persisted&&on)back()});
/* чекаємо, поки урок чи гра збереться */
var n=0,w=setInterval(function(){var a=look();if(a.it.length||a.cur||++n>(GAME?20:6)){clearInterval(w);sync()}},500);
window.__kr={look:look,flush:flush,sync:sync,leave:leave,get state(){return S},get cur(){return cur}};
})();
