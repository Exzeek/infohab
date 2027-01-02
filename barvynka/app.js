/* Барвинка · інтерфейс: аркуш із шарами, жести планшета, інструменти, бібліотека, роботи, таймлапс. */
(function(){
"use strict";
const C=window.BVCore,BP=window.BVPages,$=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
let W=1440,H=1080;const RM=matchMedia("(prefers-reduced-motion: reduce)").matches;
const EV=(k,d)=>{try{dispatchEvent(new CustomEvent("bv:ev",{detail:Object.assign({},d||{},{ev:k})}))}catch(e){}};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[c]);

/* ---------- шари ---------- */
const wrap=$("#wrap"),stage=$("#stage"),cv={};
["cPaint","cStroke","cHint","cLine","cStick","cGuide"].forEach(id=>{const c=$("#"+id);c.width=W;c.height=H;cv[id]=c});
stage.style.width=W+"px";stage.style.height=H+"px";
/* чіткий шар ліній: оригінал у високій роздільності поверх робочих ліній */
const cHi=document.createElement("canvas");cHi.id="cHi";cHi.hidden=true;cHi.setAttribute("aria-hidden","true");cv.cLine.after(cHi);const xHi=cHi.getContext("2d");let hiOn=false;
/* векторний контур: браузер малює SVG у точній роздільності екрана за будь-якого зуму; multiply прибирає білий */
const vHi=document.createElement("img");vHi.id="vHi";vHi.alt="";vHi.hidden=true;vHi.setAttribute("aria-hidden","true");vHi.draggable=false;vHi.style.cssText="position:absolute;pointer-events:none;mix-blend-mode:multiply;max-width:none;user-select:none";cHi.after(vHi);
const xP=cv.cPaint.getContext("2d",{willReadFrequently:true}),xS=cv.cStroke.getContext("2d"),xH=cv.cHint.getContext("2d"),
      xL=cv.cLine.getContext("2d",{willReadFrequently:true}),xK=cv.cStick.getContext("2d"),xG=cv.cGuide.getContext("2d");
const mk=(w,h)=>{const c=document.createElement("canvas");c.width=w;c.height=h;return c};
const maskC=mk(W,H),xM=maskC.getContext("2d");
function setSheet(w,h){if(w===W&&h===H)return;W=w;H=h;["cPaint","cStroke","cHint","cLine","cStick","cGuide"].forEach(id=>{cv[id].width=W;cv[id].height=H});
  maskC.width=W;maskC.height=H;maskKey="";stage.style.width=W+"px";stage.style.height=H+"px";drawGuide()}
function sheetFor(iw,ih){const a=iw/ih;return a<.9?[1200,Math.min(1760,Math.round(1200/a))]:[1440,1080]}
function hiOff(){if(!hiOn)return;hiOn=false;cHi.hidden=true;cHi.style.visibility="";vHi.hidden=true;cv.cLine.style.visibility=""}
function buildHi(img,k,margin){const w=Math.round(W*k),h=Math.round(H*k);cHi.width=w;cHi.height=h;xHi.fillStyle="#fff";xHi.fillRect(0,0,w,h);drawContain(xHi,img,w,h,margin);
  const im=xHi.getImageData(0,0,w,h),d=im.data;for(let i=0;i<d.length;i+=4){const v=d[i]*.299+d[i+1]*.587+d[i+2]*.114;d[i+3]=v<60?255:v>235?0:Math.round((235-v)/175*255);d[i]=20;d[i+1]=22;d[i+2]=30}
  xHi.putImageData(im,0,0);hiOn=true;cHi.hidden=false;cv.cLine.style.visibility="hidden";
  const vec=/^data:image\/svg/.test(img.src||"");vHi.hidden=!vec;cHi.style.visibility=vec?"hidden":"";
  if(vec){const iw=img.naturalWidth||img.width,ih=img.naturalHeight||img.height,sc=Math.min(W/iw,H/ih)*(margin||1),tw=iw*sc,th=ih*sc;
    Object.assign(vHi.style,{left:(W-tw)/2+"px",top:(H-th)/2+"px",width:tw+"px",height:th+"px"});vHi.src=img.src}}

/* ---------- налаштування ---------- */
const S=Object.assign({shape:"circle",tsize:72,tool:"fill",paint:"flat",brush:"marker",color:"#e03131",lcol:"#14161e",sizes:{brush:26,line:8,eraser:44},clip:true,sym:"0",pressure:true,penOnly:false,gap:2,eraseWhat:"paint",cat:"all",lv:0,recent:[],snd:true,mus:false},
  (()=>{try{return JSON.parse(localStorage.getItem("bv-set")||"{}")}catch(e){return{}}})());
const saveSet=()=>{try{localStorage.setItem("bv-set",JSON.stringify(S))}catch(e){}};
/* ?cat=holiday — посилання зі сторінки «Святкові розмальовки» відкриває одразу цю категорію */
{const c=new URLSearchParams(location.search).get("cat");if(c&&BP.CATS.some(x=>x[0]===c)){S.cat=c;S.lv=0}}
try{const t=localStorage.getItem("bv-theme");if(t)document.documentElement.dataset.theme=t}catch(e){}

const PAL=[["#e03131","червоний"],["#ff6b6b","світло-червоний"],["#ffa8a8","рожевий"],["#d6336c","малиновий"],["#f06595","яскраво-рожевий"],["#faa2c1","ніжно-рожевий"],["#ae3ec9","бузковий"],["#cc5de8","світло-бузковий"],
 ["#7048e8","фіолетовий"],["#9775fa","лавандовий"],["#4263eb","синій"],["#1c7ed6","блакитно-синій"],["#4dabf7","блакитний"],["#a5d8ff","небесний"],["#0c8599","бірюзовий"],["#66d9e8","м'ятно-блакитний"],
 ["#2b8a3e","темно-зелений"],["#40c057","зелений"],["#8ce99a","світло-зелений"],["#94d82d","салатовий"],["#f59f00","гарбузовий"],["#fcc419","жовтий"],["#ffec99","лимонний"],["#f76707","помаранчевий"],
 ["#ff922b","мандариновий"],["#ffc078","персиковий"],["#8d5524","коричневий"],["#b07040","горіховий"],["#e0ac69","пісочний"],["#f1c27d","бежевий"],["#ffe0bd","тілесний"],["#5c3d2e","шоколадний"],
 ["#343a40","графітовий"],["#868e96","сірий"],["#ced4da","світло-сірий"],["#ffffff","білий"],["#1b1e28","чорний"],["#c9a227","золотий"],["#adb5bd","срібний"],["#e8d5b7","кремовий"]];
const CNAME=Object.fromEntries(PAL);
const BUCKET="<svg viewBox=\"0 0 24 24\" style=\"width:1.25em;height:1.25em;vertical-align:-.25em\" aria-hidden=\"true\"><path d=\"M4.5 10.5l6-6 7.5 7.5-6 6a2.1 2.1 0 0 1-3 0l-4.5-4.5a2.1 2.1 0 0 1 0-3z\" fill=\"#ffd43b\" stroke=\"#5b3cc4\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/><path d=\"M4 11h14\" stroke=\"#5b3cc4\" stroke-width=\"1.6\"/><path d=\"M19.5 14c1.6 2.1 2.2 3.2 2.2 4.2a2.2 2.2 0 0 1-4.4 0c0-1 .6-2.1 2.2-4.2z\" fill=\"#4dabf7\"/></svg>";
const TOOLS=[["fill",BUCKET,"Заливка","F"],["brush","🖌️","Пензель","B"],["line","✒️","Контур","L"],["eraser","🧽","Гумка","E"],["picker","💧","Піпетка","I"],["shape","🔷","Фігури","G"],["text","🔤","Текст","T"],["sticker","⭐","Наліпки","S"],["hand","✋","Рука","H"]];
const BRUSHES=[["marker","Фломастер",1],["pencil","Олівець",.95],["water","Акварель",.9],["chalk","Пастель",1],["glitter","Блискітки",1],["rainbow","Веселка",1],["spray","Розпилювач",1],["stars","Зірковий слід",1],["smudge","Палець",1]];
const SYMS=[["0","Вимк"],["m","↔"],["4","4"],["6","6✦"],["8","8✦"],["12","12✦"],["16","16✦"]];

/* ---------- стан аркуша ---------- */
let A=null,page=null,filled=new Set(),pix=null,stickers=[],sel=-1,celebrated=false,workId=null;
let undo=[],redo=[],undoBytes=0;const MAXB=140e6;
let frames=[];
const imgCache=new Map();

/* ---------- персонажі-помічники ---------- */
const FACE={bub:'<svg viewBox="0 0 40 40" aria-hidden="true"><path fill="#3d2b1f" d="M9 13c2-8 20-8 22 0z"/><rect fill="#3d2b1f" x="6" y="12" width="28" height="3" rx="1.5"/><circle cx="20" cy="17" r="6" fill="#222"/><circle cx="17.5" cy="16.5" r="1.6" fill="#fff"/><circle cx="22.5" cy="16.5" r="1.6" fill="#fff"/><ellipse cx="20" cy="28" rx="11" ry="10" fill="#e03131" stroke="#18202f" stroke-width="1.2"/><path d="M20 19v19" stroke="#222" stroke-width="1.6"/><circle cx="15" cy="25" r="2.2" fill="#222"/><circle cx="25" cy="25" r="2.2" fill="#222"/><circle cx="15.5" cy="32" r="1.8" fill="#222"/><circle cx="24.5" cy="32" r="1.8" fill="#222"/></svg>',
 mask:'<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M20 4v6" stroke="#5b6578" stroke-width="2"/><circle cx="20" cy="4" r="2.6" fill="#f06595"/><rect x="5" y="10" width="30" height="23" rx="6" fill="#5b6578"/><rect x="8" y="13" width="24" height="17" rx="4" fill="#a5d8ff"/><path d="M6 17.5h28v7H6z" fill="#18202f"/><circle cx="14" cy="21" r="2.4" fill="#fff"/><circle cx="26" cy="21" r="2.4" fill="#fff"/><path d="M15 27q5 3 10-1" stroke="#18202f" stroke-width="1.7" fill="none" stroke-linecap="round"/><rect x="15" y="33" width="10" height="4" fill="#5b6578"/></svg>'};
let sayT=0;
function say(t,kind,ms){const s=$("#say");$("#sayFace").innerHTML=kind==="bad"||kind==="tip"?FACE.mask:FACE.bub;$("#sayT").textContent=t;
  s.className="say on"+(kind==="ok"?" ok":kind==="bad"?" bad":"");clearTimeout(sayT);sayT=setTimeout(()=>s.classList.remove("on"),(ms||3200)*(RM?.7:1))}

/* ---------- вигляд: зум і зсув ---------- */
const view={s:1,tx:0,ty:0,fit:1};
function applyView(){stage.style.transform="translate("+view.tx+"px,"+view.ty+"px) scale("+view.s+")";$("#zv").textContent=Math.round(view.s/view.fit*100)+"%";$("#vFit").classList.toggle("on",view.s>view.fit*1.12);placeBar();
  if(pix&&pix.auto&&Math.abs(view.s-(pix.vs||0))/view.s>.12){clearTimeout(applyView.t);applyView.t=setTimeout(drawHints,140)}}
function fitView(){const r=wrap.getBoundingClientRect();if(!r.width)return;const pad=r.width<700?10:28;
  view.fit=Math.min((r.width-pad*2)/W,(r.height-pad*2-46)/H);view.s=view.fit;view.tx=(r.width-W*view.s)/2;view.ty=(r.height-H*view.s)/2+14;applyView()}
function zoomAt(f,cx,cy){const r=wrap.getBoundingClientRect();if(cx==null){cx=r.width/2;cy=r.height/2}
  const ns=Math.max(view.fit*.5,Math.min(view.fit*10,view.s*f));const wx=(cx-view.tx)/view.s,wy=(cy-view.ty)/view.s;
  view.s=ns;view.tx=cx-wx*ns;view.ty=cy-wy*ns;applyView()}
/* після жесту: майже цілий аркуш стає рівно на місце, а збільшений не може зникнути за краєм */
function settle(){const r=wrap.getBoundingClientRect();if(!r.width)return;if(view.s<view.fit*1.1){fitView();return}
  const lim=(t,size,room)=>{const p=room*.25;return size>room?Math.max(room-size-p,Math.min(p,t)):Math.max(-p,Math.min(room-size+p,t))};
  view.tx=lim(view.tx,W*view.s,r.width);view.ty=lim(view.ty,H*view.s,r.height);applyView()}
function toWorld(cx,cy){const r=wrap.getBoundingClientRect();return{x:(cx-r.left-view.tx)/view.s,y:(cy-r.top-view.ty)/view.s}}
addEventListener("resize",()=>{clearTimeout(fitView.t);fitView.t=setTimeout(fitView,120)});

/* ---------- лінії та аналіз ---------- */
function loadImg(src){return new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=no;i.src=src})}
const svgURL=s=>"data:image/svg+xml;charset=utf-8,"+encodeURIComponent(s);
function drawContain(ctx,img,w,h,margin){const iw=img.naturalWidth||img.width,ih=img.naturalHeight||img.height,s=Math.min(w/iw,h/ih)*(margin||1),tw=iw*s,th=ih*s;
  let src=img,cw=iw,ch=ih;while(cw>tw*2.2&&cw>8){const t=mk(Math.ceil(cw/2),Math.ceil(ch/2)),x=t.getContext("2d");x.imageSmoothingQuality="high";x.drawImage(src,0,0,t.width,t.height);src=t;cw=t.width;ch=t.height}
  ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality="high";ctx.drawImage(src,(w-tw)/2,(h-th)/2,tw,th)}
/* Лінії розмальовки читаємо з удвічі більшого аркуша й беремо найтемніший піксель із кожних 2×2:
   так тонкі лінії й стики не світлішають і не рвуться від зменшення (на телефонах браузер зменшує грубіше),
   і заливка не протікає крізь «посвітлілий» контур. Фото читаємо як раніше. */
function imageToAlpha(img,mode,detail,w,h){w=w||W;h=h||H;
  if(mode!=="photo")try{const w2=w*2,h2=h*2,t2=mk(w2,h2),x2=t2.getContext("2d",{willReadFrequently:true});x2.fillStyle="#fff";x2.fillRect(0,0,w2,h2);drawContain(x2,img,w2,h2,.97);
    const s=x2.getImageData(0,0,w2,h2).data;if(!s[3])throw 0;const d=new Uint8ClampedArray(w*h*4),lum=k=>s[k]*.299+s[k+1]*.587+s[k+2]*.114;
    for(let y=0;y<h;y++)for(let x=0;x<w;x++){const k=((y*2)*w2+x*2)*4,v=Math.min(lum(k),lum(k+4),lum(k+w2*4),lum(k+w2*4+4)),o=(y*w+x)*4;d[o]=d[o+1]=d[o+2]=v;d[o+3]=255}
    return C.toLineAlpha(d,w,h,mode,detail)}catch(e){/* замалий для 2× аркуша телефон — читаємо як раніше */}
  const t=mk(w,h),x=t.getContext("2d",{willReadFrequently:true});x.fillStyle="#fff";x.fillRect(0,0,w,h);
  drawContain(x,img,w,h,mode==="photo"?1:.97);return C.toLineAlpha(x.getImageData(0,0,w,h).data,w,h,mode,detail)}
function setLines(alpha){const im=xL.createImageData(W,H),d=im.data;for(let i=0,k=0;i<alpha.length;i++,k+=4){d[k]=20;d[k+1]=22;d[k+2]=30;d[k+3]=alpha[i]}xL.putImageData(im,0,0)}
function lineAlpha(){const d=xL.getImageData(0,0,W,H).data,a=new Uint8Array(W*H);for(let i=0,k=3;i<a.length;i++,k+=4)a[i]=d[k];return a}
/* seal: якщо в контурі розрив, заливка з дрібної деталі не тече на весь фон (див. core.js) */
function reanalyze(){F=null;const al=lineAlpha();A=C.analyze(al,W,H,{gap:S.gap});if(C.seal)A=C.seal(A,al,{gap:Math.max(S.gap,2)+4});maskKey=""}
let reT=0;function reanalyzeSoon(){F=null;clearTimeout(reT);reT=setTimeout(()=>{reT=0;reanalyze();updProg();inkSoon()},350)}
/* якщо учень заливає одразу після лінії, не чекаємо таймера — інакше заливка бачить старі ділянки */
function freshA(){if(reT){clearTimeout(reT);reT=0;reanalyze();updProg()}}

/* ---------- мазки пензля як межі заливки ----------
   Пензель малює на шарі фарби, тому раніше заливка його «не бачила» і текла на весь аркуш.
   ink — скільки в пікселі саме мазка (0…255), wall — суцільна лінія мазка (олівець і крейда мають дірочки, а межа — ні).
   F — ділянки з урахуванням контурів і мазків; рахуємо лише тоді, коли на аркуші є мазки. */
let ink=new Uint8Array(0),wall=ink,hasInk=false,F=null,inkT=0,lineDirty=false;
const BWALL={marker:1,glitter:1,stars:1,rainbow:1,pencil:.76,water:.8,chalk:.9,spray:.9};
function inkReset(){hasInk=false;F=null;clearTimeout(inkT);ink=new Uint8Array(W*H);wall=new Uint8Array(W*H)}
function fillMap(){if(!hasInk||pix)return A;if(F)return F;const al=lineAlpha();for(let i=0;i<al.length;i++)if(wall[i]>al[i])al[i]=wall[i];
  F=C.analyze(al,W,H,{gap:S.gap});if(C.seal)F=C.seal(F,al,{gap:Math.max(S.gap,2)+4});return F}
/* рахуємо ділянки наперед, поки учень переносить руку, щоб заливка відповідала одразу */
function inkSoon(){if(!hasInk||pix)return;clearTimeout(inkT);inkT=setTimeout(()=>{if(!st)fillMap()},450)}
function inkCrop(b){const i=new Uint8Array(b.w*b.h),w=new Uint8Array(b.w*b.h);for(let r=0;r<b.h;r++){const o=(b.y+r)*W+b.x;i.set(ink.subarray(o,o+b.w),r*b.w);w.set(wall.subarray(o,o+b.w),r*b.w)}return{i,w}}
function inkPut(b,d){for(let r=0;r<b.h;r++){const o=(b.y+r)*W+b.x;ink.set(d.i.subarray(r*b.w,(r+1)*b.w),o);wall.set(d.w.subarray(r*b.w,(r+1)*b.w),o)}hasInk=ink.some(v=>v>0);F=null;inkSoon()}
/* товста лінія тим самим шляхом, що пройшов палець; повертає прозорість у рамці b */
function pathAlpha(segs,b,k){const t=mk(b.w,b.h),x=t.getContext("2d",{willReadFrequently:true});x.translate(-b.x,-b.y);x.lineCap="round";for(const g of segs){x.lineWidth=Math.max(2,g[4]*k);x.beginPath();x.moveTo(g[0],g[1]);x.lineTo(g[2]+.01,g[3]);x.stroke()}
  return x.getImageData(0,0,b.w,b.h).data}
function inkStroke(s,b){const op=+cv.cStroke.style.opacity||1,d=xS.getImageData(b.x,b.y,b.w,b.h).data,p=pathAlpha(s.segs,b,BWALL[s.kind]||1),ok=s.ids?new Set(s.ids):null;
  for(let r=0;r<b.h;r++)for(let c=0;c<b.w;c++){const k=(r*b.w+c)*4+3,i=(b.y+r)*W+b.x+c,a=d[k]*op;if(a)ink[i]=Math.max(ink[i],Math.round(255-(255-ink[i])*(255-a)/255));if(p[k]>110&&(!ok||ok.has(A.label[i])))wall[i]=255}
  hasInk=true;F=null}
function inkErase(s,b){if(!hasInk)return;const p=pathAlpha(s.segs,b,1);for(let r=0;r<b.h;r++)for(let c=0;c<b.w;c++){const a=p[(r*b.w+c)*4+3];if(!a)continue;const i=(b.y+r)*W+b.x+c;ink[i]=ink[i]*(255-a)/255;if(a>110)wall[i]=0}
  hasInk=ink.some(v=>v>0);F=null}
/* зберігаємо мазки разом з роботою: R — мазок, G — межа */
function inkBlob(){if(!hasInk)return null;const c=mk(W,H),x=c.getContext("2d"),im=x.createImageData(W,H),d=im.data;for(let i=0,k=0;i<ink.length;i++,k+=4){d[k]=ink[i];d[k+1]=wall[i];d[k+3]=255}x.putImageData(im,0,0);return toBlob(c)}
async function inkLoad(blob){const im=await loadImg(URL.createObjectURL(blob)),t=mk(W,H),x=t.getContext("2d",{willReadFrequently:true});x.drawImage(im,0,0,W,H);const d=x.getImageData(0,0,W,H).data;for(let i=0,k=0;i<ink.length;i++,k+=4){ink[i]=d[k];wall[i]=d[k+1]>127?255:0}hasInk=ink.some(v=>v>0);F=null}
/* робота, збережена до цієї зміни: ділянка, зафарбована суцільно, — заливка, а частково — мазки */
function inkGuess(){if(!A||pix)return;const d=xP.getImageData(0,0,W,H).data,n=new Uint32Array(A.regions.length);for(let i=0;i<A.label.length;i++)if(d[i*4+3]>=250)n[A.label[i]]++;
  for(let i=0;i<A.label.length;i++){const l=A.label[i],a=d[i*4+3];if(!a||n[l]>=A.regions[l].area*.985)continue;ink[i]=a;wall[i]=a>110?255:0;hasInk=true}F=null}

/* ---------- бібліотека ---------- */
let ITEMS=[],EXTRA=[];
function pixSvg(d){const R=d.rows.length,Cn=d.rows[0].length,cs=Math.min(760/Cn,560/R),ox=(800-cs*Cn)/2,oy=(600-cs*R)/2,keys=Object.keys(d.col);let s="";
  for(let r=0;r<R;r++)for(let c=0;c<Cn;c++){const ch=d.rows[r][c];s+='<rect x="'+(ox+c*cs)+'" y="'+(oy+r*cs)+'" width="'+cs+'" height="'+cs+'" fill="#fff" stroke="#000" stroke-width="2"/>';
    if(ch!==".")s+='<text x="'+(ox+c*cs+cs/2)+'" y="'+(oy+r*cs+cs*.68)+'" font-size="'+(cs*.5)+'" text-anchor="middle" font-family="sans-serif" font-weight="700" fill="#5b6578">'+(keys.indexOf(ch)+1)+'</text>'}
  return'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600">'+s+'</svg>'}
function buildItems(){ITEMS=[];
  BP.P.forEach(p=>ITEMS.push({spec:{k:"svg",id:p.id},t:p.t,cat:p.cat,lv:p.lv,thumb:svgURL(p.svg())}));
  [1,2,3].forEach(lv=>[1,2,3,4].forEach(sd=>{const seed=sd*10+lv;ITEMS.push({spec:{k:"mandala",seed,lv},t:"Мандала "+["","легка","середня","складна"][lv]+" "+sd,cat:"mandala",lv,thumb:null})}));
  Object.keys(BP.PX).forEach(id=>{const d=BP.PX[id];ITEMS.push({spec:{k:"px",id},t:d.t+" за кодом",cat:"pixel",lv:d.rows.length>11?2:1,thumb:null})});
  [1,2,3].forEach(sd=>ITEMS.push({spec:{k:"vy",seed:sd},t:"Вишиванка №"+sd,cat:"pixel",lv:3,thumb:null}));
  EXTRA.forEach(e=>ITEMS.push(e))}
function thumbOf(it){if(it.thumb)return it.thumb;const s=it.spec;
  it.thumb=s.k==="mandala"?svgURL(BP.mandala(s.seed,s.lv)):s.k==="px"?svgURL(pixSvg(BP.PX[s.id])):s.k==="vy"?svgURL(pixSvg(BP.vyshyvanka(s.seed))):"";return it.thumb}
const LV=["Усі","🟢 Легкі","🟡 Середні","🔴 Складні"];
function renderLib(){
  $("#cats").innerHTML=BP.CATS.map(c=>'<button class="chip" data-cat="'+c[0]+'" aria-pressed="'+(S.cat===c[0])+'">'+c[1]+'</button>').join("");
  $("#lvls").innerHTML=LV.map((l,i)=>'<button class="chip" data-lv="'+i+'" aria-pressed="'+(S.lv===i)+'">'+l+'</button>').join("");
  if(S.cat==="mine"){renderMineThumbs();return}
  const list=ITEMS.filter(it=>(S.cat==="all"||it.cat===S.cat)&&(!S.lv||it.lv===S.lv));
  $("#thumbs").innerHTML=list.length?list.map((it,i)=>'<button class="th" data-it="'+ITEMS.indexOf(it)+'" aria-current="'+(page&&JSON.stringify(page)===JSON.stringify(it.spec))+'"><img loading="lazy" alt="" src="'+thumbOf(it)+'"><span>'+esc(it.t)+'</span><b class="lv" aria-hidden="true">'+["","🟢","🟡","🔴"][it.lv||1]+'</b></button>').join(""):'<p class="note">Тут поки порожньо. Обери іншу тему.</p>'}
async function renderMineThumbs(){const ws=await idbAll("works"),ms=await idbAll("models").catch(()=>[]);ws.sort((a,b)=>b.date-a.date);ms.sort((a,b)=>b.date-a.date);
  $("#thumbs").innerHTML=ws.length||ms.length?ms.map(m=>'<button class="th" data-model="'+m.id+'"><img alt=""><span>🧸 '+esc(m.name||"3D-герой")+'</span></button>').join("")+ws.map(w=>'<button class="th" data-work="'+w.id+'"><img alt="" src="'+(w.thumbURL||"")+'"><span>'+esc(w.title||"Моя робота")+'</span></button>').join(""):'<p class="note">Тут з\'являться твої збережені роботи. Натисни «💾 Зберегти», коли розфарбуєш.</p>';
  ws.forEach(w=>{const im=$('[data-work="'+w.id+'"] img');if(im&&w.thumb)im.src=URL.createObjectURL(w.thumb)});ms.forEach(m=>{const im=$('[data-model="'+m.id+'"] img');if(im&&m.thumb)im.src=URL.createObjectURL(m.thumb)})}
fetch("storinky/index.json",{cache:"no-cache"}).then(r=>r.ok?r.json():null).then(j=>{if(!j||!j.pages)return;
  EXTRA=j.pages.filter(p=>p.file).map(p=>({spec:{k:"url",url:"storinky/"+p.file},t:p.t||"Розмальовка",cat:p.cat||"heroes",lv:p.lv||2,thumb:"storinky/"+(p.thumb||p.file)}));
  if(EXTRA.length){buildItems();renderLib();renderDay()}}).catch(()=>{});

/* ---------- відкриття сторінки ---------- */
function clearAll(){xP.clearRect(0,0,W,H);xS.clearRect(0,0,W,H);xH.clearRect(0,0,W,H);xL.clearRect(0,0,W,H);
  inkReset();lineDirty=false;stickers=[];sel=-1;renderStickers();filled=new Set();pix=null;celebrated=false;undo=[];redo=[];undoBytes=0;frames=[];updUndo();$("#legend").hidden=true}
