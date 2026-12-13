/* kroky.js — «Склади програму з кроків»: блоки перетягуються (SortableJS) або додаються кнопкою «+».
   Цикли можна вкладати один в один. Працює і без перетягування: «+», ↑, ↓, ✕.
   Kroky.mount(root, {blocks:[{k,ic,tx,loop?,sc?}], empty?, inner?})
     → {tree(), flat(), clear(), add(k, toLoop?), onChange}
   tree(): [{k}|{k,loop:n,body:[...]}]; flat(): масив k у порядку виконання.
   Бібліотека: /site/vendor/sortable/Sortable.min.js (вантажиться лише коли потрібна). */
(function(){
"use strict";
const SRC="/site/vendor/sortable/Sortable.min.js";
let loading=null;
function load(){if(window.Sortable)return Promise.resolve(window.Sortable);
 return loading||(loading=new Promise((res,rej)=>{const s=document.createElement("script");s.src=SRC;s.async=true;s.onload=()=>window.Sortable?res(window.Sortable):rej();s.onerror=()=>{loading=null;rej()};document.head.append(s)}));}
const CSS=`.kr{display:grid;gap:12px;grid-template-columns:1fr}
@media(min-width:760px){.kr{grid-template-columns:minmax(220px,260px) 1fr}}
.kr h4{margin:0 0 8px;font:800 15px var(--f-body,system-ui);color:var(--muted,#5b6578)}
.kr-pool,.kr-prog,.kr-in{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:8px}
.kr-prog{min-height:120px;padding:10px;border:2px dashed var(--line,#dfe4ee);border-radius:14px;background:var(--bg,#f4f6fb)}
.kr-prog.tgt,.kr-loop.tgt>.kr-in{border-color:var(--class,var(--accent,#2f5bea));border-style:solid}
.kr-b{background:var(--surface-2,#e9edf5);color:var(--ink,#18202f);border:2px solid var(--line,#dfe4ee);border-radius:12px;padding:0 4px 0 10px;font:700 16px/1.25 var(--f-body,system-ui);display:flex;align-items:center;gap:8px;min-height:48px;touch-action:manipulation;user-select:none;-webkit-user-select:none;box-shadow:0 3px 0 var(--line,#dfe4ee)}
.kr-b .ic{font-size:20px;line-height:1;flex:none}.kr-b .tx{flex:1;padding:8px 0;min-width:0;overflow-wrap:anywhere}
.kr-b.act{border-left:6px solid var(--class,#2f5bea)}
.kr-loop{flex-direction:column;align-items:stretch;padding:0 4px 8px 8px;background:color-mix(in srgb,#e8a33d 16%,var(--surface,#fff));border-color:color-mix(in srgb,#e8a33d 60%,var(--line,#dfe4ee))}
.kr-loop>.hd{display:flex;align-items:center;gap:8px;min-height:46px;cursor:pointer;border-radius:10px}
.kr-loop>.hd:focus-visible{outline:3px solid var(--class,#2f5bea);outline-offset:2px}
.kr-loop>.kr-in{min-height:52px;padding:8px;border:2px dashed color-mix(in srgb,#e8a33d 55%,var(--line,#dfe4ee));border-radius:10px;background:var(--surface,#fff);margin-left:10px}
.kr-tools{display:flex;gap:2px;flex:none}
.kr-tools button,.kr-add{width:40px;height:40px;border:0;border-radius:10px;background:transparent;color:var(--ink,#18202f);font:800 17px var(--f-body,system-ui);cursor:pointer}
.kr-tools button:hover{background:var(--line,#dfe4ee)}
.kr-add{background:var(--class,#2f5bea);color:#fff;font-size:22px;flex:none}
.kr-pool .kr-tools,.kr-pool .kr-in{display:none}.kr-pool .kr-loop{padding-bottom:0}
.kr-prog .kr-add{display:none}
.kr-pool .kr-b{cursor:grab}
.kr-empty{color:var(--muted,#5b6578);font:600 14px var(--f-body,system-ui);padding:6px 4px;pointer-events:none}
.kr-tip{font:600 13px/1.4 var(--f-body,system-ui);color:var(--muted,#5b6578);margin:8px 0 0}
.sortable-ghost{opacity:.45}.sortable-chosen{box-shadow:0 0 0 3px var(--class,#2f5bea)}
@media(max-width:480px){.kr-tools button{width:34px}}
@media (prefers-reduced-motion:reduce){.kr *{transition:none!important;animation:none!important}}`;
function css(){if(document.getElementById("kr-css"))return;const s=document.createElement("style");s.id="kr-css";s.textContent=CSS;document.head.append(s)}
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));

