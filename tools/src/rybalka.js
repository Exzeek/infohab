// Гра «Рибалка» — клавіатурний тренажер у 3D (three.js). Збірка: bash tools/build_rybalka.sh
import * as THREE from 'three';
import { legenda } from "./legenda.js";
import { chas } from "./rybalka_chas.js"; /* ⏱ режим «На час»: 1, 3 і 5 хвилин */
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

/* ================== ДАНІ ================== */
const $ = s => document.querySelector(s);
const UA = {Backquote:"'",KeyQ:"й",KeyW:"ц",KeyE:"у",KeyR:"к",KeyT:"е",KeyY:"н",KeyU:"г",KeyI:"ш",KeyO:"щ",KeyP:"з",BracketLeft:"х",BracketRight:"ї",Backslash:"ґ",KeyA:"ф",KeyS:"і",KeyD:"в",KeyF:"а",KeyG:"п",KeyH:"р",KeyJ:"о",KeyK:"л",KeyL:"д",Semicolon:"ж",Quote:"є",KeyZ:"я",KeyX:"ч",KeyC:"с",KeyV:"м",KeyB:"и",KeyN:"т",KeyM:"ь",Comma:"б",Period:"ю",Slash:".",Space:" ",Digit1:"1",Digit2:"2",Digit3:"3",Digit4:"4",Digit5:"5",Digit6:"6",Digit7:"7",Digit8:"8",Digit9:"9",Digit0:"0",Minus:"-",Equal:"="};
const SH = {Digit1:"!",Digit2:'"',Digit3:"№",Digit4:";",Digit5:"%",Digit6:":",Digit7:"?",Digit8:"*",Digit9:"(",Digit0:")",Minus:"_",Equal:"+",Slash:","};
const FING = {lp:"лівий мізинець",lr:"лівий безіменний",lm:"лівий середній",li:"лівий вказівний",ri:"правий вказівний",rm:"правий середній",rr:"правий безіменний",rp:"правий мізинець",th:"великий палець"};
const FG = {};[["lp","Backquote Digit1 KeyQ KeyA KeyZ"],["lr","Digit2 KeyW KeyS KeyX"],["lm","Digit3 KeyE KeyD KeyC"],["li","Digit4 Digit5 KeyR KeyT KeyF KeyG KeyV KeyB"],["ri","Digit6 Digit7 KeyY KeyU KeyH KeyJ KeyN KeyM"],["rm","Digit8 KeyI KeyK Comma"],["rr","Digit9 KeyO KeyL Period"],["rp","Digit0 Minus Equal KeyP BracketLeft BracketRight Semicolon Quote Slash Backslash"],["th","Space"]].forEach(([f,s])=>s.split(" ").forEach(c=>FG[c]=f));
function codeFor(ch){ if(ch==null) return null; const low=ch.toLowerCase(); for(const c in UA) if(UA[c]===ch) return {c,sh:false}; for(const c in SH) if(SH[c]===ch) return {c,sh:true}; for(const c in UA) if(UA[c]===low && low!==ch) return {c,sh:true}; return null; }
const ls = {get(k,d){try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const STAT = ls.get("kbd-stat",{});
function stat(ch,ok){window.GL&&!isFree()&&!isRun()&&GL.cnt(ok?"ok":"bad",1,ok?null:(ch===" "?"пробіл":ch));const t=codeFor(ch);if(!t)return;const s=STAT[t.c]||(STAT[t.c]={n:0,e:0});s.n++;if(!ok)s.e++;ls.set("kbd-stat",STAT)}
function weakLetters(n){return Object.keys(STAT).filter(c=>UA[c]&&/[а-яіїєґ]/.test(UA[c])&&STAT[c].n>=3).sort((a,b)=>(STAT[b].e/STAT[b].n)-(STAT[a].e/STAT[a].n)).slice(0,n).map(c=>UA[c])}

// Класи: кількість літер-приманки, секунд на знак, тексти для риб різного розміру
const GR = {
 2:{bait:1,spc:2.2,pool:"аоілвнмкрстдупея",t:[
   ["ма","ла","на","ра","ок","ус","лі","ко","то","ми","во","ду","се","ка","ні","мо","ві","па","да","со","ря","ту","ле","ак","ор","ап","ві","су","ро","ну","ям","ен","ір","ол","ас","ук","ри","ти","де","мі","пу","ся","ве","ре"],
   ["кіт","ліс","сом","рак","мак","око","дуб","сад","лук","сік","дім","мох","лин","ніс","рот","сон","дим","пес","мед","сир","лев","вус","пан","лад","сова","кит","рука","нога","мама","тато","вода","літо","небо","лимон","дерево","молоко","ранок","ворона","сонце","місто","парк","кавун","перо","пенал","папір","ведмідь","дятел","лелека","морква","пиріг","собака","ракета","пісок"],
   ["риба","човен","вудка","річка","ставок","качка","мітка","осока","латаття","комар","весло","кошик","сітка","мулкий берег","тихий ранок","синє небо","мокрий пісок","малий окунь","руда лисиця","старий дуб","теплий вітер","срібна плітка","довга вудка","сонне озеро","зелена ряска","білий лелека","кольорові камінці","смачний пиріг","мама варить юшку","тато несе вудку","кіт спить на сонці"]]},
 3:{bait:2,spc:1.5,pool:"аоілвнмкрстдупеяигзбьш",t:[
   ["кіт","сом","рак","ліс","мак","лин","ставок","вудка","плітка","окунь","берег","весло","качка","гачок","трава","хвиля","човен","пісок","ранок","жаба","міст","лілія","озеро","вітер"],
   ["тиха вода","синя річка","зелений лист","мокрий човен","довга вудка","швидкий окунь","теплий ранок","рання зоря","срібна плітка","високий берег","глибока яма","старий міст","біла лілія","свіжий вітер","малий карась","густа трава","руда лисиця","жовтий пісок"],
   ["рибалка встає рано","окунь ховається в очереті","вода блищить на сонці","над річкою летить чапля","тато взяв нову вудку","ми сидимо на березі","поплавець пірнув під воду","карась любить теплу воду","сонце сходить над лісом","човен гойдається на хвилях","жаба стрибнула у воду","вітер гойдає очерет"]]},
 4:{bait:3,spc:1.1,pool:"аоілвнмкрстдупеяигзбьшчхжюцщїєф",t:[
   ["Окунь клює.","Тиха вода.","Ранок на озері.","Ось і щука!","Поплавець тоне.","Плітка срібна.","Тягни сильніше!","Чапля летить.","Хвиля біжить.","Лин ховається.","Сонце сходить.","Вудка гнеться.","Клює карась!","Шумить очерет.","Чистий ставок."],
   ["Біт ловить рибу.","Над озером туман.","Щука любить глибину.","Сом живе під корчем.","Лящ клює на світанку.","Тато чистить рибу.","Човен пливе до острова.","Ми взяли черв'ячків.","Окунь вистрибнув з води.","Рибалка зварив юшку.","На гачку блищить плітка.","Вітер жене хвилі.","Чайка кружляє над водою.","Поплавець ледь гойдається."],
   ["Вранці над озером стоїть густий туман.","Справжній рибалка не поспішає.","Карась ховається серед латаття.","Біля старого містка клює великий окунь.","Дідусь навчив мене в'язати гачок.","Сонце золотить воду в тихій затоці.","Щука схопила блешню біля очерету.","Ми відпустили малу рибку назад у річку.","Під вечір над водою літають ластівки.","Чистий берег радує кожного рибалку."]]},
 5:{bait:3,spc:.85,pool:"аоілвнмкрстдупеяигзбьшчхжюцщїєфйґ",t:[
   ["Файл зберігся.","Риба клює!","Пароль надійний?","Тисни пробіл.","Папка порожня.","Біт працює.","Миша клацнула.","Новий слайд.","Вудка готова.","Сайт відкрито.","Ґанок біля води.","Курсор блимає.","Лист надіслано.","Диск заповнено.","Щука близько!"],
   ["Інформацію зберігають у файлах.","Щука чатує біля берега.","Браузер відкриває сайти.","Папки допомагають навести лад.","Робот Біт рахує улов.","Клавіатура вводить текст у комп'ютер.","Монітор показує зображення.","Короп виринув біля ґанку.","Лящ тримається глибини.","Повідомлення прийшло на пошту.","Ярлик відкриває програму.","Рибалка записав улов у таблицю.","Принтер друкує звіт.","Документ треба зберегти."],
   ["Надійний пароль має бути довгим і складним.","Рибалка тихо сидить на дерев'яному містку.","Операційна система керує роботою комп'ютера.","Не відкривай листи від незнайомих людей.","Біт зберіг фото улову в окрему папку.","Вранці над озером кружляють білі чайки.","Перевіряй інформацію в кількох джерелах.","Великий короп довго не здавався рибалці.","Створюй резервні копії важливих файлів.","Ґава сіла на човен і дивиться на воду."]]},
 6:{bait:3,spc:.7,pool:"аоілвнмкрстдупеяигзбьшчхжюцщїєфйґ",t:[
   ["Алгоритм виконано.","Клює окунь!","Змінна змінилась.","Цикл завершено.","Умова істинна.","Спрайт рухається.","Блок вставлено.","Таблиця готова.","Формула працює.","Слайд додано.","Щука на гачку!","Лічильник +1.","Сцена змінилась.","Код запущено.","Помилку знайдено."],
   ["Цикл повторює команди кілька разів.","На світанку риба клює найкраще.","Презентація складається зі слайдів.","Змінна зберігає значення.","Спрайт виконує команди зі скрипту.","Умова перевіряє, чи правда це.","Рибалка рахує улов у таблиці.","Формула починається зі знака рівності.","Короп повільно пливе під лататтям.","Алгоритм має чіткий порядок дій.","Діаграма показує дані наочно.","Сом ховається під старим корчем.","Блоки скрипту з'єднуються як пазли.","Для пошуку додай ключові слова."],
   ["Умова в алгоритмі допомагає вибрати правильну дію.","Велика щука несподівано схопила блешню біля очерету.","Електронна таблиця сама обчислює формули й будує діаграми.","Проєкт складається зі спрайтів, сцен і скриптів.","Досвідчений рибалка знає, де риба ховається вдень.","Цикл із лічильником повторює дії задану кількість разів.","Гарна презентація має мало тексту й зрозумілі схеми.","На світанку над річкою стелиться густий білий туман.","Перед тим як запускати програму, перевір її алгоритм.","Дані в таблиці можна сортувати й фільтрувати за умовою."]]}
};
// Види риб: ярус (довжина тексту), вага, кольори, візерунок
const FISH = [
 {id:"plitka",n:"Плітка",tier:0,w:[.1,.4],c:["#5c6f80","#e8eef3"],p:"plain",r:12},
 {id:"karas",n:"Карась",tier:0,w:[.2,.8],c:["#8a6418","#f2d27a"],p:"plain",r:12},
 {id:"okun",n:"Окунь",tier:0,w:[.2,.9],c:["#3f5a1e","#d9e3a0"],p:"stripes",r:10,fin:"#e8592c"},
 {id:"lyashch",n:"Лящ",tier:1,w:[.8,2.5],c:["#5b4b2e","#d8c9a4"],p:"plain",r:8},
 {id:"korop",n:"Короп",tier:1,w:[1,5],c:["#6b4510","#e2b257"],p:"scales",r:8},
 {id:"sudak",n:"Судак",tier:1,w:[1,4],c:["#4b5548","#d7dccd"],p:"stripes",r:6},
 {id:"shchuka",n:"Щука",tier:2,w:[2,8],c:["#2f4a22","#dfe8b8"],p:"spots",r:6,long:1.45},
 {id:"som",n:"Сом",tier:2,w:[8,30],c:["#2c2a22","#a59c86"],p:"spots",r:2,big:1.6,rare:1},
 {id:"zolota",n:"Золота рибка",tier:2,w:[.1,.2],c:["#c2410c","#ffd166"],p:"plain",r:1.5,rare:1,gold:1}
];

/* ================== ЗВУК (Web Audio, вимкнено за замовчуванням; усе синтезується, без файлів) ==================
   Фон «ранкове озеро»: хлюпіт води біля берега, легкий вітер, пташки, зрідка зозуля й сплеск риби вдалині.
   Рибалка: свист вудки й тріскіт котушки при закиданні, «бульк» поплавця, смикання поплавця, дзвіночок клювання,
   клацання котушки на кожну правильну літеру, натяг волосіні на помилці, ляскання риби в руках, обрив волосіні. */
let AC=null, soundOn=ls.get("ryb-sound",false), MASTER=null, AMB=null;
function ac(){ if(!AC){ try{ AC=new (window.AudioContext||window.webkitAudioContext)(); MASTER=AC.createGain(); MASTER.gain.value=1; MASTER.connect(AC.destination); }catch(e){} }
 if(AC&&AC.state==="suspended") AC.resume().catch(()=>{}); if(AC&&soundOn) ambStart(); return AC; }
function out(){ return MASTER||(AC&&AC.destination); }
function tone(f,d,type,vol,slide,when){ if(!soundOn) return; const a=ac(); if(!a) return; const t0=a.currentTime+(when||0); const o=a.createOscillator(),g=a.createGain(); o.type=type||"sine"; o.frequency.setValueAtTime(f,t0); if(slide) o.frequency.exponentialRampToValueAtTime(slide,t0+d); g.gain.setValueAtTime(vol||.12,t0); g.gain.exponentialRampToValueAtTime(.0001,t0+d); o.connect(g).connect(out()); o.start(t0); o.stop(t0+d+.02); }
const NB={}; function nbuf(a,kind){ if(NB[kind]) return NB[kind]; const n=a.sampleRate*2,b=a.createBuffer(1,n,a.sampleRate),x=b.getChannelData(0); let l=0;
 for(let i=0;i<n;i++){ const w=Math.random()*2-1; if(kind==="brown"){ l=(l+.02*w)/1.02; x[i]=l*3.5; } else x[i]=w; } return NB[kind]=b; }
/* шумовий удар: тривалість, гучність, тип фільтра, частота (і куди її протягнути), затримка */
function nz(d,vol,ft,f,f2,when,q){ if(!soundOn) return; const a=ac(); if(!a) return; const t0=a.currentTime+(when||0); const s=a.createBufferSource(); s.buffer=nbuf(a,"white");
 const fl=a.createBiquadFilter(); fl.type=ft||"lowpass"; fl.frequency.setValueAtTime(f||900,t0); if(f2) fl.frequency.exponentialRampToValueAtTime(f2,t0+d); if(q) fl.Q.value=q;
 const g=a.createGain(); g.gain.setValueAtTime(.0001,t0); g.gain.exponentialRampToValueAtTime(vol||.25,t0+Math.min(.02,d/4)); g.gain.exponentialRampToValueAtTime(.0001,t0+d);
 s.connect(fl).connect(g).connect(out()); s.start(t0,Math.random()); s.stop(t0+d+.02); }
function noise(d,vol,freq){ nz(d,vol,"lowpass",freq); }
function drops(n,when){ for(let i=0;i<n;i++) tone(900+Math.random()*900,.05,"sine",.035,500,(when||0)+.08+Math.random()*.35); }
const rnd=(a,b)=>a+Math.random()*(b-a);
/* ---- фон: ранкове озеро ---- */
function ambStart(){ if(AMB||!soundOn||!AC) return; const a=AC, g=a.createGain(); g.gain.value=0; g.connect(out()); g.gain.linearRampToValueAtTime(1,a.currentTime+2.5); AMB={g,nodes:[],timers:[]};
 const loop=(kind,ft,f,vol,lfoHz,lfoDepth)=>{ const s=a.createBufferSource(); s.buffer=nbuf(a,kind); s.loop=true; const fl=a.createBiquadFilter(); fl.type=ft; fl.frequency.value=f; const v=a.createGain(); v.gain.value=vol;
  const lfo=a.createOscillator(), lg=a.createGain(); lfo.frequency.value=lfoHz; lg.gain.value=lfoDepth; lfo.connect(lg).connect(v.gain); s.connect(fl).connect(v).connect(g); s.start(); lfo.start(); AMB.nodes.push(s,lfo); };
 loop("brown","lowpass",420,.05,.18,.03);    /* хлюпіт хвильок біля берега */
 loop("white","bandpass",340,.006,.05,.004); /* легкий ранковий вітер */
 const at=(ms,fn)=>{ AMB.timers.push(setTimeout(()=>{ if(AMB) fn(); },ms)); };
 const lap=()=>{ nz(.5,.05,"lowpass",600,260); at(rnd(1800,4200),lap); };   /* окремі хвильки об берег */
 const bird=()=>{ const n=2+Math.floor(Math.random()*4), base=rnd(2300,3400), w=Math.random();
   for(let i=0;i<n;i++){ const d=i*rnd(.11,.17); if(w<.5) tone(base,.09,"sine",.022,base*1.35,d); else tone(base*1.2,.07,"sine",.02,base*.85,d); }
   at(rnd(2500,7500),bird); };
 const cuckoo=()=>{ tone(700,.32,"sine",.03,660,0); tone(560,.42,"sine",.03,530,.42); at(rnd(26000,45000),cuckoo); };
 const fishJump=()=>{ nz(.35,.045,"lowpass",900,300); drops(3,.05); at(rnd(14000,30000),fishJump); };
 at(400,lap); at(1200,bird); at(rnd(9000,16000),cuckoo); at(rnd(8000,15000),fishJump); }
function ambStop(){ if(!AMB) return; const A=AMB; AMB=null; A.timers.forEach(clearTimeout); try{ A.g.gain.linearRampToValueAtTime(0,AC.currentTime+.6); }catch(e){} setTimeout(()=>{ A.nodes.forEach(n=>{ try{n.stop()}catch(e){} }); try{A.g.disconnect()}catch(e){} },800); }
["pointerdown","keydown"].forEach(t=>addEventListener(t,()=>{ if(soundOn) ac(); },{once:true,capture:true}));   /* фон вмикається з першою дією (вимога браузера) */
document.addEventListener("visibilitychange",()=>{ if(!AC) return; if(document.hidden) AC.suspend().catch(()=>{}); else if(soundOn) AC.resume().catch(()=>{}); });
const SFX={
 cast:()=>{ nz(.38,.16,"bandpass",500,2600,0,1.2); for(let i=0;i<14;i++) tone(2600+Math.random()*300,.012,"square",.018,0,.18+i*.045); },   /* свист вудки + тріскіт котушки */
 plop:()=>{ tone(300,.18,"sine",.1,110); nz(.28,.22,"lowpass",900,300,.01); drops(3,.02); },                                                  /* «бульк» поплавця */
 nibble:()=>{ tone(480,.07,"sine",.05,720); nz(.09,.06,"lowpass",1400,500); },                                                               /* поплавець смикнувся */
 bell:()=>{ tone(1318,.6,"sine",.1);setTimeout(()=>tone(1760,.5,"sine",.07),90); nz(.25,.12,"lowpass",1200,400,.05); },                    /* дзвіночок + ривок води */
 click:()=>{ nz(.018,.12,"highpass",3200,0); tone(1700,.012,"square",.012); },                                                              /* клацання котушки */
 bad:()=>{ tone(150,.18,"sawtooth",.05,120); tone(1200,.15,"triangle",.015,1500); },                                                         /* натяг волосіні */
 splash:()=>{ nz(.6,.32,"lowpass",1600,350); drops(6,.05); },
 win:()=>{ for(let i=0;i<5;i++) nz(.06,.12,"bandpass",900,500,.15+i*.11,2); [523,659,784,1046].forEach((f,i)=>setTimeout(()=>tone(f,.25,"triangle",.08),350+i*110)); }, /* риба ляскає хвостом + перемога */
 lose:()=>{ tone(2200,.12,"triangle",.05,700); tone(400,.5,"sine",.07,120,.1); }                                                            /* дзинь — обрив волосіні */
};

/* ================== СЦЕНА ================== */
const canvas = $("#gl");
let renderer;
try { renderer = new THREE.WebGLRenderer({canvas, antialias:true, powerPreference:"high-performance"}); }
catch(e){ $("#nogl").hidden=false; throw e; }
let PR = Math.min(window.devicePixelRatio||1, 1.5);
renderer.setPixelRatio(PR);
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(52, 1, .1, 900);
const CAM0 = new THREE.Vector3(0, 2.35, 7.2);
camera.position.copy(CAM0); camera.lookAt(0, .7, -6);

const SUN = new THREE.Vector3(-.45, .2, -1).normalize();
const HOR = new THREE.Color("#ffd9b0"), TOP = new THREE.Color("#4a86c9"), FOGC = new THREE.Color("#e9d6c0");
scene.fog = new THREE.Fog(FOGC, 35, 230);

// Небо
const SUNP = {value:1}; /* яскравість сонця: у шторм воно за хмарами */
const sky = new THREE.Mesh(new THREE.SphereGeometry(500, 32, 16), new THREE.ShaderMaterial({
 side:THREE.BackSide, depthWrite:false, fog:false,
 uniforms:{uTop:{value:TOP},uHor:{value:HOR},uSun:{value:SUN},uS:SUNP},
 vertexShader:`varying vec3 vD;void main(){vD=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
 fragmentShader:`uniform vec3 uTop,uHor,uSun;uniform float uS;varying vec3 vD;void main(){float y=max(vD.y,0.);vec3 c=mix(uHor,uTop,pow(y,.55));float s=max(dot(normalize(vD),uSun),0.);c+=(vec3(1.,.8,.55)*pow(s,350.)*3.+vec3(1.,.7,.45)*pow(s,8.)*.35)*uS;gl_FragColor=vec4(c,1.);}`
}));
scene.add(sky);

// Світло
const hemi = new THREE.HemisphereLight("#cfe6ff", "#4a5a3a", 1.1); scene.add(hemi);
const sun = new THREE.DirectionalLight("#ffe2bd", 2.2); sun.position.copy(SUN).multiplyScalar(50).setY(30); scene.add(sun);
const showL = new THREE.DirectionalLight("#fff1dc", 0); showL.position.set(2.5,5,9); scene.add(showL); scene.add(showL.target);

// Вода (хвилі в шейдері; та сама функція h() у JS для поплавця)
let WA = 1; /* висота хвиль: у шторм більша */
const W = (x,z,t)=> (Math.sin(x*.29+z*.17+t*1.1)*.11 + Math.sin(-x*.21+z*.43+t*1.4)*.07 + Math.sin(x*.83+z*.37+t*2.1)*.035 + Math.sin((x*1.7-z*1.3)+t*2.7)*.022)*WA;
const waterU = {uT:{value:0},uA:{value:1},uS:SUNP,uSun:{value:SUN},uDeep:{value:new THREE.Color("#0f3b4f")},uShal:{value:new THREE.Color("#2f7f86")},uSky:{value:TOP},uHor:{value:HOR},uFog:{value:FOGC},uFN:{value:35},uFF:{value:230},uRip:{value:new THREE.Vector4(0,0,-99,0)}};
const water = new THREE.Mesh(new THREE.PlaneGeometry(600, 600, 160, 160), new THREE.ShaderMaterial({
 uniforms:waterU, fog:false,
 vertexShader:`uniform float uT,uA;uniform vec4 uRip;varying vec3 vW;varying vec3 vN;
 float h(vec2 p){float r=0.;float d=distance(p,uRip.xy);float a=uT-uRip.z;if(a>0.&&a<3.)r=sin(d*7.-a*9.)*.06*exp(-d*.6)*(1.-a/3.)*smoothstep(a*3.2+.3,a*3.2-.6,d);
  return (sin(p.x*.29+p.y*.17+uT*1.1)*.11+sin(-p.x*.21+p.y*.43+uT*1.4)*.07+sin(p.x*.83+p.y*.37+uT*2.1)*.035+sin((p.x*1.7-p.y*1.3)+uT*2.7)*.022)*uA+r;}
 void main(){vec4 w=modelMatrix*vec4(position,1.);float e=.06;float y=h(w.xz);float hx=h(w.xz+vec2(e,0.))-y;float hz=h(w.xz+vec2(0.,e))-y;vN=normalize(vec3(-hx/e,1.,-hz/e));w.y+=y;vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,
 fragmentShader:`uniform float uT,uA,uS,uFN,uFF;uniform vec3 uSun,uDeep,uShal,uSky,uHor,uFog;uniform vec4 uRip;varying vec3 vW;varying vec3 vN;
 float h(vec2 p){float r=0.;float d=distance(p,uRip.xy);float a=uT-uRip.z;if(a>0.&&a<3.)r=sin(d*7.-a*9.)*.06*exp(-d*.6)*(1.-a/3.)*smoothstep(a*3.2+.3,a*3.2-.6,d);
  return (sin(p.x*.29+p.y*.17+uT*1.1)*.11+sin(-p.x*.21+p.y*.43+uT*1.4)*.07+sin(p.x*.83+p.y*.37+uT*2.1)*.035+sin((p.x*1.7-p.y*1.3)+uT*2.7)*.022)*uA+r;}
 void main(){vec3 v=normalize(cameraPosition-vW);vec2 q=vW.xz;float e0=.04,y0=h(q);vec3 pn=normalize(vec3(-(h(q+vec2(e0,0.))-y0)/e0,1.,-(h(q+vec2(0.,e0))-y0)/e0));
  vec3 n=normalize(pn+vec3(sin(q.x*6.1+q.y*2.3+uT*3.)*.035+sin(q.y*8.7-q.x*3.1-uT*2.3)*.025+sin((q.x*13.+q.y*17.)+uT*4.1)*.012,0.,cos(q.y*7.3+q.x*1.7+uT*2.6)*.035+sin(q.x*10.9-q.y*4.4+uT*1.7)*.025+cos((q.x*15.-q.y*11.)-uT*3.7)*.012));
  float fr=pow(1.-max(dot(n,v),0.),4.);vec3 r=reflect(-v,n);vec3 sk=mix(uHor,uSky,clamp(r.y*1.6,0.,1.));
  vec3 c=mix(uShal,uDeep,clamp(length(q-vec2(0.,6.))/40.,0.,1.));c=mix(c,sk,clamp(fr*.9+.12,0.,1.));
  float sp=pow(max(dot(r,uSun),0.),260.)*2.2+pow(max(dot(r,uSun),0.),20.)*.18;c+=vec3(1.,.85,.6)*sp*uS;
  float d=distance(cameraPosition,vW);c=mix(c,uFog,smoothstep(uFN,uFF,d));gl_FragColor=vec4(c,1.);}`
}));
water.rotation.x = -Math.PI/2; scene.add(water);

// Пагорби й ліс
const hillM = new THREE.MeshStandardMaterial({color:"#557a4c", roughness:1, flatShading:true});
for(let i=0;i<9;i++){ const m=new THREE.Mesh(new THREE.IcosahedronGeometry(1,1), hillM); const x=-150+i*38+Math.random()*12; m.scale.set(26+Math.random()*16, 7+Math.random()*9, 14+Math.random()*6); m.position.set(x,-2,-120-Math.random()*25); scene.add(m); }
const treeG = (()=>{ const parts=[]; const tr=new THREE.CylinderGeometry(.12,.16,.9,6); tr.translate(0,.45,0); parts.push(tr);
 [[1.15,1.5,.55],[.9,1.3,1.35],[.62,1.1,2.05]].forEach(([r,h,y],i)=>{ const c=new THREE.ConeGeometry(r,h,8,1); c.rotateY(i*.4); c.translate(0,y+h/2,0); parts.push(c); });
 parts.forEach(g=>{ g.deleteAttribute("uv"); const n=g.attributes.position.count, col=new Float32Array(n*3); for(let i=0;i<n;i++){ const y=g.attributes.position.getY(i); const k=g===parts[0]?-1:Math.min(1,y/3.2); if(k<0){col[i*3]=.32;col[i*3+1]=.2;col[i*3+2]=.12;} else {col[i*3]=.55+k*.45;col[i*3+1]=.6+k*.4;col[i*3+2]=.55+k*.35;} } g.setAttribute("color",new THREE.BufferAttribute(col,3)); });
 return mergeGeometries(parts); })();
const trees = new THREE.InstancedMesh(treeG, new THREE.MeshStandardMaterial({color:"#ffffff",vertexColors:true,roughness:.9,flatShading:true,color:"#7d8f74"}), 340);
const tm = new THREE.Matrix4(), tq=new THREE.Quaternion(), ts=new THREE.Vector3(), tp=new THREE.Vector3();
for(let i=0;i<340;i++){ const x=-110+Math.random()*220, z=-62-Math.random()*26; const s=1+Math.random()*1.6; ts.set(s*1.15,s*(1.05+Math.random()*.5),s*1.15); tp.set(x,-.3,z); tm.compose(tp,tq,ts); trees.setMatrixAt(i,tm); trees.setColorAt(i,new THREE.Color().setHSL(.30+Math.random()*.07,.45,.17+Math.random()*.1)); }
scene.add(trees);
// листяні дерева між ялинами: круглі крони з кількох куль, теплі відтінки
{ const parts=[]; const tr=new THREE.CylinderGeometry(.13,.18,1.2,6); tr.translate(0,.6,0); parts.push(tr); [[0,1.9,0,.95],[.55,1.6,.2,.7],[-.5,1.65,-.15,.72],[.1,2.45,.1,.6]].forEach(([x,y,z,r])=>{ const b=new THREE.IcosahedronGeometry(r,1); b.translate(x,y,z); parts.push(b); });
  parts.forEach(g=>{ g.deleteAttribute("uv"); g.deleteAttribute("normal"); }); const dg=mergeGeometries(parts.map(g=>g.toNonIndexed())); dg.computeVertexNormals();
  const dec=new THREE.InstancedMesh(dg,new THREE.MeshStandardMaterial({color:"#9aa88a",roughness:.95,flatShading:true}),70);
  for(let i=0;i<70;i++){ const x=-100+Math.random()*200, z=-60-Math.random()*14; const s=1.1+Math.random()*1.1; ts.set(s,s*(.9+Math.random()*.3),s); tq.setFromEuler(new THREE.Euler(0,Math.random()*6,0)); tp.set(x,-.3,z); tm.compose(tp,tq,ts); dec.setMatrixAt(i,tm); dec.setColorAt(i,new THREE.Color().setHSL(.2+Math.random()*.1,.42,.22+Math.random()*.1)); }
  tq.identity(); scene.add(dec); }
// Бічні береги
const bankM = new THREE.MeshStandardMaterial({color:"#5f7d3a",roughness:1,flatShading:true});
[[-15,-6],[16,-9]].forEach(([x,z])=>{const b=new THREE.Mesh(new THREE.SphereGeometry(1,16,8),bankM);b.scale.set(9,1.3,16);b.position.set(x,-.6,z);scene.add(b)});
// Очерет
const reedG = new THREE.CylinderGeometry(.018,.03,1,4); reedG.translate(0,.5,0);
const reeds = new THREE.InstancedMesh(reedG, new THREE.MeshStandardMaterial({color:"#7c8a3c",roughness:.8}), 220);
const headG = new THREE.CapsuleGeometry(.04,.18,3,6); const heads = new THREE.InstancedMesh(headG, new THREE.MeshStandardMaterial({color:"#5a3a1e",roughness:.9}), 60);
const REED=[]; for(let i=0;i<220;i++){ const side=i%2?1:-1; const x=side*(5.2+Math.random()*4.5), z=1.5-Math.random()*13, h=1.1+Math.random()*1.4; REED.push({x,z,h,ph:Math.random()*6,head:i<60}); }
function placeReeds(t){ for(let i=0;i<REED.length;i++){ const r=REED[i]; const sw=Math.sin(t*1.3+r.ph)*.07+Math.sin(t*.4+r.x)*.04; tq.setFromEuler(new THREE.Euler(sw,0,sw*.6)); ts.set(1,r.h,1); tp.set(r.x,-.1,r.z); tm.compose(tp,tq,ts); reeds.setMatrixAt(i,tm);
  if(r.head){ const hp=new THREE.Vector3(0,r.h*.92,0).applyQuaternion(tq).add(tp); ts.set(1,1,1); tm.compose(hp,tq,ts); heads.setMatrixAt(i,tm); } }
 reeds.instanceMatrix.needsUpdate=true; heads.instanceMatrix.needsUpdate=true; }
scene.add(reeds, heads);
// Латаття
const padM = new THREE.MeshStandardMaterial({color:"#3f7f3a",roughness:.7,side:THREE.DoubleSide});
const PADS=[]; for(let i=0;i<14;i++){ const g=new THREE.CircleGeometry(.35+Math.random()*.25,20,.35,Math.PI*2-.5); const m=new THREE.Mesh(g,padM); m.rotation.x=-Math.PI/2; m.rotation.z=Math.random()*6; const x=(i%2?1:-1)*(2.8+Math.random()*3), z=-1-Math.random()*9; m.position.set(x,0,z); scene.add(m); PADS.push(m);
 if(i%4===0){ const f=new THREE.Mesh(new THREE.ConeGeometry(.12,.14,8,1,true),new THREE.MeshStandardMaterial({color:"#fff5f8",side:THREE.DoubleSide,emissive:"#553344",emissiveIntensity:.2})); f.position.y=.06; f.rotation.x=Math.PI; m.add(f); f.rotation.set(Math.PI/2,0,0); } }
// Місток
const woodM = new THREE.MeshStandardMaterial({color:"#8a5a33",roughness:.85});
for(let i=0;i<14;i++){ const p=new THREE.Mesh(new THREE.BoxGeometry(2.6,.08,.3),woodM.clone()); p.material.color.offsetHSL(0,0,(Math.random()-.5)*.08); p.position.set(0,.45,9.6-i*.34); scene.add(p); }
[[-1.2,5.3],[1.2,5.3],[-1.2,8],[1.2,8]].forEach(([x,z])=>{const c=new THREE.Mesh(new THREE.CylinderGeometry(.09,.1,2.2,8),woodM);c.position.set(x,-.5,z);scene.add(c)});
// Хмари
function softTex(){ const c=document.createElement("canvas"); c.width=c.height=128; const g=c.getContext("2d"); for(let i=0;i<14;i++){ const x=30+Math.random()*68,y=45+Math.random()*38;const r=Math.min(14+Math.random()*24,x-2,126-x,y-2,126-y); const gr=g.createRadialGradient(x,y,0,x,y,r); gr.addColorStop(0,"rgba(255,255,255,.9)"); gr.addColorStop(1,"rgba(255,255,255,0)"); g.fillStyle=gr; g.beginPath(); g.arc(x,y,r,0,7); g.fill(); } const t=new THREE.CanvasTexture(c); t.colorSpace=THREE.SRGBColorSpace; return t; }
const CLOUDS=[]; for(let i=0;i<9;i++){ const s=new THREE.Sprite(new THREE.SpriteMaterial({map:softTex(),transparent:true,opacity:.85,fog:false,depthWrite:false,color:"#fff4ea"})); s.scale.set(70+Math.random()*50,30+Math.random()*16,1); s.position.set(-220+i*55+Math.random()*20,45+Math.random()*35,-300-Math.random()*60); scene.add(s); CLOUDS.push(s); }
// Птахи
const BIRDS=[]; for(let i=0;i<4;i++){ const g=new THREE.BufferGeometry(); g.setAttribute("position",new THREE.Float32BufferAttribute([-.6,0,0, 0,0,0, 0,0,0, .6,0,0],3)); const l=new THREE.LineSegments(g,new THREE.LineBasicMaterial({color:"#2b2b33",fog:false})); l.position.set(-60-i*9,24+i*2.5,-90-i*4); l.scale.setScalar(1.6); scene.add(l); BIRDS.push({l,ph:i*1.3}); }

// Вудка, волосінь, поплавець
const rod = new THREE.Group(); scene.add(rod);
const rodLen = 4.6;
const rodMesh = new THREE.Mesh(new THREE.CylinderGeometry(.012,.032,rodLen,8), new THREE.MeshStandardMaterial({color:"#7a4a24",roughness:.45,metalness:.15})); rodMesh.position.y=rodLen/2; rod.add(rodMesh);
const reel = new THREE.Mesh(new THREE.CylinderGeometry(.08,.08,.08,16), new THREE.MeshStandardMaterial({color:"#9aa3ad",metalness:.8,roughness:.3})); reel.rotation.z=Math.PI/2; reel.position.set(.06,.6,0); rod.add(reel);
rod.position.set(1.45, .55, 6.4); rod.rotation.set(-1.05, .32, .16);
const tip = new THREE.Object3D(); tip.position.y = rodLen; rod.add(tip);
const LINE_N = 40; const lineG = new THREE.BufferGeometry(); lineG.setAttribute("position", new THREE.Float32BufferAttribute(new Float32Array(LINE_N*3),3));
const line = new THREE.Line(lineG, new THREE.LineBasicMaterial({color:"#f1f1f1",transparent:true,opacity:.75})); scene.add(line);
const bob = new THREE.Group(); scene.add(bob);
const bt = new THREE.Mesh(new THREE.SphereGeometry(.09,16,8,0,Math.PI*2,0,Math.PI/2), new THREE.MeshStandardMaterial({color:"#ff2d2d",roughness:.4,emissive:"#550000"}));
const bb = new THREE.Mesh(new THREE.SphereGeometry(.09,16,8,0,Math.PI*2,Math.PI/2,Math.PI/2), new THREE.MeshStandardMaterial({color:"#ffffff",roughness:.4}));
const bs = new THREE.Mesh(new THREE.CylinderGeometry(.012,.012,.16,6), new THREE.MeshStandardMaterial({color:"#ff2d2d"})); bs.position.y=.14;
bob.add(bt,bb,bs); bob.scale.setScalar(2.2);
// Тінь риби під водою
const shadow = new THREE.Mesh(new THREE.CircleGeometry(.5,24), new THREE.MeshBasicMaterial({color:"#06212b",transparent:true,opacity:0,depthWrite:false}));
shadow.rotation.x=-Math.PI/2; shadow.scale.set(1.8,.6,1); scene.add(shadow);
// Бризки
const SPL_N=140; const splG=new THREE.BufferGeometry(); const splP=new Float32Array(SPL_N*3), splV=new Float32Array(SPL_N*3), splL=new Float32Array(SPL_N);
splG.setAttribute("position",new THREE.BufferAttribute(splP,3));
const dotC=document.createElement("canvas"); dotC.width=dotC.height=32; { const g=dotC.getContext("2d"),gr=g.createRadialGradient(16,16,0,16,16,16); gr.addColorStop(0,"rgba(255,255,255,1)"); gr.addColorStop(1,"rgba(255,255,255,0)"); g.fillStyle=gr; g.fillRect(0,0,32,32); }
const splash = new THREE.Points(splG, new THREE.PointsMaterial({size:.12,map:new THREE.CanvasTexture(dotC),transparent:true,depthWrite:false,color:"#e6f6ff"})); scene.add(splash);
let splI=0; function doSplash(p,n,pow){ for(let k=0;k<n;k++){ const i=(splI++)%SPL_N; splP[i*3]=p.x; splP[i*3+1]=p.y+.02; splP[i*3+2]=p.z; const a=Math.random()*6.28, s=(.6+Math.random())*(pow||1); splV[i*3]=Math.cos(a)*s*.9; splV[i*3+1]=1.6+Math.random()*2.2*(pow||1); splV[i*3+2]=Math.sin(a)*s*.9; splL[i]=1; } }
const RINGS=[]; function ring(p){ const m=new THREE.Mesh(new THREE.RingGeometry(.9,1,40),new THREE.MeshBasicMaterial({color:"#ffffff",transparent:true,opacity:.6,depthWrite:false})); m.rotation.x=-Math.PI/2; m.position.set(p.x,.03,p.z); m.scale.setScalar(.1); scene.add(m); RINGS.push({m,t:0}); waterU.uRip.value.set(p.x,p.z,clock.getElapsedTime(),0); }

// Модель риби
/* ---- риба: тіло з перерізів (не куля), луска й бічна лінія на текстурі, плавці з променями, очі з полиском ----
   Форма кожного виду своя: d — висота тіла, hump — горб, snout — гострота морди, th — товщина, tail — форма хвоста */
const SHAPE={
 plitka:{d:.30,hump:.10,snout:.45,th:.42,tail:"fork",eye:"#c92a2a",fin:"#d9622b",dors:[.45,.62,.22],anal:[.22,.36,.12],pel:1},
 karas:{d:.48,hump:.18,snout:.38,th:.40,tail:"notch",eye:"#d4a017",fin:"#9a6a1c",dors:[.30,.66,.20],anal:[.18,.30,.12],pel:1},
 okun:{d:.36,hump:.30,snout:.55,th:.45,tail:"fork",eye:"#e8a317",fin:"#e8592c",dors:[.28,.72,.26],spiny:1,anal:[.20,.32,.13],pel:1,stripes:6},
 lyashch:{d:.56,hump:.30,snout:.50,th:.28,tail:"fork",eye:"#e3c27a",fin:"#6b5a3a",dors:[.48,.62,.26],anal:[.10,.48,.14],pel:1},
 korop:{d:.38,hump:.22,snout:.40,th:.46,tail:"fork",eye:"#d4a017",fin:"#7a4a12",dors:[.25,.70,.16],anal:[.18,.30,.12],pel:1,barb:2,bigScale:1},
 sudak:{d:.25,hump:.08,snout:.70,th:.40,tail:"fork",eye:"#bfc7c0",fin:"#7d8574",dors:[.25,.72,.22],spiny:1,anal:[.16,.30,.12],pel:1,stripes:8,spotsFin:1},
 shchuka:{d:.19,hump:.02,snout:.95,th:.50,tail:"fork",eye:"#e8c547",fin:"#8a6a2a",dors:[.10,.28,.18],anal:[.10,.26,.14],pel:1,spots:1,duck:1},
 som:{d:.22,hump:.04,snout:.20,th:.72,tail:"round",eye:"#d4b04a",fin:"#3b362a",dors:[.62,.70,.10],anal:[.04,.58,.10],pel:1,barb:6,flatHead:1},
 zolota:{d:.46,hump:.16,snout:.40,th:.40,tail:"veil",eye:"#f3e6c0",fin:"#ff922b",dors:[.30,.66,.24],anal:[.18,.30,.14],pel:1,gold:1}
};
function fishTex(F,S){ const c=document.createElement("canvas"); c.width=512; c.height=256; const g=c.getContext("2d");
 const gr=g.createLinearGradient(0,0,0,256); gr.addColorStop(0,F.c[0]); gr.addColorStop(.38,F.c[0]); gr.addColorStop(.62,F.c[1]); gr.addColorStop(1,"#fbfaf4"); g.fillStyle=gr; g.fillRect(0,0,512,256);
 if(S.gold){ const s=g.createLinearGradient(0,0,512,0); s.addColorStop(0,"rgba(255,220,120,.25)"); s.addColorStop(.6,"rgba(255,255,255,.15)"); s.addColorStop(1,"rgba(255,200,80,.3)"); g.fillStyle=s; g.fillRect(0,0,512,256); }
 if(S.stripes){ g.fillStyle="rgba(15,22,10,.55)"; for(let i=0;i<S.stripes;i++){ const x=70+i*(330/S.stripes); g.beginPath(); g.moveTo(x,0); g.quadraticCurveTo(x+14,60,x+4,118); g.lineTo(x+18,118); g.quadraticCurveTo(x+30,60,x+20,0); g.fill(); } }
 if(S.spots){ for(let i=0;i<120;i++){ const x=40+Math.random()*440,y=24+Math.random()*130; g.fillStyle=`rgba(${F.id==="som"?"20,18,12":"235,240,190"},${.35+Math.random()*.3})`; g.beginPath(); g.ellipse(x,y,5+Math.random()*7,3+Math.random()*4,Math.random(),0,7); g.fill(); } }
 // луска: дрібні дуги з напівпрозорим краєм, на череві світліші
 const sc=S.bigScale?18:9; g.lineWidth=S.bigScale?2.2:1.2;
 for(let y=sc;y<236;y+=sc*.72) for(let x=((y/sc)|0)%2*sc*.5+40;x<470;x+=sc){ const a=y<120?.28:.14; g.strokeStyle=`rgba(0,0,0,${a})`; g.beginPath(); g.arc(x,y,sc*.62,.15*Math.PI,.85*Math.PI); g.stroke(); g.strokeStyle=`rgba(255,255,255,${a*.9})`; g.beginPath(); g.arc(x,y-1.5,sc*.55,.25*Math.PI,.75*Math.PI); g.stroke(); }
 // бічна лінія й зябра
 g.strokeStyle="rgba(30,30,20,.45)"; g.lineWidth=2; g.beginPath(); g.moveTo(30,112); g.bezierCurveTo(160,96,320,88,410,82); g.stroke();
 g.strokeStyle="rgba(0,0,0,.35)"; g.lineWidth=4; g.beginPath(); g.arc(470,128,70,Math.PI*.62,Math.PI*1.38); g.stroke();
 g.strokeStyle="rgba(255,255,255,.35)"; g.lineWidth=2; g.beginPath(); g.arc(466,128,70,Math.PI*.64,Math.PI*1.36); g.stroke();
 // морда трохи темніша, хвостове стебло затінене
 let r=g.createLinearGradient(400,0,512,0); r.addColorStop(0,"rgba(0,0,0,0)"); r.addColorStop(1,"rgba(0,0,0,.25)"); g.fillStyle=r; g.fillRect(400,0,112,256);
 const t=new THREE.CanvasTexture(c); t.colorSpace=THREE.SRGBColorSpace; t.anisotropy=4; return t; }
function finTex(col){ const c=document.createElement("canvas"); c.width=c.height=128; const g=c.getContext("2d"); g.fillStyle=col; g.fillRect(0,0,128,128);
 g.strokeStyle="rgba(0,0,0,.35)"; g.lineWidth=2; for(let x=4;x<128;x+=10){ g.beginPath(); g.moveTo(x,0); g.lineTo(x,128); g.stroke(); }
 g.strokeStyle="rgba(255,255,255,.25)"; g.lineWidth=1; for(let x=8;x<128;x+=10){ g.beginPath(); g.moveTo(x,0); g.lineTo(x,128); g.stroke(); }
 const t=new THREE.CanvasTexture(c); t.colorSpace=THREE.SRGBColorSpace; t.wrapS=t.wrapT=THREE.RepeatWrapping; return t; }
function bodyGeo(S,L,lite){ const M=lite?22:44,N=lite?14:28,pos=[],uv=[],idx=[]; const len=1.6*L, peduncle=.13;
 const prof=u=>{ const head=Math.pow(Math.max(0,1-u),.30+S.snout*.45), tail=Math.pow(u,.55); return Math.max(peduncle*(1-u*2),head*tail*1.75); };
 for(let i=0;i<=M;i++){ const u=i/M, x=-len/2+u*len, h=S.d*L*prof(u), yt=h*(1+S.hump*Math.sin(Math.PI*u)), yb=h*(1-S.hump*.35), w=h*S.th*(S.flatHead&&u>.7?1.6:1)*(S.duck&&u>.85?.7:1);
  for(let j=0;j<=N;j++){ const a=j/N*Math.PI*2, ca=Math.cos(a), sa=Math.sin(a); const y=ca>0?ca*yt:ca*yb; pos.push(x,y,sa*w); uv.push(u,1-(1-ca)/2); } }
 for(let i=0;i<M;i++) for(let j=0;j<N;j++){ const a=i*(N+1)+j,b=a+N+1; idx.push(a,b,a+1,b,b+1,a+1); }
 const g=new THREE.BufferGeometry(); g.setAttribute("position",new THREE.Float32BufferAttribute(pos,3)); g.setAttribute("uv",new THREE.Float32BufferAttribute(uv,2)); g.setIndex(idx); g.computeVertexNormals(); g.userData.prof=prof; return g; }
function finMesh(pts,mat,sx){ const s=new THREE.Shape(); s.moveTo(pts[0][0],pts[0][1]); for(let i=1;i<pts.length;i++){ const p=pts[i]; if(p.length===4) s.quadraticCurveTo(p[0],p[1],p[2],p[3]); else s.lineTo(p[0],p[1]); } const g=new THREE.ShapeGeometry(s,12);
 const uv=g.attributes.uv; for(let i=0;i<uv.count;i++) uv.setXY(i,uv.getX(i)*(sx||4),uv.getY(i)*4); return new THREE.Mesh(g,mat); }
function makeFish(F,lite){ /* lite — легша риба для зграї: менше трикутників, простіший матеріал */ const S=SHAPE[F.id]||SHAPE[F.boss&&F.boss.base]||SHAPE.karas, g=new THREE.Group(), L=(F.long||1)*(F.big||1), len=1.6*L;
 const hi=!lowQ&&!lite, M=hi?THREE.MeshPhysicalMaterial:THREE.MeshStandardMaterial;
 const mat=new M(Object.assign({map:fishTex(F,S),roughness:.42,metalness:S.gold||F.gold?.45:.12,emissive:S.gold?"#5a2200":"#000",emissiveIntensity:S.gold?.25:0},hi?{clearcoat:.8,clearcoatRoughness:.28}:{}));
 const geo=bodyGeo(S,L,lite), body=new THREE.Mesh(geo,mat); g.add(body); const prof=geo.userData.prof, H=u=>S.d*L*prof(u);
 const finCol=F.fin||S.fin, finM=new THREE.MeshStandardMaterial({map:finTex(finCol),roughness:.55,side:THREE.DoubleSide,transparent:true,opacity:.86,depthWrite:false});
 const X=u=>-len/2+u*len, top=u=>H(u)*(1+S.hump*Math.sin(Math.PI*u)), bot=u=>-H(u)*(1-S.hump*.35);
 // спинний плавець (у окуня й судака колючий: зубці)
 { const [a,b,hh]=S.dors, x0=X(a),x1=X(b),y0=top(a)*.92,y1=top(b)*.92, h=hh*L; const pts=[[x0,y0]];
   if(S.spiny){ const n=9; for(let k=1;k<=n;k++){ const xx=x0+(x1-x0)*k/n, yy=y0+(y1-y0)*k/n; pts.push([xx-(x1-x0)/n*.5,yy+h*(1-.35*k/n)]); pts.push([xx,yy+h*.55*(1-.3*k/n)]); } pts.push([x1,y1]); }
   else pts.push([x0+(x1-x0)*.25,y0+h*1.05],[x0+(x1-x0)*.55,y0+h*.95,x1,y1]); const d=finMesh(pts,finM); g.add(d); }
 // анальний
 { const [a,b,hh]=S.anal, x0=X(a),x1=X(b),y0=bot(a)*.9,y1=bot(b)*.9,h=hh*L; g.add(finMesh([[x0,y0],[x0+(x1-x0)*.2,y0-h],[x0+(x1-x0)*.6,y0-h*.8,x1,y1]],finM)); }
 // грудні й черевні (пара з боків, трохи врізнобіч)
 [-1,1].forEach(sd=>{ const p=finMesh([[0,0],[-.16*L,-.09*L],[-.24*L,.01*L,-.02*L,.04*L]],finM); p.position.set(X(.74),bot(.74)*.35,sd*H(.74)*S.th*.95); p.rotation.set(sd*.5,sd*.35,-.35); g.add(p);
   const v=finMesh([[0,0],[-.13*L,-.1*L],[-.18*L,-.01*L,-.01*L,.02*L]],finM); v.position.set(X(.5),bot(.5)*.85,sd*H(.5)*S.th*.6); v.rotation.set(sd*.7,0,-.2); g.add(v); });
 // хвіст: вилка, виїмка, круглий чи вуаль (золота рибка)
 const tail=new THREE.Group(), th=Math.max(H(.0),.05*L)*1.2, ts=(S.tail==="veil"?1.9:1)*L;
 const T=S.tail==="round"?[[0,th*.4],[-.34*ts,.3*ts,-.34*ts,0],[-.34*ts,-.3*ts,0,-th*.4]]:S.tail==="notch"?[[0,th*.4],[-.36*ts,.3*ts],[-.28*ts,0],[-.36*ts,-.3*ts],[0,-th*.4]]:S.tail==="veil"?[[0,th*.3],[-.35*ts,.42*ts,-.42*ts,.2*ts],[-.3*ts,0],[-.42*ts,-.2*ts],[-.35*ts,-.42*ts,0,-th*.3]]:[[0,th*.4],[-.42*ts,.36*ts],[-.24*ts,.02*ts],[-.42*ts,-.36*ts],[0,-th*.4]];
 const tf=finMesh(T,finM,3); tail.add(tf); tail.position.x=X(.015); g.add(tail);
 // очі: райдужка кольору виду, зіниця, блиск
 const eu=F.id==="zolota"?.76:S.snout<.45?.82:.86, ex=X(eu), ey=top(eu)*.3, ez=H(eu)*S.th*.92, er=Math.max(.045,.06*Math.sqrt(L))*(F.id==="zolota"?1.1:1);
 [-1,1].forEach(sd=>{ const eye=new THREE.Group(); const iris=new THREE.Mesh(new THREE.SphereGeometry(er,16,12),new THREE.MeshStandardMaterial({color:S.eye,roughness:.3,metalness:.2})); eye.add(iris);
   const pup=new THREE.Mesh(new THREE.SphereGeometry(er*.6,14,10),new THREE.MeshStandardMaterial({color:"#050505",roughness:.05})); pup.position.z=sd*er*.5; eye.add(pup);
   const gl=new THREE.Mesh(new THREE.SphereGeometry(er*.18,8,6),new THREE.MeshBasicMaterial({color:"#ffffff"})); gl.position.set(er*.25,er*.3,sd*er*.95); eye.add(gl); eye.scale.z=.55; eye.position.set(ex,ey,sd*Math.max(ez-er*(S.d>.44?1:.6),ez*.35)); g.add(eye); });
 // вуса в коропа й сома
 if(S.barb){ const bm=new THREE.MeshStandardMaterial({color:F.c[0],roughness:.6}); for(let k=0;k<S.barb;k++){ const sd=k%2?1:-1, ln=(S.barb>2?.55:.16)*L*(k<2?1:.6); const cv=new THREE.CatmullRomCurve3([new THREE.Vector3(0,0,0),new THREE.Vector3(ln*.4,-ln*.15,sd*ln*.3),new THREE.Vector3(ln*.8,-ln*.45,sd*ln*.6),new THREE.Vector3(ln,-ln*.8,sd*ln*.7)]);
   const w=new THREE.Mesh(new THREE.TubeGeometry(cv,10,.008*L+.004,5),bm); w.position.set(X(.97),bot(.97)*.2-k*.01,sd*.02); w.rotation.y=Math.PI*(k<2?0:.15*sd); g.add(w); } }
 const mouth=new THREE.Object3D(); mouth.position.set(len/2-.02*L,bot(.98)*.1,0); g.add(mouth); g.userData.mouth=mouth;
 g.traverse(o=>{ if(o.isMesh){ o.castShadow=false; } }); g.userData.tail=tail; return g; }


/* ================== СТАН ГРИ ================== */
let K = +(new URLSearchParams(location.search).get("k")) || ls.get("ryb-k",3); if(!GR[K]) K=3;
const mob=$("#mob");
const SAVE = Object.assign({caught:{},total:0,lost:0,best:{},xp:0,junk:{},trophy:{},bossCD:0}, ls.get("ryb-save",{}));
let FREE=(()=>{try{return sessionStorage.getItem("ryb-mode")}catch(e){return null}})(); /* null — ще не вибрано; "1" — вільно; "0" — місії */
const isFree=()=>FREE==="1", isRun=()=>FREE==="2"; /* "2" — на час */
/* ⚡ сила трофея (site/syla.js): helped — рибу витягнуто завдяки силі, тоді вона є в садку, але в залік учителеві не йде */
let SY="", saved=false, helped=false, xtra=0;
const sila=()=>window.SYLA?SYLA.kind("rybalka"):"";
let state="idle", bait="", baitPos=0, text="", pos=0, errs=0, tLeft=0, tMax=0, curF=null, fish=null, fishT=0, castT=0, nibble=0, t0Reel=0, phase=0, phases=[], typedAll=0;
const bobTarget=new THREE.Vector3(0,0,-9), bobPos=new THREE.Vector3(0,0,-9);
const clock=new THREE.Clock();
const ui={ msg:$("#msg"), tgt:$("#tgt"), hint:$("#hint"), bar:$("#bar"), barI:$("#bar i"), btn:$("#cast"), lay:$("#lay") };

/* ---- рівні: що більше улову, то хитріша риба ---- */
const lvl=()=>Math.min(12,1+Math.floor(SAVE.xp/3));
function diff(){ const L=lvl(); return { m:Math.max(.6,1-(L-1)*.04), bait:Math.min(4,GR[K].bait+(L>=5?1:0)+(L>=9?1:0)), errK:Math.max(.16,.35-(L-1)*.016), L }; }
/* ---- боси й мотлох ---- */
const BOSSES=[
 {id:"tsar",n:"Цар-Щука",base:"shchuka",s:2.0,crown:1,w:[14,20],say:"👑 Це сама Цар-Щука! Три ривки — не відпускай!"},
 {id:"taras",n:"Сом Тарас",base:"som",s:1.35,w:[45,70],say:"🐋 Клює старий Сом Тарас — найбільший у цьому озері!"},
 {id:"almaz",n:"Діамантовий Короп",base:"korop",s:2.0,shiny:1,w:[10,14],say:"💎 Діамантовий Короп! Його бачили лише в легендах…"}];
const JUNK=[
 {id:"chobit",n:"Старий черевик",e:"👢",joke:"Хтось загубив його років сорок тому. Тепер у тебе є пара… майже."},
 {id:"banka",n:"Бляшанка",e:"🥫",joke:"Сміття в озері — погано. Ти щойно його прибрав! ♻️"},
 {id:"vodorosti",n:"Жмут водоростей",e:"🌿",joke:"Ну хоч гачок не порожній 😅"},
 {id:"shyna",n:"Велосипедна шина",e:"🛞",joke:"Тепер у когось буде запасне колесо."},
 {id:"plyashka",n:"Пляшка із запискою",e:"🍾",note:1}];
const NOTES=["Розкладку QWERTY придумали ще для друкарських машинок у XIX столітті.","Українську розкладку часто називають ЙЦУКЕН — за першими літерами верхнього ряду.","Біт — це найменша одиниця інформації: 0 або 1.","Перший відомий вірус для персональних комп'ютерів з'явився у 1986 році.","Майстри друку набирають текст наосліп: дивляться на екран, а не на клавіші.","Комбінація Ctrl+Z скасовує останню дію — рятівна кнопка!","Найшвидші друкарі світу набирають понад 200 слів за хвилину.","Пробіл — найчастіше натискана клавіша на клавіатурі.","Пальці на клавішах А і О — це «домашня позиція». На них є горбики!","Перший комп'ютерний «баг» був справжнім метеликом, що застряг у реле в 1947 році.","Слово «пароль» має бути довгим: фраза з чотирьох слів надійніша за «12345».","Літеру Ґ повернули в український правопис у 1990 році."];
function bossDue(){ if(isFree()) return null; const L=lvl(); if(L<3||L%3!==0) return null; if(SAVE.trophy["L"+L]) return null; if(SAVE.bossCD>0) return null; return L>=12?BOSSES[Math.floor(Math.random()*3)]:BOSSES[(L/3-1)%3]; }
let FORCE=null;
function pickJunk(){ SAVE.dry=0; let J; const unseen=JUNK.filter(j=>!SAVE.junk[j.id]);
 if(!Object.keys(SAVE.junk).length) J=JUNK[0]; else if(unseen.length&&Math.random()<.7) J=unseen[Math.floor(Math.random()*unseen.length)]; else J=JUNK[Math.floor(Math.random()*JUNK.length)];
 return {junk:J,id:J.id,n:J.n,tier:0}; }
function pickCatch(){ if(FORCE&&FORCE!=="junk"){ const F=FISH.find(f=>f.id===FORCE); FORCE=null; if(F) return F; } if(FORCE==="junk"){FORCE=null;const J=JUNK[4];return {junk:J,id:J.id,n:J.n,tier:0};} const b=bossDue(); if(b){ const F=FISH.find(f=>f.id===b.base); return Object.assign({},F,{boss:b,id:b.id,n:b.n,w:b.w}); }
 SAVE.dry=(SAVE.dry||0)+1;
 if(SAVE.dry>=7||(SAVE.dry>=2&&Math.random()<.15)) return pickJunk();
 return pickFish(); }
function pickFish(){ const L=lvl(),r=Math.random(); let p0=K<=2?.62:K===3?.45:.35, p2=K<=2?.08:K===3?.15:.25; p0=Math.max(.15,p0-(L-1)*.035); p2=Math.min(.5,p2+(L-1)*.025)+(SY==="uda"?.15:0);
 const tier = r<p0?0:r<1-p2?1:2; let pool=FISH.filter(f=>f.tier===tier); const tot=pool.reduce((s,f)=>s+f.r,0); let x=Math.random()*tot; for(const f of pool){ x-=f.r; if(x<=0) return f; } return pool[0]; }
const RECENTS=ls.get("ryb-recent",{});
function pickText(F,tierOverride){ const tr=tierOverride??F.tier, arr=[...new Set(GR[K].t[tr])], RECENT=RECENTS[K+"-"+tr]||(RECENTS[K+"-"+tr]=[]); const keep=Math.min(arr.length-2,Math.ceil(arr.length*.7)); let cand=arr.filter(x=>!RECENT.includes(x)); if(!cand.length) cand=arr.slice();
 const weak=weakLetters(4); const scored=cand.map(x=>({x,w:Math.min(2,[...x.toLowerCase()].filter(c=>weak.includes(c)).length)*.6+Math.random()*3})); scored.sort((a,b)=>b.w-a.w); const r=scored[0].x;
 RECENT.push(r); while(RECENT.length>keep) RECENT.shift(); ls.set("ryb-recent",RECENTS); return r; }
function pickBait(){ const n=diff().bait; const pool=[...GR[K].pool]; const weak=weakLetters(4).filter(c=>pool.includes(c)); let s=""; for(let i=0;i<n;i++){ const p=(weak.length&&Math.random()<.45)?weak:pool; s+=p[Math.floor(Math.random()*p.length)]; } return s; }

function paintTarget(str,p,cls){ ui.tgt.className="tgt"+(cls?" "+cls:""); let h="",i=0; for(const tok of str.match(/ +|[^ ]+/g)||[]){ const part=[...tok].map(c=>{ const k=i++; return `<span class="${k<p?"d":k===p?"c":""}">${c===" "?" ":c.replace(/[<&]/g,"")}</span>`; }).join(""); h+= tok[0]===" "? part : `<span class="w">${part}</span>`; } ui.tgt.innerHTML=h; hintFor(str[p]); }
function hintFor(ch){ if(ch==null){ ui.hint.textContent=""; return; } const t=codeFor(ch); if(!t){ ui.hint.textContent=""; return; } const f=FG[t.c]; ui.hint.innerHTML=`Наступна: <b>${ch===" "?"Пробіл":ch.toUpperCase()}</b>${t.sh?" + Shift":""}${f?` · ${FING[f]}`:""}`; }
function say(t,bad){ ui.msg.textContent=t; ui.msg.className="msg"+(bad?" bad":""); }
const bossEl=document.createElement("div"); bossEl.className="boss"; bossEl.hidden=true; document.body.append(bossEl);
function bossHud(){ if(!curF||!curF.boss){ bossEl.hidden=true; return; } bossEl.hidden=false; bossEl.innerHTML=`<b>${curF.boss.n}</b> <span>${"❤️".repeat(phases.length-phase)}${"🖤".repeat(phase)}</span>`; }

function cast(){ if(state!=="idle"&&state!=="done") return; ac(); clearFish(); $("#card").hidden=true;
 state="cast"; castT=0; SFX.cast(); bobTarget.set((Math.random()-.5)*4.5,0,-7.5-Math.random()*5); ui.btn.hidden=true; say("Закидаємо вудку…"); ui.tgt.innerHTML=""; ui.hint.textContent=""; ui.bar.hidden=true; }
function startWait(){ state="wait"; bait=pickBait(); baitPos=0; nibble=0; SY=sila(); saved=helped=false; curF=pickCatch(); if(SAVE.bossCD>0&&!curF.boss){ SAVE.bossCD--; ls.set("ryb-save",SAVE); }
 say(curF.boss?"Вода дивно хвилюється… Набери приманку 🪱":(SY==="pid"?`🧭 Клює: ${curF.junk?"щось дивне":curF.n}! Набери приманку 🪱`:"Набери приманку — і риба почне клювати 🪱")); paintTarget(bait,0,"bait");
 shadow.material.opacity=0; shadow.scale.set(curF.boss?4:1.8,curF.boss?1.3:.6,1); shadow.position.set(bobPos.x+(Math.random()-.5)*6,-.04,bobPos.z-5); }
function startReel(){ state="reel"; const d=diff(); pos=0; errs=0; phase=0; typedAll=0;
 phases = curF.boss ? [...GR[K].t[2]].sort(()=>Math.random()-.5).slice(0,3) : [pickText(curF)];
 text=phases[0]; tMax=isFree()?Infinity:(curF.boss?3:4)+text.length*GR[K].spc*d.m*(curF.junk?1.3:curF.boss?.95:curF.rare?.85:1); more(); tLeft=tMax; t0Reel=performance.now();
 SFX.bell(); say(curF.boss?curF.boss.say:curF.junk?"🎣 Клює! Щось важке й дивне… Тягни:":isFree()?`🎣 Клює! ${curF.rare?"Це щось велике! ":""}Тягни — набирай без поспіху:`:`🎣 Клює! ${curF.rare?"Це щось велике! ":""}Тягни — набирай швидко:`); paintTarget(text,0,"reel"); ui.bar.hidden=isFree(); bossHud();
 fish = curF.junk ? makeJunk(curF.junk) : makeFish(curF); if(curF.boss){ fish.userData.s=curF.boss.s; fish.userData.boss=1; bossLook(fish,curF.boss); camShake=.6; }
 fish.position.set(bobPos.x,-.35,bobPos.z); fish.scale.setScalar(.01); scene.add(fish); fishT=0; doSplash(bobPos,curF.boss?50:18,curF.boss?1.2:.6); ring(bobPos); SFX.splash(); }
function more(){ xtra=0; if(SY==="chas"&&isFinite(tMax)){ xtra=tMax*.25; tMax+=xtra; } }
function nextPhase(){ if(tLeft<xtra) helped=true; typedAll+=text.length; phase++; bossHud(); fish.userData.br=1.2; doSplash(fish.position,40,1.1); ring(fish.position); SFX.splash(); camShake=.5;
 text=phases[phase]; pos=0; tMax=3+text.length*GR[K].spc*diff().m*.95; more(); tLeft=tMax; say(`Ривок ${phase+1} з ${phases.length}! Не відпускай!`); paintTarget(text,0,"reel"); }
function caught(){ if(isFinite(tMax)&&tLeft<xtra) helped=true; state="jump"; fishT=0; SFX.win(); bossEl.hidden=true; ui.bar.hidden=true; ui.hint.textContent="";
 const sec=(performance.now()-t0Reel)/1000, cpm=Math.round((typedAll+text.length)/sec*60); if(!isFree()) SAVE.best.cpm=Math.max(SAVE.best.cpm||0,cpm);
 doSplash(fish.position,curF.boss?120:60,curF.boss?1.6:1.2); ring(fish.position); SFX.splash();
 if(curF.junk){ const J=curF.junk; SAVE.junk[J.id]=(SAVE.junk[J.id]||0)+1; ls.set("ryb-save",SAVE); setTimeout(()=>showJunk(J),900); updHud(); return; }
 const L0=lvl(); const w=+(curF.w[0]+Math.random()*(curF.w[1]-curF.w[0])).toFixed(curF.w[1]<1?2:1);
 let isRec=false,isNew=false;
 if(curF.boss){ SAVE.trophy["L"+L0]=1; const tr=SAVE.trophy[curF.id]||{n:0,best:0}; isNew=!tr.n; tr.n++; tr.best=Math.max(tr.best,w); SAVE.trophy[curF.id]=tr; }
 else { const rec=SAVE.caught[curF.id]||{n:0,best:0}; rec.n++; isRec=w>rec.best&&rec.n>1; isNew=rec.n===1; rec.best=Math.max(rec.best,w); SAVE.caught[curF.id]=rec; }
 SAVE.total++; if(!isFree()) SAVE.xp++; ls.set("ryb-save",SAVE); const fin=!isFree()&&!helped&&finNow(); if(!isFree()&&!helped) window.GL&&GL.cnt("fish"); const up=lvl()>L0; LAST={F:curF,w,date:Date.now()}; window.DANI&&DANI.add("ryb",[curF.n,w,cpm,errs]);
 setTimeout(()=>{ showCard(curF,w,cpm,isRec,isNew,up,fin); },curF.boss?1300:900); updHud(); }
function lost(why){ if(SY==="zah"&&!saved){ saved=helped=true; errs=Math.floor(errs/2); if(isFinite(tMax)) tLeft=Math.max(tLeft,tMax*.5); window.GL&&!isFree()&&GL.cnt("lost"); doSplash(bobPos,30,1); SFX.splash(); SYLA.say("Волосінь утримала рибу! Тягни далі"); return; }
 state="lose"; fishT=0; SAVE.lost++; window.GL&&!isFree()&&GL.cnt("lost"); if(curF&&curF.boss) SAVE.bossCD=2; ls.set("ryb-save",SAVE); SFX.lose(); SFX.splash(); doSplash(fish?fish.position:bobPos,50,1); ring(fish?fish.position:bobPos); bossEl.hidden=true;
 say(curF&&curF.boss?`${curF.boss.n} зірвався! Він повернеться за кілька закидань — готуйся 💪`:why||"Ех, зірвалася! 🐟💨 Спробуй ще раз — закинь вудку.",true); ui.tgt.innerHTML=""; ui.bar.hidden=true; ui.hint.textContent=""; setTimeout(()=>{ state="done"; ui.btn.hidden=false; ui.btn.textContent="🎣 Закинути знову"; ui.btn.focus(); },1600); }
function clearFish(){ if(fish){ scene.remove(fish); fish=null; } }
function cardShow(html,nextT){ const c=$("#card"); c.hidden=false; c.className="ov low"; c.innerHTML=`<div class="cd">${html}<button type="button" id="cNext">${nextT||"🎣 Ловити далі"} <small>Пробіл / Enter</small></button></div>`; fishRot=0;
 $("#cNext").onclick=()=>{ c.hidden=true; state="done"; cast(); if(matchMedia("(pointer:coarse)").matches) setTimeout(()=>mob.focus(),300); }; state="card"; say(""); ui.tgt.innerHTML=""; }
function showCard(F,w,cpm,isRec,isNew,up,fin){ const tab=!!window.DANI&&DANI.ready("ryb"); /* одна пропозиція за раз: улов у таблицю або знімок */
 if(SY==="sts"&&(F.boss||F.rare||isNew||isRec)) SYLA.salut();
 const top = F.boss ? `🏆 ТРОФЕЙ! ${isNew?"Новий у колекції трофеїв":"Знову переміг!"}` : isNew?"🆕 Новий вид у колекції!":isRec?"🏆 Рекорд!":"Улов!";
 const finH = fin ? `<div class="lvup fin">🎉 Десять рибок у залік!<br>Спробуй ще: перевершити свою швидкість ${SAVE.best.cpm||cpm} знаків/хв. Або потренуйся в <a href="/seredovyshcha/klaviatura/">клавіатурному тренажері</a>.</div>` : "";
 cardShow(`<div class="ct">${top}</div><div class="cn">${F.boss?"👑 ":""}${F.n}</div><div class="cw">${w} кг</div><div class="cs">${isFree()?"🌿 Вільний режим · помилок "+errs:"Швидкість "+cpm+" знаків/хв · помилок "+errs}</div>${up?`<div class="lvup">⭐ Новий рівень ${lvl()}! Риба хитрішає: часу менше, приманка довша, рибини більші.${lvl()%3===0?" А ще кажуть, у глибині прокинувся хтось великий…":""}</div>`:""}${finH}<div class="cx">${tab?`<button type="button" class="sec" id="cTab">${DANI.G.ryb.btn}</button>`:`<button type="button" class="sec" id="cPhoto">📸 Знімок у рюкзак</button>`}<span>Потягни рибу, щоб повернути</span></div>`, fin?"🎣 Спробуй ще":null);
 if(tab) $("#cTab").onclick=e=>DANI.offer("ryb",e.currentTarget); else $("#cPhoto").onclick=photoCatch; }
function showJunk(J){ cardShow(`<div class="ct">Ой! Це не риба…</div><div class="cn">${J.e} ${J.n}</div><div class="cs">${J.note?"У пляшці записка: «"+NOTES[Math.floor(Math.random()*NOTES.length)]+"»":J.joke}</div><div class="cx"><button type="button" class="sec" id="cJunk">🎒 У рюкзак як предмет</button></div>`); $("#cJunk").onclick=()=>junkToBag(J); }

/* ================== ВВІД ================== */
function tFrac(){ return isFinite(tMax)&&tMax>0?tLeft/tMax:1; } /* у вільному режимі часу без меж: вудка не гнеться від «таймера» */
function onChar(ch,code){ if(state==="wait"){ if(baitPos>=bait.length) return; /* приманку набрано, риба ось-ось клюне: зайву швидку літеру пропускаємо */ const need=bait[baitPos]; const ok=ch.toLowerCase()===need; stat(need,ok); flashKey(ok);
   if(ok){ baitPos++; nibble=1; SFX.nibble(); paintTarget(bait,baitPos,"bait"); shadow.material.opacity=Math.min(.42,.12+baitPos/bait.length*.3); if(baitPos>=bait.length) setTimeout(startReel,350); else say("Поплавець смикнувся… ще!"); }
   else { say("Риба принюхується… Шукай літеру "+need.toUpperCase(),true); }
   return; }
 if(state==="reel"){ if(pos>=text.length) return; const need=text[pos]; const ok=ch===need; stat(need,ok); flashKey(ok);
   if(ok){ pos++; SFX.click(); paintTarget(text,pos,"reel"); if(pos>=text.length){ if(phase<phases.length-1) nextPhase(); else caught(); } }
   else { errs++; tLeft-=.6; SFX.bad(); camShake=.25; ui.tgt.classList.remove("shake"); void ui.tgt.offsetWidth; ui.tgt.classList.add("shake"); if(errs>Math.max(4,Math.round((typedAll+text.length)*diff().errK*(isFree()?1.6:1)))) lost("Волосінь не витримала — забагато помилок. Риба зірвалася!"); }
 } }
function flashKey(ok){ ui.tgt.style.boxShadow=ok?"0 0 0 3px #40c05788":"0 0 0 3px #fa525288"; clearTimeout(flashKey.h); flashKey.h=setTimeout(()=>ui.tgt.style.boxShadow="",180); }
document.addEventListener("keydown",e=>{ if(isRun()&&state==="run"&&e.repeat){ e.preventDefault(); return; } /* затиснута клавіша не друкує й не рахується помилкою */
 if(e.metaKey||(e.ctrlKey||e.altKey)&&!((e.ctrlKey&&e.altKey||e.getModifierState&&e.getModifierState("AltGraph"))&&e.key&&e.key.length===1)) return; /* AltGr (Ctrl+Alt у Windows) потрібен для Ґ */ if(e.target&&/SELECT|INPUT|TEXTAREA/.test(e.target.tagName)&&e.target.id!=="mob") return;
 if(isRun()&&(state==="runend"||state==="card"||state==="idle"||state==="done")){ if(e.target&&e.target.tagName==="BUTTON"&&state!=="runend") return; if(e.code==="Enter"&&state==="card") $("#cNext").click(); if(e.code==="Space"||e.code==="Enter"||state==="runend") e.preventDefault(); return; } /* хто ще друкує після сигналу, не закриє результат пробілом */
 if((e.code==="Space"||e.code==="Enter")&&(state==="idle"||state==="done"||state==="card")){ e.preventDefault(); if(state==="card") $("#cNext").click(); else if(FREE==null){ setMode("0"); modeEl.hidden=true; ui.btn.hidden=false; cast(); } else cast(); return; }
 if(state!=="wait"&&state!=="reel"&&state!=="run"||state==="run"&&!$("#colm").hidden) return;
 let ch=null; const k=e.key;
 if(k&&k.length===1){ if(/[a-z]/i.test(k)&&UA[e.code]){ const caps=e.getModifierState&&e.getModifierState("CapsLock"); const u=UA[e.code]; ch=/[а-яіїєґ]/.test(u)?((e.shiftKey!==caps)?u.toUpperCase():u):(e.shiftKey&&SH[e.code]?SH[e.code]:u); ui.lay.textContent="Перемкни розкладку на УКР: Alt + Shift або Win + Пробіл"; }
  else { ch=/[ʼ’`]/.test(k)?"'":k; if(/[а-яіїєґ]/i.test(k)) ui.lay.textContent=""; } }
 if(ch==null) return; e.preventDefault(); if(state==="run") CH.onChar(ch,!e.code||document.documentElement.classList.contains("kbd-open")?"t":"k"); else onChar(ch,e.code); });
mob.addEventListener("input",()=>{ const v=mob.value.replace(/\n/g,""); mob.value=""; for(const c of v){ const q=/[ʼ’`]/.test(c)?"'":c; if(state==="run") CH.onChar(q,"t"); else onChar(q); } });
$("#stage").addEventListener("pointerdown",()=>{ if(matchMedia("(pointer:coarse)").matches&&(state==="wait"||state==="reel"||state==="run")) mob.focus(); });
ui.btn.onclick=()=>{ if(FREE==null) return modeAsk(); if(isRun()) return runAsk(); cast(); if(matchMedia("(pointer:coarse)").matches) setTimeout(()=>mob.focus(),400); };
/* ---- 🎯 Місії чи 🌿 Вільно: один вибір перед першим закиданням (у садку його можна змінити) ---- */
const modeEl=document.createElement("div"); modeEl.className="mode"; modeEl.hidden=true; modeEl.innerHTML='<button type="button" data-m="0">🎯 Місії<small>рівні, боси, залік учителю</small></button><button type="button" data-m="1">🌿 Вільно<small>без таймера, у своєму темпі</small></button><button type="button" data-m="2">⏱ На час<small>друк на швидкість: 1, 3 або 5 хвилин</small></button>'; const MODE0=modeEl.innerHTML; ui.btn.before(modeEl);
function setMode(m){ FREE=m; try{sessionStorage.setItem("ryb-mode",m)}catch(e){} document.documentElement.classList.toggle("ryb-free",m==="1"); }
function modeAsk(){ if(state!=="idle") return; ui.btn.hidden=true; modeEl.innerHTML=MODE0; modeEl.className="mode"; modeEl.hidden=false; say("Як рибалимо сьогодні?"); }
function runAsk(){ state="idle"; ui.btn.hidden=true; ui.tgt.innerHTML=""; modeEl.innerHTML=CH.menu(K); modeEl.className="mode runs"; modeEl.hidden=false; say("⏱ Обери заїзд"); }
const mobFocus=()=>{ if(matchMedia("(pointer:coarse)").matches) mob.focus(); };
modeEl.addEventListener("click",e=>{ const d=e.target.closest("[data-d]"); if(d){ modeEl.hidden=true; ac(); CH.start(+d.dataset.d,K); mobFocus(); return; } const b=e.target.closest("[data-m]"); if(!b) return; setMode(b.dataset.m); if(isRun()) return runAsk(); modeEl.hidden=true; ui.btn.hidden=false; cast(); if(matchMedia("(pointer:coarse)").matches) setTimeout(()=>mob.focus(),400); });
/* ⏱ частини гри, які бере заїзд на час */
const CH=chas({scene,camera,FISH,ls,ui,SFX,$,mob,W,makeFish,say,stat,flashKey,paintTarget,splash:doSplash,ring,sila,pick:runAsk,focus:mobFocus,thunder:()=>{ nz(2.2,.2,"lowpass",240,50,.25); },
 waves:v=>{ WA=v; waterU.uA.value=v; }, sunP:SUNP, warm:g=>{ const hid=[]; g.traverse(o=>{ if(!o.visible){ hid.push(o); o.visible=true; } if(o.material&&o.material.map) renderer.initTexture(o.material.map); }); renderer.compile(scene,camera); hid.forEach(o=>{ o.visible=false; }); }, /* готуємо малюнки й шейдери до першої літери */
 cam:v=>{ camShake=Math.max(camShake,v); }, setState:s=>{ state=s; }, saved:()=>{ ls.set("ryb-save",SAVE); updHud(); }, closeCards:()=>{ clearFish(); bossEl.hidden=true; $("#card").hidden=true; },
 shake:el=>{ el.classList.remove("shake"); void el.offsetWidth; el.classList.add("shake"); },
 keep:(F,kg)=>{ const r=SAVE.caught[F.id]||{n:0,best:0}; r.n++; r.best=Math.max(r.best,kg||+rnd(F.w[0],F.w[1]).toFixed(F.w[1]<1?2:1)); SAVE.caught[F.id]=r; SAVE.total++; },
 shot:(g,s)=>{ renderer.render(scene,camera); const w=canvas.width,h=canvas.height,q=Math.min(w,h); g.drawImage(canvas,(w-q)/2,(h-q)/2,q,q,0,0,s,s); },
 toBag:(o,nm)=>dataBlob(o).then(b=>needSkr().then(S=>S.put({kind:"poster",name:nm,img:b,from:"rybalka"}))).then(()=>{ bagToast("📸 Грамота в рюкзаку"); const p=$("#cPhoto"); if(p){ p.disabled=true; p.textContent="✓ Грамота в рюкзаку"; } },()=>bagToast("Не вдалося покласти грамоту в рюкзак")),
 env:{top:TOP,hor:HOR,fog:FOGC,deep:waterU.uDeep.value,shal:waterU.uShal.value,sun,hemi,clouds:CLOUDS}});
if(FREE==null) modeAsk(); else { setMode(FREE); if(isRun()) runAsk(); }
/* ---- поворот риби на картці улову ---- */
let fishRot=0, fishDrag=null; canvas.style.touchAction="none";
canvas.addEventListener("pointerdown",e=>{ if(state==="card"&&fish){ fishDrag={x:e.clientX,r:fishRot}; canvas.setPointerCapture&&canvas.setPointerCapture(e.pointerId); } });
canvas.addEventListener("pointermove",e=>{ if(fishDrag) fishRot=fishDrag.r+(e.clientX-fishDrag.x)*.012; });
addEventListener("pointerup",()=>{ fishDrag=null; });


/* ================== 🎒 РЮКЗАК: знімок улову, мотлох, мій акваріум ================== */
let LAST=null;
function finNow(){ try{ const r=window.GL&&GL.calc(); return !!r&&r.d===r.t-1; }catch(e){ return false; } }
function needSkr(){ return window.SKR?Promise.resolve(window.SKR):new Promise((ok,no)=>{ const sc=document.createElement("script"); sc.src="/site/skrynia.js"; sc.onload=()=>ok(window.SKR); sc.onerror=no; document.head.appendChild(sc); }); }
function bagToast(m){ needSkr().then(S=>S.toast(m),()=>say(m)); }
function dataBlob(c){ return new Promise(ok=>c.toBlob(ok,"image/png")); }
/* 📸 знімок улову: кадр з озера + підпис (назва, вага, дата) → постер у рюкзаку */
function photoCatch(){ if(!LAST||!fish) return; renderer.render(scene,camera); const src=canvas, W0=src.width, H0=src.height;
 const v=fish.position.clone().project(camera), cx=(v.x+1)/2*W0, cy=(1-v.y)/2*H0, side=Math.min(W0,H0)*.78;
 const o=document.createElement("canvas"); o.width=o.height=1080; const g=o.getContext("2d");
 const sx=Math.max(0,Math.min(W0-side,cx-side/2)), sy=Math.max(0,Math.min(H0-side,cy-side*.45)); g.drawImage(src,sx,sy,side,side,0,0,1080,1080);
 const gr=g.createLinearGradient(0,760,0,1080); gr.addColorStop(0,"rgba(8,28,45,0)"); gr.addColorStop(1,"rgba(8,28,45,.85)"); g.fillStyle=gr; g.fillRect(0,700,1080,380);
 g.fillStyle="#fff"; g.textAlign="left"; g.font="800 84px Unbounded, Nunito, sans-serif"; g.fillText((LAST.F.boss?"👑 ":"")+LAST.F.n,56,930);
 g.font="800 52px Nunito, sans-serif"; g.fillStyle="#ffd43b"; g.fillText(LAST.w+" кг",56,1000); g.fillStyle="#e7f5ff"; g.font="700 34px Nunito, sans-serif";
 g.fillText(new Date(LAST.date).toLocaleDateString("uk-UA")+" · Рибалка · urokinfo",56,1050);
 const nm=LAST.F.n+" "+LAST.w+" кг"; dataBlob(o).then(b=>needSkr().then(S=>S.put({kind:"poster",name:nm,img:b,from:"rybalka"})).then(()=>{ bagToast("📸 Знімок «"+nm+"» у рюкзаку"); const p=$("#cPhoto"); if(p){ p.disabled=true; p.textContent="✓ Знімок у рюкзаку"; } },()=>bagToast("Не вдалося покласти знімок у рюкзак"))); }
/* 🧺 мотлох — смішний предмет у рюкзак */
function junkToBag(J){ const o=document.createElement("canvas"); o.width=o.height=512; const g=o.getContext("2d"); g.textAlign="center"; g.textBaseline="middle"; g.font="340px serif"; g.fillText(J.e,256,250);
 dataBlob(o).then(b=>needSkr().then(S=>S.put({kind:"item",name:J.n,img:b,from:"rybalka"})).then(()=>{ bagToast("🎒 «"+J.n+"» у рюкзаку. Можна взяти в мультик чи гру"); const p=$("#cJunk"); if(p){ p.disabled=true; p.textContent="✓ У рюкзаку"; } },()=>bagToast("Не вдалося покласти в рюкзак"))); }
/* 🐠 мій акваріум: кожен спійманий вид плаває у скляному акваріумі; знімок можна взяти фоном у мультик */
function aquarium(){ const caught=FISH.filter(f=>SAVE.caught[f.id]); const ov=document.createElement("div"); ov.className="ov aq"; ov.innerHTML=`<div class="cd wide"><div class="ct">🐠 Мій акваріум · ${caught.length} з ${FISH.length} видів</div><canvas id="aqc" aria-label="Акваріум зі спійманими рибами"></canvas><div class="cs">${caught.length?"Потягни, щоб оглянути акваріум. Нові види з'являться тут самі.":"Тут поки порожньо. Спіймай першу рибу, і вона попливе тут."}</div><button type="button" id="aqBg">🖼️ Знімок у рюкзак як фон</button> <button type="button" id="aqX" class="sec">Закрити</button></div>`; document.body.appendChild(ov);
 const cv=ov.querySelector("#aqc"), w=Math.min(700,innerWidth*.9-40), h=Math.round(w*(w<420?.95:.62)); cv.width=w*PR; cv.height=h*PR; cv.style.width=w+"px"; cv.style.height=h+"px";
 let R; try{ R=new THREE.WebGLRenderer({canvas:cv,antialias:true,preserveDrawingBuffer:true}); }catch(e){ ov.querySelector(".cs").textContent="Тут не вмикається 3D, тож акваріума не видно."; }
 const sc=new THREE.Scene(), cam=new THREE.PerspectiveCamera(40,w/h,.1,100); cam.position.set(0,0,9.5); sc.background=new THREE.Color("#0b4f6c"); sc.fog=new THREE.Fog("#0b4f6c",8,20);
 sc.add(new THREE.HemisphereLight("#bfefff","#1b3a2a",1.2)); const top=new THREE.DirectionalLight("#fff6dc",2); top.position.set(2,6,4); sc.add(top);
 const sand=new THREE.Mesh(new THREE.PlaneGeometry(14,8,40,20),new THREE.MeshStandardMaterial({color:"#e4c98f",roughness:1})); sand.rotation.x=-Math.PI/2; sand.position.y=-2.4; const sp=sand.geometry.attributes.position; for(let i=0;i<sp.count;i++) sp.setZ(i,Math.sin(sp.getX(i)*1.3)*.08+Math.random()*.06); sand.geometry.computeVertexNormals(); sc.add(sand);
 const back=new THREE.Mesh(new THREE.PlaneGeometry(14,7),new THREE.MeshBasicMaterial({color:"#0e6385"})); back.position.set(0,.6,-3.5); sc.add(back);
 const plantM=new THREE.MeshStandardMaterial({color:"#2f9e44",roughness:.8,side:THREE.DoubleSide}), PL=[];
 for(let i=0;i<16;i++){ const hgt=1.2+Math.random()*2.2; const g=new THREE.PlaneGeometry(.22,hgt,1,8); g.translate(0,hgt/2,0); const m=new THREE.Mesh(g,plantM); m.position.set(-5.5+Math.random()*11,-2.4,-2.8+Math.random()*1.6); m.rotation.y=Math.random()*3; sc.add(m); PL.push({m,ph:Math.random()*6,base:g.attributes.position.array.slice()}); }
 const rockM=new THREE.MeshStandardMaterial({color:"#7a7f8a",roughness:.9,flatShading:true}); for(let i=0;i<6;i++){ const r=new THREE.Mesh(new THREE.DodecahedronGeometry(.3+Math.random()*.4,0),rockM); r.position.set(-5+Math.random()*10,-2.3,-2.5+Math.random()*2.5); r.scale.y=.6; sc.add(r); }
 const BN=60, bg=new THREE.BufferGeometry(), bp=new Float32Array(BN*3); for(let i=0;i<BN;i++){ bp[i*3]=-5+Math.random()*10; bp[i*3+1]=-2.4+Math.random()*5; bp[i*3+2]=-2+Math.random()*3; } bg.setAttribute("position",new THREE.BufferAttribute(bp,3));
 sc.add(new THREE.Points(bg,new THREE.PointsMaterial({color:"#e3fafc",size:.07,transparent:true,opacity:.8})));
 const glass=new THREE.Mesh(new THREE.BoxGeometry(12.4,5.6,6),new THREE.MeshPhysicalMaterial({color:"#c5f6fa",transparent:true,opacity:.08,roughness:.05,side:THREE.BackSide})); glass.position.y=.4; sc.add(glass);
 const SW=caught.map((F,i)=>{ const f=makeFish(F); const s=F.id==="som"?.7:F.id==="shchuka"?.85:F.id==="zolota"?1.5:1.25; f.scale.setScalar(s); sc.add(f); return {f,r:1.8+((i*1.37)%2.4),y:-1.4+((i*.83)%2.8),sp:.25+((i*.41)%.35),ph:i*1.9,dir:i%2?1:-1}; });
 const KX=Math.max(.35,(Math.tan(Math.PI/9)*9.5*w/h-1.3)/4.2); /* риба не запливає за край скла */
 let rot=0,drag=null,run=true,t0=performance.now(); cv.addEventListener("pointerdown",e=>{ drag={x:e.clientX,r:rot}; }); addEventListener("pointermove",e=>{ if(drag) rot=Math.max(-.6,Math.min(.6,drag.r+(e.clientX-drag.x)*.004)); }); addEventListener("pointerup",()=>drag=null);
 function frame(){ if(!run||!R) return; requestAnimationFrame(frame); const t=(performance.now()-t0)/1000;
  SW.forEach(o=>{ const a=t*o.sp*o.dir+o.ph; o.f.position.set(Math.cos(a)*o.r*KX,o.y+Math.sin(t*.7+o.ph)*.25,Math.sin(a)*o.r*.55-.4); const vx=-Math.sin(a)*o.r*KX*o.dir, vz=Math.cos(a)*o.r*.55*o.dir; o.f.rotation.y=Math.atan2(-vz,vx); o.f.userData.tail.rotation.y=Math.sin(t*7+o.ph)*.5; });
  for(let i=0;i<BN;i++){ bp[i*3+1]+=.012; if(bp[i*3+1]>3) bp[i*3+1]=-2.4; } bg.attributes.position.needsUpdate=true;
  PL.forEach(p=>{ p.m.rotation.z=Math.sin(t*1.2+p.ph)*.12; });
  cam.position.set(Math.sin(rot)*9.5,.2,Math.cos(rot)*9.5); cam.lookAt(0,-.2,0); R.render(sc,cam); }
 frame();
 const close=()=>{ run=false; ov.remove(); if(R){ R.dispose(); R.forceContextLoss&&R.forceContextLoss(); } };
 ov.querySelector("#aqX").onclick=close; ov.addEventListener("click",e=>{ if(e.target===ov) close(); });
 ov.querySelector("#aqBg").onclick=()=>{ if(!R) return; R.render(sc,cam); dataBlob(cv).then(b=>needSkr().then(S=>S.put({kind:"bg",name:"Мій акваріум",img:b,from:"rybalka"})).then(()=>{ bagToast("🖼️ Акваріум у рюкзаку. Візьми його фоном у МультСтудії"); const p=ov.querySelector("#aqBg"); p.disabled=true; p.textContent="✓ Фон у рюкзаку"; },()=>bagToast("Не вдалося покласти в рюкзак"))); };
 return ov; }

/* ================== HUD ================== */
const ksel=$("#ksel"); ksel.value=String(K); ksel.onchange=()=>{ K=+ksel.value; ls.set("ryb-k",K); history.replaceState(null,"","?k="+K); glInit(); if(isRun()){ CH.stop(); $("#card").hidden=true; runAsk(); return; } if(state==="wait"||state==="reel"){ clearFish(); state="done"; bossEl.hidden=true; ui.btn.hidden=false; ui.btn.textContent="🎣 Закинути вудку"; say("Клас змінено. Закинь вудку!"); ui.tgt.innerHTML=""; ui.bar.hidden=true; } };
$("#rst").onclick=()=>{ CH.hold("Пауза. Друкуй далі, і час піде знову."); restartGame(); };
function glInit(){ window.GL&&GL.init({id:"rybalka",title:"Рибалка",k:K,set:K+" клас",total:10,unit:"рибок",mode:"fish"}); } glInit();
const sb=$("#snd"); const sndUpd=()=>{ sb.textContent=soundOn?"🔊":"🔇"; sb.setAttribute("aria-pressed",soundOn); }; sndUpd(); sb.onclick=()=>{ soundOn=!soundOn; ls.set("ryb-sound",soundOn); sndUpd(); if(soundOn){ ac(); SFX.nibble(); } else ambStop(); };
const lvEl=document.createElement("span"); lvEl.className="glass lv"; lvEl.title="Рівень рибалки: кожні 3 рибини — новий рівень"; $("#col").before(lvEl);
function updHud(){ $("#cnt").textContent=SAVE.total; const L=lvl(); lvEl.innerHTML=`⭐ ${L}<i><b style="width:${L>=12?100:(SAVE.xp%3)/3*100}%"></b></i>`; }
/* портрети риб для садка: ті самі 3D-риби, що в озері, зняті збоку один раз */
let PICS=null;
function fishPics(){ if(PICS) return PICS; PICS={}; let R; try{ R=new THREE.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true}); }catch(e){ return PICS; }
 R.setSize(300,150,false); R.outputColorSpace=THREE.SRGBColorSpace; const sc=new THREE.Scene(), cam=new THREE.OrthographicCamera(-1,1,.5,-.5,.1,20); cam.position.set(0,0,8);
 sc.add(new THREE.HemisphereLight("#ffffff","#9fb4c0",2)); const l=new THREE.DirectionalLight("#fff6e4",2.6); l.position.set(2,5,7); sc.add(l);
 const snap=(id,F,b)=>{ const f=makeFish(F); if(b) bossLook(f,b); sc.add(f); const bx=new THREE.Box3().setFromObject(f), c=bx.getCenter(new THREE.Vector3()), s=bx.getSize(new THREE.Vector3()), hw=Math.max(s.x,s.y*2)*.53;
  cam.left=-hw; cam.right=hw; cam.top=hw/2; cam.bottom=-hw/2; cam.position.set(c.x,c.y,8); cam.updateProjectionMatrix(); R.render(sc,cam); PICS[id]=R.domElement.toDataURL("image/png");
  sc.remove(f); f.traverse(o=>{ if(o.geometry) o.geometry.dispose(); if(o.material){ o.material.map&&o.material.map.dispose(); o.material.dispose(); } }); };
 FISH.forEach(F=>snap(F.id,F)); BOSSES.forEach(b=>snap(b.id,FISH.find(f=>f.id===b.base),b)); R.dispose(); R.forceContextLoss&&R.forceContextLoss(); return PICS; }
$("#col").onclick=()=>{ CH.hold("Пауза. Друкуй далі, і час піде знову."); const m=$("#colm"); m.hidden=false; mob.blur(); const P=fishPics(), got=FISH.filter(f=>SAVE.caught[f.id]).length;
 const fc=(cls,id,name,sub,emoji)=>`<div class="fc ${cls}">${emoji?`<span class="em">${emoji}</span>`:P[id]?`<img src="${P[id]}" alt="" width="150" height="75">`:`<span class="em">🐟</span>`}<b>${name}</b><small>${sub}</small></div>`;
 m.innerHTML=`<div class="cd wide sadok"><button type="button" class="sx" id="colX2" aria-label="Закрити садок">✕</button><div class="ct">🐟 Мій садок · ${got} з ${FISH.length} видів<br>⭐ рівень ${lvl()}</div>
 <button type="button" class="aqb" id="colA"><span class="aqf" aria-hidden="true">${FISH.filter(f=>SAVE.caught[f.id]&&P[f.id]).slice(0,4).map((f,i)=>`<img src="${P[f.id]}" alt="" style="--i:${i};--y:${i%2?46:6}px">`).join("")}</span><b>🐠 Мій акваріум</b><small>${got?"Подивись, як плавають твої риби":"Спіймай рибу, і вона попливе тут"}</small></button><div class="grid">${FISH.map(f=>{const r=SAVE.caught[f.id];return fc(r?"":"un",f.id,r?f.n:"???",r?`спіймано: ${r.n} · рекорд ${r.best} кг`:(f.rare?"рідкісна":"ще не спіймано"))}).join("")}</div>
 <div class="ct">🏆 Трофеї</div><div class="grid">${BOSSES.map((b,i)=>{const r=SAVE.trophy[b.id];return fc(r?"tr":"un",b.id,r?"👑 "+b.n:"???",r?`переможено: ${r.n} · ${r.best} кг`:`з’являється на ${3*(i+1)} рівні`)}).join("")}</div>
 <div class="ct">🧺 Мотлох і скарби</div><div class="grid">${JUNK.map(j=>{const n=SAVE.junk[j.id];return fc(n?"":"un","",n?j.n:"???",n?`витягнуто: ${n}`:"ще не траплялось",j.e)}).join("")}</div>
 <div class="cs">Усього риб: ${SAVE.total} · зірвалося: ${SAVE.lost} · найкраща швидкість: ${SAVE.best.cpm||0} знаків/хв</div>${window.DANI&&DANI.enough("ryb")?`<button type="button" id="colT">${DANI.G.ryb.btn} (${DANI.word("ryb",DANI.n("ryb"))})</button>`:""}${CH.bests(K)?`<div class="cs">${CH.bests(K)}</div>`:""}<div class="cs">Режим: <b>${MODES[FREE||"0"]}</b> ${Object.keys(MODES).filter(k=>k!==(FREE||"0")).map(k=>`<button type="button" data-mm="${k}" class="sec">${MODES[k]}</button>`).join(" ")}</div><button type="button" id="colX">Закрити</button> <button type="button" id="colR" style="background:#e9ecef;color:#1b1e28">🔄 Почати гру заново</button></div>`;
 $("#colX").onclick=$("#colX2").onclick=()=>m.hidden=true; $("#colA").onclick=()=>{ m.hidden=true; aquarium(); }; if($("#colT")) $("#colT").onclick=e=>DANI.offer("ryb",e.currentTarget); m.querySelectorAll("[data-mm]").forEach(b=>b.onclick=()=>{ const was=isRun(); if(was){ CH.stop(); $("#card").hidden=true; } setMode(b.dataset.mm); m.hidden=true; if(isRun()){ clearFish(); bossEl.hidden=true; $("#card").hidden=true; ui.bar.hidden=true; runAsk(); return; } modeEl.hidden=true; if(was){ state="done"; ui.tgt.innerHTML=""; ui.btn.hidden=false; ui.btn.textContent="🎣 Закинути вудку"; } else if(state==="idle") ui.btn.hidden=false; say(isFree()?"🌿 Вільний режим: без таймера, у своєму темпі. Улов не йде в залік.":"🎯 Місії: рівні, боси й залік учителю."); }); $("#colR").onclick=()=>{ m.hidden=true; restartGame(); }; };
const MODES={"0":"🎯 Місії","1":"🌿 Вільно","2":"⏱ На час"};
function restartGame(){ if(!confirm("Почати гру заново? Рівень, улов, трофеї й мотлох скинуться на нуль.")) return; Object.assign(SAVE,{caught:{},total:0,lost:0,best:{},xp:0,junk:{},trophy:{},bossCD:0,dry:0}); ls.set("ryb-save",SAVE); try{localStorage.removeItem("ryb-recent")}catch(e){} location.reload(); }
updHud();

/* мотлох і корона боса */
function makeJunk(J){ const g=new THREE.Group(); g.userData.tail=new THREE.Object3D(); const M=(c,o)=>new THREE.MeshStandardMaterial(Object.assign({color:c,roughness:.7},o||{}));
 if(J.id==="chobit"){ const sole=new THREE.Mesh(new THREE.BoxGeometry(.9,.12,.34),M("#2b1d12")); const foot=new THREE.Mesh(new THREE.BoxGeometry(.75,.22,.32),M("#5a3a22")); foot.position.set(.05,.16,0); const shaft=new THREE.Mesh(new THREE.CylinderGeometry(.17,.19,.55,12),M("#5a3a22")); shaft.position.set(-.22,.5,0); g.add(sole,foot,shaft); }
 else if(J.id==="banka"){ const c=new THREE.Mesh(new THREE.CylinderGeometry(.16,.16,.42,18),M("#c92a2a",{metalness:.7,roughness:.35})); c.rotation.z=Math.PI/2; g.add(c); }
 else if(J.id==="vodorosti"){ for(let i=0;i<9;i++){ const w=new THREE.Mesh(new THREE.ConeGeometry(.05,.9,4),M("#2f9e44")); w.position.set((Math.random()-.5)*.3,0,(Math.random()-.5)*.3); w.rotation.set(Math.random()-.5,0,Math.PI/2+Math.random()-.5); g.add(w); } }
 else if(J.id==="shyna"){ const t=new THREE.Mesh(new THREE.TorusGeometry(.42,.07,10,32),M("#222",{roughness:.9})); g.add(t); }
 else { const b=new THREE.Mesh(new THREE.CylinderGeometry(.13,.13,.5,16),M("#2b8a3e",{transparent:true,opacity:.55,roughness:.1,metalness:.1})); const n=new THREE.Mesh(new THREE.CylinderGeometry(.05,.1,.2,12),M("#2b8a3e",{transparent:true,opacity:.55})); n.position.y=.35; const p=new THREE.Mesh(new THREE.CylinderGeometry(.06,.06,.3,8),M("#f1e3c4")); const k=new THREE.Mesh(new THREE.CylinderGeometry(.05,.05,.08,8),M("#8a5a33")); k.position.y=.48; g.add(b,n,p,k); g.rotation.z=Math.PI/2; }
 return g; }
function bossLook(f,b){ if(b.crown) addCrown(f); if(b.shiny) f.traverse(o=>{ if(o.material&&o.material.map){ o.material.metalness=.9; o.material.roughness=.15; o.material.emissive=new THREE.Color("#6b4a00"); o.material.emissiveIntensity=.35; } }); }
function addCrown(f){ const gold=new THREE.MeshStandardMaterial({color:"#ffd43b",metalness:.9,roughness:.2,emissive:"#7a5a00",emissiveIntensity:.4}); const c=new THREE.Group();
 const band=new THREE.Mesh(new THREE.CylinderGeometry(.16,.16,.08,16,1,true),gold); c.add(band); for(let i=0;i<6;i++){ const sp=new THREE.Mesh(new THREE.ConeGeometry(.04,.14,4),gold); const a=i/6*Math.PI*2; sp.position.set(Math.cos(a)*.15,.1,Math.sin(a)*.15); c.add(sp); }
 c.position.set(.45*1.45,.3,0); f.add(c); }

/* ================== ЦИКЛ АНІМАЦІЇ ================== */
let KB=0, kbOn=0; /* висота клавіатури телефона: у заїзді на час озеро підсуваємо вгору, щоб риб було видно над нею */
let camShake=0, fpsAcc=0, fpsN=0, lowQ=false;
const tmpV=new THREE.Vector3(), tipW=new THREE.Vector3(), mouthW=new THREE.Vector3();
function resize(){ const w=canvas.clientWidth, h=canvas.clientHeight; renderer.setSize(w,h,false); camera.aspect=w/h; camera.fov = w/h<1 ? 68 : 52; camera.updateProjectionMatrix(); }
window.addEventListener("resize",resize); resize();
/* 🏆 легендарна річ на буйку ліворуч, осторонь поплавця й слів */
const legTick=legenda(scene,(g,a,t)=>{ const x=a<1?-1.35:-2.7, z=a<1?1.1:.9; g.scale.setScalar(a<1?.8:1.1); g.position.set(x,W(x,z,t)-.02,z); g.rotation.set(Math.sin(t*1.1)*.05,.35,Math.sin(t*.9)*.05); });
function loop(){ requestAnimationFrame(loop); if(document.hidden) return;
 const dt=Math.min(clock.getDelta(),.05), t=clock.elapsedTime; waterU.uT.value=t;
 // автоякість
 fpsAcc+=dt; fpsN++; if(fpsAcc>3){ const fps=fpsN/fpsAcc; if(fps<32&&!lowQ){ lowQ=true; renderer.setPixelRatio(1); resize(); } fpsAcc=0; fpsN=0; }
 legTick(t,camera.aspect); placeReeds(t); CLOUDS.forEach((c,i)=>{ c.position.x+=dt*(.6+i*.05); if(c.position.x>260) c.position.x=-260; });
 BIRDS.forEach(b=>{ b.l.position.x+=dt*4.5; if(b.l.position.x>80) b.l.position.x=-80; const f=Math.sin(t*7+b.ph)*.35; const p=b.l.geometry.attributes.position; p.setY(0,f); p.setY(3,f); p.needsUpdate=true; });
 PADS.forEach((p,i)=>{ p.position.y=W(p.position.x,p.position.z,t)+.01; });
 // камера
 camShake=Math.max(0,camShake-dt*1.5); camera.position.set(CAM0.x+Math.sin(t*.4)*.06+(Math.random()-.5)*camShake*.12, CAM0.y+Math.sin(t*.7)*.04+(Math.random()-.5)*camShake*.12, CAM0.z); camera.lookAt(0,.7,-6);
 { const o=CH.active&&KB>120&&state==="run"?KB*.2:0; if(o||kbOn){ kbOn+=(o-kbOn)*Math.min(1,dt*6); if(!o&&kbOn<1){ kbOn=0; camera.clearViewOffset(); } else camera.setViewOffset(canvas.clientWidth,canvas.clientHeight,0,kbOn,canvas.clientWidth,canvas.clientHeight); } }
 // поплавець
 if(state==="cast"){ castT+=dt/1.1; const k=Math.min(castT,1); rod.rotation.x=-.95+Math.sin(k*Math.PI)*.75; tip.getWorldPosition(tipW);
   bobPos.lerpVectors(tipW,bobTarget,k); bobPos.y=tipW.y*(1-k)+Math.sin(k*Math.PI)*3.2*(1-k*.3); if(k>=1){ bobPos.y=0; SFX.plop(); doSplash(bobPos,14,.4); ring(bobPos); startWait(); } }
 if(state!=="cast"){ const h=W(bobPos.x,bobPos.z,t); let dip=0;
   if(state==="wait"){ nibble=Math.max(0,nibble-dt*3); dip=-Math.sin(nibble*Math.PI)*.12; shadow.position.lerp(tmpV.set(bobPos.x+.4,-.04,bobPos.z),dt*.4*(1+baitPos)); }
   if(state==="reel"){ const pr=pos/text.length; dip=-.14-Math.sin(t*14)*.04; const from=bobTarget, to=tmpV.set(0,0,3.2); bobPos.x+= ((from.x+(to.x-from.x)*pr*.8)-bobPos.x)*dt*3; bobPos.z+=((from.z+(to.z-from.z)*pr*.8)-bobPos.z)*dt*3;
     if(!isFree()) tLeft-=dt; ui.barI.style.width=Math.max(0,tFrac()*100)+"%"; ui.barI.style.background=tFrac()>.5?"#40c057":tFrac()>.25?"#fab005":"#fa5252"; if(tLeft<=0) lost("Не встиг — риба зірвалася з гачка! 🐟💨"); }
   bob.position.set(bobPos.x,h+dip+.02,bobPos.z); bob.rotation.z=Math.sin(t*2)*.08; bob.visible = !(state==="jump"||state==="card");
   if(state==="idle"||state==="done"){ bob.visible=state==="done"&&false; } }
 else { bob.position.copy(bobPos); bob.visible=true; }
 const runEnd=CH.tick(dt,t), run=CH.active; if(state==="idle"||run){ bob.visible=false; }
 shadow.material.opacity = state==="wait" ? shadow.material.opacity : Math.max(0,shadow.material.opacity-dt);
 // риба
 showL.intensity+=(((state==="jump"||state==="card")&&fish?2.4:CH.active?1.5-CH.wx*.6:0)-showL.intensity)*Math.min(1,dt*4); if(fish) showL.target.position.copy(fish.position); else if(CH.active) showL.target.position.set(0,0,-3);
 if(fish){ fishT+=dt; const tl=fish.userData.tail; tl.rotation.y=Math.sin(t*(state==="reel"?16:9))*.55;
   if(state==="reel"){ {const S0=fish.userData.s||1; fish.scale.setScalar(Math.min(S0,fish.scale.x+dt*3*S0));} fish.position.lerp(tmpV.set(bobPos.x+Math.sin(t*3)*.25,-.32+Math.sin(t*5)*.05,bobPos.z-.25),dt*4); fish.rotation.y=Math.atan2(-(fish.position.x-0),(fish.position.z-6))+Math.sin(t*4)*.3+Math.PI/2; fish.rotation.z=Math.sin(t*6)*.15; if(fish.userData.br>0){ fish.userData.br=Math.max(0,fish.userData.br-dt); const q=1-fish.userData.br/1.2; fish.position.y=-.32+Math.sin(q*Math.PI)*2; fish.rotation.z=Math.sin(q*Math.PI)*1.2; } }
   if(state==="jump"||state==="card"){ const k=Math.min(fishT/1.1,1); const s=new THREE.Vector3(bobPos.x,0,bobPos.z), e=camera.aspect<1?new THREE.Vector3(0,1.5,4.2):new THREE.Vector3(-.1,2.6,3.6); /* на телефоні картка вгорі, тож рибу тримаємо нижче */ fish.scale.setScalar((fish.userData.s||1)*(1-k*(fish.userData.boss?.6:.35))); fish.position.lerpVectors(s,e,k); fish.position.y+=Math.sin(k*Math.PI)*1.6; const face=Math.atan2(camera.position.x-fish.position.x,camera.position.z-fish.position.z); /* боком до камери: у профіль видно одне око */ fish.rotation.set(0,face*k+fishRot+(fishDrag?0:.15*Math.sin(t*1.5))*k+(1-k)*1.4,Math.sin(t*10)*.25*(1-k)+.15+Math.sin(t*3)*.08*k); if(k>=1){ fish.position.y+=Math.sin(t*2.2)*.04; } }
   if(state==="lose"){ const k=Math.min(fishT/1.2,1); fish.position.y=-.3+Math.sin(k*Math.PI)*1.4; fish.position.z-=dt*3; fish.rotation.z=k*3; if(k>=1) clearFish(); } }
 // вудка гнеться
 const bend = run&&runEnd ? -.72-Math.sin(t*12)*.03-CH.prog*.08 : state==="reel" ? -.75-Math.sin(t*12)*.03 - (1-tFrac())*.1 : state==="cast" ? rod.rotation.x : -.95+Math.sin(t*.8)*.01; if(state!=="cast") rod.rotation.x += (bend-rod.rotation.x)*dt*6;
 reel.rotation.x += state==="reel"&&pos>0||run&&CH.prog>0 ? dt*18 : 0;
 // волосінь
 tip.getWorldPosition(tipW); const held=(state==="jump"||state==="card")&&fish, end = run&&runEnd ? runEnd : held ? (fish.userData.mouth?fish.userData.mouth.getWorldPosition(mouthW):fish.position) : bob.position, yo=held||run?0:.16; const lp=line.geometry.attributes.position; const sag = state==="reel"||run?.05: state==="cast"?.2:.7;
 line.visible = run ? !!runEnd : state!=="idle";
 for(let i=0;i<LINE_N;i++){ const a=i/(LINE_N-1); lp.setXYZ(i, tipW.x+(end.x-tipW.x)*a, tipW.y+(end.y+yo-tipW.y)*a - Math.sin(a*Math.PI)*(held?.04:sag), tipW.z+(end.z-tipW.z)*a); } lp.needsUpdate=true;
 // бризки й кола
 for(let i=0;i<SPL_N;i++){ if(splL[i]<=0){ splP[i*3+1]=-50; continue; } splL[i]-=dt*.9; splV[i*3+1]-=9.8*dt; splP[i*3]+=splV[i*3]*dt; splP[i*3+1]+=splV[i*3+1]*dt; splP[i*3+2]+=splV[i*3+2]*dt; if(splP[i*3+1]<0) splL[i]=0; } splG.attributes.position.needsUpdate=true;
 for(let i=RINGS.length-1;i>=0;i--){ const r=RINGS[i]; r.t+=dt; r.m.scale.setScalar(.15+r.t*1.6); r.m.material.opacity=.55*(1-r.t/1.4); if(r.t>1.4){ scene.remove(r.m); RINGS.splice(i,1); } }
 renderer.render(scene,camera); }
if(FREE!=null&&!isRun()) say("Натисни «Закинути вудку» або Пробіл 🎣"); loop(); /* без вибраного режиму лишається запитання «Як рибалимо сьогодні?» */
if(location.hash==="#sadok") $("#col").click(); /* «Трофей у Рибалці» з рюкзака веде одразу в садок */
// Екранна клавіатура телефона: піднімаємо панель з текстом над клавіатурою
(function(){const vv=window.visualViewport;if(!vv)return;const R=document.documentElement;const upd=()=>{const kb=Math.max(0,Math.round(innerHeight-vv.height-vv.offsetTop));R.style.setProperty("--kb",kb+"px"); KB=kb;R.classList.toggle("kbd-open",kb>120)};vv.addEventListener("resize",upd);vv.addEventListener("scroll",upd);})();
window.__ryb={aquarium,chas:CH,get info(){ return [renderer.info.render.calls,renderer.info.render.triangles]; },get lineGap(){ if(!fish||!fish.userData.mouth) return -1; const a=line.geometry.attributes.position, n=a.count-1, m=fish.userData.mouth.getWorldPosition(new THREE.Vector3()); return Math.hypot(a.getX(n)-m.x,a.getY(n)-m.y,a.getZ(n)-m.z); },get sag(){ const a=line.geometry.attributes.position, n=a.count-1; let lo=1e9; for(let i=0;i<=n;i++) lo=Math.min(lo,a.getY(i)); return Math.min(a.getY(0),a.getY(n))-lo; },get free(){return isFree()},sim(n){const o=[];for(let i=0;i<n;i++){const c=pickCatch();o.push(c.junk?"🧺"+c.n:c.n+": "+pickText(c));if(c.junk)SAVE.junk[c.id]=1;}return o},set force(v){FORCE=v},get phase(){return phase},get lvl(){return lvl()},get state(){return state},get text(){return text},get bait(){return bait},get pos(){return pos},get tl(){return [tLeft,tMax,xtra,helped]},set left(v){tLeft=v},onChar};
