/* 🏝️ Острови 2–4 класу (карта року й сторінки tNN):
   1) старт кліком: на карті року клік по острову одразу відкриває його; на вступі — клік по героєві, назві чи темах = «Вирушаймо»;
   2) фінал: міні-бос з питань цього острова → нагорода-значок у колекцію (localStorage), а потім звичайний підсумок.
   Підключається одним рядком у кожну сторінку (tools/islands_plus.py). Нічого не надсилає. */
(function(){
"use strict";
if(window.__ISLP)return;window.__ISLP=1;
var RM=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;
function $(s,r){return (r||document).querySelector(s)}
function el(t,c,h){var e=document.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e}
function shuf(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}
function txt(h){var d=document.createElement("div");d.innerHTML=h||"";return (d.textContent||"").trim()}
function cls(){var G=window.G;var m=/(\d+)\s*клас/.exec((G&&G.cls)||document.title);return m?+m[1]:0}
var BOSS={2:{e:"👾",n:"Плутанко",say:"Хи-хи! Я все переплутав! Відповідайте правильно — і я зникну!"},3:{e:"🦠",n:"Вірус Безладу",say:"Ха! Я зіпсую щоденник Тимка! Тільки правильні відповіді мене здолають!"},4:{e:"🌪️",n:"Пиловий Хаос",say:"Ууу! Я розкидаю експонати музею! Відповідайте правильно — і я розвіюся!"}};
var BADGE_KEY=function(k){return "u-badges-"+k};
function badges(k){try{return JSON.parse(localStorage.getItem(BADGE_KEY(k))||"{}")}catch(e){return {}}}
function setBadge(k,id,v){var b=badges(k);b[id]=v;try{localStorage.setItem(BADGE_KEY(k),JSON.stringify(b))}catch(e){}return b}

var AC;function tone(seq){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();var t=AC.currentTime;seq.forEach(function(x){var o=AC.createOscillator(),g=AC.createGain();o.type=x[2]||"sine";o.frequency.value=x[0];g.gain.setValueAtTime(.18,t);g.gain.exponentialRampToValueAtTime(.001,t+x[1]);o.connect(g).connect(AC.destination);o.start(t);o.stop(t+x[1]);t+=x[1]*.9})}catch(e){}}
function sOk(){tone([[660,.12],[880,.12],[1320,.2]])}function sNo(){tone([[300,.15,"triangle"],[240,.2,"triangle"]])}function sWin(){tone([[523,.15],[659,.15],[784,.15],[1047,.35]])}
function burst(n){if(RM)return;for(var i=0;i<(n||30);i++){var e=el("span",null,["🎉","⭐","✨","🏅","🎊"][i%5]);e.style.cssText="position:fixed;z-index:60;left:50%;top:40%;font-size:"+(1.2+Math.random()*1.6)+"rem;pointer-events:none;transition:transform 1.4s cubic-bezier(.2,.8,.3,1),opacity 1.4s";document.body.appendChild(e);(function(e){requestAnimationFrame(function(){e.style.transform="translate("+((Math.random()-.5)*90)+"vw,"+((Math.random()-.3)*70)+"vh) rotate("+(Math.random()*720)+"deg)";e.style.opacity="0"});setTimeout(function(){e.remove()},1500)})(e)}}
function css(){if($("#islpCss"))return;var s=el("style");s.id="islpCss";s.textContent=
"#intro .learn>div,#intro .robot,#intro h1{cursor:pointer}#intro .learn>div:hover{transform:translateY(-2px)}"+
(RM?"":"#intro #go{animation:islpPulse 1.6s ease-in-out infinite}@keyframes islpPulse{0%,100%{transform:scale(1)}50%{transform:scale(1.07)}}")+
".il{cursor:pointer}"+
"#islpBoss{position:fixed;inset:0;z-index:50;background:linear-gradient(#2b1d4f,#4b2a7a);color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1.1rem;padding:1rem;text-align:center;font-family:Nunito,system-ui,sans-serif}"+
"#islpBoss .bz{font-size:clamp(5rem,16vh,9rem);line-height:1;filter:drop-shadow(0 8px 18px #0008)}"+
(RM?"":"#islpBoss .bz{animation:islpFloat 2.4s ease-in-out infinite}@keyframes islpFloat{0%,100%{transform:translateY(0)}50%{transform:translateY(-12px)}}#islpBoss .bz.hit{animation:islpHit .5s}@keyframes islpHit{0%{transform:translateX(0) rotate(0)}25%{transform:translateX(-18px) rotate(-12deg)}50%{transform:translateX(18px) rotate(12deg)}75%{transform:translateX(-8px)}100%{transform:none}}#islpBoss .bz.laugh{animation:islpLaugh .6s}@keyframes islpLaugh{50%{transform:scale(1.25)}}#islpBoss .bz.boom{animation:islpBoom .9s forwards}@keyframes islpBoom{to{transform:scale(2.2) rotate(40deg);opacity:0}}")+
"#islpBoss h2{margin:0;font:800 clamp(1.4rem,3.6vh,2.2rem)/1.2 Unbounded,Nunito,sans-serif}"+
"#islpBoss .hp{display:flex;gap:.35rem;font-size:clamp(1.4rem,4vh,2.2rem)}#islpBoss .hp span{transition:opacity .3s,transform .3s}#islpBoss .hp span.off{opacity:.2;transform:scale(.7)}"+
"#islpBoss .q{max-width:46rem;background:#fff;color:#1b1e28;border-radius:1.2rem;padding:1rem 1.3rem;font:800 clamp(1.1rem,3vh,1.6rem)/1.35 Nunito,sans-serif;box-shadow:0 10px 30px #0006}"+
"#islpBoss .op{display:flex;flex-wrap:wrap;gap:.7rem;justify-content:center;max-width:52rem}"+
"#islpBoss .op button{min-width:11rem;min-height:3.4rem;border:0;border-radius:1rem;background:#ffd43b;color:#2a1a00;font:800 clamp(1rem,2.6vh,1.35rem) Nunito,sans-serif;padding:.6rem 1.1rem;cursor:pointer;box-shadow:0 5px 0 #c99700}"+
"#islpBoss .op button:active{transform:translateY(3px);box-shadow:0 2px 0 #c99700}#islpBoss .op button.ok{background:#51cf66;box-shadow:0 5px 0 #2b8a3e}#islpBoss .op button.no{background:#ff8787;box-shadow:0 5px 0 #c92a2a}"+
"#islpBoss .msg{min-height:1.6em;font:700 clamp(1rem,2.6vh,1.3rem) Nunito,sans-serif;color:#ffe066}"+
"#islpBoss .skip{position:absolute;top:.8rem;right:1rem;background:#ffffff22;color:#fff;border:1px solid #ffffff55;border-radius:999px;padding:.4rem .9rem;font:700 .95rem Nunito,sans-serif;cursor:pointer}"+
"#islpRew{display:flex;align-items:center;gap:1rem;justify-content:center;flex-wrap:wrap;background:#fff9db;border:3px solid #fab005;border-radius:1.2rem;padding:.7rem 1.1rem;color:#5c3c00;font:800 1.05rem/1.3 Nunito,sans-serif;max-width:50rem}"+
"#islpRew .bd{font-size:3rem;width:4.4rem;height:4.4rem;border-radius:50%;display:grid;place-items:center;background:radial-gradient(#fff 35%,#ffd43b);box-shadow:0 0 0 4px #fab005,0 6px 16px #0003}"+
(RM?"":"#islpRew .bd{animation:islpSpin 1.2s ease-out}@keyframes islpSpin{from{transform:scale(0) rotate(-200deg)}to{transform:none}}")+
"#islpRew .col{display:flex;gap:.2rem;flex-wrap:wrap;max-width:24rem;font-size:1.1rem}#islpRew .col i{font-style:normal;opacity:.25}#islpRew .col i.on{opacity:1}";
document.head.appendChild(s)}

/* ---------- 1. карта року: клік по острову = відкрити ---------- */
function yearMap(){
  if(typeof LESSONS==="undefined")return;
  document.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest(".il");if(!b)return;
    var n=parseInt(b.textContent.replace(/\D+/g,""),10);var u=n&&LESSONS[n];if(!u)return;
    setTimeout(function(){location.href=u},RM?0:180)},false);
  var kk=+((/(\d)\s*клас/.exec(document.title)||[])[1]||0),bb=badges(kk);
  [].forEach.call(document.querySelectorAll(".il"),function(b){var n=parseInt(b.textContent.replace(/\D+/g,""),10);var st=bb[kk+"-T"+(n<10?"0":"")+n];
    if(st){var m=el("span",null,"🏅");m.title="Міні-боса здолано: "+"⭐".repeat(st);m.style.cssText="position:absolute;top:-.4rem;left:-.4rem;font-size:1.1rem;pointer-events:none";if(getComputedStyle(b).position==="static")b.style.position="relative";b.appendChild(m)}});
  /* колекція значків під заголовком */
  var k=cls()||(/(\d)\s*клас/.exec(document.title)||[])[1];var b=badges(+k),n=Object.keys(b).length;
  if(n){var h=document.querySelector("header")||document.body;var t=el("span",null,"🏅 "+n);t.title="Значки за перемоги над міні-босами";t.style.cssText="margin-left:.6rem;font:800 1rem Nunito,sans-serif;background:#fff9db;color:#5c3c00;border-radius:999px;padding:.2rem .7rem";
    var ybp=document.getElementById("ybp");(ybp&&ybp.parentNode||h).appendChild(t)}
}

