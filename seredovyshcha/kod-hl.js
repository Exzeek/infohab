/* 🌈 Кольори коду (JavaScript, HTML) для редакторів КодСтудії й Гри кодом: без важкої бібліотеки, через CSS Custom Highlight API.
   Старий браузер просто показує код одним кольором. KodHL(view.dom, "js"|"html") після кожної зміни. */
(function(){"use strict";const ON=window.CSS&&CSS.highlights&&window.Highlight;
const C={kw:"#c3a6ff",str:"#8fdf93",num:"#f7bd74",fn:"#6cc4ff",com:"#9aa4b6"};
if(ON){const s=document.createElement("style");s.textContent=Object.keys(C).map(k=>`::highlight(kod-${k}){color:${C[k]}}`).join("");document.head.append(s);Object.keys(C).forEach(k=>CSS.highlights.set("kod-"+k,new Highlight()))}
const JS=/(\/\/.*$)|("[^"]*"?|'[^']*'?|`[^`]*`?)|(\b(?:let|const|var|function|return|if|else|for|while|of|in|new|true|false|async|await|break)\b)|(\b\d+(?:\.\d+)?\b)|([A-Za-z_]\w*)(?=\s*\()/g,
 HT=/(<!--.*?(?:-->|$))|("[^"]*"?)|(<\/?[\w-]+|\/?>)|(\b\d+\b)(?=\D*$^)|([\w-]+)(?==)/g,KJ=["com","str","kw","num","fn"],KH=["com","str","fn","num","kw"];
window.KodHL=function(root,lang){if(!ON)return;const box=root.querySelector(".cm-content");if(!box)return;const re=lang==="html"?HT:JS,K=lang==="html"?KH:KJ;let com=false;K.forEach(k=>CSS.highlights.get("kod-"+k).clear());
 const add=(k,nodes,a,b)=>{let p=0,r=null;for(const n of nodes){const l=n.data.length;if(!r&&a<p+l){r=document.createRange();r.setStart(n,a-p)}if(r&&b<=p+l){r.setEnd(n,b-p);CSS.highlights.get("kod-"+k).add(r);return}p+=l}};
 box.querySelectorAll(".cm-line").forEach(L=>{const w=document.createTreeWalker(L,4),ns=[];let n;while(n=w.nextNode())ns.push(n);const t=ns.map(x=>x.data).join("");if(!t)return;
  if(com){const e=t.indexOf("-->");add("com",ns,0,e<0?t.length:e+3);if(e>=0)com=false;return}
  re.lastIndex=0;let m;while(m=re.exec(t)){if(!m[0]){re.lastIndex++;continue}for(let i=0;i<5;i++)if(m[i+1]!=null){add(K[i],ns,m.index,m.index+m[i+1].length);if(lang==="html"&&i===0&&!/-->$/.test(m[1]))com=true}}})};
})();
