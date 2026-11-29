// «Цифрова ферма»: модель теплиці з мікрозеленню, місії, формули й правила автоматизації.
export const CROPS = {
 redys:{n:"Редиска",e:"🌱",days:7,kg:.5,seed:20,price:180,col:"#c2255c"},
 goroh:{n:"Горох",e:"🫛",days:10,kg:.7,seed:25,price:160,col:"#5c940d"},
 sonyah:{n:"Соняшник",e:"🌻",days:9,kg:.6,seed:22,price:170,col:"#e8a317"},
 brokoli:{n:"Броколі",e:"🥦",days:8,kg:.4,seed:35,price:260,col:"#2b8a3e"}
};
export const TRAYS = 6;
export const PRICE = {lampH:.25, fan:6, heat:12, water:1, mist:5};   // грн: година світла на лоток, вентилятор/обігрівач за день, полив лотка

/* ---------- одна доба ---------- */
// st: {day, money, out:[темп. надворі по днях], trays:[{crop,age,g,h,m,mould}], hist:[...] , set:{lamp,fan,heat,water:Set}}
export function newTray(){ return {crop:null,age:0,g:0,h:100,m:55,mould:0,dead:false,dr:.8+Math.random()*.45}; }
export function climate(st,set,outT){ // мікроклімат за день
 const lampsOn=st.trays.filter(t=>t.crop&&!t.dead).length||1;
 let T = outT + (set.heat?7:0) + set.lamp*.22 - (set.fan?5.5:0) - (set.mist?4.5:0);
 let H = 58 + (set.water.size*4) - (set.fan?14:0) + Math.max(0,24-T)*.6 + (st.humid||0) + (set.mist?16:0);
 H=Math.max(20,Math.min(98,H)); T=Math.round(T*10)/10; H=Math.round(H);
 return {T,H};
}
export function step(st,set,outT,power){ // power — скільки кВт·год є (відключення), null = без обмежень
 const {T,H}=climate(st,set,outT); const ev=[]; let cost=0;
 const active=st.trays.filter(t=>t.crop&&!t.dead).length;
 cost += set.lamp*PRICE.lampH*Math.max(1,active) + (set.fan?PRICE.fan:0) + (set.heat?PRICE.heat:0) + (set.mist?PRICE.mist:0) + set.water.size*PRICE.water;
 st.trays.forEach((t,i)=>{
  if(set.water.has(i)) t.m=Math.min(100,t.m+38);
  t.m=Math.max(0,t.m-(9+Math.max(0,T-22)*1.6-(set.fan?-2:0))*(t.dr||1));
  if(!t.crop||t.dead) return;
  const C=CROPS[t.crop]; t.age++;
  const fT = T>=18&&T<=26?1: T>=14&&T<=30?.6:.2;
  const fM = t.m>=40&&t.m<=80?1: t.m>=25&&t.m<=90?.55:.1;
  const fL = Math.min(1,set.lamp/12) * (set.lamp>18?.8:1);
  t.g=Math.min(1.2,t.g+ (1/C.days)*fT*fM*Math.max(.15,fL)*1.08);
  let dmg=0; if(T>32) dmg+=22; else if(T>29) dmg+=8; if(T<12) dmg+=15;
  if(t.m<15) dmg+=30; else if(t.m<25) dmg+=10;
  if(set.lamp<6) dmg+=6;
  if(H>80 && t.m>75) t.mould+=1; else if(H<70) t.mould=Math.max(0,t.mould-1);
  if(t.mould>=2){ dmg+=18; if(t.mould===2) ev.push({k:"mould",i}); }
  if(t.g>=1.15) dmg+=10; // переросла
  t.h=Math.max(0,t.h-dmg); if(t.h<=0&&!t.dead){ t.dead=true; ev.push({k:"dead",i}); }
 });
 st.money-=Math.round(cost); st.day++;
 const rec={day:st.day,T,H,out:outT,lamp:set.lamp,fan:set.fan?1:0,m:st.trays.map(t=>Math.round(t.m)),g:st.trays.map(t=>t.crop?Math.round(t.g*100):null),h:st.trays.map(t=>t.crop?Math.round(t.h):null),cost:Math.round(cost)};
 st.hist.push(rec); st.last={T,H};
 return {rec,ev,cost};
}
export function harvest(st,i){ const t=st.trays[i]; if(!t.crop||t.dead||t.g<1) return null; const C=CROPS[t.crop]; const kg=Math.round(C.kg*(t.h/100)*Math.min(1,t.g)*100)/100; const r={crop:t.crop,kg}; st.trays[i]=Object.assign(newTray(),{m:t.m,dr:t.dr}); st.stock[t.crop]=(st.stock[t.crop]||0)+kg; return r; }
export function sow(st,i,crop){ const t=st.trays[i]; if(t.crop) return false; const C=CROPS[crop]; if(st.money<C.seed) return false; st.money-=C.seed; Object.assign(t,{crop,age:0,g:0,h:100,mould:0,dead:false}); return true; }
export function clean(st,i){ const t=st.trays[i]; st.trays[i]=Object.assign(newTray(),{m:Math.min(t.m,50)}); }

