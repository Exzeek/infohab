/* Екскурсії сайтом на Driver.js (site/vendor/driver, MIT) у стилі «Інфо-хаб».
   IHTOUR.run(key, steps, {auto}) — steps: [{el:"#id", t:"Заголовок", d:"Пояснення", side:"bottom"}].
   Невидимі елементи пропускаються. auto:true — лише раз (localStorage ih-tour-<key>), і не в embed/iframe. */
(function(){"use strict";
 if(window.IHTOUR)return;
 var BUB='<svg viewBox="0 0 40 40" aria-hidden="true"><path fill="#3d2b1f" d="M9 13c2-8 20-8 22 0z"/><rect fill="#3d2b1f" x="6" y="12" width="28" height="3" rx="1.5"/><circle cx="20" cy="17" r="6" fill="#222"/><circle cx="17.5" cy="16.5" r="1.6" fill="#fff"/><circle cx="22.5" cy="16.5" r="1.6" fill="#fff"/><ellipse cx="20" cy="28" rx="11" ry="10" fill="#e03131"/><path d="M20 19v19" stroke="#222" stroke-width="1.6"/><circle cx="15" cy="25" r="2.2" fill="#222"/><circle cx="25" cy="25" r="2.2" fill="#222"/><circle cx="15.5" cy="32" r="1.8" fill="#222"/><circle cx="24.5" cy="32" r="1.8" fill="#222"/></svg>';
 var CSS=
  ".driver-popover.ih-tour{--t-bg:#fff;--t-ink:#18202f;--t-mut:#5b6578;--t-line:#dfe4ee;--t-acc:#2f5bea;--t-acc-ink:#fff;--t-acc-sh:#1d3a9a;--t-s2:#e9edf5;"+
   "background:var(--t-bg);color:var(--t-ink);border:2px solid var(--t-line);border-radius:16px;box-shadow:0 4px 0 var(--t-line),0 8px 24px #0004;padding:14px 16px 14px;max-width:min(340px,calc(100vw - 24px));font:400 16px/1.5 Nunito,system-ui,sans-serif}"+
  "@media (prefers-color-scheme:dark){:root:not([data-theme=light]) .driver-popover.ih-tour{--t-bg:#1a1f2a;--t-ink:#e8ecf4;--t-mut:#9aa4b6;--t-line:#2b3242;--t-acc:#7d9bff;--t-acc-ink:#11141b;--t-acc-sh:#4a63c4;--t-s2:#232a38}}"+
  ":root[data-theme=dark] .driver-popover.ih-tour{--t-bg:#1a1f2a;--t-ink:#e8ecf4;--t-mut:#9aa4b6;--t-line:#2b3242;--t-acc:#7d9bff;--t-acc-ink:#11141b;--t-acc-sh:#4a63c4;--t-s2:#232a38}"+
  ".ih-tour .driver-popover-title{display:flex;gap:8px;align-items:center;font:800 16px/1.25 Unbounded,Nunito,sans-serif;color:var(--t-ink);margin:0 28px 6px 0}"+
  ".ih-tour .driver-popover-title .ih-bub{width:30px;height:30px;flex:none;filter:drop-shadow(0 2px 0 rgba(0,0,0,.15))}.ih-tour .ih-bub svg{width:100%;height:100%;display:block}"+
  ".ih-tour .driver-popover-description{font:600 16px/1.5 Nunito,system-ui,sans-serif;color:var(--t-ink)}"+
  ".ih-tour .driver-popover-progress-text{font:700 13px 'JetBrains Mono',monospace;color:var(--t-mut)}"+
  ".ih-tour .driver-popover-footer{margin-top:12px;gap:8px;align-items:center}.ih-tour .driver-popover-navigation-btns{gap:8px}"+
  ".ih-tour .driver-popover-footer button{font:800 15px Nunito,system-ui,sans-serif;text-shadow:none;border:0;border-radius:12px;padding:9px 14px;min-height:44px;background:var(--t-s2);color:var(--t-ink);box-shadow:0 3px 0 var(--t-line)}"+
  ".ih-tour .driver-popover-footer .driver-popover-next-btn{background:var(--t-acc);color:var(--t-acc-ink);box-shadow:0 3px 0 var(--t-acc-sh)}"+
  ".ih-tour .driver-popover-footer button:active{transform:translateY(2px);box-shadow:none}.ih-tour button:focus-visible{outline:3px solid var(--t-acc);outline-offset:2px}"+
  ".ih-tour .driver-popover-close-btn{color:var(--t-mut);width:36px;height:36px;font-size:22px;top:4px;right:4px}.ih-tour .driver-popover-close-btn:hover{color:var(--t-ink)}"+
  ".ih-tour .driver-popover-arrow-side-left.driver-popover-arrow{border-left-color:var(--t-bg)}.ih-tour .driver-popover-arrow-side-right.driver-popover-arrow{border-right-color:var(--t-bg)}"+
  ".ih-tour .driver-popover-arrow-side-top.driver-popover-arrow{border-top-color:var(--t-bg)}.ih-tour .driver-popover-arrow-side-bottom.driver-popover-arrow{border-bottom-color:var(--t-bg)}"+
  ".driver-active-element{outline:3px solid #2f5bea!important;outline-offset:3px;border-radius:12px}"+
  "@media (prefers-reduced-motion:reduce){.driver-popover,.driver-overlay{animation:none!important;transition:none!important}}";
 var loading=null;
 function need(){if(window.driver&&window.driver.js)return Promise.resolve();if(loading)return loading;
  loading=new Promise(function(ok,no){var l=document.createElement("link");l.rel="stylesheet";l.href="/site/vendor/driver/driver.css";document.head.appendChild(l);
   var st=document.createElement("style");st.textContent=CSS;document.head.appendChild(st);
   var s=document.createElement("script");s.src="/site/vendor/driver/driver.js.iife.js";s.onload=function(){ok()};s.onerror=no;document.head.appendChild(s)});return loading}
 function vis(el){if(!el)return false;var r=el.getBoundingClientRect();if(!r.width&&!r.height)return false;var s=getComputedStyle(el);return s.visibility!=="hidden"&&s.display!=="none"}
 function ls(k,v){try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){return null}}
 function run(key,steps,o){o=o||{};
  if(o.auto){if(ls("ih-tour-"+key)||window.top!==window||/[?&]embed=1/.test(location.search)||navigator.webdriver&&!/[?&]tour=1/.test(location.search))return Promise.resolve(false)}
  return need().then(function(){
   var S=steps.map(function(s){return Object.assign({},s,{node:typeof s.el==="string"?document.querySelector(s.el):s.el})}).filter(function(s){return !s.el||vis(s.node)});
   if(!S.length)return false;if(o.auto)ls("ih-tour-"+key,"1");
   var d=window.driver.js.driver({showProgress:S.length>1,progressText:"{{current}} з {{total}}",nextBtnText:"Далі →",prevBtnText:"← Назад",doneBtnText:"Готово ✓",
    popoverClass:"ih-tour",overlayOpacity:.55,stagePadding:6,stageRadius:12,allowClose:true,smoothScroll:!matchMedia("(prefers-reduced-motion:reduce)").matches,
    onPopoverRender:function(p){if(!p.title.querySelector(".ih-bub")){var b=document.createElement("span");b.className="ih-bub";b.innerHTML=BUB;p.title.prepend(b)}},
    steps:S.map(function(s){return{element:s.node||undefined,popover:{title:s.t,description:s.d,side:s.side||"bottom",align:s.align||"start"}}})});
   d.drive();window.__ihTour=d;return true})}
 function button(label){var b=document.createElement("button");b.type="button";b.className="ih-tour-btn";b.textContent=label||"🧭 Екскурсія";return b}
 window.IHTOUR={run:run,button:button,seen:function(k){return !!ls("ih-tour-"+k)}};
})();
