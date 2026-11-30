/* Збереження і відкриття .xlsx для ТаблиціЛаб (без сторонніх бібліотек).
   Модель: {cells:{A1:{raw,val,st}}, cw:{0:96}, mg:["A1:C1"], chart:{type,lab,val,title}, sheet:"Аркуш1"}
   st = {b,i,u,fc:"#rrggbb",bg:"#rrggbb",al:"left|center|right",nf:"gen|num|cur|pct|date",d:2,bd:1,fs:pt}  */
(function(){
const X=s=>OZIP.xesc(String(s));
const ERRX={"#ДІЛ/0!":"#DIV/0!","#ЗНАЧ!":"#VALUE!","#ПОСИЛ!":"#REF!","#ЧИСЛО!":"#NUM!","#Н/Д":"#N/A","#ЦИКЛ":"#REF!","#ПОМИЛКА":"#NAME?"};
const ERRU={};Object.entries(ERRX).forEach(([u,e])=>{if(!ERRU[e])ERRU[e]=u});ERRU["#NULL!"]="#ПОМИЛКА";
const colName=i=>{let s="";i++;while(i>0){const m=(i-1)%26;s=String.fromCharCode(65+m)+s;i=Math.floor((i-1)/26)}return s};
const parseRef=s=>{const m=/^\$?([A-Z]+)\$?(\d+)$/i.exec(s);if(!m)return null;let c=0;for(const ch of m[1].toUpperCase())c=c*26+ch.charCodeAt(0)-64;return{c:c-1,r:+m[2]-1}};
const hex=c=>{if(!c)return null;c=String(c).trim();let m=/^#?([0-9a-f]{6})$/i.exec(c);if(m)return m[1].toUpperCase();m=/^#([0-9a-f])([0-9a-f])([0-9a-f])$/i.exec(c);if(m)return(m[1]+m[1]+m[2]+m[2]+m[3]+m[3]).toUpperCase();
  m=/rgba?\((\d+),\s*(\d+),\s*(\d+)/.exec(c);if(m)return[m[1],m[2],m[3]].map(x=>(+x).toString(16).padStart(2,"0")).join("").toUpperCase();return null};
function nfCode(st){const d=st.d==null?(st.nf==="pct"?0:2):st.d,z=d>0?"."+"0".repeat(d):"";
  switch(st.nf){case"num":return"0"+z;case"cur":return"#,##0"+z+' "₴"';case"pct":return"0"+z+"%";case"date":return"dd.mm.yyyy";default:return null}}
const BUILTIN={"0":1,"0.00":2,"#,##0":3,"#,##0.00":4,"0%":9,"0.00%":10};

function save(m){
  const fonts=['<font><sz val="11"/><name val="Calibri"/><family val="2"/></font>'],fills=['<fill><patternFill patternType="none"/></fill>','<fill><patternFill patternType="gray125"/></fill>'],
    borders=['<border><left/><right/><top/><bottom/><diagonal/></border>','<border><left style="thin"><color rgb="FF808080"/></left><right style="thin"><color rgb="FF808080"/></right><top style="thin"><color rgb="FF808080"/></top><bottom style="thin"><color rgb="FF808080"/></bottom><diagonal/></border>'],
    numFmts=[],xfs=['<xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/>'],xfKey={"":0},fontKey={},fillKey={},nfKey={};
  function xf(st){if(!st||!(st.b||st.i||st.u||hex(st.fc)||hex(st.bg)||st.al||nfCode(st)||st.bd||st.fs||st.wrap))return 0;const k=JSON.stringify([!!st.b,!!st.i,!!st.u,hex(st.fc),hex(st.bg),st.al||"",nfCode(st),!!st.bd,st.fs||0,!!st.wrap]);
    if(xfKey[k]!=null)return xfKey[k];
    let fontId=0;if(st.b||st.i||st.u||hex(st.fc)||st.fs){const f=`<font>${st.b?"<b/>":""}${st.i?"<i/>":""}${st.u?"<u/>":""}<sz val="${st.fs||11}"/>${hex(st.fc)?`<color rgb="FF${hex(st.fc)}"/>`:""}<name val="Calibri"/><family val="2"/></font>`;if(fontKey[f]==null){fontKey[f]=fonts.length;fonts.push(f)}fontId=fontKey[f]}
    let fillId=0;if(hex(st.bg)){const f=`<fill><patternFill patternType="solid"><fgColor rgb="FF${hex(st.bg)}"/><bgColor indexed="64"/></patternFill></fill>`;if(fillKey[f]==null){fillKey[f]=fills.length;fills.push(f)}fillId=fillKey[f]}
    let nfId=0;const code=nfCode(st);if(code){if(BUILTIN[code]!=null)nfId=BUILTIN[code];else{if(nfKey[code]==null){nfKey[code]=164+numFmts.length;numFmts.push(`<numFmt numFmtId="${nfKey[code]}" formatCode="${X(code)}"/>`)}nfId=nfKey[code]}}
    const al=st.al||st.wrap?`<alignment${st.al?` horizontal="${st.al}"`:""}${st.wrap?' wrapText="1"':""} vertical="center"/>`:"";
    const x=`<xf numFmtId="${nfId}" fontId="${fontId}" fillId="${fillId}" borderId="${st.bd?1:0}" xfId="0"${nfId?' applyNumberFormat="1"':""}${fontId?' applyFont="1"':""}${fillId?' applyFill="1"':""}${st.bd?' applyBorder="1"':""}${al?' applyAlignment="1">'+al+"</xf>":"/>"}`;
    xfKey[k]=xfs.length;xfs.push(x);return xfKey[k]}
  const rows={};let maxC=0,maxR=0;
  Object.entries(m.cells).forEach(([ref,cell])=>{const p=parseRef(ref);if(!p)return;(rows[p.r]=rows[p.r]||[]).push([p.c,ref,cell]);maxC=Math.max(maxC,p.c);maxR=Math.max(maxR,p.r)});
  let sd="";Object.keys(rows).map(Number).sort((a,b)=>a-b).forEach(r=>{let rx="";rows[r].sort((a,b)=>a[0]-b[0]).forEach(([c,ref,cell])=>{const s=xf(cell.st),sa=s?` s="${s}"`:"";const raw=cell.raw==null?"":String(cell.raw),v=cell.val;
      if(raw.startsWith("=")){const f=`<f>${X(SHEET.toEnglish(raw.slice(1)))}</f>`;
        if(v&&typeof v==="object"&&v.err)rx+=`<c r="${ref}"${sa} t="e">${f}<v>${ERRX[v.err]||"#VALUE!"}</v></c>`;
        else if(typeof v==="number")rx+=`<c r="${ref}"${sa}>${f}<v>${isFinite(v)?v:0}</v></c>`;
        else if(typeof v==="boolean")rx+=`<c r="${ref}"${sa} t="b">${f}<v>${v?1:0}</v></c>`;
        else rx+=`<c r="${ref}"${sa} t="str">${f}<v>${X(v==null?"":v)}</v></c>`}
      else if(raw===""){if(s)rx+=`<c r="${ref}"${sa}/>`}
      else if(typeof v==="number")rx+=`<c r="${ref}"${sa}><v>${v}</v></c>`;
      else rx+=`<c r="${ref}"${sa} t="inlineStr"><is><t xml:space="preserve">${X(raw)}</t></is></c>`});
    sd+=`<row r="${r+1}">${rx}</row>`});
  const cw=m.cw||{};const colsX=Object.keys(cw).length?"<cols>"+Object.keys(cw).map(Number).sort((a,b)=>a-b).map(c=>`<col min="${c+1}" max="${c+1}" width="${Math.max(2,Math.round(cw[c]/7*100)/100)}" customWidth="1"/>`).join("")+"</cols>":"";
  const mg=(m.mg||[]).length?`<mergeCells count="${m.mg.length}">${m.mg.map(x=>`<mergeCell ref="${x}"/>`).join("")}</mergeCells>`:"";
  const dim=Object.keys(m.cells).length?`A1:${colName(maxC)}${maxR+1}`:"A1";
  const ch=m.chart&&m.chart.val;
  const sheet=`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><dimension ref="${dim}"/><sheetViews><sheetView workbookViewId="0"${m.zoom?` zoomScale="${m.zoom}"`:""}/></sheetViews><sheetFormatPr defaultRowHeight="15"/>${colsX}<sheetData>${sd}</sheetData>${mg}<pageMargins left="0.7" right="0.7" top="0.75" bottom="0.75" header="0.3" footer="0.3"/>${ch?'<drawing r:id="rId1"/>':""}</worksheet>`;
  const styles=`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n<styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">${numFmts.length?`<numFmts count="${numFmts.length}">${numFmts.join("")}</numFmts>`:""}<fonts count="${fonts.length}">${fonts.join("")}</fonts><fills count="${fills.length}">${fills.join("")}</fills><borders count="${borders.length}">${borders.join("")}</borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="${xfs.length}">${xfs.join("")}</cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>`;
  const sn=X(m.sheet||"Аркуш1"),qn="'"+String(m.sheet||"Аркуш1").replace(/'/g,"''")+"'";
  const files={
   "[Content_Types].xml":`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>${ch?'<Override PartName="/xl/drawings/drawing1.xml" ContentType="application/vnd.openxmlformats-officedocument.drawing+xml"/><Override PartName="/xl/charts/chart1.xml" ContentType="application/vnd.openxmlformats-officedocument.drawingml.chart+xml"/>':""}<Override PartName="/docProps/core.xml" ContentType="application/vnd.openxmlformats-package.core-properties+xml"/><Override PartName="/docProps/app.xml" ContentType="application/vnd.openxmlformats-officedocument.extended-properties+xml"/></Types>`,
   "_rels/.rels":`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/><Relationship Id="rId2" Type="http://schemas.openxmlformats.org/package/2006/relationships/metadata/core-properties" Target="docProps/core.xml"/><Relationship Id="rId3" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/extended-properties" Target="docProps/app.xml"/></Relationships>`,
   "docProps/core.xml":`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n<cp:coreProperties xmlns:cp="http://schemas.openxmlformats.org/package/2006/metadata/core-properties" xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:dcterms="http://purl.org/dc/terms/" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"><dc:title>${X(m.title||"")}</dc:title><dc:creator>ТаблиціЛаб · urokinfo.com.ua</dc:creator><dcterms:created xsi:type="dcterms:W3CDTF">${new Date().toISOString().slice(0,19)}Z</dcterms:created></cp:coreProperties>`,
   "docProps/app.xml":`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n<Properties xmlns="http://schemas.openxmlformats.org/officeDocument/2006/extended-properties"><Application>ТаблиціЛаб</Application></Properties>`,
   "xl/workbook.xml":`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><bookViews><workbookView/></bookViews><sheets><sheet name="${sn}" sheetId="1" r:id="rId1"/></sheets><calcPr calcId="191029" fullCalcOnLoad="1"/></workbook>`,
   "xl/_rels/workbook.xml.rels":`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/><Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>`,
   "xl/worksheets/sheet1.xml":sheet,"xl/styles.xml":styles};
  if(ch){const c=m.chart,abs=r=>{const[a,b]=r.toUpperCase().replace(/\$/g,"").split(":");const f=x=>{const p=parseRef(x);return"$"+colName(p.c)+"$"+(p.r+1)};return qn+"!"+f(a)+(b?":"+f(b):"")};
    const vals=m.chartData||{lab:[],val:[]};
    const cat=c.lab?`<c:cat><c:strRef><c:f>${X(abs(c.lab))}</c:f><c:strCache><c:ptCount val="${vals.lab.length}"/>${vals.lab.map((v,i)=>`<c:pt idx="${i}"><c:v>${X(v)}</c:v></c:pt>`).join("")}</c:strCache></c:strRef></c:cat>`:"";
    const val=`<c:val><c:numRef><c:f>${X(abs(c.val))}</c:f><c:numCache><c:formatCode>General</c:formatCode><c:ptCount val="${vals.val.length}"/>${vals.val.map((v,i)=>`<c:pt idx="${i}"><c:v>${+v||0}</c:v></c:pt>`).join("")}</c:numCache></c:numRef></c:val>`;
    const ser=`<c:ser><c:idx val="0"/><c:order val="0"/><c:tx><c:v>${X(c.title||"Ряд 1")}</c:v></c:tx>${c.type==="pie"?'<c:varyColors val="1"/>':""}${cat}${val}${c.type==="line"?'<c:smooth val="0"/>':""}</c:ser>`;
    const axes='<c:axId val="111"/><c:axId val="222"/>',axX=`<c:catAx><c:axId val="111"/><c:scaling><c:orientation val="minMax"/></c:scaling><c:delete val="0"/><c:axPos val="b"/><c:crossAx val="222"/></c:catAx><c:valAx><c:axId val="222"/><c:scaling><c:orientation val="minMax"/></c:scaling><c:delete val="0"/><c:axPos val="l"/><c:majorGridlines/><c:crossAx val="111"/></c:valAx>`;
    const plot=c.type==="pie"?`<c:pieChart><c:varyColors val="1"/>${ser}<c:firstSliceAng val="0"/></c:pieChart>`:c.type==="line"?`<c:lineChart><c:grouping val="standard"/><c:varyColors val="0"/>${ser}<c:marker val="1"/>${axes}</c:lineChart>${axX}`:`<c:barChart><c:barDir val="col"/><c:grouping val="clustered"/><c:varyColors val="1"/>${ser}<c:gapWidth val="80"/>${axes}</c:barChart>${axX}`;
    files["xl/charts/chart1.xml"]=`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n<c:chartSpace xmlns:c="http://schemas.openxmlformats.org/drawingml/2006/chart" xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><c:chart>${c.title?`<c:title><c:tx><c:rich><a:bodyPr/><a:p><a:r><a:t>${X(c.title)}</a:t></a:r></a:p></c:rich></c:tx><c:overlay val="0"/></c:title><c:autoTitleDeleted val="0"/>`:'<c:autoTitleDeleted val="1"/>'}<c:plotArea><c:layout/>${plot}</c:plotArea><c:legend><c:legendPos val="${c.type==="pie"?"r":"b"}"/><c:overlay val="0"/></c:legend><c:plotVisOnly val="1"/></c:chart></c:chartSpace>`;
    const fromC=maxC+2;files["xl/drawings/drawing1.xml"]=`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n<xdr:wsDr xmlns:xdr="http://schemas.openxmlformats.org/drawingml/2006/spreadsheetDrawing" xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main"><xdr:twoCellAnchor><xdr:from><xdr:col>${fromC}</xdr:col><xdr:colOff>0</xdr:colOff><xdr:row>1</xdr:row><xdr:rowOff>0</xdr:rowOff></xdr:from><xdr:to><xdr:col>${fromC+8}</xdr:col><xdr:colOff>0</xdr:colOff><xdr:row>18</xdr:row><xdr:rowOff>0</xdr:rowOff></xdr:to><xdr:graphicFrame macro=""><xdr:nvGraphicFramePr><xdr:cNvPr id="2" name="Діаграма 1"/><xdr:cNvGraphicFramePr/></xdr:nvGraphicFramePr><xdr:xfrm><a:off x="0" y="0"/><a:ext cx="0" cy="0"/></xdr:xfrm><a:graphic><a:graphicData uri="http://schemas.openxmlformats.org/drawingml/2006/chart"><c:chart xmlns:c="http://schemas.openxmlformats.org/drawingml/2006/chart" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" r:id="rId1"/></a:graphicData></a:graphic></xdr:graphicFrame><xdr:clientData/></xdr:twoCellAnchor></xdr:wsDr>`;
    files["xl/drawings/_rels/drawing1.xml.rels"]=`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/chart" Target="../charts/chart1.xml"/></Relationships>`;
    files["xl/worksheets/_rels/sheet1.xml.rels"]=`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/drawing" Target="../drawings/drawing1.xml"/></Relationships>`}
  return OZIP.zip(Object.entries(files).map(([name,data])=>({name,data})),"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet")}

/* ---------- читання ---------- */
const P=s=>new DOMParser().parseFromString(s,"application/xml");
const kids=(el,n)=>el?[...el.children].filter(e=>e.localName===n):[];
const kid=(el,n)=>kids(el,n)[0]||null;
const all=(el,n)=>el?[...el.getElementsByTagNameNS("*",n)]:[];
const txtOf=el=>all(el,"t").map(t=>t.textContent).join("");
function nfType(code,id){id=+id;if(!code){if(id===0)return null;if(id>=1&&id<=4)return{nf:"num",d:id===1||id===3?0:2};if(id===9)return{nf:"pct",d:0};if(id===10)return{nf:"pct",d:2};if(id>=14&&id<=22)return{nf:"date"};if(id>=5&&id<=8)return{nf:"cur",d:2};return null}
  const c=code.replace(/"[^"]*"/g,m=>/₴|грн|\$|€|руб/.test(m)?"¤":"").replace(/\[[^\]]*\]/g,m=>/\$|₴/.test(m)?"¤":"");if(/^general$/i.test(code))return null;
  const dm=/\.(0+)/.exec(c),d=dm?dm[1].length:0;if(/%/.test(c))return{nf:"pct",d};if(/[dmy]/i.test(c)&&!/0/.test(c))return{nf:"date"};if(/¤|₴|\$|€/.test(c))return{nf:"cur",d};if(/0|#/.test(c))return{nf:"num",d};return null}
const fromArgb=c=>{if(!c)return null;const rgb=c.getAttribute("rgb");if(rgb&&rgb.length>=6)return"#"+rgb.slice(-6).toLowerCase();const th=c.getAttribute("theme");if(th!=null){const T=["#ffffff","#000000","#e7e6e6","#44546a","#4472c4","#ed7d31","#a5a5a5","#ffc000","#5b9bd5","#70ad47"];return T[+th]||null}return null};
async function open(file){
  const z=await OZIP.unzip(file),T=n=>z[n]?OZIP.text(z[n]):null;
  const wb=T("xl/workbook.xml");if(!wb)throw new Error("Це не книга Excel (.xlsx)");
  const wd=P(wb),sh0=all(wd,"sheet")[0];const rid=sh0&&(sh0.getAttribute("r:id")||sh0.getAttributeNS("http://schemas.openxmlformats.org/officeDocument/2006/relationships","id"));
  let target="worksheets/sheet1.xml";const rels=T("xl/_rels/workbook.xml.rels");if(rels&&rid){const r=all(P(rels),"Relationship").find(x=>x.getAttribute("Id")===rid);if(r)target=r.getAttribute("Target").replace(/^\/?xl\//,"").replace(/^\//,"")}
  const sheetPath="xl/"+target,sx=T(sheetPath);if(!sx)throw new Error("Не знайдено аркуш");
  const ss=T("xl/sharedStrings.xml"),SS=ss?all(P(ss),"si").map(txtOf):[];
  /* стилі */
  const XF=[];const sx2=T("xl/styles.xml");if(sx2){const d=P(sx2);const nfs={};all(d,"numFmt").forEach(n=>nfs[n.getAttribute("numFmtId")]=n.getAttribute("formatCode"));
    const fonts=kids(kid(d.documentElement,"fonts"),"font").map(f=>({b:!!kid(f,"b")&&kid(f,"b").getAttribute("val")!=="0",i:!!kid(f,"i")&&kid(f,"i").getAttribute("val")!=="0",u:!!kid(f,"u")&&kid(f,"u").getAttribute("val")!=="none",fc:fromArgb(kid(f,"color")),fs:kid(f,"sz")?+kid(f,"sz").getAttribute("val"):11}));
    const fills=kids(kid(d.documentElement,"fills"),"fill").map(f=>{const p=kid(f,"patternFill");return p&&p.getAttribute("patternType")==="solid"?fromArgb(kid(p,"fgColor")):null});
    const bds=kids(kid(d.documentElement,"borders"),"border").map(b=>["left","right","top","bottom"].some(s=>{const e=kid(b,s);return e&&e.getAttribute("style")}));
    kids(kid(d.documentElement,"cellXfs"),"xf").forEach(x=>{const st={};const f=fonts[+x.getAttribute("fontId")||0]||{};if(f.b)st.b=1;if(f.i)st.i=1;if(f.u)st.u=1;if(f.fc&&!/^#(000000|ffffff)$/i.test(f.fc))st.fc=f.fc;if(f.fs&&f.fs!==11)st.fs=f.fs;
      const bg=fills[+x.getAttribute("fillId")||0];if(bg&&bg!=="#ffffff")st.bg=bg;if(bds[+x.getAttribute("borderId")||0])st.bd=1;
      const nid=x.getAttribute("numFmtId")||"0",nt=nfType(nfs[nid],nid);if(nt)Object.assign(st,nt);
      const al=kid(x,"alignment");if(al){const h=al.getAttribute("horizontal");if(/^(left|center|right)$/.test(h))st.al=h;if(al.getAttribute("wrapText")==="1")st.wrap=1}
      XF.push(Object.keys(st).length?st:null)})}
  const d=P(sx),cells={};
  all(d,"c").forEach(c=>{const ref=c.getAttribute("r");if(!ref)return;const t=c.getAttribute("t"),fe=kid(c,"f"),ve=kid(c,"v");const st=XF[+c.getAttribute("s")||0]||null;let raw="";
    if(fe&&fe.textContent)raw="="+fe.textContent;
    else if(t==="s")raw=SS[+(ve&&ve.textContent)]||"";else if(t==="inlineStr")raw=txtOf(kid(c,"is"));else if(t==="b")raw=ve&&ve.textContent==="1"?"=TRUE":"=FALSE";
    else if(t==="e")raw=ve?ve.textContent:"";else if(ve)raw=ve.textContent;
    if(raw!==""||st)cells[ref.toUpperCase()]={raw,st}});
  /* спільні формули: розгортаємо (Excel пише formula лише в першій клітинці) */
  const shared={};all(d,"c").forEach(c=>{const fe=kid(c,"f");if(fe&&fe.getAttribute("t")==="shared"){const si=fe.getAttribute("si"),ref=c.getAttribute("r").toUpperCase();if(fe.textContent){shared[si]={ref,f:fe.textContent}}else if(shared[si]){const a=parseRef(shared[si].ref),b=parseRef(ref);cells[ref]=cells[ref]||{};cells[ref].raw="="+SHEET.shift(shared[si].f,b.c-a.c,b.r-a.r)}}});
  const cw={};all(d,"col").forEach(c=>{const w=+c.getAttribute("width");if(!w)return;for(let i=+c.getAttribute("min");i<=+c.getAttribute("max")&&i<=26;i++)cw[i-1]=Math.round(w*7)});
  const mg=all(d,"mergeCell").map(m=>m.getAttribute("ref").toUpperCase());
  let chart=null;const cpath=Object.keys(z).find(n=>/^xl\/charts\/chart\d+\.xml$/.test(n));
  if(cpath){const cd=P(OZIP.text(z[cpath]));const type=all(cd,"pieChart").length||all(cd,"pie3DChart").length||all(cd,"doughnutChart").length?"pie":all(cd,"lineChart").length?"line":"bar";
    const strip=s=>s?s.replace(/^.*!/,"").replace(/\$/g,""):"";const ser=all(cd,"ser")[0];
    if(ser){const cat=all(kid(ser,"cat"),"f")[0],val=all(kid(ser,"val"),"f")[0];const ttl=all(kid(cd.documentElement,"chart")?kid(kid(cd.documentElement,"chart"),"title"):null,"t").map(x=>x.textContent).join("");
      if(val)chart={type,lab:strip(cat&&cat.textContent),val:strip(val.textContent),title:ttl}}}
  return{cells,cw,mg,chart}}
window.XLSX={save,open,colName,parseRef};
})();
