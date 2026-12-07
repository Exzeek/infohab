/* Поділитися: Google Classroom і «Надіслати колезі».
   USHARE.html({url,title,body,type,colleague}) → HTML двох кнопок; кліки обробляються тут.
   type: assignment | material (для Classroom). colleague: посилання для колеги (типово url). */
(function(){if(window.USHARE)return;
var E=function(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})};
function cr(o){return "https://classroom.google.com/share?url="+encodeURIComponent(o.url)+(o.title?"&title="+encodeURIComponent(o.title):"")+(o.body?"&body="+encodeURIComponent(o.body):"")+"&itemtype="+(o.type||"material")}
function css(){if(document.getElementById("ushCss"))return;var s=document.createElement("style");s.id="ushCss";
 s.textContent=".ush{display:inline-flex;gap:8px;flex-wrap:wrap}.ush a,.ush button{display:inline-flex;align-items:center;gap:6px;border:1px solid #c9d3c4;background:#fff;color:#1b1e28;border-radius:10px;padding:8px 12px;font:800 14px Nunito,system-ui,sans-serif;text-decoration:none;cursor:pointer}.ush a.cr{border-color:#1e8e3e;color:#1e7a36}.ush svg{width:18px;height:18px}@media (prefers-color-scheme:dark){.ush a,.ush button{background:#1b1e28;color:#eef0f5;border-color:#2c3040}.ush a.cr{color:#69db7c;border-color:#2f9e44}}";
 document.head.appendChild(s)}
var ICON='<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="2" fill="#1e8e3e"/><rect x="4" y="6" width="16" height="12" fill="#fff"/><circle cx="12" cy="10.5" r="2" fill="#1e8e3e"/><path d="M8 16c.6-2 2.2-3 4-3s3.4 1 4 3z" fill="#1e8e3e"/></svg>';
function html(o){css();var col=o.colleague||o.url;
 return '<span class="ush"><a class="cr" href="'+E(cr(o))+'" target="_blank" rel="noopener" title="Відкриє Google Classroom: оберіть клас і опублікуйте">'+ICON+'Поділитися в Classroom</a>'+
  (o.colleague===false?'':'<button type="button" class="col" data-u="'+E(col)+'" data-t="'+E(o.title||"")+'">👩‍🏫 Надіслати колезі</button>')+'</span>'}
function toast(t){var d=document.createElement("div");d.textContent=t;d.setAttribute("role","status");d.style.cssText="position:fixed;left:50%;bottom:20px;transform:translateX(-50%);z-index:100001;background:#1b1e28;color:#fff;border-radius:12px;padding:10px 16px;font:700 15px Nunito,system-ui,sans-serif;box-shadow:0 8px 24px #0004";document.body.appendChild(d);setTimeout(function(){d.remove()},3500)}
document.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest(".ush .col");if(!b)return;e.preventDefault();
 var u=b.dataset.u,t=b.dataset.t,text="Колего, ділюся матеріалом з інформатики"+(t?" «"+t+"»":"")+". Безкоштовно, учні працюють без реєстрації, а ви бачите результати в Пульті: ";
 try{window.UE&&UE("ev-share-colleague",location.pathname)}catch(x){}
 if(navigator.share){navigator.share({title:t||"urokinfo",text:text,url:u}).catch(function(){});return}
 try{navigator.clipboard.writeText(text+u).then(function(){toast("📋 Текст і посилання скопійовано — вставте в месенджер або лист")},function(){prompt("Скопіюйте:",text+u)})}catch(x){prompt("Скопіюйте:",text+u)}});
document.addEventListener("click",function(e){var a=e.target.closest&&e.target.closest(".ush a.cr");if(a)try{window.UE&&UE("ev-share-classroom",location.pathname)}catch(x){}},true);
window.USHARE={html:html,classroomUrl:cr};
function auto(){if(document.querySelector(".ush"))css()}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",auto):auto();
})();
