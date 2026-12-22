/* План тем класу з site/ktp.json і site/ktp_authors.json: спільний для КТП (ktp.js) і «Мого тижня» (tyzhden.js).
   KTP_PLAN(DATA, AUTH, клас, "bios"|"morze"|"rivkind"|"korsh", 35|70) → рядки; у рядка уроку є kind, у заголовка розділу — sec. */
window.KTP_PLAN=function(DATA,AUTH,K,SRC,HOURS){const st={h:HOURS};
function buildA(){const d=AUTH[SRC].k[K],n=d.s.reduce((a,s)=>a+s.rows.length,0);let extra=Math.max(0,d.h-n);const L=[];d.s.forEach((s,i)=>{L.push({sec:`Тема ${i+1}. ${s.name}`});s.rows.forEach(r=>{const kind=/проєкт|практикум/i.test(r.t)?"proj":/оцінюван|тестуван|узагальн|підсумков/i.test(r.t)?"ctl":"t",m=r.m.map(m=>({c:m.c,l:m.l,u:m.u}));L.push({kind,title:r.t,p:"",m});if(extra>0&&kind==="t"&&m.length){extra--;L.push({kind:"t",title:r.t.replace(/\. Тематичне оцінювання$/,"")+" (практична робота)",p:"",m})}})});if(extra>0){L.push({sec:"Резерв"});while(extra-->0)L.push({kind:"t",title:"Резервний урок (повторення, проєкти)",p:"",m:[]})}return L}
function build(){if(SRC!=="bios")return buildA();const S=DATA[K],H=st.h,two=H>=70;let L=[];
 S.forEach(s=>{const sec=`Розділ ${s.r}. ${s.name}`;L.push({sec});
  s.rows.forEach(r=>{const mats=r.les?[r.les]:[];L.push({kind:"t",title:`${r.title}`,p:r.p,m:mats,sec:s.r});
   if(two){const x=r.title,nm=/^.[а-яіїєґ’']/.test(x)?x[0].toLowerCase()+x.slice(1):x;L.push({kind:"pr",title:`Практична робота: ${nm}`,p:r.p,m:r.env?[r.env]:r.les?[{l:"Практична частина уроку: місія",u:r.les.u,c:r.les.c}]:[],sec:s.r})}});
  if(s.proj[0])L.push({kind:"proj",title:`Проєкт: ${s.proj[0].l}`,m:[s.proj[0]],sec:s.r});
  L.push({kind:"ctl",title:`Узагальнення й контроль за розділом «${s.name}»`,m:[].concat(s.sum.slice(0,1),s.game.slice(0,1)),sec:s.r})});
 let n=L.filter(x=>x.kind).length;
 // забагато: прибираємо проєкти, далі об'єднуємо найкоротші сусідні теми
 for(let i=L.length-1;n>H&&i>=0;i--)if(L[i].kind==="proj"){L.splice(i,1);n--}
 while(n>H){let best=-1;for(let i=0;i<L.length-1;i++){const a=L[i],b=L[i+1];if(a.kind==="t"&&b.kind==="t"&&a.sec===b.sec&&!a.merged&&!b.merged){best=i}}
  if(best<0)break;const a=L[best],b=L[best+1];L.splice(best,2,{kind:"t",title:a.title+". "+b.title,p:[a.p,b.p].filter(Boolean).join(", "),m:a.m.concat(b.m),sec:a.sec,merged:1});n--}
 // замало: резерв
 let i=1;while(n<H){L.push({kind:"res",title:i===1&&n===H-1?"Підсумкове повторення за рік":"Резерв: повторення, захист проєктів",m:[]});n++;i++}
 return L}
return build()};
