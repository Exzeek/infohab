/* 📅 Мій тиждень: розклад учителя + план тем → що провести сьогодні. Усе лише в браузері (localStorage «tyzhden»).
   Теми: 5–9 клас — ktp-plan.js (той самий план, що в КТП, разом із правками вчителя), 2–4 і 10–11 — порядок готових уроків ready.json.
   Дата уроку рахується щоразу: від «якоря» класу (дата, № теми) вперед за розкладом, без канікул і без уроків, що не відбулися. */
(function(){
"use strict";
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s==null?"":s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[c]);
const p2=n=>String(n).padStart(2,"0"),iso=d=>d.getFullYear()+"-"+p2(d.getMonth()+1)+"-"+p2(d.getDate()),D=s=>new Date(s+"T12:00:00");
const add=(s,n)=>{const d=D(s);d.setDate(d.getDate()+n);return iso(d)},wd=s=>D(s).getDay()||7,mon=s=>add(s,1-wd(s));
const today=()=>iso(new Date());
const WD=["","понеділок","вівторок","середа","четвер","п'ятниця","субота","неділя"],WS=["","Пн","Вт","Ср","Чт","Пт","Сб","Нд"];
const MG=["січня","лютого","березня","квітня","травня","червня","липня","серпня","вересня","жовтня","листопада","грудня"],MN=["Січень","Лютий","Березень","Квітень","Травень","Червень","Липень","Серпень","Вересень","Жовтень","Листопад","Грудень"];
const dm=s=>{const d=D(s);return d.getDate()+" "+MG[d.getMonth()]},cap=s=>s[0].toUpperCase()+s.slice(1);
const pl=(n,a,b,c)=>n+" "+(n%10===1&&n%100!==11?a:n%10>=2&&n%10<=4&&(n%100<12||n%100>14)?b:c);
const ev=n=>{try{window.goatcounter&&goatcounter.count({path:"ev-tyzhden-"+n,title:"Мій тиждень: "+n,event:true})}catch(e){}};
const KEY="tyzhden",SRC={bios:"Біос («Лінгвіст»)",morze:"Морзе, Барна («Оріон»)",rivkind:"Ривкінд («Генеза»)",korsh:"Коршунова, Завадський («Освіта»)"};
const now=new Date(),y0=now.getMonth()>=6?now.getFullYear():now.getFullYear()-1;
const fresh=()=>({v:1,start:y0+"-09-01",end:(y0+1)+"-05-31",sat:0,cls:[],slots:[],hol:[],log:{},hist:{},notes:{}});
let S=fresh(),KTP=null,AUTH=null,READY=[],CAT={},BYU={},view="week",W=mon(today()),M=today().slice(0,7),PICK=null,brush=null,undo=null;
function read(){try{const v=JSON.parse(localStorage.getItem(KEY)||"null");if(v&&v.v===1&&Array.isArray(v.cls))S=Object.assign(fresh(),v)}catch(e){}}
function save(){try{localStorage.setItem(KEY,JSON.stringify(S));mini()}catch(e){toast("Браузер не дає зберегти розклад. Збережіть копію файлом.")}}

/* ---------- план тем класу ---------- */
const PC={};
const readyOf=c=>READY.find(r=>r.id===c);
function hours(c){return c.h||(S.slots.filter(s=>s.c===c.id).length>1?70:35)}
function plan(c){const h=hours(c),k=c.k+"|"+c.src+"|"+h;if(PC[k])return PC[k];let L=[];
 if(c.k>=5&&c.k<=9){let sec="",n=0,E={};
  try{const q=JSON.parse(localStorage.getItem("ktp-"+c.k+(c.src==="bios"?"":"-"+c.src))||"null");if(q&&q.edits)E=q.edits}catch(e){}
  const src=AUTH[c.src]&&AUTH[c.src].k[c.k]||c.src==="bios"?c.src:"bios";
  KTP_PLAN(KTP,AUTH,c.k,src,h).forEach(r=>{if(!r.kind){sec=r.sec;return}const e=E[h+"-"+n++]||{},m=(r.m||[]).filter(x=>x&&x.u),r0=r.kind==="pr"?null:m.map(x=>readyOf(x.c)).find(Boolean);
   L.push({t:e.t||r.title,sec,kind:r.kind,code:(m.find(x=>x.c)||{}).c||"",u:(m[0]||{}).u||"",l:(m[0]||{}).l||"",rd:r0?r0.id:"",p:r.p||""})})}
 else{const R=READY.filter(r=>c.k===10?r.k===10:new RegExp("^o"+c.k+"\\d\\d$").test(r.id)).sort((a,b)=>a.id<b.id?-1:1),seen={};
  R.forEach(r=>{const b=(r.d.b.find(x=>x[0]!=="_"&&CAT[x[0]]&&CAT[x[0]].w==="s")||[])[0],x=CAT[b]||{};seen[r.ti]=(seen[r.ti]||0)+1;
   L.push({t:r.ti+(c.k===10?" · урок "+seen[r.ti]:""),sec:r.s||"",kind:"t",code:x.c||(/^\d+$/.test(r.id)?r.id:""),u:x.u||"",l:r.l||"",rd:r.id,p:""})})}
 return PC[k]=L}
const cl=id=>S.cls.find(c=>c.id===id);

/* ---------- дати ---------- */
const holi=d=>S.hol.find(h=>d>=h.a&&d<=h.b);
const key=(d,p,c)=>d+"|"+p+"|"+c;
let MEMO=null;
function calc(){if(MEMO)return MEMO;const out={},tail={};
 S.cls.forEach(c=>{const T=plan(c),sl=S.slots.filter(s=>s.c===c.id).sort((a,b)=>a.d-b.d||a.p-b.p),a=c.a||{d:S.start,p:0,i:0};let i=a.i,left=0,skip=0;
  if(sl.length)for(let d=S.start,g=0;d<=S.end&&g<420;d=add(d,1),g++){if(holi(d))continue;const w=wd(d);
   for(const s of sl){if(s.d!==w)continue;const k=key(d,s.p,c.id);if(d<a.d||d===a.d&&s.p<a.p)continue;
    const o={k,d,p:s.p,c,live:1};
    if(S.log[k]==="skip"){o.skip=1;skip++}else{o.i=i;o.t=T[i]||null;if(S.log[k]==="hold")o.hold=1;else i++;if(d>=today())left++}
    (out[d]=out[d]||[]).push(o)}}
  tail[c.id]={left,topics:T.length,skip,next:i}});
 for(const k in S.hist){const[d,p,c]=k.split("|"),x=cl(c),h=S.hist[k];if(!x)continue;(out[d]=out[d]||[]).push({k,d,p:+p,c:x,skip:h.s==="skip"?1:0,hold:h.s==="hold"?1:0,t:h.t?{t:h.t,code:h.c,rd:h.r,kind:h.kd||"t",u:h.u||"",sec:""}:null})}
 for(const d in out)out[d].sort((a,b)=>a.p-b.p||(a.c.n<b.c.n?-1:1));
 return MEMO={out,tail}}
const ch=()=>{MEMO=null;for(const k in PC)delete PC[k]};
const les=d=>holi(d)?[]:calc().out[d]||[];
/* перед зміною розкладу чи плану: минуле записуємо як було, а якір ставимо на сьогодні — нові правила діють лише вперед */
function freeze(only){const t=today(),{out}=calc();S.cls.forEach(c=>{if(only&&c.id!==only)return;let first=null,last=c.a?c.a.i:0;
  Object.keys(out).sort().forEach(d=>out[d].forEach(o=>{if(o.c!==c||!o.live)return;
   if(d<t){S.hist[o.k]={t:o.t?o.t.t:"",c:o.t?o.t.code:"",r:o.t?o.t.rd:"",u:o.t?o.t.u:"",kd:o.t?o.t.kind:"",s:S.log[o.k]||""};delete S.log[o.k];if(!o.skip)last=o.i+(o.hold?0:1)}
   else if(first===null&&!o.skip)first=o.i}));
  if(!c.a||c.a.d<t)c.a={d:t,p:0,i:first!==null?first:last}});ch()}

/* ---------- провести ---------- */
const b64=s=>btoa(String.fromCharCode(...new TextEncoder().encode(s))).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"");
function data(o){const r=readyOf(o.t.rd),c=o.c;let b;
 if(r)b=r.d.b;else{const x=BYU[o.t.u];b=[["_",3,"Код уроку на екрані — учні входять на urokinfo.com.ua/klas","👋 Вхід за кодом"]];
  if(x)b.push([x.i,34,x.l||o.t.l]);else b.push(["_",34,o.t.l||"Робота над темою",o.t.t,/^\/[a-z0-9\/._-]*$/i.test(o.t.u)?o.t.u:""]);b.push(["_",5,"Що нового? Що було складно? Де це знадобиться?","🔁 Рефлексія"])}
 return b64(JSON.stringify({n:c.n,c:1,k:String(c.k),b}))/* c — n це назва класу, а не уроку (Пульт ставить її в поле «Клас») */}
