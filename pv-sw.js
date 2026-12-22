/* лише для пробної копії: підставляє шлях гілки до адрес сайту, що починаються з «/» */
const P=new URL(self.registration.scope).pathname;
self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",e=>e.waitUntil(self.clients.claim()));
self.addEventListener("fetch",e=>{const u=new URL(e.request.url);if(u.origin!==location.origin||u.pathname.endsWith("/sw.js"))return;
 let p=u.pathname;if(!p.startsWith(P))p=P+p.replace(/^\//,"");if(p.endsWith("/"))p+="index.html";
 if(p.endsWith("/site/tyzhden.js")){e.respondWith(fetch(p).then(r=>r.text()).then(t=>new Response(t.replace(/"\/(pult|urok|konstruktor)\/#d=/g,(m,x)=>'"'+P+x+"/#d=").replace('null,"","/tyzhden/"','null,"","'+P+'tyzhden/"').replace('href="${esc(t.u)}"','href="'+P.slice(0,-1)+'${esc(t.u)}"'),{headers:{"content-type":"text/javascript; charset=utf-8"}})));return}
 if(p===u.pathname)return;
 const doc=e.request.mode==="navigate"||/\.html$/.test(p);
 e.respondWith(fetch(p+u.search).then(r=>doc?r.text().then(t=>new Response(t.replace(/(href|src)="\/(?!\/)/g,"$1=\""+P).replace("</head>",'<script>addEventListener("click",function(e){var a=e.target.closest&&e.target.closest("a[href]"),h=a&&a.getAttribute("href");if(h&&h[0]==="/"&&h[1]!=="/"&&h.indexOf("'+P+'")!==0)a.setAttribute("href","'+P+'"+h.slice(1))},true)</script></head>'),{status:r.status,headers:{"content-type":"text/html; charset=utf-8"}})):r))});
