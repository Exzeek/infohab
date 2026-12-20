/* Календарно-тематичне планування: збирає план з site/ktp.json, рахує дати,
   дає редагувати й завантажити для Word / Excel. Стан — у браузері вчителя. */
(function(){
const $=s=>document.querySelector(s),esc=s=>String(s==null?"":s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[c]);
const K=+document.body.dataset.k,SRC=document.body.dataset.src||"bios";let DATA=null,AUTH=null,ROWS=[];
const LS="ktp-"+K+(SRC==="bios"?"":"-"+SRC),ls=(v)=>{try{if(v===undefined)return JSON.parse(localStorage.getItem(LS)||"null");localStorage.setItem(LS,JSON.stringify(v))}catch(e){return null}};
const now=new Date(),y0=now.getMonth()>=6?now.getFullYear():now.getFullYear()-1;
const st=Object.assign({h:35,start:y0+"-09-01",days:[2],hol:"",teacher:"",school:"",edits:{}},ls()||{});

function buildA(){const d=AUTH[SRC].k[K],n=d.s.reduce((a,s)=>a+s.rows.length,0);let extra=Math.max(0,d.h-n);const L=[];d.s.forEach((s,i)=>{L.push({sec:`Тема ${i+1}. ${s.name}`});s.rows.forEach(r=>{const kind=/проєкт|практикум/i.test(r.t)?"proj":/оцінюван|тестуван|узагальн|підсумков/i.test(r.t)?"ctl":"t",m=r.m.map(m=>({c:m.c,l:m.l,u:m.u}));L.push({kind,title:r.t,p:"",m});if(extra>0&&kind==="t"&&m.length){extra--;L.push({kind:"t",title:r.t.replace(/\. Тематичне оцінювання$/,"")+" (практична робота)",p:"",m})}})});if(extra>0){L.push({sec:"Резерв"});while(extra-->0)L.push({kind:"t",title:"Резервний урок (повторення, проєкти)",p:"",m:[]})}return L}
function build(){if(SRC!=="bios")return buildA();const S=DATA[K],H=st.h,two=H>=70;let L=[];
 S.forEach(s=>{const sec=`Розділ ${s.r}. ${s.name}`;L.push({sec});let ei=0;
  s.rows.forEach(r=>{const mats=r.les?[r.les]:[];L.push({kind:"t",title:`${r.title}`,p:r.p,m:mats,sec:s.r});
   if(two){const e=s.env.length?s.env[ei++%s.env.length]:null;L.push({kind:"pr",title:`Практична робота: ${r.title.toLowerCase()}`,p:r.p,m:e?[e]:(r.les?[r.les]:[]),sec:s.r})}});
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

function holidays(){return st.hol.split(/[\n;]+/).map(x=>x.trim()).filter(Boolean).map(x=>{const m=x.match(/(\d{1,2})\.(\d{1,2})(?:\.(\d{4}))?\s*[–—-]\s*(\d{1,2})\.(\d{1,2})(?:\.(\d{4}))?/);if(!m)return null;
 const yy=(mm)=>+mm>=7?y0:y0+1;const a=new Date(m[3]?+m[3]:yy(m[2]),m[2]-1,+m[1]),b=new Date(m[6]?+m[6]:yy(m[5]),m[5]-1,+m[4]);return[a,b]}).filter(Boolean)}
function dates(n){const H=holidays(),out=[];let d=new Date(st.start+"T12:00:00");if(isNaN(d))return Array(n).fill("");let guard=0;
 while(out.length<n&&guard++<800){const wd=d.getDay();if(st.days.includes(wd)&&!H.some(([a,b])=>d>=a&&d<=b))out.push(String(d.getDate()).padStart(2,"0")+"."+String(d.getMonth()+1).padStart(2,"0"));d.setDate(d.getDate()+1)}
 while(out.length<n)out.push("");return out}

function render(){ROWS=build();const N=ROWS.filter(x=>x.kind).length,D=dates(N);let no=0,h="";
 ROWS.forEach((r,ix)=>{if(!r.kind){h+=`<tr class="sec"><td colspan="6">${esc(r.sec)}</td></tr>`;return}const i=no++,key=st.h+"-"+i,E=st.edits[key]||{};
  const mats=r.m.filter(Boolean).map(m=>m.u?`<a href="${esc(m.u)}" target="_blank" rel="noopener">${m.c?`<b>${esc(m.c)}</b> `:""}${esc(m.l)}</a>`:esc(m.l)).join("<br>");
  h+=`<tr class="${r.kind}"><td>${i+1}</td><td contenteditable data-k="${key}" data-f="d">${esc(E.d!=null?E.d:D[i])}</td><td contenteditable data-k="${key}" data-f="t">${esc(E.t!=null?E.t:r.title)}</td><td>${esc(r.p||"")}</td><td class="m">${mats||'<span class="mut">—</span>'}</td><td contenteditable data-k="${key}" data-f="n">${esc(E.n||"")}</td></tr>`});
 $("#tb").innerHTML=h;$("#sum").textContent=SRC==="bios"?`${N} год · ${st.h===35?"1 год/тиждень":"2 год/тиждень"}`:`${N} год за програмою · матеріали urokinfo підібрано за змістом теми`;
 $("#tb").querySelectorAll("[contenteditable]").forEach(c=>c.oninput=()=>{const k=c.dataset.k;st.edits[k]=st.edits[k]||{};st.edits[k][c.dataset.f]=c.textContent;ls(st)})}

function form(){$("#h").value=st.h;$("#start").value=st.start;$("#hol").value=st.hol;$("#teacher").value=st.teacher;$("#school").value=st.school;
 document.querySelectorAll("[data-wd]").forEach(c=>c.checked=st.days.includes(+c.dataset.wd));
 const upd=()=>{st.h=+$("#h").value;st.start=$("#start").value;st.hol=$("#hol").value;st.teacher=$("#teacher").value;st.school=$("#school").value;st.days=[...document.querySelectorAll("[data-wd]:checked")].map(c=>+c.dataset.wd);if(!st.days.length)st.days=[2];ls(st);render()};
 document.querySelectorAll("#ctl input,#ctl select,#ctl textarea").forEach(x=>x.addEventListener("change",upd));
 $("#reset").onclick=()=>{if(!confirm("Скинути ваші правки в таблиці?"))return;st.edits={};ls(st);render()}}

function docHtml(){const t=document.querySelector("#plan").cloneNode(true);t.querySelectorAll("[contenteditable]").forEach(c=>c.removeAttribute("contenteditable"));t.querySelectorAll("a").forEach(a=>a.href=new URL(a.getAttribute("href"),location.origin).href);
 const head=`<p style="text-align:center"><b>КАЛЕНДАРНО-ТЕМАТИЧНЕ ПЛАНУВАННЯ</b><br>з інформатики для ${K} класу на ${y0}/${y0+1} н. р.</p><p>${st.school?esc(st.school)+"<br>":""}Учитель: ${esc(st.teacher||"________________")}<br>${SRC==="bios"?`Підручник: Біос Дж. Е. «Інформатика. ${K} клас» (вид-во «Лінгвіст»)<br>Кількість годин: ${st.h} (${st.h===35?1:2} год на тиждень)`:`Модельна програма / підручник: ${esc(AUTH[SRC].name)}<br>Кількість уроків: ${ROWS.filter(x=>x.kind).length}`}<br>Матеріали уроків: urokinfo.com.ua (код — на головній сторінці сайту)</p>`;
 return`<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word"><head><meta charset="utf-8"><style>body{font-family:"Times New Roman";font-size:12pt}table{border-collapse:collapse;width:100%}td,th{border:1px solid #000;padding:3pt 5pt;vertical-align:top;font-size:11pt}tr.sec td{font-weight:bold;background:#eee}a{color:#000}</style></head><body>${head}${t.outerHTML}</body></html>`}
function dl(name,type,data){const a=document.createElement("a");a.href=URL.createObjectURL(new Blob(["﻿",data],{type}));a.download=name;a.click();try{window.UE&&UE("ev-ktp-"+name.split(".").pop(),K+" кл")}catch(e){}}
$("#word").onclick=()=>dl(`КТП_інформатика_${K}_клас.doc`,"application/msword",docHtml());
$("#xls").onclick=()=>dl(`КТП_інформатика_${K}_клас.xls`,"application/vnd.ms-excel",docHtml());
$("#print").onclick=()=>{try{window.UE&&UE("ev-ktp-print",K+" кл")}catch(e){}print()};
Promise.all([fetch("/site/ktp.json").then(r=>r.json()),fetch("/site/ktp_authors.json").then(r=>r.json())]).then(([j,a])=>{DATA=j;AUTH=a;form();if(SRC!=="bios"){const h=$("#h");const lb=h&&h.closest("label");if(lb)lb.style.display="none"}render()});
{const s=$("#src");if(s){s.value=SRC;s.onchange=()=>{location.href="/ktp/"+K+"/"+(s.value==="bios"?"":s.value+"/")}}}
})();
