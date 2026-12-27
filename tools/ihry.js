// Вкладка «Ігри» (/vse/?t=game): одна картка на гру. Етапи островів, розділи й класи — варіанти всередині картки.
// Каталог (site/catalog.json) не міняється: коди, Конструктор, Пульт і «Мій тиждень» бачать усі записи, як раніше.
// Нова гра: додати рядок у IHRY. Гра з каталогу, якої тут немає, сама отримає окрему картку (без картинки).
// m — які адреси каталогу належать грі; st — етап (його видно лише в пошуку); fix — адреси, яких немає в каталозі або які мають інший тип;
// p — знімок media/ihry/<p>.webp; v — ролик; k — класи, якщо їх не видно з каталогу; kl — напис про класи.
const A=id=>new RegExp('^/a/'+id+'/'),P=p=>new RegExp('^/'+p+'/');
const SHELF=[['3d','🧊','3D-світи','Їдь, рибаль, захищай фортецю або збери свою гру'],['kvest','🏝️','Острови, квести й місії','Проходь етапи й збирай нагороди'],['quick','⚡','Швидкі ігри на 5 хвилин','Команди змагаються на великому екрані, питання з твого розділу'],['class','👥','Для всього класу','Один екран на всіх, граємо командами']];
const HUB=/^\/a\/PQn3pcmqXVtVegiS7e1DX6\/s\d+-\d+\.html$/,H4=g=>({hub:g,m:new RegExp('^/a/PQn3pcmqXVtVegiS7e1DX6/s\\d+-\\d+\\.html\\?g='+g+'$')});
const IHRY=[
 {id:'atelie',sh:'kvest',e:'👗',c:'#7048e8',ti:'Ательє героя',d:'Одягни героя й намалюй тканину. Світ відповість на твій одяг.',p:'atelie',v:'atelie',k:[1,2,3,4],kl:'1–4 клас',fix:[{t:'Ательє героя',u:'/atelie/'}]},
 {id:'fririder',sh:'3d',e:'🚲',c:'#1c7ed6',ti:'Фрірайдер 3D',d:'Проїдь 20 зимових трас на ровері й полови баги.',p:'fririder',v:'fririder',k:[4,5,6,7,8,9],fix:[{t:'Фрірайдер 3D',u:'/fririder/'}]},
 {id:'dvobii',sh:'3d',e:'🥊',c:'#c2255c',ti:'Інфо-двобій 3D',d:'Правильна відповідь стає ударом. Грайте вдвох або здолай Вежу.',p:'infodvobii',v:'infodvobii',k:[2,3,4,5,6,7,8,9],fix:[{t:'Двобій',l:'Удвох біля дошки або проти бота',u:'/infodvobii/'},{t:'Вежа',l:'Обери клас: поверхи, привал і бос нагорі',u:'/infodvobii/#m=vz'}]},
 {id:'roboarena',sh:'3d',e:'⚔️',c:'#5f3dc4',ti:'РобоАрена 3D',d:'Склади правила для робота й випусти його на арену.',p:'roboarena',v:'roboarena',kl:'4–9 клас',fix:[{k:[4],t:'Мій перший бойовий робот',u:'/seredovyshcha/roboarena/?set=a4',c:'4129'},{k:[5,6,7],t:'Стратегія перемоги',u:'/seredovyshcha/roboarena/?set=a6',c:'5141'},{k:[8,9],t:'Алгоритм-чемпіон',u:'/seredovyshcha/roboarena/?set=a8',c:'8144'}]},
 {id:'rybalka',sh:'3d',e:'🎣',c:'#0b7285',ti:'Рибалка 3D',d:'Друкуй швидко й без помилок, щоб упіймати рибу.',p:'rybalka',v:'rybalka',m:P('rybalka')},
 {id:'kosmos',sh:'3d',e:'🚀',c:'#364fc7',ti:'Космодиспетчер 3D',d:'Проведи ровер до бази програмою з блоків.',p:'kosmos',v:'kosmos',m:P('kosmos')},
 {id:'fortetsia',sh:'3d',e:'🏰',c:'#0c8599',ti:'Кібер-фортеця 3D',d:'Розпізнай шахраїв і не впусти їх у фортецю.',p:'fortetsia',v:'fortetsia',m:P('fortetsia')},
 {id:'ferma',sh:'3d',e:'🌱',c:'#2b8a3e',ti:'Цифрова ферма 3D',d:'Вирости врожай за даними датчиків і правилами.',p:'ferma',v:'ferma',m:P('ferma')},
 {id:'hramaisternia',sh:'3d',e:'🎮',c:'#6d3fd6',ti:'ГраМайстерня 3D',d:'Збери свою гру й дай пограти другові.',p:'hramaisternia',v:'hramaisternia',m:P('hramaisternia')},
 {id:'karta',sh:'kvest',e:'🗺️',c:'#d98a00',ti:'Карта року з Піксиком',d:'34 острови: проходь їх зі своїм героєм і збери корабель.',p:'karta',m:A('N8nWk6s9qJxtMWec8NqHsV'),st:/\/t\d+\.html$/},
 {id:'shchodennyk',sh:'kvest',e:'📔',c:'#1e8fd6',ti:'Щоденник відкриттів Тимка',d:'30 сторінок пригод: збери ракету разом із Тимком.',p:'tymko',m:A('Uwp87XtSAtqkAf14gCRYmR'),st:/\/t\d+\.html$/},
 {id:'muzei',sh:'kvest',e:'🏛️',c:'#7a4fd8',ti:'Цифровий музей Сортика',d:'29 залів музею: пройди їх і збери робота.',p:'sortyk',m:A('6Y1an4szqVVtwZXv39sRtr'),st:/\/t\d+\.html$/},
 {id:'kv-internet',sh:'kvest',e:'🌐',c:'#1e8fd6',ti:'Тимко в Інтернет-місті',d:'Пройди місто й переможи Хитрого Вірусика.',p:'kvest-internet',m:A('AEHKxTbVVW7wurqmuayKJL')},
 {id:'kv-chat',sh:'kvest',e:'🐱',c:'#7a4fd8',ti:'Чат-патруль',d:'Допоможи коту Байту й зупини Троля-Спамера.',p:'kvest-chat',m:A('GkCKL4PoKc1ai3Dh3HVJ9Q')},
 {id:'kv-muzei',sh:'kvest',e:'🗂️',c:'#7a4fd8',ti:'Музей Порядку',d:'Розклади експонати за схемами й переможи Вихор Безладу.',p:'kvest-muzei',m:A('EjFs51WUKc9yWKeQjxNfoZ')},
 {id:'kv-diii',sh:'kvest',e:'⚙️',c:'#7a4fd8',ti:'Майстерня Дій',d:'Дізнайся, що вміють об\'єкти, і переможи Хитрого Глюка.',p:'kvest-maisternia',m:A('EoHKR6pGUCQ1SktmmAnHAe')},
 {id:'kozak',sh:'kvest',e:'⛵',c:'#1971c2',ti:'Козацький острів скарбів',d:'Веди чайку блоками, як у Scratch, до 10 скарбів.',p:'kozak-ostriv',m:A('XZ9PqyJQsi5kBzFTCrG62n')},
 {id:'dj',sh:'kvest',e:'🎧',c:'#d6336c',ti:'Біт-діджей',d:'Склади музику з блоків: ритм, цикл і приспів.',p:'bit-didzhei',m:A('KGcjg64Hz91E476JsKeSFL')},
 {id:'bit',sh:'kvest',e:'🍓',c:'#e03131',ti:'Навчи Біта',d:'Навчи робота відрізняти добрі ягоди від зіпсованих.',p:'navchy-bita',m:A('2iHKDvrRvPSquDAi9LJJPT')},
 {id:'shyfr',sh:'kvest',e:'🔐',c:'#0f8a8a',ti:'Зламай шифр',d:'Відкрий 6 замків: скитала, шифр Цезаря та інші.',p:'shyfr',m:A('AaZVCjzwXjByfVxYQE1Cr5')},
 {id:'enihma',sh:'kvest',e:'⚙️',c:'#7a4b00',ti:'Енігма-міні',d:'Крути ротор і розшифруй рецепт. Грай після «Зламай шифр».',p:'enihma',m:A('Prb9xLmqTaJArxXtTu51jU')},
 {id:'chysla',sh:'kvest',e:'🐲',c:'#0f8a8a',ti:'Острови чисел',d:'Рахуй правильно й перемагай монстрів.',p:'ostrovy-chysel',m:A('Tb7dHbEef3T3uL6YEEx9vX'),k:[2,3,4,5,12],kl:'Математика, 1–5 клас'},
 {id:'zadachi',sh:'kvest',e:'🪙',c:'#0f8a8a',ti:'Козацькі задачі',d:'Поділи дукати порівну й відміряй воду для каші.',p:'kozak-zadachi',m:A('UGPrt7tNfMpJ5HJSh9ybCR'),k:[2,3,4,5,12],kl:'Математика, 1–5 клас'},
 {id:'block',sh:'quick',e:'🧱',c:'#e8590c',ti:'Блок-бласт',d:'Відповідай правильно, став фігури й збирай лінії.',p:'blok-blast',...H4('block')},
 {id:'run',sh:'quick',e:'🏃',c:'#2f9e44',ti:'Кібер-ранер',d:'Перестрибуй на доріжку з правильною відповіддю.',p:'kiber-raner',...H4('run')},
 {id:'ludo',sh:'quick',e:'🎲',c:'#1971c2',ti:'Лудо-гонка',d:'Кидай кубик, відповідай і першим дійди до фінішу.',p:'ludo',...H4('ludo')},
 {id:'hole',sh:'quick',e:'🕳️',c:'#495057',ti:'Чорна діра',d:'Ковтай лише правильні відповіді, і діра зростатиме.',p:'chorna-dira',...H4('hole')},
 {id:'basket',sh:'class',e:'🏀',c:'#e8590c',ti:'Баскетбольний матч',d:'Дві команди кидають на 1, 2 і 3 очки за відповіді.',p:'basketbol',mt:/^Матч /,ct:{'/a/QdD6scNmErgV7HjxSz7VCY/':['Розділи 2 і 5 · Числа, сайт','Розділ обираєш на початку матчу']}},
 {id:'bytva',sh:'class',e:'🏆',c:'#1864ab',ti:'Інфо-битва',d:'Вікторина на 2–6 команд із бонусами й сюрпризами.',p:'infobytva',mt:/^Інфо-битва/,ck:{'/infobytva/':[5,6,7,8,9]},ct:{'/infobytva/':['Збери свою Інфо-битву','Обери теми будь-якого класу'],'/a/QpQ8oRcCfzF9yRqG3iGbZS/':['Готова битва','30 питань, сюрпризи, фінал'],'/a/6tMGXg91YgrC9cQD7Mxr2Z/':['Загальна вікторина','30 питань']}},
 {id:'zhyva',sh:'class',e:'📱',c:'#2b8a3e',ti:'Розумна поличка: гра наживо',d:'Питання на екрані, а учні відповідають із телефонів.',p:'zhyva-hra',mt:/^Апаратна і програмна складові ІС$/},
 {id:'arena',sh:'class',e:'🕹️',c:'#5f3dc4',ti:'Арена героїв',d:'Склади героя з блоків і випусти на спільну арену.',p:'arena',m:A('GeqvcYxEHq62ZjZBHxosig')},
 {id:'tymko-hra',sh:'class',e:'🧒',c:'#1e8fd6',ti:'Пригоди Тимка: велика гра',d:'20 завдань за зірочки для кількох команд.',p:'tymko-hra',m:A('CDxe2XfpBqWWN78VnFjgW3')},
 {id:'sortyk-hra',sh:'class',e:'🤖',c:'#7a4fd8',ti:'Сортик: велика гра',d:'20 завдань за зірочки для кількох команд.',p:'sortyk-hra',m:A('EKnu9rSxpzMvysYqMCFCtN')},
 {id:'lystivka',sh:'class',e:'🃏',c:'#d6336c',ti:'Чарівна листівка',d:'Накладай картки, щоб побачити схований малюнок.',p:'lystivka',m:A('9NgiAzZ4swZ3D9u8UfdPd8')},
 {id:'poshta',sh:'class',e:'✉️',c:'#c92a2a',ti:'Таємна пошта Миколая',d:'Розгадай листи з малюнків і напиши свій.',p:'poshta-mykolaia',m:A('JrnfPGAdu7wi8U8LnkxRiJ')},
];
const cap=s=>String(s||'').replace(/^./,c=>c.toUpperCase());
/* games(записи каталогу типу game) → [{id,sh,e,c,ti,d,p,v,k:[класи],kl,V:[{k:[…],t,l,u,c,st}]}] */
function games(CAT){
  const L=CAT.filter(x=>x.y==='game'),out=[],used=new Set();
  const sec=s=>{const m=/^Р(\d+)\. (.+)$/.exec(s||'');return m?`Розділ ${m[1]} · ${m[2]}`:''};
  for(const g of IHRY){
    const V=(g.fix||[]).map(f=>({k:f.k||g.k,t:f.t,l:f.l||'',u:f.u,c:f.c||'',w:'s'}));
    if(g.hub){ // чотири ігри є в кожному розділі, де є сторінка «Ігри розділу»
      for(const x of L){if(g.m.test(x.u))used.add(x.u);if(HUB.test(x.u)){used.add(x.u);V.push({k:[x.k],t:sec(x.s)||x.l,l:'',u:x.u+'?g='+g.hub,c:'',w:x.w})}}
    }else for(const x of L){
      if(HUB.test(x.u)||!(g.m?g.m.test(x.u):g.mt&&g.mt.test(x.ti)))continue;
      used.add(x.u);const o=(g.ct||{})[x.u],st=!!(g.st&&g.st.test(x.u));
      let t=o?o[0]:x.ti,l=o?o[1]:x.l;
      if(g.id==='basket'&&!o){t=sec(x.s);l=''}
      else if(g.id==='zhyva'){t=x.n==='Пульт'?'Пульт учня':'Екран учителя';l=x.n==='Пульт'?'Відкрий на телефоні й уведи PIN':'Відкрий на великому екрані'}
      else if(g.id==='bytva'&&!o){t=cap(x.l.replace(/^Інфо-битва: /,''));l=''}
      else if(st){t=x.ti;l=x.l.split(' · ')[0]}
      else if(g.sh==='3d')l=cap(x.l.replace(/^[^:]+: /,''));
      V.push({k:(g.ck||{})[x.u]||g.k||[x.k],t,l,u:x.u,c:x.c,w:x.w,...(st?{st:1}:{}),...(x.st?{b:x.st}:{})});
    }
    if(!V.length)continue;
    const k=[...new Set(V.filter(v=>!v.st).flatMap(v=>v.k))].sort((a,b)=>a-b);
    out.push({id:g.id,sh:g.sh,e:g.e,c:g.c,ti:g.ti,d:g.d,p:g.p,v:g.v||(g.v===undefined&&g.p?'i/'+g.p:''),k,kl:g.kl||klas(k),V,beta:V.some(v=>v.b==='beta')});
  }
  for(const x of L)if(!used.has(x.u))out.push({id:'x-'+x.i,sh:'kvest',e:'🎮',c:'#e8590c',ti:x.ti,d:x.l,p:'',v:'',k:[x.k],kl:klas([x.k]),V:[{k:[x.k],t:x.ti,l:'',u:x.u,c:x.c,w:x.w}],nov:1});
  return out;
}
function klas(k){const n=k.filter(x=>x>1&&x<11);if(!n.length)return k.includes(12)?'Математика':'';
  const r=[];for(const x of n){const p=r[r.length-1];if(p&&x===p[1]+1&&x<10)p[1]=x;else r.push([x,x])}
  return r.map(([a,b])=>a===10?'10–11':a===b?a:`${a}–${b}`).join(', ')+' клас'}
module.exports={games,SHELF,IHRY};
if(require.main===module){const G=games(require('../site/catalog.json'));console.log(G.length,'ігор із',require('../site/catalog.json').filter(x=>x.y==='game').length,'записів');for(const g of G)console.log(g.sh.padEnd(6),g.id.padEnd(14),g.kl.padEnd(18),g.V.filter(v=>!v.st).length+(g.V.some(v=>v.st)?'+'+g.V.filter(v=>v.st).length+' етапів':''),g.nov?'НОВА, без картки':'')}