/* ---------- 2. вступ: клік по героєві / темах = «Вирушаймо» ---------- */
function introClicks(){
  document.addEventListener("click",function(e){var t=e.target;if(!t.closest)return;
    if(t.closest("button.say,#go"))return;
    if(t.closest("#intro .learn>div, #intro .robot, #intro h1")){var g=document.getElementById("go");if(g)g.click()}},false);
}

/* ---------- 3. міні-бос ---------- */
function its(st){return st.items||(st.vars?[].concat.apply([],st.vars.map(function(v){return v.items||[]})):[])}
function pool(){var G=window.G,Q=[];if(!G||!G.stages)return Q;
  G.stages.forEach(function(st){var t=st.type;
    if((t==="catch"||t==="sort")&&st.baskets)shuf(its(st)).slice(0,4).forEach(function(it){if(typeof it.to!=="number"||!st.baskets[it.to])return;
      Q.push({q:"Куди віднести: "+(it.e||"")+" «"+it.n+"»?",o:st.baskets.map(function(b){return (b.e||"")+" "+b.n}),a:it.to,why:it.why})});
    if((t==="choose"||t==="doors")&&st.items)st.items.forEach(function(it){if(it.opts&&typeof it.a==="number")Q.push({q:txt(it.q),o:it.opts.map(function(x){return typeof x==="string"?x:(x.e||"")+" "+(x.n||"")}),a:it.a,why:it.why||it.ok})});
    if((t==="tf"||t==="balloons")&&st.items)st.items.forEach(function(it){if(typeof it.a!=="boolean")return;var tf=t==="tf";
      Q.push({q:(it.e||"")+" "+txt(it.t),o:tf?["✅ Так, правильно","❌ Ні, неправильно"]:["✅ Правда","❌ Фейк"],a:it.a?0:1,why:it.why})});
    if(t==="pairs"&&st.pairs&&st.pairs.length>=3)st.pairs.forEach(function(p,i){var others=shuf(st.pairs.filter(function(_,j){return j!==i})).slice(0,2);
      var o=[p].concat(others).map(function(x){return (x.b||"")+" "+x.bn});Q.push({q:"Що пасує до: "+(p.a||"")+" «"+p.an+"»?",o:o,a:0,why:p.why,sh:1})});
    if((t==="listen"||t==="box")&&st.rounds)st.rounds.forEach(function(r){if(!r.opts||typeof r.a!=="number")return;
      var q=t==="listen"?"Хто так звучить: «"+r.snd+"»?":(r.clues||[]).slice(-2).join(" ");if(!q)return;Q.push({q:q,o:r.opts.map(function(x){return typeof x==="string"?x:(x.e||"")+" "+(x.n||"")}),a:r.a,why:r.ok})});
    if(t==="order"&&st.rounds)st.rounds.forEach(function(r){if(!r.steps||r.steps.length<3)return;var o=r.steps.slice(0,3).map(function(x){return (x.e||"")+" "+x.t});
      Q.push({q:txt(r.q).replace(/\s*Натискайте[^.]*\.?$/i,"")+" Що робимо першим?",o:o,a:0,sh:1})});
    if(t==="bug"&&st.rounds)st.rounds.forEach(function(r){if(!r.steps||typeof r.bad!=="number")return;Q.push({q:txt(r.q),o:r.steps.map(function(x){return (x.e||"")+" "+x.t}),a:r.bad,why:r.fix?"Правильно: "+r.fix:""})});
    if(t==="answer"&&st.items&&st.items.length>=3)st.items.forEach(function(it,i){if(!it.a||!it.a.length)return;var others=shuf(st.items.filter(function(_,j){return j!==i})).slice(0,2).map(function(x){return x.a[0]});
      Q.push({q:txt(it.q).replace(/\s*Надрукуйте[^.]*\.?$/i,""),o:[it.a[0]].concat(others).map(function(x){return String(x).toLowerCase()}),a:0,why:it.ok,sh:1})});
  });
  return Q.filter(function(x){return x.q&&x.o&&x.o.length>=2&&x.o.length<=5})}

