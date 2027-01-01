// Умови уроку для фільтрів бібліотеки (/vse/): хвилини, пристрій, робота, оцінка. Аудит, робота 6.
// um(запис каталогу) → {m: хвилин, r: робота s — кожен сам, p — у парі, t — команди чи весь клас; d: пристрій f — телефон, k — комп'ютер, e — великий екран; o: 1 — з оцінкою}
// Хвилини беруться з самої сторінки (norm уроку чи набору середовища) або з готових планів (site/ready.json); для ігор — таблиця нижче.
const fs=require('fs'),path=require('path'),R=path.join(__dirname,'..');
const H={},src=u=>{const d=u.split('#')[0].split('?')[0];if(d in H)return H[d];const p=path.join(R,d.endsWith('/')?d+'index.html':d);let s='';
  if(fs.existsSync(p)){s=fs.readFileSync(p,'utf8');if(/^\/(seredovyshcha|barvynka)\//.test(d))for(const f of fs.readdirSync(path.dirname(p)))if(/\.js$/.test(f))s+=fs.readFileSync(path.join(path.dirname(p),f),'utf8')}return H[d]=s};
// гра: [хвилин, робота, пристрій, оцінка]
const IG={atelie:[15,'s','fk'],fririder:[15,'s','fk'],dvobii:[10,'pt','ke'],roboarena:[20,'st','fk'],rybalka:[7,'s','k'],kosmos:[15,'s','fk'],fortetsia:[15,'s','fk'],ferma:[15,'s','fk'],hramaisternia:[20,'s','fk'],
 karta:[15,'t','ke'],shchodennyk:[15,'t','ke'],muzei:[15,'t','ke'],'kv-internet':[18,'s','fk',1],'kv-chat':[18,'s','fk',1],'kv-muzei':[18,'s','fk',1],'kv-diii':[18,'s','fk',1],
 kozak:[25,'s','fk',1],dj:[20,'s','fk',1],bit:[20,'s','fk',1],shyfr:[25,'s','fk',1],enihma:[15,'s','fk',1],chysla:[10,'st','fke'],zadachi:[10,'s','fk'],
 block:[5,'t','ke'],run:[5,'t','ke'],ludo:[5,'t','ke'],hole:[5,'t','ke'],basket:[10,'t','ke'],bytva:[10,'t','ke'],zhyva:[10,'t','fe'],arena:[15,'t','fe'],'tymko-hra':[20,'t','ke'],'sortyk-hra':[20,'t','ke'],lystivka:[10,'t','ke'],poshta:[15,'t','ke']};
const game=g=>{const a=IG[g.id]||[15,'s','fk'];return{m:a[0],r:a[1],d:a[2],o:a[3]||0}};
function um(x){
  const u=x.u,s=/^http/.test(u)?'':src(u),low=(x.l+' '+x.ti).toLowerCase();let m=0,r='s',d='fk',o=0;
  if(x.y==='slides')return{m:10,r:'t',d:'ke',o:0};
  if(x.n==='Готовий урок')return{m:40,r:'t',d:'ke',o:0};
  if(x.n==='Контрольна')return{m:40,r,d,o:1};
  if(x.y==='ex'){const n=/"?norm"?\s*:\s*\{\s*"?ex"?\s*:\s*(\d+)\s*,\s*"?mission"?\s*:\s*(\d+)/.exec(s);
    if(x.n==='Картки')return{m:10,r:'s',d:'ke',o:0}; // друковані білети
    m=n?+n[1]+ +n[2]:/Рибалк/.test(x.ti)?20:/^(Тест|Читанка)$/.test(x.n)?10:22;o=/^Урок/.test(x.n)&&!/Рибалк/.test(x.ti)?1:0;
    if(/для двох|водій|штурман|у парі|в парі/.test(low))r='sp'}
  else if(x.y==='env'){const k=(/set=([\w-]+)/.exec(u)||[])[1],n=k&&new RegExp('(?:^|[\\s,{"\'])'+k+'["\']?\\s*:\\s*\\{[^\\n]{0,600}?norm:\\s*(\\d+)','m').exec(s);
    m=n?+n[1]:20;o=/timePen=0|pT=0|computeGrade|src="\.\.\/kit\.js"/.test(s)?1:0;if(x.n==='Інструмент')m=5;
    if(/klaviatura|\/pk\/|YT657yqwkH1MBs1rqsDvm7/.test(u))d='k'}
  else if(x.y==='proj'){m=/^(Практична)$/.test(x.n)?20:x.n==='Творчий'?30:45;o=1;if(x.n!=='Практична')d='k'}
  else{m=0;r='s';d='ke'}
  return{m,r,d,o}}
module.exports={um,game,IG};
if(require.main===module){const C=require('../site/catalog.json'),T={};for(const x of C){if(x.y==='game')continue;const a=um(x),k=[x.y,x.n,a.m,a.r,a.d,a.o].join(' ');T[k]=(T[k]||0)+1}console.log(Object.entries(T).sort().map(e=>e[1]+'  '+e[0]).join('\n'))}