const urls=o=>{if(!o.t)return[];const r=readyOf(o.t.rd),L=r?r.d.b.concat(r.p||[]).filter(x=>x[0]!=="_").map(x=>(CAT[x[0]]||{}).u):[o.t.u];return[...new Set(L.filter(u=>u&&u[0]==="/").map(u=>u.split("#")[0]))]};

/* ---------- коротка копія на 60 днів для головної й Пульта ---------- */
function mini(){if(!KTP)return;const o={},t=today();for(let i=0;i<60;i++){const d=add(t,i),L=les(d).filter(x=>!x.skip&&x.t).map(x=>({p:x.p,n:x.c.n,k:x.c.k,t:x.t.t.replace(/^Практична робота: /,"Практична: "),c:x.t.code,h:x.k}));if(L.length)o[d]=L}
 try{S.cls.length&&!S.demo?localStorage.setItem("tyzhden-day",JSON.stringify(o)):localStorage.removeItem("tyzhden-day")}catch(e){}}

/* ---------- малюємо ---------- */
const KIND={ctl:"📝 Контроль",proj:"🛠️ Проєкт",pr:"⌨️ Практична",res:"🔁 Резерв"};
const col=c=>`--c:var(--k${c.k})`;
function card(o,big){const c=o.c,t=o.t,past=o.d<today();
 const st=o.skip?`<span class="tag no">✕ не відбувся</span>`:o.hold?`<span class="tag">↻ продовжимо</span>`:past?`<span class="tag ok">✓ проведено</span>`:"";
 const kd=t&&KIND[t.kind]?`<span class="tag">${KIND[t.kind]}</span>`:"";
 return`<article class="l${o.skip?" skip":""}${past?" past":""}${big?" big":""}" style="${col(c)}" data-o="${esc(o.k)}"><div class="lh"><span class="pn" title="Номер уроку">${o.p}</span><b class="cn">${esc(c.n)}</b>${t&&t.code&&!o.skip?`<span class="cd" title="Код для учнів">${esc(t.code)}</span>`:""}</div>
 <h3>${o.skip?"Урок не відбувся":t?esc(t.t):"Теми закінчилися: повторення"}</h3>${st||kd?`<div class="tags">${st}${o.skip?"":kd}</div>`:""}
 ${big&&S.notes[c.id]?`<p class="nt">📌 ${esc(S.notes[c.id])}</p>`:""}
 <div class="la">${t&&!o.skip&&!past?`<button type="button" class="go" data-go>▶ Провести</button>`:""}<button type="button" class="more" data-more aria-label="Дії з уроком ${esc(c.n)}">${big||past?"Ще":"⋯"}</button></div></article>`}
