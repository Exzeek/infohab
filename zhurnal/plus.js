/* Журнал: 📈 графіки класу (Chart.js) і 🏅 сертифікати семестру (jsPDF). Бібліотеки локальні (site/vendor), вантажаться лише за натиском.
   Дані приходять з inline-скрипту сторінки подією "zj:sum" ({R, sem}) після кожного перерахунку підсумку. Нічого не йде в мережу. */
(function(){"use strict";
const $=s=>document.querySelector(s);
const esc=s=>String(s??"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const num=v=>String(v).replace(".",",");
const d2=t=>{const d=new Date(t);return String(d.getDate()).padStart(2,"0")+"."+String(d.getMonth()+1).padStart(2,"0")};
let CUR=null,charts=[];
/* кольори класів (DESIGN.md «Інфо-хаб»): світла / темна */
const KC={2:["#9c6300","#ffc04d"],3:["#16679a","#5ab6f0"],4:["#7a4fd8","#a98af0"],5:["#c2255c","#f06595"],6:["#227239","#5cc77a"],7:["#364fc7","#91a7ff"],8:["#a14913","#f59152"],9:["#0b6363","#3cc0bf"],10:["#6741d9","#b197fc"],11:["#6741d9","#b197fc"]};
const dark=()=>matchMedia("(prefers-color-scheme:dark)").matches;
const kOf=c=>{const m=String(c||"").match(/^\s*(\d{1,2})/);return m&&KC[+m[1]]?+m[1]:null};
const cCol=c=>{const k=kOf(c);return k?KC[k][dark()?1:0]:(dark()?"#7d9bff":"#2f5bea")};
/* рівні навчальних досягнень (12-бальна шкала) */
const LV=[{n:"початковий",a:1,b:3,l:"#b3261e",d:"#ff8a80"},{n:"середній",a:4,b:6,l:"#b45309",d:"#f2b46b"},{n:"достатній",a:7,b:9,l:"#2f5bea",d:"#7d9bff"},{n:"високий",a:10,b:12,l:"#276b2b",d:"#7fd283"}];
const lvOf=g=>LV.find(x=>g>=x.a&&g<=x.b);
const lvCol=x=>dark()?x.d:x.l;
function load(src,test){return new Promise((ok,no)=>{if(test())return ok();const s=document.createElement("script");s.src=src;s.onload=()=>ok();s.onerror=()=>no(new Error(src));document.head.appendChild(s)})}

/* ---------- 📈 Графіки ---------- */
function inc(R){const ex=(window.__zjX&&window.__zjX())||{};return R.L.filter(l=>!ex[l.k])}
function classAvg(R,l){const v=R.rows.map(r=>r.g[l.k]).filter(x=>typeof x==="number");return v.length?v.reduce((a,b)=>a+b,0)/v.length:null}
function bands(){return{id:"ihBands",beforeDraw(ch){const y=ch.scales.y,a=ch.chartArea;if(!y||!a)return;const c=ch.ctx;c.save();
  LV.forEach(x=>{const t=y.getPixelForValue(x.b+.5),b=y.getPixelForValue(x.a-.5);c.fillStyle=lvCol(x)+(dark()?"22":"14");c.fillRect(a.left,Math.max(t,a.top),a.right-a.left,Math.min(b,a.bottom)-Math.max(t,a.top))});c.restore()}}}
function base(){const ink=dark()?"#e8ecf4":"#18202f",mut=dark()?"#9aa4b6":"#5b6578",line=dark()?"#2b3242":"#dfe4ee";
 Chart.defaults.font.family="Nunito, system-ui, sans-serif";Chart.defaults.font.size=14;Chart.defaults.font.weight=700;Chart.defaults.color=mut;Chart.defaults.borderColor=line;
 Chart.defaults.plugins.tooltip.titleFont={family:"Nunito",weight:800,size:14};Chart.defaults.plugins.tooltip.bodyFont={family:"Nunito",weight:700,size:14};
 Chart.defaults.animation=matchMedia("(prefers-reduced-motion:reduce)").matches?false:{duration:500,easing:"easeOutQuart"};return{ink,mut,line}}
function drawCharts(){const box=$("#zCharts");if(!CUR||!box)return;const R=CUR.R,L=inc(R);
 charts.forEach(c=>c.destroy());charts=[];
 if(!L.length||!R.rows.length){box.innerHTML='<p class="note">Для графіків потрібен хоча б один урок з оцінками в цьому класі й семестрі.</p>';return}
 const col=cCol(R.c),T=base();
 const avgs=L.map(l=>classAvg(R,l)),okA=avgs.map((v,i)=>[v,L[i]]).filter(x=>x[0]!=null);
 const best=okA.slice().sort((a,b)=>b[0]-a[0])[0],worst=okA.slice().sort((a,b)=>a[0]-b[0])[0];
 const S=R.rows.filter(r=>r.sem!=null),cnt=Array.from({length:12},(_,i)=>S.filter(r=>r.sem===i+1).length);
 const lvCnt=LV.map(x=>S.filter(r=>r.sem>=x.a&&r.sem<=x.b).length);
 box.innerHTML=`<div class="zc-grid">
  <figure class="zc"><figcaption><b>Середня оцінка класу за кожен урок</b><span>Кольорові смуги — рівні: початковий, середній, достатній, високий.</span></figcaption>
   <div class="zc-c"><canvas id="zcLine" role="img" aria-label="Лінійний графік: середня оцінка класу ${esc(R.c)} за ${L.length} уроків"></canvas></div>
   <p class="zc-t">${best?`Найвища середня — <b>${d2(best[1].t)}</b> (${num(best[0].toFixed(1))})`:""}${worst&&worst!==best?`, найнижча — <b>${d2(worst[1].t)}</b> (${num(worst[0].toFixed(1))}). Цю тему варто повторити.`:"."}</p></figure>
  <figure class="zc"><figcaption><b>Семестрові оцінки: скільки учнів</b><span>${S.length} учн. з оцінкою</span></figcaption>
   <div class="zc-c"><canvas id="zcBar" role="img" aria-label="Стовпчикова діаграма розподілу семестрових оцінок"></canvas></div>
   <p class="zc-t">${LV.map((x,i)=>`<span class="zc-l" style="--lc:${lvCol(x)}">${x.n}: <b>${lvCnt[i]}</b></span>`).join(" ")}</p></figure>
  <figure class="zc zc-wide"><figcaption><b>Учень проти класу</b><label>Учень <select id="zcStu">${R.rows.map((r,i)=>`<option value="${i}">${esc(r.n)}</option>`).join("")}</select></label></figcaption>
   <div class="zc-c"><canvas id="zcStuC" role="img" aria-label="Оцінки обраного учня поруч із середньою класу"></canvas></div><p class="zc-t" id="zcStuT"></p></figure></div>`;
 const yAx={min:.5,max:12.5,ticks:{stepSize:1,callback:v=>Number.isInteger(v)&&v>=1&&v<=12?v:""},grid:{color:T.line},title:{display:false}};
 const xAx={grid:{display:false},ticks:{font:{family:"JetBrains Mono",size:13,weight:700},color:T.mut}};
 charts.push(new Chart($("#zcLine"),{type:"line",plugins:[bands()],
  data:{labels:L.map(l=>d2(l.t)+(l.hw?" ДЗ":"")),datasets:[{label:"Середня класу",data:avgs.map(v=>v==null?null:+v.toFixed(2)),borderColor:col,backgroundColor:col,borderWidth:3,pointRadius:5,pointHoverRadius:7,tension:.25,spanGaps:true}]},
  options:{responsive:true,maintainAspectRatio:false,scales:{y:yAx,x:xAx},plugins:{legend:{display:false},tooltip:{callbacks:{label:c=>" середня "+num(c.parsed.y.toFixed(1))}}}}}));
 charts.push(new Chart($("#zcBar"),{type:"bar",
  data:{labels:cnt.map((_,i)=>String(i+1)),datasets:[{label:"Учнів",data:cnt,backgroundColor:cnt.map((_,i)=>lvCol(lvOf(i+1))),borderRadius:6,maxBarThickness:34}]},
  options:{responsive:true,maintainAspectRatio:false,scales:{y:{beginAtZero:true,ticks:{precision:0},grid:{color:T.line}},x:xAx},plugins:{legend:{display:false},tooltip:{callbacks:{title:c=>"Оцінка "+c[0].label,label:c=>" учнів: "+c.parsed.y}}}}}));
 const stu=new Chart($("#zcStuC"),{type:"line",plugins:[bands()],
  data:{labels:L.map(l=>d2(l.t)),datasets:[{label:"Учень",data:[],borderColor:col,backgroundColor:col,borderWidth:3,pointRadius:6,spanGaps:true},
   {label:"Середня класу",data:avgs.map(v=>v==null?null:+v.toFixed(2)),borderColor:T.mut,backgroundColor:T.mut,borderDash:[6,5],borderWidth:2,pointRadius:0,spanGaps:true}]},
  options:{responsive:true,maintainAspectRatio:false,scales:{y:yAx,x:xAx},plugins:{legend:{labels:{color:T.ink,usePointStyle:true,font:{weight:800}}}}}});
 charts.push(stu);
 const pick=()=>{const r=R.rows[+$("#zcStu").value];if(!r)return;stu.data.datasets[0].label=r.n;stu.data.datasets[0].data=L.map(l=>typeof r.g[l.k]==="number"?r.g[l.k]:null);stu.update();
  const above=L.filter((l,i)=>typeof r.g[l.k]==="number"&&avgs[i]!=null&&r.g[l.k]>avgs[i]).length,have=L.filter(l=>typeof r.g[l.k]==="number").length;
  $("#zcStuT").innerHTML=have?`${esc(r.n)}: оцінок <b>${have}</b> з ${L.length}, вище за середню класу — <b>${above}</b>.${r.sem!=null?` Семестрова — <b>${r.sem}</b> (${lvOf(r.sem).n} рівень).`:""}`:`${esc(r.n)}: поки немає оцінок.`};
 $("#zcStu").onchange=pick;pick()}
function charts_(){const box=$("#zCharts");box.hidden=!box.hidden;$("#grB").setAttribute("aria-expanded",!box.hidden);if(box.hidden)return;
 box.innerHTML='<p class="note">Завантажую графіки…</p>';
 load("/site/vendor/chart/chart.umd.min.js",()=>window.Chart).then(drawCharts).catch(()=>{box.innerHTML='<p class="note">⚠ Не вдалося завантажити графіки. Перевірте інтернет.</p>'})}

/* ---------- 🏅 Сертифікати PDF ---------- */
const ab2b64=b=>{let s="";const u=new Uint8Array(b);for(let i=0;i<u.length;i+=32768)s+=String.fromCharCode.apply(null,u.subarray(i,i+32768));return btoa(s)};
let fontsP=null;
function fonts(doc){fontsP=fontsP||Promise.all(["Nunito_400Regular","Nunito_800ExtraBold","Unbounded_800ExtraBold"].map(n=>fetch("/site/vendor/jspdf/fonts/"+n+".ttf").then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()}).then(b=>[n,ab2b64(b)])));
 return fontsP.then(F=>{F.forEach(([n,b])=>{doc.addFileToVFS(n+".ttf",b)});doc.addFont("Nunito_400Regular.ttf","Nunito","normal");doc.addFont("Nunito_800ExtraBold.ttf","Nunito","bold");doc.addFont("Unbounded_800ExtraBold.ttf","Unbounded","bold")})}
const hex=h=>{h=h.replace("#","");return[parseInt(h.slice(0,2),16),parseInt(h.slice(2,4),16),parseInt(h.slice(4,6),16)]};
const mix=(h,w)=>hex(h).map(v=>Math.round(v+(255-v)*w));
/* Бульбик (персонаж «Інфо-хаб») векторно: x,y — центр, s — масштаб (1 = 40 мм) */
function bub(doc,x,y,s){const k=s,u=v=>v*k;doc.setLineWidth(u(.5));
 doc.setFillColor(61,43,31);doc.ellipse(x,y-u(9),u(11),u(5),"F");doc.rect(x-u(14),y-u(8),u(28),u(3),"F");
 doc.setFillColor(34,34,34);doc.circle(x,y-u(3),u(6),"F");doc.setFillColor(255,255,255);doc.circle(x-u(2.5),y-u(3.5),u(1.6),"F");doc.circle(x+u(2.5),y-u(3.5),u(1.6),"F");
 doc.setFillColor(224,49,49);doc.ellipse(x,y+u(8),u(11),u(10),"F");doc.setDrawColor(34,34,34);doc.setLineWidth(u(1.4));doc.line(x,y-u(1),x,y+u(18));
 doc.setFillColor(34,34,34);[[-5,5,2.2],[5,5,2.2],[-4.5,12,1.8],[4.5,12,1.8]].forEach(([a,b,r])=>doc.circle(x+u(a),y+u(b),u(r),"F"))}
function star(doc,cx,cy,r,rgb){const p=[];for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,rr=i%2?r*.45:r;p.push([cx+rr*Math.cos(a),cy+rr*Math.sin(a)])}
 doc.setFillColor(...rgb);const d=p.map((q,i)=>i?[q[0]-p[i-1][0],q[1]-p[i-1][1]]:null).slice(1);doc.lines(d,p[0][0],p[0][1],[1,1],"F",true)}
