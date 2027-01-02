/* 🎓 Вдалі уроки за тиждень: скільки уроків почали в Пульті, у скількох учнів приєдналося троє й більше, у скількох прийшли результати.
   «Вдалий» — щонайменше троє учнів і результати хоча б від половини з них. Домашнє й демоурок не рахуються.
   Пише лише «+1» до спільного числа: kr/<місяць>/~pult~urok/<рік-тиждень>/<v почали | m3 троє | d вдалий>. Правила бази ті самі, що в site/kroky.js.
   Без коду уроку, імен, класу, теми, оцінок і вчителя. Позначки «вже пораховано» лежать у браузері вчителя (ur-n).
   Зведення — /kroky/. На копії сайту пише лише в цей браузер (kr-log). Перевірка: tools/urokiv_test.py */
(function(){
"use strict";
var LIVE=/(^|\.)urokinfo\.com\.ua$/.test(location.hostname),DB="https://urokinfo-fb77b-default-rtdb.europe-west1.firebasedatabase.app/",PG="~pult~urok",off=0,busy={};
if(LIVE&&navigator.webdriver)return;
function get(k){try{return JSON.parse(localStorage.getItem(k)||"{}")||{}}catch(e){return{}}}
function put(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
/* тиждень за ISO: понеділок — перший день, тиждень належить року свого четверга */
function week(d){var t=new Date(d.getFullYear(),d.getMonth(),d.getDate());t.setDate(t.getDate()+3-(t.getDay()+6)%7);var y=t.getFullYear(),f=new Date(y,0,4);f.setDate(f.getDate()+3-(f.getDay()+6)%7);return y+"-w"+("0"+(1+Math.round((t-f)/6048e5))).slice(-2)}
function send(o,k,ok){
 if(!LIVE){var L=get("kr-log"),r=(L[o.m]=L[o.m]||{})[PG]=L[o.m][PG]||{},z=r[o.w]=r[o.w]||{};z[k]=(z[k]||0)+1;put("kr-log",L);ok();return}
 var b={};b[o.w+"/"+k]={".sv":{increment:1}};
 fetch(DB+"kr/"+o.m+"/"+PG+".json?print=silent",{method:"PATCH",body:JSON.stringify(b),keepalive:true}).then(function(r){if(r.ok)ok();else{if(r.status===401||r.status===403)off=1;delete busy[o.c+k]}},function(){delete busy[o.c+k]})}
function done(s){return Object.keys(s.r||{}).some(function(i){var x=s.r[i];return x&&(x.g||x.t>0&&x.d===x.t)})}
/* R — учні з Пульта; викликається після кожного оновлення таблиці */
window.UROKIV=function(code,R,hw){
 if(off||!code||hw||window.DEMO)return;var A=get("ur-n"),o=A[code];
 if(!o){var d=new Date();o=A[code]={m:d.getFullYear()+"-"+("0"+(d.getMonth()+1)).slice(-2),w:week(d),at:+d};var K=Object.keys(A).sort(function(a,b){return A[b].at-A[a].at});K.slice(30).forEach(function(k){delete A[k]});put("ur-n",A)}
 o.c=code;var n=R.length,y=R.filter(done).length;
 [["v",true],["m3",n>=3],["d",n>=3&&y*2>=n]].forEach(function(q){var k=q[0];if(!q[1]||o[k]||busy[code+k])return;busy[code+k]=1;send(o,k,function(){var B=get("ur-n");if(B[code]){B[code][k]=1;put("ur-n",B)}})})};
window.UROKIV.week=week;
})();
