/* 💾 Копія журналу вчителя (аудит, робота 5). Журнал живе в localStorage «pult-jrnl» одного браузера; копія — файл .json, який відкривають у /zhurnal/ на іншому комп'ютері.
   «pult-jrnl-bak» {t,n}: коли збережено останню копію. KOPIIA.fresh() — скільки уроків змінилося після неї. Пульт (картка після уроку) і Журнал (рядок угорі). */
(function(){"use strict";if(window.KOPIIA)return;
function ls(k,v){try{if(v===undefined)return JSON.parse(localStorage.getItem(k)||"null");localStorage.setItem(k,JSON.stringify(v))}catch(e){return null}}
function les(){var J=ls("pult-jrnl");return Object.values(J&&J.L||{}).filter(function(l){return l&&typeof l.t==="number"})}
function bak(){var b=ls("pult-jrnl-bak");return b&&b.t?b:null}
function fresh(){var b=bak();return les().filter(function(l){return!b||Math.max(l.m||0,l.t)>b.t}).length}
function pl(n,a,b,c){var m=n%10,h=n%100;return n+" "+(m===1&&h!==11?a:m>=2&&m<=4&&(h<12||h>14)?b:c)}
function day(t){var d=new Date(t),n=new Date();return d.toDateString()===n.toDateString()?"сьогодні о "+d.toLocaleTimeString("uk-UA",{hour:"2-digit",minute:"2-digit"}):d.toLocaleDateString("uk-UA",{day:"numeric",month:"long"})+(d.getFullYear()===n.getFullYear()?"":" "+d.getFullYear())}
/* одним реченням: коли копія і чи є в ній усе */
function text(){var b=bak(),n=fresh();if(!les().length)return"Журнал поки порожній.";if(!b)return"Копії журналу ще немає.";
 return"Остання копія: "+day(b.t)+". "+(n?"Після неї "+pl(n,"новий урок","нові уроки","нових уроків")+".":"У ній усі уроки.")}
/* нагадуємо спокійно: копії немає зовсім, або нові уроки чекають понад тиждень */
function due(){var b=bak(),n=fresh();return n>0&&(!b||Date.now()-b.t>6048e5)}
function save(){var J=ls("pult-jrnl")||{v:1,L:{}},X=ls("pult-jrnl-x")||{ex:{},ov:{}},t=Date.now(),d=new Date(),z=function(x){return String(x).padStart(2,"0")},a=document.createElement("a");
 a.href=URL.createObjectURL(new Blob([JSON.stringify({kind:"urokinfo-jrnl",v:1,at:t,J:J,X:X})],{type:"application/json"}));a.download="zhurnal-urokinfo-"+d.getFullYear()+"-"+z(d.getMonth()+1)+"-"+z(d.getDate())+".json";
 document.body.appendChild(a);a.click();a.remove();setTimeout(function(){URL.revokeObjectURL(a.href)},6e4);ls("pult-jrnl-bak",{t:t,n:Object.keys(J.L||{}).length})}
/* два записи того самого уроку з різних комп'ютерів: жодна оцінка не зникає; де оцінки дві, лишається та, що вже тут */
function join(a,b){var st=Object.assign({},b.st||{});Object.keys(a.st||{}).forEach(function(k){var x=a.st[k],y=st[k];st[k]=!y?x:x.g==null&&y.g!=null?Object.assign({},x,{g:y.g,gn:y.gn,of:Math.max(x.of||0,y.of||0),p:Math.max(x.p||0,y.p||0)}):x;if(y&&(x.d||y.d))st[k]=Object.assign({},st[k],{d:Array.from(new Set((x.d||[]).concat(y.d||[])))})});return Object.assign({},b,a,{st:st})}
window.KOPIIA={save:save,text:text,fresh:fresh,due:due,bak:bak,join:join,lessons:function(){return les().length}}})();
