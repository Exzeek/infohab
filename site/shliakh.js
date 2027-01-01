/* 🧭 Шлях учня: один наступний крок для того, хто вчиться сам (урок → практика → гра → проєкт розділу).
   Дані: site/shliakh/<клас>.json (збирає tools/shliakh.py). Стан лише в цьому браузері:
   env-shl (власний пристрій) або mb-p-<учень> (спільний ПК, site/bud.js): {k:клас, at:код теми, d:{крок:час}, sk:{пропущене}, from (2–4 класи)}.
   Події: site/xp.js (SHL.on після кожної здачі чи перемоги), site/next.js (фінал уроку), site/ostrovy.js (фінал острова).
   Показує: картку на головній (SHL.home), картку «Далі» після фінішу (SHL.after), допомогу у вправі (SHL.help). */
(function(){"use strict";if(window.SHL)return;
var BASE=(location.pathname.match(/^\/Exzeek\/infohab\/[^/]+(?=\/)/)||[""])[0],D={},GOAL=3,HUB="/a/PQn3pcmqXVtVegiS7e1DX6/";
function H(u){return BASE+u}
function g(k){try{return JSON.parse(localStorage.getItem(k)||"null")}catch(e){return null}}
function put(k,v){try{localStorage.setItem(k,JSON.stringify(v));return true}catch(e){return false}}
function esc(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function num(n,a,b,c){var m=n%10,h=n%100;return n+"\u00a0"+(m===1&&h!==11?a:m>1&&m<5&&(h<12||h>14)?b:c)}
function el(t,c,h){var e=document.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e}
var LD={};function need(n,ok){if(ok())return Promise.resolve();return LD[n]||(LD[n]=new Promise(function(res,rej){var s=document.createElement("script");s.src=H("/site/"+n+".js");s.onload=function(){res()};s.onerror=function(){LD[n]=null;rej(new Error(n))};document.head.appendChild(s)}))}
var bud=function(){return need("bud",function(){return window.BUD})};
function load(k){return D[k]?Promise.resolve(D[k]):fetch(H("/site/shliakh/"+k+".json")).then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(d){d.L=[];d.b.forEach(function(b,i){b.les.forEach(function(l,j){l.b=i;l.j=j;l.x=d.L.length;l.last=j===b.les.length-1;d.L.push(l)})});return D[k]=d})}
/* хто вчиться: у 2–4 класах наліпки спільні для пристрою, тому ім'я діє лише для свого класу */
function who(k){var c=BUD.cur();return c&&(!k||k>4||c.k===k)?c:null}
function wk(c){return c?"mb-p-"+c.i:"env-shl"}
function led(c){var o=g(wk(c))||{};o.d=o.d||{};o.sk=o.sk||{};if(!o.k&&c)o.k=c.k;return o}
function save(c,o){put(wk(c),o);if(c)BUD.touch()}

/* ---------- що вже зроблено ---------- */
function part(l,c){var r=0,PR=c?null:g("ih-proof");(l.i||[]).forEach(function(id){var o=g(BUD.les(id,c));if(o&&o.done&&o.n)r=Math.max(r,Object.keys(o.done).length/o.n);(PR&&PR["/a/"+id+"/"]||[]).forEach(function(a){if(a&&a.g>=7)r=Math.max(r,.7+(a.g-7)*.06)})});return Math.min(1,r)}
function from(d,c,o){return d.k<5?o.from||0:(g(BUD.city(d.k,c))||{}).from||0}
/* як далеко класи могли дійти за календарем (вересень–травень): далі «почати» не можна, теми відкриваються по одній */
function reach(n){var t=new Date(),y=t.getMonth()>7?t.getFullYear():t.getFullYear()-1,w=(t-new Date(y,8,1))/6048e5;return t.getMonth()>4&&t.getMonth()<8?n:Math.min(n,Math.max(1,Math.ceil(n*Math.min(1,w/33))+1))}
function own(d,l,c){if(d.k<5){var s=(g("isl-r")||{}).s||{};return s[d.k+"-"+l.n]!=null}return part(l,c)>=.7}
/* ключ події XP → ключ кроку: рівні однієї гри — один крок */
function norm(k){var m=/^game:(\w+):/.exec(k);if(m)return"game:"+m[1]+":";if(/^kosmos:/.test(k))return"game:kosmos:";m=/^(fririder|hra|dvobii):/.exec(k);return m?m[1]+":":k}
function envOk(k){var m=/^env:([\w-]+):(\w+)$/.exec(k);if(!m)return false;var r=(g("env-"+m[1]+"-"+m[2])||{}).res;return!!(r&&r.tot&&r.n/r.tot>=.7)}
function did(q,o,c){if(o.d[q[3]])return true;if(c)return false;if(/^env:/.test(q[3]))return envOk(q[3]);if(!/:$/.test(q[3]))return false;
 var K=(g("ih-xp")||{}).k||{},s=0;Object.keys(K).forEach(function(k){if(norm(k)===q[3])s+=K[k]||0});return s>=(q[3]==="game:rybalka:"?12:1)}
function proj(d,b,c){if(d.k<5)return!!(((g("isl-r")||{}).p||{})[(b.pr||[])[1]]||{}).g;var ok=0;try{for(var i=0;i<localStorage.length;i++){var k=localStorage.key(i);if(BUD.mine(k,b.pid[0],c)){var o=g(k);if(o&&o.ok)ok=Math.max(ok,Object.values(o.ok).filter(Boolean).length)}}}catch(e){}return ok/b.pid[1]>=.7}
function pr(d,b){return d.k<5?b.pr?["⭐","Практична розділу",b.pr[0],"pr:"+b.pr[1]]:null:["⭐","Проєкт розділу","/"+b.pc+"/","pr:"+b.pid[0]]}
/* щойно пройдені уроки потрапляють у лічильник тижня */
function sync(d,c,o,dry){var ch=0;d.L.forEach(function(l){var k="les:"+l.c;if(o.d[k]||!own(d,l,c))return;var t=0;(l.i||[]).forEach(function(i){t=Math.max(t,(g(BUD.les(i,c))||{}).t||0)});o.d[k]=t||(d.k<5&&o.at===l.c?Date.now():1);ch=1});if(ch&&!dry&&(o.k===d.k||!o.k))put(wk(c),o)}
function monday(){var d=new Date();d.setHours(0,0,0,0);d.setDate(d.getDate()-(d.getDay()+6)%7);return+d}
function week(o){var m=monday();return Object.keys(o.d).filter(function(k){return o.d[k]>=m}).length}

/* ---------- наступний крок ---------- */
function next(d,c,o){o=o||led(c);var f=from(d,c,o),L=d.L,cur=L.filter(function(l){return l.c===o.at})[0]||null;
 function les(l){return{y:"l",l:l,b:d.b[l.b],h:l.u,r:d.k<5?0:part(l,c)}}
 function ex(l){var b=d.b[l.b],a=[["e",l.e],["g",l.g]];if(l.last)a.push(["p",pr(d,b)]);for(var i=0;i<a.length;i++){var y=a[i][0],q=a[i][1];if(!q||o.sk[l.c+y])continue;if(y==="p"?proj(d,b,c)||!b.les.every(function(z){return z.x<f||own(d,z,c)}):did(q,o,c))continue;return{y:y,l:l,b:b,q:q,h:q[2]}}return null}
 if(cur){if(!own(d,cur,c)&&cur.x>=f)return les(cur);var e=ex(cur);if(e)return e}
 var i,s=cur?cur.x+1:f;for(i=s;i<L.length;i++)if(i>=f&&!own(d,L[i],c))return les(L[i]);
 for(i=f;i<L.length;i++)if(!own(d,L[i],c))return les(L[i]);
 for(i=0;i<L.length;i++){e=ex(L[i]);if(e)return e}return null}
/* частини споруди, які додасть (dn=0) або щойно додала (dn=1) тема */
function parts(d,l,c,o,dn){var b=d.b[l.b],f=from(d,c,o),n=b.les.length,k=b.les.filter(function(z){return z!==l&&(z.x<f||own(d,z,c))}).length,P=function(x){return x?Math.max(1,Math.round(8*x/n)):0};return b.parts?b.parts.slice(P(k),P(k+1)):[]}
var LBL={l:["📘","Урок"],e:["🧪","Практика"],g:["🎮","Гра"],p:["⭐","Проєкт"]},ONE={2:"Острів",3:"Сторінка",4:"Зала"};
function name(d,s){if(s.y==="l")return(d.k<5?ONE[d.k]+" "+s.l.n:"Урок "+s.l.c)+": «"+s.l.t+"»";return s.y==="p"?s.q[1]+" «"+s.b.s+"»":LBL[s.y][1]+": "+s.q[1]}
function gives(d,s,c,o){if(d.k<5)return s.y==="l"?"Нова наліпка в рюкзак":s.y==="p"?"Частина трофея стане золотою":s.y==="e"?"Спробуй нове своїми руками":"Час пограти";
 if(s.y==="l"){var p=parts(d,s.l,c,o);return"Споруда «"+s.b.n+"» отримає: "+(p.join(", ")||"нову частину").toLowerCase()}
 return s.y==="p"?"Споруда «"+s.b.n+"» стане золотою":s.y==="e"?"У місто прийде новий мешканець":"У місті засвітиться новий ліхтар"}

/* ---------- вигляд ---------- */
function css(){if(document.getElementById("shlCss"))return;var s=el("style");s.id="shlCss";s.textContent=
".shl{box-sizing:border-box;background:#fff;color:#1b1e28;border:2px solid #2f9e4f;border-radius:18px;padding:14px 16px;font:600 17px/1.4 Nunito,system-ui,sans-serif;text-align:left;margin:12px 0}.shl *{box-sizing:border-box}"+
".shl b.t{display:block;font:800 19px/1.3 Unbounded,Nunito,system-ui,sans-serif}.shl p{margin:4px 0 0;color:#3b4152;font-size:16px}"+
".shl .go{display:flex;align-items:center;justify-content:center;gap:8px;width:100%;min-height:54px;margin:12px 0 0;padding:10px 18px;border:0;border-radius:15px;background:#1f7a3c;color:#fff!important;font:800 18px/1.25 Nunito,system-ui,sans-serif;text-decoration:none!important;box-shadow:0 4px 0 #14522a;cursor:pointer}.shl .go:hover{background:#1a6a34}.shl .go:focus-visible,.shl a:focus-visible,.shl button:focus-visible{outline:3px solid #2f5bea;outline-offset:2px}"+
".shl .mr{display:flex;flex-wrap:wrap;gap:4px 18px;margin:10px 0 0}.shl .mr a,.shl .mr button{background:none;border:0;padding:8px 0;min-height:40px;color:#2a4bb5;font:700 16px/1.3 Nunito,system-ui,sans-serif;text-decoration:underline;cursor:pointer}"+
".shl-wk{display:flex;align-items:center;gap:7px;flex-wrap:wrap;margin:10px 0 0;color:#3b4152;font:700 15px/1.3 Nunito,system-ui,sans-serif}.shl-wk i{width:16px;height:16px;border-radius:50%;border:2px solid #2f9e4f;background:#fff}.shl-wk i.on{background:#2f9e4f}"+
".shl-t{position:fixed;z-index:100002;left:50%;top:calc(env(safe-area-inset-top,0px) + 58px);transform:translateX(-50%);width:min(430px,calc(100vw - 24px));margin:0;box-shadow:0 12px 34px #0007;padding-right:52px}.shl-t .x{position:absolute;right:6px;top:6px;width:44px;height:44px;border:0;border-radius:12px;background:none;color:#3b4152;font:800 18px sans-serif;cursor:pointer}"+
"@media print{.shl{display:none!important}}";document.head.appendChild(s)}
function dots(o){var n=week(o);return'<div class="shl-wk">'+[0,1,2].map(function(i){return'<i class="'+(i<n?"on":"")+'"></i>'}).join("")+"<span>"+(n>=GOAL?"Ціль тижня виконано! Кроків: "+n:"Ціль тижня: "+n+" з "+GOAL+" кроків")+"</span></div>"}
function track(p){try{window.goatcounter&&goatcounter.count&&goatcounter.count({path:"shliakh-"+p,title:"Шлях учня: "+p,event:true})}catch(e){}}

/* картка після фінішу. y — що зроблено, l — тема, nw — чи вперше; opt.more — додаткові посилання */
function after(d,c,y,l,nw,opt){css();opt=opt||{};var o=opt.o||led(c),s=next(d,c,o),b=l&&d.b[l.b],e=el("section","shl");e.id="shlC";e.setAttribute("aria-label","Що далі");e.setAttribute("role","status");
 var big=!nw?"🧭 Готово!":d.k<5?"✅ Крок зроблено!":y==="l"?"🏗️ Збудовано: "+(parts(d,l,c,o).join(", ")||b.n):y==="e"?"🧑‍🌾 У місті новий мешканець!":y==="g"?"🏮 У місті засвітився ліхтар!":"⭐ Споруда «"+b.n+"» золота!";
 e.innerHTML='<b class="t">'+esc(big)+"</b>"+(opt.text?"<p>"+esc(opt.text)+"</p>":nw&&d.k>4&&b?"<p>"+esc((y==="l"?"Споруда":"Біля споруди")+" «"+b.n+"» у твоєму місті.")+"</p>":"")+
  (s?'<a class="go" href="'+esc(H(s.h))+'">Далі: '+esc(name(d,s))+" →</a>":'<a class="go" href="'+esc(H(d.u))+'">🎉 Усі кроки пройдено! Подивитися →</a>')+dots(o)+'<div class="mr"></div>';
 var m=e.querySelector(".mr");(opt.more||[]).forEach(function(x){var a=el(x.f?"button":"a",null,esc(x.t));if(x.f){a.type="button";a.onclick=x.f}else a.href=H(x.h);m.appendChild(a)});
 if(s){var a=el("a",null,d.k<5?d.e+" "+esc(d.n):"🏰 Моє місто");a.href=H(d.u);m.appendChild(a)}
 e.querySelector(".go").addEventListener("click",function(){track("dali-"+(s?s.y:"kinets"))});return e}
/* де показати: у середовищі — під результатом, у швидкій грі — на екрані фіналу, у 3D-іграх — згори на кілька секунд */
function show(e){var old=document.getElementById("shlC");if(old)old.remove();var k=document.getElementById("kRes"),r=document.getElementById("result");
 if(k&&k.classList.contains("on")){var n=document.getElementById("kNext");if(n)n.remove();k.after(e);return}
 if(r&&location.pathname.indexOf(HUB)>=0&&!r.hidden){r.appendChild(e);return}
 e.classList.add("shl-t");var x=el("button","x","✕");x.type="button";x.setAttribute("aria-label","Закрити");x.onclick=function(){e.remove()};e.appendChild(x);document.body.appendChild(e);
 var t=setTimeout(function(){e.remove()},16000);e.addEventListener("pointerenter",function(){clearTimeout(t)})}
/* зроблено крок «практика» чи «гра» */
function hit(key){return bud().then(function(){var c=who(),o=led(c),nw=!o.d[key];if(nw){o.d[key]=Date.now();save(c,o)}if(!o.k)return null;
 return load(o.k).then(function(d){var a=[];d.L.forEach(function(l){[["e",l.e],["g",l.g]].forEach(function(x){if(x[1]&&x[1][3]===key)a.push([x[0],l])})});if(!a.length)return null;
  var z=a.filter(function(x){return x[1].c===o.at})[0]||a.filter(function(x){return own(d,x[1],c)})[0]||a[0];
  if(own(d,z[1],c)&&o.at!==z[1].c&&nw){o.at=z[1].c;save(c,o)}
  if(self!==top)return null;var e=after(d,c,z[0],z[1],nw);if(nw||document.getElementById("kRes"))show(e);return e})}).catch(function(){return null})}
function on(x){if(!x||!x.key)return;var k=norm(x.key);if(/^env:/.test(k)){if(envOk(k))hit(k);return}if(!/^(game:\w+:|fririder:|hra:|dvobii:)$/.test(k))return;if(k==="game:rybalka:"&&/:fish/.test(x.key)&&x.amt<12)return;hit(k)}

/* ---------- фінал уроку (site/next.js): замінює вміст блока «Що далі?» ---------- */
function lesson(box,s,quiz,cb){var m=/\/a\/([A-Za-z0-9]{20,})\//.exec(location.pathname),L=window.__LS&&window.__LS.L||window.L||{},k=+(L.grade||5);if(!m||k<5||k>9)return;
 bud().then(function(){return load(k)}).then(function(d){var l=d.L.filter(function(x){return x.i.indexOf(m[1])>=0})[0];if(!l||!box.isConnected)return;var c=who(k),o=led(c),ok=own(d,l,c);if(!ok)return;if(!o.k)o.k=k;var my=o.k===k;o.at=l.c;if(my)save(c,o);sync(d,c,o);
  var low=s.g!=null?s.g<=9:s.e>2,e=after(d,c,"l",l,Date.now()-(o.d["les:"+l.c]||0)<6*36e5,{o:o,text:low?"Деякі питання були важкі. Повтори 3 вправи, якщо хочеш закріпити.":"",more:[{t:"🔁 Повторити: 3 вправи",f:quiz}]});
  e.id="uNext";box.replaceWith(e);var mt=document.getElementById("mbT");if(mt&&!mt.querySelector("button"))mt.remove();if(cb)cb(e)}).catch(function(){})}
function start(id,k){if(!(k>4&&k<10)||self!==top)return;bud().then(function(){return load(k)}).then(function(d){var l=d.L.filter(function(x){return x.i.indexOf(id)>=0})[0];if(!l)return;var c=who(k),o=led(c);if(o.k!==k||o.at===l.c||own(d,l,c))return;o.at=l.c;save(c,o)}).catch(function(){})}
/* острів 2–4 класів: наступний крок для кнопки фіналу (site/ostrovy.js) */
function island(k,n){return bud().then(function(){return load(k)}).then(function(d){var c=who(k),o=led(c),my=o.k===k;o.at=d.L[n-1].c;if(my)save(c,o);sync(d,c,o,!my);var s=next(d,c,o);return s&&{y:s.y,t:name(d,s),u:s.h}})}

/* ---------- 🆘 допомога без учителя: після другої помилки — розбір ---------- */
/* вправа без пояснення: після двох помилок бал уже втрачено, тож показуємо, як правильно, а вписує учень сам */
function answer(v){var a=v.a;try{if(v.type==="number")return String(a).replace(".",",");if(v.type==="input")return a&&a.length?String(a[0]):"";if(v.type==="choice")return v.o[a];if(v.type==="chips")return v.rows.map(function(q){return q[0]+": "+v.cats[q[1]]}).join("; ");
 if(v.type==="match")return v.pairs.map(function(q){return q[0]+": "+q[1]}).join("; ");if(v.type==="order")return v.items.join(" → ");if(v.type==="errors")return"помилки тут: "+v.rows.filter(function(q){return q[q.length-1]}).map(function(q){return q[0]}).join("; ")}catch(e){}return""}
function help(){if(window.OTS)return;/* урок сам веде після помилки (site/otsinka.js) */var Q=window.__LS,S=Q&&Q.S,L=Q&&Q.L,box=document.getElementById("exList");if(!S||!L||!S.ex||!box)return;var C=box.querySelectorAll(":scope > .card");
 L.ex.forEach(function(x,i){var s=S.ex[i],c=C[i];if(!s||!c||s.done||s.tries<2||x.hl||c.querySelector(".shl-h"))return;var v=x.v&&x.v.length?Object.assign({},x,x.v[s.vi||0]):x,t=v.e||x.e,r=t||v.hint?"":answer(v);if(!t&&!v.hint&&!r)return;css();
  var b=el("button","btn ghost shl-h","🆘 Поясни мені");b.type="button";b.style.cssText="margin-top:10px;min-height:46px";b.onclick=function(){var u=document.querySelector(".unt");if(u)u.remove();var p=el("div","shl shl-h");p.style.borderColor="#f08c00";p.setAttribute("role","status");
   p.innerHTML='<b class="t">💡 Розбираємо разом</b>'+(v.hint?"<p><b>Куди дивитися:</b> "+esc(v.hint)+"</p>":"")+(t?"<p><b>Чому так:</b> "+esc(t)+"</p>":"")+(r?"<p><b>Правильно так:</b> "+esc(r)+"</p>":"")+"<p>"+(r?"Подумай, чому саме так, і зроби це у вправі.":"Прочитай ще раз завдання й спробуй. Бали за це не знімаються.")+"</p>";b.replaceWith(p);p.scrollIntoView({block:"nearest",behavior:"smooth"});track("poiasny")};
  var a=c.querySelector(".fb")||c.lastElementChild;a.after(b)})}

/* ---------- швидка гра розділу на одного: ?solo=1 ---------- */
function solo(){var R=document.getElementById("result"),go=document.getElementById("go"),q=new URLSearchParams(location.search),m=/\/s(\d+-\d+)\.html/.exec(location.pathname);if(!R||!go||!m)return;var one=q.has("solo"),st=null;
 try{st=S}catch(e){}/* S — стан сторінки гри */
 if(one&&st){["nteams","names"].forEach(function(i){var e=document.getElementById(i);if(e){e.style.display="none";var p=e.previousElementSibling;if(p&&/^(H\d|LABEL|P|B)$/.test(p.tagName))p.style.display="none"}});
  go.addEventListener("click",function(){st.n=1;st.names=["Я"]},true);
  /* гра з кроку «Далі» починається одразу, слова — до одного учня */
  var L=document.querySelector("#setup .lead"),G=document.getElementById("stage"),fix=function(){[["#rq,#hq",/Натисніть «Старт», коли команда готова/,"Натисни «Старт»"],["#startRun,#hs",/^▶ Старт.*/,"▶ Старт"]].forEach(function(r){var e=G.querySelector(r[0]);if(e&&r[1].test(e.textContent))e.textContent=r[2]})};
  if(L)L.textContent="Обери гру: питання ті самі, гра щоразу інша.";if(G)new MutationObserver(fix).observe(G,{childList:true});setTimeout(function(){go.click()},0);
  var stt=document.getElementById("status");if(stt)new MutationObserver(function(){var h=stt.innerHTML,t=h.replace(/Хід команди «Я»( — киньте кубик)?/,function(a,b){return b?"Кинь кубик":"Твій хід"}).replace(/ · хід команди «Я»/,"").replace(/Біжить команда «Я» · /,"").replace("торкніться","торкнися").replace(/Грає «Я» · /,"");if(t!==h)stt.innerHTML=t}).observe(stt,{childList:true,characterData:true,subtree:true});
 }
 new MutationObserver(function(){if(R.hidden||document.getElementById("shlC"))return;var w=R.querySelector(".win");if(!w||w.dataset.shl)return;w.dataset.shl=1;var md="";try{md=S.mode}catch(e){}if(one&&st&&st.n===1){var sc=R.querySelector(".podium b");w.textContent="🏆 Готово! Балів: "+(sc?sc.textContent:"");var pd=R.querySelector(".podium");if(pd)pd.remove();var a=R.querySelector("#again");if(a)a.className="ghost"}
  if(one||(g("env-shl")||{}).k)hit("arc:"+m[1]+":"+(md||q.get("g")))}).observe(R,{childList:true,attributes:true,attributeFilter:["hidden"]})}
/* сторінка без здачі (Python-лабораторія, «Зламай шифр»…): крок зараховано після 4 хв справжньої роботи */
function visit(){var m=/\/a\/([A-Za-z0-9]{20,})\//.exec(location.pathname);if(!m||self!==top)return;var key="vis:"+m[1];bud().then(function(){var c=who(),o=led(c);if(!o.k||o.d[key])return;return load(o.k).then(function(d){if(!d.L.some(function(l){return(l.e||[])[3]===key||(l.g||[])[3]===key}))return;
  var act=0,t=0,ss="shl-v-"+m[1];try{t=+sessionStorage.getItem(ss)||0}catch(e){}["pointerdown","keydown","input"].forEach(function(n){addEventListener(n,function(){act=1},true)});var iv=setInterval(function(){if(!act||document.hidden)return;act=0;t++;try{sessionStorage.setItem(ss,t)}catch(e){}if(t>=12){clearInterval(iv);hit(key)}},2e4)})}).catch(function(){})}

