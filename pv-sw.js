/* лише для пробної копії: підставляє шлях гілки до адрес сайту, що починаються з «/» */
const P=new URL(self.registration.scope).pathname;
self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",e=>e.waitUntil(self.clients.claim()));
self.addEventListener("fetch",e=>{const u=new URL(e.request.url);if(u.origin!==location.origin||u.pathname.endsWith("/sw.js"))return;
 let p=u.pathname;if(!p.startsWith(P))p=P+p.replace(/^\//,"");if(p.endsWith("/"))p+="index.html";
 const js=(t)=>new Response(t,{headers:{"content-type":"text/javascript; charset=utf-8"}});
 if(p.endsWith("/site/season.js")){e.respondWith(fetch(p).then(r=>r.text()).then(t=>js(t.replace('location.pathname==="/"','/^'+P.replace(/[/.]/g,"\\$&")+'(index\\.html)?$/.test(location.pathname)'))));return}
 if(p.endsWith("/site/nav.js")){e.respondWith(fetch(p).then(r=>r.text()).then(t=>js("window.__ugd=1;"+t.replace(/\["\/(?=[a-z"])/g,'["'+P).replace(/href="\/(?=[a-z"])/g,'href="'+P).replace("^\\/vse\\/.*t=game","\\/vse\\/.*t=game"))));return}
 if(/\/(site\/app|site\/live|seredovyshcha\/kit)\.js$/.test(p)){e.respondWith(fetch(p).then(r=>r.text()).then(t=>js("window.__ugd=1;"+t.replace(/href="\/(?=[a-z"])/g,'href="'+P))));return}
 if(p===u.pathname&&!/\.html$/.test(p))return;
 const doc=e.request.mode==="navigate"||/\.html$/.test(p),vse=p.endsWith("/vse/index.html");
 e.respondWith(fetch(p+u.search).then(r=>doc?r.text().then(t=>new Response(vse?t.replace(/"\/(?=[\w])/g,'"'+P):t.replace(/((?:location\.)?href|src)="\/(?!\/)/g,"$1=\""+P),{status:r.status,headers:{"content-type":"text/html; charset=utf-8"}})):r))});