async function openPage(spec,opt){opt=opt||{};EV("page",{k:spec.k,id:spec.id||null,url:typeof spec.url==="string"?spec.url:null,my:!!spec.myMandala,cols:spec.k==="pxd"&&spec.d?spec.d.rows[0].length:0});say("Готую аркуш…","info",1200);await new Promise(r=>setTimeout(r,30));
  let im0=null;try{
    if(spec.k==="svg"){const p=BP.P.find(x=>x.id===spec.id)||BP.P[0];im0=await loadImg(svgURL(p.svg()))}
    else if(spec.k==="mandala")im0=await loadImg(svgURL(BP.mandala(spec.seed,spec.lv)));
    else if(spec.k==="url")im0=await loadImg(spec.url);
    else if(spec.k==="pimg")im0=spec.img;
    else if(spec.k==="img"&&spec.line)im0=await loadImg(typeof spec.line==="string"?spec.line:URL.createObjectURL(spec.line));
  }catch(e){im0=null}
  if((spec.k==="url"||spec.k==="pimg")&&im0)setSheet(...sheetFor(im0.naturalWidth,im0.naturalHeight));else if(spec.k==="pxd")setSheet(...sheetFor(spec.d.rows[0].length,spec.d.rows.length));else if(spec.k==="img"&&im0)setSheet(im0.naturalWidth,im0.naturalHeight);else if(spec.k!=="alpha")setSheet(1440,1080);
  hiOff();clearAll();page=spec;if(trace){trace=null;$("#tbar").hidden=true}workId=opt.workId||null;
  try{
    if(["svg","mandala","url","pimg"].includes(spec.k)){if(!im0)throw 0;setLines(imageToAlpha(im0,"lines"));
      const vec=!["url","pimg"].includes(spec.k),k=vec?2:Math.min(2,Math.max(1,Math.min(im0.naturalWidth/W,im0.naturalHeight/H)));buildHi(im0,k,.97)}
    else if(spec.k==="img"&&spec.line){if(!im0)throw 0;xL.drawImage(im0,0,0,W,H)}
    else if(spec.k==="alpha")setLines(spec.alpha);
    else if(spec.k==="px"||spec.k==="vy"||spec.k==="pxd"){buildPixel(spec.k==="px"?BP.PX[spec.id]:spec.k==="pxd"?spec.d:BP.vyshyvanka(spec.seed));}
  }catch(e){say("Не вдалося відкрити цю картинку. Спробуй іншу.","bad");}
  if(opt.line&&spec.k!=="img"&&!pix)try{const im=await loadImg(URL.createObjectURL(opt.line));hiOff();xL.clearRect(0,0,W,H);xL.drawImage(im,0,0,W,H);lineDirty=true}catch(e){}
  if(!pix)reanalyze();
  if(opt.nums&&!pix)buildNums(true);
  if(opt.paint){const im=await loadImg(URL.createObjectURL(opt.paint));xP.drawImage(im,0,0,W,H);try{if(opt.ink)await inkLoad(opt.ink);else inkGuess();inkSoon()}catch(e){}}
  if(opt.stickers){stickers=opt.stickers;await Promise.all(stickers.map(s=>stImg(s.src)));renderStickers()}
  if(opt.filled)filled=new Set(opt.filled);
  if(pix&&opt.pixDone){pix.done=new Set(opt.pixDone);drawHints();renderLegend()}
  const blank=spec.k==="blank";
  if(blank&&(S.tool==="fill"))setTool("brush");else if(!blank&&!opt.keepTool&&(S.tool==="line"||S.tool==="hand"))setTool("fill");
  updProg();fitView();renderLib();snapFrame();drawGuide();
  const it=ITEMS.find(i=>JSON.stringify(i.spec)===JSON.stringify(spec));
  if(!opt.quiet)say(pix?"Кожне число — свій колір. Обери колір у підказці вгорі й торкайся клітинок із цим числом.":blank?"Чистий аркуш! Малюй пензлем або обери «✒️ Контур», щоб створити свою розмальовку.":"«"+(it?it.t:"Розмальовка")+"». Торкнись ділянки — і вона заллється фарбою.","info",4200);
  autosave()}

/* ---------- піксель-код ---------- */
function buildPixel(d){const R=d.rows.length,Cn=d.rows[0].length,cs=Math.floor(Math.min((W-140)/Cn,(H-140)/R)),ox=Math.round((W-cs*Cn)/2),oy=Math.round((H-cs*R)/2);
  const keys=Object.keys(d.col);xL.clearRect(0,0,W,H);xL.strokeStyle="#14161e";xL.lineWidth=4;xL.lineCap="square";xL.beginPath();
  for(let r=0;r<=R;r++){xL.moveTo(ox,oy+r*cs);xL.lineTo(ox+Cn*cs,oy+r*cs)}for(let c=0;c<=Cn;c++){xL.moveTo(ox+c*cs,oy);xL.lineTo(ox+c*cs,oy+R*cs)}xL.stroke();
  reanalyze();const cells=[],byLabel={};
  for(let r=0;r<R;r++)for(let c=0;c<Cn;c++){const ch=d.rows[r][c],x=ox+c*cs,y=oy+r*cs,l=A.label[Math.round(y+cs/2)*W+Math.round(x+cs/2)];
    const cell={l,x,y,cs,ci:ch==="."?-1:keys.indexOf(ch)};cells.push(cell);if(cell.ci>=0)byLabel[l]=cell}
  pix={cells,byLabel,keys,legend:keys.map(k=>({hex:d.col[k][0],name:d.col[k][1]})),done:new Set(),total:cells.filter(c=>c.ci>=0).length,t:d.t};
  drawHints();renderLegend()}
function drawHints(){if(!pix)return;xH.clearRect(0,0,W,H);xH.textAlign="center";xH.textBaseline="middle";
  if(pix.auto){pix.vs=view.s;const mn=15/(view.s||1);let hid=0;xH.lineJoin="round";
    for(const c of pix.cells){if(pix.done.has(c.l))continue;const txt=String(c.ci+1),fs=Math.max(mn,Math.min(c.d*1.25,38));
      if(fs*.62*txt.length>c.d*2.1||fs>c.d*2.1){hid++;const r=Math.min(c.d*.45,5/(view.s||1));xH.fillStyle="rgba(255,255,255,.9)";xH.beginPath();xH.arc(c.x,c.y,r+1.5/(view.s||1),0,7);xH.fill();xH.fillStyle="#7a8396";xH.beginPath();xH.arc(c.x,c.y,r,0,7);xH.fill();continue}
      xH.font="800 "+fs.toFixed(1)+"px Nunito,system-ui,sans-serif";xH.lineWidth=Math.max(2,fs*.26);xH.strokeStyle="rgba(255,255,255,.95)";xH.strokeText(txt,c.x,c.y+fs*.04);xH.fillStyle="#2f3747";xH.fillText(txt,c.x,c.y+fs*.04)}
    pix.hid=hid;if(hid&&!pix.toldZoom){pix.toldZoom=1;setTimeout(()=>say("Деякі числа дрібні. Збільш аркуш двома пальцями — і вони з'являться.","tip",4200),1600)}return}
  for(const c of pix.cells){if(c.ci<0||pix.done.has(c.l))continue;xH.font="800 "+Math.round(c.cs*.46)+"px Nunito,system-ui,sans-serif";xH.fillStyle="#5b6578";xH.fillText(String(c.ci+1),c.x+c.cs/2,c.y+c.cs/2+1)}}
function renderLegend(){const L=$("#legend");if(!pix){L.hidden=true;return}L.hidden=false;const left=pix.auto?pix.legend.map((g,i)=>pix.cells.filter(c=>c.ci===i&&!pix.done.has(c.l)).length):null;
  L.innerHTML=pix.legend.map((g,i)=>'<button data-leg="'+i+'" aria-pressed="'+(S.color.toLowerCase()===g.hex)+'" aria-label="Число '+(i+1)+' — '+g.name+(left?", залишилось "+left[i]:"")+'"><i style="background:'+g.hex+';color:'+(lum(g.hex)>140?"#18202f":"#fff")+'">'+(left&&!left[i]?"✓":i+1)+'</i>'+g.name+(left&&left[i]?' <small class="left">'+left[i]+'</small>':"")+'</button>').join("")+
    (pix.auto?'<button data-where>🔍 Де ще?</button><button data-wand'+(pix.wand?"":" disabled")+'>🪄 Паличка ×'+pix.wand+'</button>':"")}
function lum(h){const c=C.hex2rgb(h);return c[0]*.299+c[1]*.587+c[2]*.114}
function pixCheck(l){const cell=pix.byLabel[l];if(!cell)return;const want=pix.legend[cell.ci].hex,ok=S.color.toLowerCase()===want;
  if(ok)pix.done.add(l);else{pix.done.delete(l);if(!pixCheck.warned||Date.now()-pixCheck.warned>5000){pixCheck.warned=Date.now();sfx("no");say("Ця клітинка з числом "+(cell.ci+1)+" — тут потрібен "+pix.legend[cell.ci].name+" колір.","tip")}}}

/* ---------- за номерами (будь-яка розмальовка) ---------- */
function buildNums(quiet){if(!A)return false;const plan=C.numberPlan(A,{seed:7});if(plan.cells.length<3){if(!quiet)say("Тут замало ділянок для гри за номерами.","tip");return false}
  const byLabel={};plan.cells.forEach(c=>byLabel[c.l]=c);pix={auto:true,cells:plan.cells,byLabel,legend:plan.legend,done:new Set(),total:plan.cells.length,wand:3};
  drawHints();renderLegend();updProg();renderTools();return true}
function numsToggle(){if(!page||["px","vy","blank","pxd"].includes(page.k)){say("Числа можна ввімкнути на будь-якій розмальовці з бібліотеки або своїй.","tip");return}
  if(pix&&pix.auto){pix=null;xH.clearRect(0,0,W,H);renderLegend();updProg();renderTools();say("Числа сховано. Розфарбовуй як хочеш!","info");autosave();return}
  if(pix)return;if(buildNums())say("Кожне число — свій колір. Обери колір угорі й заливай ділянки з цим числом.","info",4600);autosave()}
function curCi(){return pix?pix.legend.findIndex(g=>g.hex===S.color.toLowerCase()):-1}
function numsWhere(){const ci=curCi();if(ci<0){say("Спершу обери колір у підказці вгорі.","tip");return}
  const left=pix.cells.filter(c=>c.ci===ci&&!pix.done.has(c.l));if(!left.length){say("Колір «"+pix.legend[ci].name+"» уже весь на місці!","ok");return}
  if(left.length<=2){const r=wrap.getBoundingClientRect(),c=left[0],ns=Math.max(view.s,Math.min(view.fit*6,40/Math.max(6,c.d)));view.s=ns;view.tx=r.width/2-c.x*ns;view.ty=r.height/2-c.y*ns;applyView()}
  const t0=performance.now(),D=RM?900:1700,col=pix.legend[ci].hex;const step=()=>{const k=(performance.now()-t0)/D;xS.clearRect(0,0,W,H);if(k>=1)return;
    const a=RM?.9:.55+.45*Math.sin(k*Math.PI*6);xS.lineWidth=Math.max(4,6/view.s);for(const c of left){const r=Math.max(c.d+6,22/view.s)*(RM?1:1+.25*Math.sin(k*Math.PI*6));
      xS.strokeStyle="rgba(255,255,255,"+a+")";xS.lineWidth=Math.max(8,10/view.s);xS.beginPath();xS.arc(c.x,c.y,r,0,7);xS.stroke();xS.strokeStyle=rgba(col,a);xS.lineWidth=Math.max(4,5/view.s);xS.stroke()}
    requestAnimationFrame(step)};requestAnimationFrame(step);
  say(left.length===1?"Ось остання ділянка цього кольору!":"Ще "+left.length+" — вони блимають на аркуші.","info",2600)}
function numsWand(){const ci=curCi();if(ci<0){say("Обери колір угорі — паличка розфарбує всі його ділянки.","tip");return}if(!pix.wand){say("Паличка відпочиває. Далі — сам, у тебе вийде!","tip");return}
  const ids=pix.cells.filter(c=>c.ci===ci&&!pix.done.has(c.l)).map(c=>c.l);if(!ids.length){say("Тут уже все готово!","ok");return}finishAnim();
  let box={x0:W,y0:H,x1:0,y1:0};ids.forEach(id=>{const r=A.regions[id];box.x0=Math.min(box.x0,r.x0);box.y0=Math.min(box.y0,r.y0);box.x1=Math.max(box.x1,r.x1+1);box.y1=Math.max(box.y1,r.y1+1)});
  const b=clampBox(box);const m0=meta(),before=xP.getImageData(b.x,b.y,b.w,b.h),buf=new ImageData(b.w,b.h),seed=(Math.random()*1e9)|0;
  ids.forEach(id=>{C.fillRegion(A,id,buf.data,b.x,b.y,b.w,b.h,S.paint,pix.legend[ci].hex,seed);filled.add(id);pix.done.add(id)});inkWipe(ids,b);
  const tmp=mk(b.w,b.h);tmp.getContext("2d").putImageData(buf,0,0);xP.drawImage(tmp,b.x,b.y);pix.wand--;sfx("wand");
  pushUndo({L:"paint",x:b.x,y:b.y,b:before,a:xP.getImageData(b.x,b.y,b.w,b.h),bytes:b.w*b.h*8,m0});drawHints();renderLegend();updProg();
  say("✨ Паличка розфарбувала "+ids.length+" "+(ids.length===1?"ділянку":"ділянок")+". Залишилось зарядів: "+pix.wand+".","ok")}

/* ---------- прогрес і нагорода ---------- */
function updProg(){const P=$("#prog");let a=0,b=0;
  if(pix){a=pix.done.size;b=pix.total}else if(A&&A.countable.length>1){b=A.countable.length;const set=new Set(A.countable);filled.forEach(l=>{if(set.has(l))a++})}
  EV("prog",{a,b,k:page&&page.k,id:page&&page.id||null,nums:!!(pix&&pix.auto)});if(!b){P.hidden=true;return}P.hidden=false;$("#progT").textContent=(pix&&!pix.auto?"Клітинок ":"Розфарбовано ")+a+" з "+b;$("#progB").style.width=Math.round(a/b*100)+"%";
  if(a>=b&&!celebrated){celebrated=true;celebrate()}}
function celebrate(){sfx("win");EV("done",{px:!!(pix&&!pix.auto),nums:!!(pix&&pix.auto),k:page&&page.k,id:page&&page.id||null,mandala:!!(page&&page.myMandala)});award(pix&&!pix.auto?"pix":pix&&pix.auto?"nums":"done");if(page&&page.myMandala)award("mandala");{const di=dayItem();if(di&&JSON.stringify(di.spec)===JSON.stringify(page))award("day")}const st=document.createElement("div");st.className="stamp";st.textContent=pix&&!pix.auto?"КОД РОЗГАДАНО!":"ГОТОВО!";wrap.appendChild(st);setTimeout(()=>st.remove(),2200);
  if(!RM){const cf=document.createElement("div");cf.className="conf";const cols=["#e03131","#fcc419","#40c057","#4dabf7","#9775fa","#f06595"];
    for(let i=0;i<60;i++){const s=document.createElement("i");s.style.left=Math.random()*100+"%";s.style.background=cols[i%6];s.style.animationDelay=Math.random()*.6+"s";cf.appendChild(s)}
    document.body.appendChild(cf);setTimeout(()=>cf.remove(),2800)}
  say(pix&&!pix.auto?"Ти розшифрував малюнок! Так комп'ютер і зберігає картинки — кожна клітинка-піксель має свій номер кольору.":"Яка гарна робота! Збережи її в «Мої роботи» або завантаж картинкою.","ok",6000)}

/* ---------- історія (скасувати / повторити) ---------- */
function crop(full,x,y,w,h){const out=new ImageData(w,h),s=full.data,d=out.data;for(let r=0;r<h;r++){const so=((y+r)*W+x)*4;d.set(s.subarray(so,so+w*4),r*w*4)}return out}
function clampBox(b){const x=Math.max(0,Math.floor(b.x0)),y=Math.max(0,Math.floor(b.y0)),x1=Math.min(W,Math.ceil(b.x1)),y1=Math.min(H,Math.ceil(b.y1));return x1>x&&y1>y?{x,y,w:x1-x,h:y1-y}:null}
function meta(){return{filled:[...filled],done:pix?[...pix.done]:null}}
function pushUndo(e){if(e.L==="line")lineDirty=true;e.m0=e.m0||meta();e.m1=meta();undo.push(e);redo=[];undoBytes+=e.bytes||0;
  while(undoBytes>MAXB&&undo.length>1){const o=undo.shift();undoBytes-=o.bytes||0}updUndo();snapFrame();autosave()}
function setMeta(m){filled=new Set(m.filled);if(pix&&m.done){pix.done=new Set(m.done);drawHints();renderLegend()}updProg()}
function applyEntry(e,back){if(e.L==="stick"){stickers=JSON.parse(back?e.b:e.a);sel=-1;renderStickers();setMeta(back?e.m0:e.m1);return}
  const ctx=e.L==="line"?xL:xP;if(e.L==="line"){hiOff();lineDirty=true}ctx.putImageData(back?e.b:e.a,e.x,e.y);if(e.L==="line")reanalyzeSoon();else if(e.ib)inkPut({x:e.x,y:e.y,w:e.b.width,h:e.b.height},back?e.ib:e.ia);setMeta(back?e.m0:e.m1)}
function doUndo(){finishAnim();if(!undo.length){say("Більше немає що скасовувати.","tip",1800);return}sfx("undo");const e=undo.pop();EV("undo",{L:e.L});applyEntry(e,true);redo.push(e);updUndo();frames.pop();autosave()}
function doRedo(){finishAnim();if(!redo.length)return;const e=redo.pop();applyEntry(e,false);undo.push(e);updUndo();snapFrame();autosave()}
function updUndo(){$("#bUndo").disabled=!undo.length;$("#bRedo").disabled=!redo.length}

/* ---------- заливка ---------- */
let anim=null;
function finishAnim(){if(anim){anim.finish();anim=null}}
function symPoints(x,y){const m=S.sym,cx=W/2,cy=H/2,out=[[x,y]];if(m==="0")return out;
  if(m==="m"){out.push([W-x,y]);return out}
  const n=+m,dx=x-cx,dy=y-cy,mirror=m!=="4";
  if(m==="4"){out.push([W-x,y],[x,H-y],[W-x,H-y]);return out}
  for(let k=1;k<n;k++){const a=k*2*Math.PI/n,c=Math.cos(a),s=Math.sin(a);out.push([cx+dx*c-dy*s,cy+dx*s+dy*c])}
  if(mirror){const L=out.length;for(let k=0;k<L;k++)out.push([W-out[k][0],out[k][1]])}return out}
function inkWipe(ids,b){if(!hasInk)return;const z=new Set(ids);for(let r=b.y;r<b.y+b.h;r++)for(let c=b.x;c<b.x+b.w;c++){const i=r*W+c;if(ink[i]&&z.has(A.label[i])){ink[i]=0;wall[i]=0}}hasInk=ink.some(v=>v>0);F=null}
/* торкнулися самого мазка на тлі — перефарбовуємо цей мазок (з'єднані точки схожого кольору) */
function inkBlobAt(i0){const d=xP.getImageData(0,0,W,H).data,on=new Uint8Array(W*H),q=[i0],c0=[d[i0*4],d[i0*4+1],d[i0*4+2]],box={x0:W,y0:H,x1:0,y1:0};on[i0]=1;
  while(q.length){const i=q.pop(),x=i%W,y=(i/W)|0;if(x<box.x0)box.x0=x;if(x>box.x1)box.x1=x;if(y<box.y0)box.y0=y;if(y>box.y1)box.y1=y;
    for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){const X=x+dx,Y=y+dy;if(X<0||Y<0||X>=W||Y>=H)continue;const j=Y*W+X;if(on[j]||!wall[j])continue;const k=j*4;if(d[k+3]>200&&Math.abs(d[k]-c0[0])+Math.abs(d[k+1]-c0[1])+Math.abs(d[k+2]-c0[2])>130)continue;on[j]=1;q.push(j)}}
  return{on,box:{x0:box.x0-2,y0:box.y0-2,x1:box.x1+3,y1:box.y1+3},c0}}
function doFill(x,y){if(!A)return;finishAnim();freshA();const G=fillMap(),jobs=[],seen=new Set();
  for(const p of symPoints(x,y)){const px=Math.round(p[0]),py=Math.round(p[1]);if(px<0||py<0||px>=W||py>=H)continue;const i=py*W+px,al=A.label[i];if(!al)continue;
    let j;if(G===A)j={id:al,over:1};else if(!wall[i])j={id:G.label[i]};else if(al!==A.bg&&A.regions[al].area<.4*W*H)j={id:al,over:1};else if(![...jobs].some(q=>q.blob&&q.blob.on[i]))j={blob:inkBlobAt(i),i};
    if(!j)continue;const key=j.blob?"b"+i:(j.over?"a":"g")+j.id;if(seen.has(key))continue;seen.add(key);j.al=al;jobs.push(j)}
  if(!jobs.length)return;const ids=[...new Set(jobs.map(j=>j.al))];let box={x0:W,y0:H,x1:0,y1:0};
  jobs.forEach(j=>{const r=j.blob?j.blob.box:(j.over?A:G).regions[j.id],e=j.blob?0:1;box.x0=Math.min(box.x0,r.x0);box.y0=Math.min(box.y0,r.y0);box.x1=Math.max(box.x1,r.x1+e);box.y1=Math.max(box.y1,r.y1+e)});
  const b=clampBox(box);if(!b)return;const m0=meta();const before=xP.getImageData(b.x,b.y,b.w,b.h),ib=hasInk?inkCrop(b):null;
  const buf=new ImageData(b.w,b.h),seed=(Math.random()*1e9)|0;let leak=false;
  jobs.forEach(j=>{if(j.over){C.fillRegion(A,j.id,buf.data,b.x,b.y,b.w,b.h,S.paint,S.color,seed);inkWipe([j.id],b);if(j.id===A.bg||A.regions[j.id].area>.4*W*H)leak=true;return}
    if(j.blob){const{on,c0,box:q}=j.blob,f=(C.PAINTS[S.paint]||C.PAINTS.flat).fn(C.hex2rgb(S.color),{seed,info:{x0:q.x0,y0:q.y0,x1:q.x1,y1:q.y1,maxD:12,cx:(q.x0+q.x1)/2,cy:(q.y0+q.y1)/2}}),o=before.data,d=buf.data;
      for(let r=0;r<b.h;r++)for(let c=0;c<b.w;c++){const i=(b.y+r)*W+b.x+c,k=(r*b.w+c)*4;let hit=on[i];if(!hit&&ink[i]&&!wall[i])hit=(c&&on[i-1])||on[i+1]||on[i-W]||on[i+W]||on[i-2]||on[i+2];if(!hit||!o[k+3])continue;
        const n=f(b.x+c,b.y+r,8),w=ink[i]/255;if(o[k+3]<250){d[k]=n[0];d[k+1]=n[1];d[k+2]=n[2];d[k+3]=o[k+3]}else{for(let z=0;z<3;z++)d[k+z]=o[k+z]+(n[z]-c0[z])*w;d[k+3]=255}}return}
    if(j.id===G.bg||G.regions[j.id].area>.4*W*H)leak=true;C.fillRegion(G,j.id,buf.data,b.x,b.y,b.w,b.h,S.paint,S.color,seed);
    /* мазок лишається зверху, а фарба заходить під його м'який край — без білої облямівки */
    const o=before.data,d=buf.data;for(let r=0;r<b.h;r++)for(let c=0;c<b.w;c++){const i=(b.y+r)*W+b.x+c;if(!ink[i]||G.label[i]!==j.id)continue;const k=(r*b.w+c)*4,w=(o[k+3]<250?o[k+3]:ink[i])/255;for(let z=0;z<3;z++)d[k+z]=o[k+z]*w+d[k+z]*(1-w)}});
  const tmp=mk(b.w,b.h);tmp.getContext("2d").putImageData(buf,0,0);const blob=jobs.some(j=>j.blob),ia=ib?inkCrop(b):null;
  ids.forEach(id=>{filled.add(id);if(pix)pixCheck(id)});if(pix){drawHints();renderLegend()}sfx("fill");award("first");EV("fill",{color:S.color,sym:S.sym,n:ids.length,leak});
  const done=()=>{const after=xP.getImageData(b.x,b.y,b.w,b.h);pushUndo({L:"paint",x:b.x,y:b.y,b:before,a:after,bytes:b.w*b.h*(ib?12:8),m0,ib,ia});inkSoon();updProg()};
  const big=Math.hypot(b.w,b.h);
  if(blob){/* перефарбований мазок має замінити старий колір, а не лягти поверх */const im=xP.getImageData(b.x,b.y,b.w,b.h),d=im.data,n=buf.data;for(let k=0;k<d.length;k+=4)if(n[k+3]){d[k]=n[k];d[k+1]=n[k+1];d[k+2]=n[k+2];d[k+3]=n[k+3]}xP.putImageData(im,b.x,b.y);done();return}
  if(RM||big<60){xP.drawImage(tmp,b.x,b.y);done();return}
  const t0=performance.now(),D=Math.min(420,180+big*.25),maxR=Math.max(Math.hypot(x-b.x,y-b.y),Math.hypot(x-b.x-b.w,y-b.y),Math.hypot(x-b.x,y-b.y-b.h),Math.hypot(x-b.x-b.w,y-b.y-b.h));
  /* хвиля фарби — коло з візерунком, а не clip()+drawImage: новий Chrome (161) за такої пари стирає все полотно поза ділянкою,
     і попередні заливки зникали */
  const pat=xP.createPattern(tmp,"no-repeat");let stop=false;const step=()=>{if(stop)return;const k=Math.min(1,(performance.now()-t0)/D),r=maxR*(1-Math.pow(1-k,3));
    if(k<1){xP.save();xP.translate(b.x,b.y);xP.fillStyle=pat;xP.beginPath();xP.arc(x-b.x,y-b.y,Math.max(1,r),0,Math.PI*2);xP.fill();xP.restore();requestAnimationFrame(step)}
    else{xP.drawImage(tmp,b.x,b.y);anim=null;done()}};
  anim={finish(){stop=true;xP.drawImage(tmp,b.x,b.y);done()}};requestAnimationFrame(step)}

/* ---------- пензлі ---------- */
let st=null,maskKey="";
function rgba(h,a){const c=C.hex2rgb(h);return"rgba("+c[0]+","+c[1]+","+c[2]+","+a+")"}
function makeMask(ids){const key=ids.slice().sort().join(",");if(key===maskKey)return;maskKey=key;const im=xM.createImageData(W,H);C.regionMask(A,ids,im.data);xM.putImageData(im,0,0)}
function brushWidth(e){const base=S.tool==="line"?S.sizes.line:S.tool==="eraser"?S.sizes.eraser:S.sizes.brush;
  if(S.pressure&&e&&e.pointerType==="pen"&&e.pressure>0)return Math.max(1.5,base*(.3+1.25*e.pressure));return base}
function waterStamp(w,col){const s=Math.max(4,Math.ceil(w)),c=mk(s*2,s*2),x=c.getContext("2d"),g=x.createRadialGradient(s,s,0,s,s,s);
  g.addColorStop(0,rgba(col,.16));g.addColorStop(.7,rgba(col,.1));g.addColorStop(1,rgba(col,0));x.fillStyle=g;x.fillRect(0,0,s*2,s*2);return c}
function seg(ctx,kind,x0,y0,x1,y1,w,col,R,s){const len=Math.hypot(x1-x0,y1-y0);
  if(kind==="marker"||kind==="line"||kind==="glitter"||kind==="rainbow"||kind==="eraser"){
    ctx.lineCap="round";ctx.lineJoin="round";ctx.lineWidth=w;
    ctx.strokeStyle=kind==="rainbow"?"hsl("+(s.hue%360)+",85%,58%)":kind==="eraser"?"#000":col;ctx.beginPath();ctx.moveTo(x0,y0);ctx.lineTo(x1+.01,y1);ctx.stroke();
    if(kind==="rainbow")s.hue+=len*.35;
    if(kind==="glitter"){const n=Math.ceil(len*w/90)+1;for(let i=0;i<n;i++){const t=R(),x=x0+(x1-x0)*t+(R()-.5)*w*.8,y=y0+(y1-y0)*t+(R()-.5)*w*.8;
      ctx.fillStyle=R()<.5?"#fff":rgba(C.rgb2hex(...C.mix(C.hex2rgb(col),[255,255,255],.55)),1);const r=1+R()*2.2;ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fill()}}
    return}
  if(kind==="stars"){ /* зірковий слід: пензель сили трофея «Сцена» (site/syla.js); у готовому малюнку видно всім */
    const gap=Math.max(8,w*1.15);if(s.sd==null)s.sd=gap;let d=gap-s.sd;for(;d<=len;d+=gap){const t=len?d/len:0,x=x0+(x1-x0)*t+(R()-.5)*w*.5,y=y0+(y1-y0)*t+(R()-.5)*w*.5,q=w*(.34+R()*.3),a0=R()*6.283;
      ctx.beginPath();for(let k=0;k<10;k++){const a=a0+k*Math.PI/5,m=k%2?q*.45:q;ctx[k?"lineTo":"moveTo"](x+Math.cos(a)*m,y+Math.sin(a)*m)}ctx.closePath();ctx.fillStyle="hsl("+(s.hue%360)+",90%,60%)";ctx.fill();ctx.lineJoin="round";ctx.lineWidth=Math.max(1,w*.06);ctx.strokeStyle="#fff";ctx.stroke();s.hue+=37}
    s.sd=len-(d-gap);return}
  const gapPx=kind==="water"?Math.max(1,w*.12):kind==="pencil"?1:Math.max(1,w*.22);const n=Math.max(1,Math.ceil(len/gapPx));
  for(let i=1;i<=n;i++){const t=i/n,x=x0+(x1-x0)*t,y=y0+(y1-y0)*t;
    if(kind==="water"){if(!s.stamp||s.stampW!==Math.round(w)){s.stamp=waterStamp(w,col);s.stampW=Math.round(w)}ctx.drawImage(s.stamp,x-s.stamp.width/2,y-s.stamp.height/2)}
    else if(kind==="pencil"){const r=Math.max(1.5,w*.38);ctx.fillStyle=col;for(let k=0;k<6;k++){ctx.globalAlpha=.25+R()*.45;ctx.fillRect(x+(R()-.5)*r*2,y+(R()-.5)*r*2,1.8,1.8)}ctx.globalAlpha=1}
    else if(kind==="chalk"){ctx.fillStyle=col;const m=Math.ceil(w*.9);for(let k=0;k<m;k++){const a=R()*6.283,d=Math.sqrt(R())*w*.5;ctx.globalAlpha=.55+R()*.45;ctx.fillRect(x+Math.cos(a)*d,y+Math.sin(a)*d,2.2,2.2)}ctx.globalAlpha=1}
    else if(kind==="spray"){ctx.fillStyle=col;const m=Math.ceil(w*.5);for(let k=0;k<m;k++){const a=R()*6.283,d=Math.sqrt(R())*w;ctx.fillRect(x+Math.cos(a)*d,y+Math.sin(a)*d,1.6,1.6)}}}}
