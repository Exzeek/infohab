/* 👣 Зведення кроків: читає kr/<місяць>/<сторінка>/<крок>/<позначка> (пише site/kroky.js, там і опис позначок).
   На копії сайту показує заходи з цього браузера (kr-log); /kroky/#pryklad — вигадані числа, щоб побачити вигляд. */
(function(){
"use strict";
var $=function(s){return document.querySelector(s)},HOST=/(^|\.)urokinfo\.com\.ua$/.test(location.hostname),DEM=location.hash==="#pryklad",G="",M="",D={},CAT={},NAMES={},LIM=20;
var MN=["січень","лютий","березень","квітень","травень","червень","липень","серпень","вересень","жовтень","листопад","грудень"],
 NM={kosmos:"Космодиспетчер",ferma:"Цифрова ферма",fortetsia:"Кібер-фортеця",rybalka:"Рибалка",fririder:"Фрірайдер",atelie:"Ательє героя",infodvobii:"Інфо-двобій",infobytva:"Інфо-битва","bah-dnia":"Баг дня",stezhka:"Стежка Піксика",barvynka:"Барвинка","prostir-3d":"Простір 3D",hramaisternia:"ГраМайстерня",rozmalovky:"Розмальовки",matematyka:"Математика",chytannia:"Читання"},
 GAMES=/^(kosmos|ferma|fortetsia|rybalka|fririder|atelie|infodvobii|infobytva|bah-dnia|stezhka|matematyka|chytannia)$/,
 BTN={pidk:"💡 Підказка",prop:"⏭ Пропустити",zdat:"✅ Здати / завершити",vchy:"📤 Учителю",znov:"↺ Спочатку",ryuk:"🎒 Рюкзак",dali:"Далі →",zvuk:"🔊 Звук",povn:"⛶ Повний екран"},
 TM=["","до 30 с","30 с – 1 хв","1–2 хв","2–4 хв","4–8 хв","понад 8 хв"];
function esc(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function pl(n,a){var m=n%10,h=n%100;return n+" "+a[m===1&&h!==11?0:m>=2&&m<=4&&(h<12||h>14)?1:2]}
function pct(x,n){return n?Math.round(100*Math.min(1,x/n)):0}
/* ---------- адреса й назва сторінки ---------- */
function info(k){var a=k.split("~"),t=a[1]||"",tail=a[a.length-1],dir="/"+a.slice(1,-1).join("/")+"/",u=dir,g=t==="a"?"l":GAMES.test(t)?"g":"e",x="";
 if(tail){if(t==="a")u=dir+tail+".html";else if(t==="seredovyshcha"||t==="barvynka")u=dir+"?set="+tail;else if(t==="stezhka"){u=dir+"?den="+tail.slice(1);x="день "+tail.slice(1)}else if(/^k\d+$/.test(tail)){u=dir+"?k="+tail.slice(1);x=tail.slice(1)+" клас"}}
 var c=CAT[u]||CAT[dir],n=NM[t]||c&&c.ti||(t==="a"?"Урок":decodeURIComponent(a[2]||t||"Сторінка"));
 if(c&&t==="a")x=c.k?c.k+" клас":"";else if(CAT[u]&&g==="e"&&tail)x=String(CAT[u].l||"").replace(/⭐/g,"").trim()||"набір "+tail;else if(tail&&!x)x="набір "+tail;
 return{k:k,t:t,u:u,g:g,n:n,x:x,tail:tail}}
function full(p){return p.n+(p.x?" · "+p.x:"")}
/* ---------- назва кроку ---------- */
function step(p,s){var m=/^([a-z]+)([\d_]*)$/.exec(s)||[],c=m[1],i=(m[2]||"").replace(/_/g,"."),own=(NAMES[p.k]||{})[s];
 var w=s==="f"?(p.g==="l"?"Завершити й отримати оцінку":"Здати роботу"):s==="w"?"Розминка":s==="c"?"Картки":s==="menu"?"Між рівнями, у меню":s==="free"?"Вільна гра":s==="chas"?"Друк на час: 1, 3 чи 5 хвилин":s==="vybir"?"Вибір теми й героя":s==="bii"?"Бій":s==="vezha"?"Вежа":s==="svoia"?"Своя траса":s==="vilno"?"Вільний одяг":s==="day"?"Замовлення дня":
  p.t==="fririder"?(c==="b"?"Ловець багів, траса ":"Траса ")+i:p.t==="atelie"?"Місія "+i:p.t==="ferma"?"Місія "+i:p.t==="fortetsia"?"Етап "+i:p.t==="rybalka"?"Рибка "+i:
  c==="v"?"Вправа "+i:c==="m"?"Місія, крок "+i:c==="z"?(p.t==="stezhka"?"Справа ":"Зупинка ")+i:c==="k"?"Квест "+i:c==="l"?"Лабораторія, крок "+i:c==="p"?"Пункт "+i:c==="r"?"Рівень "+i:"Завдання "+(i||s);
 return{w:w,q:own||""}}
var ORD={w:1,c:2,vybir:3,v:4,k:5,m:6,l:7,z:8,s:9,p:10,r:11,t:12,b:13,bii:14,vezha:15,free:90,vilno:90,day:91,svoia:91,menu:95,f:99};
function ord(s){var m=/^([a-z]+)([\d_]*)$/.exec(s)||[],n=(m[2]||"0").split("_");return(ORD[s]||ORD[m[1]]||50)*1e6+(+n[0]||0)*1e3+(+n[1]||0)}
/* ---------- числа ---------- */
function merge(){var o={};(M?[M]:Object.keys(D)).forEach(function(m){var r=D[m]||{};Object.keys(r).forEach(function(k){var g=o[k]=o[k]||{};Object.keys(r[k]||{}).forEach(function(s){var z=g[s]=g[s]||{};Object.keys(r[k][s]||{}).forEach(function(x){z[x]=(z[x]||0)+(+r[k][s][x]||0)})})})});return o}
function pages(){var o=merge();return Object.keys(o).filter(function(k){return k!==UP}).map(function(k){var p=info(k),r=o[k],z=r["0"]||{},S=Object.keys(r).filter(function(s){return s!=="0"}).sort(function(a,b){return ord(a)-ord(b)}).map(function(s){var q=r[s],v=q.v||0,x=Math.max(0,(q.x||0)-(q.r||0)),d=Math.min(v,q.d||0),n=step(p,s);
   return{s:s,w:n.w,q:n.q,v:v,d:d,x:Math.min(x,v-d>0?v-d:0),sk:q.s||0,h:q.h||0,e:q.e||0,t:med(q)}});
  p.v=z.v||0;p.d=Math.min(p.v,z.d||0);p.z=z;p.S=S;var L=S.filter(function(q){return q.x&&q.s!=="menu"}).sort(function(a,b){return b.x-a.x||b.x/b.v-a.x/a.v});p.bad=L[0]||null;return p}).filter(function(p){return p.v&&(!G||p.g===G)})}
/* середній час: у який проміжок потрапляє половина тих, хто пройшов */
function med(q){var n=0,i,s=0;for(i=1;i<7;i++)n+=q["t"+i]||0;if(!n)return"";for(i=1;i<7;i++){s+=q["t"+i]||0;if(s*2>=n)return TM[i]}}
function track(q,all){var rest=Math.max(0,q.v-q.d-q.x),p=function(n,c){return n?'<i class="'+c+'" style="flex:'+n+'"></i>':""};return'<div class="tk"'+(all?' style="width:'+Math.max(12,Math.round(100*Math.min(1,q.v/all)))+'%"':"")+' role="img" aria-label="пройшли '+q.d+", пішли тут "+q.x+", пішли далі без цього кроку "+rest+'">'+p(q.d,"a")+p(q.x,"b")+p(rest,"c")+"</div>"}
var LEG='<div class="lg"><span><i style="background:var(--ok)"></i>пройшли</span><span><i style="background:var(--out)"></i>пішли тут</span><span><i style="background:var(--rest)"></i>не доробили, але лишилися</span></div>';

function body(p){var h="",mx=p.bad&&p.bad.s;
 if(p.S.length){h+=LEG+p.S.map(function(q){var e=[];if(q.t)e.push("час: "+q.t);if(q.e)e.push("3+ помилки: "+q.e);if(q.h)e.push("підказка: "+q.h);if(q.sk)e.push("пропустили: "+q.sk);
   return'<div class="st'+(q.s===mx?" w":"")+'"><div class="r1"><b>'+(q.s===mx?"⚠️ ":"")+esc(q.w)+"</b><strong>"+q.d+" з "+q.v+"</strong></div>"+(q.q?'<div class="sm">'+esc(q.q)+"</div>":"")+track(q,p.v)+'<div class="sm">'+(q.x?"<b>Пішли тут: "+q.x+" ("+pct(q.x,q.v)+"%).</b> ":"")+esc(e.join(" · "))+"</div></div>"}).join("")}
 else h+='<p class="mut">Тут немає послідовних завдань, тож видно лише час і кнопки.</p>';
 h+="<h3>Скільки працювали</h3><ul class=\"ch\">"+[1,3,5,10,20].map(function(m){return"<li>від "+m+" хв: <b>"+pct(p.z["m"+m]||0,p.v)+"%</b></li>"}).join("")+"</ul>";
 var B=Object.keys(BTN).filter(function(b){return p.z["b"+b]}).sort(function(a,b){return p.z["b"+b]-p.z["b"+a]});
 if(B.length)h+="<h3>Що натискали</h3><ul class=\"ch\">"+B.map(function(b){return"<li>"+BTN[b]+": <b>"+pct(p.z["b"+b],p.v)+"%</b></li>"}).join("")+"</ul>";
 return h+'<p style="margin-top:14px"><a href="'+esc(p.u)+'">Відкрити сторінку →</a></p>'}

/* ---------- вдалі уроки за тиждень: пише site/urokiv.js у «сторінку» ~pult~urok ---------- */
var UP="~pult~urok";
function weeks(){var o={};Object.keys(D).forEach(function(m){var r=(D[m]||{})[UP]||{};Object.keys(r).forEach(function(w){if(!/^\d{4}-w\d\d$/.test(w))return;var z=o[w]=o[w]||{w:w,v:0,m3:0,d:0};["v","m3","d"].forEach(function(k){z[k]+=+r[w][k]||0})})});return Object.keys(o).sort().reverse().map(function(w){return o[w]})}
function monday(w){var y=+w.slice(0,4),n=+w.slice(6),d=new Date(y,0,4);d.setDate(d.getDate()-(d.getDay()+6)%7+(n-1)*7);return d}
function span(w){var a=monday(w),b=new Date(a);b.setDate(b.getDate()+6);var f=function(d,o){return d.toLocaleDateString("uk-UA",o||{day:"numeric",month:"long"})};return(a.getMonth()===b.getMonth()?a.getDate():f(a))+" – "+f(b)}
function lessons(){var W=weeks(),t=new Date(),now=W.filter(function(x){var a=monday(x.w);return t>=a&&t-a<7*864e5})[0]||{v:0,m3:0,d:0};
 return'<div class="box" id="uroky"><h2>Вдалі уроки за тиждень</h2><p class="mut">Урок у Пульті вдався, якщо приєдналися троє учнів чи більше й результати прийшли хоча б від половини з них.</p><div class="kp"><div><b>'+now.d+"</b><span>вдалих цього тижня</span></div><div><b>"+now.m3+"</b><span>де було троє учнів і більше</span></div><div><b>"+now.v+"</b><span>почали в Пульті</span></div></div>"+
  (W.length?'<h3>За тижнями</h3><ul class="ch" style="display:block">'+W.slice(0,8).map(function(x){return'<li style="margin:6px 0"><div class="r1"><span>'+span(x.w)+"</span><strong>"+pl(x.d,["вдалий","вдалі","вдалих"])+" з "+x.v+"</strong></div></li>"}).join("")+"</ul>":"")+"</div>"}
function draw(){document.querySelectorAll("[data-g]").forEach(function(b){b.setAttribute("aria-pressed",b.dataset.g===G)});
 var L=pages().sort(function(a,b){return b.v-a.v}),h=DEM?'<div class="box dem"><b>Приклад із вигаданими числами.</b> Так виглядатиме зведення, коли попрацюють учні.</div>':!HOST?'<div class="box dem"><b>Пробна копія.</b> Тут лише ваші власні заходи з цього браузера.</div>':"";
 if(!G)h+=lessons();
 if(!L.length){$("#out").innerHTML=h+'<div class="box"><h2>Ще немає даних</h2><p class="mut">Числа з\'являться, щойно учні відкриють урок, середовище чи гру за цей час.</p></div>';return}
 var W=L.filter(function(p){return p.S.length}),v=0,vs=0,d=0,x=0;L.forEach(function(p){v+=p.v});W.forEach(function(p){vs+=p.v;d+=p.d;p.S.forEach(function(q){if(q.s!=="menu")x+=q.x})});
 h+='<div class="box kp"><div><b>'+v+"</b><span>"+pl(v,["захід","заходи","заходів"]).replace(/^\d+ /,"")+" учнів</span></div><div><b>"+pct(d,vs)+"%</b><span>дійшли до кінця</span></div><div><b>"+pct(x,vs)+"%</b><span>пішли посеред завдання</span></div></div>";
 var T=[];W.forEach(function(p){p.S.forEach(function(q){if(q.x&&q.s!=="menu")T.push({p:p,q:q})})});var few=false,F=T.filter(function(t){return t.q.v>=10});if(!F.length){F=T;few=T.length>0}
 F.sort(function(a,b){return b.q.x-a.q.x||pct(b.q.x,b.q.v)-pct(a.q.x,a.q.v)});
 h+='<div class="box"><h2>Де кидають найчастіше</h2>'+(F.length?'<p class="mut">'+(few?"Поки мало заходів, висновки робити рано.":"Кроки, які бачили щонайменше 10 разів.")+'</p><ol class="tp">'+F.slice(0,10).map(function(t){return'<li><div class="r1"><b>'+esc(t.q.w)+"</b><strong>"+t.q.x+" з "+t.q.v+" · "+pct(t.q.x,t.q.v)+'%</strong></div><div class="sm"><a href="#" data-o="'+esc(t.p.k)+'">'+esc(full(t.p))+"</a></div>"+track(t.q)+"</li>"}).join("")+"</ol>"+LEG:'<p class="mut">Поки ніхто не пішов посеред завдання.</p>')+"</div>";
 h+='<h2 style="margin-top:24px">Усі сторінки</h2><p class="mut">Торкніться, щоб побачити кожен крок.</p>'+L.slice(0,LIM).map(function(p){return'<details class="pg" data-k="'+esc(p.k)+'"><summary><b>'+esc(full(p))+'</b><div class="sm">'+pl(p.v,["захід","заходи","заходів"])+(p.S.length?" · до кінця "+pct(p.d,p.v)+"%":" · від 5 хв працювали "+pct(p.z.m5||0,p.v)+"%")+(p.bad?"<br>Найбільше пішли: "+esc(p.bad.w)+" ("+p.bad.x+")":"")+'</div></summary><div class="in"></div></details>'}).join("");
 if(L.length>LIM)h+='<div class="bar"><button id="more">Показати ще '+Math.min(20,L.length-LIM)+"</button></div>";
 $("#out").innerHTML=h;var by={};L.forEach(function(p){by[p.k]=p});
 document.querySelectorAll("details.pg").forEach(function(e){e.addEventListener("toggle",function(){if(!e.open)return;var p=by[e.dataset.k],i=e.querySelector(".in");i.innerHTML=body(p);names(p).then(function(n){if(!n)return;p.S.forEach(function(q){q.q=n[q.s]||q.q});if(e.open)i.innerHTML=body(p)})})});
 document.querySelectorAll("[data-o]").forEach(function(a){a.onclick=function(e){e.preventDefault();var f=function(){return[].filter.call(document.querySelectorAll("details.pg"),function(d){return d.dataset.k===a.dataset.o})[0]},d=f();if(!d){LIM=1e4;draw();d=f()}if(d){d.open=true;d.scrollIntoView({block:"start",behavior:matchMedia("(prefers-reduced-motion:reduce)").matches?"auto":"smooth"})}}});
 var mo=$("#more");if(mo)mo.onclick=function(){LIM+=20;draw()}}

/* питання вправ беремо із самої сторінки уроку: window.L (5–11 класи), window.G (острови), window.P (практичні) */
function plain(t){var d=document.createElement("template");d.innerHTML=String(t||"");t=(d.content.textContent||"").replace(/\s+/g," ").trim();return t.length>110?t.slice(0,107).replace(/\s+\S*$/,"")+"…":t}
function names(p){if(p.g!=="l"||NAMES[p.k])return Promise.resolve(NAMES[p.k]);
 return fetch(p.u).then(function(r){return r.ok?r.text():""}).then(function(t){var o=NAMES[p.k]={},re=/<script(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/g,m;
  while((m=re.exec(t))){if(!/window\.(L|G|P)\s*=\s*\{/.test(m[1]))continue;var w={};try{new Function("window",m[1].replace(/window\.AUD[\s\S]*$/,""))(w)}catch(e){}
   var L=w.L||{};(L.ex||[]).forEach(function(x,i){o["v"+(i+1)]=plain(x.q)});((L.mission||{}).stages||[]).forEach(function(x,i){o["m"+(i+1)]=plain(x.title||x.t||x.name||x.q)});((w.G||{}).stages||[]).forEach(function(x,i){o["z"+(i+1)]=plain(x.name)});((w.P||{}).tasks||[]).forEach(function(x,i){o["z"+(i+1)]=plain(x.title||x.t||x.q||x.say)})}
  return o},function(){return null})}

function months(){$("#mo").innerHTML='<option value="">За весь час</option>'+Object.keys(D).sort().reverse().map(function(m){return'<option value="'+m+'">'+MN[+m.slice(5)-1]+" "+m.slice(0,4)+"</option>"}).join("")}
function demo(){function run(v,S,b){var o={"0":Object.assign({v:v},b)},n=v;S.forEach(function(q){var x=Math.round(n*q[1]),d=Math.round((n-x)*(q[2]||1));o[q[0]]={v:n,x:x+Math.round(n*.04),r:Math.round(n*.04),d:d,e:q[3]||0,h:q[4]||0,s:q[5]||0};o[q[0]]["t"+(q[6]||3)]=d;n-=x});o["0"].d=n;return o}
 var m={};m["~a~12KHdEtH8MmaYzqGG2QhgG~"]=run(84,[["w",.06,1,2,0,0,3],["c",.02,.4],["v1",.02],["v2",.03,1,6,9],["v3",.05,1,11,14],["v4",.21,.95,31,22,6,5],["v5",.04],["v6",.02],["v7",.03],["v8",.02],["v9",.06,1,9],["v10",.02],["m1",.08,1,4,0,0,4],["m2",.05],["m3",.04],["m4",.03],["f",.12]],{m1:80,m3:71,m5:62,m10:49,m20:22,bpidk:38,bdali:70,bprop:9,bzdat:33,bvchy:29,bryuk:6});
 m["~seredovyshcha~tablytsi~liga"]=run(57,[["s1",.07],["s2",.05],["s3",.26,1,0,0,7,5],["s4",.06],["s5",.03],["f",.09]],{m1:50,m3:41,m5:36,m10:20,m20:7,bprop:12,bzdat:24,bryuk:11,bzvuk:4});
 m["~kosmos~k5"]=run(66,[["r1",.05],["r2",.06],["r3",.08],["r4",.24,1,19,0,0,5],["r5",.05],["r6",.1],["menu",.2,0]],{m1:63,m3:58,m5:47,m10:31,m20:12,bznov:28});
 m["~a~Uwp87XtSAtqkAf14gCRYmR~t04"]=run(38,[["z1",.05],["z2",.11],["z3",.03],["z4",.06]],{m1:37,m3:34,m5:30,m10:21,m20:3,bzvuk:30,bpidk:8});
 m["~barvynka~"]={"0":{v:92,m1:81,m3:70,m5:61,m10:44,m20:21,d:33,bryuk:35,bzvuk:3}};var t=new Date(),q={},wk=function(n){var d=new Date(t);d.setDate(d.getDate()-7*n);d.setDate(d.getDate()+3-(d.getDay()+6)%7);var y=d.getFullYear(),f=new Date(y,0,4);f.setDate(f.getDate()+3-(f.getDay()+6)%7);return y+"-w"+("0"+(1+Math.round((d-f)/6048e5))).slice(-2)};
 [[9,7,6],[14,11,9],[6,4,3]].forEach(function(a,i){q[wk(i)]={v:a[0],m3:a[1],d:a[2]}});m[UP]=q;return{"2026-12":m}}
document.querySelectorAll("[data-g]").forEach(function(b){b.onclick=function(){G=b.dataset.g;LIM=20;draw()}});$("#mo").onchange=function(){M=this.value;draw()};addEventListener("hashchange",function(){location.reload()});
function load(){if(DEM)return Promise.resolve(demo());if(!HOST){try{return Promise.resolve(JSON.parse(localStorage.getItem("kr-log")||"{}"))}catch(e){return Promise.resolve({})}}return LIVE.api("kr")}
function start(){fetch("/site/catalog.json").then(function(r){return r.json()}).then(function(c){c.forEach(function(x){var u=String(x.u||""),b=u.split(/[?#]/)[0];if(u&&!CAT[u])CAT[u]=x;if(b&&!CAT[b])CAT[b]=x})},function(){}).then(load).then(function(d){D=d||{};months();draw()},function(e){var no=e&&(e.status===401||e.status===403);
 $("#out").innerHTML='<div class="box"><h2>'+(no?"Лічильник ще не ввімкнено":"Не вдалося завантажити")+"</h2><p>"+(no?"Вставте оновлені правила бази в консоль Firebase: Realtime Database → Rules → увесь текст файлу tools/firebase-rules/database.rules.json → Publish.":"Перевірте інтернет і оновіть сторінку.")+"</p></div>"})}
if(document.readyState==="complete")start();else addEventListener("load",start);
})();
