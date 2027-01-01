/* attn.js — робить нове питання/тікет помітним: більший шрифт, лічильник-пігулка,
   спалах «🆕 Нове питання», підказка-стрілка, якщо питання поза екраном. */
(function(){
if(window.__ATTN)return;window.__ATTN=1;
var css=''
+'.q{font-size:clamp(19px,2.4vw,23px)!important;line-height:1.35}'
+'.ticket{border-left-width:7px!important;padding:14px 16px!important}'
+'.attn-cnt{display:inline-block;align-self:start;justify-self:start;width:max-content;background:var(--class,#e8590c);color:#fff!important;font-weight:800!important;font-size:15px!important;padding:4px 12px;border-radius:999px;letter-spacing:.2px}'
+'@keyframes attnPop{0%{transform:translateY(-10px) scale(.97);opacity:.3}25%{transform:none;opacity:1;box-shadow:0 0 0 10px rgba(255,212,59,.85)}60%{box-shadow:0 0 0 4px rgba(255,212,59,.6)}100%{box-shadow:0 0 0 0 rgba(255,212,59,0)}}'
+'.attn-new{position:relative;animation:attnPop 1.4s ease-out 2;border-radius:12px;outline:3px solid #fab005;outline-offset:3px}'
+'.attn-tag{display:inline-block;width:max-content;justify-self:start;align-self:start;background:#fab005;color:#1b1e28;font:900 13px/1 var(--f-body,system-ui);padding:5px 10px;border-radius:999px;margin-bottom:6px;text-transform:uppercase;letter-spacing:.5px;animation:attnPop 1.4s ease-out}'
+'.attn-old{opacity:.55;font-size:14px!important;transition:opacity .4s}'
+'#attnFloat{position:fixed;left:50%;transform:translateX(-50%);z-index:9999;background:#fab005;color:#1b1e28;border:0;border-radius:999px;padding:12px 20px;font:900 16px var(--f-body,system-ui);box-shadow:0 6px 20px #0005;cursor:pointer;animation:attnBob 1s ease-in-out infinite}'
+'@keyframes attnBob{50%{transform:translateX(-50%) translateY(-5px)}}'
+'@media (prefers-reduced-motion:reduce){.attn-new,.attn-tag,#attnFloat{animation:none!important}}';
var st=document.createElement("style");st.textContent=css;document.head.appendChild(st);

var t0=Date.now(),quiet=0,floatEl=null,io=null;
document.addEventListener("click",function(e){if(e.target.closest&&e.target.closest('[role=tab],.tabs button,nav button,.tab'))quiet=Date.now()},true);

var CNT=/^\D{0,40}\d+\s*(з|\/|із)\s*\d+\s*$/;
function markCounters(root){(root.querySelectorAll?root:document).querySelectorAll(".muted").forEach(function(m){if(!m.classList.contains("attn-cnt")&&CNT.test((m.textContent||"").trim())&&m.textContent.length<50)m.classList.add("attn-cnt")})}
function vis(el){return !!(el.offsetParent||el.getClientRects().length)}
function inView(el){var r=el.getBoundingClientRect();return r.bottom>60&&r.top<innerHeight-60}
function host(q){return q.closest(".ticket")||q}

function hideFloat(){if(floatEl){floatEl.remove();floatEl=null}if(io){io.disconnect();io=null}}
function showFloat(el,label){hideFloat();var up=el.getBoundingClientRect().top<0;
 floatEl=document.createElement("button");floatEl.id="attnFloat";floatEl.type="button";floatEl.textContent=label+(up?" ↑":" ↓");floatEl.style[up?"top":"bottom"]="18px";
 floatEl.onclick=function(){el.scrollIntoView({behavior:"smooth",block:"center"});hideFloat()};document.body.appendChild(floatEl);
 if("IntersectionObserver"in window){io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting)hideFloat()})});io.observe(el)}
 setTimeout(hideFloat,12000)}

function flash(el,label,fbScope){
 if(!vis(el))return;
 el.classList.remove("attn-new");void el.offsetWidth;el.classList.add("attn-new");
 var pv=el.previousElementSibling;if(pv&&pv.classList.contains("attn-tag"))pv.remove();var old=el.querySelector(":scope > .attn-tag");if(old)old.remove();
 var tag=document.createElement("div");tag.className="attn-tag";tag.textContent=label;tag.setAttribute("aria-hidden","true");if(el.matches(".q"))el.parentNode.insertBefore(tag,el);else el.insertBefore(tag,el.firstChild);
 setTimeout(function(){el.classList.remove("attn-new");tag.remove()},6000);
 if(fbScope)fbScope.querySelectorAll(".fb.ok").forEach(function(f){if(!el.contains(f))f.classList.add("attn-old")});
 if(!inView(el))showFloat(el,label);}