function strokeStart(p,e){finishAnim();const tool=S.tool,kind=tool==="brush"?S.brush:tool==="line"?"line":"eraser";
  st={tool,kind,last:[p],pts:[[p.x,p.y]],R:C.rng((Math.random()*1e9)|0),hue:C.rgb2hsl(...C.hex2rgb(S.color))[0],box:{x0:p.x,y0:p.y,x1:p.x,y1:p.y},t0:performance.now(),m0:meta(),mask:false,len:0,segs:[]};if(tool!=="line")freshA();
  if(kind==="smudge"){st.ctx=xP;st.full=xP.getImageData(0,0,W,H)}
  if(tool==="eraser"||tool==="line"){const ctx=tool==="line"||S.eraseWhat==="line"?xL:xP;if(ctx===xL)hiOff();st.ctx=ctx;st.full=ctx.getImageData(0,0,W,H)}
  if(tool==="brush"&&S.clip&&A&&A.count>1){const ids=[...new Set(symPoints(p.x,p.y).map(q=>{const x=Math.round(q[0]),y=Math.round(q[1]);return x>=0&&y>=0&&x<W&&y<H?A.label[y*W+x]:0}).filter(Boolean))];
    if(ids.length){makeMask(ids);st.mask=true;st.ids=ids}}
  if(tool==="brush"){cv.cStroke.style.opacity=(BRUSHES.find(b=>b[0]===S.brush)||[0,0,1])[2]}
  strokeTo(p,e,true)}
function strokeTo(p,e,first){if(!st)return;const w=brushWidth(e),last=st.last[0];
  const a=first?[p.x,p.y]:[last.x,last.y];st.len+=Math.hypot(p.x-a[0],p.y-a[1]);
  const A0=symPoints(a[0],a[1]),A1=symPoints(p.x,p.y);
  let ctx,eraseOp=false;
  if(st.kind==="smudge"){for(let k=0;k<A1.length;k++){const q0=A0[k],q1=A1[k];smudgeSeg(xP,cv.cPaint,q0[0],q0[1],q1[0],q1[1],w,st.mask?maskC:null);const pad=w+6;
      st.box.x0=Math.min(st.box.x0,q0[0]-pad,q1[0]-pad);st.box.y0=Math.min(st.box.y0,q0[1]-pad,q1[1]-pad);st.box.x1=Math.max(st.box.x1,q0[0]+pad,q1[0]+pad);st.box.y1=Math.max(st.box.y1,q0[1]+pad,q1[1]+pad)}
    st.last=[p];st.pts.push([Math.round(p.x),Math.round(p.y)]);return}
  if(st.tool==="brush")ctx=xS;else{ctx=st.ctx;eraseOp=st.tool==="eraser"}
  ctx.save();if(eraseOp)ctx.globalCompositeOperation="destination-out";
  const pad=w*1.3+6;
  for(let k=0;k<A1.length;k++){const q0=A0[k],q1=A1[k];
    seg(ctx,st.tool==="line"?"line":st.tool==="eraser"?"eraser":st.kind,q0[0],q0[1],q1[0],q1[1],w,st.tool==="line"?S.lcol:S.color,st.R,st);st.segs.push([q0[0],q0[1],q1[0],q1[1],w]);
    const bx0=Math.min(q0[0],q1[0])-pad,by0=Math.min(q0[1],q1[1])-pad,bx1=Math.max(q0[0],q1[0])+pad,by1=Math.max(q0[1],q1[1])+pad;
    st.box.x0=Math.min(st.box.x0,bx0);st.box.y0=Math.min(st.box.y0,by0);st.box.x1=Math.max(st.box.x1,bx1);st.box.y1=Math.max(st.box.y1,by1);
    if(st.mask){const b=clampBox({x0:bx0,y0:by0,x1:bx1,y1:by1});if(b){xS.save();xS.beginPath();xS.rect(b.x,b.y,b.w,b.h);xS.clip();/* без clip Chrome стирає все поза шматком маски, і лишається лише останній відрізок */xS.globalCompositeOperation="destination-in";xS.drawImage(maskC,b.x,b.y,b.w,b.h,b.x,b.y,b.w,b.h);xS.restore()}}}
  ctx.restore();st.last=[p];st.pts.push([Math.round(p.x),Math.round(p.y)])}
function strokeCancel(){if(!st)return;if(st.full)st.ctx.putImageData(st.full,0,0);xS.clearRect(0,0,W,H);st=null}
function strokeEnd(){if(!st)return;const s=st;st=null;EV("stroke",{tool:s.tool,kind:s.kind,color:s.tool==="line"?S.lcol:S.color,sym:S.sym,len:s.len,what:s.ctx===xL?"line":"paint"});const b=clampBox(s.box);
  if(!b){xS.clearRect(0,0,W,H);return}
  if(s.tool==="brush"&&s.kind!=="smudge"){const before=xP.getImageData(b.x,b.y,b.w,b.h),ib=inkCrop(b);inkStroke(s,b);xP.save();xP.globalAlpha=+cv.cStroke.style.opacity||1;xP.drawImage(cv.cStroke,b.x,b.y,b.w,b.h,b.x,b.y,b.w,b.h);xP.restore();
    xS.clearRect(0,0,W,H);if(s.ids)s.ids.forEach(id=>filled.add(id));else if(A){const l=A.label[Math.round(s.pts[0][1])*W+Math.round(s.pts[0][0])];if(l)filled.add(l)}
    pushUndo({L:"paint",x:b.x,y:b.y,b:before,a:xP.getImageData(b.x,b.y,b.w,b.h),bytes:b.w*b.h*12,m0:s.m0,ib,ia:inkCrop(b)});inkSoon();updProg();return}
  const L=s.ctx===xL?"line":"paint",ib=L==="paint"&&hasInk?inkCrop(b):null;if(ib&&s.tool==="eraser")inkErase(s,b);const ia=ib?inkCrop(b):null;if(ib)inkSoon();pushUndo({ib,ia,L,x:b.x,y:b.y,b:crop(s.full,b.x,b.y,b.w,b.h),a:s.ctx.getImageData(b.x,b.y,b.w,b.h),bytes:b.w*b.h*8,m0:s.m0});
  if(L==="line"){reanalyzeSoon();if(pix){pix=null;$("#legend").hidden=true;xH.clearRect(0,0,W,H)}}}

/* ---------- фігури й напис ---------- */
let shp=null,txtAt=null;
function shapePath(ctx,k,x0,y0,x1,y1){const l=Math.min(x0,x1),t=Math.min(y0,y1),r=Math.max(x0,x1),b=Math.max(y0,y1);ctx.beginPath();
  if(k==="rect")ctx.rect(l,t,r-l,b-t);else if(k==="tri"){ctx.moveTo((l+r)/2,t);ctx.lineTo(r,b);ctx.lineTo(l,b);ctx.closePath()}else ctx.ellipse((l+r)/2,(t+b)/2,(r-l)/2,(b-t)/2,0,0,Math.PI*2)}
function shapeDraw(ctx,s){ctx.save();ctx.strokeStyle=S.lcol;ctx.lineWidth=S.sizes.line;ctx.lineJoin="round";ctx.lineCap="round";shapePath(ctx,S.shape,s.x0,s.y0,s.x1,s.y1);ctx.stroke();ctx.restore()}
function shapeStart(p){finishAnim();shp={x0:p.x,y0:p.y,x1:p.x,y1:p.y,m0:meta()}}
function shapeTo(p){if(!shp)return;shp.x1=p.x;shp.y1=p.y;xS.clearRect(0,0,W,H);shapeDraw(xS,shp)}
function shapeCancel(){if(!shp)return;shp=null;xS.clearRect(0,0,W,H)}
function shapeEnd(){if(!shp)return;const s=shp;shp=null;xS.clearRect(0,0,W,H);
  if(Math.abs(s.x1-s.x0)<12||Math.abs(s.y1-s.y0)<12){say("Тягни пальцем по аркушу, щоб вийшла фігура.","tip",1800);return}
  const pad=S.sizes.line+4,b=clampBox({x0:Math.min(s.x0,s.x1)-pad,y0:Math.min(s.y0,s.y1)-pad,x1:Math.max(s.x0,s.x1)+pad,y1:Math.max(s.y0,s.y1)+pad});if(!b)return;
  hiOff();const before=xL.getImageData(b.x,b.y,b.w,b.h);shapeDraw(xL,s);
  pushUndo({L:"line",x:b.x,y:b.y,b:before,a:xL.getImageData(b.x,b.y,b.w,b.h),bytes:b.w*b.h*8,m0:s.m0});reanalyzeSoon();if(pix){pix=null;$("#legend").hidden=true;xH.clearRect(0,0,W,H)}
  sfx("pop");EV("shape",{shape:S.shape})}
function textAt(p){txtAt=p;openDlg('<h3 id="dlgH">🔤 Напис на аркуші</h3><p>Напиши слово чи ім\'я. Воно з\'явиться там, де ти торкнувся, кольором, який обрано.</p><p><input id="txtIn" maxlength="40" placeholder="Наприклад: Бім" aria-label="Текст напису" style="font:800 20px var(--f-body);padding:10px;border-radius:12px;border:2px solid var(--line,#ccc);width:100%;box-sizing:border-box"></p><div class="row"><button class="b main" data-txtok>✍️ Додати напис</button><button class="b" data-x>Скасувати</button></div>')}
function drawText(t,p){const fs=S.tsize||72,font="900 "+fs+"px Nunito, system-ui, sans-serif";xP.save();xP.font=font;const w=xP.measureText(t).width;xP.restore();
  const b=clampBox({x0:p.x-w/2-10,y0:p.y-fs*.75,x1:p.x+w/2+10,y1:p.y+fs*.75});if(!b)return;const m0=meta(),before=xP.getImageData(b.x,b.y,b.w,b.h);
  xP.save();xP.font=font;xP.textAlign="center";xP.textBaseline="middle";xP.fillStyle=S.color;xP.fillText(t,p.x,p.y);xP.restore();
  pushUndo({L:"paint",x:b.x,y:b.y,b:before,a:xP.getImageData(b.x,b.y,b.w,b.h),bytes:b.w*b.h*8,m0});sfx("pop");EV("text",{len:t.replace(/\s/g,"").length})}
$("#dlg").addEventListener("keydown",e=>{if(e.key==="Enter"&&e.target.id==="txtIn"){e.preventDefault();const b=$("#dlgBox [data-txtok]");b&&b.click()}});

/* ---------- піпетка ---------- */
function pick(x,y){let d=xP.getImageData(Math.round(x),Math.round(y),1,1).data;if(d[3]<20){const l=xL.getImageData(Math.round(x),Math.round(y),1,1).data;if(l[3]>150)d=l}const hex=d[3]<20?"#ffffff":C.rgb2hex(d[0],d[1],d[2]);setColor(hex);say("Взяла колір з малюнка.","info",1500);setTool(pick.back||"fill")}

/* ---------- наліпки ---------- */
function stImg(src){if(imgCache.has(src))return imgCache.get(src);const p=loadImg(src).then(i=>{imgCache.set(src,i);return i});imgCache.set(src,p);return p}
function renderStickers(){xK.clearRect(0,0,W,H);for(const s of stickers){const im=imgCache.get(s.src);if(!im||im instanceof Promise){stImg(s.src).then(renderStickers);continue}
    xK.save();xK.translate(s.x,s.y);xK.rotate(s.r);xK.scale(s.s*(s.f?-1:1),s.s);xK.drawImage(im,-s.w/2,-s.h/2,s.w,s.h);xK.restore()}placeBar()}
/* 🎒 фон із шарами: кожна наліпка окремою картинкою (до 256 px) і місцем на аркуші в частках — у МультСтудії її можна тягнути */
function stLayers(){const L=[];for(const s of stickers.slice(-12)){const im=imgCache.get(s.src);if(!im||im instanceof Promise)continue;const w=s.w*s.s,h=s.h*s.s,k=Math.min(1,256/Math.max(w,h,1)),c=mk(Math.max(1,Math.round(w*k)),Math.max(1,Math.round(h*k)));
  c.getContext("2d").drawImage(im,0,0,c.width,c.height);L.push({img:c.toDataURL("image/png"),x:s.x/W,y:s.y/H,w:w/W,h:h/H,r:s.r||0,f:s.f?1:0,name:s.name||""})}return L.length?L:null}
function hitSticker(x,y){for(let i=stickers.length-1;i>=0;i--){const s=stickers[i],dx=x-s.x,dy=y-s.y,c=Math.cos(-s.r),sn=Math.sin(-s.r),lx=(dx*c-dy*sn)/s.s,ly=(dx*sn+dy*c)/s.s;
  if(Math.abs(lx)<=s.w/2&&Math.abs(ly)<=s.h/2)return i}return-1}
function placeBar(){const bar=$("#sbar"),box=$("#selBox");if(sel<0||!stickers[sel]||S.tool!=="sticker"){bar.hidden=true;box.hidden=true;return}
  const s=stickers[sel],R=Math.hypot(s.w,s.h)/2*s.s;box.hidden=false;Object.assign(box.style,{left:(s.x-R)+"px",top:(s.y-R)+"px",width:R*2+"px",height:R*2+"px",borderRadius:"50%",borderWidth:Math.max(2,3/view.s)+"px"});
  bar.hidden=false;const wr=wrap.getBoundingClientRect(),bw=bar.offsetWidth||340,sx=view.tx+s.x*view.s,sy=view.ty+(s.y-R)*view.s-56;
  bar.style.left=Math.max(6,Math.min(wr.width-bw-6,sx-bw/2))+"px";bar.style.top=Math.max(6,Math.min(wr.height-60,sy<6?view.ty+(s.y+R)*view.s+10:sy))+"px"}
async function addSticker(src,name){const im=await stImg(src);const iw=im.naturalWidth||200,ih=im.naturalHeight||200,k=Math.min(1,320/Math.max(iw,ih));
  const r=wrap.getBoundingClientRect(),c=toWorld(r.left+r.width/2,r.top+r.height/2);const b0=JSON.stringify(stickers),m0=meta();
  stickers.push({src,name,x:Math.max(80,Math.min(W-80,c.x+(Math.random()-.5)*80)),y:Math.max(80,Math.min(H-80,c.y+(Math.random()-.5)*80)),w:iw*k,h:ih*k,s:1,r:0,f:false});sel=stickers.length-1;renderStickers();
  sfx("pop");EV("sticker",{name});pushUndo({L:"stick",b:b0,a:JSON.stringify(stickers),m0});say("Тягни наліпку пальцем. Двома пальцями — більше, менше й поворот.","info",3000)}
let stDrag=null;
$("#sbar").addEventListener("click",e=>{const b=e.target.closest("[data-s]");if(!b||sel<0)return;const s=stickers[sel],b0=JSON.stringify(stickers),m0=meta(),k=b.dataset.s;
  if(k==="ok"){sel=-1;placeBar();return}
  if(k==="up")s.s=Math.min(6,s.s*1.15);if(k==="dn")s.s=Math.max(.15,s.s/1.15);if(k==="rl")s.r-=Math.PI/12;if(k==="rr")s.r+=Math.PI/12;if(k==="fl")s.f=!s.f;
  if(k==="top"){stickers.push(stickers.splice(sel,1)[0]);sel=stickers.length-1}if(k==="del"){stickers.splice(sel,1);sel=-1}
  renderStickers();pushUndo({L:"stick",b:b0,a:JSON.stringify(stickers),m0})});

/* ---------- жести ---------- */
const ptrs=new Map();let gest=null,primary=null,space=false,blockUntilUp=false;
const cur=$("#cursor");
function showCursor(e){if(e.pointerType==="touch"||!["brush","eraser","line"].includes(S.tool)){cur.style.display="none";return}
  const r=wrap.getBoundingClientRect(),w=brushWidth(e)*view.s;Object.assign(cur.style,{display:"block",width:w+"px",height:w+"px",left:(e.clientX-r.left-w/2)+"px",top:(e.clientY-r.top-w/2)+"px"})}
function gInfo(){const p=[...ptrs.values()],a=p[0],b=p[1];return{mx:(a.x+b.x)/2,my:(a.y+b.y)/2,d:Math.max(10,Math.hypot(a.x-b.x,a.y-b.y)),an:Math.atan2(b.y-a.y,b.x-a.x)}}
const UI=".floatbar,.legend,.prog,.helper,.vfit";
/* новий перший палець, а в пам'яті ще є старі (система забрала дотик без pointerup): забуваємо їх, інакше кожен дотик ставав би «щипком» */
function dropStale(){if(![...ptrs.values()].some(p=>p.type==="touch"))return;for(const[id,p]of[...ptrs])if(p.type==="touch")ptrs.delete(id);
  if(st)strokeEnd();if(shp)shapeCancel();stDrag=null;gest=null;primary=null;wrap.classList.remove("pan")}
wrap.addEventListener("pointerdown",e=>{if(e.target.closest(UI))return;if(e.pointerType==="touch"&&zoomed())return;
  if(e.pointerType==="mouse"&&e.button===2)return;
  if(e.pointerType==="touch"&&primary&&(ptrs.get(primary.id)||{}).type==="pen")return; /* долоня під час малювання стилусом не обриває лінію */
  if(e.pointerType==="touch"){if(e.isPrimary)dropStale();
    /* один палець часом дає два дотики впритул: це не жест двома пальцями */
    for(const p of ptrs.values())if(p.type==="touch"&&Math.hypot(p.x-e.clientX,p.y-e.clientY)<30)return}
  wrap.setPointerCapture(e.pointerId);
  ptrs.set(e.pointerId,{x:e.clientX,y:e.clientY,type:e.pointerType,t:performance.now()});
  if(ptrs.size===1){blockUntilUp=false;
    const touchPan=S.penOnly&&e.pointerType==="touch";
    if(S.tool==="hand"||touchPan||space||e.button===1){gest={kind:"pan",x:e.clientX,y:e.clientY};wrap.classList.add("pan");return}
    primary={id:e.pointerId,x0:e.clientX,y0:e.clientY,t0:performance.now(),moved:false};const p=toWorld(e.clientX,e.clientY);
    if(["brush","eraser","line"].includes(S.tool))strokeStart(p,e);
    else if(S.tool==="shape")shapeStart(p);
    else if(S.tool==="sticker"){const i=hitSticker(p.x,p.y);sel=i;placeBar();if(i>=0){const s=stickers[i];stDrag={i,dx:p.x-s.x,dy:p.y-s.y,b0:JSON.stringify(stickers),m0:meta(),moved:false}}}
    return}
  if(ptrs.size===2){const now=performance.now();
    if(st){if(now-st.t0<380||st.len<40)strokeCancel();else strokeEnd()}if(shp)shapeCancel();
    if(stDrag){if(stDrag.moved)pushUndo({L:"stick",b:stDrag.b0,a:JSON.stringify(stickers),m0:stDrag.m0});stDrag=null}
    primary=null;const g=gInfo(),on=S.tool==="sticker"&&sel>=0&&[...ptrs.values()].some(q=>{const w=toWorld(q.x,q.y);return hitSticker(w.x,w.y)===sel}),sk=on?stickers[sel]:null; /* пальці на наліпці змінюють її, поза нею — масштаб аркуша */
    gest={kind:"pinch",g0:g,s0:view.s,tx0:view.tx,ty0:view.ty,t0:now,tap:true,three:false,sk:sk?{s:sk.s,r:sk.r,b0:JSON.stringify(stickers),m0:meta()}:null};return}
  if(ptrs.size>=3&&gest)gest.three=true});
wrap.addEventListener("pointermove",e=>{showCursor(e);const P=ptrs.get(e.pointerId);if(!P)return;
  if(gest&&gest.kind==="pan"){view.tx+=e.clientX-gest.x;view.ty+=e.clientY-gest.y;gest.x=e.clientX;gest.y=e.clientY;applyView();P.x=e.clientX;P.y=e.clientY;return}
  P.x=e.clientX;P.y=e.clientY;
  if(gest&&gest.kind==="pinch"&&ptrs.size>=2){const g=gInfo(),g0=gest.g0;if(Math.abs(g.d-g0.d)>12||Math.hypot(g.mx-g0.mx,g.my-g0.my)>12)gest.tap=false;
    if(gest.sk){const s=stickers[sel];if(s){s.s=Math.max(.15,Math.min(6,gest.sk.s*g.d/g0.d));s.r=gest.sk.r+(g.an-g0.an);renderStickers()}return}
    /* масштаб починається лише зі справжнього руху пальців, а не з тремтіння під час швидких дотиків */
    if(!gest.on){if(performance.now()-gest.t0<60||(Math.abs(g.d-g0.d)<16&&Math.hypot(g.mx-g0.mx,g.my-g0.my)<14))return;gest.on=true;gest.g0=g;return}
    const c=Math.max(0,60-g0.d),r=wrap.getBoundingClientRect(),ns=Math.max(view.fit*.8,Math.min(view.fit*10,gest.s0*(g.d+c)/(g0.d+c))),wx=(g0.mx-r.left-gest.tx0)/gest.s0,wy=(g0.my-r.top-gest.ty0)/gest.s0;
    view.s=ns;view.tx=g.mx-r.left-wx*ns;view.ty=g.my-r.top-wy*ns;applyView();return}
  if(!primary||primary.id!==e.pointerId||blockUntilUp)return;
  if(Math.hypot(e.clientX-primary.x0,e.clientY-primary.y0)>10)primary.moved=true;
  if(st){const list=e.getCoalescedEvents?e.getCoalescedEvents():[e];for(const ev of(list.length?list:[e]))strokeTo(toWorld(ev.clientX,ev.clientY),ev)}
  else if(shp)shapeTo(toWorld(e.clientX,e.clientY));
  else if(stDrag){const p=toWorld(e.clientX,e.clientY),s=stickers[stDrag.i];s.x=p.x-stDrag.dx;s.y=p.y-stDrag.dy;stDrag.moved=true;renderStickers()}});
function up(e){const P=ptrs.get(e.pointerId);if(!P)return;ptrs.delete(e.pointerId);
  if(gest){if(gest.kind==="pan"){if(!ptrs.size){gest=null;wrap.classList.remove("pan");if(P.type==="touch")settle()}return}
    if(ptrs.size<2){const g=gest;gest=null;blockUntilUp=ptrs.size>0;
      if(g.sk){pushUndo({L:"stick",b:g.sk.b0,a:JSON.stringify(stickers),m0:g.sk.m0});return}
      if(g.on){settle();return}
      if(g.tap&&performance.now()-g.t0<320&&e.type!=="pointercancel"){g.three?doRedo():doUndo()}}return}
  if(!primary||primary.id!==e.pointerId)return;const pr=primary;primary=null;
  if(e.type==="pointercancel"){strokeCancel();shapeCancel();return}
  if(st){strokeEnd();return}if(shp){shapeEnd();return}
  if(stDrag){if(stDrag.moved)pushUndo({L:"stick",b:stDrag.b0,a:JSON.stringify(stickers),m0:stDrag.m0});stDrag=null;return}
  if(pr.moved)return;const p=toWorld(e.clientX,e.clientY);if(p.x<0||p.y<0||p.x>=W||p.y>=H)return;
  if(S.tool==="fill")doFill(p.x,p.y);else if(S.tool==="picker")pick(p.x,p.y);else if(S.tool==="text")textAt(p)}
wrap.addEventListener("pointerup",up);wrap.addEventListener("pointercancel",up);
wrap.addEventListener("pointerleave",()=>{cur.style.display="none"});
wrap.addEventListener("contextmenu",e=>e.preventDefault());
wrap.addEventListener("wheel",e=>{e.preventDefault();const r=wrap.getBoundingClientRect();
  if(e.ctrlKey||Math.abs(e.deltaY)>Math.abs(e.deltaX)&&!e.shiftKey)zoomAt(Math.exp(-e.deltaY*(e.ctrlKey?.01:.0018)),e.clientX-r.left,e.clientY-r.top);
  else{view.tx-=e.deltaX;view.ty-=e.deltaY;applyView()}},{passive:false});
/* Щипок двома пальцями збільшує лише аркуш, а не всю сторінку (iPad Safari ігнорує user-scalable=no, тому глушимо touchmove з двома пальцями).
   Якщо сторінку все ж збільшено: щипок назад працює будь-де (аркуш тоді не перехоплює пальці), кнопка пробує повернути масштаб,
   а якщо Safari не дав, зберігає роботу й перезавантажує сторінку. */
/* Подвійний дотик не збільшує сторінку: крім touch-action, глушимо його й подією, бо Safari на iPad не завжди зважає на touch-action.
   По кнопках швидкі дотики лишаються звичайними натисканнями. */
{let lt=0,lx=0,ly=0,sx=0,sy=0;const ACT="button,a,input,select,textarea,label,summary,video,[role=button]";
  document.addEventListener("touchstart",e=>{const q=e.changedTouches[0];sx=q.clientX;sy=q.clientY;
    if(e.cancelable&&!zoomed()&&wrap.contains(e.target)&&!e.target.closest(UI+","+ACT)&&performance.now()-lt<450)e.preventDefault()},{passive:false});
  document.addEventListener("touchend",e=>{const q=e.changedTouches[0],now=performance.now(),still=Math.hypot(q.clientX-sx,q.clientY-sy)<12,twice=now-lt<450&&Math.hypot(q.clientX-lx,q.clientY-ly)<48;lt=now;lx=q.clientX;ly=q.clientY;
    if(!e.cancelable||!e.target.closest||e.target.closest(ACT))return;if(wrap.contains(e.target)?!e.target.closest(UI):still&&twice)e.preventDefault()},{passive:false})}
const vv=window.visualViewport,zoomed=()=>!!vv&&vv.scale>1.03;
["gesturestart","gesturechange"].forEach(t=>document.addEventListener(t,e=>{if(!zoomed())e.preventDefault()}));
document.addEventListener("touchmove",e=>{if(e.touches&&e.touches.length>1&&!zoomed())e.preventDefault()},{passive:false});
let unzTry=0;
function vpReset(){const m=document.querySelector('meta[name=viewport]');if(!m)return;const c=m.dataset.c||(m.dataset.c=m.content);
  /* браузер перераховує масштаб лише тоді, коли змінюється initial-scale: з тим самим «1» сторінка лишалася збільшеною */
  m.content="width=device-width,initial-scale=1.01,minimum-scale=1,maximum-scale=1.01,viewport-fit=cover,user-scalable=no";setTimeout(()=>{m.content=c},350)}
