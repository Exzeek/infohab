/* Пояснення після помилки й оцінка за вибором учителя (аудит, робота 4).
   Працює поверх рушія уроку: рушій кличе OTS.task замість buildTask, OTS.grade замість compute, OTS.res після екрана результату.
   Дані уроку — window.L.pid={w:[…],x:[…]} (tools/data/zmist/pidkazky.json → tools/pidkazky_apply.py): до кожної вправи
     ask  — запитання про вибрану відповідь після першої помилки (рядок; список за номером відповіді; {re:[[шаблон,текст]],d}; {r:[за номером рядка]}; {over,miss})
     hint — підказка після другої, why — пояснення після третьої, ok — уточнення після правильної, n — нове схоже завдання {…,hint,why}.
   Режими: n навчальний, z звичайний, k контрольний, b без оцінки (site/rezhym.js). */
(function(){
"use strict";
if(window.OTS||!window.L||!L.pid)return;
var H=null,S=null,O=window.OTS={mode:"z",time:0,mute:false,given:null,open:true};
function ls(k,v){try{if(v===undefined)return JSON.parse(localStorage.getItem(k)||"null");v===null?localStorage.removeItem(k):localStorage.setItem(k,JSON.stringify(v))}catch(e){return null}}
var PATH=location.pathname.replace(/index\.html$/,"").replace(/\/?$/,"/");
/* режим: урок учителя → ?rezhym=… (щоб подивитися) → звичайний.
   o: чи можна вже показати правильні відповіді контрольної. У живому уроці їх відкриває вчитель у Пульті (або кінець уроку чи термін домашнього) */
function want(){var me=ls("live"),o=ls("live-rm"),r=null;if(me&&me.end&&Date.now()-me.end>18e5)me=null;/* урок давно завершено: за комп'ютером, мабуть, уже інший учень */
 if(me&&me.code){if(o&&String(o.c)===String(me.code))r=(o.r||[]).filter(function(x){return String(x[0]).split("?")[0]===PATH})[0];
  var g=(ls("ots-k")||{})[me.code+PATH];if(g)return{m:"b",t:0,g:g,o:!(r&&r[1]==="k")||!!r[3]};
  return r?{m:r[1],t:r[1]==="k"&&r[2]?1:0,o:r[1]!=="k"||!!r[3]}:{m:"z",t:0,o:true}}
 var q=/[?&]rezhym=([nzkb])(t?)/.exec(location.search);return q?{m:q[1],t:q[1]==="k"&&q[2]?1:0,o:true}:{m:"z",t:0,o:true}}
function started(){return!!(S&&(S.frozen||[].concat(vals(S.ex)).some(function(x){return x.tries||x.done})||(S.m&&S.m.items||[]).some(function(x){return x.err||x.done})))}
function vals(o){return Object.keys(o||{}).map(function(k){return o[k]})}
function take(w){O.mode=w.m;O.time=w.t;O.given=w.g||null;O.mute=!!w.g;O.open=w.o}
take(want());
/* учитель змінив режим: діє для тих, хто ще не почав */
O.live=function(){if(!H)return;var w=want();
 if(w.o!==O.open&&(O.given||O.mode==="k")){O.open=w.o;if(O.given||S.frozen){H.renderEx();paint();if(S.frozen)O.res(S.frozen);return}paint()}
 if(O.given||started())return;if(w.m===O.mode&&w.t===O.time&&!w.g===!O.given)return;take(w);H.renderWarm();H.renderEx();paint();H.hud()};

var fill=function(t,c){return String(t||"").replace(/\{([vabn])\}/g,function(_,k){return c[k]==null?"":c[k]})};
function ask(P,c){var a=P&&P.ask;if(!a)return"Прочитай завдання ще раз. Що в ньому головне?";
 if(typeof a==="string")return fill(a,c);if(Array.isArray(a))return fill(a[c.i]||P.askd||"Чому саме так? Поясни собі одним реченням.",c);
 if(a.r)return fill(a.r[c.r]||a.d,c);
 if(a.re){var v=String(c.v||"").toLowerCase();for(var i=0;i<a.re.length;i++)if(new RegExp(a.re[i][0],"i").test(v))return fill(a.re[i][1],c);return fill(a.d,c)}
 return fill(c.over?a.over:a.miss,c)}

/* ---------- поля відповіді: node, full() чи все заповнено, ok(), val() для порівняння, raw()/set(), bad() що саме не так, lock(), show() правильне ---------- */
function field(ex,seed){var el=H.el,on=function(){F.on&&F.on()},F={};
 if(ex.type==="choice"){var sel=null,box=el("div",{class:"opts"}),B=[];
  var pick=function(i){sel=i;B.forEach(function(x){x.setAttribute("aria-pressed",String(+x.dataset.i===i))})};
  H.shuffle(ex.o.map(function(t,i){return i}),seed).forEach(function(i){var b=el("button",{class:"opt",type:"button","aria-pressed":"false","data-i":String(i),onclick:function(){pick(i);on()}},ex.o[i]);B.push(b);box.append(b)});
  F={node:box,full:function(){return sel!=null},need:"Спершу обери відповідь.",ok:function(){return sel===ex.a},raw:function(){return sel},set:pick,bad:function(){return{i:sel,v:ex.o[sel],w:ex.o[sel]}},lock:function(){B.forEach(function(b){b.disabled=true})},
   show:function(){B.forEach(function(b){var i=+b.dataset.i;if(i===ex.a)b.classList.add("ok");else if(i===sel)b.classList.add("no")})},right:function(){return ex.o[ex.a]}}}
 else if(ex.type==="input"||ex.type==="number"){var inp=el("input",{type:"text",inputmode:ex.type==="number"?"decimal":null,autocomplete:"off","aria-label":"Відповідь",placeholder:ex.ph||"Твоя відповідь"}),num=function(){return parseFloat(String(inp.value).replace(/\s+/g,"").replace(",","."))};
  inp.addEventListener("input",function(){on()});inp.addEventListener("keydown",function(e){if(e.key==="Enter")F.enter&&F.enter()});
  F={node:inp,full:function(){return ex.type==="number"?!isNaN(num()):!!inp.value.trim()},need:ex.type==="number"?"Спершу впиши число.":"Спершу впиши відповідь.",ok:function(){return ex.type==="number"?num()===ex.a:ex.re?new RegExp(ex.re,ex.flags==null?"i":ex.flags).test(inp.value.trim()):ex.a.map(H.norm).includes(H.norm(inp.value))},raw:function(){return inp.value},set:function(v){inp.value=v},
   bad:function(){var v=inp.value.trim().slice(0,40);return{v:v,w:v}},lock:function(){inp.disabled=true},show:function(){},right:function(){return ex.type==="number"?String(ex.a).replace(".",","):ex.show||(ex.a||[""])[0]}}}
 else if(ex.type==="chips"){var pk={},R=[],nd=el("div",{class:"ots-rows"});
  var pt=function(){R.forEach(function(cs,r){cs.forEach(function(c,j){c.setAttribute("aria-pressed",String(pk[r]===j))})})};
  ex.rows.forEach(function(r,ri){var ch=el("div",{class:"chips"}),cs=ex.cats.map(function(c,ci){var b=el("button",{class:"chip",type:"button","aria-pressed":"false",onclick:function(){pk[ri]=ci;pt();on()}},c);ch.append(b);return b});R.push(cs);nd.append(el("div",{class:"row"},el("span",{},r[0]),ch))});
  var w1=function(){return ex.rows.findIndex(function(r,i){return pk[i]!==r[1]})};
  F={node:nd,full:function(){return ex.rows.every(function(r,i){return pk[i]!=null})},need:"Спершу познач кожен рядок.",ok:function(){return w1()<0},raw:function(){return Object.assign({},pk)},set:function(v){pk=Object.assign({},v);pt()},
   bad:function(){var i=w1();return{i:pk[i],r:i,a:ex.rows[i][0],v:ex.cats[pk[i]],w:ex.rows[i][0]+" → "+ex.cats[pk[i]]}},lock:function(){R.forEach(function(cs){cs.forEach(function(b){b.disabled=true})})},
   show:function(){R.forEach(function(cs,r){cs.forEach(function(b,j){if(j===ex.rows[r][1])b.classList.add("ok");else if(j===pk[r])b.classList.add("no")})})},right:function(){return ex.rows.map(function(r){return r[0]+": "+ex.cats[r[1]]}).join("; ")}}}
 else if(ex.type==="match"){/* пари: ліворуч річ, під нею місце; торкнись речі, а тоді опису */
  var at={},cur=0,rows=el("div",{class:"ots-pairs"}),bank=el("div",{class:"ots-bank"}),ord=H.shuffle(ex.pairs.map(function(p,i){return i}),seed+3),dead=false,mark=false;
  var draw=function(){rows.innerHTML="";bank.innerHTML="";ex.pairs.forEach(function(p,i){var g=at[i],ok=mark&&g===i;rows.append(el("button",{type:"button",class:"ots-p"+(i===cur&&!dead?" cur":"")+(mark?(ok?" ok":" no"):""),disabled:dead,"aria-pressed":String(i===cur&&!dead),onclick:function(){cur=i;if(at[i]!=null){delete at[i];on()}draw()}},el("b",{},p[0]),el("span",{class:g==null?"nil":""},mark&&!ok?p[1]:g==null?(i===cur&&!dead?"обери опис нижче":"порожньо"):ex.pairs[g][1])))});
   var used=Object.keys(at).map(function(k){return at[k]});ord.filter(function(i){return used.indexOf(i)<0}).forEach(function(i){if(!dead)bank.append(el("button",{type:"button",class:"opt",onclick:function(){at[cur]=i;var n=ex.pairs.findIndex(function(p,k){return at[k]==null});cur=n<0?-1:n;draw();on()}},ex.pairs[i][1]))});bank.hidden=!bank.children.length};
  draw();var w2=function(){return ex.pairs.findIndex(function(p,i){return at[i]!==i})};
  F={node:el("div",{class:"ots-m2"},rows,bank),full:function(){return ex.pairs.every(function(p,i){return at[i]!=null})},need:"Спершу добери опис до кожного рядка.",ok:function(){return w2()<0},raw:function(){return Object.assign({},at)},set:function(v){at=Object.assign({},v);cur=-1;draw()},
   bad:function(){var i=w2();return{i:i,a:ex.pairs[i][0],b:ex.pairs[at[i]][1],w:ex.pairs[i][0]+" → "+ex.pairs[at[i]][1]}},lock:function(){dead=true;draw()},show:function(){mark=true;draw()},right:function(){return ex.pairs.map(function(p){return p[0]+": "+p[1]}).join("; ")}}}
 else if(ex.type==="order"){var bt=[],seq=el("div",{class:"seq"}),bk=el("div",{class:"chips"}),off=false,sh=false;
  var dr=function(){seq.innerHTML="";bk.innerHTML="";(sh?ex.items.map(function(x,i){return i}):bt).forEach(function(i,p){seq.append(el("div",{class:"step"},el("b",{},(p+1)+"."),el("span",{},ex.items[i]),off?"":el("button",{type:"button","aria-label":"Прибрати: "+ex.items[i],onclick:function(){bt.splice(p,1);dr();on()}},"✕")))});
   if(!off)H.shuffle(ex.items.map(function(t,i){return i}),seed+7).filter(function(i){return bt.indexOf(i)<0}).forEach(function(i){bk.append(el("button",{class:"chip",type:"button",onclick:function(){bt.push(i);dr();on()}},ex.items[i]))})};
  dr();F={node:el("div",{class:"ots-m2"},seq,bk),full:function(){return bt.length===ex.items.length},need:"Спершу постав на місце всі картки.",ok:function(){return bt.length===ex.items.length&&bt.every(function(v,i){return v===i})},raw:function(){return bt.slice()},set:function(v){bt=(v||[]).slice();dr()},
   bad:function(){for(var i=0;i<bt.length-1;i++)if(bt[i]>bt[i+1])return{a:ex.items[bt[i]],b:ex.items[bt[i+1]],w:ex.items[bt[i]]+" перед "+ex.items[bt[i+1]]};return{}},lock:function(){off=true;dr()},show:function(){sh=true;dr()},right:function(){return ex.items.join(" → ")}}}
 else{var pi=new Set(),T=[],tb=el("tbody"),fr=false;
  ex.rows.forEach(function(r,ri){var tr=el("tr",{tabindex:"0",role:"checkbox","aria-checked":"false"},r.slice(0,-1).map(function(c){return el("td",{},c)})),tg=function(){if(fr)return;pi.has(ri)?pi.delete(ri):pi.add(ri);mk();on()};tr.addEventListener("click",tg);tr.addEventListener("keydown",function(e){if(e.key==="Enter"||e.key===" "){e.preventDefault();tg()}});T.push(tr);tb.append(tr)});
  var mk=function(){T.forEach(function(t,i){t.classList.toggle("pick",pi.has(i));t.setAttribute("aria-checked",String(pi.has(i)))})},isB=function(i){return!!ex.rows[i][ex.rows[i].length-1]},tot=ex.rows.filter(function(r,i){return isB(i)}).length;
  F={node:el("div",{class:"tblwrap"},el("table",{class:"err"},el("thead",{},el("tr",{},ex.head.map(function(x){return el("th",{},x)}))),tb)),full:function(){return pi.size>0},need:"Спершу натисни на рядок, у якому бачиш помилку.",ok:function(){return ex.rows.every(function(r,i){return pi.has(i)===isB(i)})},raw:function(){return Array.from(pi)},set:function(v){pi=new Set(v||[]);mk()},
   bad:function(){var o=Array.from(pi).filter(function(i){return!isB(i)})[0];return o!=null?{over:1,i:o,a:ex.rows[o][0],n:tot,w:"Зайве: "+ex.rows[o][0]}:{i:-1,n:tot,w:"Знайдено "+pi.size+" з "+tot}},lock:function(){fr=true;T.forEach(function(t){t.removeAttribute("tabindex");t.style.cursor="default"})},
   show:function(){T.forEach(function(t,i){t.classList.remove("pick");if(isB(i))t.classList.add("ots-e")})},right:function(){return"помилка тут: "+ex.rows.filter(function(r,i){return isB(i)}).map(function(r){return r[0]}).join(", ")}}}
 F.val=function(){return JSON.stringify(F.raw())};return F}

/* ---------- картка вправи ---------- */
function say(fb,cls,head,text,more){fb.className="fb "+cls;fb.textContent="";fb.append(H.el("div",{},head?H.el("b",{},head+(text?" ":"")):"",text||"",more?H.el("p",{class:"ots-more"},more):""))}
O.task=function(ex,st,onDone,opts){var el=H.el,warm=!!opts.warm,ix=(warm?L.warm:L.ex).indexOf(ex),P=((warm?L.pid.w:L.pid.x)||[])[ix]||{},no=warm?0:ix+1;
 var F=field(ex,opts.seed),fb=el("div",{"aria-live":"polite"}),btn=el("button",{class:"btn",type:"button"},"Перевірити"),acts=el("div",{class:"actions"},btn),last=null;
 var card=el("div",{class:"card ots"+(st.done?" done":"")+(st.no?" ots-no":"")},el("div",{class:"qhead"},el("h3",{},opts.label),ex.lv?el("span",{class:"lvl"},H.LV[ex.lv]+(ex.trend?" · 🔥 у тренді":"")):null),el("p",{class:"q"},ex.q),ex.how?el("p",{class:"how"},"👉 "+ex.how):null,
  ex.pre?el("pre",{class:"mono",style:"margin:0;background:var(--surface-2);border-radius:10px;padding:10px 12px;overflow-x:auto;white-space:pre"},ex.pre):null,F.node,fb,acts);
 F.enter=function(){btn.click()};
 var wr=function(b){if(!warm)try{(window.__WR=window.__WR||[]).push({c:"В"+no,a:String(b.w||"").replace(/\s+/g," ").trim().slice(0,70)})}catch(e){}};
 var shut=function(bad){st.done=true;card.classList.add("done");if(bad){st.no=1;card.classList.add("ots-no")}F.lock();btn.disabled=true;acts.hidden=true};
 var pts=function(){if(O.mode==="n")return 1;return st.tries?.5:1};
 var win=function(box,text){var g=warm?5:st.tries?5:10;S.xp+=g;st.pts=warm?0:pts();say(box,"ok",warm||O.mode!=="z"?"Правильно!":st.pts===1?"Правильно! +1 бал.":"Правильно! +0,5 бала.",text||"")};

 /* розбір контрольної: своя відповідь, правильна й пояснення */
 function rev(){F.set(st.ans==null?(ex.type==="input"||ex.type==="number"?"":null):st.ans);if(st.right==null)st.right=st.ans!=null&&F.ok();F.lock();F.show();acts.hidden=true;card.classList.add("done");
  if(st.right)say(fb,"ok","Правильно.",P.ok||"");else{card.classList.add("ots-no");say(fb,"bad",st.ans==null?"Відповіді не було.":"Неправильно.",P.why||"",/input|number/.test(ex.type)&&F.right()?"Правильна відповідь: "+F.right():"")}return card}
 if(!warm&&O.given&&O.given.a&&O.open)return rev();
 /* контрольна: відповідь лише приймаємо, перевірка після завершення */
 if(!warm&&O.mode==="k"){
  if(S.frozen&&!O.open){if(st.ans!=null)F.set(st.ans);F.lock();acts.hidden=true;card.classList.add("done");say(fb,"info",st.ans==null?"Відповіді не було.":"Відповідь здано.","");return card}
  if(S.frozen)return rev();
  btn.textContent="Відповісти";var sync=function(){var s=st.ans!=null,ch=s&&F.val()!==JSON.stringify(st.ans);btn.disabled=s&&!ch;btn.textContent=s?(ch?"Зберегти зміну":"Прийнято ✓"):"Відповісти";btn.classList.toggle("ghost",s&&!ch)};
  if(st.ans!=null)F.set(st.ans);F.on=sync;sync();
  btn.addEventListener("click",function(){if(S.frozen)return;H.start();if(!F.full()){say(fb,"info","",F.need);return}st.ans=F.raw();st.right=F.ok();st.w=st.right?null:F.bad();var f=!st.done;st.done=true;card.classList.add("done");say(fb,"info","Відповідь прийнято.","Її можна змінити, доки не завершиш.");sync();onDone()});
  return card}

 if(st.done){F.lock();acts.hidden=true;say(fb,st.no?"info":"ok",st.no?"Вправу закрито.":"Виконано.",st.no?P.why:"");return card}
 btn.addEventListener("click",function(){if(st.done||S.frozen)return;H.start();
  if(!F.full()){say(fb,"info","",F.need);return}
  if(F.ok()){win(fb,P.ok||"");shut();H.floatAt(fb,warm?"+5 XP":st.tries?"+5 XP":"+10 XP");onDone();return}
  if(F.val()===last){say(fb,"bad","Цю відповідь уже перевірено.",st.tries>1?P.hint:ask(P,F.bad()));return}
  last=F.val();st.tries++;var b=F.bad();wr(b);H.hurt(card);H.hud();
  if(st.tries===1)say(fb,"bad","Ще не так. Подумай:",ask(P,b));
  else if(st.tries===2)say(fb,"bad","Підказка:",P.hint||"");
  else if(warm||!P.n){shut(!warm);F.show();st.pts=0;say(fb,"info","Розбираємо:",P.why||"");onDone()}
  else{F.lock();F.show();btn.disabled=true;acts.hidden=true;say(fb,"info","Розбираємо:",P.why||"");next()}});

 /* третя помилка: правильну відповідь показано, тому бал дає вже нове завдання */
 function next(){var n=P.n,N=field(n,opts.seed+31),f2=el("div",{"aria-live":"polite"}),b2=el("button",{class:"btn",type:"button"},"Перевірити"),a2=el("div",{class:"actions"},b2),t2=0,l2=null;
  var box=el("div",{class:"ots-new"},el("h4",{},"Тепер схоже завдання"),el("p",{class:"q"},n.q),N.node,f2,a2);N.enter=function(){b2.click()};card.insertBefore(box,acts);
  b2.addEventListener("click",function(){if(st.done||S.frozen)return;H.start();if(!N.full()){say(f2,"info","",N.need);return}
   if(N.ok()){win(f2,"");N.lock();a2.hidden=true;shut();onDone();return}
   if(N.val()===l2){say(f2,"bad","Цю відповідь уже перевірено.",n.hint);return}
   l2=N.val();t2++;st.tries++;var b=N.bad();wr({w:"Нове завдання: "+b.w});H.hurt(box);H.hud();
   if(t2===1)say(f2,"bad","Ще не так. Підказка:",n.hint||"");
   else{N.lock();N.show();a2.hidden=true;st.pts=0;shut(true);say(f2,"info","Розбираємо:",n.why||"","Цю вправу розбери з учителем. Решту роби далі.");onDone()}})}
 return card};

/* ---------- оцінка ---------- */
var r1=function(x){return Math.round(x*10+1e-6)/10},dec=function(x){return String(r1(x)).replace(".",",")};
function bal(x){var s=dec(x);return s+(/,/.test(s)?" бала":(function(n){var a=n%10,b=n%100;return a===1&&b!==11?" бал":a>1&&a<5&&(b<12||b>14)?" бали":" балів"})(+s))}
O.grade=function(NORM,T){var m=O.mode,n=L.ex.length,I=S.m.items||[],fin=!!S.tEnd,X=L.ex.map(function(e,i){return S.ex[i]||{tries:0,pts:0}});
 if(m==="k"&&fin&&!O.sum){O.sum=1;X.forEach(function(s,i){s.pts=s.right?1:0;s.tries=s.ans!=null&&!s.right?1:0;if(s.right)S.xp+=10;if(s.w)(window.__WR=window.__WR||[]).push({c:"В"+(i+1),a:String(s.w.w||"").slice(0,70)})})}
 var p=X.reduce(function(a,s){return a+(s.pts||0)},0),E=p/n,M=m==="n"||m==="b"?(I.length?I.filter(function(x){return x.done&&!x.skip}).length/I.length:0):Math.max(0,Math.min(1,S.m.score||0));
 var er=X.reduce(function(a,s){return a+Math.min(2,s.tries||0)},0)+I.reduce(function(a,x){return a+Math.min(2,x.err||0)},0);
 var a=r1(7.2*E),b=r1(4.8*M),pt=m==="k"&&O.time&&T>NORM*1.5?1:0,tot=r1(a+b-pt),g=Math.max(1,Math.min(12,Math.round(tot+1e-6)));
 var any=p>0||M>0||m==="k"&&fin;if(m==="b"||m==="k"&&!fin||!any)g=null;
 return{grade:g,exPts:p,E:E,M:M,P:.6*E+.4*M,errors:er,errPen:0,timePen:pt,T:T,tooFast:any&&T>0&&T<NORM*.3,a:a,b:b,tot:tot,mode:m}};
var WAIT="Правильні відповіді відкриє вчитель, коли закінчать усі.";
/* один рядок для учня: з чого склалася оцінка */
function line(r){var w=(L.mission.tab||"Місія").toLowerCase(),d=vals(S.ex).filter(function(s){return s.done}).length;
 if(r.mode==="b")return O.given?"Контрольну вже здано: "+O.given.g+" з 12. "+(O.open?"Розбір твоїх відповідей у вкладці «Вправи».":WAIT):"Це урок без оцінки. Зроблено вправ: "+d+" з "+L.ex.length+".";
 if(r.mode==="k"&&r.grade==null)return"Є відповіді на "+d+" з "+L.ex.length+" вправ. Оцінка буде, коли завершиш.";
 if(r.grade==null)return"Оцінка з'явиться після першої вправи.";
 var s="Вправи дали "+bal(r.a)+" із 7,2, "+w+" "+bal(r.b)+" із 4,8";if(r.timePen)s+=", за час знято 1";
 s+=r.tot<1?". Найменша оцінка 1.":". Разом "+dec(r.tot)+", тож оцінка "+r.grade+".";return s}
O.res=function(r){var $=function(i){return document.getElementById(i)},m=O.mode,pen=$("rPen"),tile=$("rGrade").parentNode,d=vals(S.ex).filter(function(s){return s.done}).length;
 tile.hidden=m==="b";if(m==="k"&&r.grade==null){$("rLvl").textContent="після завершення";$("rErr").textContent="—"}
 if(m==="k"&&r.grade==null||m==="b")$("rEx").textContent=d+" з "+L.ex.length;
 $("rNorm").textContent=O.time?"до "+Math.round((L.norm.ex+L.norm.mission)*1.5)+" хв без зниження":"на оцінку не впливає";
 pen.textContent="";pen.className="ots-line";pen.append(line(r)+(S.attempt>1&&m!=="b"?" Спроба "+S.attempt+".":""));if(r.tooFast&&m!=="b"&&S.frozen)pen.append(H.el("div",{class:"warnline"},"⚠ занадто швидко"));
 $("finish").textContent=m==="b"?"Завершити урок":"Завершити й отримати оцінку";
 if(O.given)$("finish").hidden=$("sendbox").hidden=true;
 if(m==="k"&&S.frozen){$("again").hidden=!!(ls("live"));if(!O.open){bar.textContent=WAIT;bar.hidden=false;pen.append(H.el("p",{class:"ots-more"},WAIT));H.renderEx()}else if(!$("otsR")){var b=H.el("button",{class:"btn",id:"otsR",type:"button"},"Розібрати відповіді");b.addEventListener("click",function(){H.showTab("ex");scrollTo({top:0})});$("finish").after(b);document.documentElement.classList.add("ots-rev");bar.textContent="Розбір контрольної: оцінка вже не зміниться.";bar.hidden=false;H.renderEx()}}};
/* рядок на фініші майстерні */
O.fin=function(g){var d=vals(S.ex).filter(function(s){return s.done}).length,n=L.ex.length;
 if(O.mode==="b")return"Майстерню зроблено! Вправ зроблено "+d+" з "+n+".";if(O.mode==="k")return"Є відповіді на "+d+" з "+n+" вправ. Оцінка буде, коли завершиш.";
 return"Твоя оцінка зараз: "+(g&&g.grade!=null?g.grade:"—")+" з 12."+(d<n?" Зроблено вправ "+d+" з "+n+", решта її підніме.":"")};
O.hints=function(){return O.mode!=="k"};

/* ---------- сторінка ---------- */
var NOTE={z:"З першої спроби вправа дає 1 бал. Якщо помилишся, але дійдеш до відповіді, буде пів бала.",n:"",k:"",b:""},
 TOP={z:"",n:"Навчальний урок: помилки оцінку не знижують.",k:"Контрольна: правильні відповіді побачиш, коли "+(ls("live")?"їх відкриє вчитель.":"завершиш."),b:"Урок без оцінки: пробуй спокійно."};
var note=null,bar=null;
function paint(){if(note){note.textContent=NOTE[O.mode];note.hidden=!NOTE[O.mode]}
 var t=O.given?"Контрольну здано: "+O.given.g+" з 12. "+(O.open?"Ось розбір твоїх відповідей.":WAIT):TOP[O.mode]+(O.time?" Час теж рахується.":"");bar.textContent=t;bar.hidden=!t;document.documentElement.classList.toggle("ots-t",!!O.time);document.documentElement.classList.toggle("ots-hold",!!O.given&&!O.open)}
O.init=function(h){H=h;S=h.S;var ex=document.getElementById("p-ex");note=ex.querySelector("p.muted");bar=h.el("p",{class:"ots-top",role:"status"});ex.prepend(bar);paint();if(O.given&&O.given.a)L.ex.forEach(function(e,i){S.ex[i]={tries:0,done:true,pts:0,ans:O.given.a[i]}});
 var f=document.getElementById("finish"),arm=0;
 /* контрольна: спершу сказати, скільки вправ без відповіді */
 f.addEventListener("click",function(e){var n=O.mode==="k"?L.ex.length-vals(S.ex).filter(function(s){return s.ans!=null}).length:0;if(n&&!arm){arm=1;setTimeout(function(){arm=0},6000);e.stopImmediatePropagation();document.getElementById("rPen").textContent="Без відповіді: "+n+(n===1?" вправа":n<5?" вправи":" вправ")+". Натисни ще раз, якщо все одно завершуєш."}},true);
 f.addEventListener("click",function(){var me=ls("live"),r=S.frozen;if(O.mode==="k"&&r&&r.grade!=null&&me&&me.code){var o=ls("ots-k")||{},k=Object.keys(o);if(k.length>40)delete o[k[0]];o[me.code+PATH]={g:r.grade,t:Date.now(),a:L.ex.map(function(e,i){var s=S.ex[i];return s&&s.ans!=null?s.ans:null})};ls("ots-k",o)}if(O.mode==="b"&&S.frozen)document.getElementById("jMsg").textContent="Урок завершено. Впиши прізвище, ім'я та клас і натисни «Надіслати вчителю».";if(O.mute)document.getElementById("sendbox").hidden=true})};
var css=document.createElement("style");css.textContent=
".ots .fb{font-size:17px;line-height:1.45}.ots .fb b{font-weight:800}.ots-more{margin:6px 0 0}.card.ots .gx-react,.card.ots .gx-stamp{display:none!important}"+
".ots-top{margin:0;padding:8px 12px;border-radius:10px;background:var(--surface-2);color:var(--ink);font-weight:800;font-size:16px}"+
".ots-line{font-size:18px;line-height:1.45;font-weight:700;color:var(--ink);background:var(--surface-2);border-radius:12px;padding:12px 14px}"+
"html:not(.ots-t) .hud .over{color:inherit}"+
".ots .opt:disabled,.ots .chip:disabled,.ots-p:disabled{opacity:1;cursor:default;color:var(--ink)}body .ots .opt.ok,body .ots .chip.ok,.ots-p.ok{border-color:var(--ok)!important;background:var(--ok-bg)!important}body .ots .opt.no,body .ots .chip.no,.ots-p.no{border-color:var(--bad)!important;background:var(--bad-bg)!important}"+
".ots .opt.ok::after{content:\" ✓\";color:var(--ok);font-weight:800}.ots .opt.no::after{content:\" ✕\";color:var(--bad);font-weight:800}"+
"table.err tr.ots-e td{background:var(--bad-bg)}table.err tr.ots-e td:first-child::before{content:\"✕ \";color:var(--bad);font-weight:800}html.ots-rev #frzT,html.ots-hold #p-ex>:not(.ots-top){display:none!important}"+
".ots-m2,.ots-pairs,.ots-bank{display:grid;gap:8px;grid-template-columns:minmax(0,1fr)}.ots-p{font:inherit;text-align:left;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.5fr);gap:4px 12px;align-items:center;background:var(--surface-2);color:var(--ink);border:2px solid transparent;border-radius:var(--r-md,12px);padding:10px 12px;cursor:pointer;min-height:48px}.ots-p span{font-weight:600;border-left:3px solid var(--line);padding-left:10px}.ots-p .nil{color:var(--muted)}.ots-p.cur{border-color:var(--class)}"+
".ots-bank{border-top:1px dashed var(--line);padding-top:10px}@media(min-width:620px){.ots-bank{grid-template-columns:repeat(2,minmax(0,1fr))}}@media(max-width:480px){.ots-p{grid-template-columns:1fr}.ots-p span{border-left:0;padding-left:0}}"+
".ots-new{display:grid;gap:12px;border-top:3px solid var(--class);padding-top:12px;grid-template-columns:minmax(0,1fr)}.ots-new h4{margin:0;font:800 17px var(--f-body);color:var(--class)}"+
".card.ots.ots-no{border-color:var(--warn);border-top-color:var(--warn)}.card.ots.done>.skipx{display:none}body .gx>.card.ots.done::after{display:none}body .gx>.card.ots.done{padding-bottom:16px}";
document.head.append(css);
})();
