/* 🛠️ Жива майстерня уроку: сцена весь час перед очима, поруч одне поточне завдання, готове згортається в рядок із ✓.
   Підключення на сторінці уроку (замість вбудованого window.MISSION):
     <script src="/site/maisternia.js"></script><script src="/site/maisternia-<сцена>.js"></script>
   Дані — L.mission: scene:"<сцена>", stages:[…], finale:{…}. Види вправ (stages[].type):
     program — запусти й побач / склади блоки / полагодь: скрипт, який учень складає чи виправляє, і ▶
     collect — збери: речі треба перетягнути на свої місця (або торкнутися речі, а потім місця)
     free    — зроби своє: форму малює сама сцена (scene.free)
     live    — завдання малює сама сцена: SC.stages[stages[].run](S,box,K) → {run?,show?,off?,replay?,halt?}; K дає fail/miss/ok/say/go/bank/predict
   Сцена: MAIST.scenes.<назва>=function(M){return{el,set(стан),act(id,v),begin(),end(),checks:{…},place(…),free(…),finale(…)}}.
   Не Scratch-сцена: scene.plain=true (без прапорця й панелі спрайтів), scene.words — свої слова замість слів концерту.
   Бали: з першої спроби 1, кожна невдала спроба −0,25 (stages[].pen — своє число для довгих вправ), не менше 0,3. Звіт іде тим самим api.report, що й у звичайних місіях. */
