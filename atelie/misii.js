/* Ательє героя · місії й «Замовлення дня». Умови перевіряє світ: ok(L,x) → чи виконано, а now(L,x) каже, як є зараз */
import{ZR,PAL,pal,lum,rgb,used,symX,symY,stat,plain}from"./tkanyna.js";
import{CUT}from"./lialka.js";
const has=(L,s,k)=>!!(L.w[s]&&(!k||L.w[s].k===k));
const f8=(z,p="vesel",r="row",s=1)=>({n:8,d:ZR[z][1],p,r,s});
const g=(sl,k,f,v)=>({k,v:v||(CUT[sl][k].v||[]).slice(),f});
export const TG={"тепле":"теплих","легке":"легких","від дощу":"від дощу","святкове":"святкових","спорт":"спортивних"};
export const tagN=(L,t)=>Object.entries(L.w).filter(([s,G])=>G&&CUT[s]&&CUT[s][G.k]&&CUT[s][G.k].tg.includes(t)).length;
/* частка світлих клітинок: їх видно у фарах */
export const light=F=>F?stat(F).reduce((a,k,i)=>a+(lum(pal(F)[i])>.72?k:0),0):0;
export const seen=L=>Math.round(12+70*light(L.w.top&&L.w.top.f)+38*light(L.w.bot&&L.w.bot.f)+(L.w.back?20*light(L.w.back.f):0)+(L.w.head?10*light(L.w.head.f):0));
/* схованка: яку частку героя сова відрізняє від лісу */
const FOR=["#6a994e","#386641","#a7c957","#7f5539","#283618","#4f7f45"].map(rgb);
const forest=h=>{const c=rgb(h);return FOR.some(q=>Math.hypot(q[0]-c[0],q[1]-c[1],q[2]-c[2])<62)};
export const hid=F=>F?stat(F).reduce((a,k,i)=>a+(forest(pal(F)[i])?k:0),0):0;
export const spot=L=>Math.round(100*(1-(.4*hid(L.w.top&&L.w.top.f)+.32*hid(L.w.bot&&L.w.bot.f)+.2*hid(L.w.head&&L.w.head.f)+.08*hid(L.w.shoe&&L.w.shoe.f))));
/* назва кольору */
export function hue(h){const[r,G,b]=rgb(h),M=Math.max(r,G,b),m=Math.min(r,G,b),l=(M+m)/510,s=M===m?0:(M-m)/(255-Math.abs(M+m-255));if(l<.17)return"темного";if(l>.9&&s<.75||s<.12&&l>.75)return"білого";if(s<.14)return"сірого";let H=M===r?((G-b)/(M-m)+6)%6:M===G?(b-r)/(M-m)+2:(r-G)/(M-m)+4;H*=60;
 if(H<12||H>=342)return l>.72?"рожевого":"червоного";if(H<42)return l<.45?"коричневого":"помаранчевого";if(H<68)return"жовтого";if(H<168)return"зеленого";if(H<200)return"блакитного";if(H<244)return"синього";if(H<292)return"фіолетового";return"рожевого"}
