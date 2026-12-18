/* Барвинка · завдання по класах. Вмикається лише з ?set=… (коди 2115–2117, 2158, 3127, 4132, 5148, 6135).
   Панель «Завдання», «Здати» й «Надіслати вчителю» дає спільний ../seredovyshcha/kit.js; тут — набори
   і стежка за діями в Барвинці (події "bv:ev" з app.js). Без ?set= Барвинка працює як звичайна апка. */
(function(){"use strict";
const SET=new URLSearchParams(location.search).get("set");if(!SET)return;
document.documentElement.classList.add("bv-task");
{const l=document.createElement("link");l.rel="stylesheet";l.href="zavdannia.css";document.head.appendChild(l)}

/* ---------- що зробив учень (окремо для кожного набору) ---------- */
const D0=()=>({st:{},cols:[],fcols:[],sh:{},fill:0,leak:0,undoLeak:0,undo:0,stk:[],txt:0,save:0,saveK:[],hero:[],heroN:0,d3:0,anim:0,sym:0,mandLine:0,best:{},done:[],pxd:0,pages:[],house:{}});
let E=D0(),cur={k:null,key:"",mand:false},pend=false,leakOpen=false,saveT=0,startWanted=null;
const K=()=>window.KIT,B=()=>window.Barvynka;
const uniq=(a,v)=>{if(v!=null&&!a.includes(v))a.push(v)};
const store=()=>{clearTimeout(saveT);saveT=setTimeout(()=>{if(K())K().store(E)},250)};
const refresh=()=>{store();if(K())setTimeout(()=>K().refresh(),300)};
function pageKey(d){return d.k==="svg"?"svg:"+d.id:d.k==="url"?"url:"+(d.url||""):d.k==="blank"?(cur.mand?"mand":"blank"):d.k}
const isTeam=k=>/khvostata\//.test(k);
const SYM6=["6","8","12","16"];

/* колір за відтінком: кожен відтінок із палітри (і фактурні фарби) рахується */
function hsl(hex){const n=parseInt(hex.slice(1),16),r=(n>>16&255)/255,g=(n>>8&255)/255,b=(n&255)/255,mx=Math.max(r,g,b),mn=Math.min(r,g,b),l=(mx+mn)/2;let h=0,s=0;
  if(mx!==mn){const d=mx-mn;s=l>.5?d/(2-mx-mn):d/(mx+mn);h=mx===r?(g-b)/d+(g<b?6:0):mx===g?(b-r)/d+2:(r-g)/d+4;h*=60}return[h,s,l]}
const GROUP={
  red:c=>{const[h,s,l]=hsl(c);return(h<=16||h>=335)&&s>=.4&&l>=.28&&l<=.8},
  yellow:c=>{const[h,s,l]=hsl(c);return h>=38&&h<=64&&s>=.5&&l>=.4&&l<=.9},
  blue:c=>{const[h,s,l]=hsl(c);return h>=175&&h<=225&&s>=.35&&l>=.3&&l<=.92},
  brown:c=>{const[h,s,l]=hsl(c);return h>=10&&h<=42&&s>=.2&&l>=.12&&l<=.52}};
const HOUSE={roof:[340,210,"red"],wall:[350,400,"yellow"],win:[285,320,"blue"],door:[400,390,"brown"],sun:[660,160,null]};
function houseCheck(){if(cur.key!=="svg:budynochok"||!B()||!B().colorAtView)return;
  for(const[k,[x,y,g]]of Object.entries(HOUSE)){const c=B().colorAtView(x,y);E.house[k]=!!c&&(!g||GROUP[g](c))}}

addEventListener("bv:ev",e=>{const d=e.detail||{};
  switch(d.ev){
    case"stroke":E.st[d.tool]=(E.st[d.tool]||0)+1;if(d.tool==="brush"){E.st["b-"+d.kind]=(E.st["b-"+d.kind]||0)+1;uniq(E.cols,d.color)}
      if(d.sym&&d.sym!=="0")E.sym++;if(d.tool==="line"&&cur.mand&&SYM6.includes(d.sym))E.mandLine++;break;
    case"fill":E.fill++;uniq(E.fcols,d.color);if(d.sym&&d.sym!=="0")E.sym++;if(d.leak){E.leak++;leakOpen=true}break;
    case"undo":E.undo++;if(leakOpen){E.undoLeak++;leakOpen=false}break;
    case"sticker":uniq(E.stk,d.name||"?");break;
    case"text":if(d.len>=3)E.txt++;break;
    case"shape":E.sh[d.shape]=(E.sh[d.shape]||0)+1;break;
    case"save":E.save++;uniq(E.saveK,cur.key);break;
    case"hero":E.heroN++;uniq(E.hero,(d.name||"").trim().toLowerCase()||("герой "+(E.hero.length+1)));break;
    case"3d":E.d3++;break;
    case"anim":E.anim++;break;
    case"mandala":pend=true;break;
    case"page":cur.mand=pend&&d.k==="blank";pend=false;cur.k=d.k;cur.key=pageKey(d);leakOpen=false;uniq(E.pages,cur.key);if(d.k==="pxd"&&d.cols>=12)E.pxd++;break;
    case"prog":if(d.b){const r=d.a/d.b,key=cur.key+(d.nums?"#n":"");E.best[key]=Math.max(E.best[key]||0,r)}break;
    case"done":uniq(E.done,(d.px?"px:":d.nums?"n:":"")+cur.key);break;
    default:return}
  houseCheck();refresh()});

/* ---------- допоміжне для перевірок ---------- */
const n=(o,k)=>(o&&o[k])||0;
const bestOf=f=>Math.max(0,...Object.entries(E.best).filter(([k])=>f(k)).map(([,v])=>v));
const allCols=()=>{const a=E.cols.slice();E.fcols.forEach(c=>uniq(a,c));return a};

/* ---------- набори ---------- */
const hint=s=>s;
const SETS={
 r1:{name:"Знайомство з Барвинкою",cls:2,norm:10,start:"blank",story:"Барвинка — графічний редактор. Спробуй кожен інструмент: пензель, контур, фігури, заливку, гумку. Не бійся помилитися — ↶ усе поверне.",tasks:[
  {t:"Намалюй пензлем 🖌️ будь-яку лінію",ok:()=>n(E.st,"brush")>=1,hint:"Обери 🖌️ Пензель і проведи пальцем чи мишкою по аркушу."},
  {t:"Малюй пензлем <b>двома різними кольорами</b>",ok:()=>E.cols.length>=2,hint:"Після першої лінії торкнись іншого кольору в палітрі й проведи ще одну."},
  {t:"Проведи лінію інструментом ✒️ Контур",ok:()=>n(E.st,"line")>=1,hint:"Контур малює чорну лінію, як у розмальовці."},
  {t:"Намалюй фігурою 🔷 <b>коло</b>",ok:()=>n(E.sh,"circle")>=1,hint:"🔷 Фігури → ⚪ Коло, потім тягни пальцем по аркушу."},
  {t:"Намалюй фігурою 🔷 <b>прямокутник</b>",ok:()=>n(E.sh,"rect")>=1,hint:"🔷 Фігури → ⬜ Прямокутник."},
  {t:"Залий одну свою фігуру кольором 🪣",ok:()=>E.fill-E.leak>=1,hint:"🪣 Заливка: торкнись усередині кола чи прямокутника."},
  {t:"Зітри щось гумкою 🧽",ok:()=>n(E.st,"eraser")>=1,hint:"🧽 Гумка стирає фарбу або контури — обери, що саме."},
  {t:"Скасуй один крок ↶",ok:()=>E.undo>=1,hint:"Кнопка ↶ угорі. На планшеті — торкнись аркуша двома пальцями."},
  {t:"Збережи малюнок у «Мої роботи» 💾",ok:()=>E.save>=1,hint:"Кнопка 💾 Зберегти внизу панелі інструментів."}]},
 r2:{name:"Розмальовка: будиночок",cls:2,norm:10,start:"house",story:"Розфарбуй будиночок за завданням. Заливка заповнює замкнену ділянку. А м'ячик намальовано з дірочкою — подивись, що буде.",tasks:[
  {t:"Дах — <b>червоний</b>",ok:()=>!!E.house.roof,hint:"Обери червоний колір і 🪣 Заливку, торкнись даху."},
  {t:"Стіна — <b>жовта</b>",ok:()=>!!E.house.wall,hint:"Стіна — велика ділянка навколо вікна й дверей."},
  {t:"Вікно — <b>блакитне</b>",ok:()=>!!E.house.win,hint:"Будь-який блакитний відтінок підійде."},
  {t:"Двері — <b>коричневі</b>",ok:()=>!!E.house.door,hint:"Коричневий є в палітрі поруч із чорним."},
  {t:"Сонце — будь-яким кольором ☀️",ok:()=>!!E.house.sun,hint:"Залий коло сонця."},
  {t:"Залий м'ячик — і подивись, що станеться",ok:()=>E.leak>=1,hint:"У м'ячика незамкнений контур: фарба витече на все тло."},
  {t:"Скасуй витікання фарби ↶",ok:()=>E.undoLeak>=1,hint:"Одразу після витікання натисни ↶. Висновок: заливка працює лише в замкненому контурі."},
  {t:"Домалюй пензлем 🖌️ травичку чи квіти",ok:()=>n(E.st,"brush")>=1,hint:"Пензель з галочкою «Не виходити за лінії» не залазить на інші ділянки."},
  {t:"Збережи роботу 💾",ok:()=>E.saveK.includes("svg:budynochok"),hint:"💾 Зберегти — і будиночок буде в «Моїх роботах»."}]},
 r3:{name:"Чарівна листівка",cls:2,norm:12,start:"blank",story:"Зроби святкову листівку для друга: чарівні пензлі, наліпки, дзеркало й напис.",tasks:[
  {t:"Залий тло аркуша кольором 🪣",ok:()=>E.fill>=1,hint:"На чистому аркуші заливка фарбує весь фон."},
  {t:"Додай <b>2 різні</b> наліпки ⭐",ok:()=>E.stk.length>=2,hint:"⭐ Наліпки — торкнись двох різних."},
  {t:"Намалюй пензлем <b>Веселка</b> 🌈",ok:()=>n(E.st,"b-rainbow")>=1,hint:"🖌️ Пензель → Веселка: колір сам змінюється під час малювання."},
  {t:"Намалюй пензлем <b>Розпилювач</b> чи <b>Блискітки</b> ✨",ok:()=>n(E.st,"b-spray")+n(E.st,"b-glitter")>=1,hint:"Ці пензлі є в розділі «Пензель»."},
  {t:"Увімкни дзеркало (симетрію) і намалюй візерунок 🦋",ok:()=>E.sym>=1,hint:"У розділі «Чари» обери ↔ або 4, 6, 8… — рука повторюється дзеркально."},
  {t:"Додай напис 🔤 (щонайменше 3 літери)",ok:()=>E.txt>=1,hint:"🔤 Текст: торкнись аркуша й напиши, наприклад, «Вітаю»."},
  {t:"Збережи листівку 💾",ok:()=>E.save>=1,hint:"💾 Зберегти. Її можна ще й надрукувати 🖨️."}]},
 2158:{name:"Мій друг-цуценя",cls:2,norm:12,lvl:1,start:"team",story:"Обери цуценя з «Хвостатої команди», розфарбуй його за номерами, прикрась наліпками й підпиши ім'я.",tasks:[
  {t:"Відкрий цуценя з добірки «Хвостата команда» 🐶",ok:()=>E.pages.some(isTeam),hint:"🎨 Розмальовки → «Хвостата команда»."},
  {t:"Увімкни 🔢 «За номерами»",ok:()=>Object.keys(E.best).some(k=>isTeam(k)&&k.endsWith("#n")),hint:"Кнопка 🔢 є в розділі «Чари» при Заливці."},
  {t:"Розфарбуй щонайменше <b>90%</b> ділянок цуценяти",ok:()=>bestOf(isTeam)>=.9,hint:"Лічильник «Розфарбовано … з …» показує, скільки лишилося."},
  {t:"Додай <b>2 наліпки</b> ⭐",ok:()=>E.stk.length>=2,hint:"Кісточка, м'ячик, зірка — що пасує твоєму другу?"},
  {t:"Підпиши ім'я цуценяти 🔤",ok:()=>E.txt>=1,hint:"🔤 Текст: торкнись аркуша під цуценям."},
  {t:"Збережи роботу 💾",ok:()=>E.saveK.some(isTeam),hint:"💾 Зберегти, поки відкрите цуценя."}]},
 3127:{name:"Мандала-оберіг",cls:3,norm:12,lvl:2,start:"mandala",story:"Мандала — візерунок у колі, що повторюється навколо центру. Намалюй свою з дзеркальною симетрією й розфарбуй.",tasks:[
  {t:"Відкрий «🌀 Своя мандала»",ok:()=>E.pages.includes("mand"),hint:"Кнопка 🌀 Своя мандала в розділі розмальовок."},
  {t:"Намалюй контуром ✒️ перший візерунок із симетрією 6 і більше",ok:()=>E.mandLine>=1,hint:"«Чари» → симетрія 6✦, 8✦, 12✦ чи 16✦."},
  {t:"Додай ще <b>2 візерунки</b> контуром",ok:()=>E.mandLine>=3,hint:"Пелюстки, крапки, хвилі — у одному секторі, решта повториться."},
  {t:"Залий ділянки <b>4 різними</b> кольорами 🪣",ok:()=>E.fcols.length>=4,hint:"Кольори, що повторюються по колу, роблять візерунок спокійним."},
  {t:"Розфарбуй більшу частину мандали (70%)",ok:()=>bestOf(k=>k.startsWith("mand"))>=.7,hint:"Лічильник унизу показує, скільки ділянок уже розфарбовано."},
  {t:"Збережи мандалу 💾",ok:()=>E.saveK.includes("mand"),hint:"💾 Зберегти — оберіг буде в «Моїх роботах»."}]},
 4132:{name:"Герой для мультика",cls:4,norm:12,lvl:2,start:"blank",story:"Створи власного героя: намалюй, розфарбуй, зроби 3D-модель і оживи. Потім його можна взяти в МультСтудію.",tasks:[
  {t:"Намалюй героя: <b>3 і більше</b> контурів або фігур ✒️🔷",ok:()=>n(E.st,"line")+Object.values(E.sh).reduce((a,b)=>a+b,0)>=3,hint:"Тулуб — коло, голова — ще одне коло, вушка — трикутники."},
  {t:"Розфарбуй героя <b>трьома</b> кольорами",ok:()=>allCols().length>=3,hint:"Заливка чи пензель — обидва рахуються."},
  {t:"Збережи героя без фону: «🧑‍🎨 У Мої персонажі»",ok:()=>E.heroN>=1,hint:"Кнопка внизу панелі. Герой потрапить у наліпки й 🎒 скриню."},
  {t:"Зроби 3D-героя 🧸 і збережи його",ok:()=>E.d3>=1,hint:"Кнопка 🧸 3D-герой → покрути модель → збережи."},
  {t:"Оживи героя 🎞️",ok:()=>E.anim>=1,hint:"Кнопка 🎞️ Оживити показує, як герой рухається."},
  {t:"Збережи малюнок у «Мої роботи» 💾",ok:()=>E.save>=1,hint:"💾 Зберегти."}]},
 5148:{name:"Персонажі для гри",cls:5,norm:12,lvl:3,start:"blank",story:"Гра потребує персонажів: герой, ворог і предмет. Намалюй трьох, збережи без фону — і бери в ГраМайстерню через 🎒 скриню.",tasks:[
  {t:"Намалюй і збережи без фону <b>героя</b> 🧑‍🎨",ok:()=>E.heroN>=1,hint:"Намалюй на чистому аркуші, потім «🧑‍🎨 У Мої персонажі»."},
  {t:"Намалюй і збережи <b>ворога</b>",ok:()=>E.heroN>=2,hint:"Почни новий чистий аркуш: ✏️ Чистий аркуш."},
  {t:"Намалюй і збережи <b>предмет</b> (монетку, ключ, зірку)",ok:()=>E.heroN>=3,hint:"Предмети в грі збирають — зроби його яскравим."},
  {t:"Дай усім трьом <b>різні імена</b>",ok:()=>E.hero.length>=3,hint:"Ім'я питають, коли зберігаєш персонажа."},
  {t:"Використай фігури 🔷 або дзеркало",ok:()=>Object.values(E.sh).reduce((a,b)=>a+b,0)+E.sym>=1,hint:"Фігури й симетрія допомагають малювати рівно."},
  {t:"Зроби 3D-модель хоча б одного персонажа 🧸",ok:()=>E.d3>=1,hint:"Кнопка 🧸 3D-герой."}]},
 6135:{name:"Піксель-код",cls:6,norm:12,lvl:3,start:"pixel",story:"Комп'ютер зберігає картинку як сітку пікселів, де кожне число — колір. Розгадай чужий код і створи свій.",tasks:[
  {t:"Розгадай готовий піксель-код із добірки 🟩",ok:()=>E.done.some(k=>k.startsWith("px:px")),hint:"🎨 Розмальовки → «Піксель-коди». Обирай колір у підказці вгорі й заливай клітинки."},
  {t:"Створи свій піксель-код із фото чи картинки",ok:()=>E.pxd>=1,hint:"📷 З фото → 🟩 Піксель-код → 🎨 Розфарбувати."},
  {t:"Розфарбуй половину клітинок свого коду",ok:()=>bestOf(k=>k==="pxd")>=.5,hint:"Лічильник «Клітинок … з …» унизу."},
  {t:"Розгадай свій код повністю",ok:()=>E.done.includes("px:pxd"),hint:"Чарівна паличка в підказці допоможе знайти останні клітинки."},
  {t:"Збережи свій код у «Мої роботи» 💾",ok:()=>E.saveK.includes("pxd"),hint:"Тоді його можна відкрити й показати другу."}]}
};

/* ---------- стартовий аркуш набору ---------- */
async function openStart(k){const b=B(),s=SETS[k];if(!b||!s)return false;
  try{if(s.start==="house")await b.openSvg("budynochok");
    else if(s.start==="mandala")await b.myMandala();
    else if(s.start==="team"){await b.openBlank();b.showLib("team")}
    else if(s.start==="pixel"){await b.openBlank();b.showLib("pixel")}
    else{await b.openBlank();b.setTool(k==="r1"||k==="4132"||k==="5148"?"brush":"fill")}}catch(e){return false}
  return true}

window.BVTask={sets:SETS,
  /* app.js кличе це замість відновлення попередньої роботи; true = аркуш набору вже відкрито */
  async start(){if(!startWanted)return false;const k=startWanted;startWanted=null;return openStart(k)},
  boot(){const w=document.querySelector(".work");if(!w||!window.KIT)return;w.id="app";if(window.ResizeObserver){let t=0;new ResizeObserver(()=>{clearTimeout(t);t=setTimeout(()=>dispatchEvent(new Event("resize")),120)}).observe(w)}
    KIT.start({id:"barvynka",title:"Барвинка",sub:"Малюй і розфарбовуй",cls:2,sets:SETS,
      onSet(k,fresh){E=Object.assign(D0(),KIT.load(D0()));if(fresh){E=D0();KIT.store(E)}
        if(fresh){if(B())openStart(k);else startWanted=k}else if(!B())startWanted=null;
        setTimeout(()=>{houseCheck();KIT.refresh()},400)}});
    /* планшет і вузьке вікно: «Завдання» згорнуті в смужку, щоб аркуш був на весь екран */
    const sd=document.querySelector(".k-side"),tg=document.getElementById("kTog"),mm=q=>!!window.matchMedia&&matchMedia(q).matches;
    if(sd&&tg&&!mm("(max-width:860px)")&&(innerWidth<=1180||(innerWidth<=1400&&mm("(pointer:coarse)")))){
      sd.classList.add("min");tg.textContent="розгорнути ▴";
      sd.querySelector("h2").addEventListener("click",e=>{if(!e.target.closest("button")&&!mm("(max-width:860px)"))tg.click()})}},
  state:()=>E};
document.write('<script src="../seredovyshcha/kit.js"><\/script><script>BVTask.boot()<\/script>');
})();
