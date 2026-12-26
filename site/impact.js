/* 📊 Лічильник «реальної роботи» для звітів (GoatCounter, події без cookies, імен і персональних даних).
   Рахує не відкриття сторінки, а те, що учень справді працював:
     ev-active-lesson / ev-active-env / ev-active-test — 5 хв активної роботи (є кліки чи клавіші щонайменше раз на хвилину, вкладка видима)
     ev-active-game  — 3 хв активної гри;  ev-game-play — гру почали (перша дія)
     ev-lesson-done  — урок (або контрольну) завершено: у рядку «Надіслати вчителю» статус «завершено»
   Кожна подія — не більше одного разу на сторінку за сеанс вкладки (sessionStorage). Підключення: app.js (уроки, середовища) та 3D-ігри. */
(function(){
if(window.__imp)return;window.__imp=1;
var P=location.pathname,
    kind=/^\/a\//.test(P)?"lesson":/^\/seredovyshcha\/./.test(P)?"env":/^\/kontrolna\//.test(P)?"test":/^\/(rybalka|fortetsia|kosmos|ferma|stezhka)\//.test(P)?"game":"";
if(!kind)return;
var test=/[?&]imptest=1/.test(location.search);
if(!test&&!/urokinfo\.com\.ua$/.test(location.hostname))return;
var NM={lesson:"Урок",env:"Середовище",test:"Контрольна",game:"Гра"};
function send(n,t){var key="imp|"+n+"|"+P;try{if(sessionStorage.getItem(key))return;sessionStorage.setItem(key,"1")}catch(e){}
  (window.__impLog=window.__impLog||[]).push(n);if(test)return;
  var k=0;(function go(){if(window.goatcounter&&goatcounter.count){try{goatcounter.count({path:n,title:t,event:true})}catch(e){}}else if(++k<60)setTimeout(go,1000)})()}
/* активність: дія не пізніше ніж хвилину тому + вкладка на екрані */
var last=0,act=0,acted=false,need=kind==="game"?180:300;
function hit(e){last=Date.now();if(!acted){var b=e&&e.target&&e.target.closest&&e.target.closest("#snd");if(b)return;acted=true;if(kind==="game")send("ev-game-play",NM.game+": "+P)}}
["pointerdown","keydown","touchstart","wheel"].forEach(function(t){addEventListener(t,hit,{capture:true,passive:true})});
var iv=setInterval(function(){if(document.hidden||!last||Date.now()-last>60000)return;act+=10;
  if(act>=need){clearInterval(iv);send("ev-active-"+kind,NM[kind]+": "+Math.round(need/60)+" хв роботи · "+P)}},10000);
/* урок завершено: читаємо рядок «Надіслати вчителю» (v1|…|статус|…) */
if(kind==="lesson"||kind==="test"){var fn=null,tries=0;
  function find(){if(typeof window.__urow==="function")return window.__urow;
    for(var k in window){try{var f=window[k];if(typeof f==="function"&&f.length<=3&&!/^on|^__/.test(k)){var s=Function.prototype.toString.call(f);
      if(s.indexOf('"v1"')>-1){var r=f("·","·");if(typeof r==="string"&&r.indexOf("v1|")===0)return f}}}catch(e){}}return null}
  var dv=setInterval(function(){if(document.hidden)return;if(!fn){if(++tries>12){clearInterval(dv);return}fn=find();if(!fn)return}
    try{var r=String(fn("·","·")).split("|");if(/^завершено/.test(r[14]||"")){clearInterval(dv);send("ev-lesson-done",NM[kind]+" завершено · "+P)}}catch(e){}},5000)}
})();