const WT={top:4,bot:3,shoe:1,head:1.4,back:2};
export function domin(L){const o={};for(const s in WT)if(L.w[s]&&L.w[s].f)stat(L.w[s].f).forEach((k,i)=>{const q=hue(pal(L.w[s].f)[i]);o[q]=(o[q]||0)+k*WT[s]});let b=null;for(const q in o)if(!b||o[q]>o[b])b=q;return b}
export function cols(L,sl=["top","bot","shoe","head"]){const S=new Set;for(const s of sl)if(L.w[s]&&L.w[s].f)for(const i of new Set(L.w[s].f.d))S.add(pal(L.w[s].f)[+i]);return S.size}
/* м4: рядки 1–4 диктують числами, 5–8 віддзеркалюють перші чотири */
export const KOD=["20000002","02000020","00211200","00133100"];
export const KODF=KOD.concat([...KOD].reverse()).join("");
const eqRows=F=>F&&F.n===8?[0,1,2,3,4,5,6,7].filter(y=>F.d.substr(y*8,8)===KODF.substr(y*8,8)).length:0;
/* м5: правило «кожен рядок зсунуто на 1 клітинку вправо» */
const R0="11220000",sh=(s,k)=>s.slice(8-k)+s.slice(0,8-k);
export const RULE=[0,1,2,3,4,5,6,7].map(k=>k?sh(R0,k):R0);
const BR={2:"11220000",5:"00220011",6:"22000102"};
export const BROKEN=RULE.map((r,i)=>BR[i]||r).join("");
export const badRows=F=>F&&F.n===8?[0,1,2,3,4,5,6,7].filter(y=>F.d.substr(y*8,8)!==RULE[y]):[0,1,2,3,4,5,6,7];
/* м7: речі, з яких складають правила */
export const PRAV=["top:kur","hand:par","shoe:cho","head:sha","top:hud","back:sha","top:tee","bot:sho","shoe:san","head:kep"];
export const WET=[["rain","🌧️","дощ","від дощу"],["snow","❄️","сніг","тепле"],["sun","☀️","сонце","легке"]];
const tagOf=q=>{const[s,k]=q.split(":");return CUT[s][k].tg};
const rul=(x,w,t)=>{const a=(x.r&&x.r[w])||[];return a.length===2&&a.every(q=>tagOf(q).includes(t))};
export const WF={"top:kur":f8(6,"vesel"),"hand:par":f8(1,"tsuk"),"shoe:cho":plain("vesel",2),"head:sha":f8(0,"vysh"),"top:hud":f8(5,"vysh"),"back:sha":f8(0,"vesel"),"top:tee":f8(1,"tsuk"),"bot:sho":plain("vesel",4),"shoe:san":plain("lis",7),"head:kep":plain("vesel",2)};
export function weatherLook(L,x,w){const W={...L.w};for(const q of(x.r&&x.r[w])||[]){const[s,k]=q.split(":");W[s]=W[s]&&W[s].k===k?W[s]:{k,v:(CUT[s][k].v||[]).slice(),f:WF[q]}}return{...L,w:W}}