function week(){const t=today(),n=S.sat||S.slots.some(s=>s.d===6)?6:5,days=[...Array(n)].map((_,i)=>add(W,i)),cur=W===mon(t);
 let h="",hd=les(t).filter(o=>!o.skip),d=t,lab="Сьогодні";
 if(!hd.length){for(let i=1;i<60;i++){d=add(t,i);hd=les(d).filter(o=>!o.skip);if(hd.length)break}lab=d===add(t,1)?"Завтра":"Найближчі уроки"}
 const ho=holi(t);
 if(hd.length)h+=`<section class="today"><div class="th"><h2>${lab}</h2><p>${cap(WD[wd(d)])}, ${dm(d)} · ${pl(hd.length,"урок","уроки","уроків")}${ho&&d!==t?` · зараз ${esc(ho.n||"канікули")}`:""}</p></div><div class="tl">${hd.map(o=>card(o,1)).join("")}</div></section>`;
 else h+=`<section class="today"><div class="th"><h2>Уроків попереду немає</h2><p>Перевірте дні в розкладі й дату останнього уроку.</p></div></section>`;
 h+=`<div class="wn"><button type="button" data-w="-7" aria-label="Попередній тиждень">←</button><h2>${D(days[0]).getMonth()===D(days[n-1]).getMonth()?D(days[0]).getDate()+"–"+dm(days[n-1]):dm(days[0])+" – "+dm(days[n-1])}</h2><button type="button" data-w="7" aria-label="Наступний тиждень">→</button>${cur?"":`<button type="button" data-w="0">До цього тижня</button>`}<span class="sp"></span><button type="button" id="off">📥 Зберегти уроки тижня без інтернету</button></div>
 <div class="wk" style="--n:${n}">${days.map(x=>{const L=les(x),v=holi(x);return`<section class="dy${x===t?" now":""}"><h3>${WS[wd(x)]} <span>${dm(x)}</span></h3>${v?`<p class="fr">🏖️ ${esc(v.n||"Канікули")}</p>`:L.length?L.map(o=>card(o)).join(""):`<p class="fr">Уроків немає</p>`}</section>`}).join("")}</div>`;
 h+=`<section class="pc"><h2>Чи встигаємо за планом</h2><div class="pg">${S.cls.map(c=>{const x=calc().tail[c.id],rest=Math.max(0,x.topics-nextI(c)),df=x.left-rest,dn=Math.min(100,Math.round(100*(x.topics-rest)/(x.topics||1)));
  return`<div class="pr" style="${col(c)}"><div class="ph"><b>${esc(c.n)}</b><span>${x.topics-rest} з ${pl(x.topics,"теми","тем","тем")}</span></div><div class="pb"><i style="width:${dn}%"></i></div><p>${!S.slots.some(s=>s.c===c.id)?"Немає в розкладі":df<0?`⚠️ Не вистачає ${pl(-df,"уроку","уроків","уроків")} до ${dm(S.end)}`:df===0?"Рівно вистачає":`Запас ${pl(df,"урок","уроки","уроків")}`}${x.skip?` · не відбулося: ${x.skip}`:""}</p>
  <label class="nl">📌 Нотатка до класу<textarea data-note="${c.id}" rows="1" maxlength="200" placeholder="напр.: зупинились на вправі 6">${esc(S.notes[c.id]||"")}</textarea></label></div>`}).join("")}</div></section>`;
 $("#v").innerHTML=h}
