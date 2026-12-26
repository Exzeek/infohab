/* 👥 Спільне місто класу. Росте від суми зроблених робіт, а не від окремих учнів: імен і оцінок у ньому немає.
   Рахує комп'ютер учителя зі свого 📒 Журналу (localStorage «pult-jrnl», пише Пульт). Нових даних у базі не потрібно:
   готовий рядок із самих чисел іде учням у meta уроку (поле mk, писати його може лише вчитель) або посиланням /misto/#klas=…
   Рядок: 1~клас міста~назва (6-А)~учнів~усього робіт~частини~золото~місії~скільки до нової частини~скільки учнів будували. */
import{MIS}from"./misii.js";
const SHARE=.6,G=(k,v)=>{try{if(v===undefined)return JSON.parse(localStorage.getItem(k)||"null");localStorage.setItem(k,JSON.stringify(v))}catch(e){return null}};
/* назва класу з поля «Назва уроку»: «6-А», «6а, повторення», «Повторення: 6 А» → «6-А»; решта тексту відкидається */
export function clsOf(s){const q=/(?:^|[^\dа-яґєії])(\d{1,2})(?:\s*[-–—]?\s*([а-яґєії])(?![а-яґєії'’]))?(?!\d)/i.exec(String(s||"").trim());return q&&+q[1]>0&&+q[1]<12?+q[1]+(q[2]?"-"+q[2].toUpperCase():""):""}
export const nm=n=>String(n||"").toLowerCase().replace(/[’ʼ`‘]/g,"'").replace(/\./g," ").replace(/\s+/g," ").trim();
/* адреса завдання без домену, позначок повтору й коду уроку */
export function nu(u){try{const x=new URL(u,"https://urokinfo.com.ua"),s=x.searchParams.get("set"),k=/^\/(ferma|fortetsia|rybalka|kosmos)\//.test(x.pathname);return x.pathname.replace(/index\.html$/,"").replace(/\/?$/,x.pathname.endsWith(".html")&&!/index\.html$/.test(x.pathname)?"":"/")+(s&&!k?"?set="+s:"")}catch(e){return""}}
/* D — дані site/shliakh/<клас>.json. Адреса чи назва завдання → що воно дає місту */
function index(D){const U={},T=[];D.b.forEach((b,i)=>{b.les.forEach((l,j)=>{const q={b:i,l:l.c};(l.i||[]).forEach(x=>U["/a/"+x+"/"]=q);U["/"+l.c+"/"]=q;T.push([l.t.toLowerCase(),q]);/* практика чи гра теми теж рухає місто: тема рахується учневі один раз */["g","e"].forEach(y=>{const p=l[y];if(p)[nu(p[2]),p[4]&&"/"+p[4]+"/"].forEach(a=>{if(a&&!U[a])U[a]=q})})});const m=MIS[D.k][i],p=b.les[m.j]&&b.les[m.j][m.y];if(p){const q={b:i,m:1,l:b.les[m.j].c};U[nu(p[2])]=q;if(p[4])U["/"+p[4]+"/"]=q}U["/"+b.pc+"/"]={b:i,p:1};if(b.pu)U[nu(b.pu)]={b:i,p:1}});T.sort((a,b)=>b[0].length-a[0].length);
 return{u:x=>U[nu(x)]||null,t:x=>{x=String(x||"").replace(/^🔁 /,"").toLowerCase();const q=T.find(([t])=>x===t||x.indexOf(t+" — ")===0);return q?q[1]:null}}}
/* усі класи з журналу: [{c:"6-А", n: уроків, t: останній}] */
export function classes(J){const o={};Object.values((J&&J.L)||{}).forEach(l=>{const c=clsOf(l.lbl);if(!c)return;const q=o[c]=o[c]||{c,n:0,t:0};q.n++;q.t=Math.max(q.t,l.t||0)});return Object.values(o).sort((a,b)=>b.t-a.t)}
export function count(J,cls,D){const I=index(D),N=D.b.length,W=D.b.map(()=>new Set()),H=D.b.map(()=>new Set()),PR=D.b.map(()=>new Set()),MS=D.b.map(()=>new Set()),SM=new Set();let size=0;
 Object.values((J&&J.L)||{}).forEach(l=>{if(clsOf(l.lbl)!==cls)return;const S=Object.values(l.st||{});let used=0;const put=(q,n,x)=>{if(!q||!n)return;used=1;SM.add(n+"|"+x);if(q.m)MS[q.b].add(n);if(q.p)PR[q.b].add(n);else{W[q.b].add(n+"|"+q.l);H[q.b].add(n)}};
  S.forEach(s=>{const n=nm(s.n);if(l.u)(s.d||[]).forEach(i=>put(I.u(l.u[i]),n,nu(l.u[i])));else if(s.p>=70||s.g>=7)(l.tasks||[]).forEach(t=>put(I.t(t),n,t))});if(used||(l.u||[]).some(u=>I.u(u)))size=Math.max(size,S.length)});
 const hi=G("mk-hi")||{},hk=D.k+"|"+cls,o=hi[hk]||[];if(!size)return null;
 const p=[],left=[];W.forEach((w,i)=>{const need=Math.max(1,Math.ceil(D.b[i].les.length*size*SHARE)),n=w.size;let q=n?Math.max(1,Math.min(8,Math.floor(8*n/need))):0;q=Math.max(q,Math.min(8,o[i]||0));p.push(q);left.push(q>7?0:Math.max(1,Math.ceil((q+1)*need/8)-n))});
 hi[hk]=p;G("mk-hi",hi);const half=Math.max(1,Math.ceil(size/2)),th=Math.max(1,Math.ceil(size/3));
 return{k:D.k,c:cls,size,sum:SM.size,p,g:p.map((q,i)=>q===8&&PR[i].size>=half?1:0),m:MS.map(s=>s.size>=th?1:0),left,who:H.map(s=>s.size),N}}
export const pack=o=>["1",o.k,o.c,o.size,o.sum,o.p.join(""),o.g.join(""),o.m.join(""),o.left.join("."),o.who.join(".")].join("~");
/* чужий рядок: лише числа й назва класу потрібної форми, решту не приймаємо */
export function unpack(s,N){const a=String(s||"").split("~");if(a.length!==10||a[0]!=="1"||!/^[5-9]$/.test(a[1])||!/^(\d{1,2}(-[А-ЯҐЄІЇ])?)$/.test(a[2])||!/^\d{1,3}$/.test(a[3])||!/^\d{1,6}$/.test(a[4]))return null;
 const D=x=>[...x].map(Number),L=x=>x.split(".").map(Number),n=a[5].length;if(!/^[0-8]{5,6}$/.test(a[5])||!/^[01]+$/.test(a[6]+a[7])||a[6].length!==n||a[7].length!==n||!/^[\d.]{1,60}$/.test(a[8]+a[9])||N&&N!==n)return null;
 const o={k:+a[1],c:a[2],size:+a[3],sum:+a[4],p:D(a[5]),g:D(a[6]),m:D(a[7]),left:L(a[8]),who:L(a[9])};return o.left.length===n&&o.who.length===n&&!o.left.concat(o.who).some(isNaN)?o:null}
export const href=s=>"/misto/"+(s.split("~")[1]==="6"?"":s.split("~")[1]+"/")+"#klas="+encodeURIComponent(s);
/* місто класу cls з журналу цього комп'ютера: {o, s: рядок} або null */
const DC={};export async function fromJournal(cls){const k=parseInt(cls,10);if(!(k>4&&k<10))return null;DC[k]=DC[k]||fetch("/site/shliakh/"+k+".json").then(r=>{if(!r.ok)throw 0;return r.json()}).catch(()=>{DC[k]=null;throw 0});const D=await DC[k];D.k=k;const o=count(G("pult-jrnl"),cls,D);return o?{o,s:pack(o),b:D.b}:null}
const cnt=(n,a,b,c)=>n+"\u00a0"+(n%10===1&&n%100!==11?a:n%10>=2&&n%10<=4&&(n%100<12||n%100>14)?b:c);export const works=n=>cnt(n,"роботу","роботи","робіт"),people=n=>cnt(n,"учень","учні","учнів"),need=n=>cnt(n,"робота","роботи","робіт");
/* картка для вчителя (Пульт і Журнал) */
export function card(R,url){const{o,b}=R,E=x=>String(x).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[c]);let i=-1;o.left.forEach((n,j)=>{if(n&&(i<0||n<o.left[i]))i=j});
 return`<div class="row" style="justify-content:space-between"><b>🏰 Місто класу ${E(o.c)}</b><small class="mut">росте від суми робіт, без імен і оцінок · ✨ місію району зроблено</small></div><p style="margin:8px 0">Разом клас зробив <b>${works(o.sum)}</b>.${i<0?" Усі споруди збудовано!":` До нової частини «${E(b[i].n)}» ще ${need(o.left[i])}.`}</p><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:8px;margin:0 0 10px">${b.map((q,j)=>`<div style="border:1px solid var(--line,#e3e6ee);border-radius:12px;padding:8px 10px;font-weight:700;font-size:15px">${q.e} ${E(q.n)}${o.g[j]?" ⭐":""}${o.m[j]?" ✨":""}<span role="img" aria-label="Збудовано ${o.p[j]} з 8" style="display:flex;gap:3px;margin-top:6px">${[0,1,2,3,4,5,6,7].map(x=>`<i style="flex:1;height:8px;border-radius:3px;background:${x<o.p[j]?"#2b8a3e":"#8d93a355"}"></i>`).join("")}</span></div>`).join("")}</div><div class="row"><a class="btn p" href="${E(url)}" target="_blank" rel="noopener" data-mk-show>🖥 Показати на екрані</a><button type="button" data-mk-copy>🔗 Посилання для учнів</button></div>`}
export function bind(el,url){const b=el.querySelector("[data-mk-copy]");if(b)b.onclick=async()=>{const u=location.origin+url;try{await navigator.clipboard.writeText(u);b.textContent="✓ Скопійовано"}catch(e){prompt("Посилання на місто класу:",u)}setTimeout(()=>b.textContent="🔗 Посилання для учнів",2500)}}