/* ---------- картка на головній ---------- */
var PIC={2:"/media/ihry/karta.webp",3:"/media/ihry/tymko.webp",4:"/media/ihry/sortyk.webp"};
function home(box){css();return bud().then(function(){var c=who(),o=led(c);if(!c&&BUD.asked()&&!BUD.solo())return ask(box);if(!o.k){/* клас уже видно з останнього уроку */var t=0,id="";try{for(var i=0;i<localStorage.length;i++){var q=localStorage.key(i);if(/^env-les-/.test(q)){var x=g(q);if(x&&x.t>t){t=x.t;id=q}}}}catch(e){}var lk=g("mb-last");if(t&&lk){o.k=+lk;save(c,o)}}
  if(!o.k)return first(box);return load(o.k).then(function(d){draw(box,d,c,o)})}).catch(function(){box.hidden=true})}
function klas(on){return'<div class="shk" role="group" aria-label="Обери свій клас">'+[2,3,4,5,6,7,8,9].map(function(k){return'<button type="button" data-k="'+k+'"'+(on===k?' aria-pressed="true"':"")+' aria-label="'+k+' клас"><b>'+k+"</b><span>клас</span></button>"}).join("")+"</div>"}
function pick(box,k){return function(){var c=who();if(c&&c.k!==k){c=BUD.pick(c.n,k,1)}var o=led(c);o.k=k;if(c)c.k=k;save(c,o);if(k>4)put("mb-last",k);track("klas-"+k);home(box)}}
function bindK(r,box,after){r.querySelectorAll("[data-k]").forEach(function(b){b.onclick=function(){if(after)after();pick(box,+b.dataset.k)()}})}
function first(box){box.hidden=false;box.className="shw";box.innerHTML='<h3>🧭 Вчуся сам</h3><p>Обери клас. Сайт покаже перший крок, а з кожним кроком ростиме твоє місто.</p>'+klas();bindK(box,box);mark(0)}
function mark(on){document.documentElement.classList.toggle("shl-on",!!on)}
function ask(box){var L=BUD.list().slice(0,12);box.hidden=false;box.className="shw";box.innerHTML='<h3>👋 Хто сьогодні вчиться?</h3><div class="shn">'+L.map(function(x){return'<button type="button" data-w="'+x.i+'">'+esc(x.n)+" <small>"+x.k+" кл.</small></button>"}).join("")+((g("env-shl")||{}).k?'<button type="button" data-solo>Без імені <small>'+g("env-shl").k+" кл.</small></button>":"")+'<button type="button" data-new>➕ Я тут уперше</button></div>';mark(0);
 box.querySelectorAll("[data-w]").forEach(function(b){b.onclick=function(){var x=L.filter(function(q){return q.i===b.dataset.w})[0];BUD.pick(x.n,x.k,1);home(box)}});var s=box.querySelector("[data-solo]");if(s)s.onclick=function(){BUD.setSolo();home(box)};box.querySelector("[data-new]").onclick=function(){dlg(box,1)}}