function unzoom(){
  if(unzTry>=1&&zoomed()){const b=$("#unzoom");if(b)b.textContent="💾 Зберігаю й оновлюю…";autosave();setTimeout(()=>location.reload(),2900);return}
  unzTry++;vpReset();
  scrollTo(0,0);setTimeout(()=>{zoomCheck();fitView();const b=$("#unzoom");if(zoomed()&&b)b.textContent="🤏 Зведи два пальці або торкнись ще раз"},800)}
function zoomCheck(){let b=$("#unzoom");if(!vv)return;const z=zoomed();document.documentElement.classList.toggle("pzoom",z);
  if(!z){unzTry=0;zoomCheck.a=0;if(b){b.classList.remove("on");b.textContent="🔍 Повернути весь екран"}return}
  /* спершу пробуємо повернути самі, без кнопки, щойно пальці відпущено */
  if(!zoomCheck.a){zoomCheck.a=1;const try1=n=>setTimeout(()=>{if(!zoomed()||n>8)return;if(ptrs.size){try1(n+1);return}vpReset()},500);try1(0)}
  if(!b){b=document.createElement("button");b.id="unzoom";b.type="button";b.textContent="🔍 Повернути весь екран";b.onclick=unzoom;document.body.append(b)}
  const k=1/vv.scale;b.style.transform="translate("+(vv.offsetLeft+12*k)+"px,"+(vv.offsetTop+12*k)+"px) scale("+k+")";b.classList.add("on")}
if(vv){vv.addEventListener("resize",zoomCheck);vv.addEventListener("scroll",zoomCheck);setTimeout(zoomCheck,600)}
addEventListener("keydown",e=>{if(e.target.closest("input,textarea"))return;const k=e.key.toLowerCase();
  if(sp&&sp.undo&&(e.ctrlKey||e.metaKey)&&(k==="z"||k==="y")){e.preventDefault();(k==="y"||e.shiftKey)?sp.redo():sp.undo();return}
  if((e.ctrlKey||e.metaKey)&&k==="z"){e.preventDefault();e.shiftKey?doRedo():doUndo();return}if((e.ctrlKey||e.metaKey)&&k==="y"){e.preventDefault();doRedo();return}
  if(e.ctrlKey||e.metaKey||e.altKey)return;
  if(k===" "){space=true;wrap.classList.add("pan");e.preventDefault();return}
  const map={f:"fill",b:"brush",l:"line",g:"shape",t:"text",e:"eraser",i:"picker",s:"sticker",h:"hand"};if(map[k])setTool(map[k]);
  if(k==="["||k==="]"){const key=S.tool==="line"||S.tool==="shape"?"line":S.tool==="eraser"?"eraser":"brush";S.sizes[key]=Math.max(3,Math.min(120,Math.round(S.sizes[key]*(k==="]"?1.2:.83))));saveSet();renderTools();say("Товщина: "+S.sizes[key],"info",900)}
  if(k==="?"){$("#bHelp").click();return}
  if(k==="+"||k==="=")zoomAt(1.25);if(k==="-")zoomAt(.8);if(k==="0")fitView();if(k==="escape"&&$("#dlg").classList.contains("on"))closeDlg()});
addEventListener("keyup",e=>{if(e.key===" "){space=false;wrap.classList.remove("pan")}});

/* ---------- панель інструментів ---------- */
function setTool(t){if(t==="picker"&&S.tool!=="picker")pick.back=S.tool;S.tool=t;if(t!=="sticker"){sel=-1}saveSet();renderTools();placeBar();drawGuide()}
/* контур і фігури мають свій колір (спершу чорний), щоб вибір фарби не перефарбовував контур непомітно */
const lineTool=t=>t==="line"||t==="shape";
function setColor(h){if(lineTool(S.tool==="picker"?pick.back:S.tool)){S.lcol=h.toLowerCase();saveSet();renderTools();return}S.color=h.toLowerCase();S.recent=[S.color,...S.recent.filter(c=>c!==S.color)].slice(0,8);saveSet();renderTools();if(pix)renderLegend()}
function paintPreview(c,key){const w=c.width,h=c.height,x=c.getContext("2d"),im=x.createImageData(w,h),info={x0:0,y0:0,x1:w-1,y1:h-1,maxD:h/2,cx:w/2,cy:h/2},f=C.PAINTS[key].fn(C.hex2rgb(S.color),{seed:7,info});
  for(let y=0;y<h;y++)for(let X=0;X<w;X++){const d=Math.min(X,y,w-1-X,h-1-y),col=f(X*2.2,y*2.2,d*2.2),k=(y*w+X)*4;im.data[k]=col[0];im.data[k+1]=col[1];im.data[k+2]=col[2];im.data[k+3]=255}x.putImageData(im,0,0)}
function brushPreview(c,key){const x=c.getContext("2d");x.fillStyle="#fff";x.fillRect(0,0,c.width,c.height);const R=C.rng(5),s={hue:C.rgb2hsl(...C.hex2rgb(S.color))[0]};
  const pts=[];for(let i=0;i<=24;i++)pts.push([6+i*(c.width-12)/24,c.height/2+Math.sin(i/24*Math.PI*2)*c.height*.22]);
  if(key==="smudge"){[[S.color,0],["#ffd43b",.5]].forEach(([c0,o])=>{x.fillStyle=c0;x.fillRect(c.width*o,0,c.width/2,c.height)});for(let i=1;i<pts.length;i++)smudgeSeg(x,c,pts[i-1][0],pts[i-1][1],pts[i][0],pts[i][1],14,null);return}
  x.save();x.globalAlpha=(BRUSHES.find(b=>b[0]===key)||[0,0,1])[2];for(let i=1;i<pts.length;i++)seg(x,key,pts[i-1][0],pts[i-1][1],pts[i][0],pts[i][1],key==="spray"?7:key==="water"?12:10,S.color,R,s);x.restore()}
function renderTools(){const T=S.tool,el=$("#tools");let h='<div class="sec keep"><h2>Інструменти</h2><div class="grid3">'+TOOLS.map(t=>'<button class="tool" data-tool="'+t[0]+'" title="'+t[2]+' ('+t[3]+')" aria-pressed="'+(T===t[0])+'"><span aria-hidden="true">'+t[1]+'</span>'+t[2]+'</button>').join("")+'</div></div>';
  if(T==="fill")h+='<div class="sec wide"><h2>Фарба для заливки</h2><div class="paints">'+C.PAINT_ORDER.map(k=>'<button class="paint" data-paint="'+k+'" aria-pressed="'+(S.paint===k)+'"><canvas width="84" height="30" data-pp="'+k+'"></canvas>'+C.PAINTS[k].name+'</button>').join("")+'</div></div>';
  if(T==="brush")h+='<div class="sec wide"><h2>Пензель</h2><div class="paints">'+BRUSHES.filter(b=>b[0]!=="stars"||S.brush==="stars"||(window.SYLA&&SYLA.has("barvynka","sts"))).map(b=>'<button class="paint" data-brush="'+b[0]+'" aria-pressed="'+(S.brush===b[0])+'"><canvas width="84" height="30" data-bp="'+b[0]+'"></canvas>'+b[1]+'</button>').join("")+'</div></div>';
  if(["brush","eraser","line","shape"].includes(T)){const key=T==="line"||T==="shape"?"line":T==="eraser"?"eraser":"brush",v=S.sizes[key];
    h+='<div class="sec"><h2>Товщина</h2><div class="size"><input type="range" min="'+(T==="line"||T==="shape"?3:4)+'" max="'+(T==="line"||T==="shape"?30:120)+'" value="'+v+'" id="sz" aria-label="Товщина"><i aria-hidden="true"><b id="szDot" style="width:'+Math.min(40,v)+'px;height:'+Math.min(40,v)+'px"></b></i></div></div>'}
  if(T==="eraser")h+='<div class="sec"><h2>Що стирати</h2><div class="opts"><div class="seg"><button data-ew="paint" aria-pressed="'+(S.eraseWhat==="paint")+'">Фарбу</button><button data-ew="line" aria-pressed="'+(S.eraseWhat==="line")+'">Контури</button></div></div></div>';
  if(T==="line")h+='<p class="note">Малюй замкнені контури — потім розфарбуй їх заливкою. Так створюють свої розмальовки й персонажів. Колір контуру обери нижче.</p>';
  if(T==="shape")h+='<div class="sec"><h2>Фігура</h2><div class="seg">'+[["circle","⚪ Коло"],["rect","⬜ Прямокутник"],["tri","🔺 Трикутник"]].map(f=>'<button data-shape="'+f[0]+'" aria-pressed="'+(S.shape===f[0])+'">'+f[1]+'</button>').join("")+'</div><p class="note">Тягни пальцем по аркушу — вийде замкнений контур. Потім залий його кольором.</p></div>';
  if(T==="text")h+='<div class="sec"><h2>Розмір напису</h2><div class="seg">'+[[48,"Малий"],[72,"Середній"],[110,"Великий"]].map(f=>'<button data-tsz="'+f[0]+'" aria-pressed="'+(S.tsize===f[0])+'">'+f[1]+'</button>').join("")+'</div><p class="note">Торкнись аркуша там, де має бути напис, і впиши слово.</p></div>';
  if(T==="picker")h+='<p class="note">Торкнись малюнка — візьму звідти колір.</p>';
  if(T==="hand")h+='<p class="note">Тягни аркуш одним пальцем. Двома пальцями — збільшити чи зменшити.</p>';
  if(T==="sticker"){h+='<div class="sec wide"><h2>Наліпки й герої</h2><div class="stk">'+BP.ST.map(s=>'<button data-stk="'+s.id+'" aria-label="'+s.t+'"><img alt="" src="'+svgURL(s.svg)+'"></button>').join("")+'</div><h2>Мої персонажі</h2><div class="stk" id="myStk"><p class="note" style="grid-column:1/-1">Тут з\'являться твої герої. Намалюй і розфарбуй, а тоді натисни «🧑‍🎨 У Мої персонажі».</p></div></div>';setTimeout(renderMyStk)}
  h+='<button class="b toolsmore" data-act="more">'+(el.classList.contains("mini")?"⬆️ Фарби, товщина й дії":"⬇️ Згорнути панель")+'</button>';
  if(!["sticker","hand","eraser"].includes(T)){const LT=lineTool(T),col=LT?S.lcol:S.color;
    h+='<div class="sec keep"><h2>'+(LT?"Колір контуру":"Колір")+'</h2><div class="cur"><span class="now" style="background:'+col+'" aria-hidden="true"></span><span>'+(col==="#14161e"?"чорний":CNAME[col]||"свій колір")+'</span>'+(LT&&col!=="#14161e"?'<button class="b" data-col="#14161e">⚫ Чорний</button>':"")+'<label>🎯 Свій<input type="color" id="cpick" value="'+col+'"></label></div>'+
      '<div class="shades" aria-label="Відтінки">'+[.6,.35,0,-.25,-.45].map(k=>{const c=C.hex2rgb(col),m=k>0?C.mix(c,[255,255,255],k):C.mix(c,[0,0,0],-k),hx=C.rgb2hex(...m);return'<button class="sw" data-col="'+hx+'" style="background:'+hx+'" aria-label="Відтінок" aria-pressed="'+(hx===col)+'"></button>'}).join("")+'</div>'+
      (S.recent.length>1?'<h2>Нещодавні</h2><div class="pal">'+S.recent.map(c=>'<button class="sw" data-col="'+c+'" style="background:'+c+'" aria-label="'+(CNAME[c]||c)+'" aria-pressed="'+(c===col)+'"></button>').join("")+'</div>':"")+
      '<h2>Палітра</h2><div class="pal">'+PAL.map(p=>'<button class="sw" data-col="'+p[0]+'" style="background:'+p[0]+'" aria-label="'+p[1]+'" aria-pressed="'+(p[0]===col)+'"></button>').join("")+'</div></div>'}
  if(["fill","brush","line"].includes(T)){h+='<div class="sec"><h2>Чари</h2><div class="opts">'+
    (T==="brush"?'<label class="tg"><input type="checkbox" id="oClip" '+(S.clip?"checked":"")+'> Не виходити за лінії</label><label class="tg"><input type="checkbox" id="oPress" '+(S.pressure?"checked":"")+'> Сила натиску стилуса</label>':"")+
    '<div><div class="note" style="margin:0 0 4px">Симетрія (дзеркало)</div><div class="seg">'+SYMS.map(s=>'<button data-sym="'+s[0]+'" aria-pressed="'+(S.sym===s[0])+'">'+s[1]+'</button>').join("")+'</div></div>'+
    (T==="fill"&&page&&!["px","vy","blank","pxd"].includes(page.k)?'<button class="b'+(pix&&pix.auto?" main":"")+'" data-act="nums" aria-pressed="'+!!(pix&&pix.auto)+'">🔢 За номерами: '+(pix&&pix.auto?"увімкнено":"вимкнено")+'</button>':"")+
    (T==="fill"?'<div><div class="note" style="margin:0 0 4px">Закривати щілини в лініях</div><div class="seg">'+[0,1,2,3].map(g=>'<button data-gap="'+g+'" aria-pressed="'+(S.gap===g)+'">'+["Ні","Трохи","Так","Сильно"][g]+'</button>').join("")+'</div></div>':"")+'</div></div>'}
  h+='<div class="sec"><h2>Робота</h2><div class="opts"><label class="tg"><input type="checkbox" id="oPen" '+(S.penOnly?"checked":"")+'> Малювати лише стилусом (палець рухає аркуш)</label></div>'+
    '<div class="bottombar"><button class="b main" data-act="save">💾 Зберегти</button><button class="b" data-act="png">⬇️ PNG</button><button class="b" data-act="print">🖨️ Друк</button><button class="b" data-act="time">🎬 Таймлапс</button><button class="b" data-act="guide">📏 Герой для ігор</button><button class="b" data-act="hero">🧑‍🎨 У Мої персонажі</button><button class="b" data-act="d3">🧸 3D-герой</button><button class="b" data-act="anim">🎞️ Оживити</button><button class="b" data-act="share">📤 Поділитися</button><button class="b" data-act="skr">🎒 У рюкзак</button><button class="b" data-act="gal">🖼 На виставку класу</button><button class="b" data-act="restart">🗑️ Почати знову</button></div></div>';
  el.innerHTML=h;
  $$("[data-pp]").forEach(c=>paintPreview(c,c.dataset.pp));$$("[data-bp]").forEach(c=>brushPreview(c,c.dataset.bp));
  const sz=$("#sz");if(sz)sz.oninput=()=>{const key=S.tool==="line"||S.tool==="shape"?"line":S.tool==="eraser"?"eraser":"brush";S.sizes[key]=+sz.value;const d=$("#szDot");d.style.width=d.style.height=Math.min(40,+sz.value)+"px";saveSet()};
  const cp=$("#cpick");if(cp)cp.onchange=()=>setColor(cp.value);
  const bind=(id,k,f)=>{const x=$("#"+id);if(x)x.onchange=()=>{S[k]=x.checked;saveSet();f&&f()}};
  bind("oClip","clip");bind("oPress","pressure");bind("oPen","penOnly",()=>say(S.penOnly?"Тепер малює лише стилус, а пальцем можна рухати аркуш.":"Малювати можна і пальцем, і стилусом.","info"))}
$("#tools").addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;const d=b.dataset;
  if(d.tool){setTool(d.tool);return}if(d.paint){S.paint=d.paint;saveSet();renderTools();return}if(d.brush){S.brush=d.brush;saveSet();renderTools();return}
  if(d.col){setColor(d.col);return}if(d.sym){S.sym=d.sym;saveSet();renderTools();drawGuide();if(S.sym!=="0")say("Симетрія: пунктирні осі показують, де повториться малюнок. На збереженій картинці їх не буде.","info");return}
  if(d.gap){S.gap=+d.gap;saveSet();renderTools();if(!pix){reanalyze();updProg()}say(S.gap?"Заливка не протікатиме крізь маленькі щілини.":"Заливка йде точно по лініях.","info");return}
  if(d.ew){S.eraseWhat=d.ew;saveSet();renderTools();return}
  if(d.shape){S.shape=d.shape;saveSet();renderTools();return}if(d.tsz){S.tsize=+d.tsz;saveSet();renderTools();return}
  if(d.stk){const s=BP.ST.find(x=>x.id===d.stk);addSticker(svgURL(s.svg),s.t);return}
  if(d.my){idbGet("assets",+d.my).then(a=>a&&addSticker(URL.createObjectURL(a.png),a.name));return}
  if(d.skr){SKR.get(d.skr).then(r=>r&&SKR.url(r.id).then(u=>addSticker(u,r.name)));return}
  if(d.act)act(d.act)});
$("#legend").addEventListener("click",e=>{if(e.target.closest("[data-where]")){numsWhere();return}if(e.target.closest("[data-wand]")){numsWand();return}const b=e.target.closest("[data-leg]");if(!b)return;setColor(pix.legend[+b.dataset.leg].hex);if(S.tool!=="fill"&&S.tool!=="brush")setTool("fill")});
async function renderMyStk(){const box=$("#myStk");if(!box)return;const as=await idbAll("assets");
  /* герої й предмети з рюкзака: з інших середовищ і свої, покладені кнопкою «🎒 У рюкзак» (ті, що є в as, не повторюємо) */
  let sk=[];try{if(window.SKR)sk=(await SKR.list({kind:["hero","item"]})).filter(r=>r.from!=="barvynka"||!as.some(a=>a.name===r.name))}catch(e){}
  if(!as.length&&!sk.length)return;
  box.innerHTML=as.map(a=>'<button data-my="'+a.id+'" aria-label="'+esc(a.name)+'"><img alt=""></button>').join("")+sk.map(r=>'<button data-skr="'+r.id+'" aria-label="'+esc(r.name)+' з рюкзака"><img alt="" src="'+r.thumb+'"></button>').join("");as.forEach(a=>{const im=box.querySelector('[data-my="'+a.id+'"] img');if(im)im.src=URL.createObjectURL(a.png)})}

/* ---------- експорт ---------- */
function composite(o){o=o||{};const c=mk(o.w||W,o.h||H),x=c.getContext("2d"),k=(o.w||W)/W;x.scale(k,k);
  if(!o.transparent){x.fillStyle="#fff";x.fillRect(0,0,W,H)}
  if(o.transparent&&A&&A.bg&&!o.keepBg){const t=mk(W,H),tx=t.getContext("2d");tx.drawImage(cv.cPaint,0,0);const im=tx.getImageData(0,0,W,H),lab=A.label,bgs=new Uint8Array(A.regions.length+1);bgs[A.bg]=1;
    /* тло сторінки (велика ділянка на весь аркуш) теж прозоре, навіть якщо його розфарбували */
    if(hasInk&&!pix&&A.count<=1){/* герой намальований самим пензлем: контурів нема, тож тло шукаємо за мазками */const G=fillMap();for(let i=0;i<lab.length;i++)if(G.label[i]===G.bg)im.data[i*4+3]=im.data[i*4+3]*ink[i]/255}
    else{A.regions.forEach((r,id)=>{if(r&&r.x1-r.x0>W*.8&&r.y1-r.y0>H*.8)bgs[id]=1});for(let i=0;i<lab.length;i++)if(bgs[lab[i]])im.data[i*4+3]=0}tx.putImageData(im,0,0);x.drawImage(t,0,0)}
  else x.drawImage(cv.cPaint,0,0);
  if(!o.lineOnly&&pix&&o.hints)x.drawImage(cv.cHint,0,0);x.drawImage(hiOn?cHi:cv.cLine,0,0,W,H);if(!o.noStick)x.drawImage(cv.cStick,0,0);return c}
const toBlob=(c,t,q)=>new Promise(r=>c.toBlob(r,t||"image/png",q));
function download(blob,name){const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},4000)}
function titleNow(){const it=ITEMS.find(i=>JSON.stringify(i.spec)===JSON.stringify(page));return it?it.t:page&&page.k==="pxd"?"Мій піксель-код":page&&page.myMandala?"Моя мандала":page&&page.k==="blank"?"Мій малюнок":"Моя розмальовка"}
function printImg(url,or){const f=document.createElement("iframe");f.style.cssText="position:fixed;width:0;height:0;border:0;right:0;bottom:0";document.body.appendChild(f);
  const d=f.contentDocument;d.open();d.write('<!DOCTYPE html><html><head><title>Барвинка</title><style>@page{size:'+(or||"landscape")+';margin:10mm}body{margin:0}img{width:100%;height:auto;max-height:100vh;object-fit:contain}</style></head><body><img src="'+url+'"></body></html>');d.close();
  const im=d.querySelector("img");const go=()=>{f.contentWindow.focus();f.contentWindow.print();setTimeout(()=>f.remove(),2000)};im.complete?go():im.onload=go}
async function act(a){
  if(a==="png"){const b=await toBlob(composite());download(b,"barvynka-"+Date.now()+".png");say("Картинку збережено на пристрій.","ok");whatNext("Картинку збережено. Можна зробити з неї більше:",["space","film","box"]);return}
  if(a==="print"){openDlg('<h3 id="dlgH">🖨️ Що друкуємо?</h3><p>Можна надрукувати готовий малюнок або чисту розмальовку, щоб розфарбувати олівцями на папері.</p><div class="acts"><button class="b main" data-p="color">🎨 Мій кольоровий малюнок</button><button class="b" data-p="lines">✏️ Лише контури</button><button class="b" data-p="two">📄 Контури 2 на аркуш</button><button class="b" data-p="card">💌 Листівка «Вітаю!»</button><button class="b" data-p="puppet">✂️ Лялька-вирізанка</button><button class="b" data-x>Закрити</button></div>');return}
  if(a==="save"){await saveWork();return}
  if(a==="time"){openTimelapse();return}
  if(a==="guide"){heroGuide();return}if(a==="hero"){await saveHero();return}
  if(a==="share"){if(!window.SKR){say("Зачекай секунду і спробуй ще раз.","tip");return}SKR.shareDialog({img:composite(),name:titleNow(),env:"barvynka",url:location.origin+"/barvynka/"});return}
  if(a==="skr"){if(!window.SKR){say("Зачекай секунду і спробуй ще раз.","tip");return}const h=heroCrop();if(!h){say("Аркуш порожній. Спершу намалюй щось.","tip");return}const lay=stLayers();SKR.putDialog({img:composite(),bases:lay?{bg:composite({noStick:true})}:null,layers:lay?{bg:lay}:null,name:titleNow(),from:"barvynka",kinds:["bg","hero","item"],kind:"bg",clean:false}).then(id=>{if(id)EV("skr");if(id&&S.tool==="sticker")renderTools();if(id)whatNext("Робота в рюкзаку. Куди її візьмемо?",["film","game","space"],1)});return}
  if(a==="nums"){numsToggle();return}
  if(a==="anim"){openAnim();return}
  if(a==="more"){$("#tools").classList.toggle("mini");renderTools();return}
  if(a==="gal"){if(!window.GAL){say("Виставка класу працює на сайті urokinfo. Тут збережи PNG і покажи вчителю.","tip",4600);return}
    GAL.open({env:"barvynka",envName:"Барвинка",title:titleNow(),img:composite(),onSent(){award("gal")}});return}
  if(a==="d3"){const h=heroCrop();if(!h){say("Аркуш порожній. Спершу розфарбуй героя.","tip");return}open3D(h,titleNow());return}
  if(a==="restart"){openDlg('<h3 id="dlgH">🗑️ Почати знову?</h3><p>Усі фарби й наліпки з цього аркуша зникнуть. Лінії розмальовки залишаться.</p><div class="acts"><button class="b main" data-restart>Так, почати знову</button><button class="b" data-x>Ні, залишити</button></div>');return}}
async function saveWork(){const th=composite({w:320,h:240});const thumb=await toBlob(th,"image/jpeg",.82),paint=await toBlob(cv.cPaint),
  custom=!["svg","mandala","px","vy","url","pxd"].includes(page.k),line=custom||lineDirty?await toBlob(cv.cLine):null;
  const rec={ink:await inkBlob(),title:titleNow(),date:Date.now(),spec:custom?{k:"img"}:page,paint,line,thumb,stickers:JSON.parse(JSON.stringify(stickers)),filled:[...filled],pixDone:pix?[...pix.done]:null,nums:!!(pix&&pix.auto)};
  if(workId)rec.id=workId;workId=await idbPut("works",rec);EV("save",{k:page.k});say("Збережено в «Мої роботи». Можна повернутися до неї будь-коли.","ok");whatNext("Малюнок збережено. Хочеш дати йому нове життя?",["space","film","game"]);if(S.cat==="mine")renderLib();if(Barvynka.embed)Barvynka.sendArt()}
function heroCrop(){const c=composite({transparent:true}),x=c.getContext("2d"),d=x.getImageData(0,0,W,H).data;let x0=W,y0=H,x1=-1,y1=-1;
  for(let y=0;y<H;y+=2)for(let X=0;X<W;X+=2)if(d[(y*W+X)*4+3]>16){if(X<x0)x0=X;if(X>x1)x1=X;if(y<y0)y0=y;if(y>y1)y1=y}
  if(x1<0)return null;x0=Math.max(0,x0-8);y0=Math.max(0,y0-8);x1=Math.min(W-1,x1+8);y1=Math.min(H-1,y1+8);const t=mk(x1-x0+1,y1-y0+1);t.getContext("2d").drawImage(c,x0,y0,t.width,t.height,0,0,t.width,t.height);return t}
function heroGuide(){const L=[["🤖","РобоАрена","стане роботом: колеса, ноги й зброю арена додасть сама"],["🎬","МультСтудія","ходитиме сценою: ноги мають бути внизу малюнка"],["🎮","ГраМайстерня і 🪖 Танкодром","бігатиме картою чи поїде на танку: малюй вигляд спереду"],["🚀","Космодиспетчер","сяде пілотом: голову й обличчя має бути добре видно"]];
 openDlg('<h3 id="dlgH">📏 Герой для ігор</h3><p style="font-size:17px;margin:0 0 6px">Щоб твій герой підійшов для ігор сайту, малюй його так:</p><ol style="font-size:17px;line-height:1.5;margin:0 0 8px;padding-left:22px"><li>👤 <b>Цілий</b>, від голови до ніг, і <b>стоїть</b>, а не лежить.</li><li>⬜ <b>Без фону</b>: фон аркуша не зафарбовуй, лиши білим.</li><li>📐 <b>Великий</b>: майже на весь аркуш, від верху до низу.</li><li>💾 Натисни «🧑‍🎨 У Мої персонажі»: Барвинка скаже, чи підходить герой, і покладе його в 🎒 рюкзак.</li></ol><p style="font-size:16px;margin:0 0 4px"><b>Що буде в іграх:</b></p><ul style="font-size:16px;line-height:1.45;margin:0;padding-left:22px">'+L.map(g=>'<li>'+g[0]+' <b>'+g[1]+'</b>: герой '+g[2]+'.</li>').join("")+'</ul><div class="acts"><button class="b main" data-gb>✏️ Малювати на чистому аркуші</button><button class="b" data-x>Закрити</button></div>');
 const b=$("[data-gb]");if(b)b.onclick=()=>{closeDlg();const m=$("#mBlank");if(m)m.click()}}
function arenaFit(c){/* чи підійде герой для РобоАрени: прозорий фон, не ширший за зріст удвічі, не крихітний */
  const w=c.width,h=c.height,d=c.getContext("2d").getImageData(0,0,w,h).data;let n=0;for(let i=3;i<d.length;i+=16)if(d[i]>40)n++;
  const a=(x,y)=>d[(y*w+x)*4+3]>200,corn=[a(0,0),a(w-1,0),a(0,h-1),a(w-1,h-1)].filter(Boolean).length;
  if(corn>=3)return{ok:false,why:"фон не прозорий: малюй героя без фону, а фон залиш білим"};
  if(w>h*1.8)return{ok:false,why:"герой занадто широкий: він має стояти, а не лежати"};
  if(n<80)return{ok:false,why:"героя замало видно: намалюй його більшим"};
  return{ok:true}}