function certPage(doc,r,o){const W=297,H=210,C=hex(o.col),soft=mix(o.col,.88),ink=[24,32,47],mut=[91,101,120],line=[223,228,238];
 doc.setFillColor(244,246,251);doc.rect(0,0,W,H,"F");
 /* картка з твердою тінню й кольоровою смугою зверху, вкладка зошита */
 doc.setFillColor(...line);doc.roundedRect(14,17,W-28,H-28,6,6,"F");doc.setFillColor(255,255,255);doc.roundedRect(14,14,W-28,H-28,6,6,"F");
 doc.setDrawColor(...line);doc.setLineWidth(.6);doc.roundedRect(14,14,W-28,H-28,6,6,"S");
 doc.setFillColor(...C);doc.roundedRect(14,14,W-28,6,3,3,"F");doc.rect(14,17,W-28,3,"F");
 doc.roundedRect(30,8,62,12,4,4,"F");doc.setTextColor(255,255,255);doc.setFont("Nunito","bold");doc.setFontSize(10);doc.text("ІНФО-ХАБ · urokinfo",61,15.6,{align:"center"});
 /* конфеті */
 [[30,32,2.6],[268,34,2.4],[262,176,3],[200,170,2],[214,40,1.8],[150,160,1.6]].forEach(([x,y,rr],i)=>{if(i%2){star(doc,x,y,rr*1.8,mix(o.col,.35))}else{doc.setFillColor(...mix(o.col,.55));doc.circle(x,y,rr,"F")}});
 /* текст */
 doc.setTextColor(...C);doc.setFont("Unbounded","bold");doc.setFontSize(30);doc.text("СЕРТИФІКАТ",36,52);
 doc.setTextColor(...mut);doc.setFont("Nunito","bold");doc.setFontSize(15);doc.text("досягнень з інформатики",36,62);
 doc.setTextColor(...ink);doc.setFont("Unbounded","bold");let fs=26;doc.setFontSize(fs);while(doc.getTextWidth(r.n)>150&&fs>13){fs--;doc.setFontSize(fs)}doc.text(r.n,36,86);
 doc.setDrawColor(...C);doc.setLineWidth(1.2);doc.line(36,91,36+Math.min(150,doc.getTextWidth(r.n)),91);
 doc.setFont("Nunito","normal");doc.setFontSize(14);doc.setTextColor(...ink);
 doc.text(doc.splitTextToSize(`клас ${o.cls} · за роботу на уроках інформатики: ${o.sem}. Уроки, домашні й інтерактивні завдання на urokinfo.com.ua.`,150),36,103);
 /* плашки з досягненнями */
 const lv=r.sem!=null?lvOf(r.sem):null,chips=[["Уроків і домашніх",String(r.cnt)]];
 if(o.grade&&r.sem!=null)chips.push(["Семестрова оцінка",String(r.sem)]);
 if(lv)chips.push(["Рівень",lv.n]);
 let x=36;chips.forEach(([a,b])=>{doc.setFont("Nunito","bold");doc.setFontSize(11);const w=Math.max(doc.getTextWidth(a),(doc.setFont("Unbounded","bold"),doc.setFontSize(16),doc.getTextWidth(b)))+14;
  doc.setFillColor(...line);doc.roundedRect(x,128,w,22,4,4,"F");doc.setFillColor(...soft);doc.roundedRect(x,126,w,22,4,4,"F");
  doc.setTextColor(...mut);doc.setFont("Nunito","bold");doc.setFontSize(11);doc.text(a,x+7,133.5);doc.setTextColor(...C);doc.setFont("Unbounded","bold");doc.setFontSize(16);doc.text(b,x+7,143.5);x+=w+8});
 /* підпис і дата */
 doc.setDrawColor(...mut);doc.setLineWidth(.4);doc.line(36,176,110,176);doc.setTextColor(...mut);doc.setFont("Nunito","normal");doc.setFontSize(11);
 doc.text("Учитель"+(o.teacher?": "+o.teacher:""),36,182);doc.text(o.date+(o.school?" · "+o.school:""),128,182);
 /* Бульбик і печатка-коло */
 const sx=238,sy=102;doc.setFillColor(...soft);doc.circle(sx,sy,36,"F");doc.setDrawColor(...C);doc.setLineWidth(1.6);doc.circle(sx,sy,36,"S");doc.setLineWidth(.6);doc.circle(sx,sy,32,"S");
 bub(doc,sx,sy-6,1.15);star(doc,sx-31,sy-30,5.5,hex("#ffb020"));star(doc,sx+31,sy-26,4,hex("#ffb020"));
 doc.setTextColor(...C);doc.setFont("Unbounded","bold");doc.setFontSize(7.5);doc.text("БУЛЬБИК",sx,sy+21,{align:"center"});doc.text("ПИШАЄТЬСЯ!",sx,sy+25.5,{align:"center"})}
