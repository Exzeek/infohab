// Бібліотека інтерактивів → /vse/index.html (статичні картки + фільтри; стан фільтрів у адресі ?k=8&t=env&w=s&q=)
const fs=require('fs');
const UM=require('./umovy.js'); // хвилини, пристрій, робота, оцінка — для фільтрів
const IH=require('./ihry.js'); // одна картка на гру (вкладка «Ігри» і картки класів)
const d=require('/tmp/res.json'),C=require('/home/claude/infohab/tools/data/codes.json');
const esc=s=>String(s??'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const strip=s=>String(s??'').replace(/<[^>]+>/g,'');
const U={};Object.entries(C).sort((a,b)=>a[0].length-b[0].length||a[0].localeCompare(b[0])).forEach(([c,v])=>{if(!(v.url in U))U[v.url]=c});
const CN={2:'2 клас',3:'3 клас',4:'4 клас',5:'5 клас',6:'6 клас',7:'7 клас',8:'8 клас',9:'9 клас',10:'10–11 клас',12:'Математика',1:'Читання',0:'Інструменти'};
const CC={2:'#d98a00',3:'#1e8fd6',4:'#7a4fd8',5:'#c2255c',6:'#2f9e4f',7:'#364fc7',8:'#e0661b',9:'#0f8a8a',10:'#495057',12:'#2b8a3e',1:'#9c36b5',0:'#495057'};
const ORDER=[2,3,4,5,6,7,8,9,10,12,1,0];
const TYPE=k=>/Середовище|Лабораторія|Тренажер|Інструмент/.test(k)?'env':/Гра|Квест|Пульт|Екран|Тренування/.test(k)?'game':/Проєкт|Практична|Творчий/.test(k)?'proj':/Слайди/.test(k)?'slides':/Урок|Картки|Тест|Читанка/.test(k)?'ex':'other';
const TN={ex:['📘','Уроки й вправи'],game:['🎮','Ігри'],env:['🧪','Середовища'],proj:['🛠️','Проєкти й практичні'],slides:['🖥️','Презентації'],other:['📎','Матеріали']};
const ENVI=t=>{const R=[[/Git/,'🌿','#2f9e44'],[/HTML|CSS/,'🌐','#e8590c'],[/Python/,'🐍','#1971c2'],[/сортуван/i,'📶','#7048e8'],[/Бджілка/,'🐝','#f59f00'],[/Браузер/,'🧭','#1c7ed6'],[/Вектор/,'✏️','#7048e8'],[/баз[аи]|БазаЛаб/i,'🗄️','#0c8599'],[/Дизайн/,'🎨','#d6336c'],[/Документ/,'📄','#1864ab'],[/Scratch/,'🐱','#f76707'],[/Логічн/,'🔀','#5f3dc4'],[/Micro:?Bit/i,'🔌','#2b8a3e'],[/блок-схем/i,'🔷','#1971c2'],[/Маленький комп/,'💻','#495057'],[/Малювалка/,'🖍️','#f08c00'],[/Мереж/,'🕸️','#0b7285'],[/Мишка/,'🖱️','#5c7cfa'],[/ПК/,'🖥️','#1c7ed6'],[/Пошт/,'✉️','#c2255c'],[/Презентац/,'🎞️','#e8590c'],[/Провідник/,'📁','#f59f00'],[/Рандом/,'🎲','#ae3ec9'],[/читання/i,'📖','#9c36b5'],[/кавомашин/i,'☕','#8d5524'],[/Таблиц/,'📊','#2b8a3e'],[/середовища й інструменти/,'🧰','#495057']];for(const [re,e,c] of R)if(re.test(t))return[e,c];return['🧪','#2b8a3e']};
/* інструмент, у якому виконується практична чи проєкт */
const TOOLR=[[/Paint/,'🎨','Paint','#e8590c'],[/Калькулятор/,'🧮','Калькулятор Windows','#495057'],[/Блокнот/,'📝','Блокнот','#1864ab'],[/Скретч|Scratch/,'🐱','Scratch','#f76707'],[/Writer/,'📄','браузер + LibreOffice Writer','#1864ab'],[/\bCalc\b/,'📊','LibreOffice Calc','#2b8a3e'],[/текстовий редактор/,'📄','текстовий редактор','#1864ab'],[/папки/,'📁','Провідник: папки й файли','#f59f00'],[/браузер\)/,'🧭','браузер','#1c7ed6'],[/Canva/,'🎨','Canva','#7048e8'],[/Wokwi/,'🔌','Wokwi — симулятор Arduino','#2b8a3e'],[/Blender/,'🧊','Blender','#e8590c'],[/pygame|Thonny/,'🐍','Python + pygame (Thonny)','#1971c2'],[/Python/,'🐍','Python','#1971c2'],[/Access|Base/,'🗄️','Access / LibreOffice Base','#0c8599'],[/Inkscape|svgedit/,'✏️','Inkscape + PowerPoint','#7048e8'],[/PowerPoint|Презентаці/,'🎞️','PowerPoint / Google Презентації','#e8590c'],[/Таблиц|Excel/,'📊','Excel / Google Таблиці','#2b8a3e'],[/Word|Документ/,'📄','Word / Google Документи','#1864ab'],[/Блокнот/,'📝','Блокнот','#1864ab'],[/cmd|Jitsi/,'💬','cmd, документи, Jitsi Meet','#0b7285'],[/Форм/,'📋','Google Форми й Таблиці','#7048e8'],[/Windows/,'🪟','Windows','#1c7ed6']];
const TOOL=(lb,story,kind,isP)=>{const src=lb+' '+story;const R=TOOLR;
  if(kind==='Практична'&&isP)return['🧩','інтерактив у браузері','#5c7cfa'];
  const ph=/Проєкт:? (?:у|в) (?:справжн\S+ )?([^·]+)/.exec(story);
  if(ph){const nm=ph[1].trim().replace(/^симуляторі Arduino Wokwi$/,'Wokwi — симулятор Arduino').replace(/Блокноті й браузері/,'Блокнот + браузер').replace(/Google Таблицях/,'Google Таблиці').replace(/Google Документах/,'Google Документи').replace(/Google Презентаціях/,'Google Презентації').replace(/браузері й Блокноті/,'браузер + Блокнот').replace(/ і браузері/,' + браузер').replace(/браузері/,'браузер').replace(/Canva:.*/,'Canva');
    for(const [re,e,n,c] of R)if(re.test(nm))return[e,nm,c];return['🛠️',nm,'#1971c2']}
  for(const [re,e,n,c] of R)if(re.test(src))return[e,n,c];return kind==='Практична'?['🧩','інтерактив у браузері','#5c7cfa']:null};