function nextI(c){const t=today(),O=calc().out;for(const d of Object.keys(O).sort())if(d>=t)for(const o of O[d])if(o.c===c&&!o.skip)return o.i;return calc().tail[c.id].next}
function month(){const a=M+"-01",f=mon(a),t=today();let c="",L=[];for(let i=0;i<42;i++){const d=add(f,i);if(i>=35&&d.slice(0,7)!==M)break;L.push(d)}
 c=L.map(d=>{const o=les(d),v=holi(d),out=d.slice(0,7)!==M;return`<button type="button" class="cd2${out?" out":""}${d===t?" now":""}${v?" hol":""}${PICK===d?" sel":""}${wd(d)>5?" we":""}" data-d="${d}" aria-label="${cap(WD[wd(d)])}, ${dm(d)}: ${v?esc(v.n||"канікули"):pl(o.length,"урок","уроки","уроків")}"><span class="dn">${D(d).getDate()}</span>${v?`<em>${esc(v.n||"Канікули")}</em>`:o.map(x=>`<i class="${x.skip?"skip":""}" style="${col(x.c)}"><b>${esc(x.c.n)}</b><u>${x.skip?"не відбувся":x.t?(x.t.kind==="ctl"?"📝 ":"")+esc(x.t.t):"повторення"}</u></i>`).join("")}</button>`}).join("");
 const pk=PICK&&L.includes(PICK)?PICK:null,o=pk?les(pk):[];
 $("#v").innerHTML=`<div class="wn"><button type="button" data-m="-1" aria-label="Попередній місяць">←</button><h2>${MN[+M.slice(5)-1]} ${M.slice(0,4)}</h2><button type="button" data-m="1" aria-label="Наступний місяць">→</button>${M===t.slice(0,7)?"":`<button type="button" data-m="0">До цього місяця</button>`}<span class="sp"></span><span class="mut">📝 узагальнення й контроль · 🏖️ канікули</span></div>
 <div class="mh">${WS.slice(1).map(x=>`<span>${x}</span>`).join("")}</div><div class="mg">${c}</div>
 <section class="dayp" id="dayp">${pk?`<h2>${cap(WD[wd(pk)])}, ${dm(pk)}</h2>${holi(pk)?`<p class="fr">🏖️ ${esc(holi(pk).n||"Канікули")}: уроки не ставимо, теми чекають.</p>`:o.length?`<div class="tl">${o.map(x=>card(x,1)).join("")}</div>`:`<p class="fr">Уроків немає</p>`}`:`<p class="fr">Натисніть на день, щоб побачити уроки й дії з ними.</p>`}</section>`}
