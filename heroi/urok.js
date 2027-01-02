/* Урок «Герой за одне заняття», 5–7 клас (/heroi/?k=5|6|7).
   Кроки: 1 чому рука не махає → 2 свій герой (Барвинка, готовий контур, Ательє, рюкзак) → 3 характер і сценарій → 4 мультик у МультСтудії → 5 прем'єра й вихідний квиток → оцінка.
   Середовища відкриваються вікном поверх уроку, тож Пульт учителя весь час бачить одну сторінку. Стан: localStorage heroi-<клас>; відео — IndexedDB «urokinfo-heroi». */
import {Stage,glek,G0,LIM,hands,grips,CALM} from "./stsena.js";
const $=(s,b)=>(b||document).querySelector(s),$$=(s,b)=>[...(b||document).querySelectorAll(s)],esc=s=>String(s==null?"":s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const Q=new URLSearchParams(location.search),K=[5,6,7].includes(+Q.get("k"))?+Q.get("k"):5,KEY="heroi-"+K,NORM=40;
document.documentElement.dataset.k=K;
const FORM="https://docs.google.com/forms/d/e/1FAIpQLSeaDGNzqpEMjZyDt4WUwg3k3FAhGGW4pG1E8IcOk8b4LQsBVw/viewform?usp=pp_url&entry.1997531456=";
const ls={g(k,d){try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}},s(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}},d(k){try{localStorage.removeItem(k)}catch(e){}}};
const FILM={5:["Твій герой на сцені","Фон, де він живе","Іде, а потім махає","Каже свою фразу","Мультик знято"],6:["Двоє героїв на сцені","Фон для зустрічі","Три різні дії","Розмова по черзі","Блок «Повторити»","Мультик знято"],7:["Сцена 1: проблема","Герой каже, що сталося","Сцена 2: розв'язка","У сцені 2 герой діє","Перегляд обох сцен","Мультик знято"]}[K];
const BOARD={5:["Герой <b>виходить</b> на сцену.","<b>Махає</b> рукою глядачам.","<b>Каже</b> свою фразу."],6:["Герой <b>виходить</b> і робить щось цікаве.","З'являється <b>другий герой</b>. Вони вітаються.","Твій герой каже фразу, другий <b>чекає й відповідає</b>."],7:["<b>Сцена 1.</b> Двоє героїв. Щось пішло не так.","Герой каже, <b>що сталося</b>.","<b>Сцена 2.</b> Герой діє, і все вирішено."]}[K];
const NAMES=["Проба","Герой","Роль","Мультик","Показ"],PARTS=[["head","Голова","киває","не киває: зроби тонку шию"],["armL","Ліва рука","махає","не махає: тулуб ширше, а руку відсунь"],["armR","Права рука","махає","не махає: тулуб ширше, а руку відсунь"],["legs","Ноги","крокують","не крокують: лиши між ними просвіт"]];
/* назви, які середовища дають самі */const DEFN=/^(мій )?(герой|малюнок)|розмальовк|аркуш|^робота/i;
const fresh=()=>({v:1,sid:Math.random().toString(36).slice(2),st:1,max:1,g:{p:{...G0},err:0,ok:0,pr:null},h:null,sc:{},f:{d:0,done:{}},q:{err:0},tm:0,at:Date.now(),n:ls.g(KEY+"-n",0)+1,res:null});
let S=ls.g(KEY,null);/* нова робота: сцена попереднього учня за цим комп'ютером не потрапляє в чужий мультик */if(!S||S.v!==1){S=fresh();clearEnv()}
let T0=0;const save=()=>{S.at=Date.now();ls.s(KEY,S)},touch=()=>{if(!T0)T0=1};
const hm=ms=>{const s=Math.max(0,Math.round(ms/1000));return Math.floor(s/60)+" хв "+String(s%60).padStart(2,"0")+" с"};
/* час роботи: лише коли учень щось робить (у вікні середовища дії рахує вбудована сторінка) */
let act=0;["pointerdown","keydown","input"].forEach(e=>addEventListener(e,()=>{act=Date.now()},{capture:true,passive:true}));
setInterval(()=>{if(document.hidden||S.res)return;const f=ov&&!ov.classList.contains("off")&&document.activeElement===ov.querySelector("iframe");if(f)act=Math.max(act,Date.now()-60000);if(act&&Date.now()-act<120000){S.tm+=5000;ls.s(KEY,S)}},5000);

/* ---------- відео мультика: лежить у браузері, поки не почали заново ---------- */
const vdb=()=>new Promise((ok,no)=>{const r=indexedDB.open("urokinfo-heroi",1);r.onupgradeneeded=()=>r.result.createObjectStore("v");r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)});
const vid=async(m,v)=>{try{const d=await vdb();return await new Promise((ok,no)=>{const t=d.transaction("v",m==="get"?"readonly":"readwrite"),s=t.objectStore("v"),q=m==="get"?s.get(KEY):m==="put"?s.put(v,KEY):s.delete(KEY);t.oncomplete=()=>{ok(q.result);d.close()};t.onerror=()=>no(t.error)})}catch(e){return null}};
let film=null;

