/* 🔊 Кнопка звуку, панель і «Звук споруди». Сам звук — zvuk.js, вантажиться після першого дотику до 🔊.
   Вибір пристрою: misto-zv {on,s,m}. Звук споруди: у даних міста snd[i] = назва з LIB або "my:<id>".
   Свій запис лежить лише в цьому браузері (IndexedDB misto-zvuk), нікуди не надсилається, у файл рюкзака й місто класу не йде. */
const LK="misto-zv",$=(s,r=document)=>r.querySelector(s),rd=k=>{try{return JSON.parse(localStorage.getItem(k)||"null")}catch(e){return null}},esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[c]);
/* назви тут, щоб список показати без завантаження звуку; ключі ті самі, що в LIB */
export const LIST=[["bird","🐦","Пташка"],["bell","🔔","Дзвіночок"],["water","💧","Струмок"],["rain","🌧️","Дощ"],["wind","🍃","Вітер"],["box","🎶","Музична скринька"],["drum","🥁","Барабан"],["clap","👏","Оплески"],["ball","🏀","М'яч"],["robot","🤖","Робот"],["space","🛸","Космос"],["radio","📡","Сигнали"],["train","🚂","Потяг"],["horn","🚢","Гудок корабля"],["gears","⚙️","Механізм"],["print","🖨️","Друк"],["keys","⌨️","Клавіатура"],["photo","📸","Фотоапарат"],["cup","☕","Чашки"]];
/* ---------- записи на пристрої ---------- */
const db=(m,f)=>new Promise((r,j)=>{const q=indexedDB.open("misto-zvuk",1);q.onupgradeneeded=()=>q.result.createObjectStore("z");q.onerror=()=>j(q.error);q.onsuccess=()=>{const d=q.result,t=d.transaction("z",m),x=f(t.objectStore("z"));t.oncomplete=()=>{d.close();r(x&&x.result)};t.onerror=t.onabort=()=>{d.close();j(t.error)}}});
/* запис, на який уже не посилається жодне місто цього браузера (учня прибрали, почали спочатку), видаляємо */
const sweep=async()=>{if(!localStorage.getItem("misto-rec"))return;try{let all="";for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(/^(env-misto|mb-m-)/.test(k))all+=localStorage.getItem(k)}const K=await db("readonly",s=>s.getAllKeys());const D=(K||[]).filter(k=>!all.includes('"my:'+k+'"'));if(D.length)await db("readwrite",s=>{D.forEach(k=>s.delete(k))});if(K&&D.length===K.length)localStorage.removeItem("misto-rec")}catch(e){}};