function onNewQ(q){var h=host(q),card=q.closest(".card");markCounters(card||document);
 if(card&&card.classList.contains("ots"))return;/* site/otsinka.js показує нове завдання сам */var lbl=/Тікет|тікет/.test((card&&card.textContent)||"")?"🆕 Новий тікет":"🆕 Нове питання";flash(h,lbl,card)}

var mo=new MutationObserver(function(ms){
 var now=Date.now(),qs=[],cards=[];
 ms.forEach(function(m){
  if(m.type==="attributes"){var c=m.target;if(c.matches&&c.matches("#mRoot > .card")&&!c.hidden&&m.oldValue!==null)cards.push(c);return}
  if(m.type==="childList"&&[].concat([].slice.call(m.addedNodes),[].slice.call(m.removedNodes)).every(function(n){return n.nodeType===1&&(n.classList.contains("attn-tag")||n.id==="attnFloat")}))return;
  var tg=m.target.nodeType===1?m.target:m.target.parentNode;
  if(tg&&tg.closest){var fb=tg.closest(".fb");if(fb)fb.classList.remove("attn-old");
   var tq=tg.closest(".q");if(tq&&qs.indexOf(tq)<0)qs.push(tq)}
  m.addedNodes.forEach(function(n){if(n.nodeType!==1)return;if(n.closest&&n.closest("#resPanel,#attnFloat"))return;
   if(n.matches(".q")&&qs.indexOf(n)<0)qs.push(n);n.querySelectorAll&&n.querySelectorAll(".q").forEach(function(x){if(qs.indexOf(x)<0)qs.push(x)});
   if(n.matches(".card")&&n.parentNode&&n.parentNode.id==="mRoot")cards.push(n)});
 });
 if(qs.length||cards.length)markCounters(document);
 if(now-t0<1500||now-quiet<700)return;
 qs=qs.filter(function(q){return vis(q)&&!q.closest(".attn-tag")&&!q.closest("#resPanel")});
 if(cards.length===1&&cards[0].querySelectorAll(".q").length<=1){flash(cards[0],"🆕 Новий етап",null);return}
 if(qs.length===0||qs.length>2)return;
 onNewQ(qs[qs.length-1]);
});
function go(){markCounters(document);mo.observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:["hidden"],attributeOldValue:true})}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",go);else go();
})();
/* ⏭ Пропуск етапу в місіях із власним модулем (стандартні етапи мають кнопку в самому рушії) */
(function(){
 function tick(){var LS=window.__LS;if(!LS||!LS.L||!LS.L.mission||(LS.L.mission.stages||[]).length)return;var it=(LS.S&&LS.S.m&&LS.S.m.items)||[],root=document.getElementById("mRoot");if(!root)return;
  var cards=[].slice.call(root.querySelectorAll(":scope > .card"));
  it.forEach(function(x,i){if(!x||x.done||(x.err||0)<2)return;
   var c=cards.filter(function(cd){var p=cd.querySelector(".pill");return p&&p.textContent.trim()===x.code})[0]||cards[i];if(!c||c.hidden||c.querySelector(".skipb2"))return;
   var b=document.createElement("button");b.type="button";b.className="btn ghost small skipb2";b.style.marginTop="8px";b.textContent="⏭ Пропустити етап (0 балів)";
   b.onclick=function(){x.done=true;x.skip=true;b.remove();c.classList.add("done");var n=document.createElement("div");n.className="fb info";n.textContent="⏭ Етап пропущено. Розбери його з учителем — переходь до наступного.";c.append(n);
    var nx=c.nextElementSibling;while(nx&&!nx.classList.contains("card"))nx=nx.nextElementSibling;if(nx&&nx.hidden){nx.hidden=false;nx.scrollIntoView({behavior:"smooth",block:"center"})}
    try{LS.api.report({items:it})}catch(e){}};
   c.append(b)})}
 setInterval(tick,1500);
})();

/* подія: місію завершено */
(function(){var iv=setInterval(function(){var LS=window.__LS;if(LS&&LS.S&&LS.S.m&&LS.S.m.fin){clearInterval(iv);window.UE&&UE("ev-mission-done",location.pathname)}},3000)})();
