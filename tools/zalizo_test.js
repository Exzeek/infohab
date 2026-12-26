#!/usr/bin/env node
/* Майстерня ЗалізоЛабу (seredovyshcha/zalizo/remont.js): збірка з пастою й кабелями та 11 клієнтів, від симптому до акту ремонту.
   Дотики на телефоні (стоячи й лежачи) і планшеті, мишка на ПК; без WebGL, як на слабкому пристрої. Торкаємось лише видимого.
   Запуск: node tools/zalizo_test.js [http://localhost:8765] [kabeli|svc2|svc3|old] [360|800|1366|740]
   CHROME_PATH=/шлях — свій браузер, SHOTS=тека — знімки. Код виходу 1, якщо щось не пройти. */
let pw;for(const m of["playwright","/opt/node22/lib/node_modules/playwright"]){try{pw=require(m);break}catch(e){}}
if(!pw){console.log("Потрібен playwright: npm i playwright");process.exit(1)}
const [,,BASE="http://localhost:8765",ONLY="",WID=""]=process.argv,SH=process.env.SHOTS;
const SC=[[360,654,1],[800,1200,1],[1366,768,0],[740,340,1]].filter(s=>!WID||WID.split(",").includes(""+s[0]));
const ex=(c,m)=>{if(!c)throw Error(m)};
async function start(set,[w,h,touch]){
 const b=await pw.chromium.launch({executablePath:process.env.CHROME_PATH||undefined,args:["--no-sandbox","--disable-dev-shm-usage","--disable-webgl","--disable-3d-apis"]});
 const c=await b.newContext({viewport:{width:w,height:h},hasTouch:!!touch,isMobile:!!touch&&w<800,serviceWorkers:"block",reducedMotion:w===800||w===740?"reduce":"no-preference"}),p=await c.newPage(),errs=[];
 p.on("pageerror",e=>errs.push(String(e)));
 await p.addInitScript(()=>{localStorage.setItem("ih-tour-kit","1");try{sessionStorage.setItem("pctip-x","1")}catch(e){}});
 await p.goto(BASE+"/seredovyshcha/zalizo/?set="+set);await p.waitForSelector(set==="servis"?"#shop .part":"#rmS [data-t]",{timeout:15000});await p.waitForTimeout(700);if(set==="servis")await p.evaluate(()=>{const x=document.querySelector(".ih3d-s button");x&&x.click()});
 const where=s=>p.evaluate(s=>{const e=document.querySelector(s);if(!e)return{err:"немає "+s};let b=e.getBoundingClientRect();if(b.top<50||b.bottom>innerHeight-50)e.scrollIntoView({block:"center",behavior:"instant"});b=e.getBoundingClientRect();
   if(b.left<-1||b.right>innerWidth+1)return{err:"за краєм "+s};const X=b.left+b.width/2,Y=b.top+b.height/2,t=document.elementFromPoint(X,Y);if(e.disabled)return{err:"неактивна "+s};
   if(!t||!(e===t||e.contains(t)||e.closest("svg")&&t.closest("svg")))return{err:"закрито "+s+": "+(t&&(t.id||t.className||t.tagName))};return{x:X,y:Y,w:b.width,h:b.height,busy:!!(window.REMONT&&REMONT.busy)}},s);
 const at=async s=>{let r;for(let n=0;n<60;n++){r=await where(s);if(!r.err&&!r.busy){await p.waitForTimeout(80);const q=await where(s);if(!q.err&&Math.abs(q.y-r.y)<1.5&&Math.abs(q.x-r.x)<1.5||n>40&&!q.err)return r}else await p.waitForTimeout(150)}throw Error(r.err||"зайнято "+s)};
 const tap=async(s,min)=>{const r=await at(s);ex(!min||Math.min(r.w,r.h)>=min,`замала для пальця ${s}: ${r.w|0}×${r.h|0}`);await(touch?p.touchscreen.tap(r.x,r.y):p.mouse.click(r.x,r.y));await p.waitForTimeout(170)};
 const u={p,b,errs,at,tap,w,touch,msg:()=>p.evaluate(()=>document.querySelector("#rmMsg").innerText),
  idle:async()=>{await p.waitForTimeout(220);await p.waitForFunction(()=>!REMONT.busy,null,{timeout:25000})},
  T:t=>tap(`[data-h="${t}"]`,40),S:s=>tap(`#rmHit [data-s="${s}"]`),C:c=>tap(`#rmS [data-t="${c}"]`),A:a=>tap(`[data-a="${a}"]`,40),
  shot:n=>SH?p.screenshot({path:`${SH}/${set}-${w}-${n}.png`}):0,done:()=>p.evaluate(()=>[...document.querySelectorAll(".k-tasks li")].map(l=>+l.classList.contains("ok")).join("")),
  hold:async ms=>{const r=await at('[data-a="hold"]');if(touch){const d=await c.newCDPSession(p);await d.send("Input.dispatchTouchEvent",{type:"touchStart",touchPoints:[{x:r.x,y:r.y}]});await p.waitForTimeout(ms);await d.send("Input.dispatchTouchEvent",{type:"touchEnd",touchPoints:[]})}else{await p.mouse.move(r.x,r.y);await p.mouse.down();await p.waitForTimeout(ms);await p.mouse.up()}await p.waitForTimeout(150)}};
 u.pow=async()=>{await tap("#rmPow",40);await u.idle();return u.msg()};
 u.off=async()=>{if(await p.evaluate(()=>REMONT.P.on))await u.pow()};
 u.drop=async()=>{for(let i=0;i<14;i++){const r=await p.evaluate(()=>REMONT.P.paste?REMONT.P.paste.r:0);if(r>=7.3)return ex(r<=11.5,"крапля перелилась: "+r);await u.hold(r<5?350:120)}throw Error("крапля не росте")};
 return u}
