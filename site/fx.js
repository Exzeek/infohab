/* fx.js — святкування результату в стилі «Інфо-хаб» (anime.js): зірки розлітаються з блоку оцінки,
   Бульбик вистрибує з підбадьоренням. Не блокує сторінку, зникає сам за ~2,5 с.
   Якщо в системі «менше руху» — лише короткий нерухомий значок. Бібліотека: /site/vendor/anime/anime.min.js (MIT).
   IHFX.win({stars:1..3, el:елемент, text?:"…"}) */
(function(){"use strict";
if(window.IHFX)return;
const SRC="/site/vendor/anime/anime.min.js";
const BUB='<svg viewBox="0 0 40 40" width="64" height="64" aria-hidden="true"><ellipse cx="20" cy="9" rx="11" ry="5" fill="#3d2b1f"/><rect x="6" y="10" width="28" height="3" rx="1.5" fill="#3d2b1f"/><circle cx="20" cy="16" r="6" fill="#222"/><circle cx="17.5" cy="15.5" r="1.6" fill="#fff"/><circle cx="22.5" cy="15.5" r="1.6" fill="#fff"/><ellipse cx="20" cy="28" rx="11" ry="10" fill="#e03131"/><path d="M20 19v19" stroke="#222" stroke-width="1.4"/><circle cx="15" cy="25" r="2.2" fill="#222"/><circle cx="25" cy="25" r="2.2" fill="#222"/><circle cx="15.5" cy="32" r="1.8" fill="#222"/><circle cx="24.5" cy="32" r="1.8" fill="#222"/></svg>';
const SAY=["Є! Усе зараховано","Чудово, майже ідеально!","Бездоганно! Три зірки!"];
const reduce=()=>matchMedia("(prefers-reduced-motion:reduce)").matches;
let lp=null;
function load(){if(window.anime)return Promise.resolve();return lp||(lp=new Promise((ok,no)=>{const s=document.createElement("script");s.src=SRC;s.onload=ok;s.onerror=()=>{lp=null;no()};document.head.append(s)}))}
function css(){if(document.getElementById("ihfx-css"))return;const s=document.createElement("style");s.id="ihfx-css";s.textContent=`
.ihfx{position:fixed;inset:0;pointer-events:none;z-index:9998;overflow:hidden}
.ihfx i{position:absolute;left:0;top:0;width:14px;height:14px;font-style:normal;line-height:1}
.ihfx .st{font-size:22px}.ihfx .dt{border-radius:4px}
.ihfx-bub{position:fixed;z-index:9999;pointer-events:none;display:flex;align-items:flex-end;gap:6px}
.ihfx-say{background:#fff;color:#18202f;border:2px solid #18202f;border-radius:14px;padding:6px 12px;font:800 16px/1.25 Nunito,system-ui,sans-serif;box-shadow:0 4px 0 #18202f;margin-bottom:34px;white-space:nowrap}
@media (prefers-color-scheme:dark){.ihfx-say{background:#1a1f2a;color:#e8ecf4;border-color:#e8ecf4;box-shadow:0 4px 0 #000}}`;document.head.append(s)}
function win(o){o=o||{};const n=Math.max(1,Math.min(3,o.stars|0||1)),el=o.el||document.body,r=el.getBoundingClientRect();
 css();const cx=r.left+Math.min(r.width,260)/2,cy=Math.max(40,Math.min(innerHeight-60,r.top+40));
 const bub=document.createElement("div");bub.className="ihfx-bub";bub.innerHTML=BUB+`<span class="ihfx-say">${o.text||SAY[n-1]}</span>`;
 bub.style.left=Math.max(8,Math.min(innerWidth-300,r.left))+"px";bub.style.top=Math.max(8,Math.min(innerHeight-110,r.top-96))+"px";
 if(reduce()){document.body.append(bub);setTimeout(()=>bub.remove(),2200);return Promise.resolve()}
 return load().then(()=>{const lay=document.createElement("div");lay.className="ihfx";const cs=getComputedStyle(document.documentElement);
  const acc=(cs.getPropertyValue("--acc")||cs.getPropertyValue("--accent")||"#2f5bea").trim()||"#2f5bea",cols=[acc,"#ffb020","#e03131","#2f9e4f","#7a4fd8"];
  const parts=[];for(let i=0;i<14+n*8;i++){const e=document.createElement("i");if(i%3===0){e.className="st";e.textContent="⭐"}else{e.className="dt";e.style.background=cols[i%cols.length]}
   e.style.transform=`translate(${cx}px,${cy}px)`;lay.append(e);parts.push(e)}
  document.body.append(lay,bub);
  anime({targets:parts,translateX:()=>cx+anime.random(-170,170),translateY:()=>cy+anime.random(-150,60),rotate:()=>anime.random(-200,200),scale:[{value:[0,1.1],duration:300},{value:.6,duration:900}],
   opacity:[{value:1,duration:200},{value:0,duration:600,delay:900}],easing:"easeOutExpo",duration:1700,delay:anime.stagger(12)});
  anime({targets:parts,translateY:"+=60",duration:900,delay:700,easing:"easeInQuad"});
  anime.timeline({targets:bub,easing:"easeOutElastic(1,.6)"}).add({translateY:[40,0],opacity:[0,1],duration:700}).add({translateY:[0,-14,0],duration:500,easing:"easeInOutSine"},"-=200")
   .add({opacity:0,duration:400,delay:900,easing:"linear",complete:()=>{bub.remove();lay.remove()}});
 }).catch(()=>{document.body.append(bub);setTimeout(()=>bub.remove(),2000)})}
window.IHFX={win};
})();