export const MIS=[
 {id:"m1",g:2,n:"Перша форма",em:"👕",who:"Піксик",sc:"park",ev:"moth",give:["hand","pal","Чарівна паличка"],
  txt:"Герой загубив валізу! Одягни його для прогулянки й намалюй на футболці свій малюнок. На яскраве прилетять метелики.",
  w:()=>({}),
  need:[{t:"Верх, низ і взуття вдягнені",ok:L=>has(L,"top")&&has(L,"bot")&&has(L,"shoe"),h:"Обери річ у вкладках «Верх», «Низ» і «Взуття»"},
   {t:"На верху твій малюнок: 3 фарби або більше",ok:(L,x)=>has(L,"top")&&used(L.w.top.f)>=3&&!!x.p,now:L=>has(L,"top")?"зараз фарб: "+used(L.w.top.f):"",h:"«Верх» → «Тканина» → малюй клітинки різними фарбами"}]},
 {id:"m2",g:2,n:"Орнамент для свята",em:"🌺",who:"Шкільний концерт",sc:"sviato",ev:"clap",give:["head","vin","Вінок"],
  txt:"На концерт потрібна вишиванка. Увімкни дзеркало ✚: малюєш одну чверть, а решта домальовується сама.",
  w:()=>({bot:g("bot","sht",plain("vesel",7)),shoe:g("shoe","kro",plain("vesel",0)),top:g("top","sor",plain("vysh",0))}),
  need:[{t:"Верх у палітрі «Вишиванка»",ok:L=>has(L,"top")&&L.w.top.f.p==="vysh",h:"«Верх» → «Тканина» → палітра «Вишиванка»"},
   {t:"Візерунок однаковий ліворуч і праворуч, угорі й унизу",ok:L=>has(L,"top")&&used(L.w.top.f)>1&&symX(L.w.top.f)&&symY(L.w.top.f),h:"Увімкни дзеркало ✚ і домалюй: воно саме повторить кожну клітинку"},
   {t:"3 фарби або більше",ok:L=>has(L,"top")&&used(L.w.top.f)>=3,now:L=>has(L,"top")?"зараз: "+used(L.w.top.f):"",h:"Додай ще одну фарбу"}]},
 {id:"m3",g:2,n:"Нічний похід",em:"🔦",who:"Клуб мандрівників",sc:"nich",ev:"car",give:["hand","lih","Ліхтарик"],
  txt:"Уночі водій бачить лише світлі клітинки: вони сяють у фарах, а темні зникають. Зроби одяг, який видно здалеку.",
  w:()=>({top:g("top","kur",f8(2,"kosmos",undefined,1)),bot:g("bot","sht",plain("vesel",7)),shoe:g("shoe","cho",plain("vesel",7))}),
  need:[{t:"Водій бачить героя за 75 метрів",ok:L=>seen(L)>=75,now:L=>"зараз за "+seen(L)+" м",h:"Додай білих чи жовтих клітинок на верх і на низ"},
   {t:"Наплічник на спині",ok:L=>has(L,"back","nap"),h:"«Спина» → «Наплічник»"},
   {t:"На верху є і світлі, і темні клітинки",ok:L=>has(L,"top")&&light(L.w.top.f)>0&&light(L.w.top.f)<1,h:"Лиши трохи темних клітинок: удень так красивіше"}]},
 {id:"m4",g:3,n:"Код від друга",em:"🔢",who:"Робот Біт",sc:"park",ev:"twin",give:["back","kry","Крила"],
  txt:"Біт хоче таку саму футболку, як у нього, але малюнок надіслав числами: номер фарби для кожної клітинки. Збери його.",
  code:1,w:()=>({top:g("top","tee",plain("vesel",0)),bot:g("bot","sho",plain("vesel",4)),shoe:g("shoe","kro",plain("vesel",0))}),
  need:[{t:"Рядки 1–4 за числами Біта",ok:L=>has(L,"top")&&L.w.top.f.p==="vesel"&&L.w.top.f.n===8&&[0,1,2,3].every(y=>L.w.top.f.d.substr(y*8,8)===KOD[y]),now:L=>"правильних рядків: "+Math.min(4,[0,1,2,3].filter(y=>has(L,"top")&&L.w.top.f.n===8&&L.w.top.f.d.substr(y*8,8)===KOD[y]).length),h:"«Верх» → «Тканина» → «Код»: набери рядок цифрами"},
   {t:"Рядки 5–8 такі самі, як 4, 3, 2, 1",ok:L=>has(L,"top")&&L.w.top.f.p==="vesel"&&eqRows(L.w.top.f)===8,now:L=>"усього: "+eqRows(has(L,"top")&&L.w.top.f)+" з 8",h:"П'ятий рядок повторює четвертий, шостий третій, сьомий другий, восьмий перший"}]},
 {id:"m5",g:3,n:"Помилка на фабриці",em:"🏭",who:"Фабрика тканин",sc:"fabryka",ev:"belt",give:["pal","neon","Палітра «Неон»"],
  txt:"Верстат друкує тканину за правилом: кожен рядок зсунутий на 1 клітинку вправо. Але в кількох рядках збій. Знайди й полагодь.",
  w:()=>({top:g("top","hud",{n:8,d:BROKEN,p:"vesel",r:"row",s:2}),bot:g("bot","sht",plain("vesel",7)),shoe:g("shoe","kro",plain("vesel",1))}),
  need:[{t:"Усі 8 рядків ідуть за правилом",ok:L=>has(L,"top")&&!badRows(L.w.top.f).length,now:L=>{const n=badRows(has(L,"top")?L.w.top.f:null).length;return n?"рядків зі збоєм: "+n:"збоїв немає"},h:"Порівняй сусідні рядки: сходинки мають спускатися вправо без розривів"}]},
 {id:"m6",g:3,n:"Схованка в лісі",em:"🦉",who:"Юні натуралісти",sc:"lis",ev:"owl",give:["back","jet","Реактивний ранець"],
  txt:"Герой фотографує сову й не хоче її злякати. Добери кольори лісу й зроби плями, щоб злитися з кущами.",
  w:()=>({top:g("top","kur",plain("vesel",1)),bot:g("bot","sht",plain("vesel",4)),shoe:g("shoe","cho",plain("lis",3))}),
  need:[{t:"Сова помічає не більше 15 %",ok:L=>spot(L)<=15,now:L=>"зараз "+spot(L)+" %",h:"Візьми палітру «Ліс» для верху, низу й шапки. Біле й червоне сова бачить одразу"},
   {t:"На верху плями: 3 фарби або більше",ok:L=>has(L,"top")&&used(L.w.top.f)>=3,now:L=>has(L,"top")?"зараз: "+used(L.w.top.f):"",h:"Зразок «Плями» легко переробити"}]},
 {id:"m7",g:4,n:"Прогноз погоди",em:"🌦️",who:"Метеостанція",sc:"mist",ev:"sky",give:["shoe","rak","Ракетні черевики"],
  txt:"Погода зміниться тричі, а передягнутися герой має сам. Склади для нього правила ЯКЩО… ТО… ІНАКШЕ.",
  rules:1,w:()=>({top:g("top","tee",plain("vesel",0)),bot:g("bot","sht",plain("vesel",4)),shoe:g("shoe","kro",plain("vesel",1))}),
  need:WET.map(([w,e,n,t],i)=>({t:(i===0?"ЯКЩО дощ, ТО дві речі від дощу":i===1?"ІНАКШЕ ЯКЩО сніг, ТО дві теплі":"ІНАКШЕ (сонце) дві легкі"),ok:(L,x)=>rul(x,w,t),h:"Торкнися віконця біля слова «"+n+"» і вибери дві речі"}))},
 {id:"m8",g:4,n:"Модель за формулою",em:"📐",who:"Лабораторія моделей",sc:"fabryka",ev:"gate",give:["head","sho","Шолом і сцена «Море»"],
  txt:"Худі має точно підійти до воріт сканера. Розміри задано формулами: порахуй їх і постав повзунки.",
  w:()=>({top:g("top","hud",f8(3,"metal"),[8,3,9]),bot:g("bot","sht",plain("vesel",7)),shoe:g("shoe","kro",plain("vesel",0))}),
  need:[{t:"Довжина = 3",ok:L=>has(L,"top","hud")&&L.w.top.v[0]===3,now:L=>has(L,"top","hud")?"зараз "+L.w.top.v[0]:"вдягни худі",h:"Повзунок «Довжина» у вкладці «Верх»"},
   {t:"Рукав = довжина × 2",ok:L=>has(L,"top","hud")&&L.w.top.v[1]===6,now:L=>has(L,"top","hud")?"зараз "+L.w.top.v[1]:"",h:"Довжина 3, отже помнож 3 на 2"},
   {t:"Ширина = рукав − 4",ok:L=>has(L,"top","hud")&&L.w.top.v[2]===2,now:L=>has(L,"top","hud")?"зараз "+L.w.top.v[2]:"",h:"Спершу порахуй рукав, потім відніми 4"}]},
 {id:"m9",g:4,n:"Форма для команди",em:"⚽",who:"Збірна «Байти»",sc:"stadion",ev:"team",give:["head","kor","Корона"],
  txt:"Один стиль на всю команду: зміниш його раз, і зміниться в усіх. Зроби форму з емблемою, щоб уболівальники впізнали здалеку.",
  w:()=>({}),
  need:[{t:"Верх, низ і взуття вдягнені",ok:L=>has(L,"top")&&has(L,"bot")&&has(L,"shoe"),h:"Обери річ у кожній вкладці"},
   {t:"На верху емблема",ok:L=>has(L,"top")&&L.w.top.f.r==="emb"&&used(L.w.top.f)>1,h:"«Верх» → «Тканина» → повтор «Емблема»"},
   {t:"Разом не більше 3 кольорів",ok:L=>has(L,"top")&&cols(L)<=3,now:L=>"зараз "+cols(L),h:"Лиши 2–3 фарби на всіх речах, хай повторюються"},
   {t:"Дві спортивні речі",ok:L=>tagN(L,"спорт")>=2,now:L=>"зараз "+tagN(L,"спорт"),h:"Майка, шорти, кросівки, кепка, м'яч"}]}];
