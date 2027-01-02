/* ⏱ Скорочений урок: готовий план (site/ready.json) на 35 або 30 хвилин. Спільне для «Провести урок» і Конструктора.
   KOROTKO.plan(урок, хвилини, каталог) → ті самі рядки, що й у x.d.b. Порядок скорочення: гра → вхід і підсумок → пояснення → і лише потім сам урок учнів.
   KOROTKO.note(...) → одне речення для вчителя: що зникло й чого учні можуть не встигнути. */
window.KOROTKO=(function(){
"use strict";
var T=[35,30];
function sum(b){return b.reduce(function(s,y){return s+(+y[1]||0)},0)}
function kind(y,C){var c=C[y[0]];if(c)return c.y;var t=String(y[3]||"");return/Вхід за кодом|Початок/.test(t)?"in":/Пояснення/.test(t)?"slides":/Рефлексія/.test(t)?"out":/^🎮/.test(t)?"ex":/Фізкульт/.test(t)?"fiz":"ta"}
function norm(x){return x.nr?x.nr[0]+x.nr[1]:22}
/* скільки хвилин кожному етапу */
function mins(x,t){
 if(x.screen)return t===35?{in:3,slides:9,ex:15,fiz:2,ta:3,out:3}:{in:2,slides:8,ex:15,fiz:2,ta:0,out:3};
 var o=t===35?3:2,av=t-2-o,N=norm(x),ex=Math.min(N,av-4),p=Math.min(8,av-ex);return{in:2,slides:p,ex:av-p,out:o}}
function plan(x,t,C){if(T.indexOf(+t)<0)return x.d.b;var m=mins(x,+t);
 return x.d.b.map(function(y){var k=kind(y,C),z=y.slice();z[1]=m[k]||0;if(k==="slides"&&!x.screen)z[2]="Головне з теми; решту понять учні побачать у картках уроку";return z}).filter(function(z){return z[1]>0})}
function name(x,t){return T.indexOf(+t)<0?x.d.n:x.d.n.replace(/урок \d+ хв/,"урок "+(+t)+" хв")}
function note(x,t,C){if(T.indexOf(+t)<0)return"";var b=x.d.b,n=plan(x,t,C),has=function(L,k){return L.some(function(y){return kind(y,C)===k})},at=function(L,k){return(L.find(function(y){return kind(y,C)===k})||[0,0])[1]};
 if(x.screen)return"Гра лишається цілою, 15 хв. "+(has(n,"ta")?"Коротші початок, пояснення й обговорення.":"Без обговорення, пояснення коротше.");
 var s=(has(b,"game")?"Без гри, пояснення ":"Пояснення ")+at(n,"slides")+" хв замість "+at(b,"slides")+".",d=norm(x)-at(n,"ex");
 if(!x.nr)return s;
 return s+(d>0?" На сам урок треба "+norm(x)+" хв, а тут "+at(n,"ex")+". Дехто може не закінчити місію, а вона дає до 5 балів із 12: зважте на це в оцінці.":" Вправи й місія лишаються цілими.")}
return{T:T,plan:plan,note:note,name:name,sum:sum}})();