const topicSel=(c,i)=>{let s="",h="";plan(c).forEach((t,n)=>{if(t.sec!==s){if(s)h+="</optgroup>";s=t.sec;if(s)h+=`<optgroup label="${esc(s)}">`}h+=`<option value="${n}"${n===i?" selected":""}>${n+1}. ${esc(t.t)}</option>`});return h+(s?"</optgroup>":"")};
function setup(){const n=S.sat?6:5,first=!S.cls.length;
 if(!cl(brush))brush=S.cls[0]?S.cls[0].id:null;
 const top=Math.max(8,...S.slots.map(s=>s.p));
 $("#v").innerHTML=`<section class="st"><h2><span class="no">1</span>Класи, які ви навчаєте</h2>
 <form id="fA" class="fa"><label>Клас<input id="aN" maxlength="16" placeholder="6-Б" autocomplete="off" required></label><button class="go">＋ Додати клас</button></form><p class="mut">Групи пишіть окремо: «6-Б гр. 1», «6-Б гр. 2». Клас визначимо за першою цифрою.</p>
 <div class="cs">${S.cls.map(c=>{const i=nextI(c);return`<div class="ce" style="${col(c)}"><div class="ph"><b>${esc(c.n)}</b><button type="button" class="x" data-del="${c.id}" aria-label="Прибрати ${esc(c.n)}">✕</button></div>
  ${c.k>=5&&c.k<=9?`<label>Програма<select data-src="${c.id}">${Object.entries(SRC).filter(([s])=>s==="bios"||AUTH[s]&&AUTH[s].k[c.k]).map(([s,l])=>`<option value="${s}"${c.src===s?" selected":""}>${esc(l)}</option>`).join("")}</select></label>`:`<p class="mut">${c.k===10?"Курс «ШІ-лабораторія», 20 уроків":"«Я досліджую світ», теми за порядком"}</p>`}
  <label>Тема найближчого уроку<select data-top="${c.id}">${topicSel(c,i)}</select></label></div>`}).join("")}</div></section>
 <section class="st"${first?" hidden":""}><h2><span class="no">2</span>Розклад уроків</h2><p class="mut">Оберіть клас і торкніться клітинок, де він має урок. Ще один дотик прибирає.</p>
 <div class="br" role="group" aria-label="Клас для розкладу">${S.cls.map(c=>`<button type="button" style="${col(c)}" data-br="${c.id}" aria-pressed="${brush===c.id}">${esc(c.n)}</button>`).join("")}</div>
 <div class="tt" style="--n:${n}"><span></span>${WS.slice(1,n+1).map(x=>`<b>${x}</b>`).join("")}${[...Array(top)].map((_,p)=>`<b>${p+1}</b>`+[...Array(n)].map((_,d)=>{const L=S.slots.filter(s=>s.d===d+1&&s.p===p+1);return`<button type="button" data-s="${d+1}-${p+1}" aria-label="${cap(WD[d+1])}, ${p+1} урок${L.length?": "+esc(L.map(s=>cl(s.c).n).join(", ")):", вільно"}">${L.map(s=>`<i style="${col(cl(s.c))}">${esc(cl(s.c).n)}</i>`).join("")}</button>`}).join("")).join("")}</div>
 <label class="ck"><input type="checkbox" id="sat"${S.sat?" checked":""}> Є уроки в суботу</label></section>
 <section class="st"${first?" hidden":""}><h2><span class="no">3</span>Канікули й навчальний рік</h2><p class="mut">Дати канікул затверджує ваш заклад, тому впишіть свої. У ці дні теми не рухаються.</p>
 <div class="hl">${S.hol.map((h,i)=>`<div><b>${esc(h.n||"Канікули")}</b><span>${dm(h.a)}${h.b!==h.a?" – "+dm(h.b):""}</span><button type="button" class="x" data-hx="${i}" aria-label="Прибрати ${esc(h.n||"канікули")}">✕</button></div>`).join("")}</div>
 <form id="fH" class="fa"><label>Назва<input id="hN" maxlength="30" placeholder="Зимові канікули"></label><label>Від<input type="date" id="hA" required></label><label>До<input type="date" id="hB"></label><button class="go">＋ Додати</button></form>
 <div class="fa"><label>Перший урок року<input type="date" id="yA" value="${S.start}"></label><label>Останній урок року<input type="date" id="yB" value="${S.end}"></label></div></section>
 <section class="st"><h2><span class="no">💾</span>Копія розкладу</h2><p class="mut">Розклад живе лише в цьому браузері й нікуди не надсилається. Щоб відкрити його вдома чи на іншому комп'ютері, збережіть файл.</p><div class="fa"><button type="button" id="ex"${first?" disabled":""}>⬇ Зберегти копію</button><label class="fb">⬆ Відкрити копію<input type="file" id="im" accept=".json,application/json"></label><button type="button" id="wipe" class="x2"${first?" disabled":""}>Очистити все</button></div></section>
 ${S.cls.length&&S.slots.length?`<div class="fin"><button type="button" class="go" data-v="week">Готово, показати мій тиждень</button></div>`:""}`}
function hello(){$("#v").innerHTML=`<section class="hi"><div class="hp" aria-hidden="true">${[["6-Б","6","Змінні"],["8-А","8","HTML та CSS"],["5-В","5","Умови"]].map((x,i)=>`<article class="l big" style="--c:var(--k${x[1]})"><div class="lh"><span class="pn">${i+1}</span><b class="cn">${x[0]}</b></div><h3>${x[2]}</h3></article>`).join("")}</div><div><h2>Відкрили зранку і знаєте, що проводити</h2><ul><li>Один раз вписуєте класи й розклад, а сайт сам розставляє теми за датами.</li><li>Урок не відбувся через тривогу чи світло? Один дотик, і всі теми класу зсуваються.</li><li>Кнопка «Провести» одразу відкриває Пульт із готовим сценарієм на 45 хвилин.</li></ul><div class="fa"><button type="button" class="go" data-v="setup">Створити мій розклад</button><button type="button" id="demo">Подивитися на прикладі</button></div></div></section>`}
function draw(){$$("[data-v].tb").forEach(b=>b.setAttribute("aria-selected",b.dataset.v===view));$("#tabs").hidden=!S.cls.length&&view!=="setup";
 $("#dem").hidden=!S.demo;if(view!=="setup"&&(!S.cls.length||!S.slots.length)){if(S.cls.length){view="setup";return draw()}return hello()}
 view==="week"?week():view==="cal"?month():setup();$$("textarea[data-note]").forEach(grow)}
