// Тимчасові скриншоти першої хвилі GameGene: 400px, світла й темна тема.
const {chromium}=require('playwright');const fs=require('fs');
const B=process.argv[2]||'http://localhost:8765',OUT=process.argv[3]||'qa-gg';fs.mkdirSync(OUT,{recursive:true});
const REP=[];let VP={v:{width:400,height:860},d:2,t:''};const wait=ms=>new Promise(r=>setTimeout(r,ms));
async function page(br,scheme,init){const ctx=await br.newContext({viewport:VP.v,deviceScaleFactor:VP.d,colorScheme:scheme,reducedMotion:'reduce'});
 await ctx.route(/googleapis\.com|firebaseio\.com|firebasedatabase|google-analytics|googletagmanager/,r=>r.abort());
 if(init)await ctx.addInitScript(init);const p=await ctx.newPage();p.__err=[];p.on('pageerror',e=>p.__err.push(String(e.message).slice(0,200)));p.on('console',m=>{if(m.type()==='error')p.__err.push(m.text().slice(0,200))});return p}
async function shot(p,name,sel){const f=`${OUT}/${name}.png`;try{if(sel){const el=p.locator(sel).first();await el.scrollIntoViewIfNeeded();await el.screenshot({path:f})}else await p.screenshot({path:f});REP.push({name,ok:true,err:p.__err.slice()})}catch(e){REP.push({name,ok:false,why:String(e.message).slice(0,300),err:p.__err.slice()})}}
async function intro(p){const x=p.locator('button:visible[aria-label*="Закрити"], button:visible[title*="Закрити"]');if(await x.count()){await x.first().click({timeout:3000}).catch(()=>{});await wait(500)}
for(let k=0;k<3;k++){const b=p.locator('button:visible').filter({hasText:/^\s*(Почати|Почнімо|Старт|Зрозуміло|Далі|Грати|Вперед|Поїхали|Готов)/});if(await b.count()){await b.first().click({timeout:3000}).catch(()=>{});await wait(600)}else break}}
async function jsClick(p,loc){await intro(p);await loc.first().evaluate(e=>e.click())}
async function step(name,fn){try{await fn()}catch(e){REP.push({name,ok:false,why:String(e.message).slice(0,300)})}}
(async()=>{const br=await chromium.launch({args:['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
for(const vp of [{v:{width:400,height:860},d:2,t:''},{v:{width:1280,height:800},d:1,t:'-pk'}]){VP=vp;
for(const sc of ['light','dark']){const S=vp.t+'-'+sc;
 // 1–2. Пульт: розподіл класу й таємне голосування
 await step('pult'+S,async()=>{const p=await page(br,sc,()=>{window.__ggNoTimer=1});await p.goto(B+'/pult/');await wait(1500);
  await p.evaluate(()=>{CODE="9999";META.tasks=[{title:"Ровер",url:"/a/x/"},{title:"Пароль",url:"/a/y/"},{title:"Цикли",url:"/a/z/"}];
   ST={a:{n:"Оля",r:{0:{d:3,t:3},1:{d:3,t:3},2:{d:2,t:3}}},b:{n:"Петро",r:{0:{d:1,t:3,e:1},1:{d:1,t:3,e:2}}},c:{n:"Ірина",r:{0:{d:3,t:3},1:{d:2,t:3,e:1},2:{d:3,t:3}}},d:{n:"Марко",r:{}}};
   document.querySelector("#start").style.display="none";document.querySelector("#live").style.display="grid";try{draw()}catch(e){}});
  await wait(800);await shot(p,'01-pult-rozpodil'+S,'#ggDist');
  await p.fill('#ggQ','Що робить цикл?');const O=p.locator('.ggO');await O.nth(0).fill('Повторює дії');await O.nth(1).fill('Зупиняє програму');await O.nth(2).fill('Малює коло');
  await p.locator('input[name=ggA][value="0"]').check();await p.click('#ggStart');await wait(400);
  await p.evaluate(()=>{const id=META.vote.id;ST.a.vt={id,a:0};ST.b.vt={id,a:1};ST.c.vt={id,a:0};try{draw()}catch(e){}});await wait(400);
  await shot(p,'02a-pult-golos-do'+S,'#ggVote');await p.click('#ggReveal');await wait(400);await p.evaluate(()=>{try{draw()}catch(e){}});await shot(p,'02b-pult-golos-pislia'+S,'#ggVote');await p.context().close()});
 // 2. Учнівський бік голосування + 9. словничок на уроці
 await step('urok'+S,async()=>{const p=await page(br,sc,()=>{localStorage.setItem('live',JSON.stringify({code:"9999",n:"Оля"}))});await p.goto(B+'/a/64SZxGV7eRipMZJuDjTJNj/');await wait(2500);
  await p.evaluate(()=>{window.__v={id:"v1",q:"Що робить цикл?",o:["Повторює дії","Зупиняє програму","Малює коло"],open:1,rv:0,a:0};if(window.LIVE)LIVE.api=function(){return Promise.resolve(window.__v)}});
  await wait(8500);await shot(p,'02c-uchen-golos'+S);
  await p.evaluate(()=>{window.__v=Object.assign({},window.__v,{open:0,rv:1,res:{0:14,1:5,2:3}})});await wait(7500);await shot(p,'02d-uchen-rezultat'+S);
  await p.evaluate(()=>{document.querySelectorAll('.gg-vote').forEach(e=>e.remove());if(window.LIVE)LIVE.api=function(){return Promise.resolve(null)}});
  const t=p.locator('.gg-term').first();await t.scrollIntoViewIfNeeded();await t.click();await wait(500);await shot(p,'09-slovnychok'+S);await p.context().close()});
 // 3+7. ІнтернетЛаб: перевірка сайту й розслідування
 await step('internet'+S,async()=>{const p=await page(br,sc);await p.goto(B+'/seredovyshcha/internet/');await wait(3000);
  await jsClick(p,p.getByText('Перевір сайт'));await wait(600);await shot(p,'07a-internet-sait'+S);await p.keyboard.press('Escape');await p.reload();await wait(3000);await intro(p);await shot(p,'07d-internet-knopky'+S);
  await jsClick(p,p.getByText('Розслідування'));await wait(600);const s=p.locator('.gg select');const n=await s.count();for(let i=0;i<n;i++)await s.nth(i).selectOption({index:1});
  await p.locator('.gg-ded button').first().click().catch(()=>{});await wait(700);await shot(p,'03a-internet-rozsliduvannia'+S);await p.context().close()});
 // 7. Пошта
 await step('poshta'+S,async()=>{const p=await page(br,sc);await p.goto(B+'/seredovyshcha/poshta/');await wait(2500);await jsClick(p,p.locator('#ggChk'));await wait(600);await shot(p,'07b-poshta-lyst'+S);
  const c=p.locator('.gg input[type=checkbox]');if(await c.count()){await c.first().evaluate(e=>e.click());}await p.locator('.gg button').filter({hasText:/Перевір|Вердикт|Готово|Шахрай|Справжній/}).first().click().catch(()=>{});await wait(500);await shot(p,'07c-poshta-vidpovid'+S);await p.context().close()});
 // 3. Квест 6133
 await step('kvest'+S,async()=>{const p=await page(br,sc);await p.goto(B+'/a/Jq8sRzY3mKcW5vT2nXe7Pd/');await wait(3000);const s=p.locator('.gg select');const n=await s.count();for(let i=0;i<n;i++)await s.nth(i).selectOption({index:1});
  for(let r=0;r<2;r++){await p.locator('.gg button').filter({hasText:/Перевір/}).first().click().catch(()=>{});await wait(500)}await wait(600);await shot(p,'03c-kvest6133-ekran'+S);await shot(p,'03b-kvest6133-final'+S,'.gg');await p.context().close()});
 // 4+8. Космодиспетчер
 await step('kosmos'+S,async()=>{const p=await page(br,sc);await p.goto(B+'/kosmos/');await wait(5000);await intro(p);await wait(800);await shot(p,'04-kosmos'+S);
  const c=p.locator('#chal');if(await c.count()){await c.evaluate(e=>e.click());await wait(500);}await shot(p,'08-kosmos-vyklyk'+S);
  await p.locator('#pal .blk').first().evaluate(e=>{const o={bubbles:true,clientX:0,clientY:0,pointerId:1};e.dispatchEvent(new PointerEvent('pointerdown',o));e.dispatchEvent(new PointerEvent('pointerup',o));e.click()});await wait(500);
  const nm=p.locator('#scr .num[data-id]');if(await nm.count()){await nm.first().evaluate(e=>{e.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true}));});await wait(300);await p.locator('.pop button').filter({hasText:/^7$/}).first().evaluate(e=>e.click()).catch(()=>{});await wait(300)}
  await shot(p,'04b-kosmos-programa'+S);await p.evaluate(()=>window.__kos&&window.__kos.fast());await p.locator('#go').evaluate(e=>e.click());try{await p.waitForSelector('#ov:not([hidden])',{timeout:25000});}catch(e){}await wait(1500);await shot(p,'04c-kosmos-peremoga'+S);await p.context().close()});
 // 6+10. Кібер-фортеця: бос із телеграфом, відродження
 await step('fortetsia'+S,async()=>{const p=await page(br,sc,()=>{localStorage.setItem('fort-cur',JSON.stringify({6:8}));localStorage.setItem('fort-k','6')});await p.goto(B+'/fortetsia/?all=1&k=6');await wait(5000);
  await p.locator('#ov button[data-a=go]').click().catch(()=>{});await wait(3500);await shot(p,'06-fortetsia-bos'+S);
  await p.evaluate(()=>{document.querySelector('#ov').hidden=true;window.GG&&GG.respawn({title:"Щит тріснув — Бульбик латає!",where:"Повертаю тебе до чекпоінта: гінець 5 з 7. Щит відновлено.",hint:"Перед рішенням натисни 🔍 і порівняй справжню адресу з підробною.",keep:"Пройдені гінці зараховано.",go:"Продовжити"})});await wait(700);await shot(p,'10-fortetsia-vidrodzhennia'+S);await p.context().close()});
 // 5. ГраМайстерня
 await step('hra'+S,async()=>{const p=await page(br,sc);await p.goto(B+'/hramaisternia/');await wait(4000);await p.click('#bInsp');await wait(300);
  const cells=p.locator('#grid .cell');const n=await cells.count();let e=-1;for(let i=0;i<n;i++){if((await cells.nth(i).textContent()).includes('👾')){e=i;break}}
  if(e<0)throw new Error('ворога на полі немає');await cells.nth(e).click();await wait(500);await shot(p,'05a-hra-zminni'+S);
  await p.click('#iPr').catch(()=>{});await wait(300);await cells.nth(Math.min(n-1,e+1)).click();await wait(500);await shot(p,'05b-hra-peredbach'+S);await p.context().close()});
}
}
fs.writeFileSync(OUT+'/report.json',JSON.stringify(REP,null,1));await br.close()})();