function boss(done){
  var Q=shuf(pool()).slice(0,5),k=cls(),B=BOSS[k]||BOSS[3],HP=Math.min(5,Q.length);
  if(HP<3){done(false);return}
  css();var w=el("div");w.id="islpBoss";w.setAttribute("role","dialog");w.setAttribute("aria-label","Міні-бос");
  w.innerHTML='<button class="skip" type="button">Пропустити ⏭</button><div class="bz" aria-hidden="true">'+B.e+'</div><h2>Міні-бос: '+B.n+'</h2><div class="hp"></div><div class="q"></div><div class="op"></div><div class="msg" role="status"></div>';
  document.body.appendChild(w);
  var hp=HP,i=0,queue=Q.slice(0,HP),bz=$(".bz",w),busy=false,hits=0,miss=0;
  function drawHP(){$(".hp",w).innerHTML=Array.from({length:HP},function(_,j){return '<span class="'+(j<hp?"":"off")+'">❤️</span>'}).join("")}
  function say(t){}
  function ask(){busy=false;var x=queue[i%queue.length];$(".q",w).textContent=x.q;$(".msg",w).textContent="";
    var ord=x.sh?shuf(x.o.map(function(_,j){return j})):x.o.map(function(_,j){return j});
    var op=$(".op",w);op.innerHTML="";w.__a=x.o[x.a];ord.forEach(function(j){var b=el("button",null,x.o[j]);b.type="button";b.onclick=function(){if(busy)return;busy=true;
      if(j===x.a){b.classList.add("ok");hits++;hp--;drawHP();bz.classList.remove("hit");void bz.offsetWidth;bz.classList.add("hit");sOk()
        $(".msg",w).textContent="💥 Влучно!"+(x.why?" "+txt(x.why):"");i++;
        if(hp<=0)return setTimeout(win,1100);setTimeout(ask,x.why?1900:1100)}
      else{b.classList.add("no");miss++;bz.classList.remove("laugh");void bz.offsetWidth;bz.classList.add("laugh");sNo()
        var ok=[].slice.call(op.children).find(function(c){return c.textContent===x.o[x.a]});if(ok)ok.classList.add("ok");
        $(".msg",w).textContent="😝 "+B.n+" сміється! Правильно: «"+x.o[x.a]+"». Спробуємо інше!";queue.push(x);i++;setTimeout(ask,2300)}};op.appendChild(b)});
    say(x.q)}
  function win(){bz.classList.add("boom");sWin();burst(40);
    $(".q",w).textContent="Перемога! "+B.n+" розвіявся 🎉";$(".op",w).innerHTML="";$(".msg",w).textContent="";say("Перемога! Ви здолали міні-боса!");
    setTimeout(function(){w.remove();done(true,{hits:hits,miss:miss})},1600)}
  $(".skip",w).onclick=function(){w.remove();done(false)};
  drawHP();say(B.say);$(".msg",w).textContent=B.say;setTimeout(ask,RM?0:1800);
}