function draw(box,d,c,o){sync(d,c,o);var s=next(d,c,o),n=d.L.filter(function(l){return own(d,l,c)}).length,P=g("shl-pic"),mine=P&&P.k===d.k&&P.w===(c?c.i:""),src=mine?P.p:H(PIC[d.k]||"/media/misto/start"+d.k+".webp"),opn=s&&(s.y==="l"?s.r>0||d.k<5&&o.at===s.l.c:false);
 box.hidden=false;box.className="shw on";box.innerHTML='<a class="shp" href="'+esc(H(d.u))+'"><img src="'+esc(src)+'" alt="" width="480" height="300"><span>'+(d.k<5?d.e+" "+esc(d.n):Object.keys(o.d||{}).length>(mine&&P.n||0)?"🏗️ Місто підросло!":"🏰 Моє місто")+'</span></a><div class="shi"><p class="shh">'+(c?"👋 "+esc(c.n)+" · ":"")+d.k+" клас · "+num(n,"тема","теми","тем")+" з "+d.L.length+' <button type="button" class="shz">Змінити</button></p>'+
  (s?'<small>Твій наступний крок</small><b>'+LBL[s.y][0]+" "+esc(name(d,s))+'</b><p class="shg">'+(opn&&s.r>0?"Уже виконано "+Math.round(s.r*100)+" %. ":"")+esc(gives(d,s,c,o))+'.</p><a class="shgo" href="'+esc(H(s.h))+'">'+(opn?"Продовжити":n||s.y!=="l"?"Далі":"Почати")+" →</a>":"<b>🎉 Усі теми року пройдено!</b><p class=\"shg\">Прикрась своє місто або створи власну гру.</p><a class=\"shgo\" href=\""+esc(H(d.u))+'">Відкрити →</a>')+
  dots(o)+(s&&s.y!=="l"?'<button type="button" class="shs">Пропустити цей крок</button>':"")+"</div>";mark(1);
 box.querySelector("img").onerror=function(){this.closest(".shp").classList.add("no");this.remove()};
 box.querySelector(".shz").onclick=function(){dlg(box)};box.querySelector(".shgo").addEventListener("click",function(){track("holovna-"+(s?s.y:"kinets"))});
 var k=box.querySelector(".shs");if(k)k.onclick=function(){o.sk[s.l.c+s.y]=1;save(c,o);home(box)}}
