/* 💬 Відгук учня: КОЛИ питати. Саму картку малює й відповідь рахує site/feedback.js (UFB.ask).
   Одне питання, не частіше ніж раз на 2 тижні на пристрої, і лише на паузі:
     • урок завершено (з'явилось «Що далі?») — тут же, коли закрито всі вікна з нагородами;
     • рівень гри чи набір середовища пройдено (подія ih-done від site/xp.js) — на екрані фіналу, якщо картка не закриває кнопок;
     • 15 хв роботи — на найближчій сторінці-паузі: головна, клас, рюкзак, перелік ігор… (посеред роботи не питаємо ніколи).
   Не питаємо: на контрольній і 10 хв після неї, у живому уроці з Пульта, у вбудованому вікні, на пристрої вчителя.
   Дорослим — свій варіант (UFB.ask з role "v") на сторінках для вчителя після 15 хв роботи з ними; у Пульті є своє питання після уроку.
   Усе, що тут пам'ятається (час роботи, назва сторінки), лежить лише в localStorage "vh" цього браузера.
   Підключають site/live.js і site/xp.js. Перевірка: tools/vidhuk_test.py; на копії (не urokinfo.com.ua) localStorage "vh-t"="1" вмикає короткі пороги. */
(function(){
if(window.__vh)return;window.__vh=1;
try{if(window.self!==window.top)return}catch(e){return}
var LIVE_HOST=/(^|\.)urokinfo\.com\.ua$/.test(location.hostname),FAST=false;
try{FAST=!LIVE_HOST&&localStorage.getItem("vh-t")==="1"}catch(e){}
var P=location.pathname.replace(/index\.html$/,""),DAY=864e5,
 WORK=FAST?15:900,      /* с роботи до питання «на паузі» */
 MIN=FAST?4:180,        /* менше — ще нема про що питати */
 GAP=14*DAY,SES=18e5,TICK=FAST?2:10;
var GAMES={rybalka:"Рибалка",fortetsia:"Кібер-фортеця",ferma:"Цифрова ферма",kosmos:"Космодиспетчер",fririder:"Фрірайдер",atelie:"Ательє героя",infodvobii:"Інфо-двобій",infobytva:"Інфо-битва","bah-dnia":"Баг дня",matematyka:"Математика",chytannia:"Читання"},
 MAKE={barvynka:"Барвинка","prostir-3d":"Простір 3D",hramaisternia:"ГраМайстерня",rozmalovky:"Розмальовки"};
var top1=P.split("/")[1]||"",
 kind=/^\/a\//.test(P)?"lesson":/^\/seredovyshcha\/./.test(P)?"env":GAMES[top1]?"game":MAKE[top1]?"env":
  /^\/kontrolna\//.test(P)?"test":
  /^\/(vchyteliu|provesty|tyzhden|konstruktor|zhurnal|ktp|pult|start|yak-korystuvatysia|perevirka)\//.test(P)?"adult":
  P==="/"||/^\/\d+(-\d+)?-klas\//.test(P)||/^\/(skrynia|progres|vse|kvesty|misto|galereia|tema|kody|instrumenty|seredovyshcha)\//.test(P)?"pause":"";
if(!kind)return;
/* 👣 лічильник кроків: де учні кидають урок чи гру (site/kroky.js) */
if(/lesson|env|game/.test(kind)&&!window.__kr&&!document.getElementById("krJs"))(function(){var s=document.createElement("script"),b=(location.pathname.match(/^\/Exzeek\/infohab\/[^/]+(?=\/)/)||[""])[0];s.id="krJs";s.src=b+"/site/kroky.js";s.async=true;(document.head||document.documentElement).appendChild(s)})();

function rd(){try{return JSON.parse(localStorage.getItem("vh")||"null")||{}}catch(e){return{}}}
function wr(o){try{localStorage.setItem("vh",JSON.stringify(o))}catch(e){}}
function name(){
  if(GAMES[top1]||MAKE[top1])return GAMES[top1]||MAKE[top1];
  var t=document.title.split(/ [—|·] | – /)[0];if(kind==="env")t=t.split(":")[0];
  t=t.trim();return t.length>46?t.slice(0,44).replace(/\s+\S*$/,"")+"…":t}
/* сеанс: робота з перервами до 30 хв */
function ses(o,now){if(!o.at||now-o.at>SES){o.s=0;o.pg={};o.dn=null}o.pg=o.pg||{};return o}

/* ---------- скільки вже працює (дія не пізніше ніж хвилину тому, вкладка на екрані) ---------- */
var last=0,lastAny=0;
["pointerdown","keydown","touchstart","wheel"].forEach(function(t){addEventListener(t,function(e){
  if(e.target&&e.target.closest&&e.target.closest(".vhk"))return;last=Date.now();if(t!=="wheel")lastAny=last},{capture:true,passive:true})});
if(kind!=="pause")setInterval(function(){
  var now=Date.now();if(document.hidden||!last||now-last>6e4)return;
  var o=rd();
  if(kind==="test"){o.kt=now;wr(o);return}
  if(kind==="adult"){o.as=(o.as||0)+TICK;o.ad=(o.ad||0)+TICK;if(o.ad>=300)o.tc=now;wr(o);return}
  ses(o,now);o.at=now;o.s=(o.s||0)+TICK;
  var g=o.pg[P]||(o.pg[P]={t:name(),k:kind,s:0});g.s+=TICK;
  if(g.s%(TICK*3)===0){var c=cut();if(c.length)g.c=c;if(window.__errLog&&__errLog.length)g.e=__errLog.length}
  var ks=Object.keys(o.pg);if(ks.length>8){ks.sort(function(a,b){return o.pg[a].s-o.pg[b].s});delete o.pg[ks[0]===P?ks[1]:ks[0]]}
  wr(o)},TICK*1000);

/* кнопки за краєм екрана: потрібні лише тоді, коли учень скаже «щось зламалось» (так само шукає tools/krai_test.py) */
function cut(){var W=document.documentElement.clientWidth,out=[];try{
  var L=document.querySelectorAll("button,input,select,textarea,[role=button],.key,.opt");if(L.length>600)return out;
  for(var i=0;i<L.length&&out.length<3;i++){var e=L[i],r=e.getBoundingClientRect();if(r.width<8||r.height<8||r.right<-300)continue;
   if(Math.min(r.right,W)-Math.max(r.left,0)>=r.width*.75)continue;
   var ok=true;for(var p=e;p&&p!==document.body;p=p.parentElement){var s=getComputedStyle(p);
     if(s.visibility==="hidden"||+s.opacity<.05||p.hidden||p!==e&&s.overflowX!=="visible"){ok=false;break}if(s.position==="fixed")break}
   if(ok)out.push((e.textContent||e.id||e.tagName).trim().replace(/\s+/g," ").slice(0,18))}}catch(x){}return out}

/* ---------- чи можна питати ---------- */
function due(o){return !(o.ask&&Date.now()-o.ask<GAP)}
function teacher(o){return !!o.tc&&Date.now()-o.tc<30*DAY}
/* живий урок (не домашнє) — ніколи; не вдалося дізнатися — теж ні */
function live(){var L=null;try{L=JSON.parse(localStorage.getItem("live")||"null")}catch(e){}
  if(!L||!L.code)return Promise.resolve(false);if(!window.LIVE||!LIVE.meta)return Promise.resolve(true);
  return LIVE.meta(L.code).then(function(m){return !!(m&&!m.hw)},function(){return true})}
function shown(q){return [].some.call(document.querySelectorAll(q),function(e){var r=e.getBoundingClientRect(),s=getComputedStyle(e);return r.width>30&&r.height>30&&s.visibility!=="hidden"&&+s.opacity>.05})}
var WAIT=".trof-w,.glov,.shl-t,.skr-dlg,.ufb-w,#liveN,.ihxp.on .ihb";
function busy(){return document.hidden||shown(kind==="game"?WAIT:WAIT+",.unq,dialog[open],[aria-modal=true],body>.skr-nx")}

function subject(o){var b=null,k;if(o.dn&&o.pg[o.dn])b=o.dn;else for(k in o.pg)if(!b||o.pg[k].s>o.pg[b].s)b=k;if(!b)return null;var g=o.pg[b];return{page:b,title:g.t,kind:g.k,s:g.s,cut:g.c,err:g.e}}
var asking=false;
function ask(q,ok){if(asking)return;asking=true;
  live().then(function(on){if(on||ok&&!ok()){asking=false;return}
   var go=function(){var o=rd();if(!due(o)){asking=false;return}if(busy()||ok&&!ok()){asking=false;return}
     if(UFB.ask(q)){o.ask=Date.now();o.dn=null;o.s=0;o.pg={};if(q.role==="v")o.as=0;wr(o)}asking=false};
   if(window.UFB&&UFB.ask)return go();var s=document.createElement("script"),b=(location.pathname.match(/^\/Exzeek\/infohab\/[^/]+(?=\/)/)||[""])[0];s.src=b+"/site/feedback.js";s.onload=go;s.onerror=function(){asking=false};document.head.appendChild(s)})}

/* ---------- паузи ---------- */
function kt(o){return o.kt&&Date.now()-o.kt<6e5}
function later(f,ms){setTimeout(f,FAST?Math.min(ms,2500):ms)}
/* дочекатися, поки закриють вікна з нагородами */
function quiet(f,n){if(busy()){if(n>0)setTimeout(function(){quiet(f,n-1)},1000);return}f()}

if(kind==="pause")later(function(){var o=ses(rd(),Date.now()),t0=Date.now();if(!due(o)||kt(o)||teacher(o))return;
  var q=subject(o);if(!q||!(o.s>=WORK||o.dn&&q.s>=MIN))return;q.role="u";q.min=Math.round(o.s/60);
  quiet(function(){ask(q)},40)},2500);

if(kind==="adult"&&!/^\/pult\//.test(P))later(function(){var o=rd();if(!due(o)||(o.as||0)<WORK)return;
  quiet(function(){ask({role:"v",page:P,title:name(),kind:"adult"})},40)},3000);

function done(){var o=ses(rd(),Date.now()),g=o.pg[P];if(!g||g.s<MIN||kt(o))return false;o.dn=P;o.at=Date.now();wr(o);return due(o)&&!teacher(o)}
function here(ok){var o=ses(rd(),Date.now()),q=subject(o);if(!q)return;q.role="u";q.min=Math.round(o.s/60);q.here=1;ask(q,ok)}

if(kind==="game"||kind==="env")addEventListener("ih-done",function(e){var k=e.detail&&e.detail.key||"";
  if(kind==="env"&&!/^(env:|hra:|barvynka:|internet:)/.test(k)||/:skr$|^kosmos:friend|-fan:/.test(k)||!done())return;
  var t=Date.now()+900;
  /* у грі: торкнувся екрана після фіналу — вже грає далі, спитаємо на паузі після гри */
  var ok=kind==="game"?function(){return lastAny<t}:null;
  later(function(){if(ok&&!ok())return;quiet(function(){if(!ok||ok())here(ok)},kind==="game"?25:180)},kind==="game"?4500:6000)});

if(kind==="lesson"){var fin=setInterval(function(){if(document.hidden||!document.querySelector("#uNext,#shlC"))return;clearInterval(fin);
  if(done())later(function(){quiet(function(){here()},180)},6000)},2000)}
})();