/* ---------- сцена ---------- */
let G=null,has=false;const cvS=$("#scCv");
try{G=new Stage(cvS,getComputedStyle(document.documentElement).getPropertyValue("--c").trim())}catch(e){window.IH3D&&IH3D.fail&&IH3D.fail(e)}
const ACT=[["wave","👋 Махай"],["walk","🚶 Іди"],["dance","💃 Танцюй"],["jump","⤴️ Стрибай"]];
$("#acts").innerHTML=ACT.map(a=>`<button type="button" data-act="${a[0]}">${a[1].replace(/^(\S+) /,"<i>$1</i> ")}</button>`).join("");
$("#acts").onclick=e=>{const b=e.target.closest("[data-act]");if(b)go(b.dataset.act,3.2)};
function go(k,s){if(!G||!has)return;G.act(k,s);$$("#acts button").forEach(b=>b.setAttribute("aria-pressed",b.dataset.act===k));clearTimeout(go.t);go.t=setTimeout(()=>$$("#acts button").forEach(b=>b.setAttribute("aria-pressed",false)),s*1000)}
function none(on){has=!on;$(".sc").classList.toggle("emp",on);$("#scNone").hidden=!on;$("#acts").hidden=on;if(on&&G)G.clear();say("")}
function say(t,s){const b=$("#say");clearTimeout(say.t);b.hidden=!t;b.textContent=t||"";if(t&&s){G&&has&&G.act("say",s);say.t=setTimeout(()=>{b.hidden=true},s*1000)}}
const sheet=(p,o)=>{const c=document.createElement("canvas");c.width=c.height=512;glek(c.getContext("2d",{willReadFrequently:true}),p,o);return c};
function showGlek(p){if(!G)return null;const r=G.draw(sheet(p));none(false);return r}
const img=src=>new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=no;i.src=src});
const skr=()=>window.SKR?Promise.resolve(SKR):new Promise((ok,no)=>{let n=0;const t=setInterval(()=>{if(window.SKR){clearInterval(t);ok(SKR)}else if(++n>80){clearInterval(t);no(new Error("skr"))}},100)});
/* герой учня: з рюкзака за id, а якщо його там уже немає — зі збереженої картинки уроку */
async function showHero(){if(!S.h)return none(true),null;let r=null;try{const K=await skr();r=S.h.id&&await K.get(S.h.id)}catch(e){}
 let p=null;try{if(G){if(r&&r.look)p=await G.doll(r.look);if(!p){const u=r&&r.blob?URL.createObjectURL(r.blob):S.h.th;const i=await img(u);p=G.draw(i);if(r&&r.blob)URL.revokeObjectURL(u)}}}catch(e){}
 if(p)none(false);return p}
const flat=p=>p&&{head:p.head,armL:p.armL,armR:p.armR,legs:p.legL&&p.legR};

/* ---------- каркас ---------- */
const main=$("#step");
function strip(){const pic=[null,S.h&&S.h.th,null,S.f.th,null];$("#strip").innerHTML=NAMES.map((n,i)=>{const k=i+1,ok=S.max>k||S.res,cur=S.st===k&&!S.res;return`<li><button type="button" class="${cur?"cur":""} ${ok?"ok":""}" data-k="${k}" ${k>S.max?"disabled":""} ${cur?'aria-current="step"':""}><span class="im ${pic[i]?"p":""}" ${pic[i]?`style="background-image:url('${pic[i]}')"`:""}>${ok&&!pic[i]?"✓":k}</span><span>${n}</span></button></li>`}).join("")}
$("#strip").onclick=e=>{const b=e.target.closest("button");if(b&&!b.disabled&&!S.res)open(+b.dataset.k)};
let first=true;
function open(k){document.documentElement.classList.remove("fin");$("#anew").hidden=false;S.st=k;S.max=Math.max(S.max,k);save();strip();closeOv();say("");[0,s1,s2,s3,s4,s5][k]();live();if(!first){const y=$("#top").getBoundingClientRect();if(y.top<0||y.top>innerHeight*.5)$("#top").scrollIntoView({behavior:CALM?"auto":"smooth",block:"start"});const h=$("h2",main);if(h){h.tabIndex=-1;h.focus({preventScroll:true})}}first=false}
const live=()=>{try{window.LIVE&&window.__live&&__live()}catch(e){}};
const seen=el=>{if(!el)return;setTimeout(()=>{const r=el.getBoundingClientRect();if(r.bottom>innerHeight-8||r.top<0)el.scrollIntoView({behavior:CALM?"auto":"smooth",block:r.height>innerHeight*.7?"start":"nearest"})},60)};