/* грубі слова шукаємо по словах, а не в злитому рядку: інакше не проходили звичайні імена («Глеб А»). Розбите пробілами чи крапками («с у к а», «ху.й») теж ловимо */
var BAD=/^(ні|на|по|о|до|а)?ху[йяєїе]|пизд|бля[дт]|^бля$|^(за|на|у|ви|вы|по|про|от|від|роз|до)?[єеёї]б[аиіуло]|^(по)?су(к|ч)[аиі]$|^мудак|гандон|п[іи]дор|^підар|дебіл|^лох(и|а|у|ів)?$|^срак|^жоп|гівн|говн|шлюх|^курв|fuck|shit|bitch|^dick$/;
function rude(t){var T=String(t||"").toLowerCase().split(/\s+/).map(function(w){return w.replace(/[^a-zа-яіїєґё]/g,"")}).filter(Boolean),o=T.slice(),s="";String(t||"").toLowerCase().split(/[^a-zа-яіїєґё]+/).concat("---").forEach(function(w){if(!w)return;if(w!=="---")o.push(w);if(w.length<3)s+=w;else{if(s)o.push(s);s=""}});T.forEach(function(w,i){var n=T[i+1];if(n&&w.length<4&&n.length<4)o.push(w+n)});return o.some(function(w){return BAD.test(w)})}
/* одне вікно: клас, тема, з якої почати, інший учень */
function dlg(box,nw){var c=who(),o=led(c),L=BUD.list(),x=el("dialog","shd");x.setAttribute("aria-labelledby","shdH");
 function body(d){var rm=d?reach(d.L.length):0;x.innerHTML='<h2 id="shdH">'+(nw?"👋 Давай знайомитись":"⚙️ Мій шлях")+"</h2>"+
  (!nw?'<h3>Мій клас</h3>'+klas(o.k)+(d?'<h3>Клас уже далі? Почни зі своєї теми</h3><select aria-label="Тема, з якої почати"><option value="">З першої теми</option>'+d.b.map(function(b,i){return'<optgroup label="'+esc((i+1)+". "+b.s)+'">'+b.les.map(function(l){var no=l.x>rm;return'<option value="'+l.x+'"'+(l.x&&l.x===from(d,c,o)?" selected":"")+(no?" disabled":"")+">"+(no?"🔒 ":"")+(d.k<5?l.n:l.c)+". "+esc(l.t)+"</option>"}).join("")+"</optgroup>"}).join("")+'</select><p class="shq">🔒 відкриється, коли пройдеш попередні теми.</p>':""):"")+
  "<h3>"+(nw?"Як тебе звати?":"За цим комп'ютером учиться хтось інший?")+'</h3><div class="shn">'+(!nw?L.slice(0,12).map(function(y){return'<button type="button" data-w="'+y.i+'"'+(c&&c.i===y.i?' aria-pressed="true"':"")+">"+esc(y.n)+" <small>"+y.k+" кл.</small></button>"}).join("")+(L.length&&(g("env-shl")||{}).k?'<button type="button" data-solo'+(c?"":' aria-pressed="true"')+">Без імені</button>":""):"")+
  '</div><div class="shm"><input maxlength="24" autocomplete="off" placeholder="Ім\'я й перша літера прізвища" aria-label="Ім\'я й перша літера прізвища"><select aria-label="Клас нового учня" class="shc">'+[2,3,4,5,6,7,8,9].map(function(k){return'<option value="'+k+'"'+(k===(o.k||5)?" selected":"")+">"+k+' клас</option>'}).join("")+'</select><button type="button" data-add>Почати</button></div><p class="shq" role="status">Ім\'я лишається тільки в цьому браузері.</p><button type="button" class="shx">Закрити</button>';
  var bye=function(){x.close();x.remove()};x.querySelector(".shx").onclick=bye;x.addEventListener("cancel",function(){setTimeout(function(){x.remove()},0)});x.onclick=function(e){if(e.target===x)bye()};bindK(x,box,bye);
  var s=x.querySelector("select:not(.shc)");if(s)s.onchange=function(){var n=+s.value||0;if(d.k<5)o.from=n;else{var q=BUD.city(d.k,c),m=g(q)||{done:{},seen:[]};m.from=n;put(q,m)}o.at="";save(c,o);bye();home(box)};
  x.querySelectorAll("[data-w]").forEach(function(b){b.onclick=function(){var y=L.filter(function(q){return q.i===b.dataset.w})[0];BUD.pick(y.n,y.k,1);bye();home(box)}});var z=x.querySelector("[data-solo]");if(z)z.onclick=function(){BUD.setSolo();bye();home(box)};
  var inp=x.querySelector("input"),add=function(){var n=inp.value.replace(/\s+/g," ").trim(),m=x.querySelector("[role=status]");if(BUD.norm(n).length<2){m.textContent="Впиши ім'я й першу літеру прізвища.";inp.focus();return}if(rude(n)){m.textContent="Таке ім'я не підходить. Впиши своє.";return}var k=+x.querySelector(".shc").value,y=BUD.pick(n,k,1),w=led(y);w.k=k;save(y,w);if(k>4)put("mb-last",k);bye();home(box)};x.querySelector("[data-add]").onclick=add;inp.onkeydown=function(e){if(e.key==="Enter")add()}}
 body(o.k?D[o.k]:null);document.body.appendChild(x);x.showModal()}