function certDialog(){if(!CUR||!CUR.R.rows.length)return;let d=$("#zCert");
 if(!d){d=document.createElement("dialog");d.id="zCert";d.className="zc-dlg";document.body.append(d)}
 const st=(()=>{try{return JSON.parse(localStorage.getItem("zj-cert")||"{}")}catch(e){return{}}})();
 d.innerHTML=`<form method="dialog"><h2>🏅 Сертифікати семестру</h2><p class="note" style="margin:0 0 10px">PDF з окремою сторінкою на кожного учня: клас ${esc(CUR.R.c)}, ${esc(CUR.sem)}. Файл створюється на цьому комп'ютері, нічого не надсилається.</p>
 <label>Кому<select id="zcWho"><option value="0">Усім учням із семестровою оцінкою</option><option value="7">Достатній і високий рівень (7–12)</option><option value="10">Лише високий рівень (10–12)</option></select></label>
 <label class="zc-ck"><input type="checkbox" id="zcGr" ${st.grade?"checked":""}> Писати семестрову оцінку на сертифікаті</label>
 <label>Учитель (необов'язково)<input id="zcTe" maxlength="60" value="${esc(st.teacher||"")}" placeholder="Напр. Олена Петрівна"></label>
 <label>Школа (необов'язково)<input id="zcSc" maxlength="80" value="${esc(st.school||"")}" placeholder="Напр. Ліцей № 5, Львів"></label>
 <p class="note" id="zcN" role="status"></p>
 <div class="row"><button type="button" class="p" id="zcGo">⬇ Створити PDF</button><button value="x">Скасувати</button></div></form>`;
 const who=()=>CUR.R.rows.filter(r=>r.sem!=null&&r.sem>=+$("#zcWho").value);
 const cnt=()=>{$("#zcN").textContent="Сертифікатів: "+who().length};$("#zcWho").onchange=cnt;cnt();
 $("#zcGo").onclick=()=>{const list=who();if(!list.length){$("#zcN").textContent="Немає учнів для сертифікатів з цим вибором.";return}
  const o={cls:CUR.R.c,sem:CUR.sem,col:kOf(CUR.R.c)?KC[kOf(CUR.R.c)][0]:"#2f5bea",grade:$("#zcGr").checked,teacher:$("#zcTe").value.trim(),school:$("#zcSc").value.trim(),
   date:new Date().toLocaleDateString("uk-UA",{day:"numeric",month:"long",year:"numeric"})};
  try{localStorage.setItem("zj-cert",JSON.stringify({grade:o.grade,teacher:o.teacher,school:o.school}))}catch(e){}
  $("#zcGo").disabled=true;$("#zcN").textContent="Створюю PDF…";
  load("/site/vendor/jspdf/jspdf.umd.min.js",()=>window.jspdf).then(()=>{const doc=new window.jspdf.jsPDF({orientation:"landscape",unit:"mm",format:"a4"});
   return fonts(doc).then(()=>{list.forEach((r,i)=>{if(i)doc.addPage("a4","landscape");certPage(doc,r,o)});
    doc.setProperties({title:"Сертифікати · "+o.cls+" · "+o.sem,creator:"urokinfo.com.ua"});
    doc.save("sertyfikaty-"+o.cls.replace(/[^\wа-яіїєґ-]+/gi,"_")+".pdf");$("#zcN").textContent="✅ Готово: "+list.length+" сторінок у PDF.";
    if(window.goatcounter&&goatcounter.count)try{goatcounter.count({path:"ev-zhurnal-cert",event:true})}catch(e){}})})
  .catch(()=>{$("#zcN").textContent="⚠ Не вдалося створити PDF. Перевірте інтернет і спробуйте ще раз."}).finally(()=>{$("#zcGo").disabled=false})};
 d.showModal()}