const plugs=async(u,...L)=>{for(const c of L){await u.T(c);await u.S(c);const m=await u.msg();ex(/Клац/.test(m),`${c}: ${m}`)}};
const RUN={
async kabeli(u){let m;await u.T("paste");await u.C("cpu");ex(/Спершу процесор/.test(await u.msg()),"паста на порожній сокет");await u.T("paste");
 ex(/Тиша/.test(m=await u.pow()),"без кабелів: "+m);
 await u.T("cpu");await u.C("cpu");await u.idle();await u.A("put");ex(/Не лягає/.test(await u.msg()),"процесор ліг не тим боком");await u.A("rot");await u.A("rot");await u.A("put");await u.idle();
 /* забагато пасти → серветка → саме так */
 await u.T("paste");await u.C("cpu");await u.idle();await u.hold(2600);await u.shot("pasta-bahato");ex(/Забагато/.test(await u.msg()),"забагато: "+await u.msg());await u.A("done");await u.idle();await u.T("wipe");await u.C("cpu");await u.idle();
 await u.T("paste");await u.C("cpu");await u.idle();await u.drop();await u.shot("pasta");await u.A("done");await u.idle();await u.T("cool");await u.C("cpu");await u.idle();
 await u.T("cpu8");await u.S("atx24");ex(/Не заходить/.test(await u.msg()),"8 контактів у 24");await u.shot("ne-tudy");await u.S("cpu8");await plugs(u,"atx24","satap","satad");
 await u.T("fan");await u.S("sys");ex(/SYS_FAN/.test(await u.msg()),"SYS_FAN");ex(/Кнопка не діє/.test(m=await u.pow()),"кнопка: "+m);await plugs(u,"front");ex(/CPU Fan Error/.test(m=await u.pow()),"вентилятор: "+m);await u.off();
 await u.S("sys");await u.S("sys");await u.S("fan");ex(/працює, 44/.test(m=await u.pow()),"запуск: "+m);await u.shot("pratsiuie");await u.S("satad");ex(/Спершу вимкни/.test(await u.msg()),"робота під струмом");
 await u.off();await u.S("satad");await u.S("satad");ex(/не бачить/.test(m=await u.pow()),"дослід: "+m);await u.off();await plugs(u,"satad");ex(/Дослід вдався/.test(m=await u.pow()),"кінець досліду: "+m)},
svc2:[[/Тиша/,u=>u.C("sw")],[/не бачить/,u=>plugs(u,"satad")],
 [/гаряче повітря/,async u=>{await u.C("cool");await u.T("air");await u.C("cool");await u.idle();await u.shot("pyl");const r=await u.at("#rmS");for(const[x,y]of[[-.17,-.2],[.14,-.24]])await(u.touch?u.p.touchscreen.tap(r.x+r.w*x,r.y+r.h*y):u.p.mouse.click(r.x+r.w*x,r.y+r.h*y));ex(await u.p.evaluate(()=>REMONT.P.dust)<7,"пил не змітається дотиком");for(let i=0;i<9&&await u.p.evaluate(()=>REMONT.P.dust);i++)await u.A("blow");await u.p.waitForTimeout(700);await u.idle()}],
 [/Піп/,async u=>{await u.C("ram");await u.C("ram");await u.idle();await u.shot("pamiat");await u.A("1");await u.p.waitForTimeout(600);await u.idle()}],
 [/Немає сигналу/,async u=>{await u.S("vm");await u.S("vm");await u.S("vg")}]],
svc3:[[/Екран чорний/,u=>plugs(u,"cpu8")],[/01\.01\.2010/,async u=>{await u.C("batt");await u.C("batt");await u.T("batt");await u.C("batt")}],
 [/Радіатор ледь/,async u=>{await u.C("cool");await u.C("cool");await u.T("paste");await u.C("cpu");ex(/стару пасту/.test(await u.msg()),"свіжа паста поверх старої");await u.T("wipe");await u.C("cpu");await u.idle();await u.T("paste");await u.C("cpu");await u.idle();await u.drop();await u.A("done");await u.idle();await u.T("cool");await u.C("cpu");await u.idle();await plugs(u,"fan")}],
 [/PCIe power cable/,u=>plugs(u,"gpu8")],[/крутиться/,async u=>{await u.S("sys");await u.S("sys");await u.S("fan")}],
 [/Піп/,async u=>{await u.C("ram");await u.C("ram");await u.idle();await u.A("0");await u.p.waitForTimeout(600);await u.idle();ex(/Диск не знайдено/.test(await u.pow()),"друга поломка");await u.off();await plugs(u,"satap")}]],
/* старий «Сервісний центр»: клієнт 1, деталь і плата поруч */
async old(u){await u.tap("#bPow",40);await u.p.waitForTimeout(300);ex(/немає оперативної/.test(await u.p.evaluate(()=>document.querySelector("#scr").innerText)),"діагностика");await u.tap('#shop [data-p="d5_8"]',40);await u.tap('#board .slot[data-s="A2"]');await u.tap("#bPow",40);await u.p.waitForTimeout(300);await u.shot("stare");await u.tap("#svcGo");
 ex(await u.p.evaluate(()=>/Студент/.test(document.querySelector("#svc").innerText)),"другий клієнт")}};