const CTA={ex:'Почати урок →',game:'▶ Грати',env:'Відкрити середовище →',proj:'Почати проєкт →',slides:'Слайди →',other:'Відкрити →'};
const FMT=lb=>{lb=String(lb);let m=lb.match(/^([^:]{3,40}):\s*розминка/i);if(m)return m[1].trim();m=lb.match(/^розминка,\s*\d+\s*вправ,\s*(.{3,40})$/i);return m?m[1].trim().replace(/^./,c=>c.toUpperCase()):''};
const FI=f=>/Детектив/i.test(f)?'🕵️':/Квест/i.test(f)?'🗝️':/Симулятор|Кібер/i.test(f)?'🖥️':/Аркада|Спідран|на час/i.test(f)?'⏱️':/Рольова|тікет|Служба/i.test(f)?'🎧':/Майстерня|Конструктор/i.test(f)?'🧩':/Пісочниця|PRIMM|передбач/i.test(f)?'🔬':/Дослідн/i.test(f)?'🔎':/пар|водій/i.test(f)?'👥':'🎯';
const secName=(k,r)=>{const s=(d.sect[k]||[]).find(x=>String(x[0])===String(r));if(!s)return '';return typeof s[0]==='number'?`Р${s[0]}. ${s[1]}`:s[1]};
const items=d.res.filter(r=>r.kind!=='Архів'&&r.url);
const fnv=s=>{let h=0x811c9dc5;for(const ch of Buffer.from(s,'utf8')){h^=ch;h=Math.imul(h,0x01000193)>>>0}return h.toString(36)};
const CAT=[];
/* умови уроку на картці: h — хвилини (найменше–найбільше), r — робота, d — пристрій, o — оцінка */
const US=s=>[...new Set(s)].join(''),uat=L=>{const m=L.map(a=>a.m).filter(Boolean),a=m.length?Math.min(...m):0,b=m.length?Math.max(...m):0;return ` data-h="${a}" data-x="${b}" data-r="${US(L.map(x=>x.r).join(''))}" data-d="${US(L.map(x=>x.d).join(''))}" data-o="${L.some(x=>x.o)?1:0}"`};
const cnt={},kc={},SB=[];
let body='';
for(const k of ORDER){
  const rs=items.filter(r=>r.k==k);if(!rs.length)continue;
  let sb='',gAt=-1;
  const secs=(d.sect[k]||[]).map(s=>String(s[0]));
  const TR={ex:0,env:1,game:2,proj:3,other:4,slides:5};rs.sort((a,b)=>{const ia=secs.indexOf(String(a.r)),ib=secs.indexOf(String(b.r));return ((ia<0?99:ia)-(ib<0?99:ib))||(TR[TYPE(a.kind)]-TR[TYPE(b.kind)])||(a.r==='p'&&b.r==='p'?((+(/^Р(\d+)/.exec(a.label||'')||[0,99])[1])-(+(/^Р(\d+)/.exec(b.label||'')||[0,99])[1]))||((a.kind==='Творчий')-(b.kind==='Творчий')):0)});
  const groups=[],GI={};
  for(const r of rs){
    const t=TYPE(r.kind),w=r.who==='t'?'t':'s';
    const solo=(t==='slides'&&/^(Острів|Сторінка|Зала) \d+ · /.test(r.label||''))||(t==='proj'&&r.r==='p');
    const key=[r.r,r.t,strip(r.title),t,w,solo?r.label:''].join('|');
    if(!(key in GI)){GI[key]=groups.length;groups.push({t,w,r0:r,items:[]})}
    groups[GI[key]].items.push(r);
  }
  for(const g of groups){
    const {t,w,r0}=g;if(t!=='game'){cnt[t]=(cnt[t]||0)+1;kc[k]=(kc[k]||0)+1}
    const sm=t==='slides'&&g.items.length===1&&/^((?:Острів|Сторінка|Зала) \d+) · (.+)$/.exec(strip(r0.label||''));
    const pm=t==='proj'&&r0.r==='p'&&g.items.length===1&&(/^(Р\d+)(?: ([^:]+))?: (.+)$/.exec(strip(r0.label||''))||[null,'',r0.kind,strip(r0.label||'')]);
    const sec=secName(k,r0.r),tt=sm?sm[2]:pm?pm[3]:strip(r0.title);
    const topic=r0.t&&!/^(Середовище|Проєкт|Підсумок)$/.test(r0.t)&&r0.t!==r0.kind?`${strip(r0.t)} · `:'';
    const kinds=[...new Set(g.items.map(x=>x.kind))],kd=kinds.length===1?kinds[0]:(t==='ex'?'Уроки':TN[t][1]);
    const L=g.items.map(r=>{const ext=/^https?:/.test(r.url),href=ext?r.url:'/'+r.url,code=U['/'+r.url]||'',lb=strip(r.label||r.kind);
      CAT.push(Object.assign({i:fnv(r.url),k,y:t,n:r.kind,ti:tt,l:lb,u:href,c:code,w,s:sec},r.st?{st:r.st}:{}));return {ext,href,code,lb,kind:r.kind}});
    if(t==='game'){if(gAt<0)gAt=sb.length;continue} // картки ігор — нижче, з tools/ihry.js
    const q=(tt+' '+kd+' '+sec+' '+L.map(x=>x.lb+' '+x.code+' '+x.kind).join(' ')).toLowerCase();
    const top=`<span class="top"><span class="kd">${TN[t][0]} ${esc(kd)}</span>${w==='t'?'<span class="tch">вчителю</span>':''}${g.items.some(x=>x.st==='beta')?'<span class="beta" title="Бета: уже працює, але ще доробляється. Помітили помилку — напишіть через «Відгук».">🧪 бета</span>':''}${L.length===1&&L[0].code?`<span class="kc">${L[0].code}</span>`:''}</span>`;
    const foot=pm?`<small>${esc([pm[1],strip(r0.title)].filter(Boolean).join(' · '))}</small>`:sm?`<small>${esc(sm[1])} · ${esc(strip(r0.title))}</small>`:sec||topic?`<small>${esc(topic)}${esc(sec)}</small>`:'';
    const UA=uat(g.items.map(x=>UM.um({u:/^https?:/.test(x.url)?x.url:'/'+x.url,y:t,n:x.kind,ti:tt,l:strip(x.label||x.kind)})));
    if(L.length===1){const x=L[0];
      const f=t==='ex'?FMT(x.lb):'';const lbh=pm?`<span class="lb">${esc(r0.kind==='Творчий'?'Творчий практикум':r0.kind==='Практична'?'Практична робота':r0.kind)}${pm[2]&&r0.kind!=='QR'?' · '+esc(pm[2]):''}</span>`:sm?`<span class="lb">${/gamma/i.test(x.href)?'Gamma':'Canva'}-презентація</span>`:f?`<span class="fmt">${FI(f)} ${esc(f)}</span>`:`<span class="lb">${esc(x.lb)}</span>`;
      const tl=t==='proj'?TOOL(strip(r0.label||''),strip(r0.story||''),r0.kind,r0.r==='p'):null;
      const ei=t==='env'?ENVI(tt):tl?[tl[0],tl[2]]:null;
      sb+=`<a class="c t-${t}${tl?' tw':''}"${tl?` data-tl="${r0.kind==='Проєкт'?'проєкт':r0.kind==='Творчий'?'творчий практикум':'практична'}"`:''}${ei?` style="--tc:${ei[1]}"`:''} href="${esc(x.href)}"${x.ext?' target="_blank" rel="noopener"':''} data-t="${t}" data-w="${w}"${UA} data-q="${esc(q)}"><i class="wm" aria-hidden="true">${ei?ei[0]:TN[t][0]}</i>${(ei?top.replace(TN[t][0],'<span class="ei">'+ei[0]+'</span>'):top)}<b>${esc(tt)}</b>${tl?`<span class="tool">Виконується: <b>${esc(tl[1])}</b></span>`:''}${lbh}${foot}<span class="cta">${CTA[t]}</span></a>`;}
    else{
      const ej=t==='env'?ENVI(tt):null;
      sb+=`<div class="c multi t-${t}"${ej?` style="--tc:${ej[1]}"`:''} data-t="${t}" data-w="${w}"${UA} data-q="${esc(q)}"><i class="wm" aria-hidden="true">${ej?ej[0]:TN[t][0]}</i>${ej?top.replace(TN.env[0],'<span class="ei">'+ej[0]+'</span>'):top}<b>${esc(tt)}</b><span class="sets">${(()=>{const one=x=>`<a href="${esc(x.href)}"${x.ext?' target="_blank" rel="noopener"':''}><span>${esc(kinds.length>1&&!x.lb.includes(x.kind)?x.kind+': '+x.lb:x.lb)}</span>${x.code?`<span class="kc">${x.code}</span>`:''}</a>`;return L.length>7?L.slice(0,5).map(one).join('')+`<details class="more"><summary>Показати ще ${L.length-5} ▾</summary><span class="sets">${L.slice(5).map(one).join('')}</span></details>`:L.map(one).join('')})()}</span>${foot}</div>`;}
  }
  SB.push({k,sb,gAt:gAt<0?sb.length:gAt});
}
/* ---- ігри: одна картка на гру ---- */
const GAMES=IH.games(CAT.filter((x,i)=>CAT.findIndex(y=>y.i===x.i)===i));
const R0='/home/claude/infohab/',has=p=>fs.existsSync(R0+p);
for(const g of GAMES){g.img=g.p&&has(`media/ihry/${g.p}.webp`)?`/media/ihry/${g.p}.webp`:'';g.mp4=[`media/ihry/${g.p}.mp4`,`media/demo/${g.v}.mp4`].filter(p=>g.p&&has(p)).map(p=>'/'+p)[0]||''}
const gimg=g=>g.img?`<img src="${g.img}" width="640" height="360" loading="lazy" decoding="async" alt="${esc(g.ti)}: знімок гри">`:`<i class="gno" aria-hidden="true">${g.e}</i>`;
const beta=g=>g.beta?'<span class="beta" title="Бета: уже працює, але ще доробляється. Помітили помилку — напишіть через «Відгук».">🧪 бета</span>':'';
const gq=(g,k)=>[g.ti,g.d,g.kl,'гра',...g.V.filter(v=>!k||v.k.includes(k)).map(v=>v.t+' '+v.l+' '+v.c)].join(' ').toLowerCase();
/* картка в класі: знімок, назва, речення, «Грати». data-g — ключ для вибору розділу */
const gcard=(g,k)=>{const V=g.V.filter(v=>!v.st&&v.k.includes(k)),w=V.some(v=>v.w==='s')?'s':'t';
  return `<div class="c t-game gp" style="--tc:${g.c}" data-g="${g.id}" data-t="game" data-w="${w}"${uat([UM.game(g)])} data-q="${esc(gq(g,k))}"><a class="gi" href="${esc(V[0].u)}" tabindex="-1" aria-hidden="true">${gimg(g)}</a><b>${esc(g.ti)}</b>${beta(g)}<span class="lb">${esc(g.d)}</span><span class="hit"></span><a class="cta" href="${esc(V[0].u)}" aria-label="Грати: ${esc(g.ti)}">▶ Грати</a></div>`};
