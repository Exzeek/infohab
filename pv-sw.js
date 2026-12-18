/* лише для пробної копії: підставляє шлях гілки до адрес сайту, що починаються з «/» */
const P=new URL(self.registration.scope).pathname;
self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",e=>e.waitUntil(self.clients.claim()));
self.addEventListener("fetch",e=>{const u=new URL(e.request.url);if(u.origin!==location.origin||u.pathname.endsWith("/sw.js"))return;
 let p=u.pathname;if(!p.startsWith(P))p=P+p.replace(/^\//,"");if(p.endsWith("/"))p+="index.html";if(p===u.pathname)return;
 const doc=e.request.mode==="navigate"||/\.html$/.test(p);
 e.respondWith(fetch(p+u.search).then(r=>doc?r.text().then(t=>new Response(t.replace(/(href|src)="\/(?!\/)/g,"$1=\""+P).replace("<head>","<head><script>if(/[?&]tema=temna/.test(location.search))document.documentElement.dataset.theme=\"dark\"</script>"),{status:r.status,headers:{"content-type":"text/html; charset=utf-8"}})):r))});
