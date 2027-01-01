/* Живий урок: учні приєднуються за 5-значним кодом, учитель бачить прогрес на /pult/.
   Firebase Realtime Database через REST (без SDK), анонімний вхід. */
(function(){
if(window.LIVE)return;
var KEY="AIzaSyCorRSiv8wEi9JKJ-Yh36Mg3enDv-DuKK8",DB="https://urokinfo-fb77b-default-rtdb.europe-west1.firebasedatabase.app/";
function ls(k,v){try{if(v===undefined)return JSON.parse(localStorage.getItem(k)||"null");if(v===null)localStorage.removeItem(k);else localStorage.setItem(k,JSON.stringify(v))}catch(e){return null}}
var pending=null;
function token(){
  var a=ls("fb-auth");
  if(a&&a.exp>Date.now()+60000)return Promise.resolve(a);
  if(pending)return pending;
  var p=a&&a.rt?
    fetch("https://securetoken.googleapis.com/v1/token?key="+KEY,{method:"POST",headers:{"Content-Type":"application/x-www-form-urlencoded"},body:"grant_type=refresh_token&refresh_token="+encodeURIComponent(a.rt)})
      .then(function(r){if(r.ok)return r.json().then(function(j){return{t:j.id_token,rt:j.refresh_token,uid:j.user_id,exp:Date.now()+(+j.expires_in)*1000}});
        /* новий вхід лише коли сервер каже, що старий недійсний: інакше збій мережі міняв uid, і вчительський пристрій переставав бути вчительським */
        return r.json().catch(function(){return{}}).then(function(j){var m=String(j.error&&j.error.message||"");
          if(/^(TOKEN_EXPIRED|USER_NOT_FOUND|USER_DISABLED|INVALID_REFRESH_TOKEN|MISSING_REFRESH_TOKEN)/.test(m)){ls("fb-auth",null);return signup()}
          throw new Error("auth "+r.status)})})
    :signup();
  pending=p.then(function(x){ls("fb-auth",x);pending=null;return x},function(e){pending=null;throw e});
  return pending;
}
function signup(){return fetch("https://identitytoolkit.googleapis.com/v1/accounts:signUp?key="+KEY,{method:"POST",headers:{"Content-Type":"application/json"},body:'{"returnSecureToken":true}'})
  .then(function(r){if(!r.ok)throw new Error("auth "+r.status);return r.json()}).then(function(j){return{t:j.idToken,rt:j.refreshToken,uid:j.localId,exp:Date.now()+(+j.expiresIn)*1000}})}
function api(path,method,body){return token().then(function(a){
  var i=path.indexOf("?");/* «шлях?shallow=true» — параметри запиту */
  return fetch((i<0?DB+path+".json?auth=":DB+path.slice(0,i)+".json"+path.slice(i)+"&auth=")+a.t,{method:method||"GET",body:body===undefined?undefined:JSON.stringify(body)}).then(function(r){
    if(!r.ok){var e=new Error("db "+r.status);e.status=r.status;throw e}return r.status===204?null:r.json()})})}
function stream(path,cb){var es=null,stop=false;
  function open(){token().then(function(a){if(stop)return;es=new EventSource(DB+path+".json?auth="+a.t);
    var h=function(ev){try{var d=JSON.parse(ev.data);cb(ev.type,d.path,d.data)}catch(e){}};
    es.addEventListener("put",h);es.addEventListener("patch",h);
    es.addEventListener("auth_revoked",function(){es.close();ls("fb-auth",Object.assign(ls("fb-auth")||{},{exp:0}));open()});
    es.addEventListener("cancel",function(){cb("cancel")});
    es.onerror=function(){};})}
  open();return{close:function(){stop=true;if(es)es.close()}}}
/* ---------- учень ---------- */
var last="",lastT=0,timer=null,extra={};
/* урок, який учитель завершив, лишається в пам'яті з позначкою end: смужка це покаже, але чужим іменем наступний учень уже не підпишеться */
function me(){var L=ls("live");return L&&!L.end?L:null}
function over(L){L=L||ls("live");if(L&&!L.end){L.end=Date.now();ls("live",L)}}
function page(){var t=document.title.split(" — ")[0].split(" | ")[0];return t.slice(0,80)}
function norm(u){try{var x=new URL(u,location.origin);x.searchParams.delete("povtor");return x.pathname.replace(/\/?$/,"/")+x.search}catch(e){return u}}
function taskIdx(m){var T=(m&&m.tasks)||[],here=norm(location.href),hp=location.pathname.replace(/\/?$/,"/"),i;
  for(i=0;i<T.length;i++)if(T[i].url&&norm(T[i].url)===here)return i;
  for(i=0;i<T.length;i++)if(T[i].url&&norm(T[i].url).split("?")[0]===hp&&!/\?/.test(norm(T[i].url)))return i;return -1}
var META=null,TI=-1,DATA=null;
/* відповідь: ok — учитель уже має результат, net — немає зв'язку, результат чекає на пристрої, end — урок завершено */
function send(force){var L=me();if(!L)return Promise.resolve("end");try{if(window.top!==window&&window.top.LIVE)return Promise.resolve("ok")}catch(e){}if(META&&META.hw&&META.due&&Date.now()>META.due){badge("⏰ Термін домашнього минув");return Promise.resolve("end")}
  var d=Object.assign({n:L.name,pg:page(),u:location.pathname+location.search},extra);
  /* контрольну здано, учень тренується: оцінку в Пульті не чіпаємо */if(TI>=0&&window.OTS&&OTS.mute)d.ti=TI;else if(TI>=0){d["r/"+TI]={v:1,d:extra.d==null?null:extra.d,t:extra.t==null?null:extra.t,g:extra.g==null?null:extra.g,e:extra.e==null?null:extra.e,x:extra.x||null,w:extra.w||null,gp:extra.gp==null?null:extra.gp};d.ti=TI}else d.ti=-1;
  if(!(META&&META.hw)){d.idl=idle();d.h=null}
  DATA=Object.assign({},d);var sig=JSON.stringify(d);if(!force&&sig===last&&Date.now()-lastT<45000)return Promise.resolve("ok");last=sig;lastT=Date.now();
  return post(L,d)}
/* 📶 недослане: те, що не дійшло через обрив зв'язку, лежить у localStorage «live-out» і йде на сервер, щойно зв'язок повернеться,
   навіть коли сторінку закрили. Запис тримає вхід того учня, чий це результат: за одним комп'ютером можуть працювати двоє. */
var OK="ok",NET="net",END="end";
function outs(v){if(v===undefined)return(ls("live-out")||[]).filter(function(x){return Date.now()-x.at<8*864e5});ls("live-out",v.length?v:null)}
function stash(L,a,d){if(!a||!a.uid)return;var O=outs(),o=O.filter(function(x){return x.c===L.code&&x.a.uid===a.uid})[0];
  if(!o){o={c:L.code,a:{uid:a.uid,rt:a.rt},d:{}};O.push(o)}o.at=Date.now();Object.keys(d).forEach(function(k){if(!/^(ts|idl|h|pg|u)$/.test(k))o.d[k]=d[k]});outs(O.slice(-6));return o}
function unstash(c,uid,at){outs(outs().filter(function(x){return!(x.c===c&&x.a.uid===uid&&(!at||x.at<=at))}))}
function wait(p,ms){return Promise.race([p,new Promise(function(_,n){setTimeout(function(){n(new Error("slow"))},ms)})])}
function post(L,d){var a0=ls("fb-auth"),got=Object.keys(d).some(function(k){return/^r\//.test(k)&&d[k]&&d[k].g})||d.g;if(got)stash(L,a0,d);
  var old=a0&&outs().filter(function(x){return x.c===L.code&&x.a.uid===a0.uid})[0],b=Object.assign({},old&&old.d,d,{ts:{".sv":"timestamp"}}),at=Date.now();
  return wait(token().then(function(a){return api("s/"+L.code+"/st/"+a.uid,"PATCH",b).then(function(){unstash(L.code,a.uid,at);return OK})}),15000).catch(function(e){
    if(e.status===401||e.status===403){if(a0)unstash(L.code,a0.uid);badge(META&&META.hw?"⏰ Термін домашнього минув":"⛔ Урок завершено");return END}
    last="";stash(L,a0,d);return NET})}
/* вхід учня, чий це запис: чинний, якщо він той самий, інакше оновлюємо його ключ */
function authOf(a){var c=ls("fb-auth");if(c&&c.uid===a.uid)return token();
  return fetch("https://securetoken.googleapis.com/v1/token?key="+KEY,{method:"POST",headers:{"Content-Type":"application/x-www-form-urlencoded"},body:"grant_type=refresh_token&refresh_token="+encodeURIComponent(a.rt)}).then(function(r){if(!r.ok){var e=new Error("auth");if(r.status<500)e.status=401;throw e}return r.json()}).then(function(j){return{t:j.id_token,uid:j.user_id}})}
var flushing=null;
function flush(){if(flushing)return flushing;var O=outs();if(!O.length)return Promise.resolve();
  return flushing=O.reduce(function(p,o){return p.then(function(){var g=Object.keys(o.d).some(function(k){return o.d[k]&&o.d[k].g})||o.d.g,at=o.at;
    return wait(authOf(o.a).then(function(a){return fetch(DB+"s/"+o.c+"/st/"+a.uid+".json?auth="+a.t,{method:"PATCH",body:JSON.stringify(Object.assign({},o.d,{ts:{".sv":"timestamp"}}))})}).then(function(r){if(!r.ok){var e=new Error("db");e.status=r.status;throw e}
      unstash(o.c,o.a.uid,at);if(g)tell("✅ Зв'язок повернувся: оцінку надіслано вчителю (урок "+o.c+")")}),15000)
    .catch(function(e){if(e.status===401||e.status===403){unstash(o.c,o.a.uid,at);if(g)tell("Урок "+o.c+" уже завершено, оцінка не дійшла. Покажи вчителю картку результату.",1)}})})},Promise.resolve()).then(function(){flushing=null},function(){flushing=null})}
function tell(t,w){if(document.body&&window.top===window)toast(t,w)}
addEventListener("online",function(){last="";flush()});
setInterval(function(){if(navigator.onLine!==false&&outs().length)flush()},15000);
function report(o){extra=Object.assign(extra,o||{});if(!me())return;clearTimeout(timer);timer=setTimeout(function(){timer=null;send()},800)}
/* сторінку закрили, поки результат ще чекав відправлення */
addEventListener("pagehide",function(){if(!timer||!me())return;clearTimeout(timer);timer=null;var L=me();last="";send(true);stash(L,ls("fb-auth"),DATA||{})});
function join(code,name){code=String(code).replace(/\D/g,"");name=String(name||"").trim().slice(0,40);
  if(/^\d{3,4}$/.test(code))return Promise.reject(new Error(code+" — це код теми. Щоб оцінка дійшла, потрібен код із 5 цифр, який учитель показує на екрані."));
  if(!/^\d{5}$/.test(code))return Promise.reject(new Error("Код від учителя має 5 цифр."));
  if(name.length<2)return Promise.reject(new Error("Впиши ім'я й першу літеру прізвища"));
  return api("s/"+code+"/meta").then(function(m){
    if(!m)throw new Error("Урок "+code+" не знайдено. Перевір код.");
    if(!m.open)throw new Error("Учитель закрив вхід на цей урок.");if(m.hw&&m.due&&Date.now()>m.due)throw new Error("Термін здачі цього домашнього завдання минув.");
    return wait(flush(),5000).catch(function(){}).then(function(){return seat(code,name)}).then(function(known){
      ls("live",{code:code,name:name,at:Date.now()});return token().then(function(a){seat(code,name,a);
        /* той самий учень повернувся на урок: зроблене не стираємо */
        var d={n:name,pg:page(),u:location.pathname,ts:{".sv":"timestamp"}};
        return known?api("s/"+code+"/st/"+a.uid,"PATCH",Object.assign(d,{off:null})):api("s/"+code+"/st/"+a.uid,"PUT",Object.assign(d,{j:{".sv":"timestamp"}}))})}).then(function(){return m})});
}
/* кожен учень цього уроку на спільному комп'ютері має свій запис у Пульті: без цього другий стирав би результат першого.
   live-ids: {c:код, m:{ім'я: вхід}}. Пристрій учителя (є Пульт) вхід не міняє: інакше він утратив би свій урок. */
function nk(n){return String(n||"").toLowerCase().replace(/[^a-zа-яґєії0-9]/g,"")}
function seat(code,name,a){var I=ls("live-ids"),k=nk(name);if(!I||I.c!==code)I={c:code,m:{}};
  if(a){I.m[k]=a;ls("live-ids",I);return}
  var was=I.m[k],c=ls("fb-auth");if(was){if(!c||c.uid!==was.uid)ls("fb-auth",was);return true}
  if(Object.keys(I.m).length&&!ls("pult")&&!(ls("pult-hist")||[]).length){ls("fb-auth",null);return token().then(function(){return false},function(e){ls("fb-auth",c);throw e})}return false}
function leave(){var L=me();ls("live",null);var b=document.getElementById("liveB");if(b)b.remove();
  if(L)token().then(function(a){return api("s/"+L.code+"/st/"+a.uid+"/off","PUT",true)}).catch(function(){})}
/* 🖥 «Екрани класу» й пауза «Увага» (site/ekran.js) вантажаться лише тоді, коли вчитель ними користується */
var EKM=null,FULL=/^\/(barvynka|stezhka)\//.test(location.pathname);/* застосунок на весь екран: смужка згортається сама й на планшеті */
function ekr(m){if(window.top!==window||!me()||/^\/pult\//.test(location.pathname))return;if(window.EKR)return EKR.meta(m);
  EKM=m;if(!m||m.hw||!(m.sc||m.pz)||document.getElementById("ekrJs"))return;
  var s=document.createElement("script");s.id="ekrJs";s.src="/site/ekran.js";s.onload=function(){try{EKR.meta(EKM)}catch(e){}};s.onerror=function(){s.remove()};(document.head||document.documentElement).appendChild(s)}
/* «без дій»: скільки хвилин учень не торкався сторінки; «не на сторінці»: вкладку сховано довше 3 секунд (перехід між сторінками не рахуємо) */
var ACT=Date.now(),hT=null;
["pointerdown","keydown","wheel","touchstart","input"].forEach(function(k){addEventListener(k,function(){ACT=Date.now()},{capture:true,passive:true})});
function idle(){var i=Math.floor((Date.now()-ACT)/60000);return i>=5?i:null}
function hid(){clearTimeout(hT);if(!document.hidden||!me()||!META||META.hw)return;hT=setTimeout(function(){var L=me();if(!document.hidden||!L)return;token().then(function(a){return api("s/"+L.code+"/st/"+a.uid,"PATCH",{h:{".sv":"timestamp"}})}).catch(function(){})},3000)}
/* mk — місто класу: рядок із самих чисел від учителя (misto/klas.js), запам'ятовуємо для сторінки міста */
/* режим оцінки, який вибрав учитель (site/rezhym.js): запам'ятовуємо ще на сторінці завдань, щоб урок відкрився вже в ньому */
function rezh(code,m){var r=[];((m&&m.tasks)||[]).forEach(function(t){if(t&&t.url&&/^[nzkb]$/.test(t.rm||""))r.push([norm(t.url),t.rm,t.tm?1:0,t.rv||m.hw&&m.due&&Date.now()>m.due?1:0])});var o=r.length?{c:String(code),r:r}:null;if(JSON.stringify(ls("live-rm"))!==JSON.stringify(o))ls("live-rm",o);if(window.OTS&&OTS.live)OTS.live()}
function meta(code){return api("s/"+code+"/meta").then(function(m){try{ekr(m)}catch(e){}try{rezh(code,m)}catch(e){}try{var q=m&&typeof m.mk==="string"&&m.mk.length<200&&/^1~([5-9])~\d{1,2}(-[А-ЯҐЄІЇ])?~[\d.~]+$/.exec(m.mk);if(q)ls("mk-"+q[1],m.mk)}catch(e){}return m})}
function badge(txt,warn,link){var L=me();if(!L||/^\/(pult|klas)\//.test(location.pathname))return;
  if(!document.getElementById("liveCss")){var s=document.createElement("style");s.id="liveCss";s.textContent=
  "#liveB{position:fixed;left:12px;bottom:14px;z-index:9997;display:flex;gap:6px;align-items:center;flex-wrap:wrap;background:#2b8a3e;color:#fff;border-radius:16px;padding:8px 8px 8px 14px;font:800 15px Nunito,system-ui,sans-serif;box-shadow:0 4px 16px #0004;max-width:min(560px,calc(100vw - 24px))}"+
  "#liveB.w{background:#e8590c;animation:lvP 1.2s infinite}@keyframes lvP{50%{box-shadow:0 0 0 8px #e8590c55}}"+
  "#liveB .t{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:330px}#liveB a{color:#fff;background:#ffffff33;border-radius:999px;padding:4px 10px;text-decoration:none;font-size:13px;white-space:nowrap}#liveB a.g{background:#fff;color:#1b1e28}"+
  "#liveN{position:fixed;left:50%;top:16px;transform:translateX(-50%);z-index:100000;width:min(520px,calc(100vw - 24px));background:#fff;color:#1b1e28;border:4px solid #2b8a3e;border-radius:20px;padding:16px 18px;font:16px/1.4 Nunito,system-ui,sans-serif;box-shadow:0 18px 50px #0006;animation:lvIn .35s ease-out}"+
  "#liveN b{display:block;font:900 20px/1.25 Nunito,system-ui,sans-serif}#liveN p{margin:6px 0 12px;font-size:17px;font-weight:700}#liveN .r{display:flex;gap:8px;flex-wrap:wrap}#liveN .r a,#liveN .r button{flex:1;border:0;border-radius:12px;padding:12px;font:800 16px Nunito,system-ui,sans-serif;text-align:center;text-decoration:none;cursor:pointer;background:#eef0f5;color:#1b1e28}#liveN .r a{background:#2b8a3e;color:#fff}"+
  "@media (max-width:640px){#liveB{bottom:76px;right:12px}#liveB .t{max-width:none;white-space:normal}}"+"#liveB .mn{border:0;background:#ffffff33;color:#fff;border-radius:999px;min-width:36px;height:32px;font:900 16px Nunito,system-ui,sans-serif;cursor:pointer;margin-left:auto}#liveB.m{right:auto;padding:6px 6px 6px 12px;border-radius:999px;opacity:.92}#liveB.m .t,#liveB.m a,#liveB.m .ey{display:none}#liveB .ey{border:0;background:#fff;color:#1b5e2b;border-radius:999px;padding:5px 12px;font:800 14px Nunito,system-ui,sans-serif;cursor:pointer;text-align:left}#liveB .ey u{margin-left:6px}#liveB.m .sh{display:inline}#liveB .sh{display:none;white-space:nowrap}"+"@keyframes lvIn{from{transform:translate(-50%,-30px);opacity:0}}";document.head.appendChild(s)}
  var b=document.getElementById("liveB");if(!b){b=document.createElement("div");b.id="liveB";b.setAttribute("role","status");document.body.appendChild(b)}
  b.className=warn?"w":"";b.innerHTML='<span class="t"></span>';b.firstChild.textContent=txt||("🟢 Урок "+L.code+" · "+L.name);
  if(link){var g=document.createElement("a");g.className="g";g.href=link.href;g.textContent=link.txt;b.appendChild(g)}
  var o=document.createElement("a");o.href="#";o.textContent="вийти";o.onclick=function(e){e.preventDefault();if(confirm("Вийти з уроку "+L.code+"?"))leave()};b.appendChild(o);
  var ey=!!(window.EKR&&EKR.on);
  if(ey){var w1=document.createElement("button");w1.type="button";w1.className="ey";w1.textContent=EKR.broken?"👁 Учитель бачить, де ти":"👁 Учитель бачить цю сторінку";w1.title="Що саме бачить учитель?";w1.setAttribute("aria-label",w1.textContent+". Що саме?");var w2=document.createElement("u");w2.textContent="що саме?";w1.appendChild(w2);w1.onclick=function(){EKR.show()};b.appendChild(w1)}
  var tx=txt||"",mm=tx.match(/(\d+\/\d+)/),sh=document.createElement("span");sh.className="sh";sh.textContent=warn?"⚠ Не те завдання":(ey?"👁 ":"")+(mm?"📌 "+mm[1]:"🟢 Урок "+L.code);b.insertBefore(sh,b.firstChild);
  var mn=document.createElement("button");mn.type="button";mn.className="mn";if(warn)mn.style.display="none";b.appendChild(mn);
  /* Барвинка: внизу інструменти, тому смужка лежить угорі аркуша й нічого не стискає */
  function spot(){var w=FULL&&document.getElementById("wrap");if(!w)return;var r=w.getBoundingClientRect();b.style.cssText="left:"+(r.left+8)+"px;top:"+(r.top+(r.width<560?48:8))+"px;bottom:auto;right:auto;max-width:"+Math.min(560,r.width-16)+"px"}
  function mini(){var v=false;try{v=sessionStorage.getItem("liveMin")==="1"}catch(e){}if(warn)v=false;b.classList.toggle("m",v);mn.textContent=v?"▴":"▾";mn.title=v?"Розгорнути":"Згорнути";mn.setAttribute("aria-label",v?"Розгорнути панель уроку":"Згорнути панель уроку");
   spot();if(FULL)return;try{document.body.style.paddingBottom=v?"":(b.offsetHeight+(innerWidth<=640?90:24))+"px"}catch(e){}}
  mn.onclick=function(){var v=!b.classList.contains("m");try{sessionStorage.setItem("liveMin",v?"1":"0")}catch(e){}mini()};
  try{if(sessionStorage.getItem("liveMin")===null&&(innerWidth<=640||FULL)&&!warn){clearTimeout(window.__lvAm);window.__lvAm=setTimeout(function(){try{if(sessionStorage.getItem("liveMin")===null){sessionStorage.setItem("liveMin","1");var x=document.getElementById("liveB");if(x){x.classList.add("m");var q=x.querySelector(".mn");if(q){q.textContent="▴";q.title="Розгорнути"}document.body.style.paddingBottom=""}}}catch(e){}},8000)}}catch(e){}
  mini();if(FULL&&!badge.rs){badge.rs=1;addEventListener("resize",function(){setTimeout(function(){if(document.getElementById("liveB"))drawBadge()},200)})}}
/* велике сповіщення згори: нове / змінене завдання */
var ntm=null;
function notice(title,sub,href,auto){var n=document.getElementById("liveN");if(n)n.remove();clearInterval(ntm);if(!document.body)return;
  n=document.createElement("div");n.id="liveN";n.setAttribute("role","alert");n.innerHTML='<b></b><p></p><div class="r"></div>';
  n.querySelector("b").textContent=title;n.querySelector("p").textContent=sub||"";var r=n.querySelector(".r");
  if(href){var a=document.createElement("a");a.href=href;a.textContent="Перейти до завдання →";r.appendChild(a)}
  var x=document.createElement("button");x.type="button";x.textContent=href?"Пізніше":"Зрозуміло";x.onclick=function(){clearInterval(ntm);n.remove()};r.appendChild(x);
  document.body.appendChild(n);try{navigator.vibrate&&navigator.vibrate([180,80,180])}catch(e){}
  try{var C=window.AudioContext||window.webkitAudioContext,ac=new C(),o=ac.createOscillator(),gn=ac.createGain();o.frequency.value=880;gn.gain.value=.08;o.connect(gn);gn.connect(ac.destination);o.start();o.frequency.setValueAtTime(1175,ac.currentTime+.12);o.stop(ac.currentTime+.28)}catch(e){}
  if(href&&auto){var k=auto;a.textContent="Перейти зараз ("+k+")";ntm=setInterval(function(){k--;if(k<=0){clearInterval(ntm);location.href=href}else a.textContent="Перейти зараз ("+k+")"},1000)}
  else if(!href)setTimeout(function(){if(n.parentNode)n.remove()},6000)}
var cur0=null,n0=null,sig0=null;
function tsig(T){return T.map(function(t){return(t.title||"")+"@"+(t.url||"")}).join("|")}
function drawBadge(){var L=me();if(!L)return;var T=(META&&META.tasks)||[],c=META&&typeof META.cur==="number"?META.cur:-1;
  if(TI>=0){var n=TI+1,nx=n<T.length&&T[n].url?{href:T[n].url,txt:"Далі: "+(n+1)+"/"+T.length+" →"}:{href:"/klas/",txt:"📋 Усі завдання"};
    badge("📌 Завдання "+(TI+1)+"/"+T.length+": "+(T[TI].title||""),false,nx);return}
  var w=T.filter(function(t){return t.url}).length>0;
  /* усе зроблено й учень дивиться місто: не лякаємо попередженням */
  if(w&&/^\/misto\//.test(location.pathname)){var dn=ls("live-done-"+L.code)||{};if(T.every(function(t,i){return!t.url||dn[i]})){badge("🎉 Завдання зроблено",false,{href:"/klas/",txt:"📋 Завдання"});return}}
  if(w){var k=c>=0&&T[c]&&T[c].url?c:0;while(k<T.length&&!T[k].url)k++;
    badge("⚠ Ти не на завданні уроку",true,k<T.length?{href:T[k].url,txt:"Відкрити завдання "+(k+1)+" →"}:{href:"/klas/",txt:"📋 Завдання"})}
  else badge("🟢 Урок "+L.code+" · "+L.name+" · чекай завдання",false,{href:"/klas/",txt:"📋 Завдання"})}
function watchTask(first){var L=me();if(!L||/^\/(pult|klas)\//.test(location.pathname))return;
  meta(L.code).then(function(m){if(!m){META=null;ls("live-meta",null);if(!outs().length){badge("⛔ Урок завершено");over(L)}return}
    /* ім'я з попереднього уроку: за цим комп'ютером уже, мабуть, хтось інший */
    if(!m.hw&&Date.now()-(L.at||0)>2*36e5){ls("live",null);META=null;var ob=document.getElementById("liveB");if(ob)ob.remove();return}
    ls("live-meta",{c:L.code,m:{tasks:m.tasks||null,cur:m.cur,hw:m.hw||null,due:m.due||null}});
    var was=TI;META=m;TI=taskIdx(m);var T=m.tasks||[],c=typeof m.cur==="number"?m.cur:-1,sg=tsig(T);
    drawBadge();if(!first&&TI!==was)send(true);
    if(first){cur0=c;n0=T.length;sig0=sg;
      var ak="arr-"+L.code+"-"+TI;if(TI>=0){try{if(!sessionStorage.getItem(ak)){sessionStorage.setItem(ak,1);notice("📌 Завдання "+(TI+1)+" з "+T.length,T[TI].title+" — виконуй тут, учитель бачить твій прогрес")}}catch(e){}}
      return}
    if(c!==cur0){cur0=c;n0=T.length;sig0=sg;if(c>=0&&T[c]&&T[c].url&&c!==TI){notice("🔔 Учитель відкрив завдання "+(c+1),T[c].title,T[c].url,5)}return}
    if(T.length>n0){var nt=T[T.length-1];n0=T.length;sig0=sg;notice("🆕 Нове завдання "+T.length,nt.title,nt.url||null,0);return}
    if(sg!==sig0){sig0=sg;n0=T.length;notice("✏️ Учитель змінив завдання уроку",TI>=0&&T[TI]?"Ти зараз на завданні "+(TI+1)+": "+T[TI].title:"Відкрий список, щоб побачити нові завдання","/klas/",0)}
  }).catch(function(){})}
/* план уроку з минулого разу: без нього результат, зроблений без зв'язку, не знав би, до якого завдання він належить */
function recall(){var L=me(),q=ls("live-meta");if(L&&q&&q.c===L.code&&!META){META=q.m;TI=taskIdx(q.m)}}
/* ---------- сторінки уроків: читаємо рядок «Надіслати вчителю» ---------- */
function parseRow(r){var f=String(r).split("|");if(f[0]!=="v1"||f.length<15)return null;
  var x=(f[15]||"").trim(),items=x&&x!=="—"?x.split(","):[],d=0;
  items.forEach(function(it){var v=(it.split(":")[1]||"");if(!/н/.test(v))d++});
  var fin=/^завершено/.test(f[14]||""),g=parseInt(f[7],10);
  return{d:items.length?d:null,t:items.length||null,e:parseInt(f[10],10)||0,g:fin&&g>0?g:null,x:x.slice(0,600)}}
var rowFn=null,rowTried=0;
function findRowFn(){if(typeof window.__urow==="function")return window.__urow;var c=[];for(var k in window){try{var f=window[k];if(typeof f==="function"&&f.length<=3&&!/^on|^__/.test(k)){var src=Function.prototype.toString.call(f);if(src.indexOf('"v1"')>-1&&/join\(["']\|["']\)/.test(src))c.push(f)}}catch(e){}}
  for(var i=0;i<c.length;i++){try{var r=c[i]("·","·");if(typeof r==="string"&&r.indexOf("v1|")===0)return c[i]}catch(e){}}return null}
function lessonTick(){if(!rowFn&&rowTried<3){rowTried++;rowFn=findRowFn()}if(!rowFn)return;
  try{var o=parseRow(rowFn("·","·"));if(o){o.w=wrongs();report(o)}}catch(e){}}
function wrongs(){var W=window.__WR||[];if(!W.length)return null;var M={},K=[];W.forEach(function(x){var a=String(x.a||"—").replace(/[|~]/g," ")||"—",k=x.c+"~"+a;if(!M[k]){M[k]=0;K.push(k)}M[k]++});return K.map(function(k){return k+"~"+M[k]}).join("|").slice(0,1200)}
function hookLesson(){if(!/^\/(a|kontrolna)\//.test(location.pathname))return;
  setInterval(function(){if(me()&&!document.hidden)lessonTick()},4000);setTimeout(lessonTick,1500);
}

/* ---------- «Надіслати вчителю»: результат іде в Пульт учителя, а не в Google Форму ----------
   Без коду учень відкриває картку результату. На пристроях, де автор увімкнув свій журнал (?forma=1), лишається стара Google Форма. */
var FKEY="entry.1997531456";
try{var fq=new URLSearchParams(location.search).get("forma");if(fq==="1")ls("uk-forma",1);if(fq==="0")ls("uk-forma",null)}catch(e){}
function formOn(){return !!ls("uk-forma")}
function rowOf(u){try{return new URL(u,location.href).searchParams.get(FKEY)}catch(e){return null}}
function toast(t,w){var o=document.getElementById("liveT");if(o)o.remove();var d=document.createElement("div");d.id="liveT";d.textContent=t;d.setAttribute("role","status");
  d.style.cssText="position:fixed;left:50%;top:16px;transform:translateX(-50%);z-index:100001;width:max-content;box-sizing:border-box;background:"+(w?"#a03c00":"#1f6b38")+";color:#fff;border-radius:16px;padding:12px 18px;font:800 17px Nunito,system-ui,sans-serif;box-shadow:0 10px 30px #0005;max-width:calc(100vw - 24px);text-align:center";
  document.body.appendChild(d);setTimeout(function(){d.remove()},w?9000:5000)}
function deliver(row){var o=row&&parseRow(row);
  try{var L0=me();if(L0&&TI>=0){var D=ls("live-done-"+L0.code)||{};D[TI]=o&&o.g?o.g:1;ls("live-done-"+L0.code,D)}}catch(e){}if(o){o.w=wrongs()||extra.w||null;report(o)}
  said("Надсилаю…");setTimeout(function(){var L=me();if(!L){ask(row);return}send(true).then(function(r){
    if(r==="ok"){said("✅ Надіслано вчителю (урок "+L.code+").");toast(TI>=0||!META?"✅ Надіслано вчителю (урок "+L.code+")":"✅ Надіслано вчителю (урок "+L.code+"). Учитель побачить оцінку в рядку з твоїм ім'ям.");return}
    if(r==="net"){said("📶 Немає зв'язку. Оцінку збережено на цьому пристрої, вона надішлеться сама, коли з'явиться інтернет.");toast("📶 Немає зв'язку. Оцінку збережено, вона надішлеться сама, коли з'явиться інтернет.",1);return}
    said("Урок уже завершено, оцінка не дійшла. Покажи вчителю картку результату.");toast("Урок уже завершено, оцінка не дійшла. Покажи вчителю картку результату.",1);if(row)kartka(function(K){K&&K.open(row)})})},o?900:300)}
function ask(row){var f=row?String(row).split("|"):[],nm=(f[4]&&f[4]!=="—"?f[4]:"").trim();
  var m=document.getElementById("liveAsk");if(m)m.remove();m=document.createElement("div");m.id="liveAsk";
  m.style.cssText="position:fixed;inset:0;z-index:100000;background:#0008;display:grid;place-items:center;padding:12px;overflow:auto";
  m.innerHTML='<form style="background:#fff;color:#1b1e28;border-radius:20px;padding:18px;width:min(440px,100%);font:16px/1.45 Nunito,system-ui,sans-serif;box-shadow:0 18px 50px #0006">'+
   '<b style="display:block;font:900 20px/1.25 Nunito,system-ui,sans-serif;margin-bottom:6px">📤 Надіслати вчителю</b>'+
   '<p style="margin:0 0 10px">Впиши код від учителя, у ньому 5 цифр. Оцінка одразу з\'явиться в учителя на екрані.</p>'+
   '<input name="c" inputmode="numeric" maxlength="5" placeholder="Код, напр. 48213" autocomplete="off" style="width:100%;box-sizing:border-box;font:800 22px ui-monospace,monospace;letter-spacing:.15em;padding:10px;border:2px solid #ccd;border-radius:12px;margin-bottom:8px">'+
   '<input name="n" maxlength="40" placeholder="Ім\'я та перша літера прізвища" autocomplete="off" style="width:100%;box-sizing:border-box;font:700 17px Nunito,system-ui,sans-serif;padding:10px;border:2px solid #ccd;border-radius:12px">'+
   '<div class="e" style="color:#c92a2a;font-weight:800;min-height:1.4em;margin:6px 0"></div>'+
   '<div style="display:flex;gap:8px"><button style="flex:1;border:0;border-radius:12px;padding:12px;font:800 16px Nunito,system-ui,sans-serif;background:#2b8a3e;color:#fff;cursor:pointer">Надіслати</button><button type="button" class="x" style="flex:1;border:0;border-radius:12px;padding:12px;font:800 16px Nunito,system-ui,sans-serif;background:#eef0f5;color:#1b1e28;cursor:pointer">Скасувати</button></div>'+
   (f.length>14?'<div style="margin-top:12px;border-top:2px dashed #ccd;padding-top:10px"><b style="display:block;font-size:17px">Учитель не давав коду з 5 цифр?</b><p style="margin:2px 0 8px;font-size:15px;color:#3b4657">Тоді оцінка сама до нього не дійде. Покажи йому картку результату або збережи її картинкою.</p><button type="button" class="kt" style="width:100%;border:2px solid #2b8a3e;border-radius:12px;padding:11px;font:800 16px Nunito,system-ui,sans-serif;background:#fff;color:#1b5e2b;cursor:pointer">🪪 Відкрити картку результату</button></div>':"")+
   '<p style="margin:10px 0 0;font-size:14px;color:#5c6375"><a href="/dani/" target="_blank" style="color:#5c6375">Які дані надсилаються</a></p></form>';
  document.body.appendChild(m);var F=m.querySelector("form");var w=nm.split(/\s+/).filter(Boolean);F.n.value=(w.length>=2&&!/^.\.?$/.test(w[1])?w[1]+" "+w[0].charAt(0)+".":nm).slice(0,40);F.c.focus();
  m.querySelector(".x").onclick=function(){m.remove()};var kt=m.querySelector(".kt");if(kt)kt.onclick=function(){kartka(function(K){var q=f.slice();if(!nm||nm==="—")q[4]=F.n.value.trim()||"—";if(K&&K.open(q.join("|"))){m.remove();said("Картку показано. Оцінка вчителю сама не надсилалася.")}else F.querySelector(".e").textContent="Не вдалося відкрити картку. Покажи вчителю екран з результатом."})};m.onclick=function(e){if(e.target===m)m.remove()};
  F.onsubmit=function(e){e.preventDefault();var b=F.querySelector("button");b.disabled=true;F.querySelector(".e").textContent="";
    join(F.c.value,F.n.value).then(function(){m.remove();badge();hookLesson();return meta(me().code).then(function(x){META=x;TI=taskIdx(x);drawBadge()})}).then(function(){deliver(row)})
    .catch(function(er){b.disabled=false;F.querySelector(".e").textContent=er&&er.message&&!/^db |^auth /.test(er.message)?er.message:"Немає зв'язку. Спробуй ще раз."})}}
/* картка результату для учня без коду (site/kartka.js) */
function kartka(cb){if(window.KARTKA)return cb&&cb(KARTKA);var s=document.getElementById("kartJs");if(!s){s=document.createElement("script");s.id="kartJs";s.src="/site/kartka.js";s.defer=true;(document.head||document.documentElement).appendChild(s)}if(cb){s.addEventListener("load",function(){cb(window.KARTKA)});s.addEventListener("error",function(){s.remove();cb(null)})}}
/* рядок під кнопкою: замість «впиши у віконці код» — що справді сталося */
function said(t){document.querySelectorAll("#jMsg,#kMsg,#pMsg,.msg,.tip,.jm,.muted,.dim,.hint,.hintline").forEach(function(e){if(!e.children.length&&(/^Впиш(?:и|іть) у віконці код/.test(e.textContent)||e.dataset.sd)){e.dataset.sd=1;e.textContent=t}})}
/* на комп'ютерах автора (?forma=1) відкривається його Google Форма: там і слова про неї */
var fwT=0;function formWords(){if(fwT)return;fwT=setTimeout(function(){fwT=0;document.querySelectorAll("p,div,span,small").forEach(function(e){if(!e.children.length&&/код від учителя \(5 цифр\)/.test(e.textContent))e.textContent="Відкриється Google Форма журналу: натисни в ній «Надіслати»."})},700)}
function relabel(){if(formOn())return formWords();document.querySelectorAll('a[href*="'+FKEY+'"]').forEach(function(a){if(a.dataset.rl)return;a.dataset.rl=1;if(/форм/i.test(a.textContent))a.textContent="📤 Надіслати вчителю →";})}
/* учень уже в Пульті: ім'я відоме — не питаємо вдруге */
function fillSend(){if(formOn())return;var L=me(),n=document.getElementById("jName");if(!L||!L.name||!n||n.dataset.lv)return;if(!META&&Date.now()-(L.at||0)>6*3600e3)return;n.dataset.lv=1;
  n.value=L.name;var c=document.getElementById("jCls");if(c&&!c.value.trim())c.value="—";
  var row=n.closest(".f")||n.parentNode;if(row&&row!==document.body){row.style.display="none";var p=document.createElement("div");p.id="lvMe";p.style.cssText="font-weight:800;line-height:1.4";
  p.textContent="✅ Ти в уроці "+L.code+" як «"+L.name+"». Оцінка сама потрапляє вчителю в Пульт — кнопка нижче лише надішле її ще раз.";row.parentNode.insertBefore(p,row)}}
try{new MutationObserver(function(){fillSend()}).observe(document.documentElement,{childList:true,subtree:true})}catch(e){}
try{new MutationObserver(function(){relabel()}).observe(document.documentElement,{childList:true,subtree:true})}catch(e){}
function intercept(u){if(formOn())return false;var row=rowOf(u);if(me())deliver(row);else ask(row);return true}
addEventListener("click",function(e){if(e.defaultPrevented)return;var a=e.target.closest&&e.target.closest('a[href*="'+FKEY+'"]');if(!a)return;
  if(formOn()){if(me()){var o=parseRow(rowOf(a.href));if(o){report(o);setTimeout(function(){send(true)},50)}}return}
  e.preventDefault();e.stopImmediatePropagation();intercept(a.href)});
var wo0=window.open;window.open=function(u){try{if(String(u||"").indexOf(FKEY)>-1){if(formOn()){if(me()){var o=parseRow(rowOf(u));if(o){report(o);setTimeout(function(){send(true)},900)}}}else{intercept(u);return null}}}catch(x){}return wo0.apply(this,arguments)};
/* 🛡 справжній результат і код перевірки (site/proof.js) */
(function(){if(window.IHPROOF||document.getElementById("ihpJs")||!/^\/(a|kontrolna|seredovyshcha|kosmos|fortetsia|ferma|rybalka|hramaisternia)\//.test(location.pathname))return;var s=document.createElement("script");s.id="ihpJs";s.src="/site/proof.js";s.defer=true;(document.head||document.documentElement).appendChild(s);kartka()})();
window.LIVE={join:join,over:over,flush:flush,leave:leave,report:report,me:me,meta:meta,api:api,stream:stream,token:token,send:send,act:function(){ACT=Date.now()},badge:function(open){if(open)try{sessionStorage.setItem("liveMin","0");setTimeout(function(){try{if((innerWidth<=640||FULL)&&sessionStorage.getItem("liveMin")==="0"){sessionStorage.setItem("liveMin","1");drawBadge()}}catch(e){}},9000)}catch(e){}drawBadge()}};
if(me()){
  var go=function(){recall();if(TI>=0)drawBadge();else badge();watchTask(true);flush();send(true);hookLesson();setInterval(function(){if(!document.hidden)send()},30000);setInterval(function(){if(!document.hidden)watchTask()},8000)};
  document.readyState==="loading"?document.addEventListener("DOMContentLoaded",go):go();
  document.addEventListener("visibilitychange",function(){if(!document.hidden){clearTimeout(hT);ACT=Date.now();send(true);watchTask()}else hid()});
}
})();
/* сигналізація поломок: технічні помилки → автору (site/err.js) */
(function(){if(window.__ihErr||document.getElementById("errJs"))return;var s=document.createElement("script");s.id="errJs";s.src="/site/err.js";s.async=true;(document.head||document.documentElement).appendChild(s)})();

/* 💻 м'яка підказка «на комп'ютері ще зручніше» на телефоні (сторінки перелічено в pc-tip.js) */
(function(){try{if(window.__pcTipL)return;window.__pcTipL=1;var s=document.createElement("script");s.src="/site/pc-tip.js";s.defer=true;document.head.appendChild(s)}catch(e){}})();
/* 💬 відгук учня на паузі (site/vidhuk.js) */
(function(){if(window.__vh||document.getElementById("vhJs"))return;var s=document.createElement("script"),b=(location.pathname.match(/^\/Exzeek\/infohab\/[^/]+(?=\/)/)||[""])[0];s.id="vhJs";s.src=b+"/site/vidhuk.js";s.async=true;(document.head||document.documentElement).appendChild(s)})();