/* ---------- 1. Проба: чому Глек не махає ---------- */
function s1(){const g=S.g;
 main.innerHTML=`<h2 id="top2">Чому Глек не махає?</h2><p>Глек намалював себе з притиснутими руками. Зараз комп'ютер зробить із малюнка живу фігуру.</p>
 <div id="pr"><p class="q">Натиснемо «Помахай». Що зробить Глек?</p><div class="opts"><button type="button" data-v="a">Підніме праву руку</button><button type="button" data-v="b">Хитнеться весь одразу</button><button type="button" data-v="c">Розсиплеться на шматки</button></div></div>
 <div id="fix" hidden><div id="why"></div><p class="q" style="margin-top:14px">Полагодь малюнок: тягни сині ручки, щоб руки й ноги відійшли від тулуба.</p><canvas class="sheet" id="sh" width="512" height="512" tabindex="0" role="img" aria-label="Аркуш із Глеком. Стрілка вправо розсуває руки, стрілка вгору розводить ноги."></canvas><div class="row"><button type="button" class="btn wide" id="run">▶ Оживити й помахати</button></div><div id="fb" aria-live="polite"></div></div>`;
 showGlek(g.ok?g.p:G0);$("#acts").hidden=!g.pr;
 const why=()=>{$("#pr").hidden=true;$("#fix").hidden=false;$("#why").innerHTML=`<div class="fb ${g.pr==="b"?"ok":""}">${g.pr==="b"?"<b>Так, вгадано!</b>":"<b>Подивись на сцену:</b> хитнувся весь."} Руки торкаються тулуба, тому комп'ютер бачить одну пляму. Окремої руки для нього немає.</div>`};
 $("#pr .opts").onclick=e=>{const b=e.target.closest("button");if(!b||g.pr)return;touch();g.pr=b.dataset.v;save();$("#acts").hidden=false;$$("#pr button").forEach(x=>{x.disabled=true;x.classList.toggle("sel",x===b)});go("wave",3);setTimeout(()=>{why();draw();seen($("#why"))},CALM?300:1700)};
 const c=$("#sh"),x=c.getContext("2d"),p=g.p;let on=-1;
 const draw=()=>{x.clearRect(0,0,512,512);glek(x,p,{grips:!g.ok,on})};
 const at=e=>{const r=c.getBoundingClientRect();return[(e.clientX-r.left)/r.width*512,(e.clientY-r.top)/r.height*512]},lim=(v,a,b)=>Math.max(a,Math.min(b,v));
 const move=(i,[a,b])=>{if(i<2){const s=i?1:-1,dx=(a-256)*s-62,dy=b-236;p[i?"aR":"aL"]=lim(Math.atan2(dx,dy),.05,LIM)}else p.lg=lim((Math.abs(a-256)-56)/62,0,1);draw()};
 c.onpointerdown=e=>{if(g.ok)return;const q=at(e),D=grips(p).map(h=>Math.hypot(h[0]-q[0],h[1]-q[1])),m=Math.min(...D);if(m>90)return;on=D.indexOf(m);c.setPointerCapture(e.pointerId);touch();draw()};
 c.onpointermove=e=>{if(on>=0)move(on,at(e))};c.onpointerup=c.onpointercancel=()=>{on=-1;draw();save()};
 c.onkeydown=e=>{const d={ArrowRight:.15,ArrowLeft:-.15}[e.key],l={ArrowUp:.15,ArrowDown:-.15}[e.key];if(g.ok||!d&&!l)return;e.preventDefault();if(d){p.aL=lim(p.aL+d,.05,LIM);p.aR=lim(p.aR+d,.05,LIM)}else p.lg=lim(p.lg+l,0,1);draw();save()};
 const done=()=>{$("#fb").innerHTML=`<div class="fb ok"><b>Ожив!</b> Тепер кожна рука й нога окремо, тому Глек махає і ходить. Правило аніматора: <b>між рукою й тулубом має бути просвіт</b>.</div><div class="row"><button type="button" class="btn wide" id="nx">Далі: малюю свого героя →</button></div>`;$("#run").hidden=true;$("#nx").onclick=()=>open(2)};
 $("#run").onclick=()=>{const r=flat(showGlek(p));if(!r)return;go("wave",3.4);const bad=PARTS.filter(q=>!r[q[0]]&&q[0]!=="head");if(!bad.length){g.ok=1;save();draw();done();setTimeout(()=>go("walk",3),3500)}else{g.err++;save();$("#fb").innerHTML=`<div class="fb bad"><b>Ще не все ворушиться.</b> ${bad.map(q=>q[1]+" "+(q[0]==="legs"?"ще разом":"ще торкається тулуба")).join(". ")}. Відсунь далі, щоб було видно аркуш.</div>`}seen($("#fb"));live()};
 if(g.pr)why();draw();if(g.ok)done()}

/* ---------- 2. Свій герой ---------- */
function s2(){
 main.innerHTML=`<h2>Намалюй свого героя</h2><p>Придумай власного героя, не з мультфільму чи гри. Щоб він ожив, малюй частини окремо.</p>
 <div class="pair" ${S.h&&PARTS.every(q=>S.h.p[q[0]])?"hidden":""}><figure class="no"><canvas id="pn" width="512" height="512" role="img" aria-label="Руки притиснуті до тулуба"></canvas><figcaption>✗ Руки притиснуті: одна пляма</figcaption></figure><figure class="yes"><canvas id="py" width="512" height="512" role="img" aria-label="Руки й ноги відсунуті від тулуба"></canvas><figcaption>✓ Є просвіти: усе ворушиться</figcaption></figure></div>
 <div id="got" aria-live="polite"></div>
 <div class="ways" id="ways"><button type="button" class="way" data-w="chystyi"><span class="pic">✏️</span><span><b>Малюю сам</b>Чистий аркуш у Барвинці, малюй від голови до ніг</span></button>
 <button type="button" class="way" data-w="kont"><span class="pic" style="background-image:url(kontury/robot.svg)"></span><span><b>Готовий контур</b>Розфарбуй і додай своє: шапку, плащ, візерунок</span></button>
 <div class="konts" id="konts" hidden>${[["robot","Робот"],["druh","Друг"],["zvir","Котик"]].map(q=>`<button type="button" data-w="${q[0]}"><img src="kontury/${q[0]}.svg" alt="" loading="lazy">${q[1]}</button>`).join("")}</div>
 <button type="button" class="way" data-w="atelie"><span class="pic">👗</span><span><b>Зібрати в Ательє</b>Без малювання: обери героя й одягни його</span></button>
 <button type="button" class="way" data-w="bag"><span class="pic">🎒</span><span><b>З мого рюкзака</b>Якщо герой уже намальований раніше</span></button></div>`;
 glek($("#pn").getContext("2d"),G0);glek($("#py").getContext("2d"),{aL:.85,aR:.85,lg:.8});
 $("#ways").onclick=async e=>{const b=e.target.closest("[data-w]");if(!b)return;touch();const w=b.dataset.w;if(w==="kont"){$("#konts").hidden=!$("#konts").hidden;seen($("#konts"));return}
  if(w==="bag"){try{const K=await skr(),r=await K.pick({kinds:["hero"],title:"🎒 Мій герой"});if(r)await take(r,"bag")}catch(x){note("Рюкзак ще завантажується. Спробуй за мить.")}return}
  if(w==="atelie")return ovAtelie();ovBarv(w)};
 if(S.h){showHero();got()}else none(true)}