const grow=t=>{t.style.height="auto";t.style.height=t.scrollHeight+2+"px"};
function toast(m,un){const t=$("#toast");undo=un||null;t.innerHTML=`<span>${esc(m)}</span>${un?`<button type="button" id="un">Скасувати</button>`:""}`;t.classList.add("on");clearTimeout(t._t);t._t=setTimeout(()=>t.classList.remove("on"),un?8000:3500)}
const find=k=>{for(const L of Object.values(calc().out))for(const o of L)if(o.k===k)return o};
function act(fn,msg){const was=JSON.stringify(S);fn();ch();save();draw();toast(msg,()=>{S=JSON.parse(was);ch();save();draw()})}
function menu(o){const d=$("#dlg"),t=o.t,U=t?urls(o):[],past=o.d<today();
 d.style.cssText=col(o.c);
 d.innerHTML=`<div class="dh"><div><b>${esc(o.c.n)}</b> · ${o.p} урок · ${dm(o.d)}<h2>${o.skip?"Урок не відбувся":t?esc(t.t):"Повторення"}</h2></div><button type="button" class="x" data-x aria-label="Закрити">✕</button></div>
 ${t&&!o.skip?`<div class="da">${past?"":`<button type="button" class="go" data-a="go">▶ Провести з Пультом</button>`}<button type="button" data-a="scr">🖥️ Вести з екрана без Пульта</button><button type="button" data-a="ed">✏️ Змінити сценарій</button>${t.u?`<a href="${esc(t.u)}" target="_blank" rel="noopener">👀 Відкрити матеріал</a>`:""}</div>`:""}
 ${o.live?`<h3>Якщо пішло не за планом</h3><div class="da">${o.skip||o.hold?`<button type="button" data-a="back">↩ Повернути як було</button>`:`<button type="button" data-a="skip">🚨 Урок не відбувся<small>усі теми класу зсунуться на урок далі</small></button><button type="button" data-a="hold">↻ Не встигли, продовжимо<small>та сама тема й на наступному уроці</small></button>`}</div>
 ${o.skip?"":`<label class="tpl">Інша тема на цей урок<select data-a="top">${topicSel(o.c,o.i)}</select><small>Наступні уроки підуть за планом від обраної теми.</small></label>`}`:`<p class="mut">Цей урок уже в історії: після нього ви змінювали розклад.</p>`}`;
 d._o=o;d.showModal()}
function launch(o,how){if(!o||!o.t)return;const h=data(o);ev(how||"provesty");if(how==="scr")window.open("/urok/#d="+h+"&v=t","_blank","noopener");else location.href=(how==="ed"?"/konstruktor/#d=":"/pult/#d=")+h}
async function offline(b){const U=[...new Set([...Array(7)].flatMap((_,i)=>les(add(W,i)).filter(o=>!o.skip).flatMap(urls)))];if(!U.length){toast("Цього тижня немає що зберігати");return}
 if(!("caches" in window)){toast("Цей браузер не вміє зберігати уроки");return}
 b.disabled=true;const tx=b.textContent,c=await caches.open("urokinfo-off"),done=new Set();let n=0,bad=0;const A=/\.(js|css|json|png|jpe?g|webp|svg|gif|ico|mp3|ogg|wav|m4a|woff2?|ttf|glb)(\?|$)/i;
 async function get(u,parse){if(done.has(u))return;done.add(u);try{const r=await fetch(u,{cache:"reload"});if(!r.ok){bad++;return}await c.put(u,r.clone());if(!parse)return;n++;b.textContent=`⏳ ${n} з ${U.length}`;const h=await r.text(),L=[];
   h.replace(/\b(?:src|href)\s*=\s*["']([^"'#]+)["']/gi,(m,x)=>{if(/^(data:|mailto:|tel:|javascript:|blob:)/i.test(x))return;try{const v=new URL(x,new URL(u,location.origin));if(v.origin===location.origin&&A.test(v.pathname+v.search))L.push(v.pathname+v.search)}catch(e){}});for(const x of L)await get(x)}catch(e){bad++}}
 for(const u of U)await get(u,1);for(const u of["/","/tyzhden/","/urok/","/offline/","/site/tyzhden.js","/site/ktp-plan.js","/site/ktp.json","/site/ktp_authors.json","/site/ready.json","/site/catalog.json","/site/nav.js","/site/app.js","/site/fonts.css"])await get(u);
 b.disabled=false;b.textContent=n===U.length&&!bad?"✅ Тиждень збережено":tx;toast(n?bad?`Збережено ${n} з ${U.length}, частина файлів не завантажилась. Спробуйте ще раз.`:`Збережено ${pl(n,"матеріал","матеріали","матеріалів")}. Без інтернету ведіть урок «з екрана без Пульта».`:"Не вдалося зберегти. Перевірте інтернет.");ev("offline")}
