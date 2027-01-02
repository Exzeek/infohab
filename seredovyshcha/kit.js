/* Каркас середовищ: набори завдань з автоперевіркою, таймер, оцінка з 12, «Надіслати вчителю». */
(function(){
const FORM="https://docs.google.com/forms/d/e/1FAIpQLSeaDGNzqpEMjZyDt4WUwg3k3FAhGGW4pG1E8IcOk8b4LQsBVw/viewform?usp=pp_url&entry.1997531456=";
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const clean=v=>String(v==null?"":v).replace(/[|\n\r]/g," ").trim()||"—";
const hm=ms=>{const s=Math.max(0,Math.round(ms/1000));return Math.floor(s/60)+" хв "+String(s%60).padStart(2,"0")+" с";};
const mmss=ms=>{const s=Math.max(0,Math.floor(ms/1000));return String(Math.floor(s/60)).padStart(2,"0")+":"+String(s%60).padStart(2,"0");};
const ls={get(k,d){try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
let C,setKey,S,timerI;
const LVN=["","⭐ базовий рівень","⭐⭐ середній рівень","⭐⭐⭐ високий рівень"];
let QUIET=0;function toast(m,ms){if(QUIET)return;let t=$(".toast");if(!t){t=document.createElement("div");t.className="toast";document.body.append(t)}t.textContent=m;t.classList.add("on");clearTimeout(t._h);t._h=setTimeout(()=>t.classList.remove("on"),ms||2200)}
function set(){return C.sets[setKey]}
function fresh(){return{t0:0,tEnd:0,done:{},sub:0,res:null,err:0}}
function save(){ls.set("env-"+C.id+"-"+setKey,S)}
function touch(){if(!S.t0&&!S.res){S.t0=Date.now();save()}}
/* ⏱ Час роботи (S.tm, мс): рахуємо лише, коли вкладка відкрита й учень щось робить; 2 хв без дій — пауза.
   Перерва в кілька днів не стає «часом роботи» й не знімає бал. */
const IDLE=120000;let tkAt=0,tkSave=0,actAt=Date.now();
const acted=()=>{actAt=Date.now()};
["keydown","pointerdown","pointermove","wheel","input","change"].forEach(ev=>document.addEventListener(ev,acted,{capture:true,passive:true}));
/* дії всередині вбудованих сторінок (ГраЛаб, КодСтудія) теж рахуються */
function frames(){document.querySelectorAll("#app iframe").forEach(f=>{let d=null;try{d=f.contentDocument}catch(e){}
  if(d){if(d.__act)return;d.__act=1;["keydown","pointerdown","pointermove","wheel"].forEach(ev=>d.addEventListener(ev,acted,{capture:true,passive:true}))}
  else if(document.activeElement===f&&f.__foc!==1){f.__foc=1;acted()}else if(document.activeElement!==f)f.__foc=0})}
function work(){const now=Date.now(),d=Math.min(now-tkAt,5000);tkAt=now;if(!S||!S.t0||S.res||S.tAll||document.hidden||d<=0)return;frames();if(now-actAt>IDLE)return;
  S.tm=(S.tm||0)+d;if(now-tkSave>10000){tkSave=now;save()}}
/* старі збережені початки мають лише дату старту: беремо час до останнього виконаного завдання, але не більше за норму */
function oldTime(){if(!S.t0||S.tm!=null)return;const norm=(set().norm||15)*60000,to=S.res?S.t0+(S.res.T||0):S.tAll||S.lp||S.t0;S.tm=Math.min(Math.max(0,to-S.t0),norm)}
function elapsed(){return S.t0?(S.tm||0):0}
function tick(){work();const t=$("#kTimer");if(t)t.textContent="⏱ "+mmss(elapsed())}
function renderSide(){
  const st=set();
  {const keys=Object.keys(C.sets),i=keys.indexOf(setKey),sl=$("#kSetLine");if(sl)sl.innerHTML=keys.length>1?`<span>Набір ${i+1} з ${keys.length}: <b>${esc(st.name)}</b></span><button type="button" id="kAll2">інші набори ▸</button>`:"";const b2=$("#kAll2");if(b2)b2.onclick=openSets}
  $("#kStory").textContent=st.story||"";
  const ul=$("#kTasks");ul.innerHTML="";
  st.tasks.forEach((t,i)=>{const li=document.createElement("li");li.id="kt"+i;
    li.innerHTML=`<span class="n">${i+1}</span><span class="tx">${t.t}${t.hint?`<span class="hint">${t.hint}</span>`:""}<button type="button" class="kskip" data-sk="${i}" hidden>⏭ Пропустити (не зарахується)</button>${t.bit?`<span class="kbit"><span class="kbs">🤖 <b>Біт:</b> «${t.bit.say}» Біт правий?</span><span class="kbb"><button type="button" data-v="1">👍 Так</button><button type="button" data-v="0">✋ Ні, помиляється</button></span><span class="kbr" hidden></span></span>`:""}</span>`;ul.append(li);li.querySelector(".kskip").onclick=e=>{e.stopPropagation();S.skip=S.skip||{};S.skip[i]=1;touch();refresh();toast("⏭ Завдання пропущено — переходь до наступного.")};
    if(t.bit){const bx=li.querySelector(".kbit"),key="env-bit-"+C.id+"-"+setKey+"-"+i,show=(v)=>{const r=bx.querySelector(".kbr"),good=(v==="1")===!!t.bit.ok;r.hidden=false;r.className="kbr "+(good?"ok":"bad");r.innerHTML=(good?"✅ Так! ":"🤔 Подумай ще: ")+t.bit.why;if(!good){S.bw=S.bw||{};if(!S.bw[i]){S.bw[i]=1;save()}}bx.querySelectorAll("button").forEach(b=>{b.disabled=true;b.classList.toggle("on",b.dataset.v===v)})};
      const was=ls.get(key,null);if(was!=null)show(was);bx.onclick=e=>{const b=e.target.closest("button");if(!b||b.disabled)return;e.stopPropagation();ls.set(key,b.dataset.v);show(b.dataset.v);touch()}}});
  refresh();renderRes();
}
setInterval(()=>{try{if(C&&S&&!S.res)refresh()}catch(e){}},20000);
function refresh(){
  if(!C)return;const st=set();let n=0;
  S.skip=S.skip||{};const stuck=S.t0&&!S.res&&Date.now()-(S.lp||S.t0)>=120000;let sk=0;
  st.tasks.forEach((t,i)=>{let ok=!!S.done[i];if(!ok&&!S.res){try{ok=!!t.ok()}catch(e){ok=false}if(ok){S.done[i]=1;}}
    const skp=!ok&&!!S.skip[i];if(skp)sk++;
    const li=$("#kt"+i);if(li){li.classList.toggle("ok",ok);li.classList.toggle("skip",skp);li.classList.toggle("miss",!!S.res&&!ok);const b=li.querySelector(".kskip");if(b)b.hidden=!(stuck&&!ok&&!skp)}if(ok)n++});
  if(n!==(S.lastN||0)){S.lastN=n;S.lp=Date.now()}
  $("#kProg").style.width=(100*n/st.tasks.length)+"%";$("#kCount").textContent=n+" / "+st.tasks.length;
  const all=n+sk===st.tasks.length&&!S.res;if(all&&!S.tAll){S.tAll=Date.now();if(!$("#kDone"))toast("🎉 Усі завдання виконано! Натисни «Здати роботу».",4000)}
  const db=$("#kDone");if(db)db.classList.toggle("on",all);
  try{const msg={type:"kit-progress",id:C.id,set:setKey,d:n,t:st.tasks.length,g:S.res?S.res.grade:null};if(window.parent!==window)window.parent.postMessage(msg,location.origin);if(window.opener&&!window.opener.closed)window.opener.postMessage(msg,location.origin)}catch(e){}
  if(window.LIVE){const W=[];st.tasks.forEach((x,i)=>{if(S.skip[i]&&!S.done[i])W.push("С"+(i+1)+"~⏭ пропущено~1");if(S.bw&&S.bw[i])W.push("С"+(i+1)+"~Біт: хибна думка~1")});LIVE.report({env:C.title,set:st.name,d:n,t:st.tasks.length,g:S.res?S.res.grade:null,m:Math.floor(elapsed()/60000),w:W.join("|")||null})}
  save();return n;
}
function compute(){
  const st=set(),tot=st.tasks.length,n=Object.keys(S.done).length,T=elapsed(),norm=(st.norm||15)*60000;
  const mult=S.sub>1?0.8:1;const base=12*(n/tot)*mult;
  const timePen=0/* час на оцінку не впливає (1.01.2027) */;
  const grade=Math.max(1,Math.min(12,Math.round(base-timePen)));
  return{grade,n,tot,T,norm,timePen,mult,tooFast:T<0.3*norm,err:S.err};
}
function submit(){
  touch();refresh();const sd=document.querySelector(".k-side");if(sd)sd.classList.remove("min");
  const st=set(),undone=st.tasks.length-Object.keys(S.done).length;
  S.sub=(S.sub||0)+1;S.err=(S.err||0)+undone;S.tEnd=Date.now();S.res=compute();save();
  /* XP і зірки (site/xp.js): ⭐ усе виконано, ⭐⭐ ще й з першої здачі без пропусків, ⭐⭐⭐ ще й у межах норми часу */
  try{const r=S.res,all=r.n===r.tot,clean1=all&&S.sub===1&&!Object.keys(S.skip||{}).length,fast=clean1&&r.T<=r.norm&&!r.tooFast;
   r.stars=all?(fast?3:clean1?2:1):0;r.xp=5*r.n+(r.tooFast?0:10*r.stars);save();
   window.XP&&XP.gain("env:"+C.id+":"+setKey,r.xp,C.id,{perfect:r.stars===3,fast:fast,fix:all&&S.sub>1&&!Object.keys(S.skip||{}).length})}catch(e){}
  renderRes();refresh();celebrate(S.res);
  /* 🏆 трофей у рюкзак за повне проходження набору (site/trofei.js) */
  if(S.res&&S.res.n===S.res.tot&&!document.documentElement.classList.contains("k-embed"))setTimeout(()=>{(window.TROF?Promise.resolve():new Promise((res,rej)=>{const s=document.createElement("script");s.src="/site/trofei.js";s.onload=res;s.onerror=rej;document.head.append(s)})).then(()=>TROF.award(C.id),()=>{})},3200);
  setTimeout(offerNext,2500);
  sd.scrollTop=0;reveal($("#kRes"));
}
/* показати елемент, якщо його не видно (телефон: результат був нижче екрана або під панеллю «Завдання») */
function reveal(el){if(!el)return;setTimeout(()=>{const r=el.getBoundingClientRect(),h=document.querySelector(".k-top"),s=document.querySelector(".k-side");if(!r.height)return;
  let t=h?Math.max(0,h.getBoundingClientRect().bottom):0,b=innerHeight;if(s&&!s.contains(el)&&matchMedia("(max-width:860px)").matches){const y=s.getBoundingClientRect().top;if(y>innerHeight*.3)b=Math.min(b,y)}
  /* результат у панелі «Завдання»: її липкий заголовок закривав верх оцінки */
  let mt=t>0?8:0;const hd=s&&s.contains(el)&&s.querySelector("h2");if(hd&&getComputedStyle(hd).position==="sticky"){const q=hd.getBoundingClientRect();if(q.bottom>t){t=q.bottom;mt=q.height+4}}
  if(r.top>=t-1&&r.bottom<=b+1)return;
  el.style.scrollMarginTop=mt+"px";el.scrollIntoView({behavior:matchMedia("(prefers-reduced-motion:reduce)").matches?"auto":"smooth",block:r.height>b-t-16||r.top<t?"start":"center"})},60)}
/* «Далі — …»: куди піти після набору (зв'язки середовищ і 3D-ігор) */
const NEXT={bdzhilka:["/kosmos/","🚀 Далі — Космодиспетчер: програмуй марсохід"],barvynka:["/seredovyshcha/multstudiia/","🎬 Оживи свого героя в МультСтудії 3D"],maliuvalka:["/seredovyshcha/multstudiia/","🎬 Оживи свій малюнок у МультСтудії"],
 kibershchyt:["/fortetsia/","🏰 Захисти Кібер-фортецю від атак"],poshta:["/fortetsia/","🎣 Переможи боса-фішера в Кібер-фортеці"],klaviatura:["/rybalka/","🎣 Потренуй пальці в Рибалці"],
 myshka:["/seredovyshcha/klaviatura/","⌨️ Далі — клавіатурний тренажер"],merezha:["/seredovyshcha/internet/","🌐 Збудуй Wi‑Fi без мертвих зон у ІнтернетЛабі 3D"],internet:["/seredovyshcha/merezha/","🔌 Далі — МережаЛаб"],
 tablytsi:["/ferma/","🌱 Дані теплиці — на Цифровій фермі"],rozum:["/ferma/","🌱 Розумна теплиця: датчики й правила на Цифровій фермі"],sortuvannia:["/kosmos/","🚀 Алгоритми в дії — Космодиспетчер"],
 providnyk:["/seredovyshcha/git/","🌿 Далі — Git: версії файлів"],pk:["/seredovyshcha/zalizo/","🔧 Збери комп'ютер у ЗалізоЛабі"],zalizo:["/seredovyshcha/pk/","🖥️ Далі — ПК-тренажер"],
 dokument:["/seredovyshcha/tablytsi/","📊 Далі — таблиці"],prezentatsiia:["/seredovyshcha/dyzain/","🎨 Прокачай дизайн слайдів"],dyzain:["/seredovyshcha/vektor/","✒️ Далі — векторна графіка"],vektor:["/seredovyshcha/multstudiia/","🎬 Оживи векторних героїв у МультСтудії"]};
/* ☕ Кампанія «Стажер у кав'ярні «Байт»» (?camp=bait): сюжетний банер і «Далі — розділ N» */
const CAMP=new URLSearchParams(location.search).get("camp")==="bait";
function campHit(){return CAMP&&window.BAIT?BAIT.find(C.id,setKey):null}
function campNext(){const h=campHit();if(!h)return null;const T=BAIT.T[h.tr],nx=T.ch[h.i+1];
  if(!BAIT.ok(S&&S.res))return["/seredovyshcha/kaviarnia/?tr="+h.tr,"☕ Для зарахування розділу потрібна оцінка від "+BAIT.MIN+" — дороби й здай ще раз. Назад у «Байт»"];
  return["/seredovyshcha/kaviarnia/?tr="+h.tr,nx?"☕ Назад у «Байт» — розділ "+(h.i+2)+": «"+nx.t+"»":"☕ Назад у «Байт» — фінал кампанії"]}
function campDraw(){const b=$("#kCamp");if(!b)return;const h=campHit();if(!h){b.hidden=true;return}const T=BAIT.T[h.tr];
  b.hidden=false;b.innerHTML=`<a href="/seredovyshcha/kaviarnia/?tr=${h.tr}">☕ Кав'ярня «Байт» · ${esc(T.n)}</a><b>Розділ ${h.i+1} з ${T.ch.length}. ${esc(h.c.t)}</b><p><i>${esc(h.c.who)}:</i> ${esc(h.c.story)}</p><small>${esc(h.c.note)}</small>`}
function campLoad(){if(!CAMP)return;if(window.BAIT){campDraw();return}if(document.getElementById("baitJs"))return;
  const x=document.createElement("script");x.id="baitJs";x.src="/seredovyshcha/kaviarnia/camp.js";x.onload=()=>{campDraw();if(S&&S.res)renderRes()};document.head.appendChild(x)}
/* святкування результату (site/fx.js, anime.js): лише після справжньої здачі, не у вбудованому режимі */
function celebrate(r){if(!r||!r.stars||document.documentElement.classList.contains("k-embed"))return;const go=()=>{try{IHFX.win({stars:r.stars,el:$("#kRes")})}catch(e){}};
  if(window.IHFX)return go();if(document.getElementById("ihfxJs"))return;const x=document.createElement("script");x.id="ihfxJs";x.src="/site/fx.js?v=1";x.onload=go;document.head.appendChild(x)}
function renderRes(){
  const box=$("#kRes"),st=set();
  const sd=document.querySelector(".k-side");if(sd)sd.classList.toggle("res",!!S.res);
  if(!S.res){box.classList.remove("on");$("#kSubmit").hidden=false;$("#kAgain").hidden=false;$("#kRedo").hidden=true;return}
  const r=S.res;box.classList.add("on");
  $("#kGrade").textContent=r.grade;
  $("#kInfo").innerHTML=`${r.xp!=null?`<span class="k-xp">${r.stars?"⭐".repeat(r.stars)+" · ":""}+${r.xp} XP</span>`:""}<span>виконано ${r.n} з ${r.tot}</span><span>· невиконаних при здачі: ${r.err}</span><span>· час ${hm(r.T)} (норма ${hm(r.norm)})</span>${r.mult<1?`<span>· повторна здача ×0,8</span>`:""}${r.tooFast?`<span>· ⚠ занадто швидко</span>`:""}`;
  {let nx=$("#kNext");const N=campNext()||NEXT[C.id];if(N&&!$("#shlC")&&!document.documentElement.classList.contains("k-embed")){if(!nx){nx=document.createElement("a");nx.id="kNext";nx.className="k-next";$("#kInfo").after(nx)}nx.href=N[0];nx.textContent=N[1]+" →"}else if(nx)nx.remove()}
  $("#kSubmit").hidden=true;$("#kAgain").hidden=false;
  $("#kRedo").hidden=!(S.sub<2&&r.n<r.tot);
}
function line(name,cls){
  const st=set(),r=S.res||compute();
  const tasks=st.tasks.map((t,i)=>"С"+(i+1)+":"+(S.done[i]?"0":(S.skip&&S.skip[i]?"п":"н"))).join(",");
  return["v1",st.cls||C.cls||"—",C.title+" · "+st.name,clean(cls),clean(name),ls.get("env-att-"+C.id+"-"+setKey,1),"середовище",r.grade,r.n+" з "+r.tot,Math.round(100*r.n/r.tot),r.err||0,hm(r.T),hm(r.norm),r.tooFast?"занадто швидко":"",S.res?"завершено":"не завершено",tasks].join("|");
}
function chooseSet(k,reset){
  if(reset){try{Object.keys(localStorage).filter(x=>x.indexOf("env-bit-"+C.id+"-"+k+"-")===0).forEach(x=>localStorage.removeItem(x))}catch(e){}}
  setKey=k;ls.set("env-last-"+C.id,k);
  try{const M={t:C.title,p:location.pathname,s:{}};Object.entries(C.sets).forEach(([sk,v])=>M.s[sk]={n:v.name,c:v.cls||C.cls,tot:v.tasks.length});ls.set("env-meta-"+C.id,M);
    const u=location.pathname+"?set="+k,h=ls.get("ui-hist",[]).filter(x=>x.u!==u);h.unshift({u,t:C.title+" · "+C.sets[k].name,ts:Date.now()});ls.set("ui-hist",h.slice(0,40))}catch(e){}
  S=reset?fresh():ls.get("env-"+C.id+"-"+k,null)||fresh();oldTime();
  if(reset){save()}
  const sel=$("#kSet");if(sel)sel.value=k;
  C.onSet&&C.onSet(k,!!reset||!ls.get("env-"+C.id+"-"+k+"-started",false));
  {const cl=C.sets[k].cls||C.cls;const tryS=()=>{if(window.USPEAK_LOAD){if(cl<=4)USPEAK_LOAD()}else setTimeout(tryS,500)};tryS();}
  ls.set("env-"+C.id+"-"+k+"-started",true);
  renderSide();campDraw();
}
/* вибір набору завдань: усі набори картками з прогресом */
function setStat(k){const s=ls.get("env-"+C.id+"-"+k,null),tot=C.sets[k].tasks.length;if(!s)return{t:"не розпочато",c:""};
  if(s.res)return{t:"здано · оцінка "+s.res.grade,c:"done"};const n=Object.values(s.done||{}).filter(Boolean).length;return n?{t:"виконано "+n+" з "+tot,c:"go"}:{t:"не розпочато",c:""}}
function setsDlg(){let d=document.getElementById("kSets");if(!d){d=document.createElement("dialog");d.id="kSets";d.className="k-sets";document.body.append(d);
    d.addEventListener("click",e=>{if(e.target===d)d.close();const b=e.target.closest("[data-k]");if(b){d.close();chooseSet(b.dataset.k,false);history.replaceState(null,"","?set="+b.dataset.k);toast("Набір: "+C.sets[b.dataset.k].name)}})}
  return d}
/* перший вхід, клас невідомий: лише одне питання — «Який клас?»; відповідь пам'ятаємо (vse-k — той самий ключ, що в бібліотеці) */
const easy=n=>Object.keys(C.sets).filter(k=>String(C.sets[k].cls||C.cls)===String(n)).sort((a,b)=>(C.sets[a].lvl||1)-(C.sets[b].lvl||1))[0]||null;
function openStart(){const d=setsDlg(),L=[...new Set(Object.values(C.sets).map(s=>s.cls||C.cls).filter(Boolean))].sort((a,b)=>a-b);if(L.length<2)return openSets();
  d.innerHTML=`<div class="k-sets-h"><h3>У якому ти класі?</h3><button type="button" class="k-x" onclick="this.closest('dialog').close()" aria-label="Закрити">✕</button></div><p class="k-sets-p">${esc(C.title)} відкриє набір саме для твого класу, від найлегшого.</p><div class="k-cls">${L.map(n=>`<button type="button" data-n="${n}">${n}</button>`).join("")}</div><button type="button" class="k-oth">Інші набори (${Object.keys(C.sets).length}) ▸</button>`;
  d.querySelectorAll("[data-n]").forEach(b=>b.onclick=()=>{const k=easy(b.dataset.n);try{localStorage.setItem("vse-k",b.dataset.n)}catch(e){}d.close();if(k){chooseSet(k,false);toast("Набір: "+C.sets[k].name,4000)}});
  d.querySelector(".k-oth").onclick=()=>{d.close();openSets()};d.showModal()}
function openSets(){const d=setsDlg();
  const keys=Object.keys(C.sets);
  d.innerHTML=`<div class="k-sets-h"><h3>📚 ${esc(C.title)}: усі набори завдань (${keys.length})</h3><button type="button" class="k-x" onclick="this.closest('dialog').close()" aria-label="Закрити">✕</button></div><p class="k-sets-p">Обери набір. Кожен набір має свої завдання й окрему оцінку; прогрес зберігається.</p><div class="k-sets-g">`+
    keys.map((k,i)=>{const s=C.sets[k],stt=setStat(k);return`<button type="button" data-k="${k}" class="${k===setKey?"cur ":""}${stt.c}"><b>${i+1}. ${esc(s.name)}</b><span>${s.cls||C.cls||""} клас${s.lvl?" · "+LVN[s.lvl]:""} · ${s.tasks.length} завдан${s.tasks.length===1||s.tasks.length>20&&s.tasks.length%10===1||s.tasks.length%10>1&&s.tasks.length%10<5&&(s.tasks.length<12||s.tasks.length>14)?"ня":"ь"}</span><i>${k===setKey?"▶ відкрито зараз":stt.t}</i></button>`}).join("")+`</div>`;
  d.showModal()}
/* SEO-блок середовища (section.envt) — у кінець прокручуваної області середовища, а не поруч із ним у body:
   body — flex-колонка висотою 100%, тож блок поруч стискав середовище до нуля на телефоні (видно лише текст) */
function envtIn(){const s=document.querySelector("body > section.envt"),m=document.querySelector(".k-main");if(s&&m)m.append(s)}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",envtIn);
function build(){
  if(!window.XP&&!document.getElementById("xpJs")){const x=document.createElement("script");x.id="xpJs";x.src="/site/xp.js";x.defer=true;document.head.appendChild(x)}
  const top=document.createElement("header");top.className="k-top";
  const NS=Object.keys(C.sets).length;
  const opts=Object.entries(C.sets).map(([k,s],i)=>`<option value="${k}">${i+1}. ${esc(s.name)}${s.lvl?" "+"⭐".repeat(s.lvl):""} · ${s.tasks.length} завд.</option>`).join("");
  top.innerHTML=`<a class="home" href="/seredovyshcha/">← Середовища</a><h1 class="k-h1">${esc(C.title).replace(/([а-яіїєґ])(?=[А-ЯІЇЄҐ])/g,"$1<wbr>")}</h1><span class="sub">${esc(C.sub||"")}</span><span class="sp"></span><label class="sub">Набір <b>(${NS})</b>: <select id="kSet">${opts}</select></label>${NS>1?`<button type="button" class="k-allsets" id="kAll">📚 Усі набори завдань (${NS})</button>`:""}<span class="k-timer" id="kTimer">⏱ 00:00</span><button type="button" class="k-tour k-skr" id="kSkrB" title="Мій рюкзак: взяти, покласти, зберегти на пристрій" aria-label="Мій рюкзак">🎒</button><button type="button" class="k-tour k-skr" id="kShB" title="Поділитися роботою з позначкою urokinfo" aria-label="Поділитися">📤</button><button type="button" class="k-tour" id="kTourB" title="Екскурсія середовищем" aria-label="Екскурсія середовищем">🧭</button>`;
  const main=document.getElementById("app");main.classList.add("k-main");
  const wrap=document.createElement("div");wrap.className="k-wrap";
  main.parentNode.insertBefore(wrap,main);wrap.append(main);
  const side=document.createElement("aside");side.className="k-side";
  side.innerHTML=`<h2>Завдання <span><span id="kCount" class="sub"></span> <button class="k-toggle" id="kTog" type="button">згорнути</button></span></h2><div class="k-prog"><i id="kProg"></i></div><div class="k-setline" id="kSetLine"></div><div class="k-camp" id="kCamp" hidden></div><div class="story" id="kStory"></div><ul class="k-tasks" id="kTasks"></ul>
<div class="k-act"><button class="btn" id="kSubmit" type="button">Здати роботу й отримати оцінку</button><button class="btn ghost" id="kRedo" type="button" hidden>Доробити й здати ще раз (×0,8)</button><button class="btn ghost" id="kAgain" type="button">↺ Почати цей набір заново</button></div>
<div class="k-res" id="kRes"><div class="row" style="align-items:baseline;gap:10px"><span class="big" id="kGrade">—</span><span>з 12</span></div><div class="row" id="kInfo"></div>
<input id="kName" placeholder="Прізвище та ім'я" autocomplete="name"><input id="kCls" placeholder="Клас, напр. 8-Б"><a class="btn send" id="kSend" href="#" target="_blank" rel="noopener" style="text-align:center;text-decoration:none">📤 Надіслати вчителю</a><div class="msg" id="kMsg"></div></div>`;
  wrap.append(side);document.body.insertBefore(top,wrap);
  envtIn();
  const bar=document.createElement("div");bar.id="kDone";bar.className="k-done";bar.innerHTML='<span>🎉 Усі завдання виконано!</span><button class="btn" type="button">Здати роботу<span> й отримати оцінку</span></button>';document.body.append(bar);
  bar.querySelector("button").onclick=()=>{side.classList.remove("min");const tg=$("#kTog");if(tg)tg.textContent="згорнути";submit();bar.classList.remove("on")};
  $("#kSet").onchange=e=>chooseSet(e.target.value,false);
  if($("#kAll"))$("#kAll").onclick=openSets;
  $("#kSubmit").onclick=submit;
  $("#kRedo").onclick=()=>{S.res=null;S.tEnd=0;save();renderRes();refresh();toast("Доробляй завдання й здавай ще раз")};
  $("#kAgain").onclick=()=>{if(!confirm("Почати цей набір завдань заново? Поточна робота зникне."))return;ls.set("env-att-"+C.id+"-"+setKey,ls.get("env-att-"+C.id+"-"+setKey,1)+1);chooseSet(setKey,true)};
  const togSide=()=>{side.classList.toggle("min");$("#kTog").textContent=side.classList.contains("min")?"розгорнути ▴":"згорнути ▾"};
  $("#kTog").onclick=e=>{e.stopPropagation();togSide()};side.querySelector("h2").onclick=()=>{if(matchMedia("(max-width:860px)").matches)togSide()};
  if(matchMedia("(max-width:860px)").matches&&!document.documentElement.classList.contains("k-embed")){side.classList.add("min");$("#kTog").textContent="розгорнути ▴"}
  $("#kSend").onclick=e=>{const n=$("#kName").value.trim(),c=$("#kCls").value.trim(),m=$("#kMsg");
    if(!S.res){e.preventDefault();m.textContent="Спершу натисни «Здати роботу»";return}
    if(!n||!c){e.preventDefault();m.textContent="Впиши прізвище, ім'я та клас";(n?$("#kCls"):$("#kName")).focus();return}
    ls.set("env-who",{n,c});m.textContent="";e.currentTarget.href=FORM+encodeURIComponent(line(n,c));};
  const who=ls.get("env-who",null);if(who){$("#kName").value=who.n;$("#kCls").value=who.c}
  main.addEventListener("pointerdown",touch,true);main.addEventListener("keydown",touch,true);
  timerI=setInterval(tick,1000);
  $("#kTourB").onclick=()=>tour(false);
  $("#kSkrB").onclick=skrMenu;HER.sync();skrHash();$("#kShB").onclick=shareWork;
}
/* 🎒 Мій рюкзак (site/skrynia.js): спільні герої, фони, постери між усіма середовищами + збереження рюкзака на пристрій.
   Середовище може дати свої дії: KIT.start({…, skrynia:{put:()=>canvas, putKinds:[…], take:{kinds:[…],label,title,fn(rec)}}}) */
function needSkr(){return window.SKR?Promise.resolve():new Promise((res,rej)=>{const s=document.createElement("script");s.src="/site/skrynia.js";s.onload=res;s.onerror=rej;document.head.append(s)})}
function autoCanvas(){let best=null,ba=0;document.querySelectorAll("#app canvas").forEach(c=>{const r=c.getBoundingClientRect(),a=r.width*r.height;if(a<30000||c.width*c.height<30000)return;let ok=false;try{ok=!!c.getContext("2d")}catch(e){}if(ok&&a>ba){best=c;ba=a}});return best}
/* редактори на ed.js (ДизайнЛаб, ВекторЛаб): поточна сторінка як зображення */
function edPut(){const E=window.ED;if(!E||!E.page||!E.pageSVG)return null;const p=E.page();if(!p||!p.objs||!p.objs.length)return null;return "data:image/svg+xml;charset=utf-8,"+encodeURIComponent(E.pageSVG(p))}
function putSource(){const cf=C.skrynia||{};if(cf.put)return cf.put;if(window.ED&&window.ED.pageSVG)return edPut;return autoCanvas()?autoCanvas:null}
function safe(put){return put&&(()=>{const c=put();if(!c)return null;if(typeof c==="string")return c;try{c.toDataURL("image/png")}catch(e){toast("Цей малюнок не можна зберегти: у ньому чужа картинка з інтернету");return null}return c})}
function skrKinds(){const cf=C.skrynia||{};return cf.putKinds||(window.ED&&window.ED.pageSVG?["poster","bg","item","hero"]:null)}
/* 📤 Поділитися: робота з екрана з позначкою «Зроблено на urokinfo.com.ua» і посиланнями urokinfo в соцмережах */
function shareWork(){needSkr().then(()=>{const cf=C.skrynia||{};if(cf.share){cf.share();return}const put=safe(putSource()),img=put&&put();if(!img){toast("На екрані поки нема роботи, якою можна поділитися 🙂");return}
  SKR.shareDialog({img,name:(cf.putName||C.title||"Моя робота"),env:C.id,url:location.origin+location.pathname})},()=>toast("Не вдалося відкрити «Поділитися» — онови сторінку"))}
function skrMenu(){needSkr().then(()=>{keepOn();const cf=C.skrynia||{};
  SKR.menu({env:C.id,title:C.title,put:safe(putSource()),putKinds:skrKinds(),putName:cf.putName,take:takeW(cf.take),putFile:cf.putFile,putFileLabel:cf.putFileLabel})},()=>toast("Рюкзак не відкрився — онови сторінку"))}
/* «▶ Відкрити» зі сторінки «Мій рюкзак»: адреса середовища з #skr=id → запис іде в take.fn середовища */
function takeW(t){return t&&t.fn?Object.assign({},t,{fn:r=>{try{/* картинка чи звук — це вставка, а не «моя відкрита робота»: інакше автозбереження перезаписало б її */if(/^(doc|film|game)$/.test(r&&r.kind))SKR.setWork(C.id+"-"+setKey,r);lastName=r&&r.name||"";openPend=0}catch(e){}return t.fn(r)}}):t}
/* прийшли з річчю з рюкзака: питання про клас змінило б набір, і річ зникла б */
const SKR_IN=/[#&]skr=/.test(location.hash);
function skrHash(){const cf=C.skrynia||{};if(!/[#&]skr=/.test(location.hash)||!cf.take||!cf.take.fn)return;needSkr().then(()=>SKR.fromHash()).then(r=>{if(r)setTimeout(()=>takeW(cf.take).fn(r),300)},()=>{})}
/* 📄 Документ, презентація, таблиця й код самі потрапляють у «Мій рюкзак»: коли учень зупинився (20 с без дій) або пішов з вкладки */
let lastIn=Date.now(),dirty=0,autoBusy=0;
function autoFile(force){const cf=C.skrynia||{};if(window.SKR&&SKR.resetting)return;if(!dirty||autoBusy||!cf.putFile||!(force||/^(dokument|prezentatsiia|tablytsi|kodstudiia)$/.test(C.id))||document.documentElement.classList.contains("k-embed"))return;
  const a=document.activeElement;if(!force&&a&&/^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName)&&!document.hidden)return;if(document.querySelector("mark.find"))return;
  autoBusy=1;dirty=0;QUIET=1;return Promise.resolve().then(()=>cf.putFile()).then(f=>{QUIET=0;return needSkr().then(()=>{const key=C.id+"-"+setKey;if(!f||!f.file){SKR.newWork(key);return}
    if(openPend&&f.name!==lastName)SKR.newWork(key);openPend=0;lastName=f.name;return SKR.putAuto&&SKR.putAuto(Object.assign({},f,{from:C.id,wid:SKR.workId(key)}))})}).catch(()=>{}).then(()=>{QUIET=0;autoBusy=0})}
/* 🧭 вихід на карту експедиції: і мультик теж (сам він у рюкзак не лягає, бо збереження зупиняє показ) */
function keepOn(){if(window.SKR&&C&&C.skrynia&&C.skrynia.putFile)SKR.keep=()=>{dirty=1;const a=document.activeElement;a&&a.blur&&a.blur();return autoFile(1)}}
let openPend=0,lastName="";
/* «Новий» чи «Чистий аркуш» — нова робота; «Відкрити» — нова, якщо відкрили інший файл */
document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest("button,label");if(!b||b.closest(".skr-dlg,.k-top"))return;const t=b.textContent||"";
  if(b.id==="bNew"||/^[^А-ЯҐЄІЇа-яґєії]*(Нов(ий|а|е)|Чистий|Почати (з нуля|заново))/.test(t)){try{localStorage.removeItem("aw-"+C.id+"-"+setKey)}catch(x){}}else if(b.id==="bOpen"||/Відкрити/.test(t))openPend=1},true);
["keydown","pointerdown","input","change"].forEach(ev=>document.addEventListener(ev,()=>{lastIn=Date.now();dirty=1},true));
setInterval(()=>{if(C&&Date.now()-lastIn>20000)autoFile()},10000);
document.addEventListener("visibilitychange",()=>{if(document.hidden){if(S&&S.t0&&!S.res)save();C&&autoFile()}else{tkAt=Date.now();acted()}});
/* ✨ «Що далі?» як у Барвинці: після здачі чи збереження PNG — поклади роботу в рюкзак і візьми в інше середовище */
const NEXT_IT={dyzain:["scene","film"],vektor:["film","game"],fotolab:["scene","film"]};
function offerNext(ask){if(document.documentElement.classList.contains("k-embed"))return;let put=null;try{put=safe(putSource())}catch(e){}if(!put)return;
  /* 🧭 учень іде шляхом: один наступний крок, а рюкзак — посиланням під ним */
  const way=$("#shlC .mr");if(way&&ask!==1){if(!way.querySelector("[data-bag]")){const b=document.createElement("button");b.type="button";b.dataset.bag="1";b.textContent="🎒 Покласти роботу в рюкзак";b.onclick=()=>{b.remove();offerNext(1)};way.prepend(b)}return}
  needSkr().then(()=>{if(!SKR.next)return;const cf=C.skrynia||{};
    SKR.next({env:C.id,force:ask===1,text:"Гарна робота! Поклади її в рюкзак, і вона оживе в іншому середовищі:",items:cf.next||NEXT_IT[C.id]||["film","game"],
      put(){const c=put();if(!c){toast("На екрані поки нема малюнка, який можна покласти в рюкзак");return}
        SKR.putDialog({img:c,from:C.id,kinds:skrKinds()||["poster","bg","item","hero"],name:cf.putName}).then(id=>{if(id)SKR.get(id).then(r=>SKR.next({env:C.id,force:1,text:"Твоя робота в рюкзаку. Куди її візьмемо?",items:SKR.goes[r&&r.kind]||["film","box"]}),()=>{})})}});
    /* після здачі картка стає в панель під результатом, щоб не закривати «Надіслати вчителю» */
    if(S&&S.res){const d=document.querySelector(".skr-nx");if(d)$("#kRes").after(d)}},()=>{})}
document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest("button,a");if(!b||b.closest(".skr-dlg,.skr-nx,.k-top"))return;
  if(/PNG|Зберегти малюнок|Зберегти зображення/.test(b.textContent||""))setTimeout(offerNext,1500)},true);

/* 🧭 Екскурсія середовищем (site/tour.js, Driver.js): один раз на всі середовища, після вибору набору */
function tour(auto){if(document.documentElement.classList.contains("k-embed"))return;
  const go=()=>{if(!window.IHTOUR)return;const dl=document.getElementById("kSets");if(auto&&dl&&dl.open){dl.addEventListener("close",()=>setTimeout(()=>tour(true),300),{once:true});return}
    IHTOUR.run("kit",[
      {t:"Як працює середовище 🐞",d:"Ліворуч робоче поле, праворуч (на телефоні — знизу) список завдань. Покажу за пів хвилини."},
      {el:document.querySelector("#kAll")&&innerWidth>900?"#kAll":"#kSet",t:"Набір завдань",d:"У кожного набору свої завдання й окрема оцінка. Прогрес зберігається сам."},
      {el:"#kTasks",t:"Завдання",d:"Виконуй по черзі прямо в робочому полі. Виконане завдання саме позначається ✓.",side:"left"},
      {el:"#app",t:"Робоче поле",d:"Тут ти працюєш руками: вписуєш, перетягуєш, будуєш. Тут ніщо не зламається, пробуй сміливо.",side:"top"},
      {el:"#kSubmit",t:"Здати роботу",d:"Коли готово, здай роботу: отримаєш оцінку з 12, зірки й XP.",side:"left"},
      {el:"#kSend",t:"Надіслати вчителю",d:"Впиши ім'я та клас і надішли за кодом від учителя. Без коду отримаєш картку результату. На живому уроці результат піде вчителю сам."},
      {el:"#kTourB",t:"Екскурсія ще раз",d:"Цей компас покаже все знову."}],{auto})};
  if(window.IHTOUR)return go();
  if(!document.getElementById("tourJs")){const s=document.createElement("script");s.id="tourJs";s.src="/site/tour.js?v=1";s.onload=go;document.head.appendChild(s)}}
function classSet(keys){let n="";try{n=(document.referrer.startsWith(location.origin+"/")&&(new URL(document.referrer).pathname.match(/^\/(\d+)(?:-11)?-klas\//)||[])[1])||sessionStorage.getItem("ui-cls")||localStorage.getItem("vse-k")||""}catch(e){}
  if(!n)return null;return keys.filter(k=>String(C.sets[k].cls)===n).sort((a,b)=>(C.sets[a].lvl||1)-(C.sets[b].lvl||1))[0]||null}
/* річ із рюкзака → невелика картинка (dataURL), щоб зберегти її разом із роботою */
function pic(r,m){return new Promise((ok,no)=>{const u=URL.createObjectURL(r.blob),i=new Image;i.onload=()=>{const w=i.naturalWidth||256,h=i.naturalHeight||256,k=Math.min(1,(m||220)/Math.max(w,h)),c=document.createElement("canvas");c.width=Math.max(1,Math.round(w*k));c.height=Math.max(1,Math.round(h*k));c.getContext("2d").drawImage(i,0,0,c.width,c.height);URL.revokeObjectURL(u);try{ok(c.toDataURL("image/png"))}catch(e){no(e)}};i.onerror=e=>{URL.revokeObjectURL(u);no(e)};i.src=u})}
/* 🦸 свій герой: узятий у це середовище (mh-<id>) або вдягнений у рюкзаку, слот «Герой» (inv-eq.hero, кеш mh-all).
   Лише вигляд: на завдання й оцінку не впливає. Середовище дає onHero() — перемалювати, коли герой з'явився */
const HER={get(){const o=ls.get("mh-"+C.id,null);if(o)return o.u||"";const a=ls.get("mh-all",null),e=ls.get("inv-eq",null);return a&&e&&e.hero&&a.id===e.hero?a.u:""},
 set(r){return pic(r,200).then(u=>{ls.set("mh-"+C.id,{u,n:r.name||""});C.onHero&&C.onHero();return u})},
 sync(){const e=ls.get("inv-eq",null),id=e&&e.hero,a=ls.get("mh-all",null);if(!id||a&&a.id===id||!C.onHero)return;needSkr().then(()=>SKR.get(id)).then(r=>r&&r.blob&&pic(r,200).then(u=>{ls.set("mh-all",{id,u});C.onHero&&C.onHero()})).catch(()=>{})},
 take(label,title,say){return{kinds:["hero","item"],label,title,fn(r){HER.set(r).then(()=>toast(say.replace("%",r.name||"Твій герой")),()=>toast("Цю картинку не вдалося відкрити"))}}}};
window.KIT={pic:(r,m)=>pic(r,m),hero:HER,reveal,openSets:()=>openSets(),line:(n,c)=>line(n,c),
  start(cfg){C=cfg;campLoad();const EMB=new URLSearchParams(location.search).get("embed")==="1";if(EMB){document.documentElement.classList.add("k-embed");if(new URLSearchParams(location.search).get("full")==="1")document.documentElement.classList.add("k-full");/* частина уроку: оцінку ставить сам урок */if(new URLSearchParams(location.search).get("urok")==="1")document.documentElement.classList.add("k-urok")};build();const keys=Object.keys(C.sets);const q=new URLSearchParams(location.search).get("set");
    const first=!q&&!ls.get("env-last-"+C.id,null);
    /* перший вхід без ?set: якщо клас відомий (учень прийшов зі сторінки класу чи уроку) — одразу набір цього класу, найлегший; інакше — вікно вибору */
    const mine=first?classSet(keys):null;
    const k=(q&&C.sets[q])?q:(mine||ls.get("env-last-"+C.id,keys[0]));chooseSet(C.sets[k]?k:keys[0],false);
    if(first&&!mine&&keys.length>1&&!EMB&&!SKR_IN&&!C.deep)setTimeout(openStart,400);
    if(!q&&!first&&!EMB&&keys.length>1){const s=ls.get("env-"+C.id+"-"+k,null),x=s&&setStat(k);if(x&&x.c)setTimeout(()=>toast("Продовжуємо: "+C.sets[k].name+" · "+x.t,4500),500)}
    if(mine&&keys.length>1&&!EMB)setTimeout(()=>toast("Набір для "+C.sets[mine].cls+" класу: "+C.sets[mine].name,4000),500);
    if(!EMB){/* перший візит: спершу вибір набору, а екскурсія — лише після того, як вікно наборів закрито (не двома вікнами поспіль) */
      const aT=()=>{try{if(localStorage.getItem("ih-tour-kit"))return;const d=document.getElementById("kSets");if(d&&d.open){d.addEventListener("close",()=>setTimeout(aT,700),{once:true});return}tour(true)}catch(e){}};
      setTimeout(aT,1200)}
    setInterval(refresh,1500);},
  refresh,touch,toast,esc,ls,needSkr:()=>needSkr(),
  /* набір заново без запитання: середовище вже спитало саме */
  again(){ls.set("env-att-"+C.id+"-"+setKey,ls.get("env-att-"+C.id+"-"+setKey,1)+1);chooseSet(setKey,true)},
  get set(){return setKey},
  load(def){return ls.get("env-data-"+C.id+"-"+setKey,def)},
  store(v){try{localStorage.setItem("env-data-"+C.id+"-"+setKey,JSON.stringify(v));KIT.full=0}catch(e){if(!KIT.full){KIT.full=1;toast("⚠️ Пам'ять браузера заповнена, зміни не зберігаються. Поклади роботу в рюкзак 🎒 або збережи файлом.",9000)}}},
  frozen(){return !!(S&&S.res)}
};
})();

(function(){var h=location.hostname;if(window.__ugd||location.protocol==="file:"||/(^|\.)urokinfo\.com\.ua$|github\.io$|^localhost$|^127\./.test(h))return;window.__ugd=1;var f=function(){if(document.getElementById("ugd"))return;var b=document.createElement("a");b.id="ugd";b.href="https://urokinfo.com.ua"+location.pathname;b.textContent="Цей матеріал скопійовано з urokinfo.com.ua без дозволу — відкрити оригінал →";b.style.cssText="position:fixed;left:0;right:0;top:0;z-index:2147483647;background:#e03131;color:#fff;font:800 15px system-ui,sans-serif;padding:10px;text-align:center;text-decoration:none";document.body.appendChild(b)};document.readyState==="loading"?document.addEventListener("DOMContentLoaded",f):f()})();

/* один H1 на сторінку: якщо є SEO-блок середовища (#envt-h), заголовок шапки стає звичайним текстом */
(function(){function f(){if(!document.getElementById("envt-h"))return;document.querySelectorAll("h1.k-h1").forEach(function(h){var b=document.createElement("b");b.className="k-h1";b.innerHTML=h.innerHTML;h.replaceWith(b)})}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",f);else f()})();
/* сигналізація поломок: технічні помилки → автору (site/err.js) */
(function(){if(window.__ihErr||document.getElementById("errJs"))return;var s=document.createElement("script");s.id="errJs";s.src="/site/err.js";s.async=true;(document.head||document.documentElement).appendChild(s)})();