/* ---------- правила автоматизації ---------- */
export const SENS={T:"температура",H:"вологість повітря",m:"найсухіший лоток",lamp:"години світла"};
export const ACTS={fan:"увімкнути вентилятор",nofan:"вимкнути вентилятор",heat:"увімкнути обігрів",water:"полити сухі лотки",waterall:"полити всі лотки",lamp16:"світло 16 год",lamp10:"світло 10 год",mist:"увімкнути туман (охолодження)"};
export function applyRules(st,rules){ const last=st.last||{T:22,H:60}; const minM=Math.min(...st.trays.map(t=>t.m)); const val={T:last.T,H:last.H,m:minM};
 const set={lamp:12,fan:false,heat:false,water:new Set()}; const fired=[];
 const ok=c=>c&&(c.op==="<"?val[c.s]<c.v:val[c.s]>c.v);
 rules.forEach((r,ri)=>{ if(!ok(r.c1)) return; if(r.c2&&!ok(r.c2)) return; fired.push(ri);
  if(r.a==="fan") set.fan=true; else if(r.a==="nofan") set.fan=false; else if(r.a==="heat") set.heat=true; else if(r.a==="lamp16") set.lamp=16; else if(r.a==="mist") set.mist=true; else if(r.a==="lamp10") set.lamp=10;
  else if(r.a==="water") st.trays.forEach((t,i)=>{ if(t.m<45) set.water.add(i); }); else if(r.a==="waterall") st.trays.forEach((t,i)=>set.water.add(i)); });
 return {set,fired,val}; }

/* ---------- міні-таблиця: формули ---------- */
const FN={SUM:"SUM",СУМ:"SUM",СУММ:"SUM",AVERAGE:"AVG",СРЗНАЧ:"AVG",СЕРЕДНЄ:"AVG",MAX:"MAX",МАКС:"MAX",MIN:"MIN",МІН:"MIN",МИН:"MIN",COUNT:"COUNT",РАХУНОК:"COUNT",COUNTIF:"COUNTIF",СЧЁТЕСЛИ:"COUNTIF",РАХУНОКЯКЩО:"COUNTIF",IF:"IF",ЯКЩО:"IF",ROUND:"ROUND",ОКРУГЛ:"ROUND",SUMIF:"SUMIF",СУММЕСЛИ:"SUMIF"};
export function evalFormula(src,get){ // get(col,row) -> значення
 let s=src.trim(); if(s[0]!=="=") { const n=parseFloat(s.replace(",",".")); return isNaN(n)?s:n; } s=s.slice(1); let i=0; const used=new Set();
 const ws=()=>{ while(s[i]===" ") i++; };
 const ref=t=>{ const m=/^([A-Za-zА-Яа-я])([0-9]+)$/.exec(t); if(!m) return null; return [ "ABCDEFGH".indexOf(m[1].toUpperCase().replace("А","A").replace("В","B").replace("С","C").replace("Е","E")), +m[2]]; };
 function range(a,b){ const out=[]; for(let c=Math.min(a[0],b[0]);c<=Math.max(a[0],b[0]);c++) for(let r=Math.min(a[1],b[1]);r<=Math.max(a[1],b[1]);r++) out.push(get(c,r)); return out; }
 function atom(){ ws(); if(s[i]==="("){ i++; const v=expr(); ws(); if(s[i]===")") i++; return v; }
  if(s[i]==="-"){ i++; return -atom(); }
  if(s[i]==='"'){ let j=s.indexOf('"',i+1); const t=s.slice(i+1,j); i=j+1; return t; }
  let t=""; while(i<s.length&&/[A-Za-zА-Яа-яІіЇїЄєҐґЁё0-9_.]/.test(s[i])) t+=s[i++];
  if(!t) throw new Error("Помилка у формулі");
  ws(); if(s[i]==="("){ i++; const f=FN[t.toUpperCase()]; if(!f) throw new Error("Невідома функція "+t); used.add(f); const args=[]; ws(); while(s[i]!==")"&&i<s.length){ args.push(arg()); ws(); if(s[i]===","||s[i]===";") i++; ws(); } i++; return call(f,args); }
  if(/^[0-9.]+$/.test(t)) return parseFloat(t);
  const r=ref(t); if(r){ ws(); if(s[i]===":"){ i++; ws(); let t2=""; while(/[A-Za-zА-Яа-я0-9]/.test(s[i]||"")) t2+=s[i++]; const r2=ref(t2); return {range:range(r,r2)}; } return get(r[0],r[1]); }
  throw new Error("Не розумію «"+t+"»"); }
 function arg(){ return expr(); }
 function term(){ let v=atom(); ws(); while(s[i]==="*"||s[i]==="/"){ const o=s[i++]; const b=atom(); v=o==="*"?num(v)*num(b):num(v)/num(b); ws(); } return v; }
 function sum(){ let v=term(); ws(); while(s[i]==="+"||s[i]==="-"){ const o=s[i++]; const b=term(); v=o==="+"?num(v)+num(b):num(v)-num(b); ws(); } return v; }
 function expr(){ let v=sum(); ws(); const m=/^(<=|>=|<>|=|<|>)/.exec(s.slice(i)); if(m){ i+=m[0].length; const b=sum(); const a=v; v= m[0]==="<"?a<b: m[0]===">"?a>b: m[0]==="<="?a<=b: m[0]===">="?a>=b: m[0]==="<>"?a!=b: a==b; } return v; }
 const num=v=>{ if(v&&v.range) throw new Error("Діапазон без функції"); return typeof v==="number"?v:parseFloat(v)||0; };
 const flat=args=>args.flatMap(a=>a&&a.range?a.range:[a]).filter(x=>typeof x==="number");
 function crit(c){ const m=/^(<=|>=|<>|<|>|=)?(.*)$/.exec(String(c)); const op=m[1]||"=", v=isNaN(parseFloat(m[2]))?m[2]:parseFloat(m[2]); return x=> op==="<"?x<v: op===">"?x>v: op==="<="?x<=v: op===">="?x>=v: op==="<>"?x!=v: x==v; }
 function call(f,a){ if(f==="SUM") return flat(a).reduce((x,y)=>x+y,0); if(f==="AVG"){ const v=flat(a); return v.reduce((x,y)=>x+y,0)/v.length; }
  if(f==="MAX") return Math.max(...flat(a)); if(f==="MIN") return Math.min(...flat(a)); if(f==="COUNT") return flat(a).length;
  if(f==="COUNTIF"){ const t=crit(a[1]); return (a[0].range||[]).filter(t).length; }
  if(f==="SUMIF"){ const t=crit(a[1]); const r=a[0].range||[], s2=(a[2]&&a[2].range)||r; return r.reduce((x,v,k)=>x+(t(v)?(+s2[k]||0):0),0); }
  if(f==="IF") return a[0]?a[1]:(a[2]??false); if(f==="ROUND"){ const p=Math.pow(10,num(a[1]||0)); return Math.round(num(a[0])*p)/p; } }
 const v=expr(); return {v:v&&v.range?NaN:v,used};
}