function demo(){S=fresh();S.demo=1;[["5-А",5],["6-Б",6],["7-А",7],["8-В",8],["9-Б",9],["3-А",3]].forEach(([n,k],i)=>S.cls.push({id:"d"+i,n,k,src:"bios",a:{d:mon(today()),p:0,i:k===3?14:13}}));
 [[1,2,0],[1,3,1],[1,5,3],[2,1,2],[2,2,4],[2,4,0],[3,3,5],[3,4,1],[3,6,4],[4,2,3],[4,3,2],[5,1,0],[5,4,3],[5,5,4]].forEach(x=>S.slots.push({d:x[0],p:x[1],c:"d"+x[2]}));S.notes.d1="Зупинились на вправі 6, дві команди не здали місію";
 const J=(y0+1)+"-01-";S.hol=[{a:y0+"-12-28",b:J+"10",n:"Зимові канікули"}];ch();save();view="week";W=mon(today());draw();ev("demo")}

document.addEventListener("click",e=>{const q=s=>e.target.closest(s);let b;
 if(b=q("#un")){const u=undo;undo=null;$("#toast").classList.remove("on");u&&u();return}
 if(b=q("[data-v]")){view=b.dataset.v;KEEP={};draw();if(!b.classList.contains("tb"))scrollTo(0,0);return}
 if(q("#demo"))return demo();
 if(q("#demX")){S=fresh();ch();save();view="setup";draw();return}
 if(b=q("[data-go]"))return launch(find(b.closest("[data-o]").dataset.o));
 if(b=q("[data-more]"))return menu(find(b.closest("[data-o]").dataset.o));
 if(b=q("[data-w]")){W=+b.dataset.w?add(W,+b.dataset.w):mon(today());return draw()}
 if(b=q("[data-m]")){const n=+b.dataset.m,d=D(M+"-01");d.setMonth(d.getMonth()+n);M=n?iso(d).slice(0,7):today().slice(0,7);PICK=null;return draw()}
 if(b=q("[data-d]")){PICK=b.dataset.d;month();const p=$("#dayp");if(p.getBoundingClientRect().top>innerHeight-140)p.scrollIntoView({block:"nearest",behavior:"smooth"});return}
 if(b=q("#off"))return offline(b);
 const d=$("#dlg");if(e.target===d||q("[data-x]"))return d.close();
 if((b=q("button[data-a]"))&&d._o){const o=d._o,a=b.dataset.a;d.close();
  if(a==="go")return launch(o);if(a==="scr"||a==="ed")return launch(o,a);
  if(a==="skip")return act(()=>{S.log[o.k]="skip"},`${o.c.n}: теми зсунуто на урок далі`);
  if(a==="hold")return act(()=>{S.log[o.k]="hold"},`${o.c.n}: тема буде й на наступному уроці`);
  if(a==="back")return act(()=>{delete S.log[o.k]},`${o.c.n}: повернуто як було`)}
 if(b=q("[data-br]")){brush=b.dataset.br;return draw()}
 if(b=q("[data-s]")){if(!brush)return;const[x,p]=b.dataset.s.split("-").map(Number);keep(brush);freeze(brush);const i=S.slots.findIndex(s=>s.d===x&&s.p===p&&s.c===brush);if(i>=0)S.slots.splice(i,1);else S.slots.push({d:x,p,c:brush});rel(brush);ch();save();draw();const f=$(`[data-s="${x}-${p}"]`);f&&f.focus({preventScroll:true});return}
 if(b=q("[data-del]")){const c=cl(b.dataset.del);return act(()=>{S.cls=S.cls.filter(x=>x!==c);S.slots=S.slots.filter(s=>s.c!==c.id);delete S.notes[c.id];for(const m of[S.log,S.hist])for(const k in m)if(k.split("|")[2]===c.id)delete m[k]},`${c.n} прибрано`)}
 if(b=q("[data-hx]"))return act(()=>{freeze();S.hol.splice(+b.dataset.hx,1)},"Дні прибрано");
 if(q("#ex")){const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([JSON.stringify(S)],{type:"application/json"}));a.download="urokinfo-rozklad-"+today()+".json";a.click();return}
 if(q("#wipe")&&confirm("Очистити розклад, нотатки й канікули на цьому пристрої?")){S=fresh();ch();save();view="week";draw()}});
/* кількість уроків на тиждень міняє план (35 чи 70 год): тримаємо ту саму тему, а не той самий номер.
   Тему запам'ятовуємо один раз за редагування, щоб перенесення уроку (прибрав, поставив) її не збило */
let KEEP={};
const base=s=>s.replace(/^Практична робота: /,"").toLowerCase();
function rel(id){const c=cl(id),t=KEEP[id];for(const k in PC)delete PC[k];if(!t||!c.a)return;const T=plan(c),b=base(t);
 let i=T.findIndex(x=>x.t===t);if(i<0)i=T.findIndex(x=>base(x.t)===b);if(i<0)i=T.findIndex(x=>base(x.t).includes(b));if(i>=0)c.a.i=i}