for(const {k,sb,gAt} of SB){const L=GAMES.filter(g=>g.k.includes(k)&&!(g.k.includes(12)&&k!==12)&&g.V.some(v=>!v.st&&v.k.includes(k)));kc[k]=(kc[k]||0)+L.length;
  body+=`<section data-k="${k}" style="--cc:${CC[k]}"><h2>${CN[k]}</h2><div class="grid">${sb.slice(0,gAt)}${L.map(g=>gcard(g,k)).join('')}${sb.slice(gAt)}</div></section>`}
cnt.game=GAMES.length;
/* вкладка «Ігри»: полиці */
const EKB=`<style>.ekb{grid-column:1/-1;display:flex;align-items:center;gap:12px;min-height:56px;padding:10px 16px;border-radius:16px;background:#23264a;color:#fff!important;text-decoration:none;font:700 16px/1.35 Nunito,system-ui,sans-serif}.ekb i{font-style:normal;font-size:28px;line-height:1}.ekb span{flex:1}.ekb b{display:block;font-size:17px;color:#ffd43b}.ekb em{font-style:normal;font-weight:800;color:#ffd43b;white-space:nowrap}.ekb:hover,.ekb:focus-visible{outline:3px solid #ffd43b;outline-offset:2px}@media (max-width:560px){.ekb em{font-size:0}.ekb em:after{content:"→";font-size:24px}}.ekb{margin:0 0 18px}</style><a class="ekb" href="/ekspedytsiia/"><i aria-hidden="true">🧭</i><span><b>Експедиція тижня</b>Одна історія, 3–4 ігри й середовища, трофей у кінці. 3–9 клас</span><em>Вирушити →</em></a>`;
const shelves=IH.SHELF.map(([id,e,n,d])=>{const L=GAMES.filter(g=>g.sh===id);return L.length?`<div class="shelf" data-sh="${id}"><h2>${e} ${n}</h2><p>${d}</p><div class="gg">${L.map(g=>`<article class="gc" style="--tc:${g.c}" data-g="${g.id}"${uat([UM.game(g)])}>${g.mp4?`<button type="button" class="gv" data-v="${g.mp4}" aria-pressed="false" aria-label="Подивитися відео: ${esc(g.ti)}">${gimg(g)}<span class="pl" aria-hidden="true">▶ Відео</span></button>`:`<div class="gv">${gimg(g)}</div>`}<h3>${esc(g.ti)}</h3><p>${esc(g.d)}</p><small>${esc(g.kl)}${beta(g)}</small><span class="hit"></span><a class="go" href="${esc(g.V[0].u)}">▶ Грати</a></article>`).join('')}</div></div>`:''}).join('');
const IGJ=JSON.stringify(Object.fromEntries(GAMES.map(g=>[g.id,{t:g.ti,e:g.e,c:g.c,p:g.img,k:g.k,q:(g.ti+' '+g.d+' '+g.kl).toLowerCase(),V:g.V.map(v=>[v.k,v.t,v.l,v.u,v.c,v.st||0])}]))).replace(/</g,'\\u003c');
fs.writeFileSync('/home/claude/infohab/site/stats.json',JSON.stringify(cnt));
const total=Object.values(kc).reduce((a,b)=>a+b,0);
const kChips=`<button data-k="" aria-pressed="true">Усі класи</button>`+ORDER.filter(k=>kc[k]).map(k=>`<button data-k="${k}" aria-pressed="false" style="--cc:${CC[k]}">${CN[k]}</button>`).join('');
const tChips=`<button data-t="" aria-pressed="true">Усе</button>`+Object.keys(TN).filter(t=>cnt[t]).map(t=>`<button data-t="${t}" aria-pressed="false">${TN[t][0]} ${TN[t][1]} <i>${cnt[t]}</i></button>`).join('');
const html=`<!DOCTYPE html><html lang="uk"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Бібліотека інтерактивів з інформатики 2–11 клас — уроки, ігри, середовища | urokinfo</title>
<meta name="description" content="${new Set(CAT.map(x=>x.i)).size} інтерактивних матеріалів з інформатики за підручниками Біос: уроки з вправами, ігри на великий екран, середовища (таблиці, документи, Git, пошта), проєкти й презентації. Фільтри за класом і типом, коди для швидкого входу.">
<link rel="canonical" href="https://urokinfo.com.ua/vse/"><link rel="icon" href="/favicon.svg" type="image/svg+xml">
<meta property="og:title" content="Бібліотека інтерактивів з інформатики 2–11 клас"><meta property="og:locale" content="uk_UA"><meta property="og:url" content="https://urokinfo.com.ua/vse/">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Unbounded:wght@700;800&family=Nunito:wght@400;600;700;800&display=swap" rel="stylesheet">
<script type="application/ld+json">${JSON.stringify({"@context":"https://schema.org","@type":"CollectionPage","name":"Бібліотека інтерактивів з інформатики","url":"https://urokinfo.com.ua/vse/","inLanguage":"uk","about":"Інформатика 2–11 клас","numberOfItems":new Set(CAT.map(x=>x.i)).size})}</script>
<style>
:root{--bg:#f6f7fb;--s:#fff;--ink:#1b1e28;--mut:#5c6375;--line:#e3e6ee;--acc:#c2255c}
@media (prefers-color-scheme:dark){:root{--bg:#12141b;--s:#1b1e28;--ink:#eef0f5;--mut:#a3a9b8;--line:#2c3040;--acc:#f06595}}
*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--ink);font:16px/1.45 Nunito,system-ui,sans-serif}
.hd{max-width:1200px;margin:0 auto;padding:20px 14px 4px}h1{font:800 clamp(22px,4.5vw,32px)/1.15 Unbounded,sans-serif;margin:0 0 6px}.hd p{margin:0;color:var(--mut);max-width:780px}
.fl{position:sticky;top:51px;z-index:5;background:var(--bg);border-bottom:1px solid var(--line)}
.fl>div{max-width:1200px;margin:0 auto;padding:8px 14px;display:grid;gap:6px}
.row{display:flex;gap:6px;overflow-x:auto;scrollbar-width:thin;padding-bottom:2px}
.row button{flex:none;border:1px solid var(--line);background:var(--s);color:var(--ink);border-radius:999px;padding:6px 12px;font:700 14px Nunito,sans-serif;cursor:pointer}
.row button i{font-style:normal;color:var(--mut);font-weight:700}
.row button[aria-pressed=true]{background:var(--ink);border-color:var(--ink);color:var(--bg)}.row button[style][aria-pressed=true]{background:var(--cc);border-color:var(--cc);color:#fff}.row button[aria-pressed=true] i{color:#ffffffcc}
.sr{display:flex;gap:8px;align-items:center;flex-wrap:wrap}
.sr input{flex:1;min-width:180px;padding:8px 12px;border-radius:12px;border:1px solid var(--line);background:var(--s);color:var(--ink);font:15px Nunito,sans-serif}
.sr label{font-weight:700;font-size:14px;color:var(--mut);display:flex;gap:6px;align-items:center}.sr select{font:700 14px Nunito,sans-serif;padding:6px 8px;border-radius:10px;border:1px solid var(--line);background:var(--s);color:var(--ink)}
#uB{display:none;min-height:40px;border:1px solid var(--line);background:var(--s);color:var(--ink);border-radius:10px;padding:6px 12px;font:700 15px Nunito,sans-serif;cursor:pointer}#uB.on{border-color:var(--ink);box-shadow:inset 0 0 0 1px var(--ink)}
.fu{display:flex;gap:6px 14px;flex-wrap:wrap;align-items:center}.fu label{display:flex;gap:6px;align-items:center;font-weight:700;font-size:14px;color:var(--mut)}.fu select{font:700 14px Nunito,sans-serif;padding:6px 8px;border-radius:10px;border:1px solid var(--line);background:var(--s);color:var(--ink)}.fu select.on{border-color:var(--ink);box-shadow:inset 0 0 0 1px var(--ink)}#uX{border:0;background:none;color:var(--ink);font:800 14px Nunito,sans-serif;text-decoration:underline;cursor:pointer;min-height:32px}#uX[hidden],#uL[hidden]{display:none}#uL{font:800 15px/1.3 Nunito,sans-serif;color:var(--acc);padding:8px 0}html.uo #gv>.ekb{display:none}
.um{display:none}html.uo .um{display:block;font-size:14.5px;font-weight:700;color:var(--ink);line-height:1.35}
@media (max-width:760px){#uB{display:inline-block}.fu{display:none}.fu.on{display:grid;grid-template-columns:1fr 1fr;gap:8px}.fu label{display:grid;gap:3px}.fu select{width:100%;min-height:44px;font-size:16px}#uX{min-height:44px}.fl:has(.fu.on){position:static}}
#n{font-weight:800;color:var(--mut);font-size:14px}
main{max-width:1200px;margin:0 auto;padding:6px 14px 40px}
section h2{font:800 20px Unbounded,sans-serif;color:var(--cc);margin:22px 0 10px}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:10px}
.c{display:flex;flex-direction:column;gap:3px;background:var(--s);border:1px solid var(--line);border-top:4px solid var(--cc);border-radius:14px;padding:10px 12px;color:var(--ink);text-decoration:none;min-height:110px}
.c:hover,.c:focus-visible{border-color:var(--cc);box-shadow:0 4px 14px #0000000f}
.c .top{display:flex;gap:6px;align-items:center;font-size:14px;font-weight:800;color:var(--mut)}.c .kd{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.c .kc{font:700 14px ui-monospace,Menlo,monospace;padding:1px 7px;border-radius:7px;background:color-mix(in srgb,var(--cc) 14%,transparent);color:var(--cc)}
.c .tch{padding:1px 7px;border-radius:7px;background:#ffb02033;color:inherit}
.c .beta{font:800 12.5px var(--f-body,Nunito,sans-serif);padding:2px 8px;border-radius:999px;background:color-mix(in srgb,#f08c00 16%,var(--surface,#fff));color:var(--ink);border:1px dashed #f08c00}.c b{font-size:15.5px;line-height:1.25}.c .sets{display:grid;gap:5px;margin:4px 0 2px}.c .sets a{display:flex;justify-content:space-between;align-items:center;gap:8px;padding:6px 9px;border:1px solid var(--line);border-radius:10px;color:var(--ink);text-decoration:none;font-size:14px;font-weight:700}.c .sets a:hover{border-color:var(--cc)}.c.multi:hover{box-shadow:none}.c .lb{font-size:14px;color:var(--mut)}.c small{margin-top:auto;font-size:14px;color:var(--mut)}
.c{position:relative;overflow:hidden}.c>*{position:relative}.c .wm{position:absolute;right:-6px;bottom:-14px;font-style:normal;font-size:78px;line-height:1;opacity:.09;pointer-events:none;transform:rotate(-12deg)}
.c .cta{font:800 14px Nunito,sans-serif;color:var(--tc,var(--cc));margin-top:4px}.c.multi .cta{display:none}
.c .fmt{align-self:flex-start;font-size:14px;font-weight:800;padding:2px 9px;border-radius:999px;background:color-mix(in srgb,var(--cc) 12%,transparent);color:var(--cc)}
.c.t-ex{border-top-width:4px}
.c.t-game{--tc:#e8590c;border:0;border-top:0;background:linear-gradient(140deg,color-mix(in srgb,var(--tc) 16%,var(--s)),color-mix(in srgb,var(--cc) 14%,var(--s)));box-shadow:inset 0 0 0 2px color-mix(in srgb,var(--tc) 35%,transparent)}
.c.t-game .wm{opacity:.22;font-size:92px}.c.t-game .cta{align-self:flex-start;background:var(--tc);color:#fff;border-radius:999px;padding:4px 12px}
.c.t-env{border:2px solid var(--tc);border-radius:12px;padding-top:30px;background:linear-gradient(var(--tc) 0 22px,var(--s) 22px)}
.c.t-env::before{content:"● ● ●";position:absolute;top:3px;left:10px;font-size:10px;letter-spacing:2px;color:#ffffffd0}.c.t-env::after{content:"тренажер";position:absolute;top:3px;right:10px;font:800 10px ui-monospace,Menlo,monospace;color:#ffffffd0;letter-spacing:.08em}.c.t-env .kd{color:var(--tc)}
.c.t-env .sets a{font-family:ui-monospace,Menlo,monospace;font-size:14px}
.c .tool{display:inline-block;align-self:flex-start;font-size:14px;color:var(--ink);background:color-mix(in srgb,var(--tc,var(--cc)) 12%,transparent);border-radius:8px;padding:3px 8px;margin:2px 0}.c .tool b{font-size:14px;color:var(--tc,var(--cc))}
.c details.more summary{cursor:pointer;font-weight:800;font-size:14px;color:var(--cc);padding:6px 2px;list-style:none}.c details.more summary::-webkit-details-marker{display:none}.c details.more[open] summary{margin-bottom:5px}
.c.t-proj{--tc:#1971c2;border:2px dashed color-mix(in srgb,var(--tc) 55%,var(--line));border-top:2px dashed color-mix(in srgb,var(--tc) 55%,var(--line));background:repeating-linear-gradient(0deg,transparent 0 19px,color-mix(in srgb,var(--tc) 7%,transparent) 19px 20px),repeating-linear-gradient(90deg,transparent 0 19px,color-mix(in srgb,var(--tc) 7%,transparent) 19px 20px),var(--s)}
.c.t-proj .kd::after{content:" · окрема оцінка";font-weight:700}.c.t-proj .kd{color:var(--tc)}
.c.t-proj.tw{border:2px solid var(--tc);border-radius:12px;padding-top:30px;background:linear-gradient(var(--tc) 0 22px,var(--s) 22px)}
.c.t-proj.tw::before{content:"● ● ●";position:absolute;top:3px;left:10px;font-size:10px;letter-spacing:2px;color:#ffffffd0}
.c.t-proj.tw::after{content:attr(data-tl);position:absolute;top:3px;right:10px;font:800 10px ui-monospace,Menlo,monospace;color:#ffffffd0;letter-spacing:.08em}
.c.t-proj.tw .wm{opacity:.28;font-size:84px}
.c.t-slides{min-height:auto;border-top-width:2px;background:color-mix(in srgb,var(--s) 70%,var(--bg))}.c.t-slides b{font-size:14.5px}.c.t-slides .wm{font-size:56px}
@media (prefers-color-scheme:dark){.c .wm{opacity:.14}.c.t-env::before,.c.t-env::after{color:#0b1a10}}
.c.t-env{--tc:#2b8a3e}.c.t-env .wm{opacity:.28;font-size:84px}.c .ei{display:inline-grid;place-items:center;width:26px;height:26px;border-radius:8px;background:color-mix(in srgb,var(--tc) 18%,transparent);font-size:16px;margin-right:2px;vertical-align:middle}
:root{--dk:#000}@media (prefers-color-scheme:dark){:root{--dk:#fff}}
section h2{color:color-mix(in srgb,var(--cc) 72%,var(--dk))!important}.c .cta{color:color-mix(in srgb,var(--tc,var(--cc)) 72%,var(--dk))}.c.t-game .cta{background:color-mix(in srgb,var(--tc) 80%,#000);color:#fff}
.c .kc,.c .fmt,.c .kd{color:color-mix(in srgb,var(--tc,var(--cc)) 70%,var(--dk))}.c.t-env .kd{color:color-mix(in srgb,var(--tc) 70%,var(--dk))}
@media (prefers-color-scheme:dark){.c .kc,.c .fmt,.c .kd,.c .cta,section h2{color:color-mix(in srgb,var(--tc,var(--cc)) 45%,#fff)!important}.c.t-game .cta{color:#fff!important}}
.hide,.cut{display:none!important}.pk{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,190px),1fr));gap:10px;margin:14px 0}.pk h2{grid-column:1/-1;margin:0;color:var(--ink)!important;font:800 20px Unbounded,sans-serif}.pk button{min-height:84px;border:2px solid var(--cc,var(--line));border-bottom-width:6px;border-radius:18px;background:color-mix(in srgb,var(--cc,#888) 10%,var(--s));color:var(--ink);font:800 19px/1.2 Unbounded,sans-serif;padding:8px;overflow-wrap:anywhere;cursor:pointer}.pk button small{display:block;font:700 14px Nunito,sans-serif;color:var(--mut);margin-top:4px}.pk .al{grid-column:1/-1;min-height:52px;font:800 16px Nunito,sans-serif}
.mr{display:block;margin:12px auto 0;min-height:50px;padding:10px 26px;border:2px solid var(--cc);border-radius:999px;background:var(--s);color:var(--ink);font:800 16px Nunito,sans-serif;cursor:pointer}
@media (max-width:560px){.pk{grid-template-columns:1fr 1fr}.pk button{font-size:16px}.hd p:last-child{display:none}.sr input{min-width:100%}.row button{min-height:40px}}
.bst{margin:0 0 18px;padding:14px;border-radius:18px;background:color-mix(in srgb,var(--acc) 9%,var(--s));border:1px solid color-mix(in srgb,var(--acc) 35%,var(--line))}.bst h2{margin:0 0 10px;font-size:19px}.bst p{margin:0 0 10px;font-size:16px;color:var(--mut)}.bst>div{display:grid;gap:10px;grid-template-columns:repeat(auto-fit,minmax(min(100%,260px),1fr))}.bst a{position:relative;display:flex;flex-direction:column;gap:3px;min-height:44px;padding:12px 14px;border-radius:14px;background:var(--s);border:1px solid var(--line);color:var(--ink);text-decoration:none}.bst a:hover,.bst a:focus-visible{border-color:var(--acc);outline:2px solid var(--acc);outline-offset:1px}.bst small{font-size:14px;font-weight:700;color:var(--mut);padding-right:60px}.bst b{font-size:18px;line-height:1.25}.bst span{font-size:15px;line-height:1.35;color:var(--mut)}.bst .kc{position:absolute;top:10px;right:10px;font:700 14px ui-monospace,Menlo,monospace;font-style:normal;padding:2px 8px;border-radius:7px;background:color-mix(in srgb,var(--acc) 14%,transparent);color:var(--ink)}
.hide{display:none!important}.empty{padding:30px;text-align:center;color:var(--mut)}
/* ---- ігри: картка зі знімком і вкладка «Ігри» (html.gm) ---- */
.c.gp{padding:0 0 12px;gap:6px;border-radius:16px;box-shadow:inset 0 0 0 2px color-mix(in srgb,var(--tc) 40%,transparent)}.c.gp>:not(.gi){margin-left:12px;margin-right:12px}.c.gp .gi{display:block;aspect-ratio:16/9;background:color-mix(in srgb,var(--tc) 22%,var(--s))}.c.gp b{font-size:17px}.c.gp .lb{color:var(--ink);font-size:15px}.c.gp .cta{margin-top:auto;padding:8px 16px;font-size:15px;text-decoration:none}.c.gp .beta{align-self:flex-start}
.gi img,.gv img,.gv video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block}.gi{position:relative;overflow:hidden}.gi .gno,.gv .gno{position:absolute;inset:0;display:grid;place-items:center;font-style:normal;font-size:64px}
.hit{display:grid;gap:5px}.hit:empty{display:none}.hit a{display:flex;justify-content:space-between;align-items:center;gap:8px;min-height:44px;padding:7px 10px;border:2px solid color-mix(in srgb,var(--tc) 45%,var(--line));border-radius:11px;background:var(--s);color:var(--ink);text-decoration:none;font-weight:700;font-size:15px;line-height:1.25}.hit .kc,.gr .kc{font:700 14px ui-monospace,Menlo,monospace;color:var(--mut)!important;background:none;padding:0;white-space:nowrap}
#gv,.h-g{display:none}html.gm #gv{display:block}html.gm .h-g{display:block}html.gm .h-l,html.gm #ft,html.gm .sr label,html.gm main>section,html.gm #pk,html.gm #fk [data-k="0"],html.gm #fk [data-k="1"]{display:none!important}
p.h-g{font:800 clamp(24px,5vw,34px)/1.15 Unbounded,sans-serif;color:var(--ink)!important}
.shelf{margin:22px 0 0}.shelf h2{font:800 clamp(19px,2.6vw,24px)/1.2 Unbounded,sans-serif;margin:0 0 2px}.shelf>p{margin:0 0 10px;color:var(--mut)}
.gg{display:grid;grid-template-columns:repeat(auto-fill,minmax(270px,1fr));gap:14px}
.gc{display:flex;flex-direction:column;gap:6px;background:var(--s);border:2px solid color-mix(in srgb,var(--tc) 55%,var(--line));border-radius:18px;padding:0 14px 14px;overflow:hidden}.gc h3{margin:4px 0 0;font:800 18px/1.2 Unbounded,sans-serif}.gc p{margin:0;font-size:16px;line-height:1.35}.gc small{font-size:15px;font-weight:800;color:color-mix(in srgb,var(--tc) 72%,var(--dk));display:flex;gap:8px;align-items:center;flex-wrap:wrap}.gc .beta{font:800 12.5px Nunito,sans-serif;padding:2px 8px;border-radius:999px;border:1px dashed #f08c00;color:var(--ink)}
.gv{position:relative;display:block;width:calc(100% + 28px);margin:0 -14px 2px;padding:0;border:0;aspect-ratio:16/9;background:color-mix(in srgb,var(--tc) 22%,var(--s));overflow:hidden}button.gv{cursor:pointer}.gv .pl{position:absolute;left:10px;bottom:10px;padding:7px 13px;border-radius:999px;background:#101420d9;color:#fff;font:800 14px/1.2 Nunito,sans-serif}.gv.on .pl{opacity:0}.gv:focus-visible{outline:4px solid var(--tc);outline-offset:-4px}
.gc .go{display:block;text-align:center;margin-top:auto;padding:12px;border-radius:14px;background:color-mix(in srgb,var(--tc) 84%,#000);color:#fff;font-weight:800;font-size:18px;text-decoration:none}.gc .go:hover{filter:brightness(1.12)}
#gl{display:flex;gap:14px;align-items:center;margin:14px 0 0;padding:10px 14px 10px 10px;border-radius:18px;background:var(--s);border:2px solid var(--tc);color:var(--ink);text-decoration:none}#gl.hide{display:none}#gl .gi{flex:none;width:124px;aspect-ratio:16/9;border-radius:10px;background:color-mix(in srgb,var(--tc) 22%,var(--s))}#gl .gi .gno{font-size:34px}#gl>span:nth-child(2){flex:1;min-width:0}#gl small{display:block;font-weight:800;color:var(--mut);font-size:14px}#gl b{font:800 17px/1.2 Unbounded,sans-serif}#gl i.n{font-style:normal;flex:none;padding:10px 16px;border-radius:12px;background:color-mix(in srgb,var(--tc) 84%,#000);color:#fff;font-weight:800}
.gall{margin:26px 0 0;text-align:center}.gall a{color:var(--ink);font-weight:800}
#gd{width:min(560px,calc(100vw - 24px));max-height:min(86vh,720px);padding:0;border:0;border-radius:22px;background:var(--s);color:var(--ink);box-shadow:0 24px 80px #0008}#gd::backdrop{background:#0b0e18a6}#gd .in{padding:16px 16px 18px;overflow:auto;max-height:inherit}#gd .dh{display:flex;gap:10px;align-items:flex-start}#gd h2{flex:1;margin:4px 0 0;font:800 21px/1.2 Unbounded,sans-serif}#gd .x{flex:none;width:44px;height:44px;border:0;border-radius:12px;background:var(--bg);color:var(--ink);font-size:20px;cursor:pointer}#gd p{margin:4px 0 12px;font-weight:700;color:var(--mut)}
.gk{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:10px}.gk>*{display:flex;flex-direction:column;align-items:flex-start;text-align:left;gap:3px;min-height:64px;padding:12px 14px;border:2px solid var(--cc);border-bottom-width:5px;border-radius:16px;background:color-mix(in srgb,var(--cc) 10%,var(--s));color:var(--ink);text-decoration:none;font:400 15px/1.3 Nunito,sans-serif;cursor:pointer}.gk b{font:800 18px/1.2 Unbounded,sans-serif}.gk small{font-size:14px;color:var(--mut)}
.gr{display:flex;justify-content:space-between;align-items:center;gap:10px;min-height:52px;margin:0 0 8px;padding:9px 14px;border:2px solid color-mix(in srgb,var(--tc) 45%,var(--line));border-radius:14px;color:var(--ink);text-decoration:none;line-height:1.3}.gr b,.gr small{display:block}.gr small{color:var(--mut);font-size:14px}.gr:hover,.gk>*:hover{border-color:var(--tc);background:color-mix(in srgb,var(--tc) 12%,var(--s))}.gbk{min-height:44px;border:0;background:none;color:var(--ink);font:800 15px Nunito,sans-serif;cursor:pointer;padding:6px 0}
@media (max-width:560px){html.gm .sr{flex-wrap:nowrap}html.gm .sr input{min-width:0}html.gm #n{white-space:nowrap}
.gg{grid-template-columns:1fr 1fr;gap:10px}.gc{padding:0 10px 10px;border-radius:15px}.gc h3{font:800 16px/1.2 Nunito,sans-serif}.gc>p{display:none}.gc small{font-size:14px}.gv{width:calc(100% + 20px);margin:0 -10px 0}.gv .pl{left:6px;bottom:6px;padding:7px 10px;font-size:13px}.gc .go{padding:11px 6px;font-size:16px;border-radius:12px}.gc:has(.hit a){grid-column:1/-1}
.gk{grid-template-columns:1fr 1fr}#gl{flex-wrap:wrap;gap:8px 12px}#gl .gi{width:92px}#gl i.n{flex:1 0 100%;text-align:center;padding:10px 12px}}
@media (prefers-color-scheme:dark){.gc small{color:color-mix(in srgb,var(--tc) 45%,#fff)}}
</style><script>if(/[?&]t=game(&|$)/.test(location.search))document.documentElement.classList.add("gm")</script></head><body>
<div class="hd"><h1 class="h-l">Бібліотека інтерактивів</h1><p class="h-g" role="heading" aria-level="1">Ігри</p><p class="h-l" style="margin:0 0 6px"><a href="/konstruktor/" style="color:var(--acc);font-weight:800">🧩 Зібрати свій урок з цих блоків →</a></p><p class="h-l">Усі уроки, ігри, середовища й проєкти з інформатики 2–11 клас за підручниками Біос. Обери клас і тип або напиши тему звичайними словами. Картка — це одна тема чи гра; у ній буває кілька матеріалів, наприклад урок і тренажер. Число на картці — код, за яким матеріал відкриють учні.</p></div>
<div class="fl"><div>
 <div class="row" id="fk" aria-label="Клас">${kChips}</div>
 <div class="row" id="ft" aria-label="Тип">${tChips}</div>
 <div class="sr"><input type="search" id="q" placeholder="Пошук: тема, слово або код…" aria-label="Пошук"><label>Для кого <select id="w"><option value="s">учням</option><option value="t">вчителю</option><option value="">усе</option></select></label><button type="button" id="uB" aria-expanded="false" aria-controls="fu">Умови уроку</button><span id="n"></span></div>
 <div class="fu" id="fu" role="group" aria-label="Умови уроку"><label>Час <select data-u="h"><option value="">будь-який</option><option value="5">до 5 хв</option><option value="10">до 10 хв</option><option value="15">до 15 хв</option><option value="25">до 25 хв</option><option value="40">увесь урок</option></select></label><label>Робота <select data-u="r"><option value="">будь-яка</option><option value="s">кожен сам</option><option value="p">у парі</option><option value="t">команди, весь клас</option></select></label><label>Пристрій <select data-u="d"><option value="">будь-який</option><option value="f">телефон</option><option value="k">комп'ютер</option><option value="e">великий екран</option></select></label><label>Оцінка <select data-u="o"><option value="">байдуже</option><option value="1">з оцінкою</option><option value="0">без оцінки</option></select></label><button type="button" id="uX" hidden>Скинути</button><a id="uL" href="/provesty/" hidden>Готові плани на 40–45 хв →</a></div>
</div></div>
<main><div class="bst hide" id="bst" aria-live="polite"></div><div class="pk hide" id="pk"></div><div id="gv"><a id="gl" class="hide" href="#"></a>${EKB}${shelves}<p class="gall"><a href="/vse/?k=all">📚 Уроки, середовища й проєкти</a></p></div>${body}<p class="empty hide" id="none">Нічого не знайдено. Спробуй інше слово або зніми фільтр.</p></main>
<dialog id="gd" aria-labelledby="gdT"><div class="in"></div></dialog>
<script>const IG=${IGJ};</script>
<script>
const $=s=>document.querySelector(s),cards=[...document.querySelectorAll('.c')],secs=[...document.querySelectorAll('section')];
const st={k:'',t:'',w:'s',q:'',h:'',r:'',d:'',o:''},UK=['h','r','d','o'],LS={get(){try{return localStorage.getItem('vse-k')}catch(e){}},set(v){try{localStorage.setItem('vse-k',v)}catch(e){}}};let all=0,LIM={};const TT=document.title;
try{const p=new URLSearchParams(location.search);['k','t','w','q',...UK].forEach(x=>{if(p.has(x))st[x]=p.get(x)});if(st.t==='slides'&&!p.has('w'))st.w=''}catch(e){}
if(st.k==='all'){st.k='';all=1}else if(!st.k&&!st.q){const v=LS.get();if(v==='all')all=1;else if(v&&secs.some(s=>s.dataset.k===v))st.k=v}
/* пошук звичайною фразою: «безпека 6 клас», «Ворд», «створення сайтів». Клас із запиту важить більше за обраний угорі;
   збіг рахуємо від початку слова («ші» не знаходить «більші»), решту добирає site/pomichnyk.js за змістом */
const low=s=>s.toLowerCase().replace(/[’\`ʼ]/g,"'"),KR=/(^|[^\\d])(1[01]|[1-9])(\\s*[-–]?\\s*(го|му|й|ий))?\\s*клас\\S*|клас[іиу]?\\s*(1[01]|[1-9])(?!\\d)/g;
let DB=null,rows=null;
function need(){if(DB===null&&window.POM){DB=0;Promise.all(['catalog','codes','ktp_authors'].map(f=>fetch('/site/'+f+'.json').then(r=>r.json()))).then(a=>{DB={catalog:a[0],codes:a[1],authors:a[2]};if(st.q.trim())ap()}).catch(()=>{DB=null})}}
function find(raw){const q=low(raw.trim()),P=window.POM,kq=P&&/клас/.test(q)?P.klas(q):0,k=kq?String(kq===11?10:kq):'',cod=/^\\d+$/.test(q),t=k?q.replace(KR,' ').replace(/[\\s,.;:]+$/,'').trim():q,
  re=t&&new RegExp("(^|[^a-zа-яіїєґ0-9'])"+t.replace(/[.*+?^\${}()|[\\]\\\\]/g,'\\\\$&')+(t.length<3&&!cod?"(?![a-zа-яіїєґ'])":'')),lit=s=>!t||re.test(low(s)),N=new Map(),add=new Set();
  if(q&&P&&!cod&&t.length>1&&P.keys(t).length){rows=rows||cards.map(c=>({title:(c.querySelector('b')||c).textContent,text:c.dataset.q}));const L=cards.map((c,i)=>i).filter(i=>!k||cards[i].closest('section').dataset.k===k),R=P.rank(t,L.map(i=>rows[i])).filter(x=>x.c>=.6);R.slice(0,60).forEach(x=>{if(x.s>=R[0].s*.45)N.set(cards[L[x.i]],x.s)})}
  return{q,t,cod,lit,near:N,k:k&&secs.some(s=>s.dataset.k===k)?k:st.k,add,ok:c=>lit(c.dataset.q)||N.has(c)||add.size>0&&[...c.querySelectorAll('a')].concat(c).some(a=>add.has(a.getAttribute('href')))}}
/* «Найкраще підходить»: до трьох матеріалів, що проходять крізь обрані фільтри */
/* зимові свята: блок із головної прибрано 1.01.2027, матеріали лишаються в пошуку */
const SVY=[{u:'/seredovyshcha/multstudiia/?set=ny',kl:'3 клас',kind:'Середовище',title:'Новорічний мультик',about:'МультСтудія 3D: Сніговик, Ялинка, Миколай'},{u:'/barvynka/?set=r3',kl:'2 клас',kind:'Середовище',title:'Чарівна листівка',about:'Барвинка: пензлі, фігури й текст'},{u:'/rozmalovky/svyata/',kl:'Малюкам',kind:'Розмальовки',title:'Святкові розмальовки',about:'Новий рік, Різдво, Великдень'}];
function best(F){const b=$('#bst');let L=[],note='';if(F.q.length>1&&DB&&window.POM){const o=POM.ask(st.q+(F.k&&!/клас/.test(F.q)&&+F.k>1&&+F.k<11?' '+F.k+' клас':''),DB);note=o.note&&o.items.length&&/класу такої теми немає/.test(o.note)?o.note:'';
   L=o.items.filter(i=>{const x=DB.catalog.find(x=>x.u===i.u);return x&&!uOn()&&(!st.t||x.y===st.t)&&(!st.w||x.w===st.w)})}
 if(/новоріч|нов(ий|ого|им|ому)\s+р(ік|оку|оком|оці)|різдв|зимов\S* свят/.test(st.q.toLowerCase())&&!st.t)L=SVY.concat(L.filter(i=>!SVY.some(z=>z.u===i.u)));
 L.forEach(i=>F.add.add(i.u));b.classList.toggle('hide',!L.length);b.innerHTML=L.length?'<h2>Найкраще підходить</h2>'+(note?'<p>'+E(note)+'</p>':'')+'<div>'+L.map(i=>'<a href="'+E(i.u)+'"'+(/^https?:/.test(i.u)?' target="_blank" rel="noopener"':'')+'><small>'+E([i.kl,i.kind].filter(Boolean).join(' · '))+'</small><b>'+E(i.title)+'</b>'+(i.about&&i.about!==i.title?'<span>'+E(i.about)+'</span>':'')+(i.code?'<i class="kc">'+i.code+'</i>':'')+'</a>').join('')+'</div>':'';return L.length}
/* умови уроку: час — скільки хвилин є (коротше теж підходить), «увесь урок» — від 35 хв */
const uOn=()=>UK.some(x=>st[x]!==''),uOk=c=>{const a=c.dataset,h=+st.h;return(!h||(h===40?+a.x>=35:+a.h>0&&+a.h<=h))&&(!st.r||a.r.includes(st.r))&&(!st.d||a.d.includes(st.d))&&(st.o===''||a.o===st.o)};
const UR={s:'кожен сам',p:'у парі',t:'команди чи клас'},UD={f:'телефон',k:"комп'ютер",e:'великий екран'},uTx=a=>[+a.h?(a.h===a.x?a.h:a.h+'–'+a.x)+' хв':'',[...a.r].map(x=>UR[x]).join(' або '),[...a.d].map(x=>UD[x]).join(', '),+a.o?'з оцінкою':'без оцінки'].filter(Boolean).join(' · ');
function uUI(){const on=uOn(),n=UK.filter(x=>st[x]!=='').length;document.querySelectorAll('#fu select').forEach(s=>{s.value=st[s.dataset.u];s.classList.toggle('on',s.value!=='')});$('#uX').hidden=!on;$('#uL').hidden=st.h!=='40';$('#uB').textContent='Умови уроку'+(n?': '+n:'');$('#uB').classList.toggle('on',on);document.documentElement.classList.toggle('uo',on);
 if(on)document.querySelectorAll('.c:not(.hide):not(.cut),.gc:not(.hide)').forEach(c=>{if(c.querySelector('.um'))return;const e=document.createElement('span');e.className='um';e.textContent=uTx(c.dataset);const b=c.querySelector('b,h3');b&&b.after(e)})}
function ap(){const q=st.q.trim().toLowerCase(),gm=st.t==='game',F=find(st.q);if(q)need();let n=0;document.documentElement.classList.toggle('gm',gm);document.title=gm?'Ігри з інформатики на урок':TT;
 const bn=best(F);if(gm){n=apG(F.t||'',F);$('#none').classList.toggle('hide',n>0||bn>0)}else{
 cards.forEach(c=>{const s=c.closest('section').dataset.k;const ok=(!F.k||s===F.k)&&(!st.t||c.dataset.t===st.t)&&(!st.w||c.dataset.w===st.w)&&(!q||F.ok(c))&&uOk(c);c.classList.toggle('hide',!ok);if(ok){n++;if(c.dataset.g)gset(c,s,F.lit(c.dataset.q)||F.cod?q:'')}});
 const pick=!st.k&&!all&&!q;$('#pk').classList.toggle('hide',!pick);
 secs.forEach(s=>{const L=[...s.querySelectorAll('.c:not(.hide)')],m=LIM[s.dataset.k]||(q?12:st.k?12:4);s.classList.toggle('hide',pick||!L.length);L.forEach((c,i)=>c.classList.toggle('cut',i>=m));
  let b=s.querySelector('.mr');if(L.length>m){if(!b){b=document.createElement('button');b.type='button';b.className='mr';b.onclick=()=>{const v=[...s.querySelectorAll('.c:not(.hide)')],k=v.findIndex(c=>c.classList.contains('cut'));LIM[s.dataset.k]=k+24;ap();const f=v[k]&&(v[k].matches('a')?v[k]:v[k].querySelector('a'));f&&f.focus({preventScroll:true})};s.append(b)}b.textContent='Показати ще (залишилось '+(L.length-m)+')';b.hidden=false}else if(b)b.remove()});
 if(pick)$('#pk').innerHTML='<h2>Який клас?</h2>'+[...document.querySelectorAll('#fk button')].slice(1).map(b=>{const c=[...document.querySelectorAll('section[data-k="'+b.dataset.k+'"] .c:not(.hide)')].length;return c?'<button type="button" data-k="'+b.dataset.k+'" style="'+(b.getAttribute('style')||'')+'">'+b.textContent+'<small>матеріалів: '+c+'</small></button>':''}).join('')+'<button type="button" class="al" data-k="all">Показати всі класи разом</button>';
 $('#n').textContent=q||!pick?n+' '+pl(n,['картка','картки','карток']):'';$('#none').classList.toggle('hide',n>0||bn>0);PK=pick}
 window.NEMA&&NEMA(F.t||'',!!F.t&&!(n>0||bn>0),'бібліотека')
 document.querySelectorAll('#fk button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.k?b.dataset.k===F.k:!F.k&&(gm||!PK)));
 document.querySelectorAll('#ft button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.t===st.t));
 $('#w').value=st.w;$('#q').value!==st.q&&($('#q').value=st.q);
 const p=new URLSearchParams();if(st.k)p.set('k',st.k);else if(all)p.set('k','all');if(st.t)p.set('t',st.t);if(st.w!=='s')p.set('w',st.w);if(st.q)p.set('q',st.q);UK.forEach(x=>{if(st[x]!=='')p.set(x,st[x])});uUI();
 history.replaceState(null,'',location.pathname+(p+''?'?'+p:''))}
let PK=false;
/* ---- ігри: IG[id]={t назва,p знімок,k класи,V:[[класи],назва,опис,адреса,код,етап]} ---- */
const KN=${JSON.stringify(CN)},KC=${JSON.stringify(CC)},E=s=>String(s).replace(/[&<>"]/g,c=>'&#'+c.charCodeAt(0)+';'),pl=(n,a)=>{const m=n%10,h=n%100;return a[m===1&&h!==11?0:m>1&&m<5&&(h<10||h>20)?1:2]};
const gV=(id,k)=>IG[id].V.filter(v=>!v[5]&&(!k||v[0].includes(+k)));
const row=(v,c)=>'<a class="'+c+'" href="'+E(v[3])+'"><span><b>'+E(v[1])+'</b>'+(v[2]?'<small>'+E(v[2])+'</small>':'')+'</span>'+(v[4]?'<span class="kc">'+v[4]+'</span>':'')+'</a>';
/* кнопка «Грати» веде на варіант класу; якщо варіантів кілька — відкриває вибір; у пошуку показує знайдені етапи й розділи */
function gset(el,k,q){const g=IG[el.dataset.g],V=gV(el.dataset.g,k);el.querySelectorAll('a.go,a.cta,a.gi').forEach(a=>a.href=(V[0]||g.V[0])[3]);
 q=q&&low(q);const own=!q||low(g.q).includes(q),H=q?g.V.filter(v=>(!k||v[0].includes(+k))&&((v[1]+' '+v[2]+' '+v[4]).toLowerCase().includes(q))&&(!own||v[4]===q)).sort((a,b)=>(b[4]===q)-(a[4]===q)):[];
 el.querySelector('.hit').innerHTML=H.slice(0,4).map(v=>'<a href="'+E(v[3])+'"><span>'+(v[5]?E(v[2]+' · '):!k&&g.k.length>1&&v[0].length===1?KN[v[0][0]]+' · ':'')+E(v[1])+'</span>'+(v[4]?'<span class="kc">'+v[4]+'</span>':'')+'</a>').join('');return own||H.length>0}
function apG(q,F){let n=0;const K=F.k,ids=Object.keys(IG),hit=id=>!q||F.lit(IG[id].q+' '+IG[id].V.map(v=>v[1]+' '+v[2]+' '+v[4]).join(' ')),any=ids.some(hit),near=new Set();
 if(q&&!any&&window.POM&&!F.cod){const R=POM.rank(q,ids.map(id=>({title:IG[id].t,text:IG[id].q+' '+IG[id].V.map(v=>v[1]+' '+v[2]).join(' ')}))).filter(x=>x.c>=.6);R.forEach(x=>{if(x.s>=R[0].s*.45)near.add(ids[x.i])})}if(st.k&&!Object.values(IG).some(g=>g.k.includes(+st.k)))st.k='';
 document.querySelectorAll('.gc').forEach(c=>{const g=IG[c.dataset.g],ok=(!K||g.k.includes(+K))&&uOk(c)&&(near.size?near.has(c.dataset.g)&&gset(c,K,''):gset(c,K,q));c.classList.toggle('hide',!ok);if(ok)n++});
 document.querySelectorAll('.shelf').forEach(s=>s.classList.toggle('hide',!s.querySelector('.gc:not(.hide)')));last(q);
 $('#n').textContent=n+' '+pl(n,['гра','гри','ігор']);return n}
const B0=location.pathname.replace(/vse\\/.*$/,''),NU=u=>String(u||'').replace(B0==='/'?/^\\//:B0,'').replace(/^\\//,''),hist=()=>{try{return JSON.parse(localStorage.getItem('ui-hist')||'[]')}catch(e){return[]}};
function last(q){const a=$('#gl');let r=null;if(!q)for(const h of hist()){const u=NU(h.u),nh=u.split('#')[0];
  for(const id in IG){if(st.k&&!IG[id].k.includes(+st.k))continue;let v=IG[id].V.find(v=>NU(v[3])===u);if(!v&&nh===u)v=IG[id].V.find(v=>NU(v[3]).split('#')[0]===nh);if(!v&&/^a\\//.test(u))v=IG[id].V.find(v=>NU(v[3]).split(/[?#]/)[0]===nh.split('?')[0]);if(v){r=[id,v,u];break}}if(r)break}
 a.classList.toggle('hide',!r);if(!r)return;const g=IG[r[0]],v=r[1];a.href=B0+r[2];a.style.setProperty('--tc',g.c);
 a.innerHTML='<span class="gi">'+(g.p?'<img src="'+g.p+'" alt="">':'<i class="gno">'+g.e+'</i>')+'</span><span><small>Остання гра</small><b>'+E(g.t)+'</b><small>'+E(v[5]?v[2]+' · '+v[1]:v[0].length===1&&g.k.length>1?KN[v[0][0]]+(gV(r[0],v[0][0]).length>1?' · '+v[1]:''):gV(r[0]).length>1?v[1]:'')+'</small></span><i class="n">Продовжити</i>'}
const gd=$('#gd');
function openG(id,k){const g=IG[id],V=gV(id,k),all=gV(id),one=all.every(v=>v[0].join()===all[0][0].join()),x=gd.querySelector('.in');gd.style.setProperty('--tc',g.c);gd.dataset.g=id;
 const hd=(p)=>'<div class="dh"><h2 id="gdT">'+E(g.t)+'</h2><button type="button" class="x" aria-label="Закрити">✕</button></div><p>'+p+'</p>';
 if(k||one)x.innerHTML=hd((k&&!one?KN[k]+'. ':'')+(/^Розділ/.test(V[0][1])?'Який розділ?':'Що відкрити?'))+V.map(v=>row(v,'gr')).join('')+(k&&!one&&g.k.length>1?'<button type="button" class="gbk" data-bk>← Інший клас</button>':'');
 else{const by=g.k.map(c=>[c,gV(id,c)]),dif=new Set(by.map(b=>b[1][0][2]||b[1][0][1])).size>1;
  x.innerHTML=hd('Який клас?')+'<div class="gk">'+by.map(([c,L])=>{const s=' style="--cc:'+KC[c]+'"',n='<b>'+KN[c]+'</b>';return L.length===1?'<a href="'+E(L[0][3])+'"'+s+'>'+n+(dif?'<small>'+E(L[0][2]||L[0][1])+'</small>':'')+(L[0][4]?'<small>код '+L[0][4]+'</small>':'')+'</a>':'<button type="button" data-gk="'+c+'"'+s+'>'+n+'<small>'+L.length+' '+pl(L.length,/^Розділ/.test(L[0][1])?['розділ','розділи','розділів']:['варіант','варіанти','варіантів'])+'</small></button>'}).join('')+'</div>'}
 if(!gd.open)gd.showModal();x.scrollTop=0}
gd.onclick=e=>{if(e.target===gd||e.target.closest('.x'))return gd.close();const b=e.target.closest('[data-gk]');if(b)return openG(gd.dataset.g,b.dataset.gk);if(e.target.closest('[data-bk]'))openG(gd.dataset.g)};
/* остання гра — у той самий список, що й «Продовжити, де зупинився» на головній */
function rec(a,id){try{const u=B0+NU(a.getAttribute('href')),L=hist().filter(x=>x.u!==u);L.unshift({u,t:IG[id].t,ts:Date.now()});localStorage.setItem('ui-hist',JSON.stringify(L.slice(0,40)))}catch(e){}}
document.addEventListener('click',e=>{const a=e.target.closest('a');if(!a)return;const c=a.closest('[data-g]');if(!c||a.id==='gl')return;const id=c.dataset.g;
 if(c!==gd&&a.matches('.go,.cta,.gi')){const k=c.closest('section')?c.closest('section').dataset.k:st.k;if(gV(id,k).length>1&&!e.ctrlKey&&!e.metaKey){e.preventDefault();return openG(id,k)}}
 rec(a,id)},true);
/* відео на картці: дотик або наведення, як у «Середовищах» */
{let cur=null;const mouse=matchMedia('(hover:hover)').matches,calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
 const stop=b=>{const v=b.querySelector('video');if(v){v.pause();v.remove()}b.classList.remove('on');b.setAttribute('aria-pressed','false');if(cur===b)cur=null};
 const play=b=>{if(cur===b)return;if(cur)stop(cur);cur=b;const v=document.createElement('video');v.muted=v.loop=v.playsInline=true;v.setAttribute('playsinline','');v.src=b.dataset.v;v.onplaying=()=>b.classList.add('on');v.onerror=()=>stop(b);b.append(v);b.setAttribute('aria-pressed','true');const p=v.play();p&&p.catch(()=>stop(b))};
 document.querySelectorAll('button.gv').forEach(b=>{let t=0;b.onclick=()=>{cur===b&&!(mouse&&b._h)?stop(b):play(b)};if(mouse&&!calm){b.onmouseenter=()=>{t=setTimeout(()=>{b._h=1;play(b)},250)};b.onmouseleave=()=>{clearTimeout(t);b._h=0;stop(b)}}});
 if('IntersectionObserver'in window){const o=new IntersectionObserver(L=>L.forEach(x=>{if(!x.isIntersecting&&cur===x.target)stop(cur)}));document.querySelectorAll('button.gv').forEach(b=>o.observe(b))}}
addEventListener('pageshow',e=>{if(e.persisted&&st.t==='game')last('')});
$('#fk').onclick=$('#pk').onclick=e=>{const b=e.target.closest('button');if(b){const v=b.dataset.k||'all';all=v==='all'?1:0;st.k=all?'':v;LS.set(v);LIM={};ap();if(b.closest('#pk'))scrollTo(0,0)}};
$('#ft').onclick=e=>{const b=e.target.closest('button');if(b){st.t=b.dataset.t;if(st.t==='slides'&&st.w==='s')st.w='';ap()}};
let uW=0;$('#fu').onchange=e=>{const s=e.target;st[s.dataset.u]=s.value;if(st.w==='s'&&(st.r==='t'||st.d==='e')){st.w='';uW=1}LIM={};ap()};
$('#uX').onclick=()=>{UK.forEach(x=>st[x]='');if(uW){st.w='s';uW=0}LIM={};ap();$('#fu select').focus({preventScroll:true})};
$('#uB').onclick=()=>{const o=$('#fu').classList.toggle('on');$('#uB').setAttribute('aria-expanded',o)};
$('#w').onchange=e=>{st.w=e.target.value;ap()};$('#q').onfocus=need;$('#q').oninput=e=>{st.q=e.target.value;LIM={};ap()};ap();if(st.q&&!window.POM)addEventListener('DOMContentLoaded',()=>ap());
</script>
<script src="/site/nav.js" defer></script><script src="/site/pomichnyk.js" defer></script><script src="/site/porozhno.js" defer></script>
</body></html>`;
fs.writeFileSync('/home/claude/infohab/vse/index.html',html);
{const seen=new Set(),out=CAT.filter(x=>!seen.has(x.i)&&seen.add(x.i));fs.writeFileSync('/home/claude/infohab/site/catalog.json',JSON.stringify(out));fs.writeFileSync('/home/claude/infohab/site/stats.json',JSON.stringify({...cnt,cards:Object.values(cnt).reduce((a,b)=>a+b,0),items:out.length,k10:out.filter(x=>x.k===10&&x.y==='ex'&&x.w==='s').length,codes:Object.keys(C).length,gk:Object.fromEntries(ORDER.map(k=>[k,GAMES.filter(g=>g.k.includes(k)).length]).filter(x=>x[1]))}));console.log('catalog',out.length,CAT.length)}console.log(total,cnt);