const note=t=>{const g=$("#got");if(g){g.innerHTML=`<div class="fb bad">${t}</div>`;seen(g)}};
function got(){const h=S.h,p=h.p,n=PARTS.filter(q=>p[q[0]]).length,barv=h.src==="barvynka";
 $("#got").innerHTML=`<div class="card" style="margin-bottom:16px"><h2>${n===4?"Герой ожив повністю!":n?"Герой ожив, але не весь":"Герой поки стоїть"}</h2><ul class="parts">${PARTS.map(q=>`<li class="${p[q[0]]?"ok":"no"}"><i>${p[q[0]]?"✓":"✗"}</i><span>${q[1]} ${p[q[0]]?q[2]:q[3]}</span></li>`).join("")}</ul>${n<4?`<p style="margin:10px 0 0">${barv?"Домалюй або витри зайве гумкою й натисни «Готово» ще раз.":"Обери нижче, як намалювати інакше."} Якщо так задумано (наприклад, привид без ніг), бери героя як є.</p>`:""}
 <div class="row">${barv&&n<4?'<button type="button" class="btn" id="fixH">✏️ Домалювати</button>':""}<button type="button" class="btn ${n<4&&barv?"g":""}" id="useH">Беру цього героя →</button>${barv&&n===4?'<button type="button" class="btn g" id="fixH">✏️ Ще помалювати</button>':""}</div></div><p class="q">Або зроби іншого:</p>`;
 $("#useH").onclick=()=>open(3);if($("#fixH"))$("#fixH").onclick=()=>ov&&ov.dataset.w==="barv"?showOv():ovBarv("")}
/* новий герой прийшов: r — запис рюкзака */
async function take(r,src){const u=URL.createObjectURL(r.blob);let th="";try{const i=await img(u),f=window.SKR&&SKR.heroFit&&!r.look?await SKR.heroFit(u):{ok:true};if(!f.ok&&!/занадто широкий/.test(f.why)){note("<b>Герой не вийшов:</b> "+esc(f.why)+".");return false}
   const c=document.createElement("canvas"),k=150/Math.max(i.width,i.height);c.width=i.width*k;c.height=i.height*k;c.getContext("2d").drawImage(i,0,0,c.width,c.height);th=c.toDataURL("image/png")}catch(e){note("Цю картинку не вдалося відкрити.");return false}finally{setTimeout(()=>URL.revokeObjectURL(u),4000)}
 const same=S.h&&S.h.id===r.id;S.h={id:r.id,name:r.name||"",th,p:{},src,m:same?S.h.m:0};const p=flat(await showHero());if(!p){S.h=null;none(true);save();note("<b>Героя замало видно.</b> Намалюй його більшим, майже на весь аркуш.");return false}
 S.h.p=p;save();strip();got();go("wave",3.4);setTimeout(()=>{if(S.st===2&&p.legs)go("walk",2.6)},3500);seen($("#got"));live();return true}

/* ---------- 3. Характер ---------- */
const FLD={5:[["name","Як звати героя?","Наприклад: Іскринка",2],["trait","Який він? Одне слово","Наприклад: допитливий",3],["say","Що він скаже в мультику?","Своя фраза, не просто «Привіт»",4]],
 6:[["name","Як звати героя?","Наприклад: Іскринка",2],["who","Кого він зустріне?","Наприклад: загубленого робота",3],["say","Що він скаже?","Своя фраза, не просто «Привіт»",4],["ans","Що йому відповідять?","Наприклад: Я шукаю свій дім!",3]],
 7:[["name","Як звати героя?","Наприклад: Іскринка",2],["bad","Що пішло не так? Це сцена 1","Наприклад: у місті зникло світло",5],["say","Що він про це каже?","Своя фраза, не просто «Привіт»",4],["fin","Як він це вирішить? Це сцена 2","Наприклад: запустить вітряк на даху",5]]}[K];
