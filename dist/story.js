var my=Object.defineProperty;var gy=(n,e)=>{for(var t in e)my(n,t,{get:e[t],enumerable:!0})};var yu={idle:3,walk:18,sad:5,jump:5,dive:6,clap:8,wave:6,listen:4,carry:4,whisper:7,secret:5,hug:8,shoot:7,cheeks:5,star:6,shy:6,ears:7,sway:8,kiss:6,gaze:5,together:16,rescue:17,sit:6,yawn:9,stretch:8,rosy:7,tidy:10,nestle:6,watch:7,proud:7,blink:3,help:13,haul:14,peek:9,turn:9,offer:10,scoop:9,direct:10,study:9,lookPrint:4,catch:12},_u=12,W=n=>(n=Math.max(0,Math.min(1,n)),n*n*(3-2*n));var{sin:Ir,cos:Ip,PI:Pr,min:xy,max:Pp}=Math,Mc=2.46;function yy(n,e){let t=(a,c)=>W((n-a)/c),i=t(.035,.61),s=t(.48,.63),r=t(.95,.5),o=t(1.37,.34);return{fold:i,insert:s,close:r,seal:e?0:o+.16*Ir(Pr*o),lift:t(1.67,.79),dissolve:e?t(1.04,.82):0,heart:e?t(1.41,.56):0}}function Lp(n,e){let t=A=>document.getElementById(A),i=t("secret"),s=t("paper"),r=s.querySelector("textarea"),o=i.querySelector(".env"),a=t("plant"),c=t("promiseFlower"),l=t("wishDust"),h=[],u,f=-1,d=-1,g=(A,C,S)=>A.style.setProperty("--"+C,String(S));r.addEventListener("input",()=>{if(!(n.reduced||n.chapter!=="wish"||n.goodbye)){n.featherAt=n.elapsed;for(let A=0;A<5&&h.length<65;A++)h.push({at:n.elapsed+A*.032,seed:Math.random()*2*Pr})}});let x=()=>{r.value=""};window.addEventListener("pagehide",x),window.addEventListener("pageshow",A=>{A.persisted&&x()});let m=c.querySelector("span");for(let A=0;A<15;A++){let C=document.createElement("i");C.style.setProperty("--turn",A*137.51+"deg"),C.style.setProperty("--petal",1-A*.037),m.append(C)}a.append(c),a.onclick=()=>{n.goodbye||(f<0&&(f=n.elapsed,a.setAttribute("aria-pressed","true"),a.querySelector(".grow-label").textContent="Your promise will bloom among the stars",c.hidden=!1),n.promiseWave=n.elapsed,n.pulse?.(10),e.fx("chime",1.15))};function p(A){if(f<0)return;let C=A?t("embrace"):a;c.parentElement!==C&&C.append(c)}function y(A,C){if(n.reduced)return;let S=C&&A>1&&A<2.32;if(!h.length&&!S){l.hidden||(l.hidden=!0);return}if(u??=l.getContext("2d"),!u){h.length=0;return}l.hidden=!1;let w=t("wish").getBoundingClientRect(),I=w.width,L=w.height;if(I<=0||L<=0)return;let D=xy(devicePixelRatio||1,n.limited?1:1.65,Math.sqrt(22e5/(I*L)));(l.width!==Math.round(I*D)||l.height!==Math.round(L*D))&&(l.width=Math.round(I*D),l.height=Math.round(L*D)),u.setTransform(D,0,0,D,-w.left*D,-w.top*D),u.clearRect(w.left,w.top,I,L);let B=s.getBoundingClientRect(),z=o.getBoundingClientRect(),P=z.left+z.width*.5,V=z.top+z.height*.44,U=(X,Z,fe,me)=>{u.globalAlpha=fe,u.fillStyle="#ffc553",u.shadowColor="#ff9535",u.shadowBlur=6*D,u.beginPath(),u.arc(X,Z,me,0,2*Pr),u.fill(),u.shadowBlur=0,u.fillStyle="#fff9df",u.fillRect(X-.4,Z-me*1.92,.8,me*3.84),u.fillRect(X-me*1.92,Z-.4,me*3.84,.8)};for(let X=h.length-1;X>=0;X--){let{at:Z,seed:fe}=h[X],me=(n.elapsed-Z)/.86;if(me>=1){h.splice(X,1);continue}if(me<0)continue;let we=Ir(me*Pr),De=1-W(me);U(P+B.width*.38*De*Ir(fe)+we*26*Ip(fe+me*4),V+De*(B.top+B.height*.44-V)-we*27,we,1+we)}if(S)for(let X=0;X<60;X++){let Z=(A-1-.42*(X%10)/10)/.91;if(Z<=0||Z>=1)continue;let fe=X*2.4;U(P+Ip(fe)*z.width*(.29+Z*.76),V+Ir(fe)*z.width*(.18+Z*.64)-Z*26,Ir(Z*Pr),1+X%3*.44)}}function v(A,C){let S=yy(A,C),w=s.getBoundingClientRect(),I=i.getBoundingClientRect(),L=I.width*.226/Pp(1,w.width);g(s,"fold",S.fold),g(s,"shrink",1+(L-1)*S.insert),g(s,"travel",(I.top+I.width*.39-w.top-w.height*.5)*S.insert+"px"),g(s,"fade",W((S.insert-.81)/.19)),g(i,"shut",S.close),g(i,"seal",S.seal),g(i,"rise",-I.width*.205*S.lift+"px"),g(i,"melt",S.dissolve),g(i,"love",S.heart)}function _(){h.length=0,l.hidden=!0,t("wish").removeAttribute("data-ending"),v(0,!1),d=-1}function b(A){x(),!n.reduced&&i.getBoundingClientRect().top<-8&&i.scrollIntoView({block:"center",behavior:"instant"}),t("wish").dataset.ending=A?"heart":"stars",e.fx("chime",A?.94:1.16)}function M(){if(f>=0&&(n.promiseOpen!==1||n.elapsed-n.promiseWave<1.55)){let C=n.reduced?4:n.elapsed-f,S=n.reduced?0:Ir(Pr*W((n.elapsed-n.promiseWave)/1.34));n.promiseOpen=W((C-.48)/1.13),g(c,"stem",W(C/.84)),g(c,"bloom",n.promiseOpen),g(c,"sway",-7*S+"deg")}if(n.chapter!=="wish"&&!n.goodbye){l.hidden||(l.hidden=!0),h.length=0;return}let A=n.goodbye?Pp(0,Mc-n.goodbye):0;n.goodbye&&A!==d&&(v(A,n.keepWish),d<1.49&&A>=1.49&&(e.fx("sparkle"),n.pulse?.(9)),d=A),y(A,n.keepWish)}return{place:p,frame:M,begin:b,reset:_}}var{abs:Lr,min:Sc,max:Ls,sin:ji,exp:Dp}=Math,_y=n=>Sc(1,Ls(0,n));function wc(){return{level:0,mic:0,swipe:0,dir:1,x:.5}}function Up(n,e,t){let i=e.x-n.x,s=e.y-n.y,r=Lr(i)/t,o=n.v+s/t,a=n.u+i/t;if(o<.044||o>.27||Lr(s)>Ls(17,Lr(i)*.64))return{cancel:!0};let c=Ls(0,Sc(.672,Ls(n.u,a))-Ls(.328,Sc(n.u,a)));return{dir:i<0?-1:1,x:a,level:_y(c/.16),done:c>=.102&&r>=.153&&Lr(i)>Lr(s)*1.5}}function Fp(n,e){let t=n.air,i=Ls(t.mic,t.swipe);t.level+=(i-t.level)*(1-Dp(-e*(i>t.level?21:8))),t.swipe*=Dp(-e*3.7)}function vu(n,e){let t=n.age,i=n.air||{},s=i.dir||1,r=n.phase==="blowing",o=r?n.blowTime-(s===1?e:3-e)*.067:-1,a=r?W((o-.038)/.254):0,c=(i.level||0)*(1-.37*Sc(1,Lr(.375+e*.083-(i.x??.5))*4)),l=n.reduced?0:Ls(c,r?W((o+.073)/.182):0),h=ji(t*19+e*1.4)*.059+ji(t*31-e*1.27)*.031,u=s*(51+10*a)*l+l*ji(t*34+e)*5;return{offset:o,fade:a,push:l,lean:u,scaleX:(1-.43*a)*(1-.18*l),scaleY:(1-.98*a)*(1-l*(.32-h)),strength:(1-a)*(1-.36*l)}}var Np="http://www.w3.org/2000/svg";function Op(n,e,t){let i=document.createElementNS(Np,"svg");i.setAttribute("viewBox","0 0 100 100"),i.setAttribute("class","wisps"),i.setAttribute("aria-hidden","true");let s=e.map(()=>[0,1].map(r=>{let o=document.createElementNS(Np,"path");return o.setAttribute("stroke-width",r?".29":".57"),i.append(o),o}));return n.append(i),r=>{for(let[o,a]of e.entries()){let c=vu(r,o),l=c.offset;if(c.fade===1&&a.classList.remove("ignited"),!r.reduced&&c.offset<.34&&(r.phase==="blowing"||r.phase==="lit")&&(a.style.setProperty("--lean",c.lean.toFixed(2)+"deg"),a.style.setProperty("--bend",c.scaleY.toFixed(3)),a.style.setProperty("--thin",c.scaleX.toFixed(3)),a.style.setProperty("--heat",(1-c.fade).toFixed(3))),r.phase==="assembling"||r.phase==="ready")for(let h of["--lean","--bend","--thin","--heat"])a.style.removeProperty(h);for(let[h,u]of s[o].entries()){let f=(l-.206-h*.071)/1.02;if(r.reduced||f<0||f>1){u.style.opacity=0;continue}let[d,g]=t[o],x=r.air.dir,m=4.5*f+f*f*4,p=x*(1.9*f+.26*h),y=f*5.1+o*1.31+h,v=d+p,_=g-m,b=2+11*W(f);u.setAttribute("d",`M${v} ${_} c${x*2.4+ji(y)} ${-b*.39} ${-x*2.3+ji(y)*1.4} ${-b*.48} ${ji(y)*1.86} ${-b*.68} s${x*3.1+ji(y*1.61)} ${-b*.24} ${ji(y+1)*1.5} ${-b*.36}`),u.style.opacity=(h?.33:.58)*W(f/.15)*(1-W((f-.16)/.84))}}}}var vm=0,nf=1,bm=2;var sf=1,Mm=2,mi=3,Kn=0,tn=1,Mn=2,Bi=0,zs=1,rf=2,of=3,af=4,Sm=5,os=100,wm=101,Tm=102,Am=103,Em=104,Rm=200,Cm=201,Im=202,Pm=203,Jc=204,$c=205,Lm=206,Dm=207,Nm=208,Um=209,Fm=210,Om=211,Bm=212,km=213,zm=214,xl=0,yl=1,_l=2,Vs=3,vl=4,bl=5,Ml=6,Sl=7,wl=0,Vm=1,Hm=2,ki=0,Gm=1,Wm=2,Xm=3,qm=4,Ym=5,Zm=6,Km=7,Zu="attached",Jm="detached",cf=300,js=301,Qs=302,Tl=303,Al=304,Na=306,as=1e3,oi=1001,Zr=1002,$t=1003,El=1004;var er=1005;var jt=1006,co=1007;var Jn=1008;var $n=1009,lf=1010,hf=1011,lo=1012,Rl=1013,hs=1014,Bn=1015,ho=1016,Cl=1017,Il=1018,uo=1020,uf=35902,ff=35899,df=1021,pf=1022,Ln=1023,Kr=1026,fo=1027,Pl=1028,Ll=1029,mf=1030,Dl=1031;var Nl=1033,Ua=33776,Fa=33777,Oa=33778,Ba=33779,Ul=35840,Fl=35841,Ol=35842,Bl=35843,kl=36196,zl=37492,Vl=37496,Hl=37808,Gl=37809,Wl=37810,Xl=37811,ql=37812,Yl=37813,Zl=37814,Kl=37815,Jl=37816,$l=37817,jl=37818,Ql=37819,eh=37820,th=37821,nh=36492,ih=36494,sh=36495,rh=36283,oh=36284,ah=36285,ch=36286,$m=2200,jm=2201,Qm=2202,Hs=2300,Gs=2301,Kc=2302,Bs=2400,ks=2401,aa=2402,lh=2500,eg=2501,gf=0,ka=1,po=2,tg=3200,ng=3201;var hh=0,ig=1,zi="",It="srgb",Qt="srgb-linear",ca="linear",pt="srgb";var Os=7680;var Ku=519,sg=512,rg=513,og=514,xf=515,ag=516,cg=517,lg=518,hg=519,jc=35044,yf=35048;var _f="300 es",Yn=2e3,la=2001;var ci=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},on=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Bp=1234567,ra=Math.PI/180,Ws=180/Math.PI;function Zn(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(on[n&255]+on[n>>8&255]+on[n>>16&255]+on[n>>24&255]+"-"+on[e&255]+on[e>>8&255]+"-"+on[e>>16&15|64]+on[e>>24&255]+"-"+on[t&63|128]+on[t>>8&255]+"-"+on[t>>16&255]+on[t>>24&255]+on[i&255]+on[i>>8&255]+on[i>>16&255]+on[i>>24&255]).toLowerCase()}function tt(n,e,t){return Math.max(e,Math.min(t,n))}function vf(n,e){return(n%e+e)%e}function vy(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function by(n,e,t){return n!==e?(t-n)/(e-n):0}function oa(n,e,t){return(1-t)*n+t*e}function My(n,e,t,i){return oa(n,e,1-Math.exp(-t*i))}function Sy(n,e=1){return e-Math.abs(vf(n,e*2)-e)}function wy(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Ty(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Ay(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Ey(n,e){return n+Math.random()*(e-n)}function Ry(n){return n*(.5-Math.random())}function Cy(n){n!==void 0&&(Bp=n);let e=Bp+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Iy(n){return n*ra}function Py(n){return n*Ws}function Ly(n){return(n&n-1)===0&&n!==0}function Dy(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Ny(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Uy(n,e,t,i,s){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+i)/2),h=o((e+i)/2),u=r((e-i)/2),f=o((e-i)/2),d=r((i-e)/2),g=o((i-e)/2);switch(s){case"XYX":n.set(a*h,c*u,c*f,a*l);break;case"YZY":n.set(c*f,a*h,c*u,a*l);break;case"ZXZ":n.set(c*u,c*f,a*h,a*l);break;case"XZX":n.set(a*h,c*g,c*d,a*l);break;case"YXY":n.set(c*d,a*h,c*g,a*l);break;case"ZYZ":n.set(c*g,c*d,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function qn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function dt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var bf={DEG2RAD:ra,RAD2DEG:Ws,generateUUID:Zn,clamp:tt,euclideanModulo:vf,mapLinear:vy,inverseLerp:by,lerp:oa,damp:My,pingpong:Sy,smoothstep:wy,smootherstep:Ty,randInt:Ay,randFloat:Ey,randFloatSpread:Ry,seededRandom:Cy,degToRad:Iy,radToDeg:Py,isPowerOfTwo:Ly,ceilPowerOfTwo:Dy,floorPowerOfTwo:Ny,setQuaternionFromProperEuler:Uy,normalize:dt,denormalize:qn},Ze=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(tt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(tt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ut=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let c=i[s+0],l=i[s+1],h=i[s+2],u=i[s+3],f=r[o+0],d=r[o+1],g=r[o+2],x=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=g,e[t+3]=x;return}if(u!==x||c!==f||l!==d||h!==g){let m=1-a,p=c*f+l*d+h*g+u*x,y=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){let b=Math.sqrt(v),M=Math.atan2(b,p*y);m=Math.sin(m*M)/b,a=Math.sin(a*M)/b}let _=a*y;if(c=c*m+f*_,l=l*m+d*_,h=h*m+g*_,u=u*m+x*_,m===1-a){let b=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=b,l*=b,h*=b,u*=b}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],c=i[s+1],l=i[s+2],h=i[s+3],u=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return e[t]=a*g+h*u+c*d-l*f,e[t+1]=c*g+h*f+l*u-a*d,e[t+2]=l*g+h*d+a*f-c*u,e[t+3]=h*g-a*u-c*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(i/2),h=a(s/2),u=a(r/2),f=c(i/2),d=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"YZX":this._x=f*h*u+l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u-f*d*g;break;case"XZY":this._x=f*h*u-l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],u=t[10],f=i+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(i>a&&i>u){let d=2*Math.sqrt(1+i-a-u);this._w=(h-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>u){let d=2*Math.sqrt(1+a-i-u);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+u-i-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(tt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=i*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-i*l,this._z=r*h+o*l+i*c-s*a,this._w=o*h-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+i*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*i+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-t)*h)/l,f=Math.sin(t*h)/l;return this._w=o*u+this._w*f,this._x=i*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},G=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(kp.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(kp.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*i),h=2*(a*t-r*s),u=2*(r*i-o*t);return this.x=t+c*l+o*u-a*h,this.y=i+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this.z=tt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this.z=tt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(tt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return bu.copy(this).projectOnVector(e),this.sub(bu)}reflect(e){return this.sub(bu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(tt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},bu=new G,kp=new Ut,Ke=class n{constructor(e,t,i,s,r,o,a,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,c,l)}set(e,t,i,s,r,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=i,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],h=i[4],u=i[7],f=i[2],d=i[5],g=i[8],x=s[0],m=s[3],p=s[6],y=s[1],v=s[4],_=s[7],b=s[2],M=s[5],A=s[8];return r[0]=o*x+a*y+c*b,r[3]=o*m+a*v+c*M,r[6]=o*p+a*_+c*A,r[1]=l*x+h*y+u*b,r[4]=l*m+h*v+u*M,r[7]=l*p+h*_+u*A,r[2]=f*x+d*y+g*b,r[5]=f*m+d*v+g*M,r[8]=f*p+d*_+g*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-i*r*h+i*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=h*o-a*l,f=a*c-h*r,d=l*r-o*c,g=t*u+i*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=u*x,e[1]=(s*l-h*i)*x,e[2]=(a*i-s*o)*x,e[3]=f*x,e[4]=(h*t-s*c)*x,e[5]=(s*r-a*t)*x,e[6]=d*x,e[7]=(i*c-l*t)*x,e[8]=(o*t-i*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Mu.makeScale(e,t)),this}rotate(e){return this.premultiply(Mu.makeRotation(-e)),this}translate(e,t){return this.premultiply(Mu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Mu=new Ke;function Mf(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Jr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function ug(){let n=Jr("canvas");return n.style.display="block",n}var zp={};function $r(n){n in zp||(zp[n]=!0,console.warn(n))}function fg(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var Vp=new Ke().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Hp=new Ke().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Fy(){let n={enabled:!0,workingColorSpace:Qt,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===pt&&(s.r=Ii(s.r),s.g=Ii(s.g),s.b=Ii(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===pt&&(s.r=Yr(s.r),s.g=Yr(s.g),s.b=Yr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===zi?ca:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return $r("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return $r("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Qt]:{primaries:e,whitePoint:i,transfer:ca,toXYZ:Vp,fromXYZ:Hp,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:It},outputColorSpaceConfig:{drawingBufferColorSpace:It}},[It]:{primaries:e,whitePoint:i,transfer:pt,toXYZ:Vp,fromXYZ:Hp,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:It}}}),n}var st=Fy();function Ii(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Yr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Dr,Qc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Dr===void 0&&(Dr=Jr("canvas")),Dr.width=e.width,Dr.height=e.height;let s=Dr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Dr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Jr("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ii(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Ii(t[i]/255)*255):t[i]=Ii(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Oy=0,jr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Oy++}),this.uuid=Zn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Su(s[o].image)):r.push(Su(s[o]))}else r=Su(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Su(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Qc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var By=0,wu=new G,Vt=class n extends ci{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=oi,s=oi,r=jt,o=Jn,a=Ln,c=$n,l=n.DEFAULT_ANISOTROPY,h=zi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:By++}),this.uuid=Zn(),this.name="",this.source=new jr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Ze(0,0),this.repeat=new Ze(1,1),this.center=new Ze(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ke,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(wu).x}get height(){return this.source.getSize(wu).y}get depth(){return this.source.getSize(wu).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==cf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case as:e.x=e.x-Math.floor(e.x);break;case oi:e.x=e.x<0?0:1;break;case Zr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case as:e.y=e.y-Math.floor(e.y);break;case oi:e.y=e.y<0?0:1;break;case Zr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Vt.DEFAULT_IMAGE=null;Vt.DEFAULT_MAPPING=cf;Vt.DEFAULT_ANISOTROPY=1;var ft=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,c=e.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],g=c[9],x=c[2],m=c[6],p=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(l+1)/2,_=(d+1)/2,b=(p+1)/2,M=(h+f)/4,A=(u+x)/4,C=(g+m)/4;return v>_&&v>b?v<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(v),s=M/i,r=A/i):_>b?_<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),i=M/s,r=C/s):b<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),i=A/r,s=C/r),this.set(i,s,r,t),this}let y=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(u-x)/y,this.z=(f-h)/y,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this.z=tt(this.z,e.z,t.z),this.w=tt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this.z=tt(this.z,e,t),this.w=tt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(tt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},el=class extends ci{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:jt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new ft(0,0,e,t),this.scissorTest=!1,this.viewport=new ft(0,0,e,t);let s={width:e,height:t,depth:i.depth},r=new Vt(s);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:jt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new jr(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},li=class extends el{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},ha=class extends Vt{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=$t,this.minFilter=$t,this.wrapR=oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var tl=class extends Vt{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=$t,this.minFilter=$t,this.wrapR=oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Cn=class{constructor(e=new G(1/0,1/0,1/0),t=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Gn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Gn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Gn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Gn):Gn.fromBufferAttribute(r,o),Gn.applyMatrix4(e.matrixWorld),this.expandByPoint(Gn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Tc.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Tc.copy(i.boundingBox)),Tc.applyMatrix4(e.matrixWorld),this.union(Tc)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Gn),Gn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter($o),Ac.subVectors(this.max,$o),Nr.subVectors(e.a,$o),Ur.subVectors(e.b,$o),Fr.subVectors(e.c,$o),Qi.subVectors(Ur,Nr),es.subVectors(Fr,Ur),Ds.subVectors(Nr,Fr);let t=[0,-Qi.z,Qi.y,0,-es.z,es.y,0,-Ds.z,Ds.y,Qi.z,0,-Qi.x,es.z,0,-es.x,Ds.z,0,-Ds.x,-Qi.y,Qi.x,0,-es.y,es.x,0,-Ds.y,Ds.x,0];return!Tu(t,Nr,Ur,Fr,Ac)||(t=[1,0,0,0,1,0,0,0,1],!Tu(t,Nr,Ur,Fr,Ac))?!1:(Ec.crossVectors(Qi,es),t=[Ec.x,Ec.y,Ec.z],Tu(t,Nr,Ur,Fr,Ac))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Gn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Gn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(wi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),wi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),wi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),wi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),wi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),wi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),wi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),wi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(wi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},wi=[new G,new G,new G,new G,new G,new G,new G,new G],Gn=new G,Tc=new Cn,Nr=new G,Ur=new G,Fr=new G,Qi=new G,es=new G,Ds=new G,$o=new G,Ac=new G,Ec=new G,Ns=new G;function Tu(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Ns.fromArray(n,r);let a=s.x*Math.abs(Ns.x)+s.y*Math.abs(Ns.y)+s.z*Math.abs(Ns.z),c=e.dot(Ns),l=t.dot(Ns),h=i.dot(Ns);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var ky=new Cn,jo=new G,Au=new G,_n=class{constructor(e=new G,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):ky.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;jo.subVectors(e,this.center);let t=jo.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(jo,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Au.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(jo.copy(e.center).add(Au)),this.expandByPoint(jo.copy(e.center).sub(Au))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ti=new G,Eu=new G,Rc=new G,ts=new G,Ru=new G,Cc=new G,Cu=new G,Xs=class{constructor(e=new G,t=new G(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ti)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ti.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ti.copy(this.origin).addScaledVector(this.direction,t),Ti.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Eu.copy(e).add(t).multiplyScalar(.5),Rc.copy(t).sub(e).normalize(),ts.copy(this.origin).sub(Eu);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Rc),a=ts.dot(this.direction),c=-ts.dot(Rc),l=ts.lengthSq(),h=Math.abs(1-o*o),u,f,d,g;if(h>0)if(u=o*c-a,f=o*a-c,g=r*h,u>=0)if(f>=-g)if(f<=g){let x=1/h;u*=x,f*=x,d=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=g?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Eu).addScaledVector(Rc,f),d}intersectSphere(e,t){Ti.subVectors(e.center,this.origin);let i=Ti.dot(this.direction),s=Ti.dot(Ti)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(i=(e.min.x-f.x)*l,s=(e.max.x-f.x)*l):(i=(e.max.x-f.x)*l,s=(e.min.x-f.x)*l),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-f.z)*u,c=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,c=(e.min.z-f.z)*u),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Ti)!==null}intersectTriangle(e,t,i,s,r){Ru.subVectors(t,e),Cc.subVectors(i,e),Cu.crossVectors(Ru,Cc);let o=this.direction.dot(Cu),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ts.subVectors(this.origin,e);let c=a*this.direction.dot(Cc.crossVectors(ts,Cc));if(c<0)return null;let l=a*this.direction.dot(Ru.cross(ts));if(l<0||c+l>o)return null;let h=-a*ts.dot(Cu);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Je=class n{constructor(e,t,i,s,r,o,a,c,l,h,u,f,d,g,x,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,c,l,h,u,f,d,g,x,m)}set(e,t,i,s,r,o,a,c,l,h,u,f,d,g,x,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/Or.setFromMatrixColumn(e,0).length(),r=1/Or.setFromMatrixColumn(e,1).length(),o=1/Or.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=o*h,d=o*u,g=a*h,x=a*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=d+g*l,t[5]=f-x*l,t[9]=-a*c,t[2]=x-f*l,t[6]=g+d*l,t[10]=o*c}else if(e.order==="YXZ"){let f=c*h,d=c*u,g=l*h,x=l*u;t[0]=f+x*a,t[4]=g*a-d,t[8]=o*l,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=d*a-g,t[6]=x+f*a,t[10]=o*c}else if(e.order==="ZXY"){let f=c*h,d=c*u,g=l*h,x=l*u;t[0]=f-x*a,t[4]=-o*u,t[8]=g+d*a,t[1]=d+g*a,t[5]=o*h,t[9]=x-f*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let f=o*h,d=o*u,g=a*h,x=a*u;t[0]=c*h,t[4]=g*l-d,t[8]=f*l+x,t[1]=c*u,t[5]=x*l+f,t[9]=d*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let f=o*c,d=o*l,g=a*c,x=a*l;t[0]=c*h,t[4]=x-f*u,t[8]=g*u+d,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=d*u+g,t[10]=f-x*u}else if(e.order==="XZY"){let f=o*c,d=o*l,g=a*c,x=a*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=f*u+x,t[5]=o*h,t[9]=d*u-g,t[2]=g*u-d,t[6]=a*h,t[10]=x*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(zy,e,Vy)}lookAt(e,t,i){let s=this.elements;return En.subVectors(e,t),En.lengthSq()===0&&(En.z=1),En.normalize(),ns.crossVectors(i,En),ns.lengthSq()===0&&(Math.abs(i.z)===1?En.x+=1e-4:En.z+=1e-4,En.normalize(),ns.crossVectors(i,En)),ns.normalize(),Ic.crossVectors(En,ns),s[0]=ns.x,s[4]=Ic.x,s[8]=En.x,s[1]=ns.y,s[5]=Ic.y,s[9]=En.y,s[2]=ns.z,s[6]=Ic.z,s[10]=En.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],h=i[1],u=i[5],f=i[9],d=i[13],g=i[2],x=i[6],m=i[10],p=i[14],y=i[3],v=i[7],_=i[11],b=i[15],M=s[0],A=s[4],C=s[8],S=s[12],w=s[1],I=s[5],L=s[9],D=s[13],B=s[2],z=s[6],P=s[10],V=s[14],U=s[3],X=s[7],Z=s[11],fe=s[15];return r[0]=o*M+a*w+c*B+l*U,r[4]=o*A+a*I+c*z+l*X,r[8]=o*C+a*L+c*P+l*Z,r[12]=o*S+a*D+c*V+l*fe,r[1]=h*M+u*w+f*B+d*U,r[5]=h*A+u*I+f*z+d*X,r[9]=h*C+u*L+f*P+d*Z,r[13]=h*S+u*D+f*V+d*fe,r[2]=g*M+x*w+m*B+p*U,r[6]=g*A+x*I+m*z+p*X,r[10]=g*C+x*L+m*P+p*Z,r[14]=g*S+x*D+m*V+p*fe,r[3]=y*M+v*w+_*B+b*U,r[7]=y*A+v*I+_*z+b*X,r[11]=y*C+v*L+_*P+b*Z,r[15]=y*S+v*D+_*V+b*fe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],u=e[6],f=e[10],d=e[14],g=e[3],x=e[7],m=e[11],p=e[15];return g*(+r*c*u-s*l*u-r*a*f+i*l*f+s*a*d-i*c*d)+x*(+t*c*d-t*l*f+r*o*f-s*o*d+s*l*h-r*c*h)+m*(+t*l*u-t*a*d-r*o*u+i*o*d+r*a*h-i*l*h)+p*(-s*a*h-t*c*u+t*a*f+s*o*u-i*o*f+i*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=e[9],f=e[10],d=e[11],g=e[12],x=e[13],m=e[14],p=e[15],y=u*m*l-x*f*l+x*c*d-a*m*d-u*c*p+a*f*p,v=g*f*l-h*m*l-g*c*d+o*m*d+h*c*p-o*f*p,_=h*x*l-g*u*l+g*a*d-o*x*d-h*a*p+o*u*p,b=g*u*c-h*x*c-g*a*f+o*x*f+h*a*m-o*u*m,M=t*y+i*v+s*_+r*b;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/M;return e[0]=y*A,e[1]=(x*f*r-u*m*r-x*s*d+i*m*d+u*s*p-i*f*p)*A,e[2]=(a*m*r-x*c*r+x*s*l-i*m*l-a*s*p+i*c*p)*A,e[3]=(u*c*r-a*f*r-u*s*l+i*f*l+a*s*d-i*c*d)*A,e[4]=v*A,e[5]=(h*m*r-g*f*r+g*s*d-t*m*d-h*s*p+t*f*p)*A,e[6]=(g*c*r-o*m*r-g*s*l+t*m*l+o*s*p-t*c*p)*A,e[7]=(o*f*r-h*c*r+h*s*l-t*f*l-o*s*d+t*c*d)*A,e[8]=_*A,e[9]=(g*u*r-h*x*r-g*i*d+t*x*d+h*i*p-t*u*p)*A,e[10]=(o*x*r-g*a*r+g*i*l-t*x*l-o*i*p+t*a*p)*A,e[11]=(h*a*r-o*u*r-h*i*l+t*u*l+o*i*d-t*a*d)*A,e[12]=b*A,e[13]=(h*x*s-g*u*s+g*i*f-t*x*f-h*i*m+t*u*m)*A,e[14]=(g*a*s-o*x*s-g*i*c+t*x*c+o*i*m-t*a*m)*A,e[15]=(o*u*s-h*a*s+h*i*c-t*u*c-o*i*f+t*a*f)*A,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,c=e.z,l=r*o,h=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+i,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,h=o+o,u=a+a,f=r*l,d=r*h,g=r*u,x=o*h,m=o*u,p=a*u,y=c*l,v=c*h,_=c*u,b=i.x,M=i.y,A=i.z;return s[0]=(1-(x+p))*b,s[1]=(d+_)*b,s[2]=(g-v)*b,s[3]=0,s[4]=(d-_)*M,s[5]=(1-(f+p))*M,s[6]=(m+y)*M,s[7]=0,s[8]=(g+v)*A,s[9]=(m-y)*A,s[10]=(1-(f+x))*A,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=Or.set(s[0],s[1],s[2]).length(),o=Or.set(s[4],s[5],s[6]).length(),a=Or.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Wn.copy(this);let l=1/r,h=1/o,u=1/a;return Wn.elements[0]*=l,Wn.elements[1]*=l,Wn.elements[2]*=l,Wn.elements[4]*=h,Wn.elements[5]*=h,Wn.elements[6]*=h,Wn.elements[8]*=u,Wn.elements[9]*=u,Wn.elements[10]*=u,t.setFromRotationMatrix(Wn),i.x=r,i.y=o,i.z=a,this}makePerspective(e,t,i,s,r,o,a=Yn,c=!1){let l=this.elements,h=2*r/(t-e),u=2*r/(i-s),f=(t+e)/(t-e),d=(i+s)/(i-s),g,x;if(c)g=r/(o-r),x=o*r/(o-r);else if(a===Yn)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===la)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=Yn,c=!1){let l=this.elements,h=2/(t-e),u=2/(i-s),f=-(t+e)/(t-e),d=-(i+s)/(i-s),g,x;if(c)g=1/(o-r),x=o/(o-r);else if(a===Yn)g=-2/(o-r),x=-(o+r)/(o-r);else if(a===la)g=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Or=new G,Wn=new Je,zy=new G(0,0,0),Vy=new G(1,1,1),ns=new G,Ic=new G,En=new G,Gp=new Je,Wp=new Ut,On=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(tt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-tt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(tt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-tt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(tt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-tt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Gp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Gp,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Wp.setFromEuler(this),this.setFromQuaternion(Wp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};On.DEFAULT_ORDER="XYZ";var ua=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Hy=0,Xp=new G,Br=new Ut,Ai=new Je,Pc=new G,Qo=new G,Gy=new G,Wy=new Ut,qp=new G(1,0,0),Yp=new G(0,1,0),Zp=new G(0,0,1),Kp={type:"added"},Xy={type:"removed"},kr={type:"childadded",child:null},Iu={type:"childremoved",child:null},yt=class n extends ci{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Hy++}),this.uuid=Zn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new G,t=new On,i=new Ut,s=new G(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Je},normalMatrix:{value:new Ke}}),this.matrix=new Je,this.matrixWorld=new Je,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ua,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Br.setFromAxisAngle(e,t),this.quaternion.multiply(Br),this}rotateOnWorldAxis(e,t){return Br.setFromAxisAngle(e,t),this.quaternion.premultiply(Br),this}rotateX(e){return this.rotateOnAxis(qp,e)}rotateY(e){return this.rotateOnAxis(Yp,e)}rotateZ(e){return this.rotateOnAxis(Zp,e)}translateOnAxis(e,t){return Xp.copy(e).applyQuaternion(this.quaternion),this.position.add(Xp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(qp,e)}translateY(e){return this.translateOnAxis(Yp,e)}translateZ(e){return this.translateOnAxis(Zp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ai.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Pc.copy(e):Pc.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Qo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ai.lookAt(Qo,Pc,this.up):Ai.lookAt(Pc,Qo,this.up),this.quaternion.setFromRotationMatrix(Ai),s&&(Ai.extractRotation(s.matrixWorld),Br.setFromRotationMatrix(Ai),this.quaternion.premultiply(Br.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Kp),kr.child=e,this.dispatchEvent(kr),kr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Xy),Iu.child=e,this.dispatchEvent(Iu),Iu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ai.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ai.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ai),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Kp),kr.child=e,this.dispatchEvent(kr),kr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qo,e,Gy),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qo,Wy,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),d=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};yt.DEFAULT_UP=new G(0,1,0);yt.DEFAULT_MATRIX_AUTO_UPDATE=!0;yt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Xn=new G,Ei=new G,Pu=new G,Ri=new G,zr=new G,Vr=new G,Jp=new G,Lu=new G,Du=new G,Nu=new G,Uu=new ft,Fu=new ft,Ou=new ft,rs=class n{constructor(e=new G,t=new G,i=new G){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Xn.subVectors(e,t),s.cross(Xn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Xn.subVectors(s,t),Ei.subVectors(i,t),Pu.subVectors(e,t);let o=Xn.dot(Xn),a=Xn.dot(Ei),c=Xn.dot(Pu),l=Ei.dot(Ei),h=Ei.dot(Pu),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(l*c-a*h)*f,g=(o*h-a*c)*f;return r.set(1-d-g,g,d)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Ri)===null?!1:Ri.x>=0&&Ri.y>=0&&Ri.x+Ri.y<=1}static getInterpolation(e,t,i,s,r,o,a,c){return this.getBarycoord(e,t,i,s,Ri)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ri.x),c.addScaledVector(o,Ri.y),c.addScaledVector(a,Ri.z),c)}static getInterpolatedAttribute(e,t,i,s,r,o){return Uu.setScalar(0),Fu.setScalar(0),Ou.setScalar(0),Uu.fromBufferAttribute(e,t),Fu.fromBufferAttribute(e,i),Ou.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Uu,r.x),o.addScaledVector(Fu,r.y),o.addScaledVector(Ou,r.z),o}static isFrontFacing(e,t,i,s){return Xn.subVectors(i,t),Ei.subVectors(e,t),Xn.cross(Ei).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Xn.subVectors(this.c,this.b),Ei.subVectors(this.a,this.b),Xn.cross(Ei).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;zr.subVectors(s,i),Vr.subVectors(r,i),Lu.subVectors(e,i);let c=zr.dot(Lu),l=Vr.dot(Lu);if(c<=0&&l<=0)return t.copy(i);Du.subVectors(e,s);let h=zr.dot(Du),u=Vr.dot(Du);if(h>=0&&u<=h)return t.copy(s);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(i).addScaledVector(zr,o);Nu.subVectors(e,r);let d=zr.dot(Nu),g=Vr.dot(Nu);if(g>=0&&d<=g)return t.copy(r);let x=d*l-c*g;if(x<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(i).addScaledVector(Vr,a);let m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return Jp.subVectors(r,s),a=(u-h)/(u-h+(d-g)),t.copy(s).addScaledVector(Jp,a);let p=1/(m+x+f);return o=x*p,a=f*p,t.copy(i).addScaledVector(zr,o).addScaledVector(Vr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},dg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},is={h:0,s:0,l:0},Lc={h:0,s:0,l:0};function Bu(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Ue=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=It){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,st.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=st.workingColorSpace){return this.r=e,this.g=t,this.b=i,st.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=st.workingColorSpace){if(e=vf(e,1),t=tt(t,0,1),i=tt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=Bu(o,r,e+1/3),this.g=Bu(o,r,e),this.b=Bu(o,r,e-1/3)}return st.colorSpaceToWorking(this,s),this}setStyle(e,t=It){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=It){let i=dg[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ii(e.r),this.g=Ii(e.g),this.b=Ii(e.b),this}copyLinearToSRGB(e){return this.r=Yr(e.r),this.g=Yr(e.g),this.b=Yr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=It){return st.workingToColorSpace(an.copy(this),e),Math.round(tt(an.r*255,0,255))*65536+Math.round(tt(an.g*255,0,255))*256+Math.round(tt(an.b*255,0,255))}getHexString(e=It){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=st.workingColorSpace){st.workingToColorSpace(an.copy(this),t);let i=an.r,s=an.g,r=an.b,o=Math.max(i,s,r),a=Math.min(i,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case i:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-i)/u+2;break;case r:c=(i-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=st.workingColorSpace){return st.workingToColorSpace(an.copy(this),t),e.r=an.r,e.g=an.g,e.b=an.b,e}getStyle(e=It){st.workingToColorSpace(an.copy(this),e);let t=an.r,i=an.g,s=an.b;return e!==It?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(is),this.setHSL(is.h+e,is.s+t,is.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(is),e.getHSL(Lc);let i=oa(is.h,Lc.h,t),s=oa(is.s,Lc.s,t),r=oa(is.l,Lc.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},an=new Ue;Ue.NAMES=dg;var qy=0,pn=class extends ci{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:qy++}),this.uuid=Zn(),this.name="",this.type="Material",this.blending=zs,this.side=Kn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Jc,this.blendDst=$c,this.blendEquation=os,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ue(0,0,0),this.blendAlpha=0,this.depthFunc=Vs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ku,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Os,this.stencilZFail=Os,this.stencilZPass=Os,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==zs&&(i.blending=this.blending),this.side!==Kn&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Jc&&(i.blendSrc=this.blendSrc),this.blendDst!==$c&&(i.blendDst=this.blendDst),this.blendEquation!==os&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Vs&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ku&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Os&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Os&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Os&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Ft=class extends pn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.combine=wl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Bt=new G,Dc=new Ze,Yy=0,Dt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Yy++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=jc,this.updateRanges=[],this.gpuType=Bn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Dc.fromBufferAttribute(this,t),Dc.applyMatrix3(e),this.setXY(t,Dc.x,Dc.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Bt.fromBufferAttribute(this,t),Bt.applyMatrix3(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Bt.fromBufferAttribute(this,t),Bt.applyMatrix4(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Bt.fromBufferAttribute(this,t),Bt.applyNormalMatrix(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Bt.fromBufferAttribute(this,t),Bt.transformDirection(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=qn(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=dt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=qn(t,this.array)),t}setX(e,t){return this.normalized&&(t=dt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=qn(t,this.array)),t}setY(e,t){return this.normalized&&(t=dt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=qn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=dt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=qn(t,this.array)),t}setW(e,t){return this.normalized&&(t=dt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=dt(t,this.array),i=dt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=dt(t,this.array),i=dt(i,this.array),s=dt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=dt(t,this.array),i=dt(i,this.array),s=dt(s,this.array),r=dt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==jc&&(e.usage=this.usage),e}};var fa=class extends Dt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var da=class extends Dt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Nt=class extends Dt{constructor(e,t,i){super(new Float32Array(e),t,i)}},Zy=0,Fn=new Je,ku=new yt,Hr=new G,Rn=new Cn,ea=new Cn,Yt=new G,Kt=class n extends ci{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Zy++}),this.uuid=Zn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Mf(e)?da:fa)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Ke().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Fn.makeRotationFromQuaternion(e),this.applyMatrix4(Fn),this}rotateX(e){return Fn.makeRotationX(e),this.applyMatrix4(Fn),this}rotateY(e){return Fn.makeRotationY(e),this.applyMatrix4(Fn),this}rotateZ(e){return Fn.makeRotationZ(e),this.applyMatrix4(Fn),this}translate(e,t,i){return Fn.makeTranslation(e,t,i),this.applyMatrix4(Fn),this}scale(e,t,i){return Fn.makeScale(e,t,i),this.applyMatrix4(Fn),this}lookAt(e){return ku.lookAt(e),ku.updateMatrix(),this.applyMatrix4(ku.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Hr).negate(),this.translate(Hr.x,Hr.y,Hr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Nt(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Cn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Rn.setFromBufferAttribute(r),this.morphTargetsRelative?(Yt.addVectors(this.boundingBox.min,Rn.min),this.boundingBox.expandByPoint(Yt),Yt.addVectors(this.boundingBox.max,Rn.max),this.boundingBox.expandByPoint(Yt)):(this.boundingBox.expandByPoint(Rn.min),this.boundingBox.expandByPoint(Rn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new _n);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(e){let i=this.boundingSphere.center;if(Rn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];ea.setFromBufferAttribute(a),this.morphTargetsRelative?(Yt.addVectors(Rn.min,ea.min),Rn.expandByPoint(Yt),Yt.addVectors(Rn.max,ea.max),Rn.expandByPoint(Yt)):(Rn.expandByPoint(ea.min),Rn.expandByPoint(ea.max))}Rn.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)Yt.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Yt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Yt.fromBufferAttribute(a,l),c&&(Hr.fromBufferAttribute(e,l),Yt.add(Hr)),s=Math.max(s,i.distanceToSquared(Yt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Dt(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let C=0;C<i.count;C++)a[C]=new G,c[C]=new G;let l=new G,h=new G,u=new G,f=new Ze,d=new Ze,g=new Ze,x=new G,m=new G;function p(C,S,w){l.fromBufferAttribute(i,C),h.fromBufferAttribute(i,S),u.fromBufferAttribute(i,w),f.fromBufferAttribute(r,C),d.fromBufferAttribute(r,S),g.fromBufferAttribute(r,w),h.sub(l),u.sub(l),d.sub(f),g.sub(f);let I=1/(d.x*g.y-g.x*d.y);isFinite(I)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(I),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(I),a[C].add(x),a[S].add(x),a[w].add(x),c[C].add(m),c[S].add(m),c[w].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let C=0,S=y.length;C<S;++C){let w=y[C],I=w.start,L=w.count;for(let D=I,B=I+L;D<B;D+=3)p(e.getX(D+0),e.getX(D+1),e.getX(D+2))}let v=new G,_=new G,b=new G,M=new G;function A(C){b.fromBufferAttribute(s,C),M.copy(b);let S=a[C];v.copy(S),v.sub(b.multiplyScalar(b.dot(S))).normalize(),_.crossVectors(M,S);let I=_.dot(c[C])<0?-1:1;o.setXYZW(C,v.x,v.y,v.z,I)}for(let C=0,S=y.length;C<S;++C){let w=y[C],I=w.start,L=w.count;for(let D=I,B=I+L;D<B;D+=3)A(e.getX(D+0)),A(e.getX(D+1)),A(e.getX(D+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Dt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let s=new G,r=new G,o=new G,a=new G,c=new G,l=new G,h=new G,u=new G;if(e)for(let f=0,d=e.count;f<d;f+=3){let g=e.getX(f+0),x=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,g),c.fromBufferAttribute(i,x),l.fromBufferAttribute(i,m),a.add(h),c.add(h),l.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(x,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Yt.fromBufferAttribute(e,t),Yt.normalize(),e.setXYZ(t,Yt.x,Yt.y,Yt.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h),d=0,g=0;for(let x=0,m=c.length;x<m;x++){a.isInterleavedBufferAttribute?d=c[x]*a.data.stride+a.offset:d=c[x]*h;for(let p=0;p<h;p++)f[g++]=l[d++]}return new Dt(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,i);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let f=l[h],d=e(f,i);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let d=l[u];h.push(d.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},$p=new Je,Us=new Xs,Nc=new _n,jp=new G,Uc=new G,Fc=new G,Oc=new G,zu=new G,Bc=new G,Qp=new G,kc=new G,je=class extends yt{constructor(e=new Kt,t=new Ft){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Bc.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(zu.fromBufferAttribute(u,e),o?Bc.addScaledVector(zu,h):Bc.addScaledVector(zu.sub(t),h))}t.add(Bc)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Nc.copy(i.boundingSphere),Nc.applyMatrix4(r),Us.copy(e.ray).recast(e.near),!(Nc.containsPoint(Us.origin)===!1&&(Us.intersectSphere(Nc,jp)===null||Us.origin.distanceToSquared(jp)>(e.far-e.near)**2))&&($p.copy(r).invert(),Us.copy(e.ray).applyMatrix4($p),!(i.boundingBox!==null&&Us.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Us)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],p=o[m.materialIndex],y=Math.max(m.start,d.start),v=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let _=y,b=v;_<b;_+=3){let M=a.getX(_),A=a.getX(_+1),C=a.getX(_+2);s=zc(this,p,e,i,l,h,u,M,A,C),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let y=a.getX(m),v=a.getX(m+1),_=a.getX(m+2);s=zc(this,o,e,i,l,h,u,y,v,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],p=o[m.materialIndex],y=Math.max(m.start,d.start),v=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let _=y,b=v;_<b;_+=3){let M=_,A=_+1,C=_+2;s=zc(this,p,e,i,l,h,u,M,A,C),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let y=m,v=m+1,_=m+2;s=zc(this,o,e,i,l,h,u,y,v,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Ky(n,e,t,i,s,r,o,a){let c;if(e.side===tn?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,e.side===Kn,a),c===null)return null;kc.copy(a),kc.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(kc);return l<t.near||l>t.far?null:{distance:l,point:kc.clone(),object:n}}function zc(n,e,t,i,s,r,o,a,c,l){n.getVertexPosition(a,Uc),n.getVertexPosition(c,Fc),n.getVertexPosition(l,Oc);let h=Ky(n,e,t,i,Uc,Fc,Oc,Qp);if(h){let u=new G;rs.getBarycoord(Qp,Uc,Fc,Oc,u),s&&(h.uv=rs.getInterpolatedAttribute(s,a,c,l,u,new Ze)),r&&(h.uv1=rs.getInterpolatedAttribute(r,a,c,l,u,new Ze)),o&&(h.normal=rs.getInterpolatedAttribute(o,a,c,l,u,new G),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new G,materialIndex:0};rs.getNormal(Uc,Fc,Oc,f.normal),h.face=f,h.barycoord=u}return h}var hi=class n extends Kt{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],f=0,d=0;g("z","y","x",-1,-1,i,t,e,o,r,0),g("z","y","x",1,-1,i,t,-e,o,r,1),g("x","z","y",1,1,e,i,t,s,o,2),g("x","z","y",1,-1,e,i,-t,s,o,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new Nt(l,3)),this.setAttribute("normal",new Nt(h,3)),this.setAttribute("uv",new Nt(u,2));function g(x,m,p,y,v,_,b,M,A,C,S){let w=_/A,I=b/C,L=_/2,D=b/2,B=M/2,z=A+1,P=C+1,V=0,U=0,X=new G;for(let Z=0;Z<P;Z++){let fe=Z*I-D;for(let me=0;me<z;me++){let we=me*w-L;X[x]=we*y,X[m]=fe*v,X[p]=B,l.push(X.x,X.y,X.z),X[x]=0,X[m]=0,X[p]=M>0?1:-1,h.push(X.x,X.y,X.z),u.push(me/A),u.push(1-Z/C),V+=1}}for(let Z=0;Z<C;Z++)for(let fe=0;fe<A;fe++){let me=f+fe+z*Z,we=f+fe+z*(Z+1),De=f+(fe+1)+z*(Z+1),Xe=f+(fe+1)+z*Z;c.push(me,we,Xe),c.push(we,De,Xe),U+=6}a.addGroup(d,U,S),d+=U,f+=V}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function tr(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function cn(n){let e={};for(let t=0;t<n.length;t++){let i=tr(n[t]);for(let s in i)e[s]=i[s]}return e}function Jy(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Sf(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:st.workingColorSpace}var pg={clone:tr,merge:cn},$y=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,jy=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,In=class extends pn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=$y,this.fragmentShader=jy,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=tr(e.uniforms),this.uniformsGroups=Jy(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},pa=class extends yt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Je,this.projectionMatrix=new Je,this.projectionMatrixInverse=new Je,this.coordinateSystem=Yn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ss=new G,em=new Ze,tm=new Ze,Zt=class extends pa{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ws*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ra*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ws*2*Math.atan(Math.tan(ra*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){ss.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ss.x,ss.y).multiplyScalar(-e/ss.z),ss.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ss.x,ss.y).multiplyScalar(-e/ss.z)}getViewSize(e,t){return this.getViewBounds(e,em,tm),t.subVectors(tm,em)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ra*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Gr=-90,Wr=1,nl=class extends yt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Zt(Gr,Wr,e,t);s.layers=this.layers,this.add(s);let r=new Zt(Gr,Wr,e,t);r.layers=this.layers,this.add(r);let o=new Zt(Gr,Wr,e,t);o.layers=this.layers,this.add(o);let a=new Zt(Gr,Wr,e,t);a.layers=this.layers,this.add(a);let c=new Zt(Gr,Wr,e,t);c.layers=this.layers,this.add(c);let l=new Zt(Gr,Wr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===Yn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===la)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,o),e.setRenderTarget(i,2,s),e.render(t,a),e.setRenderTarget(i,3,s),e.render(t,c),e.setRenderTarget(i,4,s),e.render(t,l),i.texture.generateMipmaps=x,e.setRenderTarget(i,5,s),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},ma=class extends Vt{constructor(e=[],t=js,i,s,r,o,a,c,l,h){super(e,t,i,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},il=class extends li{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new ma(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new hi(5,5,5),r=new In({name:"CubemapFromEquirect",uniforms:tr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:tn,blending:Bi});r.uniforms.tEquirect.value=t;let o=new je(s,r),a=t.minFilter;return t.minFilter===Jn&&(t.minFilter=jt),new nl(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},At=class extends yt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Qy={type:"move"},Qr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new At,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new At,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new At,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,i),p=this._getHandJoint(l,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;l.inputState.pinching&&f>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Qy)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new At;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}};var qs=class extends yt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new On,this.environmentIntensity=1,this.environmentRotation=new On,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},eo=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=jc,this.updateRanges=[],this.version=0,this.uuid=Zn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Zn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Zn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},dn=new G,to=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)dn.fromBufferAttribute(this,t),dn.applyMatrix4(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)dn.fromBufferAttribute(this,t),dn.applyNormalMatrix(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)dn.fromBufferAttribute(this,t),dn.transformDirection(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=qn(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=dt(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=dt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=dt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=dt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=dt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=qn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=qn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=qn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=qn(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=dt(t,this.array),i=dt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=dt(t,this.array),i=dt(i,this.array),s=dt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=dt(t,this.array),i=dt(i,this.array),s=dt(s,this.array),r=dt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Dt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var nm=new G,im=new ft,sm=new ft,e_=new G,rm=new Je,Vc=new G,Vu=new _n,om=new Je,Hu=new Xs,ga=class extends je{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Zu,this.bindMatrix=new Je,this.bindMatrixInverse=new Je,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Cn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Vc),this.boundingBox.expandByPoint(Vc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new _n),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Vc),this.boundingSphere.expandByPoint(Vc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Vu.copy(this.boundingSphere),Vu.applyMatrix4(s),e.ray.intersectsSphere(Vu)!==!1&&(om.copy(s).invert(),Hu.copy(e.ray).applyMatrix4(om),!(this.boundingBox!==null&&Hu.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Hu)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new ft,t=this.geometry.attributes.skinWeight;for(let i=0,s=t.count;i<s;i++){e.fromBufferAttribute(t,i);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Zu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Jm?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,s=this.geometry;im.fromBufferAttribute(s.attributes.skinIndex,e),sm.fromBufferAttribute(s.attributes.skinWeight,e),nm.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=sm.getComponent(r);if(o!==0){let a=im.getComponent(r);rm.multiplyMatrices(i.bones[a].matrixWorld,i.boneInverses[a]),t.addScaledVector(e_.copy(nm).applyMatrix4(rm),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},no=class extends yt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Ys=class extends Vt{constructor(e=null,t=1,i=1,s,r,o,a,c,l=$t,h=$t,u,f){super(null,o,a,c,l,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},am=new Je,t_=new Je,xa=class n{constructor(e=[],t=[]){this.uuid=Zn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new Je)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new Je;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:t_;am.multiplyMatrices(a,t[r]),am.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new Ys(t,e,e,Ln,Bn);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,s=e.bones.length;i<s;i++){let r=e.bones[i],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new no),this.bones.push(o),this.boneInverses.push(new Je().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=i[s];e.boneInverses.push(a.toArray())}return e}},cs=class extends Dt{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Xr=new Je,cm=new Je,Hc=[],lm=new Cn,n_=new Je,ta=new je,na=new _n,Pi=class extends je{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new cs(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,n_)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Cn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Xr),lm.copy(e.boundingBox).applyMatrix4(Xr),this.boundingBox.union(lm)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new _n),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Xr),na.copy(e.boundingSphere).applyMatrix4(Xr),this.boundingSphere.union(na)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(ta.geometry=this.geometry,ta.material=this.material,ta.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),na.copy(this.boundingSphere),na.applyMatrix4(i),e.ray.intersectsSphere(na)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Xr),cm.multiplyMatrices(i,Xr),ta.matrixWorld=cm,ta.raycast(e,Hc);for(let o=0,a=Hc.length;o<a;o++){let c=Hc[o];c.instanceId=r,c.object=this,t.push(c)}Hc.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new cs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Ys(new Float32Array(s*this.count),s,this.count,Pl,Bn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<i.length;l++)o+=i[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;r[c]=a,r.set(i,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Gu=new G,i_=new G,s_=new Ke,ri=class{constructor(e=new G(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Gu.subVectors(i,t).cross(i_.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Gu),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||s_.getNormalMatrix(e),s=this.coplanarPoint(Gu).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Fs=new _n,r_=new Ze(.5,.5),Gc=new G,io=class{constructor(e=new ri,t=new ri,i=new ri,s=new ri,r=new ri,o=new ri){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Yn,i=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],f=r[6],d=r[7],g=r[8],x=r[9],m=r[10],p=r[11],y=r[12],v=r[13],_=r[14],b=r[15];if(s[0].setComponents(l-o,d-h,p-g,b-y).normalize(),s[1].setComponents(l+o,d+h,p+g,b+y).normalize(),s[2].setComponents(l+a,d+u,p+x,b+v).normalize(),s[3].setComponents(l-a,d-u,p-x,b-v).normalize(),i)s[4].setComponents(c,f,m,_).normalize(),s[5].setComponents(l-c,d-f,p-m,b-_).normalize();else if(s[4].setComponents(l-c,d-f,p-m,b-_).normalize(),t===Yn)s[5].setComponents(l+c,d+f,p+m,b+_).normalize();else if(t===la)s[5].setComponents(c,f,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Fs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Fs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Fs)}intersectsSprite(e){Fs.center.set(0,0,0);let t=r_.distanceTo(e.center);return Fs.radius=.7071067811865476+t,Fs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Fs)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Gc.x=s.normal.x>0?e.max.x:e.min.x,Gc.y=s.normal.y>0?e.max.y:e.min.y,Gc.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Gc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var so=class extends pn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ue(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},sl=new G,rl=new G,hm=new Je,ia=new Xs,Wc=new _n,Wu=new G,um=new G,Zs=class extends yt{constructor(e=new Kt,t=new so){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)sl.fromBufferAttribute(t,s-1),rl.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=sl.distanceTo(rl);e.setAttribute("lineDistance",new Nt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Wc.copy(i.boundingSphere),Wc.applyMatrix4(s),Wc.radius+=r,e.ray.intersectsSphere(Wc)===!1)return;hm.copy(s).invert(),ia.copy(e.ray).applyMatrix4(hm);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=i.index,f=i.attributes.position;if(h!==null){let d=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let x=d,m=g-1;x<m;x+=l){let p=h.getX(x),y=h.getX(x+1),v=Xc(this,e,ia,c,p,y,x);v&&t.push(v)}if(this.isLineLoop){let x=h.getX(g-1),m=h.getX(d),p=Xc(this,e,ia,c,x,m,g-1);p&&t.push(p)}}else{let d=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let x=d,m=g-1;x<m;x+=l){let p=Xc(this,e,ia,c,x,x+1,x);p&&t.push(p)}if(this.isLineLoop){let x=Xc(this,e,ia,c,g-1,d,g-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Xc(n,e,t,i,s,r,o){let a=n.geometry.attributes.position;if(sl.fromBufferAttribute(a,s),rl.fromBufferAttribute(a,r),t.distanceSqToSegment(sl,rl,Wu,um)>i)return;Wu.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(Wu);if(!(l<e.near||l>e.far))return{distance:l,point:um.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var fm=new G,dm=new G,ya=class extends Zs{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)fm.fromBufferAttribute(t,s),dm.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+fm.distanceTo(dm);e.setAttribute("lineDistance",new Nt(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},_a=class extends Zs{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},ro=class extends pn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ue(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},pm=new Je,Ju=new Xs,qc=new _n,Yc=new G,va=class extends yt{constructor(e=new Kt,t=new ro){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),qc.copy(i.boundingSphere),qc.applyMatrix4(s),qc.radius+=r,e.ray.intersectsSphere(qc)===!1)return;pm.copy(s).invert(),Ju.copy(e.ray).applyMatrix4(pm);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=i.index,u=i.attributes.position;if(l!==null){let f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let g=f,x=d;g<x;g++){let m=l.getX(g);Yc.fromBufferAttribute(u,m),mm(Yc,m,c,s,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let g=f,x=d;g<x;g++)Yc.fromBufferAttribute(u,g),mm(Yc,g,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function mm(n,e,t,i,s,r,o){let a=Ju.distanceSqToPoint(n);if(a<t){let c=new G;Ju.closestPointToPoint(n,c),c.applyMatrix4(i);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var ba=class extends Vt{constructor(e,t,i,s,r,o,a,c,l){super(e,t,i,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ma=class extends Vt{constructor(e,t,i=hs,s,r,o,a=$t,c=$t,l,h=Kr,u=1){if(h!==Kr&&h!==fo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,s,r,o,a,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new jr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Sa=class extends Vt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var oo=class n extends Kt{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],g=0,x=[],m=i/2,p=0;y(),o===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new Nt(u,3)),this.setAttribute("normal",new Nt(f,3)),this.setAttribute("uv",new Nt(d,2));function y(){let _=new G,b=new G,M=0,A=(t-e)/i;for(let C=0;C<=r;C++){let S=[],w=C/r,I=w*(t-e)+e;for(let L=0;L<=s;L++){let D=L/s,B=D*c+a,z=Math.sin(B),P=Math.cos(B);b.x=I*z,b.y=-w*i+m,b.z=I*P,u.push(b.x,b.y,b.z),_.set(z,A,P).normalize(),f.push(_.x,_.y,_.z),d.push(D,1-w),S.push(g++)}x.push(S)}for(let C=0;C<s;C++)for(let S=0;S<r;S++){let w=x[S][C],I=x[S+1][C],L=x[S+1][C+1],D=x[S][C+1];(e>0||S!==0)&&(h.push(w,I,D),M+=3),(t>0||S!==r-1)&&(h.push(I,L,D),M+=3)}l.addGroup(p,M,0),p+=M}function v(_){let b=g,M=new Ze,A=new G,C=0,S=_===!0?e:t,w=_===!0?1:-1;for(let L=1;L<=s;L++)u.push(0,m*w,0),f.push(0,w,0),d.push(.5,.5),g++;let I=g;for(let L=0;L<=s;L++){let B=L/s*c+a,z=Math.cos(B),P=Math.sin(B);A.x=S*P,A.y=m*w,A.z=S*z,u.push(A.x,A.y,A.z),f.push(0,w,0),M.x=z*.5+.5,M.y=P*.5*w+.5,d.push(M.x,M.y),g++}for(let L=0;L<s;L++){let D=b+L,B=I+L;_===!0?h.push(B,B+1,D):h.push(B+1,B,D),C+=3}l.addGroup(p,C,_===!0?1:2),p+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var ol=class n extends Kt{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],o=[];a(s),l(i),h(),this.setAttribute("position",new Nt(r,3)),this.setAttribute("normal",new Nt(r.slice(),3)),this.setAttribute("uv",new Nt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let v=new G,_=new G,b=new G;for(let M=0;M<t.length;M+=3)d(t[M+0],v),d(t[M+1],_),d(t[M+2],b),c(v,_,b,y)}function c(y,v,_,b){let M=b+1,A=[];for(let C=0;C<=M;C++){A[C]=[];let S=y.clone().lerp(_,C/M),w=v.clone().lerp(_,C/M),I=M-C;for(let L=0;L<=I;L++)L===0&&C===M?A[C][L]=S:A[C][L]=S.clone().lerp(w,L/I)}for(let C=0;C<M;C++)for(let S=0;S<2*(M-C)-1;S++){let w=Math.floor(S/2);S%2===0?(f(A[C][w+1]),f(A[C+1][w]),f(A[C][w])):(f(A[C][w+1]),f(A[C+1][w+1]),f(A[C+1][w]))}}function l(y){let v=new G;for(let _=0;_<r.length;_+=3)v.x=r[_+0],v.y=r[_+1],v.z=r[_+2],v.normalize().multiplyScalar(y),r[_+0]=v.x,r[_+1]=v.y,r[_+2]=v.z}function h(){let y=new G;for(let v=0;v<r.length;v+=3){y.x=r[v+0],y.y=r[v+1],y.z=r[v+2];let _=m(y)/2/Math.PI+.5,b=p(y)/Math.PI+.5;o.push(_,1-b)}g(),u()}function u(){for(let y=0;y<o.length;y+=6){let v=o[y+0],_=o[y+2],b=o[y+4],M=Math.max(v,_,b),A=Math.min(v,_,b);M>.9&&A<.1&&(v<.2&&(o[y+0]+=1),_<.2&&(o[y+2]+=1),b<.2&&(o[y+4]+=1))}}function f(y){r.push(y.x,y.y,y.z)}function d(y,v){let _=y*3;v.x=e[_+0],v.y=e[_+1],v.z=e[_+2]}function g(){let y=new G,v=new G,_=new G,b=new G,M=new Ze,A=new Ze,C=new Ze;for(let S=0,w=0;S<r.length;S+=9,w+=6){y.set(r[S+0],r[S+1],r[S+2]),v.set(r[S+3],r[S+4],r[S+5]),_.set(r[S+6],r[S+7],r[S+8]),M.set(o[w+0],o[w+1]),A.set(o[w+2],o[w+3]),C.set(o[w+4],o[w+5]),b.copy(y).add(v).add(_).divideScalar(3);let I=m(b);x(M,w+0,y,I),x(A,w+2,v,I),x(C,w+4,_,I)}}function x(y,v,_,b){b<0&&y.x===1&&(o[v]=y.x-1),_.x===0&&_.z===0&&(o[v]=b/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}};var wa=class n extends ol{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var Li=class n extends Kt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),c=Math.floor(s),l=a+1,h=c+1,u=e/a,f=t/c,d=[],g=[],x=[],m=[];for(let p=0;p<h;p++){let y=p*f-o;for(let v=0;v<l;v++){let _=v*u-r;g.push(_,-y,0),x.push(0,0,1),m.push(v/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let y=0;y<a;y++){let v=y+l*p,_=y+l*(p+1),b=y+1+l*(p+1),M=y+1+l*p;d.push(v,_,M),d.push(_,b,M)}this.setIndex(d),this.setAttribute("position",new Nt(g,3)),this.setAttribute("normal",new Nt(x,3)),this.setAttribute("uv",new Nt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var Ks=class n extends Kt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new G,f=new G,d=[],g=[],x=[],m=[];for(let p=0;p<=i;p++){let y=[],v=p/i,_=0;p===0&&o===0?_=.5/t:p===i&&c===Math.PI&&(_=-.5/t);for(let b=0;b<=t;b++){let M=b/t;u.x=-e*Math.cos(s+M*r)*Math.sin(o+v*a),u.y=e*Math.cos(o+v*a),u.z=e*Math.sin(s+M*r)*Math.sin(o+v*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),m.push(M+_,1-v),y.push(l++)}h.push(y)}for(let p=0;p<i;p++)for(let y=0;y<t;y++){let v=h[p][y+1],_=h[p][y],b=h[p+1][y],M=h[p+1][y+1];(p!==0||o>0)&&d.push(v,_,M),(p!==i-1||c<Math.PI)&&d.push(_,b,M)}this.setIndex(d),this.setAttribute("position",new Nt(g,3)),this.setAttribute("normal",new Nt(x,3)),this.setAttribute("uv",new Nt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var en=class extends pn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ue(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=hh,this.normalScale=new Ze(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},vn=class extends en{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ze(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return tt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ue(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ue(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ue(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Ta=class extends pn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=hh,this.normalScale=new Ze(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.combine=wl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},al=class extends pn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=tg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},cl=class extends pn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Zc(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function o_(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function a_(n){function e(s,r){return n[s]-n[r]}let t=n.length,i=new Array(t);for(let s=0;s!==t;++s)i[s]=s;return i.sort(e),i}function gm(n,e,t){let i=n.length,s=new n.constructor(i);for(let r=0,o=0;o!==i;++r){let a=t[r]*e;for(let c=0;c!==e;++c)s[o++]=n[a+c]}return s}function mg(n,e,t,i){let s=1,r=n[0];for(;r!==void 0&&r[i]===void 0;)r=n[s++];if(r===void 0)return;let o=r[i];if(o!==void 0)if(Array.isArray(o))do o=r[i],o!==void 0&&(e.push(r.time),t.push(...o)),r=n[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[i],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=n[s++];while(r!==void 0);else do o=r[i],o!==void 0&&(e.push(r.time),t.push(o)),r=n[s++];while(r!==void 0)}var Di=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];e:{t:{let o;n:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break t}o=t.length;break n}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=t[--i-1],e>=r)break t}o=i,i=0;break n}break e}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ll=class extends Di{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Bs,endingEnd:Bs}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case ks:r=e,a=2*t-i;break;case aa:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case ks:o=e,c=2*i-t;break;case aa:o=1,c=i+s[1]-s[0];break;default:o=e-1,c=t}let l=(i-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(i-t)/(s-t),x=g*g,m=x*g,p=-f*m+2*f*x-f*g,y=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*g+1,v=(-1-d)*m+(1.5+d)*x+.5*g,_=d*m-d*x;for(let b=0;b!==a;++b)r[b]=p*o[h+b]+y*o[l+b]+v*o[c+b]+_*o[u+b];return r}},Aa=class extends Di{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(i-t)/(s-t),u=1-h;for(let f=0;f!==a;++f)r[f]=o[l+f]*u+o[c+f]*h;return r}},hl=class extends Di{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},bn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Zc(t,this.TimeBufferType),this.values=Zc(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Zc(e.times,Array),values:Zc(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new hl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Aa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ll(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Hs:t=this.InterpolantFactoryMethodDiscrete;break;case Gs:t=this.InterpolantFactoryMethodLinear;break;case Kc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Hs;case this.InterpolantFactoryMethodLinear:return Gs;case this.InterpolantFactoryMethodSmooth:return Kc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&o_(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Kc,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(s)c=!0;else{let u=a*i,f=u-i,d=u+i;for(let g=0;g!==i;++g){let x=t[u+g];if(x!==t[f+g]||x!==t[d+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let u=a*i,f=o*i;for(let d=0;d!==i;++d)t[f+d]=t[u+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,c=o*i,l=0;l!==i;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};bn.prototype.ValueTypeName="";bn.prototype.TimeBufferType=Float32Array;bn.prototype.ValueBufferType=Float32Array;bn.prototype.DefaultInterpolation=Gs;var Ni=class extends bn{constructor(e,t,i){super(e,t,i)}};Ni.prototype.ValueTypeName="bool";Ni.prototype.ValueBufferType=Array;Ni.prototype.DefaultInterpolation=Hs;Ni.prototype.InterpolantFactoryMethodLinear=void 0;Ni.prototype.InterpolantFactoryMethodSmooth=void 0;var Ea=class extends bn{constructor(e,t,i,s){super(e,t,i,s)}};Ea.prototype.ValueTypeName="color";var ui=class extends bn{constructor(e,t,i,s){super(e,t,i,s)}};ui.prototype.ValueTypeName="number";var ul=class extends Di{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-t)/(s-t),l=e*a;for(let h=l+a;l!==h;l+=4)Ut.slerpFlat(r,0,o,l-a,o,l,c);return r}},fi=class extends bn{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new ul(this.times,this.values,this.getValueSize(),e)}};fi.prototype.ValueTypeName="quaternion";fi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ui=class extends bn{constructor(e,t,i){super(e,t,i)}};Ui.prototype.ValueTypeName="string";Ui.prototype.ValueBufferType=Array;Ui.prototype.DefaultInterpolation=Hs;Ui.prototype.InterpolantFactoryMethodLinear=void 0;Ui.prototype.InterpolantFactoryMethodSmooth=void 0;var di=class extends bn{constructor(e,t,i,s){super(e,t,i,s)}};di.prototype.ValueTypeName="vector";var Js=class{constructor(e="",t=-1,i=[],s=lh){this.name=e,this.tracks=i,this.duration=t,this.blendMode=s,this.uuid=Zn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],i=e.tracks,s=1/(e.fps||1);for(let o=0,a=i.length;o!==a;++o)t.push(l_(i[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],i=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=i.length;r!==o;++r)t.push(bn.toJSON(i[r]));return s}static CreateFromMorphTargetSequence(e,t,i,s){let r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);let h=a_(c);c=gm(c,1,h),l=gm(l,1,h),!s&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new ui(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/i))}return new this(e,-1,o)}static findByName(e,t){let i=e;if(!Array.isArray(e)){let s=e;i=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<i.length;s++)if(i[s].name===t)return i[s];return null}static CreateClipsFromMorphTargetSequences(e,t,i){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){let l=e[a],h=l.name.match(r);if(h&&h.length>1){let u=h[1],f=s[u];f||(s[u]=f=[]),f.push(l)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,i));return o}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let i=function(u,f,d,g,x){if(d.length!==0){let m=[],p=[];mg(d,m,p,g),m.length!==0&&x.push(new u(f,m,p))}},s=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let u=0;u<l.length;u++){let f=l[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let d={},g;for(g=0;g<f.length;g++)if(f[g].morphTargets)for(let x=0;x<f[g].morphTargets.length;x++)d[f[g].morphTargets[x]]=-1;for(let x in d){let m=[],p=[];for(let y=0;y!==f[g].morphTargets.length;++y){let v=f[g];m.push(v.time),p.push(v.morphTarget===x?1:0)}s.push(new ui(".morphTargetInfluence["+x+"]",m,p))}c=d.length*o}else{let d=".bones["+t[u].name+"]";i(di,d+".position",f,"pos",s),i(fi,d+".quaternion",f,"rot",s),i(di,d+".scale",f,"scl",s)}}return s.length===0?null:new this(r,c,s,a)}resetDuration(){let e=this.tracks,t=0;for(let i=0,s=e.length;i!==s;++i){let r=this.tracks[i];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let i=0;i<this.tracks.length;i++)e.push(this.tracks[i].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function c_(n){switch(n.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ui;case"vector":case"vector2":case"vector3":case"vector4":return di;case"color":return Ea;case"quaternion":return fi;case"bool":case"boolean":return Ni;case"string":return Ui}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+n)}function l_(n){if(n.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=c_(n.type);if(n.times===void 0){let t=[],i=[];mg(n.keys,t,i,"value"),n.times=t,n.values=i}return e.parse!==void 0?e.parse(n):new e(n.name,n.times,n.values,n.interpolation)}var ai={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(this.files[n]=e)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},fl=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let d=l[u],g=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},gg=new fl,pi=class{constructor(e){this.manager=e!==void 0?e:gg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};pi.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ci={},$u=class extends Error{constructor(e,t){super(e),this.response=t}},ao=class extends pi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=ai.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Ci[e]!==void 0){Ci[e].push({onLoad:t,onProgress:i,onError:s});return}Ci[e]=[],Ci[e].push({onLoad:t,onProgress:i,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=Ci[e],u=l.body.getReader(),f=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=f?parseInt(f):0,g=d!==0,x=0,m=new ReadableStream({start(p){y();function y(){u.read().then(({done:v,value:_})=>{if(v)p.close();else{x+=_.byteLength;let b=new ProgressEvent("progress",{lengthComputable:g,loaded:x,total:d});for(let M=0,A=h.length;M<A;M++){let C=h[M];C.onProgress&&C.onProgress(b)}p.enqueue(_),y()}},v=>{p.error(v)})}}});return new Response(m)}else throw new $u(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return l.json();default:if(a==="")return l.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return l.arrayBuffer().then(g=>d.decode(g))}}}).then(l=>{ai.add(`file:${e}`,l);let h=Ci[e];delete Ci[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onLoad&&d.onLoad(l)}}).catch(l=>{let h=Ci[e];if(h===void 0)throw this.manager.itemError(e),l;delete Ci[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onError&&d.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var qr=new WeakMap,dl=class extends pi{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=ai.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let u=qr.get(o);u===void 0&&(u=[],qr.set(o,u)),u.push({onLoad:t,onError:s})}return o}let a=Jr("img");function c(){h(),t&&t(this);let u=qr.get(this)||[];for(let f=0;f<u.length;f++){let d=u[f];d.onLoad&&d.onLoad(this)}qr.delete(this),r.manager.itemEnd(e)}function l(u){h(),s&&s(u),ai.remove(`image:${e}`);let f=qr.get(this)||[];for(let d=0;d<f.length;d++){let g=f[d];g.onError&&g.onError(u)}qr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),ai.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}};var Ra=class extends pi{constructor(e){super(e)}load(e,t,i,s){let r=new Vt,o=new dl(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},i,s),r}},$s=class extends yt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ue(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Ca=class extends $s{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(yt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ue(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Xu=new Je,xm=new G,ym=new G,Ia=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ze(512,512),this.mapType=$n,this.map=null,this.mapPass=null,this.matrix=new Je,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new io,this._frameExtents=new Ze(1,1),this._viewportCount=1,this._viewports=[new ft(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;xm.setFromMatrixPosition(e.matrixWorld),t.position.copy(xm),ym.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ym),t.updateMatrixWorld(),Xu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Xu,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Xu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ju=class extends Ia{constructor(){super(new Zt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,i=Ws*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(i!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=i,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Pa=class extends $s{constructor(e,t,i=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(yt.DEFAULT_UP),this.updateMatrix(),this.target=new yt,this.distance=i,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new ju}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},_m=new Je,sa=new G,qu=new G,Qu=class extends Ia{constructor(){super(new Zt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ze(4,2),this._viewportCount=6,this._viewports=[new ft(2,1,1,1),new ft(0,1,1,1),new ft(3,1,1,1),new ft(1,1,1,1),new ft(3,0,1,1),new ft(1,0,1,1)],this._cubeDirections=[new G(1,0,0),new G(-1,0,0),new G(0,0,1),new G(0,0,-1),new G(0,1,0),new G(0,-1,0)],this._cubeUps=[new G(0,1,0),new G(0,1,0),new G(0,1,0),new G(0,1,0),new G(0,0,1),new G(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,s=this.matrix,r=e.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),sa.setFromMatrixPosition(e.matrixWorld),i.position.copy(sa),qu.copy(i.position),qu.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(qu),i.updateMatrixWorld(),s.makeTranslation(-sa.x,-sa.y,-sa.z),_m.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(_m,i.coordinateSystem,i.reversedDepth)}},Pn=class extends $s{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Qu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Fi=class extends pa{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ef=class extends Ia{constructor(){super(new Fi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ls=class extends $s{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(yt.DEFAULT_UP),this.updateMatrix(),this.target=new yt,this.shadow=new ef}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Oi=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Yu=new WeakMap,La=class extends pi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=ai.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(l=>{if(Yu.has(o)===!0)s&&s(Yu.get(o)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(l),r.manager.itemEnd(e),l});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return ai.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),Yu.set(c,l),ai.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});ai.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var pl=class extends Zt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var ml=class{constructor(e,t,i){this.binding=e,this.valueSize=i;let s,r,o;switch(t){case"quaternion":s=this._slerp,r=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(i*6),this._workIndex=5;break;case"string":case"bool":s=this._select,r=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(i*5);break;default:s=this._lerp,r=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(i*5)}this._mixBufferRegion=s,this._mixBufferRegionAdditive=r,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let i=this.buffer,s=this.valueSize,r=e*s+s,o=this.cumulativeWeight;if(o===0){for(let a=0;a!==s;++a)i[r+a]=i[a];o=t}else{o+=t;let a=t/o;this._mixBufferRegion(i,r,0,a,s)}this.cumulativeWeight=o}accumulateAdditive(e){let t=this.buffer,i=this.valueSize,s=i*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,s,0,e,i),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,i=this.buffer,s=e*t+t,r=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let c=t*this._origIndex;this._mixBufferRegion(i,s,c,1-r,t)}o>0&&this._mixBufferRegionAdditive(i,s,this._addIndex*t,1,t);for(let c=t,l=t+t;c!==l;++c)if(i[c]!==i[c+t]){a.setValue(i,s);break}}saveOriginalState(){let e=this.binding,t=this.buffer,i=this.valueSize,s=i*this._origIndex;e.getValue(t,s);for(let r=i,o=s;r!==o;++r)t[r]=t[s+r%i];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let i=e;i<t;i++)this.buffer[i]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let i=0;i<this.valueSize;i++)this.buffer[t+i]=this.buffer[e+i]}_select(e,t,i,s,r){if(s>=.5)for(let o=0;o!==r;++o)e[t+o]=e[i+o]}_slerp(e,t,i,s){Ut.slerpFlat(e,t,e,t,e,i,s)}_slerpAdditive(e,t,i,s,r){let o=this._workIndex*r;Ut.multiplyQuaternionsFlat(e,o,e,t,e,i),Ut.slerpFlat(e,t,e,t,e,o,s)}_lerp(e,t,i,s,r){let o=1-s;for(let a=0;a!==r;++a){let c=t+a;e[c]=e[c]*o+e[i+a]*s}}_lerpAdditive(e,t,i,s,r){for(let o=0;o!==r;++o){let a=t+o;e[a]=e[a]+e[i+o]*s}}},wf="\\[\\]\\.:\\/",h_=new RegExp("["+wf+"]","g"),Tf="[^"+wf+"]",u_="[^"+wf.replace("\\.","")+"]",f_=/((?:WC+[\/:])*)/.source.replace("WC",Tf),d_=/(WCOD+)?/.source.replace("WCOD",u_),p_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Tf),m_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Tf),g_=new RegExp("^"+f_+d_+p_+m_+"$"),x_=["material","materials","bones","map"],tf=class{constructor(e,t,i){let s=i||xt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},xt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(h_,"")}static parseTrackName(e){let t=g_.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);x_.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=i(a.children);if(c)return c}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};xt.Composite=tf;xt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};xt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};xt.prototype.GetterByBindingType=[xt.prototype._getValue_direct,xt.prototype._getValue_array,xt.prototype._getValue_arrayElement,xt.prototype._getValue_toArray];xt.prototype.SetterByBindingTypeAndVersioning=[[xt.prototype._setValue_direct,xt.prototype._setValue_direct_setNeedsUpdate,xt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_array,xt.prototype._setValue_array_setNeedsUpdate,xt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_arrayElement,xt.prototype._setValue_arrayElement_setNeedsUpdate,xt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_fromArray,xt.prototype._setValue_fromArray_setNeedsUpdate,xt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var gl=class{constructor(e,t,i=null,s=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=i,this.blendMode=s;let r=t.tracks,o=r.length,a=new Array(o),c={endingStart:Bs,endingEnd:Bs};for(let l=0;l!==o;++l){let h=r[l].createInterpolant(null);a[l]=h,h.settings=c}this._interpolantSettings=c,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=jm,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,i=!1){if(e.fadeOut(t),this.fadeIn(t),i===!0){let s=this._clip.duration,r=e._clip.duration,o=r/s,a=s/r;e.warp(1,o,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,i=!1){return e.crossFadeFrom(this,t,i)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,i){let s=this._mixer,r=s.time,o=this.timeScale,a=this._timeScaleInterpolant;a===null&&(a=s._lendControlInterpolant(),this._timeScaleInterpolant=a);let c=a.parameterPositions,l=a.sampleValues;return c[0]=r,c[1]=r+i,l[0]=e/o,l[1]=t/o,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,i,s){if(!this.enabled){this._updateWeight(e);return}let r=this._startTime;if(r!==null){let c=(e-r)*i;c<0||i===0?t=0:(this._startTime=null,t=i*c)}t*=this._updateTimeScale(e);let o=this._updateTime(t),a=this._updateWeight(e);if(a>0){let c=this._interpolants,l=this._propertyBindings;switch(this.blendMode){case eg:for(let h=0,u=c.length;h!==u;++h)c[h].evaluate(o),l[h].accumulateAdditive(a);break;case lh:default:for(let h=0,u=c.length;h!==u;++h)c[h].evaluate(o),l[h].accumulate(s,a)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let i=this._weightInterpolant;if(i!==null){let s=i.evaluate(e)[0];t*=s,e>i.parameterPositions[1]&&(this.stopFading(),s===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let i=this._timeScaleInterpolant;if(i!==null){let s=i.evaluate(e)[0];t*=s,e>i.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t)}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,i=this.loop,s=this.time+e,r=this._loopCount,o=i===Qm;if(e===0)return r===-1?s:o&&(r&1)===1?t-s:s;if(i===$m){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(s>=t)s=t;else if(s<0)s=0;else{this.time=s;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),s>=t||s<0){let a=Math.floor(s/t);s-=t*a,r+=Math.abs(a);let c=this.repetitions-r;if(c<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,s=e>0?t:0,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(c===1){let l=e<0;this._setEndings(l,!l,o)}else this._setEndings(!1,!1,o);this._loopCount=r,this.time=s,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this.time=s;if(o&&(r&1)===1)return t-s}return s}_setEndings(e,t,i){let s=this._interpolantSettings;i?(s.endingStart=ks,s.endingEnd=ks):(e?s.endingStart=this.zeroSlopeAtStart?ks:Bs:s.endingStart=aa,t?s.endingEnd=this.zeroSlopeAtEnd?ks:Bs:s.endingEnd=aa)}_scheduleFading(e,t,i){let s=this._mixer,r=s.time,o=this._weightInterpolant;o===null&&(o=s._lendControlInterpolant(),this._weightInterpolant=o);let a=o.parameterPositions,c=o.sampleValues;return a[0]=r,c[0]=t,a[1]=r+e,c[1]=i,this}},y_=new Float32Array(1),Da=class extends ci{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(e,t){let i=e._localRoot||this._root,s=e._clip.tracks,r=s.length,o=e._propertyBindings,a=e._interpolants,c=i.uuid,l=this._bindingsByRootAndName,h=l[c];h===void 0&&(h={},l[c]=h);for(let u=0;u!==r;++u){let f=s[u],d=f.name,g=h[d];if(g!==void 0)++g.referenceCount,o[u]=g;else{if(g=o[u],g!==void 0){g._cacheIndex===null&&(++g.referenceCount,this._addInactiveBinding(g,c,d));continue}let x=t&&t._propertyBindings[u].binding.parsedPath;g=new ml(xt.create(i,d,x),f.ValueTypeName,f.getValueSize()),++g.referenceCount,this._addInactiveBinding(g,c,d),o[u]=g}a[u].resultBuffer=g.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let i=(e._localRoot||this._root).uuid,s=e._clip.uuid,r=this._actionsByClip[s];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,s,i)}let t=e._propertyBindings;for(let i=0,s=t.length;i!==s;++i){let r=t[i];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let i=0,s=t.length;i!==s;++i){let r=t[i];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,i){let s=this._actions,r=this._actionsByClip,o=r[t];if(o===void 0)o={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,r[t]=o;else{let a=o.knownActions;e._byClipCacheIndex=a.length,a.push(e)}e._cacheIndex=s.length,s.push(e),o.actionByRoot[i]=e}_removeInactiveAction(e){let t=this._actions,i=t[t.length-1],s=e._cacheIndex;i._cacheIndex=s,t[s]=i,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,o=this._actionsByClip,a=o[r],c=a.knownActions,l=c[c.length-1],h=e._byClipCacheIndex;l._byClipCacheIndex=h,c[h]=l,c.pop(),e._byClipCacheIndex=null;let u=a.actionByRoot,f=(e._localRoot||this._root).uuid;delete u[f],c.length===0&&delete o[r],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let i=0,s=t.length;i!==s;++i){let r=t[i];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,i=e._cacheIndex,s=this._nActiveActions++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=i,t[i]=r}_takeBackAction(e){let t=this._actions,i=e._cacheIndex,s=--this._nActiveActions,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=i,t[i]=r}_addInactiveBinding(e,t,i){let s=this._bindingsByRootAndName,r=this._bindings,o=s[t];o===void 0&&(o={},s[t]=o),o[i]=e,e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,i=e.binding,s=i.rootNode.uuid,r=i.path,o=this._bindingsByRootAndName,a=o[s],c=t[t.length-1],l=e._cacheIndex;c._cacheIndex=l,t[l]=c,t.pop(),delete a[r],Object.keys(a).length===0&&delete o[s]}_lendBinding(e){let t=this._bindings,i=e._cacheIndex,s=this._nActiveBindings++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=i,t[i]=r}_takeBackBinding(e){let t=this._bindings,i=e._cacheIndex,s=--this._nActiveBindings,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=i,t[i]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,i=e[t];return i===void 0&&(i=new Aa(new Float32Array(2),new Float32Array(2),1,y_),i.__cacheIndex=t,e[t]=i),i}_takeBackControlInterpolant(e){let t=this._controlInterpolants,i=e.__cacheIndex,s=--this._nActiveControlInterpolants,r=t[s];e.__cacheIndex=s,t[s]=e,r.__cacheIndex=i,t[i]=r}clipAction(e,t,i){let s=t||this._root,r=s.uuid,o=typeof e=="string"?Js.findByName(s,e):e,a=o!==null?o.uuid:e,c=this._actionsByClip[a],l=null;if(i===void 0&&(o!==null?i=o.blendMode:i=lh),c!==void 0){let u=c.actionByRoot[r];if(u!==void 0&&u.blendMode===i)return u;l=c.knownActions[0],o===null&&(o=l._clip)}if(o===null)return null;let h=new gl(this,o,t,i);return this._bindAction(h,l),this._addInactiveAction(h,a,r),h}existingAction(e,t){let i=t||this._root,s=i.uuid,r=typeof e=="string"?Js.findByName(i,e):e,o=r?r.uuid:e,a=this._actionsByClip[o];return a!==void 0&&a.actionByRoot[s]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let i=t-1;i>=0;--i)e[i].stop();return this}update(e){e*=this.timeScale;let t=this._actions,i=this._nActiveActions,s=this.time+=e,r=Math.sign(e),o=this._accuIndex^=1;for(let l=0;l!==i;++l)t[l]._update(s,e,r,o);let a=this._bindings,c=this._nActiveBindings;for(let l=0;l!==c;++l)a[l].apply(o);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,i=e.uuid,s=this._actionsByClip,r=s[i];if(r!==void 0){let o=r.knownActions;for(let a=0,c=o.length;a!==c;++a){let l=o[a];this._deactivateAction(l);let h=l._cacheIndex,u=t[t.length-1];l._cacheIndex=null,l._byClipCacheIndex=null,u._cacheIndex=h,t[h]=u,t.pop(),this._removeInactiveBindingsForAction(l)}delete s[i]}}uncacheRoot(e){let t=e.uuid,i=this._actionsByClip;for(let o in i){let a=i[o].actionByRoot,c=a[t];c!==void 0&&(this._deactivateAction(c),this._removeInactiveAction(c))}let s=this._bindingsByRootAndName,r=s[t];if(r!==void 0)for(let o in r){let a=r[o];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(e,t){let i=this.existingAction(e,t);i!==null&&(this._deactivateAction(i),this._removeInactiveAction(i))}};function Af(n,e,t,i){let s=__(i);switch(t){case df:return n*e;case Pl:return n*e/s.components*s.byteLength;case Ll:return n*e/s.components*s.byteLength;case mf:return n*e*2/s.components*s.byteLength;case Dl:return n*e*2/s.components*s.byteLength;case pf:return n*e*3/s.components*s.byteLength;case Ln:return n*e*4/s.components*s.byteLength;case Nl:return n*e*4/s.components*s.byteLength;case Ua:case Fa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Oa:case Ba:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Fl:case Bl:return Math.max(n,16)*Math.max(e,8)/4;case Ul:case Ol:return Math.max(n,8)*Math.max(e,8)/2;case kl:case zl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Vl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Hl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Gl:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Wl:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Xl:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case ql:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Yl:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Zl:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Kl:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Jl:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case $l:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case jl:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Ql:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case eh:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case th:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case nh:case ih:case sh:return Math.ceil(n/4)*Math.ceil(e/4)*16;case rh:case oh:return Math.ceil(n/4)*Math.ceil(e/4)*8;case ah:case ch:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function __(n){switch(n){case $n:case lf:return{byteLength:1,components:1};case lo:case hf:case ho:return{byteLength:2,components:1};case Cl:case Il:return{byteLength:2,components:4};case hs:case Rl:case Bn:return{byteLength:4,components:1};case uf:case ff:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function zg(){let n=null,e=!1,t=null,i=null;function s(r,o){t(r,o),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function b_(n){let e=new WeakMap;function t(a,c){let l=a.array,h=a.usage,u=l.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=n.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=n.SHORT;else if(l instanceof Uint32Array)d=n.UNSIGNED_INT;else if(l instanceof Int32Array)d=n.INT;else if(l instanceof Int8Array)d=n.BYTE;else if(l instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,c,l){let h=c.array,u=c.updateRanges;if(n.bindBuffer(l,a),u.length===0)n.bufferSubData(l,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){let g=u[f],x=u[d];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){let x=u[d];n.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(n.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var M_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,S_=`#ifdef USE_ALPHAHASH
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
#endif`,w_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,T_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,A_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,E_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,R_=`#ifdef USE_AOMAP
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
#endif`,C_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,I_=`#ifdef USE_BATCHING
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
#endif`,P_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,L_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,D_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,N_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,U_=`#ifdef USE_IRIDESCENCE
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
#endif`,F_=`#ifdef USE_BUMPMAP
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
#endif`,O_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,B_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,k_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,z_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,V_=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,H_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,G_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,W_=`#if defined( USE_COLOR_ALPHA )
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
#endif`,X_=`#define PI 3.141592653589793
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
} // validated`,q_=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Y_=`vec3 transformedNormal = objectNormal;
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
#endif`,Z_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,K_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,J_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,$_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,j_="gl_FragColor = linearToOutputTexel( gl_FragColor );",Q_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,e1=`#ifdef USE_ENVMAP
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
#endif`,t1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,n1=`#ifdef USE_ENVMAP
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
#endif`,i1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,s1=`#ifdef USE_ENVMAP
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
#endif`,r1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,o1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,a1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,c1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,l1=`#ifdef USE_GRADIENTMAP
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
}`,h1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,u1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,f1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,d1=`uniform bool receiveShadow;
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
#endif`,p1=`#ifdef USE_ENVMAP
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
#endif`,m1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,g1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,x1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,y1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,_1=`PhysicalMaterial material;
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
#endif`,v1=`struct PhysicalMaterial {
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
}`,b1=`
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
#endif`,M1=`#if defined( RE_IndirectDiffuse )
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
#endif`,S1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,w1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,T1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,A1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,E1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,R1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,C1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,I1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,P1=`#if defined( USE_POINTS_UV )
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
#endif`,L1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,D1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,N1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,U1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,F1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,O1=`#ifdef USE_MORPHTARGETS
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
#endif`,B1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,k1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,z1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,V1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,H1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,G1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,W1=`#ifdef USE_NORMALMAP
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
#endif`,X1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,q1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Y1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Z1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,K1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,J1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,$1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,j1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Q1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ev=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,tv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,nv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,iv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,sv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,rv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ov=`float getShadowMask() {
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
}`,av=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,cv=`#ifdef USE_SKINNING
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
#endif`,lv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,hv=`#ifdef USE_SKINNING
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
#endif`,uv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,fv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,dv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,pv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,mv=`#ifdef USE_TRANSMISSION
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
#endif`,gv=`#ifdef USE_TRANSMISSION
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
#endif`,xv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_v=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,bv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Mv=`uniform sampler2D t2D;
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
}`,Sv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wv=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Tv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Av=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ev=`#include <common>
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
}`,Rv=`#if DEPTH_PACKING == 3200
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
}`,Cv=`#define DISTANCE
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
}`,Iv=`#define DISTANCE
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
}`,Pv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Lv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Dv=`uniform float scale;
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
}`,Nv=`uniform vec3 diffuse;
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
}`,Uv=`#include <common>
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
}`,Fv=`uniform vec3 diffuse;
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
}`,Ov=`#define LAMBERT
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
}`,Bv=`#define LAMBERT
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
}`,kv=`#define MATCAP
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
}`,zv=`#define MATCAP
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
}`,Vv=`#define NORMAL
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
}`,Hv=`#define NORMAL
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
}`,Gv=`#define PHONG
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
}`,Wv=`#define PHONG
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
}`,Xv=`#define STANDARD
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
}`,qv=`#define STANDARD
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
}`,Yv=`#define TOON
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
}`,Zv=`#define TOON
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
}`,Kv=`uniform float size;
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
}`,Jv=`uniform vec3 diffuse;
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
}`,$v=`#include <common>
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
}`,jv=`uniform vec3 color;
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
}`,Qv=`uniform float rotation;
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
}`,eb=`uniform vec3 diffuse;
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
}`,Qe={alphahash_fragment:M_,alphahash_pars_fragment:S_,alphamap_fragment:w_,alphamap_pars_fragment:T_,alphatest_fragment:A_,alphatest_pars_fragment:E_,aomap_fragment:R_,aomap_pars_fragment:C_,batching_pars_vertex:I_,batching_vertex:P_,begin_vertex:L_,beginnormal_vertex:D_,bsdfs:N_,iridescence_fragment:U_,bumpmap_pars_fragment:F_,clipping_planes_fragment:O_,clipping_planes_pars_fragment:B_,clipping_planes_pars_vertex:k_,clipping_planes_vertex:z_,color_fragment:V_,color_pars_fragment:H_,color_pars_vertex:G_,color_vertex:W_,common:X_,cube_uv_reflection_fragment:q_,defaultnormal_vertex:Y_,displacementmap_pars_vertex:Z_,displacementmap_vertex:K_,emissivemap_fragment:J_,emissivemap_pars_fragment:$_,colorspace_fragment:j_,colorspace_pars_fragment:Q_,envmap_fragment:e1,envmap_common_pars_fragment:t1,envmap_pars_fragment:n1,envmap_pars_vertex:i1,envmap_physical_pars_fragment:p1,envmap_vertex:s1,fog_vertex:r1,fog_pars_vertex:o1,fog_fragment:a1,fog_pars_fragment:c1,gradientmap_pars_fragment:l1,lightmap_pars_fragment:h1,lights_lambert_fragment:u1,lights_lambert_pars_fragment:f1,lights_pars_begin:d1,lights_toon_fragment:m1,lights_toon_pars_fragment:g1,lights_phong_fragment:x1,lights_phong_pars_fragment:y1,lights_physical_fragment:_1,lights_physical_pars_fragment:v1,lights_fragment_begin:b1,lights_fragment_maps:M1,lights_fragment_end:S1,logdepthbuf_fragment:w1,logdepthbuf_pars_fragment:T1,logdepthbuf_pars_vertex:A1,logdepthbuf_vertex:E1,map_fragment:R1,map_pars_fragment:C1,map_particle_fragment:I1,map_particle_pars_fragment:P1,metalnessmap_fragment:L1,metalnessmap_pars_fragment:D1,morphinstance_vertex:N1,morphcolor_vertex:U1,morphnormal_vertex:F1,morphtarget_pars_vertex:O1,morphtarget_vertex:B1,normal_fragment_begin:k1,normal_fragment_maps:z1,normal_pars_fragment:V1,normal_pars_vertex:H1,normal_vertex:G1,normalmap_pars_fragment:W1,clearcoat_normal_fragment_begin:X1,clearcoat_normal_fragment_maps:q1,clearcoat_pars_fragment:Y1,iridescence_pars_fragment:Z1,opaque_fragment:K1,packing:J1,premultiplied_alpha_fragment:$1,project_vertex:j1,dithering_fragment:Q1,dithering_pars_fragment:ev,roughnessmap_fragment:tv,roughnessmap_pars_fragment:nv,shadowmap_pars_fragment:iv,shadowmap_pars_vertex:sv,shadowmap_vertex:rv,shadowmask_pars_fragment:ov,skinbase_vertex:av,skinning_pars_vertex:cv,skinning_vertex:lv,skinnormal_vertex:hv,specularmap_fragment:uv,specularmap_pars_fragment:fv,tonemapping_fragment:dv,tonemapping_pars_fragment:pv,transmission_fragment:mv,transmission_pars_fragment:gv,uv_pars_fragment:xv,uv_pars_vertex:yv,uv_vertex:_v,worldpos_vertex:vv,background_vert:bv,background_frag:Mv,backgroundCube_vert:Sv,backgroundCube_frag:wv,cube_vert:Tv,cube_frag:Av,depth_vert:Ev,depth_frag:Rv,distanceRGBA_vert:Cv,distanceRGBA_frag:Iv,equirect_vert:Pv,equirect_frag:Lv,linedashed_vert:Dv,linedashed_frag:Nv,meshbasic_vert:Uv,meshbasic_frag:Fv,meshlambert_vert:Ov,meshlambert_frag:Bv,meshmatcap_vert:kv,meshmatcap_frag:zv,meshnormal_vert:Vv,meshnormal_frag:Hv,meshphong_vert:Gv,meshphong_frag:Wv,meshphysical_vert:Xv,meshphysical_frag:qv,meshtoon_vert:Yv,meshtoon_frag:Zv,points_vert:Kv,points_frag:Jv,shadow_vert:$v,shadow_frag:jv,sprite_vert:Qv,sprite_frag:eb},ve={common:{diffuse:{value:new Ue(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ke}},envmap:{envMap:{value:null},envMapRotation:{value:new Ke},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ke},normalScale:{value:new Ze(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ue(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ue(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0},uvTransform:{value:new Ke}},sprite:{diffuse:{value:new Ue(16777215)},opacity:{value:1},center:{value:new Ze(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}}},gi={basic:{uniforms:cn([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.fog]),vertexShader:Qe.meshbasic_vert,fragmentShader:Qe.meshbasic_frag},lambert:{uniforms:cn([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new Ue(0)}}]),vertexShader:Qe.meshlambert_vert,fragmentShader:Qe.meshlambert_frag},phong:{uniforms:cn([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new Ue(0)},specular:{value:new Ue(1118481)},shininess:{value:30}}]),vertexShader:Qe.meshphong_vert,fragmentShader:Qe.meshphong_frag},standard:{uniforms:cn([ve.common,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.roughnessmap,ve.metalnessmap,ve.fog,ve.lights,{emissive:{value:new Ue(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qe.meshphysical_vert,fragmentShader:Qe.meshphysical_frag},toon:{uniforms:cn([ve.common,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.gradientmap,ve.fog,ve.lights,{emissive:{value:new Ue(0)}}]),vertexShader:Qe.meshtoon_vert,fragmentShader:Qe.meshtoon_frag},matcap:{uniforms:cn([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,{matcap:{value:null}}]),vertexShader:Qe.meshmatcap_vert,fragmentShader:Qe.meshmatcap_frag},points:{uniforms:cn([ve.points,ve.fog]),vertexShader:Qe.points_vert,fragmentShader:Qe.points_frag},dashed:{uniforms:cn([ve.common,ve.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qe.linedashed_vert,fragmentShader:Qe.linedashed_frag},depth:{uniforms:cn([ve.common,ve.displacementmap]),vertexShader:Qe.depth_vert,fragmentShader:Qe.depth_frag},normal:{uniforms:cn([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,{opacity:{value:1}}]),vertexShader:Qe.meshnormal_vert,fragmentShader:Qe.meshnormal_frag},sprite:{uniforms:cn([ve.sprite,ve.fog]),vertexShader:Qe.sprite_vert,fragmentShader:Qe.sprite_frag},background:{uniforms:{uvTransform:{value:new Ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qe.background_vert,fragmentShader:Qe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ke}},vertexShader:Qe.backgroundCube_vert,fragmentShader:Qe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qe.cube_vert,fragmentShader:Qe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qe.equirect_vert,fragmentShader:Qe.equirect_frag},distanceRGBA:{uniforms:cn([ve.common,ve.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qe.distanceRGBA_vert,fragmentShader:Qe.distanceRGBA_frag},shadow:{uniforms:cn([ve.lights,ve.fog,{color:{value:new Ue(0)},opacity:{value:1}}]),vertexShader:Qe.shadow_vert,fragmentShader:Qe.shadow_frag}};gi.physical={uniforms:cn([gi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ke},clearcoatNormalScale:{value:new Ze(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ke},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ke},sheen:{value:0},sheenColor:{value:new Ue(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ke},transmissionSamplerSize:{value:new Ze},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ke},attenuationDistance:{value:0},attenuationColor:{value:new Ue(0)},specularColor:{value:new Ue(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ke},anisotropyVector:{value:new Ze},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ke}}]),vertexShader:Qe.meshphysical_vert,fragmentShader:Qe.meshphysical_frag};var uh={r:0,b:0,g:0},nr=new On,tb=new Je;function nb(n,e,t,i,s,r,o){let a=new Ue(0),c=r===!0?0:1,l,h,u=null,f=0,d=null;function g(v){let _=v.isScene===!0?v.background:null;return _&&_.isTexture&&(_=(v.backgroundBlurriness>0?t:e).get(_)),_}function x(v){let _=!1,b=g(v);b===null?p(a,c):b&&b.isColor&&(p(b,1),_=!0);let M=n.xr.getEnvironmentBlendMode();M==="additive"?i.buffers.color.setClear(0,0,0,1,o):M==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||_)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(v,_){let b=g(_);b&&(b.isCubeTexture||b.mapping===Na)?(h===void 0&&(h=new je(new hi(1,1,1),new In({name:"BackgroundCubeMaterial",uniforms:tr(gi.backgroundCube.uniforms),vertexShader:gi.backgroundCube.vertexShader,fragmentShader:gi.backgroundCube.fragmentShader,side:tn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(M,A,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),nr.copy(_.backgroundRotation),nr.x*=-1,nr.y*=-1,nr.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(nr.y*=-1,nr.z*=-1),h.material.uniforms.envMap.value=b,h.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(tb.makeRotationFromEuler(nr)),h.material.toneMapped=st.getTransfer(b.colorSpace)!==pt,(u!==b||f!==b.version||d!==n.toneMapping)&&(h.material.needsUpdate=!0,u=b,f=b.version,d=n.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new je(new Li(2,2),new In({name:"BackgroundMaterial",uniforms:tr(gi.background.uniforms),vertexShader:gi.background.vertexShader,fragmentShader:gi.background.fragmentShader,side:Kn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=st.getTransfer(b.colorSpace)!==pt,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(u!==b||f!==b.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,u=b,f=b.version,d=n.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function p(v,_){v.getRGB(uh,Sf(n)),i.buffers.color.setClear(uh.r,uh.g,uh.b,_,o)}function y(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,_=1){a.set(v),c=_,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,p(a,c)},render:x,addToRenderList:m,dispose:y}}function ib(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,o=!1;function a(w,I,L,D,B){let z=!1,P=u(D,L,I);r!==P&&(r=P,l(r.object)),z=d(w,D,L,B),z&&g(w,D,L,B),B!==null&&e.update(B,n.ELEMENT_ARRAY_BUFFER),(z||o)&&(o=!1,_(w,I,L,D),B!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(B).buffer))}function c(){return n.createVertexArray()}function l(w){return n.bindVertexArray(w)}function h(w){return n.deleteVertexArray(w)}function u(w,I,L){let D=L.wireframe===!0,B=i[w.id];B===void 0&&(B={},i[w.id]=B);let z=B[I.id];z===void 0&&(z={},B[I.id]=z);let P=z[D];return P===void 0&&(P=f(c()),z[D]=P),P}function f(w){let I=[],L=[],D=[];for(let B=0;B<t;B++)I[B]=0,L[B]=0,D[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:L,attributeDivisors:D,object:w,attributes:{},index:null}}function d(w,I,L,D){let B=r.attributes,z=I.attributes,P=0,V=L.getAttributes();for(let U in V)if(V[U].location>=0){let Z=B[U],fe=z[U];if(fe===void 0&&(U==="instanceMatrix"&&w.instanceMatrix&&(fe=w.instanceMatrix),U==="instanceColor"&&w.instanceColor&&(fe=w.instanceColor)),Z===void 0||Z.attribute!==fe||fe&&Z.data!==fe.data)return!0;P++}return r.attributesNum!==P||r.index!==D}function g(w,I,L,D){let B={},z=I.attributes,P=0,V=L.getAttributes();for(let U in V)if(V[U].location>=0){let Z=z[U];Z===void 0&&(U==="instanceMatrix"&&w.instanceMatrix&&(Z=w.instanceMatrix),U==="instanceColor"&&w.instanceColor&&(Z=w.instanceColor));let fe={};fe.attribute=Z,Z&&Z.data&&(fe.data=Z.data),B[U]=fe,P++}r.attributes=B,r.attributesNum=P,r.index=D}function x(){let w=r.newAttributes;for(let I=0,L=w.length;I<L;I++)w[I]=0}function m(w){p(w,0)}function p(w,I){let L=r.newAttributes,D=r.enabledAttributes,B=r.attributeDivisors;L[w]=1,D[w]===0&&(n.enableVertexAttribArray(w),D[w]=1),B[w]!==I&&(n.vertexAttribDivisor(w,I),B[w]=I)}function y(){let w=r.newAttributes,I=r.enabledAttributes;for(let L=0,D=I.length;L<D;L++)I[L]!==w[L]&&(n.disableVertexAttribArray(L),I[L]=0)}function v(w,I,L,D,B,z,P){P===!0?n.vertexAttribIPointer(w,I,L,B,z):n.vertexAttribPointer(w,I,L,D,B,z)}function _(w,I,L,D){x();let B=D.attributes,z=L.getAttributes(),P=I.defaultAttributeValues;for(let V in z){let U=z[V];if(U.location>=0){let X=B[V];if(X===void 0&&(V==="instanceMatrix"&&w.instanceMatrix&&(X=w.instanceMatrix),V==="instanceColor"&&w.instanceColor&&(X=w.instanceColor)),X!==void 0){let Z=X.normalized,fe=X.itemSize,me=e.get(X);if(me===void 0)continue;let we=me.buffer,De=me.type,Xe=me.bytesPerElement,$=De===n.INT||De===n.UNSIGNED_INT||X.gpuType===Rl;if(X.isInterleavedBufferAttribute){let ne=X.data,ae=ne.stride,Ce=X.offset;if(ne.isInstancedInterleavedBuffer){for(let ue=0;ue<U.locationSize;ue++)p(U.location+ue,ne.meshPerAttribute);w.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let ue=0;ue<U.locationSize;ue++)m(U.location+ue);n.bindBuffer(n.ARRAY_BUFFER,we);for(let ue=0;ue<U.locationSize;ue++)v(U.location+ue,fe/U.locationSize,De,Z,ae*Xe,(Ce+fe/U.locationSize*ue)*Xe,$)}else{if(X.isInstancedBufferAttribute){for(let ne=0;ne<U.locationSize;ne++)p(U.location+ne,X.meshPerAttribute);w.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let ne=0;ne<U.locationSize;ne++)m(U.location+ne);n.bindBuffer(n.ARRAY_BUFFER,we);for(let ne=0;ne<U.locationSize;ne++)v(U.location+ne,fe/U.locationSize,De,Z,fe*Xe,fe/U.locationSize*ne*Xe,$)}}else if(P!==void 0){let Z=P[V];if(Z!==void 0)switch(Z.length){case 2:n.vertexAttrib2fv(U.location,Z);break;case 3:n.vertexAttrib3fv(U.location,Z);break;case 4:n.vertexAttrib4fv(U.location,Z);break;default:n.vertexAttrib1fv(U.location,Z)}}}}y()}function b(){C();for(let w in i){let I=i[w];for(let L in I){let D=I[L];for(let B in D)h(D[B].object),delete D[B];delete I[L]}delete i[w]}}function M(w){if(i[w.id]===void 0)return;let I=i[w.id];for(let L in I){let D=I[L];for(let B in D)h(D[B].object),delete D[B];delete I[L]}delete i[w.id]}function A(w){for(let I in i){let L=i[I];if(L[w.id]===void 0)continue;let D=L[w.id];for(let B in D)h(D[B].object),delete D[B];delete L[w.id]}}function C(){S(),o=!0,r!==s&&(r=s,l(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:C,resetDefaultState:S,dispose:b,releaseStatesOfGeometry:M,releaseStatesOfProgram:A,initAttributes:x,enableAttribute:m,disableUnusedAttributes:y}}function sb(n,e,t){let i;function s(l){i=l}function r(l,h){n.drawArrays(i,l,h),t.update(h,i,1)}function o(l,h,u){u!==0&&(n.drawArraysInstanced(i,l,h,u),t.update(h,i,u))}function a(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];t.update(d,i,1)}function c(l,h,u,f){if(u===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<l.length;g++)o(l[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(i,l,0,h,0,f,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*f[x];t.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function rb(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let A=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(A){return!(A!==Ln&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){let C=A===ho&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==$n&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Bn&&!C)}function c(A){if(A==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),v=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),b=g>0,M=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:y,maxVaryings:v,maxFragmentUniforms:_,vertexTextures:b,maxSamples:M}}function ob(n){let e=this,t=null,i=0,s=!1,r=!1,o=new ri,a=new Ke,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||i!==0||s;return s=f,i=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,p=n.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{let y=r?0:i,v=y*4,_=p.clippingState||null;c.value=_,_=h(g,f,v,d);for(let b=0;b!==v;++b)_[b]=t[b];p.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,f,d,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=c.value,g!==!0||m===null){let p=d+x*4,y=f.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<p)&&(m=new Float32Array(p));for(let v=0,_=d;v!==x;++v,_+=4)o.copy(u[v]).applyMatrix4(y,a),o.normal.toArray(m,_),m[_+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function ab(n){let e=new WeakMap;function t(o,a){return a===Tl?o.mapping=js:a===Al&&(o.mapping=Qs),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Tl||a===Al)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new il(c.height);return l.fromEquirectangularTexture(n,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var go=4,xg=[.125,.215,.35,.446,.526,.582],rr=20,Ef=new Fi,yg=new Ue,Rf=null,Cf=0,If=0,Pf=!1,sr=(1+Math.sqrt(5))/2,mo=1/sr,_g=[new G(-sr,mo,0),new G(sr,mo,0),new G(-mo,0,sr),new G(mo,0,sr),new G(0,sr,-mo),new G(0,sr,mo),new G(-1,1,-1),new G(1,1,-1),new G(-1,1,1),new G(1,1,1)],cb=new G,yo=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100,r={}){let{size:o=256,position:a=cb}=r;Rf=this._renderer.getRenderTarget(),Cf=this._renderer.getActiveCubeFace(),If=this._renderer.getActiveMipmapLevel(),Pf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,i,s,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Mg(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=bg(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Rf,Cf,If),this._renderer.xr.enabled=Pf,e.scissorTest=!1,fh(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===js||e.mapping===Qs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Rf=this._renderer.getRenderTarget(),Cf=this._renderer.getActiveCubeFace(),If=this._renderer.getActiveMipmapLevel(),Pf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:jt,minFilter:jt,generateMipmaps:!1,type:ho,format:Ln,colorSpace:Qt,depthBuffer:!1},s=vg(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=vg(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=lb(r)),this._blurMaterial=hb(r,e,t)}return s}_compileMaterial(e){let t=new je(this._lodPlanes[0],e);this._renderer.compile(t,Ef)}_sceneToCubeUV(e,t,i,s,r){let c=new Zt(90,1,t,i),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(yg),u.toneMapping=ki,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let x=new Ft({name:"PMREM.Background",side:tn,depthWrite:!1,depthTest:!1}),m=new je(new hi,x),p=!1,y=e.background;y?y.isColor&&(x.color.copy(y),e.background=null,p=!0):(x.color.copy(yg),p=!0);for(let v=0;v<6;v++){let _=v%3;_===0?(c.up.set(0,l[v],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[v],r.y,r.z)):_===1?(c.up.set(0,0,l[v]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[v],r.z)):(c.up.set(0,l[v],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[v]));let b=this._cubeSize;fh(s,_*b,v>2?b:0,b,b),u.setRenderTarget(s),p&&u.render(m,c),u.render(e,c)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=d,u.autoClear=f,e.background=y}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===js||e.mapping===Qs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Mg()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=bg());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new je(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;fh(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(o,Ef)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=_g[(s-r-1)%_g.length];this._blur(e,r-1,r,o,a)}t.autoClear=i}_blur(e,t,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,s,"latitudinal",r),this._halfBlur(o,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new je(this._lodPlanes[s],l),f=l.uniforms,d=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*rr-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):rr;m>rr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${rr}`);let p=[],y=0;for(let A=0;A<rr;++A){let C=A/x,S=Math.exp(-C*C/2);p.push(S),A===0?y+=S:A<m&&(y+=2*S)}for(let A=0;A<p.length;A++)p[A]=p[A]/y;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:v}=this;f.dTheta.value=g,f.mipInt.value=v-i;let _=this._sizeLods[s],b=3*_*(s>v-go?s-v+go:0),M=4*(this._cubeSize-_);fh(t,b,M,3*_,2*_),c.setRenderTarget(t),c.render(u,Ef)}};function lb(n){let e=[],t=[],i=[],s=n,r=n-go+1+xg.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let c=1/a;o>n-go?c=xg[o-n+go-1]:o===0&&(c=0),i.push(c);let l=1/(a-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,x=3,m=2,p=1,y=new Float32Array(x*g*d),v=new Float32Array(m*g*d),_=new Float32Array(p*g*d);for(let M=0;M<d;M++){let A=M%3*2/3-1,C=M>2?0:-1,S=[A,C,0,A+2/3,C,0,A+2/3,C+1,0,A,C,0,A+2/3,C+1,0,A,C+1,0];y.set(S,x*g*M),v.set(f,m*g*M);let w=[M,M,M,M,M,M];_.set(w,p*g*M)}let b=new Kt;b.setAttribute("position",new Dt(y,x)),b.setAttribute("uv",new Dt(v,m)),b.setAttribute("faceIndex",new Dt(_,p)),e.push(b),s>go&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function vg(n,e,t){let i=new li(n,e,t);return i.texture.mapping=Na,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function fh(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function hb(n,e,t){let i=new Float32Array(rr),s=new G(0,1,0);return new In({name:"SphericalGaussianBlur",defines:{n:rr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Vf(),fragmentShader:`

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
		`,blending:Bi,depthTest:!1,depthWrite:!1})}function bg(){return new In({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Vf(),fragmentShader:`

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
		`,blending:Bi,depthTest:!1,depthWrite:!1})}function Mg(){return new In({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Vf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Bi,depthTest:!1,depthWrite:!1})}function Vf(){return`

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
	`}function ub(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let c=a.mapping,l=c===Tl||c===Al,h=c===js||c===Qs;if(l||h){let u=e.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new yo(n)),u=l?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return l&&d&&d.height>0||h&&d&&s(d)?(t===null&&(t=new yo(n)),u=l?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function fb(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&$r("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function db(n,e,t,i){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(e.remove(d),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function c(u){let f=u.attributes;for(let d in f)e.update(f[d],n.ARRAY_BUFFER)}function l(u){let f=[],d=u.index,g=u.attributes.position,x=0;if(d!==null){let y=d.array;x=d.version;for(let v=0,_=y.length;v<_;v+=3){let b=y[v+0],M=y[v+1],A=y[v+2];f.push(b,M,M,A,A,b)}}else if(g!==void 0){let y=g.array;x=g.version;for(let v=0,_=y.length/3-1;v<_;v+=3){let b=v+0,M=v+1,A=v+2;f.push(b,M,M,A,A,b)}}else return;let m=new(Mf(f)?da:fa)(f,1);m.version=x;let p=r.get(u);p&&e.remove(p),r.set(u,m)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function pb(n,e,t){let i;function s(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,d){n.drawElements(i,d,r,f*o),t.update(d,i,1)}function l(f,d,g){g!==0&&(n.drawElementsInstanced(i,d,r,f*o,g),t.update(d,i,g))}function h(f,d,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];t.update(m,i,1)}function u(f,d,g,x){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)l(f[p]/o,d[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(i,d,0,r,f,0,x,0,g);let p=0;for(let y=0;y<g;y++)p+=d[y]*x[y];t.update(p,i,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function mb(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function gb(n,e,t){let i=new WeakMap,s=new ft;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=i.get(a);if(f===void 0||f.count!==u){let S=function(){A.dispose(),i.delete(a),a.removeEventListener("dispose",S)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],v=0;d===!0&&(v=1),g===!0&&(v=2),x===!0&&(v=3);let _=a.attributes.position.count*v,b=1;_>e.maxTextureSize&&(b=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let M=new Float32Array(_*b*4*u),A=new ha(M,_,b,u);A.type=Bn,A.needsUpdate=!0;let C=v*4;for(let w=0;w<u;w++){let I=m[w],L=p[w],D=y[w],B=_*b*4*w;for(let z=0;z<I.count;z++){let P=z*C;d===!0&&(s.fromBufferAttribute(I,z),M[B+P+0]=s.x,M[B+P+1]=s.y,M[B+P+2]=s.z,M[B+P+3]=0),g===!0&&(s.fromBufferAttribute(L,z),M[B+P+4]=s.x,M[B+P+5]=s.y,M[B+P+6]=s.z,M[B+P+7]=0),x===!0&&(s.fromBufferAttribute(D,z),M[B+P+8]=s.x,M[B+P+9]=s.y,M[B+P+10]=s.z,M[B+P+11]=D.itemSize===4?s.w:1)}}f={count:u,texture:A,size:new Ze(_,b)},i.set(a,f),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let d=0;for(let x=0;x<l.length;x++)d+=l[x];let g=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(n,"morphTargetBaseInfluence",g),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function xb(n,e,t,i){let s=new WeakMap;function r(c){let l=i.render.frame,h=c.geometry,u=e.get(c,h);if(s.get(u)!==l&&(e.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return u}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var Vg=new Vt,Sg=new Ma(1,1),Hg=new ha,Gg=new tl,Wg=new ma,wg=[],Tg=[],Ag=new Float32Array(16),Eg=new Float32Array(9),Rg=new Float32Array(4);function _o(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=wg[s];if(r===void 0&&(r=new Float32Array(s),wg[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function Ht(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Gt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function mh(n,e){let t=Tg[e];t===void 0&&(t=new Int32Array(e),Tg[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function yb(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function _b(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ht(t,e))return;n.uniform2fv(this.addr,e),Gt(t,e)}}function vb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ht(t,e))return;n.uniform3fv(this.addr,e),Gt(t,e)}}function bb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ht(t,e))return;n.uniform4fv(this.addr,e),Gt(t,e)}}function Mb(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ht(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Gt(t,e)}else{if(Ht(t,i))return;Rg.set(i),n.uniformMatrix2fv(this.addr,!1,Rg),Gt(t,i)}}function Sb(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ht(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Gt(t,e)}else{if(Ht(t,i))return;Eg.set(i),n.uniformMatrix3fv(this.addr,!1,Eg),Gt(t,i)}}function wb(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ht(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Gt(t,e)}else{if(Ht(t,i))return;Ag.set(i),n.uniformMatrix4fv(this.addr,!1,Ag),Gt(t,i)}}function Tb(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Ab(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ht(t,e))return;n.uniform2iv(this.addr,e),Gt(t,e)}}function Eb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ht(t,e))return;n.uniform3iv(this.addr,e),Gt(t,e)}}function Rb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ht(t,e))return;n.uniform4iv(this.addr,e),Gt(t,e)}}function Cb(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Ib(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ht(t,e))return;n.uniform2uiv(this.addr,e),Gt(t,e)}}function Pb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ht(t,e))return;n.uniform3uiv(this.addr,e),Gt(t,e)}}function Lb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ht(t,e))return;n.uniform4uiv(this.addr,e),Gt(t,e)}}function Db(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Sg.compareFunction=xf,r=Sg):r=Vg,t.setTexture2D(e||r,s)}function Nb(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Gg,s)}function Ub(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||Wg,s)}function Fb(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Hg,s)}function Ob(n){switch(n){case 5126:return yb;case 35664:return _b;case 35665:return vb;case 35666:return bb;case 35674:return Mb;case 35675:return Sb;case 35676:return wb;case 5124:case 35670:return Tb;case 35667:case 35671:return Ab;case 35668:case 35672:return Eb;case 35669:case 35673:return Rb;case 5125:return Cb;case 36294:return Ib;case 36295:return Pb;case 36296:return Lb;case 35678:case 36198:case 36298:case 36306:case 35682:return Db;case 35679:case 36299:case 36307:return Nb;case 35680:case 36300:case 36308:case 36293:return Ub;case 36289:case 36303:case 36311:case 36292:return Fb}}function Bb(n,e){n.uniform1fv(this.addr,e)}function kb(n,e){let t=_o(e,this.size,2);n.uniform2fv(this.addr,t)}function zb(n,e){let t=_o(e,this.size,3);n.uniform3fv(this.addr,t)}function Vb(n,e){let t=_o(e,this.size,4);n.uniform4fv(this.addr,t)}function Hb(n,e){let t=_o(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Gb(n,e){let t=_o(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Wb(n,e){let t=_o(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Xb(n,e){n.uniform1iv(this.addr,e)}function qb(n,e){n.uniform2iv(this.addr,e)}function Yb(n,e){n.uniform3iv(this.addr,e)}function Zb(n,e){n.uniform4iv(this.addr,e)}function Kb(n,e){n.uniform1uiv(this.addr,e)}function Jb(n,e){n.uniform2uiv(this.addr,e)}function $b(n,e){n.uniform3uiv(this.addr,e)}function jb(n,e){n.uniform4uiv(this.addr,e)}function Qb(n,e,t){let i=this.cache,s=e.length,r=mh(t,s);Ht(i,r)||(n.uniform1iv(this.addr,r),Gt(i,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Vg,r[o])}function eM(n,e,t){let i=this.cache,s=e.length,r=mh(t,s);Ht(i,r)||(n.uniform1iv(this.addr,r),Gt(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Gg,r[o])}function tM(n,e,t){let i=this.cache,s=e.length,r=mh(t,s);Ht(i,r)||(n.uniform1iv(this.addr,r),Gt(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Wg,r[o])}function nM(n,e,t){let i=this.cache,s=e.length,r=mh(t,s);Ht(i,r)||(n.uniform1iv(this.addr,r),Gt(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Hg,r[o])}function iM(n){switch(n){case 5126:return Bb;case 35664:return kb;case 35665:return zb;case 35666:return Vb;case 35674:return Hb;case 35675:return Gb;case 35676:return Wb;case 5124:case 35670:return Xb;case 35667:case 35671:return qb;case 35668:case 35672:return Yb;case 35669:case 35673:return Zb;case 5125:return Kb;case 36294:return Jb;case 36295:return $b;case 36296:return jb;case 35678:case 36198:case 36298:case 36306:case 35682:return Qb;case 35679:case 36299:case 36307:return eM;case 35680:case 36300:case 36308:case 36293:return tM;case 36289:case 36303:case 36311:case 36292:return nM}}var Df=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Ob(t.type)}},Nf=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=iM(t.type)}},Uf=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},Lf=/(\w+)(\])?(\[|\.)?/g;function Cg(n,e){n.seq.push(e),n.map[e.id]=e}function sM(n,e,t){let i=n.name,s=i.length;for(Lf.lastIndex=0;;){let r=Lf.exec(i),o=Lf.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Cg(t,l===void 0?new Df(a,n,e):new Nf(a,n,e));break}else{let u=t.map[a];u===void 0&&(u=new Uf(a),Cg(t,u)),t=u}}}var xo=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);sM(r,o,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function Ig(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var rM=37297,oM=0;function aM(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var Pg=new Ke;function cM(n){st._getMatrix(Pg,st.workingColorSpace,n);let e=`mat3( ${Pg.elements.map(t=>t.toFixed(4))} )`;switch(st.getTransfer(n)){case ca:return[e,"LinearTransferOETF"];case pt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Lg(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+aM(n.getShaderSource(e),a)}else return r}function lM(n,e){let t=cM(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function hM(n,e){let t;switch(e){case Gm:t="Linear";break;case Wm:t="Reinhard";break;case Xm:t="Cineon";break;case qm:t="ACESFilmic";break;case Zm:t="AgX";break;case Km:t="Neutral";break;case Ym:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var dh=new G;function uM(){st.getLuminanceCoefficients(dh);let n=dh.x.toFixed(4),e=dh.y.toFixed(4),t=dh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function fM(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(za).join(`
`)}function dM(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function pM(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function za(n){return n!==""}function Dg(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Ng(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var mM=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ff(n){return n.replace(mM,xM)}var gM=new Map;function xM(n,e){let t=Qe[e];if(t===void 0){let i=gM.get(e);if(i!==void 0)t=Qe[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Ff(t)}var yM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ug(n){return n.replace(yM,_M)}function _M(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Fg(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function vM(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===sf?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Mm?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===mi&&(e="SHADOWMAP_TYPE_VSM"),e}function bM(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case js:case Qs:e="ENVMAP_TYPE_CUBE";break;case Na:e="ENVMAP_TYPE_CUBE_UV";break}return e}function MM(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Qs:e="ENVMAP_MODE_REFRACTION";break}return e}function SM(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case wl:e="ENVMAP_BLENDING_MULTIPLY";break;case Vm:e="ENVMAP_BLENDING_MIX";break;case Hm:e="ENVMAP_BLENDING_ADD";break}return e}function wM(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function TM(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=vM(t),l=bM(t),h=MM(t),u=SM(t),f=wM(t),d=fM(t),g=dM(r),x=s.createProgram(),m,p,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(za).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(za).join(`
`),p.length>0&&(p+=`
`)):(m=[Fg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(za).join(`
`),p=[Fg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ki?"#define TONE_MAPPING":"",t.toneMapping!==ki?Qe.tonemapping_pars_fragment:"",t.toneMapping!==ki?hM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Qe.colorspace_pars_fragment,lM("linearToOutputTexel",t.outputColorSpace),uM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(za).join(`
`)),o=Ff(o),o=Dg(o,t),o=Ng(o,t),a=Ff(a),a=Dg(a,t),a=Ng(a,t),o=Ug(o),a=Ug(a),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===_f?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===_f?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=y+m+o,_=y+p+a,b=Ig(s,s.VERTEX_SHADER,v),M=Ig(s,s.FRAGMENT_SHADER,_);s.attachShader(x,b),s.attachShader(x,M),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function A(I){if(n.debug.checkShaderErrors){let L=s.getProgramInfoLog(x)||"",D=s.getShaderInfoLog(b)||"",B=s.getShaderInfoLog(M)||"",z=L.trim(),P=D.trim(),V=B.trim(),U=!0,X=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(U=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,b,M);else{let Z=Lg(s,b,"vertex"),fe=Lg(s,M,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+z+`
`+Z+`
`+fe)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):(P===""||V==="")&&(X=!1);X&&(I.diagnostics={runnable:U,programLog:z,vertexShader:{log:P,prefix:m},fragmentShader:{log:V,prefix:p}})}s.deleteShader(b),s.deleteShader(M),C=new xo(s,x),S=pM(s,x)}let C;this.getUniforms=function(){return C===void 0&&A(this),C};let S;this.getAttributes=function(){return S===void 0&&A(this),S};let w=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=s.getProgramParameter(x,rM)),w},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=oM++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=b,this.fragmentShader=M,this}var AM=0,Of=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Bf(e),t.set(e,i)),i}},Bf=class{constructor(e){this.id=AM++,this.code=e,this.usedTimes=0}};function EM(n,e,t,i,s,r,o){let a=new ua,c=new Of,l=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(S){return l.add(S),S===0?"uv":`uv${S}`}function m(S,w,I,L,D){let B=L.fog,z=D.geometry,P=S.isMeshStandardMaterial?L.environment:null,V=(S.isMeshStandardMaterial?t:e).get(S.envMap||P),U=V&&V.mapping===Na?V.image.height:null,X=g[S.type];S.precision!==null&&(d=s.getMaxPrecision(S.precision),d!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",d,"instead."));let Z=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,fe=Z!==void 0?Z.length:0,me=0;z.morphAttributes.position!==void 0&&(me=1),z.morphAttributes.normal!==void 0&&(me=2),z.morphAttributes.color!==void 0&&(me=3);let we,De,Xe,$;if(X){let ct=gi[X];we=ct.vertexShader,De=ct.fragmentShader}else we=S.vertexShader,De=S.fragmentShader,c.update(S),Xe=c.getVertexShaderID(S),$=c.getFragmentShaderID(S);let ne=n.getRenderTarget(),ae=n.state.buffers.depth.getReversed(),Ce=D.isInstancedMesh===!0,ue=D.isBatchedMesh===!0,Ne=!!S.map,Ye=!!S.matcap,O=!!V,et=!!S.aoMap,Be=!!S.lightMap,Te=!!S.bumpMap,be=!!S.normalMap,lt=!!S.displacementMap,Ae=!!S.emissiveMap,Ve=!!S.metalnessMap,ge=!!S.roughnessMap,We=S.anisotropy>0,R=S.clearcoat>0,T=S.dispersion>0,H=S.iridescence>0,J=S.sheen>0,ie=S.transmission>0,K=We&&!!S.anisotropyMap,Ie=R&&!!S.clearcoatMap,le=R&&!!S.clearcoatNormalMap,ye=R&&!!S.clearcoatRoughnessMap,pe=H&&!!S.iridescenceMap,ce=H&&!!S.iridescenceThicknessMap,xe=J&&!!S.sheenColorMap,Le=J&&!!S.sheenRoughnessMap,Se=!!S.specularMap,F=!!S.specularColorMap,j=!!S.specularIntensityMap,k=ie&&!!S.transmissionMap,se=ie&&!!S.thicknessMap,he=!!S.gradientMap,_e=!!S.alphaMap,oe=S.alphaTest>0,re=!!S.alphaHash,Re=!!S.extensions,Ge=ki;S.toneMapped&&(ne===null||ne.isXRRenderTarget===!0)&&(Ge=n.toneMapping);let ht={shaderID:X,shaderType:S.type,shaderName:S.name,vertexShader:we,fragmentShader:De,defines:S.defines,customVertexShaderID:Xe,customFragmentShaderID:$,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:d,batching:ue,batchingColor:ue&&D._colorsTexture!==null,instancing:Ce,instancingColor:Ce&&D.instanceColor!==null,instancingMorph:Ce&&D.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:ne===null?n.outputColorSpace:ne.isXRRenderTarget===!0?ne.texture.colorSpace:Qt,alphaToCoverage:!!S.alphaToCoverage,map:Ne,matcap:Ye,envMap:O,envMapMode:O&&V.mapping,envMapCubeUVHeight:U,aoMap:et,lightMap:Be,bumpMap:Te,normalMap:be,displacementMap:f&&lt,emissiveMap:Ae,normalMapObjectSpace:be&&S.normalMapType===ig,normalMapTangentSpace:be&&S.normalMapType===hh,metalnessMap:Ve,roughnessMap:ge,anisotropy:We,anisotropyMap:K,clearcoat:R,clearcoatMap:Ie,clearcoatNormalMap:le,clearcoatRoughnessMap:ye,dispersion:T,iridescence:H,iridescenceMap:pe,iridescenceThicknessMap:ce,sheen:J,sheenColorMap:xe,sheenRoughnessMap:Le,specularMap:Se,specularColorMap:F,specularIntensityMap:j,transmission:ie,transmissionMap:k,thicknessMap:se,gradientMap:he,opaque:S.transparent===!1&&S.blending===zs&&S.alphaToCoverage===!1,alphaMap:_e,alphaTest:oe,alphaHash:re,combine:S.combine,mapUv:Ne&&x(S.map.channel),aoMapUv:et&&x(S.aoMap.channel),lightMapUv:Be&&x(S.lightMap.channel),bumpMapUv:Te&&x(S.bumpMap.channel),normalMapUv:be&&x(S.normalMap.channel),displacementMapUv:lt&&x(S.displacementMap.channel),emissiveMapUv:Ae&&x(S.emissiveMap.channel),metalnessMapUv:Ve&&x(S.metalnessMap.channel),roughnessMapUv:ge&&x(S.roughnessMap.channel),anisotropyMapUv:K&&x(S.anisotropyMap.channel),clearcoatMapUv:Ie&&x(S.clearcoatMap.channel),clearcoatNormalMapUv:le&&x(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ye&&x(S.clearcoatRoughnessMap.channel),iridescenceMapUv:pe&&x(S.iridescenceMap.channel),iridescenceThicknessMapUv:ce&&x(S.iridescenceThicknessMap.channel),sheenColorMapUv:xe&&x(S.sheenColorMap.channel),sheenRoughnessMapUv:Le&&x(S.sheenRoughnessMap.channel),specularMapUv:Se&&x(S.specularMap.channel),specularColorMapUv:F&&x(S.specularColorMap.channel),specularIntensityMapUv:j&&x(S.specularIntensityMap.channel),transmissionMapUv:k&&x(S.transmissionMap.channel),thicknessMapUv:se&&x(S.thicknessMap.channel),alphaMapUv:_e&&x(S.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(be||We),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!z.attributes.uv&&(Ne||_e),fog:!!B,useFog:S.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ae,skinning:D.isSkinnedMesh===!0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:fe,morphTextureStride:me,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:n.shadowMap.enabled&&I.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ge,decodeVideoTexture:Ne&&S.map.isVideoTexture===!0&&st.getTransfer(S.map.colorSpace)===pt,decodeVideoTextureEmissive:Ae&&S.emissiveMap.isVideoTexture===!0&&st.getTransfer(S.emissiveMap.colorSpace)===pt,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Mn,flipSided:S.side===tn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Re&&S.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Re&&S.extensions.multiDraw===!0||ue)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return ht.vertexUv1s=l.has(1),ht.vertexUv2s=l.has(2),ht.vertexUv3s=l.has(3),l.clear(),ht}function p(S){let w=[];if(S.shaderID?w.push(S.shaderID):(w.push(S.customVertexShaderID),w.push(S.customFragmentShaderID)),S.defines!==void 0)for(let I in S.defines)w.push(I),w.push(S.defines[I]);return S.isRawShaderMaterial===!1&&(y(w,S),v(w,S),w.push(n.outputColorSpace)),w.push(S.customProgramCacheKey),w.join()}function y(S,w){S.push(w.precision),S.push(w.outputColorSpace),S.push(w.envMapMode),S.push(w.envMapCubeUVHeight),S.push(w.mapUv),S.push(w.alphaMapUv),S.push(w.lightMapUv),S.push(w.aoMapUv),S.push(w.bumpMapUv),S.push(w.normalMapUv),S.push(w.displacementMapUv),S.push(w.emissiveMapUv),S.push(w.metalnessMapUv),S.push(w.roughnessMapUv),S.push(w.anisotropyMapUv),S.push(w.clearcoatMapUv),S.push(w.clearcoatNormalMapUv),S.push(w.clearcoatRoughnessMapUv),S.push(w.iridescenceMapUv),S.push(w.iridescenceThicknessMapUv),S.push(w.sheenColorMapUv),S.push(w.sheenRoughnessMapUv),S.push(w.specularMapUv),S.push(w.specularColorMapUv),S.push(w.specularIntensityMapUv),S.push(w.transmissionMapUv),S.push(w.thicknessMapUv),S.push(w.combine),S.push(w.fogExp2),S.push(w.sizeAttenuation),S.push(w.morphTargetsCount),S.push(w.morphAttributeCount),S.push(w.numDirLights),S.push(w.numPointLights),S.push(w.numSpotLights),S.push(w.numSpotLightMaps),S.push(w.numHemiLights),S.push(w.numRectAreaLights),S.push(w.numDirLightShadows),S.push(w.numPointLightShadows),S.push(w.numSpotLightShadows),S.push(w.numSpotLightShadowsWithMaps),S.push(w.numLightProbes),S.push(w.shadowMapType),S.push(w.toneMapping),S.push(w.numClippingPlanes),S.push(w.numClipIntersection),S.push(w.depthPacking)}function v(S,w){a.disableAll(),w.supportsVertexTextures&&a.enable(0),w.instancing&&a.enable(1),w.instancingColor&&a.enable(2),w.instancingMorph&&a.enable(3),w.matcap&&a.enable(4),w.envMap&&a.enable(5),w.normalMapObjectSpace&&a.enable(6),w.normalMapTangentSpace&&a.enable(7),w.clearcoat&&a.enable(8),w.iridescence&&a.enable(9),w.alphaTest&&a.enable(10),w.vertexColors&&a.enable(11),w.vertexAlphas&&a.enable(12),w.vertexUv1s&&a.enable(13),w.vertexUv2s&&a.enable(14),w.vertexUv3s&&a.enable(15),w.vertexTangents&&a.enable(16),w.anisotropy&&a.enable(17),w.alphaHash&&a.enable(18),w.batching&&a.enable(19),w.dispersion&&a.enable(20),w.batchingColor&&a.enable(21),w.gradientMap&&a.enable(22),S.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),S.push(a.mask)}function _(S){let w=g[S.type],I;if(w){let L=gi[w];I=pg.clone(L.uniforms)}else I=S.uniforms;return I}function b(S,w){let I;for(let L=0,D=h.length;L<D;L++){let B=h[L];if(B.cacheKey===w){I=B,++I.usedTimes;break}}return I===void 0&&(I=new TM(n,w,S,r),h.push(I)),I}function M(S){if(--S.usedTimes===0){let w=h.indexOf(S);h[w]=h[h.length-1],h.pop(),S.destroy()}}function A(S){c.remove(S)}function C(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:_,acquireProgram:b,releaseProgram:M,releaseShaderCache:A,programs:h,dispose:C}}function RM(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function CM(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Og(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Bg(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(u,f,d,g,x,m){let p=n[e];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},n[e]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=x,p.group=m),e++,p}function a(u,f,d,g,x,m){let p=o(u,f,d,g,x,m);d.transmission>0?i.push(p):d.transparent===!0?s.push(p):t.push(p)}function c(u,f,d,g,x,m){let p=o(u,f,d,g,x,m);d.transmission>0?i.unshift(p):d.transparent===!0?s.unshift(p):t.unshift(p)}function l(u,f){t.length>1&&t.sort(u||CM),i.length>1&&i.sort(f||Og),s.length>1&&s.sort(f||Og)}function h(){for(let u=e,f=n.length;u<f;u++){let d=n[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function IM(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new Bg,n.set(i,[o])):s>=r.length?(o=new Bg,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function PM(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new G,color:new Ue};break;case"SpotLight":t={position:new G,direction:new G,color:new Ue,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new G,color:new Ue,distance:0,decay:0};break;case"HemisphereLight":t={direction:new G,skyColor:new Ue,groundColor:new Ue};break;case"RectAreaLight":t={color:new Ue,position:new G,halfWidth:new G,halfHeight:new G};break}return n[e.id]=t,t}}}function LM(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ze};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ze};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ze,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var DM=0;function NM(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function UM(n){let e=new PM,t=LM(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new G);let s=new G,r=new Je,o=new Je;function a(l){let h=0,u=0,f=0;for(let S=0;S<9;S++)i.probe[S].set(0,0,0);let d=0,g=0,x=0,m=0,p=0,y=0,v=0,_=0,b=0,M=0,A=0;l.sort(NM);for(let S=0,w=l.length;S<w;S++){let I=l[S],L=I.color,D=I.intensity,B=I.distance,z=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)h+=L.r*D,u+=L.g*D,f+=L.b*D;else if(I.isLightProbe){for(let P=0;P<9;P++)i.probe[P].addScaledVector(I.sh.coefficients[P],D);A++}else if(I.isDirectionalLight){let P=e.get(I);if(P.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let V=I.shadow,U=t.get(I);U.shadowIntensity=V.intensity,U.shadowBias=V.bias,U.shadowNormalBias=V.normalBias,U.shadowRadius=V.radius,U.shadowMapSize=V.mapSize,i.directionalShadow[d]=U,i.directionalShadowMap[d]=z,i.directionalShadowMatrix[d]=I.shadow.matrix,y++}i.directional[d]=P,d++}else if(I.isSpotLight){let P=e.get(I);P.position.setFromMatrixPosition(I.matrixWorld),P.color.copy(L).multiplyScalar(D),P.distance=B,P.coneCos=Math.cos(I.angle),P.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),P.decay=I.decay,i.spot[x]=P;let V=I.shadow;if(I.map&&(i.spotLightMap[b]=I.map,b++,V.updateMatrices(I),I.castShadow&&M++),i.spotLightMatrix[x]=V.matrix,I.castShadow){let U=t.get(I);U.shadowIntensity=V.intensity,U.shadowBias=V.bias,U.shadowNormalBias=V.normalBias,U.shadowRadius=V.radius,U.shadowMapSize=V.mapSize,i.spotShadow[x]=U,i.spotShadowMap[x]=z,_++}x++}else if(I.isRectAreaLight){let P=e.get(I);P.color.copy(L).multiplyScalar(D),P.halfWidth.set(I.width*.5,0,0),P.halfHeight.set(0,I.height*.5,0),i.rectArea[m]=P,m++}else if(I.isPointLight){let P=e.get(I);if(P.color.copy(I.color).multiplyScalar(I.intensity),P.distance=I.distance,P.decay=I.decay,I.castShadow){let V=I.shadow,U=t.get(I);U.shadowIntensity=V.intensity,U.shadowBias=V.bias,U.shadowNormalBias=V.normalBias,U.shadowRadius=V.radius,U.shadowMapSize=V.mapSize,U.shadowCameraNear=V.camera.near,U.shadowCameraFar=V.camera.far,i.pointShadow[g]=U,i.pointShadowMap[g]=z,i.pointShadowMatrix[g]=I.shadow.matrix,v++}i.point[g]=P,g++}else if(I.isHemisphereLight){let P=e.get(I);P.skyColor.copy(I.color).multiplyScalar(D),P.groundColor.copy(I.groundColor).multiplyScalar(D),i.hemi[p]=P,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ve.LTC_FLOAT_1,i.rectAreaLTC2=ve.LTC_FLOAT_2):(i.rectAreaLTC1=ve.LTC_HALF_1,i.rectAreaLTC2=ve.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;let C=i.hash;(C.directionalLength!==d||C.pointLength!==g||C.spotLength!==x||C.rectAreaLength!==m||C.hemiLength!==p||C.numDirectionalShadows!==y||C.numPointShadows!==v||C.numSpotShadows!==_||C.numSpotMaps!==b||C.numLightProbes!==A)&&(i.directional.length=d,i.spot.length=x,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.pointShadow.length=v,i.pointShadowMap.length=v,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=y,i.pointShadowMatrix.length=v,i.spotLightMatrix.length=_+b-M,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=M,i.numLightProbes=A,C.directionalLength=d,C.pointLength=g,C.spotLength=x,C.rectAreaLength=m,C.hemiLength=p,C.numDirectionalShadows=y,C.numPointShadows=v,C.numSpotShadows=_,C.numSpotMaps=b,C.numLightProbes=A,i.version=DM++)}function c(l,h){let u=0,f=0,d=0,g=0,x=0,m=h.matrixWorldInverse;for(let p=0,y=l.length;p<y;p++){let v=l[p];if(v.isDirectionalLight){let _=i.directional[u];_.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),u++}else if(v.isSpotLight){let _=i.spot[d];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),d++}else if(v.isRectAreaLight){let _=i.rectArea[g];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),o.identity(),r.copy(v.matrixWorld),r.premultiply(m),o.extractRotation(r),_.halfWidth.set(v.width*.5,0,0),_.halfHeight.set(0,v.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),g++}else if(v.isPointLight){let _=i.point[f];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),f++}else if(v.isHemisphereLight){let _=i.hemi[x];_.direction.setFromMatrixPosition(v.matrixWorld),_.direction.transformDirection(m),x++}}}return{setup:a,setupView:c,state:i}}function kg(n){let e=new UM(n),t=[],i=[];function s(h){l.camera=h,t.length=0,i.length=0}function r(h){t.push(h)}function o(h){i.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function FM(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new kg(n),e.set(s,[a])):r>=o.length?(a=new kg(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var OM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,BM=`uniform sampler2D shadow_pass;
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
}`;function kM(n,e,t){let i=new io,s=new Ze,r=new Ze,o=new ft,a=new al({depthPacking:ng}),c=new cl,l={},h=t.maxTextureSize,u={[Kn]:tn,[tn]:Kn,[Mn]:Mn},f=new In({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ze},radius:{value:4}},vertexShader:OM,fragmentShader:BM}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new Kt;g.setAttribute("position",new Dt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new je(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=sf;let p=this.type;this.render=function(M,A,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;let S=n.getRenderTarget(),w=n.getActiveCubeFace(),I=n.getActiveMipmapLevel(),L=n.state;L.setBlending(Bi),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let D=p!==mi&&this.type===mi,B=p===mi&&this.type!==mi;for(let z=0,P=M.length;z<P;z++){let V=M[z],U=V.shadow;if(U===void 0){console.warn("THREE.WebGLShadowMap:",V,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;s.copy(U.mapSize);let X=U.getFrameExtents();if(s.multiply(X),r.copy(U.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/X.x),s.x=r.x*X.x,U.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/X.y),s.y=r.y*X.y,U.mapSize.y=r.y)),U.map===null||D===!0||B===!0){let fe=this.type!==mi?{minFilter:$t,magFilter:$t}:{};U.map!==null&&U.map.dispose(),U.map=new li(s.x,s.y,fe),U.map.texture.name=V.name+".shadowMap",U.camera.updateProjectionMatrix()}n.setRenderTarget(U.map),n.clear();let Z=U.getViewportCount();for(let fe=0;fe<Z;fe++){let me=U.getViewport(fe);o.set(r.x*me.x,r.y*me.y,r.x*me.z,r.y*me.w),L.viewport(o),U.updateMatrices(V,fe),i=U.getFrustum(),_(A,C,U.camera,V,this.type)}U.isPointLightShadow!==!0&&this.type===mi&&y(U,C),U.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(S,w,I)};function y(M,A){let C=e.update(x);f.defines.VSM_SAMPLES!==M.blurSamples&&(f.defines.VSM_SAMPLES=M.blurSamples,d.defines.VSM_SAMPLES=M.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new li(s.x,s.y)),f.uniforms.shadow_pass.value=M.map.texture,f.uniforms.resolution.value=M.mapSize,f.uniforms.radius.value=M.radius,n.setRenderTarget(M.mapPass),n.clear(),n.renderBufferDirect(A,null,C,f,x,null),d.uniforms.shadow_pass.value=M.mapPass.texture,d.uniforms.resolution.value=M.mapSize,d.uniforms.radius.value=M.radius,n.setRenderTarget(M.map),n.clear(),n.renderBufferDirect(A,null,C,d,x,null)}function v(M,A,C,S){let w=null,I=C.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(I!==void 0)w=I;else if(w=C.isPointLight===!0?c:a,n.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){let L=w.uuid,D=A.uuid,B=l[L];B===void 0&&(B={},l[L]=B);let z=B[D];z===void 0&&(z=w.clone(),B[D]=z,A.addEventListener("dispose",b)),w=z}if(w.visible=A.visible,w.wireframe=A.wireframe,S===mi?w.side=A.shadowSide!==null?A.shadowSide:A.side:w.side=A.shadowSide!==null?A.shadowSide:u[A.side],w.alphaMap=A.alphaMap,w.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,w.map=A.map,w.clipShadows=A.clipShadows,w.clippingPlanes=A.clippingPlanes,w.clipIntersection=A.clipIntersection,w.displacementMap=A.displacementMap,w.displacementScale=A.displacementScale,w.displacementBias=A.displacementBias,w.wireframeLinewidth=A.wireframeLinewidth,w.linewidth=A.linewidth,C.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let L=n.properties.get(w);L.light=C}return w}function _(M,A,C,S,w){if(M.visible===!1)return;if(M.layers.test(A.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&w===mi)&&(!M.frustumCulled||i.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,M.matrixWorld);let D=e.update(M),B=M.material;if(Array.isArray(B)){let z=D.groups;for(let P=0,V=z.length;P<V;P++){let U=z[P],X=B[U.materialIndex];if(X&&X.visible){let Z=v(M,X,S,w);M.onBeforeShadow(n,M,A,C,D,Z,U),n.renderBufferDirect(C,null,D,Z,M,U),M.onAfterShadow(n,M,A,C,D,Z,U)}}}else if(B.visible){let z=v(M,B,S,w);M.onBeforeShadow(n,M,A,C,D,z,null),n.renderBufferDirect(C,null,D,z,M,null),M.onAfterShadow(n,M,A,C,D,z,null)}}let L=M.children;for(let D=0,B=L.length;D<B;D++)_(L[D],A,C,S,w)}function b(M){M.target.removeEventListener("dispose",b);for(let C in l){let S=l[C],w=M.target.uuid;w in S&&(S[w].dispose(),delete S[w])}}}var zM={[xl]:yl,[_l]:Ml,[vl]:Sl,[Vs]:bl,[yl]:xl,[Ml]:_l,[Sl]:vl,[bl]:Vs};function VM(n,e){function t(){let k=!1,se=new ft,he=null,_e=new ft(0,0,0,0);return{setMask:function(oe){he!==oe&&!k&&(n.colorMask(oe,oe,oe,oe),he=oe)},setLocked:function(oe){k=oe},setClear:function(oe,re,Re,Ge,ht){ht===!0&&(oe*=Ge,re*=Ge,Re*=Ge),se.set(oe,re,Re,Ge),_e.equals(se)===!1&&(n.clearColor(oe,re,Re,Ge),_e.copy(se))},reset:function(){k=!1,he=null,_e.set(-1,0,0,0)}}}function i(){let k=!1,se=!1,he=null,_e=null,oe=null;return{setReversed:function(re){if(se!==re){let Re=e.get("EXT_clip_control");re?Re.clipControlEXT(Re.LOWER_LEFT_EXT,Re.ZERO_TO_ONE_EXT):Re.clipControlEXT(Re.LOWER_LEFT_EXT,Re.NEGATIVE_ONE_TO_ONE_EXT),se=re;let Ge=oe;oe=null,this.setClear(Ge)}},getReversed:function(){return se},setTest:function(re){re?ne(n.DEPTH_TEST):ae(n.DEPTH_TEST)},setMask:function(re){he!==re&&!k&&(n.depthMask(re),he=re)},setFunc:function(re){if(se&&(re=zM[re]),_e!==re){switch(re){case xl:n.depthFunc(n.NEVER);break;case yl:n.depthFunc(n.ALWAYS);break;case _l:n.depthFunc(n.LESS);break;case Vs:n.depthFunc(n.LEQUAL);break;case vl:n.depthFunc(n.EQUAL);break;case bl:n.depthFunc(n.GEQUAL);break;case Ml:n.depthFunc(n.GREATER);break;case Sl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}_e=re}},setLocked:function(re){k=re},setClear:function(re){oe!==re&&(se&&(re=1-re),n.clearDepth(re),oe=re)},reset:function(){k=!1,he=null,_e=null,oe=null,se=!1}}}function s(){let k=!1,se=null,he=null,_e=null,oe=null,re=null,Re=null,Ge=null,ht=null;return{setTest:function(ct){k||(ct?ne(n.STENCIL_TEST):ae(n.STENCIL_TEST))},setMask:function(ct){se!==ct&&!k&&(n.stencilMask(ct),se=ct)},setFunc:function(ct,wn,xn){(he!==ct||_e!==wn||oe!==xn)&&(n.stencilFunc(ct,wn,xn),he=ct,_e=wn,oe=xn)},setOp:function(ct,wn,xn){(re!==ct||Re!==wn||Ge!==xn)&&(n.stencilOp(ct,wn,xn),re=ct,Re=wn,Ge=xn)},setLocked:function(ct){k=ct},setClear:function(ct){ht!==ct&&(n.clearStencil(ct),ht=ct)},reset:function(){k=!1,se=null,he=null,_e=null,oe=null,re=null,Re=null,Ge=null,ht=null}}}let r=new t,o=new i,a=new s,c=new WeakMap,l=new WeakMap,h={},u={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,y=null,v=null,_=null,b=null,M=null,A=new Ue(0,0,0),C=0,S=!1,w=null,I=null,L=null,D=null,B=null,z=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),P=!1,V=0,U=n.getParameter(n.VERSION);U.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(U)[1]),P=V>=1):U.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),P=V>=2);let X=null,Z={},fe=n.getParameter(n.SCISSOR_BOX),me=n.getParameter(n.VIEWPORT),we=new ft().fromArray(fe),De=new ft().fromArray(me);function Xe(k,se,he,_e){let oe=new Uint8Array(4),re=n.createTexture();n.bindTexture(k,re),n.texParameteri(k,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(k,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Re=0;Re<he;Re++)k===n.TEXTURE_3D||k===n.TEXTURE_2D_ARRAY?n.texImage3D(se,0,n.RGBA,1,1,_e,0,n.RGBA,n.UNSIGNED_BYTE,oe):n.texImage2D(se+Re,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,oe);return re}let $={};$[n.TEXTURE_2D]=Xe(n.TEXTURE_2D,n.TEXTURE_2D,1),$[n.TEXTURE_CUBE_MAP]=Xe(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),$[n.TEXTURE_2D_ARRAY]=Xe(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),$[n.TEXTURE_3D]=Xe(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ne(n.DEPTH_TEST),o.setFunc(Vs),Te(!1),be(nf),ne(n.CULL_FACE),et(Bi);function ne(k){h[k]!==!0&&(n.enable(k),h[k]=!0)}function ae(k){h[k]!==!1&&(n.disable(k),h[k]=!1)}function Ce(k,se){return u[k]!==se?(n.bindFramebuffer(k,se),u[k]=se,k===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=se),k===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=se),!0):!1}function ue(k,se){let he=d,_e=!1;if(k){he=f.get(se),he===void 0&&(he=[],f.set(se,he));let oe=k.textures;if(he.length!==oe.length||he[0]!==n.COLOR_ATTACHMENT0){for(let re=0,Re=oe.length;re<Re;re++)he[re]=n.COLOR_ATTACHMENT0+re;he.length=oe.length,_e=!0}}else he[0]!==n.BACK&&(he[0]=n.BACK,_e=!0);_e&&n.drawBuffers(he)}function Ne(k){return g!==k?(n.useProgram(k),g=k,!0):!1}let Ye={[os]:n.FUNC_ADD,[wm]:n.FUNC_SUBTRACT,[Tm]:n.FUNC_REVERSE_SUBTRACT};Ye[Am]=n.MIN,Ye[Em]=n.MAX;let O={[Rm]:n.ZERO,[Cm]:n.ONE,[Im]:n.SRC_COLOR,[Jc]:n.SRC_ALPHA,[Fm]:n.SRC_ALPHA_SATURATE,[Nm]:n.DST_COLOR,[Lm]:n.DST_ALPHA,[Pm]:n.ONE_MINUS_SRC_COLOR,[$c]:n.ONE_MINUS_SRC_ALPHA,[Um]:n.ONE_MINUS_DST_COLOR,[Dm]:n.ONE_MINUS_DST_ALPHA,[Om]:n.CONSTANT_COLOR,[Bm]:n.ONE_MINUS_CONSTANT_COLOR,[km]:n.CONSTANT_ALPHA,[zm]:n.ONE_MINUS_CONSTANT_ALPHA};function et(k,se,he,_e,oe,re,Re,Ge,ht,ct){if(k===Bi){x===!0&&(ae(n.BLEND),x=!1);return}if(x===!1&&(ne(n.BLEND),x=!0),k!==Sm){if(k!==m||ct!==S){if((p!==os||_!==os)&&(n.blendEquation(n.FUNC_ADD),p=os,_=os),ct)switch(k){case zs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case rf:n.blendFunc(n.ONE,n.ONE);break;case of:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case af:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case zs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case rf:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case of:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case af:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}y=null,v=null,b=null,M=null,A.set(0,0,0),C=0,m=k,S=ct}return}oe=oe||se,re=re||he,Re=Re||_e,(se!==p||oe!==_)&&(n.blendEquationSeparate(Ye[se],Ye[oe]),p=se,_=oe),(he!==y||_e!==v||re!==b||Re!==M)&&(n.blendFuncSeparate(O[he],O[_e],O[re],O[Re]),y=he,v=_e,b=re,M=Re),(Ge.equals(A)===!1||ht!==C)&&(n.blendColor(Ge.r,Ge.g,Ge.b,ht),A.copy(Ge),C=ht),m=k,S=!1}function Be(k,se){k.side===Mn?ae(n.CULL_FACE):ne(n.CULL_FACE);let he=k.side===tn;se&&(he=!he),Te(he),k.blending===zs&&k.transparent===!1?et(Bi):et(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),o.setFunc(k.depthFunc),o.setTest(k.depthTest),o.setMask(k.depthWrite),r.setMask(k.colorWrite);let _e=k.stencilWrite;a.setTest(_e),_e&&(a.setMask(k.stencilWriteMask),a.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),a.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),Ae(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?ne(n.SAMPLE_ALPHA_TO_COVERAGE):ae(n.SAMPLE_ALPHA_TO_COVERAGE)}function Te(k){w!==k&&(k?n.frontFace(n.CW):n.frontFace(n.CCW),w=k)}function be(k){k!==vm?(ne(n.CULL_FACE),k!==I&&(k===nf?n.cullFace(n.BACK):k===bm?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ae(n.CULL_FACE),I=k}function lt(k){k!==L&&(P&&n.lineWidth(k),L=k)}function Ae(k,se,he){k?(ne(n.POLYGON_OFFSET_FILL),(D!==se||B!==he)&&(n.polygonOffset(se,he),D=se,B=he)):ae(n.POLYGON_OFFSET_FILL)}function Ve(k){k?ne(n.SCISSOR_TEST):ae(n.SCISSOR_TEST)}function ge(k){k===void 0&&(k=n.TEXTURE0+z-1),X!==k&&(n.activeTexture(k),X=k)}function We(k,se,he){he===void 0&&(X===null?he=n.TEXTURE0+z-1:he=X);let _e=Z[he];_e===void 0&&(_e={type:void 0,texture:void 0},Z[he]=_e),(_e.type!==k||_e.texture!==se)&&(X!==he&&(n.activeTexture(he),X=he),n.bindTexture(k,se||$[k]),_e.type=k,_e.texture=se)}function R(){let k=Z[X];k!==void 0&&k.type!==void 0&&(n.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function T(){try{n.compressedTexImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function H(){try{n.compressedTexImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function J(){try{n.texSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ie(){try{n.texSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function K(){try{n.compressedTexSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ie(){try{n.compressedTexSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function le(){try{n.texStorage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ye(){try{n.texStorage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function pe(){try{n.texImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ce(){try{n.texImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function xe(k){we.equals(k)===!1&&(n.scissor(k.x,k.y,k.z,k.w),we.copy(k))}function Le(k){De.equals(k)===!1&&(n.viewport(k.x,k.y,k.z,k.w),De.copy(k))}function Se(k,se){let he=l.get(se);he===void 0&&(he=new WeakMap,l.set(se,he));let _e=he.get(k);_e===void 0&&(_e=n.getUniformBlockIndex(se,k.name),he.set(k,_e))}function F(k,se){let _e=l.get(se).get(k);c.get(se)!==_e&&(n.uniformBlockBinding(se,_e,k.__bindingPointIndex),c.set(se,_e))}function j(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},X=null,Z={},u={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,y=null,v=null,_=null,b=null,M=null,A=new Ue(0,0,0),C=0,S=!1,w=null,I=null,L=null,D=null,B=null,we.set(0,0,n.canvas.width,n.canvas.height),De.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ne,disable:ae,bindFramebuffer:Ce,drawBuffers:ue,useProgram:Ne,setBlending:et,setMaterial:Be,setFlipSided:Te,setCullFace:be,setLineWidth:lt,setPolygonOffset:Ae,setScissorTest:Ve,activeTexture:ge,bindTexture:We,unbindTexture:R,compressedTexImage2D:T,compressedTexImage3D:H,texImage2D:pe,texImage3D:ce,updateUBOMapping:Se,uniformBlockBinding:F,texStorage2D:le,texStorage3D:ye,texSubImage2D:J,texSubImage3D:ie,compressedTexSubImage2D:K,compressedTexSubImage3D:Ie,scissor:xe,viewport:Le,reset:j}}function HM(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ze,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,T){return d?new OffscreenCanvas(R,T):Jr("canvas")}function x(R,T,H){let J=1,ie=We(R);if((ie.width>H||ie.height>H)&&(J=H/Math.max(ie.width,ie.height)),J<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let K=Math.floor(J*ie.width),Ie=Math.floor(J*ie.height);u===void 0&&(u=g(K,Ie));let le=T?g(K,Ie):u;return le.width=K,le.height=Ie,le.getContext("2d").drawImage(R,0,0,K,Ie),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+K+"x"+Ie+")."),le}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+")."),R;return R}function m(R){return R.generateMipmaps}function p(R){n.generateMipmap(R)}function y(R){return R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?n.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function v(R,T,H,J,ie=!1){if(R!==null){if(n[R]!==void 0)return n[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let K=T;if(T===n.RED&&(H===n.FLOAT&&(K=n.R32F),H===n.HALF_FLOAT&&(K=n.R16F),H===n.UNSIGNED_BYTE&&(K=n.R8)),T===n.RED_INTEGER&&(H===n.UNSIGNED_BYTE&&(K=n.R8UI),H===n.UNSIGNED_SHORT&&(K=n.R16UI),H===n.UNSIGNED_INT&&(K=n.R32UI),H===n.BYTE&&(K=n.R8I),H===n.SHORT&&(K=n.R16I),H===n.INT&&(K=n.R32I)),T===n.RG&&(H===n.FLOAT&&(K=n.RG32F),H===n.HALF_FLOAT&&(K=n.RG16F),H===n.UNSIGNED_BYTE&&(K=n.RG8)),T===n.RG_INTEGER&&(H===n.UNSIGNED_BYTE&&(K=n.RG8UI),H===n.UNSIGNED_SHORT&&(K=n.RG16UI),H===n.UNSIGNED_INT&&(K=n.RG32UI),H===n.BYTE&&(K=n.RG8I),H===n.SHORT&&(K=n.RG16I),H===n.INT&&(K=n.RG32I)),T===n.RGB_INTEGER&&(H===n.UNSIGNED_BYTE&&(K=n.RGB8UI),H===n.UNSIGNED_SHORT&&(K=n.RGB16UI),H===n.UNSIGNED_INT&&(K=n.RGB32UI),H===n.BYTE&&(K=n.RGB8I),H===n.SHORT&&(K=n.RGB16I),H===n.INT&&(K=n.RGB32I)),T===n.RGBA_INTEGER&&(H===n.UNSIGNED_BYTE&&(K=n.RGBA8UI),H===n.UNSIGNED_SHORT&&(K=n.RGBA16UI),H===n.UNSIGNED_INT&&(K=n.RGBA32UI),H===n.BYTE&&(K=n.RGBA8I),H===n.SHORT&&(K=n.RGBA16I),H===n.INT&&(K=n.RGBA32I)),T===n.RGB&&(H===n.UNSIGNED_INT_5_9_9_9_REV&&(K=n.RGB9_E5),H===n.UNSIGNED_INT_10F_11F_11F_REV&&(K=n.R11F_G11F_B10F)),T===n.RGBA){let Ie=ie?ca:st.getTransfer(J);H===n.FLOAT&&(K=n.RGBA32F),H===n.HALF_FLOAT&&(K=n.RGBA16F),H===n.UNSIGNED_BYTE&&(K=Ie===pt?n.SRGB8_ALPHA8:n.RGBA8),H===n.UNSIGNED_SHORT_4_4_4_4&&(K=n.RGBA4),H===n.UNSIGNED_SHORT_5_5_5_1&&(K=n.RGB5_A1)}return(K===n.R16F||K===n.R32F||K===n.RG16F||K===n.RG32F||K===n.RGBA16F||K===n.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function _(R,T){let H;return R?T===null||T===hs||T===uo?H=n.DEPTH24_STENCIL8:T===Bn?H=n.DEPTH32F_STENCIL8:T===lo&&(H=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===hs||T===uo?H=n.DEPTH_COMPONENT24:T===Bn?H=n.DEPTH_COMPONENT32F:T===lo&&(H=n.DEPTH_COMPONENT16),H}function b(R,T){return m(R)===!0||R.isFramebufferTexture&&R.minFilter!==$t&&R.minFilter!==jt?Math.log2(Math.max(T.width,T.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?T.mipmaps.length:1}function M(R){let T=R.target;T.removeEventListener("dispose",M),C(T),T.isVideoTexture&&h.delete(T)}function A(R){let T=R.target;T.removeEventListener("dispose",A),w(T)}function C(R){let T=i.get(R);if(T.__webglInit===void 0)return;let H=R.source,J=f.get(H);if(J){let ie=J[T.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&S(R),Object.keys(J).length===0&&f.delete(H)}i.remove(R)}function S(R){let T=i.get(R);n.deleteTexture(T.__webglTexture);let H=R.source,J=f.get(H);delete J[T.__cacheKey],o.memory.textures--}function w(R){let T=i.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),i.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(T.__webglFramebuffer[J]))for(let ie=0;ie<T.__webglFramebuffer[J].length;ie++)n.deleteFramebuffer(T.__webglFramebuffer[J][ie]);else n.deleteFramebuffer(T.__webglFramebuffer[J]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[J])}else{if(Array.isArray(T.__webglFramebuffer))for(let J=0;J<T.__webglFramebuffer.length;J++)n.deleteFramebuffer(T.__webglFramebuffer[J]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let J=0;J<T.__webglColorRenderbuffer.length;J++)T.__webglColorRenderbuffer[J]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[J]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let H=R.textures;for(let J=0,ie=H.length;J<ie;J++){let K=i.get(H[J]);K.__webglTexture&&(n.deleteTexture(K.__webglTexture),o.memory.textures--),i.remove(H[J])}i.remove(R)}let I=0;function L(){I=0}function D(){let R=I;return R>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),I+=1,R}function B(R){let T=[];return T.push(R.wrapS),T.push(R.wrapT),T.push(R.wrapR||0),T.push(R.magFilter),T.push(R.minFilter),T.push(R.anisotropy),T.push(R.internalFormat),T.push(R.format),T.push(R.type),T.push(R.generateMipmaps),T.push(R.premultiplyAlpha),T.push(R.flipY),T.push(R.unpackAlignment),T.push(R.colorSpace),T.join()}function z(R,T){let H=i.get(R);if(R.isVideoTexture&&Ve(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&H.__version!==R.version){let J=R.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(H,R,T);return}}else R.isExternalTexture&&(H.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,H.__webglTexture,n.TEXTURE0+T)}function P(R,T){let H=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&H.__version!==R.version){$(H,R,T);return}t.bindTexture(n.TEXTURE_2D_ARRAY,H.__webglTexture,n.TEXTURE0+T)}function V(R,T){let H=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&H.__version!==R.version){$(H,R,T);return}t.bindTexture(n.TEXTURE_3D,H.__webglTexture,n.TEXTURE0+T)}function U(R,T){let H=i.get(R);if(R.version>0&&H.__version!==R.version){ne(H,R,T);return}t.bindTexture(n.TEXTURE_CUBE_MAP,H.__webglTexture,n.TEXTURE0+T)}let X={[as]:n.REPEAT,[oi]:n.CLAMP_TO_EDGE,[Zr]:n.MIRRORED_REPEAT},Z={[$t]:n.NEAREST,[El]:n.NEAREST_MIPMAP_NEAREST,[er]:n.NEAREST_MIPMAP_LINEAR,[jt]:n.LINEAR,[co]:n.LINEAR_MIPMAP_NEAREST,[Jn]:n.LINEAR_MIPMAP_LINEAR},fe={[sg]:n.NEVER,[hg]:n.ALWAYS,[rg]:n.LESS,[xf]:n.LEQUAL,[og]:n.EQUAL,[lg]:n.GEQUAL,[ag]:n.GREATER,[cg]:n.NOTEQUAL};function me(R,T){if(T.type===Bn&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===jt||T.magFilter===co||T.magFilter===er||T.magFilter===Jn||T.minFilter===jt||T.minFilter===co||T.minFilter===er||T.minFilter===Jn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(R,n.TEXTURE_WRAP_S,X[T.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,X[T.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,X[T.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,Z[T.magFilter]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,Z[T.minFilter]),T.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,fe[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===$t||T.minFilter!==er&&T.minFilter!==Jn||T.type===Bn&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){let H=e.get("EXT_texture_filter_anisotropic");n.texParameterf(R,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function we(R,T){let H=!1;R.__webglInit===void 0&&(R.__webglInit=!0,T.addEventListener("dispose",M));let J=T.source,ie=f.get(J);ie===void 0&&(ie={},f.set(J,ie));let K=B(T);if(K!==R.__cacheKey){ie[K]===void 0&&(ie[K]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,H=!0),ie[K].usedTimes++;let Ie=ie[R.__cacheKey];Ie!==void 0&&(ie[R.__cacheKey].usedTimes--,Ie.usedTimes===0&&S(T)),R.__cacheKey=K,R.__webglTexture=ie[K].texture}return H}function De(R,T,H){return Math.floor(Math.floor(R/H)/T)}function Xe(R,T,H,J){let K=R.updateRanges;if(K.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,T.width,T.height,H,J,T.data);else{K.sort((ce,xe)=>ce.start-xe.start);let Ie=0;for(let ce=1;ce<K.length;ce++){let xe=K[Ie],Le=K[ce],Se=xe.start+xe.count,F=De(Le.start,T.width,4),j=De(xe.start,T.width,4);Le.start<=Se+1&&F===j&&De(Le.start+Le.count-1,T.width,4)===F?xe.count=Math.max(xe.count,Le.start+Le.count-xe.start):(++Ie,K[Ie]=Le)}K.length=Ie+1;let le=n.getParameter(n.UNPACK_ROW_LENGTH),ye=n.getParameter(n.UNPACK_SKIP_PIXELS),pe=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,T.width);for(let ce=0,xe=K.length;ce<xe;ce++){let Le=K[ce],Se=Math.floor(Le.start/4),F=Math.ceil(Le.count/4),j=Se%T.width,k=Math.floor(Se/T.width),se=F,he=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,j),n.pixelStorei(n.UNPACK_SKIP_ROWS,k),t.texSubImage2D(n.TEXTURE_2D,0,j,k,se,he,H,J,T.data)}R.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,le),n.pixelStorei(n.UNPACK_SKIP_PIXELS,ye),n.pixelStorei(n.UNPACK_SKIP_ROWS,pe)}}function $(R,T,H){let J=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(J=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(J=n.TEXTURE_3D);let ie=we(R,T),K=T.source;t.bindTexture(J,R.__webglTexture,n.TEXTURE0+H);let Ie=i.get(K);if(K.version!==Ie.__version||ie===!0){t.activeTexture(n.TEXTURE0+H);let le=st.getPrimaries(st.workingColorSpace),ye=T.colorSpace===zi?null:st.getPrimaries(T.colorSpace),pe=T.colorSpace===zi||le===ye?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,pe);let ce=x(T.image,!1,s.maxTextureSize);ce=ge(T,ce);let xe=r.convert(T.format,T.colorSpace),Le=r.convert(T.type),Se=v(T.internalFormat,xe,Le,T.colorSpace,T.isVideoTexture);me(J,T);let F,j=T.mipmaps,k=T.isVideoTexture!==!0,se=Ie.__version===void 0||ie===!0,he=K.dataReady,_e=b(T,ce);if(T.isDepthTexture)Se=_(T.format===fo,T.type),se&&(k?t.texStorage2D(n.TEXTURE_2D,1,Se,ce.width,ce.height):t.texImage2D(n.TEXTURE_2D,0,Se,ce.width,ce.height,0,xe,Le,null));else if(T.isDataTexture)if(j.length>0){k&&se&&t.texStorage2D(n.TEXTURE_2D,_e,Se,j[0].width,j[0].height);for(let oe=0,re=j.length;oe<re;oe++)F=j[oe],k?he&&t.texSubImage2D(n.TEXTURE_2D,oe,0,0,F.width,F.height,xe,Le,F.data):t.texImage2D(n.TEXTURE_2D,oe,Se,F.width,F.height,0,xe,Le,F.data);T.generateMipmaps=!1}else k?(se&&t.texStorage2D(n.TEXTURE_2D,_e,Se,ce.width,ce.height),he&&Xe(T,ce,xe,Le)):t.texImage2D(n.TEXTURE_2D,0,Se,ce.width,ce.height,0,xe,Le,ce.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){k&&se&&t.texStorage3D(n.TEXTURE_2D_ARRAY,_e,Se,j[0].width,j[0].height,ce.depth);for(let oe=0,re=j.length;oe<re;oe++)if(F=j[oe],T.format!==Ln)if(xe!==null)if(k){if(he)if(T.layerUpdates.size>0){let Re=Af(F.width,F.height,T.format,T.type);for(let Ge of T.layerUpdates){let ht=F.data.subarray(Ge*Re/F.data.BYTES_PER_ELEMENT,(Ge+1)*Re/F.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,oe,0,0,Ge,F.width,F.height,1,xe,ht)}T.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,oe,0,0,0,F.width,F.height,ce.depth,xe,F.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,oe,Se,F.width,F.height,ce.depth,0,F.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else k?he&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,oe,0,0,0,F.width,F.height,ce.depth,xe,Le,F.data):t.texImage3D(n.TEXTURE_2D_ARRAY,oe,Se,F.width,F.height,ce.depth,0,xe,Le,F.data)}else{k&&se&&t.texStorage2D(n.TEXTURE_2D,_e,Se,j[0].width,j[0].height);for(let oe=0,re=j.length;oe<re;oe++)F=j[oe],T.format!==Ln?xe!==null?k?he&&t.compressedTexSubImage2D(n.TEXTURE_2D,oe,0,0,F.width,F.height,xe,F.data):t.compressedTexImage2D(n.TEXTURE_2D,oe,Se,F.width,F.height,0,F.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):k?he&&t.texSubImage2D(n.TEXTURE_2D,oe,0,0,F.width,F.height,xe,Le,F.data):t.texImage2D(n.TEXTURE_2D,oe,Se,F.width,F.height,0,xe,Le,F.data)}else if(T.isDataArrayTexture)if(k){if(se&&t.texStorage3D(n.TEXTURE_2D_ARRAY,_e,Se,ce.width,ce.height,ce.depth),he)if(T.layerUpdates.size>0){let oe=Af(ce.width,ce.height,T.format,T.type);for(let re of T.layerUpdates){let Re=ce.data.subarray(re*oe/ce.data.BYTES_PER_ELEMENT,(re+1)*oe/ce.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,re,ce.width,ce.height,1,xe,Le,Re)}T.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ce.width,ce.height,ce.depth,xe,Le,ce.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Se,ce.width,ce.height,ce.depth,0,xe,Le,ce.data);else if(T.isData3DTexture)k?(se&&t.texStorage3D(n.TEXTURE_3D,_e,Se,ce.width,ce.height,ce.depth),he&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ce.width,ce.height,ce.depth,xe,Le,ce.data)):t.texImage3D(n.TEXTURE_3D,0,Se,ce.width,ce.height,ce.depth,0,xe,Le,ce.data);else if(T.isFramebufferTexture){if(se)if(k)t.texStorage2D(n.TEXTURE_2D,_e,Se,ce.width,ce.height);else{let oe=ce.width,re=ce.height;for(let Re=0;Re<_e;Re++)t.texImage2D(n.TEXTURE_2D,Re,Se,oe,re,0,xe,Le,null),oe>>=1,re>>=1}}else if(j.length>0){if(k&&se){let oe=We(j[0]);t.texStorage2D(n.TEXTURE_2D,_e,Se,oe.width,oe.height)}for(let oe=0,re=j.length;oe<re;oe++)F=j[oe],k?he&&t.texSubImage2D(n.TEXTURE_2D,oe,0,0,xe,Le,F):t.texImage2D(n.TEXTURE_2D,oe,Se,xe,Le,F);T.generateMipmaps=!1}else if(k){if(se){let oe=We(ce);t.texStorage2D(n.TEXTURE_2D,_e,Se,oe.width,oe.height)}he&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,xe,Le,ce)}else t.texImage2D(n.TEXTURE_2D,0,Se,xe,Le,ce);m(T)&&p(J),Ie.__version=K.version,T.onUpdate&&T.onUpdate(T)}R.__version=T.version}function ne(R,T,H){if(T.image.length!==6)return;let J=we(R,T),ie=T.source;t.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+H);let K=i.get(ie);if(ie.version!==K.__version||J===!0){t.activeTexture(n.TEXTURE0+H);let Ie=st.getPrimaries(st.workingColorSpace),le=T.colorSpace===zi?null:st.getPrimaries(T.colorSpace),ye=T.colorSpace===zi||Ie===le?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ye);let pe=T.isCompressedTexture||T.image[0].isCompressedTexture,ce=T.image[0]&&T.image[0].isDataTexture,xe=[];for(let re=0;re<6;re++)!pe&&!ce?xe[re]=x(T.image[re],!0,s.maxCubemapSize):xe[re]=ce?T.image[re].image:T.image[re],xe[re]=ge(T,xe[re]);let Le=xe[0],Se=r.convert(T.format,T.colorSpace),F=r.convert(T.type),j=v(T.internalFormat,Se,F,T.colorSpace),k=T.isVideoTexture!==!0,se=K.__version===void 0||J===!0,he=ie.dataReady,_e=b(T,Le);me(n.TEXTURE_CUBE_MAP,T);let oe;if(pe){k&&se&&t.texStorage2D(n.TEXTURE_CUBE_MAP,_e,j,Le.width,Le.height);for(let re=0;re<6;re++){oe=xe[re].mipmaps;for(let Re=0;Re<oe.length;Re++){let Ge=oe[Re];T.format!==Ln?Se!==null?k?he&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,Re,0,0,Ge.width,Ge.height,Se,Ge.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,Re,j,Ge.width,Ge.height,0,Ge.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):k?he&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,Re,0,0,Ge.width,Ge.height,Se,F,Ge.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,Re,j,Ge.width,Ge.height,0,Se,F,Ge.data)}}}else{if(oe=T.mipmaps,k&&se){oe.length>0&&_e++;let re=We(xe[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,_e,j,re.width,re.height)}for(let re=0;re<6;re++)if(ce){k?he&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,0,0,xe[re].width,xe[re].height,Se,F,xe[re].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,j,xe[re].width,xe[re].height,0,Se,F,xe[re].data);for(let Re=0;Re<oe.length;Re++){let ht=oe[Re].image[re].image;k?he&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,Re+1,0,0,ht.width,ht.height,Se,F,ht.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,Re+1,j,ht.width,ht.height,0,Se,F,ht.data)}}else{k?he&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,0,0,Se,F,xe[re]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,j,Se,F,xe[re]);for(let Re=0;Re<oe.length;Re++){let Ge=oe[Re];k?he&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,Re+1,0,0,Se,F,Ge.image[re]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,Re+1,j,Se,F,Ge.image[re])}}}m(T)&&p(n.TEXTURE_CUBE_MAP),K.__version=ie.version,T.onUpdate&&T.onUpdate(T)}R.__version=T.version}function ae(R,T,H,J,ie,K){let Ie=r.convert(H.format,H.colorSpace),le=r.convert(H.type),ye=v(H.internalFormat,Ie,le,H.colorSpace),pe=i.get(T),ce=i.get(H);if(ce.__renderTarget=T,!pe.__hasExternalTextures){let xe=Math.max(1,T.width>>K),Le=Math.max(1,T.height>>K);ie===n.TEXTURE_3D||ie===n.TEXTURE_2D_ARRAY?t.texImage3D(ie,K,ye,xe,Le,T.depth,0,Ie,le,null):t.texImage2D(ie,K,ye,xe,Le,0,Ie,le,null)}t.bindFramebuffer(n.FRAMEBUFFER,R),Ae(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,J,ie,ce.__webglTexture,0,lt(T)):(ie===n.TEXTURE_2D||ie>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,J,ie,ce.__webglTexture,K),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ce(R,T,H){if(n.bindRenderbuffer(n.RENDERBUFFER,R),T.depthBuffer){let J=T.depthTexture,ie=J&&J.isDepthTexture?J.type:null,K=_(T.stencilBuffer,ie),Ie=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,le=lt(T);Ae(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,le,K,T.width,T.height):H?n.renderbufferStorageMultisample(n.RENDERBUFFER,le,K,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,K,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ie,n.RENDERBUFFER,R)}else{let J=T.textures;for(let ie=0;ie<J.length;ie++){let K=J[ie],Ie=r.convert(K.format,K.colorSpace),le=r.convert(K.type),ye=v(K.internalFormat,Ie,le,K.colorSpace),pe=lt(T);H&&Ae(T)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,pe,ye,T.width,T.height):Ae(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,pe,ye,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,ye,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ue(R,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,R),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let J=i.get(T.depthTexture);J.__renderTarget=T,(!J.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),z(T.depthTexture,0);let ie=J.__webglTexture,K=lt(T);if(T.depthTexture.format===Kr)Ae(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ie,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ie,0);else if(T.depthTexture.format===fo)Ae(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ie,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ie,0);else throw new Error("Unknown depthTexture format")}function Ne(R){let T=i.get(R),H=R.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==R.depthTexture){let J=R.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),J){let ie=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,J.removeEventListener("dispose",ie)};J.addEventListener("dispose",ie),T.__depthDisposeCallback=ie}T.__boundDepthTexture=J}if(R.depthTexture&&!T.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");let J=R.texture.mipmaps;J&&J.length>0?ue(T.__webglFramebuffer[0],R):ue(T.__webglFramebuffer,R)}else if(H){T.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[J]),T.__webglDepthbuffer[J]===void 0)T.__webglDepthbuffer[J]=n.createRenderbuffer(),Ce(T.__webglDepthbuffer[J],R,!1);else{let ie=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,K=T.__webglDepthbuffer[J];n.bindRenderbuffer(n.RENDERBUFFER,K),n.framebufferRenderbuffer(n.FRAMEBUFFER,ie,n.RENDERBUFFER,K)}}else{let J=R.texture.mipmaps;if(J&&J.length>0?t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),Ce(T.__webglDepthbuffer,R,!1);else{let ie=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,K=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,K),n.framebufferRenderbuffer(n.FRAMEBUFFER,ie,n.RENDERBUFFER,K)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ye(R,T,H){let J=i.get(R);T!==void 0&&ae(J.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),H!==void 0&&Ne(R)}function O(R){let T=R.texture,H=i.get(R),J=i.get(T);R.addEventListener("dispose",A);let ie=R.textures,K=R.isWebGLCubeRenderTarget===!0,Ie=ie.length>1;if(Ie||(J.__webglTexture===void 0&&(J.__webglTexture=n.createTexture()),J.__version=T.version,o.memory.textures++),K){H.__webglFramebuffer=[];for(let le=0;le<6;le++)if(T.mipmaps&&T.mipmaps.length>0){H.__webglFramebuffer[le]=[];for(let ye=0;ye<T.mipmaps.length;ye++)H.__webglFramebuffer[le][ye]=n.createFramebuffer()}else H.__webglFramebuffer[le]=n.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){H.__webglFramebuffer=[];for(let le=0;le<T.mipmaps.length;le++)H.__webglFramebuffer[le]=n.createFramebuffer()}else H.__webglFramebuffer=n.createFramebuffer();if(Ie)for(let le=0,ye=ie.length;le<ye;le++){let pe=i.get(ie[le]);pe.__webglTexture===void 0&&(pe.__webglTexture=n.createTexture(),o.memory.textures++)}if(R.samples>0&&Ae(R)===!1){H.__webglMultisampledFramebuffer=n.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let le=0;le<ie.length;le++){let ye=ie[le];H.__webglColorRenderbuffer[le]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,H.__webglColorRenderbuffer[le]);let pe=r.convert(ye.format,ye.colorSpace),ce=r.convert(ye.type),xe=v(ye.internalFormat,pe,ce,ye.colorSpace,R.isXRRenderTarget===!0),Le=lt(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,Le,xe,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+le,n.RENDERBUFFER,H.__webglColorRenderbuffer[le])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(H.__webglDepthRenderbuffer=n.createRenderbuffer(),Ce(H.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(K){t.bindTexture(n.TEXTURE_CUBE_MAP,J.__webglTexture),me(n.TEXTURE_CUBE_MAP,T);for(let le=0;le<6;le++)if(T.mipmaps&&T.mipmaps.length>0)for(let ye=0;ye<T.mipmaps.length;ye++)ae(H.__webglFramebuffer[le][ye],R,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+le,ye);else ae(H.__webglFramebuffer[le],R,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+le,0);m(T)&&p(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ie){for(let le=0,ye=ie.length;le<ye;le++){let pe=ie[le],ce=i.get(pe),xe=n.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(xe=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(xe,ce.__webglTexture),me(xe,pe),ae(H.__webglFramebuffer,R,pe,n.COLOR_ATTACHMENT0+le,xe,0),m(pe)&&p(xe)}t.unbindTexture()}else{let le=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(le=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(le,J.__webglTexture),me(le,T),T.mipmaps&&T.mipmaps.length>0)for(let ye=0;ye<T.mipmaps.length;ye++)ae(H.__webglFramebuffer[ye],R,T,n.COLOR_ATTACHMENT0,le,ye);else ae(H.__webglFramebuffer,R,T,n.COLOR_ATTACHMENT0,le,0);m(T)&&p(le),t.unbindTexture()}R.depthBuffer&&Ne(R)}function et(R){let T=R.textures;for(let H=0,J=T.length;H<J;H++){let ie=T[H];if(m(ie)){let K=y(R),Ie=i.get(ie).__webglTexture;t.bindTexture(K,Ie),p(K),t.unbindTexture()}}}let Be=[],Te=[];function be(R){if(R.samples>0){if(Ae(R)===!1){let T=R.textures,H=R.width,J=R.height,ie=n.COLOR_BUFFER_BIT,K=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ie=i.get(R),le=T.length>1;if(le)for(let pe=0;pe<T.length;pe++)t.bindFramebuffer(n.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+pe,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ie.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+pe,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer);let ye=R.texture.mipmaps;ye&&ye.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer);for(let pe=0;pe<T.length;pe++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(ie|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(ie|=n.STENCIL_BUFFER_BIT)),le){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ie.__webglColorRenderbuffer[pe]);let ce=i.get(T[pe]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ce,0)}n.blitFramebuffer(0,0,H,J,0,0,H,J,ie,n.NEAREST),c===!0&&(Be.length=0,Te.length=0,Be.push(n.COLOR_ATTACHMENT0+pe),R.depthBuffer&&R.resolveDepthBuffer===!1&&(Be.push(K),Te.push(K),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Te)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Be))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),le)for(let pe=0;pe<T.length;pe++){t.bindFramebuffer(n.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+pe,n.RENDERBUFFER,Ie.__webglColorRenderbuffer[pe]);let ce=i.get(T[pe]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ie.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+pe,n.TEXTURE_2D,ce,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&c){let T=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}}function lt(R){return Math.min(s.maxSamples,R.samples)}function Ae(R){let T=i.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Ve(R){let T=o.render.frame;h.get(R)!==T&&(h.set(R,T),R.update())}function ge(R,T){let H=R.colorSpace,J=R.format,ie=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||H!==Qt&&H!==zi&&(st.getTransfer(H)===pt?(J!==Ln||ie!==$n)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),T}function We(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=D,this.resetTextureUnits=L,this.setTexture2D=z,this.setTexture2DArray=P,this.setTexture3D=V,this.setTextureCube=U,this.rebindTextures=Ye,this.setupRenderTarget=O,this.updateRenderTargetMipmap=et,this.updateMultisampleRenderTarget=be,this.setupDepthRenderbuffer=Ne,this.setupFrameBufferTexture=ae,this.useMultisampledRTT=Ae}function GM(n,e){function t(i,s=zi){let r,o=st.getTransfer(s);if(i===$n)return n.UNSIGNED_BYTE;if(i===Cl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Il)return n.UNSIGNED_SHORT_5_5_5_1;if(i===uf)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===ff)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===lf)return n.BYTE;if(i===hf)return n.SHORT;if(i===lo)return n.UNSIGNED_SHORT;if(i===Rl)return n.INT;if(i===hs)return n.UNSIGNED_INT;if(i===Bn)return n.FLOAT;if(i===ho)return n.HALF_FLOAT;if(i===df)return n.ALPHA;if(i===pf)return n.RGB;if(i===Ln)return n.RGBA;if(i===Kr)return n.DEPTH_COMPONENT;if(i===fo)return n.DEPTH_STENCIL;if(i===Pl)return n.RED;if(i===Ll)return n.RED_INTEGER;if(i===mf)return n.RG;if(i===Dl)return n.RG_INTEGER;if(i===Nl)return n.RGBA_INTEGER;if(i===Ua||i===Fa||i===Oa||i===Ba)if(o===pt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Ua)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Fa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Oa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ba)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Ua)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Fa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Oa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ba)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ul||i===Fl||i===Ol||i===Bl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Ul)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Fl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ol)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Bl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===kl||i===zl||i===Vl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===kl||i===zl)return o===pt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Vl)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Hl||i===Gl||i===Wl||i===Xl||i===ql||i===Yl||i===Zl||i===Kl||i===Jl||i===$l||i===jl||i===Ql||i===eh||i===th)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Hl)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Gl)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Wl)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Xl)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===ql)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Yl)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Zl)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Kl)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Jl)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===$l)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===jl)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ql)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===eh)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===th)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===nh||i===ih||i===sh)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===nh)return o===pt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===ih)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===sh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===rh||i===oh||i===ah||i===ch)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===rh)return r.COMPRESSED_RED_RGTC1_EXT;if(i===oh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ah)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ch)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===uo?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var WM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,XM=`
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

}`,kf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Sa(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new In({vertexShader:WM,fragmentShader:XM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new je(new Li(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},zf=class extends ci{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,g=null,x=typeof XRWebGLBinding<"u",m=new kf,p={},y=t.getContextAttributes(),v=null,_=null,b=[],M=[],A=new Ze,C=null,S=new Zt;S.viewport=new ft;let w=new Zt;w.viewport=new ft;let I=[S,w],L=new pl,D=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let ne=b[$];return ne===void 0&&(ne=new Qr,b[$]=ne),ne.getTargetRaySpace()},this.getControllerGrip=function($){let ne=b[$];return ne===void 0&&(ne=new Qr,b[$]=ne),ne.getGripSpace()},this.getHand=function($){let ne=b[$];return ne===void 0&&(ne=new Qr,b[$]=ne),ne.getHandSpace()};function z($){let ne=M.indexOf($.inputSource);if(ne===-1)return;let ae=b[ne];ae!==void 0&&(ae.update($.inputSource,$.frame,l||o),ae.dispatchEvent({type:$.type,data:$.inputSource}))}function P(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",P),s.removeEventListener("inputsourceschange",V);for(let $=0;$<b.length;$++){let ne=M[$];ne!==null&&(M[$]=null,b[$].disconnect(ne))}D=null,B=null,m.reset();for(let $ in p)delete p[$];e.setRenderTarget(v),d=null,f=null,u=null,s=null,_=null,Xe.stop(),i.isPresenting=!1,e.setPixelRatio(C),e.setSize(A.width,A.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){a=$,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function($){l=$},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(v=e.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",P),s.addEventListener("inputsourceschange",V),y.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(A),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ae=null,Ce=null,ue=null;y.depth&&(ue=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ae=y.stencil?fo:Kr,Ce=y.stencil?uo:hs);let Ne={colorFormat:t.RGBA8,depthFormat:ue,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Ne),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),_=new li(f.textureWidth,f.textureHeight,{format:Ln,type:$n,depthTexture:new Ma(f.textureWidth,f.textureHeight,Ce,void 0,void 0,void 0,void 0,void 0,void 0,ae),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let ae={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,ae),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new li(d.framebufferWidth,d.framebufferHeight,{format:Ln,type:$n,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Xe.setContext(s),Xe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function V($){for(let ne=0;ne<$.removed.length;ne++){let ae=$.removed[ne],Ce=M.indexOf(ae);Ce>=0&&(M[Ce]=null,b[Ce].disconnect(ae))}for(let ne=0;ne<$.added.length;ne++){let ae=$.added[ne],Ce=M.indexOf(ae);if(Ce===-1){for(let Ne=0;Ne<b.length;Ne++)if(Ne>=M.length){M.push(ae),Ce=Ne;break}else if(M[Ne]===null){M[Ne]=ae,Ce=Ne;break}if(Ce===-1)break}let ue=b[Ce];ue&&ue.connect(ae)}}let U=new G,X=new G;function Z($,ne,ae){U.setFromMatrixPosition(ne.matrixWorld),X.setFromMatrixPosition(ae.matrixWorld);let Ce=U.distanceTo(X),ue=ne.projectionMatrix.elements,Ne=ae.projectionMatrix.elements,Ye=ue[14]/(ue[10]-1),O=ue[14]/(ue[10]+1),et=(ue[9]+1)/ue[5],Be=(ue[9]-1)/ue[5],Te=(ue[8]-1)/ue[0],be=(Ne[8]+1)/Ne[0],lt=Ye*Te,Ae=Ye*be,Ve=Ce/(-Te+be),ge=Ve*-Te;if(ne.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(ge),$.translateZ(Ve),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),ue[10]===-1)$.projectionMatrix.copy(ne.projectionMatrix),$.projectionMatrixInverse.copy(ne.projectionMatrixInverse);else{let We=Ye+Ve,R=O+Ve,T=lt-ge,H=Ae+(Ce-ge),J=et*O/R*We,ie=Be*O/R*We;$.projectionMatrix.makePerspective(T,H,J,ie,We,R),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function fe($,ne){ne===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(ne.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let ne=$.near,ae=$.far;m.texture!==null&&(m.depthNear>0&&(ne=m.depthNear),m.depthFar>0&&(ae=m.depthFar)),L.near=w.near=S.near=ne,L.far=w.far=S.far=ae,(D!==L.near||B!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),D=L.near,B=L.far),L.layers.mask=$.layers.mask|6,S.layers.mask=L.layers.mask&3,w.layers.mask=L.layers.mask&5;let Ce=$.parent,ue=L.cameras;fe(L,Ce);for(let Ne=0;Ne<ue.length;Ne++)fe(ue[Ne],Ce);ue.length===2?Z(L,S,w):L.projectionMatrix.copy(S.projectionMatrix),me($,L,Ce)};function me($,ne,ae){ae===null?$.matrix.copy(ne.matrixWorld):($.matrix.copy(ae.matrixWorld),$.matrix.invert(),$.matrix.multiply(ne.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(ne.projectionMatrix),$.projectionMatrixInverse.copy(ne.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Ws*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function($){c=$,f!==null&&(f.fixedFoveation=$),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=$)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(L)},this.getCameraTexture=function($){return p[$]};let we=null;function De($,ne){if(h=ne.getViewerPose(l||o),g=ne,h!==null){let ae=h.views;d!==null&&(e.setRenderTargetFramebuffer(_,d.framebuffer),e.setRenderTarget(_));let Ce=!1;ae.length!==L.cameras.length&&(L.cameras.length=0,Ce=!0);for(let O=0;O<ae.length;O++){let et=ae[O],Be=null;if(d!==null)Be=d.getViewport(et);else{let be=u.getViewSubImage(f,et);Be=be.viewport,O===0&&(e.setRenderTargetTextures(_,be.colorTexture,be.depthStencilTexture),e.setRenderTarget(_))}let Te=I[O];Te===void 0&&(Te=new Zt,Te.layers.enable(O),Te.viewport=new ft,I[O]=Te),Te.matrix.fromArray(et.transform.matrix),Te.matrix.decompose(Te.position,Te.quaternion,Te.scale),Te.projectionMatrix.fromArray(et.projectionMatrix),Te.projectionMatrixInverse.copy(Te.projectionMatrix).invert(),Te.viewport.set(Be.x,Be.y,Be.width,Be.height),O===0&&(L.matrix.copy(Te.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),Ce===!0&&L.cameras.push(Te)}let ue=s.enabledFeatures;if(ue&&ue.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=i.getBinding();let O=u.getDepthInformation(ae[0]);O&&O.isValid&&O.texture&&m.init(O,s.renderState)}if(ue&&ue.includes("camera-access")&&x){e.state.unbindTexture(),u=i.getBinding();for(let O=0;O<ae.length;O++){let et=ae[O].camera;if(et){let Be=p[et];Be||(Be=new Sa,p[et]=Be);let Te=u.getCameraImage(et);Be.sourceTexture=Te}}}}for(let ae=0;ae<b.length;ae++){let Ce=M[ae],ue=b[ae];Ce!==null&&ue!==void 0&&ue.update(Ce,ne,l||o)}we&&we($,ne),ne.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ne}),g=null}let Xe=new zg;Xe.setAnimationLoop(De),this.setAnimationLoop=function($){we=$},this.dispose=function(){}}},ir=new On,qM=new Je;function YM(n,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,Sf(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,y,v,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,_)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,y,v):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===tn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===tn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let y=e.get(p),v=y.envMap,_=y.envMapRotation;v&&(m.envMap.value=v,ir.copy(_),ir.x*=-1,ir.y*=-1,ir.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(ir.y*=-1,ir.z*=-1),m.envMapRotation.value.setFromMatrix4(qM.makeRotationFromEuler(ir)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,y,v){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*y,m.scale.value=v*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,y){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===tn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let y=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function ZM(n,e,t,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,v){let _=v.program;i.uniformBlockBinding(y,_)}function l(y,v){let _=s[y.id];_===void 0&&(g(y),_=h(y),s[y.id]=_,y.addEventListener("dispose",m));let b=v.program;i.updateUBOMapping(y,b);let M=e.render.frame;r[y.id]!==M&&(f(y),r[y.id]=M)}function h(y){let v=u();y.__bindingPointIndex=v;let _=n.createBuffer(),b=y.__size,M=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,_),n.bufferData(n.UNIFORM_BUFFER,b,M),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,v,_),_}function u(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(y){let v=s[y.id],_=y.uniforms,b=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,v);for(let M=0,A=_.length;M<A;M++){let C=Array.isArray(_[M])?_[M]:[_[M]];for(let S=0,w=C.length;S<w;S++){let I=C[S];if(d(I,M,S,b)===!0){let L=I.__offset,D=Array.isArray(I.value)?I.value:[I.value],B=0;for(let z=0;z<D.length;z++){let P=D[z],V=x(P);typeof P=="number"||typeof P=="boolean"?(I.__data[0]=P,n.bufferSubData(n.UNIFORM_BUFFER,L+B,I.__data)):P.isMatrix3?(I.__data[0]=P.elements[0],I.__data[1]=P.elements[1],I.__data[2]=P.elements[2],I.__data[3]=0,I.__data[4]=P.elements[3],I.__data[5]=P.elements[4],I.__data[6]=P.elements[5],I.__data[7]=0,I.__data[8]=P.elements[6],I.__data[9]=P.elements[7],I.__data[10]=P.elements[8],I.__data[11]=0):(P.toArray(I.__data,B),B+=V.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,L,I.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(y,v,_,b){let M=y.value,A=v+"_"+_;if(b[A]===void 0)return typeof M=="number"||typeof M=="boolean"?b[A]=M:b[A]=M.clone(),!0;{let C=b[A];if(typeof M=="number"||typeof M=="boolean"){if(C!==M)return b[A]=M,!0}else if(C.equals(M)===!1)return C.copy(M),!0}return!1}function g(y){let v=y.uniforms,_=0,b=16;for(let A=0,C=v.length;A<C;A++){let S=Array.isArray(v[A])?v[A]:[v[A]];for(let w=0,I=S.length;w<I;w++){let L=S[w],D=Array.isArray(L.value)?L.value:[L.value];for(let B=0,z=D.length;B<z;B++){let P=D[B],V=x(P),U=_%b,X=U%V.boundary,Z=U+X;_+=X,Z!==0&&b-Z<V.storage&&(_+=b-Z),L.__data=new Float32Array(V.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=_,_+=V.storage}}}let M=_%b;return M>0&&(_+=b-M),y.__size=_,y.__cache={},this}function x(y){let v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=48,v.storage=48):y.isMatrix4?(v.boundary=64,v.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),v}function m(y){let v=y.target;v.removeEventListener("dispose",m);let _=o.indexOf(v.__bindingPointIndex);o.splice(_,1),n.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function p(){for(let y in s)n.deleteBuffer(s[y]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}var ph=class{constructor(e={}){let{canvas:t=ug(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,y=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ki,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,b=!1;this._outputColorSpace=It;let M=0,A=0,C=null,S=-1,w=null,I=new ft,L=new ft,D=null,B=new Ue(0),z=0,P=t.width,V=t.height,U=1,X=null,Z=null,fe=new ft(0,0,P,V),me=new ft(0,0,P,V),we=!1,De=new io,Xe=!1,$=!1,ne=new Je,ae=new G,Ce=new ft,ue={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ne=!1;function Ye(){return C===null?U:1}let O=i;function et(E,q){return t.getContext(E,q)}try{let E={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",he,!1),t.addEventListener("webglcontextrestored",_e,!1),t.addEventListener("webglcontextcreationerror",oe,!1),O===null){let q="webgl2";if(O=et(q,E),O===null)throw et(q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let Be,Te,be,lt,Ae,Ve,ge,We,R,T,H,J,ie,K,Ie,le,ye,pe,ce,xe,Le,Se,F,j;function k(){Be=new fb(O),Be.init(),Se=new GM(O,Be),Te=new rb(O,Be,e,Se),be=new VM(O,Be),Te.reversedDepthBuffer&&f&&be.buffers.depth.setReversed(!0),lt=new mb(O),Ae=new RM,Ve=new HM(O,Be,be,Ae,Te,Se,lt),ge=new ab(_),We=new ub(_),R=new b_(O),F=new ib(O,R),T=new db(O,R,lt,F),H=new xb(O,T,R,lt),ce=new gb(O,Te,Ve),le=new ob(Ae),J=new EM(_,ge,We,Be,Te,F,le),ie=new YM(_,Ae),K=new IM,Ie=new FM(Be),pe=new nb(_,ge,We,be,H,d,c),ye=new kM(_,H,Te),j=new ZM(O,lt,Te,be),xe=new sb(O,Be,lt),Le=new pb(O,Be,lt),lt.programs=J.programs,_.capabilities=Te,_.extensions=Be,_.properties=Ae,_.renderLists=K,_.shadowMap=ye,_.state=be,_.info=lt}k();let se=new zf(_,O);this.xr=se,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let E=Be.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=Be.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return U},this.setPixelRatio=function(E){E!==void 0&&(U=E,this.setSize(P,V,!1))},this.getSize=function(E){return E.set(P,V)},this.setSize=function(E,q,Q=!0){if(se.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}P=E,V=q,t.width=Math.floor(E*U),t.height=Math.floor(q*U),Q===!0&&(t.style.width=E+"px",t.style.height=q+"px"),this.setViewport(0,0,E,q)},this.getDrawingBufferSize=function(E){return E.set(P*U,V*U).floor()},this.setDrawingBufferSize=function(E,q,Q){P=E,V=q,U=Q,t.width=Math.floor(E*Q),t.height=Math.floor(q*Q),this.setViewport(0,0,E,q)},this.getCurrentViewport=function(E){return E.copy(I)},this.getViewport=function(E){return E.copy(fe)},this.setViewport=function(E,q,Q,ee){E.isVector4?fe.set(E.x,E.y,E.z,E.w):fe.set(E,q,Q,ee),be.viewport(I.copy(fe).multiplyScalar(U).round())},this.getScissor=function(E){return E.copy(me)},this.setScissor=function(E,q,Q,ee){E.isVector4?me.set(E.x,E.y,E.z,E.w):me.set(E,q,Q,ee),be.scissor(L.copy(me).multiplyScalar(U).round())},this.getScissorTest=function(){return we},this.setScissorTest=function(E){be.setScissorTest(we=E)},this.setOpaqueSort=function(E){X=E},this.setTransparentSort=function(E){Z=E},this.getClearColor=function(E){return E.copy(pe.getClearColor())},this.setClearColor=function(){pe.setClearColor(...arguments)},this.getClearAlpha=function(){return pe.getClearAlpha()},this.setClearAlpha=function(){pe.setClearAlpha(...arguments)},this.clear=function(E=!0,q=!0,Q=!0){let ee=0;if(E){let Y=!1;if(C!==null){let de=C.texture.format;Y=de===Nl||de===Dl||de===Ll}if(Y){let de=C.texture.type,Me=de===$n||de===hs||de===lo||de===uo||de===Cl||de===Il,Pe=pe.getClearColor(),Ee=pe.getClearAlpha(),ze=Pe.r,He=Pe.g,Oe=Pe.b;Me?(g[0]=ze,g[1]=He,g[2]=Oe,g[3]=Ee,O.clearBufferuiv(O.COLOR,0,g)):(x[0]=ze,x[1]=He,x[2]=Oe,x[3]=Ee,O.clearBufferiv(O.COLOR,0,x))}else ee|=O.COLOR_BUFFER_BIT}q&&(ee|=O.DEPTH_BUFFER_BIT),Q&&(ee|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O.clear(ee)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",he,!1),t.removeEventListener("webglcontextrestored",_e,!1),t.removeEventListener("webglcontextcreationerror",oe,!1),pe.dispose(),K.dispose(),Ie.dispose(),Ae.dispose(),ge.dispose(),We.dispose(),H.dispose(),F.dispose(),j.dispose(),J.dispose(),se.dispose(),se.removeEventListener("sessionstart",xn),se.removeEventListener("sessionend",Zo),Hn.stop()};function he(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function _e(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;let E=lt.autoReset,q=ye.enabled,Q=ye.autoUpdate,ee=ye.needsUpdate,Y=ye.type;k(),lt.autoReset=E,ye.enabled=q,ye.autoUpdate=Q,ye.needsUpdate=ee,ye.type=Y}function oe(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function re(E){let q=E.target;q.removeEventListener("dispose",re),Re(q)}function Re(E){Ge(E),Ae.remove(E)}function Ge(E){let q=Ae.get(E).programs;q!==void 0&&(q.forEach(function(Q){J.releaseProgram(Q)}),E.isShaderMaterial&&J.releaseShaderCache(E))}this.renderBufferDirect=function(E,q,Q,ee,Y,de){q===null&&(q=ue);let Me=Y.isMesh&&Y.matrixWorld.determinant()<0,Pe=ly(E,q,Q,ee,Y);be.setMaterial(ee,Me);let Ee=Q.index,ze=1;if(ee.wireframe===!0){if(Ee=T.getWireframeAttribute(Q),Ee===void 0)return;ze=2}let He=Q.drawRange,Oe=Q.attributes.position,it=He.start*ze,gt=(He.start+He.count)*ze;de!==null&&(it=Math.max(it,de.start*ze),gt=Math.min(gt,(de.start+de.count)*ze)),Ee!==null?(it=Math.max(it,0),gt=Math.min(gt,Ee.count)):Oe!=null&&(it=Math.max(it,0),gt=Math.min(gt,Oe.count));let Lt=gt-it;if(Lt<0||Lt===1/0)return;F.setup(Y,ee,Pe,Q,Ee);let St,vt=xe;if(Ee!==null&&(St=R.get(Ee),vt=Le,vt.setIndex(St)),Y.isMesh)ee.wireframe===!0?(be.setLineWidth(ee.wireframeLinewidth*Ye()),vt.setMode(O.LINES)):vt.setMode(O.TRIANGLES);else if(Y.isLine){let ke=ee.linewidth;ke===void 0&&(ke=1),be.setLineWidth(ke*Ye()),Y.isLineSegments?vt.setMode(O.LINES):Y.isLineLoop?vt.setMode(O.LINE_LOOP):vt.setMode(O.LINE_STRIP)}else Y.isPoints?vt.setMode(O.POINTS):Y.isSprite&&vt.setMode(O.TRIANGLES);if(Y.isBatchedMesh)if(Y._multiDrawInstances!==null)$r("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),vt.renderMultiDrawInstances(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount,Y._multiDrawInstances);else if(Be.get("WEBGL_multi_draw"))vt.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let ke=Y._multiDrawStarts,Rt=Y._multiDrawCounts,ut=Y._multiDrawCount,Tn=Ee?R.get(Ee).bytesPerElement:1,Cr=Ae.get(ee).currentProgram.getUniforms();for(let An=0;An<ut;An++)Cr.setValue(O,"_gl_DrawID",An),vt.render(ke[An]/Tn,Rt[An])}else if(Y.isInstancedMesh)vt.renderInstances(it,Lt,Y.count);else if(Q.isInstancedBufferGeometry){let ke=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,Rt=Math.min(Q.instanceCount,ke);vt.renderInstances(it,Lt,Rt)}else vt.render(it,Lt)};function ht(E,q,Q){E.transparent===!0&&E.side===Mn&&E.forceSinglePass===!1?(E.side=tn,E.needsUpdate=!0,mt(E,q,Q),E.side=Kn,E.needsUpdate=!0,mt(E,q,Q),E.side=Mn):mt(E,q,Q)}this.compile=function(E,q,Q=null){Q===null&&(Q=E),p=Ie.get(Q),p.init(q),v.push(p),Q.traverseVisible(function(Y){Y.isLight&&Y.layers.test(q.layers)&&(p.pushLight(Y),Y.castShadow&&p.pushShadow(Y))}),E!==Q&&E.traverseVisible(function(Y){Y.isLight&&Y.layers.test(q.layers)&&(p.pushLight(Y),Y.castShadow&&p.pushShadow(Y))}),p.setupLights();let ee=new Set;return E.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let de=Y.material;if(de)if(Array.isArray(de))for(let Me=0;Me<de.length;Me++){let Pe=de[Me];ht(Pe,Q,Y),ee.add(Pe)}else ht(de,Q,Y),ee.add(de)}),p=v.pop(),ee},this.compileAsync=function(E,q,Q=null){let ee=this.compile(E,q,Q);return new Promise(Y=>{function de(){if(ee.forEach(function(Me){Ae.get(Me).currentProgram.isReady()&&ee.delete(Me)}),ee.size===0){Y(E);return}setTimeout(de,10)}Be.get("KHR_parallel_shader_compile")!==null?de():setTimeout(de,10)})};let ct=null;function wn(E){ct&&ct(E)}function xn(){Hn.stop()}function Zo(){Hn.start()}let Hn=new zg;Hn.setAnimationLoop(wn),typeof self<"u"&&Hn.setContext(self),this.setAnimationLoop=function(E){ct=E,se.setAnimationLoop(E),E===null?Hn.stop():Hn.start()},se.addEventListener("sessionstart",xn),se.addEventListener("sessionend",Zo),this.render=function(E,q){if(q!==void 0&&q.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),se.enabled===!0&&se.isPresenting===!0&&(se.cameraAutoUpdate===!0&&se.updateCamera(q),q=se.getCamera()),E.isScene===!0&&E.onBeforeRender(_,E,q,C),p=Ie.get(E,v.length),p.init(q),v.push(p),ne.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),De.setFromProjectionMatrix(ne,Yn,q.reversedDepth),$=this.localClippingEnabled,Xe=le.init(this.clippingPlanes,$),m=K.get(E,y.length),m.init(),y.push(m),se.enabled===!0&&se.isPresenting===!0){let de=_.xr.getDepthSensingMesh();de!==null&&Er(de,q,-1/0,_.sortObjects)}Er(E,q,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(X,Z),Ne=se.enabled===!1||se.isPresenting===!1||se.hasDepthSensing()===!1,Ne&&pe.addToRenderList(m,E),this.info.render.frame++,Xe===!0&&le.beginShadows();let Q=p.state.shadowsArray;ye.render(Q,E,q),Xe===!0&&le.endShadows(),this.info.autoReset===!0&&this.info.reset();let ee=m.opaque,Y=m.transmissive;if(p.setupLights(),q.isArrayCamera){let de=q.cameras;if(Y.length>0)for(let Me=0,Pe=de.length;Me<Pe;Me++){let Ee=de[Me];Rr(ee,Y,E,Ee)}Ne&&pe.render(E);for(let Me=0,Pe=de.length;Me<Pe;Me++){let Ee=de[Me];Ko(m,E,Ee,Ee.viewport)}}else Y.length>0&&Rr(ee,Y,E,q),Ne&&pe.render(E),Ko(m,E,q);C!==null&&A===0&&(Ve.updateMultisampleRenderTarget(C),Ve.updateRenderTargetMipmap(C)),E.isScene===!0&&E.onAfterRender(_,E,q),F.resetDefaultState(),S=-1,w=null,v.pop(),v.length>0?(p=v[v.length-1],Xe===!0&&le.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function Er(E,q,Q,ee){if(E.visible===!1)return;if(E.layers.test(q.layers)){if(E.isGroup)Q=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(q);else if(E.isLight)p.pushLight(E),E.castShadow&&p.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||De.intersectsSprite(E)){ee&&Ce.setFromMatrixPosition(E.matrixWorld).applyMatrix4(ne);let Me=H.update(E),Pe=E.material;Pe.visible&&m.push(E,Me,Pe,Q,Ce.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||De.intersectsObject(E))){let Me=H.update(E),Pe=E.material;if(ee&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Ce.copy(E.boundingSphere.center)):(Me.boundingSphere===null&&Me.computeBoundingSphere(),Ce.copy(Me.boundingSphere.center)),Ce.applyMatrix4(E.matrixWorld).applyMatrix4(ne)),Array.isArray(Pe)){let Ee=Me.groups;for(let ze=0,He=Ee.length;ze<He;ze++){let Oe=Ee[ze],it=Pe[Oe.materialIndex];it&&it.visible&&m.push(E,Me,it,Q,Ce.z,Oe)}}else Pe.visible&&m.push(E,Me,Pe,Q,Ce.z,null)}}let de=E.children;for(let Me=0,Pe=de.length;Me<Pe;Me++)Er(de[Me],q,Q,ee)}function Ko(E,q,Q,ee){let Y=E.opaque,de=E.transmissive,Me=E.transparent;p.setupLightsView(Q),Xe===!0&&le.setGlobalState(_.clippingPlanes,Q),ee&&be.viewport(I.copy(ee)),Y.length>0&&Is(Y,q,Q),de.length>0&&Is(de,q,Q),Me.length>0&&Is(Me,q,Q),be.buffers.depth.setTest(!0),be.buffers.depth.setMask(!0),be.buffers.color.setMask(!0),be.setPolygonOffset(!1)}function Rr(E,q,Q,ee){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[ee.id]===void 0&&(p.state.transmissionRenderTarget[ee.id]=new li(1,1,{generateMipmaps:!0,type:Be.has("EXT_color_buffer_half_float")||Be.has("EXT_color_buffer_float")?ho:$n,minFilter:Jn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:st.workingColorSpace}));let de=p.state.transmissionRenderTarget[ee.id],Me=ee.viewport||I;de.setSize(Me.z*_.transmissionResolutionScale,Me.w*_.transmissionResolutionScale);let Pe=_.getRenderTarget(),Ee=_.getActiveCubeFace(),ze=_.getActiveMipmapLevel();_.setRenderTarget(de),_.getClearColor(B),z=_.getClearAlpha(),z<1&&_.setClearColor(16777215,.5),_.clear(),Ne&&pe.render(Q);let He=_.toneMapping;_.toneMapping=ki;let Oe=ee.viewport;if(ee.viewport!==void 0&&(ee.viewport=void 0),p.setupLightsView(ee),Xe===!0&&le.setGlobalState(_.clippingPlanes,ee),Is(E,Q,ee),Ve.updateMultisampleRenderTarget(de),Ve.updateRenderTargetMipmap(de),Be.has("WEBGL_multisampled_render_to_texture")===!1){let it=!1;for(let gt=0,Lt=q.length;gt<Lt;gt++){let St=q[gt],vt=St.object,ke=St.geometry,Rt=St.material,ut=St.group;if(Rt.side===Mn&&vt.layers.test(ee.layers)){let Tn=Rt.side;Rt.side=tn,Rt.needsUpdate=!0,Fe(vt,Q,ee,ke,Rt,ut),Rt.side=Tn,Rt.needsUpdate=!0,it=!0}}it===!0&&(Ve.updateMultisampleRenderTarget(de),Ve.updateRenderTargetMipmap(de))}_.setRenderTarget(Pe,Ee,ze),_.setClearColor(B,z),Oe!==void 0&&(ee.viewport=Oe),_.toneMapping=He}function Is(E,q,Q){let ee=q.isScene===!0?q.overrideMaterial:null;for(let Y=0,de=E.length;Y<de;Y++){let Me=E[Y],Pe=Me.object,Ee=Me.geometry,ze=Me.group,He=Me.material;He.allowOverride===!0&&ee!==null&&(He=ee),Pe.layers.test(Q.layers)&&Fe(Pe,q,Q,Ee,He,ze)}}function Fe(E,q,Q,ee,Y,de){E.onBeforeRender(_,q,Q,ee,Y,de),E.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),Y.onBeforeRender(_,q,Q,ee,E,de),Y.transparent===!0&&Y.side===Mn&&Y.forceSinglePass===!1?(Y.side=tn,Y.needsUpdate=!0,_.renderBufferDirect(Q,q,ee,Y,E,de),Y.side=Kn,Y.needsUpdate=!0,_.renderBufferDirect(Q,q,ee,Y,E,de),Y.side=Mn):_.renderBufferDirect(Q,q,ee,Y,E,de),E.onAfterRender(_,q,Q,ee,Y,de)}function mt(E,q,Q){q.isScene!==!0&&(q=ue);let ee=Ae.get(E),Y=p.state.lights,de=p.state.shadowsArray,Me=Y.state.version,Pe=J.getParameters(E,Y.state,de,q,Q),Ee=J.getProgramCacheKey(Pe),ze=ee.programs;ee.environment=E.isMeshStandardMaterial?q.environment:null,ee.fog=q.fog,ee.envMap=(E.isMeshStandardMaterial?We:ge).get(E.envMap||ee.environment),ee.envMapRotation=ee.environment!==null&&E.envMap===null?q.environmentRotation:E.envMapRotation,ze===void 0&&(E.addEventListener("dispose",re),ze=new Map,ee.programs=ze);let He=ze.get(Ee);if(He!==void 0){if(ee.currentProgram===He&&ee.lightsStateVersion===Me)return bc(E,Pe),He}else Pe.uniforms=J.getUniforms(E),E.onBeforeCompile(Pe,_),He=J.acquireProgram(Pe,Ee),ze.set(Ee,He),ee.uniforms=Pe.uniforms;let Oe=ee.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Oe.clippingPlanes=le.uniform),bc(E,Pe),ee.needsLights=uy(E),ee.lightsStateVersion=Me,ee.needsLights&&(Oe.ambientLightColor.value=Y.state.ambient,Oe.lightProbe.value=Y.state.probe,Oe.directionalLights.value=Y.state.directional,Oe.directionalLightShadows.value=Y.state.directionalShadow,Oe.spotLights.value=Y.state.spot,Oe.spotLightShadows.value=Y.state.spotShadow,Oe.rectAreaLights.value=Y.state.rectArea,Oe.ltc_1.value=Y.state.rectAreaLTC1,Oe.ltc_2.value=Y.state.rectAreaLTC2,Oe.pointLights.value=Y.state.point,Oe.pointLightShadows.value=Y.state.pointShadow,Oe.hemisphereLights.value=Y.state.hemi,Oe.directionalShadowMap.value=Y.state.directionalShadowMap,Oe.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Oe.spotShadowMap.value=Y.state.spotShadowMap,Oe.spotLightMatrix.value=Y.state.spotLightMatrix,Oe.spotLightMap.value=Y.state.spotLightMap,Oe.pointShadowMap.value=Y.state.pointShadowMap,Oe.pointShadowMatrix.value=Y.state.pointShadowMatrix),ee.currentProgram=He,ee.uniformsList=null,He}function rn(E){if(E.uniformsList===null){let q=E.currentProgram.getUniforms();E.uniformsList=xo.seqWithValue(q.seq,E.uniforms)}return E.uniformsList}function bc(E,q){let Q=Ae.get(E);Q.outputColorSpace=q.outputColorSpace,Q.batching=q.batching,Q.batchingColor=q.batchingColor,Q.instancing=q.instancing,Q.instancingColor=q.instancingColor,Q.instancingMorph=q.instancingMorph,Q.skinning=q.skinning,Q.morphTargets=q.morphTargets,Q.morphNormals=q.morphNormals,Q.morphColors=q.morphColors,Q.morphTargetsCount=q.morphTargetsCount,Q.numClippingPlanes=q.numClippingPlanes,Q.numIntersection=q.numClipIntersection,Q.vertexAlphas=q.vertexAlphas,Q.vertexTangents=q.vertexTangents,Q.toneMapping=q.toneMapping}function ly(E,q,Q,ee,Y){q.isScene!==!0&&(q=ue),Ve.resetTextureUnits();let de=q.fog,Me=ee.isMeshStandardMaterial?q.environment:null,Pe=C===null?_.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Qt,Ee=(ee.isMeshStandardMaterial?We:ge).get(ee.envMap||Me),ze=ee.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,He=!!Q.attributes.tangent&&(!!ee.normalMap||ee.anisotropy>0),Oe=!!Q.morphAttributes.position,it=!!Q.morphAttributes.normal,gt=!!Q.morphAttributes.color,Lt=ki;ee.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Lt=_.toneMapping);let St=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,vt=St!==void 0?St.length:0,ke=Ae.get(ee),Rt=p.state.lights;if(Xe===!0&&($===!0||E!==w)){let fn=E===w&&ee.id===S;le.setState(ee,E,fn)}let ut=!1;ee.version===ke.__version?(ke.needsLights&&ke.lightsStateVersion!==Rt.state.version||ke.outputColorSpace!==Pe||Y.isBatchedMesh&&ke.batching===!1||!Y.isBatchedMesh&&ke.batching===!0||Y.isBatchedMesh&&ke.batchingColor===!0&&Y.colorTexture===null||Y.isBatchedMesh&&ke.batchingColor===!1&&Y.colorTexture!==null||Y.isInstancedMesh&&ke.instancing===!1||!Y.isInstancedMesh&&ke.instancing===!0||Y.isSkinnedMesh&&ke.skinning===!1||!Y.isSkinnedMesh&&ke.skinning===!0||Y.isInstancedMesh&&ke.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&ke.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&ke.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&ke.instancingMorph===!1&&Y.morphTexture!==null||ke.envMap!==Ee||ee.fog===!0&&ke.fog!==de||ke.numClippingPlanes!==void 0&&(ke.numClippingPlanes!==le.numPlanes||ke.numIntersection!==le.numIntersection)||ke.vertexAlphas!==ze||ke.vertexTangents!==He||ke.morphTargets!==Oe||ke.morphNormals!==it||ke.morphColors!==gt||ke.toneMapping!==Lt||ke.morphTargetsCount!==vt)&&(ut=!0):(ut=!0,ke.__version=ee.version);let Tn=ke.currentProgram;ut===!0&&(Tn=mt(ee,q,Y));let Cr=!1,An=!1,Jo=!1,Ct=Tn.getUniforms(),Nn=ke.uniforms;if(be.useProgram(Tn.program)&&(Cr=!0,An=!0,Jo=!0),ee.id!==S&&(S=ee.id,An=!0),Cr||w!==E){be.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),Ct.setValue(O,"projectionMatrix",E.projectionMatrix),Ct.setValue(O,"viewMatrix",E.matrixWorldInverse);let yn=Ct.map.cameraPosition;yn!==void 0&&yn.setValue(O,ae.setFromMatrixPosition(E.matrixWorld)),Te.logarithmicDepthBuffer&&Ct.setValue(O,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(ee.isMeshPhongMaterial||ee.isMeshToonMaterial||ee.isMeshLambertMaterial||ee.isMeshBasicMaterial||ee.isMeshStandardMaterial||ee.isShaderMaterial)&&Ct.setValue(O,"isOrthographic",E.isOrthographicCamera===!0),w!==E&&(w=E,An=!0,Jo=!0)}if(Y.isSkinnedMesh){Ct.setOptional(O,Y,"bindMatrix"),Ct.setOptional(O,Y,"bindMatrixInverse");let fn=Y.skeleton;fn&&(fn.boneTexture===null&&fn.computeBoneTexture(),Ct.setValue(O,"boneTexture",fn.boneTexture,Ve))}Y.isBatchedMesh&&(Ct.setOptional(O,Y,"batchingTexture"),Ct.setValue(O,"batchingTexture",Y._matricesTexture,Ve),Ct.setOptional(O,Y,"batchingIdTexture"),Ct.setValue(O,"batchingIdTexture",Y._indirectTexture,Ve),Ct.setOptional(O,Y,"batchingColorTexture"),Y._colorsTexture!==null&&Ct.setValue(O,"batchingColorTexture",Y._colorsTexture,Ve));let Un=Q.morphAttributes;if((Un.position!==void 0||Un.normal!==void 0||Un.color!==void 0)&&ce.update(Y,Q,Tn),(An||ke.receiveShadow!==Y.receiveShadow)&&(ke.receiveShadow=Y.receiveShadow,Ct.setValue(O,"receiveShadow",Y.receiveShadow)),ee.isMeshGouraudMaterial&&ee.envMap!==null&&(Nn.envMap.value=Ee,Nn.flipEnvMap.value=Ee.isCubeTexture&&Ee.isRenderTargetTexture===!1?-1:1),ee.isMeshStandardMaterial&&ee.envMap===null&&q.environment!==null&&(Nn.envMapIntensity.value=q.environmentIntensity),An&&(Ct.setValue(O,"toneMappingExposure",_.toneMappingExposure),ke.needsLights&&hy(Nn,Jo),de&&ee.fog===!0&&ie.refreshFogUniforms(Nn,de),ie.refreshMaterialUniforms(Nn,ee,U,V,p.state.transmissionRenderTarget[E.id]),xo.upload(O,rn(ke),Nn,Ve)),ee.isShaderMaterial&&ee.uniformsNeedUpdate===!0&&(xo.upload(O,rn(ke),Nn,Ve),ee.uniformsNeedUpdate=!1),ee.isSpriteMaterial&&Ct.setValue(O,"center",Y.center),Ct.setValue(O,"modelViewMatrix",Y.modelViewMatrix),Ct.setValue(O,"normalMatrix",Y.normalMatrix),Ct.setValue(O,"modelMatrix",Y.matrixWorld),ee.isShaderMaterial||ee.isRawShaderMaterial){let fn=ee.uniformsGroups;for(let yn=0,xu=fn.length;yn<xu;yn++){let Ps=fn[yn];j.update(Ps,Tn),j.bind(Ps,Tn)}}return Tn}function hy(E,q){E.ambientLightColor.needsUpdate=q,E.lightProbe.needsUpdate=q,E.directionalLights.needsUpdate=q,E.directionalLightShadows.needsUpdate=q,E.pointLights.needsUpdate=q,E.pointLightShadows.needsUpdate=q,E.spotLights.needsUpdate=q,E.spotLightShadows.needsUpdate=q,E.rectAreaLights.needsUpdate=q,E.hemisphereLights.needsUpdate=q}function uy(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return M},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(E,q,Q){let ee=Ae.get(E);ee.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,ee.__autoAllocateDepthBuffer===!1&&(ee.__useRenderToTexture=!1),Ae.get(E.texture).__webglTexture=q,Ae.get(E.depthTexture).__webglTexture=ee.__autoAllocateDepthBuffer?void 0:Q,ee.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,q){let Q=Ae.get(E);Q.__webglFramebuffer=q,Q.__useDefaultFramebuffer=q===void 0};let fy=O.createFramebuffer();this.setRenderTarget=function(E,q=0,Q=0){C=E,M=q,A=Q;let ee=!0,Y=null,de=!1,Me=!1;if(E){let Ee=Ae.get(E);if(Ee.__useDefaultFramebuffer!==void 0)be.bindFramebuffer(O.FRAMEBUFFER,null),ee=!1;else if(Ee.__webglFramebuffer===void 0)Ve.setupRenderTarget(E);else if(Ee.__hasExternalTextures)Ve.rebindTextures(E,Ae.get(E.texture).__webglTexture,Ae.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Oe=E.depthTexture;if(Ee.__boundDepthTexture!==Oe){if(Oe!==null&&Ae.has(Oe)&&(E.width!==Oe.image.width||E.height!==Oe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ve.setupDepthRenderbuffer(E)}}let ze=E.texture;(ze.isData3DTexture||ze.isDataArrayTexture||ze.isCompressedArrayTexture)&&(Me=!0);let He=Ae.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(He[q])?Y=He[q][Q]:Y=He[q],de=!0):E.samples>0&&Ve.useMultisampledRTT(E)===!1?Y=Ae.get(E).__webglMultisampledFramebuffer:Array.isArray(He)?Y=He[Q]:Y=He,I.copy(E.viewport),L.copy(E.scissor),D=E.scissorTest}else I.copy(fe).multiplyScalar(U).floor(),L.copy(me).multiplyScalar(U).floor(),D=we;if(Q!==0&&(Y=fy),be.bindFramebuffer(O.FRAMEBUFFER,Y)&&ee&&be.drawBuffers(E,Y),be.viewport(I),be.scissor(L),be.setScissorTest(D),de){let Ee=Ae.get(E.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+q,Ee.__webglTexture,Q)}else if(Me){let Ee=q;for(let ze=0;ze<E.textures.length;ze++){let He=Ae.get(E.textures[ze]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+ze,He.__webglTexture,Q,Ee)}}else if(E!==null&&Q!==0){let Ee=Ae.get(E.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Ee.__webglTexture,Q)}S=-1},this.readRenderTargetPixels=function(E,q,Q,ee,Y,de,Me,Pe=0){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ee=Ae.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Me!==void 0&&(Ee=Ee[Me]),Ee){be.bindFramebuffer(O.FRAMEBUFFER,Ee);try{let ze=E.textures[Pe],He=ze.format,Oe=ze.type;if(!Te.textureFormatReadable(He)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Te.textureTypeReadable(Oe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=E.width-ee&&Q>=0&&Q<=E.height-Y&&(E.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Pe),O.readPixels(q,Q,ee,Y,Se.convert(He),Se.convert(Oe),de))}finally{let ze=C!==null?Ae.get(C).__webglFramebuffer:null;be.bindFramebuffer(O.FRAMEBUFFER,ze)}}},this.readRenderTargetPixelsAsync=async function(E,q,Q,ee,Y,de,Me,Pe=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ee=Ae.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Me!==void 0&&(Ee=Ee[Me]),Ee)if(q>=0&&q<=E.width-ee&&Q>=0&&Q<=E.height-Y){be.bindFramebuffer(O.FRAMEBUFFER,Ee);let ze=E.textures[Pe],He=ze.format,Oe=ze.type;if(!Te.textureFormatReadable(He))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Te.textureTypeReadable(Oe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let it=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,it),O.bufferData(O.PIXEL_PACK_BUFFER,de.byteLength,O.STREAM_READ),E.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Pe),O.readPixels(q,Q,ee,Y,Se.convert(He),Se.convert(Oe),0);let gt=C!==null?Ae.get(C).__webglFramebuffer:null;be.bindFramebuffer(O.FRAMEBUFFER,gt);let Lt=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await fg(O,Lt,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,it),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,de),O.deleteBuffer(it),O.deleteSync(Lt),de}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,q=null,Q=0){let ee=Math.pow(2,-Q),Y=Math.floor(E.image.width*ee),de=Math.floor(E.image.height*ee),Me=q!==null?q.x:0,Pe=q!==null?q.y:0;Ve.setTexture2D(E,0),O.copyTexSubImage2D(O.TEXTURE_2D,Q,0,0,Me,Pe,Y,de),be.unbindTexture()};let dy=O.createFramebuffer(),py=O.createFramebuffer();this.copyTextureToTexture=function(E,q,Q=null,ee=null,Y=0,de=null){de===null&&(Y!==0?($r("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),de=Y,Y=0):de=0);let Me,Pe,Ee,ze,He,Oe,it,gt,Lt,St=E.isCompressedTexture?E.mipmaps[de]:E.image;if(Q!==null)Me=Q.max.x-Q.min.x,Pe=Q.max.y-Q.min.y,Ee=Q.isBox3?Q.max.z-Q.min.z:1,ze=Q.min.x,He=Q.min.y,Oe=Q.isBox3?Q.min.z:0;else{let Un=Math.pow(2,-Y);Me=Math.floor(St.width*Un),Pe=Math.floor(St.height*Un),E.isDataArrayTexture?Ee=St.depth:E.isData3DTexture?Ee=Math.floor(St.depth*Un):Ee=1,ze=0,He=0,Oe=0}ee!==null?(it=ee.x,gt=ee.y,Lt=ee.z):(it=0,gt=0,Lt=0);let vt=Se.convert(q.format),ke=Se.convert(q.type),Rt;q.isData3DTexture?(Ve.setTexture3D(q,0),Rt=O.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(Ve.setTexture2DArray(q,0),Rt=O.TEXTURE_2D_ARRAY):(Ve.setTexture2D(q,0),Rt=O.TEXTURE_2D),O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,q.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,q.unpackAlignment);let ut=O.getParameter(O.UNPACK_ROW_LENGTH),Tn=O.getParameter(O.UNPACK_IMAGE_HEIGHT),Cr=O.getParameter(O.UNPACK_SKIP_PIXELS),An=O.getParameter(O.UNPACK_SKIP_ROWS),Jo=O.getParameter(O.UNPACK_SKIP_IMAGES);O.pixelStorei(O.UNPACK_ROW_LENGTH,St.width),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,St.height),O.pixelStorei(O.UNPACK_SKIP_PIXELS,ze),O.pixelStorei(O.UNPACK_SKIP_ROWS,He),O.pixelStorei(O.UNPACK_SKIP_IMAGES,Oe);let Ct=E.isDataArrayTexture||E.isData3DTexture,Nn=q.isDataArrayTexture||q.isData3DTexture;if(E.isDepthTexture){let Un=Ae.get(E),fn=Ae.get(q),yn=Ae.get(Un.__renderTarget),xu=Ae.get(fn.__renderTarget);be.bindFramebuffer(O.READ_FRAMEBUFFER,yn.__webglFramebuffer),be.bindFramebuffer(O.DRAW_FRAMEBUFFER,xu.__webglFramebuffer);for(let Ps=0;Ps<Ee;Ps++)Ct&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ae.get(E).__webglTexture,Y,Oe+Ps),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ae.get(q).__webglTexture,de,Lt+Ps)),O.blitFramebuffer(ze,He,Me,Pe,it,gt,Me,Pe,O.DEPTH_BUFFER_BIT,O.NEAREST);be.bindFramebuffer(O.READ_FRAMEBUFFER,null),be.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(Y!==0||E.isRenderTargetTexture||Ae.has(E)){let Un=Ae.get(E),fn=Ae.get(q);be.bindFramebuffer(O.READ_FRAMEBUFFER,dy),be.bindFramebuffer(O.DRAW_FRAMEBUFFER,py);for(let yn=0;yn<Ee;yn++)Ct?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Un.__webglTexture,Y,Oe+yn):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Un.__webglTexture,Y),Nn?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,fn.__webglTexture,de,Lt+yn):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,fn.__webglTexture,de),Y!==0?O.blitFramebuffer(ze,He,Me,Pe,it,gt,Me,Pe,O.COLOR_BUFFER_BIT,O.NEAREST):Nn?O.copyTexSubImage3D(Rt,de,it,gt,Lt+yn,ze,He,Me,Pe):O.copyTexSubImage2D(Rt,de,it,gt,ze,He,Me,Pe);be.bindFramebuffer(O.READ_FRAMEBUFFER,null),be.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else Nn?E.isDataTexture||E.isData3DTexture?O.texSubImage3D(Rt,de,it,gt,Lt,Me,Pe,Ee,vt,ke,St.data):q.isCompressedArrayTexture?O.compressedTexSubImage3D(Rt,de,it,gt,Lt,Me,Pe,Ee,vt,St.data):O.texSubImage3D(Rt,de,it,gt,Lt,Me,Pe,Ee,vt,ke,St):E.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,de,it,gt,Me,Pe,vt,ke,St.data):E.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,de,it,gt,St.width,St.height,vt,St.data):O.texSubImage2D(O.TEXTURE_2D,de,it,gt,Me,Pe,vt,ke,St);O.pixelStorei(O.UNPACK_ROW_LENGTH,ut),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Tn),O.pixelStorei(O.UNPACK_SKIP_PIXELS,Cr),O.pixelStorei(O.UNPACK_SKIP_ROWS,An),O.pixelStorei(O.UNPACK_SKIP_IMAGES,Jo),de===0&&q.generateMipmaps&&O.generateMipmap(Rt),be.unbindTexture()},this.initRenderTarget=function(E){Ae.get(E).__webglFramebuffer===void 0&&Ve.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Ve.setTextureCube(E,0):E.isData3DTexture?Ve.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Ve.setTexture2DArray(E,0):Ve.setTexture2D(E,0),be.unbindTexture()},this.resetState=function(){M=0,A=0,C=null,be.reset(),F.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Yn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=st._getDrawingBufferColorSpace(e),t.unpackColorSpace=st._getUnpackColorSpace()}};var{sin:bo,PI:gh,min:Hf,max:vo}=Math,or=(n,e,t,i,s)=>W((n-e)/t)*(1-W((n-i)/s)),Hi=6.72,Gf=48;function us(n,e){let t=n-(e?0:.47),i=or(t,.15,.53,.97,.42),s=or(t,.78,.18,1.55,.31),r=W((n-2.49)/1.21),o=bo(r*gh),a=e?or(n,1.81,.31,2.27,.28):0,c=or(n,3.78,.39,4.85,.46),l=or(n,e?2.22:2.61,.76,5.02,.71),h=or(n,e?5.22:5,.59,6.13,.8),u=W((t-.73)/.21),f=e?2.22:4.77,d=W((t-.68)/.12)*(1-W((n-f+.16)/.16)),g=1-W((t-1.47)/.39);return{u:t,raise:i,chew:s,gather:r,walk:o,dab:a,wipe:c,turn:l,shy:h,bitten:u,cream:d,plate:g}}function Xg(n,e){e>=.68&&(n.mochiCream=e<2.22),e>=1.15&&(n.cream=e<4.77),e>=4.77&&(n.wiped=!0)}function qg(n,e,t){let i=n.name==="mochi",s=i?1:-1,r=n.node,{u:o,raise:a,chew:c,gather:l,walk:h,dab:u,wipe:f,turn:d,shy:g,plate:x}=us(e,i),m=bo(t*2.26+s),p=bo(gh*l*7)*h,y=bo(13*o)*c,v=or(o,.86,.23,1.35,.46);n.root.rotation.set(.035*a,s*(.23+.35*h-.07*f-.31*g),s*(-.036*d+.076*g)+.058*p+.016*m,"ZXY"),n.model.position.y=-1+.057*Math.abs(p)+.015*m+.018*y+.036*v-.033*g,r.Head.rotation.set(.028+.228*a-.206*v+.055*y+.192*g+(i?-.055:.074)*f,s*(.042+.51*d-.39*g+.08*l),s*(-.065-.155*d+.13*g+.04*m+.046*y),"YXZ");let _=a>.85||v>.68||!i&&f>.59||g>.74||u>.64;r.Lids.visible=_,r.EyeL.visible=r.EyeR.visible=!_,r.Flush.visible=g>.065||v>.54||!i&&f>.6,r.Flush.position.z=.366+.048*vo(g,v,f),r.Smile.scale.y=1+.39*a+.28*y,r.BrowL.rotation.z=i?d*.35:-g*.21,r.BrowR.rotation.z=-r.BrowL.rotation.z*.61;for(let b of[-1,1]){let M=b<0?r.LegL:r.LegR;M.rotation.x=b*.58*p,M.position.y=.464+.081*vo(0,b*p);let A=b<0?r.ArmL:r.ArmR;A.rotation.set(-.22-.11*m-b*.48*p,0,b*(.11+.09*h)),A.position.set(b*.356,.906,0),A.scale.setScalar(1);let C=i&&b>0?d*(1-h):0,S=vo(x,C,g);if(S>0){let w=g*.9,I=new G(b*(.345-.04*w),.713+a*.145+.29*C+.484*w,.445+w*.068);I.sub(A.position);let L=new Ut().setFromUnitVectors(new G(b*.147,-.274,.168).normalize(),I.clone().normalize());A.quaternion.slerp(L,S),A.scale.setScalar(1+(Hf(1.46,I.length()/.354)-1)*S)}}n.dish&&(n.dish.visible=x>.001,n.dish.scale.setScalar(vo(.001,x)),n.dish.position.set(0,.744+.137*a,.696-.107*a),n.dish.rotation.x=.197-.18*a)}function Yg(n,e,t){let{dab:i,wipe:s}=us(t,!0),r=vo(i,s);if(!r||!n||!e)return;let o=i>0,a=o?-1:1,c=o?n.node.ArmL:n.node.ArmR,l=o?n.node.Head:e.node.Head,h=o?(t-2.08)*5:(t-4.14)*2.35,u=.089*bo(gh*h),f=l.localToWorld(new G(-.034+u,.394-.045*bo(gh*h*2),.709)),g=c.parent.worldToLocal(f).sub(c.position),x=g.length(),m=Hf(.385,vo(0,x-.48));if(x>1.14)return;let p=new Ut().setFromUnitVectors(new G(.147*a,-.274,.168).normalize(),g.normalize());c.position.addScaledVector(g,r*m),c.scale.setScalar(c.scale.x+(Hf(1.48,(x-m)/.35387)-c.scale.x)*r),c.quaternion.slerp(p,r)}var{sin:Ga,cos:Wf,PI:LA,max:_h,min:Zg,exp:Kg}=Math,Wa=n=>Zg(1,_h(0,n));function Mo(n){return n=Wa(n),n*n*(3-2*n)}var yh=n=>1-(1-Wa(n))**3,Va=[.91,1.895,2.88],jn=[4.64,4.94,5.24,5.54],ar=.87,Xf=5.84,So=.345,Ha=[[-.51,-.01],[-.17,-.11],[.17,-.11],[.51,-.01]];function Xa(n,e,t){return[50+n*100/4.1,50-((e-1.19)*Wf(So)-t*Ga(So))*100/4.1]}function wo(n){return Xa(Ha[n][0],2.47,Ha[n][1])}function qf(n,e){let t=yh((n.age-jn[e])/.135),{strength:i}=vu(n,e);if(!["assembling","lit","blowing"].includes(n.phase))return 0;if(n.reduced)return i;let s=n.age;return t*i*(1+.055*Ga(16*s+e*3.25)+.041*Wf(23*s-e)+.45*Kg(-_h(0,s-jn[e])*9))}function vh(n){if(n.chapter!=="cake"||!["assembling","lit","blowing"].includes(n.phase))return{shade:0,warmth:0};let e=Mo((n.age-3.18)/1.35)*(n.phase==="blowing"?1-Mo((n.blowTime-.16)/1.22):1),t=0;for(let i=0;i<4;i++)t+=qf(n,i)*.25;return{shade:e,warmth:t}}function fs(n,e,t){return n<=0||n>.8?0:Ga(n*e)*Kg(-n*t)}function bh(n){let e=-.41*(1-Mo(n/4.36)),t=-.88*(1-yh(n/.51))-Va.reduce((a,c)=>a+.034*fs(n-c,26,13),0),i=.16+t,s=Va.map((a,c)=>{let l=n-a,h=Wa(1+l/.58),u=(2.06-.19*c)*(1-h*h),d=1-.158*(fs(l,24,11)+.25*fs(l-.985,23,13)),g=yh((l-.055)/.395),x=l-.985,m=yh(x/.174),p=fs(x,22,12),y=i+u,v=y+.36*d;return i=v+.16*(1.4-.4*m)*(1-p*.085),{u:h,height:u,y,sy:d,sx:1/Math.sqrt(d),lean:(c===1?-.068:.046)*(1-h),fillingY:v,spread:g,squeeze:m,bulge:1+p*.043,compression:1-p*.085}}),r=Mo((n-2.94)/.72),o=1-(1-Mo((n-3.66)/1.95))**1.45;return{plate:t,layers:s,tilt:e,coat:r,pour:o}}function Mh(n,e){let t=n-3.39-[.47,.31,.14,0,.052,.203,.377,.533][e],i=Wa(1+t/.39),s=c=>c<0||c>1?0:4*c*(1-c),r=1.36*(1-i*i)+.118*s(t/.22)+.022*s((t-.22)/.096),o=.245*fs(t,43,21)+.09*fs(t-.22,49,27),a=(e%2?1:-1)*(.34*(1-i)+.26*fs(t,23,8));return{lift:r,wobble:a,squash:o,drop:i}}function Sh(n,e){let t=n-4.07-e*.092,i=Wa(1+t/.46);return{u:i,lift:.96*(1-i*i)-.047*fs(t,33,15)}}var xh=n=>{let e=Ga(n*19.34+1)*19864.7;return e-Math.floor(e)};function wh(n,e,t){Va.forEach((i,s)=>{let r=n-i;if(!(r<0||r>.93))for(let o=0;o<(e?16:30);o++){let a=181*s+o,c=(xh(a)-.5)*3.93,l=.36+xh(a+33)*1.37,h=.65+xh(a+72)*1.94,u=.058+s*.52,f=(h+Math.sqrt(h*h+30*u))/15,d=1.259+l*Zg(r,f)+l*.21*_h(0,r-f),g=r<=f?u+h*r-7.5*r*r:d<1.58?_h(0,(r-f)*(.96-7.5*(r-f))):-(r-f)*3,x=(.008+.018*xh(a+105))*(1-Mo((r-f-.042)/.205));x>5e-4&&t(Ga(c)*d,.18+g,Wf(c)*d,x,a,r)}})}var{PI:Gi,sin:lr,cos:KM,min:Jg,max:cr,abs:JM}=Math,qa=n=>cr(0,Jg(1,n)),Ya=.54,Qn=2.23;function $g(n){return n=qa(n),n-.029*lr(6*Gi*n)-.021*lr(Gi*n)}function jg(n,e,t){let i=e-n.x,s=t-n.y,r=qa(s/n.length),o=$g(r),a=JM(i)>cr(18,s*1.22),c=cr(-1,Jg(1,(n.u-.5)*2.7+i/n.size*4.6));return{depth:o,across:a,grip:c,done:r>=1&&!a,x:qa(n.u+i/n.size),y:qa(n.v+s/n.size)}}function Qg(n,e){let t=W((n-.717)/.204),i=n<Ya?n/Ya:1,s=$g((n-.897)/.404),r=i-W((n-Ya)/.275)+s-W((n-1.301)/.314),o=(e.tool?.grip||0)*(1-W((n-.525)/.22)),a=Gi/4*t+o*.348,c=lr(Gi*qa(r)),l=1.778-1.592*r+.194*lr(Gi*t)+.295*W((n-1.54)/.148);return{angle:a,lift:l,travel:r,down:i,second:s,turn:t,x:.23*o,z:.033*c,rock:.086+.047*c+.047*(1-r),cream:W((n-.12)/.23),size:W(n/.082)*(1-W((n-1.526)/.164))}}function Yf(n){let e=W((n-1.545)/(Qn-1.545));return{slide:e,lift:.085*e+.14*lr(Gi*e),gap:.036*W((n-.91)/.414)*(1-e)}}function Zf(n){let e=n.shareTime??0;return{tuck:W((e-1.89)/1.47),float:n.reduced?0:lr(e*2.53)*.029*W(e/.7)}}function e0(n,e){let t=new en({color:16774875,roughness:.46}),i=new At,s=new Ks(1,11,7);for(let[c,l,h,u,f]of[[1.24,.072,.019,.126,.034],[1.32,.047,.025,.061,.045],[1.423,.028,.015,.048,.083],[.98,.046,.022,.087,.02],[1.19,.07,-.024,.108,.041],[1.375,.063,-.022,.079,.05]]){let d=new je(s,t);d.position.set(c,l,h),d.scale.set(u,f,.03),i.add(d)}n.Knife.add(i);let r=new Ft({color:7090206}),o=new hi(1,1,1),a=[0,Gi/4].map(c=>{let l=new At;l.rotation.y=c;let h=()=>{let u=new je(o,r);return l.add(u),u};return e.add(l),{group:l,top:h(),face:h(),lip:h()}});return{dab:i,seams:a}}function t0(n,e,t){let{dab:i,seams:s}=n.bakery.tools,r=n.node.Knife;if(t<=0||t>=Qn){r.visible=!1;for(let{group:a}of s)a.visible=!1;return}let o=Qg(t,e);r.visible=o.size>.001,r.position.set(o.x,o.lift,o.z),r.rotation.set(0,o.angle-Gi/2,o.rock,"YXZ"),r.scale.setScalar(cr(.001,o.size)),i.visible=o.cream>0,i.scale.set(1,cr(.001,o.cream),cr(.001,o.cream));for(let[a,c]of s.entries()){let l=a?o.second:o.down,h=W(l/.23),u=cr(.001,(l-.078)*1.54),{group:f,top:d,face:g,lip:x}=c;f.visible=l>.026,d.scale.set(.025,.016,1.26*h),d.position.set(0,1.697,.63*h),x.scale.set(.024,.08*h,.117),x.position.set(0,1.65,1.267),x.visible=l>.21,g.visible=l>.09,g.scale.set(.027,u,.046),g.position.set(0,1.625-.5*u,1.318)}}function n0(n){let e=document.createElement("div");e.className="cut-art",e.setAttribute("aria-hidden","true"),e.innerHTML=`<svg viewBox="0 0 100 100">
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
  </svg>`,n.append(e);let t=e.querySelector(".steel"),i=e.querySelector(".clotted"),s=e.querySelectorAll("path[pathLength],path[pathlength]");return r=>{let o=r.cutTime,a=Qg(o,r),{slide:c,lift:l}=Yf(o),{float:h,tuck:u}=Zf(r),f=W((o-Qn)/.69),d=n.style;if(d.setProperty("--rise",-u*16-h*23+"%"),d.setProperty("--gift-size",String(1-u*.24)),d.setProperty("--slice-x",9+c*11+"%"),d.setProperty("--slice-y",6+c*7-l*22+"%"),d.setProperty("--retire",String(f)),n.classList.toggle("open-slice",o>=1.55),e.hidden=o<=0||o>Qn,e.hidden)return;let[g,x]=Xa(a.x,a.lift,a.z),m=54*lr(a.angle),p=18*KM(a.angle)-22*a.rock;t.setAttribute("transform",`translate(${g} ${x}) rotate(${Math.atan2(p,m)*180/Gi}) scale(${Math.hypot(m,p)/55} 1)`),t.style.opacity=a.size,i.style.opacity=a.cream,s.forEach((y,v)=>y.style.strokeDasharray=(v?a.second:a.down)+" 1")}}var{cos:Th,sin:To,PI:Ao,min:Kf,max:$M}=Math,Jf=n=>Kf(1,$M(0,n)),Za=n=>n.toFixed(3)+"%",i0=n=>Za(-n*100*Th(So)/4.1);function jM(n){function e(d){let g=document.createElement("i");return g.className="part "+d,n.append(g),g.style}let t=e("plate"),i=e("base"),s=e("filling1"),r=e("middle"),o=e("filling2"),a=e("top"),c=e("syrup"),l=[],h=[];function u(d,g){let x=[0,33,50,68,100];g.forEach((m,p)=>{let y=e(d);y.clipPath="inset(0 "+(100-x[p+1])+"% 0 "+x[p]+"%)",y.transformOrigin=[26,39,59,74][p]+"% "+(d==="fruit"?43:31)+"%",l[m]=y})}u("orchard",[5,4,3,2]);for(let d=0;d<4;d++){let g=e("wicks"),x=wo(d)[0];g.clipPath="inset(0 "+Za(96-x)+" 0 "+Za(x-4)+")",h.push(g)}u("fruit",[6,7,0,1]),e("loose-piece");function f(d,g,x,m=1,p=1,y=0){d.opacity=Jf(g),d.transform="translateY("+i0(x)+") rotate("+y+"rad) scale("+m+","+p+")"}return d=>{let g=bh(d);f(t,d*3.4,g.plate,1,1,g.tilt*.077),g.layers.forEach((x,m)=>{f([i,r,a][m],x.u*7,x.y-.16-.52*m,x.sx,x.sy,x.lean),m!==2&&f([s,o][m],x.spread*6,x.fillingY-.52-.52*m,x.spread*(.856+.144*x.squeeze)*x.bulge,(1.4-.4*x.squeeze)*x.compression)}),c.clipPath="ellipse("+Za(33*g.coat)+" "+Za(15*g.coat+12*g.pour)+" at 50% 39%)",c.transform="translateY("+i0(g.layers[2].y-1.2)+")",l.forEach((x,m)=>{let p=Mh(d,m);f(x,p.drop*5,p.lift,1+p.squash*.5,1-p.squash,p.wobble)}),h.forEach((x,m)=>{let p=Sh(d,m);f(x,p.u*5,p.lift)})}}function QM(n,e,t,i,s){let r=Jf(i),o=r*r*(3-2*r),a=t<2?-1:1,c=To(Ao*r)**2,l=(t===0||t===3?1:.6)*s;return[n[0]+(e[0]-n[0])*o+a*l*.077*To(2*Ao*r)*c,n[1]+(e[1]-n[1])*o-l*.176*c]}function eS(n,e,t,i,s){n.globalAlpha=s;let r=n.createRadialGradient(e,t,0,e,t,i);r.addColorStop(0,"#fffbe0"),r.addColorStop(.18,"#ffda5c"),r.addColorStop(.42,"#ff962667"),r.addColorStop(1,"#ff773000"),n.fillStyle=r,n.fillRect(e-i,t-i,i*2,i*2),n.beginPath();for(let o=0;o<8;o++){let a=o*Ao/4,c=i*(o%2?.09:.59);n.lineTo(e+c*To(a),t+c*Th(a))}n.fillStyle="#fffce3",n.fill()}function tS(n,e,t,i,s){let r=1+(s-jn[t])/ar;if(r<0||r>1.32)return;let[o,a]=wo(t),c=[i.left+i.width*.5,i.top+i.height*.5],l=[e.left+o*e.width/100,e.top+a*e.height/100],h=Kf(e.width,innerHeight*.5),u=x=>QM(c,l,t,x,h),f=Jf(1-(r-1)*3.1);for(let x=29;x>=0;x--){let m=r-x*.011;if(m<0||m>1)continue;let[p,y]=u(m),v=(1-x/30)*f;n.globalAlpha=v*.9,n.fillStyle=x%3?"#ffcf65":"#fffdeb",n.beginPath(),n.arc(p,y,.32+2.55*v,0,Ao*2),n.fill();let _=47*x+14*t;n.fillRect(p+To(_)*x*.45,y+Th(_)*x*.66,1.6,1.6)}let[d,g]=u(r);if(eS(n,d,g,h*(r<1?.06:.11),f),r>=1)for(let x=0;x<10;x++){let m=2*Ao*x/10+t,p=(1-f)*h*(.053+.051*To(x*8)**2);n.globalAlpha=f,n.fillStyle="#ffe393",n.fillRect(d+Th(m)*p,g+To(m)*p,1.75,1.75)}}function s0(n,e){let t=jM(e),i=Array.from(document.querySelectorAll(".fireflies i")),s=document.createElement("canvas");s.className="candle-trails",s.setAttribute("aria-hidden","true"),s.hidden=!0,document.body.append(s);let r,o,a=-1;return c=>{let{age:l,reduced:h,phase:u}=c,f=c.chapter==="cake",d=f&&u==="assembling",g=!n.classList.contains("live"),{shade:x,warmth:m}=vh(c),p=[x.toFixed(3),m.toFixed(2),f].join("/");p!==o&&(o=p,document.body.style.setProperty("--evening",x.toFixed(3)),document.body.style.setProperty("--candlelight",m.toFixed(2))),d&&g&&t(l);let y=d?jn.reduce((C,S)=>C+ +(l>=S-ar),0):0;a!==y&&(i.forEach((C,S)=>C.classList.toggle("flying",S<y)),a=y);let v=l>=jn[0]-ar;if(!d||h||!(v||g&&l>.9)){s.hidden=!0;return}if(r??=s.getContext("2d"),!r)return;let _=n.getBoundingClientRect(),b=Kf(devicePixelRatio||1,c.limited?1:1.75,Math.sqrt(25e5/(innerWidth*innerHeight))),M=Math.round(innerWidth*b),A=Math.round(innerHeight*b);(s.width!==M||s.height!==A)&&(s.width=M,s.height=A),s.hidden=!1,r.setTransform(b,0,0,b,0,0),r.clearRect(0,0,innerWidth,innerHeight),r.globalAlpha=1,g&&wh(l,c.limited,(C,S,w,I,L,D)=>{let[B,z]=Xa(C,S,w),P=I*_.width/4.1;r.fillStyle=["#f1ac59","#ffce79","#ffdfaf"][L%3],r.beginPath(),r.ellipse(_.left+B*_.width/100,_.top+z*_.height/100,P*1.3,P,L+17*D,0,Ao*2),r.fill()}),v&&i.forEach((C,S)=>tS(r,_,S,C.getBoundingClientRect(),l))}}var{sin:ds,PI:$f,max:nS,min:iS}=Math,ps=2.88,Ka=.86,r0=4.09,hr=5.84;function o0(n){let e=(d,g)=>W((n-d)/(g-d)),t=e(0,.56)-e(1.24,1.92),i=e(.09,.55)-e(1.05,1.64),s=e(.54,.8)-e(.89,1.12),r=.59-.58*e(.36,.67)+.92*e(.68,.86)-.92*e(.9,1.08)+.58*e(1.18,1.57),o=e(.815,.91)*(1-e(.92,1.32)),a=e(1.15,1.35)-e(2.8,3.03),l=(n<Ka?0:ds((n-Ka)*52)*Math.exp(-13*(n-Ka)))*1.62+a*(.34*ds(53*n)+.17*ds(36*n)),h=iS(1,nS(0,(n-1.19)/1.78)),u=h*.7+W(h)*.3,f=e(1.93,4.04);return{rest:1-e(0,.68),move:t,focus:i,press:s,aperture:r,flash:o,shake:l,feed:u,develop:f,wheel:t*.84+.19*ds($f*e(0,.48))-.11*ds($f*e(.4,.73))}}function a0(n,e,t=!1){let{pose:i="cheeks",shot:s=0,step:r}=n,o=r==="idle"?-1:n.t,a=n.prep??ps,c=e<0,l=c?.96:1.08,h=(x,m)=>({action:x,u:Math.max(0,Math.min(1,m)),distance:l});if(t)return h(r==="ready"?"clap":c?"shoot":i,.74);if(a<ps)return c?a<1.41?h("scoop",W((a-.47)/.94)):a<2.48?h("direct",(a-1.41)/1.07):h("shoot",W((a-2.48)/.4)*.49):a<1.12?h("listen",a):a<2.24?h("tidy",(a-1.12)/1.12):(l+=.15*ds($f*W((a-2.24)/.62)),h("sway",W((a-2.24)/.64)));if(r==="idle"){let x=a-ps;return h(c?"shoot":i,.49+.14*ds(x*(c?1.89:2.21)))}let u=W((o-2.03)/1.12),f=W((o-1.31)/.85),d=W((o-4.1)/.83);if(l=c?.96-.46*f+.048*d:1.08-.835*u+.215*d,o<1.43)return c?h("shoot",(.49+.51*W(o/.62))*(1-W((o-1)/.43))):h(i,.16+.71*W(o/.71));if(o<4.06)return c?h("study",W((o-1.43)/.74)):o<2.03?h("watch",(o-1.43)/.83):o<3.15?h("walk",u*2.75%1):h("lookPrint",W((o-3.15)/.52));let g=o-4.06-(c?.15:0);return g<.58?h("jump",g/.58):o<hr?h(c||s%2===0?"clap":"star",(g-.58)*2.2%1):h(c?"proud":"rosy",.48+.085*ds(o*1.9))}function c0(n,e,t){let i=n.t,s=W((i-1.48)/.6)*(1-W((i-3.82)/.28)),r=W((i-2.78)/.64);return{x:t.x-.253*t.width+r*((e.x+t.x)*.5-t.x+.253*t.width),y:t.y+(.166-.015*r)*t.width,width:t.width*.238*s,angle:-.22+.36*r}}var{sin:Wt,cos:ei,PI:jf,min:sS,max:HA}=Math,Ah=2*jf,rS=(n,e,t)=>n+(e-n)*t;function Eh(n,e){for(let[t,i]of e)n.addColorStop(t,i);return n}function ur(n,e,t=0,i=!1,s=null){let r=n.canvas.width;s||(n.setTransform(r/400,0,0,r/400,0,0),n.clearRect(0,0,400,400),n.translate(200,213-16*e)),n.rotate((i?-.23:.13)+.06*Wt(t*1.08));let o=.93-.62*e+.042*ei(t*.93),a=(f,d,g)=>[f,ei(o)*d-Wt(o)*g],c=.65+.35*e;n.scale(c,c),n.save();let l=s?.scatter||0;n.globalAlpha*=1-W(l*1.8);for(let f of[-.18,1,2.17,2.82,4.36,5.45]){n.save(),n.rotate(f);let d=(166+19*Wt(13*f))*(.61+.39*W(e*1.65)),g=Eh(n.createLinearGradient(0,-20,0,25),[[0,"#7db27c"],[.49,"#6a9c74"],[.51,"#4c7964"],[1,"#9eb674"]]);n.beginPath(),n.moveTo(0,0),n.bezierCurveTo(58,-37,d-15,-28,d,-6),n.bezierCurveTo(d-40,12,d-54,53,0,0),n.fillStyle=g,n.fill(),n.beginPath(),n.moveTo(24,0),n.quadraticCurveTo(d*.75,6,d-3,-6),n.strokeStyle="#e6f3b095",n.lineWidth=2,n.stroke(),n.restore()}n.restore();function h(){let f=(.01+W((e-.46)/.42))*(1-.995*W(l*1.95)),[d,g]=a(0,0,29);n.save(),n.translate(d,g),n.scale(f,f*ei(o));let x=Eh(n.createRadialGradient(-4,-3,2,0,0,36),[[0,"#ffdb6e"],[.56,"#ffad38"],[1,"#b64123"]]);n.fillStyle=x,n.beginPath(),n.arc(0,0,35,0,Ah),n.fill();for(let m=0;m<59;m++){let p=m*2.39996,y=Math.sqrt(m)*4.9;n.beginPath(),n.arc(ei(p)*y,Wt(p)*y+3,3.6,0,Ah),n.fillStyle="#b442169c",n.fill(),n.beginPath(),n.arc(ei(p)*y,Wt(p)*y,3.6,0,Ah),n.fillStyle=m%3?"#fff5a6":"#ffdf4f",n.fill()}n.restore()}let u=[];for(let f=0;f<4;f++){let d=[10,9,8,7][f];for(let g=0;g<d;g++){let x=Ah*g/d+.775*f+.035*Wt(g*27)+.08*e,m=W((e-f*.132-.064*(.5+.5*Wt(g*7+f)))/.536),p=rS(.12+f*.043,1.84-f*.232,m)+.038*Wt(g+t*1.5),y=(145-f*22)*(1+.074*Wt(g*8+f)),v=y*Wt(p)+8,_=y*.75*ei(p)+16+f*5,b=(.45+.037*f)*y*(.75+.25*m),M=f*12+5*Wt(x-.08*e);u.push({a:x,phase:m,radius:y,length:v,rise:_,width:b,row:f,depth:M})}}u.push({depth:42,center:!0}),u.sort((f,d)=>f.depth-d.depth);for(let f of u){let _=function(L,D,B=0){let z=m*L+x*.135*Wt(jf*L),P=p*L+x*(.23*Wt(jf*L)+D*D*.19+B),V=y*(D+.09*L*L);return a(ei(d)*z-Wt(d)*V,Wt(d)*z+ei(d)*V,P)};if(f.center){h();continue}let{a:d,phase:g,radius:x,length:m,rise:p,width:y,row:v}=f;if(n.save(),l){let L=W((l-.069*v-.07*(1+Wt(5*d)))/.645),D=d+1.09*L;n.translate(L*(480+250*ei(d*3))*ei(D),L*186*Wt(D)-L*L*96),n.rotate(L*(1.6+Wt(3*d+t))),n.scale(1-.62*L,1-.48*L),n.globalAlpha*=1-W((L-.42)/.57)}let b=_(.02,0),M=_(1,0),A=(s?.hue??(i?8:333))+14*g+3*Wt(d)+2*v,C=6*ei(d+1.1)-1.85*v,S=L=>"hsl("+A+",88%,"+sS(98,L+C)+"%)",w=Eh(n.createLinearGradient(...b,...M),[[0,S(32)],[.34,S(46)],[.66,S(66)],[.91,S(83)],[1,S(94)]]);n.beginPath(),n.moveTo(...b),n.bezierCurveTo(..._(.3,-.39),..._(.48,-1.17),..._(.8,-.91)),n.bezierCurveTo(..._(.97,-.79,.04),..._(1.09,-.34,.02),..._(.986,0,-.005)),n.bezierCurveTo(..._(1.12,.29),..._(.95,.91,.035),..._(.76,.96)),n.bezierCurveTo(..._(.44,1),..._(.26,.29),...b),n.fillStyle=w,n.fill();let I=Eh(n.createLinearGradient(..._(.7,-.84),..._(.7,.92)),[[0,"#fff9df9e"],[.28,"#fecbad20"],[.56,"#bb003924"],[.89,"#fff5db4d"],[1,"#fff8ddaf"]]);n.fillStyle=I,n.fill(),n.strokeStyle="#fffbdb92",n.lineWidth=1.2,n.stroke();for(let L=-2;L<=2;L++)n.beginPath(),n.moveTo(..._(.31,L*.089)),n.quadraticCurveTo(..._(.53,L*.143),..._(.86,L*.222)),n.strokeStyle="#fff5db2b",n.lineWidth=1,n.stroke();n.restore()}}var{sin:ti,cos:Eo,min:ms,max:Ja,PI:Wi,hypot:oS}=Math,kn=(n,e,t)=>n+(e-n)*t,Xi=4.16,l0=4.64;function Qf(n,e=0){let t=(o,a)=>W((n-o)/a),i=(o,a)=>W((e-o)/a),s=t(.54,1.18),r=i(2.08,2.56);return{arrive:s+.086*ti(Wi*t(1.27,.82)),light:t(0,.62)*(1-t(1.31,1.03)),walk:t(1.35,1.29),peek:t(2.17,.74)*(1-t(3.34,.81)),ready:t(3.45,.71),turn:i(.78,.74),reach:i(0,.85)*(1-i(1.52,.63)),lift:i(1.32,.38),hinge:i(1.56,.62),split:i(1.86,1.38),fly:r,keyFade:1-i(1.55,.46),reveal:i(1.86,.39),flare:i(4.02,.62)}}var aS=(n,e)=>W((n-.96)/1.1)*(1-W(e/1.52));function h0(n,e,t,i,s,r,o){let a=ms(t*.5-r*.45,s*.465+r*.43),c=e>0?W(ms(1,n.walk*1.16)):n.walk,l=kn(e>0?-r*.54:t+r*.54,i[0]-e*a,c),h=i[1]+s*.274+.049*r*ti(c*Wi),u=e>0?n.peek:n.reach;if(l=kn(l,i[0]-e*r*(e>0?.349:.645),u),h=kn(h,i[1]+s*.064+r*(e>0?.211:.015),u),o>2.55){let f=W((o-2.55)/.86);l=kn(l,i[0],f),h=kn(h,i[1]+.093*s,f)-ti(Wi*f)*s*.43,r*=1-.999*f}return{x:l,y:h,width:r}}function cS(n,e,t,i){let{x:s,y:r,width:o,action:a,u:c}=e,l=a==="haul"?Eo(4*Wi*c):ti(i*1.72)*.34,h=n.reach,u=kn(-.24-.091*l,.115,h),f=o*kn(.74,.81,h),d=s-o*.122-.65*f*Eo(u),g=r+o*(a==="sad"?.186:.108)-.029*o*l-.65*f*ti(u);return{x:kn(d,t.left+t.width*.5,h),y:kn(g,t.top+t.width*.571,h),length:f,angle:u,twist:n.turn*Wi,opacity:n.keyFade,pitch:-.81*h,depth:kn(o*1.94,t.width*.139,h)}}function u0(n,e){let t=0,i=0;for(;t<ms(n.length,e.length)&&n[t]===e[t];)t++;for(;i<ms(n.length,e.length)-t&&n.at(-1-i)===e.at(-1-i);)i++;let s=e.slice(t,e.length-i);if(s){let r=new Set;return Array.from(e,(o,a)=>{let c=(Number(o)+[0,2,4,6][a])%10;for(;r.has(c);)c=(c+1)%10;return r.add(c),{tone:c,digit:+o,index:a,erase:!1}}).slice(t,t+s.length)}return Array.from(n.slice(t,n.length-i),(r,o)=>({index:n.length-i-o-1,erase:!0}))}function f0(n){let e=y=>document.querySelector(y),t=e(".lock"),i=e("#beacon"),s=e("#flatKey"),r=e("#threshold"),o=e("#skipIntro"),a=e("#lock form"),c=r.getContext("2d"),l=document.createElement("img"),h=!1,u=-1,f,d,g=(y,v,_)=>y.style.setProperty("--"+v,String(_));function x(y,v,_){let b=n.lockCue=Qf(y,v),M=n.attention,A=M&&n.elapsed-M.at<2.2&&!n.reduced?1:0,C=1-Math.exp(-_*8);if(n.px+=((A?M.x/innerWidth*2-1:0)-n.px)*C,n.py+=((A?M.y/innerHeight*2-1:0)-n.py)*C,g(t,"pan",n.px*22+"%"),g(t,"rise",n.py*19+"%"),g(t,"facing",n.px*8+"deg"),g(t,"lift",n.py*-7+"deg"),d===y&&!v)return;d=y;let S=b.ready*(1-W(v/.48));a.inert!==(!!v||!b.ready)&&(a.inert=!!v||!b.ready),g(a,"ready",S),o.hidden=!!n.reduced||!v&&y>=Xi,!o.hidden&&o.textContent!==(v?"Skip flight":"Skip intro")&&(o.textContent=v?"Skip flight":"Skip intro"),g(t,"approach",b.arrive),g(t,"halo",b.light),g(t,"part",b.split*121+"%"),g(t,"swing",b.split*40+"deg"),g(t,"openGlow",b.reveal),g(t,"catch",b.lift),document.body.style.setProperty("--sunrise",String(aS(y,v))),g(t,"bodyAlpha",1-W((v-2.65)/.44)),g(t,"beamScale",.044+W(y/1.54)*1.32),g(t,"beamY",(-1+W(y/1.54))*11+"vh"),t.classList.toggle("released",b.lift>.6),!h&&y>=1.6&&(l.src=n.gardenURL,h=!0),v>0&&c&&!f&&(f=lS(()=>document.createElement("canvas"))),v>0&&(e("#flare").style.opacity=String(b.flare*.88))}function m(y,v){let _=t.getBoundingClientRect(),b=n.lockCue,M=n.key=cS(b,n.cast.cocoa,_,y);if(s.style.width=M.length*1.32+"px",s.style.transform="translate3d("+M.x+"px,"+M.y+"px,0) rotate("+M.angle+"rad) rotateY("+M.pitch+"rad) rotateX("+M.twist+"rad) translate(-4.545%,-50%)",s.style.opacity=M.opacity,s.hidden=t.classList.contains("live")||M.opacity===0||!b.walk,i.hidden=b.light===0,!c||!b.reveal||u>=0&&v-u<.027)return;u=v,r.hidden=!1;let A=innerWidth,C=innerHeight,S=ms(window.devicePixelRatio||1,n.limited?1:1.5,1560/Ja(A,C));(r.width!==Math.round(A*S)||r.height!==Math.round(C*S))&&(r.width=Math.round(A*S),r.height=Math.round(C*S)),c.setTransform(S,0,0,S,0,0),hS(c,A,C,b,_,l,v,f)}function p(){f=null,r.width=r.height=1,l.removeAttribute("src")}return{begin:x,paint:m,dispose:p}}function lS(n){return[0,1,2].map(e=>{let t=n();t.width=t.height=256;let i=t.getContext("2d");if(e<2)ur(i,e?.89:1,1.5,e===1);else{let s=i.createLinearGradient(0,76,0,180);for(let[r,o]of[[0,"#c7d887"],[.48,"#78a978"],[.51,"#578a70"],[1,"#a8bf7c"]])s.addColorStop(r,o);i.fillStyle=s,i.beginPath(),i.moveTo(0,128),i.bezierCurveTo(88,40,136,71,256,128),i.bezierCurveTo(163,191,86,206,0,128),i.fill()}return t})}function hS(n,e,t,i,s,r,o,a){let c=i.fly,l=ms(e,t),h=l*.54,u=kn(s.left+s.width/2,e/2,c),f=kn(s.top+s.width*.59,t*.5,c),d=i.reveal*(s.width*(.078+.415*i.split)+oS(e,t)*W((o-2.48)/1.06));if(n.clearRect(0,0,e,t),n.save(),n.beginPath(),n.arc(u,f,d,0,Wi*2),n.clip(),n.fillStyle="#ffecd4",n.fillRect(0,0,e,t),r?.naturalWidth){let m=Ja(e*1.7,t)*(1+c*.18),p=m*r.naturalWidth/r.naturalHeight;n.drawImage(r,u-p*.5,f-m*(.61+.19*c),p,m)}let g=n.createRadialGradient(u,f,0,u,f,l*.6);g.addColorStop(0,"#fffce6"),g.addColorStop(.36,"#ffe7a589"),g.addColorStop(1,"#ffbf9300"),n.fillStyle=g,n.fillRect(0,0,e,t);let x=c*6.91;for(let m=6;m>=0;m--){let p=1.56+m*.83-x;if(p<.14)continue;let y=h/p;n.save(),n.globalAlpha=W((p-.14)/.45)*ms(1,1.92/p),n.translate(u+ti(c*Wi*2+m*.58)*y*.116,f+Eo(c*5+m)*y*.082),n.scale(y,y),n.rotate(.096*ti(o*.6+m));for(let v of[-1,1]){n.save(),n.scale(v,1),n.strokeStyle="#ac954f",n.lineWidth=.012,n.beginPath(),n.moveTo(.88,2),n.bezierCurveTo(.81,.3,1.24,-1.08,-.012,-1.08),n.stroke();for(let _=0;_<24;_++){let b=ms(_/15,1)*1.57,M=.89*ti(b)+ti(2*_+m)*.027,A=-1.06*Eo(b)+Ja(_-15,0)*.16;if(!(Ja(Math.abs(y*M)-e,Math.abs(y*A)-t)>y*.3)){if(n.save(),n.translate(M,A),n.rotate(b+_*.81+m),n.drawImage(a[2],-.08,-.155,.38,.31),_%3!==1){let C=.214+.126*(.5+.5*Eo(_*3+m));n.rotate(ti(_*1.29+m)*.73),n.drawImage(a[(_+m)%2],-C*.5,-C*.5,C,C)}n.restore()}}n.restore()}n.restore()}for(let m=0;m<104;m++){let p=.42+(m*3.806+12-x)%10,y=h/p,v=m*2.4+o*.34,_=.5+m%10*.24;n.fillStyle=m%3?"#fffad6db":"#ff8fa9d9",n.beginPath(),n.ellipse(u+y*Eo(v)*_,f+y*ti(v)*_,y*.019,y*.008,o*2+m,0,Wi*2),n.fill()}if(n.restore(),d<Ja(e,t)){let m=n.createRadialGradient(u,f,d*.68,u,f,d*1.28);m.addColorStop(0,"#fff5cf00"),m.addColorStop(.51,"#fff2c6c4"),m.addColorStop(.55,"#fffadffc"),m.addColorStop(1,"#ffcd7700"),n.fillStyle=m,n.fillRect(0,0,e,t),n.strokeStyle="#fff5d9",n.lineWidth=1.7,n.shadowBlur=18,n.shadowColor="#ffbd40",n.beginPath(),n.arc(u,f,d,0,2*Wi),n.stroke(),n.shadowBlur=0}}var{sin:d0,PI:p0,min:td,max:g0,abs:ed}=Math,m0=n=>g0(-1,td(1,n)),Ro=(n,e,t,i)=>n+(e-n)*(1-Math.exp(-t*i));function Rh(){return{lastInput:0,taps:[0,0],visits:{},petals:0,prints:0,cream:!1,mochiCream:!1,wiped:!1,stumbles:0,helped:!1,shared:[0,0],lastShared:-1/0,secret:!1}}function fr(n){n.friends.lastInput=n.elapsed}function Ch(n,e){let t=n.friends;fr(n),(e==="flower"||e==="butterfly")&&t.petals++,t.cue={kind:e,at:n.elapsed,chapter:n.chapter}}function x0(n,e){let t=n.friends;return Ch(n,e?"cocoa":"mochi"),t.taps[e]++,!(n.chapter==="wish"||n.chapter==="finale")||n.crossing?.weight>.23||n.farewell||n.cast?.mochi&&!["whisper","hug","help","nestle","sit"].includes(n.cast.mochi.action)||((n.elapsed-t.lastShared>8||t.place!==n.chapter)&&(t.shared=[0,0]),t.place=n.chapter,t.lastShared=n.elapsed,t.shared[e]++,td(...t.shared)<3)?!1:(t.shared=[0,0],t.secret=!0,!0)}function y0(n,e){let t=n.friends;return e&&(fr(n),t.visits[n.chapter]=(t.visits[n.chapter]||0)+1,t.shared=[0,0],t.rescueAt=t.helpAt=null,t.cue?.chapter!==n.chapter&&(t.cue=null)),n.camera?.step==="ready"&&(t.prints=g0(t.prints,n.camera.shot||1)),n.phase==="served"&&n.shareTime!=null&&Xg(t,n.shareTime),n.phase==="assembling"&&(t.cream=t.mochiCream=t.wiped=!1),(ed(n.walk)>.045||n.opening||n.goodbye||n.farewell)&&fr(n),n.crossing?.weight>.23&&(t.shared=[0,0]),t.rescueAt!=null&&(n.crossing?.weight>.26||n.farewell)&&(t.rescueAt=null),!n.reduced&&n.chapter==="wish"&&!t.stumbles&&n.sceneAge>.55&&!n.farewell&&!(n.crossing?.weight>.1)&&ed(n.walk)<.09&&(t.rescueAt=n.elapsed,t.stumbles++),!n.reduced&&n.chapter==="finale"&&!t.helped&&!n.crossing&&n.elapsed-t.lastInput>5&&(t.helpAt=n.elapsed,t.helped=!0),(n.crossing||ed(n.walk)>.09)&&(t.helpAt=null),t.rescueAt==null?2:(n.elapsed-t.rescueAt)/1.58}var uS={flower:[["watch","star","cheeks"],["proud","wave","gaze"]],butterfly:[["watch","gaze","star"],["gaze","watch","listen"]],mochi:[["tidy","star","rosy","kiss"],["listen","proud","rosy"]],cocoa:[["cheeks","watch","tidy"],["proud","tidy","rosy","wave"]]};function _0(n,e){let t=n.friends,i=t.cue;if(!i||i.chapter!==n.chapter||n.reduced)return;let s=i.kind==="cocoa"?1:0,r=n.elapsed-i.at-(s===e?0:.28);if(r<0||r>2.06)return;let o=uS[i.kind][e],a=(i.kind==="flower"||i.kind==="butterfly"?t.petals:t.taps[s])-1;return{action:o[a%o.length],u:r/2.06}}function v0(n,e,t){let i=n-11-e*.61;if(!(i<=0))return i<.87?{action:"sit",u:i/.87}:t?{action:"nestle",u:td(1,(i-.87)/1.37)}:i>2.17+e*1.9&&i<4.37+e*1.9?{action:e?"stretch":"yawn",u:(i-2.17-e*1.9)/2.2}:i>7&&i<9.2?{action:e?"yawn":"stretch",u:(i-7)/2.2}:{action:"sit",u:1}}function b0(n,e,t,i){let s=e.side<0?1:0,r=n.elapsed,o=e.look??={x:0,y:0,hx:0,hy:0,left:0,right:0,focus:0,blink:0,heat:0,blinkAt:1.28+.87*s,earAt:2.14+1.58*s,glanceAt:0};if(n.reduced)return o;let a=r-o.blinkAt;if(o.blink=W(a/.079)*(1-W((a-.096)/.133)),a>.24){let v=!o.double&&Math.random()<.135;o.double=v,o.blinkAt=r+(v?.116:1.83+s*.57+Math.random()*3.32)}let c=r-o.earAt;c>.56&&(o.earAt=r+2.5+s+.7*Math.random()+Math.random()*4,o.ear=Math.random()>.5);let l=c>0&&c<.56?d0(p0*c/.56)*d0(p0*c/.221):0;o.left=o.ear?0:l,o.right=o.ear?l:0;let h=n.friends,u=r-(h.cue?.at??-100),f=u>=0&&u<1.62,d=s?"cocoa":"mochi";o.heat=Ro(o.heat,f&&h.cue.kind===d?.94:0,u<.65?6:3,i),r>=o.glanceAt&&(o.glanceAt=r+1.05+Math.random()*(s?3.27:2.08),o.gx=e.side*(Math.random()<.63?.76:-.56),o.gy=-Math.random()*.9);let g=o.gx,x=o.gy,m=t.action==="whisper"||t.action==="hug";f&&(g=e.side,x=-.06),(t.action==="watch"||f&&h.cue.kind==="butterfly")&&(g=e.side*.8,x=-.96);let p=n.attention;p&&r-p.at<2.3&&(g=m0((p.x-t.x)/(t.width*1.43)),x=m0((p.y-t.y+.17*t.width)/(t.width*1.35))),m&&(g=e.side,x=s?-.29:.16);let y=["catch","sad","rosy","rescue","help","tidy","dive","jump","shoot","nestle","yawn","shy","ears","secret"].includes(t.action);return o.focus=Ro(o.focus,y?0:m?.33:1,10,i),o.x=Ro(o.x,g,25,i),o.y=Ro(o.y,x,24,i),o.hx=Ro(o.hx,o.x,s?4.7:6.8,i),o.hy=Ro(o.hy,o.y,s?4.4:6,i),o}var{min:qi,max:Dn,abs:fS}=Math;function M0(n,e,t){let{top:i,width:s,left:r}=n,o=r+s/2,a=qi(o,e-o)-.26*s,c=Dn(44,qi(a-22,s*.365,t*.16,e*.26));return{size:c,offset:.26*s+c*.5+Dn(8,qi(42,(a-c)/2)),y:i+s}}function S0(n,e,t,i,s,r,o,a=0,c=null){if(!n?.width||n.top>t*1.34||n.top+n.width*1.2+64<-t*.35)return{x:s,y:r,width:o};let l=n.width,h=n.left+l*.5,u=qi(h,e-h),f=[[n.top+.014*l,n.top+.735*l,.5*l],[n.top+.57*l,n.top+1.19*l,.26*l],[n.top+1.19*l,n.top+1.19*l+64,82]];if(c?.height&&(f[1][1]=n.top+1.19*l,f[2]=[c.top+c.height+4,c.top+c.height+58,82],r-o*.5>=f[1][1]+2&&r+o*.5<=f[2][0]-2))return{x:s,y:r,width:o};let d=0;for(let[x,m,p]of f){let y=Dn(x-r,r-m,0),v=Dn(0,y-.5*o-3),_=r>m&&p===.5*l?.47+a*2.6:.47;d=Dn(d,p+6-v*_)}if(!d)return{x:s,y:r,width:o};o=qi(o,Dn(1,u-d-2));let g=Dn(d+o*.5,qi(u-o*.5-2,(h-s)*i));return{x:h-i*g,y:r,width:o}}function w0(n,e,t,i){let s=Dn(16/t,.045);return i.some(([r,o])=>fS(n-r/100)<=s+.016&&e>=o/100-.076-s&&e<=o/100+s)}function T0(n,e,t,i=!1){let s=Dn(1,n*e),r=i?1.2:n<=650?1.85:1.5;return Dn(.75,qi(t||1,r,Math.sqrt((i?9e5:22e5)/s)))}function A0(n){let e=n,t=0,i=0;return(s,r)=>(s<1||s>190||(t=s>Dn(38,r*1.45)?t+1:Dn(0,t-1),i=s<r+4?i+1:0,(t>=16||i>=240)&&(e=t>=16?Dn(qi(n,1),e-.25):qi(n,e+.125),t=i=0)),e)}function E0(n,e,t){let i=null,s=1/0;for(let r of n){let o=r.getBoundingClientRect();if(o.width<18||o.height<18)continue;let a=Math.abs(e-o.left-o.width/2),c=Math.abs(t-o.top-o.height/2);if(a>Math.max(22,o.width/2)||c>Math.max(22,o.height/2))continue;let l=a*a+c*c;l<s&&(s=l,i=r)}return i}function dS(n,e,t=42){let i=[{x:0,y:0,width:1,shade:0}],s=Math.max(0,e-2.97),r=Math.cos(13*s)*Math.exp(-4.8*s),o=0;for(let a=1;a<=t;a++){let c=a/t,l=.58*Math.exp(-n*2.08)*Math.sin(Math.PI*c)+(.25+.1*Math.sin(e*8))*r*c*c+.11*c;o+=n*Math.cos(l)/t,i.push({x:.009*c*c*n*r,y:o,width:1+.018*Math.sin(l)*c,shade:.18*Math.exp(-c*n*33)+.126*Math.abs(Math.sin(l))})}return i}function R0(n){let e=n?.getContext?.("2d");if(!e)return()=>!1;let t=document.createElement("canvas"),i=t.width=n.width,s=t.height=n.height,r=document.createElement("canvas");r.width=i,r.height=s;let o=r.getContext("2d"),a=t.getContext("2d");if(!a||!o)return()=>!1;let c,l;function h(u,f,d){let g=a.createLinearGradient(0,0,i,s);for(let[y,v]of[[0,"#fcf4e7"],[.54,"#fffefa"],[1,"#ffeeda"]])g.addColorStop(y,v);a.fillStyle=g,a.fillRect(0,0,i,s);let x=u.naturalWidth,m=u.naturalHeight,p=Math.min(x,m);a.drawImage(u,(x-p)/2,(m-p)*.31,p,p,28,28,i-56,i-56),a.save(),a.translate(i/2,s-66),a.rotate(-.035),a.fillStyle="#752847",a.textAlign="center",a.textBaseline="middle",a.font="700 62px Corinthia, cursive",a.fillText(f,0,d?-13:0,i-62),d&&(a.font="32px Delius, cursive",a.fillStyle="#935a44",a.fillText(d,0,39,i-50)),a.restore(),c=u,l=document.fonts?.status}return(u,f,d,g)=>{if(!u?.naturalWidth||!u.naturalHeight||!g.feed)return!1;(u!==c||l!==document.fonts?.status)&&h(u,f,d);let{feed:x,develop:m,t:p}=g,y=dS(x,p);o.drawImage(t,0,0),m<1&&(o.fillStyle="rgba(173,125,99,"+(1-m)+")",o.fillRect(28,28,i-56,i-56),o.fillStyle="rgba(248,217,183,"+.92*(1-m)**2+")",o.fillRect(28,28,i-56,i-56));let v=o.createLinearGradient(0,s*(1-x),0,s);for(let _=1;_<y.length;_++)v.addColorStop((_-1)/(y.length-2),"rgba(65,25,12,"+y[_].shade+")");o.fillStyle=v,o.fillRect(0,0,i,s),e.clearRect(0,0,i,s);for(let _=1;_<y.length;_++){let b=y[_-1],M=y[_],A=s*(1-x+x*(_-1)/(y.length-1)),C=s*x/(y.length-1),S=(i-10)*b.width,w=(i-S)/2+b.x*i,I=b.y*s,L=(M.y-b.y)*s+.94;e.drawImage(r,0,A,i,C,w,I,S,L)}return!0}}function C0(n,e,t,i,s){let r=document.querySelector("#snapshot"),o=r.querySelector("#shutter"),a=r.querySelector("#keepsake"),c=r.querySelector("#another"),l=r.querySelector("#photoHint"),h=R0(a.querySelector("canvas")),u=n.camera={step:"idle",prep:0,t:0,press:0,rest:1,shot:0,pose:"cheeks"},f=e.photos.length,d=Math.max(0,Math.min(f-1,Math.floor(Number(e.printPhoto)||2)-1)),g=["star","kiss","shy","cheeks"],x=[],m=d,p,y,v,_=!1,b=(I,L)=>r.style.setProperty("--"+I,L.toFixed(4)),M=I=>r.dataset.step=u.step=I;c.textContent="Print again";function A(){!u.failed&&p?.complete&&p.naturalWidth&&(u.developedImage=p)}function C(){if(!p||u.failed)return;let I=h(p,y,v,u);a.classList.toggle("curved",I),_=!I&&!p.naturalWidth}function S(){if(!["idle","ready"].includes(u.step))return;u.step==="ready"&&(u.prep=.5,document.activeElement===c&&o.focus({preventScroll:!0})),x.length||(x=g.filter(D=>D!==u.pose)),u.pose=x.splice(Math.floor(Math.random()*x.length),1)[0],m=n.albumUnlocked?(d+u.shot)%f:d,u.shot++,u.t=0,u.feed=0,u.initial=u.rest,u.flash=0,M("focus"),c.hidden=!0,a.hidden=a.disabled=!0,o.setAttribute("aria-disabled","true"),l.textContent="Hold that pose, Mochi\u2026";let I=p=t(m),L=e.photos[m];y=L[3]||e.printCaption||"Bhargavi \u2661",v=L[2]||(e.printDate??""),a.querySelector(".ink").textContent=y,a.querySelector(".when").textContent=v,a.setAttribute("aria-label","Enlarge your print. "+[y,v].filter(Boolean).join(", ")),u.failed=!1,I.onerror=()=>{I===p&&(u.failed=!0,l.textContent="That picture couldn\u2019t load. Try again.",a.hidden=!0)},I.onload=()=>{I===p&&(_=!0)},a.querySelector(".exposure").replaceChildren(I),document.querySelector("#pocketPrint img").src=I.src,_=!0,document.fonts?.ready?.then(()=>{_=!0}),w(0)}o.onclick=c.onclick=S,a.onclick=()=>{u.step==="ready"&&!u.failed&&i(m,!1,[y,v].filter(Boolean).join(" \xB7 "))};function w(I){if(n.chapter!=="snapshot"||n.crossing?.weight>.23){u.flash&&(u.flash=0,b("flash",0));return}let L=Math.max(0,ps-u.prep);if(u.prep=n.reduced?ps:u.prep+I,u.step==="idle")return;u.t=n.reduced?hr:u.t+Math.max(0,I-L);let D=u.t;if(u.step==="ready"){A(),_&&C();return}let B=o0(D);B.rest*=u.initial,Object.assign(u,B);for(let z of["rest","flash","feed","develop","focus","move","aperture","wheel","shake"])b(z,u[z]);D>=Ka&&u.step==="focus"&&(M("printing"),s.fx("shutter"),n.reduced||n.pulse?.(12),a.hidden=u.failed,u.failed||(l.textContent="Your photo is developing\u2026")),u.feed>0&&C(),D>=r0&&(M("ready"),A(),a.disabled=c.hidden=!1,o.removeAttribute("aria-disabled"),document.activeElement===o&&!a.hidden&&a.focus({preventScroll:!0}),u.failed||(l.textContent="Tap the print for a closer look."))}return w}function I0(n,e){let t=n.querySelector(".viewfinder"),i=n.querySelector("#larger"),s=n.querySelector("#smaller"),r=n.querySelector("#fit"),o=new Map,a=1,c=0,l=0,h=null;function u(){let x=(m,p)=>Math.max(-p,Math.min(p,m));c=x(c,(a-1)*t.clientWidth/2),l=x(l,(a-1)*t.clientHeight/2),t.querySelector("img").style.transform="translate("+c+"px,"+l+"px) scale("+a+")",r.textContent=Math.round(a*100)+"%",s.disabled=a<=1,i.disabled=a>=4,t.classList.toggle("enlarged",a>1)}function f(x){let m=a;a=Math.min(4,Math.max(1,x)),c*=a/m,l*=a/m,u()}function d(){o.clear(),h=null,c=l=0,f(1)}r.onclick=d,s.onclick=()=>f(a-.5),i.onclick=()=>f(a+.5),t.ondblclick=()=>f(a>1?1:2),n.addEventListener("keydown",x=>{(x.key==="+"||x.key==="=")&&i.click(),x.key==="-"&&s.click(),x.key==="0"&&d()});let g=()=>{let[x,m=x]=o.values(),p=t.getBoundingClientRect();return{cx:(x.clientX+m.clientX-p.width)/2-p.left,cy:(x.clientY+m.clientY-p.height)/2-p.top,distance:Math.max(1,Math.hypot(x.clientX-m.clientX,x.clientY-m.clientY))}};return t.onpointerdown=x=>{x.button!==0||o.size===2||(t.setPointerCapture(x.pointerId),o.set(x.pointerId,x),h={...g(),scale:a,x:c,y:l,swipe:a===1&&o.size===1})},t.onpointermove=x=>{if(!o.has(x.pointerId))return;o.set(x.pointerId,x);let{cx:m,cy:p,distance:y}=g(),v=y/h.distance;a=Math.min(4,Math.max(1,h.scale*v)),c=m+(h.x-h.cx)*a/h.scale,l=p+(h.y-h.cy)*a/h.scale,u()},t.onpointerup=t.onpointercancel=t.onlostpointercapture=x=>{if(!o.has(x.pointerId))return;o.set(x.pointerId,x);let{cx:m,cy:p}=g();o.delete(x.pointerId),o.size?h={...g(),scale:a,x:c,y:l,swipe:!1}:h.swipe&&x.type==="pointerup"&&Math.abs(h.cx-m)>Math.max(47,Math.abs(h.cy-p)*1.4)&&e(Math.sign(h.cx-m))},d}var nd={bloom:[["Look, it\u2019s opening!","A flower for you, Bhargavi."],["I\u2019ll wait here with you.","Let\u2019s follow the petals!"]],lock:[["I\u2019m Mochi! Just one tiny peek\u2026","Your birth year, birthday girl!"],["Cocoa here. This key is heavy!","Four digits and we\u2019re in!"]],sad:[["One more try?","Maybe a different year\u2026"],["We can try again.","You\u2019ve got this, Bhargavi!"]],portrait:[["Happy birthday, Bhargavi!","A whole garden for you!"],["That smile deserves applause!","I think the butterfly likes you."]],snapshot:[["Do you like this pose?","How about a little twirl?"],["Look this way, Mochi!","Ready? Say strawberries!"]],directing:[["Is my bow straight?","A little to the left?"],["One tiny step, Mochi\u2026","Right there! Hold that pose."]],developing:[["Let me see!","Wait for me, Cocoa!"],["Look at that smile!","Come see, Mochi!"]],printed:[["Look who\u2019s in the picture! \u2661","I\u2019m keeping this one."],["That smile is my favourite.","Tap the print for a closer look."]],roseCatch:[["A rose petal! I caught it!"],["Keep it safe, Mochi."]],moths:[["Over there, Cocoa!"],["Wait for me, little wings!"]],goldCatch:[["I caught a shooting star!"],["One for each of us!"]],blush:[["Why are my cheeks so warm?"],["Oh\u2026 you saw me blush."]],startled:[["Oh! My ears!","That tickled!"],["A little warning next time?","Was that the pink one?"]],balloons:[["Pick a balloon, make it pop!","There\u2019s a wish tucked inside."],["Which colour first?","I\u2019ll catch the little stars!"]],popped:[["L, O, V, E. That\u2019s for you!","Tap a letter to read it again."],["Four wishes, one little word.","Next stop, birthday cake!"]],assembling:[["I picked the strawberries!","Wait for the candles\u2026"],["We baked it for you!","I helped with the cream!"]],lit:[["Close your eyes and wish!","Ready to blow them out?"],["Take a big breath!","I\u2019ll wish right along with you."]],blowing:[["May it come true!"],["I think the stars heard you."]],ready:[["Swipe down for the first slice!","I\u2019ve got my plate!"],["A slice for me too?","I\u2019m ready for cake!"]],cutting:[["The first piece is yours!"],["Here come our slices!"]],served:[["Mmm\u2026 delicious!","Happy birthday, Bhargavi!"],["Best cake ever!","Is there cream on my nose?"]],wish:[["Psst\u2026  \u2022 \u2022 \u2022  \u2661","Just between us\u2026"],["I hear you, Mochi. \u2661","Your secret is safe with me."]],finale:[["Can we stay like this? \u2661","Home is right here."],["Just a little longer. \u2661","My favourite place is in your arms."]]};function P0(n){if(n.crossing?.weight>.23&&!n.farewell)return"bloom";if(n.chapter==="lock"&&n.elapsed-(n.sadAt??-99)<2.05)return"sad";if(n.chapter==="snapshot"&&n.camera){if(n.camera.step==="ready")return"printed";if(n.camera.step==="printing")return"developing";if(n.camera.prep<2.48)return"directing"}return n.chapter==="balloons"&&n.sky?.reaction!=null&&n.popAt.filter(e=>e!=null).length<4?["roseCatch","moths","goldCatch","blush"][n.sky.reaction]:n.chapter==="balloons"&&n.elapsed-n.popTime<.83&&n.popAt.filter(e=>e!=null).length<4?"startled":n.chapter==="balloons"&&n.popAt.filter(e=>e!=null).length===4?"popped":n.chapter==="cake"?n.phase==="dragging"?"ready":n.phase:n.chapter}function pS(n,e,t,i,s,r,o,a,c){let h=n+(a?1:-1)*t*(c?.153:.04),u=Math.max(8,Math.min(r-i-8,h-i*(a?.68:.32))),f=e-t*.44-s-12,d=f<Math.min(61,o*.09),g=Math.max(8,Math.min(o-s-8,d?e+.4*t+10:f));return{left:u,top:g,below:d,tail:Math.max(16,Math.min(i-16,h-u))}}function L0(n,e,t){let i={},s=-1,r=0,o,a;function c(){s<0||(s=-1,e.textContent="",e.removeAttribute("aria-label"),a?.cancel?.())}function l(){if(s<0)return;if(n.elapsed>=r||n.goodbye||n.overPool||o!==P0(n)){c();return}let u=t[s].getBoundingClientRect(),f=n.chapter==="wish"||n.chapter==="finale",d=pS(u.left+u.width/2,u.top+u.height/2,u.width,e.offsetWidth,e.offsetHeight,innerWidth,innerHeight,s===1,f);if(n.chapter==="snapshot"&&!n.crossing){let g=document.querySelector("#photoHint").getBoundingClientRect();d.top=Math.max(6,g.top+(g.height-e.offsetHeight)/2),d.below=!1}e.style.transform="translate3d("+d.left+"px,"+d.top+"px,0)",e.style.setProperty("--tip",d.tail+"px"),e.classList.toggle("below",d.below)}function h(u,f){o=P0(n);let d=(nd[o]||nd[n.chapter]||nd.assembling)[u],g=o+u,x=i[g]||0;s=u,r=n.elapsed+2.85,f||(i[g]=x+1);let m=n.friends,p;o==="served"&&m?.wiped?p=u?"She got it\u2026 now I\u2019m blushing.":"You\u2019re sweet enough, Cocoa.":o==="served"&&m?.cream&&n.shareTime>2.22?p=u?"Where? On my nose?":"Hold still, Cocoa\u2026":o==="portrait"&&n.gift?p=u?"I picked these for you.":"For me? They\u2019re beautiful!":m&&x>0&&x%3===2&&(o==="portrait"&&m.petals&&(p=u?"She\u2019s still watching those petals.":"Can we make it bloom again?"),o==="printed"&&m.prints>1&&(p=u?"One more for the scrapbook?":"Did you catch my new pose?"),o==="wish"&&m.cream&&u&&(p="Shh\u2026 and don\u2019t tell her about the icing!"),o==="finale"&&m.secret&&(p=u?"Our little note found you. \u2661":"We kept it between our paws. \u2661"),o==="finale"&&!m.secret&&(p=u?"Three taps each, just between us.":"There\u2019s something between our paws\u2026"),o==="lock"&&m.visits.lock&&(p=u?"A little help with the key?":"I see a garden in there!")),e.textContent=f||p||d[x%d.length],e.dataset.speaker=t[u].dataset.art,e.setAttribute("aria-label",(u?"Cocoa":"Mochi")+" says "+e.textContent),a?.cancel?.(),l(),n.reduced||(a=e.animate([{opacity:0,scale:".76"},{opacity:1,scale:"1.035",offset:.7},{opacity:1,scale:"1"}],{duration:240,easing:"ease-out"}))}return{frame:l,say:h,close:c}}var{hypot:rd,cos:D0,sin:Co,exp:Ih,min:Io,max:Ph,abs:id}=Math,$a=[.41,0,.78,.19],xi=.255,sd=(n,e,t)=>Ph(e,Io(t,n)),mS=[1,.86,1.12,.95];function N0(n=!1){return{time:0,reduced:n,hits:0,bodies:[],bursts:[]}}function U0(n,e,t,i){n.width=t,n.height=i,e.forEach(({cx:s,cy:r,w:o},a)=>{let c=n.bodies[a];if(!c)c=n.bodies[a]={i:a,x:s,y:r+(n.reduced?0:i*1.19),vx:0,vy:0,swing:0,spin:0,tail:0,tailSpeed:0,stretch:1,bounce:0,dent:0,nx:0,ny:0,squeeze:0,mass:mS[a],size:n.reduced?1:.58};else{let l=o/c.w;c.x=s+(c.x-c.cx)*l,c.y=r+(c.y-c.cy)*l,c.vx*=l,c.vy*=l}Object.assign(c,{cx:s,cy:r,w:o})})}function od(n,e,t,i){i>n.dent&&(n.dent=Io(.24,i),n.nx=e,n.ny=t)}function gS(n,e){let t=e.x-n.x,i=(e.y-n.y)*.826,s=.446*(n.w*n.size+e.w*e.size),r=rd(t,i);if(r>=s)return!1;let o=r?t/r:1,a=r?i/r:0,c=1/n.mass+1/e.mass,l=(s-r)/c,h=Ph(0,(n.vx-e.vx)*o+(n.vy-e.vy)*.826*a),u=1.58*h/c;for(let[f,d]of[[n,-1],[e,1]]){let g=d/f.mass;f.x+=g*l*o,f.y+=g*l*a/.826,f.vx+=g*u*o,f.vy+=g*u*a/.826,f.spin+=g*o*h/f.w*.41,od(f,-d*o,-d*a,Io(.22,(h*.069+l*.53)/f.w))}return!0}function ad(n,e,t){if(n.poppedAt!=null)return;let i=rd(e,t);i<.01||(n.vx+=e,n.vy+=t,od(n,-e/i,-t/i,Io(.2,i/n.w*.1)))}function F0(n,e){let t=n.bodies[e];if(!t||t.poppedAt!=null)return!1;t.poppedAt=n.time;for(let i of n.bursts)i.cue>n.time&&(i.delay=n.time+xi+.16);return(!t.active||t.y>n.height)&&(t.x=t.cx,t.y=t.cy,t.size=1),t.active=!0,t.vx=t.vy=0,!0}function xS(n,e){let{bodies:t,width:i}=n;n.time+=e;for(let s of t){let{i:r,w:o}=s,a=n.time-$a[r];if(s.active=n.reduced||a>=0||s.poppedAt!=null,!s.active||n.reduced)continue;if(s.poppedAt!=null){let d=n.time-s.poppedAt;s.squeeze=.166*Co(Math.PI*Io(1,d/xi));continue}s.size=.58+.42*W(a/1.13);let c=a*(1.41+.14*r)+r*1.51,l=.163*Co(c)+.074*D0(a*2.05+r)+.18*Co(2.76*a+r*.43)*Ih(-.7*a),h=s.cx+o*l,u=s.cy+o*(.071*Co(c*1.29)+.055*D0(c*.86)),f=[10,8.8,11,8][r];s.vx+=((h-s.x)*15/s.mass-4.2*s.vx)*e,s.vy+=((u-s.y)*f-4.1*s.vy)*e,s.x+=s.vx*e,s.y+=s.vy*e,s.dent*=Ih(-e*7.8),s.squeeze+=(+!!s.held*.105-s.squeeze)*(1-Ih(-e*16))}if(!n.reduced){for(let s=0;s<3;s++)for(let r of t){if(!r.active||r.poppedAt!=null)continue;for(let a of t)a.i>r.i&&a.active&&a.poppedAt==null&&gS(r,a)&&!s&&n.hits++;let o=r.w*r.size*.455;if(r.x<o||r.x>i-o){r.x=sd(r.x,o,i-o);let a=r.x===o?-1:1;r.vx*a>0&&(od(r,a,0,id(r.vx/r.w)*.09),r.vx*=-.57)}r.y<o*1.12&&(r.y=o*1.12,r.vy=id(r.vy)*.53),r.y>r.cy+r.w*.25&&n.time-$a[r.i]>1.6&&(r.y=r.cy+r.w*.25,r.vy=-id(r.vy)*.45)}for(let s of t){if(!s.active)continue;let r=sd(-s.vx/s.w*.52+.082*Co(3*n.time+s.i),-.63,.63);s.spin+=e*(35*(r-s.swing)-5.4*s.spin),s.swing+=e*s.spin,s.tailSpeed+=e*(39*(s.swing-s.tail)-4.2*s.tailSpeed),s.tail+=s.tailSpeed*e;let o=1+sd(-s.vy/s.w*.061,-.14,.16)-.62*s.squeeze;s.bounce+=e*(81*(o-s.stretch)-7*s.bounce),s.stretch+=e*s.bounce}}}function O0(n,e){let t=Ph(1,Math.ceil(e*120));for(let i=0;i<t;i++)xS(n,e/t);for(let i of n.bodies){let s=i.poppedAt==null?-1:n.time-i.poppedAt;if(i.age=s,s>=xi&&!i.split&&(i.split=!0,n.bursts.push({i:i.i,at:i.poppedAt+xi}),!n.reduced))for(let r of n.bodies){let o=r.x-i.x,a=r.y-i.y,c=rd(o,a)||1,l=1.86*Ih(-c/i.w*.69)*i.w/c;ad(r,o*l,a*l)}}}function cd(n){let e=-10;for(let t of n.bursts){let i=Ph(t.at+.16,e+1.07,t.delay||0);t.cue=i,e=i}return n.bursts.find(t=>t.cue<=n.time&&n.time<t.cue+1.07)}function B0(n,e){if(!n||n.reduced)return null;let t=cd(n);if(n.bodies.some(o=>o.age>=0&&o.age<.405)&&(!t||n.time-t.cue<.29)){let o=Io(...n.bodies.filter(a=>a.age>=0).map(a=>a.age))-(e<0?.035:0);return{action:"ears",u:W(o/.16)*(1-W((o-.29)/.122))}}if(!t)return null;let s=t.i,r=(n.time-t.cue)/1.07;return s===3?{action:"rosy",u:e>0?r:W(r)}:s===2||s===0&&e>0?{action:"catch",u:W(r*1.18)}:s===1&&e<0?{action:"watch",u:r,follow:Co(r*Math.PI)}:{action:s===0?"proud":"gaze",u:r}}var{sin:rt,cos:ln,PI:Xt,abs:ja,max:hn,min:wt}=Math,Po=n=>hn(0,wt(1,n)),at=(n,e,t)=>n+(e-n)*t,k0=new G,ld=new G;function qe(n,e,t,i,s){k0.set(e*.147,-.274,.168),ld.set(t-e*.356,i-.906,s);let r=ld.length();n.scale.setScalar(wt(1.58,hn(.91,r/.36))),n.quaternion.setFromUnitVectors(k0.normalize(),ld.normalize())}var yS={hx:0,hy:0,x:0,y:0,left:0,right:0};function _S(n,e,t,i=0,s=yS){let r=n.node,o=n.name==="mochi"?1:-1;if(!r.Head)return;let a=t*2*Xt,c=rt(a),l=rt(i*(o>0?2.26:1.83)+o+.18*rt(i*.71+o)),h=e==="sad"?t:0,u=e==="hug"?W(t/.59):e==="nestle"?1:0,f=e==="hug"?W((t-.56)/.19)*(1-W((t-.81)/.19)):0,d=e==="whisper"?1:e==="secret"?1-W(t):0,g=o===1?d:0,x=e==="ears"?W(t):0,m=e==="cheeks",p=e==="star",y=e==="shy",v=e==="shoot",_=e==="kiss",b=e==="sway",M=v?W(t):0,A=x>.51||y&&t>.36||_&&t<.65||u>.6&&f<.35||d>.8&&o<0&&ln(a)>.08,C=e==="idle",S=e==="walk",w=e==="carry",I=e==="dive"?t:0,L=e==="jump"?rt(Xt*t):0,D=e==="clap"?.5-.5*ln(a):0,B=.28*o+.046*l,z=0,P=-.029*l,V=.014*l,U=-.082+.026*l,X=.041*o,Z=-.078*o+.038*l,fe=e==="together",me=e==="rescue",we=me?W((t-.09)/.2)*(1-W((t-.49)/.35)):0,De=me?W((t-.13)/.17)*(1-W((t-.74)/.23)):0,Xe=me?W((t-.67)/.22):0,$=e==="hug"?W(t/.49):e==="sit"?W(t):["yawn","stretch","nestle","whisper","secret"].includes(e)?1:0,ne=rt(Xt*t)**2,ae=e==="yawn"?ne:0,Ce=e==="stretch"?ne:0,ue=e==="nestle"?W(t):0,Ne=e==="rosy"?W(t/.41)*(1-W((t-.71)/.29)):o<0?Xe:0,Ye=e==="tidy"?W(t/.36)*(1-W((t-.67)/.33)):0,O=e==="watch"?rt(Xt*t):0,et=e==="proud"?rt(Xt*t):0,Be=e==="help",Te=Be?W(t/.29)*(1-W((t-.68)/.32)):0,be=Be?W((t-.16)/.25)*(1-W((t-.61)/.21)):0,lt=e==="haul",Ae=e==="peek",Ve=e==="turn",ge=S||fe||lt;Be&&(B=o*.145,o>0?(V-=.145*Te,U+=.38*Te,Z=-.157-.22*Te,X=-.21*Te,P=.027*Te):(U-=.21*be,X=-.29,Z=.13+.072*be,P=.046*be));let We=ln(a-.13);ge&&(B=o*(fe?.09:.55)+.113*c,P=.072*We,V=.033*ln(a*2-.42)-.012,Z=-.057*ln(a-.36),X=-.069*c+o*(fe?.27:-.093),U+=.034*rt(a*2-.62)),me&&(B=o*(.19+.21*De),o<0?(V-=.26*we,z=.39*we,P=.27*we-.09*Xe,U+=.23*we-.14*De,X=-.25*De+.43*Xe,Z=.18*we-.23*Xe):(V-=.088*De,z=.08*De,P=-.149*De+.06*we,U+=.18*De,X+=.37*De,Z-=.12*De)),$&&(V-=.218*$,z=-.09*$,B=o*(.25-.17*ue),U+=.146*$-.46*ae-.36*Ce+.068*ue,X+=o*(.18*$-.11*ue),Z+=o*(.13*ae-.21*ue),P+=o*(.074*ae-.085*ue)),e==="rosy"&&(X-=o*.72*Ne,Z+=o*.3*Ne,U+=.28*Ne,P+=o*.108*Ne,V-=.064*Ne),Ye&&(U+=(o>0?.366:.214)*Ye,Z+=o*.27*Ye+.051*Ye*rt(6*a),B-=o*.13*Ye);let R=e==="catch",T=R?W(t/.52):0,H=R?W((t-.56)/.44):0,J=T-.87*H;R&&(U=-.12-.33*J+.42*H,Z=o*(.1-.22*T+.21*H),B=o*(.34+.18*T-.23*H),V+=.112*J-.04*H,P=-o*.092*J),O&&(X+=o*.42*rt(a-.3)*O,U-=.391*O,P-=o*.116*O,V+=.062*O),et&&(U-=.215*et,Z+=.17*o*et,B+=o*.22*et,V+=.082*et),lt&&(B=-.32+.07*c,z=-.11+.055*ln(a*2),U=.13-.12*ln(a*2-.47),X=-.16,Z=-.13*ln(a-.31),V-=.022),e==="offer"&&(B=o*(.43+.3*t),U=.154-.312*t,X=o*.16,Z=-o*(.055+.149*t),z=.06*t,V+=.044*t,P=-o*.064*t),Ae&&(B=.33+.61*t,X=.44*t,U=-.04-.19*t,Z=-.24*t,P=-.215*t,z=.08*t,V=.071*t),Ve&&(B=-.41-.36*t,X=-.24*t,U=.096-.26*t,Z=.231*t,P=.134*t,z=.12*t,V=.028*t),h&&(U+=.48*h,Z+=.15*o*h,z=.11*h,V-=.1*h),e==="jump"&&(V=.36*L,U-=.16*L,P=o*.115*c),I&&(z=I*1.26,U=-.27*I,P=-o*.75*I,B+=o*.56*I),e==="clap"&&(U=-.13+.096*D,V=.075*D,B=.17*o,P=.043*o*c),e==="listen"&&(Z=-o*(.2+.035*c),U=-.19),w&&(B=.23*o,U=.047+.08*c,P=.014*c),v&&(B=-.86-.16*M,X=-.13,U=.16-.145*M,P=.043*(1-M),V+=.05*M);let ie=e==="scoop",K=e==="direct",Ie=e==="study",le=ie?rt(Xt*W(t/.82)):0,ye=ie?W((t-.37)/.63):1,pe=K?rt(Xt*t)**2:0,ce=Ie||e==="lookPrint";if((ie||K)&&(B=-.55-.19*ye+.36*pe,U=.38*(1-ye)+.22*le-.13*pe,Z=-.12*le+.17*pe,z=.11*le,V-=.13*le,X=-.24*pe),ce&&(B=o*(.42+.32*t),U=.17+.29*t+.038*rt(i*4),X=o*.16,Z=-o*(.09+.15*t),z=.044*t,P=-o*.075*t),n.mini&&(n.mini.visible=v||ie||K,n.mini.position.set(K?.088*pe:0,.844+M*.486-(1-ye)*.482+.12*le,.662),n.mini.rotation.set(-.085*(1-M),-.16,.16*pe-.134*le),n.mini.scale.setScalar(.229)),(m||p||y)&&(Z=o*((m?.34:p?-.31:.28)+.068*c),U=y?.25+.051*c:-.06-.045*c,B=o*(p?.43:y?.58:.38),X=o*(y?.25:.29),P=o*(p?-.114:.058)+.025*c,p&&(V+=.06+.03*c)),x&&(V-=.088*x,U+=.33*x,z=.034*x,Z=o*(.05*x-.03),P=.024*rt(t*Xt*3)),b&&(P=.132*c,Z=.14*c,V=.067*ja(c),B+=o*.23*ln(a)),_&&(U=-.147*t,Z=-.22*o*(1-t),V=.042*t),e==="gaze"&&(U=-.33+.073*c,X=o*.47,Z=-.12*o),e==="secret"){let F=W((t-.31)/.64);U-=.54*F,X*=1-F,Z=-.083*o}if(d){let F=o<0?rt(Xt*W((t-.29)/.18))+.58*rt(Xt*W((t-.494)/.13)):0;B=at(B,o===1?.92:.014,d),X=at(X,o===1?.41:.11,d),U=at(U,o===1?-.23+.079*rt(a*3):-.065+.212*F,d),Z=at(Z,o===1?-.125:.238+.045*c,d),V+=g*(.157+.028*c),P=-o*(.073+.034*F)*d}u&&(B=at(B,o*(1.07-.22*f),u),X=at(X,-o*(.65-.14*f),u),U=at(U,-.065-.412*f+.045*l+.107*ue,u),Z=at(Z,-o*(.133+.065*ue),u),P=-o*.043*u+.023*rt(i*1.42),V+=(.038+.037*f)*u),n.root.rotation.set(z,B,P,"ZXY"),n.model.position.y=-1+V,r.Head.rotation.set(U,X,Z,"YXZ");let xe=Be&&o>0&&be>.4||ue>.62||ae>.34||Ce>.6||Ne>.74,Le=A||xe||e==="blink"&&t>.49||s.blink>.86,Se=Ae||lt||Ve?0:s.focus??0;r.Head.rotation.y+=Se*.298*s.hx,r.Head.rotation.x+=Se*.224*s.hy;for(let F of[-1,1]){let j=F<0?r.EyeL:r.EyeR,k=Se*(.037*s.x-F*.003);j.position.set(F*.279+k,.422-.028*Se*s.y,.482-.38*F*k),j.scale.y=hn(.08,1-(s.blink||0)),j.visible=!Le;let se=F<0?r.EarL:r.EarR;se&&(se.rotation.z=F*(.045*l+(.17*Ye-.23*h)-.23*(F<0?s.left:s.right)))}if(r.Ribbon&&(r.Ribbon.rotation.z=(o>0?Te*.32-be*.33+.18*be*rt(a*3):0)+Ye*(o*.26*rt(a*3-.9)+.154)+.033*l+(ge?.073*rt(a-.43):0),r.Ribbon.rotation.x=Ye*.24),r.Flush){let F=hn(Ne,y?.68:0,s.heat||0);r.Flush.scale.setScalar(1),r.Flush.position.z=.352+.055*F,r.Flush.visible=F>.09}r.Smile&&(r.Smile.visible=h<.36,r.Smile.scale.y=g?1+.32*c:.98+.41*ae,r.Pout.visible=h>=.36,r.Pout.scale.setScalar(1),r.Lids.visible=Le,r.Lids.scale.setScalar(1),r.BrowL.rotation.z=.52*h-.17*O+.25*we,r.BrowR.rotation.z=-.52*h+.12*et-.25*we);for(let F of[-1,1]){let j=r[F===1?"ArmR":"ArmL"],k=r[F===1?"LegR":"LegL"],se=F===o;j.scale.setScalar(1),j.position.x=F*.356,j.position.z=0,j.position.y=.906+.19*x+.085*M;let he=F*(o===1?.621:.58)*c;if(k.rotation.set(ge?he:L*(.32+F*.33)-.42*I,.04*F,ge?0:F*(.02+.22*L)),k.position.y=.464-.036*h,ge){let _e=ln(he),oe=rt(he),re=.285*_e+.111*oe+Math.hypot(.179*_e,.234*oe),Re=hn(0,-F*ln(a));k.position.y=re-V-.232*F*rt(P)+.109*Re*Re}if(j.rotation.set(ge?-.12-F*.64*rt(a-.18):-.195+.051*l,0,F*(.13+.058*l)),R&&(se?(j.position.y+=.156*J,qe(j,F,F*(.48+.269*J-.259*H),.68+.714*J+.203*H,.25+.047*J+.319*H)):(qe(j,F,F*(.42+.251*J-.292*H),.69+.097*J+.257*H,.244+.297*H),k.rotation.x+=.65*J,k.position.y+=.048*J)),lt&&qe(j,F,F*.318,.777+.064*ln(a*2-.1)-.056*F,.498),Ae&&(se?qe(j,F,.49-.035*t,.597+.713*t,.255+.092*t):qe(j,F,-.49-.206*t,.588+.269*t,.164),se||(k.rotation.x=.72*t,k.position.y+=.07*t)),e==="offer"&&(se?qe(j,F,F*(.39+.213*t),.728+.217*t,.391):qe(j,F,F*(.25-.156*t),.706+.146*t,.508)),Ve&&qe(j,F,F*(.32-.14*t),.824+(.226-.129*F)*t,.485+.074*t),fe&&se&&qe(j,F,F*.765,.81-V+.026*ln(2*a),.235),me&&(k.position.y+=o>0?.083*De:.125*we,se?qe(j,F,F*(.489+.221*De),.633+(.26-.19*we)*De-V,.268):o<0?(qe(j,F,.573+.14*we,.617+.582*we,.245),k.rotation.x=.81*we,k.position.y+=.086*we):j.rotation.z-=.77*De),$&&(k.rotation.x=-1.29*$,k.rotation.y=F*.354*$,k.position.y-=.043*$,qe(j,F,F*(.542+.086*Ce),.612+.811*Ce,.302-.135*Ce),ae&&se&&qe(j,F,F*(.542-.413*ae),.612+.481*ae,.302+.261*ae),ue&&se&&qe(j,F,F*.568,.625+ue*.166,.443)),e==="rosy"&&qe(j,F,F*(.489-.193*Ne),.632+.507*Ne,.23+.235*Ne),e==="tidy"&&se&&(o>0?(j.position.y+=.256*Ye,j.position.z+=.298*Ye,qe(j,F,.496-.041*Ye,.607+(.83+.037*rt(a*3))*Ye,.168+.139*Ye)):qe(j,F,-.504+.38*Ye,.632+.328*Ye,.17+.334*Ye)),Be&&se&&(o<0?(j.position.y+=.086*be,j.position.z+=.392*be,qe(j,F,-.535-.184*be,.653+.664*be,.225+.122*be)):qe(j,F,.524-.29*Te,.631+.416*Te,.175+.29*Te)),O&&se&&qe(j,F,F*(.497+.153*O),.621+.727*O,.201+.1*O),et&&qe(j,F,F*(.498+.115*et),.628+et*(se?.443:.161),.217+.164*et),C&&(j.rotation.x-=.066*c),h&&j.rotation.set(.09*h,0,-F*.32*h),e==="wave"&&se&&j.rotation.set(-.45,0,F*(2.02+.46*c)),e==="jump"&&qe(j,F,F*(.685+.041*L),.78+.454*L,.24+.069*L),e==="dive"&&j.rotation.set(-.76,0,F*(1.25+t)),e==="clap"&&qe(j,F,F*at(.5,.125,D),.841+.062*D,.44),e==="listen"&&se&&qe(j,F,F*.619,1.21,.15),ie&&qe(j,F,F*.322,.523+.305*ye-.082*le,.484),K&&(se?qe(j,F,-.31-.49*pe,.83+.36*pe+.12*pe*rt(a*2),.55-.34*pe):qe(j,F,.359+.083*pe,.83,.596)),ce&&(se?qe(j,F,F*(.44+.17*t),.779+.108*t,.401):Ie?qe(j,F,.16,.753,.499):j.rotation.z=F*(.26+t*.34)),v&&qe(j,F,F*.366,.83+.382*M,.582),x&&(qe(j,F,F*(.51+.042*x),.64+.91*x,.19+.03*x),j.scale.multiplyScalar(1+.096*x)),m&&qe(j,F,F*.348,1.17+.045*c,.415),p&&(se?qe(j,F,F*.68,1.32+.048*c,.224):(qe(j,F,F*.698,.928+.042*c,.216),k.rotation.x=.874+.141*c,k.position.y+=.081)),y&&qe(j,F,F*.206,1.104+.042*c,.463),b&&(qe(j,F,F*.65,.826+F*.252*c,.206),k.position.y+=.069*hn(0,F*c)),_&&se&&qe(j,F,F*(.144+.437*t),1.126+.161*t,.457-.118*t),e==="gaze"&&se&&qe(j,F,F*.689,1.286+.067*c,.187),w&&qe(j,F,F*.338,.707,.47),d&&o===1&&!se&&qe(j,F,-.31,1.13,.522),d&&o===-1&&se&&qe(j,F,-.57,1.18,.234),u){let _e=!se;j.position.z=.084*u;let oe=_e?o>0?.925:.73:.95;qe(j,F,F*(_e?.185:.49),at(.58,oe,u),at(.2,_e?.564:.51,u))}}n.hat&&(n.hat.visible=n.kitchen,n.hat.scale.setScalar(W(n.hatAge/.59)),n.hat.position.y=.932+.78*(1-W(n.hatAge/.59)),n.icing&&(n.icing.visible=n.fed)),n.dish&&(n.dish.visible=w,n.dish.position.set(0,.744,.696),n.dish.rotation.x=.197),e==="taste"&&qg(n,t*Hi,i)}function z0(n,e,t){let i=e.cast?.[n.name]||{action:"idle",u:0};if(n.kitchen=e.chapter==="cake",n.hatAge=e.age,n.fed=n.name==="mochi"?e.friends?.mochiCream:e.friends?.cream,n.icing){let r=i.action==="taste"?us(i.u*Hi,n.name==="mochi").cream:1;n.icing.scale.setScalar(hn(.001,r))}n.inverse??=new Ut;let s=n.inverse.copy(n.root.quaternion);if(n.lastAct!==i.action){if(n.transition=null,n.lastAct&&!e.reduced&&i.action!=="dive"){let r=["Head","ArmL","ArmR","LegL","LegR"].map(o=>{let a=n.node[o];return{joint:a,q:a.quaternion.clone(),y:a.position.y,z:a.position.z,size:a.scale.x}});n.transition={parts:r,start:t,lift:n.model.position.y,duration:i.action==="ears"?.065:["shoot","walk","together"].includes(i.action)?.14:["sit","nestle","yawn","stretch"].includes(n.lastAct)?.43:.26}}n.lastAct=i.action}if(_S(n,i.action,i.u,t,i.look),n.transition){let{parts:r,start:o,duration:a}=n.transition,c=W((t-o)/a);if(n.model.position.y=at(n.transition.lift,n.model.position.y,c),c>=1)n.transition=null;else for(let{joint:l,q:h,y:u,z:f,size:d}of r)l.quaternion.slerp(h,1-c),l.position.y=at(u,l.position.y,c),l.position.z=at(f,l.position.z,c),l.scale.setScalar(at(d,l.scale.x,c))}if(i.face&&i.action==="walk"&&(n.root.rotation.y*=i.face),!e.reduced&&n.tick!=null){let r=Math.exp(-14*hn(0,t-n.tick));n.root.quaternion.slerp(s,r)}if(n.tick=t,i.depth&&(n.root.position.z=i.depth*n.width),i.contact){let r=n.name==="mochi"?1:-1,{dx:o,dy:a,amount:c}=i.contact,l=r===1?n.node.ArmR:n.node.ArmL,h=n.holdQ??=new Ut;h.copy(l.quaternion);let u=l.scale.x,f=n.holdV??=new G;f.set(o,a,.282-(i.depth||0)*2.42).applyQuaternion(n.inverse.copy(n.root.quaternion).invert()),qe(l,r,f.x,f.y-n.model.position.y,f.z),l.quaternion.slerp(h,1-c),l.scale.setScalar(at(u,l.scale.x,c))}n.dish&&i.action!=="taste"&&n.dish.scale.setScalar(i.tray??1)}var vS={portrait:["clap","kiss","star","sway","wave","cheeks"],balloons:["gaze","listen","sway","cheeks"],cake:["gaze","clap","listen","cheeks"],lit:["listen","shy","gaze"],happy:["wave","star","kiss","clap"]};function bS(n,e,t,i){if(n.routine!==e||!n.bag.length){n.routine=e;let o=n.side===1?["tidy","watch","rosy"]:["proud","listen","tidy"];n.bag=[...new Set([...vS[e],...o])]}let s=n.bag.filter(o=>o!==n.gesture&&o!==i);s.length||(s=n.bag.filter(o=>o!==n.gesture)),s.length||(s=n.bag);let r=s[Math.floor(Math.random()*s.length)];n.bag.splice(n.bag.indexOf(r),1),n.gesture=r,n.since=t,n.span=e==="happy"?1.38:2.15+Math.random()*1.45}function MS(n,e){let t=e-n.since;return["watch","rosy","tidy","proud"].includes(n.gesture)?Po(t/n.span):n.gesture==="kiss"?W(t/.96):n.gesture==="shy"?W(t/.76):t*(n.gesture==="clap"?2.16:n.gesture==="wave"?1.35:.61)%1}function V0(n,e,t){let i=e.map((d,g)=>({el:d,side:g?-1:1,name:d.dataset.art,travel:g*.39})),s=n.cast={},r=n.friends??=Rh(),o="",a=0,c=0,l={},h=0;for(let[d,g]of Object.entries(yu))l[d]=h,h+=g;let u=Math.ceil(h/_u),f=d=>{let g=d.getBoundingClientRect();return[g.left+g.width/2,g.top+g.height/2]};return d=>{let g=innerWidth,x=innerHeight,m=g<650||g/x<.93,p=n.elapsed,y=n.chapter,v=n.crossing,_=v?.weight||0,b=o!==y;if(b){o=y,a=p;for(let ge of i)ge.from=_>.95?null:ge.end||null}let M=n.reduced?99:p-a;n.sceneAge=M;let A=y0(n,b),C=A>=0&&A<=1,S=p-r.lastInput,w=(p-(r.helpAt??-100))/2.87,I=w>=0&&w<1,L=W(w/.24)*(1-W((w-.82)/.18)),D=v&&v.index>=2,B=y==="lock",z=y==="wish",P=y==="finale",V=y==="cake",U=z||P,X=U?f(z?t.secret:t.embrace):B?f(t.lock):null,Z=["portrait","snapshot","balloons"].includes(y)?t.booth?.getBoundingClientRect():null,fe=y==="balloons"&&n.sky&&t.wishStage?.getBoundingClientRect(),me=y==="portrait"&&t.garden?.getBoundingClientRect(),we=me&&(n.reduced||M>3.06&&M<10.65)&&_<.23,De=W((M-3.08)/2.96),Xe=n.reduced?.74:W((M-6.07)/1.72),$=rt(Xt*De)*rt(De*Xt*7),ne=Z&&t.photoStage?.getBoundingClientRect(),ae=y==="snapshot"&&Z?M0(Z,g,x):null;ne?.height&&ae&&(ae.size=wt(g*.305,ne.height*.91,166),ae.y=ne.top+ne.height/2);let Ce=ae&&M>1.2&&_<.03&&ja(n.walk)<.09;c=n.reduced?+!!Ce:Po(c+d*(Ce?2.45:-4.6));let ue=n.camera||{step:"idle",shot:0},Ne=ae&&(ue.step==="focus"||ue.step==="printing"||ue.step==="ready"&&ue.t<hr),Ye=z&&t.secret?.id==="secret"?t.secret.getBoundingClientRect():null,O=V?f(t.cake):null,et=V&&n.phase==="served"&&n.shareTime!=null,Be=et?us(n.shareTime,!0).gather:0,Te=n.farewell??0,be=P?W((M-1.12)/1.27):W((M-.15)/1.26),lt=P?1.82:z?1.37:1.04,Ae=W(M/(z&&(!r.stumbles||C)?.91:lt)),Ve=M<lt&&(!P||M>.29);for(let ge of i){let{el:We,side:R,name:T}=ge,H=fe?wt(g*.247,fe.height*.94,156):me?wt(g*.294,me.height*1.08,168):ae?ae.size:U?wt(g*.34,x*(z?.18:.165),185):m?wt(g*(B?.286:V?.303:.266),x*(B?.16:.154)):wt(g*.195,x*(V?.255:.236),262);Ye?.width&&(H=Ye.width*.374);let J=H,ie,K;b&&(ge.routine=null,ge.movingUntil=0);let Ie=m?H*.471:Po((g-620)/1100)*g*.14+H*.63,le=x-H*(m?.563:.659)-(m?4:10);ie=R===1?Ie:g-Ie,K=le;let ye=ie,pe=K;if(!m&&!U?(y==="portrait"&&(ye+=R*g*.036,pe-=x*.107),y==="balloons"&&(ye-=R*g*.032,pe-=x*.04)):U||(y==="portrait"&&(ye+=R*g*.027,pe-=x*.01),y==="balloons"&&(pe-=x*.043)),B){let Fe=t.lock.offsetWidth,mt=wt(g*.5-H*.48,Fe*.43+H*.61);ye=g*.5-R*mt,pe=X[1]+Fe*.29}let ce=ae&&a0(ue,R,n.reduced);if(ae&&(ye=Z.left+Z.width*.5-R*(ne?.height?ce.distance*H:ae.offset),pe=ae.y),V){let Fe=m?g*.37:wt(g*.369,t.cake.offsetWidth*.537+H*.48);ye=g*.5-R*Fe,pe=m?wt(le-4,O[1]+t.cake.offsetWidth*.45):wt(le-9,O[1]+x*.122),et&&(H=at(H,wt(t.cake.offsetWidth*.344,g*.336),Be),ye=at(ye,O[0]-R*.293*H,Be),pe=at(pe,O[1]+t.cake.offsetWidth*.315,Be))}if(U){let Fe=at(.47,.236,be),mt=at(.816,.268,be)+.037*Te;P?mt=at(Fe,.315,L):(C||!r.stumbles&&!Te&&!n.reduced)&&(mt=.305),ye=X[0]-R*H*mt,pe=Ye?.width?Ye.top+Ye.width*.198:X[1]+(z?.148:0)*H}if(me){let Fe=R<0?De:W((M-4.52)/1.67),mt=wt(g*.5-H*.46,H*(R<0?1.51:.82)),rn=at(mt,H*.417,Fe)+H*.18*W((M-10.65)/1.1);ye=g*.5-R*rn,pe=me.top+me.height*.49+(R<0?H*.048*$:0)}let xe=y==="balloons"&&B0(n.sky,R);if(fe){let Fe=fe,mt=wt(g*.5-H*.53,H*1.65);if(ye=g*.5-R*mt,pe=Fe.top+Fe.height*.52,xe?.follow){let rn=t.wishStage.querySelector("button:not([hidden])"),bc=mt-H*.5-(rn?.offsetWidth||150)*.5-5;ye-=wt(H*.46,hn(0,bc))*xe.follow,pe-=H*.08*xe.follow}}B&&b&&(ge.from={x:R===1?-H*.13:g+H*.13,y:pe+H*.085,width:H}),P&&b&&!v&&(ge.from={x:X[0]-R*H*.84,y:X[1],width:H*.95}),ge.from||(ge.from={x:ye,y:pe,width:H});let Le=Ae;P&&(Le=W((M-.32)/1.43)),y==="portrait"&&n.unlockFlight&&(Le=W(M/.849),ge.from={x:g*.5-R*H*.21,y:x*.28,width:H*.02}),ie=at(ge.from.x,ye,Le),K=at(ge.from.y,pe,Le)-rt(Xt*Le)*H*(B?.045:U?.098:m?.56:.41),J=at(ge.from.width,H,Le);let Se=n.reduced?0:p,F="idle",j=Se*.32%1,k=0,se=p-(n.sadAt??-99),he=n.opening,_e=p<n.cheer;if(v){let Fe=wt(g*.254,x*.158,170),mt=wt(g*.365,Fe*.93+v.size*.42),rn=g*.5-R*(D?Fe*.308:mt);ie=at(ie,rn,_),K=at(K,v.y+Fe*(.07+.106*rt(Xt*v.progress*2)),_),J=at(J,Fe,_)}let oe=!n.reduced&&!B&&(ja(n.walk)>.085||Ve&&ge.end&&_<.28);oe&&(ge.movingUntil=p+.17);let re=!n.reduced&&p<(ge.movingUntil||0);if(B&&n.lockCue){let Fe=n.lockCue,mt=h0(Fe,R,g,X,t.lock.offsetWidth,H,he);ie=mt.x,K=mt.y,J=mt.width,he>0?he>=2.55?(F="dive",j=W((he-2.55)/.86)):he>=1.86?(F="jump",j=Po((he-1.86)/.69)):R<0?(F="turn",j=Fe.reach*(1-.23*Fe.turn)):(F="listen",j=he*.51):se<2.05?(F="sad",j=W(se/.29)*(1-W((se-1.56)/.49))):Fe.walk<1?(F=R>0?"walk":"haul",j=Fe.walk*(R>0?2.32:1.75)%1):R>0&&Fe.peek>0?(F="peek",j=Fe.peek):R<0&&(F="turn",j=n.reduced?.15:.13+.105*rt(Se*1.89))}else if(_>.23&&!Te)if(oe||re)F=D&&_>.86?"together":"walk";else{let Fe=(p+(R<0?2.1:0))%4.2;F=Fe<1.22?"wave":"listen",j=Fe<1.22?Fe/1.22*2%1:Se*.62%1}else if(C)F="rescue",j=A;else if(z&&M>1.21)F=Te?"secret":"whisper",j=Te||Se*.236%1,Te>.65&&(K-=rt((Te-.65)/.35*Xt)*H*.07);else if(I)F="help",j=w;else if(P&&M>1.77){F="hug";let Fe=M-3.65-(R>0?0:.36);j=Fe<=0?W((M-1.77)/1.72):1-.25*(.5-.5*ln(Fe*1.15))}else if(et)F="taste",j=Po(n.shareTime/Hi),k=us(n.shareTime,R>0).plate;else if(V&&["ready","dragging","cutting","served"].includes(n.phase))k=n.reduced?1:W((p-(n.trayAt??0))/.45),F="carry",j=Se*.41%1;else if(xe)F=xe.action,j=xe.u;else if(y==="balloons"&&!n.sky&&p-n.popTime<1.01){let Fe=p-n.popTime-(R===1?0:.052);F="ears",j=W(Fe/.136)*(1-W((Fe-(R===1?.54:.45))/.408))}else if(ae&&(Ne||ue.prep>.38&&ue.prep<ps||!oe&&!re))F=ce.action,j=ce.u,R<0&&We.style.setProperty("--snap",String(ue.flash||0));else if(we&&R<0&&M<6.04)F="haul",j=De*3.5%1;else if(we&&R>0&&M<6.22)F="watch",j=W((M-3.12)/1.3)*(.87+.13*ln(Se*4));else if(we&&R<0&&M>=8.16&&!n.reduced)F="rosy",j=W((M-8.16)/.73)*(1-W((M-10.13)/.52));else if(we)F="offer",j=R<0?W((M-6.04)/.86)*(1-W((M-7.6)/.56)):W((M-6.22)/1.11)*(1-.71*W((M-7.67)/.86));else if(oe||re||B&&Ve&&ge.end)F="walk";else if(y==="portrait"&&M<3.06&&!_e)F="clap",j=(Se*2.19+(R<0?.16:0))%1;else if(!U&&(_e||V||y==="balloons"||y==="portrait")){let Fe=_e?"happy":V&&n.phase==="lit"?"lit":y;(ge.routine!==Fe||!n.reduced&&p>=ge.since+ge.span)&&bS(ge,Fe,p,i[R===1?1:0].gesture),F=ge.gesture,j=MS(ge,p)}if(!xe&&!we&&!n.reduced&&!he&&se>=2.05&&!Te&&!Ne&&!C&&!(V&&n.phase!=="lit")&&!(ae&&ue.step==="printing")&&F!=="ears"&&F!=="walk"&&F!=="together"&&F!=="dive"&&(!B||n.lockCue?.ready===1)){let Fe=R===1?0:1,mt=!U&&!ae&&!v&&!(B&&R<0)?_0(n,Fe):null,rn=!z&&!_e&&!(B&&R<0)?v0(S,Fe,P&&!v):null;(mt||rn&&!(P&&rn.action==="sit"))&&({action:F,u:j}=mt||rn)}if(!B&&F==="walk"&&!ae&&(ie+=R*rt(Xt*Le)*H*(1-_)*(U?.048:.165)),!U&&!B&&!n.reduced&&!ae&&(K+=H*.19*n.walk*(1-_)),!B&&!n.unlockFlight&&!n.reduced&&ge.end&&!Te){let Fe=Math.hypot(ie-ge.end.x,K-ge.end.y),mt=Z&&Z.top<x&&Z.top+Z.width*1.2>0,rn=wt(1-Math.exp(-16*d),x*(mt?.87:1.21)*d/hn(1,Fe));ie=at(ge.end.x,ie,rn),K=at(ge.end.y,K,rn),J=at(ge.end.width,J,rn)}if(!B&&!n.unlockFlight&&(K=hn(.5*J+5,wt(x-.49*J-4,K)),ie=hn(.408*J,wt(g-.408*J,ie))),Z){if(ae&&c>0){let mt=hn(-x*d,wt(x*d,ae.y-K));K=hn(J*.5+5,wt(x-J*.5-5,K+mt*W(c)))}let Fe=S0(Z,g,x,R,ie,K,J,W(c),ne);ie=Fe.x,K=Fe.y,J=Fe.width}if((F==="walk"||F==="together")&&!B&&!(ae&&Ne&&_<.23)){let Fe=ge.end?Math.hypot(ie-ge.end.x,K-ge.end.y):0;oe?ge.travel+=wt(d*(R===1?2.06:1.98),d*.34+Fe/hn(J,1)*1.32):ge.travel+=((Math.ceil(ge.travel*2-.5)+.5)/2-ge.travel)*wt(1,d*21),j=ge.travel%1}n.reduced&&F!=="taste"&&(j=["hug","sad","shoot","ears"].includes(F)?1:.5),F!=="walk"||U||B||_>.2?ge.face=1:ge.end&&ja(ie-ge.end.x)>.36&&(ge.face=(ie-ge.end.x)*R<0?-1:1);let Ge=ge.face||1;ge.end={x:ie,y:K,width:J},s[T]={action:F,u:j,face:Ge,tray:k,x:ie,y:K,width:J,depth:U?(R===1?.03:-.03)*(1-L):B?1.12-(R<0?.6*(n.lockCue?.reach||0):0):0};let ht=b0(n,ge,s[T],d);s[T].look=ht;let ct=ht.blink>.38&&F==="idle",wn=ct?"blink":F,xn=wn==="taste",Zo=F==="hug"||F==="nestle",Hn=F==="whisper"||F==="secret"||Zo,Er=Zo?F==="hug"?20+Math.round(9*j):30+Math.round(4*j):Hn?F==="secret"?13+Math.round(6*j):Math.round(12*j):xn?Math.round(j*(Gf-1)):l[wn]+Math.round((ct?ht.blink:j)*(yu[wn]-1)),Ko=(R>0?r.mochiCream:r.cream)?"yes":"no";if(We.dataset.cream!==Ko&&(We.dataset.cream=Ko),!We.classList?.contains("live")){let Fe=F==="idle"||F==="sit"?ht.hx*ht.focus*-4:0;We.style.setProperty("--tiltHead",Fe+"deg")}let Rr=Hn?5:xn?8:_u,Is=Hn?7:xn?Gf/8:u;We.style.setProperty("--poseX",Er%Rr/(Rr-1)*100+"%"),We.style.setProperty("--poseY",Math.floor(Er/Rr)/(Is-1)*100+"%"),We.style.setProperty("--rows",Is),We.style.setProperty("--face",String(Ge)),We.style.setProperty("--tray",String(k)),We.style.width=J+"px",We.style.transform="translate3d("+(ie-J/2)+"px,"+(K-J/2)+"px,0)",We.dataset.act!==F&&(We.dataset.act=F)}if(t.print){let ge=ae&&_<.05&&ue.step==="printing"&&ue.t>1.48&&ue.t<4.1&&!ue.failed;if(t.print.hidden=!ge,ge){let We=c0(ue,s.mochi,s.cocoa);t.print.style.width=We.width+"px",t.print.style.transform="translate3d("+We.x+"px,"+We.y+"px,0) translate(-50%,-50%) rotate("+We.angle+"rad)"}}n.gift=null,we&&(n.gift=SS(s,M,Xe,$,_,n.reduced)),wS(s,A);for(let ge of i){let We=ge.side===1?g*.5-ge.end.x:ge.end.x-g*.5;ge.el.style.setProperty("--overlap",100*Po(.5-We/hn(1,ge.end.width))+"%")}t.pair.dataset.mood=_>.23?"":z&&!C&&M>1.22&&!Te?"whisper":P&&M>2.23?"hug":"",y==="portrait"&&M>1&&(n.unlockFlight=!1),y!=="portrait"&&!B&&(n.unlockFlight=!1)}}function SS(n,e,t,i,s,r){let{cocoa:o,mochi:a}=n,c=o.width,l=rt(t*Xt),h=r?1:W((e-3.06)/.53)*(1-W((e-9.88)/.77))*(1-W(s/.23));return{size:c*.525*h,x:at(o.x-c*.264,a.x+c*.264,t),y:at(o.y,a.y,t)+c*(.165-.079*l-.02*i),angle:-.49+.97*t+.153*i}}function wS(n,e){let t=n.mochi.action==="rescue",i=n.mochi,s=n.cocoa;if(i.action===s.action&&["together","rescue"].includes(i.action)){let r=i.action==="together"?1:W((e-.14)/.2)*(1-W((e-.74)/.21)),o=(i.x+s.x)/2,a=(i.y+s.y)/2+i.width*(.072+(t?.069*rt(Xt*e):.017*ln(i.u*4*Xt)));for(let c of[i,s]){let l=(o-c.x)*2.42/c.width,h=(c.y-a)*2.42/c.width;c.contact={dx:l,dy:h,amount:r*W((.95-ja(l))/.14)}}}}var{sin:dr,cos:TS,min:pr,max:AS,abs:gE,PI:hd}=Math;function ES(n,e,t,i,s){let r=1-n/i,o=W((r-.115)/.245)*W((.885-r)/.245);return o?{index:s,y:n,weight:o,progress:r,size:pr(198,t*.419,i*.205,AS(69,e*.988))}:null}function RS(n,e,t,i,s){let{progress:r,size:o,index:a}=e,c=W((r-.135)/.322),l=W((r-.546)/.331),h=[329,2,22,300,340][a],u=n.canvas.width/i;if(n.setTransform(u,0,0,u,0,0),n.clearRect(0,0,i,s),n.translate(i/2,s/2),a>=2){n.translate((a===3?-1:1)*i*.318,0);let g=pr(.81,i*.278/o);n.scale(g,g)}n.save(),n.globalAlpha=e.weight*(1-.95*l);let f=pr(i*.435,o*2.06);for(let g of[-1,1]){n.save(),n.scale(g,1);let x=m=>o*(.062+.113*dr(6*m+t*.57)*dr(hd*m));n.lineWidth=1.5,n.strokeStyle="#b87641ba",n.beginPath();for(let m=0;m<=44;m++){let p=m/44*c;n.lineTo(f*p,x(p))}n.stroke();for(let m=0;m<7;m++){let p=.24+m*.107,y=W((c-p)*5.9);if(!y)continue;let v=pr(o*.21,f*.16)*y;n.save(),n.translate(f*p,x(p)),n.rotate((m%2?1:-1)*(.69+.19*dr(t*1.2+m*1.7)));let _=n.createLinearGradient(0,0,v,.21*v);_.addColorStop(0,"#a66c37"),_.addColorStop(.52,"#f8c677"),_.addColorStop(1,"#fff8ce"),n.fillStyle=_,n.beginPath(),n.moveTo(0,0),n.quadraticCurveTo(.42*v,-.42*v,v,0),n.quadraticCurveTo(.47*v,.38*v,0,0),n.fill(),n.restore()}n.restore()}n.restore(),n.save(),n.globalAlpha=e.weight;let d=o/400*(1+.027*dr(t*1.92));n.scale(d,d),ur(n,c,t,!1,{scatter:l,hue:h}),n.restore();for(let g=0;g<16;g++){let x=(g*.618+t*.14)%1,m=g*2.4+dr(t*.75+g)*.18;n.globalAlpha=e.weight*.78*dr(x*hd),n.fillStyle="#fffee2",n.beginPath(),n.arc(TS(m)*(.36+x*.83)*o,dr(m)*.27*o-x*o*.23,1.15+g%3*.48,0,hd*2),n.fill()}n.globalAlpha=1}function H0(n,e,t){let i=e.getContext("2d"),s=-1;function r(){let a=innerHeight,c=innerWidth;if(n.crossing=null,!(n.chapter==="lock"||n.reduced))for(let l=1;l<t.length;l++){let h=t[l],u=t[l-1],f=h.getBoundingClientRect().top;if(f<a*.055||f>a*.945)continue;let g=(u.querySelector(".next:not([hidden])")||u.querySelector(".actions")||u.lastElementChild).getBoundingClientRect().bottom,x=h.firstElementChild.getBoundingClientRect().top,m=x-g;if(m>32&&(n.crossing=ES((x+g)/2,m,c,a,l-1)),n.crossing)break}}function o(a){let c=n.crossing;if(!i||!c){e.hidden=!0;return}let l=pr(innerWidth,900),h=pr(innerHeight*.42,430),u=pr(1.65,window.devicePixelRatio||1),f=Math.round(l*u),d=Math.round(h*u);(e.width!==f||e.height!==d)&&(e.width=f,e.height=d,e.style.width=l+"px",e.style.height=h+"px"),e.style.transform="translate3d(-50%,"+(c.y-h/2)+"px,0)",!(!a&&!e.hidden&&n.elapsed-s<.046)&&(e.hidden=!1,s=n.elapsed,RS(i,c,n.elapsed,l,h))}return{measure:r,draw:o}}var CS=[[14,78,1,46,78,5,80,24,82,34,34,124,25,117,13,107,84,122,100,82,108,61,73,60,58,69,95,64,144,13,85,17,57,19,35,47,48,48],[84,108,110,97,174,5,154,12,142,15,114,88,101,114,111,96,131,67,141,72,152,78,109,140,156,99],[189,80,187,53,139,90,154,110,164,123,189,76,192,71,184,86,162,137,203,99,213,88,231,60,220,66,209,73,216,83,235,73,231,86,205,137,247,99],[281,80,279,53,231,90,246,110,256,123,280,76,284,71,272,96,248,173,225,154,211,142,269,118,296,97],[330,79,328,52,280,90,295,110,305,123,329,76,333,71,325,86,303,137,344,99,354,90,361,72,359,72,352,83,340,124,362,111,380,101,397,61,385,69,374,77,386,95,406,78],[410,72,389,112,384,138,456,85],[419,52,419,52,416,57,416,57],[288,133,338,112,455,140,470,93]];function G0(n){let e=n?.getContext("2d");if(!e)return()=>{};let t=[],i=0;for(let[a,c]of CS.entries()){let[l,h]=c,u=.35,f=i,d=[];for(let g=2;g<c.length;g+=6){let x=l,m=h,[p,y,v,_,b,M]=c.slice(g,g+6);for(let A=1;A<=92;A++){let C=A/92,S=1-C,w=(P,V,U,X)=>S*S*S*P+3*S*S*C*V+3*S*C*C*U+C*C*C*X,I=w(x,p,v,b),L=w(m,y,_,M),D=Math.hypot(I-l,L-h)||1e-5,B=Math.max(0,(L-h)/D*.9-(I-l)/D*.28),z=a===6?8:a===7?1.8:1.88+B*(a===0?8.4:6.5);u+=(z-u)*.24,i+=D*(.93+.45*B+.17*Math.sin(i*.033)),d.push({a:l,b:h,x:I,y:L,at:i,width:u}),l=I,h=L}}for(let g of d)a!==6&&(g.width*=Math.min(1,.14+(i-g.at)/13,.18+(g.at-f)/12));t.push(d),i+=a===5?135:46}n.parentElement.classList.add("inked");let s=n.width/480;e.setTransform(s,0,0,s,0,0);let r=e.createLinearGradient(0,0,32,162);r.addColorStop(0,"#64133b"),r.addColorStop(.53,"#98234b"),r.addColorStop(1,"#cb4563");let o=-1;return a=>{let c=Math.min(1,Math.max(0,a))*i;if(o!==c){o>c&&(e.clearRect(0,0,480,170),o=-1),e.strokeStyle=r,e.lineCap="round";for(let l of t)for(let h of l){if(h.at>c)break;h.at<=o||(e.lineWidth=h.width,e.beginPath(),e.moveTo(h.a,h.b),e.lineTo(h.x,h.y),e.stroke())}o=c}}}var{PI:Lh,sin:ni,cos:Lo,min:Qa,max:gs}=Math;function IS(n){let e=(i,s)=>{n.beginPath();for(let[r,o]of s)n.lineTo(r,o);n.closePath(),n.fillStyle=i,n.fill()},t=n.createLinearGradient(55,120,270,351);t.addColorStop(0,"#ffdda8"),t.addColorStop(.48,"#fff7ef"),t.addColorStop(.76,"#f3ac85"),t.addColorStop(1,"#bb6249"),e("#8d5350",[[13,142],[188,50],[335,144],[193,355],[160,369]]);for(let[i,s,r,o]of[[211,98,95,338],[91,134,83,8],[260,174,99,318],[154,186,104,339],[302,95,49,12],[129,76,58,310],[48,188,45,322],[214,210,58,9]])n.save(),n.translate(i,s),n.scale(r/172,r/172),ur(n,1,i,!1,{hue:o}),n.restore();e(t,[[9,164],[218,271],[198,379],[143,373]]),e(t,[[342,169],[204,370],[132,391],[153,266]]),e("#e3994e",[[333,176],[151,268],[151,274]]);for(let i of[1,-1])n.save(),n.translate(179,293),n.scale(i,1),e("#b1234a",[[0,0],[76,53],[50,55],[46,72]]),n.fillStyle="#d63855",n.beginPath(),n.moveTo(0,0),n.bezierCurveTo(131,-97,119,65,0,0),n.fill(),n.fillStyle="#901c39",n.beginPath(),n.ellipse(55,2,33,9,.094,0,Lh*2),n.fill(),n.restore();n.fillStyle="#ffd676",n.beginPath(),n.arc(180,293,15,0,Lh*2),n.fill()}function PS(n,e,t,i,s){let r=n?-1:1,o=t*(n?1.52:1.24)+n,a=s?0:1-W((e-.51-n*.59)/2.9),c=s?0:W((t-i)/3.18),l=ni(Lh*c)**2,h=gs(a**.5,Math.sqrt(l)),u=r*(.51+.09*ni(o)+.62*h*Lo(o*3)),f=.27+.16*ni(o*2)+h*(.47+.44*ni(t*32+n))+.25*gs(0,ni(o*.9))**8,d=.068*Lo(o*2)+h*.16*Lo(t*32+n);return{x:(n?.02:.884)+r*(a*(.49+.24*ni(o*4))-.88*l),y:(n?.345:.155)+a*(.41+.28*Lo(o*3))+l*((n?-.25:.14)+.41*ni(c*Lh*2)),bank:u,flap:f,lag:d,lift:h}}function LS(n,e){let t=n.getContext("2d");if(!t||e.reduced)return()=>{};let i=Array.from({length:e.limited?13:24},(r,o)=>({i:o,x:0,y:0,vx:0,vy:0})),s=t.createLinearGradient(-1,0,1,1);return s.addColorStop(0,"#fffbdd"),s.addColorStop(.39,"#ffa9b3"),s.addColorStop(1,"#e63879"),(r,o,a)=>{let c=n.getBoundingClientRect(),l=c.width,h=c.height,u=Qa(e.limited?1:1.5,window.devicePixelRatio||1,1350/gs(l,h));if(!(!l||!h)){(n.width!==Math.round(l*u)||n.height!==Math.round(h*u))&&(n.width=Math.round(l*u),n.height=Math.round(h*u)),t.setTransform(u,0,0,u,0,0),t.clearRect(0,0,l,h);for(let f of i){let{i:d}=f,g=(d*.618+r*(.031+.007*(d%4)))%1,x=l*(d%2?.93:.07)+Qa(l*.155,171)*ni(d*9+r*.51),m=g*(h+64)-32,p=x+f.x+c.left-a?.x,y=m+f.y+c.top-a?.y,v=a?28*W(1-Math.hypot(p,y)/123):0;f.vx=(f.vx+o*((p||0)*v-4*f.x))*Math.exp(-o*2.7),f.vy=(f.vy+o*((y||0)*v-4*f.y))*Math.exp(-o*2.7),f.x+=f.vx*o,f.y+=f.vy*o;let _=5+d%9;t.save(),t.translate(x+f.x,m+f.y),t.rotate(d+ni(r+d)+r*.67),t.scale(_,_*(.6+.36*ni(r*1.7+d))),t.globalAlpha=.44+.31*Lo(d),t.fillStyle=s,t.beginPath(),t.moveTo(0,1),t.bezierCurveTo(-2,-.53,-.64,-1.46,0,-.83),t.bezierCurveTo(.69,-1.48,1.57,-.5,0,1),t.fill(),t.restore()}}}}function W0(n,e,t){let i=e.querySelector(".garden-frame"),s=document.querySelector("#flowersForYou"),r=[...e.querySelectorAll(".visitor")],o=G0(e.querySelector("h2 canvas")),a=LS(e.querySelector("#drift"),n),c=t.map(_=>_.querySelector("canvas").getContext("2d")),l=[-10,-10],h=[],u=[],f=!1,d=!1,g=-10,x=0,m=0,p=_=>{n.reduced||n.elapsed-l[_]<3.18||(l[_]=n.elapsed)},y=_=>{n.reduced||(u[_]=n.elapsed,h[_]=n.blooms?.[_]?.open||0)};function v(_){if(n.chapter!=="portrait"){d=!1,s.hidden=!0;return}let b=n.sceneAge,M=n.reduced?0:n.elapsed;d||(d=!0,g=-10,h.length=u.length=0,l.fill(-10)),o(n.reduced?1:(b-.32)/4.38);let A=i.getBoundingClientRect(),C=n.attention&&M-n.attention.at<1.18?n.attention:null,S=C?(C.x-A.left)/gs(1,A.width)-.5:0,w=C?(C.y-A.top)/gs(1,A.height)-.5:0,I=1-Math.exp(-_*7);x+=(gs(-.65,Qa(.65,S))-x)*I,m+=(gs(-.65,Qa(.65,w))-m)*I,i.style.setProperty("--tiltX",-m*8+"deg"),i.style.setProperty("--tiltY",x*11+"deg"),i.style.setProperty("--gloss",23+x*49+ni(M*.82)*11+"%");let L=n.reduced?0:W((-e.getBoundingClientRect().top/innerHeight-.042)/.36),D=M-g>(n.limited?.064:.035)||M<g;n.blooms=c.map((z,P)=>{let V=M-u[P],U=n.reduced?1:u[P]!=null?h[P]*(1-W(V/.54))+W((V-.54)/1.94):W((b-.18-P*.41)/2.84),X=M+2*P;if(z&&D&&!t[P].classList.contains("live")){let Z=z.canvas.width/400;z.setTransform(Z,0,0,Z,0,0),z.clearRect(0,0,400,400),z.save(),z.translate(200,200),ur(z,U,X,P===1,{scatter:L,hue:[333,8,301][P]}),z.restore()}return{open:U,time:X,scatter:L,sun:x}}),D&&(a(M,Qa(.08,M-g),C),g=M),n.wings=r.map((z,P)=>{let V=PS(P,b,M,l[P],n.reduced);return z.style.transform="translate(-50%,-50%) translate("+A.width*V.x+"px,"+A.height*V.y+"px)",z.style.setProperty("--bank",V.bank+"rad"),z.style.setProperty("--fold",gs(.27,Lo(V.flap))),V});let B=n.gift;if(s.hidden=!B||B.size<1,!s.hidden){if(!f){let z=s.getContext("2d");z&&IS(z),f=!0}s.style.width=B.size+"px",s.style.transform="translate3d("+B.x+"px,"+B.y+"px,0) translate(-50%,-73%) rotate("+B.angle+"rad)"}}return{frame:v,open:y,fly:p,flying:()=>l.some(_=>n.elapsed-_<3.18)}}function Dh(n){let e=2*Math.PI*n,t=-13*Math.cos(e)+5*Math.cos(2*e)+2*Math.cos(3*e)+Math.cos(4*e);return[50+48*Math.sin(e)**3,50+(t-2.55)*3.19]}function X0(n,e){let t=r=>r.map(([o,a],c)=>(c?"L":"M")+(o*n/100).toFixed(2)+" "+(a*e/100).toFixed(2)).join(""),i=Array.from({length:38},(r,o)=>Dh(o/38)),s=[[2,5,7,2],[6,9,11,6],[11,13,17,11],[25,28,32,25],[29,32,35,29],[33,35,37,33]];return{heart:t(i)+"Z",links:s.map(r=>t(r.map(o=>i[o]))).join("")}}function q0(n,e,t){let i=0,s=n.querySelector("p"),r=n.querySelector("small"),[o,a]=n.querySelectorAll("button");function c(l){i=(l+e.length)%e.length,r.textContent="A note for you  \xB7  "+(i+1)+" / "+e.length,s.textContent=e[i],t||s.animate([{opacity:.28,translate:"0 4px"},{opacity:1,translate:"0 0"}],{duration:360,easing:"ease-out"})}o.onclick=()=>c(i-1),a.onclick=()=>c(i+1),n.onkeydown=l=>{(l.key==="ArrowLeft"||l.key==="ArrowRight")&&(l.preventDefault(),c(i+(l.key==="ArrowRight"?1:-1)))},c(0)}function Y0(n,e=[]){let t=[...Array(n).keys()],i=Array.isArray(e)?e.filter(Number.isInteger).map(s=>s-1):[];return[...new Set([...i,...t])].filter(s=>s>=0&&s<n).slice(0,5)}function ud(n,e,t){let i=n+.128*Math.sin(2*n),s=Math.sin(i),r=.391*e*Math.cos(i),o=Math.min(t*.294,e*.194)*s*(1+.035*s)-r*.104;return{x:r,y:o,z:s,depth:.365*e*s,scale:.867+.133*s,angle:.071*Math.cos(i)+.023*Math.sin(2*i),yaw:-.24*Math.cos(i),light:.85+.15*s}}function Z0(n,e){let t=[];for(let i=0;i<=144;i++){let s=ud(Math.PI*(.5+i/72),n,e);t.push((i?"L":"M")+(n*.5+s.x).toFixed(2)+" "+(e*.5+s.y).toFixed(2))}return t.join("")+"Z"}function K0(n,e,t,i){let s=(n>e/2?n-e:n)*2*Math.PI/e,r=Math.max(0,Math.min(1,(t-.1)/1.64)),o=r*r*(3-2*r),a=Math.PI/2+i+s*o,c=Math.max(0,Math.min(1,(t-.25-.3*Math.abs(s))/.77));return{a,scale:c*c*(3-2*c),spread:o}}function J0(n,e){let t=[],i=new Li(1,1),s=document.querySelector("#cosmos");function r(a){let c=a.querySelector("img");if(!c?.complete||!c.naturalWidth)return;let l=document.createElement("canvas");l.width=320,l.height=352;let h=l.getContext("2d");if(!h)return;function u(v,_,b,M,A){h.beginPath(),h.roundRect?h.roundRect(v,_,b,M,A):(h.moveTo(v+A,_),h.arcTo(v+b,_,v+b,_+M,A),h.arcTo(v+b,_+M,v,_+M,A),h.arcTo(v,_+M,v,_,A),h.arcTo(v,_,v+b,_,A),h.closePath())}let f=h.createLinearGradient(0,0,300,362);for(let[v,_]of[[0,"#ffdd79"],[.31,"#fffaf1"],[.58,"#e99039"],[.83,"#ffea92"],[1,"#da8844"]])f.addColorStop(v,_);h.fillStyle=f,u(0,0,320,352,51),h.fill(),u(11,11,298,330,40),h.clip();let d=Math.max(298/c.naturalWidth,330/c.naturalHeight),g=c.naturalWidth*d,x=c.naturalHeight*d;h.drawImage(c,(320-g)*.5,11+(330-x)*.3,g,x);let m=new ba(l);m.colorSpace=It,m.anisotropy=2;let p=new Ft({map:m,alphaTest:.5,toneMapped:!1}),y=new je(i,p);return y.visible=!1,n.add(y),y}function o(a,c,l){if(e.overPool||!l){t.forEach((d,g)=>{d&&(d.visible=!1,e.memoryCards[g].classList.remove("printed"))});return}let h=e.memoryCards||[],u=s.getBoundingClientRect(),f=h[0]?.offsetWidth||0;h.forEach((d,g)=>{let x=d.orbit;if(!x||!f)return;let m=t[g]??=r(d);if(!m)return;d.classList.add("printed");let p=f*x.scale;m.scale.set(p,1.1*p,1),m.rotation.set(0,x.yaw,-x.angle,"ZYX"),m.visible=p>.25,m.position.set(u.left+u.width*.5-a*.5+x.x,c*.5-u.top-u.height*.5-x.y,x.depth),m.material.color.setScalar(x.light)})}return o}var yi=n=>Math.min(1,Math.max(0,n));function _t(n,e,t){let i=yi((t-n)/(e-n));return i*i*(3-2*i)}var Do=(n,e,t)=>n+(e-n)*t,{sin:xs,cos:DS,atan2:NS,PI:US,min:ys,max:FS}=Math,fd=.76,Fh=1.5,Oh=3.78,$0=NS(Fh,Oh)-.1566,Nh=DS($0),Uh=xs($0),OS=.5+fd*Math.tan(.1566);function dd(n,e,t,i,s){let r=_t(0,.62,n),o=yi((n-.54)/(1.36-.54))**2,a=s?i*.37:e.top+e.height*.5,c=e.width||ys(t*.26,i*.14);return{x:t*.5+xs(US*n/1.36)*ys(.075*t,i*.059),y:Do(Do(a,.398*i,r),OS*i,o),size:Do(c,ys(t*.29,i*.18),r)*(1-.34*o)*(1-.68*_t(1.293,1.36,n)),xAngle:.12-.43*r-.99*o,yAngle:.25*xs(n*6.13)+.64*o,zAngle:-.09-.23*xs(3.71*n)+.38*o}}function j0(n,e,t){let i=(.5-n.y/t)/fd,s=Oh/(Nh+i*Uh),r=FS(0,Fh+s*(i*Nh-Uh)),o=Oh*Nh+(Fh+r)*Uh,a=s/o;return{x:e/2+(n.x-e/2)*a,y:t*(.5+fd*((Fh+r)*Nh-Oh*Uh)/o),width:n.size*a,height:n.size*a*a,distance:r}}function Q0(n,e){let t=[];for(let i of[n,e?.developedImage])i?.complete&&i.naturalWidth&&i.naturalHeight&&!t.some(s=>s.src===i.src)&&t.push(i);return t}function ex(n,e,t){let i=yi((n-2.85-e*.17)/1.22),s=e?1:-1,r=ys(.098,t*.156)*(.45+.79*i);return{x:s*ys(.24,t*.246)*(.68+.39*i)+ys(.012,.022*t)*xs(5*i+2*e),y:.256-.525*i+.048*e+.022*xs(3.8*i+2*e),radius:r,alpha:_t(.01,.28,i)*(1-_t(.72,1,i))}}function tx(n,e,t,i){let s=_t(4.06,5.14,n),r=e?.width||ys(.36*t,.27*i),o=ys(t,i)*(.062+.017*xs(11.3*n));return{x:Do(t/2,e?e.left+r/2:t/2,s),y:Do(i/2,e?e.top+e.height/2:i/2,s),size:Do(o,r,_t(3.91,5.24,n)**1.55),glow:_t(3.45,4.05,n),tilt:(1-s)*.18*xs(n*4.8)}}function nx(n){let e=_t(2.62,3.04,n)*(1-_t(3.52,4.74,n));return{cutoff:2e4*.044**e,depth:e}}var{sin:md,cos:pd,min:ix,max:BS,PI:kS}=Math;function sx(n){let e=document.createElement("canvas");return e.width=e.height=n,e}function rx(n){let e=sx(192),t=e.getContext("2d");return(i,s,r,o,a)=>{if(!o||i<.11||i>=1.36)return;let c=j0(o,s,r),l=c.distance,h=_t(.11,.51,i)*(1-_t(1.31,1.36,i)),u=192;t.clearRect(0,0,u,u),t.save(),t.translate(96,96),t.rotate(o.zAngle),t.scale(pd(o.yAngle),pd(o.xAngle)),o.keep?(t.fillStyle="#ffbdcf",t.shadowColor="#ff86b9",t.shadowBlur=12,t.textAlign="center",t.textBaseline="middle",t.font="125px Georgia,serif",t.fillText("\u2665",0,12)):a?.naturalWidth&&t.drawImage(a,-96,-96,192,192),t.restore();let f=(c.x-s*.5)/r,d=c.y/r-.5,g=c.width/r,x=c.height/r;n.save(),n.translate(f,d),n.scale(g,-x);let m=n.createRadialGradient(0,0,0,0,0,.82);m.addColorStop(0,o.keep?"#ff76b4b5":"#ffc67684"),m.addColorStop(1,"#d2327d00"),n.globalAlpha=h*.76,n.fillStyle=m,n.fillRect(-1,-.78,2,1.56),n.globalCompositeOperation="source-over";let p=ix(64,BS(16,Math.round(c.height*.56)));for(let y=0;y<p;y++){let v=(c.y-y*c.height/p)*.29,_=md(v+i*8)+.52*md(v*2.46-i*7.81),b=(.019+.017*l)*_;n.globalAlpha=yi(h*(.6+.12*_+.08*pd(v*.5-i*3))),n.drawImage(e,0,y*u/p,u,u/p,b-.5,y/p-.5,1,1.07/p)}n.restore()}}function ox(n){let e=sx(224),t=e.getContext("2d");t.translate(112,112),t.beginPath(),t.arc(0,0,94,0,2*kS),t.clip();let i=n.naturalWidth,s=n.naturalHeight,r=ix(i,s);t.globalAlpha=.37,t.drawImage(n,(i-r)*.5,(s-r)*.3,r,r,-94,-94,188,188),t.globalAlpha=1;let o=t.createRadialGradient(-8,-7,4,0,0,95);for(let[a,c]of[[0,"#86dfff08"],[.68,"#67c3fa21"],[.88,"#1658b058"],[.956,"#9aedff83"],[.99,"#fce6ffc4"],[1,"#5e89f4a8"]])o.addColorStop(a,c);t.fillStyle=o,t.fillRect(-95,-95,190,190),t.lineCap="round";for(let[a,c,l,h,u]of[[87,3.5,4.83,3,"#9adfff"],[80,3.88,4.35,7,"#fffaffeb"],[88,.24,1.51,3,"#ffbfe6"],[83,.56,.84,4,"#ffedfa"]])t.lineWidth=h,t.strokeStyle=u,t.beginPath(),t.arc(0,0,a,c,l),t.stroke();return e}function ax(n,e,t,i){if(!(t<2.85||t>4.26)){n.save(),n.globalCompositeOperation="source-over";for(let[s,r]of e.entries()){let{x:o,y:a,radius:c,alpha:l}=ex(t,s,i);if(l<=0)continue;n.save(),n.translate(o,a);let h=1+.034*md(t*11+s*3);n.scale(h,1/h);let u=c*1.19;n.globalAlpha=l*.91,n.drawImage(r,-u,-u,2*u,2*u),n.restore()}n.restore()}}function cx(n,e,t,i,s,r){if(e<3.45)return;let{x:o,y:a,size:c,glow:l,tilt:h}=tx(e,s,t,i),u=c/i,f=1-_t(4.64,5.72,e);n.save(),n.translate((o-t/2)/i,(a-i/2)/i),n.rotate(h);let d=n.createRadialGradient(0,0,0,0,0,u*1.53);d.addColorStop(0,"#ffe2ab"),d.addColorStop(.23,"#ff689fb8"),d.addColorStop(.54,"#ff3aae47"),d.addColorStop(1,"#a636c900"),n.globalAlpha=l*f*.91,n.fillStyle=d,n.fillRect(-u*1.54,-u*1.54,u*3.08,u*3.08),n.globalCompositeOperation="source-over",n.globalAlpha=l,r?.naturalWidth?n.drawImage(r,-u/2,-u/2,u,u):(n.font=.97*u+"px Georgia,serif",n.fillStyle="#ff809e",n.textAlign="center",n.textBaseline="middle",n.fillText("\u2665",0,0)),n.globalCompositeOperation="lighter",n.globalAlpha=l*f*.55,n.fillRect(-u*1.54,-u*1.54,u*3.08,u*3.08),n.restore()}var nn=n=>globalThis.__birthdayFiles?.[n]||n;var lx=`// Linear camera coordinates. +Y is up and the pool lies in the XZ plane.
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
`;var{sin:_i,cos:ec,min:_s,max:Bh,PI:tc,exp:VS}=Math;function HS(n){let e=n.getContext("webgl2",{alpha:!1,antialias:!1,depth:!1,powerPreference:"low-power"});if(!e)return null;let t=e.createProgram();function i(u,f){let d=e.createShader(u);e.shaderSource(d,`#version 300 es
`+f),e.compileShader(d),e.attachShader(t,d),e.deleteShader(d)}if(i(e.VERTEX_SHADER,"void main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(p*2.-1.,0.,1.);}"),i(e.FRAGMENT_SHADER,lx),e.linkProgram(t),!e.getProgramParameter(t,e.LINK_STATUS))return null;e.useProgram(t);let s=e.getUniformLocation(t,"sec"),r=e.getUniformLocation(t,"size");function o(u,f,d){e.activeTexture(e.TEXTURE0+f),e.bindTexture(e.TEXTURE_2D,e.createTexture());for(let g of[e.TEXTURE_MIN_FILTER,e.TEXTURE_MAG_FILTER])e.texParameteri(e.TEXTURE_2D,g,e.LINEAR);for(let g of[e.TEXTURE_WRAP_S,e.TEXTURE_WRAP_T])e.texParameteri(e.TEXTURE_2D,g,d);e.uniform1i(e.getUniformLocation(t,u),f)}let a=95431,c=new Uint8Array(256*256*3);for(let u=0;u<c.length;u++)a=Math.imul(1664525,a)+1013904223>>>0,c[u]=a>>>24;o("noiseMap",1,e.REPEAT),e.texImage2D(e.TEXTURE_2D,0,e.RGB,256,256,0,e.RGB,e.UNSIGNED_BYTE,c),o("skyMap",0,e.CLAMP_TO_EDGE);let l=new Image,h={ready:!1,paint(u,f,d){let g=_s(devicePixelRatio||1,Math.sqrt(124e4/(f*d))),x=Math.round(f*g),m=Math.round(d*g);(n.width!==x||n.height!==m||!h.readySize)&&(h.readySize=!0,n.width=x,n.height=m,e.viewport(0,0,x,m),e.uniform2f(r,x,m)),e.uniform1f(s,u),e.drawArrays(e.TRIANGLES,0,3)}};return l.onload=()=>{e.isContextLost()||(e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!0),e.texImage2D(e.TEXTURE_2D,0,e.RGB,e.RGB,e.UNSIGNED_BYTE,l),h.ready=!0,h.paint(0,160,96))},l.src=nn("night.webp"),n.addEventListener("webglcontextlost",()=>{h.ready=!1,n.hidden=!0}),h}function gd(n,e=!1){let t=document.createElement("canvas");t.width=t.height=96;let i=t.getContext("2d");i.translate(48,48);let s=i.createRadialGradient(0,0,0,0,0,46),r=e?[[0,"#ebfff5"],[.07,"#7effea"],[.18,"#46fcf1bb"],[.33,"#14ddff52"],[1,"#428fff00"]]:n?[[0,"#2040a200"],[.62,"#4786fc0d"],[.74,"#96f1ff38"],[.8,"#cffbffce"],[.83,"#b9d7ff61"],[.88,"#74a3fc00"]]:[[0,"#ffffff"],[.11,"#fffdeb"],[.19,"#ffdfa0cc"],[.37,"#ff967052"],[1,"#ff78ce00"]];for(let[o,a]of r)s.addColorStop(o,a);return i.fillStyle=s,i.fillRect(-48,-48,96,96),n&&(i.strokeStyle="#e3ffffea",i.lineWidth=5,i.lineCap="round",i.beginPath(),i.arc(0,0,31,3.82,4.63),i.stroke(),i.strokeStyle="#f8b5ffb8",i.lineWidth=3,i.beginPath(),i.arc(0,0,33,.7,1.39),i.stroke()),t}function GS(n){let e=n.getContext("2d");if(!e)return null;let t=gd(!0),i=gd(!1),s=gd(!1,!0),r=rx(e),o=104,a=()=>(o=o*16807%2147483647)/2147483647,c=Array.from({length:610},(f,d)=>({a:a()*2*tc,r:.038+a()**.7*2.71,z:a()*7,sz:a(),rate:.58+a()*.57,bubble:d%6===0})),l=Array.from({length:87},()=>({v:.15+a()*.88,a:a()*tc*2,l:.34+a()*.83,k:a()}));function h(f,d,g,x,m=i){x<=.01||(e.globalAlpha=yi(x),e.drawImage(m,f-g,d-g,2*g,2*g))}let u=Array.from({length:148},()=>({a:a()*2*tc,z:a(),phase:a()*tc*2,rate:.7+.44*a()}));return(f,d,g,x,m={},p)=>{let y=_s(1.55,devicePixelRatio||1,Math.sqrt(151e4/(d*g)));(n.width!==Math.round(d*y)||n.height!==Math.round(g*y))&&(n.width=Math.round(d*y),n.height=Math.round(g*y));let v=n.width,_=n.height;if(e.setTransform(1,0,0,1,0,0),e.clearRect(0,0,v,_),e.setTransform(_,0,0,_,v/2,_/2),e.globalCompositeOperation="lighter",r(f,d,g,x,m.letter),f<2.85){let L=yi((f-1.4)/1.45)**1.75,D=.115*_i(L*tc),B=1.5*(1-L*L),z=3.78*(1-L)**2,P=Math.atan2(1.5*(1+L),Bh(.001,3.78*(1-L)))-.1566*(1-_t(1.4,2.64,f)),V=.76*Math.tan(Math.atan2(B,z)-P),U=Bh(0,f-1.36),X=_t(1.09,1.37,f)*(1-_t(2.55,2.84,f));e.rotate(D),h(0,V,.068+.062*VS(-10*U),X*.68);for(let Z of l){let fe=ec(Z.a)*Z.l*U,me=_i(Z.a)*Z.l*U,we=Z.v*U*2.24-2.79*U*U;if(we<0)continue;let De=(B-we)*_i(P)+(z-me)*ec(P),Xe=(B-we)*ec(P)-(z-me)*_i(P);h(.76*fe/De,.76*Xe/De,.003+Z.k*.012,X*yi(we*13))}if(e.rotate(-D),f<1.4)return}let b=_t(2.54,3.08,f)*(1-_t(3.78,4.43,f));if(b>0)for(let L of u){let D=(f-2.54)*L.rate,B=1.85+L.z*2.8-D*1.25;if(B<.26)continue;let z=L.a+.18*D+.062*_i(3*D+L.phase),P=(.21+L.z*.72+.12*_i(L.phase))/B,V=ec(z)*P,U=_i(z)*P-.046*D;if(Math.abs(U)>.58||Math.abs(V)>d/g*.5+.06)continue;let X=.38+.62*(.5+.5*_i(D*5.2+L.phase))**3,Z=_s(.038,(.009+.019*L.z)/B);h(V,U,Z,X*b,s),h(V+.43*Z,U+.26*Z,Z*.44,X*b*.78,s)}let M=Bh(0,f-2.21),A=1.82*M*M,C=_i(M*.99)*.27+_t(3.4,5.2,f)*.57,S=_t(2.48,3.07,f)*(1-_t(4.56,4.96,f)),w=_t(2.6,3.03,f)*(1-_t(3.47,4.24,f)),I=_t(3.43,4.7,f)*(1-_t(4.88,5.48,f));for(let L of c){let D=(L.z+35-A*L.rate)%7;if(D<.06)continue;let B=L.r/D,z=L.a+C*L.rate+.24*I/D,P=B*ec(z),V=B*_i(z)-(L.bubble?.13*w*M/D:0);if(Math.abs(V)>.57||Math.abs(P)>.5*d/g+.08)continue;let U=S*_s(1,(7-D)*1.2)*(.26+L.sz*.71)*(1-.48*w),X=(.004+L.sz*.023)/D;if(L.bubble&&w>.015)h(P,V,_s(.073,X*2),U*w,t);else{if(I>.015){e.globalAlpha=yi(U*I*.74),e.lineWidth=_s(.0024,.0021/D),e.strokeStyle=L.bubble?"#abefff":"#ffd7b6";let Z=I*_s(.41,.38/D);e.beginPath(),e.moveTo(P,V),e.lineTo(P*(1-Z)+V*.023*I,V*(1-Z)-P*.023*I),e.stroke()}h(P,V,_s(.056,X),U,w>.25?s:i)}}ax(e,m.frames||[],f,d/g),cx(e,f,d,g,p,m.gem)}}function hx(n,e){let t=n.querySelector(".water"),i=n.querySelector(".drift"),s=n.querySelector("video"),r=document.querySelector("#fallingLetter"),o,a,c,l=!1,h={frames:[]},u=document.querySelector("#cosmos .crystal");function f(){if(!l){l=!0;try{o=HS(t)}catch{}try{a=GS(i)}catch{}if(a)for(let[y,v]of[["letter","envelope"],["gem","heart"]]){let _=h[y]=document.createElement("img");_.decoding="async",_.src=nn("stills/"+v+".webp")}o||(s.muted=!0,s.preload="auto",s.src=nn("tide.mp4"))}}let d=-1;document.addEventListener("visibilitychange",()=>{c||n.hidden||(document.hidden?s.pause():g(Bh(d,0)))});function g(y){c=!1,s.hidden=!1,t.hidden=!0,s.src||(s.src=nn("tide.mp4")),s.muted=!0;try{s.currentTime=y,s.play()?.catch(()=>{})}catch{}}function x(y=[]){if(f(),h.frames=[],a)for(let v of y)try{h.frames.push(ox(v))}catch{}c=!!o?.ready,n.style.opacity="0",n.hidden=!1,t.hidden=!c,s.hidden=c,d=-1,c||g(0)}function m(y,v){if(y-d<.014&&y!==0&&(v||r.hidden))return;d=y,c&&!o.ready&&g(y);let _=innerWidth,b=innerHeight;if(n.style.opacity=_t(0,.59,y)*(1-_t(4.96,5.82,y)),c?o.paint(y,_,b):s.readyState>1&&!s.seeking&&Math.abs(s.currentTime-y)>(s.paused?.036:.15)&&(s.currentTime=y),a)try{a(y,_,b,v,h,y>4.06?u.getBoundingClientRect():null)}catch{i.hidden=!0,a=null}r.hidden=!v||!v.keep&&e.classList.contains("live"),r.classList.toggle("kept",!!v?.keep),r.hidden||(r.style.width=v.size+"px",r.style.transform="translate3d("+v.x+"px,"+v.y+"px,0) translate(-50%,-50%) rotate("+v.zAngle+"rad) rotateX("+v.xAngle+"rad)")}function p(){if(!c)try{s.pause()}catch{}h.frames=[],r.hidden=!0,n.hidden=!0}return{warm:f,start:x,paint:m,end:p}}var{PI:kh,sin:kt,cos:Yi,max:yd,min:_d}=Math,vd=kh*2,ux=(n,e,t)=>n+(e-n)*t,xd=[["#ff9fac","#b5134d"],["#ecd7ff","#7641be"],["#fff1a0","#da7421"],["#a1ffed","#16969c"]];function ic(n,e){let t=n.createLinearGradient(-.7,-1,.55,1);e.forEach((i,s)=>t.addColorStop(s/(e.length-1),i)),n.fillStyle=t,n.fill()}function Md(n,e){let t=n.createRadialGradient(0,0,0,0,0,2.18);t.addColorStop(0,"#fffddc"),t.addColorStop(.31,e+"99"),t.addColorStop(1,e+"00"),n.fillStyle=t,n.fillRect(-2.18,-2.18,4.36,4.36)}function bd(n,e,t,i,s,r){n.beginPath(),n.ellipse(e,t,i,s,0,0,vd),n.fillStyle=r,n.fill()}function WS(n,e){n.scale(.26+.74*Math.abs(Yi(e*4)),1),n.beginPath(),n.moveTo(-.21,1),n.bezierCurveTo(-1.3,.08,-.86,-1.19,-.12,-.82),n.bezierCurveTo(.87,-1.42,1.42,.11,-.21,1),ic(n,["#fff7dd","#ff98a9","#e92e65","#bb1242"]),n.beginPath(),n.moveTo(-.21,1),n.quadraticCurveTo(.73,-.33,-.12,-.82),n.quadraticCurveTo(.15,-.11,-.21,1),n.fillStyle="#fff4db60",n.fill()}function XS(n,e){Md(n,"#dea2ff");let t=.27+.73*Math.abs(Yi(12*e+.66*kt(5*e)));for(let i of[1,-1]){n.save(),n.scale(t*i,1),n.beginPath(),n.moveTo(.04,.08),n.bezierCurveTo(.11,-.6,1.12,-1.26,1.15,-.8),n.bezierCurveTo(1.14,-.18,.91,.01,.62,.12),n.bezierCurveTo(1.16,.66,.35,1.27,.04,.08),ic(n,["#67379a","#9f5be0","#edcbff","#aa52d0"]),n.lineWidth=.052,n.strokeStyle="#5c367e",n.stroke();for(let[s,r]of[[.9,-.73],[.91,-.43],[.79,-.21],[.56,.45]])n.beginPath(),n.moveTo(0,0),n.lineTo(s,r),n.strokeStyle="#713fa881",n.lineWidth=.029,n.stroke(),bd(n,s,r,.058,.074,"#fff9dd");n.restore()}bd(n,0,-.04,.067,.43,"#522156");for(let i of[-.19,.19])n.beginPath(),n.moveTo(0,-.35),n.quadraticCurveTo(i,-.72,i,-.52),n.lineWidth=.032,n.strokeStyle="#632460",n.stroke()}function qS(n){Md(n,"#ffcb40"),n.beginPath();for(let e=0;e<10;e++){let t=kh*e/5-kh/2,i=e%2?.49:1.13;n.lineTo(Yi(t)*i,kt(t)*i)}n.closePath(),ic(n,["#fffde3","#ffe76f","#f5ac20","#dd6419"]),n.lineWidth=.067,n.lineJoin="round",n.strokeStyle="#fff6b2",n.stroke(),n.beginPath(),n.moveTo(0,-1.04),n.lineTo(.276,-.39),n.lineTo(0,.19),n.fillStyle="#fff6c1",n.fill()}function YS(n){Md(n,"#ff92b3"),n.beginPath(),n.moveTo(0,1),n.bezierCurveTo(-2.1,-.51,-.46,-1.5,0,-.52),n.bezierCurveTo(.53,-1.53,2.06,-.47,0,1),ic(n,["#fff5f1","#ff84a4","#f23b78","#c81352"]),bd(n,-.49,-.55,.13,.097,"#fffbe9")}var ZS=[WS,XS,qS,YS];function fx(n,e,t,i,s,r,o){s<.24||(n.save(),n.translate(t,i),n.rotate(r),n.scale(s,s),ZS[e](n,o),n.restore())}function KS(n,e,t,i,s,r){if(t<0||t>=.91)return;n.save(),n.translate(i,s);let o=1-Math.exp(-t*7.5);n.lineWidth=2.1*(1-o)+.48,n.strokeStyle="#fff8d8",n.globalAlpha=(1-W(t/.37))*.95,n.beginPath(),n.ellipse(0,0,r*(1+o),1.15*r*(1+o),0,0,vd),n.stroke();for(let a=0;a<16;a++){let c=vd*a/16+.092*kt(8*a),l=r*(.85+o*(.84+.65*kt(13*a)));n.save(),n.translate(Yi(c)*l,kt(c)*l*1.17+r*4.58*t*t),n.rotate(c+t*(a%2?14:-11));let h=r*(.31+.09*Yi(3*a))*(1-W(t/.91));n.scale(h*(.48+.5*kt(16*t+a)),h),n.globalAlpha=1-W((t-.32)/.53),n.beginPath(),n.moveTo(-.53,-1),n.quadraticCurveTo(.45*kt(t*19+a),-.3,.41,-.77),n.lineTo(.36,.28),n.lineTo(.14,.15),n.lineTo(.11,.96),n.quadraticCurveTo(-.82,.52,-.53,-1),ic(n,[xd[e][1],xd[e][0],"#fff1ca",xd[e][1]]),n.restore()}n.restore()}function JS(n,e,t,i,s,r=!1){let o=t.bodies[e.i],a=e.i,c=t.time-e.at,l=i.left+o.x,h=i.top+o.y,u=.443*o.w*o.size,f=t.time-e.cue;if(c<0||f>1.25&&c>2.24)return;KS(n,a,c,l,h,u);let d=(r?7:13)-(a===1?2:0);if(c<2.24)for(let g=0;g<d;g++){let x=g*2.39996+a,m=W(c/.94),p=1-Math.exp(-c*3.6),y=g*2.42+c*1.86,v=Yi(x)*u*(1.36+.92*kt(g*4))*p,_=l+v,b=h+u*kt(x)*p*1.78;a===0&&(_+=kt(y)*c*29,b+=u*(1.95*c*c-.48*p)),a===1&&(_+=m*u*1.4*kt(3*c+g),b-=c*(51+13*g)+19*kt(y*3)*m),a===2&&(b+=u*(2.7*c*c-1.05*p),_+=c*27*Yi(x)),a===3&&(b-=c*(52+8*g),_+=24*m*kt(y));let M=1-W((c-1.02-.15*kt(g))/.99);n.globalAlpha=M;let A=(a===1?13:8)+g%4*2;fx(n,a,_,b,A*W(c/.14),a===1?.34*kt(y):a===3?.22*Yi(y):y,c+.29*g),n.globalAlpha=1}if(!(!s?.mochi||f>1.23))for(let g of[1,-1]){if(a===0&&g<0||a===1&&g>0)continue;let x=g===1?s.mochi:s.cocoa;if(!x)continue;let m=x.width,p=a===0||a===2,y=W((f-.48)/.42),v=x.paw||{x:x.x+g*m*(.354-.19*y),y:x.y+m*(-.23+.26*y)},_=p?v.x:a===1?x.x-m*(.37+.41*kt(3*f)):x.x+g*m*.13,b=p?v.y-m*.085:a===1?x.y-m*(.54+.16*Yi(9*f)):x.y-m*.59,M=W((f+.16)/(p?.71:.74)),A=kt(M*kh),C=yd(0,-f-.16),S=ux(l,_,M)+g*A*_d(98,i.width*.15)+35*kt(C*4),w=ux(h,b,M)-A*71-40*kt(C*2),I=_d(18,yd(10,m*(p?.126:.151)))*W(c/.14)*(1-W((f-.85)/.37));fx(n,a,S,w,I,a===1?.38*kt(6*f):A*2+g*.22,c*(1-M)+(a===1?f:0))}}function dx(n,e,t){let i;return()=>{let s=e.sky;if(e.reduced||e.chapter!=="balloons"||!s?.bursts.length||e.crossing?.weight>.23||s.bursts.every(l=>s.time-l.at>2.24&&s.time-l.cue>1.25)){n.hidden=!0;return}if(i??=n.getContext("2d"),!i)return;let r=_d(e.limited?1:1.5,devicePixelRatio||1,1600/yd(innerWidth,innerHeight)),o=Math.round(innerWidth*r),a=Math.round(innerHeight*r);(n.width!==o||n.height!==a)&&(n.width=o,n.height=a),n.hidden=!1,i.setTransform(r,0,0,r,0,0),i.clearRect(0,0,innerWidth,innerHeight);let c=t.getBoundingClientRect();for(let l of s.bursts)JS(i,l,s,c,e.cast,e.limited)}}var px=["pink","lavender","gold","mint"];function mx(n,e,t,i,s){let r=document.querySelector("#balloons"),o=D=>r.querySelector(D),a=D=>[...r.querySelectorAll(D)],c=o(".bunch"),l=a(".ball"),h=o(".current-wish"),u=o("#cakeNext"),f=o("#skipBalloons"),d=o("#againBalloons"),g=o("#hint"),x=g.textContent,m=a(".fireflies i"),p=dx(document.querySelector("#wishLight"),n,c),y,v=!1,_=null,b="",M=!1,A=D=>{C.forEach((B,z)=>B.setAttribute("aria-pressed",String(D===z))),h.textContent=e[D],s(h,[{opacity:0,transform:"translateY(-6px)"},{opacity:1,transform:"none"}],445)},C=e.map((D,B)=>{let z=document.createElement("button");return z.setAttribute("aria-label","Read the "+px[B]+" wish"),z.onclick=()=>A(B),o(".initials").append(z),z});function S(){let D=c.offsetWidth||c.getBoundingClientRect().width,B=c.offsetHeight||c.getBoundingClientRect().height;!D||!B||b===D+":"+B||(b=D+":"+B,U0(y,l.map(z=>{let P=z.offsetWidth||D*.26;return{w:P,cx:z.offsetLeft+P/2,cy:z.offsetTop+(z.offsetHeight||P/.77)/2}}),D,B))}function w(){y=n.sky=N0(n.reduced),n.flightStart=n.elapsed,n.popAt=[],n.popTime=-99,_=null,v=!1,M=!1,b="",g.textContent=x,u.hidden=o(".afterglow").hidden=!0,f.hidden=!1,h.textContent="",m.forEach(D=>D.classList.remove("saved")),C.forEach(D=>{D.disabled=!0,D.textContent="",D.removeAttribute("aria-pressed")}),l.forEach(D=>{D.disabled=!1,D.style.transform="",D.style.visibility="hidden",D.classList.remove("burst","pinched","torn")}),c.classList.remove("empty"),c.classList.add("risen"),S(),L(0)}function I(D){let B=l[D],z=C[D];n.pulse(11),t.fx("pop",[.93,1.12,.84,1.04][D]),m[D].classList.add("saved"),z.disabled=!1,z.textContent="LOVE"[D],z.setAttribute("aria-label","LOVE"[D]+" \u2014 read the "+px[D]+" wish"),s(z,[{scale:".5",opacity:0},{scale:"1.18",opacity:1,offset:.76},{scale:"1",opacity:1}],490),n.reduced||i(B,z,470),A(D);let P=C.filter(V=>V.disabled).length;g.textContent=P?P===1?"One more wish to find.":P+" wishes still floating.":"Four wishes, one word. Tap a letter to read it again.",P||(u.hidden=!1,f===document.activeElement&&u.focus({preventScroll:!0}),f.hidden=!0,M&&u.focus({preventScroll:!0}),M=!1)}function L(D){if(!y||n.chapter!=="balloons"||n.crossing?.weight>.23||(v||S(),!y.bodies.length))return;let B=y.bursts.length;if(v&&y.time-y.bursts.at(-1).cue>2.4)return;O0(y,D);let z=cd(y);y.reaction=z?.i;for(let P of y.bodies){let V=l[P.i];if(V.classList.contains("burst"))continue;if(P.split&&(n.reduced||P.age>xi+.8)){V.classList.add("burst"),V.style.visibility="hidden";continue}V.style.visibility="visible";let U=P.active&&P.y<=y.height;V.dataset.airborne!==String(U)&&(V.dataset.airborne=String(U)),V.style.opacity=P.active?"1":"0",V.style.transform="translate3d("+(P.x-P.cx).toFixed(2)+"px,"+(P.y-P.cy).toFixed(2)+"px,0) scale("+P.size.toFixed(4)+")",V.querySelector("span").classList.contains("live")||(V.classList.toggle("torn",!!P.split),V.style.setProperty("--press",String(P.squeeze+P.dent*.46)),V.style.setProperty("--lean",P.swing*.24+"rad"),V.style.setProperty("--cord",P.swing+.32*P.tail+"rad"),V.style.setProperty("--tension",String(P.stretch)))}for(let P=B;P<y.bursts.length;P++)I(y.bursts[P].i);!v&&y.bursts.length===4&&y.bodies.every(P=>P.age>xi+.8)&&(v=!0,c.classList.add("empty"),o(".afterglow").hidden=!1,t.fx("sparkle"))}return d.onclick=()=>{w(),r.querySelector("h2").focus({preventScroll:!0})},l.forEach((D,B)=>{let z=!1;D.onpointerdown=P=>{if(!y||P.isPrimary===!1||P.button!==0||n.reduced)return;z=!1;let V=y.bodies[B];!V||V.split||(V.held=!0,_={b:D,p:V,id:P.pointerId,x:P.clientX,y:P.clientY,last:P.clientX},D.setPointerCapture?.(P.pointerId))},D.onpointermove=P=>{if(_?.b!==D||_.id!==P.pointerId)return;let V=P.clientX-_.x,U=P.clientY-_.y;if(Math.hypot(V,U)>10&&(z=!0),z&&Math.abs(V)>Math.abs(U)){let X=_.p.w*1.38;ad(_.p,Math.max(-X,Math.min(X,(P.clientX-_.last)*6)),0)}_.last=P.clientX},D.onpointercancel=D.onpointerup=D.onlostpointercapture=P=>{_?.b!==D||_.id!==P.pointerId||(P.type==="pointercancel"&&(z=!0),_.p.held=!1,_=null)},D.onclick=P=>{if(z&&P.detail){z=!1;return}if(!y||!F0(y,B))return;n.reduced&&(y.bodies[B].poppedAt-=1.1),n.popAt[B]=n.popTime=n.elapsed;let V=P.detail===0&&document.activeElement===D;if(D.disabled=!0,D.classList.add("pinched"),V){let U=l.slice(B+1).concat(l.slice(0,B)).find(X=>!X.disabled);U?U.focus({preventScroll:!0}):M=!0}L(0)}}),{frame:L,launch:w,glow:p,busy:()=>!!y&&(y.time<4||y.bodies.some(D=>D.held||D.dent>.015)||y.bursts.some(D=>y.time-D.cue<1.26||y.time-D.at<2.24)||y.bodies.some(D=>D.poppedAt!=null&&!D.split))}}import{birthday as Et}from"./content.js";var $S=`
varying vec3 nView;
varying vec3 localPoint;
void main(){
  nView=normalMatrix*normal;
  localPoint=position;
  gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
}`,jS=`
varying vec3 nView;
varying vec3 localPoint;
uniform float time;
float bell(float x){return exp(-x*x);}
float gleam(vec3 dir,vec3 light,float sharp){
  return pow(max(dot(dir,normalize(light)),0.),sharp);
}
void main(){
  vec3 n=normalize(nView),ray=vec3(0.,0.,-1.);
  vec3 r=reflect(ray,n);
  vec3 bent=refract(ray,n,.67);
  float f=clamp(n.z,0.,1.);
  float rim=pow(1.-f,2.);
  vec2 q=localPoint.xy+.57*bent.xy;
  float t=time*.71;
  float bloom=bell(length(q-vec2(.115*sin(t),-.18+.055*cos(t*1.31)))*2.);
  vec3 col=mix(vec3(.32,.006,.136),vec3(.98,.023,.21),smoothstep(.1,.99,f));
  col+=vec3(.11,.22,.19)*bloom*(.88+.12*cos(time*3.));
  col+=vec3(.23,.057,.153)*bell((length(q+vec2(.0,.11))-.39-.052*sin(5.*q.x+t))*10.);
  // A broad sky reflection and two softbox-shaped moving reflections.
  float sweep=r.x+.35*r.y+.68*sin(t);
  float soft=bell((r.y-.61)*4.8)*bell((r.x+.42)*1.27);
  float strip=bell(sweep*13.)*smoothstep(-.04,.65,r.y);
  col+=vec3(.56,.36,.51)*soft+vec3(.52,.57,.63)*strip;
  col+=vec3(1.,.94,.84)*gleam(r,vec3(-.51+.29*sin(t),.72,.22),55.);
  col+=vec3(.8,.54,.72)*gleam(r,vec3(.93,.26+.28*cos(t),-.16),74.);
  col+=vec3(.79,.34,.31)*gleam(r,vec3(.28*sin(t),-.98,-.38),12.);
  col+=vec3(.61,.26,.41)*bell((f-.27)*12.);
  float line=length(q-vec2(.06,-.04))-.205-.042*sin(7.*q.x+t);
  col+=vec3(.33,.074,.039)*bell(line*23.)*smoothstep(.2,.8,-r.y);
  vec2 core=q-vec2(.078*cos(t),-.137+.056*sin(t));
  col+=vec3(.54,.39,.18)*bell(length(core)*8.)*(.8+.2*sin(2.7*time));
  col+=vec3(.82,.88,1.)*gleam(r,vec3(-.41+.27*sin(t),.72,.27),240.);
  col=mix(col,vec3(1.,.83,.73),.81*rim);
  col+=vec3(.33,.13,.21)*bell((f-.11)*25.);
  gl_FragColor=vec4(col,.81+.16*rim+.03*bloom);
}`;function gx(n){let e=new je(n.geometry,new Ft({colorWrite:!1}));e.renderOrder=-5,n.add(e);let t={value:0};return n.material=new In({uniforms:{time:t},vertexShader:$S,fragmentShader:jS,transparent:!0,depthWrite:!1}),t}var{min:QS,max:ew,PI:yx,sin:Vh}=Math;function xx(n){let e=new At,t=new At;for(let i of n.slices){let s=i.clone();s.position.x=-.29,s.position.z=-.69,s.position.y=i.userData.baseY,s.scale.setScalar(1),s.rotation.set(0,0,0),s.visible=!0,s.traverse(r=>{r.morphTargetInfluences&&(r.morphTargetInfluences[0]=1);let o=r.userData.ripe;o&&(r.position.y=o.y,r.rotation.z=o.z,r.scale.fromArray(o.scale),r.visible=!0),r.name==="GlazePiece"&&(r.visible=!0,r.morphTargetInfluences[1]=0)}),t.add(s)}return t.rotation.y=.78,e.add(t),e}function _x(n,e){if(!n.focus){let t=n.focus=new At,i=n.node.Plate.clone();n.giftPlate=i,i.position.y=0,i.scale.set(.68,1,.68);let s=xx(n),r=new At;r.position.y=-1.03,r.add(i,s),t.add(r),n.root.add(t),t.visible=!1}for(let t of e){if(t.dish)continue;let i=t.dish=new At,s=n.node.Plate.clone();s.position.y=0,s.scale.set(.306,.33,.306),i.add(s),i.position.set(0,.744,.696),i.rotation.x=.197,i.visible=!1,t.node.Bear.add(i);let r=t.bite=xx(n);r.visible=!1,i.add(r)}}var No=new G,zh=new G;function vx(n,e,t){for(let i of e){if(!i.dish||!i.bite)continue;let s=i.bite,r=i.name==="cocoa",o=us(t.shareTime??0,!r),a=W((t.cutTime-(r?2.59:2.25))/.88);if(s.visible=a>0&&o.plate>0&&["cutting","served"].includes(t.phase),!s.visible)continue;zh.set(0,-.001,0),s.scale.setScalar(.245*(.23+.77*a)*(1-.28*o.bitten));let c=s.getObjectByName("Berry0");c&&(c.visible=o.bitten<.45),s.rotation.set(0,(r?-1:1)*(1-a)*2.65,0),a<1&&(No.set(0,0,0),n.root.localToWorld(No),No.y+=Vh(a*yx)*QS(n.width*.39,145),No.z+=n.width*.38,i.dish.worldToLocal(No),zh.lerpVectors(No,zh,a)),s.position.copy(zh)}t.phase==="served"&&t.shareTime>0&&t.cast?.mochi?.action==="taste"&&t.cast.cocoa?.action==="taste"&&Yg(e.find(i=>i.name==="mochi"),e.find(i=>i.name==="cocoa"),t.shareTime)}function bx(n,e,t){if(!n.focus)return;let i=W((e-Qn)/.83),s=W((e-Qn)/.72);if(n.model.scale.setScalar(ew(1e-4,1-s)),n.model.position.y=-1.19*(1-s)-.43*s,n.model.visible=s<.997,n.focus.visible=e>=Qn,!n.focus.visible)return;let{tuck:r,float:o}=Zf(t),a=.125,c=.47+.29*Math.cos(a)+.69*Vh(a),l=1.105+.69*Math.cos(a)-.29*Vh(a);n.focus.position.set(c*(1-i),.23*Vh(i*yx)-.075*(1-i)+.85*i+o+.7*r,l*(1-i)+1.75*i),n.focus.rotation.y=(1-i)*(a-.78)+.024*i+o*1.37,n.focus.rotation.x=-.082*i,n.focus.scale.setScalar(1+.36*i-.33*r);let h=W((e-Qn)/.52);n.giftPlate.position.y=-.39*(1-h),n.giftPlate.scale.set(.68*h,.94+.06*h,.68*h),n.giftPlate.visible=h>.005}var{PI:tw,sin:JE,min:nw,max:Mx,abs:$E}=Math,Sx=n=>1-(1-nw(1,Mx(0,n)))**3;function iw(n){let t=new Uint8Array(36864);for(let r=0;r<9216;r++){let o=Math.hypot(r%96-47.5,Math.floor(r/96)-47.5)/47.5;t.set([255,255,255,255*Sx((1-o)/.31)],r*4)}let i=new Ys(t,96,96);i.magFilter=i.minFilter=jt,i.needsUpdate=!0;let s=new Li(1,1);return[0,1,2].map(()=>{let r=new je(s,new Ft({map:i,color:5710356,transparent:!0,depthWrite:!1}));return r.rotation.x=-tw/2,n.add(r),r})}function sw(n){let{model:e,node:t}=n,i=new Pi(new wa(1,0),new en({roughness:.95}),30);i.frustumCulled=!1;let s=[13005105,16763761,16770729,14915920].map(c=>new Ue(c));for(let c=0;c<30;c++)i.setColorAt(c,s[c%4]);e.add(i);let r=Ha.map(([c,l])=>{let h=new Pn(16753476,0,1,2);return h.position.set(c,2.565,l+.04),e.add(h),h}),o=Array.from({length:8},(c,l)=>{let h=t["Berry"+l];return h.userData.ripe={y:h.position.y,z:h.rotation.z,scale:h.scale.toArray()},h}),a=iw(e);return e.traverse(c=>{if(!c.isMesh)return;let l=c.material;!l.bumpMap&&l.map&&["Butter sponge","Toasted sponge","Wild strawberries"].includes(l.name)&&(l.bumpMap=l.map,l.bumpScale=l.name==="Wild strawberries"?.56:1.15,l.needsUpdate=!0),l.name==="Strawberry coulis"&&(l.envMapIntensity=1.18)}),{grain:i,fruit:o,lights:r,shadows:a,toss:new yt,tools:e0(t,e)}}function rw(n,e){n.traverse(t=>{t.morphTargetInfluences&&(t.morphTargetInfluences[0]=e)})}function wx(n,e){let{age:t,phase:i}=e,{grain:s,fruit:r,lights:o,shadows:a,toss:c}=n.bakery??=sw(n),l=i==="cutting"||i==="dragging"?e.cutTime:i==="served"?3.65:0,{slide:h,lift:u,gap:f}=Yf(l),d=bh(t),g=e.reduced?0:i==="blowing"?W((e.blowTime-1.04)/.45):["ready","dragging","cutting"].includes(i)?1-W((l-1.42)/.79):0;n.root.rotation.x=So+h*.058+g*.083,n.root.rotation.y=d.tilt-g*(.485-.158*W((l-.64)/.36));let x=n.node;t0(n,e,l),x.Plate.position.y=d.plate,x.Plate.visible=t>0;for(let y=0;y<3;y++){let v=d.layers[y],_=a[y];_.visible=v.u>0&&(y===0||v.height>.001)&&h===0,_.position.y=v.y-v.height+.003,_.scale.setScalar((y===0?2.93:2.58)+v.height*.24),_.material.opacity=(y===0?.48:.28)*v.u/(1+v.height*2);for(let b of["","Slice"]){let M=x[b+"Layer"+(y+1)];if(M.visible=v.u>0,M.position.y=v.y,M.rotation.z=v.lean,M.scale.set(v.sx,v.sy,v.sx),y===2)continue;let A=x[b+"Cream"+(y+1)];A.visible=v.spread>.01,A.position.y=v.fillingY;let C=Mx(.001,v.spread*v.bulge);A.scale.set(C,v.compression,C),rw(A,v.squeeze)}}for(let y of[x.Glaze,x.GlazePiece])y.visible=d.coat>0,y.morphTargetInfluences[0]=d.pour,y.morphTargetInfluences[1]=d.coat-d.pour;r.forEach((y,v)=>{let _=Mh(t,v),b=y.userData.ripe;y.visible=_.drop>0,y.position.y=b.y+_.lift,y.rotation.z=b.z+_.wobble;let M=1+_.squash*.5;y.scale.set(b.scale[0]*M,b.scale[1]*(1-_.squash),b.scale[2]*M)});let m=0;e.reduced||wh(t,e.limited,(y,v,_,b,M,A)=>{c.position.set(y,v,_),c.rotation.set(M+A*12,17*A-M,M*.5),c.scale.set(b*1.32,b*.78,b),c.updateMatrix(),s.setMatrixAt(m++,c.matrix)}),s.visible=m>0,s.count=m,m&&(s.instanceMatrix.needsUpdate=!0);for(let y of n.slices)l>=Qn&&(y.visible=!1),y.position.x=.47*h+f,y.position.z=1.105*h,y.position.y+=u,y.rotation.y=h*.125;let p=n.width/4.1;for(let y=0;y<4;y++){let v=x["Candle"+(y+1)],_=Sh(t,y),b=i==="lit"||i==="assembling"?0:i==="blowing"?Sx((e.blowTime-.62)/.71):1;v.visible=_.u>0&&b<1,v.position.y=1.68+_.lift+b*1.67,v.scale.setScalar(1-b),o[y].distance=p*3.85;let M=e.air;o[y].position.x=Ha[y][0]+(i==="lit"&&M?M.level*M.dir*.078:0),o[y].intensity=.28*qf(e,y)*p*p,o[y].visible=e.chapter==="cake"&&["assembling","lit","blowing"].includes(i)}bx(n,l,e)}function Tx(n,e,t,i,s,r){let{shade:o,warmth:a}=vh(r);e.intensity=1.55-1.04*o,t.intensity=1.54-.62*o,i.intensity=1.27-.85*o,n.environmentIntensity=.58-.32*o;for(let c of s){let l=r.chapter==="cake"&&["assembling","lit","blowing"].includes(r.phase);!c.reflector&&l&&(c.reflector=new Pn(16752197,0,1,2),n.add(c.reflector));let h=c.reflector;if(!h||(h.visible=l&&c.root.visible,!h.visible))continue;let u=c.width/c.size,f=c.name==="mochi"?1:-1;h.position.copy(c.root.position),h.position.x+=f*.76*u,h.position.y+=.45*u,h.position.z+=1.32*u,h.distance=2.65*u,h.intensity=a*1.32*u*u}}var{PI:xr,sin:Ot,cos:vi,pow:ow,max:aw,min:e3}=Math;function Ax(n,e=!1){let t=e?7:11,i=e?6:10,s=[],r=[],o=[];for(let m=-1;m<=3;m++){let p=m<0?6:10-m;for(let y=0;y<p;y++){let v=2*xr*y/p+.772*m+.043*Ot(y*23)+n*1.1,_=m<0,b=(.82-.131*m)*(1+.054*Ot(y*8+m)),M=s.length;for(let A=0;A<=t;A++){let C=A/t,S=_?.21*Ot(xr*C):(.39+.04*m)*ow(Ot(xr*C*.87),.8)*(.55+.85*C);for(let w=0;w<=i;w++){let I=2*w/i-1,L=I*I,D=C+(_?0:C**4*(.074*Ot(xr*L)-.13*L**3)),B=S*I+.072*C*C,z=.026*vi(I*25)*C,P=n===1?.022:n===2?.868:.935,V=.28+.4*D+.093*L+.082*C**7+z-.021*m+.038*vi(2*v+C),U=new Ue().setHSL(_?.381+.052*C:P+.048*C,_?.32:.92,_?.22+.212*C-.08*I:V,It),X=s.length;A&&w&&r.push(X-i-2,X-i-1,X,X-i-2,X,X-1),s.push({f:D,r:B,rise:.118*Ot(xr*D)+L*S*.33+.025*C*Ot(8*I+v),col:U,transmission:_?.035:(.13+.62*D**3+.25*L)*(.74+.26*Ot(I*16))})}}o.push({a:v,first:M,last:s.length,length:b,row:m})}}let a=s.length;for(let m=0;m<56;m++){let p=2.39996*m,y=.023*Math.sqrt(m),v=y*vi(p),_=y*Ot(p),b=.44-y*.43,M=s.length;s.push({x:v,y:_,z:b,col:new Ue(16776930)});for(let A=0;A<6;A++){let C=A*xr/3;s.push({x:v+.031*vi(C),y:_+.031*Ot(C),z:b-.038,col:new Ue(m%3?16755228:15231517)}),r.push(M,M+A+1,M+1+(A+1)%6)}}let c=new Kt,l=()=>new Dt(new Float32Array(s.length*3),3).setUsage(yf),h=l(),u=l();c.setIndex(r),c.setAttribute("position",h),c.setAttribute("color",u);let f=new je(c,new Ft({vertexColors:!0,side:Mn,toneMapped:!1}));f.frustumCulled=!1;let d=-10,g=-1,x=-1;return f.grow=({open:m=1,scatter:p=0,time:y=0,sun:v=0}={})=>{if(g===m&&x===p&&Math.abs(y-d)<(e?.11:.055))return;d=y,g=m,x=p;for(let{a:b,first:M,last:A,length:C,row:S}of o){let w=S<0,I=W((m-S*.125-.04*(1+Ot(8*b)))/.54),L=W((p-.043*(S+1)-.06*(1+Ot(3*b)))/.69),D=.14+S*.023+(w?1.76:1.64-.256*S)*I+.032*Ot(b*3+y),B=b+.09*I+L*(1.1+Ot(5*b)),z=vi(B),P=Ot(B),V=Ot(D),U=vi(D),X=C*(1-.97*L)*(w?.46+.54*I:1),Z=L*(2.55+.89*vi(5*b))*vi(b+L),fe=L*(1.59*Ot(b+L)+.55),me=(.42+.28*Ot(y*.84+b)+.76*aw(0,vi(b-2.25+v)))*(.56+.44*I);for(let we=M;we<A;we++){let{f:De,r:Xe,rise:$,col:ne,transmission:ae}=s[we],Ce=X*(De*V+.138*Ot(xr*De))+.047,ue=X*Xe*(.55+.45*I);h.setXYZ(we,Z+z*Ce-P*ue,fe+P*Ce+z*ue,X*(De*U+$)+S*.057);let Ne=me*ae;u.setXYZ(we,ne.r+Ne,ne.g+Ne*.62,ne.b+Ne*.33)}}let _=W((m-.55)/.38)*(1-W(p*2));for(let b=a;b<s.length;b++){let{x:M,y:A,z:C,col:S}=s[b];h.setXYZ(b,M*_,A*_,C*_),u.setXYZ(b,S.r,S.g,S.b)}h.needsUpdate=u.needsUpdate=!0,f.rotation.set(-.68+.52*m+.07*Ot(y*.78),.21*vi(n+y*.41),.13*Ot(y*.64)),f.scale.setScalar((.68+.32*m)*(1-W((p-.77)/.23)))},f.grow({open:0}),f}var Rx=["balloon","lilac","honey","mint"],Ex=[1.04,.91,1.07,.87],Sd=new G;function Cx(n){let e=n.mixer=new Da(n.model);for(let i of n.model.animations){let s=e.clipAction(i).play();s.paused=!0,n[i.name]=s}let t=n.node;n.samples=[t.Flight.quaternion,t.Trail.quaternion,t.Tip.quaternion,t.Inflated.scale,t.Tie.position].map(i=>({value:i,sample:i.clone()})),n.skin=[n.node.Shell,n.node.Stardust].map(i=>{i.geometry=i.geometry.clone();let s=i.geometry.attributes.position;return{part:i,pos:s,rest:s.array.slice()}}),n.shreds=Array.from({length:10},(i,s)=>n.node["Shred"+s])}function Ix(n,e){let t=n.index,i=n.el.parentNode;if(e.sky){let f=e.sky,d=f.bodies[t];if(!d?.active||d.age>=xi+.79||f.reduced&&d.split){n.root.visible=!1;return}let g=f.reduced?0:Math.max(0,f.time-$a[t]),x=Math.max(0,d.age-xi+.131);n.Rise.time=Math.min(g*Ex[t],2.779),n.Float.time=g%n.Float.getClip().duration,n.Pop.time=Math.min(.909,x);for(let{value:b,sample:M}of n.samples)b.copy(M);n.mixer.update(0);for(let{value:b,sample:M}of n.samples)M.copy(b);let{Flight:m,Drift:p,Inflated:y,Trail:v,Tip:_}=n.node;m.position.set(0,0,0),m.scale.setScalar(1),p.position.set(0,0,.12*Math.cos(g+t)),m.rotation.z+=d.swing*.22,v.rotation.z+=d.swing,_.rotation.z+=d.tail-d.swing,v.scale.y=d.stretch,y.visible=!d.split,y.scale.x*=1+d.squeeze*.46,y.scale.y*=1-d.squeeze,y.scale.z*=1+d.squeeze*.5,n.node.Tie.position.y+=.97*d.squeeze;for(let b of n.shreds)b.visible=d.split&&x<.79;if(!d.split&&(d.dent>.001||n.pressed)){n.pressed=d.dent>.001;for(let{part:b,pos:M,rest:A}of n.skin){for(let C=0;C<A.length;C+=3){let S=A[C],w=A[C+1],I=A[C+2],L=Math.max(0,S*d.nx/.91-w*d.ny/1.07),D=n.pressed?1-d.dent*L**5:1;M.setXYZ(C/3,S*D,w*D,I*D)}M.needsUpdate=!0,!e.limited&&b===n.node.Shell&&b.geometry.computeVertexNormals()}}return}let s=e.flightStart===null?-1:e.elapsed-e.flightStart-$a[t],r=e.popAt[t],o=r==null?0:e.elapsed-r;if(s<0&&!e.reduced||e.flightStart===null||o>=.91){n.root.visible=!1;return}let a=Math.max(0,s-o);n.Rise.time=e.reduced?2.77:Math.min(a*Ex[t],n.Rise.getClip().duration-1e-5),n.Float.time=e.reduced?0:a%n.Float.getClip().duration,n.Pop.time=Math.min(.909,Math.max(0,o)),n.mixer.update(0),n.node.Inflated.visible=o<.135;for(let f of n.shreds)f.visible=o>.115&&o<.79;let c=n.node.Flight,l=n.node.Drift;Sd.copy(l.position).multiply(c.scale).applyQuaternion(c.quaternion).add(c.position);let h=Sd.x*n.width/4.2,u=-Sd.y*n.width/4.2;i.bubble={dx:h,dy:u},i.style.setProperty("--hit","translate("+h.toFixed(2)+"px,"+u.toFixed(2)+"px) scale("+c.scale.x.toFixed(3)+")")}function wd(n,e){if(e===gf)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),n;if(e===po||e===ka){let t=n.getIndex();if(t===null){let o=[],a=n.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);n.setIndex(o),t=n.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),n}let i=t.count-2,s=[];if(e===po)for(let o=1;o<=i;o++)s.push(t.getX(0)),s.push(t.getX(o)),s.push(t.getX(o+1));else for(let o=0;o<i;o++)o%2===0?(s.push(t.getX(o)),s.push(t.getX(o+1)),s.push(t.getX(o+2))):(s.push(t.getX(o+2)),s.push(t.getX(o+1)),s.push(t.getX(o)));s.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=n.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),n}var Hh=class extends pi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Pd(t)}),this.register(function(t){return new Ld(t)}),this.register(function(t){return new Vd(t)}),this.register(function(t){return new Hd(t)}),this.register(function(t){return new Gd(t)}),this.register(function(t){return new Nd(t)}),this.register(function(t){return new Ud(t)}),this.register(function(t){return new Fd(t)}),this.register(function(t){return new Od(t)}),this.register(function(t){return new Id(t)}),this.register(function(t){return new Bd(t)}),this.register(function(t){return new Dd(t)}),this.register(function(t){return new zd(t)}),this.register(function(t){return new kd(t)}),this.register(function(t){return new Rd(t)}),this.register(function(t){return new Wd(t)}),this.register(function(t){return new Xd(t)})}load(e,t,i,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let l=Oi.extractUrlBase(e);o=Oi.resolveURL(l,this.path)}else o=Oi.extractUrlBase(e);this.manager.itemStart(e);let a=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new ao(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},i,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,i,s){let r,o={},a={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===Ux){try{o[nt.KHR_BINARY_GLTF]=new qd(e)}catch(u){s&&s(u);return}r=JSON.parse(o[nt.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new Qd(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],f=r.extensionsRequired||[];switch(u){case nt.KHR_MATERIALS_UNLIT:o[u]=new Cd;break;case nt.KHR_DRACO_MESH_COMPRESSION:o[u]=new Yd(r,this.dracoLoader);break;case nt.KHR_TEXTURE_TRANSFORM:o[u]=new Zd;break;case nt.KHR_MESH_QUANTIZATION:o[u]=new Kd;break;default:f.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(i,s)}parseAsync(e,t){let i=this;return new Promise(function(s,r){i.parse(e,t,s,r)})}};function cw(){let n={};return{get:function(e){return n[e]},add:function(e,t){n[e]=t},remove:function(e){delete n[e]},removeAll:function(){n={}}}}var nt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Rd=class{constructor(e){this.parser=e,this.name=nt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let i=0,s=t.length;i<s;i++){let r=t[i];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,i="light:"+e,s=t.cache.get(i);if(s)return s;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,h=new Ue(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],Qt);let u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new ls(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Pn(h),l.distance=u;break;case"spot":l=new Pa(h),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),bi(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(i,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,i=this.parser,r=i.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return i._getNodeRef(t.cache,a,c)})}},Cd=class{constructor(){this.name=nt.KHR_MATERIALS_UNLIT}getMaterialType(){return Ft}extendParams(e,t,i){let s=[];e.color=new Ue(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Qt),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(i.assignTexture(e,"map",r.baseColorTexture,It))}return Promise.all(s)}},Id=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},Pd=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:vn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(i.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(i.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(i.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Ze(a,a)}return Promise.all(r)}},Ld=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_DISPERSION}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:vn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},Dd=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:vn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(i.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(i.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},Nd=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_SHEEN}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:vn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new Ue(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=s.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],Qt)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(i.assignTexture(t,"sheenColorMap",o.sheenColorTexture,It)),o.sheenRoughnessTexture!==void 0&&r.push(i.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},Ud=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:vn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(i.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},Fd=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_VOLUME}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:vn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(i.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new Ue().setRGB(a[0],a[1],a[2],Qt),Promise.all(r)}},Od=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_IOR}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:vn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},Bd=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_SPECULAR}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:vn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(i.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new Ue().setRGB(a[0],a[1],a[2],Qt),o.specularColorTexture!==void 0&&r.push(i.assignTexture(t,"specularColorMap",o.specularColorTexture,It)),Promise.all(r)}},kd=class{constructor(e){this.parser=e,this.name=nt.EXT_MATERIALS_BUMP}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:vn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(i.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},zd=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:vn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(i.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},Vd=class{constructor(e){this.parser=e,this.name=nt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,i=t.json,s=i.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},Hd=class{constructor(e){this.parser=e,this.name=nt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,i=this.parser,s=i.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],c=i.textureLoader;if(a.uri){let l=i.options.manager.getHandler(a.uri);l!==null&&(c=l)}return i.loadTextureImage(e,o.source,c)}},Gd=class{constructor(e){this.parser=e,this.name=nt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,i=this.parser,s=i.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],c=i.textureLoader;if(a.uri){let l=i.options.manager.getHandler(a.uri);l!==null&&(c=l)}return i.loadTextureImage(e,o.source,c)}},Wd=class{constructor(e){this.name=nt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,i=t.bufferViews[e];if(i.extensions&&i.extensions[this.name]){let s=i.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let c=s.byteOffset||0,l=s.byteLength||0,h=s.count,u=s.byteStride,f=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,f,s.mode,s.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(d),h,u,f,s.mode,s.filter),d})})}else return null}},Xd=class{constructor(e){this.name=nt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,i=t.nodes[e];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;let s=t.meshes[i.mesh];for(let l of s.primitives)if(l.mode!==zn.TRIANGLES&&l.mode!==zn.TRIANGLE_STRIP&&l.mode!==zn.TRIANGLE_FAN&&l.mode!==void 0)return null;let o=i.extensions[this.name].attributes,a=[],c={};for(let l in o)a.push(this.parser.getDependency("accessor",o[l]).then(h=>(c[l]=h,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{let h=l.pop(),u=h.isGroup?h.children:[h],f=l[0].count,d=[];for(let g of u){let x=new Je,m=new G,p=new Ut,y=new G(1,1,1),v=new Pi(g.geometry,g.material,f);for(let _=0;_<f;_++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,_),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,_),c.SCALE&&y.fromBufferAttribute(c.SCALE,_),v.setMatrixAt(_,x.compose(m,p,y));for(let _ in c)if(_==="_COLOR_0"){let b=c[_];v.instanceColor=new cs(b.array,b.itemSize,b.normalized)}else _!=="TRANSLATION"&&_!=="ROTATION"&&_!=="SCALE"&&g.geometry.setAttribute(_,c[_]);yt.prototype.copy.call(v,g),this.parser.assignFinalMaterial(v),d.push(v)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}},Ux="glTF",sc=12,Px={JSON:1313821514,BIN:5130562},qd=class{constructor(e){this.name=nt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,sc),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Ux)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-sc,r=new DataView(e,sc),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let c=r.getUint32(o,!0);if(o+=4,c===Px.JSON){let l=new Uint8Array(e,sc+o,a);this.content=i.decode(l)}else if(c===Px.BIN){let l=sc+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Yd=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=nt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let i=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(let h in o){let u=$d[h]||h.toLowerCase();a[u]=o[h]}for(let h in e.attributes){let u=$d[h]||h.toLowerCase();if(o[h]!==void 0){let f=i.accessors[e.attributes[h]],d=Uo[f.componentType];l[u]=d.name,c[u]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,f){s.decodeDracoFile(h,function(d){for(let g in d.attributes){let x=d.attributes[g],m=c[g];m!==void 0&&(x.normalized=m)}u(d)},a,l,Qt,f)})})}},Zd=class{constructor(){this.name=nt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Kd=class{constructor(){this.name=nt.KHR_MESH_QUANTIZATION}},Gh=class extends Di{constructor(e,t,i,s){super(e,t,i,s)}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=i[r+o];return t}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,h=s-t,u=(i-t)/h,f=u*u,d=f*u,g=e*l,x=g-l,m=-2*d+3*f,p=d-f,y=1-m,v=p-f+u;for(let _=0;_!==a;_++){let b=o[x+_+a],M=o[x+_+c]*h,A=o[g+_+a],C=o[g+_]*h;r[_]=y*b+v*M+m*A+p*C}return r}},lw=new Ut,Jd=class extends Gh{interpolate_(e,t,i,s){let r=super.interpolate_(e,t,i,s);return lw.fromArray(r).normalize().toArray(r),r}},zn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Uo={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Lx={9728:$t,9729:jt,9984:El,9985:co,9986:er,9987:Jn},Dx={33071:oi,33648:Zr,10497:as},Td={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},$d={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},vs={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},hw={CUBICSPLINE:void 0,LINEAR:Gs,STEP:Hs},Ad={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function uw(n){return n.DefaultMaterial===void 0&&(n.DefaultMaterial=new en({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Kn})),n.DefaultMaterial}function yr(n,e,t){for(let i in t.extensions)n[i]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[i]=t.extensions[i])}function bi(n,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(n.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function fw(n,e,t){let i=!1,s=!1,r=!1;for(let l=0,h=e.length;l<h;l++){let u=e[l];if(u.POSITION!==void 0&&(i=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),i&&s&&r)break}if(!i&&!s&&!r)return Promise.resolve(n);let o=[],a=[],c=[];for(let l=0,h=e.length;l<h;l++){let u=e[l];if(i){let f=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):n.attributes.position;o.push(f)}if(s){let f=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):n.attributes.normal;a.push(f)}if(r){let f=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):n.attributes.color;c.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){let h=l[0],u=l[1],f=l[2];return i&&(n.morphAttributes.position=h),s&&(n.morphAttributes.normal=u),r&&(n.morphAttributes.color=f),n.morphTargetsRelative=!0,n})}function dw(n,e){if(n.updateMorphTargets(),e.weights!==void 0)for(let t=0,i=e.weights.length;t<i;t++)n.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(n.morphTargetInfluences.length===t.length){n.morphTargetDictionary={};for(let i=0,s=t.length;i<s;i++)n.morphTargetDictionary[t[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function pw(n){let e,t=n.extensions&&n.extensions[nt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Ed(t.attributes):e=n.indices+":"+Ed(n.attributes)+":"+n.mode,n.targets!==void 0)for(let i=0,s=n.targets.length;i<s;i++)e+=":"+Ed(n.targets[i]);return e}function Ed(n){let e="",t=Object.keys(n).sort();for(let i=0,s=t.length;i<s;i++)e+=t[i]+":"+n[t[i]]+";";return e}function jd(n){switch(n){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function mw(n){return n.search(/\.jpe?g($|\?)/i)>0||n.search(/^data\:image\/jpeg/)===0?"image/jpeg":n.search(/\.webp($|\?)/i)>0||n.search(/^data\:image\/webp/)===0?"image/webp":n.search(/\.ktx2($|\?)/i)>0||n.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var gw=new Je,Qd=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new cw,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let i=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;i=/^((?!chrome|android).)*safari/i.test(a)===!0;let c=a.match(/Version\/(\d+)/);s=i&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||i&&s<17||r&&o<98?this.textureLoader=new Ra(this.options.manager):this.textureLoader=new La(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new ao(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let i=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:i,userData:{}};return yr(r,a,s),bi(a,s),Promise.all(i._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(let c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],i=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(i[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,i){if(e.refs[t]<=1)return i;let s=i.clone(),r=(o,a)=>{let c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(let[l,h]of o.children.entries())r(h,a.children[l])};return r(i,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let i=0;i<t.length;i++){let s=e(t[i]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let i=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&i.push(r)}return i}getDependency(e,t){let i=e+":"+t,s=this.cache.get(i);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(i,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let i=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return i.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],i=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[nt.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){i.load(Oi.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(i){let s=t.byteLength||0,r=t.byteOffset||0;return i.slice(r,r+s)})}loadAccessor(e){let t=this,i=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=Td[s.type],a=Uo[s.componentType],c=s.normalized===!0,l=new a(s.count*o);return Promise.resolve(new Dt(l,o,c))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],c=Td[s.type],l=Uo[s.componentType],h=l.BYTES_PER_ELEMENT,u=h*c,f=s.byteOffset||0,d=s.bufferView!==void 0?i.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0,x,m;if(d&&d!==u){let p=Math.floor(f/d),y="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count,v=t.cache.get(y);v||(x=new l(a,p*d,s.count*d/h),v=new eo(x,d/h),t.cache.add(y,v)),m=new to(v,c,f%d/h,g)}else a===null?x=new l(s.count*c):x=new l(a,f,s.count*c),m=new Dt(x,c,g);if(s.sparse!==void 0){let p=Td.SCALAR,y=Uo[s.sparse.indices.componentType],v=s.sparse.indices.byteOffset||0,_=s.sparse.values.byteOffset||0,b=new y(o[1],v,s.sparse.count*p),M=new l(o[2],_,s.sparse.count*c);a!==null&&(m=new Dt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let A=0,C=b.length;A<C;A++){let S=b[A];if(m.setX(S,M[A*c]),c>=2&&m.setY(S,M[A*c+1]),c>=3&&m.setZ(S,M[A*c+2]),c>=4&&m.setW(S,M[A*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){let t=this.json,i=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let c=i.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,i){let s=this,r=this.json,o=r.textures[e],a=r.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,i).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let f=(r.samplers||{})[o.sampler]||{};return h.magFilter=Lx[f.magFilter]||jt,h.minFilter=Lx[f.minFilter]||Jn,h.wrapS=Dx[f.wrapS]||as,h.wrapT=Dx[f.wrapT]||as,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==$t&&h.minFilter!==jt,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let i=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let o=s.images[e],a=self.URL||self.webkitURL,c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=i.getDependency("bufferView",o.bufferView).then(function(u){l=!0;let f=new Blob([u],{type:o.mimeType});return c=a.createObjectURL(f),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(c).then(function(u){return new Promise(function(f,d){let g=f;t.isImageBitmapLoader===!0&&(g=function(x){let m=new Vt(x);m.needsUpdate=!0,f(m)}),t.load(Oi.resolveURL(u,r.path),g,void 0,d)})}).then(function(u){return l===!0&&a.revokeObjectURL(c),bi(u,o),u.userData.mimeType=o.mimeType||mw(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),u});return this.sourceCache[e]=h,h}assignTexture(e,t,i,s){let r=this;return this.getDependency("texture",i.index).then(function(o){if(!o)return null;if(i.texCoord!==void 0&&i.texCoord>0&&(o=o.clone(),o.channel=i.texCoord),r.extensions[nt.KHR_TEXTURE_TRANSFORM]){let a=i.extensions!==void 0?i.extensions[nt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let c=r.associations.get(o);o=r.extensions[nt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,i=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+i.uuid,c=this.cache.get(a);c||(c=new ro,pn.prototype.copy.call(c,i),c.color.copy(i.color),c.map=i.map,c.sizeAttenuation=!1,this.cache.add(a,c)),i=c}else if(e.isLine){let a="LineBasicMaterial:"+i.uuid,c=this.cache.get(a);c||(c=new so,pn.prototype.copy.call(c,i),c.color.copy(i.color),c.map=i.map,this.cache.add(a,c)),i=c}if(s||r||o){let a="ClonedMaterial:"+i.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=i.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(i))),i=c}e.material=i}getMaterialType(){return en}loadMaterial(e){let t=this,i=this.json,s=this.extensions,r=i.materials[e],o,a={},c=r.extensions||{},l=[];if(c[nt.KHR_MATERIALS_UNLIT]){let u=s[nt.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),l.push(u.extendParams(a,r,t))}else{let u=r.pbrMetallicRoughness||{};if(a.color=new Ue(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let f=u.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],Qt),a.opacity=f[3]}u.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",u.baseColorTexture,It)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=Mn);let h=r.alphaMode||Ad.OPAQUE;if(h===Ad.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===Ad.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Ft&&(l.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new Ze(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==Ft&&(l.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Ft){let u=r.emissiveFactor;a.emissive=new Ue().setRGB(u[0],u[1],u[2],Qt)}return r.emissiveTexture!==void 0&&o!==Ft&&l.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,It)),Promise.all(l).then(function(){let u=new o(a);return r.name&&(u.name=r.name),bi(u,r),t.associations.set(u,{materials:e}),r.extensions&&yr(s,u,r),u})}createUniqueName(e){let t=xt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,i=this.extensions,s=this.primitiveCache;function r(a){return i[nt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return Nx(c,a,t)})}let o=[];for(let a=0,c=e.length;a<c;a++){let l=e[a],h=pw(l),u=s[h];if(u)o.push(u.promise);else{let f;l.extensions&&l.extensions[nt.KHR_DRACO_MESH_COMPRESSION]?f=r(l):f=Nx(new Kt,l,t),s[h]={primitive:l,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){let t=this,i=this.json,s=this.extensions,r=i.meshes[e],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){let h=o[c].material===void 0?uw(this.cache):this.getDependency("material",o[c].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(c){let l=c.slice(0,c.length-1),h=c[c.length-1],u=[];for(let d=0,g=h.length;d<g;d++){let x=h[d],m=o[d],p,y=l[d];if(m.mode===zn.TRIANGLES||m.mode===zn.TRIANGLE_STRIP||m.mode===zn.TRIANGLE_FAN||m.mode===void 0)p=r.isSkinnedMesh===!0?new ga(x,y):new je(x,y),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===zn.TRIANGLE_STRIP?p.geometry=wd(p.geometry,ka):m.mode===zn.TRIANGLE_FAN&&(p.geometry=wd(p.geometry,po));else if(m.mode===zn.LINES)p=new ya(x,y);else if(m.mode===zn.LINE_STRIP)p=new Zs(x,y);else if(m.mode===zn.LINE_LOOP)p=new _a(x,y);else if(m.mode===zn.POINTS)p=new va(x,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&dw(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),bi(p,r),m.extensions&&yr(s,p,m),t.assignFinalMaterial(p),u.push(p)}for(let d=0,g=u.length;d<g;d++)t.associations.set(u[d],{meshes:e,primitives:d});if(u.length===1)return r.extensions&&yr(s,u[0],r),u[0];let f=new At;r.extensions&&yr(s,f,r),t.associations.set(f,{meshes:e});for(let d=0,g=u.length;d<g;d++)f.add(u[d]);return f})}loadCamera(e){let t,i=this.json.cameras[e],s=i[i.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return i.type==="perspective"?t=new Zt(bf.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):i.type==="orthographic"&&(t=new Fi(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),i.name&&(t.name=this.createUniqueName(i.name)),bi(t,i),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],i=[];for(let s=0,r=t.joints.length;s<r;s++)i.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?i.push(this.getDependency("accessor",t.inverseBindMatrices)):i.push(null),Promise.all(i).then(function(s){let r=s.pop(),o=s,a=[],c=[];for(let l=0,h=o.length;l<h;l++){let u=o[l];if(u){a.push(u);let f=new Je;r!==null&&f.fromArray(r.array,l*16),c.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new xa(a,c)})}loadAnimation(e){let t=this.json,i=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],c=[],l=[],h=[];for(let u=0,f=s.channels.length;u<f;u++){let d=s.channels[u],g=s.samplers[d.sampler],x=d.target,m=x.node,p=s.parameters!==void 0?s.parameters[g.input]:g.input,y=s.parameters!==void 0?s.parameters[g.output]:g.output;x.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",y)),l.push(g),h.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(u){let f=u[0],d=u[1],g=u[2],x=u[3],m=u[4],p=[];for(let v=0,_=f.length;v<_;v++){let b=f[v],M=d[v],A=g[v],C=x[v],S=m[v];if(b===void 0)continue;b.updateMatrix&&b.updateMatrix();let w=i._createAnimationTracks(b,M,A,C,S);if(w)for(let I=0;I<w.length;I++)p.push(w[I])}let y=new Js(r,void 0,p);return bi(y,s),y})}createNodeMesh(e){let t=this.json,i=this,s=t.nodes[e];return s.mesh===void 0?null:i.getDependency("mesh",s.mesh).then(function(r){let o=i._getNodeRef(i.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=s.weights.length;c<l;c++)a.morphTargetInfluences[c]=s.weights[c]}),o})}loadNode(e){let t=this.json,i=this,s=t.nodes[e],r=i._loadNodeShallow(e),o=[],a=s.children||[];for(let l=0,h=a.length;l<h;l++)o.push(i.getDependency("node",a[l]));let c=s.skin===void 0?Promise.resolve(null):i.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){let h=l[0],u=l[1],f=l[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,gw)});for(let d=0,g=u.length;d<g;d++)h.add(u[d]);return h})}_loadNodeShallow(e){let t=this.json,i=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let h;if(r.isBone===!0?h=new no:l.length>1?h=new At:l.length===1?h=l[0]:h=new yt,h!==l[0])for(let u=0,f=l.length;u<f;u++)h.add(l[u]);if(r.name&&(h.userData.name=r.name,h.name=o),bi(h,r),r.extensions&&yr(i,h,r),r.matrix!==void 0){let u=new Je;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!s.associations.has(h))s.associations.set(h,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let u=s.associations.get(h);s.associations.set(h,{...u})}return s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,i=this.json.scenes[e],s=this,r=new At;i.name&&(r.name=s.createUniqueName(i.name)),bi(r,i),i.extensions&&yr(t,r,i);let o=i.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(s.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let h=0,u=c.length;h<u;h++)r.add(c[h]);let l=h=>{let u=new Map;for(let[f,d]of s.associations)(f instanceof pn||f instanceof Vt)&&u.set(f,d);return h.traverse(f=>{let d=s.associations.get(f);d!=null&&u.set(f,d)}),u};return s.associations=l(r),r})}_createAnimationTracks(e,t,i,s,r){let o=[],a=e.name?e.name:e.uuid,c=[];vs[r.path]===vs.weights?e.traverse(function(f){f.morphTargetInfluences&&c.push(f.name?f.name:f.uuid)}):c.push(a);let l;switch(vs[r.path]){case vs.weights:l=ui;break;case vs.rotation:l=fi;break;case vs.translation:case vs.scale:l=di;break;default:switch(i.itemSize){case 1:l=ui;break;case 2:case 3:default:l=di;break}break}let h=s.interpolation!==void 0?hw[s.interpolation]:Gs,u=this._getArrayFromAccessor(i);for(let f=0,d=c.length;f<d;f++){let g=new l(c[f]+"."+vs[r.path],t.array,u,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let i=jd(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*i;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(i){let s=this instanceof fi?Jd:Gh;return new s(this.times,this.values,this.getValueSize()/3,i)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function xw(n,e,t){let i=e.attributes,s=new Cn;if(i.POSITION!==void 0){let a=t.json.accessors[i.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(s.set(new G(c[0],c[1],c[2]),new G(l[0],l[1],l[2])),a.normalized){let h=jd(Uo[a.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new G,c=new G;for(let l=0,h=r.length;l<h;l++){let u=r[l];if(u.POSITION!==void 0){let f=t.json.accessors[u.POSITION],d=f.min,g=f.max;if(d!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(d[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(d[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(d[2]),Math.abs(g[2]))),f.normalized){let x=jd(Uo[f.componentType]);c.multiplyScalar(x)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}n.boundingBox=s;let o=new _n;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,n.boundingSphere=o}function Nx(n,e,t){let i=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(c){n.setAttribute(a,c)})}for(let o in i){let a=$d[o]||o.toLowerCase();a in n.attributes||s.push(r(i[o],a))}if(e.indices!==void 0&&!n.index){let o=t.getDependency("accessor",e.indices).then(function(a){n.setIndex(a)});s.push(o)}return st.workingColorSpace!==Qt&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${st.workingColorSpace}" not supported.`),bi(n,e),xw(n,e,t),Promise.all(s).then(function(){return e.targets!==void 0?fw(n,e.targets,t):n})}var Wh=class extends qs{constructor(){super();let e=new hi;e.deleteAttribute("uv");let t=new en({side:tn}),i=new en,s=new Pn(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new je(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new Pi(e,i,6),a=new yt;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let c=new je(e,Fo(50));c.position.set(-16.116,14.37,8.208),c.scale.set(.1,2.428,2.739),this.add(c);let l=new je(e,Fo(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(.1,2.425,2.751),this.add(l);let h=new je(e,Fo(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let u=new je(e,Fo(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let f=new je(e,Fo(20));f.position.set(3.235,11.486,-12.541),f.scale.set(2.5,2,.1),this.add(f);let d=new je(e,Fo(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Fo(n){return new Ta({color:0,emissive:16777215,emissiveIntensity:n})}var{PI:qh,sin:zt,cos:Xh,max:Yh,min:Fx}=Math,Zh=n=>Yh(0,Fx(1,n)),yw={desk:[4.4,.72],flower:[2,0],camera:[3.8,0],butterfly:[2.42,0],posy:[2.42,0],cake:[4.1,1.19],lock:[3.22,.41],heart:[2.4,-.046],star:[2.1,0],balloon:[4.2,-.758],mochi:[2.42,1],cocoa:[2.42,1],envelope:[2.42,0]};function _w(n){let e=new en({color:16775399,roughness:.73}),t=new en({color:n.name==="mochi"?16471936:15968813,roughness:.38}),i=new At,s=n.name==="mochi"?1:-1,r=new je(new oo(.34,.31,.245,28),e);i.add(r);let o=new je(new oo(.329,.324,.057,28),t);o.position.y=-.04,i.add(o);let a=new Ks(1,13,9);function c(l,h,u,f,d,g,x){let m=new je(a,e);m.scale.set(d,g,x),m.position.set(h,u,f),l.add(m)}for(let l=-1;l<=1;l++)c(i,l*.235,.194+.078*(1-Math.abs(l)),0,.229,.2,.315);i.position.set(-s*.065,.932,.044),i.rotation.z=s*.105,n.node.Head.add(i),n.hat=i,n.icing=new At,c(n.icing,-.037,.401,.618,.079,.057,.055),c(n.icing,-.077,.37,.603,.038,.06,.051),c(n.icing,-.11,.319,.577,.022,.02,.016),n.node.Head.add(n.icing)}function vw(n,e,t){let{name:i,root:s,node:r}=n;if(i==="lock"){let o=e.lockCue||Qf(5,e.opening),a=1-o.reach,c=.115*zt(t*2.8)+.062*Xh(t*1.4)+.19*o.lift*zt(t*15);r.WingL.rotation.z=-c,r.WingR.rotation.z=c,r.WingL.rotation.y=.12+.08*zt(t*3),r.WingR.rotation.y=-r.WingL.rotation.y,r.Shackle.position.y=.55+.39*o.lift,r.Shackle.rotation.y=o.hinge*1.52;for(let l of[-1,1]){let h=l>0?r.East:r.West;h.position.set(l*2.03*o.split,.119*zt(o.split*qh),0),h.rotation.set(0,-l*o.split*.94,l*o.split*.172)}if(s.rotation.set((.044+.115*e.py)*a,(-.092+.092*zt(t*.8)+e.px*.255)*a,(-.04+.026*zt(t))*a),s.scale.multiplyScalar(Yh(1e-4,o.arrive)*(1+.087*zt(o.lift*qh)+1.4*o.split)),r.Locket.visible=e.opening<3.18,n.gloss){n.gloss.position.set(e.px*1.16,e.py*-1.12+.34,1.3);let l=s.scale.x;n.gloss.distance=3*l,n.gloss.intensity=(.44+o.lift*1.25)*l**1.55}if(e.key&&n.goldKey){let l=e.key;n.goldKey.visible=l.opacity>.005&&o.walk>0,n.goldKey.position.set(l.x-innerWidth/2,innerHeight/2-l.y,l.depth),n.goldKey.rotation.set(l.twist,l.pitch,-l.angle,"ZYX"),n.goldKey.scale.setScalar(l.length*l.opacity)}else r.Key.visible=!1}else if(i==="flower")n.el.dataset.promise?(n.model.grow({open:e.promiseOpen??0,time:t}),s.rotation.set(.19,.13*zt(t*.9),-.11),s.position.z=170):n.model.grow(e.blooms?.[n.el.dataset.flower]);else if(i==="desk"){let o=t-(e.featherAt??-3),a=e.reduced?0:.055*zt(t*1.23)+.18*zt(o*12)*Math.exp(-Yh(0,o)*4);r.Quill.rotation.z=a,s.rotation.x=Math.atan(.3),s.position.z=-n.width*.42;let c=n.width/4.4;n.lamp.distance=2.96*c,n.lamp.intensity=(.61+.047*zt(t*10)+.033*zt(t*17))*c*c}else if(i==="butterfly"){let{bank:o=-.47,flap:a=.46,lag:c=.04,lift:l=0}=e.wings?.[n.el.dataset.fly]||{};s.rotation.set(-.16-l*.39,.15*Xh(o*3),-o),s.position.z=120+l*48,s.scale.multiplyScalar(1+.19*l),r.Left.rotation.y=a,r.Right.rotation.y=-a,r.LowerLeft.rotation.y=r.LowerRight.rotation.y=-c}else if(i==="posy")s.rotation.set(.04,.1*Xh(t),.35*zt(t*.65+n.index));else if(i==="camera"){let{rest:o=1,press:a=0,move:c=0,wheel:l=0,focus:h=0,aperture:u=.59,flash:f=0}=e.camera||{};s.rotation.set(.015+.08*o,.18*zt(t*.79)*o,-.03*o),r.Release.position.z=.746-.055*a,r.Bellows.position.z=.315*c,r.Bellows.scale.set(1+.087*c,1+.087*c,1),r.FocusWheel.rotation.z=.13*zt(t*.81)*o+l;for(let d=0;d<8;d++)r["Leaf"+d].rotation.z=d*qh/4-u;n.meter||(n.meter=r.LED.material=r.LED.material.clone(),n.bulb=r.Strobe.material=r.Strobe.material.clone(),n.meter.emissive.set(1572820),n.bulb.emissive.set(16771780)),n.meter.emissiveIntensity=h*2,n.bulb.emissiveIntensity=f*3}else if(i==="mochi"||i==="cocoa")z0(n,e,t);else if(i==="cake")wx(n,e,t);else if(i==="heart"&&n.el.classList.contains("crystal")){n.ruby&&(n.ruby.value=t);let o=Zh((t-(e.heartAt??-2)+.34)/1.18),a=o*o*(3-2*o);s.rotation.set(.08*a,.39*a*zt(t*.61),.05*a*zt(t)),s.scale.multiplyScalar(1+.072*a*Yh(0,zt(4*t))**4)}else if(i==="balloon")Ix(n,e);else if(i==="envelope"){let o=e.letterPose;r.Flap.rotation.x=0,o?(s.position.set(o.x-window.innerWidth*.5,window.innerHeight*.5-o.y,0),s.scale.setScalar(o.size/n.size),s.rotation.set(o.xAngle,o.yAngle,-o.zAngle)):s.rotation.set(.12,-.15*zt(t*1.8),-.09)}else s.rotation.set(.12,.4*zt(t*.87+n.index),n.tilt+.046*Xh(t+n.index))}function Ox(n){let e=document.querySelector("#scene"),t,i=new qs,s=new Fi(-1,1,1,-1,1,6500);s.position.z=3050;try{t=new ph({canvas:e,antialias:!n.limited,alpha:!0,powerPreference:"low-power"})}catch{return e.hidden=!0,null}let r=new yo(t),o=new Wh;i.environment=r.fromScene(o,.015).texture,r.dispose(),o.dispose(),i.environmentIntensity=.58;let a=new ls(16773608,1.55),c=new ls(16770508,1.54);a.position.set(-4,6,5),c.position.set(4,2,-4);let l=new Ca(16775927,16767963,1.27);i.add(a,c,l);let h,u,f,d;function g(){h=innerWidth,u=innerHeight,f=T0(h,u,devicePixelRatio,n.limited),d=A0(f),Object.assign(s,{left:-h/2,right:h/2,top:u/2,bottom:-u/2}),s.updateProjectionMatrix(),t.setPixelRatio(f),t.setSize(h,u,!1)}g();let x=new Hh,m=new Map,p=[],y=P=>(m.has(P)||m.set(P,x.loadAsync(nn("models/"+P+".glb")).then(V=>(V.scene.animations=V.animations,V.scene))),m.get(P)),v=J0(i,n),_=new G,b,M,A,C=[];function S(){if(!M||!A||M.mini)return;let P=M.mini=A.clone();P.visible=!1,M.node.Bear.add(P)}let w=!0;e.addEventListener("webglcontextlost",P=>{P.preventDefault(),w=!1,document.querySelectorAll(".printed").forEach(V=>V.classList.remove("printed")),p.forEach(V=>V.el.classList.remove("live")),e.hidden=!0}),e.addEventListener("webglcontextrestored",()=>{w=!0,e.hidden=!1,p.forEach(P=>P.el.classList.add("live"))});async function I(P,V){let U=P.dataset.art;U==="balloon"&&(V=[...document.querySelectorAll(".ball span")].indexOf(P));let X=U==="flower"?null:await y(U==="balloon"?Rx[V]:U),Z=U==="flower"?Ax(P.dataset.promise?3:+P.dataset.flower,n.limited):X.clone(),fe=new At,me={},[we,De]=yw[U],Xe=parseFloat(getComputedStyle(P).getPropertyValue("--tilt")||0)*qh/180;Z.position.y=-De,fe.add(Z),fe.visible=!1;let $={name:U,el:P,model:Z,root:fe,node:me,size:we,index:V,tilt:Xe,slices:[]};Z.traverse(ne=>{if(ne.name&&(me[ne.name]=ne),ne.name.startsWith("Slice")&&ne.parent===Z&&(ne.userData.baseY=ne.position.y,$.slices.push(ne)),ne.isMesh){if(U==="butterfly"&&P.dataset.fly==="1"&&ne.geometry.attributes.color){let ae=ne.geometry=ne.geometry.clone(),Ce=ae.attributes.color;for(let ue=0;ue<Ce.count;ue++){let Ne=Ce.getX(ue),Ye=Ce.getZ(ue);Ye>Ne*1.6&&Ce.setXYZ(ue,Fx(1,Ye*1.32),Ce.getY(ue)*.87,Ne+.018)}}ne.material?.metalness>.6&&(ne.material.envMapIntensity=1.86),U==="lock"&&["Enamel","Lacquer"].includes(ne.material.name)&&(ne.material.envMapIntensity=.94)}}),U==="heart"&&P.classList.contains("crystal")&&($.ruby=gx(Z.getObjectByProperty("isMesh",!0))),U==="lock"&&($.goldKey=me.Key,$.goldKey.visible=!1,i.add($.goldKey),$.gloss=new Pn(16772297,.52,3,1.55),Z.add($.gloss)),U==="desk"&&($.lamp=new Pn(16752960,0,1,2),$.lamp.position.set(-1.45,1.56,.06),Z.add($.lamp)),U==="balloon"&&Cx($),(U==="mochi"||U==="cocoa")&&_w($),i.add(fe),p.push($),$.activate=!0,U==="cocoa"&&(M=$),U==="camera"&&(A=X),S(),U==="cake"&&(b=$),(U==="cocoa"||U==="mochi")&&C.push($),b&&_x(b,C)}let L=new WeakSet,D=new WeakSet,B=new IntersectionObserver(P=>{for(let{target:V,isIntersecting:U}of P){if(!U){L.delete(V);continue}L.add(V),!D.has(V)&&(D.add(V),I(V,p.length).catch(X=>console.warn("Using rendered artwork",V.dataset.art,X)))}},{rootMargin:n.limited?"15% 0px":"38% 0px"});document.querySelectorAll("[data-art]").forEach(P=>B.observe(P));let z=0;return(P,V)=>{if(!w)return;(h!==innerWidth||u!==innerHeight)&&g();let U=z&&!n.reduced?d(V-z,n.frameInterval||16):f;U!==f&&(f=U,t.setPixelRatio(f),document.body.classList.toggle("economy",n.limited||f<=1)),z=V;for(let X of p){let{el:Z,root:fe}=X;if(X.goldKey&&(X.goldKey.visible=!1),!L.has(Z)&&!(X.name==="envelope"&&n.letterPose)||n.charmScale<.012&&Z.classList.contains("trinket")||X.name==="heart"&&Z.classList.contains("crystal")&&!n.albumUnlocked){fe.visible=!1;continue}let me=Z.getBoundingClientRect();if(fe.visible=me.width>0&&me.top<u+45&&me.bottom>-45&&!Z.parentElement.classList.contains("burst"),X.name==="envelope"&&(fe.visible=!1),n.overPool&&(fe.visible=X.name==="envelope"&&!!n.letterPose&&!n.keepWish),!!fe.visible){if(X.activate&&(Z.classList.add("live"),X.activate=!1),X.width=me.width,fe.position.set(me.left+me.width/2-h/2,u/2-me.top-me.height/2,0),fe.scale.setScalar(me.width/X.size),vw(X,n,P),n.chapter==="balloons"&&n.cast?.[X.name]?.action==="catch"){let we=X.name==="mochi"?1:-1;(we===1?X.node.ArmR:X.node.ArmL).localToWorld(_.set(we*.147,-.274,.168)),n.cast[X.name].paw={x:_.x+h/2,y:u/2-_.y}}Z.classList.contains("trinket")&&fe.scale.multiplyScalar(n.charmScale??1)}}Tx(i,a,c,l,C,n),b?.focus&&n.chapter==="cake"&&vx(b,C,n),v(h,u,p.some(X=>X.name==="heart"&&X.el.classList.contains("crystal")&&X.root.visible)),t.render(i,s)}}function rc(n){return new Promise((e,t)=>{let i=new Image;i.onload=()=>e(i),i.onerror=t,i.src=nn(n)})}async function ep(n,e,t,i){if(!i.dataset.working){i.dataset.working="true",i.textContent="Making your card\u2026";try{let[s,r,o,a,c]=await Promise.all([rc("mobile.webp"),rc(n),rc("stills/mochi.webp"),rc("stills/cocoa.webp"),rc("stills/heart.webp"),document.fonts.load("700 178px Corinthia"),document.fonts.load("44px Delius")]),l=document.createElement("canvas");l.width=1200,l.height=1660;let h=l.getContext("2d");h.drawImage(s,0,0,1200,1660),h.fillStyle="#fff8ed30",h.fillRect(0,0,1200,1660),h.strokeStyle="#fff6d8",h.lineWidth=4,h.beginPath(),h.roundRect(35,35,1130,1590,55),h.stroke(),h.fillStyle="#9b2654",h.textAlign="center",h.font="44px Delius",h.fillText("Happy Birthday",600,135),h.font="700 182px Corinthia",h.fillText("Bhargavi",600,273,975);for(let b of[337,863])h.drawImage(c,b-24,91,48,48);let u=724,f=785,d=(1200-u)/2,g=365;h.save(),h.translate(600,g+f/2),h.rotate(-.04),h.translate(-600,-g-f/2),h.shadowColor="#951c4b55",h.shadowBlur=46,h.shadowOffsetY=21,h.fillStyle="#fff9ef",h.fillRect(d-26,g-26,u+52,f+68),h.shadowColor="transparent",h.strokeStyle="#f4c282",h.lineWidth=3,h.strokeRect(d-15,g-15,u+30,f+30);let x=Math.max(u/r.naturalWidth,f/r.naturalHeight),m=u/x,p=f/x;h.drawImage(r,(r.naturalWidth-m)*.5,(r.naturalHeight-p)*.3,m,p,d,g,u,f),h.restore(),h.drawImage(o,45,960,310,310),h.drawImage(a,846,960,310,310),h.fillStyle="#682139",h.font="43px Delius";let y=[""];for(let b of e.trim().split(/\s+/)){let M=(y.at(-1)+" "+b).trim();h.measureText(M).width>930&&y.at(-1)?y.push(b):y[y.length-1]=M}y.forEach((b,M)=>h.fillText(b,600,1354+(M-(y.length-1)/2)*53,960)),h.font="700 89px Corinthia",h.fillStyle="#9b2254",h.fillText(t,600,1537,902);let v=await new Promise(b=>l.toBlob(b,"image/jpeg",.95));if(!v)throw Error();let _=document.createElement("a");_.download="Bhargavi-birthday-card.jpg",_.href=URL.createObjectURL(v),_.textContent="Download your card",i.replaceChildren(_),_.click(),setTimeout(()=>URL.revokeObjectURL(_.href),12e4)}catch{i.textContent="Couldn\u2019t make the card. Try again once your photo loads."}finally{delete i.dataset.working}}}var hc={};gy(hc,{chapter:()=>jh,context:()=>Bo,detector:()=>kx,dive:()=>rp,duck:()=>_r,fx:()=>sn,kindle:()=>cc,listen:()=>op,quietCake:()=>ac,setSound:()=>lc,wickTone:()=>sp,yearNotes:()=>ap,yearPitch:()=>zx});var $e,si,mn,tp,np=0,un=!1,Ms=!1,ip=!1,bs,Oo,oc,Kh=new Map;function Bo(){return $e||($e=new(window.AudioContext||window.webkitAudioContext),si=$e.createGain(),si.gain.value=0,si.connect($e.destination)),$e.state!=="running"&&$e.resume().catch(()=>{}),$e}function ii(n){return Kh.has(n)||Kh.set(n,fetch(nn("audio/"+n+".mp3")).then(e=>e.arrayBuffer()).then(e=>$e.decodeAudioData(e)).catch(()=>(Kh.delete(n),null))),Kh.get(n)}function Bx(){if(!$e.createBiquadFilter)return si;if(Oo)return Oo.input;let n=$e.createGain(),e=$e.createGain(),t=$e.createGain(),i=$e.createBiquadFilter();i.type="lowpass",i.Q.value=-4.5,t.gain.value=0,n.connect(e),e.connect(si),n.connect(i),i.connect(t),t.connect(si);let s=-1;return Oo={input:n,sync(r){let{depth:o,cutoff:a}=nx(r);if(o===s)return;s=o;let c=$e.currentTime;i.frequency.setTargetAtTime(Math.min(a,($e.sampleRate||44100)*.47),c,.043),e.gain.setTargetAtTime(1-o,c,.034),t.gain.setTargetAtTime(o*1.14,c,.048)}},Oo.sync(0),n}function $h(n,e,t=!1,i=0,s=!1){let r=$e.createBufferSource(),o=$e.createGain();return r.buffer=n,r.loop=t,o.gain.value=e,r.connect(o),o.connect(s?Bx():si),r.start(0,i),{node:r,level:o.gain}}async function sn(n,e=1){if(!un||Ms)return;let t=await ii(n);un&&t&&!Ms&&($h(t,["pop","puff"].includes(n)?.4:.55).node.playbackRate.value=e)}async function jh(n){if(n==="snapshot"&&(un&&ii("shutter"),n="portrait"),n!=="cake"&&ac(!1),tp===n&&mn)return;tp=n;let e=++np;if(!un)return;n==="balloons"&&ii("pop"),n==="cake"&&(ii("fire"),ii("thump")),n==="wish"&&(ii("dive"),ii("finale"));let t=await ii(n);if(!t||e!==np||!un)return;mn&&(mn.level.setTargetAtTime(0,$e.currentTime,.19),mn.node.stop($e.currentTime+1)),mn=$h(t,0,!0,0,n==="wish"),mn.theme=n;let i=n==="wish"&&oc?.1:ip&&n==="cake"?.087:.31;mn.level.setTargetAtTime(i,$e.currentTime,.31)}function ac(n){ip!==n&&(ip=n,mn?.theme==="cake"&&mn.level.setTargetAtTime(n?.087:.31,$e.currentTime,n?.35:.57))}function cc(n){if(!un||Ms||n<0||n>=1.69){bs?.track&&(bs.track.level.setTargetAtTime(0,$e.currentTime,.025),bs.track.node.stop($e.currentTime+.13)),bs=null;return}if(bs)bs.offset=n;else{let e=bs={offset:n};ii("fire").then(t=>{bs===e&&un&&t&&e.offset<t.duration&&(e.track=$h(t,.47,!1,e.offset))})}}function sp(n){if(!un||Ms||!$e?.createOscillator)return;let e=$e.currentTime,t=$e.createOscillator(),i=$e.createGain();t.frequency.value=[587.33,659.25,880,1046.5][n],i.gain.setValueAtTime(0,e),i.gain.linearRampToValueAtTime(.042,e+.009),i.gain.exponentialRampToValueAtTime(1e-4,e+.62),t.connect(i),i.connect(si),t.onended=()=>{t.disconnect(),i.disconnect()},t.start(e),t.stop(e+.65)}function rp(){if(oc?.(),!un||Ms)return;let n,e=!1;Bx();let t=mn,i=$e.currentTime;t?.level.setTargetAtTime(.1,i,.31),ii("dive").then(r=>{if(e||!r||!un)return;let o=$e.currentTime-i;o>=r.duration||(n=$h(r,.49,!1,o,!0))});let s=()=>{e||(e=!0,oc=null,Oo?.sync(0),n&&(n.level.setTargetAtTime(0,$e.currentTime,.045),n.node.stop($e.currentTime+.21)),mn?.theme==="wish"&&mn.level.setTargetAtTime(.31,$e.currentTime,.18))};return s.sync=r=>{e||Oo?.sync(r)},oc=s,s}function lc(n){if(un=n,un)try{Bo(),jh(tp||"lock"),ii("unlock")}catch{un=!1,n=!1}else oc?.(),np++,cc(-1),mn&&(mn.node.stop($e.currentTime+.18),mn=null);_r(Ms);let e=document.querySelector(".audio");e.setAttribute("aria-pressed",n),e.setAttribute("aria-label",n?"Turn sound off":"Turn sound on"),e.querySelector("span").textContent=n?"Sound on":"Sound off"}function _r(n){Ms=n,si&&si.gain.setTargetAtTime(un&&!n?1:0,$e.currentTime,.045)}document.addEventListener("visibilitychange",()=>{$e&&(document.hidden?$e.suspend().catch(()=>{}):un&&$e.resume().catch(()=>{}))});function kx(n){let e,t=0,i=0,s;return(r,o)=>{e??=o;let a=Math.min(o-(s??o),60);s=o;let c=0;for(let d of r)c+=d*d;let l=Math.sqrt(c/r.length);if(o-e<410)return t=t*.86+l*.14,n?.(0,!0),!1;let h=Math.min(t,.064),u=Math.max(.032,Math.min(h*2.5,.14));return n?.(Math.min(1,Math.max(0,(l-h*1.12)/(u*1.4-h))),!1),i=l>u?i+a:Math.max(0,i-a*1.5),i>185}}function op({ready:n,level:e,blown:t,failed:i}){let s=!0,r,o,a,c;function l(){s&&(s=!1,clearTimeout(c),cancelAnimationFrame(a),o?.disconnect(),r?.getTracks().forEach(f=>f.stop()),_r(!1))}function h(){s&&(l(),i())}async function u(){_r(!0),c=setTimeout(h,18e3);let f=Bo(),d=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:!1,noiseSuppression:!1,autoGainControl:!1}});if(!s){d.getTracks().forEach(y=>y.stop());return}r=d;let g=f.createAnalyser();g.fftSize=1024;let x=new Float32Array(g.fftSize),m=kx(e);o=f.createMediaStreamSource(d),o.connect(g),d.getTracks().forEach(y=>y.addEventListener("ended",h)),n();function p(y){if(s){try{g.getFloatTimeDomainData(x)}catch{return h()}if(m(x,y)){l(),t();return}a=requestAnimationFrame(p)}}a=requestAnimationFrame(p)}return u().catch(h),l}var bw=[0,2,4,7,9,12,14,16,19,21];function zx(n){return 261.6256*2**((n.erase?[-7,-3,0,4][n.index]:bw[n.tone])/12)}var Jh=new Set;function ap(n){if(!un||Ms||!$e?.createOscillator)return;Bo();let e=$e.currentTime;for(let t of Jh)t.at>e&&(t.osc.stop(e),Jh.delete(t));n.forEach((t,i)=>{let s=e+i*.094,r=t.erase?.037:.076,o=t.erase?.29:.79;for(let a of[1,2.009]){let c=$e.createOscillator(),l=$e.createGain(),h={osc:c,at:s};c.type="sine",c.frequency.setValueAtTime(zx(t)*a,s),l.gain.setValueAtTime(0,s),l.gain.linearRampToValueAtTime(r*(a===1?1:.214),s+.012),l.gain.exponentialRampToValueAtTime(1e-4,s+o/a),c.connect(l),l.connect(si),c.onended=()=>{Jh.delete(h),c.disconnect(),l.disconnect()},Jh.add(h),c.start(s),c.stop(s+o+.02)}})}var te=n=>document.querySelector(n),Ji=n=>[...document.querySelectorAll(n)],ot=matchMedia("(prefers-reduced-motion: reduce)").matches,qt=(n,e,t)=>{let i=document.createElement(n);return e&&(i.className=e),t&&(i.textContent=t),i},Ar=(n,e,t,i="ease-out")=>n.animate(e,{duration:ot?1:t,easing:i});var qx=n=>{let e=te("#"+n),t=e.querySelector("h2");t&&!e.inert&&(t.tabIndex=-1,t.focus({preventScroll:!0})),e.scrollIntoView({behavior:ot?"instant":"smooth",block:"center"})},N={friends:Rh(),reduced:ot,flightStart:null,popAt:[],chapter:"lock",elapsed:0,opening:0,px:0,py:0,cheer:0,walk:0,steps:0,age:0,phase:"idle",cutTime:0,blowTime:0,wishTime:0,charmScale:ot?1:0},Sn=document.body,cp=te(".haptics"),Qh=!1;!ot&&typeof navigator.vibrate=="function"&&(cp.hidden=!1,cp.onclick=()=>{Qh=!Qh,cp.setAttribute("aria-pressed",String(Qh)),N.pulse(10)});N.pulse=n=>{if(Qh&&!document.hidden)try{navigator.vibrate(n)}catch{}};N.limited=!!navigator.connection?.saveData||navigator.deviceMemory<=4||navigator.hardwareConcurrency<=4;N.limited&&Sn.classList.add("economy");if(new URLSearchParams(window.location.search).has("draft")){let n=qt("a","draft","Edit draft");n.href="personalise.html",te("header").append(n)}var Mr=["portrait","snapshot","balloons","cake","wish","finale"],Ts=!1,Si=!1,gn=!1,hu=!1,fc=!0,Es=!1,Tt=te("#year"),Yx=te("nav"),Xo=()=>{fc=!0};history.scrollRestoration="manual";window.scrollTo({top:0,behavior:"instant"});te(".audio").onclick=()=>{let n=te(".audio").getAttribute("aria-pressed")!=="true";hu=!n,lc(n)};function hp(n){let e=n.getBoundingClientRect();return{x:e.left+e.width*.5+(n.bubble?.dx||0),y:e.top+e.height*.5+(n.bubble?.dy||0)}}function Mw(){let n=17,e=()=>(n=n*16807%2147483647)/2147483647;for(let t=0;t<(ot?20:N.limited?46:98);t++){let i=t>27,s=qt("i",i?"dust":""),r=e();Object.assign(s.style,{width:(i?e()*4+1:e()*15+6)+"px",left:r*100+"%",top:e()*98+"%",animationDelay:-e()*5+"s",animationDuration:e()*3+1.6+"s"}),te(".glints").append(s)}}Mw();function $i(n,e=28,t="burst",i){if(ot)return;let{x:s,y:r}=hp(n),o=[i||"#ff638f","#ffe697","#ffeeec","#ffaa97","#ffefff"];for(let a=0;a<e;a++){let c=a%3!==0,l=t==="petal",h=t==="smoke",u=qt("i","particle"),f=a*6.283/e,d=55+Math.random()*Math.min(innerWidth*.43,245),g=Math.cos(f)*d,x=Math.sin(f)*d,m=h?12:c?6+Math.random()*7:13;Object.assign(u.style,{left:s+"px",top:r+"px",width:m+"px",height:(c?m*.65:m)+"px",background:h?"#fffbf0b0":o[a%5],borderRadius:l?"90% 0 90% 0":c&&!h?"2px":"50%",boxShadow:c?"none":"0 0 8px #fffcce",filter:h?"blur(4px)":""}),Sn.append(u);let p=h?[{transform:"scale(.5)"},{transform:"translate("+g*.08+"px,-78px) scale(2.7)",opacity:0}]:[{transform:"scale(.25)"},{transform:"translate("+g*.68+"px,"+(x*.68-45)+"px) rotate(140deg)",opacity:1,offset:.42},{transform:"translate("+g+"px,"+(x+105)+"px) rotate(410deg) scale(.62)",opacity:0}];Ar(u,p,(l?1480:800)+Math.random()*650).onfinish=()=>u.remove()}}function Sw(n,e,t=1080,i=0){if(ot)return;let s=hp(n),r=hp(e),o=qt("i","particle");Object.assign(o.style,{width:"26px",height:"26px",borderRadius:"100%",background:"radial-gradient(white,#fff59c 20%,#ffae36 48%,transparent 70%)",boxShadow:"0 0 22px #ffee7d",left:s.x-13+"px",top:s.y-13+"px"}),Sn.append(o);let a=r.x-s.x,c=r.y-s.y,l=(h,u)=>"translate("+h+"px,"+u+"px)";o.animate([{transform:"scale(.2)"},{transform:l(a*.42+68,c*.5-98)+" scale(1.25)",offset:.48},{transform:l(a,c)+" scale(.47)"}],{duration:t,delay:i,easing:"ease-in-out",fill:"both"}).onfinish=()=>o.remove()}var uu=Ji(".bear"),nu=te("#pocketNote");te("#pocketWords").textContent=Et.bearNote;te("#pocketSign").textContent=Et.signature;var Rs=L0(N,te(".speech"),uu),fu=W0(N,te("#portrait"),Ji(".bouquet"));for(let n of Ji(".bouquet"))n.onclick=()=>{Ch(N,"flower"),fu.open(+n.dataset.flower),$i(n,12,"petal"),sn("sparkle")};for(let n of Ji(".visitor"))n.onclick=()=>{Ch(N,"butterfly"),fu.fly(+n.dataset.fly),$i(n,10,"petal"),sn("sparkle"),Rs.say(0,"Look who came to wish you!")};var iu=te("#constellation"),ko=new Set;function gp(n,e,t){let i=!ko.has(e);ko.add(e),n.dataset.found="yes",n.setAttribute("aria-label","Read your golden star again"),te("#reason").textContent=t,te("#starTrail").textContent="\u2605".repeat(ko.size)+"\u2606".repeat(5-ko.size),te("#starCount").textContent=ko.size+" of 5 stars found";let s=ko.size===5,r=te("#fiveNote");r.hidden=!s,s&&(r.querySelector("p").textContent=Et.fiveMessage,i&&$i(n,26,"petal")),Rs.close(),iu.showModal(),iu.scrollTop=0,sn("sparkle"),N.pulse(12)}te("#balloonStar").onclick=n=>gp(n.currentTarget,"balloons",Et.balloonReason);for(let n of["photo","cake","wish"]){let e=te("#"+n+"Star");e.onclick=t=>gp(t.currentTarget,n,Et[n+"Reason"])}te("#gardenStar").onclick=n=>gp(n.currentTarget,"garden",Et.gardenReason);uu.forEach((n,e)=>{n.onclick=()=>{if(!(Si||gn)){if(x0(N,e)){Rs.close(),nu.showModal(),nu.scrollTop=0,sn("sparkle"),N.pulse?.(16);return}!N.crossing&&N.chapter!=="wish"&&N.chapter!=="finale"&&$i(n,5),sn("chime",e?.92:1.1),Rs.say(e)}}});var Vx="",Mi=ot?Xi:0;N.gardenURL=nn("garden.webp");var du=f0(N);function xp(){Mi=Xi,du.begin(Mi,0,0),Xo()}te("#skipIntro").onclick=()=>{if(Si){yp();return}xp(),Tt.focus({preventScroll:!0})};document.addEventListener("keydown",n=>{n.key==="Escape"&&!Ts&&(Si||Mi<Xi)&&(n.preventDefault(),te("#skipIntro").click())});function Zx(n){if(Tt.value=Tt.value.replace(/[^0-9]/g,"").slice(0,4),n&&!Si){Mi<Xi&&xp();let e=u0(Vx,Tt.value);e.length&&!hu&&(te(".audio").getAttribute("aria-pressed")!=="true"&&lc(!0),ap(e))}Vx=Tt.value,Ji(".boxes span").forEach((e,t)=>{let i=Tt.value[t]||"";i&&i!==e.textContent&&Ar(e,[{transform:"perspective(200px) rotateX(-40deg) translateY(-5px)"},{transform:"perspective(200px) rotateX(6deg) translateY(1px)"},{transform:"none"}],275),e.textContent=i,e.classList.toggle("cursor",t===Math.min(Tt.value.length,3))}),te("#error").textContent="",Tt.removeAttribute("aria-invalid")}Tt.oninput=Zx;Zx();Tt.onclick=n=>{if(Tt.value.length<4){Tt.setSelectionRange(Tt.value.length,Tt.value.length);return}let e=Tt.getBoundingClientRect(),t=Math.floor(Zh((n.clientX-e.left)/e.width)*3.99);Tt.setSelectionRange(t,t+1),Ji(".boxes span").forEach((i,s)=>i.classList.toggle("cursor",s===t))};Tt.onpointerdown=()=>{if(!hu)try{Bo()}catch{}};Tt.onfocus=()=>{!ot&&window.visualViewport&&innerWidth<650&&setTimeout(()=>{document.activeElement===Tt&&visualViewport.height<innerHeight*.75&&Tt.scrollIntoView({block:"center",behavior:"smooth"})},340)};te("form").onsubmit=n=>{if(n.preventDefault(),Si||Ts)return;Mi<Xi&&xp();let e=Tt.value;if(!/^\d{4}$/.test(e)||+e<1900||+e>new Date().getFullYear()||Et.birthYear!=null&&String(Et.birthYear)!==e){Tt.focus(),te("#error").textContent=e.length!==4?"Enter all four digits.":"That year didn\u2019t fit. Try again?",Tt.setAttribute("aria-invalid","true"),e.length===4&&Tt.select(),Ar(te(".digits"),[0,-9,8,-6,4,0].map(t=>({transform:"translateX("+t+"px)"})),390),N.sadAt=N.elapsed;return}if(!hu&&te(".audio").getAttribute("aria-pressed")!=="true"&&lc(!0),Rs.close(),N.sadAt=-100,N.unlockFlight=!0,Tt.blur(),Si=!0,te(".unlock").disabled=!0,N.cheer=N.elapsed+2.2,Sn.classList.add("opening"),Tw(),N.pulse(12),ot){yp();return}te("#skipIntro").hidden=!1,te("#skipIntro").textContent="Skip flight",te("#skipIntro").focus({preventScroll:!0}),te("form").inert=!0,window.scrollTo({top:0,behavior:"instant"})};function ww(n){if(Si){let e=N.opening;if(N.opening+=n,e<1.19&&N.opening>=1.19&&(sn("unlock"),N.pulse(15)),e<1.95&&N.opening>=1.95&&($i(te(".lock"),28,"petal"),sn("sparkle")),N.opening>=l0){yp();return}}else Mi=Math.min(Xi,Mi+n);du.begin(Mi,N.opening,n)}function yp(){Si&&(te("#flatKey").hidden=te("#threshold").hidden=te("#skipIntro").hidden=!0,N.key=null,du.dispose(),ot&&(N.unlockFlight=!1,sn("unlock")),te("#story").hidden=!1,te("#lock").hidden=!0,Sn.classList.remove("locked","opening"),te("#flare").style.opacity="0",Si=!1,Ts=!0,Yx.hidden=!1,fc=!0,N.opening=0,N.cheer=0,Cp("portrait"),window.scrollTo({top:0,behavior:"instant"}),te("#portrait h2").focus({preventScroll:!0}),Ar(te(".portrait"),[{scale:".5",opacity:0},{scale:"1",opacity:1}],1260),$i(te(".portrait"),32,"petal"))}te(".copy").textContent=Et.portraitMessage;function gc(n){let e=qt("img");e.alt="Birthday memory "+(n+1);let t=Et.photos[n][0];return e.src=t.startsWith("blob:")?t:nn("photos/"+t),e.decoding="async",e}var _p=qt("img");_p.src=nn("stills/heart.webp");_p.alt="";function Tw(){te(".portrait img")||te(".portrait").append(gc(0),_p),te(".garden").classList.add("loaded")}te(".portrait").onclick=()=>{$i(te(".portrait"),17,"petal"),Yo(0)};var Aw=C0(N,Et,gc,Yo,hc),dc=Mr.map(n=>te("#"+n)),su={portrait:".garden",balloons:".sunset",cake:".party",wish:".night",finale:".night"},Ew=new IntersectionObserver(n=>{for(let{target:e,isIntersecting:t}of n)e.classList.toggle("near",t),t&&su[e.id]&&te(su[e.id]).classList.add("loaded")},{rootMargin:"25% 0px"}),Rw=typeof ResizeObserver=="function"?new ResizeObserver(Xo):null;for(let n of dc)Ew.observe(n),Rw?.observe(n);var Cw=Mr.map((n,e)=>{let t=qt("button");return t.setAttribute("aria-label",["Birthday portrait","Instant camera","Four wishes","Birthday cake","Secret wish","Your universe"][e]),t.setAttribute("aria-controls",n),t.onclick=()=>qx(n),Yx.append(t),t});Ji("[data-next]").forEach(n=>n.onclick=()=>{document.activeElement?.blur(),qx(n.dataset.next)});var eu=mx(N,Et.wishes,hc,Sw,Ar),Pt=te(".cake"),Sr=te("#mic"),ru=te("#tap"),Kx=te("#cut"),pc=te("#cakeText"),vp=qt("div","baked");vp.setAttribute("aria-hidden","true");Pt.classList.add("idle");var bp=s0(Pt,vp);Pt.prepend(vp);var Mp=Array.from({length:4},(n,e)=>wo(e)),ou=Mp.map(([n,e],t)=>{let i=qt("i","fire");return i.style.setProperty("--x",n+"%"),i.style.setProperty("--y",e+"%"),i.style.animationDelay=-t*.13+"s",te("#flames").append(i),i}),Jx=Op(te("#flames"),ou,Mp),Iw=n0(Pt),$x=te("#breathLevel"),xc=te(".breath");N.air=wc();var up,Tr=!1,au=!1,fp=!1;function Cs(){up?.(),up=null,Tr=!1,N.air.mic=0,xc.hidden=!0,$x.value=0,Sr.setAttribute("aria-pressed","false"),Sr.querySelector("span").textContent="Blow with mic"}function Vn(n){if(N.phase=n,Pt.className="cake art "+n+(Pt.classList.contains("live")?" live":""),Pt.style.removeProperty("--still"),Sn.dataset.cake=n,ru.hidden=n!=="lit",Sr.hidden=ru.hidden||au,Kx.hidden=!["ready","dragging"].includes(n),te("#slice").hidden=n!=="served",n==="ready"&&(N.trayAt??=N.elapsed,!Pt.classList.contains("live")))for(let e of["cake-open","cake-bite","cake-gift","mochi-tasting","cocoa-tasting"]){let t=qt("img");t.src=nn("stills/"+e+".webp")}te("#replayCake").hidden=n!=="served",te("#cake h2").textContent=n==="served"?"The first slice is yours":["ready","cutting","dragging"].includes(n)?"Time to cut the cake":"Make a wish",pc.textContent={assembling:"A little something sweet for you\u2026",lit:au?"Swipe across the flames or use the button below.":"Blow with your mic or swipe across the flames.",blowing:"May it come true, Bhargavi.",ready:"Slide your finger down through the cake.",dragging:"Keep sliding down\u2026",cutting:"Just a little more\u2026",served:"Happy birthday, Bhargavi. You get the first bite, always."}[n]}function jx(){Cs(),N.age=0,N.trayAt=null,N.cutTime=N.blowTime=0,fp=!1,Mt=null,N.air=wc(),N.shareTime=null,N.tool=null,N.resumeSharing=0,au=!1,N.friends.cream=N.friends.mochiCream=N.friends.wiped=!1,ou.forEach(n=>n.classList.remove("ignited")),Vn("assembling"),Jx(N),ac(!1),bp(N)}function pu(){N.phase==="lit"&&(Cs(),Vn("blowing"),N.blowTime=0,N.pulse(8),sn("puff"),Mt=null,N.air.level=1,N.cheer=N.elapsed+1.72)}Sr.onclick=()=>{if(N.phase==="lit"){if(Tr){Cs(),Vn("lit");return}N.air=wc(),Sr.setAttribute("aria-pressed","true"),Tr=!0,pc.textContent="Allow your mic for this wish, or tap below.",Sr.querySelector("span").textContent="Cancel mic",up=op({ready(){Sr.querySelector("span").textContent="Listening \xB7 stop",xc.hidden=!1,pc.textContent="Take a breath, then gently blow towards your phone."},level(n,e){if(!Tr)return;N.air.mic=n;let t=xc.querySelector("span"),i=e?"Listening\u2026":"Your breath";t.textContent!==i&&(t.textContent=i)},blown:pu,failed(){Cs(),au=!0,Vn("lit"),pc.textContent="Mic unavailable. Swipe across the flames or tap below.",ru.focus({preventScroll:!0})}})}};var Mt;function yc(n){n?.pointerId!=null&&Mt&&n.pointerId!==Mt.id||(Mt=null,N.air.swipe=0,N.phase==="dragging"&&(N.cutTime=0,N.tool=null,Vn("ready")))}function Qx(){["ready","dragging"].includes(N.phase)&&(Mt=null,N.pulse(14),sn("cut"),Vn("cutting"))}ru.onclick=()=>{N.air.dir=1,pu()};Kx.onclick=n=>{n.detail===0&&Qx()};te("#replayCake").onclick=jx;Pt.onpointerdown=n=>{if(Mt||n.isPrimary===!1||n.button>0||!["lit","ready"].includes(N.phase))return;let e=Pt.getBoundingClientRect(),t=Math.max(1,e.width),i=(n.clientX-e.left)/t,s=(n.clientY-e.top)/t,r=w0(i,s,t,Mp);N.phase==="lit"&&!r&&(i<.095||i>.905||s<.07||s>.24)||N.phase==="ready"&&(i<.145||i>.855||s<.206||s>.755)||(Mt={x:n.clientX,y:n.clientY,u:i,v:s,id:n.pointerId,hit:r,size:t,length:Math.max(40,t*.273),pass:0,farthest:0},Pt.setPointerCapture?.(n.pointerId))};Pt.onpointermove=n=>{if(!Mt||n.pointerId!==Mt.id)return;let e=n.clientX-Mt.x,t=n.clientY-Mt.y;if(Mt.farthest=Math.max(Mt.farthest,Math.hypot(e,t)),N.phase==="lit"){let s=Up(Mt,{x:n.clientX,y:n.clientY},Mt.size);if(s.cancel){yc();return}N.air.dir=s.dir,N.air.x=s.x,N.air.swipe=s.level,s.done&&pu();return}let i=jg(Mt,n.clientX,n.clientY);if(i.across||t<-14){yc();return}if(N.phase==="ready"&&t>5&&Vn("dragging"),N.phase==="dragging"){N.tool=i,N.cutTime=Ya*i.depth,Pt.style.setProperty("--tool-x",i.x*100+"%"),Pt.style.setProperty("--tool-y",i.y*100+"%");let s=Math.floor(i.depth*3);s>Mt.pass&&s<3&&N.pulse(6),Mt.pass=Math.max(s,Mt.pass),i.done&&(N.cutTime=Math.min(N.cutTime,(N.lastDepth||0)+.079),Qx())}};Pt.onpointercancel=Pt.onlostpointercapture=yc;Pt.onpointerup=n=>{!Mt||Mt.id!==n.pointerId||(N.phase==="lit"&&Mt.hit&&Mt.farthest<=10&&Math.hypot(n.clientX-Mt.x,n.clientY-Mt.y)<=10?pu():Pt.onpointermove(n),yc())};function Pw(n){let e=N.age;N.age+=n,N.phase==="assembling"?(ot&&(N.age=Xf),ot||Va.forEach((t,i)=>{e<t&&N.age>=t&&sn("thump",[1.06,.96,.87][i])}),N.age>=jn[0]-ar&&!fp&&(fp=!0,pc.textContent="Four little lights, just for you."),ou.forEach((t,i)=>{N.age<jn[i]||(!ot&&e<jn[i]&&sp(i),t.classList.add("ignited"))}),N.age>=Xf&&Vn("lit")):N.phase==="blowing"?(N.blowTime+=n,(N.blowTime>=1.49||ot)&&(ou.forEach(t=>t.classList.remove("ignited")),Vn("ready"),sn("chime"))):N.phase==="cutting"?(N.cutTime+=n,(N.cutTime>=3.53||ot)&&(N.cutTime=3.65,N.shareTime=ot?Hi:0,Vn("served"),$i(Pt,35,"petal"),sn("sparkle"))):N.phase==="served"&&N.shareTime<Hi&&N.elapsed>=(N.resumeSharing||0)&&!(N.crossing?.weight>.05)&&Math.abs(N.walk)<.1&&(N.shareTime=Math.min(Hi,N.shareTime+n))}var mu=Lp(N,hc),ey=te(".env"),gu=hx(te("#dive"),ey),cu=te("#skipDive"),ty=[te("main"),te("header"),te("nav"),te("#companions")],ny=!1,dp=!1,pp=!1,lu;function Sp(){if(pp)return;pp=!0,mp=!1,N.albumUnlocked=!0,te("#finale").inert=!1,Jt.inert=!1,te("#finale").removeAttribute("inert"),Jt.removeAttribute("inert"),Wo.length>1&&(te("#another").textContent="Print another");for(let[e,t]of Wo.entries())t.querySelector("img")||t.append(gc(oy[e]));if(ot)return;let n=te(".crystal");gn&&N.wishTime>=4.96?N.heartAt=N.elapsed+5.82-N.wishTime:Ar(n,[{scale:".01"},{scale:".01",offset:.28},{scale:"1.08",offset:.88},{scale:"1"}],1550,"ease-in-out"),Rp(),Fw(),N.photoArrival=N.elapsed+(gn?.26:0)}function iy(){dp||(dp=!0,ot||(N.photoArrival=1/0),te("#finale").scrollIntoView({behavior:"instant",block:"start"}),Cp("finale"),Rp())}function qo(){gn&&(iy(),Sp(),gu.end(),mu.reset(),N.keepWish=!1,lu?.(),lu=null,N.letterPose=null,N.wishTime=0,N.overPool=!1,N.farewell=0,N.goodbye=0,Sn.classList.remove("over-pool"),document.documentElement.classList.remove("in-dive"),ty.forEach(n=>n.inert=!1),gn=!1,cu.hidden=!0,te("#finale h2").focus({preventScroll:!0}),Xo())}function wp(n=!1,e=!1){if(!gn){if(document.activeElement?.blur(),N.keepWish=e,n||mu.begin(e),Rs.close(),gn=!0,ny=n,dp=!1,pp=!1,N.wishTime=0,N.goodbye=n?0:Mc+Math.max(0,1.59-(N.sceneAge??0)),N.farewell=0,ot){qo();return}document.documentElement.classList.add("in-dive"),ty.forEach(t=>t.inert=!0),cu.hidden=!1,cu.focus({preventScroll:!0}),N.goodbye||sy()}}function sy(){Sn.classList.add("over-pool"),N.overPool=!0;try{gu.start(Q0(te(".portrait img"),N.camera)),ry(0),lu=rp()}catch{qo()}}function ry(n){if(N.goodbye>0){N.goodbye=Math.max(0,N.goodbye-n),N.farewell=W(1-N.goodbye/Mc),N.goodbye||sy();return}N.wishTime+=n;let e=N.wishTime;if(lu?.sync?.(e),e<1.36?(N.letterPose=dd(e,ey.getBoundingClientRect(),innerWidth,innerHeight,ny),N.letterPose.keep=N.keepWish):N.overPool&&(N.overPool=!1,N.letterPose=null,Sn.classList.remove("over-pool")),e>=3.92&&iy(),e>=4.96&&Sp(),e>=5.82){qo();return}gu.paint(e,N.letterPose)}te("#wish [data-next]").onclick=()=>wp(!1,!0);te("#sendWish").onclick=()=>wp();cu.onclick=qo;document.addEventListener("keydown",n=>{gn&&n.key==="Escape"&&(n.preventDefault(),qo())});var zo=te("#halo"),Hx=te("#halo path"),Gx="",Ho=1,As=te("#gallery"),Go=te("#letter"),Jt=te("#cosmos"),Ss=0,Tp=0,mp=!0,br=!1,ws=Et.photos.length,oy=Y0(ws,Et.favourites);q0(te("#skyNotes"),Et.notes,ot);var vr=te("#reel"),tu=te("#orbitToggle"),Vo=!1,Ap=0;tu.hidden=ot;tu.onclick=()=>{Vo=!Vo,Ki=0,Ho=0,Ap=0,Es=!1,tu.querySelector("span").textContent=Vo?"Play":"Pause",tu.querySelector("path").setAttribute("d",Vo?"M6 4l13 8-13 8Z":"M8 5v14M16 5v14")};te("#allPhotos span").textContent="All photos ("+ws+")";te("#allPhotos").onclick=()=>{N.albumUnlocked&&Yo(0,!0)};var Wo=oy.map(n=>{let e=qt("button","memory");return e.setAttribute("aria-label","Open favourite photo "+(n+1)+" of "+ws),e.setAttribute("aria-haspopup","dialog"),e.onclick=()=>{N.albumUnlocked&&Yo(n,!0)},Jt.append(e),e}),bt=null,Ki=0,vc=!1;Jt.onpointerdown=n=>{n.button!==0||n.isPrimary===!1||bt||(Es=!1,Ki=0,Ho=0,bt={id:n.pointerId,time:n.timeStamp,x:n.clientX,y:n.clientY,start:n.clientX,active:!1},vc=!1)};Jt.onpointermove=n=>{if(!bt){Es=n.pointerType==="mouse"&&!!n.target.closest?.(".memory"),Es&&(Ho=0);return}if(n.pointerId!==bt.id)return;let e=n.clientX-bt.x;if(!bt.active&&Math.abs(n.clientY-bt.y)>Math.abs(n.clientX-bt.start)+6){bt=null;return}if(!bt.active&&Math.abs(n.clientX-bt.start)>9&&(bt.active=!0,Jt.setPointerCapture(n.pointerId)),bt.active){vc=!0;let t=-e/Math.max(1,Jt.offsetWidth)*4.25,i=t*1e3/Math.max(9,n.timeStamp-bt.time);Ki=.39*Ki+.61*Math.max(-3.6,Math.min(3.6,i)),bt.time=n.timeStamp,Tp+=t,bt.x=n.clientX}};Jt.ondragstart=n=>n.preventDefault();function Ep(n){!bt||n.pointerId!==bt.id||((n.type==="pointercancel"||n.timeStamp-bt.time>95||Vo||ot)&&(Ki=0),Ap=N.elapsed+1.24,bt=null,setTimeout(()=>vc=!1,225))}window.addEventListener("pointerup",Ep);window.addEventListener("pointercancel",Ep);Jt.onlostpointercapture=Ep;Jt.addEventListener("click",n=>{vc&&n.detail&&(n.preventDefault(),n.stopPropagation())},!0);Jt.addEventListener("click",n=>{n.target!==Jt||!n.detail||vc||!N.albumUnlocked||E0(Wo,n.clientX,n.clientY)?.click()});N.memoryCards=Wo;function Rp(){Jt.classList.add("placed");let n=Jt.offsetWidth,e=Jt.offsetHeight,t=Jt.getBoundingClientRect();if(zo.style.transform="translate3d("+t.left+"px,"+t.top+"px,0)",zo.style.width=n+"px",zo.style.height=e+"px",Gx!==n+"x"+e){Gx=n+"x"+e,Hx.setAttribute("d",Z0(n,e));let s=X0(n,e);te("#starHeart").setAttribute("d",s.heart),te("#starLinks").setAttribute("d",s.links)}let i=N.reduced||N.photoArrival==null?10:N.elapsed-N.photoArrival;Hx.style.strokeDashoffset=String(1-W(i/1.66)),zo.style.setProperty("--trace",1-W((i-.33)/2.28)),Wo.forEach((s,r)=>{let o=K0(r,Wo.length,i,Tp),a=ud(o.a,n,e);a.scale*=o.scale,s.orbit=a,s.style.transform="translate(-50%,-50%) translate("+a.x+"px,"+a.y+"px) rotate("+a.angle+"rad) scale("+a.scale+") scaleX("+Math.cos(a.yaw)+")",s.style.zIndex=String(301+Math.round(230*a.z)),s.style.setProperty("--light",a.light.toFixed(3))})}Jt.onpointerleave=()=>{Es=!1,bt&&!bt.active&&bt.id!=null&&(Ki=0,bt=null)};function _c(n){br&&As.open&&Yo(Ss+n,!0)}function Yo(n,e=!1,t=""){if(br=!!(e&&N.albumUnlocked&&ws>1),te(".prev").hidden=te(".forward").hidden=te("#gallery .count").hidden=!br,As.setAttribute("aria-label",br?"Birthday memories":"Your birthday photo"),Ss=(n+ws)%ws,te("#gallery img").replaceWith(gc(Ss)),Lw(),te("#gallery p").textContent=t||Et.photos[Ss][1],te("#gallery .count").textContent=Ss+1+" / "+ws,te("#gallery .card-feedback").textContent="",vr.hidden=!br,br&&!vr.children.length)for(let i=0;i<ws;i++){let s=qt("button");s.setAttribute("aria-label","View photo "+(i+1)),s.append(gc(i)),s.onclick=()=>Yo(i,!0),vr.append(s)}if(As.open||As.showModal(),br){Array.from(vr.children).forEach((s,r)=>s.setAttribute("aria-current",String(Ss===r)));let i=vr.children[Ss];vr.scrollLeft=i.offsetLeft+(i.offsetWidth-vr.clientWidth)/2}sn("chime",1.13)}te(".save-photo").onclick=()=>ep(te("#gallery img").src,Et.photos[Ss][1],Et.signature,te("#gallery .card-feedback"));te("#card").onclick=()=>ep(te(".portrait img").src,Et.photos[0][1],Et.signature,te("#letter .card-feedback"));te(".prev").onclick=()=>_c(-1);te(".forward").onclick=()=>_c(1);var Lw=I0(As,_c);As.onkeydown=n=>{n.key==="ArrowLeft"&&_c(-1),n.key==="ArrowRight"&&_c(1)};for(let n of Et.letter)te(".writing").append(qt("p","",n));te(".signature").textContent=Et.signature;te(".crystal").onclick=te("#letterBtn").onclick=()=>{sn("sparkle"),Go.showModal(),Go.scrollTop=0};var Zi;Et.voiceNote&&(Zi=new Audio,Zi.preload="none",Zi.src=nn(Et.voiceNote),te("#voice").hidden=!1,Zi.onplay=()=>{_r(!0),te("#voice").textContent="Pause voice note"},Zi.onpause=()=>{_r(!1),te("#voice").textContent="Listen to my message"},te("#voice").onclick=()=>Zi.paused?Zi.play():Zi.pause(),Go.onclose=()=>Zi.pause());Ji("dialog").forEach(n=>{n.querySelector(".close").onclick=()=>n.close(),n.onclick=e=>{if(e.target!==n)return;let t=n.getBoundingClientRect();(e.clientX<t.left||e.clientX>t.right||e.clientY<t.top||e.clientY>t.bottom)&&n.close()}});te(".closeLetter").onclick=()=>Go.close();te(".restart").onclick=()=>{Cs(),window.scrollTo({top:0,behavior:"instant"}),location.reload()};function Cp(n){if(!Ts||gn&&!n)return;let e=innerHeight*.5,t=Mr.indexOf(N.chapter);if(!n&&t>=0&&dc[t].getBoundingClientRect().bottom>e-12&&(t===0||dc[t-1].getBoundingClientRect().bottom<e+12))return;let i=dc.findIndex(o=>o.getBoundingClientRect().bottom>e),s=n||Mr[i<0?Mr.length-1:i];if(s===N.chapter)return;if(!n&&s==="finale"&&mp&&N.chapter==="wish"&&!ot){wp(!0);return}Tr&&(Cs(),Vn("lit")),yc(),Rs.close(),N.chapter==="finale"&&(bt=null,Ki=0,Es=!1);let r=N.chapter==="cake"&&s!=="cake";N.chapter=s,mu.place(s==="finale"),r&&(bp(N),cc(-1)),su[s]&&te(su[s]).classList.add("loaded"),Cw.forEach((o,a)=>o.setAttribute("aria-current",Mr[a]===s)),jh(s),Sn.classList.toggle("night-mode",s==="finale"),Sn.classList.toggle("dusk",s==="wish"),Sn.classList.toggle("twilight",s==="cake"),Sn.dataset.chapter=s,s==="balloons"&&N.flightStart===null&&eu.launch(),s==="portrait"&&!ot&&$i(te("#butterfly"),15,"petal"),s==="cake"&&N.phase==="idle"&&jx(),s==="cake"&&N.phase==="served"&&(N.resumeSharing=N.elapsed+1.23),s==="wish"&&!ot&&gu.warm(),s==="finale"&&mp&&!gn&&Sp()}window.addEventListener("pagehide",Cs);document.addEventListener("visibilitychange",()=>{document.hidden&&Tr&&(Cs(),Vn("lit")),document.hidden||(uc=performance.now(),Xo())});function ay(n){n.isPrimary!==!1&&(fr(N),!(ot||gn||As.open||Go.open||nu.open||iu.open)&&(N.attention={x:n.clientX,y:n.clientY,at:N.elapsed}))}document.addEventListener("pointerdown",ay,{passive:!0});document.addEventListener("keydown",()=>fr(N));document.addEventListener("pointermove",n=>{ay(n),Ts&&n.pointerType==="mouse"&&(N.px=n.clientX/innerWidth*2-1,N.py=n.clientY/innerHeight*2-1)},{passive:!0});var wr=te("#companions"),Wx=H0(N,te("#bloom"),dc),Dw=V0(N,uu,{pair:wr,garden:te("#gardenStage"),wishStage:te("#wishStage"),booth:te(".booth"),photoStage:te("#photoStage"),print:te("#pocketPrint"),secret:te("#secret"),embrace:te("#embrace"),lock:te(".lock"),cake:Pt}),Nw=uu.map(n=>{let e=qt("span","saucer"),t=qt("span","tiny-slice");return n.append(e,t,qt("i","bear-target")),n.append(qt("i","icing-dot")),t});function Uw(n){if(Dw(n),Rs.frame(),fu.frame(n),mu.frame(),["wish","finale"].includes(N.chapter)){let t=N.cast.mochi;wr.style.setProperty("--lovers",t.y-t.width*.41+"px")}if(N.chapter!=="cake")return;let e=Pt.getBoundingClientRect();if(N.phase==="served"){if(N.friends.wiped&&!N.reduced&&N.cast.mochi.action==="taste"){let t=N.cast.mochi,i=N.shareTime;wr.dataset.mood="sharing",wr.style.setProperty("--lovers",t.y-t.width*(.17+.15*W((i-4.93)/1.34))+"px"),wr.style.setProperty("--bashful",String(W((i-4.97)/.52)*(1-W((i-6.03)/.58))))}return}for(let[t,i]of Nw.entries()){let s=N.cast[t?"cocoa":"mochi"],r=W((N.cutTime-(t?2.59:2.25))/.88),o=((e.left+e.width*.5-s.x)*(1-r)+(t?-1:1)*s.width*.068*r)/Math.max(s.width,1),a=((e.top+e.height*.5-s.y)*(1-r)+s.width*.044*r-Math.sin(Math.PI*r)*e.width*.32)/Math.max(s.width,1);i.style.transform="translate("+o*100/.365+"%,"+a*100/.365+"%) scale("+r+")"}}var mc;try{mc=Ox(N)}catch(n){console.warn("Using low power artwork",n)}mc?setTimeout(()=>wr.classList.remove("arriving"),1450):wr.classList.remove("arriving");var lp=scrollY,uc=performance.now(),Xx=0;window.addEventListener("scroll",Xo,{passive:!0});window.addEventListener("resize",Xo);function cy(n){if(requestAnimationFrame(cy),document.hidden||As.open||Go.open||nu.open||iu.open){uc=n;return}let e=Mi<Xi||Si||gn||Math.abs(N.walk)>.04||bt||N.elapsed<(N.cheer||0)||N.elapsed-N.friends.cue?.at<2.36||N.sceneAge<2.55||N.chapter==="portrait"&&(N.sceneAge<10||fu.flying())||N.chapter==="snapshot"&&(N.camera.prep<3||N.camera.step!=="idle"&&N.camera.t<hr)||N.chapter==="wish"&&(N.elapsed-(N.promiseWave??-10)<1.75||N.elapsed-(N.featherAt??-10)<1.02)||N.chapter==="cake"&&(["assembling","blowing","dragging","cutting"].includes(N.phase)||Tr||Mt||N.phase==="served"&&N.shareTime<Hi)||N.chapter==="balloons"&&eu.busy();if(N.frameInterval=ot?100:e&&!N.limited?15.8:N.limited&&!e?41:32,!fc&&scrollY===lp&&n-uc<N.frameInterval)return;let t=scrollY-lp,i=Math.min(.125,Math.max(0,(n-uc)/1e3));uc=n,lp=scrollY;let s=fc||t;s&&(Cp(),fc=!1),gn?N.crossing=null:Ts&&s&&Wx.measure(),N.elapsed+=i,t&&fr(N),Aw(i),eu.frame(i),t&&!ot&&Sn.style.setProperty("--wind",String(Math.sin(scrollY/Math.max(1,innerHeight)*1.71)));let r=N.chapter==="lock"?W((Mi-.8)/1.12)*(1-W(N.opening/1.4)):0;if(N.charmScale=ot?r:N.charmScale+(r-N.charmScale)*Math.min(1,i*5.5),Ts||ww(i),gn)try{ry(i)}catch{qo()}if(N.steps+=t*.035,N.walk+=(Math.sign(t)*Zh(Math.abs(t)*.18)-N.walk)*Math.min(1,i*13),N.chapter==="cake"){let o=Pt.getBoundingClientRect(),a=N.phase==="assembling"&&(o.top>=innerHeight*.52||o.top+o.height*.17<0);a||Pw(i);let c=N.phase==="assembling"&&!ot;ac(c&&N.age>=3.18),cc(c&&!a?N.age-jn[0]+ar:-1),bp(N),N.lastDepth=N.phase==="dragging"?N.cutTime:0,(N.phase==="lit"||N.phase==="blowing"||N.phase==="ready")&&(Fp(N,i),xc.hidden||($x.value=N.air.level,xc.style.setProperty("--air",N.air.level.toFixed(3))),Jx(N)),Pt.classList.contains("live")||Iw(N)}if(N.albumUnlocked&&(N.chapter==="finale"||N.crossing?.index===Mr.length-2)){if(!Vo&&!bt&&!Es&&!ot&&!(Jt.contains(document.activeElement)&&document.activeElement?.matches(":focus-visible"))){let o=Es||N.elapsed<Ap?0:1;Ho+=(o-Ho)*(1-Math.exp(-i*7)),Tp+=i*(Ki+Ho*Math.PI/27),Ki*=Math.exp(-i*3.8)}Rp()}if(!(gn&&!N.goodbye&&!N.overPool&&N.wishTime<4.96-.19)){if(Wx.draw(!!t),Uw(Math.min(.095,(n-Xx)/1e3)),Xx=n,Ts||du.paint(ot?0:N.elapsed,N.opening),mc)try{mc(ot?0:N.elapsed,n)}catch{te("#scene").hidden=!0,mc=null,Ji(".live,.printed").forEach(o=>o.classList.remove("live","printed"))}eu.glow()}}requestAnimationFrame(cy);for(let n=0;n<38;n++){let e=qt("i","shine"),[t,i]=Dh(n/38);e.style.setProperty("--left",t+"%"),e.style.setProperty("--top",i+"%"),e.style.setProperty("--size",(n%4===0?12:5+n%4)+"px"),e.style.setProperty("--delay",-n*.44+"s"),zo.append(e)}function Fw(){let n=zo;n.querySelectorAll(".heart-dust").forEach(e=>e.remove());for(let e=0;e<96;e++){let t=2*Math.PI*e/96,[i,s]=Dh(e/96),r=qt("i","heart-dust");r.style.left=i+"%",r.style.top=s+"%",n.append(r);let o=90+Math.random()*210,a=Math.round(o*Math.cos(t)),c=Math.round(o*Math.sin(t));Ar(r,[{translate:a+"px "+c+"px",opacity:0,scale:".4"},{opacity:1,offset:.32},{translate:"0px 0px",offset:.61,scale:"1.3"},{opacity:1,offset:.78},{translate:"0px 0px",opacity:0,scale:"0"}],1820+Math.random()*380,"cubic-bezier(.25,.52,.45,1)").onfinish=()=>r.remove()}}
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