async function saveHero(){const t=heroCrop();if(!t){say("Аркуш порожній. Спершу намалюй або розфарбуй героя.","tip");return}
  const png=await toBlob(t);openDlg('<h3 id="dlgH">🧑‍🎨 Новий персонаж</h3><p>Ось твій герой без фону. Він з\'явиться в наліпках і в 🎒 рюкзаку, тож його можна взяти в МультСтудію 3D та інші середовища.</p><img class="prev" style="object-fit:contain;aspect-ratio:auto;max-height:46dvh" alt="Твій персонаж" id="heroPrev"><p id="arFit" style="margin:6px 0;padding:8px 12px;border-radius:12px;font-weight:800;font-size:16px;line-height:1.35"></p><p><label>Ім\'я героя: <input id="heroName" maxlength="30" value="'+esc(titleNow())+'" style="font:800 18px var(--f-body);padding:8px;border-radius:10px;border:2px solid var(--line);background:var(--surface-2);color:var(--ink);width:min(320px,100%)"></label></p><div class="acts"><button class="b main" data-hero>💾 Зберегти героя</button><button class="b" data-herodl>⬇️ PNG без фону</button><button class="b" data-x>Скасувати</button></div>');
  $("#heroPrev").src=URL.createObjectURL(png);saveHero.png=png;const f=arenaFit(t),fp=$("#arFit");if(fp){fp.style.background=f.ok?"#d3f9d8":"#fff3bf";fp.style.color="#1b1e28";fp.textContent=f.ok?"✅ Підійде для ігор: РобоАрена, МультСтудія, ГраМайстерня, Космодиспетчер, Танкодром.":"⚠️ Для ігор поки не підійде: "+f.why+". Підказка: кнопка «📏 Герой для ігор»."}}

/* ---------- 3D-герой: малюнок «надувається», як кулька ---------- */
let v3=null;
async function loadThree(){if(loadThree.m)return loadThree.m;for(const u of["/site/vendor/three.module.min.js","vendor/three.module.min.js","https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.min.js"]){try{loadThree.m=await import(u);loadThree.u=u;return loadThree.m}catch(e){}}throw new Error("three")}
function heroMesh(t){const M=220,k=Math.min(1,M/Math.max(t.width,t.height)),w=Math.max(8,Math.round(t.width*k)),h=Math.max(8,Math.round(t.height*k)),c=mk(w,h),x=c.getContext("2d",{willReadFrequently:true});
  x.drawImage(t,0,0,w,h);const d=x.getImageData(0,0,w,h).data,N=w*h,op=new Uint8Array(N),lab=new Int32Array(N),comps=[];const op0=new Uint8Array(N);for(let i=0;i<N;i++)op0[i]=d[i*4+3]>60?1:0;
  /* рамку сторінки прибираємо одразу: інакше герой, що торкається її після зшивання, зливається з нею, а замість героя береться напис «Знайомся…» */
  {const fl=new Int32Array(N),fq=new Int32Array(N);let fid=0;for(let i=0;i<N;i++){if(!op0[i]||fl[i])continue;fid++;let qh=0,qt=0,x0=w,y0=h,x1=0,y1=0;fq[qt++]=i;fl[i]=fid;
    while(qh<qt){const p=fq[qh++],px=p%w,py=(p/w)|0;if(px<x0)x0=px;if(px>x1)x1=px;if(py<y0)y0=py;if(py>y1)y1=py;for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){const X=px+dx,Y=py+dy;if(X<0||Y<0||X>=w||Y>=h)continue;const o=Y*w+X;if(op0[o]&&!fl[o]){fl[o]=fid;fq[qt++]=o}}}
    if(x1-x0>w*.85&&y1-y0>h*.85&&qt<(x1-x0+1)*(y1-y0+1)*.25){const bd=Math.max(3,Math.round(Math.min(w,h)*.04));for(let j=0;j<qt;j++){const o=fq[j],px=o%w,py=(o/w)|0;if(px-x0<bd||x1-px<bd||py-y0<bd||y1-py<bd)op0[o]=0}
      /* що лишилось від рамки (смуга підпису внизу, лінія під написом) і лежить цілком у верхній чи нижній смузі — теж не герой */
      const rl=new Int32Array(N),rq=new Int32Array(N),ys=(y1-y0)*.16;for(let j=0;j<qt;j++){const s0=fq[j];if(!op0[s0]||rl[s0])continue;let a=0,b=0,ty=h,by=0;rq[b++]=s0;rl[s0]=1;
        while(a<b){const p=rq[a++],px=p%w,py=(p/w)|0;if(py<ty)ty=py;if(py>by)by=py;for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){const X=px+dx,Y=py+dy;if(X<0||Y<0||X>=w||Y>=h)continue;const o=Y*w+X;if(op0[o]&&!rl[o]&&fl[o]===fid){rl[o]=1;rq[b++]=o}}}
        if(by<y0+ys||ty>y1-ys)for(let k=0;k<b;k++)op0[rq[k]]=0}}}}
  /* зшиваємо дрібні щілини між частинами героя (кашкет, голова, лапи) */
  const R=Math.max(2,Math.round(Math.max(w,h)/80));for(let y=0;y<h;y++)for(let X=0;X<w;X++){if(!op0[y*w+X])continue;for(let dy=-R;dy<=R;dy++){const Y=y+dy;if(Y<0||Y>=h)continue;for(let dx=-R;dx<=R;dx++){const Z=X+dx;if(Z>=0&&Z<w&&dx*dx+dy*dy<=R*R)op[Y*w+Z]=1}}}
  /* частини малюнка: рамку сторінки пропускаємо, беремо найбільшого героя й усе, що всередині нього */
  const q=new Int32Array(N);for(let i=0;i<N;i++){if(!op[i]||lab[i])continue;const id=comps.length+1;let qh=0,qt=0,x0=w,y0=h,x1=0,y1=0,n=0;q[qt++]=i;lab[i]=id;
    while(qh<qt){const p=q[qh++],px=p%w,py=(p/w)|0;n++;if(px<x0)x0=px;if(px>x1)x1=px;if(py<y0)y0=py;if(py>y1)y1=py;
      for(const o of[p-1,p+1,p-w,p+w]){if(o<0||o>=N||(o===p-1&&px===0)||(o===p+1&&px===w-1))continue;if(op[o]&&!lab[o]){lab[o]=id;q[qt++]=o}}}comps.push({id,x0,y0,x1,y1,n,a:(x1-x0+1)*(y1-y0+1)})}
  if(!comps.length)return null;let cand=comps.filter(c=>!(c.x1-c.x0>w*.85&&c.y1-c.y0>h*.85));if(!cand.length)cand=comps;
  /* напис угорі й підпис унизу сторінки — не герой */
  {const nt=cand.filter(c=>{const ch=c.y1-c.y0+1,cw=c.x1-c.x0+1;return!(ch<h*.1&&cw>ch*3&&(c.y0<h*.18||c.y1>h*.82))});if(nt.length)cand=nt}cand.sort((a,b)=>b.a-a.a);const H0=cand[0];
  /* у героя беремо великі частини й шматочки контуру впритул до них; окремі зірочки, крапки й лапки поруч відкидаємо */
  const op1=new Uint8Array(N);for(let i=0;i<N;i++)op1[i]=d[i*4+3]>20&&lab[i]===H0.id?1:0;
  const lb2=new Int32Array(N),sz=[0];for(let i=0;i<N;i++){if(!op1[i]||lb2[i])continue;const id=sz.length;let qh=0,qt=0,n=0;q[qt++]=i;lb2[i]=id;
    while(qh<qt){const p=q[qh++],px=p%w,py=(p/w)|0;n++;for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){const X=px+dx,Y=py+dy;if(X<0||Y<0||X>=w||Y>=h)continue;const o=Y*w+X;if(op1[o]&&!lb2[o]){lb2[o]=id;q[qt++]=o}}}sz.push(n)}
  const dil=(src,r)=>{const o=new Uint8Array(N);for(let y=0;y<h;y++)for(let X=0;X<w;X++){if(!src[y*w+X])continue;for(let dy=-r;dy<=r;dy++){const Y=y+dy;if(Y<0||Y>=h)continue;for(let dx=-r;dx<=r;dx++){const Z=X+dx;if(Z>=0&&Z<w&&dx*dx+dy*dy<=r*r)o[Y*w+Z]=1}}}return o};
  const big=Math.max(...sz),thr=Math.max(12,big*.03),kept=new Uint8Array(sz.length);for(let k=1;k<sz.length;k++)kept[k]=sz[k]>=thr?1:0;
  const s0=new Uint8Array(N);for(let pass=0;pass<4;pass++){for(let i=0;i<N;i++)s0[i]=lb2[i]&&kept[lb2[i]]?1:0;const near=dil(s0,2);let add=0;
    for(let i=0;i<N;i++){const k=lb2[i];if(k&&!kept[k]&&near[i]){kept[k]=1;add++}}if(!add)break}
  for(let i=0;i<N;i++)s0[i]=lb2[i]&&kept[lb2[i]]?1:0;
  const sol=dil(s0,R);
  /* дірки всередині героя теж стають тілом (білі ділянки — білим кольором) */
  const out=new Uint8Array(N);let qt=0;const push=p=>{if(!sol[p]&&!out[p]){out[p]=1;q[qt++]=p}};for(let X=0;X<w;X++){push(X);push((h-1)*w+X)}for(let Y=0;Y<h;Y++){push(Y*w);push(Y*w+w-1)}
  for(let qh=0;qh<qt;qh++){const p=q[qh],px=p%w;if(px>0)push(p-1);if(px<w-1)push(p+1);if(p>=w)push(p-w);if(p<N-w)push(p+w)}
  {const o2=dil(out,R);for(let i=0;i<N;i++)out[i]=o2[i]&&!s0[i]?1:0}
  let bx0=w,by0=h,bx1=-1,by1=-1;for(let i=0;i<N;i++)if(!out[i]){const px=i%w,py=(i/w)|0;if(px<bx0)bx0=px;if(px>bx1)bx1=px;if(py<by0)by0=py;if(py>by1)by1=py}if(bx1<0)return null;
  bx0=Math.max(0,bx0-1);by0=Math.max(0,by0-1);bx1=Math.min(w-1,bx1+1);by1=Math.min(h-1,by1+1);const mw=bx1-bx0+1,mh=by1-by0+1,mask=new Uint8Array(mw*mh),mc=mk(mw,mh),mx2=mc.getContext("2d"),mi=mx2.createImageData(mw,mh);
  for(let y=0;y<mh;y++)for(let X=0;X<mw;X++){const v=out[(y+by0)*w+X+bx0]?0:255;mask[y*mw+X]=v;const o=(y*mw+X)*4;mi.data[o]=mi.data[o+1]=mi.data[o+2]=255;mi.data[o+3]=v}mx2.putImageData(mi,0,0);
  const sx=t.width/w,sy=t.height/h,tw=Math.round(mw*sx),th=Math.round(mh*sy),tex=mk(tw,th),tx=tex.getContext("2d");tx.imageSmoothingEnabled=false;tx.drawImage(mc,0,0,tw,th);tx.globalCompositeOperation="source-atop";
  tx.drawImage(t,-bx0*sx,-by0*sy);const m=C.inflate(mask,mw,mh,{k:.7});return m?{m,tex}:null}
function heroMesh3(t){const M=220,k=Math.min(1,M/Math.max(t.width,t.height)),w=Math.max(8,Math.round(t.width*k)),h=Math.max(8,Math.round(t.height*k)),c=mk(w,h),x=c.getContext("2d",{willReadFrequently:true});
  x.drawImage(t,0,0,w,h);const d=x.getImageData(0,0,w,h).data,m=new Uint8Array(w*h);for(let i=0;i<m.length;i++)m[i]=d[i*4+3]>127?255:0;return C.inflate(m,w,h,{k:.7})}
/* фарба виходить трохи за край фігури: інакше шов між передом і спиною стає прозорою щілиною */
function bleedTex(t){const W0=t.width,H0=t.height,b=mk(W0,H0),x=b.getContext("2d",{willReadFrequently:true}),n=Math.max(4,Math.ceil(Math.max(W0,H0)/220*2)+2);x.drawImage(t,0,0);x.globalCompositeOperation="destination-over";
  for(let r=1;r<=n;r++)for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,1],[1,-1],[-1,-1]])x.drawImage(t,dx*r,dy*r);
  const im=x.getImageData(0,0,W0,H0),d=im.data;for(let i=3;i<d.length;i+=4)if(d[i])d[i]=255;x.putImageData(im,0,0);return b}
function stop3D(){if(!v3)return;v3.stop=true;try{v3.r.dispose();v3.tex.dispose();v3.geo.dispose()}catch(e){}v3=null}
async function open3D(src,name,savedId){const hm=savedId?null:heroMesh(src),t=hm?hm.tex:src,m=C.heroMesh(t,{size:210})||(hm?hm.m:heroMesh3(src));if(!m){say("Не вийшло зробити 3D. Спробуй розфарбувати героя щільніше.","bad");return}
  const png=t.toBlob?await toBlob(t):null,tb=m.tex||bleedTex(t);open3D.cur={t,tb,m,png,name};
  openDlg('<h3 id="dlgH">🧸 '+esc(name)+' у 3D</h3><div id="g3" role="img" aria-label="Об\'ємний герой, якого можна крутити" style="width:100%;height:min(52dvh,440px);touch-action:none;border-radius:16px;background:radial-gradient(circle at 50% 40%,#fff,#dfe7f3);cursor:grab"></div>'+
    '<div class="spTurn" id="h3Turn"><label class="tg spOffL"><span class="spTL">↕ Вгору · вниз</span><input type="range" id="h3RX" min="-180" max="180" step="1" value="0" aria-label="Повернути героя вгору чи вниз"></label><label class="tg spOffL"><span class="spTL">↔ Вліво · вправо</span><input type="range" id="h3RY" min="-180" max="180" step="1" value="-29" aria-label="Повернути героя вліво чи вправо"></label></div><p class="note">Крути героя пальцем чи повзунками, збільшуй двома пальцями. Файл GLB відкривається в 3D-середовищах, Blender і на телефоні в AR.</p><div class="acts"><button class="b main" data-glb>⬇️ GLB для 3D-світів</button><button class="b" data-p3>🧊 Допрацювати в Просторі 3D</button>'+(savedId?'':'<button class="b" data-m3>💾 У Мої 3D-герої</button>')+'<button class="b" data-x>Закрити</button></div>');
  let T;try{T=await loadThree()}catch(e){$("#g3").innerHTML='<p class="note" style="padding:20px">3D-перегляд зараз недоступний, але GLB можна завантажити.</p>';return}
  const box=$("#g3");if(!box)return;const W3=box.clientWidth||600,H3=box.clientHeight||400;
  let r;try{r=new T.WebGLRenderer({antialias:true,alpha:true})}catch(e){if(window.IH3D)IH3D.card(box,{what:"покрутити 3D-героя",close:"Закрити"});else box.innerHTML='<p class="note" style="padding:20px">Цей пристрій не показує 3D, але GLB можна завантажити.</p>';return}r.setPixelRatio(Math.min(2,devicePixelRatio||1));r.setSize(W3,H3);r.outputColorSpace=T.SRGBColorSpace;box.appendChild(r.domElement);
  const sc=new T.Scene(),cam=new T.PerspectiveCamera(35,W3/H3,.01,50);cam.position.set(0,0,2.1);
  sc.add(new T.HemisphereLight(0xffffff,0xb8c4d8,1.6));const dl=new T.DirectionalLight(0xffffff,1.6);dl.position.set(1.2,1.6,2.2);sc.add(dl);const dl2=new T.DirectionalLight(0xffeedd,.6);dl2.position.set(-1.5,-.5,-1.5);sc.add(dl2);
  const geo=new T.BufferGeometry();geo.setAttribute("position",new T.BufferAttribute(m.pos,3));geo.setAttribute("uv",new T.BufferAttribute(m.uv,2));geo.setIndex(new T.BufferAttribute(m.idx,1));if(m.tex)geo.setAttribute("normal",new T.BufferAttribute(m.nrm=C.heroNormals(m),3));else geo.computeVertexNormals();
  const tex=new T.CanvasTexture(tb);tex.flipY=false;tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4;
  const mesh=new T.Mesh(geo,new T.MeshStandardMaterial({map:tex,roughness:.55,metalness:0,alphaTest:.1,side:T.DoubleSide}));const g=new T.Group();g.add(mesh);sc.add(g);
  v3={r,tex,geo,stop:false};const me=v3;let rx=0,ry=-.5,drag=null,last=performance.now(),idle=0;const pts=new Map();
  box.addEventListener("pointerdown",e=>{box.setPointerCapture(e.pointerId);pts.set(e.pointerId,[e.clientX,e.clientY]);drag=[e.clientX,e.clientY];idle=0});
  box.addEventListener("pointermove",e=>{if(!pts.has(e.pointerId))return;const p=pts.get(e.pointerId);
    if(pts.size===2){const o=[...pts.entries()].find(q=>q[0]!==e.pointerId)[1],d0=Math.hypot(p[0]-o[0],p[1]-o[1]),d1=Math.hypot(e.clientX-o[0],e.clientY-o[1]);if(d0>0)cam.position.z=Math.max(.9,Math.min(4,cam.position.z*d0/d1))}
    else{ry+=(e.clientX-p[0])*.012;rx=Math.max(-1.2,Math.min(1.2,rx+(e.clientY-p[1])*.01))}pts.set(e.pointerId,[e.clientX,e.clientY]);idle=0});
  const up=e=>{pts.delete(e.pointerId)};box.addEventListener("pointerup",up);box.addEventListener("pointercancel",up);
  box.addEventListener("wheel",e=>{e.preventDefault();cam.position.z=Math.max(.9,Math.min(4,cam.position.z*(e.deltaY>0?1.08:.93)))},{passive:false});
  const hRX=$("#h3RX"),hRY=$("#h3RY"),DG=Math.PI/180,wrapD=v=>{v=(v/DG)%360;if(v>180)v-=360;if(v<-180)v+=360;return Math.round(v)};let held=false;
  if(hRX)hRX.oninput=()=>{rx=+hRX.value*DG;held=true};if(hRY)hRY.oninput=()=>{ry=+hRY.value*DG;held=true};
  box.addEventListener("pointerdown",()=>{held=false});
  const loop=now=>{if(me.stop)return;const dt=Math.min(.05,(now-last)/1000);last=now;idle+=dt;if(!pts.size&&!held&&idle>1.2&&!RM)ry+=dt*.6;g.rotation.set(rx,ry,0);
    const a=document.activeElement;if(hRX&&a!==hRX){const v=wrapD(rx);if(+hRX.value!==v)hRX.value=v}if(hRY&&a!==hRY){const v=wrapD(ry);if(+hRY.value!==v)hRY.value=v}r.render(sc,cam);requestAnimationFrame(loop)};requestAnimationFrame(loop)}
async function glb3D(){const c=open3D.cur;if(!c)return;const png=await toBlob(c.tb||c.t);const bytes=C.glb(c.m,new Uint8Array(await png.arrayBuffer()),c.name);
  download(new Blob([bytes],{type:"model/gltf-binary"}),"geroi-3d-"+Date.now()+".glb");say("3D-героя завантажено. Його можна поставити в сцену чи гру.","ok")}
/* «Допрацювати в Просторі 3D»: окреме середовище /prostir-3d/ забирає GLB героя з IndexedDB «urokinfo-prostir» */
function toProstir(){const c=open3D.cur;if(!c)return;const w=window.open(window.SKR?SKR.href("/prostir-3d/#vid=barvynka"):"/prostir-3d/#vid=barvynka","_blank");
  (async()=>{const png=await toBlob(c.tb||c.t),bytes=C.glb(c.m,new Uint8Array(await png.arrayBuffer()),c.name);
    await new Promise(res=>{const r=indexedDB.open("urokinfo-prostir",1);r.onupgradeneeded=()=>r.result.createObjectStore("pass");r.onerror=()=>res();r.onsuccess=()=>{try{const tx=r.result.transaction("pass","readwrite");tx.objectStore("pass").put({bytes,name:c.name,t:Date.now()},"in");tx.oncomplete=tx.onerror=()=>res()}catch(e){res()}}});
    if(window.SKR)SKR.put({kind:"hero",name:c.name,from:"barvynka",img:c.t}).catch(()=>{});EV("3d");
    if(!w)location.href=window.SKR?SKR.href("/prostir-3d/#vid=barvynka"):"/prostir-3d/#vid=barvynka";else say("«"+c.name+"» полетів у Простір 3D (нова вкладка). Він теж лежить у 🎒 рюкзаку.","ok",4200)})()}
async function save3D(b){const c=open3D.cur;if(!c)return;EV("3d");const png=c.png||await toBlob(c.t),th=mk(240,240),x=th.getContext("2d"),k=Math.min(220/c.t.width,220/c.t.height);
  x.fillStyle="#eef3fa";x.fillRect(0,0,240,240);x.drawImage(c.t,(240-c.t.width*k)/2,(240-c.t.height*k)/2,c.t.width*k,c.t.height*k);
  await idbPut("models",{name:c.name,png,thumb:await toBlob(th,"image/jpeg",.85),date:Date.now()});b.disabled=true;b.textContent="✓ Збережено";say("Герой у «Мої роботи» → 🧸. Відкривай і крути будь-коли.","ok");if(S.cat==="mine")renderLib()}
async function openModel(id){const r=await idbGet("models",id);if(!r)return;const im=await loadImg(URL.createObjectURL(r.png)),t=mk(im.naturalWidth,im.naturalHeight);t.getContext("2d").drawImage(im,0,0);open3D(t,r.name,id)}

/* ---------- діалоги ---------- */
function openDlg(h){$("#dlgBox").innerHTML=h;$("#dlg").classList.add("on");const f=$("#dlgBox button,#dlgBox input");f&&f.focus()}
function closeDlg(){$("#dlg").classList.remove("on");$("#dlgBox").innerHTML="";stopReplay();stop3D();stopSpace();if(anim2){anim2.stop=true;anim2=null}}
$("#dlg").addEventListener("click",async e=>{if(e.target.id==="dlg"){closeDlg();return}const b=e.target.closest("button");if(!b)return;const d=b.dataset;
  if("x" in d){closeDlg();return}
  if("txtok" in d){const t=($("#txtIn").value||"").trim();closeDlg();if(t&&txtAt)drawText(t,txtAt);return}
  if(d.p){const c=d.p==="lines"?linesCanvas():d.p==="two"?printTwo():d.p==="card"?printCard():d.p==="puppet"?printPuppet():composite();if(!c){say("Аркуш порожній. Спершу розфарбуй героя.","tip");return}
    printImg(c.toDataURL("image/png"),d.p==="puppet"?"portrait":d.p==="lines"||d.p==="color"?(W<H?"portrait":"landscape"):"landscape");closeDlg();return}
  if("restart" in d){const keep=page;await openPage(keep,{quiet:true,keepTool:true});closeDlg();say("Аркуш знову чистий. Починаймо!","info");return}
  if("hero" in d){const name=($("#heroName").value||"Мій герой").trim();await idbPut("assets",{name,png:saveHero.png,date:Date.now()});closeDlg();EV("hero",{name});if(window.SKR)SKR.put({kind:"hero",name,from:"barvynka",img:saveHero.png}).catch(()=>{});say("«"+name+"» тепер у наліпках і в 🎒 рюкзаку — його можна взяти в МультСтудію.","ok");whatNext("«"+name+"» уже в рюкзаку. Що з ним зробимо?",["film","game","space"],1);if(S.tool==="sticker")renderTools();return}
  if("herodl" in d){download(saveHero.png,"personazh-"+Date.now()+".png");return}
  if("glb" in d){glb3D();return}if("p3" in d){toProstir();return}if("m3" in d){save3D(b);return}
  if(d.open){const w=await idbGet("works",+d.open);closeDlg();if(w)openWork(w);return}
  if(d.del){if(b.dataset.sure){await idbDel("works",+d.del);openMine()}else{b.dataset.sure=1;b.textContent="❓";b.setAttribute("aria-label","Точно видалити? Натисни ще раз");say("Натисни 🗑 ще раз, щоб видалити роботу.","tip")}return}
  if("replay" in d){startReplay();return}if("video" in d){recordVideo(b);return}
  if("photogo" in d){photoGo();return}if(d.pm){photoState.mode=d.pm;$$("[data-pm]").forEach(x=>x.setAttribute("aria-pressed",x.dataset.pm===d.pm));photoPreview();return}
  if("photopick" in d){$("#fileIn").click();return}
  if(d.am){anim2&&(anim2.mode=d.am);$$("[data-am]").forEach(x=>x.setAttribute("aria-pressed",x.dataset.am===d.am));return}
  if("avid" in d){animVideo(b);return}if("afr" in d){animFrames();return}if("askr" in d){animToSkr(b);return}if("tskr" in d){lapseToSkr(b);return}
  if(d.sm&&sp){sp.mode=d.sm;$$("[data-sm]").forEach(x=>x.setAttribute("aria-pressed",x.dataset.sm===d.sm));$("#sp3").style.cursor=d.sm==="move"?"grab":d.sm==="draw"||d.sm==="shape"?"crosshair":"pointer";$("#spSh").style.display=d.sm==="shape"?"":"none";const pw=$("#spPlW");if(pw)pw.style.display=d.sm==="draw"||d.sm==="shape"?"":"none";sp.helper&&sp.helper();return}
  if(d.pl&&sp){sp.setPl(d.pl);return}
  if(d.sh&&sp){sp.sh=d.sh;$$("[data-sh]").forEach(x=>x.setAttribute("aria-pressed",x.dataset.sh===d.sh));return}
  if(d.sc&&sp){sp.col=d.sc;$$("[data-sc]").forEach(x=>x.setAttribute("aria-pressed",x.dataset.sc===d.sc));return}
  if(d.st&&sp){sp.th=+d.st;$$("[data-st]").forEach(x=>x.setAttribute("aria-pressed",x.dataset.st===d.st));return}
  if(d.sa&&sp){if(d.sa==="undo")sp.undo();else if(d.sa==="redo")sp.redo();else if(d.sa==="clear")sp.clear(b);else if(d.sa==="look")sp.look();else if(d.sa==="file"){const f=$("#spFile");if(f)f.click()}
    else if(d.sa==="fromskr"){if(!window.SKR){say("Зачекай секунду і спробуй ще раз.","tip");return}SKR.pick({kinds:["hero","item","bg"],title:"🎒 Взяти в Простір 3D"}).then(r0=>{if(!r0||!sp)return;const u=URL.createObjectURL(r0.blob);sp.addImage(u,r0.name).then(()=>setTimeout(()=>URL.revokeObjectURL(u),4000))})}else if(d.sa==="glb"){if(sp.strokes.length){spaceGLB();whatNext("3D-модель збережено. Її можна поставити в гру чи мультик:",["game","film","box"])}else spaceGLB()}
    else if(d.sa==="skr")spaceSkr();
    else if(d.sa==="png"){const t=spaceShot();if(!t){say("Спершу намалюй щось у просторі.","tip");return}t.toBlob(bl=>download(bl,"prostir-"+Date.now()+".png"));whatNext("Картинку збережено. Поклади героя в рюкзак, і він оживе в мультику чи грі.",["film","game"])}return}
  if(d.mn){const m=d.mn;closeDlg();if(m==="color")$("#mColor").click();else if(m==="blank")$("#mBlank").click();else if(m==="mine")openMine();else if(m==="space")openSpace();else if(m==="fit")fitView();
    else if(m==="snd")$("#bSnd").click();else if(m==="mus")$("#bMus").click();else if(m==="badge")openBadges();else if(m==="theme")$("#bTheme").click();else if(m==="help")$("#bHelp").click();else if(m==="home")location.href="/";return}});
async function openWork(w){const spec=w.spec&&w.spec.k!=="img"?w.spec:{k:"img",line:w.line};await openPage(spec,{workId:w.id,ink:w.ink,line:w.line,paint:w.paint,stickers:w.stickers,filled:w.filled,pixDone:w.pixDone,nums:w.nums,quiet:true,keepTool:true});say("Відкрила «"+(w.title||"Моя робота")+"». Продовжуй!","info")}
async function openMine(){const ws=await idbAll("works");ws.sort((a,b)=>b.date-a.date);
  openDlg('<h3 id="dlgH">🖼️ Мої роботи</h3>'+(ws.length?'<div class="gal">'+ws.map(w=>'<div class="th" style="cursor:default"><button class="b" data-open="'+w.id+'" style="padding:0;border:0;box-shadow:none;display:block;background:#fff;width:100%"><img alt="" data-wt="'+w.id+'"></button><span>'+esc(w.title||"Моя робота")+'<br>'+new Date(w.date).toLocaleDateString("uk-UA")+'</span><button class="b ic del" data-del="'+w.id+'" aria-label="Видалити роботу">🗑️</button></div>').join("")+'</div>':'<p class="empty">Поки що немає збережених робіт. Розфарбуй щось і натисни «💾 Зберегти».</p>')+'<div class="acts"><button class="b" data-x>Закрити</button></div>');
  ws.forEach(w=>{const im=$('[data-wt="'+w.id+'"]');if(im&&w.thumb)im.src=URL.createObjectURL(w.thumb)})}