const badF=(k,v,n)=>{v=(v||"").trim();return v.length<n?"Напиши трохи більше":k==="say"&&/^привіт[!. ]*$/i.test(v)?"Придумай цікавіше за «Привіт»":""};
function s3(){if(!S.h){open(2);return}const c=S.sc;if(!c.name&&S.h.name&&!DEFN.test(S.h.name))c.name=S.h.name;
 main.innerHTML=`<h2>Хто він такий?</h2><p>${K===7?"Коротка історія має проблему і розв'язку.":"Герой стає цікавим, коли має характер."} Фразу герой одразу скаже на сцені.</p><form id="fm" novalidate>${FLD.map(f=>`<label class="fld">${f[1]}<input name="${f[0]}" maxlength="${f[0]==="name"?20:60}" placeholder="${f[2]}" value="${esc(c[f[0]])}" autocomplete="off"><small data-e="${f[0]}" aria-live="polite"></small></label>`).join("")}<div id="cl"></div><div class="row"><button class="btn wide">Далі: знімаю мультик →</button></div></form>`;
 showHero();const cl=()=>$("#cl").innerHTML=clap();cl();let t;
 $("#fm").oninput=e=>{touch();const n=e.target.name;c[n]=e.target.value.slice(0,60);e.target.removeAttribute("aria-invalid");$(`[data-e="${n}"]`).textContent="";cl();clearTimeout(t);if(n==="say"||n==="name")t=setTimeout(()=>{const v=c[n].trim();if(v.length>1)say(n==="say"?v:"Я "+v+"!",3)},700);save()};
 $("#fm").onsubmit=async e=>{e.preventDefault();let bad=null;FLD.forEach(f=>{const m=badF(f[0],c[f[0]],f[3]),i=$(`[name="${f[0]}"]`),s=$(`[data-e="${f[0]}"]`);s.textContent=m;if(m){i.setAttribute("aria-invalid","true");s.style.color="var(--bad)";bad=bad||i}});if(bad){bad.focus();return}
  c.ok=1;save();try{const K=await skr();if(S.h.id)await K.rename(S.h.id,c.name.trim())}catch(x){}open(4)}}
const clap=()=>{const c=S.sc,v=(k,d)=>`<b>${esc((c[k]||"").trim()||d)}</b>`;return`<div class="clap"><div class="tp"></div><h3>Сценарій</h3><ol>${(K===5?[`${v("name","Герой")}, ${v("trait","який?")}, виходить і махає рукою.`,`Каже: «${v("say","…")}»`]:K===6?[`${v("name","Герой")} виходить і зустрічає: ${v("who","кого?")}.`,`${v("name","Герой")}: «${v("say","…")}»`,`Відповідь: «${v("ans","…")}»`]:[`Сцена 1. ${v("bad","Що сталося?")}`,`${v("name","Герой")}: «${v("say","…")}»`,`Сцена 2. ${v("fin","Як вирішено?")}`]).map(x=>`<li>${x}</li>`).join("")}</ol></div>`};

/* ---------- 4. Мультик ---------- */
const filmN=()=>Object.values(S.f.done||{}).filter(Boolean).length;
function s4(){if(!S.h){open(2);return}showHero().then(()=>go("walk",3));const n=filmN(),all=n>=FILM.length;
 main.innerHTML=`<h2>Зніми мультик</h2><ol class="parts" style="margin:0 0 12px">${BOARD.map((b,i)=>`<li><i>${i+1}</i><span>${b}</span></li>`).join("")}</ol>${clap()}
 <div class="row"><button type="button" class="btn wide" id="ms">${n?"🎬 Продовжити в МультСтудії":"🎬 Відкрити МультСтудію"}</button></div><div id="ff"></div>`;
 $("#ms").onclick=ovMult;filmBox();if(all)$("#ms").classList.add("g")}
function filmBox(){const b=$("#ff");if(!b)return;const n=filmN(),N=FILM.length;b.innerHTML=(n?`<ul class="parts" style="margin-top:14px">${FILM.map((t,i)=>`<li class="${S.f.done[i]?"ok":""}"><i>${S.f.done[i]?"✓":"○"}</i><span>${t}</span></li>`).join("")}</ul>`:"")+(S.f.len||n>=N-1&&n?`<div class="row"><button type="button" class="btn wide" id="nx">Далі: прем'єра →</button></div>${S.f.len?"":'<p style="margin-top:10px">Відео ще не знято. Якщо цей пристрій не вміє записувати, покажи мультик просто в МультСтудії.</p>'}`:"");if($("#nx"))$("#nx").onclick=()=>open(5)}

/* ---------- 5. Прем'єра ---------- */
const NEED=/просв|проміж|щілин|відстан|місц|порож|зазор|прогал|пробіл|аркуш|дірк|повітр|простір|отвір/i;
async function s5(){const q=S.q;main.innerHTML=`<h2>Прем'єра!</h2><div id="kn"></div><div class="kv"><p class="q">Вихідний квиток</p>
 <label class="fld">Щоб рука махала, між нею і тулубом має бути…<input id="q1" maxlength="30" value="${esc(q.a)}" autocomplete="off" placeholder="Одне слово"><small id="e1" aria-live="polite"></small></label>
 <label class="fld">Мені вдалося…<input id="q2" maxlength="80" value="${esc(q.b)}" autocomplete="off"><small id="e2" aria-live="polite"></small></label>
 <label class="fld">Наступного разу я…<input id="q3" maxlength="80" value="${esc(q.c)}" autocomplete="off"><small id="e3" aria-live="polite"></small></label></div><div class="row"><button type="button" class="btn wide" id="fin">Завершити й отримати оцінку</button></div>`;
 showHero().then(()=>go("dance",4));["a","b","c"].forEach((k,i)=>$("#q"+(i+1)).oninput=e=>{touch();q[k]=e.target.value;$("#e"+(i+1)).textContent="";save()});
 $("#fin").onclick=()=>{const er=(i,t)=>{const s=$("#e"+i);s.textContent=t;s.style.color="var(--bad)";$("#q"+i).focus()};if(!(q.a||"").trim())return er(1,"Впиши слово");if(!NEED.test(q.a)&&!q.x){q.err++;if(q.err>1){q.x=1;er(1,"Правильно: просвіт. Без нього рука й тулуб стають однією плямою.")}else er(1,"Згадай Глека: що з'явилося між рукою й тулубом, коли він ожив?");save();return}
  if((q.b||"").trim().length<4)return er(2,"Напиши хоча б два слова");if((q.c||"").trim().length<4)return er(3,"Напиши хоча б два слова");finish()};
 await kino()}