function keep(id){const c=cl(id);if(c&&KEEP[id]===undefined)KEEP[id]=(plan(c)[nextI(c)]||{}).t||null}
document.addEventListener("submit",e=>{e.preventDefault();
 if(e.target.id==="fA"){const n=$("#aN").value.trim(),m=n.match(/\d{1,2}/),k=m?+m[0]:0;if(k<2||k>11){toast("Почніть із цифри класу від 2 до 11, наприклад «6-Б»");return}
  if(S.cls.some(c=>c.n.toLowerCase()===n.toLowerCase())){toast(`${n} уже є`);return}
  const same=S.cls.find(c=>c.k===Math.min(k,10)),c={id:"c"+Date.now().toString(36)+Math.random().toString(36).slice(2,6),n,k:Math.min(k,10),src:same?same.src:"bios",a:{d:today(),p:0,i:0}};S.cls.push(c);S.cls.sort((a,b)=>a.k-b.k||(a.n<b.n?-1:1));brush=c.id;ch();save();draw();$("#aN").focus()}
 if(e.target.id==="fH"){let a=$("#hA").value,b=$("#hB").value||a;if(!a)return;if(b<a)[a,b]=[b,a];const n=$("#hN").value.trim();act(()=>{freeze();S.hol.push({a,b,n});S.hol.sort((x,y)=>x.a<y.a?-1:1)},"Додано: теми в ці дні чекають")}});
document.addEventListener("input",e=>{const t=e.target;if(t.dataset.note){S.notes[t.dataset.note]=t.value.trim();grow(t);save()}});
document.addEventListener("change",e=>{const t=e.target;
 if(t.dataset.a==="top"){const o=$("#dlg")._o;$("#dlg").close();act(()=>{const O=calc().out;Object.keys(O).forEach(d=>O[d].forEach(x=>{if(x.c.id===o.c.id&&x.live&&(d<o.d||d===o.d&&x.p<o.p)){S.hist[x.k]={t:x.t?x.t.t:"",c:x.t?x.t.code:"",r:x.t?x.t.rd:"",u:x.t?x.t.u:"",kd:x.t?x.t.kind:"",s:S.log[x.k]||""};delete S.log[x.k]}}));cl(o.c.id).a={d:o.d,p:o.p,i:+t.value}},`${o.c.n}: план перебудовано від обраної теми`)}
 if(t.dataset.top){delete KEEP[t.dataset.top];freeze(t.dataset.top);const c=cl(t.dataset.top);c.a={d:c.a.d,p:0,i:+t.value};ch();save();toast(`${c.n}: тему збережено`)}
 if(t.dataset.src){delete KEEP[t.dataset.src];freeze(t.dataset.src);const c=cl(t.dataset.src);c.src=t.value;c.a.i=0;ch();save();draw();toast("Програму змінено. Оберіть тему найближчого уроку.")}
 if(t.id==="sat"){S.sat=t.checked?1:0;if(!S.sat)S.slots=S.slots.filter(s=>s.d<6);ch();save();draw()}
 if((t.id==="yA"||t.id==="yB")&&t.value){S[t.id==="yA"?"start":"end"]=t.value;ch();save()}
 if(t.id==="im"&&t.files[0])t.files[0].text().then(x=>{const v=JSON.parse(x);if(!v||v.v!==1||!Array.isArray(v.cls)||!Array.isArray(v.slots))throw 0;
   const G=/^[a-z0-9]{1,20}$/i,I=/^\d{4}-\d\d-\d\d$/;v.cls=v.cls.filter(c=>G.test(c.id)&&c.k>=2&&c.k<=10&&SRC[c.src]);v.slots=v.slots.filter(s=>v.cls.some(c=>c.id===s.c)&&s.d>0&&s.d<7&&s.p>0&&s.p<13);v.hol=(v.hol||[]).filter(h=>I.test(h.a)&&I.test(h.b));if(!I.test(v.start)||!I.test(v.end))throw 0;
   S=Object.assign(fresh(),v);ch();save();view="week";draw();toast("Розклад відкрито")}).catch(()=>toast("Це не файл розкладу urokinfo"))});
addEventListener("storage",e=>{if(e.key===KEY){read();ch();draw()}});
let DAY=today();document.addEventListener("visibilitychange",()=>{if(!document.hidden&&DAY!==today()){DAY=today();W=mon(DAY);ch();save();draw()}});
read();const J=u=>fetch(u).then(r=>{if(!r.ok)throw 0;return r.json()});
Promise.all(["/site/ktp.json","/site/ktp_authors.json","/site/ready.json","/site/catalog.json"].map(J)).then(([k,a,r,c])=>{KTP=k;AUTH=a;READY=r;c.forEach(x=>{CAT[x.i]=x;if(!BYU[x.u])BYU[x.u]=x});
 const g=location.hash.match(/^#go=(.+)$/);if(g){const o=find(decodeURIComponent(g[1]));history.replaceState(null,"","/tyzhden/");if(o&&o.t&&!o.skip)return launch(o)}
 if(location.hash==="#rozklad")view="setup";mini();draw()}).catch(()=>{$("#v").innerHTML=`<p class="fr">Не вдалося завантажити теми. Перевірте інтернет і <a href="">оновіть сторінку</a>.</p>`});
})();