/* ---------- з фото / своя картинка ---------- */
const photoState={img:null,mode:"photo",detail:5};
function openPhoto(mode){photoState.mode=mode;photoState.img=null;
  openDlg('<h3 id="dlgH">'+(mode==="photo"?"📷 Розмальовка з фото":"🖼️ Своя картинка")+'</h3><p>'+(mode==="photo"?"Обери фото — Барвинка знайде контури й зробить з нього розмальовку.":"Обери готову розмальовку (чорні лінії на білому) — і розфарбовуй її тут.")+'</p>'+
  '<div class="seg" style="margin-bottom:8px"><button data-pm="photo" aria-pressed="'+(mode==="photo")+'">Фото → контури</button><button data-pm="lines" aria-pressed="'+(mode==="lines")+'">Це вже розмальовка</button><button data-pm="pix" aria-pressed="'+(mode==="pix")+'">🟩 Піксель-код</button></div>'+
  '<canvas class="prev" id="phPrev" width="480" height="360"></canvas><div id="phDet" '+(mode==="photo"?"":"hidden")+'><p><label>Деталі: <input type="range" min="1" max="10" value="'+photoState.detail+'" id="phD" style="width:min(320px,70%);accent-color:var(--c)"></label></p></div>'+
  '<div class="acts"><button class="b" data-photopick>📂 Обрати картинку</button><button class="b main" data-photogo disabled id="phGo">🎨 Розфарбувати</button><button class="b" data-x>Скасувати</button></div>');
  const pc=$("#phPrev").getContext("2d");pc.fillStyle="#fff";pc.fillRect(0,0,480,360);pc.fillStyle="#5b6578";pc.font="700 18px Nunito,sans-serif";pc.textAlign="center";pc.fillText("Тут з'явиться попередній перегляд",240,185);
  $("#phD").oninput=e=>{photoState.detail=+e.target.value;photoPreview()};setTimeout(()=>$("#fileIn").click(),60)}
function photoPreview(){if(!photoState.img||!$("#phPrev"))return;$("#phDet").hidden=photoState.mode==="lines";
  if(photoState.mode==="pix"){const d=photoPix(photoState.img,photoState.detail);photoState.pd=d;const R0=d.rows.length,Cn=d.rows[0].length,c=$("#phPrev").getContext("2d"),cs=Math.min(470/Cn,350/R0),ox=(480-cs*Cn)/2,oy=(360-cs*R0)/2;
    c.fillStyle="#fff";c.fillRect(0,0,480,360);for(let r=0;r<R0;r++)for(let q=0;q<Cn;q++){const ch=d.rows[r][q];c.fillStyle=ch==="."?"#fff":d.col[ch][0];c.fillRect(ox+q*cs,oy+r*cs,cs,cs);c.strokeStyle="#0002";c.strokeRect(ox+q*cs,oy+r*cs,cs,cs)}
    $("#phGo").disabled=false;$("#phGo").textContent="🟩 Розгадувати код";return}
  $("#phGo").textContent="🎨 Розфарбувати";const a=imageToAlpha(photoState.img,photoState.mode,photoState.detail,480,360),c=$("#phPrev").getContext("2d"),im=c.createImageData(480,360);
  for(let i=0;i<a.length;i++){const v=255-a[i];im.data[i*4]=im.data[i*4+1]=im.data[i*4+2]=v;im.data[i*4+3]=255}c.putImageData(im,0,0);$("#phGo").disabled=false}
$("#fileIn").addEventListener("change",async e=>{const f=e.target.files[0];e.target.value="";if(!f)return;
  try{photoState.img=await loadImg(URL.createObjectURL(f));if(!$("#phPrev"))openPhoto("lines");photoPreview()}catch(err){say("Цей файл не вдалося відкрити як картинку.","bad")}});
async function photoGo(){const img=photoState.img,mode=photoState.mode,pd=photoState.pd;closeDlg();say("Перетворюю картинку на розмальовку…","info",2000);await new Promise(r=>setTimeout(r,40));
  if(mode==="pix"){await openPage({k:"pxd",d:pd||photoPix(img,photoState.detail)},{quiet:true});say("Кожне число — колір. Обери колір у підказці вгорі й розгадуй свій піксель-код!","ok",4600);return}
  if(mode==="lines"){await openPage({k:"pimg",img},{quiet:true});page={k:"img"};say("Готово! Розфарбовуй свою розмальовку.","ok");return}
  setSheet(...sheetFor(img.naturalWidth||img.width,img.naturalHeight||img.height));const alpha=imageToAlpha(img,photoState.mode,photoState.detail);await openPage({k:"alpha",alpha},{quiet:true});page={k:"img"};say("Готово! Тепер розфарбовуй. Якщо ліній забагато — спробуй менше деталей.","ok")}

/* ---------- таймлапс ---------- */
let snapT=0;
function snapFrame(){clearTimeout(snapT);snapT=setTimeout(async()=>{const b=await toBlob(composite({w:480,h:360}),"image/jpeg",.78);if(!b)return;frames.push(b);if(frames.length>480)frames=frames.filter((_,i)=>i%2===0||i===frames.length-1)},60)}
let replay=null;
function openTimelapse(){if(frames.length<2){say("Таймлапс з'явиться, коли ти зробиш кілька кроків малюнка.","tip");return}
  const canRec=!!(window.MediaRecorder&&HTMLCanvasElement.prototype.captureStream);
  openDlg('<h3 id="dlgH">🎬 Як народжувався малюнок</h3><canvas class="prev" id="tl" width="960" height="720" aria-label="Відео-таймлапс малюнка"></canvas><p class="note" style="margin:8px 0 0">Кроків: '+frames.length+'. Кадри можна покласти в рюкзак, і в МультСтудії 3D малюнок з\'являтиметься на сцені крок за кроком.</p><div class="acts"><button class="b" data-replay>▶️ Ще раз</button><button class="b" data-tskr>🎒 Кадри в рюкзак</button>'+(canRec?'<button class="b main" data-video>⬇️ Зберегти відео</button>':"")+'<button class="b" data-x>Закрити</button></div>');startReplay()}
function stopReplay(){if(replay){replay.stop=true;replay=null}}
async function startReplay(onFrame){stopReplay();const c=$("#tl");if(!c)return;const x=c.getContext("2d"),my={stop:false};replay=my;const bms=[];
  for(const f of frames)bms.push(await createImageBitmap(f));const dt=Math.max(60,Math.min(260,5200/bms.length));
  return new Promise(res=>{let i=0;const tick=()=>{if(my.stop){res();return}const k=Math.min(i,bms.length-1);x.drawImage(bms[k],0,0,960,720);
    x.fillStyle="rgba(255,255,255,.85)";x.fillRect(16,666,170,38);x.fillStyle="#18202f";x.font="800 20px Nunito,sans-serif";x.fillText("🌸 Барвинка",28,692);onFrame&&onFrame();
    i++;if(i<bms.length+Math.round(1600/dt))setTimeout(tick,dt);else res()};tick()})}
async function recordVideo(btn){const c=$("#tl");const types=["video/mp4;codecs=avc1","video/mp4","video/webm;codecs=vp9","video/webm"],type=types.find(t=>MediaRecorder.isTypeSupported&&MediaRecorder.isTypeSupported(t));
  if(!type){say("Цей браузер не вміє записувати відео. Збережи PNG.","tip");return}
  btn.disabled=true;btn.textContent="⏺ Записую…";const rec=new MediaRecorder(c.captureStream(30),{mimeType:type,videoBitsPerSecond:4e6}),chunks=[];rec.ondataavailable=e=>e.data.size&&chunks.push(e.data);
  const done=new Promise(r=>rec.onstop=r);rec.start(200);await startReplay();rec.stop();await done;award("video");download(new Blob(chunks,{type:type.split(";")[0]}),"barvynka-timelapse."+(type.includes("mp4")?"mp4":"webm"));btn.disabled=false;btn.textContent="⬇️ Зберегти відео";say("Відео збережено!","ok")}

/* ---------- сховище (IndexedDB) ---------- */
let dbp=null;
function db(){if(dbp)return dbp;dbp=new Promise((ok,no)=>{const r=indexedDB.open("barvynka",2);r.onupgradeneeded=()=>{const d=r.result;["works","assets","models"].forEach(n=>d.objectStoreNames.contains(n)||d.createObjectStore(n,{keyPath:"id",autoIncrement:true}));d.objectStoreNames.contains("state")||d.createObjectStore("state")};r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)});return dbp}
const tx=(st,mode,fn)=>db().then(d=>new Promise((ok,no)=>{const t=d.transaction(st,mode),s=t.objectStore(st),q=fn(s);t.oncomplete=()=>ok(q&&q.result);t.onerror=()=>no(t.error)})).catch(()=>null);
const idbPut=(st,v)=>tx(st,"readwrite",s=>s.put(v));
const idbGet=(st,k)=>tx(st,"readonly",s=>s.get(k));
const idbDel=(st,k)=>tx(st,"readwrite",s=>s.delete(k));
const idbAll=st=>tx(st,"readonly",s=>s.getAll()).then(v=>v||[]);
let saveT=0;
/* now — зберегти одразу: батьківська сторінка може закрити вікно відразу після «Готово» */
function autosave(now){clearTimeout(saveT);saveT=setTimeout(async()=>{if(!page)return;try{
  const custom=!["svg","mandala","px","vy","url","blank","pxd"].includes(page.k);
  const rec={ink:await inkBlob(),spec:custom?{k:"img"}:page,paint:await toBlob(cv.cPaint),line:custom||lineDirty?await toBlob(cv.cLine):null,stickers,filled:[...filled],pixDone:pix?[...pix.done]:null,nums:!!(pix&&pix.auto),workId,date:Date.now()};
  await tx("state","readwrite",s=>s.put(rec,"cur"))}catch(e){}},now===true?0:2500)}
async function restore(){if(window.BVTask){try{if(await BVTask.start())return}catch(e){}}
  /* урок «Герой за одне заняття»: ?embed=1&arkush=chystyi — чистий аркуш, інакше готовий контур із /heroi/kontury/ */
  {const q=new URLSearchParams(location.search),a=q.has("embed")&&q.get("arkush");if(a){if(a==="chystyi"){setMode("blank");await openPage({k:"blank"});if(S.tool!=="line")setTool("line")}else await openPage({k:"url",url:"/heroi/kontury/"+a.replace(/[^a-z]/g,"")+".svg"});if(narrow())libOpen(false);return}}
const r=await tx("state","readonly",s=>s.get("cur"));
  if(r&&r.spec){const spec=r.spec.k==="img"?{k:"img",line:r.line}:r.spec;if(spec.k!=="img"||spec.line){await openPage(spec,{ink:r.ink,line:r.line,paint:r.paint,stickers:r.stickers,filled:r.filled,pixDone:r.pixDone,nums:r.nums,workId:r.workId,quiet:true,keepTool:true});say("Продовжуємо з того місця, де ти зупинився.","info");return}}
  await openPage({k:"svg",id:"bulbyk"})}

/* ---------- шапка ---------- */
function setMode(m){[["mColor","color"],["mBlank","blank"],["mMine","mine"],["mSpace","space"]].forEach(([id,k])=>$("#"+id).setAttribute("aria-pressed",m===k))}
function libOpen(on){const l=$("#lib");l.classList.toggle("shut",!on);$("#bLib").setAttribute("aria-expanded",on);
  /* на вузькому екрані бібліотека — шухляда поверх аркуша: темне тло й «✕» її закривають */
  let bg=$("#libBg");if(on&&narrow()){if(!bg){bg=document.createElement("div");bg.id="libBg";bg.setAttribute("aria-hidden","true");bg.onclick=()=>libOpen(false);l.before(bg)}}else if(bg)bg.remove();
  setTimeout(fitView,230)}
const narrow=()=>innerWidth<=1000||(innerWidth<=1400&&!!window.matchMedia&&matchMedia("(pointer:coarse)").matches);
/* вікно стало ширшим чи вужчим (поворот, зум браузера): бібліотека сама повертається на місце */
let wasNarrow=narrow();addEventListener("resize",()=>{const n=narrow();if(n===wasNarrow)return;wasNarrow=n;const shut=$("#lib").classList.contains("shut");if(!n&&shut)libOpen(true);else if(n&&!shut)libOpen(false)});
$("#bLib").onclick=()=>libOpen($("#lib").classList.contains("shut"));$("#bLibX").onclick=()=>libOpen(false);addEventListener("keydown",e=>{if(e.key==="Escape"&&narrow()&&!$("#lib").classList.contains("shut"))libOpen(false)});
$("#mColor").onclick=()=>{setMode("color");libOpen(true);if(page&&page.k==="blank")openPage({k:"svg",id:"bulbyk"})};
$("#mBlank").onclick=()=>{setMode("blank");openPage({k:"blank"});if(narrow())libOpen(false)};
$("#mMine").onclick=()=>{openMine()};$("#mSpace").onclick=()=>{openSpace()};
$("#bSnd").onclick=()=>{S.snd=!S.snd;saveSet();updSound();if(S.snd)sfx("pop")};
$("#bMus").onclick=()=>{S.mus=!S.mus;saveSet();updSound();music(S.mus);say(S.mus?"Тиха музика грає. Натисни 🎵 ще раз, щоб вимкнути.":"Музику вимкнено.","info",2200)};
$("#bBadge").onclick=openBadges;$("#bMenu").onclick=openMenu;
$("#bUndo").onclick=doUndo;$("#bRedo").onclick=doRedo;$("#bZi").onclick=()=>zoomAt(1.25);$("#bZo").onclick=()=>zoomAt(.8);$("#bFit").onclick=$("#vFit").onclick=fitView;
$("#bTheme").onclick=()=>{const dark=document.documentElement.dataset.theme?document.documentElement.dataset.theme==="dark":matchMedia("(prefers-color-scheme: dark)").matches;
  document.documentElement.dataset.theme=dark?"light":"dark";try{localStorage.setItem("bv-theme",document.documentElement.dataset.theme)}catch(e){}};
$("#bHelp").onclick=()=>openDlg('<h3 id="dlgH">❔ Як користуватися Барвинкою</h3><ul class="help">'+
  '<li><b>'+BUCKET+' Заливка</b> — торкнись ділянки, і вона заллється обраною фарбою. Лінії завжди лишаються зверху.</li>'+
  '<li><b>Фарби</b>: акварель розтікається, олівець лягає штрихами, об\'ємна робить опуклість, метал блищить, а горошок, смужки й зірочки — це візерунки.</li>'+
  '<li><b>🖌️ Пензель</b> з галочкою «Не виходити за лінії» малює лише в тій ділянці, з якої почав.</li>'+
  '<li><b>Два пальці</b> — збільшити, зменшити й посунути аркуш. <b>🔲 Увесь малюнок</b> — повернутись. <b>Тап двома пальцями</b> — скасувати, <b>трьома</b> — повторити.</li>'+
  '<li><b>Стилус</b>: сильніше натиснеш — товща лінія. Галочка «Лише стилусом» дозволяє спирати долоню на екран.</li>'+
  '<li><b>Симетрія</b> повторює кожен рух дзеркально — так легко малювати мандали й метеликів.</li>'+
  '<li><b>🔢 За номерами</b> (у заливці, розділ «Чари») ставить числа на будь-яку розмальовку. Обери колір угорі, а <b>🔍 Де ще?</b> підсвітить ділянки, які залишились. <b>🪄 Паличка</b> 3 рази за малюнок розфарбує весь колір сама.</li>'+
  '<li><b>🧸 3D-герой</b> робить із розфарбованого героя об\'ємну фігурку. Її можна крутити й завантажити файлом GLB для 3D-середовищ.</li>'+
  '<li><b>✒️ Контур</b> на чистому аркуші — створи свою розмальовку чи героя. <b>🧑‍🎨 У Мої персонажі</b> зберігає героя без фону, і його можна ставити як наліпку в інші сцени.</li>'+
  '<li><b>Піксель-код</b>: кожне число — це колір. Так комп\'ютер зберігає картинки: кожна клітинка-піксель має свій номер кольору.</li>'+
  '<li><b>Симетрія 12 і 16</b> та <b>🌀 Своя мандала</b>: пунктирні осі показують, де повториться візерунок. На збереженій картинці їх немає.</li>'+
  '<li><b>Пензель «Палець»</b> розмазує фарбу, як справжній палець: так роблять плавні переходи кольорів.</li>'+
  '<li><b>📷 З фото → 🟩 Піксель-код</b> перетворює будь-яке фото на розмальовку з числами-кольорами.</li>'+
  '<li><b>🎞️ Оживити</b>: герой стрибає, гойдається чи танцює. Збережи відео або кадри для МультСтудії.</li>'+
  '<li><b>🧊 Простір 3D</b>: малюй об\'ємними лініями прямо в повітрі, крути й зберігай модель GLB.</li>'+
  '<li><b>🐞 Малюємо разом</b>: Бульбик крок за кроком. Обводь пунктир контуром і тисни «Далі».</li>'+
  '<li><b>🖨️ Друк</b>: листівка «Вітаю!», лялька-вирізанка з підставкою або дві розмальовки на аркуші.</li>'+
  '<li><b>☀️ Картинка дня</b> щодня нова, а <b>🏅 значки</b> з\'являються за твої вміння. <b>🖼 На виставку класу</b> надсилає малюнок учителю.</li>'+
  '<li><b>На комп\'ютері</b>: колесо миші — зум, <span class="kbd">F</span> заливка, <span class="kbd">B</span> пензель, <span class="kbd">L</span> контур, <span class="kbd">E</span> гумка, <span class="kbd">I</span> піпетка, <span class="kbd">S</span> наліпки, <span class="kbd">[</span> <span class="kbd">]</span> товщина, <span class="kbd">+</span> <span class="kbd">−</span> <span class="kbd">0</span> зум, пробіл — рухати аркуш, <span class="kbd">Ctrl+Z</span> / <span class="kbd">Ctrl+Y</span> — скасувати й повторити, <span class="kbd">?</span> — ця довідка.</li></ul><div class="acts"><button class="b main" data-x>Зрозуміло</button></div>');

$("#lib").addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;const d=b.dataset;
  if(d.cat){S.cat=d.cat;saveSet();renderLib();return}if(d.lv!=null){S.lv=+d.lv;saveSet();renderLib();return}
  if(d.it!=null){setMode("color");openPage(ITEMS[+d.it].spec);if(narrow())libOpen(false);return}
  if(d.model){openModel(+d.model);return}
  if(d.work){idbGet("works",+d.work).then(w=>{if(w){openWork(w);if(narrow())libOpen(false)}});return}
  if(b.id==="bPhoto"){openPhoto("photo");return}if(b.id==="bFile"){openPhoto("lines");return}
  if(b.id==="bOwn"){setMode("blank");openPage({k:"blank"},{quiet:true}).then(()=>{setTool("line");say("Малюй замкнені контури своєї розмальовки, а тоді розфарбуй заливкою.","info",4500)});if(narrow())libOpen(false);return}
  if(b.id==="bMyMandala"){myMandala();if(narrow())libOpen(false);return}
  if(b.id==="bTrace"){startTrace();if(narrow())libOpen(false);return}
  if(b.id==="bDay"){const it=dayItem();if(it){setMode("color");openPage(it.spec);if(narrow())libOpen(false)}return}
  if(b.id==="bMandala"){const lv=S.lv||2;setMode("color");openPage({k:"mandala",seed:(Math.random()*90000|0)+100,lv});if(narrow())libOpen(false)}});

/* ---------- осі симетрії (не потрапляють у малюнок) ---------- */
function drawGuide(){xG.clearRect(0,0,W,H);if(trace){drawTrace();return}
  if(S.sym==="0"||!["fill","brush","line","eraser"].includes(S.tool))return;const cx=W/2,cy=H/2,R=Math.hypot(W,H);
  xG.save();xG.lineWidth=3;xG.setLineDash([14,12]);xG.strokeStyle="rgba(91,60,196,.38)";xG.beginPath();
  if(S.sym==="m"){xG.moveTo(cx,0);xG.lineTo(cx,H)}else if(S.sym==="4"){xG.moveTo(cx,0);xG.lineTo(cx,H);xG.moveTo(0,cy);xG.lineTo(W,cy)}
  else{const n=+S.sym;for(let k=0;k<n;k++){const a=k*Math.PI/n-Math.PI/2;xG.moveTo(cx-Math.cos(a)*R,cy-Math.sin(a)*R);xG.lineTo(cx+Math.cos(a)*R,cy+Math.sin(a)*R)}}
  xG.stroke();xG.setLineDash([]);xG.fillStyle="rgba(91,60,196,.55)";xG.beginPath();xG.arc(cx,cy,7,0,7);xG.fill();xG.restore()}

/* ---------- пензель «Палець»: розмазує фарбу ---------- */
const smT=mk(8,8),smX=smT.getContext("2d");
function smudgeSeg(ctx,src,x0,y0,x1,y1,w,mask){const r=Math.max(4,Math.round(w*.5)),D=r*2,len=Math.hypot(x1-x0,y1-y0),n=Math.max(1,Math.ceil(len/Math.max(1,r*.22)));
  if(smT.width!==D){smT.width=smT.height=D}let px=x0,py=y0;
  for(let i=1;i<=n;i++){const t=i/n,x=x0+(x1-x0)*t,y=y0+(y1-y0)*t;smX.globalCompositeOperation="copy";smX.drawImage(src,Math.round(px-r),Math.round(py-r),D,D,0,0,D,D);
    smX.globalCompositeOperation="destination-in";const g=smX.createRadialGradient(r,r,0,r,r,r);g.addColorStop(0,"rgba(0,0,0,.62)");g.addColorStop(.7,"rgba(0,0,0,.35)");g.addColorStop(1,"rgba(0,0,0,0)");smX.fillStyle=g;smX.fillRect(0,0,D,D);
    if(mask){smX.drawImage(mask,Math.round(x-r),Math.round(y-r),D,D,0,0,D,D)}
    smX.globalCompositeOperation="source-over";ctx.drawImage(smT,Math.round(x-r),Math.round(y-r));px=x;py=y}}

/* ---------- звуки й тиха музика (синтез, без файлів) ---------- */
let AC=null,musT=0,musStep=0;
function ac(){if(!AC){const K=window.AudioContext||window.webkitAudioContext;if(!K)return null;AC=new K()}if(AC.state==="suspended")AC.resume();return AC}
function tone(f,t0,d,type,vol,f2){const a=ac();if(!a)return;const o=a.createOscillator(),g=a.createGain(),t=a.currentTime+(t0||0);o.type=type||"sine";o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+d);
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol||.12,t+.015);g.gain.exponentialRampToValueAtTime(.0005,t+d);o.connect(g).connect(a.destination);o.start(t);o.stop(t+d+.05)}
function sfx(k){if(!S.snd)return;try{
  if(k==="fill"){tone(330,0,.18,"sine",.12,660)}
  else if(k==="pop"){tone(520,0,.08,"triangle",.1,880)}
  else if(k==="undo"){tone(440,0,.09,"sine",.07,300)}
  else if(k==="no"){tone(220,0,.14,"triangle",.09,170)}
  else if(k==="wand"){[784,988,1175,1568].forEach((f,i)=>tone(f,i*.06,.25,"sine",.08))}
  else if(k==="win"){[523,659,784,1047].forEach((f,i)=>tone(f,i*.11,.35,"triangle",.1));tone(1319,.46,.6,"sine",.08)}
  else if(k==="badge"){[659,880,1319].forEach((f,i)=>tone(f,i*.09,.3,"sine",.09))}}catch(e){}}
const MEL=[523,587,659,784,880,784,659,587,523,440,392,440];
function music(on){clearInterval(musT);if(!on)return;musStep=0;musT=setInterval(()=>{if(document.hidden)return;const f=MEL[musStep%MEL.length];tone(f,0,1.1,"sine",.025);if(musStep%4===0)tone(f/2,0,1.8,"sine",.02);musStep++},620)}
function updSound(){const a=$("#bSnd"),m=$("#bMus");a.textContent=S.snd?"🔊":"🔈";a.setAttribute("aria-pressed",S.snd);a.classList.toggle("mute",!S.snd);m.setAttribute("aria-pressed",S.mus);m.classList.toggle("mute",!S.mus)}

/* ---------- значки ---------- */
const BADGES=[["first","🪣","Перша заливка","Залий першу ділянку"],["done","🌈","Майстер барв","Розфарбуй сторінку повністю"],["nums","🔢","Знавець чисел","Пройди розмальовку за номерами"],
  ["pix","🟩","Піксель-детектив","Розгадай піксель-код"],["day","☀️","Картинка дня","Розфарбуй картинку дня"],["mandala","🌀","Творець мандал","Намалюй свою мандалу"],
  ["trace","🐞","Учень Бульбика","Намалюй Бульбика за кроками"],["d3","🧸","3D-скульптор","Зроби 3D-героя"],["anim","🎞️","Аніматор","Оживи свого героя"],
  ["space","🧊","Скульптор простору","Намалюй у Просторі 3D"],["video","🎬","Режисер","Збережи таймлапс-відео"],["gal","🖼","На виставці","Надішли роботу на виставку класу"]];
const myB=(()=>{try{return JSON.parse(localStorage.getItem("bv-badges")||"{}")}catch(e){return{}}})();
function award(id){if(myB[id])return;const b=BADGES.find(x=>x[0]===id);if(!b)return;myB[id]=Date.now();try{localStorage.setItem("bv-badges",JSON.stringify(myB))}catch(e){}
  sfx("badge");setTimeout(()=>say("Новий значок: "+b[1]+" «"+b[2]+"»!","ok",3800),700);try{window.XP&&XP.gain("barvynka:"+id,10,"Барвинка")}catch(e){}}
function openBadges(){const n=BADGES.filter(b=>myB[b[0]]).length;
  openDlg('<h3 id="dlgH">🏅 Мої значки: '+n+' з '+BADGES.length+'</h3><div class="badges">'+BADGES.map(b=>'<div class="badge'+(myB[b[0]]?"":" off")+'"><span aria-hidden="true">'+b[1]+'</span>'+b[2]+'<small>'+(myB[b[0]]?"Отримано "+new Date(myB[b[0]]).toLocaleDateString("uk-UA"):b[3])+'</small></div>').join("")+'</div><div class="acts"><button class="b main" data-x>Закрити</button></div>')}

/* ---------- картинка дня ---------- */
function dayItem(){const list=ITEMS.filter(i=>["svg","url","mandala"].includes(i.spec.k));if(!list.length)return null;const d=new Date(),key=d.getFullYear()*1000+Math.floor((d-new Date(d.getFullYear(),0,1))/864e5);
  let h=key;h=((h*2654435761)>>>0)%list.length;return list[h]}
function renderDay(){const it=dayItem();if(!it)return;$("#dayT").textContent=it.t;$("#bDay img").src=thumbOf(it)}

/* ---------- своя мандала ---------- */
async function myMandala(){EV("mandala");setMode("blank");await openPage({k:"blank"},{quiet:true});const cx=W/2,cy=H/2,r=Math.min(W,H)*.44;
  xL.strokeStyle="#14161e";xL.lineWidth=8;xL.beginPath();xL.arc(cx,cy,r,0,7);xL.stroke();xL.lineWidth=6;xL.beginPath();xL.arc(cx,cy,r*.14,0,7);xL.stroke();lineDirty=true;reanalyze();
  S.sym="12";saveSet();setTool("line");page.myMandala=true;say("Малюй контуром в одному секторі — візерунок повториться 24 рази. Тоді розфарбуй заливкою.","info",5200)}