function mount(root,cfg){
 css();const B=cfg.blocks,by=k=>B.find(b=>b.k===k);
 const EMPTY=cfg.empty||"Перетягни сюди перший крок або натисни «+»",INNER=cfg.inner||"сюди — що повторювати";
 root.innerHTML='<div class="kr"><div><h4>Блоки</h4><ul class="kr-pool"></ul><p class="kr-tip">Натисни на заголовок циклу в програмі — і «+» додаватиме блоки всередину нього.</p></div><div><h4>Програма</h4><ul class="kr-prog tgt" aria-label="Програма"></ul></div></div>';
 const pool=root.querySelector(".kr-pool"),prog=root.querySelector(".kr-prog");let target=prog,S=null;
 const api={onChange:null};
 function mk(b){const li=document.createElement("li");li.className="kr-b"+(b.loop?" kr-loop":" act");li.dataset.k=b.k;
  const tools='<span class="kr-tools"><button type="button" data-a="up" aria-label="Вище: '+esc(b.tx)+'">↑</button><button type="button" data-a="dn" aria-label="Нижче: '+esc(b.tx)+'">↓</button><button type="button" data-a="del" aria-label="Прибрати: '+esc(b.tx)+'">✕</button></span><button type="button" class="kr-add" aria-label="Додати: '+esc(b.tx)+'">+</button>';
  if(b.loop)li.innerHTML='<div class="hd"><span class="ic" aria-hidden="true">'+b.ic+'</span><span class="tx">'+esc(b.tx)+'</span>'+tools+'</div><ul class="kr-in"></ul>';
  else li.innerHTML='<span class="ic" aria-hidden="true">'+b.ic+'</span><span class="tx">'+esc(b.tx)+'</span>'+tools;
  return li}
 B.forEach(b=>pool.append(mk(b)));
 const opts=()=>({group:"kr",animation:150,fallbackOnBody:true,swapThreshold:.65,delay:150,delayOnTouchOnly:true,touchStartThreshold:4,filter:".kr-empty,button",preventOnFilter:false,onSort:refresh,onAdd:e=>{live(e.item);wire(e.item);refresh()}});
 function wire(li){if(!S)return;li.querySelectorAll(".kr-in").forEach(ul=>{if(!ul._s)ul._s=S.create(ul,opts())});
  }
 function live(n){n.querySelectorAll(".hd").forEach(h=>{h.tabIndex=0;h.setAttribute("role","button");h.setAttribute("aria-label",h.querySelector(".tx").textContent+": натисни, щоб додавати блоки всередину")})}
 function setTarget(t){root.querySelectorAll(".tgt").forEach(x=>x.classList.remove("tgt"));target=t;(t===prog?prog:t.parentElement).classList.add("tgt")}
 function add(k,ul){const n=mk(by(k));(ul||target).append(n);live(n);wire(n);refresh();return n}
 root.addEventListener("click",e=>{
  const b=e.target.closest("button"),li=e.target.closest(".kr-b");
  if(b&&b.classList.contains("kr-add")&&li&&pool.contains(li)){add(li.dataset.k);return}
  if(b&&b.dataset.a&&li&&prog.contains(li)){
   if(b.dataset.a==="del"){if(li.contains(target))setTarget(prog);li.remove()}
   if(b.dataset.a==="up"){const p=li.previousElementSibling;if(p&&p.dataset.k)p.before(li);else{const outer=li.parentElement.closest(".kr-loop");if(outer)outer.before(li)}}
   if(b.dataset.a==="dn"){const n=li.nextElementSibling;if(n&&n.dataset.k)n.after(li);else{const outer=li.parentElement.closest(".kr-loop");if(outer)outer.after(li)}}
   refresh();return}
  const hd=e.target.closest(".kr-loop>.hd");
  if(hd&&prog.contains(hd)){const ul=hd.nextElementSibling;setTarget(target===ul?prog:ul)}});
 root.addEventListener("keydown",e=>{const hd=e.target.closest&&e.target.closest(".kr-loop>.hd");if(hd&&e.target===hd&&(e.key==="Enter"||e.key===" ")){e.preventDefault();hd.click()}});
 function tree(ul){return[...ul.children].filter(li=>li.dataset.k).map(li=>{const b=by(li.dataset.k);return b.loop?{k:b.k,loop:b.loop,body:tree(li.querySelector(".kr-in"))}:{k:b.k}})}
 function flat(n,out){out=out||[];n.forEach(x=>{if(x.loop){for(let i=0;i<x.loop&&out.length<500;i++)flat(x.body,out)}else out.push(x.k)});return out}
 function refresh(){
  root.querySelectorAll(".kr-prog,.kr-prog .kr-in").forEach(ul=>{const has=[...ul.children].some(li=>li.dataset.k);let em=[...ul.children].find(li=>li.classList.contains("kr-empty"));
   if(has&&em)em.remove();if(!has&&!em){em=document.createElement("li");em.className="kr-empty";em.textContent=ul===prog?EMPTY:INNER;ul.append(em)}});
  if(!prog.contains(target))setTarget(prog);
  if(api.onChange)api.onChange(tree(prog))}
 api.tree=()=>tree(prog);api.flat=()=>flat(tree(prog));api.add=add;api.root=root;
 api.clear=()=>{prog.innerHTML="";setTarget(prog);refresh()};
 api.lock=on=>{root.querySelectorAll("button").forEach(b=>b.disabled=!!on);if(S){[pool,prog,...prog.querySelectorAll(".kr-in")].forEach(ul=>ul._s&&ul._s.option("disabled",!!on))}};
 refresh();
 load().then(Sortable=>{S=Sortable;pool._s=S.create(pool,{group:{name:"kr",pull:"clone",put:false},sort:false,animation:150,delay:150,delayOnTouchOnly:true,filter:"button",preventOnFilter:false});
  prog._s=S.create(prog,opts());prog.querySelectorAll(".kr-loop").forEach(wire)}).catch(()=>{});
 return api}
window.Kroky={mount,load};
})();
