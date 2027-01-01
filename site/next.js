/* 🧭 «Що далі?» на сторінці уроку після оцінки:
   «Наступна тема →», «🔁 Повторити: 3 вправи» (міні-повторення з питань цього уроку, без оцінки), «🎮 Гра розділу».
   Дані — site/next.json (будує tools/next_map.py). Нічого не зберігає й не надсилає. */
(function(){
if(window.__UNEXT)return;window.__UNEXT=1;
var path=location.pathname.replace(/index\.html$/,"");
if(!/^\/a\//.test(path)||window.self!==window.top)return;
var MAP=null,box=null,rowFn=null,tries=0,RM=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;
fetch("/site/next.json").then(function(r){return r.json()}).then(function(j){MAP=j[path]||j[path+"index.html"];if(MAP)setInterval(tick,1500)}).catch(function(){});
var POV=[];try{POV=(new URLSearchParams(location.search).get("povtor")||"").split(",").map(function(x){return x.trim()}).filter(function(x){return /^[ВЛКС]\d/.test(x)}).slice(0,8)}catch(e){}
if(POV.length){if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",banner);else banner()}

function findRowFn(){if(typeof window.__urow==="function")return window.__urow;for(var k in window){try{var f=window[k];if(typeof f==="function"&&f.length<=3&&!/^on|^__/.test(k)){var s=Function.prototype.toString.call(f);if(s.indexOf('"v1"')>-1&&/join\(["']\|["']\)/.test(s)){var r=f("·","·");if(typeof r==="string"&&r.indexOf("v1|")===0)return f}}}catch(e){}}return null}
function state(){
  if(!rowFn&&tries<4){tries++;rowFn=findRowFn()}
  if(rowFn){try{var f=String(rowFn("·","·")).split("|");if(/^завершено/.test(f[14]||"")){var g=parseInt(f[7],10);return{fin:1,g:g>0?g:null,e:parseInt(f[10],10)||0}}return{fin:0}}catch(e){}}
  var a=document.getElementById("again");if(a)return{fin:!a.hidden&&a.offsetParent!==null,g:null,e:0};
  return{fin:0};
}
function tick(){if(box&&!box.isConnected)box=null;var s=state();if(s.fin&&!box)show(s);else if(!s.fin&&box){box.remove();box=null}}

function css(){if(document.getElementById("unxCss"))return;var st=document.createElement("style");st.id="unxCss";st.textContent=
".unx{margin:16px 0;padding:16px;border-radius:18px;border:2px solid var(--line,#d9dce6);background:var(--surface,#fff);color:var(--ink,inherit);font-family:Nunito,system-ui,sans-serif}"+
".unx h3{margin:0 0 4px;font:800 19px/1.3 Unbounded,Nunito,system-ui,sans-serif}.unx p{margin:0 0 12px;opacity:.85}"+
".unx .unr{display:flex;flex-wrap:wrap;gap:10px}.unx a,.unx button{display:inline-flex;align-items:center;gap:6px;min-height:44px;padding:10px 16px;border-radius:999px;font:800 16px/1.2 Nunito,system-ui,sans-serif;text-decoration:none;cursor:pointer;border:2px solid transparent}"+
".unx .unp{background:var(--class,var(--accent,#3b5bdb));color:#fff}.unx .ung{background:transparent;border-color:var(--line,#c9cdd8);color:inherit}"+
".unq{position:fixed;inset:0;z-index:10000;background:#0008;display:flex;align-items:center;justify-content:center;padding:12px}"+
".unq .unc{width:min(560px,100%);max-height:calc(100vh - 24px);overflow:auto;background:var(--surface,#fff);color:var(--ink,#1b1e28);border-radius:20px;padding:18px;font-family:Nunito,system-ui,sans-serif;box-shadow:0 20px 60px #0006}"+
".unq h4{margin:0 0 6px;font:800 14px/1.3 Nunito,system-ui,sans-serif;opacity:.7}.unq .unqq{font-size:19px;font-weight:800;margin:0 0 12px}"+
".unq .uno{display:block;width:100%;text-align:left;margin:0 0 8px;padding:12px 14px;border-radius:14px;border:2px solid var(--line,#d9dce6);background:transparent;color:inherit;font:700 16px/1.3 Nunito,system-ui,sans-serif;cursor:pointer}"+
".unq .uno.ok{border-color:var(--ok,#2f9e44);background:var(--ok-bg,#2f9e4422)}.unq .uno.bad{border-color:var(--bad,#e03131);background:var(--bad-bg,#e0313122)}"+
".unq .unf{display:flex;justify-content:space-between;gap:8px;margin-top:8px}.unq .unf button{min-height:44px;padding:10px 16px;border-radius:999px;border:2px solid var(--line,#c9cdd8);background:transparent;color:inherit;font:800 16px Nunito,system-ui,sans-serif;cursor:pointer}"+
".unq .unf .unp{background:var(--class,var(--accent,#3b5bdb));color:#fff;border-color:transparent}";
document.head.appendChild(st)}

function el(t,a,k){var e=document.createElement(t);for(var x in a||{})if(x==="text")e.textContent=a[x];else e.setAttribute(x,a[x]);(k||[]).forEach(function(c){if(c)e.appendChild(c)});if(a&&a["class"]==="unp")ink(e,0);return e}
/* білий текст на світлому кольорі класу погано читається: тоді текст темний */
function ink(e,n){if(n!=null){if(!e.isConnected||!e.offsetWidth){if(n>40&&!e.isConnected)return;setTimeout(function(){ink(e,n+1)},n<40?150:1000);return}}try{var m=getComputedStyle(e).backgroundColor.match(/[\d.]+/g);if(!m||(m[3]!=null&&+m[3]<.5))return;var L=m.slice(0,3).map(function(v){v/=255;return v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4)});L=.2126*L[0]+.7152*L[1]+.0722*L[2];if(1.05/(L+.05)<4.5)e.style.color="#10141c"}catch(x){}}

function show(s){
  css();var low=s.g!=null?s.g<=9:s.e>2,G=s.g;
  box=el("section",{class:"unx",id:"uNext","aria-label":"Що далі"});
  box.appendChild(el("h3",{text:"🧭 Що далі?"}));
  box.appendChild(el("p",{text:low?"Спершу закріпи найважчі питання — 3 вправи, без оцінки. Потім — наступна тема.":(G>=11?"Чудово! Можна рухатися далі.":"Добре! Якщо хочеш — закріпи, або переходь до наступної теми.")}));
  var r=el("div",{class:"unr"});
  var rep=el("button",{type:"button",class:low?"unp":"ung",text:"🔁 Повторити: 3 вправи"});rep.onclick=quiz;
  var nx=MAP.n?el("a",{href:MAP.n[1],class:low?"ung":"unp",text:"Наступна тема: "+MAP.n[0]+" →"}):null;
  var gm=MAP.g?el("a",{href:MAP.g[1],class:"ung",text:"🎮 Гра розділу"}):null;
  (low?[rep,nx,gm]:[nx,rep,gm]).forEach(function(x){if(x)r.appendChild(x)});
  box.appendChild(r);
  var sb=document.getElementById("sendbox");
  if(!sb){var a=document.querySelector('a[href*="entry.1997531456"]');sb=a&&a.closest("section,.card,.panel,div")}
  if(sb&&sb.parentNode)sb.parentNode.insertBefore(box,sb.nextSibling);
  else{var res=document.querySelector('#p-res,[data-panel="res"],#res');(res||document.querySelector("main")||document.body).appendChild(box)}
  /* 🧭 урок зі шляху учня: замість трьох кнопок — що збудовано й одна кнопка «Далі» (site/shliakh.js) */
  var go=function(){if(window.SHL&&box)SHL.lesson(box,s,quiz,function(e){box=e})};
  if(window.SHL)go();else{var j=document.createElement("script");j.src="/site/shliakh.js";j.onload=go;document.head.appendChild(j)}
}

/* ---------- домашнє-повторення з Пульта: ?povtor=В3,В7,Л2 ---------- */
function nm(c){var n=c.slice(1);return c[0]==="В"?"вправа "+n:c[0]==="Л"?"етап місії "+n:c[0]==="К"?"квест "+n:c[0]==="С"?"середовище "+n:c}
function banner(){if(document.getElementById("uPov"))return;css();
  var b=el("section",{class:"unx",id:"uPov","aria-label":"Домашнє-повторення"});
  b.appendChild(el("h3",{text:"📚 Домашнє: повтори те, де клас помилявся"}));
  b.appendChild(el("p",{text:"Зверни особливу увагу: "+POV.map(nm).join(", ")+". Пройди урок, заверши його й надішли результат учителю."}));
  var r=el("div",{class:"unr"}),Q=povQ();
  var go=el("button",{type:"button",class:"unp",text:Q?"🔁 Розім'ятися на цих вправах":"🔁 Розминка: 3 вправи з теми"});go.onclick=function(){var q=povQ();if(q&&q.length<3){var P=fromL();if(P)q=q.concat(pick(P).filter(function(x){return!q.some(function(y){return y.q===x.q})})).slice(0,3)}if(q)run(q);else quiz()};r.appendChild(go)
  var x=el("button",{type:"button",class:"ung",text:"Зрозуміло ✕"});x.onclick=function(){b.remove()};r.appendChild(x);b.appendChild(r);
  b.style.margin="12px";var t=document.querySelector("header")||document.querySelector("main")||document.body.firstElementChild;
  if(t&&t.parentNode)t.parentNode.insertBefore(b,t.nextSibling);else document.body.prepend(b)}
function povQ(){var L=window.L||(window.__LS&&window.__LS.L);if(!L||!L.ex)return null;var Q=[];
  POV.forEach(function(c){if(c[0]!=="В")return;var e=L.ex[parseInt(c.slice(1),10)-1];if(!e)return;
    if(e.type==="choice"&&e.o&&typeof e.a==="number")Q.push({q:e.q,o:e.o,a:e.a,w:9});
    else if(e.type==="chips"&&e.cats&&e.rows&&e.rows.length){var rw=e.rows[Math.floor(Math.random()*e.rows.length)];Q.push({q:e.q+" «"+rw[0]+"»",o:e.cats,a:rw[1],w:9})}});
  return Q.length?Q.slice(0,5):null}

/* ---------- міні-повторення ---------- */
function shuf(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}
function fromL(){
  var L=window.L||(window.__LS&&window.__LS.L);if(!L)return null;
  var W={};(window.__WR||[]).forEach(function(w){W[w.c]=(W[w.c]||0)+1});
  var P=[];
  (L.ex||[]).forEach(function(e,i){var w=W["В"+(i+1)]||0;
    if((e.type==="choice"||e.t==="choice")&&e.o&&e.o.length>1&&typeof e.a==="number")P.push({q:e.q,o:e.o,a:e.a,w:w});
    else if(e.type==="chips"&&e.cats&&e.rows&&e.rows.length){var rw=e.rows[Math.floor(Math.random()*e.rows.length)];P.push({q:e.q+" «"+rw[0]+"»",o:e.cats,a:rw[1],w:w})}});
  (L.warm||[]).forEach(function(e){if(e.type==="choice"&&e.o&&typeof e.a==="number")P.push({q:e.q,o:e.o,a:e.a,w:-1})});
  return P.length>=3?P:null}
function pick(P){var s=shuf(P);s.sort(function(x,y){return y.w-x.w});var top=s.filter(function(x){return x.w>0}).slice(0,3);var rest=shuf(s.filter(function(x){return top.indexOf(x)<0&&x.w>=0}));return top.concat(rest).slice(0,3)}
function fromBank(cb){if(!MAP||!MAP.b)return cb(null);fetch("/site/ib-bank.json").then(function(r){return r.json()}).then(function(j){var c=(j.cats||[]).filter(function(x){return x.id===MAP.b})[0];if(!c||!c.qs)return cb(null);cb(shuf(c.qs).slice(0,3).map(function(q){return{q:q.q,o:q.o,a:0,w:0}}))}).catch(function(){cb(null)})}
function quiz(){var P=fromL();if(P)run(pick(P));else fromBank(function(Q){if(Q&&Q.length)run(Q);else{var a=document.getElementById("again");if(a)a.click()}})}
function run(Q){
  css();var i=0,ok=0,back=document.activeElement;
  var ov=el("div",{class:"unq",role:"dialog","aria-modal":"true","aria-label":"Повторення: 3 вправи"}),c=el("div",{class:"unc"});ov.appendChild(c);
  function close(){ov.remove();document.removeEventListener("keydown",esc);if(back&&back.focus)back.focus()}
  function esc(e){if(e.key==="Escape")close()}
  document.addEventListener("keydown",esc);ov.addEventListener("click",function(e){if(e.target===ov)close()});
  function step(){c.innerHTML="";
    if(i>=Q.length){c.appendChild(el("h4",{text:"Повторення завершено"}));c.appendChild(el("p",{class:"unqq",text:(ok===Q.length?"🎉 ":"")+"Правильно "+ok+" з "+Q.length}));
      c.appendChild(el("p",{text:ok===Q.length?"Тепер можна до наступної теми.":"Відкрий вкладку «Картки» й перечитай ці поняття — тоді «Пройти знову» дасть вищу оцінку."}));
      var f=el("div",{class:"unf"}),b1=el("button",{type:"button",text:"🔁 Ще 3"}),b2=MAP&&MAP.n?el("button",{type:"button",class:"unp",text:"Наступна тема →"}):el("button",{type:"button",class:"unp",text:"Закрити"});
      b1.onclick=function(){close();quiz()};b2.onclick=function(){if(MAP&&MAP.n)location.href=MAP.n[1];else close()};f.appendChild(b1);f.appendChild(b2);c.appendChild(f);b2.focus();return}
    var q=Q[i],ord=shuf(q.o.map(function(t,k){return k})),done=false;
    c.appendChild(el("h4",{text:"Вправа "+(i+1)+" з "+Q.length+" · без оцінки"}));c.appendChild(el("p",{class:"unqq",text:q.q}));
    var bs=[];ord.forEach(function(k){var b=el("button",{type:"button",class:"uno",text:q.o[k]});bs.push([b,k]);b.onclick=function(){if(done)return;done=true;
      if(k===q.a){ok++;b.classList.add("ok")}else{b.classList.add("bad");bs.forEach(function(p){if(p[1]===q.a)p[0].classList.add("ok")})}
      var f=el("div",{class:"unf"}),n=el("button",{type:"button",class:"unp",text:i+1<Q.length?"Далі →":"Підсумок →"});n.onclick=function(){i++;step()};f.appendChild(el("span",{text:k===q.a?"✔ Так!":"Правильна відповідь позначена зеленим"}));f.appendChild(n);c.appendChild(f);n.focus()};c.appendChild(b)});
    bs[0][0].focus()}
  document.body.appendChild(ov);step();
}

/* ---------- 💡 підказка після повторної помилки: картка-поняття, що найкраще пасує до завдання ---------- */
(function(){
  var seen=0,CNT={},SH={},tip=null;
  function LL(){return window.L||(window.__LS&&window.__LS.L)}
  function stems(t){return String(t||"").toLowerCase().replace(/[«»"'’.,:;!?()\[\]—–\-\/+=*%]/g," ").split(/\s+/).filter(function(w){return w.length>=4}).map(function(w){return w.slice(0,5)})}
  function textOf(c){var L=LL(),n=parseInt(c.slice(1),10)-1;if(!L)return null;
    if(c[0]==="В"&&L.ex&&L.ex[n]){var e=L.ex[n];return{t:[e.q,(e.o||[]).join(" "),(e.cats||[]).join(" "),(e.rows||[]).map(function(r){return r[0]}).join(" "),(e.hw||[]).join(" ")].join(" "),hw:e.hw}}
    if(c[0]==="Л"&&L.mission&&L.mission.stages&&L.mission.stages[n]){var st=L.mission.stages[n];var x="";try{x=JSON.stringify(st).replace(/[{}\[\]"]/g," ")}catch(er){}return{t:(st.title||"")+" "+(st.how||"")+" "+x.slice(0,1500)}}
    return null}
  function best(T){var L=LL();if(!L||!L.cards||!T)return null;var S={};stems(T.t).forEach(function(w){S[w]=1});var b=null,bs=0;
    L.cards.forEach(function(cd){var term=cd[0]||cd.t||"",def=cd[1]||cd.d||"",sc=0;stems(term).forEach(function(w){if(S[w])sc+=3});stems(def).forEach(function(w){if(S[w])sc+=1});if(sc>bs){bs=sc;b=[term,def]}});if(b)b.s=bs;return bs>=2?b:null}
  function show(c){if(window.OTS)return;/* підказку вже дала сама вправа (site/otsinka.js) */var L0=LL(),st0=c[0]==="Л"&&L0&&L0.mission&&L0.mission.stages&&L0.mission.stages[parseInt(c.slice(1),10)-1];if(st0&&st0.type==="safe")return;var T=textOf(c),cd=best(T),L=LL();if(cd&&cd.s<6&&T.hw&&T.hw.length)cd=null;/* слабкий збіг: слова-підказки самої вправи точніші */if(!cd&&!(T&&T.hw)&&!(L&&L.cards))return;
    if(tip)tip.remove();css();
    var nm=c[0]==="В"?"у вправі "+c.slice(1):"на етапі місії "+c.slice(1);
    tip=el("div",{class:"unt",role:"status","aria-live":"polite"});
    tip.appendChild(el("b",{text:"💡 Друга помилка "+nm+". Підказка:"}));
    if(cd){var p=el("p");p.appendChild(el("strong",{text:cd[0]+" — "}));p.appendChild(document.createTextNode(cd[1]));tip.appendChild(p)}
    else if(T&&T.hw&&T.hw.length)tip.appendChild(el("p",{text:"Слова-підказки: "+T.hw.join(", ")}));
    else tip.appendChild(el("p",{text:"Зазирни у вкладку «Картки» — там усі поняття теми."}));
    var x=el("button",{type:"button","aria-label":"Закрити підказку",text:"✕"});x.onclick=function(){tip.remove();tip=null};tip.appendChild(x);
    document.body.appendChild(tip);clearTimeout(tip._h);var me=tip;me._h=setTimeout(function(){if(me.isConnected)me.remove()},15000)}
  function css2(){if(document.getElementById("untCss"))return;var st=document.createElement("style");st.id="untCss";st.textContent=
    ".unt{position:fixed;left:12px;bottom:84px;z-index:9997;max-width:min(420px,calc(100vw - 24px));background:var(--surface,#fff);color:var(--ink,#1b1e28);border:3px solid var(--class,#ffb020);border-radius:18px;padding:12px 40px 12px 14px;box-shadow:0 10px 30px #0003;font:600 16px/1.4 Nunito,system-ui,sans-serif"+(RM?"":";animation:untIn .25s ease-out")+"}"+
    ".unt p{margin:6px 0 0}.unt button{position:absolute;top:6px;right:6px;width:32px;height:32px;border:0;border-radius:50%;background:transparent;color:inherit;font-size:16px;cursor:pointer}"+
    "@keyframes untIn{from{transform:translateY(12px);opacity:0}to{transform:none;opacity:1}}@media print{.unt{display:none}}";document.head.appendChild(st)}
  setInterval(function(){var W=window.__WR;if(!W||!W.length){if(W&&!W.length&&seen){seen=0;CNT={};SH={}}return}
    if(W.length<seen){seen=0;CNT={};SH={}}
    for(;seen<W.length;seen++){var c=W[seen]&&W[seen].c;if(!c||!/^[ВЛ]\d+$/.test(c))continue;CNT[c]=(CNT[c]||0)+1;if(CNT[c]===2&&!SH[c]){SH[c]=1;css2();show(c)}}},700);
})();
})();
