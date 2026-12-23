/* лише для пробної копії: підставляє шлях гілки до адрес сайту, що починаються з «/» */
const P=new URL(self.registration.scope).pathname;
self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",e=>e.waitUntil(self.clients.claim()));
self.addEventListener("fetch",e=>{const u=new URL(e.request.url);if(u.origin!==location.origin||u.pathname.endsWith("/sw.js"))return;
 let p=u.pathname;if(!p.startsWith(P))p=P+p.replace(/^\//,"");if(p.endsWith("/"))p+="index.html";
 const js=/\/site\/(season|nav)\.js$/.test(p),doc=e.request.mode==="navigate"||/\.html$/.test(p);if(p===u.pathname&&!js&&!doc)return;
 e.respondWith(fetch(p+u.search).then(r=>doc?r.text().then(t=>new Response(t.replace(/<head>/i,'<head><script>window.__ugd=1</scr'+'ipt>').replace('var h=location.hostname;if(location.protocol==="file:"','var h=location.hostname;if(1').replace(/(href|src|poster|data-src|data-poster|data-v|data-p)="\/(?!\/)/g,"$1=\""+P)+'<style>#ugd{display:none!important}</style><script>addEventListener("click",function(e){var a=e.target.closest&&e.target.closest("a[href^=\\"/\\"]"),h=a&&a.getAttribute("href");if(h&&h.indexOf("'+P+'")!==0)a.setAttribute("href","'+P+'"+h.slice(1))},true);document.querySelectorAll(".hubAddr").forEach(function(e){e.textContent="urokinfo.com.ua"})</scr'+'ipt>',{status:r.status,headers:{"content-type":"text/html; charset=utf-8"}})):
  js?r.text().then(t=>new Response(t.replace(/location\.pathname===?"\/"/g,'location.pathname==="'+P+'"').replace("P=location.pathname,",'P=location.pathname.replace("'+P+'","/"),'),{status:r.status,headers:{"content-type":"text/javascript; charset=utf-8"}})):r))});
