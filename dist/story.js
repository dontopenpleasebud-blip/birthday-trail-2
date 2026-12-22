var iy=Object.defineProperty;var sy=(n,e)=>{for(var t in e)iy(n,t,{get:e[t],enumerable:!0})};var uu={idle:3,walk:18,sad:5,jump:5,dive:6,clap:8,wave:6,listen:4,carry:4,whisper:7,secret:5,hug:8,shoot:7,cheeks:5,star:6,shy:6,ears:7,sway:8,kiss:6,gaze:5,together:16,rescue:17,sit:6,yawn:9,stretch:8,rosy:7,tidy:10,nestle:6,watch:7,proud:7,blink:3,help:13,haul:14,peek:9,turn:9,offer:10,scoop:9,direct:10,study:9,lookPrint:4,catch:12},fu=12,G=n=>(n=Math.max(0,Math.min(1,n)),n*n*(3-2*n));var{sin:Ar,cos:Sp,PI:Er,min:ry,max:wp}=Math,pc=2.46;function oy(n,e){let t=(a,c)=>G((n-a)/c),i=t(.035,.61),s=t(.48,.63),r=t(.95,.5),o=t(1.37,.34);return{fold:i,insert:s,close:r,seal:e?0:o+.16*Ar(Er*o),lift:t(1.67,.79),dissolve:e?t(1.04,.82):0,heart:e?t(1.41,.56):0}}function Tp(n,e){let t=A=>document.getElementById(A),i=t("secret"),s=t("paper"),r=s.querySelector("textarea"),o=i.querySelector(".env"),a=t("plant"),c=t("promiseFlower"),l=t("wishDust"),h=[],u,f=-1,d=-1,m=(A,R,b)=>A.style.setProperty("--"+R,String(b));r.addEventListener("input",()=>{if(!(n.reduced||n.chapter!=="wish"||n.goodbye)){n.featherAt=n.elapsed;for(let A=0;A<5&&h.length<65;A++)h.push({at:n.elapsed+A*.032,seed:Math.random()*2*Er})}});let x=()=>{r.value=""};window.addEventListener("pagehide",x),window.addEventListener("pageshow",A=>{A.persisted&&x()});let g=c.querySelector("span");for(let A=0;A<15;A++){let R=document.createElement("i");R.style.setProperty("--turn",A*137.51+"deg"),R.style.setProperty("--petal",1-A*.037),g.append(R)}a.append(c),a.onclick=()=>{n.goodbye||(f<0&&(f=n.elapsed,a.setAttribute("aria-pressed","true"),a.querySelector(".grow-label").textContent="Your promise will bloom among the stars",c.hidden=!1),n.promiseWave=n.elapsed,n.pulse?.(10),e.fx("chime",1.15))};function p(A){if(f<0)return;let R=A?t("embrace"):a;c.parentElement!==R&&R.append(c)}function y(A,R){if(n.reduced)return;let b=R&&A>1&&A<2.32;if(!h.length&&!b){l.hidden||(l.hidden=!0);return}if(u??=l.getContext("2d"),!u){h.length=0;return}l.hidden=!1;let w=t("wish").getBoundingClientRect(),I=w.width,D=w.height;if(I<=0||D<=0)return;let L=ry(devicePixelRatio||1,n.limited?1:1.65,Math.sqrt(22e5/(I*D)));(l.width!==Math.round(I*L)||l.height!==Math.round(D*L))&&(l.width=Math.round(I*L),l.height=Math.round(D*L)),u.setTransform(L,0,0,L,-w.left*L,-w.top*L),u.clearRect(w.left,w.top,I,D);let k=s.getBoundingClientRect(),F=o.getBoundingClientRect(),P=F.left+F.width*.5,z=F.top+F.height*.44,O=(X,te,ue,pe)=>{u.globalAlpha=ue,u.fillStyle="#ffc553",u.shadowColor="#ff9535",u.shadowBlur=6*L,u.beginPath(),u.arc(X,te,pe,0,2*Er),u.fill(),u.shadowBlur=0,u.fillStyle="#fff9df",u.fillRect(X-.4,te-pe*1.92,.8,pe*3.84),u.fillRect(X-pe*1.92,te-.4,pe*3.84,.8)};for(let X=h.length-1;X>=0;X--){let{at:te,seed:ue}=h[X],pe=(n.elapsed-te)/.86;if(pe>=1){h.splice(X,1);continue}if(pe<0)continue;let we=Ar(pe*Er),Ge=1-G(pe);O(P+k.width*.38*Ge*Ar(ue)+we*26*Sp(ue+pe*4),z+Ge*(k.top+k.height*.44-z)-we*27,we,1+we)}if(b)for(let X=0;X<60;X++){let te=(A-1-.42*(X%10)/10)/.91;if(te<=0||te>=1)continue;let ue=X*2.4;O(P+Sp(ue)*F.width*(.29+te*.76),z+Ar(ue)*F.width*(.18+te*.64)-te*26,Ar(te*Er),1+X%3*.44)}}function v(A,R){let b=oy(A,R),w=s.getBoundingClientRect(),I=i.getBoundingClientRect(),D=I.width*.226/wp(1,w.width);m(s,"fold",b.fold),m(s,"shrink",1+(D-1)*b.insert),m(s,"travel",(I.top+I.width*.39-w.top-w.height*.5)*b.insert+"px"),m(s,"fade",G((b.insert-.81)/.19)),m(i,"shut",b.close),m(i,"seal",b.seal),m(i,"rise",-I.width*.205*b.lift+"px"),m(i,"melt",b.dissolve),m(i,"love",b.heart)}function _(){h.length=0,l.hidden=!0,t("wish").removeAttribute("data-ending"),v(0,!1),d=-1}function M(A){x(),!n.reduced&&i.getBoundingClientRect().top<-8&&i.scrollIntoView({block:"center",behavior:"instant"}),t("wish").dataset.ending=A?"heart":"stars",e.fx("chime",A?.94:1.16)}function S(){if(f>=0&&(n.promiseOpen!==1||n.elapsed-n.promiseWave<1.55)){let R=n.reduced?4:n.elapsed-f,b=n.reduced?0:Ar(Er*G((n.elapsed-n.promiseWave)/1.34));n.promiseOpen=G((R-.48)/1.13),m(c,"stem",G(R/.84)),m(c,"bloom",n.promiseOpen),m(c,"sway",-7*b+"deg")}if(n.chapter!=="wish"&&!n.goodbye){l.hidden||(l.hidden=!0),h.length=0;return}let A=n.goodbye?wp(0,pc-n.goodbye):0;n.goodbye&&A!==d&&(v(A,n.keepWish),d<1.49&&A>=1.49&&(e.fx("sparkle"),n.pulse?.(9)),d=A),y(A,n.keepWish)}return{place:p,frame:S,begin:M,reset:_}}var{abs:Rr,min:mc,max:Rs,sin:$i,exp:Ap}=Math,ay=n=>mc(1,Rs(0,n));function gc(){return{level:0,mic:0,swipe:0,dir:1,x:.5}}function Rp(n,e,t){let i=e.x-n.x,s=e.y-n.y,r=Rr(i)/t,o=n.v+s/t,a=n.u+i/t;if(o<.044||o>.27||Rr(s)>Rs(17,Rr(i)*.64))return{cancel:!0};let c=Rs(0,mc(.672,Rs(n.u,a))-Rs(.328,mc(n.u,a)));return{dir:i<0?-1:1,x:a,level:ay(c/.16),done:c>=.102&&r>=.153&&Rr(i)>Rr(s)*1.5}}function Cp(n,e){let t=n.air,i=Rs(t.mic,t.swipe);t.level+=(i-t.level)*(1-Ap(-e*(i>t.level?21:8))),t.swipe*=Ap(-e*3.7)}function du(n,e){let t=n.age,i=n.air||{},s=i.dir||1,r=n.phase==="blowing",o=r?n.blowTime-(s===1?e:3-e)*.067:-1,a=r?G((o-.038)/.254):0,c=(i.level||0)*(1-.37*mc(1,Rr(.375+e*.083-(i.x??.5))*4)),l=n.reduced?0:Rs(c,r?G((o+.073)/.182):0),h=$i(t*19+e*1.4)*.059+$i(t*31-e*1.27)*.031,u=s*(51+10*a)*l+l*$i(t*34+e)*5;return{offset:o,fade:a,push:l,lean:u,scaleX:(1-.43*a)*(1-.18*l),scaleY:(1-.98*a)*(1-l*(.32-h)),strength:(1-a)*(1-.36*l)}}var Ep="http://www.w3.org/2000/svg";function Ip(n,e,t){let i=document.createElementNS(Ep,"svg");i.setAttribute("viewBox","0 0 100 100"),i.setAttribute("class","wisps"),i.setAttribute("aria-hidden","true");let s=e.map(()=>[0,1].map(r=>{let o=document.createElementNS(Ep,"path");return o.setAttribute("stroke-width",r?".29":".57"),i.append(o),o}));return n.append(i),r=>{for(let[o,a]of e.entries()){let c=du(r,o),l=c.offset;if(c.fade===1&&a.classList.remove("ignited"),!r.reduced&&c.offset<.34&&(r.phase==="blowing"||r.phase==="lit")&&(a.style.setProperty("--lean",c.lean.toFixed(2)+"deg"),a.style.setProperty("--bend",c.scaleY.toFixed(3)),a.style.setProperty("--thin",c.scaleX.toFixed(3)),a.style.setProperty("--heat",(1-c.fade).toFixed(3))),r.phase==="assembling"||r.phase==="ready")for(let h of["--lean","--bend","--thin","--heat"])a.style.removeProperty(h);for(let[h,u]of s[o].entries()){let f=(l-.206-h*.071)/1.02;if(r.reduced||f<0||f>1){u.style.opacity=0;continue}let[d,m]=t[o],x=r.air.dir,g=4.5*f+f*f*4,p=x*(1.9*f+.26*h),y=f*5.1+o*1.31+h,v=d+p,_=m-g,M=2+11*G(f);u.setAttribute("d",`M${v} ${_} c${x*2.4+$i(y)} ${-M*.39} ${-x*2.3+$i(y)*1.4} ${-M*.48} ${$i(y)*1.86} ${-M*.68} s${x*3.1+$i(y*1.61)} ${-M*.24} ${$i(y+1)*1.5} ${-M*.36}`),u.style.opacity=(h?.33:.58)*G(f/.15)*(1-G((f-.16)/.84))}}}}var dm=0,Ku=1,pm=2;var Ju=1,mm=2,mi=3,Yn=0,nn=1,Mn=2,ki=0,Fs=1,$u=2,ju=3,Qu=4,gm=5,rs=100,xm=101,ym=102,_m=103,vm=104,bm=200,Mm=201,Sm=202,wm=203,Vc=204,Gc=205,Tm=206,Am=207,Em=208,Rm=209,Cm=210,Im=211,Pm=212,Lm=213,Dm=214,ll=0,hl=1,ul=2,Os=3,fl=4,dl=5,pl=6,ml=7,gl=0,Nm=1,Um=2,zi=0,Fm=1,Om=2,Bm=3,km=4,zm=5,Hm=6,Vm=7,Hu="attached",Gm="detached",ef=300,Zs=301,Ks=302,xl=303,yl=304,Ta=306,os=1e3,oi=1001,Wr=1002,jt=1003,_l=1004;var Js=1005;var Qt=1006,so=1007;var Kn=1008;var Jn=1009,tf=1010,nf=1011,ro=1012,vl=1013,ls=1014,On=1015,oo=1016,bl=1017,Ml=1018,ao=1020,sf=35902,rf=35899,of=1021,af=1022,Pn=1023,Xr=1026,co=1027,Sl=1028,wl=1029,cf=1030,Tl=1031;var Al=1033,Aa=33776,Ea=33777,Ra=33778,Ca=33779,El=35840,Rl=35841,Cl=35842,Il=35843,Pl=36196,Ll=37492,Dl=37496,Nl=37808,Ul=37809,Fl=37810,Ol=37811,Bl=37812,kl=37813,zl=37814,Hl=37815,Vl=37816,Gl=37817,Wl=37818,Xl=37819,ql=37820,Yl=37821,Zl=36492,Kl=36494,Jl=36495,$l=36283,jl=36284,Ql=36285,eh=36286,Wm=2200,Xm=2201,qm=2202,Bs=2300,ks=2301,Hc=2302,Ns=2400,Us=2401,jo=2402,th=2500,Ym=2501,lf=0,Ia=1,lo=2,Zm=3200,Km=3201;var nh=0,Jm=1,Hi="",Ct="srgb",en="srgb-linear",Qo="linear",pt="srgb";var Ds=7680;var Vu=519,$m=512,jm=513,Qm=514,hf=515,eg=516,tg=517,ng=518,ig=519,Wc=35044,uf=35048;var ff="300 es",Xn=2e3,ea=2001;var ci=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},on=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Pp=1234567,Jo=Math.PI/180,zs=180/Math.PI;function qn(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(on[n&255]+on[n>>8&255]+on[n>>16&255]+on[n>>24&255]+"-"+on[e&255]+on[e>>8&255]+"-"+on[e>>16&15|64]+on[e>>24&255]+"-"+on[t&63|128]+on[t>>8&255]+"-"+on[t>>16&255]+on[t>>24&255]+on[i&255]+on[i>>8&255]+on[i>>16&255]+on[i>>24&255]).toLowerCase()}function Qe(n,e,t){return Math.max(e,Math.min(t,n))}function df(n,e){return(n%e+e)%e}function cy(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function ly(n,e,t){return n!==e?(t-n)/(e-n):0}function $o(n,e,t){return(1-t)*n+t*e}function hy(n,e,t,i){return $o(n,e,1-Math.exp(-t*i))}function uy(n,e=1){return e-Math.abs(df(n,e*2)-e)}function fy(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function dy(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function py(n,e){return n+Math.floor(Math.random()*(e-n+1))}function my(n,e){return n+Math.random()*(e-n)}function gy(n){return n*(.5-Math.random())}function xy(n){n!==void 0&&(Pp=n);let e=Pp+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function yy(n){return n*Jo}function _y(n){return n*zs}function vy(n){return(n&n-1)===0&&n!==0}function by(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function My(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Sy(n,e,t,i,s){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+i)/2),h=o((e+i)/2),u=r((e-i)/2),f=o((e-i)/2),d=r((i-e)/2),m=o((i-e)/2);switch(s){case"XYX":n.set(a*h,c*u,c*f,a*l);break;case"YZY":n.set(c*f,a*h,c*u,a*l);break;case"ZXZ":n.set(c*u,c*f,a*h,a*l);break;case"XZX":n.set(a*h,c*m,c*d,a*l);break;case"YXY":n.set(c*d,a*h,c*m,a*l);break;case"ZYZ":n.set(c*m,c*d,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Wn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function dt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var pf={DEG2RAD:Jo,RAD2DEG:zs,generateUUID:qn,clamp:Qe,euclideanModulo:df,mapLinear:cy,inverseLerp:ly,lerp:$o,damp:hy,pingpong:uy,smoothstep:fy,smootherstep:dy,randInt:py,randFloat:my,randFloatSpread:gy,seededRandom:xy,degToRad:yy,radToDeg:_y,isPowerOfTwo:vy,ceilPowerOfTwo:by,floorPowerOfTwo:My,setQuaternionFromProperEuler:Sy,normalize:dt,denormalize:Wn},Ye=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Qe(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Qe(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ut=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let c=i[s+0],l=i[s+1],h=i[s+2],u=i[s+3],f=r[o+0],d=r[o+1],m=r[o+2],x=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=m,e[t+3]=x;return}if(u!==x||c!==f||l!==d||h!==m){let g=1-a,p=c*f+l*d+h*m+u*x,y=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){let M=Math.sqrt(v),S=Math.atan2(M,p*y);g=Math.sin(g*S)/M,a=Math.sin(a*S)/M}let _=a*y;if(c=c*g+f*_,l=l*g+d*_,h=h*g+m*_,u=u*g+x*_,g===1-a){let M=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=M,l*=M,h*=M,u*=M}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],c=i[s+1],l=i[s+2],h=i[s+3],u=r[o],f=r[o+1],d=r[o+2],m=r[o+3];return e[t]=a*m+h*u+c*d-l*f,e[t+1]=c*m+h*f+l*u-a*d,e[t+2]=l*m+h*d+a*f-c*u,e[t+3]=h*m-a*u-c*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(i/2),h=a(s/2),u=a(r/2),f=c(i/2),d=c(s/2),m=c(r/2);switch(o){case"XYZ":this._x=f*h*u+l*d*m,this._y=l*d*u-f*h*m,this._z=l*h*m+f*d*u,this._w=l*h*u-f*d*m;break;case"YXZ":this._x=f*h*u+l*d*m,this._y=l*d*u-f*h*m,this._z=l*h*m-f*d*u,this._w=l*h*u+f*d*m;break;case"ZXY":this._x=f*h*u-l*d*m,this._y=l*d*u+f*h*m,this._z=l*h*m+f*d*u,this._w=l*h*u-f*d*m;break;case"ZYX":this._x=f*h*u-l*d*m,this._y=l*d*u+f*h*m,this._z=l*h*m-f*d*u,this._w=l*h*u+f*d*m;break;case"YZX":this._x=f*h*u+l*d*m,this._y=l*d*u+f*h*m,this._z=l*h*m-f*d*u,this._w=l*h*u-f*d*m;break;case"XZY":this._x=f*h*u-l*d*m,this._y=l*d*u-f*h*m,this._z=l*h*m+f*d*u,this._w=l*h*u+f*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],u=t[10],f=i+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(i>a&&i>u){let d=2*Math.sqrt(1+i-a-u);this._w=(h-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>u){let d=2*Math.sqrt(1+a-i-u);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+u-i-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Qe(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=i*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-i*l,this._z=r*h+o*l+i*c-s*a,this._w=o*h-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+i*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*i+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-t)*h)/l,f=Math.sin(t*h)/l;return this._w=o*u+this._w*f,this._x=i*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Lp.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Lp.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*i),h=2*(a*t-r*s),u=2*(r*i-o*t);return this.x=t+c*l+o*u-a*h,this.y=i+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this.z=Qe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this.z=Qe(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Qe(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return pu.copy(this).projectOnVector(e),this.sub(pu)}reflect(e){return this.sub(pu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Qe(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},pu=new V,Lp=new Ut,Ze=class n{constructor(e,t,i,s,r,o,a,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,c,l)}set(e,t,i,s,r,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=i,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],h=i[4],u=i[7],f=i[2],d=i[5],m=i[8],x=s[0],g=s[3],p=s[6],y=s[1],v=s[4],_=s[7],M=s[2],S=s[5],A=s[8];return r[0]=o*x+a*y+c*M,r[3]=o*g+a*v+c*S,r[6]=o*p+a*_+c*A,r[1]=l*x+h*y+u*M,r[4]=l*g+h*v+u*S,r[7]=l*p+h*_+u*A,r[2]=f*x+d*y+m*M,r[5]=f*g+d*v+m*S,r[8]=f*p+d*_+m*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-i*r*h+i*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=h*o-a*l,f=a*c-h*r,d=l*r-o*c,m=t*u+i*f+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return e[0]=u*x,e[1]=(s*l-h*i)*x,e[2]=(a*i-s*o)*x,e[3]=f*x,e[4]=(h*t-s*c)*x,e[5]=(s*r-a*t)*x,e[6]=d*x,e[7]=(i*c-l*t)*x,e[8]=(o*t-i*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(mu.makeScale(e,t)),this}rotate(e){return this.premultiply(mu.makeRotation(-e)),this}translate(e,t){return this.premultiply(mu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},mu=new Ze;function mf(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function qr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function sg(){let n=qr("canvas");return n.style.display="block",n}var Dp={};function Yr(n){n in Dp||(Dp[n]=!0,console.warn(n))}function rg(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var Np=new Ze().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Up=new Ze().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function wy(){let n={enabled:!0,workingColorSpace:en,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===pt&&(s.r=Pi(s.r),s.g=Pi(s.g),s.b=Pi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===pt&&(s.r=Gr(s.r),s.g=Gr(s.g),s.b=Gr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Hi?Qo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Yr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Yr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[en]:{primaries:e,whitePoint:i,transfer:Qo,toXYZ:Np,fromXYZ:Up,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ct},outputColorSpaceConfig:{drawingBufferColorSpace:Ct}},[Ct]:{primaries:e,whitePoint:i,transfer:pt,toXYZ:Np,fromXYZ:Up,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ct}}}),n}var it=wy();function Pi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Gr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Cr,Xc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Cr===void 0&&(Cr=qr("canvas")),Cr.width=e.width,Cr.height=e.height;let s=Cr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Cr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=qr("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Pi(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Pi(t[i]/255)*255):t[i]=Pi(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Ty=0,Zr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ty++}),this.uuid=qn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(gu(s[o].image)):r.push(gu(s[o]))}else r=gu(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function gu(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Xc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Ay=0,xu=new V,zt=class n extends ci{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=oi,s=oi,r=Qt,o=Kn,a=Pn,c=Jn,l=n.DEFAULT_ANISOTROPY,h=Hi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ay++}),this.uuid=qn(),this.name="",this.source=new Zr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Ye(0,0),this.repeat=new Ye(1,1),this.center=new Ye(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ze,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(xu).x}get height(){return this.source.getSize(xu).y}get depth(){return this.source.getSize(xu).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ef)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case os:e.x=e.x-Math.floor(e.x);break;case oi:e.x=e.x<0?0:1;break;case Wr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case os:e.y=e.y-Math.floor(e.y);break;case oi:e.y=e.y<0?0:1;break;case Wr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};zt.DEFAULT_IMAGE=null;zt.DEFAULT_MAPPING=ef;zt.DEFAULT_ANISOTROPY=1;var ut=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,c=e.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],m=c[9],x=c[2],g=c[6],p=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(m+g)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(l+1)/2,_=(d+1)/2,M=(p+1)/2,S=(h+f)/4,A=(u+x)/4,R=(m+g)/4;return v>_&&v>M?v<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(v),s=S/i,r=A/i):_>M?_<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),i=S/s,r=R/s):M<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(M),i=A/r,s=R/r),this.set(i,s,r,t),this}let y=Math.sqrt((g-m)*(g-m)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(g-m)/y,this.y=(u-x)/y,this.z=(f-h)/y,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this.z=Qe(this.z,e.z,t.z),this.w=Qe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this.z=Qe(this.z,e,t),this.w=Qe(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Qe(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},qc=class extends ci{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Qt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new ut(0,0,e,t),this.scissorTest=!1,this.viewport=new ut(0,0,e,t);let s={width:e,height:t,depth:i.depth},r=new zt(s);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:Qt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Zr(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},li=class extends qc{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},ta=class extends zt{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=jt,this.minFilter=jt,this.wrapR=oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Yc=class extends zt{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=jt,this.minFilter=jt,this.wrapR=oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Cn=class{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Hn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Hn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Hn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Hn):Hn.fromBufferAttribute(r,o),Hn.applyMatrix4(e.matrixWorld),this.expandByPoint(Hn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),xc.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),xc.copy(i.boundingBox)),xc.applyMatrix4(e.matrixWorld),this.union(xc)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Hn),Hn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Vo),yc.subVectors(this.max,Vo),Ir.subVectors(e.a,Vo),Pr.subVectors(e.b,Vo),Lr.subVectors(e.c,Vo),ji.subVectors(Pr,Ir),Qi.subVectors(Lr,Pr),Cs.subVectors(Ir,Lr);let t=[0,-ji.z,ji.y,0,-Qi.z,Qi.y,0,-Cs.z,Cs.y,ji.z,0,-ji.x,Qi.z,0,-Qi.x,Cs.z,0,-Cs.x,-ji.y,ji.x,0,-Qi.y,Qi.x,0,-Cs.y,Cs.x,0];return!yu(t,Ir,Pr,Lr,yc)||(t=[1,0,0,0,1,0,0,0,1],!yu(t,Ir,Pr,Lr,yc))?!1:(_c.crossVectors(ji,Qi),t=[_c.x,_c.y,_c.z],yu(t,Ir,Pr,Lr,yc))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Hn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Hn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ti[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ti[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ti[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ti[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ti[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ti[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ti[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ti[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ti),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ti=[new V,new V,new V,new V,new V,new V,new V,new V],Hn=new V,xc=new Cn,Ir=new V,Pr=new V,Lr=new V,ji=new V,Qi=new V,Cs=new V,Vo=new V,yc=new V,_c=new V,Is=new V;function yu(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Is.fromArray(n,r);let a=s.x*Math.abs(Is.x)+s.y*Math.abs(Is.y)+s.z*Math.abs(Is.z),c=e.dot(Is),l=t.dot(Is),h=i.dot(Is);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var Ey=new Cn,Go=new V,_u=new V,vn=class{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Ey.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Go.subVectors(e,this.center);let t=Go.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Go,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(_u.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Go.copy(e.center).add(_u)),this.expandByPoint(Go.copy(e.center).sub(_u))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ai=new V,vu=new V,vc=new V,es=new V,bu=new V,bc=new V,Mu=new V,Hs=class{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ai)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ai.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ai.copy(this.origin).addScaledVector(this.direction,t),Ai.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){vu.copy(e).add(t).multiplyScalar(.5),vc.copy(t).sub(e).normalize(),es.copy(this.origin).sub(vu);let r=e.distanceTo(t)*.5,o=-this.direction.dot(vc),a=es.dot(this.direction),c=-es.dot(vc),l=es.lengthSq(),h=Math.abs(1-o*o),u,f,d,m;if(h>0)if(u=o*c-a,f=o*a-c,m=r*h,u>=0)if(f>=-m)if(f<=m){let x=1/h;u*=x,f*=x,d=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f<=-m?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=m?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(vu).addScaledVector(vc,f),d}intersectSphere(e,t){Ai.subVectors(e.center,this.origin);let i=Ai.dot(this.direction),s=Ai.dot(Ai)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(i=(e.min.x-f.x)*l,s=(e.max.x-f.x)*l):(i=(e.max.x-f.x)*l,s=(e.min.x-f.x)*l),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-f.z)*u,c=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,c=(e.min.z-f.z)*u),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Ai)!==null}intersectTriangle(e,t,i,s,r){bu.subVectors(t,e),bc.subVectors(i,e),Mu.crossVectors(bu,bc);let o=this.direction.dot(Mu),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;es.subVectors(this.origin,e);let c=a*this.direction.dot(bc.crossVectors(es,bc));if(c<0)return null;let l=a*this.direction.dot(bu.cross(es));if(l<0||c+l>o)return null;let h=-a*es.dot(Mu);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ke=class n{constructor(e,t,i,s,r,o,a,c,l,h,u,f,d,m,x,g){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,c,l,h,u,f,d,m,x,g)}set(e,t,i,s,r,o,a,c,l,h,u,f,d,m,x,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/Dr.setFromMatrixColumn(e,0).length(),r=1/Dr.setFromMatrixColumn(e,1).length(),o=1/Dr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=o*h,d=o*u,m=a*h,x=a*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=d+m*l,t[5]=f-x*l,t[9]=-a*c,t[2]=x-f*l,t[6]=m+d*l,t[10]=o*c}else if(e.order==="YXZ"){let f=c*h,d=c*u,m=l*h,x=l*u;t[0]=f+x*a,t[4]=m*a-d,t[8]=o*l,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=d*a-m,t[6]=x+f*a,t[10]=o*c}else if(e.order==="ZXY"){let f=c*h,d=c*u,m=l*h,x=l*u;t[0]=f-x*a,t[4]=-o*u,t[8]=m+d*a,t[1]=d+m*a,t[5]=o*h,t[9]=x-f*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let f=o*h,d=o*u,m=a*h,x=a*u;t[0]=c*h,t[4]=m*l-d,t[8]=f*l+x,t[1]=c*u,t[5]=x*l+f,t[9]=d*l-m,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let f=o*c,d=o*l,m=a*c,x=a*l;t[0]=c*h,t[4]=x-f*u,t[8]=m*u+d,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=d*u+m,t[10]=f-x*u}else if(e.order==="XZY"){let f=o*c,d=o*l,m=a*c,x=a*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=f*u+x,t[5]=o*h,t[9]=d*u-m,t[2]=m*u-d,t[6]=a*h,t[10]=x*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ry,e,Cy)}lookAt(e,t,i){let s=this.elements;return En.subVectors(e,t),En.lengthSq()===0&&(En.z=1),En.normalize(),ts.crossVectors(i,En),ts.lengthSq()===0&&(Math.abs(i.z)===1?En.x+=1e-4:En.z+=1e-4,En.normalize(),ts.crossVectors(i,En)),ts.normalize(),Mc.crossVectors(En,ts),s[0]=ts.x,s[4]=Mc.x,s[8]=En.x,s[1]=ts.y,s[5]=Mc.y,s[9]=En.y,s[2]=ts.z,s[6]=Mc.z,s[10]=En.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],h=i[1],u=i[5],f=i[9],d=i[13],m=i[2],x=i[6],g=i[10],p=i[14],y=i[3],v=i[7],_=i[11],M=i[15],S=s[0],A=s[4],R=s[8],b=s[12],w=s[1],I=s[5],D=s[9],L=s[13],k=s[2],F=s[6],P=s[10],z=s[14],O=s[3],X=s[7],te=s[11],ue=s[15];return r[0]=o*S+a*w+c*k+l*O,r[4]=o*A+a*I+c*F+l*X,r[8]=o*R+a*D+c*P+l*te,r[12]=o*b+a*L+c*z+l*ue,r[1]=h*S+u*w+f*k+d*O,r[5]=h*A+u*I+f*F+d*X,r[9]=h*R+u*D+f*P+d*te,r[13]=h*b+u*L+f*z+d*ue,r[2]=m*S+x*w+g*k+p*O,r[6]=m*A+x*I+g*F+p*X,r[10]=m*R+x*D+g*P+p*te,r[14]=m*b+x*L+g*z+p*ue,r[3]=y*S+v*w+_*k+M*O,r[7]=y*A+v*I+_*F+M*X,r[11]=y*R+v*D+_*P+M*te,r[15]=y*b+v*L+_*z+M*ue,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],u=e[6],f=e[10],d=e[14],m=e[3],x=e[7],g=e[11],p=e[15];return m*(+r*c*u-s*l*u-r*a*f+i*l*f+s*a*d-i*c*d)+x*(+t*c*d-t*l*f+r*o*f-s*o*d+s*l*h-r*c*h)+g*(+t*l*u-t*a*d-r*o*u+i*o*d+r*a*h-i*l*h)+p*(-s*a*h-t*c*u+t*a*f+s*o*u-i*o*f+i*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=e[9],f=e[10],d=e[11],m=e[12],x=e[13],g=e[14],p=e[15],y=u*g*l-x*f*l+x*c*d-a*g*d-u*c*p+a*f*p,v=m*f*l-h*g*l-m*c*d+o*g*d+h*c*p-o*f*p,_=h*x*l-m*u*l+m*a*d-o*x*d-h*a*p+o*u*p,M=m*u*c-h*x*c-m*a*f+o*x*f+h*a*g-o*u*g,S=t*y+i*v+s*_+r*M;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/S;return e[0]=y*A,e[1]=(x*f*r-u*g*r-x*s*d+i*g*d+u*s*p-i*f*p)*A,e[2]=(a*g*r-x*c*r+x*s*l-i*g*l-a*s*p+i*c*p)*A,e[3]=(u*c*r-a*f*r-u*s*l+i*f*l+a*s*d-i*c*d)*A,e[4]=v*A,e[5]=(h*g*r-m*f*r+m*s*d-t*g*d-h*s*p+t*f*p)*A,e[6]=(m*c*r-o*g*r-m*s*l+t*g*l+o*s*p-t*c*p)*A,e[7]=(o*f*r-h*c*r+h*s*l-t*f*l-o*s*d+t*c*d)*A,e[8]=_*A,e[9]=(m*u*r-h*x*r-m*i*d+t*x*d+h*i*p-t*u*p)*A,e[10]=(o*x*r-m*a*r+m*i*l-t*x*l-o*i*p+t*a*p)*A,e[11]=(h*a*r-o*u*r-h*i*l+t*u*l+o*i*d-t*a*d)*A,e[12]=M*A,e[13]=(h*x*s-m*u*s+m*i*f-t*x*f-h*i*g+t*u*g)*A,e[14]=(m*a*s-o*x*s-m*i*c+t*x*c+o*i*g-t*a*g)*A,e[15]=(o*u*s-h*a*s+h*i*c-t*u*c-o*i*f+t*a*f)*A,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,c=e.z,l=r*o,h=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+i,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,h=o+o,u=a+a,f=r*l,d=r*h,m=r*u,x=o*h,g=o*u,p=a*u,y=c*l,v=c*h,_=c*u,M=i.x,S=i.y,A=i.z;return s[0]=(1-(x+p))*M,s[1]=(d+_)*M,s[2]=(m-v)*M,s[3]=0,s[4]=(d-_)*S,s[5]=(1-(f+p))*S,s[6]=(g+y)*S,s[7]=0,s[8]=(m+v)*A,s[9]=(g-y)*A,s[10]=(1-(f+x))*A,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=Dr.set(s[0],s[1],s[2]).length(),o=Dr.set(s[4],s[5],s[6]).length(),a=Dr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Vn.copy(this);let l=1/r,h=1/o,u=1/a;return Vn.elements[0]*=l,Vn.elements[1]*=l,Vn.elements[2]*=l,Vn.elements[4]*=h,Vn.elements[5]*=h,Vn.elements[6]*=h,Vn.elements[8]*=u,Vn.elements[9]*=u,Vn.elements[10]*=u,t.setFromRotationMatrix(Vn),i.x=r,i.y=o,i.z=a,this}makePerspective(e,t,i,s,r,o,a=Xn,c=!1){let l=this.elements,h=2*r/(t-e),u=2*r/(i-s),f=(t+e)/(t-e),d=(i+s)/(i-s),m,x;if(c)m=r/(o-r),x=o*r/(o-r);else if(a===Xn)m=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===ea)m=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=Xn,c=!1){let l=this.elements,h=2/(t-e),u=2/(i-s),f=-(t+e)/(t-e),d=-(i+s)/(i-s),m,x;if(c)m=1/(o-r),x=o/(o-r);else if(a===Xn)m=-2/(o-r),x=-(o+r)/(o-r);else if(a===ea)m=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Dr=new V,Vn=new Ke,Ry=new V(0,0,0),Cy=new V(1,1,1),ts=new V,Mc=new V,En=new V,Fp=new Ke,Op=new Ut,Fn=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(Qe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Qe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Qe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Qe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Qe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Qe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Fp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Fp,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Op.setFromEuler(this),this.setFromQuaternion(Op,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Fn.DEFAULT_ORDER="XYZ";var na=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Iy=0,Bp=new V,Nr=new Ut,Ei=new Ke,Sc=new V,Wo=new V,Py=new V,Ly=new Ut,kp=new V(1,0,0),zp=new V(0,1,0),Hp=new V(0,0,1),Vp={type:"added"},Dy={type:"removed"},Ur={type:"childadded",child:null},Su={type:"childremoved",child:null},xt=class n extends ci{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Iy++}),this.uuid=qn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new V,t=new Fn,i=new Ut,s=new V(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ke},normalMatrix:{value:new Ze}}),this.matrix=new Ke,this.matrixWorld=new Ke,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new na,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Nr.setFromAxisAngle(e,t),this.quaternion.multiply(Nr),this}rotateOnWorldAxis(e,t){return Nr.setFromAxisAngle(e,t),this.quaternion.premultiply(Nr),this}rotateX(e){return this.rotateOnAxis(kp,e)}rotateY(e){return this.rotateOnAxis(zp,e)}rotateZ(e){return this.rotateOnAxis(Hp,e)}translateOnAxis(e,t){return Bp.copy(e).applyQuaternion(this.quaternion),this.position.add(Bp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(kp,e)}translateY(e){return this.translateOnAxis(zp,e)}translateZ(e){return this.translateOnAxis(Hp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ei.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Sc.copy(e):Sc.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Wo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ei.lookAt(Wo,Sc,this.up):Ei.lookAt(Sc,Wo,this.up),this.quaternion.setFromRotationMatrix(Ei),s&&(Ei.extractRotation(s.matrixWorld),Nr.setFromRotationMatrix(Ei),this.quaternion.premultiply(Nr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Vp),Ur.child=e,this.dispatchEvent(Ur),Ur.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Dy),Su.child=e,this.dispatchEvent(Su),Su.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ei.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ei.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ei),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Vp),Ur.child=e,this.dispatchEvent(Ur),Ur.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wo,e,Py),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wo,Ly,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),d=o(e.animations),m=o(e.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),m.length>0&&(i.nodes=m)}return i.object=s,i;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};xt.DEFAULT_UP=new V(0,1,0);xt.DEFAULT_MATRIX_AUTO_UPDATE=!0;xt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Gn=new V,Ri=new V,wu=new V,Ci=new V,Fr=new V,Or=new V,Gp=new V,Tu=new V,Au=new V,Eu=new V,Ru=new ut,Cu=new ut,Iu=new ut,ss=class n{constructor(e=new V,t=new V,i=new V){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Gn.subVectors(e,t),s.cross(Gn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Gn.subVectors(s,t),Ri.subVectors(i,t),wu.subVectors(e,t);let o=Gn.dot(Gn),a=Gn.dot(Ri),c=Gn.dot(wu),l=Ri.dot(Ri),h=Ri.dot(wu),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(l*c-a*h)*f,m=(o*h-a*c)*f;return r.set(1-d-m,m,d)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Ci)===null?!1:Ci.x>=0&&Ci.y>=0&&Ci.x+Ci.y<=1}static getInterpolation(e,t,i,s,r,o,a,c){return this.getBarycoord(e,t,i,s,Ci)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ci.x),c.addScaledVector(o,Ci.y),c.addScaledVector(a,Ci.z),c)}static getInterpolatedAttribute(e,t,i,s,r,o){return Ru.setScalar(0),Cu.setScalar(0),Iu.setScalar(0),Ru.fromBufferAttribute(e,t),Cu.fromBufferAttribute(e,i),Iu.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Ru,r.x),o.addScaledVector(Cu,r.y),o.addScaledVector(Iu,r.z),o}static isFrontFacing(e,t,i,s){return Gn.subVectors(i,t),Ri.subVectors(e,t),Gn.cross(Ri).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Gn.subVectors(this.c,this.b),Ri.subVectors(this.a,this.b),Gn.cross(Ri).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;Fr.subVectors(s,i),Or.subVectors(r,i),Tu.subVectors(e,i);let c=Fr.dot(Tu),l=Or.dot(Tu);if(c<=0&&l<=0)return t.copy(i);Au.subVectors(e,s);let h=Fr.dot(Au),u=Or.dot(Au);if(h>=0&&u<=h)return t.copy(s);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(i).addScaledVector(Fr,o);Eu.subVectors(e,r);let d=Fr.dot(Eu),m=Or.dot(Eu);if(m>=0&&d<=m)return t.copy(r);let x=d*l-c*m;if(x<=0&&l>=0&&m<=0)return a=l/(l-m),t.copy(i).addScaledVector(Or,a);let g=h*m-d*u;if(g<=0&&u-h>=0&&d-m>=0)return Gp.subVectors(r,s),a=(u-h)/(u-h+(d-m)),t.copy(s).addScaledVector(Gp,a);let p=1/(g+x+f);return o=x*p,a=f*p,t.copy(i).addScaledVector(Fr,o).addScaledVector(Or,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},og={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ns={h:0,s:0,l:0},wc={h:0,s:0,l:0};function Pu(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Ue=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ct){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,it.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=it.workingColorSpace){return this.r=e,this.g=t,this.b=i,it.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=it.workingColorSpace){if(e=df(e,1),t=Qe(t,0,1),i=Qe(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=Pu(o,r,e+1/3),this.g=Pu(o,r,e),this.b=Pu(o,r,e-1/3)}return it.colorSpaceToWorking(this,s),this}setStyle(e,t=Ct){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ct){let i=og[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Pi(e.r),this.g=Pi(e.g),this.b=Pi(e.b),this}copyLinearToSRGB(e){return this.r=Gr(e.r),this.g=Gr(e.g),this.b=Gr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ct){return it.workingToColorSpace(an.copy(this),e),Math.round(Qe(an.r*255,0,255))*65536+Math.round(Qe(an.g*255,0,255))*256+Math.round(Qe(an.b*255,0,255))}getHexString(e=Ct){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=it.workingColorSpace){it.workingToColorSpace(an.copy(this),t);let i=an.r,s=an.g,r=an.b,o=Math.max(i,s,r),a=Math.min(i,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case i:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-i)/u+2;break;case r:c=(i-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=it.workingColorSpace){return it.workingToColorSpace(an.copy(this),t),e.r=an.r,e.g=an.g,e.b=an.b,e}getStyle(e=Ct){it.workingToColorSpace(an.copy(this),e);let t=an.r,i=an.g,s=an.b;return e!==Ct?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(ns),this.setHSL(ns.h+e,ns.s+t,ns.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(ns),e.getHSL(wc);let i=$o(ns.h,wc.h,t),s=$o(ns.s,wc.s,t),r=$o(ns.l,wc.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},an=new Ue;Ue.NAMES=og;var Ny=0,pn=class extends ci{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ny++}),this.uuid=qn(),this.name="",this.type="Material",this.blending=Fs,this.side=Yn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Vc,this.blendDst=Gc,this.blendEquation=rs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ue(0,0,0),this.blendAlpha=0,this.depthFunc=Os,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Vu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ds,this.stencilZFail=Ds,this.stencilZPass=Ds,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Fs&&(i.blending=this.blending),this.side!==Yn&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Vc&&(i.blendSrc=this.blendSrc),this.blendDst!==Gc&&(i.blendDst=this.blendDst),this.blendEquation!==rs&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Os&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Vu&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ds&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Ds&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Ds&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Ht=class extends pn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fn,this.combine=gl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Ot=new V,Tc=new Ye,Uy=0,Lt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Uy++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Wc,this.updateRanges=[],this.gpuType=On,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Tc.fromBufferAttribute(this,t),Tc.applyMatrix3(e),this.setXY(t,Tc.x,Tc.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Ot.fromBufferAttribute(this,t),Ot.applyMatrix3(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Ot.fromBufferAttribute(this,t),Ot.applyMatrix4(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Ot.fromBufferAttribute(this,t),Ot.applyNormalMatrix(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Ot.fromBufferAttribute(this,t),Ot.transformDirection(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Wn(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=dt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Wn(t,this.array)),t}setX(e,t){return this.normalized&&(t=dt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Wn(t,this.array)),t}setY(e,t){return this.normalized&&(t=dt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Wn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=dt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Wn(t,this.array)),t}setW(e,t){return this.normalized&&(t=dt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=dt(t,this.array),i=dt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=dt(t,this.array),i=dt(i,this.array),s=dt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=dt(t,this.array),i=dt(i,this.array),s=dt(s,this.array),r=dt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Wc&&(e.usage=this.usage),e}};var ia=class extends Lt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var sa=class extends Lt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Dt=class extends Lt{constructor(e,t,i){super(new Float32Array(e),t,i)}},Fy=0,Un=new Ke,Lu=new xt,Br=new V,Rn=new Cn,Xo=new Cn,qt=new V,Zt=class n extends ci{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Fy++}),this.uuid=qn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(mf(e)?sa:ia)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Ze().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Un.makeRotationFromQuaternion(e),this.applyMatrix4(Un),this}rotateX(e){return Un.makeRotationX(e),this.applyMatrix4(Un),this}rotateY(e){return Un.makeRotationY(e),this.applyMatrix4(Un),this}rotateZ(e){return Un.makeRotationZ(e),this.applyMatrix4(Un),this}translate(e,t,i){return Un.makeTranslation(e,t,i),this.applyMatrix4(Un),this}scale(e,t,i){return Un.makeScale(e,t,i),this.applyMatrix4(Un),this}lookAt(e){return Lu.lookAt(e),Lu.updateMatrix(),this.applyMatrix4(Lu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Br).negate(),this.translate(Br.x,Br.y,Br.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Dt(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Cn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Rn.setFromBufferAttribute(r),this.morphTargetsRelative?(qt.addVectors(this.boundingBox.min,Rn.min),this.boundingBox.expandByPoint(qt),qt.addVectors(this.boundingBox.max,Rn.max),this.boundingBox.expandByPoint(qt)):(this.boundingBox.expandByPoint(Rn.min),this.boundingBox.expandByPoint(Rn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new vn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(e){let i=this.boundingSphere.center;if(Rn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Xo.setFromBufferAttribute(a),this.morphTargetsRelative?(qt.addVectors(Rn.min,Xo.min),Rn.expandByPoint(qt),qt.addVectors(Rn.max,Xo.max),Rn.expandByPoint(qt)):(Rn.expandByPoint(Xo.min),Rn.expandByPoint(Xo.max))}Rn.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)qt.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(qt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)qt.fromBufferAttribute(a,l),c&&(Br.fromBufferAttribute(e,l),qt.add(Br)),s=Math.max(s,i.distanceToSquared(qt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Lt(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let R=0;R<i.count;R++)a[R]=new V,c[R]=new V;let l=new V,h=new V,u=new V,f=new Ye,d=new Ye,m=new Ye,x=new V,g=new V;function p(R,b,w){l.fromBufferAttribute(i,R),h.fromBufferAttribute(i,b),u.fromBufferAttribute(i,w),f.fromBufferAttribute(r,R),d.fromBufferAttribute(r,b),m.fromBufferAttribute(r,w),h.sub(l),u.sub(l),d.sub(f),m.sub(f);let I=1/(d.x*m.y-m.x*d.y);isFinite(I)&&(x.copy(h).multiplyScalar(m.y).addScaledVector(u,-d.y).multiplyScalar(I),g.copy(u).multiplyScalar(d.x).addScaledVector(h,-m.x).multiplyScalar(I),a[R].add(x),a[b].add(x),a[w].add(x),c[R].add(g),c[b].add(g),c[w].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let R=0,b=y.length;R<b;++R){let w=y[R],I=w.start,D=w.count;for(let L=I,k=I+D;L<k;L+=3)p(e.getX(L+0),e.getX(L+1),e.getX(L+2))}let v=new V,_=new V,M=new V,S=new V;function A(R){M.fromBufferAttribute(s,R),S.copy(M);let b=a[R];v.copy(b),v.sub(M.multiplyScalar(M.dot(b))).normalize(),_.crossVectors(S,b);let I=_.dot(c[R])<0?-1:1;o.setXYZW(R,v.x,v.y,v.z,I)}for(let R=0,b=y.length;R<b;++R){let w=y[R],I=w.start,D=w.count;for(let L=I,k=I+D;L<k;L+=3)A(e.getX(L+0)),A(e.getX(L+1)),A(e.getX(L+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Lt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let s=new V,r=new V,o=new V,a=new V,c=new V,l=new V,h=new V,u=new V;if(e)for(let f=0,d=e.count;f<d;f+=3){let m=e.getX(f+0),x=e.getX(f+1),g=e.getX(f+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,g),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,m),c.fromBufferAttribute(i,x),l.fromBufferAttribute(i,g),a.add(h),c.add(h),l.add(h),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(x,c.x,c.y,c.z),i.setXYZ(g,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)qt.fromBufferAttribute(e,t),qt.normalize(),e.setXYZ(t,qt.x,qt.y,qt.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h),d=0,m=0;for(let x=0,g=c.length;x<g;x++){a.isInterleavedBufferAttribute?d=c[x]*a.data.stride+a.offset:d=c[x]*h;for(let p=0;p<h;p++)f[m++]=l[d++]}return new Lt(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,i);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let f=l[h],d=e(f,i);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let d=l[u];h.push(d.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Wp=new Ke,Ps=new Hs,Ac=new vn,Xp=new V,Ec=new V,Rc=new V,Cc=new V,Du=new V,Ic=new V,qp=new V,Pc=new V,je=class extends xt{constructor(e=new Zt,t=new Ht){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Ic.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(Du.fromBufferAttribute(u,e),o?Ic.addScaledVector(Du,h):Ic.addScaledVector(Du.sub(t),h))}t.add(Ic)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ac.copy(i.boundingSphere),Ac.applyMatrix4(r),Ps.copy(e.ray).recast(e.near),!(Ac.containsPoint(Ps.origin)===!1&&(Ps.intersectSphere(Ac,Xp)===null||Ps.origin.distanceToSquared(Xp)>(e.far-e.near)**2))&&(Wp.copy(r).invert(),Ps.copy(e.ray).applyMatrix4(Wp),!(i.boundingBox!==null&&Ps.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Ps)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,x=f.length;m<x;m++){let g=f[m],p=o[g.materialIndex],y=Math.max(g.start,d.start),v=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let _=y,M=v;_<M;_+=3){let S=a.getX(_),A=a.getX(_+1),R=a.getX(_+2);s=Lc(this,p,e,i,l,h,u,S,A,R),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let g=m,p=x;g<p;g+=3){let y=a.getX(g),v=a.getX(g+1),_=a.getX(g+2);s=Lc(this,o,e,i,l,h,u,y,v,_),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,x=f.length;m<x;m++){let g=f[m],p=o[g.materialIndex],y=Math.max(g.start,d.start),v=Math.min(c.count,Math.min(g.start+g.count,d.start+d.count));for(let _=y,M=v;_<M;_+=3){let S=_,A=_+1,R=_+2;s=Lc(this,p,e,i,l,h,u,S,A,R),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let g=m,p=x;g<p;g+=3){let y=g,v=g+1,_=g+2;s=Lc(this,o,e,i,l,h,u,y,v,_),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function Oy(n,e,t,i,s,r,o,a){let c;if(e.side===nn?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,e.side===Yn,a),c===null)return null;Pc.copy(a),Pc.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(Pc);return l<t.near||l>t.far?null:{distance:l,point:Pc.clone(),object:n}}function Lc(n,e,t,i,s,r,o,a,c,l){n.getVertexPosition(a,Ec),n.getVertexPosition(c,Rc),n.getVertexPosition(l,Cc);let h=Oy(n,e,t,i,Ec,Rc,Cc,qp);if(h){let u=new V;ss.getBarycoord(qp,Ec,Rc,Cc,u),s&&(h.uv=ss.getInterpolatedAttribute(s,a,c,l,u,new Ye)),r&&(h.uv1=ss.getInterpolatedAttribute(r,a,c,l,u,new Ye)),o&&(h.normal=ss.getInterpolatedAttribute(o,a,c,l,u,new V),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new V,materialIndex:0};ss.getNormal(Ec,Rc,Cc,f.normal),h.face=f,h.barycoord=u}return h}var hi=class n extends Zt{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],f=0,d=0;m("z","y","x",-1,-1,i,t,e,o,r,0),m("z","y","x",1,-1,i,t,-e,o,r,1),m("x","z","y",1,1,e,i,t,s,o,2),m("x","z","y",1,-1,e,i,-t,s,o,3),m("x","y","z",1,-1,e,t,i,s,r,4),m("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new Dt(l,3)),this.setAttribute("normal",new Dt(h,3)),this.setAttribute("uv",new Dt(u,2));function m(x,g,p,y,v,_,M,S,A,R,b){let w=_/A,I=M/R,D=_/2,L=M/2,k=S/2,F=A+1,P=R+1,z=0,O=0,X=new V;for(let te=0;te<P;te++){let ue=te*I-L;for(let pe=0;pe<F;pe++){let we=pe*w-D;X[x]=we*y,X[g]=ue*v,X[p]=k,l.push(X.x,X.y,X.z),X[x]=0,X[g]=0,X[p]=S>0?1:-1,h.push(X.x,X.y,X.z),u.push(pe/A),u.push(1-te/R),z+=1}}for(let te=0;te<R;te++)for(let ue=0;ue<A;ue++){let pe=f+ue+F*te,we=f+ue+F*(te+1),Ge=f+(ue+1)+F*(te+1),He=f+(ue+1)+F*te;c.push(pe,we,He),c.push(we,Ge,He),O+=6}a.addGroup(d,O,b),d+=O,f+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function $s(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function ln(n){let e={};for(let t=0;t<n.length;t++){let i=$s(n[t]);for(let s in i)e[s]=i[s]}return e}function By(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function gf(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:it.workingColorSpace}var ag={clone:$s,merge:ln},ky=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,zy=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Zn=class extends pn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ky,this.fragmentShader=zy,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=$s(e.uniforms),this.uniformsGroups=By(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},ra=class extends xt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ke,this.projectionMatrix=new Ke,this.projectionMatrixInverse=new Ke,this.coordinateSystem=Xn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},is=new V,Yp=new Ye,Zp=new Ye,Yt=class extends ra{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=zs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Jo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return zs*2*Math.atan(Math.tan(Jo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){is.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(is.x,is.y).multiplyScalar(-e/is.z),is.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(is.x,is.y).multiplyScalar(-e/is.z)}getViewSize(e,t){return this.getViewBounds(e,Yp,Zp),t.subVectors(Zp,Yp)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Jo*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},kr=-90,zr=1,Zc=class extends xt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Yt(kr,zr,e,t);s.layers=this.layers,this.add(s);let r=new Yt(kr,zr,e,t);r.layers=this.layers,this.add(r);let o=new Yt(kr,zr,e,t);o.layers=this.layers,this.add(o);let a=new Yt(kr,zr,e,t);a.layers=this.layers,this.add(a);let c=new Yt(kr,zr,e,t);c.layers=this.layers,this.add(c);let l=new Yt(kr,zr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===Xn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===ea)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,o),e.setRenderTarget(i,2,s),e.render(t,a),e.setRenderTarget(i,3,s),e.render(t,c),e.setRenderTarget(i,4,s),e.render(t,l),i.texture.generateMipmaps=x,e.setRenderTarget(i,5,s),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},oa=class extends zt{constructor(e=[],t=Zs,i,s,r,o,a,c,l,h){super(e,t,i,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Kc=class extends li{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new oa(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new hi(5,5,5),r=new Zn({name:"CubemapFromEquirect",uniforms:$s(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:nn,blending:ki});r.uniforms.tEquirect.value=t;let o=new je(s,r),a=t.minFilter;return t.minFilter===Kn&&(t.minFilter=Qt),new Zc(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},At=class extends xt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Hy={type:"move"},Kr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new At,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new At,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new At,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let x of e.hand.values()){let g=t.getJointPose(x,i),p=this._getHandJoint(l,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,m=.005;l.inputState.pinching&&f>d+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Hy)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new At;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}};var Vs=class extends xt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Fn,this.environmentIntensity=1,this.environmentRotation=new Fn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Jr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Wc,this.updateRanges=[],this.version=0,this.uuid=qn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=qn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=qn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},dn=new V,$r=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)dn.fromBufferAttribute(this,t),dn.applyMatrix4(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)dn.fromBufferAttribute(this,t),dn.applyNormalMatrix(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)dn.fromBufferAttribute(this,t),dn.transformDirection(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=Wn(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=dt(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=dt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=dt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=dt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=dt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Wn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Wn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Wn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Wn(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=dt(t,this.array),i=dt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=dt(t,this.array),i=dt(i,this.array),s=dt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=dt(t,this.array),i=dt(i,this.array),s=dt(s,this.array),r=dt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Lt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var Kp=new V,Jp=new ut,$p=new ut,Vy=new V,jp=new Ke,Dc=new V,Nu=new vn,Qp=new Ke,Uu=new Hs,aa=class extends je{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Hu,this.bindMatrix=new Ke,this.bindMatrixInverse=new Ke,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Cn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Dc),this.boundingBox.expandByPoint(Dc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new vn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Dc),this.boundingSphere.expandByPoint(Dc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Nu.copy(this.boundingSphere),Nu.applyMatrix4(s),e.ray.intersectsSphere(Nu)!==!1&&(Qp.copy(s).invert(),Uu.copy(e.ray).applyMatrix4(Qp),!(this.boundingBox!==null&&Uu.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Uu)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new ut,t=this.geometry.attributes.skinWeight;for(let i=0,s=t.count;i<s;i++){e.fromBufferAttribute(t,i);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Hu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Gm?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,s=this.geometry;Jp.fromBufferAttribute(s.attributes.skinIndex,e),$p.fromBufferAttribute(s.attributes.skinWeight,e),Kp.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=$p.getComponent(r);if(o!==0){let a=Jp.getComponent(r);jp.multiplyMatrices(i.bones[a].matrixWorld,i.boneInverses[a]),t.addScaledVector(Vy.copy(Kp).applyMatrix4(jp),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},jr=class extends xt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Gs=class extends zt{constructor(e=null,t=1,i=1,s,r,o,a,c,l=jt,h=jt,u,f){super(null,o,a,c,l,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},em=new Ke,Gy=new Ke,ca=class n{constructor(e=[],t=[]){this.uuid=qn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new Ke)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new Ke;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:Gy;em.multiplyMatrices(a,t[r]),em.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new Gs(t,e,e,Pn,On);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,s=e.bones.length;i<s;i++){let r=e.bones[i],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new jr),this.bones.push(o),this.boneInverses.push(new Ke().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=i[s];e.boneInverses.push(a.toArray())}return e}},as=class extends Lt{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Hr=new Ke,tm=new Ke,Nc=[],nm=new Cn,Wy=new Ke,qo=new je,Yo=new vn,Li=class extends je{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new as(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Wy)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Cn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Hr),nm.copy(e.boundingBox).applyMatrix4(Hr),this.boundingBox.union(nm)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new vn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Hr),Yo.copy(e.boundingSphere).applyMatrix4(Hr),this.boundingSphere.union(Yo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(qo.geometry=this.geometry,qo.material=this.material,qo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Yo.copy(this.boundingSphere),Yo.applyMatrix4(i),e.ray.intersectsSphere(Yo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Hr),tm.multiplyMatrices(i,Hr),qo.matrixWorld=tm,qo.raycast(e,Nc);for(let o=0,a=Nc.length;o<a;o++){let c=Nc[o];c.instanceId=r,c.object=this,t.push(c)}Nc.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new as(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Gs(new Float32Array(s*this.count),s,this.count,Sl,On));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<i.length;l++)o+=i[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;r[c]=a,r.set(i,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Fu=new V,Xy=new V,qy=new Ze,ri=class{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Fu.subVectors(i,t).cross(Xy.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Fu),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||qy.getNormalMatrix(e),s=this.coplanarPoint(Fu).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ls=new vn,Yy=new Ye(.5,.5),Uc=new V,Qr=class{constructor(e=new ri,t=new ri,i=new ri,s=new ri,r=new ri,o=new ri){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Xn,i=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],f=r[6],d=r[7],m=r[8],x=r[9],g=r[10],p=r[11],y=r[12],v=r[13],_=r[14],M=r[15];if(s[0].setComponents(l-o,d-h,p-m,M-y).normalize(),s[1].setComponents(l+o,d+h,p+m,M+y).normalize(),s[2].setComponents(l+a,d+u,p+x,M+v).normalize(),s[3].setComponents(l-a,d-u,p-x,M-v).normalize(),i)s[4].setComponents(c,f,g,_).normalize(),s[5].setComponents(l-c,d-f,p-g,M-_).normalize();else if(s[4].setComponents(l-c,d-f,p-g,M-_).normalize(),t===Xn)s[5].setComponents(l+c,d+f,p+g,M+_).normalize();else if(t===ea)s[5].setComponents(c,f,g,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ls.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ls.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ls)}intersectsSprite(e){Ls.center.set(0,0,0);let t=Yy.distanceTo(e.center);return Ls.radius=.7071067811865476+t,Ls.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ls)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Uc.x=s.normal.x>0?e.max.x:e.min.x,Uc.y=s.normal.y>0?e.max.y:e.min.y,Uc.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Uc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var eo=class extends pn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ue(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Jc=new V,$c=new V,im=new Ke,Zo=new Hs,Fc=new vn,Ou=new V,sm=new V,Ws=class extends xt{constructor(e=new Zt,t=new eo){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)Jc.fromBufferAttribute(t,s-1),$c.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=Jc.distanceTo($c);e.setAttribute("lineDistance",new Dt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Fc.copy(i.boundingSphere),Fc.applyMatrix4(s),Fc.radius+=r,e.ray.intersectsSphere(Fc)===!1)return;im.copy(s).invert(),Zo.copy(e.ray).applyMatrix4(im);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=i.index,f=i.attributes.position;if(h!==null){let d=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let x=d,g=m-1;x<g;x+=l){let p=h.getX(x),y=h.getX(x+1),v=Oc(this,e,Zo,c,p,y,x);v&&t.push(v)}if(this.isLineLoop){let x=h.getX(m-1),g=h.getX(d),p=Oc(this,e,Zo,c,x,g,m-1);p&&t.push(p)}}else{let d=Math.max(0,o.start),m=Math.min(f.count,o.start+o.count);for(let x=d,g=m-1;x<g;x+=l){let p=Oc(this,e,Zo,c,x,x+1,x);p&&t.push(p)}if(this.isLineLoop){let x=Oc(this,e,Zo,c,m-1,d,m-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Oc(n,e,t,i,s,r,o){let a=n.geometry.attributes.position;if(Jc.fromBufferAttribute(a,s),$c.fromBufferAttribute(a,r),t.distanceSqToSegment(Jc,$c,Ou,sm)>i)return;Ou.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(Ou);if(!(l<e.near||l>e.far))return{distance:l,point:sm.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var rm=new V,om=new V,la=class extends Ws{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)rm.fromBufferAttribute(t,s),om.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+rm.distanceTo(om);e.setAttribute("lineDistance",new Dt(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},ha=class extends Ws{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},to=class extends pn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ue(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},am=new Ke,Gu=new Hs,Bc=new vn,kc=new V,ua=class extends xt{constructor(e=new Zt,t=new to){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Bc.copy(i.boundingSphere),Bc.applyMatrix4(s),Bc.radius+=r,e.ray.intersectsSphere(Bc)===!1)return;am.copy(s).invert(),Gu.copy(e.ray).applyMatrix4(am);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=i.index,u=i.attributes.position;if(l!==null){let f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let m=f,x=d;m<x;m++){let g=l.getX(m);kc.fromBufferAttribute(u,g),cm(kc,g,c,s,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let m=f,x=d;m<x;m++)kc.fromBufferAttribute(u,m),cm(kc,m,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function cm(n,e,t,i,s,r,o){let a=Gu.distanceSqToPoint(n);if(a<t){let c=new V;Gu.closestPointToPoint(n,c),c.applyMatrix4(i);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var fa=class extends zt{constructor(e,t,i,s,r,o,a,c,l){super(e,t,i,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},da=class extends zt{constructor(e,t,i=ls,s,r,o,a=jt,c=jt,l,h=Xr,u=1){if(h!==Xr&&h!==co)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,s,r,o,a,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Zr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},pa=class extends zt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var no=class n extends Zt{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],m=0,x=[],g=i/2,p=0;y(),o===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new Dt(u,3)),this.setAttribute("normal",new Dt(f,3)),this.setAttribute("uv",new Dt(d,2));function y(){let _=new V,M=new V,S=0,A=(t-e)/i;for(let R=0;R<=r;R++){let b=[],w=R/r,I=w*(t-e)+e;for(let D=0;D<=s;D++){let L=D/s,k=L*c+a,F=Math.sin(k),P=Math.cos(k);M.x=I*F,M.y=-w*i+g,M.z=I*P,u.push(M.x,M.y,M.z),_.set(F,A,P).normalize(),f.push(_.x,_.y,_.z),d.push(L,1-w),b.push(m++)}x.push(b)}for(let R=0;R<s;R++)for(let b=0;b<r;b++){let w=x[b][R],I=x[b+1][R],D=x[b+1][R+1],L=x[b][R+1];(e>0||b!==0)&&(h.push(w,I,L),S+=3),(t>0||b!==r-1)&&(h.push(I,D,L),S+=3)}l.addGroup(p,S,0),p+=S}function v(_){let M=m,S=new Ye,A=new V,R=0,b=_===!0?e:t,w=_===!0?1:-1;for(let D=1;D<=s;D++)u.push(0,g*w,0),f.push(0,w,0),d.push(.5,.5),m++;let I=m;for(let D=0;D<=s;D++){let k=D/s*c+a,F=Math.cos(k),P=Math.sin(k);A.x=b*P,A.y=g*w,A.z=b*F,u.push(A.x,A.y,A.z),f.push(0,w,0),S.x=F*.5+.5,S.y=P*.5*w+.5,d.push(S.x,S.y),m++}for(let D=0;D<s;D++){let L=M+D,k=I+D;_===!0?h.push(k,k+1,L):h.push(k+1,k,L),R+=3}l.addGroup(p,R,_===!0?1:2),p+=R}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var jc=class n extends Zt{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],o=[];a(s),l(i),h(),this.setAttribute("position",new Dt(r,3)),this.setAttribute("normal",new Dt(r.slice(),3)),this.setAttribute("uv",new Dt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let v=new V,_=new V,M=new V;for(let S=0;S<t.length;S+=3)d(t[S+0],v),d(t[S+1],_),d(t[S+2],M),c(v,_,M,y)}function c(y,v,_,M){let S=M+1,A=[];for(let R=0;R<=S;R++){A[R]=[];let b=y.clone().lerp(_,R/S),w=v.clone().lerp(_,R/S),I=S-R;for(let D=0;D<=I;D++)D===0&&R===S?A[R][D]=b:A[R][D]=b.clone().lerp(w,D/I)}for(let R=0;R<S;R++)for(let b=0;b<2*(S-R)-1;b++){let w=Math.floor(b/2);b%2===0?(f(A[R][w+1]),f(A[R+1][w]),f(A[R][w])):(f(A[R][w+1]),f(A[R+1][w+1]),f(A[R+1][w]))}}function l(y){let v=new V;for(let _=0;_<r.length;_+=3)v.x=r[_+0],v.y=r[_+1],v.z=r[_+2],v.normalize().multiplyScalar(y),r[_+0]=v.x,r[_+1]=v.y,r[_+2]=v.z}function h(){let y=new V;for(let v=0;v<r.length;v+=3){y.x=r[v+0],y.y=r[v+1],y.z=r[v+2];let _=g(y)/2/Math.PI+.5,M=p(y)/Math.PI+.5;o.push(_,1-M)}m(),u()}function u(){for(let y=0;y<o.length;y+=6){let v=o[y+0],_=o[y+2],M=o[y+4],S=Math.max(v,_,M),A=Math.min(v,_,M);S>.9&&A<.1&&(v<.2&&(o[y+0]+=1),_<.2&&(o[y+2]+=1),M<.2&&(o[y+4]+=1))}}function f(y){r.push(y.x,y.y,y.z)}function d(y,v){let _=y*3;v.x=e[_+0],v.y=e[_+1],v.z=e[_+2]}function m(){let y=new V,v=new V,_=new V,M=new V,S=new Ye,A=new Ye,R=new Ye;for(let b=0,w=0;b<r.length;b+=9,w+=6){y.set(r[b+0],r[b+1],r[b+2]),v.set(r[b+3],r[b+4],r[b+5]),_.set(r[b+6],r[b+7],r[b+8]),S.set(o[w+0],o[w+1]),A.set(o[w+2],o[w+3]),R.set(o[w+4],o[w+5]),M.copy(y).add(v).add(_).divideScalar(3);let I=g(M);x(S,w+0,y,I),x(A,w+2,v,I),x(R,w+4,_,I)}}function x(y,v,_,M){M<0&&y.x===1&&(o[v]=y.x-1),_.x===0&&_.z===0&&(o[v]=M/2/Math.PI+.5)}function g(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}};var ma=class n extends jc{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var Di=class n extends Zt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),c=Math.floor(s),l=a+1,h=c+1,u=e/a,f=t/c,d=[],m=[],x=[],g=[];for(let p=0;p<h;p++){let y=p*f-o;for(let v=0;v<l;v++){let _=v*u-r;m.push(_,-y,0),x.push(0,0,1),g.push(v/a),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let y=0;y<a;y++){let v=y+l*p,_=y+l*(p+1),M=y+1+l*(p+1),S=y+1+l*p;d.push(v,_,S),d.push(_,M,S)}this.setIndex(d),this.setAttribute("position",new Dt(m,3)),this.setAttribute("normal",new Dt(x,3)),this.setAttribute("uv",new Dt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var Xs=class n extends Zt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new V,f=new V,d=[],m=[],x=[],g=[];for(let p=0;p<=i;p++){let y=[],v=p/i,_=0;p===0&&o===0?_=.5/t:p===i&&c===Math.PI&&(_=-.5/t);for(let M=0;M<=t;M++){let S=M/t;u.x=-e*Math.cos(s+S*r)*Math.sin(o+v*a),u.y=e*Math.cos(o+v*a),u.z=e*Math.sin(s+S*r)*Math.sin(o+v*a),m.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),g.push(S+_,1-v),y.push(l++)}h.push(y)}for(let p=0;p<i;p++)for(let y=0;y<t;y++){let v=h[p][y+1],_=h[p][y],M=h[p+1][y],S=h[p+1][y+1];(p!==0||o>0)&&d.push(v,_,S),(p!==i-1||c<Math.PI)&&d.push(_,M,S)}this.setIndex(d),this.setAttribute("position",new Dt(m,3)),this.setAttribute("normal",new Dt(x,3)),this.setAttribute("uv",new Dt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var tn=class extends pn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ue(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=nh,this.normalScale=new Ye(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},cn=class extends tn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ye(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Qe(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ue(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ue(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ue(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var ga=class extends pn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=nh,this.normalScale=new Ye(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fn,this.combine=gl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Qc=class extends pn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Zm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},el=class extends pn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function zc(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Zy(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Ky(n){function e(s,r){return n[s]-n[r]}let t=n.length,i=new Array(t);for(let s=0;s!==t;++s)i[s]=s;return i.sort(e),i}function lm(n,e,t){let i=n.length,s=new n.constructor(i);for(let r=0,o=0;o!==i;++r){let a=t[r]*e;for(let c=0;c!==e;++c)s[o++]=n[a+c]}return s}function cg(n,e,t,i){let s=1,r=n[0];for(;r!==void 0&&r[i]===void 0;)r=n[s++];if(r===void 0)return;let o=r[i];if(o!==void 0)if(Array.isArray(o))do o=r[i],o!==void 0&&(e.push(r.time),t.push(...o)),r=n[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[i],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=n[s++];while(r!==void 0);else do o=r[i],o!==void 0&&(e.push(r.time),t.push(o)),r=n[s++];while(r!==void 0)}var Ni=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];e:{t:{let o;n:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break t}o=t.length;break n}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=t[--i-1],e>=r)break t}o=i,i=0;break n}break e}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},tl=class extends Ni{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ns,endingEnd:Ns}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Us:r=e,a=2*t-i;break;case jo:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Us:o=e,c=2*i-t;break;case jo:o=1,c=i+s[1]-s[0];break;default:o=e-1,c=t}let l=(i-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,m=(i-t)/(s-t),x=m*m,g=x*m,p=-f*g+2*f*x-f*m,y=(1+f)*g+(-1.5-2*f)*x+(-.5+f)*m+1,v=(-1-d)*g+(1.5+d)*x+.5*m,_=d*g-d*x;for(let M=0;M!==a;++M)r[M]=p*o[h+M]+y*o[l+M]+v*o[c+M]+_*o[u+M];return r}},xa=class extends Ni{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(i-t)/(s-t),u=1-h;for(let f=0;f!==a;++f)r[f]=o[l+f]*u+o[c+f]*h;return r}},nl=class extends Ni{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},bn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=zc(t,this.TimeBufferType),this.values=zc(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:zc(e.times,Array),values:zc(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new nl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new xa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new tl(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Bs:t=this.InterpolantFactoryMethodDiscrete;break;case ks:t=this.InterpolantFactoryMethodLinear;break;case Hc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Bs;case this.InterpolantFactoryMethodLinear:return ks;case this.InterpolantFactoryMethodSmooth:return Hc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&Zy(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Hc,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(s)c=!0;else{let u=a*i,f=u-i,d=u+i;for(let m=0;m!==i;++m){let x=t[u+m];if(x!==t[f+m]||x!==t[d+m]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let u=a*i,f=o*i;for(let d=0;d!==i;++d)t[f+d]=t[u+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,c=o*i,l=0;l!==i;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};bn.prototype.ValueTypeName="";bn.prototype.TimeBufferType=Float32Array;bn.prototype.ValueBufferType=Float32Array;bn.prototype.DefaultInterpolation=ks;var Ui=class extends bn{constructor(e,t,i){super(e,t,i)}};Ui.prototype.ValueTypeName="bool";Ui.prototype.ValueBufferType=Array;Ui.prototype.DefaultInterpolation=Bs;Ui.prototype.InterpolantFactoryMethodLinear=void 0;Ui.prototype.InterpolantFactoryMethodSmooth=void 0;var ya=class extends bn{constructor(e,t,i,s){super(e,t,i,s)}};ya.prototype.ValueTypeName="color";var ui=class extends bn{constructor(e,t,i,s){super(e,t,i,s)}};ui.prototype.ValueTypeName="number";var il=class extends Ni{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-t)/(s-t),l=e*a;for(let h=l+a;l!==h;l+=4)Ut.slerpFlat(r,0,o,l-a,o,l,c);return r}},fi=class extends bn{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new il(this.times,this.values,this.getValueSize(),e)}};fi.prototype.ValueTypeName="quaternion";fi.prototype.InterpolantFactoryMethodSmooth=void 0;var Fi=class extends bn{constructor(e,t,i){super(e,t,i)}};Fi.prototype.ValueTypeName="string";Fi.prototype.ValueBufferType=Array;Fi.prototype.DefaultInterpolation=Bs;Fi.prototype.InterpolantFactoryMethodLinear=void 0;Fi.prototype.InterpolantFactoryMethodSmooth=void 0;var di=class extends bn{constructor(e,t,i,s){super(e,t,i,s)}};di.prototype.ValueTypeName="vector";var qs=class{constructor(e="",t=-1,i=[],s=th){this.name=e,this.tracks=i,this.duration=t,this.blendMode=s,this.uuid=qn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],i=e.tracks,s=1/(e.fps||1);for(let o=0,a=i.length;o!==a;++o)t.push($y(i[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],i=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=i.length;r!==o;++r)t.push(bn.toJSON(i[r]));return s}static CreateFromMorphTargetSequence(e,t,i,s){let r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);let h=Ky(c);c=lm(c,1,h),l=lm(l,1,h),!s&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new ui(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/i))}return new this(e,-1,o)}static findByName(e,t){let i=e;if(!Array.isArray(e)){let s=e;i=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<i.length;s++)if(i[s].name===t)return i[s];return null}static CreateClipsFromMorphTargetSequences(e,t,i){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){let l=e[a],h=l.name.match(r);if(h&&h.length>1){let u=h[1],f=s[u];f||(s[u]=f=[]),f.push(l)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,i));return o}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let i=function(u,f,d,m,x){if(d.length!==0){let g=[],p=[];cg(d,g,p,m),g.length!==0&&x.push(new u(f,g,p))}},s=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let u=0;u<l.length;u++){let f=l[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let d={},m;for(m=0;m<f.length;m++)if(f[m].morphTargets)for(let x=0;x<f[m].morphTargets.length;x++)d[f[m].morphTargets[x]]=-1;for(let x in d){let g=[],p=[];for(let y=0;y!==f[m].morphTargets.length;++y){let v=f[m];g.push(v.time),p.push(v.morphTarget===x?1:0)}s.push(new ui(".morphTargetInfluence["+x+"]",g,p))}c=d.length*o}else{let d=".bones["+t[u].name+"]";i(di,d+".position",f,"pos",s),i(fi,d+".quaternion",f,"rot",s),i(di,d+".scale",f,"scl",s)}}return s.length===0?null:new this(r,c,s,a)}resetDuration(){let e=this.tracks,t=0;for(let i=0,s=e.length;i!==s;++i){let r=this.tracks[i];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let i=0;i<this.tracks.length;i++)e.push(this.tracks[i].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Jy(n){switch(n.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ui;case"vector":case"vector2":case"vector3":case"vector4":return di;case"color":return ya;case"quaternion":return fi;case"bool":case"boolean":return Ui;case"string":return Fi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+n)}function $y(n){if(n.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Jy(n.type);if(n.times===void 0){let t=[],i=[];cg(n.keys,t,i,"value"),n.times=t,n.values=i}return e.parse!==void 0?e.parse(n):new e(n.name,n.times,n.values,n.interpolation)}var ai={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(this.files[n]=e)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},sl=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let d=l[u],m=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},lg=new sl,pi=class{constructor(e){this.manager=e!==void 0?e:lg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};pi.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ii={},Wu=class extends Error{constructor(e,t){super(e),this.response=t}},io=class extends pi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=ai.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Ii[e]!==void 0){Ii[e].push({onLoad:t,onProgress:i,onError:s});return}Ii[e]=[],Ii[e].push({onLoad:t,onProgress:i,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=Ii[e],u=l.body.getReader(),f=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=f?parseInt(f):0,m=d!==0,x=0,g=new ReadableStream({start(p){y();function y(){u.read().then(({done:v,value:_})=>{if(v)p.close();else{x+=_.byteLength;let M=new ProgressEvent("progress",{lengthComputable:m,loaded:x,total:d});for(let S=0,A=h.length;S<A;S++){let R=h[S];R.onProgress&&R.onProgress(M)}p.enqueue(_),y()}},v=>{p.error(v)})}}});return new Response(g)}else throw new Wu(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return l.json();default:if(a==="")return l.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return l.arrayBuffer().then(m=>d.decode(m))}}}).then(l=>{ai.add(`file:${e}`,l);let h=Ii[e];delete Ii[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onLoad&&d.onLoad(l)}}).catch(l=>{let h=Ii[e];if(h===void 0)throw this.manager.itemError(e),l;delete Ii[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onError&&d.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Vr=new WeakMap,rl=class extends pi{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=ai.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let u=Vr.get(o);u===void 0&&(u=[],Vr.set(o,u)),u.push({onLoad:t,onError:s})}return o}let a=qr("img");function c(){h(),t&&t(this);let u=Vr.get(this)||[];for(let f=0;f<u.length;f++){let d=u[f];d.onLoad&&d.onLoad(this)}Vr.delete(this),r.manager.itemEnd(e)}function l(u){h(),s&&s(u),ai.remove(`image:${e}`);let f=Vr.get(this)||[];for(let d=0;d<f.length;d++){let m=f[d];m.onError&&m.onError(u)}Vr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),ai.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}};var _a=class extends pi{constructor(e){super(e)}load(e,t,i,s){let r=new zt,o=new rl(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},i,s),r}},Ys=class extends xt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ue(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},va=class extends Ys{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(xt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ue(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Bu=new Ke,hm=new V,um=new V,ba=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ye(512,512),this.mapType=Jn,this.map=null,this.mapPass=null,this.matrix=new Ke,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Qr,this._frameExtents=new Ye(1,1),this._viewportCount=1,this._viewports=[new ut(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;hm.setFromMatrixPosition(e.matrixWorld),t.position.copy(hm),um.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(um),t.updateMatrixWorld(),Bu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Bu,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Bu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Xu=class extends ba{constructor(){super(new Yt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,i=zs*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(i!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=i,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Ma=class extends Ys{constructor(e,t,i=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(xt.DEFAULT_UP),this.updateMatrix(),this.target=new xt,this.distance=i,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Xu}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},fm=new Ke,Ko=new V,ku=new V,qu=class extends ba{constructor(){super(new Yt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ye(4,2),this._viewportCount=6,this._viewports=[new ut(2,1,1,1),new ut(0,1,1,1),new ut(3,1,1,1),new ut(1,1,1,1),new ut(3,0,1,1),new ut(1,0,1,1)],this._cubeDirections=[new V(1,0,0),new V(-1,0,0),new V(0,0,1),new V(0,0,-1),new V(0,1,0),new V(0,-1,0)],this._cubeUps=[new V(0,1,0),new V(0,1,0),new V(0,1,0),new V(0,1,0),new V(0,0,1),new V(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,s=this.matrix,r=e.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),Ko.setFromMatrixPosition(e.matrixWorld),i.position.copy(Ko),ku.copy(i.position),ku.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(ku),i.updateMatrixWorld(),s.makeTranslation(-Ko.x,-Ko.y,-Ko.z),fm.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(fm,i.coordinateSystem,i.reversedDepth)}},In=class extends Ys{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new qu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Oi=class extends ra{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Yu=class extends ba{constructor(){super(new Oi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},cs=class extends Ys{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(xt.DEFAULT_UP),this.updateMatrix(),this.target=new xt,this.shadow=new Yu}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Bi=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var zu=new WeakMap,Sa=class extends pi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=ai.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(l=>{if(zu.has(o)===!0)s&&s(zu.get(o)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(l),r.manager.itemEnd(e),l});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return ai.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),zu.set(c,l),ai.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});ai.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var ol=class extends Yt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var al=class{constructor(e,t,i){this.binding=e,this.valueSize=i;let s,r,o;switch(t){case"quaternion":s=this._slerp,r=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(i*6),this._workIndex=5;break;case"string":case"bool":s=this._select,r=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(i*5);break;default:s=this._lerp,r=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(i*5)}this._mixBufferRegion=s,this._mixBufferRegionAdditive=r,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let i=this.buffer,s=this.valueSize,r=e*s+s,o=this.cumulativeWeight;if(o===0){for(let a=0;a!==s;++a)i[r+a]=i[a];o=t}else{o+=t;let a=t/o;this._mixBufferRegion(i,r,0,a,s)}this.cumulativeWeight=o}accumulateAdditive(e){let t=this.buffer,i=this.valueSize,s=i*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,s,0,e,i),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,i=this.buffer,s=e*t+t,r=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let c=t*this._origIndex;this._mixBufferRegion(i,s,c,1-r,t)}o>0&&this._mixBufferRegionAdditive(i,s,this._addIndex*t,1,t);for(let c=t,l=t+t;c!==l;++c)if(i[c]!==i[c+t]){a.setValue(i,s);break}}saveOriginalState(){let e=this.binding,t=this.buffer,i=this.valueSize,s=i*this._origIndex;e.getValue(t,s);for(let r=i,o=s;r!==o;++r)t[r]=t[s+r%i];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let i=e;i<t;i++)this.buffer[i]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let i=0;i<this.valueSize;i++)this.buffer[t+i]=this.buffer[e+i]}_select(e,t,i,s,r){if(s>=.5)for(let o=0;o!==r;++o)e[t+o]=e[i+o]}_slerp(e,t,i,s){Ut.slerpFlat(e,t,e,t,e,i,s)}_slerpAdditive(e,t,i,s,r){let o=this._workIndex*r;Ut.multiplyQuaternionsFlat(e,o,e,t,e,i),Ut.slerpFlat(e,t,e,t,e,o,s)}_lerp(e,t,i,s,r){let o=1-s;for(let a=0;a!==r;++a){let c=t+a;e[c]=e[c]*o+e[i+a]*s}}_lerpAdditive(e,t,i,s,r){for(let o=0;o!==r;++o){let a=t+o;e[a]=e[a]+e[i+o]*s}}},xf="\\[\\]\\.:\\/",jy=new RegExp("["+xf+"]","g"),yf="[^"+xf+"]",Qy="[^"+xf.replace("\\.","")+"]",e_=/((?:WC+[\/:])*)/.source.replace("WC",yf),t_=/(WCOD+)?/.source.replace("WCOD",Qy),n_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",yf),i_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",yf),s_=new RegExp("^"+e_+t_+n_+i_+"$"),r_=["material","materials","bones","map"],Zu=class{constructor(e,t,i){let s=i||gt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},gt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(jy,"")}static parseTrackName(e){let t=s_.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);r_.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=i(a.children);if(c)return c}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};gt.Composite=Zu;gt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};gt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};gt.prototype.GetterByBindingType=[gt.prototype._getValue_direct,gt.prototype._getValue_array,gt.prototype._getValue_arrayElement,gt.prototype._getValue_toArray];gt.prototype.SetterByBindingTypeAndVersioning=[[gt.prototype._setValue_direct,gt.prototype._setValue_direct_setNeedsUpdate,gt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_array,gt.prototype._setValue_array_setNeedsUpdate,gt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_arrayElement,gt.prototype._setValue_arrayElement_setNeedsUpdate,gt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_fromArray,gt.prototype._setValue_fromArray_setNeedsUpdate,gt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var cl=class{constructor(e,t,i=null,s=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=i,this.blendMode=s;let r=t.tracks,o=r.length,a=new Array(o),c={endingStart:Ns,endingEnd:Ns};for(let l=0;l!==o;++l){let h=r[l].createInterpolant(null);a[l]=h,h.settings=c}this._interpolantSettings=c,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=Xm,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,i=!1){if(e.fadeOut(t),this.fadeIn(t),i===!0){let s=this._clip.duration,r=e._clip.duration,o=r/s,a=s/r;e.warp(1,o,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,i=!1){return e.crossFadeFrom(this,t,i)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,i){let s=this._mixer,r=s.time,o=this.timeScale,a=this._timeScaleInterpolant;a===null&&(a=s._lendControlInterpolant(),this._timeScaleInterpolant=a);let c=a.parameterPositions,l=a.sampleValues;return c[0]=r,c[1]=r+i,l[0]=e/o,l[1]=t/o,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,i,s){if(!this.enabled){this._updateWeight(e);return}let r=this._startTime;if(r!==null){let c=(e-r)*i;c<0||i===0?t=0:(this._startTime=null,t=i*c)}t*=this._updateTimeScale(e);let o=this._updateTime(t),a=this._updateWeight(e);if(a>0){let c=this._interpolants,l=this._propertyBindings;switch(this.blendMode){case Ym:for(let h=0,u=c.length;h!==u;++h)c[h].evaluate(o),l[h].accumulateAdditive(a);break;case th:default:for(let h=0,u=c.length;h!==u;++h)c[h].evaluate(o),l[h].accumulate(s,a)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let i=this._weightInterpolant;if(i!==null){let s=i.evaluate(e)[0];t*=s,e>i.parameterPositions[1]&&(this.stopFading(),s===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let i=this._timeScaleInterpolant;if(i!==null){let s=i.evaluate(e)[0];t*=s,e>i.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t)}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,i=this.loop,s=this.time+e,r=this._loopCount,o=i===qm;if(e===0)return r===-1?s:o&&(r&1)===1?t-s:s;if(i===Wm){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(s>=t)s=t;else if(s<0)s=0;else{this.time=s;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),s>=t||s<0){let a=Math.floor(s/t);s-=t*a,r+=Math.abs(a);let c=this.repetitions-r;if(c<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,s=e>0?t:0,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(c===1){let l=e<0;this._setEndings(l,!l,o)}else this._setEndings(!1,!1,o);this._loopCount=r,this.time=s,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this.time=s;if(o&&(r&1)===1)return t-s}return s}_setEndings(e,t,i){let s=this._interpolantSettings;i?(s.endingStart=Us,s.endingEnd=Us):(e?s.endingStart=this.zeroSlopeAtStart?Us:Ns:s.endingStart=jo,t?s.endingEnd=this.zeroSlopeAtEnd?Us:Ns:s.endingEnd=jo)}_scheduleFading(e,t,i){let s=this._mixer,r=s.time,o=this._weightInterpolant;o===null&&(o=s._lendControlInterpolant(),this._weightInterpolant=o);let a=o.parameterPositions,c=o.sampleValues;return a[0]=r,c[0]=t,a[1]=r+e,c[1]=i,this}},o_=new Float32Array(1),wa=class extends ci{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(e,t){let i=e._localRoot||this._root,s=e._clip.tracks,r=s.length,o=e._propertyBindings,a=e._interpolants,c=i.uuid,l=this._bindingsByRootAndName,h=l[c];h===void 0&&(h={},l[c]=h);for(let u=0;u!==r;++u){let f=s[u],d=f.name,m=h[d];if(m!==void 0)++m.referenceCount,o[u]=m;else{if(m=o[u],m!==void 0){m._cacheIndex===null&&(++m.referenceCount,this._addInactiveBinding(m,c,d));continue}let x=t&&t._propertyBindings[u].binding.parsedPath;m=new al(gt.create(i,d,x),f.ValueTypeName,f.getValueSize()),++m.referenceCount,this._addInactiveBinding(m,c,d),o[u]=m}a[u].resultBuffer=m.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let i=(e._localRoot||this._root).uuid,s=e._clip.uuid,r=this._actionsByClip[s];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,s,i)}let t=e._propertyBindings;for(let i=0,s=t.length;i!==s;++i){let r=t[i];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let i=0,s=t.length;i!==s;++i){let r=t[i];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,i){let s=this._actions,r=this._actionsByClip,o=r[t];if(o===void 0)o={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,r[t]=o;else{let a=o.knownActions;e._byClipCacheIndex=a.length,a.push(e)}e._cacheIndex=s.length,s.push(e),o.actionByRoot[i]=e}_removeInactiveAction(e){let t=this._actions,i=t[t.length-1],s=e._cacheIndex;i._cacheIndex=s,t[s]=i,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,o=this._actionsByClip,a=o[r],c=a.knownActions,l=c[c.length-1],h=e._byClipCacheIndex;l._byClipCacheIndex=h,c[h]=l,c.pop(),e._byClipCacheIndex=null;let u=a.actionByRoot,f=(e._localRoot||this._root).uuid;delete u[f],c.length===0&&delete o[r],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let i=0,s=t.length;i!==s;++i){let r=t[i];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,i=e._cacheIndex,s=this._nActiveActions++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=i,t[i]=r}_takeBackAction(e){let t=this._actions,i=e._cacheIndex,s=--this._nActiveActions,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=i,t[i]=r}_addInactiveBinding(e,t,i){let s=this._bindingsByRootAndName,r=this._bindings,o=s[t];o===void 0&&(o={},s[t]=o),o[i]=e,e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,i=e.binding,s=i.rootNode.uuid,r=i.path,o=this._bindingsByRootAndName,a=o[s],c=t[t.length-1],l=e._cacheIndex;c._cacheIndex=l,t[l]=c,t.pop(),delete a[r],Object.keys(a).length===0&&delete o[s]}_lendBinding(e){let t=this._bindings,i=e._cacheIndex,s=this._nActiveBindings++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=i,t[i]=r}_takeBackBinding(e){let t=this._bindings,i=e._cacheIndex,s=--this._nActiveBindings,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=i,t[i]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,i=e[t];return i===void 0&&(i=new xa(new Float32Array(2),new Float32Array(2),1,o_),i.__cacheIndex=t,e[t]=i),i}_takeBackControlInterpolant(e){let t=this._controlInterpolants,i=e.__cacheIndex,s=--this._nActiveControlInterpolants,r=t[s];e.__cacheIndex=s,t[s]=e,r.__cacheIndex=i,t[i]=r}clipAction(e,t,i){let s=t||this._root,r=s.uuid,o=typeof e=="string"?qs.findByName(s,e):e,a=o!==null?o.uuid:e,c=this._actionsByClip[a],l=null;if(i===void 0&&(o!==null?i=o.blendMode:i=th),c!==void 0){let u=c.actionByRoot[r];if(u!==void 0&&u.blendMode===i)return u;l=c.knownActions[0],o===null&&(o=l._clip)}if(o===null)return null;let h=new cl(this,o,t,i);return this._bindAction(h,l),this._addInactiveAction(h,a,r),h}existingAction(e,t){let i=t||this._root,s=i.uuid,r=typeof e=="string"?qs.findByName(i,e):e,o=r?r.uuid:e,a=this._actionsByClip[o];return a!==void 0&&a.actionByRoot[s]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let i=t-1;i>=0;--i)e[i].stop();return this}update(e){e*=this.timeScale;let t=this._actions,i=this._nActiveActions,s=this.time+=e,r=Math.sign(e),o=this._accuIndex^=1;for(let l=0;l!==i;++l)t[l]._update(s,e,r,o);let a=this._bindings,c=this._nActiveBindings;for(let l=0;l!==c;++l)a[l].apply(o);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,i=e.uuid,s=this._actionsByClip,r=s[i];if(r!==void 0){let o=r.knownActions;for(let a=0,c=o.length;a!==c;++a){let l=o[a];this._deactivateAction(l);let h=l._cacheIndex,u=t[t.length-1];l._cacheIndex=null,l._byClipCacheIndex=null,u._cacheIndex=h,t[h]=u,t.pop(),this._removeInactiveBindingsForAction(l)}delete s[i]}}uncacheRoot(e){let t=e.uuid,i=this._actionsByClip;for(let o in i){let a=i[o].actionByRoot,c=a[t];c!==void 0&&(this._deactivateAction(c),this._removeInactiveAction(c))}let s=this._bindingsByRootAndName,r=s[t];if(r!==void 0)for(let o in r){let a=r[o];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(e,t){let i=this.existingAction(e,t);i!==null&&(this._deactivateAction(i),this._removeInactiveAction(i))}};function _f(n,e,t,i){let s=a_(i);switch(t){case of:return n*e;case Sl:return n*e/s.components*s.byteLength;case wl:return n*e/s.components*s.byteLength;case cf:return n*e*2/s.components*s.byteLength;case Tl:return n*e*2/s.components*s.byteLength;case af:return n*e*3/s.components*s.byteLength;case Pn:return n*e*4/s.components*s.byteLength;case Al:return n*e*4/s.components*s.byteLength;case Aa:case Ea:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ra:case Ca:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Rl:case Il:return Math.max(n,16)*Math.max(e,8)/4;case El:case Cl:return Math.max(n,8)*Math.max(e,8)/2;case Pl:case Ll:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Dl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Nl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ul:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Fl:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Ol:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Bl:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case kl:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case zl:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Hl:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Vl:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Gl:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Wl:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Xl:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case ql:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Yl:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Zl:case Kl:case Jl:return Math.ceil(n/4)*Math.ceil(e/4)*16;case $l:case jl:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Ql:case eh:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function a_(n){switch(n){case Jn:case tf:return{byteLength:1,components:1};case ro:case nf:case oo:return{byteLength:2,components:1};case bl:case Ml:return{byteLength:2,components:4};case ls:case vl:case On:return{byteLength:4,components:1};case sf:case rf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Dg(){let n=null,e=!1,t=null,i=null;function s(r,o){t(r,o),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function l_(n){let e=new WeakMap;function t(a,c){let l=a.array,h=a.usage,u=l.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=n.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=n.SHORT;else if(l instanceof Uint32Array)d=n.UNSIGNED_INT;else if(l instanceof Int32Array)d=n.INT;else if(l instanceof Int8Array)d=n.BYTE;else if(l instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,c,l){let h=c.array,u=c.updateRanges;if(n.bindBuffer(l,a),u.length===0)n.bufferSubData(l,0,h);else{u.sort((d,m)=>d.start-m.start);let f=0;for(let d=1;d<u.length;d++){let m=u[f],x=u[d];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,m=u.length;d<m;d++){let x=u[d];n.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(n.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var h_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,u_=`#ifdef USE_ALPHAHASH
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
#endif`,f_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,d_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,p_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,m_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,g_=`#ifdef USE_AOMAP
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
#endif`,x_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,y_=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,__=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,v_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,b_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,M_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,S_=`#ifdef USE_IRIDESCENCE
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
#endif`,w_=`#ifdef USE_BUMPMAP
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
#endif`,T_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,A_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,E_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,R_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,C_=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,I_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,P_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,L_=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,D_=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,N_=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,U_=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,F_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,O_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,B_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,k_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,z_="gl_FragColor = linearToOutputTexel( gl_FragColor );",H_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,V_=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,G_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,W_=`#ifdef USE_ENVMAP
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
#endif`,X_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,q_=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Y_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Z_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,K_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,J_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,$_=`#ifdef USE_GRADIENTMAP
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
}`,j_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Q_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,e1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,t1=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,n1=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,i1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,s1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,r1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,o1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,a1=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,c1=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,l1=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,h1=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,u1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,f1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,d1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,p1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,m1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,g1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,x1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,y1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,_1=`#if defined( USE_POINTS_UV )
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
#endif`,v1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,b1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,M1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,S1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,w1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,T1=`#ifdef USE_MORPHTARGETS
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
#endif`,A1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,E1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,R1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,C1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,I1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,P1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,L1=`#ifdef USE_NORMALMAP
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
#endif`,D1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,N1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,U1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,F1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,O1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,B1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,k1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,z1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,H1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,V1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,G1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,W1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,X1=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,q1=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,Y1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,Z1=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,K1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,J1=`#ifdef USE_SKINNING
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
#endif`,$1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,j1=`#ifdef USE_SKINNING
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
#endif`,Q1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ev=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,nv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,iv=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,sv=`#ifdef USE_TRANSMISSION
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
#endif`,rv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ov=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,av=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,lv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,hv=`uniform sampler2D t2D;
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
}`,uv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,fv=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,pv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mv=`#include <common>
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
}`,gv=`#if DEPTH_PACKING == 3200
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
}`,xv=`#define DISTANCE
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
}`,yv=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,_v=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,vv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bv=`uniform float scale;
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
}`,Mv=`uniform vec3 diffuse;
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
}`,Sv=`#include <common>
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
}`,wv=`uniform vec3 diffuse;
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
}`,Tv=`#define LAMBERT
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
}`,Av=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Ev=`#define MATCAP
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
}`,Rv=`#define MATCAP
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
}`,Cv=`#define NORMAL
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
}`,Iv=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Pv=`#define PHONG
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
}`,Lv=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Dv=`#define STANDARD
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
}`,Nv=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,Uv=`#define TOON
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
}`,Fv=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Ov=`uniform float size;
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
}`,Bv=`uniform vec3 diffuse;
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
}`,kv=`#include <common>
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
}`,zv=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Hv=`uniform float rotation;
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
}`,Vv=`uniform vec3 diffuse;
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
}`,$e={alphahash_fragment:h_,alphahash_pars_fragment:u_,alphamap_fragment:f_,alphamap_pars_fragment:d_,alphatest_fragment:p_,alphatest_pars_fragment:m_,aomap_fragment:g_,aomap_pars_fragment:x_,batching_pars_vertex:y_,batching_vertex:__,begin_vertex:v_,beginnormal_vertex:b_,bsdfs:M_,iridescence_fragment:S_,bumpmap_pars_fragment:w_,clipping_planes_fragment:T_,clipping_planes_pars_fragment:A_,clipping_planes_pars_vertex:E_,clipping_planes_vertex:R_,color_fragment:C_,color_pars_fragment:I_,color_pars_vertex:P_,color_vertex:L_,common:D_,cube_uv_reflection_fragment:N_,defaultnormal_vertex:U_,displacementmap_pars_vertex:F_,displacementmap_vertex:O_,emissivemap_fragment:B_,emissivemap_pars_fragment:k_,colorspace_fragment:z_,colorspace_pars_fragment:H_,envmap_fragment:V_,envmap_common_pars_fragment:G_,envmap_pars_fragment:W_,envmap_pars_vertex:X_,envmap_physical_pars_fragment:n1,envmap_vertex:q_,fog_vertex:Y_,fog_pars_vertex:Z_,fog_fragment:K_,fog_pars_fragment:J_,gradientmap_pars_fragment:$_,lightmap_pars_fragment:j_,lights_lambert_fragment:Q_,lights_lambert_pars_fragment:e1,lights_pars_begin:t1,lights_toon_fragment:i1,lights_toon_pars_fragment:s1,lights_phong_fragment:r1,lights_phong_pars_fragment:o1,lights_physical_fragment:a1,lights_physical_pars_fragment:c1,lights_fragment_begin:l1,lights_fragment_maps:h1,lights_fragment_end:u1,logdepthbuf_fragment:f1,logdepthbuf_pars_fragment:d1,logdepthbuf_pars_vertex:p1,logdepthbuf_vertex:m1,map_fragment:g1,map_pars_fragment:x1,map_particle_fragment:y1,map_particle_pars_fragment:_1,metalnessmap_fragment:v1,metalnessmap_pars_fragment:b1,morphinstance_vertex:M1,morphcolor_vertex:S1,morphnormal_vertex:w1,morphtarget_pars_vertex:T1,morphtarget_vertex:A1,normal_fragment_begin:E1,normal_fragment_maps:R1,normal_pars_fragment:C1,normal_pars_vertex:I1,normal_vertex:P1,normalmap_pars_fragment:L1,clearcoat_normal_fragment_begin:D1,clearcoat_normal_fragment_maps:N1,clearcoat_pars_fragment:U1,iridescence_pars_fragment:F1,opaque_fragment:O1,packing:B1,premultiplied_alpha_fragment:k1,project_vertex:z1,dithering_fragment:H1,dithering_pars_fragment:V1,roughnessmap_fragment:G1,roughnessmap_pars_fragment:W1,shadowmap_pars_fragment:X1,shadowmap_pars_vertex:q1,shadowmap_vertex:Y1,shadowmask_pars_fragment:Z1,skinbase_vertex:K1,skinning_pars_vertex:J1,skinning_vertex:$1,skinnormal_vertex:j1,specularmap_fragment:Q1,specularmap_pars_fragment:ev,tonemapping_fragment:tv,tonemapping_pars_fragment:nv,transmission_fragment:iv,transmission_pars_fragment:sv,uv_pars_fragment:rv,uv_pars_vertex:ov,uv_vertex:av,worldpos_vertex:cv,background_vert:lv,background_frag:hv,backgroundCube_vert:uv,backgroundCube_frag:fv,cube_vert:dv,cube_frag:pv,depth_vert:mv,depth_frag:gv,distanceRGBA_vert:xv,distanceRGBA_frag:yv,equirect_vert:_v,equirect_frag:vv,linedashed_vert:bv,linedashed_frag:Mv,meshbasic_vert:Sv,meshbasic_frag:wv,meshlambert_vert:Tv,meshlambert_frag:Av,meshmatcap_vert:Ev,meshmatcap_frag:Rv,meshnormal_vert:Cv,meshnormal_frag:Iv,meshphong_vert:Pv,meshphong_frag:Lv,meshphysical_vert:Dv,meshphysical_frag:Nv,meshtoon_vert:Uv,meshtoon_frag:Fv,points_vert:Ov,points_frag:Bv,shadow_vert:kv,shadow_frag:zv,sprite_vert:Hv,sprite_frag:Vv},ve={common:{diffuse:{value:new Ue(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ze}},envmap:{envMap:{value:null},envMapRotation:{value:new Ze},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ze},normalScale:{value:new Ye(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ue(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ue(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0},uvTransform:{value:new Ze}},sprite:{diffuse:{value:new Ue(16777215)},opacity:{value:1},center:{value:new Ye(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}}},gi={basic:{uniforms:ln([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.fog]),vertexShader:$e.meshbasic_vert,fragmentShader:$e.meshbasic_frag},lambert:{uniforms:ln([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new Ue(0)}}]),vertexShader:$e.meshlambert_vert,fragmentShader:$e.meshlambert_frag},phong:{uniforms:ln([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new Ue(0)},specular:{value:new Ue(1118481)},shininess:{value:30}}]),vertexShader:$e.meshphong_vert,fragmentShader:$e.meshphong_frag},standard:{uniforms:ln([ve.common,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.roughnessmap,ve.metalnessmap,ve.fog,ve.lights,{emissive:{value:new Ue(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag},toon:{uniforms:ln([ve.common,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.gradientmap,ve.fog,ve.lights,{emissive:{value:new Ue(0)}}]),vertexShader:$e.meshtoon_vert,fragmentShader:$e.meshtoon_frag},matcap:{uniforms:ln([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,{matcap:{value:null}}]),vertexShader:$e.meshmatcap_vert,fragmentShader:$e.meshmatcap_frag},points:{uniforms:ln([ve.points,ve.fog]),vertexShader:$e.points_vert,fragmentShader:$e.points_frag},dashed:{uniforms:ln([ve.common,ve.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$e.linedashed_vert,fragmentShader:$e.linedashed_frag},depth:{uniforms:ln([ve.common,ve.displacementmap]),vertexShader:$e.depth_vert,fragmentShader:$e.depth_frag},normal:{uniforms:ln([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,{opacity:{value:1}}]),vertexShader:$e.meshnormal_vert,fragmentShader:$e.meshnormal_frag},sprite:{uniforms:ln([ve.sprite,ve.fog]),vertexShader:$e.sprite_vert,fragmentShader:$e.sprite_frag},background:{uniforms:{uvTransform:{value:new Ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$e.background_vert,fragmentShader:$e.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ze}},vertexShader:$e.backgroundCube_vert,fragmentShader:$e.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$e.cube_vert,fragmentShader:$e.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$e.equirect_vert,fragmentShader:$e.equirect_frag},distanceRGBA:{uniforms:ln([ve.common,ve.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$e.distanceRGBA_vert,fragmentShader:$e.distanceRGBA_frag},shadow:{uniforms:ln([ve.lights,ve.fog,{color:{value:new Ue(0)},opacity:{value:1}}]),vertexShader:$e.shadow_vert,fragmentShader:$e.shadow_frag}};gi.physical={uniforms:ln([gi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ze},clearcoatNormalScale:{value:new Ye(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ze},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ze},sheen:{value:0},sheenColor:{value:new Ue(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ze},transmissionSamplerSize:{value:new Ye},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ze},attenuationDistance:{value:0},attenuationColor:{value:new Ue(0)},specularColor:{value:new Ue(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ze},anisotropyVector:{value:new Ye},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ze}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag};var ih={r:0,b:0,g:0},js=new Fn,Gv=new Ke;function Wv(n,e,t,i,s,r,o){let a=new Ue(0),c=r===!0?0:1,l,h,u=null,f=0,d=null;function m(v){let _=v.isScene===!0?v.background:null;return _&&_.isTexture&&(_=(v.backgroundBlurriness>0?t:e).get(_)),_}function x(v){let _=!1,M=m(v);M===null?p(a,c):M&&M.isColor&&(p(M,1),_=!0);let S=n.xr.getEnvironmentBlendMode();S==="additive"?i.buffers.color.setClear(0,0,0,1,o):S==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||_)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(v,_){let M=m(_);M&&(M.isCubeTexture||M.mapping===Ta)?(h===void 0&&(h=new je(new hi(1,1,1),new Zn({name:"BackgroundCubeMaterial",uniforms:$s(gi.backgroundCube.uniforms),vertexShader:gi.backgroundCube.vertexShader,fragmentShader:gi.backgroundCube.fragmentShader,side:nn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(S,A,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),js.copy(_.backgroundRotation),js.x*=-1,js.y*=-1,js.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(js.y*=-1,js.z*=-1),h.material.uniforms.envMap.value=M,h.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Gv.makeRotationFromEuler(js)),h.material.toneMapped=it.getTransfer(M.colorSpace)!==pt,(u!==M||f!==M.version||d!==n.toneMapping)&&(h.material.needsUpdate=!0,u=M,f=M.version,d=n.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new je(new Di(2,2),new Zn({name:"BackgroundMaterial",uniforms:$s(gi.background.uniforms),vertexShader:gi.background.vertexShader,fragmentShader:gi.background.fragmentShader,side:Yn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=it.getTransfer(M.colorSpace)!==pt,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||f!==M.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,u=M,f=M.version,d=n.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function p(v,_){v.getRGB(ih,gf(n)),i.buffers.color.setClear(ih.r,ih.g,ih.b,_,o)}function y(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,_=1){a.set(v),c=_,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,p(a,c)},render:x,addToRenderList:g,dispose:y}}function Xv(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,o=!1;function a(w,I,D,L,k){let F=!1,P=u(L,D,I);r!==P&&(r=P,l(r.object)),F=d(w,L,D,k),F&&m(w,L,D,k),k!==null&&e.update(k,n.ELEMENT_ARRAY_BUFFER),(F||o)&&(o=!1,_(w,I,D,L),k!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function c(){return n.createVertexArray()}function l(w){return n.bindVertexArray(w)}function h(w){return n.deleteVertexArray(w)}function u(w,I,D){let L=D.wireframe===!0,k=i[w.id];k===void 0&&(k={},i[w.id]=k);let F=k[I.id];F===void 0&&(F={},k[I.id]=F);let P=F[L];return P===void 0&&(P=f(c()),F[L]=P),P}function f(w){let I=[],D=[],L=[];for(let k=0;k<t;k++)I[k]=0,D[k]=0,L[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:D,attributeDivisors:L,object:w,attributes:{},index:null}}function d(w,I,D,L){let k=r.attributes,F=I.attributes,P=0,z=D.getAttributes();for(let O in z)if(z[O].location>=0){let te=k[O],ue=F[O];if(ue===void 0&&(O==="instanceMatrix"&&w.instanceMatrix&&(ue=w.instanceMatrix),O==="instanceColor"&&w.instanceColor&&(ue=w.instanceColor)),te===void 0||te.attribute!==ue||ue&&te.data!==ue.data)return!0;P++}return r.attributesNum!==P||r.index!==L}function m(w,I,D,L){let k={},F=I.attributes,P=0,z=D.getAttributes();for(let O in z)if(z[O].location>=0){let te=F[O];te===void 0&&(O==="instanceMatrix"&&w.instanceMatrix&&(te=w.instanceMatrix),O==="instanceColor"&&w.instanceColor&&(te=w.instanceColor));let ue={};ue.attribute=te,te&&te.data&&(ue.data=te.data),k[O]=ue,P++}r.attributes=k,r.attributesNum=P,r.index=L}function x(){let w=r.newAttributes;for(let I=0,D=w.length;I<D;I++)w[I]=0}function g(w){p(w,0)}function p(w,I){let D=r.newAttributes,L=r.enabledAttributes,k=r.attributeDivisors;D[w]=1,L[w]===0&&(n.enableVertexAttribArray(w),L[w]=1),k[w]!==I&&(n.vertexAttribDivisor(w,I),k[w]=I)}function y(){let w=r.newAttributes,I=r.enabledAttributes;for(let D=0,L=I.length;D<L;D++)I[D]!==w[D]&&(n.disableVertexAttribArray(D),I[D]=0)}function v(w,I,D,L,k,F,P){P===!0?n.vertexAttribIPointer(w,I,D,k,F):n.vertexAttribPointer(w,I,D,L,k,F)}function _(w,I,D,L){x();let k=L.attributes,F=D.getAttributes(),P=I.defaultAttributeValues;for(let z in F){let O=F[z];if(O.location>=0){let X=k[z];if(X===void 0&&(z==="instanceMatrix"&&w.instanceMatrix&&(X=w.instanceMatrix),z==="instanceColor"&&w.instanceColor&&(X=w.instanceColor)),X!==void 0){let te=X.normalized,ue=X.itemSize,pe=e.get(X);if(pe===void 0)continue;let we=pe.buffer,Ge=pe.type,He=pe.bytesPerElement,Q=Ge===n.INT||Ge===n.UNSIGNED_INT||X.gpuType===vl;if(X.isInterleavedBufferAttribute){let ee=X.data,he=ee.stride,Ee=X.offset;if(ee.isInstancedInterleavedBuffer){for(let fe=0;fe<O.locationSize;fe++)p(O.location+fe,ee.meshPerAttribute);w.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let fe=0;fe<O.locationSize;fe++)g(O.location+fe);n.bindBuffer(n.ARRAY_BUFFER,we);for(let fe=0;fe<O.locationSize;fe++)v(O.location+fe,ue/O.locationSize,Ge,te,he*He,(Ee+ue/O.locationSize*fe)*He,Q)}else{if(X.isInstancedBufferAttribute){for(let ee=0;ee<O.locationSize;ee++)p(O.location+ee,X.meshPerAttribute);w.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let ee=0;ee<O.locationSize;ee++)g(O.location+ee);n.bindBuffer(n.ARRAY_BUFFER,we);for(let ee=0;ee<O.locationSize;ee++)v(O.location+ee,ue/O.locationSize,Ge,te,ue*He,ue/O.locationSize*ee*He,Q)}}else if(P!==void 0){let te=P[z];if(te!==void 0)switch(te.length){case 2:n.vertexAttrib2fv(O.location,te);break;case 3:n.vertexAttrib3fv(O.location,te);break;case 4:n.vertexAttrib4fv(O.location,te);break;default:n.vertexAttrib1fv(O.location,te)}}}}y()}function M(){R();for(let w in i){let I=i[w];for(let D in I){let L=I[D];for(let k in L)h(L[k].object),delete L[k];delete I[D]}delete i[w]}}function S(w){if(i[w.id]===void 0)return;let I=i[w.id];for(let D in I){let L=I[D];for(let k in L)h(L[k].object),delete L[k];delete I[D]}delete i[w.id]}function A(w){for(let I in i){let D=i[I];if(D[w.id]===void 0)continue;let L=D[w.id];for(let k in L)h(L[k].object),delete L[k];delete D[w.id]}}function R(){b(),o=!0,r!==s&&(r=s,l(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:b,dispose:M,releaseStatesOfGeometry:S,releaseStatesOfProgram:A,initAttributes:x,enableAttribute:g,disableUnusedAttributes:y}}function qv(n,e,t){let i;function s(l){i=l}function r(l,h){n.drawArrays(i,l,h),t.update(h,i,1)}function o(l,h,u){u!==0&&(n.drawArraysInstanced(i,l,h,u),t.update(h,i,u))}function a(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,u);let d=0;for(let m=0;m<u;m++)d+=h[m];t.update(d,i,1)}function c(l,h,u,f){if(u===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<l.length;m++)o(l[m],h[m],f[m]);else{d.multiDrawArraysInstancedWEBGL(i,l,0,h,0,f,0,u);let m=0;for(let x=0;x<u;x++)m+=h[x]*f[x];t.update(m,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Yv(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let A=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(A){return!(A!==Pn&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){let R=A===oo&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==Jn&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==On&&!R)}function c(A){if(A==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),v=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),M=m>0,S=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:y,maxVaryings:v,maxFragmentUniforms:_,vertexTextures:M,maxSamples:S}}function Zv(n){let e=this,t=null,i=0,s=!1,r=!1,o=new ri,a=new Ze,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||i!==0||s;return s=f,i=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let m=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,p=n.get(u);if(!s||m===null||m.length===0||r&&!g)r?h(null):l();else{let y=r?0:i,v=y*4,_=p.clippingState||null;c.value=_,_=h(m,f,v,d);for(let M=0;M!==v;++M)_[M]=t[M];p.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,f,d,m){let x=u!==null?u.length:0,g=null;if(x!==0){if(g=c.value,m!==!0||g===null){let p=d+x*4,y=f.matrixWorldInverse;a.getNormalMatrix(y),(g===null||g.length<p)&&(g=new Float32Array(p));for(let v=0,_=d;v!==x;++v,_+=4)o.copy(u[v]).applyMatrix4(y,a),o.normal.toArray(g,_),g[_+3]=o.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}function Kv(n){let e=new WeakMap;function t(o,a){return a===xl?o.mapping=Zs:a===yl&&(o.mapping=Ks),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===xl||a===yl)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Kc(c.height);return l.fromEquirectangularTexture(n,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var uo=4,hg=[.125,.215,.35,.446,.526,.582],tr=20,vf=new Oi,ug=new Ue,bf=null,Mf=0,Sf=0,wf=!1,er=(1+Math.sqrt(5))/2,ho=1/er,fg=[new V(-er,ho,0),new V(er,ho,0),new V(-ho,0,er),new V(ho,0,er),new V(0,er,-ho),new V(0,er,ho),new V(-1,1,-1),new V(1,1,-1),new V(-1,1,1),new V(1,1,1)],Jv=new V,po=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100,r={}){let{size:o=256,position:a=Jv}=r;bf=this._renderer.getRenderTarget(),Mf=this._renderer.getActiveCubeFace(),Sf=this._renderer.getActiveMipmapLevel(),wf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,i,s,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=mg(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=pg(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(bf,Mf,Sf),this._renderer.xr.enabled=wf,e.scissorTest=!1,sh(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Zs||e.mapping===Ks?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),bf=this._renderer.getRenderTarget(),Mf=this._renderer.getActiveCubeFace(),Sf=this._renderer.getActiveMipmapLevel(),wf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Qt,minFilter:Qt,generateMipmaps:!1,type:oo,format:Pn,colorSpace:en,depthBuffer:!1},s=dg(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=dg(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=$v(r)),this._blurMaterial=jv(r,e,t)}return s}_compileMaterial(e){let t=new je(this._lodPlanes[0],e);this._renderer.compile(t,vf)}_sceneToCubeUV(e,t,i,s,r){let c=new Yt(90,1,t,i),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(ug),u.toneMapping=zi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let x=new Ht({name:"PMREM.Background",side:nn,depthWrite:!1,depthTest:!1}),g=new je(new hi,x),p=!1,y=e.background;y?y.isColor&&(x.color.copy(y),e.background=null,p=!0):(x.color.copy(ug),p=!0);for(let v=0;v<6;v++){let _=v%3;_===0?(c.up.set(0,l[v],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[v],r.y,r.z)):_===1?(c.up.set(0,0,l[v]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[v],r.z)):(c.up.set(0,l[v],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[v]));let M=this._cubeSize;sh(s,_*M,v>2?M:0,M,M),u.setRenderTarget(s),p&&u.render(g,c),u.render(e,c)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=d,u.autoClear=f,e.background=y}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===Zs||e.mapping===Ks;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=mg()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=pg());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new je(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;sh(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(o,vf)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=fg[(s-r-1)%fg.length];this._blur(e,r-1,r,o,a)}t.autoClear=i}_blur(e,t,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,s,"latitudinal",r),this._halfBlur(o,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new je(this._lodPlanes[s],l),f=l.uniforms,d=this._sizeLods[i]-1,m=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*tr-1),x=r/m,g=isFinite(r)?1+Math.floor(h*x):tr;g>tr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${tr}`);let p=[],y=0;for(let A=0;A<tr;++A){let R=A/x,b=Math.exp(-R*R/2);p.push(b),A===0?y+=b:A<g&&(y+=2*b)}for(let A=0;A<p.length;A++)p[A]=p[A]/y;f.envMap.value=e.texture,f.samples.value=g,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:v}=this;f.dTheta.value=m,f.mipInt.value=v-i;let _=this._sizeLods[s],M=3*_*(s>v-uo?s-v+uo:0),S=4*(this._cubeSize-_);sh(t,M,S,3*_,2*_),c.setRenderTarget(t),c.render(u,vf)}};function $v(n){let e=[],t=[],i=[],s=n,r=n-uo+1+hg.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let c=1/a;o>n-uo?c=hg[o-n+uo-1]:o===0&&(c=0),i.push(c);let l=1/(a-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,m=6,x=3,g=2,p=1,y=new Float32Array(x*m*d),v=new Float32Array(g*m*d),_=new Float32Array(p*m*d);for(let S=0;S<d;S++){let A=S%3*2/3-1,R=S>2?0:-1,b=[A,R,0,A+2/3,R,0,A+2/3,R+1,0,A,R,0,A+2/3,R+1,0,A,R+1,0];y.set(b,x*m*S),v.set(f,g*m*S);let w=[S,S,S,S,S,S];_.set(w,p*m*S)}let M=new Zt;M.setAttribute("position",new Lt(y,x)),M.setAttribute("uv",new Lt(v,g)),M.setAttribute("faceIndex",new Lt(_,p)),e.push(M),s>uo&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function dg(n,e,t){let i=new li(n,e,t);return i.texture.mapping=Ta,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function sh(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function jv(n,e,t){let i=new Float32Array(tr),s=new V(0,1,0);return new Zn({name:"SphericalGaussianBlur",defines:{n:tr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Nf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:ki,depthTest:!1,depthWrite:!1})}function pg(){return new Zn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Nf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:ki,depthTest:!1,depthWrite:!1})}function mg(){return new Zn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Nf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ki,depthTest:!1,depthWrite:!1})}function Nf(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Qv(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let c=a.mapping,l=c===xl||c===yl,h=c===Zs||c===Ks;if(l||h){let u=e.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new po(n)),u=l?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return l&&d&&d.height>0||h&&d&&s(d)?(t===null&&(t=new po(n)),u=l?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function eb(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Yr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function tb(n,e,t,i){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let m in f.attributes)e.remove(f.attributes[m]);f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(e.remove(d),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function c(u){let f=u.attributes;for(let d in f)e.update(f[d],n.ARRAY_BUFFER)}function l(u){let f=[],d=u.index,m=u.attributes.position,x=0;if(d!==null){let y=d.array;x=d.version;for(let v=0,_=y.length;v<_;v+=3){let M=y[v+0],S=y[v+1],A=y[v+2];f.push(M,S,S,A,A,M)}}else if(m!==void 0){let y=m.array;x=m.version;for(let v=0,_=y.length/3-1;v<_;v+=3){let M=v+0,S=v+1,A=v+2;f.push(M,S,S,A,A,M)}}else return;let g=new(mf(f)?sa:ia)(f,1);g.version=x;let p=r.get(u);p&&e.remove(p),r.set(u,g)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function nb(n,e,t){let i;function s(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,d){n.drawElements(i,d,r,f*o),t.update(d,i,1)}function l(f,d,m){m!==0&&(n.drawElementsInstanced(i,d,r,f*o,m),t.update(d,i,m))}function h(f,d,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,f,0,m);let g=0;for(let p=0;p<m;p++)g+=d[p];t.update(g,i,1)}function u(f,d,m,x){if(m===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<f.length;p++)l(f[p]/o,d[p],x[p]);else{g.multiDrawElementsInstancedWEBGL(i,d,0,r,f,0,x,0,m);let p=0;for(let y=0;y<m;y++)p+=d[y]*x[y];t.update(p,i,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function ib(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function sb(n,e,t){let i=new WeakMap,s=new ut;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=i.get(a);if(f===void 0||f.count!==u){let b=function(){A.dispose(),i.delete(a),a.removeEventListener("dispose",b)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],v=0;d===!0&&(v=1),m===!0&&(v=2),x===!0&&(v=3);let _=a.attributes.position.count*v,M=1;_>e.maxTextureSize&&(M=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let S=new Float32Array(_*M*4*u),A=new ta(S,_,M,u);A.type=On,A.needsUpdate=!0;let R=v*4;for(let w=0;w<u;w++){let I=g[w],D=p[w],L=y[w],k=_*M*4*w;for(let F=0;F<I.count;F++){let P=F*R;d===!0&&(s.fromBufferAttribute(I,F),S[k+P+0]=s.x,S[k+P+1]=s.y,S[k+P+2]=s.z,S[k+P+3]=0),m===!0&&(s.fromBufferAttribute(D,F),S[k+P+4]=s.x,S[k+P+5]=s.y,S[k+P+6]=s.z,S[k+P+7]=0),x===!0&&(s.fromBufferAttribute(L,F),S[k+P+8]=s.x,S[k+P+9]=s.y,S[k+P+10]=s.z,S[k+P+11]=L.itemSize===4?s.w:1)}}f={count:u,texture:A,size:new Ye(_,M)},i.set(a,f),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let d=0;for(let x=0;x<l.length;x++)d+=l[x];let m=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(n,"morphTargetBaseInfluence",m),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function rb(n,e,t,i){let s=new WeakMap;function r(c){let l=i.render.frame,h=c.geometry,u=e.get(c,h);if(s.get(u)!==l&&(e.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return u}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var Ng=new zt,gg=new da(1,1),Ug=new ta,Fg=new Yc,Og=new oa,xg=[],yg=[],_g=new Float32Array(16),vg=new Float32Array(9),bg=new Float32Array(4);function mo(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=xg[s];if(r===void 0&&(r=new Float32Array(s),xg[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function Vt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Gt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function ah(n,e){let t=yg[e];t===void 0&&(t=new Int32Array(e),yg[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function ob(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function ab(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;n.uniform2fv(this.addr,e),Gt(t,e)}}function cb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Vt(t,e))return;n.uniform3fv(this.addr,e),Gt(t,e)}}function lb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;n.uniform4fv(this.addr,e),Gt(t,e)}}function hb(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Vt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Gt(t,e)}else{if(Vt(t,i))return;bg.set(i),n.uniformMatrix2fv(this.addr,!1,bg),Gt(t,i)}}function ub(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Vt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Gt(t,e)}else{if(Vt(t,i))return;vg.set(i),n.uniformMatrix3fv(this.addr,!1,vg),Gt(t,i)}}function fb(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Vt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Gt(t,e)}else{if(Vt(t,i))return;_g.set(i),n.uniformMatrix4fv(this.addr,!1,_g),Gt(t,i)}}function db(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function pb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;n.uniform2iv(this.addr,e),Gt(t,e)}}function mb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Vt(t,e))return;n.uniform3iv(this.addr,e),Gt(t,e)}}function gb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;n.uniform4iv(this.addr,e),Gt(t,e)}}function xb(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function yb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;n.uniform2uiv(this.addr,e),Gt(t,e)}}function _b(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Vt(t,e))return;n.uniform3uiv(this.addr,e),Gt(t,e)}}function vb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;n.uniform4uiv(this.addr,e),Gt(t,e)}}function bb(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(gg.compareFunction=hf,r=gg):r=Ng,t.setTexture2D(e||r,s)}function Mb(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Fg,s)}function Sb(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||Og,s)}function wb(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Ug,s)}function Tb(n){switch(n){case 5126:return ob;case 35664:return ab;case 35665:return cb;case 35666:return lb;case 35674:return hb;case 35675:return ub;case 35676:return fb;case 5124:case 35670:return db;case 35667:case 35671:return pb;case 35668:case 35672:return mb;case 35669:case 35673:return gb;case 5125:return xb;case 36294:return yb;case 36295:return _b;case 36296:return vb;case 35678:case 36198:case 36298:case 36306:case 35682:return bb;case 35679:case 36299:case 36307:return Mb;case 35680:case 36300:case 36308:case 36293:return Sb;case 36289:case 36303:case 36311:case 36292:return wb}}function Ab(n,e){n.uniform1fv(this.addr,e)}function Eb(n,e){let t=mo(e,this.size,2);n.uniform2fv(this.addr,t)}function Rb(n,e){let t=mo(e,this.size,3);n.uniform3fv(this.addr,t)}function Cb(n,e){let t=mo(e,this.size,4);n.uniform4fv(this.addr,t)}function Ib(n,e){let t=mo(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Pb(n,e){let t=mo(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Lb(n,e){let t=mo(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Db(n,e){n.uniform1iv(this.addr,e)}function Nb(n,e){n.uniform2iv(this.addr,e)}function Ub(n,e){n.uniform3iv(this.addr,e)}function Fb(n,e){n.uniform4iv(this.addr,e)}function Ob(n,e){n.uniform1uiv(this.addr,e)}function Bb(n,e){n.uniform2uiv(this.addr,e)}function kb(n,e){n.uniform3uiv(this.addr,e)}function zb(n,e){n.uniform4uiv(this.addr,e)}function Hb(n,e,t){let i=this.cache,s=e.length,r=ah(t,s);Vt(i,r)||(n.uniform1iv(this.addr,r),Gt(i,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Ng,r[o])}function Vb(n,e,t){let i=this.cache,s=e.length,r=ah(t,s);Vt(i,r)||(n.uniform1iv(this.addr,r),Gt(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Fg,r[o])}function Gb(n,e,t){let i=this.cache,s=e.length,r=ah(t,s);Vt(i,r)||(n.uniform1iv(this.addr,r),Gt(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Og,r[o])}function Wb(n,e,t){let i=this.cache,s=e.length,r=ah(t,s);Vt(i,r)||(n.uniform1iv(this.addr,r),Gt(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Ug,r[o])}function Xb(n){switch(n){case 5126:return Ab;case 35664:return Eb;case 35665:return Rb;case 35666:return Cb;case 35674:return Ib;case 35675:return Pb;case 35676:return Lb;case 5124:case 35670:return Db;case 35667:case 35671:return Nb;case 35668:case 35672:return Ub;case 35669:case 35673:return Fb;case 5125:return Ob;case 36294:return Bb;case 36295:return kb;case 36296:return zb;case 35678:case 36198:case 36298:case 36306:case 35682:return Hb;case 35679:case 36299:case 36307:return Vb;case 35680:case 36300:case 36308:case 36293:return Gb;case 36289:case 36303:case 36311:case 36292:return Wb}}var Af=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Tb(t.type)}},Ef=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Xb(t.type)}},Rf=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},Tf=/(\w+)(\])?(\[|\.)?/g;function Mg(n,e){n.seq.push(e),n.map[e.id]=e}function qb(n,e,t){let i=n.name,s=i.length;for(Tf.lastIndex=0;;){let r=Tf.exec(i),o=Tf.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Mg(t,l===void 0?new Af(a,n,e):new Ef(a,n,e));break}else{let u=t.map[a];u===void 0&&(u=new Rf(a),Mg(t,u)),t=u}}}var fo=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);qb(r,o,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function Sg(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var Yb=37297,Zb=0;function Kb(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var wg=new Ze;function Jb(n){it._getMatrix(wg,it.workingColorSpace,n);let e=`mat3( ${wg.elements.map(t=>t.toFixed(4))} )`;switch(it.getTransfer(n)){case Qo:return[e,"LinearTransferOETF"];case pt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Tg(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Kb(n.getShaderSource(e),a)}else return r}function $b(n,e){let t=Jb(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function jb(n,e){let t;switch(e){case Fm:t="Linear";break;case Om:t="Reinhard";break;case Bm:t="Cineon";break;case km:t="ACESFilmic";break;case Hm:t="AgX";break;case Vm:t="Neutral";break;case zm:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var rh=new V;function Qb(){it.getLuminanceCoefficients(rh);let n=rh.x.toFixed(4),e=rh.y.toFixed(4),t=rh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function eM(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Pa).join(`
`)}function tM(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function nM(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Pa(n){return n!==""}function Ag(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Eg(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var iM=/^[ \t]*#include +<([\w\d./]+)>/gm;function Cf(n){return n.replace(iM,rM)}var sM=new Map;function rM(n,e){let t=$e[e];if(t===void 0){let i=sM.get(e);if(i!==void 0)t=$e[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Cf(t)}var oM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Rg(n){return n.replace(oM,aM)}function aM(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Cg(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function cM(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Ju?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===mm?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===mi&&(e="SHADOWMAP_TYPE_VSM"),e}function lM(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Zs:case Ks:e="ENVMAP_TYPE_CUBE";break;case Ta:e="ENVMAP_TYPE_CUBE_UV";break}return e}function hM(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Ks:e="ENVMAP_MODE_REFRACTION";break}return e}function uM(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case gl:e="ENVMAP_BLENDING_MULTIPLY";break;case Nm:e="ENVMAP_BLENDING_MIX";break;case Um:e="ENVMAP_BLENDING_ADD";break}return e}function fM(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function dM(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=cM(t),l=lM(t),h=hM(t),u=uM(t),f=fM(t),d=eM(t),m=tM(r),x=s.createProgram(),g,p,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Pa).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Pa).join(`
`),p.length>0&&(p+=`
`)):(g=[Cg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Pa).join(`
`),p=[Cg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==zi?"#define TONE_MAPPING":"",t.toneMapping!==zi?$e.tonemapping_pars_fragment:"",t.toneMapping!==zi?jb("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",$e.colorspace_pars_fragment,$b("linearToOutputTexel",t.outputColorSpace),Qb(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Pa).join(`
`)),o=Cf(o),o=Ag(o,t),o=Eg(o,t),a=Cf(a),a=Ag(a,t),a=Eg(a,t),o=Rg(o),a=Rg(a),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===ff?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ff?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=y+g+o,_=y+p+a,M=Sg(s,s.VERTEX_SHADER,v),S=Sg(s,s.FRAGMENT_SHADER,_);s.attachShader(x,M),s.attachShader(x,S),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function A(I){if(n.debug.checkShaderErrors){let D=s.getProgramInfoLog(x)||"",L=s.getShaderInfoLog(M)||"",k=s.getShaderInfoLog(S)||"",F=D.trim(),P=L.trim(),z=k.trim(),O=!0,X=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(O=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,M,S);else{let te=Tg(s,M,"vertex"),ue=Tg(s,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+F+`
`+te+`
`+ue)}else F!==""?console.warn("THREE.WebGLProgram: Program Info Log:",F):(P===""||z==="")&&(X=!1);X&&(I.diagnostics={runnable:O,programLog:F,vertexShader:{log:P,prefix:g},fragmentShader:{log:z,prefix:p}})}s.deleteShader(M),s.deleteShader(S),R=new fo(s,x),b=nM(s,x)}let R;this.getUniforms=function(){return R===void 0&&A(this),R};let b;this.getAttributes=function(){return b===void 0&&A(this),b};let w=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=s.getProgramParameter(x,Yb)),w},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Zb++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=M,this.fragmentShader=S,this}var pM=0,If=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Pf(e),t.set(e,i)),i}},Pf=class{constructor(e){this.id=pM++,this.code=e,this.usedTimes=0}};function mM(n,e,t,i,s,r,o){let a=new na,c=new If,l=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(b){return l.add(b),b===0?"uv":`uv${b}`}function g(b,w,I,D,L){let k=D.fog,F=L.geometry,P=b.isMeshStandardMaterial?D.environment:null,z=(b.isMeshStandardMaterial?t:e).get(b.envMap||P),O=z&&z.mapping===Ta?z.image.height:null,X=m[b.type];b.precision!==null&&(d=s.getMaxPrecision(b.precision),d!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",d,"instead."));let te=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,ue=te!==void 0?te.length:0,pe=0;F.morphAttributes.position!==void 0&&(pe=1),F.morphAttributes.normal!==void 0&&(pe=2),F.morphAttributes.color!==void 0&&(pe=3);let we,Ge,He,Q;if(X){let at=gi[X];we=at.vertexShader,Ge=at.fragmentShader}else we=b.vertexShader,Ge=b.fragmentShader,c.update(b),He=c.getVertexShaderID(b),Q=c.getFragmentShaderID(b);let ee=n.getRenderTarget(),he=n.state.buffers.depth.getReversed(),Ee=L.isInstancedMesh===!0,fe=L.isBatchedMesh===!0,Ie=!!b.map,tt=!!b.matcap,U=!!z,ot=!!b.aoMap,Ne=!!b.lightMap,Se=!!b.bumpMap,Te=!!b.normalMap,ft=!!b.displacementMap,Re=!!b.emissiveMap,ke=!!b.metalnessMap,_e=!!b.roughnessMap,Ve=b.anisotropy>0,C=b.clearcoat>0,T=b.dispersion>0,H=b.iridescence>0,J=b.sheen>0,ne=b.transmission>0,K=Ve&&!!b.anisotropyMap,Ae=C&&!!b.clearcoatMap,de=C&&!!b.clearcoatNormalMap,ge=C&&!!b.clearcoatRoughnessMap,ye=H&&!!b.iridescenceMap,ce=H&&!!b.iridescenceThicknessMap,xe=J&&!!b.sheenColorMap,Pe=J&&!!b.sheenRoughnessMap,q=!!b.specularMap,W=!!b.specularColorMap,le=!!b.specularIntensityMap,B=ne&&!!b.transmissionMap,oe=ne&&!!b.thicknessMap,ae=!!b.gradientMap,Me=!!b.alphaMap,re=b.alphaTest>0,se=!!b.alphaHash,Le=!!b.extensions,Xe=zi;b.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(Xe=n.toneMapping);let lt={shaderID:X,shaderType:b.type,shaderName:b.name,vertexShader:we,fragmentShader:Ge,defines:b.defines,customVertexShaderID:He,customFragmentShaderID:Q,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:d,batching:fe,batchingColor:fe&&L._colorsTexture!==null,instancing:Ee,instancingColor:Ee&&L.instanceColor!==null,instancingMorph:Ee&&L.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:ee===null?n.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:en,alphaToCoverage:!!b.alphaToCoverage,map:Ie,matcap:tt,envMap:U,envMapMode:U&&z.mapping,envMapCubeUVHeight:O,aoMap:ot,lightMap:Ne,bumpMap:Se,normalMap:Te,displacementMap:f&&ft,emissiveMap:Re,normalMapObjectSpace:Te&&b.normalMapType===Jm,normalMapTangentSpace:Te&&b.normalMapType===nh,metalnessMap:ke,roughnessMap:_e,anisotropy:Ve,anisotropyMap:K,clearcoat:C,clearcoatMap:Ae,clearcoatNormalMap:de,clearcoatRoughnessMap:ge,dispersion:T,iridescence:H,iridescenceMap:ye,iridescenceThicknessMap:ce,sheen:J,sheenColorMap:xe,sheenRoughnessMap:Pe,specularMap:q,specularColorMap:W,specularIntensityMap:le,transmission:ne,transmissionMap:B,thicknessMap:oe,gradientMap:ae,opaque:b.transparent===!1&&b.blending===Fs&&b.alphaToCoverage===!1,alphaMap:Me,alphaTest:re,alphaHash:se,combine:b.combine,mapUv:Ie&&x(b.map.channel),aoMapUv:ot&&x(b.aoMap.channel),lightMapUv:Ne&&x(b.lightMap.channel),bumpMapUv:Se&&x(b.bumpMap.channel),normalMapUv:Te&&x(b.normalMap.channel),displacementMapUv:ft&&x(b.displacementMap.channel),emissiveMapUv:Re&&x(b.emissiveMap.channel),metalnessMapUv:ke&&x(b.metalnessMap.channel),roughnessMapUv:_e&&x(b.roughnessMap.channel),anisotropyMapUv:K&&x(b.anisotropyMap.channel),clearcoatMapUv:Ae&&x(b.clearcoatMap.channel),clearcoatNormalMapUv:de&&x(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ge&&x(b.clearcoatRoughnessMap.channel),iridescenceMapUv:ye&&x(b.iridescenceMap.channel),iridescenceThicknessMapUv:ce&&x(b.iridescenceThicknessMap.channel),sheenColorMapUv:xe&&x(b.sheenColorMap.channel),sheenRoughnessMapUv:Pe&&x(b.sheenRoughnessMap.channel),specularMapUv:q&&x(b.specularMap.channel),specularColorMapUv:W&&x(b.specularColorMap.channel),specularIntensityMapUv:le&&x(b.specularIntensityMap.channel),transmissionMapUv:B&&x(b.transmissionMap.channel),thicknessMapUv:oe&&x(b.thicknessMap.channel),alphaMapUv:Me&&x(b.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(Te||Ve),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!F.attributes.uv&&(Ie||Me),fog:!!k,useFog:b.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:he,skinning:L.isSkinnedMesh===!0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:ue,morphTextureStride:pe,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&I.length>0,shadowMapType:n.shadowMap.type,toneMapping:Xe,decodeVideoTexture:Ie&&b.map.isVideoTexture===!0&&it.getTransfer(b.map.colorSpace)===pt,decodeVideoTextureEmissive:Re&&b.emissiveMap.isVideoTexture===!0&&it.getTransfer(b.emissiveMap.colorSpace)===pt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Mn,flipSided:b.side===nn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Le&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Le&&b.extensions.multiDraw===!0||fe)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return lt.vertexUv1s=l.has(1),lt.vertexUv2s=l.has(2),lt.vertexUv3s=l.has(3),l.clear(),lt}function p(b){let w=[];if(b.shaderID?w.push(b.shaderID):(w.push(b.customVertexShaderID),w.push(b.customFragmentShaderID)),b.defines!==void 0)for(let I in b.defines)w.push(I),w.push(b.defines[I]);return b.isRawShaderMaterial===!1&&(y(w,b),v(w,b),w.push(n.outputColorSpace)),w.push(b.customProgramCacheKey),w.join()}function y(b,w){b.push(w.precision),b.push(w.outputColorSpace),b.push(w.envMapMode),b.push(w.envMapCubeUVHeight),b.push(w.mapUv),b.push(w.alphaMapUv),b.push(w.lightMapUv),b.push(w.aoMapUv),b.push(w.bumpMapUv),b.push(w.normalMapUv),b.push(w.displacementMapUv),b.push(w.emissiveMapUv),b.push(w.metalnessMapUv),b.push(w.roughnessMapUv),b.push(w.anisotropyMapUv),b.push(w.clearcoatMapUv),b.push(w.clearcoatNormalMapUv),b.push(w.clearcoatRoughnessMapUv),b.push(w.iridescenceMapUv),b.push(w.iridescenceThicknessMapUv),b.push(w.sheenColorMapUv),b.push(w.sheenRoughnessMapUv),b.push(w.specularMapUv),b.push(w.specularColorMapUv),b.push(w.specularIntensityMapUv),b.push(w.transmissionMapUv),b.push(w.thicknessMapUv),b.push(w.combine),b.push(w.fogExp2),b.push(w.sizeAttenuation),b.push(w.morphTargetsCount),b.push(w.morphAttributeCount),b.push(w.numDirLights),b.push(w.numPointLights),b.push(w.numSpotLights),b.push(w.numSpotLightMaps),b.push(w.numHemiLights),b.push(w.numRectAreaLights),b.push(w.numDirLightShadows),b.push(w.numPointLightShadows),b.push(w.numSpotLightShadows),b.push(w.numSpotLightShadowsWithMaps),b.push(w.numLightProbes),b.push(w.shadowMapType),b.push(w.toneMapping),b.push(w.numClippingPlanes),b.push(w.numClipIntersection),b.push(w.depthPacking)}function v(b,w){a.disableAll(),w.supportsVertexTextures&&a.enable(0),w.instancing&&a.enable(1),w.instancingColor&&a.enable(2),w.instancingMorph&&a.enable(3),w.matcap&&a.enable(4),w.envMap&&a.enable(5),w.normalMapObjectSpace&&a.enable(6),w.normalMapTangentSpace&&a.enable(7),w.clearcoat&&a.enable(8),w.iridescence&&a.enable(9),w.alphaTest&&a.enable(10),w.vertexColors&&a.enable(11),w.vertexAlphas&&a.enable(12),w.vertexUv1s&&a.enable(13),w.vertexUv2s&&a.enable(14),w.vertexUv3s&&a.enable(15),w.vertexTangents&&a.enable(16),w.anisotropy&&a.enable(17),w.alphaHash&&a.enable(18),w.batching&&a.enable(19),w.dispersion&&a.enable(20),w.batchingColor&&a.enable(21),w.gradientMap&&a.enable(22),b.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),b.push(a.mask)}function _(b){let w=m[b.type],I;if(w){let D=gi[w];I=ag.clone(D.uniforms)}else I=b.uniforms;return I}function M(b,w){let I;for(let D=0,L=h.length;D<L;D++){let k=h[D];if(k.cacheKey===w){I=k,++I.usedTimes;break}}return I===void 0&&(I=new dM(n,w,b,r),h.push(I)),I}function S(b){if(--b.usedTimes===0){let w=h.indexOf(b);h[w]=h[h.length-1],h.pop(),b.destroy()}}function A(b){c.remove(b)}function R(){c.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:_,acquireProgram:M,releaseProgram:S,releaseShaderCache:A,programs:h,dispose:R}}function gM(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function xM(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Ig(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Pg(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(u,f,d,m,x,g){let p=n[e];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:m,renderOrder:u.renderOrder,z:x,group:g},n[e]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=x,p.group=g),e++,p}function a(u,f,d,m,x,g){let p=o(u,f,d,m,x,g);d.transmission>0?i.push(p):d.transparent===!0?s.push(p):t.push(p)}function c(u,f,d,m,x,g){let p=o(u,f,d,m,x,g);d.transmission>0?i.unshift(p):d.transparent===!0?s.unshift(p):t.unshift(p)}function l(u,f){t.length>1&&t.sort(u||xM),i.length>1&&i.sort(f||Ig),s.length>1&&s.sort(f||Ig)}function h(){for(let u=e,f=n.length;u<f;u++){let d=n[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function yM(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new Pg,n.set(i,[o])):s>=r.length?(o=new Pg,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function _M(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new V,color:new Ue};break;case"SpotLight":t={position:new V,direction:new V,color:new Ue,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new V,color:new Ue,distance:0,decay:0};break;case"HemisphereLight":t={direction:new V,skyColor:new Ue,groundColor:new Ue};break;case"RectAreaLight":t={color:new Ue,position:new V,halfWidth:new V,halfHeight:new V};break}return n[e.id]=t,t}}}function vM(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ye};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ye};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ye,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var bM=0;function MM(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function SM(n){let e=new _M,t=vM(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new V);let s=new V,r=new Ke,o=new Ke;function a(l){let h=0,u=0,f=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let d=0,m=0,x=0,g=0,p=0,y=0,v=0,_=0,M=0,S=0,A=0;l.sort(MM);for(let b=0,w=l.length;b<w;b++){let I=l[b],D=I.color,L=I.intensity,k=I.distance,F=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)h+=D.r*L,u+=D.g*L,f+=D.b*L;else if(I.isLightProbe){for(let P=0;P<9;P++)i.probe[P].addScaledVector(I.sh.coefficients[P],L);A++}else if(I.isDirectionalLight){let P=e.get(I);if(P.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let z=I.shadow,O=t.get(I);O.shadowIntensity=z.intensity,O.shadowBias=z.bias,O.shadowNormalBias=z.normalBias,O.shadowRadius=z.radius,O.shadowMapSize=z.mapSize,i.directionalShadow[d]=O,i.directionalShadowMap[d]=F,i.directionalShadowMatrix[d]=I.shadow.matrix,y++}i.directional[d]=P,d++}else if(I.isSpotLight){let P=e.get(I);P.position.setFromMatrixPosition(I.matrixWorld),P.color.copy(D).multiplyScalar(L),P.distance=k,P.coneCos=Math.cos(I.angle),P.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),P.decay=I.decay,i.spot[x]=P;let z=I.shadow;if(I.map&&(i.spotLightMap[M]=I.map,M++,z.updateMatrices(I),I.castShadow&&S++),i.spotLightMatrix[x]=z.matrix,I.castShadow){let O=t.get(I);O.shadowIntensity=z.intensity,O.shadowBias=z.bias,O.shadowNormalBias=z.normalBias,O.shadowRadius=z.radius,O.shadowMapSize=z.mapSize,i.spotShadow[x]=O,i.spotShadowMap[x]=F,_++}x++}else if(I.isRectAreaLight){let P=e.get(I);P.color.copy(D).multiplyScalar(L),P.halfWidth.set(I.width*.5,0,0),P.halfHeight.set(0,I.height*.5,0),i.rectArea[g]=P,g++}else if(I.isPointLight){let P=e.get(I);if(P.color.copy(I.color).multiplyScalar(I.intensity),P.distance=I.distance,P.decay=I.decay,I.castShadow){let z=I.shadow,O=t.get(I);O.shadowIntensity=z.intensity,O.shadowBias=z.bias,O.shadowNormalBias=z.normalBias,O.shadowRadius=z.radius,O.shadowMapSize=z.mapSize,O.shadowCameraNear=z.camera.near,O.shadowCameraFar=z.camera.far,i.pointShadow[m]=O,i.pointShadowMap[m]=F,i.pointShadowMatrix[m]=I.shadow.matrix,v++}i.point[m]=P,m++}else if(I.isHemisphereLight){let P=e.get(I);P.skyColor.copy(I.color).multiplyScalar(L),P.groundColor.copy(I.groundColor).multiplyScalar(L),i.hemi[p]=P,p++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ve.LTC_FLOAT_1,i.rectAreaLTC2=ve.LTC_FLOAT_2):(i.rectAreaLTC1=ve.LTC_HALF_1,i.rectAreaLTC2=ve.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;let R=i.hash;(R.directionalLength!==d||R.pointLength!==m||R.spotLength!==x||R.rectAreaLength!==g||R.hemiLength!==p||R.numDirectionalShadows!==y||R.numPointShadows!==v||R.numSpotShadows!==_||R.numSpotMaps!==M||R.numLightProbes!==A)&&(i.directional.length=d,i.spot.length=x,i.rectArea.length=g,i.point.length=m,i.hemi.length=p,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.pointShadow.length=v,i.pointShadowMap.length=v,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=y,i.pointShadowMatrix.length=v,i.spotLightMatrix.length=_+M-S,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=S,i.numLightProbes=A,R.directionalLength=d,R.pointLength=m,R.spotLength=x,R.rectAreaLength=g,R.hemiLength=p,R.numDirectionalShadows=y,R.numPointShadows=v,R.numSpotShadows=_,R.numSpotMaps=M,R.numLightProbes=A,i.version=bM++)}function c(l,h){let u=0,f=0,d=0,m=0,x=0,g=h.matrixWorldInverse;for(let p=0,y=l.length;p<y;p++){let v=l[p];if(v.isDirectionalLight){let _=i.directional[u];_.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),u++}else if(v.isSpotLight){let _=i.spot[d];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(g),_.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),d++}else if(v.isRectAreaLight){let _=i.rectArea[m];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(g),o.identity(),r.copy(v.matrixWorld),r.premultiply(g),o.extractRotation(r),_.halfWidth.set(v.width*.5,0,0),_.halfHeight.set(0,v.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),m++}else if(v.isPointLight){let _=i.point[f];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(g),f++}else if(v.isHemisphereLight){let _=i.hemi[x];_.direction.setFromMatrixPosition(v.matrixWorld),_.direction.transformDirection(g),x++}}}return{setup:a,setupView:c,state:i}}function Lg(n){let e=new SM(n),t=[],i=[];function s(h){l.camera=h,t.length=0,i.length=0}function r(h){t.push(h)}function o(h){i.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function wM(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Lg(n),e.set(s,[a])):r>=o.length?(a=new Lg(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var TM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,AM=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function EM(n,e,t){let i=new Qr,s=new Ye,r=new Ye,o=new ut,a=new Qc({depthPacking:Km}),c=new el,l={},h=t.maxTextureSize,u={[Yn]:nn,[nn]:Yn,[Mn]:Mn},f=new Zn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ye},radius:{value:4}},vertexShader:TM,fragmentShader:AM}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let m=new Zt;m.setAttribute("position",new Lt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new je(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ju;let p=this.type;this.render=function(S,A,R){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;let b=n.getRenderTarget(),w=n.getActiveCubeFace(),I=n.getActiveMipmapLevel(),D=n.state;D.setBlending(ki),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let L=p!==mi&&this.type===mi,k=p===mi&&this.type!==mi;for(let F=0,P=S.length;F<P;F++){let z=S[F],O=z.shadow;if(O===void 0){console.warn("THREE.WebGLShadowMap:",z,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);let X=O.getFrameExtents();if(s.multiply(X),r.copy(O.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/X.x),s.x=r.x*X.x,O.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/X.y),s.y=r.y*X.y,O.mapSize.y=r.y)),O.map===null||L===!0||k===!0){let ue=this.type!==mi?{minFilter:jt,magFilter:jt}:{};O.map!==null&&O.map.dispose(),O.map=new li(s.x,s.y,ue),O.map.texture.name=z.name+".shadowMap",O.camera.updateProjectionMatrix()}n.setRenderTarget(O.map),n.clear();let te=O.getViewportCount();for(let ue=0;ue<te;ue++){let pe=O.getViewport(ue);o.set(r.x*pe.x,r.y*pe.y,r.x*pe.z,r.y*pe.w),D.viewport(o),O.updateMatrices(z,ue),i=O.getFrustum(),_(A,R,O.camera,z,this.type)}O.isPointLightShadow!==!0&&this.type===mi&&y(O,R),O.needsUpdate=!1}p=this.type,g.needsUpdate=!1,n.setRenderTarget(b,w,I)};function y(S,A){let R=e.update(x);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new li(s.x,s.y)),f.uniforms.shadow_pass.value=S.map.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,n.setRenderTarget(S.mapPass),n.clear(),n.renderBufferDirect(A,null,R,f,x,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,n.setRenderTarget(S.map),n.clear(),n.renderBufferDirect(A,null,R,d,x,null)}function v(S,A,R,b){let w=null,I=R.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(I!==void 0)w=I;else if(w=R.isPointLight===!0?c:a,n.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){let D=w.uuid,L=A.uuid,k=l[D];k===void 0&&(k={},l[D]=k);let F=k[L];F===void 0&&(F=w.clone(),k[L]=F,A.addEventListener("dispose",M)),w=F}if(w.visible=A.visible,w.wireframe=A.wireframe,b===mi?w.side=A.shadowSide!==null?A.shadowSide:A.side:w.side=A.shadowSide!==null?A.shadowSide:u[A.side],w.alphaMap=A.alphaMap,w.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,w.map=A.map,w.clipShadows=A.clipShadows,w.clippingPlanes=A.clippingPlanes,w.clipIntersection=A.clipIntersection,w.displacementMap=A.displacementMap,w.displacementScale=A.displacementScale,w.displacementBias=A.displacementBias,w.wireframeLinewidth=A.wireframeLinewidth,w.linewidth=A.linewidth,R.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let D=n.properties.get(w);D.light=R}return w}function _(S,A,R,b,w){if(S.visible===!1)return;if(S.layers.test(A.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&w===mi)&&(!S.frustumCulled||i.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,S.matrixWorld);let L=e.update(S),k=S.material;if(Array.isArray(k)){let F=L.groups;for(let P=0,z=F.length;P<z;P++){let O=F[P],X=k[O.materialIndex];if(X&&X.visible){let te=v(S,X,b,w);S.onBeforeShadow(n,S,A,R,L,te,O),n.renderBufferDirect(R,null,L,te,S,O),S.onAfterShadow(n,S,A,R,L,te,O)}}}else if(k.visible){let F=v(S,k,b,w);S.onBeforeShadow(n,S,A,R,L,F,null),n.renderBufferDirect(R,null,L,F,S,null),S.onAfterShadow(n,S,A,R,L,F,null)}}let D=S.children;for(let L=0,k=D.length;L<k;L++)_(D[L],A,R,b,w)}function M(S){S.target.removeEventListener("dispose",M);for(let R in l){let b=l[R],w=S.target.uuid;w in b&&(b[w].dispose(),delete b[w])}}}var RM={[ll]:hl,[ul]:pl,[fl]:ml,[Os]:dl,[hl]:ll,[pl]:ul,[ml]:fl,[dl]:Os};function CM(n,e){function t(){let B=!1,oe=new ut,ae=null,Me=new ut(0,0,0,0);return{setMask:function(re){ae!==re&&!B&&(n.colorMask(re,re,re,re),ae=re)},setLocked:function(re){B=re},setClear:function(re,se,Le,Xe,lt){lt===!0&&(re*=Xe,se*=Xe,Le*=Xe),oe.set(re,se,Le,Xe),Me.equals(oe)===!1&&(n.clearColor(re,se,Le,Xe),Me.copy(oe))},reset:function(){B=!1,ae=null,Me.set(-1,0,0,0)}}}function i(){let B=!1,oe=!1,ae=null,Me=null,re=null;return{setReversed:function(se){if(oe!==se){let Le=e.get("EXT_clip_control");se?Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.ZERO_TO_ONE_EXT):Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.NEGATIVE_ONE_TO_ONE_EXT),oe=se;let Xe=re;re=null,this.setClear(Xe)}},getReversed:function(){return oe},setTest:function(se){se?ee(n.DEPTH_TEST):he(n.DEPTH_TEST)},setMask:function(se){ae!==se&&!B&&(n.depthMask(se),ae=se)},setFunc:function(se){if(oe&&(se=RM[se]),Me!==se){switch(se){case ll:n.depthFunc(n.NEVER);break;case hl:n.depthFunc(n.ALWAYS);break;case ul:n.depthFunc(n.LESS);break;case Os:n.depthFunc(n.LEQUAL);break;case fl:n.depthFunc(n.EQUAL);break;case dl:n.depthFunc(n.GEQUAL);break;case pl:n.depthFunc(n.GREATER);break;case ml:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Me=se}},setLocked:function(se){B=se},setClear:function(se){re!==se&&(oe&&(se=1-se),n.clearDepth(se),re=se)},reset:function(){B=!1,ae=null,Me=null,re=null,oe=!1}}}function s(){let B=!1,oe=null,ae=null,Me=null,re=null,se=null,Le=null,Xe=null,lt=null;return{setTest:function(at){B||(at?ee(n.STENCIL_TEST):he(n.STENCIL_TEST))},setMask:function(at){oe!==at&&!B&&(n.stencilMask(at),oe=at)},setFunc:function(at,wn,yn){(ae!==at||Me!==wn||re!==yn)&&(n.stencilFunc(at,wn,yn),ae=at,Me=wn,re=yn)},setOp:function(at,wn,yn){(se!==at||Le!==wn||Xe!==yn)&&(n.stencilOp(at,wn,yn),se=at,Le=wn,Xe=yn)},setLocked:function(at){B=at},setClear:function(at){lt!==at&&(n.clearStencil(at),lt=at)},reset:function(){B=!1,oe=null,ae=null,Me=null,re=null,se=null,Le=null,Xe=null,lt=null}}}let r=new t,o=new i,a=new s,c=new WeakMap,l=new WeakMap,h={},u={},f=new WeakMap,d=[],m=null,x=!1,g=null,p=null,y=null,v=null,_=null,M=null,S=null,A=new Ue(0,0,0),R=0,b=!1,w=null,I=null,D=null,L=null,k=null,F=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),P=!1,z=0,O=n.getParameter(n.VERSION);O.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(O)[1]),P=z>=1):O.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),P=z>=2);let X=null,te={},ue=n.getParameter(n.SCISSOR_BOX),pe=n.getParameter(n.VIEWPORT),we=new ut().fromArray(ue),Ge=new ut().fromArray(pe);function He(B,oe,ae,Me){let re=new Uint8Array(4),se=n.createTexture();n.bindTexture(B,se),n.texParameteri(B,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(B,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Le=0;Le<ae;Le++)B===n.TEXTURE_3D||B===n.TEXTURE_2D_ARRAY?n.texImage3D(oe,0,n.RGBA,1,1,Me,0,n.RGBA,n.UNSIGNED_BYTE,re):n.texImage2D(oe+Le,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,re);return se}let Q={};Q[n.TEXTURE_2D]=He(n.TEXTURE_2D,n.TEXTURE_2D,1),Q[n.TEXTURE_CUBE_MAP]=He(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Q[n.TEXTURE_2D_ARRAY]=He(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Q[n.TEXTURE_3D]=He(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ee(n.DEPTH_TEST),o.setFunc(Os),Se(!1),Te(Ku),ee(n.CULL_FACE),ot(ki);function ee(B){h[B]!==!0&&(n.enable(B),h[B]=!0)}function he(B){h[B]!==!1&&(n.disable(B),h[B]=!1)}function Ee(B,oe){return u[B]!==oe?(n.bindFramebuffer(B,oe),u[B]=oe,B===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=oe),B===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=oe),!0):!1}function fe(B,oe){let ae=d,Me=!1;if(B){ae=f.get(oe),ae===void 0&&(ae=[],f.set(oe,ae));let re=B.textures;if(ae.length!==re.length||ae[0]!==n.COLOR_ATTACHMENT0){for(let se=0,Le=re.length;se<Le;se++)ae[se]=n.COLOR_ATTACHMENT0+se;ae.length=re.length,Me=!0}}else ae[0]!==n.BACK&&(ae[0]=n.BACK,Me=!0);Me&&n.drawBuffers(ae)}function Ie(B){return m!==B?(n.useProgram(B),m=B,!0):!1}let tt={[rs]:n.FUNC_ADD,[xm]:n.FUNC_SUBTRACT,[ym]:n.FUNC_REVERSE_SUBTRACT};tt[_m]=n.MIN,tt[vm]=n.MAX;let U={[bm]:n.ZERO,[Mm]:n.ONE,[Sm]:n.SRC_COLOR,[Vc]:n.SRC_ALPHA,[Cm]:n.SRC_ALPHA_SATURATE,[Em]:n.DST_COLOR,[Tm]:n.DST_ALPHA,[wm]:n.ONE_MINUS_SRC_COLOR,[Gc]:n.ONE_MINUS_SRC_ALPHA,[Rm]:n.ONE_MINUS_DST_COLOR,[Am]:n.ONE_MINUS_DST_ALPHA,[Im]:n.CONSTANT_COLOR,[Pm]:n.ONE_MINUS_CONSTANT_COLOR,[Lm]:n.CONSTANT_ALPHA,[Dm]:n.ONE_MINUS_CONSTANT_ALPHA};function ot(B,oe,ae,Me,re,se,Le,Xe,lt,at){if(B===ki){x===!0&&(he(n.BLEND),x=!1);return}if(x===!1&&(ee(n.BLEND),x=!0),B!==gm){if(B!==g||at!==b){if((p!==rs||_!==rs)&&(n.blendEquation(n.FUNC_ADD),p=rs,_=rs),at)switch(B){case Fs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case $u:n.blendFunc(n.ONE,n.ONE);break;case ju:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Qu:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}else switch(B){case Fs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case $u:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case ju:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Qu:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}y=null,v=null,M=null,S=null,A.set(0,0,0),R=0,g=B,b=at}return}re=re||oe,se=se||ae,Le=Le||Me,(oe!==p||re!==_)&&(n.blendEquationSeparate(tt[oe],tt[re]),p=oe,_=re),(ae!==y||Me!==v||se!==M||Le!==S)&&(n.blendFuncSeparate(U[ae],U[Me],U[se],U[Le]),y=ae,v=Me,M=se,S=Le),(Xe.equals(A)===!1||lt!==R)&&(n.blendColor(Xe.r,Xe.g,Xe.b,lt),A.copy(Xe),R=lt),g=B,b=!1}function Ne(B,oe){B.side===Mn?he(n.CULL_FACE):ee(n.CULL_FACE);let ae=B.side===nn;oe&&(ae=!ae),Se(ae),B.blending===Fs&&B.transparent===!1?ot(ki):ot(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),o.setFunc(B.depthFunc),o.setTest(B.depthTest),o.setMask(B.depthWrite),r.setMask(B.colorWrite);let Me=B.stencilWrite;a.setTest(Me),Me&&(a.setMask(B.stencilWriteMask),a.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),a.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),Re(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?ee(n.SAMPLE_ALPHA_TO_COVERAGE):he(n.SAMPLE_ALPHA_TO_COVERAGE)}function Se(B){w!==B&&(B?n.frontFace(n.CW):n.frontFace(n.CCW),w=B)}function Te(B){B!==dm?(ee(n.CULL_FACE),B!==I&&(B===Ku?n.cullFace(n.BACK):B===pm?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):he(n.CULL_FACE),I=B}function ft(B){B!==D&&(P&&n.lineWidth(B),D=B)}function Re(B,oe,ae){B?(ee(n.POLYGON_OFFSET_FILL),(L!==oe||k!==ae)&&(n.polygonOffset(oe,ae),L=oe,k=ae)):he(n.POLYGON_OFFSET_FILL)}function ke(B){B?ee(n.SCISSOR_TEST):he(n.SCISSOR_TEST)}function _e(B){B===void 0&&(B=n.TEXTURE0+F-1),X!==B&&(n.activeTexture(B),X=B)}function Ve(B,oe,ae){ae===void 0&&(X===null?ae=n.TEXTURE0+F-1:ae=X);let Me=te[ae];Me===void 0&&(Me={type:void 0,texture:void 0},te[ae]=Me),(Me.type!==B||Me.texture!==oe)&&(X!==ae&&(n.activeTexture(ae),X=ae),n.bindTexture(B,oe||Q[B]),Me.type=B,Me.texture=oe)}function C(){let B=te[X];B!==void 0&&B.type!==void 0&&(n.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function T(){try{n.compressedTexImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function H(){try{n.compressedTexImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function J(){try{n.texSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ne(){try{n.texSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function K(){try{n.compressedTexSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Ae(){try{n.compressedTexSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function de(){try{n.texStorage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ge(){try{n.texStorage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ye(){try{n.texImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ce(){try{n.texImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function xe(B){we.equals(B)===!1&&(n.scissor(B.x,B.y,B.z,B.w),we.copy(B))}function Pe(B){Ge.equals(B)===!1&&(n.viewport(B.x,B.y,B.z,B.w),Ge.copy(B))}function q(B,oe){let ae=l.get(oe);ae===void 0&&(ae=new WeakMap,l.set(oe,ae));let Me=ae.get(B);Me===void 0&&(Me=n.getUniformBlockIndex(oe,B.name),ae.set(B,Me))}function W(B,oe){let Me=l.get(oe).get(B);c.get(oe)!==Me&&(n.uniformBlockBinding(oe,Me,B.__bindingPointIndex),c.set(oe,Me))}function le(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},X=null,te={},u={},f=new WeakMap,d=[],m=null,x=!1,g=null,p=null,y=null,v=null,_=null,M=null,S=null,A=new Ue(0,0,0),R=0,b=!1,w=null,I=null,D=null,L=null,k=null,we.set(0,0,n.canvas.width,n.canvas.height),Ge.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ee,disable:he,bindFramebuffer:Ee,drawBuffers:fe,useProgram:Ie,setBlending:ot,setMaterial:Ne,setFlipSided:Se,setCullFace:Te,setLineWidth:ft,setPolygonOffset:Re,setScissorTest:ke,activeTexture:_e,bindTexture:Ve,unbindTexture:C,compressedTexImage2D:T,compressedTexImage3D:H,texImage2D:ye,texImage3D:ce,updateUBOMapping:q,uniformBlockBinding:W,texStorage2D:de,texStorage3D:ge,texSubImage2D:J,texSubImage3D:ne,compressedTexSubImage2D:K,compressedTexSubImage3D:Ae,scissor:xe,viewport:Pe,reset:le}}function IM(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ye,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(C,T){return d?new OffscreenCanvas(C,T):qr("canvas")}function x(C,T,H){let J=1,ne=Ve(C);if((ne.width>H||ne.height>H)&&(J=H/Math.max(ne.width,ne.height)),J<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let K=Math.floor(J*ne.width),Ae=Math.floor(J*ne.height);u===void 0&&(u=m(K,Ae));let de=T?m(K,Ae):u;return de.width=K,de.height=Ae,de.getContext("2d").drawImage(C,0,0,K,Ae),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ne.width+"x"+ne.height+") to ("+K+"x"+Ae+")."),de}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ne.width+"x"+ne.height+")."),C;return C}function g(C){return C.generateMipmaps}function p(C){n.generateMipmap(C)}function y(C){return C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?n.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function v(C,T,H,J,ne=!1){if(C!==null){if(n[C]!==void 0)return n[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let K=T;if(T===n.RED&&(H===n.FLOAT&&(K=n.R32F),H===n.HALF_FLOAT&&(K=n.R16F),H===n.UNSIGNED_BYTE&&(K=n.R8)),T===n.RED_INTEGER&&(H===n.UNSIGNED_BYTE&&(K=n.R8UI),H===n.UNSIGNED_SHORT&&(K=n.R16UI),H===n.UNSIGNED_INT&&(K=n.R32UI),H===n.BYTE&&(K=n.R8I),H===n.SHORT&&(K=n.R16I),H===n.INT&&(K=n.R32I)),T===n.RG&&(H===n.FLOAT&&(K=n.RG32F),H===n.HALF_FLOAT&&(K=n.RG16F),H===n.UNSIGNED_BYTE&&(K=n.RG8)),T===n.RG_INTEGER&&(H===n.UNSIGNED_BYTE&&(K=n.RG8UI),H===n.UNSIGNED_SHORT&&(K=n.RG16UI),H===n.UNSIGNED_INT&&(K=n.RG32UI),H===n.BYTE&&(K=n.RG8I),H===n.SHORT&&(K=n.RG16I),H===n.INT&&(K=n.RG32I)),T===n.RGB_INTEGER&&(H===n.UNSIGNED_BYTE&&(K=n.RGB8UI),H===n.UNSIGNED_SHORT&&(K=n.RGB16UI),H===n.UNSIGNED_INT&&(K=n.RGB32UI),H===n.BYTE&&(K=n.RGB8I),H===n.SHORT&&(K=n.RGB16I),H===n.INT&&(K=n.RGB32I)),T===n.RGBA_INTEGER&&(H===n.UNSIGNED_BYTE&&(K=n.RGBA8UI),H===n.UNSIGNED_SHORT&&(K=n.RGBA16UI),H===n.UNSIGNED_INT&&(K=n.RGBA32UI),H===n.BYTE&&(K=n.RGBA8I),H===n.SHORT&&(K=n.RGBA16I),H===n.INT&&(K=n.RGBA32I)),T===n.RGB&&(H===n.UNSIGNED_INT_5_9_9_9_REV&&(K=n.RGB9_E5),H===n.UNSIGNED_INT_10F_11F_11F_REV&&(K=n.R11F_G11F_B10F)),T===n.RGBA){let Ae=ne?Qo:it.getTransfer(J);H===n.FLOAT&&(K=n.RGBA32F),H===n.HALF_FLOAT&&(K=n.RGBA16F),H===n.UNSIGNED_BYTE&&(K=Ae===pt?n.SRGB8_ALPHA8:n.RGBA8),H===n.UNSIGNED_SHORT_4_4_4_4&&(K=n.RGBA4),H===n.UNSIGNED_SHORT_5_5_5_1&&(K=n.RGB5_A1)}return(K===n.R16F||K===n.R32F||K===n.RG16F||K===n.RG32F||K===n.RGBA16F||K===n.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function _(C,T){let H;return C?T===null||T===ls||T===ao?H=n.DEPTH24_STENCIL8:T===On?H=n.DEPTH32F_STENCIL8:T===ro&&(H=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===ls||T===ao?H=n.DEPTH_COMPONENT24:T===On?H=n.DEPTH_COMPONENT32F:T===ro&&(H=n.DEPTH_COMPONENT16),H}function M(C,T){return g(C)===!0||C.isFramebufferTexture&&C.minFilter!==jt&&C.minFilter!==Qt?Math.log2(Math.max(T.width,T.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?T.mipmaps.length:1}function S(C){let T=C.target;T.removeEventListener("dispose",S),R(T),T.isVideoTexture&&h.delete(T)}function A(C){let T=C.target;T.removeEventListener("dispose",A),w(T)}function R(C){let T=i.get(C);if(T.__webglInit===void 0)return;let H=C.source,J=f.get(H);if(J){let ne=J[T.__cacheKey];ne.usedTimes--,ne.usedTimes===0&&b(C),Object.keys(J).length===0&&f.delete(H)}i.remove(C)}function b(C){let T=i.get(C);n.deleteTexture(T.__webglTexture);let H=C.source,J=f.get(H);delete J[T.__cacheKey],o.memory.textures--}function w(C){let T=i.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),i.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(T.__webglFramebuffer[J]))for(let ne=0;ne<T.__webglFramebuffer[J].length;ne++)n.deleteFramebuffer(T.__webglFramebuffer[J][ne]);else n.deleteFramebuffer(T.__webglFramebuffer[J]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[J])}else{if(Array.isArray(T.__webglFramebuffer))for(let J=0;J<T.__webglFramebuffer.length;J++)n.deleteFramebuffer(T.__webglFramebuffer[J]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let J=0;J<T.__webglColorRenderbuffer.length;J++)T.__webglColorRenderbuffer[J]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[J]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let H=C.textures;for(let J=0,ne=H.length;J<ne;J++){let K=i.get(H[J]);K.__webglTexture&&(n.deleteTexture(K.__webglTexture),o.memory.textures--),i.remove(H[J])}i.remove(C)}let I=0;function D(){I=0}function L(){let C=I;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),I+=1,C}function k(C){let T=[];return T.push(C.wrapS),T.push(C.wrapT),T.push(C.wrapR||0),T.push(C.magFilter),T.push(C.minFilter),T.push(C.anisotropy),T.push(C.internalFormat),T.push(C.format),T.push(C.type),T.push(C.generateMipmaps),T.push(C.premultiplyAlpha),T.push(C.flipY),T.push(C.unpackAlignment),T.push(C.colorSpace),T.join()}function F(C,T){let H=i.get(C);if(C.isVideoTexture&&ke(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&H.__version!==C.version){let J=C.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Q(H,C,T);return}}else C.isExternalTexture&&(H.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,H.__webglTexture,n.TEXTURE0+T)}function P(C,T){let H=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&H.__version!==C.version){Q(H,C,T);return}t.bindTexture(n.TEXTURE_2D_ARRAY,H.__webglTexture,n.TEXTURE0+T)}function z(C,T){let H=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&H.__version!==C.version){Q(H,C,T);return}t.bindTexture(n.TEXTURE_3D,H.__webglTexture,n.TEXTURE0+T)}function O(C,T){let H=i.get(C);if(C.version>0&&H.__version!==C.version){ee(H,C,T);return}t.bindTexture(n.TEXTURE_CUBE_MAP,H.__webglTexture,n.TEXTURE0+T)}let X={[os]:n.REPEAT,[oi]:n.CLAMP_TO_EDGE,[Wr]:n.MIRRORED_REPEAT},te={[jt]:n.NEAREST,[_l]:n.NEAREST_MIPMAP_NEAREST,[Js]:n.NEAREST_MIPMAP_LINEAR,[Qt]:n.LINEAR,[so]:n.LINEAR_MIPMAP_NEAREST,[Kn]:n.LINEAR_MIPMAP_LINEAR},ue={[$m]:n.NEVER,[ig]:n.ALWAYS,[jm]:n.LESS,[hf]:n.LEQUAL,[Qm]:n.EQUAL,[ng]:n.GEQUAL,[eg]:n.GREATER,[tg]:n.NOTEQUAL};function pe(C,T){if(T.type===On&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===Qt||T.magFilter===so||T.magFilter===Js||T.magFilter===Kn||T.minFilter===Qt||T.minFilter===so||T.minFilter===Js||T.minFilter===Kn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(C,n.TEXTURE_WRAP_S,X[T.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,X[T.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,X[T.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,te[T.magFilter]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,te[T.minFilter]),T.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,ue[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===jt||T.minFilter!==Js&&T.minFilter!==Kn||T.type===On&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){let H=e.get("EXT_texture_filter_anisotropic");n.texParameterf(C,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function we(C,T){let H=!1;C.__webglInit===void 0&&(C.__webglInit=!0,T.addEventListener("dispose",S));let J=T.source,ne=f.get(J);ne===void 0&&(ne={},f.set(J,ne));let K=k(T);if(K!==C.__cacheKey){ne[K]===void 0&&(ne[K]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,H=!0),ne[K].usedTimes++;let Ae=ne[C.__cacheKey];Ae!==void 0&&(ne[C.__cacheKey].usedTimes--,Ae.usedTimes===0&&b(T)),C.__cacheKey=K,C.__webglTexture=ne[K].texture}return H}function Ge(C,T,H){return Math.floor(Math.floor(C/H)/T)}function He(C,T,H,J){let K=C.updateRanges;if(K.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,T.width,T.height,H,J,T.data);else{K.sort((ce,xe)=>ce.start-xe.start);let Ae=0;for(let ce=1;ce<K.length;ce++){let xe=K[Ae],Pe=K[ce],q=xe.start+xe.count,W=Ge(Pe.start,T.width,4),le=Ge(xe.start,T.width,4);Pe.start<=q+1&&W===le&&Ge(Pe.start+Pe.count-1,T.width,4)===W?xe.count=Math.max(xe.count,Pe.start+Pe.count-xe.start):(++Ae,K[Ae]=Pe)}K.length=Ae+1;let de=n.getParameter(n.UNPACK_ROW_LENGTH),ge=n.getParameter(n.UNPACK_SKIP_PIXELS),ye=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,T.width);for(let ce=0,xe=K.length;ce<xe;ce++){let Pe=K[ce],q=Math.floor(Pe.start/4),W=Math.ceil(Pe.count/4),le=q%T.width,B=Math.floor(q/T.width),oe=W,ae=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,le),n.pixelStorei(n.UNPACK_SKIP_ROWS,B),t.texSubImage2D(n.TEXTURE_2D,0,le,B,oe,ae,H,J,T.data)}C.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,de),n.pixelStorei(n.UNPACK_SKIP_PIXELS,ge),n.pixelStorei(n.UNPACK_SKIP_ROWS,ye)}}function Q(C,T,H){let J=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(J=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(J=n.TEXTURE_3D);let ne=we(C,T),K=T.source;t.bindTexture(J,C.__webglTexture,n.TEXTURE0+H);let Ae=i.get(K);if(K.version!==Ae.__version||ne===!0){t.activeTexture(n.TEXTURE0+H);let de=it.getPrimaries(it.workingColorSpace),ge=T.colorSpace===Hi?null:it.getPrimaries(T.colorSpace),ye=T.colorSpace===Hi||de===ge?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ye);let ce=x(T.image,!1,s.maxTextureSize);ce=_e(T,ce);let xe=r.convert(T.format,T.colorSpace),Pe=r.convert(T.type),q=v(T.internalFormat,xe,Pe,T.colorSpace,T.isVideoTexture);pe(J,T);let W,le=T.mipmaps,B=T.isVideoTexture!==!0,oe=Ae.__version===void 0||ne===!0,ae=K.dataReady,Me=M(T,ce);if(T.isDepthTexture)q=_(T.format===co,T.type),oe&&(B?t.texStorage2D(n.TEXTURE_2D,1,q,ce.width,ce.height):t.texImage2D(n.TEXTURE_2D,0,q,ce.width,ce.height,0,xe,Pe,null));else if(T.isDataTexture)if(le.length>0){B&&oe&&t.texStorage2D(n.TEXTURE_2D,Me,q,le[0].width,le[0].height);for(let re=0,se=le.length;re<se;re++)W=le[re],B?ae&&t.texSubImage2D(n.TEXTURE_2D,re,0,0,W.width,W.height,xe,Pe,W.data):t.texImage2D(n.TEXTURE_2D,re,q,W.width,W.height,0,xe,Pe,W.data);T.generateMipmaps=!1}else B?(oe&&t.texStorage2D(n.TEXTURE_2D,Me,q,ce.width,ce.height),ae&&He(T,ce,xe,Pe)):t.texImage2D(n.TEXTURE_2D,0,q,ce.width,ce.height,0,xe,Pe,ce.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){B&&oe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Me,q,le[0].width,le[0].height,ce.depth);for(let re=0,se=le.length;re<se;re++)if(W=le[re],T.format!==Pn)if(xe!==null)if(B){if(ae)if(T.layerUpdates.size>0){let Le=_f(W.width,W.height,T.format,T.type);for(let Xe of T.layerUpdates){let lt=W.data.subarray(Xe*Le/W.data.BYTES_PER_ELEMENT,(Xe+1)*Le/W.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,re,0,0,Xe,W.width,W.height,1,xe,lt)}T.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,re,0,0,0,W.width,W.height,ce.depth,xe,W.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,re,q,W.width,W.height,ce.depth,0,W.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else B?ae&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,re,0,0,0,W.width,W.height,ce.depth,xe,Pe,W.data):t.texImage3D(n.TEXTURE_2D_ARRAY,re,q,W.width,W.height,ce.depth,0,xe,Pe,W.data)}else{B&&oe&&t.texStorage2D(n.TEXTURE_2D,Me,q,le[0].width,le[0].height);for(let re=0,se=le.length;re<se;re++)W=le[re],T.format!==Pn?xe!==null?B?ae&&t.compressedTexSubImage2D(n.TEXTURE_2D,re,0,0,W.width,W.height,xe,W.data):t.compressedTexImage2D(n.TEXTURE_2D,re,q,W.width,W.height,0,W.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):B?ae&&t.texSubImage2D(n.TEXTURE_2D,re,0,0,W.width,W.height,xe,Pe,W.data):t.texImage2D(n.TEXTURE_2D,re,q,W.width,W.height,0,xe,Pe,W.data)}else if(T.isDataArrayTexture)if(B){if(oe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Me,q,ce.width,ce.height,ce.depth),ae)if(T.layerUpdates.size>0){let re=_f(ce.width,ce.height,T.format,T.type);for(let se of T.layerUpdates){let Le=ce.data.subarray(se*re/ce.data.BYTES_PER_ELEMENT,(se+1)*re/ce.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,se,ce.width,ce.height,1,xe,Pe,Le)}T.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ce.width,ce.height,ce.depth,xe,Pe,ce.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,q,ce.width,ce.height,ce.depth,0,xe,Pe,ce.data);else if(T.isData3DTexture)B?(oe&&t.texStorage3D(n.TEXTURE_3D,Me,q,ce.width,ce.height,ce.depth),ae&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ce.width,ce.height,ce.depth,xe,Pe,ce.data)):t.texImage3D(n.TEXTURE_3D,0,q,ce.width,ce.height,ce.depth,0,xe,Pe,ce.data);else if(T.isFramebufferTexture){if(oe)if(B)t.texStorage2D(n.TEXTURE_2D,Me,q,ce.width,ce.height);else{let re=ce.width,se=ce.height;for(let Le=0;Le<Me;Le++)t.texImage2D(n.TEXTURE_2D,Le,q,re,se,0,xe,Pe,null),re>>=1,se>>=1}}else if(le.length>0){if(B&&oe){let re=Ve(le[0]);t.texStorage2D(n.TEXTURE_2D,Me,q,re.width,re.height)}for(let re=0,se=le.length;re<se;re++)W=le[re],B?ae&&t.texSubImage2D(n.TEXTURE_2D,re,0,0,xe,Pe,W):t.texImage2D(n.TEXTURE_2D,re,q,xe,Pe,W);T.generateMipmaps=!1}else if(B){if(oe){let re=Ve(ce);t.texStorage2D(n.TEXTURE_2D,Me,q,re.width,re.height)}ae&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,xe,Pe,ce)}else t.texImage2D(n.TEXTURE_2D,0,q,xe,Pe,ce);g(T)&&p(J),Ae.__version=K.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function ee(C,T,H){if(T.image.length!==6)return;let J=we(C,T),ne=T.source;t.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+H);let K=i.get(ne);if(ne.version!==K.__version||J===!0){t.activeTexture(n.TEXTURE0+H);let Ae=it.getPrimaries(it.workingColorSpace),de=T.colorSpace===Hi?null:it.getPrimaries(T.colorSpace),ge=T.colorSpace===Hi||Ae===de?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ge);let ye=T.isCompressedTexture||T.image[0].isCompressedTexture,ce=T.image[0]&&T.image[0].isDataTexture,xe=[];for(let se=0;se<6;se++)!ye&&!ce?xe[se]=x(T.image[se],!0,s.maxCubemapSize):xe[se]=ce?T.image[se].image:T.image[se],xe[se]=_e(T,xe[se]);let Pe=xe[0],q=r.convert(T.format,T.colorSpace),W=r.convert(T.type),le=v(T.internalFormat,q,W,T.colorSpace),B=T.isVideoTexture!==!0,oe=K.__version===void 0||J===!0,ae=ne.dataReady,Me=M(T,Pe);pe(n.TEXTURE_CUBE_MAP,T);let re;if(ye){B&&oe&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Me,le,Pe.width,Pe.height);for(let se=0;se<6;se++){re=xe[se].mipmaps;for(let Le=0;Le<re.length;Le++){let Xe=re[Le];T.format!==Pn?q!==null?B?ae&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,Le,0,0,Xe.width,Xe.height,q,Xe.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,Le,le,Xe.width,Xe.height,0,Xe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):B?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,Le,0,0,Xe.width,Xe.height,q,W,Xe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,Le,le,Xe.width,Xe.height,0,q,W,Xe.data)}}}else{if(re=T.mipmaps,B&&oe){re.length>0&&Me++;let se=Ve(xe[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Me,le,se.width,se.height)}for(let se=0;se<6;se++)if(ce){B?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,0,0,xe[se].width,xe[se].height,q,W,xe[se].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,le,xe[se].width,xe[se].height,0,q,W,xe[se].data);for(let Le=0;Le<re.length;Le++){let lt=re[Le].image[se].image;B?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,Le+1,0,0,lt.width,lt.height,q,W,lt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,Le+1,le,lt.width,lt.height,0,q,W,lt.data)}}else{B?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,0,0,q,W,xe[se]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,le,q,W,xe[se]);for(let Le=0;Le<re.length;Le++){let Xe=re[Le];B?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,Le+1,0,0,q,W,Xe.image[se]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,Le+1,le,q,W,Xe.image[se])}}}g(T)&&p(n.TEXTURE_CUBE_MAP),K.__version=ne.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function he(C,T,H,J,ne,K){let Ae=r.convert(H.format,H.colorSpace),de=r.convert(H.type),ge=v(H.internalFormat,Ae,de,H.colorSpace),ye=i.get(T),ce=i.get(H);if(ce.__renderTarget=T,!ye.__hasExternalTextures){let xe=Math.max(1,T.width>>K),Pe=Math.max(1,T.height>>K);ne===n.TEXTURE_3D||ne===n.TEXTURE_2D_ARRAY?t.texImage3D(ne,K,ge,xe,Pe,T.depth,0,Ae,de,null):t.texImage2D(ne,K,ge,xe,Pe,0,Ae,de,null)}t.bindFramebuffer(n.FRAMEBUFFER,C),Re(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,J,ne,ce.__webglTexture,0,ft(T)):(ne===n.TEXTURE_2D||ne>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ne<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,J,ne,ce.__webglTexture,K),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ee(C,T,H){if(n.bindRenderbuffer(n.RENDERBUFFER,C),T.depthBuffer){let J=T.depthTexture,ne=J&&J.isDepthTexture?J.type:null,K=_(T.stencilBuffer,ne),Ae=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,de=ft(T);Re(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,de,K,T.width,T.height):H?n.renderbufferStorageMultisample(n.RENDERBUFFER,de,K,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,K,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ae,n.RENDERBUFFER,C)}else{let J=T.textures;for(let ne=0;ne<J.length;ne++){let K=J[ne],Ae=r.convert(K.format,K.colorSpace),de=r.convert(K.type),ge=v(K.internalFormat,Ae,de,K.colorSpace),ye=ft(T);H&&Re(T)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,ye,ge,T.width,T.height):Re(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ye,ge,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,ge,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function fe(C,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,C),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let J=i.get(T.depthTexture);J.__renderTarget=T,(!J.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),F(T.depthTexture,0);let ne=J.__webglTexture,K=ft(T);if(T.depthTexture.format===Xr)Re(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ne,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ne,0);else if(T.depthTexture.format===co)Re(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ne,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ne,0);else throw new Error("Unknown depthTexture format")}function Ie(C){let T=i.get(C),H=C.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==C.depthTexture){let J=C.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),J){let ne=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,J.removeEventListener("dispose",ne)};J.addEventListener("dispose",ne),T.__depthDisposeCallback=ne}T.__boundDepthTexture=J}if(C.depthTexture&&!T.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");let J=C.texture.mipmaps;J&&J.length>0?fe(T.__webglFramebuffer[0],C):fe(T.__webglFramebuffer,C)}else if(H){T.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[J]),T.__webglDepthbuffer[J]===void 0)T.__webglDepthbuffer[J]=n.createRenderbuffer(),Ee(T.__webglDepthbuffer[J],C,!1);else{let ne=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,K=T.__webglDepthbuffer[J];n.bindRenderbuffer(n.RENDERBUFFER,K),n.framebufferRenderbuffer(n.FRAMEBUFFER,ne,n.RENDERBUFFER,K)}}else{let J=C.texture.mipmaps;if(J&&J.length>0?t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),Ee(T.__webglDepthbuffer,C,!1);else{let ne=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,K=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,K),n.framebufferRenderbuffer(n.FRAMEBUFFER,ne,n.RENDERBUFFER,K)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function tt(C,T,H){let J=i.get(C);T!==void 0&&he(J.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),H!==void 0&&Ie(C)}function U(C){let T=C.texture,H=i.get(C),J=i.get(T);C.addEventListener("dispose",A);let ne=C.textures,K=C.isWebGLCubeRenderTarget===!0,Ae=ne.length>1;if(Ae||(J.__webglTexture===void 0&&(J.__webglTexture=n.createTexture()),J.__version=T.version,o.memory.textures++),K){H.__webglFramebuffer=[];for(let de=0;de<6;de++)if(T.mipmaps&&T.mipmaps.length>0){H.__webglFramebuffer[de]=[];for(let ge=0;ge<T.mipmaps.length;ge++)H.__webglFramebuffer[de][ge]=n.createFramebuffer()}else H.__webglFramebuffer[de]=n.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){H.__webglFramebuffer=[];for(let de=0;de<T.mipmaps.length;de++)H.__webglFramebuffer[de]=n.createFramebuffer()}else H.__webglFramebuffer=n.createFramebuffer();if(Ae)for(let de=0,ge=ne.length;de<ge;de++){let ye=i.get(ne[de]);ye.__webglTexture===void 0&&(ye.__webglTexture=n.createTexture(),o.memory.textures++)}if(C.samples>0&&Re(C)===!1){H.__webglMultisampledFramebuffer=n.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let de=0;de<ne.length;de++){let ge=ne[de];H.__webglColorRenderbuffer[de]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,H.__webglColorRenderbuffer[de]);let ye=r.convert(ge.format,ge.colorSpace),ce=r.convert(ge.type),xe=v(ge.internalFormat,ye,ce,ge.colorSpace,C.isXRRenderTarget===!0),Pe=ft(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,Pe,xe,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+de,n.RENDERBUFFER,H.__webglColorRenderbuffer[de])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&(H.__webglDepthRenderbuffer=n.createRenderbuffer(),Ee(H.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(K){t.bindTexture(n.TEXTURE_CUBE_MAP,J.__webglTexture),pe(n.TEXTURE_CUBE_MAP,T);for(let de=0;de<6;de++)if(T.mipmaps&&T.mipmaps.length>0)for(let ge=0;ge<T.mipmaps.length;ge++)he(H.__webglFramebuffer[de][ge],C,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+de,ge);else he(H.__webglFramebuffer[de],C,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+de,0);g(T)&&p(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ae){for(let de=0,ge=ne.length;de<ge;de++){let ye=ne[de],ce=i.get(ye),xe=n.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(xe=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(xe,ce.__webglTexture),pe(xe,ye),he(H.__webglFramebuffer,C,ye,n.COLOR_ATTACHMENT0+de,xe,0),g(ye)&&p(xe)}t.unbindTexture()}else{let de=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(de=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(de,J.__webglTexture),pe(de,T),T.mipmaps&&T.mipmaps.length>0)for(let ge=0;ge<T.mipmaps.length;ge++)he(H.__webglFramebuffer[ge],C,T,n.COLOR_ATTACHMENT0,de,ge);else he(H.__webglFramebuffer,C,T,n.COLOR_ATTACHMENT0,de,0);g(T)&&p(de),t.unbindTexture()}C.depthBuffer&&Ie(C)}function ot(C){let T=C.textures;for(let H=0,J=T.length;H<J;H++){let ne=T[H];if(g(ne)){let K=y(C),Ae=i.get(ne).__webglTexture;t.bindTexture(K,Ae),p(K),t.unbindTexture()}}}let Ne=[],Se=[];function Te(C){if(C.samples>0){if(Re(C)===!1){let T=C.textures,H=C.width,J=C.height,ne=n.COLOR_BUFFER_BIT,K=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ae=i.get(C),de=T.length>1;if(de)for(let ye=0;ye<T.length;ye++)t.bindFramebuffer(n.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ye,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ae.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ye,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer);let ge=C.texture.mipmaps;ge&&ge.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer);for(let ye=0;ye<T.length;ye++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(ne|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(ne|=n.STENCIL_BUFFER_BIT)),de){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ae.__webglColorRenderbuffer[ye]);let ce=i.get(T[ye]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ce,0)}n.blitFramebuffer(0,0,H,J,0,0,H,J,ne,n.NEAREST),c===!0&&(Ne.length=0,Se.length=0,Ne.push(n.COLOR_ATTACHMENT0+ye),C.depthBuffer&&C.resolveDepthBuffer===!1&&(Ne.push(K),Se.push(K),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Se)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ne))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),de)for(let ye=0;ye<T.length;ye++){t.bindFramebuffer(n.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ye,n.RENDERBUFFER,Ae.__webglColorRenderbuffer[ye]);let ce=i.get(T[ye]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ae.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ye,n.TEXTURE_2D,ce,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&c){let T=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}}function ft(C){return Math.min(s.maxSamples,C.samples)}function Re(C){let T=i.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function ke(C){let T=o.render.frame;h.get(C)!==T&&(h.set(C,T),C.update())}function _e(C,T){let H=C.colorSpace,J=C.format,ne=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||H!==en&&H!==Hi&&(it.getTransfer(H)===pt?(J!==Pn||ne!==Jn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),T}function Ve(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=L,this.resetTextureUnits=D,this.setTexture2D=F,this.setTexture2DArray=P,this.setTexture3D=z,this.setTextureCube=O,this.rebindTextures=tt,this.setupRenderTarget=U,this.updateRenderTargetMipmap=ot,this.updateMultisampleRenderTarget=Te,this.setupDepthRenderbuffer=Ie,this.setupFrameBufferTexture=he,this.useMultisampledRTT=Re}function PM(n,e){function t(i,s=Hi){let r,o=it.getTransfer(s);if(i===Jn)return n.UNSIGNED_BYTE;if(i===bl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Ml)return n.UNSIGNED_SHORT_5_5_5_1;if(i===sf)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===rf)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===tf)return n.BYTE;if(i===nf)return n.SHORT;if(i===ro)return n.UNSIGNED_SHORT;if(i===vl)return n.INT;if(i===ls)return n.UNSIGNED_INT;if(i===On)return n.FLOAT;if(i===oo)return n.HALF_FLOAT;if(i===of)return n.ALPHA;if(i===af)return n.RGB;if(i===Pn)return n.RGBA;if(i===Xr)return n.DEPTH_COMPONENT;if(i===co)return n.DEPTH_STENCIL;if(i===Sl)return n.RED;if(i===wl)return n.RED_INTEGER;if(i===cf)return n.RG;if(i===Tl)return n.RG_INTEGER;if(i===Al)return n.RGBA_INTEGER;if(i===Aa||i===Ea||i===Ra||i===Ca)if(o===pt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Aa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ea)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ra)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ca)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Aa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ea)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ra)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ca)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===El||i===Rl||i===Cl||i===Il)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===El)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Rl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Cl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Il)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Pl||i===Ll||i===Dl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Pl||i===Ll)return o===pt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Dl)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Nl||i===Ul||i===Fl||i===Ol||i===Bl||i===kl||i===zl||i===Hl||i===Vl||i===Gl||i===Wl||i===Xl||i===ql||i===Yl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Nl)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ul)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Fl)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ol)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Bl)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===kl)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===zl)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Hl)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Vl)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Gl)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Wl)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Xl)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===ql)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Yl)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Zl||i===Kl||i===Jl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Zl)return o===pt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Kl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Jl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===$l||i===jl||i===Ql||i===eh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===$l)return r.COMPRESSED_RED_RGTC1_EXT;if(i===jl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ql)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===eh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ao?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var LM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,DM=`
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

}`,Lf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new pa(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Zn({vertexShader:LM,fragmentShader:DM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new je(new Di(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Df=class extends ci{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,m=null,x=typeof XRWebGLBinding<"u",g=new Lf,p={},y=t.getContextAttributes(),v=null,_=null,M=[],S=[],A=new Ye,R=null,b=new Yt;b.viewport=new ut;let w=new Yt;w.viewport=new ut;let I=[b,w],D=new ol,L=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let ee=M[Q];return ee===void 0&&(ee=new Kr,M[Q]=ee),ee.getTargetRaySpace()},this.getControllerGrip=function(Q){let ee=M[Q];return ee===void 0&&(ee=new Kr,M[Q]=ee),ee.getGripSpace()},this.getHand=function(Q){let ee=M[Q];return ee===void 0&&(ee=new Kr,M[Q]=ee),ee.getHandSpace()};function F(Q){let ee=S.indexOf(Q.inputSource);if(ee===-1)return;let he=M[ee];he!==void 0&&(he.update(Q.inputSource,Q.frame,l||o),he.dispatchEvent({type:Q.type,data:Q.inputSource}))}function P(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",P),s.removeEventListener("inputsourceschange",z);for(let Q=0;Q<M.length;Q++){let ee=S[Q];ee!==null&&(S[Q]=null,M[Q].disconnect(ee))}L=null,k=null,g.reset();for(let Q in p)delete p[Q];e.setRenderTarget(v),d=null,f=null,u=null,s=null,_=null,He.stop(),i.isPresenting=!1,e.setPixelRatio(R),e.setSize(A.width,A.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){r=Q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){a=Q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Q){l=Q},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(Q){if(s=Q,s!==null){if(v=e.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",P),s.addEventListener("inputsourceschange",z),y.xrCompatible!==!0&&await t.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(A),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let he=null,Ee=null,fe=null;y.depth&&(fe=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,he=y.stencil?co:Xr,Ee=y.stencil?ao:ls);let Ie={colorFormat:t.RGBA8,depthFormat:fe,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Ie),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),_=new li(f.textureWidth,f.textureHeight,{format:Pn,type:Jn,depthTexture:new da(f.textureWidth,f.textureHeight,Ee,void 0,void 0,void 0,void 0,void 0,void 0,he),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let he={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,he),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new li(d.framebufferWidth,d.framebufferHeight,{format:Pn,type:Jn,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),He.setContext(s),He.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function z(Q){for(let ee=0;ee<Q.removed.length;ee++){let he=Q.removed[ee],Ee=S.indexOf(he);Ee>=0&&(S[Ee]=null,M[Ee].disconnect(he))}for(let ee=0;ee<Q.added.length;ee++){let he=Q.added[ee],Ee=S.indexOf(he);if(Ee===-1){for(let Ie=0;Ie<M.length;Ie++)if(Ie>=S.length){S.push(he),Ee=Ie;break}else if(S[Ie]===null){S[Ie]=he,Ee=Ie;break}if(Ee===-1)break}let fe=M[Ee];fe&&fe.connect(he)}}let O=new V,X=new V;function te(Q,ee,he){O.setFromMatrixPosition(ee.matrixWorld),X.setFromMatrixPosition(he.matrixWorld);let Ee=O.distanceTo(X),fe=ee.projectionMatrix.elements,Ie=he.projectionMatrix.elements,tt=fe[14]/(fe[10]-1),U=fe[14]/(fe[10]+1),ot=(fe[9]+1)/fe[5],Ne=(fe[9]-1)/fe[5],Se=(fe[8]-1)/fe[0],Te=(Ie[8]+1)/Ie[0],ft=tt*Se,Re=tt*Te,ke=Ee/(-Se+Te),_e=ke*-Se;if(ee.matrixWorld.decompose(Q.position,Q.quaternion,Q.scale),Q.translateX(_e),Q.translateZ(ke),Q.matrixWorld.compose(Q.position,Q.quaternion,Q.scale),Q.matrixWorldInverse.copy(Q.matrixWorld).invert(),fe[10]===-1)Q.projectionMatrix.copy(ee.projectionMatrix),Q.projectionMatrixInverse.copy(ee.projectionMatrixInverse);else{let Ve=tt+ke,C=U+ke,T=ft-_e,H=Re+(Ee-_e),J=ot*U/C*Ve,ne=Ne*U/C*Ve;Q.projectionMatrix.makePerspective(T,H,J,ne,Ve,C),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert()}}function ue(Q,ee){ee===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(ee.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(s===null)return;let ee=Q.near,he=Q.far;g.texture!==null&&(g.depthNear>0&&(ee=g.depthNear),g.depthFar>0&&(he=g.depthFar)),D.near=w.near=b.near=ee,D.far=w.far=b.far=he,(L!==D.near||k!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),L=D.near,k=D.far),D.layers.mask=Q.layers.mask|6,b.layers.mask=D.layers.mask&3,w.layers.mask=D.layers.mask&5;let Ee=Q.parent,fe=D.cameras;ue(D,Ee);for(let Ie=0;Ie<fe.length;Ie++)ue(fe[Ie],Ee);fe.length===2?te(D,b,w):D.projectionMatrix.copy(b.projectionMatrix),pe(Q,D,Ee)};function pe(Q,ee,he){he===null?Q.matrix.copy(ee.matrixWorld):(Q.matrix.copy(he.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(ee.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(ee.projectionMatrix),Q.projectionMatrixInverse.copy(ee.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=zs*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(Q){c=Q,f!==null&&(f.fixedFoveation=Q),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Q)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(D)},this.getCameraTexture=function(Q){return p[Q]};let we=null;function Ge(Q,ee){if(h=ee.getViewerPose(l||o),m=ee,h!==null){let he=h.views;d!==null&&(e.setRenderTargetFramebuffer(_,d.framebuffer),e.setRenderTarget(_));let Ee=!1;he.length!==D.cameras.length&&(D.cameras.length=0,Ee=!0);for(let U=0;U<he.length;U++){let ot=he[U],Ne=null;if(d!==null)Ne=d.getViewport(ot);else{let Te=u.getViewSubImage(f,ot);Ne=Te.viewport,U===0&&(e.setRenderTargetTextures(_,Te.colorTexture,Te.depthStencilTexture),e.setRenderTarget(_))}let Se=I[U];Se===void 0&&(Se=new Yt,Se.layers.enable(U),Se.viewport=new ut,I[U]=Se),Se.matrix.fromArray(ot.transform.matrix),Se.matrix.decompose(Se.position,Se.quaternion,Se.scale),Se.projectionMatrix.fromArray(ot.projectionMatrix),Se.projectionMatrixInverse.copy(Se.projectionMatrix).invert(),Se.viewport.set(Ne.x,Ne.y,Ne.width,Ne.height),U===0&&(D.matrix.copy(Se.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),Ee===!0&&D.cameras.push(Se)}let fe=s.enabledFeatures;if(fe&&fe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=i.getBinding();let U=u.getDepthInformation(he[0]);U&&U.isValid&&U.texture&&g.init(U,s.renderState)}if(fe&&fe.includes("camera-access")&&x){e.state.unbindTexture(),u=i.getBinding();for(let U=0;U<he.length;U++){let ot=he[U].camera;if(ot){let Ne=p[ot];Ne||(Ne=new pa,p[ot]=Ne);let Se=u.getCameraImage(ot);Ne.sourceTexture=Se}}}}for(let he=0;he<M.length;he++){let Ee=S[he],fe=M[he];Ee!==null&&fe!==void 0&&fe.update(Ee,ee,l||o)}we&&we(Q,ee),ee.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ee}),m=null}let He=new Dg;He.setAnimationLoop(Ge),this.setAnimationLoop=function(Q){we=Q},this.dispose=function(){}}},Qs=new Fn,NM=new Ke;function UM(n,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,gf(n)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,y,v,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),u(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),f(g,p),p.isMeshPhysicalMaterial&&d(g,p,_)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),x(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?c(g,p,y,v):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===nn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===nn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let y=e.get(p),v=y.envMap,_=y.envMapRotation;v&&(g.envMap.value=v,Qs.copy(_),Qs.x*=-1,Qs.y*=-1,Qs.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Qs.y*=-1,Qs.z*=-1),g.envMapRotation.value.setFromMatrix4(NM.makeRotationFromEuler(Qs)),g.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,y,v){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*y,g.scale.value=v*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function f(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,y){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===nn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){let y=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function FM(n,e,t,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,v){let _=v.program;i.uniformBlockBinding(y,_)}function l(y,v){let _=s[y.id];_===void 0&&(m(y),_=h(y),s[y.id]=_,y.addEventListener("dispose",g));let M=v.program;i.updateUBOMapping(y,M);let S=e.render.frame;r[y.id]!==S&&(f(y),r[y.id]=S)}function h(y){let v=u();y.__bindingPointIndex=v;let _=n.createBuffer(),M=y.__size,S=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,_),n.bufferData(n.UNIFORM_BUFFER,M,S),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,v,_),_}function u(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(y){let v=s[y.id],_=y.uniforms,M=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,v);for(let S=0,A=_.length;S<A;S++){let R=Array.isArray(_[S])?_[S]:[_[S]];for(let b=0,w=R.length;b<w;b++){let I=R[b];if(d(I,S,b,M)===!0){let D=I.__offset,L=Array.isArray(I.value)?I.value:[I.value],k=0;for(let F=0;F<L.length;F++){let P=L[F],z=x(P);typeof P=="number"||typeof P=="boolean"?(I.__data[0]=P,n.bufferSubData(n.UNIFORM_BUFFER,D+k,I.__data)):P.isMatrix3?(I.__data[0]=P.elements[0],I.__data[1]=P.elements[1],I.__data[2]=P.elements[2],I.__data[3]=0,I.__data[4]=P.elements[3],I.__data[5]=P.elements[4],I.__data[6]=P.elements[5],I.__data[7]=0,I.__data[8]=P.elements[6],I.__data[9]=P.elements[7],I.__data[10]=P.elements[8],I.__data[11]=0):(P.toArray(I.__data,k),k+=z.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,D,I.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(y,v,_,M){let S=y.value,A=v+"_"+_;if(M[A]===void 0)return typeof S=="number"||typeof S=="boolean"?M[A]=S:M[A]=S.clone(),!0;{let R=M[A];if(typeof S=="number"||typeof S=="boolean"){if(R!==S)return M[A]=S,!0}else if(R.equals(S)===!1)return R.copy(S),!0}return!1}function m(y){let v=y.uniforms,_=0,M=16;for(let A=0,R=v.length;A<R;A++){let b=Array.isArray(v[A])?v[A]:[v[A]];for(let w=0,I=b.length;w<I;w++){let D=b[w],L=Array.isArray(D.value)?D.value:[D.value];for(let k=0,F=L.length;k<F;k++){let P=L[k],z=x(P),O=_%M,X=O%z.boundary,te=O+X;_+=X,te!==0&&M-te<z.storage&&(_+=M-te),D.__data=new Float32Array(z.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=_,_+=z.storage}}}let S=_%M;return S>0&&(_+=M-S),y.__size=_,y.__cache={},this}function x(y){let v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=48,v.storage=48):y.isMatrix4?(v.boundary=64,v.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),v}function g(y){let v=y.target;v.removeEventListener("dispose",g);let _=o.indexOf(v.__bindingPointIndex);o.splice(_,1),n.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function p(){for(let y in s)n.deleteBuffer(s[y]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}var oh=class{constructor(e={}){let{canvas:t=sg(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;let m=new Uint32Array(4),x=new Int32Array(4),g=null,p=null,y=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=zi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,M=!1;this._outputColorSpace=Ct;let S=0,A=0,R=null,b=-1,w=null,I=new ut,D=new ut,L=null,k=new Ue(0),F=0,P=t.width,z=t.height,O=1,X=null,te=null,ue=new ut(0,0,P,z),pe=new ut(0,0,P,z),we=!1,Ge=new Qr,He=!1,Q=!1,ee=new Ke,he=new V,Ee=new ut,fe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ie=!1;function tt(){return R===null?O:1}let U=i;function ot(E,Y){return t.getContext(E,Y)}try{let E={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",ae,!1),t.addEventListener("webglcontextrestored",Me,!1),t.addEventListener("webglcontextcreationerror",re,!1),U===null){let Y="webgl2";if(U=ot(Y,E),U===null)throw ot(Y)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let Ne,Se,Te,ft,Re,ke,_e,Ve,C,T,H,J,ne,K,Ae,de,ge,ye,ce,xe,Pe,q,W,le;function B(){Ne=new eb(U),Ne.init(),q=new PM(U,Ne),Se=new Yv(U,Ne,e,q),Te=new CM(U,Ne),Se.reversedDepthBuffer&&f&&Te.buffers.depth.setReversed(!0),ft=new ib(U),Re=new gM,ke=new IM(U,Ne,Te,Re,Se,q,ft),_e=new Kv(_),Ve=new Qv(_),C=new l_(U),W=new Xv(U,C),T=new tb(U,C,ft,W),H=new rb(U,T,C,ft),ce=new sb(U,Se,ke),de=new Zv(Re),J=new mM(_,_e,Ve,Ne,Se,W,de),ne=new UM(_,Re),K=new yM,Ae=new wM(Ne),ye=new Wv(_,_e,Ve,Te,H,d,c),ge=new EM(_,H,Se),le=new FM(U,ft,Se,Te),xe=new qv(U,Ne,ft),Pe=new nb(U,Ne,ft),ft.programs=J.programs,_.capabilities=Se,_.extensions=Ne,_.properties=Re,_.renderLists=K,_.shadowMap=ge,_.state=Te,_.info=ft}B();let oe=new Df(_,U);this.xr=oe,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let E=Ne.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=Ne.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return O},this.setPixelRatio=function(E){E!==void 0&&(O=E,this.setSize(P,z,!1))},this.getSize=function(E){return E.set(P,z)},this.setSize=function(E,Y,$=!0){if(oe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}P=E,z=Y,t.width=Math.floor(E*O),t.height=Math.floor(Y*O),$===!0&&(t.style.width=E+"px",t.style.height=Y+"px"),this.setViewport(0,0,E,Y)},this.getDrawingBufferSize=function(E){return E.set(P*O,z*O).floor()},this.setDrawingBufferSize=function(E,Y,$){P=E,z=Y,O=$,t.width=Math.floor(E*$),t.height=Math.floor(Y*$),this.setViewport(0,0,E,Y)},this.getCurrentViewport=function(E){return E.copy(I)},this.getViewport=function(E){return E.copy(ue)},this.setViewport=function(E,Y,$,j){E.isVector4?ue.set(E.x,E.y,E.z,E.w):ue.set(E,Y,$,j),Te.viewport(I.copy(ue).multiplyScalar(O).round())},this.getScissor=function(E){return E.copy(pe)},this.setScissor=function(E,Y,$,j){E.isVector4?pe.set(E.x,E.y,E.z,E.w):pe.set(E,Y,$,j),Te.scissor(D.copy(pe).multiplyScalar(O).round())},this.getScissorTest=function(){return we},this.setScissorTest=function(E){Te.setScissorTest(we=E)},this.setOpaqueSort=function(E){X=E},this.setTransparentSort=function(E){te=E},this.getClearColor=function(E){return E.copy(ye.getClearColor())},this.setClearColor=function(){ye.setClearColor(...arguments)},this.getClearAlpha=function(){return ye.getClearAlpha()},this.setClearAlpha=function(){ye.setClearAlpha(...arguments)},this.clear=function(E=!0,Y=!0,$=!0){let j=0;if(E){let Z=!1;if(R!==null){let me=R.texture.format;Z=me===Al||me===Tl||me===wl}if(Z){let me=R.texture.type,be=me===Jn||me===ls||me===ro||me===ao||me===bl||me===Ml,De=ye.getClearColor(),Ce=ye.getClearAlpha(),ze=De.r,We=De.g,Fe=De.b;be?(m[0]=ze,m[1]=We,m[2]=Fe,m[3]=Ce,U.clearBufferuiv(U.COLOR,0,m)):(x[0]=ze,x[1]=We,x[2]=Fe,x[3]=Ce,U.clearBufferiv(U.COLOR,0,x))}else j|=U.COLOR_BUFFER_BIT}Y&&(j|=U.DEPTH_BUFFER_BIT),$&&(j|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ae,!1),t.removeEventListener("webglcontextrestored",Me,!1),t.removeEventListener("webglcontextcreationerror",re,!1),ye.dispose(),K.dispose(),Ae.dispose(),Re.dispose(),_e.dispose(),Ve.dispose(),H.dispose(),W.dispose(),le.dispose(),J.dispose(),oe.dispose(),oe.removeEventListener("sessionstart",yn),oe.removeEventListener("sessionend",Mr),si.stop()};function ae(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function Me(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;let E=ft.autoReset,Y=ge.enabled,$=ge.autoUpdate,j=ge.needsUpdate,Z=ge.type;B(),ft.autoReset=E,ge.enabled=Y,ge.autoUpdate=$,ge.needsUpdate=j,ge.type=Z}function re(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function se(E){let Y=E.target;Y.removeEventListener("dispose",se),Le(Y)}function Le(E){Xe(E),Re.remove(E)}function Xe(E){let Y=Re.get(E).programs;Y!==void 0&&(Y.forEach(function($){J.releaseProgram($)}),E.isShaderMaterial&&J.releaseShaderCache(E))}this.renderBufferDirect=function(E,Y,$,j,Z,me){Y===null&&(Y=fe);let be=Z.isMesh&&Z.matrixWorld.determinant()<0,De=$x(E,Y,$,j,Z);Te.setMaterial(j,be);let Ce=$.index,ze=1;if(j.wireframe===!0){if(Ce=T.getWireframeAttribute($),Ce===void 0)return;ze=2}let We=$.drawRange,Fe=$.attributes.position,nt=We.start*ze,mt=(We.start+We.count)*ze;me!==null&&(nt=Math.max(nt,me.start*ze),mt=Math.min(mt,(me.start+me.count)*ze)),Ce!==null?(nt=Math.max(nt,0),mt=Math.min(mt,Ce.count)):Fe!=null&&(nt=Math.max(nt,0),mt=Math.min(mt,Fe.count));let Pt=mt-nt;if(Pt<0||Pt===1/0)return;W.setup(Z,j,De,$,Ce);let Mt,_t=xe;if(Ce!==null&&(Mt=C.get(Ce),_t=Pe,_t.setIndex(Mt)),Z.isMesh)j.wireframe===!0?(Te.setLineWidth(j.wireframeLinewidth*tt()),_t.setMode(U.LINES)):_t.setMode(U.TRIANGLES);else if(Z.isLine){let Be=j.linewidth;Be===void 0&&(Be=1),Te.setLineWidth(Be*tt()),Z.isLineSegments?_t.setMode(U.LINES):Z.isLineLoop?_t.setMode(U.LINE_LOOP):_t.setMode(U.LINE_STRIP)}else Z.isPoints?_t.setMode(U.POINTS):Z.isSprite&&_t.setMode(U.TRIANGLES);if(Z.isBatchedMesh)if(Z._multiDrawInstances!==null)Yr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),_t.renderMultiDrawInstances(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount,Z._multiDrawInstances);else if(Ne.get("WEBGL_multi_draw"))_t.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{let Be=Z._multiDrawStarts,Et=Z._multiDrawCounts,ht=Z._multiDrawCount,Tn=Ce?C.get(Ce).bytesPerElement:1,Tr=Re.get(j).currentProgram.getUniforms();for(let An=0;An<ht;An++)Tr.setValue(U,"_gl_DrawID",An),_t.render(Be[An]/Tn,Et[An])}else if(Z.isInstancedMesh)_t.renderInstances(nt,Pt,Z.count);else if($.isInstancedBufferGeometry){let Be=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Et=Math.min($.instanceCount,Be);_t.renderInstances(nt,Pt,Et)}else _t.render(nt,Pt)};function lt(E,Y,$){E.transparent===!0&&E.side===Mn&&E.forceSinglePass===!1?(E.side=nn,E.needsUpdate=!0,$t(E,Y,$),E.side=Yn,E.needsUpdate=!0,$t(E,Y,$),E.side=Mn):$t(E,Y,$)}this.compile=function(E,Y,$=null){$===null&&($=E),p=Ae.get($),p.init(Y),v.push(p),$.traverseVisible(function(Z){Z.isLight&&Z.layers.test(Y.layers)&&(p.pushLight(Z),Z.castShadow&&p.pushShadow(Z))}),E!==$&&E.traverseVisible(function(Z){Z.isLight&&Z.layers.test(Y.layers)&&(p.pushLight(Z),Z.castShadow&&p.pushShadow(Z))}),p.setupLights();let j=new Set;return E.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let me=Z.material;if(me)if(Array.isArray(me))for(let be=0;be<me.length;be++){let De=me[be];lt(De,$,Z),j.add(De)}else lt(me,$,Z),j.add(me)}),p=v.pop(),j},this.compileAsync=function(E,Y,$=null){let j=this.compile(E,Y,$);return new Promise(Z=>{function me(){if(j.forEach(function(be){Re.get(be).currentProgram.isReady()&&j.delete(be)}),j.size===0){Z(E);return}setTimeout(me,10)}Ne.get("KHR_parallel_shader_compile")!==null?me():setTimeout(me,10)})};let at=null;function wn(E){at&&at(E)}function yn(){si.stop()}function Mr(){si.start()}let si=new Dg;si.setAnimationLoop(wn),typeof self<"u"&&si.setContext(self),this.setAnimationLoop=function(E){at=E,oe.setAnimationLoop(E),E===null?si.stop():si.start()},oe.addEventListener("sessionstart",yn),oe.addEventListener("sessionend",Mr),this.render=function(E,Y){if(Y!==void 0&&Y.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),oe.enabled===!0&&oe.isPresenting===!0&&(oe.cameraAutoUpdate===!0&&oe.updateCamera(Y),Y=oe.getCamera()),E.isScene===!0&&E.onBeforeRender(_,E,Y,R),p=Ae.get(E,v.length),p.init(Y),v.push(p),ee.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),Ge.setFromProjectionMatrix(ee,Xn,Y.reversedDepth),Q=this.localClippingEnabled,He=de.init(this.clippingPlanes,Q),g=K.get(E,y.length),g.init(),y.push(g),oe.enabled===!0&&oe.isPresenting===!0){let me=_.xr.getDepthSensingMesh();me!==null&&Sr(me,Y,-1/0,_.sortObjects)}Sr(E,Y,0,_.sortObjects),g.finish(),_.sortObjects===!0&&g.sort(X,te),Ie=oe.enabled===!1||oe.isPresenting===!1||oe.hasDepthSensing()===!1,Ie&&ye.addToRenderList(g,E),this.info.render.frame++,He===!0&&de.beginShadows();let $=p.state.shadowsArray;ge.render($,E,Y),He===!0&&de.endShadows(),this.info.autoReset===!0&&this.info.reset();let j=g.opaque,Z=g.transmissive;if(p.setupLights(),Y.isArrayCamera){let me=Y.cameras;if(Z.length>0)for(let be=0,De=me.length;be<De;be++){let Ce=me[be];zo(j,Z,E,Ce)}Ie&&ye.render(E);for(let be=0,De=me.length;be<De;be++){let Ce=me[be];wr(g,E,Ce,Ce.viewport)}}else Z.length>0&&zo(j,Z,E,Y),Ie&&ye.render(E),wr(g,E,Y);R!==null&&A===0&&(ke.updateMultisampleRenderTarget(R),ke.updateRenderTargetMipmap(R)),E.isScene===!0&&E.onAfterRender(_,E,Y),W.resetDefaultState(),b=-1,w=null,v.pop(),v.length>0?(p=v[v.length-1],He===!0&&de.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?g=y[y.length-1]:g=null};function Sr(E,Y,$,j){if(E.visible===!1)return;if(E.layers.test(Y.layers)){if(E.isGroup)$=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(Y);else if(E.isLight)p.pushLight(E),E.castShadow&&p.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||Ge.intersectsSprite(E)){j&&Ee.setFromMatrixPosition(E.matrixWorld).applyMatrix4(ee);let be=H.update(E),De=E.material;De.visible&&g.push(E,be,De,$,Ee.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||Ge.intersectsObject(E))){let be=H.update(E),De=E.material;if(j&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Ee.copy(E.boundingSphere.center)):(be.boundingSphere===null&&be.computeBoundingSphere(),Ee.copy(be.boundingSphere.center)),Ee.applyMatrix4(E.matrixWorld).applyMatrix4(ee)),Array.isArray(De)){let Ce=be.groups;for(let ze=0,We=Ce.length;ze<We;ze++){let Fe=Ce[ze],nt=De[Fe.materialIndex];nt&&nt.visible&&g.push(E,be,nt,$,Ee.z,Fe)}}else De.visible&&g.push(E,be,De,$,Ee.z,null)}}let me=E.children;for(let be=0,De=me.length;be<De;be++)Sr(me[be],Y,$,j)}function wr(E,Y,$,j){let Z=E.opaque,me=E.transmissive,be=E.transparent;p.setupLightsView($),He===!0&&de.setGlobalState(_.clippingPlanes,$),j&&Te.viewport(I.copy(j)),Z.length>0&&Oe(Z,Y,$),me.length>0&&Oe(me,Y,$),be.length>0&&Oe(be,Y,$),Te.buffers.depth.setTest(!0),Te.buffers.depth.setMask(!0),Te.buffers.color.setMask(!0),Te.setPolygonOffset(!1)}function zo(E,Y,$,j){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[j.id]===void 0&&(p.state.transmissionRenderTarget[j.id]=new li(1,1,{generateMipmaps:!0,type:Ne.has("EXT_color_buffer_half_float")||Ne.has("EXT_color_buffer_float")?oo:Jn,minFilter:Kn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:it.workingColorSpace}));let me=p.state.transmissionRenderTarget[j.id],be=j.viewport||I;me.setSize(be.z*_.transmissionResolutionScale,be.w*_.transmissionResolutionScale);let De=_.getRenderTarget(),Ce=_.getActiveCubeFace(),ze=_.getActiveMipmapLevel();_.setRenderTarget(me),_.getClearColor(k),F=_.getClearAlpha(),F<1&&_.setClearColor(16777215,.5),_.clear(),Ie&&ye.render($);let We=_.toneMapping;_.toneMapping=zi;let Fe=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),p.setupLightsView(j),He===!0&&de.setGlobalState(_.clippingPlanes,j),Oe(E,$,j),ke.updateMultisampleRenderTarget(me),ke.updateRenderTargetMipmap(me),Ne.has("WEBGL_multisampled_render_to_texture")===!1){let nt=!1;for(let mt=0,Pt=Y.length;mt<Pt;mt++){let Mt=Y[mt],_t=Mt.object,Be=Mt.geometry,Et=Mt.material,ht=Mt.group;if(Et.side===Mn&&_t.layers.test(j.layers)){let Tn=Et.side;Et.side=nn,Et.needsUpdate=!0,bt(_t,$,j,Be,Et,ht),Et.side=Tn,Et.needsUpdate=!0,nt=!0}}nt===!0&&(ke.updateMultisampleRenderTarget(me),ke.updateRenderTargetMipmap(me))}_.setRenderTarget(De,Ce,ze),_.setClearColor(k,F),Fe!==void 0&&(j.viewport=Fe),_.toneMapping=We}function Oe(E,Y,$){let j=Y.isScene===!0?Y.overrideMaterial:null;for(let Z=0,me=E.length;Z<me;Z++){let be=E[Z],De=be.object,Ce=be.geometry,ze=be.group,We=be.material;We.allowOverride===!0&&j!==null&&(We=j),De.layers.test($.layers)&&bt(De,Y,$,Ce,We,ze)}}function bt(E,Y,$,j,Z,me){E.onBeforeRender(_,Y,$,j,Z,me),E.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),Z.onBeforeRender(_,Y,$,j,E,me),Z.transparent===!0&&Z.side===Mn&&Z.forceSinglePass===!1?(Z.side=nn,Z.needsUpdate=!0,_.renderBufferDirect($,Y,j,Z,E,me),Z.side=Yn,Z.needsUpdate=!0,_.renderBufferDirect($,Y,j,Z,E,me),Z.side=Mn):_.renderBufferDirect($,Y,j,Z,E,me),E.onAfterRender(_,Y,$,j,Z,me)}function $t(E,Y,$){Y.isScene!==!0&&(Y=fe);let j=Re.get(E),Z=p.state.lights,me=p.state.shadowsArray,be=Z.state.version,De=J.getParameters(E,Z.state,me,Y,$),Ce=J.getProgramCacheKey(De),ze=j.programs;j.environment=E.isMeshStandardMaterial?Y.environment:null,j.fog=Y.fog,j.envMap=(E.isMeshStandardMaterial?Ve:_e).get(E.envMap||j.environment),j.envMapRotation=j.environment!==null&&E.envMap===null?Y.environmentRotation:E.envMapRotation,ze===void 0&&(E.addEventListener("dispose",se),ze=new Map,j.programs=ze);let We=ze.get(Ce);if(We!==void 0){if(j.currentProgram===We&&j.lightsStateVersion===be)return Mp(E,De),We}else De.uniforms=J.getUniforms(E),E.onBeforeCompile(De,_),We=J.acquireProgram(De,Ce),ze.set(Ce,We),j.uniforms=De.uniforms;let Fe=j.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Fe.clippingPlanes=de.uniform),Mp(E,De),j.needsLights=Qx(E),j.lightsStateVersion=be,j.needsLights&&(Fe.ambientLightColor.value=Z.state.ambient,Fe.lightProbe.value=Z.state.probe,Fe.directionalLights.value=Z.state.directional,Fe.directionalLightShadows.value=Z.state.directionalShadow,Fe.spotLights.value=Z.state.spot,Fe.spotLightShadows.value=Z.state.spotShadow,Fe.rectAreaLights.value=Z.state.rectArea,Fe.ltc_1.value=Z.state.rectAreaLTC1,Fe.ltc_2.value=Z.state.rectAreaLTC2,Fe.pointLights.value=Z.state.point,Fe.pointLightShadows.value=Z.state.pointShadow,Fe.hemisphereLights.value=Z.state.hemi,Fe.directionalShadowMap.value=Z.state.directionalShadowMap,Fe.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,Fe.spotShadowMap.value=Z.state.spotShadowMap,Fe.spotLightMatrix.value=Z.state.spotLightMatrix,Fe.spotLightMap.value=Z.state.spotLightMap,Fe.pointShadowMap.value=Z.state.pointShadowMap,Fe.pointShadowMatrix.value=Z.state.pointShadowMatrix),j.currentProgram=We,j.uniformsList=null,We}function dc(E){if(E.uniformsList===null){let Y=E.currentProgram.getUniforms();E.uniformsList=fo.seqWithValue(Y.seq,E.uniforms)}return E.uniformsList}function Mp(E,Y){let $=Re.get(E);$.outputColorSpace=Y.outputColorSpace,$.batching=Y.batching,$.batchingColor=Y.batchingColor,$.instancing=Y.instancing,$.instancingColor=Y.instancingColor,$.instancingMorph=Y.instancingMorph,$.skinning=Y.skinning,$.morphTargets=Y.morphTargets,$.morphNormals=Y.morphNormals,$.morphColors=Y.morphColors,$.morphTargetsCount=Y.morphTargetsCount,$.numClippingPlanes=Y.numClippingPlanes,$.numIntersection=Y.numClipIntersection,$.vertexAlphas=Y.vertexAlphas,$.vertexTangents=Y.vertexTangents,$.toneMapping=Y.toneMapping}function $x(E,Y,$,j,Z){Y.isScene!==!0&&(Y=fe),ke.resetTextureUnits();let me=Y.fog,be=j.isMeshStandardMaterial?Y.environment:null,De=R===null?_.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:en,Ce=(j.isMeshStandardMaterial?Ve:_e).get(j.envMap||be),ze=j.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,We=!!$.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),Fe=!!$.morphAttributes.position,nt=!!$.morphAttributes.normal,mt=!!$.morphAttributes.color,Pt=zi;j.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(Pt=_.toneMapping);let Mt=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,_t=Mt!==void 0?Mt.length:0,Be=Re.get(j),Et=p.state.lights;if(He===!0&&(Q===!0||E!==w)){let fn=E===w&&j.id===b;de.setState(j,E,fn)}let ht=!1;j.version===Be.__version?(Be.needsLights&&Be.lightsStateVersion!==Et.state.version||Be.outputColorSpace!==De||Z.isBatchedMesh&&Be.batching===!1||!Z.isBatchedMesh&&Be.batching===!0||Z.isBatchedMesh&&Be.batchingColor===!0&&Z.colorTexture===null||Z.isBatchedMesh&&Be.batchingColor===!1&&Z.colorTexture!==null||Z.isInstancedMesh&&Be.instancing===!1||!Z.isInstancedMesh&&Be.instancing===!0||Z.isSkinnedMesh&&Be.skinning===!1||!Z.isSkinnedMesh&&Be.skinning===!0||Z.isInstancedMesh&&Be.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&Be.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&Be.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&Be.instancingMorph===!1&&Z.morphTexture!==null||Be.envMap!==Ce||j.fog===!0&&Be.fog!==me||Be.numClippingPlanes!==void 0&&(Be.numClippingPlanes!==de.numPlanes||Be.numIntersection!==de.numIntersection)||Be.vertexAlphas!==ze||Be.vertexTangents!==We||Be.morphTargets!==Fe||Be.morphNormals!==nt||Be.morphColors!==mt||Be.toneMapping!==Pt||Be.morphTargetsCount!==_t)&&(ht=!0):(ht=!0,Be.__version=j.version);let Tn=Be.currentProgram;ht===!0&&(Tn=$t(j,Y,Z));let Tr=!1,An=!1,Ho=!1,Rt=Tn.getUniforms(),Dn=Be.uniforms;if(Te.useProgram(Tn.program)&&(Tr=!0,An=!0,Ho=!0),j.id!==b&&(b=j.id,An=!0),Tr||w!==E){Te.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),Rt.setValue(U,"projectionMatrix",E.projectionMatrix),Rt.setValue(U,"viewMatrix",E.matrixWorldInverse);let _n=Rt.map.cameraPosition;_n!==void 0&&_n.setValue(U,he.setFromMatrixPosition(E.matrixWorld)),Se.logarithmicDepthBuffer&&Rt.setValue(U,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&Rt.setValue(U,"isOrthographic",E.isOrthographicCamera===!0),w!==E&&(w=E,An=!0,Ho=!0)}if(Z.isSkinnedMesh){Rt.setOptional(U,Z,"bindMatrix"),Rt.setOptional(U,Z,"bindMatrixInverse");let fn=Z.skeleton;fn&&(fn.boneTexture===null&&fn.computeBoneTexture(),Rt.setValue(U,"boneTexture",fn.boneTexture,ke))}Z.isBatchedMesh&&(Rt.setOptional(U,Z,"batchingTexture"),Rt.setValue(U,"batchingTexture",Z._matricesTexture,ke),Rt.setOptional(U,Z,"batchingIdTexture"),Rt.setValue(U,"batchingIdTexture",Z._indirectTexture,ke),Rt.setOptional(U,Z,"batchingColorTexture"),Z._colorsTexture!==null&&Rt.setValue(U,"batchingColorTexture",Z._colorsTexture,ke));let Nn=$.morphAttributes;if((Nn.position!==void 0||Nn.normal!==void 0||Nn.color!==void 0)&&ce.update(Z,$,Tn),(An||Be.receiveShadow!==Z.receiveShadow)&&(Be.receiveShadow=Z.receiveShadow,Rt.setValue(U,"receiveShadow",Z.receiveShadow)),j.isMeshGouraudMaterial&&j.envMap!==null&&(Dn.envMap.value=Ce,Dn.flipEnvMap.value=Ce.isCubeTexture&&Ce.isRenderTargetTexture===!1?-1:1),j.isMeshStandardMaterial&&j.envMap===null&&Y.environment!==null&&(Dn.envMapIntensity.value=Y.environmentIntensity),An&&(Rt.setValue(U,"toneMappingExposure",_.toneMappingExposure),Be.needsLights&&jx(Dn,Ho),me&&j.fog===!0&&ne.refreshFogUniforms(Dn,me),ne.refreshMaterialUniforms(Dn,j,O,z,p.state.transmissionRenderTarget[E.id]),fo.upload(U,dc(Be),Dn,ke)),j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(fo.upload(U,dc(Be),Dn,ke),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&Rt.setValue(U,"center",Z.center),Rt.setValue(U,"modelViewMatrix",Z.modelViewMatrix),Rt.setValue(U,"normalMatrix",Z.normalMatrix),Rt.setValue(U,"modelMatrix",Z.matrixWorld),j.isShaderMaterial||j.isRawShaderMaterial){let fn=j.uniformsGroups;for(let _n=0,hu=fn.length;_n<hu;_n++){let Es=fn[_n];le.update(Es,Tn),le.bind(Es,Tn)}}return Tn}function jx(E,Y){E.ambientLightColor.needsUpdate=Y,E.lightProbe.needsUpdate=Y,E.directionalLights.needsUpdate=Y,E.directionalLightShadows.needsUpdate=Y,E.pointLights.needsUpdate=Y,E.pointLightShadows.needsUpdate=Y,E.spotLights.needsUpdate=Y,E.spotLightShadows.needsUpdate=Y,E.rectAreaLights.needsUpdate=Y,E.hemisphereLights.needsUpdate=Y}function Qx(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(E,Y,$){let j=Re.get(E);j.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,j.__autoAllocateDepthBuffer===!1&&(j.__useRenderToTexture=!1),Re.get(E.texture).__webglTexture=Y,Re.get(E.depthTexture).__webglTexture=j.__autoAllocateDepthBuffer?void 0:$,j.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,Y){let $=Re.get(E);$.__webglFramebuffer=Y,$.__useDefaultFramebuffer=Y===void 0};let ey=U.createFramebuffer();this.setRenderTarget=function(E,Y=0,$=0){R=E,S=Y,A=$;let j=!0,Z=null,me=!1,be=!1;if(E){let Ce=Re.get(E);if(Ce.__useDefaultFramebuffer!==void 0)Te.bindFramebuffer(U.FRAMEBUFFER,null),j=!1;else if(Ce.__webglFramebuffer===void 0)ke.setupRenderTarget(E);else if(Ce.__hasExternalTextures)ke.rebindTextures(E,Re.get(E.texture).__webglTexture,Re.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Fe=E.depthTexture;if(Ce.__boundDepthTexture!==Fe){if(Fe!==null&&Re.has(Fe)&&(E.width!==Fe.image.width||E.height!==Fe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ke.setupDepthRenderbuffer(E)}}let ze=E.texture;(ze.isData3DTexture||ze.isDataArrayTexture||ze.isCompressedArrayTexture)&&(be=!0);let We=Re.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(We[Y])?Z=We[Y][$]:Z=We[Y],me=!0):E.samples>0&&ke.useMultisampledRTT(E)===!1?Z=Re.get(E).__webglMultisampledFramebuffer:Array.isArray(We)?Z=We[$]:Z=We,I.copy(E.viewport),D.copy(E.scissor),L=E.scissorTest}else I.copy(ue).multiplyScalar(O).floor(),D.copy(pe).multiplyScalar(O).floor(),L=we;if($!==0&&(Z=ey),Te.bindFramebuffer(U.FRAMEBUFFER,Z)&&j&&Te.drawBuffers(E,Z),Te.viewport(I),Te.scissor(D),Te.setScissorTest(L),me){let Ce=Re.get(E.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Ce.__webglTexture,$)}else if(be){let Ce=Y;for(let ze=0;ze<E.textures.length;ze++){let We=Re.get(E.textures[ze]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+ze,We.__webglTexture,$,Ce)}}else if(E!==null&&$!==0){let Ce=Re.get(E.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Ce.__webglTexture,$)}b=-1},this.readRenderTargetPixels=function(E,Y,$,j,Z,me,be,De=0){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ce=Re.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&be!==void 0&&(Ce=Ce[be]),Ce){Te.bindFramebuffer(U.FRAMEBUFFER,Ce);try{let ze=E.textures[De],We=ze.format,Fe=ze.type;if(!Se.textureFormatReadable(We)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Se.textureTypeReadable(Fe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=E.width-j&&$>=0&&$<=E.height-Z&&(E.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+De),U.readPixels(Y,$,j,Z,q.convert(We),q.convert(Fe),me))}finally{let ze=R!==null?Re.get(R).__webglFramebuffer:null;Te.bindFramebuffer(U.FRAMEBUFFER,ze)}}},this.readRenderTargetPixelsAsync=async function(E,Y,$,j,Z,me,be,De=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ce=Re.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&be!==void 0&&(Ce=Ce[be]),Ce)if(Y>=0&&Y<=E.width-j&&$>=0&&$<=E.height-Z){Te.bindFramebuffer(U.FRAMEBUFFER,Ce);let ze=E.textures[De],We=ze.format,Fe=ze.type;if(!Se.textureFormatReadable(We))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Se.textureTypeReadable(Fe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let nt=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,nt),U.bufferData(U.PIXEL_PACK_BUFFER,me.byteLength,U.STREAM_READ),E.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+De),U.readPixels(Y,$,j,Z,q.convert(We),q.convert(Fe),0);let mt=R!==null?Re.get(R).__webglFramebuffer:null;Te.bindFramebuffer(U.FRAMEBUFFER,mt);let Pt=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await rg(U,Pt,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,nt),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,me),U.deleteBuffer(nt),U.deleteSync(Pt),me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,Y=null,$=0){let j=Math.pow(2,-$),Z=Math.floor(E.image.width*j),me=Math.floor(E.image.height*j),be=Y!==null?Y.x:0,De=Y!==null?Y.y:0;ke.setTexture2D(E,0),U.copyTexSubImage2D(U.TEXTURE_2D,$,0,0,be,De,Z,me),Te.unbindTexture()};let ty=U.createFramebuffer(),ny=U.createFramebuffer();this.copyTextureToTexture=function(E,Y,$=null,j=null,Z=0,me=null){me===null&&(Z!==0?(Yr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),me=Z,Z=0):me=0);let be,De,Ce,ze,We,Fe,nt,mt,Pt,Mt=E.isCompressedTexture?E.mipmaps[me]:E.image;if($!==null)be=$.max.x-$.min.x,De=$.max.y-$.min.y,Ce=$.isBox3?$.max.z-$.min.z:1,ze=$.min.x,We=$.min.y,Fe=$.isBox3?$.min.z:0;else{let Nn=Math.pow(2,-Z);be=Math.floor(Mt.width*Nn),De=Math.floor(Mt.height*Nn),E.isDataArrayTexture?Ce=Mt.depth:E.isData3DTexture?Ce=Math.floor(Mt.depth*Nn):Ce=1,ze=0,We=0,Fe=0}j!==null?(nt=j.x,mt=j.y,Pt=j.z):(nt=0,mt=0,Pt=0);let _t=q.convert(Y.format),Be=q.convert(Y.type),Et;Y.isData3DTexture?(ke.setTexture3D(Y,0),Et=U.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(ke.setTexture2DArray(Y,0),Et=U.TEXTURE_2D_ARRAY):(ke.setTexture2D(Y,0),Et=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,Y.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,Y.unpackAlignment);let ht=U.getParameter(U.UNPACK_ROW_LENGTH),Tn=U.getParameter(U.UNPACK_IMAGE_HEIGHT),Tr=U.getParameter(U.UNPACK_SKIP_PIXELS),An=U.getParameter(U.UNPACK_SKIP_ROWS),Ho=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,Mt.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Mt.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,ze),U.pixelStorei(U.UNPACK_SKIP_ROWS,We),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Fe);let Rt=E.isDataArrayTexture||E.isData3DTexture,Dn=Y.isDataArrayTexture||Y.isData3DTexture;if(E.isDepthTexture){let Nn=Re.get(E),fn=Re.get(Y),_n=Re.get(Nn.__renderTarget),hu=Re.get(fn.__renderTarget);Te.bindFramebuffer(U.READ_FRAMEBUFFER,_n.__webglFramebuffer),Te.bindFramebuffer(U.DRAW_FRAMEBUFFER,hu.__webglFramebuffer);for(let Es=0;Es<Ce;Es++)Rt&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Re.get(E).__webglTexture,Z,Fe+Es),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Re.get(Y).__webglTexture,me,Pt+Es)),U.blitFramebuffer(ze,We,be,De,nt,mt,be,De,U.DEPTH_BUFFER_BIT,U.NEAREST);Te.bindFramebuffer(U.READ_FRAMEBUFFER,null),Te.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(Z!==0||E.isRenderTargetTexture||Re.has(E)){let Nn=Re.get(E),fn=Re.get(Y);Te.bindFramebuffer(U.READ_FRAMEBUFFER,ty),Te.bindFramebuffer(U.DRAW_FRAMEBUFFER,ny);for(let _n=0;_n<Ce;_n++)Rt?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Nn.__webglTexture,Z,Fe+_n):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Nn.__webglTexture,Z),Dn?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,fn.__webglTexture,me,Pt+_n):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,fn.__webglTexture,me),Z!==0?U.blitFramebuffer(ze,We,be,De,nt,mt,be,De,U.COLOR_BUFFER_BIT,U.NEAREST):Dn?U.copyTexSubImage3D(Et,me,nt,mt,Pt+_n,ze,We,be,De):U.copyTexSubImage2D(Et,me,nt,mt,ze,We,be,De);Te.bindFramebuffer(U.READ_FRAMEBUFFER,null),Te.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Dn?E.isDataTexture||E.isData3DTexture?U.texSubImage3D(Et,me,nt,mt,Pt,be,De,Ce,_t,Be,Mt.data):Y.isCompressedArrayTexture?U.compressedTexSubImage3D(Et,me,nt,mt,Pt,be,De,Ce,_t,Mt.data):U.texSubImage3D(Et,me,nt,mt,Pt,be,De,Ce,_t,Be,Mt):E.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,me,nt,mt,be,De,_t,Be,Mt.data):E.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,me,nt,mt,Mt.width,Mt.height,_t,Mt.data):U.texSubImage2D(U.TEXTURE_2D,me,nt,mt,be,De,_t,Be,Mt);U.pixelStorei(U.UNPACK_ROW_LENGTH,ht),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Tn),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Tr),U.pixelStorei(U.UNPACK_SKIP_ROWS,An),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Ho),me===0&&Y.generateMipmaps&&U.generateMipmap(Et),Te.unbindTexture()},this.initRenderTarget=function(E){Re.get(E).__webglFramebuffer===void 0&&ke.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?ke.setTextureCube(E,0):E.isData3DTexture?ke.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?ke.setTexture2DArray(E,0):ke.setTexture2D(E,0),Te.unbindTexture()},this.resetState=function(){S=0,A=0,R=null,Te.reset(),W.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Xn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=it._getDrawingBufferColorSpace(e),t.unpackColorSpace=it._getUnpackColorSpace()}};var{sin:xo,PI:ch,min:Uf,max:go}=Math,nr=(n,e,t,i,s)=>G((n-e)/t)*(1-G((n-i)/s)),Vi=6.72,Ff=48;function us(n,e){let t=n-(e?0:.47),i=nr(t,.15,.53,.97,.42),s=nr(t,.78,.18,1.55,.31),r=G((n-2.49)/1.21),o=xo(r*ch),a=e?nr(n,1.81,.31,2.27,.28):0,c=nr(n,3.78,.39,4.85,.46),l=nr(n,e?2.22:2.61,.76,5.02,.71),h=nr(n,e?5.22:5,.59,6.13,.8),u=G((t-.73)/.21),f=e?2.22:4.77,d=G((t-.68)/.12)*(1-G((n-f+.16)/.16)),m=1-G((t-1.47)/.39);return{u:t,raise:i,chew:s,gather:r,walk:o,dab:a,wipe:c,turn:l,shy:h,bitten:u,cream:d,plate:m}}function Bg(n,e){e>=.68&&(n.mochiCream=e<2.22),e>=1.15&&(n.cream=e<4.77),e>=4.77&&(n.wiped=!0)}function kg(n,e,t){let i=n.name==="mochi",s=i?1:-1,r=n.node,{u:o,raise:a,chew:c,gather:l,walk:h,dab:u,wipe:f,turn:d,shy:m,plate:x}=us(e,i),g=xo(t*2.26+s),p=xo(ch*l*7)*h,y=xo(13*o)*c,v=nr(o,.86,.23,1.35,.46);n.root.rotation.set(.035*a,s*(.23+.35*h-.07*f-.31*m),s*(-.036*d+.076*m)+.058*p+.016*g,"ZXY"),n.model.position.y=-1+.057*Math.abs(p)+.015*g+.018*y+.036*v-.033*m,r.Head.rotation.set(.028+.228*a-.206*v+.055*y+.192*m+(i?-.055:.074)*f,s*(.042+.51*d-.39*m+.08*l),s*(-.065-.155*d+.13*m+.04*g+.046*y),"YXZ");let _=a>.85||v>.68||!i&&f>.59||m>.74||u>.64;r.Lids.visible=_,r.EyeL.visible=r.EyeR.visible=!_,r.Flush.visible=m>.065||v>.54||!i&&f>.6,r.Flush.position.z=.366+.048*go(m,v,f),r.Smile.scale.y=1+.39*a+.28*y,r.BrowL.rotation.z=i?d*.35:-m*.21,r.BrowR.rotation.z=-r.BrowL.rotation.z*.61;for(let M of[-1,1]){let S=M<0?r.LegL:r.LegR;S.rotation.x=M*.58*p,S.position.y=.464+.081*go(0,M*p);let A=M<0?r.ArmL:r.ArmR;A.rotation.set(-.22-.11*g-M*.48*p,0,M*(.11+.09*h)),A.position.set(M*.356,.906,0),A.scale.setScalar(1);let R=i&&M>0?d*(1-h):0,b=go(x,R,m);if(b>0){let w=m*.9,I=new V(M*(.345-.04*w),.713+a*.145+.29*R+.484*w,.445+w*.068);I.sub(A.position);let D=new Ut().setFromUnitVectors(new V(M*.147,-.274,.168).normalize(),I.clone().normalize());A.quaternion.slerp(D,b),A.scale.setScalar(1+(Uf(1.46,I.length()/.354)-1)*b)}}n.dish&&(n.dish.visible=x>.001,n.dish.scale.setScalar(go(.001,x)),n.dish.position.set(0,.744+.137*a,.696-.107*a),n.dish.rotation.x=.197-.18*a)}function zg(n,e,t){let{dab:i,wipe:s}=us(t,!0),r=go(i,s);if(!r||!n||!e)return;let o=i>0,a=o?-1:1,c=o?n.node.ArmL:n.node.ArmR,l=o?n.node.Head:e.node.Head,h=o?(t-2.08)*5:(t-4.14)*2.35,u=.089*xo(ch*h),f=l.localToWorld(new V(-.034+u,.394-.045*xo(ch*h*2),.709)),m=c.parent.worldToLocal(f).sub(c.position),x=m.length(),g=Uf(.385,go(0,x-.48));if(x>1.14)return;let p=new Ut().setFromUnitVectors(new V(.147*a,-.274,.168).normalize(),m.normalize());c.position.addScaledVector(m,r*g),c.scale.setScalar(c.scale.x+(Uf(1.48,(x-g)/.35387)-c.scale.x)*r),c.quaternion.slerp(p,r)}var{sin:Na,cos:Of,PI:yA,max:uh,min:Hg,exp:Vg}=Math,Ua=n=>Hg(1,uh(0,n));function yo(n){return n=Ua(n),n*n*(3-2*n)}var hh=n=>1-(1-Ua(n))**3,La=[.91,1.895,2.88],$n=[4.64,4.94,5.24,5.54],ir=.87,Bf=5.84,_o=.345,Da=[[-.51,-.01],[-.17,-.11],[.17,-.11],[.51,-.01]];function Fa(n,e,t){return[50+n*100/4.1,50-((e-1.19)*Of(_o)-t*Na(_o))*100/4.1]}function vo(n){return Fa(Da[n][0],2.47,Da[n][1])}function kf(n,e){let t=hh((n.age-$n[e])/.135),{strength:i}=du(n,e);if(!["assembling","lit","blowing"].includes(n.phase))return 0;if(n.reduced)return i;let s=n.age;return t*i*(1+.055*Na(16*s+e*3.25)+.041*Of(23*s-e)+.45*Vg(-uh(0,s-$n[e])*9))}function fh(n){if(n.chapter!=="cake"||!["assembling","lit","blowing"].includes(n.phase))return{shade:0,warmth:0};let e=yo((n.age-3.18)/1.35)*(n.phase==="blowing"?1-yo((n.blowTime-.16)/1.22):1),t=0;for(let i=0;i<4;i++)t+=kf(n,i)*.25;return{shade:e,warmth:t}}function fs(n,e,t){return n<=0||n>.8?0:Na(n*e)*Vg(-n*t)}function dh(n){let e=-.41*(1-yo(n/4.36)),t=-.88*(1-hh(n/.51))-La.reduce((a,c)=>a+.034*fs(n-c,26,13),0),i=.16+t,s=La.map((a,c)=>{let l=n-a,h=Ua(1+l/.58),u=(2.06-.19*c)*(1-h*h),d=1-.158*(fs(l,24,11)+.25*fs(l-.985,23,13)),m=hh((l-.055)/.395),x=l-.985,g=hh(x/.174),p=fs(x,22,12),y=i+u,v=y+.36*d;return i=v+.16*(1.4-.4*g)*(1-p*.085),{u:h,height:u,y,sy:d,sx:1/Math.sqrt(d),lean:(c===1?-.068:.046)*(1-h),fillingY:v,spread:m,squeeze:g,bulge:1+p*.043,compression:1-p*.085}}),r=yo((n-2.94)/.72),o=1-(1-yo((n-3.66)/1.95))**1.45;return{plate:t,layers:s,tilt:e,coat:r,pour:o}}function ph(n,e){let t=n-3.39-[.47,.31,.14,0,.052,.203,.377,.533][e],i=Ua(1+t/.39),s=c=>c<0||c>1?0:4*c*(1-c),r=1.36*(1-i*i)+.118*s(t/.22)+.022*s((t-.22)/.096),o=.245*fs(t,43,21)+.09*fs(t-.22,49,27),a=(e%2?1:-1)*(.34*(1-i)+.26*fs(t,23,8));return{lift:r,wobble:a,squash:o,drop:i}}function mh(n,e){let t=n-4.07-e*.092,i=Ua(1+t/.46);return{u:i,lift:.96*(1-i*i)-.047*fs(t,33,15)}}var lh=n=>{let e=Na(n*19.34+1)*19864.7;return e-Math.floor(e)};function gh(n,e,t){La.forEach((i,s)=>{let r=n-i;if(!(r<0||r>.93))for(let o=0;o<(e?16:30);o++){let a=181*s+o,c=(lh(a)-.5)*3.93,l=.36+lh(a+33)*1.37,h=.65+lh(a+72)*1.94,u=.058+s*.52,f=(h+Math.sqrt(h*h+30*u))/15,d=1.259+l*Hg(r,f)+l*.21*uh(0,r-f),m=r<=f?u+h*r-7.5*r*r:d<1.58?uh(0,(r-f)*(.96-7.5*(r-f))):-(r-f)*3,x=(.008+.018*lh(a+105))*(1-yo((r-f-.042)/.205));x>5e-4&&t(Na(c)*d,.18+m,Of(c)*d,x,a,r)}})}var{PI:Gi,sin:rr,cos:OM,min:Gg,max:sr,abs:BM}=Math,Oa=n=>sr(0,Gg(1,n)),Ba=.54,jn=2.23;function Wg(n){return n=Oa(n),n-.029*rr(6*Gi*n)-.021*rr(Gi*n)}function Xg(n,e,t){let i=e-n.x,s=t-n.y,r=Oa(s/n.length),o=Wg(r),a=BM(i)>sr(18,s*1.22),c=sr(-1,Gg(1,(n.u-.5)*2.7+i/n.size*4.6));return{depth:o,across:a,grip:c,done:r>=1&&!a,x:Oa(n.u+i/n.size),y:Oa(n.v+s/n.size)}}function qg(n,e){let t=G((n-.717)/.204),i=n<Ba?n/Ba:1,s=Wg((n-.897)/.404),r=i-G((n-Ba)/.275)+s-G((n-1.301)/.314),o=(e.tool?.grip||0)*(1-G((n-.525)/.22)),a=Gi/4*t+o*.348,c=rr(Gi*Oa(r)),l=1.778-1.592*r+.194*rr(Gi*t)+.295*G((n-1.54)/.148);return{angle:a,lift:l,travel:r,down:i,second:s,turn:t,x:.23*o,z:.033*c,rock:.086+.047*c+.047*(1-r),cream:G((n-.12)/.23),size:G(n/.082)*(1-G((n-1.526)/.164))}}function zf(n){let e=G((n-1.545)/(jn-1.545));return{slide:e,lift:.085*e+.14*rr(Gi*e),gap:.036*G((n-.91)/.414)*(1-e)}}function Hf(n){let e=n.shareTime??0;return{tuck:G((e-1.89)/1.47),float:n.reduced?0:rr(e*2.53)*.029*G(e/.7)}}function Yg(n,e){let t=new tn({color:16774875,roughness:.46}),i=new At,s=new Xs(1,11,7);for(let[c,l,h,u,f]of[[1.24,.072,.019,.126,.034],[1.32,.047,.025,.061,.045],[1.423,.028,.015,.048,.083],[.98,.046,.022,.087,.02],[1.19,.07,-.024,.108,.041],[1.375,.063,-.022,.079,.05]]){let d=new je(s,t);d.position.set(c,l,h),d.scale.set(u,f,.03),i.add(d)}n.Knife.add(i);let r=new Ht({color:7090206}),o=new hi(1,1,1),a=[0,Gi/4].map(c=>{let l=new At;l.rotation.y=c;let h=()=>{let u=new je(o,r);return l.add(u),u};return e.add(l),{group:l,top:h(),face:h(),lip:h()}});return{dab:i,seams:a}}function Zg(n,e,t){let{dab:i,seams:s}=n.bakery.tools,r=n.node.Knife;if(t<=0||t>=jn){r.visible=!1;for(let{group:a}of s)a.visible=!1;return}let o=qg(t,e);r.visible=o.size>.001,r.position.set(o.x,o.lift,o.z),r.rotation.set(0,o.angle-Gi/2,o.rock,"YXZ"),r.scale.setScalar(sr(.001,o.size)),i.visible=o.cream>0,i.scale.set(1,sr(.001,o.cream),sr(.001,o.cream));for(let[a,c]of s.entries()){let l=a?o.second:o.down,h=G(l/.23),u=sr(.001,(l-.078)*1.54),{group:f,top:d,face:m,lip:x}=c;f.visible=l>.026,d.scale.set(.025,.016,1.26*h),d.position.set(0,1.697,.63*h),x.scale.set(.024,.08*h,.117),x.position.set(0,1.65,1.267),x.visible=l>.21,m.visible=l>.09,m.scale.set(.027,u,.046),m.position.set(0,1.625-.5*u,1.318)}}function Kg(n){let e=document.createElement("div");e.className="cut-art",e.setAttribute("aria-hidden","true"),e.innerHTML=`<svg viewBox="0 0 100 100">
   <defs>
    <linearGradient id="goldEdge" x2="0" y2="1">
      <stop stop-color="#97512a"/><stop offset=".35" stop-color="#ffeb94"/>
      <stop offset=".75" stop-color="#c5782b"/><stop offset="1" stop-color="#fff4c7"/>
    </linearGradient>
    <linearGradient id="enamel" x2="0" y2="1">
      <stop stop-color="#ad284d"/><stop offset=".25" stop-color="#ffafbb"/>
      <stop offset=".6" stop-color="#ed4a70"/><stop offset="1" stop-color="#972643"/>
    </linearGradient>
   </defs>
   <g fill="none" stroke="#74321c" stroke-linecap="round" stroke-width=".69">
    <path pathLength="1" d="M50 38.5 L50 84"/>
    <path pathLength="1" d="M50 38.5 L72.6 46.2 L72.6 80"/>
   </g>
   <g class="steel" fill="url(#goldEdge)">
    <path d="M0 0Q2 -4 9 -4.4H35V0Z"/><rect x="34" y="-5" width="3" height="5.8" rx="1"/>
    <rect x="36" y="-4.7" width="17" height="5" rx="2.2" fill="url(#enamel)"/>
    <rect x="52" y="-4.8" width="3" height="5.4" rx="1.5"/>
    <path class="clotted" d="M23 -.8Q26 -2 29 -.7Q31 -2 33 0Q32 2 31 1Q28 0 23 .3Z" fill="#fff7da"/>
   </g>
  </svg>`,n.append(e);let t=e.querySelector(".steel"),i=e.querySelector(".clotted"),s=e.querySelectorAll("path[pathLength],path[pathlength]");return r=>{let o=r.cutTime,a=qg(o,r),{slide:c,lift:l}=zf(o),{float:h,tuck:u}=Hf(r),f=G((o-jn)/.69),d=n.style;if(d.setProperty("--rise",-u*16-h*23+"%"),d.setProperty("--gift-size",String(1-u*.24)),d.setProperty("--slice-x",9+c*11+"%"),d.setProperty("--slice-y",6+c*7-l*22+"%"),d.setProperty("--retire",String(f)),n.classList.toggle("open-slice",o>=1.55),e.hidden=o<=0||o>jn,e.hidden)return;let[m,x]=Fa(a.x,a.lift,a.z),g=54*rr(a.angle),p=18*OM(a.angle)-22*a.rock;t.setAttribute("transform",`translate(${m} ${x}) rotate(${Math.atan2(p,g)*180/Gi}) scale(${Math.hypot(g,p)/55} 1)`),t.style.opacity=a.size,i.style.opacity=a.cream,s.forEach((y,v)=>y.style.strokeDasharray=(v?a.second:a.down)+" 1")}}var{cos:xh,sin:bo,PI:Mo,min:Vf,max:kM}=Math,Gf=n=>Vf(1,kM(0,n)),ka=n=>n.toFixed(3)+"%",Jg=n=>ka(-n*100*xh(_o)/4.1);function zM(n){function e(d){let m=document.createElement("i");return m.className="part "+d,n.append(m),m.style}let t=e("plate"),i=e("base"),s=e("filling1"),r=e("middle"),o=e("filling2"),a=e("top"),c=e("syrup"),l=[],h=[];function u(d,m){let x=[0,33,50,68,100];m.forEach((g,p)=>{let y=e(d);y.clipPath="inset(0 "+(100-x[p+1])+"% 0 "+x[p]+"%)",y.transformOrigin=[26,39,59,74][p]+"% "+(d==="fruit"?43:31)+"%",l[g]=y})}u("orchard",[5,4,3,2]);for(let d=0;d<4;d++){let m=e("wicks"),x=vo(d)[0];m.clipPath="inset(0 "+ka(96-x)+" 0 "+ka(x-4)+")",h.push(m)}u("fruit",[6,7,0,1]),e("loose-piece");function f(d,m,x,g=1,p=1,y=0){d.opacity=Gf(m),d.transform="translateY("+Jg(x)+") rotate("+y+"rad) scale("+g+","+p+")"}return d=>{let m=dh(d);f(t,d*3.4,m.plate,1,1,m.tilt*.077),m.layers.forEach((x,g)=>{f([i,r,a][g],x.u*7,x.y-.16-.52*g,x.sx,x.sy,x.lean),g!==2&&f([s,o][g],x.spread*6,x.fillingY-.52-.52*g,x.spread*(.856+.144*x.squeeze)*x.bulge,(1.4-.4*x.squeeze)*x.compression)}),c.clipPath="ellipse("+ka(33*m.coat)+" "+ka(15*m.coat+12*m.pour)+" at 50% 39%)",c.transform="translateY("+Jg(m.layers[2].y-1.2)+")",l.forEach((x,g)=>{let p=ph(d,g);f(x,p.drop*5,p.lift,1+p.squash*.5,1-p.squash,p.wobble)}),h.forEach((x,g)=>{let p=mh(d,g);f(x,p.u*5,p.lift)})}}function HM(n,e,t,i,s){let r=Gf(i),o=r*r*(3-2*r),a=t<2?-1:1,c=bo(Mo*r)**2,l=(t===0||t===3?1:.6)*s;return[n[0]+(e[0]-n[0])*o+a*l*.077*bo(2*Mo*r)*c,n[1]+(e[1]-n[1])*o-l*.176*c]}function VM(n,e,t,i,s){n.globalAlpha=s;let r=n.createRadialGradient(e,t,0,e,t,i);r.addColorStop(0,"#fffbe0"),r.addColorStop(.18,"#ffda5c"),r.addColorStop(.42,"#ff962667"),r.addColorStop(1,"#ff773000"),n.fillStyle=r,n.fillRect(e-i,t-i,i*2,i*2),n.beginPath();for(let o=0;o<8;o++){let a=o*Mo/4,c=i*(o%2?.09:.59);n.lineTo(e+c*bo(a),t+c*xh(a))}n.fillStyle="#fffce3",n.fill()}function GM(n,e,t,i,s){let r=1+(s-$n[t])/ir;if(r<0||r>1.32)return;let[o,a]=vo(t),c=[i.left+i.width*.5,i.top+i.height*.5],l=[e.left+o*e.width/100,e.top+a*e.height/100],h=Vf(e.width,innerHeight*.5),u=x=>HM(c,l,t,x,h),f=Gf(1-(r-1)*3.1);for(let x=29;x>=0;x--){let g=r-x*.011;if(g<0||g>1)continue;let[p,y]=u(g),v=(1-x/30)*f;n.globalAlpha=v*.9,n.fillStyle=x%3?"#ffcf65":"#fffdeb",n.beginPath(),n.arc(p,y,.32+2.55*v,0,Mo*2),n.fill();let _=47*x+14*t;n.fillRect(p+bo(_)*x*.45,y+xh(_)*x*.66,1.6,1.6)}let[d,m]=u(r);if(VM(n,d,m,h*(r<1?.06:.11),f),r>=1)for(let x=0;x<10;x++){let g=2*Mo*x/10+t,p=(1-f)*h*(.053+.051*bo(x*8)**2);n.globalAlpha=f,n.fillStyle="#ffe393",n.fillRect(d+xh(g)*p,m+bo(g)*p,1.75,1.75)}}function $g(n,e){let t=zM(e),i=Array.from(document.querySelectorAll(".fireflies i")),s=document.createElement("canvas");s.className="candle-trails",s.setAttribute("aria-hidden","true"),s.hidden=!0,document.body.append(s);let r,o,a=-1;return c=>{let{age:l,reduced:h,phase:u}=c,f=c.chapter==="cake",d=f&&u==="assembling",m=!n.classList.contains("live"),{shade:x,warmth:g}=fh(c),p=[x.toFixed(3),g.toFixed(2),f].join("/");p!==o&&(o=p,document.body.style.setProperty("--evening",x.toFixed(3)),document.body.style.setProperty("--candlelight",g.toFixed(2))),d&&m&&t(l);let y=d?$n.reduce((R,b)=>R+ +(l>=b-ir),0):0;a!==y&&(i.forEach((R,b)=>R.classList.toggle("flying",b<y)),a=y);let v=l>=$n[0]-ir;if(!d||h||!(v||m&&l>.9)){s.hidden=!0;return}if(r??=s.getContext("2d"),!r)return;let _=n.getBoundingClientRect(),M=Vf(devicePixelRatio||1,c.limited?1:1.75,Math.sqrt(25e5/(innerWidth*innerHeight))),S=Math.round(innerWidth*M),A=Math.round(innerHeight*M);(s.width!==S||s.height!==A)&&(s.width=S,s.height=A),s.hidden=!1,r.setTransform(M,0,0,M,0,0),r.clearRect(0,0,innerWidth,innerHeight),r.globalAlpha=1,m&&gh(l,c.limited,(R,b,w,I,D,L)=>{let[k,F]=Fa(R,b,w),P=I*_.width/4.1;r.fillStyle=["#f1ac59","#ffce79","#ffdfaf"][D%3],r.beginPath(),r.ellipse(_.left+k*_.width/100,_.top+F*_.height/100,P*1.3,P,D+17*L,0,Mo*2),r.fill()}),v&&i.forEach((R,b)=>GM(r,_,b,R.getBoundingClientRect(),l))}}var{sin:ds,PI:Wf,max:WM,min:XM}=Math,ps=2.88,za=.86,jg=4.09,or=5.84;function Qg(n){let e=(d,m)=>G((n-d)/(m-d)),t=e(0,.56)-e(1.24,1.92),i=e(.09,.55)-e(1.05,1.64),s=e(.54,.8)-e(.89,1.12),r=.59-.58*e(.36,.67)+.92*e(.68,.86)-.92*e(.9,1.08)+.58*e(1.18,1.57),o=e(.815,.91)*(1-e(.92,1.32)),a=e(1.15,1.35)-e(2.8,3.03),l=(n<za?0:ds((n-za)*52)*Math.exp(-13*(n-za)))*1.62+a*(.34*ds(53*n)+.17*ds(36*n)),h=XM(1,WM(0,(n-1.19)/1.78)),u=h*.7+G(h)*.3,f=e(1.93,4.04);return{rest:1-e(0,.68),move:t,focus:i,press:s,aperture:r,flash:o,shake:l,feed:u,develop:f,wheel:t*.84+.19*ds(Wf*e(0,.48))-.11*ds(Wf*e(.4,.73))}}function e0(n,e,t=!1){let{pose:i="cheeks",shot:s=0,step:r}=n,o=r==="idle"?-1:n.t,a=n.prep??ps,c=e<0,l=c?.96:1.08,h=(x,g)=>({action:x,u:Math.max(0,Math.min(1,g)),distance:l});if(t)return h(r==="ready"?"clap":c?"shoot":i,.74);if(a<ps)return c?a<1.41?h("scoop",G((a-.47)/.94)):a<2.48?h("direct",(a-1.41)/1.07):h("shoot",G((a-2.48)/.4)*.49):a<1.12?h("listen",a):a<2.24?h("tidy",(a-1.12)/1.12):(l+=.15*ds(Wf*G((a-2.24)/.62)),h("sway",G((a-2.24)/.64)));if(r==="idle"){let x=a-ps;return h(c?"shoot":i,.49+.14*ds(x*(c?1.89:2.21)))}let u=G((o-2.03)/1.12),f=G((o-1.31)/.85),d=G((o-4.1)/.83);if(l=c?.96-.46*f+.048*d:1.08-.835*u+.215*d,o<1.43)return c?h("shoot",(.49+.51*G(o/.62))*(1-G((o-1)/.43))):h(i,.16+.71*G(o/.71));if(o<4.06)return c?h("study",G((o-1.43)/.74)):o<2.03?h("watch",(o-1.43)/.83):o<3.15?h("walk",u*2.75%1):h("lookPrint",G((o-3.15)/.52));let m=o-4.06-(c?.15:0);return m<.58?h("jump",m/.58):o<or?h(c||s%2===0?"clap":"star",(m-.58)*2.2%1):h(c?"proud":"rosy",.48+.085*ds(o*1.9))}function t0(n,e,t){let i=n.t,s=G((i-1.48)/.6)*(1-G((i-3.82)/.28)),r=G((i-2.78)/.64);return{x:t.x-.253*t.width+r*((e.x+t.x)*.5-t.x+.253*t.width),y:t.y+(.166-.015*r)*t.width,width:t.width*.238*s,angle:-.22+.36*r}}var{sin:Wt,cos:Qn,PI:Xf,min:qM,max:RA}=Math,yh=2*Xf,YM=(n,e,t)=>n+(e-n)*t;function _h(n,e){for(let[t,i]of e)n.addColorStop(t,i);return n}function ar(n,e,t=0,i=!1,s=null){let r=n.canvas.width;s||(n.setTransform(r/400,0,0,r/400,0,0),n.clearRect(0,0,400,400),n.translate(200,213-16*e)),n.rotate((i?-.23:.13)+.06*Wt(t*1.08));let o=.93-.62*e+.042*Qn(t*.93),a=(f,d,m)=>[f,Qn(o)*d-Wt(o)*m],c=.65+.35*e;n.scale(c,c),n.save();let l=s?.scatter||0;n.globalAlpha*=1-G(l*1.8);for(let f of[-.18,1,2.17,2.82,4.36,5.45]){n.save(),n.rotate(f);let d=(166+19*Wt(13*f))*(.61+.39*G(e*1.65)),m=_h(n.createLinearGradient(0,-20,0,25),[[0,"#7db27c"],[.49,"#6a9c74"],[.51,"#4c7964"],[1,"#9eb674"]]);n.beginPath(),n.moveTo(0,0),n.bezierCurveTo(58,-37,d-15,-28,d,-6),n.bezierCurveTo(d-40,12,d-54,53,0,0),n.fillStyle=m,n.fill(),n.beginPath(),n.moveTo(24,0),n.quadraticCurveTo(d*.75,6,d-3,-6),n.strokeStyle="#e6f3b095",n.lineWidth=2,n.stroke(),n.restore()}n.restore();function h(){let f=(.01+G((e-.46)/.42))*(1-.995*G(l*1.95)),[d,m]=a(0,0,29);n.save(),n.translate(d,m),n.scale(f,f*Qn(o));let x=_h(n.createRadialGradient(-4,-3,2,0,0,36),[[0,"#ffdb6e"],[.56,"#ffad38"],[1,"#b64123"]]);n.fillStyle=x,n.beginPath(),n.arc(0,0,35,0,yh),n.fill();for(let g=0;g<59;g++){let p=g*2.39996,y=Math.sqrt(g)*4.9;n.beginPath(),n.arc(Qn(p)*y,Wt(p)*y+3,3.6,0,yh),n.fillStyle="#b442169c",n.fill(),n.beginPath(),n.arc(Qn(p)*y,Wt(p)*y,3.6,0,yh),n.fillStyle=g%3?"#fff5a6":"#ffdf4f",n.fill()}n.restore()}let u=[];for(let f=0;f<4;f++){let d=[10,9,8,7][f];for(let m=0;m<d;m++){let x=yh*m/d+.775*f+.035*Wt(m*27)+.08*e,g=G((e-f*.132-.064*(.5+.5*Wt(m*7+f)))/.536),p=YM(.12+f*.043,1.84-f*.232,g)+.038*Wt(m+t*1.5),y=(145-f*22)*(1+.074*Wt(m*8+f)),v=y*Wt(p)+8,_=y*.75*Qn(p)+16+f*5,M=(.45+.037*f)*y*(.75+.25*g),S=f*12+5*Wt(x-.08*e);u.push({a:x,phase:g,radius:y,length:v,rise:_,width:M,row:f,depth:S})}}u.push({depth:42,center:!0}),u.sort((f,d)=>f.depth-d.depth);for(let f of u){let _=function(D,L,k=0){let F=g*D+x*.135*Wt(Xf*D),P=p*D+x*(.23*Wt(Xf*D)+L*L*.19+k),z=y*(L+.09*D*D);return a(Qn(d)*F-Wt(d)*z,Wt(d)*F+Qn(d)*z,P)};if(f.center){h();continue}let{a:d,phase:m,radius:x,length:g,rise:p,width:y,row:v}=f;if(n.save(),l){let D=G((l-.069*v-.07*(1+Wt(5*d)))/.645),L=d+1.09*D;n.translate(D*(480+250*Qn(d*3))*Qn(L),D*186*Wt(L)-D*D*96),n.rotate(D*(1.6+Wt(3*d+t))),n.scale(1-.62*D,1-.48*D),n.globalAlpha*=1-G((D-.42)/.57)}let M=_(.02,0),S=_(1,0),A=(s?.hue??(i?8:333))+14*m+3*Wt(d)+2*v,R=6*Qn(d+1.1)-1.85*v,b=D=>"hsl("+A+",88%,"+qM(98,D+R)+"%)",w=_h(n.createLinearGradient(...M,...S),[[0,b(32)],[.34,b(46)],[.66,b(66)],[.91,b(83)],[1,b(94)]]);n.beginPath(),n.moveTo(...M),n.bezierCurveTo(..._(.3,-.39),..._(.48,-1.17),..._(.8,-.91)),n.bezierCurveTo(..._(.97,-.79,.04),..._(1.09,-.34,.02),..._(.986,0,-.005)),n.bezierCurveTo(..._(1.12,.29),..._(.95,.91,.035),..._(.76,.96)),n.bezierCurveTo(..._(.44,1),..._(.26,.29),...M),n.fillStyle=w,n.fill();let I=_h(n.createLinearGradient(..._(.7,-.84),..._(.7,.92)),[[0,"#fff9df9e"],[.28,"#fecbad20"],[.56,"#bb003924"],[.89,"#fff5db4d"],[1,"#fff8ddaf"]]);n.fillStyle=I,n.fill(),n.strokeStyle="#fffbdb92",n.lineWidth=1.2,n.stroke();for(let D=-2;D<=2;D++)n.beginPath(),n.moveTo(..._(.31,D*.089)),n.quadraticCurveTo(..._(.53,D*.143),..._(.86,D*.222)),n.strokeStyle="#fff5db2b",n.lineWidth=1,n.stroke();n.restore()}}var{sin:ei,cos:So,min:ms,max:Ha,PI:Wi,hypot:ZM}=Math,Bn=(n,e,t)=>n+(e-n)*t,Xi=4.16,n0=4.64;function qf(n,e=0){let t=(o,a)=>G((n-o)/a),i=(o,a)=>G((e-o)/a),s=t(.54,1.18),r=i(2.08,2.56);return{arrive:s+.086*ei(Wi*t(1.27,.82)),light:t(0,.62)*(1-t(1.31,1.03)),walk:t(1.35,1.29),peek:t(2.17,.74)*(1-t(3.34,.81)),ready:t(3.45,.71),turn:i(.78,.74),reach:i(0,.85)*(1-i(1.52,.63)),lift:i(1.32,.38),hinge:i(1.56,.62),split:i(1.86,1.38),fly:r,keyFade:1-i(1.55,.46),reveal:i(1.86,.39),flare:i(4.02,.62)}}var KM=(n,e)=>G((n-.96)/1.1)*(1-G(e/1.52));function i0(n,e,t,i,s,r,o){let a=ms(t*.5-r*.45,s*.465+r*.43),c=e>0?G(ms(1,n.walk*1.16)):n.walk,l=Bn(e>0?-r*.54:t+r*.54,i[0]-e*a,c),h=i[1]+s*.274+.049*r*ei(c*Wi),u=e>0?n.peek:n.reach;if(l=Bn(l,i[0]-e*r*(e>0?.349:.645),u),h=Bn(h,i[1]+s*.064+r*(e>0?.211:.015),u),o>2.55){let f=G((o-2.55)/.86);l=Bn(l,i[0],f),h=Bn(h,i[1]+.093*s,f)-ei(Wi*f)*s*.43,r*=1-.999*f}return{x:l,y:h,width:r}}function JM(n,e,t,i){let{x:s,y:r,width:o,action:a,u:c}=e,l=a==="haul"?So(4*Wi*c):ei(i*1.72)*.34,h=n.reach,u=Bn(-.24-.091*l,.115,h),f=o*Bn(.74,.81,h),d=s-o*.122-.65*f*So(u),m=r+o*(a==="sad"?.186:.108)-.029*o*l-.65*f*ei(u);return{x:Bn(d,t.left+t.width*.5,h),y:Bn(m,t.top+t.width*.571,h),length:f,angle:u,twist:n.turn*Wi,opacity:n.keyFade,pitch:-.81*h,depth:Bn(o*1.94,t.width*.139,h)}}function s0(n,e){let t=0,i=0;for(;t<ms(n.length,e.length)&&n[t]===e[t];)t++;for(;i<ms(n.length,e.length)-t&&n.at(-1-i)===e.at(-1-i);)i++;let s=e.slice(t,e.length-i);if(s){let r=new Set;return Array.from(e,(o,a)=>{let c=(Number(o)+[0,2,4,6][a])%10;for(;r.has(c);)c=(c+1)%10;return r.add(c),{tone:c,digit:+o,index:a,erase:!1}}).slice(t,t+s.length)}return Array.from(n.slice(t,n.length-i),(r,o)=>({index:n.length-i-o-1,erase:!0}))}function r0(n){let e=y=>document.querySelector(y),t=e(".lock"),i=e("#beacon"),s=e("#flatKey"),r=e("#threshold"),o=e("#skipIntro"),a=e("#lock form"),c=r.getContext("2d"),l=document.createElement("img"),h=!1,u=-1,f,d,m=(y,v,_)=>y.style.setProperty("--"+v,String(_));function x(y,v,_){let M=n.lockCue=qf(y,v),S=n.attention,A=S&&n.elapsed-S.at<2.2&&!n.reduced?1:0,R=1-Math.exp(-_*8);if(n.px+=((A?S.x/innerWidth*2-1:0)-n.px)*R,n.py+=((A?S.y/innerHeight*2-1:0)-n.py)*R,m(t,"pan",n.px*22+"%"),m(t,"rise",n.py*19+"%"),m(t,"facing",n.px*8+"deg"),m(t,"lift",n.py*-7+"deg"),d===y&&!v)return;d=y;let b=M.ready*(1-G(v/.48));a.inert!==(!!v||!M.ready)&&(a.inert=!!v||!M.ready),m(a,"ready",b),o.hidden=!!n.reduced||!v&&y>=Xi,!o.hidden&&o.textContent!==(v?"Skip flight":"Skip intro")&&(o.textContent=v?"Skip flight":"Skip intro"),m(t,"approach",M.arrive),m(t,"halo",M.light),m(t,"part",M.split*121+"%"),m(t,"swing",M.split*40+"deg"),m(t,"openGlow",M.reveal),m(t,"catch",M.lift),document.body.style.setProperty("--sunrise",String(KM(y,v))),m(t,"bodyAlpha",1-G((v-2.65)/.44)),m(t,"beamScale",.044+G(y/1.54)*1.32),m(t,"beamY",(-1+G(y/1.54))*11+"vh"),t.classList.toggle("released",M.lift>.6),!h&&y>=1.6&&(l.src=n.gardenURL,h=!0),v>0&&c&&!f&&(f=$M(()=>document.createElement("canvas"))),v>0&&(e("#flare").style.opacity=String(M.flare*.88))}function g(y,v){let _=t.getBoundingClientRect(),M=n.lockCue,S=n.key=JM(M,n.cast.cocoa,_,y);if(s.style.width=S.length*1.32+"px",s.style.transform="translate3d("+S.x+"px,"+S.y+"px,0) rotate("+S.angle+"rad) rotateY("+S.pitch+"rad) rotateX("+S.twist+"rad) translate(-4.545%,-50%)",s.style.opacity=S.opacity,s.hidden=t.classList.contains("live")||S.opacity===0||!M.walk,i.hidden=M.light===0,!c||!M.reveal||u>=0&&v-u<.027)return;u=v,r.hidden=!1;let A=innerWidth,R=innerHeight,b=ms(window.devicePixelRatio||1,n.limited?1:1.5,1560/Ha(A,R));(r.width!==Math.round(A*b)||r.height!==Math.round(R*b))&&(r.width=Math.round(A*b),r.height=Math.round(R*b)),c.setTransform(b,0,0,b,0,0),jM(c,A,R,M,_,l,v,f)}function p(){f=null,r.width=r.height=1,l.removeAttribute("src")}return{begin:x,paint:g,dispose:p}}function $M(n){return[0,1,2].map(e=>{let t=n();t.width=t.height=256;let i=t.getContext("2d");if(e<2)ar(i,e?.89:1,1.5,e===1);else{let s=i.createLinearGradient(0,76,0,180);for(let[r,o]of[[0,"#c7d887"],[.48,"#78a978"],[.51,"#578a70"],[1,"#a8bf7c"]])s.addColorStop(r,o);i.fillStyle=s,i.beginPath(),i.moveTo(0,128),i.bezierCurveTo(88,40,136,71,256,128),i.bezierCurveTo(163,191,86,206,0,128),i.fill()}return t})}function jM(n,e,t,i,s,r,o,a){let c=i.fly,l=ms(e,t),h=l*.54,u=Bn(s.left+s.width/2,e/2,c),f=Bn(s.top+s.width*.59,t*.5,c),d=i.reveal*(s.width*(.078+.415*i.split)+ZM(e,t)*G((o-2.48)/1.06));if(n.clearRect(0,0,e,t),n.save(),n.beginPath(),n.arc(u,f,d,0,Wi*2),n.clip(),n.fillStyle="#ffecd4",n.fillRect(0,0,e,t),r?.naturalWidth){let g=Ha(e*1.7,t)*(1+c*.18),p=g*r.naturalWidth/r.naturalHeight;n.drawImage(r,u-p*.5,f-g*(.61+.19*c),p,g)}let m=n.createRadialGradient(u,f,0,u,f,l*.6);m.addColorStop(0,"#fffce6"),m.addColorStop(.36,"#ffe7a589"),m.addColorStop(1,"#ffbf9300"),n.fillStyle=m,n.fillRect(0,0,e,t);let x=c*6.91;for(let g=6;g>=0;g--){let p=1.56+g*.83-x;if(p<.14)continue;let y=h/p;n.save(),n.globalAlpha=G((p-.14)/.45)*ms(1,1.92/p),n.translate(u+ei(c*Wi*2+g*.58)*y*.116,f+So(c*5+g)*y*.082),n.scale(y,y),n.rotate(.096*ei(o*.6+g));for(let v of[-1,1]){n.save(),n.scale(v,1),n.strokeStyle="#ac954f",n.lineWidth=.012,n.beginPath(),n.moveTo(.88,2),n.bezierCurveTo(.81,.3,1.24,-1.08,-.012,-1.08),n.stroke();for(let _=0;_<24;_++){let M=ms(_/15,1)*1.57,S=.89*ei(M)+ei(2*_+g)*.027,A=-1.06*So(M)+Ha(_-15,0)*.16;if(!(Ha(Math.abs(y*S)-e,Math.abs(y*A)-t)>y*.3)){if(n.save(),n.translate(S,A),n.rotate(M+_*.81+g),n.drawImage(a[2],-.08,-.155,.38,.31),_%3!==1){let R=.214+.126*(.5+.5*So(_*3+g));n.rotate(ei(_*1.29+g)*.73),n.drawImage(a[(_+g)%2],-R*.5,-R*.5,R,R)}n.restore()}}n.restore()}n.restore()}for(let g=0;g<104;g++){let p=.42+(g*3.806+12-x)%10,y=h/p,v=g*2.4+o*.34,_=.5+g%10*.24;n.fillStyle=g%3?"#fffad6db":"#ff8fa9d9",n.beginPath(),n.ellipse(u+y*So(v)*_,f+y*ei(v)*_,y*.019,y*.008,o*2+g,0,Wi*2),n.fill()}if(n.restore(),d<Ha(e,t)){let g=n.createRadialGradient(u,f,d*.68,u,f,d*1.28);g.addColorStop(0,"#fff5cf00"),g.addColorStop(.51,"#fff2c6c4"),g.addColorStop(.55,"#fffadffc"),g.addColorStop(1,"#ffcd7700"),n.fillStyle=g,n.fillRect(0,0,e,t),n.strokeStyle="#fff5d9",n.lineWidth=1.7,n.shadowBlur=18,n.shadowColor="#ffbd40",n.beginPath(),n.arc(u,f,d,0,2*Wi),n.stroke(),n.shadowBlur=0}}var{sin:o0,PI:a0,min:Zf,max:l0,abs:Yf}=Math,c0=n=>l0(-1,Zf(1,n)),wo=(n,e,t,i)=>n+(e-n)*(1-Math.exp(-t*i));function vh(){return{lastInput:0,taps:[0,0],visits:{},petals:0,prints:0,cream:!1,mochiCream:!1,wiped:!1,stumbles:0,helped:!1,shared:[0,0],lastShared:-1/0,secret:!1}}function cr(n){n.friends.lastInput=n.elapsed}function bh(n,e){let t=n.friends;cr(n),(e==="flower"||e==="butterfly")&&t.petals++,t.cue={kind:e,at:n.elapsed,chapter:n.chapter}}function h0(n,e){let t=n.friends;return bh(n,e?"cocoa":"mochi"),t.taps[e]++,!(n.chapter==="wish"||n.chapter==="finale")||n.crossing?.weight>.23||n.farewell||n.cast?.mochi&&!["whisper","hug","help","nestle","sit"].includes(n.cast.mochi.action)||((n.elapsed-t.lastShared>8||t.place!==n.chapter)&&(t.shared=[0,0]),t.place=n.chapter,t.lastShared=n.elapsed,t.shared[e]++,Zf(...t.shared)<3)?!1:(t.shared=[0,0],t.secret=!0,!0)}function u0(n,e){let t=n.friends;return e&&(cr(n),t.visits[n.chapter]=(t.visits[n.chapter]||0)+1,t.shared=[0,0],t.rescueAt=t.helpAt=null,t.cue?.chapter!==n.chapter&&(t.cue=null)),n.camera?.step==="ready"&&(t.prints=l0(t.prints,n.camera.shot||1)),n.phase==="served"&&n.shareTime!=null&&Bg(t,n.shareTime),n.phase==="assembling"&&(t.cream=t.mochiCream=t.wiped=!1),(Yf(n.walk)>.045||n.opening||n.goodbye||n.farewell)&&cr(n),n.crossing?.weight>.23&&(t.shared=[0,0]),t.rescueAt!=null&&(n.crossing?.weight>.26||n.farewell)&&(t.rescueAt=null),!n.reduced&&n.chapter==="wish"&&!t.stumbles&&n.sceneAge>.55&&!n.farewell&&!(n.crossing?.weight>.1)&&Yf(n.walk)<.09&&(t.rescueAt=n.elapsed,t.stumbles++),!n.reduced&&n.chapter==="finale"&&!t.helped&&!n.crossing&&n.elapsed-t.lastInput>5&&(t.helpAt=n.elapsed,t.helped=!0),(n.crossing||Yf(n.walk)>.09)&&(t.helpAt=null),t.rescueAt==null?2:(n.elapsed-t.rescueAt)/1.58}var QM={flower:[["watch","star","cheeks"],["proud","wave","gaze"]],butterfly:[["watch","gaze","star"],["gaze","watch","listen"]],mochi:[["tidy","star","rosy","kiss"],["listen","proud","rosy"]],cocoa:[["cheeks","watch","tidy"],["proud","tidy","rosy","wave"]]};function f0(n,e){let t=n.friends,i=t.cue;if(!i||i.chapter!==n.chapter||n.reduced)return;let s=i.kind==="cocoa"?1:0,r=n.elapsed-i.at-(s===e?0:.28);if(r<0||r>2.06)return;let o=QM[i.kind][e],a=(i.kind==="flower"||i.kind==="butterfly"?t.petals:t.taps[s])-1;return{action:o[a%o.length],u:r/2.06}}function d0(n,e,t){let i=n-11-e*.61;if(!(i<=0))return i<.87?{action:"sit",u:i/.87}:t?{action:"nestle",u:Zf(1,(i-.87)/1.37)}:i>2.17+e*1.9&&i<4.37+e*1.9?{action:e?"stretch":"yawn",u:(i-2.17-e*1.9)/2.2}:i>7&&i<9.2?{action:e?"yawn":"stretch",u:(i-7)/2.2}:{action:"sit",u:1}}function p0(n,e,t,i){let s=e.side<0?1:0,r=n.elapsed,o=e.look??={x:0,y:0,hx:0,hy:0,left:0,right:0,focus:0,blink:0,heat:0,blinkAt:1.28+.87*s,earAt:2.14+1.58*s,glanceAt:0};if(n.reduced)return o;let a=r-o.blinkAt;if(o.blink=G(a/.079)*(1-G((a-.096)/.133)),a>.24){let v=!o.double&&Math.random()<.135;o.double=v,o.blinkAt=r+(v?.116:1.83+s*.57+Math.random()*3.32)}let c=r-o.earAt;c>.56&&(o.earAt=r+2.5+s+.7*Math.random()+Math.random()*4,o.ear=Math.random()>.5);let l=c>0&&c<.56?o0(a0*c/.56)*o0(a0*c/.221):0;o.left=o.ear?0:l,o.right=o.ear?l:0;let h=n.friends,u=r-(h.cue?.at??-100),f=u>=0&&u<1.62,d=s?"cocoa":"mochi";o.heat=wo(o.heat,f&&h.cue.kind===d?.94:0,u<.65?6:3,i),r>=o.glanceAt&&(o.glanceAt=r+1.05+Math.random()*(s?3.27:2.08),o.gx=e.side*(Math.random()<.63?.76:-.56),o.gy=-Math.random()*.9);let m=o.gx,x=o.gy,g=t.action==="whisper"||t.action==="hug";f&&(m=e.side,x=-.06),(t.action==="watch"||f&&h.cue.kind==="butterfly")&&(m=e.side*.8,x=-.96);let p=n.attention;p&&r-p.at<2.3&&(m=c0((p.x-t.x)/(t.width*1.43)),x=c0((p.y-t.y+.17*t.width)/(t.width*1.35))),g&&(m=e.side,x=s?-.29:.16);let y=["catch","sad","rosy","rescue","help","tidy","dive","jump","shoot","nestle","yawn","shy","ears","secret"].includes(t.action);return o.focus=wo(o.focus,y?0:g?.33:1,10,i),o.x=wo(o.x,m,25,i),o.y=wo(o.y,x,24,i),o.hx=wo(o.hx,o.x,s?4.7:6.8,i),o.hy=wo(o.hy,o.y,s?4.4:6,i),o}var{min:qi,max:Ln,abs:eS}=Math;function m0(n,e,t){let{top:i,width:s,left:r}=n,o=r+s/2,a=qi(o,e-o)-.26*s,c=Ln(44,qi(a-22,s*.365,t*.16,e*.26));return{size:c,offset:.26*s+c*.5+Ln(8,qi(42,(a-c)/2)),y:i+s}}function g0(n,e,t,i,s,r,o,a=0,c=null){if(!n?.width||n.top>t*1.34||n.top+n.width*1.2+64<-t*.35)return{x:s,y:r,width:o};let l=n.width,h=n.left+l*.5,u=qi(h,e-h),f=[[n.top+.014*l,n.top+.735*l,.5*l],[n.top+.57*l,n.top+1.19*l,.26*l],[n.top+1.19*l,n.top+1.19*l+64,82]];if(c?.height&&(f[1][1]=n.top+1.19*l,f[2]=[c.top+c.height+4,c.top+c.height+58,82],r-o*.5>=f[1][1]+2&&r+o*.5<=f[2][0]-2))return{x:s,y:r,width:o};let d=0;for(let[x,g,p]of f){let y=Ln(x-r,r-g,0),v=Ln(0,y-.5*o-3),_=r>g&&p===.5*l?.47+a*2.6:.47;d=Ln(d,p+6-v*_)}if(!d)return{x:s,y:r,width:o};o=qi(o,Ln(1,u-d-2));let m=Ln(d+o*.5,qi(u-o*.5-2,(h-s)*i));return{x:h-i*m,y:r,width:o}}function x0(n,e,t,i){let s=Ln(16/t,.045);return i.some(([r,o])=>eS(n-r/100)<=s+.016&&e>=o/100-.076-s&&e<=o/100+s)}function y0(n,e,t,i=!1){let s=Ln(1,n*e),r=i?1.2:n<=650?1.85:1.5;return Ln(.75,qi(t||1,r,Math.sqrt((i?9e5:22e5)/s)))}function _0(n){let e=n,t=0,i=0;return(s,r)=>(s<1||s>190||(t=s>Ln(38,r*1.45)?t+1:Ln(0,t-1),i=s<r+4?i+1:0,(t>=16||i>=240)&&(e=t>=16?Ln(qi(n,1),e-.25):qi(n,e+.125),t=i=0)),e)}function v0(n,e,t){let i=null,s=1/0;for(let r of n){let o=r.getBoundingClientRect();if(o.width<18||o.height<18)continue;let a=Math.abs(e-o.left-o.width/2),c=Math.abs(t-o.top-o.height/2);if(a>Math.max(22,o.width/2)||c>Math.max(22,o.height/2))continue;let l=a*a+c*c;l<s&&(s=l,i=r)}return i}function tS(n,e,t=42){let i=[{x:0,y:0,width:1,shade:0}],s=Math.max(0,e-2.97),r=Math.cos(13*s)*Math.exp(-4.8*s),o=0;for(let a=1;a<=t;a++){let c=a/t,l=.58*Math.exp(-n*2.08)*Math.sin(Math.PI*c)+(.25+.1*Math.sin(e*8))*r*c*c+.11*c;o+=n*Math.cos(l)/t,i.push({x:.009*c*c*n*r,y:o,width:1+.018*Math.sin(l)*c,shade:.18*Math.exp(-c*n*33)+.126*Math.abs(Math.sin(l))})}return i}function b0(n){let e=n?.getContext?.("2d");if(!e)return()=>!1;let t=document.createElement("canvas"),i=t.width=n.width,s=t.height=n.height,r=document.createElement("canvas");r.width=i,r.height=s;let o=r.getContext("2d"),a=t.getContext("2d");if(!a||!o)return()=>!1;let c,l;function h(u,f,d){let m=a.createLinearGradient(0,0,i,s);for(let[y,v]of[[0,"#fcf4e7"],[.54,"#fffefa"],[1,"#ffeeda"]])m.addColorStop(y,v);a.fillStyle=m,a.fillRect(0,0,i,s);let x=u.naturalWidth,g=u.naturalHeight,p=Math.min(x,g);a.drawImage(u,(x-p)/2,(g-p)*.31,p,p,28,28,i-56,i-56),a.save(),a.translate(i/2,s-66),a.rotate(-.035),a.fillStyle="#752847",a.textAlign="center",a.textBaseline="middle",a.font="700 62px Corinthia, cursive",a.fillText(f,0,d?-13:0,i-62),d&&(a.font="32px Delius, cursive",a.fillStyle="#935a44",a.fillText(d,0,39,i-50)),a.restore(),c=u,l=document.fonts?.status}return(u,f,d,m)=>{if(!u?.naturalWidth||!u.naturalHeight||!m.feed)return!1;(u!==c||l!==document.fonts?.status)&&h(u,f,d);let{feed:x,develop:g,t:p}=m,y=tS(x,p);o.drawImage(t,0,0),g<1&&(o.fillStyle="rgba(173,125,99,"+(1-g)+")",o.fillRect(28,28,i-56,i-56),o.fillStyle="rgba(248,217,183,"+.92*(1-g)**2+")",o.fillRect(28,28,i-56,i-56));let v=o.createLinearGradient(0,s*(1-x),0,s);for(let _=1;_<y.length;_++)v.addColorStop((_-1)/(y.length-2),"rgba(65,25,12,"+y[_].shade+")");o.fillStyle=v,o.fillRect(0,0,i,s),e.clearRect(0,0,i,s);for(let _=1;_<y.length;_++){let M=y[_-1],S=y[_],A=s*(1-x+x*(_-1)/(y.length-1)),R=s*x/(y.length-1),b=(i-10)*M.width,w=(i-b)/2+M.x*i,I=M.y*s,D=(S.y-M.y)*s+.94;e.drawImage(r,0,A,i,R,w,I,b,D)}return!0}}function M0(n,e,t,i,s){let r=document.querySelector("#snapshot"),o=r.querySelector("#shutter"),a=r.querySelector("#keepsake"),c=r.querySelector("#another"),l=r.querySelector("#photoHint"),h=b0(a.querySelector("canvas")),u=n.camera={step:"idle",prep:0,t:0,press:0,rest:1,shot:0,pose:"cheeks"},f=e.photos.length,d=Math.max(0,Math.min(f-1,Math.floor(Number(e.printPhoto)||2)-1)),m=["star","kiss","shy","cheeks"],x=[],g=d,p,y,v,_=!1,M=(I,D)=>r.style.setProperty("--"+I,D.toFixed(4)),S=I=>r.dataset.step=u.step=I;c.textContent="Print again";function A(){!u.failed&&p?.complete&&p.naturalWidth&&(u.developedImage=p)}function R(){if(!p||u.failed)return;let I=h(p,y,v,u);a.classList.toggle("curved",I),_=!I&&!p.naturalWidth}function b(){if(!["idle","ready"].includes(u.step))return;u.step==="ready"&&(u.prep=.5,document.activeElement===c&&o.focus({preventScroll:!0})),x.length||(x=m.filter(L=>L!==u.pose)),u.pose=x.splice(Math.floor(Math.random()*x.length),1)[0],g=n.albumUnlocked?(d+u.shot)%f:d,u.shot++,u.t=0,u.feed=0,u.initial=u.rest,u.flash=0,S("focus"),c.hidden=!0,a.hidden=a.disabled=!0,o.setAttribute("aria-disabled","true"),l.textContent="Hold that pose, Mochi\u2026";let I=p=t(g),D=e.photos[g];y=D[3]||e.printCaption||"Bhargavi \u2661",v=D[2]||(e.printDate??""),a.querySelector(".ink").textContent=y,a.querySelector(".when").textContent=v,a.setAttribute("aria-label","Enlarge your print. "+[y,v].filter(Boolean).join(", ")),u.failed=!1,I.onerror=()=>{I===p&&(u.failed=!0,l.textContent="That picture couldn\u2019t load. Try again.",a.hidden=!0)},I.onload=()=>{I===p&&(_=!0)},a.querySelector(".exposure").replaceChildren(I),document.querySelector("#pocketPrint img").src=I.src,_=!0,document.fonts?.ready?.then(()=>{_=!0}),w(0)}o.onclick=c.onclick=b,a.onclick=()=>{u.step==="ready"&&!u.failed&&i(g,!1,[y,v].filter(Boolean).join(" \xB7 "))};function w(I){if(n.chapter!=="snapshot"||n.crossing?.weight>.23){u.flash&&(u.flash=0,M("flash",0));return}let D=Math.max(0,ps-u.prep);if(u.prep=n.reduced?ps:u.prep+I,u.step==="idle")return;u.t=n.reduced?or:u.t+Math.max(0,I-D);let L=u.t;if(u.step==="ready"){A(),_&&R();return}let k=Qg(L);k.rest*=u.initial,Object.assign(u,k);for(let F of["rest","flash","feed","develop","focus","move","aperture","wheel","shake"])M(F,u[F]);L>=za&&u.step==="focus"&&(S("printing"),s.fx("shutter"),n.reduced||n.pulse?.(12),a.hidden=u.failed,u.failed||(l.textContent="Your photo is developing\u2026")),u.feed>0&&R(),L>=jg&&(S("ready"),A(),a.disabled=c.hidden=!1,o.removeAttribute("aria-disabled"),document.activeElement===o&&!a.hidden&&a.focus({preventScroll:!0}),u.failed||(l.textContent="Tap the print for a closer look."))}return w}function S0(n,e){let t=n.querySelector(".viewfinder"),i=n.querySelector("#larger"),s=n.querySelector("#smaller"),r=n.querySelector("#fit"),o=new Map,a=1,c=0,l=0,h=null;function u(){let x=(g,p)=>Math.max(-p,Math.min(p,g));c=x(c,(a-1)*t.clientWidth/2),l=x(l,(a-1)*t.clientHeight/2),t.querySelector("img").style.transform="translate("+c+"px,"+l+"px) scale("+a+")",r.textContent=Math.round(a*100)+"%",s.disabled=a<=1,i.disabled=a>=4,t.classList.toggle("enlarged",a>1)}function f(x){let g=a;a=Math.min(4,Math.max(1,x)),c*=a/g,l*=a/g,u()}function d(){o.clear(),h=null,c=l=0,f(1)}r.onclick=d,s.onclick=()=>f(a-.5),i.onclick=()=>f(a+.5),t.ondblclick=()=>f(a>1?1:2),n.addEventListener("keydown",x=>{(x.key==="+"||x.key==="=")&&i.click(),x.key==="-"&&s.click(),x.key==="0"&&d()});let m=()=>{let[x,g=x]=o.values(),p=t.getBoundingClientRect();return{cx:(x.clientX+g.clientX-p.width)/2-p.left,cy:(x.clientY+g.clientY-p.height)/2-p.top,distance:Math.max(1,Math.hypot(x.clientX-g.clientX,x.clientY-g.clientY))}};return t.onpointerdown=x=>{x.button!==0||o.size===2||(t.setPointerCapture(x.pointerId),o.set(x.pointerId,x),h={...m(),scale:a,x:c,y:l,swipe:a===1&&o.size===1})},t.onpointermove=x=>{if(!o.has(x.pointerId))return;o.set(x.pointerId,x);let{cx:g,cy:p,distance:y}=m(),v=y/h.distance;a=Math.min(4,Math.max(1,h.scale*v)),c=g+(h.x-h.cx)*a/h.scale,l=p+(h.y-h.cy)*a/h.scale,u()},t.onpointerup=t.onpointercancel=t.onlostpointercapture=x=>{if(!o.has(x.pointerId))return;o.set(x.pointerId,x);let{cx:g,cy:p}=m();o.delete(x.pointerId),o.size?h={...m(),scale:a,x:c,y:l,swipe:!1}:h.swipe&&x.type==="pointerup"&&Math.abs(h.cx-g)>Math.max(47,Math.abs(h.cy-p)*1.4)&&e(Math.sign(h.cx-g))},d}var Kf={bloom:[["Look, it\u2019s opening!","A flower for you, Bhargavi."],["I\u2019ll wait here with you.","Let\u2019s follow the petals!"]],lock:[["I\u2019m Mochi! Just one tiny peek\u2026","Your birth year, birthday girl!"],["Cocoa here. This key is heavy!","Four digits and we\u2019re in!"]],sad:[["One more try?","Maybe a different year\u2026"],["We can try again.","You\u2019ve got this, Bhargavi!"]],portrait:[["Happy birthday, Bhargavi!","A whole garden for you!"],["That smile deserves applause!","I think the butterfly likes you."]],snapshot:[["Do you like this pose?","How about a little twirl?"],["Look this way, Mochi!","Ready? Say strawberries!"]],directing:[["Is my bow straight?","A little to the left?"],["One tiny step, Mochi\u2026","Right there! Hold that pose."]],developing:[["Let me see!","Wait for me, Cocoa!"],["Look at that smile!","Come see, Mochi!"]],printed:[["Look who\u2019s in the picture! \u2661","I\u2019m keeping this one."],["That smile is my favourite.","Tap the print for a closer look."]],roseCatch:[["A rose petal! I caught it!"],["Keep it safe, Mochi."]],moths:[["Over there, Cocoa!"],["Wait for me, little wings!"]],goldCatch:[["I caught a shooting star!"],["One for each of us!"]],blush:[["Why are my cheeks so warm?"],["Oh\u2026 you saw me blush."]],startled:[["Oh! My ears!","That tickled!"],["A little warning next time?","Was that the pink one?"]],balloons:[["Pick a balloon, make it pop!","There\u2019s a wish tucked inside."],["Which colour first?","I\u2019ll catch the little stars!"]],popped:[["L, O, V, E. That\u2019s for you!","Tap a letter to read it again."],["Four wishes, one little word.","Next stop, birthday cake!"]],assembling:[["I picked the strawberries!","Wait for the candles\u2026"],["We baked it for you!","I helped with the cream!"]],lit:[["Close your eyes and wish!","Ready to blow them out?"],["Take a big breath!","I\u2019ll wish right along with you."]],blowing:[["May it come true!"],["I think the stars heard you."]],ready:[["Swipe down for the first slice!","I\u2019ve got my plate!"],["A slice for me too?","I\u2019m ready for cake!"]],cutting:[["The first piece is yours!"],["Here come our slices!"]],served:[["Mmm\u2026 delicious!","Happy birthday, Bhargavi!"],["Best cake ever!","Is there cream on my nose?"]],wish:[["Psst\u2026  \u2022 \u2022 \u2022  \u2661","Just between us\u2026"],["I hear you, Mochi. \u2661","Your secret is safe with me."]],finale:[["Can we stay like this? \u2661","Home is right here."],["Just a little longer. \u2661","My favourite place is in your arms."]]};function w0(n){if(n.crossing?.weight>.23&&!n.farewell)return"bloom";if(n.chapter==="lock"&&n.elapsed-(n.sadAt??-99)<2.05)return"sad";if(n.chapter==="snapshot"&&n.camera){if(n.camera.step==="ready")return"printed";if(n.camera.step==="printing")return"developing";if(n.camera.prep<2.48)return"directing"}return n.chapter==="balloons"&&n.sky?.reaction!=null&&n.popAt.filter(e=>e!=null).length<4?["roseCatch","moths","goldCatch","blush"][n.sky.reaction]:n.chapter==="balloons"&&n.elapsed-n.popTime<.83&&n.popAt.filter(e=>e!=null).length<4?"startled":n.chapter==="balloons"&&n.popAt.filter(e=>e!=null).length===4?"popped":n.chapter==="cake"?n.phase==="dragging"?"ready":n.phase:n.chapter}function nS(n,e,t,i,s,r,o,a,c){let h=n+(a?1:-1)*t*(c?.153:.04),u=Math.max(8,Math.min(r-i-8,h-i*(a?.68:.32))),f=e-t*.44-s-12,d=f<Math.min(61,o*.09),m=Math.max(8,Math.min(o-s-8,d?e+.4*t+10:f));return{left:u,top:m,below:d,tail:Math.max(16,Math.min(i-16,h-u))}}function T0(n,e,t){let i={},s=-1,r=0,o,a;function c(){s<0||(s=-1,e.textContent="",e.removeAttribute("aria-label"),a?.cancel?.())}function l(){if(s<0)return;if(n.elapsed>=r||n.goodbye||n.overPool||o!==w0(n)){c();return}let u=t[s].getBoundingClientRect(),f=n.chapter==="wish"||n.chapter==="finale",d=nS(u.left+u.width/2,u.top+u.height/2,u.width,e.offsetWidth,e.offsetHeight,innerWidth,innerHeight,s===1,f);if(n.chapter==="snapshot"&&!n.crossing){let m=document.querySelector("#photoHint").getBoundingClientRect();d.top=Math.max(6,m.top+(m.height-e.offsetHeight)/2),d.below=!1}e.style.transform="translate3d("+d.left+"px,"+d.top+"px,0)",e.style.setProperty("--tip",d.tail+"px"),e.classList.toggle("below",d.below)}function h(u,f){o=w0(n);let d=(Kf[o]||Kf[n.chapter]||Kf.assembling)[u],m=o+u,x=i[m]||0;s=u,r=n.elapsed+2.85,f||(i[m]=x+1);let g=n.friends,p;o==="served"&&g?.wiped?p=u?"She got it\u2026 now I\u2019m blushing.":"You\u2019re sweet enough, Cocoa.":o==="served"&&g?.cream&&n.shareTime>2.22?p=u?"Where? On my nose?":"Hold still, Cocoa\u2026":o==="portrait"&&n.gift?p=u?"I picked these for you.":"For me? They\u2019re beautiful!":g&&x>0&&x%3===2&&(o==="portrait"&&g.petals&&(p=u?"She\u2019s still watching those petals.":"Can we make it bloom again?"),o==="printed"&&g.prints>1&&(p=u?"One more for the scrapbook?":"Did you catch my new pose?"),o==="wish"&&g.cream&&u&&(p="Shh\u2026 and don\u2019t tell her about the icing!"),o==="finale"&&g.secret&&(p=u?"Our little note found you. \u2661":"We kept it between our paws. \u2661"),o==="finale"&&!g.secret&&(p=u?"Three taps each, just between us.":"There\u2019s something between our paws\u2026"),o==="lock"&&g.visits.lock&&(p=u?"A little help with the key?":"I see a garden in there!")),e.textContent=f||p||d[x%d.length],e.dataset.speaker=t[u].dataset.art,e.setAttribute("aria-label",(u?"Cocoa":"Mochi")+" says "+e.textContent),a?.cancel?.(),l(),n.reduced||(a=e.animate([{opacity:0,scale:".76"},{opacity:1,scale:"1.035",offset:.7},{opacity:1,scale:"1"}],{duration:240,easing:"ease-out"}))}return{frame:l,say:h,close:c}}var{hypot:jf,cos:A0,sin:To,exp:Mh,min:Ao,max:Sh,abs:Jf}=Math,Va=[.41,0,.78,.19],xi=.255,$f=(n,e,t)=>Sh(e,Ao(t,n)),iS=[1,.86,1.12,.95];function E0(n=!1){return{time:0,reduced:n,hits:0,bodies:[],bursts:[]}}function R0(n,e,t,i){n.width=t,n.height=i,e.forEach(({cx:s,cy:r,w:o},a)=>{let c=n.bodies[a];if(!c)c=n.bodies[a]={i:a,x:s,y:r+(n.reduced?0:i*1.19),vx:0,vy:0,swing:0,spin:0,tail:0,tailSpeed:0,stretch:1,bounce:0,dent:0,nx:0,ny:0,squeeze:0,mass:iS[a],size:n.reduced?1:.58};else{let l=o/c.w;c.x=s+(c.x-c.cx)*l,c.y=r+(c.y-c.cy)*l,c.vx*=l,c.vy*=l}Object.assign(c,{cx:s,cy:r,w:o})})}function Qf(n,e,t,i){i>n.dent&&(n.dent=Ao(.24,i),n.nx=e,n.ny=t)}function sS(n,e){let t=e.x-n.x,i=(e.y-n.y)*.826,s=.446*(n.w*n.size+e.w*e.size),r=jf(t,i);if(r>=s)return!1;let o=r?t/r:1,a=r?i/r:0,c=1/n.mass+1/e.mass,l=(s-r)/c,h=Sh(0,(n.vx-e.vx)*o+(n.vy-e.vy)*.826*a),u=1.58*h/c;for(let[f,d]of[[n,-1],[e,1]]){let m=d/f.mass;f.x+=m*l*o,f.y+=m*l*a/.826,f.vx+=m*u*o,f.vy+=m*u*a/.826,f.spin+=m*o*h/f.w*.41,Qf(f,-d*o,-d*a,Ao(.22,(h*.069+l*.53)/f.w))}return!0}function ed(n,e,t){if(n.poppedAt!=null)return;let i=jf(e,t);i<.01||(n.vx+=e,n.vy+=t,Qf(n,-e/i,-t/i,Ao(.2,i/n.w*.1)))}function C0(n,e){let t=n.bodies[e];if(!t||t.poppedAt!=null)return!1;t.poppedAt=n.time;for(let i of n.bursts)i.cue>n.time&&(i.delay=n.time+xi+.16);return(!t.active||t.y>n.height)&&(t.x=t.cx,t.y=t.cy,t.size=1),t.active=!0,t.vx=t.vy=0,!0}function rS(n,e){let{bodies:t,width:i}=n;n.time+=e;for(let s of t){let{i:r,w:o}=s,a=n.time-Va[r];if(s.active=n.reduced||a>=0||s.poppedAt!=null,!s.active||n.reduced)continue;if(s.poppedAt!=null){let d=n.time-s.poppedAt;s.squeeze=.166*To(Math.PI*Ao(1,d/xi));continue}s.size=.58+.42*G(a/1.13);let c=a*(1.41+.14*r)+r*1.51,l=.163*To(c)+.074*A0(a*2.05+r)+.18*To(2.76*a+r*.43)*Mh(-.7*a),h=s.cx+o*l,u=s.cy+o*(.071*To(c*1.29)+.055*A0(c*.86)),f=[10,8.8,11,8][r];s.vx+=((h-s.x)*15/s.mass-4.2*s.vx)*e,s.vy+=((u-s.y)*f-4.1*s.vy)*e,s.x+=s.vx*e,s.y+=s.vy*e,s.dent*=Mh(-e*7.8),s.squeeze+=(+!!s.held*.105-s.squeeze)*(1-Mh(-e*16))}if(!n.reduced){for(let s=0;s<3;s++)for(let r of t){if(!r.active||r.poppedAt!=null)continue;for(let a of t)a.i>r.i&&a.active&&a.poppedAt==null&&sS(r,a)&&!s&&n.hits++;let o=r.w*r.size*.455;if(r.x<o||r.x>i-o){r.x=$f(r.x,o,i-o);let a=r.x===o?-1:1;r.vx*a>0&&(Qf(r,a,0,Jf(r.vx/r.w)*.09),r.vx*=-.57)}r.y<o*1.12&&(r.y=o*1.12,r.vy=Jf(r.vy)*.53),r.y>r.cy+r.w*.25&&n.time-Va[r.i]>1.6&&(r.y=r.cy+r.w*.25,r.vy=-Jf(r.vy)*.45)}for(let s of t){if(!s.active)continue;let r=$f(-s.vx/s.w*.52+.082*To(3*n.time+s.i),-.63,.63);s.spin+=e*(35*(r-s.swing)-5.4*s.spin),s.swing+=e*s.spin,s.tailSpeed+=e*(39*(s.swing-s.tail)-4.2*s.tailSpeed),s.tail+=s.tailSpeed*e;let o=1+$f(-s.vy/s.w*.061,-.14,.16)-.62*s.squeeze;s.bounce+=e*(81*(o-s.stretch)-7*s.bounce),s.stretch+=e*s.bounce}}}function I0(n,e){let t=Sh(1,Math.ceil(e*120));for(let i=0;i<t;i++)rS(n,e/t);for(let i of n.bodies){let s=i.poppedAt==null?-1:n.time-i.poppedAt;if(i.age=s,s>=xi&&!i.split&&(i.split=!0,n.bursts.push({i:i.i,at:i.poppedAt+xi}),!n.reduced))for(let r of n.bodies){let o=r.x-i.x,a=r.y-i.y,c=jf(o,a)||1,l=1.86*Mh(-c/i.w*.69)*i.w/c;ed(r,o*l,a*l)}}}function td(n){let e=-10;for(let t of n.bursts){let i=Sh(t.at+.16,e+1.07,t.delay||0);t.cue=i,e=i}return n.bursts.find(t=>t.cue<=n.time&&n.time<t.cue+1.07)}function P0(n,e){if(!n||n.reduced)return null;let t=td(n);if(n.bodies.some(o=>o.age>=0&&o.age<.405)&&(!t||n.time-t.cue<.29)){let o=Ao(...n.bodies.filter(a=>a.age>=0).map(a=>a.age))-(e<0?.035:0);return{action:"ears",u:G(o/.16)*(1-G((o-.29)/.122))}}if(!t)return null;let s=t.i,r=(n.time-t.cue)/1.07;return s===3?{action:"rosy",u:e>0?r:G(r)}:s===2||s===0&&e>0?{action:"catch",u:G(r*1.18)}:s===1&&e<0?{action:"watch",u:r,follow:To(r*Math.PI)}:{action:s===0?"proud":"gaze",u:r}}var{sin:st,cos:mn,PI:Xt,abs:Ga,max:hn,min:St}=Math,Eo=n=>hn(0,St(1,n)),rt=(n,e,t)=>n+(e-n)*t,L0=new V,nd=new V;function qe(n,e,t,i,s){L0.set(e*.147,-.274,.168),nd.set(t-e*.356,i-.906,s);let r=nd.length();n.scale.setScalar(St(1.58,hn(.91,r/.36))),n.quaternion.setFromUnitVectors(L0.normalize(),nd.normalize())}var oS={hx:0,hy:0,x:0,y:0,left:0,right:0};function aS(n,e,t,i=0,s=oS){let r=n.node,o=n.name==="mochi"?1:-1;if(!r.Head)return;let a=t*2*Xt,c=st(a),l=st(i*(o>0?2.26:1.83)+o+.18*st(i*.71+o)),h=e==="sad"?t:0,u=e==="hug"?G(t):0,f=e==="whisper"?1:e==="secret"?1-G(t):0,d=o===1?f:0,m=e==="ears"?G(t):0,x=e==="cheeks",g=e==="star",p=e==="shy",y=e==="shoot",v=e==="kiss",_=e==="sway",M=y?G(t):0,S=m>.51||p&&t>.36||v&&t<.65||u>.6||f>.8&&o<0&&mn(a)>.08,A=e==="idle",R=e==="walk",b=e==="carry",w=e==="dive"?t:0,I=e==="jump"?st(Xt*t):0,D=e==="clap"?.5-.5*mn(a):0,L=.28*o+.046*l,k=0,F=-.029*l,P=.014*l,z=-.082+.026*l,O=.041*o,X=-.078*o+.038*l,te=e==="together",ue=e==="rescue",pe=ue?G((t-.09)/.2)*(1-G((t-.49)/.35)):0,we=ue?G((t-.13)/.17)*(1-G((t-.74)/.23)):0,Ge=ue?G((t-.67)/.22):0,He=e==="sit"?G(t):["yawn","stretch","nestle","whisper","secret"].includes(e)?1:0,Q=st(Xt*t)**2,ee=e==="yawn"?Q:0,he=e==="stretch"?Q:0,Ee=e==="nestle"?G(t):0,fe=e==="rosy"?G(t/.41)*(1-G((t-.71)/.29)):o<0?Ge:0,Ie=e==="tidy"?G(t/.36)*(1-G((t-.67)/.33)):0,tt=e==="watch"?st(Xt*t):0,U=e==="proud"?st(Xt*t):0,ot=e==="help",Ne=ot?G(t/.29)*(1-G((t-.68)/.32)):0,Se=ot?G((t-.16)/.25)*(1-G((t-.61)/.21)):0,Te=e==="haul",ft=e==="peek",Re=e==="turn",ke=R||te||Te;ot&&(L=o*.145,o>0?(P-=.145*Ne,z+=.38*Ne,X=-.157-.22*Ne,O=-.21*Ne,F=.027*Ne):(z-=.21*Se,O=-.29,X=.13+.072*Se,F=.046*Se));let _e=mn(a-.13);ke&&(L=o*(te?.09:.55)+.113*c,F=.072*_e,P=.033*mn(a*2-.42)-.012,X=-.057*mn(a-.36),O=-.069*c+o*(te?.27:-.093),z+=.034*st(a*2-.62)),ue&&(L=o*(.19+.21*we),o<0?(P-=.26*pe,k=.39*pe,F=.27*pe-.09*Ge,z+=.23*pe-.14*we,O=-.25*we+.43*Ge,X=.18*pe-.23*Ge):(P-=.088*we,k=.08*we,F=-.149*we+.06*pe,z+=.18*we,O+=.37*we,X-=.12*we)),He&&(P-=.218*He,k=-.09*He,L=o*(.25-.17*Ee),z+=.146*He-.46*ee-.36*he+.068*Ee,O+=o*(.18*He-.11*Ee),X+=o*(.13*ee-.21*Ee),F+=o*(.074*ee-.085*Ee)),e==="rosy"&&(O-=o*.72*fe,X+=o*.3*fe,z+=.28*fe,F+=o*.108*fe,P-=.064*fe),Ie&&(z+=(o>0?.366:.214)*Ie,X+=o*.27*Ie+.051*Ie*st(6*a),L-=o*.13*Ie);let Ve=e==="catch",C=Ve?G(t/.52):0,T=Ve?G((t-.56)/.44):0,H=C-.87*T;Ve&&(z=-.12-.33*H+.42*T,X=o*(.1-.22*C+.21*T),L=o*(.34+.18*C-.23*T),P+=.112*H-.04*T,F=-o*.092*H),tt&&(O+=o*.42*st(a-.3)*tt,z-=.391*tt,F-=o*.116*tt,P+=.062*tt),U&&(z-=.215*U,X+=.17*o*U,L+=o*.22*U,P+=.082*U),Te&&(L=-.32+.07*c,k=-.11+.055*mn(a*2),z=.13-.12*mn(a*2-.47),O=-.16,X=-.13*mn(a-.31),P-=.022),e==="offer"&&(L=o*(.43+.3*t),z=.154-.312*t,O=o*.16,X=-o*(.055+.149*t),k=.06*t,P+=.044*t,F=-o*.064*t),ft&&(L=.33+.61*t,O=.44*t,z=-.04-.19*t,X=-.24*t,F=-.215*t,k=.08*t,P=.071*t),Re&&(L=-.41-.36*t,O=-.24*t,z=.096-.26*t,X=.231*t,F=.134*t,k=.12*t,P=.028*t),h&&(z+=.48*h,X+=.15*o*h,k=.11*h,P-=.1*h),e==="jump"&&(P=.36*I,z-=.16*I,F=o*.115*c),w&&(k=w*1.26,z=-.27*w,F=-o*.75*w,L+=o*.56*w),e==="clap"&&(z=-.13+.096*D,P=.075*D,L=.17*o,F=.043*o*c),e==="listen"&&(X=-o*(.2+.035*c),z=-.19),b&&(L=.23*o,z=.047+.08*c,F=.014*c),y&&(L=-.86-.16*M,O=-.13,z=.16-.145*M,F=.043*(1-M),P+=.05*M);let J=e==="scoop",ne=e==="direct",K=e==="study",Ae=J?st(Xt*G(t/.82)):0,de=J?G((t-.37)/.63):1,ge=ne?st(Xt*t)**2:0,ye=K||e==="lookPrint";if((J||ne)&&(L=-.55-.19*de+.36*ge,z=.38*(1-de)+.22*Ae-.13*ge,X=-.12*Ae+.17*ge,k=.11*Ae,P-=.13*Ae,O=-.24*ge),ye&&(L=o*(.42+.32*t),z=.17+.29*t+.038*st(i*4),O=o*.16,X=-o*(.09+.15*t),k=.044*t,F=-o*.075*t),n.mini&&(n.mini.visible=y||J||ne,n.mini.position.set(ne?.088*ge:0,.844+M*.486-(1-de)*.482+.12*Ae,.662),n.mini.rotation.set(-.085*(1-M),-.16,.16*ge-.134*Ae),n.mini.scale.setScalar(.229)),(x||g||p)&&(X=o*((x?.34:g?-.31:.28)+.068*c),z=p?.25+.051*c:-.06-.045*c,L=o*(g?.43:p?.58:.38),O=o*(p?.25:.29),F=o*(g?-.114:.058)+.025*c,g&&(P+=.06+.03*c)),m&&(P-=.088*m,z+=.33*m,k=.034*m,X=o*(.05*m-.03),F=.024*st(t*Xt*3)),_&&(F=.132*c,X=.14*c,P=.067*Ga(c),L+=o*.23*mn(a)),v&&(z=-.147*t,X=-.22*o*(1-t),P=.042*t),e==="gaze"&&(z=-.33+.073*c,O=o*.47,X=-.12*o),e==="secret"){let q=G((t-.31)/.64);z-=.54*q,O*=1-q,X=-.083*o}if(f){let q=o<0?st(Xt*G((t-.29)/.18))+.58*st(Xt*G((t-.494)/.13)):0;L=rt(L,o===1?.92:.014,f),O=rt(O,o===1?.41:.11,f),z=rt(z,o===1?-.23+.079*st(a*3):-.065+.212*q,f),X=rt(X,o===1?-.125:.238+.045*c,f),P+=d*(.157+.028*c),F=-o*(.073+.034*q)*f}u&&(L=rt(L,o*1.07,u),O=rt(O,-o*.66,u),z=rt(z,.036+.033*l,u),X=rt(X,-o*.13,u),F=o*.063*u+.025*st(i*2.17),P+=.035*u),n.root.rotation.set(k,L,F,"ZXY"),n.model.position.y=-1+P,r.Head.rotation.set(z,O,X,"YXZ");let ce=ot&&o>0&&Se>.4||Ee>.62||ee>.34||he>.6||fe>.74,xe=S||ce||e==="blink"&&t>.49||s.blink>.86,Pe=ft||Te||Re?0:s.focus??0;r.Head.rotation.y+=Pe*.298*s.hx,r.Head.rotation.x+=Pe*.224*s.hy;for(let q of[-1,1]){let W=q<0?r.EyeL:r.EyeR,le=Pe*(.037*s.x-q*.003);W.position.set(q*.279+le,.422-.028*Pe*s.y,.482-.38*q*le),W.scale.y=hn(.08,1-(s.blink||0)),W.visible=!xe;let B=q<0?r.EarL:r.EarR;B&&(B.rotation.z=q*(.045*l+(.17*Ie-.23*h)-.23*(q<0?s.left:s.right)))}if(r.Ribbon&&(r.Ribbon.rotation.z=(o>0?Ne*.32-Se*.33+.18*Se*st(a*3):0)+Ie*(o*.26*st(a*3-.9)+.154)+.033*l+(ke?.073*st(a-.43):0),r.Ribbon.rotation.x=Ie*.24),r.Flush){let q=hn(fe,p?.68:0,s.heat||0);r.Flush.scale.setScalar(1),r.Flush.position.z=.352+.055*q,r.Flush.visible=q>.09}r.Smile&&(r.Smile.visible=h<.36,r.Smile.scale.y=d?1+.32*c:.98+.41*ee,r.Pout.visible=h>=.36,r.Pout.scale.setScalar(1),r.Lids.visible=xe,r.Lids.scale.setScalar(1),r.BrowL.rotation.z=.52*h-.17*tt+.25*pe,r.BrowR.rotation.z=-.52*h+.12*U-.25*pe);for(let q of[-1,1]){let W=r[q===1?"ArmR":"ArmL"],le=r[q===1?"LegR":"LegL"],B=q===o;W.scale.setScalar(1),W.position.x=q*.356,W.position.z=0,W.position.y=.906+.19*m+.085*M;let oe=q*(o===1?.621:.58)*c;if(le.rotation.set(ke?oe:I*(.32+q*.33)-.42*w,.04*q,ke?0:q*(.02+.22*I)),le.position.y=.464-.036*h,ke){let ae=mn(oe),Me=st(oe),re=.285*ae+.111*Me+Math.hypot(.179*ae,.234*Me),se=hn(0,-q*mn(a));le.position.y=re-P-.232*q*st(F)+.109*se*se}if(W.rotation.set(ke?-.12-q*.64*st(a-.18):-.195+.051*l,0,q*(.13+.058*l)),Ve&&(B?(W.position.y+=.156*H,qe(W,q,q*(.48+.269*H-.259*T),.68+.714*H+.203*T,.25+.047*H+.319*T)):(qe(W,q,q*(.42+.251*H-.292*T),.69+.097*H+.257*T,.244+.297*T),le.rotation.x+=.65*H,le.position.y+=.048*H)),Te&&qe(W,q,q*.318,.777+.064*mn(a*2-.1)-.056*q,.498),ft&&(B?qe(W,q,.49-.035*t,.597+.713*t,.255+.092*t):qe(W,q,-.49-.206*t,.588+.269*t,.164),B||(le.rotation.x=.72*t,le.position.y+=.07*t)),e==="offer"&&(B?qe(W,q,q*(.39+.213*t),.728+.217*t,.391):qe(W,q,q*(.25-.156*t),.706+.146*t,.508)),Re&&qe(W,q,q*(.32-.14*t),.824+(.226-.129*q)*t,.485+.074*t),te&&B&&qe(W,q,q*.765,.81-P+.026*mn(2*a),.235),ue&&(le.position.y+=o>0?.083*we:.125*pe,B?qe(W,q,q*(.489+.221*we),.633+(.26-.19*pe)*we-P,.268):o<0?(qe(W,q,.573+.14*pe,.617+.582*pe,.245),le.rotation.x=.81*pe,le.position.y+=.086*pe):W.rotation.z-=.77*we),He&&(le.rotation.x=-1.29*He,le.rotation.y=q*.354*He,le.position.y-=.043*He,qe(W,q,q*(.542+.086*he),.612+.811*he,.302-.135*he),ee&&B&&qe(W,q,q*(.542-.413*ee),.612+.481*ee,.302+.261*ee),Ee&&B&&qe(W,q,q*.568,.625+Ee*.166,.443)),e==="rosy"&&qe(W,q,q*(.489-.193*fe),.632+.507*fe,.23+.235*fe),e==="tidy"&&B&&(o>0?(W.position.y+=.256*Ie,W.position.z+=.298*Ie,qe(W,q,.496-.041*Ie,.607+(.83+.037*st(a*3))*Ie,.168+.139*Ie)):qe(W,q,-.504+.38*Ie,.632+.328*Ie,.17+.334*Ie)),ot&&B&&(o<0?(W.position.y+=.086*Se,W.position.z+=.392*Se,qe(W,q,-.535-.184*Se,.653+.664*Se,.225+.122*Se)):qe(W,q,.524-.29*Ne,.631+.416*Ne,.175+.29*Ne)),tt&&B&&qe(W,q,q*(.497+.153*tt),.621+.727*tt,.201+.1*tt),U&&qe(W,q,q*(.498+.115*U),.628+U*(B?.443:.161),.217+.164*U),A&&(W.rotation.x-=.066*c),h&&W.rotation.set(.09*h,0,-q*.32*h),e==="wave"&&B&&W.rotation.set(-.45,0,q*(2.02+.46*c)),e==="jump"&&qe(W,q,q*(.685+.041*I),.78+.454*I,.24+.069*I),e==="dive"&&W.rotation.set(-.76,0,q*(1.25+t)),e==="clap"&&qe(W,q,q*rt(.5,.125,D),.841+.062*D,.44),e==="listen"&&B&&qe(W,q,q*.619,1.21,.15),J&&qe(W,q,q*.322,.523+.305*de-.082*Ae,.484),ne&&(B?qe(W,q,-.31-.49*ge,.83+.36*ge+.12*ge*st(a*2),.55-.34*ge):qe(W,q,.359+.083*ge,.83,.596)),ye&&(B?qe(W,q,q*(.44+.17*t),.779+.108*t,.401):K?qe(W,q,.16,.753,.499):W.rotation.z=q*(.26+t*.34)),y&&qe(W,q,q*.366,.83+.382*M,.582),m&&(qe(W,q,q*(.51+.042*m),.64+.91*m,.19+.03*m),W.scale.multiplyScalar(1+.096*m)),x&&qe(W,q,q*.348,1.17+.045*c,.415),g&&(B?qe(W,q,q*.68,1.32+.048*c,.224):(qe(W,q,q*.698,.928+.042*c,.216),le.rotation.x=.874+.141*c,le.position.y+=.081)),p&&qe(W,q,q*.206,1.104+.042*c,.463),_&&(qe(W,q,q*.65,.826+q*.252*c,.206),le.position.y+=.069*hn(0,q*c)),v&&B&&qe(W,q,q*(.144+.437*t),1.126+.161*t,.457-.118*t),e==="gaze"&&B&&qe(W,q,q*.689,1.286+.067*c,.187),b&&qe(W,q,q*.338,.707,.47),f&&o===1&&!B&&qe(W,q,-.31,1.13,.522),f&&o===-1&&B&&qe(W,q,-.57,1.18,.234),u){let ae=!B;qe(W,q,q*(ae?.39:.44),rt(.58,ae?.724:.878,u),rt(.2,ae?.61:.52,u))}}n.hat&&(n.hat.visible=n.kitchen,n.hat.scale.setScalar(G(n.hatAge/.59)),n.hat.position.y=.932+.78*(1-G(n.hatAge/.59)),n.icing&&(n.icing.visible=n.fed)),n.dish&&(n.dish.visible=b,n.dish.position.set(0,.744,.696),n.dish.rotation.x=.197),e==="taste"&&kg(n,t*Vi,i)}function D0(n,e,t){let i=e.cast?.[n.name]||{action:"idle",u:0};if(n.kitchen=e.chapter==="cake",n.hatAge=e.age,n.fed=n.name==="mochi"?e.friends?.mochiCream:e.friends?.cream,n.icing){let r=i.action==="taste"?us(i.u*Vi,n.name==="mochi").cream:1;n.icing.scale.setScalar(hn(.001,r))}n.inverse??=new Ut;let s=n.inverse.copy(n.root.quaternion);if(n.lastAct!==i.action){if(n.transition=null,n.lastAct&&!e.reduced&&i.action!=="dive"){let r=["Head","ArmL","ArmR","LegL","LegR"].map(o=>{let a=n.node[o];return{joint:a,q:a.quaternion.clone(),y:a.position.y,z:a.position.z,size:a.scale.x}});n.transition={parts:r,start:t,lift:n.model.position.y,duration:i.action==="ears"?.065:["shoot","walk","together"].includes(i.action)?.14:["sit","nestle","yawn","stretch"].includes(n.lastAct)?.43:.26}}n.lastAct=i.action}if(aS(n,i.action,i.u,t,i.look),n.transition){let{parts:r,start:o,duration:a}=n.transition,c=G((t-o)/a);if(n.model.position.y=rt(n.transition.lift,n.model.position.y,c),c>=1)n.transition=null;else for(let{joint:l,q:h,y:u,z:f,size:d}of r)l.quaternion.slerp(h,1-c),l.position.y=rt(u,l.position.y,c),l.position.z=rt(f,l.position.z,c),l.scale.setScalar(rt(d,l.scale.x,c))}if(i.face&&i.action==="walk"&&(n.root.rotation.y*=i.face),!e.reduced&&n.tick!=null){let r=Math.exp(-14*hn(0,t-n.tick));n.root.quaternion.slerp(s,r)}if(n.tick=t,i.depth&&(n.root.position.z=i.depth*n.width),i.contact){let r=n.name==="mochi"?1:-1,{dx:o,dy:a,amount:c}=i.contact,l=r===1?n.node.ArmR:n.node.ArmL,h=n.holdQ??=new Ut;h.copy(l.quaternion);let u=l.scale.x,f=n.holdV??=new V;f.set(o,a,.282-(i.depth||0)*2.42).applyQuaternion(n.inverse.copy(n.root.quaternion).invert()),qe(l,r,f.x,f.y-n.model.position.y,f.z),l.quaternion.slerp(h,1-c),l.scale.setScalar(rt(u,l.scale.x,c))}n.dish&&i.action!=="taste"&&n.dish.scale.setScalar(i.tray??1)}var cS={portrait:["clap","kiss","star","sway","wave","cheeks"],balloons:["gaze","listen","sway","cheeks"],cake:["gaze","clap","listen","cheeks"],lit:["listen","shy","gaze"],happy:["wave","star","kiss","clap"]};function lS(n,e,t,i){if(n.routine!==e||!n.bag.length){n.routine=e;let o=n.side===1?["tidy","watch","rosy"]:["proud","listen","tidy"];n.bag=[...new Set([...cS[e],...o])]}let s=n.bag.filter(o=>o!==n.gesture&&o!==i);s.length||(s=n.bag.filter(o=>o!==n.gesture)),s.length||(s=n.bag);let r=s[Math.floor(Math.random()*s.length)];n.bag.splice(n.bag.indexOf(r),1),n.gesture=r,n.since=t,n.span=e==="happy"?1.38:2.15+Math.random()*1.45}function hS(n,e){let t=e-n.since;return["watch","rosy","tidy","proud"].includes(n.gesture)?Eo(t/n.span):n.gesture==="kiss"?G(t/.96):n.gesture==="shy"?G(t/.76):t*(n.gesture==="clap"?2.16:n.gesture==="wave"?1.35:.61)%1}function N0(n,e,t){let i=e.map((d,m)=>({el:d,side:m?-1:1,name:d.dataset.art,travel:m*.39})),s=n.cast={},r=n.friends??=vh(),o="",a=0,c=0,l={},h=0;for(let[d,m]of Object.entries(uu))l[d]=h,h+=m;let u=Math.ceil(h/fu),f=d=>{let m=d.getBoundingClientRect();return[m.left+m.width/2,m.top+m.height/2]};return d=>{let m=innerWidth,x=innerHeight,g=m<650||m/x<.93,p=n.elapsed,y=n.chapter,v=n.crossing,_=v?.weight||0,M=o!==y;if(M){o=y,a=p;for(let _e of i)_e.from=_>.95?null:_e.end||null}let S=n.reduced?99:p-a;n.sceneAge=S;let A=u0(n,M),R=A>=0&&A<=1,b=p-r.lastInput,w=(p-(r.helpAt??-100))/2.87,I=w>=0&&w<1,D=G(w/.24)*(1-G((w-.82)/.18)),L=v&&v.index>=2,k=y==="lock",F=y==="wish",P=y==="finale",z=y==="cake",O=F||P,X=O?f(F?t.secret:t.embrace):k?f(t.lock):null,te=["portrait","snapshot","balloons"].includes(y)?t.booth?.getBoundingClientRect():null,ue=y==="balloons"&&n.sky&&t.wishStage?.getBoundingClientRect(),pe=y==="portrait"&&t.garden?.getBoundingClientRect(),we=pe&&(n.reduced||S>3.06&&S<10.65)&&_<.23,Ge=G((S-3.08)/2.96),He=n.reduced?.74:G((S-6.07)/1.72),Q=st(Xt*Ge)*st(Ge*Xt*7),ee=te&&t.photoStage?.getBoundingClientRect(),he=y==="snapshot"&&te?m0(te,m,x):null;ee?.height&&he&&(he.size=St(m*.305,ee.height*.91,166),he.y=ee.top+ee.height/2);let Ee=he&&S>1.2&&_<.03&&Ga(n.walk)<.09;c=n.reduced?+!!Ee:Eo(c+d*(Ee?2.45:-4.6));let fe=n.camera||{step:"idle",shot:0},Ie=he&&(fe.step==="focus"||fe.step==="printing"||fe.step==="ready"&&fe.t<or),tt=F&&t.secret?.id==="secret"?t.secret.getBoundingClientRect():null,U=z?f(t.cake):null,ot=z&&n.phase==="served"&&n.shareTime!=null,Ne=ot?us(n.shareTime,!0).gather:0,Se=n.farewell??0,Te=P?G((S-1.12)/1.27):G((S-.15)/1.26),ft=P?1.82:F?1.37:1.04,Re=G(S/(F&&(!r.stumbles||R)?.91:ft)),ke=S<ft&&(!P||S>.29);for(let _e of i){let{el:Ve,side:C,name:T}=_e,H=ue?St(m*.247,ue.height*.94,156):pe?St(m*.294,pe.height*1.08,168):he?he.size:O?St(m*.34,x*(F?.18:.165),185):g?St(m*(k?.286:z?.303:.266),x*(k?.16:.154)):St(m*.195,x*(z?.255:.236),262);tt?.width&&(H=tt.width*.374);let J=H,ne,K;M&&(_e.routine=null,_e.movingUntil=0);let Ae=g?H*.471:Eo((m-620)/1100)*m*.14+H*.63,de=x-H*(g?.563:.659)-(g?4:10);ne=C===1?Ae:m-Ae,K=de;let ge=ne,ye=K;if(!g&&!O?(y==="portrait"&&(ge+=C*m*.036,ye-=x*.107),y==="balloons"&&(ge-=C*m*.032,ye-=x*.04)):O||(y==="portrait"&&(ge+=C*m*.027,ye-=x*.01),y==="balloons"&&(ye-=x*.043)),k){let Oe=t.lock.offsetWidth,bt=St(m*.5-H*.48,Oe*.43+H*.61);ge=m*.5-C*bt,ye=X[1]+Oe*.29}let ce=he&&e0(fe,C,n.reduced);if(he&&(ge=te.left+te.width*.5-C*(ee?.height?ce.distance*H:he.offset),ye=he.y),z){let Oe=g?m*.37:St(m*.369,t.cake.offsetWidth*.537+H*.48);ge=m*.5-C*Oe,ye=g?St(de-4,U[1]+t.cake.offsetWidth*.45):St(de-9,U[1]+x*.122),ot&&(H=rt(H,St(t.cake.offsetWidth*.344,m*.336),Ne),ge=rt(ge,U[0]-C*.293*H,Ne),ye=rt(ye,U[1]+t.cake.offsetWidth*.315,Ne))}if(O){let Oe=rt(rt(.47,.209,Te),.266,G((b-10.9)/1.45)),bt=rt(.816,.268,Te)+.037*Se;P?bt=rt(Oe,.315,D):(R||!r.stumbles&&!Se&&!n.reduced)&&(bt=.305),ge=X[0]-C*H*bt,ye=tt?.width?tt.top+tt.width*.198:X[1]+(F?.148:0)*H}if(pe){let Oe=C<0?Ge:G((S-4.52)/1.67),bt=St(m*.5-H*.46,H*(C<0?1.51:.82)),$t=rt(bt,H*.417,Oe)+H*.18*G((S-10.65)/1.1);ge=m*.5-C*$t,ye=pe.top+pe.height*.49+(C<0?H*.048*Q:0)}let xe=y==="balloons"&&P0(n.sky,C);if(ue){let Oe=ue,bt=St(m*.5-H*.53,H*1.65);if(ge=m*.5-C*bt,ye=Oe.top+Oe.height*.52,xe?.follow){let $t=t.wishStage.querySelector("button:not([hidden])"),dc=bt-H*.5-($t?.offsetWidth||150)*.5-5;ge-=St(H*.46,hn(0,dc))*xe.follow,ye-=H*.08*xe.follow}}k&&M&&(_e.from={x:C===1?-H*.13:m+H*.13,y:ye+H*.085,width:H}),P&&M&&!v&&(_e.from={x:X[0]-C*H*.84,y:X[1],width:H*.95}),_e.from||(_e.from={x:ge,y:ye,width:H});let Pe=Re;P&&(Pe=G((S-.32)/1.43)),y==="portrait"&&n.unlockFlight&&(Pe=G(S/.849),_e.from={x:m*.5-C*H*.21,y:x*.28,width:H*.02}),ne=rt(_e.from.x,ge,Pe),K=rt(_e.from.y,ye,Pe)-st(Xt*Pe)*H*(k?.045:O?.098:g?.56:.41),J=rt(_e.from.width,H,Pe);let q=n.reduced?0:p,W="idle",le=q*.32%1,B=0,oe=p-(n.sadAt??-99),ae=n.opening,Me=p<n.cheer;if(v){let Oe=St(m*.254,x*.158,170),bt=St(m*.365,Oe*.93+v.size*.42),$t=m*.5-C*(L?Oe*.308:bt);ne=rt(ne,$t,_),K=rt(K,v.y+Oe*(.07+.106*st(Xt*v.progress*2)),_),J=rt(J,Oe,_)}let re=!n.reduced&&!k&&(Ga(n.walk)>.085||ke&&_e.end&&_<.28);re&&(_e.movingUntil=p+.17);let se=!n.reduced&&p<(_e.movingUntil||0);if(k&&n.lockCue){let Oe=n.lockCue,bt=i0(Oe,C,m,X,t.lock.offsetWidth,H,ae);ne=bt.x,K=bt.y,J=bt.width,ae>0?ae>=2.55?(W="dive",le=G((ae-2.55)/.86)):ae>=1.86?(W="jump",le=Eo((ae-1.86)/.69)):C<0?(W="turn",le=Oe.reach*(1-.23*Oe.turn)):(W="listen",le=ae*.51):oe<2.05?(W="sad",le=G(oe/.29)*(1-G((oe-1.56)/.49))):Oe.walk<1?(W=C>0?"walk":"haul",le=Oe.walk*(C>0?2.32:1.75)%1):C>0&&Oe.peek>0?(W="peek",le=Oe.peek):C<0&&(W="turn",le=n.reduced?.15:.13+.105*st(q*1.89))}else if(_>.23&&!Se)if(re||se)W=L&&_>.86?"together":"walk";else{let Oe=(p+(C<0?2.1:0))%4.2;W=Oe<1.22?"wave":"listen",le=Oe<1.22?Oe/1.22*2%1:q*.62%1}else if(R)W="rescue",le=A;else if(F&&S>1.21)W=Se?"secret":"whisper",le=Se||q*.236%1,Se>.65&&(K-=st((Se-.65)/.35*Xt)*H*.07);else if(I)W="help",le=w;else if(P&&S>1.77)W="hug",le=G((S-1.77)/.866);else if(ot)W="taste",le=Eo(n.shareTime/Vi),B=us(n.shareTime,C>0).plate;else if(z&&["ready","dragging","cutting","served"].includes(n.phase))B=n.reduced?1:G((p-(n.trayAt??0))/.45),W="carry",le=q*.41%1;else if(xe)W=xe.action,le=xe.u;else if(y==="balloons"&&!n.sky&&p-n.popTime<1.01){let Oe=p-n.popTime-(C===1?0:.052);W="ears",le=G(Oe/.136)*(1-G((Oe-(C===1?.54:.45))/.408))}else if(he&&(Ie||fe.prep>.38&&fe.prep<ps||!re&&!se))W=ce.action,le=ce.u,C<0&&Ve.style.setProperty("--snap",String(fe.flash||0));else if(we&&C<0&&S<6.04)W="haul",le=Ge*3.5%1;else if(we&&C>0&&S<6.22)W="watch",le=G((S-3.12)/1.3)*(.87+.13*mn(q*4));else if(we&&C<0&&S>=8.16&&!n.reduced)W="rosy",le=G((S-8.16)/.73)*(1-G((S-10.13)/.52));else if(we)W="offer",le=C<0?G((S-6.04)/.86)*(1-G((S-7.6)/.56)):G((S-6.22)/1.11)*(1-.71*G((S-7.67)/.86));else if(re||se||k&&ke&&_e.end)W="walk";else if(y==="portrait"&&S<3.06&&!Me)W="clap",le=(q*2.19+(C<0?.16:0))%1;else if(!O&&(Me||z||y==="balloons"||y==="portrait")){let Oe=Me?"happy":z&&n.phase==="lit"?"lit":y;(_e.routine!==Oe||!n.reduced&&p>=_e.since+_e.span)&&lS(_e,Oe,p,i[C===1?1:0].gesture),W=_e.gesture,le=hS(_e,p)}if(!xe&&!we&&!n.reduced&&!ae&&oe>=2.05&&!Se&&!Ie&&!R&&!(z&&n.phase!=="lit")&&!(he&&fe.step==="printing")&&W!=="ears"&&W!=="walk"&&W!=="together"&&W!=="dive"&&(!k||n.lockCue?.ready===1)){let Oe=C===1?0:1,bt=!O&&!he&&!v&&!(k&&C<0)?f0(n,Oe):null,$t=!F&&!Me&&!(k&&C<0)?d0(b,Oe,P&&!v):null;(bt||$t)&&({action:W,u:le}=bt||$t)}if(!k&&W==="walk"&&!he&&(ne+=C*st(Xt*Pe)*H*(1-_)*(O?.048:.165)),!O&&!k&&!n.reduced&&!he&&(K+=H*.19*n.walk*(1-_)),!k&&!n.unlockFlight&&!n.reduced&&_e.end&&!Se){let Oe=Math.hypot(ne-_e.end.x,K-_e.end.y),bt=te&&te.top<x&&te.top+te.width*1.2>0,$t=St(1-Math.exp(-16*d),x*(bt?.87:1.21)*d/hn(1,Oe));ne=rt(_e.end.x,ne,$t),K=rt(_e.end.y,K,$t),J=rt(_e.end.width,J,$t)}if(!k&&!n.unlockFlight&&(K=hn(.5*J+5,St(x-.49*J-4,K)),ne=hn(.408*J,St(m-.408*J,ne))),te){if(he&&c>0){let bt=hn(-x*d,St(x*d,he.y-K));K=hn(J*.5+5,St(x-J*.5-5,K+bt*G(c)))}let Oe=g0(te,m,x,C,ne,K,J,G(c),ee);ne=Oe.x,K=Oe.y,J=Oe.width}if((W==="walk"||W==="together")&&!k&&!(he&&Ie&&_<.23)){let Oe=_e.end?Math.hypot(ne-_e.end.x,K-_e.end.y):0;re?_e.travel+=St(d*(C===1?2.06:1.98),d*.34+Oe/hn(J,1)*1.32):_e.travel+=((Math.ceil(_e.travel*2-.5)+.5)/2-_e.travel)*St(1,d*21),le=_e.travel%1}n.reduced&&W!=="taste"&&(le=["hug","sad","shoot","ears"].includes(W)?1:.5),W!=="walk"||O||k||_>.2?_e.face=1:_e.end&&Ga(ne-_e.end.x)>.36&&(_e.face=(ne-_e.end.x)*C<0?-1:1);let Xe=_e.face||1;_e.end={x:ne,y:K,width:J},s[T]={action:W,u:le,face:Xe,tray:B,x:ne,y:K,width:J,depth:O?(C===1?.03:-.03)*(1-D):k?1.12-(C<0?.6*(n.lockCue?.reach||0):0):0};let lt=p0(n,_e,s[T],d);s[T].look=lt;let at=lt.blink>.38&&W==="idle",wn=at?"blink":W,yn=wn==="taste",Mr=W==="whisper"||W==="secret",si=Mr?W==="secret"?13+Math.round(6*le):Math.round(12*le):yn?Math.round(le*(Ff-1)):l[wn]+Math.round((at?lt.blink:le)*(uu[wn]-1)),Sr=(C>0?r.mochiCream:r.cream)?"yes":"no";if(Ve.dataset.cream!==Sr&&(Ve.dataset.cream=Sr),!Ve.classList?.contains("live")){let Oe=W==="idle"||W==="sit"?lt.hx*lt.focus*-4:0;Ve.style.setProperty("--tiltHead",Oe+"deg")}let wr=Mr?5:yn?8:fu,zo=Mr?4:yn?Ff/8:u;Ve.style.setProperty("--poseX",si%wr/(wr-1)*100+"%"),Ve.style.setProperty("--poseY",Math.floor(si/wr)/(zo-1)*100+"%"),Ve.style.setProperty("--rows",zo),Ve.style.setProperty("--face",String(Xe)),Ve.style.setProperty("--tray",String(B)),Ve.style.width=J+"px",Ve.style.transform="translate3d("+(ne-J/2)+"px,"+(K-J/2)+"px,0)",Ve.dataset.act!==W&&(Ve.dataset.act=W)}if(t.print){let _e=he&&_<.05&&fe.step==="printing"&&fe.t>1.48&&fe.t<4.1&&!fe.failed;if(t.print.hidden=!_e,_e){let Ve=t0(fe,s.mochi,s.cocoa);t.print.style.width=Ve.width+"px",t.print.style.transform="translate3d("+Ve.x+"px,"+Ve.y+"px,0) translate(-50%,-50%) rotate("+Ve.angle+"rad)"}}n.gift=null,we&&(n.gift=uS(s,S,He,Q,_,n.reduced)),fS(s,A);for(let _e of i){let Ve=_e.side===1?m*.5-_e.end.x:_e.end.x-m*.5;_e.el.style.setProperty("--overlap",100*Eo(.5-Ve/hn(1,_e.end.width))+"%")}t.pair.dataset.mood=_>.23?"":F&&!R&&S>1.22&&!Se?"whisper":P&&S>2.23?"hug":"",y==="portrait"&&S>1&&(n.unlockFlight=!1),y!=="portrait"&&!k&&(n.unlockFlight=!1)}}function uS(n,e,t,i,s,r){let{cocoa:o,mochi:a}=n,c=o.width,l=st(t*Xt),h=r?1:G((e-3.06)/.53)*(1-G((e-9.88)/.77))*(1-G(s/.23));return{size:c*.525*h,x:rt(o.x-c*.264,a.x+c*.264,t),y:rt(o.y,a.y,t)+c*(.165-.079*l-.02*i),angle:-.49+.97*t+.153*i}}function fS(n,e){let t=n.mochi.action==="rescue",i=n.mochi,s=n.cocoa;if(i.action===s.action&&["together","rescue"].includes(i.action)){let r=i.action==="together"?1:G((e-.14)/.2)*(1-G((e-.74)/.21)),o=(i.x+s.x)/2,a=(i.y+s.y)/2+i.width*(.072+(t?.069*st(Xt*e):.017*mn(i.u*4*Xt)));for(let c of[i,s]){let l=(o-c.x)*2.42/c.width,h=(c.y-a)*2.42/c.width;c.contact={dx:l,dy:h,amount:r*G((.95-Ga(l))/.14)}}}}var{sin:lr,cos:dS,min:hr,max:pS,abs:nE,PI:id}=Math;function mS(n,e,t,i,s){let r=1-n/i,o=G((r-.115)/.245)*G((.885-r)/.245);return o?{index:s,y:n,weight:o,progress:r,size:hr(198,t*.419,i*.205,pS(69,e*.988))}:null}function gS(n,e,t,i,s){let{progress:r,size:o,index:a}=e,c=G((r-.135)/.322),l=G((r-.546)/.331),h=[329,2,22,300,340][a],u=n.canvas.width/i;if(n.setTransform(u,0,0,u,0,0),n.clearRect(0,0,i,s),n.translate(i/2,s/2),a>=2){n.translate((a===3?-1:1)*i*.318,0);let m=hr(.81,i*.278/o);n.scale(m,m)}n.save(),n.globalAlpha=e.weight*(1-.95*l);let f=hr(i*.435,o*2.06);for(let m of[-1,1]){n.save(),n.scale(m,1);let x=g=>o*(.062+.113*lr(6*g+t*.57)*lr(id*g));n.lineWidth=1.5,n.strokeStyle="#b87641ba",n.beginPath();for(let g=0;g<=44;g++){let p=g/44*c;n.lineTo(f*p,x(p))}n.stroke();for(let g=0;g<7;g++){let p=.24+g*.107,y=G((c-p)*5.9);if(!y)continue;let v=hr(o*.21,f*.16)*y;n.save(),n.translate(f*p,x(p)),n.rotate((g%2?1:-1)*(.69+.19*lr(t*1.2+g*1.7)));let _=n.createLinearGradient(0,0,v,.21*v);_.addColorStop(0,"#a66c37"),_.addColorStop(.52,"#f8c677"),_.addColorStop(1,"#fff8ce"),n.fillStyle=_,n.beginPath(),n.moveTo(0,0),n.quadraticCurveTo(.42*v,-.42*v,v,0),n.quadraticCurveTo(.47*v,.38*v,0,0),n.fill(),n.restore()}n.restore()}n.restore(),n.save(),n.globalAlpha=e.weight;let d=o/400*(1+.027*lr(t*1.92));n.scale(d,d),ar(n,c,t,!1,{scatter:l,hue:h}),n.restore();for(let m=0;m<16;m++){let x=(m*.618+t*.14)%1,g=m*2.4+lr(t*.75+m)*.18;n.globalAlpha=e.weight*.78*lr(x*id),n.fillStyle="#fffee2",n.beginPath(),n.arc(dS(g)*(.36+x*.83)*o,lr(g)*.27*o-x*o*.23,1.15+m%3*.48,0,id*2),n.fill()}n.globalAlpha=1}function U0(n,e,t){let i=e.getContext("2d"),s=-1;function r(){let a=innerHeight,c=innerWidth;if(n.crossing=null,!(n.chapter==="lock"||n.reduced))for(let l=1;l<t.length;l++){let h=t[l],u=t[l-1],f=h.getBoundingClientRect().top;if(f<a*.055||f>a*.945)continue;let m=(u.querySelector(".next:not([hidden])")||u.querySelector(".actions")||u.lastElementChild).getBoundingClientRect().bottom,x=h.firstElementChild.getBoundingClientRect().top,g=x-m;if(g>32&&(n.crossing=mS((x+m)/2,g,c,a,l-1)),n.crossing)break}}function o(a){let c=n.crossing;if(!i||!c){e.hidden=!0;return}let l=hr(innerWidth,900),h=hr(innerHeight*.42,430),u=hr(1.65,window.devicePixelRatio||1),f=Math.round(l*u),d=Math.round(h*u);(e.width!==f||e.height!==d)&&(e.width=f,e.height=d,e.style.width=l+"px",e.style.height=h+"px"),e.style.transform="translate3d(-50%,"+(c.y-h/2)+"px,0)",!(!a&&!e.hidden&&n.elapsed-s<.046)&&(e.hidden=!1,s=n.elapsed,gS(i,c,n.elapsed,l,h))}return{measure:r,draw:o}}var xS=[[14,78,1,46,78,5,80,24,82,34,34,124,25,117,13,107,84,122,100,82,108,61,73,60,58,69,95,64,144,13,85,17,57,19,35,47,48,48],[84,108,110,97,174,5,154,12,142,15,114,88,101,114,111,96,131,67,141,72,152,78,109,140,156,99],[189,80,187,53,139,90,154,110,164,123,189,76,192,71,184,86,162,137,203,99,213,88,231,60,220,66,209,73,216,83,235,73,231,86,205,137,247,99],[281,80,279,53,231,90,246,110,256,123,280,76,284,71,272,96,248,173,225,154,211,142,269,118,296,97],[330,79,328,52,280,90,295,110,305,123,329,76,333,71,325,86,303,137,344,99,354,90,361,72,359,72,352,83,340,124,362,111,380,101,397,61,385,69,374,77,386,95,406,78],[410,72,389,112,384,138,456,85],[419,52,419,52,416,57,416,57],[288,133,338,112,455,140,470,93]];function F0(n){let e=n?.getContext("2d");if(!e)return()=>{};let t=[],i=0;for(let[a,c]of xS.entries()){let[l,h]=c,u=.35,f=i,d=[];for(let m=2;m<c.length;m+=6){let x=l,g=h,[p,y,v,_,M,S]=c.slice(m,m+6);for(let A=1;A<=92;A++){let R=A/92,b=1-R,w=(P,z,O,X)=>b*b*b*P+3*b*b*R*z+3*b*R*R*O+R*R*R*X,I=w(x,p,v,M),D=w(g,y,_,S),L=Math.hypot(I-l,D-h)||1e-5,k=Math.max(0,(D-h)/L*.9-(I-l)/L*.28),F=a===6?8:a===7?1.8:1.88+k*(a===0?8.4:6.5);u+=(F-u)*.24,i+=L*(.93+.45*k+.17*Math.sin(i*.033)),d.push({a:l,b:h,x:I,y:D,at:i,width:u}),l=I,h=D}}for(let m of d)a!==6&&(m.width*=Math.min(1,.14+(i-m.at)/13,.18+(m.at-f)/12));t.push(d),i+=a===5?135:46}n.parentElement.classList.add("inked");let s=n.width/480;e.setTransform(s,0,0,s,0,0);let r=e.createLinearGradient(0,0,32,162);r.addColorStop(0,"#64133b"),r.addColorStop(.53,"#98234b"),r.addColorStop(1,"#cb4563");let o=-1;return a=>{let c=Math.min(1,Math.max(0,a))*i;if(o!==c){o>c&&(e.clearRect(0,0,480,170),o=-1),e.strokeStyle=r,e.lineCap="round";for(let l of t)for(let h of l){if(h.at>c)break;h.at<=o||(e.lineWidth=h.width,e.beginPath(),e.moveTo(h.a,h.b),e.lineTo(h.x,h.y),e.stroke())}o=c}}}var{PI:wh,sin:ti,cos:Ro,min:Wa,max:gs}=Math;function yS(n){let e=(i,s)=>{n.beginPath();for(let[r,o]of s)n.lineTo(r,o);n.closePath(),n.fillStyle=i,n.fill()},t=n.createLinearGradient(55,120,270,351);t.addColorStop(0,"#ffdda8"),t.addColorStop(.48,"#fff7ef"),t.addColorStop(.76,"#f3ac85"),t.addColorStop(1,"#bb6249"),e("#8d5350",[[13,142],[188,50],[335,144],[193,355],[160,369]]);for(let[i,s,r,o]of[[211,98,95,338],[91,134,83,8],[260,174,99,318],[154,186,104,339],[302,95,49,12],[129,76,58,310],[48,188,45,322],[214,210,58,9]])n.save(),n.translate(i,s),n.scale(r/172,r/172),ar(n,1,i,!1,{hue:o}),n.restore();e(t,[[9,164],[218,271],[198,379],[143,373]]),e(t,[[342,169],[204,370],[132,391],[153,266]]),e("#e3994e",[[333,176],[151,268],[151,274]]);for(let i of[1,-1])n.save(),n.translate(179,293),n.scale(i,1),e("#b1234a",[[0,0],[76,53],[50,55],[46,72]]),n.fillStyle="#d63855",n.beginPath(),n.moveTo(0,0),n.bezierCurveTo(131,-97,119,65,0,0),n.fill(),n.fillStyle="#901c39",n.beginPath(),n.ellipse(55,2,33,9,.094,0,wh*2),n.fill(),n.restore();n.fillStyle="#ffd676",n.beginPath(),n.arc(180,293,15,0,wh*2),n.fill()}function _S(n,e,t,i,s){let r=n?-1:1,o=t*(n?1.52:1.24)+n,a=s?0:1-G((e-.51-n*.59)/2.9),c=s?0:G((t-i)/3.18),l=ti(wh*c)**2,h=gs(a**.5,Math.sqrt(l)),u=r*(.51+.09*ti(o)+.62*h*Ro(o*3)),f=.27+.16*ti(o*2)+h*(.47+.44*ti(t*32+n))+.25*gs(0,ti(o*.9))**8,d=.068*Ro(o*2)+h*.16*Ro(t*32+n);return{x:(n?.02:.884)+r*(a*(.49+.24*ti(o*4))-.88*l),y:(n?.345:.155)+a*(.41+.28*Ro(o*3))+l*((n?-.25:.14)+.41*ti(c*wh*2)),bank:u,flap:f,lag:d,lift:h}}function vS(n,e){let t=n.getContext("2d");if(!t||e.reduced)return()=>{};let i=Array.from({length:e.limited?13:24},(r,o)=>({i:o,x:0,y:0,vx:0,vy:0})),s=t.createLinearGradient(-1,0,1,1);return s.addColorStop(0,"#fffbdd"),s.addColorStop(.39,"#ffa9b3"),s.addColorStop(1,"#e63879"),(r,o,a)=>{let c=n.getBoundingClientRect(),l=c.width,h=c.height,u=Wa(e.limited?1:1.5,window.devicePixelRatio||1,1350/gs(l,h));if(!(!l||!h)){(n.width!==Math.round(l*u)||n.height!==Math.round(h*u))&&(n.width=Math.round(l*u),n.height=Math.round(h*u)),t.setTransform(u,0,0,u,0,0),t.clearRect(0,0,l,h);for(let f of i){let{i:d}=f,m=(d*.618+r*(.031+.007*(d%4)))%1,x=l*(d%2?.93:.07)+Wa(l*.155,171)*ti(d*9+r*.51),g=m*(h+64)-32,p=x+f.x+c.left-a?.x,y=g+f.y+c.top-a?.y,v=a?28*G(1-Math.hypot(p,y)/123):0;f.vx=(f.vx+o*((p||0)*v-4*f.x))*Math.exp(-o*2.7),f.vy=(f.vy+o*((y||0)*v-4*f.y))*Math.exp(-o*2.7),f.x+=f.vx*o,f.y+=f.vy*o;let _=5+d%9;t.save(),t.translate(x+f.x,g+f.y),t.rotate(d+ti(r+d)+r*.67),t.scale(_,_*(.6+.36*ti(r*1.7+d))),t.globalAlpha=.44+.31*Ro(d),t.fillStyle=s,t.beginPath(),t.moveTo(0,1),t.bezierCurveTo(-2,-.53,-.64,-1.46,0,-.83),t.bezierCurveTo(.69,-1.48,1.57,-.5,0,1),t.fill(),t.restore()}}}}function O0(n,e,t){let i=e.querySelector(".garden-frame"),s=document.querySelector("#flowersForYou"),r=[...e.querySelectorAll(".visitor")],o=F0(e.querySelector("h2 canvas")),a=vS(e.querySelector("#drift"),n),c=t.map(_=>_.querySelector("canvas").getContext("2d")),l=[-10,-10],h=[],u=[],f=!1,d=!1,m=-10,x=0,g=0,p=_=>{n.reduced||n.elapsed-l[_]<3.18||(l[_]=n.elapsed)},y=_=>{n.reduced||(u[_]=n.elapsed,h[_]=n.blooms?.[_]?.open||0)};function v(_){if(n.chapter!=="portrait"){d=!1,s.hidden=!0;return}let M=n.sceneAge,S=n.reduced?0:n.elapsed;d||(d=!0,m=-10,h.length=u.length=0,l.fill(-10)),o(n.reduced?1:(M-.32)/4.38);let A=i.getBoundingClientRect(),R=n.attention&&S-n.attention.at<1.18?n.attention:null,b=R?(R.x-A.left)/gs(1,A.width)-.5:0,w=R?(R.y-A.top)/gs(1,A.height)-.5:0,I=1-Math.exp(-_*7);x+=(gs(-.65,Wa(.65,b))-x)*I,g+=(gs(-.65,Wa(.65,w))-g)*I,i.style.setProperty("--tiltX",-g*8+"deg"),i.style.setProperty("--tiltY",x*11+"deg"),i.style.setProperty("--gloss",23+x*49+ti(S*.82)*11+"%");let D=n.reduced?0:G((-e.getBoundingClientRect().top/innerHeight-.042)/.36),L=S-m>(n.limited?.064:.035)||S<m;n.blooms=c.map((F,P)=>{let z=S-u[P],O=n.reduced?1:u[P]!=null?h[P]*(1-G(z/.54))+G((z-.54)/1.94):G((M-.18-P*.41)/2.84),X=S+2*P;if(F&&L&&!t[P].classList.contains("live")){let te=F.canvas.width/400;F.setTransform(te,0,0,te,0,0),F.clearRect(0,0,400,400),F.save(),F.translate(200,200),ar(F,O,X,P===1,{scatter:D,hue:[333,8,301][P]}),F.restore()}return{open:O,time:X,scatter:D,sun:x}}),L&&(a(S,Wa(.08,S-m),R),m=S),n.wings=r.map((F,P)=>{let z=_S(P,M,S,l[P],n.reduced);return F.style.transform="translate(-50%,-50%) translate("+A.width*z.x+"px,"+A.height*z.y+"px)",F.style.setProperty("--bank",z.bank+"rad"),F.style.setProperty("--fold",gs(.27,Ro(z.flap))),z});let k=n.gift;if(s.hidden=!k||k.size<1,!s.hidden){if(!f){let F=s.getContext("2d");F&&yS(F),f=!0}s.style.width=k.size+"px",s.style.transform="translate3d("+k.x+"px,"+k.y+"px,0) translate(-50%,-73%) rotate("+k.angle+"rad)"}}return{frame:v,open:y,fly:p,flying:()=>l.some(_=>n.elapsed-_<3.18)}}function sd(n,e,t){let i=n+.128*Math.sin(2*n),s=Math.sin(i),r=.402*e*Math.cos(i),o=Math.min(t*.246,e*.17)*s*(1+.105*s)-r*.104;return{x:r,y:o,z:s,depth:.365*e*s,scale:.822+.178*s,angle:.036*Math.cos(i),light:.856+.144*s}}function B0(n,e){let t=[];for(let i=0;i<=144;i++){let s=sd(Math.PI*(.5+i/72),n,e);t.push((i?"L":"M")+(n*.5+s.x).toFixed(2)+" "+(e*.5+s.y).toFixed(2))}return t.join("")+"Z"}function k0(n,e,t,i){let s=(n>e/2?n-e:n)*2*Math.PI/e,r=Math.max(0,Math.min(1,(t-.1)/1.64)),o=r*r*(3-2*r),a=Math.PI/2+i+s*o,c=Math.max(0,Math.min(1,(t-.12-.113*Math.abs(s))/.64));return{a,scale:c*c*(3-2*c),spread:o}}function z0(n,e){let t=[],i=new Di(1,1),s=document.querySelector("#cosmos");function r(a){let c=a.querySelector("img");if(!c?.complete||!c.naturalWidth)return;let l=document.createElement("canvas");l.width=320,l.height=352;let h=l.getContext("2d");if(!h||!h.roundRect)return;let u=h.createLinearGradient(0,0,300,362);for(let[y,v]of[[0,"#ffdd79"],[.31,"#fffaf1"],[.58,"#e99039"],[.83,"#ffea92"],[1,"#da8844"]])u.addColorStop(y,v);h.fillStyle=u,h.beginPath(),h.roundRect(0,0,320,352,51),h.fill(),h.beginPath(),h.roundRect(11,11,298,330,40),h.clip();let f=Math.max(298/c.naturalWidth,330/c.naturalHeight),d=c.naturalWidth*f,m=c.naturalHeight*f;h.drawImage(c,(320-d)*.5,11+(330-m)*.3,d,m);let x=new fa(l);x.colorSpace=Ct,x.anisotropy=2;let g=new Ht({map:x,alphaTest:.5,toneMapped:!1}),p=new je(i,g);return p.visible=!1,n.add(p),p}function o(a,c,l){if(e.overPool||!l){t.forEach((d,m)=>{d&&(d.visible=!1,e.memoryCards[m].classList.remove("printed"))});return}let h=e.memoryCards||[],u=s.getBoundingClientRect(),f=h[0]?.offsetWidth||0;h.forEach((d,m)=>{let x=d.orbit;if(!x||!f)return;let g=t[m]??=r(d);if(!g)return;d.classList.add("printed");let p=f*x.scale;g.scale.set(p,1.1*p,1),g.rotation.z=-x.angle,g.visible=p>.25,g.position.set(u.left+u.width*.5-a*.5+x.x,c*.5-u.top-u.height*.5-x.y,x.depth),g.material.color.setScalar(x.light)})}return o}var yi=n=>Math.min(1,Math.max(0,n));function yt(n,e,t){let i=yi((t-n)/(e-n));return i*i*(3-2*i)}var Co=(n,e,t)=>n+(e-n)*t,{sin:xs,cos:bS,atan2:MS,PI:SS,min:ys,max:wS}=Math,rd=.76,Eh=1.5,Rh=3.78,H0=MS(Eh,Rh)-.1566,Th=bS(H0),Ah=xs(H0),TS=.5+rd*Math.tan(.1566);function od(n,e,t,i,s){let r=yt(0,.62,n),o=yi((n-.54)/(1.36-.54))**2,a=s?i*.37:e.top+e.height*.5,c=e.width||ys(t*.26,i*.14);return{x:t*.5+xs(SS*n/1.36)*ys(.075*t,i*.059),y:Co(Co(a,.398*i,r),TS*i,o),size:Co(c,ys(t*.29,i*.18),r)*(1-.34*o)*(1-.68*yt(1.293,1.36,n)),xAngle:.12-.43*r-.99*o,yAngle:.25*xs(n*6.13)+.64*o,zAngle:-.09-.23*xs(3.71*n)+.38*o}}function V0(n,e,t){let i=(.5-n.y/t)/rd,s=Rh/(Th+i*Ah),r=wS(0,Eh+s*(i*Th-Ah)),o=Rh*Th+(Eh+r)*Ah,a=s/o;return{x:e/2+(n.x-e/2)*a,y:t*(.5+rd*((Eh+r)*Th-Rh*Ah)/o),width:n.size*a,height:n.size*a*a,distance:r}}function G0(n,e){let t=[];for(let i of[n,e?.developedImage])i?.complete&&i.naturalWidth&&i.naturalHeight&&!t.some(s=>s.src===i.src)&&t.push(i);return t}function W0(n,e,t){let i=yi((n-2.85-e*.17)/1.22),s=e?1:-1,r=ys(.098,t*.156)*(.45+.79*i);return{x:s*ys(.24,t*.246)*(.68+.39*i)+ys(.012,.022*t)*xs(5*i+2*e),y:.256-.525*i+.048*e+.022*xs(3.8*i+2*e),radius:r,alpha:yt(.01,.28,i)*(1-yt(.72,1,i))}}function X0(n,e,t,i){let s=yt(4.06,5.14,n),r=e?.width||ys(.36*t,.27*i),o=ys(t,i)*(.062+.017*xs(11.3*n));return{x:Co(t/2,e?e.left+r/2:t/2,s),y:Co(i/2,e?e.top+e.height/2:i/2,s),size:Co(o,r,yt(3.91,5.24,n)**1.55),glow:yt(3.45,4.05,n),tilt:(1-s)*.18*xs(n*4.8)}}function q0(n){let e=yt(2.62,3.04,n)*(1-yt(3.52,4.74,n));return{cutoff:2e4*.044**e,depth:e}}var{sin:cd,cos:ad,min:Y0,max:AS,PI:ES}=Math;function Z0(n){let e=document.createElement("canvas");return e.width=e.height=n,e}function K0(n){let e=Z0(192),t=e.getContext("2d");return(i,s,r,o,a)=>{if(!o||i<.11||i>=1.36)return;let c=V0(o,s,r),l=c.distance,h=yt(.11,.51,i)*(1-yt(1.31,1.36,i)),u=192;t.clearRect(0,0,u,u),t.save(),t.translate(96,96),t.rotate(o.zAngle),t.scale(ad(o.yAngle),ad(o.xAngle)),o.keep?(t.fillStyle="#ffbdcf",t.shadowColor="#ff86b9",t.shadowBlur=12,t.textAlign="center",t.textBaseline="middle",t.font="125px Georgia,serif",t.fillText("\u2665",0,12)):a?.naturalWidth&&t.drawImage(a,-96,-96,192,192),t.restore();let f=(c.x-s*.5)/r,d=c.y/r-.5,m=c.width/r,x=c.height/r;n.save(),n.translate(f,d),n.scale(m,-x);let g=n.createRadialGradient(0,0,0,0,0,.82);g.addColorStop(0,o.keep?"#ff76b4b5":"#ffc67684"),g.addColorStop(1,"#d2327d00"),n.globalAlpha=h*.76,n.fillStyle=g,n.fillRect(-1,-.78,2,1.56),n.globalCompositeOperation="source-over";let p=Y0(64,AS(16,Math.round(c.height*.56)));for(let y=0;y<p;y++){let v=(c.y-y*c.height/p)*.29,_=cd(v+i*8)+.52*cd(v*2.46-i*7.81),M=(.019+.017*l)*_;n.globalAlpha=yi(h*(.6+.12*_+.08*ad(v*.5-i*3))),n.drawImage(e,0,y*u/p,u,u/p,M-.5,y/p-.5,1,1.07/p)}n.restore()}}function J0(n){let e=Z0(224),t=e.getContext("2d");t.translate(112,112),t.beginPath(),t.arc(0,0,94,0,2*ES),t.clip();let i=n.naturalWidth,s=n.naturalHeight,r=Y0(i,s);t.globalAlpha=.37,t.drawImage(n,(i-r)*.5,(s-r)*.3,r,r,-94,-94,188,188),t.globalAlpha=1;let o=t.createRadialGradient(-8,-7,4,0,0,95);for(let[a,c]of[[0,"#86dfff08"],[.68,"#67c3fa21"],[.88,"#1658b058"],[.956,"#9aedff83"],[.99,"#fce6ffc4"],[1,"#5e89f4a8"]])o.addColorStop(a,c);t.fillStyle=o,t.fillRect(-95,-95,190,190),t.lineCap="round";for(let[a,c,l,h,u]of[[87,3.5,4.83,3,"#9adfff"],[80,3.88,4.35,7,"#fffaffeb"],[88,.24,1.51,3,"#ffbfe6"],[83,.56,.84,4,"#ffedfa"]])t.lineWidth=h,t.strokeStyle=u,t.beginPath(),t.arc(0,0,a,c,l),t.stroke();return e}function $0(n,e,t,i){if(!(t<2.85||t>4.26)){n.save(),n.globalCompositeOperation="source-over";for(let[s,r]of e.entries()){let{x:o,y:a,radius:c,alpha:l}=W0(t,s,i);if(l<=0)continue;n.save(),n.translate(o,a);let h=1+.034*cd(t*11+s*3);n.scale(h,1/h);let u=c*1.19;n.globalAlpha=l*.91,n.drawImage(r,-u,-u,2*u,2*u),n.restore()}n.restore()}}function j0(n,e,t,i,s,r){if(e<3.45)return;let{x:o,y:a,size:c,glow:l,tilt:h}=X0(e,s,t,i),u=c/i,f=1-yt(4.64,5.72,e);n.save(),n.translate((o-t/2)/i,(a-i/2)/i),n.rotate(h);let d=n.createRadialGradient(0,0,0,0,0,u*1.53);d.addColorStop(0,"#ffe2ab"),d.addColorStop(.23,"#ff689fb8"),d.addColorStop(.54,"#ff3aae47"),d.addColorStop(1,"#a636c900"),n.globalAlpha=l*f*.91,n.fillStyle=d,n.fillRect(-u*1.54,-u*1.54,u*3.08,u*3.08),n.globalCompositeOperation="source-over",n.globalAlpha=l,r?.naturalWidth?n.drawImage(r,-u/2,-u/2,u,u):(n.font=.97*u+"px Georgia,serif",n.fillStyle="#ff809e",n.textAlign="center",n.textBaseline="middle",n.fillText("\u2665",0,0)),n.globalCompositeOperation="lighter",n.globalAlpha=l*f*.55,n.fillRect(-u*1.54,-u*1.54,u*3.08,u*3.08),n.restore()}var sn=n=>globalThis.__birthdayFiles?.[n]||n;var Q0=`// Linear camera coordinates. +Y is up and the pool lies in the XZ plane.
// The frame is in display space, including the original night sky.
precision highp float;
uniform float sec;
uniform vec2 size;
uniform sampler2D skyMap;
uniform sampler2D noiseMap;
out vec4 color;
const vec3 peach=vec3(1.,.57,.33);
const vec3 rose=vec3(1.,.27,.62);
const vec3 ice=vec3(.18,.87,1.);
const float lens=.76;

float ramp(float a,float b,float t){return smoothstep(a,b,t);}
float sq(float x){return x*x;}
float fall(float x){return exp(-x*x);}
mat2 turn(float a){float s=sin(a),c=cos(a);return mat2(c,s,-s,c);}
vec3 grain(vec2 p){return textureLod(noiseMap,p/256.,0.).rgb;}
float fbm(vec2 p){
  mat2 m=mat2(1.65,-1.27,1.27,1.65);
  float n=grain(p).r*.53;
  p=m*p+12.51;
  n+=grain(p).r*.26;
  p=m*p+13.21;
  n+=grain(p).r*.14;
  return n+grain(m*p).r*.07;
}
float stars(vec2 p){
  vec2 g=floor(p), f=fract(p)-.5;
  vec3 k=grain(g+.5);
  vec2 d=f-(k.rg-.5)*.72;
  float v=dot(d,d);
  return ramp(.71,.99,k.z)*(.64+.36*sin(sec*2.6+k.y*46.))*(exp(-v*680.)+exp(-v*110.)*.29);
}
vec3 sky(vec3 d){
  float a=atan(d.x,-d.z);
  float h=max(0.,d.y);
  vec2 q=vec2(a,h);
  vec3 light=textureLod(skyMap,vec2(.5+a*.37,.029+h*1.11),0.).rgb;
  light*=mix(vec3(.84,.61,.85),vec3(.52,.61,.99),ramp(.01,.54,h));
  light+=vec3(.14,.053,.27)*fall((h-.26)*3.5);
  light+=vec3(.73,.65,.81)*(stars(q*52.)+stars(q*126.)*.49)*ramp(.013,.27,h);
  light+=peach*.27*fall(h*10.);
  light+=rose*.36*fall(h*38.);
  // A luminous crescent and its pearly penumbra.
  vec2 m=q-vec2(.105,.193);
  float r=length(m);
  float moon=(1.-ramp(.054,.056,r))*ramp(.048,.050,length(m-vec2(.017,.02)));
  light+=vec3(1.,.88,.64)*moon*1.09+peach*(.12*fall(6.*r)+.36*fall(16.*r));
  return light;
}
vec3 pool(vec2 p,float t){
  // The dolly starts wide. The eye tips down while accelerating to
  // the envelope's point of contact, tangent to the vertical at entry.
  float e=pow(clamp((t-1.4)/1.45,0.,1.),1.75);
  vec3 eye=vec3(0.,1.5*(1.-e*e),3.78*sq(1.-e));
  float pitch=atan(1.5*(1.+e),max(.001,3.78*(1.-e)))-.1566*(1.-ramp(1.4,2.64,t));
  vec2 q=turn(.115*sin(3.14159*e))*p;
  vec3 d=normalize(vec3(q,-lens));
  d.yz=turn(-pitch)*d.yz;
  if(d.y>=0.)return sky(d);
  float depth=eye.y/max(-d.y,.0001);
  vec2 pt=eye.xz+depth*d.xz;
  float r=length(pt);
  // Cross currents at three scales change the reflected sky. Fade
  // fine normals at grazing angles instead of aliasing at the horizon.
  vec2 z=pt*vec2(1.5,2.6);
  vec2 wind=grain(z+vec2(.23,-.51)*t).rg-.5;
  vec2 micro=grain(5.7*z+wind*.76-vec2(.3,1.1)*t).gb-.5;
  vec2 cap=grain(z*17.+micro*1.2+vec2(.5,1.3)*t).br-.5;
  vec2 slope=(wind*.108+micro*.085+cap*.035)*vec2(.83,1.14)*ramp(.02,.19,-d.y);
  float a=max(0.,t-1.36);
  // Deep water gravity waves disperse after impact. Shorter ripples
  // trail the leading crest and break up in the prevailing current.
  float wave=r-a*1.78+.042*wind.y+.018*micro.r;
  float inner=r-a*1.12+.029*wind.x;
  float backwash=sin(inner*49.)*fall(inner*4.8)*exp(-a*1.6);
  float wake=fall(wave*3.85)+.46*fall((wave+.36)*4.9);
  float rings=sin(27.*wave-4.*wave*wave+.54*wind.x+.21*micro.y);
  float energy=ramp(0.,.09,a)*exp(-1.07*a);
  slope+=pt/max(.001,r)*(rings*wake+.57*backwash)*energy*.32;
  vec3 n=normalize(vec3(slope.x,1.,slope.y));
  vec3 reflected=reflect(d,n);
  reflected.y=abs(reflected.y);
  float glancing=pow(1.-max(0.,dot(n,-d)),3.);
  vec3 light=sky(reflected)*(.59+.35*glancing);
  light+=vec3(.012,.056,.173)+ice*.095*sq(.72+wind.x*.3+micro.y*.24);
  light+=vec3(.25,.063,.33)*exp(-r*.56);
  float h=reflect(d,n).y;
  float shine=reflect(d,n).x-.10;
  light+=peach*fall(shine*14.)*fall((h-.19)*4.)*(.28+1.45*ramp(.1,.43,cap.r+micro.r));
  light+=vec3(.95,.47,.94)*fall(wave*16.)*(.64+micro.x)*energy;
  light+=(peach+vec3(.1,.16,.43))*wake*energy*(.17+pow(abs(rings),6.)*(.94+.53*wind.x));
  light+=rose*fall(1.65*r)*ramp(.55,1.31,t)*(.31+.18*sin(32.*wave)*energy);
  light+=vec3(1.,.78,.49)*fall(r*5.)*fall(a*6.)*ramp(1.23,1.4,t)*1.44;
  light+=ice*fall(r*3.6)*ramp(2.12,2.86,t)*.32;
  float foam=fall((r-.76*a-.04*wind.x)*16.)*energy;
  light+=vec3(.88,.81,1.)*foam*(.31+1.8*max(0.,cap.x+micro.y));
  light+=ice*energy*.39*abs(backwash)*(.59+cap.y);
  light=mix(light,vec3(1.,.53,.66),.71*exp(-abs(d.y)*61.));
  return light;
}
vec3 plunge(vec2 p,float t){
  float travel=t-2.85;
  float space=ramp(3.32,4.98,t);
  float r=length(p);
  float bank=.27*sin(travel*1.38);
  vec2 s=turn(bank)*p;
  // Refracted light shafts. The light source slips behind the viewer
  // and the shafts dissolve into a violet nebula as depth increases.
  float v=.89-s.y+.22*travel;
  float u=(s.x-.11)/v;
  float shafts=fbm(vec2(u*14.+travel*.98,v*.7));
  shafts+=.26*grain(vec2(69.*u+travel,1.41*v)).r;
  float focus=fall((u+.22)*1.5);
  vec3 sea=mix(vec3(.035,.028,.203),vec3(.068,.41,.71),exp(-1.64*v)*1.15);
  sea+=ice*(.066+1.05*pow(shafts,3.))*exp(-v*1.37)*(.9+focus);
  sea+=vec3(.27,.056,.37)*fall(length(p+vec2(.31,.19))*2.86);
  vec2 path=s*vec2(2.65,4.43)/v+vec2(.07,t*1.54);
  float beams=abs(fbm(path+vec2(t*.18,.17))-fbm(path*1.22-vec2(.5,t*.22)));
  sea+=ice*.36*fall(beams*23.)*ramp(.1,.64,s.y)*exp(-.71*travel);
  // Tunnel coordinates advance along the viewing direction. Swirling
  // dust and lights at different depths move out from the vanishing point.
  float inv=1./(.064+r);
  vec2 rad=s*inv;
  float ang=atan(s.y,s.x);
  float phase=inv*1.4+travel*4.8;
  vec2 uv=turn(.22*phase+.29*travel)*rad*2.57-vec2(.13,.24)*phase;
  float dust=fbm(uv+grain(rad*5.+travel*.2).rg*.44);
  float filament=fbm(uv*2.82+.29*phase);
  vec3 spaceCol=vec3(.052,.019,.161);
  vec3 cloud=mix(vec3(.22,.38,1.),vec3(.98,.17,.68),.5+.48*sin(ang*2.+.21*phase));
  spaceCol+=cloud*pow(max(0.,dust*1.15+filament*.36-.36),2.)*(.74+.32*sin(phase*1.4));
  spaceCol+=peach*.48*ramp(.62,.86,dust)*ramp(.46,.75,filament);
  vec3 light=mix(sea,spaceCol,space);
  float intensity=ramp(3.08,4.82,t);
  light+=mix(ice,rose,space)*(.18+.25*intensity)*fall(r*5.);
  // Leave space in the middle for the ruby at the end of the tunnel.
  light+=peach*(.37*fall(18.*r)+.12*fall(6.*r))*intensity;
  light+=ice*.24*fall((r-.18-.026*sin(ang*5.+t*3.))*17.)*fall((t-3.47)*2.1)*dust;
  // Land in the same patch of sky that is behind the photo orbit.
  float aspect=size.x/size.y;
  vec2 bg=p/max(1.,aspect/1.5)/vec2(1.5,1.);
  vec3 night=textureLod(skyMap,.5+bg,0.).rgb;
  light=mix(light,night,ramp(4.63,5.51,t));
  return light;
}
// A cap of water on the lens magnifies the image inside it. Integrate
// the bend before shading the ray so we need only one full scene sample.
vec2 bead(vec2 p,float grid,float seed,float life,inout vec2 shine){
  float age=max(0.,sec-2.51);
  mat2 tilt=turn(seed*2.18);
  p=tilt*p;
  vec2 id=floor(p*grid+seed);
  vec3 k=grain(id+floor(seed*37.17)+.5);
  vec2 q=fract(p*grid+seed)-.5-(k.bg-.5)*.43;
  q=transpose(tilt)*q;
  q.y+=(age*age-.32)*(.024+.11*k.g);
  float wet=life*ramp(.0,.14,age-.29*k.b)*ramp(.52,.64,k.r);
  float radius=(.059+.164*sq(fract(k.r*17.9)))*wet;
  q.x*=1.+.08*sin(17.*q.y+seed);
  q.y*=.89+.09*k.g;
  float r=length(q);
  if(r>=radius||radius<.002)return vec2(0.);
  vec2 uv=q/radius;
  float z=sqrt(max(0.,1.-dot(uv,uv)));
  float mask=ramp(.03,.39,z)*wet;
  vec3 norm=vec3(uv,z);
  float sparkle=pow(max(0.,dot(norm,vec3(-.38,.55,.744))),46.);
  float edge=fall((z-.47)*6.);
  shine+=mask*vec2(.13+.35*edge,.71*sparkle+edge*(.21-.18*uv.y)+.32*fall((z-.68)*6.)*max(0.,-uv.y));
  return -mask*(q*.68+uv*.039)/grid;
}
void main(){
  vec2 p=(gl_FragCoord.xy-.5*size)/size.y;
  float t=sec;
  float side=length(p/vec2(max(1.,size.x/size.y),1.));
  vec2 glint=vec2(0.);
  if(t>2.51&&t<3.57){
    float wet=1.-ramp(2.92,3.57,t);
    vec2 ray=bead(p,6.3,4.19,wet,glint);
    ray+=bead(p,14.6,8.74,wet,glint);
    p+=ray;
  }
  float r=length(p);
  float jump=fall((t-2.85)*5.3);
  // The waterline crosses the lens bottom first, then breaks up into
  // blue shafts. Keep contrast throughout the crossing, even at night.
  float blendTime=t-.165*p.y;
  if(t>2.49&&t<3.22){
    float rim=fbm(p*9.+vec2(0.,t*1.54))-.5;
    blendTime+=.105*rim;
    p*=1.+jump*(.069*sin(r*28.-t*19.)+.15*rim);
  }
  float under=ramp(2.72,2.99,blendTime);
  vec3 c=vec3(0.);
  if(under<1.)c=pool(p,min(t,2.82));
  if(under>0.){
    vec3 water=plunge(p,max(t,2.8));
    c=under>=1.?water:mix(c,water,under);
  }
  c*=1.-ramp(.17,.89,side)*.47*(1.-ramp(4.74,5.4,t));
  vec3 veil=mix(vec3(.075,.37,.64),vec3(.27,.75,.85),fall(2.94*r));
  c=mix(c,veil,.55*jump);
  c+=ice*.16*fall(29.*(blendTime-2.85))*(.84+.16*cos(36.*r));
  c+=peach*fall(4.6*(t-4.99))*.18*fall(2.49*r);
  c=c*(1.-glint.x)+vec3(.78,.95,1.)*glint.y;
  // A soft shoulder rolls off sky and ripple highlights.
  vec3 hot=max(vec3(0.),c-.73);
  c=min(c,vec3(.73))+.27*hot/(hot+.27);
  c+=.009*(grain(gl_FragCoord.xy).r-.5);
  color=vec4(c,1.);
}
`;var{sin:_i,cos:Xa,min:_s,max:Ch,PI:qa,exp:CS}=Math;function IS(n){let e=n.getContext("webgl2",{alpha:!1,antialias:!1,depth:!1,powerPreference:"low-power"});if(!e)return null;let t=e.createProgram();function i(u,f){let d=e.createShader(u);e.shaderSource(d,`#version 300 es
`+f),e.compileShader(d),e.attachShader(t,d),e.deleteShader(d)}if(i(e.VERTEX_SHADER,"void main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(p*2.-1.,0.,1.);}"),i(e.FRAGMENT_SHADER,Q0),e.linkProgram(t),!e.getProgramParameter(t,e.LINK_STATUS))return null;e.useProgram(t);let s=e.getUniformLocation(t,"sec"),r=e.getUniformLocation(t,"size");function o(u,f,d){e.activeTexture(e.TEXTURE0+f),e.bindTexture(e.TEXTURE_2D,e.createTexture());for(let m of[e.TEXTURE_MIN_FILTER,e.TEXTURE_MAG_FILTER])e.texParameteri(e.TEXTURE_2D,m,e.LINEAR);for(let m of[e.TEXTURE_WRAP_S,e.TEXTURE_WRAP_T])e.texParameteri(e.TEXTURE_2D,m,d);e.uniform1i(e.getUniformLocation(t,u),f)}let a=95431,c=new Uint8Array(256*256*3);for(let u=0;u<c.length;u++)a=Math.imul(1664525,a)+1013904223>>>0,c[u]=a>>>24;o("noiseMap",1,e.REPEAT),e.texImage2D(e.TEXTURE_2D,0,e.RGB,256,256,0,e.RGB,e.UNSIGNED_BYTE,c),o("skyMap",0,e.CLAMP_TO_EDGE);let l=new Image,h={ready:!1,paint(u,f,d){let m=_s(devicePixelRatio||1,Math.sqrt(124e4/(f*d))),x=Math.round(f*m),g=Math.round(d*m);(n.width!==x||n.height!==g||!h.readySize)&&(h.readySize=!0,n.width=x,n.height=g,e.viewport(0,0,x,g),e.uniform2f(r,x,g)),e.uniform1f(s,u),e.drawArrays(e.TRIANGLES,0,3)}};return l.onload=()=>{e.isContextLost()||(e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!0),e.texImage2D(e.TEXTURE_2D,0,e.RGB,e.RGB,e.UNSIGNED_BYTE,l),h.ready=!0,h.paint(0,160,96))},l.src=sn("night.webp"),n.addEventListener("webglcontextlost",()=>{h.ready=!1,n.hidden=!0}),h}function ld(n,e=!1){let t=document.createElement("canvas");t.width=t.height=96;let i=t.getContext("2d");i.translate(48,48);let s=i.createRadialGradient(0,0,0,0,0,46),r=e?[[0,"#ebfff5"],[.07,"#7effea"],[.18,"#46fcf1bb"],[.33,"#14ddff52"],[1,"#428fff00"]]:n?[[0,"#2040a200"],[.62,"#4786fc0d"],[.74,"#96f1ff38"],[.8,"#cffbffce"],[.83,"#b9d7ff61"],[.88,"#74a3fc00"]]:[[0,"#ffffff"],[.11,"#fffdeb"],[.19,"#ffdfa0cc"],[.37,"#ff967052"],[1,"#ff78ce00"]];for(let[o,a]of r)s.addColorStop(o,a);return i.fillStyle=s,i.fillRect(-48,-48,96,96),n&&(i.strokeStyle="#e3ffffea",i.lineWidth=5,i.lineCap="round",i.beginPath(),i.arc(0,0,31,3.82,4.63),i.stroke(),i.strokeStyle="#f8b5ffb8",i.lineWidth=3,i.beginPath(),i.arc(0,0,33,.7,1.39),i.stroke()),t}function PS(n){let e=n.getContext("2d");if(!e)return null;let t=ld(!0),i=ld(!1),s=ld(!1,!0),r=K0(e),o=104,a=()=>(o=o*16807%2147483647)/2147483647,c=Array.from({length:610},(f,d)=>({a:a()*2*qa,r:.038+a()**.7*2.71,z:a()*7,sz:a(),rate:.58+a()*.57,bubble:d%6===0})),l=Array.from({length:87},()=>({v:.15+a()*.88,a:a()*qa*2,l:.34+a()*.83,k:a()}));function h(f,d,m,x,g=i){x<=.01||(e.globalAlpha=yi(x),e.drawImage(g,f-m,d-m,2*m,2*m))}let u=Array.from({length:148},()=>({a:a()*2*qa,z:a(),phase:a()*qa*2,rate:.7+.44*a()}));return(f,d,m,x,g={},p)=>{let y=_s(1.55,devicePixelRatio||1,Math.sqrt(151e4/(d*m)));(n.width!==Math.round(d*y)||n.height!==Math.round(m*y))&&(n.width=Math.round(d*y),n.height=Math.round(m*y));let v=n.width,_=n.height;if(e.setTransform(1,0,0,1,0,0),e.clearRect(0,0,v,_),e.setTransform(_,0,0,_,v/2,_/2),e.globalCompositeOperation="lighter",r(f,d,m,x,g.letter),f<2.85){let D=yi((f-1.4)/1.45)**1.75,L=.115*_i(D*qa),k=1.5*(1-D*D),F=3.78*(1-D)**2,P=Math.atan2(1.5*(1+D),Ch(.001,3.78*(1-D)))-.1566*(1-yt(1.4,2.64,f)),z=.76*Math.tan(Math.atan2(k,F)-P),O=Ch(0,f-1.36),X=yt(1.09,1.37,f)*(1-yt(2.55,2.84,f));e.rotate(L),h(0,z,.068+.062*CS(-10*O),X*.68);for(let te of l){let ue=Xa(te.a)*te.l*O,pe=_i(te.a)*te.l*O,we=te.v*O*2.24-2.79*O*O;if(we<0)continue;let Ge=(k-we)*_i(P)+(F-pe)*Xa(P),He=(k-we)*Xa(P)-(F-pe)*_i(P);h(.76*ue/Ge,.76*He/Ge,.003+te.k*.012,X*yi(we*13))}if(e.rotate(-L),f<1.4)return}let M=yt(2.54,3.08,f)*(1-yt(3.78,4.43,f));if(M>0)for(let D of u){let L=(f-2.54)*D.rate,k=1.85+D.z*2.8-L*1.25;if(k<.26)continue;let F=D.a+.18*L+.062*_i(3*L+D.phase),P=(.21+D.z*.72+.12*_i(D.phase))/k,z=Xa(F)*P,O=_i(F)*P-.046*L;if(Math.abs(O)>.58||Math.abs(z)>d/m*.5+.06)continue;let X=.38+.62*(.5+.5*_i(L*5.2+D.phase))**3,te=_s(.038,(.009+.019*D.z)/k);h(z,O,te,X*M,s),h(z+.43*te,O+.26*te,te*.44,X*M*.78,s)}let S=Ch(0,f-2.21),A=1.82*S*S,R=_i(S*.99)*.27+yt(3.4,5.2,f)*.57,b=yt(2.48,3.07,f)*(1-yt(4.56,4.96,f)),w=yt(2.6,3.03,f)*(1-yt(3.47,4.24,f)),I=yt(3.43,4.7,f)*(1-yt(4.88,5.48,f));for(let D of c){let L=(D.z+35-A*D.rate)%7;if(L<.06)continue;let k=D.r/L,F=D.a+R*D.rate+.24*I/L,P=k*Xa(F),z=k*_i(F)-(D.bubble?.13*w*S/L:0);if(Math.abs(z)>.57||Math.abs(P)>.5*d/m+.08)continue;let O=b*_s(1,(7-L)*1.2)*(.26+D.sz*.71)*(1-.48*w),X=(.004+D.sz*.023)/L;if(D.bubble&&w>.015)h(P,z,_s(.073,X*2),O*w,t);else{if(I>.015){e.globalAlpha=yi(O*I*.74),e.lineWidth=_s(.0024,.0021/L),e.strokeStyle=D.bubble?"#abefff":"#ffd7b6";let te=I*_s(.41,.38/L);e.beginPath(),e.moveTo(P,z),e.lineTo(P*(1-te)+z*.023*I,z*(1-te)-P*.023*I),e.stroke()}h(P,z,_s(.056,X),O,w>.25?s:i)}}$0(e,g.frames||[],f,d/m),j0(e,f,d,m,p,g.gem)}}function ex(n,e){let t=n.querySelector(".water"),i=n.querySelector(".drift"),s=n.querySelector("video"),r=document.querySelector("#fallingLetter"),o,a,c,l=!1,h={frames:[]},u=document.querySelector("#cosmos .crystal");function f(){if(!l){l=!0;try{o=IS(t)}catch{}try{a=PS(i)}catch{}if(a)for(let[y,v]of[["letter","envelope"],["gem","heart"]]){let _=h[y]=document.createElement("img");_.decoding="async",_.src=sn("stills/"+v+".webp")}o||(s.muted=!0,s.preload="auto",s.src=sn("tide.mp4"))}}let d=-1;document.addEventListener("visibilitychange",()=>{c||n.hidden||(document.hidden?s.pause():m(Ch(d,0)))});function m(y){c=!1,s.hidden=!1,t.hidden=!0,s.src||(s.src=sn("tide.mp4")),s.muted=!0;try{s.currentTime=y,s.play()?.catch(()=>{})}catch{}}function x(y=[]){if(f(),h.frames=[],a)for(let v of y)try{h.frames.push(J0(v))}catch{}c=!!o?.ready,n.style.opacity="0",n.hidden=!1,t.hidden=!c,s.hidden=c,d=-1,c||m(0)}function g(y,v){if(y-d<.014&&y!==0&&(v||r.hidden))return;d=y,c&&!o.ready&&m(y);let _=innerWidth,M=innerHeight;if(n.style.opacity=yt(0,.59,y)*(1-yt(4.96,5.82,y)),c?o.paint(y,_,M):s.readyState>1&&!s.seeking&&Math.abs(s.currentTime-y)>(s.paused?.036:.15)&&(s.currentTime=y),a)try{a(y,_,M,v,h,y>4.06?u.getBoundingClientRect():null)}catch{i.hidden=!0,a=null}r.hidden=!v||!v.keep&&e.classList.contains("live"),r.classList.toggle("kept",!!v?.keep),r.hidden||(r.style.width=v.size+"px",r.style.transform="translate3d("+v.x+"px,"+v.y+"px,0) translate(-50%,-50%) rotate("+v.zAngle+"rad) rotateX("+v.xAngle+"rad)")}function p(){if(!c)try{s.pause()}catch{}h.frames=[],r.hidden=!0,n.hidden=!0}return{warm:f,start:x,paint:g,end:p}}var{PI:Ih,sin:Bt,cos:Yi,max:ud,min:fd}=Math,dd=Ih*2,tx=(n,e,t)=>n+(e-n)*t,hd=[["#ff9fac","#b5134d"],["#ecd7ff","#7641be"],["#fff1a0","#da7421"],["#a1ffed","#16969c"]];function Za(n,e){let t=n.createLinearGradient(-.7,-1,.55,1);e.forEach((i,s)=>t.addColorStop(s/(e.length-1),i)),n.fillStyle=t,n.fill()}function md(n,e){let t=n.createRadialGradient(0,0,0,0,0,2.18);t.addColorStop(0,"#fffddc"),t.addColorStop(.31,e+"99"),t.addColorStop(1,e+"00"),n.fillStyle=t,n.fillRect(-2.18,-2.18,4.36,4.36)}function pd(n,e,t,i,s,r){n.beginPath(),n.ellipse(e,t,i,s,0,0,dd),n.fillStyle=r,n.fill()}function LS(n,e){n.scale(.26+.74*Math.abs(Yi(e*4)),1),n.beginPath(),n.moveTo(-.21,1),n.bezierCurveTo(-1.3,.08,-.86,-1.19,-.12,-.82),n.bezierCurveTo(.87,-1.42,1.42,.11,-.21,1),Za(n,["#fff7dd","#ff98a9","#e92e65","#bb1242"]),n.beginPath(),n.moveTo(-.21,1),n.quadraticCurveTo(.73,-.33,-.12,-.82),n.quadraticCurveTo(.15,-.11,-.21,1),n.fillStyle="#fff4db60",n.fill()}function DS(n,e){md(n,"#dea2ff");let t=.27+.73*Math.abs(Yi(12*e+.66*Bt(5*e)));for(let i of[1,-1]){n.save(),n.scale(t*i,1),n.beginPath(),n.moveTo(.04,.08),n.bezierCurveTo(.11,-.6,1.12,-1.26,1.15,-.8),n.bezierCurveTo(1.14,-.18,.91,.01,.62,.12),n.bezierCurveTo(1.16,.66,.35,1.27,.04,.08),Za(n,["#67379a","#9f5be0","#edcbff","#aa52d0"]),n.lineWidth=.052,n.strokeStyle="#5c367e",n.stroke();for(let[s,r]of[[.9,-.73],[.91,-.43],[.79,-.21],[.56,.45]])n.beginPath(),n.moveTo(0,0),n.lineTo(s,r),n.strokeStyle="#713fa881",n.lineWidth=.029,n.stroke(),pd(n,s,r,.058,.074,"#fff9dd");n.restore()}pd(n,0,-.04,.067,.43,"#522156");for(let i of[-.19,.19])n.beginPath(),n.moveTo(0,-.35),n.quadraticCurveTo(i,-.72,i,-.52),n.lineWidth=.032,n.strokeStyle="#632460",n.stroke()}function NS(n){md(n,"#ffcb40"),n.beginPath();for(let e=0;e<10;e++){let t=Ih*e/5-Ih/2,i=e%2?.49:1.13;n.lineTo(Yi(t)*i,Bt(t)*i)}n.closePath(),Za(n,["#fffde3","#ffe76f","#f5ac20","#dd6419"]),n.lineWidth=.067,n.lineJoin="round",n.strokeStyle="#fff6b2",n.stroke(),n.beginPath(),n.moveTo(0,-1.04),n.lineTo(.276,-.39),n.lineTo(0,.19),n.fillStyle="#fff6c1",n.fill()}function US(n){md(n,"#ff92b3"),n.beginPath(),n.moveTo(0,1),n.bezierCurveTo(-2.1,-.51,-.46,-1.5,0,-.52),n.bezierCurveTo(.53,-1.53,2.06,-.47,0,1),Za(n,["#fff5f1","#ff84a4","#f23b78","#c81352"]),pd(n,-.49,-.55,.13,.097,"#fffbe9")}var FS=[LS,DS,NS,US];function nx(n,e,t,i,s,r,o){s<.24||(n.save(),n.translate(t,i),n.rotate(r),n.scale(s,s),FS[e](n,o),n.restore())}function OS(n,e,t,i,s,r){if(t<0||t>=.91)return;n.save(),n.translate(i,s);let o=1-Math.exp(-t*7.5);n.lineWidth=2.1*(1-o)+.48,n.strokeStyle="#fff8d8",n.globalAlpha=(1-G(t/.37))*.95,n.beginPath(),n.ellipse(0,0,r*(1+o),1.15*r*(1+o),0,0,dd),n.stroke();for(let a=0;a<16;a++){let c=dd*a/16+.092*Bt(8*a),l=r*(.85+o*(.84+.65*Bt(13*a)));n.save(),n.translate(Yi(c)*l,Bt(c)*l*1.17+r*4.58*t*t),n.rotate(c+t*(a%2?14:-11));let h=r*(.31+.09*Yi(3*a))*(1-G(t/.91));n.scale(h*(.48+.5*Bt(16*t+a)),h),n.globalAlpha=1-G((t-.32)/.53),n.beginPath(),n.moveTo(-.53,-1),n.quadraticCurveTo(.45*Bt(t*19+a),-.3,.41,-.77),n.lineTo(.36,.28),n.lineTo(.14,.15),n.lineTo(.11,.96),n.quadraticCurveTo(-.82,.52,-.53,-1),Za(n,[hd[e][1],hd[e][0],"#fff1ca",hd[e][1]]),n.restore()}n.restore()}function BS(n,e,t,i,s,r=!1){let o=t.bodies[e.i],a=e.i,c=t.time-e.at,l=i.left+o.x,h=i.top+o.y,u=.443*o.w*o.size,f=t.time-e.cue;if(c<0||f>1.25&&c>2.24)return;OS(n,a,c,l,h,u);let d=(r?7:13)-(a===1?2:0);if(c<2.24)for(let m=0;m<d;m++){let x=m*2.39996+a,g=G(c/.94),p=1-Math.exp(-c*3.6),y=m*2.42+c*1.86,v=Yi(x)*u*(1.36+.92*Bt(m*4))*p,_=l+v,M=h+u*Bt(x)*p*1.78;a===0&&(_+=Bt(y)*c*29,M+=u*(1.95*c*c-.48*p)),a===1&&(_+=g*u*1.4*Bt(3*c+m),M-=c*(51+13*m)+19*Bt(y*3)*g),a===2&&(M+=u*(2.7*c*c-1.05*p),_+=c*27*Yi(x)),a===3&&(M-=c*(52+8*m),_+=24*g*Bt(y));let S=1-G((c-1.02-.15*Bt(m))/.99);n.globalAlpha=S;let A=(a===1?13:8)+m%4*2;nx(n,a,_,M,A*G(c/.14),a===1?.34*Bt(y):a===3?.22*Yi(y):y,c+.29*m),n.globalAlpha=1}if(!(!s?.mochi||f>1.23))for(let m of[1,-1]){if(a===0&&m<0||a===1&&m>0)continue;let x=m===1?s.mochi:s.cocoa;if(!x)continue;let g=x.width,p=a===0||a===2,y=G((f-.48)/.42),v=x.paw||{x:x.x+m*g*(.354-.19*y),y:x.y+g*(-.23+.26*y)},_=p?v.x:a===1?x.x-g*(.37+.41*Bt(3*f)):x.x+m*g*.13,M=p?v.y-g*.085:a===1?x.y-g*(.54+.16*Yi(9*f)):x.y-g*.59,S=G((f+.16)/(p?.71:.74)),A=Bt(S*Ih),R=ud(0,-f-.16),b=tx(l,_,S)+m*A*fd(98,i.width*.15)+35*Bt(R*4),w=tx(h,M,S)-A*71-40*Bt(R*2),I=fd(18,ud(10,g*(p?.126:.151)))*G(c/.14)*(1-G((f-.85)/.37));nx(n,a,b,w,I,a===1?.38*Bt(6*f):A*2+m*.22,c*(1-S)+(a===1?f:0))}}function ix(n,e,t){let i;return()=>{let s=e.sky;if(e.reduced||e.chapter!=="balloons"||!s?.bursts.length||e.crossing?.weight>.23||s.bursts.every(l=>s.time-l.at>2.24&&s.time-l.cue>1.25)){n.hidden=!0;return}if(i??=n.getContext("2d"),!i)return;let r=fd(e.limited?1:1.5,devicePixelRatio||1,1600/ud(innerWidth,innerHeight)),o=Math.round(innerWidth*r),a=Math.round(innerHeight*r);(n.width!==o||n.height!==a)&&(n.width=o,n.height=a),n.hidden=!1,i.setTransform(r,0,0,r,0,0),i.clearRect(0,0,innerWidth,innerHeight);let c=t.getBoundingClientRect();for(let l of s.bursts)BS(i,l,s,c,e.cast,e.limited)}}var sx=["pink","lavender","gold","mint"];function rx(n,e,t,i,s){let r=document.querySelector("#balloons"),o=L=>r.querySelector(L),a=L=>[...r.querySelectorAll(L)],c=o(".bunch"),l=a(".ball"),h=o(".current-wish"),u=o("#cakeNext"),f=o("#skipBalloons"),d=o("#againBalloons"),m=o("#hint"),x=m.textContent,g=a(".fireflies i"),p=ix(document.querySelector("#wishLight"),n,c),y,v=!1,_=null,M="",S=!1,A=L=>{R.forEach((k,F)=>k.setAttribute("aria-pressed",String(L===F))),h.textContent=e[L],s(h,[{opacity:0,transform:"translateY(-6px)"},{opacity:1,transform:"none"}],445)},R=e.map((L,k)=>{let F=document.createElement("button");return F.setAttribute("aria-label","Read the "+sx[k]+" wish"),F.onclick=()=>A(k),o(".initials").append(F),F});function b(){let L=c.offsetWidth||c.getBoundingClientRect().width,k=c.offsetHeight||c.getBoundingClientRect().height;!L||!k||M===L+":"+k||(M=L+":"+k,R0(y,l.map(F=>{let P=F.offsetWidth||L*.26;return{w:P,cx:F.offsetLeft+P/2,cy:F.offsetTop+(F.offsetHeight||P/.77)/2}}),L,k))}function w(){y=n.sky=E0(n.reduced),n.flightStart=n.elapsed,n.popAt=[],n.popTime=-99,_=null,v=!1,S=!1,M="",m.textContent=x,u.hidden=o(".afterglow").hidden=!0,f.hidden=!1,h.textContent="",g.forEach(L=>L.classList.remove("saved")),R.forEach(L=>{L.disabled=!0,L.textContent="",L.removeAttribute("aria-pressed")}),l.forEach(L=>{L.disabled=!1,L.style.transform="",L.style.visibility="hidden",L.classList.remove("burst","pinched","torn")}),c.classList.remove("empty"),c.classList.add("risen"),b(),D(0)}function I(L){let k=l[L],F=R[L];n.pulse(11),t.fx("pop",[.93,1.12,.84,1.04][L]),g[L].classList.add("saved"),F.disabled=!1,F.textContent="LOVE"[L],F.setAttribute("aria-label","LOVE"[L]+" \u2014 read the "+sx[L]+" wish"),s(F,[{scale:".5",opacity:0},{scale:"1.18",opacity:1,offset:.76},{scale:"1",opacity:1}],490),n.reduced||i(k,F,470),A(L);let P=R.filter(z=>z.disabled).length;m.textContent=P?P===1?"One more wish to find.":P+" wishes still floating.":"Four wishes, one word. Tap a letter to read it again.",P||(u.hidden=!1,f===document.activeElement&&u.focus({preventScroll:!0}),f.hidden=!0,S&&u.focus({preventScroll:!0}),S=!1)}function D(L){if(!y||n.chapter!=="balloons"||n.crossing?.weight>.23||(v||b(),!y.bodies.length))return;let k=y.bursts.length;if(v&&y.time-y.bursts.at(-1).cue>2.4)return;I0(y,L);let F=td(y);y.reaction=F?.i;for(let P of y.bodies){let z=l[P.i];if(z.classList.contains("burst"))continue;if(P.split&&(n.reduced||P.age>xi+.8)){z.classList.add("burst"),z.style.visibility="hidden";continue}z.style.visibility="visible";let O=P.active&&P.y<=y.height;z.dataset.airborne!==String(O)&&(z.dataset.airborne=String(O)),z.style.opacity=P.active?"1":"0",z.style.transform="translate3d("+(P.x-P.cx).toFixed(2)+"px,"+(P.y-P.cy).toFixed(2)+"px,0) scale("+P.size.toFixed(4)+")",z.querySelector("span").classList.contains("live")||(z.classList.toggle("torn",!!P.split),z.style.setProperty("--press",String(P.squeeze+P.dent*.46)),z.style.setProperty("--lean",P.swing*.24+"rad"),z.style.setProperty("--cord",P.swing+.32*P.tail+"rad"),z.style.setProperty("--tension",String(P.stretch)))}for(let P=k;P<y.bursts.length;P++)I(y.bursts[P].i);!v&&y.bursts.length===4&&y.bodies.every(P=>P.age>xi+.8)&&(v=!0,c.classList.add("empty"),o(".afterglow").hidden=!1,t.fx("sparkle"))}return d.onclick=()=>{w(),r.querySelector("h2").focus({preventScroll:!0})},l.forEach((L,k)=>{let F=!1;L.onpointerdown=P=>{if(!y||P.isPrimary===!1||P.button!==0||n.reduced)return;F=!1;let z=y.bodies[k];!z||z.split||(z.held=!0,_={b:L,p:z,id:P.pointerId,x:P.clientX,y:P.clientY,last:P.clientX},L.setPointerCapture?.(P.pointerId))},L.onpointermove=P=>{if(_?.b!==L||_.id!==P.pointerId)return;let z=P.clientX-_.x,O=P.clientY-_.y;if(Math.hypot(z,O)>10&&(F=!0),F&&Math.abs(z)>Math.abs(O)){let X=_.p.w*1.38;ed(_.p,Math.max(-X,Math.min(X,(P.clientX-_.last)*6)),0)}_.last=P.clientX},L.onpointercancel=L.onpointerup=L.onlostpointercapture=P=>{_?.b!==L||_.id!==P.pointerId||(P.type==="pointercancel"&&(F=!0),_.p.held=!1,_=null)},L.onclick=P=>{if(F&&P.detail){F=!1;return}if(!y||!C0(y,k))return;n.reduced&&(y.bodies[k].poppedAt-=1.1),n.popAt[k]=n.popTime=n.elapsed;let z=P.detail===0&&document.activeElement===L;if(L.disabled=!0,L.classList.add("pinched"),z){let O=l.slice(k+1).concat(l.slice(0,k)).find(X=>!X.disabled);O?O.focus({preventScroll:!0}):S=!0}D(0)}}),{frame:D,launch:w,glow:p,busy:()=>!!y&&(y.time<4||y.bodies.some(L=>L.held||L.dent>.015)||y.bursts.some(L=>y.time-L.cue<1.26||y.time-L.at<2.24)||y.bodies.some(L=>L.poppedAt!=null&&!L.split))}}import{birthday as Nt}from"./content.js";var{min:kS,max:zS,PI:ax,sin:Lh}=Math;function ox(n){let e=new At,t=new At;for(let i of n.slices){let s=i.clone();s.position.x=-.29,s.position.z=-.69,s.position.y=i.userData.baseY,s.scale.setScalar(1),s.rotation.set(0,0,0),s.visible=!0,s.traverse(r=>{r.morphTargetInfluences&&(r.morphTargetInfluences[0]=1);let o=r.userData.ripe;o&&(r.position.y=o.y,r.rotation.z=o.z,r.scale.fromArray(o.scale),r.visible=!0),r.name==="GlazePiece"&&(r.visible=!0,r.morphTargetInfluences[1]=0)}),t.add(s)}return t.rotation.y=.78,e.add(t),e}function cx(n,e){if(!n.focus){let t=n.focus=new At,i=n.node.Plate.clone();n.giftPlate=i,i.position.y=0,i.scale.set(.68,1,.68);let s=ox(n),r=new At;r.position.y=-1.03,r.add(i,s),t.add(r),n.root.add(t),t.visible=!1}for(let t of e){if(t.dish)continue;let i=t.dish=new At,s=n.node.Plate.clone();s.position.y=0,s.scale.set(.306,.33,.306),i.add(s),i.position.set(0,.744,.696),i.rotation.x=.197,i.visible=!1,t.node.Bear.add(i);let r=t.bite=ox(n);r.visible=!1,i.add(r)}}var Io=new V,Ph=new V;function lx(n,e,t){for(let i of e){if(!i.dish||!i.bite)continue;let s=i.bite,r=i.name==="cocoa",o=us(t.shareTime??0,!r),a=G((t.cutTime-(r?2.59:2.25))/.88);if(s.visible=a>0&&o.plate>0&&["cutting","served"].includes(t.phase),!s.visible)continue;Ph.set(0,-.001,0),s.scale.setScalar(.245*(.23+.77*a)*(1-.28*o.bitten));let c=s.getObjectByName("Berry0");c&&(c.visible=o.bitten<.45),s.rotation.set(0,(r?-1:1)*(1-a)*2.65,0),a<1&&(Io.set(0,0,0),n.root.localToWorld(Io),Io.y+=Lh(a*ax)*kS(n.width*.39,145),Io.z+=n.width*.38,i.dish.worldToLocal(Io),Ph.lerpVectors(Io,Ph,a)),s.position.copy(Ph)}t.phase==="served"&&t.shareTime>0&&t.cast?.mochi?.action==="taste"&&t.cast.cocoa?.action==="taste"&&zg(e.find(i=>i.name==="mochi"),e.find(i=>i.name==="cocoa"),t.shareTime)}function hx(n,e,t){if(!n.focus)return;let i=G((e-jn)/.83),s=G((e-jn)/.72);if(n.model.scale.setScalar(zS(1e-4,1-s)),n.model.position.y=-1.19*(1-s)-.43*s,n.model.visible=s<.997,n.focus.visible=e>=jn,!n.focus.visible)return;let{tuck:r,float:o}=Hf(t),a=.125,c=.47+.29*Math.cos(a)+.69*Lh(a),l=1.105+.69*Math.cos(a)-.29*Lh(a);n.focus.position.set(c*(1-i),.23*Lh(i*ax)-.075*(1-i)+.85*i+o+.7*r,l*(1-i)+1.75*i),n.focus.rotation.y=(1-i)*(a-.78)+.024*i+o*1.37,n.focus.rotation.x=-.082*i,n.focus.scale.setScalar(1+.36*i-.33*r);let h=G((e-jn)/.52);n.giftPlate.position.y=-.39*(1-h),n.giftPlate.scale.set(.68*h,.94+.06*h,.68*h),n.giftPlate.visible=h>.005}var{PI:HS,sin:NE,min:VS,max:ux,abs:UE}=Math,fx=n=>1-(1-VS(1,ux(0,n)))**3;function GS(n){let t=new Uint8Array(36864);for(let r=0;r<9216;r++){let o=Math.hypot(r%96-47.5,Math.floor(r/96)-47.5)/47.5;t.set([255,255,255,255*fx((1-o)/.31)],r*4)}let i=new Gs(t,96,96);i.magFilter=i.minFilter=Qt,i.needsUpdate=!0;let s=new Di(1,1);return[0,1,2].map(()=>{let r=new je(s,new Ht({map:i,color:5710356,transparent:!0,depthWrite:!1}));return r.rotation.x=-HS/2,n.add(r),r})}function WS(n){let{model:e,node:t}=n,i=new Li(new ma(1,0),new tn({roughness:.95}),30);i.frustumCulled=!1;let s=[13005105,16763761,16770729,14915920].map(c=>new Ue(c));for(let c=0;c<30;c++)i.setColorAt(c,s[c%4]);e.add(i);let r=Da.map(([c,l])=>{let h=new In(16753476,0,1,2);return h.position.set(c,2.565,l+.04),e.add(h),h}),o=Array.from({length:8},(c,l)=>{let h=t["Berry"+l];return h.userData.ripe={y:h.position.y,z:h.rotation.z,scale:h.scale.toArray()},h}),a=GS(e);return e.traverse(c=>{if(!c.isMesh)return;let l=c.material;!l.bumpMap&&l.map&&["Butter sponge","Toasted sponge","Wild strawberries"].includes(l.name)&&(l.bumpMap=l.map,l.bumpScale=l.name==="Wild strawberries"?.56:1.15,l.needsUpdate=!0),l.name==="Strawberry coulis"&&(l.envMapIntensity=1.18)}),{grain:i,fruit:o,lights:r,shadows:a,toss:new xt,tools:Yg(t,e)}}function XS(n,e){n.traverse(t=>{t.morphTargetInfluences&&(t.morphTargetInfluences[0]=e)})}function dx(n,e){let{age:t,phase:i}=e,{grain:s,fruit:r,lights:o,shadows:a,toss:c}=n.bakery??=WS(n),l=i==="cutting"||i==="dragging"?e.cutTime:i==="served"?3.65:0,{slide:h,lift:u,gap:f}=zf(l),d=dh(t),m=e.reduced?0:i==="blowing"?G((e.blowTime-1.04)/.45):["ready","dragging","cutting"].includes(i)?1-G((l-1.42)/.79):0;n.root.rotation.x=_o+h*.058+m*.083,n.root.rotation.y=d.tilt-m*(.485-.158*G((l-.64)/.36));let x=n.node;Zg(n,e,l),x.Plate.position.y=d.plate,x.Plate.visible=t>0;for(let y=0;y<3;y++){let v=d.layers[y],_=a[y];_.visible=v.u>0&&(y===0||v.height>.001)&&h===0,_.position.y=v.y-v.height+.003,_.scale.setScalar((y===0?2.93:2.58)+v.height*.24),_.material.opacity=(y===0?.48:.28)*v.u/(1+v.height*2);for(let M of["","Slice"]){let S=x[M+"Layer"+(y+1)];if(S.visible=v.u>0,S.position.y=v.y,S.rotation.z=v.lean,S.scale.set(v.sx,v.sy,v.sx),y===2)continue;let A=x[M+"Cream"+(y+1)];A.visible=v.spread>.01,A.position.y=v.fillingY;let R=ux(.001,v.spread*v.bulge);A.scale.set(R,v.compression,R),XS(A,v.squeeze)}}for(let y of[x.Glaze,x.GlazePiece])y.visible=d.coat>0,y.morphTargetInfluences[0]=d.pour,y.morphTargetInfluences[1]=d.coat-d.pour;r.forEach((y,v)=>{let _=ph(t,v),M=y.userData.ripe;y.visible=_.drop>0,y.position.y=M.y+_.lift,y.rotation.z=M.z+_.wobble;let S=1+_.squash*.5;y.scale.set(M.scale[0]*S,M.scale[1]*(1-_.squash),M.scale[2]*S)});let g=0;e.reduced||gh(t,e.limited,(y,v,_,M,S,A)=>{c.position.set(y,v,_),c.rotation.set(S+A*12,17*A-S,S*.5),c.scale.set(M*1.32,M*.78,M),c.updateMatrix(),s.setMatrixAt(g++,c.matrix)}),s.visible=g>0,s.count=g,g&&(s.instanceMatrix.needsUpdate=!0);for(let y of n.slices)l>=jn&&(y.visible=!1),y.position.x=.47*h+f,y.position.z=1.105*h,y.position.y+=u,y.rotation.y=h*.125;let p=n.width/4.1;for(let y=0;y<4;y++){let v=x["Candle"+(y+1)],_=mh(t,y),M=i==="lit"||i==="assembling"?0:i==="blowing"?fx((e.blowTime-.62)/.71):1;v.visible=_.u>0&&M<1,v.position.y=1.68+_.lift+M*1.67,v.scale.setScalar(1-M),o[y].distance=p*3.85;let S=e.air;o[y].position.x=Da[y][0]+(i==="lit"&&S?S.level*S.dir*.078:0),o[y].intensity=.28*kf(e,y)*p*p,o[y].visible=e.chapter==="cake"&&["assembling","lit","blowing"].includes(i)}hx(n,l,e)}function px(n,e,t,i,s,r){let{shade:o,warmth:a}=fh(r);e.intensity=1.55-1.04*o,t.intensity=1.54-.62*o,i.intensity=1.27-.85*o,n.environmentIntensity=.58-.32*o;for(let c of s){let l=r.chapter==="cake"&&["assembling","lit","blowing"].includes(r.phase);!c.reflector&&l&&(c.reflector=new In(16752197,0,1,2),n.add(c.reflector));let h=c.reflector;if(!h||(h.visible=l&&c.root.visible,!h.visible))continue;let u=c.width/c.size,f=c.name==="mochi"?1:-1;h.position.copy(c.root.position),h.position.x+=f*.76*u,h.position.y+=.45*u,h.position.z+=1.32*u,h.distance=2.65*u,h.intensity=a*1.32*u*u}}var{PI:dr,sin:Ft,cos:vi,pow:qS,max:YS,min:BE}=Math;function mx(n,e=!1){let t=e?7:11,i=e?6:10,s=[],r=[],o=[];for(let g=-1;g<=3;g++){let p=g<0?6:10-g;for(let y=0;y<p;y++){let v=2*dr*y/p+.772*g+.043*Ft(y*23)+n*1.1,_=g<0,M=(.82-.131*g)*(1+.054*Ft(y*8+g)),S=s.length;for(let A=0;A<=t;A++){let R=A/t,b=_?.21*Ft(dr*R):(.39+.04*g)*qS(Ft(dr*R*.87),.8)*(.55+.85*R);for(let w=0;w<=i;w++){let I=2*w/i-1,D=I*I,L=R+(_?0:R**4*(.074*Ft(dr*D)-.13*D**3)),k=b*I+.072*R*R,F=.026*vi(I*25)*R,P=n===1?.022:n===2?.868:.935,z=.28+.4*L+.093*D+.082*R**7+F-.021*g+.038*vi(2*v+R),O=new Ue().setHSL(_?.381+.052*R:P+.048*R,_?.32:.92,_?.22+.212*R-.08*I:z,Ct),X=s.length;A&&w&&r.push(X-i-2,X-i-1,X,X-i-2,X,X-1),s.push({f:L,r:k,rise:.118*Ft(dr*L)+D*b*.33+.025*R*Ft(8*I+v),col:O,transmission:_?.035:(.13+.62*L**3+.25*D)*(.74+.26*Ft(I*16))})}}o.push({a:v,first:S,last:s.length,length:M,row:g})}}let a=s.length;for(let g=0;g<56;g++){let p=2.39996*g,y=.023*Math.sqrt(g),v=y*vi(p),_=y*Ft(p),M=.44-y*.43,S=s.length;s.push({x:v,y:_,z:M,col:new Ue(16776930)});for(let A=0;A<6;A++){let R=A*dr/3;s.push({x:v+.031*vi(R),y:_+.031*Ft(R),z:M-.038,col:new Ue(g%3?16755228:15231517)}),r.push(S,S+A+1,S+1+(A+1)%6)}}let c=new Zt,l=()=>new Lt(new Float32Array(s.length*3),3).setUsage(uf),h=l(),u=l();c.setIndex(r),c.setAttribute("position",h),c.setAttribute("color",u);let f=new je(c,new Ht({vertexColors:!0,side:Mn,toneMapped:!1}));f.frustumCulled=!1;let d=-10,m=-1,x=-1;return f.grow=({open:g=1,scatter:p=0,time:y=0,sun:v=0}={})=>{if(m===g&&x===p&&Math.abs(y-d)<(e?.11:.055))return;d=y,m=g,x=p;for(let{a:M,first:S,last:A,length:R,row:b}of o){let w=b<0,I=G((g-b*.125-.04*(1+Ft(8*M)))/.54),D=G((p-.043*(b+1)-.06*(1+Ft(3*M)))/.69),L=.14+b*.023+(w?1.76:1.64-.256*b)*I+.032*Ft(M*3+y),k=M+.09*I+D*(1.1+Ft(5*M)),F=vi(k),P=Ft(k),z=Ft(L),O=vi(L),X=R*(1-.97*D)*(w?.46+.54*I:1),te=D*(2.55+.89*vi(5*M))*vi(M+D),ue=D*(1.59*Ft(M+D)+.55),pe=(.42+.28*Ft(y*.84+M)+.76*YS(0,vi(M-2.25+v)))*(.56+.44*I);for(let we=S;we<A;we++){let{f:Ge,r:He,rise:Q,col:ee,transmission:he}=s[we],Ee=X*(Ge*z+.138*Ft(dr*Ge))+.047,fe=X*He*(.55+.45*I);h.setXYZ(we,te+F*Ee-P*fe,ue+P*Ee+F*fe,X*(Ge*O+Q)+b*.057);let Ie=pe*he;u.setXYZ(we,ee.r+Ie,ee.g+Ie*.62,ee.b+Ie*.33)}}let _=G((g-.55)/.38)*(1-G(p*2));for(let M=a;M<s.length;M++){let{x:S,y:A,z:R,col:b}=s[M];h.setXYZ(M,S*_,A*_,R*_),u.setXYZ(M,b.r,b.g,b.b)}h.needsUpdate=u.needsUpdate=!0,f.rotation.set(-.68+.52*g+.07*Ft(y*.78),.21*vi(n+y*.41),.13*Ft(y*.64)),f.scale.setScalar((.68+.32*g)*(1-G((p-.77)/.23)))},f.grow({open:0}),f}var xx=["balloon","lilac","honey","mint"],gx=[1.04,.91,1.07,.87],gd=new V;function yx(n){let e=n.mixer=new wa(n.model);for(let i of n.model.animations){let s=e.clipAction(i).play();s.paused=!0,n[i.name]=s}let t=n.node;n.samples=[t.Flight.quaternion,t.Trail.quaternion,t.Tip.quaternion,t.Inflated.scale,t.Tie.position].map(i=>({value:i,sample:i.clone()})),n.skin=[n.node.Shell,n.node.Stardust].map(i=>{i.geometry=i.geometry.clone();let s=i.geometry.attributes.position;return{part:i,pos:s,rest:s.array.slice()}}),n.shreds=Array.from({length:10},(i,s)=>n.node["Shred"+s])}function _x(n,e){let t=n.index,i=n.el.parentNode;if(e.sky){let f=e.sky,d=f.bodies[t];if(!d?.active||d.age>=xi+.79||f.reduced&&d.split){n.root.visible=!1;return}let m=f.reduced?0:Math.max(0,f.time-Va[t]),x=Math.max(0,d.age-xi+.131);n.Rise.time=Math.min(m*gx[t],2.779),n.Float.time=m%n.Float.getClip().duration,n.Pop.time=Math.min(.909,x);for(let{value:M,sample:S}of n.samples)M.copy(S);n.mixer.update(0);for(let{value:M,sample:S}of n.samples)S.copy(M);let{Flight:g,Drift:p,Inflated:y,Trail:v,Tip:_}=n.node;g.position.set(0,0,0),g.scale.setScalar(1),p.position.set(0,0,.12*Math.cos(m+t)),g.rotation.z+=d.swing*.22,v.rotation.z+=d.swing,_.rotation.z+=d.tail-d.swing,v.scale.y=d.stretch,y.visible=!d.split,y.scale.x*=1+d.squeeze*.46,y.scale.y*=1-d.squeeze,y.scale.z*=1+d.squeeze*.5,n.node.Tie.position.y+=.97*d.squeeze;for(let M of n.shreds)M.visible=d.split&&x<.79;if(!d.split&&(d.dent>.001||n.pressed)){n.pressed=d.dent>.001;for(let{part:M,pos:S,rest:A}of n.skin){for(let R=0;R<A.length;R+=3){let b=A[R],w=A[R+1],I=A[R+2],D=Math.max(0,b*d.nx/.91-w*d.ny/1.07),L=n.pressed?1-d.dent*D**5:1;S.setXYZ(R/3,b*L,w*L,I*L)}S.needsUpdate=!0,!e.limited&&M===n.node.Shell&&M.geometry.computeVertexNormals()}}return}let s=e.flightStart===null?-1:e.elapsed-e.flightStart-Va[t],r=e.popAt[t],o=r==null?0:e.elapsed-r;if(s<0&&!e.reduced||e.flightStart===null||o>=.91){n.root.visible=!1;return}let a=Math.max(0,s-o);n.Rise.time=e.reduced?2.77:Math.min(a*gx[t],n.Rise.getClip().duration-1e-5),n.Float.time=e.reduced?0:a%n.Float.getClip().duration,n.Pop.time=Math.min(.909,Math.max(0,o)),n.mixer.update(0),n.node.Inflated.visible=o<.135;for(let f of n.shreds)f.visible=o>.115&&o<.79;let c=n.node.Flight,l=n.node.Drift;gd.copy(l.position).multiply(c.scale).applyQuaternion(c.quaternion).add(c.position);let h=gd.x*n.width/4.2,u=-gd.y*n.width/4.2;i.bubble={dx:h,dy:u},i.style.setProperty("--hit","translate("+h.toFixed(2)+"px,"+u.toFixed(2)+"px) scale("+c.scale.x.toFixed(3)+")")}function xd(n,e){if(e===lf)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),n;if(e===lo||e===Ia){let t=n.getIndex();if(t===null){let o=[],a=n.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);n.setIndex(o),t=n.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),n}let i=t.count-2,s=[];if(e===lo)for(let o=1;o<=i;o++)s.push(t.getX(0)),s.push(t.getX(o)),s.push(t.getX(o+1));else for(let o=0;o<i;o++)o%2===0?(s.push(t.getX(o)),s.push(t.getX(o+1)),s.push(t.getX(o+2))):(s.push(t.getX(o+2)),s.push(t.getX(o+1)),s.push(t.getX(o)));s.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=n.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),n}var Dh=class extends pi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new wd(t)}),this.register(function(t){return new Td(t)}),this.register(function(t){return new Nd(t)}),this.register(function(t){return new Ud(t)}),this.register(function(t){return new Fd(t)}),this.register(function(t){return new Ed(t)}),this.register(function(t){return new Rd(t)}),this.register(function(t){return new Cd(t)}),this.register(function(t){return new Id(t)}),this.register(function(t){return new Sd(t)}),this.register(function(t){return new Pd(t)}),this.register(function(t){return new Ad(t)}),this.register(function(t){return new Dd(t)}),this.register(function(t){return new Ld(t)}),this.register(function(t){return new bd(t)}),this.register(function(t){return new Od(t)}),this.register(function(t){return new Bd(t)})}load(e,t,i,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let l=Bi.extractUrlBase(e);o=Bi.resolveURL(l,this.path)}else o=Bi.extractUrlBase(e);this.manager.itemStart(e);let a=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new io(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},i,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,i,s){let r,o={},a={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===wx){try{o[et.KHR_BINARY_GLTF]=new kd(e)}catch(u){s&&s(u);return}r=JSON.parse(o[et.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new qd(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],f=r.extensionsRequired||[];switch(u){case et.KHR_MATERIALS_UNLIT:o[u]=new Md;break;case et.KHR_DRACO_MESH_COMPRESSION:o[u]=new zd(r,this.dracoLoader);break;case et.KHR_TEXTURE_TRANSFORM:o[u]=new Hd;break;case et.KHR_MESH_QUANTIZATION:o[u]=new Vd;break;default:f.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(i,s)}parseAsync(e,t){let i=this;return new Promise(function(s,r){i.parse(e,t,s,r)})}};function ZS(){let n={};return{get:function(e){return n[e]},add:function(e,t){n[e]=t},remove:function(e){delete n[e]},removeAll:function(){n={}}}}var et={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},bd=class{constructor(e){this.parser=e,this.name=et.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let i=0,s=t.length;i<s;i++){let r=t[i];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,i="light:"+e,s=t.cache.get(i);if(s)return s;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,h=new Ue(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],en);let u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new cs(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new In(h),l.distance=u;break;case"spot":l=new Ma(h),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),bi(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(i,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,i=this.parser,r=i.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return i._getNodeRef(t.cache,a,c)})}},Md=class{constructor(){this.name=et.KHR_MATERIALS_UNLIT}getMaterialType(){return Ht}extendParams(e,t,i){let s=[];e.color=new Ue(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],en),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(i.assignTexture(e,"map",r.baseColorTexture,Ct))}return Promise.all(s)}},Sd=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},wd=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:cn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(i.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(i.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(i.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Ye(a,a)}return Promise.all(r)}},Td=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_DISPERSION}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:cn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},Ad=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:cn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(i.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(i.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},Ed=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_SHEEN}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:cn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new Ue(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=s.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],en)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(i.assignTexture(t,"sheenColorMap",o.sheenColorTexture,Ct)),o.sheenRoughnessTexture!==void 0&&r.push(i.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},Rd=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:cn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(i.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},Cd=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_VOLUME}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:cn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(i.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new Ue().setRGB(a[0],a[1],a[2],en),Promise.all(r)}},Id=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_IOR}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:cn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},Pd=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_SPECULAR}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:cn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(i.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new Ue().setRGB(a[0],a[1],a[2],en),o.specularColorTexture!==void 0&&r.push(i.assignTexture(t,"specularColorMap",o.specularColorTexture,Ct)),Promise.all(r)}},Ld=class{constructor(e){this.parser=e,this.name=et.EXT_MATERIALS_BUMP}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:cn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(i.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},Dd=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:cn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(i.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},Nd=class{constructor(e){this.parser=e,this.name=et.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,i=t.json,s=i.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},Ud=class{constructor(e){this.parser=e,this.name=et.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,i=this.parser,s=i.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],c=i.textureLoader;if(a.uri){let l=i.options.manager.getHandler(a.uri);l!==null&&(c=l)}return i.loadTextureImage(e,o.source,c)}},Fd=class{constructor(e){this.parser=e,this.name=et.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,i=this.parser,s=i.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],c=i.textureLoader;if(a.uri){let l=i.options.manager.getHandler(a.uri);l!==null&&(c=l)}return i.loadTextureImage(e,o.source,c)}},Od=class{constructor(e){this.name=et.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,i=t.bufferViews[e];if(i.extensions&&i.extensions[this.name]){let s=i.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let c=s.byteOffset||0,l=s.byteLength||0,h=s.count,u=s.byteStride,f=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,f,s.mode,s.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(d),h,u,f,s.mode,s.filter),d})})}else return null}},Bd=class{constructor(e){this.name=et.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,i=t.nodes[e];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;let s=t.meshes[i.mesh];for(let l of s.primitives)if(l.mode!==kn.TRIANGLES&&l.mode!==kn.TRIANGLE_STRIP&&l.mode!==kn.TRIANGLE_FAN&&l.mode!==void 0)return null;let o=i.extensions[this.name].attributes,a=[],c={};for(let l in o)a.push(this.parser.getDependency("accessor",o[l]).then(h=>(c[l]=h,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{let h=l.pop(),u=h.isGroup?h.children:[h],f=l[0].count,d=[];for(let m of u){let x=new Ke,g=new V,p=new Ut,y=new V(1,1,1),v=new Li(m.geometry,m.material,f);for(let _=0;_<f;_++)c.TRANSLATION&&g.fromBufferAttribute(c.TRANSLATION,_),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,_),c.SCALE&&y.fromBufferAttribute(c.SCALE,_),v.setMatrixAt(_,x.compose(g,p,y));for(let _ in c)if(_==="_COLOR_0"){let M=c[_];v.instanceColor=new as(M.array,M.itemSize,M.normalized)}else _!=="TRANSLATION"&&_!=="ROTATION"&&_!=="SCALE"&&m.geometry.setAttribute(_,c[_]);xt.prototype.copy.call(v,m),this.parser.assignFinalMaterial(v),d.push(v)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}},wx="glTF",Ka=12,vx={JSON:1313821514,BIN:5130562},kd=class{constructor(e){this.name=et.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Ka),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==wx)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-Ka,r=new DataView(e,Ka),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let c=r.getUint32(o,!0);if(o+=4,c===vx.JSON){let l=new Uint8Array(e,Ka+o,a);this.content=i.decode(l)}else if(c===vx.BIN){let l=Ka+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},zd=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=et.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let i=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(let h in o){let u=Wd[h]||h.toLowerCase();a[u]=o[h]}for(let h in e.attributes){let u=Wd[h]||h.toLowerCase();if(o[h]!==void 0){let f=i.accessors[e.attributes[h]],d=Po[f.componentType];l[u]=d.name,c[u]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,f){s.decodeDracoFile(h,function(d){for(let m in d.attributes){let x=d.attributes[m],g=c[m];g!==void 0&&(x.normalized=g)}u(d)},a,l,en,f)})})}},Hd=class{constructor(){this.name=et.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Vd=class{constructor(){this.name=et.KHR_MESH_QUANTIZATION}},Nh=class extends Ni{constructor(e,t,i,s){super(e,t,i,s)}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=i[r+o];return t}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,h=s-t,u=(i-t)/h,f=u*u,d=f*u,m=e*l,x=m-l,g=-2*d+3*f,p=d-f,y=1-g,v=p-f+u;for(let _=0;_!==a;_++){let M=o[x+_+a],S=o[x+_+c]*h,A=o[m+_+a],R=o[m+_]*h;r[_]=y*M+v*S+g*A+p*R}return r}},KS=new Ut,Gd=class extends Nh{interpolate_(e,t,i,s){let r=super.interpolate_(e,t,i,s);return KS.fromArray(r).normalize().toArray(r),r}},kn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Po={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},bx={9728:jt,9729:Qt,9984:_l,9985:so,9986:Js,9987:Kn},Mx={33071:oi,33648:Wr,10497:os},yd={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Wd={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},vs={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},JS={CUBICSPLINE:void 0,LINEAR:ks,STEP:Bs},_d={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function $S(n){return n.DefaultMaterial===void 0&&(n.DefaultMaterial=new tn({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Yn})),n.DefaultMaterial}function pr(n,e,t){for(let i in t.extensions)n[i]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[i]=t.extensions[i])}function bi(n,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(n.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function jS(n,e,t){let i=!1,s=!1,r=!1;for(let l=0,h=e.length;l<h;l++){let u=e[l];if(u.POSITION!==void 0&&(i=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),i&&s&&r)break}if(!i&&!s&&!r)return Promise.resolve(n);let o=[],a=[],c=[];for(let l=0,h=e.length;l<h;l++){let u=e[l];if(i){let f=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):n.attributes.position;o.push(f)}if(s){let f=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):n.attributes.normal;a.push(f)}if(r){let f=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):n.attributes.color;c.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){let h=l[0],u=l[1],f=l[2];return i&&(n.morphAttributes.position=h),s&&(n.morphAttributes.normal=u),r&&(n.morphAttributes.color=f),n.morphTargetsRelative=!0,n})}function QS(n,e){if(n.updateMorphTargets(),e.weights!==void 0)for(let t=0,i=e.weights.length;t<i;t++)n.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(n.morphTargetInfluences.length===t.length){n.morphTargetDictionary={};for(let i=0,s=t.length;i<s;i++)n.morphTargetDictionary[t[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function ew(n){let e,t=n.extensions&&n.extensions[et.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+vd(t.attributes):e=n.indices+":"+vd(n.attributes)+":"+n.mode,n.targets!==void 0)for(let i=0,s=n.targets.length;i<s;i++)e+=":"+vd(n.targets[i]);return e}function vd(n){let e="",t=Object.keys(n).sort();for(let i=0,s=t.length;i<s;i++)e+=t[i]+":"+n[t[i]]+";";return e}function Xd(n){switch(n){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function tw(n){return n.search(/\.jpe?g($|\?)/i)>0||n.search(/^data\:image\/jpeg/)===0?"image/jpeg":n.search(/\.webp($|\?)/i)>0||n.search(/^data\:image\/webp/)===0?"image/webp":n.search(/\.ktx2($|\?)/i)>0||n.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var nw=new Ke,qd=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new ZS,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let i=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;i=/^((?!chrome|android).)*safari/i.test(a)===!0;let c=a.match(/Version\/(\d+)/);s=i&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||i&&s<17||r&&o<98?this.textureLoader=new _a(this.options.manager):this.textureLoader=new Sa(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new io(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let i=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:i,userData:{}};return pr(r,a,s),bi(a,s),Promise.all(i._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(let c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],i=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(i[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,i){if(e.refs[t]<=1)return i;let s=i.clone(),r=(o,a)=>{let c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(let[l,h]of o.children.entries())r(h,a.children[l])};return r(i,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let i=0;i<t.length;i++){let s=e(t[i]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let i=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&i.push(r)}return i}getDependency(e,t){let i=e+":"+t,s=this.cache.get(i);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(i,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let i=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return i.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],i=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[et.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){i.load(Bi.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(i){let s=t.byteLength||0,r=t.byteOffset||0;return i.slice(r,r+s)})}loadAccessor(e){let t=this,i=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=yd[s.type],a=Po[s.componentType],c=s.normalized===!0,l=new a(s.count*o);return Promise.resolve(new Lt(l,o,c))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],c=yd[s.type],l=Po[s.componentType],h=l.BYTES_PER_ELEMENT,u=h*c,f=s.byteOffset||0,d=s.bufferView!==void 0?i.bufferViews[s.bufferView].byteStride:void 0,m=s.normalized===!0,x,g;if(d&&d!==u){let p=Math.floor(f/d),y="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count,v=t.cache.get(y);v||(x=new l(a,p*d,s.count*d/h),v=new Jr(x,d/h),t.cache.add(y,v)),g=new $r(v,c,f%d/h,m)}else a===null?x=new l(s.count*c):x=new l(a,f,s.count*c),g=new Lt(x,c,m);if(s.sparse!==void 0){let p=yd.SCALAR,y=Po[s.sparse.indices.componentType],v=s.sparse.indices.byteOffset||0,_=s.sparse.values.byteOffset||0,M=new y(o[1],v,s.sparse.count*p),S=new l(o[2],_,s.sparse.count*c);a!==null&&(g=new Lt(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let A=0,R=M.length;A<R;A++){let b=M[A];if(g.setX(b,S[A*c]),c>=2&&g.setY(b,S[A*c+1]),c>=3&&g.setZ(b,S[A*c+2]),c>=4&&g.setW(b,S[A*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=m}return g})}loadTexture(e){let t=this.json,i=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let c=i.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,i){let s=this,r=this.json,o=r.textures[e],a=r.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,i).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let f=(r.samplers||{})[o.sampler]||{};return h.magFilter=bx[f.magFilter]||Qt,h.minFilter=bx[f.minFilter]||Kn,h.wrapS=Mx[f.wrapS]||os,h.wrapT=Mx[f.wrapT]||os,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==jt&&h.minFilter!==Qt,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let i=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let o=s.images[e],a=self.URL||self.webkitURL,c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=i.getDependency("bufferView",o.bufferView).then(function(u){l=!0;let f=new Blob([u],{type:o.mimeType});return c=a.createObjectURL(f),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(c).then(function(u){return new Promise(function(f,d){let m=f;t.isImageBitmapLoader===!0&&(m=function(x){let g=new zt(x);g.needsUpdate=!0,f(g)}),t.load(Bi.resolveURL(u,r.path),m,void 0,d)})}).then(function(u){return l===!0&&a.revokeObjectURL(c),bi(u,o),u.userData.mimeType=o.mimeType||tw(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),u});return this.sourceCache[e]=h,h}assignTexture(e,t,i,s){let r=this;return this.getDependency("texture",i.index).then(function(o){if(!o)return null;if(i.texCoord!==void 0&&i.texCoord>0&&(o=o.clone(),o.channel=i.texCoord),r.extensions[et.KHR_TEXTURE_TRANSFORM]){let a=i.extensions!==void 0?i.extensions[et.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let c=r.associations.get(o);o=r.extensions[et.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,i=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+i.uuid,c=this.cache.get(a);c||(c=new to,pn.prototype.copy.call(c,i),c.color.copy(i.color),c.map=i.map,c.sizeAttenuation=!1,this.cache.add(a,c)),i=c}else if(e.isLine){let a="LineBasicMaterial:"+i.uuid,c=this.cache.get(a);c||(c=new eo,pn.prototype.copy.call(c,i),c.color.copy(i.color),c.map=i.map,this.cache.add(a,c)),i=c}if(s||r||o){let a="ClonedMaterial:"+i.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=i.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(i))),i=c}e.material=i}getMaterialType(){return tn}loadMaterial(e){let t=this,i=this.json,s=this.extensions,r=i.materials[e],o,a={},c=r.extensions||{},l=[];if(c[et.KHR_MATERIALS_UNLIT]){let u=s[et.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),l.push(u.extendParams(a,r,t))}else{let u=r.pbrMetallicRoughness||{};if(a.color=new Ue(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let f=u.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],en),a.opacity=f[3]}u.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",u.baseColorTexture,Ct)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=Mn);let h=r.alphaMode||_d.OPAQUE;if(h===_d.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===_d.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Ht&&(l.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new Ye(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==Ht&&(l.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Ht){let u=r.emissiveFactor;a.emissive=new Ue().setRGB(u[0],u[1],u[2],en)}return r.emissiveTexture!==void 0&&o!==Ht&&l.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,Ct)),Promise.all(l).then(function(){let u=new o(a);return r.name&&(u.name=r.name),bi(u,r),t.associations.set(u,{materials:e}),r.extensions&&pr(s,u,r),u})}createUniqueName(e){let t=gt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,i=this.extensions,s=this.primitiveCache;function r(a){return i[et.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return Sx(c,a,t)})}let o=[];for(let a=0,c=e.length;a<c;a++){let l=e[a],h=ew(l),u=s[h];if(u)o.push(u.promise);else{let f;l.extensions&&l.extensions[et.KHR_DRACO_MESH_COMPRESSION]?f=r(l):f=Sx(new Zt,l,t),s[h]={primitive:l,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){let t=this,i=this.json,s=this.extensions,r=i.meshes[e],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){let h=o[c].material===void 0?$S(this.cache):this.getDependency("material",o[c].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(c){let l=c.slice(0,c.length-1),h=c[c.length-1],u=[];for(let d=0,m=h.length;d<m;d++){let x=h[d],g=o[d],p,y=l[d];if(g.mode===kn.TRIANGLES||g.mode===kn.TRIANGLE_STRIP||g.mode===kn.TRIANGLE_FAN||g.mode===void 0)p=r.isSkinnedMesh===!0?new aa(x,y):new je(x,y),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),g.mode===kn.TRIANGLE_STRIP?p.geometry=xd(p.geometry,Ia):g.mode===kn.TRIANGLE_FAN&&(p.geometry=xd(p.geometry,lo));else if(g.mode===kn.LINES)p=new la(x,y);else if(g.mode===kn.LINE_STRIP)p=new Ws(x,y);else if(g.mode===kn.LINE_LOOP)p=new ha(x,y);else if(g.mode===kn.POINTS)p=new ua(x,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(p.geometry.morphAttributes).length>0&&QS(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),bi(p,r),g.extensions&&pr(s,p,g),t.assignFinalMaterial(p),u.push(p)}for(let d=0,m=u.length;d<m;d++)t.associations.set(u[d],{meshes:e,primitives:d});if(u.length===1)return r.extensions&&pr(s,u[0],r),u[0];let f=new At;r.extensions&&pr(s,f,r),t.associations.set(f,{meshes:e});for(let d=0,m=u.length;d<m;d++)f.add(u[d]);return f})}loadCamera(e){let t,i=this.json.cameras[e],s=i[i.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return i.type==="perspective"?t=new Yt(pf.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):i.type==="orthographic"&&(t=new Oi(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),i.name&&(t.name=this.createUniqueName(i.name)),bi(t,i),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],i=[];for(let s=0,r=t.joints.length;s<r;s++)i.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?i.push(this.getDependency("accessor",t.inverseBindMatrices)):i.push(null),Promise.all(i).then(function(s){let r=s.pop(),o=s,a=[],c=[];for(let l=0,h=o.length;l<h;l++){let u=o[l];if(u){a.push(u);let f=new Ke;r!==null&&f.fromArray(r.array,l*16),c.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new ca(a,c)})}loadAnimation(e){let t=this.json,i=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],c=[],l=[],h=[];for(let u=0,f=s.channels.length;u<f;u++){let d=s.channels[u],m=s.samplers[d.sampler],x=d.target,g=x.node,p=s.parameters!==void 0?s.parameters[m.input]:m.input,y=s.parameters!==void 0?s.parameters[m.output]:m.output;x.node!==void 0&&(o.push(this.getDependency("node",g)),a.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",y)),l.push(m),h.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(u){let f=u[0],d=u[1],m=u[2],x=u[3],g=u[4],p=[];for(let v=0,_=f.length;v<_;v++){let M=f[v],S=d[v],A=m[v],R=x[v],b=g[v];if(M===void 0)continue;M.updateMatrix&&M.updateMatrix();let w=i._createAnimationTracks(M,S,A,R,b);if(w)for(let I=0;I<w.length;I++)p.push(w[I])}let y=new qs(r,void 0,p);return bi(y,s),y})}createNodeMesh(e){let t=this.json,i=this,s=t.nodes[e];return s.mesh===void 0?null:i.getDependency("mesh",s.mesh).then(function(r){let o=i._getNodeRef(i.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=s.weights.length;c<l;c++)a.morphTargetInfluences[c]=s.weights[c]}),o})}loadNode(e){let t=this.json,i=this,s=t.nodes[e],r=i._loadNodeShallow(e),o=[],a=s.children||[];for(let l=0,h=a.length;l<h;l++)o.push(i.getDependency("node",a[l]));let c=s.skin===void 0?Promise.resolve(null):i.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){let h=l[0],u=l[1],f=l[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,nw)});for(let d=0,m=u.length;d<m;d++)h.add(u[d]);return h})}_loadNodeShallow(e){let t=this.json,i=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let h;if(r.isBone===!0?h=new jr:l.length>1?h=new At:l.length===1?h=l[0]:h=new xt,h!==l[0])for(let u=0,f=l.length;u<f;u++)h.add(l[u]);if(r.name&&(h.userData.name=r.name,h.name=o),bi(h,r),r.extensions&&pr(i,h,r),r.matrix!==void 0){let u=new Ke;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!s.associations.has(h))s.associations.set(h,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let u=s.associations.get(h);s.associations.set(h,{...u})}return s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,i=this.json.scenes[e],s=this,r=new At;i.name&&(r.name=s.createUniqueName(i.name)),bi(r,i),i.extensions&&pr(t,r,i);let o=i.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(s.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let h=0,u=c.length;h<u;h++)r.add(c[h]);let l=h=>{let u=new Map;for(let[f,d]of s.associations)(f instanceof pn||f instanceof zt)&&u.set(f,d);return h.traverse(f=>{let d=s.associations.get(f);d!=null&&u.set(f,d)}),u};return s.associations=l(r),r})}_createAnimationTracks(e,t,i,s,r){let o=[],a=e.name?e.name:e.uuid,c=[];vs[r.path]===vs.weights?e.traverse(function(f){f.morphTargetInfluences&&c.push(f.name?f.name:f.uuid)}):c.push(a);let l;switch(vs[r.path]){case vs.weights:l=ui;break;case vs.rotation:l=fi;break;case vs.translation:case vs.scale:l=di;break;default:switch(i.itemSize){case 1:l=ui;break;case 2:case 3:default:l=di;break}break}let h=s.interpolation!==void 0?JS[s.interpolation]:ks,u=this._getArrayFromAccessor(i);for(let f=0,d=c.length;f<d;f++){let m=new l(c[f]+"."+vs[r.path],t.array,u,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(m),o.push(m)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let i=Xd(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*i;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(i){let s=this instanceof fi?Gd:Nh;return new s(this.times,this.values,this.getValueSize()/3,i)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function iw(n,e,t){let i=e.attributes,s=new Cn;if(i.POSITION!==void 0){let a=t.json.accessors[i.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(s.set(new V(c[0],c[1],c[2]),new V(l[0],l[1],l[2])),a.normalized){let h=Xd(Po[a.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new V,c=new V;for(let l=0,h=r.length;l<h;l++){let u=r[l];if(u.POSITION!==void 0){let f=t.json.accessors[u.POSITION],d=f.min,m=f.max;if(d!==void 0&&m!==void 0){if(c.setX(Math.max(Math.abs(d[0]),Math.abs(m[0]))),c.setY(Math.max(Math.abs(d[1]),Math.abs(m[1]))),c.setZ(Math.max(Math.abs(d[2]),Math.abs(m[2]))),f.normalized){let x=Xd(Po[f.componentType]);c.multiplyScalar(x)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}n.boundingBox=s;let o=new vn;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,n.boundingSphere=o}function Sx(n,e,t){let i=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(c){n.setAttribute(a,c)})}for(let o in i){let a=Wd[o]||o.toLowerCase();a in n.attributes||s.push(r(i[o],a))}if(e.indices!==void 0&&!n.index){let o=t.getDependency("accessor",e.indices).then(function(a){n.setIndex(a)});s.push(o)}return it.workingColorSpace!==en&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${it.workingColorSpace}" not supported.`),bi(n,e),iw(n,e,t),Promise.all(s).then(function(){return e.targets!==void 0?jS(n,e.targets,t):n})}var Uh=class extends Vs{constructor(){super();let e=new hi;e.deleteAttribute("uv");let t=new tn({side:nn}),i=new tn,s=new In(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new je(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new Li(e,i,6),a=new xt;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let c=new je(e,Lo(50));c.position.set(-16.116,14.37,8.208),c.scale.set(.1,2.428,2.739),this.add(c);let l=new je(e,Lo(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(.1,2.425,2.751),this.add(l);let h=new je(e,Lo(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let u=new je(e,Lo(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let f=new je(e,Lo(20));f.position.set(3.235,11.486,-12.541),f.scale.set(2.5,2,.1),this.add(f);let d=new je(e,Lo(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Lo(n){return new ga({color:0,emissive:16777215,emissiveIntensity:n})}var{PI:Oh,sin:kt,cos:Fh,max:Bh,min:Tx}=Math,kh=n=>Bh(0,Tx(1,n)),sw={desk:[4.4,.72],flower:[2,0],camera:[3.8,0],butterfly:[2.42,0],posy:[2.42,0],cake:[4.1,1.19],lock:[3.22,.41],heart:[2.4,-.046],star:[2.1,0],balloon:[4.2,-.758],mochi:[2.42,1],cocoa:[2.42,1],envelope:[2.42,0]};function rw(n){let e=new tn({color:16775399,roughness:.73}),t=new tn({color:n.name==="mochi"?16471936:15968813,roughness:.38}),i=new At,s=n.name==="mochi"?1:-1,r=new je(new no(.34,.31,.245,28),e);i.add(r);let o=new je(new no(.329,.324,.057,28),t);o.position.y=-.04,i.add(o);let a=new Xs(1,13,9);function c(l,h,u,f,d,m,x){let g=new je(a,e);g.scale.set(d,m,x),g.position.set(h,u,f),l.add(g)}for(let l=-1;l<=1;l++)c(i,l*.235,.194+.078*(1-Math.abs(l)),0,.229,.2,.315);i.position.set(-s*.065,.932,.044),i.rotation.z=s*.105,n.node.Head.add(i),n.hat=i,n.icing=new At,c(n.icing,-.037,.401,.618,.079,.057,.055),c(n.icing,-.077,.37,.603,.038,.06,.051),c(n.icing,-.11,.319,.577,.022,.02,.016),n.node.Head.add(n.icing)}function ow(n,e,t){let{name:i,root:s,node:r}=n;if(i==="lock"){let o=e.lockCue||qf(5,e.opening),a=1-o.reach,c=.115*kt(t*2.8)+.062*Fh(t*1.4)+.19*o.lift*kt(t*15);r.WingL.rotation.z=-c,r.WingR.rotation.z=c,r.WingL.rotation.y=.12+.08*kt(t*3),r.WingR.rotation.y=-r.WingL.rotation.y,r.Shackle.position.y=.55+.39*o.lift,r.Shackle.rotation.y=o.hinge*1.52;for(let l of[-1,1]){let h=l>0?r.East:r.West;h.position.set(l*2.03*o.split,.119*kt(o.split*Oh),0),h.rotation.set(0,-l*o.split*.94,l*o.split*.172)}if(s.rotation.set((.044+.115*e.py)*a,(-.092+.092*kt(t*.8)+e.px*.255)*a,(-.04+.026*kt(t))*a),s.scale.multiplyScalar(Bh(1e-4,o.arrive)*(1+.087*kt(o.lift*Oh)+1.4*o.split)),r.Locket.visible=e.opening<3.18,n.gloss){n.gloss.position.set(e.px*1.16,e.py*-1.12+.34,1.3);let l=s.scale.x;n.gloss.distance=3*l,n.gloss.intensity=(.44+o.lift*1.25)*l**1.55}if(e.key&&n.goldKey){let l=e.key;n.goldKey.visible=l.opacity>.005&&o.walk>0,n.goldKey.position.set(l.x-innerWidth/2,innerHeight/2-l.y,l.depth),n.goldKey.rotation.set(l.twist,l.pitch,-l.angle,"ZYX"),n.goldKey.scale.setScalar(l.length*l.opacity)}else r.Key.visible=!1}else if(i==="flower")n.el.dataset.promise?(n.model.grow({open:e.promiseOpen??0,time:t}),s.rotation.set(.19,.13*kt(t*.9),-.11),s.position.z=170):n.model.grow(e.blooms?.[n.el.dataset.flower]);else if(i==="desk"){let o=t-(e.featherAt??-3),a=e.reduced?0:.055*kt(t*1.23)+.18*kt(o*12)*Math.exp(-Bh(0,o)*4);r.Quill.rotation.z=a,s.rotation.x=Math.atan(.3),s.position.z=-n.width*.42;let c=n.width/4.4;n.lamp.distance=2.96*c,n.lamp.intensity=(.61+.047*kt(t*10)+.033*kt(t*17))*c*c}else if(i==="butterfly"){let{bank:o=-.47,flap:a=.46,lag:c=.04,lift:l=0}=e.wings?.[n.el.dataset.fly]||{};s.rotation.set(-.16-l*.39,.15*Fh(o*3),-o),s.position.z=120+l*48,s.scale.multiplyScalar(1+.19*l),r.Left.rotation.y=a,r.Right.rotation.y=-a,r.LowerLeft.rotation.y=r.LowerRight.rotation.y=-c}else if(i==="posy")s.rotation.set(.04,.1*Fh(t),.35*kt(t*.65+n.index));else if(i==="camera"){let{rest:o=1,press:a=0,move:c=0,wheel:l=0,focus:h=0,aperture:u=.59,flash:f=0}=e.camera||{};s.rotation.set(.015+.08*o,.18*kt(t*.79)*o,-.03*o),r.Release.position.z=.746-.055*a,r.Bellows.position.z=.315*c,r.Bellows.scale.set(1+.087*c,1+.087*c,1),r.FocusWheel.rotation.z=.13*kt(t*.81)*o+l;for(let d=0;d<8;d++)r["Leaf"+d].rotation.z=d*Oh/4-u;n.meter||(n.meter=r.LED.material=r.LED.material.clone(),n.bulb=r.Strobe.material=r.Strobe.material.clone(),n.meter.emissive.set(1572820),n.bulb.emissive.set(16771780)),n.meter.emissiveIntensity=h*2,n.bulb.emissiveIntensity=f*3}else if(i==="mochi"||i==="cocoa")D0(n,e,t);else if(i==="cake")dx(n,e,t);else if(i==="heart"&&n.el.classList.contains("crystal")){let o=kh((t-(e.heartAt??-2)+.34)/1.18),a=o*o*(3-2*o);s.rotation.set(.08*a,.65*a*kt(t*.69),.05*a*kt(t)),s.scale.multiplyScalar(1+.072*a*Bh(0,kt(4*t))**4)}else if(i==="balloon")_x(n,e);else if(i==="envelope"){let o=e.letterPose;r.Flap.rotation.x=0,o?(s.position.set(o.x-window.innerWidth*.5,window.innerHeight*.5-o.y,0),s.scale.setScalar(o.size/n.size),s.rotation.set(o.xAngle,o.yAngle,-o.zAngle)):s.rotation.set(.12,-.15*kt(t*1.8),-.09)}else s.rotation.set(.12,.4*kt(t*.87+n.index),n.tilt+.046*Fh(t+n.index))}function Ax(n){let e=document.querySelector("#scene"),t,i=new Vs,s=new Oi(-1,1,1,-1,1,6500);s.position.z=3050;try{t=new oh({canvas:e,antialias:!n.limited,alpha:!0,powerPreference:"low-power"})}catch{return e.hidden=!0,null}let r=new po(t),o=new Uh;i.environment=r.fromScene(o,.015).texture,r.dispose(),o.dispose(),i.environmentIntensity=.58;let a=new cs(16773608,1.55),c=new cs(16770508,1.54);a.position.set(-4,6,5),c.position.set(4,2,-4);let l=new va(16775927,16767963,1.27);i.add(a,c,l);let h,u,f,d;function m(){h=innerWidth,u=innerHeight,f=y0(h,u,devicePixelRatio,n.limited),d=_0(f),Object.assign(s,{left:-h/2,right:h/2,top:u/2,bottom:-u/2}),s.updateProjectionMatrix(),t.setPixelRatio(f),t.setSize(h,u,!1)}m();let x=new Dh,g=new Map,p=[],y=P=>(g.has(P)||g.set(P,x.loadAsync(sn("models/"+P+".glb")).then(z=>(z.scene.animations=z.animations,z.scene))),g.get(P)),v=z0(i,n),_=new V,M,S,A,R=[];function b(){if(!S||!A||S.mini)return;let P=S.mini=A.clone();P.visible=!1,S.node.Bear.add(P)}let w=!0;e.addEventListener("webglcontextlost",P=>{P.preventDefault(),w=!1,document.querySelectorAll(".printed").forEach(z=>z.classList.remove("printed")),p.forEach(z=>z.el.classList.remove("live")),e.hidden=!0}),e.addEventListener("webglcontextrestored",()=>{w=!0,e.hidden=!1,p.forEach(P=>P.el.classList.add("live"))});async function I(P,z){let O=P.dataset.art;O==="balloon"&&(z=[...document.querySelectorAll(".ball span")].indexOf(P));let X=O==="flower"?null:await y(O==="balloon"?xx[z]:O),te=O==="flower"?mx(P.dataset.promise?3:+P.dataset.flower,n.limited):X.clone(),ue=new At,pe={},[we,Ge]=sw[O],He=parseFloat(getComputedStyle(P).getPropertyValue("--tilt")||0)*Oh/180;te.position.y=-Ge,ue.add(te),ue.visible=!1;let Q={name:O,el:P,model:te,root:ue,node:pe,size:we,index:z,tilt:He,slices:[]};te.traverse(ee=>{if(ee.name&&(pe[ee.name]=ee),ee.name.startsWith("Slice")&&ee.parent===te&&(ee.userData.baseY=ee.position.y,Q.slices.push(ee)),ee.isMesh){if(O==="heart"&&P.classList.contains("crystal")&&(ee.material=new cn({color:16726901,metalness:.48,roughness:.14,emissive:10159406,emissiveIntensity:.52,clearcoat:1,clearcoatRoughness:.07,iridescence:.32,iridescenceThicknessRange:[200,480]})),O==="butterfly"&&P.dataset.fly==="1"&&ee.geometry.attributes.color){let he=ee.geometry=ee.geometry.clone(),Ee=he.attributes.color;for(let fe=0;fe<Ee.count;fe++){let Ie=Ee.getX(fe),tt=Ee.getZ(fe);tt>Ie*1.6&&Ee.setXYZ(fe,Tx(1,tt*1.32),Ee.getY(fe)*.87,Ie+.018)}}ee.material?.metalness>.6&&(ee.material.envMapIntensity=1.86),O==="lock"&&["Enamel","Lacquer"].includes(ee.material.name)&&(ee.material.envMapIntensity=.94)}}),O==="lock"&&(Q.goldKey=pe.Key,Q.goldKey.visible=!1,i.add(Q.goldKey),Q.gloss=new In(16772297,.52,3,1.55),te.add(Q.gloss)),O==="desk"&&(Q.lamp=new In(16752960,0,1,2),Q.lamp.position.set(-1.45,1.56,.06),te.add(Q.lamp)),O==="balloon"&&yx(Q),(O==="mochi"||O==="cocoa")&&rw(Q),i.add(ue),p.push(Q),Q.activate=!0,O==="cocoa"&&(S=Q),O==="camera"&&(A=X),b(),O==="cake"&&(M=Q),(O==="cocoa"||O==="mochi")&&R.push(Q),M&&cx(M,R)}let D=new WeakSet,L=new WeakSet,k=new IntersectionObserver(P=>{for(let{target:z,isIntersecting:O}of P){if(!O){D.delete(z);continue}D.add(z),!L.has(z)&&(L.add(z),I(z,p.length).catch(X=>console.warn("Using rendered artwork",z.dataset.art,X)))}},{rootMargin:n.limited?"15% 0px":"38% 0px"});document.querySelectorAll("[data-art]").forEach(P=>k.observe(P));let F=0;return(P,z)=>{if(!w)return;(h!==innerWidth||u!==innerHeight)&&m();let O=F&&!n.reduced?d(z-F,n.frameInterval||16):f;O!==f&&(f=O,t.setPixelRatio(f),document.body.classList.toggle("economy",n.limited||f<=1)),F=z;for(let X of p){let{el:te,root:ue}=X;if(X.goldKey&&(X.goldKey.visible=!1),!D.has(te)&&!(X.name==="envelope"&&n.letterPose)||n.charmScale<.012&&te.classList.contains("trinket")||X.name==="heart"&&te.classList.contains("crystal")&&!n.albumUnlocked){ue.visible=!1;continue}let pe=te.getBoundingClientRect();if(ue.visible=pe.width>0&&pe.top<u+45&&pe.bottom>-45&&!te.parentElement.classList.contains("burst"),X.name==="envelope"&&(ue.visible=!1),n.overPool&&(ue.visible=X.name==="envelope"&&!!n.letterPose&&!n.keepWish),!!ue.visible){if(X.activate&&(te.classList.add("live"),X.activate=!1),X.width=pe.width,ue.position.set(pe.left+pe.width/2-h/2,u/2-pe.top-pe.height/2,0),ue.scale.setScalar(pe.width/X.size),ow(X,n,P),n.chapter==="balloons"&&n.cast?.[X.name]?.action==="catch"){let we=X.name==="mochi"?1:-1;(we===1?X.node.ArmR:X.node.ArmL).localToWorld(_.set(we*.147,-.274,.168)),n.cast[X.name].paw={x:_.x+h/2,y:u/2-_.y}}te.classList.contains("trinket")&&ue.scale.multiplyScalar(n.charmScale??1)}}px(i,a,c,l,R,n),M?.focus&&n.chapter==="cake"&&lx(M,R,n),v(h,u,p.some(X=>X.name==="heart"&&X.el.classList.contains("crystal")&&X.root.visible)),t.render(i,s)}}function Ja(n){return new Promise((e,t)=>{let i=new Image;i.onload=()=>e(i),i.onerror=t,i.src=sn(n)})}async function Yd(n,e,t,i){if(!i.dataset.working){i.dataset.working="true",i.textContent="Making your card\u2026";try{let[s,r,o,a,c]=await Promise.all([Ja("mobile.webp"),Ja(n),Ja("stills/mochi.webp"),Ja("stills/cocoa.webp"),Ja("stills/heart.webp"),document.fonts.load("700 178px Corinthia"),document.fonts.load("44px Delius")]),l=document.createElement("canvas");l.width=1200,l.height=1660;let h=l.getContext("2d");h.drawImage(s,0,0,1200,1660),h.fillStyle="#fff8ed30",h.fillRect(0,0,1200,1660),h.strokeStyle="#fff6d8",h.lineWidth=4,h.beginPath(),h.roundRect(35,35,1130,1590,55),h.stroke(),h.fillStyle="#9b2654",h.textAlign="center",h.font="44px Delius",h.fillText("Happy Birthday",600,135),h.font="700 182px Corinthia",h.fillText("Bhargavi",600,273,975);for(let M of[337,863])h.drawImage(c,M-24,91,48,48);let u=724,f=785,d=(1200-u)/2,m=365;h.save(),h.translate(600,m+f/2),h.rotate(-.04),h.translate(-600,-m-f/2),h.shadowColor="#951c4b55",h.shadowBlur=46,h.shadowOffsetY=21,h.fillStyle="#fff9ef",h.fillRect(d-26,m-26,u+52,f+68),h.shadowColor="transparent",h.strokeStyle="#f4c282",h.lineWidth=3,h.strokeRect(d-15,m-15,u+30,f+30);let x=Math.max(u/r.naturalWidth,f/r.naturalHeight),g=u/x,p=f/x;h.drawImage(r,(r.naturalWidth-g)*.5,(r.naturalHeight-p)*.3,g,p,d,m,u,f),h.restore(),h.drawImage(o,45,960,310,310),h.drawImage(a,846,960,310,310),h.fillStyle="#682139",h.font="43px Delius";let y=[""];for(let M of e.trim().split(/\s+/)){let S=(y.at(-1)+" "+M).trim();h.measureText(S).width>930&&y.at(-1)?y.push(M):y[y.length-1]=S}y.forEach((M,S)=>h.fillText(M,600,1354+(S-(y.length-1)/2)*53,960)),h.font="700 89px Corinthia",h.fillStyle="#9b2254",h.fillText(t,600,1537,902);let v=await new Promise(M=>l.toBlob(M,"image/jpeg",.95));if(!v)throw Error();let _=document.createElement("a");_.download="Bhargavi-birthday-card.jpg",_.href=URL.createObjectURL(v),_.textContent="Download your card",i.replaceChildren(_),_.click(),setTimeout(()=>URL.revokeObjectURL(_.href),12e4)}catch{i.textContent="Couldn\u2019t make the card. Try again once your photo loads."}finally{delete i.dataset.working}}}var tc={};sy(tc,{chapter:()=>Gh,context:()=>No,detector:()=>Rx,dive:()=>jd,duck:()=>mr,fx:()=>rn,kindle:()=>Qa,listen:()=>Qd,quietCake:()=>ja,setSound:()=>ec,wickTone:()=>$d,yearNotes:()=>ep,yearPitch:()=>Cx});var Je,ii,gn,Zd,Kd=0,un=!1,Ms=!1,Jd=!1,bs,Do,$a,zh=new Map;function No(){return Je||(Je=new(window.AudioContext||window.webkitAudioContext),ii=Je.createGain(),ii.gain.value=0,ii.connect(Je.destination)),Je.state!=="running"&&Je.resume().catch(()=>{}),Je}function ni(n){return zh.has(n)||zh.set(n,fetch(sn("audio/"+n+".mp3")).then(e=>e.arrayBuffer()).then(e=>Je.decodeAudioData(e)).catch(()=>(zh.delete(n),null))),zh.get(n)}function Ex(){if(!Je.createBiquadFilter)return ii;if(Do)return Do.input;let n=Je.createGain(),e=Je.createGain(),t=Je.createGain(),i=Je.createBiquadFilter();i.type="lowpass",i.Q.value=-4.5,t.gain.value=0,n.connect(e),e.connect(ii),n.connect(i),i.connect(t),t.connect(ii);let s=-1;return Do={input:n,sync(r){let{depth:o,cutoff:a}=q0(r);if(o===s)return;s=o;let c=Je.currentTime;i.frequency.setTargetAtTime(Math.min(a,(Je.sampleRate||44100)*.47),c,.043),e.gain.setTargetAtTime(1-o,c,.034),t.gain.setTargetAtTime(o*1.14,c,.048)}},Do.sync(0),n}function Vh(n,e,t=!1,i=0,s=!1){let r=Je.createBufferSource(),o=Je.createGain();return r.buffer=n,r.loop=t,o.gain.value=e,r.connect(o),o.connect(s?Ex():ii),r.start(0,i),{node:r,level:o.gain}}async function rn(n,e=1){if(!un||Ms)return;let t=await ni(n);un&&t&&!Ms&&(Vh(t,["pop","puff"].includes(n)?.4:.55).node.playbackRate.value=e)}async function Gh(n){if(n==="snapshot"&&(un&&ni("shutter"),n="portrait"),n!=="cake"&&ja(!1),Zd===n&&gn)return;Zd=n;let e=++Kd;if(!un)return;n==="balloons"&&ni("pop"),n==="cake"&&(ni("fire"),ni("thump")),n==="wish"&&(ni("dive"),ni("finale"));let t=await ni(n);if(!t||e!==Kd||!un)return;gn&&(gn.level.setTargetAtTime(0,Je.currentTime,.19),gn.node.stop(Je.currentTime+1)),gn=Vh(t,0,!0,0,n==="wish"),gn.theme=n;let i=n==="wish"&&$a?.1:Jd&&n==="cake"?.087:.31;gn.level.setTargetAtTime(i,Je.currentTime,.31)}function ja(n){Jd!==n&&(Jd=n,gn?.theme==="cake"&&gn.level.setTargetAtTime(n?.087:.31,Je.currentTime,n?.35:.57))}function Qa(n){if(!un||Ms||n<0||n>=1.69){bs?.track&&(bs.track.level.setTargetAtTime(0,Je.currentTime,.025),bs.track.node.stop(Je.currentTime+.13)),bs=null;return}if(bs)bs.offset=n;else{let e=bs={offset:n};ni("fire").then(t=>{bs===e&&un&&t&&e.offset<t.duration&&(e.track=Vh(t,.47,!1,e.offset))})}}function $d(n){if(!un||Ms||!Je?.createOscillator)return;let e=Je.currentTime,t=Je.createOscillator(),i=Je.createGain();t.frequency.value=[587.33,659.25,880,1046.5][n],i.gain.setValueAtTime(0,e),i.gain.linearRampToValueAtTime(.042,e+.009),i.gain.exponentialRampToValueAtTime(1e-4,e+.62),t.connect(i),i.connect(ii),t.onended=()=>{t.disconnect(),i.disconnect()},t.start(e),t.stop(e+.65)}function jd(){if($a?.(),!un||Ms)return;let n,e=!1;Ex();let t=gn,i=Je.currentTime;t?.level.setTargetAtTime(.1,i,.31),ni("dive").then(r=>{if(e||!r||!un)return;let o=Je.currentTime-i;o>=r.duration||(n=Vh(r,.49,!1,o,!0))});let s=()=>{e||(e=!0,$a=null,Do?.sync(0),n&&(n.level.setTargetAtTime(0,Je.currentTime,.045),n.node.stop(Je.currentTime+.21)),gn?.theme==="wish"&&gn.level.setTargetAtTime(.31,Je.currentTime,.18))};return s.sync=r=>{e||Do?.sync(r)},$a=s,s}function ec(n){if(un=n,un)try{No(),Gh(Zd||"lock"),ni("unlock")}catch{un=!1,n=!1}else $a?.(),Kd++,Qa(-1),gn&&(gn.node.stop(Je.currentTime+.18),gn=null);mr(Ms);let e=document.querySelector(".audio");e.setAttribute("aria-pressed",n),e.setAttribute("aria-label",n?"Turn sound off":"Turn sound on"),e.querySelector("span").textContent=n?"Sound on":"Sound off"}function mr(n){Ms=n,ii&&ii.gain.setTargetAtTime(un&&!n?1:0,Je.currentTime,.045)}document.addEventListener("visibilitychange",()=>{Je&&(document.hidden?Je.suspend().catch(()=>{}):un&&Je.resume().catch(()=>{}))});function Rx(n){let e,t=0,i=0,s;return(r,o)=>{e??=o;let a=Math.min(o-(s??o),60);s=o;let c=0;for(let d of r)c+=d*d;let l=Math.sqrt(c/r.length);if(o-e<410)return t=t*.86+l*.14,n?.(0,!0),!1;let h=Math.min(t,.064),u=Math.max(.032,Math.min(h*2.5,.14));return n?.(Math.min(1,Math.max(0,(l-h*1.12)/(u*1.4-h))),!1),i=l>u?i+a:Math.max(0,i-a*1.5),i>185}}function Qd({ready:n,level:e,blown:t,failed:i}){let s=!0,r,o,a,c;function l(){s&&(s=!1,clearTimeout(c),cancelAnimationFrame(a),o?.disconnect(),r?.getTracks().forEach(f=>f.stop()),mr(!1))}function h(){s&&(l(),i())}async function u(){mr(!0),c=setTimeout(h,18e3);let f=No(),d=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:!1,noiseSuppression:!1,autoGainControl:!1}});if(!s){d.getTracks().forEach(y=>y.stop());return}r=d;let m=f.createAnalyser();m.fftSize=1024;let x=new Float32Array(m.fftSize),g=Rx(e);o=f.createMediaStreamSource(d),o.connect(m),d.getTracks().forEach(y=>y.addEventListener("ended",h)),n();function p(y){if(s){try{m.getFloatTimeDomainData(x)}catch{return h()}if(g(x,y)){l(),t();return}a=requestAnimationFrame(p)}}a=requestAnimationFrame(p)}return u().catch(h),l}var aw=[0,2,4,7,9,12,14,16,19,21];function Cx(n){return 261.6256*2**((n.erase?[-7,-3,0,4][n.index]:aw[n.tone])/12)}var Hh=new Set;function ep(n){if(!un||Ms||!Je?.createOscillator)return;No();let e=Je.currentTime;for(let t of Hh)t.at>e&&(t.osc.stop(e),Hh.delete(t));n.forEach((t,i)=>{let s=e+i*.094,r=t.erase?.037:.076,o=t.erase?.29:.79;for(let a of[1,2.009]){let c=Je.createOscillator(),l=Je.createGain(),h={osc:c,at:s};c.type="sine",c.frequency.setValueAtTime(Cx(t)*a,s),l.gain.setValueAtTime(0,s),l.gain.linearRampToValueAtTime(r*(a===1?1:.214),s+.012),l.gain.exponentialRampToValueAtTime(1e-4,s+o/a),c.connect(l),l.connect(ii),c.onended=()=>{Hh.delete(h),c.disconnect(),l.disconnect()},Hh.add(h),c.start(s),c.stop(s+o+.02)}})}var ie=n=>document.querySelector(n),Ki=n=>[...document.querySelectorAll(n)],ct=matchMedia("(prefers-reduced-motion: reduce)").matches,Kt=(n,e,t)=>{let i=document.createElement(n);return e&&(i.className=e),t&&(i.textContent=t),i},br=(n,e,t,i="ease-out")=>n.animate(e,{duration:ct?1:t,easing:i});var Ux=n=>{let e=ie("#"+n),t=e.querySelector("h2");t&&!e.inert&&(t.tabIndex=-1,t.focus({preventScroll:!0})),e.scrollIntoView({behavior:ct?"instant":"smooth",block:"center"})},N={friends:vh(),reduced:ct,flightStart:null,popAt:[],chapter:"lock",elapsed:0,opening:0,px:0,py:0,cheer:0,walk:0,steps:0,age:0,phase:"idle",cutTime:0,blowTime:0,wishTime:0,charmScale:ct?1:0},Sn=document.body,tp=ie(".haptics"),Wh=!1;!ct&&typeof navigator.vibrate=="function"&&(tp.hidden=!1,tp.onclick=()=>{Wh=!Wh,tp.setAttribute("aria-pressed",String(Wh)),N.pulse(10)});N.pulse=n=>{if(Wh&&!document.hidden)try{navigator.vibrate(n)}catch{}};N.limited=!!navigator.connection?.saveData||navigator.deviceMemory<=4||navigator.hardwareConcurrency<=4;N.limited&&Sn.classList.add("economy");if(new URLSearchParams(window.location.search).has("draft")){let n=Kt("a","draft","Edit draft");n.href="personalise.html",ie("header").append(n)}var gr=["portrait","snapshot","balloons","cake","wish","finale"],Ss=!1,wi=!1,xn=!1,tu=!1,ic=!0,uc=!1,Tt=ie("#year"),Fx=ie("nav"),Bo=()=>{ic=!0};history.scrollRestoration="manual";window.scrollTo({top:0,behavior:"instant"});ie(".audio").onclick=()=>{let n=ie(".audio").getAttribute("aria-pressed")!=="true";tu=!n,ec(n)};function sp(n){let e=n.getBoundingClientRect();return{x:e.left+e.width*.5+(n.bubble?.dx||0),y:e.top+e.height*.5+(n.bubble?.dy||0)}}function cw(){let n=17,e=()=>(n=n*16807%2147483647)/2147483647;for(let t=0;t<(ct?20:N.limited?46:98);t++){let i=t>27,s=Kt("i",i?"dust":""),r=e();Object.assign(s.style,{width:(i?e()*4+1:e()*15+6)+"px",left:r*100+"%",top:e()*98+"%",animationDelay:-e()*5+"s",animationDuration:e()*3+1.6+"s"}),ie(".glints").append(s)}}cw();function Ji(n,e=28,t="burst",i){if(ct)return;let{x:s,y:r}=sp(n),o=[i||"#ff638f","#ffe697","#ffeeec","#ffaa97","#ffefff"];for(let a=0;a<e;a++){let c=a%3!==0,l=t==="petal",h=t==="smoke",u=Kt("i","particle"),f=a*6.283/e,d=55+Math.random()*Math.min(innerWidth*.43,245),m=Math.cos(f)*d,x=Math.sin(f)*d,g=h?12:c?6+Math.random()*7:13;Object.assign(u.style,{left:s+"px",top:r+"px",width:g+"px",height:(c?g*.65:g)+"px",background:h?"#fffbf0b0":o[a%5],borderRadius:l?"90% 0 90% 0":c&&!h?"2px":"50%",boxShadow:c?"none":"0 0 8px #fffcce",filter:h?"blur(4px)":""}),Sn.append(u);let p=h?[{transform:"scale(.5)"},{transform:"translate("+m*.08+"px,-78px) scale(2.7)",opacity:0}]:[{transform:"scale(.25)"},{transform:"translate("+m*.68+"px,"+(x*.68-45)+"px) rotate(140deg)",opacity:1,offset:.42},{transform:"translate("+m+"px,"+(x+105)+"px) rotate(410deg) scale(.62)",opacity:0}];br(u,p,(l?1480:800)+Math.random()*650).onfinish=()=>u.remove()}}function lw(n,e,t=1080,i=0){if(ct)return;let s=sp(n),r=sp(e),o=Kt("i","particle");Object.assign(o.style,{width:"26px",height:"26px",borderRadius:"100%",background:"radial-gradient(white,#fff59c 20%,#ffae36 48%,transparent 70%)",boxShadow:"0 0 22px #ffee7d",left:s.x-13+"px",top:s.y-13+"px"}),Sn.append(o);let a=r.x-s.x,c=r.y-s.y,l=(h,u)=>"translate("+h+"px,"+u+"px)";o.animate([{transform:"scale(.2)"},{transform:l(a*.42+68,c*.5-98)+" scale(1.25)",offset:.48},{transform:l(a,c)+" scale(.47)"}],{duration:t,delay:i,easing:"ease-in-out",fill:"both"}).onfinish=()=>o.remove()}var nu=Ki(".bear"),Yh=ie("#pocketNote");ie("#pocketWords").textContent=Nt.bearNote;ie("#pocketSign").textContent=Nt.signature;var Ts=T0(N,ie(".speech"),nu),iu=O0(N,ie("#portrait"),Ki(".bouquet"));for(let n of Ki(".bouquet"))n.onclick=()=>{bh(N,"flower"),iu.open(+n.dataset.flower),Ji(n,12,"petal"),rn("sparkle")};for(let n of Ki(".visitor"))n.onclick=()=>{bh(N,"butterfly"),iu.fly(+n.dataset.fly),Ji(n,10,"petal"),rn("sparkle"),Ts.say(0,"Look who came to wish you!")};var Zh=ie("#constellation"),Uo=new Set;function hp(n,e,t){let i=!Uo.has(e);Uo.add(e),n.dataset.found="yes",n.setAttribute("aria-label","Read your golden star again"),ie("#reason").textContent=t,ie("#starTrail").textContent="\u2605".repeat(Uo.size)+"\u2606".repeat(5-Uo.size),ie("#starCount").textContent=Uo.size+" of 5 stars found";let s=Uo.size===5,r=ie("#fiveNote");r.hidden=!s,s&&(r.querySelector("p").textContent=Nt.fiveMessage,i&&Ji(n,26,"petal")),Ts.close(),Zh.showModal(),Zh.scrollTop=0,rn("sparkle"),N.pulse(12)}ie("#balloonStar").onclick=n=>hp(n.currentTarget,"balloons",Nt.balloonReason);for(let n of["photo","cake","wish"]){let e=ie("#"+n+"Star");e.onclick=t=>hp(t.currentTarget,n,Nt[n+"Reason"])}ie("#gardenStar").onclick=n=>hp(n.currentTarget,"garden",Nt.gardenReason);nu.forEach((n,e)=>{n.onclick=()=>{if(!(wi||xn)){if(h0(N,e)){Ts.close(),Yh.showModal(),Yh.scrollTop=0,rn("sparkle"),N.pulse?.(16);return}!N.crossing&&N.chapter!=="wish"&&N.chapter!=="finale"&&Ji(n,5),rn("chime",e?.92:1.1),Ts.say(e)}}});var Ix="",Si=ct?Xi:0;N.gardenURL=sn("garden.webp");var su=r0(N);function up(){Si=Xi,su.begin(Si,0,0),Bo()}ie("#skipIntro").onclick=()=>{if(wi){fp();return}up(),Tt.focus({preventScroll:!0})};document.addEventListener("keydown",n=>{n.key==="Escape"&&!Ss&&(wi||Si<Xi)&&(n.preventDefault(),ie("#skipIntro").click())});function Ox(n){if(Tt.value=Tt.value.replace(/[^0-9]/g,"").slice(0,4),n&&!wi){Si<Xi&&up();let e=s0(Ix,Tt.value);e.length&&!tu&&(ie(".audio").getAttribute("aria-pressed")!=="true"&&ec(!0),ep(e))}Ix=Tt.value,Ki(".boxes span").forEach((e,t)=>{let i=Tt.value[t]||"";i&&i!==e.textContent&&br(e,[{transform:"perspective(200px) rotateX(-40deg) translateY(-5px)"},{transform:"perspective(200px) rotateX(6deg) translateY(1px)"},{transform:"none"}],275),e.textContent=i,e.classList.toggle("cursor",t===Math.min(Tt.value.length,3))}),ie("#error").textContent="",Tt.removeAttribute("aria-invalid")}Tt.oninput=Ox;Ox();Tt.onclick=n=>{if(Tt.value.length<4){Tt.setSelectionRange(Tt.value.length,Tt.value.length);return}let e=Tt.getBoundingClientRect(),t=Math.floor(kh((n.clientX-e.left)/e.width)*3.99);Tt.setSelectionRange(t,t+1),Ki(".boxes span").forEach((i,s)=>i.classList.toggle("cursor",s===t))};Tt.onpointerdown=()=>{if(!tu)try{No()}catch{}};Tt.onfocus=()=>{!ct&&window.visualViewport&&innerWidth<650&&setTimeout(()=>{document.activeElement===Tt&&visualViewport.height<innerHeight*.75&&Tt.scrollIntoView({block:"center",behavior:"smooth"})},340)};ie("form").onsubmit=n=>{if(n.preventDefault(),wi||Ss)return;Si<Xi&&up();let e=Tt.value;if(!/^\d{4}$/.test(e)||+e<1900||+e>new Date().getFullYear()||Nt.birthYear!=null&&String(Nt.birthYear)!==e){Tt.focus(),ie("#error").textContent=e.length!==4?"Enter all four digits.":"That year didn\u2019t fit. Try again?",Tt.setAttribute("aria-invalid","true"),e.length===4&&Tt.select(),br(ie(".digits"),[0,-9,8,-6,4,0].map(t=>({transform:"translateX("+t+"px)"})),390),N.sadAt=N.elapsed;return}if(!tu&&ie(".audio").getAttribute("aria-pressed")!=="true"&&ec(!0),Ts.close(),N.sadAt=-100,N.unlockFlight=!0,Tt.blur(),wi=!0,ie(".unlock").disabled=!0,N.cheer=N.elapsed+2.2,Sn.classList.add("opening"),uw(),N.pulse(12),ct){fp();return}ie("#skipIntro").hidden=!1,ie("#skipIntro").textContent="Skip flight",ie("#skipIntro").focus({preventScroll:!0}),ie("form").inert=!0,window.scrollTo({top:0,behavior:"instant"})};function hw(n){if(wi){let e=N.opening;if(N.opening+=n,e<1.19&&N.opening>=1.19&&(rn("unlock"),N.pulse(15)),e<1.95&&N.opening>=1.95&&(Ji(ie(".lock"),28,"petal"),rn("sparkle")),N.opening>=n0){fp();return}}else Si=Math.min(Xi,Si+n);su.begin(Si,N.opening,n)}function fp(){wi&&(ie("#flatKey").hidden=ie("#threshold").hidden=ie("#skipIntro").hidden=!0,N.key=null,su.dispose(),ct&&(N.unlockFlight=!1,rn("unlock")),ie("#story").hidden=!1,ie("#lock").hidden=!0,Sn.classList.remove("locked","opening"),ie("#flare").style.opacity="0",wi=!1,Ss=!0,Fx.hidden=!1,ic=!0,N.opening=0,N.cheer=0,bp("portrait"),window.scrollTo({top:0,behavior:"instant"}),ie("#portrait h2").focus({preventScroll:!0}),br(ie(".portrait"),[{scale:".5",opacity:0},{scale:"1",opacity:1}],1260),Ji(ie(".portrait"),32,"petal"))}ie(".copy").textContent=Nt.portraitMessage;function ru(n){let e=Kt("img");e.alt="Birthday memory "+(n+1);let t=Nt.photos[n][0];return e.src=t.startsWith("blob:")?t:sn("photos/"+t),e.decoding="async",e}var dp=Kt("img");dp.src=sn("stills/heart.webp");dp.alt="";function uw(){ie(".portrait img")||ie(".portrait").append(ru(0),dp),ie(".garden").classList.add("loaded")}ie(".portrait").onclick=()=>{Ji(ie(".portrait"),17,"petal"),lu(0)};var fw=M0(N,Nt,ru,lu,tc),sc=gr.map(n=>ie("#"+n)),Kh={portrait:".garden",balloons:".sunset",cake:".party",wish:".night",finale:".night"},dw=new IntersectionObserver(n=>{for(let{target:e,isIntersecting:t}of n)e.classList.toggle("near",t),t&&Kh[e.id]&&ie(Kh[e.id]).classList.add("loaded")},{rootMargin:"25% 0px"}),pw=typeof ResizeObserver=="function"?new ResizeObserver(Bo):null;for(let n of sc)dw.observe(n),pw?.observe(n);var mw=gr.map((n,e)=>{let t=Kt("button");return t.setAttribute("aria-label",["Birthday portrait","Instant camera","Four wishes","Birthday cake","Secret wish","Your universe"][e]),t.setAttribute("aria-controls",n),t.onclick=()=>Ux(n),Fx.append(t),t});Ki("[data-next]").forEach(n=>n.onclick=()=>{document.activeElement?.blur(),Ux(n.dataset.next)});var Xh=rx(N,Nt.wishes,tc,lw,br),It=ie(".cake"),xr=ie("#mic"),Jh=ie("#tap"),Bx=ie("#cut"),rc=ie("#cakeText"),pp=Kt("div","baked");pp.setAttribute("aria-hidden","true");It.classList.add("idle");var mp=$g(It,pp);It.prepend(pp);var gp=Array.from({length:4},(n,e)=>vo(e)),$h=gp.map(([n,e],t)=>{let i=Kt("i","fire");return i.style.setProperty("--x",n+"%"),i.style.setProperty("--y",e+"%"),i.style.animationDelay=-t*.13+"s",ie("#flames").append(i),i}),kx=Ip(ie("#flames"),$h,gp),gw=Kg(It),zx=ie("#breathLevel"),cc=ie(".breath");N.air=gc();var rp,_r=!1,jh=!1,op=!1;function As(){rp?.(),rp=null,_r=!1,N.air.mic=0,cc.hidden=!0,zx.value=0,xr.setAttribute("aria-pressed","false"),xr.querySelector("span").textContent="Blow with mic"}function zn(n){if(N.phase=n,It.className="cake art "+n+(It.classList.contains("live")?" live":""),It.style.removeProperty("--still"),Sn.dataset.cake=n,Jh.hidden=n!=="lit",xr.hidden=Jh.hidden||jh,Bx.hidden=!["ready","dragging"].includes(n),ie("#slice").hidden=n!=="served",n==="ready"&&(N.trayAt??=N.elapsed,!It.classList.contains("live")))for(let e of["cake-open","cake-bite","cake-gift","mochi-tasting","cocoa-tasting"]){let t=Kt("img");t.src=sn("stills/"+e+".webp")}ie("#replayCake").hidden=n!=="served",ie("#cake h2").textContent=n==="served"?"The first slice is yours":["ready","cutting","dragging"].includes(n)?"Time to cut the cake":"Make a wish",rc.textContent={assembling:"A little something sweet for you\u2026",lit:jh?"Swipe across the flames or use the button below.":"Blow with your mic or swipe across the flames.",blowing:"May it come true, Bhargavi.",ready:"Slide your finger down through the cake.",dragging:"Keep sliding down\u2026",cutting:"Just a little more\u2026",served:"Happy birthday, Bhargavi. You get the first bite, always."}[n]}function Hx(){As(),N.age=0,N.trayAt=null,N.cutTime=N.blowTime=0,op=!1,vt=null,N.air=gc(),N.shareTime=null,N.tool=null,N.resumeSharing=0,jh=!1,N.friends.cream=N.friends.mochiCream=N.friends.wiped=!1,$h.forEach(n=>n.classList.remove("ignited")),zn("assembling"),kx(N),ja(!1),mp(N)}function ou(){N.phase==="lit"&&(As(),zn("blowing"),N.blowTime=0,N.pulse(8),rn("puff"),vt=null,N.air.level=1,N.cheer=N.elapsed+1.72)}xr.onclick=()=>{if(N.phase==="lit"){if(_r){As(),zn("lit");return}N.air=gc(),xr.setAttribute("aria-pressed","true"),_r=!0,rc.textContent="Allow your mic for this wish, or tap below.",xr.querySelector("span").textContent="Cancel mic",rp=Qd({ready(){xr.querySelector("span").textContent="Listening \xB7 stop",cc.hidden=!1,rc.textContent="Take a breath, then gently blow towards your phone."},level(n,e){if(!_r)return;N.air.mic=n;let t=cc.querySelector("span"),i=e?"Listening\u2026":"Your breath";t.textContent!==i&&(t.textContent=i)},blown:ou,failed(){As(),jh=!0,zn("lit"),rc.textContent="Mic unavailable. Swipe across the flames or tap below.",Jh.focus({preventScroll:!0})}})}};var vt;function lc(n){n?.pointerId!=null&&vt&&n.pointerId!==vt.id||(vt=null,N.air.swipe=0,N.phase==="dragging"&&(N.cutTime=0,N.tool=null,zn("ready")))}function Vx(){["ready","dragging"].includes(N.phase)&&(vt=null,N.pulse(14),rn("cut"),zn("cutting"))}Jh.onclick=()=>{N.air.dir=1,ou()};Bx.onclick=n=>{n.detail===0&&Vx()};ie("#replayCake").onclick=Hx;It.onpointerdown=n=>{if(vt||n.isPrimary===!1||n.button>0||!["lit","ready"].includes(N.phase))return;let e=It.getBoundingClientRect(),t=Math.max(1,e.width),i=(n.clientX-e.left)/t,s=(n.clientY-e.top)/t,r=x0(i,s,t,gp);N.phase==="lit"&&!r&&(i<.095||i>.905||s<.07||s>.24)||N.phase==="ready"&&(i<.145||i>.855||s<.206||s>.755)||(vt={x:n.clientX,y:n.clientY,u:i,v:s,id:n.pointerId,hit:r,size:t,length:Math.max(40,t*.273),pass:0,farthest:0},It.setPointerCapture?.(n.pointerId))};It.onpointermove=n=>{if(!vt||n.pointerId!==vt.id)return;let e=n.clientX-vt.x,t=n.clientY-vt.y;if(vt.farthest=Math.max(vt.farthest,Math.hypot(e,t)),N.phase==="lit"){let s=Rp(vt,{x:n.clientX,y:n.clientY},vt.size);if(s.cancel){lc();return}N.air.dir=s.dir,N.air.x=s.x,N.air.swipe=s.level,s.done&&ou();return}let i=Xg(vt,n.clientX,n.clientY);if(i.across||t<-14){lc();return}if(N.phase==="ready"&&t>5&&zn("dragging"),N.phase==="dragging"){N.tool=i,N.cutTime=Ba*i.depth,It.style.setProperty("--tool-x",i.x*100+"%"),It.style.setProperty("--tool-y",i.y*100+"%");let s=Math.floor(i.depth*3);s>vt.pass&&s<3&&N.pulse(6),vt.pass=Math.max(s,vt.pass),i.done&&(N.cutTime=Math.min(N.cutTime,(N.lastDepth||0)+.079),Vx())}};It.onpointercancel=It.onlostpointercapture=lc;It.onpointerup=n=>{!vt||vt.id!==n.pointerId||(N.phase==="lit"&&vt.hit&&vt.farthest<=10&&Math.hypot(n.clientX-vt.x,n.clientY-vt.y)<=10?ou():It.onpointermove(n),lc())};function xw(n){let e=N.age;N.age+=n,N.phase==="assembling"?(ct&&(N.age=Bf),ct||La.forEach((t,i)=>{e<t&&N.age>=t&&rn("thump",[1.06,.96,.87][i])}),N.age>=$n[0]-ir&&!op&&(op=!0,rc.textContent="Four little lights, just for you."),$h.forEach((t,i)=>{N.age<$n[i]||(!ct&&e<$n[i]&&$d(i),t.classList.add("ignited"))}),N.age>=Bf&&zn("lit")):N.phase==="blowing"?(N.blowTime+=n,(N.blowTime>=1.49||ct)&&($h.forEach(t=>t.classList.remove("ignited")),zn("ready"),rn("chime"))):N.phase==="cutting"?(N.cutTime+=n,(N.cutTime>=3.53||ct)&&(N.cutTime=3.65,N.shareTime=ct?Vi:0,zn("served"),Ji(It,35,"petal"),rn("sparkle"))):N.phase==="served"&&N.shareTime<Vi&&N.elapsed>=(N.resumeSharing||0)&&!(N.crossing?.weight>.05)&&Math.abs(N.walk)<.1&&(N.shareTime=Math.min(Vi,N.shareTime+n))}var au=Tp(N,tc),Gx=ie(".env"),cu=ex(ie("#dive"),Gx),Qh=ie("#skipDive"),Wx=[ie("main"),ie("header"),ie("nav"),ie("#companions")],Xx=!1,ap=!1,cp=!1,eu;function xp(){if(cp)return;cp=!0,lp=!1,N.albumUnlocked=!0,ie("#finale").inert=!1,Jt.inert=!1,ie("#finale").removeAttribute("inert"),Jt.removeAttribute("inert"),Mi.length>1&&(ie("#another").textContent="Print another");for(let[e,t]of Mi.entries())t.querySelector("img")||t.append(ru(e));if(ct)return;let n=ie(".crystal");xn&&N.wishTime>=4.96?N.heartAt=N.elapsed+5.82-N.wishTime:br(n,[{scale:".01"},{scale:".01",offset:.28},{scale:"1.08",offset:.88},{scale:"1"}],1550,"ease-in-out"),vp(),Mw(),N.photoArrival=N.elapsed+(xn?.26:0)}function qx(){ap||(ap=!0,ct||(N.photoArrival=1/0),ie("#finale").scrollIntoView({behavior:"instant",block:"start"}),bp("finale"),vp())}function ko(){xn&&(qx(),xp(),cu.end(),au.reset(),N.keepWish=!1,eu?.(),eu=null,N.letterPose=null,N.wishTime=0,N.overPool=!1,N.farewell=0,N.goodbye=0,Sn.classList.remove("over-pool"),document.documentElement.classList.remove("in-dive"),Wx.forEach(n=>n.inert=!1),xn=!1,Qh.hidden=!0,ie("#finale h2").focus({preventScroll:!0}),Bo())}function yp(n=!1,e=!1){if(!xn){if(document.activeElement?.blur(),N.keepWish=e,n||au.begin(e),Ts.close(),xn=!0,Xx=n,ap=!1,cp=!1,N.wishTime=0,N.goodbye=n?0:pc+Math.max(0,1.59-(N.sceneAge??0)),N.farewell=0,ct){ko();return}document.documentElement.classList.add("in-dive"),Wx.forEach(t=>t.inert=!0),Qh.hidden=!1,Qh.focus({preventScroll:!0}),N.goodbye||Yx()}}function Yx(){Sn.classList.add("over-pool"),N.overPool=!0;try{cu.start(G0(ie(".portrait img"),N.camera)),Zx(0),eu=jd()}catch{ko()}}function Zx(n){if(N.goodbye>0){N.goodbye=Math.max(0,N.goodbye-n),N.farewell=G(1-N.goodbye/pc),N.goodbye||Yx();return}N.wishTime+=n;let e=N.wishTime;if(eu?.sync?.(e),e<1.36?(N.letterPose=od(e,Gx.getBoundingClientRect(),innerWidth,innerHeight,Xx),N.letterPose.keep=N.keepWish):N.overPool&&(N.overPool=!1,N.letterPose=null,Sn.classList.remove("over-pool")),e>=3.92&&qx(),e>=4.96&&xp(),e>=5.82){ko();return}cu.paint(e,N.letterPose)}ie("#wish [data-next]").onclick=()=>yp(!1,!0);ie("#sendWish").onclick=()=>yp();Qh.onclick=ko;document.addEventListener("keydown",n=>{xn&&n.key==="Escape"&&(n.preventDefault(),ko())});var oc=ie("#halo"),Px=ie("#halo path"),Lx="",np=1,ws=ie("#gallery"),Oo=ie("#letter"),Jt=ie("#cosmos"),Fo=0,_p=0,lp=!0,qh=!1,Mi=Nt.photos.map((n,e)=>{let t=Kt("button","memory");return t.setAttribute("aria-label","Open memory "+(e+1)),t.onclick=()=>{N.albumUnlocked&&lu(e,!0)},Jt.append(t),t}),wt=null,vr=0,fc=!1;Jt.onpointerdown=n=>{n.button!==0||n.isPrimary===!1||wt||(uc=!1,vr=0,wt={id:n.pointerId,time:n.timeStamp,x:n.clientX,y:n.clientY,start:n.clientX,active:!1},fc=!1)};Jt.onpointermove=n=>{if(!wt){uc=n.pointerType==="mouse";return}if(n.pointerId!==wt.id)return;let e=n.clientX-wt.x;if(!wt.active&&Math.abs(n.clientY-wt.y)>Math.abs(n.clientX-wt.start)+6){wt=null;return}if(!wt.active&&Math.abs(n.clientX-wt.start)>9&&(wt.active=!0,Jt.setPointerCapture(n.pointerId)),wt.active){fc=!0;let t=-e/Math.max(1,Jt.offsetWidth)*4.25,i=t*1e3/Math.max(9,n.timeStamp-wt.time);vr=.39*vr+.61*Math.max(-3.6,Math.min(3.6,i)),wt.time=n.timeStamp,_p+=t,wt.x=n.clientX}};Jt.onpointerup=Jt.onpointercancel=n=>{!wt||n.pointerId!==wt.id||((n.type==="pointercancel"||n.timeStamp-wt?.time>95||ct)&&(vr=0),wt=null,setTimeout(()=>fc=!1,225))};Jt.addEventListener("click",n=>{fc&&n.detail&&(n.preventDefault(),n.stopPropagation())},!0);Jt.addEventListener("click",n=>{n.target!==Jt||!n.detail||fc||!N.albumUnlocked||v0(Mi,n.clientX,n.clientY)?.click()});N.memoryCards=Mi;function vp(){Jt.classList.add("placed");let n=Jt.offsetWidth,e=Jt.offsetHeight,t=Jt.getBoundingClientRect();oc.style.transform="translate3d("+t.left+"px,"+t.top+"px,0)",oc.style.width=n+"px",oc.style.height=e+"px",Lx!==n+"x"+e&&(Lx=n+"x"+e,Px.setAttribute("d",B0(n,e)));let i=N.reduced||N.photoArrival==null?10:N.elapsed-N.photoArrival;Px.style.strokeDashoffset=String(1-G(i/1.66)),Mi.forEach((s,r)=>{let o=k0(r,Mi.length,i,_p),a=sd(o.a,n,e);a.scale*=o.scale,s.orbit=a,s.style.transform="translate(-50%,-50%) translate("+a.x+"px,"+a.y+"px) rotate("+a.angle+"rad) scale("+a.scale+")",s.style.zIndex=String(301+Math.round(230*a.z)),s.style.setProperty("--light",a.light.toFixed(3))})}Jt.onpointerleave=()=>{uc=!1,wt?.active||(wt=null)};function hc(n){qh&&ws.open&&lu(Fo+n,!0)}function lu(n,e=!1,t=""){qh=!!(e&&N.albumUnlocked&&Mi.length>1),ie(".prev").hidden=ie(".forward").hidden=ie("#gallery .count").hidden=!qh,ws.setAttribute("aria-label",qh?"Birthday memories":"Your birthday photo"),Fo=(n+Mi.length)%Mi.length,ie("#gallery img").replaceWith(ru(Fo)),yw(),ie("#gallery p").textContent=t||Nt.photos[Fo][1],ie("#gallery .count").textContent=Fo+1+" / "+Mi.length,ie("#gallery .card-feedback").textContent="",ws.open||ws.showModal(),rn("chime",1.13)}ie(".save-photo").onclick=()=>Yd(ie("#gallery img").src,Nt.photos[Fo][1],Nt.signature,ie("#gallery .card-feedback"));ie("#card").onclick=()=>Yd(ie(".portrait img").src,Nt.photos[0][1],Nt.signature,ie("#letter .card-feedback"));ie(".prev").onclick=()=>hc(-1);ie(".forward").onclick=()=>hc(1);var yw=S0(ws,hc);ws.onkeydown=n=>{n.key==="ArrowLeft"&&hc(-1),n.key==="ArrowRight"&&hc(1)};for(let n of Nt.letter)ie(".writing").append(Kt("p","",n));ie(".signature").textContent=Nt.signature;ie(".crystal").onclick=ie("#letterBtn").onclick=()=>{rn("sparkle"),Oo.showModal(),Oo.scrollTop=0};var Zi;Nt.voiceNote&&(Zi=new Audio,Zi.preload="none",Zi.src=sn(Nt.voiceNote),ie("#voice").hidden=!1,Zi.onplay=()=>{mr(!0),ie("#voice").textContent="Pause voice note"},Zi.onpause=()=>{mr(!1),ie("#voice").textContent="Listen to my message"},ie("#voice").onclick=()=>Zi.paused?Zi.play():Zi.pause(),Oo.onclose=()=>Zi.pause());Ki("dialog").forEach(n=>{n.querySelector(".close").onclick=()=>n.close(),n.onclick=e=>{if(e.target!==n)return;let t=n.getBoundingClientRect();(e.clientX<t.left||e.clientX>t.right||e.clientY<t.top||e.clientY>t.bottom)&&n.close()}});ie(".closeLetter").onclick=()=>Oo.close();ie(".restart").onclick=()=>{As(),window.scrollTo({top:0,behavior:"instant"}),location.reload()};function bp(n){if(!Ss||xn&&!n)return;let e=innerHeight*.5,t=gr.indexOf(N.chapter);if(!n&&t>=0&&sc[t].getBoundingClientRect().bottom>e-12&&(t===0||sc[t-1].getBoundingClientRect().bottom<e+12))return;let i=sc.findIndex(o=>o.getBoundingClientRect().bottom>e),s=n||gr[i<0?gr.length-1:i];if(s===N.chapter)return;if(!n&&s==="finale"&&lp&&N.chapter==="wish"&&!ct){yp(!0);return}_r&&(As(),zn("lit")),lc(),Ts.close(),N.chapter==="finale"&&(wt=null,vr=0,uc=!1);let r=N.chapter==="cake"&&s!=="cake";N.chapter=s,au.place(s==="finale"),r&&(mp(N),Qa(-1)),Kh[s]&&ie(Kh[s]).classList.add("loaded"),mw.forEach((o,a)=>o.setAttribute("aria-current",gr[a]===s)),Gh(s),Sn.classList.toggle("night-mode",s==="finale"),Sn.classList.toggle("dusk",s==="wish"),Sn.classList.toggle("twilight",s==="cake"),Sn.dataset.chapter=s,s==="balloons"&&N.flightStart===null&&Xh.launch(),s==="portrait"&&!ct&&Ji(ie("#butterfly"),15,"petal"),s==="cake"&&N.phase==="idle"&&Hx(),s==="cake"&&N.phase==="served"&&(N.resumeSharing=N.elapsed+1.23),s==="wish"&&!ct&&cu.warm(),s==="finale"&&lp&&!xn&&xp()}window.addEventListener("pagehide",As);document.addEventListener("visibilitychange",()=>{document.hidden&&_r&&(As(),zn("lit")),document.hidden||(nc=performance.now(),Bo())});function Kx(n){n.isPrimary!==!1&&(cr(N),!(ct||xn||ws.open||Oo.open||Yh.open||Zh.open)&&(N.attention={x:n.clientX,y:n.clientY,at:N.elapsed}))}document.addEventListener("pointerdown",Kx,{passive:!0});document.addEventListener("keydown",()=>cr(N));document.addEventListener("pointermove",n=>{Kx(n),Ss&&n.pointerType==="mouse"&&(N.px=n.clientX/innerWidth*2-1,N.py=n.clientY/innerHeight*2-1)},{passive:!0});var yr=ie("#companions"),Dx=U0(N,ie("#bloom"),sc),_w=N0(N,nu,{pair:yr,garden:ie("#gardenStage"),wishStage:ie("#wishStage"),booth:ie(".booth"),photoStage:ie("#photoStage"),print:ie("#pocketPrint"),secret:ie("#secret"),embrace:ie("#embrace"),lock:ie(".lock"),cake:It}),vw=nu.map(n=>{let e=Kt("span","saucer"),t=Kt("span","tiny-slice");return n.append(e,t,Kt("i","bear-target")),n.append(Kt("i","icing-dot")),t});function bw(n){if(_w(n),Ts.frame(),iu.frame(n),au.frame(),["wish","finale"].includes(N.chapter)){let t=N.cast.mochi;yr.style.setProperty("--lovers",t.y-t.width*.41+"px")}if(N.chapter!=="cake")return;let e=It.getBoundingClientRect();if(N.phase==="served"){if(N.friends.wiped&&!N.reduced&&N.cast.mochi.action==="taste"){let t=N.cast.mochi,i=N.shareTime;yr.dataset.mood="sharing",yr.style.setProperty("--lovers",t.y-t.width*(.17+.15*G((i-4.93)/1.34))+"px"),yr.style.setProperty("--bashful",String(G((i-4.97)/.52)*(1-G((i-6.03)/.58))))}return}for(let[t,i]of vw.entries()){let s=N.cast[t?"cocoa":"mochi"],r=G((N.cutTime-(t?2.59:2.25))/.88),o=((e.left+e.width*.5-s.x)*(1-r)+(t?-1:1)*s.width*.068*r)/Math.max(s.width,1),a=((e.top+e.height*.5-s.y)*(1-r)+s.width*.044*r-Math.sin(Math.PI*r)*e.width*.32)/Math.max(s.width,1);i.style.transform="translate("+o*100/.365+"%,"+a*100/.365+"%) scale("+r+")"}}var ac;try{ac=Ax(N)}catch(n){console.warn("Using low power artwork",n)}ac?setTimeout(()=>yr.classList.remove("arriving"),1450):yr.classList.remove("arriving");var ip=scrollY,nc=performance.now(),Nx=0;window.addEventListener("scroll",Bo,{passive:!0});window.addEventListener("resize",Bo);function Jx(n){if(requestAnimationFrame(Jx),document.hidden||ws.open||Oo.open||Yh.open||Zh.open){nc=n;return}let e=Si<Xi||wi||xn||Math.abs(N.walk)>.04||wt||N.elapsed<(N.cheer||0)||N.elapsed-N.friends.cue?.at<2.36||N.sceneAge<2.55||N.chapter==="portrait"&&(N.sceneAge<10||iu.flying())||N.chapter==="snapshot"&&(N.camera.prep<3||N.camera.step!=="idle"&&N.camera.t<or)||N.chapter==="wish"&&(N.elapsed-(N.promiseWave??-10)<1.75||N.elapsed-(N.featherAt??-10)<1.02)||N.chapter==="cake"&&(["assembling","blowing","dragging","cutting"].includes(N.phase)||_r||vt||N.phase==="served"&&N.shareTime<Vi)||N.chapter==="balloons"&&Xh.busy();if(N.frameInterval=ct?100:e&&!N.limited?15.8:N.limited&&!e?41:32,!ic&&scrollY===ip&&n-nc<N.frameInterval)return;let t=scrollY-ip,i=Math.min(.125,Math.max(0,(n-nc)/1e3));nc=n,ip=scrollY;let s=ic||t;s&&(bp(),ic=!1),xn?N.crossing=null:Ss&&s&&Dx.measure(),N.elapsed+=i,t&&cr(N),fw(i),Xh.frame(i),t&&!ct&&Sn.style.setProperty("--wind",String(Math.sin(scrollY/Math.max(1,innerHeight)*1.71)));let r=N.chapter==="lock"?G((Si-.8)/1.12)*(1-G(N.opening/1.4)):0;if(N.charmScale=ct?r:N.charmScale+(r-N.charmScale)*Math.min(1,i*5.5),Ss||hw(i),xn)try{Zx(i)}catch{ko()}if(N.steps+=t*.035,N.walk+=(Math.sign(t)*kh(Math.abs(t)*.18)-N.walk)*Math.min(1,i*13),N.chapter==="cake"){let o=It.getBoundingClientRect(),a=N.phase==="assembling"&&(o.top>=innerHeight*.52||o.top+o.height*.17<0);a||xw(i);let c=N.phase==="assembling"&&!ct;ja(c&&N.age>=3.18),Qa(c&&!a?N.age-$n[0]+ir:-1),mp(N),N.lastDepth=N.phase==="dragging"?N.cutTime:0,(N.phase==="lit"||N.phase==="blowing"||N.phase==="ready")&&(Cp(N,i),cc.hidden||(zx.value=N.air.level,cc.style.setProperty("--air",N.air.level.toFixed(3))),kx(N)),It.classList.contains("live")||gw(N)}if(N.albumUnlocked&&(N.chapter==="finale"||N.crossing?.index===gr.length-2)&&(!wt&&!ct&&!(Jt.contains(document.activeElement)&&document.activeElement?.matches(":focus-visible"))&&(np+=((uc?.27:1)-np)*(1-Math.exp(-i*7)),_p+=i*(vr+np*Math.PI/20),vr*=Math.exp(-i*3.8)),vp()),!(xn&&!N.goodbye&&!N.overPool&&N.wishTime<4.96-.19)){if(Dx.draw(!!t),bw(Math.min(.095,(n-Nx)/1e3)),Nx=n,Ss||su.paint(ct?0:N.elapsed,N.opening),ac)try{ac(ct?0:N.elapsed,n)}catch{ie("#scene").hidden=!0,ac=null,Ki(".live,.printed").forEach(o=>o.classList.remove("live","printed"))}Xh.glow()}}requestAnimationFrame(Jx);for(let n=0;n<38;n++){let e=Kt("i","shine"),t=n*2.4,i=.177+.18*(n*23%38/38);e.style.setProperty("--left",50+Math.sin(t)*i*100+"%"),e.style.setProperty("--top",50+Math.cos(t)*i*90+"%"),e.style.setProperty("--size",3+n%8+"px"),e.style.setProperty("--delay",-n*.44+"s"),oc.append(e)}function Mw(){let n=oc,e=n.offsetWidth/Math.max(n.offsetHeight,1);for(let t=0;t<96;t++){let i=2*Math.PI*t/96,s=16*Math.sin(i)**3,r=-13*Math.cos(i)+5*Math.cos(2*i)+2*Math.cos(3*i)+Math.cos(4*i),o=Kt("i","heart-dust");o.style.left=50+s*.95+"%",o.style.top=50+(r-2)*.95*e+"%",n.append(o);let a=90+Math.random()*210,c=Math.round(a*Math.cos(i)),l=Math.round(a*Math.sin(i));br(o,[{translate:c+"px "+l+"px",opacity:0,scale:".4"},{opacity:1,offset:.32},{translate:"0px 0px",offset:.61,scale:"1.3"},{opacity:1,offset:.78},{translate:"0px 0px",opacity:0,scale:"0"}],1820+Math.random()*380,"cubic-bezier(.25,.52,.45,1)").onfinish=()=>o.remove()}}
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
