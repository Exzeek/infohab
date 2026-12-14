// Тимчасові скриншоти 3D-предметів: телефон 400px і комп'ютер 1280px, світла й темна тема.
const {chromium}=require('playwright');const fs=require('fs');
const B=process.argv[2]||'http://localhost:8765',OUT=process.argv[3]||'qa-gg';fs.mkdirSync(OUT,{recursive:true});
const REP=[];let VP;const wait=ms=>new Promise(r=>setTimeout(r,ms));
async function page(br,scheme,init){const ctx=await br.newContext({viewport:VP.v,deviceScaleFactor:VP.d,colorScheme:scheme,reducedMotion:'reduce'});
 await ctx.route(/googleapis\.com|firebaseio\.com|firebasedatabase|google-analytics|googletagmanager/,r=>r.abort());
 if(init)await ctx.addInitScript(init);const p=await ctx.newPage();p.__err=[];p.__404=[];p.on('pageerror',e=>p.__err.push(String(e.message).slice(0,200)));p.on('console',m=>{if(m.type()==='error')p.__err.push(m.text().slice(0,200))});
 p.on('response',r=>{if(r.url().includes('/site/3d/')||r.url().includes('three-gltf'))p.__404.push(r.status()+' '+r.url().split('/').pop())});return p}
async function shot(p,name,sel){const f=`${OUT}/${name}.png`;try{if(sel){const el=p.locator(sel).first();await el.scrollIntoViewIfNeeded();await el.screenshot({path:f})}else await p.screenshot({path:f});REP.push({name,ok:true,err:p.__err.slice(),net:p.__404.filter(x=>!x.startsWith('200')&&!x.startsWith('304')),loaded:p.__404.length})}catch(e){REP.push({name,ok:false,why:String(e.message).slice(0,300)})}}
async function intro(p){const x=p.locator('button:visible[aria-label*="Закрити"], button:visible[title*="Закрити"]');if(await x.count()){await x.first().click({timeout:3000}).catch(()=>{});await wait(500)}
for(let k=0;k<3;k++){const b=p.locator('button:visible').filter({hasText:/^\s*(Почати|Почнімо|Старт|Зрозуміло|Далі|Поїхали|Готов)/});if(await b.count()){await b.first().click({timeout:3000}).catch(()=>{});await wait(600)}else break}}
async function step(name,fn){try{await fn()}catch(e){REP.push({name,ok:false,why:String(e.message).slice(0,300)})}}
(async()=>{const br=await chromium.launch({args:['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
for(const vp of [{v:{width:400,height:860},d:2,t:''},{v:{width:1280,height:800},d:1,t:'-pk'}]){VP=vp;
for(const sc of ['light','dark']){const S=vp.t+'-'+sc;
 await step('hra'+S,async()=>{const p=await page(br,sc);await p.goto(B+'/hramaisternia/');await wait(2500);await intro(p);await wait(6000);
  await shot(p,'11-hra-lis'+S,'#vw');
  for(const [th,nm] of [['kosmos','12-hra-kosmos'],['zamok','13-hra-zamok']]){await p.selectOption('#th',th);await wait(6000);await shot(p,nm+S,'#vw')}
  await p.selectOption('#th','les');await wait(800);const putr=await p.evaluate(()=>{const G=HRA.G,f=[];G.m.forEach((c,i)=>{if(c==='.')f.push(i)});const r={mode:HRA.mode,len:G.m.length,free:f.length,res:[]};for(const [k,t] of [[.35,'E'],[.6,'Q'],[.8,'E']]){const i=f[Math.floor(f.length*k)];r.res.push(t+i+':'+HRA.put(i,t))}r.cnt=G.m.filter(c=>c==='E'||c==='Q').length;return r});REP.push({name:'put'+S,putr});await wait(4000);await shot(p,'14a-hra-predmety'+S,'#vw');const dbg=await p.evaluate(()=>{const R=window.__R3,T=window.__T,out={md:Object.keys(window.__MD).filter(k=>window.__MD[k]).join(','),mdnull:Object.keys(window.__MD).filter(k=>!window.__MD[k]).join(',')};for(const i of [34,54,74]){const o=R.dyn[i];if(!o){out[i]='none';continue}let sk=0,ms=0,vis=1;o.traverse(m=>{if(m.isSkinnedMesh)sk++;if(m.isMesh)ms++;if(!m.visible)vis=0});o.updateWorldMatrix(true,true);const b=new T.Box3().setFromObject(o,true);out[i]={sk,ms,vis,pos:o.position.toArray().map(v=>+v.toFixed(2)),min:b.min.toArray().map(v=>+v.toFixed(2)),max:b.max.toArray().map(v=>+v.toFixed(2))}}R.world.traverse(m=>{if(m.isSkinnedMesh)m.frustumCulled=false});return out});REP.push({name:'dbg'+S,dbg});await wait(800);await shot(p,'14c-bez-vidsikannia'+S,'#vw');await p.evaluate(()=>{try{HRA.start();HRA.run()}catch(e){}});await wait(2500);await shot(p,'14-hra-gra'+S,'#vw');
  await shot(p,'14b-hra-storinka'+S);await p.context().close()});
 await step('kos'+S,async()=>{const p=await page(br,sc);await p.goto(B+'/kosmos/');await wait(2500);await intro(p);await wait(7000);await shot(p,'15-kosmos-baza'+S);
  await p.evaluate(()=>{try{__kos.load(7)}catch(e){}});await wait(3000);await shot(p,'16-kosmos-skeli'+S);await p.context().close()});
 await step('avt'+S,async()=>{const p=await page(br,sc);await p.goto(B+'/avtory-hrafiky/');await wait(1200);await shot(p,'17-avtory'+S,'main');await p.context().close()});
}}
fs.writeFileSync(OUT+'/report.json',JSON.stringify(REP,null,1));await br.close()})();