/* ---------- місії ---------- */
export const MISSIONS = [
 {id:"start",n:"Перший урожай",e:"🌱",k:"grow",days:14,goal:{harvest:2},say:"Посій мікрозелень у лотки, поливай і вмикай світло. Збери 2 лотки врожаю."},
 {id:"data",n:"Читаємо датчики",e:"📈",k:"grow",days:10,quiz:99,pre:5,goal:{quiz:4,alive:true},say:"Щоранку агроном ставить питання за графіками датчиків. Дай 4 правильні відповіді і не загуби жодного лотка."},
 {id:"heat",n:"Спека",e:"🔥",boss:1,k:"grow",days:6,out:[29,31,34,36,35,31],pre:2,goal:{aliveMin:4},say:"Надворі спека до +36°. Збережи щонайменше 4 лотки живими: вентилятор, полив, менше світла."},
 {id:"sheet",n:"Журнал ферми",e:"📊",k:"sheet",say:"Агроном записав дані за тиждень. Порахуй підсумки у таблиці."},
 {id:"mould",n:"Шкідники й цвіль",e:"🍄",boss:1,k:"mould",days:5,humid:14,pre:3,goal:{noMould:true,aliveMin:4},say:"У теплиці завелась цвіль! Знайди за даними датчиків, де саме, прибери і не дай їй повернутись."},
 {id:"auto",n:"Автопілот",e:"🤖",k:"rules",days:7,out:[22,25,29,33,34,27,21],pre:3,goal:{aliveMin:5},say:"Учні їдуть на екскурсію, теплиця тиждень працює сама. Налаштуй правила «ЯКЩО… ТО…»."},
 {id:"power",n:"Відключення світла",e:"🔌",boss:1,k:"grow",days:5,power:[14,10,8,10,12],pre:3,goal:{aliveMin:5},say:"Графік відключень! Генератор дає обмежену енергію на добу. Розподіли її так, щоб рослини вижили."},
 {id:"order",n:"Великий замовник",e:"🍽️",boss:1,k:"grow",days:12,order:{goroh:2,redys:1.2},goal:{order:true,money:550},say:"Ресторан замовив 2 кг гороху й 1,2 кг редиски до 12-го дня. Сплануй посів (горох росте ~10 днів, редиска ~7), виконай замовлення і май на рахунку 550+ грн."}
];
// енергія (кВт·год) приладів за добу
export const POWER = {lampH:.6, fan:1.5, heat:3, pump:.3, mist:1};