window.MAIST={scenes:{},k:1};
window.MISSION=(function(){
"use strict";
let A,C,M,SC,root,L_,R_,sayBox,stepsBox,task,goBtn=null,cur=-1,token=0,busy=false,fast=false,dead=false;
const W=k=>(SC&&SC.words&&SC.words[k])||{demo:"Біт показує, що робить цей блок. Увесь скрипт запускає ▶.",scr:"Скрипт Біта",fin:"🎬 Весь концерт від початку →",play:"Концерт починається!",again:"▶ Зіграти ще раз",live:"Концерт іде…"}[k];
const items=[],scores=[],views=[],STOP={stop:1};let errors=0;
const FLAG='<svg class="ms-fl" viewBox="0 0 20 20" aria-hidden="true"><path d="M4 2v17" stroke="#1b5e20" stroke-width="2.4" stroke-linecap="round"/><path d="M5 3c4-2 6 2 11 0v8c-5 2-7-2-11 0z" fill="#4cbf56" stroke="#1b5e20" stroke-width="1.4"/></svg>';
const h=(...a)=>A.el(...a);

/* ---------- час, рух і звук ---------- */
function wait(ms){return tw(ms,()=>{})}
function tw(ms,f){const t=token;if(fast){f(1);return Promise.resolve()}ms=ms/(MAIST.k||1);
 return new Promise((res,rej)=>{if(M.RM){f(1);setTimeout(()=>t===token?res():rej(STOP),Math.min(ms,350));return}
  const t0=performance.now();(function fr(n){if(t!==token)return rej(STOP);const k=Math.min(1,Math.max(0,(n-t0)/ms));f(k);k<1?requestAnimationFrame(fr):res()})(t0)})}
const snd=(()=>{let c=null,out=null,mute=false;try{mute=localStorage.getItem("ms-mute")==="1"}catch(e){}
 const on=()=>{if(mute||fast)return null;try{if(!c){c=new (window.AudioContext||window.webkitAudioContext)();out=c.createGain();out.gain.value=.5;out.connect(c.destination)}if(c.state==="suspended")c.resume();return c}catch(e){return null}};
 return{get mute(){return mute},toggle(){mute=!mute;try{localStorage.setItem("ms-mute",mute?"1":"0")}catch(e){}return mute},
  note(f,d,type,v){const x=on();if(!x)return;const o=x.createOscillator(),g=x.createGain(),t=x.currentTime;o.type=type||"triangle";o.frequency.setValueAtTime(f,t);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v||.35,t+.015);g.gain.exponentialRampToValueAtTime(.001,t+(d||.4));o.connect(g).connect(out);o.start(t);o.stop(t+(d||.4)+.03)},
  slide(a,b,d,type){const x=on();if(!x)return;const o=x.createOscillator(),g=x.createGain(),t=x.currentTime;o.type=type||"sine";o.frequency.setValueAtTime(a,t);o.frequency.exponentialRampToValueAtTime(b,t+d);g.gain.setValueAtTime(.25,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(out);o.start(t);o.stop(t+d)},
  noise(d,v,hp){const x=on();if(!x)return;const n=Math.floor(x.sampleRate*d),b=x.createBuffer(1,n,x.sampleRate),z=b.getChannelData(0);for(let i=0;i<n;i++)z[i]=(Math.random()*2-1)*Math.pow(1-i/n,1.6);const s=x.createBufferSource(),g=x.createGain(),q=x.createBiquadFilter();q.type="highpass";q.frequency.value=hp||800;g.gain.value=v||.2;s.buffer=b;s.connect(q).connect(g).connect(out);s.start()}}})();

/* ---------- рядок «що сталося» під сценою ---------- */
function say(kind,text){if(fast)return;sayBox.className="ms-say "+(kind||"");sayBox.innerHTML="";sayBox.append(h("span",{class:"ms-ic","aria-hidden":"true"},{ok:"✅",gag:"😄",info:"👉"}[kind]||"👉"),h("span",{},text))}

/* ---------- бали: як у звичайних місіях ---------- */
function rep(fin){const n=C.stages.length,r={score:scores.reduce((a,b)=>a+(b||0),0)/n,errors,items,label:"етапів: "+items.filter(x=>x.done).length+" з "+n};if(fin)r.fin=1;/* підсумок показуємо самі, поруч зі сценою */A.report(r)}
function fail(i,what){if(items[i].done||A.frozen())return;errors++;items[i].err++;try{(window.__WR=window.__WR||[]).push({c:items[i].code,a:String(what||"").replace(/\s+/g," ").trim().slice(0,70)})}catch(e){}rep()}
function finish(i,sc,skip){if(items[i].done||A.frozen())return;if(skip)items[i].skip=true;items[i].done=true;scores[i]=skip?0:Math.max(.3,1-(C.stages[i].pen||.25)*items[i].err);if(!skip)A.xp(Math.round(10+10*scores[i]),stepsBox);rep(items.every(x=>x.done));steps()}

/* ---------- перетягування мишею й пальцем; торкання працює окремо ---------- */
function drag(node,o){node.classList.add("ms-dg");node.addEventListener("pointerdown",e=>{if(e.button||e.target.closest("input,select,.ms-nod"))return;
  const r=node.getBoundingClientRect(),ox=e.clientX-r.left,oy=e.clientY-r.top;let g=null,z=null;
  const hit=(x,y)=>{const n=document.elementFromPoint(x,y);return n&&n.closest("[data-dz]")};
  const mv=q=>{if(q.pointerId!==e.pointerId)return;if(!g){if(Math.hypot(q.clientX-e.clientX,q.clientY-e.clientY)<7)return;g=node.cloneNode(true);g.classList.add("ms-ghost");g.style.width=r.width+"px";document.body.append(g);node.classList.add("ms-from");o.start&&o.start()}
   q.preventDefault();g.style.transform="translate("+(q.clientX-ox)+"px,"+(q.clientY-oy)+"px) rotate(-2deg)";const n=hit(q.clientX,q.clientY);if(n!==z){z&&z.classList.remove("ms-over");z=n;z&&z.classList.add("ms-over")}};
  const up=q=>{if(q.pointerId!==e.pointerId)return;removeEventListener("pointermove",mv);removeEventListener("pointerup",up);removeEventListener("pointercancel",up);if(!g)return;g.remove();node.classList.remove("ms-from");z&&z.classList.remove("ms-over");
   const eat=x=>{x.stopPropagation();x.preventDefault()};addEventListener("click",eat,true);setTimeout(()=>removeEventListener("click",eat,true),0);
   o.end&&o.end();if(q.type==="pointerup"){const n=hit(q.clientX,q.clientY);o.drop(n,q.clientX,q.clientY)}};
  addEventListener("pointermove",mv,{passive:false});addEventListener("pointerup",up);addEventListener("pointercancel",up)})}

/* ---------- скрипт: дані, виконання, редактор ---------- */
let uid=0;const D=id=>C.blocks[id];
const mk=(id,v,kids)=>({id,v:v==null&&D(id).n?D(id).n.def:v,k:++uid,kids:D(id).kids?(kids||[]):undefined});
const from=L=>L.map(x=>typeof x==="string"?mk(x):mk(x.id,x.v,x.kids&&from(x.kids)));
const flat=L=>L.reduce((a,b)=>a.concat(b.kids?flat(b.kids):b),[]);
async function exec(prog,o){o=o||{};const t=++token;let n=0;const lit=b=>{const e=task&&task.querySelector('[data-k="'+b.k+'"]');return on=>e&&!fast&&e.classList.toggle("ms-run",on)};
 const go=async L=>{for(const b of L){if(b.id==="flag")continue;if(t!==token)throw STOP;if(++n>400)return;const l=lit(b);l(true);try{if(b.kids){const N=Math.max(0,Math.min(99,Math.round(+b.v||0)));if(!b.kids.length)await SC.act("empty",N);else for(let i=0;i<N;i++)await go(b.kids)}else await SC.act(b.id,b.v)}finally{l(false)}}};
 try{await go(prog);return t===token}catch(e){if(e===STOP)return false;throw e}}
function stop(){token++;setBusy(false)}
function setBusy(b){busy=b;L_.classList.toggle("ms-busy",b);if(goBtn){goBtn.textContent=b?"⏹ Стоп":goBtn.dataset.t;goBtn.classList.toggle("ghost",b)}}

function editor(S,box,ch){const E={prog:from(S.start||[]),sel:null};const fix=S.mode==="fix",list=h("div",{class:"ms-scrw"}),bank=h("div",{class:"ms-bank"});
 const label=(b,live)=>{const d=D(b.id),s=h("span",{class:"ms-bt"});d.t.split(/(\{n\}|\{f\})/).forEach(p=>{if(p==="{f}")s.append(h("span",{html:FLAG}));else if(p==="{n}"){if(live&&!E.lock){const i=h("input",{type:"text",inputmode:"numeric",maxlength:"2",class:"ms-num",value:String(b.v),"aria-label":"Скільки разів","data-num":b.k});i.addEventListener("input",()=>{b.v=i.value.replace(/\D/g,"");ch("num",b)});i.addEventListener("focus",()=>i.select());i.addEventListener("keydown",e=>{if(e.key==="Enter"){i.blur();run()}});s.append(i)}else s.append(h("i",{class:"ms-num"},String(b.v==null?d.n.def:b.v)))}else if(p)s.append(p)});return s};
 const find=(k,L,up)=>{L=L||E.prog;for(let i=0;i<L.length;i++){if(L[i].k===k)return{L,i,b:L[i],up};if(L[i].kids){const r=find(k,L[i].kids,L[i]);if(r)return r}}return null};
 const used=id=>flat(E.prog).some(b=>b.id===id);
 function add(id,L,i){if(E.lock)return;if(S.once&&used(id))return;const b=mk(id);if(L)L.splice(i,0,b);else{const s=E.sel&&find(E.sel);if(s&&s.b.kids)s.b.kids.push(b);else if(s&&s.up)s.L.splice(s.i+1,0,b);else E.prog.push(b)}
  if(b.kids)E.sel=b.k;draw();ch("add",b,E.prog[E.prog.length-1]===b)}
 function swap(b,id){const n=mk(id);const f=find(b.k);if(!f)return;f.L[f.i]=n;E.sel=null;draw();ch("swap",n)}
 function move(b,d){const f=find(b.k);if(!f)return;const j=f.i+d,lo=f.L===E.prog&&f.L[0].id==="flag"?1:0;if(j<lo||j>=f.L.length)return;f.L.splice(f.i,1);f.L.splice(j,0,f.b);draw();ch("move",b);const n=box.querySelector('[data-k="'+b.k+'"] .ms-tl button['+(d<0?"data-u":"data-d")+']');n&&n.focus({preventScroll:true})}
 function del(b){const f=find(b.k);if(!f)return;f.L.splice(f.i,1);if(E.sel===b.k)E.sel=null;draw();ch("del",b)}
 /* куди саме впав блок: у який список і перед яким сусідом */
 function spot(n,y){const ol=n&&(n.closest(".ms-kids")||n.querySelector(".ms-scr"));if(!ol)return null;const ok=+ol.dataset.o||0,L=ok?find(ok).b.kids:E.prog;let i=0;for(const li of ol.children){if(!li.dataset.k)continue;const r=li.getBoundingClientRect();if(y>r.top+r.height/2)i++}if(L===E.prog&&L[0]&&L[0].id==="flag")i=Math.max(1,i);return{L,i}}
 function item(b,lock){const d=D(b.id),li=h("li",{class:"ms-b c-"+d.c+(E.sel===b.k?" on":"")+(b.kids?" ms-rep":""),"data-k":String(b.k)}),row=h("div",{class:"ms-row"+(lock?"":" ms-hv")},label(b,!lock));li.append(row);
  if(!lock&&!E.lock){if(!S.once){row.setAttribute("tabindex","0");row.setAttribute("role","button");row.setAttribute("aria-pressed",String(E.sel===b.k));const t=e=>{if(e.target.closest("input"))return;E.sel=E.sel===b.k?null:b.k;draw()};row.addEventListener("click",t);row.addEventListener("keydown",e=>{if((e.key==="Enter"||e.key===" ")&&!e.target.closest("input")){e.preventDefault();t(e);const n=box.querySelector('[data-k="'+b.k+'"] .ms-row');n&&n.focus({preventScroll:true})}})}
   drag(row,{drop(n,x,y){const q=n&&n.dataset.dz==="scr"&&spot(document.elementFromPoint(x,y),y);if(!q){if(!fix&&(!n||n.dataset.dz!=="scr"))del(b);return}const f=find(b.k);if(!f||(b.kids&&(q.L===b.kids||flat([b]).some(z=>find(z.k)&&find(z.k).L===q.L))))return;let j=q.i;if(q.L===f.L&&f.i<j)j--;f.L.splice(f.i,1);q.L.splice(j,0,b);draw();ch("move",b)}});
   if(S.once||E.sel===b.k)li.querySelector(".ms-row").append(h("span",{class:"ms-tl ms-nod"},h("button",{type:"button","data-u":"","aria-label":"Вище",onclick:e=>{e.stopPropagation();move(b,-1)}},"↑"),h("button",{type:"button","data-d":"","aria-label":"Нижче",onclick:e=>{e.stopPropagation();move(b,1)}},"↓"),fix?null:h("button",{type:"button","aria-label":"Прибрати",onclick:e=>{e.stopPropagation();del(b)}},"✕")))}
  if(b.kids){const k=h("ol",{class:"ms-kids","data-o":String(b.k)},...b.kids.map(x=>item(x)));if(!b.kids.length)k.append(h("li",{class:"ms-nil"},"сюди — блок, який треба повторити"));li.append(k,h("div",{class:"ms-foot","aria-hidden":"true"}))}
  return li}
 function draw(){list.innerHTML="";const ol=h("ol",{class:"ms-scr"+(S.once?" ms-num-l":"")},...E.prog.map(b=>item(b,b.id==="flag")));const n=E.prog.filter(b=>b.id!=="flag").length;if(!n)ol.append(h("li",{class:"ms-nil"},S.empty||"Тут з'явиться твій скрипт"));list.append(ol);
  bank.innerHTML="";if(!E.lock)S.palette.forEach(id=>{const off=S.once&&used(id);if(off)return;const p=h("button",{type:"button",class:"ms-b ms-p c-"+D(id).c},label({id,v:D(id).n&&D(id).n.def}));p.addEventListener("click",()=>{A.start();if(fix){const s=E.sel&&find(E.sel);if(!s||s.b.id==="flag"||s.b.kids){say("info",s&&s.b.kids?"Тут досить змінити число прямо в блоці.":"Спершу торкнись у скрипті блока, який хочеш замінити.");A.hurt(p);return}swap(s.b,id)}else add(id)});
   drag(p,{drop(n,x,y){if(!n||n.dataset.dz!=="scr")return;A.start();const at=document.elementFromPoint(x,y);if(fix){const li=at.closest("li[data-k]"),f=li&&find(+li.dataset.k);if(f&&f.b.id!=="flag"&&!f.b.kids)swap(f.b,id);else say("info","Поклади запасний блок просто на той, який хочеш замінити.");return}const q=spot(at,y);add(id,q&&q.L,q&&q.i)}});bank.append(p)});
  bank.hidden=bankT.hidden=!bank.children.length}
 const bankT=h("div",{class:"ms-sub"},S.bankT||"Блоки");
 E.freeze=()=>{E.lock=true;E.sel=null;draw()};E.draw=draw;list.dataset.dz="scr";box.append(...(fix?[list,bankT,bank]:[bankT,bank,h("div",{class:"ms-sub"},S.scrT||W("scr")),list]));draw();return E}

/* ---------- види вправ ---------- */
const T={
 program(S,i,box){const V={runs:0,pred:null};let edited=false,last=0;
  const E=editor(S,box,(what,b,tail)=>{edited=true;stop();if(S.live){(async()=>{fast=true;SC.set(S.setup);const all=E.prog.slice(),z=what==="add"&&tail?all.pop():null;await exec(all);fast=false;if(z){say("info","Біт одразу пробує…");SC.begin();if(await exec([z]))tryDone(S,E)}else{SC.begin();tryDone(S,E)}})().catch(()=>{}).finally(()=>{fast=false});return}
   if(what==="num"){SC.set(S.setup);return}
   if(!S.nodemo&&(what==="add"||what==="swap")&&!D(b.id).kids){SC.set(S.setup);SC.begin();say("info",W("demo"));exec([b],{}).then(ok=>ok&&wait(500).then(()=>SC.set(S.setup))).catch(()=>{})}
   else SC.set(S.setup)});
  if(S.predict){const P=S.predict,q=h("div",{class:"ms-pred",role:"group","aria-label":"Прогноз"},h("b",{},"🔮 "+P.q)),o=h("div",{class:"ms-po"});P.o.forEach((t,j)=>o.append(h("button",{type:"button",class:"chip","aria-pressed":"false",onclick(){if(busy||V.runs)return;V.pred=j;o.querySelectorAll("button").forEach((x,z)=>x.setAttribute("aria-pressed",String(z===j)))}},t)));q.append(o);box.append(q);V.box=q}
  V.run=async()=>{if(S.predict&&V.pred==null&&!V.runs){say("info","Спершу вгадай, що станеться, а тоді тисни ▶.");A.hurt(V.box);return}
   if(E.prog.filter(b=>b.id!=="flag").length===0){say("gag",S.none||"Скрипт порожній, тож Біт стоїть і чекає команд.");return}
   setBusy(true);say("info","Дивись на сцену…");SC.set(S.setup);SC.begin();const ok=await exec(E.prog);if(!ok)return;await SC.end();setBusy(false);
   const v=SC.checks[S.check](E.prog,flat(E.prog));let pre="";if(S.predict&&!V.runs){pre=v.pred===V.pred?"🔮 Прогноз справдився! ":"🔮 Вийшло не так, як у прогнозі. ";V.box.remove()}V.runs++;
   if(v.ok){say("ok",pre+v.msg);if(!items[i].done){finish(i);E.freeze();done(i)}return}
   say("gag",pre+v.msg);const p=v.fixed||0;if(v.err!==false&&!(S.mode==="fix"&&(!edited||p>last)))fail(i,v.msg);last=p;edited=false;if(items[i].err>1)hint(S)};
  V.show=()=>{SC.set(S.setup);say("info",S.first||"Склади скрипт і натисни ▶.")};V.replay=()=>show_(E.prog,S.setup);V.E=E;return V},

 collect(S,i,box){const V={};let pick=null;const at={},nodes={},bank=h("div",{class:"ms-bank"}),scr=h("div",{class:"ms-zone","data-dz":"scr",tabindex:"0",role:"button","aria-label":S.zone},h("b",{},S.zone),h("div",{class:"ms-zl"}));box.append(h("div",{class:"ms-sub"},"Речі для проєкту"),bank,scr);
  const zones=()=>[...root.querySelectorAll("[data-dz]")];const name=z=>z.dataset.dz;
  const sel=id=>{pick=pick===id?null:id;Object.keys(nodes).forEach(k=>nodes[k].setAttribute("aria-pressed",String(k===pick)));root.classList.toggle("ms-pick",!!pick);if(pick)say("info","Тепер торкнись місця, куди це покласти.")};
  function put(id,z){sel(null);root.classList.remove("ms-pick");if(items[i].done)return;A.start();const it=S.items.find(x=>x.id===id);if((z||null)===(at[id]||null))return;if(z&&it.g)Object.keys(at).forEach(k=>{const o=S.items.find(x=>x.id===k);if(k!==id&&at[k]===z&&o.g===it.g)at[k]=null});at[id]=z;const r=SC.place(at,id,z);draw();if(!z){say("info","Гаразд, поклади в інше місце.");return}say(r.ok?"info":"gag",r.msg);if(!r.ok)fail(i,it.t+": "+r.msg);if(items[i].err>1)hint(S);
   if(S.items.every(x=>!x.need||at[x.id]===x.need)&&!S.items.some(x=>at[x.id]&&at[x.id]!==x.need)){finish(i);say("ok",S.okText);draw();done(i)}}
  function draw(){bank.innerHTML="";scr.querySelector(".ms-zl").innerHTML="";S.items.forEach(it=>{const n=nodes[it.id]||(nodes[it.id]=(()=>{const b=h("button",{type:"button",class:"ms-it"+(it.b?" ms-b c-"+D(it.b).c:""),"aria-pressed":"false"},it.e?h("span",{class:"ms-e","aria-hidden":"true"},it.e):"",it.b?h("span",{class:"ms-bt",html:D(it.b).t.replace("{f}",FLAG)}):h("span",{},it.t));b.addEventListener("click",e=>{e.stopPropagation();if(items[i].done)return;if(at[it.id])put(it.id,null);else sel(it.id)});drag(b,{start(){root.classList.add("ms-pick")},end(){root.classList.remove("ms-pick")},drop(z){put(it.id,z?name(z):null)}});return b})());
    const z=at[it.id];if(!z)bank.append(n);else if(z==="scr")scr.querySelector(".ms-zl").append(n);else if(z==="spr")SC.spr.append(n);else SC.tray.append(n)});if(!bank.children.length)bank.append(h("span",{class:"ms-nil"},"Усе розкладено"))}
  V.tap=e=>{const z=e.target.closest("[data-dz]");if(z&&pick&&(e.type!=="keydown"||e.key==="Enter"||e.key===" ")){e.preventDefault();put(pick,name(z))}};root.addEventListener("click",V.tap);root.addEventListener("keydown",V.tap);
  V.off=()=>{root.removeEventListener("click",V.tap);root.removeEventListener("keydown",V.tap);SC.spr.innerHTML="";SC.tray.innerHTML="";root.classList.remove("ms-pick")};
  V.show=()=>{SC.set(S.setup);draw();say("info",S.first)};V.replay=()=>{stop();SC.set(S.after);say("info",S.okText)};return V},

 free(S,i,box){const V={};const F=SC.free(box,()=>{A.start()});V.run=async()=>{setBusy(true);say("info",W("live"));SC.set(S.setup);SC.begin();const t=++token;try{await F.play()}catch(e){if(e===STOP)return;throw e}if(t!==token)return;await SC.end();setBusy(false);const v=F.check();say(v.ok?"ok":"gag",v.msg);if(v.ok&&!items[i].done){finish(i);done(i)}};
  V.show=()=>{SC.set(S.setup);say("info",S.first)};V.replay=()=>V.run();return V},

 live(S,i,box){const V={};let miss=0,B=null;const K={i,h,drag,wait,get done(){return items[i].done},start:()=>A.start(),hurt:n=>A.hurt(n),say,hint:()=>hint(S),
   /* помилка: рахується одразу */fail(msg,what){say("gag",msg);fail(i,what||msg);if(items[i].err>1)hint(S)},
   /* промах: перший у кожному кроці — просто підказка, далі вже помилка */miss(msg,what){if(++miss>1)K.fail(msg,what);else say("gag",msg)},fresh(){miss=0},
   ok(msg){say("ok",msg);if(!items[i].done){finish(i);done(i)}},
   /* рух на сцені: true, якщо дограв до кінця; зупинка чи новий рух його перериває */
   async go(f){const t=++token;setBusy(true);try{await f()}catch(e){if(e===STOP)return false;throw e}if(t!==token)return false;setBusy(false);return true},
   get busy(){return busy},
   /* кошик речей: перетягни або торкнись речі, а тоді місця [data-dz] */
   bank(list,put,title){let pick=null;const bank=h("div",{class:"ms-bank"}),nodes={};const sel=id=>{pick=pick===id?null:id;Object.keys(nodes).forEach(k=>nodes[k].setAttribute("aria-pressed",String(k===pick)));root.classList.toggle("ms-pick",!!pick);if(pick)say("info",(list.find(x=>x.id===pick).d||"")+" Торкнись місця на сцені.")};
    const drop=(id,z)=>{if(pick)sel(pick);root.classList.remove("ms-pick");if(busy)return;A.start();put(id,z&&z!=="stage"?z:null)};
    list.forEach(it=>{const b=nodes[it.id]=h("button",{type:"button",class:"ms-it","aria-pressed":"false","data-id":it.id},it.e?h("span",{class:"ms-e","aria-hidden":"true",html:it.e}):"",h("span",{},it.t));b.addEventListener("click",e=>{e.stopPropagation();if(!busy)sel(it.id)});drag(b,{start(){root.classList.add("ms-pick");if(it.d)say("info",it.d)},end(){root.classList.remove("ms-pick")},drop(z){drop(it.id,z&&z.dataset.dz)}});bank.append(b)});
    const tap=e=>{const z=e.target.closest("[data-dz]");if(z&&pick&&z.dataset.dz!=="stage"&&(e.type!=="keydown"||e.key==="Enter"||e.key===" ")){e.preventDefault();e.stopPropagation();drop(pick,z.dataset.dz)}};
    L_.addEventListener("click",tap,true);L_.addEventListener("keydown",tap,true);B=()=>{L_.removeEventListener("click",tap,true);L_.removeEventListener("keydown",tap,true);root.classList.remove("ms-pick")};
    const w=h("div",{class:"ms-body"},title?h("div",{class:"ms-sub"},title):"",bank);return{el:w,nodes,hide(id,on){nodes[id].hidden=on!==false},off(){B&&B();B=null}}},
   /* низка прохань: list([{q},…],step(x,j),кінець) → start(), win(слова) */
   list(L,step,fin){let j=0;const q=h("p",{class:"ms-q"});box.append(q);const go=()=>{K.fresh();q.textContent=(L.length>1?(j+1)+" з "+L.length+". ":"")+L[j].q;step(L[j],j)};
    return{el:q,start:go,get i(){return j},get cur(){return L[j]},win(m){if(K.done)return;if(++j<L.length){go();say("ok",m)}else{q.remove();K.ok(m+(fin?" "+fin:""))}}}},
   /* прогноз перед запуском: get() — номер або null; tell(правильний) — слова про прогноз */
   predict(P,at){let v=null,shown=false;const o=h("div",{class:"ms-po"}),q=h("div",{class:"ms-pred",role:"group","aria-label":"Прогноз"},h("b",{},"🔮 "+P.q),o);A.shuffle(P.o.map((t,j)=>j)).forEach(j=>o.append(h("button",{type:"button",class:"chip","aria-pressed":"false",onclick(){if(shown)return;v=j;A.start();o.querySelectorAll("button").forEach(x=>x.setAttribute("aria-pressed","false"));this.setAttribute("aria-pressed","true")}},P.o[j])));(at||box).append(q);
    return{el:q,get:()=>v,need(){if(v==null){say("info","Спершу вгадай, що станеться.");A.hurt(q);return true}return false},tell(a){if(shown)return"";shown=true;q.remove();return v===a?"🔮 Прогноз справдився! ":"🔮 Вийшло не так, як у прогнозі. "}}}};
  const R=SC.stages[S.run](S,box,K)||{};if(R.run)V.run=()=>R.run();
  V.show=()=>{SC.set(S.setup||{});R.show&&R.show();say("info",S.first||"")};V.off=()=>{B&&B();R.off&&R.off()};V.halt=R.halt||(()=>SC.set(S.setup||{}));if(R.replay)V.replay=()=>{stop();R.replay()};V.R=R;return V}
};
/* жива проба: усі картки вже стоять добре — чекаємо, доки учень сам натисне ▶ */
function tryDone(S,E){const v=SC.checks[S.check](E.prog,flat(E.prog));if(v.ok)say("info","Схоже на справжній концерт! Перевір усе від початку: тисни ▶.");else if(v.gag)say("gag",v.msg);else say("info","Додай наступний крок.")}
async function show_(prog,setup){setBusy(true);SC.set(setup);SC.begin();say("info","Ще раз дивимося, як це працює.");if(await exec(prog)){await SC.end();setBusy(false)}}

/* ---------- екран: рядок готового й поточне завдання ---------- */
function steps(){stepsBox.innerHTML="";C.stages.forEach((S,i)=>{const d=items[i].done,c=i===cur;const b=h("button",{type:"button",class:"ms-st"+(d?" ok":"")+(c?" cur":""),disabled:!d&&!c,"aria-label":(i+1)+". "+S.title+(d?(items[i].skip?", пропущено":", виконано, подивитися ще раз"):c?", зараз":", попереду"),title:S.title},h("span",{"aria-hidden":"true"},d?(items[i].skip?"⏭":"✓"):String(i+1)),d||c?h("em",{},S.short):"");if(c)b.setAttribute("aria-current","step");if(d)b.addEventListener("click",()=>{if(views[i]&&views[i].replay&&!items[i].skip)views[i].replay()});stepsBox.append(b)})}
function hint(S){if(!S.hint||task.querySelector(".ms-hint"))return;const f=task.querySelector(".ms-act");f&&f.before(h("p",{class:"ms-hint"},"💡 "+S.hint))}
function run(){const V=views[cur];if(!V||!V.run)return;A.start();if(L_.getBoundingClientRect().top<top()-6)home();/* сцену має бути видно щоразу, коли щось запускають */if(busy){stop();V.halt?V.halt():SC.set(C.stages[cur].setup);say("info",V.halt?"Зупинено. Можна пробувати далі.":"Зупинено. Можна змінити скрипт і запустити знову.");return}V.run().catch(e=>{if(e!==STOP){setBusy(false);throw e}})}
function show(i){stop();if(cur>=0&&views[cur]&&views[cur].off)views[cur].off();cur=i;root.dataset.st=String(i+1);const S=C.stages[i];root.dataset.k=S.type==="live"&&!S.side?"on":"side";task.innerHTML="";task.className="ms-task";
 task.append(h("h3",{tabindex:"-1"},S.icon+" "+(i+1)+". "+S.title),h("p",{class:"ms-how",html:S.how}));const box=h("div",{class:"ms-body"});task.append(box);const V=views[i]=T[S.type](S,i,box);
 const act=h("div",{class:"ms-act"});goBtn=null;if(V.run){goBtn=h("button",{type:"button",class:"btn ms-go","data-t":S.btn||"▶ Запустити"},S.btn||"▶ Запустити");goBtn.addEventListener("click",run);act.append(goBtn)}
 if(S.hint)act.append(h("button",{type:"button",class:"btn ghost small",onclick(){hint(S);this.remove()}},"💡 Підказка"));
 const sk=h("button",{type:"button",class:"ms-skip"},"⏭ Пропустити");let arm=0;sk.addEventListener("click",()=>{if(!arm){arm=1;sk.textContent="Точно? Буде 0 балів";setTimeout(()=>{arm=0;sk.textContent="⏭ Пропустити"},3500);return}stop();finish(i,0,true);next()});act.append(sk);task.append(act);steps();V.show();L_.classList.toggle("ms-norun",!V.run)}
function done(i){const a=task.querySelector(".ms-act");task.classList.add("ok");task.querySelectorAll(".ms-hint").forEach(x=>x.remove());a.innerHTML="";const V=views[i],S=C.stages[i+1];const n=h("button",{type:"button",class:"btn ms-next"},S?"Далі: "+S.title+" →":W("fin"));n.addEventListener("click",next);a.append(n);if(V.replay&&V.run)a.append(h("button",{type:"button",class:"btn ghost small",onclick(){busy?(stop(),SC.set(C.stages[i].after||C.stages[i].setup)):V.replay()}},"↻ Ще раз"));goBtn=null;see(n)}
/* «Далі» має бути видно й на малому телефоні */
function see(n){const go=b=>{if(!n.isConnected)return;const r=n.getBoundingClientRect(),t=innerWidth<=860?L_.getBoundingClientRect().bottom+6:60;const d=r.bottom>innerHeight-10?r.bottom-innerHeight+16:r.top<t?r.top-t-8:0;if(d)scrollBy({top:d,behavior:b})};setTimeout(go,60,M.RM?"auto":"smooth");setTimeout(go,480,"auto")}
function next(){const i=cur+1;if(i<C.stages.length){show(i);const t=task.querySelector("h3");t.focus({preventScroll:true});home()}else final()}
/* на місце повертаємо, лише якщо сцену чи завдання не видно */
function home(){const r=root.getBoundingClientRect(),t=top();if(r.top<t-4||r.top>innerHeight*.5)scrollBy({top:r.top-t,behavior:M.RM?"auto":"smooth"})}
function top(){const t=document.querySelector("nav.tabs");if(!t)return 8;const s=getComputedStyle(t);return (s.position==="sticky"?(parseFloat(s.top)||0)+t.offsetHeight:0)+6}
function final(){stop();if(views[cur].off)views[cur].off();cur=C.stages.length;root.dataset.st="f";const F=C.finale;task.innerHTML="";task.className="ms-task ok";goBtn=null;steps();
 const g=window.computeGrade?computeGrade():null,L=window.L,st=(window.__LS||{}).S,play=async()=>{setBusy(true);say("info",W("play"));const t=++token;try{await SC.finale()}catch(e){if(e===STOP)return;throw e}if(t!==token)return;setBusy(false);say("ok",F.said||"Браво!");A.confetti()};
 const pb=h("button",{type:"button",class:"btn ms-go","data-t":W("again")},W("again"));pb.addEventListener("click",()=>{if(busy){stop();SC.set(C.stages[C.stages.length-1].setup)}else play().catch(()=>{})});goBtn=pb;
 const res=h("button",{type:"button",class:"btn"},"Подивитися результат і надіслати вчителю →");res.addEventListener("click",()=>{stop();window.__LS.showTab("res");const t=document.querySelector("nav.tabs");scrollTo({top:t.getBoundingClientRect().top+scrollY-10,behavior:M.RM?"auto":"smooth"})});
 task.append(h("h3",{tabindex:"-1"},F.title),h("p",{class:"ms-how"},F.text),h("div",{class:"ms-act"},pb,h("button",{type:"button",class:"btn ghost",onclick(){full(true);if(!busy)play().catch(()=>{})}},"⛶ Показати класу")));
 if(g&&!A.frozen()){task.append(h("p",{class:"ms-grade"},"Твоя оцінка зараз: "+(g.grade==null?"—":g.grade)+" з 12"));const n=L.ex.length;if(g.exPts<n-.01)task.append(h("p",{class:"ms-how"},"Вправ зараховано "+Math.round(g.exPts)+" з "+n+". Доробиш вкладку «Вправи», і оцінка зросте."))}
 task.append(h("div",{class:"ms-act"},res),h("div",{class:"ms-fin"},...(window.IHFIN?IHFIN(F):[])));if(SC.own)task.querySelector(".ms-act").before(SC.own());views[cur]={run:play};task.querySelector("h3").focus({preventScroll:true});home();play().catch(()=>{})}
/* сцена на весь екран, щоб показати класу */
function full(on){L_.classList.toggle("ms-full",on);document.documentElement.classList.toggle("ms-lock",on);try{if(on&&L_.requestFullscreen)L_.requestFullscreen().catch(()=>{});else if(!on&&document.fullscreenElement)document.exitFullscreen().catch(()=>{})}catch(e){}const b=L_.querySelector(".ms-fs");b.textContent=on?"✕":"⛶";b.setAttribute("aria-label",on?"Закрити повний екран":"Сцена на весь екран")}

const CSS=`
#p-mission.ms-on{width:min(1180px,100vw - 32px);margin-left:calc((100% - min(1180px,100vw - 32px))/2)}#p-mission.ms-on>.card.flat{display:none}#p-mission.ms-on>.btn,#p-mission.ms-on>:not(.card):not(#mRoot) .btn{justify-self:end;background:var(--surface-2)!important;color:var(--ink)!important}/* свої підказки є поруч зі сценою, спливна картка закривала б її */body:has(#p-mission.ms-on:not([hidden])) .unt{display:none!important}
.ms{display:grid;grid-template-columns:minmax(0,1.12fr) minmax(0,1fr);gap:16px;align-items:start}
.ms-l{position:sticky;top:var(--ms-top,60px);z-index:4;display:grid;gap:8px;min-width:0;max-width:calc((100vh - var(--ms-top,60px) - 190px)*1.6);min-width:min(100%,380px);width:100%;justify-self:center}
.ms-win{border:2px solid #5f3dc4;border-radius:14px;overflow:hidden;background:#5f3dc4}
.ms-bar{display:flex;align-items:center;gap:6px;padding:4px 8px;color:#fff;font:800 15px var(--f-body)}.ms-bar b{flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.ms-bar button{width:40px;height:36px;border:0;border-radius:9px;background:#ffffff26;color:#fff;font:800 17px var(--f-body);cursor:pointer;display:grid;place-items:center;padding:0}.ms-bar button:hover{background:#ffffff45}.ms-bar button:focus-visible{outline:3px solid #ffd43b}.ms-bar .ms-gf{background:#fff}.ms-bar .ms-gf svg{width:22px;height:22px}.ms-norun .ms-gf,.ms-norun .ms-rs{opacity:.4;pointer-events:none}.ms-busy .ms-gf{box-shadow:0 0 0 3px #ffd43b}
.ms-stage{position:relative;background:#fff;line-height:0}.ms-stage svg{display:block;width:100%;height:auto}.ms-tray{position:absolute;left:8px;top:8px;display:flex;gap:6px;flex-wrap:wrap;line-height:1.3}
.ms-sprs{display:flex;gap:8px;align-items:center;background:#f1edff;color:#18202f;padding:6px 10px;min-height:50px;font:700 14px var(--f-body);flex-wrap:wrap}.ms-sprs>div{display:flex;gap:6px;flex-wrap:wrap}.ms-chip{background:#fff;border:2px solid #5f3dc4;border-radius:10px;padding:3px 9px;font-weight:800}
.ms-say{display:flex;gap:9px;align-items:flex-start;min-height:52px;padding:10px 13px;border-radius:12px;background:var(--surface);border:2px solid var(--line);color:var(--ink);font:700 17px/1.4 var(--f-body)}.ms-say.ok{border-color:var(--ok);background:color-mix(in srgb,var(--ok) 16%,var(--surface))}.ms-say.gag{border-color:#e08700;background:color-mix(in srgb,#ffb020 20%,var(--surface))}.ms-ic{flex:none}
.ms-pl .ms-win{border-color:var(--ms-w,#2b3552);background:var(--ms-w,#2b3552)}.ms-pl .ms-stage{line-height:1.3;background:none}.ms-pl .ms-bar b{padding:7px 4px}.ms-pl .ms-bar button{order:2}
.ms-r{display:grid;gap:8px;min-width:0}.ms-steps{display:flex;gap:5px}.ms-st{flex:0 1 auto;min-width:40px;height:40px;display:flex;align-items:center;justify-content:center;gap:5px;padding:0 9px;border-radius:11px;border:2px solid var(--line);background:var(--surface);color:var(--muted);font:800 15px var(--f-body);white-space:nowrap}.ms-st em{font-style:normal;font-size:14px;overflow:hidden;text-overflow:ellipsis}.ms-st.ok{border-color:var(--ok);background:var(--ok-bg);color:var(--ink);cursor:pointer}.ms-st.cur{border-color:var(--class);color:var(--ink);background:color-mix(in srgb,var(--class) 14%,var(--surface))}
.ms-many .ms-st{flex:1 1 0;min-width:0;padding:0 4px}.ms-many .ms-st em{display:none}.ms-many .ms-st.cur{flex:3 1 0}.ms-many .ms-st.cur em{display:inline}
.ms-task{background:var(--surface);border:1px solid var(--line);border-top:5px solid var(--class);border-radius:var(--r-lg);padding:13px 15px;display:grid;gap:9px;min-width:0}.ms-task.ok{border-top-color:var(--ok)}.ms-task h3{font:700 18px/1.3 var(--f-display);outline:none}.ms-how{margin:0;font-size:16px;font-weight:600}.ms-body{display:grid;gap:8px;min-width:0}.ms-sub{font:800 14px var(--f-body);color:var(--muted)}
.ms-bank{display:flex;flex-wrap:wrap;gap:7px;min-height:42px;align-items:center}
.ms-b{--bc:#3373cc;--bi:#fff;list-style:none;border:0;border-radius:9px;background:var(--bc);color:var(--bi);font:800 15px/1.3 var(--f-body)}.c-ev{--bc:#ffbf00;--bi:#2e2200}.c-ctl{--bc:#ffab19;--bi:#2e1d00}.c-mot{--bc:#3373cc}.c-looks{--bc:#7347c9}.c-snd{--bc:#a03aa0}.c-sc{--bc:#0b7285}
.ms-p,.ms-it{cursor:grab;padding:9px 13px;min-height:42px;box-shadow:0 3px 0 color-mix(in srgb,var(--bc,#8a94a6) 65%,#000)}.ms-p:active{transform:translateY(2px);box-shadow:none}.ms-dg{touch-action:none;user-select:none;-webkit-user-select:none}
.ms-it{border:2px solid var(--line);border-radius:12px;background:var(--surface-2);color:var(--ink);font:800 16px var(--f-body);display:inline-flex;gap:7px;align-items:center}.ms-it.ms-b{background:var(--bc);color:var(--bi);border-color:transparent}.ms-it[aria-pressed=true]{outline:3px solid var(--accent);outline-offset:2px}.ms-e{font-size:22px;line-height:1}.ms-sprs .ms-it,.ms-tray .ms-it,.ms-zl .ms-it{min-height:36px;padding:4px 10px;box-shadow:none}.ms-sprs .ms-it,.ms-tray .ms-it{background:#fff;color:#18202f;border-color:#5f3dc4}.ms-tray .ms-it.ms-b,.ms-sprs .ms-it.ms-b{background:var(--bc);color:var(--bi)}
.ms-scrw{border:2px dashed var(--line);border-radius:12px;padding:8px;background:var(--bg)}.ms-scr,.ms-kids{list-style:none;margin:0;padding:0;display:grid;gap:4px;counter-reset:s}.ms-row{display:flex;align-items:center;gap:8px;min-height:40px;padding:4px 10px;border-radius:9px}.ms-hv{cursor:grab}.ms-bt{flex:1;min-width:0;display:inline-flex;flex-wrap:wrap;align-items:center;gap:3px 6px;text-align:left}.ms-bt span{display:inline-flex}.ms-num-l>.ms-b>.ms-row::before{counter-increment:s;content:counter(s) ".";font-weight:800}
.ms-num{width:46px!important;flex:none;height:32px;border:2px solid #0004;border-radius:99px;background:#fff!important;color:#18202f!important;font:800 16px var(--f-body);text-align:center;font-style:normal;padding:0!important;display:inline-grid;place-items:center}.ms-rep{padding-bottom:0}.ms-kids{margin:0 0 0 14px;padding:4px;background:var(--bg);border-radius:8px 0 0 8px;min-height:44px}.ms-foot{height:12px}.ms-nil{list-style:none;color:var(--muted);font:700 15px var(--f-body);padding:8px 6px}
.ms-b.on>.ms-row{outline:3px solid var(--accent);outline-offset:1px}.ms-b.ms-run>.ms-row{box-shadow:0 0 0 4px #ffd43b,0 0 14px #ffd43b}.ms-row:focus-visible{outline:3px solid var(--accent);outline-offset:2px}
.ms-tl{display:inline-flex;gap:4px}.ms-tl button{width:34px;height:32px;border:0;border-radius:8px;background:#fff;color:#18202f;font:800 16px var(--f-body);cursor:pointer}.ms-fl{width:20px;height:20px}
.ms-it[hidden]{display:none}.ms-it .ms-e svg{width:34px;height:28px;display:block}svg .ms-over{outline:0!important;filter:drop-shadow(0 0 5px #ffb020)}.ms-pick svg [data-dz]{box-shadow:none}.ms-q{margin:0;font-size:17px;font-weight:700;padding:9px 12px;border-radius:12px;background:var(--surface-2)}.ms-nt{margin:0;font-size:16px;font-weight:600}.ms-ghost{position:fixed!important;left:0;top:0;z-index:99999;pointer-events:none;opacity:.95;margin:0!important;box-shadow:0 10px 24px #0006!important;background:var(--bc,var(--surface-2));color:var(--bi,var(--ink));font:800 15px/1.3 var(--f-body);list-style:none}.ms-from{opacity:.35}.ms-over{outline:4px solid #ffb020!important;outline-offset:-2px}.ms-pick [data-dz]{box-shadow:inset 0 0 0 4px #ffb020;cursor:pointer}
.ms-zone{border:2px dashed var(--line);border-radius:12px;padding:8px 10px;min-height:92px;display:grid;gap:6px;align-content:start;background:var(--bg);font-size:15px}.ms-zl{display:flex;gap:6px;flex-wrap:wrap}
.ms-pred{border-left:5px solid #7347c9;border-radius:10px;background:color-mix(in srgb,#7347c9 11%,var(--surface));padding:8px 11px;display:grid;gap:7px;font-size:16px}.ms-po{display:flex;flex-wrap:wrap;gap:6px}.ms-po .chip{background:var(--surface);border-color:var(--line)}.ms-po .chip[aria-pressed=true]{border-color:#7347c9;box-shadow:0 0 0 1px #7347c9}
.ms-hint{margin:0;padding:8px 11px;border-radius:10px;background:color-mix(in srgb,#ffb020 18%,var(--surface));font-weight:700;font-size:16px}.ms-act{display:flex;flex-wrap:wrap;gap:8px;align-items:center}.ms-body+.ms-act,.ms-hint+.ms-act{position:sticky;bottom:0;z-index:2;background:var(--surface);padding:7px 0;margin-bottom:-8px}body:has(#p-mission.ms-on:not([hidden]) .ms:not([data-st="f"])) #jFab{display:none!important}@media (pointer:fine){.ms-row{min-height:36px;padding:2px 10px}.ms-p{min-height:38px;padding:7px 12px}}.ms-act .btn{min-height:44px}.ms-go,.ms-next{font-size:17px!important}.ms-skip{margin-left:auto;border:0;background:none;color:var(--muted);font:700 14px var(--f-body);text-decoration:underline;padding:10px 4px;cursor:pointer}.ms-grade{margin:0;font-size:19px;font-weight:800}.ms-fin:empty{display:none}.ms-fin{font-size:16px}.ms-stat{font-size:14px;text-align:right}
.ms-full{position:fixed!important;inset:0;z-index:99990;max-width:none!important;background:#12121b!important;align-self:stretch!important;align-content:center;justify-items:center;padding:8px}.ms-full .ms-win{width:min(100%,calc((100vh - 130px)*1.6))}.ms-full .ms-sprs{display:none}.ms-full .ms-say{background:#1e1e2b;color:#fff;font-size:20px;width:min(100%,calc((100vh - 130px)*1.6))}html.ms-lock{overflow:hidden}
@media (max-width:860px){.ms{display:flex;flex-direction:column;align-items:stretch;gap:8px}.ms-l{align-self:center;max-width:min(100%,calc(34vh*1.6));background:var(--bg);gap:6px;padding-bottom:6px;min-width:min(100%,300px)}.ms-l:not(.ms-full)::before{content:"";position:absolute;inset:-8px -14px 0;background:var(--bg);z-index:-1}.ms-say{min-height:46px;padding:7px 11px;font-size:16px;line-height:1.35}.ms:not([data-st="2"]) .ms-sprs{display:none}.ms-sprs{min-height:46px;padding:4px 8px}.ms-r{position:relative;z-index:1}}
@media (max-width:560px){#p-mission.ms-on{width:100%;margin-left:0}.ms-st em{display:none}.ms-st{flex:1 1 0}.ms-st.cur em{display:inline}.ms-st.cur{flex:3 1 0}.ms-task{padding:11px 12px}.ms-l{max-width:min(100%,calc(34vh*1.6))}}
@media (max-width:860px) and (max-height:760px){.ms[data-k=side] .ms-l:not(.ms-full){max-width:min(100%,calc(30vh*1.6))}.ms-body+.ms-act,.ms-hint+.ms-act{position:static}.ms-bar button{height:32px}.ms-pl .ms-bar b{padding:3px 4px}.ms[data-k=on]:not([data-st=f]) .ms-body{order:1}.ms[data-k=on]:not([data-st=f]) .ms-how{order:2}.ms[data-k=on]:not([data-st=f]) .ms-act{order:3}.ms[data-k=on]:not([data-st=f]) .ms-task{display:flex;flex-direction:column;align-items:stretch}}
@media (prefers-reduced-motion:reduce){.ms *{transition:none!important}}`;

return{
 init(api,cfg){A=api;C=cfg;if(!MAIST.scenes[C.scene])return;C.stages.forEach((s,i)=>{items.push({code:"Л"+(i+1),done:false,err:0});scores.push(0)});
  const st=document.createElement("style");st.id="msCss";st.textContent=CSS;document.head.append(st);
  M={el:A.el,tw,wait,snd,say,shuffle:A.shuffle,STOP,FLAG,RM:matchMedia("(prefers-reduced-motion: reduce)").matches,get fast(){return fast},stop,busy:()=>busy,peek:async f=>{stop();const t=++token;try{await f()}catch(e){if(e!==STOP)throw e}return t===token}};
  M.drag=drag;SC=MAIST.scenes[C.scene](M,C);
  const bt=(c,l,x,f)=>{const b=h("button",{type:"button",class:c,"aria-label":l,title:l});b.innerHTML=x;b.addEventListener("click",f);return b};
  const mute=bt("ms-mu","Звук","",()=>{mt(snd.toggle())}),mt=m=>{mute.textContent=m?"🔇":"🔊";mute.setAttribute("aria-label",m?"Увімкнути звук":"Вимкнути звук")};mt(snd.mute);
  const stage=h("div",{class:"ms-stage","data-dz":"stage"},SC.el,SC.tray=h("div",{class:"ms-tray"}));
  const P=!SC.plain;L_=h("div",{class:"ms-l"+(P?"":" ms-pl"),id:"resPanel"},h("div",{class:"ms-win"},h("div",{class:"ms-bar"},P&&bt("ms-gf","Запустити скрипт",FLAG,()=>{if(!busy)run()}),P&&bt("ms-rs","Зупинити все",'<svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true"><path d="M6 1h8l5 5v8l-5 5H6l-5-5V6z" fill="#ff5a5f" stroke="#fff" stroke-width="1.5"/></svg>',()=>{if(busy)run()}),h("b",{},C.project||C.title),mute,bt("ms-fs","Сцена на весь екран","⛶",()=>full(!L_.classList.contains("ms-full")))),stage,P&&h("div",{class:"ms-sprs","data-dz":"spr"},h("span",{},"Спрайти:"),SC.have=h("div",{}),SC.spr=h("div",{}))),sayBox=h("div",{class:"ms-say",role:"status","aria-live":"polite"}));
  R_=h("div",{class:"ms-r"},stepsBox=h("div",{class:"ms-steps"+(C.stages.length>6?" ms-many":""),role:"group","aria-label":"Етапи майстерні"}),task=h("div",{class:"ms-task"}));
  root=h("div",{class:"ms"},L_,R_);A.root.append(root);const p=document.getElementById("p-mission");p.classList.add("ms-on");
  const ms=document.getElementById("mStat");if(ms){ms.classList.add("ms-stat");R_.append(ms)}
  document.addEventListener("fullscreenchange",()=>{if(!document.fullscreenElement&&L_.classList.contains("ms-full"))full(false)});addEventListener("keydown",e=>{if(e.key==="Escape"&&L_.classList.contains("ms-full"))full(false)});
  const pos=()=>root.style.setProperty("--ms-top",top()+"px");this.pos=pos;addEventListener("resize",pos);document.querySelectorAll("nav.tabs button").forEach(b=>b.addEventListener("click",()=>{if(b.dataset.t!=="mission"){if(busy)stop()}else setTimeout(pos,60)}));
  rep();show(0)},
 onShow(){if(this.pos)this.pos()},
 /* для перевірок */
 _:{get view(){return views[cur]},next,items,get sc(){return SC},get token(){return token}}};
})();
