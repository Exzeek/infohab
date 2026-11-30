/* Збереження та відкриття .docx (Office Open XML) для ДокументЛаб. Потрібен zip.js. */
(function(){
const {zip,unzip,text,xesc}=window.OZIP;
const W='xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" xmlns:wp="http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing" xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:pic="http://schemas.openxmlformats.org/drawingml/2006/picture"';
const HDR='<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n';
const FS={1:8,2:10,3:12,4:14,5:18,6:24,7:36};
const SIZE_PT=v=>{if(!v)return 0;const m=String(v).match(/([\d.]+)\s*(pt|px|em|rem)?/);if(!m)return 0;const n=+m[1];return m[2]==="px"?n*0.75:m[2]==="em"||m[2]==="rem"?n*12:n};
function hex(c){if(!c)return"";c=String(c).trim();if(c[0]==="#"){if(c.length===4)c="#"+c[1]+c[1]+c[2]+c[2]+c[3]+c[3];return c.slice(1,7).toUpperCase()}
  const m=c.match(/rgba?\((\d+)\D+(\d+)\D+(\d+)(?:\D+([\d.]+))?/);if(m){if(m[4]!==undefined&&+m[4]===0)return"";return[m[1],m[2],m[3]].map(x=>(+x).toString(16).padStart(2,"0")).join("").toUpperCase()}
  const N={black:"000000",white:"FFFFFF",red:"FF0000",blue:"0000FF",green:"008000",yellow:"FFFF00",orange:"FFA500",purple:"800080",gray:"808080",grey:"808080"};return N[c.toLowerCase()]||""}
const HL={"FFFF00":"yellow","00FF00":"green","00FFFF":"cyan","FF00FF":"magenta","0000FF":"blue","FF0000":"red","000080":"darkBlue","008080":"darkCyan","008000":"darkGreen","800080":"darkMagenta","800000":"darkRed","808000":"darkYellow","808080":"darkGray","C0C0C0":"lightGray","000000":"black"};
function nearestHL(h){if(HL[h])return HL[h];if(!h)return"";const r=parseInt(h.slice(0,2),16),g=parseInt(h.slice(2,4),16),b=parseInt(h.slice(4,6),16);let best="yellow",bd=1e9;for(const[k,v]of Object.entries(HL)){const d=(r-parseInt(k.slice(0,2),16))**2+(g-parseInt(k.slice(2,4),16))**2+(b-parseInt(k.slice(4,6),16))**2;if(d<bd){bd=d;best=v}}return best}
/* ---------- ЗБЕРЕЖЕННЯ ---------- */
async function rasterize(img){
  const src=img.getAttribute("src")||"";let w=img.width||+img.getAttribute("width")||img.naturalWidth||120,h=img.height||+img.getAttribute("height")||0;
  if(!h)h=img.naturalWidth?Math.round(w*img.naturalHeight/img.naturalWidth):w;
  if(/^data:image\/(png|jpe?g)/i.test(src)){const b=atob(src.split(",")[1]);const u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return{data:u,ext:/png/i.test(src)?"png":"jpeg",w,h}}
  return new Promise(res=>{const im=new Image();im.crossOrigin="anonymous";im.onload=()=>{try{const sc=2,c=document.createElement("canvas");c.width=Math.max(1,Math.round(w*sc));c.height=Math.max(1,Math.round(h*sc));c.getContext("2d").drawImage(im,0,0,c.width,c.height);c.toBlob(async bl=>{res(bl?{data:new Uint8Array(await bl.arrayBuffer()),ext:"png",w,h}:null)},"image/png")}catch(e){res(null)}};im.onerror=()=>res(null);im.src=src})}
function makeWriter(){
  const W={rels:[],media:[],nums:[],rid:10,imgN:0};
  W.relImg=(data,ext)=>{W.imgN++;const name="image"+W.imgN+"."+ext,id="rId"+(W.rid++);W.media.push({name,data});W.rels.push(`<Relationship Id="${id}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/image" Target="media/${name}"/>`);return id};
  W.relLink=href=>{const id="rId"+(W.rid++);W.rels.push(`<Relationship Id="${id}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/hyperlink" Target="${xesc(href)}" TargetMode="External"/>`);return id};
  W.newNum=ordered=>{W.nums.push(ordered?2:1);return W.nums.length};
  return W;
}
function runProps(el,base){
  const p=Object.assign({},base);
  const t=el.tagName,s=el.style||{};
  if(/^(B|STRONG)$/.test(t))p.b=1;if(/^(I|EM)$/.test(t))p.i=1;if(t==="U"||t==="INS")p.u=1;if(/^(S|STRIKE|DEL)$/.test(t))p.s=1;
  if(t==="SUP")p.va="superscript";if(t==="SUB")p.va="subscript";if(t==="MARK")p.hl=p.hl||"yellow";
  if(t==="FONT"){const c=el.getAttribute("color");if(c)p.color=hex(c);const z=el.getAttribute("size");if(z&&FS[z])p.sz=FS[z];const f=el.getAttribute("face");if(f)p.font=f.split(",")[0].replace(/["']/g,"").trim()}
  if(s.fontWeight&&/bold|[6-9]00/.test(s.fontWeight))p.b=1;if(s.fontWeight&&/normal|[1-4]00/.test(s.fontWeight))p.b=0;
  if(s.fontStyle==="italic")p.i=1;
  const td=(s.textDecoration||"")+" "+(s.textDecorationLine||"");if(/underline/.test(td))p.u=1;if(/line-through/.test(td))p.s=1;
  if(s.color){const c=hex(s.color);if(c)p.color=c}
  if(s.backgroundColor){const c=hex(s.backgroundColor);if(c&&c!=="FFFFFF")p.hl=nearestHL(c)}
  if(s.fontSize){const z=SIZE_PT(s.fontSize);if(z)p.sz=z}
  if(s.fontFamily)p.font=s.fontFamily.split(",")[0].replace(/["']/g,"").trim();
  if(s.verticalAlign==="super")p.va="superscript";if(s.verticalAlign==="sub")p.va="subscript";
  return p;
}
function rPr(p){let x="";if(p.font)x+=`<w:rFonts w:ascii="${xesc(p.font)}" w:hAnsi="${xesc(p.font)}" w:cs="${xesc(p.font)}"/>`;
  if(p.b)x+="<w:b/><w:bCs/>";if(p.i)x+="<w:i/><w:iCs/>";if(p.s)x+="<w:strike/>";if(p.color)x+=`<w:color w:val="${p.color}"/>`;
  if(p.sz)x+=`<w:sz w:val="${Math.round(p.sz*2)}"/><w:szCs w:val="${Math.round(p.sz*2)}"/>`;if(p.hl)x+=`<w:highlight w:val="${p.hl}"/>`;
  if(p.u)x+='<w:u w:val="single"/>';if(p.va)x+=`<w:vertAlign w:val="${p.va}"/>`;if(p.link)x+='<w:rStyle w:val="Hyperlink"/>';return x?`<w:rPr>${x}</w:rPr>`:""}
const run=(t,p)=>`<w:r>${rPr(p)}<w:t xml:space="preserve">${xesc(t)}</w:t></w:r>`;
async function inlines(node,p,W,imgs){
  let out="";
  for(const ch of node.childNodes){
    if(ch.nodeType===3){const t=ch.nodeValue.replace(/[\r\n]+/g," ");if(t)out+=t.split("\t").map(x=>x?run(x,p):"").join("<w:r><w:tab/></w:r>");continue}
    if(ch.nodeType!==1)continue;const t=ch.tagName;
    if(t==="BR"){out+="<w:r><w:br/></w:r>";continue}
    if(ch.classList.contains("pbreak")){out+='<w:r><w:br w:type="page"/></w:r>';continue}
    if(ch.classList.contains("pgn")){out+=`<w:r>${rPr(p)}<w:fldChar w:fldCharType="begin"/></w:r><w:r>${rPr(p)}<w:instrText xml:space="preserve"> PAGE </w:instrText></w:r><w:r>${rPr(p)}<w:fldChar w:fldCharType="separate"/></w:r>${run("1",p)}<w:r>${rPr(p)}<w:fldChar w:fldCharType="end"/></w:r>`;continue}
    if(ch.classList.contains("fld")){out+=run(ch.textContent,Object.assign({},p,{hl:"yellow"}));continue}
    if(t==="IMG"){const im=await rasterize(ch);if(im){const id=W.relImg(im.data,im.ext),cx=Math.round(im.w*9525),cy=Math.round(im.h*9525),n=++imgs.n;
      out+=`<w:r><w:drawing><wp:inline distT="0" distB="0" distL="0" distR="0"><wp:extent cx="${cx}" cy="${cy}"/><wp:docPr id="${n}" name="Зображення ${n}" descr="${xesc(ch.alt||"")}"/><a:graphic><a:graphicData uri="http://schemas.openxmlformats.org/drawingml/2006/picture"><pic:pic><pic:nvPicPr><pic:cNvPr id="${n}" name="image${n}"/><pic:cNvPicPr/></pic:nvPicPr><pic:blipFill><a:blip r:embed="${id}"/><a:stretch><a:fillRect/></a:stretch></pic:blipFill><pic:spPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="${cx}" cy="${cy}"/></a:xfrm><a:prstGeom prst="rect"><a:avLst/></a:prstGeom></pic:spPr></pic:pic></a:graphicData></a:graphic></wp:inline></w:drawing></w:r>`}continue}
    if(t==="A"&&ch.getAttribute("href")){const id=W.relLink(ch.getAttribute("href"));out+=`<w:hyperlink r:id="${id}">${await inlines(ch,Object.assign(runProps(ch,p),{link:1,color:"0563C1",u:1}),W,imgs)}</w:hyperlink>`;continue}
    out+=await inlines(ch,runProps(ch,p),W,imgs);
  }
  return out;
}
const BLOCK=/^(P|DIV|H1|H2|H3|H4|LI|UL|OL|TABLE|BLOCKQUOTE|HR|PRE|SECTION|ARTICLE)$/;
function pPr(el,extra){let x="";const tag=el.tagName;
  const st={H1:"Heading1",H2:"Heading2",H3:"Heading3",H4:"Heading3"}[tag]||(el.classList.contains("title")?"Title":"");
  if(st)x+=`<w:pStyle w:val="${st}"/>`;if(extra&&extra.num)x+=`<w:numPr><w:ilvl w:val="${extra.lvl||0}"/><w:numId w:val="${extra.num}"/></w:numPr>`;
  if(extra&&extra.hr)x+='<w:pBdr><w:bottom w:val="single" w:sz="8" w:space="1" w:color="888888"/></w:pBdr>';
  const lh=findStyle(el,"lineHeight");if(lh&&lh!=="normal"){const n=parseFloat(lh);if(n&&n<5)x+=`<w:spacing w:line="${Math.round(240*n)}" w:lineRule="auto"/>`}
  const ind=(extra&&extra.ind||0)+Math.round((parseFloat(el.style&&el.style.marginLeft)||0)*15)+Math.round((parseFloat(el.style&&el.style.paddingLeft)||0)*15);
  const fi=Math.round((parseFloat(el.style&&el.style.textIndent)||0)*15);if(ind||fi)x+=`<w:ind w:left="${ind}"${fi?` w:firstLine="${fi}"`:""}/>`;
  let al=findStyle(el,"textAlign")||el.getAttribute("align")||"";al={left:"left",start:"left",center:"center",right:"right",end:"right",justify:"both"}[al]||"";if(al)x+=`<w:jc w:val="${al}"/>`;
  return x?`<w:pPr>${x}</w:pPr>`:""}
function findStyle(el,prop){for(let e=el;e&&e.nodeType===1&&!e.classList.contains("body");e=e.parentElement){if(e.style&&e.style[prop])return e.style[prop];const a=prop==="textAlign"&&e.getAttribute("align");if(a)return a;if(/^(TD|TH|TABLE)$/.test(e.tagName))break}return""}
async function blocks(container,W,imgs,ctx){
  ctx=ctx||{ind:0};let out="",inl=[];
  const flush=async()=>{if(!inl.length)return;const tmp=document.createElement("p");inl.forEach(n=>tmp.appendChild(n.cloneNode(true)));
    if(tmp.textContent.trim()||tmp.querySelector("img,.pgn,br")){out+=`<w:p>${pPr(container.nodeType===1&&container.tagName!=="TD"&&container.tagName!=="TH"?container:tmp,{ind:ctx.ind})}${await inlines(tmp,{},W,imgs)}</w:p>`}inl=[]};
  for(const ch of [...container.childNodes]){
    if(ch.nodeType===1&&BLOCK.test(ch.tagName)){await flush();const t=ch.tagName;
      if(t==="UL"||t==="OL"){const num=W.newNum(t==="OL");out+=await list(ch,W,imgs,num,0,ctx)}
      else if(t==="TABLE")out+=await table(ch,W,imgs);
      else if(t==="HR")out+=`<w:p>${pPr(ch,{hr:1})}</w:p>`;
      else if(t==="BLOCKQUOTE")out+=await blocks(ch,W,imgs,{ind:ctx.ind+720});
      else if(/^(DIV|SECTION|ARTICLE|P|H1|H2|H3|H4|PRE)$/.test(t)&&[...ch.children].some(c=>BLOCK.test(c.tagName)))out+=await blocks(ch,W,imgs,ctx);
      else out+=`<w:p>${pPr(ch,{ind:ctx.ind})}${await inlines(ch,{},W,imgs)}</w:p>`;
    }else inl.push(ch);
  }
  await flush();return out;
}
async function list(ul,W,imgs,num,lvl,ctx){let out="";
  for(const li of ul.children){if(li.tagName!=="LI")continue;const sub=[...li.children].filter(c=>c.tagName==="UL"||c.tagName==="OL");
    const tmp=li.cloneNode(true);tmp.querySelectorAll("ul,ol").forEach(x=>x.remove());
    out+=`<w:p>${pPr(li,{num,lvl,ind:0})}${await inlines(tmp,{},W,imgs)}</w:p>`;
    for(const s of sub)out+=await list(s,W,imgs,s.tagName==="OL"&&ul.tagName!=="OL"?W.newNum(true):num,Math.min(8,lvl+1),ctx)}
  return out}
async function table(tb,W,imgs){
  const rows=[...tb.rows];const cols=Math.max(1,...rows.map(r=>[...r.cells].reduce((s,c)=>s+(c.colSpan||1),0)));const cw=Math.floor(9000/cols);
  let x=`<w:tbl><w:tblPr><w:tblStyle w:val="TableGrid"/><w:tblW w:w="0" w:type="auto"/><w:tblBorders>${["top","left","bottom","right","insideH","insideV"].map(b=>`<w:${b} w:val="single" w:sz="4" w:space="0" w:color="888888"/>`).join("")}</w:tblBorders><w:tblLook w:val="04A0"/></w:tblPr><w:tblGrid>${Array(cols).fill(`<w:gridCol w:w="${cw}"/>`).join("")}</w:tblGrid>`;
  for(const r of rows){x+="<w:tr>";for(const c of r.cells){const bg=hex(c.style&&c.style.backgroundColor);x+=`<w:tc><w:tcPr><w:tcW w:w="${cw*(c.colSpan||1)}" w:type="dxa"/>${c.colSpan>1?`<w:gridSpan w:val="${c.colSpan}"/>`:""}${bg&&bg!=="FFFFFF"?`<w:shd w:val="clear" w:color="auto" w:fill="${bg}"/>`:""}</w:tcPr>`;
    let inner=await blocks(c,W,imgs);if(c.tagName==="TH")inner=inner.replace(/<w:r>(?!<w:rPr>)/g,"<w:r><w:rPr><w:b/></w:rPr>");if(!inner)inner="<w:p/>";x+=inner+"</w:tc>"}x+="</w:tr>"}
  return x+"</w:tbl><w:p/>"}
function numberingXml(nums){
  const bullets=["•","o","▪","•","o","▪","•","o","▪"];
  const lvl=(i,ordered)=>`<w:lvl w:ilvl="${i}"><w:start w:val="1"/><w:numFmt w:val="${ordered?(i%3===0?"decimal":i%3===1?"lowerLetter":"lowerRoman"):"bullet"}"/><w:lvlText w:val="${ordered?"%"+(i+1)+".":bullets[i]}"/><w:lvlJc w:val="left"/><w:pPr><w:ind w:left="${720*(i+1)}" w:hanging="360"/></w:pPr>${ordered?"":`<w:rPr><w:rFonts w:ascii="${i%3===1?"Courier New":"Symbol"}" w:hAnsi="${i%3===1?"Courier New":"Symbol"}" w:hint="default"/></w:rPr>`}</w:lvl>`;
  const abs=[1,2].map(a=>`<w:abstractNum w:abstractNumId="${a}"><w:multiLevelType w:val="hybridMultilevel"/>${Array.from({length:9},(_,i)=>lvl(i,a===2).replace(/<w:rFonts w:ascii="Symbol" w:hAnsi="Symbol" w:hint="default"\/>/,'<w:rFonts w:ascii="Arial" w:hAnsi="Arial" w:hint="default"/>')).join("")}</w:abstractNum>`).join("");
  const ns=nums.map((a,i)=>`<w:num w:numId="${i+1}"><w:abstractNumId w:val="${a}"/>${a===2?'<w:lvlOverride w:ilvl="0"><w:startOverride w:val="1"/></w:lvlOverride>':""}</w:num>`).join("");
  return HDR+`<w:numbering ${W}>${abs}${ns||'<w:num w:numId="99"><w:abstractNumId w:val="1"/></w:num>'}</w:numbering>`}
const STYLES=HDR+`<w:styles xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:docDefaults><w:rPrDefault><w:rPr><w:rFonts w:ascii="Times New Roman" w:hAnsi="Times New Roman" w:cs="Times New Roman" w:eastAsia="Times New Roman"/><w:sz w:val="24"/><w:szCs w:val="24"/><w:lang w:val="uk-UA"/></w:rPr></w:rPrDefault><w:pPrDefault><w:pPr><w:spacing w:after="120" w:line="276" w:lineRule="auto"/></w:pPr></w:pPrDefault></w:docDefaults>
<w:style w:type="paragraph" w:default="1" w:styleId="Normal"><w:name w:val="Normal"/><w:qFormat/></w:style>
<w:style w:type="paragraph" w:styleId="Title"><w:name w:val="Title"/><w:basedOn w:val="Normal"/><w:next w:val="Normal"/><w:qFormat/><w:pPr><w:spacing w:after="240"/></w:pPr><w:rPr><w:rFonts w:ascii="Arial" w:hAnsi="Arial"/><w:sz w:val="56"/></w:rPr></w:style>
<w:style w:type="paragraph" w:styleId="Heading1"><w:name w:val="heading 1"/><w:basedOn w:val="Normal"/><w:next w:val="Normal"/><w:qFormat/><w:pPr><w:keepNext/><w:spacing w:before="240" w:after="120"/><w:outlineLvl w:val="0"/></w:pPr><w:rPr><w:rFonts w:ascii="Arial" w:hAnsi="Arial"/><w:b/><w:color w:val="1F3864"/><w:sz w:val="36"/></w:rPr></w:style>
<w:style w:type="paragraph" w:styleId="Heading2"><w:name w:val="heading 2"/><w:basedOn w:val="Normal"/><w:next w:val="Normal"/><w:qFormat/><w:pPr><w:keepNext/><w:spacing w:before="200" w:after="80"/><w:outlineLvl w:val="1"/></w:pPr><w:rPr><w:rFonts w:ascii="Arial" w:hAnsi="Arial"/><w:b/><w:color w:val="2F5496"/><w:sz w:val="30"/></w:rPr></w:style>
<w:style w:type="paragraph" w:styleId="Heading3"><w:name w:val="heading 3"/><w:basedOn w:val="Normal"/><w:next w:val="Normal"/><w:qFormat/><w:pPr><w:keepNext/><w:spacing w:before="160" w:after="60"/><w:outlineLvl w:val="2"/></w:pPr><w:rPr><w:rFonts w:ascii="Arial" w:hAnsi="Arial"/><w:b/><w:color w:val="1F3763"/><w:sz w:val="26"/></w:rPr></w:style>
<w:style w:type="paragraph" w:styleId="ListParagraph"><w:name w:val="List Paragraph"/><w:basedOn w:val="Normal"/><w:pPr><w:ind w:left="720"/><w:contextualSpacing/></w:pPr></w:style>
<w:style w:type="character" w:styleId="Hyperlink"><w:name w:val="Hyperlink"/><w:rPr><w:color w:val="0563C1"/><w:u w:val="single"/></w:rPr></w:style>
<w:style w:type="table" w:styleId="TableGrid"><w:name w:val="Table Grid"/><w:tblPr><w:tblBorders><w:top w:val="single" w:sz="4" w:space="0" w:color="auto"/><w:left w:val="single" w:sz="4" w:space="0" w:color="auto"/><w:bottom w:val="single" w:sz="4" w:space="0" w:color="auto"/><w:right w:val="single" w:sz="4" w:space="0" w:color="auto"/><w:insideH w:val="single" w:sz="4" w:space="0" w:color="auto"/><w:insideV w:val="single" w:sz="4" w:space="0" w:color="auto"/></w:tblBorders></w:tblPr></w:style>
</w:styles>`;
async function hfXml(el,tag,W,imgs){const b=await blocks(el,W,imgs);return HDR+`<w:${tag} ${W_NS}>${b||"<w:p/>"}</w:${tag}>`}
const W_NS=W;
/* opts: {body, header, footer, landscape, margins:"normal"|"narrow"|"wide", title} → Blob */
async function save(o){
  const Wr=makeWriter(),imgs={n:0};
  const body=await blocks(o.body,Wr,imgs);
  const hf=[];let sect="";
  if(o.header&&(o.header.textContent.trim()||o.header.querySelector("img,.pgn"))){const hW=makeWriter();hW.rid=500;const x=await hfXml(o.header,"hdr",hW,imgs);hf.push({file:"header1.xml",xml:x,w:hW,type:"header"})}
  if(o.footer&&(o.footer.textContent.trim()||o.footer.querySelector("img,.pgn"))){const fW=makeWriter();fW.rid=700;const x=await hfXml(o.footer,"ftr",fW,imgs);hf.push({file:"footer1.xml",xml:x,w:fW,type:"footer"})}
  const ls=!!o.landscape,pw=ls?16838:11906,ph=ls?11906:16838,m={narrow:720,wide:2880,normal:1440}[o.margins||"normal"]||1440,ml={narrow:720,wide:2880,normal:1701}[o.margins||"normal"]||1701;
  hf.forEach((h,i)=>{h.rid="rId"+(900+i);sect+=`<w:${h.type}Reference w:type="default" r:id="${h.rid}"/>`});
  sect+=`<w:pgSz w:w="${pw}" w:h="${ph}"${ls?' w:orient="landscape"':""}/><w:pgMar w:top="${m}" w:right="${o.margins==="narrow"?720:850}" w:bottom="${m}" w:left="${ml}" w:header="708" w:footer="708" w:gutter="0"/>`;
  const docXml=HDR+`<w:document ${W}><w:body>${body||"<w:p/>"}<w:sectPr>${sect}</w:sectPr></w:body></w:document>`;
  const allMedia=[...Wr.media,...hf.flatMap(h=>h.w.media)];
  const rels=HDR+`<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/><Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/numbering" Target="numbering.xml"/><Relationship Id="rId3" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/settings" Target="settings.xml"/>${Wr.rels.join("")}${hf.map(h=>`<Relationship Id="${h.rid}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/${h.type}" Target="${h.file}"/>`).join("")}</Relationships>`;
  const files=[
    {name:"[Content_Types].xml",data:HDR+`<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Default Extension="png" ContentType="image/png"/><Default Extension="jpeg" ContentType="image/jpeg"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/><Override PartName="/word/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml"/><Override PartName="/word/numbering.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.numbering+xml"/><Override PartName="/word/settings.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.settings+xml"/>${hf.map(h=>`<Override PartName="/word/${h.file}" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.${h.type}+xml"/>`).join("")}<Override PartName="/docProps/core.xml" ContentType="application/vnd.openxmlformats-package.core-properties+xml"/><Override PartName="/docProps/app.xml" ContentType="application/vnd.openxmlformats-officedocument.extended-properties+xml"/></Types>`},
    {name:"_rels/.rels",data:HDR+`<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/><Relationship Id="rId2" Type="http://schemas.openxmlformats.org/package/2006/relationships/metadata/core-properties" Target="docProps/core.xml"/><Relationship Id="rId3" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/extended-properties" Target="docProps/app.xml"/></Relationships>`},
    {name:"docProps/core.xml",data:HDR+`<cp:coreProperties xmlns:cp="http://schemas.openxmlformats.org/package/2006/metadata/core-properties" xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:dcterms="http://purl.org/dc/terms/" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"><dc:title>${xesc(o.title||"Документ")}</dc:title><dc:creator>ДокументЛаб · urokinfo.com.ua</dc:creator><dcterms:created xsi:type="dcterms:W3CDTF">${new Date().toISOString().slice(0,19)}Z</dcterms:created></cp:coreProperties>`},
    {name:"docProps/app.xml",data:HDR+`<Properties xmlns="http://schemas.openxmlformats.org/officeDocument/2006/extended-properties"><Application>ДокументЛаб</Application></Properties>`},
    {name:"word/document.xml",data:docXml},{name:"word/styles.xml",data:STYLES},{name:"word/numbering.xml",data:numberingXml(Wr.nums)},
    {name:"word/settings.xml",data:HDR+`<w:settings xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:defaultTabStop w:val="708"/><w:characterSpacingControl w:val="doNotCompress"/></w:settings>`},
    {name:"word/_rels/document.xml.rels",data:rels},
    ...hf.flatMap(h=>[{name:"word/"+h.file,data:h.xml},...(h.w.rels.length?[{name:"word/_rels/"+h.file+".rels",data:HDR+`<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">${h.w.rels.join("")}</Relationships>`}]:[])]),
    ...allMedia.map(m=>({name:"word/media/"+m.name,data:m.data}))];
  return zip(files,"application/vnd.openxmlformats-officedocument.wordprocessingml.document");
}
/* ---------- ВІДКРИТТЯ ---------- */
const NSW="http://schemas.openxmlformats.org/wordprocessingml/2006/main";
const q=(el,n)=>[...el.childNodes].filter(c=>c.localName===n);
const q1=(el,n)=>el&&[...el.childNodes].find(c=>c.localName===n);
const at=(el,n)=>el?(el.getAttributeNS(NSW,n)||el.getAttribute("w:"+n)||el.getAttribute(n)):null;
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const HLC={yellow:"#ffff00",green:"#00ff00",cyan:"#00ffff",magenta:"#ff00ff",blue:"#0000ff",red:"#ff0000",darkBlue:"#000080",darkCyan:"#008080",darkGreen:"#008000",darkMagenta:"#800080",darkRed:"#800000",darkYellow:"#808000",darkGray:"#808080",lightGray:"#c0c0c0",black:"#000000"};
async function open(file){
  const z=await unzip(file);const P=new DOMParser();const xml=n=>z[n]?P.parseFromString(text(z[n]),"application/xml"):null;
  const doc=xml("word/document.xml");if(!doc)throw new Error("У файлі немає документа Word (.docx)");
  const relsOf=path=>{const r=xml(path),m={};if(r)[...r.getElementsByTagName("Relationship")].forEach(x=>m[x.getAttribute("Id")]={t:x.getAttribute("Target"),mode:x.getAttribute("TargetMode")});return m};
  const numFmt={};const nx=xml("word/numbering.xml");
  if(nx){const abs={};[...nx.getElementsByTagNameNS(NSW,"abstractNum")].forEach(a=>{abs[at(a,"abstractNumId")]={};[...a.getElementsByTagNameNS(NSW,"lvl")].forEach(l=>{abs[at(a,"abstractNumId")][at(l,"ilvl")]=at(q1(l,"numFmt"),"val")})});
    [...nx.getElementsByTagNameNS(NSW,"num")].forEach(n=>{numFmt[at(n,"numId")]=abs[at(q1(n,"abstractNumId"),"val")]||{}})}
  const styleMap={};const sx=xml("word/styles.xml");if(sx)[...sx.getElementsByTagNameNS(NSW,"style")].forEach(s=>{const nm=(at(q1(s,"name"),"val")||"").toLowerCase();styleMap[at(s,"styleId")]=nm});
  const mediaURL=(rels,id,base)=>{const r=rels[id];if(!r)return"";let p=r.t.replace(/^\//,"");if(!/^word\//.test(p))p=base+p;p=p.replace(/[^/]+\/\.\.\//g,"");const d=z[p];if(!d)return"";const ext=(p.split(".").pop()||"png").toLowerCase();
    const mime={png:"image/png",jpg:"image/jpeg",jpeg:"image/jpeg",gif:"image/gif",svg:"image/svg+xml",bmp:"image/bmp",webp:"image/webp"}[ext];if(!mime)return"";let s="";for(let i=0;i<d.length;i+=8192)s+=String.fromCharCode.apply(null,d.subarray(i,i+8192));return`data:${mime};base64,${btoa(s)}`};
  function runsHTML(p,rels,base){let h="",fld=null;
    const walk=node=>{for(const c of node.childNodes){const n=c.localName;
      if(n==="r"){const pr=q1(c,"rPr");let st="",open="",close="";
        if(pr){if(q1(pr,"b")&&at(q1(pr,"b"),"val")!=="0"&&at(q1(pr,"b"),"val")!=="false"){open+="<b>";close="</b>"+close}
          if(q1(pr,"i")&&at(q1(pr,"i"),"val")!=="0"&&at(q1(pr,"i"),"val")!=="false"){open+="<i>";close="</i>"+close}
          const u=q1(pr,"u");if(u&&at(u,"val")!=="none"){open+="<u>";close="</u>"+close}
          if(q1(pr,"strike")||q1(pr,"dstrike")){open+="<s>";close="</s>"+close}
          const va=at(q1(pr,"vertAlign"),"val");if(va==="superscript"){open+="<sup>";close="</sup>"+close}if(va==="subscript"){open+="<sub>";close="</sub>"+close}
          const col=at(q1(pr,"color"),"val");if(col&&col!=="auto"&&col!=="000000")st+=`color:#${col};`;
          const sz=at(q1(pr,"sz"),"val");if(sz)st+=`font-size:${+sz/2}pt;`;
          const hl=at(q1(pr,"highlight"),"val");if(hl&&HLC[hl])st+=`background-color:${HLC[hl]};`;
          const sh=q1(pr,"shd");const fill=sh&&at(sh,"fill");if(!hl&&fill&&fill!=="auto"&&fill!=="FFFFFF")st+=`background-color:#${fill};`;
          const rf=q1(pr,"rFonts");const ff=rf&&(at(rf,"ascii")||at(rf,"hAnsi"));if(ff)st+=`font-family:${ff};`}
        let inner="";
        for(const k of c.childNodes){const kn=k.localName;
          if(kn==="t")inner+=esc(k.textContent);else if(kn==="tab")inner+="&emsp;";
          else if(kn==="br")inner+=at(k,"type")==="page"?'<span class="pbreak" contenteditable="false"></span>':"<br>";
          else if(kn==="fldChar"){const t=at(k,"fldCharType");if(t==="begin")fld={code:"",shown:false};else if(t==="end"){if(fld&&/PAGE/.test(fld.code)&&!fld.shown)h+='<span class="pgn" contenteditable="false">1</span>';fld=null}}
          else if(kn==="instrText"&&fld)fld.code+=k.textContent;
          else if(kn==="drawing"||kn==="pict"){const bl=k.getElementsByTagNameNS("http://schemas.openxmlformats.org/drawingml/2006/main","blip")[0];const id=bl&&(bl.getAttributeNS("http://schemas.openxmlformats.org/officeDocument/2006/relationships","embed")||bl.getAttribute("r:embed"));
            const ext=k.getElementsByTagNameNS("http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing","extent")[0];const w=ext?Math.round(+ext.getAttribute("cx")/9525):"";
            const src=id&&mediaURL(rels,id,base);if(src)inner+=`<img src="${src}"${w?` width="${w}"`:""} alt="зображення">`}}
        if(fld&&/PAGE/.test(fld.code)){if(!fld.shown&&inner){fld.shown=true;inner='<span class="pgn" contenteditable="false">1</span>'}else inner=""}
        if(inner)h+=st?`<span style="${st}">${open}${inner}${close}</span>`:open+inner+close}
      else if(n==="hyperlink"){const id=c.getAttributeNS("http://schemas.openxmlformats.org/officeDocument/2006/relationships","id")||c.getAttribute("r:id");const r=rels[id];const s=h.length;walk(c);const inner=h.slice(s);h=h.slice(0,s)+(r?`<a href="${esc(r.t)}">${inner}</a>`:inner)}
      else if(n==="fldSimple"){const ins=at(c,"instr")||"";if(/PAGE/.test(ins))h+='<span class="pgn" contenteditable="false">1</span>';else walk(c)}
      else if(n==="ins"||n==="smartTag"||n==="sdt"||n==="sdtContent"||n==="customXml")walk(c)}};
    walk(p);return h}
  function bodyHTML(root,rels,base){let out="",lists=[];
    const closeLists=()=>{while(lists.length)out+=`</${lists.pop().tag}>`};
    const items=[];const collect=n=>{for(const c of n.childNodes){if(c.localName==="sdt"){const sc=q1(c,"sdtContent");if(sc)collect(sc)}else if(c.localName==="p"||c.localName==="tbl")items.push(c)}};collect(root);
    for(const el of items){
      if(el.localName==="tbl"){closeLists();out+="<table>";for(const tr of q(el,"tr")){out+="<tr>";for(const tc of q(tr,"tc")){const pr=q1(tc,"tcPr"),sp=pr&&at(q1(pr,"gridSpan"),"val"),sh=pr&&q1(pr,"shd"),fill=sh&&at(sh,"fill");
        out+=`<td${sp>1?` colspan="${sp}"`:""}${fill&&fill!=="auto"&&fill!=="FFFFFF"?` style="background-color:#${fill}"`:""}>${bodyHTML(tc,rels,base)||"<br>"}</td>`}out+="</tr>"}out+="</table>";continue}
      const pr=q1(el,"pPr");let tag="p",st="";
      const sid=pr&&at(q1(pr,"pStyle"),"val");const sn=sid?(styleMap[sid]||sid.toLowerCase()):"";
      if(/^(heading 1|heading1)$/.test(sn)||sid==="Heading1")tag="h1";else if(/^(heading 2|heading2)$/.test(sn)||sid==="Heading2")tag="h2";else if(/^(heading [3-9]|heading[3-9])$/.test(sn)||/^Heading[3-9]$/.test(sid||""))tag="h3";
      const isTitle=sn==="title"||sid==="Title";
      if(pr){const jc=at(q1(pr,"jc"),"val");const al={center:"center",right:"right",end:"right",both:"justify",distribute:"justify",left:"left",start:"left"}[jc];if(al&&al!=="left")st+=`text-align:${al};`;
        const sp=q1(pr,"spacing");const ln=sp&&at(sp,"line");if(ln&&(at(sp,"lineRule")||"auto")==="auto"&&+ln!==240&&+ln!==276)st+=`line-height:${(+ln/240).toFixed(2).replace(/\.?0+$/,"")};`;
        const ind=q1(pr,"ind");const left=ind&&(+at(ind,"left")||+at(ind,"start")||0);const fl=ind&&+at(ind,"firstLine");if(fl)st+=`text-indent:${Math.round(fl/15)}px;`}
      const np=pr&&q1(pr,"numPr");const html=runsHTML(el,rels,base);
      if(np){const id=at(q1(np,"numId"),"val"),lv=+(at(q1(np,"ilvl"),"val")||0);if(id&&id!=="0"){const fmt=(numFmt[id]||{})[lv]||"bullet",ltag=fmt==="bullet"||fmt==="none"?"ul":"ol";
        while(lists.length>lv+1)out+=`</${lists.pop().tag}>`;
        if(lists.length===lv+1&&(lists[lv].tag!==ltag||lists[lv].id!==id)){out+=`</${lists.pop().tag}>`}
        while(lists.length<lv+1){lists.push({tag:ltag,id});out+=`<${ltag}>`}
        out+=`<li${st?` style="${st}"`:""}>${html||"<br>"}</li>`;continue}}
      closeLists();
      if(isTitle)out+=`<h1 class="title"${st?` style="${st}"`:""}>${html||"<br>"}</h1>`;
      else{const left=pr&&q1(pr,"ind")?(+at(q1(pr,"ind"),"left")||+at(q1(pr,"ind"),"start")||0):0;if(left>=600&&tag==="p")st+=`margin-left:${Math.round(left/15)}px;`;
        out+=`<${tag}${st?` style="${st}"`:""}>${html||"<br>"}</${tag}>`}
    }
    closeLists();return out}
  const drels=relsOf("word/_rels/document.xml.rels");
  const body=doc.getElementsByTagNameNS(NSW,"body")[0];
  const sect=body&&[...body.getElementsByTagNameNS(NSW,"sectPr")].pop();
  const res={html:bodyHTML(body,drels,"word/"),header:"",footer:"",landscape:false,margins:"normal"};
  if(sect){const sz=q1(sect,"pgSz");if(sz&&(at(sz,"orient")==="landscape"||+at(sz,"w")>+at(sz,"h")))res.landscape=true;
    const mg=q1(sect,"pgMar");if(mg){const t=+at(mg,"top");res.margins=t<=900?"narrow":t>=2500?"wide":"normal"}
    for(const kind of["header","footer"]){const refs=q(sect,kind+"Reference");const ref=refs.find(r=>at(r,"type")==="default")||refs[0];if(!ref)continue;
      const rid=ref.getAttributeNS("http://schemas.openxmlformats.org/officeDocument/2006/relationships","id")||ref.getAttribute("r:id");const r=drels[rid];if(!r)continue;
      const path="word/"+r.t.replace(/^\/?word\//,"");const hx=xml(path);if(!hx)continue;const hr=relsOf(path.replace(/([^/]+)$/,"_rels/$1.rels"));res[kind]=bodyHTML(hx.documentElement,hr,"word/")}}
  return res;
}
window.DOCX={save,open};
})();