async function kino(){const k=$("#kn");if(!k)return;if(!film)film=await vid("get");if(film&&film.sid!==S.sid)film=null;/* мультик іншого учня */if(!k.isConnected)return;
 if(film&&film.blob){const u=URL.createObjectURL(film.blob);k.innerHTML=`<div class="kino"><video src="${u}" controls playsinline preload="metadata" ${S.f.th?`poster="${S.f.th}"`:""}></video></div><p><b>${esc(S.f.title||"Мій мультик")}</b>. Покажи сусідові або класу на великому екрані.</p><div class="row" style="margin:0 0 6px"><a class="btn g" href="${u}" download="multyk.${film.ext||"webm"}">⬇ Зберегти відео</a>${S.res?"":'<button type="button" class="btn g" id="re">🎬 Перезняти</button>'}</div>`}
 else k.innerHTML=`<div class="fb">Відео на цьому пристрої немає. Відкрий МультСтудію й покажи мультик кнопкою ▶ Грати.</div>${S.res?"":'<div class="row"><button type="button" class="btn g" id="re">🎬 Відкрити МультСтудію</button></div>'}`;
 if($("#re"))$("#re").onclick=ovMult}

/* ---------- оцінка ---------- */
function score(){const g=S.g,h=S.h,n=h?PARTS.filter(q=>h.p[q[0]]).length:0,N=FILM.length,f=filmN(),q=S.q;
 const a=g.ok?g.err<=1?2:1.5:0/* помилка знижує лише раз */,b=h?1+[0,1,2,2.5,3][n]:0,c=S.sc.ok?1:0,d=4*f/N,e=(NEED.test(q.a||"")&&!q.x?q.err?.25:.5:0)+((q.b||"").trim().length>3&&(q.c||"").trim().length>3?.5:0),sum=a+b+c+d+e;
 return{a,b,c,d,e,sum,g:Math.max(1,Math.min(12,Math.round(sum))),n,f,N,err:g.err+q.err}}
function finish(){const r=score();S.res={...r,T:S.tm};save();try{window.XP&&XP.gain("urok:heroi:"+K,20+Math.round(r.sum*5),"heroi",{perfect:r.g===12&&!r.err})}catch(e){}result(true);live();
 if(r.f===r.N)setTimeout(trof,1500)}
function trof(){const go=()=>{try{TROF.award("multstudiia")}catch(e){}};if(window.TROF)return go();const s=document.createElement("script");s.src="/site/trofei.js";s.onload=go;document.head.append(s)}
function row(n,c){const cl=v=>String(v==null?"":v).replace(/[|\n\r]/g," ").trim()||"—",r=S.res||score(),T=S.res?S.res.T:S.tm,p=S.h?S.h.p:{};
 const t=["Л1:"+S.g.err+(S.g.ok?"":"н"),"Л2:"+(S.h?PARTS.filter(q=>!p[q[0]]).length:"0н"),"Л3:0"+(S.sc.ok?"":"н"),...FILM.map((_,i)=>"М"+(i+1)+":0"+((S.f.done||{})[i]?"":"н")),"Л5:"+S.q.err+(S.res?"":"н")].join(",");
 return["v1",K,"Герой за одне заняття",cl(c),cl(n),S.n,"урок",r.g,(Math.round(r.sum*10)/10+" з 12").replace(".",","),Math.round(100*r.f/r.N),r.err,hm(T),NORM+" хв",S.res&&T<NORM*60e3*.2?"занадто швидко":"",S.res?"завершено":"не завершено",t].join("|")}
