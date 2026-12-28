/* ⚖️ Редактор «Репортера»: перевіряє лише те, що видно в кадрі, — хто, розмір, ракурс, мить. За «красу» балів немає.
   m — виміри з kadr.js: {x,y,w,h,in,see,ang}. Кожна перевірка: {ok, t — що перевіряли, why — що зробити, якщо ні}. */
const pc=v=>Math.max(1,Math.round(v*100))+" %";
const who=(m,n,I=.88,S=.5)=>m.in<.05?{ok:0,t:n+" в кадрі",why:"немає. Наведи рамку на героя"}:m.in<I?{ok:0,t:n+" в кадрі",why:"вмістився не весь. Відійди далі або зменш зум"}:m.see<S?{ok:0,t:n+" в кадрі",why:"щось затуляє. Стань з іншого боку"}:{ok:1,t:n+" в кадрі"};
const size=(m,min,n="Герой")=>m.h>=min?{ok:1,t:`Розмір: ${n} займає ${pc(Math.min(1,m.h))} висоти кадру`}:{ok:0,t:`Розмір: ${n} займає лише ${pc(m.h-.0049)} висоти кадру`,why:`треба від ${pc(min)}. Підійди ближче або збільш зум`};
const angle=(m,max=72)=>m.ang<=max?{ok:1,t:m.ang<=25?"Ракурс: спереду":"Ракурс: трохи збоку, обличчя видно"}:{ok:0,t:m.ang>120?"Ракурс: видно спину":"Ракурс: видно лише бік",why:"обійди героя, щоб було видно обличчя"};
/* 🏙️ місії репортажу: 1 — герой, 2 — обидва, 3 — герой і місце */
export function city(lv,e,P,place){const a=P.main,b=P.two,w=who(e.main,a.n,.88,.6);if(!w.ok&&(e.main.in<.05||e.main.see<.6))return[w];if(lv===1)return[who(e.main,a.n),size(e.main,.35,a.n),angle(e.main)];
 if(lv===2)return[who(e.main,a.n),who(e.two,b.n,.85,.45),size(e.main,.25,a.n),angle(e.main)];
 return[who(e.main,a.n),size(e.main,.22,a.n),angle(e.main),e.place>=.4?{ok:1,t:`Місце: «${place}» видно за героєм`}:{ok:0,t:`Місце: «${place}» майже не видно`,why:"стань так, щоб споруда потрапила в кадр"}]}
/* 🎞️ три плани однієї події. Кадр сам лягає на своє місце */
export const PLAN={wide:{n:"Загальний",e:"🏙️",d:"уся подія, герої невеликі"},mid:{n:"Середній",e:"🙂",d:"головний герой великим планом"},det:{n:"Деталь",e:"🔎",d:"одна річ на весь кадр"}};
export function plan(e,P){const m=e.main,d=e.detail;
 if(d.in>=.93&&Math.max(d.w,d.h)>=.35&&d.see>=.6&&d.ang<=52)return{k:"det",c:[{ok:1,t:`Деталь: ${P.detail.n}, ${pc(Math.min(1,Math.max(d.w,d.h)))} кадру`}]};
 if(m.h>=.45&&m.y>-.03&&m.in>=.5&&m.see>=.5&&m.ang<=72)return{k:"mid",c:[{ok:1,t:`Середній план: ${P.main.n}, ${pc(Math.min(1,m.h))} висоти кадру`}]};
 if(m.in>=.93&&e.two.in>=.88&&m.h<=.42&&m.h>=.08&&m.see>=.45&&e.two.see>=.35&&m.ang<=115)return{k:"wide",c:[{ok:1,t:"Загальний план: видно всю подію"}]};
 /* не вийшло: пояснюємо, до якого плану кадр найближчий */
 if(d.in>=.5&&Math.max(d.w,d.h)>=.15&&d.see>.2&&m.in<.6)return{k:null,c:[d.in<.93?{ok:0,t:`Деталь: ${P.detail.n}`,why:"вмістилася не вся"}:d.see<.6?{ok:0,t:`Деталь: ${P.detail.n}`,why:"щось затуляє"}:d.ang>52?{ok:0,t:`Деталь: ${P.detail.n}`,why:"видно збоку, стань навпроти"}:{ok:0,t:`Деталь займає ${pc(Math.max(d.w,d.h))} кадру`,why:"треба від 35 %. Збільш зум"}]};
 if(m.in<.05&&e.all.in<.1)return{k:null,c:[{ok:0,t:"Події в кадрі немає",why:"наведи рамку на героїв"}]};
 if(m.see<.5&&m.in>.05)return{k:null,c:[{ok:0,t:P.main.n,why:"щось затуляє. Стань з іншого боку"}]};
 if(m.h>=.45)return{k:null,c:[m.ang>72?{ok:0,t:"Середній план: обличчя не видно",why:"обійди героя"}:{ok:0,t:"Середній план: голова за краєм",why:"підніми рамку вище"}]};
 if(m.h>.42)return{k:null,c:[{ok:0,t:`Герой займає ${pc(m.h)} висоти`,why:"для середнього плану треба від 45 %, для загального до 42 %"}]};
 if(m.in>=.93&&e.two.in>=.88&&m.h>=.08&&m.ang>115)return{k:null,c:[{ok:0,t:"Загальний план: "+P.main.n+" стоїть спиною",why:"обійди подію, щоб було видно обличчя"}]};
 return{k:null,c:[{ok:0,t:"Загальний план: подія не вмістилася",why:"відійди далі, щоб було видно всіх"}]}}
/* 🎬 мить у мультику: g — завдання {a,b — час, who — герої}, t — коли знято, dur — довжина мультика */
export function mit(g,t,M){const sec=v=>v.toFixed(1).replace(".",",")+" с",d=t<g.a?g.a-t:t>g.b?t-g.b:0,R=[];g.who.forEach((n,i)=>R.push(who(M[i],n,.8,.4)));R.push(size(M[0],.22,g.who[0]));if(M[0].face)R.push(angle(M[0],100));
 R.push(d<=.12?{ok:1,t:"Мить: саме вчасно!"}:{ok:0,t:`Мить: ${t<g.a?"зарано":"запізно"} на ${sec(d)}`,why:"подивись мультик ще раз і готуйся трохи раніше"});return R}
/* ✍️ підпис: хто і де. «Що сталося» машина не розуміє, тож перевіряємо лише довжину */
const norm=s=>String(s||"").toLowerCase().replace(/[’ʼ`‘]/g,"'");
export function stems(name){return norm(name).split(/[^a-zа-яіїєґ']+/).filter(w=>w.length>3).map(w=>w.slice(0,Math.max(4,w.length-3)))}
export function caption(s,W,places){const t=norm(s),n=t.split(/[^a-zа-яіїєґ0-9'-]+/).filter(Boolean).length,has=L=>L.some(w=>t.includes(w));return{who:has(W),what:n>=4,where:!places||has(places.flatMap(stems).concat(["місті","міста","місто","площ","вулиц"])),n}}