/* ---------- малюємо разом: Бульбик за кроками ---------- */
let trace=null;
const TSTEPS=[["Тулуб","M9 28a11 10 0 1 0 22 0a11 10 0 1 0 -22 0"],["Голова","M14 17a6 6 0 1 0 12 0a6 6 0 1 0 -12 0"],["Капелюх","M9 13c2-8 20-8 22 0zM6 12h28v3h-28z"],
  ["Лінія між крильцями","M20 23v15"],["Цяточки","M12.8 25a2.2 2.2 0 1 0 4.4 0a2.2 2.2 0 1 0 -4.4 0M22.8 25a2.2 2.2 0 1 0 4.4 0a2.2 2.2 0 1 0 -4.4 0M13.7 32a1.8 1.8 0 1 0 3.6 0a1.8 1.8 0 1 0 -3.6 0M22.7 32a1.8 1.8 0 1 0 3.6 0a1.8 1.8 0 1 0 -3.6 0"],
  ["Очі","M15.9 16.5a1.6 1.6 0 1 0 3.2 0a1.6 1.6 0 1 0 -3.2 0M20.9 16.5a1.6 1.6 0 1 0 3.2 0a1.6 1.6 0 1 0 -3.2 0"],["Ніжки","M14 37l-3 3.5M26 37l3 3.5M20 38v3.5"]];
async function startTrace(){setMode("blank");await openPage({k:"blank"},{quiet:true});S.sym="0";trace={i:0};setTool("line");renderTrace();say("Обводь сірий пунктир контуром ✒️. Тоді натисни «Далі».","info",4600)}
function drawTrace(){xG.save();xG.setTransform(24,0,0,24,(W-960)/2,(H-1000)/2);xG.lineCap="round";xG.lineJoin="round";
  TSTEPS.forEach((s,i)=>{if(i>trace.i)return;const p=new Path2D(s[1]);if(i<trace.i){xG.lineWidth=.12;xG.setLineDash([]);xG.strokeStyle="rgba(91,60,196,.18)"}else{xG.lineWidth=.32;xG.setLineDash([.55,.45]);xG.strokeStyle="rgba(91,60,196,.75)"}xG.stroke(p)});xG.restore()}
function renderTrace(){const b=$("#tbar");if(!trace){b.hidden=true;drawGuide();return}b.hidden=false;const s=TSTEPS[trace.i],last=trace.i===TSTEPS.length-1;
  b.innerHTML='<span>🐞 Крок '+(trace.i+1)+' з '+TSTEPS.length+': '+s[0]+' <small>обведи пунктир</small></span><button class="b" data-tr="back"'+(trace.i?"":" disabled")+'>◀</button><button class="b main" data-tr="next">'+(last?"✔️ Готово":"Далі ▶")+'</button><button class="b" data-tr="stop" aria-label="Закрити підказки">✖</button>';drawGuide()}
$("#tbar").addEventListener("click",e=>{const b=e.target.closest("[data-tr]");if(!b||!trace)return;const k=b.dataset.tr;sfx("pop");
  if(k==="back")trace.i=Math.max(0,trace.i-1);else if(k==="next"){if(trace.i<TSTEPS.length-1)trace.i++;else{trace=null;award("trace");setTool("fill");say("Бульбик готовий! Тепер розфарбуй його заливкою.","ok",4200);renderTrace();return}}else trace=null;renderTrace()});

/* ---------- фото → піксель-код ---------- */
function photoPix(img,detail){const cols=12+Math.round((detail-1)*3),ar=(img.naturalHeight||img.height)/(img.naturalWidth||img.width),rows=Math.max(6,Math.min(48,Math.round(cols*ar))),c=mk(cols,rows),x=c.getContext("2d",{willReadFrequently:true});
  x.fillStyle="#fff";x.fillRect(0,0,cols,rows);x.imageSmoothingQuality="high";x.drawImage(img,0,0,cols,rows);const d=x.getImageData(0,0,cols,rows).data,N=cols*rows,K=Math.min(9,5+Math.round(detail/3));
  const px=[];for(let i=0;i<N;i++)px.push([d[i*4],d[i*4+1],d[i*4+2]]);let cen=[px[0].slice()];const md=new Float64Array(N).fill(1e12);
  /* найвіддаленіші кольори як старт — так не губляться яскраві дрібні частини */
  while(cen.length<K){const c0=cen[cen.length-1];let bi=0,bv=-1;for(let i=0;i<N;i++){const dd=(px[i][0]-c0[0])**2*.3+(px[i][1]-c0[1])**2*.59+(px[i][2]-c0[2])**2*.11;if(dd<md[i])md[i]=dd;if(md[i]>bv){bv=md[i];bi=i}}cen.push(px[bi].slice())}
  const asg=new Int32Array(N),dist=(a,b)=>(a[0]-b[0])**2*.3+(a[1]-b[1])**2*.59+(a[2]-b[2])**2*.11;
  for(let it=0;it<12;it++){const sm=cen.map(()=>[0,0,0,0]);for(let i=0;i<N;i++){let bi=0,bd=1e9;for(let k=0;k<K;k++){const dd=dist(px[i],cen[k]);if(dd<bd){bd=dd;bi=k}}asg[i]=bi;const s=sm[bi];s[0]+=px[i][0];s[1]+=px[i][1];s[2]+=px[i][2];s[3]++}
    cen=cen.map((c0,k)=>sm[k][3]?[sm[k][0]/sm[k][3],sm[k][1]/sm[k][3],sm[k][2]/sm[k][3]]:c0)}
  const used=new Set(),keyOf=[],col={},chars="abcdefghij";let n=0;
  cen.forEach((c0,k)=>{if(c0[0]*.299+c0[1]*.587+c0[2]*.114>238){keyOf[k]=".";return}let best=null,bd=1e9;for(const p of PAL){if(used.has(p[0])||p[0]==="#ffffff")continue;const dd=dist(c0,C.hex2rgb(p[0]));if(dd<bd){bd=dd;best=p}}
    if(!best){keyOf[k]=".";return}const ch=chars[n++];used.add(best[0]);col[ch]=[best[0],best[1]];keyOf[k]=ch});
  const rowsS=[];for(let y=0;y<rows;y++){let r="";for(let X=0;X<cols;X++)r+=keyOf[asg[y*cols+X]];rowsS.push(r)}
  return{t:"Мій піксель-код",rows:rowsS,col}}

/* ---------- оживлення героя ---------- */
let anim2=null;
function openAnim(){const h=heroCrop();if(!h){say("Аркуш порожній. Спершу розфарбуй героя.","tip");return}EV("anim");const hm=heroMesh(h),hero=hm?hm.tex:h;
  openDlg('<h3 id="dlgH">🎞️ Оживи героя</h3><div class="anim"><canvas id="anC" width="800" height="600" aria-label="Герой рухається"></canvas><div class="seg">'+
    [["jump","🦘 Стрибок"],["sway","🌿 Гойдання"],["dance","💃 Танець"],["spin","🌀 Оберт"]].map((m,i)=>'<button data-am="'+m[0]+'" aria-pressed="'+(i===0)+'">'+m[1]+'</button>').join("")+'</div>'+
    '<p class="note" style="margin:0">Відео — для показу. Кадри поклади в рюкзак, а в МультСтудії 3D візьми їх кнопкою «🎒 Кадри з рюкзака».</p><div class="acts"><button class="b main" data-askr>🎒 Кадри в рюкзак</button><button class="b" data-avid>⏺ Зберегти відео</button><button class="b" data-afr>⬇️ Кадри файлом</button><button class="b" data-x>Закрити</button></div></div>');
  anim2={hero,mode:"jump",t0:performance.now(),stop:false};const me=anim2;const c=$("#anC"),x=c.getContext("2d");
  const loop=now=>{if(me.stop||!$("#anC"))return;drawAnimFrame(x,me,((now-me.t0)/1000)%2/2);requestAnimationFrame(loop)};requestAnimationFrame(loop);award("anim")}
function drawAnimFrame(x,a,t,bare){const W2=800,H2=600;if(bare)x.clearRect(0,0,W2,H2);else{const g=x.createLinearGradient(0,0,0,H2);g.addColorStop(0,"#dfe9ff");g.addColorStop(1,"#f6f6fb");x.fillStyle=g;x.fillRect(0,0,W2,H2);
  x.fillStyle="#cfe8c6";x.fillRect(0,H2-90,W2,90)}const h=a.hero,k=Math.min(420/h.width,420/h.height),w=h.width*k,hh=h.height*k,P=Math.PI*2;let dx=0,dy=0,rot=0,sx=1,sy=1;
  if(a.mode==="jump"){const j=Math.abs(Math.sin(t*P));dy=-j*110;const sq=Math.max(0,1-j*4);sy=1-sq*.14;sx=1+sq*.1}
  else if(a.mode==="sway"){rot=Math.sin(t*P)*.14;dx=Math.sin(t*P)*20}
  else if(a.mode==="dance"){rot=Math.sin(t*P*2)*.2;dy=-Math.abs(Math.sin(t*P*2))*40;dx=Math.sin(t*P)*60}
  else if(a.mode==="spin"){sx=Math.cos(t*P);dy=-Math.sin(t*Math.PI)*60}
  const gy=H2-60;if(!bare){x.fillStyle="rgba(0,0,0,.12)";x.beginPath();x.ellipse(W2/2+dx,gy,w*.38*(1+dy/400),18,0,0,7);x.fill()}
  x.save();x.translate(W2/2+dx,gy+dy);x.rotate(rot);x.scale(sx,sy);x.drawImage(h,-w/2,-hh,w,hh);x.restore()}
async function animFrames(){const a=anim2;if(!a)return;const n=8,fw=400,fh=300,c=mk(fw*n,fh),x=c.getContext("2d"),f=mk(800,600),fx=f.getContext("2d");
  for(let i=0;i<n;i++){drawAnimFrame(fx,a,i/n);x.drawImage(f,i*fw,0,fw,fh)}download(await toBlob(c),"kadry-"+a.mode+"-"+Date.now()+".png");say("8 кадрів збережено однією смужкою. Їх можна поставити в МультСтудії кадр за кадром.","ok",4200)}
/* кадри в рюкзак → МультСтудія 3D («Кадр за кадром» → «🎒 Кадри з рюкзака»): смужка зліва направо, фон прозорий */
const AMN={jump:"стрибає",sway:"гойдається",dance:"танцює",spin:"крутиться"};
async function framesToSkr(btn,strip,n,name,clean){if(!window.SKR){say("Зачекай секунду і спробуй ще раз.","tip");return}btn.disabled=true;
  try{await SKR.put({kind:"frames",name,from:"barvynka",img:strip,n,clean});EV("frames",{n});say("🎒 У рюкзаку кадрів: "+n+"! У МультСтудії 3D: «Кадр за кадром» → «🎒 Кадри з рюкзака».","ok",4600);whatNext("Кадри в рюкзаку. Збери з них мультик!",["frames","box"],true)}
  catch(e){say("Не вдалося покласти кадри: браузер не дав місця. Звільни рюкзак або збережи кадри файлом.","tip")}btn.disabled=false}
async function animToSkr(btn){const a=anim2;if(!a)return;const n=8,fw=400,fh=300,c=mk(fw*n,fh),x=c.getContext("2d"),f=mk(800,600),fx=f.getContext("2d");
  for(let i=0;i<n;i++){drawAnimFrame(fx,a,i/n,true);x.drawImage(f,i*fw,0,fw,fh)}await framesToSkr(btn,c,n,(titleNow()||"Мій герой").slice(0,24)+" "+(AMN[a.mode]||"рухається"),false)}
async function lapseToSkr(btn){if(frames.length<2)return;const n=Math.min(12,frames.length),fw=320,fh=240,c=mk(fw*n,fh),x=c.getContext("2d");
  for(let i=0;i<n;i++){const k=Math.round(i*(frames.length-1)/(n-1)),bm=await createImageBitmap(frames[k]);x.drawImage(bm,i*fw,0,fw,fh);bm.close&&bm.close()}
  await framesToSkr(btn,c,n,(titleNow()||"Мій малюнок").slice(0,24)+" малюється",true)}
async function animVideo(btn){const c=$("#anC");const types=["video/mp4;codecs=avc1","video/mp4","video/webm;codecs=vp9","video/webm"],type=window.MediaRecorder&&types.find(t=>MediaRecorder.isTypeSupported&&MediaRecorder.isTypeSupported(t));
  if(!type||!c.captureStream){say("Цей браузер не вміє записувати відео. Збережи кадри.","tip");return}btn.disabled=true;btn.textContent="⏺ Записую…";
  const rec=new MediaRecorder(c.captureStream(30),{mimeType:type}),ch=[];rec.ondataavailable=e=>e.data.size&&ch.push(e.data);const done=new Promise(r=>rec.onstop=r);rec.start(200);
  await new Promise(r=>setTimeout(r,4000));rec.stop();await done;download(new Blob(ch,{type:type.split(";")[0]}),"geroi-ruh."+(type.includes("mp4")?"mp4":"webm"));btn.disabled=false;btn.textContent="⏺ Зберегти відео";say("Відео з героєм збережено!","ok")}

/* ---------- простір 3D: малюємо об'ємними лініями ---------- */
const PLI={front:"<svg viewBox=\"0 0 20 20\" style=\"width:1.05em;height:1.05em;vertical-align:-.17em;margin-right:4px\" aria-hidden=\"true\"><path d=\"M4 3h12v14H4z\" fill=\"currentColor\" fill-opacity=\".25\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/></svg>",floor:"<svg viewBox=\"0 0 20 20\" style=\"width:1.05em;height:1.05em;vertical-align:-.17em;margin-right:4px\" aria-hidden=\"true\"><path d=\"M6 6h12l-4 8H2z\" fill=\"currentColor\" fill-opacity=\".25\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/></svg>",wall:"<svg viewBox=\"0 0 20 20\" style=\"width:1.05em;height:1.05em;vertical-align:-.17em;margin-right:4px\" aria-hidden=\"true\"><path d=\"M7 2l6 3v13l-6-3z\" fill=\"currentColor\" fill-opacity=\".25\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/></svg>"};
let sp=null;
async function openSpace(){setMode("space");
  openDlg('<h3 id="dlgH">🧊 Простір 3D</h3><div class="space"><div id="sp3" role="img" aria-label="Тривимірний простір для малювання"></div><div class="side">'+
    '<div class="seg"><button data-sm="draw" aria-pressed="true">✏️ Лінія</button><button data-sm="shape" aria-pressed="false">🧱 Фігура</button></div>'+
    '<div class="seg"><button data-sm="paint" aria-pressed="false">'+BUCKET+' Фарба</button><button data-sm="erase" aria-pressed="false">🧽 Гумка</button></div>'+
    '<div class="seg"><button data-sm="move" aria-pressed="false">✋ Посунути</button></div>'+
    '<label class="tg spOffL" id="spSzL" style="display:none"><span class="spTL" id="spSzN">⤢ Розмір</span><input type="range" id="spSz" min="0.2" max="3" step="0.05" value="1" aria-label="Розмір вибраної деталі"></label>'+
    '<div class="spTurn"><div class="note" style="margin:0">Повернути сцену</div>'+
    '<label class="tg spOffL"><span class="spTL">↕ Вгору · вниз</span><input type="range" id="spRX" min="-180" max="180" step="1" value="0" aria-label="Повернути сцену вгору чи вниз"></label>'+
    '<label class="tg spOffL"><span class="spTL">↔ Вліво · вправо</span><input type="range" id="spRY" min="-180" max="180" step="1" value="0" aria-label="Повернути сцену вліво чи вправо"></label></div>'+
    '<div class="seg" id="spSh" style="display:none">'+[["sphere","⚪ Куля"],["box","🟦 Кубик"],["cone","🔺 Конус"],["cyl","🥫 Циліндр"],["torus","🍩 Бублик"]].map((x,i)=>'<button data-sh="'+x[0]+'" aria-pressed="'+(i===0)+'">'+x[1]+'</button>').join("")+'</div>'+
    '<div id="spPlW" class="spPlW"><div class="note" style="margin:0">Де малювати</div><div class="seg" id="spPl">'+[["front",PLI.front+"Перед"],["floor",PLI.floor+"Підлога"],["wall",PLI.wall+"Збоку"],["surf","🔵 На фігурі"],["grow","🌱 Від фігури"]].map((x,i)=>'<button data-pl="'+x[0]+'" aria-pressed="'+(i===0)+'">'+x[1]+'</button>').join("")+'</div>'+
    '<label class="tg spOffL" id="spOffL">Ближче · далі <input type="range" id="spOff" min="-0.8" max="0.8" step="0.05" value="0" aria-label="Посунути площину ближче чи далі"></label>'+
    '<button class="b" data-sa="look">🎯 Глянути прямо</button></div>'+
    '<div class="note" style="margin:0">Колір</div><div class="pal">'+["#e03131","#f59f00","#fcc419","#40c057","#4dabf7","#7048e8","#f06595","#ffffff","#8d5524","#1b1e28"].map((c,i)=>'<button class="sw" data-sc="'+c+'" style="background:'+c+'" aria-label="'+(CNAME[c]||c)+'" aria-pressed="'+(i===4)+'"></button>').join("")+'</div>'+
    '<div class="note" style="margin:0">Товщина лінії</div><label class="tg spOffL"><span style="font-size:13px">тонка</span><input type="range" id="spTh" min="0.005" max="0.12" step="0.005" value="0.025" aria-label="Товщина лінії"><span style="font-size:13px">товста</span></label>'+
    '<label class="tg"><input type="checkbox" id="spMir"> ↔ Дзеркало</label><label class="tg"><input type="checkbox" id="spRot"> 🌀 Сам крутиться</label><label class="tg"><input type="checkbox" id="spFl"> 🏝️ Підлога</label>'+
    '<div class="seg"><button data-sa="undo" id="spUndo" disabled aria-label="Скасувати (Ctrl+Z)">↶ Назад</button><button data-sa="redo" id="spRedo" disabled aria-label="Повернути (Ctrl+Y)">↷ Вперед</button></div><button class="b" data-sa="clear">🧹 Чистий аркуш</button>'+
    '<div class="seg"><button data-sa="file">📂 З комп\'ютера</button><button data-sa="fromskr">🎒 З рюкзака</button></div><input type="file" id="spFile" accept="image/*,.glb,.gltf" hidden>'+
    '<button class="b main" data-sa="skr">🎒 У рюкзак</button><button class="b" data-sa="glb">⬇️ GLB для 3D-світів</button><button class="b" data-sa="png">⬇️ PNG</button><button class="b" data-x>Закрити</button>'+
    '<p class="note" style="margin:0">Обери, де малювати: лінія ляже на фіолетову сітку або прямо на фігуру. «Ближче · далі» посуває сітку, «🎯 Глянути прямо» повертає вид до неї. «🌱 Від фігури»: почни лінію на фігурі й веди в повітря, як волосся; вона рухається разом із фігурою («✋ Посунути»). Картинку чи 3D-модель (GLB) можна взяти з комп\'ютера.</p></div></div>');
  $("#dlg").classList.add("wide");let T;try{T=await loadThree()}catch(e){$("#sp3").innerHTML='<p class="note" style="padding:20px;color:#fff">Простір 3D зараз недоступний: не вдалося завантажити 3D-рушій.</p>';return}
  const box=$("#sp3");if(!box)return;const W3=box.clientWidth||700,H3=box.clientHeight||480;
  let r;try{r=new T.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true})}catch(e){if(window.IH3D)IH3D.card(box,{what:"малювати в Просторі 3D",close:"← Назад до малювання"});else box.innerHTML='<p class="note" style="padding:20px;color:#fff">Цей пристрій не показує 3D. Спробуй на іншому планшеті чи комп\'ютері.</p>';return}r.setPixelRatio(Math.min(2,devicePixelRatio||1));r.setSize(W3,H3);r.outputColorSpace=T.SRGBColorSpace;box.appendChild(r.domElement);
  const sc=new T.Scene(),cam=new T.PerspectiveCamera(40,W3/H3,.01,50);cam.position.set(0,0,2.4);
  sc.add(new T.HemisphereLight(0xffffff,0x445577,1.5));const dl=new T.DirectionalLight(0xffffff,1.8);dl.position.set(1,2,2);sc.add(dl);
  const g=new T.Group();sc.add(g);const grid=new T.GridHelper(2,10,0x6f63c9,0x3b3f6a);grid.position.y=-.8;sc.add(grid);
  const floor=new T.Mesh(new T.CircleGeometry(1.25,48),new T.MeshStandardMaterial({color:0x8fd18b,roughness:.9}));floor.rotation.x=-Math.PI/2;floor.position.y=-.81;floor.visible=false;sc.add(floor);
  /* площина для малювання: видима сітка, крутиться разом із малюнком */
  const hg=new T.Group(),hi=new T.Group();hg.add(hi);sc.add(hg);
  hi.add(new T.Mesh(new T.PlaneGeometry(2,2),new T.MeshBasicMaterial({color:0x8c7bff,transparent:true,opacity:.1,side:T.DoubleSide,depthWrite:false})));
  const hgr=new T.GridHelper(2,10,0xb3a6ff,0xb3a6ff);hgr.material.transparent=true;hgr.material.opacity=.4;hgr.material.depthWrite=false;hgr.rotation.x=Math.PI/2;hi.add(hgr);
  sp={T,r,sc,cam,g,grid,floor,hg,mode:"draw",sh:"sphere",col:"#4dabf7",th:.025,strokes:[],stop:false,ry:.0,rx:.0,drag:false,pl:"front",off:0,tr:null,hist:[],fut:[]};const me=sp;let pts=null,drag=null,live=null,mv=null;const ray=new T.Raycaster(),pl=new T.Plane();
  const NRM={front:[0,0,1],floor:[0,1,0],wall:[1,0,0]};
  const helper=()=>{hi.rotation.set(0,0,0);hi.position.set(0,0,0);if(me.pl==="floor"){hi.rotation.x=-Math.PI/2;hi.position.y=me.off}else if(me.pl==="wall"){hi.rotation.y=Math.PI/2;hi.position.x=me.off}else hi.position.z=me.off;
    const fs=me.pl==="surf"||me.pl==="grow";hg.visible=(me.mode==="draw"||me.mode==="shape")&&!fs;const ol=$("#spOffL");if(ol)ol.style.display=fs?"none":""};
  const look=()=>{const A={front:[0,0],floor:[Math.PI/2*.97,0],wall:[0,-Math.PI/2],surf:[me.rx,me.ry],grow:[me.rx,me.ry]}[me.pl];let ry=A[1];ry+=Math.round((me.ry-ry)/(Math.PI*2))*Math.PI*2;me.tr={rx:A[0],ry};const ro=$("#spRot");if(ro)ro.checked=false};
  const ndc=e=>{const b=box.getBoundingClientRect();return new T.Vector2((e.clientX-b.left)/b.width*2-1,-(e.clientY-b.top)/b.height*2+1)};
  /* точка під пальцем: на обраній площині або на поверхні фігури (з відступом назовні) */
  const toP=(e,lift)=>{ray.setFromCamera(ndc(e),cam);g.updateMatrixWorld(true);
    if(me.pl==="grow"&&me.mode==="draw"){if(me.gp){const v=new T.Vector3();if(!ray.ray.intersectPlane(me.gp,v))return null;return g.worldToLocal(v)}
      const hit=ray.intersectObjects(g.children,true).find(h=>h.face&&!h.object.userData.line);if(!hit)return null;let o=hit.object;while(o&&!me.strokes.includes(o))o=o.parent;if(!o)return null;
      const n=hit.face.normal.clone().transformDirection(hit.object.matrixWorld);if(n.dot(ray.ray.direction)>0)n.negate();const w=hit.point.clone().addScaledVector(n,-me.th*.6);
      me.host=o;me.gp=new T.Plane().setFromNormalAndCoplanarPoint(cam.getWorldDirection(new T.Vector3()).negate(),hit.point);return g.worldToLocal(w)}
    if(me.pl==="surf"){const hit=ray.intersectObjects(g.children,true).find(h=>h.face&&!h.object.userData.line&&!(live&&isIn(h.object,live)));if(!hit)return null;
      const n=hit.face.normal.clone().transformDirection(hit.object.matrixWorld);if(n.dot(ray.ray.direction)>0)n.negate();return g.worldToLocal(hit.point.clone().addScaledVector(n,lift==null?me.th*1.1:lift))}
    const N=new T.Vector3(...NRM[me.pl]);pl.setFromNormalAndCoplanarPoint(N,N.clone().multiplyScalar(me.off)).applyMatrix4(g.matrixWorld);const v=new T.Vector3();if(!ray.ray.intersectPlane(pl,v))return null;const p=g.worldToLocal(v);return p.length()>3?null:p};
  const isIn=(o,grp)=>{while(o){if(o===grp)return true;o=o.parent}return false};
  const tube=(arr,col,th)=>{const cur=new T.CatmullRomCurve3(arr),geo=new T.TubeGeometry(cur,Math.max(4,arr.length*3),th,8,false);const m=new T.Mesh(geo,new T.MeshStandardMaterial({color:col,roughness:.45,metalness:.05}));m.userData.line=1;
    const cap=new T.SphereGeometry(th,10,8);[arr[0],arr[arr.length-1]].forEach(p=>{const s=new T.Mesh(cap,m.material);s.userData.line=1;s.position.copy(p);m.add(s)});return m};
  const build=(arr,col,th,mir)=>{const grp=new T.Group();grp.add(tube(arr,col,th));if(mir)grp.add(tube(arr.map(p=>new T.Vector3(-p.x,p.y,p.z)),col,th));grp.userData={arr:arr.map(p=>[p.x,p.y,p.z]),col,th,mir};return grp};
  const GEO={sphere:s=>new T.SphereGeometry(s,24,16),box:s=>new T.BoxGeometry(s*1.6,s*1.6,s*1.6),cone:s=>new T.ConeGeometry(s,s*2,24),cyl:s=>new T.CylinderGeometry(s*.8,s*.8,s*1.8,24),torus:s=>new T.TorusGeometry(s*.8,s*.32,12,32)};
  const shSize=th=>Math.max(.06,th*5);
  const shape=(sh,col,th,pos,mir)=>{const s=shSize(th),mat=new T.MeshStandardMaterial({color:col,roughness:.45,metalness:.05}),grp=new T.Group();
    const two=mir&&Math.abs(pos[0])>.01;grp.position.set(two?0:pos[0],pos[1],pos[2]);const one=x=>{const m=new T.Mesh((GEO[sh]||GEO.sphere)(s),mat);m.position.set(x,0,0);grp.add(m)};one(two?pos[0]:0);if(two)one(-pos[0]);
    grp.userData={shape:sh,pos,col,th,mir};return grp};
  const pick=e=>{ray.setFromCamera(ndc(e),cam);const hit=ray.intersectObjects(g.children,true)[0];if(!hit)return null;let o=hit.object;while(o&&!me.strokes.includes(o))o=o.parent;return o||null};
  /* історія дій: назад і вперед */
  const updH=()=>{if(me.selUI)me.selUI();const u=$("#spUndo"),d=$("#spRedo");if(u)u.disabled=!me.hist.length;if(d)d.disabled=!me.fut.length};
  const addO=o=>{(o.userData.host||g).add(o);o.traverse(x=>{if((x===o||x.userData.ss)&&!me.strokes.includes(x))me.strokes.push(x)});o.userData.ss=1},delO=o=>{if(o.parent)o.parent.remove(o);me.strokes=me.strokes.filter(x=>!isIn(x,o))};
  const own=(m,o)=>{while(m&&!me.strokes.includes(m))m=m.parent;return m===o};const mats=o=>{const s=new Set();o.traverse(m=>{if(m.isMesh&&own(m,o)&&m.material&&!m.material.map)(Array.isArray(m.material)?m.material:[m.material]).forEach(x=>x.color&&!x.map&&s.add(x))});return[...s]};
  const rec=a=>{me.hist.push(a);if(me.hist.length>200)me.hist.shift();me.fut=[];updH()};
  const run=(a,back)=>{if(a.t==="add")back?delO(a.o):addO(a.o);else if(a.t==="del")back?addO(a.o):delO(a.o);
    else if(a.t==="clear")(back?a.list.slice().reverse():a.list).forEach(o=>back?addO(o):delO(o));else if(a.t==="move")a.o.position.copy(back?a.a:a.b);else if(a.t==="scale"){a.o.scale.setScalar(back?a.a:a.b);if(me.sel===a.o)me.selUI()}else if(a.t==="paint"){a.prev.forEach(([m,h])=>back?m.color.setHex(h):m.color.set(a.nc));a.o.userData.col=back?a.pc:a.nc}};
  me.undo=()=>{const a=me.hist.pop();if(!a){say("Більше немає що скасовувати.","tip",1600);return}run(a,true);me.fut.push(a);sfx("undo");updH()};
  me.redo=()=>{const a=me.fut.pop();if(!a)return;run(a,false);me.hist.push(a);updH()};
  me.clear=btn=>{if(!me.strokes.length){say("Аркуш і так чистий.","tip",1600);return}
    if(btn&&!btn.dataset.sure){btn.dataset.sure="1";const t0=btn.textContent;btn.textContent="Стерти все? Натисни ще раз";btn.classList.add("warn");clearTimeout(btn._t);btn._t=setTimeout(()=>{delete btn.dataset.sure;btn.textContent=t0;btn.classList.remove("warn")},3500);return}
    if(btn){clearTimeout(btn._t);delete btn.dataset.sure;btn.textContent="🧹 Чистий аркуш";btn.classList.remove("warn")}
    const list=me.strokes.filter(o=>!o.userData.host);list.forEach(delO);rec({t:"clear",list});me.tr={rx:0,ry:0};say("Аркуш чистий. Передумав? Натисни «↶ Назад».","ok",2600)};
  const added=o=>{rec({t:"add",o});me.select(o);sfx("pop");if(me.strokes.length===3)award("space")};
  /* свої файли: картинка стає площиною, GLB — моделлю */
  const fit=(o,size)=>{const b=new T.Box3().setFromObject(o),s=new T.Vector3(),c=new T.Vector3();b.getSize(s);o.scale.multiplyScalar(size/Math.max(s.x,s.y,s.z,1e-6));new T.Box3().setFromObject(o).getCenter(c);o.position.sub(c)};
  const place=o=>{const N=NRM[NRM[me.pl]?me.pl:"front"];o.position.set(N[0]*me.off,N[1]*me.off,N[2]*me.off);if(me.pl==="floor")o.rotation.x=-Math.PI/2;else if(me.pl==="wall")o.rotation.y=Math.PI/2};
  me.addImage=(src,name)=>new Promise(res=>{const im=new Image();im.onload=()=>{const k=Math.min(1,1024/Math.max(im.width,im.height)),c=mk(Math.max(2,Math.round(im.width*k)),Math.max(2,Math.round(im.height*k)));c.getContext("2d").drawImage(im,0,0,c.width,c.height);
      const tx=new T.CanvasTexture(c);tx.colorSpace=T.SRGBColorSpace;const a=c.width/c.height,w=a>=1?1:a,h=a>=1?1/a:1;
      const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:tx,transparent:true,alphaTest:.04,side:T.DoubleSide}));const grp=new T.Group();grp.add(m);grp.userData={img:1,col:"#ffffff",name:name||"Картинка"};place(grp);addO(grp);added(grp);res(true)};
    im.onerror=()=>{say("Цю картинку не вдалося відкрити. Спробуй PNG чи JPG.","tip");res(false)};im.src=src});
  me.addModel=async(buf,name)=>{try{const L=await loadGLTF(),gl=await new Promise((ok,no)=>new L.GLTFLoader().parse(buf,"",ok,no));const o=gl.scene||gl.scenes[0];fit(o,1);const grp=new T.Group();grp.add(o);grp.userData={model:1,col:"#ffffff",name:name||"Модель"};place(grp);grp.rotation.set(0,0,0);addO(grp);added(grp);return true}
    catch(e){say("Цю 3D-модель не вдалося відкрити. Потрібен файл .glb.","tip");return false}};
  box.addEventListener("pointerdown",e=>{box.setPointerCapture(e.pointerId);me.tr=null;
    if(me.mode==="paint"||me.mode==="erase"){const o=pick(e);if(!o){say(me.mode==="paint"?"Торкнись деталі, яку хочеш перефарбувати.":"Торкнись деталі, яку хочеш прибрати.","tip");return}
      if(me.mode==="paint"){const ms=mats(o);if(!ms.length){say("Картинку чи модель з файлу фарба не перефарбовує.","tip");return}rec({t:"paint",o,prev:ms.map(m=>[m,m.color.getHex()]),pc:o.userData.col,nc:me.col});ms.forEach(m=>m.color.set(me.col));o.userData.col=me.col;sfx("pop")}
      else{delO(o);rec({t:"del",o});sfx("undo")}return}
    if(me.mode==="move"){ray.setFromCamera(ndc(e),cam);g.updateMatrixWorld(true);const o=pick(e);if(!o){say("Торкнись деталі, яку хочеш посунути.","tip");return}me.select(o);const w=o.getWorldPosition(new T.Vector3()),P=new T.Plane().setFromNormalAndCoplanarPoint(cam.getWorldDirection(new T.Vector3()).negate(),w),v=new T.Vector3();if(!ray.ray.intersectPlane(P,v))return;mv={o,P,w0:o.parent.worldToLocal(v.clone()),a:o.position.clone()};me.drag=true;return}
    if(me.mode==="shape"){const p=toP(e,shSize(me.th)*.9);if(!p){if(me.pl==="surf")say("Торкнись фігури: нова стане прямо на неї.","tip");return}const s=shape(me.sh,me.col,me.th,[p.x,p.y,p.z],$("#spMir")&&$("#spMir").checked);addO(s);added(s);return}
    me.host=null;me.gp=null;const p=toP(e);if(!p){if(me.pl==="grow"){say("Почни лінію прямо на фігурі й веди її в повітря.","tip");return}if(me.pl!=="surf")return;pts=[];me.drag=true;return}pts=[p];me.drag=true});
  box.addEventListener("pointermove",e=>{if(mv){ray.setFromCamera(ndc(e),cam);const v=new T.Vector3();if(ray.ray.intersectPlane(mv.P,v)){const l=mv.o.parent.worldToLocal(v);mv.o.position.copy(mv.a).add(l.sub(mv.w0))}return}if(drag){me.ry+=(e.clientX-drag[0])*.01;me.rx=Math.max(-1.55,Math.min(1.55,me.rx+(e.clientY-drag[1])*.008));drag=[e.clientX,e.clientY];return}
    if(!pts)return;const p=toP(e);if(!p||pts.length&&p.distanceTo(pts[pts.length-1])<.012)return;pts.push(p);if(pts.length>=2){if(live){if(live.parent)live.parent.remove(live);live.traverse(o=>o.geometry&&o.geometry.dispose())}const gr=me.pl==="grow"&&me.host;live=build(gr?pts.map(q=>me.host.worldToLocal(g.localToWorld(q.clone()))):pts,me.col,me.th,!gr&&$("#spMir")&&$("#spMir").checked);if(gr)live.userData.host=me.host;(gr?me.host:g).add(live)}});
  const up=()=>{drag=null;me.drag=false;if(mv){if(!mv.o.position.equals(mv.a)){rec({t:"move",o:mv.o,a:mv.a,b:mv.o.position.clone()});sfx("pop")}mv=null;return}me.gp=null;if(pts&&live){addO(live);added(live)}else if(pts&&pts.length===1){const s=build([pts[0],pts[0].clone().add(new T.Vector3(.001,0,0))],me.col,me.th,$("#spMir")&&$("#spMir").checked);addO(s);added(s)}else if(pts&&!pts.length)say(me.strokes.length?"Проведи лінію прямо по фігурі: вона ляже на поверхню.":"Спершу постав фігуру або перемкни «Де малювати» на «Перед».","tip");pts=null;live=null};
  box.addEventListener("pointerup",up);box.addEventListener("pointercancel",up);
  box.addEventListener("wheel",e=>{e.preventDefault();cam.position.z=Math.max(1,Math.min(6,cam.position.z*(e.deltaY>0?1.08:.93)))},{passive:false});
  const fl=$("#spFl");if(fl)fl.onchange=()=>{floor.visible=fl.checked;grid.visible=!fl.checked};
  const off=$("#spOff");if(off)off.oninput=()=>{me.off=+off.value;helper()};const thS=$("#spTh");if(thS)thS.oninput=()=>{me.th=+thS.value};
  const szS=$("#spSz"),szL=$("#spSzL");let sz0=null;
  me.selUI=()=>{const o=me.sel&&!me.sel.userData.arr&&me.strokes.includes(me.sel)&&isIn(me.sel,g)?me.sel:null;if(szL)szL.style.display=o?"":"none";if(o&&szS&&document.activeElement!==szS)szS.value=o.scale.x;const n=$("#spSzN");if(n&&o)n.textContent="⤢ Розмір: "+(o.userData.shape?{sphere:"куля",box:"кубик",cone:"конус",cyl:"циліндр",torus:"бублик"}[o.userData.shape]||"фігура":o.userData.img?"картинка":"модель")};
  me.select=o=>{me.sel=o;me.selUI()};
  if(szS){szS.oninput=()=>{const o=me.sel;if(!o)return;if(sz0===null)sz0=o.scale.x;o.scale.setScalar(+szS.value)};szS.onchange=()=>{const o=me.sel;if(o&&sz0!==null&&sz0!==o.scale.x)rec({t:"scale",o,a:sz0,b:o.scale.x});sz0=null}}
  const sRX=$("#spRX"),sRY=$("#spRY"),D=Math.PI/180;
  if(sRX)sRX.oninput=()=>{me.tr=null;me.rx=+sRX.value*D;const rt=$("#spRot");if(rt)rt.checked=false};
  if(sRY)sRY.oninput=()=>{me.tr=null;me.ry=+sRY.value*D;const rt=$("#spRot");if(rt)rt.checked=false};
  const wrapDeg=v=>{v=(v/D)%360;if(v>180)v-=360;if(v<-180)v+=360;return Math.round(v)};
  me.syncTurn=()=>{const a=document.activeElement;if(sRX&&a!==sRX){const v=wrapDeg(me.rx);if(+sRX.value!==v)sRX.value=v}if(sRY&&a!==sRY){const v=wrapDeg(me.ry);if(+sRY.value!==v)sRY.value=v}};
  const fi=$("#spFile");if(fi)fi.onchange=async()=>{const f=fi.files&&fi.files[0];fi.value="";if(!f)return;if(f.size>25e6){say("Файл завеликий. Візьми менший за 25 МБ.","tip");return}
    const nm=f.name.replace(/\.[^.]+$/,"");if(/\.(glb|gltf)$/i.test(f.name)){if(/\.gltf$/i.test(f.name)){say("Потрібен один файл .glb (у .gltf текстури лежать окремо).","tip");return}if(await me.addModel(await f.arrayBuffer(),nm))say("Модель на місці. Повзунки «Повернути сцену» дадуть роздивитися її.","ok",2600)}
    else{const u=URL.createObjectURL(f);if(await me.addImage(u,nm))say("Картинка на місці. На ній можна малювати: «Де малювати» → «🔵 На фігурі».","ok",3200);setTimeout(()=>URL.revokeObjectURL(u),4000)}};
  me.setPl=k=>{me.pl=k;me.off=0;if(off)off.value="0";$$("[data-pl]").forEach(x=>x.setAttribute("aria-pressed",x.dataset.pl===k));helper();if(k==="grow")say("Почни лінію на фігурі й веди в повітря: вона виросте з фігури й рухатиметься разом із нею.","tip",3200);else if(k!=="surf")look();else say("Тепер лінії й фігури ляжуть прямо на поверхню.","tip",2200)};
  me.helper=helper;me.look=look;helper();updH();
  const loop=()=>{if(me.stop)return;if(me.tr){me.rx+=(me.tr.rx-me.rx)*.16;me.ry+=(me.tr.ry-me.ry)*.16;if(Math.abs(me.tr.rx-me.rx)+Math.abs(me.tr.ry-me.ry)<.002){me.rx=me.tr.rx;me.ry=me.tr.ry;me.tr=null}}
    else if(!me.drag&&$("#spRot")&&$("#spRot").checked)me.ry+=.008;g.rotation.set(me.rx,me.ry,0);hg.rotation.copy(g.rotation);if(me.syncTurn)me.syncTurn();{const w=box.clientWidth,h=box.clientHeight;if(w&&h&&(w!==me.bw||h!==me.bh)){me.bw=w;me.bh=h;r.setSize(w,h);cam.aspect=w/h;cam.updateProjectionMatrix()}}r.render(sc,cam);requestAnimationFrame(loop)};requestAnimationFrame(loop);sp.build=build;sp.shape=shape}