/* ---------- підключення до сторінки ---------- */
const css=document.createElement("style");css.textContent=`
.zc-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,420px),1fr));gap:14px;margin-top:12px}
.zc{margin:0;background:var(--s);border:1px solid var(--line);border-radius:16px;padding:12px 14px;box-shadow:0 4px 0 var(--line)}.zc-wide{grid-column:1/-1}
.zc figcaption{display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;align-items:baseline}.zc figcaption b{font:800 15px/1.3 Unbounded,Nunito,sans-serif}.zc figcaption span{color:var(--mut);font-size:14px}
.zc-c{position:relative;height:240px;margin-top:8px}.zc-wide .zc-c{height:260px}
.zc-t{margin:8px 0 0;font-size:15px;line-height:1.45}.zc-l{display:inline-flex;align-items:center;gap:6px;margin-right:10px;white-space:nowrap}.zc-l::before{content:"";width:12px;height:12px;border-radius:4px;background:var(--lc)}
.zc-dlg{border:2px solid var(--line);border-radius:16px;background:var(--s);color:var(--ink);padding:18px;max-width:min(520px,calc(100vw - 24px));box-shadow:0 4px 0 var(--line),0 8px 24px #0005}
.zc-dlg::backdrop{background:#0008}.zc-dlg form{display:grid;gap:10px}.zc-dlg label{display:grid;gap:4px;font-weight:800}.zc-dlg .zc-ck{display:flex;gap:8px;align-items:center}
.zc-dlg input:not([type]),.zc-dlg select{width:100%}@media print{#zCharts{display:none!important}}`;
document.head.append(css);
const onSum=d=>{CUR=d;const b1=$("#grB"),b2=$("#pdfB"),has=!!(CUR&&CUR.R&&CUR.R.rows.length);if(b1)b1.disabled=!has;if(b2)b2.disabled=!has;
 if(!$("#zCharts").hidden&&window.Chart)drawCharts()};
document.addEventListener("zj:sum",e=>onSum(e.detail));if(window.__zjSum)onSum(window.__zjSum);
$("#grB").onclick=charts_;$("#pdfB").onclick=certDialog;
window.ZJPLUS={drawCharts,certDialog,_pdf:{certPage,fonts}};
})();