window.__urow=row;
function result(now){document.documentElement.classList.add("fin");$("#anew").hidden=true;const r=S.res,f=v=>String(Math.round(v*10)/10).replace(".",",");strip();
 main.innerHTML=`<div class="rs"><h2 tabindex="-1">${r.g>=10?"Чудова робота, режисере!":r.g>=7?"Мультик є!":"Початок є!"}</h2><span class="gr">${r.g}</span> з 12 <span class="mu">· час ${hm(r.T)}</span>
 <table><tr><td>Проба з Глеком</td><td>${f(r.a)} з 2</td></tr><tr><td>Герой: ворушиться ${r.n} з\u00a04 частин</td><td>${f(r.b)} з 4</td></tr><tr><td>Характер і сценарій</td><td>${f(r.c)} з 1</td></tr><tr><td>Мультик: ${r.f} з\u00a0${r.N}\u00a0завдань</td><td>${f(r.d)} з 4</td></tr><tr><td>Вихідний квиток</td><td>${f(r.e)} з 1</td></tr></table>
 ${r.f<r.N?`<p>Щоб піднести оцінку, дороби: ${FILM.filter((_,i)=>!(S.f.done||{})[i]).map(esc).join(", ")}.</p>`:""}
 <div class="f"><input id="nm" placeholder="Прізвище та ім'я" autocomplete="name" aria-label="Прізвище та ім'я"><input id="kl" placeholder="Клас, напр. ${K}-Б" aria-label="Клас"><a class="btn send" id="send" href="#" target="_blank" rel="noopener">📤 Надіслати вчителю</a><p id="ms1" role="status" style="margin:8px 0 0;font-weight:800;color:#b3261e"></p></div></div>
 <div id="kn" style="margin-top:16px"></div><h2 style="margin-top:18px">Куди далі з героєм?</h2><div class="next"><a href="/prostir-3d/"><b>🧊 Простір 3D</b>Збудуй героєві дім. Він уже чекає в рюкзаку</a><a href="/atelie/"><b>👗 Ательє героя</b>Зший йому костюм для другої серії</a><a href="/seredovyshcha/multstudiia/"><b>🎬 МультСтудія</b>Зніми другу серію вдома</a></div>
 <div class="row">${r.f<r.N?'<button type="button" class="btn g" id="more">Доробити мультик</button>':""}<button type="button" class="btn g" id="again">↺ Почати заново</button></div>`;
 const w=ls.g("env-who",null);if(w){$("#nm").value=w.n||"";$("#kl").value=w.c||""}
 $("#send").onclick=e=>{const n=$("#nm").value.trim(),c=$("#kl").value.trim();if(!window.LIVE||!LIVE.me||!LIVE.me()){if(!n||!c){e.preventDefault();$("#ms1").textContent="Впиши прізвище, ім'я та клас";(n?$("#kl"):$("#nm")).focus();return}ls.s("env-who",{n,c})}$("#ms1").textContent="";e.currentTarget.href=FORM+encodeURIComponent(row(n||"—",c||K))};
 if($("#more"))$("#more").onclick=()=>{S.res=null;open(4)};$("#again").onclick=()=>{if(confirm("Почати урок заново? Герой лишиться в рюкзаку, а мультик зникне. Збережи відео, якщо воно потрібне."))reset()};
 kino();if(S.h)showHero().then(()=>now&&go("dance",5));if(now){const h=$(".rs h2");h.focus({preventScroll:true});setTimeout(()=>{const y=$(".rs").getBoundingClientRect().top+scrollY-($("#uBar")?70:14);scrollTo({top:y,behavior:CALM?"auto":"smooth"})},80);try{const x=()=>IHFX.win({stars:r.g>=10?3:r.g>=7?2:1,el:$(".rs")});if(window.IHFX)x();else{const s=document.createElement("script");s.src="/site/fx.js?v=1";s.onload=x;document.head.append(s)}}catch(e){}}}
function clearEnv(){const t="-multstudiia-h"+K;try{Object.keys(localStorage).forEach(k=>{if(k.startsWith("env")&&(k.endsWith(t)||k.includes(t+"-")))localStorage.removeItem(k)})}catch(e){}}
async function reset(){ls.s(KEY+"-n",S.n);clearEnv();film=null;await vid("del");S=fresh();save();dropOv();open(1)}

/* ---------- вікно середовища ---------- */
let ov=null;
function makeOv(w,src,title,fin,tip){dropOv();ov=document.createElement("div");ov.id="ov";ov.dataset.w=w;ov.setAttribute("role","dialog");ov.setAttribute("aria-label",title);
 ov.innerHTML=`<div class="tb"><button type="button" id="oB">← Урок</button><b>${title}</b><button type="button" id="oT" aria-label="Підказка" aria-expanded="false">${w==="mult"?"📜":"❔"}</button><button type="button" class="fin" id="oF" ${fin[1]?"":"disabled"}>${fin[0]}</button></div><iframe title="${title}" src="${new URL(".."+src,import.meta.url).href}" allow="microphone; autoplay; fullscreen; clipboard-write"></iframe>`;
 document.body.append(ov);$("#oB").onclick=closeOv;$("#oT").onclick=()=>tipOv(tip);if(tip&&!ls.g("heroi-tip-"+w,0)){ls.s("heroi-tip-"+w,1);tipOv(tip)}showOv();return ov}