/* GLTFLoader із бібліотеки сайту: він чекає модуль «three», тож підставляємо ту саму адресу, звідки завантажено рушій */
async function loadGLTF(){if(loadGLTF.m)return loadGLTF.m;await loadThree();const base=(window.SKR&&SKR.href)?SKR.href(""):"";
  const src=await (await fetch(base+"/site/vendor/three-gltf.js")).text(),tu=new URL(loadThree.u,location.href).href;
  const u=URL.createObjectURL(new Blob([src.split('from"three"').join('from"'+tu+'"')],{type:"text/javascript"}));try{loadGLTF.m=await import(u)}finally{URL.revokeObjectURL(u)}return loadGLTF.m}
/* знімок простору без сітки й підлоги, обрізаний по малюнку */
function spaceShot(){if(!sp||!sp.strokes.length)return null;const gv=sp.grid.visible,fv=sp.floor.visible,hv=sp.hg.visible;sp.grid.visible=false;sp.floor.visible=false;sp.hg.visible=false;sp.r.render(sp.sc,sp.cam);
  const src=sp.r.domElement,c=mk(src.width,src.height);c.getContext("2d").drawImage(src,0,0);sp.grid.visible=gv;sp.floor.visible=fv;sp.hg.visible=hv;
  const d=c.getContext("2d").getImageData(0,0,c.width,c.height).data;let x0=c.width,y0=c.height,x1=-1,y1=-1;
  for(let y=0;y<c.height;y+=2)for(let x=0;x<c.width;x+=2)if(d[(y*c.width+x)*4+3]>16){if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y}
  if(x1<0)return null;x0=Math.max(0,x0-10);y0=Math.max(0,y0-10);x1=Math.min(c.width-1,x1+10);y1=Math.min(c.height-1,y1+10);const t=mk(x1-x0+1,y1-y0+1);t.getContext("2d").drawImage(c,x0,y0,t.width,t.height,0,0,t.width,t.height);return t}
/* увесь кадр простору як фон: темне тло замість прозорого, без допоміжної сітки */
function spaceBg(){const gv=sp.grid.visible,hv=sp.hg.visible;sp.grid.visible=false;sp.hg.visible=false;sp.r.render(sp.sc,sp.cam);const src=sp.r.domElement,c=mk(src.width,src.height),x=c.getContext("2d"),gr=x.createRadialGradient(c.width/2,c.height/2,0,c.width/2,c.height/2,Math.max(c.width,c.height)*.7);gr.addColorStop(0,"#2c2f5a");gr.addColorStop(1,"#15172b");x.fillStyle=gr;x.fillRect(0,0,c.width,c.height);x.drawImage(src,0,0);sp.grid.visible=gv;sp.hg.visible=hv;return c}
function spaceSkr(){if(!window.SKR){say("Зачекай секунду і спробуй ще раз.","tip");return}const t=spaceShot();if(!t){say("Спершу намалюй щось у просторі.","tip");return}
  SKR.putDialog({img:t,imgs:{bg:spaceBg()},name:"Мій 3D-малюнок",from:"barvynka",kinds:["hero","item","bg"],kind:"hero",clean:false}).then(id=>{if(id)EV("3d");if(id)whatNext("Твоя 3D-робота в рюкзаку. Куди її візьмемо?",["film","game","box"],1)})}
/* «Що далі?» — підказка, куди ще взяти свою роботу */
const TO=new URLSearchParams(location.search).get("to");
function whatNext(text,items,force){if(!window.SKR||!SKR.next||Barvynka.embed)return;const o={env:"barvynka",text,items,force};
  if(TO==="multstudiia")o.back={t:"Повернутися в МультСтудію",d:"Твоя сцена чекає там",fn(){if(window.opener&&!window.opener.closed){try{window.opener.focus()}catch(e){}window.close()}location.href=SKR.href("/seredovyshcha/multstudiia/")}};
  SKR.next(o)}
function stopSpace(){if(!sp)return;sp.stop=true;try{sp.r.dispose()}catch(e){}sp=null;$("#dlg").classList.remove("wide");setMode(page&&page.k==="blank"?"blank":"color")}
async function spaceGLB(){if(!sp||!sp.strokes.length){say("Спершу намалюй щось у просторі.","tip");return}const parts=[];let skipped=0;
  sp.g.updateMatrixWorld(true);sp.strokes.forEach(s=>{if(s.userData.img){skipped++;return}s.traverse(o=>{if(!o.isMesh)return;const m=Array.isArray(o.material)?o.material[0]:o.material;parts.push([o,"#"+(m&&m.color?m.color.getHexString():"ffffff")])})});
  if(!parts.length){say("Картинки з комп'ютера в GLB не переносяться. Збережи PNG або поклади малюнок у рюкзак.","tip",4000);return}
  const cols=[...new Set(parts.map(x=>x[1]))],tc=mk(16*cols.length,16),tx2=tc.getContext("2d");cols.forEach((c,i)=>{tx2.fillStyle=c;tx2.fillRect(i*16,0,16,16)});const P=[],U=[],I=[],inv=sp.g.matrixWorld.clone().invert();
  parts.forEach(([o,col])=>{const u=(cols.indexOf(col)*16+8)/tc.width,geo=o.geometry,pos=geo.attributes.position,base=P.length/3,mw=o.matrixWorld.clone().premultiply(inv);
    const v=new sp.T.Vector3();for(let i=0;i<pos.count;i++){v.fromBufferAttribute(pos,i).applyMatrix4(mw);P.push(v.x,v.y,v.z);U.push(u,.5)}
    if(geo.index){const ix=geo.index.array;for(let i=0;i<ix.length;i++)I.push(ix[i]+base)}else for(let i=0;i<pos.count;i++)I.push(base+i)});
  const png=new Uint8Array(await (await toBlob(tc)).arrayBuffer()),bytes=C.glb({pos:new Float32Array(P),uv:new Float32Array(U),idx:new Uint32Array(I)},png,"Мій простір");
  download(new Blob([bytes],{type:"model/gltf-binary"}),"prostir-3d-"+Date.now()+".glb");say(skipped?"Модель збережено. Картинки з комп'ютера в GLB не потрапили, їх видно лише в PNG.":"Модель збережено. Її можна відкрити в 3D-середовищах і Blender.","ok",3500)}

/* ---------- друк: листівка, лялька-вирізанка, 2 на аркуш ---------- */
function linesCanvas(){const t=mk(W,H),x=t.getContext("2d");x.fillStyle="#fff";x.fillRect(0,0,W,H);if(pix)x.drawImage(cv.cHint,0,0);x.drawImage(hiOn?cHi:cv.cLine,0,0,W,H);return t}
function fitDraw(x,img,X,Y,w,h){const k=Math.min(w/img.width,h/img.height),tw=img.width*k,th=img.height*k;x.drawImage(img,X+(w-tw)/2,Y+(h-th)/2,tw,th);return{x:X+(w-tw)/2,y:Y+(h-th)/2,w:tw,h:th}}
function printCard(){const c=mk(2100,1480),x=c.getContext("2d");x.fillStyle="#fff";x.fillRect(0,0,2100,1480);fitDraw(x,composite(),60,60,1080,1360);
  x.strokeStyle="#d6d3ea";x.lineWidth=4;x.setLineDash([18,14]);x.beginPath();x.moveTo(1200,60);x.lineTo(1200,1420);x.stroke();x.setLineDash([]);
  x.fillStyle="#5b3cc4";x.font="800 120px Unbounded,Nunito,sans-serif";x.textAlign="center";x.fillText("Вітаю!",1650,280);
  x.strokeStyle="#b9b4d6";x.lineWidth=3;for(let i=0;i<6;i++){x.beginPath();x.moveTo(1290,480+i*150);x.lineTo(2010,480+i*150);x.stroke()}
  x.fillStyle="#8a86a3";x.font="700 34px Nunito,sans-serif";x.fillText("Барвинка · urokinfo.com.ua",1650,1420);return c}
function printPuppet(){const h0=heroCrop();if(!h0)return null;const hm=heroMesh(h0),h=hm?hm.tex:h0;const c=mk(1480,2100),x=c.getContext("2d");x.fillStyle="#fff";x.fillRect(0,0,1480,2100);
  const box=fitDraw(mk(1,1).getContext("2d"),h,170,170,1140,1520),sil=mk(1480,2100),sx=sil.getContext("2d");sx.drawImage(h,box.x,box.y,box.w,box.h);sx.globalCompositeOperation="source-in";sx.fillStyle="#000";sx.fillRect(0,0,1480,2100);
  const ring=mk(1480,2100),rx=ring.getContext("2d");for(let a=0;a<32;a++){const an=a/32*Math.PI*2;rx.drawImage(sil,Math.cos(an)*30,Math.sin(an)*30)}
  rx.globalCompositeOperation="source-in";rx.fillStyle="#fff";rx.fillRect(0,0,1480,2100);
  const out=mk(1480,2100),ox=out.getContext("2d");for(let a=0;a<32;a++){const an=a/32*Math.PI*2;ox.drawImage(ring,Math.cos(an)*5,Math.sin(an)*5)}ox.globalCompositeOperation="source-in";ox.fillStyle="#5b6578";ox.fillRect(0,0,1480,2100);
  x.drawImage(out,0,0);x.drawImage(ring,0,0);const by=box.y+box.h+30;x.fillStyle="#fff";x.strokeStyle="#5b6578";x.lineWidth=5;x.setLineDash([20,12]);x.strokeRect(box.x+box.w*.2,by,box.w*.6,170);x.setLineDash([]);
  x.strokeStyle="#5b3cc4";x.setLineDash([6,10]);x.beginPath();x.moveTo(box.x+box.w*.2,by+85);x.lineTo(box.x+box.w*.8,by+85);x.stroke();x.setLineDash([]);
  x.drawImage(h,box.x,box.y,box.w,box.h);x.fillStyle="#62657a";x.font="700 40px Nunito,sans-serif";x.textAlign="center";
  x.fillText("✂️ Виріж по сірій лінії. Підставку загни по фіолетовому пунктиру.",740,2010);return c}
function printTwo(){const L=linesCanvas(),c=mk(2970,2100),x=c.getContext("2d");x.fillStyle="#fff";x.fillRect(0,0,2970,2100);fitDraw(x,L,40,40,1405,2020);fitDraw(x,L,1525,40,1405,2020);
  x.strokeStyle="#ccc";x.setLineDash([12,12]);x.lineWidth=3;x.beginPath();x.moveTo(1485,20);x.lineTo(1485,2080);x.stroke();return c}

/* ---------- меню для телефона ---------- */
function openMenu(){openDlg('<h3 id="dlgH">☰ Меню</h3><div class="menu">'+[["color","🎨 Розмальовки"],["blank","✏️ Чистий аркуш"],["mine","🖼️ Мої роботи"],["space","🧊 Простір 3D"],["fit","🔲 Увесь аркуш"],["snd",S.snd?"🔈 Вимкнути звуки":"🔊 Увімкнути звуки"],["mus",S.mus?"🎵 Вимкнути музику":"🎵 Тиха музика"],["badge","🏅 Мої значки"],["theme","🌓 Тема"],["help","❔ Як користуватися"],["home","← urokinfo"]].map(m=>'<button class="b" data-mn="'+m[0]+'">'+m[1]+'</button>').join("")+'</div><div class="acts"><button class="b" data-x>Закрити</button></div>')}

/* ---------- старт ---------- */
buildItems();if(innerWidth<=640)$("#tools").classList.add("mini");renderTools();renderLib();renderDay();updSound();
if(narrow())libOpen(false);
if(S.mus){const once=()=>{music(true);removeEventListener("pointerdown",once)};addEventListener("pointerdown",once)}
/* малюнки зі старої Малювалки (localStorage "mv-gal") — один раз у «Мої роботи» */
async function migrateMV(){try{if(localStorage.getItem("bv-mv-moved"))return;const G=JSON.parse(localStorage.getItem("mv-gal")||"[]");let n=0;
  for(let i=G.length-1;i>=0;i--){const im=await loadImg(G[i]),w=im.naturalWidth||800,h=im.naturalHeight||500,pc=mk(w,h),th=mk(320,240),tx=th.getContext("2d"),k=Math.min(320/w,240/h);
    pc.getContext("2d").drawImage(im,0,0);tx.fillStyle="#fff";tx.fillRect(0,0,320,240);tx.drawImage(im,(320-w*k)/2,(240-h*k)/2,w*k,h*k);
    await idbPut("works",{title:"Малюнок із Малювалки "+(G.length-i),date:Date.now()-i*1000,spec:{k:"img"},paint:await toBlob(pc),line:await toBlob(mk(w,h)),thumb:await toBlob(th,"image/jpeg",.82),stickers:[],filled:[],pixDone:null,nums:false});n++}
  localStorage.setItem("bv-mv-moved","1");if(n){if(S.cat==="mine")renderLib();setTimeout(()=>say("Твої малюнки з Малювалки ("+n+") тепер у «Моїх роботах».","ok",5000),2600)}}catch(e){}}
requestAnimationFrame(()=>{fitView();restore();if(!Barvynka.embed)migrateMV()});
/* герої, збережені до появи рюкзака, переносимо в 🎒 рюкзак один раз */
setTimeout(async()=>{try{if(!window.SKR||localStorage.getItem("barv-skr"))return;const as=await idbAll("assets");for(const a of as)await SKR.put({kind:"hero",name:a.name,from:"barvynka",img:a.png,t:a.date});localStorage.setItem("barv-skr","1")}catch(e){}},2500);
window.Barvynka={version:3,EV,colorAtView:(vx,vy)=>{const s=Math.min(W/800,H/600)*.97,ox=(W-800*s)/2,oy=(H-600*s)/2,x=Math.round(ox+vx*s),y=Math.round(oy+vy*s);if(x<3||y<3||x>=W-3||y>=H-3)return null;const d=xP.getImageData(x-3,y-3,7,7).data;let r=0,g=0,bl=0,n=0;for(let i=0;i<d.length;i+=4)if(d[i+3]>=40){r+=d[i];g+=d[i+1];bl+=d[i+2];n++}return n<10?null:C.rgb2hex(Math.round(r/n),Math.round(g/n),Math.round(bl/n))},openSvg:id=>{setMode("color");return openPage({k:"svg",id})},openBlank:()=>{setMode("blank");return openPage({k:"blank"},{quiet:true})},showLib:cat=>{setMode("color");S.cat=cat;saveSet();renderLib();libOpen(true)},setTool,idbPut,idbAll,photoPix,openAnim,openSpace,spaceGLB,printCard,printPuppet,printTwo,myMandala,startTrace,award,badges:()=>myB,dayItem,drawGuide,openBadges,openMenu,composite,openPage,addSticker,assets:()=>idbAll("assets"),heroCrop,heroMesh,heroMesh3,numsToggle,numsWand,numsWhere,setColor,act,state:()=>({W,H,hiOn,pix,A,view,page})};
addEventListener("hashchange",()=>{if(location.hash==="#space"&&!sp&&!Barvynka.embed)openSpace()});
setTimeout(()=>{if(Barvynka.embed)return;if(location.hash==="#space")openSpace();else if(TO==="multstudiia")say("Намалюй героя й натисни «🎒 У рюкзак» на панелі. Він одразу з'явиться в МультСтудії.","tip",7000)},700);
/* вбудовування в інші середовища: <iframe src="/barvynka/?embed=1">, обмін через postMessage (тільки свій сайт) */
(function(){const emb=new URLSearchParams(location.search).has("embed")&&parent!==window;Barvynka.embed=emb;if(!emb)return;document.body.classList.add("embed");
  const send=(type,d)=>parent.postMessage(Object.assign({src:"barvynka",type},d||{}),location.origin);
  Barvynka.sendArt=kind=>{kind=kind||"art";const c=kind==="hero"?heroCrop():composite();if(!c){say("Аркуш порожній.","tip");return false}
    send("art",{kind,title:titleNow(),png:c.toDataURL("image/png")});say(kind==="hero"?"Героя передано в середовище.":"Малюнок передано в середовище.","ok");return true};
  addEventListener("message",e=>{const d=e.data;if(e.origin!==location.origin||!d||d.dst!=="barvynka")return;
    if(d.type==="get"){autosave(true);Barvynka.sendArt(d.kind)}else if(d.type==="open"&&typeof d.url==="string"&&!/^(javascript|data:text)/i.test(d.url))openPage({k:"url",url:d.url})});
  send("ready",{version:Barvynka.version})})();
})();
