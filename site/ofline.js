/* 📥 Урок без інтернету: зберігає сторінки уроку разом з усім, що вони підвантажують, у кеш «urokinfo-off» (оновлення сайту його не чистить, див. sw.js)
   і перевіряє кожен файл. Один рушій для картки теми (index.html), плану уроку (provesty/) і «Мого тижня» (site/tyzhden.js).
   OFFLINE.save([адреси], крок) → {parts:[{u,ok,bad}],n}; OFFLINE.note(ключ,{t,k,u}) — список на /offline/. Перевірка: tools/ofline_test.py */
(function(){"use strict";if(window.OFFLINE)return;
var C="urokinfo-off",X="js|css|json|png|jpe?g|webp|svg|gif|ico|mp3|ogg|wav|m4a|woff2?|ttf|glb|wasm";
/* спільні скрипти сайту згадують увесь сайт: з них беремо лише самі скрипти, далі не йдемо, інакше урок тягнув би 7 МБ */
var HUB=/^\/site\/(app|nav|live|pomichnyk|skrynia|next|trofei)\.js/;
var ATTR=/\b(?:src|href)\s*=\s*["']([^"'#]+)["']/gi,STR=new RegExp("[\"'`(]((?:\\.{1,2}/|/|[\\w@-]+/)[\\w./@-]*\\.(?:"+X+")(?:\\?[\\w.=&-]*)?)[\"'`)]","g"),FILE=new RegExp("\\.("+X+")$","i");
/* адреси, які скрипт складає з частин, у тексті не знайти: картинки ігрових балів і кроки «шляху учня» (звіряє tools/ofline_test.py) */
var DYN={"/site/gg.js":["checked-shield","cog","crystal-ball","flying-flag","histogram","jigsaw-piece","light-bulb","magnifying-glass","open-book","sherlock-holmes","trophy"].map(function(x){return"/site/img/gi/"+x+".svg"}).concat(["bar-chart","hammer-and-wrench","light-bulb","party-popper","shield","thinking-face"].map(function(x){return"/site/img/fluent/"+x+".svg"})),"/site/shliakh.js":["2","3","4","5","6","7","8","9"].map(function(x){return"/site/shliakh/"+x+".json"})};
function net(u){return/^https?:/.test(u)}
function own(x,base){try{var v=new URL(x,base);return v.origin===location.origin&&FILE.test(v.pathname)&&!/^\/(media\/|sw\.js)/.test(v.pathname)?v.pathname+v.search:null}catch(e){return null}}
/* [адреса, обов'язкова]: що написано в самій сторінці, має бути; шлях у рядку коду буває й прикладом для учня, його відсутність не помилка */
function refs(u,tx,page){var L=[],b=new URL(u,location.origin),m;
 if(page)while((m=ATTR.exec(tx)))if(!/^(data|mailto|tel|javascript|blob):/i.test(m[1])){var a=own(m[1],b);a&&L.push([a,1])}
 if(!HUB.test(u))while((m=STR.exec(tx))){var s=own(m[1],/^[.\/]/.test(m[1])?b:location.origin+"/");s&&L.push([s,0])}
 else while((m=STR.exec(tx)))if(/^\/site\/(?!ib-bank|ktp|ready|catalog)[\w-]+\.(js|css|json)/.test(m[1]))L.push([m[1],0]);
 (DYN[u.split("?")[0]]||[]).forEach(function(x){L.push([x,0])});return L}
function page(u){return String(u).split("#")[0]}
function ok(){return"caches"in window}
var SAME=["/","/offline/","/site/app.js","/site/nav.js","/site/fonts.css","/site/catalog.json","/favicon.svg"];
async function save(U,step){if(!ok())throw new Error("old");var c=await caches.open(C),done={},n=0;
 async function get(u,must){if(done[u]!==undefined)return done[u];return done[u]=(async function(){
   try{var r=await fetch(u,{cache:"no-cache"});if(!r.ok)return{f:!must,l:[]};var b=await r.clone().blob();if(!b.size)return{f:!must,l:[]};
    await c.put(u,r.clone());n++;step&&step(n);var html=/\/$|\.html$/.test(u.split("?")[0]);
    return{f:true,l:html||/\.(js|css)$/.test(u.split("?")[0])?refs(u,await r.text(),html):[]}}catch(e){return{f:false,l:[],net:1}}})()}
 async function part(u){var seen={},bad=[],q=[[u,1]];seen[u]=1;
  while(q.length){var now=q.splice(0,8),R=await Promise.all(now.map(function(x){return get(x[0],x[1])}));
   R.forEach(function(r,i){if(!r.f)bad.push(now[i][0]);r.l.forEach(function(y){if(!seen[y[0]]){seen[y[0]]=1;q.push(y)}})})}
  /* звіряємо зі сховищем: кожен файл справді лежить на пристрої */
  if(!bad.length&&!(await c.match(u)))bad.push(u);return{u:u,ok:!bad.length,bad:bad}}
 var P=[];for(var u of Array.from(new Set(U.filter(function(x){return!net(x)}).map(page))))P.push(await part(u));
 /* головна й «Немає інтернету»: лише самі сторінки та їхні файли, без того, на що вони ведуть */
 for(var s of SAME){var g=await get(s,1);if(/\/$/.test(s))for(var y of g.l)if(y[1])await get(y[0],1)}
 try{navigator.storage&&navigator.storage.persist&&navigator.storage.persist()}catch(e){}
 if(!n)throw new Error("net");return{parts:P,n:n,ok:P.every(function(p){return p.ok})}}
/* чи лежать сторінки на пристрої вже зараз */
async function has(U){if(!ok())return[];var c=await caches.open(C);return Promise.all(U.map(function(u){return net(u)?false:c.match(page(u)).then(function(r){return!!r})}))}
function list(v){try{if(v===undefined)return JSON.parse(localStorage.getItem("off-saved")||"{}")||{};localStorage.setItem("off-saved",JSON.stringify(v))}catch(e){return{}}}
window.OFFLINE={ok:ok,net:net,save:save,has:has,list:list,note:function(k,o){var S=list();o.ts=Date.now();S[k]=o;list(S)}}})();
