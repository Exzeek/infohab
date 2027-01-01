/* 🎙 Свій звук в іграх: запис із МультСтудії (рюкзак, вид «sound») грає у Фрірайдері й ГраМайстерні.
   Звук нікуди не надсилається: гра бере його з рюкзака на цьому пристрої. Пам'ятаємо лише, який запис на якому місці: localStorage env-zvuk = {гра:{місце:{id,n}}}.
   SVZ.panel(el,гра,місця,o) — вибір у гаражі чи редакторі (під час гри кнопок немає); SVZ.load(гра,ctx) — розкодувати; SVZ.play(гра,місце,ctx,dest) — зіграти, повертає тривалість або 0 (тоді грає звук гри);
   SVZ.loop(гра,ctx,dest) — мелодія по колу з легким ритмом; SVZ.take(гра,місця,запис) — «коли йому звучати?» після «Куди взяти». */
(function(){if(window.SVZ)return;
var K="env-zvuk",mem={},live={};
function all(){try{return JSON.parse(localStorage.getItem(K)||"{}")||{}}catch(e){return{}}}
function of(g){return all()[g]||{}}
function put(g,s,r){var a=all();a[g]=a[g]||{};if(r)a[g][s]={id:r.id,n:String(r.name||"Мій звук").slice(0,24)};else delete a[g][s];try{localStorage.setItem(K,JSON.stringify(a))}catch(e){}}
var esc=function(s){return String(s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})};
/* тиша на початку й у кінці запису збиває ритм, а тихий мікрофон губиться в грі: обрізаємо й вирівнюємо гучність */
function trim(b){var d=b.getChannelData(0),n=d.length,p=0,i,a=0,z=n-1;for(i=0;i<n;i++)p=Math.max(p,Math.abs(d[i]));if(p<.004)return null;var q=p*.06;while(a<z&&Math.abs(d[a])<q)a++;while(z>a&&Math.abs(d[z])<q)z--;
 var e=0;for(i=a;i<z;i++)e+=d[i]*d[i];e=Math.sqrt(e/Math.max(1,z-a));a=Math.max(0,a-b.sampleRate*.01);z=Math.min(n,z+b.sampleRate*.08);return{b:b,off:a/b.sampleRate,dur:(z-a)/b.sampleRate,g:Math.min(8,.85/p,.17/Math.max(.001,e))}}
function rec(o){return SKR.get(o.id).then(function(r){if(r&&(r.blob||r.file))return r;return SKR.list({kind:"sound"}).then(function(l){return l.find(function(x){return x.kind==="sound"&&x.name===o.n})||null})})}
function decode(r,ctx){return Promise.resolve(r.blob||r.file).then(function(f){return f.arrayBuffer()}).then(function(ab){return new Promise(function(ok,no){var p=ctx.decodeAudioData(ab,ok,no);p&&p.then&&p.then(ok,no)})}).then(trim)}
function ready(){return new Promise(function(ok){(function w(n){if(window.SKR)ok(true);else if(n>60)ok(false);else setTimeout(function(){w(n+1)},100)})(0)})}
/* розкодувати всі звуки гри; o.id той самий — вдруге не читаємо */
function load(g,ctx){var S=of(g);mem[g]=mem[g]||{};Object.keys(mem[g]).forEach(function(s){if(!S[s]||S[s].id!==mem[g][s].id)delete mem[g][s]});if(!ctx||!Object.keys(S).length)return Promise.resolve(mem[g]);
 return ready().then(function(ok){if(!ok)return;return Promise.all(Object.keys(S).map(function(s){if(mem[g][s])return;return rec(S[s]).then(function(r){return r&&decode(r,ctx)}).then(function(x){if(x){x.id=S[s].id;mem[g][s]=x}}).catch(function(){})}))}).then(function(){return mem[g]})}
function src(x,ctx,dest,t,vol){var s=ctx.createBufferSource(),v=ctx.createGain(),m=x.g*(vol||1);s.buffer=x.b;v.gain.setValueAtTime(m,t);v.gain.setValueAtTime(m,t+Math.max(0,x.dur-.05));v.gain.linearRampToValueAtTime(.0001,t+x.dur);s.connect(v);v.connect(dest||ctx.destination);s.start(t,x.off,x.dur+.02);return s}
function play(g,s,ctx,dest,vol){var x=mem[g]&&mem[g][s];if(!x||!ctx)return 0;var k=g+s;try{live[k]&&live[k].stop()}catch(e){}live[k]=src(x,ctx,dest,ctx.currentTime+.01,vol||.7);SVZ.log.push(g+":"+s);return x.dur}
/* мелодія по колу: запис вирівняно до цілих тактів, під ним бочка й тарілочка */
function loop(g,ctx,dest){var x=mem[g]&&mem[g].mus;if(!x||!ctx)return null;var out=ctx.createGain();out.gain.value=.55;out.connect(dest||ctx.destination);var bt=60/112,L=Math.max(8,Math.ceil(x.dur/bt/4)*4),i=0,nx=ctx.currentTime+.06,cur=null;SVZ.log.push(g+":mus");
 var nb=ctx.createBuffer(1,900,ctx.sampleRate),d=nb.getChannelData(0);for(var j=0;j<900;j++)d[j]=(Math.random()*2-1)*Math.pow(1-j/900,3);
 var T=setInterval(function(){if(document.hidden){nx=ctx.currentTime+.06;return}if(nx<ctx.currentTime-.3)nx=ctx.currentTime+.06;while(nx<ctx.currentTime+.2){if(i%L===0)cur=src(x,ctx,out,nx,.9);
  if(i%2===0){var o=ctx.createOscillator(),q=ctx.createGain();o.frequency.setValueAtTime(130,nx);o.frequency.exponentialRampToValueAtTime(45,nx+.12);q.gain.setValueAtTime(.4,nx);q.gain.exponentialRampToValueAtTime(.001,nx+.2);o.connect(q);q.connect(out);o.start(nx);o.stop(nx+.22)}
  else{var n=ctx.createBufferSource(),v=ctx.createGain();n.buffer=nb;v.gain.value=.1;n.connect(v);v.connect(out);n.start(nx)}i++;nx+=bt}},50);
 return{duck:function(s){var t=ctx.currentTime;out.gain.cancelScheduledValues(t);out.gain.setTargetAtTime(.12,t,.05);out.gain.setTargetAtTime(.55,t+s,.2)},stop:function(){clearInterval(T);var t=ctx.currentTime;out.gain.cancelScheduledValues(t);out.gain.setTargetAtTime(.0001,t,.08);setTimeout(function(){try{cur&&cur.stop()}catch(e){}out.disconnect()},500)}}}
var css=0;function sty(){if(css)return;css=1;var s=document.createElement("style");s.textContent=".svz{display:grid;gap:8px}.svz-r{display:flex;align-items:center;gap:6px;flex-wrap:wrap}.svz-r>span{flex:1 1 110px;min-width:0;font-size:16px;line-height:1.3}.svz-r small{display:block;font-size:15px;opacity:.85;overflow-wrap:anywhere}.svz-r button{min-height:44px;min-width:44px;padding-left:10px;padding-right:10px}.svz-go{color:inherit;font-weight:800}";document.head.appendChild(s)}
var pc=null;function pctx(){if(!pc)pc=new(window.AudioContext||window.webkitAudioContext)();if(pc.state==="suspended")pc.resume();return pc}
/* місця: [[ключ,"🏁 На фініші"]…]; o={btn:"клас кнопок",ghost:"клас другорядних",on(s) — щось змінилось,test(s) — послухати по-своєму (повертає true)} */
function panel(el,g,L,o){if(!el)return;o=o||{};sty();var S=of(g),B=o.btn||"btn",H=o.ghost||B;el.classList.add("svz");
 el.innerHTML=L.map(function(q){var x=S[q[0]];return'<div class="svz-r" data-s="'+q[0]+'"><span><b>'+q[1]+"</b><small>"+(x?"🎙 "+esc(x.n):"звук гри")+"</small></span>"+(x?'<button type="button" class="'+H+'" data-do="pl" aria-label="Послухати: '+esc(q[1])+'">▶</button><button type="button" class="'+H+'" data-do="no" aria-label="Повернути звук гри: '+esc(q[1])+'">✕</button>':"")+'<button type="button" class="'+(x?H:B)+'" data-do="go"'+(x?' aria-label="Обрати інший звук: '+esc(q[1])+'" title="Обрати інший"':"")+">"+(x?"🎒":"🎒 Свій")+"</button></div>"}).join("")+
  '<small style="font-size:15px;line-height:1.4">Запиши звук у <a class="svz-go" href="/seredovyshcha/multstudiia/">МультСтудії</a>: «🎙 Мої звуки» → 🎒. Він лишається на цьому пристрої.</small>';
 el.onclick=function(e){var b=e.target.closest("[data-do]");if(!b)return;var s=b.closest("[data-s]").dataset.s,a=b.dataset.do;
  if(a==="no"){put(g,s,null);if(mem[g])delete mem[g][s];panel(el,g,L,o);o.on&&o.on(s,null);return}
  if(a==="pl"){if(o.test&&o.test(s))return;var c=pctx();load(g,c).then(function(){play(g,s,c)||SKR.toast("Цього звуку вже немає в рюкзаку. Обери інший.")});return}
  if(!window.SKR)return;pctx();SKR.pick({kinds:["sound"],title:"🎙 Який звук поставити?"}).then(function(r){if(r)use(g,s,r).then(function(ok){if(ok){panel(el,g,L,o);o.on&&o.on(s,r)}})})}}
/* поставити запис на місце, спершу перевіривши, що браузер його відкриває */
function use(g,s,r){return decode(r,pctx()).catch(function(){return null}).then(function(x){if(!x){SKR.toast("Цей звук порожній або не відкривається в браузері. Обери інший.");return false}put(g,s,r);x.id=r.id;mem[g]=mem[g]||{};mem[g][s]=x;SKR.toast("🎙 «"+String(r.name||"Мій звук").slice(0,24)+"» тепер у грі!");return true})}
function take(g,L,r){return new Promise(function(res){SKR.dlg("🎙 Коли звучати «"+esc(r.name||"Мій звук")+"»?",'<div class="skr-menu">'+L.map(function(q){return'<button class="skr-b" data-s="'+q[0]+'"><b>'+q[1]+"</b></button>"}).join("")+"</div>",{open:function(d,close){d.querySelectorAll("[data-s]").forEach(function(b){b.onclick=function(){use(g,b.dataset.s,r).then(function(ok){close(ok?b.dataset.s:null)})}})},close:function(v){res(typeof v==="string"&&v?v:null)}})})}
window.SVZ={log:[],of:of,has:function(g,s){return!!(mem[g]&&mem[g][s])},get:function(g,s){return mem[g]&&mem[g][s]},load:load,play:play,loop:loop,panel:panel,take:take,src:src};
})();
