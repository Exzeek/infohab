/* Бонус-завдання в окремих уроках: «Склади програму» (SortableJS), «Алгоритм → блок-схема» (Mermaid),
   «Блоки → Python» (Blockly). Бібліотеку вантажимо, лише коли учень доходить до картки.
   Завдання не впливають на оцінку уроку — це окрема практика з власним відгуком. */
(function(){
"use strict";
if(window.__bonus)return;window.__bonus=1;
var LID=(location.pathname.split("/")[2]||"");
var CFG={
 Lt545dW26fMfAtE77xn2Zw:{k:"prog",id:"square"},
 BthrPx2m7pB7yw56xBuZKz:{k:"prog",id:"garden"},
 "1ezp2MoThUgCGzbrSCNRPf":{k:"blockly"},
 HmaTwnuhJTRWrvV7fWCK9H:{k:"flow",id:"farm"},
 Np4ecwgvB8Y8UhuvHeDwjB:{k:"flow",id:"temp"}
}[LID];
if(!CFG)return;
var V="/site/vendor/";
function load(srcs){return srcs.reduce(function(p,src){return p.then(function(){return new Promise(function(res,rej){
 if(document.querySelector('script[data-bx="'+src+'"]'))return res();var s=document.createElement("script");s.src=V+src;s.dataset.bx=src;s.onload=res;s.onerror=rej;document.head.appendChild(s)})})},Promise.resolve())}
function tok(n,d){var v=getComputedStyle(document.body).getPropertyValue(n).trim();return v||d}
function acc(){return tok("--class",tok("--cls",tok("--accent","#2f5bea")))}
function accText(){return tok("--class-text",tok("--cls",acc()))}
function isDark(){var t=document.documentElement.dataset.theme;return t?t==="dark":matchMedia("(prefers-color-scheme:dark)").matches}
var RM=matchMedia("(prefers-reduced-motion:reduce)").matches;
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}

var st=document.createElement("style");st.textContent=
 ".bx{background:var(--surface);color:var(--ink);border:1px solid var(--line);border-top:5px solid var(--bx-c);border-radius:16px;padding:16px;margin:16px 0;box-shadow:0 4px 0 var(--line);font-family:var(--f-body,Nunito,system-ui,sans-serif)}"+
 ".bx h2{font:700 1.15rem/1.25 var(--f-display,Unbounded,system-ui);margin:6px 0 8px;color:var(--ink)}"+
 ".bx-tag{display:inline-block;font:700 13px var(--f-body,system-ui);background:var(--surface-2);color:var(--muted);border-radius:999px;padding:3px 10px}"+
 ".bx-q{font:800 18px/1.4 var(--f-body,system-ui);margin:0 0 10px}.bx-n{font-size:14px;color:var(--muted);margin:0 0 8px}"+
 ".bx-wait{color:var(--muted);font-size:15px}"+
 ".bx .bx-btn{display:inline-flex;align-items:center;gap:6px;border:0;border-radius:12px;padding:10px 16px;font:800 16px var(--f-body,system-ui);background:var(--bx-ct);color:var(--bx-on);cursor:pointer;box-shadow:0 3px 0 color-mix(in srgb,var(--bx-ct) 60%,#000)}"+
 ".bx .bx-btn.gh{background:var(--surface-2);color:var(--ink);box-shadow:0 3px 0 var(--line)}.bx .bx-btn:active{transform:translateY(2px);box-shadow:none}"+
 ".bx .bx-row{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin:12px 0 0}"+
 ".bx-fb{display:flex;gap:10px;align-items:flex-start;border-radius:12px;padding:12px 14px;font:700 16px/1.45 var(--f-body,system-ui);margin:12px 0 0;border:1px solid var(--line);color:var(--ink)}"+
 ".bx-fb:empty{display:none}.bx-fb.ok{background:var(--ok-bg);border-color:var(--ok)}.bx-fb.bad{background:var(--bad-bg);border-color:var(--bad)}.bx-fb b{font-size:20px;line-height:1}"+
 ".bx-py{font:600 14px/1.55 var(--f-mono,ui-monospace,monospace);background:var(--surface-2);color:var(--ink);border-radius:12px;padding:10px 12px;white-space:pre;overflow-x:auto;margin:10px 0 0}"+
 /* Sortable */
 ".bx-z{background:var(--surface-2);border-radius:12px;padding:8px;min-height:56px;display:flex;flex-direction:column;gap:6px}.bx-z.bank{flex-direction:row;flex-wrap:wrap}"+
 ".bx-b{display:flex;align-items:center;gap:8px;background:var(--surface);color:var(--ink);border:2px solid var(--line);border-left:6px solid var(--bx-c);border-radius:12px;padding:9px 10px;font:700 16px/1.3 var(--f-body,system-ui);touch-action:none;user-select:none;cursor:grab}"+
 ".bank .bx-b{flex:1 1 auto}.bx-b.loop{flex-direction:column;align-items:stretch;border-left-color:var(--warn)}.bx-b.loop>.hd{display:flex;align-items:center;gap:8px}"+
 ".bx-b .slot{min-height:44px;margin:6px 0 0 8px;border:2px dashed var(--line);border-radius:10px;padding:6px;display:flex;flex-direction:column;gap:6px}.bank .bx-b .slot,.bank .bx-b .x{display:none}"+
 ".bx-b .x{margin-left:auto;border:0;background:var(--surface-2);color:var(--ink);border-radius:8px;width:32px;height:32px;font:800 16px var(--f-body,system-ui);cursor:pointer;flex:0 0 auto}"+
 ".bx-gh{opacity:.45}.bx-z.prog:empty::before,.bx-b .slot:empty::before{content:attr(data-empty);color:var(--muted);font:600 14px var(--f-body,system-ui);padding:6px}"+
 ".bx-garden{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:12px 0 0}.bx-bed{background:color-mix(in srgb,#8d6e63 22%,var(--surface));border-radius:12px;padding:8px;text-align:center}.bx-bed small{display:block;color:var(--muted);font-weight:700;font-size:14px}.bx-pl{font-size:28px;line-height:1.2}"+
 ".bx-svg{display:block;margin:12px auto 0;max-width:260px;width:100%;background:var(--surface-2);border-radius:12px}"+
 /* Mermaid */
 ".bx textarea{width:100%;min-height:170px;resize:vertical;background:var(--surface-2);color:var(--ink);border:1px solid var(--line);border-radius:12px;padding:10px 12px;font:600 15px/1.6 var(--f-mono,ui-monospace,monospace)}"+
 ".bx-help{font-size:14px;color:var(--muted);margin:8px 0 0;padding-left:18px}.bx-help code{font:600 14px var(--f-mono,monospace);background:var(--surface-2);border-radius:6px;padding:1px 5px}"+
 ".bx-chart{background:var(--surface);border:1px solid var(--line);border-radius:12px;padding:10px;margin:12px 0 0;overflow-x:auto;text-align:center;min-height:120px}.bx-chart svg{max-width:100%;height:auto}"+
 /* Blockly */
 ".bx-ws{height:380px;border:1px solid var(--line);border-radius:12px;overflow:hidden}"+
 ".bx-stage{display:grid;grid-template-columns:repeat(5,1fr);gap:4px;background:color-mix(in srgb,#fab005 14%,var(--surface));border-radius:12px;padding:8px;margin:12px 0 0;max-width:320px}"+
 ".bx-cell{aspect-ratio:1;border-radius:8px;background:var(--surface);display:grid;place-items:center;font-size:24px}.bx-cell.hive{background:color-mix(in srgb,#fab005 30%,var(--surface))}"+
 ".bx .blocklyToolboxCategoryLabel,.bx .blocklyTreeLabel{font:700 14px var(--f-body,system-ui)!important;color:var(--ink)!important}";
document.head.appendChild(st);

/* ---------- картка ---------- */
var T={prog:{square:"Кіт малює квадрат",garden:"Робот-садівник: цикл у циклі"},flow:{farm:"Напиши алгоритм — побач блок-схему",temp:"Розгалуження: від тексту до блок-схеми"},blockly:{x:"Бджілка: блоки → Python"}};
var Q={square:"Склади програму, за якою кіт намалює квадрат. Програма має бути не довшою за 3 блоки.",
 garden:"Робот має полити всі 6 рослин: 3 грядки, на кожній по 2 рослини. Склади програму не довшу за 4 блоки.",
 farm:"Мікроферма: датчик міряє вологість ґрунту. Якщо вологість менша за 30, робот поливає грядку, інакше — пише «Полив не потрібен». Опиши алгоритм рядками.",
 temp:"Термометр-помічник: користувач вводить температуру тіла. Якщо вона більша за 37, програма пише «Залишайся вдома», інакше — «Можна до школи». Опиши алгоритм рядками.",
 blockly:"Бджілка має зібрати нектар з усіх трьох квіток і повернутися у вулик. Склади програму з блоків — під полем одразу видно, як вона виглядає на Python."};
var card=document.createElement("section");card.className="bx";card.setAttribute("aria-labelledby","bxH");
card.innerHTML='<span class="bx-tag">⭐ Бонус · окреме завдання, на оцінку не впливає</span><h2 id="bxH">'+esc(CFG.k==="blockly"?T.blockly.x:T[CFG.k][CFG.id])+'</h2><p class="bx-q">'+esc(Q[CFG.id||CFG.k])+'</p><div class="bx-body"><p class="bx-wait">Завдання завантажиться, щойно ти до нього дійдеш…</p></div><div class="bx-fb" id="bxFb" aria-live="polite"></div>';
function colors(){card.style.setProperty("--bx-c",acc());card.style.setProperty("--bx-ct",accText());card.style.setProperty("--bx-on",isDark()?"#11141b":"#fff")}
function place(){var ex=document.getElementById("exList"),stg=document.getElementById("stage");
 if(ex)ex.parentNode.insertBefore(card,ex.nextSibling);else if(stg)(stg.closest(".card")||stg).insertAdjacentElement("afterend",card);else (document.querySelector("main")||document.body).appendChild(card);colors()}
function fb(ok,msg){var f=card.querySelector("#bxFb");f.className="bx-fb "+(ok?"ok":"bad");f.innerHTML="<b>"+(ok?"✓":"✗")+"</b><span>"+msg+"</span>"}
var body=function(){return card.querySelector(".bx-body")};
var started=false;
function start(){if(started)return;started=true;
 (CFG.k==="prog"?load(["Sortable.min.js"]).then(prog):CFG.k==="flow"?load(["mermaid.tiny.js"]).then(flow):load(["blockly_compressed.js","blocks_compressed.js","python_compressed.js","blockly-uk.js"]).then(blockly))
 .catch(function(){body().innerHTML='<p class="bx-wait">Не вдалося завантажити завдання. Перевір інтернет і онови сторінку.</p>'})}

/* ---------- 1. Склади програму (SortableJS) ---------- */
var PROG={
 square:{blocks:[["move","🐱 перемістити на 10 кроків"],["turn","↻ поворот на 90°"],["say","💬 говорити «Привіт!»"],["rep","🔁 повторити 4 рази",4],["rep","🔁 повторити 2 рази",2]],
  py:{move:"forward(10)",turn:"right(90)",say:'say("Привіт!")'},max:3,
  run:function(p){var x=0,y=0,d=0,pts=[[0,0]],say=0,n=0,err="";
   (function go(p){p.forEach(function(b){if(err)return;if(++n>300){err="Програма не зупиняється.";return}
    if(b.a==="rep"){for(var i=0;i<b.n;i++)go(b.body)}else if(b.a==="move"){x+=[1,0,-1,0][d];y+=[0,1,0,-1][d];pts.push([x,y])}else if(b.a==="turn")d=(d+1)%4;else say=1})})(p);
   var key=pts.map(function(q){return q.join(",")}),closed=pts.length===5&&x===0&&y===0&&new Set(key.slice(0,4)).size===4;
   var xs=pts.map(function(q){return q[0]}),ys=pts.map(function(q){return q[1]}),mx=Math.min.apply(0,xs),my=Math.min.apply(0,ys),W=Math.max(1,Math.max.apply(0,xs)-mx),H=Math.max(1,Math.max.apply(0,ys)-my),sc=Math.min(160/W,160/H,80);
   var path=pts.map(function(q,i){return(i?"L":"M")+(30+(q[0]-mx)*sc)+" "+(30+(q[1]-my)*sc)}).join(" ");
   var svg='<svg class="bx-svg" viewBox="0 0 220 220" role="img" aria-label="Малюнок кота"><path d="'+path+'" fill="none" stroke="'+acc()+'" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><text x="'+(30+(x-mx)*sc)+'" y="'+(36+(y-my)*sc)+'" font-size="26" text-anchor="middle">🐱</text></svg>';
   var msg,ok=false;
   if(err)msg=err;else if(pts.length<2)msg="Кіт не зробив жодного кроку. Додай «перемістити».";
   else if(closed&&say)msg="Квадрат є, але «говорити» тут зайве.";
   else if(closed&&n>this.max&&!p.some(function(b){return b.a==="rep"}))msg="Квадрат є! Але програма довга. Зберіть однакові кроки в «повторити».";
   else if(closed&&count(p)>this.max)msg="Квадрат є! Скороти програму до 3 блоків.";
   else if(closed){ok=true;msg="Чудово! «Повторити 4 рази» робить 4 сторони й 4 повороти — і всього 3 блоки."}
   else if(pts.length===5)msg="Кіт пройшов 4 кроки, але не повернувся на старт. Чи після кожного кроку є поворот?";
   else msg="Кроків: "+(pts.length-1)+". У квадрата 4 сторони — скільки разів треба повторити?";
   return{html:svg,ok:ok,msg:msg}}},
 garden:{blocks:[["water","💧 Полий рослину й зроби крок"],["next","➡️ Перейди до наступної грядки"],["seed","🌱 Посади насінину"],["rep","🔁 Повтори 3 рази",3],["rep","🔁 Повтори 2 рази",2]],
  py:{water:"water()",next:"next_bed()",seed:"plant()"},max:4,
  run:function(p){var s={b:0,i:0,w:[0,0,0,0,0,0],n:0,seed:0,err:""};
   (function go(p){for(var k=0;k<p.length&&!s.err;k++){var x=p[k];if(++s.n>200){s.err="Програма не зупиняється.";return}
    if(x.a==="rep"){for(var r=0;r<x.n&&!s.err;r++)go(x.body)}
    else if(x.a==="water"){if(s.b>2){s.err="Робот пішов за межі городу: грядок лише 3. Перевір, коли він переходить до наступної грядки.";return}if(s.i>1){s.err="На грядці лише 2 рослини, а робот пробує полити третю. Скільки разів треба поливати на одній грядці?";return}s.w[s.b*2+s.i]++;s.i++}
    else if(x.a==="next"){s.b++;s.i=0}else s.seed=1}})(p);
   var h='<div class="bx-garden">';for(var b=0;b<3;b++){h+='<div class="bx-bed"><small>Грядка '+(b+1)+'</small>';for(var i=0;i<2;i++){var w=s.w[b*2+i];h+='<div class="bx-pl" aria-label="'+(w?"полита":"суха")+'">'+(w>1?"🌊":w?"🌿":"🥀")+'</div>'}h+="</div>"}h+="</div>";
   var all=s.w.every(function(v){return v===1}),over=s.w.some(function(v){return v>1}),n=count(p),msg,ok=false;
   if(s.err)msg=s.err;else if(over)msg="Деякі рослини полито двічі — їх залило. Перевір, скільки разів повторюється полив.";
   else if(!all)msg="Полито "+s.w.filter(Boolean).length+" з 6. Чого бракує, щоб робот дійшов до всіх грядок?";
   else if(s.seed)msg="Усе полито, але насінина зайва: у завданні про неї нічого.";
   else if(n>4)msg="Усе полито! Але програма має "+n+" блоків. Спробуй вкласти один «Повтори» в інший, щоб було не більше 4.";
   else{ok=true;msg="Чудово! Цикл у циклі: 3 грядки × 2 рослини = 6 поливів, і лише "+n+" блоки."}
   return{html:h,ok:ok,msg:msg}}}};
function count(p){return p.reduce(function(s,x){return s+1+(x.body?count(x.body):0)},0)}
function prog(){var C=PROG[CFG.id];
 body().innerHTML='<p class="bx-n">Перетягни блоки в програму або натисни на блок, щоб додати його в кінець. Блок можна вкласти в «повторити». Щоб прибрати блок — натисни ×.</p>'+
  '<div class="bx-z bank" aria-label="Блоки">'+C.blocks.map(function(b){return b[0]==="rep"?'<div class="bx-b loop" data-a="rep" data-n="'+b[2]+'"><div class="hd">'+b[1]+'<button class="x" type="button" aria-label="Прибрати">×</button></div><div class="slot" data-empty="вклади сюди блоки"></div></div>':'<div class="bx-b" data-a="'+b[0]+'">'+b[1]+'<button class="x" type="button" aria-label="Прибрати">×</button></div>'}).join("")+'</div>'+
  '<h2 style="font-size:1rem;margin-top:14px">Твоя програма</h2><div class="bx-z prog" data-empty="Перетягни сюди перший блок"></div>'+
  '<div class="bx-row"><button class="bx-btn" type="button" data-r>▶ Запустити</button><button class="bx-btn gh" type="button" data-c>Очистити</button></div><div class="bx-out"></div><div class="bx-py" aria-label="Та сама програма на Python"></div>';
 var bank=card.querySelector(".bank"),pg=card.querySelector(".prog");
 var opt={group:{name:"bx",pull:true,put:true},animation:RM?0:150,forceFallback:true,fallbackTolerance:3,ghostClass:"bx-gh",fallbackOnBody:true,swapThreshold:.6,emptyInsertThreshold:12,onAdd:function(e){prep(e.item);upd()},onUpdate:upd,onRemove:upd};
 function prep(el){el.querySelectorAll(".slot").forEach(function(s){if(!s._bx){s._bx=1;Sortable.create(s,opt)}})}
 Sortable.create(bank,{group:{name:"bx",pull:"clone",put:true},sort:false,animation:RM?0:150,forceFallback:true,fallbackTolerance:3,onAdd:function(e){e.item.remove();upd()}});
 Sortable.create(pg,opt);
 bank.addEventListener("click",function(e){var b=e.target.closest(".bx-b");if(!b)return;var c=b.cloneNode(true);c.querySelectorAll(".slot").forEach(function(s){s.innerHTML=""});pg.appendChild(c);prep(c);upd()});
 pg.addEventListener("click",function(e){var x=e.target.closest(".x");if(x){x.closest(".bx-b").remove();upd()}});
 function parse(z){return[].map.call(z.children,function(b){return b.dataset.a==="rep"?{a:"rep",n:+b.dataset.n,body:parse(b.querySelector(".slot"))}:{a:b.dataset.a}})}
 function py(p,ind){ind=ind||"";if(!p.length)return ind+"pass";return p.map(function(x){return x.a==="rep"?ind+"for _ in range("+x.n+"):\n"+py(x.body,ind+"    "):ind+C.py[x.a]}).join("\n")}
 function upd(){var p=parse(pg);card.querySelector(".bx-py").textContent="# та сама програма на Python\n"+(p.length?py(p):"")}
 card.querySelector("[data-c]").onclick=function(){pg.innerHTML="";card.querySelector(".bx-out").innerHTML="";card.querySelector("#bxFb").innerHTML="";upd()};
 card.querySelector("[data-r]").onclick=function(){var p=parse(pg);if(!p.length)return fb(false,"Програма порожня. Перетягни перший блок.");var r=C.run(p);card.querySelector(".bx-out").innerHTML=r.html;fb(r.ok,r.msg)};
 upd()}

/* ---------- 2. Алгоритм → блок-схема (Mermaid) ---------- */
var FLOW={
 farm:{start:"початок\nвведи вологість\nякщо вологість < 30\nтак: виведи «Полив не потрібен»\nні: полий грядку\nкінець",
  inRe:/волог/,num:"30",rel:"lt",yes:function(n){return n.k==="act"&&/поли/i.test(n.t)},no:function(n){return n.k==="io"&&/не потрібен/i.test(n.t)},
  wrong:"Гілки переплутано: поливати треба тоді, коли вологість менша за 30.",ok:"Блок-схема правильна: введення, умова з двома гілками й кінець."},
 temp:{start:"початок\nвведи температуру\nякщо температура > 37\nтак: виведи «Можна до школи»\nні: виведи «Залишайся вдома»\nкінець",
  inRe:/температ/,num:"37",rel:"gt",yes:function(n){return n.k==="io"&&/вдома/i.test(n.t)},no:function(n){return n.k==="io"&&/школ/i.test(n.t)},
  wrong:"Гілки переплутано: «Залишайся вдома» — коли температура більша за 37.",ok:"Блок-схема правильна! Так само пишуть if … else … у Python."}};
function kind(s){var l=s.toLowerCase();return{k:/^(початок|кінець)$/.test(l)?"term":/^(введи|виведи)(\s|$)/.test(l)?"io":"act",t:s}}
function parseFlow(t){var L=t.split("\n").map(function(s){return s.trim()}).filter(Boolean),out=[],i=0;
 while(i<L.length){if(/^якщо\s+/i.test(L[i])){var n={k:"if",t:L[i].replace(/^якщо\s+/i,"").replace(/[?:]$/,""),yes:null,no:null};i++;
   while(i<L.length&&/^(так|ні)\s*:/i.test(L[i])){var m=/^(так|ні)\s*:\s*(.*)$/i.exec(L[i]);n[m[1].toLowerCase()==="так"?"yes":"no"]=kind(m[2]);i++}out.push(n);continue}
  out.push(kind(L[i]));i++}return out}
function q(s){return'"'+String(s).replace(/"/g,"'").replace(/</g,"＜").replace(/>/g,"＞")+'"'}
function shp(id,n){return n.k==="term"?id+"(["+q(n.t)+"])":n.k==="io"?id+"[/"+q(n.t)+"/]":n.k==="if"?id+"{"+q(n.t+"?")+"}":id+"["+q(n.t)+"]"}
function toMer(st){var o=["flowchart TD"],prev=[],c=0;function link(to){prev.forEach(function(p){o.push(p.id+(p.l?' -- "'+p.l+'" --> ':" --> ")+to)})}
 st.forEach(function(n){var id="n"+(c++);o.push(shp(id,n));link(id);
  if(n.k==="if"){prev=[];["yes","no"].forEach(function(b){var lab=b==="yes"?"так":"ні";if(n[b]){var bid="n"+(c++);o.push(shp(bid,n[b]));o.push(id+' -- "'+lab+'" --> '+bid);prev.push({id:bid})}else prev.push({id:id,l:lab})})}else prev=[{id:id}]});return o.join("\n")}
function flow(){var F=FLOW[CFG.id],seq=0,tm;
 body().innerHTML='<label class="bx-n" for="bxSrc" style="display:block;font-weight:700">Твій алгоритм (кожен крок — новий рядок). Зараз тут чернетка з помилкою — виправ її.</label><textarea id="bxSrc" spellcheck="false">'+esc(F.start)+'</textarea>'+
  '<ul class="bx-help"><li><code>введи …</code>, <code>виведи …</code> — паралелограм (введення/виведення)</li><li><code>якщо …</code>, а далі рядки <code>так: …</code> і <code>ні: …</code> — ромб із розгалуженням</li><li>будь-який інший рядок — дія в прямокутнику</li></ul>'+
  '<div class="bx-chart" aria-live="polite"><p class="bx-wait">Малюю блок-схему…</p></div><div class="bx-row"><button class="bx-btn" type="button" data-k>✓ Перевірити</button></div>';
 var ta=card.querySelector("#bxSrc"),ch=card.querySelector(".bx-chart");
 function init(){var big=matchMedia("(max-width:480px)").matches;mermaid.initialize({startOnLoad:false,securityLevel:"strict",theme:"base",
  flowchart:{htmlLabels:false,curve:"basis",useMaxWidth:true,wrappingWidth:130,nodeSpacing:24,rankSpacing:34,padding:8},
  themeVariables:{fontFamily:"Nunito, system-ui, sans-serif",fontSize:big?"20px":"16px",background:tok("--surface","#fff"),primaryColor:tok("--surface-2","#e9edf5"),primaryBorderColor:acc(),primaryTextColor:tok("--ink","#18202f"),lineColor:tok("--muted","#5b6578"),textColor:tok("--ink","#18202f"),edgeLabelBackground:tok("--surface","#fff"),tertiaryColor:tok("--surface","#fff")}})}
 function draw(){var my=++seq,s=parseFlow(ta.value);if(!s.length){ch.innerHTML='<p class="bx-wait">Напиши перший крок.</p>';return}
  mermaid.render("bxfc"+my,toMer(s)).then(function(r){if(my===seq)ch.innerHTML=r.svg}).catch(function(){if(my===seq)ch.innerHTML='<p class="bx-wait">Не вдалося намалювати: перевір рядок із «якщо».</p>'})}
 ta.addEventListener("input",function(){clearTimeout(tm);tm=setTimeout(draw,350)});
 new MutationObserver(function(){colors();init();draw()}).observe(document.documentElement,{attributes:true,attributeFilter:["data-theme"]});
 card.querySelector("[data-k]").onclick=function(){var s=parseFlow(ta.value),iff=s.filter(function(n){return n.k==="if"})[0],first=s[0],last=s[s.length-1];
  if(!first||first.k!=="term"||!/початок/i.test(first.t))return fb(false,"Блок-схема починається з блоку «початок».");
  if(last.k!=="term"||!/кінець/i.test(last.t))return fb(false,"Останній крок — «кінець».");
  var inp=s.filter(function(n){return n.k==="io"&&/^введи/i.test(n.t)&&F.inRe.test(n.t.toLowerCase())})[0];
  if(!inp)return fb(false,"Звідки алгоритм знає значення з датчика? Додай крок «введи …» перед умовою.");
  if(!iff)return fb(false,"Потрібне розгалуження: рядок «якщо …» і далі «так: …», «ні: …».");
  if(s.indexOf(inp)>s.indexOf(iff))return fb(false,"Спершу значення треба ввести, а потім перевіряти. Перестав «введи …» вище за «якщо».");
  var c=iff.t.toLowerCase();if(!F.inRe.test(c)||c.indexOf(F.num)<0)return fb(false,"Умова має порівнювати це значення з "+F.num+".");
  if(!iff.yes||!iff.no)return fb(false,"У ромба дві гілки. Допиши і «так: …», і «ні: …».");
  var rel=/<|менш/.test(c)?"lt":/>|більш/.test(c)?"gt":"";if(!rel)return fb(false,"Порівняй знаком «<» або «>».");
  var y=iff.yes,n=iff.no;if(rel!==F.rel){var t=y;y=n;n=t}
  if(F.yes(y)&&F.no(n))fb(true,F.ok);else fb(false,F.wrong)};
 init();draw()}

/* ---------- 3. Блоки → Python (Blockly) ---------- */
function blockly(){
 body().innerHTML='<div class="bx-ws" aria-label="Робоче поле блоків"></div><div class="bx-row"><button class="bx-btn" type="button" data-r>▶ Запустити</button><button class="bx-btn gh" type="button" data-s>Показати приклад</button></div><div class="bx-stage" aria-label="Поле Бджілки"></div><div class="bx-py" aria-label="Код Python"></div>';
 if(!Blockly.Blocks.bee_fwd)Blockly.defineBlocksWithJsonArray([
  {type:"bee_fwd",message0:"🐝 лети вперед",previousStatement:null,nextStatement:null,colour:"#c2255c"},
  {type:"bee_turn",message0:"↪ поверни %1",args0:[{type:"field_dropdown",name:"D",options:[["праворуч","R"],["ліворуч","L"]]}],previousStatement:null,nextStatement:null,colour:"#c2255c"},
  {type:"bee_take",message0:"🌼 збери нектар",previousStatement:null,nextStatement:null,colour:"#2f9e4f"}]);
 var G=python.pythonGenerator;G.INDENT="    ";
 G.forBlock.bee_fwd=function(){return"bee.forward()\n"};G.forBlock.bee_turn=function(b){return b.getFieldValue("D")==="R"?"bee.turn_right()\n":"bee.turn_left()\n"};G.forBlock.bee_take=function(){return"bee.take_nectar()\n"};
 function theme(){var d=isDark();return Blockly.Theme.defineTheme("bx"+(d?"d":"l")+Date.now(),{base:Blockly.Themes.Classic,
  componentStyles:{workspaceBackgroundColour:tok("--surface",d?"#1a1f2a":"#fff"),toolboxBackgroundColour:tok("--surface-2",d?"#232a38":"#e9edf5"),toolboxForegroundColour:tok("--ink",d?"#e8ecf4":"#18202f"),flyoutBackgroundColour:tok("--surface-2",d?"#232a38":"#e9edf5"),flyoutForegroundColour:tok("--ink",d?"#e8ecf4":"#18202f"),flyoutOpacity:1,scrollbarColour:tok("--muted","#9aa4b6"),insertionMarkerColour:tok("--accent","#2f5bea"),cursorColour:tok("--accent","#2f5bea")},
  fontStyle:{family:"Nunito, system-ui, sans-serif",weight:"700",size:16}})}
 var narrow=matchMedia("(max-width:560px)").matches;
 var ws=Blockly.inject(card.querySelector(".bx-ws"),{media:V+"blockly-media/",sounds:false,theme:theme(),renderer:"zelos",horizontalLayout:narrow,toolboxPosition:"start",
  zoom:{startScale:narrow?.82:.9,controls:true,wheel:false},trashcan:true,move:{scrollbars:true,drag:true,wheel:false},
  toolbox:{kind:"categoryToolbox",contents:[{kind:"category",name:"🐝 Бджілка",colour:"#c2255c",contents:[{kind:"block",type:"bee_fwd"},{kind:"block",type:"bee_turn"},{kind:"block",type:"bee_take"}]},{kind:"category",name:"🔁 Цикл",colour:"#2f9e4f",contents:[{kind:"block",type:"controls_repeat_ext",inputs:{TIMES:{shadow:{type:"math_number",fields:{NUM:2}}}}}]}]}});
 new MutationObserver(function(){colors();ws.setTheme(theme())}).observe(document.documentElement,{attributes:true,attributeFilter:["data-theme"]});
 var FL=[[2,4],[4,4],[4,2]],HV=[0,4],DX=[1,0,-1,0],DY=[0,1,0,-1];
 function stage(s){var h="";for(var y=0;y<5;y++)for(var x=0;x<5;x++){var f=FL.findIndex(function(p){return p[0]===x&&p[1]===y}),hv=x===HV[0]&&y===HV[1];
  h+='<div class="bx-cell'+(hv?" hive":"")+'">'+(s&&s.x===x&&s.y===y?'<span style="display:inline-block;transform:rotate('+[0,90,180,270][s.d]+'deg) scaleX(-1)">🐝</span>':f>=0?(s&&s.got[f]?"🌸":"🌼"):hv?"🏠":"")+"</div>"}card.querySelector(".bx-stage").innerHTML=h}
 function steps(){var o=[];function walk(b){while(b){var t=b.type;if(t==="controls_repeat_ext"){var nb=b.getInputTargetBlock("TIMES"),n=nb?+nb.getFieldValue("NUM"):0;for(var i=0;i<Math.min(n,20);i++)walk(b.getInputTargetBlock("DO"))}
  else if(t==="bee_fwd")o.push("F");else if(t==="bee_turn")o.push(b.getFieldValue("D"));else if(t==="bee_take")o.push("T");b=b.getNextBlock()}}ws.getTopBlocks(true).forEach(walk);return o}
 function upd(){var c=G.workspaceToCode(ws).trim();card.querySelector(".bx-py").textContent="# Python\n"+(c||"# склади блоки — код з'явиться тут")}
 ws.addChangeListener(function(e){if(!e.isUiEvent)upd()});
 var busy=false;
 card.querySelector("[data-r]").onclick=function(){if(busy)return;busy=true;var S=steps(),s={x:HV[0],y:HV[1],d:0,got:[0,0,0]},k=0,err="";card.querySelector("#bxFb").innerHTML="";
  (function tick(){if(k>=S.length||err){busy=false;var home=s.x===HV[0]&&s.y===HV[1],all=s.got.every(Boolean),rep=ws.getAllBlocks(false).some(function(b){return b.type==="controls_repeat_ext"});
    if(err)return fb(false,err);if(!S.length)return fb(false,"Програма порожня: відкрий «🐝 Бджілка» й перетягни блоки на поле.");
    if(!all)return fb(false,"Зібрано "+s.got.filter(Boolean).length+" з 3 квіток. Де бджілці треба зупинитися й зібрати нектар?");
    if(!home)return fb(false,"Нектар зібрано, але бджілка не повернулася у вулик 🏠.");
    return fb(true,rep?"Усі квітки зібрано, бджілка вдома! Цикл for у Python — це той самий блок «повторити».":"Усі квітки зібрано! Спробуй скоротити програму блоком «повторити» — у Python це цикл for.")}
   var c=S[k++];if(c==="F"){var nx=s.x+DX[s.d],ny=s.y+DY[s.d];if(nx<0||ny<0||nx>4||ny>4)err="Бджілка вилетіла за межі поля. Перевір повороти.";else{s.x=nx;s.y=ny}}
   else if(c==="R")s.d=(s.d+1)%4;else if(c==="L")s.d=(s.d+3)%4;else{var f=FL.findIndex(function(p){return p[0]===s.x&&p[1]===s.y});if(f<0)err="Тут немає квітки — нектар збирати нічого.";else s.got[f]=1}
   stage(s);setTimeout(tick,RM?0:260)})()};
 card.querySelector("[data-s]").onclick=function(){ws.clear();
  function chain(a){if(!a.length)return;var x=a[0],b={type:x[0]};if(x[1])b.fields={D:x[1]};var n=chain(a.slice(1));if(n)b.next={block:n};return b}
  Blockly.serialization.workspaces.load({blocks:{languageVersion:0,blocks:[{type:"controls_repeat_ext",x:16,y:16,inputs:{TIMES:{shadow:{type:"math_number",fields:{NUM:2}}},DO:{block:chain([["bee_fwd"],["bee_fwd"],["bee_take"]])}},
   next:{block:chain([["bee_turn","L"],["bee_fwd"],["bee_fwd"],["bee_take"],["bee_turn","L"],["bee_fwd"],["bee_fwd"],["bee_fwd"],["bee_fwd"],["bee_turn","L"],["bee_fwd"],["bee_fwd"]])}}]}},ws);ws.scrollCenter()};
 stage(null);upd()}

/* ---------- старт ---------- */
function boot(){if(!document.getElementById("exList")&&!document.getElementById("stage"))return setTimeout(boot,300);
 place();new MutationObserver(colors).observe(document.documentElement,{attributes:true,attributeFilter:["data-theme"]});
 if("IntersectionObserver" in window){var io=new IntersectionObserver(function(es){if(es.some(function(e){return e.isIntersecting})){io.disconnect();start()}},{rootMargin:"150px"});io.observe(card)}else start()}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",boot);else boot();
})();
