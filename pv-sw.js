/* лише для пробної копії: сайт думає, що живе в корені; адреси, посилання й переходи ведуть у теку гілки */
const P=new URL(self.registration.scope).pathname;
const HEAD=`<script>(()=>{const P=${JSON.stringify(P)};window.__ugd=1;window.__lp=()=>{let p=location.pathname;if(p.startsWith(P))p="/"+p.slice(P.length);return p.replace(/index\\.html$/,"")};
const fx=u=>{try{const x=new URL(u,location.href);if(x.origin===location.origin&&!x.pathname.startsWith(P))return P+x.pathname.slice(1)+x.search+x.hash}catch(e){}return null};
for(const t of ["click","auxclick"])addEventListener(t,e=>{const a=e.target.closest&&e.target.closest("a[href]");if(a&&a.href){const u=fx(a.href);if(u)a.setAttribute("href",u)}},true);
if(window.navigation)navigation.addEventListener("navigate",e=>{if(e.downloadRequest||e.hashChange)return;const u=fx(e.destination.url);if(u&&e.cancelable){e.preventDefault();setTimeout(()=>{location.href=u},0)}});
const wo=window.open;window.open=(u,...a)=>wo.call(window,u&&fx(u)||u,...a);
for(const m of ["pushState","replaceState"]){const f=history[m];history[m]=function(s,t,u){return f.call(this,s,t,u==null?u:fx(u)||u)}}})()</script>`;
self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",e=>e.waitUntil(self.clients.claim()));
const fix=t=>t.replace(/(?:window\.|document\.|\b)location\.pathname\b/g,"__lp()").replace(/location\.protocol==="file:"\|\|/g,"1||");
self.addEventListener("fetch",e=>{const u=new URL(e.request.url);if(u.origin!==location.origin||e.request.method!=="GET"||u.pathname.endsWith("/sw.js")||u.pathname.endsWith("/pv.html")||u.pathname.endsWith("/pv-sw.js"))return;
 let p=u.pathname;if(!p.startsWith(P))p=P+p.replace(/^\//,"");const nav=e.request.mode==="navigate";if(p.endsWith("/"))p+="index.html";
 if(nav&&p!==u.pathname&&!u.pathname.startsWith(P)){e.respondWith(Response.redirect(p+u.search,302));return}
 const doc=/\.html$/.test(p),js=/\.m?js$/.test(p)&&!/\/(vendor|three|lib)[/.]|three\.|\.min\.js$/.test(p);
 if(!doc&&!js){if(p!==u.pathname)e.respondWith(fetch(p+u.search));return}
 e.respondWith(fetch(p+u.search).then(r=>r.text().then(t=>{t=fix(t);if(doc)t=/<head[^>]*>/i.test(t)?t.replace(/<head[^>]*>/i,m=>m+HEAD):HEAD+t;return new Response(t,{status:r.status,headers:{"content-type":(doc?"text/html":"text/javascript")+"; charset=utf-8"}})})))});