export const mis=id=>MIS.find(m=>m.id===id);
export const GR={2:"2 клас · Малюю",3:"3 клас · Кодую",4:"4 клас · Програмую"};
/* що відкрила місія */
export const lockOf=(s,k)=>s==="pal"?PAL[k].lock:(CUT[s]&&CUT[s][k]||{}).lock;

/* ---------- Замовлення дня: те саме для всіх у цей день ---------- */
const rnd=s=>{let h=2166136261;for(const c of s){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}return()=>{h^=h<<13;h^=h>>>17;h^=h<<5;return(h>>>0)/4294967296}};
const DAY=[["park","легке","Пікнік у парку"],["mist","від дощу","Прогулянка під дощем"],["zyma","тепле","Зимова мандрівка"],["sviato","святкове","Виступ на концерті"],["stadion","спорт","День спорту"]];
const WHOD=["Піксик","Робот Біт","Цифрова ферма","Клуб мандрівників","Кібер-фортеця","Шкільна газета","Юні натуралісти"];
const NQ={2:"Дві",3:"Три"},AD={"тепле":["теплі речі","тепла"],"легке":["легкі речі"],"від дощу":["речі від дощу"],"святкове":["святкові речі"],"спорт":["спортивні речі"]};
export function dayId(d=new Date){return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")}
export function order(id=dayId()){const r=rnd("atelie"+id);for(let i=0;i<4;i++)r();const D=DAY[r()*DAY.length|0],who=WHOD[r()*WHOD.length|0],c=["синього","зеленого","червоного","жовтого","фіолетового"][r()*5|0],n=r()<.5?2:3;
 const V=[{t:"Візерунок на верху симетричний",ok:L=>has(L,"top")&&used(L.w.top.f)>1&&symX(L.w.top.f),h:"Увімкни дзеркало ↔ у тканині"},
  {t:"На верху рівно 3 фарби",ok:L=>has(L,"top")&&used(L.w.top.f)===3,now:L=>has(L,"top")?"зараз "+used(L.w.top.f):"",h:"Порахуй фарби на тканині верху"},
  {t:"Рукав = довжина + 2",ok:L=>has(L,"top")&&L.w.top.v[1]>=0&&L.w.top.v[1]===L.w.top.v[0]+2,now:L=>has(L,"top")&&L.w.top.v[1]>=0?`довжина ${L.w.top.v[0]}, рукав ${L.w.top.v[1]}`:"",h:"Повзунки у вкладці «Верх» → «Крій»"},
  {t:"На верху емблема",ok:L=>has(L,"top")&&L.w.top.f.r==="emb"&&used(L.w.top.f)>1,h:"«Тканина» → повтор «Емблема»"}];
 const v=V[r()*V.length|0],wm=D[1];
 return{id:"day",day:id,n:D[2],em:"📮",who,sc:D[0],ev:"day",so:D[0]==="mist"?{w:"rain"}:{},txt:"Нове замовлення щодня, однакове для всіх. Покажи своє рішення другові: у вас вийде по-різному.",w:()=>null,
  need:[{t:NQ[n]+" "+AD[wm][0],ok:L=>tagN(L,wm)>=n,now:L=>"зараз "+tagN(L,wm),h:"На картках речей є позначки: шукай «"+wm+"»"},{t:"Найбільше "+c,ok:L=>domin(L)===c,now:L=>{const q=domin(L);return q?"зараз "+q:""},h:"Верх і низ займають найбільше місця"},v]}}
/* спостереження світу у «Вільно»: без оцінок, лише що сталося і чому */
export function world(L,sc,so={}){const o=[];
 if(sc==="nich")o.push(`Водій помітив героя за ${seen(L)} м. ${seen(L)<50?"Світлі клітинки допомогли б побачити раніше.":"Світлі клітинки сяють у фарах."}`);
 if(sc==="lis"){const s=spot(L);o.push(s<=15?`Сова пролетіла повз: лише ${s} % одягу відрізняється від лісу.`:`Сова помітила героя: ${s} % одягу не схоже на ліс.`)}
 if(sc==="mist"&&so.w==="rain"){const n=tagN(L,"від дощу");o.push(n>=2?"Герой сухий: речі від дощу спрацювали.":"Герой промок. Парасоля, плащ чи чобітки допоможуть.")}
 if(sc==="zyma"||sc==="mist"&&so.w==="snow"){const n=tagN(L,"тепле");o.push(n>=2?"Герою тепло, можна танцювати на снігу.":"Герой тремтить від холоду. Додай теплих речей.")}
 if(sc==="park"||sc==="mist"&&!so.w){const n=moths(L);o.push(n>4?`Прилетіло метеликів: ${n}. Їм до вподоби яскраві клітинки.`:n?`Прилетіло метеликів: ${n}. Додай яскравих кольорів, і їх стане більше.`:"Метелики не помітили темного одягу.")}
 if(sc==="stadion"){const n=cols(L);o.push(n<=3?`У формі ${n===1?"1 колір":n+" кольори"}: трибуни впізнали команду здалеку.`:`У формі ${n} кольорів: здалеку вони змішуються.`)}
 if(sc==="sviato"){const n=tagN(L,"святкове");o.push(n>=2?"Зал аплодує стоячи: одягу для свята щонайменше дві речі.":"Зал аплодує. Святкова річ додасть конфеті.")}
 if(sc==="kosmos")o.push(L.w.head&&L.w.head.k==="sho"?"У шоломі можна гуляти без корабля. На цій планеті стрибають утричі вище.":"На цій планеті стрибають утричі вище. Без шолома довго не погуляєш!");
 if(sc==="more")o.push(L.w.head&&L.w.head.k==="sho"?"Шолом тримає повітря, і рибки знайомляться з героєм.":"Рибки вітаються! Для глибини стане в пригоді шолом.");
 return o}
export function moths(L){const s=Object.values(L.w).filter(q=>q&&q.f);if(!s.length)return 0;let a=0,n=0;for(const q of s){stat(q.f).forEach((k,i)=>{const[r,G,b]=rgb(pal(q.f)[i]),M=Math.max(r,G,b),m=Math.min(r,G,b);a+=k*(M?(M-m)/M:0)*(M/255)});n++}return Math.round(a/n*7)+(used(s[0].f)>2?1:0)}