function reward(won,st){
  var G=window.G,k=cls(),f=document.getElementById("fin");if(!f||!G)return;css();
  var id=G.id||location.pathname,icon=G.finIcon||(function(t){try{return(new RegExp("\\p{Extended_Pictographic}","u").exec(t)||[])[0]}catch(e){return""}})((G.finale&&G.finale.title)||"")||"⭐";
  var stars=won?(st&&st.miss===0?3:st&&st.miss<=2?2:1):0,prev=badges(k)[id]||0;
  var b=won?setBadge(k,id,Math.max(prev,stars)):badges(k),n=Object.keys(b).length;
  var r=el("div");r.id="islpRew";
  r.innerHTML=won?'<div class="bd" aria-hidden="true">'+icon+'</div><div>🏅 Новий значок у колекції!<br><span style="font-size:1.5rem">'+"⭐".repeat(stars)+'<span style="opacity:.25">'+"⭐".repeat(3-stars)+'</span></span><br><small style="font-weight:700">'+(stars===3?"Без жодної помилки — супер!":"Ще раз — і можна отримати 3 зірки!")+'</small></div><div><small style="font-weight:700">Колекція: '+n+' '+(n%10===1&&n%100!==11?"значок":(n%10>=2&&n%10<=4&&(n%100<12||n%100>14)?"значки":"значків"))+'</small><div class="col">'+Object.keys(b).slice(-12).map(function(){return '<i class="on">🏅</i>'}).join("")+'</div></div>'
    :'<div class="bd" aria-hidden="true">🎯</div><div>Міні-боса пропущено.<br><small style="font-weight:700">Натисніть «↺ Ще раз», щоб здолати його й отримати значок!</small></div>';
  var MS={"2-T27":"m2","2-T28":"m2","2-T29":"m2","2-T30":"m2","2-T33":"m2","3-T17":"m3","3-T18":"m3","3-T19":"m3","3-T25":"m3","4-T16":"m3","4-T17":"m3","4-T18":"m4","4-T19":"m3","4-T22":"m3","4-T28":"m3"}[G.id];
  if(MS){var m=el("a",null,'<span style="font-size:2.2rem">🎬</span><span><b>Бонус: зніми мультик!</b><br><small style="font-weight:700">'+(MS==="m4"?"Анімація кадр за кадром":"Склади алгоритм для 3D-героїв")+' у МультСтудії — і збережи відео для батьків</small></span>');
    m.href="/seredovyshcha/multstudiia/?set="+MS;m.style.cssText="display:flex;gap:.8rem;align-items:center;justify-content:center;text-decoration:none;color:#fff;background:linear-gradient(135deg,#7048e8,#e64980);border-radius:1.2rem;padding:.7rem 1.1rem;max-width:50rem;flex-basis:100%;margin:.6rem auto 0;box-shadow:0 6px 18px #7048e855;font:800 1.05rem/1.3 Nunito,sans-serif";r.appendChild(m);r.style.flexWrap="wrap"}
  var h=f.querySelector("h1");if(h&&h.nextSibling)f.insertBefore(r,h.nextSibling);else f.prepend(r);
}

function hookFinale(){
  /* finale() живе в замиканні рушія, тому перехоплюємо клік по фінальній зупинці мапи */
  window.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest("button.stop");if(!b||b.__islpGo)return;
    if(!b.onclick||String(b.onclick).indexOf("finale")<0||b.classList.contains("lock"))return;
    e.stopImmediatePropagation();e.preventDefault();
    boss(function(won,st){b.__islpGo=1;try{b.onclick()}finally{b.__islpGo=0}
      var tries=0;(function w(){var f=document.getElementById("fin");if(f&&f.classList.contains("on")&&f.querySelector("h1"))reward(won,st);else if(++tries<40)setTimeout(w,100)})()})},true);
}
function init(){css();
  if(document.querySelector(".isl")||typeof LESSONS!=="undefined")yearMap();
  if(window.G&&window.G.stages){introClicks();hookFinale()}}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
})();