async function one(set,s){const u=await start(set==="old"?"servis":set,s);try{const R=RUN[set];
 if(Array.isArray(R)){for(let i=0;i<R.length;i++){let m=await u.pow();ex(R[i][0].test(m),`клієнт ${i+1}, симптом: ${m}`);await u.shot(`${i+1}a`);await u.off();await R[i][1](u);m=await u.pow();ex(/Полагоджено/.test(m),`клієнт ${i+1}, ремонт: ${m}`);await u.shot(`${i+1}b`);if(i<R.length-1){await u.tap("[data-go]",40);await u.idle()}}}else await R(u);
 if(set!=="old"){await u.p.waitForTimeout(1700);const d=await u.done();ex(/^1+$/.test(d),"завдання "+d);await u.p.reload();await u.p.waitForTimeout(1500);ex(/^1+$/.test(await u.done()),"прогрес після перезавантаження зник");
  if(u.w<861)await u.tap("#kDone button",30).catch(()=>u.p.evaluate(()=>document.querySelector("#kSubmit").click()));else await u.tap("#kSubmit",30);await u.p.waitForTimeout(1200);await u.shot("zdano");ex(await u.p.evaluate(()=>document.querySelector("#kGrade").textContent)==="12","оцінка")}
 ex(!u.errs.length,"помилка сторінки: "+u.errs.join("; "));return`✓ ${set} ${s[0]}×${s[1]}`}catch(e){await Promise.resolve(u.shot("ERR")).catch(()=>{});throw Error(`✗ ${set} ${s[0]}×${s[1]}: ${e.message}`)}finally{await u.b.close().catch(()=>{})}}
(async()=>{const J=[];for(const k of["kabeli","svc2","svc3","old"])if(!ONLY||ONLY===k)for(const s of SC)J.push([k,s]);let bad=0,n=0;
 await Promise.all([0,1,2].map(async()=>{while(n<J.length){const j=J[n++];try{console.log(await one(...j))}catch(e){try{console.log("повтор після:",e.message);console.log(await one(...j))}catch(x){bad++;console.log(x.message)}}}}));
 console.log(bad?`❌ не пройшло: ${bad}`:"ЗалізоЛаб, майстерня: усе проходиться");process.exit(bad?1:0)})();