export function zvuk(c){const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return null;
 let S=Object.assign({on:0,s:1,m:1},rd(LK)),ctx=null,M=null,Z=null,wait=null,walk=0;const save=()=>{try{localStorage.setItem(LK,JSON.stringify(S))}catch(e){}},was=()=>!!rd(LK);
 const el=document.createElement("div");el.className="zv";el.innerHTML='<button type="button" class="zb" aria-expanded="false" aria-controls="zp1"></button><div class="zp" id="zp1" hidden></div>';c.vw.append(el);const b=$(".zb",el),p=$(".zp",el);
 const CL={};const own=async i=>{const v=c.snd()[i];if(!c.own||!v||!v.startsWith("my:"))return null;if(CL[v]!==undefined)return CL[v];const q=await db("readonly",s=>s.get(v.slice(3))).catch(()=>null);return CL[v]=q?await M.clip(ctx,q).catch(()=>null):null};
 const key=i=>{const v=c.own&&c.snd()[i];return v&&M.LIB[v]&&M.LIB[v].n?v:DEF[c.k][i]};
 /* викликати одразу з дотику: інакше браузер звук не дозволить */
 const boot=()=>{if(!ctx)ctx=new AC();if(ctx.state!=="running")ctx.resume().catch(()=>{});return wait=wait||import("./zvuk.js").then(m=>{M=m;Z=m.start({ctx,k:c.k,key,own,pos:c.pos,built:c.built,where:c.where});api.Z=Z;return Z}).catch(e=>{wait=null;throw e})};
 const go=()=>boot().then(z=>{z.set(S);if(S.on&&!document.hidden)z.on();return z});
 const draw=()=>{const on=S.on&&(S.s||S.m);el.classList.toggle("new",!!walk&&!was());b.innerHTML=`<i aria-hidden="true">${on?"🔊":"🔇"}</i>${walk&&!was()?"<span>Увімкнути звук</span>":""}`;b.setAttribute("aria-label",on?"Звук міста: увімкнено. Налаштувати":"Увімкнути звук міста");
  p.innerHTML=`<b>Звук міста</b><button type="button" role="switch" data-z="s" aria-checked="${!!(S.on&&S.s)}"><span>🌆 Звуки вулиці</span><i></i></button><button type="button" role="switch" data-z="m" aria-checked="${!!(S.on&&S.m)}"><span>🎵 Мелодія</span><i></i></button>${c.own&&!walk?'<button type="button" data-ed>🎙️ Озвучити споруди</button>':""}`;
  p.querySelectorAll("[data-z]").forEach(q=>q.onclick=()=>{const k=q.dataset.z,v=!(S.on&&S[k]);if(!S.on){S.s=S.m=0;S.on=1}S[k]=v?1:0;if(!S.s&&!S.m){S.on=0;S.s=S.m=1;save();Z&&Z.off()}else{save();go().catch(oops)}draw();$(`[data-z=${k}]`,p).focus()});const e=$("[data-ed]",p);if(e)e.onclick=()=>{show(0);c.edit()}};
 const oops=()=>{S.on=0;draw();p.insertAdjacentHTML("beforeend",'<small role="status">Звук не завантажився. Перевір інтернет і спробуй ще раз.</small>')};
 const show=v=>{p.hidden=!v;b.setAttribute("aria-expanded",!!v)};
 b.onclick=()=>{if(!p.hidden){show(0);return}if(!S.on){S.on=1;S.s=S.m=1;save();go().catch(oops)}draw();show(1)};
 addEventListener("pointerdown",e=>{if(!p.hidden&&!el.contains(e.target))show(0)},true);addEventListener("keydown",e=>{if(e.key==="Escape"&&!p.hidden){e.stopPropagation();e.preventDefault();show(0);b.focus()}},true);
 /* звук уже вмикали раніше: починаємо з першого дотику, до нього тиша */
 const first=()=>{if(S.on&&!Z)go().catch(()=>{});["pointerup","click","keydown"].forEach(t=>removeEventListener(t,first,true))};if(S.on)["pointerup","click","keydown"].forEach(t=>addEventListener(t,first,true));
 document.addEventListener("visibilitychange",()=>{if(!Z)return;if(document.hidden)Z.off();else if(S.on)Z.on()});addEventListener("pagehide",()=>Z&&Z.off());addEventListener("pageshow",e=>{if(e.persisted&&Z&&S.on)Z.on()});
 /* iPhone після дзвінка чи блокування лишає звук на паузі до дотику */
 addEventListener("pointerup",()=>{if(S.on&&ctx&&Z&&ctx.state!=="running"&&!document.hidden)Z.on()},true);
 /* ---------- звук споруди ---------- */
 const hear=async i=>{try{const z=await boot();await ctx.resume();if(!S.on){z.set({s:0,m:0});await z.on();clearTimeout(hear.t);hear.t=setTimeout(()=>{if(!S.on)z.off()},5500)}await z.hear(i)}catch(e){}};
 const html=i=>{if(!c.own)return"";const v=c.snd()[i]||"",my=v.startsWith("my:"),D=DEF[c.k][i],cur=my?"my":v||D;return`<h3 id="zs">🔊 Звук споруди</h3><p class="mut">Торкнись, щоб почути. На прогулянці він лунає поруч зі спорудою.</p><div class="ch"><button type="button" data-rec aria-pressed="${my}"><i aria-hidden="true">🎙️</i>${my?"Мій запис":"Записати свій"}</button>${LIST.map(([k,e,n])=>`<button type="button" data-zk="${k}" aria-pressed="${cur===k}"><i aria-hidden="true">${e}</i>${n}</button>`).join("")}</div>`};
 const bind=(B,i)=>{B.querySelectorAll("[data-zk]").forEach(q=>q.onclick=()=>{const k=q.dataset.zk,y=scrollY;drop(i);c.put(i,k===DEF[c.k][i]?null:k);scrollTo(0,y);const n=$(`[data-zk=${k}]`,$("#bd"));n&&n.focus({preventScroll:true});hear(i)});const r=$("[data-rec]",B);if(r)r.onclick=()=>rec(i)};
 const drop=i=>{const v=c.snd()[i];if(v&&v.startsWith("my:")){delete CL[v];db("readwrite",s=>s.delete(v.slice(3))).catch(()=>{})}};
 /* ---------- свій запис: до 4 секунд ---------- */
 let D=null;function rec(i){if(!D){D=document.createElement("dialog");D.className="fl zr";D.setAttribute("aria-labelledby","zh");document.body.append(D)}
  let str=null,mr=null,blob=null,buf=null,tm=0,raf=0,dead=false;const had=(c.snd()[i]||"").startsWith("my:"),MAX=4;
  const stopMic=()=>{clearTimeout(tm);cancelAnimationFrame(raf);str&&str.getTracks().forEach(t=>t.stop());str=null;Z&&Z.quiet(false)};
  const view=(h,btns)=>{D.innerHTML=`<h2 id="zh">🎙️ Звук для «${esc(c.names[i])}»</h2>${h}<div class="bx">${btns}</div>`;D.querySelectorAll("[data-x]").forEach(q=>q.onclick=()=>D.close())};
  const X='<button type="button" data-x>Закрити</button>',P='<p class="mut">Запис лишається тільки на цьому пристрої. Імена й прізвища краще не казати.</p>';
  const home=(t="")=>{view(`${t?`<p class="zn" role="status">${t}</p>`:""}<p>Плесни, заспівай, скажи «дзень» чи постукай олівцем. До ${MAX} секунд.</p>${P}`,`${had?'<button type="button" data-h>▶ Мій запис</button><button type="button" data-d>🗑 Видалити</button>':""}${X}<button type="button" class="go" data-r>● Почати запис</button>`);$("[data-r]",D).onclick=take;const h=$("[data-h]",D),d=$("[data-d]",D);if(h)h.onclick=()=>hear(i);if(d)d.onclick=()=>{drop(i);c.put(i,null);D.close()}};
  const NO="Мікрофон не відкрився. Обери готовий звук: вони працюють без мікрофона.";
  async function take(){if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia||!window.MediaRecorder)return home(NO);
   try{await boot();await ctx.resume()}catch(e){return home("Звук не завантажився. Перевір інтернет і спробуй ще раз.")}
   view("<p role=\"status\">Дозволь мікрофон у віконці браузера.</p>",X);
   try{str=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:false,noiseSuppression:true,autoGainControl:true}})}catch(e){str=null;return D.open&&home(NO)}
   if(dead||!D.open)return stopMic();Z.quiet(true);const ty=["audio/webm;codecs=opus","audio/mp4","audio/webm","audio/ogg"].find(t=>MediaRecorder.isTypeSupported&&MediaRecorder.isTypeSupported(t));
   try{mr=new MediaRecorder(str,ty?{mimeType:ty,audioBitsPerSecond:48000}:undefined)}catch(e){stopMic();return home(NO)}
   const L=[];mr.ondataavailable=e=>e.data&&e.data.size&&L.push(e.data);mr.onstop=async()=>{stopMic();if(dead)return;blob=new Blob(L,{type:mr.mimeType||ty||"audio/webm"});buf=await M.clip(ctx,blob).catch(()=>null);if(dead)return;buf?done():home("Нічого не чути. Піднеси мікрофон ближче й спробуй ще раз.")};
   view('<p role="status"><b>Записую…</b></p><div class="zl"><i></i></div><div class="zl zt"><i></i></div>','<button type="button" class="go" data-s>■ Готово</button>');$("[data-s]",D).onclick=()=>mr.state==="recording"&&mr.stop();
   const an=ctx.createAnalyser();an.fftSize=512;let src=null;try{src=ctx.createMediaStreamSource(str);src.connect(an)}catch(e){}const a=new Uint8Array(512),t0=performance.now(),[lv,tb]=D.querySelectorAll(".zl i");
   const f=()=>{if(!str)return;an.getByteTimeDomainData(a);let m=0;a.forEach(v=>m=Math.max(m,Math.abs(v-128)));lv.style.width=Math.min(100,m*1.3)+"%";tb.style.width=Math.min(100,(performance.now()-t0)/MAX/10)+"%";raf=requestAnimationFrame(f)};f();mr.start();tm=setTimeout(()=>mr.state==="recording"&&mr.stop(),MAX*1000)}
  function done(){view(`<p role="status"><b>Записано: ${buf.duration.toFixed(1).replace(".",",")} с.</b> Послухай і залиш, якщо подобається.</p>${P}`,'<button type="button" data-p>▶ Послухати</button><button type="button" data-a>↺ Ще раз</button><button type="button" class="go" data-ok>✓ Залишити</button>');
   $("[data-p]",D).onclick=async()=>{await Z.on();if(!S.on)Z.set({s:0,m:0});Z.hearBuf(buf)};$("[data-a]",D).onclick=take;$("[data-ok]",D).onclick=async()=>{const id=Date.now().toString(36)+Math.random().toString(36).slice(2,6);try{await db("readwrite",s=>s.put(blob,id));localStorage.setItem("misto-rec","1")}catch(e){return home("Не вистачило місця на пристрої. Обери готовий звук.")}drop(i);CL["my:"+id]=buf;c.put(i,"my:"+id);D.close();if(!S.on)Z.off()};Z.hearBuf&&$("[data-p]",D).click()}
  D.onclose=()=>{dead=true;if(mr&&mr.state==="recording")mr.stop();stopMic();if(!S.on&&Z)setTimeout(()=>{if(!S.on)Z.off()},200)};home();D.showModal()}
 const api={html,bind,Z:null,get ctx(){return ctx},get S(){return S},walk(v){walk=v;show(0);draw()}};draw();setTimeout(sweep,4000);window.ZVUK=api;return api}
/* звук кожної споруди від початку */
export const DEF={5:["keys","horn","print","box","bell"],6:["clap","water","radio","gears","space"],7:["radio","keys","print","robot","photo"],8:["gears","clap","keys","bell","radio","ball"],9:["cup","gears","print","keys","robot"]};