/* місто зберігає свій знімок для головної (один на пристрій) */
function pic(k,cv){try{var c=document.createElement("canvas"),w=480,h=300;c.width=w;c.height=h;var r=Math.max(w/cv.width,h/cv.height),W=cv.width*r,Q=cv.height*r;c.getContext("2d").drawImage(cv,(w-W)/2,(h-Q)/2,W,Q);var s=c.toDataURL("image/webp",.72);if(s.indexOf("data:image/webp"))s=c.toDataURL("image/jpeg",.72);var i=who(k);put("shl-pic",{k:k,w:i?i.i:"",p:s,n:Object.keys(led(i).d||{}).length})}catch(e){}}

window.SHL={reach:reach,load:function(k){return bud().then(function(){return load(k)})},who:who,led:led,next:function(d,c){return next(d,c)},name:name,gives:function(d,s,c){return gives(d,s,c,led(c))},did:function(d,q,c){return did(q,led(c),c)},proj:proj,hit:hit,on:on,lesson:lesson,start:start,island:island,home:home,pic:pic,help:help,href:H,sync:function(d,c){sync(d,c,led(c))}};
if(location.pathname.indexOf(HUB)>=0)solo();else if(/\/a\/[A-Za-z0-9]{20,}\//.test(location.pathname)&&!document.getElementById("exList"))visit();
if(document.getElementById("exList"))setInterval(help,1500);
(window.__shlQ||[]).splice(0).forEach(on);window.__shlQ=null;
})();
