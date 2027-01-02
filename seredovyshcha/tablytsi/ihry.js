/* 🎮 ТаблиціЛаб: набори з числами самого учня (журнал ігор site/dani-ihor.js). Завдання рахуються від того, що справді є в таблиці, тож у кожного своя відповідь. */
(function(){
const SUM=/(СУМ|SUM)\(/,MAXX=/(МАКС|MAX)\(/,MINX=/(МІН|MIN|МИН)\(/,AVG=/(СЕРЕДНЄ|AVERAGE|СРЗНАЧ)\(/,CNT=/(РАХУНОКЯКЩО|COUNTIF)\(/,RND=/(ОКРУГЛ|ROUND)\(/;
const PLAY={ihry_ryb:["ryb","/rybalka/","🎣 До Рибалки","злови ще рибок"],ihry_ferma:["ferma","/ferma/","🌱 На Цифрову ферму","збери ще врожай"],ihry_frid:["frid","/fririder/","🚲 У Фрірайдер","доїдь до фінішу ще кілька разів"]};
window.IHT={PLAY,is:k=>!!PLAY[k],
 /* рядки для чистого набору: числа з журналу або лише заголовки */
 data(k){return window.DANI?DANI.table(PLAY[k][0]):{rows:[],n:0,cw:{}}},
 need(k){return window.DANI?DANI.G[PLAY[k][0]].min:4},
 sets(A){/* A: {V,F,bold,st,chart,colV} — доступ до аркуша */
  const {V,F,near,hasFn}=A,N=()=>{let n=0;while(n<40&&typeof V("B"+(n+2))==="number"&&String(V("A"+(n+2))||"").trim())n++;return n};
  const col=c=>{const o=[];for(let r=2;r<N()+2;r++)o.push(+V(c+r)||0);return o},sum=a=>a.reduce((s,v)=>s+v,0),avg=a=>a.length?sum(a)/a.length:0;
  const en=(k,fn)=>()=>N()>=IHT.need(k)&&!!fn();
  const head=["A1","B1","C1","D1"],bold=()=>head.every(r=>A.bold(r));
  const sorted=up=>{const b=col("D");return b.every((v,i)=>!i||(up?v>=b[i-1]:v<=b[i-1]))};
  const chartOn=c=>{const h=A.chart();if(!h)return false;const q=s=>String(s||"").toUpperCase().replace(/[\s$]/g,""),l=N()+1;return q(h.val)===c+"2:"+c+l&&q(h.lab)==="A2:A"+l};
  const avg1=(r,c)=>{const a=avg(col(c)),v=V(r);return hasFn(r,AVG)&&(RND.test(F(r).toUpperCase())?near(v,Math.round(a*10)/10,.0011):near(v,a,.0011)&&A.st(r).nf==="num"&&A.st(r).d===1)};
  const bag={t:"Натисни під діаграмою <b>🎒 Діаграму в рюкзак</b>. Потім постав її на слайд у ПрезентаціяЛаб.",ok:()=>!!A.s().bag};
  const one="Функція AVERAGE і формат «Числовий» з одним знаком (кнопки «,0→ / ←,0») або <b>=ROUND(AVERAGE(…);1)</b>";
  const chartH="Виділи клітинки від A2 до останнього числа в стовпці D (Shift або кнопка «⇲ Діапазон»), далі <b>Вставлення → 📊 Діаграма</b>";
  const SRT="Торкнись A2, виділи все до останнього числа в стовпці D (Shift або «⇲ Діапазон»), далі <b>Формули й дані → Я→А ↓</b>";
  return{
   ihry_ryb:{name:"🎮 Мій улов із Рибалки (7 клас)",cls:7,lvl:2,norm:15,story:"Кожен рядок таблиці — риба, яку зловив саме ти: гра записала її вагу, твою швидкість друку й помилки. Порахуй улов і покажи його діаграмою.",tasks:[
    {t:"Зроби заголовки <b>A1:D1</b> напівжирними.",ok:en("ihry_ryb",bold)},
    {t:"У <b>G2</b> порахуй вагу всього улову функцією SUM.",hint:"Дужки обіймають усі ваги в стовпці D: від D2 до останньої риби",ok:en("ihry_ryb",()=>hasFn("G2",SUM)&&near(V("G2"),sum(col("D"))))},
    {bit:{say:"Якщо я зловлю ще одну рибу й допишу її під таблицею, SUM сама додасть новий рядок.",ok:false,why:"Формула рахує лише свій діапазон. Новий рядок під ним треба додати до діапазону."},t:"У <b>G3</b> знайди найважчу рибу функцією MAX.",ok:en("ihry_ryb",()=>hasFn("G3",MAXX)&&near(V("G3"),Math.max(...col("D"))))},
    {t:"У <b>G4</b> порахуй середню вагу з <b>одним знаком після коми</b>.",hint:one,ok:en("ihry_ryb",()=>avg1("G4","D"))},
    {t:"У <b>G5</b> функцією COUNTIF порахуй, скільки рибок ти витягнув <b>без жодної помилки</b> (стовпець C).",hint:"Умова — число 0: <b>=COUNTIF(C2:C…;0)</b>",ok:en("ihry_ryb",()=>hasFn("G5",CNT)&&V("G5")===col("C").filter(v=>v===0).length)},
    {t:"Відсортуй рядки з рибою <b>від найважчої до найлегшої</b>. Підсумки праворуч не чіпай.",hint:SRT,ok:en("ihry_ryb",()=>sorted(false))},
    {t:"Побудуй діаграму: підписи — риби (стовпець A), значення — ваги (стовпець D), без заголовків.",hint:chartH,ok:en("ihry_ryb",()=>chartOn("D"))},bag]},
   ihry_frid:{name:"🎮 Мої заїзди у Фрірайдері (7 клас)",cls:7,lvl:3,norm:15,story:"Гра записала кожен твій фініш: трасу, час, падіння й очки за трюки. З'ясуй, коли ти їдеш найкраще, і доведи це діаграмою.",tasks:[
    {t:"Зроби заголовки <b>A1:D1</b> напівжирними.",ok:en("ihry_frid",bold)},
    {t:"У <b>G2</b> знайди найкращий час. Подумай, яка функція потрібна: MAX чи MIN.",hint:"У перегонах найкращий час — найменший",ok:en("ihry_frid",()=>hasFn("G2",MINX)&&near(V("G2"),Math.min(...col("D"))))},
    {t:"У <b>G3</b> порахуй середній час з <b>одним знаком після коми</b>.",hint:one,ok:en("ihry_frid",()=>avg1("G3","D"))},
    {t:"У <b>G4</b> порахуй усі падіння функцією SUM.",ok:en("ihry_frid",()=>hasFn("G4",SUM)&&near(V("G4"),sum(col("B"))))},
    {t:"У <b>G5</b> функцією COUNTIF порахуй заїзди <b>без падінь</b>.",hint:"Умова — число 0 у стовпці B",ok:en("ihry_frid",()=>hasFn("G5",CNT)&&V("G5")===col("B").filter(v=>v===0).length)},
    {t:"Побудуй діаграму часу: підписи — траси (стовпець A), значення — час (стовпець D), без заголовків.",hint:chartH,ok:en("ihry_frid",()=>chartOn("D"))},bag]},
   ihry_ferma:{name:"🎮 Мій урожай із Цифрової ферми (8 клас)",cls:8,lvl:2,norm:15,story:"Кожен рядок — лоток мікрозелені, який ти виростив і зібрав. Порахуй виторг і дізнайся, що вирощувати вигідніше.",tasks:[
    {t:"Зроби заголовки <b>A1:D1</b> напівжирними.",ok:en("ihry_ferma",bold)},
    {t:"У стовпці <b>D</b> порахуй виторг кожного лотка: урожай × ціна. Формулу скопіюй до останнього рядка.",hint:"У D2: <b>=B2*C2</b>, далі тягни маркер заповнення вниз",ok:en("ihry_ferma",()=>{for(let r=2;r<N()+2;r++)if(!F("D"+r).trim().startsWith("=")||!near(V("D"+r),V("B"+r)*V("C"+r)))return false;return true})},
    {t:"У <b>G2</b> порахуй увесь виторг функцією SUM.",ok:en("ihry_ferma",()=>hasFn("G2",SUM)&&near(V("G2"),sum(col("D")))&&V("G2")>0)},
    {t:"У <b>G3</b> знайди найбільший виторг з одного лотка функцією MAX.",ok:en("ihry_ferma",()=>hasFn("G3",MAXX)&&near(V("G3"),Math.max(...col("D")))&&V("G3")>0)},
    {t:"У <b>G4</b> порахуй середній урожай лотка з <b>одним знаком після коми</b>.",hint:one,ok:en("ihry_ferma",()=>avg1("G4","B"))},
    {t:"У <b>G5</b> функцією COUNTIF порахуй лотки, де врожай <b>більший за 0,5 кг</b>.",hint:"Умову зі знаком пишуть у лапках: <b>\">0,5\"</b>",ok:en("ihry_ferma",()=>hasFn("G5",CNT)&&V("G5")===col("B").filter(v=>v>.5).length)},
    {t:"Побудуй діаграму виторгу: підписи — культури (стовпець A), значення — виторг (стовпець D), без заголовків.",hint:chartH,ok:en("ihry_ferma",()=>chartOn("D"))},bag]}}}};
})();
