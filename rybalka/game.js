/* Рибалка — urokinfo.com.ua. Містить three.js (MIT, © 2010-2026 three.js authors) */
var Gl="187";var sf=0,Hh=1,rf=2;var Ja=1,af=2,Br=3,ls=0,Ke=1,Ge=2,Hs=0,zr=1,Gh=2,Vh=3,Wh=4,of=5;var Gs=100,lf=101,cf=102,hf=103,uf=104,df=200,ff=201,pf=202,mf=203,Xh=204,qh=205,gf=206,_f=207,xf=208,yf=209,vf=210,Mf=211,Sf=212,bf=213,Ef=214,rl=0,al=1,ol=2,Mr=3,ll=4,cl=5,hl=6,ul=7,Yh=0,Tf=1,wf=2,di=0,$h=1,Zh=2,Kh=3,ja=4,Jh=5,jh=6,Qh=7;var tu=300,Vs=301,kr=302,Vl=303,Wl=304,Sr=1e3,oi=1001,dl=1002,Ze=1003,Af=1004;var Qa=1005;var pn=1006,Xl=1007;var Fi=1008;var En=1009,eu=1010,nu=1011,Hr=1012,ql=1013,jn=1014,Hn=1015,Qn=1016,Yl=1017,$l=1018,Ws=1020,iu=35902,su=35899,ru=1021,au=1022,ti=1023,Li=1026,Oi=1027,Zl=1028,Kl=1029,cs=1030,Jl=1031;var jl=1033,to=33776,eo=33777,no=33778,io=33779,Ql=35840,tc=35841,ec=35842,nc=35843,ic=36196,sc=37492,rc=37496,ac=37488,oc=37489,so=37490,lc=37491,cc=37808,hc=37809,uc=37810,dc=37811,fc=37812,pc=37813,mc=37814,gc=37815,_c=37816,xc=37817,yc=37818,vc=37819,Mc=37820,Sc=37821,bc=36492,Ec=36494,Tc=36495,wc=36283,Ac=36284,ro=36285,Rc=36286;var va=2300,fl=2301,nl=2302,Ih=2303,Ph=2400,Lh=2401,Dh=2402;var Rf=3200;var Cc=0,Cf=1,Bi="",De="srgb",Ma="srgb-linear",Sa="linear",ye="srgb";var il=7680;var If=519,Pf=512,Lf=513,Df=514,ou=515,Nf=516,Uf=517,lu=518,cu=519,hu=35044;var uu="300 es",On=2e3,br=2001;function mm(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function gm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ba(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ff(){let i=ba("canvas");return i.style.display="block",i}var _d={},Er=null;function Ea(...i){let t="THREE."+i.shift();Er?Er("log",t,...i):console.log(t,...i)}function Of(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Xt(...i){i=Of(i);let t="THREE."+i.shift();if(Er)Er("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function $t(...i){i=Of(i);let t="THREE."+i.shift();if(Er)Er("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Cs(...i){let t=i.join(" ");t in _d||(_d[t]=!0,Xt(...i))}function Bf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var zf={[rl]:rl,[ol]:hl,[ll]:ll,[Mr]:cl,[al]:al,[hl]:ol,[ul]:ul,[cl]:Mr},ci=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},en=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var sl=Math.PI/180,pl=180/Math.PI;function hs(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(en[i&255]+en[i>>8&255]+en[i>>16&255]+en[i>>24&255]+"-"+en[t&255]+en[t>>8&255]+"-"+en[t>>16&15|64]+en[t>>24&255]+"-"+en[e&63|128]+en[e>>8&255]+"-"+en[e>>16&255]+en[e>>24&255]+en[n&255]+en[n>>8&255]+en[n>>16&255]+en[n>>24&255]).toLowerCase()}function oe(i,t,e){return Math.max(t,Math.min(e,i))}function _m(i,t){return(i%t+t)%t}function ih(i,t,e){return(1-e)*i+e*t}function kf(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Ic(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Hf(i,t){if(t.constructor===Float32Array)return i;let e=Ic(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Gf(i,t){if(t.constructor===Float32Array)return i;let e=Ic(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var _u=class _u{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=oe(this.x,t.x,e.x),this.y=oe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=oe(this.x,t,e),this.y=oe(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(oe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(oe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};_u.prototype.isVector2=!0;var ht=_u,Mn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,l){let c=n[s+0],o=n[s+1],h=n[s+2],u=n[s+3],d=r[a+0],f=r[a+1],p=r[a+2],v=r[a+3];if(u!==v||c!==d||o!==f||h!==p){let m=c*d+o*f+h*p+u*v;m<0&&(d=-d,f=-f,p=-p,v=-v,m=-m);let g=1-l;if(m<.9995){let _=Math.acos(m),b=Math.sin(_);g=Math.sin(g*_)/b,l=Math.sin(l*_)/b,c=c*g+d*l,o=o*g+f*l,h=h*g+p*l,u=u*g+v*l}else{c=c*g+d*l,o=o*g+f*l,h=h*g+p*l,u=u*g+v*l;let _=1/Math.sqrt(c*c+o*o+h*h+u*u);c*=_,o*=_,h*=_,u*=_}}t[e]=c,t[e+1]=o,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){let l=n[s],c=n[s+1],o=n[s+2],h=n[s+3],u=r[a],d=r[a+1],f=r[a+2],p=r[a+3];return t[e]=l*p+h*u+c*f-o*d,t[e+1]=c*p+h*d+o*u-l*f,t[e+2]=o*p+h*f+l*d-c*u,t[e+3]=h*p-l*u-c*d-o*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,l=Math.cos,c=Math.sin,o=l(n/2),h=l(s/2),u=l(r/2),d=c(n/2),f=c(s/2),p=c(r/2);switch(a){case"XYZ":this._x=d*h*u+o*f*p,this._y=o*f*u-d*h*p,this._z=o*h*p+d*f*u,this._w=o*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+o*f*p,this._y=o*f*u-d*h*p,this._z=o*h*p-d*f*u,this._w=o*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-o*f*p,this._y=o*f*u+d*h*p,this._z=o*h*p+d*f*u,this._w=o*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-o*f*p,this._y=o*f*u+d*h*p,this._z=o*h*p-d*f*u,this._w=o*h*u+d*f*p;break;case"YZX":this._x=d*h*u+o*f*p,this._y=o*f*u+d*h*p,this._z=o*h*p-d*f*u,this._w=o*h*u-d*f*p;break;case"XZY":this._x=d*h*u-o*f*p,this._y=o*f*u-d*h*p,this._z=o*h*p+d*f*u,this._w=o*h*u+d*f*p;break;default:Xt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],l=e[5],c=e[9],o=e[2],h=e[6],u=e[10],d=n+l+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-o)*f,this._z=(a-s)*f}else if(n>l&&n>u){let f=2*Math.sqrt(1+n-l-u);this._w=(h-c)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+o)/f}else if(l>u){let f=2*Math.sqrt(1+l-n-u);this._w=(r-o)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-n-l);this._w=(a-s)/f,this._x=(r+o)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(oe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,l=e._x,c=e._y,o=e._z,h=e._w;return this._x=n*h+a*l+s*o-r*c,this._y=s*h+a*c+r*l-n*o,this._z=r*h+a*o+n*c-s*l,this._w=a*h-n*l-s*c-r*o,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,l=this.dot(t);l<0&&(n=-n,s=-s,r=-r,a=-a,l=-l);let c=1-e;if(l<.9995){let o=Math.acos(l),h=Math.sin(o);c=Math.sin(c*o)/h,e=Math.sin(e*o)/h,this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},xu=class xu{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(xd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(xd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,l=t.z,c=t.w,o=2*(a*s-l*n),h=2*(l*e-r*s),u=2*(r*n-a*e);return this.x=e+c*o+a*u-l*h,this.y=n+c*h+l*o-r*u,this.z=s+c*u+r*h-a*o,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=oe(this.x,t.x,e.x),this.y=oe(this.y,t.y,e.y),this.z=oe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=oe(this.x,t,e),this.y=oe(this.y,t,e),this.z=oe(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(oe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,l=e.y,c=e.z;return this.x=s*c-r*l,this.y=r*a-n*c,this.z=n*l-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return sh.copy(this).projectOnVector(t),this.sub(sh)}reflect(t){return this.sub(sh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(oe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};xu.prototype.isVector3=!0;var D=xu,sh=new D,xd=new Mn,yu=class yu{constructor(t,e,n,s,r,a,l,c,o){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,l,c,o)}set(t,e,n,s,r,a,l,c,o){let h=this.elements;return h[0]=t,h[1]=s,h[2]=l,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=o,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],l=n[3],c=n[6],o=n[1],h=n[4],u=n[7],d=n[2],f=n[5],p=n[8],v=s[0],m=s[3],g=s[6],_=s[1],b=s[4],y=s[7],A=s[2],w=s[5],x=s[8];return r[0]=a*v+l*_+c*A,r[3]=a*m+l*b+c*w,r[6]=a*g+l*y+c*x,r[1]=o*v+h*_+u*A,r[4]=o*m+h*b+u*w,r[7]=o*g+h*y+u*x,r[2]=d*v+f*_+p*A,r[5]=d*m+f*b+p*w,r[8]=d*g+f*y+p*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],l=t[5],c=t[6],o=t[7],h=t[8];return e*a*h-e*l*o-n*r*h+n*l*c+s*r*o-s*a*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],l=t[5],c=t[6],o=t[7],h=t[8],u=h*a-l*o,d=l*c-h*r,f=o*r-a*c,p=e*u+n*d+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/p;return t[0]=u*v,t[1]=(s*o-h*n)*v,t[2]=(l*n-s*a)*v,t[3]=d*v,t[4]=(h*e-s*c)*v,t[5]=(s*r-l*e)*v,t[6]=f*v,t[7]=(n*c-o*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,l){let c=Math.cos(r),o=Math.sin(r);return this.set(n*c,n*o,-n*(c*a+o*l)+a+t,-s*o,s*c,-s*(-o*a+c*l)+l+e,0,0,1),this}scale(t,e){return Cs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(rh.makeScale(t,e)),this}rotate(t){return Cs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(rh.makeRotation(-t)),this}translate(t,e){return Cs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(rh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};yu.prototype.isMatrix3=!0;var jt=yu,rh=new jt,yd=new jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),vd=new jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function xm(){let i={enabled:!0,workingColorSpace:Ma,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ye&&(s.r=Pi(s.r),s.g=Pi(s.g),s.b=Pi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ye&&(s.r=vr(s.r),s.g=vr(s.g),s.b=vr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Bi?Sa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ma]:{primaries:t,whitePoint:n,transfer:Sa,toXYZ:yd,fromXYZ:vd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:De},outputColorSpaceConfig:{drawingBufferColorSpace:De}},[De]:{primaries:t,whitePoint:n,transfer:ye,toXYZ:yd,fromXYZ:vd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:De}}}),i}var de=xm();function Pi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function vr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var nr,ml=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{nr===void 0&&(nr=ba("canvas")),nr.width=t.width,nr.height=t.height;let s=nr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=nr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ba("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Pi(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Pi(e[n]/255)*255):e[n]=Pi(e[n]);return{data:e,width:t.width,height:t.height}}else return Xt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},ym=0,Tr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ym++}),this.uuid=hs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,l=s.length;a<l;a++)s[a].isDataTexture?r.push(ah(s[a].image)):r.push(ah(s[a]))}else r=ah(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function ah(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ml.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Xt("Texture: Unable to serialize Texture."),{})}var vm=0,oh=new D,mn=class i extends ci{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=oi,s=oi,r=pn,a=Fi,l=ti,c=En,o=i.DEFAULT_ANISOTROPY,h=Bi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:vm++}),this.uuid=hs(),this.name="",this.source=new Tr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=o,this.format=l,this.internalFormat=null,this.type=c,this.offset=new ht(0,0),this.repeat=new ht(1,1),this.center=new ht(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new jt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(oh).x}get height(){return this.source.getSize(oh).y}get depth(){return this.source.getSize(oh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Xt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Xt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==tu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Sr:t.x=t.x-Math.floor(t.x);break;case oi:t.x=t.x<0?0:1;break;case dl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Sr:t.y=t.y-Math.floor(t.y);break;case oi:t.y=t.y<0?0:1;break;case dl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};mn.DEFAULT_IMAGE=null;mn.DEFAULT_MAPPING=tu;mn.DEFAULT_ANISOTROPY=1;var vu=class vu{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,o=c[0],h=c[4],u=c[8],d=c[1],f=c[5],p=c[9],v=c[2],m=c[6],g=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(p+m)<.1&&Math.abs(o+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(o+1)/2,y=(f+1)/2,A=(g+1)/2,w=(h+d)/4,x=(u+v)/4,T=(p+m)/4;return b>y&&b>A?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=w/n,r=x/n):y>A?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=w/s,r=T/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=x/r,s=T/r),this.set(n,s,r,e),this}let _=Math.sqrt((m-p)*(m-p)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(_)<.001&&(_=1),this.x=(m-p)/_,this.y=(u-v)/_,this.z=(d-h)/_,this.w=Math.acos((o+f+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=oe(this.x,t.x,e.x),this.y=oe(this.y,t.y,e.y),this.z=oe(this.z,t.z,e.z),this.w=oe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=oe(this.x,t,e),this.y=oe(this.y,t,e),this.z=oe(this.z,t,e),this.w=oe(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(oe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};vu.prototype.isVector4=!0;var Te=vu,gl=class extends ci{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:pn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Te(0,0,t,e),this.scissorTest=!1,this.viewport=new Te(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new mn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:pn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Tr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Cn=class extends gl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ta=class extends mn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ze,this.minFilter=Ze,this.wrapR=oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var _l=class extends mn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ze,this.minFilter=Ze,this.wrapR=oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Hl=class Hl{constructor(t,e,n,s,r,a,l,c,o,h,u,d,f,p,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,l,c,o,h,u,d,f,p,v,m)}set(t,e,n,s,r,a,l,c,o,h,u,d,f,p,v,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=l,g[13]=c,g[2]=o,g[6]=h,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=v,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Hl().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/ir.setFromMatrixColumn(t,0).length(),r=1/ir.setFromMatrixColumn(t,1).length(),a=1/ir.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),l=Math.sin(n),c=Math.cos(s),o=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*h,f=a*u,p=l*h,v=l*u;e[0]=c*h,e[4]=-c*u,e[8]=o,e[1]=f+p*o,e[5]=d-v*o,e[9]=-l*c,e[2]=v-d*o,e[6]=p+f*o,e[10]=a*c}else if(t.order==="YXZ"){let d=c*h,f=c*u,p=o*h,v=o*u;e[0]=d+v*l,e[4]=p*l-f,e[8]=a*o,e[1]=a*u,e[5]=a*h,e[9]=-l,e[2]=f*l-p,e[6]=v+d*l,e[10]=a*c}else if(t.order==="ZXY"){let d=c*h,f=c*u,p=o*h,v=o*u;e[0]=d-v*l,e[4]=-a*u,e[8]=p+f*l,e[1]=f+p*l,e[5]=a*h,e[9]=v-d*l,e[2]=-a*o,e[6]=l,e[10]=a*c}else if(t.order==="ZYX"){let d=a*h,f=a*u,p=l*h,v=l*u;e[0]=c*h,e[4]=p*o-f,e[8]=d*o+v,e[1]=c*u,e[5]=v*o+d,e[9]=f*o-p,e[2]=-o,e[6]=l*c,e[10]=a*c}else if(t.order==="YZX"){let d=a*c,f=a*o,p=l*c,v=l*o;e[0]=c*h,e[4]=v-d*u,e[8]=p*u+f,e[1]=u,e[5]=a*h,e[9]=-l*h,e[2]=-o*h,e[6]=f*u+p,e[10]=d-v*u}else if(t.order==="XZY"){let d=a*c,f=a*o,p=l*c,v=l*o;e[0]=c*h,e[4]=-u,e[8]=o*h,e[1]=d*u+v,e[5]=a*h,e[9]=f*u-p,e[2]=p*u-f,e[6]=l*h,e[10]=v*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Mm,t,Sm)}lookAt(t,e,n){let s=this.elements;return An.subVectors(t,e),An.lengthSq()===0&&(An.z=1),An.normalize(),$i.crossVectors(n,An),$i.lengthSq()===0&&(Math.abs(n.z)===1?An.x+=1e-4:An.z+=1e-4,An.normalize(),$i.crossVectors(n,An)),$i.normalize(),bo.crossVectors(An,$i),s[0]=$i.x,s[4]=bo.x,s[8]=An.x,s[1]=$i.y,s[5]=bo.y,s[9]=An.y,s[2]=$i.z,s[6]=bo.z,s[10]=An.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],l=n[4],c=n[8],o=n[12],h=n[1],u=n[5],d=n[9],f=n[13],p=n[2],v=n[6],m=n[10],g=n[14],_=n[3],b=n[7],y=n[11],A=n[15],w=s[0],x=s[4],T=s[8],U=s[12],I=s[1],L=s[5],F=s[9],H=s[13],P=s[2],G=s[6],X=s[10],W=s[14],ot=s[3],Z=s[7],nt=s[11],rt=s[15];return r[0]=a*w+l*I+c*P+o*ot,r[4]=a*x+l*L+c*G+o*Z,r[8]=a*T+l*F+c*X+o*nt,r[12]=a*U+l*H+c*W+o*rt,r[1]=h*w+u*I+d*P+f*ot,r[5]=h*x+u*L+d*G+f*Z,r[9]=h*T+u*F+d*X+f*nt,r[13]=h*U+u*H+d*W+f*rt,r[2]=p*w+v*I+m*P+g*ot,r[6]=p*x+v*L+m*G+g*Z,r[10]=p*T+v*F+m*X+g*nt,r[14]=p*U+v*H+m*W+g*rt,r[3]=_*w+b*I+y*P+A*ot,r[7]=_*x+b*L+y*G+A*Z,r[11]=_*T+b*F+y*X+A*nt,r[15]=_*U+b*H+y*W+A*rt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],l=t[5],c=t[9],o=t[13],h=t[2],u=t[6],d=t[10],f=t[14],p=t[3],v=t[7],m=t[11],g=t[15],_=c*f-o*d,b=l*f-o*u,y=l*d-c*u,A=a*f-o*h,w=a*d-c*h,x=a*u-l*h;return e*(v*_-m*b+g*y)-n*(p*_-m*A+g*w)+s*(p*b-v*A+g*x)-r*(p*y-v*w+m*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],l=t[9],c=t[2],o=t[6],h=t[10];return e*(a*h-l*o)-n*(r*h-l*c)+s*(r*o-a*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],l=t[5],c=t[6],o=t[7],h=t[8],u=t[9],d=t[10],f=t[11],p=t[12],v=t[13],m=t[14],g=t[15],_=e*l-n*a,b=e*c-s*a,y=e*o-r*a,A=n*c-s*l,w=n*o-r*l,x=s*o-r*c,T=h*v-u*p,U=h*m-d*p,I=h*g-f*p,L=u*m-d*v,F=u*g-f*v,H=d*g-f*m,P=_*H-b*F+y*L+A*I-w*U+x*T;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let G=1/P;return t[0]=(l*H-c*F+o*L)*G,t[1]=(s*F-n*H-r*L)*G,t[2]=(v*x-m*w+g*A)*G,t[3]=(d*w-u*x-f*A)*G,t[4]=(c*I-a*H-o*U)*G,t[5]=(e*H-s*I+r*U)*G,t[6]=(m*y-p*x-g*b)*G,t[7]=(h*x-d*y+f*b)*G,t[8]=(a*F-l*I+o*T)*G,t[9]=(n*I-e*F-r*T)*G,t[10]=(p*w-v*y+g*_)*G,t[11]=(u*y-h*w-f*_)*G,t[12]=(l*U-a*L-c*T)*G,t[13]=(e*L-n*U+s*T)*G,t[14]=(v*b-p*A-m*_)*G,t[15]=(h*A-u*b+d*_)*G,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,l=t.y,c=t.z,o=r*a,h=r*l;return this.set(o*a+n,o*l-s*c,o*c+s*l,0,o*l+s*c,h*l+n,h*c-s*a,0,o*c-s*l,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,l=e._z,c=e._w,o=r+r,h=a+a,u=l+l,d=r*o,f=r*h,p=r*u,v=a*h,m=a*u,g=l*u,_=c*o,b=c*h,y=c*u,A=n.x,w=n.y,x=n.z;return s[0]=(1-(v+g))*A,s[1]=(f+y)*A,s[2]=(p-b)*A,s[3]=0,s[4]=(f-y)*w,s[5]=(1-(d+g))*w,s[6]=(m+_)*w,s[7]=0,s[8]=(p+b)*x,s[9]=(m-_)*x,s[10]=(1-(d+v))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=ir.set(s[0],s[1],s[2]).length(),l=ir.set(s[4],s[5],s[6]).length(),c=ir.set(s[8],s[9],s[10]).length();r<0&&(a=-a),qn.copy(this);let o=1/a,h=1/l,u=1/c;return qn.elements[0]*=o,qn.elements[1]*=o,qn.elements[2]*=o,qn.elements[4]*=h,qn.elements[5]*=h,qn.elements[6]*=h,qn.elements[8]*=u,qn.elements[9]*=u,qn.elements[10]*=u,e.setFromRotationMatrix(qn),n.x=a,n.y=l,n.z=c,this}makePerspective(t,e,n,s,r,a,l=On,c=!1){let o=this.elements,h=2*r/(e-t),u=2*r/(n-s),d=(e+t)/(e-t),f=(n+s)/(n-s),p,v;if(c)p=r/(a-r),v=a*r/(a-r);else if(l===On)p=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(l===br)p=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return o[0]=h,o[4]=0,o[8]=d,o[12]=0,o[1]=0,o[5]=u,o[9]=f,o[13]=0,o[2]=0,o[6]=0,o[10]=p,o[14]=v,o[3]=0,o[7]=0,o[11]=-1,o[15]=0,this}makeOrthographic(t,e,n,s,r,a,l=On,c=!1){let o=this.elements,h=2/(e-t),u=2/(n-s),d=-(e+t)/(e-t),f=-(n+s)/(n-s),p,v;if(c)p=1/(a-r),v=a/(a-r);else if(l===On)p=-2/(a-r),v=-(a+r)/(a-r);else if(l===br)p=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return o[0]=h,o[4]=0,o[8]=0,o[12]=d,o[1]=0,o[5]=u,o[9]=0,o[13]=f,o[2]=0,o[6]=0,o[10]=p,o[14]=v,o[3]=0,o[7]=0,o[11]=0,o[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Hl.prototype.isMatrix4=!0;var ce=Hl,ir=new D,qn=new ce,Mm=new D(0,0,0),Sm=new D(1,1,1),$i=new D,bo=new D,An=new D,Md=new ce,Sd=new Mn,Bn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],l=s[8],c=s[1],o=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(oe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,o),this._z=0);break;case"YXZ":this._x=Math.asin(-oe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(l,f),this._z=Math.atan2(c,o)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(oe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,o)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-oe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,o));break;case"YZX":this._z=Math.asin(oe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,o),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(l,f));break;case"XZY":this._z=Math.asin(-oe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,o),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Xt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Md.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Md,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Sd.setFromEuler(this),this.setFromQuaternion(Sd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Bn.DEFAULT_ORDER="XYZ";var wa=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},bm=0,bd=new D,sr=new Mn,wi=new ce,Eo=new D,oa=new D,Em=new D,Tm=new Mn,Ed=new D(1,0,0),Td=new D(0,1,0),wd=new D(0,0,1),Ad={type:"added"},wm={type:"removed"},rr={type:"childadded",child:null},lh={type:"childremoved",child:null},Re=class i extends ci{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:bm++}),this.uuid=hs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new D,e=new Bn,n=new Mn,s=new D(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ce},normalMatrix:{value:new jt}}),this.matrix=new ce,this.matrixWorld=new ce,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new wa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return sr.setFromAxisAngle(t,e),this.quaternion.multiply(sr),this}rotateOnWorldAxis(t,e){return sr.setFromAxisAngle(t,e),this.quaternion.premultiply(sr),this}rotateX(t){return this.rotateOnAxis(Ed,t)}rotateY(t){return this.rotateOnAxis(Td,t)}rotateZ(t){return this.rotateOnAxis(wd,t)}translateOnAxis(t,e){return bd.copy(t).applyQuaternion(this.quaternion),this.position.add(bd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ed,t)}translateY(t){return this.translateOnAxis(Td,t)}translateZ(t){return this.translateOnAxis(wd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(wi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Eo.copy(t):Eo.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),oa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?wi.lookAt(oa,Eo,this.up):wi.lookAt(Eo,oa,this.up),this.quaternion.setFromRotationMatrix(wi),s&&(wi.extractRotation(s.matrixWorld),sr.setFromRotationMatrix(wi),this.quaternion.premultiply(sr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?($t("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ad),rr.child=t,this.dispatchEvent(rr),rr.child=null):$t("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(wm),lh.child=t,this.dispatchEvent(lh),lh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),wi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),wi.multiply(t.parent.matrixWorld)),t.applyMatrix4(wi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ad),rr.child=t,this.dispatchEvent(rr),rr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(oa,t,Em),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(oa,Tm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,l=r.length;a<l;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(l,c){return l[c.uuid]===void 0&&(l[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let c=l.shapes;if(Array.isArray(c))for(let o=0,h=c.length;o<h;o++){let u=c[o];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let c=0,o=this.material.length;c<o;c++)l.push(r(t.materials,this.material[c]));s.material=l}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){let c=this.animations[l];s.animations.push(r(t.animations,c))}}if(e){let l=a(t.geometries),c=a(t.materials),o=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),f=a(t.animations),p=a(t.nodes);l.length>0&&(n.geometries=l),c.length>0&&(n.materials=c),o.length>0&&(n.textures=o),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(l){let c=[];for(let o in l){let h=l[o];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Re.DEFAULT_UP=new D(0,1,0);Re.DEFAULT_MATRIX_AUTO_UPDATE=!0;Re.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ue=class extends Re{constructor(){super(),this.isGroup=!0,this.type="Group"}},Am={type:"move"},wr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ue,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ue,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ue,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,l=this._targetRay,c=this._grip,o=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(o&&t.hand){a=!0;for(let v of t.hand.values()){let m=e.getJointPose(v,n),g=this._getHandJoint(o,v);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=o.joints["index-finger-tip"],u=o.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;o.inputState.pinching&&d>f+p?(o.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!o.inputState.pinching&&d<=f-p&&(o.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));l!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(Am)))}return l!==null&&(l.visible=s!==null),c!==null&&(c.visible=r!==null),o!==null&&(o.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ue;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Vf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Zi={h:0,s:0,l:0},To={h:0,s:0,l:0};function ch(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var It=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=De){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,de.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=de.workingColorSpace){return this.r=t,this.g=e,this.b=n,de.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=de.workingColorSpace){if(t=_m(t,1),e=oe(e,0,1),n=oe(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=ch(a,r,t+1/3),this.g=ch(a,r,t),this.b=ch(a,r,t-1/3)}return de.colorSpaceToWorking(this,s),this}setStyle(t,e=De){function n(r){r!==void 0&&parseFloat(r)<1&&Xt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],l=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Xt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Xt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=De){let n=Vf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Xt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Pi(t.r),this.g=Pi(t.g),this.b=Pi(t.b),this}copyLinearToSRGB(t){return this.r=vr(t.r),this.g=vr(t.g),this.b=vr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=De){return de.workingToColorSpace(nn.copy(this),t),Math.round(oe(nn.r*255,0,255))*65536+Math.round(oe(nn.g*255,0,255))*256+Math.round(oe(nn.b*255,0,255))}getHexString(t=De){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=de.workingColorSpace){de.workingToColorSpace(nn.copy(this),e);let n=nn.r,s=nn.g,r=nn.b,a=Math.max(n,s,r),l=Math.min(n,s,r),c,o,h=(l+a)/2;if(l===a)c=0,o=0;else{let u=a-l;switch(o=h<=.5?u/(a+l):u/(2-a-l),a){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=o,t.l=h,t}getRGB(t,e=de.workingColorSpace){return de.workingToColorSpace(nn.copy(this),e),t.r=nn.r,t.g=nn.g,t.b=nn.b,t}getStyle(t=De){de.workingToColorSpace(nn.copy(this),t);let e=nn.r,n=nn.g,s=nn.b;return t!==De?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Zi),this.setHSL(Zi.h+t,Zi.s+e,Zi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Zi),t.getHSL(To);let n=ih(Zi.h,To.h,e),s=ih(Zi.s,To.s,e),r=ih(Zi.l,To.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},nn=new It;It.NAMES=Vf;var Ar=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new It(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Is=class extends Re{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Bn,this.environmentIntensity=1,this.environmentRotation=new Bn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Yn=new D,Ai=new D,hh=new D,Ri=new D,ar=new D,or=new D,Rd=new D,uh=new D,dh=new D,fh=new D,ph=new Te,mh=new Te,gh=new Te,ai=class i{constructor(t=new D,e=new D,n=new D){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Yn.subVectors(t,e),s.cross(Yn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Yn.subVectors(s,e),Ai.subVectors(n,e),hh.subVectors(t,e);let a=Yn.dot(Yn),l=Yn.dot(Ai),c=Yn.dot(hh),o=Ai.dot(Ai),h=Ai.dot(hh),u=a*o-l*l;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(o*c-l*h)*d,p=(a*h-l*c)*d;return r.set(1-f-p,p,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ri)===null?!1:Ri.x>=0&&Ri.y>=0&&Ri.x+Ri.y<=1}static getInterpolation(t,e,n,s,r,a,l,c){return this.getBarycoord(t,e,n,s,Ri)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ri.x),c.addScaledVector(a,Ri.y),c.addScaledVector(l,Ri.z),c)}static getInterpolatedAttribute(t,e,n,s,r,a){return ph.setScalar(0),mh.setScalar(0),gh.setScalar(0),ph.fromBufferAttribute(t,e),mh.fromBufferAttribute(t,n),gh.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(ph,r.x),a.addScaledVector(mh,r.y),a.addScaledVector(gh,r.z),a}static isFrontFacing(t,e,n,s){return Yn.subVectors(n,e),Ai.subVectors(t,e),Yn.cross(Ai).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Yn.subVectors(this.c,this.b),Ai.subVectors(this.a,this.b),Yn.cross(Ai).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,l;ar.subVectors(s,n),or.subVectors(r,n),uh.subVectors(t,n);let c=ar.dot(uh),o=or.dot(uh);if(c<=0&&o<=0)return e.copy(n);dh.subVectors(t,s);let h=ar.dot(dh),u=or.dot(dh);if(h>=0&&u<=h)return e.copy(s);let d=c*u-h*o;if(d<=0&&c>=0&&h<=0&&c-h>0)return a=c/(c-h),e.copy(n).addScaledVector(ar,a);fh.subVectors(t,r);let f=ar.dot(fh),p=or.dot(fh);if(p>=0&&f<=p)return e.copy(r);let v=f*o-c*p;if(v<=0&&o>=0&&p<=0)return l=o/(o-p),e.copy(n).addScaledVector(or,l);let m=h*p-f*u;if(m<=0&&u-h>=0&&f-p>=0)return Rd.subVectors(r,s),l=(u-h)/(u-h+(f-p)),e.copy(s).addScaledVector(Rd,l);let g=1/(m+v+d);return a=v*g,l=d*g,e.copy(n).addScaledVector(ar,a).addScaledVector(or,l)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Sn=class{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint($n.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint($n.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=$n.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,l=r.count;a<l;a++)t.isMesh===!0?t.getVertexPosition(a,$n):$n.fromBufferAttribute(r,a),$n.applyMatrix4(t.matrixWorld),this.expandByPoint($n);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),wo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),wo.copy(n.boundingBox)),wo.applyMatrix4(t.matrixWorld),this.union(wo)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,$n),$n.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(la),Ao.subVectors(this.max,la),lr.subVectors(t.a,la),cr.subVectors(t.b,la),hr.subVectors(t.c,la),Ki.subVectors(cr,lr),Ji.subVectors(hr,cr),Ts.subVectors(lr,hr);let e=[0,-Ki.z,Ki.y,0,-Ji.z,Ji.y,0,-Ts.z,Ts.y,Ki.z,0,-Ki.x,Ji.z,0,-Ji.x,Ts.z,0,-Ts.x,-Ki.y,Ki.x,0,-Ji.y,Ji.x,0,-Ts.y,Ts.x,0];return!_h(e,lr,cr,hr,Ao)||(e=[1,0,0,0,1,0,0,0,1],!_h(e,lr,cr,hr,Ao))?!1:(Ro.crossVectors(Ki,Ji),e=[Ro.x,Ro.y,Ro.z],_h(e,lr,cr,hr,Ao))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,$n).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize($n).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ci[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ci[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ci[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ci[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ci[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ci[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ci[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ci[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ci),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ci=[new D,new D,new D,new D,new D,new D,new D,new D],$n=new D,wo=new Sn,lr=new D,cr=new D,hr=new D,Ki=new D,Ji=new D,Ts=new D,la=new D,Ao=new D,Ro=new D,ws=new D;function _h(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ws.fromArray(i,r);let l=s.x*Math.abs(ws.x)+s.y*Math.abs(ws.y)+s.z*Math.abs(ws.z),c=t.dot(ws),o=e.dot(ws),h=n.dot(ws);if(Math.max(-Math.max(c,o,h),Math.min(c,o,h))>l)return!1}return!0}var He=new D,Co=new ht,Rm=0,Oe=class extends ci{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Rm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=hu,this.updateRanges=[],this.gpuType=Hn,this.version=0,this._normalizationScale=t!==void 0?Ic(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Co.fromBufferAttribute(this,e),Co.applyMatrix3(t),this.setXY(e,Co.x,Co.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.applyMatrix3(t),this.setXYZ(e,He.x,He.y,He.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.applyMatrix4(t),this.setXYZ(e,He.x,He.y,He.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.applyNormalMatrix(t),this.setXYZ(e,He.x,He.y,He.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.transformDirection(t),this.setXYZ(e,He.x,He.y,He.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Hf(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Gf(t,this.array)}};var Aa=class extends Oe{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Ra=class extends Oe{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Vt=class extends Oe{constructor(t,e,n){super(new Float32Array(t),e,n)}},Cm=new Sn,ca=new D,xh=new D,hi=class{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Cm.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ca.subVectors(t,this.center);let e=ca.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ca,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(xh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ca.copy(t.center).add(xh)),this.expandByPoint(ca.copy(t.center).sub(xh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Im=0,Fn=new ce,yh=new Re,ur=new D,Rn=new Sn,ha=new Sn,$e=new D,fe=class i extends ci{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Im++}),this.uuid=hs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(mm(t)?Ra:Aa)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new jt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Fn.makeRotationFromQuaternion(t),this.applyMatrix4(Fn),this}rotateX(t){return Fn.makeRotationX(t),this.applyMatrix4(Fn),this}rotateY(t){return Fn.makeRotationY(t),this.applyMatrix4(Fn),this}rotateZ(t){return Fn.makeRotationZ(t),this.applyMatrix4(Fn),this}translate(t,e,n){return Fn.makeTranslation(t,e,n),this.applyMatrix4(Fn),this}scale(t,e,n){return Fn.makeScale(t,e,n),this.applyMatrix4(Fn),this}lookAt(t){return yh.lookAt(t),yh.updateMatrix(),this.applyMatrix4(yh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ur).negate(),this.translate(ur.x,ur.y,ur.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Vt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Xt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Sn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){$t("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Rn.setFromBufferAttribute(r),this.morphTargetsRelative?($e.addVectors(this.boundingBox.min,Rn.min),this.boundingBox.expandByPoint($e),$e.addVectors(this.boundingBox.max,Rn.max),this.boundingBox.expandByPoint($e)):(this.boundingBox.expandByPoint(Rn.min),this.boundingBox.expandByPoint(Rn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&$t('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new hi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){$t("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){let n=this.boundingSphere.center;if(Rn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let l=e[r];ha.setFromBufferAttribute(l),this.morphTargetsRelative?($e.addVectors(Rn.min,ha.min),Rn.expandByPoint($e),$e.addVectors(Rn.max,ha.max),Rn.expandByPoint($e)):(Rn.expandByPoint(ha.min),Rn.expandByPoint(ha.max))}Rn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)$e.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared($e));if(e)for(let r=0,a=e.length;r<a;r++){let l=e[r],c=this.morphTargetsRelative;for(let o=0,h=l.count;o<h;o++)$e.fromBufferAttribute(l,o),c&&(ur.fromBufferAttribute(t,o),$e.add(ur)),s=Math.max(s,n.distanceToSquared($e))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&$t('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){$t("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Oe(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let l=[],c=[],o=new Uint8Array(n.count);for(let U=0;U<n.count;U++)l[U]=new D,c[U]=new D;let h=new D,u=new D,d=new D,f=new ht,p=new ht,v=new ht,m=new D,g=new D;function _(U,I,L){o[U]=o[I]=o[L]=1,h.fromBufferAttribute(n,U),u.fromBufferAttribute(n,I),d.fromBufferAttribute(n,L),f.fromBufferAttribute(r,U),p.fromBufferAttribute(r,I),v.fromBufferAttribute(r,L),u.sub(h),d.sub(h),p.sub(f),v.sub(f);let F=1/(p.x*v.y-v.x*p.y);isFinite(F)&&(m.copy(u).multiplyScalar(v.y).addScaledVector(d,-p.y).multiplyScalar(F),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-v.x).multiplyScalar(F),l[U].add(m),l[I].add(m),l[L].add(m),c[U].add(g),c[I].add(g),c[L].add(g))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let U=0,I=b.length;U<I;++U){let L=b[U],F=L.start,H=L.count;for(let P=F,G=F+H;P<G;P+=3)_(t.getX(P+0),t.getX(P+1),t.getX(P+2))}let y=new D,A=new D,w=new D,x=new D;function T(U){w.fromBufferAttribute(s,U),x.copy(w);let I=l[U];y.copy(I),y.sub(w.multiplyScalar(w.dot(I))).normalize(),A.crossVectors(x,I);let F=A.dot(c[U])<0?-1:1;a.setXYZW(U,y.x,y.y,y.z,F)}for(let U=0,I=n.count;U<I;++U)o[U]&&T(U);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Oe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new D,r=new D,a=new D,l=new D,c=new D,o=new D,h=new D,u=new D;if(t)for(let d=0,f=t.count;d<f;d+=3){let p=t.getX(d+0),v=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),l.fromBufferAttribute(n,p),c.fromBufferAttribute(n,v),o.fromBufferAttribute(n,m),l.add(h),c.add(h),o.add(h),n.setXYZ(p,l.x,l.y,l.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(m,o.x,o.y,o.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)$e.fromBufferAttribute(t,e),$e.normalize(),t.setXYZ(e,$e.x,$e.y,$e.z)}toNonIndexed(){function t(l,c){let o=l.array,h=l.itemSize,u=l.normalized,d=new o.constructor(c.length*h),f=0,p=0;for(let v=0,m=c.length;v<m;v++){l.isInterleavedBufferAttribute?f=c[v]*l.data.stride+l.offset:f=c[v]*h;for(let g=0;g<h;g++)d[p++]=o[f++]}return new Oe(d,h,u)}if(this.index===null)return Xt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let l in s){let c=s[l],o=t(c,n);e.setAttribute(l,o)}let r=this.morphAttributes;for(let l in r){let c=[],o=r[l];for(let h=0,u=o.length;h<u;h++){let d=o[h],f=t(d,n);c.push(f)}e.morphAttributes[l]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let l=0,c=a.length;l<c;l++){let o=a[l];e.addGroup(o.start,o.count,o.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let o in c)c[o]!==void 0&&(t[o]=c[o]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let o=n[c];t.data.attributes[c]=o.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let o=this.morphAttributes[c],h=[];for(let u=0,d=o.length;u<d;u++){let f=o[u];h.push(f.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let l=this.boundingSphere;return l!==null&&(t.data.boundingSphere=l.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let o in s){let h=s[o];this.setAttribute(o,h.clone(e))}let r=t.morphAttributes;for(let o in r){let h=[],u=r[o];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[o]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let o=0,h=a.length;o<h;o++){let u=a[o];this.addGroup(u.start,u.count,u.materialIndex)}let l=t.boundingBox;l!==null&&(this.boundingBox=l.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ca=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=hu,this.updateRanges=[],this.version=0,this.uuid=hs()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Cd(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Cd(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Cd(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=hs()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var fn=new D,Rr=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?Ic(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)fn.fromBufferAttribute(this,e),fn.applyMatrix4(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)fn.fromBufferAttribute(this,e),fn.applyNormalMatrix(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)fn.fromBufferAttribute(this,e),fn.transformDirection(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Ea("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Oe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Ea("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Hf(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Gf(t,this.data.array)}},vh=new D,Pm=new D,Lm=new jt,Zn=class{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=vh.subVectors(n,e).cross(Pm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(vh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Lm.getNormalMatrix(t),s=this.coplanarPoint(vh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Dm=0,Kn=class extends ci{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Dm++}),this.uuid=hs(),this.name="",this.type="Material",this.blending=zr,this.side=ls,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Xh,this.blendDst=qh,this.blendEquation=Gs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new It(0,0,0),this.blendAlpha=0,this.depthFunc=Mr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=If,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=il,this.stencilZFail=il,this.stencilZPass=il,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Xt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Xt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let l in r){let c=r[l];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new It().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Zn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ht().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ht().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Qi=class extends Kn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new It(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},dr,ua=new D,fr=new D,pr=new D,mr=new ht,da=new ht,Wf=new ce,Io=new D,fa=new D,Po=new D,Id=new ht,Mh=new ht,Pd=new ht,Ps=class extends Re{constructor(t=new Qi){if(super(),this.isSprite=!0,this.type="Sprite",dr===void 0){dr=new fe;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Ca(e,5);dr.setIndex([0,1,2,0,2,3]),dr.setAttribute("position",new Rr(n,3,0,!1)),dr.setAttribute("uv",new Rr(n,2,3,!1))}this.geometry=dr,this.material=t,this.center=new ht(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&$t('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),fr.setFromMatrixScale(this.matrixWorld),Wf.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),pr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&fr.multiplyScalar(-pr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;Lo(Io.set(-.5,-.5,0),pr,a,fr,s,r),Lo(fa.set(.5,-.5,0),pr,a,fr,s,r),Lo(Po.set(.5,.5,0),pr,a,fr,s,r),Id.set(0,0),Mh.set(1,0),Pd.set(1,1);let l=t.ray.intersectTriangle(Io,fa,Po,!1,ua);if(l===null&&(Lo(fa.set(-.5,.5,0),pr,a,fr,s,r),Mh.set(0,1),l=t.ray.intersectTriangle(Io,Po,fa,!1,ua),l===null))return;let c=t.ray.origin.distanceTo(ua);c<t.near||c>t.far||e.push({distance:c,point:ua.clone(),uv:ai.getInterpolation(ua,Io,fa,Po,Id,Mh,Pd,new ht),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e}};function Lo(i,t,e,n,s,r){mr.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(da.x=r*mr.x-s*mr.y,da.y=s*mr.x+r*mr.y):da.copy(mr),i.copy(t),i.x+=da.x,i.y+=da.y,i.applyMatrix4(Wf)}var Ii=new D,Sh=new D,Do=new D,No=new D,Cr=class{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ii)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ii.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ii.copy(this.origin).addScaledVector(this.direction,e),Ii.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Sh.copy(t).add(e).multiplyScalar(.5),Do.copy(e).sub(t).normalize(),No.copy(this.origin).sub(Sh);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Do),l=No.dot(this.direction),c=-No.dot(Do),o=No.lengthSq(),h=Math.abs(1-a*a),u,d,f,p;if(h>0)if(u=a*c-l,d=a*l-c,p=r*h,u>=0)if(d>=-p)if(d<=p){let v=1/h;u*=v,d*=v,f=u*(u+a*d+2*l)+d*(a*u+d+2*c)+o}else d=r,u=Math.max(0,-(a*d+l)),f=-u*u+d*(d+2*c)+o;else d=-r,u=Math.max(0,-(a*d+l)),f=-u*u+d*(d+2*c)+o;else d<=-p?(u=Math.max(0,-(-a*r+l)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+o):d<=p?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+o):(u=Math.max(0,-(a*r+l)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+o);else d=a>0?-r:r,u=Math.max(0,-(a*d+l)),f=-u*u+d*(d+2*c)+o;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Sh).addScaledVector(Do,d),f}intersectSphere(t,e){if(t.radius<0)return null;Ii.subVectors(t.center,this.origin);let n=Ii.dot(this.direction),s=Ii.dot(Ii)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),l=n-a,c=n+a;return c<0?null:l<0?this.at(c,e):this.at(l,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,l,c,o=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return o>=0?(n=(t.min.x-d.x)*o,s=(t.max.x-d.x)*o):(n=(t.max.x-d.x)*o,s=(t.min.x-d.x)*o),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(l=(t.min.z-d.z)*u,c=(t.max.z-d.z)*u):(l=(t.max.z-d.z)*u,c=(t.min.z-d.z)*u),n>c||l>s)||((l>n||n!==n)&&(n=l),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Ii)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,l=this.direction,c=l.x,o=l.y,h=l.z,u=t.x-a.x,d=t.y-a.y,f=t.z-a.z,p=e.x-a.x,v=e.y-a.y,m=e.z-a.z,g=n.x-a.x,_=n.y-a.y,b=n.z-a.z,y=Math.abs(c),A=Math.abs(o),w=Math.abs(h),x,T,U,I,L,F,H,P,G,X,W,ot;if(y>=A&&y>=w?(U=c,F=u,G=p,ot=g,c>=0?(x=o,T=h,I=d,L=f,H=v,P=m,X=_,W=b):(x=h,T=o,I=f,L=d,H=m,P=v,X=b,W=_)):A>=w?(U=o,F=d,G=v,ot=_,o>=0?(x=h,T=c,I=f,L=u,H=m,P=p,X=b,W=g):(x=c,T=h,I=u,L=f,H=p,P=m,X=g,W=b)):(U=h,F=f,G=m,ot=b,h>=0?(x=c,T=o,I=u,L=d,H=p,P=v,X=g,W=_):(x=o,T=c,I=d,L=u,H=v,P=p,X=_,W=g)),U===0)return null;let Z=x/U,nt=T/U,rt=1/U,Rt=I-Z*F,zt=L-nt*F,j=H-Z*G,yt=P-nt*G,wt=X-Z*ot,Ht=W-nt*ot,bt=wt*yt-Ht*j,Gt=Rt*Ht-zt*wt,Se=j*zt-yt*Rt;if(s){if(bt<0||Gt<0||Se<0)return null}else if((bt<0||Gt<0||Se<0)&&(bt>0||Gt>0||Se>0))return null;let Ut=bt+Gt+Se;if(Ut===0)return null;let ee=rt*(bt*F+Gt*G+Se*ot);return(Ut>0?ee<0:ee>0)?null:this.at(ee/Ut,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},gn=class extends Kn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new It(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bn,this.combine=Yh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Ld=new ce,As=new Cr,Uo=new hi,Dd=new D,Fo=new D,Oo=new D,Bo=new D,bh=new D,zo=new D,Nd=new D,ko=new D,Nt=class extends Re{constructor(t=new fe,e=new gn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let l=this.morphTargetInfluences;if(r&&l){zo.set(0,0,0);for(let c=0,o=r.length;c<o;c++){let h=l[c],u=r[c];h!==0&&(bh.fromBufferAttribute(u,t),a?zo.addScaledVector(bh,h):zo.addScaledVector(bh.sub(e),h))}e.add(zo)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Uo.copy(n.boundingSphere),Uo.applyMatrix4(r),As.copy(t.ray).recast(t.near),!(Uo.containsPoint(As.origin)===!1&&(As.intersectSphere(Uo,Dd)===null||As.origin.distanceToSquared(Dd)>(t.far-t.near)**2))&&(Ld.copy(r).invert(),As.copy(t.ray).applyMatrix4(Ld),!(n.boundingBox!==null&&As.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,As)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,l=r.index,c=r.attributes.position,o=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(l!==null)if(Array.isArray(a))for(let p=0,v=d.length;p<v;p++){let m=d[p],g=a[m.materialIndex],_=Math.max(m.start,f.start),b=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let y=_,A=b;y<A;y+=3){let w=l.getX(y),x=l.getX(y+1),T=l.getX(y+2);s=Ho(this,g,t,n,o,h,u,w,x,T),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let m=p,g=v;m<g;m+=3){let _=l.getX(m),b=l.getX(m+1),y=l.getX(m+2);s=Ho(this,a,t,n,o,h,u,_,b,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let p=0,v=d.length;p<v;p++){let m=d[p],g=a[m.materialIndex],_=Math.max(m.start,f.start),b=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let y=_,A=b;y<A;y+=3){let w=y,x=y+1,T=y+2;s=Ho(this,g,t,n,o,h,u,w,x,T),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),v=Math.min(c.count,f.start+f.count);for(let m=p,g=v;m<g;m+=3){let _=m,b=m+1,y=m+2;s=Ho(this,a,t,n,o,h,u,_,b,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Nm(i,t,e,n,s,r,a,l){let c;if(t.side===Ke?c=n.intersectTriangle(a,r,s,!0,l):c=n.intersectTriangle(s,r,a,t.side===ls,l),c===null)return null;ko.copy(l),ko.applyMatrix4(i.matrixWorld);let o=e.ray.origin.distanceTo(ko);return o<e.near||o>e.far?null:{distance:o,point:ko.clone(),object:i}}function Ho(i,t,e,n,s,r,a,l,c,o){i.getVertexPosition(l,Fo),i.getVertexPosition(c,Oo),i.getVertexPosition(o,Bo);let h=Nm(i,t,e,n,Fo,Oo,Bo,Nd);if(h){let u=new D;ai.getBarycoord(Nd,Fo,Oo,Bo,u),s&&(h.uv=ai.getInterpolatedAttribute(s,l,c,o,u,new ht)),r&&(h.uv1=ai.getInterpolatedAttribute(r,l,c,o,u,new ht)),a&&(h.normal=ai.getInterpolatedAttribute(a,l,c,o,u,new D),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:l,b:c,c:o,normal:new D,materialIndex:0};ai.getNormal(Fo,Oo,Bo,d.normal),h.face=d,h.barycoord=u}return h}var Ia=class extends mn{constructor(t=null,e=1,n=1,s,r,a,l,c,o=Ze,h=Ze,u,d){super(null,a,l,c,o,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ir=class extends Oe{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},gr=new ce,Ud=new ce,Go=[],Fd=new Sn,Um=new ce,pa=new Nt,ma=new hi,zn=class extends Nt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ir(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Um)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Sn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,gr),Fd.copy(t.boundingBox).applyMatrix4(gr),this.boundingBox.union(Fd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new hi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,gr),ma.copy(t.boundingSphere).applyMatrix4(gr),this.boundingSphere.union(ma)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let l=0;l<n.length;l++)n[l]=s[a+l]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(pa.geometry=this.geometry,pa.material=this.material,pa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ma.copy(this.boundingSphere),ma.applyMatrix4(n),t.ray.intersectsSphere(ma)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,gr),Ud.multiplyMatrices(n,gr),pa.matrixWorld=Ud,pa.raycast(t,Go);for(let a=0,l=Go.length;a<l;a++){let c=Go[a];c.instanceId=r,c.object=this,e.push(c)}Go.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Ir(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ia(new Float32Array(s*this.count),s,this.count,Zl,Hn));let r=this.morphTexture.source.data.data,a=0;for(let o=0;o<n.length;o++)a+=n[o];let l=this.geometry.morphTargetsRelative?1:1-a,c=s*t;return r[c]=l,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Rs=new hi,Fm=new ht(.5,.5),Vo=new D,ts=class{constructor(t=new Zn,e=new Zn,n=new Zn,s=new Zn,r=new Zn,a=new Zn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let l=this.planes;return l[0].copy(t),l[1].copy(e),l[2].copy(n),l[3].copy(s),l[4].copy(r),l[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=On,n=!1){let s=this.planes,r=t.elements,a=r[0],l=r[1],c=r[2],o=r[3],h=r[4],u=r[5],d=r[6],f=r[7],p=r[8],v=r[9],m=r[10],g=r[11],_=r[12],b=r[13],y=r[14],A=r[15];if(s[0].setComponents(o-a,f-h,g-p,A-_).normalize(),s[1].setComponents(o+a,f+h,g+p,A+_).normalize(),s[2].setComponents(o+l,f+u,g+v,A+b).normalize(),s[3].setComponents(o-l,f-u,g-v,A-b).normalize(),n)s[4].setComponents(c,d,m,y).normalize(),s[5].setComponents(o-c,f-d,g-m,A-y).normalize();else if(s[4].setComponents(o-c,f-d,g-m,A-y).normalize(),e===On)s[5].setComponents(o+c,f+d,g+m,A+y).normalize();else if(e===br)s[5].setComponents(c,d,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Rs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Rs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Rs)}intersectsSprite(t){Rs.center.set(0,0,0);let e=Fm.distanceTo(t.center);return Rs.radius=.7071067811865476+e,Rs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Rs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Vo.x=s.normal.x>0?t.max.x:t.min.x,Vo.y=s.normal.y>0?t.max.y:t.min.y,Vo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Vo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Od=new ce,xl=class i{constructor(){this.coordinateSystem=On,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Od.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ts),n[s].setFromProjectionMatrix(Od,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new ts),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Jn=class extends Kn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new It(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},yl=new D,vl=new D,Bd=new ce,ga=new Cr,Wo=new hi,Eh=new D,zd=new D,Pr=class extends Re{constructor(t=new fe,e=new Jn){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)yl.fromBufferAttribute(e,s-1),vl.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=yl.distanceTo(vl);t.setAttribute("lineDistance",new Vt(n,1))}else Xt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Wo.copy(n.boundingSphere),Wo.applyMatrix4(s),Wo.radius+=r,t.ray.intersectsSphere(Wo)===!1)return;Bd.copy(s).invert(),ga.copy(t.ray).applyMatrix4(Bd);let l=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=l*l,o=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let v=f,m=p-1;v<m;v+=o){let g=h.getX(v),_=h.getX(v+1),b=Xo(this,t,ga,c,g,_,v);b&&e.push(b)}if(this.isLineLoop){let v=h.getX(p-1),m=h.getX(f),g=Xo(this,t,ga,c,v,m,p-1);g&&e.push(g)}}else{let f=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let v=f,m=p-1;v<m;v+=o){let g=Xo(this,t,ga,c,v,v+1,v);g&&e.push(g)}if(this.isLineLoop){let v=Xo(this,t,ga,c,p-1,f,p-1);v&&e.push(v)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}};function Xo(i,t,e,n,s,r,a){let l=i.geometry.attributes.position;if(yl.fromBufferAttribute(l,s),vl.fromBufferAttribute(l,r),e.distanceSqToSegment(yl,vl,Eh,zd)>n)return;Eh.applyMatrix4(i.matrixWorld);let o=t.ray.origin.distanceTo(Eh);if(!(o<t.near||o>t.far))return{distance:o,point:zd.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var kd=new D,Hd=new D,Di=class extends Pr{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)kd.fromBufferAttribute(e,s),Hd.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+kd.distanceTo(Hd);t.setAttribute("lineDistance",new Vt(n,1))}else Xt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Ls=class extends Kn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new It(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Gd=new ce,Nh=new Cr,qo=new hi,Yo=new D,Lr=class extends Re{constructor(t=new fe,e=new Ls){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),qo.copy(n.boundingSphere),qo.applyMatrix4(s),qo.radius+=r,t.ray.intersectsSphere(qo)===!1)return;Gd.copy(s).invert(),Nh.copy(t.ray).applyMatrix4(Gd);let l=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=l*l,o=n.index,u=n.attributes.position;if(o!==null){let d=Math.max(0,a.start),f=Math.min(o.count,a.start+a.count);for(let p=d,v=f;p<v;p++){let m=o.getX(p);Yo.fromBufferAttribute(u,m),Vd(Yo,m,c,s,t,e,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let p=d,v=f;p<v;p++)Yo.fromBufferAttribute(u,p),Vd(Yo,p,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}};function Vd(i,t,e,n,s,r,a){let l=Nh.distanceSqToPoint(i);if(l<e){let c=new D;Nh.closestPointToPoint(i,c),c.applyMatrix4(n);let o=s.ray.origin.distanceTo(c);if(o<s.near||o>s.far)return;r.push({distance:o,distanceToRay:Math.sqrt(l),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Pa=class extends mn{constructor(t=[],e=Vs,n,s,r,a,l,c,o,h){super(t,e,n,s,r,a,l,c,o,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},In=class extends mn{constructor(t,e,n,s,r,a,l,c,o){super(t,e,n,s,r,a,l,c,o),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ni=class extends mn{constructor(t,e,n=jn,s,r,a,l=Ze,c=Ze,o,h=Li,u=1){if(h!==Li&&h!==Oi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,s,r,a,l,c,h,n,o),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Tr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},La=class extends Ni{constructor(t,e=jn,n=Vs,s,r,a=Ze,l=Ze,c,o=Li){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,l,c,o),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Da=class extends mn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Pn=class i extends fe{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let l=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],o=[],h=[],u=[],d=0,f=0;p("z","y","x",-1,-1,n,e,t,a,r,0),p("z","y","x",1,-1,n,e,-t,a,r,1),p("x","z","y",1,1,t,n,e,s,a,2),p("x","z","y",1,-1,t,n,-e,s,a,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Vt(o,3)),this.setAttribute("normal",new Vt(h,3)),this.setAttribute("uv",new Vt(u,2));function p(v,m,g,_,b,y,A,w,x,T,U){let I=y/x,L=A/T,F=y/2,H=A/2,P=w/2,G=x+1,X=T+1,W=0,ot=0,Z=new D;for(let nt=0;nt<X;nt++){let rt=nt*L-H;for(let Rt=0;Rt<G;Rt++){let zt=Rt*I-F;Z[v]=zt*_,Z[m]=rt*b,Z[g]=P,o.push(Z.x,Z.y,Z.z),Z[v]=0,Z[m]=0,Z[g]=w>0?1:-1,h.push(Z.x,Z.y,Z.z),u.push(Rt/x),u.push(1-nt/T),W+=1}}for(let nt=0;nt<T;nt++)for(let rt=0;rt<x;rt++){let Rt=d+rt+G*nt,zt=d+rt+G*(nt+1),j=d+(rt+1)+G*(nt+1),yt=d+(rt+1)+G*nt;c.push(Rt,zt,yt),c.push(zt,j,yt),ot+=6}l.addGroup(f,ot,U),f+=ot,d+=W}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Ds=class i extends fe{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],l=[],c=[],o=[],h=e/2,u=Math.PI/2*t,d=e,f=2*u+d,p=n*2+r,v=s+1,m=new D,g=new D;for(let _=0;_<=p;_++){let b=0,y=0,A=0,w=0;if(_<=n){let U=_/n,I=U*Math.PI/2;y=-h-t*Math.cos(I),A=t*Math.sin(I),w=-t*Math.cos(I),b=U*u}else if(_<=n+r){let U=(_-n)/r;y=-h+U*e,A=t,w=0,b=u+U*d}else{let U=(_-n-r)/n,I=U*Math.PI/2;y=h+t*Math.sin(I),A=t*Math.cos(I),w=t*Math.sin(I),b=u+d+U*u}let x=Math.max(0,Math.min(1,b/f)),T=0;_===0?T=.5/s:_===p&&(T=-.5/s);for(let U=0;U<=s;U++){let I=U/s,L=I*Math.PI*2,F=Math.sin(L),H=Math.cos(L);g.x=-A*H,g.y=y,g.z=A*F,l.push(g.x,g.y,g.z),m.set(-A*H,w,A*F),m.normalize(),c.push(m.x,m.y,m.z),o.push(I+T,x)}if(_>0){let U=(_-1)*v;for(let I=0;I<s;I++){let L=U+I,F=U+I+1,H=_*v+I,P=_*v+I+1;a.push(L,F,H),a.push(F,P,H)}}}this.setIndex(a),this.setAttribute("position",new Vt(l,3)),this.setAttribute("normal",new Vt(c,3)),this.setAttribute("uv",new Vt(o,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},es=class i extends fe{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],l=[],c=[],o=new D,h=new ht;a.push(0,0,0),l.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=n+u/e*s;o.x=t*Math.cos(f),o.y=t*Math.sin(f),a.push(o.x,o.y,o.z),l.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Vt(a,3)),this.setAttribute("normal",new Vt(l,3)),this.setAttribute("uv",new Vt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},we=class i extends fe{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,l=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:l,thetaLength:c};let o=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],p=0,v=[],m=n/2,g=0;_(),a===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new Vt(u,3)),this.setAttribute("normal",new Vt(d,3)),this.setAttribute("uv",new Vt(f,2));function _(){let y=new D,A=new D,w=0,x=(e-t)/n;for(let T=0;T<=r;T++){let U=[],I=T/r,L=I*(e-t)+t;for(let F=0;F<=s;F++){let H=F/s,P=H*c+l,G=Math.sin(P),X=Math.cos(P);A.x=L*G,A.y=-I*n+m,A.z=L*X,u.push(A.x,A.y,A.z),y.set(G,x,X).normalize(),d.push(y.x,y.y,y.z),f.push(H,1-I),U.push(p++)}v.push(U)}for(let T=0;T<s;T++)for(let U=0;U<r;U++){let I=v[U][T],L=v[U+1][T],F=v[U+1][T+1],H=v[U][T+1];(t>0||U!==0)&&(h.push(I,L,H),w+=3),(e>0||U!==r-1)&&(h.push(L,F,H),w+=3)}o.addGroup(g,w,0),g+=w}function b(y){let A=p,w=new ht,x=new D,T=0,U=y===!0?t:e,I=y===!0?1:-1;for(let F=1;F<=s;F++)u.push(0,m*I,0),d.push(0,I,0),f.push(.5,.5),p++;let L=p;for(let F=0;F<=s;F++){let P=F/s*c+l,G=Math.cos(P),X=Math.sin(P);x.x=U*X,x.y=m*I,x.z=U*G,u.push(x.x,x.y,x.z),d.push(0,I,0),w.x=G*.5+.5,w.y=X*.5*I+.5,f.push(w.x,w.y),p++}for(let F=0;F<s;F++){let H=A+F,P=L+F;y===!0?h.push(P,P+1,H):h.push(P+1,P,H),T+=3}o.addGroup(g,T,y===!0?1:2),g+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ui=class i extends we{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,l=Math.PI*2){super(0,t,e,n,s,r,a,l),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:l}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Dr=class i extends fe{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];l(s),o(n),h(),this.setAttribute("position",new Vt(r,3)),this.setAttribute("normal",new Vt(r.slice(),3)),this.setAttribute("uv",new Vt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function l(_){let b=new D,y=new D,A=new D;for(let w=0;w<e.length;w+=3)f(e[w+0],b),f(e[w+1],y),f(e[w+2],A),c(b,y,A,_)}function c(_,b,y,A){let w=A+1,x=[];for(let T=0;T<=w;T++){x[T]=[];let U=_.clone().lerp(y,T/w),I=b.clone().lerp(y,T/w),L=w-T;for(let F=0;F<=L;F++)F===0&&T===w?x[T][F]=U:x[T][F]=U.clone().lerp(I,F/L)}for(let T=0;T<w;T++)for(let U=0;U<2*(w-T)-1;U++){let I=Math.floor(U/2);U%2===0?(d(x[T][I+1]),d(x[T+1][I]),d(x[T][I])):(d(x[T][I+1]),d(x[T+1][I+1]),d(x[T+1][I]))}}function o(_){let b=new D;for(let y=0;y<r.length;y+=3)b.x=r[y+0],b.y=r[y+1],b.z=r[y+2],b.normalize().multiplyScalar(_),r[y+0]=b.x,r[y+1]=b.y,r[y+2]=b.z}function h(){let _=new D;for(let b=0;b<r.length;b+=3){_.x=r[b+0],_.y=r[b+1],_.z=r[b+2];let y=m(_)/2/Math.PI+.5,A=g(_)/Math.PI+.5;a.push(y,1-A)}p(),u()}function u(){for(let _=0;_<a.length;_+=6){let b=a[_+0],y=a[_+2],A=a[_+4],w=Math.max(b,y,A),x=Math.min(b,y,A);w>.9&&x<.1&&(b<.2&&(a[_+0]+=1),y<.2&&(a[_+2]+=1),A<.2&&(a[_+4]+=1))}}function d(_){r.push(_.x,_.y,_.z)}function f(_,b){let y=_*3;b.x=t[y+0],b.y=t[y+1],b.z=t[y+2]}function p(){let _=new D,b=new D,y=new D,A=new D,w=new ht,x=new ht,T=new ht;for(let U=0,I=0;U<r.length;U+=9,I+=6){_.set(r[U+0],r[U+1],r[U+2]),b.set(r[U+3],r[U+4],r[U+5]),y.set(r[U+6],r[U+7],r[U+8]),w.set(a[I+0],a[I+1]),x.set(a[I+2],a[I+3]),T.set(a[I+4],a[I+5]),A.copy(_).add(b).add(y).divideScalar(3);let L=m(A);v(w,I+0,_,L),v(x,I+2,b,L),v(T,I+4,y,L)}}function v(_,b,y,A){A<0&&_.x===1&&(a[b]=_.x-1),y.x===0&&y.z===0&&(a[b]=A/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function g(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}},Na=class i extends Dr{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},$o=new D,Zo=new D,Th=new D,Ko=new ai,Ua=class extends fe{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let s=Math.pow(10,4),r=Math.cos(sl*e),a=t.getIndex(),l=t.getAttribute("position"),c=a?a.count:l.count,o=[0,0,0],h=["a","b","c"],u=new Array(3),d=new Map,f=[];for(let p=0;p<c;p+=3){a?(o[0]=a.getX(p),o[1]=a.getX(p+1),o[2]=a.getX(p+2)):(o[0]=p,o[1]=p+1,o[2]=p+2);let{a:v,b:m,c:g}=Ko;if(v.fromBufferAttribute(l,o[0]),m.fromBufferAttribute(l,o[1]),g.fromBufferAttribute(l,o[2]),Ko.getNormal(Th),u[0]=`${Math.round(v.x*s)},${Math.round(v.y*s)},${Math.round(v.z*s)}`,u[1]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,u[2]=`${Math.round(g.x*s)},${Math.round(g.y*s)},${Math.round(g.z*s)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let _=0;_<3;_++){let b=(_+1)%3,y=u[_],A=u[b],w=Ko[h[_]],x=Ko[h[b]],T=`${y}_${A}`,U=`${A}_${y}`,I=d.get(U);I?(Th.dot(I.normal)<=r&&(f.push(w.x,w.y,w.z),f.push(x.x,x.y,x.z)),d.set(U,null)):d.has(T)||d.set(T,{index0:o[_],index1:o[b],normal:Th.clone()})}}for(let p of d.values())if(p){let{index0:v,index1:m}=p;$o.fromBufferAttribute(l,v),Zo.fromBufferAttribute(l,m),f.push($o.x,$o.y,$o.z),f.push(Zo.x,Zo.y,Zo.z)}this.setAttribute("position",new Vt(f,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}},Ln=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Xt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let l=0,c=r-1,o;for(;l<=c;)if(s=Math.floor(l+(c-l)/2),o=n[s]-a,o<0)l=s+1;else if(o>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(a-h)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),l=this.getPoint(r),c=e||(a.isVector2?new ht:new D);return c.copy(l).sub(a).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new D,s=[],r=[],a=[],l=new D,c=new ce;for(let f=0;f<=t;f++){let p=f/t;s[f]=this.getTangentAt(p,new D)}r[0]=new D,a[0]=new D;let o=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=o&&(o=h,n.set(1,0,0)),u<=o&&(o=u,n.set(0,1,0)),d<=o&&n.set(0,0,1),l.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],l),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),l.crossVectors(s[f-1],s[f]),l.length()>Number.EPSILON){l.normalize();let p=Math.acos(oe(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(l,p))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(oe(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(l.crossVectors(r[0],r[t]))>0&&(f=-f);for(let p=1;p<=t;p++)r[p].applyMatrix4(c.makeRotationAxis(s[p],f*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Nr=class extends Ln{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,l=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=l,this.aRotation=c}getPoint(t,e=new ht){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let l=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(l),o=this.aY+this.yRadius*Math.sin(l);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,f=o-this.aY;c=d*h-f*u+this.aX,o=d*u+f*h+this.aY}return n.set(c,o)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Ml=class extends Nr{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function du(){let i=0,t=0,e=0,n=0;function s(r,a,l,c){i=r,t=l,e=-3*r+3*a-2*l-c,n=2*r-2*a+l+c}return{initCatmullRom:function(r,a,l,c,o){s(a,l,o*(l-r),o*(c-a))},initNonuniformCatmullRom:function(r,a,l,c,o,h,u){let d=(a-r)/o-(l-r)/(o+h)+(l-a)/h,f=(l-a)/h-(c-a)/(h+u)+(c-l)/u;d*=h,f*=h,s(a,l,d,f)},calc:function(r){let a=r*r,l=a*r;return i+t*r+e*a+n*l}}}var Wd=new D,Xd=new D,wh=new du,Ah=new du,Rh=new du,ns=class extends Ln{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new D){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,l=Math.floor(a),c=a-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/r)+1)*r:c===0&&l===r-1&&(l=r-2,c=1);let o,h;this.closed||l>0?o=s[(l-1)%r]:(Xd.subVectors(s[0],s[1]).add(s[0]),o=Xd);let u=s[l%r],d=s[(l+1)%r];if(this.closed||l+2<r?h=s[(l+2)%r]:(Wd.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Wd),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(o.distanceToSquared(u),f),v=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);v<1e-4&&(v=1),p<1e-4&&(p=v),m<1e-4&&(m=v),wh.initNonuniformCatmullRom(o.x,u.x,d.x,h.x,p,v,m),Ah.initNonuniformCatmullRom(o.y,u.y,d.y,h.y,p,v,m),Rh.initNonuniformCatmullRom(o.z,u.z,d.z,h.z,p,v,m)}else this.curveType==="catmullrom"&&(wh.initCatmullRom(o.x,u.x,d.x,h.x,this.tension),Ah.initCatmullRom(o.y,u.y,d.y,h.y,this.tension),Rh.initCatmullRom(o.z,u.z,d.z,h.z,this.tension));return n.set(wh.calc(c),Ah.calc(c),Rh.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new D().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function qd(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,l=i*i,c=i*l;return(2*e-2*n+r+a)*c+(-3*e+3*n-2*r-a)*l+r*i+e}function Om(i,t){let e=1-i;return e*e*t}function Bm(i,t){return 2*(1-i)*i*t}function zm(i,t){return i*i*t}function xa(i,t,e,n){return Om(i,t)+Bm(i,e)+zm(i,n)}function km(i,t){let e=1-i;return e*e*e*t}function Hm(i,t){let e=1-i;return 3*e*e*i*t}function Gm(i,t){return 3*(1-i)*i*i*t}function Vm(i,t){return i*i*i*t}function ya(i,t,e,n,s){return km(i,t)+Hm(i,e)+Gm(i,n)+Vm(i,s)}var Fa=class extends Ln{constructor(t=new ht,e=new ht,n=new ht,s=new ht){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ht){let n=e,s=this.v0,r=this.v1,a=this.v2,l=this.v3;return n.set(ya(t,s.x,r.x,a.x,l.x),ya(t,s.y,r.y,a.y,l.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Sl=class extends Ln{constructor(t=new D,e=new D,n=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new D){let n=e,s=this.v0,r=this.v1,a=this.v2,l=this.v3;return n.set(ya(t,s.x,r.x,a.x,l.x),ya(t,s.y,r.y,a.y,l.y),ya(t,s.z,r.z,a.z,l.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Oa=class extends Ln{constructor(t=new ht,e=new ht){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ht){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ht){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},bl=class extends Ln{constructor(t=new D,e=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new D){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new D){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ba=class extends Ln{constructor(t=new ht,e=new ht,n=new ht){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ht){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(xa(t,s.x,r.x,a.x),xa(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},za=class extends Ln{constructor(t=new D,e=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new D){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(xa(t,s.x,r.x,a.x),xa(t,s.y,r.y,a.y),xa(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ka=class extends Ln{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ht){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),l=r-a,c=s[a===0?a:a-1],o=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(qd(l,c.x,o.x,h.x,u.x),qd(l,c.y,o.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new ht().fromArray(s))}return this}},El=Object.freeze({__proto__:null,ArcCurve:Ml,CatmullRomCurve3:ns,CubicBezierCurve:Fa,CubicBezierCurve3:Sl,EllipseCurve:Nr,LineCurve:Oa,LineCurve3:bl,QuadraticBezierCurve:Ba,QuadraticBezierCurve3:za,SplineCurve:ka}),Tl=class extends Ln{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new El[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,l=this.curves[r],c=l.getLength(),o=c===0?0:1-a/c;return l.getPointAt(o,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],l=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,c=a.getPoints(l);for(let o=0;o<c.length;o++){let h=c[o];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new El[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Ha=class extends Tl{constructor(t){super(),this.type="Path",this.currentPoint=new ht,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Oa(this.currentPoint.clone(),new ht(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Ba(this.currentPoint.clone(),new ht(t,e),new ht(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let l=new Fa(this.currentPoint.clone(),new ht(t,e),new ht(n,s),new ht(r,a));return this.curves.push(l),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new ka(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let l=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+l,e+c,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,l,c){let o=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+o,e+h,n,s,r,a,l,c),this}absellipse(t,e,n,s,r,a,l,c){let o=new Nr(t,e,n,s,r,a,l,c);if(this.curves.length>0){let u=o.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(o);let h=o.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},kn=class extends Ha{constructor(t){super(t),this.uuid=hs(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Ha().fromJSON(s))}return this}};function Wm(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Xf(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let l,c,o;if(n&&(r=Zm(i,t,r,e)),i.length>80*e){l=i[0],c=i[1];let h=l,u=c;for(let d=e;d<s;d+=e){let f=i[d],p=i[d+1];f<l&&(l=f),p<c&&(c=p),f>h&&(h=f),p>u&&(u=p)}o=Math.max(h-l,u-c),o=o!==0?32767/o:0}return Ga(r,a,e,l,c,o,0),a}function Xf(i,t,e,n,s){let r;if(s===ag(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=Yd(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=Yd(a/n|0,i[a],i[a+1],r);return r&&Ur(r,r.next)&&(Wa(r),r=r.next),r}function Ns(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Ur(e,e.next)||Ne(e.prev,e,e.next)===0)){if(Wa(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Ga(i,t,e,n,s,r,a){if(!i)return;!a&&r&&tg(i,n,s,r);let l=i;for(;i.prev!==i.next;){let c=i.prev,o=i.next;if(r?qm(i,n,s,r):Xm(i)){t.push(c.i,i.i,o.i),Wa(i),i=o.next,l=o.next;continue}if(i=o,i===l){a?a===1?(i=Ym(Ns(i),t),Ga(i,t,e,n,s,r,2)):a===2&&$m(i,t,e,n,s,r):Ga(Ns(i),t,e,n,s,r,1);break}}}function Xm(i){let t=i.prev,e=i,n=i.next;if(Ne(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,l=t.y,c=e.y,o=n.y,h=Math.min(s,r,a),u=Math.min(l,c,o),d=Math.max(s,r,a),f=Math.max(l,c,o),p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=d&&p.y>=u&&p.y<=f&&_a(s,l,r,c,a,o,p.x,p.y)&&Ne(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function qm(i,t,e,n){let s=i.prev,r=i,a=i.next;if(Ne(s,r,a)>=0)return!1;let l=s.x,c=r.x,o=a.x,h=s.y,u=r.y,d=a.y,f=Math.min(l,c,o),p=Math.min(h,u,d),v=Math.max(l,c,o),m=Math.max(h,u,d),g=Uh(f,p,t,e,n),_=Uh(v,m,t,e,n),b=i.prevZ,y=i.nextZ;for(;b&&b.z>=g&&y&&y.z<=_;){if(b.x>=f&&b.x<=v&&b.y>=p&&b.y<=m&&b!==s&&b!==a&&_a(l,h,c,u,o,d,b.x,b.y)&&Ne(b.prev,b,b.next)>=0||(b=b.prevZ,y.x>=f&&y.x<=v&&y.y>=p&&y.y<=m&&y!==s&&y!==a&&_a(l,h,c,u,o,d,y.x,y.y)&&Ne(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;b&&b.z>=g;){if(b.x>=f&&b.x<=v&&b.y>=p&&b.y<=m&&b!==s&&b!==a&&_a(l,h,c,u,o,d,b.x,b.y)&&Ne(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;y&&y.z<=_;){if(y.x>=f&&y.x<=v&&y.y>=p&&y.y<=m&&y!==s&&y!==a&&_a(l,h,c,u,o,d,y.x,y.y)&&Ne(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Ym(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Ur(n,s)&&Yf(n,e,e.next,s)&&Va(n,s)&&Va(s,n)&&(t.push(n.i,e.i,s.i),Wa(e),Wa(e.next),e=i=s),e=e.next}while(e!==i);return Ns(e)}function $m(i,t,e,n,s,r){let a=i;do{let l=a.next.next;for(;l!==a.prev;){if(a.i!==l.i&&ig(a,l)){let c=$f(a,l);a=Ns(a,a.next),c=Ns(c,c.next),Ga(a,t,e,n,s,r,0),Ga(c,t,e,n,s,r,0);return}l=l.next}a=a.next}while(a!==i)}function Zm(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let l=t[r]*n,c=r<a-1?t[r+1]*n:i.length,o=Xf(i,l,c,n,!1);o===o.next&&(o.steiner=!0),s.push(ng(o))}s.sort(Km);for(let r=0;r<s.length;r++)e=Jm(s[r],e);return e}function Km(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Jm(i,t){let e=jm(i,t);if(!e)return t;let n=$f(e,i);return Ns(n,n.next),Ns(e,e.next)}function jm(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(Ur(i,e))return e;do{if(Ur(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,a=e.x<e.next.x?e:e.next,u===n))return a}e=e.next}while(e!==t);if(!a)return null;let l=a,c=a.x,o=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=c&&n!==e.x&&qf(s<o?n:r,s,c,o,s<o?r:n,s,e.x,e.y)){let u=Math.abs(s-e.y)/(n-e.x);Va(e,i)&&(u<h||u===h&&(e.x>a.x||e.x===a.x&&Qm(a,e)))&&(a=e,h=u)}e=e.next}while(e!==l);return a}function Qm(i,t){return Ne(i.prev,i,t.prev)<0&&Ne(t.next,i,i.next)<0}function tg(i,t,e,n){let s=i;do s.z===0&&(s.z=Uh(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,eg(s)}function eg(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,l=0;for(let o=0;o<e&&(l++,a=a.nextZ,!!a);o++);let c=e;for(;l>0||c>0&&a;)l!==0&&(c===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,l--):(s=a,a=a.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function Uh(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function ng(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function qf(i,t,e,n,s,r,a,l){return(s-a)*(t-l)>=(i-a)*(r-l)&&(i-a)*(n-l)>=(e-a)*(t-l)&&(e-a)*(r-l)>=(s-a)*(n-l)}function _a(i,t,e,n,s,r,a,l){return!(i===a&&t===l)&&qf(i,t,e,n,s,r,a,l)}function ig(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!sg(i,t)&&(Va(i,t)&&Va(t,i)&&rg(i,t)&&(Ne(i.prev,i,t.prev)||Ne(i,t.prev,t))||Ur(i,t)&&Ne(i.prev,i,i.next)>0&&Ne(t.prev,t,t.next)>0)}function Ne(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Ur(i,t){return i.x===t.x&&i.y===t.y}function Yf(i,t,e,n){let s=jo(Ne(i,t,e)),r=jo(Ne(i,t,n)),a=jo(Ne(e,n,i)),l=jo(Ne(e,n,t));return!!(s!==r&&a!==l||s===0&&Jo(i,e,t)||r===0&&Jo(i,n,t)||a===0&&Jo(e,i,n)||l===0&&Jo(e,t,n))}function Jo(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function jo(i){return i>0?1:i<0?-1:0}function sg(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Yf(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Va(i,t){return Ne(i.prev,i,i.next)<0?Ne(i,t,i.next)>=0&&Ne(i,i.prev,t)>=0:Ne(i,t,i.prev)<0||Ne(i,i.next,t)<0}function rg(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function $f(i,t){let e=Fh(i.i,i.x,i.y),n=Fh(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Yd(i,t,e,n){let s=Fh(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Wa(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Fh(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function ag(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Oh=class{static triangulate(t,e,n=2){return Wm(t,e,n)}},li=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];$d(t),Zd(n,t);let a=t.length;e.forEach($d);for(let c=0;c<e.length;c++)s.push(a),a+=e[c].length,Zd(n,e[c]);let l=Oh.triangulate(n,s);for(let c=0;c<l.length;c+=3)r.push(l.slice(c,c+3));return r}};function $d(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Zd(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Us=class i extends fe{constructor(t=new kn([new ht(.5,.5),new ht(-.5,.5),new ht(-.5,-.5),new ht(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let l=0,c=t.length;l<c;l++){let o=t[l];a(o)}this.setAttribute("position",new Vt(s,3)),this.setAttribute("uv",new Vt(r,2)),this.computeVertexNormals();function a(l){let c=[],o=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:f-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:og,b,y=!1,A,w,x,T;if(g){b=g.getSpacedPoints(h),y=!0,d=!1;let at=g.isCatmullRomCurve3?g.closed:!1;A=g.computeFrenetFrames(h,at),w=new D,x=new D,T=new D}d||(m=0,f=0,p=0,v=0);let U=l.extractPoints(o),I=U.shape,L=U.holes;if(!li.isClockWise(I)){I=I.reverse();for(let at=0,ft=L.length;at<ft;at++){let pt=L[at];li.isClockWise(pt)&&(L[at]=pt.reverse())}}function H(at){let pt=10000000000000001e-36,Ct=at[0];for(let vt=1;vt<=at.length;vt++){let Kt=vt%at.length,Ft=at[Kt],se=Ft.x-Ct.x,Qt=Ft.y-Ct.y,pe=se*se+Qt*Qt,z=Math.max(Math.abs(Ft.x),Math.abs(Ft.y),Math.abs(Ct.x),Math.abs(Ct.y)),Ce=pt*z*z;if(pe<=Ce){at.splice(Kt,1),vt--;continue}Ct=Ft}}H(I),L.forEach(H);let P=L.length,G=I;for(let at=0;at<P;at++){let ft=L[at];I=I.concat(ft)}function X(at,ft,pt){return ft||$t("ExtrudeGeometry: vec does not exist"),at.clone().addScaledVector(ft,pt)}let W=I.length;function ot(at,ft,pt){let Ct,vt,Kt,Ft=at.x-ft.x,se=at.y-ft.y,Qt=pt.x-at.x,pe=pt.y-at.y,z=Ft*Ft+se*se,Ce=Ft*pe-se*Qt;if(Math.abs(Ce)>Number.EPSILON){let re=Math.sqrt(z),ve=Math.sqrt(Qt*Qt+pe*pe),_t=ft.x-se/re,Ie=ft.y+Ft/re,kt=pt.x-pe/ve,Wt=pt.y+Qt/ve,C=((kt-_t)*pe-(Wt-Ie)*Qt)/(Ft*pe-se*Qt);Ct=_t+Ft*C-at.x,vt=Ie+se*C-at.y;let S=Ct*Ct+vt*vt;if(S<=2)return new ht(Ct,vt);Kt=Math.sqrt(S/2)}else{let re=!1;Ft>Number.EPSILON?Qt>Number.EPSILON&&(re=!0):Ft<-Number.EPSILON?Qt<-Number.EPSILON&&(re=!0):Math.sign(se)===Math.sign(pe)&&(re=!0),re?(Ct=-se,vt=Ft,Kt=Math.sqrt(z)):(Ct=Ft,vt=se,Kt=Math.sqrt(z/2))}return new ht(Ct/Kt,vt/Kt)}let Z=[];for(let at=0,ft=G.length,pt=ft-1,Ct=at+1;at<ft;at++,pt++,Ct++)pt===ft&&(pt=0),Ct===ft&&(Ct=0),Z[at]=ot(G[at],G[pt],G[Ct]);let nt=[],rt,Rt=Z.concat();for(let at=0,ft=P;at<ft;at++){let pt=L[at];rt=[];for(let Ct=0,vt=pt.length,Kt=vt-1,Ft=Ct+1;Ct<vt;Ct++,Kt++,Ft++)Kt===vt&&(Kt=0),Ft===vt&&(Ft=0),rt[Ct]=ot(pt[Ct],pt[Kt],pt[Ft]);nt.push(rt),Rt=Rt.concat(rt)}let zt;if(m===0)zt=li.triangulateShape(G,L);else{let at=[],ft=[];for(let pt=0;pt<m;pt++){let Ct=pt/m,vt=f*Math.cos(Ct*Math.PI/2),Kt=p*Math.sin(Ct*Math.PI/2)+v;for(let Ft=0,se=G.length;Ft<se;Ft++){let Qt=X(G[Ft],Z[Ft],Kt);Gt(Qt.x,Qt.y,-vt),Ct===0&&at.push(Qt)}for(let Ft=0,se=P;Ft<se;Ft++){let Qt=L[Ft];rt=nt[Ft];let pe=[];for(let z=0,Ce=Qt.length;z<Ce;z++){let re=X(Qt[z],rt[z],Kt);Gt(re.x,re.y,-vt),Ct===0&&pe.push(re)}Ct===0&&ft.push(pe)}}zt=li.triangulateShape(at,ft)}let j=zt.length,yt=p+v;for(let at=0;at<W;at++){let ft=d?X(I[at],Rt[at],yt):I[at];y?(x.copy(A.normals[0]).multiplyScalar(ft.x),w.copy(A.binormals[0]).multiplyScalar(ft.y),T.copy(b[0]).add(x).add(w),Gt(T.x,T.y,T.z)):Gt(ft.x,ft.y,0)}for(let at=1;at<=h;at++)for(let ft=0;ft<W;ft++){let pt=d?X(I[ft],Rt[ft],yt):I[ft];y?(x.copy(A.normals[at]).multiplyScalar(pt.x),w.copy(A.binormals[at]).multiplyScalar(pt.y),T.copy(b[at]).add(x).add(w),Gt(T.x,T.y,T.z)):Gt(pt.x,pt.y,u/h*at)}for(let at=m-1;at>=0;at--){let ft=at/m,pt=f*Math.cos(ft*Math.PI/2),Ct=p*Math.sin(ft*Math.PI/2)+v;for(let vt=0,Kt=G.length;vt<Kt;vt++){let Ft=X(G[vt],Z[vt],Ct);Gt(Ft.x,Ft.y,u+pt)}for(let vt=0,Kt=L.length;vt<Kt;vt++){let Ft=L[vt];rt=nt[vt];for(let se=0,Qt=Ft.length;se<Qt;se++){let pe=X(Ft[se],rt[se],Ct);y?Gt(pe.x,pe.y+b[h-1].y,b[h-1].x+pt):Gt(pe.x,pe.y,u+pt)}}}wt(),Ht();function wt(){let at=s.length/3;if(d){let ft=0,pt=W*ft;for(let Ct=0;Ct<j;Ct++){let vt=zt[Ct];Se(vt[2]+pt,vt[1]+pt,vt[0]+pt)}ft=h+m*2,pt=W*ft;for(let Ct=0;Ct<j;Ct++){let vt=zt[Ct];Se(vt[0]+pt,vt[1]+pt,vt[2]+pt)}}else{for(let ft=0;ft<j;ft++){let pt=zt[ft];Se(pt[2],pt[1],pt[0])}for(let ft=0;ft<j;ft++){let pt=zt[ft];Se(pt[0]+W*h,pt[1]+W*h,pt[2]+W*h)}}n.addGroup(at,s.length/3-at,0)}function Ht(){let at=s.length/3,ft=0;bt(G,ft),ft+=G.length;for(let pt=0,Ct=L.length;pt<Ct;pt++){let vt=L[pt];bt(vt,ft),ft+=vt.length}n.addGroup(at,s.length/3-at,1)}function bt(at,ft){let pt=at.length;for(;--pt>=0;){let Ct=pt,vt=pt-1;vt<0&&(vt=at.length-1);for(let Kt=0,Ft=h+m*2;Kt<Ft;Kt++){let se=W*Kt,Qt=W*(Kt+1),pe=ft+Ct+se,z=ft+vt+se,Ce=ft+vt+Qt,re=ft+Ct+Qt;Ut(pe,z,Ce,re)}}}function Gt(at,ft,pt){c.push(at),c.push(ft),c.push(pt)}function Se(at,ft,pt){ee(at),ee(ft),ee(pt);let Ct=s.length/3,vt=_.generateTopUV(n,s,Ct-3,Ct-2,Ct-1);ie(vt[0]),ie(vt[1]),ie(vt[2])}function Ut(at,ft,pt,Ct){ee(at),ee(ft),ee(Ct),ee(ft),ee(pt),ee(Ct);let vt=s.length/3,Kt=_.generateSideWallUV(n,s,vt-6,vt-3,vt-2,vt-1);ie(Kt[0]),ie(Kt[1]),ie(Kt[3]),ie(Kt[1]),ie(Kt[2]),ie(Kt[3])}function ee(at){s.push(c[at*3+0]),s.push(c[at*3+1]),s.push(c[at*3+2])}function ie(at){r.push(at.x),r.push(at.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return lg(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let l=e[t.shapes[r]];n.push(l)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new El[s.type]().fromJSON(s)),new i(n,t.options)}},og={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],l=t[n*3],c=t[n*3+1],o=t[s*3],h=t[s*3+1];return[new ht(r,a),new ht(l,c),new ht(o,h)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],l=t[e*3+1],c=t[e*3+2],o=t[n*3],h=t[n*3+1],u=t[n*3+2],d=t[s*3],f=t[s*3+1],p=t[s*3+2],v=t[r*3],m=t[r*3+1],g=t[r*3+2];return Math.abs(l-h)<Math.abs(a-o)?[new ht(a,1-c),new ht(o,1-u),new ht(d,1-p),new ht(v,1-g)]:[new ht(l,1-c),new ht(h,1-u),new ht(f,1-p),new ht(m,1-g)]}};function lg(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var is=class i extends Dr{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},Xa=class i extends fe{constructor(t=[new ht(0,-.5),new ht(.5,0),new ht(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=oe(s,0,Math.PI*2);let r=[],a=[],l=[],c=[],o=[],h=1/e,u=new D,d=new ht,f=new D,p=new D,v=new D,m=0,g=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:m=t[_+1].x-t[_].x,g=t[_+1].y-t[_].y,f.x=g*1,f.y=-m,f.z=g*0,v.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case t.length-1:v.normalize(),c.push(v.x,v.y,v.z);break;default:m=t[_+1].x-t[_].x,g=t[_+1].y-t[_].y,f.x=g*1,f.y=-m,f.z=g*0,p.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),c.push(f.x,f.y,f.z),v.copy(p)}for(let _=0;_<=e;_++){let b=n+_*h*s,y=Math.sin(b),A=Math.cos(b);for(let w=0;w<=t.length-1;w++){u.x=t[w].x*y,u.y=t[w].y,u.z=t[w].x*A,a.push(u.x,u.y,u.z),d.x=_/e,d.y=w/(t.length-1),l.push(d.x,d.y);let x=c[3*w+0]*y,T=c[3*w+1],U=c[3*w+0]*A;o.push(x,T,U)}}for(let _=0;_<e;_++)for(let b=0;b<t.length-1;b++){let y=b+_*t.length,A=y,w=y+t.length,x=y+t.length+1,T=y+1;r.push(A,w,T),r.push(x,T,w)}this.setIndex(r),this.setAttribute("position",new Vt(a,3)),this.setAttribute("uv",new Vt(l,2)),this.setAttribute("normal",new Vt(o,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}},qa=class i extends Dr{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},bn=class i extends fe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,l=Math.floor(n),c=Math.floor(s),o=l+1,h=c+1,u=t/l,d=e/c,f=[],p=[],v=[],m=[];for(let g=0;g<h;g++){let _=g*d-a;for(let b=0;b<o;b++){let y=b*u-r;p.push(y,-_,0),v.push(0,0,1),m.push(b/l),m.push(1-g/c)}}for(let g=0;g<c;g++)for(let _=0;_<l;_++){let b=_+o*g,y=_+o*(g+1),A=_+1+o*(g+1),w=_+1+o*g;f.push(b,y,w),f.push(y,A,w)}this.setIndex(f),this.setAttribute("position",new Vt(p,3)),this.setAttribute("normal",new Vt(v,3)),this.setAttribute("uv",new Vt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Fs=class i extends fe{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let l=[],c=[],o=[],h=[],u=t,d=(e-t)/s,f=new D,p=new ht;for(let v=0;v<=s;v++){for(let m=0;m<=n;m++){let g=r+m/n*a;f.x=u*Math.cos(g),f.y=u*Math.sin(g),c.push(f.x,f.y,f.z),o.push(0,0,1),p.x=(f.x/e+1)/2,p.y=(f.y/e+1)/2,h.push(p.x,p.y)}u+=d}for(let v=0;v<s;v++){let m=v*(n+1);for(let g=0;g<n;g++){let _=g+m,b=_,y=_+n+1,A=_+n+2,w=_+1;l.push(b,y,w),l.push(y,A,w)}}this.setIndex(l),this.setAttribute("position",new Vt(c,3)),this.setAttribute("normal",new Vt(o,3)),this.setAttribute("uv",new Vt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Os=class i extends fe{constructor(t=new kn([new ht(0,.5),new ht(-.5,-.5),new ht(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],a=[],l=0,c=0;if(Array.isArray(t)===!1)o(t);else for(let h=0;h<t.length;h++)o(t[h]),this.addGroup(l,c,h),l+=c,c=0;this.setIndex(n),this.setAttribute("position",new Vt(s,3)),this.setAttribute("normal",new Vt(r,3)),this.setAttribute("uv",new Vt(a,2));function o(h){let u=s.length/3,d=h.extractPoints(e),f=d.shape,p=d.holes;li.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,g=p.length;m<g;m++){let _=p[m];li.isClockWise(_)===!0&&(p[m]=_.reverse())}let v=li.triangulateShape(f,p);for(let m=0,g=p.length;m<g;m++){let _=p[m];f=f.concat(_)}for(let m=0,g=f.length;m<g;m++){let _=f[m];s.push(_.x,_.y,0),r.push(0,0,1),a.push(_.x,_.y)}for(let m=0,g=v.length;m<g;m++){let _=v[m],b=_[0]+u,y=_[1]+u,A=_[2]+u;n.push(b,y,A),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return cg(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let a=e[t.shapes[s]];n.push(a)}return new i(n,t.curveSegments)}};function cg(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var rn=class i extends fe{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:l},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(a+l,Math.PI),o=0,h=[],u=new D,d=new D,f=[],p=[],v=[],m=[];for(let g=0;g<=n;g++){let _=[],b=g/n,y=a+b*l,A=t*Math.cos(y),w=Math.sqrt(t*t-A*A),x=0;g===0&&a===0?x=.5/e:g===n&&c===Math.PI&&(x=-.5/e);for(let T=0;T<=e;T++){let U=T/e,I=s+U*r;u.x=-w*Math.cos(I),u.y=A,u.z=w*Math.sin(I),p.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),m.push(U+x,1-b),_.push(o++)}h.push(_)}for(let g=0;g<n;g++)for(let _=0;_<e;_++){let b=h[g][_+1],y=h[g][_],A=h[g+1][_],w=h[g+1][_+1];(g!==0||a>0)&&f.push(b,y,w),(g!==n-1||c<Math.PI)&&f.push(y,A,w)}this.setIndex(f),this.setAttribute("position",new Vt(p,3)),this.setAttribute("normal",new Vt(v,3)),this.setAttribute("uv",new Vt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ui=class i extends fe{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,l=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:l},n=Math.floor(n),s=Math.floor(s);let c=[],o=[],h=[],u=[],d=new D,f=new D,p=new D;for(let v=0;v<=n;v++){let m=a+v/n*l;for(let g=0;g<=s;g++){let _=g/s*r;f.x=(t+e*Math.cos(m))*Math.cos(_),f.y=(t+e*Math.cos(m))*Math.sin(_),f.z=e*Math.sin(m),o.push(f.x,f.y,f.z),d.x=t*Math.cos(_),d.y=t*Math.sin(_),p.subVectors(f,d).normalize(),h.push(p.x,p.y,p.z),u.push(g/s),u.push(v/n)}}for(let v=1;v<=n;v++)for(let m=1;m<=s;m++){let g=(s+1)*v+m-1,_=(s+1)*(v-1)+m-1,b=(s+1)*(v-1)+m,y=(s+1)*v+m;c.push(g,_,y),c.push(_,b,y)}this.setIndex(c),this.setAttribute("position",new Vt(o,3)),this.setAttribute("normal",new Vt(h,3)),this.setAttribute("uv",new Vt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var Bs=class i extends fe{constructor(t=new za(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let l=new D,c=new D,o=new ht,h=new D,u=[],d=[],f=[],p=[];v(),this.setIndex(p),this.setAttribute("position",new Vt(u,3)),this.setAttribute("normal",new Vt(d,3)),this.setAttribute("uv",new Vt(f,2));function v(){for(let b=0;b<e;b++)m(b);m(r===!1?e:0),_(),g()}function m(b){h=t.getPointAt(b/e,h);let y=a.normals[b],A=a.binormals[b];for(let w=0;w<=s;w++){let x=w/s*Math.PI*2,T=Math.sin(x),U=-Math.cos(x);c.x=U*y.x+T*A.x,c.y=U*y.y+T*A.y,c.z=U*y.z+T*A.z,c.normalize(),d.push(c.x,c.y,c.z),l.x=h.x+n*c.x,l.y=h.y+n*c.y,l.z=h.z+n*c.z,u.push(l.x,l.y,l.z)}}function g(){for(let b=1;b<=e;b++)for(let y=1;y<=s;y++){let A=(s+1)*(b-1)+(y-1),w=(s+1)*b+(y-1),x=(s+1)*b+y,T=(s+1)*(b-1)+y;p.push(A,w,T),p.push(w,x,T)}}function _(){for(let b=0;b<=e;b++)for(let y=0;y<=s;y++)o.x=b/e,o.y=y/s,f.push(o.x,o.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new El[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Xs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Kd(s))s.isRenderTargetTexture?(Xt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Kd(s[0])){let r=[];for(let a=0,l=s.length;a<l;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function an(i){let t={};for(let e=0;e<i.length;e++){let n=Xs(i[e]);for(let s in n)t[s]=n[s]}return t}function Kd(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function hg(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function fu(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:de.workingColorSpace}var Zf={clone:Xs,merge:an},ug=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,dg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Dn=class extends Kn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ug,this.fragmentShader=dg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Xs(t.uniforms),this.uniformsGroups=hg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new It().setHex(s.value);break;case"v2":this.uniforms[n].value=new ht().fromArray(s.value);break;case"v3":this.uniforms[n].value=new D().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Te().fromArray(s.value);break;case"m3":this.uniforms[n].value=new jt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ce().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},wl=class extends Dn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ge=class extends Kn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new It(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new It(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Cc,this.normalScale=new ht(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Fr=class extends ge{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ht(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return oe(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new It(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new It(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new It(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return Cs('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){Cs('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var Al=class extends Kn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Rf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Rl=class extends Kn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function _r(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Qo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ss=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let l=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let l=e[1];t<l&&(n=2,r=l);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let l=n+a>>>1;t<e[l]?a=l:n=l+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Cl=class extends ss{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ph,endingEnd:Ph}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,l=s[r],c=s[a];if(l===void 0)switch(this.getSettings_().endingStart){case Lh:r=t,l=2*e-n;break;case Dh:r=s.length-2,l=e+s[r]-s[r+1];break;default:r=t,l=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Lh:a=t,c=2*n-e;break;case Dh:a=1,c=n+s[1]-s[0];break;default:a=t-1,c=e}let o=(n-e)*.5,h=this.valueSize;this._weightPrev=o/(e-l),this._weightNext=o/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,c=t*l,o=c-l,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-e)/(s-e),v=p*p,m=v*p,g=-d*m+2*d*v-d*p,_=(1+d)*m+(-1.5-2*d)*v+(-.5+d)*p+1,b=(-1-f)*m+(1.5+f)*v+.5*p,y=f*m-f*v;for(let A=0;A!==l;++A)r[A]=g*a[h+A]+_*a[o+A]+b*a[c+A]+y*a[u+A];return r}},Il=class extends ss{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,c=t*l,o=c-l,h=(n-e)/(s-e),u=1-h;for(let d=0;d!==l;++d)r[d]=a[o+d]*u+a[c+d]*h;return r}},Pl=class extends ss{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Ll=class extends ss{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,c=t*l,o=c-l,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(n-e)/(s-e),v=1-p;for(let m=0;m!==l;++m)r[m]=a[o+m]*v+a[c+m]*p;return r}let d=l*2,f=t-1;for(let p=0;p!==l;++p){let v=a[o+p],m=a[c+p],g=f*d+p*2,_=u[g],b=u[g+1],y=t*d+p*2,A=h[y],w=h[y+1],x=pg(n,e,_,A,s);r[p]=Kf(x,v,b,w,m)}return r}};function Kf(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function fg(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function pg(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let l=Kf(r,t,e,n,s)-i;if(Math.abs(l)<1e-10)break;let c=fg(r,t,e,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-l/c))}return r}var Nn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=_r(e,this.TimeBufferType),this.values=_r(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:_r(t.times,Array),values:_r(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Qo(t.settings)&&(n.settings={inTangents:_r(t.settings.inTangents,Array),outTangents:_r(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Pl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Il(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Cl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Ll(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case va:e=this.InterpolantFactoryMethodDiscrete;break;case fl:e=this.InterpolantFactoryMethodLinear;break;case nl:e=this.InterpolantFactoryMethodSmooth;break;case Ih:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Xt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return va;case this.InterpolantFactoryMethodLinear:return fl;case this.InterpolantFactoryMethodSmooth:return nl;case this.InterpolantFactoryMethodBezier:return Ih}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Qo(this.settings)&&(Jd(this.settings.inTangents,t),Jd(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Qo(this.settings)&&(jd(this.settings.inTangents,t),jd(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let l=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*l,a*l)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&($t("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&($t("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let l=0;l!==r;l++){let c=n[l];if(typeof c=="number"&&isNaN(c)){$t("KeyframeTrack: Time is not a valid number.",this,l,c),t=!1;break}if(a!==null&&a>c){$t("KeyframeTrack: Out of order keys.",this,l,c,a),t=!1;break}a=c}if(s!==void 0&&gm(s))for(let l=0,c=s.length;l!==c;++l){let o=s[l];if(isNaN(o)){$t("KeyframeTrack: Value is not a valid number.",this,l,o),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===nl,r=t.length-1,a=1;for(let l=1;l<r;++l){let c=!1,o=t[l],h=t[l+1];if(o!==h&&(l!==1||o!==t[0]))if(s)c=!0;else{let u=l*n,d=u-n,f=u+n;for(let p=0;p!==n;++p){let v=e[u+p];if(v!==e[d+p]||v!==e[f+p]){c=!0;break}}}if(c){if(l!==a){t[a]=t[l];let u=l*n,d=a*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++a}}if(r>0){t[a]=t[r];for(let l=r*n,c=a*n,o=0;o!==n;++o)e[c+o]=e[l+o];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Qo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Jd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function jd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Nn.prototype.ValueTypeName="";Nn.prototype.TimeBufferType=Float32Array;Nn.prototype.ValueBufferType=Float32Array;Nn.prototype.DefaultInterpolation=fl;var rs=class extends Nn{constructor(t,e,n){super(t,e,n)}};rs.prototype.ValueTypeName="bool";rs.prototype.ValueBufferType=Array;rs.prototype.DefaultInterpolation=va;rs.prototype.InterpolantFactoryMethodLinear=void 0;rs.prototype.InterpolantFactoryMethodSmooth=void 0;var Dl=class extends Nn{constructor(t,e,n,s){super(t,e,n,s)}};Dl.prototype.ValueTypeName="color";var Nl=class extends Nn{constructor(t,e,n,s){super(t,e,n,s)}};Nl.prototype.ValueTypeName="number";var Ul=class extends ss{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,c=(n-e)/(s-e),o=t*l;for(let h=o+l;o!==h;o+=4)Mn.slerpFlat(r,0,a,o-l,a,o,c);return r}},Ya=class extends Nn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Ul(this.times,this.values,this.getValueSize(),t)}};Ya.prototype.ValueTypeName="quaternion";Ya.prototype.InterpolantFactoryMethodSmooth=void 0;var as=class extends Nn{constructor(t,e,n){super(t,e,n)}};as.prototype.ValueTypeName="string";as.prototype.ValueBufferType=Array;as.prototype.DefaultInterpolation=va;as.prototype.InterpolantFactoryMethodLinear=void 0;as.prototype.InterpolantFactoryMethodSmooth=void 0;var Fl=class extends Nn{constructor(t,e,n,s){super(t,e,n,s)}};Fl.prototype.ValueTypeName="vector";var Ol=class{constructor(t,e,n){let s=this,r=!1,a=0,l=0,c,o=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){l++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,l),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,l),a===l&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return o.push(h,u),this},this.removeHandler=function(h){let u=o.indexOf(h);return u!==-1&&o.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=o.length;u<d;u+=2){let f=o[u],p=o[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Jf=new Ol,Bl=class{constructor(t){this.manager=t!==void 0?t:Jf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Bl.DEFAULT_MATERIAL_NAME="__DEFAULT";var $a=class extends Re{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new It(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},zs=class extends $a{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Re.DEFAULT_UP),this.updateMatrix(),this.groundColor=new It(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Ch=new ce,Qd=new D,tf=new D,zl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ht(512,512),this.mapType=En,this.map=null,this.mapPass=null,this.matrix=new ce,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ts,this._frameExtents=new ht(1,1),this._viewportCount=1,this._viewports=[new Te(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Qd.setFromMatrixPosition(t.matrixWorld),e.position.copy(Qd),tf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(tf),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Ch.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Ch,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,l=s?s.w/r.y:1,c=s?s.x/r.x:0,o=s?s.y/r.y:0;t.coordinateSystem===br||t.reversedDepth?e.set(.5*a,0,0,.5*a+c,0,.5*l,0,.5*l+o,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+c,0,.5*l,0,.5*l+o,0,0,.5,.5,0,0,0,1),e.multiply(Ch)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},tl=new D,el=new Mn,ri=new D,Za=class extends Re{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ce,this.projectionMatrix=new ce,this.projectionMatrixInverse=new ce,this.coordinateSystem=On,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(tl,el,ri),ri.x===1&&ri.y===1&&ri.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(tl,el,ri.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(tl,el,ri),ri.x===1&&ri.y===1&&ri.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(tl,el,ri.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ji=new D,ef=new ht,nf=new ht,sn=class extends Za{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=pl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(sl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return pl*2*Math.atan(Math.tan(sl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ji.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ji.x,ji.y).multiplyScalar(-t/ji.z),ji.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ji.x,ji.y).multiplyScalar(-t/ji.z)}getViewSize(t,e){return this.getViewBounds(t,ef,nf),e.subVectors(nf,ef)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(sl*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,o=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*n/o,s*=a.width/c,n*=a.height/o}let l=this.filmOffset;l!==0&&(r+=t*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var ks=class extends Za{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,l=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let o=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=o*this.view.offsetX,a=r+o*this.view.width,l-=h*this.view.offsetY,c=l-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,l,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Bh=class extends zl{constructor(){super(new ks(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},os=class extends $a{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Re.DEFAULT_UP),this.updateMatrix(),this.target=new Re,this.shadow=new Bh}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var xr=-90,yr=1,Or=class extends Re{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new sn(xr,yr,t,e);s.layers=this.layers,this.add(s);let r=new sn(xr,yr,t,e);r.layers=this.layers,this.add(r);let a=new sn(xr,yr,t,e);a.layers=this.layers,this.add(a);let l=new sn(xr,yr,t,e);l.layers=this.layers,this.add(l);let c=new sn(xr,yr,t,e);c.layers=this.layers,this.add(c);let o=new sn(xr,yr,t,e);o.layers=this.layers,this.add(o)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,l,c]=e;for(let o of e)this.remove(o);if(t===On)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===br)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let o of e)this.add(o),o.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,l,c,o,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),n.texture.mipmapsAutoUpdate=v,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},kl=class extends sn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var pu="\\[\\]\\.:\\/",mg=new RegExp("["+pu+"]","g"),mu="[^"+pu+"]",gg="[^"+pu.replace("\\.","")+"]",_g=/((?:WC+[\/:])*)/.source.replace("WC",mu),xg=/(WCOD+)?/.source.replace("WCOD",gg),yg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",mu),vg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",mu),Mg=new RegExp("^"+_g+xg+yg+vg+"$"),Sg=["material","materials","bones","map"],zh=class{constructor(t,e,n){let s=n||Ae.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ae=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(mg,"")}static parseTrackName(t){let e=Mg.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Sg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let l=r[a];if(l.name===e||l.uuid===e)return l;let c=n(l.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Xt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let o=e.objectIndex;switch(n){case"materials":if(!t.material){$t("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){$t("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){$t("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===o){o=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){$t("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){$t("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){$t("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(o!==void 0){if(t[o]===void 0){$t("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[o]}}let a=t[s];if(a===void 0){let o=e.nodeName;$t("PropertyBinding: Trying to update property for track: "+o+"."+s+" but it wasn't found.",t);return}let l=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?l=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){$t("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){$t("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ae.Composite=zh;Ae.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ae.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ae.prototype.GetterByBindingType=[Ae.prototype._getValue_direct,Ae.prototype._getValue_array,Ae.prototype._getValue_arrayElement,Ae.prototype._getValue_toArray];Ae.prototype.SetterByBindingTypeAndVersioning=[[Ae.prototype._setValue_direct,Ae.prototype._setValue_direct_setNeedsUpdate,Ae.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ae.prototype._setValue_array,Ae.prototype._setValue_array_setNeedsUpdate,Ae.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ae.prototype._setValue_arrayElement,Ae.prototype._setValue_arrayElement_setNeedsUpdate,Ae.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ae.prototype._setValue_fromArray,Ae.prototype._setValue_fromArray_setNeedsUpdate,Ae.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Qv=new Float32Array(1);var Ka=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,Xt("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=performance.now();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}};var Mu=class Mu{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};Mu.prototype.isMatrix2=!0;var kh=Mu;function gu(i,t,e,n){let s=bg(n);switch(e){case ru:return i*t;case Zl:return i*t/s.components*s.byteLength;case Kl:return i*t/s.components*s.byteLength;case cs:return i*t*2/s.components*s.byteLength;case Jl:return i*t*2/s.components*s.byteLength;case au:return i*t*3/s.components*s.byteLength;case ti:return i*t*4/s.components*s.byteLength;case jl:return i*t*4/s.components*s.byteLength;case to:case eo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case no:case io:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case tc:case nc:return Math.max(i,16)*Math.max(t,8)/4;case Ql:case ec:return Math.max(i,8)*Math.max(t,8)/2;case ic:case sc:case ac:case oc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case rc:case so:case lc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case cc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case hc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case uc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case dc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case fc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case pc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case mc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case gc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case _c:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case xc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case yc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case vc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Mc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Sc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case bc:case Ec:case Tc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case wc:case Ac:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ro:case Rc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function bg(i){switch(i){case En:case eu:return{byteLength:1,components:1};case Hr:case nu:case Qn:return{byteLength:2,components:1};case Yl:case $l:return{byteLength:2,components:4};case jn:case ql:case Hn:return{byteLength:4,components:1};case iu:case su:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Gl}}));typeof window<"u"&&(window.__THREE__?Xt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Gl);function yp(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Rg(i){let t=new WeakMap;function e(l,c){let o=l.array,h=l.usage,u=o.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,o,h),l.onUploadCallback();let f;if(o instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&o instanceof Float16Array)f=i.HALF_FLOAT;else if(o instanceof Uint16Array)l.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(o instanceof Int16Array)f=i.SHORT;else if(o instanceof Uint32Array)f=i.UNSIGNED_INT;else if(o instanceof Int32Array)f=i.INT;else if(o instanceof Int8Array)f=i.BYTE;else if(o instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(o instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+o);return{buffer:d,type:f,bytesPerElement:o.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,o){let h=c.array,u=c.updateRanges;if(i.bindBuffer(o,l),u.length===0)i.bufferSubData(o,0,h);else{u.sort((f,p)=>f.start-p.start);let d=0;for(let f=1;f<u.length;f++){let p=u[d],v=u[f];v.start<=p.start+p.count+1?p.count=Math.max(p.count,v.start+v.count-p.start):(++d,u[d]=v)}u.length=d+1;for(let f=0,p=u.length;f<p;f++){let v=u[f];i.bufferSubData(o,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function r(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let h=t.get(l);(!h||h.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let o=t.get(l);if(o===void 0)t.set(l,e(l,c));else if(o.version<l.version){if(o.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(o.buffer,l,c),o.version=l.version}}return{get:s,remove:r,update:a}}var Cg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ig=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Pg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Lg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Dg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ng=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ug=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Fg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Og=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Bg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,zg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,kg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Hg=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Gg=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Vg=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Wg=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Xg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,qg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Yg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,$g=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Zg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Kg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Jg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,jg=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Qg=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,t0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,e0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,n0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,i0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,s0="gl_FragColor = linearToOutputTexel( gl_FragColor );",r0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,a0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,o0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,l0=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,c0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,h0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,u0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,d0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,f0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,p0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,m0=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,g0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,_0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,x0=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,y0=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,v0=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,M0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,S0=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,b0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,E0=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,T0=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,w0=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,A0=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,R0=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,C0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,I0=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,P0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,L0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,D0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,N0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,U0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,F0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,O0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,B0=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,z0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,k0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,H0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,G0=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,V0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,W0=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,X0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,q0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Y0=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,$0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Z0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,K0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,J0=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,j0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Q0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,t_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,e_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,n_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,i_=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,s_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,r_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,a_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,o_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,l_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,c_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,h_=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,u_=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,d_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,f_=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,p_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,m_=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,g_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,__=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,x_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,y_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,v_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,M_=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,S_=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,b_=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,E_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,T_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,w_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,A_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,R_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,C_=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,I_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,P_=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,L_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,D_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,N_=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,U_=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,F_=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,O_=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,B_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,z_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,k_=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,H_=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,G_=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,V_=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,W_=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,X_=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,q_=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Y_=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,$_=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Z_=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,K_=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,J_=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,j_=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Q_=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,tx=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,ex=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,nx=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,ix=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sx=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,rx=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,ax=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,ox=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,ae={alphahash_fragment:Cg,alphahash_pars_fragment:Ig,alphamap_fragment:Pg,alphamap_pars_fragment:Lg,alphatest_fragment:Dg,alphatest_pars_fragment:Ng,aomap_fragment:Ug,aomap_pars_fragment:Fg,batching_pars_vertex:Og,batching_vertex:Bg,begin_vertex:zg,beginnormal_vertex:kg,bsdfs:Hg,iridescence_fragment:Gg,bumpmap_pars_fragment:Vg,clipping_planes_fragment:Wg,clipping_planes_pars_fragment:Xg,clipping_planes_pars_vertex:qg,clipping_planes_vertex:Yg,color_fragment:$g,color_pars_fragment:Zg,color_pars_vertex:Kg,color_vertex:Jg,common:jg,defaultnormal_vertex:Qg,displacementmap_pars_vertex:t0,displacementmap_vertex:e0,emissivemap_fragment:n0,emissivemap_pars_fragment:i0,colorspace_fragment:s0,colorspace_pars_fragment:r0,envmap_fragment:a0,envmap_common_pars_fragment:o0,envmap_pars_fragment:l0,envmap_pars_vertex:c0,envmap_physical_pars_fragment:v0,envmap_vertex:h0,fog_vertex:u0,fog_pars_vertex:d0,fog_fragment:f0,fog_pars_fragment:p0,gradientmap_pars_fragment:m0,lightmap_pars_fragment:g0,lights_lambert_fragment:_0,lights_lambert_pars_fragment:x0,lights_pars_begin:y0,lights_toon_fragment:M0,lights_toon_pars_fragment:S0,lights_phong_fragment:b0,lights_phong_pars_fragment:E0,lights_physical_fragment:T0,lights_physical_pars_fragment:w0,lights_fragment_begin:A0,lights_fragment_maps:R0,lights_fragment_end:C0,lightprobes_pars_fragment:I0,logdepthbuf_fragment:P0,logdepthbuf_pars_fragment:L0,logdepthbuf_pars_vertex:D0,logdepthbuf_vertex:N0,map_fragment:U0,map_pars_fragment:F0,map_particle_fragment:O0,map_particle_pars_fragment:B0,metalnessmap_fragment:z0,metalnessmap_pars_fragment:k0,morphinstance_vertex:H0,morphcolor_vertex:G0,morphnormal_vertex:V0,morphtarget_pars_vertex:W0,morphtarget_vertex:X0,normal_fragment_begin:q0,normal_fragment_maps:Y0,normal_pars_fragment:$0,normal_pars_vertex:Z0,normal_vertex:K0,normalmap_pars_fragment:J0,clearcoat_normal_fragment_begin:j0,clearcoat_normal_fragment_maps:Q0,clearcoat_pars_fragment:t_,iridescence_pars_fragment:e_,opaque_fragment:n_,packing:i_,premultiplied_alpha_fragment:s_,project_vertex:r_,dithering_fragment:a_,dithering_pars_fragment:o_,roughnessmap_fragment:l_,roughnessmap_pars_fragment:c_,shadowmap_pars_fragment:h_,shadowmap_pars_vertex:u_,shadowmap_vertex:d_,shadowmask_pars_fragment:f_,skinbase_vertex:p_,skinning_pars_vertex:m_,skinning_vertex:g_,skinnormal_vertex:__,specularmap_fragment:x_,specularmap_pars_fragment:y_,tonemapping_fragment:v_,tonemapping_pars_fragment:M_,transmission_fragment:S_,transmission_pars_fragment:b_,uv_pars_fragment:E_,uv_pars_vertex:T_,uv_vertex:w_,worldpos_vertex:A_,background_vert:R_,background_frag:C_,backgroundCube_vert:I_,backgroundCube_frag:P_,cube_vert:L_,cube_frag:D_,depth_vert:N_,depth_frag:U_,distance_vert:F_,distance_frag:O_,equirect_vert:B_,equirect_frag:z_,linedashed_vert:k_,linedashed_frag:H_,meshbasic_vert:G_,meshbasic_frag:V_,meshlambert_vert:W_,meshlambert_frag:X_,meshmatcap_vert:q_,meshmatcap_frag:Y_,meshnormal_vert:$_,meshnormal_frag:Z_,meshphong_vert:K_,meshphong_frag:J_,meshphysical_vert:j_,meshphysical_frag:Q_,meshtoon_vert:tx,meshtoon_frag:ex,points_vert:nx,points_frag:ix,shadow_vert:sx,shadow_frag:rx,sprite_vert:ax,sprite_frag:ox},Et={common:{diffuse:{value:new It(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new jt}},envmap:{envMap:{value:null},envMapRotation:{value:new jt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new jt},normalScale:{value:new ht(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new It(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new It(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0},uvTransform:{value:new jt}},sprite:{diffuse:{value:new It(16777215)},opacity:{value:1},center:{value:new ht(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}}},pi={basic:{uniforms:an([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.fog]),vertexShader:ae.meshbasic_vert,fragmentShader:ae.meshbasic_frag},lambert:{uniforms:an([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new It(0)},envMapIntensity:{value:1}}]),vertexShader:ae.meshlambert_vert,fragmentShader:ae.meshlambert_frag},phong:{uniforms:an([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new It(0)},specular:{value:new It(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ae.meshphong_vert,fragmentShader:ae.meshphong_frag},standard:{uniforms:an([Et.common,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.roughnessmap,Et.metalnessmap,Et.fog,Et.lights,{emissive:{value:new It(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ae.meshphysical_vert,fragmentShader:ae.meshphysical_frag},toon:{uniforms:an([Et.common,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.gradientmap,Et.fog,Et.lights,{emissive:{value:new It(0)}}]),vertexShader:ae.meshtoon_vert,fragmentShader:ae.meshtoon_frag},matcap:{uniforms:an([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,{matcap:{value:null}}]),vertexShader:ae.meshmatcap_vert,fragmentShader:ae.meshmatcap_frag},points:{uniforms:an([Et.points,Et.fog]),vertexShader:ae.points_vert,fragmentShader:ae.points_frag},dashed:{uniforms:an([Et.common,Et.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ae.linedashed_vert,fragmentShader:ae.linedashed_frag},depth:{uniforms:an([Et.common,Et.displacementmap]),vertexShader:ae.depth_vert,fragmentShader:ae.depth_frag},normal:{uniforms:an([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,{opacity:{value:1}}]),vertexShader:ae.meshnormal_vert,fragmentShader:ae.meshnormal_frag},sprite:{uniforms:an([Et.sprite,Et.fog]),vertexShader:ae.sprite_vert,fragmentShader:ae.sprite_frag},background:{uniforms:{uvTransform:{value:new jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ae.background_vert,fragmentShader:ae.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new jt}},vertexShader:ae.backgroundCube_vert,fragmentShader:ae.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ae.cube_vert,fragmentShader:ae.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ae.equirect_vert,fragmentShader:ae.equirect_frag},distance:{uniforms:an([Et.common,Et.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ae.distance_vert,fragmentShader:ae.distance_frag},shadow:{uniforms:an([Et.lights,Et.fog,{color:{value:new It(0)},opacity:{value:1}}]),vertexShader:ae.shadow_vert,fragmentShader:ae.shadow_frag}};pi.physical={uniforms:an([pi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new jt},clearcoatNormalScale:{value:new ht(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new jt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new jt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new jt},sheen:{value:0},sheenColor:{value:new It(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new jt},transmissionSamplerSize:{value:new ht},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new jt},attenuationDistance:{value:0},attenuationColor:{value:new It(0)},specularColor:{value:new It(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new jt},anisotropyVector:{value:new ht},anisotropyMap:{value:null},anisotropyMapTransform:{value:new jt}}]),vertexShader:ae.meshphysical_vert,fragmentShader:ae.meshphysical_frag};var Pc={r:0,b:0,g:0},lx=new ce,vp=new jt;vp.set(-1,0,0,0,1,0,0,0,1);function cx(i,t,e,n,s,r){let a=new It(0),l=s===!0?0:1,c,o,h=null,u=0,d=null;function f(_){let b=_.isScene===!0?_.background:null;if(b&&b.isTexture){let y=_.backgroundBlurriness>0;b=t.get(b,y)}return b}function p(_){let b=!1,y=f(_);y===null?m(a,l):y&&y.isColor&&(m(y,1),b=!0);let A=i.xr.getEnvironmentBlendMode();A==="additive"?e.buffers.color.setClear(0,0,0,1,r):A==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(_,b){let y=f(b);y&&y.isCubeTexture?(o===void 0&&(o=new Nt(new Pn(1,1,1),new Dn({name:"BackgroundCubeMaterial",uniforms:Xs(pi.backgroundCube.uniforms),vertexShader:pi.backgroundCube.vertexShader,fragmentShader:pi.backgroundCube.fragmentShader,side:Ke,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),o.geometry.deleteAttribute("uv"),o.onBeforeRender=function(A,w,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(o.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(o)),o.material.uniforms.envMap.value=y,o.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,o.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,o.material.uniforms.backgroundRotation.value.setFromMatrix4(lx.makeRotationFromEuler(b.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&o.material.uniforms.backgroundRotation.value.premultiply(vp),o.material.toneMapped=de.getTransfer(y.colorSpace)!==ye,(h!==y||u!==y.version||d!==i.toneMapping)&&(o.material.needsUpdate=!0,h=y,u=y.version,d=i.toneMapping),o.layers.enableAll(),_.unshift(o,o.geometry,o.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new Nt(new bn(2,2),new Dn({name:"BackgroundMaterial",uniforms:Xs(pi.background.uniforms),vertexShader:pi.background.vertexShader,fragmentShader:pi.background.fragmentShader,side:ls,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=de.getTransfer(y.colorSpace)!==ye,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||u!==y.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=y,u=y.version,d=i.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function m(_,b){_.getRGB(Pc,fu(i)),e.buffers.color.setClear(Pc.r,Pc.g,Pc.b,b,r)}function g(){o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,b=1){a.set(_),l=b,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(_){l=_,m(a,l)},render:p,addToRenderList:v,dispose:g}}function hx(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function l(L,F,H,P,G){let X=!1,W=u(L,P,H,F);r!==W&&(r=W,o(r.object)),X=f(L,P,H,G),X&&p(L,P,H,G),G!==null&&t.update(G,i.ELEMENT_ARRAY_BUFFER),(X||a)&&(a=!1,y(L,F,H,P),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))}function c(){return i.createVertexArray()}function o(L){return i.bindVertexArray(L)}function h(L){return i.deleteVertexArray(L)}function u(L,F,H,P){let G=P.wireframe===!0,X=n[F.id];X===void 0&&(X={},n[F.id]=X);let W=L.isInstancedMesh===!0?L.id:0,ot=X[W];ot===void 0&&(ot={},X[W]=ot);let Z=ot[H.id];Z===void 0&&(Z={},ot[H.id]=Z);let nt=Z[G];return nt===void 0&&(nt=d(c()),Z[G]=nt),nt}function d(L){let F=[],H=[],P=[];for(let G=0;G<e;G++)F[G]=0,H[G]=0,P[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:H,attributeDivisors:P,object:L,attributes:{},index:null}}function f(L,F,H,P){let G=r.attributes,X=F.attributes,W=0,ot=H.getAttributes();for(let Z in ot)if(ot[Z].location>=0){let rt=G[Z],Rt=X[Z];if(Rt===void 0&&(Z==="instanceMatrix"&&L.instanceMatrix&&(Rt=L.instanceMatrix),Z==="instanceColor"&&L.instanceColor&&(Rt=L.instanceColor)),rt===void 0||rt.attribute!==Rt||Rt&&rt.data!==Rt.data)return!0;W++}return r.attributesNum!==W||r.index!==P}function p(L,F,H,P){let G={},X=F.attributes,W=0,ot=H.getAttributes();for(let Z in ot)if(ot[Z].location>=0){let rt=X[Z];rt===void 0&&(Z==="instanceMatrix"&&L.instanceMatrix&&(rt=L.instanceMatrix),Z==="instanceColor"&&L.instanceColor&&(rt=L.instanceColor));let Rt={};Rt.attribute=rt,rt&&rt.data&&(Rt.data=rt.data),G[Z]=Rt,W++}r.attributes=G,r.attributesNum=W,r.index=P}function v(){let L=r.newAttributes;for(let F=0,H=L.length;F<H;F++)L[F]=0}function m(L){g(L,0)}function g(L,F){let H=r.newAttributes,P=r.enabledAttributes,G=r.attributeDivisors;H[L]=1,P[L]===0&&(i.enableVertexAttribArray(L),P[L]=1),G[L]!==F&&(i.vertexAttribDivisor(L,F),G[L]=F)}function _(){let L=r.newAttributes,F=r.enabledAttributes;for(let H=0,P=F.length;H<P;H++)F[H]!==L[H]&&(i.disableVertexAttribArray(H),F[H]=0)}function b(L,F,H,P,G,X,W){W===!0?i.vertexAttribIPointer(L,F,H,G,X):i.vertexAttribPointer(L,F,H,P,G,X)}function y(L,F,H,P){v();let G=P.attributes,X=H.getAttributes(),W=F.defaultAttributeValues;for(let ot in X){let Z=X[ot];if(Z.location>=0){let nt=G[ot];if(nt===void 0&&(ot==="instanceMatrix"&&L.instanceMatrix&&(nt=L.instanceMatrix),ot==="instanceColor"&&L.instanceColor&&(nt=L.instanceColor)),nt!==void 0){let rt=nt.normalized,Rt=nt.itemSize,zt=t.get(nt);if(zt===void 0)continue;let j=zt.buffer,yt=zt.type,wt=zt.bytesPerElement,Ht=yt===i.INT||yt===i.UNSIGNED_INT||nt.gpuType===ql;if(nt.isInterleavedBufferAttribute){let bt=nt.data,Gt=bt.isInterleavedBuffer===!0?bt.stride:bt.itemSize,Se=nt.offset;if(bt.isInstancedInterleavedBuffer||bt.isInstancedBufferAttribute){for(let Ut=0;Ut<Z.locationSize;Ut++)g(Z.location+Ut,bt.meshPerAttribute);L.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=bt.meshPerAttribute*bt.count)}else for(let Ut=0;Ut<Z.locationSize;Ut++)m(Z.location+Ut);i.bindBuffer(i.ARRAY_BUFFER,j);for(let Ut=0;Ut<Z.locationSize;Ut++)b(Z.location+Ut,Rt/Z.locationSize,yt,rt,Gt*wt,(Se+Rt/Z.locationSize*Ut)*wt,Ht)}else{if(nt.isInstancedBufferAttribute){for(let bt=0;bt<Z.locationSize;bt++)g(Z.location+bt,nt.meshPerAttribute);L.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let bt=0;bt<Z.locationSize;bt++)m(Z.location+bt);i.bindBuffer(i.ARRAY_BUFFER,j);for(let bt=0;bt<Z.locationSize;bt++)b(Z.location+bt,Rt/Z.locationSize,yt,rt,Rt*wt,Rt/Z.locationSize*bt*wt,Ht)}}else if(W!==void 0){let rt=W[ot];if(rt!==void 0)switch(rt.length){case 2:i.vertexAttrib2fv(Z.location,rt);break;case 3:i.vertexAttrib3fv(Z.location,rt);break;case 4:i.vertexAttrib4fv(Z.location,rt);break;default:i.vertexAttrib1fv(Z.location,rt)}}}}_()}function A(){U();for(let L in n){let F=n[L];for(let H in F){let P=F[H];for(let G in P){let X=P[G];for(let W in X)h(X[W].object),delete X[W];delete P[G]}}delete n[L]}}function w(L){if(n[L.id]===void 0)return;let F=n[L.id];for(let H in F){let P=F[H];for(let G in P){let X=P[G];for(let W in X)h(X[W].object),delete X[W];delete P[G]}}delete n[L.id]}function x(L){for(let F in n){let H=n[F];for(let P in H){let G=H[P];if(G[L.id]===void 0)continue;let X=G[L.id];for(let W in X)h(X[W].object),delete X[W];delete G[L.id]}}}function T(L){for(let F in n){let H=n[F],P=L.isInstancedMesh===!0?L.id:0,G=H[P];if(G!==void 0){for(let X in G){let W=G[X];for(let ot in W)h(W[ot].object),delete W[ot];delete G[X]}delete H[P],Object.keys(H).length===0&&delete n[F]}}}function U(){I(),a=!0,r!==s&&(r=s,o(r.object))}function I(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:U,resetDefaultState:I,dispose:A,releaseStatesOfGeometry:w,releaseStatesOfObject:T,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:m,disableUnusedAttributes:_}}function ux(i,t,e){let n;function s(c){n=c}function r(c,o){i.drawArrays(n,c,o),e.update(o,n,1)}function a(c,o,h){h!==0&&(i.drawArraysInstanced(n,c,o,h),e.update(o,n,h))}function l(c,o,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,o,0,h);let d=0;for(let f=0;f<h;f++)d+=o[f];e.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=l}function dx(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==ti&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(x){let T=x===Qn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==En&&x!==Hn&&!T&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=e.precision!==void 0?e.precision:"highp",h=c(o);h!==o&&(Xt("WebGLRenderer:",o,"not supported, using",h,"instead."),o=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Xt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Xt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:l,precision:o,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:_,maxVaryings:b,maxFragmentUniforms:y,maxSamples:A,samples:w}}function fx(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Zn,l=new jt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let p=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,g=i.get(u);if(!s||p===null||p.length===0||r&&!m)r?h(null):o();else{let _=r?0:n,b=_*4,y=g.clippingState||null;c.value=y,y=h(p,d,b,f);for(let A=0;A!==b;++A)y[A]=e[A];g.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function o(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,p){let v=u!==null?u.length:0,m=null;if(v!==0){if(m=c.value,p!==!0||m===null){let g=f+v*4,_=d.matrixWorldInverse;l.getNormalMatrix(_),(m===null||m.length<g)&&(m=new Float32Array(g));for(let b=0,y=f;b!==v;++b,y+=4)a.copy(u[b]).applyMatrix4(_,l),a.normal.toArray(m,y),m[y+3]=a.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}var lo=class extends Cn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Pa(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Pn(5,5,5),r=new Dn({name:"CubemapFromEquirect",uniforms:Xs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ke,blending:Hs});r.uniforms.tEquirect.value=e;let a=new Nt(s,r),l=e.minFilter;return e.minFilter===Fi&&(e.minFilter=pn),new Or(1,10,this).update(t,a),e.minFilter=l,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},jf=256,px=3,mx=20,Mp=256,Sp=16,gx=3,_x=new D,xx=new It,Dc=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Or(1,10,null),this._boxMesh=new Nt(new Pn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:l=_x}=r,c=this._renderer;this._setSize(a);let o=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=c.autoClear,d=c.autoClearColor,f=c.autoClearDepth,p=c.autoClearStencil,v=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,v===null&&(t.background=c.getClearColor(xx));let m=new Or(n,s,h);return m.position.copy(l),m.update(c,t),c.autoClear=u,c.autoClearColor=d,c.autoClearDepth=f,c.autoClearStencil=p,t.background=v,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(o,e)),this._applyPMREM(o),o}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ep(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=tp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(jf,kf(t))}_fromTexture(t,e){t.mapping===Vs||t.mapping===kr?this._setSize(t.image.length===0?jf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Qf(t,!1,!1),n=Math.log2(t)-px;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Qf(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Vs||t.mapping===kr?(this._cubemapMaterial===null&&(this._cubemapMaterial=ep()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=tp()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=yx(),this._integrationMaterial=vx());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Sp);for(let a=0;a<=n;a++){let l=i.lodToRoughness(a,n);if(a>n-gx)r.roughness.value=l,this._renderCube(t,a,this._integrationMaterial);else{let c=l>0?Math.log2(e)+.5*Math.log2(6/(Mp*Math.pow(l,4)))+.5:0;s.roughness.value=l,s.lodBias.value=c,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Mx());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function Qf(i,t,e){return new lo(i,{minFilter:Fi,generateMipmaps:t,type:Qn,colorSpace:Ma,depthBuffer:e})}function co(i,t,e){return new Dn({name:i,uniforms:t,vertexShader:ae.cube_vert,fragmentShader:e,side:Ke,blending:Hs,depthTest:!1,depthWrite:!1})}function yx(){return co("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Mp}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function vx(){return co("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Sp}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Mx(){return co("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${mx}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function tp(){return co("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function ep(){return co("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Sx(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===Vl||f===Wl)if(t.has(d)){let p=t.get(d).texture;return l(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let v=new lo(p.height);return v.fromEquirectangularTexture(i,d),t.set(d,v),d.addEventListener("dispose",o),l(v.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,p=f===Vl||f===Wl,v=f===Vs||f===kr;if(p||v){let m=e.get(d),g=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return n===null&&(n=new Dc(i)),m=p?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),m.texture;if(m!==void 0)return m.texture;{let _=d.image;return p&&_&&_.height>0||v&&_&&c(_)?(n===null&&(n=new Dc(i)),m=p?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),d.addEventListener("dispose",h),m.texture):null}}}return d}function l(d,f){return f===Vl?d.mapping=Vs:f===Wl&&(d.mapping=kr),d}function c(d){let f=0,p=6;for(let v=0;v<p;v++)d[v]!==void 0&&f++;return f===p}function o(d){let f=d.target;f.removeEventListener("dispose",o);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function bx(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Cs("WebGLRenderer: "+n+" extension not supported."),s}}}function Ex(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function l(p){c(p.target)}function c(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",l),delete s[p.id],a.unregister(p);let v=r.get(p);v&&(t.remove(v),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function o(p,v){return s[v.id]!==void 0||(v.addEventListener("dispose",l),s[v.id]=new WeakRef(v),a.register(v,v.id,v),e.memory.geometries++),v}function h(p){let v=p.attributes;for(let m in v)t.update(v[m],i.ARRAY_BUFFER)}function u(p){let v=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let _=v!==null?v.array.length:m.array.length/3-1,b=m.count>=65535?Ra:Aa,y=new b(Math.ceil(_/3)*6,1),A=y.array;if(v!==null){let x=v.array;g=v.version;for(let T=0,U=0;T<_;T+=3){let I=x[T+0],L=x[T+1],F=x[T+2];A[U++]=I,A[U++]=L,A[U++]=L,A[U++]=F,A[U++]=F,A[U++]=I}}else{g=m.version;for(let x=0,T=0;x<_;x+=3){let U=x+0,I=x+1,L=x+2;A[T++]=U,A[T++]=I,A[T++]=I,A[T++]=L,A[T++]=L,A[T++]=U}}y.version=g;let w=r.get(p);w&&t.remove(w),r.set(p,y)}function d(p){let v=r.get(p);if(v){let m=p.index;m!==null&&v.version<m.version&&u(p)}else u(p);return r.get(p)}function f(){for(let p in s){let v=s[p].deref();v!==void 0&&c(v)}}return{get:o,update:h,getWireframeAttribute:d,dispose:f}}function Tx(i,t,e){let n;function s(u){n=u}let r,a;function l(u){r=u.type,a=u.bytesPerElement}function c(u,d){i.drawElements(n,d,r,u*a),e.update(d,n,1)}function o(u,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,u*a,f),e.update(d,n,f))}function h(u,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,f);let v=0;for(let m=0;m<f;m++)v+=d[m];e.update(v,n,1)}this.setMode=s,this.setIndex=l,this.render=c,this.renderInstances=o,this.renderMultiDraw=h}function wx(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,l){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=l*(r/3);break;case i.LINES:e.lines+=l*(r/2);break;case i.LINE_STRIP:e.lines+=l*(r-1);break;case i.LINE_LOOP:e.lines+=l*r;break;case i.POINTS:e.points+=l*r;break;default:$t("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Ax(i,t,e){let n=new WeakMap,s=new Te;function r(a,l,c){let o=a.morphTargetInfluences,h=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(l);if(d===void 0||d.count!==u){let U=function(){x.dispose(),n.delete(l),l.removeEventListener("dispose",U)};d!==void 0&&d.texture.dispose();let f=l.morphAttributes.position!==void 0,p=l.morphAttributes.normal!==void 0,v=l.morphAttributes.color!==void 0,m=l.morphAttributes.position||[],g=l.morphAttributes.normal||[],_=l.morphAttributes.color||[],b=0;f===!0&&(b=1),p===!0&&(b=2),v===!0&&(b=3);let y=l.attributes.position.count*b,A=1;y>t.maxTextureSize&&(A=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let w=new Float32Array(y*A*4*u),x=new Ta(w,y,A,u);x.type=Hn,x.needsUpdate=!0;let T=b*4;for(let I=0;I<u;I++){let L=m[I],F=g[I],H=_[I],P=y*A*4*I;for(let G=0;G<L.count;G++){let X=G*T;f===!0&&(s.fromBufferAttribute(L,G),w[P+X+0]=s.x,w[P+X+1]=s.y,w[P+X+2]=s.z,w[P+X+3]=0),p===!0&&(s.fromBufferAttribute(F,G),w[P+X+4]=s.x,w[P+X+5]=s.y,w[P+X+6]=s.z,w[P+X+7]=0),v===!0&&(s.fromBufferAttribute(H,G),w[P+X+8]=s.x,w[P+X+9]=s.y,w[P+X+10]=s.z,w[P+X+11]=H.itemSize===4?s.w:1)}}d={count:u,texture:x,size:new ht(y,A)},n.set(l,d),l.addEventListener("dispose",U)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let f=0;for(let v=0;v<o.length;v++)f+=o[v];let p=l.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",p),c.getUniforms().setValue(i,"morphTargetInfluences",o)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Rx(i,t,e,n,s){let r=new WeakMap;function a(o){let h=s.render.frame,u=o.geometry,d=t.get(o,u);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),o.isInstancedMesh&&(o.hasEventListener("dispose",c)===!1&&o.addEventListener("dispose",c),r.get(o)!==h&&(e.update(o.instanceMatrix,i.ARRAY_BUFFER),o.instanceColor!==null&&e.update(o.instanceColor,i.ARRAY_BUFFER),r.set(o,h))),o.isSkinnedMesh){let f=o.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function l(){r=new WeakMap}function c(o){let h=o.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:l}}var Cx={[$h]:"LINEAR_TONE_MAPPING",[Zh]:"REINHARD_TONE_MAPPING",[Kh]:"CINEON_TONE_MAPPING",[ja]:"ACES_FILMIC_TONE_MAPPING",[jh]:"AGX_TONE_MAPPING",[Qh]:"NEUTRAL_TONE_MAPPING",[Jh]:"CUSTOM_TONE_MAPPING"};function Ix(i,t,e,n,s,r){let a=new Cn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,c=null,o=null,h=new fe;h.setAttribute("position",new Vt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Vt([0,2,0,0,2,0],2));let u=new wl({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),d=new Nt(h,u),f=new ks(-1,1,1,-1,0,1),p=null,v=null,m=!1,g,_=null,b=[],y=!1;this.setSize=function(A,w){a.setSize(A,w),l!==null&&l.setSize(A,w),c!==null&&c.setSize(A,w);for(let x=0;x<b.length;x++){let T=b[x];T.setSize&&T.setSize(A,w)}},this.setEffects=function(A){b=A,y=b.length>0&&b[0].isRenderPass===!0;let w=a.width,x=a.height;b.length>0&&l===null&&(l=new Cn(w,x,{type:Qn,depthBuffer:!1,stencilBuffer:!1}),c=new Cn(w,x,{type:Qn,depthBuffer:!1,stencilBuffer:!1}));let T=s===!0&&b.some(U=>U.needsDepthTexture===!0);T!==(a.depthTexture!==null)&&(T===!0&&o===null&&(o=new Ni(w,x),r===!0&&(o.format=Oi,o.type=Ws)),a.dispose(),a.depthTexture=T?o:null,a.resolveDepthBuffer=T,a.storeMultisampledDepthBuffer=T);for(let U=0;U<b.length;U++){let I=b[U];I.setSize&&I.setSize(w,x),T&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(o)}},this.begin=function(A,w){if(m||A.toneMapping===di&&b.length===0)return!1;if(_=w,w!==null){let x=w.width,T=w.height;(a.width!==x||a.height!==T)&&this.setSize(x,T)}return y===!1&&A.setRenderTarget(a),g=A.toneMapping,A.toneMapping=di,!0},this.hasRenderPass=function(){return y},this.end=function(A,w){A.toneMapping=g,m=!0;let x=a,T=l;for(let U=0;U<b.length;U++){let I=b[U];I.enabled!==!1&&(I.render(A,T,x,w),I.needsSwap!==!1&&(x=T,T=T===l?c:l))}if(p!==A.outputColorSpace||v!==A.toneMapping){p=A.outputColorSpace,v=A.toneMapping,u.defines={},de.getTransfer(p)===ye&&(u.defines.SRGB_TRANSFER="");let U=Cx[v];U&&(u.defines[U]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=x.texture,A.setRenderTarget(_),A.render(d,f),_=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var bp=new mn,Ep=new Ni(1,1),Tp=new La(1),wp=new Ta,Ap=new _l,Rp=new Pa,np=[],ip=[],sp=new Float32Array(16),rp=new Float32Array(9),ap=new Float32Array(4);function Wr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=np[s];if(r===void 0&&(r=new Float32Array(s),np[s]=r),t!==0){n.toArray(r,0);for(let a=1,l=0;a!==t;++a)l+=e,i[a].toArray(r,l)}return r}function Ve(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function We(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Nc(i,t){let e=ip[t];e===void 0&&(e=new Int32Array(t),ip[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Px(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Lx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;i.uniform2fv(this.addr,t),We(e,t)}}function Dx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ve(e,t))return;i.uniform3fv(this.addr,t),We(e,t)}}function Nx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;i.uniform4fv(this.addr,t),We(e,t)}}function Ux(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ve(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),We(e,t)}else{if(Ve(e,n))return;ap.set(n),i.uniformMatrix2fv(this.addr,!1,ap),We(e,n)}}function Fx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ve(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),We(e,t)}else{if(Ve(e,n))return;rp.set(n),i.uniformMatrix3fv(this.addr,!1,rp),We(e,n)}}function Ox(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ve(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),We(e,t)}else{if(Ve(e,n))return;sp.set(n),i.uniformMatrix4fv(this.addr,!1,sp),We(e,n)}}function Bx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function zx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;i.uniform2iv(this.addr,t),We(e,t)}}function kx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ve(e,t))return;i.uniform3iv(this.addr,t),We(e,t)}}function Hx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;i.uniform4iv(this.addr,t),We(e,t)}}function Gx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Vx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;i.uniform2uiv(this.addr,t),We(e,t)}}function Wx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ve(e,t))return;i.uniform3uiv(this.addr,t),We(e,t)}}function Xx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;i.uniform4uiv(this.addr,t),We(e,t)}}function Uc(i){return i.version===0&&(i.compareFunction=cu,i.needsUpdate=!0),i}function qx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Uc(Ep):r=bp,e.setTexture2D(t||r,s)}function Yx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Ap,s)}function $x(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Uc(Tp):r=Rp,e.setTextureCube(t||r,s)}function Zx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||wp,s)}function Kx(i){switch(i){case 5126:return Px;case 35664:return Lx;case 35665:return Dx;case 35666:return Nx;case 35674:return Ux;case 35675:return Fx;case 35676:return Ox;case 5124:case 35670:return Bx;case 35667:case 35671:return zx;case 35668:case 35672:return kx;case 35669:case 35673:return Hx;case 5125:return Gx;case 36294:return Vx;case 36295:return Wx;case 36296:return Xx;case 35678:case 36198:case 36298:case 36306:case 35682:return qx;case 35679:case 36299:case 36307:return Yx;case 35680:case 36300:case 36308:case 36293:return $x;case 36289:case 36303:case 36311:case 36292:return Zx}}function Jx(i,t){i.uniform1fv(this.addr,t)}function jx(i,t){let e=Wr(t,this.size,2);i.uniform2fv(this.addr,e)}function Qx(i,t){let e=Wr(t,this.size,3);i.uniform3fv(this.addr,e)}function ty(i,t){let e=Wr(t,this.size,4);i.uniform4fv(this.addr,e)}function ey(i,t){let e=Wr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function ny(i,t){let e=Wr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function iy(i,t){let e=Wr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function sy(i,t){i.uniform1iv(this.addr,t)}function ry(i,t){i.uniform2iv(this.addr,t)}function ay(i,t){i.uniform3iv(this.addr,t)}function oy(i,t){i.uniform4iv(this.addr,t)}function ly(i,t){i.uniform1uiv(this.addr,t)}function cy(i,t){i.uniform2uiv(this.addr,t)}function hy(i,t){i.uniform3uiv(this.addr,t)}function uy(i,t){i.uniform4uiv(this.addr,t)}function dy(i,t,e){let n=this.cache,s=t.length,r=Nc(e,s);Ve(n,r)||(i.uniform1iv(this.addr,r),We(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Uc(Ep):a=bp;for(let l=0;l!==s;++l)e.setTexture2D(t[l]||a,r[l])}function fy(i,t,e){let n=this.cache,s=t.length,r=Nc(e,s);Ve(n,r)||(i.uniform1iv(this.addr,r),We(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Ap,r[a])}function py(i,t,e){let n=this.cache,s=t.length,r=Nc(e,s);Ve(n,r)||(i.uniform1iv(this.addr,r),We(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Uc(Tp):a=Rp;for(let l=0;l!==s;++l)e.setTextureCube(t[l]||a,r[l])}function my(i,t,e){let n=this.cache,s=t.length,r=Nc(e,s);Ve(n,r)||(i.uniform1iv(this.addr,r),We(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||wp,r[a])}function gy(i){switch(i){case 5126:return Jx;case 35664:return jx;case 35665:return Qx;case 35666:return ty;case 35674:return ey;case 35675:return ny;case 35676:return iy;case 5124:case 35670:return sy;case 35667:case 35671:return ry;case 35668:case 35672:return ay;case 35669:case 35673:return oy;case 5125:return ly;case 36294:return cy;case 36295:return hy;case 36296:return uy;case 35678:case 36198:case 36298:case 36306:case 35682:return dy;case 35679:case 36299:case 36307:return fy;case 35680:case 36300:case 36308:case 36293:return py;case 36289:case 36303:case 36311:case 36292:return my}}var Eu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Kx(e.type)}},Tu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=gy(e.type)}},wu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let l=s[r];l.setValue(t,e[l.id],n)}}},Su=/(\w+)(\])?(\[|\.)?/g;function op(i,t){i.seq.push(t),i.map[t.id]=t}function _y(i,t,e){let n=i.name,s=n.length;for(Su.lastIndex=0;;){let r=Su.exec(n),a=Su.lastIndex,l=r[1],c=r[2]==="]",o=r[3];if(c&&(l=l|0),o===void 0||o==="["&&a+2===s){op(e,o===void 0?new Eu(l,i,t):new Tu(l,i,t));break}else{let u=e.map[l];u===void 0&&(u=new wu(l),op(e,u)),e=u}}}var Gr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let l=t.getActiveUniform(e,a),c=t.getUniformLocation(e,l.name);_y(l,c,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let l=e[r],c=n[l.id];c.needsUpdate!==!1&&l.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function lp(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var xy=37297,yy=0;function vy(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let l=a+1;n.push(`${l===t?">":" "} ${l}: ${e[a]}`)}return n.join(`
`)}var cp=new jt;function My(i){de._getMatrix(cp,de.workingColorSpace,i);let t=`mat3( ${cp.elements.map(e=>e.toFixed(4))} )`;switch(de.getTransfer(i)){case Sa:return[t,"LinearTransferOETF"];case ye:return[t,"sRGBTransferOETF"];default:return Xt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function hp(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let l=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+vy(i.getShaderSource(t),l)}else return r}function Sy(i,t){let e=My(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var by={[$h]:"Linear",[Zh]:"Reinhard",[Kh]:"Cineon",[ja]:"ACESFilmic",[jh]:"AgX",[Qh]:"Neutral",[Jh]:"Custom"};function Ey(i,t){let e=by[t];return e===void 0?(Xt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Lc=new D;function Ty(){de.getLuminanceCoefficients(Lc);let i=Lc.x.toFixed(4),t=Lc.y.toFixed(4),e=Lc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function wy(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(oo).join(`
`)}function Ay(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Ry(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,l=1;r.type===i.FLOAT_MAT2&&(l=2),r.type===i.FLOAT_MAT3&&(l=3),r.type===i.FLOAT_MAT4&&(l=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:l}}return e}function oo(i){return i!==""}function up(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function dp(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Cy=/^[ \t]*#include +<([\w\d./]+)>/gm;function Au(i){return i.replace(Cy,Iy)}function Iy(i,t){let e=ae[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Au(e)}var Py=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function fp(i){return i.replace(Py,Ly)}function Ly(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function pp(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var Dy={[Ja]:"SHADOWMAP_TYPE_PCF",[Br]:"SHADOWMAP_TYPE_VSM"};function Ny(i){return Dy[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Uy={[kr]:"ENVMAP_MODE_REFRACTION"};function Fy(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Uy[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Oy={[Yh]:"ENVMAP_BLENDING_MULTIPLY",[Tf]:"ENVMAP_BLENDING_MIX",[wf]:"ENVMAP_BLENDING_ADD"};function By(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Oy[i.combine]||"ENVMAP_BLENDING_NONE"}function zy(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,l=e.fragmentShader,c=Ny(e),o=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Fy(e),u=By(e),d=wy(e),f=Ay(r),p=s.createProgram(),v,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(oo).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(oo).join(`
`),m.length>0&&(m+=`
`)):(v=[pp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(oo).join(`
`),m=[pp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+o:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==di?"#define TONE_MAPPING":"",e.toneMapping!==di?ae.tonemapping_pars_fragment:"",e.toneMapping!==di?Ey("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ae.colorspace_pars_fragment,Sy("linearToOutputTexel",e.outputColorSpace),Ty(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(oo).join(`
`)),a=Au(a),a=up(a,e),a=dp(a,e),l=Au(l),l=up(l,e),l=dp(l,e),a=fp(a),l=fp(l),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,v=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",e.glslVersion===uu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===uu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let _=g+v+a,b=g+m+l,y=lp(s,s.VERTEX_SHADER,_),A=lp(s,s.FRAGMENT_SHADER,b);s.attachShader(p,y),s.attachShader(p,A),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function w(I){if(i.debug.checkShaderErrors){let L=s.getProgramInfoLog(p)||"",F=s.getShaderInfoLog(y)||"",H=s.getShaderInfoLog(A)||"",P=L.trim(),G=F.trim(),X=H.trim(),W=!0,ot=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(W=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,y,A);else{let Z=hp(s,y,"vertex"),nt=hp(s,A,"fragment");$t("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+P+`
`+Z+`
`+nt)}else P!==""?Xt("WebGLProgram: Program Info Log:",P):(G===""||X==="")&&(ot=!1);ot&&(I.diagnostics={runnable:W,programLog:P,vertexShader:{log:G,prefix:v},fragmentShader:{log:X,prefix:m}})}s.deleteShader(y),s.deleteShader(A),x=new Gr(s,p),T=Ry(s,p)}let x;this.getUniforms=function(){return x===void 0&&w(this),x};let T;this.getAttributes=function(){return T===void 0&&w(this),T};let U=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return U===!1&&(U=s.getProgramParameter(p,xy)),U},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=yy++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=y,this.fragmentShader=A,this}var ky=0,Ru=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Cu(t),e.set(t,n)),n}},Cu=class{constructor(t){this.id=ky++,this.code=t,this.usedTimes=0}};function Hy(i){return i===cs||i===so||i===ro}function Gy(i,t,e,n,s,r){let a=new wa,l=new Ru,c=new Set,o=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return c.add(x),x===0?"uv":`uv${x}`}function p(x,T,U,I,L,F){let H=I.fog,P=L.geometry,G=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?I.environment:null,X=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,W=t.get(x.envMap||G,X),ot=d[x.type],Z=n.precision;x.precision!==null&&(Z=n.getMaxPrecision(x.precision),Z!==x.precision&&Xt("WebGLProgram.getParameters:",x.precision,"not supported, using",Z,"instead."));let nt=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,rt=nt!==void 0?nt.length:0,Rt=0;P.morphAttributes.position!==void 0&&(Rt=1),P.morphAttributes.normal!==void 0&&(Rt=2),P.morphAttributes.color!==void 0&&(Rt=3);let zt,j,yt,wt;if(ot){let ct=pi[ot];zt=ct.vertexShader,j=ct.fragmentShader}else{zt=x.vertexShader,j=x.fragmentShader;let ct=l.getVertexShaderStage(x),Yt=l.getFragmentShaderStage(x);l.update(x,ct,Yt),yt=ct.id,wt=Yt.id}let Ht=i.getRenderTarget(),bt=i.state.buffers.depth.getReversed(),Gt=L.isInstancedMesh===!0,Se=L.isBatchedMesh===!0,Ut=!!x.map,ee=!!x.matcap,ie=!!W,at=ie&&W.isPMREMTexture===!0,ft=!!x.aoMap,pt=!!x.lightMap,Ct=!!x.bumpMap&&x.wireframe===!1,vt=!!x.normalMap,Kt=!!x.displacementMap,Ft=!!x.emissiveMap,se=!!x.metalnessMap,Qt=!!x.roughnessMap,pe=x.anisotropy>0,z=x.clearcoat>0,Ce=x.diffuseRoughness>0,re=x.dispersion>0,ve=x.retroreflectivity>0,_t=x.iridescence>0,Ie=x.sheen>0,kt=x.transmission>0,Wt=pe&&!!x.anisotropyMap,C=z&&!!x.clearcoatMap,S=z&&!!x.clearcoatNormalMap,q=z&&!!x.clearcoatRoughnessMap,ut=Ce&&!!x.diffuseRoughnessMap,st=_t&&!!x.iridescenceMap,mt=_t&&!!x.iridescenceThicknessMap,xt=Ie&&!!x.sheenColorMap,tt=Ie&&!!x.sheenRoughnessMap,et=!!x.specularMap,gt=!!x.specularColorMap,N=!!x.specularIntensityMap,M=kt&&!!x.transmissionMap,R=kt&&!!x.thicknessMap,O=!!x.gradientMap,B=!!x.alphaMap,V=x.alphaTest>0,it=!!x.alphaHash,lt=!!x.extensions,Q=di;x.toneMapped&&(Ht===null||Ht.isXRRenderTarget===!0)&&(Q=i.toneMapping);let J=at?W.isCompressedCubeTexture?W.image[0].mipmaps:W.mipmaps:null,dt={shaderID:ot,shaderType:x.type,shaderName:x.name,vertexShader:zt,fragmentShader:j,defines:x.defines,customVertexShaderID:yt,customFragmentShaderID:wt,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:Z,batching:Se,batchingColor:Se&&L._colorsTexture!==null,instancing:Gt,instancingColor:Gt&&L.instanceColor!==null,instancingMorph:Gt&&L.morphTexture!==null,outputColorSpace:Ht===null?i.outputColorSpace:Ht.isXRRenderTarget===!0?Ht.texture.colorSpace:de.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Ut,matcap:ee,envMap:ie,envMapMode:ie&&W.mapping,envMapPMREM:at,envMapMaxLod:at?J.length-1:null,envMapSize:at?J[0].width:null,aoMap:ft,lightMap:pt,bumpMap:Ct,normalMap:vt,displacementMap:Kt,emissiveMap:Ft,normalMapObjectSpace:vt&&x.normalMapType===Cf,normalMapTangentSpace:vt&&x.normalMapType===Cc,packedNormalMap:vt&&x.normalMapType===Cc&&Hy(x.normalMap.format),metalnessMap:se,roughnessMap:Qt,anisotropy:pe,anisotropyMap:Wt,clearcoat:z,clearcoatMap:C,clearcoatNormalMap:S,clearcoatRoughnessMap:q,diffuseRoughness:Ce,diffuseRoughnessMap:ut,dispersion:re,retroreflection:ve,iridescence:_t,iridescenceMap:st,iridescenceThicknessMap:mt,sheen:Ie,sheenColorMap:xt,sheenRoughnessMap:tt,specularMap:et,specularColorMap:gt,specularIntensityMap:N,transmission:kt,transmissionMap:M,thicknessMap:R,gradientMap:O,opaque:x.transparent===!1&&x.blending===zr&&x.alphaToCoverage===!1,alphaMap:B,alphaTest:V,alphaHash:it,combine:x.combine,mapUv:Ut&&f(x.map.channel),aoMapUv:ft&&f(x.aoMap.channel),lightMapUv:pt&&f(x.lightMap.channel),bumpMapUv:Ct&&f(x.bumpMap.channel),normalMapUv:vt&&f(x.normalMap.channel),displacementMapUv:Kt&&f(x.displacementMap.channel),emissiveMapUv:Ft&&f(x.emissiveMap.channel),metalnessMapUv:se&&f(x.metalnessMap.channel),roughnessMapUv:Qt&&f(x.roughnessMap.channel),anisotropyMapUv:Wt&&f(x.anisotropyMap.channel),clearcoatMapUv:C&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:S&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:q&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ut&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:st&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:mt&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:xt&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:tt&&f(x.sheenRoughnessMap.channel),specularMapUv:et&&f(x.specularMap.channel),specularColorMapUv:gt&&f(x.specularColorMap.channel),specularIntensityMapUv:N&&f(x.specularIntensityMap.channel),transmissionMapUv:M&&f(x.transmissionMap.channel),thicknessMapUv:R&&f(x.thicknessMap.channel),alphaMapUv:B&&f(x.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(vt||pe),vertexNormals:!!P.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!P.attributes.uv&&(Ut||B),fog:!!H,useFog:x.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||P.attributes.normal===void 0&&vt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:bt,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:rt,morphTextureStride:Rt,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numLightProbeGrids:F.filter(ct=>ct.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&U.length>0,shadowMapType:i.shadowMap.type,toneMapping:Q,decodeVideoTexture:Ut&&x.map.isVideoTexture===!0&&de.getTransfer(x.map.colorSpace)===ye,decodeVideoTextureEmissive:Ft&&x.emissiveMap.isVideoTexture===!0&&de.getTransfer(x.emissiveMap.colorSpace)===ye,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Ge,flipSided:x.side===Ke,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:lt&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(lt&&x.extensions.multiDraw===!0||Se)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return dt.vertexUv1s=c.has(1),dt.vertexUv2s=c.has(2),dt.vertexUv3s=c.has(3),c.clear(),dt}function v(x){let T=[];if(x.shaderID?T.push(x.shaderID):(T.push(x.customVertexShaderID),T.push(x.customFragmentShaderID)),x.defines!==void 0)for(let U in x.defines)T.push(U),T.push(x.defines[U]);return x.isRawShaderMaterial===!1&&(m(T,x),g(T,x),T.push(i.outputColorSpace)),T.push(x.customProgramCacheKey),T.join()}function m(x,T){x.push(T.precision),x.push(T.outputColorSpace),x.push(T.envMapMode),x.push(T.envMapPMREM),x.push(T.envMapMaxLod),x.push(T.envMapSize),x.push(T.mapUv),x.push(T.alphaMapUv),x.push(T.lightMapUv),x.push(T.aoMapUv),x.push(T.bumpMapUv),x.push(T.normalMapUv),x.push(T.displacementMapUv),x.push(T.emissiveMapUv),x.push(T.metalnessMapUv),x.push(T.roughnessMapUv),x.push(T.anisotropyMapUv),x.push(T.clearcoatMapUv),x.push(T.clearcoatNormalMapUv),x.push(T.clearcoatRoughnessMapUv),x.push(T.diffuseRoughnessMapUv),x.push(T.iridescenceMapUv),x.push(T.iridescenceThicknessMapUv),x.push(T.sheenColorMapUv),x.push(T.sheenRoughnessMapUv),x.push(T.specularMapUv),x.push(T.specularColorMapUv),x.push(T.specularIntensityMapUv),x.push(T.transmissionMapUv),x.push(T.thicknessMapUv),x.push(T.combine),x.push(T.fogExp2),x.push(T.sizeAttenuation),x.push(T.morphTargetsCount),x.push(T.numSunLights),x.push(T.numDirLights),x.push(T.numPointLights),x.push(T.numSpotLights),x.push(T.numSpotLightMaps),x.push(T.numHemiLights),x.push(T.numRectAreaLights),x.push(T.numSunLightShadows),x.push(T.numDirLightShadows),x.push(T.numPointLightShadows),x.push(T.numSpotLightShadows),x.push(T.numSpotLightShadowsWithMaps),x.push(T.numLightProbes),x.push(T.numLightProbeGrids),x.push(T.shadowMapType),x.push(T.toneMapping),x.push(T.numClippingPlanes),x.push(T.numClipIntersection),x.push(T.depthPacking)}function g(x,T){a.disableAll(),T.instancing&&a.enable(0),T.instancingColor&&a.enable(1),T.instancingMorph&&a.enable(2),T.matcap&&a.enable(3),T.envMap&&a.enable(4),T.normalMapObjectSpace&&a.enable(5),T.normalMapTangentSpace&&a.enable(6),T.clearcoat&&a.enable(7),T.iridescence&&a.enable(8),T.alphaTest&&a.enable(9),T.vertexColors&&a.enable(10),T.vertexAlphas&&a.enable(11),T.vertexUv1s&&a.enable(12),T.vertexUv2s&&a.enable(13),T.vertexUv3s&&a.enable(14),T.vertexTangents&&a.enable(15),T.anisotropy&&a.enable(16),T.alphaHash&&a.enable(17),T.batching&&a.enable(18),T.dispersion&&a.enable(19),T.retroreflection&&a.enable(24),T.diffuseRoughness&&a.enable(25),T.batchingColor&&a.enable(20),T.gradientMap&&a.enable(21),T.packedNormalMap&&a.enable(22),T.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reversedDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),T.numLightProbeGrids>0&&a.enable(22),T.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function _(x){let T=d[x.type],U;if(T){let I=pi[T];U=Zf.clone(I.uniforms)}else U=x.uniforms;return U}function b(x,T){let U=h.get(T);return U!==void 0?++U.usedTimes:(U=new zy(i,T,x,s),o.push(U),h.set(T,U)),U}function y(x){if(--x.usedTimes===0){let T=o.indexOf(x);o[T]=o[o.length-1],o.pop(),h.delete(x.cacheKey),x.destroy()}}function A(x){l.remove(x)}function w(){l.dispose()}return{getParameters:p,getProgramCacheKey:v,getUniforms:_,acquireProgram:b,releaseProgram:y,releaseShaderCache:A,programs:o,dispose:w}}function Vy(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let l=i.get(a);return l===void 0&&(l={},i.set(a,l)),l}function n(a){i.delete(a)}function s(a,l,c){i.get(a)[l]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Wy(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function mp(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function gp(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function l(d,f,p,v,m,g){let _=i[t];return _===void 0?(_={id:d.id,object:d,geometry:f,material:p,materialVariant:a(d),groupOrder:v,renderOrder:d.renderOrder,z:m,group:g},i[t]=_):(_.id=d.id,_.object=d,_.geometry=f,_.material=p,_.materialVariant=a(d),_.groupOrder=v,_.renderOrder=d.renderOrder,_.z=m,_.group=g),t++,_}function c(d,f,p,v,m,g,_){_.reversedDepth===!0&&(m=-m);let b=l(d,f,p,v,m,g);p.transmission>0?n.push(b):p.transparent===!0?s.push(b):e.push(b)}function o(d,f,p,v,m,g){let _=l(d,f,p,v,m,g);p.transmission>0?n.unshift(_):p.transparent===!0?s.unshift(_):e.unshift(_)}function h(d,f){e.length>1&&e.sort(d||Wy),n.length>1&&n.sort(f||mp),s.length>1&&s.sort(f||mp)}function u(){for(let d=t,f=i.length;d<f;d++){let p=i[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:c,unshift:o,finish:u,sort:h}}function Xy(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new gp,i.set(n,[a])):s>=r.length?(a=new gp,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function qy(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new D,color:new It};break;case"SpotLight":e={position:new D,direction:new D,color:new It,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new It,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new It,groundColor:new It};break;case"RectAreaLight":e={color:new It,position:new D,halfWidth:new D,halfHeight:new D};break}return i[t.id]=e,e}}}function Yy(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var $y=0;function Zy(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Ky(i){let t=new qy,e=Yy(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let o=0;o<9;o++)n.probe.push(new D);let s=new D,r=new ce,a=new ce;function l(o){let h=0,u=0,d=0;for(let F=0;F<9;F++)n.probe[F].set(0,0,0);let f=0,p=0,v=0,m=0,g=0,_=0,b=0,y=0,A=0,w=0,x=0,T=0,U=0,I=0;o.sort(Zy);for(let F=0,H=o.length;F<H;F++){let P=o[F],G=P.color,X=P.intensity,W=P.distance,ot=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===cs?ot=P.shadow.map.texture:ot=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=G.r*X,u+=G.g*X,d+=G.b*X;else if(P.isLightProbe){for(let Z=0;Z<9;Z++)n.probe[Z].addScaledVector(P.sh.coefficients[Z],X);I++}else if(P.isSunLight){let Z=t.get(P);if(Z.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let nt=P.shadow,rt=e.get(P);rt.shadowIntensity=nt.intensity,rt.shadowBias=nt.bias,rt.shadowNormalBias=nt.normalBias,rt.shadowRadius=nt.radius,rt.shadowMapSize.copy(nt.mapSize).multiply(nt.getFrameExtents()),n.sunShadow[p]=rt,n.sunShadowMap[p]=ot;let Rt=nt.getViewportCount();for(let zt=0;zt<Rt;zt++)n.sunShadowMatrix[v+zt]=nt.getMatrix(zt),n.sunShadowCascade[v+zt]=nt._cascadeData[zt];v+=Rt,p++}n.sun[f]=Z,f++}else if(P.isDirectionalLight){let Z=t.get(P);if(Z.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let nt=P.shadow,rt=e.get(P);rt.shadowIntensity=nt.intensity,rt.shadowBias=nt.bias,rt.shadowNormalBias=nt.normalBias,rt.shadowRadius=nt.radius,rt.shadowMapSize=nt.mapSize,n.directionalShadow[m]=rt,n.directionalShadowMap[m]=ot,n.directionalShadowMatrix[m]=P.shadow.matrix,A++}n.directional[m]=Z,m++}else if(P.isSpotLight){let Z=t.get(P);Z.position.setFromMatrixPosition(P.matrixWorld),Z.color.copy(G).multiplyScalar(X),Z.distance=W,Z.coneCos=Math.cos(P.angle),Z.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),Z.decay=P.decay,n.spot[_]=Z;let nt=P.shadow;if(P.map&&(n.spotLightMap[T]=P.map,T++,nt.updateMatrices(P),P.castShadow&&U++),n.spotLightMatrix[_]=nt.matrix,P.castShadow){let rt=e.get(P);rt.shadowIntensity=nt.intensity,rt.shadowBias=nt.bias,rt.shadowNormalBias=nt.normalBias,rt.shadowRadius=nt.radius,rt.shadowMapSize=nt.mapSize,n.spotShadow[_]=rt,n.spotShadowMap[_]=ot,x++}_++}else if(P.isRectAreaLight){let Z=t.get(P);Z.color.copy(G).multiplyScalar(X),Z.halfWidth.set(P.width*.5,0,0),Z.halfHeight.set(0,P.height*.5,0),n.rectArea[b]=Z,b++}else if(P.isPointLight){let Z=t.get(P);if(Z.color.copy(P.color).multiplyScalar(P.intensity),Z.distance=P.distance,Z.decay=P.decay,P.castShadow){let nt=P.shadow,rt=e.get(P);rt.shadowIntensity=nt.intensity,rt.shadowBias=nt.bias,rt.shadowNormalBias=nt.normalBias,rt.shadowRadius=nt.radius,rt.shadowMapSize=nt.mapSize,rt.shadowCameraNear=nt.camera.near,rt.shadowCameraFar=nt.camera.far,n.pointShadow[g]=rt,n.pointShadowMap[g]=ot,n.pointShadowMatrix[g]=P.shadow.matrix,w++}n.point[g]=Z,g++}else if(P.isHemisphereLight){let Z=t.get(P);Z.skyColor.copy(P.color).multiplyScalar(X),Z.groundColor.copy(P.groundColor).multiplyScalar(X),n.hemi[y]=Z,y++}}b>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Et.LTC_FLOAT_1,n.rectAreaLTC2=Et.LTC_FLOAT_2):(n.rectAreaLTC1=Et.LTC_HALF_1,n.rectAreaLTC2=Et.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let L=n.hash;(L.sunLength!==f||L.directionalLength!==m||L.pointLength!==g||L.spotLength!==_||L.rectAreaLength!==b||L.hemiLength!==y||L.numSunShadows!==p||L.numDirectionalShadows!==A||L.numPointShadows!==w||L.numSpotShadows!==x||L.numSpotMaps!==T||L.numLightProbes!==I)&&(n.sun.length=f,n.directional.length=m,n.spot.length=_,n.rectArea.length=b,n.point.length=g,n.hemi.length=y,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+T-U,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=U,n.numLightProbes=I,L.sunLength=f,L.directionalLength=m,L.pointLength=g,L.spotLength=_,L.rectAreaLength=b,L.hemiLength=y,L.numSunShadows=p,L.numDirectionalShadows=A,L.numPointShadows=w,L.numSpotShadows=x,L.numSpotMaps=T,L.numLightProbes=I,n.version=$y++)}function c(o,h){let u=0,d=0,f=0,p=0,v=0,m=0,g=h.matrixWorldInverse;for(let _=0,b=o.length;_<b;_++){let y=o[_];if(y.isSunLight){let A=n.sun[u];A.direction.setFromMatrixPosition(y.matrixWorld),A.direction.transformDirection(g),u++}else if(y.isDirectionalLight){let A=n.directional[d];A.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(g),d++}else if(y.isSpotLight){let A=n.spot[p];A.position.setFromMatrixPosition(y.matrixWorld),A.position.applyMatrix4(g),A.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(g),p++}else if(y.isRectAreaLight){let A=n.rectArea[v];A.position.setFromMatrixPosition(y.matrixWorld),A.position.applyMatrix4(g),a.identity(),r.copy(y.matrixWorld),r.premultiply(g),a.extractRotation(r),A.halfWidth.set(y.width*.5,0,0),A.halfHeight.set(0,y.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),v++}else if(y.isPointLight){let A=n.point[f];A.position.setFromMatrixPosition(y.matrixWorld),A.position.applyMatrix4(g),f++}else if(y.isHemisphereLight){let A=n.hemi[m];A.direction.setFromMatrixPosition(y.matrixWorld),A.direction.transformDirection(g),m++}}}return{setup:l,setupView:c,state:n}}function _p(i){let t=new Ky(i),e=[],n=[],s=[];function r(u){h.camera=u,e.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):e.push(u)}function l(u){n.push(u)}function c(){t.setup(e),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function o(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:o,pushLight:a,pushShadow:l}}function Jy(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),l;return a===void 0?(l=new _p(i),t.set(s,[l])):r>=a.length?(l=new _p(i),a.push(l)):l=a[r],l}function n(){t=new WeakMap}return{get:e,dispose:n}}var jy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Qy=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,tv=[new D(1,0,0),new D(-1,0,0),new D(0,1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1)],ev=[new D(0,-1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1),new D(0,-1,0),new D(0,-1,0)],xp=new ce,ao=new D,bu=new D;function nv(i,t,e){let n=new ts,s=new ht,r=new ht,a=new Te,l=new Al,c=new Rl,o={},h=e.maxTextureSize,u={[ls]:Ke,[Ke]:ls,[Ge]:Ge},d=new Dn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ht},radius:{value:4}},vertexShader:jy,fragmentShader:Qy}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new fe;p.setAttribute("position",new Oe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Nt(p,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ja;let g=this.type;this.render=function(w,x,T){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;this.type===af&&(Xt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ja);let U=i.getRenderTarget(),I=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),F=i.state;F.setBlending(Hs),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let H=g!==this.type;H&&x.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(G=>G.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,G=w.length;P<G;P++){let X=w[P],W=X.shadow;if(W===void 0){Xt("WebGLShadowMap:",X,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);let ot=W.getFrameExtents();s.multiply(ot),r.copy(W.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ot.x),s.x=r.x*ot.x,W.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ot.y),s.y=r.y*ot.y,W.mapSize.y=r.y));let Z=i.state.buffers.depth.getReversed();if(W.camera._reversedDepth=Z,W.map===null||H===!0){if(W.map!==null&&(W.map.depthTexture!==null&&(W.map.depthTexture.dispose(),W.map.depthTexture=null),W.map.dispose()),this.type===Br){if(X.isPointLight){Xt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}W.map=new Cn(s.x,s.y,{format:cs,type:Qn,minFilter:pn,magFilter:pn,generateMipmaps:!1}),W.map.texture.name=X.name+".shadowMap",W.map.depthTexture=new Ni(s.x,s.y,Hn),W.map.depthTexture.name=X.name+".shadowMapDepth",W.map.depthTexture.format=Li,W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=Ze,W.map.depthTexture.magFilter=Ze}else X.isPointLight?(W.map=new lo(s.x),W.map.depthTexture=new La(s.x,jn)):(W.map=new Cn(s.x,s.y),W.map.depthTexture=new Ni(s.x,s.y,jn)),W.map.depthTexture.name=X.name+".shadowMap",W.map.depthTexture.format=Li,this.type===Ja?(W.map.depthTexture.compareFunction=Z?lu:ou,W.map.depthTexture.minFilter=pn,W.map.depthTexture.magFilter=pn):(W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=Ze,W.map.depthTexture.magFilter=Ze);W.camera.updateProjectionMatrix()}W.map.isWebGLCubeRenderTarget!==!0&&(W.map.width!==s.x||W.map.height!==s.y)&&W.map.setSize(s.x,s.y);let nt=W.map.isWebGLCubeRenderTarget?6:W.getViewportCount();X.isPointLight!==!0&&W.updateMatrices(X,T);let rt=W.camera.layers.mask&4294967294?W.camera.layers:T.layers;for(let Rt=0;Rt<nt;Rt++){let zt=W.getCamera(Rt);if(X.isPointLight){let j=W.camera,yt=W.matrix,wt=X.distance||j.far;wt!==j.far&&(j.far=wt,j.updateProjectionMatrix()),ao.setFromMatrixPosition(X.matrixWorld),j.position.copy(ao),bu.copy(j.position),bu.add(tv[Rt]),j.up.copy(ev[Rt]),j.lookAt(bu),j.updateMatrixWorld(),yt.makeTranslation(-ao.x,-ao.y,-ao.z),xp.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),W._frustum.setFromProjectionMatrix(xp,j.coordinateSystem,j.reversedDepth)}if(W.map.isWebGLCubeRenderTarget)i.setRenderTarget(W.map,Rt),i.clear();else{Rt===0&&(i.setRenderTarget(W.map),i.clear());let j=W.getViewport(Rt);a.set(r.x*j.x,r.y*j.y,r.x*j.z,r.y*j.w),F.viewport(a)}n=W.getFrustum(Rt),y(x,T,zt,X,rt,this.type)}W.isPointLightShadow!==!0&&this.type===Br&&_(W,T),W.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(U,I,L)};function _(w,x){let T=t.update(v);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null?w.mapPass=new Cn(s.x,s.y,{format:cs,type:Qn}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),d.uniforms.shadow_pass.value=w.map.depthTexture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(x,null,T,d,v,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(x,null,T,f,v,null)}function b(w,x,T,U){let I=null,L=T.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(L!==void 0)I=L;else if(I=T.isPointLight===!0?c:l,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let F=I.uuid,H=x.uuid,P=o[F];P===void 0&&(P={},o[F]=P);let G=P[H];G===void 0&&(G=I.clone(),P[H]=G,x.addEventListener("dispose",A)),I=G}if(I.visible=x.visible,I.wireframe=x.wireframe,U===Br?I.side=x.shadowSide!==null?x.shadowSide:x.side:I.side=x.shadowSide!==null?x.shadowSide:u[x.side],I.alphaMap=x.alphaMap,I.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,I.map=x.map,I.clipShadows=x.clipShadows,I.clippingPlanes=x.clippingPlanes,I.clipIntersection=x.clipIntersection,I.displacementMap=x.displacementMap,I.displacementScale=x.displacementScale,I.displacementBias=x.displacementBias,I.wireframeLinewidth=x.wireframeLinewidth,I.linewidth=x.linewidth,T.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let F=i.properties.get(I);F.light=T}return I}function y(w,x,T,U,I,L){if(w.visible===!1)return;if(w.layers.test(I)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&L===Br)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,w.matrixWorld);let P=t.update(w),G=w.material;if(Array.isArray(G)){let X=P.groups;for(let W=0,ot=X.length;W<ot;W++){let Z=X[W],nt=G[Z.materialIndex];if(nt&&nt.visible){let rt=b(w,nt,U,L);w.onBeforeShadow(i,w,x,T,P,rt,Z),i.renderBufferDirect(T,null,P,rt,w,Z),w.onAfterShadow(i,w,x,T,P,rt,Z)}}}else if(G.visible){let X=b(w,G,U,L);w.onBeforeShadow(i,w,x,T,P,X,null),i.renderBufferDirect(T,null,P,X,w,null),w.onAfterShadow(i,w,x,T,P,X,null)}}let H=w.children;for(let P=0,G=H.length;P<G;P++)y(H[P],x,T,U,I,L)}function A(w){w.target.removeEventListener("dispose",A);for(let T in o){let U=o[T],I=w.target.uuid;I in U&&(U[I].dispose(),delete U[I])}}}function iv(i,t){function e(){let N=!1,M=new Te,R=null,O=new Te(0,0,0,0);return{setMask:function(B){R!==B&&!N&&(i.colorMask(B,B,B,B),R=B)},setLocked:function(B){N=B},setClear:function(B,V,it,lt,Q){Q===!0&&(B*=lt,V*=lt,it*=lt),M.set(B,V,it,lt),O.equals(M)===!1&&(i.clearColor(B,V,it,lt),O.copy(M))},reset:function(){N=!1,R=null,O.set(-1,0,0,0)}}}function n(){let N=!1,M=!1,R=null,O=null,B=null;return{setReversed:function(V){if(M!==V){let it=t.get("EXT_clip_control");V?it.clipControlEXT(it.LOWER_LEFT_EXT,it.ZERO_TO_ONE_EXT):it.clipControlEXT(it.LOWER_LEFT_EXT,it.NEGATIVE_ONE_TO_ONE_EXT),M=V;let lt=B;B=null,this.setClear(lt)}},getReversed:function(){return M},setTest:function(V){V?bt(i.DEPTH_TEST):Gt(i.DEPTH_TEST)},setMask:function(V){R!==V&&!N&&(i.depthMask(V),R=V)},setFunc:function(V){if(M&&(V=zf[V]),O!==V){switch(V){case rl:i.depthFunc(i.NEVER);break;case al:i.depthFunc(i.ALWAYS);break;case ol:i.depthFunc(i.LESS);break;case Mr:i.depthFunc(i.LEQUAL);break;case ll:i.depthFunc(i.EQUAL);break;case cl:i.depthFunc(i.GEQUAL);break;case hl:i.depthFunc(i.GREATER);break;case ul:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}O=V}},setLocked:function(V){N=V},setClear:function(V){B!==V&&(B=V,M&&(V=1-V),i.clearDepth(V))},reset:function(){N=!1,R=null,O=null,B=null,M=!1}}}function s(){let N=!1,M=null,R=null,O=null,B=null,V=null,it=null,lt=null,Q=null;return{setTest:function(J){N||(J?bt(i.STENCIL_TEST):Gt(i.STENCIL_TEST))},setMask:function(J){M!==J&&!N&&(i.stencilMask(J),M=J)},setFunc:function(J,dt,ct){(R!==J||O!==dt||B!==ct)&&(i.stencilFunc(J,dt,ct),R=J,O=dt,B=ct)},setOp:function(J,dt,ct){(V!==J||it!==dt||lt!==ct)&&(i.stencilOp(J,dt,ct),V=J,it=dt,lt=ct)},setLocked:function(J){N=J},setClear:function(J){Q!==J&&(i.clearStencil(J),Q=J)},reset:function(){N=!1,M=null,R=null,O=null,B=null,V=null,it=null,lt=null,Q=null}}}let r=new e,a=new n,l=new s,c={},o=new WeakMap,h={},u={},d={},f=new WeakMap,p=[],v=null,m=!1,g=null,_=null,b=null,y=null,A=null,w=null,x=null,T=new It(0,0,0),U=0,I=!1,L=null,F=null,H=null,P=null,G=null,X=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,ot=0,Z=i.getParameter(i.VERSION);Z.indexOf("WebGL")!==-1?(ot=parseFloat(/^WebGL (\d)/.exec(Z)[1]),W=ot>=1):Z.indexOf("OpenGL ES")!==-1&&(ot=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),W=ot>=2);let nt=null,rt={},Rt=i.getParameter(i.SCISSOR_BOX),zt=i.getParameter(i.VIEWPORT),j=new Te().fromArray(Rt),yt=new Te().fromArray(zt);function wt(N,M,R,O){let B=new Uint8Array(4),V=i.createTexture();i.bindTexture(N,V),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let it=0;it<R;it++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(M,0,i.RGBA,1,1,O,0,i.RGBA,i.UNSIGNED_BYTE,B):i.texImage2D(M+it,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,B);return V}let Ht={};Ht[i.TEXTURE_2D]=wt(i.TEXTURE_2D,i.TEXTURE_2D,1),Ht[i.TEXTURE_CUBE_MAP]=wt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ht[i.TEXTURE_2D_ARRAY]=wt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ht[i.TEXTURE_3D]=wt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),l.setClear(0),bt(i.DEPTH_TEST),a.setFunc(Mr),Ct(!1),vt(Hh),bt(i.CULL_FACE),ft(Hs);function bt(N){h[N]!==!0&&(i.enable(N),h[N]=!0)}function Gt(N){h[N]!==!1&&(i.disable(N),h[N]=!1)}function Se(N,M){return d[N]!==M?(i.bindFramebuffer(N,M),d[N]=M,N===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=M),N===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=M),!0):!1}function Ut(N,M){let R=p,O=!1;if(N){R=f.get(M),R===void 0&&(R=[],f.set(M,R));let B=N.textures;if(R.length!==B.length||R[0]!==i.COLOR_ATTACHMENT0){for(let V=0,it=B.length;V<it;V++)R[V]=i.COLOR_ATTACHMENT0+V;R.length=B.length,O=!0}}else R[0]!==i.BACK&&(R[0]=i.BACK,O=!0);O&&i.drawBuffers(R)}function ee(N){return v!==N?(i.useProgram(N),v=N,!0):!1}let ie={[Gs]:i.FUNC_ADD,[lf]:i.FUNC_SUBTRACT,[cf]:i.FUNC_REVERSE_SUBTRACT};ie[hf]=i.MIN,ie[uf]=i.MAX;let at={[df]:i.ZERO,[ff]:i.ONE,[pf]:i.SRC_COLOR,[Xh]:i.SRC_ALPHA,[vf]:i.SRC_ALPHA_SATURATE,[xf]:i.DST_COLOR,[gf]:i.DST_ALPHA,[mf]:i.ONE_MINUS_SRC_COLOR,[qh]:i.ONE_MINUS_SRC_ALPHA,[yf]:i.ONE_MINUS_DST_COLOR,[_f]:i.ONE_MINUS_DST_ALPHA,[Mf]:i.CONSTANT_COLOR,[Sf]:i.ONE_MINUS_CONSTANT_COLOR,[bf]:i.CONSTANT_ALPHA,[Ef]:i.ONE_MINUS_CONSTANT_ALPHA};function ft(N,M,R,O,B,V,it,lt,Q,J){if(N===Hs){m===!0&&(Gt(i.BLEND),m=!1);return}if(m===!1&&(bt(i.BLEND),m=!0),N!==of){if(N!==g||J!==I){if((_!==Gs||A!==Gs)&&(i.blendEquation(i.FUNC_ADD),_=Gs,A=Gs),J)switch(N){case zr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Gh:i.blendFunc(i.ONE,i.ONE);break;case Vh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Wh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:$t("WebGLState: Invalid blending: ",N);break}else switch(N){case zr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Gh:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Vh:$t("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Wh:$t("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:$t("WebGLState: Invalid blending: ",N);break}b=null,y=null,w=null,x=null,T.set(0,0,0),U=0,g=N,I=J}return}B=B||M,V=V||R,it=it||O,(M!==_||B!==A)&&(i.blendEquationSeparate(ie[M],ie[B]),_=M,A=B),(R!==b||O!==y||V!==w||it!==x)&&(i.blendFuncSeparate(at[R],at[O],at[V],at[it]),b=R,y=O,w=V,x=it),(lt.equals(T)===!1||Q!==U)&&(i.blendColor(lt.r,lt.g,lt.b,Q),T.copy(lt),U=Q),g=N,I=!1}function pt(N,M){N.side===Ge?Gt(i.CULL_FACE):bt(i.CULL_FACE);let R=N.side===Ke;M&&(R=!R),Ct(R),N.blending===zr&&N.transparent===!1?ft(Hs):ft(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);let O=N.stencilWrite;l.setTest(O),O&&(l.setMask(N.stencilWriteMask),l.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),l.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),Ft(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?bt(i.SAMPLE_ALPHA_TO_COVERAGE):Gt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ct(N){L!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),L=N)}function vt(N){N!==sf?(bt(i.CULL_FACE),N!==F&&(N===Hh?i.cullFace(i.BACK):N===rf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Gt(i.CULL_FACE),F=N}function Kt(N){N!==H&&(W&&i.lineWidth(N),H=N)}function Ft(N,M,R){N?(bt(i.POLYGON_OFFSET_FILL),(P!==M||G!==R)&&(P=M,G=R,a.getReversed()&&(M=-M,R=-R),i.polygonOffset(M,R))):Gt(i.POLYGON_OFFSET_FILL)}function se(N){N?bt(i.SCISSOR_TEST):Gt(i.SCISSOR_TEST)}function Qt(N){N===void 0&&(N=i.TEXTURE0+X-1),nt!==N&&(i.activeTexture(N),nt=N)}function pe(N,M,R){R===void 0&&(nt===null?R=i.TEXTURE0+X-1:R=nt);let O=rt[R];O===void 0&&(O={type:void 0,texture:void 0},rt[R]=O),(O.type!==N||O.texture!==M)&&(nt!==R&&(i.activeTexture(R),nt=R),i.bindTexture(N,M||Ht[N]),O.type=N,O.texture=M)}function z(){let N=rt[nt];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function Ce(){try{i.compressedTexImage2D(...arguments)}catch(N){$t("WebGLState:",N)}}function re(){try{i.compressedTexImage3D(...arguments)}catch(N){$t("WebGLState:",N)}}function ve(){try{i.texSubImage2D(...arguments)}catch(N){$t("WebGLState:",N)}}function _t(){try{i.texSubImage3D(...arguments)}catch(N){$t("WebGLState:",N)}}function Ie(){try{i.compressedTexSubImage2D(...arguments)}catch(N){$t("WebGLState:",N)}}function kt(){try{i.compressedTexSubImage3D(...arguments)}catch(N){$t("WebGLState:",N)}}function Wt(){try{i.texStorage2D(...arguments)}catch(N){$t("WebGLState:",N)}}function C(){try{i.texStorage3D(...arguments)}catch(N){$t("WebGLState:",N)}}function S(){try{i.texImage2D(...arguments)}catch(N){$t("WebGLState:",N)}}function q(){try{i.texImage3D(...arguments)}catch(N){$t("WebGLState:",N)}}function ut(N){return u[N]!==void 0?u[N]:i.getParameter(N)}function st(N,M){u[N]!==M&&(i.pixelStorei(N,M),u[N]=M)}function mt(N){j.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),j.copy(N))}function xt(N){yt.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),yt.copy(N))}function tt(N,M){let R=o.get(M);R===void 0&&(R=new WeakMap,o.set(M,R));let O=R.get(N);O===void 0&&(O=i.getUniformBlockIndex(M,N.name),i.uniformBlockBinding(M,O,O),R.set(N,O))}function et(N,M,R){let B=o.get(M).get(N);c[B]!==R&&(i.bindBufferBase(i.UNIFORM_BUFFER,B,R),c[B]=R)}function gt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},nt=null,rt={},d={},c={},f=new WeakMap,p=[],v=null,m=!1,g=null,_=null,b=null,y=null,A=null,w=null,x=null,T=new It(0,0,0),U=0,I=!1,L=null,F=null,H=null,P=null,G=null,j.set(0,0,i.canvas.width,i.canvas.height),yt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),l.reset()}return{buffers:{color:r,depth:a,stencil:l},enable:bt,disable:Gt,bindFramebuffer:Se,drawBuffers:Ut,useProgram:ee,setBlending:ft,setMaterial:pt,setFlipSided:Ct,setCullFace:vt,setLineWidth:Kt,setPolygonOffset:Ft,setScissorTest:se,activeTexture:Qt,bindTexture:pe,unbindTexture:z,compressedTexImage2D:Ce,compressedTexImage3D:re,texImage2D:S,texImage3D:q,pixelStorei:st,getParameter:ut,updateUBOMapping:tt,uniformBlockBinding:et,texStorage2D:Wt,texStorage3D:C,texSubImage2D:ve,texSubImage3D:_t,compressedTexSubImage2D:Ie,compressedTexSubImage3D:kt,scissor:mt,viewport:xt,reset:gt}}function sv(i,t,e,n,s,r,a){let l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),o=new ht,h=new WeakMap,u=new Set,d,f=new WeakMap,p=new Set,v=new FinalizationRegistry(C=>p.delete(C)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,S){return m?new OffscreenCanvas(C,S):ba("canvas")}function _(C,S,q){let ut=1,st=Wt(C);if((st.width>q||st.height>q)&&(ut=q/Math.max(st.width,st.height)),ut<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let mt=Math.floor(ut*st.width),xt=Math.floor(ut*st.height);d===void 0&&(d=g(mt,xt));let tt=S?g(mt,xt):d;return tt.width=mt,tt.height=xt,tt.getContext("2d").drawImage(C,0,0,mt,xt),Xt("WebGLRenderer: Texture has been resized from ("+st.width+"x"+st.height+") to ("+mt+"x"+xt+")."),tt}else return"data"in C&&Xt("WebGLRenderer: Image in DataTexture is too big ("+st.width+"x"+st.height+")."),C;return C}function b(C){return C.generateMipmaps}function y(C){i.generateMipmap(C)}function A(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(C,S,q,ut,st,mt=!1){if(C!==null){if(i[C]!==void 0)return i[C];Xt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let xt;ut&&(xt=t.get("EXT_texture_norm16"),xt||Xt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let tt=S;if(S===i.RED&&(q===i.FLOAT&&(tt=i.R32F),q===i.HALF_FLOAT&&(tt=i.R16F),q===i.UNSIGNED_BYTE&&(tt=i.R8),q===i.UNSIGNED_SHORT&&xt&&(tt=xt.R16_EXT),q===i.SHORT&&xt&&(tt=xt.R16_SNORM_EXT)),S===i.RED_INTEGER&&(q===i.UNSIGNED_BYTE&&(tt=i.R8UI),q===i.UNSIGNED_SHORT&&(tt=i.R16UI),q===i.UNSIGNED_INT&&(tt=i.R32UI),q===i.BYTE&&(tt=i.R8I),q===i.SHORT&&(tt=i.R16I),q===i.INT&&(tt=i.R32I)),S===i.RG&&(q===i.FLOAT&&(tt=i.RG32F),q===i.HALF_FLOAT&&(tt=i.RG16F),q===i.UNSIGNED_BYTE&&(tt=i.RG8),q===i.UNSIGNED_SHORT&&xt&&(tt=xt.RG16_EXT),q===i.SHORT&&xt&&(tt=xt.RG16_SNORM_EXT)),S===i.RG_INTEGER&&(q===i.UNSIGNED_BYTE&&(tt=i.RG8UI),q===i.UNSIGNED_SHORT&&(tt=i.RG16UI),q===i.UNSIGNED_INT&&(tt=i.RG32UI),q===i.BYTE&&(tt=i.RG8I),q===i.SHORT&&(tt=i.RG16I),q===i.INT&&(tt=i.RG32I)),S===i.RGB_INTEGER&&(q===i.UNSIGNED_BYTE&&(tt=i.RGB8UI),q===i.UNSIGNED_SHORT&&(tt=i.RGB16UI),q===i.UNSIGNED_INT&&(tt=i.RGB32UI),q===i.BYTE&&(tt=i.RGB8I),q===i.SHORT&&(tt=i.RGB16I),q===i.INT&&(tt=i.RGB32I)),S===i.RGBA_INTEGER&&(q===i.UNSIGNED_BYTE&&(tt=i.RGBA8UI),q===i.UNSIGNED_SHORT&&(tt=i.RGBA16UI),q===i.UNSIGNED_INT&&(tt=i.RGBA32UI),q===i.BYTE&&(tt=i.RGBA8I),q===i.SHORT&&(tt=i.RGBA16I),q===i.INT&&(tt=i.RGBA32I)),S===i.RGB&&(q===i.UNSIGNED_SHORT&&xt&&(tt=xt.RGB16_EXT),q===i.SHORT&&xt&&(tt=xt.RGB16_SNORM_EXT),q===i.UNSIGNED_INT_5_9_9_9_REV&&(tt=i.RGB9_E5),q===i.UNSIGNED_INT_10F_11F_11F_REV&&(tt=i.R11F_G11F_B10F)),S===i.RGBA){let et=mt?Sa:de.getTransfer(st);q===i.FLOAT&&(tt=i.RGBA32F),q===i.HALF_FLOAT&&(tt=i.RGBA16F),q===i.UNSIGNED_BYTE&&(tt=et===ye?i.SRGB8_ALPHA8:i.RGBA8),q===i.UNSIGNED_SHORT&&xt&&(tt=xt.RGBA16_EXT),q===i.SHORT&&xt&&(tt=xt.RGBA16_SNORM_EXT),q===i.UNSIGNED_SHORT_4_4_4_4&&(tt=i.RGBA4),q===i.UNSIGNED_SHORT_5_5_5_1&&(tt=i.RGB5_A1)}return(tt===i.R16F||tt===i.R32F||tt===i.RG16F||tt===i.RG32F||tt===i.RGBA16F||tt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),tt}function x(C,S){let q;return C?S===null||S===jn||S===Ws?q=i.DEPTH24_STENCIL8:S===Hn?q=i.DEPTH32F_STENCIL8:S===Hr&&(q=i.DEPTH24_STENCIL8,Xt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===jn||S===Ws?q=i.DEPTH_COMPONENT24:S===Hn?q=i.DEPTH_COMPONENT32F:S===Hr&&(q=i.DEPTH_COMPONENT16),q}function T(C,S){return b(C)===!0||C.isFramebufferTexture&&C.minFilter!==Ze&&C.minFilter!==pn?Math.log2(Math.max(S.width,S.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?S.mipmaps.length:1}function U(C){let S=new WeakRef(C);n.get(C).__ref=S,p.add(S),v.register(C,S,S)}function I(C){let S=n.get(C).__ref;S!==void 0&&(p.delete(S),v.unregister(S))}function L(C){H(C.target)}function F(C){P(C.target)}function H(C){C.removeEventListener("dispose",L),I(C),X(C),C.isVideoTexture&&h.delete(C),C.isHTMLTexture&&u.delete(C)}function P(C){C.removeEventListener("dispose",F),I(C),ot(C)}function G(){for(let C of p){let S=C.deref();S!==void 0&&(S.isRenderTarget===!0?P(S):H(S))}p.clear(),u.clear()}function X(C){let S=n.get(C);if(S.__webglInit===void 0)return;let q=C.source,ut=f.get(q);if(ut){let st=ut[S.__cacheKey];st.usedTimes--,st.usedTimes===0&&W(C),Object.keys(ut).length===0&&f.delete(q)}n.remove(C)}function W(C){let S=n.get(C);i.deleteTexture(S.__webglTexture);let q=C.source,ut=f.get(q);delete ut[S.__cacheKey],a.memory.textures--}function ot(C){let S=n.get(C);S.__depthDisposeCallback&&S.__depthDisposeCallback();let q=C.depthTexture;if(q&&q.renderTarget===C&&H(q),C.isWebGLCubeRenderTarget)for(let st=0;st<6;st++){if(Array.isArray(S.__webglFramebuffer[st]))for(let mt=0;mt<S.__webglFramebuffer[st].length;mt++)i.deleteFramebuffer(S.__webglFramebuffer[st][mt]);else i.deleteFramebuffer(S.__webglFramebuffer[st]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[st])}else{if(Array.isArray(S.__webglFramebuffer))for(let st=0;st<S.__webglFramebuffer.length;st++)i.deleteFramebuffer(S.__webglFramebuffer[st]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let st=0;st<S.__webglColorRenderbuffer.length;st++)S.__webglColorRenderbuffer[st]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[st]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let ut=C.textures;for(let st=0,mt=ut.length;st<mt;st++){let xt=n.get(ut[st]);xt.__webglTexture&&(i.deleteTexture(xt.__webglTexture),a.memory.textures--),n.remove(ut[st])}n.remove(C)}let Z=0;function nt(){Z=0}function rt(){return Z}function Rt(C){Z=C}function zt(){let C=Z;return C>=s.maxTextures&&Xt("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),Z+=1,C}function j(C){let S=[];return S.push(C.wrapS),S.push(C.wrapT),S.push(C.wrapR||0),S.push(C.magFilter),S.push(C.minFilter),S.push(C.anisotropy),S.push(C.internalFormat),S.push(C.format),S.push(C.type),S.push(C.generateMipmaps),S.push(C.mipmapsAutoUpdate),S.push(C.premultiplyAlpha),S.push(C.flipY),S.push(C.unpackAlignment),S.push(C.colorSpace),S.join()}function yt(C,S){let q=n.get(C);if(C.isVideoTexture&&Ie(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&q.__version!==C.version){let ut=C.image;if(ut===null)Xt("WebGLRenderer: Texture marked for update but no image data found.");else if(ut.complete===!1)Xt("WebGLRenderer: Texture marked for update but image is incomplete");else{pt(q,C,S);return}}else C.isExternalTexture&&(q.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,q.__webglTexture,i.TEXTURE0+S)}function wt(C,S){let q=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&q.__version!==C.version){pt(q,C,S);return}else C.isExternalTexture&&(q.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,q.__webglTexture,i.TEXTURE0+S)}function Ht(C,S){let q=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&q.__version!==C.version){pt(q,C,S);return}e.bindTexture(i.TEXTURE_3D,q.__webglTexture,i.TEXTURE0+S)}function bt(C,S){let q=n.get(C);if(C.version>0&&q.__version!==C.version){Ct(q,C,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture,i.TEXTURE0+S)}let Gt={[Sr]:i.REPEAT,[oi]:i.CLAMP_TO_EDGE,[dl]:i.MIRRORED_REPEAT},Se={[Ze]:i.NEAREST,[Af]:i.NEAREST_MIPMAP_NEAREST,[Qa]:i.NEAREST_MIPMAP_LINEAR,[pn]:i.LINEAR,[Xl]:i.LINEAR_MIPMAP_NEAREST,[Fi]:i.LINEAR_MIPMAP_LINEAR},Ut={[Pf]:i.NEVER,[cu]:i.ALWAYS,[Lf]:i.LESS,[ou]:i.LEQUAL,[Df]:i.EQUAL,[lu]:i.GEQUAL,[Nf]:i.GREATER,[Uf]:i.NOTEQUAL};function ee(C,S){if(S.type===Hn&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===pn||S.magFilter===Xl||S.magFilter===Qa||S.magFilter===Fi||S.minFilter===pn||S.minFilter===Xl||S.minFilter===Qa||S.minFilter===Fi)&&Xt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,Gt[S.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,Gt[S.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,Gt[S.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,Se[S.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,Se[S.minFilter]),S.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,Ut[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Ze||S.minFilter!==Qa&&S.minFilter!==Fi||S.type===Hn&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let q=t.get("EXT_texture_filter_anisotropic");i.texParameterf(C,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function ie(C,S){let q=!1;C.__webglInit===void 0&&(C.__webglInit=!0,S.addEventListener("dispose",L),U(S));let ut=S.source,st=f.get(ut);st===void 0&&(st={},f.set(ut,st));let mt=j(S);if(mt!==C.__cacheKey){st[mt]===void 0&&(st[mt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,q=!0),st[mt].usedTimes++;let xt=st[C.__cacheKey];xt!==void 0&&(st[C.__cacheKey].usedTimes--,xt.usedTimes===0&&W(S)),C.__cacheKey=mt,C.__webglTexture=st[mt].texture}return q}function at(C,S,q){return Math.floor(Math.floor(C/q)/S)}function ft(C,S,q,ut){let mt=C.updateRanges;if(mt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,q,ut,S.data);else{mt.sort((N,M)=>N.start-M.start);let xt=0;for(let N=1;N<mt.length;N++){let M=mt[xt],R=mt[N],O=M.start+M.count,B=at(R.start,S.width,4),V=at(M.start,S.width,4);R.start<=O+1&&B===V&&at(R.start+R.count-1,S.width,4)===B?M.count=Math.max(M.count,R.start+R.count-M.start):(++xt,mt[xt]=R)}mt.length=xt+1;let tt=e.getParameter(i.UNPACK_ROW_LENGTH),et=e.getParameter(i.UNPACK_SKIP_PIXELS),gt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let N=0,M=mt.length;N<M;N++){let R=mt[N],O=Math.floor(R.start/4),B=Math.ceil(R.count/4),V=O%S.width,it=Math.floor(O/S.width),lt=B,Q=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,V),e.pixelStorei(i.UNPACK_SKIP_ROWS,it),e.texSubImage2D(i.TEXTURE_2D,0,V,it,lt,Q,q,ut,S.data)}C.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,tt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,et),e.pixelStorei(i.UNPACK_SKIP_ROWS,gt)}}function pt(C,S,q){let ut=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(ut=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(ut=i.TEXTURE_3D);let st=ie(C,S),mt=S.source;e.bindTexture(ut,C.__webglTexture,i.TEXTURE0+q);let xt=n.get(mt);if(mt.version!==xt.__version||st===!0){if(e.activeTexture(i.TEXTURE0+q),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let Q=de.getPrimaries(de.workingColorSpace),J=S.colorSpace===Bi?null:de.getPrimaries(S.colorSpace),dt=S.colorSpace===Bi||Q===J?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,dt)}e.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment);let et=_(S.image,!1,s.maxTextureSize);et=kt(S,et);let gt=r.convert(S.format,S.colorSpace),N=r.convert(S.type),M=w(S.internalFormat,gt,N,S.normalized,S.colorSpace,S.isVideoTexture);ee(ut,S);let R,O=S.mipmaps,B=S.isVideoTexture!==!0,V=xt.__version===void 0||st===!0,it=mt.dataReady,lt=T(S,et);if(S.isDepthTexture)M=x(S.format===Oi,S.type),V&&(B?e.texStorage2D(i.TEXTURE_2D,1,M,et.width,et.height):e.texImage2D(i.TEXTURE_2D,0,M,et.width,et.height,0,gt,N,null));else if(S.isDataTexture)if(O.length>0){B&&V&&e.texStorage2D(i.TEXTURE_2D,lt,M,O[0].width,O[0].height);for(let Q=0,J=O.length;Q<J;Q++)R=O[Q],B?it&&e.texSubImage2D(i.TEXTURE_2D,Q,0,0,R.width,R.height,gt,N,R.data):e.texImage2D(i.TEXTURE_2D,Q,M,R.width,R.height,0,gt,N,R.data);S.generateMipmaps=!1}else B?(V&&e.texStorage2D(i.TEXTURE_2D,lt,M,et.width,et.height),it&&ft(S,et,gt,N)):e.texImage2D(i.TEXTURE_2D,0,M,et.width,et.height,0,gt,N,et.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){B&&V&&e.texStorage3D(i.TEXTURE_2D_ARRAY,lt,M,O[0].width,O[0].height,et.depth);for(let Q=0,J=O.length;Q<J;Q++)if(R=O[Q],S.format!==ti)if(gt!==null)if(B){if(it)if(S.layerUpdates.size>0){let dt=gu(R.width,R.height,S.format,S.type);for(let ct of S.layerUpdates){let Yt=R.data.subarray(ct*dt/R.data.BYTES_PER_ELEMENT,(ct+1)*dt/R.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Q,0,0,ct,R.width,R.height,1,gt,Yt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Q,0,0,0,R.width,R.height,et.depth,gt,R.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Q,M,R.width,R.height,et.depth,0,R.data,0,0);else Xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else B?it&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Q,0,0,0,R.width,R.height,et.depth,gt,N,R.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Q,M,R.width,R.height,et.depth,0,gt,N,R.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{B&&V&&e.texStorage2D(i.TEXTURE_2D,lt,M,O[0].width,O[0].height);for(let Q=0,J=O.length;Q<J;Q++)R=O[Q],S.format!==ti?gt!==null?B?it&&e.compressedTexSubImage2D(i.TEXTURE_2D,Q,0,0,R.width,R.height,gt,R.data):e.compressedTexImage2D(i.TEXTURE_2D,Q,M,R.width,R.height,0,R.data):Xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):B?it&&e.texSubImage2D(i.TEXTURE_2D,Q,0,0,R.width,R.height,gt,N,R.data):e.texImage2D(i.TEXTURE_2D,Q,M,R.width,R.height,0,gt,N,R.data)}else if(S.isDataArrayTexture)if(B){if(V&&e.texStorage3D(i.TEXTURE_2D_ARRAY,lt,M,et.width,et.height,et.depth),it)if(S.layerUpdates.size>0){let Q=gu(et.width,et.height,S.format,S.type);for(let J of S.layerUpdates){let dt=et.data.subarray(J*Q/et.data.BYTES_PER_ELEMENT,(J+1)*Q/et.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,J,et.width,et.height,1,gt,N,dt)}S.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,et.width,et.height,et.depth,gt,N,et.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,M,et.width,et.height,et.depth,0,gt,N,et.data);else if(S.isData3DTexture)B?(V&&e.texStorage3D(i.TEXTURE_3D,lt,M,et.width,et.height,et.depth),it&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,et.width,et.height,et.depth,gt,N,et.data)):e.texImage3D(i.TEXTURE_3D,0,M,et.width,et.height,et.depth,0,gt,N,et.data);else if(S.isFramebufferTexture){if(V)if(B)e.texStorage2D(i.TEXTURE_2D,lt,M,et.width,et.height);else{let Q=et.width,J=et.height;for(let dt=0;dt<lt;dt++)e.texImage2D(i.TEXTURE_2D,dt,M,Q,J,0,gt,N,null),Q>>=1,J>>=1}}else if(S.isHTMLTexture){if("texElementImage2D"in i){let Q=i.canvas;if(Q.hasAttribute("layoutsubtree")||Q.setAttribute("layoutsubtree","true"),et.parentNode!==Q){Q.appendChild(et),u.add(S),Q.onpaint=J=>{let dt=J.changedElements;for(let ct of u)dt.includes(ct.image)&&(ct.needsUpdate=!0)},Q.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,et);else{let dt=i.RGBA,ct=i.RGBA,Yt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,dt,ct,Yt,et)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(O.length>0){if(B&&V){let Q=Wt(O[0]);e.texStorage2D(i.TEXTURE_2D,lt,M,Q.width,Q.height)}for(let Q=0,J=O.length;Q<J;Q++)R=O[Q],B?it&&e.texSubImage2D(i.TEXTURE_2D,Q,0,0,gt,N,R):e.texImage2D(i.TEXTURE_2D,Q,M,gt,N,R);S.generateMipmaps=!1}else if(B){if(V){let Q=Wt(et);e.texStorage2D(i.TEXTURE_2D,lt,M,Q.width,Q.height)}it&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,gt,N,et)}else e.texImage2D(i.TEXTURE_2D,0,M,gt,N,et);b(S)&&S.mipmapsAutoUpdate===!0&&y(ut),xt.__version=mt.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function Ct(C,S,q){if(S.image.length!==6)return;let ut=ie(C,S),st=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+q);let mt=n.get(st);if(st.version!==mt.__version||ut===!0){e.activeTexture(i.TEXTURE0+q);let xt=de.getPrimaries(de.workingColorSpace),tt=S.colorSpace===Bi?null:de.getPrimaries(S.colorSpace),et=S.colorSpace===Bi||xt===tt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,et);let gt=S.isCompressedTexture||S.image[0].isCompressedTexture,N=S.image[0]&&S.image[0].isDataTexture,M=[];for(let ct=0;ct<6;ct++)!gt&&!N?M[ct]=_(S.image[ct],!0,s.maxCubemapSize):M[ct]=N?S.image[ct].image:S.image[ct],M[ct]=kt(S,M[ct]);let R=M[0],O=r.convert(S.format,S.colorSpace),B=r.convert(S.type),V=w(S.internalFormat,O,B,S.normalized,S.colorSpace),it=S.isVideoTexture!==!0,lt=mt.__version===void 0||ut===!0,Q=st.dataReady,J=T(S,R);ee(i.TEXTURE_CUBE_MAP,S);let dt;if(S.isDepthTexture){if(V=x(S.format===Oi,S.type),lt)if(it)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,V,R.width,R.height);else for(let ct=0;ct<6;ct++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,V,R.width,R.height,0,O,B,null)}else if(gt){it&&lt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,J,V,R.width,R.height);for(let ct=0;ct<6;ct++){dt=M[ct].mipmaps;for(let Yt=0;Yt<dt.length;Yt++){let le=dt[Yt];S.format!==ti?O!==null?it?Q&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Yt,0,0,le.width,le.height,O,le.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Yt,V,le.width,le.height,0,le.data):Xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):it?Q&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Yt,0,0,le.width,le.height,O,B,le.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Yt,V,le.width,le.height,0,O,B,le.data)}}}else{if(dt=S.mipmaps,it&&lt){dt.length>0&&J++;let ct=Wt(M[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,J,V,ct.width,ct.height)}for(let ct=0;ct<6;ct++)if(N){it?Q&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,0,0,M[ct].width,M[ct].height,O,B,M[ct].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,V,M[ct].width,M[ct].height,0,O,B,M[ct].data);for(let Yt=0;Yt<dt.length;Yt++){let Be=dt[Yt].image[ct].image;it?Q&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Yt+1,0,0,Be.width,Be.height,O,B,Be.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Yt+1,V,Be.width,Be.height,0,O,B,Be.data)}}else{it?Q&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,0,0,O,B,M[ct]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,V,O,B,M[ct]);for(let Yt=0;Yt<dt.length;Yt++){let le=dt[Yt];it?Q&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Yt+1,0,0,O,B,le.image[ct]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Yt+1,V,O,B,le.image[ct])}}}b(S)&&S.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),mt.__version=st.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function vt(C,S,q,ut,st,mt){let xt=r.convert(q.format,q.colorSpace),tt=r.convert(q.type),et=w(q.internalFormat,xt,tt,q.normalized,q.colorSpace),gt=n.get(S),N=n.get(q);if(N.__renderTarget=S,!gt.__hasExternalTextures){let M=Math.max(1,S.width>>mt),R=Math.max(1,S.height>>mt);st===i.TEXTURE_3D||st===i.TEXTURE_2D_ARRAY?e.texImage3D(st,mt,et,M,R,S.depth,0,xt,tt,null):e.texImage2D(st,mt,et,M,R,0,xt,tt,null)}e.bindFramebuffer(i.FRAMEBUFFER,C),_t(S)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ut,st,N.__webglTexture,0,ve(S)):(st===i.TEXTURE_2D||st>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&st<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ut,st,N.__webglTexture,mt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Kt(C,S,q){if(i.bindRenderbuffer(i.RENDERBUFFER,C),S.depthBuffer){let ut=S.depthTexture,st=ut&&ut.isDepthTexture?ut.type:null,mt=x(S.stencilBuffer,st),xt=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;_t(S)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ve(S),mt,S.width,S.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,ve(S),mt,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,mt,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,xt,i.RENDERBUFFER,C)}else{let ut=S.textures;for(let st=0;st<ut.length;st++){let mt=ut[st],xt=r.convert(mt.format,mt.colorSpace),tt=r.convert(mt.type),et=w(mt.internalFormat,xt,tt,mt.normalized,mt.colorSpace);_t(S)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ve(S),et,S.width,S.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,ve(S),et,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,et,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ft(C,S,q){let ut=S.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,C),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let st=n.get(S.depthTexture);st.__renderTarget=S;let mt=ut?S.depthTexture.image[0]:S.depthTexture.image;(!st.__webglTexture||mt.width!==S.width||mt.height!==S.height)&&(mt.width=S.width,mt.height=S.height,S.depthTexture.needsUpdate=!0),ut?bt(S.depthTexture,0):yt(S.depthTexture,0);let xt=st.__webglTexture,tt=ve(S),et=ut?i.TEXTURE_CUBE_MAP_POSITIVE_X+q:i.TEXTURE_2D,gt=S.depthTexture.format===Oi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(S.depthTexture.format===Li)_t(S)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,gt,et,xt,0,tt):i.framebufferTexture2D(i.FRAMEBUFFER,gt,et,xt,0);else if(S.depthTexture.format===Oi)_t(S)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,gt,et,xt,0,tt):i.framebufferTexture2D(i.FRAMEBUFFER,gt,et,xt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function se(C){let S=n.get(C),q=C.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==C.depthTexture){let ut=C.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),ut){let st=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,ut.removeEventListener("dispose",st)};ut.addEventListener("dispose",st),S.__depthDisposeCallback=st}S.__boundDepthTexture=ut}if(C.depthTexture&&!S.__autoAllocateDepthBuffer)if(q)for(let ut=0;ut<6;ut++)Ft(S.__webglFramebuffer[ut],C,ut);else C.texture.mipmaps.length>0?Ft(S.__webglFramebuffer[0],C,0):Ft(S.__webglFramebuffer,C,0);else if(q){S.__webglDepthbuffer=[];for(let ut=0;ut<6;ut++)if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[ut]),S.__webglDepthbuffer[ut]===void 0)S.__webglDepthbuffer[ut]=i.createRenderbuffer(),Kt(S.__webglDepthbuffer[ut],C,!1);else{let st=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,mt=S.__webglDepthbuffer[ut];i.bindRenderbuffer(i.RENDERBUFFER,mt),i.framebufferRenderbuffer(i.FRAMEBUFFER,st,i.RENDERBUFFER,mt)}}else if(C.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),Kt(S.__webglDepthbuffer,C,!1);else{let st=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,mt=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,mt),i.framebufferRenderbuffer(i.FRAMEBUFFER,st,i.RENDERBUFFER,mt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Qt(C,S,q){let ut=n.get(C);S!==void 0&&vt(ut.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),q!==void 0&&se(C)}function pe(C){let S=C.texture,q=n.get(C),ut=n.get(S);C.addEventListener("dispose",F),U(C);let st=C.textures,mt=C.isWebGLCubeRenderTarget===!0,xt=st.length>1;if(xt||(ut.__webglTexture===void 0&&(ut.__webglTexture=i.createTexture()),ut.__version=S.version,a.memory.textures++),mt){q.__webglFramebuffer=[];for(let tt=0;tt<6;tt++)if(S.mipmaps.length>0){q.__webglFramebuffer[tt]=[];for(let et=0;et<S.mipmaps.length;et++)q.__webglFramebuffer[tt][et]=i.createFramebuffer()}else q.__webglFramebuffer[tt]=i.createFramebuffer()}else{if(S.mipmaps.length>0){q.__webglFramebuffer=[];for(let tt=0;tt<S.mipmaps.length;tt++)q.__webglFramebuffer[tt]=i.createFramebuffer()}else q.__webglFramebuffer=i.createFramebuffer();if(xt)for(let tt=0,et=st.length;tt<et;tt++){let gt=n.get(st[tt]);gt.__webglTexture===void 0&&(gt.__webglTexture=i.createTexture(),a.memory.textures++)}if(C.samples>0&&_t(C)===!1){q.__webglMultisampledFramebuffer=i.createFramebuffer(),q.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let tt=0;tt<st.length;tt++){let et=st[tt];q.__webglColorRenderbuffer[tt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,q.__webglColorRenderbuffer[tt]);let gt=r.convert(et.format,et.colorSpace),N=r.convert(et.type),M=w(et.internalFormat,gt,N,et.normalized,et.colorSpace,C.isXRRenderTarget===!0),R=ve(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,R,M,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+tt,i.RENDERBUFFER,q.__webglColorRenderbuffer[tt])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(q.__webglDepthRenderbuffer=i.createRenderbuffer(),Kt(q.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(mt){e.bindTexture(i.TEXTURE_CUBE_MAP,ut.__webglTexture),ee(i.TEXTURE_CUBE_MAP,S);for(let tt=0;tt<6;tt++)if(S.mipmaps.length>0)for(let et=0;et<S.mipmaps.length;et++)vt(q.__webglFramebuffer[tt][et],C,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,et);else vt(q.__webglFramebuffer[tt],C,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0);b(S)?y(i.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}else if(xt){for(let tt=0,et=st.length;tt<et;tt++){let gt=st[tt],N=n.get(gt),M=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(M=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(M,N.__webglTexture),ee(M,gt),vt(q.__webglFramebuffer,C,gt,i.COLOR_ATTACHMENT0+tt,M,0),b(gt)&&y(M)}e.unbindTexture()}else{let tt=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(tt=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(tt,ut.__webglTexture),ee(tt,S),S.mipmaps.length>0)for(let et=0;et<S.mipmaps.length;et++)vt(q.__webglFramebuffer[et],C,S,i.COLOR_ATTACHMENT0,tt,et);else vt(q.__webglFramebuffer,C,S,i.COLOR_ATTACHMENT0,tt,0);b(S)?y(tt):S.mipmaps.length>0&&i.texParameteri(tt,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}C.depthBuffer&&se(C)}function z(C){let S=C.textures;for(let q=0,ut=S.length;q<ut;q++){let st=S[q];if(b(st)&&st.mipmapsAutoUpdate===!0){let mt=A(C),xt=n.get(st).__webglTexture;e.bindTexture(mt,xt),y(mt),e.unbindTexture()}}}let Ce=[];function re(C){if(C.samples>0){if(_t(C)===!1){let S=C.textures,q=C.width,ut=C.height,st=i.COLOR_BUFFER_BIT,mt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xt=n.get(C),tt=S.length>1;if(tt)for(let gt=0;gt<S.length;gt++)e.bindFramebuffer(i.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,xt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,xt.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,xt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,xt.__webglFramebuffer);for(let gt=0;gt<S.length;gt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(st|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(st|=i.STENCIL_BUFFER_BIT)),tt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,xt.__webglColorRenderbuffer[gt]);let N=n.get(S[gt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,N,0)}i.blitFramebuffer(0,0,q,ut,0,0,q,ut,st,i.NEAREST),c===!0&&(Ce.length=0,Ce.push(i.COLOR_ATTACHMENT0+gt),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&Ce.push(mt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ce))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),tt)for(let gt=0;gt<S.length;gt++){e.bindFramebuffer(i.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.RENDERBUFFER,xt.__webglColorRenderbuffer[gt]);let N=n.get(S[gt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,xt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.TEXTURE_2D,N,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,xt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&c){let S=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function ve(C){return Math.min(s.maxSamples,C.samples)}function _t(C){let S=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Ie(C){let S=a.render.frame;h.get(C)!==S&&(h.set(C,S),C.update())}function kt(C,S){let q=C.colorSpace,ut=C.format,st=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||q!==Ma&&q!==Bi&&(de.getTransfer(q)===ye?(ut!==ti||st!==En)&&Xt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):$t("WebGLTextures: Unsupported texture color space:",q)),S}function Wt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(o.width=C.naturalWidth||C.width,o.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(o.width=C.displayWidth,o.height=C.displayHeight):(o.width=C.width,o.height=C.height),o}this.allocateTextureUnit=zt,this.resetTextureUnits=nt,this.getTextureUnits=rt,this.setTextureUnits=Rt,this.setTexture2D=yt,this.setTexture2DArray=wt,this.setTexture3D=Ht,this.setTextureCube=bt,this.rebindTextures=Qt,this.setupRenderTarget=pe,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=re,this.setupDepthRenderbuffer=se,this.setupFrameBufferTexture=vt,this.useMultisampledRTT=_t,this.dispose=G}function rv(i,t){function e(n,s=Bi){let r,a=de.getTransfer(s);if(n===En)return i.UNSIGNED_BYTE;if(n===Yl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===$l)return i.UNSIGNED_SHORT_5_5_5_1;if(n===iu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===su)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===eu)return i.BYTE;if(n===nu)return i.SHORT;if(n===Hr)return i.UNSIGNED_SHORT;if(n===ql)return i.INT;if(n===jn)return i.UNSIGNED_INT;if(n===Hn)return i.FLOAT;if(n===Qn)return i.HALF_FLOAT;if(n===ru)return i.ALPHA;if(n===au)return i.RGB;if(n===ti)return i.RGBA;if(n===Li)return i.DEPTH_COMPONENT;if(n===Oi)return i.DEPTH_STENCIL;if(n===Zl)return i.RED;if(n===Kl)return i.RED_INTEGER;if(n===cs)return i.RG;if(n===Jl)return i.RG_INTEGER;if(n===jl)return i.RGBA_INTEGER;if(n===to||n===eo||n===no||n===io)if(a===ye)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===to)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===eo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===no)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===io)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===to)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===eo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===no)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===io)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ql||n===tc||n===ec||n===nc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ql)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===tc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ec)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===nc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ic||n===sc||n===rc||n===ac||n===oc||n===so||n===lc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ic||n===sc)return a===ye?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===rc)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===ac)return r.COMPRESSED_R11_EAC;if(n===oc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===so)return r.COMPRESSED_RG11_EAC;if(n===lc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===cc||n===hc||n===uc||n===dc||n===fc||n===pc||n===mc||n===gc||n===_c||n===xc||n===yc||n===vc||n===Mc||n===Sc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===cc)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===hc)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===uc)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===dc)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===fc)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===pc)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===mc)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===gc)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===_c)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===xc)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===yc)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===vc)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Mc)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Sc)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===bc||n===Ec||n===Tc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===bc)return a===ye?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ec)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Tc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===wc||n===Ac||n===ro||n===Rc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===wc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ac)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ro)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Rc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ws?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var av=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ov=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Iu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Da(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Dn({vertexShader:av,fragmentShader:ov,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Nt(new bn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Pu=class extends ci{constructor(t,e){super();let n=this,s=null,r=1,a=null,l="local-floor",c=1,o=null,h=null,u=null,d=null,f=null,p=null,v=typeof XRWebGLBinding<"u",m=new Iu,g={},_=e.getContextAttributes(),b=null,y=null,A=[],w=[],x=new ht,T=null,U=null,I=new sn;I.viewport=new Te;let L=new sn;L.viewport=new Te;let F=[I,L],H=new kl,P=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let yt=A[j];return yt===void 0&&(yt=new wr,A[j]=yt),yt.getTargetRaySpace()},this.getControllerGrip=function(j){let yt=A[j];return yt===void 0&&(yt=new wr,A[j]=yt),yt.getGripSpace()},this.getHand=function(j){let yt=A[j];return yt===void 0&&(yt=new wr,A[j]=yt),yt.getHandSpace()};function X(j){let yt=w.indexOf(j.inputSource);if(yt===-1)return;let wt=A[yt];wt!==void 0&&(wt.update(j.inputSource,j.frame,o||a),wt.dispatchEvent({type:j.type,data:j.inputSource}))}function W(){s.removeEventListener("select",X),s.removeEventListener("selectstart",X),s.removeEventListener("selectend",X),s.removeEventListener("squeeze",X),s.removeEventListener("squeezestart",X),s.removeEventListener("squeezeend",X),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",ot);for(let j=0;j<A.length;j++){let yt=w[j];yt!==null&&(w[j]=null,A[j].disconnect(yt))}P=null,G=null,m.reset();for(let j in g)delete g[j];if(t.setRenderTarget(b),f=null,d=null,u=null,s=null,y=null,zt.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(x.width,x.height,!1),U!==null){let j=U.camera;j.fov=U.fov,j.zoom=U.zoom,j.updateProjectionMatrix(),U=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,n.isPresenting===!0&&Xt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){l=j,n.isPresenting===!0&&Xt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return o||a},this.setReferenceSpace=function(j){o=j},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(b=t.getRenderTarget(),s.addEventListener("select",X),s.addEventListener("selectstart",X),s.addEventListener("selectend",X),s.addEventListener("squeeze",X),s.addEventListener("squeezestart",X),s.addEventListener("squeezeend",X),s.addEventListener("end",W),s.addEventListener("inputsourceschange",ot),_.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let wt=null,Ht=null,bt=null;_.depth&&(bt=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,wt=_.stencil?Oi:Li,Ht=_.stencil?Ws:jn);let Gt={colorFormat:e.RGBA8,depthFormat:bt,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Gt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),y=new Cn(d.textureWidth,d.textureHeight,{format:ti,type:En,depthTexture:new Ni(d.textureWidth,d.textureHeight,Ht,void 0,void 0,void 0,void 0,void 0,void 0,wt),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let wt={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,wt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new Cn(f.framebufferWidth,f.framebufferHeight,{format:ti,type:En,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),o=null,a=await s.requestReferenceSpace(l),zt.setContext(s),zt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ot(j){for(let yt=0;yt<j.removed.length;yt++){let wt=j.removed[yt],Ht=w.indexOf(wt);Ht>=0&&(w[Ht]=null,A[Ht].disconnect(wt))}for(let yt=0;yt<j.added.length;yt++){let wt=j.added[yt],Ht=w.indexOf(wt);if(Ht===-1){for(let Gt=0;Gt<A.length;Gt++)if(Gt>=w.length){w.push(wt),Ht=Gt;break}else if(w[Gt]===null){w[Gt]=wt,Ht=Gt;break}if(Ht===-1)break}let bt=A[Ht];bt&&bt.connect(wt)}}function Z(j,yt){yt===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(yt.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let yt=j.near,wt=j.far;m.texture!==null&&(m.depthNear>0&&(yt=m.depthNear),m.depthFar>0&&(wt=m.depthFar)),H.near=L.near=I.near=yt,H.far=L.far=I.far=wt,(P!==H.near||G!==H.far)&&(s.updateRenderState({depthNear:H.near,depthFar:H.far}),P=H.near,G=H.far),H.layers.mask=j.layers.mask|6,I.layers.mask=H.layers.mask&-5,L.layers.mask=H.layers.mask&-3;let Ht=j.parent,bt=H.cameras;Z(H,Ht);for(let Gt=0;Gt<bt.length;Gt++)Z(bt[Gt],Ht);H.projectionMatrix.copy(I.projectionMatrix),H.projectionMatrixInverse.copy(I.projectionMatrixInverse),U===null&&j.isPerspectiveCamera&&(U={camera:j,fov:j.fov,zoom:j.zoom}),nt(j,H,Ht)};function nt(j,yt,wt){wt===null?j.matrix.copy(yt.matrixWorld):(j.matrix.copy(wt.matrixWorld),j.matrix.invert(),j.matrix.multiply(yt.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(yt.projectionMatrix),j.projectionMatrixInverse.copy(yt.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=pl*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return H},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(j){c=j,d!==null&&(d.fixedFoveation=j),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=j)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(H)},this.getCameraTexture=function(j){return g[j]};let rt=null;function Rt(j,yt){if(h=yt.getViewerPose(o||a),p=yt,h!==null){let wt=h.views;f!==null&&(t.setRenderTargetFramebuffer(y,f.framebuffer),t.setRenderTarget(y));let Ht=!1;wt.length!==H.cameras.length&&(H.cameras.length=0,Ht=!0);for(let Ut=0;Ut<wt.length;Ut++){let ee=wt[Ut],ie=null;if(f!==null)ie=f.getViewport(ee);else{let ft=u.getViewSubImage(d,ee);ie=ft.viewport,Ut===0&&(t.setRenderTargetTextures(y,ft.colorTexture,ft.depthStencilTexture),t.setRenderTarget(y))}let at=F[Ut];at===void 0&&(at=new sn,at.layers.enable(Ut),at.viewport=new Te,F[Ut]=at),at.matrix.fromArray(ee.transform.matrix),at.matrix.decompose(at.position,at.quaternion,at.scale),at.projectionMatrix.fromArray(ee.projectionMatrix),at.projectionMatrixInverse.copy(at.projectionMatrix).invert(),at.viewport.set(ie.x,ie.y,ie.width,ie.height),Ut===0&&(H.matrix.copy(at.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale)),Ht===!0&&H.cameras.push(at)}let bt=s.enabledFeatures;if(bt&&bt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){u=n.getBinding();let Ut=u.getDepthInformation(wt[0]);Ut&&Ut.isValid&&Ut.texture&&m.init(Ut,s.renderState)}if(bt&&bt.includes("camera-access")&&v){t.state.unbindTexture(),u=n.getBinding();for(let Ut=0;Ut<wt.length;Ut++){let ee=wt[Ut].camera;if(ee){let ie=g[ee];ie||(ie=new Da,g[ee]=ie);let at=u.getCameraImage(ee);ie.sourceTexture=at}}}}for(let wt=0;wt<A.length;wt++){let Ht=w[wt],bt=A[wt];Ht!==null&&bt!==void 0&&bt.update(Ht,yt,o||a)}rt&&rt(j,yt),yt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:yt}),p=null}let zt=new yp;zt.setAnimationLoop(Rt),this.setAnimationLoop=function(j){rt=j},this.dispose=function(){}}},lv=new ce,Cp=new jt;Cp.set(-1,0,0,0,1,0,0,0,1);function cv(i,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,fu(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,_,b,y){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),u(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),d(m,g),g.isMeshPhysicalMaterial&&f(m,g,y)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),v(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&l(m,g)):g.isPointsMaterial?c(m,g,_,b):g.isSpriteMaterial?o(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Ke&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Ke&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let _=t.get(g),b=_.envMap,y=_.envMapRotation;b&&(m.envMap.value=b,m.envMapRotation.value.setFromMatrix4(lv.makeRotationFromEuler(y)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Cp),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function l(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function c(m,g,_,b){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*_,m.scale.value=b*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function d(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,_){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Ke&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function v(m,g){let _=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function hv(i,t,e,n){let s={},r={};function a(_,b){let y=b.program;n.uniformBlockBinding(_,y,s[_.id])}function l(_,b){let y=s[_.id];y===void 0&&(p(_),y=c(_),s[_.id]=y,_.addEventListener("dispose",m));let A=b.program;n.updateUBOMapping(_,A);let w=t.render.frame;r[_.id]!==w&&(o(_),r[_.id]=w)}function c(_){let b=i.createBuffer(),y=_.__size,A=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,y,A),i.bindBuffer(i.UNIFORM_BUFFER,null),b}function o(_){let b=s[_.id],y=_.uniforms,A=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let w=0,x=y.length;w<x;w++){let T=y[w];if(Array.isArray(T))for(let U=0,I=T.length;U<I;U++)h(T[U],w,U,A);else h(T,w,0,A)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(_,b,y,A){if(d(_,b,y,A)===!0){let w=_.__offset,x=_.value;if(Array.isArray(x)){let T=0;for(let U=0;U<x.length;U++){let I=x[U],L=v(I,!0);u(I,_.__data,T),T+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,_.__data)}}function u(_,b,y){typeof _=="number"||typeof _=="boolean"?b[y]=_:_.isMatrix3?(b[y]=_.elements[0],b[y+1]=_.elements[1],b[y+2]=_.elements[2],b[y+3]=0,b[y+4]=_.elements[3],b[y+5]=_.elements[4],b[y+6]=_.elements[5],b[y+7]=0,b[y+8]=_.elements[6],b[y+9]=_.elements[7],b[y+10]=_.elements[8],b[y+11]=0):ArrayBuffer.isView(_)?b.set(_.subarray(0,b.length-y),y):_.toArray(b,y)}function d(_,b,y,A){let w=_.value,x=b+"_"+y;if(Array.isArray(w)){A[x]===void 0&&(A[x]=[]);let T=A[x],U=!1;for(let I=0;I<w.length;I++)f(w[I],T,I)===!0&&(U=!0);return U}return f(w,A,x)}function f(_,b,y){if(b[y]===void 0)return typeof _=="number"||typeof _=="boolean"?b[y]=_:ArrayBuffer.isView(_)?b[y]=_.slice():b[y]=_.clone(),!0;{let A=b[y];if(typeof _=="number"||typeof _=="boolean"){if(A!==_)return b[y]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(A.equals(_)===!1)return A.copy(_),!0}}return!1}function p(_){let b=_.uniforms,y=0,A=16;for(let x=0,T=b.length;x<T;x++){let U=Array.isArray(b[x])?b[x]:[b[x]];for(let I=0,L=U.length;I<L;I++){let F=U[I],H=Array.isArray(F.value)?F.value:[F.value],P=Array.isArray(b[x])||Array.isArray(F.value),G=y;for(let W=0,ot=H.length;W<ot;W++){let Z=H[W],nt=v(Z,P),rt=y%A,Rt=rt%nt.boundary,zt=rt+Rt;y+=Rt,zt!==0&&A-zt<nt.storage&&(y+=A-zt),W===0&&(G=y),y+=nt.storage}let X=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new X((y-G)/Float32Array.BYTES_PER_ELEMENT),F.__offset=G}}let w=y%A;return w>0&&(y+=A-w),_.__size=y,_.__cache={},this}function v(_,b){let y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=16,y.storage=48):_.isMatrix4?(y.boundary=16,y.storage=64):_.isTexture?Xt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(y.boundary=16,y.storage=_.byteLength):Xt("WebGLRenderer: Unsupported uniform value type.",_),b===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function m(_){let b=_.target;b.removeEventListener("dispose",m),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function g(){for(let _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:a,update:l,dispose:g}}var uv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),fi=null;function dv(){return fi===null&&(fi=new Ia(uv,16,16,cs,Qn),fi.name="DFG_LUT",fi.minFilter=pn,fi.magFilter=pn,fi.wrapS=oi,fi.wrapT=oi,fi.generateMipmaps=!1,fi.needsUpdate=!0),fi}var Vr=class{constructor(t={}){let{canvas:e=Ff(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:l=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:o=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=En}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let v=f,m=new Set([jl,Jl,Kl]),g=new Set([En,jn,Hr,Ws,Yl,$l]),_=new Uint32Array(4),b=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},A=null,w=null,x=[],T=[],U=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=di,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,L=!1,F=null,H=null,P=null,G=null;this._outputColorSpace=De;let X=0,W=0,ot=null,Z=-1,nt=null,rt=new Te,Rt=new Te,zt=null,j=new It(0),yt=0,wt=e.width,Ht=e.height,bt=1,Gt=null,Se=null,Ut=new Te(0,0,wt,Ht),ee=new Te(0,0,wt,Ht),ie=!1,at=new ts,ft=new xl,pt=!1,Ct=!1,vt=new ce,Kt=new D,Ft=new Te,se={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Qt=!1;function pe(){return ot===null?bt:1}let z=n;function Ce(E,k){return e.getContext(E,k)}let re,ve,_t,Ie,kt,Wt,C,S,q,ut,st,mt,xt,tt,et,gt,N,M,R,O,B,V,it;try{let E={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:c,preserveDrawingBuffer:o,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Gl}`),e.addEventListener("webglcontextlost",J,!1),e.addEventListener("webglcontextrestored",dt,!1),e.addEventListener("webglcontextcreationerror",ct,!1),z===null){let k="webgl2";if(z=Ce(k,E),z===null)throw Ce(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}lt()}catch(E){throw e.removeEventListener("webglcontextlost",J,!1),e.removeEventListener("webglcontextrestored",dt,!1),e.removeEventListener("webglcontextcreationerror",ct,!1),$t("WebGLRenderer: "+E.message),E}function lt(){re=new bx(z),re.init(),B=new rv(z,re),ve=new dx(z,re,t,B),_t=new iv(z,re),ve.reversedDepthBuffer&&d&&_t.buffers.depth.setReversed(!0),H=z.createFramebuffer(),P=z.createFramebuffer(),G=z.createFramebuffer(),Ie=new wx(z),kt=new Vy,Wt=new sv(z,re,_t,kt,ve,B,Ie),C=new Sx(I),S=new Rg(z),V=new hx(z,S),q=new Ex(z,S,Ie,V),ut=new Rx(z,q,S,V,Ie),M=new Ax(z,ve,Wt),et=new fx(kt),st=new Gy(I,C,re,ve,V,et),mt=new cv(I,kt),xt=new Xy,tt=new Jy(re),N=new cx(I,C,_t,ut,p,c),gt=new nv(I,ut,ve),it=new hv(z,Ie,ve,_t),R=new ux(z,re,Ie),O=new Tx(z,re,Ie),Ie.programs=st.programs,I.capabilities=ve,I.extensions=re,I.properties=kt,I.renderLists=xt,I.shadowMap=gt,I.state=_t,I.info=Ie}v!==En&&(U=new Ix(v,e.width,e.height,l,s,r));let Q=new Pu(I,z);this.xr=Q,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let E=re.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=re.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return bt},this.setPixelRatio=function(E){E!==void 0&&(bt=E,this.setSize(wt,Ht,!1))},this.getSize=function(E){return E.set(wt,Ht)},this.setSize=function(E,k,K=!0){if(Q.isPresenting){Xt("WebGLRenderer: Can't change size while VR device is presenting.");return}wt=E,Ht=k,e.width=Math.floor(E*bt),e.height=Math.floor(k*bt),K===!0&&(e.style.width=E+"px",e.style.height=k+"px"),U!==null&&U.setSize(e.width,e.height),this.setViewport(0,0,E,k)},this.getDrawingBufferSize=function(E){return E.set(wt*bt,Ht*bt).floor()},this.setDrawingBufferSize=function(E,k,K){wt=E,Ht=k,bt=K,e.width=Math.floor(E*K),e.height=Math.floor(k*K),this.setViewport(0,0,E,k)},this.setEffects=function(E){if(v===En){$t("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let k=0;k<E.length;k++)if(E[k].isOutputPass===!0){Xt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}U.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(rt)},this.getViewport=function(E){return E.copy(Ut)},this.setViewport=function(E,k,K,Y){E.isVector4?Ut.set(E.x,E.y,E.z,E.w):Ut.set(E,k,K,Y),_t.viewport(rt.copy(Ut).multiplyScalar(pe()).round())},this.getScissor=function(E){return E.copy(ee)},this.setScissor=function(E,k,K,Y){E.isVector4?ee.set(E.x,E.y,E.z,E.w):ee.set(E,k,K,Y),_t.scissor(Rt.copy(ee).multiplyScalar(pe()).round())},this.getScissorTest=function(){return ie},this.setScissorTest=function(E){_t.setScissorTest(ie=E)},this.setOpaqueSort=function(E){Gt=E},this.setTransparentSort=function(E){Se=E},this.getClearColor=function(E){return E.copy(N.getClearColor())},this.setClearColor=function(){N.setClearColor(...arguments)},this.getClearAlpha=function(){return N.getClearAlpha()},this.setClearAlpha=function(){N.setClearAlpha(...arguments)},this.clear=function(E=!0,k=!0,K=!0){let Y=0;if(E){let $=!1;if(ot!==null){let St=ot.texture.format;$=m.has(St)}if($){let St=ot.texture.type,Pt=g.has(St),Mt=N.getClearColor(),Tt=N.getClearAlpha(),Ot=Mt.r,te=Mt.g,he=Mt.b;Pt?(_[0]=Ot,_[1]=te,_[2]=he,_[3]=Tt,z.clearBufferuiv(z.COLOR,0,_)):(b[0]=Ot,b[1]=te,b[2]=he,b[3]=Tt,z.clearBufferiv(z.COLOR,0,b))}else Y|=z.COLOR_BUFFER_BIT}k&&(Y|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),K&&(Y|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Y!==0&&z.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),F=E},this.dispose=function(){e.removeEventListener("webglcontextlost",J,!1),e.removeEventListener("webglcontextrestored",dt,!1),e.removeEventListener("webglcontextcreationerror",ct,!1),N.dispose(),xt.dispose(),tt.dispose(),Wt.dispose(),kt.dispose(),C.dispose(),ut.dispose(),q.dispose(),V.dispose(),it.dispose(),st.dispose(),Q.dispose(),Q.removeEventListener("sessionstart",ra),Q.removeEventListener("sessionend",vo),si.stop()};function J(E){E.preventDefault(),Ea("WebGLRenderer: Context Lost."),L=!0}function dt(){Ea("WebGLRenderer: Context Restored."),L=!1;let E=Ie.autoReset,k=gt.enabled,K=gt.autoUpdate,Y=gt.needsUpdate,$=gt.type;lt(),Ie.autoReset=E,gt.enabled=k,gt.autoUpdate=K,gt.needsUpdate=Y,gt.type=$}function ct(E){$t("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Yt(E){let k=E.target;k.removeEventListener("dispose",Yt),le(k)}function le(E){Be(E),kt.remove(E)}function Be(E){let k=kt.get(E).programs;k!==void 0&&(k.forEach(function(K){st.releaseProgram(K)}),E.isShaderMaterial&&st.releaseShaderCache(E))}this.renderBufferDirect=function(E,k,K,Y,$,St){k===null&&(k=se);let Pt=$.isMesh&&$.matrixWorld.determinantAffine()<0,Mt=dm(E,k,K,Y,$);_t.setMaterial(Y,Pt);let Tt=K.index,Ot=1;if(Y.wireframe===!0){if(Tt=q.getWireframeAttribute(K),Tt===void 0)return;Ot=2}let te=K.drawRange,he=K.attributes.position,Lt=te.start*Ot,ue=(te.start+te.count)*Ot;St!==null&&(Lt=Math.max(Lt,St.start*Ot),ue=Math.min(ue,(St.start+St.count)*Ot)),Tt!==null?(Lt=Math.max(Lt,0),ue=Math.min(ue,Tt.count)):he!=null&&(Lt=Math.max(Lt,0),ue=Math.min(ue,he.count));let ke=ue-Lt;if(ke<0||ke===1/0)return;V.setup($,Y,Mt,K,Tt);let Ee,be=R;if(Tt!==null&&(Ee=S.get(Tt),be=O,be.setIndex(Ee)),$.isMesh)Y.wireframe===!0?(_t.setLineWidth(Y.wireframeLinewidth*pe()),be.setMode(z.LINES)):be.setMode(z.TRIANGLES);else if($.isLine){let Qe=Y.linewidth;Qe===void 0&&(Qe=1),_t.setLineWidth(Qe*pe()),$.isLineSegments?be.setMode(z.LINES):$.isLineLoop?be.setMode(z.LINE_LOOP):be.setMode(z.LINE_STRIP)}else $.isPoints?be.setMode(z.POINTS):$.isSprite&&be.setMode(z.TRIANGLES);if($.isBatchedMesh)if(re.get("WEBGL_multi_draw"))be.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{let Qe=$._multiDrawStarts,Dt=$._multiDrawCounts,dn=$._multiDrawCount,xe=Tt?S.get(Tt).bytesPerElement:1,bs=kt.get(Y).currentProgram.getUniforms();for(let tn=0;tn<dn;tn++)bs.setValue(z,"_gl_DrawID",tn),be.render(Qe[tn]/xe,Dt[tn])}else if($.isInstancedMesh)be.renderInstances(Lt,ke,$.count);else if(K.isInstancedBufferGeometry){let Qe=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,Dt=Math.min(K.instanceCount,Qe);be.renderInstances(Lt,ke,Dt)}else be.render(Lt,ke)};function Un(E,k,K,Y){F!==null&&E.isNodeMaterial&&F.setObject(Y,E),pt===!0&&et.setState(E,K,!1),E.transparent===!0&&E.side===Ge&&E.forceSinglePass===!1?(E.side=Ke,E.needsUpdate=!0,qi(E,k,Y),E.side=ls,E.needsUpdate=!0,qi(E,k,Y),E.side=Ge):qi(E,k,Y)}this.compile=function(E,k,K=null){K===null&&(K=E),F!==null&&F.renderStart(E,k,K),w=tt.get(K),w.init(k),T.push(w),K.traverseVisible(function($){$.isLight&&$.layers.test(k.layers)&&(w.pushLight($),$.castShadow&&w.pushShadow($))}),E!==K&&E.traverseVisible(function($){$.isLight&&$.layers.test(k.layers)&&(w.pushLight($),$.castShadow&&w.pushShadow($))}),w.setupLights(),F!==null&&F.updateLights(w.state.lightsArray),Ct=this.localClippingEnabled,pt=et.init(this.clippingPlanes,Ct),pt===!0&&et.setGlobalState(this.clippingPlanes,k),F!==null&&gt.render(w.state.shadowsArray,K,k);let Y=new Set;return E.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;let St=$.material;if(St)if(Array.isArray(St))for(let Pt=0;Pt<St.length;Pt++){let Mt=St[Pt];Un(Mt,K,k,$),Y.add(Mt)}else Un(St,K,k,$),Y.add(St)}),w=T.pop(),F!==null&&F.renderEnd(),Y},this.compileAsync=function(E,k,K=null){let Y=this.compile(E,k,K);return new Promise($=>{function St(){if(Y.forEach(function(Pt){let Tt=kt.get(Pt).currentProgram;(Tt===void 0||Tt.isReady())&&Y.delete(Pt)}),Y.size===0){$(E);return}setTimeout(St,10)}re.get("KHR_parallel_shader_compile")!==null?St():setTimeout(St,10)})};let Qs=null;function yo(E){Qs&&Qs(E)}function ra(){si.stop()}function vo(){si.start()}let si=new yp;si.setAnimationLoop(yo),typeof self<"u"&&si.setContext(self),this.setAnimationLoop=function(E){Qs=E,Q.setAnimationLoop(E),E===null?si.stop():si.start()},Q.addEventListener("sessionstart",ra),Q.addEventListener("sessionend",vo),this.render=function(E,k){if(k!==void 0&&k.isCamera!==!0){$t("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;F!==null&&F.renderStart(E,k);let K=Q.enabled===!0&&Q.isPresenting===!0,Y=U!==null&&(ot===null||K)&&U.begin(I,ot);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),Q.enabled===!0&&Q.isPresenting===!0&&(U===null||U.isCompositing()===!1)&&(Q.cameraAutoUpdate===!0&&Q.updateCamera(k),k=Q.getCamera()),E.isScene===!0&&E.onBeforeRender(I,E,k,ot),w=tt.get(E,T.length),w.init(k),w.state.textureUnits=Wt.getTextureUnits(),T.push(w),vt.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera?ft.setFromArrayCamera(k):at.setFromProjectionMatrix(vt,On,k.reversedDepth),Ct=this.localClippingEnabled,pt=et.init(this.clippingPlanes,Ct),A=xt.get(E,x.length),A.init(),x.push(A),this.info.render.frame++,Q.enabled===!0&&Q.isPresenting===!0){let Pt=I.xr.getDepthSensingMesh();Pt!==null&&tr(Pt,k,-1/0,I.sortObjects)}tr(E,k,0,I.sortObjects),A.finish(),F!==null&&F.updateLights(w.state.lightsArray),I.sortObjects===!0&&A.sort(Gt,Se),Qt=Q.enabled===!1||Q.isPresenting===!1||Q.hasDepthSensing()===!1,Qt&&N.addToRenderList(A,E),this.info.autoReset===!0&&this.info.reset(),pt===!0&&et.beginShadows();let $=w.state.shadowsArray;if(gt.render($,E,k),pt===!0&&et.endShadows(),(Y&&U.hasRenderPass())===!1){let Pt=A.opaque,Mt=A.transmissive;if(w.setupLights(),k.isArrayCamera){let Tt=k.cameras;if(Mt.length>0)for(let Ot=0,te=Tt.length;Ot<te;Ot++){let he=Tt[Ot];Ms(Pt,Mt,E,he)}Qt&&N.render(E);for(let Ot=0,te=Tt.length;Ot<te;Ot++){let he=Tt[Ot];er(A,E,he,he.viewport)}}else Mt.length>0&&Ms(Pt,Mt,E,k),Qt&&N.render(E),er(A,E,k)}ot!==null&&W===0&&(Wt.updateMultisampleRenderTarget(ot),Wt.updateRenderTargetMipmap(ot)),Y&&U.end(I),E.isScene===!0&&E.onAfterRender(I,E,k),V.resetDefaultState(),Z=-1,nt=null,T.pop(),T.length>0?(w=T[T.length-1],Wt.setTextureUnits(w.state.textureUnits),pt===!0&&et.setGlobalState(I.clippingPlanes,w.state.camera)):w=null,x.pop(),x.length>0?A=x[x.length-1]:A=null,F!==null&&F.renderEnd()};function tr(E,k,K,Y){if(E.visible===!1)return;if(E.layers.test(k.layers)){if(E.isGroup)K=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(k);else if(E.isLight)w.pushLight(E),E.castShadow&&w.pushShadow(E);else if(E.isSprite){let Pt=k.isArrayCamera?ft:at;if(!E.frustumCulled||E.intersectsFrustum(Pt)){Y&&Ft.setFromMatrixPosition(E.matrixWorld).applyMatrix4(vt);let Mt=ut.update(E),Tt=E.material;Tt.visible&&A.push(E,Mt,Tt,K,Ft.z,null,k)}}else if(E.isMesh||E.isLine||E.isPoints){let Pt=k.isArrayCamera?ft:at;if(!E.frustumCulled||E.intersectsFrustum(Pt)){let Mt=ut.update(E),Tt=E.material;if(Y&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Ft.copy(E.boundingSphere.center)):(Mt.boundingSphere===null&&Mt.computeBoundingSphere(),Ft.copy(Mt.boundingSphere.center)),Ft.applyMatrix4(E.matrixWorld).applyMatrix4(vt)),Array.isArray(Tt)){let Ot=Mt.groups;for(let te=0,he=Ot.length;te<he;te++){let Lt=Ot[te],ue=Tt[Lt.materialIndex];ue&&ue.visible&&A.push(E,Mt,ue,K,Ft.z,Lt,k)}}else Tt.visible&&A.push(E,Mt,Tt,K,Ft.z,null,k)}}}let St=E.children;for(let Pt=0,Mt=St.length;Pt<Mt;Pt++)tr(St[Pt],k,K,Y)}function er(E,k,K,Y){let{opaque:$,transmissive:St,transparent:Pt}=E;w.setupLightsView(K),pt===!0&&et.setGlobalState(I.clippingPlanes,K),Y&&_t.viewport(rt.copy(Y)),$.length>0&&Ss($,k,K),St.length>0&&Ss(St,k,K),Pt.length>0&&Ss(Pt,k,K),_t.buffers.depth.setTest(!0),_t.buffers.depth.setMask(!0),_t.buffers.color.setMask(!0),_t.setPolygonOffset(!1)}function Ms(E,k,K,Y){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[Y.id]===void 0){let Lt=re.has("EXT_color_buffer_half_float")||re.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[Y.id]=new Cn(1,1,{generateMipmaps:!0,type:Lt?Qn:En,minFilter:Fi,samples:Math.max(4,ve.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:de.workingColorSpace})}let St=w.state.transmissionRenderTarget[Y.id],Pt=Y.viewport||rt;St.setSize(Pt.z*I.transmissionResolutionScale,Pt.w*I.transmissionResolutionScale);let Mt=I.getRenderTarget(),Tt=I.getActiveCubeFace(),Ot=I.getActiveMipmapLevel();I.setRenderTarget(St),I.getClearColor(j),yt=I.getClearAlpha(),yt<1&&I.setClearColor(16777215,.5),I.clear(),Qt&&N.render(K);let te=I.toneMapping;I.toneMapping=di;let he=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),w.setupLightsView(Y),pt===!0&&et.setGlobalState(I.clippingPlanes,Y),Ss(E,K,Y),Wt.updateMultisampleRenderTarget(St),Wt.updateRenderTargetMipmap(St),re.has("WEBGL_multisampled_render_to_texture")===!1){let Lt=!1;for(let ue=0,ke=k.length;ue<ke;ue++){let Ee=k[ue],{object:be,geometry:Qe,material:Dt,group:dn}=Ee;if(Dt.side===Ge&&be.layers.test(Y.layers)){let xe=Dt.side;Dt.side=Ke,Dt.needsUpdate=!0,Fe(be,K,Y,Qe,Dt,dn),Dt.side=xe,Dt.needsUpdate=!0,Lt=!0}}Lt===!0&&(Wt.updateMultisampleRenderTarget(St),Wt.updateRenderTargetMipmap(St))}I.setRenderTarget(Mt,Tt,Ot),I.setClearColor(j,yt),he!==void 0&&(Y.viewport=he),I.toneMapping=te}function Ss(E,k,K){let Y=k.isScene===!0?k.overrideMaterial:null;for(let $=0,St=E.length;$<St;$++){let Pt=E[$],{object:Mt,geometry:Tt,group:Ot}=Pt,te=Pt.material;te.allowOverride===!0&&Y!==null&&(te=Y),Mt.layers.test(K.layers)&&Fe(Mt,k,K,Tt,te,Ot)}}function Fe(E,k,K,Y,$,St){F!==null&&$.isNodeMaterial&&F.setObject(E,$),E.onBeforeRender(I,k,K,Y,$,St),E.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),$.onBeforeRender(I,k,K,Y,E,St),$.transparent===!0&&$.side===Ge&&$.forceSinglePass===!1?($.side=Ke,$.needsUpdate=!0,I.renderBufferDirect(K,k,Y,$,E,St),$.side=ls,$.needsUpdate=!0,I.renderBufferDirect(K,k,Y,$,E,St),$.side=Ge):I.renderBufferDirect(K,k,Y,$,E,St),E.onAfterRender(I,k,K,Y,$,St)}function ze(E){let k=0;for(let K of E)K.texture!==null&&k++;return k}function qi(E,k,K){k.isScene!==!0&&(k=se);let Y=kt.get(E),$=w.state.lights,St=w.state.shadowsArray,Pt=$.state.version,Mt=st.getParameters(E,$.state,St,k,K,w.state.lightProbeGridArray),Tt=st.getProgramCacheKey(Mt),Ot=Y.programs;Y.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?k.environment:null,Y.fog=k.fog;let te=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;Y.envMap=C.get(E.envMap||Y.environment,te),Y.envMapRotation=Y.environment!==null&&E.envMap===null?k.environmentRotation:E.envMapRotation,Ot===void 0&&(E.addEventListener("dispose",Yt),Ot=new Map,Y.programs=Ot,Y.programVariants=new Map);let he=Ot.get(Tt);if(he!==void 0){if(Y.currentProgram===he&&Y.lightsStateVersion===Pt)return pd(E,Mt),he}else Mt.uniforms=st.getUniforms(E),F!==null&&E.isNodeMaterial&&F.build(E,K,Mt),E.onBeforeCompile(Mt,I),he=st.acquireProgram(Mt,Tt),Ot.set(Tt,he),Y.uniforms=Mt.uniforms;let Lt=Y.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Lt.clippingPlanes=et.uniform),pd(E,Mt),Y.needsLights=pm(E),Y.lightsStateVersion=Pt,Y.needsLights&&(Lt.ambientLightColor.value=$.state.ambient,Lt.lightProbe.value=$.state.probe,Lt.sunLights.value=$.state.sun,Lt.sunLightShadows.value=$.state.sunShadow,Lt.directionalLights.value=$.state.directional,Lt.directionalLightShadows.value=$.state.directionalShadow,Lt.spotLights.value=$.state.spot,Lt.spotLightShadows.value=$.state.spotShadow,Lt.rectAreaLights.value=$.state.rectArea,Lt.ltc_1.value=$.state.rectAreaLTC1,Lt.ltc_2.value=$.state.rectAreaLTC2,Lt.pointLights.value=$.state.point,Lt.pointLightShadows.value=$.state.pointShadow,Lt.hemisphereLights.value=$.state.hemi,Lt.sunShadowMatrix.value=$.state.sunShadowMatrix,Lt.sunShadowCascade.value=$.state.sunShadowCascade,Lt.directionalShadowMatrix.value=$.state.directionalShadowMatrix,Lt.spotLightMatrix.value=$.state.spotLightMatrix,Lt.spotLightMap.value=$.state.spotLightMap,Lt.pointShadowMatrix.value=$.state.pointShadowMatrix),Y.numLightProbeGrids=ze(w.state.lightProbeGridArray),Y.currentProgram=he,Y.uniformsList=null,he}function Mo(E,k,K,Y,$){let St=kt.get(E),Pt=St.currentProgram.id+","+Y+","+$,Mt=St.programVariants.get(Pt);return Mt===void 0?(Mt=qi(E,k,K),St.programVariants.set(Pt,Mt)):(St.currentProgram=Mt,St.uniformsList=null,St.outputColorSpace=Y,St.toneMapping=$),Mt}function aa(E){if(E.uniformsList===null){let k=E.currentProgram.getUniforms();E.uniformsList=Gr.seqWithValue(k.seq,E.uniforms)}return E.uniformsList}function pd(E,k){let K=kt.get(E);K.outputColorSpace=k.outputColorSpace,K.batching=k.batching,K.batchingColor=k.batchingColor,K.instancing=k.instancing,K.instancingColor=k.instancingColor,K.instancingMorph=k.instancingMorph,K.skinning=k.skinning,K.morphTargets=k.morphTargets,K.morphNormals=k.morphNormals,K.morphColors=k.morphColors,K.morphTargetsCount=k.morphTargetsCount,K.numClippingPlanes=k.numClippingPlanes,K.numIntersection=k.numClipIntersection,K.vertexAlphas=k.vertexAlphas,K.vertexTangents=k.vertexTangents,K.toneMapping=k.toneMapping}function dm(E,k,K,Y,$){k.isScene!==!0&&(k=se),Wt.resetTextureUnits();let St=k.fog,Pt=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial?k.environment:null,Mt=ot===null?I.outputColorSpace:ot.isXRRenderTarget===!0?ot.texture.colorSpace:de.workingColorSpace,Tt=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial&&!Y.envMap||Y.isMeshPhongMaterial&&!Y.envMap,Ot=C.get(Y.envMap||Pt,Tt),te=Y.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,he=!!K.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Lt=!!K.morphAttributes.position,ue=!!K.morphAttributes.normal,ke=!!K.morphAttributes.color,Ee=di;Y.toneMapped&&(ot===null||ot.isXRRenderTarget===!0)&&(Ee=I.toneMapping);let be=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,Qe=be!==void 0?be.length:0,Dt=kt.get(Y),dn=w.state.lights;if(pt===!0&&(Ct===!0||E!==nt)){let Le=E===nt&&Y.id===Z;et.setState(Y,E,Le)}let xe=!1,bs=!1;Y.version===Dt.__version?Dt.needsLights&&Dt.lightsStateVersion!==dn.state.version||$.isBatchedMesh&&Dt.batching===!1||!$.isBatchedMesh&&Dt.batching===!0||$.isBatchedMesh&&Dt.batchingColor===!0&&$._colorsTexture===null||$.isBatchedMesh&&Dt.batchingColor===!1&&$._colorsTexture!==null||$.isInstancedMesh&&Dt.instancing===!1||!$.isInstancedMesh&&Dt.instancing===!0||$.isSkinnedMesh&&Dt.skinning===!1||!$.isSkinnedMesh&&Dt.skinning===!0||$.isInstancedMesh&&Dt.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&Dt.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&Dt.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&Dt.instancingMorph===!1&&$.morphTexture!==null||Dt.envMap!==Ot||Y.fog===!0&&Dt.fog!==St||Dt.numClippingPlanes!==void 0&&(Dt.numClippingPlanes!==et.numPlanes||Dt.numIntersection!==et.numIntersection)||Dt.vertexAlphas!==te||Dt.vertexTangents!==he||Dt.morphTargets!==Lt||Dt.morphNormals!==ue||Dt.morphColors!==ke||Dt.morphTargetsCount!==Qe||Dt.numLightProbeGrids!==ze(w.state.lightProbeGridArray)?xe=!0:(Dt.outputColorSpace!==Mt||Dt.toneMapping!==Ee)&&(bs=!0):(xe=!0,Dt.__version=Y.version);let tn=Dt.currentProgram;(xe===!0||bs===!0)&&(tn=bs===!0?Mo(Y,k,$,Mt,Ee):qi(Y,k,$),F&&Y.isNodeMaterial&&F.onUpdateProgram(Y,tn,Dt));let So=!1,Yi=!1,Es=!1,me=tn.getUniforms(),Je=Dt.uniforms;if(_t.useProgram(tn.program)&&(So=!0,Yi=!0,Es=!0),Y.id!==Z&&(Z=Y.id,Yi=!0),So||nt!==E){_t.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),me.setValue(z,"projectionMatrix",E.projectionMatrix),me.setValue(z,"viewMatrix",E.matrixWorldInverse);let Ye=me.map.cameraPosition;Ye!==void 0&&Ye.setValue(z,Kt.setFromMatrixPosition(E.matrixWorld)),ve.logarithmicDepthBuffer&&me.setValue(z,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&me.setValue(z,"isOrthographic",E.isOrthographicCamera===!0),nt!==E&&(nt=E,Yi=!0,Es=!0)}if(Dt.needsLights&&(dn.state.sunShadowMap.length>0&&me.setValue(z,"sunShadowMap",dn.state.sunShadowMap,Wt),dn.state.directionalShadowMap.length>0&&me.setValue(z,"directionalShadowMap",dn.state.directionalShadowMap,Wt),dn.state.spotShadowMap.length>0&&me.setValue(z,"spotShadowMap",dn.state.spotShadowMap,Wt),dn.state.pointShadowMap.length>0&&me.setValue(z,"pointShadowMap",dn.state.pointShadowMap,Wt)),$.isSkinnedMesh){me.setOptional(z,$,"bindMatrix"),me.setOptional(z,$,"bindMatrixInverse");let Le=$.skeleton;Le&&(Le.boneTexture===null&&Le.computeBoneTexture(),me.setValue(z,"boneTexture",Le.boneTexture,Wt))}$.isBatchedMesh&&(me.setOptional(z,$,"batchingTexture"),me.setValue(z,"batchingTexture",$._matricesTexture,Wt),me.setOptional(z,$,"batchingIdTexture"),me.setValue(z,"batchingIdTexture",$._indirectTexture,Wt),me.setOptional(z,$,"batchingColorTexture"),$._colorsTexture!==null&&me.setValue(z,"batchingColorTexture",$._colorsTexture,Wt));let Xn=K.morphAttributes;if((Xn.position!==void 0||Xn.normal!==void 0||Xn.color!==void 0)&&M.update($,K,tn),(Yi||Dt.receiveShadow!==$.receiveShadow)&&(Dt.receiveShadow=$.receiveShadow,me.setValue(z,"receiveShadow",$.receiveShadow)),(Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial)&&Y.envMap===null&&k.environment!==null&&(Je.envMapIntensity.value=k.environmentIntensity),Je.dfgLUT!==void 0&&(Je.dfgLUT.value=dv()),Yi){if(me.setValue(z,"toneMappingExposure",I.toneMappingExposure),Dt.needsLights&&fm(Je,Es),St&&Y.fog===!0&&mt.refreshFogUniforms(Je,St),mt.refreshMaterialUniforms(Je,Y,bt,Ht,w.state.transmissionRenderTarget[E.id]),Dt.needsLights&&Dt.numLightProbeGrids>0){let Le=y,Ye=0;for(let Ti of w.state.lightProbeGridArray)Ti.texture!==null&&(Le.textures[Ye]=Ti.texture,Le.min[Ye]=Ti.boundingBox.min,Le.max[Ye]=Ti.boundingBox.max,Le.resolution[Ye]=Ti.resolution,Ye++);for(let Ti in Le)Le[Ti].length=Ye;Je.probesSH.value=Le.textures,Je.probesMin.value=Le.min,Je.probesMax.value=Le.max,Je.probesResolution.value=Le.resolution}Gr.upload(z,aa(Dt),Je,Wt)}if(Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(Gr.upload(z,aa(Dt),Je,Wt),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&me.setValue(z,"center",$.center),me.setValue(z,"modelViewMatrix",$.modelViewMatrix),me.setValue(z,"normalMatrix",$.normalMatrix),me.setValue(z,"modelMatrix",$.matrixWorld),Y.uniformsGroups!==void 0){let Le=Y.uniformsGroups;for(let Ye=0,Ti=Le.length;Ye<Ti;Ye++){let gd=Le[Ye];it.update(gd,tn),it.bind(gd,tn)}}return tn}function fm(E,k){E.ambientLightColor.needsUpdate=k,E.lightProbe.needsUpdate=k,E.sunLights.needsUpdate=k,E.sunLightShadows.needsUpdate=k,E.directionalLights.needsUpdate=k,E.directionalLightShadows.needsUpdate=k,E.pointLights.needsUpdate=k,E.pointLightShadows.needsUpdate=k,E.spotLights.needsUpdate=k,E.spotLightShadows.needsUpdate=k,E.rectAreaLights.needsUpdate=k,E.hemisphereLights.needsUpdate=k}function pm(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return W},this.getRenderTarget=function(){return ot},this.setRenderTargetTextures=function(E,k,K){let Y=kt.get(E);Y.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),kt.get(E.texture).__webglTexture=k,kt.get(E.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:K,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,k){let K=kt.get(E);K.__webglFramebuffer=k,K.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(E,k=0,K=0){ot=E,X=k,W=K;let Y=null,$=!1,St=!1;if(E){let Mt=kt.get(E);if(Mt.__useDefaultFramebuffer!==void 0){_t.bindFramebuffer(z.FRAMEBUFFER,Mt.__webglFramebuffer),rt.copy(E.viewport),Rt.copy(E.scissor),zt=E.scissorTest,_t.viewport(rt),_t.scissor(Rt),_t.setScissorTest(zt),Z=-1;return}else if(Mt.__webglFramebuffer===void 0)Wt.setupRenderTarget(E);else if(Mt.__hasExternalTextures)Wt.rebindTextures(E,kt.get(E.texture).__webglTexture,kt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let te=E.depthTexture;if(Mt.__boundDepthTexture!==te){if(te!==null&&kt.has(te)&&(E.width!==te.image.width||E.height!==te.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Wt.setupDepthRenderbuffer(E)}}let Tt=E.texture;(Tt.isData3DTexture||Tt.isDataArrayTexture||Tt.isCompressedArrayTexture)&&(St=!0);let Ot=kt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Ot[k])?Y=Ot[k][K]:Y=Ot[k],$=!0):E.samples>0&&Wt.useMultisampledRTT(E)===!1?Y=kt.get(E).__webglMultisampledFramebuffer:Array.isArray(Ot)?Y=Ot[K]:Y=Ot,rt.copy(E.viewport),Rt.copy(E.scissor),zt=E.scissorTest}else rt.copy(Ut).multiplyScalar(bt).floor(),Rt.copy(ee).multiplyScalar(bt).floor(),zt=ie;if(K!==0&&(Y=H),_t.bindFramebuffer(z.FRAMEBUFFER,Y)&&_t.drawBuffers(E,Y),_t.viewport(rt),_t.scissor(Rt),_t.setScissorTest(zt),$){let Mt=kt.get(E.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+k,Mt.__webglTexture,K)}else if(St){let Mt=k;for(let Tt=0;Tt<E.textures.length;Tt++){let Ot=kt.get(E.textures[Tt]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+Tt,Ot.__webglTexture,K,Mt)}}else if(E!==null&&K!==0){let Mt=kt.get(E.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Mt.__webglTexture,K)}Z=-1};function md(E){let k=kt.get(E);return(k.__readFormat!==E.format||k.__readType!==E.type)&&(k.__readFormat=E.format,k.__readType=E.type,k.__formatReadable=ve.textureFormatReadable(E.format),k.__typeReadable=ve.textureTypeReadable(E.type)),k}this.readRenderTargetPixels=function(E,k,K,Y,$,St,Pt,Mt=0){if(!(E&&E.isWebGLRenderTarget)){$t("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Tt=kt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Pt!==void 0&&(Tt=Tt[Pt],Array.isArray(Tt)&&(Tt=Tt[0])),Tt){_t.bindFramebuffer(z.FRAMEBUFFER,Tt);try{let Ot=E.textures[Mt],te=Ot.format,he=Ot.type;E.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Mt);let Lt=md(Ot);if(Lt.__formatReadable===!1){$t("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Lt.__typeReadable===!1){$t("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=E.width-Y&&K>=0&&K<=E.height-$&&z.readPixels(k,K,Y,$,B.convert(te),B.convert(he),St)}finally{let Ot=ot!==null?kt.get(ot).__webglFramebuffer:null;_t.bindFramebuffer(z.FRAMEBUFFER,Ot)}}},this.readRenderTargetPixelsAsync=async function(E,k,K,Y,$,St,Pt,Mt=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Tt=kt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Pt!==void 0&&(Tt=Tt[Pt],Array.isArray(Tt)&&(Tt=Tt[0])),Tt)if(k>=0&&k<=E.width-Y&&K>=0&&K<=E.height-$){_t.bindFramebuffer(z.FRAMEBUFFER,Tt);let Ot=E.textures[Mt],te=Ot.format,he=Ot.type;E.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Mt);let Lt=md(Ot);if(Lt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Lt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ue=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,ue),z.bufferData(z.PIXEL_PACK_BUFFER,St.byteLength,z.STREAM_READ),z.readPixels(k,K,Y,$,B.convert(te),B.convert(he),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null);let ke=ot!==null?kt.get(ot).__webglFramebuffer:null;_t.bindFramebuffer(z.FRAMEBUFFER,ke);let Ee=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await Bf(z,Ee,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,ue),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,St),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(ue),z.deleteSync(Ee),St}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,k=null,K=0){let Y=Math.pow(2,-K),$=Math.floor(E.image.width*Y),St=Math.floor(E.image.height*Y),Pt=k!==null?k.x:0,Mt=k!==null?k.y:0;Wt.setTexture2D(E,0),z.copyTexSubImage2D(z.TEXTURE_2D,K,0,0,Pt,Mt,$,St),_t.unbindTexture()},this.copyTextureToTexture=function(E,k,K=null,Y=null,$=0,St=0){let Pt,Mt,Tt,Ot,te,he,Lt,ue,ke,Ee=E.isCompressedTexture?E.mipmaps[St]:E.image;if(K!==null)Pt=K.max.x-K.min.x,Mt=K.max.y-K.min.y,Tt=K.isBox3?K.max.z-K.min.z:1,Ot=K.min.x,te=K.min.y,he=K.isBox3?K.min.z:0;else{let me=Math.pow(2,-$);Pt=Math.floor(Ee.width*me),Mt=Math.floor(Ee.height*me),E.isDataArrayTexture?Tt=Ee.depth:E.isData3DTexture?Tt=Math.floor(Ee.depth*me):Tt=1,Ot=0,te=0,he=0}Y!==null?(Lt=Y.x,ue=Y.y,ke=Y.z):(Lt=0,ue=0,ke=0);let be=B.convert(k.format),Qe=B.convert(k.type),Dt;k.isData3DTexture?(Wt.setTexture3D(k,0),Dt=z.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(Wt.setTexture2DArray(k,0),Dt=z.TEXTURE_2D_ARRAY):(Wt.setTexture2D(k,0),Dt=z.TEXTURE_2D),_t.activeTexture(z.TEXTURE0),_t.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,k.flipY),_t.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),_t.pixelStorei(z.UNPACK_ALIGNMENT,k.unpackAlignment);let dn=_t.getParameter(z.UNPACK_ROW_LENGTH),xe=_t.getParameter(z.UNPACK_IMAGE_HEIGHT),bs=_t.getParameter(z.UNPACK_SKIP_PIXELS),tn=_t.getParameter(z.UNPACK_SKIP_ROWS),So=_t.getParameter(z.UNPACK_SKIP_IMAGES);_t.pixelStorei(z.UNPACK_ROW_LENGTH,Ee.width),_t.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Ee.height),_t.pixelStorei(z.UNPACK_SKIP_PIXELS,Ot),_t.pixelStorei(z.UNPACK_SKIP_ROWS,te),_t.pixelStorei(z.UNPACK_SKIP_IMAGES,he);let Yi=E.isDataArrayTexture||E.isData3DTexture,Es=k.isDataArrayTexture||k.isData3DTexture;if(E.isDepthTexture){let me=kt.get(E),Je=kt.get(k),Xn=kt.get(me.__renderTarget),Le=kt.get(Je.__renderTarget);_t.bindFramebuffer(z.READ_FRAMEBUFFER,Xn.__webglFramebuffer),_t.bindFramebuffer(z.DRAW_FRAMEBUFFER,Le.__webglFramebuffer);for(let Ye=0;Ye<Tt;Ye++)Yi&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,kt.get(E).__webglTexture,$,he+Ye),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,kt.get(k).__webglTexture,St,ke+Ye)),z.blitFramebuffer(Ot,te,Ot+Pt,te+Mt,Lt,ue,Lt+Pt,ue+Mt,z.DEPTH_BUFFER_BIT,z.NEAREST);_t.bindFramebuffer(z.READ_FRAMEBUFFER,null),_t.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if($!==0||E.isRenderTargetTexture||kt.has(E)){let me=kt.get(E),Je=kt.get(k);_t.bindFramebuffer(z.READ_FRAMEBUFFER,P),_t.bindFramebuffer(z.DRAW_FRAMEBUFFER,G);for(let Xn=0;Xn<Tt;Xn++)Yi?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,me.__webglTexture,$,he+Xn):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,me.__webglTexture,$),Es?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Je.__webglTexture,St,ke+Xn):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Je.__webglTexture,St),$!==0?z.blitFramebuffer(Ot,te,Ot+Pt,te+Mt,Lt,ue,Lt+Pt,ue+Mt,z.COLOR_BUFFER_BIT,z.NEAREST):Es?z.copyTexSubImage3D(Dt,St,Lt,ue,ke+Xn,Ot,te,Pt,Mt):z.copyTexSubImage2D(Dt,St,Lt,ue,Ot,te,Pt,Mt);_t.bindFramebuffer(z.READ_FRAMEBUFFER,null),_t.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else Es?E.isDataTexture||E.isData3DTexture?z.texSubImage3D(Dt,St,Lt,ue,ke,Pt,Mt,Tt,be,Qe,Ee.data):k.isCompressedArrayTexture?z.compressedTexSubImage3D(Dt,St,Lt,ue,ke,Pt,Mt,Tt,be,Ee.data):z.texSubImage3D(Dt,St,Lt,ue,ke,Pt,Mt,Tt,be,Qe,Ee):E.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,St,Lt,ue,Pt,Mt,be,Qe,Ee.data):E.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,St,Lt,ue,Ee.width,Ee.height,be,Ee.data):z.texSubImage2D(z.TEXTURE_2D,St,Lt,ue,Pt,Mt,be,Qe,Ee);_t.pixelStorei(z.UNPACK_ROW_LENGTH,dn),_t.pixelStorei(z.UNPACK_IMAGE_HEIGHT,xe),_t.pixelStorei(z.UNPACK_SKIP_PIXELS,bs),_t.pixelStorei(z.UNPACK_SKIP_ROWS,tn),_t.pixelStorei(z.UNPACK_SKIP_IMAGES,So),St===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0&&z.generateMipmap(Dt),_t.unbindTexture()},this.initRenderTarget=function(E){kt.get(E).__webglFramebuffer===void 0&&Wt.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Wt.setTextureCube(E,0):E.isData3DTexture?Wt.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Wt.setTexture2DArray(E,0):Wt.setTexture2D(E,0),_t.unbindTexture()},this.resetState=function(){X=0,W=0,ot=null,_t.reset(),V.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return On}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=de._getDrawingBufferColorSpace(t),e.unpackColorSpace=de._getUnpackColorSpace()}};var fv={Box3:Sn,BoxGeometry:Pn,BufferAttribute:Oe,BufferGeometry:fe,CanvasTexture:In,CapsuleGeometry:Ds,CatmullRomCurve3:ns,CircleGeometry:es,Color:It,ConeGeometry:ui,CylinderGeometry:we,DoubleSide:Ge,EdgesGeometry:Ua,ExtrudeGeometry:Us,Float32BufferAttribute:Vt,Group:Ue,IcosahedronGeometry:is,InstancedMesh:zn,LatheGeometry:Xa,LineBasicMaterial:Jn,LineSegments:Di,Matrix4:ce,Mesh:Nt,MeshBasicMaterial:gn,MeshStandardMaterial:ge,Object3D:Re,OctahedronGeometry:qa,PlaneGeometry:bn,Quaternion:Mn,RingGeometry:Fs,SRGBColorSpace:De,Shape:kn,SphereGeometry:rn,TorusGeometry:Ui,TubeGeometry:Bs,Vector2:ht,Vector3:D};function Pp(i,t){let e=null,n=window.SYLA&&SYLA.key&&SYLA.key();return n&&import(new URL("../site/trofei3d.js",import.meta.url).href).then(r=>{e=r.stand(fv,n),e&&(i.add(e.g),window.__leg=n)}).catch(()=>{}),(s,r)=>{e&&(t(e.g,r,s),e.tick(s))}}var _n=i=>i.trim().split(/\s*[|\n]\s*/),Lp={2:{1:_n("\u043A\u0456\u0442|\u0441\u043E\u043C|\u0440\u0430\u043A|\u043B\u0456\u0441|\u043C\u0430\u043A|\u043E\u043A\u043E|\u0434\u0443\u0431|\u0441\u0430\u0434|\u043B\u0443\u043A|\u0441\u0456\u043A|\u0434\u0456\u043C|\u043D\u0456\u0441|\u0440\u043E\u0442|\u0441\u043E\u043D|\u0434\u0438\u043C|\u043C\u0435\u0434|\u0441\u0438\u0440|\u043B\u0435\u0432|\u043A\u0438\u0442|\u043B\u0438\u043D|\u0440\u0443\u043A\u0430|\u043D\u043E\u0433\u0430|\u043C\u0430\u043C\u0430|\u0442\u0430\u0442\u043E|\u0432\u043E\u0434\u0430|\u043B\u0456\u0442\u043E|\u043D\u0435\u0431\u043E|\u0441\u043E\u0432\u0430|\u0433\u043E\u0440\u0430|\u0437\u0438\u043C\u0430|\u0440\u0438\u0431\u0430|\u0432\u0443\u0434\u043A\u0430|\u0447\u043E\u0432\u0435\u043D|\u0440\u0430\u043D\u043E\u043A|\u0441\u043E\u043D\u0446\u0435|\u043C\u0456\u0441\u0442\u043E|\u043F\u0430\u0440\u043A|\u043F\u0435\u0440\u043E|\u0440\u043E\u0441\u0430|\u0436\u0430\u0431\u0430|\u043A\u043E\u0437\u0430|\u043B\u0438\u0441|\u0437\u0443\u0431|\u0441\u0442\u0456\u043B|\u043A\u043B\u0430\u0441|\u0443\u0440\u043E\u043A|\u043F\u0435\u043D\u0430\u043B|\u043B\u0438\u043C\u043E\u043D|\u0445\u043C\u0430\u0440\u0430|\u0432\u0435\u0441\u043D\u0430|\u043F\u0456\u0441\u043E\u043A|\u043E\u0437\u0435\u0440\u043E|\u043A\u0430\u0447\u043A\u0430|\u0445\u0432\u0438\u043B\u044F|\u043A\u0443\u0449|\u0432\u0456\u0442\u0435\u0440|\u043D\u0438\u0442\u043A\u0430|\u0441\u043B\u043E\u043D|\u0442\u0438\u0433\u0440|\u0432\u0435\u0434\u043C\u0456\u0434\u044C"),3:_n("\u0441\u0438\u043D\u0454 \u043D\u0435\u0431\u043E|\u0442\u0438\u0445\u0438\u0439 \u0440\u0430\u043D\u043E\u043A|\u043C\u043E\u043A\u0440\u0438\u0439 \u043F\u0456\u0441\u043E\u043A|\u043C\u0430\u043B\u0438\u0439 \u043E\u043A\u0443\u043D\u044C|\u0440\u0443\u0434\u0430 \u043B\u0438\u0441\u0438\u0446\u044F|\u0441\u0442\u0430\u0440\u0438\u0439 \u0434\u0443\u0431|\u0442\u0435\u043F\u043B\u0438\u0439 \u0432\u0456\u0442\u0435\u0440|\u0434\u043E\u0432\u0433\u0430 \u0432\u0443\u0434\u043A\u0430|\u0441\u043E\u043D\u043D\u0435 \u043E\u0437\u0435\u0440\u043E|\u0431\u0456\u043B\u0438\u0439 \u043B\u0435\u043B\u0435\u043A\u0430|\u0441\u043C\u0430\u0447\u043D\u0438\u0439 \u043F\u0438\u0440\u0456\u0433|\u0441\u0456\u0440\u0438\u0439 \u043A\u0456\u0442|\u0436\u043E\u0432\u0442\u0438\u0439 \u043B\u0438\u0441\u0442|\u0437\u0435\u043B\u0435\u043D\u0430 \u0436\u0430\u0431\u0430|\u0442\u0435\u043C\u043D\u0430 \u0445\u043C\u0430\u0440\u0430|\u0431\u0456\u043B\u0430 \u0445\u0432\u0438\u043B\u044F|\u043D\u043E\u0432\u0438\u0439 \u0447\u043E\u0432\u0435\u043D|\u0434\u043E\u0431\u0440\u0430 \u043C\u0430\u043C\u0430|\u0440\u0430\u043D\u043D\u044F \u0440\u043E\u0441\u0430|\u0441\u0438\u043D\u044F \u0440\u0456\u0447\u043A\u0430|\u0432\u0435\u043B\u0438\u043A\u0438\u0439 \u043A\u0438\u0442|\u043C\u0430\u043B\u0430 \u0440\u0438\u0431\u043A\u0430|\u0442\u0435\u043F\u043B\u0438\u0439 \u0434\u043E\u0449|\u0448\u0432\u0438\u0434\u043A\u0438\u0439 \u0437\u0430\u0454\u0446\u044C"),5:_n("\u043C\u0430\u043C\u0430 \u0432\u0430\u0440\u0438\u0442\u044C \u044E\u0448\u043A\u0443|\u0442\u0430\u0442\u043E \u043D\u0435\u0441\u0435 \u0432\u0443\u0434\u043A\u0443|\u043A\u0456\u0442 \u0441\u043F\u0438\u0442\u044C \u043D\u0430 \u0441\u043E\u043D\u0446\u0456|\u0436\u0430\u0431\u0430 \u0441\u0438\u0434\u0438\u0442\u044C \u043D\u0430 \u043B\u0438\u0441\u0442\u0456|\u043A\u0430\u0447\u043A\u0430 \u043F\u043B\u0438\u0432\u0435 \u0434\u043E \u0431\u0435\u0440\u0435\u0433\u0430|\u0441\u043E\u043D\u0446\u0435 \u0433\u0440\u0456\u0454 \u0432\u043E\u0434\u0443|\u0432\u0456\u0442\u0435\u0440 \u0436\u0435\u043D\u0435 \u0445\u0432\u0438\u043B\u044E|\u0434\u0456\u0442\u0438 \u0439\u0434\u0443\u0442\u044C \u0434\u043E \u0440\u0456\u0447\u043A\u0438|\u0441\u043E\u043C \u0436\u0438\u0432\u0435 \u043D\u0430 \u0434\u043D\u0456|\u043C\u0438 \u043B\u043E\u0432\u0438\u043C\u043E \u0440\u0438\u0431\u0443|\u043B\u0435\u043B\u0435\u043A\u0430 \u0441\u0442\u043E\u0457\u0442\u044C \u0443 \u0442\u0440\u0430\u0432\u0456|\u0447\u043E\u0432\u0435\u043D \u043F\u043B\u0438\u0432\u0435 \u043F\u043E \u0440\u0456\u0447\u0446\u0456|\u0440\u0430\u043A \u0445\u043E\u0432\u0430\u0454\u0442\u044C\u0441\u044F \u0432 \u043D\u043E\u0440\u0456|\u0431\u0430\u0431\u0443\u0441\u044F \u043F\u0435\u0447\u0435 \u043F\u0438\u0440\u0456\u0433|\u0434\u043E\u0449 \u043F\u0430\u0434\u0430\u0454 \u043D\u0430 \u043B\u0438\u0441\u0442\u044F|\u0437\u0430\u0454\u0446\u044C \u0431\u0456\u0436\u0438\u0442\u044C \u0434\u043E \u043B\u0456\u0441\u0443|\u043D\u0430 \u043D\u0435\u0431\u0456 \u0431\u0456\u043B\u0430 \u0445\u043C\u0430\u0440\u0430|\u0443 \u043A\u043B\u0430\u0441\u0456 \u0442\u0438\u0445\u043E|\u043C\u0438 \u043C\u0430\u043B\u044E\u0454\u043C\u043E \u043C\u043E\u0440\u0435|\u0441\u043E\u0431\u0430\u043A\u0430 \u043B\u044E\u0431\u0438\u0442\u044C \u0432\u043E\u0434\u0443")},3:{1:_n("\u0441\u0442\u0430\u0432\u043E\u043A|\u0432\u0443\u0434\u043A\u0430|\u043F\u043B\u0456\u0442\u043A\u0430|\u043E\u043A\u0443\u043D\u044C|\u0431\u0435\u0440\u0435\u0433|\u0432\u0435\u0441\u043B\u043E|\u043A\u0430\u0447\u043A\u0430|\u0433\u0430\u0447\u043E\u043A|\u0442\u0440\u0430\u0432\u0430|\u0445\u0432\u0438\u043B\u044F|\u0447\u043E\u0432\u0435\u043D|\u043F\u0456\u0441\u043E\u043A|\u0440\u0430\u043D\u043E\u043A|\u0436\u0430\u0431\u0430|\u043C\u0456\u0441\u0442|\u043B\u0456\u043B\u0456\u044F|\u043E\u0437\u0435\u0440\u043E|\u0432\u0456\u0442\u0435\u0440|\u0440\u0456\u0447\u043A\u0430|\u043A\u0430\u0440\u0430\u0441\u044C|\u0441\u043E\u043D\u0446\u0435|\u0445\u043C\u0430\u0440\u0430|\u0434\u043E\u0449\u0438\u043A|\u043C\u0456\u0441\u0442\u043E\u043A|\u044F\u043A\u0456\u0440|\u043C\u0430\u044F\u043A|\u0441\u0456\u0442\u043A\u0430|\u0440\u0438\u0431\u0430|\u0449\u0443\u043A\u0430|\u043A\u043E\u0440\u043E\u043F|\u043B\u0435\u043B\u0435\u043A\u0430|\u0447\u0430\u043F\u043B\u044F|\u043A\u0430\u043B\u044E\u0436\u0430|\u0440\u044E\u043A\u0437\u0430\u043A|\u0437\u043E\u0448\u0438\u0442|\u0448\u043A\u043E\u043B\u0430|\u0434\u043E\u0448\u043A\u0430|\u043C\u0438\u0448\u043A\u0430|\u0435\u043A\u0440\u0430\u043D|\u043F\u0430\u043F\u043A\u0430|\u0431\u0443\u043A\u0432\u0430|\u0441\u043B\u043E\u0432\u043E|\u043A\u0430\u0437\u043A\u0430|\u043C'\u044F\u0447|\u043F'\u044F\u0442\u044C|\u0441\u0456\u043C'\u044F|\u043F\u043E\u0434\u0432\u0456\u0440'\u044F|\u0434\u0436\u0435\u0440\u0435\u043B\u043E|\u043A\u043E\u0440\u0430\u0431\u0435\u043B\u044C|\u043A\u043E\u043C\u0430\u0440|\u0431\u0434\u0436\u043E\u043B\u0430|\u043C\u0456\u0441\u044F\u0446\u044C|\u0437\u0456\u0440\u043A\u0430|\u0432\u0435\u0447\u0456\u0440|\u043B\u0456\u0442\u0435\u0440\u0430|\u043F\u0435\u043D\u0430\u043B|\u043A\u0440\u0435\u0439\u0434\u0430|\u043B\u0456\u043D\u0456\u0439\u043A\u0430|\u0431\u0443\u0440\u044F\u043A|\u043E\u0433\u0456\u0440\u043E\u043A"),3:_n("\u0442\u0438\u0445\u0430 \u0432\u043E\u0434\u0430|\u0441\u0438\u043D\u044F \u0440\u0456\u0447\u043A\u0430|\u0437\u0435\u043B\u0435\u043D\u0438\u0439 \u043B\u0438\u0441\u0442|\u043C\u043E\u043A\u0440\u0438\u0439 \u0447\u043E\u0432\u0435\u043D|\u0434\u043E\u0432\u0433\u0430 \u0432\u0443\u0434\u043A\u0430|\u0448\u0432\u0438\u0434\u043A\u0438\u0439 \u043E\u043A\u0443\u043D\u044C|\u0440\u0430\u043D\u043D\u044F \u0437\u043E\u0440\u044F|\u0441\u0440\u0456\u0431\u043D\u0430 \u043F\u043B\u0456\u0442\u043A\u0430|\u0432\u0438\u0441\u043E\u043A\u0438\u0439 \u0431\u0435\u0440\u0435\u0433|\u0433\u043B\u0438\u0431\u043E\u043A\u0430 \u044F\u043C\u0430|\u0441\u0442\u0430\u0440\u0438\u0439 \u043C\u0456\u0441\u0442|\u0431\u0456\u043B\u0430 \u043B\u0456\u043B\u0456\u044F|\u0441\u0432\u0456\u0436\u0438\u0439 \u0432\u0456\u0442\u0435\u0440|\u043C\u0430\u043B\u0438\u0439 \u043A\u0430\u0440\u0430\u0441\u044C|\u0433\u0443\u0441\u0442\u0430 \u0442\u0440\u0430\u0432\u0430|\u0440\u0443\u0434\u0430 \u043B\u0438\u0441\u0438\u0446\u044F|\u0436\u043E\u0432\u0442\u0438\u0439 \u043F\u0456\u0441\u043E\u043A|\u0442\u0435\u043C\u043D\u0430 \u0445\u043C\u0430\u0440\u0430|\u0441\u0438\u043B\u044C\u043D\u0430 \u0445\u0432\u0438\u043B\u044F|\u043C\u0456\u0446\u043D\u0438\u0439 \u044F\u043A\u0456\u0440|\u044F\u0441\u043A\u0440\u0430\u0432\u0438\u0439 \u043C\u0430\u044F\u043A|\u043C\u043E\u043A\u0440\u0435 \u0432\u0435\u0441\u043B\u043E|\u043F\u0435\u0440\u0448\u0430 \u043A\u0440\u0430\u043F\u043B\u044F|\u0434\u0430\u043B\u0435\u043A\u0438\u0439 \u0433\u0440\u0456\u043C|\u0440\u0438\u0431\u0430\u043B\u044C\u0441\u044C\u043A\u0430 \u0441\u0456\u0442\u043A\u0430|\u0432\u0435\u0441\u0435\u043B\u0430 \u0441\u0456\u043C'\u044F|\u043F'\u044F\u0442\u044C \u0447\u043E\u0432\u043D\u0456\u0432|\u0442\u0435\u043F\u043B\u0438\u0439 \u0432\u0435\u0447\u0456\u0440"),5:_n("\u0440\u0438\u0431\u0430\u043B\u043A\u0430 \u0432\u0441\u0442\u0430\u0454 \u0440\u0430\u043D\u043E|\u043E\u043A\u0443\u043D\u044C \u0445\u043E\u0432\u0430\u0454\u0442\u044C\u0441\u044F \u0432 \u043E\u0447\u0435\u0440\u0435\u0442\u0456|\u0432\u043E\u0434\u0430 \u0431\u043B\u0438\u0449\u0438\u0442\u044C \u043D\u0430 \u0441\u043E\u043D\u0446\u0456|\u043D\u0430\u0434 \u0440\u0456\u0447\u043A\u043E\u044E \u043B\u0435\u0442\u0438\u0442\u044C \u0447\u0430\u043F\u043B\u044F|\u0442\u0430\u0442\u043E \u0432\u0437\u044F\u0432 \u043D\u043E\u0432\u0443 \u0432\u0443\u0434\u043A\u0443|\u043C\u0438 \u0441\u0438\u0434\u0438\u043C\u043E \u043D\u0430 \u0431\u0435\u0440\u0435\u0437\u0456|\u043F\u043E\u043F\u043B\u0430\u0432\u0435\u0446\u044C \u043F\u0456\u0440\u043D\u0443\u0432 \u043F\u0456\u0434 \u0432\u043E\u0434\u0443|\u043A\u0430\u0440\u0430\u0441\u044C \u043B\u044E\u0431\u0438\u0442\u044C \u0442\u0435\u043F\u043B\u0443 \u0432\u043E\u0434\u0443|\u0441\u043E\u043D\u0446\u0435 \u0441\u0445\u043E\u0434\u0438\u0442\u044C \u043D\u0430\u0434 \u043B\u0456\u0441\u043E\u043C|\u0447\u043E\u0432\u0435\u043D \u0433\u043E\u0439\u0434\u0430\u0454\u0442\u044C\u0441\u044F \u043D\u0430 \u0445\u0432\u0438\u043B\u044F\u0445|\u0436\u0430\u0431\u0430 \u0441\u0442\u0440\u0438\u0431\u043D\u0443\u043B\u0430 \u0443 \u0432\u043E\u0434\u0443|\u0432\u0456\u0442\u0435\u0440 \u0433\u043E\u0439\u0434\u0430\u0454 \u043E\u0447\u0435\u0440\u0435\u0442|\u0440\u0438\u0431\u043A\u0438 \u043B\u044E\u0431\u043B\u044F\u0442\u044C \u0447\u0438\u0441\u0442\u0443 \u0432\u043E\u0434\u0443|\u043C\u0438 \u043F\u0440\u0438\u0431\u0440\u0430\u043B\u0438 \u0441\u043C\u0456\u0442\u0442\u044F \u043D\u0430 \u0431\u0435\u0440\u0435\u0437\u0456|\u0431\u0430\u0431\u0443\u0441\u044F \u043F\u0435\u0447\u0435 \u043F\u0438\u0440\u0456\u0433 \u0437 \u044F\u0431\u043B\u0443\u043A\u0430\u043C\u0438|\u043D\u0430 \u0443\u0440\u043E\u0446\u0456 \u043C\u0438 \u0434\u0440\u0443\u043A\u0443\u0454\u043C\u043E \u0441\u043B\u043E\u0432\u0430|\u043C\u0438\u0448\u043A\u0430 \u043B\u0435\u0436\u0438\u0442\u044C \u0431\u0456\u043B\u044F \u043A\u043B\u0430\u0432\u0456\u0430\u0442\u0443\u0440\u0438|\u043C'\u044F\u0447 \u0443\u043F\u0430\u0432 \u0443 \u043A\u0430\u043B\u044E\u0436\u0443|\u043A\u0430\u0447\u043A\u0430 \u0432\u0435\u0434\u0435 \u043C\u0430\u043B\u0438\u0445 \u043A\u0430\u0447\u0435\u043D\u044F\u0442|\u043D\u0430\u0434 \u043E\u0437\u0435\u0440\u043E\u043C \u0441\u0432\u0456\u0442\u0438\u0442\u044C \u043C\u0456\u0441\u044F\u0446\u044C|\u0443 \u0440\u044E\u043A\u0437\u0430\u043A\u0443 \u043B\u0435\u0436\u0438\u0442\u044C \u043F\u0435\u043D\u0430\u043B|\u043B\u0435\u043B\u0435\u043A\u0430 \u043F\u043E\u0432\u0435\u0440\u043D\u0443\u0432\u0441\u044F \u0434\u043E\u0434\u043E\u043C\u0443")},4:{1:_n("\u043E\u0437\u0435\u0440\u043E|\u0431\u0435\u0440\u0435\u0433|\u0440\u0438\u0431\u0430\u043B\u043A\u0430|\u043F\u043E\u043F\u043B\u0430\u0432\u0435\u0446\u044C|\u0447\u043E\u0432\u0435\u043D|\u0432\u0435\u0441\u043B\u043E|\u0445\u0432\u0438\u043B\u044F|\u0442\u0443\u043C\u0430\u043D|\u0441\u0432\u0456\u0442\u0430\u043D\u043E\u043A|\u043E\u0447\u0435\u0440\u0435\u0442|\u0433\u0430\u0447\u043E\u043A|\u043F\u043B\u0456\u0442\u043A\u0430|\u043A\u0430\u0440\u0430\u0441\u044C|\u043A\u043E\u0440\u043E\u043F|\u0449\u0443\u043A\u0430|\u0441\u0443\u0434\u0430\u043A|\u043B\u044F\u0449|\u0447\u0430\u043F\u043B\u044F|\u0447\u0430\u0439\u043A\u0430|\u043B\u0430\u0441\u0442\u0456\u0432\u043A\u0430|\u0432\u0456\u0442\u0435\u0440|\u0445\u043C\u0430\u0440\u0430|\u0434\u043E\u0449\u0438\u043A|\u0441\u043E\u043D\u0446\u0435|\u043C\u0456\u0441\u0442\u043E\u043A|\u043A\u043E\u0440\u0430\u0431\u0435\u043B\u044C|\u043F\u0440\u0438\u0441\u0442\u0430\u043D\u044C|\u043C\u0430\u044F\u043A|\u044F\u043A\u0456\u0440|\u0432\u0456\u0442\u0440\u0438\u043B\u043E|\u043A\u0430\u043F\u0456\u0442\u0430\u043D|\u043A\u043E\u043C\u0430\u043D\u0434\u0430|\u043A\u043B\u0430\u0432\u0456\u0448\u0430|\u0435\u043A\u0440\u0430\u043D|\u043F\u0430\u043F\u043A\u0430|\u0444\u0430\u0439\u043B|\u043C\u0430\u043B\u044E\u043D\u043E\u043A|\u0442\u0435\u043A\u0441\u0442|\u0441\u043B\u0430\u0439\u0434|\u043A\u0443\u0440\u0441\u043E\u0440|\u043C\u0438\u0448\u043A\u0430|\u043A\u043D\u043E\u043F\u043A\u0430|\u0432\u0456\u043A\u043D\u043E|\u043F\u0430\u043C'\u044F\u0442\u044C|\u043A\u043E\u043C\u043F'\u044E\u0442\u0435\u0440|\u0437\u0432'\u044F\u0437\u043E\u043A|\u043F'\u044F\u0442\u043D\u0438\u0446\u044F|\u043F\u043E\u0434\u0432\u0456\u0440'\u044F|\u043C'\u044F\u0442\u0430|\u0434\u0436\u0435\u0440\u0435\u043B\u043E|\u0434\u0437\u0432\u043E\u043D\u0438\u043A|\u0449\u043E\u0434\u0435\u043D\u043D\u0438\u043A|\u0437\u0430\u0432\u0434\u0430\u043D\u043D\u044F|\u043F\u0456\u0434\u043A\u0430\u0437\u043A\u0430|\u0440\u044E\u043A\u0437\u0430\u043A|\u043F\u0456\u0434\u0440\u0443\u0447\u043D\u0438\u043A|\u0437\u043E\u0448\u0438\u0442|\u043F\u0435\u0440\u0435\u0440\u0432\u0430|\u0434\u0440\u0443\u0437\u0456|\u043F\u0430\u0440\u043E\u043C"),3:_n("\u041E\u043A\u0443\u043D\u044C \u043A\u043B\u044E\u0454.|\u0422\u0438\u0445\u0430 \u0432\u043E\u0434\u0430.|\u0420\u0430\u043D\u043E\u043A \u043D\u0430 \u043E\u0437\u0435\u0440\u0456.|\u041F\u043E\u043F\u043B\u0430\u0432\u0435\u0446\u044C \u0442\u043E\u043D\u0435.|\u041F\u043B\u0456\u0442\u043A\u0430 \u0441\u0440\u0456\u0431\u043D\u0430.|\u0422\u044F\u0433\u043D\u0438 \u0441\u0438\u043B\u044C\u043D\u0456\u0448\u0435!|\u0427\u0430\u043F\u043B\u044F \u043B\u0435\u0442\u0438\u0442\u044C.|\u0425\u0432\u0438\u043B\u044F \u0431\u0456\u0436\u0438\u0442\u044C.|\u0421\u043E\u043D\u0446\u0435 \u0441\u0445\u043E\u0434\u0438\u0442\u044C.|\u0412\u0443\u0434\u043A\u0430 \u0433\u043D\u0435\u0442\u044C\u0441\u044F.|\u0428\u0443\u043C\u0438\u0442\u044C \u043E\u0447\u0435\u0440\u0435\u0442.|\u0427\u0438\u0441\u0442\u0438\u0439 \u0441\u0442\u0430\u0432\u043E\u043A.|\u0411\u0456\u0442 \u043B\u043E\u0432\u0438\u0442\u044C \u0440\u0438\u0431\u0443.|\u041D\u0430\u0434 \u043E\u0437\u0435\u0440\u043E\u043C \u0442\u0443\u043C\u0430\u043D.|\u0429\u0443\u043A\u0430 \u043B\u044E\u0431\u0438\u0442\u044C \u0433\u043B\u0438\u0431\u0438\u043D\u0443.|\u0422\u0430\u0442\u043E \u0447\u0438\u0441\u0442\u0438\u0442\u044C \u0440\u0438\u0431\u0443.|\u0412\u0456\u0442\u0435\u0440 \u0436\u0435\u043D\u0435 \u0445\u0432\u0438\u043B\u0456.|\u041C\u0430\u044F\u043A \u0441\u0432\u0456\u0442\u0438\u0442\u044C \u044F\u0441\u043D\u043E.|\u042F\u043A\u0456\u0440 \u0442\u0440\u0438\u043C\u0430\u0454 \u0447\u043E\u0432\u0435\u043D.|\u0413\u0440\u0438\u043C\u0438\u0442\u044C \u0434\u0430\u043B\u0435\u043A\u0438\u0439 \u0433\u0440\u0456\u043C.|\u0427\u043E\u0432\u0435\u043D \u0456\u0434\u0435 \u0434\u043E \u0431\u0435\u0440\u0435\u0433\u0430.|\u0414\u043E\u0449 \u0441\u0442\u0443\u043A\u0430\u0454 \u043F\u043E \u0432\u043E\u0434\u0456.|\u0422\u0440\u0438\u043C\u0430\u0439 \u043C\u0456\u0446\u043D\u0456\u0448\u0435 \u043A\u0435\u0440\u043C\u043E!|\u0412\u0435\u0441\u043B\u0443\u0439 \u0448\u0432\u0438\u0434\u0448\u0435!|\u041B\u0456\u0445\u0442\u0430\u0440 \u0441\u0432\u0456\u0442\u0438\u0442\u044C \u0443 \u0442\u0443\u043C\u0430\u043D\u0456.|\u041A\u043E\u043C\u0430\u043D\u0434\u0430 \u043F\u0440\u0430\u0446\u044E\u0454 \u0440\u0430\u0437\u043E\u043C.|\u0425\u0432\u0438\u043B\u044F \u0445\u0438\u0442\u043D\u0443\u043B\u0430 \u0447\u043E\u0432\u0435\u043D.|\u0411\u0443\u0440\u044F \u0441\u043A\u043E\u0440\u043E \u043C\u0438\u043D\u0435."),5:_n("\u0412\u0440\u0430\u043D\u0446\u0456 \u043D\u0430\u0434 \u043E\u0437\u0435\u0440\u043E\u043C \u0441\u0442\u043E\u0457\u0442\u044C \u0433\u0443\u0441\u0442\u0438\u0439 \u0442\u0443\u043C\u0430\u043D.|\u0421\u043F\u0440\u0430\u0432\u0436\u043D\u0456\u0439 \u0440\u0438\u0431\u0430\u043B\u043A\u0430 \u043D\u0435 \u043F\u043E\u0441\u043F\u0456\u0448\u0430\u0454.|\u041A\u0430\u0440\u0430\u0441\u044C \u0445\u043E\u0432\u0430\u0454\u0442\u044C\u0441\u044F \u0441\u0435\u0440\u0435\u0434 \u043B\u0430\u0442\u0430\u0442\u0442\u044F.|\u0411\u0456\u043B\u044F \u0441\u0442\u0430\u0440\u043E\u0433\u043E \u043C\u0456\u0441\u0442\u043A\u0430 \u043A\u043B\u044E\u0454 \u0432\u0435\u043B\u0438\u043A\u0438\u0439 \u043E\u043A\u0443\u043D\u044C.|\u0414\u0456\u0434\u0443\u0441\u044C \u043D\u0430\u0432\u0447\u0438\u0432 \u043C\u0435\u043D\u0435 \u0432'\u044F\u0437\u0430\u0442\u0438 \u0433\u0430\u0447\u043E\u043A.|\u0421\u043E\u043D\u0446\u0435 \u0437\u043E\u043B\u043E\u0442\u0438\u0442\u044C \u0432\u043E\u0434\u0443 \u0432 \u0442\u0438\u0445\u0456\u0439 \u0437\u0430\u0442\u043E\u0446\u0456.|\u0429\u0443\u043A\u0430 \u0441\u0445\u043E\u043F\u0438\u043B\u0430 \u0431\u043B\u0435\u0448\u043D\u044E \u0431\u0456\u043B\u044F \u043E\u0447\u0435\u0440\u0435\u0442\u0443.|\u041C\u0438 \u0432\u0456\u0434\u043F\u0443\u0441\u0442\u0438\u043B\u0438 \u043C\u0430\u043B\u0443 \u0440\u0438\u0431\u043A\u0443 \u043D\u0430\u0437\u0430\u0434 \u0443 \u0440\u0456\u0447\u043A\u0443.|\u041F\u0456\u0434 \u0432\u0435\u0447\u0456\u0440 \u043D\u0430\u0434 \u0432\u043E\u0434\u043E\u044E \u043B\u0456\u0442\u0430\u044E\u0442\u044C \u043B\u0430\u0441\u0442\u0456\u0432\u043A\u0438.|\u0427\u0438\u0441\u0442\u0438\u0439 \u0431\u0435\u0440\u0435\u0433 \u0440\u0430\u0434\u0443\u0454 \u043A\u043E\u0436\u043D\u043E\u0433\u043E \u0440\u0438\u0431\u0430\u043B\u043A\u0443.|\u0427\u043E\u0432\u0435\u043D \u043F\u043E\u0432\u043E\u043B\u0456 \u043F\u043B\u0438\u0432\u0435 \u0434\u043E \u043E\u0441\u0442\u0440\u043E\u0432\u0430.|\u041F\u043E\u043F\u043B\u0430\u0432\u0435\u0446\u044C \u043B\u0435\u0434\u044C \u0433\u043E\u0439\u0434\u0430\u0454\u0442\u044C\u0441\u044F \u043D\u0430 \u0432\u043E\u0434\u0456.|\u0427\u0430\u0439\u043A\u0430 \u043A\u0440\u0443\u0436\u043B\u044F\u0454 \u043D\u0430\u0434 \u0442\u0438\u0445\u0438\u043C \u043F\u043B\u0435\u0441\u043E\u043C.|\u041C\u0438 \u043D\u0430\u043C\u0430\u043B\u044E\u0432\u0430\u043B\u0438 \u043E\u0437\u0435\u0440\u043E \u043D\u0430 \u043A\u043E\u043C\u043F'\u044E\u0442\u0435\u0440\u0456.|\u0424\u0430\u0439\u043B \u0437 \u043C\u0430\u043B\u044E\u043D\u043A\u043E\u043C \u043B\u0435\u0436\u0438\u0442\u044C \u0443 \u043C\u043E\u0457\u0439 \u043F\u0430\u043F\u0446\u0456.|\u041D\u0430 \u0441\u043B\u0430\u0439\u0434\u0456 \u044F \u0434\u043E\u0434\u0430\u0432 \u0444\u043E\u0442\u043E \u0432\u0435\u043B\u0438\u043A\u043E\u0457 \u0449\u0443\u043A\u0438.|\u041F\u0435\u0440\u0435\u0434 \u0441\u043D\u043E\u043C \u043C\u0438 \u0437\u0431\u0435\u0440\u0435\u0433\u043B\u0438 \u0432\u0441\u0456 \u0444\u0430\u0439\u043B\u0438.|\u041F\u0430\u043B\u044C\u0446\u0456 \u0437\u043D\u0430\u044E\u0442\u044C \u0441\u0432\u043E\u0457 \u043C\u0456\u0441\u0446\u044F \u043D\u0430 \u043A\u043B\u0430\u0432\u0456\u0430\u0442\u0443\u0440\u0456.|\u0414\u0438\u0432\u0438\u0441\u044C \u043D\u0430 \u0435\u043A\u0440\u0430\u043D, \u0430 \u043D\u0435 \u043D\u0430 \u043A\u043B\u0430\u0432\u0456\u0448\u0456.|\u041F\u0456\u0441\u043B\u044F \u0434\u043E\u0449\u0443 \u043D\u0430\u0434 \u0440\u0456\u0447\u043A\u043E\u044E \u0437'\u044F\u0432\u0438\u043B\u0430\u0441\u044C \u0432\u0435\u0441\u0435\u043B\u043A\u0430.|\u041C\u0438 \u0440\u0430\u0437\u043E\u043C \u043F\u0440\u0438\u0431\u0440\u0430\u043B\u0438 \u0441\u043C\u0456\u0442\u0442\u044F \u043D\u0430 \u0431\u0435\u0440\u0435\u0437\u0456.|\u0421\u0442\u0430\u0440\u0438\u0439 \u0447\u043E\u0432\u0435\u043D \u0432\u0456\u0434\u043F\u043E\u0447\u0438\u0432\u0430\u0454 \u043F\u0456\u0434 \u0432\u0435\u0440\u0431\u043E\u044E.")},5:{1:_n("\u043F\u0430\u0440\u043E\u043B\u044C|\u043F\u0430\u043F\u043A\u0430|\u0444\u0430\u0439\u043B|\u043A\u0443\u0440\u0441\u043E\u0440|\u043C\u043E\u043D\u0456\u0442\u043E\u0440|\u0431\u0440\u0430\u0443\u0437\u0435\u0440|\u0441\u0430\u0439\u0442|\u043F\u043E\u0448\u0442\u0430|\u0441\u043B\u0430\u0439\u0434|\u043A\u043B\u0430\u0432\u0456\u0448\u0430|\u043F\u0440\u043E\u0431\u0456\u043B|\u043F\u0440\u0438\u043D\u0442\u0435\u0440|\u0441\u043A\u0430\u043D\u0435\u0440|\u0434\u0438\u0441\u043A|\u043F\u0430\u043C'\u044F\u0442\u044C|\u043A\u043E\u043C\u043F'\u044E\u0442\u0435\u0440|\u0437\u0432'\u044F\u0437\u043E\u043A|\u043C\u0435\u0440\u0435\u0436\u0430|\u0441\u0435\u0440\u0432\u0435\u0440|\u043F\u0440\u043E\u0433\u0440\u0430\u043C\u0430|\u0442\u0430\u0431\u043B\u0438\u0446\u044F|\u043C\u0430\u043B\u044E\u043D\u043E\u043A|\u043E\u0431'\u0454\u043A\u0442|\u043A\u043E\u043B\u043E\u043D\u043A\u0430|\u0435\u043A\u0440\u0430\u043D|\u044F\u0440\u043B\u0438\u043A|\u0432\u0456\u043A\u043D\u043E|\u043C\u0435\u043D\u044E|\u043A\u043E\u043C\u0430\u043D\u0434\u0430|\u043A\u043D\u043E\u043F\u043A\u0430|\u0432\u0443\u0434\u043A\u0430|\u043A\u043E\u0440\u043E\u043F|\u0449\u0443\u043A\u0430|\u043F\u043E\u043F\u043B\u0430\u0432\u0435\u0446\u044C|\u0441\u0432\u0456\u0442\u0430\u043D\u043E\u043A|\u043E\u0447\u0435\u0440\u0435\u0442|\u0440\u0438\u0431\u0430\u043B\u043A\u0430|\u0447\u043E\u0432\u0435\u043D|\u043F\u0440\u0438\u0441\u0442\u0430\u043D\u044C|\u043C\u0430\u044F\u043A|\u044F\u043A\u0456\u0440|\u0445\u0432\u0438\u043B\u044F|\u0432\u0456\u0442\u0435\u0440|\u043E\u0437\u0435\u0440\u043E|\u0431\u0435\u0440\u0435\u0433|\u0442\u0443\u0440\u043D\u0456\u0440|\u043B\u0456\u0445\u0442\u0430\u0440|\u0437\u0430\u0432\u0434\u0430\u043D\u043D\u044F|\u043F\u0456\u0434\u043A\u0430\u0437\u043A\u0430|\u0456\u043D\u0444\u043E\u0440\u043C\u0430\u0446\u0456\u044F|\u043F\u043E\u0432\u0456\u0434\u043E\u043C\u043B\u0435\u043D\u043D\u044F|\u0434\u043E\u043A\u0443\u043C\u0435\u043D\u0442|\u043F\u043E\u0441\u0438\u043B\u0430\u043D\u043D\u044F|\u043F\u043E\u0448\u0443\u043A|\u043A\u043E\u043F\u0456\u044F|\u0440\u044F\u0434\u043E\u043A|\u0430\u0431\u0437\u0430\u0446|\u0441\u0438\u043C\u0432\u043E\u043B|\u0440\u043E\u0437\u043A\u043B\u0430\u0434\u043A\u0430|\u0434\u0440\u0443\u043A\u0430\u0440\u043A\u0430"),3:_n("\u0424\u0430\u0439\u043B \u0437\u0431\u0435\u0440\u0456\u0433\u0441\u044F.|\u0420\u0438\u0431\u0430 \u043A\u043B\u044E\u0454!|\u041F\u0430\u043F\u043A\u0430 \u043F\u043E\u0440\u043E\u0436\u043D\u044F.|\u0411\u0456\u0442 \u043F\u0440\u0430\u0446\u044E\u0454.|\u041C\u0438\u0448\u0430 \u043A\u043B\u0430\u0446\u043D\u0443\u043B\u0430.|\u041D\u043E\u0432\u0438\u0439 \u0441\u043B\u0430\u0439\u0434.|\u0412\u0443\u0434\u043A\u0430 \u0433\u043E\u0442\u043E\u0432\u0430.|\u0421\u0430\u0439\u0442 \u0432\u0456\u0434\u043A\u0440\u0438\u0442\u043E.|\u041A\u0443\u0440\u0441\u043E\u0440 \u0431\u043B\u0438\u043C\u0430\u0454.|\u041B\u0438\u0441\u0442 \u043D\u0430\u0434\u0456\u0441\u043B\u0430\u043D\u043E.|\u0414\u0438\u0441\u043A \u0437\u0430\u043F\u043E\u0432\u043D\u0435\u043D\u043E.|\u0429\u0443\u043A\u0430 \u0431\u043B\u0438\u0437\u044C\u043A\u043E!|\u0429\u0443\u043A\u0430 \u0447\u0430\u0442\u0443\u0454 \u0431\u0456\u043B\u044F \u0431\u0435\u0440\u0435\u0433\u0430.|\u0411\u0440\u0430\u0443\u0437\u0435\u0440 \u0432\u0456\u0434\u043A\u0440\u0438\u0432\u0430\u0454 \u0441\u0430\u0439\u0442\u0438.|\u0420\u043E\u0431\u043E\u0442 \u0411\u0456\u0442 \u0440\u0430\u0445\u0443\u0454 \u0443\u043B\u043E\u0432.|\u041C\u043E\u043D\u0456\u0442\u043E\u0440 \u043F\u043E\u043A\u0430\u0437\u0443\u0454 \u0437\u043E\u0431\u0440\u0430\u0436\u0435\u043D\u043D\u044F.|\u041B\u044F\u0449 \u0442\u0440\u0438\u043C\u0430\u0454\u0442\u044C\u0441\u044F \u0433\u043B\u0438\u0431\u0438\u043D\u0438.|\u042F\u0440\u043B\u0438\u043A \u0432\u0456\u0434\u043A\u0440\u0438\u0432\u0430\u0454 \u043F\u0440\u043E\u0433\u0440\u0430\u043C\u0443.|\u041F\u0440\u0438\u043D\u0442\u0435\u0440 \u0434\u0440\u0443\u043A\u0443\u0454 \u0437\u0432\u0456\u0442.|\u0414\u043E\u043A\u0443\u043C\u0435\u043D\u0442 \u0442\u0440\u0435\u0431\u0430 \u0437\u0431\u0435\u0440\u0435\u0433\u0442\u0438.|\u0425\u0432\u0438\u043B\u044F \u0432\u0434\u0430\u0440\u0438\u043B\u0430 \u0432 \u0431\u043E\u0440\u0442.|\u041C\u0430\u044F\u043A \u043F\u043E\u0434\u0430\u0454 \u0441\u0438\u0433\u043D\u0430\u043B.|\u0417\u0432'\u044F\u0437\u043E\u043A \u0437 \u0431\u0435\u0440\u0435\u0433\u043E\u043C \u0454.|\u041B\u0456\u0445\u0442\u0430\u0440 \u0433\u043E\u0440\u0438\u0442\u044C \u0443 \u0442\u0435\u043C\u0440\u044F\u0432\u0456.|\u0412\u0456\u0442\u0435\u0440 \u0440\u0432\u0435 \u0432\u0456\u0442\u0440\u0438\u043B\u043E.|\u041A\u0430\u043F\u0456\u0442\u0430\u043D \u0442\u0440\u0438\u043C\u0430\u0454 \u043A\u0443\u0440\u0441.|\u041A\u043E\u043C\u0430\u043D\u0434\u0430 \u043D\u0435 \u0437\u0434\u0430\u0454\u0442\u044C\u0441\u044F.|\u0411\u0435\u0440\u0435\u0433 \u0443\u0436\u0435 \u0431\u043B\u0438\u0437\u044C\u043A\u043E!"),5:_n("\u041D\u0430\u0434\u0456\u0439\u043D\u0438\u0439 \u043F\u0430\u0440\u043E\u043B\u044C \u043C\u0430\u0454 \u0431\u0443\u0442\u0438 \u0434\u043E\u0432\u0433\u0438\u043C \u0456 \u0441\u043A\u043B\u0430\u0434\u043D\u0438\u043C.|\u0420\u0438\u0431\u0430\u043B\u043A\u0430 \u0442\u0438\u0445\u043E \u0441\u0438\u0434\u0438\u0442\u044C \u043D\u0430 \u0434\u0435\u0440\u0435\u0432'\u044F\u043D\u043E\u043C\u0443 \u043C\u0456\u0441\u0442\u043A\u0443.|\u041E\u043F\u0435\u0440\u0430\u0446\u0456\u0439\u043D\u0430 \u0441\u0438\u0441\u0442\u0435\u043C\u0430 \u043A\u0435\u0440\u0443\u0454 \u0440\u043E\u0431\u043E\u0442\u043E\u044E \u043A\u043E\u043C\u043F'\u044E\u0442\u0435\u0440\u0430.|\u041D\u0435 \u0432\u0456\u0434\u043A\u0440\u0438\u0432\u0430\u0439 \u043B\u0438\u0441\u0442\u0438 \u0432\u0456\u0434 \u043D\u0435\u0437\u043D\u0430\u0439\u043E\u043C\u0438\u0445 \u043B\u044E\u0434\u0435\u0439.|\u0411\u0456\u0442 \u0437\u0431\u0435\u0440\u0456\u0433 \u0444\u043E\u0442\u043E \u0443\u043B\u043E\u0432\u0443 \u0432 \u043E\u043A\u0440\u0435\u043C\u0443 \u043F\u0430\u043F\u043A\u0443.|\u0412\u0440\u0430\u043D\u0446\u0456 \u043D\u0430\u0434 \u043E\u0437\u0435\u0440\u043E\u043C \u043A\u0440\u0443\u0436\u043B\u044F\u044E\u0442\u044C \u0431\u0456\u043B\u0456 \u0447\u0430\u0439\u043A\u0438.|\u041F\u0435\u0440\u0435\u0432\u0456\u0440\u044F\u0439 \u0456\u043D\u0444\u043E\u0440\u043C\u0430\u0446\u0456\u044E \u0432 \u043A\u0456\u043B\u044C\u043A\u043E\u0445 \u0434\u0436\u0435\u0440\u0435\u043B\u0430\u0445.|\u0412\u0435\u043B\u0438\u043A\u0438\u0439 \u043A\u043E\u0440\u043E\u043F \u0434\u043E\u0432\u0433\u043E \u043D\u0435 \u0437\u0434\u0430\u0432\u0430\u0432\u0441\u044F \u0440\u0438\u0431\u0430\u043B\u0446\u0456.|\u0421\u0442\u0432\u043E\u0440\u044E\u0439 \u0440\u0435\u0437\u0435\u0440\u0432\u043D\u0456 \u043A\u043E\u043F\u0456\u0457 \u0432\u0430\u0436\u043B\u0438\u0432\u0438\u0445 \u0444\u0430\u0439\u043B\u0456\u0432.|\u0406\u043D\u0444\u043E\u0440\u043C\u0430\u0446\u0456\u044E \u0437\u0431\u0435\u0440\u0456\u0433\u0430\u044E\u0442\u044C \u0443 \u0444\u0430\u0439\u043B\u0430\u0445.|\u041F\u0430\u043F\u043A\u0438 \u0434\u043E\u043F\u043E\u043C\u0430\u0433\u0430\u044E\u0442\u044C \u043D\u0430\u0432\u0435\u0441\u0442\u0438 \u043B\u0430\u0434.|\u041A\u043E\u0440\u043E\u043F \u0432\u0438\u0440\u0438\u043D\u0443\u0432 \u0431\u0456\u043B\u044F \u0441\u0442\u0430\u0440\u043E\u0433\u043E \u043C\u0456\u0441\u0442\u043A\u0430.|\u041F\u043E\u0432\u0456\u0434\u043E\u043C\u043B\u0435\u043D\u043D\u044F \u043F\u0440\u0438\u0439\u0448\u043B\u043E \u043D\u0430 \u0435\u043B\u0435\u043A\u0442\u0440\u043E\u043D\u043D\u0443 \u043F\u043E\u0448\u0442\u0443.|\u0420\u0438\u0431\u0430\u043B\u043A\u0430 \u0437\u0430\u043F\u0438\u0441\u0430\u0432 \u0443\u043B\u043E\u0432 \u0443 \u0442\u0430\u0431\u043B\u0438\u0446\u044E.|\u0413\u0430\u0440\u043D\u0435 \u0444\u043E\u0442\u043E \u0443\u043B\u043E\u0432\u0443 \u043C\u043E\u0436\u043D\u0430 \u0432\u0441\u0442\u0430\u0432\u0438\u0442\u0438 \u0432 \u0434\u043E\u043A\u0443\u043C\u0435\u043D\u0442.|\u041D\u0430\u0437\u0432\u0430 \u0444\u0430\u0439\u043B\u0430 \u043C\u0430\u0454 \u043F\u0456\u0434\u043A\u0430\u0437\u0443\u0432\u0430\u0442\u0438, \u0449\u043E \u0432 \u043D\u044C\u043E\u043C\u0443.|\u0421\u043E\u043D\u0446\u0435 \u043F\u043E\u0432\u0456\u043B\u044C\u043D\u043E \u0441\u0456\u0434\u0430\u0454 \u0437\u0430 \u0434\u0430\u043B\u0435\u043A\u0438\u0439 \u043B\u0456\u0441.|\u0429\u0443\u043A\u0430 \u0445\u043E\u0432\u0430\u0454\u0442\u044C\u0441\u044F \u0442\u0430\u043C, \u0434\u0435 \u0433\u0443\u0441\u0442\u0438\u0439 \u043E\u0447\u0435\u0440\u0435\u0442.|\u041F\u0435\u0440\u0435\u0434 \u0434\u0440\u0443\u043A\u043E\u043C \u043F\u0435\u0440\u0435\u0433\u043B\u044F\u043D\u044C \u0434\u043E\u043A\u0443\u043C\u0435\u043D\u0442 \u0449\u0435 \u0440\u0430\u0437.|\u041D\u0435 \u043F\u043E\u0441\u043F\u0456\u0448\u0430\u0439, \u0442\u043E\u0447\u043D\u0456\u0441\u0442\u044C \u0432\u0430\u0436\u043B\u0438\u0432\u0456\u0448\u0430 \u0437\u0430 \u0448\u0432\u0438\u0434\u043A\u0456\u0441\u0442\u044C.|\u041A\u043E\u0448\u0438\u043A \u0437\u0431\u0435\u0440\u0456\u0433\u0430\u0454 \u0432\u0438\u0434\u0430\u043B\u0435\u043D\u0456 \u0444\u0430\u0439\u043B\u0438, \u043F\u043E\u043A\u0438 \u0439\u043E\u0433\u043E \u043D\u0435 \u043E\u0447\u0438\u0441\u0442\u044F\u0442\u044C.|\u041F\u043E\u0448\u0443\u043A \u0437\u043D\u0430\u0445\u043E\u0434\u0438\u0442\u044C \u0444\u0430\u0439\u043B \u0437\u0430 \u0447\u0430\u0441\u0442\u0438\u043D\u043E\u044E \u043D\u0430\u0437\u0432\u0438.")},6:{1:_n("\u0430\u043B\u0433\u043E\u0440\u0438\u0442\u043C|\u0446\u0438\u043A\u043B|\u0443\u043C\u043E\u0432\u0430|\u0437\u043C\u0456\u043D\u043D\u0430|\u0441\u043F\u0440\u0430\u0439\u0442|\u0441\u043A\u0440\u0438\u043F\u0442|\u043A\u043E\u043C\u0430\u043D\u0434\u0430|\u043F\u0440\u043E\u0433\u0440\u0430\u043C\u0430|\u043F\u0440\u043E\u0454\u043A\u0442|\u0441\u0446\u0435\u043D\u0430|\u0431\u043B\u043E\u043A|\u043F\u043E\u0434\u0456\u044F|\u043B\u0456\u0447\u0438\u043B\u044C\u043D\u0438\u043A|\u0437\u043D\u0430\u0447\u0435\u043D\u043D\u044F|\u0444\u043E\u0440\u043C\u0443\u043B\u0430|\u0442\u0430\u0431\u043B\u0438\u0446\u044F|\u043A\u043B\u0456\u0442\u0438\u043D\u043A\u0430|\u0441\u0442\u043E\u0432\u043F\u0435\u0446\u044C|\u0440\u044F\u0434\u043E\u043A|\u0434\u0456\u0430\u0433\u0440\u0430\u043C\u0430|\u043F\u0440\u0435\u0437\u0435\u043D\u0442\u0430\u0446\u0456\u044F|\u0441\u043B\u0430\u0439\u0434|\u0430\u043D\u0456\u043C\u0430\u0446\u0456\u044F|\u043C\u0430\u043A\u0435\u0442|\u043E\u0431'\u0454\u043A\u0442|\u043F\u0430\u043C'\u044F\u0442\u044C|\u0437\u0432'\u044F\u0437\u043E\u043A|\u043A\u043E\u043C\u043F'\u044E\u0442\u0435\u0440|\u043C\u0435\u0440\u0435\u0436\u0430|\u0437\u0430\u043F\u0438\u0442|\u043F\u043E\u0448\u0443\u043A|\u043F\u043E\u0441\u0438\u043B\u0430\u043D\u043D\u044F|\u0434\u0436\u0435\u0440\u0435\u043B\u043E|\u0434\u043E\u043A\u0443\u043C\u0435\u043D\u0442|\u0430\u0431\u0437\u0430\u0446|\u043A\u043E\u043B\u043E\u043D\u0442\u0438\u0442\u0443\u043B|\u0441\u043F\u0438\u0441\u043E\u043A|\u0441\u0442\u0438\u043B\u044C|\u0448\u0430\u0431\u043B\u043E\u043D|\u043A\u043E\u043F\u0456\u044F|\u0440\u0435\u0437\u0435\u0440\u0432|\u0449\u0443\u043A\u0430|\u043A\u043E\u0440\u043E\u043F|\u0441\u0443\u0434\u0430\u043A|\u0441\u0432\u0456\u0442\u0430\u043D\u043E\u043A|\u043E\u0447\u0435\u0440\u0435\u0442|\u043F\u043E\u043F\u043B\u0430\u0432\u0435\u0446\u044C|\u0442\u0443\u0440\u043D\u0456\u0440|\u043F\u0440\u0438\u0441\u0442\u0430\u043D\u044C|\u043C\u0430\u044F\u043A|\u0432\u0456\u0442\u0440\u0438\u043B\u043E|\u043B\u0456\u0445\u0442\u0430\u0440|\u043A\u0430\u043F\u0456\u0442\u0430\u043D|\u0435\u043A\u0456\u043F\u0430\u0436|\u0445\u0432\u0438\u043B\u044F|\u043F\u0435\u0440\u0435\u043C\u043E\u0433\u0430|\u0437\u0430\u0432\u0434\u0430\u043D\u043D\u044F|\u043F\u0456\u0434\u043A\u0430\u0437\u043A\u0430|\u0440\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442|\u043F\u043E\u043C\u0438\u043B\u043A\u0430"),3:_n("\u0410\u043B\u0433\u043E\u0440\u0438\u0442\u043C \u0432\u0438\u043A\u043E\u043D\u0430\u043D\u043E.|\u041A\u043B\u044E\u0454 \u043E\u043A\u0443\u043D\u044C!|\u0417\u043C\u0456\u043D\u043D\u0430 \u0437\u043C\u0456\u043D\u0438\u043B\u0430\u0441\u044C.|\u0426\u0438\u043A\u043B \u0437\u0430\u0432\u0435\u0440\u0448\u0435\u043D\u043E.|\u0423\u043C\u043E\u0432\u0430 \u0456\u0441\u0442\u0438\u043D\u043D\u0430.|\u0421\u043F\u0440\u0430\u0439\u0442 \u0440\u0443\u0445\u0430\u0454\u0442\u044C\u0441\u044F.|\u0411\u043B\u043E\u043A \u0432\u0441\u0442\u0430\u0432\u043B\u0435\u043D\u043E.|\u0422\u0430\u0431\u043B\u0438\u0446\u044F \u0433\u043E\u0442\u043E\u0432\u0430.|\u0424\u043E\u0440\u043C\u0443\u043B\u0430 \u043F\u0440\u0430\u0446\u044E\u0454.|\u0421\u043B\u0430\u0439\u0434 \u0434\u043E\u0434\u0430\u043D\u043E.|\u041A\u043E\u0434 \u0437\u0430\u043F\u0443\u0449\u0435\u043D\u043E.|\u041F\u043E\u043C\u0438\u043B\u043A\u0443 \u0437\u043D\u0430\u0439\u0434\u0435\u043D\u043E.|\u0417\u043C\u0456\u043D\u043D\u0430 \u0437\u0431\u0435\u0440\u0456\u0433\u0430\u0454 \u0437\u043D\u0430\u0447\u0435\u043D\u043D\u044F.|\u0423\u043C\u043E\u0432\u0430 \u043F\u0435\u0440\u0435\u0432\u0456\u0440\u044F\u0454, \u0447\u0438 \u043F\u0440\u0430\u0432\u0434\u0430 \u0446\u0435.|\u0420\u0438\u0431\u0430\u043B\u043A\u0430 \u0440\u0430\u0445\u0443\u0454 \u0443\u043B\u043E\u0432 \u0443 \u0442\u0430\u0431\u043B\u0438\u0446\u0456.|\u0410\u043B\u0433\u043E\u0440\u0438\u0442\u043C \u043C\u0430\u0454 \u0447\u0456\u0442\u043A\u0438\u0439 \u043F\u043E\u0440\u044F\u0434\u043E\u043A \u0434\u0456\u0439.|\u0414\u0456\u0430\u0433\u0440\u0430\u043C\u0430 \u043F\u043E\u043A\u0430\u0437\u0443\u0454 \u0434\u0430\u043D\u0456 \u043D\u0430\u043E\u0447\u043D\u043E.|\u0421\u043E\u043C \u0445\u043E\u0432\u0430\u0454\u0442\u044C\u0441\u044F \u043F\u0456\u0434 \u0441\u0442\u0430\u0440\u0438\u043C \u043A\u043E\u0440\u0447\u0435\u043C.|\u0425\u0432\u0438\u043B\u044F \u043D\u0430\u043A\u0440\u0438\u043B\u0430 \u043F\u0430\u043B\u0443\u0431\u0443.|\u041C\u0430\u044F\u043A \u0431\u043B\u0438\u043C\u0430\u0454 \u0437\u0430 \u0430\u043B\u0433\u043E\u0440\u0438\u0442\u043C\u043E\u043C.|\u041F\u043E\u043A\u0438 \u0445\u0432\u0438\u043B\u0456 \u0432\u0438\u0441\u043E\u043A\u0456, \u0442\u0440\u0438\u043C\u0430\u0439 \u043A\u0443\u0440\u0441.|\u042F\u043A\u0449\u043E \u0447\u0443\u0454\u0448 \u0433\u0440\u0456\u043C, \u0432\u0435\u0441\u043B\u0443\u0439 \u0434\u043E \u0431\u0435\u0440\u0435\u0433\u0430.|\u041B\u0456\u0445\u0442\u0430\u0440 \u0432\u0438\u0434\u043D\u043E \u0437\u0434\u0430\u043B\u0435\u043A\u0443.|\u0417\u0432'\u044F\u0437\u043E\u043A \u0437 \u0447\u043E\u0432\u043D\u043E\u043C \u0432\u0456\u0434\u043D\u043E\u0432\u043B\u0435\u043D\u043E.|\u041A\u0430\u043F\u0456\u0442\u0430\u043D \u043F\u0435\u0440\u0435\u0432\u0456\u0440\u0438\u0432 \u043F\u0440\u043E\u0433\u043D\u043E\u0437.|\u041A\u043E\u043C\u0430\u043D\u0434\u0430 \u0434\u0456\u0454 \u0437\u0430 \u043F\u043B\u0430\u043D\u043E\u043C.|\u0429\u0435 \u043A\u0456\u043B\u044C\u043A\u0430 \u043C\u0435\u0442\u0440\u0456\u0432 \u0434\u043E \u043F\u0440\u0438\u0441\u0442\u0430\u043D\u0456.|\u0428\u0442\u043E\u0440\u043C \u0443\u0449\u0443\u0445\u0430\u0454."),5:_n("\u0423\u043C\u043E\u0432\u0430 \u0432 \u0430\u043B\u0433\u043E\u0440\u0438\u0442\u043C\u0456 \u0434\u043E\u043F\u043E\u043C\u0430\u0433\u0430\u0454 \u0432\u0438\u0431\u0440\u0430\u0442\u0438 \u043F\u0440\u0430\u0432\u0438\u043B\u044C\u043D\u0443 \u0434\u0456\u044E.|\u0412\u0435\u043B\u0438\u043A\u0430 \u0449\u0443\u043A\u0430 \u043D\u0435\u0441\u043F\u043E\u0434\u0456\u0432\u0430\u043D\u043E \u0441\u0445\u043E\u043F\u0438\u043B\u0430 \u0431\u043B\u0435\u0448\u043D\u044E \u0431\u0456\u043B\u044F \u043E\u0447\u0435\u0440\u0435\u0442\u0443.|\u0415\u043B\u0435\u043A\u0442\u0440\u043E\u043D\u043D\u0430 \u0442\u0430\u0431\u043B\u0438\u0446\u044F \u0441\u0430\u043C\u0430 \u043E\u0431\u0447\u0438\u0441\u043B\u044E\u0454 \u0444\u043E\u0440\u043C\u0443\u043B\u0438 \u0439 \u0431\u0443\u0434\u0443\u0454 \u0434\u0456\u0430\u0433\u0440\u0430\u043C\u0438.|\u0414\u043E\u0441\u0432\u0456\u0434\u0447\u0435\u043D\u0438\u0439 \u0440\u0438\u0431\u0430\u043B\u043A\u0430 \u0437\u043D\u0430\u0454, \u0434\u0435 \u0440\u0438\u0431\u0430 \u0445\u043E\u0432\u0430\u0454\u0442\u044C\u0441\u044F \u0432\u0434\u0435\u043D\u044C.|\u0426\u0438\u043A\u043B \u0456\u0437 \u043B\u0456\u0447\u0438\u043B\u044C\u043D\u0438\u043A\u043E\u043C \u043F\u043E\u0432\u0442\u043E\u0440\u044E\u0454 \u0434\u0456\u0457 \u0437\u0430\u0434\u0430\u043D\u0443 \u043A\u0456\u043B\u044C\u043A\u0456\u0441\u0442\u044C \u0440\u0430\u0437\u0456\u0432.|\u0413\u0430\u0440\u043D\u0430 \u043F\u0440\u0435\u0437\u0435\u043D\u0442\u0430\u0446\u0456\u044F \u043C\u0430\u0454 \u043C\u0430\u043B\u043E \u0442\u0435\u043A\u0441\u0442\u0443 \u0439 \u0437\u0440\u043E\u0437\u0443\u043C\u0456\u043B\u0456 \u0441\u0445\u0435\u043C\u0438.|\u041D\u0430 \u0441\u0432\u0456\u0442\u0430\u043D\u043A\u0443 \u043D\u0430\u0434 \u0440\u0456\u0447\u043A\u043E\u044E \u0441\u0442\u0435\u043B\u0438\u0442\u044C\u0441\u044F \u0433\u0443\u0441\u0442\u0438\u0439 \u0431\u0456\u043B\u0438\u0439 \u0442\u0443\u043C\u0430\u043D.|\u041F\u0435\u0440\u0435\u0434 \u0442\u0438\u043C \u044F\u043A \u0437\u0430\u043F\u0443\u0441\u043A\u0430\u0442\u0438 \u043F\u0440\u043E\u0433\u0440\u0430\u043C\u0443, \u043F\u0435\u0440\u0435\u0432\u0456\u0440 \u0457\u0457 \u0430\u043B\u0433\u043E\u0440\u0438\u0442\u043C.|\u0414\u0430\u043D\u0456 \u0432 \u0442\u0430\u0431\u043B\u0438\u0446\u0456 \u043C\u043E\u0436\u043D\u0430 \u0441\u043E\u0440\u0442\u0443\u0432\u0430\u0442\u0438 \u0439 \u0444\u0456\u043B\u044C\u0442\u0440\u0443\u0432\u0430\u0442\u0438 \u0437\u0430 \u0443\u043C\u043E\u0432\u043E\u044E.|\u041F\u0440\u0435\u0437\u0435\u043D\u0442\u0430\u0446\u0456\u044F \u0441\u043A\u043B\u0430\u0434\u0430\u0454\u0442\u044C\u0441\u044F \u0437\u0456 \u0441\u043B\u0430\u0439\u0434\u0456\u0432.|\u0421\u043F\u0440\u0430\u0439\u0442 \u0432\u0438\u043A\u043E\u043D\u0443\u0454 \u043A\u043E\u043C\u0430\u043D\u0434\u0438 \u0437\u0456 \u0441\u043A\u0440\u0438\u043F\u0442\u0443.|\u0424\u043E\u0440\u043C\u0443\u043B\u0430 \u043F\u043E\u0447\u0438\u043D\u0430\u0454\u0442\u044C\u0441\u044F \u0437\u0456 \u0437\u043D\u0430\u043A\u0430 \u0440\u0456\u0432\u043D\u043E\u0441\u0442\u0456.|\u041A\u043E\u0440\u043E\u043F \u043F\u043E\u0432\u0456\u043B\u044C\u043D\u043E \u043F\u043B\u0438\u0432\u0435 \u043F\u0456\u0434 \u043B\u0430\u0442\u0430\u0442\u0442\u044F\u043C.|\u0414\u043B\u044F \u043F\u043E\u0448\u0443\u043A\u0443 \u0434\u043E\u0434\u0430\u0439 \u043A\u043B\u044E\u0447\u043E\u0432\u0456 \u0441\u043B\u043E\u0432\u0430.|\u041F\u0440\u043E\u0433\u0440\u0430\u043C\u0456\u0441\u0442 \u0448\u0443\u043A\u0430\u0454 \u043F\u043E\u043C\u0438\u043B\u043A\u0443 \u043A\u0440\u043E\u043A \u0437\u0430 \u043A\u0440\u043E\u043A\u043E\u043C.|\u0414\u043E\u0431\u0440\u0430 \u043D\u0430\u0437\u0432\u0430 \u0437\u043C\u0456\u043D\u043D\u043E\u0457 \u043F\u043E\u044F\u0441\u043D\u044E\u0454, \u0449\u043E \u0432 \u043D\u0456\u0439 \u043B\u0435\u0436\u0438\u0442\u044C.|\u0414\u0456\u0430\u0433\u0440\u0430\u043C\u0430 \u0434\u043E\u043F\u043E\u043C\u0430\u0433\u0430\u0454 \u043F\u043E\u043C\u0456\u0442\u0438\u0442\u0438 \u0442\u0435, \u0447\u043E\u0433\u043E \u043D\u0435 \u0432\u0438\u0434\u043D\u043E \u0432 \u0447\u0438\u0441\u043B\u0430\u0445.|\u0422\u043E\u0447\u043D\u0456 \u043F\u0430\u043B\u044C\u0446\u0456 \u0437 \u0447\u0430\u0441\u043E\u043C \u0441\u0442\u0430\u044E\u0442\u044C \u0456 \u0448\u0432\u0438\u0434\u043A\u0438\u043C\u0438.|\u0412\u043A\u0430\u0436\u0438 \u0434\u0436\u0435\u0440\u0435\u043B\u043E, \u044F\u043A\u0449\u043E \u0432\u0437\u044F\u0432 \u0447\u0443\u0436\u0438\u0439 \u043C\u0430\u043B\u044E\u043D\u043E\u043A.|\u041E\u0434\u0438\u043D \u0432\u0435\u043B\u0438\u043A\u0438\u0439 \u0430\u043B\u0433\u043E\u0440\u0438\u0442\u043C \u043B\u0435\u0433\u0448\u0435 \u0440\u043E\u0437\u0431\u0438\u0442\u0438 \u043D\u0430 \u043A\u0456\u043B\u044C\u043A\u0430 \u043C\u0435\u043D\u0448\u0438\u0445.|\u0421\u0443\u0434\u0430\u043A \u043F\u043E\u043B\u044E\u0454 \u0432\u0432\u0435\u0447\u0435\u0440\u0456, \u043A\u043E\u043B\u0438 \u0432\u043E\u0434\u0430 \u0441\u0442\u0430\u0454 \u0442\u0435\u043C\u043D\u043E\u044E.|\u041F\u0435\u0440\u0435\u0432\u0456\u0440 \u0440\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442, \u043F\u0435\u0440\u0448 \u043D\u0456\u0436 \u043F\u043E\u043A\u0430\u0437\u0430\u0442\u0438 \u0439\u043E\u0433\u043E \u043A\u043B\u0430\u0441\u0443.")}};var Fc={1:["\u{1F41F}","\u0417\u0433\u0440\u0430\u044F","\u0441\u043B\u043E\u0432\u0430"],3:["\u26C8\uFE0F","\u0428\u0442\u043E\u0440\u043C","\u043A\u043E\u0440\u043E\u0442\u043A\u0456 \u0444\u0440\u0430\u0437\u0438"],5:["\u{1F3C6}","\u0422\u0443\u0440\u043D\u0456\u0440","\u0440\u0435\u0447\u0435\u043D\u043D\u044F"]},Lu={2:15,3:25,4:40,5:55,6:70},mi=30,zi=(i,t,e,n)=>{let s=Math.abs(i)%100,r=s%10;return s>10&&s<20?n:r===1?t:r>1&&r<5?e:n},Xr=i=>String(Math.round(i*10)/10).replace(".",","),pv=i=>Math.floor(i/60)+":"+String(Math.floor(i%60)).padStart(2,"0"),ki=(i,t)=>i+Math.random()*(t-i),gi=(i,t,e)=>i+(t-i)*e;function Dp(i){let{scene:t,camera:e,FISH:n,ls:s,ui:r,SFX:a,$:l}=i,c=matchMedia("(prefers-reduced-motion:reduce)").matches,o=null,h=!1,u=()=>{let M=s.get("ryb-chas",null)||{};return M.runs=Array.isArray(M.runs)?M.runs:[],M.tl=M.tl||{},M},d=(M,R,O)=>u().runs.filter(B=>B.d===M&&B.k===R&&B.dev===O),f=()=>u().dev||(matchMedia("(pointer:coarse)").matches?"t":"k"),p=(M,R,O)=>d(M,R,O||f()).pop()||null;function v(M,R){let O=[],B="";return()=>{if(!O.length){O=Lp[R][M].slice();for(let V=O.length-1;V>0;V--){let it=Math.floor(Math.random()*(V+1));[O[V],O[it]]=[O[it],O[V]]}O[O.length-1]===B&&O.reverse()}return B=O.pop()}}let m=new Ue;m.visible=!1,t.add(m);let g=(M,R)=>new ge(Object.assign({color:M,roughness:.7},R||{})),_={},b=()=>e.aspect<1;function y(){if(_.net)return _.net;let M=new Ue,R=new zn(new rn(.13,12,8),g("#ffffff",{roughness:.45}),12),O=new ce;for(let it=0;it<12;it++){let lt=it/12*Math.PI*2;O.makeTranslation(Math.cos(lt)*.95,.05,Math.sin(lt)*.95),R.setMatrixAt(it,O),R.setColorAt(it,new It(it%2?"#ffffff":"#f03e3e"))}M.add(R);let B=new Nt(new Ui(.95,.05,8,40),g("#e8a04c"));B.rotation.x=Math.PI/2,M.add(B);let V=new Nt(new we(.93,.7,.5,24,4,!0),new gn({color:"#dff6ff",wireframe:!0,transparent:!0,opacity:.35}));return V.position.y=-.2,M.add(V),m.add(M),_.net=M}function A(M,R){let O=new kn;O.moveTo(-1.15,-.42),O.quadraticCurveTo(-1.28,0,-1.15,.42),O.quadraticCurveTo(.5,.62,1.5,0),O.quadraticCurveTo(.5,-.62,-1.15,-.42);let B=(it,lt,Q,J)=>{let dt=new Us(O,{depth:lt,bevelEnabled:!1,curveSegments:10});dt.rotateX(-Math.PI/2),dt.scale(it,1,it);let ct=dt.attributes.position;for(let le=0;le<ct.count;le++){let Be=.62+.38*Math.min(1,Math.max(0,ct.getY(le)/lt));ct.setX(le,ct.getX(le)*Be),ct.setZ(le,ct.getZ(le)*Be)}dt.computeVertexNormals();let Yt=new Nt(dt,g(J));return Yt.position.y=Q,Yt},V=new Ue;return V.add(B(1,.5,-.12,M),B(1.05,.1,.36,R),B(.9,.06,.41,"#8a5a33")),V}function w(){let M=["#e03131","#1971c2","#2f9e44","#f08c00"][(_.bn=(_.bn||0)+1)%4],R=new Ue,O=A(M,"#fff4e0");R.add(O);let B=new Nt(new we(.035,.045,1.5,8),g("#6b4423"));B.position.set(-.55,1.15,0),R.add(B);let V=new Nt(new Os((()=>{let J=new kn;return J.moveTo(0,0),J.lineTo(0,.95),J.quadraticCurveTo(.5,.5,.85,.05),J.closePath(),J})()),g("#fff8e7",{side:Ge,emissive:"#8a7f6a",emissiveIntensity:.8}));V.position.set(-.5,.85,0),R.add(V);let it=new Nt(new rn(.11,12,10),new gn({color:"#ffd43b"}));it.position.set(-.55,1.95,0),R.add(it);let lt=new Ps(new Qi({map:x(),color:"#ffd98a",transparent:!0,opacity:.75,depthWrite:!1,fog:!1}));lt.scale.setScalar(1.5),lt.position.copy(it.position),R.add(lt);let Q=[0,1,2].map(J=>{let dt=zt(n[[0,2,1][J]]);return dt.scale.setScalar(.48),dt.position.set(.62-J*.36,.62,J===1?.12:-.1),dt.rotation.set(.5,.5+J*.5,.12),R.add(dt),dt});return R.userData={fish:Q,bow:new D(1.4,.45,0)},m.add(R),R}function x(){if(_.gt)return _.gt;let M=document.createElement("canvas");M.width=M.height=64;let R=M.getContext("2d"),O=R.createRadialGradient(32,32,2,32,32,32);return O.addColorStop(0,"#fff"),O.addColorStop(.3,"rgba(255,255,255,.5)"),O.addColorStop(1,"rgba(255,255,255,0)"),R.fillStyle=O,R.fillRect(0,0,64,64),_.gt=new In(M)}function T(M,R){let O=new Ue,B=new Nt(new we(.42,.5,.3,16),g(R));O.add(B);let V=new Nt(new we(.035,.045,3.6,8),g("#f8f9fa",{roughness:.4}));V.position.y=1.8,O.add(V);let it=document.createElement("canvas");it.width=256,it.height=128;let lt=new In(it);lt.colorSpace=De;let Q=new bn(1.3,.65,10,1);Q.translate(.67,0,0);let J=new Nt(Q,new gn({map:lt,side:Ge,fog:!1}));return J.position.y=.6,O.add(J),O.userData={f:J,y:.6,base:Q.attributes.position.array.slice(),set(dt){if(O.userData.txt===dt)return;O.userData.txt=dt;let ct=it.getContext("2d");ct.fillStyle=R,ct.fillRect(0,0,256,128),ct.fillStyle="#fff",ct.textAlign="center",ct.font="800 "+(M.length>6?38:50)+"px Nunito, sans-serif",ct.fillText(M,128,50),ct.font="800 44px Nunito, sans-serif",ct.fillText(dt,128,104),lt.needsUpdate=!0}},m.add(O),O}function U(){if(_.rain)return _.rain;let M=c?70:280,R=new Float32Array(M*6);for(let V=0;V<M;V++)R[V*6]=ki(-9,9),R[V*6+1]=ki(0,9),R[V*6+2]=ki(-14,4);let O=new fe;O.setAttribute("position",new Oe(R,3));let B=new Di(O,new Jn({color:"#dbeafe",transparent:!0,opacity:0,fog:!1}));return B.frustumCulled=!1,m.add(B),_.rain=B}let I=i.env,L={top:I.top.clone(),hor:I.hor.clone(),fog:I.fog.clone(),deep:I.deep.clone(),shal:I.shal.clone(),sun:I.sun.intensity,hemi:I.hemi.intensity,cl:I.clouds.map(M=>M.material.color.clone())},F={top:new It("#26364a"),hor:new It("#7f8fa0"),fog:new It("#75879a"),deep:new It("#0a2431"),shal:new It("#1f5560"),cl:new It("#5b6878")},H=0,P=0,G=0,X=9;function W(M){if(Math.abs(P-H)<.001&&!G&&H<.001)return;H+=(P-H)*Math.min(1,M*1.4),P===0&&H<.004&&(H=0),G=Math.max(0,G-M*2.2);let R=G*.35;["top","hor","fog","deep","shal"].forEach(O=>{I[O].copy(L[O]).lerp(F[O],H)}),R&&(I.top.lerp(ot,R),I.hor.lerp(ot,R)),t.fog.color.copy(I.fog),I.sun.intensity=gi(L.sun,.7,H),I.hemi.intensity=gi(L.hemi,1.25,H)+R*2,I.clouds.forEach((O,B)=>O.material.color.copy(L.cl[B]).lerp(F.cl,H)),i.waves(1+H*(c?.5:1.25)),i.sunP.value=1-H*.97,_.rain&&(_.rain.material.opacity=Math.max(0,H-.35)*.75)}let ot=new It("#ffffff"),Z=new D,nt=new D,rt=new D,Rt={};function zt(M){let R=Rt[M.id]||(Rt[M.id]=i.makeFish(M,1)),O=R.userData;R.userData={};let B=R.clone();return R.userData=O,B.userData={tail:B.children[R.children.indexOf(R.userData.tail)],mouth:B.children[R.children.indexOf(R.userData.mouth)]},B}function j(){if(_.pool)return;let M={plitka:.62,karas:.62,okun:.62,zolota:.95,lyashch:1.1,korop:1.15,sudak:1.15,shchuka:.95,som:.7};_.pool=(o.d===5?["lyashch","korop","sudak","shchuka","lyashch","korop"]:["plitka","karas","okun","plitka","karas","okun","plitka","karas","okun","zolota"]).map((R,O)=>{let B=n.find(it=>it.id===R),V=zt(B);return V.userData.s0=M[R],m.add(V),{F:B,m:V,role:"off",t:0,ph:O*1.7,a:O/9*Math.PI*2}})}function yt(){_.pool&&(_.pool.forEach(M=>m.remove(M.m)),_.pool=null)}let wt=()=>b()?new D(1.15,0,.3):o&&o.d===5?new D(3.7,0,-3):new D(2.85,0,-.4);function Ht(M){let R=_.pool,O=V=>V.role!=="hook"&&V.role!=="fly"&&V.F.id==="zolota"==!!M,B;if(o.d===5){let V=R.filter(it=>O(it)&&o.kg>=it.F.w[0]&&o.kg<=it.F.w[1]);B=(V.length?V:R.filter(O)).sort((it,lt)=>lt.t-it.t)[0]}else{let V=R.filter(O);B=V.filter(it=>it.role==="shoal").sort((it,lt)=>lt.m.position.z-it.m.position.z)[0]||V.sort((it,lt)=>lt.t-it.t)[0]}return B?(B.role!=="shoal"&&(B.m.position.set(ki(-2,2),-.3,-9),B.m.scale.setScalar(.01)),B.role="hook",B.t=0,B.from=B.m.position.clone(),B):null}function bt(M){M&&(M.role="run",M.t=0,M.from=M.m.position.clone(),i.splash(M.m.position,26,.9),i.ring(M.m.position))}function Gt(M,R,O){let B=M.m,V=B.userData.s0;if(M.t+=R,B.visible=M.role!=="off",!B.visible)return;B.userData.tail.rotation.y=Math.sin(O*(M.role==="hook"?16:10)+M.ph)*.5;let it=V;if(M.role==="shoal"){let lt=M.a+O*.42,Q=b()?1.7:3.4,J=Math.cos(lt)*Q,dt=-5.2+Math.sin(lt)*1.9,ct=Math.sin(O*1.9+M.ph*2.3),Yt=Math.max(-.26,ct*.75-.05);Z.set(J,i.W(J,dt,O)+Yt,dt),B.position.lerp(Z,Math.min(1,R*(M.t<1.5?2.5:9))),B.rotation.set(0,Math.atan2(-Math.cos(lt)*1.9,-Math.sin(lt)*Q),Math.cos(O*1.9+M.ph*2.3)*.55)}else if(M.role==="hook"){let lt=Math.min(1,M.t/.35),Q=o&&o.text?o.pos/o.text.length:0,J=o&&o.d===5;rt.set(Math.sin(O*3)*.28,i.W(0,gi(-5,1.2,Q),O)+(J?.02:.08)+Math.sin(O*6)*.07,gi(J?-9:-4.4,b()?-.6:J?-2.6:.2,Q)),B.position.lerpVectors(M.from,rt,lt),lt<1&&(B.position.y+=Math.sin(lt*Math.PI)*.5),B.rotation.set(0,-Math.PI/2+.75+Math.sin(O*4)*.25,Math.sin(O*6)*.14),it=V*1.15}else if(M.role==="fly"){let lt=Math.min(1,M.t/.62),Q=wt();B.position.lerpVectors(M.from,Q,lt),B.position.y+=Math.sin(lt*Math.PI)*(o&&o.d===5?2.3:1.7),B.rotation.set(0,.2,gi(1,-1.1,lt)),it=V*1.15,lt>=1&&(M.role="net",M.t=0,i.splash(Q,14,.55))}else if(M.role==="net"){let lt=wt(),Q=O*1.5*(M.ph%2>1?1:-1)+M.ph;it=V*.62,B.position.set(lt.x+Math.cos(Q)*.5,i.W(lt.x,lt.z,O)+.03+Math.max(0,Math.sin(O*2.3+M.ph*3))*.28,lt.z+Math.sin(Q)*.5),B.rotation.set(0,-Q-(M.ph%2>1?Math.PI/2:-Math.PI/2),Math.cos(O*2.3+M.ph*3)*.35);let J=_.pool.filter(dt=>dt.role==="net");J.length>(o&&o.d===5?3:4)&&J.reduce((dt,ct)=>ct.t>dt.t?ct:dt)===M&&Se(M)}else if(M.role==="run"){let lt=Math.min(1,M.t/.9);B.position.set(M.from.x+(M.ph%2>1?4:-4)*lt,M.from.y+Math.sin(lt*Math.PI)*1.1-lt*.5,M.from.z-4*lt),B.rotation.set(0,M.ph%2>1?.5:Math.PI-.5,gi(.9,-1,lt)),lt>=1&&Se(M)}B.scale.setScalar(Math.min(it,B.scale.x+R*3*it))}function Se(M){M.t=0,M.m.scale.setScalar(.01),o&&o.d===1&&M.F.id!=="zolota"?(M.role="shoal",M.m.position.set(ki(-4,4),-.3,-9)):(M.role="off",M.m.visible=!1)}let Ut={};function ee(M){r.bar.classList.toggle("race",!!M),M&&!Ut.g&&(Ut.g=document.createElement("em"),Ut.g.innerHTML="<b></b>",r.bar.append(Ut.g)),Ut.g&&(Ut.g.hidden=!M),r.msg.setAttribute("aria-live",M?"off":"polite"),M||(r.barI.style.width="",r.barI.style.background="")}function ie(){let M=o.d,R=o.k,O=p(M,R,o.dev),B=O&&u().tl[M+"-"+R+"-"+o.dev];if(o.prev=O,O&&Array.isArray(B)&&B.length===mi)o.gh={n:"\u0440\u0430\u043D\u0456\u0448\u0435",f:"\u0420\u0430\u043D\u0456\u0448\u0435",tl:B};else{let V=Lu[R]*M;o.gh={n:"\u0411\u0456\u0442",f:"\u0411\u0456\u0442",bit:1,tl:Array.from({length:mi},(it,lt)=>{let Q=V*(lt+1)/mi;return[Q,Q*.085]})}}Ut.g&&(Ut.g.firstChild.textContent=o.gh.n),_.f2&&o.d===5&&(m.remove(_.f2),_.f2=T(o.gh.f,"#1c7ed6"))}let at=M=>{let R=Math.min(1,o.el/o.T)*mi,O=Math.floor(R),B=V=>V<=0?0:+(o.gh.tl[Math.min(mi,V)-1]||[])[M]||0;return gi(B(O),B(O+1),R-O)},ft=()=>o.d===5?2:o.d===1&&o.k<=3?1:0,pt=()=>o.sy==="uda"?3:5,Ct=()=>o.d===1?ft()?"\u0421\u043B\u043E\u0432\u043E = \u0440\u0438\u0431\u043A\u0430. \u0414\u0432\u0456 \u043F\u043E\u043C\u0438\u043B\u043A\u0438 \u0432 \u0441\u043B\u043E\u0432\u0456, \u0456 \u0432\u043E\u043D\u0430 \u0432\u0442\u0435\u0447\u0435.":"\u0421\u043B\u043E\u0432\u043E \u0431\u0435\u0437 \u043F\u043E\u043C\u0438\u043B\u043A\u0438 = \u0440\u0438\u0431\u043A\u0430 \u0432 \u0441\u0430\u0434\u043A\u0443.":o.d===3?"\u0414\u0440\u0443\u043A\u0443\u0439 \u0456 \u0442\u044F\u0433\u043D\u0438 \u0447\u043E\u0432\u043D\u0438 \u0434\u043E \u0431\u0435\u0440\u0435\u0433\u0430. \u041F\u043E\u043C\u0438\u043B\u043A\u0430 \u0437\u043C\u0438\u0432\u0430\u0454 \u0440\u0438\u0431\u0443 \u0437\u0430 \u0431\u043E\u0440\u0442.":"\u0420\u0435\u0447\u0435\u043D\u043D\u044F = \u0432\u0435\u043B\u0438\u043A\u0430 \u0440\u0438\u0431\u0430. \u041D\u0430 \u0442\u0440\u0435\u0442\u0456\u0439 \u043F\u043E\u043C\u0438\u043B\u0446\u0456 \u0437\u0456\u0440\u0432\u0435\u0442\u044C\u0441\u044F.";function vt(M,R){et(),i.closeCards();let O=i.sila();o={d:M,k:R,T:M*60,el:0,lt:0,on:!1,over:!1,grace:0,pause:"",ok:0,bad:0,n:0,gold:0,lostF:0,boats:0,sc:0,streak:0,pos:0,er:0,text:"",next:"",dev:f(),cnt:{k:0,t:0},tl:[],kb:{},sy:O,free:O==="zah"?1:0,draw:v(M,R),note:"",noteT:0,idle:0,shown:-1,gone0:[],over3:[]},_.for!==M&&(yt(),_.for=M),m.visible=!0,document.documentElement.classList.add("ryb-run"),ee(!0),y().visible=M!==3,M!==3&&j(),M===5&&!_.f1&&(_.f1=T("\u0422\u0438","#2b8a3e"),_.f2=T("\u0420\u0430\u043D\u0456\u0448\u0435","#1c7ed6")),_.f1&&(_.f1.visible=_.f2.visible=M===5),ie(),M===5&&(_.f2.visible=!0),M===3?(U().visible=!0,P=.55):(P=0,_.rain&&(_.rain.visible=!1)),_.pool&&_.pool.forEach((B,V)=>{if(B.t=0,M===1&&V<7){B.role="shoal",B.m.scale.setScalar(.01);let it=B.a;B.m.position.set(Math.cos(it)*3,-.3,-5+Math.sin(it)*2)}else B.role="off",B.m.visible=!1}),o.next=o.draw(),Kt(),r.bar.hidden=!1,r.btn.hidden=!0,i.say(Ct()+" \u0427\u0430\u0441 \u043F\u0456\u0434\u0435 \u0437 \u043F\u0435\u0440\u0448\u043E\u0457 \u043B\u0456\u0442\u0435\u0440\u0438."),i.setState("run"),Ce(),i.warm(m)}function Kt(){o.text=o.next,o.next=o.draw(),o.pos=0,o.er=0,o.gone=!1,o.isGold=o.d===1&&o.streak>0&&o.streak%pt()===0,o.d===5&&(o.kg=o.text.length/10),o.d===3?Ft():o.h=Ht(o.isGold),se()}function Ft(){o.boat&&o.gone0.push(o.boat);let M=w(),R=o.boats%2?1:-1;M.userData.t=0,M.userData.x0=R*ki(1.2,b()?1.8:4),M.userData.left=3,o.boat=M,M.position.set(M.userData.x0,0,-13),M.scale.setScalar(.01)}function se(){i.paintTarget(o.text,o.pos,"reel"+(o.text.length>26?" long":""));let M=o.d===1&&!o.gone&&(o.streak+1)%pt()===0&&o.er<=ft();r.hint.innerHTML=`\u0434\u0430\u043B\u0456: <b>${o.next}</b>${M&&o.sy==="pid"?" \u2728":""}`}function Qt(M,R){o.note=M,o.noteT=1.3,o.nb=!!R,z(1)}function pe(){return o.d===1?`\u{1F41F} ${o.n}${o.gold?` \xB7 \u2728 ${o.gold}`:""}`:o.d===3?`\u26F5 ${o.boats} \xB7 \u{1F41F} ${o.n}`:`\u2696\uFE0F ${Xr(o.sc)} \u043A\u0433`}function z(M){let R=Math.ceil(Math.max(0,o.T-o.el));!M&&R===o.shown||(o.shown=R,r.msg.className="msg run"+(o.noteT>0&&o.nb?" bad":""),r.msg.textContent=`\u23F1 ${pv(R)} \xB7 ${pe()}${o.noteT>0?" \xB7 "+o.note:""}`)}function Ce(){let M=at(0),R=Math.max(+(o.gh.tl[mi-1]||[0])[0]||1,10)*1.15,O=Math.max(R,o.ok*1.15);r.barI.style.width=Math.min(100,o.ok/O*100)+"%",r.barI.style.background=o.ok>=M?"#40c057":"#fab005";let B=Math.min(100,M/O*100);Ut.g.style.left=B+"%",Ut.g.firstChild.style.transform=`translateX(-${B}%)`}function re(M,R){if(!o||o.over)return!1;if(o.pause&&S(),M===" "&&o.pos===0||(o.on||(o.on=!0,o.lt=performance.now(),o.idle=0,i.say(""),o.cnt[R]===0&&R!==o.dev&&(o.dev=R,ie()),z(1)),kt(),o.over&&!o.grace))return!0;o.cnt[R]++,o.idle=0;let O=o.text[o.pos],B=M===O;return i.stat(O,B),i.flashKey(B),B?(o.pos++,o.grace||o.ok++,a.click(),o.pos>=o.text.length?_t():se()):o.grace||(o.bad++,o.kb[O]=(o.kb[O]||0)+1,ve()),Ce(),!0}function ve(){if(o.er++,a.bad(),i.shake(r.tgt),o.streak=0,o.free&&(o.d===3?o.boat.userData.left>0:o.er>ft())){o.free=0,o.er=Math.min(o.er,ft()),o.d===3&&(o.er=0),SYLA.say("\u0412\u043E\u043B\u043E\u0441\u0456\u043D\u044C \u0443\u0442\u0440\u0438\u043C\u0430\u043B\u0430 \u0440\u0438\u0431\u0443! \u0414\u0440\u0443\u043A\u0443\u0439 \u0434\u0430\u043B\u0456");return}if(o.d===3){let M=o.boat.userData;if(i.cam(.35),M.left>0){M.left--,o.lostF++;let R=M.fish[M.left];t.attach(R),o.over3.push({f:R,t:0,p:R.position.clone()}),a.splash(),Qt("\u0445\u0432\u0438\u043B\u044F \u0437\u043C\u0438\u043B\u0430 \u0440\u0438\u0431\u0443",1)}return}o.er===ft()+1&&!o.gone?(o.gone=!0,o.lostF++,bt(o.h),o.h=null,a.lose(),Qt(o.d===5?"\u0437\u0456\u0440\u0432\u0430\u043B\u0430\u0441\u044F!":"\u0432\u0442\u0435\u043A\u043B\u0430!",1),o.d===5&&setTimeout(()=>{o&&!o.over&&o.gone&&Kt()},350)):o.gone||Qt(o.d===5?"\u0440\u0438\u0431\u0430 \u0441\u0456\u043F\u043D\u0443\u043B\u0430\u0441\u044F":"\u043E\u0431\u0435\u0440\u0435\u0436\u043D\u043E!",1)}function _t(){if(o.d===3){let M=o.boat.userData;o.boats++,o.n+=M.left,M.out=0,Ie(),Qt(M.left===3?"\u0443\u0432\u0435\u0441\u044C \u0443\u043B\u043E\u0432 \u0446\u0456\u043B\u0438\u0439!":M.left?`\u0434\u043E\u0432\u0435\u0437\u043B\u0438 ${M.left}`:"\u0447\u043E\u0432\u0435\u043D \u0443\u0434\u043E\u043C\u0430")}else if(!o.gone){o.n++,o.streak++;let M=o.h;if(M&&(M.role="fly",M.t=0,M.from=M.m.position.clone(),i.splash(M.m.position,16,.7),i.ring(M.m.position)),a.nibble(),o.d===5){let R=Math.round(o.text.length*(o.er?.6:1))/10;o.sc+=R,M&&i.keep(M.F,R),Qt(`+${Xr(R)} \u043A\u0433`),a.splash()}else o.isGold&&(o.gold++,a.bell(),Qt("\u0437\u043E\u043B\u043E\u0442\u0430!")),M&&i.keep(M.F)}if(o.h=null,o.grace){q();return}Kt(),z(1)}let Ie=()=>a.bell();function kt(){if(!o||!o.on||o.pause||o.over||o.grace)return;let M=performance.now(),R=(M-o.lt)/1e3;for(o.lt=M,o.el=Math.min(o.T,o.el+R),o.idle+=R;o.tl.length<Math.floor(o.el/o.T*mi+1e-6);)o.tl.push([o.ok,Math.round((o.d===5?o.sc:o.n)*10)/10]);if(o.el>=o.T){for(o.over=!0;o.tl.length<mi;)o.tl.push([o.ok,Math.round((o.d===5?o.sc:o.n)*10)/10]);o.sy==="chas"&&o.pos>0&&!o.gone&&!o.grace?(o.grace=1,o.over=!1,o.el=o.T,o.lock=M+4e3,o.pause="",Qt("\u0434\u043E\u043F\u0438\u0448\u0438!")):q()}else o.idle>20&&Wt("\u041F\u0430\u0443\u0437\u0430. \u0414\u0440\u0443\u043A\u0443\u0439 \u0434\u0430\u043B\u0456, \u0456 \u0447\u0430\u0441 \u043F\u0456\u0434\u0435 \u0437\u043D\u043E\u0432\u0443.")}function Wt(M){!o||!o.on||o.pause||o.over||o.grace||(C(),o.pause=M,i.say("\u23F8 "+M))}function C(){let M=performance.now();o.el=Math.min(o.T-.05,o.el+(M-o.lt)/1e3),o.lt=M}function S(){o.pause="",o.lt=performance.now(),o.idle=0,o.shown=-1,z(1)}addEventListener("blur",()=>Wt("\u041F\u0430\u0443\u0437\u0430. \u0414\u0440\u0443\u043A\u0443\u0439 \u0434\u0430\u043B\u0456, \u0456 \u0447\u0430\u0441 \u043F\u0456\u0434\u0435 \u0437\u043D\u043E\u0432\u0443.")),document.addEventListener("visibilitychange",()=>{document.hidden&&Wt("\u041F\u0430\u0443\u0437\u0430. \u0414\u0440\u0443\u043A\u0443\u0439 \u0434\u0430\u043B\u0456, \u0456 \u0447\u0430\u0441 \u043F\u0456\u0434\u0435 \u0437\u043D\u043E\u0432\u0443.")}),i.mob&&i.mob.addEventListener("blur",()=>{o&&o.dev==="t"&&Wt("\u041F\u0430\u0443\u0437\u0430. \u0422\u043E\u0440\u043A\u043D\u0438\u0441\u044C \u043E\u0437\u0435\u0440\u0430, \u0449\u043E\u0431 \u0434\u0440\u0443\u043A\u0443\u0432\u0430\u0442\u0438 \u0434\u0430\u043B\u0456.")});function q(){o.over=!0,o.grace=0;let M=o,R=M.ok+M.bad?Math.round(100*M.ok/(M.ok+M.bad)):0,O=Math.round(M.ok/M.d);r.hint.textContent="",r.tgt.innerHTML="",P=0,M.h&&(bt(M.h),M.h=null);let B=u(),V=M.d+"-"+M.k+"-"+M.dev,it={d:M.d,k:M.k,dev:M.dev,t:Date.now(),cpm:O,acc:R,n:M.n,sc:Math.round(M.sc*10)/10,b:M.boats,g:M.gold,l:M.lostF};M.old=d(M.d,M.k,M.dev),M.rec=it,M.ok>=5&&(B.runs.push(it),B.runs=B.runs.slice(-60),B.tl[V]=M.tl,B.dev=M.dev,s.set("ryb-chas",B),window.DANI&&DANI.add("druk",[Fc[M.d][1]+(M.dev==="t"?" (\u0442\u0435\u043B\u0435\u0444\u043E\u043D)":""),O,R,M.d])),i.setState("runend"),a.win(),i.say("\u23F1 \u0427\u0430\u0441! \u0420\u0430\u0445\u0443\u0454\u043C\u043E \u0443\u043B\u043E\u0432\u2026"),i.saved(),setTimeout(()=>{o===M&&ut(M)},1200)}function ut(M){let R=M.rec,O=M.prev,B=Fc[M.d],V=O?R.cpm-O.cpm:0,it=O?R.acc-O.acc:0,lt=Fe=>zi(Fe,"\u0437\u043D\u0430\u043A","\u0437\u043D\u0430\u043A\u0438","\u0437\u043D\u0430\u043A\u0456\u0432"),Q,J=!1;O?V>0?(J=!0,Q=`\u25B2 \u041D\u0430 ${V} ${lt(V)} \u0431\u0456\u043B\u044C\u0448\u0435, \u043D\u0456\u0436 \u043C\u0438\u043D\u0443\u043B\u043E\u0433\u043E \u0440\u0430\u0437\u0443 (${O.cpm})`):it>0?(J=!0,Q=`\u25B2 \u0422\u043E\u0447\u043D\u0456\u0441\u0442\u044C \u0437\u0440\u043E\u0441\u043B\u0430: \u0431\u0443\u043B\u043E ${O.acc}%, \u0441\u0442\u0430\u043B\u043E ${R.acc}%`):V===0?Q=`\u0421\u0442\u0456\u043B\u044C\u043A\u0438 \u0436, \u044F\u043A \u043C\u0438\u043D\u0443\u043B\u043E\u0433\u043E \u0440\u0430\u0437\u0443 (${O.cpm})`:Q=`\u041C\u0438\u043D\u0443\u043B\u043E\u0433\u043E \u0440\u0430\u0437\u0443 \u0431\u0443\u043B\u043E ${O.cpm}. \u0421\u043F\u0440\u043E\u0431\u0443\u0439 \u0449\u0435 \u0440\u0430\u0437!`:Q=R.cpm>Lu[M.k]?(J=!0,`\u0422\u0438 \u043F\u043E\u043F\u0435\u0440\u0435\u0434\u0443 \u0411\u0456\u0442\u0430 (${Lu[M.k]}). \u041D\u0430\u0441\u0442\u0443\u043F\u043D\u043E\u0433\u043E \u0440\u0430\u0437\u0443 \u0437\u043C\u0430\u0433\u0430\u0439\u0441\u044F \u0437 \u0446\u0438\u043C \u0440\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442\u043E\u043C.`):"\u0426\u0435 \u0442\u0432\u0456\u0439 \u043F\u0435\u0440\u0448\u0438\u0439 \u0440\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442. \u041D\u0430\u0441\u0442\u0443\u043F\u043D\u043E\u0433\u043E \u0440\u0430\u0437\u0443 \u0437\u043C\u0430\u0433\u0430\u0439\u0441\u044F \u0437 \u043D\u0438\u043C.";let dt=M.old.reduce((Fe,ze)=>Math.max(Fe,ze.cpm),0),ct=M.old.length>0&&R.cpm>dt;J&&(ct||!O)&&M.sy==="sts"&&SYLA.salut();let Yt=M.d===1?[R.n+(R.g?` <i>\u2728${R.g}</i>`:""),zi(R.n,"\u0440\u0438\u0431\u043A\u0430","\u0440\u0438\u0431\u043A\u0438","\u0440\u0438\u0431\u043E\u043A")]:M.d===3?[R.b,zi(R.b,"\u0447\u043E\u0432\u0435\u043D \u0443\u0434\u043E\u043C\u0430","\u0447\u043E\u0432\u043D\u0438 \u0432\u0434\u043E\u043C\u0430","\u0447\u043E\u0432\u043D\u0456\u0432 \u0443\u0434\u043E\u043C\u0430")]:[Xr(R.sc),"\u043A\u0433 \u0443\u043B\u043E\u0432\u0443"],le=Object.keys(M.kb).sort((Fe,ze)=>M.kb[ze]-M.kb[Fe])[0],Be=O&&M.gh.tl&&!M.gh.bit?M.gh.tl:null,Un=M.d===5?5:6,Qs=(Fe,ze)=>{let qi=mi/Un,Mo=aa=>aa<=0?0:+(Fe[aa-1]||[0])[0];return(Mo((ze+1)*qi)-Mo(ze*qi))/(M.T/Un)*60},yo=[...Array(Un)].map((Fe,ze)=>[Qs(M.tl,ze),Be?Qs(Be,ze):0]),ra=Math.max(10,...yo.flat()),vo=yo.map(([Fe,ze])=>`<span>${Be?`<u style="height:${Math.round(ze/ra*100)}%"></u>`:""}<i style="height:${Math.max(3,Math.round(Fe/ra*100))}%"></i></span>`).join(""),si=M.d===5&&M.old.length?[...M.old,R].sort((Fe,ze)=>ze.sc-Fe.sc).slice(0,3):null,tr=!!window.DANI&&DANI.G.druk&&DANI.ready("druk"),er=st(),Ms=l("#card");Ms.hidden=!1,Ms.className="ov run",Ms.innerHTML=`<div class="cd rc" role="dialog" aria-label="\u0420\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442 \u0437\u0430\u0457\u0437\u0434\u0443"><div class="ct">${B[0]} ${B[1]} \xB7 ${M.d} ${zi(M.d,"\u0445\u0432\u0438\u043B\u0438\u043D\u0430","\u0445\u0432\u0438\u043B\u0438\u043D\u0438","\u0445\u0432\u0438\u043B\u0438\u043D")} \xB7 ${M.k} \u043A\u043B\u0430\u0441${M.dev==="t"?" \xB7 \u0442\u0435\u043B\u0435\u0444\u043E\u043D":""}</div>
 <div class="rn"><b>${R.cpm}</b><span>${lt(R.cpm)}<br>\u0437\u0430 \u0445\u0432\u0438\u043B\u0438\u043D\u0443</span></div><div class="rv${J?" up":""}">${ct?"\u{1F3C5} \u0422\u0432\u0456\u0439 \u0440\u0435\u043A\u043E\u0440\u0434! ":""}${Q}</div>
 <div class="r3"><div><b>${R.acc}%</b>\u0442\u043E\u0447\u043D\u0456\u0441\u0442\u044C</div><div><b>${Yt[0]}</b>${Yt[1]}</div><div>${le?`<b><kbd>${le===" "?"\u041F\u0440\u043E\u0431\u0456\u043B":le.toUpperCase()}</kbd></b>\u0446\u044F \u043A\u043B\u0430\u0432\u0456\u0448\u0430 \u043D\u0430\u0439\u0432\u0430\u0436\u0447\u0430`:"<b>\u2713</b>\u0431\u0435\u0437 \u043F\u043E\u043C\u0438\u043B\u043E\u043A"}</div></div>
 <div class="rt"><div class="rb" aria-hidden="true">${vo}</div><small>${Be?"\u0422\u0435\u043C\u043F \u0437\u0430\u0457\u0437\u0434\u0443. \u041A\u043E\u043D\u0442\u0443\u0440: \u043C\u0438\u043D\u0443\u043B\u043E\u0433\u043E \u0440\u0430\u0437\u0443":"\u0422\u0432\u0456\u0439 \u0442\u0435\u043C\u043F \u0432\u0456\u0434 \u0441\u0442\u0430\u0440\u0442\u0443 \u0434\u043E \u0444\u0456\u043D\u0456\u0448\u0443"}</small></div>
 ${si?`<div class="rp">${si.map((Fe,ze)=>`<span${Fe===R?' class="me"':""}>${["\u{1F947}","\u{1F948}","\u{1F949}"][ze]} ${Xr(Fe.sc)} \u043A\u0433</span>`).join("")}</div>`:""}${er?'<div class="rv up">\u{1F3EE} \u0423\u0441\u0456 \u0442\u0440\u0438 \u0437\u0430\u0457\u0437\u0434\u0438 \u043F\u0440\u043E\u0439\u0434\u0435\u043D\u043E: \u0442\u0435\u0431\u0435 \u0447\u0435\u043A\u0430\u0454 \u0442\u0440\u043E\u0444\u0435\u0439!</div>':""}
 <div class="rx"><button type="button" id="cNext">\u23F1 \u0429\u0435 \u0440\u0430\u0437</button><button type="button" class="sec" id="cOther">\u0406\u043D\u0448\u0438\u0439 \u0437\u0430\u0457\u0437\u0434</button>${tr?`<button type="button" class="sec" id="cTab">${DANI.G.druk.btn}</button>`:'<button type="button" class="sec" id="cPhoto">\u{1F4F8} \u0413\u0440\u0430\u043C\u043E\u0442\u0430 \u0432 \u0440\u044E\u043A\u0437\u0430\u043A</button>'}</div></div>`,i.say(""),r.bar.hidden=!0,i.mob&&i.mob.blur(),M.cardAt=performance.now(),i.setState("card");let Ss=()=>{Ms.hidden=!0,er&&window.TROF&&TROF.award("likhtar")};l("#cNext").onclick=()=>{if(performance.now()-M.cardAt<700)return;let Fe=M.d,ze=M.k;if(Ss(),er){et(),i.pick();return}vt(Fe,ze),i.focus()},l("#cOther").onclick=()=>{Ss(),et(),i.pick()},tr?l("#cTab").onclick=Fe=>DANI.offer("druk",Fe.currentTarget):l("#cPhoto").onclick=()=>mt(M)}function st(){try{let M=JSON.parse(localStorage.getItem("trofei")||"{}")||{},R=u().runs;return!!window.TROF&&!!TROF.by("likhtar")&&!M.likhtar&&[1,3,5].every(O=>R.some(B=>B.d===O))}catch{return!1}}function mt(M){let R=M.rec,O=document.createElement("canvas");O.width=O.height=1080;let B=O.getContext("2d");i.shot(B,1080);let V=B.createLinearGradient(0,0,0,1080);V.addColorStop(0,"rgba(6,32,48,.55)"),V.addColorStop(.5,"rgba(6,32,48,.78)"),V.addColorStop(1,"rgba(6,32,48,.9)"),B.fillStyle=V,B.fillRect(0,0,1080,1080),B.strokeStyle="#ffd43b",B.lineWidth=14,B.strokeRect(34,34,1012,1012),B.textAlign="center";let it=(Q,J,dt,ct)=>{B.font=dt,B.fillStyle=ct,B.fillText(Q,540,J)},lt=M.d+" "+zi(M.d,"\u0445\u0432\u0438\u043B\u0438\u043D\u0430","\u0445\u0432\u0438\u043B\u0438\u043D\u0438","\u0445\u0432\u0438\u043B\u0438\u043D");it("\u0420\u0438\u0431\u0430\u043B\u043A\u0430 \u043D\u0430 \u0447\u0430\u0441",170,"800 64px Unbounded, Nunito, sans-serif","#ffd43b"),it(`${Fc[M.d][1]} \xB7 ${lt} \xB7 ${M.k} \u043A\u043B\u0430\u0441`,245,"800 42px Nunito, sans-serif","#e7f5ff"),it(String(R.cpm),560,"800 300px Unbounded, Nunito, sans-serif","#ffffff"),it(zi(R.cpm,"\u0437\u043D\u0430\u043A","\u0437\u043D\u0430\u043A\u0438","\u0437\u043D\u0430\u043A\u0456\u0432")+" \u0437\u0430 \u0445\u0432\u0438\u043B\u0438\u043D\u0443",650,"800 58px Nunito, sans-serif","#ffffff"),it(`\u0422\u043E\u0447\u043D\u0456\u0441\u0442\u044C ${R.acc}%`,780,"800 64px Nunito, sans-serif","#8ce99a"),it(M.d===1?`${R.n} ${zi(R.n,"\u0440\u0438\u0431\u043A\u0430","\u0440\u0438\u0431\u043A\u0438","\u0440\u0438\u0431\u043E\u043A")} \u0443 \u0441\u0430\u0434\u043A\u0443`:M.d===3?`${R.b} ${zi(R.b,"\u0447\u043E\u0432\u0435\u043D","\u0447\u043E\u0432\u043D\u0438","\u0447\u043E\u0432\u043D\u0456\u0432")} \u0431\u0456\u043B\u044F \u043F\u0440\u0438\u0441\u0442\u0430\u043D\u0456`:`\u0423\u043B\u043E\u0432 ${Xr(R.sc)} \u043A\u0433`,860,"800 50px Nunito, sans-serif","#ffffff"),it(new Date(R.t).toLocaleDateString("uk-UA")+" \xB7 urokinfo",975,"700 38px Nunito, sans-serif","#a5d8ff"),i.toBag(O,`\u0420\u0438\u0431\u0430\u043B\u043A\u0430 \u043D\u0430 \u0447\u0430\u0441: ${R.cpm} ${zi(R.cpm,"\u0437\u043D\u0430\u043A","\u0437\u043D\u0430\u043A\u0438","\u0437\u043D\u0430\u043A\u0456\u0432")} \u0437\u0430 \u0445\u0432\u0438\u043B\u0438\u043D\u0443`)}function xt(M,R){if(W(M),!o||(kt(),!o))return!1;o.grace&&performance.now()>o.lock&&q(),o.noteT>0&&(o.noteT-=M,o.noteT<=0&&(o.shown=-1)),o.on&&!o.pause&&!o.over&&(z(),R>(o.bt||0)&&(o.bt=R+.25,Ce()));let O=_.net;if(O&&O.visible){let V=wt();O.position.set(V.x,i.W(V.x,V.z,R),V.z),O.rotation.set(Math.sin(R*1.2)*.05,R*.1,Math.cos(R)*.05)}_.pool&&_.pool.forEach(V=>Gt(V,M,R));let B=null;if(o.h&&(B=(o.h.m.userData.mouth||o.h.m).getWorldPosition(nt)),o.d===3){let V=o.el/o.T;P=o.over?0:o.on?V<.33?.55:V<.66?.8:1:.45;let it=_.rain;if(it&&H>.35){let J=it.geometry.attributes.position.array;for(let dt=0;dt<J.length;dt+=6)J[dt+1]-=M*13,J[dt]-=M*1.6,J[dt+1]<-.2&&(J[dt+1]=ki(7,10),J[dt]=ki(-8,10)),J[dt+3]=J[dt]+.05,J[dt+4]=J[dt+1]+.42,J[dt+5]=J[dt+2];it.geometry.attributes.position.needsUpdate=!0}!c&&o.on&&!o.over&&V>.5&&(X-=M,X<0&&(X=ki(11,18),G=1,i.thunder()));let lt=o.boat,Q=(J,dt,ct,Yt)=>{let le=J.userData;le.t+=M,J.scale.setScalar(Math.min(1,J.scale.x+M*2.5)),J.position.x+=(dt-J.position.x)*Math.min(1,M*(Yt?3:4)),J.position.z+=(ct-J.position.z)*Math.min(1,M*(Yt?3:4)),J.position.y=i.W(J.position.x,J.position.z,R)-.02,J.rotation.set(Math.sin(R*1.7+le.x0)*.14*(1+H),-Math.PI/2+.45*(le.x0>0?-1:1)+(Yt?.9:0),Math.sin(R*2.1+le.x0)*.12*(1+H))};if(lt){let J=o.pos/o.text.length,dt=b()?-2.6:-1.6;o.over?Q(lt,lt.position.x,lt.position.z):Q(lt,gi(lt.userData.x0,b()?0:.2,J),gi(-11.5,dt,J)),lt.updateMatrixWorld(),B=nt.copy(lt.userData.bow).applyMatrix4(lt.matrixWorld)}o.gone0.forEach(J=>{Q(J,b()?4.5:7.5,1.5,1),J.userData.out=(J.userData.out||0)+M}),o.gone0=o.gone0.filter(J=>J.userData.out<1.6?!0:(tt(J),!1)),o.over3.forEach(J=>{J.t+=M;let dt=Math.min(1,J.t/.8);J.f.position.set(J.p.x-1.4*dt,gi(J.p.y,-.4,dt)+Math.sin(dt*Math.PI)*1.3,J.p.z+.8*dt),J.f.rotation.z=dt*5,dt>=1&&!J.end&&(J.end=1,i.splash(Z.set(J.f.position.x,0,J.f.position.z),16,.7),t.remove(J.f))}),o.over3=o.over3.filter(J=>!J.end)}if(o.d===5&&_.f1){let V=b(),it=at(1),lt=Math.max(4,o.sc,+(o.gh.tl[mi-1]||[])[1]||0)*1.05;[[_.f1,o.sc,V?-1.75:-4.1],[_.f2,it,V?-.55:-2.5]].forEach(([Q,J,dt],ct)=>{let Yt=Q.userData,le=V?-4.2:-3.2;Q.position.set(dt,i.W(dt,le,R)+.05,le),Q.rotation.z=Math.sin(R*1.1+ct)*.03,Q.scale.setScalar(V?.62:1),Yt.y+=(.7+J/lt*2.6-Yt.y)*Math.min(1,M*3),Yt.f.position.y=Yt.y,Yt.set(Xr(J)+" \u043A\u0433");let Be=Yt.f.geometry.attributes.position;for(let Un=0;Un<Be.count;Un++)Be.setZ(Un,Math.sin(Yt.base[Un*3]*4-R*5+ct)*.09*Yt.base[Un*3]);Be.needsUpdate=!0})}return B&&!o.over?B:null}function tt(M){M.userData.fish.forEach(R=>M.remove(R)),m.remove(M),M.traverse(R=>{R.geometry&&R.geometry.dispose(),R.material&&R.material!==void 0&&(R.material.map&&R.material.map!==_.gt&&R.material.map.dispose(),R.material.dispose())})}function et(){o&&(o.boat&&tt(o.boat),o.gone0.forEach(tt),o.over3.forEach(M=>t.remove(M.f))),o=null,P=0,document.documentElement.classList.remove("ryb-run"),m.visible=!1,_.rain&&(_.rain.visible=!1),ee(!1),r.bar.hidden=!0,r.hint.textContent=""}function gt(M){let R=f();return[1,3,5].map(O=>{let B=p(O,M,R),V=Fc[O];return`<button type="button" data-d="${O}">${V[0]} ${O} \u0445\u0432<small><b>${V[1]}</b>${V[2]}${B?`<br>\u043C\u0438\u043D\u0443\u043B\u043E\u0433\u043E \u0440\u0430\u0437\u0443 ${B.cpm}`:""}</small></button>`}).join("")}function N(M){let R=f(),O=[1,3,5].map(B=>{let V=d(B,M,R).reduce((it,lt)=>Math.max(it,lt.cpm),0);return V?`${B} \u0445\u0432: <b>${V}</b>`:""}).filter(Boolean);return O.length?`\u23F1 \u041D\u0430\u0439\u043A\u0440\u0430\u0449\u0435 \u043D\u0430 \u0447\u0430\u0441, \u0437\u043D\u0430\u043A\u0456\u0432/\u0445\u0432 \xB7 ${O.join(" \xB7 ")}`:""}return{start:vt,stop:et,onChar:re,tick:xt,menu:gt,bests:N,hold:Wt,get active(){return!!o},get run(){return o},get prog(){return o&&o.text?o.pos/o.text.length:0},get wx(){return H},test:{skip(M){o&&(o.el+=M)}}}}function Du(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},l=i[0].morphTargetsRelative,c=new fe;c.morphTargetsRelative=l;let o=0;for(let h=0;h<i.length;++h){let u=i[h],d=0,f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(l!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(u.morphAttributes[p]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(o,p,h),o+=p}}if(e){let h=0,u=[];for(let d=0;d<i.length;++d){let f=i[d].index;for(let p=0;p<f.count;++p)u.push(f.getX(p)+h);h+=i[d].attributes.position.count}c.setIndex(u)}for(let h in r){let u=Np(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let v=0;v<a[h].length;++v)f.push(a[h][v][d]);let p=Np(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(p)}}}return c}function Np(i){let t,e,n,s=-1,r=0;for(let o=0;o<i.length;++o){let h=i[o];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),l=new Oe(a,e,n),c=0;for(let o=0;o<i.length;++o){let h=i[o];if(h.isInterleavedBufferAttribute){let u=c/e;for(let d=0,f=h.count;d<f;d++)for(let p=0;p<e;p++){let v=h.getComponent(d,p);l.setComponent(d+u,p,v)}}else a.set(h.array,c);c+=h.count*e}return s!==void 0&&(l.gpuType=s),l}var ne=i=>document.querySelector(i),Wi={Backquote:"'",KeyQ:"\u0439",KeyW:"\u0446",KeyE:"\u0443",KeyR:"\u043A",KeyT:"\u0435",KeyY:"\u043D",KeyU:"\u0433",KeyI:"\u0448",KeyO:"\u0449",KeyP:"\u0437",BracketLeft:"\u0445",BracketRight:"\u0457",Backslash:"\u0491",KeyA:"\u0444",KeyS:"\u0456",KeyD:"\u0432",KeyF:"\u0430",KeyG:"\u043F",KeyH:"\u0440",KeyJ:"\u043E",KeyK:"\u043B",KeyL:"\u0434",Semicolon:"\u0436",Quote:"\u0454",KeyZ:"\u044F",KeyX:"\u0447",KeyC:"\u0441",KeyV:"\u043C",KeyB:"\u0438",KeyN:"\u0442",KeyM:"\u044C",Comma:"\u0431",Period:"\u044E",Slash:".",Space:" ",Digit1:"1",Digit2:"2",Digit3:"3",Digit4:"4",Digit5:"5",Digit6:"6",Digit7:"7",Digit8:"8",Digit9:"9",Digit0:"0",Minus:"-",Equal:"="},Vc={Digit1:"!",Digit2:'"',Digit3:"\u2116",Digit4:";",Digit5:"%",Digit6:":",Digit7:"?",Digit8:"*",Digit9:"(",Digit0:")",Minus:"_",Equal:"+",Slash:","},mv={lp:"\u043B\u0456\u0432\u0438\u0439 \u043C\u0456\u0437\u0438\u043D\u0435\u0446\u044C",lr:"\u043B\u0456\u0432\u0438\u0439 \u0431\u0435\u0437\u0456\u043C\u0435\u043D\u043D\u0438\u0439",lm:"\u043B\u0456\u0432\u0438\u0439 \u0441\u0435\u0440\u0435\u0434\u043D\u0456\u0439",li:"\u043B\u0456\u0432\u0438\u0439 \u0432\u043A\u0430\u0437\u0456\u0432\u043D\u0438\u0439",ri:"\u043F\u0440\u0430\u0432\u0438\u0439 \u0432\u043A\u0430\u0437\u0456\u0432\u043D\u0438\u0439",rm:"\u043F\u0440\u0430\u0432\u0438\u0439 \u0441\u0435\u0440\u0435\u0434\u043D\u0456\u0439",rr:"\u043F\u0440\u0430\u0432\u0438\u0439 \u0431\u0435\u0437\u0456\u043C\u0435\u043D\u043D\u0438\u0439",rp:"\u043F\u0440\u0430\u0432\u0438\u0439 \u043C\u0456\u0437\u0438\u043D\u0435\u0446\u044C",th:"\u0432\u0435\u043B\u0438\u043A\u0438\u0439 \u043F\u0430\u043B\u0435\u0446\u044C"},Fp={};[["lp","Backquote Digit1 KeyQ KeyA KeyZ"],["lr","Digit2 KeyW KeyS KeyX"],["lm","Digit3 KeyE KeyD KeyC"],["li","Digit4 Digit5 KeyR KeyT KeyF KeyG KeyV KeyB"],["ri","Digit6 Digit7 KeyY KeyU KeyH KeyJ KeyN KeyM"],["rm","Digit8 KeyI KeyK Comma"],["rr","Digit9 KeyO KeyL Period"],["rp","Digit0 Minus Equal KeyP BracketLeft BracketRight Semicolon Quote Slash Backslash"],["th","Space"]].forEach(([i,t])=>t.split(" ").forEach(e=>Fp[e]=i));function Op(i){if(i==null)return null;let t=i.toLowerCase();for(let e in Wi)if(Wi[e]===i)return{c:e,sh:!1};for(let e in Vc)if(Vc[e]===i)return{c:e,sh:!0};for(let e in Wi)if(Wi[e]===t&&t!==i)return{c:e,sh:!0};return null}var un={get(i,t){try{let e=localStorage.getItem(i);return e==null?t:JSON.parse(e)}catch{return t}},set(i,t){try{localStorage.setItem(i,JSON.stringify(t))}catch{}}},Gi=un.get("kbd-stat",{});function ku(i,t){window.GL&&!cn()&&!bi()&&GL.cnt(t?"ok":"bad",1,t?null:i===" "?"\u043F\u0440\u043E\u0431\u0456\u043B":i);let e=Op(i);if(!e)return;let n=Gi[e.c]||(Gi[e.c]={n:0,e:0});n.n++,t||n.e++,un.set("kbd-stat",Gi)}function Bp(i){return Object.keys(Gi).filter(t=>Wi[t]&&/[а-яіїєґ]/.test(Wi[t])&&Gi[t].n>=3).sort((t,e)=>Gi[e].e/Gi[e].n-Gi[t].e/Gi[t].n).slice(0,i).map(t=>Wi[t])}var Js={2:{bait:1,spc:2.2,pool:"\u0430\u043E\u0456\u043B\u0432\u043D\u043C\u043A\u0440\u0441\u0442\u0434\u0443\u043F\u0435\u044F",t:[["\u043C\u0430","\u043B\u0430","\u043D\u0430","\u0440\u0430","\u043E\u043A","\u0443\u0441","\u043B\u0456","\u043A\u043E","\u0442\u043E","\u043C\u0438","\u0432\u043E","\u0434\u0443","\u0441\u0435","\u043A\u0430","\u043D\u0456","\u043C\u043E","\u0432\u0456","\u043F\u0430","\u0434\u0430","\u0441\u043E","\u0440\u044F","\u0442\u0443","\u043B\u0435","\u0430\u043A","\u043E\u0440","\u0430\u043F","\u0432\u0456","\u0441\u0443","\u0440\u043E","\u043D\u0443","\u044F\u043C","\u0435\u043D","\u0456\u0440","\u043E\u043B","\u0430\u0441","\u0443\u043A","\u0440\u0438","\u0442\u0438","\u0434\u0435","\u043C\u0456","\u043F\u0443","\u0441\u044F","\u0432\u0435","\u0440\u0435"],["\u043A\u0456\u0442","\u043B\u0456\u0441","\u0441\u043E\u043C","\u0440\u0430\u043A","\u043C\u0430\u043A","\u043E\u043A\u043E","\u0434\u0443\u0431","\u0441\u0430\u0434","\u043B\u0443\u043A","\u0441\u0456\u043A","\u0434\u0456\u043C","\u043C\u043E\u0445","\u043B\u0438\u043D","\u043D\u0456\u0441","\u0440\u043E\u0442","\u0441\u043E\u043D","\u0434\u0438\u043C","\u043F\u0435\u0441","\u043C\u0435\u0434","\u0441\u0438\u0440","\u043B\u0435\u0432","\u0432\u0443\u0441","\u043F\u0430\u043D","\u043B\u0430\u0434","\u0441\u043E\u0432\u0430","\u043A\u0438\u0442","\u0440\u0443\u043A\u0430","\u043D\u043E\u0433\u0430","\u043C\u0430\u043C\u0430","\u0442\u0430\u0442\u043E","\u0432\u043E\u0434\u0430","\u043B\u0456\u0442\u043E","\u043D\u0435\u0431\u043E","\u043B\u0438\u043C\u043E\u043D","\u0434\u0435\u0440\u0435\u0432\u043E","\u043C\u043E\u043B\u043E\u043A\u043E","\u0440\u0430\u043D\u043E\u043A","\u0432\u043E\u0440\u043E\u043D\u0430","\u0441\u043E\u043D\u0446\u0435","\u043C\u0456\u0441\u0442\u043E","\u043F\u0430\u0440\u043A","\u043A\u0430\u0432\u0443\u043D","\u043F\u0435\u0440\u043E","\u043F\u0435\u043D\u0430\u043B","\u043F\u0430\u043F\u0456\u0440","\u0432\u0435\u0434\u043C\u0456\u0434\u044C","\u0434\u044F\u0442\u0435\u043B","\u043B\u0435\u043B\u0435\u043A\u0430","\u043C\u043E\u0440\u043A\u0432\u0430","\u043F\u0438\u0440\u0456\u0433","\u0441\u043E\u0431\u0430\u043A\u0430","\u0440\u0430\u043A\u0435\u0442\u0430","\u043F\u0456\u0441\u043E\u043A"],["\u0440\u0438\u0431\u0430","\u0447\u043E\u0432\u0435\u043D","\u0432\u0443\u0434\u043A\u0430","\u0440\u0456\u0447\u043A\u0430","\u0441\u0442\u0430\u0432\u043E\u043A","\u043A\u0430\u0447\u043A\u0430","\u043C\u0456\u0442\u043A\u0430","\u043E\u0441\u043E\u043A\u0430","\u043B\u0430\u0442\u0430\u0442\u0442\u044F","\u043A\u043E\u043C\u0430\u0440","\u0432\u0435\u0441\u043B\u043E","\u043A\u043E\u0448\u0438\u043A","\u0441\u0456\u0442\u043A\u0430","\u043C\u0443\u043B\u043A\u0438\u0439 \u0431\u0435\u0440\u0435\u0433","\u0442\u0438\u0445\u0438\u0439 \u0440\u0430\u043D\u043E\u043A","\u0441\u0438\u043D\u0454 \u043D\u0435\u0431\u043E","\u043C\u043E\u043A\u0440\u0438\u0439 \u043F\u0456\u0441\u043E\u043A","\u043C\u0430\u043B\u0438\u0439 \u043E\u043A\u0443\u043D\u044C","\u0440\u0443\u0434\u0430 \u043B\u0438\u0441\u0438\u0446\u044F","\u0441\u0442\u0430\u0440\u0438\u0439 \u0434\u0443\u0431","\u0442\u0435\u043F\u043B\u0438\u0439 \u0432\u0456\u0442\u0435\u0440","\u0441\u0440\u0456\u0431\u043D\u0430 \u043F\u043B\u0456\u0442\u043A\u0430","\u0434\u043E\u0432\u0433\u0430 \u0432\u0443\u0434\u043A\u0430","\u0441\u043E\u043D\u043D\u0435 \u043E\u0437\u0435\u0440\u043E","\u0437\u0435\u043B\u0435\u043D\u0430 \u0440\u044F\u0441\u043A\u0430","\u0431\u0456\u043B\u0438\u0439 \u043B\u0435\u043B\u0435\u043A\u0430","\u043A\u043E\u043B\u044C\u043E\u0440\u043E\u0432\u0456 \u043A\u0430\u043C\u0456\u043D\u0446\u0456","\u0441\u043C\u0430\u0447\u043D\u0438\u0439 \u043F\u0438\u0440\u0456\u0433","\u043C\u0430\u043C\u0430 \u0432\u0430\u0440\u0438\u0442\u044C \u044E\u0448\u043A\u0443","\u0442\u0430\u0442\u043E \u043D\u0435\u0441\u0435 \u0432\u0443\u0434\u043A\u0443","\u043A\u0456\u0442 \u0441\u043F\u0438\u0442\u044C \u043D\u0430 \u0441\u043E\u043D\u0446\u0456"]]},3:{bait:2,spc:1.5,pool:"\u0430\u043E\u0456\u043B\u0432\u043D\u043C\u043A\u0440\u0441\u0442\u0434\u0443\u043F\u0435\u044F\u0438\u0433\u0437\u0431\u044C\u0448",t:[["\u043A\u0456\u0442","\u0441\u043E\u043C","\u0440\u0430\u043A","\u043B\u0456\u0441","\u043C\u0430\u043A","\u043B\u0438\u043D","\u0441\u0442\u0430\u0432\u043E\u043A","\u0432\u0443\u0434\u043A\u0430","\u043F\u043B\u0456\u0442\u043A\u0430","\u043E\u043A\u0443\u043D\u044C","\u0431\u0435\u0440\u0435\u0433","\u0432\u0435\u0441\u043B\u043E","\u043A\u0430\u0447\u043A\u0430","\u0433\u0430\u0447\u043E\u043A","\u0442\u0440\u0430\u0432\u0430","\u0445\u0432\u0438\u043B\u044F","\u0447\u043E\u0432\u0435\u043D","\u043F\u0456\u0441\u043E\u043A","\u0440\u0430\u043D\u043E\u043A","\u0436\u0430\u0431\u0430","\u043C\u0456\u0441\u0442","\u043B\u0456\u043B\u0456\u044F","\u043E\u0437\u0435\u0440\u043E","\u0432\u0456\u0442\u0435\u0440"],["\u0442\u0438\u0445\u0430 \u0432\u043E\u0434\u0430","\u0441\u0438\u043D\u044F \u0440\u0456\u0447\u043A\u0430","\u0437\u0435\u043B\u0435\u043D\u0438\u0439 \u043B\u0438\u0441\u0442","\u043C\u043E\u043A\u0440\u0438\u0439 \u0447\u043E\u0432\u0435\u043D","\u0434\u043E\u0432\u0433\u0430 \u0432\u0443\u0434\u043A\u0430","\u0448\u0432\u0438\u0434\u043A\u0438\u0439 \u043E\u043A\u0443\u043D\u044C","\u0442\u0435\u043F\u043B\u0438\u0439 \u0440\u0430\u043D\u043E\u043A","\u0440\u0430\u043D\u043D\u044F \u0437\u043E\u0440\u044F","\u0441\u0440\u0456\u0431\u043D\u0430 \u043F\u043B\u0456\u0442\u043A\u0430","\u0432\u0438\u0441\u043E\u043A\u0438\u0439 \u0431\u0435\u0440\u0435\u0433","\u0433\u043B\u0438\u0431\u043E\u043A\u0430 \u044F\u043C\u0430","\u0441\u0442\u0430\u0440\u0438\u0439 \u043C\u0456\u0441\u0442","\u0431\u0456\u043B\u0430 \u043B\u0456\u043B\u0456\u044F","\u0441\u0432\u0456\u0436\u0438\u0439 \u0432\u0456\u0442\u0435\u0440","\u043C\u0430\u043B\u0438\u0439 \u043A\u0430\u0440\u0430\u0441\u044C","\u0433\u0443\u0441\u0442\u0430 \u0442\u0440\u0430\u0432\u0430","\u0440\u0443\u0434\u0430 \u043B\u0438\u0441\u0438\u0446\u044F","\u0436\u043E\u0432\u0442\u0438\u0439 \u043F\u0456\u0441\u043E\u043A"],["\u0440\u0438\u0431\u0430\u043B\u043A\u0430 \u0432\u0441\u0442\u0430\u0454 \u0440\u0430\u043D\u043E","\u043E\u043A\u0443\u043D\u044C \u0445\u043E\u0432\u0430\u0454\u0442\u044C\u0441\u044F \u0432 \u043E\u0447\u0435\u0440\u0435\u0442\u0456","\u0432\u043E\u0434\u0430 \u0431\u043B\u0438\u0449\u0438\u0442\u044C \u043D\u0430 \u0441\u043E\u043D\u0446\u0456","\u043D\u0430\u0434 \u0440\u0456\u0447\u043A\u043E\u044E \u043B\u0435\u0442\u0438\u0442\u044C \u0447\u0430\u043F\u043B\u044F","\u0442\u0430\u0442\u043E \u0432\u0437\u044F\u0432 \u043D\u043E\u0432\u0443 \u0432\u0443\u0434\u043A\u0443","\u043C\u0438 \u0441\u0438\u0434\u0438\u043C\u043E \u043D\u0430 \u0431\u0435\u0440\u0435\u0437\u0456","\u043F\u043E\u043F\u043B\u0430\u0432\u0435\u0446\u044C \u043F\u0456\u0440\u043D\u0443\u0432 \u043F\u0456\u0434 \u0432\u043E\u0434\u0443","\u043A\u0430\u0440\u0430\u0441\u044C \u043B\u044E\u0431\u0438\u0442\u044C \u0442\u0435\u043F\u043B\u0443 \u0432\u043E\u0434\u0443","\u0441\u043E\u043D\u0446\u0435 \u0441\u0445\u043E\u0434\u0438\u0442\u044C \u043D\u0430\u0434 \u043B\u0456\u0441\u043E\u043C","\u0447\u043E\u0432\u0435\u043D \u0433\u043E\u0439\u0434\u0430\u0454\u0442\u044C\u0441\u044F \u043D\u0430 \u0445\u0432\u0438\u043B\u044F\u0445","\u0436\u0430\u0431\u0430 \u0441\u0442\u0440\u0438\u0431\u043D\u0443\u043B\u0430 \u0443 \u0432\u043E\u0434\u0443","\u0432\u0456\u0442\u0435\u0440 \u0433\u043E\u0439\u0434\u0430\u0454 \u043E\u0447\u0435\u0440\u0435\u0442"]]},4:{bait:3,spc:1.1,pool:"\u0430\u043E\u0456\u043B\u0432\u043D\u043C\u043A\u0440\u0441\u0442\u0434\u0443\u043F\u0435\u044F\u0438\u0433\u0437\u0431\u044C\u0448\u0447\u0445\u0436\u044E\u0446\u0449\u0457\u0454\u0444",t:[["\u041E\u043A\u0443\u043D\u044C \u043A\u043B\u044E\u0454.","\u0422\u0438\u0445\u0430 \u0432\u043E\u0434\u0430.","\u0420\u0430\u043D\u043E\u043A \u043D\u0430 \u043E\u0437\u0435\u0440\u0456.","\u041E\u0441\u044C \u0456 \u0449\u0443\u043A\u0430!","\u041F\u043E\u043F\u043B\u0430\u0432\u0435\u0446\u044C \u0442\u043E\u043D\u0435.","\u041F\u043B\u0456\u0442\u043A\u0430 \u0441\u0440\u0456\u0431\u043D\u0430.","\u0422\u044F\u0433\u043D\u0438 \u0441\u0438\u043B\u044C\u043D\u0456\u0448\u0435!","\u0427\u0430\u043F\u043B\u044F \u043B\u0435\u0442\u0438\u0442\u044C.","\u0425\u0432\u0438\u043B\u044F \u0431\u0456\u0436\u0438\u0442\u044C.","\u041B\u0438\u043D \u0445\u043E\u0432\u0430\u0454\u0442\u044C\u0441\u044F.","\u0421\u043E\u043D\u0446\u0435 \u0441\u0445\u043E\u0434\u0438\u0442\u044C.","\u0412\u0443\u0434\u043A\u0430 \u0433\u043D\u0435\u0442\u044C\u0441\u044F.","\u041A\u043B\u044E\u0454 \u043A\u0430\u0440\u0430\u0441\u044C!","\u0428\u0443\u043C\u0438\u0442\u044C \u043E\u0447\u0435\u0440\u0435\u0442.","\u0427\u0438\u0441\u0442\u0438\u0439 \u0441\u0442\u0430\u0432\u043E\u043A."],["\u0411\u0456\u0442 \u043B\u043E\u0432\u0438\u0442\u044C \u0440\u0438\u0431\u0443.","\u041D\u0430\u0434 \u043E\u0437\u0435\u0440\u043E\u043C \u0442\u0443\u043C\u0430\u043D.","\u0429\u0443\u043A\u0430 \u043B\u044E\u0431\u0438\u0442\u044C \u0433\u043B\u0438\u0431\u0438\u043D\u0443.","\u0421\u043E\u043C \u0436\u0438\u0432\u0435 \u043F\u0456\u0434 \u043A\u043E\u0440\u0447\u0435\u043C.","\u041B\u044F\u0449 \u043A\u043B\u044E\u0454 \u043D\u0430 \u0441\u0432\u0456\u0442\u0430\u043D\u043A\u0443.","\u0422\u0430\u0442\u043E \u0447\u0438\u0441\u0442\u0438\u0442\u044C \u0440\u0438\u0431\u0443.","\u0427\u043E\u0432\u0435\u043D \u043F\u043B\u0438\u0432\u0435 \u0434\u043E \u043E\u0441\u0442\u0440\u043E\u0432\u0430.","\u041C\u0438 \u0432\u0437\u044F\u043B\u0438 \u0447\u0435\u0440\u0432'\u044F\u0447\u043A\u0456\u0432.","\u041E\u043A\u0443\u043D\u044C \u0432\u0438\u0441\u0442\u0440\u0438\u0431\u043D\u0443\u0432 \u0437 \u0432\u043E\u0434\u0438.","\u0420\u0438\u0431\u0430\u043B\u043A\u0430 \u0437\u0432\u0430\u0440\u0438\u0432 \u044E\u0448\u043A\u0443.","\u041D\u0430 \u0433\u0430\u0447\u043A\u0443 \u0431\u043B\u0438\u0449\u0438\u0442\u044C \u043F\u043B\u0456\u0442\u043A\u0430.","\u0412\u0456\u0442\u0435\u0440 \u0436\u0435\u043D\u0435 \u0445\u0432\u0438\u043B\u0456.","\u0427\u0430\u0439\u043A\u0430 \u043A\u0440\u0443\u0436\u043B\u044F\u0454 \u043D\u0430\u0434 \u0432\u043E\u0434\u043E\u044E.","\u041F\u043E\u043F\u043B\u0430\u0432\u0435\u0446\u044C \u043B\u0435\u0434\u044C \u0433\u043E\u0439\u0434\u0430\u0454\u0442\u044C\u0441\u044F."],["\u0412\u0440\u0430\u043D\u0446\u0456 \u043D\u0430\u0434 \u043E\u0437\u0435\u0440\u043E\u043C \u0441\u0442\u043E\u0457\u0442\u044C \u0433\u0443\u0441\u0442\u0438\u0439 \u0442\u0443\u043C\u0430\u043D.","\u0421\u043F\u0440\u0430\u0432\u0436\u043D\u0456\u0439 \u0440\u0438\u0431\u0430\u043B\u043A\u0430 \u043D\u0435 \u043F\u043E\u0441\u043F\u0456\u0448\u0430\u0454.","\u041A\u0430\u0440\u0430\u0441\u044C \u0445\u043E\u0432\u0430\u0454\u0442\u044C\u0441\u044F \u0441\u0435\u0440\u0435\u0434 \u043B\u0430\u0442\u0430\u0442\u0442\u044F.","\u0411\u0456\u043B\u044F \u0441\u0442\u0430\u0440\u043E\u0433\u043E \u043C\u0456\u0441\u0442\u043A\u0430 \u043A\u043B\u044E\u0454 \u0432\u0435\u043B\u0438\u043A\u0438\u0439 \u043E\u043A\u0443\u043D\u044C.","\u0414\u0456\u0434\u0443\u0441\u044C \u043D\u0430\u0432\u0447\u0438\u0432 \u043C\u0435\u043D\u0435 \u0432'\u044F\u0437\u0430\u0442\u0438 \u0433\u0430\u0447\u043E\u043A.","\u0421\u043E\u043D\u0446\u0435 \u0437\u043E\u043B\u043E\u0442\u0438\u0442\u044C \u0432\u043E\u0434\u0443 \u0432 \u0442\u0438\u0445\u0456\u0439 \u0437\u0430\u0442\u043E\u0446\u0456.","\u0429\u0443\u043A\u0430 \u0441\u0445\u043E\u043F\u0438\u043B\u0430 \u0431\u043B\u0435\u0448\u043D\u044E \u0431\u0456\u043B\u044F \u043E\u0447\u0435\u0440\u0435\u0442\u0443.","\u041C\u0438 \u0432\u0456\u0434\u043F\u0443\u0441\u0442\u0438\u043B\u0438 \u043C\u0430\u043B\u0443 \u0440\u0438\u0431\u043A\u0443 \u043D\u0430\u0437\u0430\u0434 \u0443 \u0440\u0456\u0447\u043A\u0443.","\u041F\u0456\u0434 \u0432\u0435\u0447\u0456\u0440 \u043D\u0430\u0434 \u0432\u043E\u0434\u043E\u044E \u043B\u0456\u0442\u0430\u044E\u0442\u044C \u043B\u0430\u0441\u0442\u0456\u0432\u043A\u0438.","\u0427\u0438\u0441\u0442\u0438\u0439 \u0431\u0435\u0440\u0435\u0433 \u0440\u0430\u0434\u0443\u0454 \u043A\u043E\u0436\u043D\u043E\u0433\u043E \u0440\u0438\u0431\u0430\u043B\u043A\u0443."]]},5:{bait:3,spc:.85,pool:"\u0430\u043E\u0456\u043B\u0432\u043D\u043C\u043A\u0440\u0441\u0442\u0434\u0443\u043F\u0435\u044F\u0438\u0433\u0437\u0431\u044C\u0448\u0447\u0445\u0436\u044E\u0446\u0449\u0457\u0454\u0444\u0439\u0491",t:[["\u0424\u0430\u0439\u043B \u0437\u0431\u0435\u0440\u0456\u0433\u0441\u044F.","\u0420\u0438\u0431\u0430 \u043A\u043B\u044E\u0454!","\u041F\u0430\u0440\u043E\u043B\u044C \u043D\u0430\u0434\u0456\u0439\u043D\u0438\u0439?","\u0422\u0438\u0441\u043D\u0438 \u043F\u0440\u043E\u0431\u0456\u043B.","\u041F\u0430\u043F\u043A\u0430 \u043F\u043E\u0440\u043E\u0436\u043D\u044F.","\u0411\u0456\u0442 \u043F\u0440\u0430\u0446\u044E\u0454.","\u041C\u0438\u0448\u0430 \u043A\u043B\u0430\u0446\u043D\u0443\u043B\u0430.","\u041D\u043E\u0432\u0438\u0439 \u0441\u043B\u0430\u0439\u0434.","\u0412\u0443\u0434\u043A\u0430 \u0433\u043E\u0442\u043E\u0432\u0430.","\u0421\u0430\u0439\u0442 \u0432\u0456\u0434\u043A\u0440\u0438\u0442\u043E.","\u0490\u0430\u043D\u043E\u043A \u0431\u0456\u043B\u044F \u0432\u043E\u0434\u0438.","\u041A\u0443\u0440\u0441\u043E\u0440 \u0431\u043B\u0438\u043C\u0430\u0454.","\u041B\u0438\u0441\u0442 \u043D\u0430\u0434\u0456\u0441\u043B\u0430\u043D\u043E.","\u0414\u0438\u0441\u043A \u0437\u0430\u043F\u043E\u0432\u043D\u0435\u043D\u043E.","\u0429\u0443\u043A\u0430 \u0431\u043B\u0438\u0437\u044C\u043A\u043E!"],["\u0406\u043D\u0444\u043E\u0440\u043C\u0430\u0446\u0456\u044E \u0437\u0431\u0435\u0440\u0456\u0433\u0430\u044E\u0442\u044C \u0443 \u0444\u0430\u0439\u043B\u0430\u0445.","\u0429\u0443\u043A\u0430 \u0447\u0430\u0442\u0443\u0454 \u0431\u0456\u043B\u044F \u0431\u0435\u0440\u0435\u0433\u0430.","\u0411\u0440\u0430\u0443\u0437\u0435\u0440 \u0432\u0456\u0434\u043A\u0440\u0438\u0432\u0430\u0454 \u0441\u0430\u0439\u0442\u0438.","\u041F\u0430\u043F\u043A\u0438 \u0434\u043E\u043F\u043E\u043C\u0430\u0433\u0430\u044E\u0442\u044C \u043D\u0430\u0432\u0435\u0441\u0442\u0438 \u043B\u0430\u0434.","\u0420\u043E\u0431\u043E\u0442 \u0411\u0456\u0442 \u0440\u0430\u0445\u0443\u0454 \u0443\u043B\u043E\u0432.","\u041A\u043B\u0430\u0432\u0456\u0430\u0442\u0443\u0440\u0430 \u0432\u0432\u043E\u0434\u0438\u0442\u044C \u0442\u0435\u043A\u0441\u0442 \u0443 \u043A\u043E\u043C\u043F'\u044E\u0442\u0435\u0440.","\u041C\u043E\u043D\u0456\u0442\u043E\u0440 \u043F\u043E\u043A\u0430\u0437\u0443\u0454 \u0437\u043E\u0431\u0440\u0430\u0436\u0435\u043D\u043D\u044F.","\u041A\u043E\u0440\u043E\u043F \u0432\u0438\u0440\u0438\u043D\u0443\u0432 \u0431\u0456\u043B\u044F \u0491\u0430\u043D\u043A\u0443.","\u041B\u044F\u0449 \u0442\u0440\u0438\u043C\u0430\u0454\u0442\u044C\u0441\u044F \u0433\u043B\u0438\u0431\u0438\u043D\u0438.","\u041F\u043E\u0432\u0456\u0434\u043E\u043C\u043B\u0435\u043D\u043D\u044F \u043F\u0440\u0438\u0439\u0448\u043B\u043E \u043D\u0430 \u043F\u043E\u0448\u0442\u0443.","\u042F\u0440\u043B\u0438\u043A \u0432\u0456\u0434\u043A\u0440\u0438\u0432\u0430\u0454 \u043F\u0440\u043E\u0433\u0440\u0430\u043C\u0443.","\u0420\u0438\u0431\u0430\u043B\u043A\u0430 \u0437\u0430\u043F\u0438\u0441\u0430\u0432 \u0443\u043B\u043E\u0432 \u0443 \u0442\u0430\u0431\u043B\u0438\u0446\u044E.","\u041F\u0440\u0438\u043D\u0442\u0435\u0440 \u0434\u0440\u0443\u043A\u0443\u0454 \u0437\u0432\u0456\u0442.","\u0414\u043E\u043A\u0443\u043C\u0435\u043D\u0442 \u0442\u0440\u0435\u0431\u0430 \u0437\u0431\u0435\u0440\u0435\u0433\u0442\u0438."],["\u041D\u0430\u0434\u0456\u0439\u043D\u0438\u0439 \u043F\u0430\u0440\u043E\u043B\u044C \u043C\u0430\u0454 \u0431\u0443\u0442\u0438 \u0434\u043E\u0432\u0433\u0438\u043C \u0456 \u0441\u043A\u043B\u0430\u0434\u043D\u0438\u043C.","\u0420\u0438\u0431\u0430\u043B\u043A\u0430 \u0442\u0438\u0445\u043E \u0441\u0438\u0434\u0438\u0442\u044C \u043D\u0430 \u0434\u0435\u0440\u0435\u0432'\u044F\u043D\u043E\u043C\u0443 \u043C\u0456\u0441\u0442\u043A\u0443.","\u041E\u043F\u0435\u0440\u0430\u0446\u0456\u0439\u043D\u0430 \u0441\u0438\u0441\u0442\u0435\u043C\u0430 \u043A\u0435\u0440\u0443\u0454 \u0440\u043E\u0431\u043E\u0442\u043E\u044E \u043A\u043E\u043C\u043F'\u044E\u0442\u0435\u0440\u0430.","\u041D\u0435 \u0432\u0456\u0434\u043A\u0440\u0438\u0432\u0430\u0439 \u043B\u0438\u0441\u0442\u0438 \u0432\u0456\u0434 \u043D\u0435\u0437\u043D\u0430\u0439\u043E\u043C\u0438\u0445 \u043B\u044E\u0434\u0435\u0439.","\u0411\u0456\u0442 \u0437\u0431\u0435\u0440\u0456\u0433 \u0444\u043E\u0442\u043E \u0443\u043B\u043E\u0432\u0443 \u0432 \u043E\u043A\u0440\u0435\u043C\u0443 \u043F\u0430\u043F\u043A\u0443.","\u0412\u0440\u0430\u043D\u0446\u0456 \u043D\u0430\u0434 \u043E\u0437\u0435\u0440\u043E\u043C \u043A\u0440\u0443\u0436\u043B\u044F\u044E\u0442\u044C \u0431\u0456\u043B\u0456 \u0447\u0430\u0439\u043A\u0438.","\u041F\u0435\u0440\u0435\u0432\u0456\u0440\u044F\u0439 \u0456\u043D\u0444\u043E\u0440\u043C\u0430\u0446\u0456\u044E \u0432 \u043A\u0456\u043B\u044C\u043A\u043E\u0445 \u0434\u0436\u0435\u0440\u0435\u043B\u0430\u0445.","\u0412\u0435\u043B\u0438\u043A\u0438\u0439 \u043A\u043E\u0440\u043E\u043F \u0434\u043E\u0432\u0433\u043E \u043D\u0435 \u0437\u0434\u0430\u0432\u0430\u0432\u0441\u044F \u0440\u0438\u0431\u0430\u043B\u0446\u0456.","\u0421\u0442\u0432\u043E\u0440\u044E\u0439 \u0440\u0435\u0437\u0435\u0440\u0432\u043D\u0456 \u043A\u043E\u043F\u0456\u0457 \u0432\u0430\u0436\u043B\u0438\u0432\u0438\u0445 \u0444\u0430\u0439\u043B\u0456\u0432.","\u0490\u0430\u0432\u0430 \u0441\u0456\u043B\u0430 \u043D\u0430 \u0447\u043E\u0432\u0435\u043D \u0456 \u0434\u0438\u0432\u0438\u0442\u044C\u0441\u044F \u043D\u0430 \u0432\u043E\u0434\u0443."]]},6:{bait:3,spc:.7,pool:"\u0430\u043E\u0456\u043B\u0432\u043D\u043C\u043A\u0440\u0441\u0442\u0434\u0443\u043F\u0435\u044F\u0438\u0433\u0437\u0431\u044C\u0448\u0447\u0445\u0436\u044E\u0446\u0449\u0457\u0454\u0444\u0439\u0491",t:[["\u0410\u043B\u0433\u043E\u0440\u0438\u0442\u043C \u0432\u0438\u043A\u043E\u043D\u0430\u043D\u043E.","\u041A\u043B\u044E\u0454 \u043E\u043A\u0443\u043D\u044C!","\u0417\u043C\u0456\u043D\u043D\u0430 \u0437\u043C\u0456\u043D\u0438\u043B\u0430\u0441\u044C.","\u0426\u0438\u043A\u043B \u0437\u0430\u0432\u0435\u0440\u0448\u0435\u043D\u043E.","\u0423\u043C\u043E\u0432\u0430 \u0456\u0441\u0442\u0438\u043D\u043D\u0430.","\u0421\u043F\u0440\u0430\u0439\u0442 \u0440\u0443\u0445\u0430\u0454\u0442\u044C\u0441\u044F.","\u0411\u043B\u043E\u043A \u0432\u0441\u0442\u0430\u0432\u043B\u0435\u043D\u043E.","\u0422\u0430\u0431\u043B\u0438\u0446\u044F \u0433\u043E\u0442\u043E\u0432\u0430.","\u0424\u043E\u0440\u043C\u0443\u043B\u0430 \u043F\u0440\u0430\u0446\u044E\u0454.","\u0421\u043B\u0430\u0439\u0434 \u0434\u043E\u0434\u0430\u043D\u043E.","\u0429\u0443\u043A\u0430 \u043D\u0430 \u0433\u0430\u0447\u043A\u0443!","\u041B\u0456\u0447\u0438\u043B\u044C\u043D\u0438\u043A +1.","\u0421\u0446\u0435\u043D\u0430 \u0437\u043C\u0456\u043D\u0438\u043B\u0430\u0441\u044C.","\u041A\u043E\u0434 \u0437\u0430\u043F\u0443\u0449\u0435\u043D\u043E.","\u041F\u043E\u043C\u0438\u043B\u043A\u0443 \u0437\u043D\u0430\u0439\u0434\u0435\u043D\u043E."],["\u0426\u0438\u043A\u043B \u043F\u043E\u0432\u0442\u043E\u0440\u044E\u0454 \u043A\u043E\u043C\u0430\u043D\u0434\u0438 \u043A\u0456\u043B\u044C\u043A\u0430 \u0440\u0430\u0437\u0456\u0432.","\u041D\u0430 \u0441\u0432\u0456\u0442\u0430\u043D\u043A\u0443 \u0440\u0438\u0431\u0430 \u043A\u043B\u044E\u0454 \u043D\u0430\u0439\u043A\u0440\u0430\u0449\u0435.","\u041F\u0440\u0435\u0437\u0435\u043D\u0442\u0430\u0446\u0456\u044F \u0441\u043A\u043B\u0430\u0434\u0430\u0454\u0442\u044C\u0441\u044F \u0437\u0456 \u0441\u043B\u0430\u0439\u0434\u0456\u0432.","\u0417\u043C\u0456\u043D\u043D\u0430 \u0437\u0431\u0435\u0440\u0456\u0433\u0430\u0454 \u0437\u043D\u0430\u0447\u0435\u043D\u043D\u044F.","\u0421\u043F\u0440\u0430\u0439\u0442 \u0432\u0438\u043A\u043E\u043D\u0443\u0454 \u043A\u043E\u043C\u0430\u043D\u0434\u0438 \u0437\u0456 \u0441\u043A\u0440\u0438\u043F\u0442\u0443.","\u0423\u043C\u043E\u0432\u0430 \u043F\u0435\u0440\u0435\u0432\u0456\u0440\u044F\u0454, \u0447\u0438 \u043F\u0440\u0430\u0432\u0434\u0430 \u0446\u0435.","\u0420\u0438\u0431\u0430\u043B\u043A\u0430 \u0440\u0430\u0445\u0443\u0454 \u0443\u043B\u043E\u0432 \u0443 \u0442\u0430\u0431\u043B\u0438\u0446\u0456.","\u0424\u043E\u0440\u043C\u0443\u043B\u0430 \u043F\u043E\u0447\u0438\u043D\u0430\u0454\u0442\u044C\u0441\u044F \u0437\u0456 \u0437\u043D\u0430\u043A\u0430 \u0440\u0456\u0432\u043D\u043E\u0441\u0442\u0456.","\u041A\u043E\u0440\u043E\u043F \u043F\u043E\u0432\u0456\u043B\u044C\u043D\u043E \u043F\u043B\u0438\u0432\u0435 \u043F\u0456\u0434 \u043B\u0430\u0442\u0430\u0442\u0442\u044F\u043C.","\u0410\u043B\u0433\u043E\u0440\u0438\u0442\u043C \u043C\u0430\u0454 \u0447\u0456\u0442\u043A\u0438\u0439 \u043F\u043E\u0440\u044F\u0434\u043E\u043A \u0434\u0456\u0439.","\u0414\u0456\u0430\u0433\u0440\u0430\u043C\u0430 \u043F\u043E\u043A\u0430\u0437\u0443\u0454 \u0434\u0430\u043D\u0456 \u043D\u0430\u043E\u0447\u043D\u043E.","\u0421\u043E\u043C \u0445\u043E\u0432\u0430\u0454\u0442\u044C\u0441\u044F \u043F\u0456\u0434 \u0441\u0442\u0430\u0440\u0438\u043C \u043A\u043E\u0440\u0447\u0435\u043C.","\u0411\u043B\u043E\u043A\u0438 \u0441\u043A\u0440\u0438\u043F\u0442\u0443 \u0437'\u0454\u0434\u043D\u0443\u044E\u0442\u044C\u0441\u044F \u044F\u043A \u043F\u0430\u0437\u043B\u0438.","\u0414\u043B\u044F \u043F\u043E\u0448\u0443\u043A\u0443 \u0434\u043E\u0434\u0430\u0439 \u043A\u043B\u044E\u0447\u043E\u0432\u0456 \u0441\u043B\u043E\u0432\u0430."],["\u0423\u043C\u043E\u0432\u0430 \u0432 \u0430\u043B\u0433\u043E\u0440\u0438\u0442\u043C\u0456 \u0434\u043E\u043F\u043E\u043C\u0430\u0433\u0430\u0454 \u0432\u0438\u0431\u0440\u0430\u0442\u0438 \u043F\u0440\u0430\u0432\u0438\u043B\u044C\u043D\u0443 \u0434\u0456\u044E.","\u0412\u0435\u043B\u0438\u043A\u0430 \u0449\u0443\u043A\u0430 \u043D\u0435\u0441\u043F\u043E\u0434\u0456\u0432\u0430\u043D\u043E \u0441\u0445\u043E\u043F\u0438\u043B\u0430 \u0431\u043B\u0435\u0448\u043D\u044E \u0431\u0456\u043B\u044F \u043E\u0447\u0435\u0440\u0435\u0442\u0443.","\u0415\u043B\u0435\u043A\u0442\u0440\u043E\u043D\u043D\u0430 \u0442\u0430\u0431\u043B\u0438\u0446\u044F \u0441\u0430\u043C\u0430 \u043E\u0431\u0447\u0438\u0441\u043B\u044E\u0454 \u0444\u043E\u0440\u043C\u0443\u043B\u0438 \u0439 \u0431\u0443\u0434\u0443\u0454 \u0434\u0456\u0430\u0433\u0440\u0430\u043C\u0438.","\u041F\u0440\u043E\u0454\u043A\u0442 \u0441\u043A\u043B\u0430\u0434\u0430\u0454\u0442\u044C\u0441\u044F \u0437\u0456 \u0441\u043F\u0440\u0430\u0439\u0442\u0456\u0432, \u0441\u0446\u0435\u043D \u0456 \u0441\u043A\u0440\u0438\u043F\u0442\u0456\u0432.","\u0414\u043E\u0441\u0432\u0456\u0434\u0447\u0435\u043D\u0438\u0439 \u0440\u0438\u0431\u0430\u043B\u043A\u0430 \u0437\u043D\u0430\u0454, \u0434\u0435 \u0440\u0438\u0431\u0430 \u0445\u043E\u0432\u0430\u0454\u0442\u044C\u0441\u044F \u0432\u0434\u0435\u043D\u044C.","\u0426\u0438\u043A\u043B \u0456\u0437 \u043B\u0456\u0447\u0438\u043B\u044C\u043D\u0438\u043A\u043E\u043C \u043F\u043E\u0432\u0442\u043E\u0440\u044E\u0454 \u0434\u0456\u0457 \u0437\u0430\u0434\u0430\u043D\u0443 \u043A\u0456\u043B\u044C\u043A\u0456\u0441\u0442\u044C \u0440\u0430\u0437\u0456\u0432.","\u0413\u0430\u0440\u043D\u0430 \u043F\u0440\u0435\u0437\u0435\u043D\u0442\u0430\u0446\u0456\u044F \u043C\u0430\u0454 \u043C\u0430\u043B\u043E \u0442\u0435\u043A\u0441\u0442\u0443 \u0439 \u0437\u0440\u043E\u0437\u0443\u043C\u0456\u043B\u0456 \u0441\u0445\u0435\u043C\u0438.","\u041D\u0430 \u0441\u0432\u0456\u0442\u0430\u043D\u043A\u0443 \u043D\u0430\u0434 \u0440\u0456\u0447\u043A\u043E\u044E \u0441\u0442\u0435\u043B\u0438\u0442\u044C\u0441\u044F \u0433\u0443\u0441\u0442\u0438\u0439 \u0431\u0456\u043B\u0438\u0439 \u0442\u0443\u043C\u0430\u043D.","\u041F\u0435\u0440\u0435\u0434 \u0442\u0438\u043C \u044F\u043A \u0437\u0430\u043F\u0443\u0441\u043A\u0430\u0442\u0438 \u043F\u0440\u043E\u0433\u0440\u0430\u043C\u0443, \u043F\u0435\u0440\u0435\u0432\u0456\u0440 \u0457\u0457 \u0430\u043B\u0433\u043E\u0440\u0438\u0442\u043C.","\u0414\u0430\u043D\u0456 \u0432 \u0442\u0430\u0431\u043B\u0438\u0446\u0456 \u043C\u043E\u0436\u043D\u0430 \u0441\u043E\u0440\u0442\u0443\u0432\u0430\u0442\u0438 \u0439 \u0444\u0456\u043B\u044C\u0442\u0440\u0443\u0432\u0430\u0442\u0438 \u0437\u0430 \u0443\u043C\u043E\u0432\u043E\u044E."]]}},Gn=[{id:"plitka",n:"\u041F\u043B\u0456\u0442\u043A\u0430",tier:0,w:[.1,.4],c:["#5c6f80","#e8eef3"],p:"plain",r:12},{id:"karas",n:"\u041A\u0430\u0440\u0430\u0441\u044C",tier:0,w:[.2,.8],c:["#8a6418","#f2d27a"],p:"plain",r:12},{id:"okun",n:"\u041E\u043A\u0443\u043D\u044C",tier:0,w:[.2,.9],c:["#3f5a1e","#d9e3a0"],p:"stripes",r:10,fin:"#e8592c"},{id:"lyashch",n:"\u041B\u044F\u0449",tier:1,w:[.8,2.5],c:["#5b4b2e","#d8c9a4"],p:"plain",r:8},{id:"korop",n:"\u041A\u043E\u0440\u043E\u043F",tier:1,w:[1,5],c:["#6b4510","#e2b257"],p:"scales",r:8},{id:"sudak",n:"\u0421\u0443\u0434\u0430\u043A",tier:1,w:[1,4],c:["#4b5548","#d7dccd"],p:"stripes",r:6},{id:"shchuka",n:"\u0429\u0443\u043A\u0430",tier:2,w:[2,8],c:["#2f4a22","#dfe8b8"],p:"spots",r:6,long:1.45},{id:"som",n:"\u0421\u043E\u043C",tier:2,w:[8,30],c:["#2c2a22","#a59c86"],p:"spots",r:2,big:1.6,rare:1},{id:"zolota",n:"\u0417\u043E\u043B\u043E\u0442\u0430 \u0440\u0438\u0431\u043A\u0430",tier:2,w:[.1,.2],c:["#c2410c","#ffd166"],p:"plain",r:1.5,rare:1,gold:1}],je=null,Vn=un.get("ryb-sound",!1),zc=null,fs=null;function na(){if(!je)try{je=new(window.AudioContext||window.webkitAudioContext),zc=je.createGain(),zc.gain.value=1,zc.connect(je.destination)}catch{}return je&&je.state==="suspended"&&je.resume().catch(()=>{}),je&&Vn&&gv(),je}function nd(){return zc||je&&je.destination}function on(i,t,e,n,s,r){if(!Vn)return;let a=na();if(!a)return;let l=a.currentTime+(r||0),c=a.createOscillator(),o=a.createGain();c.type=e||"sine",c.frequency.setValueAtTime(i,l),s&&c.frequency.exponentialRampToValueAtTime(s,l+t),o.gain.setValueAtTime(n||.12,l),o.gain.exponentialRampToValueAtTime(1e-4,l+t),c.connect(o).connect(nd()),c.start(l),c.stop(l+t+.02)}var Nu={};function zp(i,t){if(Nu[t])return Nu[t];let e=i.sampleRate*2,n=i.createBuffer(1,e,i.sampleRate),s=n.getChannelData(0),r=0;for(let a=0;a<e;a++){let l=Math.random()*2-1;t==="brown"?(r=(r+.02*l)/1.02,s[a]=r*3.5):s[a]=l}return Nu[t]=n}function xi(i,t,e,n,s,r,a){if(!Vn)return;let l=na();if(!l)return;let c=l.currentTime+(r||0),o=l.createBufferSource();o.buffer=zp(l,"white");let h=l.createBiquadFilter();h.type=e||"lowpass",h.frequency.setValueAtTime(n||900,c),s&&h.frequency.exponentialRampToValueAtTime(s,c+i),a&&(h.Q.value=a);let u=l.createGain();u.gain.setValueAtTime(1e-4,c),u.gain.exponentialRampToValueAtTime(t||.25,c+Math.min(.02,i/4)),u.gain.exponentialRampToValueAtTime(1e-4,c+i),o.connect(h).connect(u).connect(nd()),o.start(c,Math.random()),o.stop(c+i+.02)}function Hu(i,t){for(let e=0;e<i;e++)on(900+Math.random()*900,.05,"sine",.035,500,(t||0)+.08+Math.random()*.35)}var Hi=(i,t)=>i+Math.random()*(t-i);function gv(){if(fs||!Vn||!je)return;let i=je,t=i.createGain();t.gain.value=0,t.connect(nd()),t.gain.linearRampToValueAtTime(1,i.currentTime+2.5),fs={g:t,nodes:[],timers:[]};let e=(c,o,h,u,d,f)=>{let p=i.createBufferSource();p.buffer=zp(i,c),p.loop=!0;let v=i.createBiquadFilter();v.type=o,v.frequency.value=h;let m=i.createGain();m.gain.value=u;let g=i.createOscillator(),_=i.createGain();g.frequency.value=d,_.gain.value=f,g.connect(_).connect(m.gain),p.connect(v).connect(m).connect(t),p.start(),g.start(),fs.nodes.push(p,g)};e("brown","lowpass",420,.05,.18,.03),e("white","bandpass",340,.006,.05,.004);let n=(c,o)=>{fs.timers.push(setTimeout(()=>{fs&&o()},c))},s=()=>{xi(.5,.05,"lowpass",600,260),n(Hi(1800,4200),s)},r=()=>{let c=2+Math.floor(Math.random()*4),o=Hi(2300,3400),h=Math.random();for(let u=0;u<c;u++){let d=u*Hi(.11,.17);h<.5?on(o,.09,"sine",.022,o*1.35,d):on(o*1.2,.07,"sine",.02,o*.85,d)}n(Hi(2500,7500),r)},a=()=>{on(700,.32,"sine",.03,660,0),on(560,.42,"sine",.03,530,.42),n(Hi(26e3,45e3),a)},l=()=>{xi(.35,.045,"lowpass",900,300),Hu(3,.05),n(Hi(14e3,3e4),l)};n(400,s),n(1200,r),n(Hi(9e3,16e3),a),n(Hi(8e3,15e3),l)}function _v(){if(!fs)return;let i=fs;fs=null,i.timers.forEach(clearTimeout);try{i.g.gain.linearRampToValueAtTime(0,je.currentTime+.6)}catch{}setTimeout(()=>{i.nodes.forEach(t=>{try{t.stop()}catch{}});try{i.g.disconnect()}catch{}},800)}["pointerdown","keydown"].forEach(i=>addEventListener(i,()=>{Vn&&na()},{once:!0,capture:!0}));document.addEventListener("visibilitychange",()=>{je&&(document.hidden?je.suspend().catch(()=>{}):Vn&&je.resume().catch(()=>{}))});var yn={cast:()=>{xi(.38,.16,"bandpass",500,2600,0,1.2);for(let i=0;i<14;i++)on(2600+Math.random()*300,.012,"square",.018,0,.18+i*.045)},plop:()=>{on(300,.18,"sine",.1,110),xi(.28,.22,"lowpass",900,300,.01),Hu(3,.02)},nibble:()=>{on(480,.07,"sine",.05,720),xi(.09,.06,"lowpass",1400,500)},bell:()=>{on(1318,.6,"sine",.1),setTimeout(()=>on(1760,.5,"sine",.07),90),xi(.25,.12,"lowpass",1200,400,.05)},click:()=>{xi(.018,.12,"highpass",3200,0),on(1700,.012,"square",.012)},bad:()=>{on(150,.18,"sawtooth",.05,120),on(1200,.15,"triangle",.015,1500)},splash:()=>{xi(.6,.32,"lowpass",1600,350),Hu(6,.05)},win:()=>{for(let i=0;i<5;i++)xi(.06,.12,"bandpass",900,500,.15+i*.11,2);[523,659,784,1046].forEach((i,t)=>setTimeout(()=>on(i,.25,"triangle",.08),350+t*110))},lose:()=>{on(2200,.12,"triangle",.05,700),on(400,.5,"sine",.07,120,.1)}},ln=ne("#gl"),Tn;try{Tn=new Vr({canvas:ln,antialias:!0,powerPreference:"high-performance"})}catch(i){throw ne("#nogl").hidden=!1,i}var Gu=Math.min(window.devicePixelRatio||1,1.5);Tn.setPixelRatio(Gu);Tn.outputColorSpace=De;Tn.toneMapping=ja;Tn.toneMappingExposure=1.05;var _e=new Is,Xe=new sn(52,1,.1,900),kc=new D(0,2.35,7.2);Xe.position.copy(kc);Xe.lookAt(0,.7,-6);var id=new D(-.45,.2,-1).normalize(),sd=new It("#ffd9b0"),rd=new It("#4a86c9"),ad=new It("#e9d6c0");_e.fog=new Ar(ad,35,230);var od={value:1},xv=new Nt(new rn(500,32,16),new Dn({side:Ke,depthWrite:!1,fog:!1,uniforms:{uTop:{value:rd},uHor:{value:sd},uSun:{value:id},uS:od},vertexShader:"varying vec3 vD;void main(){vD=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform vec3 uTop,uHor,uSun;uniform float uS;varying vec3 vD;void main(){float y=max(vD.y,0.);vec3 c=mix(uHor,uTop,pow(y,.55));float s=max(dot(normalize(vD),uSun),0.);c+=(vec3(1.,.8,.55)*pow(s,350.)*3.+vec3(1.,.7,.45)*pow(s,8.)*.35)*uS;gl_FragColor=vec4(c,1.);}"}));_e.add(xv);var kp=new zs("#cfe6ff","#4a5a3a",1.1);_e.add(kp);var ld=new os("#ffe2bd",2.2);ld.position.copy(id).multiplyScalar(50).setY(30);_e.add(ld);var Ys=new os("#fff1dc",0);Ys.position.set(2.5,5,9);_e.add(Ys);_e.add(Ys.target);var Hp=1,Wc=(i,t,e)=>(Math.sin(i*.29+t*.17+e*1.1)*.11+Math.sin(-i*.21+t*.43+e*1.4)*.07+Math.sin(i*.83+t*.37+e*2.1)*.035+Math.sin(i*1.7-t*1.3+e*2.7)*.022)*Hp,Zr={uT:{value:0},uA:{value:1},uS:od,uSun:{value:id},uDeep:{value:new It("#0f3b4f")},uShal:{value:new It("#2f7f86")},uSky:{value:rd},uHor:{value:sd},uFog:{value:ad},uFN:{value:35},uFF:{value:230},uRip:{value:new Te(0,0,-99,0)}},Gp=new Nt(new bn(600,600,160,160),new Dn({uniforms:Zr,fog:!1,vertexShader:`uniform float uT,uA;uniform vec4 uRip;varying vec3 vW;varying vec3 vN;
 float h(vec2 p){float r=0.;float d=distance(p,uRip.xy);float a=uT-uRip.z;if(a>0.&&a<3.)r=sin(d*7.-a*9.)*.06*exp(-d*.6)*(1.-a/3.)*smoothstep(a*3.2+.3,a*3.2-.6,d);
  return (sin(p.x*.29+p.y*.17+uT*1.1)*.11+sin(-p.x*.21+p.y*.43+uT*1.4)*.07+sin(p.x*.83+p.y*.37+uT*2.1)*.035+sin((p.x*1.7-p.y*1.3)+uT*2.7)*.022)*uA+r;}
 void main(){vec4 w=modelMatrix*vec4(position,1.);float e=.06;float y=h(w.xz);float hx=h(w.xz+vec2(e,0.))-y;float hz=h(w.xz+vec2(0.,e))-y;vN=normalize(vec3(-hx/e,1.,-hz/e));w.y+=y;vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,fragmentShader:`uniform float uT,uA,uS,uFN,uFF;uniform vec3 uSun,uDeep,uShal,uSky,uHor,uFog;uniform vec4 uRip;varying vec3 vW;varying vec3 vN;
 float h(vec2 p){float r=0.;float d=distance(p,uRip.xy);float a=uT-uRip.z;if(a>0.&&a<3.)r=sin(d*7.-a*9.)*.06*exp(-d*.6)*(1.-a/3.)*smoothstep(a*3.2+.3,a*3.2-.6,d);
  return (sin(p.x*.29+p.y*.17+uT*1.1)*.11+sin(-p.x*.21+p.y*.43+uT*1.4)*.07+sin(p.x*.83+p.y*.37+uT*2.1)*.035+sin((p.x*1.7-p.y*1.3)+uT*2.7)*.022)*uA+r;}
 void main(){vec3 v=normalize(cameraPosition-vW);vec2 q=vW.xz;float e0=.04,y0=h(q);vec3 pn=normalize(vec3(-(h(q+vec2(e0,0.))-y0)/e0,1.,-(h(q+vec2(0.,e0))-y0)/e0));
  vec3 n=normalize(pn+vec3(sin(q.x*6.1+q.y*2.3+uT*3.)*.035+sin(q.y*8.7-q.x*3.1-uT*2.3)*.025+sin((q.x*13.+q.y*17.)+uT*4.1)*.012,0.,cos(q.y*7.3+q.x*1.7+uT*2.6)*.035+sin(q.x*10.9-q.y*4.4+uT*1.7)*.025+cos((q.x*15.-q.y*11.)-uT*3.7)*.012));
  float fr=pow(1.-max(dot(n,v),0.),4.);vec3 r=reflect(-v,n);vec3 sk=mix(uHor,uSky,clamp(r.y*1.6,0.,1.));
  vec3 c=mix(uShal,uDeep,clamp(length(q-vec2(0.,6.))/40.,0.,1.));c=mix(c,sk,clamp(fr*.9+.12,0.,1.));
  float sp=pow(max(dot(r,uSun),0.),260.)*2.2+pow(max(dot(r,uSun),0.),20.)*.18;c+=vec3(1.,.85,.6)*sp*uS;
  float d=distance(cameraPosition,vW);c=mix(c,uFog,smoothstep(uFN,uFF,d));gl_FragColor=vec4(c,1.);}`}));Gp.rotation.x=-Math.PI/2;_e.add(Gp);var yv=new ge({color:"#557a4c",roughness:1,flatShading:!0});for(let i=0;i<9;i++){let t=new Nt(new is(1,1),yv),e=-150+i*38+Math.random()*12;t.scale.set(26+Math.random()*16,7+Math.random()*9,14+Math.random()*6),t.position.set(e,-2,-120-Math.random()*25),_e.add(t)}var vv=(()=>{let i=[],t=new we(.12,.16,.9,6);return t.translate(0,.45,0),i.push(t),[[1.15,1.5,.55],[.9,1.3,1.35],[.62,1.1,2.05]].forEach(([e,n,s],r)=>{let a=new ui(e,n,8,1);a.rotateY(r*.4),a.translate(0,s+n/2,0),i.push(a)}),i.forEach(e=>{e.deleteAttribute("uv");let n=e.attributes.position.count,s=new Float32Array(n*3);for(let r=0;r<n;r++){let a=e.attributes.position.getY(r),l=e===i[0]?-1:Math.min(1,a/3.2);l<0?(s[r*3]=.32,s[r*3+1]=.2,s[r*3+2]=.12):(s[r*3]=.55+l*.45,s[r*3+1]=.6+l*.4,s[r*3+2]=.55+l*.35)}e.setAttribute("color",new Oe(s,3))}),Du(i)})(),Vu=new zn(vv,new ge({color:"#ffffff",vertexColors:!0,roughness:.9,flatShading:!0,color:"#7d8f74"}),340),ms=new ce,gs=new Mn,_s=new D,Zs=new D;for(let i=0;i<340;i++){let t=-110+Math.random()*220,e=-62-Math.random()*26,n=1+Math.random()*1.6;_s.set(n*1.15,n*(1.05+Math.random()*.5),n*1.15),Zs.set(t,-.3,e),ms.compose(Zs,gs,_s),Vu.setMatrixAt(i,ms),Vu.setColorAt(i,new It().setHSL(.3+Math.random()*.07,.45,.17+Math.random()*.1))}_e.add(Vu);{let i=[],t=new we(.13,.18,1.2,6);t.translate(0,.6,0),i.push(t),[[0,1.9,0,.95],[.55,1.6,.2,.7],[-.5,1.65,-.15,.72],[.1,2.45,.1,.6]].forEach(([s,r,a,l])=>{let c=new is(l,1);c.translate(s,r,a),i.push(c)}),i.forEach(s=>{s.deleteAttribute("uv"),s.deleteAttribute("normal")});let e=Du(i.map(s=>s.toNonIndexed()));e.computeVertexNormals();let n=new zn(e,new ge({color:"#9aa88a",roughness:.95,flatShading:!0}),70);for(let s=0;s<70;s++){let r=-100+Math.random()*200,a=-60-Math.random()*14,l=1.1+Math.random()*1.1;_s.set(l,l*(.9+Math.random()*.3),l),gs.setFromEuler(new Bn(0,Math.random()*6,0)),Zs.set(r,-.3,a),ms.compose(Zs,gs,_s),n.setMatrixAt(s,ms),n.setColorAt(s,new It().setHSL(.2+Math.random()*.1,.42,.22+Math.random()*.1))}gs.identity(),_e.add(n)}var Mv=new ge({color:"#5f7d3a",roughness:1,flatShading:!0});[[-15,-6],[16,-9]].forEach(([i,t])=>{let e=new Nt(new rn(1,16,8),Mv);e.scale.set(9,1.3,16),e.position.set(i,-.6,t),_e.add(e)});var Vp=new we(.018,.03,1,4);Vp.translate(0,.5,0);var Wu=new zn(Vp,new ge({color:"#7c8a3c",roughness:.8}),220),Sv=new Ds(.04,.18,3,6),Xu=new zn(Sv,new ge({color:"#5a3a1e",roughness:.9}),60),qu=[];for(let i=0;i<220;i++){let e=(i%2?1:-1)*(5.2+Math.random()*4.5),n=1.5-Math.random()*13,s=1.1+Math.random()*1.4;qu.push({x:e,z:n,h:s,ph:Math.random()*6,head:i<60})}function bv(i){for(let t=0;t<qu.length;t++){let e=qu[t],n=Math.sin(i*1.3+e.ph)*.07+Math.sin(i*.4+e.x)*.04;if(gs.setFromEuler(new Bn(n,0,n*.6)),_s.set(1,e.h,1),Zs.set(e.x,-.1,e.z),ms.compose(Zs,gs,_s),Wu.setMatrixAt(t,ms),e.head){let s=new D(0,e.h*.92,0).applyQuaternion(gs).add(Zs);_s.set(1,1,1),ms.compose(s,gs,_s),Xu.setMatrixAt(t,ms)}}Wu.instanceMatrix.needsUpdate=!0,Xu.instanceMatrix.needsUpdate=!0}_e.add(Wu,Xu);var Ev=new ge({color:"#3f7f3a",roughness:.7,side:Ge}),Wp=[];for(let i=0;i<14;i++){let t=new es(.35+Math.random()*.25,20,.35,Math.PI*2-.5),e=new Nt(t,Ev);e.rotation.x=-Math.PI/2,e.rotation.z=Math.random()*6;let n=(i%2?1:-1)*(2.8+Math.random()*3),s=-1-Math.random()*9;if(e.position.set(n,0,s),_e.add(e),Wp.push(e),i%4===0){let r=new Nt(new ui(.12,.14,8,1,!0),new ge({color:"#fff5f8",side:Ge,emissive:"#553344",emissiveIntensity:.2}));r.position.y=.06,r.rotation.x=Math.PI,e.add(r),r.rotation.set(Math.PI/2,0,0)}}var Xp=new ge({color:"#8a5a33",roughness:.85});for(let i=0;i<14;i++){let t=new Nt(new Pn(2.6,.08,.3),Xp.clone());t.material.color.offsetHSL(0,0,(Math.random()-.5)*.08),t.position.set(0,.45,9.6-i*.34),_e.add(t)}[[-1.2,5.3],[1.2,5.3],[-1.2,8],[1.2,8]].forEach(([i,t])=>{let e=new Nt(new we(.09,.1,2.2,8),Xp);e.position.set(i,-.5,t),_e.add(e)});function Tv(){let i=document.createElement("canvas");i.width=i.height=128;let t=i.getContext("2d");for(let n=0;n<14;n++){let s=30+Math.random()*68,r=45+Math.random()*38,a=Math.min(14+Math.random()*24,s-2,126-s,r-2,126-r),l=t.createRadialGradient(s,r,0,s,r,a);l.addColorStop(0,"rgba(255,255,255,.9)"),l.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=l,t.beginPath(),t.arc(s,r,a,0,7),t.fill()}let e=new In(i);return e.colorSpace=De,e}var cd=[];for(let i=0;i<9;i++){let t=new Ps(new Qi({map:Tv(),transparent:!0,opacity:.85,fog:!1,depthWrite:!1,color:"#fff4ea"}));t.scale.set(70+Math.random()*50,30+Math.random()*16,1),t.position.set(-220+i*55+Math.random()*20,45+Math.random()*35,-300-Math.random()*60),_e.add(t),cd.push(t)}var qp=[];for(let i=0;i<4;i++){let t=new fe;t.setAttribute("position",new Vt([-.6,0,0,0,0,0,0,0,0,.6,0,0],3));let e=new Di(t,new Jn({color:"#2b2b33",fog:!1}));e.position.set(-60-i*9,24+i*2.5,-90-i*4),e.scale.setScalar(1.6),_e.add(e),qp.push({l:e,ph:i*1.3})}var vi=new Ue;_e.add(vi);var hd=4.6,Yp=new Nt(new we(.012,.032,hd,8),new ge({color:"#7a4a24",roughness:.45,metalness:.15}));Yp.position.y=hd/2;vi.add(Yp);var Zc=new Nt(new we(.08,.08,.08,16),new ge({color:"#9aa3ad",metalness:.8,roughness:.3}));Zc.rotation.z=Math.PI/2;Zc.position.set(.06,.6,0);vi.add(Zc);vi.position.set(1.45,.55,6.4);vi.rotation.set(-1.05,.32,.16);var Xc=new Re;Xc.position.y=hd;vi.add(Xc);var Yu=40,$p=new fe;$p.setAttribute("position",new Vt(new Float32Array(Yu*3),3));var fo=new Pr($p,new Jn({color:"#f1f1f1",transparent:!0,opacity:.75}));_e.add(fo);var ei=new Ue;_e.add(ei);var wv=new Nt(new rn(.09,16,8,0,Math.PI*2,0,Math.PI/2),new ge({color:"#ff2d2d",roughness:.4,emissive:"#550000"})),Av=new Nt(new rn(.09,16,8,0,Math.PI*2,Math.PI/2,Math.PI/2),new ge({color:"#ffffff",roughness:.4})),Zp=new Nt(new we(.012,.012,.16,6),new ge({color:"#ff2d2d"}));Zp.position.y=.14;ei.add(wv,Av,Zp);ei.scale.setScalar(2.2);var ni=new Nt(new es(.5,24),new gn({color:"#06212b",transparent:!0,opacity:0,depthWrite:!1}));ni.rotation.x=-Math.PI/2;ni.scale.set(1.8,.6,1);_e.add(ni);var go=140,ud=new fe,Vi=new Float32Array(go*3),$s=new Float32Array(go*3),Hc=new Float32Array(go);ud.setAttribute("position",new Oe(Vi,3));var qc=document.createElement("canvas");qc.width=qc.height=32;{let i=qc.getContext("2d"),t=i.createRadialGradient(16,16,0,16,16,16);t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=t,i.fillRect(0,0,32,32)}var Rv=new Lr(ud,new Ls({size:.12,map:new In(qc),transparent:!0,depthWrite:!1,color:"#e6f6ff"}));_e.add(Rv);var Cv=0;function js(i,t,e){for(let n=0;n<t;n++){let s=Cv++%go;Vi[s*3]=i.x,Vi[s*3+1]=i.y+.02,Vi[s*3+2]=i.z;let r=Math.random()*6.28,a=(.6+Math.random())*(e||1);$s[s*3]=Math.cos(r)*a*.9,$s[s*3+1]=1.6+Math.random()*2.2*(e||1),$s[s*3+2]=Math.sin(r)*a*.9,Hc[s]=1}}var Gc=[];function ia(i){let t=new Nt(new Fs(.9,1,40),new gn({color:"#ffffff",transparent:!0,opacity:.6,depthWrite:!1}));t.rotation.x=-Math.PI/2,t.position.set(i.x,.03,i.z),t.scale.setScalar(.1),_e.add(t),Gc.push({m:t,t:0}),Zr.uRip.value.set(i.x,i.z,Ju.getElapsedTime(),0)}var Uu={plitka:{d:.3,hump:.1,snout:.45,th:.42,tail:"fork",eye:"#c92a2a",fin:"#d9622b",dors:[.45,.62,.22],anal:[.22,.36,.12],pel:1},karas:{d:.48,hump:.18,snout:.38,th:.4,tail:"notch",eye:"#d4a017",fin:"#9a6a1c",dors:[.3,.66,.2],anal:[.18,.3,.12],pel:1},okun:{d:.36,hump:.3,snout:.55,th:.45,tail:"fork",eye:"#e8a317",fin:"#e8592c",dors:[.28,.72,.26],spiny:1,anal:[.2,.32,.13],pel:1,stripes:6},lyashch:{d:.56,hump:.3,snout:.5,th:.28,tail:"fork",eye:"#e3c27a",fin:"#6b5a3a",dors:[.48,.62,.26],anal:[.1,.48,.14],pel:1},korop:{d:.38,hump:.22,snout:.4,th:.46,tail:"fork",eye:"#d4a017",fin:"#7a4a12",dors:[.25,.7,.16],anal:[.18,.3,.12],pel:1,barb:2,bigScale:1},sudak:{d:.25,hump:.08,snout:.7,th:.4,tail:"fork",eye:"#bfc7c0",fin:"#7d8574",dors:[.25,.72,.22],spiny:1,anal:[.16,.3,.12],pel:1,stripes:8,spotsFin:1},shchuka:{d:.19,hump:.02,snout:.95,th:.5,tail:"fork",eye:"#e8c547",fin:"#8a6a2a",dors:[.1,.28,.18],anal:[.1,.26,.14],pel:1,spots:1,duck:1},som:{d:.22,hump:.04,snout:.2,th:.72,tail:"round",eye:"#d4b04a",fin:"#3b362a",dors:[.62,.7,.1],anal:[.04,.58,.1],pel:1,barb:6,flatHead:1},zolota:{d:.46,hump:.16,snout:.4,th:.4,tail:"veil",eye:"#f3e6c0",fin:"#ff922b",dors:[.3,.66,.24],anal:[.18,.3,.14],pel:1,gold:1}};function Iv(i,t){let e=document.createElement("canvas");e.width=512,e.height=256;let n=e.getContext("2d"),s=n.createLinearGradient(0,0,0,256);if(s.addColorStop(0,i.c[0]),s.addColorStop(.38,i.c[0]),s.addColorStop(.62,i.c[1]),s.addColorStop(1,"#fbfaf4"),n.fillStyle=s,n.fillRect(0,0,512,256),t.gold){let c=n.createLinearGradient(0,0,512,0);c.addColorStop(0,"rgba(255,220,120,.25)"),c.addColorStop(.6,"rgba(255,255,255,.15)"),c.addColorStop(1,"rgba(255,200,80,.3)"),n.fillStyle=c,n.fillRect(0,0,512,256)}if(t.stripes){n.fillStyle="rgba(15,22,10,.55)";for(let c=0;c<t.stripes;c++){let o=70+c*(330/t.stripes);n.beginPath(),n.moveTo(o,0),n.quadraticCurveTo(o+14,60,o+4,118),n.lineTo(o+18,118),n.quadraticCurveTo(o+30,60,o+20,0),n.fill()}}if(t.spots)for(let c=0;c<120;c++){let o=40+Math.random()*440,h=24+Math.random()*130;n.fillStyle=`rgba(${i.id==="som"?"20,18,12":"235,240,190"},${.35+Math.random()*.3})`,n.beginPath(),n.ellipse(o,h,5+Math.random()*7,3+Math.random()*4,Math.random(),0,7),n.fill()}let r=t.bigScale?18:9;n.lineWidth=t.bigScale?2.2:1.2;for(let c=r;c<236;c+=r*.72)for(let o=(c/r|0)%2*r*.5+40;o<470;o+=r){let h=c<120?.28:.14;n.strokeStyle=`rgba(0,0,0,${h})`,n.beginPath(),n.arc(o,c,r*.62,.15*Math.PI,.85*Math.PI),n.stroke(),n.strokeStyle=`rgba(255,255,255,${h*.9})`,n.beginPath(),n.arc(o,c-1.5,r*.55,.25*Math.PI,.75*Math.PI),n.stroke()}n.strokeStyle="rgba(30,30,20,.45)",n.lineWidth=2,n.beginPath(),n.moveTo(30,112),n.bezierCurveTo(160,96,320,88,410,82),n.stroke(),n.strokeStyle="rgba(0,0,0,.35)",n.lineWidth=4,n.beginPath(),n.arc(470,128,70,Math.PI*.62,Math.PI*1.38),n.stroke(),n.strokeStyle="rgba(255,255,255,.35)",n.lineWidth=2,n.beginPath(),n.arc(466,128,70,Math.PI*.64,Math.PI*1.36),n.stroke();let a=n.createLinearGradient(400,0,512,0);a.addColorStop(0,"rgba(0,0,0,0)"),a.addColorStop(1,"rgba(0,0,0,.25)"),n.fillStyle=a,n.fillRect(400,0,112,256);let l=new In(e);return l.colorSpace=De,l.anisotropy=4,l}function Pv(i){let t=document.createElement("canvas");t.width=t.height=128;let e=t.getContext("2d");e.fillStyle=i,e.fillRect(0,0,128,128),e.strokeStyle="rgba(0,0,0,.35)",e.lineWidth=2;for(let s=4;s<128;s+=10)e.beginPath(),e.moveTo(s,0),e.lineTo(s,128),e.stroke();e.strokeStyle="rgba(255,255,255,.25)",e.lineWidth=1;for(let s=8;s<128;s+=10)e.beginPath(),e.moveTo(s,0),e.lineTo(s,128),e.stroke();let n=new In(t);return n.colorSpace=De,n.wrapS=n.wrapT=Sr,n}function Lv(i,t,e){let n=e?22:44,s=e?14:28,r=[],a=[],l=[],c=1.6*t,o=.13,h=d=>{let f=Math.pow(Math.max(0,1-d),.3+i.snout*.45),p=Math.pow(d,.55);return Math.max(o*(1-d*2),f*p*1.75)};for(let d=0;d<=n;d++){let f=d/n,p=-c/2+f*c,v=i.d*t*h(f),m=v*(1+i.hump*Math.sin(Math.PI*f)),g=v*(1-i.hump*.35),_=v*i.th*(i.flatHead&&f>.7?1.6:1)*(i.duck&&f>.85?.7:1);for(let b=0;b<=s;b++){let y=b/s*Math.PI*2,A=Math.cos(y),w=Math.sin(y),x=A>0?A*m:A*g;r.push(p,x,w*_),a.push(f,1-(1-A)/2)}}for(let d=0;d<n;d++)for(let f=0;f<s;f++){let p=d*(s+1)+f,v=p+s+1;l.push(p,v,p+1,v,v+1,p+1)}let u=new fe;return u.setAttribute("position",new Vt(r,3)),u.setAttribute("uv",new Vt(a,2)),u.setIndex(l),u.computeVertexNormals(),u.userData.prof=h,u}function ho(i,t,e){let n=new kn;n.moveTo(i[0][0],i[0][1]);for(let a=1;a<i.length;a++){let l=i[a];l.length===4?n.quadraticCurveTo(l[0],l[1],l[2],l[3]):n.lineTo(l[0],l[1])}let s=new Os(n,12),r=s.attributes.uv;for(let a=0;a<r.count;a++)r.setXY(a,r.getX(a)*(e||4),r.getY(a)*4);return new Nt(s,t)}function Kc(i,t){let e=Uu[i.id]||Uu[i.boss&&i.boss.base]||Uu.karas,n=new Ue,s=(i.long||1)*(i.big||1),r=1.6*s,a=!ed&&!t,l=a?Fr:ge,c=new l(Object.assign({map:Iv(i,e),roughness:.42,metalness:e.gold||i.gold?.45:.12,emissive:e.gold?"#5a2200":"#000",emissiveIntensity:e.gold?.25:0},a?{clearcoat:.8,clearcoatRoughness:.28}:{})),o=Lv(e,s,t),h=new Nt(o,c);n.add(h);let u=o.userData.prof,d=H=>e.d*s*u(H),f=i.fin||e.fin,p=new ge({map:Pv(f),roughness:.55,side:Ge,transparent:!0,opacity:.86,depthWrite:!1}),v=H=>-r/2+H*r,m=H=>d(H)*(1+e.hump*Math.sin(Math.PI*H)),g=H=>-d(H)*(1-e.hump*.35);{let[H,P,G]=e.dors,X=v(H),W=v(P),ot=m(H)*.92,Z=m(P)*.92,nt=G*s,rt=[[X,ot]];if(e.spiny){for(let j=1;j<=9;j++){let yt=X+(W-X)*j/9,wt=ot+(Z-ot)*j/9;rt.push([yt-(W-X)/9*.5,wt+nt*(1-.35*j/9)]),rt.push([yt,wt+nt*.55*(1-.3*j/9)])}rt.push([W,Z])}else rt.push([X+(W-X)*.25,ot+nt*1.05],[X+(W-X)*.55,ot+nt*.95,W,Z]);let Rt=ho(rt,p);n.add(Rt)}{let[H,P,G]=e.anal,X=v(H),W=v(P),ot=g(H)*.9,Z=g(P)*.9,nt=G*s;n.add(ho([[X,ot],[X+(W-X)*.2,ot-nt],[X+(W-X)*.6,ot-nt*.8,W,Z]],p))}[-1,1].forEach(H=>{let P=ho([[0,0],[-.16*s,-.09*s],[-.24*s,.01*s,-.02*s,.04*s]],p);P.position.set(v(.74),g(.74)*.35,H*d(.74)*e.th*.95),P.rotation.set(H*.5,H*.35,-.35),n.add(P);let G=ho([[0,0],[-.13*s,-.1*s],[-.18*s,-.01*s,-.01*s,.02*s]],p);G.position.set(v(.5),g(.5)*.85,H*d(.5)*e.th*.6),G.rotation.set(H*.7,0,-.2),n.add(G)});let _=new Ue,b=Math.max(d(0),.05*s)*1.2,y=(e.tail==="veil"?1.9:1)*s,A=e.tail==="round"?[[0,b*.4],[-.34*y,.3*y,-.34*y,0],[-.34*y,-.3*y,0,-b*.4]]:e.tail==="notch"?[[0,b*.4],[-.36*y,.3*y],[-.28*y,0],[-.36*y,-.3*y],[0,-b*.4]]:e.tail==="veil"?[[0,b*.3],[-.35*y,.42*y,-.42*y,.2*y],[-.3*y,0],[-.42*y,-.2*y],[-.35*y,-.42*y,0,-b*.3]]:[[0,b*.4],[-.42*y,.36*y],[-.24*y,.02*y],[-.42*y,-.36*y],[0,-b*.4]],w=ho(A,p,3);_.add(w),_.position.x=v(.015),n.add(_);let x=i.id==="zolota"?.76:e.snout<.45?.82:.86,T=v(x),U=m(x)*.3,I=d(x)*e.th*.92,L=Math.max(.045,.06*Math.sqrt(s))*(i.id==="zolota"?1.1:1);if([-1,1].forEach(H=>{let P=new Ue,G=new Nt(new rn(L,16,12),new ge({color:e.eye,roughness:.3,metalness:.2}));P.add(G);let X=new Nt(new rn(L*.6,14,10),new ge({color:"#050505",roughness:.05}));X.position.z=H*L*.5,P.add(X);let W=new Nt(new rn(L*.18,8,6),new gn({color:"#ffffff"}));W.position.set(L*.25,L*.3,H*L*.95),P.add(W),P.scale.z=.55,P.position.set(T,U,H*Math.max(I-L*(e.d>.44?1:.6),I*.35)),n.add(P)}),e.barb){let H=new ge({color:i.c[0],roughness:.6});for(let P=0;P<e.barb;P++){let G=P%2?1:-1,X=(e.barb>2?.55:.16)*s*(P<2?1:.6),W=new ns([new D(0,0,0),new D(X*.4,-X*.15,G*X*.3),new D(X*.8,-X*.45,G*X*.6),new D(X,-X*.8,G*X*.7)]),ot=new Nt(new Bs(W,10,.008*s+.004,5),H);ot.position.set(v(.97),g(.97)*.2-P*.01,G*.02),ot.rotation.y=Math.PI*(P<2?0:.15*G),n.add(ot)}}let F=new Re;return F.position.set(r/2-.02*s,g(.98)*.1,0),n.add(F),n.userData.mouth=F,n.traverse(H=>{H.isMesh&&(H.castShadow=!1)}),n.userData.tail=_,n}var Pe=+new URLSearchParams(location.search).get("k")||un.get("ryb-k",3);Js[Pe]||(Pe=3);var Mi=ne("#mob"),Zt=Object.assign({caught:{},total:0,lost:0,best:{},xp:0,junk:{},trophy:{},bossCD:0},un.get("ryb-save",{})),Si=(()=>{try{return sessionStorage.getItem("ryb-mode")}catch{return null}})(),cn=()=>Si==="1",bi=()=>Si==="2",Qr="",$u=!1,Ks=!1,Kr=0,Kp=()=>window.SYLA?SYLA.kind("rybalka"):"",At="idle",ps="",ds=0,xn="",yi=0,ys=0,Wn=0,wn=0,qt=null,Bt=null,Jr=0,Zu=0,uo=0,Jp=0,xs=0,ta=[],Jc=0,Ku=new D(0,0,-9),Me=new D(0,0,-9),Ju=new Ka,Jt={msg:ne("#msg"),tgt:ne("#tgt"),hint:ne("#hint"),bar:ne("#bar"),barI:ne("#bar i"),btn:ne("#cast"),lay:ne("#lay")},Ei=()=>Math.min(12,1+Math.floor(Zt.xp/3));function jc(){let i=Ei();return{m:Math.max(.6,1-(i-1)*.04),bait:Math.min(4,Js[Pe].bait+(i>=5?1:0)+(i>=9?1:0)),errK:Math.max(.16,.35-(i-1)*.016),L:i}}var Yc=[{id:"tsar",n:"\u0426\u0430\u0440-\u0429\u0443\u043A\u0430",base:"shchuka",s:2,crown:1,w:[14,20],say:"\u{1F451} \u0426\u0435 \u0441\u0430\u043C\u0430 \u0426\u0430\u0440-\u0429\u0443\u043A\u0430! \u0422\u0440\u0438 \u0440\u0438\u0432\u043A\u0438 \u2014 \u043D\u0435 \u0432\u0456\u0434\u043F\u0443\u0441\u043A\u0430\u0439!"},{id:"taras",n:"\u0421\u043E\u043C \u0422\u0430\u0440\u0430\u0441",base:"som",s:1.35,w:[45,70],say:"\u{1F40B} \u041A\u043B\u044E\u0454 \u0441\u0442\u0430\u0440\u0438\u0439 \u0421\u043E\u043C \u0422\u0430\u0440\u0430\u0441 \u2014 \u043D\u0430\u0439\u0431\u0456\u043B\u044C\u0448\u0438\u0439 \u0443 \u0446\u044C\u043E\u043C\u0443 \u043E\u0437\u0435\u0440\u0456!"},{id:"almaz",n:"\u0414\u0456\u0430\u043C\u0430\u043D\u0442\u043E\u0432\u0438\u0439 \u041A\u043E\u0440\u043E\u043F",base:"korop",s:2,shiny:1,w:[10,14],say:"\u{1F48E} \u0414\u0456\u0430\u043C\u0430\u043D\u0442\u043E\u0432\u0438\u0439 \u041A\u043E\u0440\u043E\u043F! \u0419\u043E\u0433\u043E \u0431\u0430\u0447\u0438\u043B\u0438 \u043B\u0438\u0448\u0435 \u0432 \u043B\u0435\u0433\u0435\u043D\u0434\u0430\u0445\u2026"}],$r=[{id:"chobit",n:"\u0421\u0442\u0430\u0440\u0438\u0439 \u0447\u0435\u0440\u0435\u0432\u0438\u043A",e:"\u{1F462}",joke:"\u0425\u0442\u043E\u0441\u044C \u0437\u0430\u0433\u0443\u0431\u0438\u0432 \u0439\u043E\u0433\u043E \u0440\u043E\u043A\u0456\u0432 \u0441\u043E\u0440\u043E\u043A \u0442\u043E\u043C\u0443. \u0422\u0435\u043F\u0435\u0440 \u0443 \u0442\u0435\u0431\u0435 \u0454 \u043F\u0430\u0440\u0430\u2026 \u043C\u0430\u0439\u0436\u0435."},{id:"banka",n:"\u0411\u043B\u044F\u0448\u0430\u043D\u043A\u0430",e:"\u{1F96B}",joke:"\u0421\u043C\u0456\u0442\u0442\u044F \u0432 \u043E\u0437\u0435\u0440\u0456 \u2014 \u043F\u043E\u0433\u0430\u043D\u043E. \u0422\u0438 \u0449\u043E\u0439\u043D\u043E \u0439\u043E\u0433\u043E \u043F\u0440\u0438\u0431\u0440\u0430\u0432! \u267B\uFE0F"},{id:"vodorosti",n:"\u0416\u043C\u0443\u0442 \u0432\u043E\u0434\u043E\u0440\u043E\u0441\u0442\u0435\u0439",e:"\u{1F33F}",joke:"\u041D\u0443 \u0445\u043E\u0447 \u0433\u0430\u0447\u043E\u043A \u043D\u0435 \u043F\u043E\u0440\u043E\u0436\u043D\u0456\u0439 \u{1F605}"},{id:"shyna",n:"\u0412\u0435\u043B\u043E\u0441\u0438\u043F\u0435\u0434\u043D\u0430 \u0448\u0438\u043D\u0430",e:"\u{1F6DE}",joke:"\u0422\u0435\u043F\u0435\u0440 \u0443 \u043A\u043E\u0433\u043E\u0441\u044C \u0431\u0443\u0434\u0435 \u0437\u0430\u043F\u0430\u0441\u043D\u0435 \u043A\u043E\u043B\u0435\u0441\u043E."},{id:"plyashka",n:"\u041F\u043B\u044F\u0448\u043A\u0430 \u0456\u0437 \u0437\u0430\u043F\u0438\u0441\u043A\u043E\u044E",e:"\u{1F37E}",note:1}],Up=["\u0420\u043E\u0437\u043A\u043B\u0430\u0434\u043A\u0443 QWERTY \u043F\u0440\u0438\u0434\u0443\u043C\u0430\u043B\u0438 \u0449\u0435 \u0434\u043B\u044F \u0434\u0440\u0443\u043A\u0430\u0440\u0441\u044C\u043A\u0438\u0445 \u043C\u0430\u0448\u0438\u043D\u043E\u043A \u0443 XIX \u0441\u0442\u043E\u043B\u0456\u0442\u0442\u0456.","\u0423\u043A\u0440\u0430\u0457\u043D\u0441\u044C\u043A\u0443 \u0440\u043E\u0437\u043A\u043B\u0430\u0434\u043A\u0443 \u0447\u0430\u0441\u0442\u043E \u043D\u0430\u0437\u0438\u0432\u0430\u044E\u0442\u044C \u0419\u0426\u0423\u041A\u0415\u041D \u2014 \u0437\u0430 \u043F\u0435\u0440\u0448\u0438\u043C\u0438 \u043B\u0456\u0442\u0435\u0440\u0430\u043C\u0438 \u0432\u0435\u0440\u0445\u043D\u044C\u043E\u0433\u043E \u0440\u044F\u0434\u0443.","\u0411\u0456\u0442 \u2014 \u0446\u0435 \u043D\u0430\u0439\u043C\u0435\u043D\u0448\u0430 \u043E\u0434\u0438\u043D\u0438\u0446\u044F \u0456\u043D\u0444\u043E\u0440\u043C\u0430\u0446\u0456\u0457: 0 \u0430\u0431\u043E 1.","\u041F\u0435\u0440\u0448\u0438\u0439 \u0432\u0456\u0434\u043E\u043C\u0438\u0439 \u0432\u0456\u0440\u0443\u0441 \u0434\u043B\u044F \u043F\u0435\u0440\u0441\u043E\u043D\u0430\u043B\u044C\u043D\u0438\u0445 \u043A\u043E\u043C\u043F'\u044E\u0442\u0435\u0440\u0456\u0432 \u0437'\u044F\u0432\u0438\u0432\u0441\u044F \u0443 1986 \u0440\u043E\u0446\u0456.","\u041C\u0430\u0439\u0441\u0442\u0440\u0438 \u0434\u0440\u0443\u043A\u0443 \u043D\u0430\u0431\u0438\u0440\u0430\u044E\u0442\u044C \u0442\u0435\u043A\u0441\u0442 \u043D\u0430\u043E\u0441\u043B\u0456\u043F: \u0434\u0438\u0432\u043B\u044F\u0442\u044C\u0441\u044F \u043D\u0430 \u0435\u043A\u0440\u0430\u043D, \u0430 \u043D\u0435 \u043D\u0430 \u043A\u043B\u0430\u0432\u0456\u0448\u0456.","\u041A\u043E\u043C\u0431\u0456\u043D\u0430\u0446\u0456\u044F Ctrl+Z \u0441\u043A\u0430\u0441\u043E\u0432\u0443\u0454 \u043E\u0441\u0442\u0430\u043D\u043D\u044E \u0434\u0456\u044E \u2014 \u0440\u044F\u0442\u0456\u0432\u043D\u0430 \u043A\u043D\u043E\u043F\u043A\u0430!","\u041D\u0430\u0439\u0448\u0432\u0438\u0434\u0448\u0456 \u0434\u0440\u0443\u043A\u0430\u0440\u0456 \u0441\u0432\u0456\u0442\u0443 \u043D\u0430\u0431\u0438\u0440\u0430\u044E\u0442\u044C \u043F\u043E\u043D\u0430\u0434 200 \u0441\u043B\u0456\u0432 \u0437\u0430 \u0445\u0432\u0438\u043B\u0438\u043D\u0443.","\u041F\u0440\u043E\u0431\u0456\u043B \u2014 \u043D\u0430\u0439\u0447\u0430\u0441\u0442\u0456\u0448\u0435 \u043D\u0430\u0442\u0438\u0441\u043A\u0430\u043D\u0430 \u043A\u043B\u0430\u0432\u0456\u0448\u0430 \u043D\u0430 \u043A\u043B\u0430\u0432\u0456\u0430\u0442\u0443\u0440\u0456.","\u041F\u0430\u043B\u044C\u0446\u0456 \u043D\u0430 \u043A\u043B\u0430\u0432\u0456\u0448\u0430\u0445 \u0410 \u0456 \u041E \u2014 \u0446\u0435 \xAB\u0434\u043E\u043C\u0430\u0448\u043D\u044F \u043F\u043E\u0437\u0438\u0446\u0456\u044F\xBB. \u041D\u0430 \u043D\u0438\u0445 \u0454 \u0433\u043E\u0440\u0431\u0438\u043A\u0438!","\u041F\u0435\u0440\u0448\u0438\u0439 \u043A\u043E\u043C\u043F'\u044E\u0442\u0435\u0440\u043D\u0438\u0439 \xAB\u0431\u0430\u0433\xBB \u0431\u0443\u0432 \u0441\u043F\u0440\u0430\u0432\u0436\u043D\u0456\u043C \u043C\u0435\u0442\u0435\u043B\u0438\u043A\u043E\u043C, \u0449\u043E \u0437\u0430\u0441\u0442\u0440\u044F\u0433 \u0443 \u0440\u0435\u043B\u0435 \u0432 1947 \u0440\u043E\u0446\u0456.","\u0421\u043B\u043E\u0432\u043E \xAB\u043F\u0430\u0440\u043E\u043B\u044C\xBB \u043C\u0430\u0454 \u0431\u0443\u0442\u0438 \u0434\u043E\u0432\u0433\u0438\u043C: \u0444\u0440\u0430\u0437\u0430 \u0437 \u0447\u043E\u0442\u0438\u0440\u044C\u043E\u0445 \u0441\u043B\u0456\u0432 \u043D\u0430\u0434\u0456\u0439\u043D\u0456\u0448\u0430 \u0437\u0430 \xAB12345\xBB.","\u041B\u0456\u0442\u0435\u0440\u0443 \u0490 \u043F\u043E\u0432\u0435\u0440\u043D\u0443\u043B\u0438 \u0432 \u0443\u043A\u0440\u0430\u0457\u043D\u0441\u044C\u043A\u0438\u0439 \u043F\u0440\u0430\u0432\u043E\u043F\u0438\u0441 \u0443 1990 \u0440\u043E\u0446\u0456."];function Dv(){if(cn())return null;let i=Ei();return i<3||i%3!==0||Zt.trophy["L"+i]||Zt.bossCD>0?null:i>=12?Yc[Math.floor(Math.random()*3)]:Yc[(i/3-1)%3]}var qs=null;function Nv(){Zt.dry=0;let i,t=$r.filter(e=>!Zt.junk[e.id]);return Object.keys(Zt.junk).length?t.length&&Math.random()<.7?i=t[Math.floor(Math.random()*t.length)]:i=$r[Math.floor(Math.random()*$r.length)]:i=$r[0],{junk:i,id:i.id,n:i.n,tier:0}}function jp(){if(qs&&qs!=="junk"){let t=Gn.find(e=>e.id===qs);if(qs=null,t)return t}if(qs==="junk"){qs=null;let t=$r[4];return{junk:t,id:t.id,n:t.n,tier:0}}let i=Dv();if(i){let t=Gn.find(e=>e.id===i.base);return Object.assign({},t,{boss:i,id:i.id,n:i.n,w:i.w})}return Zt.dry=(Zt.dry||0)+1,Zt.dry>=7||Zt.dry>=2&&Math.random()<.15?Nv():Uv()}function Uv(){let i=Ei(),t=Math.random(),e=Pe<=2?.62:Pe===3?.45:.35,n=Pe<=2?.08:Pe===3?.15:.25;e=Math.max(.15,e-(i-1)*.035),n=Math.min(.5,n+(i-1)*.025)+(Qr==="uda"?.15:0);let s=t<e?0:t<1-n?1:2,r=Gn.filter(c=>c.tier===s),a=r.reduce((c,o)=>c+o.r,0),l=Math.random()*a;for(let c of r)if(l-=c.r,l<=0)return c;return r[0]}var Fu=un.get("ryb-recent",{});function Qp(i,t){let e=t??i.tier,n=[...new Set(Js[Pe].t[e])],s=Fu[Pe+"-"+e]||(Fu[Pe+"-"+e]=[]),r=Math.min(n.length-2,Math.ceil(n.length*.7)),a=n.filter(h=>!s.includes(h));a.length||(a=n.slice());let l=Bp(4),c=a.map(h=>({x:h,w:Math.min(2,[...h.toLowerCase()].filter(u=>l.includes(u)).length)*.6+Math.random()*3}));c.sort((h,u)=>u.w-h.w);let o=c[0].x;for(s.push(o);s.length>r;)s.shift();return un.set("ryb-recent",Fu),o}function Fv(){let i=jc().bait,t=[...Js[Pe].pool],e=Bp(4).filter(s=>t.includes(s)),n="";for(let s=0;s<i;s++){let r=e.length&&Math.random()<.45?e:t;n+=r[Math.floor(Math.random()*r.length)]}return n}function ea(i,t,e){Jt.tgt.className="tgt"+(e?" "+e:"");let n="",s=0;for(let r of i.match(/ +|[^ ]+/g)||[]){let a=[...r].map(l=>{let c=s++;return`<span class="${c<t?"d":c===t?"c":""}">${l===" "?" ":l.replace(/[<&]/g,"")}</span>`}).join("");n+=r[0]===" "?a:`<span class="w">${a}</span>`}Jt.tgt.innerHTML=n,Ov(i[t])}function Ov(i){if(i==null){Jt.hint.textContent="";return}let t=Op(i);if(!t){Jt.hint.textContent="";return}let e=Fp[t.c];Jt.hint.innerHTML=`\u041D\u0430\u0441\u0442\u0443\u043F\u043D\u0430: <b>${i===" "?"\u041F\u0440\u043E\u0431\u0456\u043B":i.toUpperCase()}</b>${t.sh?" + Shift":""}${e?` \xB7 ${mv[e]}`:""}`}function vn(i,t){Jt.msg.textContent=i,Jt.msg.className="msg"+(t?" bad":"")}var ii=document.createElement("div");ii.className="boss";ii.hidden=!0;document.body.append(ii);function tm(){if(!qt||!qt.boss){ii.hidden=!0;return}ii.hidden=!1,ii.innerHTML=`<b>${qt.boss.n}</b> <span>${"\u2764\uFE0F".repeat(ta.length-xs)}${"\u{1F5A4}".repeat(xs)}</span>`}function po(){At!=="idle"&&At!=="done"||(na(),_o(),ne("#card").hidden=!0,At="cast",Zu=0,yn.cast(),Ku.set((Math.random()-.5)*4.5,0,-7.5-Math.random()*5),Jt.btn.hidden=!0,vn("\u0417\u0430\u043A\u0438\u0434\u0430\u0454\u043C\u043E \u0432\u0443\u0434\u043A\u0443\u2026"),Jt.tgt.innerHTML="",Jt.hint.textContent="",Jt.bar.hidden=!0)}function Bv(){At="wait",ps=Fv(),ds=0,uo=0,Qr=Kp(),$u=Ks=!1,qt=jp(),Zt.bossCD>0&&!qt.boss&&(Zt.bossCD--,un.set("ryb-save",Zt)),vn(qt.boss?"\u0412\u043E\u0434\u0430 \u0434\u0438\u0432\u043D\u043E \u0445\u0432\u0438\u043B\u044E\u0454\u0442\u044C\u0441\u044F\u2026 \u041D\u0430\u0431\u0435\u0440\u0438 \u043F\u0440\u0438\u043C\u0430\u043D\u043A\u0443 \u{1FAB1}":Qr==="pid"?`\u{1F9ED} \u041A\u043B\u044E\u0454: ${qt.junk?"\u0449\u043E\u0441\u044C \u0434\u0438\u0432\u043D\u0435":qt.n}! \u041D\u0430\u0431\u0435\u0440\u0438 \u043F\u0440\u0438\u043C\u0430\u043D\u043A\u0443 \u{1FAB1}`:"\u041D\u0430\u0431\u0435\u0440\u0438 \u043F\u0440\u0438\u043C\u0430\u043D\u043A\u0443 \u2014 \u0456 \u0440\u0438\u0431\u0430 \u043F\u043E\u0447\u043D\u0435 \u043A\u043B\u044E\u0432\u0430\u0442\u0438 \u{1FAB1}"),ea(ps,0,"bait"),ni.material.opacity=0,ni.scale.set(qt.boss?4:1.8,qt.boss?1.3:.6,1),ni.position.set(Me.x+(Math.random()-.5)*6,-.04,Me.z-5)}function zv(){At="reel";let i=jc();yi=0,ys=0,xs=0,Jc=0,ta=qt.boss?[...Js[Pe].t[2]].sort(()=>Math.random()-.5).slice(0,3):[Qp(qt)],xn=ta[0],wn=cn()?1/0:(qt.boss?3:4)+xn.length*Js[Pe].spc*i.m*(qt.junk?1.3:qt.boss?.95:qt.rare?.85:1),em(),Wn=wn,Jp=performance.now(),yn.bell(),vn(qt.boss?qt.boss.say:qt.junk?"\u{1F3A3} \u041A\u043B\u044E\u0454! \u0429\u043E\u0441\u044C \u0432\u0430\u0436\u043A\u0435 \u0439 \u0434\u0438\u0432\u043D\u0435\u2026 \u0422\u044F\u0433\u043D\u0438:":cn()?`\u{1F3A3} \u041A\u043B\u044E\u0454! ${qt.rare?"\u0426\u0435 \u0449\u043E\u0441\u044C \u0432\u0435\u043B\u0438\u043A\u0435! ":""}\u0422\u044F\u0433\u043D\u0438 \u2014 \u043D\u0430\u0431\u0438\u0440\u0430\u0439 \u0431\u0435\u0437 \u043F\u043E\u0441\u043F\u0456\u0445\u0443:`:`\u{1F3A3} \u041A\u043B\u044E\u0454! ${qt.rare?"\u0426\u0435 \u0449\u043E\u0441\u044C \u0432\u0435\u043B\u0438\u043A\u0435! ":""}\u0422\u044F\u0433\u043D\u0438 \u2014 \u043D\u0430\u0431\u0438\u0440\u0430\u0439 \u0448\u0432\u0438\u0434\u043A\u043E:`),ea(xn,0,"reel"),Jt.bar.hidden=cn(),tm(),Bt=qt.junk?Zv(qt.junk):Kc(qt),qt.boss&&(Bt.userData.s=qt.boss.s,Bt.userData.boss=1,hm(Bt,qt.boss),Xi=.6),Bt.position.set(Me.x,-.35,Me.z),Bt.scale.setScalar(.01),_e.add(Bt),Jr=0,js(Me,qt.boss?50:18,qt.boss?1.2:.6),ia(Me),yn.splash()}function em(){Kr=0,Qr==="chas"&&isFinite(wn)&&(Kr=wn*.25,wn+=Kr)}function kv(){Wn<Kr&&(Ks=!0),Jc+=xn.length,xs++,tm(),Bt.userData.br=1.2,js(Bt.position,40,1.1),ia(Bt.position),yn.splash(),Xi=.5,xn=ta[xs],yi=0,wn=3+xn.length*Js[Pe].spc*jc().m*.95,em(),Wn=wn,vn(`\u0420\u0438\u0432\u043E\u043A ${xs+1} \u0437 ${ta.length}! \u041D\u0435 \u0432\u0456\u0434\u043F\u0443\u0441\u043A\u0430\u0439!`),ea(xn,0,"reel")}function Hv(){isFinite(wn)&&Wn<Kr&&(Ks=!0),At="jump",Jr=0,yn.win(),ii.hidden=!0,Jt.bar.hidden=!0,Jt.hint.textContent="";let i=(performance.now()-Jp)/1e3,t=Math.round((Jc+xn.length)/i*60);if(cn()||(Zt.best.cpm=Math.max(Zt.best.cpm||0,t)),js(Bt.position,qt.boss?120:60,qt.boss?1.6:1.2),ia(Bt.position),yn.splash(),qt.junk){let c=qt.junk;Zt.junk[c.id]=(Zt.junk[c.id]||0)+1,un.set("ryb-save",Zt),setTimeout(()=>Vv(c),900),$c();return}let e=Ei(),n=+(qt.w[0]+Math.random()*(qt.w[1]-qt.w[0])).toFixed(qt.w[1]<1?2:1),s=!1,r=!1;if(qt.boss){Zt.trophy["L"+e]=1;let c=Zt.trophy[qt.id]||{n:0,best:0};r=!c.n,c.n++,c.best=Math.max(c.best,n),Zt.trophy[qt.id]=c}else{let c=Zt.caught[qt.id]||{n:0,best:0};c.n++,s=n>c.best&&c.n>1,r=c.n===1,c.best=Math.max(c.best,n),Zt.caught[qt.id]=c}Zt.total++,cn()||Zt.xp++,un.set("ryb-save",Zt);let a=!cn()&&!Ks&&Xv();!cn()&&!Ks&&window.GL&&GL.cnt("fish");let l=Ei()>e;us={F:qt,w:n,date:Date.now()},window.DANI&&DANI.add("ryb",[qt.n,n,t,ys]),setTimeout(()=>{Gv(qt,n,t,s,r,l,a)},qt.boss?1300:900),$c()}function nm(i){if(Qr==="zah"&&!$u){$u=Ks=!0,ys=Math.floor(ys/2),isFinite(wn)&&(Wn=Math.max(Wn,wn*.5)),window.GL&&!cn()&&GL.cnt("lost"),js(Me,30,1),yn.splash(),SYLA.say("\u0412\u043E\u043B\u043E\u0441\u0456\u043D\u044C \u0443\u0442\u0440\u0438\u043C\u0430\u043B\u0430 \u0440\u0438\u0431\u0443! \u0422\u044F\u0433\u043D\u0438 \u0434\u0430\u043B\u0456");return}At="lose",Jr=0,Zt.lost++,window.GL&&!cn()&&GL.cnt("lost"),qt&&qt.boss&&(Zt.bossCD=2),un.set("ryb-save",Zt),yn.lose(),yn.splash(),js(Bt?Bt.position:Me,50,1),ia(Bt?Bt.position:Me),ii.hidden=!0,vn(qt&&qt.boss?`${qt.boss.n} \u0437\u0456\u0440\u0432\u0430\u0432\u0441\u044F! \u0412\u0456\u043D \u043F\u043E\u0432\u0435\u0440\u043D\u0435\u0442\u044C\u0441\u044F \u0437\u0430 \u043A\u0456\u043B\u044C\u043A\u0430 \u0437\u0430\u043A\u0438\u0434\u0430\u043D\u044C \u2014 \u0433\u043E\u0442\u0443\u0439\u0441\u044F \u{1F4AA}`:i||"\u0415\u0445, \u0437\u0456\u0440\u0432\u0430\u043B\u0430\u0441\u044F! \u{1F41F}\u{1F4A8} \u0421\u043F\u0440\u043E\u0431\u0443\u0439 \u0449\u0435 \u0440\u0430\u0437 \u2014 \u0437\u0430\u043A\u0438\u043D\u044C \u0432\u0443\u0434\u043A\u0443.",!0),Jt.tgt.innerHTML="",Jt.bar.hidden=!0,Jt.hint.textContent="",setTimeout(()=>{At="done",Jt.btn.hidden=!1,Jt.btn.textContent="\u{1F3A3} \u0417\u0430\u043A\u0438\u043D\u0443\u0442\u0438 \u0437\u043D\u043E\u0432\u0443",Jt.btn.focus()},1600)}function _o(){Bt&&(_e.remove(Bt),Bt=null)}function im(i,t){let e=ne("#card");e.hidden=!1,e.className="ov low",e.innerHTML=`<div class="cd">${i}<button type="button" id="cNext">${t||"\u{1F3A3} \u041B\u043E\u0432\u0438\u0442\u0438 \u0434\u0430\u043B\u0456"} <small>\u041F\u0440\u043E\u0431\u0456\u043B / Enter</small></button></div>`,th=0,ne("#cNext").onclick=()=>{e.hidden=!0,At="done",po(),matchMedia("(pointer:coarse)").matches&&setTimeout(()=>Mi.focus(),300)},At="card",vn(""),Jt.tgt.innerHTML=""}function Gv(i,t,e,n,s,r,a){let l=!!window.DANI&&DANI.ready("ryb");Qr==="sts"&&(i.boss||i.rare||s||n)&&SYLA.salut();let c=i.boss?`\u{1F3C6} \u0422\u0420\u041E\u0424\u0415\u0419! ${s?"\u041D\u043E\u0432\u0438\u0439 \u0443 \u043A\u043E\u043B\u0435\u043A\u0446\u0456\u0457 \u0442\u0440\u043E\u0444\u0435\u0457\u0432":"\u0417\u043D\u043E\u0432\u0443 \u043F\u0435\u0440\u0435\u043C\u0456\u0433!"}`:s?"\u{1F195} \u041D\u043E\u0432\u0438\u0439 \u0432\u0438\u0434 \u0443 \u043A\u043E\u043B\u0435\u043A\u0446\u0456\u0457!":n?"\u{1F3C6} \u0420\u0435\u043A\u043E\u0440\u0434!":"\u0423\u043B\u043E\u0432!",o=a?`<div class="lvup fin">\u{1F389} \u0414\u0435\u0441\u044F\u0442\u044C \u0440\u0438\u0431\u043E\u043A \u0443 \u0437\u0430\u043B\u0456\u043A!<br>\u0421\u043F\u0440\u043E\u0431\u0443\u0439 \u0449\u0435: \u043F\u0435\u0440\u0435\u0432\u0435\u0440\u0448\u0438\u0442\u0438 \u0441\u0432\u043E\u044E \u0448\u0432\u0438\u0434\u043A\u0456\u0441\u0442\u044C ${Zt.best.cpm||e} \u0437\u043D\u0430\u043A\u0456\u0432/\u0445\u0432. \u0410\u0431\u043E \u043F\u043E\u0442\u0440\u0435\u043D\u0443\u0439\u0441\u044F \u0432 <a href="/seredovyshcha/klaviatura/">\u043A\u043B\u0430\u0432\u0456\u0430\u0442\u0443\u0440\u043D\u043E\u043C\u0443 \u0442\u0440\u0435\u043D\u0430\u0436\u0435\u0440\u0456</a>.</div>`:"";im(`<div class="ct">${c}</div><div class="cn">${i.boss?"\u{1F451} ":""}${i.n}</div><div class="cw">${t} \u043A\u0433</div><div class="cs">${cn()?"\u{1F33F} \u0412\u0456\u043B\u044C\u043D\u0438\u0439 \u0440\u0435\u0436\u0438\u043C \xB7 \u043F\u043E\u043C\u0438\u043B\u043E\u043A "+ys:"\u0428\u0432\u0438\u0434\u043A\u0456\u0441\u0442\u044C "+e+" \u0437\u043D\u0430\u043A\u0456\u0432/\u0445\u0432 \xB7 \u043F\u043E\u043C\u0438\u043B\u043E\u043A "+ys}</div>${r?`<div class="lvup">\u2B50 \u041D\u043E\u0432\u0438\u0439 \u0440\u0456\u0432\u0435\u043D\u044C ${Ei()}! \u0420\u0438\u0431\u0430 \u0445\u0438\u0442\u0440\u0456\u0448\u0430\u0454: \u0447\u0430\u0441\u0443 \u043C\u0435\u043D\u0448\u0435, \u043F\u0440\u0438\u043C\u0430\u043D\u043A\u0430 \u0434\u043E\u0432\u0448\u0430, \u0440\u0438\u0431\u0438\u043D\u0438 \u0431\u0456\u043B\u044C\u0448\u0456.${Ei()%3===0?" \u0410 \u0449\u0435 \u043A\u0430\u0436\u0443\u0442\u044C, \u0443 \u0433\u043B\u0438\u0431\u0438\u043D\u0456 \u043F\u0440\u043E\u043A\u0438\u043D\u0443\u0432\u0441\u044F \u0445\u0442\u043E\u0441\u044C \u0432\u0435\u043B\u0438\u043A\u0438\u0439\u2026":""}</div>`:""}${o}<div class="cx">${l?`<button type="button" class="sec" id="cTab">${DANI.G.ryb.btn}</button>`:'<button type="button" class="sec" id="cPhoto">\u{1F4F8} \u0417\u043D\u0456\u043C\u043E\u043A \u0443 \u0440\u044E\u043A\u0437\u0430\u043A</button>'}<span>\u041F\u043E\u0442\u044F\u0433\u043D\u0438 \u0440\u0438\u0431\u0443, \u0449\u043E\u0431 \u043F\u043E\u0432\u0435\u0440\u043D\u0443\u0442\u0438</span></div>`,a?"\u{1F3A3} \u0421\u043F\u0440\u043E\u0431\u0443\u0439 \u0449\u0435":null),l?ne("#cTab").onclick=h=>DANI.offer("ryb",h.currentTarget):ne("#cPhoto").onclick=qv}function Vv(i){im(`<div class="ct">\u041E\u0439! \u0426\u0435 \u043D\u0435 \u0440\u0438\u0431\u0430\u2026</div><div class="cn">${i.e} ${i.n}</div><div class="cs">${i.note?"\u0423 \u043F\u043B\u044F\u0448\u0446\u0456 \u0437\u0430\u043F\u0438\u0441\u043A\u0430: \xAB"+Up[Math.floor(Math.random()*Up.length)]+"\xBB":i.joke}</div><div class="cx"><button type="button" class="sec" id="cJunk">\u{1F392} \u0423 \u0440\u044E\u043A\u0437\u0430\u043A \u044F\u043A \u043F\u0440\u0435\u0434\u043C\u0435\u0442</button></div>`),ne("#cJunk").onclick=()=>Yv(i)}function Oc(){return isFinite(wn)&&wn>0?Wn/wn:1}function dd(i,t){if(At==="wait"){if(ds>=ps.length)return;let e=ps[ds],n=i.toLowerCase()===e;ku(e,n),mo(n),n?(ds++,uo=1,yn.nibble(),ea(ps,ds,"bait"),ni.material.opacity=Math.min(.42,.12+ds/ps.length*.3),ds>=ps.length?setTimeout(zv,350):vn("\u041F\u043E\u043F\u043B\u0430\u0432\u0435\u0446\u044C \u0441\u043C\u0438\u043A\u043D\u0443\u0432\u0441\u044F\u2026 \u0449\u0435!")):vn("\u0420\u0438\u0431\u0430 \u043F\u0440\u0438\u043D\u044E\u0445\u0443\u0454\u0442\u044C\u0441\u044F\u2026 \u0428\u0443\u043A\u0430\u0439 \u043B\u0456\u0442\u0435\u0440\u0443 "+e.toUpperCase(),!0);return}if(At==="reel"){if(yi>=xn.length)return;let e=xn[yi],n=i===e;ku(e,n),mo(n),n?(yi++,yn.click(),ea(xn,yi,"reel"),yi>=xn.length&&(xs<ta.length-1?kv():Hv())):(ys++,Wn-=.6,yn.bad(),Xi=.25,Jt.tgt.classList.remove("shake"),Jt.tgt.offsetWidth,Jt.tgt.classList.add("shake"),ys>Math.max(4,Math.round((Jc+xn.length)*jc().errK*(cn()?1.6:1)))&&nm("\u0412\u043E\u043B\u043E\u0441\u0456\u043D\u044C \u043D\u0435 \u0432\u0438\u0442\u0440\u0438\u043C\u0430\u043B\u0430 \u2014 \u0437\u0430\u0431\u0430\u0433\u0430\u0442\u043E \u043F\u043E\u043C\u0438\u043B\u043E\u043A. \u0420\u0438\u0431\u0430 \u0437\u0456\u0440\u0432\u0430\u043B\u0430\u0441\u044F!"))}}function mo(i){Jt.tgt.style.boxShadow=i?"0 0 0 3px #40c05788":"0 0 0 3px #fa525288",clearTimeout(mo.h),mo.h=setTimeout(()=>Jt.tgt.style.boxShadow="",180)}document.addEventListener("keydown",i=>{if(bi()&&At==="run"&&i.repeat){i.preventDefault();return}if(i.metaKey||(i.ctrlKey||i.altKey)&&!((i.ctrlKey&&i.altKey||i.getModifierState&&i.getModifierState("AltGraph"))&&i.key&&i.key.length===1)||i.target&&/SELECT|INPUT|TEXTAREA/.test(i.target.tagName)&&i.target.id!=="mob")return;if(bi()&&(At==="runend"||At==="card"||At==="idle"||At==="done")){if(i.target&&i.target.tagName==="BUTTON"&&At!=="runend")return;i.code==="Enter"&&At==="card"&&ne("#cNext").click(),(i.code==="Space"||i.code==="Enter"||At==="runend")&&i.preventDefault();return}if((i.code==="Space"||i.code==="Enter")&&(At==="idle"||At==="done"||At==="card")){i.preventDefault(),At==="card"?ne("#cNext").click():(Si==null&&(Qc("0"),hn.hidden=!0,Jt.btn.hidden=!1),po());return}if(At!=="wait"&&At!=="reel"&&At!=="run"||At==="run"&&!ne("#colm").hidden)return;let t=null,e=i.key;if(e&&e.length===1)if(/[a-z]/i.test(e)&&Wi[i.code]){let n=i.getModifierState&&i.getModifierState("CapsLock"),s=Wi[i.code];t=/[а-яіїєґ]/.test(s)?i.shiftKey!==n?s.toUpperCase():s:i.shiftKey&&Vc[i.code]?Vc[i.code]:s,Jt.lay.textContent="\u041F\u0435\u0440\u0435\u043C\u043A\u043D\u0438 \u0440\u043E\u0437\u043A\u043B\u0430\u0434\u043A\u0443 \u043D\u0430 \u0423\u041A\u0420: Alt + Shift \u0430\u0431\u043E Win + \u041F\u0440\u043E\u0431\u0456\u043B"}else t=/[ʼ’`]/.test(e)?"'":e,/[а-яіїєґ]/i.test(e)&&(Jt.lay.textContent="");t!=null&&(i.preventDefault(),At==="run"?qe.onChar(t,!i.code||document.documentElement.classList.contains("kbd-open")?"t":"k"):dd(t,i.code))});Mi.addEventListener("input",()=>{let i=Mi.value.replace(/\n/g,"");Mi.value="";for(let t of i){let e=/[ʼ’`]/.test(t)?"'":t;At==="run"?qe.onChar(e,"t"):dd(e)}});ne("#stage").addEventListener("pointerdown",()=>{matchMedia("(pointer:coarse)").matches&&(At==="wait"||At==="reel"||At==="run")&&Mi.focus()});Jt.btn.onclick=()=>{if(Si==null)return sm();if(bi())return sa();po(),matchMedia("(pointer:coarse)").matches&&setTimeout(()=>Mi.focus(),400)};var hn=document.createElement("div");hn.className="mode";hn.hidden=!0;hn.innerHTML='<button type="button" data-m="0">\u{1F3AF} \u041C\u0456\u0441\u0456\u0457<small>\u0440\u0456\u0432\u043D\u0456, \u0431\u043E\u0441\u0438, \u0437\u0430\u043B\u0456\u043A \u0443\u0447\u0438\u0442\u0435\u043B\u044E</small></button><button type="button" data-m="1">\u{1F33F} \u0412\u0456\u043B\u044C\u043D\u043E<small>\u0431\u0435\u0437 \u0442\u0430\u0439\u043C\u0435\u0440\u0430, \u0443 \u0441\u0432\u043E\u0454\u043C\u0443 \u0442\u0435\u043C\u043F\u0456</small></button><button type="button" data-m="2">\u23F1 \u041D\u0430 \u0447\u0430\u0441<small>\u0434\u0440\u0443\u043A \u043D\u0430 \u0448\u0432\u0438\u0434\u043A\u0456\u0441\u0442\u044C: 1, 3 \u0430\u0431\u043E 5 \u0445\u0432\u0438\u043B\u0438\u043D</small></button>';var Wv=hn.innerHTML;Jt.btn.before(hn);function Qc(i){Si=i;try{sessionStorage.setItem("ryb-mode",i)}catch{}document.documentElement.classList.toggle("ryb-free",i==="1")}function sm(){At==="idle"&&(Jt.btn.hidden=!0,hn.innerHTML=Wv,hn.className="mode",hn.hidden=!1,vn("\u042F\u043A \u0440\u0438\u0431\u0430\u043B\u0438\u043C\u043E \u0441\u044C\u043E\u0433\u043E\u0434\u043D\u0456?"))}function sa(){At="idle",Jt.btn.hidden=!0,Jt.tgt.innerHTML="",hn.innerHTML=qe.menu(Pe),hn.className="mode runs",hn.hidden=!1,vn("\u23F1 \u041E\u0431\u0435\u0440\u0438 \u0437\u0430\u0457\u0437\u0434")}var rm=()=>{matchMedia("(pointer:coarse)").matches&&Mi.focus()};hn.addEventListener("click",i=>{let t=i.target.closest("[data-d]");if(t){hn.hidden=!0,na(),qe.start(+t.dataset.d,Pe),rm();return}let e=i.target.closest("[data-m]");if(e){if(Qc(e.dataset.m),bi())return sa();hn.hidden=!0,Jt.btn.hidden=!1,po(),matchMedia("(pointer:coarse)").matches&&setTimeout(()=>Mi.focus(),400)}});var qe=Dp({scene:_e,camera:Xe,FISH:Gn,ls:un,ui:Jt,SFX:yn,$:ne,mob:Mi,W:Wc,makeFish:Kc,say:vn,stat:ku,flashKey:mo,paintTarget:ea,splash:js,ring:ia,sila:Kp,pick:sa,focus:rm,thunder:()=>{xi(2.2,.2,"lowpass",240,50,.25)},waves:i=>{Hp=i,Zr.uA.value=i},sunP:od,warm:i=>{let t=[];i.traverse(e=>{e.visible||(t.push(e),e.visible=!0),e.material&&e.material.map&&Tn.initTexture(e.material.map)}),Tn.compile(_e,Xe),t.forEach(e=>{e.visible=!1})},cam:i=>{Xi=Math.max(Xi,i)},setState:i=>{At=i},saved:()=>{un.set("ryb-save",Zt),$c()},closeCards:()=>{_o(),ii.hidden=!0,ne("#card").hidden=!0},shake:i=>{i.classList.remove("shake"),i.offsetWidth,i.classList.add("shake")},keep:(i,t)=>{let e=Zt.caught[i.id]||{n:0,best:0};e.n++,e.best=Math.max(e.best,t||+Hi(i.w[0],i.w[1]).toFixed(i.w[1]<1?2:1)),Zt.caught[i.id]=e,Zt.total++},shot:(i,t)=>{Tn.render(_e,Xe);let e=ln.width,n=ln.height,s=Math.min(e,n);i.drawImage(ln,(e-s)/2,(n-s)/2,s,s,0,0,t,t)},toBag:(i,t)=>eh(i).then(e=>xo().then(n=>n.put({kind:"poster",name:t,img:e,from:"rybalka"}))).then(()=>{vs("\u{1F4F8} \u0413\u0440\u0430\u043C\u043E\u0442\u0430 \u0432 \u0440\u044E\u043A\u0437\u0430\u043A\u0443");let e=ne("#cPhoto");e&&(e.disabled=!0,e.textContent="\u2713 \u0413\u0440\u0430\u043C\u043E\u0442\u0430 \u0432 \u0440\u044E\u043A\u0437\u0430\u043A\u0443")},()=>vs("\u041D\u0435 \u0432\u0434\u0430\u043B\u043E\u0441\u044F \u043F\u043E\u043A\u043B\u0430\u0441\u0442\u0438 \u0433\u0440\u0430\u043C\u043E\u0442\u0443 \u0432 \u0440\u044E\u043A\u0437\u0430\u043A")),env:{top:rd,hor:sd,fog:ad,deep:Zr.uDeep.value,shal:Zr.uShal.value,sun:ld,hemi:kp,clouds:cd}});Si==null?sm():(Qc(Si),bi()&&sa());var th=0,jr=null;ln.style.touchAction="none";ln.addEventListener("pointerdown",i=>{At==="card"&&Bt&&(jr={x:i.clientX,r:th},ln.setPointerCapture&&ln.setPointerCapture(i.pointerId))});ln.addEventListener("pointermove",i=>{jr&&(th=jr.r+(i.clientX-jr.x)*.012)});addEventListener("pointerup",()=>{jr=null});var us=null;function Xv(){try{let i=window.GL&&GL.calc();return!!i&&i.d===i.t-1}catch{return!1}}function xo(){return window.SKR?Promise.resolve(window.SKR):new Promise((i,t)=>{let e=document.createElement("script");e.src="/site/skrynia.js",e.onload=()=>i(window.SKR),e.onerror=t,document.head.appendChild(e)})}function vs(i){xo().then(t=>t.toast(i),()=>vn(i))}function eh(i){return new Promise(t=>i.toBlob(t,"image/png"))}function qv(){if(!us||!Bt)return;Tn.render(_e,Xe);let i=ln,t=i.width,e=i.height,n=Bt.position.clone().project(Xe),s=(n.x+1)/2*t,r=(1-n.y)/2*e,a=Math.min(t,e)*.78,l=document.createElement("canvas");l.width=l.height=1080;let c=l.getContext("2d"),o=Math.max(0,Math.min(t-a,s-a/2)),h=Math.max(0,Math.min(e-a,r-a*.45));c.drawImage(i,o,h,a,a,0,0,1080,1080);let u=c.createLinearGradient(0,760,0,1080);u.addColorStop(0,"rgba(8,28,45,0)"),u.addColorStop(1,"rgba(8,28,45,.85)"),c.fillStyle=u,c.fillRect(0,700,1080,380),c.fillStyle="#fff",c.textAlign="left",c.font="800 84px Unbounded, Nunito, sans-serif",c.fillText((us.F.boss?"\u{1F451} ":"")+us.F.n,56,930),c.font="800 52px Nunito, sans-serif",c.fillStyle="#ffd43b",c.fillText(us.w+" \u043A\u0433",56,1e3),c.fillStyle="#e7f5ff",c.font="700 34px Nunito, sans-serif",c.fillText(new Date(us.date).toLocaleDateString("uk-UA")+" \xB7 \u0420\u0438\u0431\u0430\u043B\u043A\u0430 \xB7 urokinfo",56,1050);let d=us.F.n+" "+us.w+" \u043A\u0433";eh(l).then(f=>xo().then(p=>p.put({kind:"poster",name:d,img:f,from:"rybalka"})).then(()=>{vs("\u{1F4F8} \u0417\u043D\u0456\u043C\u043E\u043A \xAB"+d+"\xBB \u0443 \u0440\u044E\u043A\u0437\u0430\u043A\u0443");let p=ne("#cPhoto");p&&(p.disabled=!0,p.textContent="\u2713 \u0417\u043D\u0456\u043C\u043E\u043A \u0443 \u0440\u044E\u043A\u0437\u0430\u043A\u0443")},()=>vs("\u041D\u0435 \u0432\u0434\u0430\u043B\u043E\u0441\u044F \u043F\u043E\u043A\u043B\u0430\u0441\u0442\u0438 \u0437\u043D\u0456\u043C\u043E\u043A \u0443 \u0440\u044E\u043A\u0437\u0430\u043A")))}function Yv(i){let t=document.createElement("canvas");t.width=t.height=512;let e=t.getContext("2d");e.textAlign="center",e.textBaseline="middle",e.font="340px serif",e.fillText(i.e,256,250),eh(t).then(n=>xo().then(s=>s.put({kind:"item",name:i.n,img:n,from:"rybalka"})).then(()=>{vs("\u{1F392} \xAB"+i.n+"\xBB \u0443 \u0440\u044E\u043A\u0437\u0430\u043A\u0443. \u041C\u043E\u0436\u043D\u0430 \u0432\u0437\u044F\u0442\u0438 \u0432 \u043C\u0443\u043B\u044C\u0442\u0438\u043A \u0447\u0438 \u0433\u0440\u0443");let s=ne("#cJunk");s&&(s.disabled=!0,s.textContent="\u2713 \u0423 \u0440\u044E\u043A\u0437\u0430\u043A\u0443")},()=>vs("\u041D\u0435 \u0432\u0434\u0430\u043B\u043E\u0441\u044F \u043F\u043E\u043A\u043B\u0430\u0441\u0442\u0438 \u0432 \u0440\u044E\u043A\u0437\u0430\u043A")))}function am(){let i=Gn.filter(L=>Zt.caught[L.id]),t=document.createElement("div");t.className="ov aq",t.innerHTML=`<div class="cd wide"><div class="ct">\u{1F420} \u041C\u0456\u0439 \u0430\u043A\u0432\u0430\u0440\u0456\u0443\u043C \xB7 ${i.length} \u0437 ${Gn.length} \u0432\u0438\u0434\u0456\u0432</div><canvas id="aqc" aria-label="\u0410\u043A\u0432\u0430\u0440\u0456\u0443\u043C \u0437\u0456 \u0441\u043F\u0456\u0439\u043C\u0430\u043D\u0438\u043C\u0438 \u0440\u0438\u0431\u0430\u043C\u0438"></canvas><div class="cs">${i.length?"\u041F\u043E\u0442\u044F\u0433\u043D\u0438, \u0449\u043E\u0431 \u043E\u0433\u043B\u044F\u043D\u0443\u0442\u0438 \u0430\u043A\u0432\u0430\u0440\u0456\u0443\u043C. \u041D\u043E\u0432\u0456 \u0432\u0438\u0434\u0438 \u0437'\u044F\u0432\u043B\u044F\u0442\u044C\u0441\u044F \u0442\u0443\u0442 \u0441\u0430\u043C\u0456.":"\u0422\u0443\u0442 \u043F\u043E\u043A\u0438 \u043F\u043E\u0440\u043E\u0436\u043D\u044C\u043E. \u0421\u043F\u0456\u0439\u043C\u0430\u0439 \u043F\u0435\u0440\u0448\u0443 \u0440\u0438\u0431\u0443, \u0456 \u0432\u043E\u043D\u0430 \u043F\u043E\u043F\u043B\u0438\u0432\u0435 \u0442\u0443\u0442."}</div><button type="button" id="aqBg">\u{1F5BC}\uFE0F \u0417\u043D\u0456\u043C\u043E\u043A \u0443 \u0440\u044E\u043A\u0437\u0430\u043A \u044F\u043A \u0444\u043E\u043D</button> <button type="button" id="aqX" class="sec">\u0417\u0430\u043A\u0440\u0438\u0442\u0438</button></div>`,document.body.appendChild(t);let e=t.querySelector("#aqc"),n=Math.min(700,innerWidth*.9-40),s=Math.round(n*(n<420?.95:.62));e.width=n*Gu,e.height=s*Gu,e.style.width=n+"px",e.style.height=s+"px";let r;try{r=new Vr({canvas:e,antialias:!0,preserveDrawingBuffer:!0})}catch{t.querySelector(".cs").textContent="\u0422\u0443\u0442 \u043D\u0435 \u0432\u043C\u0438\u043A\u0430\u0454\u0442\u044C\u0441\u044F 3D, \u0442\u043E\u0436 \u0430\u043A\u0432\u0430\u0440\u0456\u0443\u043C\u0430 \u043D\u0435 \u0432\u0438\u0434\u043D\u043E."}let a=new Is,l=new sn(40,n/s,.1,100);l.position.set(0,0,9.5),a.background=new It("#0b4f6c"),a.fog=new Ar("#0b4f6c",8,20),a.add(new zs("#bfefff","#1b3a2a",1.2));let c=new os("#fff6dc",2);c.position.set(2,6,4),a.add(c);let o=new Nt(new bn(14,8,40,20),new ge({color:"#e4c98f",roughness:1}));o.rotation.x=-Math.PI/2,o.position.y=-2.4;let h=o.geometry.attributes.position;for(let L=0;L<h.count;L++)h.setZ(L,Math.sin(h.getX(L)*1.3)*.08+Math.random()*.06);o.geometry.computeVertexNormals(),a.add(o);let u=new Nt(new bn(14,7),new gn({color:"#0e6385"}));u.position.set(0,.6,-3.5),a.add(u);let d=new ge({color:"#2f9e44",roughness:.8,side:Ge}),f=[];for(let L=0;L<16;L++){let F=1.2+Math.random()*2.2,H=new bn(.22,F,1,8);H.translate(0,F/2,0);let P=new Nt(H,d);P.position.set(-5.5+Math.random()*11,-2.4,-2.8+Math.random()*1.6),P.rotation.y=Math.random()*3,a.add(P),f.push({m:P,ph:Math.random()*6,base:H.attributes.position.array.slice()})}let p=new ge({color:"#7a7f8a",roughness:.9,flatShading:!0});for(let L=0;L<6;L++){let F=new Nt(new Na(.3+Math.random()*.4,0),p);F.position.set(-5+Math.random()*10,-2.3,-2.5+Math.random()*2.5),F.scale.y=.6,a.add(F)}let v=60,m=new fe,g=new Float32Array(v*3);for(let L=0;L<v;L++)g[L*3]=-5+Math.random()*10,g[L*3+1]=-2.4+Math.random()*5,g[L*3+2]=-2+Math.random()*3;m.setAttribute("position",new Oe(g,3)),a.add(new Lr(m,new Ls({color:"#e3fafc",size:.07,transparent:!0,opacity:.8})));let _=new Nt(new Pn(12.4,5.6,6),new Fr({color:"#c5f6fa",transparent:!0,opacity:.08,roughness:.05,side:Ke}));_.position.y=.4,a.add(_);let b=i.map((L,F)=>{let H=Kc(L),P=L.id==="som"?.7:L.id==="shchuka"?.85:L.id==="zolota"?1.5:1.25;return H.scale.setScalar(P),a.add(H),{f:H,r:1.8+F*1.37%2.4,y:-1.4+F*.83%2.8,sp:.25+F*.41%.35,ph:F*1.9,dir:F%2?1:-1}}),y=Math.max(.35,(Math.tan(Math.PI/9)*9.5*n/s-1.3)/4.2),A=0,w=null,x=!0,T=performance.now();e.addEventListener("pointerdown",L=>{w={x:L.clientX,r:A}}),addEventListener("pointermove",L=>{w&&(A=Math.max(-.6,Math.min(.6,w.r+(L.clientX-w.x)*.004)))}),addEventListener("pointerup",()=>w=null);function U(){if(!x||!r)return;requestAnimationFrame(U);let L=(performance.now()-T)/1e3;b.forEach(F=>{let H=L*F.sp*F.dir+F.ph;F.f.position.set(Math.cos(H)*F.r*y,F.y+Math.sin(L*.7+F.ph)*.25,Math.sin(H)*F.r*.55-.4);let P=-Math.sin(H)*F.r*y*F.dir,G=Math.cos(H)*F.r*.55*F.dir;F.f.rotation.y=Math.atan2(-G,P),F.f.userData.tail.rotation.y=Math.sin(L*7+F.ph)*.5});for(let F=0;F<v;F++)g[F*3+1]+=.012,g[F*3+1]>3&&(g[F*3+1]=-2.4);m.attributes.position.needsUpdate=!0,f.forEach(F=>{F.m.rotation.z=Math.sin(L*1.2+F.ph)*.12}),l.position.set(Math.sin(A)*9.5,.2,Math.cos(A)*9.5),l.lookAt(0,-.2,0),r.render(a,l)}U();let I=()=>{x=!1,t.remove(),r&&(r.dispose(),r.forceContextLoss&&r.forceContextLoss())};return t.querySelector("#aqX").onclick=I,t.addEventListener("click",L=>{L.target===t&&I()}),t.querySelector("#aqBg").onclick=()=>{r&&(r.render(a,l),eh(e).then(L=>xo().then(F=>F.put({kind:"bg",name:"\u041C\u0456\u0439 \u0430\u043A\u0432\u0430\u0440\u0456\u0443\u043C",img:L,from:"rybalka"})).then(()=>{vs("\u{1F5BC}\uFE0F \u0410\u043A\u0432\u0430\u0440\u0456\u0443\u043C \u0443 \u0440\u044E\u043A\u0437\u0430\u043A\u0443. \u0412\u0456\u0437\u044C\u043C\u0438 \u0439\u043E\u0433\u043E \u0444\u043E\u043D\u043E\u043C \u0443 \u041C\u0443\u043B\u044C\u0442\u0421\u0442\u0443\u0434\u0456\u0457");let F=t.querySelector("#aqBg");F.disabled=!0,F.textContent="\u2713 \u0424\u043E\u043D \u0443 \u0440\u044E\u043A\u0437\u0430\u043A\u0443"},()=>vs("\u041D\u0435 \u0432\u0434\u0430\u043B\u043E\u0441\u044F \u043F\u043E\u043A\u043B\u0430\u0441\u0442\u0438 \u0432 \u0440\u044E\u043A\u0437\u0430\u043A"))))},t}var ju=ne("#ksel");ju.value=String(Pe);ju.onchange=()=>{if(Pe=+ju.value,un.set("ryb-k",Pe),history.replaceState(null,"","?k="+Pe),om(),bi()){qe.stop(),ne("#card").hidden=!0,sa();return}(At==="wait"||At==="reel")&&(_o(),At="done",ii.hidden=!0,Jt.btn.hidden=!1,Jt.btn.textContent="\u{1F3A3} \u0417\u0430\u043A\u0438\u043D\u0443\u0442\u0438 \u0432\u0443\u0434\u043A\u0443",vn("\u041A\u043B\u0430\u0441 \u0437\u043C\u0456\u043D\u0435\u043D\u043E. \u0417\u0430\u043A\u0438\u043D\u044C \u0432\u0443\u0434\u043A\u0443!"),Jt.tgt.innerHTML="",Jt.bar.hidden=!0)};ne("#rst").onclick=()=>{qe.hold("\u041F\u0430\u0443\u0437\u0430. \u0414\u0440\u0443\u043A\u0443\u0439 \u0434\u0430\u043B\u0456, \u0456 \u0447\u0430\u0441 \u043F\u0456\u0434\u0435 \u0437\u043D\u043E\u0432\u0443."),cm()};function om(){window.GL&&GL.init({id:"rybalka",title:"\u0420\u0438\u0431\u0430\u043B\u043A\u0430",k:Pe,set:Pe+" \u043A\u043B\u0430\u0441",total:10,unit:"\u0440\u0438\u0431\u043E\u043A",mode:"fish"})}om();var Qu=ne("#snd"),lm=()=>{Qu.textContent=Vn?"\u{1F50A}":"\u{1F507}",Qu.setAttribute("aria-pressed",Vn)};lm();Qu.onclick=()=>{Vn=!Vn,un.set("ryb-sound",Vn),lm(),Vn?(na(),yn.nibble()):_v()};var nh=document.createElement("span");nh.className="glass lv";nh.title="\u0420\u0456\u0432\u0435\u043D\u044C \u0440\u0438\u0431\u0430\u043B\u043A\u0438: \u043A\u043E\u0436\u043D\u0456 3 \u0440\u0438\u0431\u0438\u043D\u0438 \u2014 \u043D\u043E\u0432\u0438\u0439 \u0440\u0456\u0432\u0435\u043D\u044C";ne("#col").before(nh);function $c(){ne("#cnt").textContent=Zt.total;let i=Ei();nh.innerHTML=`\u2B50 ${i}<i><b style="width:${i>=12?100:Zt.xp%3/3*100}%"></b></i>`}var qr=null;function $v(){if(qr)return qr;qr={};let i;try{i=new Vr({antialias:!0,alpha:!0,preserveDrawingBuffer:!0})}catch{return qr}i.setSize(300,150,!1),i.outputColorSpace=De;let t=new Is,e=new ks(-1,1,.5,-.5,.1,20);e.position.set(0,0,8),t.add(new zs("#ffffff","#9fb4c0",2));let n=new os("#fff6e4",2.6);n.position.set(2,5,7),t.add(n);let s=(r,a,l)=>{let c=Kc(a);l&&hm(c,l),t.add(c);let o=new Sn().setFromObject(c),h=o.getCenter(new D),u=o.getSize(new D),d=Math.max(u.x,u.y*2)*.53;e.left=-d,e.right=d,e.top=d/2,e.bottom=-d/2,e.position.set(h.x,h.y,8),e.updateProjectionMatrix(),i.render(t,e),qr[r]=i.domElement.toDataURL("image/png"),t.remove(c),c.traverse(f=>{f.geometry&&f.geometry.dispose(),f.material&&(f.material.map&&f.material.map.dispose(),f.material.dispose())})};return Gn.forEach(r=>s(r.id,r)),Yc.forEach(r=>s(r.id,Gn.find(a=>a.id===r.base),r)),i.dispose(),i.forceContextLoss&&i.forceContextLoss(),qr}ne("#col").onclick=()=>{qe.hold("\u041F\u0430\u0443\u0437\u0430. \u0414\u0440\u0443\u043A\u0443\u0439 \u0434\u0430\u043B\u0456, \u0456 \u0447\u0430\u0441 \u043F\u0456\u0434\u0435 \u0437\u043D\u043E\u0432\u0443.");let i=ne("#colm");i.hidden=!1,Mi.blur();let t=$v(),e=Gn.filter(s=>Zt.caught[s.id]).length,n=(s,r,a,l,c)=>`<div class="fc ${s}">${c?`<span class="em">${c}</span>`:t[r]?`<img src="${t[r]}" alt="" width="150" height="75">`:'<span class="em">\u{1F41F}</span>'}<b>${a}</b><small>${l}</small></div>`;i.innerHTML=`<div class="cd wide sadok"><button type="button" class="sx" id="colX2" aria-label="\u0417\u0430\u043A\u0440\u0438\u0442\u0438 \u0441\u0430\u0434\u043E\u043A">\u2715</button><div class="ct">\u{1F41F} \u041C\u0456\u0439 \u0441\u0430\u0434\u043E\u043A \xB7 ${e} \u0437 ${Gn.length} \u0432\u0438\u0434\u0456\u0432<br>\u2B50 \u0440\u0456\u0432\u0435\u043D\u044C ${Ei()}</div>
 <button type="button" class="aqb" id="colA"><span class="aqf" aria-hidden="true">${Gn.filter(s=>Zt.caught[s.id]&&t[s.id]).slice(0,4).map((s,r)=>`<img src="${t[s.id]}" alt="" style="--i:${r};--y:${r%2?46:6}px">`).join("")}</span><b>\u{1F420} \u041C\u0456\u0439 \u0430\u043A\u0432\u0430\u0440\u0456\u0443\u043C</b><small>${e?"\u041F\u043E\u0434\u0438\u0432\u0438\u0441\u044C, \u044F\u043A \u043F\u043B\u0430\u0432\u0430\u044E\u0442\u044C \u0442\u0432\u043E\u0457 \u0440\u0438\u0431\u0438":"\u0421\u043F\u0456\u0439\u043C\u0430\u0439 \u0440\u0438\u0431\u0443, \u0456 \u0432\u043E\u043D\u0430 \u043F\u043E\u043F\u043B\u0438\u0432\u0435 \u0442\u0443\u0442"}</small></button><div class="grid">${Gn.map(s=>{let r=Zt.caught[s.id];return n(r?"":"un",s.id,r?s.n:"???",r?`\u0441\u043F\u0456\u0439\u043C\u0430\u043D\u043E: ${r.n} \xB7 \u0440\u0435\u043A\u043E\u0440\u0434 ${r.best} \u043A\u0433`:s.rare?"\u0440\u0456\u0434\u043A\u0456\u0441\u043D\u0430":"\u0449\u0435 \u043D\u0435 \u0441\u043F\u0456\u0439\u043C\u0430\u043D\u043E")}).join("")}</div>
 <div class="ct">\u{1F3C6} \u0422\u0440\u043E\u0444\u0435\u0457</div><div class="grid">${Yc.map((s,r)=>{let a=Zt.trophy[s.id];return n(a?"tr":"un",s.id,a?"\u{1F451} "+s.n:"???",a?`\u043F\u0435\u0440\u0435\u043C\u043E\u0436\u0435\u043D\u043E: ${a.n} \xB7 ${a.best} \u043A\u0433`:`\u0437\u2019\u044F\u0432\u043B\u044F\u0454\u0442\u044C\u0441\u044F \u043D\u0430 ${3*(r+1)} \u0440\u0456\u0432\u043D\u0456`)}).join("")}</div>
 <div class="ct">\u{1F9FA} \u041C\u043E\u0442\u043B\u043E\u0445 \u0456 \u0441\u043A\u0430\u0440\u0431\u0438</div><div class="grid">${$r.map(s=>{let r=Zt.junk[s.id];return n(r?"":"un","",r?s.n:"???",r?`\u0432\u0438\u0442\u044F\u0433\u043D\u0443\u0442\u043E: ${r}`:"\u0449\u0435 \u043D\u0435 \u0442\u0440\u0430\u043F\u043B\u044F\u043B\u043E\u0441\u044C",s.e)}).join("")}</div>
 <div class="cs">\u0423\u0441\u044C\u043E\u0433\u043E \u0440\u0438\u0431: ${Zt.total} \xB7 \u0437\u0456\u0440\u0432\u0430\u043B\u043E\u0441\u044F: ${Zt.lost} \xB7 \u043D\u0430\u0439\u043A\u0440\u0430\u0449\u0430 \u0448\u0432\u0438\u0434\u043A\u0456\u0441\u0442\u044C: ${Zt.best.cpm||0} \u0437\u043D\u0430\u043A\u0456\u0432/\u0445\u0432</div>${window.DANI&&DANI.enough("ryb")?`<button type="button" id="colT">${DANI.G.ryb.btn} (${DANI.word("ryb",DANI.n("ryb"))})</button>`:""}${qe.bests(Pe)?`<div class="cs">${qe.bests(Pe)}</div>`:""}<div class="cs">\u0420\u0435\u0436\u0438\u043C: <b>${Ou[Si||"0"]}</b> ${Object.keys(Ou).filter(s=>s!==(Si||"0")).map(s=>`<button type="button" data-mm="${s}" class="sec">${Ou[s]}</button>`).join(" ")}</div><button type="button" id="colX">\u0417\u0430\u043A\u0440\u0438\u0442\u0438</button> <button type="button" id="colR" style="background:#e9ecef;color:#1b1e28">\u{1F504} \u041F\u043E\u0447\u0430\u0442\u0438 \u0433\u0440\u0443 \u0437\u0430\u043D\u043E\u0432\u043E</button></div>`,ne("#colX").onclick=ne("#colX2").onclick=()=>i.hidden=!0,ne("#colA").onclick=()=>{i.hidden=!0,am()},ne("#colT")&&(ne("#colT").onclick=s=>DANI.offer("ryb",s.currentTarget)),i.querySelectorAll("[data-mm]").forEach(s=>s.onclick=()=>{let r=bi();if(r&&(qe.stop(),ne("#card").hidden=!0),Qc(s.dataset.mm),i.hidden=!0,bi()){_o(),ii.hidden=!0,ne("#card").hidden=!0,Jt.bar.hidden=!0,sa();return}hn.hidden=!0,r?(At="done",Jt.tgt.innerHTML="",Jt.btn.hidden=!1,Jt.btn.textContent="\u{1F3A3} \u0417\u0430\u043A\u0438\u043D\u0443\u0442\u0438 \u0432\u0443\u0434\u043A\u0443"):At==="idle"&&(Jt.btn.hidden=!1),vn(cn()?"\u{1F33F} \u0412\u0456\u043B\u044C\u043D\u0438\u0439 \u0440\u0435\u0436\u0438\u043C: \u0431\u0435\u0437 \u0442\u0430\u0439\u043C\u0435\u0440\u0430, \u0443 \u0441\u0432\u043E\u0454\u043C\u0443 \u0442\u0435\u043C\u043F\u0456. \u0423\u043B\u043E\u0432 \u043D\u0435 \u0439\u0434\u0435 \u0432 \u0437\u0430\u043B\u0456\u043A.":"\u{1F3AF} \u041C\u0456\u0441\u0456\u0457: \u0440\u0456\u0432\u043D\u0456, \u0431\u043E\u0441\u0438 \u0439 \u0437\u0430\u043B\u0456\u043A \u0443\u0447\u0438\u0442\u0435\u043B\u044E.")}),ne("#colR").onclick=()=>{i.hidden=!0,cm()}};var Ou={0:"\u{1F3AF} \u041C\u0456\u0441\u0456\u0457",1:"\u{1F33F} \u0412\u0456\u043B\u044C\u043D\u043E",2:"\u23F1 \u041D\u0430 \u0447\u0430\u0441"};function cm(){if(confirm("\u041F\u043E\u0447\u0430\u0442\u0438 \u0433\u0440\u0443 \u0437\u0430\u043D\u043E\u0432\u043E? \u0420\u0456\u0432\u0435\u043D\u044C, \u0443\u043B\u043E\u0432, \u0442\u0440\u043E\u0444\u0435\u0457 \u0439 \u043C\u043E\u0442\u043B\u043E\u0445 \u0441\u043A\u0438\u043D\u0443\u0442\u044C\u0441\u044F \u043D\u0430 \u043D\u0443\u043B\u044C.")){Object.assign(Zt,{caught:{},total:0,lost:0,best:{},xp:0,junk:{},trophy:{},bossCD:0,dry:0}),un.set("ryb-save",Zt);try{localStorage.removeItem("ryb-recent")}catch{}location.reload()}}$c();function Zv(i){let t=new Ue;t.userData.tail=new Re;let e=(n,s)=>new ge(Object.assign({color:n,roughness:.7},s||{}));if(i.id==="chobit"){let n=new Nt(new Pn(.9,.12,.34),e("#2b1d12")),s=new Nt(new Pn(.75,.22,.32),e("#5a3a22"));s.position.set(.05,.16,0);let r=new Nt(new we(.17,.19,.55,12),e("#5a3a22"));r.position.set(-.22,.5,0),t.add(n,s,r)}else if(i.id==="banka"){let n=new Nt(new we(.16,.16,.42,18),e("#c92a2a",{metalness:.7,roughness:.35}));n.rotation.z=Math.PI/2,t.add(n)}else if(i.id==="vodorosti")for(let n=0;n<9;n++){let s=new Nt(new ui(.05,.9,4),e("#2f9e44"));s.position.set((Math.random()-.5)*.3,0,(Math.random()-.5)*.3),s.rotation.set(Math.random()-.5,0,Math.PI/2+Math.random()-.5),t.add(s)}else if(i.id==="shyna"){let n=new Nt(new Ui(.42,.07,10,32),e("#222",{roughness:.9}));t.add(n)}else{let n=new Nt(new we(.13,.13,.5,16),e("#2b8a3e",{transparent:!0,opacity:.55,roughness:.1,metalness:.1})),s=new Nt(new we(.05,.1,.2,12),e("#2b8a3e",{transparent:!0,opacity:.55}));s.position.y=.35;let r=new Nt(new we(.06,.06,.3,8),e("#f1e3c4")),a=new Nt(new we(.05,.05,.08,8),e("#8a5a33"));a.position.y=.48,t.add(n,s,r,a),t.rotation.z=Math.PI/2}return t}function hm(i,t){t.crown&&Kv(i),t.shiny&&i.traverse(e=>{e.material&&e.material.map&&(e.material.metalness=.9,e.material.roughness=.15,e.material.emissive=new It("#6b4a00"),e.material.emissiveIntensity=.35)})}function Kv(i){let t=new ge({color:"#ffd43b",metalness:.9,roughness:.2,emissive:"#7a5a00",emissiveIntensity:.4}),e=new Ue,n=new Nt(new we(.16,.16,.08,16,1,!0),t);e.add(n);for(let s=0;s<6;s++){let r=new Nt(new ui(.04,.14,4),t),a=s/6*Math.PI*2;r.position.set(Math.cos(a)*.15,.1,Math.sin(a)*.15),e.add(r)}e.position.set(.45*1.45,.3,0),i.add(e)}var td=0,Yr=0,Xi=0,Bc=0,Bu=0,ed=!1,zu=new D,_i=new D,Jv=new D;function fd(){let i=ln.clientWidth,t=ln.clientHeight;Tn.setSize(i,t,!1),Xe.aspect=i/t,Xe.fov=i/t<1?68:52,Xe.updateProjectionMatrix()}window.addEventListener("resize",fd);fd();var jv=Pp(_e,(i,t,e)=>{let n=t<1?-1.35:-2.7,s=t<1?1.1:.9;i.scale.setScalar(t<1?.8:1.1),i.position.set(n,Wc(n,s,e)-.02,s),i.rotation.set(Math.sin(e*1.1)*.05,.35,Math.sin(e*.9)*.05)});function um(){if(requestAnimationFrame(um),document.hidden)return;let i=Math.min(Ju.getDelta(),.05),t=Ju.elapsedTime;Zr.uT.value=t,Bc+=i,Bu++,Bc>3&&(Bu/Bc<32&&!ed&&(ed=!0,Tn.setPixelRatio(1),fd()),Bc=0,Bu=0),jv(t,Xe.aspect),bv(t),cd.forEach((h,u)=>{h.position.x+=i*(.6+u*.05),h.position.x>260&&(h.position.x=-260)}),qp.forEach(h=>{h.l.position.x+=i*4.5,h.l.position.x>80&&(h.l.position.x=-80);let u=Math.sin(t*7+h.ph)*.35,d=h.l.geometry.attributes.position;d.setY(0,u),d.setY(3,u),d.needsUpdate=!0}),Wp.forEach((h,u)=>{h.position.y=Wc(h.position.x,h.position.z,t)+.01}),Xi=Math.max(0,Xi-i*1.5),Xe.position.set(kc.x+Math.sin(t*.4)*.06+(Math.random()-.5)*Xi*.12,kc.y+Math.sin(t*.7)*.04+(Math.random()-.5)*Xi*.12,kc.z),Xe.lookAt(0,.7,-6);{let h=qe.active&&td>120&&At==="run"?td*.2:0;(h||Yr)&&(Yr+=(h-Yr)*Math.min(1,i*6),!h&&Yr<1?(Yr=0,Xe.clearViewOffset()):Xe.setViewOffset(ln.clientWidth,ln.clientHeight,0,Yr,ln.clientWidth,ln.clientHeight))}if(At==="cast"){Zu+=i/1.1;let h=Math.min(Zu,1);vi.rotation.x=-.95+Math.sin(h*Math.PI)*.75,Xc.getWorldPosition(_i),Me.lerpVectors(_i,Ku,h),Me.y=_i.y*(1-h)+Math.sin(h*Math.PI)*3.2*(1-h*.3),h>=1&&(Me.y=0,yn.plop(),js(Me,14,.4),ia(Me),Bv())}if(At!=="cast"){let h=Wc(Me.x,Me.z,t),u=0;if(At==="wait"&&(uo=Math.max(0,uo-i*3),u=-Math.sin(uo*Math.PI)*.12,ni.position.lerp(zu.set(Me.x+.4,-.04,Me.z),i*.4*(1+ds))),At==="reel"){let d=yi/xn.length;u=-.14-Math.sin(t*14)*.04;let f=Ku,p=zu.set(0,0,3.2);Me.x+=(f.x+(p.x-f.x)*d*.8-Me.x)*i*3,Me.z+=(f.z+(p.z-f.z)*d*.8-Me.z)*i*3,cn()||(Wn-=i),Jt.barI.style.width=Math.max(0,Oc()*100)+"%",Jt.barI.style.background=Oc()>.5?"#40c057":Oc()>.25?"#fab005":"#fa5252",Wn<=0&&nm("\u041D\u0435 \u0432\u0441\u0442\u0438\u0433 \u2014 \u0440\u0438\u0431\u0430 \u0437\u0456\u0440\u0432\u0430\u043B\u0430\u0441\u044F \u0437 \u0433\u0430\u0447\u043A\u0430! \u{1F41F}\u{1F4A8}")}ei.position.set(Me.x,h+u+.02,Me.z),ei.rotation.z=Math.sin(t*2)*.08,ei.visible=!(At==="jump"||At==="card"),(At==="idle"||At==="done")&&(ei.visible=At==="done"&&!1)}else ei.position.copy(Me),ei.visible=!0;let e=qe.tick(i,t),n=qe.active;if((At==="idle"||n)&&(ei.visible=!1),ni.material.opacity=At==="wait"?ni.material.opacity:Math.max(0,ni.material.opacity-i),Ys.intensity+=(((At==="jump"||At==="card")&&Bt?2.4:qe.active?1.5-qe.wx*.6:0)-Ys.intensity)*Math.min(1,i*4),Bt?Ys.target.position.copy(Bt.position):qe.active&&Ys.target.position.set(0,0,-3),Bt){Jr+=i;let h=Bt.userData.tail;if(h.rotation.y=Math.sin(t*(At==="reel"?16:9))*.55,At==="reel"){{let u=Bt.userData.s||1;Bt.scale.setScalar(Math.min(u,Bt.scale.x+i*3*u))}if(Bt.position.lerp(zu.set(Me.x+Math.sin(t*3)*.25,-.32+Math.sin(t*5)*.05,Me.z-.25),i*4),Bt.rotation.y=Math.atan2(-(Bt.position.x-0),Bt.position.z-6)+Math.sin(t*4)*.3+Math.PI/2,Bt.rotation.z=Math.sin(t*6)*.15,Bt.userData.br>0){Bt.userData.br=Math.max(0,Bt.userData.br-i);let u=1-Bt.userData.br/1.2;Bt.position.y=-.32+Math.sin(u*Math.PI)*2,Bt.rotation.z=Math.sin(u*Math.PI)*1.2}}if(At==="jump"||At==="card"){let u=Math.min(Jr/1.1,1),d=new D(Me.x,0,Me.z),f=Xe.aspect<1?new D(0,1.5,4.2):new D(-.1,2.6,3.6);Bt.scale.setScalar((Bt.userData.s||1)*(1-u*(Bt.userData.boss?.6:.35))),Bt.position.lerpVectors(d,f,u),Bt.position.y+=Math.sin(u*Math.PI)*1.6;let p=Math.atan2(Xe.position.x-Bt.position.x,Xe.position.z-Bt.position.z);Bt.rotation.set(0,p*u+th+(jr?0:.15*Math.sin(t*1.5))*u+(1-u)*1.4,Math.sin(t*10)*.25*(1-u)+.15+Math.sin(t*3)*.08*u),u>=1&&(Bt.position.y+=Math.sin(t*2.2)*.04)}if(At==="lose"){let u=Math.min(Jr/1.2,1);Bt.position.y=-.3+Math.sin(u*Math.PI)*1.4,Bt.position.z-=i*3,Bt.rotation.z=u*3,u>=1&&_o()}}let s=n&&e?-.72-Math.sin(t*12)*.03-qe.prog*.08:At==="reel"?-.75-Math.sin(t*12)*.03-(1-Oc())*.1:At==="cast"?vi.rotation.x:-.95+Math.sin(t*.8)*.01;At!=="cast"&&(vi.rotation.x+=(s-vi.rotation.x)*i*6),Zc.rotation.x+=At==="reel"&&yi>0||n&&qe.prog>0?i*18:0,Xc.getWorldPosition(_i);let r=(At==="jump"||At==="card")&&Bt,a=n&&e?e:r?Bt.userData.mouth?Bt.userData.mouth.getWorldPosition(Jv):Bt.position:ei.position,l=r||n?0:.16,c=fo.geometry.attributes.position,o=At==="reel"||n?.05:At==="cast"?.2:.7;fo.visible=n?!!e:At!=="idle";for(let h=0;h<Yu;h++){let u=h/(Yu-1);c.setXYZ(h,_i.x+(a.x-_i.x)*u,_i.y+(a.y+l-_i.y)*u-Math.sin(u*Math.PI)*(r?.04:o),_i.z+(a.z-_i.z)*u)}c.needsUpdate=!0;for(let h=0;h<go;h++){if(Hc[h]<=0){Vi[h*3+1]=-50;continue}Hc[h]-=i*.9,$s[h*3+1]-=9.8*i,Vi[h*3]+=$s[h*3]*i,Vi[h*3+1]+=$s[h*3+1]*i,Vi[h*3+2]+=$s[h*3+2]*i,Vi[h*3+1]<0&&(Hc[h]=0)}ud.attributes.position.needsUpdate=!0;for(let h=Gc.length-1;h>=0;h--){let u=Gc[h];u.t+=i,u.m.scale.setScalar(.15+u.t*1.6),u.m.material.opacity=.55*(1-u.t/1.4),u.t>1.4&&(_e.remove(u.m),Gc.splice(h,1))}Tn.render(_e,Xe)}Si!=null&&!bi()&&vn("\u041D\u0430\u0442\u0438\u0441\u043D\u0438 \xAB\u0417\u0430\u043A\u0438\u043D\u0443\u0442\u0438 \u0432\u0443\u0434\u043A\u0443\xBB \u0430\u0431\u043E \u041F\u0440\u043E\u0431\u0456\u043B \u{1F3A3}");um();location.hash==="#sadok"&&ne("#col").click();(function(){let i=window.visualViewport;if(!i)return;let t=document.documentElement,e=()=>{let n=Math.max(0,Math.round(innerHeight-i.height-i.offsetTop));t.style.setProperty("--kb",n+"px"),td=n,t.classList.toggle("kbd-open",n>120)};i.addEventListener("resize",e),i.addEventListener("scroll",e)})();window.__ryb={aquarium:am,chas:qe,get info(){return[Tn.info.render.calls,Tn.info.render.triangles]},get lineGap(){if(!Bt||!Bt.userData.mouth)return-1;let i=fo.geometry.attributes.position,t=i.count-1,e=Bt.userData.mouth.getWorldPosition(new D);return Math.hypot(i.getX(t)-e.x,i.getY(t)-e.y,i.getZ(t)-e.z)},get sag(){let i=fo.geometry.attributes.position,t=i.count-1,e=1e9;for(let n=0;n<=t;n++)e=Math.min(e,i.getY(n));return Math.min(i.getY(0),i.getY(t))-e},get free(){return cn()},sim(i){let t=[];for(let e=0;e<i;e++){let n=jp();t.push(n.junk?"\u{1F9FA}"+n.n:n.n+": "+Qp(n)),n.junk&&(Zt.junk[n.id]=1)}return t},set force(i){qs=i},get phase(){return xs},get lvl(){return Ei()},get state(){return At},get text(){return xn},get bait(){return ps},get pos(){return yi},get tl(){return[Wn,wn,Kr,Ks]},set left(i){Wn=i},onChar:dd};
