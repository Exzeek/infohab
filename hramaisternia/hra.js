/* 🎮 ГраМайстерня 3D (v2): учень будує гру на полі 10×10 або 12×12 → налаштовує правила «КОЛИ — ТО» → проходить сам → ділиться.
   Ідеї світових аналогів: Bloxels (малюєш поле блоками-об'єктами), Kodu (правила WHEN → DO),
   Scratch (ремікс чужої гри), Roblox Studio (кнопка «Пройти» прямо в редакторі), Code.org Game Lab (гра за посиланням).
   Логіка гри — на сітці й не залежить від 3D: без WebGL гра йде на 2D-полі. */
import * as THREE from "three";
import { GLTFLoader, MeshoptDecoder, cloneSkinned } from "/site/vendor/three-gltf.js";
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
let N=10;const IDX=(x,y)=>y*N+x,NN=()=>N*N;
const esc=s=>String(s==null?"":s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const TOOLS=[["#","🧱","Стіна"],["H","🙂","Герой"],["c","🪙","Монета"],["k","🔑","Ключ"],["D","🚪","Двері"],["^","🔺","Шипи"],["E","👾","Ворог"],["T","🌀","Телепорт"],["Q","🧙","Персонаж"],["F","🏁","Фініш"],[".","🧽","Гумка"]];
const EM={"#":"🧱",H:"🙂",c:"🪙",k:"🔑",D:"🚪","^":"🔺",E:"👾",T:"🌀",Q:"🧙",F:"🏁",".":""};
const NAME={"#":"стіна",H:"герой",c:"монета",k:"ключ",D:"двері","^":"шипи",E:"ворог",T:"телепорт",Q:"персонаж із питанням",F:"фініш",".":"порожньо"};
const LIM={H:1,F:1,E:6,c:20,k:5,D:5,T:2,Q:3};
const RULES=[
 {id:"coin",ic:"🪙",when:"герой бере монету",opts:[[1,"+1 очко"],[5,"+5 очок"],[10,"+10 очок"]]},
 {id:"spike",ic:"🔺",when:"герой наступає на шипи",opts:[["life","−1 життя"],["start","назад на старт"],["over","кінець гри"]]},
 {id:"enemy",ic:"👾",when:"ворог торкається героя",opts:[["life","−1 життя"],["start","назад на старт"],["over","кінець гри"]]},
 {id:"emove",ic:"🔁",when:"ворог ходить",opts:[["h","туди-сюди ↔"],["v","туди-сюди ↕"],["chase","женеться за героєм"]]},
 {id:"win",ic:"🏆",when:"гравець перемагає",opts:[["fin","дійшов до 🏁"],["finall","зібрав усі 🪙 і дійшов до 🏁"],["all","зібрав усі 🪙"],["quiz","відповів усім 🧙 і дійшов до 🏁"]]},
 {id:"quiz",ic:"🧙",when:"герой відповідає персонажу неправильно",opts:[["retry","спробуй ще"],["life","−1 життя"],["start","назад на старт"]]},
 {id:"time",ic:"⏱",when:"минає час",opts:[[0,"без ліміту"],[60,"60 с — програш"],[90,"90 с — програш"],[120,"120 с — програш"]]}];
const DEF={coin:1,spike:"life",enemy:"life",emove:"h",win:"fin",quiz:"retry",time:0,lives:3,th:"les"};
const THEMES={les:{n:"🌳 Ліс",f1:0xb7e4a0,f2:0xa6d88e,wall:0x8b5a2b,top:0x2f7d32,sky:0xbfe6ff},zamok:{n:"🏰 Замок",f1:0xd2ccc2,f2:0xc1b9ad,wall:0x6c6f7d,top:0x8d90a0,sky:0xd8d4f0},kosmos:{n:"🚀 Космос",f1:0x40457a,f2:0x363b6b,wall:0x7c4dff,top:0xb197fc,sky:0x0b1026}};
const TPL={
 maze:{n:"Лабіринт з ключем",r:{win:"fin",emove:"h"},m:["##########","#H..#....#","#.#.#.##.#","#.#...#k.#","#.####.#.#","#....^...#","####.###.#","#F.D.E...#","#.##.###.#","##########"]},
 coll:{n:"Збери всі монети",r:{win:"all",emove:"v",time:90},m:["..........",".c..c...c.","..##..##..",".c#.E..#c.","....H.....",".^......^.","..##..##..",".c#....#c.","......E...",".c..c...c."]},
 quiz:{n:"Квест у вежі знань",s:12,r:{win:"quiz",quiz:"life",th:"zamok"},m:["############","#H...#.....#","#.##.#.###.#","#.#..Q...#.#","#.#.####.#.#","#...#T...#.#","###.#.##.#.#","#.^.#.#..E.#","#.###.#.##.#","#.#T..#.Q..#","#.#####.##F#","############"],
  q:[["Скільки бітів в одному байті?",["8 бітів","2 біти","16 бітів"],0],["Яке поєднання клавіш скасовує дію?",["Ctrl + C","Ctrl + Z","Ctrl + V"],1]]},
 empty:{n:"Моя гра",r:{},m:["..........","........F.","..........","..........","..........","..........","..........","..........",".H........",".........."]}};
const BAD=["хуй","хуя","хує","пизд","бляд","блят","єба","еба","ёба","сука","суки","мудак","гандон","підор","пидор","підар","дебіл","лох","срак","жоп","гівн","говн","шлюх","курв","fuck","shit","bitch"];
const clean=(t,mx)=>{t=String(t||"").replace(/[<>"`|~]/g,"").replace(/\s+/g," ").trim().slice(0,mx||30);const l=t.toLowerCase().replace(/[^a-zа-яіїєґё]/g,"");return!t||BAD.some(w=>l.includes(w))?"":t};
const b64e=o=>btoa(unescape(encodeURIComponent(JSON.stringify(o)))).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"");
const b64d=t=>JSON.parse(decodeURIComponent(escape(atob(String(t).replace(/-/g,"+").replace(/_/g,"/")))));
const ls={get(k,d){try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const Q=new URLSearchParams(location.search),K=Q.get("k")||"5";

/* ---------- гра: G = {s: 10|12, n, m: масив s×s символів, r: правила, q: питання персонажів [[текст,[3 варіанти],правильний]]} ---------- */
let G=null,mode="edit",friend=null,tool="#",hist=[],P=null;
function fromTpl(id){const t=TPL[id];return{s:t.s||10,n:t.n,m:t.m.join("").split(""),r:Object.assign({},DEF,t.r),q:JSON.parse(JSON.stringify(t.q||[]))}}
const QDEF=["Питання від персонажа?",["Варіант 1","Варіант 2","Варіант 3"],0];
function normQ(a){return(Array.isArray(a)?a:[]).slice(0,3).map(x=>{x=Array.isArray(x)?x:[];const o=(Array.isArray(x[1])?x[1]:[]).slice(0,3);while(o.length<3)o.push("");return[clean(x[0],80),o.map(v=>clean(v,40)),[0,1,2].includes(x[2])?x[2]:0]})}
function norm(o){const raw=String(o&&o.m||""),sz=o&&(o.s===12||(!o.s&&raw.length===144))?12:10;const m=raw.replace(/[^#Hck D^ETQF.]/g,".").padEnd(sz*sz,".").slice(0,sz*sz).replace(/ /g,".").split("");const r=Object.assign({},DEF);
 RULES.forEach(R=>{const v=o&&o.r&&o.r[R.id];if(R.opts.some(x=>x[0]===v))r[R.id]=v});if(o&&o.r&&[1,3,5].includes(o.r.lives))r.lives=o.r.lives;if(o&&o.r&&THEMES[o.r.th])r.th=o.r.th;
 return{s:sz,n:clean(o&&o.n)||"Моя гра",m,r,q:normQ(o&&o.q)}}
const code=g=>b64e(g.s===10&&!g.m.includes("Q")&&!g.m.includes("T")&&g.r.quiz===DEF.quiz&&g.r.win!=="quiz"?{v:1,n:g.n,m:g.m.join(""),r:g.r}:{v:2,s:g.s,n:g.n,m:g.m.join(""),r:g.r,q:g.q.slice(0,count(g,"Q"))});
const count=(g,ch)=>g.m.reduce((s,x)=>s+(x===ch),0);
const genre=g=>g.r.win==="all"?"🪙 Збирач":g.r.win==="finall"?"🧭🪙 Лабіринт-збирач":g.r.win==="quiz"?"🧙 Квест-вікторина":"🧭 Лабіринт";
/* розмір поля: N — поточний; G.s змінює сітку й 3D */
function setN(s){if(N===s&&$("#grid").children.length===s*s)return;N=s;$("#grid").innerHTML="";$("#grid").style.gridTemplateColumns=`repeat(${s},minmax(0,1fr))`;const z=$("#sz");if(z)z.value=s}
const qIdx=(g,i)=>g.m.slice(0,i).filter(x=>x==="Q").length;
const tOther=(m,i)=>{const T=[];m.forEach((c,j)=>{if(c==="T")T.push(j)});return T.length===2?(T[0]===i?T[1]:T[0]):-1};

/* досяжність: BFS від героя крізь усе, крім стін (двері вважаємо прохідними, ключі перевіряє автор, проходячи гру) */
function reach(g){const h=g.m.indexOf("H");if(h<0)return{ok:false,dist:0};const D=new Array(NN()).fill(-1);D[h]=0;const q=[h];
 while(q.length){const i=q.shift(),x=i%N,y=(i/N)|0;if(g.m[i]==="Q")continue;const nb=[[1,0],[-1,0],[0,1],[0,-1]].map(([dx,dy])=>{const nx=x+dx,ny=y+dy;return nx<0||ny<0||nx>=N||ny>=N?-1:IDX(nx,ny)});
  if(g.m[i]==="T"&&i!==h){const o=tOther(g.m,i);if(o>=0)nb.push(o)}
  nb.forEach(j=>{if(j<0||D[j]>=0||g.m[j]==="#")return;D[j]=D[i]+1;q.push(j)})}
 const goals=[];g.m.forEach((c,i)=>{if((c==="F"&&g.r.win!=="all")||(c==="c"&&(g.r.win==="all"||g.r.win==="finall"))||(c==="Q"&&g.r.win==="quiz"))goals.push(i)});
 if(!goals.length)return{ok:false,dist:0};return{ok:goals.every(i=>D[i]>=0),dist:Math.max(...goals.map(i=>D[i]))}}
function passed(g){return(ls.get("hra-pass",[])).includes(code(g))}
/* чек-лист: 12 балів */
function check(g){const c=ch=>count(g,ch),R=reach(g),kinds=new Set(g.m.filter(x=>x!==".")).size,changed=RULES.filter(x=>g.r[x.id]!==DEF[x.id]).length+(g.r.lives!==DEF.lives?1:0);
 const goal=c("H")===1&&(g.r.win==="all"?c("c")>=3:c("F")===1&&(g.r.win!=="finall"||c("c")>=1)&&(g.r.win!=="quiz"||c("Q")>=1));
 const I=[[goal,2,"Є герой 🙂 і мета: "+(g.r.win==="all"?"щонайменше 3 монети 🪙":"фініш 🏁"+(g.r.win==="finall"?" і монети 🪙":g.r.win==="quiz"?" і персонажі 🧙":""))],
  [goal&&R.ok,1,"До мети можна дістатися — шлях не перекрито стінами"],
  [passed(g),3,"Ти сам(-а) пройшов(-ла) гру до перемоги"],
  [c("^")+c("E")>0,2,"Є перешкода: шипи 🔺 або ворог 👾"],
  [kinds>=5,2,"Використано щонайменше 5 різних об'єктів (зараз "+kinds+")"],
  [changed>=2,1,"Змінено хоча б 2 правила (зараз "+changed+")"],
  [goal&&R.ok&&R.dist>=12,1,"Цікавий шлях: до мети щонайменше 12 кроків"+(goal&&R.ok?" (зараз "+R.dist+")":"")]];
 const W=[];if(c("D")>c("k"))W.push("🚪 Дверей більше, ніж ключів 🔑 — частину дверей не відчинити.");
 if(c("E")&&g.r.enemy==="over"&&g.r.spike==="over")W.push("Будь-яка помилка — кінець гри. Чи не надто важко?");
 if(g.r.win==="fin"&&c("c")===0&&g.r.coin!==1)W.push("Правило монет змінено, але монет на полі немає.");
 if(c("T")===1)W.push("🌀 Телепорт працює парою — постав другий.");
 if(c("Q")&&g.r.win!=="quiz")W.push("🧙 Персонажі є, але перемога не вимагає відповідей — обери правило «відповів усім 🧙».");
 g.q.slice(0,c("Q")).forEach((x,k)=>{const t=x[1],L=t.map(v=>v.length),ok=t[x[2]]||"",oth=L.filter((_,j)=>j!==x[2]);
  if(!x[0]||x[0]===QDEF[0]||t.some(v=>!v))W.push(`🧙 ${k+1}: допиши питання й усі три варіанти.`);
  else if(new Set(t.map(v=>v.toLowerCase())).size<3)W.push(`🧙 ${k+1}: варіанти відповіді повторюються.`);
  else if(ok.length>=Math.max(...oth)*1.3&&ok.length-Math.max(...oth)>=4)W.push(`🧙 ${k+1}: правильна відповідь помітно довша за інші — її вгадають за довжиною. Зроби варіанти приблизно однаковими.`)});
 return{I,g:I.reduce((s,x)=>s+(x[0]?x[1]:0),0),W,R}}

/* ---------- редактор ---------- */
function drawTools(){$("#tools").innerHTML=TOOLS.map(([c,e,n])=>`<button type="button" class="tool" data-t="${esc(c)}" aria-pressed="${c===tool}" title="${n}"><span aria-hidden="true">${e}</span>${n}</button>`).join("")}
$("#tools").onclick=e=>{const b=e.target.closest(".tool");if(!b)return;tool=b.dataset.t;drawTools()};
function drawGrid(){const g=$("#grid");if(!g.children.length){g.innerHTML=Array.from({length:NN()},(_,i)=>`<button type="button" class="cell" data-i="${i}" role="gridcell"></button>`).join("")}
 const view=mode==="play"&&P?P.m:G.m;
 [...g.children].forEach((b,i)=>{let ch=view[i];let e=EM[ch]||"";
  if(mode==="play"&&P){if(ch==="H")e="";if(P.h===i)e="🙂";if(P.en.some(z=>z.i===i))e="👾"}
  b.textContent=e;b.classList.toggle("w",ch==="#");b.setAttribute("aria-label",`клітинка ${i%N+1}, ${((i/N)|0)+1}: ${mode==="play"&&P&&P.h===i?"герой":NAME[ch]||"порожньо"}`)});
 g.classList.toggle("play",mode==="play")}
function put(i,t){if(mode!=="edit"||friend)return false;const was=G.m[i];if(was===t)return false;
 if(t!=="."&&t!=="#"&&LIM[t]&&count(G,t)>=LIM[t]){if(LIM[t]===1){G.m=G.m.map(x=>x===t?".":x)}else{toast(`Не більше ${LIM[t]} — «${NAME[t]}»`);return false}}
 G.m[i]=t;return true}
let painting=false,stroke=false;
function snap(){hist.push(JSON.stringify(G));if(hist.length>40)hist.shift()}
$("#grid").addEventListener("pointerdown",e=>{const b=e.target.closest(".cell");if(!b||mode!=="edit"||friend)return;e.preventDefault();painting=true;snap();stroke=false;if(put(+b.dataset.i,tool)){stroke=true;changed()}else if(!stroke)hist.pop()});
$("#grid").addEventListener("pointermove",e=>{if(!painting)return;const el=document.elementFromPoint(e.clientX,e.clientY),b=el&&el.closest&&el.closest(".cell");if(b&&"H F".indexOf(tool)<0&&put(+b.dataset.i,tool)){stroke=true;changed()}});
addEventListener("pointerup",()=>{painting=false});
$("#grid").addEventListener("keydown",e=>{const b=e.target.closest(".cell");if(!b)return;let i=+b.dataset.i;const mv={ArrowRight:1,ArrowLeft:-1,ArrowDown:N,ArrowUp:-N}[e.key];
 if(mv&&mode==="edit"){e.preventDefault();i=Math.min(NN()-1,Math.max(0,i+mv));$("#grid").children[i].focus()}});
$("#grid").addEventListener("click",e=>{const b=e.target.closest(".cell");if(!b||e.detail!==0)return;snap();if(put(+b.dataset.i,tool))changed();else hist.pop()});/* клавіатура: Enter/пробіл */
$("#undo").onclick=()=>{if(!hist.length||friend)return;G=JSON.parse(hist.pop());syncUI();changed(true)};
$("#gName").addEventListener("input",()=>{G.n=clean($("#gName").value)||"Моя гра";changed(true)});
$("#tpl").onchange=()=>{const v=$("#tpl").value;$("#tpl").value="";if(!v)return;if(G.m.some(x=>x!==".")&&!confirm("Замінити поточне поле шаблоном?"))return;snap();G=fromTpl(v);syncUI();changed()};
$("#th").innerHTML=Object.entries(THEMES).map(([k,v])=>`<option value="${k}">${v.n}</option>`).join("");
$("#th").onchange=()=>{G.r.th=$("#th").value;changed()};
$("#lives").onchange=()=>{G.r.lives=+$("#lives").value;changed()};
function drawRules(){$("#rules").innerHTML=RULES.map(R=>`<div class="rule"><span class="ic" aria-hidden="true">${R.ic}</span><span class="w"><b>КОЛИ</b> ${R.when} <b>→ ТО</b></span>
 <select data-r="${R.id}" aria-label="Коли ${R.when}, то">${R.opts.map(([v,t])=>`<option value="${v}"${String(G.r[R.id])===String(v)?" selected":""}>${t}</option>`).join("")}</select></div>`).join("")}
$("#rules").addEventListener("change",e=>{const s=e.target.closest("select");if(!s)return;const R=RULES.find(x=>x.id===s.dataset.r);const o=R.opts.find(x=>String(x[0])===s.value);if(o){G.r[R.id]=o[0];changed()}});
function syncUI(){setN(G.s);drawQs();$("#gName").value=G.n==="Моя гра"?"":G.n;$("#th").value=G.r.th;$("#lives").value=G.r.lives;drawRules()}
function changed(){if(!friend){ls.set("hra-draft",{s:G.s,n:G.n,m:G.m.join(""),r:G.r,q:G.q})}setN(G.s);drawGrid();drawCheck();build3d();if(mode==="edit")hud();if($("#qs").dataset.n!=String(count(G,"Q")))drawQs()}
/* редактор питань персонажів 🧙 (у порядку на полі: зліва направо, згори донизу) */
function drawQs(){const n=count(G,"Q");$("#pQ").hidden=!n||!!friend;$("#qs").dataset.n=n;while(G.q.length<n)G.q.push(JSON.parse(JSON.stringify(QDEF)));
 $("#qs").innerHTML=G.q.slice(0,n).map((x,k)=>`<fieldset class="qq" data-k="${k}"><legend>🧙 Персонаж ${k+1}</legend><input class="t" data-f="q" maxlength="80" value="${esc(x[0]===QDEF[0]?"":x[0])}" placeholder="Питання, напр.: Що таке пікcель?" aria-label="Питання персонажа ${k+1}">
  ${x[1].map((v,j)=>`<label class="qo"><input type="radio" name="qok${k}" value="${j}"${x[2]===j?" checked":""} aria-label="Правильна відповідь ${j+1}"><input class="t" data-f="o${j}" maxlength="40" value="${esc(QDEF[1].includes(v)?"":v)}" placeholder="Варіант ${j+1}"></label>`).join("")}</fieldset>`).join("")+(n?'<small style="color:var(--mut)">Познач кружечком правильну відповідь. Роби варіанти приблизно однакової довжини.</small>':"")}
$("#qs").addEventListener("input",e=>{const f=e.target.closest(".qq");if(!f)return;const x=G.q[+f.dataset.k],d=e.target.dataset.f;
 if(e.target.type==="radio")x[2]=+e.target.value;else if(d==="q")x[0]=clean(e.target.value,80)||QDEF[0];else if(d)x[1][+d[1]]=clean(e.target.value,40);
 ls.set("hra-draft",{s:G.s,n:G.n,m:G.m.join(""),r:G.r,q:G.q});drawCheck()});
$("#qs").addEventListener("change",e=>{if(e.target.type==="radio"){const f=e.target.closest(".qq");G.q[+f.dataset.k][2]=+e.target.value;changed()}});
$("#sz").onchange=()=>{const s=+$("#sz").value;if(s===G.s)return;snap();const m=[];for(let y=0;y<s;y++)for(let x=0;x<s;x++)m.push(x<G.s&&y<G.s?G.m[y*G.s+x]:".");G.s=s;G.m=m;changed()};
function drawCheck(){const C=check(G);$("#chk").innerHTML=C.I.map(([ok,p,t])=>`<li class="${ok?"ok":""}"><i aria-hidden="true">${ok?"✅":"⬜"}</i><span>${t}</span><b>${ok?"+":""}${p}</b></li>`).join("");
 $("#gr").textContent=C.g;$("#warn").innerHTML=C.W.map(esc).join("<br>");$("#genre").textContent=genre(G);
 const c=ch=>count(G,ch);$("#cnt").textContent=`🪙 ${c("c")} · 👾 ${c("E")} · 🔑 ${c("k")} · 🚪 ${c("D")} · 🧱 ${c("#")}`;
 const ok=passed(G);$("#bLink").disabled=!ok||!!friend;$("#bGal").disabled=!ok||!!friend;$("#shNote").textContent=friend?"Це гра друга. Натисни «🛠 Ремікс», щоб зробити свою версію.":ok?"Гру пройдено ✅ — можна ділитися! Будь-яка зміна поля чи правил — і треба пройти знову.":"Спершу пройди свою гру до перемоги — так кожна гра на сайті точно проходиться.";
 if(!ok)$("#link").hidden=true;
 const st={h:c("H")===1&&(c("F")>0||c("c")>=3),o:c("^")+c("E")+c("D")+c("#")>0,r:RULES.some(x=>G.r[x.id]!==DEF[x.id]),p:ok,s:!!ls.get("hra-shared-"+code(G),0)};
 $$("#steps li").forEach(li=>li.classList.toggle("ok",!!st[li.dataset.s]));
 window.GL&&GL.ping&&GL.ping()}

/* ---------- гра (логіка на сітці) ---------- */
function start(){const C=check(G);if(count(G,"H")!==1){toast("Постав героя 🙂");return}
 if(G.r.win!=="all"&&count(G,"F")!==1){toast("Постав фініш 🏁 або обери правило «зібрав усі 🪙»");return}
 if((G.r.win==="all"||G.r.win==="finall")&&count(G,"c")<1){toast("Постав монети 🪙");return}
 if(G.r.win==="quiz"&&count(G,"Q")<1){toast("Постав персонажа 🧙 з питанням");return}
 const m=G.m.slice(),h=m.indexOf("H");m[h]=".";const en=[];m.forEach((c,i)=>{if(c==="E"){en.push({i,s:i,d:1,p:i});m[i]="."}});
 P={m,h,en,s:h,prev:h,lives:G.r.lives,score:0,coins:0,tot:count(G,"c"),keys:0,ans:0,qt:count(G,"Q"),ask:null,t0:0,run:false,end:null,inv:0,last:0,acc:0,dir:0,fails:0};mode="play";
 $("#bPlay").textContent="↻ Заново";$("#bStop").hidden=!!friend;$("#pad").hidden=false;$("#camB").hidden=true;camT=0;
 drawGrid();build3d();hud();msg(`<h3>${esc(G.n)}</h3><p>${genre(G)} · ❤️ ${G.r.lives}${G.r.time?` · ⏱ ${G.r.time} с`:""}<br>${G.r.win==="all"?"Збери всі монети 🪙":G.r.win==="finall"?"Збери всі монети 🪙 і дійди до фінішу 🏁":G.r.win==="quiz"?"Відповідай персонажам 🧙 і дійди до фінішу 🏁":"Дійди до фінішу 🏁"}</p><button class="btn go" id="goB" type="button">▶ Старт</button>`);
 $("#goB").onclick=run;$("#goB").focus()}
function run(){if(!P||P.end)return;$("#ov").hidden=true;P.run=true;P.t0=performance.now();P.last=0;$("#cv").focus&&$("#vw").focus()}
function stop(){mode="edit";P=null;$("#bPlay").textContent="▶ Пройти гру";$("#bStop").hidden=true;$("#pad").hidden=true;$("#camB").hidden=false;$("#ov").hidden=true;drawGrid();build3d();hud()}
const DIRS={u:[0,-1],d:[0,1],l:[-1,0],r:[1,0]};
function step(dx,dy){if(!P||!P.run||P.end||P.ask)return;const now=performance.now();if(now-P.last<110)return;P.last=now;
 const x=P.h%N,y=(P.h/N)|0,nx=x+dx,ny=y+dy;P.dir=Math.atan2(dx,dy);if(nx<0||ny<0||nx>=N||ny>=N){fx("bump");return}
 const j=IDX(nx,ny),c=P.m[j];if(c==="#"){fx("bump");return}
 if(c==="Q")return ask(j);
 if(c==="D"){if(P.keys>0){P.keys--;P.m[j]=".";fx("door",j);sfx(520,.12)}else{toast("Потрібен ключ 🔑");fx("bump");return}}
 P.prev=P.h;P.h=j;
 if(c==="c"){P.m[j]=".";P.coins++;P.score+=G.r.coin;fx("coin",j);sfx(880,.08);if(G.r.win==="all"&&P.coins>=P.tot)return win()}
 if(c==="k"){P.m[j]=".";P.keys++;fx("key",j);sfx(660,.1)}
 if(c==="T"){const o=tOther(P.m,j);if(o>=0&&!P.en.some(z=>z.i===o)){P.h=o;P.tp=1;sfx(1200,.15);fx("tp")}}
 if(c==="^")hurt(G.r.spike,"шипи 🔺");
 if(!P.end&&c==="F"){if(G.r.win==="fin")return win();if(G.r.win==="finall"){if(P.coins>=P.tot)return win();toast(`Спершу збери всі монети: ${P.coins} з ${P.tot}`)}
  if(G.r.win==="quiz"){if(P.ans>=P.qt)return win();toast(`Спершу відповідай усім персонажам 🧙: ${P.ans} з ${P.qt}`)}}
 if(!P.end)touchEnemy();hud();drawGrid()}
/* 🧙 персонаж питає: гра на паузі, 3 варіанти в перемішаному порядку */
function ask(j){const k=qIdx(G,j),x=G.q[k]||QDEF;P.ask={j,k,at:performance.now()};const ord=[0,1,2].sort(()=>Math.random()-.5);sfx(600,.1);
 msg(`<h3>🧙 ${esc(x[0])}</h3><div class="row" style="justify-content:center">${ord.map(o=>`<button class="btn" type="button" data-a="${o}">${esc(x[1][o]||"—")}</button>`).join("")}</div>`);
 $$("#ovB [data-a]").forEach(b=>b.onclick=()=>answer(+b.dataset.a));const f=$("#ovB [data-a]");f&&f.focus()}
function answer(o){if(!P||!P.ask)return;const {j,k,at}=P.ask,x=G.q[k]||QDEF;P.ask=null;$("#ov").hidden=true;P.t0+=performance.now()-at;
 if(o===x[2]){P.m[j]=".";P.ans++;P.score+=10;fx("coin",j);sfx(990,.12);toast("✅ Правильно! +10");hud();drawGrid();return}
 if(G.r.quiz==="retry"){P.fails++;sfx(180,.2);toast("❌ Ні, подумай і спробуй ще");return}
 hurt(G.r.quiz,"неправильна відповідь 🧙")}
function hurt(kind,why){if(!P||P.end)return;const now=performance.now();if(now<P.inv)return;sfx(180,.2);fx("hurt");P.fails++;
 if(kind==="over")return lose("Тебе зупинили "+why);
 if(kind==="start"){P.h=P.s;P.inv=now+900;toast("Назад на старт!")}
 else{P.lives--;P.inv=now+1200;if(P.lives<=0)return lose("Скінчилися життя ❤️")}
 hud();drawGrid()}
function touchEnemy(){if(P.en.some(z=>z.i===P.h))hurt(G.r.enemy,"ворог 👾")}
const free=(i,forE)=>{const c=P.m[i];return c!=="#"&&c!=="D"&&c!=="Q"&&(!forE||!P.en.some(z=>z.i===i))};
function enemyTick(){const mv=G.r.emove;P.en.forEach(z=>{const x=z.i%N,y=(z.i/N)|0;z.p=z.i;
 if(mv==="chase"){const nx=nextTo(z.i,P.h);if(nx>=0&&!P.en.some(o=>o!==z&&o.i===nx))z.i=nx;return}
 const [dx,dy]=mv==="h"?[z.d,0]:[0,z.d];let tx=x+dx,ty=y+dy;
 if(tx<0||ty<0||tx>=N||ty>=N||!free(IDX(tx,ty))||P.en.some(o=>o!==z&&o.i===IDX(tx,ty))){z.d=-z.d;tx=x-dx;ty=y-dy;if(tx<0||ty<0||tx>=N||ty>=N||!free(IDX(tx,ty))||P.en.some(o=>o!==z&&o.i===IDX(tx,ty)))return}
 z.i=IDX(tx,ty)});touchEnemy();drawGrid()}
function nextTo(a,b){if(a===b)return a;const prev=new Array(NN()).fill(-1);prev[a]=a;const q=[a];while(q.length){const i=q.shift();if(i===b)break;const x=i%N,y=(i/N)|0;
 for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){const nx=x+dx,ny=y+dy;if(nx<0||ny<0||nx>=N||ny>=N)continue;const j=IDX(nx,ny);if(prev[j]>=0||!free(j))continue;prev[j]=i;q.push(j)}}
 if(prev[b]<0)return-1;let i=b;while(prev[i]!==a)i=prev[i];return i}
function tick(){if(!P||!P.run||P.end||P.ask)return;const now=performance.now();P.acc+=100;
 if(P.acc>=(G.r.emove==="chase"?700:500)){P.acc=0;enemyTick()}
 if(G.r.time){const left=G.r.time-(now-P.t0)/1000;if(left<=0)return lose("Час вийшов ⏱")}hud()}
setInterval(tick,100);
function hud(){const h=$("#hud");if(!P){h.innerHTML=mode==="edit"&&!friend?`<span>🛠 Редактор · ${genre(G)}</span>`:"";return}
 const left=G.r.time?Math.max(0,Math.ceil(G.r.time-(P.run?(performance.now()-P.t0)/1000:0))):null;
 h.innerHTML=`<span>❤️ ${P.lives}</span>${P.tot?`<span>🪙 ${P.coins}/${P.tot}</span>`:""}${P.keys?`<span>🔑 ${P.keys}</span>`:""}${P.qt?`<span>🧙 ${P.ans}/${P.qt}</span>`:""}<span>⭐ ${P.score}</span>${left!=null?`<span>⏱ ${left}</span>`:""}`}
function msg(html){$("#ovB").innerHTML=html;$("#ov").hidden=false}
function win(){P.end="win";P.run=false;sfx(990,.25);fx("win");const t=Math.round((performance.now()-P.t0)/1000);hud();drawGrid();
 let extra="";
 if(friend){window.XP&&XP.bump("hra:play",15,60,"hra");extra=`<p>Гра «${esc(G.n)}» пройдена! +15 XP</p><button class="btn go" id="rmx" type="button">🛠 Ремікс: зробити свою версію</button> `}
 else{const c=code(G),L=ls.get("hra-pass",[]),first=!L.includes(c);if(first){ls.set("hra-pass",[c].concat(L).slice(0,30));const C=check(G);
   if(window.XP){XP.bump("hra:own",30,90,"hra");XP.gain("hra:best",5*C.g,"hra",{hra:C.g>=10})}
   saveMine();report()}
  drawCheck();extra=`<p>Ти пройшов(-ла) свою гру${first?" — тепер нею можна ділитися!":"."}</p><button class="btn go" id="shB" type="button">🔗 Поділитися</button> `}
 msg(`<h3>🏆 Перемога!</h3><p>⭐ ${P.score} · ⏱ ${t} с · ❤️ ${P.lives}</p>${extra}<button class="btn" id="agB" type="button">↻ Ще раз</button> <button class="btn" id="edB" type="button">${friend?"Закрити":"🛠 До редактора"}</button>`);
 $("#agB").onclick=start;$("#edB").onclick=()=>{if(friend){$("#ov").hidden=true}else stop()};
 if($("#shB"))$("#shB").onclick=()=>{stop();shareLink();$("#pSh").scrollIntoView({behavior:"smooth",block:"center"})};
 if($("#rmx"))$("#rmx").onclick=remix}
function lose(why){P.end="lose";P.run=false;hud();drawGrid();msg(`<h3>😵 ${esc(why)}</h3><p>Спробуй ще раз${friend?"":" — або зміни гру, якщо вона виходить надто складною"}.</p><button class="btn go" id="agB" type="button">↻ Ще раз</button> <button class="btn" id="edB" type="button">${friend?"Закрити":"🛠 До редактора"}</button>`);
 $("#agB").onclick=start;$("#edB").onclick=()=>{if(friend){$("#ov").hidden=true}else stop()};$("#agB").focus()}
addEventListener("keydown",e=>{if(mode!=="play"||!P)return;const t=e.target;if(t&&(t.tagName==="INPUT"||t.tagName==="SELECT"||t.tagName==="TEXTAREA"))return;
 const k={ArrowUp:"u",KeyW:"u",ArrowDown:"d",KeyS:"d",ArrowLeft:"l",KeyA:"l",ArrowRight:"r",KeyD:"r"}[e.code]||{ArrowUp:"u",ArrowDown:"d",ArrowLeft:"l",ArrowRight:"r"}[e.key];
 if(k){e.preventDefault();if(!P.run&&!P.end)run();step(...DIRS[k])}else if((e.key==="Enter"||e.key===" ")&&!P.run&&!P.end&&!$("#ov").hidden&&t&&t.id!=="goB"){e.preventDefault();run()}});
{let rep=null;$("#pad").addEventListener("pointerdown",e=>{const b=e.target.closest("[data-d]");if(!b)return;e.preventDefault();if(P&&!P.run&&!P.end)run();const d=DIRS[b.dataset.d];step(...d);clearInterval(rep);rep=setInterval(()=>step(...d),170)});
 ["pointerup","pointercancel","pointerleave"].forEach(ev=>$("#pad").addEventListener(ev,()=>clearInterval(rep)));}
/* свайп по 3D-полю */
{let sx=0,sy=0;$("#vw").addEventListener("pointerdown",e=>{sx=e.clientX;sy=e.clientY},{passive:true});
 $("#vw").addEventListener("pointerup",e=>{if(mode!=="play"||!P||e.target.closest(".pad,.ov"))return;const dx=e.clientX-sx,dy=e.clientY-sy;if(Math.max(Math.abs(dx),Math.abs(dy))<28)return;if(!P.run&&!P.end)run();
  if(Math.abs(dx)>Math.abs(dy))step(dx>0?1:-1,0);else step(0,dy>0?1:-1)})}
$("#bPlay").onclick=start;$("#bStop").onclick=stop;
let toastT=0;function toast(t){let el=$("#hraT");if(!el){el=document.createElement("div");el.id="hraT";el.setAttribute("role","status");el.style.cssText="position:fixed;left:50%;bottom:24px;transform:translateX(-50%);background:#1d1b2e;color:#fff;border-radius:999px;padding:9px 16px;font:800 15px Nunito,sans-serif;z-index:50;box-shadow:0 8px 24px #0005;max-width:calc(100vw - 24px);text-align:center";document.body.appendChild(el)}
 el.textContent=t;el.hidden=false;clearTimeout(toastT);toastT=setTimeout(()=>el.hidden=true,2400)}
let AC=null;function sfx(f,d){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();const o=AC.createOscillator(),g=AC.createGain();o.frequency.value=f;o.type="triangle";g.gain.setValueAtTime(.12,AC.currentTime);g.gain.exponentialRampToValueAtTime(.001,AC.currentTime+d);o.connect(g).connect(AC.destination);o.start();o.stop(AC.currentTime+d)}catch(e){}}

/* ---------- поділитися, ремікс, мої ігри, Пульт ---------- */
function shareLink(){if(!passed(G))return;const u=location.origin+"/hramaisternia/#g="+code(G);$("#link").value=u;$("#link").hidden=false;$("#link").select();
 try{navigator.clipboard&&navigator.clipboard.writeText(u).then(()=>toast("Посилання скопійовано 📋"),()=>{})}catch(e){}ls.set("hra-shared-"+code(G),1);drawCheck()}
$("#bLink").onclick=shareLink;
$("#bGal").onclick=()=>{if(!passed(G)||!window.GAL)return;const img=snapshot();GAL.open({env:"game",envName:"ГраМайстерня 3D",title:G.n==="Моя гра"?"":G.n,img,data:{c:code(G)},note:"Гра відкриється в галереї, і її зможуть пройти інші.",onSent(){ls.set("hra-shared-"+code(G),1);drawCheck()}})};
function remix(){const g=JSON.parse(JSON.stringify(G));friend=null;$("#fr").hidden=true;document.body.classList.remove("fm");["#pRu","#pCh","#pSh","#steps"].forEach(s=>$(s).hidden=false);g.n=(g.n+" (ремікс)").slice(0,30);G=g;history.replaceState(null,"",location.pathname+location.search.replace(/([?&])view=[^&]*&?/,"$1").replace(/[?&]$/,""));stop();syncUI();changed();toast("Тепер це твоя версія — зміни її й пройди сам")}
function saveMine(){const L=ls.get("hra-mine",[]).filter(x=>x.c!==code(G));L.unshift({n:G.n,c:code(G),at:Date.now()});ls.set("hra-mine",L.slice(0,12));drawMine()}
function drawMine(){const L=ls.get("hra-mine",[]);$("#pMine").hidden=!L.length||!!friend;$("#mine").innerHTML=L.map((x,i)=>`<button type="button" class="btn" data-m="${i}">🎮 ${esc(x.n)} <small style="color:var(--mut)">· ${new Date(x.at).toLocaleDateString("uk-UA")}</small></button>`).join("")}
$("#mine").onclick=e=>{const b=e.target.closest("[data-m]");if(!b)return;const x=ls.get("hra-mine",[])[+b.dataset.m];if(!x)return;try{snap();G=norm(b64d(x.c));stop();syncUI();changed()}catch(err){toast("Не вдалося відкрити")}};
function report(){if(friend)return;try{if(window.LIVE&&LIVE.report&&passed(G)){const C=check(G);LIVE.report({gm:code(G),gt:G.n,gg:C.g})}}catch(e){}window.GL&&GL.ping&&GL.ping()}
function glInit(){if(!window.GL)return;GL.init({id:"hra",title:"ГраМайстерня 3D",k:K,set:"Моя гра",total:1,unit:"гра",
 calc(){const C=check(G),ok=passed(G);return{d:ok?1:0,t:1,e:P?P.fails:0,g:ok?C.g:null,x:"",w:C.I.filter(x=>!x[0]).map(x=>"Чек-лист~"+x[2].replace(/[|~,:\n]/g," ").slice(0,40)+"~1").slice(0,6).join("|"),q:"чек-лист "+C.g+" з 12 · "+genre(G)}}})}

/* ---------- 3D ---------- */
let R3=null,camA=0,camT=0;const tmp=new THREE.Vector3();
function init3d(){try{const cv=$("#cv"),r=new THREE.WebGLRenderer({canvas:cv,antialias:true,preserveDrawingBuffer:true});r.setPixelRatio(Math.min(2,devicePixelRatio||1));r.shadowMap.enabled=true;
  const sc=new THREE.Scene(),cam=new THREE.PerspectiveCamera(45,1,.1,100);
  sc.add(new THREE.HemisphereLight(0xffffff,0x445566,1.4));const sun=new THREE.DirectionalLight(0xffffff,1.8);sun.position.set(6,12,5);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);
  Object.assign(sun.shadow.camera,{left:-9,right:9,top:9,bottom:-9});sc.add(sun);
  R3={r,sc,cam,world:new THREE.Group(),dyn:{},hero:null,en:[],fx:[],t:0};sc.add(R3.world);window.__R3=R3;window.__T=THREE;window.__MD=MD;return true}catch(e){return false}}
const W2=(i)=>[(i%N)-(N-1)/2,((i/N)|0)-(N-1)/2];
const M=(c,o)=>new THREE.MeshStandardMaterial(Object.assign({color:c,roughness:.7},o||{}));
/* готові 3D-моделі (Kenney і Quaternius, CC0 — автори на /avtory-hrafiky/). Поки модель вантажиться або якщо не завантажилась — малюємо власну фігуру. */
const MD={},MDP={},MDX={hero:["mini_male_a",.95],npc:["mini_female_c",.95],coin:["coin",.5],en:["slime_green",.62],enK:["blob_alien",.7]};
const DEC={les:[["tree_pine",2.4],["tree_oak",2],["tree_fat",1.6],["bush_large",1.1,1],["bush",.8,1],["mushroom_red",.45],["rock_large",1.3,1],["flower_red",.35],["stump",.6,1],["log",1,1]],
 zamok:[["column",2],["column_broken",1.2],["obelisk",2.4],["rock_tall",1.4],["rock_large",1.3,1],["campfire",.9,1],["tent",1.4,1],["fence",1.2,1],["bush",.8,1]],
 kosmos:[["space-rock_crystalsLargeA",1.6,1],["space-satelliteDish_large",2],["space-hangar_roundGlass",2,1],["space-machine_generator",1.3],["space-rock_largeA",1.4,1],["space-craterLarge",1.8,1],["space-rocks_smallA",1,1],["space-meteor_detailed",1,1],["rocket",3]]};
const GND={les:0x7fb069,zamok:0x9a948a,kosmos:0x2a2f57};
const RMo=matchMedia("(prefers-reduced-motion: reduce)").matches;
let gl=null;
function need(names){if(!R3)return;const miss=names.filter(n=>!(n in MD)&&!MDP[n]&&n!=="rocket");if(names.includes("rocket"))["space-rocket_baseA","space-rocket_fuelA","space-rocket_finsA","space-rocket_topA"].forEach(n=>{if(!(n in MD)&&!MDP[n])miss.push(n)});if(!miss.length)return;
 if(!gl){gl=new GLTFLoader();gl.setMeshoptDecoder(MeshoptDecoder)}
 Promise.allSettled(miss.map(n=>(MDP[n]=gl.loadAsync("/site/3d/"+n+".glb").then(x=>{MD[n]=x},()=>{MD[n]=null})))).then(()=>{miss.forEach(n=>delete MDP[n]);build3d()})}
function fit(o,h,byW){/* у скопійованих моделях зі скелетом спершу оновлюємо кістки, інакше рамка виходить завеликою і модель стискається в цятку */o.updateMatrixWorld(true);o.traverse(m=>{if(m.isSkinnedMesh){m.boundingBox=null;m.boundingSphere=null}});const b=new THREE.Box3().setFromObject(o),sz=new THREE.Vector3(),c=new THREE.Vector3();b.getSize(sz);b.getCenter(c);const k=h/((byW?Math.max(sz.x,sz.z):sz.y)||1);o.scale.setScalar(k);o.position.set(-c.x*k,-b.min.y*k,-c.z*k);
 o.traverse(m=>{if(m.isMesh){m.castShadow=true;m.receiveShadow=true;m.userData.sh=1;(Array.isArray(m.material)?m.material:[m.material]).forEach(t=>{if(t&&'metalness' in t&&!t.userData.fx){t.metalness=Math.min(t.metalness,.05);t.roughness=Math.max(t.roughness,.6);t.userData.fx=1}})}});o.traverse(m=>{if(m.isSkinnedMesh){m.boundingBox=null;m.boundingSphere=null}});const w=new THREE.Group();w.add(o);return w}
function inst(n,h,anim,byW){const x=MD[n];if(!x)return null;const o=anim?cloneSkinned(x.scene):x.scene.clone(true),w=fit(o,h,byW);
 if(anim&&x.animations.length){const mx=new THREE.AnimationMixer(o),A={};x.animations.forEach(c=>{const k=c.name.split("|").pop().toLowerCase();A[k]=mx.clipAction(c)});const a=A[anim]||A.idle||A.static;if(a)a.play();mx.update(Math.random()*2);w.userData.mx=mx;w.userData.A=A;w.userData.cur=a;R3.mx.push(mx)}
 return w}
function rocket(){const g=new THREE.Group();let y=0;for(const n of ["space-rocket_baseA","space-rocket_fuelA","space-rocket_finsA","space-rocket_topA"]){const x=MD[n];if(!x)return null;const o=x.scene.clone(true);o.position.y=y;const b=new THREE.Box3().setFromObject(o);y=b.max.y;g.add(o)}return fit(g,3)}
function mkM(ch){const T=G.r.th;
 if(ch==="c"){const m=inst(MDX.coin[0],MDX.coin[1]);if(!m)return null;const g=new THREE.Group();m.position.y=.18;g.add(m);g.userData.spin=1;return g}
 if(ch==="E"){const e=T==="kosmos"?MDX.enK:MDX.en,m=inst(e[0],e[1],"walk");if(!m)return null;if(T!=="kosmos")m.traverse(o=>{if(o.isMesh){o.material=o.material.clone();o.material.color.offsetHSL(0,.12,.2)}});const g=new THREE.Group(),b=new THREE.Group();b.position.y=.45;m.position.y-=.45;b.add(m);g.add(b);g.userData.bob=1;return g}
 if(ch==="H"){const m=inst(MDX.hero[0],MDX.hero[1],"idle");if(!m)return null;const g=new THREE.Group();g.add(m);g.userData.ch=m;return g}
 if(ch==="Q"){const m=inst(MDX.npc[0],MDX.npc[1],"idle");if(!m)return null;const g=new THREE.Group();g.add(m);const bub=new THREE.Mesh(new THREE.SphereGeometry(.14,12,8),M(0xffffff,{emissive:0x666666}));bub.position.set(.34,1.2,0);const q=new THREE.Mesh(new THREE.BoxGeometry(.05,.13,.02),M(0x5f3dc4));q.position.set(.34,1.22,.13);g.add(bub,q);return g}
 return null}
function decor(w){const T=G.r.th in DEC?G.r.th:"les",L=DEC[T];need(L.map(x=>x[0]));
 const gnd=new THREE.Mesh(new THREE.CircleGeometry(N*1.7,48),M(GND[T],{roughness:1}));gnd.rotation.x=-Math.PI/2;gnd.position.y=-.42;gnd.receiveShadow=true;w.add(gnd);
 const r=(a,b)=>{const x=Math.sin(a*12.9898+b*78.233)*43758.5453;return x-Math.floor(x)};const cnt=Math.round(N*2.4);
 for(let i=0;i<cnt;i++){const [n,h,bw]=L[i%L.length],o=n==="rocket"?(MD["space-rocket_baseA"]?rocket():null):inst(n,h*(.85+r(i,2)*.3),null,bw);if(!o)continue;
  const a=i/cnt*Math.PI*2+r(i,1)*.2,R=N/2+1.1+r(i,3)*(N*.32);o.position.set(Math.cos(a)*R,-.4,Math.sin(a)*R);o.rotation.y=r(i,4)*6.28;w.add(o)}}
function mk(ch,th){const g=new THREE.Group();
 {const gm=mkM(ch);if(gm)return gm}
 if(ch==="#"){const b=new THREE.Mesh(new THREE.BoxGeometry(1,.62,1),M(th.wall));b.position.y=.31;b.castShadow=b.receiveShadow=true;const t=new THREE.Mesh(new THREE.BoxGeometry(1.02,.1,1.02),M(th.top));t.position.y=.66;g.add(b,t)}
 else if(ch==="c"){const m=new THREE.Mesh(new THREE.CylinderGeometry(.28,.28,.08,24),M(0xffc31a,{metalness:.6,roughness:.3,emissive:0x664400}));m.rotation.x=Math.PI/2;m.position.y=.5;m.castShadow=true;g.add(m);g.userData.spin=1}
 else if(ch==="k"){const r=new THREE.Mesh(new THREE.TorusGeometry(.16,.06,10,20),M(0xffd43b,{metalness:.7,roughness:.3}));r.position.set(-.18,.55,0);const s=new THREE.Mesh(new THREE.BoxGeometry(.4,.08,.08),M(0xffd43b,{metalness:.7,roughness:.3}));s.position.set(.12,.55,0);const t=new THREE.Mesh(new THREE.BoxGeometry(.08,.14,.08),M(0xffd43b));t.position.set(.26,.48,0);g.add(r,s,t);g.userData.spin=1}
 else if(ch==="D"){const d=new THREE.Mesh(new THREE.BoxGeometry(.9,1.05,.22),M(0xa0522d));d.position.y=.53;d.castShadow=true;const k=new THREE.Mesh(new THREE.SphereGeometry(.07,10,8),M(0xffd43b,{metalness:.8}));k.position.set(.28,.5,.13);const l=new THREE.Mesh(new THREE.BoxGeometry(.18,.22,.06),M(0x495057));l.position.set(0,.6,.13);g.add(d,k,l)}
 else if(ch==="^"){const p=new THREE.Mesh(new THREE.BoxGeometry(.9,.06,.9),M(0xc92a2a));p.position.y=.03;g.add(p);[[-.2,-.2],[.2,-.2],[-.2,.2],[.2,.2]].forEach(([x,z])=>{const c=new THREE.Mesh(new THREE.ConeGeometry(.12,.42,8),M(0xadb5bd,{metalness:.6,roughness:.3}));c.position.set(x,.27,z);c.castShadow=true;g.add(c)})}
 else if(ch==="E"){const b=new THREE.Mesh(new THREE.IcosahedronGeometry(.36,1),M(0x9c36b5,{flatShading:true}));b.position.y=.45;b.castShadow=true;g.add(b);[-.13,.13].forEach(x=>{const w=new THREE.Mesh(new THREE.SphereGeometry(.09,10,8),M(0xffffff));w.position.set(x,.55,.3);const p=new THREE.Mesh(new THREE.SphereGeometry(.045,8,6),M(0x111111));p.position.set(x,.55,.38);g.add(w,p)});g.userData.bob=1}
 else if(ch==="F"){const pole=new THREE.Mesh(new THREE.CylinderGeometry(.04,.04,1.3,8),M(0xdee2e6));pole.position.set(-.2,.65,0);const fl=new THREE.Mesh(new THREE.BoxGeometry(.5,.32,.03),M(0xe8590c,{emissive:0x551a00}));fl.position.set(.06,1.12,0);const ring=new THREE.Mesh(new THREE.TorusGeometry(.38,.05,8,28),M(0x51cf66,{emissive:0x1b5e20}));ring.rotation.x=-Math.PI/2;ring.position.y=.05;g.add(pole,fl,ring);g.userData.flag=fl}
 else if(ch==="T"){const r=new THREE.Mesh(new THREE.TorusGeometry(.34,.07,10,28),M(0x22b8cf,{emissive:0x0b7285}));r.rotation.x=-Math.PI/2;r.position.y=.08;const d=new THREE.Mesh(new THREE.CylinderGeometry(.28,.28,.04,24),M(0x99e9f2,{emissive:0x15aabf,transparent:true,opacity:.75}));d.position.y=.06;
  const c=new THREE.Mesh(new THREE.TorusKnotGeometry(.12,.035,48,8),M(0x66d9e8,{emissive:0x1098ad}));c.position.y=.5;g.add(r,d,c);g.userData.spin=1}
 else if(ch==="Q"){const b=new THREE.Mesh(new THREE.ConeGeometry(.3,.7,16),M(0x2b8a3e));b.position.y=.35;b.castShadow=true;const h=new THREE.Mesh(new THREE.SphereGeometry(.17,14,10),M(0xffd8a8));h.position.y=.8;const hat=new THREE.Mesh(new THREE.ConeGeometry(.2,.4,14),M(0x5f3dc4));hat.position.y=1.05;
  const bub=new THREE.Mesh(new THREE.SphereGeometry(.13,12,8),M(0xffffff,{emissive:0x666666}));bub.position.set(.32,1.25,0);const q=new THREE.Mesh(new THREE.BoxGeometry(.05,.12,.02),M(0x5f3dc4));q.position.set(.32,1.27,.12);g.add(b,h,hat,bub,q);g.userData.bob=1}
 else if(ch==="H"){const b=new THREE.Mesh(new THREE.CapsuleGeometry(.22,.32,6,14),M(0xff922b));b.position.y=.45;b.castShadow=true;const h=new THREE.Mesh(new THREE.SphereGeometry(.2,16,12),M(0xffd8a8));h.position.y=.88;h.castShadow=true;g.add(b,h);
  [-.08,.08].forEach(x=>{const e=new THREE.Mesh(new THREE.SphereGeometry(.035,8,6),M(0x111111));e.position.set(x,.92,.17);g.add(e)});const cap=new THREE.Mesh(new THREE.ConeGeometry(.2,.18,14),M(0x4263eb));cap.position.y=1.06;g.add(cap)}
 return g}
function clear(g){while(g.children.length){const c=g.children.pop();c.traverse&&c.traverse(o=>{o.geometry&&!o.userData.sh&&o.geometry.dispose()})}}
function build3d(){if(!R3)return;const th=THEMES[G.r.th]||THEMES.les,w=R3.world;clear(w);R3.dyn={};R3.en=[];R3.hero=null;R3.mx=[];need([MDX.hero[0],MDX.npc[0],MDX.coin[0],G.r.th==="kosmos"?MDX.enK[0]:MDX.en[0]]);decor(w);R3.sc.background=new THREE.Color(th.sky);
 for(let i=0;i<NN();i++){const [x,z]=W2(i),t=new THREE.Mesh(new THREE.BoxGeometry(1,.1,1),M(((i%N)+((i/N)|0))%2?th.f1:th.f2));t.position.set(x,-.05,z);t.receiveShadow=true;w.add(t)}
 const base=new THREE.Mesh(new THREE.BoxGeometry(N+.6,.3,N+.6),M(th.wall));base.position.y=-.25;w.add(base);
 const view=P?P.m:G.m;
 view.forEach((ch,i)=>{if(ch==="."||(P&&(ch==="H"||ch==="E")))return;const o=mk(ch,th),[x,z]=W2(i);o.position.set(x,0,z);
  if(ch==="D"){const l=i%N>0&&view[i-1]==="#",r=i%N<N-1&&view[i+1]==="#";if(!(l||r))o.rotation.y=Math.PI/2}
  w.add(o);if(ch!=="#")R3.dyn[i]=o});
 if(P){R3.hero=mk("H",th);const [x,z]=W2(P.h);R3.hero.position.set(x,0,z);w.add(R3.hero);P.en.forEach(e=>{const o=mk("E",th),[ex,ez]=W2(e.i);o.position.set(ex,0,ez);w.add(o);R3.en.push(o)})}}
function fx(kind,i){if(!R3)return;if(i!=null&&R3.dyn[i]&&(kind==="coin"||kind==="key"||kind==="door")){const o=R3.dyn[i];delete R3.dyn[i];R3.fx.push({o,t:0,k:kind})}
 if(kind==="win"){for(let n=0;n<40;n++){const c=new THREE.Mesh(new THREE.BoxGeometry(.1,.1,.02),M([0xff6b6b,0xffd43b,0x51cf66,0x4dabf7,0xcc5de8][n%5]));c.position.copy(R3.hero?R3.hero.position:new THREE.Vector3());c.position.y=1;c.userData.v=new THREE.Vector3((Math.random()-.5)*4,3+Math.random()*3,(Math.random()-.5)*4);R3.world.add(c);R3.fx.push({o:c,t:0,k:"conf"})}}
 if(kind==="bump"&&R3.hero)R3.hero.userData.bump=.15}
function resize(){if(!R3)return;const cv=$("#cv"),w=cv.clientWidth,h=cv.clientHeight;if(!w||!h)return;if(cv.width!==Math.round(w*R3.r.getPixelRatio())||cv.height!==Math.round(h*R3.r.getPixelRatio())){R3.r.setSize(w,h,false)}R3.cam.aspect=w/h;R3.cam.updateProjectionMatrix()}
let lastT=0;
function loop(t){requestAnimationFrame(loop);if(!R3)return;const dt=Math.min(.05,(t-lastT)/1000||0);lastT=t;R3.t+=dt;resize();
 camA+=(camT-camA)*(1-Math.exp(-dt*6));const asp=R3.cam.aspect,dist=(asp<.85?17.5:asp<1.15?15:13.2)*N/10;
 R3.cam.position.set(Math.sin(camA)*dist*.62,dist*.92,Math.cos(camA)*dist*.62);R3.cam.lookAt(0,-.3,0);
 if(R3.mx&&!RMo)R3.mx.forEach(m=>m.update(dt));
 if(P&&R3.hero&&R3.hero.userData.ch){const c=R3.hero.userData.ch,A=c.userData.A,want=A&&(P.run&&!P.end?A.walk:A.idle);if(want&&want!==c.userData.cur){want.reset().fadeIn(.15).play();c.userData.cur&&c.userData.cur.fadeOut(.15);c.userData.cur=want}}
 Object.values(R3.dyn).forEach(o=>{if(o.userData.spin)o.rotation.y+=dt*2.2;if(o.userData.flag)o.userData.flag.rotation.y=Math.sin(R3.t*3)*.25});
 if(P&&R3.hero){const [x,z]=W2(P.h);tmp.set(x,0,z);if(P.tp){R3.hero.position.copy(tmp);P.tp=0}R3.hero.position.lerp(tmp,1-Math.exp(-dt*18));R3.hero.rotation.y+=(P.dir-R3.hero.rotation.y)*(1-Math.exp(-dt*14));
  const b=R3.hero.userData.bump||0;R3.hero.position.y=b>0?Math.sin(b/.15*Math.PI)*.15:Math.abs(Math.sin(R3.t*8))*.03*(P.run?1:0);if(b>0)R3.hero.userData.bump=b-dt;
  R3.hero.visible=performance.now()>P.inv||Math.floor(R3.t*12)%2===0;
  P.en.forEach((e,k)=>{const o=R3.en[k];if(!o)return;const [ex,ez]=W2(e.i);tmp.set(ex,0,ez);o.position.lerp(tmp,1-Math.exp(-dt*10));o.children[0].position.y=.45+Math.sin(R3.t*5+k)*.06})}
 R3.fx=R3.fx.filter(f=>{f.t+=dt;const o=f.o;if(f.k==="conf"){o.userData.v.y-=9*dt;o.position.addScaledVector(o.userData.v,dt);o.rotation.x+=dt*8;if(f.t>1.6){R3.world.remove(o);return false}return true}
  o.position.y+=dt*2.5;o.scale.multiplyScalar(f.k==="door"?.9:1.03);if(f.t>.45){R3.world.remove(o);return false}return true});
 R3.r.render(R3.sc,R3.cam)}
$("#camB").onclick=e=>{const b=e.target.closest("[data-r]");if(b)camT+=Math.PI/2*+b.dataset.r};
/* клік по 3D-полю в редакторі ставить об'єкт */
{const ray=new THREE.Raycaster(),pl=new THREE.Plane(new THREE.Vector3(0,1,0),0),hit=new THREE.Vector3(),v=new THREE.Vector2();let down=false;
 const cell=e=>{const r=$("#cv").getBoundingClientRect();v.set(((e.clientX-r.left)/r.width)*2-1,-((e.clientY-r.top)/r.height)*2+1);ray.setFromCamera(v,R3.cam);if(!ray.ray.intersectPlane(pl,hit))return-1;const x=Math.round(hit.x+(N-1)/2),z=Math.round(hit.z+(N-1)/2);return x<0||z<0||x>=N||z>=N?-1:IDX(x,z)};
 $("#cv").addEventListener("pointerdown",e=>{if(!R3||mode!=="edit"||friend)return;const i=cell(e);if(i<0)return;down=true;snap();if(put(i,tool))changed();else hist.pop()});
 $("#cv").addEventListener("pointermove",e=>{if(!down||!R3||mode!=="edit"||"H F".indexOf(tool)>=0)return;const i=cell(e);if(i>=0&&put(i,tool))changed()});
 addEventListener("pointerup",()=>{down=false})}
function snapshot(){if(R3){R3.r.render(R3.sc,R3.cam);try{return $("#cv").toDataURL("image/jpeg",.85)}catch(e){}}
 const c=document.createElement("canvas");c.width=c.height=400;const x=c.getContext("2d"),th=THEMES[G.r.th]||THEMES.les,hex=n=>"#"+n.toString(16).padStart(6,"0");x.fillStyle=hex(th.sky);x.fillRect(0,0,400,400);
 const cs=400/N;x.font=Math.round(cs*.8)+"px serif";x.textAlign="center";x.textBaseline="middle";G.m.forEach((ch,i)=>{const px=(i%N)*cs,py=((i/N)|0)*cs;x.fillStyle=ch==="#"?hex(th.wall):((i%N+((i/N)|0))%2?hex(th.f1):hex(th.f2));x.fillRect(px,py,cs,cs);if(ch!=="."&&ch!=="#")x.fillText(EM[ch],px+cs/2,py+cs*.55)});return c.toDataURL("image/jpeg",.85)}

/* ---------- старт сторінки ---------- */
async function boot(){drawTools();try{if(window.top!==window)document.body.classList.add("emb")}catch(e){document.body.classList.add("emb")}
 const ok3=init3d();if(!ok3){$("#vw").classList.add("no3d");$("#vw").insertAdjacentHTML("afterbegin",'<p class="no3m">3D на цьому пристрої недоступне — гра йде на 2D-полі редактора. Керування те саме: стрілки, WASD або кнопки.</p>');$("#camB").hidden=true}
 const hm=location.hash.match(/[#&]g=([A-Za-z0-9_-]+)/),vw=Q.get("view");
 if(hm){try{G=norm(b64d(hm[1]));friend={src:"link"}}catch(e){toast("Посилання на гру пошкоджене")}}
 else if(vw){friend={src:"gal"};G=fromTpl("empty");await galLoad(vw)}
 if(!G){const d=ls.get("hra-draft",null);G=d?norm(d):fromTpl("maze")}
 syncUI();changed(true);drawMine();hud();
 if(friend){$("#fr").hidden=false;$("#fr").innerHTML=`<h2>🎮 ${esc(G.n)}</h2><p>${genre(G)} · гра від друга. Пройди її, а потім зроби свою версію.</p><div class="row"><button class="btn" id="frP" type="button">▶ Грати</button><button class="btn" id="frR" type="button">🛠 Ремікс</button></div>`;
  $("#frP").onclick=start;$("#frR").onclick=remix;document.body.classList.add("fm");$("#pRu").hidden=$("#pCh").hidden=$("#pSh").hidden=true;$("#steps").hidden=true;start()}
 if(ok3)requestAnimationFrame(loop);
 const gi=()=>{if(window.GL){glInit()}else setTimeout(gi,300)};if(!friend)gi()}
async function galLoad(id){const okL=await new Promise(r=>{let n=0;const t=setInterval(()=>{if(window.LIVE){clearInterval(t);r(true)}else if(++n>80){clearInterval(t);r(false)}},100)});
 try{if(!okL)throw 0;const q=id.startsWith("q:"),k=q?id.slice(2):id;const rec=await LIVE.api(q?"gal/q/"+k:"gal/d/"+k);const d=JSON.parse(rec.data);G=norm(b64d(d.c));
  if(!q){const meta=await LIVE.api("gal/p/"+k).catch(()=>null);if(meta&&meta.t)G.n=clean(meta.t)||G.n}}catch(e){toast("Гру з галереї не знайдено 😢")}}
window.HRA={answer:o=>answer(o),get G(){return G},get P(){return P},get mode(){return mode},code:()=>code(G),check:()=>check(G),start,run,stop,step,load(c){G=norm(b64d(c));friend=null;stop();syncUI();changed()},put(i,t){snap();const r=put(i,t);if(r)changed();return r},screenOf:()=>R3&&R3.r,remix};
boot();

/* ---------- 🔎 Інспектор змінних + «передбач, потім перевір» (перша хвиля механік GameGene, тест) ----------
   Клік по об'єкту показує його змінні (як у програмі: назва = значення). Для ворога можна передбачити,
   де він буде через 3 такти, і перевірити — симуляція повторює правила гри. Нічого не змінює в самій грі. */
/* картка інспектора — власне вікно поверх сторінки: поле редагується нижче за ігрову сцену, тож #ov там не видно */
function imsg(html){let o=$("#iov");if(!o){o=document.createElement("div");o.id="iov";o.className="ov";o.setAttribute("role","dialog");o.setAttribute("aria-modal","true");o.style.cssText="position:fixed;z-index:60";o.innerHTML='<div id="iovB"></div>';o.addEventListener("click",e=>{if(e.target===o)iclose()});document.body.appendChild(o)}$("#iovB").innerHTML=html;o.hidden=false;const b=o.querySelector("button");b&&b.focus()}
function iclose(){const o=$("#iov");if(o)o.hidden=true}
addEventListener("keydown",e=>{if(e.key==="Escape")iclose()});
let insp=false,predE=null;
const ruleLbl=id=>{const R=RULES.find(x=>x.id===id);if(!R)return"";const o=R.opts.find(x=>String(x[0])===String(G.r[id]));return o?o[1]:String(G.r[id])};
const xy=i=>`(${i%N+1}; ${((i/N)|0)+1})`;
function varsOf(i){const c=G.m[i],V=[];
 if(c==="E")V.push(["рух",`"${ruleLbl("emove")}"`],["крок","1 клітинка за такт"],["напрям",G.r.emove==="v"?"вниз (+1)":G.r.emove==="chase"?"до героя":"вправо (+1)"],["позиція",xy(i)],["при_дотику",`"${ruleLbl("enemy")}"`]);
 else if(c==="H")V.push(["життя",G.r.lives],["очки",0],["ключі",0],["старт",xy(i)]);
 else if(c==="c")V.push(["цінність",`"${ruleLbl("coin")}"`],["позиція",xy(i)]);
 else if(c==="^")V.push(["при_наступанні",`"${ruleLbl("spike")}"`],["позиція",xy(i)]);
 else if(c==="D")V.push(["потрібно_ключів",1],["відчинені","ні"],["позиція",xy(i)]);
 else if(c==="k")V.push(["відчиняє","1 двері 🚪"],["позиція",xy(i)]);
 else if(c==="T"){const o=tOther(G.m,i);V.push(["пара",o>=0?xy(o):"немає — постав другий 🌀"],["позиція",xy(i)])}
 else if(c==="F")V.push(["умова_перемоги",`"${ruleLbl("win")}"`],["позиція",xy(i)]);
 else if(c==="Q")V.push(["питання №",qIdx(G,i)+1],["позиція",xy(i)]);
 else if(c==="#")V.push(["прохідна","ні"],["позиція",xy(i)]);
 return V}
function simEnemy(i0,steps){const m=G.m,h=m.indexOf("H"),ok=j=>m[j]!=="#"&&m[j]!=="D"&&m[j]!=="Q";let i=i0,d=1;const mv=G.r.emove;
 for(let s=0;s<steps;s++){const x=i%N,y=(i/N)|0;
  if(mv==="chase"){if(h<0)break;const prev=new Array(N*N).fill(-1);prev[i]=i;const q=[i];while(q.length){const a=q.shift();if(a===h)break;const ax=a%N,ay=(a/N)|0;for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){const nx=ax+dx,ny=ay+dy;if(nx<0||ny<0||nx>=N||ny>=N)continue;const j=IDX(nx,ny);if(prev[j]>=0||!ok(j))continue;prev[j]=a;q.push(j)}}
   if(prev[h]<0)break;let k=h;while(prev[k]!==i)k=prev[k];i=k;continue}
  const [dx,dy]=mv==="h"?[d,0]:[0,d];let tx=x+dx,ty=y+dy;
  if(tx<0||ty<0||tx>=N||ty>=N||!ok(IDX(tx,ty))){d=-d;tx=x-dx;ty=y-dy;if(tx<0||ty<0||tx>=N||ty>=N||!ok(IDX(tx,ty)))continue}
  i=IDX(tx,ty)}
 return i}
function inspCard(i){const c=G.m[i];const V=varsOf(i);
 if(!V.length){imsg(`<h3>🔎 Порожня клітинка ${xy(i)}</h3><p>Тут немає об'єкта — і змінних теж. Натисни на героя, ворога чи монету.</p><button class="btn go" type="button" id="iOk">Зрозуміло</button>`);$("#iOk").onclick=()=>iclose();return}
 imsg(`<h3>${EM[c]} ${NAME[c]}: змінні</h3><pre class="vars" style="text-align:left;font:600 14.5px 'JetBrains Mono',monospace;background:var(--bg);border:1px solid var(--line);border-radius:12px;padding:10px;white-space:pre-wrap;margin:8px 0">${V.map(([k,v])=>`${esc(k)} = ${esc(v)}`).join("\n")}</pre>
  <p style="font-size:14px">Значення в лапках беруться з правил «КОЛИ → ТО». Зміни правило — і змінна теж зміниться.</p>
  <div class="row" style="justify-content:center;gap:8px;flex-wrap:wrap">${c==="E"?`<button class="btn" type="button" id="iPr">🔮 Передбач: де він буде через 3 такти?</button>`:""}<button class="btn go" type="button" id="iOk">Зрозуміло</button></div>`);
 $("#iOk").onclick=()=>iclose();
 if(c==="E")$("#iPr").onclick=()=>{iclose();predE=i;toast("🔮 Натисни клітинку, де, на твою думку, буде ворог через 3 такти")}}
function inspCheck(pick){const i0=predE;predE=null;const real=simEnemy(i0,3),ok=real===pick;
 const cells=$("#grid").children;if(cells[real]){cells[real].style.outline="3px solid #2f9e44";setTimeout(()=>cells[real].style.outline="",2600)}
 imsg(`<h3>${ok?"✅ Влучно!":"🤔 Не зовсім"}</h3><p>${ok?`Ворог справді буде в ${xy(real)}. Ти виконав правила в голові — як програміст.`:`Ти обрав ${xy(pick)}, а ворог буде в ${xy(real)} (зелена рамка). Подивись на змінні «рух» і «напрям»: дійшовши до стіни, ворог розвертається.`}</p><button class="btn go" type="button" id="iOk">${ok?"Супер":"Спробую ще"}</button>`);$("#iOk").onclick=()=>iclose()}
{const tb=document.createElement("button");tb.type="button";tb.className="btn";tb.id="bInsp";tb.setAttribute("aria-pressed","false");tb.textContent="🔎 Змінні об'єктів";tb.title="Натисни на об'єкт на полі — побачиш його змінні";tb.style.marginTop="8px";
 const tl=$("#tools");tl&&tl.after(tb);
 tb.onclick=()=>{insp=!insp;predE=null;tb.setAttribute("aria-pressed",String(insp));tb.textContent=insp?"🔎 Інспектор увімкнено — натисни на об'єкт":"🔎 Змінні об'єктів";$("#grid").classList.toggle("insp",insp)};
 $("#grid").addEventListener("pointerdown",e=>{if(!insp||mode!=="edit")return;const b=e.target.closest(".cell");if(!b)return;e.preventDefault();e.stopImmediatePropagation();const i=+b.dataset.i;if(predE!=null)inspCheck(i);else inspCard(i)},true);}
