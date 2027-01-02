/* 👥 кілька учнів за одним шкільним комп'ютером (сторінка /klas/): прогрес кожного лежить окремо.
   Коли за кодом входить інший учень, UCHNI.swap(хто був, хто прийшов) прибирає прогрес попереднього в «sp-<ім'я>» і дістає свій, якщо він тут уже був.
   Великі чернетки й роботи рюкзака не чіпаємо: для них є «🧑‍🎓 Новий учень» у рюкзаку. PUPIL — той самий перелік, що в site/skrynia.js (звіряє tools/zberezhennia_test.py). */
(function(){"use strict";if(window.UCHNI)return;
var PUPIL=/^(atelie(-im)?$|heroi-|env-|mh-|aw-|proj-|fririder-|hra-(draft|mine|pass|myhero|shared-)|fort-(save|cur|k$|seen-)|ferma-(save|cur|k$)|kos-(own|pilot|cur|badge|seen|save|k$|view)|ryb-(save|recent|chas|k$)|sklad-(ed|prog|code)$|dv-(xp|vezha|vz-own|vz-set|names|hero)$|tank-(ed|won)$|p3-(set|scene)$|ost-[nc]$|liga|isl-|g2:|u-badges-|prak-)|^(ih-xp|ih-name|inv-eq|trofei|ui-hist|skr-saved|u-proj|live|live-name|gl-name|kbd-stat|sortyk_rw|ostrovy|quiz8v1|match8-sec|mbit4|htmllab8|gramota|mv-gal|fz-reps)$/;
/* сліди уроків, яких немає в рюкзаку: спроби, здані контрольні, зроблені завдання уроку */
var LES=/^(g\d+-|kontr-|arc:|chyt|liga|pylab-|flow-|scratchlab|brauzer3|live-done-|ots-k$|ih-proof$|shl-pic$)/;
var BIG=6e4,MAX=15e5,S=localStorage;
function nk(n){return String(n||"").toLowerCase().replace(/[^a-zа-яґєії0-9]/g,"")}
function keys(f){var a=[];for(var i=0;i<S.length;i++){var k=S.key(i);if(f(k))a.push(k)}return a}
function mine(k){return(PUPIL.test(k)||LES.test(k))&&!/^(live|live-name|aw-.*)$/.test(k)&&!/(^|-)(theme|sound|mute|3d)$/.test(k)}
/* «Оля» і «Оля К.» — те саме ім'я, введене по-різному */
function same(a,b){var A=String(a||"").split(/[\s.]+/).map(nk).filter(Boolean),B=String(b||"").split(/[\s.]+/).map(nk).filter(Boolean);return!A.length||!B.length||nk(a)===nk(b)||A[0]===B[0]&&(!A[1]||!B[1]||A[1][0]===B[1][0])}
/* місця обмаль: прибираємо найдавніших учнів, поточного ніколи */
function trim(but){var L=keys(function(k){return k.indexOf("sp-")===0}).map(function(k){var v=S.getItem(k)||"",t=0;try{t=JSON.parse(v).t||0}catch(e){}return{k:k,n:v.length,t:t}}).sort(function(a,b){return a.t-b.t}),n=L.reduce(function(s,x){return s+x.n},0);
 while(L.length&&n>MAX){var x=L.shift();if(x.k===but)continue;n-=x.n;S.removeItem(x.k)}}
function swap(from,to){from=nk(from);to=nk(to);if(!to||from===to)return false;
 try{var o={},K=keys(mine);K.forEach(function(k){var v=S.getItem(k);if(v!=null&&v.length<=BIG)o[k]=v});
  if(from){var v=JSON.stringify({t:Date.now(),o:o});trim("sp-"+from);S.setItem("sp-"+from,v)}
  Object.keys(o).forEach(function(k){S.removeItem(k)});
  var b=JSON.parse(S.getItem("sp-"+to)||"null");if(b&&b.o)Object.keys(b.o).forEach(function(k){if(mine(k))S.setItem(k,b.o[k])});S.removeItem("sp-"+to);return true}catch(e){return false}}
window.UCHNI={swap:swap,same:same,PUPIL:PUPIL,LES:LES,mine:mine}})();