function tipOv(t){const o=$(".tip",ov);if(o){o.remove();$("#oT").setAttribute("aria-expanded",false);return}const d=document.createElement("div");d.className="tip";d.innerHTML=t()+'<button type="button" class="btn">Зрозуміло</button>';d.querySelector(".btn").onclick=()=>tipOv(t);ov.append(d);$("#oT").setAttribute("aria-expanded",true);d.querySelector(".btn").focus()}
function showOv(){ov.classList.remove("off");document.documentElement.style.overflow="hidden";if(G)G.off=true}
function closeOv(){document.documentElement.style.overflow="";if(G)G.off=false;if(!ov)return;/* Барвинка лишається за сценою, щоб одразу домалювати; студія й Ательє звільняють пам'ять */if(ov.dataset.w==="barv"&&S.st===2)ov.classList.add("off");else{const w=ov.dataset.w;dropOv();if(w==="mult"){readMult();if(S.st===4&&!S.res)s4();else kino()}}}
function dropOv(){if(ov){ov.remove();ov=null}document.documentElement.style.overflow="";if(G)G.off=false}
const tipB=()=>`<b>Малюй героя так:</b><ol><li>Цілий, від голови до ніг, на весь аркуш.</li><li>Руки вбік, ноги нарізно: між частинами видно аркуш.</li><li>Два темні ока й рот, тоді він кліпатиме й говоритиме.</li><li>Фон лиши білим.</li></ol><p>Закінчиш, натисни жовту кнопку «✓ Готово» вгорі.</p>`;
function ovBarv(a){makeOv("barv","/barvynka/?embed=1"+(a?"&arkush="+a:""),"Мій герой",["✓ Готово",1],tipB);$("#oF").onclick=()=>{const f=$("iframe",ov);$("#oF").disabled=true;setTimeout(()=>{if($("#oF"))$("#oF").disabled=false},1500);f.contentWindow.postMessage({dst:"barvynka",type:"get",kind:"hero"},location.origin)}}
function ovAtelie(){let last=null;const t0=Date.now();makeOv("atelie","/atelie/","Ательє героя",["✓ Беру",0],()=>`<b>Збери героя:</b><ol><li>Обери «Вільно», а тоді героя у «Вигляд».</li><li>Одягни його.</li><li>Меню → «🎒 У рюкзак» → «Герой».</li></ol><p>Коли герой у рюкзаку, засвітиться жовта кнопка «✓ Беру».</p>`);
 ovAtelie.on=async()=>{try{const K=await skr(),L=(await K.list({kind:"hero"})).filter(r=>r.t>=t0&&r.from==="atelie");if(L[0]&&ov&&ov.dataset.w==="atelie"){last=L[0].id;const b=$("#oF");b.disabled=false;b.classList.add("bl")}}catch(e){}};
 const o=ov,t=setInterval(()=>{if(ov!==o)return clearInterval(t);ovAtelie.on()},1500);
 $("#oF").onclick=async()=>{const K=await skr(),r=await K.get(last);dropOv();if(r)await take(r,"atelie")}}
function ovMult(){const q=S.h&&S.h.id&&!S.h.m?"#skr="+S.h.id:"";makeOv("mult","/seredovyshcha/multstudiia/?set=h"+K+"&embed=1&full=1&urok=1"+q,"Мультик <span id='oN'></span>",["✓ Готово",!!S.f.len],()=>clap()+`<p>Знімаєш червоною кнопкою ⏺. Готовий мультик сам прийде в урок.</p>`);cntOv();$("#oF").onclick=closeOv}
const cntOv=()=>{const o=$("#oN");if(o)o.textContent=filmN()+" / "+FILM.length};
function readMult(){try{const d=ls.g("env-multstudiia-h"+K,null);if(d&&d.done)Object.keys(d.done).forEach(i=>{if(d.done[i])S.f.done[i]=1})}catch(e){}save()}
addEventListener("message",async e=>{if(e.origin!==location.origin||!ov)return;const d=e.data||{},w=$("iframe",ov);if(!w||e.source!==w.contentWindow)return;
 if(d.src==="barvynka"&&d.type==="art"&&d.kind==="hero"){const o=ov;try{const K=await skr(),id=await K.put({id:S.h&&S.h.src==="barvynka"&&S.h.id||undefined,kind:"hero",name:S.sc.name||d.title&&!DEFN.test(d.title)&&d.title||"Мій герой",from:"barvynka",img:d.png}),r=await K.get(id);if(ov===o)closeOv();await take(r,"barvynka");if(S.h&&S.h.id===id)S.h.m=0,save()}catch(x){closeOv();note("Героя не вдалося зберегти. Перевір, чи є місце в рюкзаку.")}return}
 if(d.type==="kit-progress"&&d.id==="multstudiia"&&d.set==="h"+K){const n=filmN();readMult();if(S.h&&!S.h.m){const st=ls.g("env-data-multstudiia-h"+K,null);if(st&&st.D&&(st.D.heroes||[]).some(h=>h.skr===S.h.id))S.h.m=1,save()}if(filmN()!==n){cntOv();live()}return}
 if(d.type==="ms-film"&&d.blob){film={blob:d.blob,ext:d.ext,sid:S.sid};vid("put",film);S.f.len=Math.round(d.len);S.f.title=String(d.title||"").slice(0,60);S.f.th=d.thumb;save();strip();const b=$("#oF");if(b){b.disabled=false;b.classList.add("bl")}live()}});

/* ---------- старт ---------- */
$$("#kls button").forEach(b=>{b.setAttribute("aria-pressed",+b.dataset.k===K);b.onclick=()=>{if(+b.dataset.k!==K)location.search="?k="+b.dataset.k}});
$("#anew").onclick=()=>{if(confirm("Почати урок заново? Герой лишиться в рюкзаку, а мультик зникне."))reset()};
readMult();
/* спільний ПК: стара робота лежить понад 3 години — питаємо, чия вона */
if(S.max>1&&Date.now()-S.at>108e5&&!Q.has("test")){const d=$("#old");d.hidden=false;$("#oldN").textContent=S.sc.name?"«"+S.sc.name+"»":"без імені";$("#oldY").onclick=()=>{d.hidden=true;save()};$("#oldX").onclick=()=>{d.hidden=true;reset()}}
if(S.res){strip();result();first=false}else open(S.st);
window.__H={get S(){return S},get G(){return G},score,row,open};
