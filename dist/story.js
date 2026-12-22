var Dx=Object.defineProperty;var Nx=(n,e)=>{for(var t in e)Dx(n,t,{get:e[t],enumerable:!0})};var jh={idle:3,walk:18,sad:5,jump:5,dive:6,clap:8,wave:6,listen:4,carry:4,whisper:7,secret:5,hug:8,shoot:7,cheeks:5,star:6,shy:6,ears:7,sway:8,kiss:6,gaze:5,together:16,rescue:17,sit:6,yawn:9,stretch:8,rosy:7,tidy:10,nestle:6,watch:7,proud:7,blink:3,help:13,haul:14,peek:9,turn:9,offer:10,scoop:9,direct:10,study:9,lookPrint:4,catch:12},Qh=12,G=n=>(n=Math.max(0,Math.min(1,n)),n*n*(3-2*n));var{sin:br,cos:lp,PI:Mr,min:Ux,max:hp}=Math,rc=2.46;function Fx(n,e){let t=(a,c)=>G((n-a)/c),i=t(.035,.61),s=t(.48,.63),r=t(.95,.5),o=t(1.37,.34);return{fold:i,insert:s,close:r,seal:e?0:o+.16*br(Mr*o),lift:t(1.67,.79),dissolve:e?t(1.04,.82):0,heart:e?t(1.41,.56):0}}function up(n,e){let t=A=>document.getElementById(A),i=t("secret"),s=t("paper"),r=s.querySelector("textarea"),o=i.querySelector(".env"),a=t("plant"),c=t("promiseFlower"),l=t("wishDust"),h=[],u,f=-1,d=-1,g=(A,R,b)=>A.style.setProperty("--"+R,String(b));r.addEventListener("input",()=>{if(!(n.reduced||n.chapter!=="wish"||n.goodbye)){n.featherAt=n.elapsed;for(let A=0;A<5&&h.length<65;A++)h.push({at:n.elapsed+A*.032,seed:Math.random()*2*Mr})}});let x=()=>{r.value=""};window.addEventListener("pagehide",x),window.addEventListener("pageshow",A=>{A.persisted&&x()});let m=c.querySelector("span");for(let A=0;A<15;A++){let R=document.createElement("i");R.style.setProperty("--turn",A*137.51+"deg"),R.style.setProperty("--petal",1-A*.037),m.append(R)}a.append(c),a.onclick=()=>{n.goodbye||(f<0&&(f=n.elapsed,a.setAttribute("aria-pressed","true"),a.querySelector(".grow-label").textContent="Your promise will bloom among the stars",c.hidden=!1),n.promiseWave=n.elapsed,n.pulse?.(10),e.fx("chime",1.15))};function p(A){if(f<0)return;let R=A?t("embrace"):a;c.parentElement!==R&&R.append(c)}function y(A,R){if(n.reduced)return;let b=R&&A>1&&A<2.32;if(!h.length&&!b){l.hidden||(l.hidden=!0);return}if(u??=l.getContext("2d"),!u){h.length=0;return}l.hidden=!1;let S=t("wish").getBoundingClientRect(),I=S.width,D=S.height;if(I<=0||D<=0)return;let L=Ux(devicePixelRatio||1,n.limited?1:1.65,Math.sqrt(22e5/(I*D)));(l.width!==Math.round(I*L)||l.height!==Math.round(D*L))&&(l.width=Math.round(I*L),l.height=Math.round(D*L)),u.setTransform(L,0,0,L,-S.left*L,-S.top*L),u.clearRect(S.left,S.top,I,D);let k=s.getBoundingClientRect(),O=o.getBoundingClientRect(),P=O.left+O.width*.5,V=O.top+O.height*.44,B=(q,ie,pe,me)=>{u.globalAlpha=pe,u.fillStyle="#ffc553",u.shadowColor="#ff9535",u.shadowBlur=6*L,u.beginPath(),u.arc(q,ie,me,0,2*Mr),u.fill(),u.shadowBlur=0,u.fillStyle="#fff9df",u.fillRect(q-.4,ie-me*1.92,.8,me*3.84),u.fillRect(q-me*1.92,ie-.4,me*3.84,.8)};for(let q=h.length-1;q>=0;q--){let{at:ie,seed:pe}=h[q],me=(n.elapsed-ie)/.86;if(me>=1){h.splice(q,1);continue}if(me<0)continue;let Ce=br(me*Mr),Xe=1-G(me);B(P+k.width*.38*Xe*br(pe)+Ce*26*lp(pe+me*4),V+Xe*(k.top+k.height*.44-V)-Ce*27,Ce,1+Ce)}if(b)for(let q=0;q<60;q++){let ie=(A-1-.42*(q%10)/10)/.91;if(ie<=0||ie>=1)continue;let pe=q*2.4;B(P+lp(pe)*O.width*(.29+ie*.76),V+br(pe)*O.width*(.18+ie*.64)-ie*26,br(ie*Mr),1+q%3*.44)}}function v(A,R){let b=Fx(A,R),S=s.getBoundingClientRect(),I=i.getBoundingClientRect(),D=I.width*.226/hp(1,S.width);g(s,"fold",b.fold),g(s,"shrink",1+(D-1)*b.insert),g(s,"travel",(I.top+I.width*.39-S.top-S.height*.5)*b.insert+"px"),g(s,"fade",G((b.insert-.81)/.19)),g(i,"shut",b.close),g(i,"seal",b.seal),g(i,"rise",-I.width*.205*b.lift+"px"),g(i,"melt",b.dissolve),g(i,"love",b.heart)}function _(){h.length=0,l.hidden=!0,t("wish").removeAttribute("data-ending"),v(0,!1),d=-1}function M(A){x(),!n.reduced&&i.getBoundingClientRect().top<-8&&i.scrollIntoView({block:"center",behavior:"instant"}),t("wish").dataset.ending=A?"heart":"stars",e.fx("chime",A?.94:1.16)}function w(){if(f>=0&&(n.promiseOpen!==1||n.elapsed-n.promiseWave<1.55)){let R=n.reduced?4:n.elapsed-f,b=n.reduced?0:br(Mr*G((n.elapsed-n.promiseWave)/1.34));n.promiseOpen=G((R-.48)/1.13),g(c,"stem",G(R/.84)),g(c,"bloom",n.promiseOpen),g(c,"sway",-7*b+"deg")}if(n.chapter!=="wish"&&!n.goodbye){l.hidden||(l.hidden=!0),h.length=0;return}let A=n.goodbye?hp(0,rc-n.goodbye):0;n.goodbye&&A!==d&&(v(A,n.keepWish),d<1.49&&A>=1.49&&(e.fx("sparkle"),n.pulse?.(9)),d=A),y(A,n.keepWish)}return{place:p,frame:w,begin:M,reset:_}}var{abs:Sr,min:oc,max:Ts,sin:Ji,exp:fp}=Math,Ox=n=>oc(1,Ts(0,n));function ac(){return{level:0,mic:0,swipe:0,dir:1,x:.5}}function pp(n,e,t){let i=e.x-n.x,s=e.y-n.y,r=Sr(i)/t,o=n.v+s/t,a=n.u+i/t;if(o<.044||o>.27||Sr(s)>Ts(17,Sr(i)*.64))return{cancel:!0};let c=Ts(0,oc(.672,Ts(n.u,a))-Ts(.328,oc(n.u,a)));return{dir:i<0?-1:1,x:a,level:Ox(c/.16),done:c>=.102&&r>=.153&&Sr(i)>Sr(s)*1.5}}function mp(n,e){let t=n.air,i=Ts(t.mic,t.swipe);t.level+=(i-t.level)*(1-fp(-e*(i>t.level?21:8))),t.swipe*=fp(-e*3.7)}function eu(n,e){let t=n.age,i=n.air||{},s=i.dir||1,r=n.phase==="blowing",o=r?n.blowTime-(s===1?e:3-e)*.067:-1,a=r?G((o-.038)/.254):0,c=(i.level||0)*(1-.37*oc(1,Sr(.375+e*.083-(i.x??.5))*4)),l=n.reduced?0:Ts(c,r?G((o+.073)/.182):0),h=Ji(t*19+e*1.4)*.059+Ji(t*31-e*1.27)*.031,u=s*(51+10*a)*l+l*Ji(t*34+e)*5;return{offset:o,fade:a,push:l,lean:u,scaleX:(1-.43*a)*(1-.18*l),scaleY:(1-.98*a)*(1-l*(.32-h)),strength:(1-a)*(1-.36*l)}}var dp="http://www.w3.org/2000/svg";function gp(n,e,t){let i=document.createElementNS(dp,"svg");i.setAttribute("viewBox","0 0 100 100"),i.setAttribute("class","wisps"),i.setAttribute("aria-hidden","true");let s=e.map(()=>[0,1].map(r=>{let o=document.createElementNS(dp,"path");return o.setAttribute("stroke-width",r?".29":".57"),i.append(o),o}));return n.append(i),r=>{for(let[o,a]of e.entries()){let c=eu(r,o),l=c.offset;if(c.fade===1&&a.classList.remove("ignited"),!r.reduced&&c.offset<.34&&(r.phase==="blowing"||r.phase==="lit")&&(a.style.setProperty("--lean",c.lean.toFixed(2)+"deg"),a.style.setProperty("--bend",c.scaleY.toFixed(3)),a.style.setProperty("--thin",c.scaleX.toFixed(3)),a.style.setProperty("--heat",(1-c.fade).toFixed(3))),r.phase==="assembling"||r.phase==="ready")for(let h of["--lean","--bend","--thin","--heat"])a.style.removeProperty(h);for(let[h,u]of s[o].entries()){let f=(l-.206-h*.071)/1.02;if(r.reduced||f<0||f>1){u.style.opacity=0;continue}let[d,g]=t[o],x=r.air.dir,m=4.5*f+f*f*4,p=x*(1.9*f+.26*h),y=f*5.1+o*1.31+h,v=d+p,_=g-m,M=2+11*G(f);u.setAttribute("d",`M${v} ${_} c${x*2.4+Ji(y)} ${-M*.39} ${-x*2.3+Ji(y)*1.4} ${-M*.48} ${Ji(y)*1.86} ${-M*.68} s${x*3.1+Ji(y*1.61)} ${-M*.24} ${Ji(y+1)*1.5} ${-M*.36}`),u.style.opacity=(h?.33:.58)*G(f/.15)*(1-G((f-.16)/.84))}}}}var Qp=0,Fu=1,em=2;var Ou=1,tm=2,pi=3,Yn=0,tn=1,_n=2,Oi=0,Ds=1,Bu=2,ku=3,zu=4,nm=5,ss=100,im=101,sm=102,rm=103,om=104,am=200,cm=201,lm=202,hm=203,Dc=204,Nc=205,um=206,fm=207,dm=208,pm=209,mm=210,gm=211,xm=212,ym=213,_m=214,el=0,tl=1,nl=2,Ns=3,il=4,sl=5,rl=6,ol=7,al=0,vm=1,bm=2,Bi=0,Mm=1,Sm=2,wm=3,Tm=4,Am=5,Em=6,Rm=7,Ru="attached",Cm="detached",Hu=300,Xs=301,qs=302,cl=303,ll=304,_a=306,rs=1e3,ri=1001,kr=1002,$t=1003,hl=1004;var Ys=1005;var jt=1006,Qr=1007;var Kn=1008;var Jn=1009,Vu=1010,Gu=1011,eo=1012,ul=1013,cs=1014,On=1015,to=1016,fl=1017,dl=1018,no=1020,Wu=35902,Xu=35899,qu=1021,Yu=1022,In=1023,zr=1026,io=1027,pl=1028,ml=1029,Zu=1030,gl=1031;var xl=1033,va=33776,ba=33777,Ma=33778,Sa=33779,yl=35840,_l=35841,vl=35842,bl=35843,Ml=36196,Sl=37492,wl=37496,Tl=37808,Al=37809,El=37810,Rl=37811,Cl=37812,Il=37813,Pl=37814,Ll=37815,Dl=37816,Nl=37817,Ul=37818,Fl=37819,Ol=37820,Bl=37821,kl=36492,zl=36494,Hl=36495,Vl=36283,Gl=36284,Wl=36285,Xl=36286,Im=2200,Pm=2201,Lm=2202,Us=2300,Fs=2301,Lc=2302,Ps=2400,Ls=2401,qo=2402,ql=2500,Dm=2501,Ku=0,wa=1,so=2,Nm=3200,Um=3201;var Yl=0,Fm=1,ki="",Rt="srgb",Qt="srgb-linear",Yo="linear",pt="srgb";var Is=7680;var Cu=519,Om=512,Bm=513,km=514,Ju=515,zm=516,Hm=517,Vm=518,Gm=519,Uc=35044,$u=35048;var ju="300 es",Xn=2e3,Zo=2001;var ai=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],xp=1234567,Wo=Math.PI/180,Os=180/Math.PI;function qn(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(sn[n&255]+sn[n>>8&255]+sn[n>>16&255]+sn[n>>24&255]+"-"+sn[e&255]+sn[e>>8&255]+"-"+sn[e>>16&15|64]+sn[e>>24&255]+"-"+sn[t&63|128]+sn[t>>8&255]+"-"+sn[t>>16&255]+sn[t>>24&255]+sn[i&255]+sn[i>>8&255]+sn[i>>16&255]+sn[i>>24&255]).toLowerCase()}function je(n,e,t){return Math.max(e,Math.min(t,n))}function Qu(n,e){return(n%e+e)%e}function Bx(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function kx(n,e,t){return n!==e?(t-n)/(e-n):0}function Xo(n,e,t){return(1-t)*n+t*e}function zx(n,e,t,i){return Xo(n,e,1-Math.exp(-t*i))}function Hx(n,e=1){return e-Math.abs(Qu(n,e*2)-e)}function Vx(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Gx(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Wx(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Xx(n,e){return n+Math.random()*(e-n)}function qx(n){return n*(.5-Math.random())}function Yx(n){n!==void 0&&(xp=n);let e=xp+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Zx(n){return n*Wo}function Kx(n){return n*Os}function Jx(n){return(n&n-1)===0&&n!==0}function $x(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function jx(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Qx(n,e,t,i,s){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+i)/2),h=o((e+i)/2),u=r((e-i)/2),f=o((e-i)/2),d=r((i-e)/2),g=o((i-e)/2);switch(s){case"XYX":n.set(a*h,c*u,c*f,a*l);break;case"YZY":n.set(c*f,a*h,c*u,a*l);break;case"ZXZ":n.set(c*u,c*f,a*h,a*l);break;case"XZX":n.set(a*h,c*g,c*d,a*l);break;case"YXY":n.set(c*d,a*h,c*g,a*l);break;case"ZYZ":n.set(c*g,c*d,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Wn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function dt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var ef={DEG2RAD:Wo,RAD2DEG:Os,generateUUID:qn,clamp:je,euclideanModulo:Qu,mapLinear:Bx,inverseLerp:kx,lerp:Xo,damp:zx,pingpong:Hx,smoothstep:Vx,smootherstep:Gx,randInt:Wx,randFloat:Xx,randFloatSpread:qx,seededRandom:Yx,degToRad:Zx,radToDeg:Kx,isPowerOfTwo:Jx,ceilPowerOfTwo:$x,floorPowerOfTwo:jx,setQuaternionFromProperEuler:Qx,normalize:dt,denormalize:Wn},Ye=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(je(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(je(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Nt=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let c=i[s+0],l=i[s+1],h=i[s+2],u=i[s+3],f=r[o+0],d=r[o+1],g=r[o+2],x=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=g,e[t+3]=x;return}if(u!==x||c!==f||l!==d||h!==g){let m=1-a,p=c*f+l*d+h*g+u*x,y=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){let M=Math.sqrt(v),w=Math.atan2(M,p*y);m=Math.sin(m*w)/M,a=Math.sin(a*w)/M}let _=a*y;if(c=c*m+f*_,l=l*m+d*_,h=h*m+g*_,u=u*m+x*_,m===1-a){let M=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=M,l*=M,h*=M,u*=M}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],c=i[s+1],l=i[s+2],h=i[s+3],u=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return e[t]=a*g+h*u+c*d-l*f,e[t+1]=c*g+h*f+l*u-a*d,e[t+2]=l*g+h*d+a*f-c*u,e[t+3]=h*g-a*u-c*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(i/2),h=a(s/2),u=a(r/2),f=c(i/2),d=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"YZX":this._x=f*h*u+l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u-f*d*g;break;case"XZY":this._x=f*h*u-l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],u=t[10],f=i+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(i>a&&i>u){let d=2*Math.sqrt(1+i-a-u);this._w=(h-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>u){let d=2*Math.sqrt(1+a-i-u);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+u-i-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(je(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=i*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-i*l,this._z=r*h+o*l+i*c-s*a,this._w=o*h-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+i*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*i+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-t)*h)/l,f=Math.sin(t*h)/l;return this._w=o*u+this._w*f,this._x=i*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(yp.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(yp.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*i),h=2*(a*t-r*s),u=2*(r*i-o*t);return this.x=t+c*l+o*u-a*h,this.y=i+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this.z=je(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this.z=je(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(je(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return tu.copy(this).projectOnVector(e),this.sub(tu)}reflect(e){return this.sub(tu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(je(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},tu=new H,yp=new Nt,Ze=class n{constructor(e,t,i,s,r,o,a,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,c,l)}set(e,t,i,s,r,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=i,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],h=i[4],u=i[7],f=i[2],d=i[5],g=i[8],x=s[0],m=s[3],p=s[6],y=s[1],v=s[4],_=s[7],M=s[2],w=s[5],A=s[8];return r[0]=o*x+a*y+c*M,r[3]=o*m+a*v+c*w,r[6]=o*p+a*_+c*A,r[1]=l*x+h*y+u*M,r[4]=l*m+h*v+u*w,r[7]=l*p+h*_+u*A,r[2]=f*x+d*y+g*M,r[5]=f*m+d*v+g*w,r[8]=f*p+d*_+g*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-i*r*h+i*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=h*o-a*l,f=a*c-h*r,d=l*r-o*c,g=t*u+i*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=u*x,e[1]=(s*l-h*i)*x,e[2]=(a*i-s*o)*x,e[3]=f*x,e[4]=(h*t-s*c)*x,e[5]=(s*r-a*t)*x,e[6]=d*x,e[7]=(i*c-l*t)*x,e[8]=(o*t-i*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(nu.makeScale(e,t)),this}rotate(e){return this.premultiply(nu.makeRotation(-e)),this}translate(e,t){return this.premultiply(nu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},nu=new Ze;function tf(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Hr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Wm(){let n=Hr("canvas");return n.style.display="block",n}var _p={};function Vr(n){n in _p||(_p[n]=!0,console.warn(n))}function Xm(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var vp=new Ze().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),bp=new Ze().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ey(){let n={enabled:!0,workingColorSpace:Qt,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===pt&&(s.r=Ci(s.r),s.g=Ci(s.g),s.b=Ci(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===pt&&(s.r=Br(s.r),s.g=Br(s.g),s.b=Br(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ki?Yo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Vr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Vr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Qt]:{primaries:e,whitePoint:i,transfer:Yo,toXYZ:vp,fromXYZ:bp,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Rt},outputColorSpaceConfig:{drawingBufferColorSpace:Rt}},[Rt]:{primaries:e,whitePoint:i,transfer:pt,toXYZ:vp,fromXYZ:bp,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Rt}}}),n}var nt=ey();function Ci(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Br(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var wr,Fc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{wr===void 0&&(wr=Hr("canvas")),wr.width=e.width,wr.height=e.height;let s=wr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=wr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Hr("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ci(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Ci(t[i]/255)*255):t[i]=Ci(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},ty=0,Gr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ty++}),this.uuid=qn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(iu(s[o].image)):r.push(iu(s[o]))}else r=iu(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function iu(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Fc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var ny=0,su=new H,kt=class n extends ai{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=ri,s=ri,r=jt,o=Kn,a=In,c=Jn,l=n.DEFAULT_ANISOTROPY,h=ki){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ny++}),this.uuid=qn(),this.name="",this.source=new Gr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Ye(0,0),this.repeat=new Ye(1,1),this.center=new Ye(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ze,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(su).x}get height(){return this.source.getSize(su).y}get depth(){return this.source.getSize(su).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Hu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case rs:e.x=e.x-Math.floor(e.x);break;case ri:e.x=e.x<0?0:1;break;case kr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case rs:e.y=e.y-Math.floor(e.y);break;case ri:e.y=e.y<0?0:1;break;case kr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};kt.DEFAULT_IMAGE=null;kt.DEFAULT_MAPPING=Hu;kt.DEFAULT_ANISOTROPY=1;var ut=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,c=e.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],g=c[9],x=c[2],m=c[6],p=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(l+1)/2,_=(d+1)/2,M=(p+1)/2,w=(h+f)/4,A=(u+x)/4,R=(g+m)/4;return v>_&&v>M?v<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(v),s=w/i,r=A/i):_>M?_<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),i=w/s,r=R/s):M<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(M),i=A/r,s=R/r),this.set(i,s,r,t),this}let y=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(u-x)/y,this.z=(f-h)/y,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this.z=je(this.z,e.z,t.z),this.w=je(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this.z=je(this.z,e,t),this.w=je(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(je(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Oc=class extends ai{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:jt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new ut(0,0,e,t),this.scissorTest=!1,this.viewport=new ut(0,0,e,t);let s={width:e,height:t,depth:i.depth},r=new kt(s);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:jt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Gr(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ci=class extends Oc{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Ko=class extends kt{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=$t,this.minFilter=$t,this.wrapR=ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Bc=class extends kt{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=$t,this.minFilter=$t,this.wrapR=ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Rn=class{constructor(e=new H(1/0,1/0,1/0),t=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Hn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Hn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Hn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Hn):Hn.fromBufferAttribute(r,o),Hn.applyMatrix4(e.matrixWorld),this.expandByPoint(Hn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),cc.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),cc.copy(i.boundingBox)),cc.applyMatrix4(e.matrixWorld),this.union(cc)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Hn),Hn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Fo),lc.subVectors(this.max,Fo),Tr.subVectors(e.a,Fo),Ar.subVectors(e.b,Fo),Er.subVectors(e.c,Fo),$i.subVectors(Ar,Tr),ji.subVectors(Er,Ar),As.subVectors(Tr,Er);let t=[0,-$i.z,$i.y,0,-ji.z,ji.y,0,-As.z,As.y,$i.z,0,-$i.x,ji.z,0,-ji.x,As.z,0,-As.x,-$i.y,$i.x,0,-ji.y,ji.x,0,-As.y,As.x,0];return!ru(t,Tr,Ar,Er,lc)||(t=[1,0,0,0,1,0,0,0,1],!ru(t,Tr,Ar,Er,lc))?!1:(hc.crossVectors($i,ji),t=[hc.x,hc.y,hc.z],ru(t,Tr,Ar,Er,lc))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Hn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Hn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Si[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Si[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Si[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Si[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Si[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Si[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Si[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Si[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Si),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Si=[new H,new H,new H,new H,new H,new H,new H,new H],Hn=new H,cc=new Rn,Tr=new H,Ar=new H,Er=new H,$i=new H,ji=new H,As=new H,Fo=new H,lc=new H,hc=new H,Es=new H;function ru(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Es.fromArray(n,r);let a=s.x*Math.abs(Es.x)+s.y*Math.abs(Es.y)+s.z*Math.abs(Es.z),c=e.dot(Es),l=t.dot(Es),h=i.dot(Es);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var iy=new Rn,Oo=new H,ou=new H,xn=class{constructor(e=new H,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):iy.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Oo.subVectors(e,this.center);let t=Oo.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Oo,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ou.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Oo.copy(e.center).add(ou)),this.expandByPoint(Oo.copy(e.center).sub(ou))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},wi=new H,au=new H,uc=new H,Qi=new H,cu=new H,fc=new H,lu=new H,Bs=class{constructor(e=new H,t=new H(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,wi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=wi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(wi.copy(this.origin).addScaledVector(this.direction,t),wi.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){au.copy(e).add(t).multiplyScalar(.5),uc.copy(t).sub(e).normalize(),Qi.copy(this.origin).sub(au);let r=e.distanceTo(t)*.5,o=-this.direction.dot(uc),a=Qi.dot(this.direction),c=-Qi.dot(uc),l=Qi.lengthSq(),h=Math.abs(1-o*o),u,f,d,g;if(h>0)if(u=o*c-a,f=o*a-c,g=r*h,u>=0)if(f>=-g)if(f<=g){let x=1/h;u*=x,f*=x,d=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=g?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(au).addScaledVector(uc,f),d}intersectSphere(e,t){wi.subVectors(e.center,this.origin);let i=wi.dot(this.direction),s=wi.dot(wi)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(i=(e.min.x-f.x)*l,s=(e.max.x-f.x)*l):(i=(e.max.x-f.x)*l,s=(e.min.x-f.x)*l),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-f.z)*u,c=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,c=(e.min.z-f.z)*u),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,wi)!==null}intersectTriangle(e,t,i,s,r){cu.subVectors(t,e),fc.subVectors(i,e),lu.crossVectors(cu,fc);let o=this.direction.dot(lu),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Qi.subVectors(this.origin,e);let c=a*this.direction.dot(fc.crossVectors(Qi,fc));if(c<0)return null;let l=a*this.direction.dot(cu.cross(Qi));if(l<0||c+l>o)return null;let h=-a*Qi.dot(lu);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ke=class n{constructor(e,t,i,s,r,o,a,c,l,h,u,f,d,g,x,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,c,l,h,u,f,d,g,x,m)}set(e,t,i,s,r,o,a,c,l,h,u,f,d,g,x,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/Rr.setFromMatrixColumn(e,0).length(),r=1/Rr.setFromMatrixColumn(e,1).length(),o=1/Rr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=o*h,d=o*u,g=a*h,x=a*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=d+g*l,t[5]=f-x*l,t[9]=-a*c,t[2]=x-f*l,t[6]=g+d*l,t[10]=o*c}else if(e.order==="YXZ"){let f=c*h,d=c*u,g=l*h,x=l*u;t[0]=f+x*a,t[4]=g*a-d,t[8]=o*l,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=d*a-g,t[6]=x+f*a,t[10]=o*c}else if(e.order==="ZXY"){let f=c*h,d=c*u,g=l*h,x=l*u;t[0]=f-x*a,t[4]=-o*u,t[8]=g+d*a,t[1]=d+g*a,t[5]=o*h,t[9]=x-f*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let f=o*h,d=o*u,g=a*h,x=a*u;t[0]=c*h,t[4]=g*l-d,t[8]=f*l+x,t[1]=c*u,t[5]=x*l+f,t[9]=d*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let f=o*c,d=o*l,g=a*c,x=a*l;t[0]=c*h,t[4]=x-f*u,t[8]=g*u+d,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=d*u+g,t[10]=f-x*u}else if(e.order==="XZY"){let f=o*c,d=o*l,g=a*c,x=a*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=f*u+x,t[5]=o*h,t[9]=d*u-g,t[2]=g*u-d,t[6]=a*h,t[10]=x*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(sy,e,ry)}lookAt(e,t,i){let s=this.elements;return An.subVectors(e,t),An.lengthSq()===0&&(An.z=1),An.normalize(),es.crossVectors(i,An),es.lengthSq()===0&&(Math.abs(i.z)===1?An.x+=1e-4:An.z+=1e-4,An.normalize(),es.crossVectors(i,An)),es.normalize(),dc.crossVectors(An,es),s[0]=es.x,s[4]=dc.x,s[8]=An.x,s[1]=es.y,s[5]=dc.y,s[9]=An.y,s[2]=es.z,s[6]=dc.z,s[10]=An.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],h=i[1],u=i[5],f=i[9],d=i[13],g=i[2],x=i[6],m=i[10],p=i[14],y=i[3],v=i[7],_=i[11],M=i[15],w=s[0],A=s[4],R=s[8],b=s[12],S=s[1],I=s[5],D=s[9],L=s[13],k=s[2],O=s[6],P=s[10],V=s[14],B=s[3],q=s[7],ie=s[11],pe=s[15];return r[0]=o*w+a*S+c*k+l*B,r[4]=o*A+a*I+c*O+l*q,r[8]=o*R+a*D+c*P+l*ie,r[12]=o*b+a*L+c*V+l*pe,r[1]=h*w+u*S+f*k+d*B,r[5]=h*A+u*I+f*O+d*q,r[9]=h*R+u*D+f*P+d*ie,r[13]=h*b+u*L+f*V+d*pe,r[2]=g*w+x*S+m*k+p*B,r[6]=g*A+x*I+m*O+p*q,r[10]=g*R+x*D+m*P+p*ie,r[14]=g*b+x*L+m*V+p*pe,r[3]=y*w+v*S+_*k+M*B,r[7]=y*A+v*I+_*O+M*q,r[11]=y*R+v*D+_*P+M*ie,r[15]=y*b+v*L+_*V+M*pe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],u=e[6],f=e[10],d=e[14],g=e[3],x=e[7],m=e[11],p=e[15];return g*(+r*c*u-s*l*u-r*a*f+i*l*f+s*a*d-i*c*d)+x*(+t*c*d-t*l*f+r*o*f-s*o*d+s*l*h-r*c*h)+m*(+t*l*u-t*a*d-r*o*u+i*o*d+r*a*h-i*l*h)+p*(-s*a*h-t*c*u+t*a*f+s*o*u-i*o*f+i*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=e[9],f=e[10],d=e[11],g=e[12],x=e[13],m=e[14],p=e[15],y=u*m*l-x*f*l+x*c*d-a*m*d-u*c*p+a*f*p,v=g*f*l-h*m*l-g*c*d+o*m*d+h*c*p-o*f*p,_=h*x*l-g*u*l+g*a*d-o*x*d-h*a*p+o*u*p,M=g*u*c-h*x*c-g*a*f+o*x*f+h*a*m-o*u*m,w=t*y+i*v+s*_+r*M;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/w;return e[0]=y*A,e[1]=(x*f*r-u*m*r-x*s*d+i*m*d+u*s*p-i*f*p)*A,e[2]=(a*m*r-x*c*r+x*s*l-i*m*l-a*s*p+i*c*p)*A,e[3]=(u*c*r-a*f*r-u*s*l+i*f*l+a*s*d-i*c*d)*A,e[4]=v*A,e[5]=(h*m*r-g*f*r+g*s*d-t*m*d-h*s*p+t*f*p)*A,e[6]=(g*c*r-o*m*r-g*s*l+t*m*l+o*s*p-t*c*p)*A,e[7]=(o*f*r-h*c*r+h*s*l-t*f*l-o*s*d+t*c*d)*A,e[8]=_*A,e[9]=(g*u*r-h*x*r-g*i*d+t*x*d+h*i*p-t*u*p)*A,e[10]=(o*x*r-g*a*r+g*i*l-t*x*l-o*i*p+t*a*p)*A,e[11]=(h*a*r-o*u*r-h*i*l+t*u*l+o*i*d-t*a*d)*A,e[12]=M*A,e[13]=(h*x*s-g*u*s+g*i*f-t*x*f-h*i*m+t*u*m)*A,e[14]=(g*a*s-o*x*s-g*i*c+t*x*c+o*i*m-t*a*m)*A,e[15]=(o*u*s-h*a*s+h*i*c-t*u*c-o*i*f+t*a*f)*A,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,c=e.z,l=r*o,h=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+i,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,h=o+o,u=a+a,f=r*l,d=r*h,g=r*u,x=o*h,m=o*u,p=a*u,y=c*l,v=c*h,_=c*u,M=i.x,w=i.y,A=i.z;return s[0]=(1-(x+p))*M,s[1]=(d+_)*M,s[2]=(g-v)*M,s[3]=0,s[4]=(d-_)*w,s[5]=(1-(f+p))*w,s[6]=(m+y)*w,s[7]=0,s[8]=(g+v)*A,s[9]=(m-y)*A,s[10]=(1-(f+x))*A,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=Rr.set(s[0],s[1],s[2]).length(),o=Rr.set(s[4],s[5],s[6]).length(),a=Rr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Vn.copy(this);let l=1/r,h=1/o,u=1/a;return Vn.elements[0]*=l,Vn.elements[1]*=l,Vn.elements[2]*=l,Vn.elements[4]*=h,Vn.elements[5]*=h,Vn.elements[6]*=h,Vn.elements[8]*=u,Vn.elements[9]*=u,Vn.elements[10]*=u,t.setFromRotationMatrix(Vn),i.x=r,i.y=o,i.z=a,this}makePerspective(e,t,i,s,r,o,a=Xn,c=!1){let l=this.elements,h=2*r/(t-e),u=2*r/(i-s),f=(t+e)/(t-e),d=(i+s)/(i-s),g,x;if(c)g=r/(o-r),x=o*r/(o-r);else if(a===Xn)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Zo)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=Xn,c=!1){let l=this.elements,h=2/(t-e),u=2/(i-s),f=-(t+e)/(t-e),d=-(i+s)/(i-s),g,x;if(c)g=1/(o-r),x=o/(o-r);else if(a===Xn)g=-2/(o-r),x=-(o+r)/(o-r);else if(a===Zo)g=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Rr=new H,Vn=new Ke,sy=new H(0,0,0),ry=new H(1,1,1),es=new H,dc=new H,An=new H,Mp=new Ke,Sp=new Nt,Fn=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(je(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-je(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(je(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-je(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(je(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-je(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Mp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Mp,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Sp.setFromEuler(this),this.setFromQuaternion(Sp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Fn.DEFAULT_ORDER="XYZ";var Jo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},oy=0,wp=new H,Cr=new Nt,Ti=new Ke,pc=new H,Bo=new H,ay=new H,cy=new Nt,Tp=new H(1,0,0),Ap=new H(0,1,0),Ep=new H(0,0,1),Rp={type:"added"},ly={type:"removed"},Ir={type:"childadded",child:null},hu={type:"childremoved",child:null},xt=class n extends ai{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:oy++}),this.uuid=qn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new H,t=new Fn,i=new Nt,s=new H(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ke},normalMatrix:{value:new Ze}}),this.matrix=new Ke,this.matrixWorld=new Ke,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Jo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Cr.setFromAxisAngle(e,t),this.quaternion.multiply(Cr),this}rotateOnWorldAxis(e,t){return Cr.setFromAxisAngle(e,t),this.quaternion.premultiply(Cr),this}rotateX(e){return this.rotateOnAxis(Tp,e)}rotateY(e){return this.rotateOnAxis(Ap,e)}rotateZ(e){return this.rotateOnAxis(Ep,e)}translateOnAxis(e,t){return wp.copy(e).applyQuaternion(this.quaternion),this.position.add(wp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Tp,e)}translateY(e){return this.translateOnAxis(Ap,e)}translateZ(e){return this.translateOnAxis(Ep,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ti.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?pc.copy(e):pc.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Bo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ti.lookAt(Bo,pc,this.up):Ti.lookAt(pc,Bo,this.up),this.quaternion.setFromRotationMatrix(Ti),s&&(Ti.extractRotation(s.matrixWorld),Cr.setFromRotationMatrix(Ti),this.quaternion.premultiply(Cr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Rp),Ir.child=e,this.dispatchEvent(Ir),Ir.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ly),hu.child=e,this.dispatchEvent(hu),hu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ti.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ti.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ti),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Rp),Ir.child=e,this.dispatchEvent(Ir),Ir.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Bo,e,ay),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Bo,cy,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),d=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};xt.DEFAULT_UP=new H(0,1,0);xt.DEFAULT_MATRIX_AUTO_UPDATE=!0;xt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Gn=new H,Ai=new H,uu=new H,Ei=new H,Pr=new H,Lr=new H,Cp=new H,fu=new H,du=new H,pu=new H,mu=new ut,gu=new ut,xu=new ut,is=class n{constructor(e=new H,t=new H,i=new H){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Gn.subVectors(e,t),s.cross(Gn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Gn.subVectors(s,t),Ai.subVectors(i,t),uu.subVectors(e,t);let o=Gn.dot(Gn),a=Gn.dot(Ai),c=Gn.dot(uu),l=Ai.dot(Ai),h=Ai.dot(uu),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(l*c-a*h)*f,g=(o*h-a*c)*f;return r.set(1-d-g,g,d)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Ei)===null?!1:Ei.x>=0&&Ei.y>=0&&Ei.x+Ei.y<=1}static getInterpolation(e,t,i,s,r,o,a,c){return this.getBarycoord(e,t,i,s,Ei)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ei.x),c.addScaledVector(o,Ei.y),c.addScaledVector(a,Ei.z),c)}static getInterpolatedAttribute(e,t,i,s,r,o){return mu.setScalar(0),gu.setScalar(0),xu.setScalar(0),mu.fromBufferAttribute(e,t),gu.fromBufferAttribute(e,i),xu.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(mu,r.x),o.addScaledVector(gu,r.y),o.addScaledVector(xu,r.z),o}static isFrontFacing(e,t,i,s){return Gn.subVectors(i,t),Ai.subVectors(e,t),Gn.cross(Ai).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Gn.subVectors(this.c,this.b),Ai.subVectors(this.a,this.b),Gn.cross(Ai).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;Pr.subVectors(s,i),Lr.subVectors(r,i),fu.subVectors(e,i);let c=Pr.dot(fu),l=Lr.dot(fu);if(c<=0&&l<=0)return t.copy(i);du.subVectors(e,s);let h=Pr.dot(du),u=Lr.dot(du);if(h>=0&&u<=h)return t.copy(s);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(i).addScaledVector(Pr,o);pu.subVectors(e,r);let d=Pr.dot(pu),g=Lr.dot(pu);if(g>=0&&d<=g)return t.copy(r);let x=d*l-c*g;if(x<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(i).addScaledVector(Lr,a);let m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return Cp.subVectors(r,s),a=(u-h)/(u-h+(d-g)),t.copy(s).addScaledVector(Cp,a);let p=1/(m+x+f);return o=x*p,a=f*p,t.copy(i).addScaledVector(Pr,o).addScaledVector(Lr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},qm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ts={h:0,s:0,l:0},mc={h:0,s:0,l:0};function yu(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Ue=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Rt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,nt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=nt.workingColorSpace){return this.r=e,this.g=t,this.b=i,nt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=nt.workingColorSpace){if(e=Qu(e,1),t=je(t,0,1),i=je(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=yu(o,r,e+1/3),this.g=yu(o,r,e),this.b=yu(o,r,e-1/3)}return nt.colorSpaceToWorking(this,s),this}setStyle(e,t=Rt){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Rt){let i=qm[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ci(e.r),this.g=Ci(e.g),this.b=Ci(e.b),this}copyLinearToSRGB(e){return this.r=Br(e.r),this.g=Br(e.g),this.b=Br(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Rt){return nt.workingToColorSpace(rn.copy(this),e),Math.round(je(rn.r*255,0,255))*65536+Math.round(je(rn.g*255,0,255))*256+Math.round(je(rn.b*255,0,255))}getHexString(e=Rt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=nt.workingColorSpace){nt.workingToColorSpace(rn.copy(this),t);let i=rn.r,s=rn.g,r=rn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case i:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-i)/u+2;break;case r:c=(i-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=nt.workingColorSpace){return nt.workingToColorSpace(rn.copy(this),t),e.r=rn.r,e.g=rn.g,e.b=rn.b,e}getStyle(e=Rt){nt.workingToColorSpace(rn.copy(this),e);let t=rn.r,i=rn.g,s=rn.b;return e!==Rt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(ts),this.setHSL(ts.h+e,ts.s+t,ts.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(ts),e.getHSL(mc);let i=Xo(ts.h,mc.h,t),s=Xo(ts.s,mc.s,t),r=Xo(ts.l,mc.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},rn=new Ue;Ue.NAMES=qm;var hy=0,dn=class extends ai{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:hy++}),this.uuid=qn(),this.name="",this.type="Material",this.blending=Ds,this.side=Yn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Dc,this.blendDst=Nc,this.blendEquation=ss,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ue(0,0,0),this.blendAlpha=0,this.depthFunc=Ns,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Cu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Is,this.stencilZFail=Is,this.stencilZPass=Is,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Ds&&(i.blending=this.blending),this.side!==Yn&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Dc&&(i.blendSrc=this.blendSrc),this.blendDst!==Nc&&(i.blendDst=this.blendDst),this.blendEquation!==ss&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Ns&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Cu&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Is&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Is&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Is&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},zt=class extends dn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fn,this.combine=al,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Ft=new H,gc=new Ye,uy=0,Pt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:uy++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Uc,this.updateRanges=[],this.gpuType=On,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)gc.fromBufferAttribute(this,t),gc.applyMatrix3(e),this.setXY(t,gc.x,gc.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Ft.fromBufferAttribute(this,t),Ft.applyMatrix3(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Ft.fromBufferAttribute(this,t),Ft.applyMatrix4(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Ft.fromBufferAttribute(this,t),Ft.applyNormalMatrix(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Ft.fromBufferAttribute(this,t),Ft.transformDirection(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Wn(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=dt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Wn(t,this.array)),t}setX(e,t){return this.normalized&&(t=dt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Wn(t,this.array)),t}setY(e,t){return this.normalized&&(t=dt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Wn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=dt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Wn(t,this.array)),t}setW(e,t){return this.normalized&&(t=dt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=dt(t,this.array),i=dt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=dt(t,this.array),i=dt(i,this.array),s=dt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=dt(t,this.array),i=dt(i,this.array),s=dt(s,this.array),r=dt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Uc&&(e.usage=this.usage),e}};var $o=class extends Pt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var jo=class extends Pt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Lt=class extends Pt{constructor(e,t,i){super(new Float32Array(e),t,i)}},fy=0,Un=new Ke,_u=new xt,Dr=new H,En=new Rn,ko=new Rn,Xt=new H,Yt=class n extends ai{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:fy++}),this.uuid=qn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(tf(e)?jo:$o)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Ze().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Un.makeRotationFromQuaternion(e),this.applyMatrix4(Un),this}rotateX(e){return Un.makeRotationX(e),this.applyMatrix4(Un),this}rotateY(e){return Un.makeRotationY(e),this.applyMatrix4(Un),this}rotateZ(e){return Un.makeRotationZ(e),this.applyMatrix4(Un),this}translate(e,t,i){return Un.makeTranslation(e,t,i),this.applyMatrix4(Un),this}scale(e,t,i){return Un.makeScale(e,t,i),this.applyMatrix4(Un),this}lookAt(e){return _u.lookAt(e),_u.updateMatrix(),this.applyMatrix4(_u.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Dr).negate(),this.translate(Dr.x,Dr.y,Dr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Lt(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Rn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];En.setFromBufferAttribute(r),this.morphTargetsRelative?(Xt.addVectors(this.boundingBox.min,En.min),this.boundingBox.expandByPoint(Xt),Xt.addVectors(this.boundingBox.max,En.max),this.boundingBox.expandByPoint(Xt)):(this.boundingBox.expandByPoint(En.min),this.boundingBox.expandByPoint(En.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new xn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(e){let i=this.boundingSphere.center;if(En.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];ko.setFromBufferAttribute(a),this.morphTargetsRelative?(Xt.addVectors(En.min,ko.min),En.expandByPoint(Xt),Xt.addVectors(En.max,ko.max),En.expandByPoint(Xt)):(En.expandByPoint(ko.min),En.expandByPoint(ko.max))}En.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)Xt.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Xt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Xt.fromBufferAttribute(a,l),c&&(Dr.fromBufferAttribute(e,l),Xt.add(Dr)),s=Math.max(s,i.distanceToSquared(Xt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Pt(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let R=0;R<i.count;R++)a[R]=new H,c[R]=new H;let l=new H,h=new H,u=new H,f=new Ye,d=new Ye,g=new Ye,x=new H,m=new H;function p(R,b,S){l.fromBufferAttribute(i,R),h.fromBufferAttribute(i,b),u.fromBufferAttribute(i,S),f.fromBufferAttribute(r,R),d.fromBufferAttribute(r,b),g.fromBufferAttribute(r,S),h.sub(l),u.sub(l),d.sub(f),g.sub(f);let I=1/(d.x*g.y-g.x*d.y);isFinite(I)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(I),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(I),a[R].add(x),a[b].add(x),a[S].add(x),c[R].add(m),c[b].add(m),c[S].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let R=0,b=y.length;R<b;++R){let S=y[R],I=S.start,D=S.count;for(let L=I,k=I+D;L<k;L+=3)p(e.getX(L+0),e.getX(L+1),e.getX(L+2))}let v=new H,_=new H,M=new H,w=new H;function A(R){M.fromBufferAttribute(s,R),w.copy(M);let b=a[R];v.copy(b),v.sub(M.multiplyScalar(M.dot(b))).normalize(),_.crossVectors(w,b);let I=_.dot(c[R])<0?-1:1;o.setXYZW(R,v.x,v.y,v.z,I)}for(let R=0,b=y.length;R<b;++R){let S=y[R],I=S.start,D=S.count;for(let L=I,k=I+D;L<k;L+=3)A(e.getX(L+0)),A(e.getX(L+1)),A(e.getX(L+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Pt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let s=new H,r=new H,o=new H,a=new H,c=new H,l=new H,h=new H,u=new H;if(e)for(let f=0,d=e.count;f<d;f+=3){let g=e.getX(f+0),x=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,g),c.fromBufferAttribute(i,x),l.fromBufferAttribute(i,m),a.add(h),c.add(h),l.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(x,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Xt.fromBufferAttribute(e,t),Xt.normalize(),e.setXYZ(t,Xt.x,Xt.y,Xt.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h),d=0,g=0;for(let x=0,m=c.length;x<m;x++){a.isInterleavedBufferAttribute?d=c[x]*a.data.stride+a.offset:d=c[x]*h;for(let p=0;p<h;p++)f[g++]=l[d++]}return new Pt(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,i);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let f=l[h],d=e(f,i);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let d=l[u];h.push(d.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ip=new Ke,Rs=new Bs,xc=new xn,Pp=new H,yc=new H,_c=new H,vc=new H,vu=new H,bc=new H,Lp=new H,Mc=new H,$e=class extends xt{constructor(e=new Yt,t=new zt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){bc.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(vu.fromBufferAttribute(u,e),o?bc.addScaledVector(vu,h):bc.addScaledVector(vu.sub(t),h))}t.add(bc)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),xc.copy(i.boundingSphere),xc.applyMatrix4(r),Rs.copy(e.ray).recast(e.near),!(xc.containsPoint(Rs.origin)===!1&&(Rs.intersectSphere(xc,Pp)===null||Rs.origin.distanceToSquared(Pp)>(e.far-e.near)**2))&&(Ip.copy(r).invert(),Rs.copy(e.ray).applyMatrix4(Ip),!(i.boundingBox!==null&&Rs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Rs)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],p=o[m.materialIndex],y=Math.max(m.start,d.start),v=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let _=y,M=v;_<M;_+=3){let w=a.getX(_),A=a.getX(_+1),R=a.getX(_+2);s=Sc(this,p,e,i,l,h,u,w,A,R),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let y=a.getX(m),v=a.getX(m+1),_=a.getX(m+2);s=Sc(this,o,e,i,l,h,u,y,v,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],p=o[m.materialIndex],y=Math.max(m.start,d.start),v=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let _=y,M=v;_<M;_+=3){let w=_,A=_+1,R=_+2;s=Sc(this,p,e,i,l,h,u,w,A,R),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let y=m,v=m+1,_=m+2;s=Sc(this,o,e,i,l,h,u,y,v,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function dy(n,e,t,i,s,r,o,a){let c;if(e.side===tn?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,e.side===Yn,a),c===null)return null;Mc.copy(a),Mc.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(Mc);return l<t.near||l>t.far?null:{distance:l,point:Mc.clone(),object:n}}function Sc(n,e,t,i,s,r,o,a,c,l){n.getVertexPosition(a,yc),n.getVertexPosition(c,_c),n.getVertexPosition(l,vc);let h=dy(n,e,t,i,yc,_c,vc,Lp);if(h){let u=new H;is.getBarycoord(Lp,yc,_c,vc,u),s&&(h.uv=is.getInterpolatedAttribute(s,a,c,l,u,new Ye)),r&&(h.uv1=is.getInterpolatedAttribute(r,a,c,l,u,new Ye)),o&&(h.normal=is.getInterpolatedAttribute(o,a,c,l,u,new H),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new H,materialIndex:0};is.getNormal(yc,_c,vc,f.normal),h.face=f,h.barycoord=u}return h}var li=class n extends Yt{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],f=0,d=0;g("z","y","x",-1,-1,i,t,e,o,r,0),g("z","y","x",1,-1,i,t,-e,o,r,1),g("x","z","y",1,1,e,i,t,s,o,2),g("x","z","y",1,-1,e,i,-t,s,o,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new Lt(l,3)),this.setAttribute("normal",new Lt(h,3)),this.setAttribute("uv",new Lt(u,2));function g(x,m,p,y,v,_,M,w,A,R,b){let S=_/A,I=M/R,D=_/2,L=M/2,k=w/2,O=A+1,P=R+1,V=0,B=0,q=new H;for(let ie=0;ie<P;ie++){let pe=ie*I-L;for(let me=0;me<O;me++){let Ce=me*S-D;q[x]=Ce*y,q[m]=pe*v,q[p]=k,l.push(q.x,q.y,q.z),q[x]=0,q[m]=0,q[p]=w>0?1:-1,h.push(q.x,q.y,q.z),u.push(me/A),u.push(1-ie/R),V+=1}}for(let ie=0;ie<R;ie++)for(let pe=0;pe<A;pe++){let me=f+pe+O*ie,Ce=f+pe+O*(ie+1),Xe=f+(pe+1)+O*(ie+1),Ge=f+(pe+1)+O*ie;c.push(me,Ce,Ge),c.push(Ce,Xe,Ge),B+=6}a.addGroup(d,B,b),d+=B,f+=V}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Zs(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function an(n){let e={};for(let t=0;t<n.length;t++){let i=Zs(n[t]);for(let s in i)e[s]=i[s]}return e}function py(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function nf(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:nt.workingColorSpace}var Ym={clone:Zs,merge:an},my=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,gy=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Zn=class extends dn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=my,this.fragmentShader=gy,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Zs(e.uniforms),this.uniformsGroups=py(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},Qo=class extends xt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ke,this.projectionMatrix=new Ke,this.projectionMatrixInverse=new Ke,this.coordinateSystem=Xn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ns=new H,Dp=new Ye,Np=new Ye,qt=class extends Qo{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Os*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Wo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Os*2*Math.atan(Math.tan(Wo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){ns.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ns.x,ns.y).multiplyScalar(-e/ns.z),ns.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ns.x,ns.y).multiplyScalar(-e/ns.z)}getViewSize(e,t){return this.getViewBounds(e,Dp,Np),t.subVectors(Np,Dp)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Wo*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Nr=-90,Ur=1,kc=class extends xt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new qt(Nr,Ur,e,t);s.layers=this.layers,this.add(s);let r=new qt(Nr,Ur,e,t);r.layers=this.layers,this.add(r);let o=new qt(Nr,Ur,e,t);o.layers=this.layers,this.add(o);let a=new qt(Nr,Ur,e,t);a.layers=this.layers,this.add(a);let c=new qt(Nr,Ur,e,t);c.layers=this.layers,this.add(c);let l=new qt(Nr,Ur,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===Xn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Zo)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,o),e.setRenderTarget(i,2,s),e.render(t,a),e.setRenderTarget(i,3,s),e.render(t,c),e.setRenderTarget(i,4,s),e.render(t,l),i.texture.generateMipmaps=x,e.setRenderTarget(i,5,s),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},ea=class extends kt{constructor(e=[],t=Xs,i,s,r,o,a,c,l,h){super(e,t,i,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},zc=class extends ci{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new ea(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new li(5,5,5),r=new Zn({name:"CubemapFromEquirect",uniforms:Zs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:tn,blending:Oi});r.uniforms.tEquirect.value=t;let o=new $e(s,r),a=t.minFilter;return t.minFilter===Kn&&(t.minFilter=jt),new kc(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},Tt=class extends xt{constructor(){super(),this.isGroup=!0,this.type="Group"}},xy={type:"move"},Wr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Tt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Tt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Tt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,i),p=this._getHandJoint(l,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;l.inputState.pinching&&f>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(xy)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Tt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}};var ks=class extends xt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Fn,this.environmentIntensity=1,this.environmentRotation=new Fn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Xr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Uc,this.updateRanges=[],this.version=0,this.uuid=qn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=qn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=qn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},fn=new H,qr=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)fn.fromBufferAttribute(this,t),fn.applyMatrix4(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)fn.fromBufferAttribute(this,t),fn.applyNormalMatrix(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)fn.fromBufferAttribute(this,t),fn.transformDirection(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=Wn(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=dt(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=dt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=dt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=dt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=dt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Wn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Wn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Wn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Wn(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=dt(t,this.array),i=dt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=dt(t,this.array),i=dt(i,this.array),s=dt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=dt(t,this.array),i=dt(i,this.array),s=dt(s,this.array),r=dt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Pt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var Up=new H,Fp=new ut,Op=new ut,yy=new H,Bp=new Ke,wc=new H,bu=new xn,kp=new Ke,Mu=new Bs,ta=class extends $e{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Ru,this.bindMatrix=new Ke,this.bindMatrixInverse=new Ke,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Rn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,wc),this.boundingBox.expandByPoint(wc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new xn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,wc),this.boundingSphere.expandByPoint(wc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),bu.copy(this.boundingSphere),bu.applyMatrix4(s),e.ray.intersectsSphere(bu)!==!1&&(kp.copy(s).invert(),Mu.copy(e.ray).applyMatrix4(kp),!(this.boundingBox!==null&&Mu.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Mu)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new ut,t=this.geometry.attributes.skinWeight;for(let i=0,s=t.count;i<s;i++){e.fromBufferAttribute(t,i);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Ru?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Cm?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,s=this.geometry;Fp.fromBufferAttribute(s.attributes.skinIndex,e),Op.fromBufferAttribute(s.attributes.skinWeight,e),Up.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=Op.getComponent(r);if(o!==0){let a=Fp.getComponent(r);Bp.multiplyMatrices(i.bones[a].matrixWorld,i.boneInverses[a]),t.addScaledVector(yy.copy(Up).applyMatrix4(Bp),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},Yr=class extends xt{constructor(){super(),this.isBone=!0,this.type="Bone"}},zs=class extends kt{constructor(e=null,t=1,i=1,s,r,o,a,c,l=$t,h=$t,u,f){super(null,o,a,c,l,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},zp=new Ke,_y=new Ke,na=class n{constructor(e=[],t=[]){this.uuid=qn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new Ke)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new Ke;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:_y;zp.multiplyMatrices(a,t[r]),zp.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new zs(t,e,e,In,On);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,s=e.bones.length;i<s;i++){let r=e.bones[i],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Yr),this.bones.push(o),this.boneInverses.push(new Ke().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=i[s];e.boneInverses.push(a.toArray())}return e}},os=class extends Pt{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Fr=new Ke,Hp=new Ke,Tc=[],Vp=new Rn,vy=new Ke,zo=new $e,Ho=new xn,Ii=class extends $e{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new os(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,vy)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Rn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Fr),Vp.copy(e.boundingBox).applyMatrix4(Fr),this.boundingBox.union(Vp)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new xn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Fr),Ho.copy(e.boundingSphere).applyMatrix4(Fr),this.boundingSphere.union(Ho)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(zo.geometry=this.geometry,zo.material=this.material,zo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ho.copy(this.boundingSphere),Ho.applyMatrix4(i),e.ray.intersectsSphere(Ho)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Fr),Hp.multiplyMatrices(i,Fr),zo.matrixWorld=Hp,zo.raycast(e,Tc);for(let o=0,a=Tc.length;o<a;o++){let c=Tc[o];c.instanceId=r,c.object=this,t.push(c)}Tc.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new os(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new zs(new Float32Array(s*this.count),s,this.count,pl,On));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<i.length;l++)o+=i[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;r[c]=a,r.set(i,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Su=new H,by=new H,My=new Ze,si=class{constructor(e=new H(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Su.subVectors(i,t).cross(by.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Su),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||My.getNormalMatrix(e),s=this.coplanarPoint(Su).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Cs=new xn,Sy=new Ye(.5,.5),Ac=new H,Zr=class{constructor(e=new si,t=new si,i=new si,s=new si,r=new si,o=new si){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Xn,i=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],f=r[6],d=r[7],g=r[8],x=r[9],m=r[10],p=r[11],y=r[12],v=r[13],_=r[14],M=r[15];if(s[0].setComponents(l-o,d-h,p-g,M-y).normalize(),s[1].setComponents(l+o,d+h,p+g,M+y).normalize(),s[2].setComponents(l+a,d+u,p+x,M+v).normalize(),s[3].setComponents(l-a,d-u,p-x,M-v).normalize(),i)s[4].setComponents(c,f,m,_).normalize(),s[5].setComponents(l-c,d-f,p-m,M-_).normalize();else if(s[4].setComponents(l-c,d-f,p-m,M-_).normalize(),t===Xn)s[5].setComponents(l+c,d+f,p+m,M+_).normalize();else if(t===Zo)s[5].setComponents(c,f,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Cs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Cs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Cs)}intersectsSprite(e){Cs.center.set(0,0,0);let t=Sy.distanceTo(e.center);return Cs.radius=.7071067811865476+t,Cs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Cs)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Ac.x=s.normal.x>0?e.max.x:e.min.x,Ac.y=s.normal.y>0?e.max.y:e.min.y,Ac.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ac)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Kr=class extends dn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ue(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Hc=new H,Vc=new H,Gp=new Ke,Vo=new Bs,Ec=new xn,wu=new H,Wp=new H,Hs=class extends xt{constructor(e=new Yt,t=new Kr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)Hc.fromBufferAttribute(t,s-1),Vc.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=Hc.distanceTo(Vc);e.setAttribute("lineDistance",new Lt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ec.copy(i.boundingSphere),Ec.applyMatrix4(s),Ec.radius+=r,e.ray.intersectsSphere(Ec)===!1)return;Gp.copy(s).invert(),Vo.copy(e.ray).applyMatrix4(Gp);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=i.index,f=i.attributes.position;if(h!==null){let d=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let x=d,m=g-1;x<m;x+=l){let p=h.getX(x),y=h.getX(x+1),v=Rc(this,e,Vo,c,p,y,x);v&&t.push(v)}if(this.isLineLoop){let x=h.getX(g-1),m=h.getX(d),p=Rc(this,e,Vo,c,x,m,g-1);p&&t.push(p)}}else{let d=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let x=d,m=g-1;x<m;x+=l){let p=Rc(this,e,Vo,c,x,x+1,x);p&&t.push(p)}if(this.isLineLoop){let x=Rc(this,e,Vo,c,g-1,d,g-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Rc(n,e,t,i,s,r,o){let a=n.geometry.attributes.position;if(Hc.fromBufferAttribute(a,s),Vc.fromBufferAttribute(a,r),t.distanceSqToSegment(Hc,Vc,wu,Wp)>i)return;wu.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(wu);if(!(l<e.near||l>e.far))return{distance:l,point:Wp.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var Xp=new H,qp=new H,ia=class extends Hs{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)Xp.fromBufferAttribute(t,s),qp.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Xp.distanceTo(qp);e.setAttribute("lineDistance",new Lt(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},sa=class extends Hs{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Jr=class extends dn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ue(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Yp=new Ke,Iu=new Bs,Cc=new xn,Ic=new H,ra=class extends xt{constructor(e=new Yt,t=new Jr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Cc.copy(i.boundingSphere),Cc.applyMatrix4(s),Cc.radius+=r,e.ray.intersectsSphere(Cc)===!1)return;Yp.copy(s).invert(),Iu.copy(e.ray).applyMatrix4(Yp);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=i.index,u=i.attributes.position;if(l!==null){let f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let g=f,x=d;g<x;g++){let m=l.getX(g);Ic.fromBufferAttribute(u,m),Zp(Ic,m,c,s,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let g=f,x=d;g<x;g++)Ic.fromBufferAttribute(u,g),Zp(Ic,g,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Zp(n,e,t,i,s,r,o){let a=Iu.distanceSqToPoint(n);if(a<t){let c=new H;Iu.closestPointToPoint(n,c),c.applyMatrix4(i);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var oa=class extends kt{constructor(e,t,i,s,r,o,a,c,l){super(e,t,i,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},aa=class extends kt{constructor(e,t,i=cs,s,r,o,a=$t,c=$t,l,h=zr,u=1){if(h!==zr&&h!==io)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,s,r,o,a,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Gr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},ca=class extends kt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var $r=class n extends Yt{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],g=0,x=[],m=i/2,p=0;y(),o===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new Lt(u,3)),this.setAttribute("normal",new Lt(f,3)),this.setAttribute("uv",new Lt(d,2));function y(){let _=new H,M=new H,w=0,A=(t-e)/i;for(let R=0;R<=r;R++){let b=[],S=R/r,I=S*(t-e)+e;for(let D=0;D<=s;D++){let L=D/s,k=L*c+a,O=Math.sin(k),P=Math.cos(k);M.x=I*O,M.y=-S*i+m,M.z=I*P,u.push(M.x,M.y,M.z),_.set(O,A,P).normalize(),f.push(_.x,_.y,_.z),d.push(L,1-S),b.push(g++)}x.push(b)}for(let R=0;R<s;R++)for(let b=0;b<r;b++){let S=x[b][R],I=x[b+1][R],D=x[b+1][R+1],L=x[b][R+1];(e>0||b!==0)&&(h.push(S,I,L),w+=3),(t>0||b!==r-1)&&(h.push(I,D,L),w+=3)}l.addGroup(p,w,0),p+=w}function v(_){let M=g,w=new Ye,A=new H,R=0,b=_===!0?e:t,S=_===!0?1:-1;for(let D=1;D<=s;D++)u.push(0,m*S,0),f.push(0,S,0),d.push(.5,.5),g++;let I=g;for(let D=0;D<=s;D++){let k=D/s*c+a,O=Math.cos(k),P=Math.sin(k);A.x=b*P,A.y=m*S,A.z=b*O,u.push(A.x,A.y,A.z),f.push(0,S,0),w.x=O*.5+.5,w.y=P*.5*S+.5,d.push(w.x,w.y),g++}for(let D=0;D<s;D++){let L=M+D,k=I+D;_===!0?h.push(k,k+1,L):h.push(k+1,k,L),R+=3}l.addGroup(p,R,_===!0?1:2),p+=R}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Gc=class n extends Yt{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],o=[];a(s),l(i),h(),this.setAttribute("position",new Lt(r,3)),this.setAttribute("normal",new Lt(r.slice(),3)),this.setAttribute("uv",new Lt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let v=new H,_=new H,M=new H;for(let w=0;w<t.length;w+=3)d(t[w+0],v),d(t[w+1],_),d(t[w+2],M),c(v,_,M,y)}function c(y,v,_,M){let w=M+1,A=[];for(let R=0;R<=w;R++){A[R]=[];let b=y.clone().lerp(_,R/w),S=v.clone().lerp(_,R/w),I=w-R;for(let D=0;D<=I;D++)D===0&&R===w?A[R][D]=b:A[R][D]=b.clone().lerp(S,D/I)}for(let R=0;R<w;R++)for(let b=0;b<2*(w-R)-1;b++){let S=Math.floor(b/2);b%2===0?(f(A[R][S+1]),f(A[R+1][S]),f(A[R][S])):(f(A[R][S+1]),f(A[R+1][S+1]),f(A[R+1][S]))}}function l(y){let v=new H;for(let _=0;_<r.length;_+=3)v.x=r[_+0],v.y=r[_+1],v.z=r[_+2],v.normalize().multiplyScalar(y),r[_+0]=v.x,r[_+1]=v.y,r[_+2]=v.z}function h(){let y=new H;for(let v=0;v<r.length;v+=3){y.x=r[v+0],y.y=r[v+1],y.z=r[v+2];let _=m(y)/2/Math.PI+.5,M=p(y)/Math.PI+.5;o.push(_,1-M)}g(),u()}function u(){for(let y=0;y<o.length;y+=6){let v=o[y+0],_=o[y+2],M=o[y+4],w=Math.max(v,_,M),A=Math.min(v,_,M);w>.9&&A<.1&&(v<.2&&(o[y+0]+=1),_<.2&&(o[y+2]+=1),M<.2&&(o[y+4]+=1))}}function f(y){r.push(y.x,y.y,y.z)}function d(y,v){let _=y*3;v.x=e[_+0],v.y=e[_+1],v.z=e[_+2]}function g(){let y=new H,v=new H,_=new H,M=new H,w=new Ye,A=new Ye,R=new Ye;for(let b=0,S=0;b<r.length;b+=9,S+=6){y.set(r[b+0],r[b+1],r[b+2]),v.set(r[b+3],r[b+4],r[b+5]),_.set(r[b+6],r[b+7],r[b+8]),w.set(o[S+0],o[S+1]),A.set(o[S+2],o[S+3]),R.set(o[S+4],o[S+5]),M.copy(y).add(v).add(_).divideScalar(3);let I=m(M);x(w,S+0,y,I),x(A,S+2,v,I),x(R,S+4,_,I)}}function x(y,v,_,M){M<0&&y.x===1&&(o[v]=y.x-1),_.x===0&&_.z===0&&(o[v]=M/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}};var la=class n extends Gc{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var Pi=class n extends Yt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),c=Math.floor(s),l=a+1,h=c+1,u=e/a,f=t/c,d=[],g=[],x=[],m=[];for(let p=0;p<h;p++){let y=p*f-o;for(let v=0;v<l;v++){let _=v*u-r;g.push(_,-y,0),x.push(0,0,1),m.push(v/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let y=0;y<a;y++){let v=y+l*p,_=y+l*(p+1),M=y+1+l*(p+1),w=y+1+l*p;d.push(v,_,w),d.push(_,M,w)}this.setIndex(d),this.setAttribute("position",new Lt(g,3)),this.setAttribute("normal",new Lt(x,3)),this.setAttribute("uv",new Lt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var Vs=class n extends Yt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new H,f=new H,d=[],g=[],x=[],m=[];for(let p=0;p<=i;p++){let y=[],v=p/i,_=0;p===0&&o===0?_=.5/t:p===i&&c===Math.PI&&(_=-.5/t);for(let M=0;M<=t;M++){let w=M/t;u.x=-e*Math.cos(s+w*r)*Math.sin(o+v*a),u.y=e*Math.cos(o+v*a),u.z=e*Math.sin(s+w*r)*Math.sin(o+v*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),m.push(w+_,1-v),y.push(l++)}h.push(y)}for(let p=0;p<i;p++)for(let y=0;y<t;y++){let v=h[p][y+1],_=h[p][y],M=h[p+1][y],w=h[p+1][y+1];(p!==0||o>0)&&d.push(v,_,w),(p!==i-1||c<Math.PI)&&d.push(_,M,w)}this.setIndex(d),this.setAttribute("position",new Lt(g,3)),this.setAttribute("normal",new Lt(x,3)),this.setAttribute("uv",new Lt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var en=class extends dn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ue(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Yl,this.normalScale=new Ye(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},on=class extends en{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ye(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return je(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ue(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ue(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ue(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var ha=class extends dn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Yl,this.normalScale=new Ye(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fn,this.combine=al,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Wc=class extends dn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Nm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Xc=class extends dn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Pc(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function wy(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Ty(n){function e(s,r){return n[s]-n[r]}let t=n.length,i=new Array(t);for(let s=0;s!==t;++s)i[s]=s;return i.sort(e),i}function Kp(n,e,t){let i=n.length,s=new n.constructor(i);for(let r=0,o=0;o!==i;++r){let a=t[r]*e;for(let c=0;c!==e;++c)s[o++]=n[a+c]}return s}function Zm(n,e,t,i){let s=1,r=n[0];for(;r!==void 0&&r[i]===void 0;)r=n[s++];if(r===void 0)return;let o=r[i];if(o!==void 0)if(Array.isArray(o))do o=r[i],o!==void 0&&(e.push(r.time),t.push(...o)),r=n[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[i],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=n[s++];while(r!==void 0);else do o=r[i],o!==void 0&&(e.push(r.time),t.push(o)),r=n[s++];while(r!==void 0)}var Li=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];e:{t:{let o;n:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break t}o=t.length;break n}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=t[--i-1],e>=r)break t}o=i,i=0;break n}break e}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},qc=class extends Li{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ps,endingEnd:Ps}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Ls:r=e,a=2*t-i;break;case qo:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Ls:o=e,c=2*i-t;break;case qo:o=1,c=i+s[1]-s[0];break;default:o=e-1,c=t}let l=(i-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(i-t)/(s-t),x=g*g,m=x*g,p=-f*m+2*f*x-f*g,y=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*g+1,v=(-1-d)*m+(1.5+d)*x+.5*g,_=d*m-d*x;for(let M=0;M!==a;++M)r[M]=p*o[h+M]+y*o[l+M]+v*o[c+M]+_*o[u+M];return r}},ua=class extends Li{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(i-t)/(s-t),u=1-h;for(let f=0;f!==a;++f)r[f]=o[l+f]*u+o[c+f]*h;return r}},Yc=class extends Li{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},yn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Pc(t,this.TimeBufferType),this.values=Pc(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Pc(e.times,Array),values:Pc(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Yc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ua(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new qc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Us:t=this.InterpolantFactoryMethodDiscrete;break;case Fs:t=this.InterpolantFactoryMethodLinear;break;case Lc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Us;case this.InterpolantFactoryMethodLinear:return Fs;case this.InterpolantFactoryMethodSmooth:return Lc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&wy(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Lc,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(s)c=!0;else{let u=a*i,f=u-i,d=u+i;for(let g=0;g!==i;++g){let x=t[u+g];if(x!==t[f+g]||x!==t[d+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let u=a*i,f=o*i;for(let d=0;d!==i;++d)t[f+d]=t[u+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,c=o*i,l=0;l!==i;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};yn.prototype.ValueTypeName="";yn.prototype.TimeBufferType=Float32Array;yn.prototype.ValueBufferType=Float32Array;yn.prototype.DefaultInterpolation=Fs;var Di=class extends yn{constructor(e,t,i){super(e,t,i)}};Di.prototype.ValueTypeName="bool";Di.prototype.ValueBufferType=Array;Di.prototype.DefaultInterpolation=Us;Di.prototype.InterpolantFactoryMethodLinear=void 0;Di.prototype.InterpolantFactoryMethodSmooth=void 0;var fa=class extends yn{constructor(e,t,i,s){super(e,t,i,s)}};fa.prototype.ValueTypeName="color";var hi=class extends yn{constructor(e,t,i,s){super(e,t,i,s)}};hi.prototype.ValueTypeName="number";var Zc=class extends Li{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-t)/(s-t),l=e*a;for(let h=l+a;l!==h;l+=4)Nt.slerpFlat(r,0,o,l-a,o,l,c);return r}},ui=class extends yn{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new Zc(this.times,this.values,this.getValueSize(),e)}};ui.prototype.ValueTypeName="quaternion";ui.prototype.InterpolantFactoryMethodSmooth=void 0;var Ni=class extends yn{constructor(e,t,i){super(e,t,i)}};Ni.prototype.ValueTypeName="string";Ni.prototype.ValueBufferType=Array;Ni.prototype.DefaultInterpolation=Us;Ni.prototype.InterpolantFactoryMethodLinear=void 0;Ni.prototype.InterpolantFactoryMethodSmooth=void 0;var fi=class extends yn{constructor(e,t,i,s){super(e,t,i,s)}};fi.prototype.ValueTypeName="vector";var Gs=class{constructor(e="",t=-1,i=[],s=ql){this.name=e,this.tracks=i,this.duration=t,this.blendMode=s,this.uuid=qn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],i=e.tracks,s=1/(e.fps||1);for(let o=0,a=i.length;o!==a;++o)t.push(Ey(i[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],i=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=i.length;r!==o;++r)t.push(yn.toJSON(i[r]));return s}static CreateFromMorphTargetSequence(e,t,i,s){let r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);let h=Ty(c);c=Kp(c,1,h),l=Kp(l,1,h),!s&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new hi(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/i))}return new this(e,-1,o)}static findByName(e,t){let i=e;if(!Array.isArray(e)){let s=e;i=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<i.length;s++)if(i[s].name===t)return i[s];return null}static CreateClipsFromMorphTargetSequences(e,t,i){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){let l=e[a],h=l.name.match(r);if(h&&h.length>1){let u=h[1],f=s[u];f||(s[u]=f=[]),f.push(l)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,i));return o}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let i=function(u,f,d,g,x){if(d.length!==0){let m=[],p=[];Zm(d,m,p,g),m.length!==0&&x.push(new u(f,m,p))}},s=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let u=0;u<l.length;u++){let f=l[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let d={},g;for(g=0;g<f.length;g++)if(f[g].morphTargets)for(let x=0;x<f[g].morphTargets.length;x++)d[f[g].morphTargets[x]]=-1;for(let x in d){let m=[],p=[];for(let y=0;y!==f[g].morphTargets.length;++y){let v=f[g];m.push(v.time),p.push(v.morphTarget===x?1:0)}s.push(new hi(".morphTargetInfluence["+x+"]",m,p))}c=d.length*o}else{let d=".bones["+t[u].name+"]";i(fi,d+".position",f,"pos",s),i(ui,d+".quaternion",f,"rot",s),i(fi,d+".scale",f,"scl",s)}}return s.length===0?null:new this(r,c,s,a)}resetDuration(){let e=this.tracks,t=0;for(let i=0,s=e.length;i!==s;++i){let r=this.tracks[i];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let i=0;i<this.tracks.length;i++)e.push(this.tracks[i].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Ay(n){switch(n.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return hi;case"vector":case"vector2":case"vector3":case"vector4":return fi;case"color":return fa;case"quaternion":return ui;case"bool":case"boolean":return Di;case"string":return Ni}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+n)}function Ey(n){if(n.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Ay(n.type);if(n.times===void 0){let t=[],i=[];Zm(n.keys,t,i,"value"),n.times=t,n.values=i}return e.parse!==void 0?e.parse(n):new e(n.name,n.times,n.values,n.interpolation)}var oi={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(this.files[n]=e)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},Kc=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let d=l[u],g=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Km=new Kc,di=class{constructor(e){this.manager=e!==void 0?e:Km,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};di.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ri={},Pu=class extends Error{constructor(e,t){super(e),this.response=t}},jr=class extends di{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=oi.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Ri[e]!==void 0){Ri[e].push({onLoad:t,onProgress:i,onError:s});return}Ri[e]=[],Ri[e].push({onLoad:t,onProgress:i,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=Ri[e],u=l.body.getReader(),f=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=f?parseInt(f):0,g=d!==0,x=0,m=new ReadableStream({start(p){y();function y(){u.read().then(({done:v,value:_})=>{if(v)p.close();else{x+=_.byteLength;let M=new ProgressEvent("progress",{lengthComputable:g,loaded:x,total:d});for(let w=0,A=h.length;w<A;w++){let R=h[w];R.onProgress&&R.onProgress(M)}p.enqueue(_),y()}},v=>{p.error(v)})}}});return new Response(m)}else throw new Pu(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return l.json();default:if(a==="")return l.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return l.arrayBuffer().then(g=>d.decode(g))}}}).then(l=>{oi.add(`file:${e}`,l);let h=Ri[e];delete Ri[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onLoad&&d.onLoad(l)}}).catch(l=>{let h=Ri[e];if(h===void 0)throw this.manager.itemError(e),l;delete Ri[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onError&&d.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Or=new WeakMap,Jc=class extends di{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=oi.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let u=Or.get(o);u===void 0&&(u=[],Or.set(o,u)),u.push({onLoad:t,onError:s})}return o}let a=Hr("img");function c(){h(),t&&t(this);let u=Or.get(this)||[];for(let f=0;f<u.length;f++){let d=u[f];d.onLoad&&d.onLoad(this)}Or.delete(this),r.manager.itemEnd(e)}function l(u){h(),s&&s(u),oi.remove(`image:${e}`);let f=Or.get(this)||[];for(let d=0;d<f.length;d++){let g=f[d];g.onError&&g.onError(u)}Or.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),oi.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}};var da=class extends di{constructor(e){super(e)}load(e,t,i,s){let r=new kt,o=new Jc(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},i,s),r}},Ws=class extends xt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ue(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},pa=class extends Ws{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(xt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ue(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Tu=new Ke,Jp=new H,$p=new H,ma=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ye(512,512),this.mapType=Jn,this.map=null,this.mapPass=null,this.matrix=new Ke,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Zr,this._frameExtents=new Ye(1,1),this._viewportCount=1,this._viewports=[new ut(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;Jp.setFromMatrixPosition(e.matrixWorld),t.position.copy(Jp),$p.setFromMatrixPosition(e.target.matrixWorld),t.lookAt($p),t.updateMatrixWorld(),Tu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Tu,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Tu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Lu=class extends ma{constructor(){super(new qt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,i=Os*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(i!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=i,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},ga=class extends Ws{constructor(e,t,i=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(xt.DEFAULT_UP),this.updateMatrix(),this.target=new xt,this.distance=i,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Lu}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},jp=new Ke,Go=new H,Au=new H,Du=class extends ma{constructor(){super(new qt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ye(4,2),this._viewportCount=6,this._viewports=[new ut(2,1,1,1),new ut(0,1,1,1),new ut(3,1,1,1),new ut(1,1,1,1),new ut(3,0,1,1),new ut(1,0,1,1)],this._cubeDirections=[new H(1,0,0),new H(-1,0,0),new H(0,0,1),new H(0,0,-1),new H(0,1,0),new H(0,-1,0)],this._cubeUps=[new H(0,1,0),new H(0,1,0),new H(0,1,0),new H(0,1,0),new H(0,0,1),new H(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,s=this.matrix,r=e.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),Go.setFromMatrixPosition(e.matrixWorld),i.position.copy(Go),Au.copy(i.position),Au.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(Au),i.updateMatrixWorld(),s.makeTranslation(-Go.x,-Go.y,-Go.z),jp.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(jp,i.coordinateSystem,i.reversedDepth)}},Cn=class extends Ws{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Du}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Ui=class extends Qo{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Nu=class extends ma{constructor(){super(new Ui(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},as=class extends Ws{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(xt.DEFAULT_UP),this.updateMatrix(),this.target=new xt,this.shadow=new Nu}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Fi=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Eu=new WeakMap,xa=class extends di{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=oi.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(l=>{if(Eu.has(o)===!0)s&&s(Eu.get(o)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(l),r.manager.itemEnd(e),l});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return oi.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),Eu.set(c,l),oi.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});oi.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var $c=class extends qt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var jc=class{constructor(e,t,i){this.binding=e,this.valueSize=i;let s,r,o;switch(t){case"quaternion":s=this._slerp,r=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(i*6),this._workIndex=5;break;case"string":case"bool":s=this._select,r=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(i*5);break;default:s=this._lerp,r=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(i*5)}this._mixBufferRegion=s,this._mixBufferRegionAdditive=r,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let i=this.buffer,s=this.valueSize,r=e*s+s,o=this.cumulativeWeight;if(o===0){for(let a=0;a!==s;++a)i[r+a]=i[a];o=t}else{o+=t;let a=t/o;this._mixBufferRegion(i,r,0,a,s)}this.cumulativeWeight=o}accumulateAdditive(e){let t=this.buffer,i=this.valueSize,s=i*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,s,0,e,i),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,i=this.buffer,s=e*t+t,r=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let c=t*this._origIndex;this._mixBufferRegion(i,s,c,1-r,t)}o>0&&this._mixBufferRegionAdditive(i,s,this._addIndex*t,1,t);for(let c=t,l=t+t;c!==l;++c)if(i[c]!==i[c+t]){a.setValue(i,s);break}}saveOriginalState(){let e=this.binding,t=this.buffer,i=this.valueSize,s=i*this._origIndex;e.getValue(t,s);for(let r=i,o=s;r!==o;++r)t[r]=t[s+r%i];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let i=e;i<t;i++)this.buffer[i]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let i=0;i<this.valueSize;i++)this.buffer[t+i]=this.buffer[e+i]}_select(e,t,i,s,r){if(s>=.5)for(let o=0;o!==r;++o)e[t+o]=e[i+o]}_slerp(e,t,i,s){Nt.slerpFlat(e,t,e,t,e,i,s)}_slerpAdditive(e,t,i,s,r){let o=this._workIndex*r;Nt.multiplyQuaternionsFlat(e,o,e,t,e,i),Nt.slerpFlat(e,t,e,t,e,o,s)}_lerp(e,t,i,s,r){let o=1-s;for(let a=0;a!==r;++a){let c=t+a;e[c]=e[c]*o+e[i+a]*s}}_lerpAdditive(e,t,i,s,r){for(let o=0;o!==r;++o){let a=t+o;e[a]=e[a]+e[i+o]*s}}},sf="\\[\\]\\.:\\/",Ry=new RegExp("["+sf+"]","g"),rf="[^"+sf+"]",Cy="[^"+sf.replace("\\.","")+"]",Iy=/((?:WC+[\/:])*)/.source.replace("WC",rf),Py=/(WCOD+)?/.source.replace("WCOD",Cy),Ly=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",rf),Dy=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",rf),Ny=new RegExp("^"+Iy+Py+Ly+Dy+"$"),Uy=["material","materials","bones","map"],Uu=class{constructor(e,t,i){let s=i||gt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},gt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Ry,"")}static parseTrackName(e){let t=Ny.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Uy.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=i(a.children);if(c)return c}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};gt.Composite=Uu;gt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};gt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};gt.prototype.GetterByBindingType=[gt.prototype._getValue_direct,gt.prototype._getValue_array,gt.prototype._getValue_arrayElement,gt.prototype._getValue_toArray];gt.prototype.SetterByBindingTypeAndVersioning=[[gt.prototype._setValue_direct,gt.prototype._setValue_direct_setNeedsUpdate,gt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_array,gt.prototype._setValue_array_setNeedsUpdate,gt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_arrayElement,gt.prototype._setValue_arrayElement_setNeedsUpdate,gt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_fromArray,gt.prototype._setValue_fromArray_setNeedsUpdate,gt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Qc=class{constructor(e,t,i=null,s=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=i,this.blendMode=s;let r=t.tracks,o=r.length,a=new Array(o),c={endingStart:Ps,endingEnd:Ps};for(let l=0;l!==o;++l){let h=r[l].createInterpolant(null);a[l]=h,h.settings=c}this._interpolantSettings=c,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=Pm,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,i=!1){if(e.fadeOut(t),this.fadeIn(t),i===!0){let s=this._clip.duration,r=e._clip.duration,o=r/s,a=s/r;e.warp(1,o,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,i=!1){return e.crossFadeFrom(this,t,i)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,i){let s=this._mixer,r=s.time,o=this.timeScale,a=this._timeScaleInterpolant;a===null&&(a=s._lendControlInterpolant(),this._timeScaleInterpolant=a);let c=a.parameterPositions,l=a.sampleValues;return c[0]=r,c[1]=r+i,l[0]=e/o,l[1]=t/o,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,i,s){if(!this.enabled){this._updateWeight(e);return}let r=this._startTime;if(r!==null){let c=(e-r)*i;c<0||i===0?t=0:(this._startTime=null,t=i*c)}t*=this._updateTimeScale(e);let o=this._updateTime(t),a=this._updateWeight(e);if(a>0){let c=this._interpolants,l=this._propertyBindings;switch(this.blendMode){case Dm:for(let h=0,u=c.length;h!==u;++h)c[h].evaluate(o),l[h].accumulateAdditive(a);break;case ql:default:for(let h=0,u=c.length;h!==u;++h)c[h].evaluate(o),l[h].accumulate(s,a)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let i=this._weightInterpolant;if(i!==null){let s=i.evaluate(e)[0];t*=s,e>i.parameterPositions[1]&&(this.stopFading(),s===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let i=this._timeScaleInterpolant;if(i!==null){let s=i.evaluate(e)[0];t*=s,e>i.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t)}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,i=this.loop,s=this.time+e,r=this._loopCount,o=i===Lm;if(e===0)return r===-1?s:o&&(r&1)===1?t-s:s;if(i===Im){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(s>=t)s=t;else if(s<0)s=0;else{this.time=s;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),s>=t||s<0){let a=Math.floor(s/t);s-=t*a,r+=Math.abs(a);let c=this.repetitions-r;if(c<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,s=e>0?t:0,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(c===1){let l=e<0;this._setEndings(l,!l,o)}else this._setEndings(!1,!1,o);this._loopCount=r,this.time=s,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this.time=s;if(o&&(r&1)===1)return t-s}return s}_setEndings(e,t,i){let s=this._interpolantSettings;i?(s.endingStart=Ls,s.endingEnd=Ls):(e?s.endingStart=this.zeroSlopeAtStart?Ls:Ps:s.endingStart=qo,t?s.endingEnd=this.zeroSlopeAtEnd?Ls:Ps:s.endingEnd=qo)}_scheduleFading(e,t,i){let s=this._mixer,r=s.time,o=this._weightInterpolant;o===null&&(o=s._lendControlInterpolant(),this._weightInterpolant=o);let a=o.parameterPositions,c=o.sampleValues;return a[0]=r,c[0]=t,a[1]=r+e,c[1]=i,this}},Fy=new Float32Array(1),ya=class extends ai{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(e,t){let i=e._localRoot||this._root,s=e._clip.tracks,r=s.length,o=e._propertyBindings,a=e._interpolants,c=i.uuid,l=this._bindingsByRootAndName,h=l[c];h===void 0&&(h={},l[c]=h);for(let u=0;u!==r;++u){let f=s[u],d=f.name,g=h[d];if(g!==void 0)++g.referenceCount,o[u]=g;else{if(g=o[u],g!==void 0){g._cacheIndex===null&&(++g.referenceCount,this._addInactiveBinding(g,c,d));continue}let x=t&&t._propertyBindings[u].binding.parsedPath;g=new jc(gt.create(i,d,x),f.ValueTypeName,f.getValueSize()),++g.referenceCount,this._addInactiveBinding(g,c,d),o[u]=g}a[u].resultBuffer=g.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let i=(e._localRoot||this._root).uuid,s=e._clip.uuid,r=this._actionsByClip[s];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,s,i)}let t=e._propertyBindings;for(let i=0,s=t.length;i!==s;++i){let r=t[i];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let i=0,s=t.length;i!==s;++i){let r=t[i];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,i){let s=this._actions,r=this._actionsByClip,o=r[t];if(o===void 0)o={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,r[t]=o;else{let a=o.knownActions;e._byClipCacheIndex=a.length,a.push(e)}e._cacheIndex=s.length,s.push(e),o.actionByRoot[i]=e}_removeInactiveAction(e){let t=this._actions,i=t[t.length-1],s=e._cacheIndex;i._cacheIndex=s,t[s]=i,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,o=this._actionsByClip,a=o[r],c=a.knownActions,l=c[c.length-1],h=e._byClipCacheIndex;l._byClipCacheIndex=h,c[h]=l,c.pop(),e._byClipCacheIndex=null;let u=a.actionByRoot,f=(e._localRoot||this._root).uuid;delete u[f],c.length===0&&delete o[r],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let i=0,s=t.length;i!==s;++i){let r=t[i];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,i=e._cacheIndex,s=this._nActiveActions++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=i,t[i]=r}_takeBackAction(e){let t=this._actions,i=e._cacheIndex,s=--this._nActiveActions,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=i,t[i]=r}_addInactiveBinding(e,t,i){let s=this._bindingsByRootAndName,r=this._bindings,o=s[t];o===void 0&&(o={},s[t]=o),o[i]=e,e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,i=e.binding,s=i.rootNode.uuid,r=i.path,o=this._bindingsByRootAndName,a=o[s],c=t[t.length-1],l=e._cacheIndex;c._cacheIndex=l,t[l]=c,t.pop(),delete a[r],Object.keys(a).length===0&&delete o[s]}_lendBinding(e){let t=this._bindings,i=e._cacheIndex,s=this._nActiveBindings++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=i,t[i]=r}_takeBackBinding(e){let t=this._bindings,i=e._cacheIndex,s=--this._nActiveBindings,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=i,t[i]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,i=e[t];return i===void 0&&(i=new ua(new Float32Array(2),new Float32Array(2),1,Fy),i.__cacheIndex=t,e[t]=i),i}_takeBackControlInterpolant(e){let t=this._controlInterpolants,i=e.__cacheIndex,s=--this._nActiveControlInterpolants,r=t[s];e.__cacheIndex=s,t[s]=e,r.__cacheIndex=i,t[i]=r}clipAction(e,t,i){let s=t||this._root,r=s.uuid,o=typeof e=="string"?Gs.findByName(s,e):e,a=o!==null?o.uuid:e,c=this._actionsByClip[a],l=null;if(i===void 0&&(o!==null?i=o.blendMode:i=ql),c!==void 0){let u=c.actionByRoot[r];if(u!==void 0&&u.blendMode===i)return u;l=c.knownActions[0],o===null&&(o=l._clip)}if(o===null)return null;let h=new Qc(this,o,t,i);return this._bindAction(h,l),this._addInactiveAction(h,a,r),h}existingAction(e,t){let i=t||this._root,s=i.uuid,r=typeof e=="string"?Gs.findByName(i,e):e,o=r?r.uuid:e,a=this._actionsByClip[o];return a!==void 0&&a.actionByRoot[s]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let i=t-1;i>=0;--i)e[i].stop();return this}update(e){e*=this.timeScale;let t=this._actions,i=this._nActiveActions,s=this.time+=e,r=Math.sign(e),o=this._accuIndex^=1;for(let l=0;l!==i;++l)t[l]._update(s,e,r,o);let a=this._bindings,c=this._nActiveBindings;for(let l=0;l!==c;++l)a[l].apply(o);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,i=e.uuid,s=this._actionsByClip,r=s[i];if(r!==void 0){let o=r.knownActions;for(let a=0,c=o.length;a!==c;++a){let l=o[a];this._deactivateAction(l);let h=l._cacheIndex,u=t[t.length-1];l._cacheIndex=null,l._byClipCacheIndex=null,u._cacheIndex=h,t[h]=u,t.pop(),this._removeInactiveBindingsForAction(l)}delete s[i]}}uncacheRoot(e){let t=e.uuid,i=this._actionsByClip;for(let o in i){let a=i[o].actionByRoot,c=a[t];c!==void 0&&(this._deactivateAction(c),this._removeInactiveAction(c))}let s=this._bindingsByRootAndName,r=s[t];if(r!==void 0)for(let o in r){let a=r[o];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(e,t){let i=this.existingAction(e,t);i!==null&&(this._deactivateAction(i),this._removeInactiveAction(i))}};function of(n,e,t,i){let s=Oy(i);switch(t){case qu:return n*e;case pl:return n*e/s.components*s.byteLength;case ml:return n*e/s.components*s.byteLength;case Zu:return n*e*2/s.components*s.byteLength;case gl:return n*e*2/s.components*s.byteLength;case Yu:return n*e*3/s.components*s.byteLength;case In:return n*e*4/s.components*s.byteLength;case xl:return n*e*4/s.components*s.byteLength;case va:case ba:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ma:case Sa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case _l:case bl:return Math.max(n,16)*Math.max(e,8)/4;case yl:case vl:return Math.max(n,8)*Math.max(e,8)/2;case Ml:case Sl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case wl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Tl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Al:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case El:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Rl:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Cl:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Il:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Pl:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Ll:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Dl:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Nl:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Ul:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Fl:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Ol:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Bl:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case kl:case zl:case Hl:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Vl:case Gl:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Wl:case Xl:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Oy(n){switch(n){case Jn:case Vu:return{byteLength:1,components:1};case eo:case Gu:case to:return{byteLength:2,components:1};case fl:case dl:return{byteLength:2,components:4};case cs:case ul:case On:return{byteLength:4,components:1};case Wu:case Xu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function _g(){let n=null,e=!1,t=null,i=null;function s(r,o){t(r,o),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function ky(n){let e=new WeakMap;function t(a,c){let l=a.array,h=a.usage,u=l.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=n.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=n.SHORT;else if(l instanceof Uint32Array)d=n.UNSIGNED_INT;else if(l instanceof Int32Array)d=n.INT;else if(l instanceof Int8Array)d=n.BYTE;else if(l instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,c,l){let h=c.array,u=c.updateRanges;if(n.bindBuffer(l,a),u.length===0)n.bufferSubData(l,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){let g=u[f],x=u[d];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){let x=u[d];n.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(n.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var zy=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Hy=`#ifdef USE_ALPHAHASH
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
#endif`,Vy=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Gy=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Wy=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Xy=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,qy=`#ifdef USE_AOMAP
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
#endif`,Yy=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Zy=`#ifdef USE_BATCHING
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
#endif`,Ky=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Jy=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,$y=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,jy=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Qy=`#ifdef USE_IRIDESCENCE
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
#endif`,e_=`#ifdef USE_BUMPMAP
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
#endif`,t_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,n_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,i_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,s_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,r_=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,o_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,a_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,c_=`#if defined( USE_COLOR_ALPHA )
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
#endif`,l_=`#define PI 3.141592653589793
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
} // validated`,h_=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,u_=`vec3 transformedNormal = objectNormal;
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
#endif`,f_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,d_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,p_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,m_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,g_="gl_FragColor = linearToOutputTexel( gl_FragColor );",x_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,y_=`#ifdef USE_ENVMAP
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
#endif`,__=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,v_=`#ifdef USE_ENVMAP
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
#endif`,b_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,M_=`#ifdef USE_ENVMAP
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
#endif`,S_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,w_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,T_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,A_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,E_=`#ifdef USE_GRADIENTMAP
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
}`,R_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,C_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,I_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,P_=`uniform bool receiveShadow;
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
#endif`,L_=`#ifdef USE_ENVMAP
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
#endif`,D_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,N_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,U_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,F_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,O_=`PhysicalMaterial material;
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
#endif`,B_=`struct PhysicalMaterial {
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
}`,k_=`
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
#endif`,z_=`#if defined( RE_IndirectDiffuse )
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
#endif`,H_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,V_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,G_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,W_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,X_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,q_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Y_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Z_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,K_=`#if defined( USE_POINTS_UV )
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
#endif`,J_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,$_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,j_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Q_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ev=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,tv=`#ifdef USE_MORPHTARGETS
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
#endif`,nv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,iv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,sv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,rv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ov=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,av=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,cv=`#ifdef USE_NORMALMAP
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
#endif`,lv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,hv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,uv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,fv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,dv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,pv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,mv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,gv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,xv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,yv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,_v=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,vv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,bv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Mv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Sv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,wv=`float getShadowMask() {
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
}`,Tv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Av=`#ifdef USE_SKINNING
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
#endif`,Ev=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Rv=`#ifdef USE_SKINNING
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
#endif`,Cv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Iv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Pv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Lv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Dv=`#ifdef USE_TRANSMISSION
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
#endif`,Nv=`#ifdef USE_TRANSMISSION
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
#endif`,Uv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ov=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,kv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,zv=`uniform sampler2D t2D;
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
}`,Hv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Vv=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Gv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Wv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xv=`#include <common>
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
}`,qv=`#if DEPTH_PACKING == 3200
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
}`,Yv=`#define DISTANCE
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
}`,Zv=`#define DISTANCE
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
}`,Kv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Jv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$v=`uniform float scale;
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
}`,jv=`uniform vec3 diffuse;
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
}`,Qv=`#include <common>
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
}`,e1=`uniform vec3 diffuse;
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
}`,t1=`#define LAMBERT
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
}`,n1=`#define LAMBERT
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
}`,i1=`#define MATCAP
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
}`,s1=`#define MATCAP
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
}`,r1=`#define NORMAL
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
}`,o1=`#define NORMAL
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
}`,a1=`#define PHONG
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
}`,c1=`#define PHONG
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
}`,l1=`#define STANDARD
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
}`,h1=`#define STANDARD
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
}`,u1=`#define TOON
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
}`,f1=`#define TOON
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
}`,d1=`uniform float size;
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
}`,p1=`uniform vec3 diffuse;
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
}`,m1=`#include <common>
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
}`,g1=`uniform vec3 color;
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
}`,x1=`uniform float rotation;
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
}`,y1=`uniform vec3 diffuse;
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
}`,Je={alphahash_fragment:zy,alphahash_pars_fragment:Hy,alphamap_fragment:Vy,alphamap_pars_fragment:Gy,alphatest_fragment:Wy,alphatest_pars_fragment:Xy,aomap_fragment:qy,aomap_pars_fragment:Yy,batching_pars_vertex:Zy,batching_vertex:Ky,begin_vertex:Jy,beginnormal_vertex:$y,bsdfs:jy,iridescence_fragment:Qy,bumpmap_pars_fragment:e_,clipping_planes_fragment:t_,clipping_planes_pars_fragment:n_,clipping_planes_pars_vertex:i_,clipping_planes_vertex:s_,color_fragment:r_,color_pars_fragment:o_,color_pars_vertex:a_,color_vertex:c_,common:l_,cube_uv_reflection_fragment:h_,defaultnormal_vertex:u_,displacementmap_pars_vertex:f_,displacementmap_vertex:d_,emissivemap_fragment:p_,emissivemap_pars_fragment:m_,colorspace_fragment:g_,colorspace_pars_fragment:x_,envmap_fragment:y_,envmap_common_pars_fragment:__,envmap_pars_fragment:v_,envmap_pars_vertex:b_,envmap_physical_pars_fragment:L_,envmap_vertex:M_,fog_vertex:S_,fog_pars_vertex:w_,fog_fragment:T_,fog_pars_fragment:A_,gradientmap_pars_fragment:E_,lightmap_pars_fragment:R_,lights_lambert_fragment:C_,lights_lambert_pars_fragment:I_,lights_pars_begin:P_,lights_toon_fragment:D_,lights_toon_pars_fragment:N_,lights_phong_fragment:U_,lights_phong_pars_fragment:F_,lights_physical_fragment:O_,lights_physical_pars_fragment:B_,lights_fragment_begin:k_,lights_fragment_maps:z_,lights_fragment_end:H_,logdepthbuf_fragment:V_,logdepthbuf_pars_fragment:G_,logdepthbuf_pars_vertex:W_,logdepthbuf_vertex:X_,map_fragment:q_,map_pars_fragment:Y_,map_particle_fragment:Z_,map_particle_pars_fragment:K_,metalnessmap_fragment:J_,metalnessmap_pars_fragment:$_,morphinstance_vertex:j_,morphcolor_vertex:Q_,morphnormal_vertex:ev,morphtarget_pars_vertex:tv,morphtarget_vertex:nv,normal_fragment_begin:iv,normal_fragment_maps:sv,normal_pars_fragment:rv,normal_pars_vertex:ov,normal_vertex:av,normalmap_pars_fragment:cv,clearcoat_normal_fragment_begin:lv,clearcoat_normal_fragment_maps:hv,clearcoat_pars_fragment:uv,iridescence_pars_fragment:fv,opaque_fragment:dv,packing:pv,premultiplied_alpha_fragment:mv,project_vertex:gv,dithering_fragment:xv,dithering_pars_fragment:yv,roughnessmap_fragment:_v,roughnessmap_pars_fragment:vv,shadowmap_pars_fragment:bv,shadowmap_pars_vertex:Mv,shadowmap_vertex:Sv,shadowmask_pars_fragment:wv,skinbase_vertex:Tv,skinning_pars_vertex:Av,skinning_vertex:Ev,skinnormal_vertex:Rv,specularmap_fragment:Cv,specularmap_pars_fragment:Iv,tonemapping_fragment:Pv,tonemapping_pars_fragment:Lv,transmission_fragment:Dv,transmission_pars_fragment:Nv,uv_pars_fragment:Uv,uv_pars_vertex:Fv,uv_vertex:Ov,worldpos_vertex:Bv,background_vert:kv,background_frag:zv,backgroundCube_vert:Hv,backgroundCube_frag:Vv,cube_vert:Gv,cube_frag:Wv,depth_vert:Xv,depth_frag:qv,distanceRGBA_vert:Yv,distanceRGBA_frag:Zv,equirect_vert:Kv,equirect_frag:Jv,linedashed_vert:$v,linedashed_frag:jv,meshbasic_vert:Qv,meshbasic_frag:e1,meshlambert_vert:t1,meshlambert_frag:n1,meshmatcap_vert:i1,meshmatcap_frag:s1,meshnormal_vert:r1,meshnormal_frag:o1,meshphong_vert:a1,meshphong_frag:c1,meshphysical_vert:l1,meshphysical_frag:h1,meshtoon_vert:u1,meshtoon_frag:f1,points_vert:d1,points_frag:p1,shadow_vert:m1,shadow_frag:g1,sprite_vert:x1,sprite_frag:y1},ve={common:{diffuse:{value:new Ue(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ze}},envmap:{envMap:{value:null},envMapRotation:{value:new Ze},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ze},normalScale:{value:new Ye(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ue(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ue(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0},uvTransform:{value:new Ze}},sprite:{diffuse:{value:new Ue(16777215)},opacity:{value:1},center:{value:new Ye(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}}},mi={basic:{uniforms:an([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.fog]),vertexShader:Je.meshbasic_vert,fragmentShader:Je.meshbasic_frag},lambert:{uniforms:an([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new Ue(0)}}]),vertexShader:Je.meshlambert_vert,fragmentShader:Je.meshlambert_frag},phong:{uniforms:an([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new Ue(0)},specular:{value:new Ue(1118481)},shininess:{value:30}}]),vertexShader:Je.meshphong_vert,fragmentShader:Je.meshphong_frag},standard:{uniforms:an([ve.common,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.roughnessmap,ve.metalnessmap,ve.fog,ve.lights,{emissive:{value:new Ue(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag},toon:{uniforms:an([ve.common,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.gradientmap,ve.fog,ve.lights,{emissive:{value:new Ue(0)}}]),vertexShader:Je.meshtoon_vert,fragmentShader:Je.meshtoon_frag},matcap:{uniforms:an([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,{matcap:{value:null}}]),vertexShader:Je.meshmatcap_vert,fragmentShader:Je.meshmatcap_frag},points:{uniforms:an([ve.points,ve.fog]),vertexShader:Je.points_vert,fragmentShader:Je.points_frag},dashed:{uniforms:an([ve.common,ve.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Je.linedashed_vert,fragmentShader:Je.linedashed_frag},depth:{uniforms:an([ve.common,ve.displacementmap]),vertexShader:Je.depth_vert,fragmentShader:Je.depth_frag},normal:{uniforms:an([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,{opacity:{value:1}}]),vertexShader:Je.meshnormal_vert,fragmentShader:Je.meshnormal_frag},sprite:{uniforms:an([ve.sprite,ve.fog]),vertexShader:Je.sprite_vert,fragmentShader:Je.sprite_frag},background:{uniforms:{uvTransform:{value:new Ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Je.background_vert,fragmentShader:Je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ze}},vertexShader:Je.backgroundCube_vert,fragmentShader:Je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Je.cube_vert,fragmentShader:Je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Je.equirect_vert,fragmentShader:Je.equirect_frag},distanceRGBA:{uniforms:an([ve.common,ve.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Je.distanceRGBA_vert,fragmentShader:Je.distanceRGBA_frag},shadow:{uniforms:an([ve.lights,ve.fog,{color:{value:new Ue(0)},opacity:{value:1}}]),vertexShader:Je.shadow_vert,fragmentShader:Je.shadow_frag}};mi.physical={uniforms:an([mi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ze},clearcoatNormalScale:{value:new Ye(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ze},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ze},sheen:{value:0},sheenColor:{value:new Ue(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ze},transmissionSamplerSize:{value:new Ye},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ze},attenuationDistance:{value:0},attenuationColor:{value:new Ue(0)},specularColor:{value:new Ue(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ze},anisotropyVector:{value:new Ye},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ze}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag};var Zl={r:0,b:0,g:0},Ks=new Fn,_1=new Ke;function v1(n,e,t,i,s,r,o){let a=new Ue(0),c=r===!0?0:1,l,h,u=null,f=0,d=null;function g(v){let _=v.isScene===!0?v.background:null;return _&&_.isTexture&&(_=(v.backgroundBlurriness>0?t:e).get(_)),_}function x(v){let _=!1,M=g(v);M===null?p(a,c):M&&M.isColor&&(p(M,1),_=!0);let w=n.xr.getEnvironmentBlendMode();w==="additive"?i.buffers.color.setClear(0,0,0,1,o):w==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||_)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(v,_){let M=g(_);M&&(M.isCubeTexture||M.mapping===_a)?(h===void 0&&(h=new $e(new li(1,1,1),new Zn({name:"BackgroundCubeMaterial",uniforms:Zs(mi.backgroundCube.uniforms),vertexShader:mi.backgroundCube.vertexShader,fragmentShader:mi.backgroundCube.fragmentShader,side:tn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,A,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Ks.copy(_.backgroundRotation),Ks.x*=-1,Ks.y*=-1,Ks.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Ks.y*=-1,Ks.z*=-1),h.material.uniforms.envMap.value=M,h.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(_1.makeRotationFromEuler(Ks)),h.material.toneMapped=nt.getTransfer(M.colorSpace)!==pt,(u!==M||f!==M.version||d!==n.toneMapping)&&(h.material.needsUpdate=!0,u=M,f=M.version,d=n.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new $e(new Pi(2,2),new Zn({name:"BackgroundMaterial",uniforms:Zs(mi.background.uniforms),vertexShader:mi.background.vertexShader,fragmentShader:mi.background.fragmentShader,side:Yn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=nt.getTransfer(M.colorSpace)!==pt,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||f!==M.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,u=M,f=M.version,d=n.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function p(v,_){v.getRGB(Zl,nf(n)),i.buffers.color.setClear(Zl.r,Zl.g,Zl.b,_,o)}function y(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,_=1){a.set(v),c=_,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,p(a,c)},render:x,addToRenderList:m,dispose:y}}function b1(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,o=!1;function a(S,I,D,L,k){let O=!1,P=u(L,D,I);r!==P&&(r=P,l(r.object)),O=d(S,L,D,k),O&&g(S,L,D,k),k!==null&&e.update(k,n.ELEMENT_ARRAY_BUFFER),(O||o)&&(o=!1,_(S,I,D,L),k!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function c(){return n.createVertexArray()}function l(S){return n.bindVertexArray(S)}function h(S){return n.deleteVertexArray(S)}function u(S,I,D){let L=D.wireframe===!0,k=i[S.id];k===void 0&&(k={},i[S.id]=k);let O=k[I.id];O===void 0&&(O={},k[I.id]=O);let P=O[L];return P===void 0&&(P=f(c()),O[L]=P),P}function f(S){let I=[],D=[],L=[];for(let k=0;k<t;k++)I[k]=0,D[k]=0,L[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:D,attributeDivisors:L,object:S,attributes:{},index:null}}function d(S,I,D,L){let k=r.attributes,O=I.attributes,P=0,V=D.getAttributes();for(let B in V)if(V[B].location>=0){let ie=k[B],pe=O[B];if(pe===void 0&&(B==="instanceMatrix"&&S.instanceMatrix&&(pe=S.instanceMatrix),B==="instanceColor"&&S.instanceColor&&(pe=S.instanceColor)),ie===void 0||ie.attribute!==pe||pe&&ie.data!==pe.data)return!0;P++}return r.attributesNum!==P||r.index!==L}function g(S,I,D,L){let k={},O=I.attributes,P=0,V=D.getAttributes();for(let B in V)if(V[B].location>=0){let ie=O[B];ie===void 0&&(B==="instanceMatrix"&&S.instanceMatrix&&(ie=S.instanceMatrix),B==="instanceColor"&&S.instanceColor&&(ie=S.instanceColor));let pe={};pe.attribute=ie,ie&&ie.data&&(pe.data=ie.data),k[B]=pe,P++}r.attributes=k,r.attributesNum=P,r.index=L}function x(){let S=r.newAttributes;for(let I=0,D=S.length;I<D;I++)S[I]=0}function m(S){p(S,0)}function p(S,I){let D=r.newAttributes,L=r.enabledAttributes,k=r.attributeDivisors;D[S]=1,L[S]===0&&(n.enableVertexAttribArray(S),L[S]=1),k[S]!==I&&(n.vertexAttribDivisor(S,I),k[S]=I)}function y(){let S=r.newAttributes,I=r.enabledAttributes;for(let D=0,L=I.length;D<L;D++)I[D]!==S[D]&&(n.disableVertexAttribArray(D),I[D]=0)}function v(S,I,D,L,k,O,P){P===!0?n.vertexAttribIPointer(S,I,D,k,O):n.vertexAttribPointer(S,I,D,L,k,O)}function _(S,I,D,L){x();let k=L.attributes,O=D.getAttributes(),P=I.defaultAttributeValues;for(let V in O){let B=O[V];if(B.location>=0){let q=k[V];if(q===void 0&&(V==="instanceMatrix"&&S.instanceMatrix&&(q=S.instanceMatrix),V==="instanceColor"&&S.instanceColor&&(q=S.instanceColor)),q!==void 0){let ie=q.normalized,pe=q.itemSize,me=e.get(q);if(me===void 0)continue;let Ce=me.buffer,Xe=me.type,Ge=me.bytesPerElement,Q=Xe===n.INT||Xe===n.UNSIGNED_INT||q.gpuType===ul;if(q.isInterleavedBufferAttribute){let ee=q.data,he=ee.stride,Ae=q.offset;if(ee.isInstancedInterleavedBuffer){for(let ue=0;ue<B.locationSize;ue++)p(B.location+ue,ee.meshPerAttribute);S.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let ue=0;ue<B.locationSize;ue++)m(B.location+ue);n.bindBuffer(n.ARRAY_BUFFER,Ce);for(let ue=0;ue<B.locationSize;ue++)v(B.location+ue,pe/B.locationSize,Xe,ie,he*Ge,(Ae+pe/B.locationSize*ue)*Ge,Q)}else{if(q.isInstancedBufferAttribute){for(let ee=0;ee<B.locationSize;ee++)p(B.location+ee,q.meshPerAttribute);S.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let ee=0;ee<B.locationSize;ee++)m(B.location+ee);n.bindBuffer(n.ARRAY_BUFFER,Ce);for(let ee=0;ee<B.locationSize;ee++)v(B.location+ee,pe/B.locationSize,Xe,ie,pe*Ge,pe/B.locationSize*ee*Ge,Q)}}else if(P!==void 0){let ie=P[V];if(ie!==void 0)switch(ie.length){case 2:n.vertexAttrib2fv(B.location,ie);break;case 3:n.vertexAttrib3fv(B.location,ie);break;case 4:n.vertexAttrib4fv(B.location,ie);break;default:n.vertexAttrib1fv(B.location,ie)}}}}y()}function M(){R();for(let S in i){let I=i[S];for(let D in I){let L=I[D];for(let k in L)h(L[k].object),delete L[k];delete I[D]}delete i[S]}}function w(S){if(i[S.id]===void 0)return;let I=i[S.id];for(let D in I){let L=I[D];for(let k in L)h(L[k].object),delete L[k];delete I[D]}delete i[S.id]}function A(S){for(let I in i){let D=i[I];if(D[S.id]===void 0)continue;let L=D[S.id];for(let k in L)h(L[k].object),delete L[k];delete D[S.id]}}function R(){b(),o=!0,r!==s&&(r=s,l(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:b,dispose:M,releaseStatesOfGeometry:w,releaseStatesOfProgram:A,initAttributes:x,enableAttribute:m,disableUnusedAttributes:y}}function M1(n,e,t){let i;function s(l){i=l}function r(l,h){n.drawArrays(i,l,h),t.update(h,i,1)}function o(l,h,u){u!==0&&(n.drawArraysInstanced(i,l,h,u),t.update(h,i,u))}function a(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];t.update(d,i,1)}function c(l,h,u,f){if(u===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<l.length;g++)o(l[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(i,l,0,h,0,f,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*f[x];t.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function S1(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let A=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(A){return!(A!==In&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){let R=A===to&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==Jn&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==On&&!R)}function c(A){if(A==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),v=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),M=g>0,w=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:y,maxVaryings:v,maxFragmentUniforms:_,vertexTextures:M,maxSamples:w}}function w1(n){let e=this,t=null,i=0,s=!1,r=!1,o=new si,a=new Ze,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||i!==0||s;return s=f,i=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,p=n.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{let y=r?0:i,v=y*4,_=p.clippingState||null;c.value=_,_=h(g,f,v,d);for(let M=0;M!==v;++M)_[M]=t[M];p.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,f,d,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=c.value,g!==!0||m===null){let p=d+x*4,y=f.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<p)&&(m=new Float32Array(p));for(let v=0,_=d;v!==x;++v,_+=4)o.copy(u[v]).applyMatrix4(y,a),o.normal.toArray(m,_),m[_+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function T1(n){let e=new WeakMap;function t(o,a){return a===cl?o.mapping=Xs:a===ll&&(o.mapping=qs),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===cl||a===ll)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new zc(c.height);return l.fromEquirectangularTexture(n,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var oo=4,Jm=[.125,.215,.35,.446,.526,.582],js=20,af=new Ui,$m=new Ue,cf=null,lf=0,hf=0,uf=!1,$s=(1+Math.sqrt(5))/2,ro=1/$s,jm=[new H(-$s,ro,0),new H($s,ro,0),new H(-ro,0,$s),new H(ro,0,$s),new H(0,$s,-ro),new H(0,$s,ro),new H(-1,1,-1),new H(1,1,-1),new H(-1,1,1),new H(1,1,1)],A1=new H,co=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100,r={}){let{size:o=256,position:a=A1}=r;cf=this._renderer.getRenderTarget(),lf=this._renderer.getActiveCubeFace(),hf=this._renderer.getActiveMipmapLevel(),uf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,i,s,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=tg(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=eg(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(cf,lf,hf),this._renderer.xr.enabled=uf,e.scissorTest=!1,Kl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Xs||e.mapping===qs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),cf=this._renderer.getRenderTarget(),lf=this._renderer.getActiveCubeFace(),hf=this._renderer.getActiveMipmapLevel(),uf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:jt,minFilter:jt,generateMipmaps:!1,type:to,format:In,colorSpace:Qt,depthBuffer:!1},s=Qm(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Qm(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=E1(r)),this._blurMaterial=R1(r,e,t)}return s}_compileMaterial(e){let t=new $e(this._lodPlanes[0],e);this._renderer.compile(t,af)}_sceneToCubeUV(e,t,i,s,r){let c=new qt(90,1,t,i),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor($m),u.toneMapping=Bi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let x=new zt({name:"PMREM.Background",side:tn,depthWrite:!1,depthTest:!1}),m=new $e(new li,x),p=!1,y=e.background;y?y.isColor&&(x.color.copy(y),e.background=null,p=!0):(x.color.copy($m),p=!0);for(let v=0;v<6;v++){let _=v%3;_===0?(c.up.set(0,l[v],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[v],r.y,r.z)):_===1?(c.up.set(0,0,l[v]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[v],r.z)):(c.up.set(0,l[v],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[v]));let M=this._cubeSize;Kl(s,_*M,v>2?M:0,M,M),u.setRenderTarget(s),p&&u.render(m,c),u.render(e,c)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=d,u.autoClear=f,e.background=y}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===Xs||e.mapping===qs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=tg()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=eg());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new $e(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;Kl(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(o,af)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=jm[(s-r-1)%jm.length];this._blur(e,r-1,r,o,a)}t.autoClear=i}_blur(e,t,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,s,"latitudinal",r),this._halfBlur(o,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new $e(this._lodPlanes[s],l),f=l.uniforms,d=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*js-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):js;m>js&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${js}`);let p=[],y=0;for(let A=0;A<js;++A){let R=A/x,b=Math.exp(-R*R/2);p.push(b),A===0?y+=b:A<m&&(y+=2*b)}for(let A=0;A<p.length;A++)p[A]=p[A]/y;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:v}=this;f.dTheta.value=g,f.mipInt.value=v-i;let _=this._sizeLods[s],M=3*_*(s>v-oo?s-v+oo:0),w=4*(this._cubeSize-_);Kl(t,M,w,3*_,2*_),c.setRenderTarget(t),c.render(u,af)}};function E1(n){let e=[],t=[],i=[],s=n,r=n-oo+1+Jm.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let c=1/a;o>n-oo?c=Jm[o-n+oo-1]:o===0&&(c=0),i.push(c);let l=1/(a-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,x=3,m=2,p=1,y=new Float32Array(x*g*d),v=new Float32Array(m*g*d),_=new Float32Array(p*g*d);for(let w=0;w<d;w++){let A=w%3*2/3-1,R=w>2?0:-1,b=[A,R,0,A+2/3,R,0,A+2/3,R+1,0,A,R,0,A+2/3,R+1,0,A,R+1,0];y.set(b,x*g*w),v.set(f,m*g*w);let S=[w,w,w,w,w,w];_.set(S,p*g*w)}let M=new Yt;M.setAttribute("position",new Pt(y,x)),M.setAttribute("uv",new Pt(v,m)),M.setAttribute("faceIndex",new Pt(_,p)),e.push(M),s>oo&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Qm(n,e,t){let i=new ci(n,e,t);return i.texture.mapping=_a,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Kl(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function R1(n,e,t){let i=new Float32Array(js),s=new H(0,1,0);return new Zn({name:"SphericalGaussianBlur",defines:{n:js,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:bf(),fragmentShader:`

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
		`,blending:Oi,depthTest:!1,depthWrite:!1})}function eg(){return new Zn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:bf(),fragmentShader:`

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
		`,blending:Oi,depthTest:!1,depthWrite:!1})}function tg(){return new Zn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:bf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Oi,depthTest:!1,depthWrite:!1})}function bf(){return`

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
	`}function C1(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let c=a.mapping,l=c===cl||c===ll,h=c===Xs||c===qs;if(l||h){let u=e.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new co(n)),u=l?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return l&&d&&d.height>0||h&&d&&s(d)?(t===null&&(t=new co(n)),u=l?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function I1(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Vr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function P1(n,e,t,i){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(e.remove(d),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function c(u){let f=u.attributes;for(let d in f)e.update(f[d],n.ARRAY_BUFFER)}function l(u){let f=[],d=u.index,g=u.attributes.position,x=0;if(d!==null){let y=d.array;x=d.version;for(let v=0,_=y.length;v<_;v+=3){let M=y[v+0],w=y[v+1],A=y[v+2];f.push(M,w,w,A,A,M)}}else if(g!==void 0){let y=g.array;x=g.version;for(let v=0,_=y.length/3-1;v<_;v+=3){let M=v+0,w=v+1,A=v+2;f.push(M,w,w,A,A,M)}}else return;let m=new(tf(f)?jo:$o)(f,1);m.version=x;let p=r.get(u);p&&e.remove(p),r.set(u,m)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function L1(n,e,t){let i;function s(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,d){n.drawElements(i,d,r,f*o),t.update(d,i,1)}function l(f,d,g){g!==0&&(n.drawElementsInstanced(i,d,r,f*o,g),t.update(d,i,g))}function h(f,d,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];t.update(m,i,1)}function u(f,d,g,x){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)l(f[p]/o,d[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(i,d,0,r,f,0,x,0,g);let p=0;for(let y=0;y<g;y++)p+=d[y]*x[y];t.update(p,i,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function D1(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function N1(n,e,t){let i=new WeakMap,s=new ut;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=i.get(a);if(f===void 0||f.count!==u){let b=function(){A.dispose(),i.delete(a),a.removeEventListener("dispose",b)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],v=0;d===!0&&(v=1),g===!0&&(v=2),x===!0&&(v=3);let _=a.attributes.position.count*v,M=1;_>e.maxTextureSize&&(M=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let w=new Float32Array(_*M*4*u),A=new Ko(w,_,M,u);A.type=On,A.needsUpdate=!0;let R=v*4;for(let S=0;S<u;S++){let I=m[S],D=p[S],L=y[S],k=_*M*4*S;for(let O=0;O<I.count;O++){let P=O*R;d===!0&&(s.fromBufferAttribute(I,O),w[k+P+0]=s.x,w[k+P+1]=s.y,w[k+P+2]=s.z,w[k+P+3]=0),g===!0&&(s.fromBufferAttribute(D,O),w[k+P+4]=s.x,w[k+P+5]=s.y,w[k+P+6]=s.z,w[k+P+7]=0),x===!0&&(s.fromBufferAttribute(L,O),w[k+P+8]=s.x,w[k+P+9]=s.y,w[k+P+10]=s.z,w[k+P+11]=L.itemSize===4?s.w:1)}}f={count:u,texture:A,size:new Ye(_,M)},i.set(a,f),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let d=0;for(let x=0;x<l.length;x++)d+=l[x];let g=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(n,"morphTargetBaseInfluence",g),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function U1(n,e,t,i){let s=new WeakMap;function r(c){let l=i.render.frame,h=c.geometry,u=e.get(c,h);if(s.get(u)!==l&&(e.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return u}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var vg=new kt,ng=new aa(1,1),bg=new Ko,Mg=new Bc,Sg=new ea,ig=[],sg=[],rg=new Float32Array(16),og=new Float32Array(9),ag=new Float32Array(4);function lo(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=ig[s];if(r===void 0&&(r=new Float32Array(s),ig[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function Ht(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Vt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function jl(n,e){let t=sg[e];t===void 0&&(t=new Int32Array(e),sg[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function F1(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function O1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ht(t,e))return;n.uniform2fv(this.addr,e),Vt(t,e)}}function B1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ht(t,e))return;n.uniform3fv(this.addr,e),Vt(t,e)}}function k1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ht(t,e))return;n.uniform4fv(this.addr,e),Vt(t,e)}}function z1(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ht(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Vt(t,e)}else{if(Ht(t,i))return;ag.set(i),n.uniformMatrix2fv(this.addr,!1,ag),Vt(t,i)}}function H1(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ht(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Vt(t,e)}else{if(Ht(t,i))return;og.set(i),n.uniformMatrix3fv(this.addr,!1,og),Vt(t,i)}}function V1(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ht(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Vt(t,e)}else{if(Ht(t,i))return;rg.set(i),n.uniformMatrix4fv(this.addr,!1,rg),Vt(t,i)}}function G1(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function W1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ht(t,e))return;n.uniform2iv(this.addr,e),Vt(t,e)}}function X1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ht(t,e))return;n.uniform3iv(this.addr,e),Vt(t,e)}}function q1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ht(t,e))return;n.uniform4iv(this.addr,e),Vt(t,e)}}function Y1(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Z1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ht(t,e))return;n.uniform2uiv(this.addr,e),Vt(t,e)}}function K1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ht(t,e))return;n.uniform3uiv(this.addr,e),Vt(t,e)}}function J1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ht(t,e))return;n.uniform4uiv(this.addr,e),Vt(t,e)}}function $1(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(ng.compareFunction=Ju,r=ng):r=vg,t.setTexture2D(e||r,s)}function j1(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Mg,s)}function Q1(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||Sg,s)}function eb(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||bg,s)}function tb(n){switch(n){case 5126:return F1;case 35664:return O1;case 35665:return B1;case 35666:return k1;case 35674:return z1;case 35675:return H1;case 35676:return V1;case 5124:case 35670:return G1;case 35667:case 35671:return W1;case 35668:case 35672:return X1;case 35669:case 35673:return q1;case 5125:return Y1;case 36294:return Z1;case 36295:return K1;case 36296:return J1;case 35678:case 36198:case 36298:case 36306:case 35682:return $1;case 35679:case 36299:case 36307:return j1;case 35680:case 36300:case 36308:case 36293:return Q1;case 36289:case 36303:case 36311:case 36292:return eb}}function nb(n,e){n.uniform1fv(this.addr,e)}function ib(n,e){let t=lo(e,this.size,2);n.uniform2fv(this.addr,t)}function sb(n,e){let t=lo(e,this.size,3);n.uniform3fv(this.addr,t)}function rb(n,e){let t=lo(e,this.size,4);n.uniform4fv(this.addr,t)}function ob(n,e){let t=lo(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function ab(n,e){let t=lo(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function cb(n,e){let t=lo(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function lb(n,e){n.uniform1iv(this.addr,e)}function hb(n,e){n.uniform2iv(this.addr,e)}function ub(n,e){n.uniform3iv(this.addr,e)}function fb(n,e){n.uniform4iv(this.addr,e)}function db(n,e){n.uniform1uiv(this.addr,e)}function pb(n,e){n.uniform2uiv(this.addr,e)}function mb(n,e){n.uniform3uiv(this.addr,e)}function gb(n,e){n.uniform4uiv(this.addr,e)}function xb(n,e,t){let i=this.cache,s=e.length,r=jl(t,s);Ht(i,r)||(n.uniform1iv(this.addr,r),Vt(i,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||vg,r[o])}function yb(n,e,t){let i=this.cache,s=e.length,r=jl(t,s);Ht(i,r)||(n.uniform1iv(this.addr,r),Vt(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Mg,r[o])}function _b(n,e,t){let i=this.cache,s=e.length,r=jl(t,s);Ht(i,r)||(n.uniform1iv(this.addr,r),Vt(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Sg,r[o])}function vb(n,e,t){let i=this.cache,s=e.length,r=jl(t,s);Ht(i,r)||(n.uniform1iv(this.addr,r),Vt(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||bg,r[o])}function bb(n){switch(n){case 5126:return nb;case 35664:return ib;case 35665:return sb;case 35666:return rb;case 35674:return ob;case 35675:return ab;case 35676:return cb;case 5124:case 35670:return lb;case 35667:case 35671:return hb;case 35668:case 35672:return ub;case 35669:case 35673:return fb;case 5125:return db;case 36294:return pb;case 36295:return mb;case 36296:return gb;case 35678:case 36198:case 36298:case 36306:case 35682:return xb;case 35679:case 36299:case 36307:return yb;case 35680:case 36300:case 36308:case 36293:return _b;case 36289:case 36303:case 36311:case 36292:return vb}}var df=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=tb(t.type)}},pf=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=bb(t.type)}},mf=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},ff=/(\w+)(\])?(\[|\.)?/g;function cg(n,e){n.seq.push(e),n.map[e.id]=e}function Mb(n,e,t){let i=n.name,s=i.length;for(ff.lastIndex=0;;){let r=ff.exec(i),o=ff.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){cg(t,l===void 0?new df(a,n,e):new pf(a,n,e));break}else{let u=t.map[a];u===void 0&&(u=new mf(a),cg(t,u)),t=u}}}var ao=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);Mb(r,o,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function lg(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var Sb=37297,wb=0;function Tb(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var hg=new Ze;function Ab(n){nt._getMatrix(hg,nt.workingColorSpace,n);let e=`mat3( ${hg.elements.map(t=>t.toFixed(4))} )`;switch(nt.getTransfer(n)){case Yo:return[e,"LinearTransferOETF"];case pt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function ug(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Tb(n.getShaderSource(e),a)}else return r}function Eb(n,e){let t=Ab(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Rb(n,e){let t;switch(e){case Mm:t="Linear";break;case Sm:t="Reinhard";break;case wm:t="Cineon";break;case Tm:t="ACESFilmic";break;case Em:t="AgX";break;case Rm:t="Neutral";break;case Am:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Jl=new H;function Cb(){nt.getLuminanceCoefficients(Jl);let n=Jl.x.toFixed(4),e=Jl.y.toFixed(4),t=Jl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ib(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ta).join(`
`)}function Pb(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Lb(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Ta(n){return n!==""}function fg(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function dg(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Db=/^[ \t]*#include +<([\w\d./]+)>/gm;function gf(n){return n.replace(Db,Ub)}var Nb=new Map;function Ub(n,e){let t=Je[e];if(t===void 0){let i=Nb.get(e);if(i!==void 0)t=Je[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return gf(t)}var Fb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function pg(n){return n.replace(Fb,Ob)}function Ob(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function mg(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function Bb(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Ou?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===tm?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===pi&&(e="SHADOWMAP_TYPE_VSM"),e}function kb(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Xs:case qs:e="ENVMAP_TYPE_CUBE";break;case _a:e="ENVMAP_TYPE_CUBE_UV";break}return e}function zb(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case qs:e="ENVMAP_MODE_REFRACTION";break}return e}function Hb(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case al:e="ENVMAP_BLENDING_MULTIPLY";break;case vm:e="ENVMAP_BLENDING_MIX";break;case bm:e="ENVMAP_BLENDING_ADD";break}return e}function Vb(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function Gb(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=Bb(t),l=kb(t),h=zb(t),u=Hb(t),f=Vb(t),d=Ib(t),g=Pb(r),x=s.createProgram(),m,p,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ta).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ta).join(`
`),p.length>0&&(p+=`
`)):(m=[mg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ta).join(`
`),p=[mg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Bi?"#define TONE_MAPPING":"",t.toneMapping!==Bi?Je.tonemapping_pars_fragment:"",t.toneMapping!==Bi?Rb("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Je.colorspace_pars_fragment,Eb("linearToOutputTexel",t.outputColorSpace),Cb(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ta).join(`
`)),o=gf(o),o=fg(o,t),o=dg(o,t),a=gf(a),a=fg(a,t),a=dg(a,t),o=pg(o),a=pg(a),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===ju?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ju?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=y+m+o,_=y+p+a,M=lg(s,s.VERTEX_SHADER,v),w=lg(s,s.FRAGMENT_SHADER,_);s.attachShader(x,M),s.attachShader(x,w),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function A(I){if(n.debug.checkShaderErrors){let D=s.getProgramInfoLog(x)||"",L=s.getShaderInfoLog(M)||"",k=s.getShaderInfoLog(w)||"",O=D.trim(),P=L.trim(),V=k.trim(),B=!0,q=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(B=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,M,w);else{let ie=ug(s,M,"vertex"),pe=ug(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+O+`
`+ie+`
`+pe)}else O!==""?console.warn("THREE.WebGLProgram: Program Info Log:",O):(P===""||V==="")&&(q=!1);q&&(I.diagnostics={runnable:B,programLog:O,vertexShader:{log:P,prefix:m},fragmentShader:{log:V,prefix:p}})}s.deleteShader(M),s.deleteShader(w),R=new ao(s,x),b=Lb(s,x)}let R;this.getUniforms=function(){return R===void 0&&A(this),R};let b;this.getAttributes=function(){return b===void 0&&A(this),b};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(x,Sb)),S},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=wb++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=M,this.fragmentShader=w,this}var Wb=0,xf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new yf(e),t.set(e,i)),i}},yf=class{constructor(e){this.id=Wb++,this.code=e,this.usedTimes=0}};function Xb(n,e,t,i,s,r,o){let a=new Jo,c=new xf,l=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(b){return l.add(b),b===0?"uv":`uv${b}`}function m(b,S,I,D,L){let k=D.fog,O=L.geometry,P=b.isMeshStandardMaterial?D.environment:null,V=(b.isMeshStandardMaterial?t:e).get(b.envMap||P),B=V&&V.mapping===_a?V.image.height:null,q=g[b.type];b.precision!==null&&(d=s.getMaxPrecision(b.precision),d!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",d,"instead."));let ie=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,pe=ie!==void 0?ie.length:0,me=0;O.morphAttributes.position!==void 0&&(me=1),O.morphAttributes.normal!==void 0&&(me=2),O.morphAttributes.color!==void 0&&(me=3);let Ce,Xe,Ge,Q;if(q){let at=mi[q];Ce=at.vertexShader,Xe=at.fragmentShader}else Ce=b.vertexShader,Xe=b.fragmentShader,c.update(b),Ge=c.getVertexShaderID(b),Q=c.getFragmentShaderID(b);let ee=n.getRenderTarget(),he=n.state.buffers.depth.getReversed(),Ae=L.isInstancedMesh===!0,ue=L.isBatchedMesh===!0,Ie=!!b.map,et=!!b.matcap,U=!!V,rt=!!b.aoMap,Ne=!!b.lightMap,Se=!!b.bumpMap,we=!!b.normalMap,ft=!!b.displacementMap,Ee=!!b.emissiveMap,ke=!!b.metalnessMap,_e=!!b.roughnessMap,He=b.anisotropy>0,C=b.clearcoat>0,T=b.dispersion>0,z=b.iridescence>0,J=b.sheen>0,te=b.transmission>0,K=He&&!!b.anisotropyMap,Te=C&&!!b.clearcoatMap,fe=C&&!!b.clearcoatNormalMap,ge=C&&!!b.clearcoatRoughnessMap,ye=z&&!!b.iridescenceMap,ce=z&&!!b.iridescenceThicknessMap,xe=J&&!!b.sheenColorMap,Pe=J&&!!b.sheenRoughnessMap,X=!!b.specularMap,W=!!b.specularColorMap,le=!!b.specularIntensityMap,F=te&&!!b.transmissionMap,oe=te&&!!b.thicknessMap,ae=!!b.gradientMap,Me=!!b.alphaMap,re=b.alphaTest>0,se=!!b.alphaHash,Le=!!b.extensions,We=Bi;b.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(We=n.toneMapping);let lt={shaderID:q,shaderType:b.type,shaderName:b.name,vertexShader:Ce,fragmentShader:Xe,defines:b.defines,customVertexShaderID:Ge,customFragmentShaderID:Q,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:d,batching:ue,batchingColor:ue&&L._colorsTexture!==null,instancing:Ae,instancingColor:Ae&&L.instanceColor!==null,instancingMorph:Ae&&L.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:ee===null?n.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:Qt,alphaToCoverage:!!b.alphaToCoverage,map:Ie,matcap:et,envMap:U,envMapMode:U&&V.mapping,envMapCubeUVHeight:B,aoMap:rt,lightMap:Ne,bumpMap:Se,normalMap:we,displacementMap:f&&ft,emissiveMap:Ee,normalMapObjectSpace:we&&b.normalMapType===Fm,normalMapTangentSpace:we&&b.normalMapType===Yl,metalnessMap:ke,roughnessMap:_e,anisotropy:He,anisotropyMap:K,clearcoat:C,clearcoatMap:Te,clearcoatNormalMap:fe,clearcoatRoughnessMap:ge,dispersion:T,iridescence:z,iridescenceMap:ye,iridescenceThicknessMap:ce,sheen:J,sheenColorMap:xe,sheenRoughnessMap:Pe,specularMap:X,specularColorMap:W,specularIntensityMap:le,transmission:te,transmissionMap:F,thicknessMap:oe,gradientMap:ae,opaque:b.transparent===!1&&b.blending===Ds&&b.alphaToCoverage===!1,alphaMap:Me,alphaTest:re,alphaHash:se,combine:b.combine,mapUv:Ie&&x(b.map.channel),aoMapUv:rt&&x(b.aoMap.channel),lightMapUv:Ne&&x(b.lightMap.channel),bumpMapUv:Se&&x(b.bumpMap.channel),normalMapUv:we&&x(b.normalMap.channel),displacementMapUv:ft&&x(b.displacementMap.channel),emissiveMapUv:Ee&&x(b.emissiveMap.channel),metalnessMapUv:ke&&x(b.metalnessMap.channel),roughnessMapUv:_e&&x(b.roughnessMap.channel),anisotropyMapUv:K&&x(b.anisotropyMap.channel),clearcoatMapUv:Te&&x(b.clearcoatMap.channel),clearcoatNormalMapUv:fe&&x(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ge&&x(b.clearcoatRoughnessMap.channel),iridescenceMapUv:ye&&x(b.iridescenceMap.channel),iridescenceThicknessMapUv:ce&&x(b.iridescenceThicknessMap.channel),sheenColorMapUv:xe&&x(b.sheenColorMap.channel),sheenRoughnessMapUv:Pe&&x(b.sheenRoughnessMap.channel),specularMapUv:X&&x(b.specularMap.channel),specularColorMapUv:W&&x(b.specularColorMap.channel),specularIntensityMapUv:le&&x(b.specularIntensityMap.channel),transmissionMapUv:F&&x(b.transmissionMap.channel),thicknessMapUv:oe&&x(b.thicknessMap.channel),alphaMapUv:Me&&x(b.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(we||He),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!O.attributes.uv&&(Ie||Me),fog:!!k,useFog:b.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:he,skinning:L.isSkinnedMesh===!0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:pe,morphTextureStride:me,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&I.length>0,shadowMapType:n.shadowMap.type,toneMapping:We,decodeVideoTexture:Ie&&b.map.isVideoTexture===!0&&nt.getTransfer(b.map.colorSpace)===pt,decodeVideoTextureEmissive:Ee&&b.emissiveMap.isVideoTexture===!0&&nt.getTransfer(b.emissiveMap.colorSpace)===pt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===_n,flipSided:b.side===tn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Le&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Le&&b.extensions.multiDraw===!0||ue)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return lt.vertexUv1s=l.has(1),lt.vertexUv2s=l.has(2),lt.vertexUv3s=l.has(3),l.clear(),lt}function p(b){let S=[];if(b.shaderID?S.push(b.shaderID):(S.push(b.customVertexShaderID),S.push(b.customFragmentShaderID)),b.defines!==void 0)for(let I in b.defines)S.push(I),S.push(b.defines[I]);return b.isRawShaderMaterial===!1&&(y(S,b),v(S,b),S.push(n.outputColorSpace)),S.push(b.customProgramCacheKey),S.join()}function y(b,S){b.push(S.precision),b.push(S.outputColorSpace),b.push(S.envMapMode),b.push(S.envMapCubeUVHeight),b.push(S.mapUv),b.push(S.alphaMapUv),b.push(S.lightMapUv),b.push(S.aoMapUv),b.push(S.bumpMapUv),b.push(S.normalMapUv),b.push(S.displacementMapUv),b.push(S.emissiveMapUv),b.push(S.metalnessMapUv),b.push(S.roughnessMapUv),b.push(S.anisotropyMapUv),b.push(S.clearcoatMapUv),b.push(S.clearcoatNormalMapUv),b.push(S.clearcoatRoughnessMapUv),b.push(S.iridescenceMapUv),b.push(S.iridescenceThicknessMapUv),b.push(S.sheenColorMapUv),b.push(S.sheenRoughnessMapUv),b.push(S.specularMapUv),b.push(S.specularColorMapUv),b.push(S.specularIntensityMapUv),b.push(S.transmissionMapUv),b.push(S.thicknessMapUv),b.push(S.combine),b.push(S.fogExp2),b.push(S.sizeAttenuation),b.push(S.morphTargetsCount),b.push(S.morphAttributeCount),b.push(S.numDirLights),b.push(S.numPointLights),b.push(S.numSpotLights),b.push(S.numSpotLightMaps),b.push(S.numHemiLights),b.push(S.numRectAreaLights),b.push(S.numDirLightShadows),b.push(S.numPointLightShadows),b.push(S.numSpotLightShadows),b.push(S.numSpotLightShadowsWithMaps),b.push(S.numLightProbes),b.push(S.shadowMapType),b.push(S.toneMapping),b.push(S.numClippingPlanes),b.push(S.numClipIntersection),b.push(S.depthPacking)}function v(b,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),S.gradientMap&&a.enable(22),b.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),b.push(a.mask)}function _(b){let S=g[b.type],I;if(S){let D=mi[S];I=Ym.clone(D.uniforms)}else I=b.uniforms;return I}function M(b,S){let I;for(let D=0,L=h.length;D<L;D++){let k=h[D];if(k.cacheKey===S){I=k,++I.usedTimes;break}}return I===void 0&&(I=new Gb(n,S,b,r),h.push(I)),I}function w(b){if(--b.usedTimes===0){let S=h.indexOf(b);h[S]=h[h.length-1],h.pop(),b.destroy()}}function A(b){c.remove(b)}function R(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:_,acquireProgram:M,releaseProgram:w,releaseShaderCache:A,programs:h,dispose:R}}function qb(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function Yb(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function gg(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function xg(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(u,f,d,g,x,m){let p=n[e];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},n[e]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=x,p.group=m),e++,p}function a(u,f,d,g,x,m){let p=o(u,f,d,g,x,m);d.transmission>0?i.push(p):d.transparent===!0?s.push(p):t.push(p)}function c(u,f,d,g,x,m){let p=o(u,f,d,g,x,m);d.transmission>0?i.unshift(p):d.transparent===!0?s.unshift(p):t.unshift(p)}function l(u,f){t.length>1&&t.sort(u||Yb),i.length>1&&i.sort(f||gg),s.length>1&&s.sort(f||gg)}function h(){for(let u=e,f=n.length;u<f;u++){let d=n[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function Zb(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new xg,n.set(i,[o])):s>=r.length?(o=new xg,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function Kb(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new H,color:new Ue};break;case"SpotLight":t={position:new H,direction:new H,color:new Ue,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new H,color:new Ue,distance:0,decay:0};break;case"HemisphereLight":t={direction:new H,skyColor:new Ue,groundColor:new Ue};break;case"RectAreaLight":t={color:new Ue,position:new H,halfWidth:new H,halfHeight:new H};break}return n[e.id]=t,t}}}function Jb(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ye};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ye};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ye,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var $b=0;function jb(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Qb(n){let e=new Kb,t=Jb(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new H);let s=new H,r=new Ke,o=new Ke;function a(l){let h=0,u=0,f=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let d=0,g=0,x=0,m=0,p=0,y=0,v=0,_=0,M=0,w=0,A=0;l.sort(jb);for(let b=0,S=l.length;b<S;b++){let I=l[b],D=I.color,L=I.intensity,k=I.distance,O=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)h+=D.r*L,u+=D.g*L,f+=D.b*L;else if(I.isLightProbe){for(let P=0;P<9;P++)i.probe[P].addScaledVector(I.sh.coefficients[P],L);A++}else if(I.isDirectionalLight){let P=e.get(I);if(P.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let V=I.shadow,B=t.get(I);B.shadowIntensity=V.intensity,B.shadowBias=V.bias,B.shadowNormalBias=V.normalBias,B.shadowRadius=V.radius,B.shadowMapSize=V.mapSize,i.directionalShadow[d]=B,i.directionalShadowMap[d]=O,i.directionalShadowMatrix[d]=I.shadow.matrix,y++}i.directional[d]=P,d++}else if(I.isSpotLight){let P=e.get(I);P.position.setFromMatrixPosition(I.matrixWorld),P.color.copy(D).multiplyScalar(L),P.distance=k,P.coneCos=Math.cos(I.angle),P.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),P.decay=I.decay,i.spot[x]=P;let V=I.shadow;if(I.map&&(i.spotLightMap[M]=I.map,M++,V.updateMatrices(I),I.castShadow&&w++),i.spotLightMatrix[x]=V.matrix,I.castShadow){let B=t.get(I);B.shadowIntensity=V.intensity,B.shadowBias=V.bias,B.shadowNormalBias=V.normalBias,B.shadowRadius=V.radius,B.shadowMapSize=V.mapSize,i.spotShadow[x]=B,i.spotShadowMap[x]=O,_++}x++}else if(I.isRectAreaLight){let P=e.get(I);P.color.copy(D).multiplyScalar(L),P.halfWidth.set(I.width*.5,0,0),P.halfHeight.set(0,I.height*.5,0),i.rectArea[m]=P,m++}else if(I.isPointLight){let P=e.get(I);if(P.color.copy(I.color).multiplyScalar(I.intensity),P.distance=I.distance,P.decay=I.decay,I.castShadow){let V=I.shadow,B=t.get(I);B.shadowIntensity=V.intensity,B.shadowBias=V.bias,B.shadowNormalBias=V.normalBias,B.shadowRadius=V.radius,B.shadowMapSize=V.mapSize,B.shadowCameraNear=V.camera.near,B.shadowCameraFar=V.camera.far,i.pointShadow[g]=B,i.pointShadowMap[g]=O,i.pointShadowMatrix[g]=I.shadow.matrix,v++}i.point[g]=P,g++}else if(I.isHemisphereLight){let P=e.get(I);P.skyColor.copy(I.color).multiplyScalar(L),P.groundColor.copy(I.groundColor).multiplyScalar(L),i.hemi[p]=P,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ve.LTC_FLOAT_1,i.rectAreaLTC2=ve.LTC_FLOAT_2):(i.rectAreaLTC1=ve.LTC_HALF_1,i.rectAreaLTC2=ve.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;let R=i.hash;(R.directionalLength!==d||R.pointLength!==g||R.spotLength!==x||R.rectAreaLength!==m||R.hemiLength!==p||R.numDirectionalShadows!==y||R.numPointShadows!==v||R.numSpotShadows!==_||R.numSpotMaps!==M||R.numLightProbes!==A)&&(i.directional.length=d,i.spot.length=x,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.pointShadow.length=v,i.pointShadowMap.length=v,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=y,i.pointShadowMatrix.length=v,i.spotLightMatrix.length=_+M-w,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=w,i.numLightProbes=A,R.directionalLength=d,R.pointLength=g,R.spotLength=x,R.rectAreaLength=m,R.hemiLength=p,R.numDirectionalShadows=y,R.numPointShadows=v,R.numSpotShadows=_,R.numSpotMaps=M,R.numLightProbes=A,i.version=$b++)}function c(l,h){let u=0,f=0,d=0,g=0,x=0,m=h.matrixWorldInverse;for(let p=0,y=l.length;p<y;p++){let v=l[p];if(v.isDirectionalLight){let _=i.directional[u];_.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),u++}else if(v.isSpotLight){let _=i.spot[d];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),d++}else if(v.isRectAreaLight){let _=i.rectArea[g];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),o.identity(),r.copy(v.matrixWorld),r.premultiply(m),o.extractRotation(r),_.halfWidth.set(v.width*.5,0,0),_.halfHeight.set(0,v.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),g++}else if(v.isPointLight){let _=i.point[f];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),f++}else if(v.isHemisphereLight){let _=i.hemi[x];_.direction.setFromMatrixPosition(v.matrixWorld),_.direction.transformDirection(m),x++}}}return{setup:a,setupView:c,state:i}}function yg(n){let e=new Qb(n),t=[],i=[];function s(h){l.camera=h,t.length=0,i.length=0}function r(h){t.push(h)}function o(h){i.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function eM(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new yg(n),e.set(s,[a])):r>=o.length?(a=new yg(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var tM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,nM=`uniform sampler2D shadow_pass;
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
}`;function iM(n,e,t){let i=new Zr,s=new Ye,r=new Ye,o=new ut,a=new Wc({depthPacking:Um}),c=new Xc,l={},h=t.maxTextureSize,u={[Yn]:tn,[tn]:Yn,[_n]:_n},f=new Zn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ye},radius:{value:4}},vertexShader:tM,fragmentShader:nM}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new Yt;g.setAttribute("position",new Pt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new $e(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ou;let p=this.type;this.render=function(w,A,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;let b=n.getRenderTarget(),S=n.getActiveCubeFace(),I=n.getActiveMipmapLevel(),D=n.state;D.setBlending(Oi),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let L=p!==pi&&this.type===pi,k=p===pi&&this.type!==pi;for(let O=0,P=w.length;O<P;O++){let V=w[O],B=V.shadow;if(B===void 0){console.warn("THREE.WebGLShadowMap:",V,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let q=B.getFrameExtents();if(s.multiply(q),r.copy(B.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/q.x),s.x=r.x*q.x,B.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/q.y),s.y=r.y*q.y,B.mapSize.y=r.y)),B.map===null||L===!0||k===!0){let pe=this.type!==pi?{minFilter:$t,magFilter:$t}:{};B.map!==null&&B.map.dispose(),B.map=new ci(s.x,s.y,pe),B.map.texture.name=V.name+".shadowMap",B.camera.updateProjectionMatrix()}n.setRenderTarget(B.map),n.clear();let ie=B.getViewportCount();for(let pe=0;pe<ie;pe++){let me=B.getViewport(pe);o.set(r.x*me.x,r.y*me.y,r.x*me.z,r.y*me.w),D.viewport(o),B.updateMatrices(V,pe),i=B.getFrustum(),_(A,R,B.camera,V,this.type)}B.isPointLightShadow!==!0&&this.type===pi&&y(B,R),B.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(b,S,I)};function y(w,A){let R=e.update(x);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new ci(s.x,s.y)),f.uniforms.shadow_pass.value=w.map.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(A,null,R,f,x,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(A,null,R,d,x,null)}function v(w,A,R,b){let S=null,I=R.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(I!==void 0)S=I;else if(S=R.isPointLight===!0?c:a,n.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){let D=S.uuid,L=A.uuid,k=l[D];k===void 0&&(k={},l[D]=k);let O=k[L];O===void 0&&(O=S.clone(),k[L]=O,A.addEventListener("dispose",M)),S=O}if(S.visible=A.visible,S.wireframe=A.wireframe,b===pi?S.side=A.shadowSide!==null?A.shadowSide:A.side:S.side=A.shadowSide!==null?A.shadowSide:u[A.side],S.alphaMap=A.alphaMap,S.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,S.map=A.map,S.clipShadows=A.clipShadows,S.clippingPlanes=A.clippingPlanes,S.clipIntersection=A.clipIntersection,S.displacementMap=A.displacementMap,S.displacementScale=A.displacementScale,S.displacementBias=A.displacementBias,S.wireframeLinewidth=A.wireframeLinewidth,S.linewidth=A.linewidth,R.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let D=n.properties.get(S);D.light=R}return S}function _(w,A,R,b,S){if(w.visible===!1)return;if(w.layers.test(A.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&S===pi)&&(!w.frustumCulled||i.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,w.matrixWorld);let L=e.update(w),k=w.material;if(Array.isArray(k)){let O=L.groups;for(let P=0,V=O.length;P<V;P++){let B=O[P],q=k[B.materialIndex];if(q&&q.visible){let ie=v(w,q,b,S);w.onBeforeShadow(n,w,A,R,L,ie,B),n.renderBufferDirect(R,null,L,ie,w,B),w.onAfterShadow(n,w,A,R,L,ie,B)}}}else if(k.visible){let O=v(w,k,b,S);w.onBeforeShadow(n,w,A,R,L,O,null),n.renderBufferDirect(R,null,L,O,w,null),w.onAfterShadow(n,w,A,R,L,O,null)}}let D=w.children;for(let L=0,k=D.length;L<k;L++)_(D[L],A,R,b,S)}function M(w){w.target.removeEventListener("dispose",M);for(let R in l){let b=l[R],S=w.target.uuid;S in b&&(b[S].dispose(),delete b[S])}}}var sM={[el]:tl,[nl]:rl,[il]:ol,[Ns]:sl,[tl]:el,[rl]:nl,[ol]:il,[sl]:Ns};function rM(n,e){function t(){let F=!1,oe=new ut,ae=null,Me=new ut(0,0,0,0);return{setMask:function(re){ae!==re&&!F&&(n.colorMask(re,re,re,re),ae=re)},setLocked:function(re){F=re},setClear:function(re,se,Le,We,lt){lt===!0&&(re*=We,se*=We,Le*=We),oe.set(re,se,Le,We),Me.equals(oe)===!1&&(n.clearColor(re,se,Le,We),Me.copy(oe))},reset:function(){F=!1,ae=null,Me.set(-1,0,0,0)}}}function i(){let F=!1,oe=!1,ae=null,Me=null,re=null;return{setReversed:function(se){if(oe!==se){let Le=e.get("EXT_clip_control");se?Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.ZERO_TO_ONE_EXT):Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.NEGATIVE_ONE_TO_ONE_EXT),oe=se;let We=re;re=null,this.setClear(We)}},getReversed:function(){return oe},setTest:function(se){se?ee(n.DEPTH_TEST):he(n.DEPTH_TEST)},setMask:function(se){ae!==se&&!F&&(n.depthMask(se),ae=se)},setFunc:function(se){if(oe&&(se=sM[se]),Me!==se){switch(se){case el:n.depthFunc(n.NEVER);break;case tl:n.depthFunc(n.ALWAYS);break;case nl:n.depthFunc(n.LESS);break;case Ns:n.depthFunc(n.LEQUAL);break;case il:n.depthFunc(n.EQUAL);break;case sl:n.depthFunc(n.GEQUAL);break;case rl:n.depthFunc(n.GREATER);break;case ol:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Me=se}},setLocked:function(se){F=se},setClear:function(se){re!==se&&(oe&&(se=1-se),n.clearDepth(se),re=se)},reset:function(){F=!1,ae=null,Me=null,re=null,oe=!1}}}function s(){let F=!1,oe=null,ae=null,Me=null,re=null,se=null,Le=null,We=null,lt=null;return{setTest:function(at){F||(at?ee(n.STENCIL_TEST):he(n.STENCIL_TEST))},setMask:function(at){oe!==at&&!F&&(n.stencilMask(at),oe=at)},setFunc:function(at,Sn,mn){(ae!==at||Me!==Sn||re!==mn)&&(n.stencilFunc(at,Sn,mn),ae=at,Me=Sn,re=mn)},setOp:function(at,Sn,mn){(se!==at||Le!==Sn||We!==mn)&&(n.stencilOp(at,Sn,mn),se=at,Le=Sn,We=mn)},setLocked:function(at){F=at},setClear:function(at){lt!==at&&(n.clearStencil(at),lt=at)},reset:function(){F=!1,oe=null,ae=null,Me=null,re=null,se=null,Le=null,We=null,lt=null}}}let r=new t,o=new i,a=new s,c=new WeakMap,l=new WeakMap,h={},u={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,y=null,v=null,_=null,M=null,w=null,A=new Ue(0,0,0),R=0,b=!1,S=null,I=null,D=null,L=null,k=null,O=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),P=!1,V=0,B=n.getParameter(n.VERSION);B.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(B)[1]),P=V>=1):B.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),P=V>=2);let q=null,ie={},pe=n.getParameter(n.SCISSOR_BOX),me=n.getParameter(n.VIEWPORT),Ce=new ut().fromArray(pe),Xe=new ut().fromArray(me);function Ge(F,oe,ae,Me){let re=new Uint8Array(4),se=n.createTexture();n.bindTexture(F,se),n.texParameteri(F,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(F,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Le=0;Le<ae;Le++)F===n.TEXTURE_3D||F===n.TEXTURE_2D_ARRAY?n.texImage3D(oe,0,n.RGBA,1,1,Me,0,n.RGBA,n.UNSIGNED_BYTE,re):n.texImage2D(oe+Le,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,re);return se}let Q={};Q[n.TEXTURE_2D]=Ge(n.TEXTURE_2D,n.TEXTURE_2D,1),Q[n.TEXTURE_CUBE_MAP]=Ge(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Q[n.TEXTURE_2D_ARRAY]=Ge(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Q[n.TEXTURE_3D]=Ge(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ee(n.DEPTH_TEST),o.setFunc(Ns),Se(!1),we(Fu),ee(n.CULL_FACE),rt(Oi);function ee(F){h[F]!==!0&&(n.enable(F),h[F]=!0)}function he(F){h[F]!==!1&&(n.disable(F),h[F]=!1)}function Ae(F,oe){return u[F]!==oe?(n.bindFramebuffer(F,oe),u[F]=oe,F===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=oe),F===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=oe),!0):!1}function ue(F,oe){let ae=d,Me=!1;if(F){ae=f.get(oe),ae===void 0&&(ae=[],f.set(oe,ae));let re=F.textures;if(ae.length!==re.length||ae[0]!==n.COLOR_ATTACHMENT0){for(let se=0,Le=re.length;se<Le;se++)ae[se]=n.COLOR_ATTACHMENT0+se;ae.length=re.length,Me=!0}}else ae[0]!==n.BACK&&(ae[0]=n.BACK,Me=!0);Me&&n.drawBuffers(ae)}function Ie(F){return g!==F?(n.useProgram(F),g=F,!0):!1}let et={[ss]:n.FUNC_ADD,[im]:n.FUNC_SUBTRACT,[sm]:n.FUNC_REVERSE_SUBTRACT};et[rm]=n.MIN,et[om]=n.MAX;let U={[am]:n.ZERO,[cm]:n.ONE,[lm]:n.SRC_COLOR,[Dc]:n.SRC_ALPHA,[mm]:n.SRC_ALPHA_SATURATE,[dm]:n.DST_COLOR,[um]:n.DST_ALPHA,[hm]:n.ONE_MINUS_SRC_COLOR,[Nc]:n.ONE_MINUS_SRC_ALPHA,[pm]:n.ONE_MINUS_DST_COLOR,[fm]:n.ONE_MINUS_DST_ALPHA,[gm]:n.CONSTANT_COLOR,[xm]:n.ONE_MINUS_CONSTANT_COLOR,[ym]:n.CONSTANT_ALPHA,[_m]:n.ONE_MINUS_CONSTANT_ALPHA};function rt(F,oe,ae,Me,re,se,Le,We,lt,at){if(F===Oi){x===!0&&(he(n.BLEND),x=!1);return}if(x===!1&&(ee(n.BLEND),x=!0),F!==nm){if(F!==m||at!==b){if((p!==ss||_!==ss)&&(n.blendEquation(n.FUNC_ADD),p=ss,_=ss),at)switch(F){case Ds:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Bu:n.blendFunc(n.ONE,n.ONE);break;case ku:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case zu:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case Ds:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Bu:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case ku:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case zu:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}y=null,v=null,M=null,w=null,A.set(0,0,0),R=0,m=F,b=at}return}re=re||oe,se=se||ae,Le=Le||Me,(oe!==p||re!==_)&&(n.blendEquationSeparate(et[oe],et[re]),p=oe,_=re),(ae!==y||Me!==v||se!==M||Le!==w)&&(n.blendFuncSeparate(U[ae],U[Me],U[se],U[Le]),y=ae,v=Me,M=se,w=Le),(We.equals(A)===!1||lt!==R)&&(n.blendColor(We.r,We.g,We.b,lt),A.copy(We),R=lt),m=F,b=!1}function Ne(F,oe){F.side===_n?he(n.CULL_FACE):ee(n.CULL_FACE);let ae=F.side===tn;oe&&(ae=!ae),Se(ae),F.blending===Ds&&F.transparent===!1?rt(Oi):rt(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),r.setMask(F.colorWrite);let Me=F.stencilWrite;a.setTest(Me),Me&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),Ee(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?ee(n.SAMPLE_ALPHA_TO_COVERAGE):he(n.SAMPLE_ALPHA_TO_COVERAGE)}function Se(F){S!==F&&(F?n.frontFace(n.CW):n.frontFace(n.CCW),S=F)}function we(F){F!==Qp?(ee(n.CULL_FACE),F!==I&&(F===Fu?n.cullFace(n.BACK):F===em?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):he(n.CULL_FACE),I=F}function ft(F){F!==D&&(P&&n.lineWidth(F),D=F)}function Ee(F,oe,ae){F?(ee(n.POLYGON_OFFSET_FILL),(L!==oe||k!==ae)&&(n.polygonOffset(oe,ae),L=oe,k=ae)):he(n.POLYGON_OFFSET_FILL)}function ke(F){F?ee(n.SCISSOR_TEST):he(n.SCISSOR_TEST)}function _e(F){F===void 0&&(F=n.TEXTURE0+O-1),q!==F&&(n.activeTexture(F),q=F)}function He(F,oe,ae){ae===void 0&&(q===null?ae=n.TEXTURE0+O-1:ae=q);let Me=ie[ae];Me===void 0&&(Me={type:void 0,texture:void 0},ie[ae]=Me),(Me.type!==F||Me.texture!==oe)&&(q!==ae&&(n.activeTexture(ae),q=ae),n.bindTexture(F,oe||Q[F]),Me.type=F,Me.texture=oe)}function C(){let F=ie[q];F!==void 0&&F.type!==void 0&&(n.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function T(){try{n.compressedTexImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function z(){try{n.compressedTexImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function J(){try{n.texSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function te(){try{n.texSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function K(){try{n.compressedTexSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Te(){try{n.compressedTexSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function fe(){try{n.texStorage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ge(){try{n.texStorage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ye(){try{n.texImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ce(){try{n.texImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function xe(F){Ce.equals(F)===!1&&(n.scissor(F.x,F.y,F.z,F.w),Ce.copy(F))}function Pe(F){Xe.equals(F)===!1&&(n.viewport(F.x,F.y,F.z,F.w),Xe.copy(F))}function X(F,oe){let ae=l.get(oe);ae===void 0&&(ae=new WeakMap,l.set(oe,ae));let Me=ae.get(F);Me===void 0&&(Me=n.getUniformBlockIndex(oe,F.name),ae.set(F,Me))}function W(F,oe){let Me=l.get(oe).get(F);c.get(oe)!==Me&&(n.uniformBlockBinding(oe,Me,F.__bindingPointIndex),c.set(oe,Me))}function le(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},q=null,ie={},u={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,y=null,v=null,_=null,M=null,w=null,A=new Ue(0,0,0),R=0,b=!1,S=null,I=null,D=null,L=null,k=null,Ce.set(0,0,n.canvas.width,n.canvas.height),Xe.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ee,disable:he,bindFramebuffer:Ae,drawBuffers:ue,useProgram:Ie,setBlending:rt,setMaterial:Ne,setFlipSided:Se,setCullFace:we,setLineWidth:ft,setPolygonOffset:Ee,setScissorTest:ke,activeTexture:_e,bindTexture:He,unbindTexture:C,compressedTexImage2D:T,compressedTexImage3D:z,texImage2D:ye,texImage3D:ce,updateUBOMapping:X,uniformBlockBinding:W,texStorage2D:fe,texStorage3D:ge,texSubImage2D:J,texSubImage3D:te,compressedTexSubImage2D:K,compressedTexSubImage3D:Te,scissor:xe,viewport:Pe,reset:le}}function oM(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ye,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,T){return d?new OffscreenCanvas(C,T):Hr("canvas")}function x(C,T,z){let J=1,te=He(C);if((te.width>z||te.height>z)&&(J=z/Math.max(te.width,te.height)),J<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let K=Math.floor(J*te.width),Te=Math.floor(J*te.height);u===void 0&&(u=g(K,Te));let fe=T?g(K,Te):u;return fe.width=K,fe.height=Te,fe.getContext("2d").drawImage(C,0,0,K,Te),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+te.width+"x"+te.height+") to ("+K+"x"+Te+")."),fe}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+te.width+"x"+te.height+")."),C;return C}function m(C){return C.generateMipmaps}function p(C){n.generateMipmap(C)}function y(C){return C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?n.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function v(C,T,z,J,te=!1){if(C!==null){if(n[C]!==void 0)return n[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let K=T;if(T===n.RED&&(z===n.FLOAT&&(K=n.R32F),z===n.HALF_FLOAT&&(K=n.R16F),z===n.UNSIGNED_BYTE&&(K=n.R8)),T===n.RED_INTEGER&&(z===n.UNSIGNED_BYTE&&(K=n.R8UI),z===n.UNSIGNED_SHORT&&(K=n.R16UI),z===n.UNSIGNED_INT&&(K=n.R32UI),z===n.BYTE&&(K=n.R8I),z===n.SHORT&&(K=n.R16I),z===n.INT&&(K=n.R32I)),T===n.RG&&(z===n.FLOAT&&(K=n.RG32F),z===n.HALF_FLOAT&&(K=n.RG16F),z===n.UNSIGNED_BYTE&&(K=n.RG8)),T===n.RG_INTEGER&&(z===n.UNSIGNED_BYTE&&(K=n.RG8UI),z===n.UNSIGNED_SHORT&&(K=n.RG16UI),z===n.UNSIGNED_INT&&(K=n.RG32UI),z===n.BYTE&&(K=n.RG8I),z===n.SHORT&&(K=n.RG16I),z===n.INT&&(K=n.RG32I)),T===n.RGB_INTEGER&&(z===n.UNSIGNED_BYTE&&(K=n.RGB8UI),z===n.UNSIGNED_SHORT&&(K=n.RGB16UI),z===n.UNSIGNED_INT&&(K=n.RGB32UI),z===n.BYTE&&(K=n.RGB8I),z===n.SHORT&&(K=n.RGB16I),z===n.INT&&(K=n.RGB32I)),T===n.RGBA_INTEGER&&(z===n.UNSIGNED_BYTE&&(K=n.RGBA8UI),z===n.UNSIGNED_SHORT&&(K=n.RGBA16UI),z===n.UNSIGNED_INT&&(K=n.RGBA32UI),z===n.BYTE&&(K=n.RGBA8I),z===n.SHORT&&(K=n.RGBA16I),z===n.INT&&(K=n.RGBA32I)),T===n.RGB&&(z===n.UNSIGNED_INT_5_9_9_9_REV&&(K=n.RGB9_E5),z===n.UNSIGNED_INT_10F_11F_11F_REV&&(K=n.R11F_G11F_B10F)),T===n.RGBA){let Te=te?Yo:nt.getTransfer(J);z===n.FLOAT&&(K=n.RGBA32F),z===n.HALF_FLOAT&&(K=n.RGBA16F),z===n.UNSIGNED_BYTE&&(K=Te===pt?n.SRGB8_ALPHA8:n.RGBA8),z===n.UNSIGNED_SHORT_4_4_4_4&&(K=n.RGBA4),z===n.UNSIGNED_SHORT_5_5_5_1&&(K=n.RGB5_A1)}return(K===n.R16F||K===n.R32F||K===n.RG16F||K===n.RG32F||K===n.RGBA16F||K===n.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function _(C,T){let z;return C?T===null||T===cs||T===no?z=n.DEPTH24_STENCIL8:T===On?z=n.DEPTH32F_STENCIL8:T===eo&&(z=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===cs||T===no?z=n.DEPTH_COMPONENT24:T===On?z=n.DEPTH_COMPONENT32F:T===eo&&(z=n.DEPTH_COMPONENT16),z}function M(C,T){return m(C)===!0||C.isFramebufferTexture&&C.minFilter!==$t&&C.minFilter!==jt?Math.log2(Math.max(T.width,T.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?T.mipmaps.length:1}function w(C){let T=C.target;T.removeEventListener("dispose",w),R(T),T.isVideoTexture&&h.delete(T)}function A(C){let T=C.target;T.removeEventListener("dispose",A),S(T)}function R(C){let T=i.get(C);if(T.__webglInit===void 0)return;let z=C.source,J=f.get(z);if(J){let te=J[T.__cacheKey];te.usedTimes--,te.usedTimes===0&&b(C),Object.keys(J).length===0&&f.delete(z)}i.remove(C)}function b(C){let T=i.get(C);n.deleteTexture(T.__webglTexture);let z=C.source,J=f.get(z);delete J[T.__cacheKey],o.memory.textures--}function S(C){let T=i.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),i.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(T.__webglFramebuffer[J]))for(let te=0;te<T.__webglFramebuffer[J].length;te++)n.deleteFramebuffer(T.__webglFramebuffer[J][te]);else n.deleteFramebuffer(T.__webglFramebuffer[J]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[J])}else{if(Array.isArray(T.__webglFramebuffer))for(let J=0;J<T.__webglFramebuffer.length;J++)n.deleteFramebuffer(T.__webglFramebuffer[J]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let J=0;J<T.__webglColorRenderbuffer.length;J++)T.__webglColorRenderbuffer[J]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[J]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let z=C.textures;for(let J=0,te=z.length;J<te;J++){let K=i.get(z[J]);K.__webglTexture&&(n.deleteTexture(K.__webglTexture),o.memory.textures--),i.remove(z[J])}i.remove(C)}let I=0;function D(){I=0}function L(){let C=I;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),I+=1,C}function k(C){let T=[];return T.push(C.wrapS),T.push(C.wrapT),T.push(C.wrapR||0),T.push(C.magFilter),T.push(C.minFilter),T.push(C.anisotropy),T.push(C.internalFormat),T.push(C.format),T.push(C.type),T.push(C.generateMipmaps),T.push(C.premultiplyAlpha),T.push(C.flipY),T.push(C.unpackAlignment),T.push(C.colorSpace),T.join()}function O(C,T){let z=i.get(C);if(C.isVideoTexture&&ke(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&z.__version!==C.version){let J=C.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Q(z,C,T);return}}else C.isExternalTexture&&(z.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,z.__webglTexture,n.TEXTURE0+T)}function P(C,T){let z=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&z.__version!==C.version){Q(z,C,T);return}t.bindTexture(n.TEXTURE_2D_ARRAY,z.__webglTexture,n.TEXTURE0+T)}function V(C,T){let z=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&z.__version!==C.version){Q(z,C,T);return}t.bindTexture(n.TEXTURE_3D,z.__webglTexture,n.TEXTURE0+T)}function B(C,T){let z=i.get(C);if(C.version>0&&z.__version!==C.version){ee(z,C,T);return}t.bindTexture(n.TEXTURE_CUBE_MAP,z.__webglTexture,n.TEXTURE0+T)}let q={[rs]:n.REPEAT,[ri]:n.CLAMP_TO_EDGE,[kr]:n.MIRRORED_REPEAT},ie={[$t]:n.NEAREST,[hl]:n.NEAREST_MIPMAP_NEAREST,[Ys]:n.NEAREST_MIPMAP_LINEAR,[jt]:n.LINEAR,[Qr]:n.LINEAR_MIPMAP_NEAREST,[Kn]:n.LINEAR_MIPMAP_LINEAR},pe={[Om]:n.NEVER,[Gm]:n.ALWAYS,[Bm]:n.LESS,[Ju]:n.LEQUAL,[km]:n.EQUAL,[Vm]:n.GEQUAL,[zm]:n.GREATER,[Hm]:n.NOTEQUAL};function me(C,T){if(T.type===On&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===jt||T.magFilter===Qr||T.magFilter===Ys||T.magFilter===Kn||T.minFilter===jt||T.minFilter===Qr||T.minFilter===Ys||T.minFilter===Kn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(C,n.TEXTURE_WRAP_S,q[T.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,q[T.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,q[T.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,ie[T.magFilter]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,ie[T.minFilter]),T.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,pe[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===$t||T.minFilter!==Ys&&T.minFilter!==Kn||T.type===On&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){let z=e.get("EXT_texture_filter_anisotropic");n.texParameterf(C,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function Ce(C,T){let z=!1;C.__webglInit===void 0&&(C.__webglInit=!0,T.addEventListener("dispose",w));let J=T.source,te=f.get(J);te===void 0&&(te={},f.set(J,te));let K=k(T);if(K!==C.__cacheKey){te[K]===void 0&&(te[K]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,z=!0),te[K].usedTimes++;let Te=te[C.__cacheKey];Te!==void 0&&(te[C.__cacheKey].usedTimes--,Te.usedTimes===0&&b(T)),C.__cacheKey=K,C.__webglTexture=te[K].texture}return z}function Xe(C,T,z){return Math.floor(Math.floor(C/z)/T)}function Ge(C,T,z,J){let K=C.updateRanges;if(K.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,T.width,T.height,z,J,T.data);else{K.sort((ce,xe)=>ce.start-xe.start);let Te=0;for(let ce=1;ce<K.length;ce++){let xe=K[Te],Pe=K[ce],X=xe.start+xe.count,W=Xe(Pe.start,T.width,4),le=Xe(xe.start,T.width,4);Pe.start<=X+1&&W===le&&Xe(Pe.start+Pe.count-1,T.width,4)===W?xe.count=Math.max(xe.count,Pe.start+Pe.count-xe.start):(++Te,K[Te]=Pe)}K.length=Te+1;let fe=n.getParameter(n.UNPACK_ROW_LENGTH),ge=n.getParameter(n.UNPACK_SKIP_PIXELS),ye=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,T.width);for(let ce=0,xe=K.length;ce<xe;ce++){let Pe=K[ce],X=Math.floor(Pe.start/4),W=Math.ceil(Pe.count/4),le=X%T.width,F=Math.floor(X/T.width),oe=W,ae=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,le),n.pixelStorei(n.UNPACK_SKIP_ROWS,F),t.texSubImage2D(n.TEXTURE_2D,0,le,F,oe,ae,z,J,T.data)}C.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,fe),n.pixelStorei(n.UNPACK_SKIP_PIXELS,ge),n.pixelStorei(n.UNPACK_SKIP_ROWS,ye)}}function Q(C,T,z){let J=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(J=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(J=n.TEXTURE_3D);let te=Ce(C,T),K=T.source;t.bindTexture(J,C.__webglTexture,n.TEXTURE0+z);let Te=i.get(K);if(K.version!==Te.__version||te===!0){t.activeTexture(n.TEXTURE0+z);let fe=nt.getPrimaries(nt.workingColorSpace),ge=T.colorSpace===ki?null:nt.getPrimaries(T.colorSpace),ye=T.colorSpace===ki||fe===ge?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ye);let ce=x(T.image,!1,s.maxTextureSize);ce=_e(T,ce);let xe=r.convert(T.format,T.colorSpace),Pe=r.convert(T.type),X=v(T.internalFormat,xe,Pe,T.colorSpace,T.isVideoTexture);me(J,T);let W,le=T.mipmaps,F=T.isVideoTexture!==!0,oe=Te.__version===void 0||te===!0,ae=K.dataReady,Me=M(T,ce);if(T.isDepthTexture)X=_(T.format===io,T.type),oe&&(F?t.texStorage2D(n.TEXTURE_2D,1,X,ce.width,ce.height):t.texImage2D(n.TEXTURE_2D,0,X,ce.width,ce.height,0,xe,Pe,null));else if(T.isDataTexture)if(le.length>0){F&&oe&&t.texStorage2D(n.TEXTURE_2D,Me,X,le[0].width,le[0].height);for(let re=0,se=le.length;re<se;re++)W=le[re],F?ae&&t.texSubImage2D(n.TEXTURE_2D,re,0,0,W.width,W.height,xe,Pe,W.data):t.texImage2D(n.TEXTURE_2D,re,X,W.width,W.height,0,xe,Pe,W.data);T.generateMipmaps=!1}else F?(oe&&t.texStorage2D(n.TEXTURE_2D,Me,X,ce.width,ce.height),ae&&Ge(T,ce,xe,Pe)):t.texImage2D(n.TEXTURE_2D,0,X,ce.width,ce.height,0,xe,Pe,ce.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){F&&oe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Me,X,le[0].width,le[0].height,ce.depth);for(let re=0,se=le.length;re<se;re++)if(W=le[re],T.format!==In)if(xe!==null)if(F){if(ae)if(T.layerUpdates.size>0){let Le=of(W.width,W.height,T.format,T.type);for(let We of T.layerUpdates){let lt=W.data.subarray(We*Le/W.data.BYTES_PER_ELEMENT,(We+1)*Le/W.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,re,0,0,We,W.width,W.height,1,xe,lt)}T.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,re,0,0,0,W.width,W.height,ce.depth,xe,W.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,re,X,W.width,W.height,ce.depth,0,W.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else F?ae&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,re,0,0,0,W.width,W.height,ce.depth,xe,Pe,W.data):t.texImage3D(n.TEXTURE_2D_ARRAY,re,X,W.width,W.height,ce.depth,0,xe,Pe,W.data)}else{F&&oe&&t.texStorage2D(n.TEXTURE_2D,Me,X,le[0].width,le[0].height);for(let re=0,se=le.length;re<se;re++)W=le[re],T.format!==In?xe!==null?F?ae&&t.compressedTexSubImage2D(n.TEXTURE_2D,re,0,0,W.width,W.height,xe,W.data):t.compressedTexImage2D(n.TEXTURE_2D,re,X,W.width,W.height,0,W.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):F?ae&&t.texSubImage2D(n.TEXTURE_2D,re,0,0,W.width,W.height,xe,Pe,W.data):t.texImage2D(n.TEXTURE_2D,re,X,W.width,W.height,0,xe,Pe,W.data)}else if(T.isDataArrayTexture)if(F){if(oe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Me,X,ce.width,ce.height,ce.depth),ae)if(T.layerUpdates.size>0){let re=of(ce.width,ce.height,T.format,T.type);for(let se of T.layerUpdates){let Le=ce.data.subarray(se*re/ce.data.BYTES_PER_ELEMENT,(se+1)*re/ce.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,se,ce.width,ce.height,1,xe,Pe,Le)}T.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ce.width,ce.height,ce.depth,xe,Pe,ce.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,X,ce.width,ce.height,ce.depth,0,xe,Pe,ce.data);else if(T.isData3DTexture)F?(oe&&t.texStorage3D(n.TEXTURE_3D,Me,X,ce.width,ce.height,ce.depth),ae&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ce.width,ce.height,ce.depth,xe,Pe,ce.data)):t.texImage3D(n.TEXTURE_3D,0,X,ce.width,ce.height,ce.depth,0,xe,Pe,ce.data);else if(T.isFramebufferTexture){if(oe)if(F)t.texStorage2D(n.TEXTURE_2D,Me,X,ce.width,ce.height);else{let re=ce.width,se=ce.height;for(let Le=0;Le<Me;Le++)t.texImage2D(n.TEXTURE_2D,Le,X,re,se,0,xe,Pe,null),re>>=1,se>>=1}}else if(le.length>0){if(F&&oe){let re=He(le[0]);t.texStorage2D(n.TEXTURE_2D,Me,X,re.width,re.height)}for(let re=0,se=le.length;re<se;re++)W=le[re],F?ae&&t.texSubImage2D(n.TEXTURE_2D,re,0,0,xe,Pe,W):t.texImage2D(n.TEXTURE_2D,re,X,xe,Pe,W);T.generateMipmaps=!1}else if(F){if(oe){let re=He(ce);t.texStorage2D(n.TEXTURE_2D,Me,X,re.width,re.height)}ae&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,xe,Pe,ce)}else t.texImage2D(n.TEXTURE_2D,0,X,xe,Pe,ce);m(T)&&p(J),Te.__version=K.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function ee(C,T,z){if(T.image.length!==6)return;let J=Ce(C,T),te=T.source;t.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+z);let K=i.get(te);if(te.version!==K.__version||J===!0){t.activeTexture(n.TEXTURE0+z);let Te=nt.getPrimaries(nt.workingColorSpace),fe=T.colorSpace===ki?null:nt.getPrimaries(T.colorSpace),ge=T.colorSpace===ki||Te===fe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ge);let ye=T.isCompressedTexture||T.image[0].isCompressedTexture,ce=T.image[0]&&T.image[0].isDataTexture,xe=[];for(let se=0;se<6;se++)!ye&&!ce?xe[se]=x(T.image[se],!0,s.maxCubemapSize):xe[se]=ce?T.image[se].image:T.image[se],xe[se]=_e(T,xe[se]);let Pe=xe[0],X=r.convert(T.format,T.colorSpace),W=r.convert(T.type),le=v(T.internalFormat,X,W,T.colorSpace),F=T.isVideoTexture!==!0,oe=K.__version===void 0||J===!0,ae=te.dataReady,Me=M(T,Pe);me(n.TEXTURE_CUBE_MAP,T);let re;if(ye){F&&oe&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Me,le,Pe.width,Pe.height);for(let se=0;se<6;se++){re=xe[se].mipmaps;for(let Le=0;Le<re.length;Le++){let We=re[Le];T.format!==In?X!==null?F?ae&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,Le,0,0,We.width,We.height,X,We.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,Le,le,We.width,We.height,0,We.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):F?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,Le,0,0,We.width,We.height,X,W,We.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,Le,le,We.width,We.height,0,X,W,We.data)}}}else{if(re=T.mipmaps,F&&oe){re.length>0&&Me++;let se=He(xe[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Me,le,se.width,se.height)}for(let se=0;se<6;se++)if(ce){F?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,0,0,xe[se].width,xe[se].height,X,W,xe[se].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,le,xe[se].width,xe[se].height,0,X,W,xe[se].data);for(let Le=0;Le<re.length;Le++){let lt=re[Le].image[se].image;F?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,Le+1,0,0,lt.width,lt.height,X,W,lt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,Le+1,le,lt.width,lt.height,0,X,W,lt.data)}}else{F?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,0,0,X,W,xe[se]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,le,X,W,xe[se]);for(let Le=0;Le<re.length;Le++){let We=re[Le];F?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,Le+1,0,0,X,W,We.image[se]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,Le+1,le,X,W,We.image[se])}}}m(T)&&p(n.TEXTURE_CUBE_MAP),K.__version=te.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function he(C,T,z,J,te,K){let Te=r.convert(z.format,z.colorSpace),fe=r.convert(z.type),ge=v(z.internalFormat,Te,fe,z.colorSpace),ye=i.get(T),ce=i.get(z);if(ce.__renderTarget=T,!ye.__hasExternalTextures){let xe=Math.max(1,T.width>>K),Pe=Math.max(1,T.height>>K);te===n.TEXTURE_3D||te===n.TEXTURE_2D_ARRAY?t.texImage3D(te,K,ge,xe,Pe,T.depth,0,Te,fe,null):t.texImage2D(te,K,ge,xe,Pe,0,Te,fe,null)}t.bindFramebuffer(n.FRAMEBUFFER,C),Ee(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,J,te,ce.__webglTexture,0,ft(T)):(te===n.TEXTURE_2D||te>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,J,te,ce.__webglTexture,K),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ae(C,T,z){if(n.bindRenderbuffer(n.RENDERBUFFER,C),T.depthBuffer){let J=T.depthTexture,te=J&&J.isDepthTexture?J.type:null,K=_(T.stencilBuffer,te),Te=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,fe=ft(T);Ee(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,fe,K,T.width,T.height):z?n.renderbufferStorageMultisample(n.RENDERBUFFER,fe,K,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,K,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Te,n.RENDERBUFFER,C)}else{let J=T.textures;for(let te=0;te<J.length;te++){let K=J[te],Te=r.convert(K.format,K.colorSpace),fe=r.convert(K.type),ge=v(K.internalFormat,Te,fe,K.colorSpace),ye=ft(T);z&&Ee(T)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,ye,ge,T.width,T.height):Ee(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ye,ge,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,ge,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ue(C,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,C),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let J=i.get(T.depthTexture);J.__renderTarget=T,(!J.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),O(T.depthTexture,0);let te=J.__webglTexture,K=ft(T);if(T.depthTexture.format===zr)Ee(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,te,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,te,0);else if(T.depthTexture.format===io)Ee(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,te,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,te,0);else throw new Error("Unknown depthTexture format")}function Ie(C){let T=i.get(C),z=C.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==C.depthTexture){let J=C.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),J){let te=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,J.removeEventListener("dispose",te)};J.addEventListener("dispose",te),T.__depthDisposeCallback=te}T.__boundDepthTexture=J}if(C.depthTexture&&!T.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");let J=C.texture.mipmaps;J&&J.length>0?ue(T.__webglFramebuffer[0],C):ue(T.__webglFramebuffer,C)}else if(z){T.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[J]),T.__webglDepthbuffer[J]===void 0)T.__webglDepthbuffer[J]=n.createRenderbuffer(),Ae(T.__webglDepthbuffer[J],C,!1);else{let te=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,K=T.__webglDepthbuffer[J];n.bindRenderbuffer(n.RENDERBUFFER,K),n.framebufferRenderbuffer(n.FRAMEBUFFER,te,n.RENDERBUFFER,K)}}else{let J=C.texture.mipmaps;if(J&&J.length>0?t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),Ae(T.__webglDepthbuffer,C,!1);else{let te=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,K=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,K),n.framebufferRenderbuffer(n.FRAMEBUFFER,te,n.RENDERBUFFER,K)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function et(C,T,z){let J=i.get(C);T!==void 0&&he(J.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),z!==void 0&&Ie(C)}function U(C){let T=C.texture,z=i.get(C),J=i.get(T);C.addEventListener("dispose",A);let te=C.textures,K=C.isWebGLCubeRenderTarget===!0,Te=te.length>1;if(Te||(J.__webglTexture===void 0&&(J.__webglTexture=n.createTexture()),J.__version=T.version,o.memory.textures++),K){z.__webglFramebuffer=[];for(let fe=0;fe<6;fe++)if(T.mipmaps&&T.mipmaps.length>0){z.__webglFramebuffer[fe]=[];for(let ge=0;ge<T.mipmaps.length;ge++)z.__webglFramebuffer[fe][ge]=n.createFramebuffer()}else z.__webglFramebuffer[fe]=n.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){z.__webglFramebuffer=[];for(let fe=0;fe<T.mipmaps.length;fe++)z.__webglFramebuffer[fe]=n.createFramebuffer()}else z.__webglFramebuffer=n.createFramebuffer();if(Te)for(let fe=0,ge=te.length;fe<ge;fe++){let ye=i.get(te[fe]);ye.__webglTexture===void 0&&(ye.__webglTexture=n.createTexture(),o.memory.textures++)}if(C.samples>0&&Ee(C)===!1){z.__webglMultisampledFramebuffer=n.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let fe=0;fe<te.length;fe++){let ge=te[fe];z.__webglColorRenderbuffer[fe]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,z.__webglColorRenderbuffer[fe]);let ye=r.convert(ge.format,ge.colorSpace),ce=r.convert(ge.type),xe=v(ge.internalFormat,ye,ce,ge.colorSpace,C.isXRRenderTarget===!0),Pe=ft(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,Pe,xe,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+fe,n.RENDERBUFFER,z.__webglColorRenderbuffer[fe])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&(z.__webglDepthRenderbuffer=n.createRenderbuffer(),Ae(z.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(K){t.bindTexture(n.TEXTURE_CUBE_MAP,J.__webglTexture),me(n.TEXTURE_CUBE_MAP,T);for(let fe=0;fe<6;fe++)if(T.mipmaps&&T.mipmaps.length>0)for(let ge=0;ge<T.mipmaps.length;ge++)he(z.__webglFramebuffer[fe][ge],C,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,ge);else he(z.__webglFramebuffer[fe],C,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0);m(T)&&p(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Te){for(let fe=0,ge=te.length;fe<ge;fe++){let ye=te[fe],ce=i.get(ye),xe=n.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(xe=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(xe,ce.__webglTexture),me(xe,ye),he(z.__webglFramebuffer,C,ye,n.COLOR_ATTACHMENT0+fe,xe,0),m(ye)&&p(xe)}t.unbindTexture()}else{let fe=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(fe=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(fe,J.__webglTexture),me(fe,T),T.mipmaps&&T.mipmaps.length>0)for(let ge=0;ge<T.mipmaps.length;ge++)he(z.__webglFramebuffer[ge],C,T,n.COLOR_ATTACHMENT0,fe,ge);else he(z.__webglFramebuffer,C,T,n.COLOR_ATTACHMENT0,fe,0);m(T)&&p(fe),t.unbindTexture()}C.depthBuffer&&Ie(C)}function rt(C){let T=C.textures;for(let z=0,J=T.length;z<J;z++){let te=T[z];if(m(te)){let K=y(C),Te=i.get(te).__webglTexture;t.bindTexture(K,Te),p(K),t.unbindTexture()}}}let Ne=[],Se=[];function we(C){if(C.samples>0){if(Ee(C)===!1){let T=C.textures,z=C.width,J=C.height,te=n.COLOR_BUFFER_BIT,K=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Te=i.get(C),fe=T.length>1;if(fe)for(let ye=0;ye<T.length;ye++)t.bindFramebuffer(n.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ye,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Te.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ye,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Te.__webglMultisampledFramebuffer);let ge=C.texture.mipmaps;ge&&ge.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Te.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Te.__webglFramebuffer);for(let ye=0;ye<T.length;ye++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(te|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(te|=n.STENCIL_BUFFER_BIT)),fe){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Te.__webglColorRenderbuffer[ye]);let ce=i.get(T[ye]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ce,0)}n.blitFramebuffer(0,0,z,J,0,0,z,J,te,n.NEAREST),c===!0&&(Ne.length=0,Se.length=0,Ne.push(n.COLOR_ATTACHMENT0+ye),C.depthBuffer&&C.resolveDepthBuffer===!1&&(Ne.push(K),Se.push(K),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Se)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ne))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),fe)for(let ye=0;ye<T.length;ye++){t.bindFramebuffer(n.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ye,n.RENDERBUFFER,Te.__webglColorRenderbuffer[ye]);let ce=i.get(T[ye]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Te.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ye,n.TEXTURE_2D,ce,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Te.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&c){let T=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}}function ft(C){return Math.min(s.maxSamples,C.samples)}function Ee(C){let T=i.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function ke(C){let T=o.render.frame;h.get(C)!==T&&(h.set(C,T),C.update())}function _e(C,T){let z=C.colorSpace,J=C.format,te=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||z!==Qt&&z!==ki&&(nt.getTransfer(z)===pt?(J!==In||te!==Jn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),T}function He(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=L,this.resetTextureUnits=D,this.setTexture2D=O,this.setTexture2DArray=P,this.setTexture3D=V,this.setTextureCube=B,this.rebindTextures=et,this.setupRenderTarget=U,this.updateRenderTargetMipmap=rt,this.updateMultisampleRenderTarget=we,this.setupDepthRenderbuffer=Ie,this.setupFrameBufferTexture=he,this.useMultisampledRTT=Ee}function aM(n,e){function t(i,s=ki){let r,o=nt.getTransfer(s);if(i===Jn)return n.UNSIGNED_BYTE;if(i===fl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===dl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Wu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Xu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Vu)return n.BYTE;if(i===Gu)return n.SHORT;if(i===eo)return n.UNSIGNED_SHORT;if(i===ul)return n.INT;if(i===cs)return n.UNSIGNED_INT;if(i===On)return n.FLOAT;if(i===to)return n.HALF_FLOAT;if(i===qu)return n.ALPHA;if(i===Yu)return n.RGB;if(i===In)return n.RGBA;if(i===zr)return n.DEPTH_COMPONENT;if(i===io)return n.DEPTH_STENCIL;if(i===pl)return n.RED;if(i===ml)return n.RED_INTEGER;if(i===Zu)return n.RG;if(i===gl)return n.RG_INTEGER;if(i===xl)return n.RGBA_INTEGER;if(i===va||i===ba||i===Ma||i===Sa)if(o===pt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===va)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ba)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Sa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===va)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ba)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ma)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Sa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===yl||i===_l||i===vl||i===bl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===yl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===_l)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===vl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===bl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ml||i===Sl||i===wl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Ml||i===Sl)return o===pt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===wl)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Tl||i===Al||i===El||i===Rl||i===Cl||i===Il||i===Pl||i===Ll||i===Dl||i===Nl||i===Ul||i===Fl||i===Ol||i===Bl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Tl)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Al)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===El)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Rl)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Cl)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Il)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Pl)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ll)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Dl)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Nl)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ul)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Fl)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ol)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Bl)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===kl||i===zl||i===Hl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===kl)return o===pt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===zl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Hl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Vl||i===Gl||i===Wl||i===Xl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Vl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Gl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Wl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Xl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===no?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var cM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,lM=`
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

}`,_f=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new ca(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Zn({vertexShader:cM,fragmentShader:lM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new $e(new Pi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},vf=class extends ai{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,g=null,x=typeof XRWebGLBinding<"u",m=new _f,p={},y=t.getContextAttributes(),v=null,_=null,M=[],w=[],A=new Ye,R=null,b=new qt;b.viewport=new ut;let S=new qt;S.viewport=new ut;let I=[b,S],D=new $c,L=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let ee=M[Q];return ee===void 0&&(ee=new Wr,M[Q]=ee),ee.getTargetRaySpace()},this.getControllerGrip=function(Q){let ee=M[Q];return ee===void 0&&(ee=new Wr,M[Q]=ee),ee.getGripSpace()},this.getHand=function(Q){let ee=M[Q];return ee===void 0&&(ee=new Wr,M[Q]=ee),ee.getHandSpace()};function O(Q){let ee=w.indexOf(Q.inputSource);if(ee===-1)return;let he=M[ee];he!==void 0&&(he.update(Q.inputSource,Q.frame,l||o),he.dispatchEvent({type:Q.type,data:Q.inputSource}))}function P(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",P),s.removeEventListener("inputsourceschange",V);for(let Q=0;Q<M.length;Q++){let ee=w[Q];ee!==null&&(w[Q]=null,M[Q].disconnect(ee))}L=null,k=null,m.reset();for(let Q in p)delete p[Q];e.setRenderTarget(v),d=null,f=null,u=null,s=null,_=null,Ge.stop(),i.isPresenting=!1,e.setPixelRatio(R),e.setSize(A.width,A.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){r=Q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){a=Q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Q){l=Q},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Q){if(s=Q,s!==null){if(v=e.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",P),s.addEventListener("inputsourceschange",V),y.xrCompatible!==!0&&await t.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(A),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let he=null,Ae=null,ue=null;y.depth&&(ue=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,he=y.stencil?io:zr,Ae=y.stencil?no:cs);let Ie={colorFormat:t.RGBA8,depthFormat:ue,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Ie),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),_=new ci(f.textureWidth,f.textureHeight,{format:In,type:Jn,depthTexture:new aa(f.textureWidth,f.textureHeight,Ae,void 0,void 0,void 0,void 0,void 0,void 0,he),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let he={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,he),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new ci(d.framebufferWidth,d.framebufferHeight,{format:In,type:Jn,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Ge.setContext(s),Ge.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function V(Q){for(let ee=0;ee<Q.removed.length;ee++){let he=Q.removed[ee],Ae=w.indexOf(he);Ae>=0&&(w[Ae]=null,M[Ae].disconnect(he))}for(let ee=0;ee<Q.added.length;ee++){let he=Q.added[ee],Ae=w.indexOf(he);if(Ae===-1){for(let Ie=0;Ie<M.length;Ie++)if(Ie>=w.length){w.push(he),Ae=Ie;break}else if(w[Ie]===null){w[Ie]=he,Ae=Ie;break}if(Ae===-1)break}let ue=M[Ae];ue&&ue.connect(he)}}let B=new H,q=new H;function ie(Q,ee,he){B.setFromMatrixPosition(ee.matrixWorld),q.setFromMatrixPosition(he.matrixWorld);let Ae=B.distanceTo(q),ue=ee.projectionMatrix.elements,Ie=he.projectionMatrix.elements,et=ue[14]/(ue[10]-1),U=ue[14]/(ue[10]+1),rt=(ue[9]+1)/ue[5],Ne=(ue[9]-1)/ue[5],Se=(ue[8]-1)/ue[0],we=(Ie[8]+1)/Ie[0],ft=et*Se,Ee=et*we,ke=Ae/(-Se+we),_e=ke*-Se;if(ee.matrixWorld.decompose(Q.position,Q.quaternion,Q.scale),Q.translateX(_e),Q.translateZ(ke),Q.matrixWorld.compose(Q.position,Q.quaternion,Q.scale),Q.matrixWorldInverse.copy(Q.matrixWorld).invert(),ue[10]===-1)Q.projectionMatrix.copy(ee.projectionMatrix),Q.projectionMatrixInverse.copy(ee.projectionMatrixInverse);else{let He=et+ke,C=U+ke,T=ft-_e,z=Ee+(Ae-_e),J=rt*U/C*He,te=Ne*U/C*He;Q.projectionMatrix.makePerspective(T,z,J,te,He,C),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert()}}function pe(Q,ee){ee===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(ee.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(s===null)return;let ee=Q.near,he=Q.far;m.texture!==null&&(m.depthNear>0&&(ee=m.depthNear),m.depthFar>0&&(he=m.depthFar)),D.near=S.near=b.near=ee,D.far=S.far=b.far=he,(L!==D.near||k!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),L=D.near,k=D.far),D.layers.mask=Q.layers.mask|6,b.layers.mask=D.layers.mask&3,S.layers.mask=D.layers.mask&5;let Ae=Q.parent,ue=D.cameras;pe(D,Ae);for(let Ie=0;Ie<ue.length;Ie++)pe(ue[Ie],Ae);ue.length===2?ie(D,b,S):D.projectionMatrix.copy(b.projectionMatrix),me(Q,D,Ae)};function me(Q,ee,he){he===null?Q.matrix.copy(ee.matrixWorld):(Q.matrix.copy(he.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(ee.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(ee.projectionMatrix),Q.projectionMatrixInverse.copy(ee.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=Os*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(Q){c=Q,f!==null&&(f.fixedFoveation=Q),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Q)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(D)},this.getCameraTexture=function(Q){return p[Q]};let Ce=null;function Xe(Q,ee){if(h=ee.getViewerPose(l||o),g=ee,h!==null){let he=h.views;d!==null&&(e.setRenderTargetFramebuffer(_,d.framebuffer),e.setRenderTarget(_));let Ae=!1;he.length!==D.cameras.length&&(D.cameras.length=0,Ae=!0);for(let U=0;U<he.length;U++){let rt=he[U],Ne=null;if(d!==null)Ne=d.getViewport(rt);else{let we=u.getViewSubImage(f,rt);Ne=we.viewport,U===0&&(e.setRenderTargetTextures(_,we.colorTexture,we.depthStencilTexture),e.setRenderTarget(_))}let Se=I[U];Se===void 0&&(Se=new qt,Se.layers.enable(U),Se.viewport=new ut,I[U]=Se),Se.matrix.fromArray(rt.transform.matrix),Se.matrix.decompose(Se.position,Se.quaternion,Se.scale),Se.projectionMatrix.fromArray(rt.projectionMatrix),Se.projectionMatrixInverse.copy(Se.projectionMatrix).invert(),Se.viewport.set(Ne.x,Ne.y,Ne.width,Ne.height),U===0&&(D.matrix.copy(Se.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),Ae===!0&&D.cameras.push(Se)}let ue=s.enabledFeatures;if(ue&&ue.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=i.getBinding();let U=u.getDepthInformation(he[0]);U&&U.isValid&&U.texture&&m.init(U,s.renderState)}if(ue&&ue.includes("camera-access")&&x){e.state.unbindTexture(),u=i.getBinding();for(let U=0;U<he.length;U++){let rt=he[U].camera;if(rt){let Ne=p[rt];Ne||(Ne=new ca,p[rt]=Ne);let Se=u.getCameraImage(rt);Ne.sourceTexture=Se}}}}for(let he=0;he<M.length;he++){let Ae=w[he],ue=M[he];Ae!==null&&ue!==void 0&&ue.update(Ae,ee,l||o)}Ce&&Ce(Q,ee),ee.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ee}),g=null}let Ge=new _g;Ge.setAnimationLoop(Xe),this.setAnimationLoop=function(Q){Ce=Q},this.dispose=function(){}}},Js=new Fn,hM=new Ke;function uM(n,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,nf(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,y,v,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,_)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,y,v):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===tn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===tn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let y=e.get(p),v=y.envMap,_=y.envMapRotation;v&&(m.envMap.value=v,Js.copy(_),Js.x*=-1,Js.y*=-1,Js.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Js.y*=-1,Js.z*=-1),m.envMapRotation.value.setFromMatrix4(hM.makeRotationFromEuler(Js)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,y,v){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*y,m.scale.value=v*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,y){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===tn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let y=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function fM(n,e,t,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,v){let _=v.program;i.uniformBlockBinding(y,_)}function l(y,v){let _=s[y.id];_===void 0&&(g(y),_=h(y),s[y.id]=_,y.addEventListener("dispose",m));let M=v.program;i.updateUBOMapping(y,M);let w=e.render.frame;r[y.id]!==w&&(f(y),r[y.id]=w)}function h(y){let v=u();y.__bindingPointIndex=v;let _=n.createBuffer(),M=y.__size,w=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,_),n.bufferData(n.UNIFORM_BUFFER,M,w),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,v,_),_}function u(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(y){let v=s[y.id],_=y.uniforms,M=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,v);for(let w=0,A=_.length;w<A;w++){let R=Array.isArray(_[w])?_[w]:[_[w]];for(let b=0,S=R.length;b<S;b++){let I=R[b];if(d(I,w,b,M)===!0){let D=I.__offset,L=Array.isArray(I.value)?I.value:[I.value],k=0;for(let O=0;O<L.length;O++){let P=L[O],V=x(P);typeof P=="number"||typeof P=="boolean"?(I.__data[0]=P,n.bufferSubData(n.UNIFORM_BUFFER,D+k,I.__data)):P.isMatrix3?(I.__data[0]=P.elements[0],I.__data[1]=P.elements[1],I.__data[2]=P.elements[2],I.__data[3]=0,I.__data[4]=P.elements[3],I.__data[5]=P.elements[4],I.__data[6]=P.elements[5],I.__data[7]=0,I.__data[8]=P.elements[6],I.__data[9]=P.elements[7],I.__data[10]=P.elements[8],I.__data[11]=0):(P.toArray(I.__data,k),k+=V.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,D,I.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(y,v,_,M){let w=y.value,A=v+"_"+_;if(M[A]===void 0)return typeof w=="number"||typeof w=="boolean"?M[A]=w:M[A]=w.clone(),!0;{let R=M[A];if(typeof w=="number"||typeof w=="boolean"){if(R!==w)return M[A]=w,!0}else if(R.equals(w)===!1)return R.copy(w),!0}return!1}function g(y){let v=y.uniforms,_=0,M=16;for(let A=0,R=v.length;A<R;A++){let b=Array.isArray(v[A])?v[A]:[v[A]];for(let S=0,I=b.length;S<I;S++){let D=b[S],L=Array.isArray(D.value)?D.value:[D.value];for(let k=0,O=L.length;k<O;k++){let P=L[k],V=x(P),B=_%M,q=B%V.boundary,ie=B+q;_+=q,ie!==0&&M-ie<V.storage&&(_+=M-ie),D.__data=new Float32Array(V.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=_,_+=V.storage}}}let w=_%M;return w>0&&(_+=M-w),y.__size=_,y.__cache={},this}function x(y){let v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=48,v.storage=48):y.isMatrix4?(v.boundary=64,v.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),v}function m(y){let v=y.target;v.removeEventListener("dispose",m);let _=o.indexOf(v.__bindingPointIndex);o.splice(_,1),n.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function p(){for(let y in s)n.deleteBuffer(s[y]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}var $l=class{constructor(e={}){let{canvas:t=Wm(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,y=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Bi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,M=!1;this._outputColorSpace=Rt;let w=0,A=0,R=null,b=-1,S=null,I=new ut,D=new ut,L=null,k=new Ue(0),O=0,P=t.width,V=t.height,B=1,q=null,ie=null,pe=new ut(0,0,P,V),me=new ut(0,0,P,V),Ce=!1,Xe=new Zr,Ge=!1,Q=!1,ee=new Ke,he=new H,Ae=new ut,ue={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ie=!1;function et(){return R===null?B:1}let U=i;function rt(E,Y){return t.getContext(E,Y)}try{let E={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",ae,!1),t.addEventListener("webglcontextrestored",Me,!1),t.addEventListener("webglcontextcreationerror",re,!1),U===null){let Y="webgl2";if(U=rt(Y,E),U===null)throw rt(Y)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let Ne,Se,we,ft,Ee,ke,_e,He,C,T,z,J,te,K,Te,fe,ge,ye,ce,xe,Pe,X,W,le;function F(){Ne=new I1(U),Ne.init(),X=new aM(U,Ne),Se=new S1(U,Ne,e,X),we=new rM(U,Ne),Se.reversedDepthBuffer&&f&&we.buffers.depth.setReversed(!0),ft=new D1(U),Ee=new qb,ke=new oM(U,Ne,we,Ee,Se,X,ft),_e=new T1(_),He=new C1(_),C=new ky(U),W=new b1(U,C),T=new P1(U,C,ft,W),z=new U1(U,T,C,ft),ce=new N1(U,Se,ke),fe=new w1(Ee),J=new Xb(_,_e,He,Ne,Se,W,fe),te=new uM(_,Ee),K=new Zb,Te=new eM(Ne),ye=new v1(_,_e,He,we,z,d,c),ge=new iM(_,z,Se),le=new fM(U,ft,Se,we),xe=new M1(U,Ne,ft),Pe=new L1(U,Ne,ft),ft.programs=J.programs,_.capabilities=Se,_.extensions=Ne,_.properties=Ee,_.renderLists=K,_.shadowMap=ge,_.state=we,_.info=ft}F();let oe=new vf(_,U);this.xr=oe,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let E=Ne.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=Ne.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return B},this.setPixelRatio=function(E){E!==void 0&&(B=E,this.setSize(P,V,!1))},this.getSize=function(E){return E.set(P,V)},this.setSize=function(E,Y,$=!0){if(oe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}P=E,V=Y,t.width=Math.floor(E*B),t.height=Math.floor(Y*B),$===!0&&(t.style.width=E+"px",t.style.height=Y+"px"),this.setViewport(0,0,E,Y)},this.getDrawingBufferSize=function(E){return E.set(P*B,V*B).floor()},this.setDrawingBufferSize=function(E,Y,$){P=E,V=Y,B=$,t.width=Math.floor(E*$),t.height=Math.floor(Y*$),this.setViewport(0,0,E,Y)},this.getCurrentViewport=function(E){return E.copy(I)},this.getViewport=function(E){return E.copy(pe)},this.setViewport=function(E,Y,$,j){E.isVector4?pe.set(E.x,E.y,E.z,E.w):pe.set(E,Y,$,j),we.viewport(I.copy(pe).multiplyScalar(B).round())},this.getScissor=function(E){return E.copy(me)},this.setScissor=function(E,Y,$,j){E.isVector4?me.set(E.x,E.y,E.z,E.w):me.set(E,Y,$,j),we.scissor(D.copy(me).multiplyScalar(B).round())},this.getScissorTest=function(){return Ce},this.setScissorTest=function(E){we.setScissorTest(Ce=E)},this.setOpaqueSort=function(E){q=E},this.setTransparentSort=function(E){ie=E},this.getClearColor=function(E){return E.copy(ye.getClearColor())},this.setClearColor=function(){ye.setClearColor(...arguments)},this.getClearAlpha=function(){return ye.getClearAlpha()},this.setClearAlpha=function(){ye.setClearAlpha(...arguments)},this.clear=function(E=!0,Y=!0,$=!0){let j=0;if(E){let Z=!1;if(R!==null){let de=R.texture.format;Z=de===xl||de===gl||de===ml}if(Z){let de=R.texture.type,be=de===Jn||de===cs||de===eo||de===no||de===fl||de===dl,De=ye.getClearColor(),Re=ye.getClearAlpha(),ze=De.r,Ve=De.g,Fe=De.b;be?(g[0]=ze,g[1]=Ve,g[2]=Fe,g[3]=Re,U.clearBufferuiv(U.COLOR,0,g)):(x[0]=ze,x[1]=Ve,x[2]=Fe,x[3]=Re,U.clearBufferiv(U.COLOR,0,x))}else j|=U.COLOR_BUFFER_BIT}Y&&(j|=U.DEPTH_BUFFER_BIT),$&&(j|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ae,!1),t.removeEventListener("webglcontextrestored",Me,!1),t.removeEventListener("webglcontextcreationerror",re,!1),ye.dispose(),K.dispose(),Te.dispose(),Ee.dispose(),_e.dispose(),He.dispose(),z.dispose(),W.dispose(),le.dispose(),J.dispose(),oe.dispose(),oe.removeEventListener("sessionstart",mn),oe.removeEventListener("sessionend",xr),ii.stop()};function ae(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function Me(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;let E=ft.autoReset,Y=ge.enabled,$=ge.autoUpdate,j=ge.needsUpdate,Z=ge.type;F(),ft.autoReset=E,ge.enabled=Y,ge.autoUpdate=$,ge.needsUpdate=j,ge.type=Z}function re(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function se(E){let Y=E.target;Y.removeEventListener("dispose",se),Le(Y)}function Le(E){We(E),Ee.remove(E)}function We(E){let Y=Ee.get(E).programs;Y!==void 0&&(Y.forEach(function($){J.releaseProgram($)}),E.isShaderMaterial&&J.releaseShaderCache(E))}this.renderBufferDirect=function(E,Y,$,j,Z,de){Y===null&&(Y=ue);let be=Z.isMesh&&Z.matrixWorld.determinant()<0,De=Ex(E,Y,$,j,Z);we.setMaterial(j,be);let Re=$.index,ze=1;if(j.wireframe===!0){if(Re=T.getWireframeAttribute($),Re===void 0)return;ze=2}let Ve=$.drawRange,Fe=$.attributes.position,tt=Ve.start*ze,mt=(Ve.start+Ve.count)*ze;de!==null&&(tt=Math.max(tt,de.start*ze),mt=Math.min(mt,(de.start+de.count)*ze)),Re!==null?(tt=Math.max(tt,0),mt=Math.min(mt,Re.count)):Fe!=null&&(tt=Math.max(tt,0),mt=Math.min(mt,Fe.count));let It=mt-tt;if(It<0||It===1/0)return;W.setup(Z,j,De,$,Re);let bt,yt=xe;if(Re!==null&&(bt=C.get(Re),yt=Pe,yt.setIndex(bt)),Z.isMesh)j.wireframe===!0?(we.setLineWidth(j.wireframeLinewidth*et()),yt.setMode(U.LINES)):yt.setMode(U.TRIANGLES);else if(Z.isLine){let Be=j.linewidth;Be===void 0&&(Be=1),we.setLineWidth(Be*et()),Z.isLineSegments?yt.setMode(U.LINES):Z.isLineLoop?yt.setMode(U.LINE_LOOP):yt.setMode(U.LINE_STRIP)}else Z.isPoints?yt.setMode(U.POINTS):Z.isSprite&&yt.setMode(U.TRIANGLES);if(Z.isBatchedMesh)if(Z._multiDrawInstances!==null)Vr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),yt.renderMultiDrawInstances(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount,Z._multiDrawInstances);else if(Ne.get("WEBGL_multi_draw"))yt.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{let Be=Z._multiDrawStarts,At=Z._multiDrawCounts,ht=Z._multiDrawCount,wn=Re?C.get(Re).bytesPerElement:1,vr=Ee.get(j).currentProgram.getUniforms();for(let Tn=0;Tn<ht;Tn++)vr.setValue(U,"_gl_DrawID",Tn),yt.render(Be[Tn]/wn,At[Tn])}else if(Z.isInstancedMesh)yt.renderInstances(tt,It,Z.count);else if($.isInstancedBufferGeometry){let Be=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,At=Math.min($.instanceCount,Be);yt.renderInstances(tt,It,At)}else yt.render(tt,It)};function lt(E,Y,$){E.transparent===!0&&E.side===_n&&E.forceSinglePass===!1?(E.side=tn,E.needsUpdate=!0,Jt(E,Y,$),E.side=Yn,E.needsUpdate=!0,Jt(E,Y,$),E.side=_n):Jt(E,Y,$)}this.compile=function(E,Y,$=null){$===null&&($=E),p=Te.get($),p.init(Y),v.push(p),$.traverseVisible(function(Z){Z.isLight&&Z.layers.test(Y.layers)&&(p.pushLight(Z),Z.castShadow&&p.pushShadow(Z))}),E!==$&&E.traverseVisible(function(Z){Z.isLight&&Z.layers.test(Y.layers)&&(p.pushLight(Z),Z.castShadow&&p.pushShadow(Z))}),p.setupLights();let j=new Set;return E.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let de=Z.material;if(de)if(Array.isArray(de))for(let be=0;be<de.length;be++){let De=de[be];lt(De,$,Z),j.add(De)}else lt(de,$,Z),j.add(de)}),p=v.pop(),j},this.compileAsync=function(E,Y,$=null){let j=this.compile(E,Y,$);return new Promise(Z=>{function de(){if(j.forEach(function(be){Ee.get(be).currentProgram.isReady()&&j.delete(be)}),j.size===0){Z(E);return}setTimeout(de,10)}Ne.get("KHR_parallel_shader_compile")!==null?de():setTimeout(de,10)})};let at=null;function Sn(E){at&&at(E)}function mn(){ii.stop()}function xr(){ii.start()}let ii=new _g;ii.setAnimationLoop(Sn),typeof self<"u"&&ii.setContext(self),this.setAnimationLoop=function(E){at=E,oe.setAnimationLoop(E),E===null?ii.stop():ii.start()},oe.addEventListener("sessionstart",mn),oe.addEventListener("sessionend",xr),this.render=function(E,Y){if(Y!==void 0&&Y.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),oe.enabled===!0&&oe.isPresenting===!0&&(oe.cameraAutoUpdate===!0&&oe.updateCamera(Y),Y=oe.getCamera()),E.isScene===!0&&E.onBeforeRender(_,E,Y,R),p=Te.get(E,v.length),p.init(Y),v.push(p),ee.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),Xe.setFromProjectionMatrix(ee,Xn,Y.reversedDepth),Q=this.localClippingEnabled,Ge=fe.init(this.clippingPlanes,Q),m=K.get(E,y.length),m.init(),y.push(m),oe.enabled===!0&&oe.isPresenting===!0){let de=_.xr.getDepthSensingMesh();de!==null&&yr(de,Y,-1/0,_.sortObjects)}yr(E,Y,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(q,ie),Ie=oe.enabled===!1||oe.isPresenting===!1||oe.hasDepthSensing()===!1,Ie&&ye.addToRenderList(m,E),this.info.render.frame++,Ge===!0&&fe.beginShadows();let $=p.state.shadowsArray;ge.render($,E,Y),Ge===!0&&fe.endShadows(),this.info.autoReset===!0&&this.info.reset();let j=m.opaque,Z=m.transmissive;if(p.setupLights(),Y.isArrayCamera){let de=Y.cameras;if(Z.length>0)for(let be=0,De=de.length;be<De;be++){let Re=de[be];No(j,Z,E,Re)}Ie&&ye.render(E);for(let be=0,De=de.length;be<De;be++){let Re=de[be];_r(m,E,Re,Re.viewport)}}else Z.length>0&&No(j,Z,E,Y),Ie&&ye.render(E),_r(m,E,Y);R!==null&&A===0&&(ke.updateMultisampleRenderTarget(R),ke.updateRenderTargetMipmap(R)),E.isScene===!0&&E.onAfterRender(_,E,Y),W.resetDefaultState(),b=-1,S=null,v.pop(),v.length>0?(p=v[v.length-1],Ge===!0&&fe.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function yr(E,Y,$,j){if(E.visible===!1)return;if(E.layers.test(Y.layers)){if(E.isGroup)$=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(Y);else if(E.isLight)p.pushLight(E),E.castShadow&&p.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||Xe.intersectsSprite(E)){j&&Ae.setFromMatrixPosition(E.matrixWorld).applyMatrix4(ee);let be=z.update(E),De=E.material;De.visible&&m.push(E,be,De,$,Ae.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||Xe.intersectsObject(E))){let be=z.update(E),De=E.material;if(j&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Ae.copy(E.boundingSphere.center)):(be.boundingSphere===null&&be.computeBoundingSphere(),Ae.copy(be.boundingSphere.center)),Ae.applyMatrix4(E.matrixWorld).applyMatrix4(ee)),Array.isArray(De)){let Re=be.groups;for(let ze=0,Ve=Re.length;ze<Ve;ze++){let Fe=Re[ze],tt=De[Fe.materialIndex];tt&&tt.visible&&m.push(E,be,tt,$,Ae.z,Fe)}}else De.visible&&m.push(E,be,De,$,Ae.z,null)}}let de=E.children;for(let be=0,De=de.length;be<De;be++)yr(de[be],Y,$,j)}function _r(E,Y,$,j){let Z=E.opaque,de=E.transmissive,be=E.transparent;p.setupLightsView($),Ge===!0&&fe.setGlobalState(_.clippingPlanes,$),j&&we.viewport(I.copy(j)),Z.length>0&&Oe(Z,Y,$),de.length>0&&Oe(de,Y,$),be.length>0&&Oe(be,Y,$),we.buffers.depth.setTest(!0),we.buffers.depth.setMask(!0),we.buffers.color.setMask(!0),we.setPolygonOffset(!1)}function No(E,Y,$,j){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[j.id]===void 0&&(p.state.transmissionRenderTarget[j.id]=new ci(1,1,{generateMipmaps:!0,type:Ne.has("EXT_color_buffer_half_float")||Ne.has("EXT_color_buffer_float")?to:Jn,minFilter:Kn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:nt.workingColorSpace}));let de=p.state.transmissionRenderTarget[j.id],be=j.viewport||I;de.setSize(be.z*_.transmissionResolutionScale,be.w*_.transmissionResolutionScale);let De=_.getRenderTarget(),Re=_.getActiveCubeFace(),ze=_.getActiveMipmapLevel();_.setRenderTarget(de),_.getClearColor(k),O=_.getClearAlpha(),O<1&&_.setClearColor(16777215,.5),_.clear(),Ie&&ye.render($);let Ve=_.toneMapping;_.toneMapping=Bi;let Fe=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),p.setupLightsView(j),Ge===!0&&fe.setGlobalState(_.clippingPlanes,j),Oe(E,$,j),ke.updateMultisampleRenderTarget(de),ke.updateRenderTargetMipmap(de),Ne.has("WEBGL_multisampled_render_to_texture")===!1){let tt=!1;for(let mt=0,It=Y.length;mt<It;mt++){let bt=Y[mt],yt=bt.object,Be=bt.geometry,At=bt.material,ht=bt.group;if(At.side===_n&&yt.layers.test(j.layers)){let wn=At.side;At.side=tn,At.needsUpdate=!0,vt(yt,$,j,Be,At,ht),At.side=wn,At.needsUpdate=!0,tt=!0}}tt===!0&&(ke.updateMultisampleRenderTarget(de),ke.updateRenderTargetMipmap(de))}_.setRenderTarget(De,Re,ze),_.setClearColor(k,O),Fe!==void 0&&(j.viewport=Fe),_.toneMapping=Ve}function Oe(E,Y,$){let j=Y.isScene===!0?Y.overrideMaterial:null;for(let Z=0,de=E.length;Z<de;Z++){let be=E[Z],De=be.object,Re=be.geometry,ze=be.group,Ve=be.material;Ve.allowOverride===!0&&j!==null&&(Ve=j),De.layers.test($.layers)&&vt(De,Y,$,Re,Ve,ze)}}function vt(E,Y,$,j,Z,de){E.onBeforeRender(_,Y,$,j,Z,de),E.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),Z.onBeforeRender(_,Y,$,j,E,de),Z.transparent===!0&&Z.side===_n&&Z.forceSinglePass===!1?(Z.side=tn,Z.needsUpdate=!0,_.renderBufferDirect($,Y,j,Z,E,de),Z.side=Yn,Z.needsUpdate=!0,_.renderBufferDirect($,Y,j,Z,E,de),Z.side=_n):_.renderBufferDirect($,Y,j,Z,E,de),E.onAfterRender(_,Y,$,j,Z,de)}function Jt(E,Y,$){Y.isScene!==!0&&(Y=ue);let j=Ee.get(E),Z=p.state.lights,de=p.state.shadowsArray,be=Z.state.version,De=J.getParameters(E,Z.state,de,Y,$),Re=J.getProgramCacheKey(De),ze=j.programs;j.environment=E.isMeshStandardMaterial?Y.environment:null,j.fog=Y.fog,j.envMap=(E.isMeshStandardMaterial?He:_e).get(E.envMap||j.environment),j.envMapRotation=j.environment!==null&&E.envMap===null?Y.environmentRotation:E.envMapRotation,ze===void 0&&(E.addEventListener("dispose",se),ze=new Map,j.programs=ze);let Ve=ze.get(Re);if(Ve!==void 0){if(j.currentProgram===Ve&&j.lightsStateVersion===be)return cp(E,De),Ve}else De.uniforms=J.getUniforms(E),E.onBeforeCompile(De,_),Ve=J.acquireProgram(De,Re),ze.set(Re,Ve),j.uniforms=De.uniforms;let Fe=j.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Fe.clippingPlanes=fe.uniform),cp(E,De),j.needsLights=Cx(E),j.lightsStateVersion=be,j.needsLights&&(Fe.ambientLightColor.value=Z.state.ambient,Fe.lightProbe.value=Z.state.probe,Fe.directionalLights.value=Z.state.directional,Fe.directionalLightShadows.value=Z.state.directionalShadow,Fe.spotLights.value=Z.state.spot,Fe.spotLightShadows.value=Z.state.spotShadow,Fe.rectAreaLights.value=Z.state.rectArea,Fe.ltc_1.value=Z.state.rectAreaLTC1,Fe.ltc_2.value=Z.state.rectAreaLTC2,Fe.pointLights.value=Z.state.point,Fe.pointLightShadows.value=Z.state.pointShadow,Fe.hemisphereLights.value=Z.state.hemi,Fe.directionalShadowMap.value=Z.state.directionalShadowMap,Fe.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,Fe.spotShadowMap.value=Z.state.spotShadowMap,Fe.spotLightMatrix.value=Z.state.spotLightMatrix,Fe.spotLightMap.value=Z.state.spotLightMap,Fe.pointShadowMap.value=Z.state.pointShadowMap,Fe.pointShadowMatrix.value=Z.state.pointShadowMatrix),j.currentProgram=Ve,j.uniformsList=null,Ve}function sc(E){if(E.uniformsList===null){let Y=E.currentProgram.getUniforms();E.uniformsList=ao.seqWithValue(Y.seq,E.uniforms)}return E.uniformsList}function cp(E,Y){let $=Ee.get(E);$.outputColorSpace=Y.outputColorSpace,$.batching=Y.batching,$.batchingColor=Y.batchingColor,$.instancing=Y.instancing,$.instancingColor=Y.instancingColor,$.instancingMorph=Y.instancingMorph,$.skinning=Y.skinning,$.morphTargets=Y.morphTargets,$.morphNormals=Y.morphNormals,$.morphColors=Y.morphColors,$.morphTargetsCount=Y.morphTargetsCount,$.numClippingPlanes=Y.numClippingPlanes,$.numIntersection=Y.numClipIntersection,$.vertexAlphas=Y.vertexAlphas,$.vertexTangents=Y.vertexTangents,$.toneMapping=Y.toneMapping}function Ex(E,Y,$,j,Z){Y.isScene!==!0&&(Y=ue),ke.resetTextureUnits();let de=Y.fog,be=j.isMeshStandardMaterial?Y.environment:null,De=R===null?_.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Qt,Re=(j.isMeshStandardMaterial?He:_e).get(j.envMap||be),ze=j.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,Ve=!!$.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),Fe=!!$.morphAttributes.position,tt=!!$.morphAttributes.normal,mt=!!$.morphAttributes.color,It=Bi;j.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(It=_.toneMapping);let bt=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,yt=bt!==void 0?bt.length:0,Be=Ee.get(j),At=p.state.lights;if(Ge===!0&&(Q===!0||E!==S)){let un=E===S&&j.id===b;fe.setState(j,E,un)}let ht=!1;j.version===Be.__version?(Be.needsLights&&Be.lightsStateVersion!==At.state.version||Be.outputColorSpace!==De||Z.isBatchedMesh&&Be.batching===!1||!Z.isBatchedMesh&&Be.batching===!0||Z.isBatchedMesh&&Be.batchingColor===!0&&Z.colorTexture===null||Z.isBatchedMesh&&Be.batchingColor===!1&&Z.colorTexture!==null||Z.isInstancedMesh&&Be.instancing===!1||!Z.isInstancedMesh&&Be.instancing===!0||Z.isSkinnedMesh&&Be.skinning===!1||!Z.isSkinnedMesh&&Be.skinning===!0||Z.isInstancedMesh&&Be.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&Be.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&Be.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&Be.instancingMorph===!1&&Z.morphTexture!==null||Be.envMap!==Re||j.fog===!0&&Be.fog!==de||Be.numClippingPlanes!==void 0&&(Be.numClippingPlanes!==fe.numPlanes||Be.numIntersection!==fe.numIntersection)||Be.vertexAlphas!==ze||Be.vertexTangents!==Ve||Be.morphTargets!==Fe||Be.morphNormals!==tt||Be.morphColors!==mt||Be.toneMapping!==It||Be.morphTargetsCount!==yt)&&(ht=!0):(ht=!0,Be.__version=j.version);let wn=Be.currentProgram;ht===!0&&(wn=Jt(j,Y,Z));let vr=!1,Tn=!1,Uo=!1,Et=wn.getUniforms(),Dn=Be.uniforms;if(we.useProgram(wn.program)&&(vr=!0,Tn=!0,Uo=!0),j.id!==b&&(b=j.id,Tn=!0),vr||S!==E){we.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),Et.setValue(U,"projectionMatrix",E.projectionMatrix),Et.setValue(U,"viewMatrix",E.matrixWorldInverse);let gn=Et.map.cameraPosition;gn!==void 0&&gn.setValue(U,he.setFromMatrixPosition(E.matrixWorld)),Se.logarithmicDepthBuffer&&Et.setValue(U,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&Et.setValue(U,"isOrthographic",E.isOrthographicCamera===!0),S!==E&&(S=E,Tn=!0,Uo=!0)}if(Z.isSkinnedMesh){Et.setOptional(U,Z,"bindMatrix"),Et.setOptional(U,Z,"bindMatrixInverse");let un=Z.skeleton;un&&(un.boneTexture===null&&un.computeBoneTexture(),Et.setValue(U,"boneTexture",un.boneTexture,ke))}Z.isBatchedMesh&&(Et.setOptional(U,Z,"batchingTexture"),Et.setValue(U,"batchingTexture",Z._matricesTexture,ke),Et.setOptional(U,Z,"batchingIdTexture"),Et.setValue(U,"batchingIdTexture",Z._indirectTexture,ke),Et.setOptional(U,Z,"batchingColorTexture"),Z._colorsTexture!==null&&Et.setValue(U,"batchingColorTexture",Z._colorsTexture,ke));let Nn=$.morphAttributes;if((Nn.position!==void 0||Nn.normal!==void 0||Nn.color!==void 0)&&ce.update(Z,$,wn),(Tn||Be.receiveShadow!==Z.receiveShadow)&&(Be.receiveShadow=Z.receiveShadow,Et.setValue(U,"receiveShadow",Z.receiveShadow)),j.isMeshGouraudMaterial&&j.envMap!==null&&(Dn.envMap.value=Re,Dn.flipEnvMap.value=Re.isCubeTexture&&Re.isRenderTargetTexture===!1?-1:1),j.isMeshStandardMaterial&&j.envMap===null&&Y.environment!==null&&(Dn.envMapIntensity.value=Y.environmentIntensity),Tn&&(Et.setValue(U,"toneMappingExposure",_.toneMappingExposure),Be.needsLights&&Rx(Dn,Uo),de&&j.fog===!0&&te.refreshFogUniforms(Dn,de),te.refreshMaterialUniforms(Dn,j,B,V,p.state.transmissionRenderTarget[E.id]),ao.upload(U,sc(Be),Dn,ke)),j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(ao.upload(U,sc(Be),Dn,ke),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&Et.setValue(U,"center",Z.center),Et.setValue(U,"modelViewMatrix",Z.modelViewMatrix),Et.setValue(U,"normalMatrix",Z.normalMatrix),Et.setValue(U,"modelMatrix",Z.matrixWorld),j.isShaderMaterial||j.isRawShaderMaterial){let un=j.uniformsGroups;for(let gn=0,$h=un.length;gn<$h;gn++){let ws=un[gn];le.update(ws,wn),le.bind(ws,wn)}}return wn}function Rx(E,Y){E.ambientLightColor.needsUpdate=Y,E.lightProbe.needsUpdate=Y,E.directionalLights.needsUpdate=Y,E.directionalLightShadows.needsUpdate=Y,E.pointLights.needsUpdate=Y,E.pointLightShadows.needsUpdate=Y,E.spotLights.needsUpdate=Y,E.spotLightShadows.needsUpdate=Y,E.rectAreaLights.needsUpdate=Y,E.hemisphereLights.needsUpdate=Y}function Cx(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(E,Y,$){let j=Ee.get(E);j.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,j.__autoAllocateDepthBuffer===!1&&(j.__useRenderToTexture=!1),Ee.get(E.texture).__webglTexture=Y,Ee.get(E.depthTexture).__webglTexture=j.__autoAllocateDepthBuffer?void 0:$,j.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,Y){let $=Ee.get(E);$.__webglFramebuffer=Y,$.__useDefaultFramebuffer=Y===void 0};let Ix=U.createFramebuffer();this.setRenderTarget=function(E,Y=0,$=0){R=E,w=Y,A=$;let j=!0,Z=null,de=!1,be=!1;if(E){let Re=Ee.get(E);if(Re.__useDefaultFramebuffer!==void 0)we.bindFramebuffer(U.FRAMEBUFFER,null),j=!1;else if(Re.__webglFramebuffer===void 0)ke.setupRenderTarget(E);else if(Re.__hasExternalTextures)ke.rebindTextures(E,Ee.get(E.texture).__webglTexture,Ee.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Fe=E.depthTexture;if(Re.__boundDepthTexture!==Fe){if(Fe!==null&&Ee.has(Fe)&&(E.width!==Fe.image.width||E.height!==Fe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ke.setupDepthRenderbuffer(E)}}let ze=E.texture;(ze.isData3DTexture||ze.isDataArrayTexture||ze.isCompressedArrayTexture)&&(be=!0);let Ve=Ee.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Ve[Y])?Z=Ve[Y][$]:Z=Ve[Y],de=!0):E.samples>0&&ke.useMultisampledRTT(E)===!1?Z=Ee.get(E).__webglMultisampledFramebuffer:Array.isArray(Ve)?Z=Ve[$]:Z=Ve,I.copy(E.viewport),D.copy(E.scissor),L=E.scissorTest}else I.copy(pe).multiplyScalar(B).floor(),D.copy(me).multiplyScalar(B).floor(),L=Ce;if($!==0&&(Z=Ix),we.bindFramebuffer(U.FRAMEBUFFER,Z)&&j&&we.drawBuffers(E,Z),we.viewport(I),we.scissor(D),we.setScissorTest(L),de){let Re=Ee.get(E.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Re.__webglTexture,$)}else if(be){let Re=Y;for(let ze=0;ze<E.textures.length;ze++){let Ve=Ee.get(E.textures[ze]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+ze,Ve.__webglTexture,$,Re)}}else if(E!==null&&$!==0){let Re=Ee.get(E.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Re.__webglTexture,$)}b=-1},this.readRenderTargetPixels=function(E,Y,$,j,Z,de,be,De=0){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Re=Ee.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&be!==void 0&&(Re=Re[be]),Re){we.bindFramebuffer(U.FRAMEBUFFER,Re);try{let ze=E.textures[De],Ve=ze.format,Fe=ze.type;if(!Se.textureFormatReadable(Ve)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Se.textureTypeReadable(Fe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=E.width-j&&$>=0&&$<=E.height-Z&&(E.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+De),U.readPixels(Y,$,j,Z,X.convert(Ve),X.convert(Fe),de))}finally{let ze=R!==null?Ee.get(R).__webglFramebuffer:null;we.bindFramebuffer(U.FRAMEBUFFER,ze)}}},this.readRenderTargetPixelsAsync=async function(E,Y,$,j,Z,de,be,De=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Re=Ee.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&be!==void 0&&(Re=Re[be]),Re)if(Y>=0&&Y<=E.width-j&&$>=0&&$<=E.height-Z){we.bindFramebuffer(U.FRAMEBUFFER,Re);let ze=E.textures[De],Ve=ze.format,Fe=ze.type;if(!Se.textureFormatReadable(Ve))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Se.textureTypeReadable(Fe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let tt=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,tt),U.bufferData(U.PIXEL_PACK_BUFFER,de.byteLength,U.STREAM_READ),E.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+De),U.readPixels(Y,$,j,Z,X.convert(Ve),X.convert(Fe),0);let mt=R!==null?Ee.get(R).__webglFramebuffer:null;we.bindFramebuffer(U.FRAMEBUFFER,mt);let It=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Xm(U,It,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,tt),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,de),U.deleteBuffer(tt),U.deleteSync(It),de}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,Y=null,$=0){let j=Math.pow(2,-$),Z=Math.floor(E.image.width*j),de=Math.floor(E.image.height*j),be=Y!==null?Y.x:0,De=Y!==null?Y.y:0;ke.setTexture2D(E,0),U.copyTexSubImage2D(U.TEXTURE_2D,$,0,0,be,De,Z,de),we.unbindTexture()};let Px=U.createFramebuffer(),Lx=U.createFramebuffer();this.copyTextureToTexture=function(E,Y,$=null,j=null,Z=0,de=null){de===null&&(Z!==0?(Vr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),de=Z,Z=0):de=0);let be,De,Re,ze,Ve,Fe,tt,mt,It,bt=E.isCompressedTexture?E.mipmaps[de]:E.image;if($!==null)be=$.max.x-$.min.x,De=$.max.y-$.min.y,Re=$.isBox3?$.max.z-$.min.z:1,ze=$.min.x,Ve=$.min.y,Fe=$.isBox3?$.min.z:0;else{let Nn=Math.pow(2,-Z);be=Math.floor(bt.width*Nn),De=Math.floor(bt.height*Nn),E.isDataArrayTexture?Re=bt.depth:E.isData3DTexture?Re=Math.floor(bt.depth*Nn):Re=1,ze=0,Ve=0,Fe=0}j!==null?(tt=j.x,mt=j.y,It=j.z):(tt=0,mt=0,It=0);let yt=X.convert(Y.format),Be=X.convert(Y.type),At;Y.isData3DTexture?(ke.setTexture3D(Y,0),At=U.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(ke.setTexture2DArray(Y,0),At=U.TEXTURE_2D_ARRAY):(ke.setTexture2D(Y,0),At=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,Y.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,Y.unpackAlignment);let ht=U.getParameter(U.UNPACK_ROW_LENGTH),wn=U.getParameter(U.UNPACK_IMAGE_HEIGHT),vr=U.getParameter(U.UNPACK_SKIP_PIXELS),Tn=U.getParameter(U.UNPACK_SKIP_ROWS),Uo=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,bt.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,bt.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,ze),U.pixelStorei(U.UNPACK_SKIP_ROWS,Ve),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Fe);let Et=E.isDataArrayTexture||E.isData3DTexture,Dn=Y.isDataArrayTexture||Y.isData3DTexture;if(E.isDepthTexture){let Nn=Ee.get(E),un=Ee.get(Y),gn=Ee.get(Nn.__renderTarget),$h=Ee.get(un.__renderTarget);we.bindFramebuffer(U.READ_FRAMEBUFFER,gn.__webglFramebuffer),we.bindFramebuffer(U.DRAW_FRAMEBUFFER,$h.__webglFramebuffer);for(let ws=0;ws<Re;ws++)Et&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ee.get(E).__webglTexture,Z,Fe+ws),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ee.get(Y).__webglTexture,de,It+ws)),U.blitFramebuffer(ze,Ve,be,De,tt,mt,be,De,U.DEPTH_BUFFER_BIT,U.NEAREST);we.bindFramebuffer(U.READ_FRAMEBUFFER,null),we.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(Z!==0||E.isRenderTargetTexture||Ee.has(E)){let Nn=Ee.get(E),un=Ee.get(Y);we.bindFramebuffer(U.READ_FRAMEBUFFER,Px),we.bindFramebuffer(U.DRAW_FRAMEBUFFER,Lx);for(let gn=0;gn<Re;gn++)Et?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Nn.__webglTexture,Z,Fe+gn):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Nn.__webglTexture,Z),Dn?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,un.__webglTexture,de,It+gn):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,un.__webglTexture,de),Z!==0?U.blitFramebuffer(ze,Ve,be,De,tt,mt,be,De,U.COLOR_BUFFER_BIT,U.NEAREST):Dn?U.copyTexSubImage3D(At,de,tt,mt,It+gn,ze,Ve,be,De):U.copyTexSubImage2D(At,de,tt,mt,ze,Ve,be,De);we.bindFramebuffer(U.READ_FRAMEBUFFER,null),we.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Dn?E.isDataTexture||E.isData3DTexture?U.texSubImage3D(At,de,tt,mt,It,be,De,Re,yt,Be,bt.data):Y.isCompressedArrayTexture?U.compressedTexSubImage3D(At,de,tt,mt,It,be,De,Re,yt,bt.data):U.texSubImage3D(At,de,tt,mt,It,be,De,Re,yt,Be,bt):E.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,de,tt,mt,be,De,yt,Be,bt.data):E.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,de,tt,mt,bt.width,bt.height,yt,bt.data):U.texSubImage2D(U.TEXTURE_2D,de,tt,mt,be,De,yt,Be,bt);U.pixelStorei(U.UNPACK_ROW_LENGTH,ht),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,wn),U.pixelStorei(U.UNPACK_SKIP_PIXELS,vr),U.pixelStorei(U.UNPACK_SKIP_ROWS,Tn),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Uo),de===0&&Y.generateMipmaps&&U.generateMipmap(At),we.unbindTexture()},this.initRenderTarget=function(E){Ee.get(E).__webglFramebuffer===void 0&&ke.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?ke.setTextureCube(E,0):E.isData3DTexture?ke.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?ke.setTexture2DArray(E,0):ke.setTexture2D(E,0),we.unbindTexture()},this.resetState=function(){w=0,A=0,R=null,we.reset(),W.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Xn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=nt._getDrawingBufferColorSpace(e),t.unpackColorSpace=nt._getUnpackColorSpace()}};var{sin:uo,PI:Ql,min:Mf,max:ho}=Math,Qs=(n,e,t,i,s)=>G((n-e)/t)*(1-G((n-i)/s)),zi=6.72,Sf=48;function hs(n,e){let t=n-(e?0:.47),i=Qs(t,.15,.53,.97,.42),s=Qs(t,.78,.18,1.55,.31),r=G((n-2.49)/1.21),o=uo(r*Ql),a=e?Qs(n,1.81,.31,2.27,.28):0,c=Qs(n,3.78,.39,4.85,.46),l=Qs(n,e?2.22:2.61,.76,5.02,.71),h=Qs(n,e?5.22:5,.59,6.13,.8),u=G((t-.73)/.21),f=e?2.22:4.77,d=G((t-.68)/.12)*(1-G((n-f+.16)/.16)),g=1-G((t-1.47)/.39);return{u:t,raise:i,chew:s,gather:r,walk:o,dab:a,wipe:c,turn:l,shy:h,bitten:u,cream:d,plate:g}}function wg(n,e){e>=.68&&(n.mochiCream=e<2.22),e>=1.15&&(n.cream=e<4.77),e>=4.77&&(n.wiped=!0)}function Tg(n,e,t){let i=n.name==="mochi",s=i?1:-1,r=n.node,{u:o,raise:a,chew:c,gather:l,walk:h,dab:u,wipe:f,turn:d,shy:g,plate:x}=hs(e,i),m=uo(t*2.26+s),p=uo(Ql*l*7)*h,y=uo(13*o)*c,v=Qs(o,.86,.23,1.35,.46);n.root.rotation.set(.035*a,s*(.23+.35*h-.07*f-.31*g),s*(-.036*d+.076*g)+.058*p+.016*m,"ZXY"),n.model.position.y=-1+.057*Math.abs(p)+.015*m+.018*y+.036*v-.033*g,r.Head.rotation.set(.028+.228*a-.206*v+.055*y+.192*g+(i?-.055:.074)*f,s*(.042+.51*d-.39*g+.08*l),s*(-.065-.155*d+.13*g+.04*m+.046*y),"YXZ");let _=a>.85||v>.68||!i&&f>.59||g>.74||u>.64;r.Lids.visible=_,r.EyeL.visible=r.EyeR.visible=!_,r.Flush.visible=g>.065||v>.54||!i&&f>.6,r.Flush.position.z=.366+.048*ho(g,v,f),r.Smile.scale.y=1+.39*a+.28*y,r.BrowL.rotation.z=i?d*.35:-g*.21,r.BrowR.rotation.z=-r.BrowL.rotation.z*.61;for(let M of[-1,1]){let w=M<0?r.LegL:r.LegR;w.rotation.x=M*.58*p,w.position.y=.464+.081*ho(0,M*p);let A=M<0?r.ArmL:r.ArmR;A.rotation.set(-.22-.11*m-M*.48*p,0,M*(.11+.09*h)),A.position.set(M*.356,.906,0),A.scale.setScalar(1);let R=i&&M>0?d*(1-h):0,b=ho(x,R,g);if(b>0){let S=g*.9,I=new H(M*(.345-.04*S),.713+a*.145+.29*R+.484*S,.445+S*.068);I.sub(A.position);let D=new Nt().setFromUnitVectors(new H(M*.147,-.274,.168).normalize(),I.clone().normalize());A.quaternion.slerp(D,b),A.scale.setScalar(1+(Mf(1.46,I.length()/.354)-1)*b)}}n.dish&&(n.dish.visible=x>.001,n.dish.scale.setScalar(ho(.001,x)),n.dish.position.set(0,.744+.137*a,.696-.107*a),n.dish.rotation.x=.197-.18*a)}function Ag(n,e,t){let{dab:i,wipe:s}=hs(t,!0),r=ho(i,s);if(!r||!n||!e)return;let o=i>0,a=o?-1:1,c=o?n.node.ArmL:n.node.ArmR,l=o?n.node.Head:e.node.Head,h=o?(t-2.08)*5:(t-4.14)*2.35,u=.089*uo(Ql*h),f=l.localToWorld(new H(-.034+u,.394-.045*uo(Ql*h*2),.709)),g=c.parent.worldToLocal(f).sub(c.position),x=g.length(),m=Mf(.385,ho(0,x-.48));if(x>1.14)return;let p=new Nt().setFromUnitVectors(new H(.147*a,-.274,.168).normalize(),g.normalize());c.position.addScaledVector(g,r*m),c.scale.setScalar(c.scale.x+(Mf(1.48,(x-m)/.35387)-c.scale.x)*r),c.quaternion.slerp(p,r)}var{sin:Ra,cos:wf,PI:HA,max:nh,min:Eg,exp:Rg}=Math,Ca=n=>Eg(1,nh(0,n));function fo(n){return n=Ca(n),n*n*(3-2*n)}var th=n=>1-(1-Ca(n))**3,Aa=[.91,1.895,2.88],$n=[4.64,4.94,5.24,5.54],er=.87,Tf=5.84,po=.345,Ea=[[-.51,-.01],[-.17,-.11],[.17,-.11],[.51,-.01]];function Ia(n,e,t){return[50+n*100/4.1,50-((e-1.19)*wf(po)-t*Ra(po))*100/4.1]}function mo(n){return Ia(Ea[n][0],2.47,Ea[n][1])}function Af(n,e){let t=th((n.age-$n[e])/.135),{strength:i}=eu(n,e);if(!["assembling","lit","blowing"].includes(n.phase))return 0;if(n.reduced)return i;let s=n.age;return t*i*(1+.055*Ra(16*s+e*3.25)+.041*wf(23*s-e)+.45*Rg(-nh(0,s-$n[e])*9))}function ih(n){if(n.chapter!=="cake"||!["assembling","lit","blowing"].includes(n.phase))return{shade:0,warmth:0};let e=fo((n.age-3.18)/1.35)*(n.phase==="blowing"?1-fo((n.blowTime-.16)/1.22):1),t=0;for(let i=0;i<4;i++)t+=Af(n,i)*.25;return{shade:e,warmth:t}}function us(n,e,t){return n<=0||n>.8?0:Ra(n*e)*Rg(-n*t)}function sh(n){let e=-.41*(1-fo(n/4.36)),t=-.88*(1-th(n/.51))-Aa.reduce((a,c)=>a+.034*us(n-c,26,13),0),i=.16+t,s=Aa.map((a,c)=>{let l=n-a,h=Ca(1+l/.58),u=(2.06-.19*c)*(1-h*h),d=1-.158*(us(l,24,11)+.25*us(l-.985,23,13)),g=th((l-.055)/.395),x=l-.985,m=th(x/.174),p=us(x,22,12),y=i+u,v=y+.36*d;return i=v+.16*(1.4-.4*m)*(1-p*.085),{u:h,height:u,y,sy:d,sx:1/Math.sqrt(d),lean:(c===1?-.068:.046)*(1-h),fillingY:v,spread:g,squeeze:m,bulge:1+p*.043,compression:1-p*.085}}),r=fo((n-2.94)/.72),o=1-(1-fo((n-3.66)/1.95))**1.45;return{plate:t,layers:s,tilt:e,coat:r,pour:o}}function rh(n,e){let t=n-3.39-[.47,.31,.14,0,.052,.203,.377,.533][e],i=Ca(1+t/.39),s=c=>c<0||c>1?0:4*c*(1-c),r=1.36*(1-i*i)+.118*s(t/.22)+.022*s((t-.22)/.096),o=.245*us(t,43,21)+.09*us(t-.22,49,27),a=(e%2?1:-1)*(.34*(1-i)+.26*us(t,23,8));return{lift:r,wobble:a,squash:o,drop:i}}function oh(n,e){let t=n-4.07-e*.092,i=Ca(1+t/.46);return{u:i,lift:.96*(1-i*i)-.047*us(t,33,15)}}var eh=n=>{let e=Ra(n*19.34+1)*19864.7;return e-Math.floor(e)};function ah(n,e,t){Aa.forEach((i,s)=>{let r=n-i;if(!(r<0||r>.93))for(let o=0;o<(e?16:30);o++){let a=181*s+o,c=(eh(a)-.5)*3.93,l=.36+eh(a+33)*1.37,h=.65+eh(a+72)*1.94,u=.058+s*.52,f=(h+Math.sqrt(h*h+30*u))/15,d=1.259+l*Eg(r,f)+l*.21*nh(0,r-f),g=r<=f?u+h*r-7.5*r*r:d<1.58?nh(0,(r-f)*(.96-7.5*(r-f))):-(r-f)*3,x=(.008+.018*eh(a+105))*(1-fo((r-f-.042)/.205));x>5e-4&&t(Ra(c)*d,.18+g,wf(c)*d,x,a,r)}})}var{PI:Hi,sin:nr,cos:dM,min:Cg,max:tr,abs:pM}=Math,Pa=n=>tr(0,Cg(1,n)),La=.54,jn=2.23;function Ig(n){return n=Pa(n),n-.029*nr(6*Hi*n)-.021*nr(Hi*n)}function Pg(n,e,t){let i=e-n.x,s=t-n.y,r=Pa(s/n.length),o=Ig(r),a=pM(i)>tr(18,s*1.22),c=tr(-1,Cg(1,(n.u-.5)*2.7+i/n.size*4.6));return{depth:o,across:a,grip:c,done:r>=1&&!a,x:Pa(n.u+i/n.size),y:Pa(n.v+s/n.size)}}function Lg(n,e){let t=G((n-.717)/.204),i=n<La?n/La:1,s=Ig((n-.897)/.404),r=i-G((n-La)/.275)+s-G((n-1.301)/.314),o=(e.tool?.grip||0)*(1-G((n-.525)/.22)),a=Hi/4*t+o*.348,c=nr(Hi*Pa(r)),l=1.778-1.592*r+.194*nr(Hi*t)+.295*G((n-1.54)/.148);return{angle:a,lift:l,travel:r,down:i,second:s,turn:t,x:.23*o,z:.033*c,rock:.086+.047*c+.047*(1-r),cream:G((n-.12)/.23),size:G(n/.082)*(1-G((n-1.526)/.164))}}function Ef(n){let e=G((n-1.545)/(jn-1.545));return{slide:e,lift:.085*e+.14*nr(Hi*e),gap:.036*G((n-.91)/.414)*(1-e)}}function Rf(n){let e=n.shareTime??0;return{tuck:G((e-1.89)/1.47),float:n.reduced?0:nr(e*2.53)*.029*G(e/.7)}}function Dg(n,e){let t=new en({color:16774875,roughness:.46}),i=new Tt,s=new Vs(1,11,7);for(let[c,l,h,u,f]of[[1.24,.072,.019,.126,.034],[1.32,.047,.025,.061,.045],[1.423,.028,.015,.048,.083],[.98,.046,.022,.087,.02],[1.19,.07,-.024,.108,.041],[1.375,.063,-.022,.079,.05]]){let d=new $e(s,t);d.position.set(c,l,h),d.scale.set(u,f,.03),i.add(d)}n.Knife.add(i);let r=new zt({color:7090206}),o=new li(1,1,1),a=[0,Hi/4].map(c=>{let l=new Tt;l.rotation.y=c;let h=()=>{let u=new $e(o,r);return l.add(u),u};return e.add(l),{group:l,top:h(),face:h(),lip:h()}});return{dab:i,seams:a}}function Ng(n,e,t){let{dab:i,seams:s}=n.bakery.tools,r=n.node.Knife;if(t<=0||t>=jn){r.visible=!1;for(let{group:a}of s)a.visible=!1;return}let o=Lg(t,e);r.visible=o.size>.001,r.position.set(o.x,o.lift,o.z),r.rotation.set(0,o.angle-Hi/2,o.rock,"YXZ"),r.scale.setScalar(tr(.001,o.size)),i.visible=o.cream>0,i.scale.set(1,tr(.001,o.cream),tr(.001,o.cream));for(let[a,c]of s.entries()){let l=a?o.second:o.down,h=G(l/.23),u=tr(.001,(l-.078)*1.54),{group:f,top:d,face:g,lip:x}=c;f.visible=l>.026,d.scale.set(.025,.016,1.26*h),d.position.set(0,1.697,.63*h),x.scale.set(.024,.08*h,.117),x.position.set(0,1.65,1.267),x.visible=l>.21,g.visible=l>.09,g.scale.set(.027,u,.046),g.position.set(0,1.625-.5*u,1.318)}}function Ug(n){let e=document.createElement("div");e.className="cut-art",e.setAttribute("aria-hidden","true"),e.innerHTML=`<svg viewBox="0 0 100 100">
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
  </svg>`,n.append(e);let t=e.querySelector(".steel"),i=e.querySelector(".clotted"),s=e.querySelectorAll("path[pathLength],path[pathlength]");return r=>{let o=r.cutTime,a=Lg(o,r),{slide:c,lift:l}=Ef(o),{float:h,tuck:u}=Rf(r),f=G((o-jn)/.69),d=n.style;if(d.setProperty("--rise",-u*16-h*23+"%"),d.setProperty("--gift-size",String(1-u*.24)),d.setProperty("--slice-x",9+c*11+"%"),d.setProperty("--slice-y",6+c*7-l*22+"%"),d.setProperty("--retire",String(f)),n.classList.toggle("open-slice",o>=1.55),e.hidden=o<=0||o>jn,e.hidden)return;let[g,x]=Ia(a.x,a.lift,a.z),m=54*nr(a.angle),p=18*dM(a.angle)-22*a.rock;t.setAttribute("transform",`translate(${g} ${x}) rotate(${Math.atan2(p,m)*180/Hi}) scale(${Math.hypot(m,p)/55} 1)`),t.style.opacity=a.size,i.style.opacity=a.cream,s.forEach((y,v)=>y.style.strokeDasharray=(v?a.second:a.down)+" 1")}}var{cos:ch,sin:go,PI:xo,min:Cf,max:mM}=Math,If=n=>Cf(1,mM(0,n)),Da=n=>n.toFixed(3)+"%",Fg=n=>Da(-n*100*ch(po)/4.1);function gM(n){function e(d){let g=document.createElement("i");return g.className="part "+d,n.append(g),g.style}let t=e("plate"),i=e("base"),s=e("filling1"),r=e("middle"),o=e("filling2"),a=e("top"),c=e("syrup"),l=[],h=[];function u(d,g){let x=[0,33,50,68,100];g.forEach((m,p)=>{let y=e(d);y.clipPath="inset(0 "+(100-x[p+1])+"% 0 "+x[p]+"%)",y.transformOrigin=[26,39,59,74][p]+"% "+(d==="fruit"?43:31)+"%",l[m]=y})}u("orchard",[5,4,3,2]);for(let d=0;d<4;d++){let g=e("wicks"),x=mo(d)[0];g.clipPath="inset(0 "+Da(96-x)+" 0 "+Da(x-4)+")",h.push(g)}u("fruit",[6,7,0,1]),e("loose-piece");function f(d,g,x,m=1,p=1,y=0){d.opacity=If(g),d.transform="translateY("+Fg(x)+") rotate("+y+"rad) scale("+m+","+p+")"}return d=>{let g=sh(d);f(t,d*3.4,g.plate,1,1,g.tilt*.077),g.layers.forEach((x,m)=>{f([i,r,a][m],x.u*7,x.y-.16-.52*m,x.sx,x.sy,x.lean),m!==2&&f([s,o][m],x.spread*6,x.fillingY-.52-.52*m,x.spread*(.856+.144*x.squeeze)*x.bulge,(1.4-.4*x.squeeze)*x.compression)}),c.clipPath="ellipse("+Da(33*g.coat)+" "+Da(15*g.coat+12*g.pour)+" at 50% 39%)",c.transform="translateY("+Fg(g.layers[2].y-1.2)+")",l.forEach((x,m)=>{let p=rh(d,m);f(x,p.drop*5,p.lift,1+p.squash*.5,1-p.squash,p.wobble)}),h.forEach((x,m)=>{let p=oh(d,m);f(x,p.u*5,p.lift)})}}function xM(n,e,t,i,s){let r=If(i),o=r*r*(3-2*r),a=t<2?-1:1,c=go(xo*r)**2,l=(t===0||t===3?1:.6)*s;return[n[0]+(e[0]-n[0])*o+a*l*.077*go(2*xo*r)*c,n[1]+(e[1]-n[1])*o-l*.176*c]}function yM(n,e,t,i,s){n.globalAlpha=s;let r=n.createRadialGradient(e,t,0,e,t,i);r.addColorStop(0,"#fffbe0"),r.addColorStop(.18,"#ffda5c"),r.addColorStop(.42,"#ff962667"),r.addColorStop(1,"#ff773000"),n.fillStyle=r,n.fillRect(e-i,t-i,i*2,i*2),n.beginPath();for(let o=0;o<8;o++){let a=o*xo/4,c=i*(o%2?.09:.59);n.lineTo(e+c*go(a),t+c*ch(a))}n.fillStyle="#fffce3",n.fill()}function _M(n,e,t,i,s){let r=1+(s-$n[t])/er;if(r<0||r>1.32)return;let[o,a]=mo(t),c=[i.left+i.width*.5,i.top+i.height*.5],l=[e.left+o*e.width/100,e.top+a*e.height/100],h=Cf(e.width,innerHeight*.5),u=x=>xM(c,l,t,x,h),f=If(1-(r-1)*3.1);for(let x=29;x>=0;x--){let m=r-x*.011;if(m<0||m>1)continue;let[p,y]=u(m),v=(1-x/30)*f;n.globalAlpha=v*.9,n.fillStyle=x%3?"#ffcf65":"#fffdeb",n.beginPath(),n.arc(p,y,.32+2.55*v,0,xo*2),n.fill();let _=47*x+14*t;n.fillRect(p+go(_)*x*.45,y+ch(_)*x*.66,1.6,1.6)}let[d,g]=u(r);if(yM(n,d,g,h*(r<1?.06:.11),f),r>=1)for(let x=0;x<10;x++){let m=2*xo*x/10+t,p=(1-f)*h*(.053+.051*go(x*8)**2);n.globalAlpha=f,n.fillStyle="#ffe393",n.fillRect(d+ch(m)*p,g+go(m)*p,1.75,1.75)}}function Og(n,e){let t=gM(e),i=Array.from(document.querySelectorAll(".fireflies i")),s=document.createElement("canvas");s.className="candle-trails",s.setAttribute("aria-hidden","true"),s.hidden=!0,document.body.append(s);let r,o,a=-1;return c=>{let{age:l,reduced:h,phase:u}=c,f=c.chapter==="cake",d=f&&u==="assembling",g=!n.classList.contains("live"),{shade:x,warmth:m}=ih(c),p=[x.toFixed(3),m.toFixed(2),f].join("/");p!==o&&(o=p,document.body.style.setProperty("--evening",x.toFixed(3)),document.body.style.setProperty("--candlelight",m.toFixed(2))),d&&g&&t(l);let y=d?$n.reduce((R,b)=>R+ +(l>=b-er),0):0;a!==y&&(i.forEach((R,b)=>R.classList.toggle("flying",b<y)),a=y);let v=l>=$n[0]-er;if(!d||h||!(v||g&&l>.9)){s.hidden=!0;return}if(r??=s.getContext("2d"),!r)return;let _=n.getBoundingClientRect(),M=Cf(devicePixelRatio||1,c.limited?1:1.75,Math.sqrt(25e5/(innerWidth*innerHeight))),w=Math.round(innerWidth*M),A=Math.round(innerHeight*M);(s.width!==w||s.height!==A)&&(s.width=w,s.height=A),s.hidden=!1,r.setTransform(M,0,0,M,0,0),r.clearRect(0,0,innerWidth,innerHeight),r.globalAlpha=1,g&&ah(l,c.limited,(R,b,S,I,D,L)=>{let[k,O]=Ia(R,b,S),P=I*_.width/4.1;r.fillStyle=["#f1ac59","#ffce79","#ffdfaf"][D%3],r.beginPath(),r.ellipse(_.left+k*_.width/100,_.top+O*_.height/100,P*1.3,P,D+17*L,0,xo*2),r.fill()}),v&&i.forEach((R,b)=>_M(r,_,b,R.getBoundingClientRect(),l))}}var{sin:fs,PI:Pf,max:vM,min:bM}=Math,ds=2.88,Na=.86,Bg=4.09,ir=5.84;function kg(n){let e=(d,g)=>G((n-d)/(g-d)),t=e(0,.56)-e(1.24,1.92),i=e(.09,.55)-e(1.05,1.64),s=e(.54,.8)-e(.89,1.12),r=.59-.58*e(.36,.67)+.92*e(.68,.86)-.92*e(.9,1.08)+.58*e(1.18,1.57),o=e(.815,.91)*(1-e(.92,1.32)),a=e(1.15,1.35)-e(2.8,3.03),l=(n<Na?0:fs((n-Na)*52)*Math.exp(-13*(n-Na)))*1.62+a*(.34*fs(53*n)+.17*fs(36*n)),h=bM(1,vM(0,(n-1.19)/1.78)),u=h*.7+G(h)*.3,f=e(1.93,4.04);return{rest:1-e(0,.68),move:t,focus:i,press:s,aperture:r,flash:o,shake:l,feed:u,develop:f,wheel:t*.84+.19*fs(Pf*e(0,.48))-.11*fs(Pf*e(.4,.73))}}function zg(n,e,t=!1){let{pose:i="cheeks",shot:s=0,step:r}=n,o=r==="idle"?-1:n.t,a=n.prep??ds,c=e<0,l=c?.96:1.08,h=(x,m)=>({action:x,u:Math.max(0,Math.min(1,m)),distance:l});if(t)return h(r==="ready"?"clap":c?"shoot":i,.74);if(a<ds)return c?a<1.41?h("scoop",G((a-.47)/.94)):a<2.48?h("direct",(a-1.41)/1.07):h("shoot",G((a-2.48)/.4)*.49):a<1.12?h("listen",a):a<2.24?h("tidy",(a-1.12)/1.12):(l+=.15*fs(Pf*G((a-2.24)/.62)),h("sway",G((a-2.24)/.64)));if(r==="idle"){let x=a-ds;return h(c?"shoot":i,.49+.14*fs(x*(c?1.89:2.21)))}let u=G((o-2.03)/1.12),f=G((o-1.31)/.85),d=G((o-4.1)/.83);if(l=c?.96-.46*f+.048*d:1.08-.835*u+.215*d,o<1.43)return c?h("shoot",(.49+.51*G(o/.62))*(1-G((o-1)/.43))):h(i,.16+.71*G(o/.71));if(o<4.06)return c?h("study",G((o-1.43)/.74)):o<2.03?h("watch",(o-1.43)/.83):o<3.15?h("walk",u*2.75%1):h("lookPrint",G((o-3.15)/.52));let g=o-4.06-(c?.15:0);return g<.58?h("jump",g/.58):o<ir?h(c||s%2===0?"clap":"star",(g-.58)*2.2%1):h(c?"proud":"rosy",.48+.085*fs(o*1.9))}function Hg(n,e,t){let i=n.t,s=G((i-1.48)/.6)*(1-G((i-3.82)/.28)),r=G((i-2.78)/.64);return{x:t.x-.253*t.width+r*((e.x+t.x)*.5-t.x+.253*t.width),y:t.y+(.166-.015*r)*t.width,width:t.width*.238*s,angle:-.22+.36*r}}var{sin:Gt,cos:Qn,PI:Lf,min:MM,max:$A}=Math,lh=2*Lf,SM=(n,e,t)=>n+(e-n)*t;function hh(n,e){for(let[t,i]of e)n.addColorStop(t,i);return n}function sr(n,e,t=0,i=!1,s=null){let r=n.canvas.width;s||(n.setTransform(r/400,0,0,r/400,0,0),n.clearRect(0,0,400,400),n.translate(200,213-16*e)),n.rotate((i?-.23:.13)+.06*Gt(t*1.08));let o=.93-.62*e+.042*Qn(t*.93),a=(f,d,g)=>[f,Qn(o)*d-Gt(o)*g],c=.65+.35*e;n.scale(c,c),n.save();let l=s?.scatter||0;n.globalAlpha*=1-G(l*1.8);for(let f of[-.18,1,2.17,2.82,4.36,5.45]){n.save(),n.rotate(f);let d=(166+19*Gt(13*f))*(.61+.39*G(e*1.65)),g=hh(n.createLinearGradient(0,-20,0,25),[[0,"#7db27c"],[.49,"#6a9c74"],[.51,"#4c7964"],[1,"#9eb674"]]);n.beginPath(),n.moveTo(0,0),n.bezierCurveTo(58,-37,d-15,-28,d,-6),n.bezierCurveTo(d-40,12,d-54,53,0,0),n.fillStyle=g,n.fill(),n.beginPath(),n.moveTo(24,0),n.quadraticCurveTo(d*.75,6,d-3,-6),n.strokeStyle="#e6f3b095",n.lineWidth=2,n.stroke(),n.restore()}n.restore();function h(){let f=(.01+G((e-.46)/.42))*(1-.995*G(l*1.95)),[d,g]=a(0,0,29);n.save(),n.translate(d,g),n.scale(f,f*Qn(o));let x=hh(n.createRadialGradient(-4,-3,2,0,0,36),[[0,"#ffdb6e"],[.56,"#ffad38"],[1,"#b64123"]]);n.fillStyle=x,n.beginPath(),n.arc(0,0,35,0,lh),n.fill();for(let m=0;m<59;m++){let p=m*2.39996,y=Math.sqrt(m)*4.9;n.beginPath(),n.arc(Qn(p)*y,Gt(p)*y+3,3.6,0,lh),n.fillStyle="#b442169c",n.fill(),n.beginPath(),n.arc(Qn(p)*y,Gt(p)*y,3.6,0,lh),n.fillStyle=m%3?"#fff5a6":"#ffdf4f",n.fill()}n.restore()}let u=[];for(let f=0;f<4;f++){let d=[10,9,8,7][f];for(let g=0;g<d;g++){let x=lh*g/d+.775*f+.035*Gt(g*27)+.08*e,m=G((e-f*.132-.064*(.5+.5*Gt(g*7+f)))/.536),p=SM(.12+f*.043,1.84-f*.232,m)+.038*Gt(g+t*1.5),y=(145-f*22)*(1+.074*Gt(g*8+f)),v=y*Gt(p)+8,_=y*.75*Qn(p)+16+f*5,M=(.45+.037*f)*y*(.75+.25*m),w=f*12+5*Gt(x-.08*e);u.push({a:x,phase:m,radius:y,length:v,rise:_,width:M,row:f,depth:w})}}u.push({depth:42,center:!0}),u.sort((f,d)=>f.depth-d.depth);for(let f of u){let _=function(D,L,k=0){let O=m*D+x*.135*Gt(Lf*D),P=p*D+x*(.23*Gt(Lf*D)+L*L*.19+k),V=y*(L+.09*D*D);return a(Qn(d)*O-Gt(d)*V,Gt(d)*O+Qn(d)*V,P)};if(f.center){h();continue}let{a:d,phase:g,radius:x,length:m,rise:p,width:y,row:v}=f;if(n.save(),l){let D=G((l-.069*v-.07*(1+Gt(5*d)))/.645),L=d+1.09*D;n.translate(D*(480+250*Qn(d*3))*Qn(L),D*186*Gt(L)-D*D*96),n.rotate(D*(1.6+Gt(3*d+t))),n.scale(1-.62*D,1-.48*D),n.globalAlpha*=1-G((D-.42)/.57)}let M=_(.02,0),w=_(1,0),A=(s?.hue??(i?8:333))+14*g+3*Gt(d)+2*v,R=6*Qn(d+1.1)-1.85*v,b=D=>"hsl("+A+",88%,"+MM(98,D+R)+"%)",S=hh(n.createLinearGradient(...M,...w),[[0,b(32)],[.34,b(46)],[.66,b(66)],[.91,b(83)],[1,b(94)]]);n.beginPath(),n.moveTo(...M),n.bezierCurveTo(..._(.3,-.39),..._(.48,-1.17),..._(.8,-.91)),n.bezierCurveTo(..._(.97,-.79,.04),..._(1.09,-.34,.02),..._(.986,0,-.005)),n.bezierCurveTo(..._(1.12,.29),..._(.95,.91,.035),..._(.76,.96)),n.bezierCurveTo(..._(.44,1),..._(.26,.29),...M),n.fillStyle=S,n.fill();let I=hh(n.createLinearGradient(..._(.7,-.84),..._(.7,.92)),[[0,"#fff9df9e"],[.28,"#fecbad20"],[.56,"#bb003924"],[.89,"#fff5db4d"],[1,"#fff8ddaf"]]);n.fillStyle=I,n.fill(),n.strokeStyle="#fffbdb92",n.lineWidth=1.2,n.stroke();for(let D=-2;D<=2;D++)n.beginPath(),n.moveTo(..._(.31,D*.089)),n.quadraticCurveTo(..._(.53,D*.143),..._(.86,D*.222)),n.strokeStyle="#fff5db2b",n.lineWidth=1,n.stroke();n.restore()}}var{sin:ei,cos:yo,min:ps,max:Ua,PI:Vi,hypot:wM}=Math,Bn=(n,e,t)=>n+(e-n)*t,Gi=4.16,Vg=4.64;function Df(n,e=0){let t=(o,a)=>G((n-o)/a),i=(o,a)=>G((e-o)/a),s=t(.54,1.18),r=i(2.08,2.56);return{arrive:s+.086*ei(Vi*t(1.27,.82)),light:t(0,.62)*(1-t(1.31,1.03)),walk:t(1.35,1.29),peek:t(2.17,.74)*(1-t(3.34,.81)),ready:t(3.45,.71),turn:i(.78,.74),reach:i(0,.85)*(1-i(1.52,.63)),lift:i(1.32,.38),hinge:i(1.56,.62),split:i(1.86,1.38),fly:r,keyFade:1-i(1.55,.46),reveal:i(1.86,.39),flare:i(4.02,.62)}}var TM=(n,e)=>G((n-.96)/1.1)*(1-G(e/1.52));function Gg(n,e,t,i,s,r,o){let a=ps(t*.5-r*.45,s*.465+r*.43),c=e>0?G(ps(1,n.walk*1.16)):n.walk,l=Bn(e>0?-r*.54:t+r*.54,i[0]-e*a,c),h=i[1]+s*.274+.049*r*ei(c*Vi),u=e>0?n.peek:n.reach;if(l=Bn(l,i[0]-e*r*(e>0?.349:.645),u),h=Bn(h,i[1]+s*.064+r*(e>0?.211:.015),u),o>2.55){let f=G((o-2.55)/.86);l=Bn(l,i[0],f),h=Bn(h,i[1]+.093*s,f)-ei(Vi*f)*s*.43,r*=1-.999*f}return{x:l,y:h,width:r}}function AM(n,e,t,i){let{x:s,y:r,width:o,action:a,u:c}=e,l=a==="haul"?yo(4*Vi*c):ei(i*1.72)*.34,h=n.reach,u=Bn(-.24-.091*l,.115,h),f=o*Bn(.74,.81,h),d=s-o*.122-.65*f*yo(u),g=r+o*(a==="sad"?.186:.108)-.029*o*l-.65*f*ei(u);return{x:Bn(d,t.left+t.width*.5,h),y:Bn(g,t.top+t.width*.571,h),length:f,angle:u,twist:n.turn*Vi,opacity:n.keyFade,pitch:-.81*h,depth:Bn(o*1.94,t.width*.139,h)}}function Wg(n,e){let t=0,i=0;for(;t<ps(n.length,e.length)&&n[t]===e[t];)t++;for(;i<ps(n.length,e.length)-t&&n.at(-1-i)===e.at(-1-i);)i++;let s=e.slice(t,e.length-i);if(s){let r=new Set;return Array.from(e,(o,a)=>{let c=(Number(o)+[0,2,4,6][a])%10;for(;r.has(c);)c=(c+1)%10;return r.add(c),{tone:c,digit:+o,index:a,erase:!1}}).slice(t,t+s.length)}return Array.from(n.slice(t,n.length-i),(r,o)=>({index:n.length-i-o-1,erase:!0}))}function Xg(n){let e=y=>document.querySelector(y),t=e(".lock"),i=e("#beacon"),s=e("#flatKey"),r=e("#threshold"),o=e("#skipIntro"),a=e("#lock form"),c=r.getContext("2d"),l=document.createElement("img"),h=!1,u=-1,f,d,g=(y,v,_)=>y.style.setProperty("--"+v,String(_));function x(y,v,_){let M=n.lockCue=Df(y,v),w=n.attention,A=w&&n.elapsed-w.at<2.2&&!n.reduced?1:0,R=1-Math.exp(-_*8);if(n.px+=((A?w.x/innerWidth*2-1:0)-n.px)*R,n.py+=((A?w.y/innerHeight*2-1:0)-n.py)*R,g(t,"pan",n.px*22+"%"),g(t,"rise",n.py*19+"%"),g(t,"facing",n.px*8+"deg"),g(t,"lift",n.py*-7+"deg"),d===y&&!v)return;d=y;let b=M.ready*(1-G(v/.48));a.inert!==(!!v||!M.ready)&&(a.inert=!!v||!M.ready),g(a,"ready",b),o.hidden=!!n.reduced||!v&&y>=Gi,!o.hidden&&o.textContent!==(v?"Skip flight":"Skip intro")&&(o.textContent=v?"Skip flight":"Skip intro"),g(t,"approach",M.arrive),g(t,"halo",M.light),g(t,"part",M.split*121+"%"),g(t,"swing",M.split*40+"deg"),g(t,"openGlow",M.reveal),g(t,"catch",M.lift),document.body.style.setProperty("--sunrise",String(TM(y,v))),g(t,"bodyAlpha",1-G((v-2.65)/.44)),g(t,"beamScale",.044+G(y/1.54)*1.32),g(t,"beamY",(-1+G(y/1.54))*11+"vh"),t.classList.toggle("released",M.lift>.6),!h&&y>=1.6&&(l.src=n.gardenURL,h=!0),v>0&&c&&!f&&(f=EM(()=>document.createElement("canvas"))),v>0&&(e("#flare").style.opacity=String(M.flare*.88))}function m(y,v){let _=t.getBoundingClientRect(),M=n.lockCue,w=n.key=AM(M,n.cast.cocoa,_,y);if(s.style.width=w.length*1.32+"px",s.style.transform="translate3d("+w.x+"px,"+w.y+"px,0) rotate("+w.angle+"rad) rotateY("+w.pitch+"rad) rotateX("+w.twist+"rad) translate(-4.545%,-50%)",s.style.opacity=w.opacity,s.hidden=t.classList.contains("live")||w.opacity===0||!M.walk,i.hidden=M.light===0,!c||!M.reveal||u>=0&&v-u<.027)return;u=v,r.hidden=!1;let A=innerWidth,R=innerHeight,b=ps(window.devicePixelRatio||1,n.limited?1:1.5,1560/Ua(A,R));(r.width!==Math.round(A*b)||r.height!==Math.round(R*b))&&(r.width=Math.round(A*b),r.height=Math.round(R*b)),c.setTransform(b,0,0,b,0,0),RM(c,A,R,M,_,l,v,f)}function p(){f=null,r.width=r.height=1,l.removeAttribute("src")}return{begin:x,paint:m,dispose:p}}function EM(n){return[0,1,2].map(e=>{let t=n();t.width=t.height=256;let i=t.getContext("2d");if(e<2)sr(i,e?.89:1,1.5,e===1);else{let s=i.createLinearGradient(0,76,0,180);for(let[r,o]of[[0,"#c7d887"],[.48,"#78a978"],[.51,"#578a70"],[1,"#a8bf7c"]])s.addColorStop(r,o);i.fillStyle=s,i.beginPath(),i.moveTo(0,128),i.bezierCurveTo(88,40,136,71,256,128),i.bezierCurveTo(163,191,86,206,0,128),i.fill()}return t})}function RM(n,e,t,i,s,r,o,a){let c=i.fly,l=ps(e,t),h=l*.54,u=Bn(s.left+s.width/2,e/2,c),f=Bn(s.top+s.width*.59,t*.5,c),d=i.reveal*(s.width*(.078+.415*i.split)+wM(e,t)*G((o-2.48)/1.06));if(n.clearRect(0,0,e,t),n.save(),n.beginPath(),n.arc(u,f,d,0,Vi*2),n.clip(),n.fillStyle="#ffecd4",n.fillRect(0,0,e,t),r?.naturalWidth){let m=Ua(e*1.7,t)*(1+c*.18),p=m*r.naturalWidth/r.naturalHeight;n.drawImage(r,u-p*.5,f-m*(.61+.19*c),p,m)}let g=n.createRadialGradient(u,f,0,u,f,l*.6);g.addColorStop(0,"#fffce6"),g.addColorStop(.36,"#ffe7a589"),g.addColorStop(1,"#ffbf9300"),n.fillStyle=g,n.fillRect(0,0,e,t);let x=c*6.91;for(let m=6;m>=0;m--){let p=1.56+m*.83-x;if(p<.14)continue;let y=h/p;n.save(),n.globalAlpha=G((p-.14)/.45)*ps(1,1.92/p),n.translate(u+ei(c*Vi*2+m*.58)*y*.116,f+yo(c*5+m)*y*.082),n.scale(y,y),n.rotate(.096*ei(o*.6+m));for(let v of[-1,1]){n.save(),n.scale(v,1),n.strokeStyle="#ac954f",n.lineWidth=.012,n.beginPath(),n.moveTo(.88,2),n.bezierCurveTo(.81,.3,1.24,-1.08,-.012,-1.08),n.stroke();for(let _=0;_<24;_++){let M=ps(_/15,1)*1.57,w=.89*ei(M)+ei(2*_+m)*.027,A=-1.06*yo(M)+Ua(_-15,0)*.16;if(!(Ua(Math.abs(y*w)-e,Math.abs(y*A)-t)>y*.3)){if(n.save(),n.translate(w,A),n.rotate(M+_*.81+m),n.drawImage(a[2],-.08,-.155,.38,.31),_%3!==1){let R=.214+.126*(.5+.5*yo(_*3+m));n.rotate(ei(_*1.29+m)*.73),n.drawImage(a[(_+m)%2],-R*.5,-R*.5,R,R)}n.restore()}}n.restore()}n.restore()}for(let m=0;m<104;m++){let p=.42+(m*3.806+12-x)%10,y=h/p,v=m*2.4+o*.34,_=.5+m%10*.24;n.fillStyle=m%3?"#fffad6db":"#ff8fa9d9",n.beginPath(),n.ellipse(u+y*yo(v)*_,f+y*ei(v)*_,y*.019,y*.008,o*2+m,0,Vi*2),n.fill()}if(n.restore(),d<Ua(e,t)){let m=n.createRadialGradient(u,f,d*.68,u,f,d*1.28);m.addColorStop(0,"#fff5cf00"),m.addColorStop(.51,"#fff2c6c4"),m.addColorStop(.55,"#fffadffc"),m.addColorStop(1,"#ffcd7700"),n.fillStyle=m,n.fillRect(0,0,e,t),n.strokeStyle="#fff5d9",n.lineWidth=1.7,n.shadowBlur=18,n.shadowColor="#ffbd40",n.beginPath(),n.arc(u,f,d,0,2*Vi),n.stroke(),n.shadowBlur=0}}var{sin:qg,PI:Yg,min:Uf,max:Kg,abs:Nf}=Math,Zg=n=>Kg(-1,Uf(1,n)),_o=(n,e,t,i)=>n+(e-n)*(1-Math.exp(-t*i));function uh(){return{lastInput:0,taps:[0,0],visits:{},petals:0,prints:0,cream:!1,mochiCream:!1,wiped:!1,stumbles:0,helped:!1,shared:[0,0],lastShared:-1/0,secret:!1}}function rr(n){n.friends.lastInput=n.elapsed}function fh(n,e){let t=n.friends;rr(n),(e==="flower"||e==="butterfly")&&t.petals++,t.cue={kind:e,at:n.elapsed,chapter:n.chapter}}function Jg(n,e){let t=n.friends;return fh(n,e?"cocoa":"mochi"),t.taps[e]++,!(n.chapter==="wish"||n.chapter==="finale")||n.crossing?.weight>.23||n.farewell||n.cast?.mochi&&!["whisper","hug","help","nestle","sit"].includes(n.cast.mochi.action)||((n.elapsed-t.lastShared>8||t.place!==n.chapter)&&(t.shared=[0,0]),t.place=n.chapter,t.lastShared=n.elapsed,t.shared[e]++,Uf(...t.shared)<3)?!1:(t.shared=[0,0],t.secret=!0,!0)}function $g(n,e){let t=n.friends;return e&&(rr(n),t.visits[n.chapter]=(t.visits[n.chapter]||0)+1,t.shared=[0,0],t.rescueAt=t.helpAt=null,t.cue?.chapter!==n.chapter&&(t.cue=null)),n.camera?.step==="ready"&&(t.prints=Kg(t.prints,n.camera.shot||1)),n.phase==="served"&&n.shareTime!=null&&wg(t,n.shareTime),n.phase==="assembling"&&(t.cream=t.mochiCream=t.wiped=!1),(Nf(n.walk)>.045||n.opening||n.goodbye||n.farewell)&&rr(n),n.crossing?.weight>.23&&(t.shared=[0,0]),t.rescueAt!=null&&(n.crossing?.weight>.26||n.farewell)&&(t.rescueAt=null),!n.reduced&&n.chapter==="wish"&&!t.stumbles&&n.sceneAge>.55&&!n.farewell&&!(n.crossing?.weight>.1)&&Nf(n.walk)<.09&&(t.rescueAt=n.elapsed,t.stumbles++),!n.reduced&&n.chapter==="finale"&&!t.helped&&!n.crossing&&n.elapsed-t.lastInput>5&&(t.helpAt=n.elapsed,t.helped=!0),(n.crossing||Nf(n.walk)>.09)&&(t.helpAt=null),t.rescueAt==null?2:(n.elapsed-t.rescueAt)/1.58}var CM={flower:[["watch","star","cheeks"],["proud","wave","gaze"]],butterfly:[["watch","gaze","star"],["gaze","watch","listen"]],mochi:[["tidy","star","rosy","kiss"],["listen","proud","rosy"]],cocoa:[["cheeks","watch","tidy"],["proud","tidy","rosy","wave"]]};function jg(n,e){let t=n.friends,i=t.cue;if(!i||i.chapter!==n.chapter||n.reduced)return;let s=i.kind==="cocoa"?1:0,r=n.elapsed-i.at-(s===e?0:.28);if(r<0||r>2.06)return;let o=CM[i.kind][e],a=(i.kind==="flower"||i.kind==="butterfly"?t.petals:t.taps[s])-1;return{action:o[a%o.length],u:r/2.06}}function Qg(n,e,t){let i=n-11-e*.61;if(!(i<=0))return i<.87?{action:"sit",u:i/.87}:t?{action:"nestle",u:Uf(1,(i-.87)/1.37)}:i>2.17+e*1.9&&i<4.37+e*1.9?{action:e?"stretch":"yawn",u:(i-2.17-e*1.9)/2.2}:i>7&&i<9.2?{action:e?"yawn":"stretch",u:(i-7)/2.2}:{action:"sit",u:1}}function e0(n,e,t,i){let s=e.side<0?1:0,r=n.elapsed,o=e.look??={x:0,y:0,hx:0,hy:0,left:0,right:0,focus:0,blink:0,heat:0,blinkAt:1.28+.87*s,earAt:2.14+1.58*s,glanceAt:0};if(n.reduced)return o;let a=r-o.blinkAt;if(o.blink=G(a/.079)*(1-G((a-.096)/.133)),a>.24){let v=!o.double&&Math.random()<.135;o.double=v,o.blinkAt=r+(v?.116:1.83+s*.57+Math.random()*3.32)}let c=r-o.earAt;c>.56&&(o.earAt=r+2.5+s+.7*Math.random()+Math.random()*4,o.ear=Math.random()>.5);let l=c>0&&c<.56?qg(Yg*c/.56)*qg(Yg*c/.221):0;o.left=o.ear?0:l,o.right=o.ear?l:0;let h=n.friends,u=r-(h.cue?.at??-100),f=u>=0&&u<1.62,d=s?"cocoa":"mochi";o.heat=_o(o.heat,f&&h.cue.kind===d?.94:0,u<.65?6:3,i),r>=o.glanceAt&&(o.glanceAt=r+1.05+Math.random()*(s?3.27:2.08),o.gx=e.side*(Math.random()<.63?.76:-.56),o.gy=-Math.random()*.9);let g=o.gx,x=o.gy,m=t.action==="whisper"||t.action==="hug";f&&(g=e.side,x=-.06),(t.action==="watch"||f&&h.cue.kind==="butterfly")&&(g=e.side*.8,x=-.96);let p=n.attention;p&&r-p.at<2.3&&(g=Zg((p.x-t.x)/(t.width*1.43)),x=Zg((p.y-t.y+.17*t.width)/(t.width*1.35))),m&&(g=e.side,x=s?-.29:.16);let y=["catch","sad","rosy","rescue","help","tidy","dive","jump","shoot","nestle","yawn","shy","ears","secret"].includes(t.action);return o.focus=_o(o.focus,y?0:m?.33:1,10,i),o.x=_o(o.x,g,25,i),o.y=_o(o.y,x,24,i),o.hx=_o(o.hx,o.x,s?4.7:6.8,i),o.hy=_o(o.hy,o.y,s?4.4:6,i),o}var{min:Wi,max:Pn,abs:IM}=Math;function t0(n,e,t){let{top:i,width:s,left:r}=n,o=r+s/2,a=Wi(o,e-o)-.26*s,c=Pn(44,Wi(a-22,s*.365,t*.16,e*.26));return{size:c,offset:.26*s+c*.5+Pn(8,Wi(42,(a-c)/2)),y:i+s}}function n0(n,e,t,i,s,r,o,a=0,c=null){if(!n?.width||n.top>t*1.34||n.top+n.width*1.2+64<-t*.35)return{x:s,y:r,width:o};let l=n.width,h=n.left+l*.5,u=Wi(h,e-h),f=[[n.top+.014*l,n.top+.735*l,.5*l],[n.top+.57*l,n.top+1.19*l,.26*l],[n.top+1.19*l,n.top+1.19*l+64,82]];if(c?.height&&(f[1][1]=n.top+1.19*l,f[2]=[c.top+c.height+4,c.top+c.height+58,82],r-o*.5>=f[1][1]+2&&r+o*.5<=f[2][0]-2))return{x:s,y:r,width:o};let d=0;for(let[x,m,p]of f){let y=Pn(x-r,r-m,0),v=Pn(0,y-.5*o-3),_=r>m&&p===.5*l?.47+a*2.6:.47;d=Pn(d,p+6-v*_)}if(!d)return{x:s,y:r,width:o};o=Wi(o,Pn(1,u-d-2));let g=Pn(d+o*.5,Wi(u-o*.5-2,(h-s)*i));return{x:h-i*g,y:r,width:o}}function i0(n,e,t,i){let s=Pn(16/t,.045);return i.some(([r,o])=>IM(n-r/100)<=s+.016&&e>=o/100-.076-s&&e<=o/100+s)}function s0(n,e,t,i=!1){let s=Pn(1,n*e),r=i?1.2:n<=650?1.85:1.5;return Pn(.75,Wi(t||1,r,Math.sqrt((i?9e5:22e5)/s)))}function r0(n){let e=n,t=0,i=0;return(s,r)=>(s<1||s>190||(t=s>Pn(38,r*1.45)?t+1:Pn(0,t-1),i=s<r+4?i+1:0,(t>=16||i>=240)&&(e=t>=16?Pn(Wi(n,1),e-.25):Wi(n,e+.125),t=i=0)),e)}function o0(n,e,t){let i=null,s=1/0;for(let r of n){let o=r.getBoundingClientRect();if(o.width<18||o.height<18)continue;let a=Math.abs(e-o.left-o.width/2),c=Math.abs(t-o.top-o.height/2);if(a>Math.max(22,o.width/2)||c>Math.max(22,o.height/2))continue;let l=a*a+c*c;l<s&&(s=l,i=r)}return i}function PM(n,e,t=42){let i=[{x:0,y:0,width:1,shade:0}],s=Math.max(0,e-2.97),r=Math.cos(13*s)*Math.exp(-4.8*s),o=0;for(let a=1;a<=t;a++){let c=a/t,l=.58*Math.exp(-n*2.08)*Math.sin(Math.PI*c)+(.25+.1*Math.sin(e*8))*r*c*c+.11*c;o+=n*Math.cos(l)/t,i.push({x:.009*c*c*n*r,y:o,width:1+.018*Math.sin(l)*c,shade:.18*Math.exp(-c*n*33)+.126*Math.abs(Math.sin(l))})}return i}function a0(n){let e=n?.getContext?.("2d");if(!e)return()=>!1;let t=document.createElement("canvas"),i=t.width=n.width,s=t.height=n.height,r=document.createElement("canvas");r.width=i,r.height=s;let o=r.getContext("2d"),a=t.getContext("2d");if(!a||!o)return()=>!1;let c,l;function h(u,f,d){let g=a.createLinearGradient(0,0,i,s);for(let[y,v]of[[0,"#fcf4e7"],[.54,"#fffefa"],[1,"#ffeeda"]])g.addColorStop(y,v);a.fillStyle=g,a.fillRect(0,0,i,s);let x=u.naturalWidth,m=u.naturalHeight,p=Math.min(x,m);a.drawImage(u,(x-p)/2,(m-p)*.31,p,p,28,28,i-56,i-56),a.save(),a.translate(i/2,s-66),a.rotate(-.035),a.fillStyle="#752847",a.textAlign="center",a.textBaseline="middle",a.font="700 62px Corinthia, cursive",a.fillText(f,0,d?-13:0,i-62),d&&(a.font="32px Delius, cursive",a.fillStyle="#935a44",a.fillText(d,0,39,i-50)),a.restore(),c=u,l=document.fonts?.status}return(u,f,d,g)=>{if(!u?.naturalWidth||!u.naturalHeight||!g.feed)return!1;(u!==c||l!==document.fonts?.status)&&h(u,f,d);let{feed:x,develop:m,t:p}=g,y=PM(x,p);o.drawImage(t,0,0),m<1&&(o.fillStyle="rgba(173,125,99,"+(1-m)+")",o.fillRect(28,28,i-56,i-56),o.fillStyle="rgba(248,217,183,"+.92*(1-m)**2+")",o.fillRect(28,28,i-56,i-56));let v=o.createLinearGradient(0,s*(1-x),0,s);for(let _=1;_<y.length;_++)v.addColorStop((_-1)/(y.length-2),"rgba(65,25,12,"+y[_].shade+")");o.fillStyle=v,o.fillRect(0,0,i,s),e.clearRect(0,0,i,s);for(let _=1;_<y.length;_++){let M=y[_-1],w=y[_],A=s*(1-x+x*(_-1)/(y.length-1)),R=s*x/(y.length-1),b=(i-10)*M.width,S=(i-b)/2+M.x*i,I=M.y*s,D=(w.y-M.y)*s+.94;e.drawImage(r,0,A,i,R,S,I,b,D)}return!0}}function c0(n,e,t,i,s){let r=document.querySelector("#snapshot"),o=r.querySelector("#shutter"),a=r.querySelector("#keepsake"),c=r.querySelector("#another"),l=r.querySelector("#photoHint"),h=a0(a.querySelector("canvas")),u=n.camera={step:"idle",prep:0,t:0,press:0,rest:1,shot:0,pose:"cheeks"},f=e.photos.length,d=Math.max(0,Math.min(f-1,Math.floor(Number(e.printPhoto)||2)-1)),g=["star","kiss","shy","cheeks"],x=[],m=d,p,y,v,_=!1,M=(S,I)=>r.style.setProperty("--"+S,I.toFixed(4)),w=S=>r.dataset.step=u.step=S;c.textContent="Print again";function A(){if(!p||u.failed)return;let S=h(p,y,v,u);a.classList.toggle("curved",S),_=!S&&!p.naturalWidth}function R(){if(!["idle","ready"].includes(u.step))return;u.step==="ready"&&(u.prep=.5,document.activeElement===c&&o.focus({preventScroll:!0})),x.length||(x=g.filter(D=>D!==u.pose)),u.pose=x.splice(Math.floor(Math.random()*x.length),1)[0],m=n.albumUnlocked?(d+u.shot)%f:d,u.shot++,u.t=0,u.feed=0,u.initial=u.rest,u.flash=0,w("focus"),c.hidden=!0,a.hidden=a.disabled=!0,o.setAttribute("aria-disabled","true"),l.textContent="Hold that pose, Mochi\u2026";let S=p=t(m),I=e.photos[m];y=I[3]||e.printCaption||"Bhargavi \u2661",v=I[2]||(e.printDate??""),a.querySelector(".ink").textContent=y,a.querySelector(".when").textContent=v,a.setAttribute("aria-label","Enlarge your print. "+[y,v].filter(Boolean).join(", ")),u.failed=!1,S.onerror=()=>{S===p&&(u.failed=!0,l.textContent="That picture couldn\u2019t load. Try again.",a.hidden=!0)},S.onload=()=>{S===p&&(_=!0)},a.querySelector(".exposure").replaceChildren(S),document.querySelector("#pocketPrint img").src=S.src,_=!0,document.fonts?.ready?.then(()=>{_=!0}),b(0)}o.onclick=c.onclick=R,a.onclick=()=>{u.step==="ready"&&!u.failed&&i(m,!1,[y,v].filter(Boolean).join(" \xB7 "))};function b(S){if(n.chapter!=="snapshot"||n.crossing?.weight>.23){u.flash&&(u.flash=0,M("flash",0));return}let I=Math.max(0,ds-u.prep);if(u.prep=n.reduced?ds:u.prep+S,u.step==="idle")return;u.t=n.reduced?ir:u.t+Math.max(0,S-I);let D=u.t;if(u.step==="ready"){_&&A();return}let L=kg(D);L.rest*=u.initial,Object.assign(u,L);for(let k of["rest","flash","feed","develop","focus","move","aperture","wheel","shake"])M(k,u[k]);D>=Na&&u.step==="focus"&&(w("printing"),s.fx("shutter"),n.reduced||n.pulse?.(12),a.hidden=u.failed,u.failed||(l.textContent="Your photo is developing\u2026")),u.feed>0&&A(),D>=Bg&&(w("ready"),a.disabled=c.hidden=!1,o.removeAttribute("aria-disabled"),document.activeElement===o&&!a.hidden&&a.focus({preventScroll:!0}),u.failed||(l.textContent="Tap the print for a closer look."))}return b}function l0(n,e){let t=n.querySelector(".viewfinder"),i=n.querySelector("#larger"),s=n.querySelector("#smaller"),r=n.querySelector("#fit"),o=new Map,a=1,c=0,l=0,h=null;function u(){let x=(m,p)=>Math.max(-p,Math.min(p,m));c=x(c,(a-1)*t.clientWidth/2),l=x(l,(a-1)*t.clientHeight/2),t.querySelector("img").style.transform="translate("+c+"px,"+l+"px) scale("+a+")",r.textContent=Math.round(a*100)+"%",s.disabled=a<=1,i.disabled=a>=4,t.classList.toggle("enlarged",a>1)}function f(x){let m=a;a=Math.min(4,Math.max(1,x)),c*=a/m,l*=a/m,u()}function d(){o.clear(),h=null,c=l=0,f(1)}r.onclick=d,s.onclick=()=>f(a-.5),i.onclick=()=>f(a+.5),t.ondblclick=()=>f(a>1?1:2),n.addEventListener("keydown",x=>{(x.key==="+"||x.key==="=")&&i.click(),x.key==="-"&&s.click(),x.key==="0"&&d()});let g=()=>{let[x,m=x]=o.values(),p=t.getBoundingClientRect();return{cx:(x.clientX+m.clientX-p.width)/2-p.left,cy:(x.clientY+m.clientY-p.height)/2-p.top,distance:Math.max(1,Math.hypot(x.clientX-m.clientX,x.clientY-m.clientY))}};return t.onpointerdown=x=>{x.button!==0||o.size===2||(t.setPointerCapture(x.pointerId),o.set(x.pointerId,x),h={...g(),scale:a,x:c,y:l,swipe:a===1&&o.size===1})},t.onpointermove=x=>{if(!o.has(x.pointerId))return;o.set(x.pointerId,x);let{cx:m,cy:p,distance:y}=g(),v=y/h.distance;a=Math.min(4,Math.max(1,h.scale*v)),c=m+(h.x-h.cx)*a/h.scale,l=p+(h.y-h.cy)*a/h.scale,u()},t.onpointerup=t.onpointercancel=t.onlostpointercapture=x=>{if(!o.has(x.pointerId))return;o.set(x.pointerId,x);let{cx:m,cy:p}=g();o.delete(x.pointerId),o.size?h={...g(),scale:a,x:c,y:l,swipe:!1}:h.swipe&&x.type==="pointerup"&&Math.abs(h.cx-m)>Math.max(47,Math.abs(h.cy-p)*1.4)&&e(Math.sign(h.cx-m))},d}var Ff={bloom:[["Look, it\u2019s opening!","A flower for you, Bhargavi."],["I\u2019ll wait here with you.","Let\u2019s follow the petals!"]],lock:[["I\u2019m Mochi! Just one tiny peek\u2026","Your birth year, birthday girl!"],["Cocoa here. This key is heavy!","Four digits and we\u2019re in!"]],sad:[["One more try?","Maybe a different year\u2026"],["We can try again.","You\u2019ve got this, Bhargavi!"]],portrait:[["Happy birthday, Bhargavi!","A whole garden for you!"],["That smile deserves applause!","I think the butterfly likes you."]],snapshot:[["Do you like this pose?","How about a little twirl?"],["Look this way, Mochi!","Ready? Say strawberries!"]],directing:[["Is my bow straight?","A little to the left?"],["One tiny step, Mochi\u2026","Right there! Hold that pose."]],developing:[["Let me see!","Wait for me, Cocoa!"],["Look at that smile!","Come see, Mochi!"]],printed:[["Look who\u2019s in the picture! \u2661","I\u2019m keeping this one."],["That smile is my favourite.","Tap the print for a closer look."]],roseCatch:[["A rose petal! I caught it!"],["Keep it safe, Mochi."]],moths:[["Over there, Cocoa!"],["Wait for me, little wings!"]],goldCatch:[["I caught a shooting star!"],["One for each of us!"]],blush:[["Why are my cheeks so warm?"],["Oh\u2026 you saw me blush."]],startled:[["Oh! My ears!","That tickled!"],["A little warning next time?","Was that the pink one?"]],balloons:[["Pick a balloon, make it pop!","There\u2019s a wish tucked inside."],["Which colour first?","I\u2019ll catch the little stars!"]],popped:[["L, O, V, E. That\u2019s for you!","Tap a letter to read it again."],["Four wishes, one little word.","Next stop, birthday cake!"]],assembling:[["I picked the strawberries!","Wait for the candles\u2026"],["We baked it for you!","I helped with the cream!"]],lit:[["Close your eyes and wish!","Ready to blow them out?"],["Take a big breath!","I\u2019ll wish right along with you."]],blowing:[["May it come true!"],["I think the stars heard you."]],ready:[["Swipe down for the first slice!","I\u2019ve got my plate!"],["A slice for me too?","I\u2019m ready for cake!"]],cutting:[["The first piece is yours!"],["Here come our slices!"]],served:[["Mmm\u2026 delicious!","Happy birthday, Bhargavi!"],["Best cake ever!","Is there cream on my nose?"]],wish:[["Psst\u2026  \u2022 \u2022 \u2022  \u2661","Just between us\u2026"],["I hear you, Mochi. \u2661","Your secret is safe with me."]],finale:[["Can we stay like this? \u2661","Home is right here."],["Just a little longer. \u2661","My favourite place is in your arms."]]};function h0(n){if(n.crossing?.weight>.23&&!n.farewell)return"bloom";if(n.chapter==="lock"&&n.elapsed-(n.sadAt??-99)<2.05)return"sad";if(n.chapter==="snapshot"&&n.camera){if(n.camera.step==="ready")return"printed";if(n.camera.step==="printing")return"developing";if(n.camera.prep<2.48)return"directing"}return n.chapter==="balloons"&&n.sky?.reaction!=null&&n.popAt.filter(e=>e!=null).length<4?["roseCatch","moths","goldCatch","blush"][n.sky.reaction]:n.chapter==="balloons"&&n.elapsed-n.popTime<.83&&n.popAt.filter(e=>e!=null).length<4?"startled":n.chapter==="balloons"&&n.popAt.filter(e=>e!=null).length===4?"popped":n.chapter==="cake"?n.phase==="dragging"?"ready":n.phase:n.chapter}function LM(n,e,t,i,s,r,o,a,c){let h=n+(a?1:-1)*t*(c?.153:.04),u=Math.max(8,Math.min(r-i-8,h-i*(a?.68:.32))),f=e-t*.44-s-12,d=f<Math.min(61,o*.09),g=Math.max(8,Math.min(o-s-8,d?e+.4*t+10:f));return{left:u,top:g,below:d,tail:Math.max(16,Math.min(i-16,h-u))}}function u0(n,e,t){let i={},s=-1,r=0,o,a;function c(){s<0||(s=-1,e.textContent="",e.removeAttribute("aria-label"),a?.cancel?.())}function l(){if(s<0)return;if(n.elapsed>=r||n.goodbye||n.overPool||o!==h0(n)){c();return}let u=t[s].getBoundingClientRect(),f=n.chapter==="wish"||n.chapter==="finale",d=LM(u.left+u.width/2,u.top+u.height/2,u.width,e.offsetWidth,e.offsetHeight,innerWidth,innerHeight,s===1,f);if(n.chapter==="snapshot"&&!n.crossing){let g=document.querySelector("#photoHint").getBoundingClientRect();d.top=Math.max(6,g.top+(g.height-e.offsetHeight)/2),d.below=!1}e.style.transform="translate3d("+d.left+"px,"+d.top+"px,0)",e.style.setProperty("--tip",d.tail+"px"),e.classList.toggle("below",d.below)}function h(u,f){o=h0(n);let d=(Ff[o]||Ff[n.chapter]||Ff.assembling)[u],g=o+u,x=i[g]||0;s=u,r=n.elapsed+2.85,f||(i[g]=x+1);let m=n.friends,p;o==="served"&&m?.wiped?p=u?"She got it\u2026 now I\u2019m blushing.":"You\u2019re sweet enough, Cocoa.":o==="served"&&m?.cream&&n.shareTime>2.22?p=u?"Where? On my nose?":"Hold still, Cocoa\u2026":o==="portrait"&&n.gift?p=u?"I picked these for you.":"For me? They\u2019re beautiful!":m&&x>0&&x%3===2&&(o==="portrait"&&m.petals&&(p=u?"She\u2019s still watching those petals.":"Can we make it bloom again?"),o==="printed"&&m.prints>1&&(p=u?"One more for the scrapbook?":"Did you catch my new pose?"),o==="wish"&&m.cream&&u&&(p="Shh\u2026 and don\u2019t tell her about the icing!"),o==="finale"&&m.secret&&(p=u?"Our little note found you. \u2661":"We kept it between our paws. \u2661"),o==="finale"&&!m.secret&&(p=u?"Three taps each, just between us.":"There\u2019s something between our paws\u2026"),o==="lock"&&m.visits.lock&&(p=u?"A little help with the key?":"I see a garden in there!")),e.textContent=f||p||d[x%d.length],e.dataset.speaker=t[u].dataset.art,e.setAttribute("aria-label",(u?"Cocoa":"Mochi")+" says "+e.textContent),a?.cancel?.(),l(),n.reduced||(a=e.animate([{opacity:0,scale:".76"},{opacity:1,scale:"1.035",offset:.7},{opacity:1,scale:"1"}],{duration:240,easing:"ease-out"}))}return{frame:l,say:h,close:c}}var{hypot:kf,cos:f0,sin:vo,exp:dh,min:bo,max:ph,abs:Of}=Math,Fa=[.41,0,.78,.19],gi=.255,Bf=(n,e,t)=>ph(e,bo(t,n)),DM=[1,.86,1.12,.95];function d0(n=!1){return{time:0,reduced:n,hits:0,bodies:[],bursts:[]}}function p0(n,e,t,i){n.width=t,n.height=i,e.forEach(({cx:s,cy:r,w:o},a)=>{let c=n.bodies[a];if(!c)c=n.bodies[a]={i:a,x:s,y:r+(n.reduced?0:i*1.19),vx:0,vy:0,swing:0,spin:0,tail:0,tailSpeed:0,stretch:1,bounce:0,dent:0,nx:0,ny:0,squeeze:0,mass:DM[a],size:n.reduced?1:.58};else{let l=o/c.w;c.x=s+(c.x-c.cx)*l,c.y=r+(c.y-c.cy)*l,c.vx*=l,c.vy*=l}Object.assign(c,{cx:s,cy:r,w:o})})}function zf(n,e,t,i){i>n.dent&&(n.dent=bo(.24,i),n.nx=e,n.ny=t)}function NM(n,e){let t=e.x-n.x,i=(e.y-n.y)*.826,s=.446*(n.w*n.size+e.w*e.size),r=kf(t,i);if(r>=s)return!1;let o=r?t/r:1,a=r?i/r:0,c=1/n.mass+1/e.mass,l=(s-r)/c,h=ph(0,(n.vx-e.vx)*o+(n.vy-e.vy)*.826*a),u=1.58*h/c;for(let[f,d]of[[n,-1],[e,1]]){let g=d/f.mass;f.x+=g*l*o,f.y+=g*l*a/.826,f.vx+=g*u*o,f.vy+=g*u*a/.826,f.spin+=g*o*h/f.w*.41,zf(f,-d*o,-d*a,bo(.22,(h*.069+l*.53)/f.w))}return!0}function Hf(n,e,t){if(n.poppedAt!=null)return;let i=kf(e,t);i<.01||(n.vx+=e,n.vy+=t,zf(n,-e/i,-t/i,bo(.2,i/n.w*.1)))}function m0(n,e){let t=n.bodies[e];if(!t||t.poppedAt!=null)return!1;t.poppedAt=n.time;for(let i of n.bursts)i.cue>n.time&&(i.delay=n.time+gi+.16);return(!t.active||t.y>n.height)&&(t.x=t.cx,t.y=t.cy,t.size=1),t.active=!0,t.vx=t.vy=0,!0}function UM(n,e){let{bodies:t,width:i}=n;n.time+=e;for(let s of t){let{i:r,w:o}=s,a=n.time-Fa[r];if(s.active=n.reduced||a>=0||s.poppedAt!=null,!s.active||n.reduced)continue;if(s.poppedAt!=null){let d=n.time-s.poppedAt;s.squeeze=.166*vo(Math.PI*bo(1,d/gi));continue}s.size=.58+.42*G(a/1.13);let c=a*(1.41+.14*r)+r*1.51,l=.163*vo(c)+.074*f0(a*2.05+r)+.18*vo(2.76*a+r*.43)*dh(-.7*a),h=s.cx+o*l,u=s.cy+o*(.071*vo(c*1.29)+.055*f0(c*.86)),f=[10,8.8,11,8][r];s.vx+=((h-s.x)*15/s.mass-4.2*s.vx)*e,s.vy+=((u-s.y)*f-4.1*s.vy)*e,s.x+=s.vx*e,s.y+=s.vy*e,s.dent*=dh(-e*7.8),s.squeeze+=(+!!s.held*.105-s.squeeze)*(1-dh(-e*16))}if(!n.reduced){for(let s=0;s<3;s++)for(let r of t){if(!r.active||r.poppedAt!=null)continue;for(let a of t)a.i>r.i&&a.active&&a.poppedAt==null&&NM(r,a)&&!s&&n.hits++;let o=r.w*r.size*.455;if(r.x<o||r.x>i-o){r.x=Bf(r.x,o,i-o);let a=r.x===o?-1:1;r.vx*a>0&&(zf(r,a,0,Of(r.vx/r.w)*.09),r.vx*=-.57)}r.y<o*1.12&&(r.y=o*1.12,r.vy=Of(r.vy)*.53),r.y>r.cy+r.w*.25&&n.time-Fa[r.i]>1.6&&(r.y=r.cy+r.w*.25,r.vy=-Of(r.vy)*.45)}for(let s of t){if(!s.active)continue;let r=Bf(-s.vx/s.w*.52+.082*vo(3*n.time+s.i),-.63,.63);s.spin+=e*(35*(r-s.swing)-5.4*s.spin),s.swing+=e*s.spin,s.tailSpeed+=e*(39*(s.swing-s.tail)-4.2*s.tailSpeed),s.tail+=s.tailSpeed*e;let o=1+Bf(-s.vy/s.w*.061,-.14,.16)-.62*s.squeeze;s.bounce+=e*(81*(o-s.stretch)-7*s.bounce),s.stretch+=e*s.bounce}}}function g0(n,e){let t=ph(1,Math.ceil(e*120));for(let i=0;i<t;i++)UM(n,e/t);for(let i of n.bodies){let s=i.poppedAt==null?-1:n.time-i.poppedAt;if(i.age=s,s>=gi&&!i.split&&(i.split=!0,n.bursts.push({i:i.i,at:i.poppedAt+gi}),!n.reduced))for(let r of n.bodies){let o=r.x-i.x,a=r.y-i.y,c=kf(o,a)||1,l=1.86*dh(-c/i.w*.69)*i.w/c;Hf(r,o*l,a*l)}}}function Vf(n){let e=-10;for(let t of n.bursts){let i=ph(t.at+.16,e+1.07,t.delay||0);t.cue=i,e=i}return n.bursts.find(t=>t.cue<=n.time&&n.time<t.cue+1.07)}function x0(n,e){if(!n||n.reduced)return null;let t=Vf(n);if(n.bodies.some(o=>o.age>=0&&o.age<.405)&&(!t||n.time-t.cue<.29)){let o=bo(...n.bodies.filter(a=>a.age>=0).map(a=>a.age))-(e<0?.035:0);return{action:"ears",u:G(o/.16)*(1-G((o-.29)/.122))}}if(!t)return null;let s=t.i,r=(n.time-t.cue)/1.07;return s===3?{action:"rosy",u:e>0?r:G(r)}:s===2||s===0&&e>0?{action:"catch",u:G(r*1.18)}:s===1&&e<0?{action:"watch",u:r,follow:vo(r*Math.PI)}:{action:s===0?"proud":"gaze",u:r}}var{sin:it,cos:pn,PI:Wt,abs:Oa,max:cn,min:Mt}=Math,Mo=n=>cn(0,Mt(1,n)),st=(n,e,t)=>n+(e-n)*t,y0=new H,Gf=new H;function qe(n,e,t,i,s){y0.set(e*.147,-.274,.168),Gf.set(t-e*.356,i-.906,s);let r=Gf.length();n.scale.setScalar(Mt(1.58,cn(.91,r/.36))),n.quaternion.setFromUnitVectors(y0.normalize(),Gf.normalize())}var FM={hx:0,hy:0,x:0,y:0,left:0,right:0};function OM(n,e,t,i=0,s=FM){let r=n.node,o=n.name==="mochi"?1:-1;if(!r.Head)return;let a=t*2*Wt,c=it(a),l=it(i*(o>0?2.26:1.83)+o+.18*it(i*.71+o)),h=e==="sad"?t:0,u=e==="hug"?G(t):0,f=e==="whisper"?1:e==="secret"?1-G(t):0,d=o===1?f:0,g=e==="ears"?G(t):0,x=e==="cheeks",m=e==="star",p=e==="shy",y=e==="shoot",v=e==="kiss",_=e==="sway",M=y?G(t):0,w=g>.51||p&&t>.36||v&&t<.65||u>.6||f>.8&&o<0&&pn(a)>.08,A=e==="idle",R=e==="walk",b=e==="carry",S=e==="dive"?t:0,I=e==="jump"?it(Wt*t):0,D=e==="clap"?.5-.5*pn(a):0,L=.28*o+.046*l,k=0,O=-.029*l,P=.014*l,V=-.082+.026*l,B=.041*o,q=-.078*o+.038*l,ie=e==="together",pe=e==="rescue",me=pe?G((t-.09)/.2)*(1-G((t-.49)/.35)):0,Ce=pe?G((t-.13)/.17)*(1-G((t-.74)/.23)):0,Xe=pe?G((t-.67)/.22):0,Ge=e==="sit"?G(t):["yawn","stretch","nestle","whisper","secret"].includes(e)?1:0,Q=it(Wt*t)**2,ee=e==="yawn"?Q:0,he=e==="stretch"?Q:0,Ae=e==="nestle"?G(t):0,ue=e==="rosy"?G(t/.41)*(1-G((t-.71)/.29)):o<0?Xe:0,Ie=e==="tidy"?G(t/.36)*(1-G((t-.67)/.33)):0,et=e==="watch"?it(Wt*t):0,U=e==="proud"?it(Wt*t):0,rt=e==="help",Ne=rt?G(t/.29)*(1-G((t-.68)/.32)):0,Se=rt?G((t-.16)/.25)*(1-G((t-.61)/.21)):0,we=e==="haul",ft=e==="peek",Ee=e==="turn",ke=R||ie||we;rt&&(L=o*.145,o>0?(P-=.145*Ne,V+=.38*Ne,q=-.157-.22*Ne,B=-.21*Ne,O=.027*Ne):(V-=.21*Se,B=-.29,q=.13+.072*Se,O=.046*Se));let _e=pn(a-.13);ke&&(L=o*(ie?.09:.55)+.113*c,O=.072*_e,P=.033*pn(a*2-.42)-.012,q=-.057*pn(a-.36),B=-.069*c+o*(ie?.27:-.093),V+=.034*it(a*2-.62)),pe&&(L=o*(.19+.21*Ce),o<0?(P-=.26*me,k=.39*me,O=.27*me-.09*Xe,V+=.23*me-.14*Ce,B=-.25*Ce+.43*Xe,q=.18*me-.23*Xe):(P-=.088*Ce,k=.08*Ce,O=-.149*Ce+.06*me,V+=.18*Ce,B+=.37*Ce,q-=.12*Ce)),Ge&&(P-=.218*Ge,k=-.09*Ge,L=o*(.25-.17*Ae),V+=.146*Ge-.46*ee-.36*he+.068*Ae,B+=o*(.18*Ge-.11*Ae),q+=o*(.13*ee-.21*Ae),O+=o*(.074*ee-.085*Ae)),e==="rosy"&&(B-=o*.72*ue,q+=o*.3*ue,V+=.28*ue,O+=o*.108*ue,P-=.064*ue),Ie&&(V+=(o>0?.366:.214)*Ie,q+=o*.27*Ie+.051*Ie*it(6*a),L-=o*.13*Ie);let He=e==="catch",C=He?G(t/.52):0,T=He?G((t-.56)/.44):0,z=C-.87*T;He&&(V=-.12-.33*z+.42*T,q=o*(.1-.22*C+.21*T),L=o*(.34+.18*C-.23*T),P+=.112*z-.04*T,O=-o*.092*z),et&&(B+=o*.42*it(a-.3)*et,V-=.391*et,O-=o*.116*et,P+=.062*et),U&&(V-=.215*U,q+=.17*o*U,L+=o*.22*U,P+=.082*U),we&&(L=-.32+.07*c,k=-.11+.055*pn(a*2),V=.13-.12*pn(a*2-.47),B=-.16,q=-.13*pn(a-.31),P-=.022),e==="offer"&&(L=o*(.43+.3*t),V=.154-.312*t,B=o*.16,q=-o*(.055+.149*t),k=.06*t,P+=.044*t,O=-o*.064*t),ft&&(L=.33+.61*t,B=.44*t,V=-.04-.19*t,q=-.24*t,O=-.215*t,k=.08*t,P=.071*t),Ee&&(L=-.41-.36*t,B=-.24*t,V=.096-.26*t,q=.231*t,O=.134*t,k=.12*t,P=.028*t),h&&(V+=.48*h,q+=.15*o*h,k=.11*h,P-=.1*h),e==="jump"&&(P=.36*I,V-=.16*I,O=o*.115*c),S&&(k=S*1.26,V=-.27*S,O=-o*.75*S,L+=o*.56*S),e==="clap"&&(V=-.13+.096*D,P=.075*D,L=.17*o,O=.043*o*c),e==="listen"&&(q=-o*(.2+.035*c),V=-.19),b&&(L=.23*o,V=.047+.08*c,O=.014*c),y&&(L=-.86-.16*M,B=-.13,V=.16-.145*M,O=.043*(1-M),P+=.05*M);let J=e==="scoop",te=e==="direct",K=e==="study",Te=J?it(Wt*G(t/.82)):0,fe=J?G((t-.37)/.63):1,ge=te?it(Wt*t)**2:0,ye=K||e==="lookPrint";if((J||te)&&(L=-.55-.19*fe+.36*ge,V=.38*(1-fe)+.22*Te-.13*ge,q=-.12*Te+.17*ge,k=.11*Te,P-=.13*Te,B=-.24*ge),ye&&(L=o*(.42+.32*t),V=.17+.29*t+.038*it(i*4),B=o*.16,q=-o*(.09+.15*t),k=.044*t,O=-o*.075*t),n.mini&&(n.mini.visible=y||J||te,n.mini.position.set(te?.088*ge:0,.844+M*.486-(1-fe)*.482+.12*Te,.662),n.mini.rotation.set(-.085*(1-M),-.16,.16*ge-.134*Te),n.mini.scale.setScalar(.229)),(x||m||p)&&(q=o*((x?.34:m?-.31:.28)+.068*c),V=p?.25+.051*c:-.06-.045*c,L=o*(m?.43:p?.58:.38),B=o*(p?.25:.29),O=o*(m?-.114:.058)+.025*c,m&&(P+=.06+.03*c)),g&&(P-=.088*g,V+=.33*g,k=.034*g,q=o*(.05*g-.03),O=.024*it(t*Wt*3)),_&&(O=.132*c,q=.14*c,P=.067*Oa(c),L+=o*.23*pn(a)),v&&(V=-.147*t,q=-.22*o*(1-t),P=.042*t),e==="gaze"&&(V=-.33+.073*c,B=o*.47,q=-.12*o),e==="secret"){let X=G((t-.31)/.64);V-=.54*X,B*=1-X,q=-.083*o}if(f){let X=o<0?it(Wt*G((t-.29)/.18))+.58*it(Wt*G((t-.494)/.13)):0;L=st(L,o===1?.92:.014,f),B=st(B,o===1?.41:.11,f),V=st(V,o===1?-.23+.079*it(a*3):-.065+.212*X,f),q=st(q,o===1?-.125:.238+.045*c,f),P+=d*(.157+.028*c),O=-o*(.073+.034*X)*f}u&&(L=st(L,o*1.07,u),B=st(B,-o*.66,u),V=st(V,.036+.033*l,u),q=st(q,-o*.13,u),O=o*.063*u+.025*it(i*2.17),P+=.035*u),n.root.rotation.set(k,L,O,"ZXY"),n.model.position.y=-1+P,r.Head.rotation.set(V,B,q,"YXZ");let ce=rt&&o>0&&Se>.4||Ae>.62||ee>.34||he>.6||ue>.74,xe=w||ce||e==="blink"&&t>.49||s.blink>.86,Pe=ft||we||Ee?0:s.focus??0;r.Head.rotation.y+=Pe*.298*s.hx,r.Head.rotation.x+=Pe*.224*s.hy;for(let X of[-1,1]){let W=X<0?r.EyeL:r.EyeR,le=Pe*(.037*s.x-X*.003);W.position.set(X*.279+le,.422-.028*Pe*s.y,.482-.38*X*le),W.scale.y=cn(.08,1-(s.blink||0)),W.visible=!xe;let F=X<0?r.EarL:r.EarR;F&&(F.rotation.z=X*(.045*l+(.17*Ie-.23*h)-.23*(X<0?s.left:s.right)))}if(r.Ribbon&&(r.Ribbon.rotation.z=(o>0?Ne*.32-Se*.33+.18*Se*it(a*3):0)+Ie*(o*.26*it(a*3-.9)+.154)+.033*l+(ke?.073*it(a-.43):0),r.Ribbon.rotation.x=Ie*.24),r.Flush){let X=cn(ue,p?.68:0,s.heat||0);r.Flush.scale.setScalar(1),r.Flush.position.z=.352+.055*X,r.Flush.visible=X>.09}r.Smile&&(r.Smile.visible=h<.36,r.Smile.scale.y=d?1+.32*c:.98+.41*ee,r.Pout.visible=h>=.36,r.Pout.scale.setScalar(1),r.Lids.visible=xe,r.Lids.scale.setScalar(1),r.BrowL.rotation.z=.52*h-.17*et+.25*me,r.BrowR.rotation.z=-.52*h+.12*U-.25*me);for(let X of[-1,1]){let W=r[X===1?"ArmR":"ArmL"],le=r[X===1?"LegR":"LegL"],F=X===o;W.scale.setScalar(1),W.position.x=X*.356,W.position.z=0,W.position.y=.906+.19*g+.085*M;let oe=X*(o===1?.621:.58)*c;if(le.rotation.set(ke?oe:I*(.32+X*.33)-.42*S,.04*X,ke?0:X*(.02+.22*I)),le.position.y=.464-.036*h,ke){let ae=pn(oe),Me=it(oe),re=.285*ae+.111*Me+Math.hypot(.179*ae,.234*Me),se=cn(0,-X*pn(a));le.position.y=re-P-.232*X*it(O)+.109*se*se}if(W.rotation.set(ke?-.12-X*.64*it(a-.18):-.195+.051*l,0,X*(.13+.058*l)),He&&(F?(W.position.y+=.156*z,qe(W,X,X*(.48+.269*z-.259*T),.68+.714*z+.203*T,.25+.047*z+.319*T)):(qe(W,X,X*(.42+.251*z-.292*T),.69+.097*z+.257*T,.244+.297*T),le.rotation.x+=.65*z,le.position.y+=.048*z)),we&&qe(W,X,X*.318,.777+.064*pn(a*2-.1)-.056*X,.498),ft&&(F?qe(W,X,.49-.035*t,.597+.713*t,.255+.092*t):qe(W,X,-.49-.206*t,.588+.269*t,.164),F||(le.rotation.x=.72*t,le.position.y+=.07*t)),e==="offer"&&(F?qe(W,X,X*(.39+.213*t),.728+.217*t,.391):qe(W,X,X*(.25-.156*t),.706+.146*t,.508)),Ee&&qe(W,X,X*(.32-.14*t),.824+(.226-.129*X)*t,.485+.074*t),ie&&F&&qe(W,X,X*.765,.81-P+.026*pn(2*a),.235),pe&&(le.position.y+=o>0?.083*Ce:.125*me,F?qe(W,X,X*(.489+.221*Ce),.633+(.26-.19*me)*Ce-P,.268):o<0?(qe(W,X,.573+.14*me,.617+.582*me,.245),le.rotation.x=.81*me,le.position.y+=.086*me):W.rotation.z-=.77*Ce),Ge&&(le.rotation.x=-1.29*Ge,le.rotation.y=X*.354*Ge,le.position.y-=.043*Ge,qe(W,X,X*(.542+.086*he),.612+.811*he,.302-.135*he),ee&&F&&qe(W,X,X*(.542-.413*ee),.612+.481*ee,.302+.261*ee),Ae&&F&&qe(W,X,X*.568,.625+Ae*.166,.443)),e==="rosy"&&qe(W,X,X*(.489-.193*ue),.632+.507*ue,.23+.235*ue),e==="tidy"&&F&&(o>0?(W.position.y+=.256*Ie,W.position.z+=.298*Ie,qe(W,X,.496-.041*Ie,.607+(.83+.037*it(a*3))*Ie,.168+.139*Ie)):qe(W,X,-.504+.38*Ie,.632+.328*Ie,.17+.334*Ie)),rt&&F&&(o<0?(W.position.y+=.086*Se,W.position.z+=.392*Se,qe(W,X,-.535-.184*Se,.653+.664*Se,.225+.122*Se)):qe(W,X,.524-.29*Ne,.631+.416*Ne,.175+.29*Ne)),et&&F&&qe(W,X,X*(.497+.153*et),.621+.727*et,.201+.1*et),U&&qe(W,X,X*(.498+.115*U),.628+U*(F?.443:.161),.217+.164*U),A&&(W.rotation.x-=.066*c),h&&W.rotation.set(.09*h,0,-X*.32*h),e==="wave"&&F&&W.rotation.set(-.45,0,X*(2.02+.46*c)),e==="jump"&&qe(W,X,X*(.685+.041*I),.78+.454*I,.24+.069*I),e==="dive"&&W.rotation.set(-.76,0,X*(1.25+t)),e==="clap"&&qe(W,X,X*st(.5,.125,D),.841+.062*D,.44),e==="listen"&&F&&qe(W,X,X*.619,1.21,.15),J&&qe(W,X,X*.322,.523+.305*fe-.082*Te,.484),te&&(F?qe(W,X,-.31-.49*ge,.83+.36*ge+.12*ge*it(a*2),.55-.34*ge):qe(W,X,.359+.083*ge,.83,.596)),ye&&(F?qe(W,X,X*(.44+.17*t),.779+.108*t,.401):K?qe(W,X,.16,.753,.499):W.rotation.z=X*(.26+t*.34)),y&&qe(W,X,X*.366,.83+.382*M,.582),g&&(qe(W,X,X*(.51+.042*g),.64+.91*g,.19+.03*g),W.scale.multiplyScalar(1+.096*g)),x&&qe(W,X,X*.348,1.17+.045*c,.415),m&&(F?qe(W,X,X*.68,1.32+.048*c,.224):(qe(W,X,X*.698,.928+.042*c,.216),le.rotation.x=.874+.141*c,le.position.y+=.081)),p&&qe(W,X,X*.206,1.104+.042*c,.463),_&&(qe(W,X,X*.65,.826+X*.252*c,.206),le.position.y+=.069*cn(0,X*c)),v&&F&&qe(W,X,X*(.144+.437*t),1.126+.161*t,.457-.118*t),e==="gaze"&&F&&qe(W,X,X*.689,1.286+.067*c,.187),b&&qe(W,X,X*.338,.707,.47),f&&o===1&&!F&&qe(W,X,-.31,1.13,.522),f&&o===-1&&F&&qe(W,X,-.57,1.18,.234),u){let ae=!F;qe(W,X,X*(ae?.39:.44),st(.58,ae?.724:.878,u),st(.2,ae?.61:.52,u))}}n.hat&&(n.hat.visible=n.kitchen,n.hat.scale.setScalar(G(n.hatAge/.59)),n.hat.position.y=.932+.78*(1-G(n.hatAge/.59)),n.icing&&(n.icing.visible=n.fed)),n.dish&&(n.dish.visible=b,n.dish.position.set(0,.744,.696),n.dish.rotation.x=.197),e==="taste"&&Tg(n,t*zi,i)}function _0(n,e,t){let i=e.cast?.[n.name]||{action:"idle",u:0};if(n.kitchen=e.chapter==="cake",n.hatAge=e.age,n.fed=n.name==="mochi"?e.friends?.mochiCream:e.friends?.cream,n.icing){let r=i.action==="taste"?hs(i.u*zi,n.name==="mochi").cream:1;n.icing.scale.setScalar(cn(.001,r))}n.inverse??=new Nt;let s=n.inverse.copy(n.root.quaternion);if(n.lastAct!==i.action){if(n.transition=null,n.lastAct&&!e.reduced&&i.action!=="dive"){let r=["Head","ArmL","ArmR","LegL","LegR"].map(o=>{let a=n.node[o];return{joint:a,q:a.quaternion.clone(),y:a.position.y,z:a.position.z,size:a.scale.x}});n.transition={parts:r,start:t,lift:n.model.position.y,duration:i.action==="ears"?.065:["shoot","walk","together"].includes(i.action)?.14:["sit","nestle","yawn","stretch"].includes(n.lastAct)?.43:.26}}n.lastAct=i.action}if(OM(n,i.action,i.u,t,i.look),n.transition){let{parts:r,start:o,duration:a}=n.transition,c=G((t-o)/a);if(n.model.position.y=st(n.transition.lift,n.model.position.y,c),c>=1)n.transition=null;else for(let{joint:l,q:h,y:u,z:f,size:d}of r)l.quaternion.slerp(h,1-c),l.position.y=st(u,l.position.y,c),l.position.z=st(f,l.position.z,c),l.scale.setScalar(st(d,l.scale.x,c))}if(i.face&&i.action==="walk"&&(n.root.rotation.y*=i.face),!e.reduced&&n.tick!=null){let r=Math.exp(-14*cn(0,t-n.tick));n.root.quaternion.slerp(s,r)}if(n.tick=t,i.depth&&(n.root.position.z=i.depth*n.width),i.contact){let r=n.name==="mochi"?1:-1,{dx:o,dy:a,amount:c}=i.contact,l=r===1?n.node.ArmR:n.node.ArmL,h=n.holdQ??=new Nt;h.copy(l.quaternion);let u=l.scale.x,f=n.holdV??=new H;f.set(o,a,.282-(i.depth||0)*2.42).applyQuaternion(n.inverse.copy(n.root.quaternion).invert()),qe(l,r,f.x,f.y-n.model.position.y,f.z),l.quaternion.slerp(h,1-c),l.scale.setScalar(st(u,l.scale.x,c))}n.dish&&i.action!=="taste"&&n.dish.scale.setScalar(i.tray??1)}var BM={portrait:["clap","kiss","star","sway","wave","cheeks"],balloons:["gaze","listen","sway","cheeks"],cake:["gaze","clap","listen","cheeks"],lit:["listen","shy","gaze"],happy:["wave","star","kiss","clap"]};function kM(n,e,t,i){if(n.routine!==e||!n.bag.length){n.routine=e;let o=n.side===1?["tidy","watch","rosy"]:["proud","listen","tidy"];n.bag=[...new Set([...BM[e],...o])]}let s=n.bag.filter(o=>o!==n.gesture&&o!==i);s.length||(s=n.bag.filter(o=>o!==n.gesture)),s.length||(s=n.bag);let r=s[Math.floor(Math.random()*s.length)];n.bag.splice(n.bag.indexOf(r),1),n.gesture=r,n.since=t,n.span=e==="happy"?1.38:2.15+Math.random()*1.45}function zM(n,e){let t=e-n.since;return["watch","rosy","tidy","proud"].includes(n.gesture)?Mo(t/n.span):n.gesture==="kiss"?G(t/.96):n.gesture==="shy"?G(t/.76):t*(n.gesture==="clap"?2.16:n.gesture==="wave"?1.35:.61)%1}function v0(n,e,t){let i=e.map((d,g)=>({el:d,side:g?-1:1,name:d.dataset.art,travel:g*.39})),s=n.cast={},r=n.friends??=uh(),o="",a=0,c=0,l={},h=0;for(let[d,g]of Object.entries(jh))l[d]=h,h+=g;let u=Math.ceil(h/Qh),f=d=>{let g=d.getBoundingClientRect();return[g.left+g.width/2,g.top+g.height/2]};return d=>{let g=innerWidth,x=innerHeight,m=g<650||g/x<.93,p=n.elapsed,y=n.chapter,v=n.crossing,_=v?.weight||0,M=o!==y;if(M){o=y,a=p;for(let _e of i)_e.from=_>.95?null:_e.end||null}let w=n.reduced?99:p-a;n.sceneAge=w;let A=$g(n,M),R=A>=0&&A<=1,b=p-r.lastInput,S=(p-(r.helpAt??-100))/2.87,I=S>=0&&S<1,D=G(S/.24)*(1-G((S-.82)/.18)),L=v&&v.index>=2,k=y==="lock",O=y==="wish",P=y==="finale",V=y==="cake",B=O||P,q=B?f(O?t.secret:t.embrace):k?f(t.lock):null,ie=["portrait","snapshot","balloons"].includes(y)?t.booth?.getBoundingClientRect():null,pe=y==="balloons"&&n.sky&&t.wishStage?.getBoundingClientRect(),me=y==="portrait"&&t.garden?.getBoundingClientRect(),Ce=me&&(n.reduced||w>3.06&&w<10.65)&&_<.23,Xe=G((w-3.08)/2.96),Ge=n.reduced?.74:G((w-6.07)/1.72),Q=it(Wt*Xe)*it(Xe*Wt*7),ee=ie&&t.photoStage?.getBoundingClientRect(),he=y==="snapshot"&&ie?t0(ie,g,x):null;ee?.height&&he&&(he.size=Mt(g*.305,ee.height*.91,166),he.y=ee.top+ee.height/2);let Ae=he&&w>1.2&&_<.03&&Oa(n.walk)<.09;c=n.reduced?+!!Ae:Mo(c+d*(Ae?2.45:-4.6));let ue=n.camera||{step:"idle",shot:0},Ie=he&&(ue.step==="focus"||ue.step==="printing"||ue.step==="ready"&&ue.t<ir),et=O&&t.secret?.id==="secret"?t.secret.getBoundingClientRect():null,U=V?f(t.cake):null,rt=V&&n.phase==="served"&&n.shareTime!=null,Ne=rt?hs(n.shareTime,!0).gather:0,Se=n.farewell??0,we=P?G((w-1.12)/1.27):G((w-.15)/1.26),ft=P?1.82:O?1.37:1.04,Ee=G(w/(O&&(!r.stumbles||R)?.91:ft)),ke=w<ft&&(!P||w>.29);for(let _e of i){let{el:He,side:C,name:T}=_e,z=pe?Mt(g*.247,pe.height*.94,156):me?Mt(g*.294,me.height*1.08,168):he?he.size:B?Mt(g*.34,x*(O?.18:.165),185):m?Mt(g*(k?.286:V?.303:.266),x*(k?.16:.154)):Mt(g*.195,x*(V?.255:.236),262);et?.width&&(z=et.width*.374);let J=z,te,K;M&&(_e.routine=null,_e.movingUntil=0);let Te=m?z*.471:Mo((g-620)/1100)*g*.14+z*.63,fe=x-z*(m?.563:.659)-(m?4:10);te=C===1?Te:g-Te,K=fe;let ge=te,ye=K;if(!m&&!B?(y==="portrait"&&(ge+=C*g*.036,ye-=x*.107),y==="balloons"&&(ge-=C*g*.032,ye-=x*.04)):B||(y==="portrait"&&(ge+=C*g*.027,ye-=x*.01),y==="balloons"&&(ye-=x*.043)),k){let Oe=t.lock.offsetWidth,vt=Mt(g*.5-z*.48,Oe*.43+z*.61);ge=g*.5-C*vt,ye=q[1]+Oe*.29}let ce=he&&zg(ue,C,n.reduced);if(he&&(ge=ie.left+ie.width*.5-C*(ee?.height?ce.distance*z:he.offset),ye=he.y),V){let Oe=m?g*.37:Mt(g*.369,t.cake.offsetWidth*.537+z*.48);ge=g*.5-C*Oe,ye=m?Mt(fe-4,U[1]+t.cake.offsetWidth*.45):Mt(fe-9,U[1]+x*.122),rt&&(z=st(z,Mt(t.cake.offsetWidth*.344,g*.336),Ne),ge=st(ge,U[0]-C*.293*z,Ne),ye=st(ye,U[1]+t.cake.offsetWidth*.315,Ne))}if(B){let Oe=st(st(.47,.209,we),.266,G((b-10.9)/1.45)),vt=st(.816,.268,we)+.037*Se;P?vt=st(Oe,.315,D):(R||!r.stumbles&&!Se&&!n.reduced)&&(vt=.305),ge=q[0]-C*z*vt,ye=et?.width?et.top+et.width*.198:q[1]+(O?.148:0)*z}if(me){let Oe=C<0?Xe:G((w-4.52)/1.67),vt=Mt(g*.5-z*.46,z*(C<0?1.51:.82)),Jt=st(vt,z*.417,Oe)+z*.18*G((w-10.65)/1.1);ge=g*.5-C*Jt,ye=me.top+me.height*.49+(C<0?z*.048*Q:0)}let xe=y==="balloons"&&x0(n.sky,C);if(pe){let Oe=pe,vt=Mt(g*.5-z*.53,z*1.65);if(ge=g*.5-C*vt,ye=Oe.top+Oe.height*.52,xe?.follow){let Jt=t.wishStage.querySelector("button:not([hidden])"),sc=vt-z*.5-(Jt?.offsetWidth||150)*.5-5;ge-=Mt(z*.46,cn(0,sc))*xe.follow,ye-=z*.08*xe.follow}}k&&M&&(_e.from={x:C===1?-z*.13:g+z*.13,y:ye+z*.085,width:z}),P&&M&&!v&&(_e.from={x:q[0]-C*z*.84,y:q[1],width:z*.95}),_e.from||(_e.from={x:ge,y:ye,width:z});let Pe=Ee;P&&(Pe=G((w-.32)/1.43)),y==="portrait"&&n.unlockFlight&&(Pe=G(w/.849),_e.from={x:g*.5-C*z*.21,y:x*.28,width:z*.02}),te=st(_e.from.x,ge,Pe),K=st(_e.from.y,ye,Pe)-it(Wt*Pe)*z*(k?.045:B?.098:m?.56:.41),J=st(_e.from.width,z,Pe);let X=n.reduced?0:p,W="idle",le=X*.32%1,F=0,oe=p-(n.sadAt??-99),ae=n.opening,Me=p<n.cheer;if(v){let Oe=Mt(g*.254,x*.158,170),vt=Mt(g*.365,Oe*.93+v.size*.42),Jt=g*.5-C*(L?Oe*.308:vt);te=st(te,Jt,_),K=st(K,v.y+Oe*(.07+.106*it(Wt*v.progress*2)),_),J=st(J,Oe,_)}let re=!n.reduced&&!k&&(Oa(n.walk)>.085||ke&&_e.end&&_<.28);re&&(_e.movingUntil=p+.17);let se=!n.reduced&&p<(_e.movingUntil||0);if(k&&n.lockCue){let Oe=n.lockCue,vt=Gg(Oe,C,g,q,t.lock.offsetWidth,z,ae);te=vt.x,K=vt.y,J=vt.width,ae>0?ae>=2.55?(W="dive",le=G((ae-2.55)/.86)):ae>=1.86?(W="jump",le=Mo((ae-1.86)/.69)):C<0?(W="turn",le=Oe.reach*(1-.23*Oe.turn)):(W="listen",le=ae*.51):oe<2.05?(W="sad",le=G(oe/.29)*(1-G((oe-1.56)/.49))):Oe.walk<1?(W=C>0?"walk":"haul",le=Oe.walk*(C>0?2.32:1.75)%1):C>0&&Oe.peek>0?(W="peek",le=Oe.peek):C<0&&(W="turn",le=n.reduced?.15:.13+.105*it(X*1.89))}else if(_>.23&&!Se)if(re||se)W=L&&_>.86?"together":"walk";else{let Oe=(p+(C<0?2.1:0))%4.2;W=Oe<1.22?"wave":"listen",le=Oe<1.22?Oe/1.22*2%1:X*.62%1}else if(R)W="rescue",le=A;else if(O&&w>1.21)W=Se?"secret":"whisper",le=Se||X*.236%1,Se>.65&&(K-=it((Se-.65)/.35*Wt)*z*.07);else if(I)W="help",le=S;else if(P&&w>1.77)W="hug",le=G((w-1.77)/.866);else if(rt)W="taste",le=Mo(n.shareTime/zi),F=hs(n.shareTime,C>0).plate;else if(V&&["ready","dragging","cutting","served"].includes(n.phase))F=n.reduced?1:G((p-(n.trayAt??0))/.45),W="carry",le=X*.41%1;else if(xe)W=xe.action,le=xe.u;else if(y==="balloons"&&!n.sky&&p-n.popTime<1.01){let Oe=p-n.popTime-(C===1?0:.052);W="ears",le=G(Oe/.136)*(1-G((Oe-(C===1?.54:.45))/.408))}else if(he&&(Ie||ue.prep>.38&&ue.prep<ds||!re&&!se))W=ce.action,le=ce.u,C<0&&He.style.setProperty("--snap",String(ue.flash||0));else if(Ce&&C<0&&w<6.04)W="haul",le=Xe*3.5%1;else if(Ce&&C>0&&w<6.22)W="watch",le=G((w-3.12)/1.3)*(.87+.13*pn(X*4));else if(Ce&&C<0&&w>=8.16&&!n.reduced)W="rosy",le=G((w-8.16)/.73)*(1-G((w-10.13)/.52));else if(Ce)W="offer",le=C<0?G((w-6.04)/.86)*(1-G((w-7.6)/.56)):G((w-6.22)/1.11)*(1-.71*G((w-7.67)/.86));else if(re||se||k&&ke&&_e.end)W="walk";else if(y==="portrait"&&w<3.06&&!Me)W="clap",le=(X*2.19+(C<0?.16:0))%1;else if(!B&&(Me||V||y==="balloons"||y==="portrait")){let Oe=Me?"happy":V&&n.phase==="lit"?"lit":y;(_e.routine!==Oe||!n.reduced&&p>=_e.since+_e.span)&&kM(_e,Oe,p,i[C===1?1:0].gesture),W=_e.gesture,le=zM(_e,p)}if(!xe&&!Ce&&!n.reduced&&!ae&&oe>=2.05&&!Se&&!Ie&&!R&&!(V&&n.phase!=="lit")&&!(he&&ue.step==="printing")&&W!=="ears"&&W!=="walk"&&W!=="together"&&W!=="dive"&&(!k||n.lockCue?.ready===1)){let Oe=C===1?0:1,vt=!B&&!he&&!v&&!(k&&C<0)?jg(n,Oe):null,Jt=!O&&!Me&&!(k&&C<0)?Qg(b,Oe,P&&!v):null;(vt||Jt)&&({action:W,u:le}=vt||Jt)}if(!k&&W==="walk"&&!he&&(te+=C*it(Wt*Pe)*z*(1-_)*(B?.048:.165)),!B&&!k&&!n.reduced&&!he&&(K+=z*.19*n.walk*(1-_)),!k&&!n.unlockFlight&&!n.reduced&&_e.end&&!Se){let Oe=Math.hypot(te-_e.end.x,K-_e.end.y),vt=ie&&ie.top<x&&ie.top+ie.width*1.2>0,Jt=Mt(1-Math.exp(-16*d),x*(vt?.87:1.21)*d/cn(1,Oe));te=st(_e.end.x,te,Jt),K=st(_e.end.y,K,Jt),J=st(_e.end.width,J,Jt)}if(!k&&!n.unlockFlight&&(K=cn(.5*J+5,Mt(x-.49*J-4,K)),te=cn(.408*J,Mt(g-.408*J,te))),ie){if(he&&c>0){let vt=cn(-x*d,Mt(x*d,he.y-K));K=cn(J*.5+5,Mt(x-J*.5-5,K+vt*G(c)))}let Oe=n0(ie,g,x,C,te,K,J,G(c),ee);te=Oe.x,K=Oe.y,J=Oe.width}if((W==="walk"||W==="together")&&!k&&!(he&&Ie&&_<.23)){let Oe=_e.end?Math.hypot(te-_e.end.x,K-_e.end.y):0;re?_e.travel+=Mt(d*(C===1?2.06:1.98),d*.34+Oe/cn(J,1)*1.32):_e.travel+=((Math.ceil(_e.travel*2-.5)+.5)/2-_e.travel)*Mt(1,d*21),le=_e.travel%1}n.reduced&&W!=="taste"&&(le=["hug","sad","shoot","ears"].includes(W)?1:.5),W!=="walk"||B||k||_>.2?_e.face=1:_e.end&&Oa(te-_e.end.x)>.36&&(_e.face=(te-_e.end.x)*C<0?-1:1);let We=_e.face||1;_e.end={x:te,y:K,width:J},s[T]={action:W,u:le,face:We,tray:F,x:te,y:K,width:J,depth:B?(C===1?.03:-.03)*(1-D):k?1.12-(C<0?.6*(n.lockCue?.reach||0):0):0};let lt=e0(n,_e,s[T],d);s[T].look=lt;let at=lt.blink>.38&&W==="idle",Sn=at?"blink":W,mn=Sn==="taste",xr=W==="whisper"||W==="secret",ii=xr?W==="secret"?13+Math.round(6*le):Math.round(12*le):mn?Math.round(le*(Sf-1)):l[Sn]+Math.round((at?lt.blink:le)*(jh[Sn]-1)),yr=(C>0?r.mochiCream:r.cream)?"yes":"no";if(He.dataset.cream!==yr&&(He.dataset.cream=yr),!He.classList?.contains("live")){let Oe=W==="idle"||W==="sit"?lt.hx*lt.focus*-4:0;He.style.setProperty("--tiltHead",Oe+"deg")}let _r=xr?5:mn?8:Qh,No=xr?4:mn?Sf/8:u;He.style.setProperty("--poseX",ii%_r/(_r-1)*100+"%"),He.style.setProperty("--poseY",Math.floor(ii/_r)/(No-1)*100+"%"),He.style.setProperty("--rows",No),He.style.setProperty("--face",String(We)),He.style.setProperty("--tray",String(F)),He.style.width=J+"px",He.style.transform="translate3d("+(te-J/2)+"px,"+(K-J/2)+"px,0)",He.dataset.act!==W&&(He.dataset.act=W)}if(t.print){let _e=he&&_<.05&&ue.step==="printing"&&ue.t>1.48&&ue.t<4.1&&!ue.failed;if(t.print.hidden=!_e,_e){let He=Hg(ue,s.mochi,s.cocoa);t.print.style.width=He.width+"px",t.print.style.transform="translate3d("+He.x+"px,"+He.y+"px,0) translate(-50%,-50%) rotate("+He.angle+"rad)"}}n.gift=null,Ce&&(n.gift=HM(s,w,Ge,Q,_,n.reduced)),VM(s,A);for(let _e of i){let He=_e.side===1?g*.5-_e.end.x:_e.end.x-g*.5;_e.el.style.setProperty("--overlap",100*Mo(.5-He/cn(1,_e.end.width))+"%")}t.pair.dataset.mood=_>.23?"":O&&!R&&w>1.22&&!Se?"whisper":P&&w>2.23?"hug":"",y==="portrait"&&w>1&&(n.unlockFlight=!1),y!=="portrait"&&!k&&(n.unlockFlight=!1)}}function HM(n,e,t,i,s,r){let{cocoa:o,mochi:a}=n,c=o.width,l=it(t*Wt),h=r?1:G((e-3.06)/.53)*(1-G((e-9.88)/.77))*(1-G(s/.23));return{size:c*.525*h,x:st(o.x-c*.264,a.x+c*.264,t),y:st(o.y,a.y,t)+c*(.165-.079*l-.02*i),angle:-.49+.97*t+.153*i}}function VM(n,e){let t=n.mochi.action==="rescue",i=n.mochi,s=n.cocoa;if(i.action===s.action&&["together","rescue"].includes(i.action)){let r=i.action==="together"?1:G((e-.14)/.2)*(1-G((e-.74)/.21)),o=(i.x+s.x)/2,a=(i.y+s.y)/2+i.width*(.072+(t?.069*it(Wt*e):.017*pn(i.u*4*Wt)));for(let c of[i,s]){let l=(o-c.x)*2.42/c.width,h=(c.y-a)*2.42/c.width;c.contact={dx:l,dy:h,amount:r*G((.95-Oa(l))/.14)}}}}var{sin:or,cos:GM,min:ar,max:WM,abs:TE,PI:Wf}=Math;function XM(n,e,t,i,s){let r=1-n/i,o=G((r-.115)/.245)*G((.885-r)/.245);return o?{index:s,y:n,weight:o,progress:r,size:ar(198,t*.419,i*.205,WM(69,e*.988))}:null}function qM(n,e,t,i,s){let{progress:r,size:o,index:a}=e,c=G((r-.135)/.322),l=G((r-.546)/.331),h=[329,2,22,300,340][a],u=n.canvas.width/i;if(n.setTransform(u,0,0,u,0,0),n.clearRect(0,0,i,s),n.translate(i/2,s/2),a>=2){n.translate((a===3?-1:1)*i*.318,0);let g=ar(.81,i*.278/o);n.scale(g,g)}n.save(),n.globalAlpha=e.weight*(1-.95*l);let f=ar(i*.435,o*2.06);for(let g of[-1,1]){n.save(),n.scale(g,1);let x=m=>o*(.062+.113*or(6*m+t*.57)*or(Wf*m));n.lineWidth=1.5,n.strokeStyle="#b87641ba",n.beginPath();for(let m=0;m<=44;m++){let p=m/44*c;n.lineTo(f*p,x(p))}n.stroke();for(let m=0;m<7;m++){let p=.24+m*.107,y=G((c-p)*5.9);if(!y)continue;let v=ar(o*.21,f*.16)*y;n.save(),n.translate(f*p,x(p)),n.rotate((m%2?1:-1)*(.69+.19*or(t*1.2+m*1.7)));let _=n.createLinearGradient(0,0,v,.21*v);_.addColorStop(0,"#a66c37"),_.addColorStop(.52,"#f8c677"),_.addColorStop(1,"#fff8ce"),n.fillStyle=_,n.beginPath(),n.moveTo(0,0),n.quadraticCurveTo(.42*v,-.42*v,v,0),n.quadraticCurveTo(.47*v,.38*v,0,0),n.fill(),n.restore()}n.restore()}n.restore(),n.save(),n.globalAlpha=e.weight;let d=o/400*(1+.027*or(t*1.92));n.scale(d,d),sr(n,c,t,!1,{scatter:l,hue:h}),n.restore();for(let g=0;g<16;g++){let x=(g*.618+t*.14)%1,m=g*2.4+or(t*.75+g)*.18;n.globalAlpha=e.weight*.78*or(x*Wf),n.fillStyle="#fffee2",n.beginPath(),n.arc(GM(m)*(.36+x*.83)*o,or(m)*.27*o-x*o*.23,1.15+g%3*.48,0,Wf*2),n.fill()}n.globalAlpha=1}function b0(n,e,t){let i=e.getContext("2d"),s=-1;function r(){let a=innerHeight,c=innerWidth;if(n.crossing=null,!(n.chapter==="lock"||n.reduced))for(let l=1;l<t.length;l++){let h=t[l],u=t[l-1],f=h.getBoundingClientRect().top;if(f<a*.055||f>a*.945)continue;let g=(u.querySelector(".next:not([hidden])")||u.querySelector(".actions")||u.lastElementChild).getBoundingClientRect().bottom,x=h.firstElementChild.getBoundingClientRect().top,m=x-g;if(m>32&&(n.crossing=XM((x+g)/2,m,c,a,l-1)),n.crossing)break}}function o(a){let c=n.crossing;if(!i||!c){e.hidden=!0;return}let l=ar(innerWidth,900),h=ar(innerHeight*.42,430),u=ar(1.65,window.devicePixelRatio||1),f=Math.round(l*u),d=Math.round(h*u);(e.width!==f||e.height!==d)&&(e.width=f,e.height=d,e.style.width=l+"px",e.style.height=h+"px"),e.style.transform="translate3d(-50%,"+(c.y-h/2)+"px,0)",!(!a&&!e.hidden&&n.elapsed-s<.046)&&(e.hidden=!1,s=n.elapsed,qM(i,c,n.elapsed,l,h))}return{measure:r,draw:o}}var YM=[[14,78,1,46,78,5,80,24,82,34,34,124,25,117,13,107,84,122,100,82,108,61,73,60,58,69,95,64,144,13,85,17,57,19,35,47,48,48],[84,108,110,97,174,5,154,12,142,15,114,88,101,114,111,96,131,67,141,72,152,78,109,140,156,99],[189,80,187,53,139,90,154,110,164,123,189,76,192,71,184,86,162,137,203,99,213,88,231,60,220,66,209,73,216,83,235,73,231,86,205,137,247,99],[281,80,279,53,231,90,246,110,256,123,280,76,284,71,272,96,248,173,225,154,211,142,269,118,296,97],[330,79,328,52,280,90,295,110,305,123,329,76,333,71,325,86,303,137,344,99,354,90,361,72,359,72,352,83,340,124,362,111,380,101,397,61,385,69,374,77,386,95,406,78],[410,72,389,112,384,138,456,85],[419,52,419,52,416,57,416,57],[288,133,338,112,455,140,470,93]];function M0(n){let e=n?.getContext("2d");if(!e)return()=>{};let t=[],i=0;for(let[a,c]of YM.entries()){let[l,h]=c,u=.35,f=i,d=[];for(let g=2;g<c.length;g+=6){let x=l,m=h,[p,y,v,_,M,w]=c.slice(g,g+6);for(let A=1;A<=92;A++){let R=A/92,b=1-R,S=(P,V,B,q)=>b*b*b*P+3*b*b*R*V+3*b*R*R*B+R*R*R*q,I=S(x,p,v,M),D=S(m,y,_,w),L=Math.hypot(I-l,D-h)||1e-5,k=Math.max(0,(D-h)/L*.9-(I-l)/L*.28),O=a===6?8:a===7?1.8:1.88+k*(a===0?8.4:6.5);u+=(O-u)*.24,i+=L*(.93+.45*k+.17*Math.sin(i*.033)),d.push({a:l,b:h,x:I,y:D,at:i,width:u}),l=I,h=D}}for(let g of d)a!==6&&(g.width*=Math.min(1,.14+(i-g.at)/13,.18+(g.at-f)/12));t.push(d),i+=a===5?135:46}n.parentElement.classList.add("inked");let s=n.width/480;e.setTransform(s,0,0,s,0,0);let r=e.createLinearGradient(0,0,32,162);r.addColorStop(0,"#64133b"),r.addColorStop(.53,"#98234b"),r.addColorStop(1,"#cb4563");let o=-1;return a=>{let c=Math.min(1,Math.max(0,a))*i;if(o!==c){o>c&&(e.clearRect(0,0,480,170),o=-1),e.strokeStyle=r,e.lineCap="round";for(let l of t)for(let h of l){if(h.at>c)break;h.at<=o||(e.lineWidth=h.width,e.beginPath(),e.moveTo(h.a,h.b),e.lineTo(h.x,h.y),e.stroke())}o=c}}}var{PI:mh,sin:ti,cos:So,min:Ba,max:ms}=Math;function ZM(n){let e=(i,s)=>{n.beginPath();for(let[r,o]of s)n.lineTo(r,o);n.closePath(),n.fillStyle=i,n.fill()},t=n.createLinearGradient(55,120,270,351);t.addColorStop(0,"#ffdda8"),t.addColorStop(.48,"#fff7ef"),t.addColorStop(.76,"#f3ac85"),t.addColorStop(1,"#bb6249"),e("#8d5350",[[13,142],[188,50],[335,144],[193,355],[160,369]]);for(let[i,s,r,o]of[[211,98,95,338],[91,134,83,8],[260,174,99,318],[154,186,104,339],[302,95,49,12],[129,76,58,310],[48,188,45,322],[214,210,58,9]])n.save(),n.translate(i,s),n.scale(r/172,r/172),sr(n,1,i,!1,{hue:o}),n.restore();e(t,[[9,164],[218,271],[198,379],[143,373]]),e(t,[[342,169],[204,370],[132,391],[153,266]]),e("#e3994e",[[333,176],[151,268],[151,274]]);for(let i of[1,-1])n.save(),n.translate(179,293),n.scale(i,1),e("#b1234a",[[0,0],[76,53],[50,55],[46,72]]),n.fillStyle="#d63855",n.beginPath(),n.moveTo(0,0),n.bezierCurveTo(131,-97,119,65,0,0),n.fill(),n.fillStyle="#901c39",n.beginPath(),n.ellipse(55,2,33,9,.094,0,mh*2),n.fill(),n.restore();n.fillStyle="#ffd676",n.beginPath(),n.arc(180,293,15,0,mh*2),n.fill()}function KM(n,e,t,i,s){let r=n?-1:1,o=t*(n?1.52:1.24)+n,a=s?0:1-G((e-.51-n*.59)/2.9),c=s?0:G((t-i)/3.18),l=ti(mh*c)**2,h=ms(a**.5,Math.sqrt(l)),u=r*(.51+.09*ti(o)+.62*h*So(o*3)),f=.27+.16*ti(o*2)+h*(.47+.44*ti(t*32+n))+.25*ms(0,ti(o*.9))**8,d=.068*So(o*2)+h*.16*So(t*32+n);return{x:(n?.02:.884)+r*(a*(.49+.24*ti(o*4))-.88*l),y:(n?.345:.155)+a*(.41+.28*So(o*3))+l*((n?-.25:.14)+.41*ti(c*mh*2)),bank:u,flap:f,lag:d,lift:h}}function JM(n,e){let t=n.getContext("2d");if(!t||e.reduced)return()=>{};let i=Array.from({length:e.limited?13:24},(r,o)=>({i:o,x:0,y:0,vx:0,vy:0})),s=t.createLinearGradient(-1,0,1,1);return s.addColorStop(0,"#fffbdd"),s.addColorStop(.39,"#ffa9b3"),s.addColorStop(1,"#e63879"),(r,o,a)=>{let c=n.getBoundingClientRect(),l=c.width,h=c.height,u=Ba(e.limited?1:1.5,window.devicePixelRatio||1,1350/ms(l,h));if(!(!l||!h)){(n.width!==Math.round(l*u)||n.height!==Math.round(h*u))&&(n.width=Math.round(l*u),n.height=Math.round(h*u)),t.setTransform(u,0,0,u,0,0),t.clearRect(0,0,l,h);for(let f of i){let{i:d}=f,g=(d*.618+r*(.031+.007*(d%4)))%1,x=l*(d%2?.93:.07)+Ba(l*.155,171)*ti(d*9+r*.51),m=g*(h+64)-32,p=x+f.x+c.left-a?.x,y=m+f.y+c.top-a?.y,v=a?28*G(1-Math.hypot(p,y)/123):0;f.vx=(f.vx+o*((p||0)*v-4*f.x))*Math.exp(-o*2.7),f.vy=(f.vy+o*((y||0)*v-4*f.y))*Math.exp(-o*2.7),f.x+=f.vx*o,f.y+=f.vy*o;let _=5+d%9;t.save(),t.translate(x+f.x,m+f.y),t.rotate(d+ti(r+d)+r*.67),t.scale(_,_*(.6+.36*ti(r*1.7+d))),t.globalAlpha=.44+.31*So(d),t.fillStyle=s,t.beginPath(),t.moveTo(0,1),t.bezierCurveTo(-2,-.53,-.64,-1.46,0,-.83),t.bezierCurveTo(.69,-1.48,1.57,-.5,0,1),t.fill(),t.restore()}}}}function S0(n,e,t){let i=e.querySelector(".garden-frame"),s=document.querySelector("#flowersForYou"),r=[...e.querySelectorAll(".visitor")],o=M0(e.querySelector("h2 canvas")),a=JM(e.querySelector("#drift"),n),c=t.map(_=>_.querySelector("canvas").getContext("2d")),l=[-10,-10],h=[],u=[],f=!1,d=!1,g=-10,x=0,m=0,p=_=>{n.reduced||n.elapsed-l[_]<3.18||(l[_]=n.elapsed)},y=_=>{n.reduced||(u[_]=n.elapsed,h[_]=n.blooms?.[_]?.open||0)};function v(_){if(n.chapter!=="portrait"){d=!1,s.hidden=!0;return}let M=n.sceneAge,w=n.reduced?0:n.elapsed;d||(d=!0,g=-10,h.length=u.length=0,l.fill(-10)),o(n.reduced?1:(M-.32)/4.38);let A=i.getBoundingClientRect(),R=n.attention&&w-n.attention.at<1.18?n.attention:null,b=R?(R.x-A.left)/ms(1,A.width)-.5:0,S=R?(R.y-A.top)/ms(1,A.height)-.5:0,I=1-Math.exp(-_*7);x+=(ms(-.65,Ba(.65,b))-x)*I,m+=(ms(-.65,Ba(.65,S))-m)*I,i.style.setProperty("--tiltX",-m*8+"deg"),i.style.setProperty("--tiltY",x*11+"deg"),i.style.setProperty("--gloss",23+x*49+ti(w*.82)*11+"%");let D=n.reduced?0:G((-e.getBoundingClientRect().top/innerHeight-.042)/.36),L=w-g>(n.limited?.064:.035)||w<g;n.blooms=c.map((O,P)=>{let V=w-u[P],B=n.reduced?1:u[P]!=null?h[P]*(1-G(V/.54))+G((V-.54)/1.94):G((M-.18-P*.41)/2.84),q=w+2*P;if(O&&L&&!t[P].classList.contains("live")){let ie=O.canvas.width/400;O.setTransform(ie,0,0,ie,0,0),O.clearRect(0,0,400,400),O.save(),O.translate(200,200),sr(O,B,q,P===1,{scatter:D,hue:[333,8,301][P]}),O.restore()}return{open:B,time:q,scatter:D,sun:x}}),L&&(a(w,Ba(.08,w-g),R),g=w),n.wings=r.map((O,P)=>{let V=KM(P,M,w,l[P],n.reduced);return O.style.transform="translate(-50%,-50%) translate("+A.width*V.x+"px,"+A.height*V.y+"px)",O.style.setProperty("--bank",V.bank+"rad"),O.style.setProperty("--fold",ms(.27,So(V.flap))),V});let k=n.gift;if(s.hidden=!k||k.size<1,!s.hidden){if(!f){let O=s.getContext("2d");O&&ZM(O),f=!0}s.style.width=k.size+"px",s.style.transform="translate3d("+k.x+"px,"+k.y+"px,0) translate(-50%,-73%) rotate("+k.angle+"rad)"}}return{frame:v,open:y,fly:p,flying:()=>l.some(_=>n.elapsed-_<3.18)}}function Xf(n,e,t){let i=n+.128*Math.sin(2*n),s=Math.sin(i),r=.402*e*Math.cos(i),o=Math.min(t*.246,e*.17)*s*(1+.105*s)-r*.104;return{x:r,y:o,z:s,depth:.365*e*s,scale:.822+.178*s,angle:.036*Math.cos(i),light:.856+.144*s}}function w0(n,e){let t=[];for(let i=0;i<=144;i++){let s=Xf(Math.PI*(.5+i/72),n,e);t.push((i?"L":"M")+(n*.5+s.x).toFixed(2)+" "+(e*.5+s.y).toFixed(2))}return t.join("")+"Z"}function T0(n,e,t,i){let s=(n>e/2?n-e:n)*2*Math.PI/e,r=Math.max(0,Math.min(1,(t-.1)/1.64)),o=r*r*(3-2*r),a=Math.PI/2+i+s*o,c=Math.max(0,Math.min(1,(t-.12-.113*Math.abs(s))/.64));return{a,scale:c*c*(3-2*c),spread:o}}function A0(n,e){let t=[],i=new Pi(1,1),s=document.querySelector("#cosmos");function r(a){let c=a.querySelector("img");if(!c?.complete||!c.naturalWidth)return;let l=document.createElement("canvas");l.width=320,l.height=352;let h=l.getContext("2d");if(!h||!h.roundRect)return;let u=h.createLinearGradient(0,0,300,362);for(let[y,v]of[[0,"#ffdd79"],[.31,"#fffaf1"],[.58,"#e99039"],[.83,"#ffea92"],[1,"#da8844"]])u.addColorStop(y,v);h.fillStyle=u,h.beginPath(),h.roundRect(0,0,320,352,51),h.fill(),h.beginPath(),h.roundRect(11,11,298,330,40),h.clip();let f=Math.max(298/c.naturalWidth,330/c.naturalHeight),d=c.naturalWidth*f,g=c.naturalHeight*f;h.drawImage(c,(320-d)*.5,11+(330-g)*.3,d,g);let x=new oa(l);x.colorSpace=Rt,x.anisotropy=2;let m=new zt({map:x,alphaTest:.5,toneMapped:!1}),p=new $e(i,m);return p.visible=!1,n.add(p),p}function o(a,c,l){if(e.overPool||!l){t.forEach((d,g)=>{d&&(d.visible=!1,e.memoryCards[g].classList.remove("printed"))});return}let h=e.memoryCards||[],u=s.getBoundingClientRect(),f=h[0]?.offsetWidth||0;h.forEach((d,g)=>{let x=d.orbit;if(!x||!f)return;let m=t[g]??=r(d);if(!m)return;d.classList.add("printed");let p=f*x.scale;m.scale.set(p,1.1*p,1),m.rotation.z=-x.angle,m.visible=p>.25,m.position.set(u.left+u.width*.5-a*.5+x.x,c*.5-u.top-u.height*.5-x.y,x.depth),m.material.color.setScalar(x.light)})}return o}var ln=n=>globalThis.__birthdayFiles?.[n]||n;var E0=`// Linear camera coordinates. +Y is up and the pool lies in the XZ plane.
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
  float wave=r-a*1.78+.032*wind.y+.014*micro.r;
  float wake=fall(wave*3.85)+.46*fall((wave+.36)*4.9);
  float rings=sin(32.*wave+.24*wind.x);
  float energy=ramp(0.,.09,a)*exp(-1.07*a);
  slope+=pt/max(.001,r)*rings*wake*energy*.34;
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
  light+=ice*fall(r*3.6)*ramp(2.12,2.86,t)*.44;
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
  light+=peach*(.85*fall(18.*r)+.19*fall(6.*r))*intensity;
  // Land in the same patch of sky that is behind the photo orbit.
  float aspect=size.x/size.y;
  vec2 bg=p/max(1.,aspect/1.5)/vec2(1.5,1.);
  vec3 night=textureLod(skyMap,.5+bg,0.).rgb;
  light=mix(light,night,ramp(4.63,5.51,t));
  return light;
}
void main(){
  vec2 p=(gl_FragCoord.xy-.5*size)/size.y;
  float t=sec;
  float r=length(p);
  float side=length(p/vec2(max(1.,size.x/size.y),1.));
  float jump=fall((t-2.85)*6.1);
  p*=1.+.105*jump*sin(r*27.-t*19.);
  vec3 c=t<2.85?pool(p,t):plunge(p,t);
  c*=1.-ramp(.17,.89,side)*.47*(1.-ramp(4.74,5.4,t));
  c=mix(c,vec3(.28,.74,.94)+vec3(.64,.31,.12)*fall(2.5*r),jump);
  c+=peach*fall(4.6*(t-4.99))*.58*fall(2.49*r);
  c+=.012*(grain(gl_FragCoord.xy).r-.5);
  color=vec4(c,1.);
}
`;var{sin:Xi,cos:gh,min:xi,max:xh,PI:yh,exp:jM}=Math,wo=n=>xi(1,xh(0,n));function Ln(n,e,t){let i=wo((t-n)/(e-n));return i*i*(3-2*i)}var R0=(n,e,t)=>n+(e-n)*t;function QM(n){let e=n.getContext("webgl2",{alpha:!1,antialias:!1,depth:!1,powerPreference:"low-power"});if(!e)return null;let t=e.createProgram();function i(u,f){let d=e.createShader(u);e.shaderSource(d,`#version 300 es
`+f),e.compileShader(d),e.attachShader(t,d),e.deleteShader(d)}if(i(e.VERTEX_SHADER,"void main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(p*2.-1.,0.,1.);}"),i(e.FRAGMENT_SHADER,E0),e.linkProgram(t),!e.getProgramParameter(t,e.LINK_STATUS))return null;e.useProgram(t);let s=e.getUniformLocation(t,"sec"),r=e.getUniformLocation(t,"size");function o(u,f,d){e.activeTexture(e.TEXTURE0+f),e.bindTexture(e.TEXTURE_2D,e.createTexture());for(let g of[e.TEXTURE_MIN_FILTER,e.TEXTURE_MAG_FILTER])e.texParameteri(e.TEXTURE_2D,g,e.LINEAR);for(let g of[e.TEXTURE_WRAP_S,e.TEXTURE_WRAP_T])e.texParameteri(e.TEXTURE_2D,g,d);e.uniform1i(e.getUniformLocation(t,u),f)}let a=95431,c=new Uint8Array(256*256*3);for(let u=0;u<c.length;u++)a=Math.imul(1664525,a)+1013904223>>>0,c[u]=a>>>24;o("noiseMap",1,e.REPEAT),e.texImage2D(e.TEXTURE_2D,0,e.RGB,256,256,0,e.RGB,e.UNSIGNED_BYTE,c),o("skyMap",0,e.CLAMP_TO_EDGE);let l=new Image,h={ready:!1,paint(u,f,d){let g=xi(devicePixelRatio||1,Math.sqrt(124e4/(f*d))),x=Math.round(f*g),m=Math.round(d*g);(n.width!==x||n.height!==m)&&(n.width=x,n.height=m,e.viewport(0,0,x,m),e.uniform2f(r,x,m)),e.uniform1f(s,u),e.drawArrays(e.TRIANGLES,0,3)}};return l.onload=()=>{e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!0),e.texImage2D(e.TEXTURE_2D,0,e.RGB,e.RGB,e.UNSIGNED_BYTE,l),h.ready=!0,h.paint(0,160,96)},l.src=ln("night.webp"),n.addEventListener("webglcontextlost",()=>{h.ready=!1,n.hidden=!0}),h}function C0(n){let e=document.createElement("canvas");e.width=e.height=96;let t=e.getContext("2d");t.translate(48,48);let i=t.createRadialGradient(0,0,0,0,0,46),s=n?[[0,"#2040a200"],[.62,"#4786fc0d"],[.74,"#96f1ff38"],[.8,"#cffbffce"],[.83,"#b9d7ff61"],[.88,"#74a3fc00"]]:[[0,"#ffffff"],[.11,"#fffdeb"],[.19,"#ffdfa0cc"],[.37,"#ff967052"],[1,"#ff78ce00"]];for(let[r,o]of s)i.addColorStop(r,o);return t.fillStyle=i,t.fillRect(-48,-48,96,96),n&&(t.strokeStyle="#e3ffffea",t.lineWidth=5,t.lineCap="round",t.beginPath(),t.arc(0,0,31,3.82,4.63),t.stroke(),t.strokeStyle="#f8b5ffb8",t.lineWidth=3,t.beginPath(),t.arc(0,0,33,.7,1.39),t.stroke()),e}function eS(n){let e=n.getContext("2d");if(!e)return()=>{};let t=C0(!0),i=C0(!1),s=104,r=()=>(s=s*16807%2147483647)/2147483647,o=Array.from({length:610},(l,h)=>({a:r()*2*yh,r:.038+r()**.7*2.71,z:r()*7,sz:r(),rate:.58+r()*.57,bubble:h%6===0})),a=Array.from({length:87},()=>({v:.15+r()*.88,a:r()*yh*2,l:.34+r()*.83,k:r()}));function c(l,h,u,f,d=i){f<=.01||(e.globalAlpha=wo(f),e.drawImage(d,l-u,h-u,2*u,2*u))}return(l,h,u)=>{let f=xi(1.55,devicePixelRatio||1,Math.sqrt(151e4/(h*u)));(n.width!==Math.round(h*f)||n.height!==Math.round(u*f))&&(n.width=Math.round(h*f),n.height=Math.round(u*f));let d=n.width,g=n.height;if(e.setTransform(1,0,0,1,0,0),e.clearRect(0,0,d,g),e.setTransform(g,0,0,g,d/2,g/2),e.globalCompositeOperation="lighter",l<2.85){let M=wo((l-1.4)/1.45)**1.75,w=.115*Xi(M*yh),A=1.5*(1-M*M),R=3.78*(1-M)**2,b=Math.atan2(1.5*(1+M),xh(.001,3.78*(1-M)))-.1566*(1-Ln(1.4,2.64,l)),S=.76*Math.tan(Math.atan2(A,R)-b),I=xh(0,l-1.36),D=Ln(1.09,1.37,l)*(1-Ln(2.55,2.84,l));e.rotate(w),c(0,S,.085+.15*jM(-9*I),D*.93);for(let L of a){let k=gh(L.a)*L.l*I,O=Xi(L.a)*L.l*I,P=L.v*I*2.24-2.79*I*I;if(P<0)continue;let V=(A-P)*Xi(b)+(R-O)*gh(b),B=(A-P)*gh(b)-(R-O)*Xi(b);c(.76*k/V,.76*B/V,.003+L.k*.012,D*wo(P*13))}if(e.rotate(-w),l<1.4)return}let x=xh(0,l-2.21),m=1.82*x*x,p=Xi(x*.99)*.27+Ln(3.4,5.2,l)*.57,y=Ln(1.5,2.84,l)*(1-Ln(4.56,ka,l)),v=Ln(2.6,3.03,l)*(1-Ln(3.47,4.24,l)),_=Ln(3.43,4.7,l)*(1-Ln(4.88,5.48,l));for(let M of o){let w=(M.z+35-m*M.rate)%7;if(w<.06)continue;let A=M.r/w,R=M.a+p*M.rate+.24*_/w,b=A*gh(R),S=A*Xi(R)-(M.bubble?.13*v*x/w:0);if(Math.abs(S)>.57||Math.abs(b)>.5*h/u+.08)continue;let I=y*xi(1,(7-w)*1.2)*(.26+M.sz*.71),D=(.004+M.sz*.023)/w;if(M.bubble&&v>.015)c(b,S,xi(.073,D*2),I*v,t);else{if(_>.015){e.globalAlpha=wo(I*_*.74),e.lineWidth=xi(.0024,.0021/w),e.strokeStyle=M.bubble?"#abefff":"#ffd7b6";let L=_*xi(.41,.38/w);e.beginPath(),e.moveTo(b,S),e.lineTo(b*(1-L)+S*.023*_,S*(1-L)-b*.023*_),e.stroke()}c(b,S,xi(.056,D),I)}}}}var qf=1.36,ka=4.96,Yf=5.82;function I0(n,e,t,i,s){let r=Ln(0,.62,n),o=wo((n-.54)/.82)**2,a=s?i*.37:e.top+e.height*.5,c=e.width||xi(t*.61,i*.28);return{x:t*.5+Xi(yh*n/qf)*xi(.075*t,i*.059),y:R0(R0(a,.345*i,r),.62*i,o),size:c*(1-.33*r-.66*o),xAngle:.12-.69*r-1.16*o,yAngle:.25*Xi(n*6.13)+.64*o,zAngle:-.09-.23*Xi(3.71*n)+.38*o}}function P0(n,e){let t=n.querySelector(".water"),i=n.querySelector(".drift"),s=n.querySelector("video"),r=document.querySelector("#fallingLetter"),o,a,c,l=!1;function h(){if(!l){l=!0;try{o=QM(t)}catch{}try{a=eS(i)}catch{}o||(s.muted=!0,s.preload="auto",s.src=ln("tide.mp4"))}}let u=-1;function f(m){c=!1,s.hidden=!1,t.hidden=!0,s.src||(s.src=ln("tide.mp4")),s.muted=!0;try{s.currentTime=m,s.play()?.catch(()=>{})}catch{}}function d(){h(),c=!!o?.ready,n.style.opacity="0",n.hidden=!1,t.hidden=!c,s.hidden=c,u=-1,c||f(0)}function g(m,p){if(m-u<.014&&m!==0&&p||!p&&m-u<.014&&r.hidden)return;u=m,c&&!o.ready&&f(m);let y=innerWidth,v=innerHeight;n.style.opacity=Ln(0,.59,m)*(1-Ln(ka,Yf,m)),c?o.paint(m,y,v):s.readyState>1&&Math.abs(s.currentTime-m)>.2&&(s.currentTime=m),a&&a(m,y,v),r.hidden=!p||!p.keep&&e.classList.contains("live"),r.classList.toggle("kept",!!p?.keep),r.hidden||(r.style.width=p.size+"px",r.style.transform="translate3d("+p.x+"px,"+p.y+"px,0) translate(-50%,-50%) rotate("+p.zAngle+"rad) rotateX("+p.xAngle+"rad)")}function x(){if(!c)try{s.pause()}catch{}r.hidden=!0,n.hidden=!0}return{warm:h,start:d,paint:g,end:x}}var{PI:_h,sin:Ot,cos:qi,max:Kf,min:Jf}=Math,$f=_h*2,L0=(n,e,t)=>n+(e-n)*t,Zf=[["#ff9fac","#b5134d"],["#ecd7ff","#7641be"],["#fff1a0","#da7421"],["#a1ffed","#16969c"]];function za(n,e){let t=n.createLinearGradient(-.7,-1,.55,1);e.forEach((i,s)=>t.addColorStop(s/(e.length-1),i)),n.fillStyle=t,n.fill()}function Qf(n,e){let t=n.createRadialGradient(0,0,0,0,0,2.18);t.addColorStop(0,"#fffddc"),t.addColorStop(.31,e+"99"),t.addColorStop(1,e+"00"),n.fillStyle=t,n.fillRect(-2.18,-2.18,4.36,4.36)}function jf(n,e,t,i,s,r){n.beginPath(),n.ellipse(e,t,i,s,0,0,$f),n.fillStyle=r,n.fill()}function tS(n,e){n.scale(.26+.74*Math.abs(qi(e*4)),1),n.beginPath(),n.moveTo(-.21,1),n.bezierCurveTo(-1.3,.08,-.86,-1.19,-.12,-.82),n.bezierCurveTo(.87,-1.42,1.42,.11,-.21,1),za(n,["#fff7dd","#ff98a9","#e92e65","#bb1242"]),n.beginPath(),n.moveTo(-.21,1),n.quadraticCurveTo(.73,-.33,-.12,-.82),n.quadraticCurveTo(.15,-.11,-.21,1),n.fillStyle="#fff4db60",n.fill()}function nS(n,e){Qf(n,"#dea2ff");let t=.27+.73*Math.abs(qi(12*e+.66*Ot(5*e)));for(let i of[1,-1]){n.save(),n.scale(t*i,1),n.beginPath(),n.moveTo(.04,.08),n.bezierCurveTo(.11,-.6,1.12,-1.26,1.15,-.8),n.bezierCurveTo(1.14,-.18,.91,.01,.62,.12),n.bezierCurveTo(1.16,.66,.35,1.27,.04,.08),za(n,["#67379a","#9f5be0","#edcbff","#aa52d0"]),n.lineWidth=.052,n.strokeStyle="#5c367e",n.stroke();for(let[s,r]of[[.9,-.73],[.91,-.43],[.79,-.21],[.56,.45]])n.beginPath(),n.moveTo(0,0),n.lineTo(s,r),n.strokeStyle="#713fa881",n.lineWidth=.029,n.stroke(),jf(n,s,r,.058,.074,"#fff9dd");n.restore()}jf(n,0,-.04,.067,.43,"#522156");for(let i of[-.19,.19])n.beginPath(),n.moveTo(0,-.35),n.quadraticCurveTo(i,-.72,i,-.52),n.lineWidth=.032,n.strokeStyle="#632460",n.stroke()}function iS(n){Qf(n,"#ffcb40"),n.beginPath();for(let e=0;e<10;e++){let t=_h*e/5-_h/2,i=e%2?.49:1.13;n.lineTo(qi(t)*i,Ot(t)*i)}n.closePath(),za(n,["#fffde3","#ffe76f","#f5ac20","#dd6419"]),n.lineWidth=.067,n.lineJoin="round",n.strokeStyle="#fff6b2",n.stroke(),n.beginPath(),n.moveTo(0,-1.04),n.lineTo(.276,-.39),n.lineTo(0,.19),n.fillStyle="#fff6c1",n.fill()}function sS(n){Qf(n,"#ff92b3"),n.beginPath(),n.moveTo(0,1),n.bezierCurveTo(-2.1,-.51,-.46,-1.5,0,-.52),n.bezierCurveTo(.53,-1.53,2.06,-.47,0,1),za(n,["#fff5f1","#ff84a4","#f23b78","#c81352"]),jf(n,-.49,-.55,.13,.097,"#fffbe9")}var rS=[tS,nS,iS,sS];function D0(n,e,t,i,s,r,o){s<.24||(n.save(),n.translate(t,i),n.rotate(r),n.scale(s,s),rS[e](n,o),n.restore())}function oS(n,e,t,i,s,r){if(t<0||t>=.91)return;n.save(),n.translate(i,s);let o=1-Math.exp(-t*7.5);n.lineWidth=2.1*(1-o)+.48,n.strokeStyle="#fff8d8",n.globalAlpha=(1-G(t/.37))*.95,n.beginPath(),n.ellipse(0,0,r*(1+o),1.15*r*(1+o),0,0,$f),n.stroke();for(let a=0;a<16;a++){let c=$f*a/16+.092*Ot(8*a),l=r*(.85+o*(.84+.65*Ot(13*a)));n.save(),n.translate(qi(c)*l,Ot(c)*l*1.17+r*4.58*t*t),n.rotate(c+t*(a%2?14:-11));let h=r*(.31+.09*qi(3*a))*(1-G(t/.91));n.scale(h*(.48+.5*Ot(16*t+a)),h),n.globalAlpha=1-G((t-.32)/.53),n.beginPath(),n.moveTo(-.53,-1),n.quadraticCurveTo(.45*Ot(t*19+a),-.3,.41,-.77),n.lineTo(.36,.28),n.lineTo(.14,.15),n.lineTo(.11,.96),n.quadraticCurveTo(-.82,.52,-.53,-1),za(n,[Zf[e][1],Zf[e][0],"#fff1ca",Zf[e][1]]),n.restore()}n.restore()}function aS(n,e,t,i,s,r=!1){let o=t.bodies[e.i],a=e.i,c=t.time-e.at,l=i.left+o.x,h=i.top+o.y,u=.443*o.w*o.size,f=t.time-e.cue;if(c<0||f>1.25&&c>2.24)return;oS(n,a,c,l,h,u);let d=(r?7:13)-(a===1?2:0);if(c<2.24)for(let g=0;g<d;g++){let x=g*2.39996+a,m=G(c/.94),p=1-Math.exp(-c*3.6),y=g*2.42+c*1.86,v=qi(x)*u*(1.36+.92*Ot(g*4))*p,_=l+v,M=h+u*Ot(x)*p*1.78;a===0&&(_+=Ot(y)*c*29,M+=u*(1.95*c*c-.48*p)),a===1&&(_+=m*u*1.4*Ot(3*c+g),M-=c*(51+13*g)+19*Ot(y*3)*m),a===2&&(M+=u*(2.7*c*c-1.05*p),_+=c*27*qi(x)),a===3&&(M-=c*(52+8*g),_+=24*m*Ot(y));let w=1-G((c-1.02-.15*Ot(g))/.99);n.globalAlpha=w;let A=(a===1?13:8)+g%4*2;D0(n,a,_,M,A*G(c/.14),a===1?.34*Ot(y):a===3?.22*qi(y):y,c+.29*g),n.globalAlpha=1}if(!(!s?.mochi||f>1.23))for(let g of[1,-1]){if(a===0&&g<0||a===1&&g>0)continue;let x=g===1?s.mochi:s.cocoa;if(!x)continue;let m=x.width,p=a===0||a===2,y=G((f-.48)/.42),v=x.paw||{x:x.x+g*m*(.354-.19*y),y:x.y+m*(-.23+.26*y)},_=p?v.x:a===1?x.x-m*(.37+.41*Ot(3*f)):x.x+g*m*.13,M=p?v.y-m*.085:a===1?x.y-m*(.54+.16*qi(9*f)):x.y-m*.59,w=G((f+.16)/(p?.71:.74)),A=Ot(w*_h),R=Kf(0,-f-.16),b=L0(l,_,w)+g*A*Jf(98,i.width*.15)+35*Ot(R*4),S=L0(h,M,w)-A*71-40*Ot(R*2),I=Jf(18,Kf(10,m*(p?.126:.151)))*G(c/.14)*(1-G((f-.85)/.37));D0(n,a,b,S,I,a===1?.38*Ot(6*f):A*2+g*.22,c*(1-w)+(a===1?f:0))}}function N0(n,e,t){let i;return()=>{let s=e.sky;if(e.reduced||e.chapter!=="balloons"||!s?.bursts.length||e.crossing?.weight>.23||s.bursts.every(l=>s.time-l.at>2.24&&s.time-l.cue>1.25)){n.hidden=!0;return}if(i??=n.getContext("2d"),!i)return;let r=Jf(e.limited?1:1.5,devicePixelRatio||1,1600/Kf(innerWidth,innerHeight)),o=Math.round(innerWidth*r),a=Math.round(innerHeight*r);(n.width!==o||n.height!==a)&&(n.width=o,n.height=a),n.hidden=!1,i.setTransform(r,0,0,r,0,0),i.clearRect(0,0,innerWidth,innerHeight);let c=t.getBoundingClientRect();for(let l of s.bursts)aS(i,l,s,c,e.cast,e.limited)}}var U0=["pink","lavender","gold","mint"];function F0(n,e,t,i,s){let r=document.querySelector("#balloons"),o=L=>r.querySelector(L),a=L=>[...r.querySelectorAll(L)],c=o(".bunch"),l=a(".ball"),h=o(".current-wish"),u=o("#cakeNext"),f=o("#skipBalloons"),d=o("#againBalloons"),g=o("#hint"),x=g.textContent,m=a(".fireflies i"),p=N0(document.querySelector("#wishLight"),n,c),y,v=!1,_=null,M="",w=!1,A=L=>{R.forEach((k,O)=>k.setAttribute("aria-pressed",String(L===O))),h.textContent=e[L],s(h,[{opacity:0,transform:"translateY(-6px)"},{opacity:1,transform:"none"}],445)},R=e.map((L,k)=>{let O=document.createElement("button");return O.setAttribute("aria-label","Read the "+U0[k]+" wish"),O.onclick=()=>A(k),o(".initials").append(O),O});function b(){let L=c.offsetWidth||c.getBoundingClientRect().width,k=c.offsetHeight||c.getBoundingClientRect().height;!L||!k||M===L+":"+k||(M=L+":"+k,p0(y,l.map(O=>{let P=O.offsetWidth||L*.26;return{w:P,cx:O.offsetLeft+P/2,cy:O.offsetTop+(O.offsetHeight||P/.77)/2}}),L,k))}function S(){y=n.sky=d0(n.reduced),n.flightStart=n.elapsed,n.popAt=[],n.popTime=-99,_=null,v=!1,w=!1,M="",g.textContent=x,u.hidden=o(".afterglow").hidden=!0,f.hidden=!1,h.textContent="",m.forEach(L=>L.classList.remove("saved")),R.forEach(L=>{L.disabled=!0,L.textContent="",L.removeAttribute("aria-pressed")}),l.forEach(L=>{L.disabled=!1,L.style.transform="",L.style.visibility="hidden",L.classList.remove("burst","pinched","torn")}),c.classList.remove("empty"),c.classList.add("risen"),b(),D(0)}function I(L){let k=l[L],O=R[L];n.pulse(11),t.fx("pop",[.93,1.12,.84,1.04][L]),m[L].classList.add("saved"),O.disabled=!1,O.textContent="LOVE"[L],O.setAttribute("aria-label","LOVE"[L]+" \u2014 read the "+U0[L]+" wish"),s(O,[{scale:".5",opacity:0},{scale:"1.18",opacity:1,offset:.76},{scale:"1",opacity:1}],490),n.reduced||i(k,O,470),A(L);let P=R.filter(V=>V.disabled).length;g.textContent=P?P===1?"One more wish to find.":P+" wishes still floating.":"Four wishes, one word. Tap a letter to read it again.",P||(u.hidden=!1,f===document.activeElement&&u.focus({preventScroll:!0}),f.hidden=!0,w&&u.focus({preventScroll:!0}),w=!1)}function D(L){if(!y||n.chapter!=="balloons"||n.crossing?.weight>.23||(v||b(),!y.bodies.length))return;let k=y.bursts.length;if(v&&y.time-y.bursts.at(-1).cue>2.4)return;g0(y,L);let O=Vf(y);y.reaction=O?.i;for(let P of y.bodies){let V=l[P.i];if(V.classList.contains("burst"))continue;if(P.split&&(n.reduced||P.age>gi+.8)){V.classList.add("burst"),V.style.visibility="hidden";continue}V.style.visibility="visible";let B=P.active&&P.y<=y.height;V.dataset.airborne!==String(B)&&(V.dataset.airborne=String(B)),V.style.opacity=P.active?"1":"0",V.style.transform="translate3d("+(P.x-P.cx).toFixed(2)+"px,"+(P.y-P.cy).toFixed(2)+"px,0) scale("+P.size.toFixed(4)+")",V.querySelector("span").classList.contains("live")||(V.classList.toggle("torn",!!P.split),V.style.setProperty("--press",String(P.squeeze+P.dent*.46)),V.style.setProperty("--lean",P.swing*.24+"rad"),V.style.setProperty("--cord",P.swing+.32*P.tail+"rad"),V.style.setProperty("--tension",String(P.stretch)))}for(let P=k;P<y.bursts.length;P++)I(y.bursts[P].i);!v&&y.bursts.length===4&&y.bodies.every(P=>P.age>gi+.8)&&(v=!0,c.classList.add("empty"),o(".afterglow").hidden=!1,t.fx("sparkle"))}return d.onclick=()=>{S(),r.querySelector("h2").focus({preventScroll:!0})},l.forEach((L,k)=>{let O=!1;L.onpointerdown=P=>{if(!y||P.isPrimary===!1||P.button!==0||n.reduced)return;O=!1;let V=y.bodies[k];!V||V.split||(V.held=!0,_={b:L,p:V,id:P.pointerId,x:P.clientX,y:P.clientY,last:P.clientX},L.setPointerCapture?.(P.pointerId))},L.onpointermove=P=>{if(_?.b!==L||_.id!==P.pointerId)return;let V=P.clientX-_.x,B=P.clientY-_.y;if(Math.hypot(V,B)>10&&(O=!0),O&&Math.abs(V)>Math.abs(B)){let q=_.p.w*1.38;Hf(_.p,Math.max(-q,Math.min(q,(P.clientX-_.last)*6)),0)}_.last=P.clientX},L.onpointercancel=L.onpointerup=L.onlostpointercapture=P=>{_?.b!==L||_.id!==P.pointerId||(P.type==="pointercancel"&&(O=!0),_.p.held=!1,_=null)},L.onclick=P=>{if(O&&P.detail){O=!1;return}if(!y||!m0(y,k))return;n.reduced&&(y.bodies[k].poppedAt-=1.1),n.popAt[k]=n.popTime=n.elapsed;let V=P.detail===0&&document.activeElement===L;if(L.disabled=!0,L.classList.add("pinched"),V){let B=l.slice(k+1).concat(l.slice(0,k)).find(q=>!q.disabled);B?B.focus({preventScroll:!0}):w=!0}D(0)}}),{frame:D,launch:S,glow:p,busy:()=>!!y&&(y.time<4||y.bodies.some(L=>L.held||L.dent>.015)||y.bursts.some(L=>y.time-L.cue<1.26||y.time-L.at<2.24)||y.bodies.some(L=>L.poppedAt!=null&&!L.split))}}import{birthday as Dt}from"./content.js";var{min:cS,max:lS,PI:B0,sin:bh}=Math;function O0(n){let e=new Tt,t=new Tt;for(let i of n.slices){let s=i.clone();s.position.x=-.29,s.position.z=-.69,s.position.y=i.userData.baseY,s.scale.setScalar(1),s.rotation.set(0,0,0),s.visible=!0,s.traverse(r=>{r.morphTargetInfluences&&(r.morphTargetInfluences[0]=1);let o=r.userData.ripe;o&&(r.position.y=o.y,r.rotation.z=o.z,r.scale.fromArray(o.scale),r.visible=!0),r.name==="GlazePiece"&&(r.visible=!0,r.morphTargetInfluences[1]=0)}),t.add(s)}return t.rotation.y=.78,e.add(t),e}function k0(n,e){if(!n.focus){let t=n.focus=new Tt,i=n.node.Plate.clone();n.giftPlate=i,i.position.y=0,i.scale.set(.68,1,.68);let s=O0(n),r=new Tt;r.position.y=-1.03,r.add(i,s),t.add(r),n.root.add(t),t.visible=!1}for(let t of e){if(t.dish)continue;let i=t.dish=new Tt,s=n.node.Plate.clone();s.position.y=0,s.scale.set(.306,.33,.306),i.add(s),i.position.set(0,.744,.696),i.rotation.x=.197,i.visible=!1,t.node.Bear.add(i);let r=t.bite=O0(n);r.visible=!1,i.add(r)}}var To=new H,vh=new H;function z0(n,e,t){for(let i of e){if(!i.dish||!i.bite)continue;let s=i.bite,r=i.name==="cocoa",o=hs(t.shareTime??0,!r),a=G((t.cutTime-(r?2.59:2.25))/.88);if(s.visible=a>0&&o.plate>0&&["cutting","served"].includes(t.phase),!s.visible)continue;vh.set(0,-.001,0),s.scale.setScalar(.245*(.23+.77*a)*(1-.28*o.bitten));let c=s.getObjectByName("Berry0");c&&(c.visible=o.bitten<.45),s.rotation.set(0,(r?-1:1)*(1-a)*2.65,0),a<1&&(To.set(0,0,0),n.root.localToWorld(To),To.y+=bh(a*B0)*cS(n.width*.39,145),To.z+=n.width*.38,i.dish.worldToLocal(To),vh.lerpVectors(To,vh,a)),s.position.copy(vh)}t.phase==="served"&&t.shareTime>0&&t.cast?.mochi?.action==="taste"&&t.cast.cocoa?.action==="taste"&&Ag(e.find(i=>i.name==="mochi"),e.find(i=>i.name==="cocoa"),t.shareTime)}function H0(n,e,t){if(!n.focus)return;let i=G((e-jn)/.83),s=G((e-jn)/.72);if(n.model.scale.setScalar(lS(1e-4,1-s)),n.model.position.y=-1.19*(1-s)-.43*s,n.model.visible=s<.997,n.focus.visible=e>=jn,!n.focus.visible)return;let{tuck:r,float:o}=Rf(t),a=.125,c=.47+.29*Math.cos(a)+.69*bh(a),l=1.105+.69*Math.cos(a)-.29*bh(a);n.focus.position.set(c*(1-i),.23*bh(i*B0)-.075*(1-i)+.85*i+o+.7*r,l*(1-i)+1.75*i),n.focus.rotation.y=(1-i)*(a-.78)+.024*i+o*1.37,n.focus.rotation.x=-.082*i,n.focus.scale.setScalar(1+.36*i-.33*r);let h=G((e-jn)/.52);n.giftPlate.position.y=-.39*(1-h),n.giftPlate.scale.set(.68*h,.94+.06*h,.68*h),n.giftPlate.visible=h>.005}var{PI:hS,sin:$E,min:uS,max:V0,abs:jE}=Math,G0=n=>1-(1-uS(1,V0(0,n)))**3;function fS(n){let t=new Uint8Array(36864);for(let r=0;r<9216;r++){let o=Math.hypot(r%96-47.5,Math.floor(r/96)-47.5)/47.5;t.set([255,255,255,255*G0((1-o)/.31)],r*4)}let i=new zs(t,96,96);i.magFilter=i.minFilter=jt,i.needsUpdate=!0;let s=new Pi(1,1);return[0,1,2].map(()=>{let r=new $e(s,new zt({map:i,color:5710356,transparent:!0,depthWrite:!1}));return r.rotation.x=-hS/2,n.add(r),r})}function dS(n){let{model:e,node:t}=n,i=new Ii(new la(1,0),new en({roughness:.95}),30);i.frustumCulled=!1;let s=[13005105,16763761,16770729,14915920].map(c=>new Ue(c));for(let c=0;c<30;c++)i.setColorAt(c,s[c%4]);e.add(i);let r=Ea.map(([c,l])=>{let h=new Cn(16753476,0,1,2);return h.position.set(c,2.565,l+.04),e.add(h),h}),o=Array.from({length:8},(c,l)=>{let h=t["Berry"+l];return h.userData.ripe={y:h.position.y,z:h.rotation.z,scale:h.scale.toArray()},h}),a=fS(e);return e.traverse(c=>{if(!c.isMesh)return;let l=c.material;!l.bumpMap&&l.map&&["Butter sponge","Toasted sponge","Wild strawberries"].includes(l.name)&&(l.bumpMap=l.map,l.bumpScale=l.name==="Wild strawberries"?.56:1.15,l.needsUpdate=!0),l.name==="Strawberry coulis"&&(l.envMapIntensity=1.18)}),{grain:i,fruit:o,lights:r,shadows:a,toss:new xt,tools:Dg(t,e)}}function pS(n,e){n.traverse(t=>{t.morphTargetInfluences&&(t.morphTargetInfluences[0]=e)})}function W0(n,e){let{age:t,phase:i}=e,{grain:s,fruit:r,lights:o,shadows:a,toss:c}=n.bakery??=dS(n),l=i==="cutting"||i==="dragging"?e.cutTime:i==="served"?3.65:0,{slide:h,lift:u,gap:f}=Ef(l),d=sh(t),g=e.reduced?0:i==="blowing"?G((e.blowTime-1.04)/.45):["ready","dragging","cutting"].includes(i)?1-G((l-1.42)/.79):0;n.root.rotation.x=po+h*.058+g*.083,n.root.rotation.y=d.tilt-g*(.485-.158*G((l-.64)/.36));let x=n.node;Ng(n,e,l),x.Plate.position.y=d.plate,x.Plate.visible=t>0;for(let y=0;y<3;y++){let v=d.layers[y],_=a[y];_.visible=v.u>0&&(y===0||v.height>.001)&&h===0,_.position.y=v.y-v.height+.003,_.scale.setScalar((y===0?2.93:2.58)+v.height*.24),_.material.opacity=(y===0?.48:.28)*v.u/(1+v.height*2);for(let M of["","Slice"]){let w=x[M+"Layer"+(y+1)];if(w.visible=v.u>0,w.position.y=v.y,w.rotation.z=v.lean,w.scale.set(v.sx,v.sy,v.sx),y===2)continue;let A=x[M+"Cream"+(y+1)];A.visible=v.spread>.01,A.position.y=v.fillingY;let R=V0(.001,v.spread*v.bulge);A.scale.set(R,v.compression,R),pS(A,v.squeeze)}}for(let y of[x.Glaze,x.GlazePiece])y.visible=d.coat>0,y.morphTargetInfluences[0]=d.pour,y.morphTargetInfluences[1]=d.coat-d.pour;r.forEach((y,v)=>{let _=rh(t,v),M=y.userData.ripe;y.visible=_.drop>0,y.position.y=M.y+_.lift,y.rotation.z=M.z+_.wobble;let w=1+_.squash*.5;y.scale.set(M.scale[0]*w,M.scale[1]*(1-_.squash),M.scale[2]*w)});let m=0;e.reduced||ah(t,e.limited,(y,v,_,M,w,A)=>{c.position.set(y,v,_),c.rotation.set(w+A*12,17*A-w,w*.5),c.scale.set(M*1.32,M*.78,M),c.updateMatrix(),s.setMatrixAt(m++,c.matrix)}),s.visible=m>0,s.count=m,m&&(s.instanceMatrix.needsUpdate=!0);for(let y of n.slices)l>=jn&&(y.visible=!1),y.position.x=.47*h+f,y.position.z=1.105*h,y.position.y+=u,y.rotation.y=h*.125;let p=n.width/4.1;for(let y=0;y<4;y++){let v=x["Candle"+(y+1)],_=oh(t,y),M=i==="lit"||i==="assembling"?0:i==="blowing"?G0((e.blowTime-.62)/.71):1;v.visible=_.u>0&&M<1,v.position.y=1.68+_.lift+M*1.67,v.scale.setScalar(1-M),o[y].distance=p*3.85;let w=e.air;o[y].position.x=Ea[y][0]+(i==="lit"&&w?w.level*w.dir*.078:0),o[y].intensity=.28*Af(e,y)*p*p,o[y].visible=e.chapter==="cake"&&["assembling","lit","blowing"].includes(i)}H0(n,l,e)}function X0(n,e,t,i,s,r){let{shade:o,warmth:a}=ih(r);e.intensity=1.55-1.04*o,t.intensity=1.54-.62*o,i.intensity=1.27-.85*o,n.environmentIntensity=.58-.32*o;for(let c of s){let l=r.chapter==="cake"&&["assembling","lit","blowing"].includes(r.phase);!c.reflector&&l&&(c.reflector=new Cn(16752197,0,1,2),n.add(c.reflector));let h=c.reflector;if(!h||(h.visible=l&&c.root.visible,!h.visible))continue;let u=c.width/c.size,f=c.name==="mochi"?1:-1;h.position.copy(c.root.position),h.position.x+=f*.76*u,h.position.y+=.45*u,h.position.z+=1.32*u,h.distance=2.65*u,h.intensity=a*1.32*u*u}}var{PI:cr,sin:Ut,cos:yi,pow:mS,max:gS,min:t2}=Math;function q0(n,e=!1){let t=e?7:11,i=e?6:10,s=[],r=[],o=[];for(let m=-1;m<=3;m++){let p=m<0?6:10-m;for(let y=0;y<p;y++){let v=2*cr*y/p+.772*m+.043*Ut(y*23)+n*1.1,_=m<0,M=(.82-.131*m)*(1+.054*Ut(y*8+m)),w=s.length;for(let A=0;A<=t;A++){let R=A/t,b=_?.21*Ut(cr*R):(.39+.04*m)*mS(Ut(cr*R*.87),.8)*(.55+.85*R);for(let S=0;S<=i;S++){let I=2*S/i-1,D=I*I,L=R+(_?0:R**4*(.074*Ut(cr*D)-.13*D**3)),k=b*I+.072*R*R,O=.026*yi(I*25)*R,P=n===1?.022:n===2?.868:.935,V=.28+.4*L+.093*D+.082*R**7+O-.021*m+.038*yi(2*v+R),B=new Ue().setHSL(_?.381+.052*R:P+.048*R,_?.32:.92,_?.22+.212*R-.08*I:V,Rt),q=s.length;A&&S&&r.push(q-i-2,q-i-1,q,q-i-2,q,q-1),s.push({f:L,r:k,rise:.118*Ut(cr*L)+D*b*.33+.025*R*Ut(8*I+v),col:B,transmission:_?.035:(.13+.62*L**3+.25*D)*(.74+.26*Ut(I*16))})}}o.push({a:v,first:w,last:s.length,length:M,row:m})}}let a=s.length;for(let m=0;m<56;m++){let p=2.39996*m,y=.023*Math.sqrt(m),v=y*yi(p),_=y*Ut(p),M=.44-y*.43,w=s.length;s.push({x:v,y:_,z:M,col:new Ue(16776930)});for(let A=0;A<6;A++){let R=A*cr/3;s.push({x:v+.031*yi(R),y:_+.031*Ut(R),z:M-.038,col:new Ue(m%3?16755228:15231517)}),r.push(w,w+A+1,w+1+(A+1)%6)}}let c=new Yt,l=()=>new Pt(new Float32Array(s.length*3),3).setUsage($u),h=l(),u=l();c.setIndex(r),c.setAttribute("position",h),c.setAttribute("color",u);let f=new $e(c,new zt({vertexColors:!0,side:_n,toneMapped:!1}));f.frustumCulled=!1;let d=-10,g=-1,x=-1;return f.grow=({open:m=1,scatter:p=0,time:y=0,sun:v=0}={})=>{if(g===m&&x===p&&Math.abs(y-d)<(e?.11:.055))return;d=y,g=m,x=p;for(let{a:M,first:w,last:A,length:R,row:b}of o){let S=b<0,I=G((m-b*.125-.04*(1+Ut(8*M)))/.54),D=G((p-.043*(b+1)-.06*(1+Ut(3*M)))/.69),L=.14+b*.023+(S?1.76:1.64-.256*b)*I+.032*Ut(M*3+y),k=M+.09*I+D*(1.1+Ut(5*M)),O=yi(k),P=Ut(k),V=Ut(L),B=yi(L),q=R*(1-.97*D)*(S?.46+.54*I:1),ie=D*(2.55+.89*yi(5*M))*yi(M+D),pe=D*(1.59*Ut(M+D)+.55),me=(.42+.28*Ut(y*.84+M)+.76*gS(0,yi(M-2.25+v)))*(.56+.44*I);for(let Ce=w;Ce<A;Ce++){let{f:Xe,r:Ge,rise:Q,col:ee,transmission:he}=s[Ce],Ae=q*(Xe*V+.138*Ut(cr*Xe))+.047,ue=q*Ge*(.55+.45*I);h.setXYZ(Ce,ie+O*Ae-P*ue,pe+P*Ae+O*ue,q*(Xe*B+Q)+b*.057);let Ie=me*he;u.setXYZ(Ce,ee.r+Ie,ee.g+Ie*.62,ee.b+Ie*.33)}}let _=G((m-.55)/.38)*(1-G(p*2));for(let M=a;M<s.length;M++){let{x:w,y:A,z:R,col:b}=s[M];h.setXYZ(M,w*_,A*_,R*_),u.setXYZ(M,b.r,b.g,b.b)}h.needsUpdate=u.needsUpdate=!0,f.rotation.set(-.68+.52*m+.07*Ut(y*.78),.21*yi(n+y*.41),.13*Ut(y*.64)),f.scale.setScalar((.68+.32*m)*(1-G((p-.77)/.23)))},f.grow({open:0}),f}var Z0=["balloon","lilac","honey","mint"],Y0=[1.04,.91,1.07,.87],ed=new H;function K0(n){let e=n.mixer=new ya(n.model);for(let i of n.model.animations){let s=e.clipAction(i).play();s.paused=!0,n[i.name]=s}let t=n.node;n.samples=[t.Flight.quaternion,t.Trail.quaternion,t.Tip.quaternion,t.Inflated.scale,t.Tie.position].map(i=>({value:i,sample:i.clone()})),n.skin=[n.node.Shell,n.node.Stardust].map(i=>{i.geometry=i.geometry.clone();let s=i.geometry.attributes.position;return{part:i,pos:s,rest:s.array.slice()}}),n.shreds=Array.from({length:10},(i,s)=>n.node["Shred"+s])}function J0(n,e){let t=n.index,i=n.el.parentNode;if(e.sky){let f=e.sky,d=f.bodies[t];if(!d?.active||d.age>=gi+.79||f.reduced&&d.split){n.root.visible=!1;return}let g=f.reduced?0:Math.max(0,f.time-Fa[t]),x=Math.max(0,d.age-gi+.131);n.Rise.time=Math.min(g*Y0[t],2.779),n.Float.time=g%n.Float.getClip().duration,n.Pop.time=Math.min(.909,x);for(let{value:M,sample:w}of n.samples)M.copy(w);n.mixer.update(0);for(let{value:M,sample:w}of n.samples)w.copy(M);let{Flight:m,Drift:p,Inflated:y,Trail:v,Tip:_}=n.node;m.position.set(0,0,0),m.scale.setScalar(1),p.position.set(0,0,.12*Math.cos(g+t)),m.rotation.z+=d.swing*.22,v.rotation.z+=d.swing,_.rotation.z+=d.tail-d.swing,v.scale.y=d.stretch,y.visible=!d.split,y.scale.x*=1+d.squeeze*.46,y.scale.y*=1-d.squeeze,y.scale.z*=1+d.squeeze*.5,n.node.Tie.position.y+=.97*d.squeeze;for(let M of n.shreds)M.visible=d.split&&x<.79;if(!d.split&&(d.dent>.001||n.pressed)){n.pressed=d.dent>.001;for(let{part:M,pos:w,rest:A}of n.skin){for(let R=0;R<A.length;R+=3){let b=A[R],S=A[R+1],I=A[R+2],D=Math.max(0,b*d.nx/.91-S*d.ny/1.07),L=n.pressed?1-d.dent*D**5:1;w.setXYZ(R/3,b*L,S*L,I*L)}w.needsUpdate=!0,!e.limited&&M===n.node.Shell&&M.geometry.computeVertexNormals()}}return}let s=e.flightStart===null?-1:e.elapsed-e.flightStart-Fa[t],r=e.popAt[t],o=r==null?0:e.elapsed-r;if(s<0&&!e.reduced||e.flightStart===null||o>=.91){n.root.visible=!1;return}let a=Math.max(0,s-o);n.Rise.time=e.reduced?2.77:Math.min(a*Y0[t],n.Rise.getClip().duration-1e-5),n.Float.time=e.reduced?0:a%n.Float.getClip().duration,n.Pop.time=Math.min(.909,Math.max(0,o)),n.mixer.update(0),n.node.Inflated.visible=o<.135;for(let f of n.shreds)f.visible=o>.115&&o<.79;let c=n.node.Flight,l=n.node.Drift;ed.copy(l.position).multiply(c.scale).applyQuaternion(c.quaternion).add(c.position);let h=ed.x*n.width/4.2,u=-ed.y*n.width/4.2;i.bubble={dx:h,dy:u},i.style.setProperty("--hit","translate("+h.toFixed(2)+"px,"+u.toFixed(2)+"px) scale("+c.scale.x.toFixed(3)+")")}function td(n,e){if(e===Ku)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),n;if(e===so||e===wa){let t=n.getIndex();if(t===null){let o=[],a=n.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);n.setIndex(o),t=n.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),n}let i=t.count-2,s=[];if(e===so)for(let o=1;o<=i;o++)s.push(t.getX(0)),s.push(t.getX(o)),s.push(t.getX(o+1));else for(let o=0;o<i;o++)o%2===0?(s.push(t.getX(o)),s.push(t.getX(o+1)),s.push(t.getX(o+2))):(s.push(t.getX(o+2)),s.push(t.getX(o+1)),s.push(t.getX(o)));s.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=n.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),n}var Mh=class extends di{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new cd(t)}),this.register(function(t){return new ld(t)}),this.register(function(t){return new yd(t)}),this.register(function(t){return new _d(t)}),this.register(function(t){return new vd(t)}),this.register(function(t){return new ud(t)}),this.register(function(t){return new fd(t)}),this.register(function(t){return new dd(t)}),this.register(function(t){return new pd(t)}),this.register(function(t){return new ad(t)}),this.register(function(t){return new md(t)}),this.register(function(t){return new hd(t)}),this.register(function(t){return new xd(t)}),this.register(function(t){return new gd(t)}),this.register(function(t){return new rd(t)}),this.register(function(t){return new bd(t)}),this.register(function(t){return new Md(t)})}load(e,t,i,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let l=Fi.extractUrlBase(e);o=Fi.resolveURL(l,this.path)}else o=Fi.extractUrlBase(e);this.manager.itemStart(e);let a=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new jr(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},i,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,i,s){let r,o={},a={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===tx){try{o[Qe.KHR_BINARY_GLTF]=new Sd(e)}catch(u){s&&s(u);return}r=JSON.parse(o[Qe.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new Id(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],f=r.extensionsRequired||[];switch(u){case Qe.KHR_MATERIALS_UNLIT:o[u]=new od;break;case Qe.KHR_DRACO_MESH_COMPRESSION:o[u]=new wd(r,this.dracoLoader);break;case Qe.KHR_TEXTURE_TRANSFORM:o[u]=new Td;break;case Qe.KHR_MESH_QUANTIZATION:o[u]=new Ad;break;default:f.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(i,s)}parseAsync(e,t){let i=this;return new Promise(function(s,r){i.parse(e,t,s,r)})}};function xS(){let n={};return{get:function(e){return n[e]},add:function(e,t){n[e]=t},remove:function(e){delete n[e]},removeAll:function(){n={}}}}var Qe={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},rd=class{constructor(e){this.parser=e,this.name=Qe.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let i=0,s=t.length;i<s;i++){let r=t[i];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,i="light:"+e,s=t.cache.get(i);if(s)return s;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,h=new Ue(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],Qt);let u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new as(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Cn(h),l.distance=u;break;case"spot":l=new ga(h),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),_i(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(i,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,i=this.parser,r=i.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return i._getNodeRef(t.cache,a,c)})}},od=class{constructor(){this.name=Qe.KHR_MATERIALS_UNLIT}getMaterialType(){return zt}extendParams(e,t,i){let s=[];e.color=new Ue(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Qt),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(i.assignTexture(e,"map",r.baseColorTexture,Rt))}return Promise.all(s)}},ad=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},cd=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:on}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(i.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(i.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(i.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Ye(a,a)}return Promise.all(r)}},ld=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_DISPERSION}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:on}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},hd=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:on}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(i.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(i.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},ud=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_SHEEN}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:on}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new Ue(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=s.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],Qt)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(i.assignTexture(t,"sheenColorMap",o.sheenColorTexture,Rt)),o.sheenRoughnessTexture!==void 0&&r.push(i.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},fd=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:on}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(i.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},dd=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_VOLUME}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:on}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(i.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new Ue().setRGB(a[0],a[1],a[2],Qt),Promise.all(r)}},pd=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_IOR}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:on}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},md=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_SPECULAR}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:on}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(i.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new Ue().setRGB(a[0],a[1],a[2],Qt),o.specularColorTexture!==void 0&&r.push(i.assignTexture(t,"specularColorMap",o.specularColorTexture,Rt)),Promise.all(r)}},gd=class{constructor(e){this.parser=e,this.name=Qe.EXT_MATERIALS_BUMP}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:on}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(i.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},xd=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:on}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(i.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},yd=class{constructor(e){this.parser=e,this.name=Qe.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,i=t.json,s=i.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},_d=class{constructor(e){this.parser=e,this.name=Qe.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,i=this.parser,s=i.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],c=i.textureLoader;if(a.uri){let l=i.options.manager.getHandler(a.uri);l!==null&&(c=l)}return i.loadTextureImage(e,o.source,c)}},vd=class{constructor(e){this.parser=e,this.name=Qe.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,i=this.parser,s=i.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],c=i.textureLoader;if(a.uri){let l=i.options.manager.getHandler(a.uri);l!==null&&(c=l)}return i.loadTextureImage(e,o.source,c)}},bd=class{constructor(e){this.name=Qe.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,i=t.bufferViews[e];if(i.extensions&&i.extensions[this.name]){let s=i.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let c=s.byteOffset||0,l=s.byteLength||0,h=s.count,u=s.byteStride,f=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,f,s.mode,s.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(d),h,u,f,s.mode,s.filter),d})})}else return null}},Md=class{constructor(e){this.name=Qe.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,i=t.nodes[e];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;let s=t.meshes[i.mesh];for(let l of s.primitives)if(l.mode!==kn.TRIANGLES&&l.mode!==kn.TRIANGLE_STRIP&&l.mode!==kn.TRIANGLE_FAN&&l.mode!==void 0)return null;let o=i.extensions[this.name].attributes,a=[],c={};for(let l in o)a.push(this.parser.getDependency("accessor",o[l]).then(h=>(c[l]=h,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{let h=l.pop(),u=h.isGroup?h.children:[h],f=l[0].count,d=[];for(let g of u){let x=new Ke,m=new H,p=new Nt,y=new H(1,1,1),v=new Ii(g.geometry,g.material,f);for(let _=0;_<f;_++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,_),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,_),c.SCALE&&y.fromBufferAttribute(c.SCALE,_),v.setMatrixAt(_,x.compose(m,p,y));for(let _ in c)if(_==="_COLOR_0"){let M=c[_];v.instanceColor=new os(M.array,M.itemSize,M.normalized)}else _!=="TRANSLATION"&&_!=="ROTATION"&&_!=="SCALE"&&g.geometry.setAttribute(_,c[_]);xt.prototype.copy.call(v,g),this.parser.assignFinalMaterial(v),d.push(v)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}},tx="glTF",Ha=12,$0={JSON:1313821514,BIN:5130562},Sd=class{constructor(e){this.name=Qe.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Ha),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==tx)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-Ha,r=new DataView(e,Ha),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let c=r.getUint32(o,!0);if(o+=4,c===$0.JSON){let l=new Uint8Array(e,Ha+o,a);this.content=i.decode(l)}else if(c===$0.BIN){let l=Ha+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},wd=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Qe.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let i=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(let h in o){let u=Rd[h]||h.toLowerCase();a[u]=o[h]}for(let h in e.attributes){let u=Rd[h]||h.toLowerCase();if(o[h]!==void 0){let f=i.accessors[e.attributes[h]],d=Ao[f.componentType];l[u]=d.name,c[u]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,f){s.decodeDracoFile(h,function(d){for(let g in d.attributes){let x=d.attributes[g],m=c[g];m!==void 0&&(x.normalized=m)}u(d)},a,l,Qt,f)})})}},Td=class{constructor(){this.name=Qe.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Ad=class{constructor(){this.name=Qe.KHR_MESH_QUANTIZATION}},Sh=class extends Li{constructor(e,t,i,s){super(e,t,i,s)}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=i[r+o];return t}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,h=s-t,u=(i-t)/h,f=u*u,d=f*u,g=e*l,x=g-l,m=-2*d+3*f,p=d-f,y=1-m,v=p-f+u;for(let _=0;_!==a;_++){let M=o[x+_+a],w=o[x+_+c]*h,A=o[g+_+a],R=o[g+_]*h;r[_]=y*M+v*w+m*A+p*R}return r}},yS=new Nt,Ed=class extends Sh{interpolate_(e,t,i,s){let r=super.interpolate_(e,t,i,s);return yS.fromArray(r).normalize().toArray(r),r}},kn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Ao={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},j0={9728:$t,9729:jt,9984:hl,9985:Qr,9986:Ys,9987:Kn},Q0={33071:ri,33648:kr,10497:rs},nd={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Rd={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},gs={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},_S={CUBICSPLINE:void 0,LINEAR:Fs,STEP:Us},id={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function vS(n){return n.DefaultMaterial===void 0&&(n.DefaultMaterial=new en({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Yn})),n.DefaultMaterial}function lr(n,e,t){for(let i in t.extensions)n[i]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[i]=t.extensions[i])}function _i(n,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(n.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function bS(n,e,t){let i=!1,s=!1,r=!1;for(let l=0,h=e.length;l<h;l++){let u=e[l];if(u.POSITION!==void 0&&(i=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),i&&s&&r)break}if(!i&&!s&&!r)return Promise.resolve(n);let o=[],a=[],c=[];for(let l=0,h=e.length;l<h;l++){let u=e[l];if(i){let f=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):n.attributes.position;o.push(f)}if(s){let f=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):n.attributes.normal;a.push(f)}if(r){let f=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):n.attributes.color;c.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){let h=l[0],u=l[1],f=l[2];return i&&(n.morphAttributes.position=h),s&&(n.morphAttributes.normal=u),r&&(n.morphAttributes.color=f),n.morphTargetsRelative=!0,n})}function MS(n,e){if(n.updateMorphTargets(),e.weights!==void 0)for(let t=0,i=e.weights.length;t<i;t++)n.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(n.morphTargetInfluences.length===t.length){n.morphTargetDictionary={};for(let i=0,s=t.length;i<s;i++)n.morphTargetDictionary[t[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function SS(n){let e,t=n.extensions&&n.extensions[Qe.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+sd(t.attributes):e=n.indices+":"+sd(n.attributes)+":"+n.mode,n.targets!==void 0)for(let i=0,s=n.targets.length;i<s;i++)e+=":"+sd(n.targets[i]);return e}function sd(n){let e="",t=Object.keys(n).sort();for(let i=0,s=t.length;i<s;i++)e+=t[i]+":"+n[t[i]]+";";return e}function Cd(n){switch(n){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function wS(n){return n.search(/\.jpe?g($|\?)/i)>0||n.search(/^data\:image\/jpeg/)===0?"image/jpeg":n.search(/\.webp($|\?)/i)>0||n.search(/^data\:image\/webp/)===0?"image/webp":n.search(/\.ktx2($|\?)/i)>0||n.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var TS=new Ke,Id=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new xS,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let i=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;i=/^((?!chrome|android).)*safari/i.test(a)===!0;let c=a.match(/Version\/(\d+)/);s=i&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||i&&s<17||r&&o<98?this.textureLoader=new da(this.options.manager):this.textureLoader=new xa(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new jr(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let i=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:i,userData:{}};return lr(r,a,s),_i(a,s),Promise.all(i._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(let c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],i=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(i[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,i){if(e.refs[t]<=1)return i;let s=i.clone(),r=(o,a)=>{let c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(let[l,h]of o.children.entries())r(h,a.children[l])};return r(i,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let i=0;i<t.length;i++){let s=e(t[i]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let i=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&i.push(r)}return i}getDependency(e,t){let i=e+":"+t,s=this.cache.get(i);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(i,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let i=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return i.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],i=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Qe.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){i.load(Fi.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(i){let s=t.byteLength||0,r=t.byteOffset||0;return i.slice(r,r+s)})}loadAccessor(e){let t=this,i=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=nd[s.type],a=Ao[s.componentType],c=s.normalized===!0,l=new a(s.count*o);return Promise.resolve(new Pt(l,o,c))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],c=nd[s.type],l=Ao[s.componentType],h=l.BYTES_PER_ELEMENT,u=h*c,f=s.byteOffset||0,d=s.bufferView!==void 0?i.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0,x,m;if(d&&d!==u){let p=Math.floor(f/d),y="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count,v=t.cache.get(y);v||(x=new l(a,p*d,s.count*d/h),v=new Xr(x,d/h),t.cache.add(y,v)),m=new qr(v,c,f%d/h,g)}else a===null?x=new l(s.count*c):x=new l(a,f,s.count*c),m=new Pt(x,c,g);if(s.sparse!==void 0){let p=nd.SCALAR,y=Ao[s.sparse.indices.componentType],v=s.sparse.indices.byteOffset||0,_=s.sparse.values.byteOffset||0,M=new y(o[1],v,s.sparse.count*p),w=new l(o[2],_,s.sparse.count*c);a!==null&&(m=new Pt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let A=0,R=M.length;A<R;A++){let b=M[A];if(m.setX(b,w[A*c]),c>=2&&m.setY(b,w[A*c+1]),c>=3&&m.setZ(b,w[A*c+2]),c>=4&&m.setW(b,w[A*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){let t=this.json,i=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let c=i.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,i){let s=this,r=this.json,o=r.textures[e],a=r.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,i).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let f=(r.samplers||{})[o.sampler]||{};return h.magFilter=j0[f.magFilter]||jt,h.minFilter=j0[f.minFilter]||Kn,h.wrapS=Q0[f.wrapS]||rs,h.wrapT=Q0[f.wrapT]||rs,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==$t&&h.minFilter!==jt,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let i=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let o=s.images[e],a=self.URL||self.webkitURL,c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=i.getDependency("bufferView",o.bufferView).then(function(u){l=!0;let f=new Blob([u],{type:o.mimeType});return c=a.createObjectURL(f),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(c).then(function(u){return new Promise(function(f,d){let g=f;t.isImageBitmapLoader===!0&&(g=function(x){let m=new kt(x);m.needsUpdate=!0,f(m)}),t.load(Fi.resolveURL(u,r.path),g,void 0,d)})}).then(function(u){return l===!0&&a.revokeObjectURL(c),_i(u,o),u.userData.mimeType=o.mimeType||wS(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),u});return this.sourceCache[e]=h,h}assignTexture(e,t,i,s){let r=this;return this.getDependency("texture",i.index).then(function(o){if(!o)return null;if(i.texCoord!==void 0&&i.texCoord>0&&(o=o.clone(),o.channel=i.texCoord),r.extensions[Qe.KHR_TEXTURE_TRANSFORM]){let a=i.extensions!==void 0?i.extensions[Qe.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let c=r.associations.get(o);o=r.extensions[Qe.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,i=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+i.uuid,c=this.cache.get(a);c||(c=new Jr,dn.prototype.copy.call(c,i),c.color.copy(i.color),c.map=i.map,c.sizeAttenuation=!1,this.cache.add(a,c)),i=c}else if(e.isLine){let a="LineBasicMaterial:"+i.uuid,c=this.cache.get(a);c||(c=new Kr,dn.prototype.copy.call(c,i),c.color.copy(i.color),c.map=i.map,this.cache.add(a,c)),i=c}if(s||r||o){let a="ClonedMaterial:"+i.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=i.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(i))),i=c}e.material=i}getMaterialType(){return en}loadMaterial(e){let t=this,i=this.json,s=this.extensions,r=i.materials[e],o,a={},c=r.extensions||{},l=[];if(c[Qe.KHR_MATERIALS_UNLIT]){let u=s[Qe.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),l.push(u.extendParams(a,r,t))}else{let u=r.pbrMetallicRoughness||{};if(a.color=new Ue(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let f=u.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],Qt),a.opacity=f[3]}u.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",u.baseColorTexture,Rt)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=_n);let h=r.alphaMode||id.OPAQUE;if(h===id.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===id.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==zt&&(l.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new Ye(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==zt&&(l.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==zt){let u=r.emissiveFactor;a.emissive=new Ue().setRGB(u[0],u[1],u[2],Qt)}return r.emissiveTexture!==void 0&&o!==zt&&l.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,Rt)),Promise.all(l).then(function(){let u=new o(a);return r.name&&(u.name=r.name),_i(u,r),t.associations.set(u,{materials:e}),r.extensions&&lr(s,u,r),u})}createUniqueName(e){let t=gt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,i=this.extensions,s=this.primitiveCache;function r(a){return i[Qe.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return ex(c,a,t)})}let o=[];for(let a=0,c=e.length;a<c;a++){let l=e[a],h=SS(l),u=s[h];if(u)o.push(u.promise);else{let f;l.extensions&&l.extensions[Qe.KHR_DRACO_MESH_COMPRESSION]?f=r(l):f=ex(new Yt,l,t),s[h]={primitive:l,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){let t=this,i=this.json,s=this.extensions,r=i.meshes[e],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){let h=o[c].material===void 0?vS(this.cache):this.getDependency("material",o[c].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(c){let l=c.slice(0,c.length-1),h=c[c.length-1],u=[];for(let d=0,g=h.length;d<g;d++){let x=h[d],m=o[d],p,y=l[d];if(m.mode===kn.TRIANGLES||m.mode===kn.TRIANGLE_STRIP||m.mode===kn.TRIANGLE_FAN||m.mode===void 0)p=r.isSkinnedMesh===!0?new ta(x,y):new $e(x,y),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===kn.TRIANGLE_STRIP?p.geometry=td(p.geometry,wa):m.mode===kn.TRIANGLE_FAN&&(p.geometry=td(p.geometry,so));else if(m.mode===kn.LINES)p=new ia(x,y);else if(m.mode===kn.LINE_STRIP)p=new Hs(x,y);else if(m.mode===kn.LINE_LOOP)p=new sa(x,y);else if(m.mode===kn.POINTS)p=new ra(x,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&MS(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),_i(p,r),m.extensions&&lr(s,p,m),t.assignFinalMaterial(p),u.push(p)}for(let d=0,g=u.length;d<g;d++)t.associations.set(u[d],{meshes:e,primitives:d});if(u.length===1)return r.extensions&&lr(s,u[0],r),u[0];let f=new Tt;r.extensions&&lr(s,f,r),t.associations.set(f,{meshes:e});for(let d=0,g=u.length;d<g;d++)f.add(u[d]);return f})}loadCamera(e){let t,i=this.json.cameras[e],s=i[i.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return i.type==="perspective"?t=new qt(ef.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):i.type==="orthographic"&&(t=new Ui(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),i.name&&(t.name=this.createUniqueName(i.name)),_i(t,i),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],i=[];for(let s=0,r=t.joints.length;s<r;s++)i.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?i.push(this.getDependency("accessor",t.inverseBindMatrices)):i.push(null),Promise.all(i).then(function(s){let r=s.pop(),o=s,a=[],c=[];for(let l=0,h=o.length;l<h;l++){let u=o[l];if(u){a.push(u);let f=new Ke;r!==null&&f.fromArray(r.array,l*16),c.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new na(a,c)})}loadAnimation(e){let t=this.json,i=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],c=[],l=[],h=[];for(let u=0,f=s.channels.length;u<f;u++){let d=s.channels[u],g=s.samplers[d.sampler],x=d.target,m=x.node,p=s.parameters!==void 0?s.parameters[g.input]:g.input,y=s.parameters!==void 0?s.parameters[g.output]:g.output;x.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",y)),l.push(g),h.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(u){let f=u[0],d=u[1],g=u[2],x=u[3],m=u[4],p=[];for(let v=0,_=f.length;v<_;v++){let M=f[v],w=d[v],A=g[v],R=x[v],b=m[v];if(M===void 0)continue;M.updateMatrix&&M.updateMatrix();let S=i._createAnimationTracks(M,w,A,R,b);if(S)for(let I=0;I<S.length;I++)p.push(S[I])}let y=new Gs(r,void 0,p);return _i(y,s),y})}createNodeMesh(e){let t=this.json,i=this,s=t.nodes[e];return s.mesh===void 0?null:i.getDependency("mesh",s.mesh).then(function(r){let o=i._getNodeRef(i.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=s.weights.length;c<l;c++)a.morphTargetInfluences[c]=s.weights[c]}),o})}loadNode(e){let t=this.json,i=this,s=t.nodes[e],r=i._loadNodeShallow(e),o=[],a=s.children||[];for(let l=0,h=a.length;l<h;l++)o.push(i.getDependency("node",a[l]));let c=s.skin===void 0?Promise.resolve(null):i.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){let h=l[0],u=l[1],f=l[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,TS)});for(let d=0,g=u.length;d<g;d++)h.add(u[d]);return h})}_loadNodeShallow(e){let t=this.json,i=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let h;if(r.isBone===!0?h=new Yr:l.length>1?h=new Tt:l.length===1?h=l[0]:h=new xt,h!==l[0])for(let u=0,f=l.length;u<f;u++)h.add(l[u]);if(r.name&&(h.userData.name=r.name,h.name=o),_i(h,r),r.extensions&&lr(i,h,r),r.matrix!==void 0){let u=new Ke;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!s.associations.has(h))s.associations.set(h,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let u=s.associations.get(h);s.associations.set(h,{...u})}return s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,i=this.json.scenes[e],s=this,r=new Tt;i.name&&(r.name=s.createUniqueName(i.name)),_i(r,i),i.extensions&&lr(t,r,i);let o=i.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(s.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let h=0,u=c.length;h<u;h++)r.add(c[h]);let l=h=>{let u=new Map;for(let[f,d]of s.associations)(f instanceof dn||f instanceof kt)&&u.set(f,d);return h.traverse(f=>{let d=s.associations.get(f);d!=null&&u.set(f,d)}),u};return s.associations=l(r),r})}_createAnimationTracks(e,t,i,s,r){let o=[],a=e.name?e.name:e.uuid,c=[];gs[r.path]===gs.weights?e.traverse(function(f){f.morphTargetInfluences&&c.push(f.name?f.name:f.uuid)}):c.push(a);let l;switch(gs[r.path]){case gs.weights:l=hi;break;case gs.rotation:l=ui;break;case gs.translation:case gs.scale:l=fi;break;default:switch(i.itemSize){case 1:l=hi;break;case 2:case 3:default:l=fi;break}break}let h=s.interpolation!==void 0?_S[s.interpolation]:Fs,u=this._getArrayFromAccessor(i);for(let f=0,d=c.length;f<d;f++){let g=new l(c[f]+"."+gs[r.path],t.array,u,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let i=Cd(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*i;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(i){let s=this instanceof ui?Ed:Sh;return new s(this.times,this.values,this.getValueSize()/3,i)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function AS(n,e,t){let i=e.attributes,s=new Rn;if(i.POSITION!==void 0){let a=t.json.accessors[i.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(s.set(new H(c[0],c[1],c[2]),new H(l[0],l[1],l[2])),a.normalized){let h=Cd(Ao[a.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new H,c=new H;for(let l=0,h=r.length;l<h;l++){let u=r[l];if(u.POSITION!==void 0){let f=t.json.accessors[u.POSITION],d=f.min,g=f.max;if(d!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(d[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(d[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(d[2]),Math.abs(g[2]))),f.normalized){let x=Cd(Ao[f.componentType]);c.multiplyScalar(x)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}n.boundingBox=s;let o=new xn;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,n.boundingSphere=o}function ex(n,e,t){let i=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(c){n.setAttribute(a,c)})}for(let o in i){let a=Rd[o]||o.toLowerCase();a in n.attributes||s.push(r(i[o],a))}if(e.indices!==void 0&&!n.index){let o=t.getDependency("accessor",e.indices).then(function(a){n.setIndex(a)});s.push(o)}return nt.workingColorSpace!==Qt&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${nt.workingColorSpace}" not supported.`),_i(n,e),AS(n,e,t),Promise.all(s).then(function(){return e.targets!==void 0?bS(n,e.targets,t):n})}var wh=class extends ks{constructor(){super();let e=new li;e.deleteAttribute("uv");let t=new en({side:tn}),i=new en,s=new Cn(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new $e(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new Ii(e,i,6),a=new xt;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let c=new $e(e,Eo(50));c.position.set(-16.116,14.37,8.208),c.scale.set(.1,2.428,2.739),this.add(c);let l=new $e(e,Eo(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(.1,2.425,2.751),this.add(l);let h=new $e(e,Eo(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let u=new $e(e,Eo(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let f=new $e(e,Eo(20));f.position.set(3.235,11.486,-12.541),f.scale.set(2.5,2,.1),this.add(f);let d=new $e(e,Eo(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Eo(n){return new ha({color:0,emissive:16777215,emissiveIntensity:n})}var{PI:Ah,sin:Bt,cos:Th,max:Eh,min:nx}=Math,Pd=n=>Eh(0,nx(1,n)),ES={desk:[4.4,.72],flower:[2,0],camera:[3.8,0],butterfly:[2.42,0],posy:[2.42,0],cake:[4.1,1.19],lock:[3.22,.41],heart:[2.4,-.046],star:[2.1,0],balloon:[4.2,-.758],mochi:[2.42,1],cocoa:[2.42,1],envelope:[2.42,0]};function RS(n){let e=new en({color:16775399,roughness:.73}),t=new en({color:n.name==="mochi"?16471936:15968813,roughness:.38}),i=new Tt,s=n.name==="mochi"?1:-1,r=new $e(new $r(.34,.31,.245,28),e);i.add(r);let o=new $e(new $r(.329,.324,.057,28),t);o.position.y=-.04,i.add(o);let a=new Vs(1,13,9);function c(l,h,u,f,d,g,x){let m=new $e(a,e);m.scale.set(d,g,x),m.position.set(h,u,f),l.add(m)}for(let l=-1;l<=1;l++)c(i,l*.235,.194+.078*(1-Math.abs(l)),0,.229,.2,.315);i.position.set(-s*.065,.932,.044),i.rotation.z=s*.105,n.node.Head.add(i),n.hat=i,n.icing=new Tt,c(n.icing,-.037,.401,.618,.079,.057,.055),c(n.icing,-.077,.37,.603,.038,.06,.051),c(n.icing,-.11,.319,.577,.022,.02,.016),n.node.Head.add(n.icing)}function CS(n,e,t){let{name:i,root:s,node:r}=n;if(i==="lock"){let o=e.lockCue||Df(5,e.opening),a=1-o.reach,c=.115*Bt(t*2.8)+.062*Th(t*1.4)+.19*o.lift*Bt(t*15);r.WingL.rotation.z=-c,r.WingR.rotation.z=c,r.WingL.rotation.y=.12+.08*Bt(t*3),r.WingR.rotation.y=-r.WingL.rotation.y,r.Shackle.position.y=.55+.39*o.lift,r.Shackle.rotation.y=o.hinge*1.52;for(let l of[-1,1]){let h=l>0?r.East:r.West;h.position.set(l*2.03*o.split,.119*Bt(o.split*Ah),0),h.rotation.set(0,-l*o.split*.94,l*o.split*.172)}if(s.rotation.set((.044+.115*e.py)*a,(-.092+.092*Bt(t*.8)+e.px*.255)*a,(-.04+.026*Bt(t))*a),s.scale.multiplyScalar(Eh(1e-4,o.arrive)*(1+.087*Bt(o.lift*Ah)+1.4*o.split)),r.Locket.visible=e.opening<3.18,n.gloss){n.gloss.position.set(e.px*1.16,e.py*-1.12+.34,1.3);let l=s.scale.x;n.gloss.distance=3*l,n.gloss.intensity=(.44+o.lift*1.25)*l**1.55}if(e.key&&n.goldKey){let l=e.key;n.goldKey.visible=l.opacity>.005&&o.walk>0,n.goldKey.position.set(l.x-innerWidth/2,innerHeight/2-l.y,l.depth),n.goldKey.rotation.set(l.twist,l.pitch,-l.angle,"ZYX"),n.goldKey.scale.setScalar(l.length*l.opacity)}else r.Key.visible=!1}else if(i==="flower")n.el.dataset.promise?(n.model.grow({open:e.promiseOpen??0,time:t}),s.rotation.set(.19,.13*Bt(t*.9),-.11),s.position.z=170):n.model.grow(e.blooms?.[n.el.dataset.flower]);else if(i==="desk"){let o=t-(e.featherAt??-3),a=e.reduced?0:.055*Bt(t*1.23)+.18*Bt(o*12)*Math.exp(-Eh(0,o)*4);r.Quill.rotation.z=a,s.rotation.x=Math.atan(.3),s.position.z=-n.width*.42;let c=n.width/4.4;n.lamp.distance=2.96*c,n.lamp.intensity=(.61+.047*Bt(t*10)+.033*Bt(t*17))*c*c}else if(i==="butterfly"){let{bank:o=-.47,flap:a=.46,lag:c=.04,lift:l=0}=e.wings?.[n.el.dataset.fly]||{};s.rotation.set(-.16-l*.39,.15*Th(o*3),-o),s.position.z=120+l*48,s.scale.multiplyScalar(1+.19*l),r.Left.rotation.y=a,r.Right.rotation.y=-a,r.LowerLeft.rotation.y=r.LowerRight.rotation.y=-c}else if(i==="posy")s.rotation.set(.04,.1*Th(t),.35*Bt(t*.65+n.index));else if(i==="camera"){let{rest:o=1,press:a=0,move:c=0,wheel:l=0,focus:h=0,aperture:u=.59,flash:f=0}=e.camera||{};s.rotation.set(.015+.08*o,.18*Bt(t*.79)*o,-.03*o),r.Release.position.z=.746-.055*a,r.Bellows.position.z=.315*c,r.Bellows.scale.set(1+.087*c,1+.087*c,1),r.FocusWheel.rotation.z=.13*Bt(t*.81)*o+l;for(let d=0;d<8;d++)r["Leaf"+d].rotation.z=d*Ah/4-u;n.meter||(n.meter=r.LED.material=r.LED.material.clone(),n.bulb=r.Strobe.material=r.Strobe.material.clone(),n.meter.emissive.set(1572820),n.bulb.emissive.set(16771780)),n.meter.emissiveIntensity=h*2,n.bulb.emissiveIntensity=f*3}else if(i==="mochi"||i==="cocoa")_0(n,e,t);else if(i==="cake")W0(n,e,t);else if(i==="heart"&&n.el.classList.contains("crystal"))s.rotation.set(.08,.65*Bt(t*.69),.05*Bt(t)),s.scale.multiplyScalar(1+.072*Eh(0,Bt(4*t))**4);else if(i==="balloon")J0(n,e);else if(i==="envelope"){let o=e.letterPose;r.Flap.rotation.x=0,o?(s.position.set(o.x-window.innerWidth*.5,window.innerHeight*.5-o.y,0),s.scale.setScalar(o.size/n.size),s.rotation.set(o.xAngle,o.yAngle,-o.zAngle)):s.rotation.set(.12,-.15*Bt(t*1.8),-.09)}else s.rotation.set(.12,.4*Bt(t*.87+n.index),n.tilt+.046*Th(t+n.index))}function ix(n){let e=document.querySelector("#scene"),t,i=new ks,s=new Ui(-1,1,1,-1,1,6500);s.position.z=3050;try{t=new $l({canvas:e,antialias:!n.limited,alpha:!0,powerPreference:"low-power"})}catch{return e.hidden=!0,null}let r=new co(t),o=new wh;i.environment=r.fromScene(o,.015).texture,r.dispose(),o.dispose(),i.environmentIntensity=.58;let a=new as(16773608,1.55),c=new as(16770508,1.54);a.position.set(-4,6,5),c.position.set(4,2,-4);let l=new pa(16775927,16767963,1.27);i.add(a,c,l);let h,u,f,d;function g(){h=innerWidth,u=innerHeight,f=s0(h,u,devicePixelRatio,n.limited),d=r0(f),Object.assign(s,{left:-h/2,right:h/2,top:u/2,bottom:-u/2}),s.updateProjectionMatrix(),t.setPixelRatio(f),t.setSize(h,u,!1)}g();let x=new Mh,m=new Map,p=[],y=P=>(m.has(P)||m.set(P,x.loadAsync(ln("models/"+P+".glb")).then(V=>(V.scene.animations=V.animations,V.scene))),m.get(P)),v=A0(i,n),_=new H,M,w,A,R=[];function b(){if(!w||!A||w.mini)return;let P=w.mini=A.clone();P.visible=!1,w.node.Bear.add(P)}let S=!0;e.addEventListener("webglcontextlost",P=>{P.preventDefault(),S=!1,document.querySelectorAll(".printed").forEach(V=>V.classList.remove("printed")),p.forEach(V=>V.el.classList.remove("live")),e.hidden=!0}),e.addEventListener("webglcontextrestored",()=>{S=!0,e.hidden=!1,p.forEach(P=>P.el.classList.add("live"))});async function I(P,V){let B=P.dataset.art;B==="balloon"&&(V=[...document.querySelectorAll(".ball span")].indexOf(P));let q=B==="flower"?null:await y(B==="balloon"?Z0[V]:B),ie=B==="flower"?q0(P.dataset.promise?3:+P.dataset.flower,n.limited):q.clone(),pe=new Tt,me={},[Ce,Xe]=ES[B],Ge=parseFloat(getComputedStyle(P).getPropertyValue("--tilt")||0)*Ah/180;ie.position.y=-Xe,pe.add(ie),pe.visible=!1;let Q={name:B,el:P,model:ie,root:pe,node:me,size:Ce,index:V,tilt:Ge,slices:[]};ie.traverse(ee=>{if(ee.name&&(me[ee.name]=ee),ee.name.startsWith("Slice")&&ee.parent===ie&&(ee.userData.baseY=ee.position.y,Q.slices.push(ee)),ee.isMesh){if(B==="heart"&&P.classList.contains("crystal")&&(ee.material=new on({color:16726901,metalness:.48,roughness:.14,emissive:10159406,emissiveIntensity:.52,clearcoat:1,clearcoatRoughness:.07,iridescence:.32,iridescenceThicknessRange:[200,480]})),B==="butterfly"&&P.dataset.fly==="1"&&ee.geometry.attributes.color){let he=ee.geometry=ee.geometry.clone(),Ae=he.attributes.color;for(let ue=0;ue<Ae.count;ue++){let Ie=Ae.getX(ue),et=Ae.getZ(ue);et>Ie*1.6&&Ae.setXYZ(ue,nx(1,et*1.32),Ae.getY(ue)*.87,Ie+.018)}}ee.material?.metalness>.6&&(ee.material.envMapIntensity=1.86),B==="lock"&&["Enamel","Lacquer"].includes(ee.material.name)&&(ee.material.envMapIntensity=.94)}}),B==="lock"&&(Q.goldKey=me.Key,Q.goldKey.visible=!1,i.add(Q.goldKey),Q.gloss=new Cn(16772297,.52,3,1.55),ie.add(Q.gloss)),B==="desk"&&(Q.lamp=new Cn(16752960,0,1,2),Q.lamp.position.set(-1.45,1.56,.06),ie.add(Q.lamp)),B==="balloon"&&K0(Q),(B==="mochi"||B==="cocoa")&&RS(Q),i.add(pe),p.push(Q),Q.activate=!0,B==="cocoa"&&(w=Q),B==="camera"&&(A=q),b(),B==="cake"&&(M=Q),(B==="cocoa"||B==="mochi")&&R.push(Q),M&&k0(M,R)}let D=new WeakSet,L=new WeakSet,k=new IntersectionObserver(P=>{for(let{target:V,isIntersecting:B}of P){if(!B){D.delete(V);continue}D.add(V),!L.has(V)&&(L.add(V),I(V,p.length).catch(q=>console.warn("Using rendered artwork",V.dataset.art,q)))}},{rootMargin:n.limited?"15% 0px":"38% 0px"});document.querySelectorAll("[data-art]").forEach(P=>k.observe(P));let O=0;return(P,V)=>{if(!S)return;(h!==innerWidth||u!==innerHeight)&&g();let B=O&&!n.reduced?d(V-O,n.frameInterval||16):f;B!==f&&(f=B,t.setPixelRatio(f),document.body.classList.toggle("economy",n.limited||f<=1)),O=V;for(let q of p){let{el:ie,root:pe}=q;if(q.goldKey&&(q.goldKey.visible=!1),!D.has(ie)&&!(q.name==="envelope"&&n.letterPose)||n.charmScale<.012&&ie.classList.contains("trinket")||q.name==="heart"&&ie.classList.contains("crystal")&&!n.albumUnlocked){pe.visible=!1;continue}let me=ie.getBoundingClientRect();if(pe.visible=me.width>0&&me.top<u+45&&me.bottom>-45&&!ie.parentElement.classList.contains("burst"),q.name==="envelope"&&(pe.visible=!1),n.overPool&&(pe.visible=q.name==="envelope"&&!!n.letterPose&&!n.keepWish),!!pe.visible){if(q.activate&&(ie.classList.add("live"),q.activate=!1),q.width=me.width,pe.position.set(me.left+me.width/2-h/2,u/2-me.top-me.height/2,0),pe.scale.setScalar(me.width/q.size),CS(q,n,P),n.chapter==="balloons"&&n.cast?.[q.name]?.action==="catch"){let Ce=q.name==="mochi"?1:-1;(Ce===1?q.node.ArmR:q.node.ArmL).localToWorld(_.set(Ce*.147,-.274,.168)),n.cast[q.name].paw={x:_.x+h/2,y:u/2-_.y}}ie.classList.contains("trinket")&&pe.scale.multiplyScalar(n.charmScale??1)}}X0(i,a,c,l,R,n),M?.focus&&n.chapter==="cake"&&z0(M,R,n),v(h,u,p.some(q=>q.name==="heart"&&q.el.classList.contains("crystal")&&q.root.visible)),t.render(i,s)}}function Va(n){return new Promise((e,t)=>{let i=new Image;i.onload=()=>e(i),i.onerror=t,i.src=ln(n)})}async function Ld(n,e,t,i){if(!i.dataset.working){i.dataset.working="true",i.textContent="Making your card\u2026";try{let[s,r,o,a,c]=await Promise.all([Va("mobile.webp"),Va(n),Va("stills/mochi.webp"),Va("stills/cocoa.webp"),Va("stills/heart.webp"),document.fonts.load("700 178px Corinthia"),document.fonts.load("44px Delius")]),l=document.createElement("canvas");l.width=1200,l.height=1660;let h=l.getContext("2d");h.drawImage(s,0,0,1200,1660),h.fillStyle="#fff8ed30",h.fillRect(0,0,1200,1660),h.strokeStyle="#fff6d8",h.lineWidth=4,h.beginPath(),h.roundRect(35,35,1130,1590,55),h.stroke(),h.fillStyle="#9b2654",h.textAlign="center",h.font="44px Delius",h.fillText("Happy Birthday",600,135),h.font="700 182px Corinthia",h.fillText("Bhargavi",600,273,975);for(let M of[337,863])h.drawImage(c,M-24,91,48,48);let u=724,f=785,d=(1200-u)/2,g=365;h.save(),h.translate(600,g+f/2),h.rotate(-.04),h.translate(-600,-g-f/2),h.shadowColor="#951c4b55",h.shadowBlur=46,h.shadowOffsetY=21,h.fillStyle="#fff9ef",h.fillRect(d-26,g-26,u+52,f+68),h.shadowColor="transparent",h.strokeStyle="#f4c282",h.lineWidth=3,h.strokeRect(d-15,g-15,u+30,f+30);let x=Math.max(u/r.naturalWidth,f/r.naturalHeight),m=u/x,p=f/x;h.drawImage(r,(r.naturalWidth-m)*.5,(r.naturalHeight-p)*.3,m,p,d,g,u,f),h.restore(),h.drawImage(o,45,960,310,310),h.drawImage(a,846,960,310,310),h.fillStyle="#682139",h.font="43px Delius";let y=[""];for(let M of e.trim().split(/\s+/)){let w=(y.at(-1)+" "+M).trim();h.measureText(w).width>930&&y.at(-1)?y.push(M):y[y.length-1]=w}y.forEach((M,w)=>h.fillText(M,600,1354+(w-(y.length-1)/2)*53,960)),h.font="700 89px Corinthia",h.fillStyle="#9b2254",h.fillText(t,600,1537,902);let v=await new Promise(M=>l.toBlob(M,"image/jpeg",.95));if(!v)throw Error();let _=document.createElement("a");_.download="Bhargavi-birthday-card.jpg",_.href=URL.createObjectURL(v),_.textContent="Download your card",i.replaceChildren(_),_.click(),setTimeout(()=>URL.revokeObjectURL(_.href),12e4)}catch{i.textContent="Couldn\u2019t make the card. Try again once your photo loads."}finally{delete i.dataset.working}}}var qa={};Nx(qa,{chapter:()=>Ph,context:()=>Ro,detector:()=>sx,dive:()=>Od,duck:()=>hr,fx:()=>nn,kindle:()=>Wa,listen:()=>Bd,quietCake:()=>Ga,setSound:()=>Xa,wickTone:()=>Fd,yearNotes:()=>kd,yearPitch:()=>rx});var ot,ys,vn,Dd,Nd=0,hn=!1,_s=!1,Ud=!1,xs,Rh=new Map;function Ro(){return ot||(ot=new(window.AudioContext||window.webkitAudioContext),ys=ot.createGain(),ys.gain.value=0,ys.connect(ot.destination)),ot.state!=="running"&&ot.resume().catch(()=>{}),ot}function ni(n){return Rh.has(n)||Rh.set(n,fetch(ln("audio/"+n+".mp3")).then(e=>e.arrayBuffer()).then(e=>ot.decodeAudioData(e)).catch(()=>(Rh.delete(n),null))),Rh.get(n)}function Ih(n,e,t=!1,i=0){let s=ot.createBufferSource(),r=ot.createGain();return s.buffer=n,s.loop=t,r.gain.value=e,s.connect(r),r.connect(ys),s.start(0,i),{node:s,level:r.gain}}async function nn(n,e=1){if(!hn||_s)return;let t=await ni(n);hn&&t&&!_s&&(Ih(t,["pop","puff"].includes(n)?.4:.55).node.playbackRate.value=e)}async function Ph(n){if(n==="snapshot"&&(hn&&ni("shutter"),n="portrait"),n!=="cake"&&Ga(!1),Dd===n&&vn)return;Dd=n;let e=++Nd;if(!hn)return;n==="balloons"&&ni("pop"),n==="cake"&&(ni("fire"),ni("thump")),n==="wish"&&(ni("dive"),ni("finale"));let t=await ni(n);!t||e!==Nd||!hn||(vn&&(vn.level.setTargetAtTime(0,ot.currentTime,.19),vn.node.stop(ot.currentTime+1)),vn=Ih(t,0,!0),vn.theme=n,vn.level.setTargetAtTime(Ud&&n==="cake"?.087:.31,ot.currentTime,.31))}function Ga(n){Ud!==n&&(Ud=n,vn?.theme==="cake"&&vn.level.setTargetAtTime(n?.087:.31,ot.currentTime,n?.35:.57))}function Wa(n){if(!hn||_s||n<0||n>=1.69){xs?.track&&(xs.track.level.setTargetAtTime(0,ot.currentTime,.025),xs.track.node.stop(ot.currentTime+.13)),xs=null;return}if(xs)xs.offset=n;else{let e=xs={offset:n};ni("fire").then(t=>{xs===e&&hn&&t&&e.offset<t.duration&&(e.track=Ih(t,.47,!1,e.offset))})}}function Fd(n){if(!hn||_s||!ot?.createOscillator)return;let e=ot.currentTime,t=ot.createOscillator(),i=ot.createGain();t.frequency.value=[587.33,659.25,880,1046.5][n],i.gain.setValueAtTime(0,e),i.gain.linearRampToValueAtTime(.042,e+.009),i.gain.exponentialRampToValueAtTime(1e-4,e+.62),t.connect(i),i.connect(ys),t.onended=()=>{t.disconnect(),i.disconnect()},t.start(e),t.stop(e+.65)}function Od(){if(!hn||_s)return;let n,e=!1,t=vn,i=ot.currentTime;return t?.level.setTargetAtTime(.052,i,.31),ni("dive").then(s=>{if(e||!s||!hn)return;let r=ot.currentTime-i;r>=s.duration||(n=Ih(s,.49,!1,r))}),()=>{e=!0,n&&(n.level.setTargetAtTime(0,ot.currentTime,.045),n.node.stop(ot.currentTime+.21)),vn===t&&t?.level.setTargetAtTime(.31,ot.currentTime,.18)}}function Xa(n){if(hn=n,hn)try{Ro(),Ph(Dd||"lock"),ni("unlock")}catch{hn=!1,n=!1}else Nd++,Wa(-1),vn&&(vn.node.stop(ot.currentTime+.18),vn=null);hr(_s);let e=document.querySelector(".audio");e.setAttribute("aria-pressed",n),e.setAttribute("aria-label",n?"Turn sound off":"Turn sound on"),e.querySelector("span").textContent=n?"Sound on":"Sound off"}function hr(n){_s=n,ys&&ys.gain.setTargetAtTime(hn&&!n?1:0,ot.currentTime,.045)}document.addEventListener("visibilitychange",()=>{ot&&(document.hidden?ot.suspend().catch(()=>{}):hn&&ot.resume().catch(()=>{}))});function sx(n){let e,t=0,i=0,s;return(r,o)=>{e??=o;let a=Math.min(o-(s??o),60);s=o;let c=0;for(let d of r)c+=d*d;let l=Math.sqrt(c/r.length);if(o-e<410)return t=t*.86+l*.14,n?.(0,!0),!1;let h=Math.min(t,.064),u=Math.max(.032,Math.min(h*2.5,.14));return n?.(Math.min(1,Math.max(0,(l-h*1.12)/(u*1.4-h))),!1),i=l>u?i+a:Math.max(0,i-a*1.5),i>185}}function Bd({ready:n,level:e,blown:t,failed:i}){let s=!0,r,o,a,c;function l(){s&&(s=!1,clearTimeout(c),cancelAnimationFrame(a),o?.disconnect(),r?.getTracks().forEach(f=>f.stop()),hr(!1))}function h(){s&&(l(),i())}async function u(){hr(!0),c=setTimeout(h,18e3);let f=Ro(),d=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:!1,noiseSuppression:!1,autoGainControl:!1}});if(!s){d.getTracks().forEach(y=>y.stop());return}r=d;let g=f.createAnalyser();g.fftSize=1024;let x=new Float32Array(g.fftSize),m=sx(e);o=f.createMediaStreamSource(d),o.connect(g),d.getTracks().forEach(y=>y.addEventListener("ended",h)),n();function p(y){if(s){try{g.getFloatTimeDomainData(x)}catch{return h()}if(m(x,y)){l(),t();return}a=requestAnimationFrame(p)}}a=requestAnimationFrame(p)}return u().catch(h),l}var IS=[0,2,4,7,9,12,14,16,19,21];function rx(n){return 261.6256*2**((n.erase?[-7,-3,0,4][n.index]:IS[n.tone])/12)}var Ch=new Set;function kd(n){if(!hn||_s||!ot?.createOscillator)return;Ro();let e=ot.currentTime;for(let t of Ch)t.at>e&&(t.osc.stop(e),Ch.delete(t));n.forEach((t,i)=>{let s=e+i*.094,r=t.erase?.037:.076,o=t.erase?.29:.79;for(let a of[1,2.009]){let c=ot.createOscillator(),l=ot.createGain(),h={osc:c,at:s};c.type="sine",c.frequency.setValueAtTime(rx(t)*a,s),l.gain.setValueAtTime(0,s),l.gain.linearRampToValueAtTime(r*(a===1?1:.214),s+.012),l.gain.exponentialRampToValueAtTime(1e-4,s+o/a),c.connect(l),l.connect(ys),c.onended=()=>{Ch.delete(h),c.disconnect(),l.disconnect()},Ch.add(h),c.start(s),c.stop(s+o+.02)}})}var ne=n=>document.querySelector(n),Zi=n=>[...document.querySelectorAll(n)],ct=matchMedia("(prefers-reduced-motion: reduce)").matches,Zt=(n,e,t)=>{let i=document.createElement(n);return e&&(i.className=e),t&&(i.textContent=t),i},gr=(n,e,t,i="ease-out")=>n.animate(e,{duration:ct?1:t,easing:i});var ux=n=>{let e=ne("#"+n),t=e.querySelector("h2");t&&!e.inert&&(t.tabIndex=-1,t.focus({preventScroll:!0})),e.scrollIntoView({behavior:ct?"instant":"smooth",block:"center"})},N={friends:uh(),reduced:ct,flightStart:null,popAt:[],chapter:"lock",elapsed:0,opening:0,px:0,py:0,cheer:0,walk:0,steps:0,age:0,phase:"idle",cutTime:0,blowTime:0,wishTime:0,charmScale:ct?1:0},bn=document.body,zd=ne(".haptics"),Lh=!1;!ct&&typeof navigator.vibrate=="function"&&(zd.hidden=!1,zd.onclick=()=>{Lh=!Lh,zd.setAttribute("aria-pressed",String(Lh)),N.pulse(10)});N.pulse=n=>{if(Lh&&!document.hidden)try{navigator.vibrate(n)}catch{}};N.limited=!!navigator.connection?.saveData||navigator.deviceMemory<=4||navigator.hardwareConcurrency<=4;N.limited&&bn.classList.add("economy");if(new URLSearchParams(window.location.search).has("draft")){let n=Zt("a","draft","Edit draft");n.href="personalise.html",ne("header").append(n)}var ur=["portrait","snapshot","balloons","cake","wish","finale"],vs=!1,Mi=!1,Mn=!1,Vh=!1,Za=!0,nc=!1,wt=ne("#year"),fx=ne("nav"),Lo=()=>{Za=!0};history.scrollRestoration="manual";window.scrollTo({top:0,behavior:"instant"});ne(".audio").onclick=()=>{let n=ne(".audio").getAttribute("aria-pressed")!=="true";Vh=!n,Xa(n)};function Gd(n){let e=n.getBoundingClientRect();return{x:e.left+e.width*.5+(n.bubble?.dx||0),y:e.top+e.height*.5+(n.bubble?.dy||0)}}function PS(){let n=17,e=()=>(n=n*16807%2147483647)/2147483647;for(let t=0;t<(ct?20:N.limited?46:98);t++){let i=t>27,s=Zt("i",i?"dust":""),r=e();Object.assign(s.style,{width:(i?e()*4+1:e()*15+6)+"px",left:r*100+"%",top:e()*98+"%",animationDelay:-e()*5+"s",animationDuration:e()*3+1.6+"s"}),ne(".glints").append(s)}}PS();function Ki(n,e=28,t="burst",i){if(ct)return;let{x:s,y:r}=Gd(n),o=[i||"#ff638f","#ffe697","#ffeeec","#ffaa97","#ffefff"];for(let a=0;a<e;a++){let c=a%3!==0,l=t==="petal",h=t==="smoke",u=Zt("i","particle"),f=a*6.283/e,d=55+Math.random()*Math.min(innerWidth*.43,245),g=Math.cos(f)*d,x=Math.sin(f)*d,m=h?12:c?6+Math.random()*7:13;Object.assign(u.style,{left:s+"px",top:r+"px",width:m+"px",height:(c?m*.65:m)+"px",background:h?"#fffbf0b0":o[a%5],borderRadius:l?"90% 0 90% 0":c&&!h?"2px":"50%",boxShadow:c?"none":"0 0 8px #fffcce",filter:h?"blur(4px)":""}),bn.append(u);let p=h?[{transform:"scale(.5)"},{transform:"translate("+g*.08+"px,-78px) scale(2.7)",opacity:0}]:[{transform:"scale(.25)"},{transform:"translate("+g*.68+"px,"+(x*.68-45)+"px) rotate(140deg)",opacity:1,offset:.42},{transform:"translate("+g+"px,"+(x+105)+"px) rotate(410deg) scale(.62)",opacity:0}];gr(u,p,(l?1480:800)+Math.random()*650).onfinish=()=>u.remove()}}function LS(n,e,t=1080,i=0){if(ct)return;let s=Gd(n),r=Gd(e),o=Zt("i","particle");Object.assign(o.style,{width:"26px",height:"26px",borderRadius:"100%",background:"radial-gradient(white,#fff59c 20%,#ffae36 48%,transparent 70%)",boxShadow:"0 0 22px #ffee7d",left:s.x-13+"px",top:s.y-13+"px"}),bn.append(o);let a=r.x-s.x,c=r.y-s.y,l=(h,u)=>"translate("+h+"px,"+u+"px)";o.animate([{transform:"scale(.2)"},{transform:l(a*.42+68,c*.5-98)+" scale(1.25)",offset:.48},{transform:l(a,c)+" scale(.47)"}],{duration:t,delay:i,easing:"ease-in-out",fill:"both"}).onfinish=()=>o.remove()}var Gh=Zi(".bear"),Uh=ne("#pocketNote");ne("#pocketWords").textContent=Dt.bearNote;ne("#pocketSign").textContent=Dt.signature;var Ms=u0(N,ne(".speech"),Gh),Wh=S0(N,ne("#portrait"),Zi(".bouquet"));for(let n of Zi(".bouquet"))n.onclick=()=>{fh(N,"flower"),Wh.open(+n.dataset.flower),Ki(n,12,"petal"),nn("sparkle")};for(let n of Zi(".visitor"))n.onclick=()=>{fh(N,"butterfly"),Wh.fly(+n.dataset.fly),Ki(n,10,"petal"),nn("sparkle"),Ms.say(0,"Look who came to wish you!")};var Fh=ne("#constellation"),Co=new Set;function Jd(n,e,t){let i=!Co.has(e);Co.add(e),n.dataset.found="yes",n.setAttribute("aria-label","Read your golden star again"),ne("#reason").textContent=t,ne("#starTrail").textContent="\u2605".repeat(Co.size)+"\u2606".repeat(5-Co.size),ne("#starCount").textContent=Co.size+" of 5 stars found";let s=Co.size===5,r=ne("#fiveNote");r.hidden=!s,s&&(r.querySelector("p").textContent=Dt.fiveMessage,i&&Ki(n,26,"petal")),Ms.close(),Fh.showModal(),Fh.scrollTop=0,nn("sparkle"),N.pulse(12)}ne("#balloonStar").onclick=n=>Jd(n.currentTarget,"balloons",Dt.balloonReason);for(let n of["photo","cake","wish"]){let e=ne("#"+n+"Star");e.onclick=t=>Jd(t.currentTarget,n,Dt[n+"Reason"])}ne("#gardenStar").onclick=n=>Jd(n.currentTarget,"garden",Dt.gardenReason);Gh.forEach((n,e)=>{n.onclick=()=>{if(!(Mi||Mn)){if(Jg(N,e)){Ms.close(),Uh.showModal(),Uh.scrollTop=0,nn("sparkle"),N.pulse?.(16);return}!N.crossing&&N.chapter!=="wish"&&N.chapter!=="finale"&&Ki(n,5),nn("chime",e?.92:1.1),Ms.say(e)}}});var ox="",bi=ct?Gi:0;N.gardenURL=ln("garden.webp");var Xh=Xg(N);function $d(){bi=Gi,Xh.begin(bi,0,0),Lo()}ne("#skipIntro").onclick=()=>{if(Mi){jd();return}$d(),wt.focus({preventScroll:!0})};document.addEventListener("keydown",n=>{n.key==="Escape"&&!vs&&(Mi||bi<Gi)&&(n.preventDefault(),ne("#skipIntro").click())});function dx(n){if(wt.value=wt.value.replace(/[^0-9]/g,"").slice(0,4),n&&!Mi){bi<Gi&&$d();let e=Wg(ox,wt.value);e.length&&!Vh&&(ne(".audio").getAttribute("aria-pressed")!=="true"&&Xa(!0),kd(e))}ox=wt.value,Zi(".boxes span").forEach((e,t)=>{let i=wt.value[t]||"";i&&i!==e.textContent&&gr(e,[{transform:"perspective(200px) rotateX(-40deg) translateY(-5px)"},{transform:"perspective(200px) rotateX(6deg) translateY(1px)"},{transform:"none"}],275),e.textContent=i,e.classList.toggle("cursor",t===Math.min(wt.value.length,3))}),ne("#error").textContent="",wt.removeAttribute("aria-invalid")}wt.oninput=dx;dx();wt.onclick=n=>{if(wt.value.length<4){wt.setSelectionRange(wt.value.length,wt.value.length);return}let e=wt.getBoundingClientRect(),t=Math.floor(Pd((n.clientX-e.left)/e.width)*3.99);wt.setSelectionRange(t,t+1),Zi(".boxes span").forEach((i,s)=>i.classList.toggle("cursor",s===t))};wt.onpointerdown=()=>{if(!Vh)try{Ro()}catch{}};wt.onfocus=()=>{!ct&&window.visualViewport&&innerWidth<650&&setTimeout(()=>{document.activeElement===wt&&visualViewport.height<innerHeight*.75&&wt.scrollIntoView({block:"center",behavior:"smooth"})},340)};ne("form").onsubmit=n=>{if(n.preventDefault(),Mi||vs)return;bi<Gi&&$d();let e=wt.value;if(!/^\d{4}$/.test(e)||+e<1900||+e>new Date().getFullYear()||Dt.birthYear!=null&&String(Dt.birthYear)!==e){wt.focus(),ne("#error").textContent=e.length!==4?"Enter all four digits.":"That year didn\u2019t fit. Try again?",wt.setAttribute("aria-invalid","true"),e.length===4&&wt.select(),gr(ne(".digits"),[0,-9,8,-6,4,0].map(t=>({transform:"translateX("+t+"px)"})),390),N.sadAt=N.elapsed;return}if(!Vh&&ne(".audio").getAttribute("aria-pressed")!=="true"&&Xa(!0),Ms.close(),N.sadAt=-100,N.unlockFlight=!0,wt.blur(),Mi=!0,ne(".unlock").disabled=!0,N.cheer=N.elapsed+2.2,bn.classList.add("opening"),NS(),N.pulse(12),ct){jd();return}ne("#skipIntro").hidden=!1,ne("#skipIntro").textContent="Skip flight",ne("#skipIntro").focus({preventScroll:!0}),ne("form").inert=!0,window.scrollTo({top:0,behavior:"instant"})};function DS(n){if(Mi){let e=N.opening;if(N.opening+=n,e<1.19&&N.opening>=1.19&&(nn("unlock"),N.pulse(15)),e<1.95&&N.opening>=1.95&&(Ki(ne(".lock"),28,"petal"),nn("sparkle")),N.opening>=Vg){jd();return}}else bi=Math.min(Gi,bi+n);Xh.begin(bi,N.opening,n)}function jd(){Mi&&(ne("#flatKey").hidden=ne("#threshold").hidden=ne("#skipIntro").hidden=!0,N.key=null,Xh.dispose(),ct&&(N.unlockFlight=!1,nn("unlock")),ne("#story").hidden=!1,ne("#lock").hidden=!0,bn.classList.remove("locked","opening"),ne("#flare").style.opacity="0",Mi=!1,vs=!0,fx.hidden=!1,Za=!0,N.opening=0,N.cheer=0,ap("portrait"),window.scrollTo({top:0,behavior:"instant"}),ne("#portrait h2").focus({preventScroll:!0}),gr(ne(".portrait"),[{scale:".5",opacity:0},{scale:"1",opacity:1}],1260),Ki(ne(".portrait"),32,"petal"))}ne(".copy").textContent=Dt.portraitMessage;function qh(n){let e=Zt("img");e.alt="Birthday memory "+(n+1);let t=Dt.photos[n][0];return e.src=t.startsWith("blob:")?t:ln("photos/"+t),e.decoding="async",e}var Qd=Zt("img");Qd.src=ln("stills/heart.webp");Qd.alt="";function NS(){ne(".portrait img")||ne(".portrait").append(qh(0),Qd),ne(".garden").classList.add("loaded")}ne(".portrait").onclick=()=>{Ki(ne(".portrait"),17,"petal"),Jh(0)};var US=c0(N,Dt,qh,Jh,qa),Ka=ur.map(n=>ne("#"+n)),Oh={portrait:".garden",balloons:".sunset",cake:".party",wish:".night",finale:".night"},FS=new IntersectionObserver(n=>{for(let{target:e,isIntersecting:t}of n)e.classList.toggle("near",t),t&&Oh[e.id]&&ne(Oh[e.id]).classList.add("loaded")},{rootMargin:"25% 0px"}),OS=typeof ResizeObserver=="function"?new ResizeObserver(Lo):null;for(let n of Ka)FS.observe(n),OS?.observe(n);var BS=ur.map((n,e)=>{let t=Zt("button");return t.setAttribute("aria-label",["Birthday portrait","Instant camera","Four wishes","Birthday cake","Secret wish","Your universe"][e]),t.setAttribute("aria-controls",n),t.onclick=()=>ux(n),fx.append(t),t});Zi("[data-next]").forEach(n=>n.onclick=()=>{document.activeElement?.blur(),ux(n.dataset.next)});var Dh=F0(N,Dt.wishes,qa,LS,gr),Ct=ne(".cake"),fr=ne("#mic"),Bh=ne("#tap"),px=ne("#cut"),Ja=ne("#cakeText"),ep=Zt("div","baked");ep.setAttribute("aria-hidden","true");Ct.classList.add("idle");var tp=Og(Ct,ep);Ct.prepend(ep);var np=Array.from({length:4},(n,e)=>mo(e)),kh=np.map(([n,e],t)=>{let i=Zt("i","fire");return i.style.setProperty("--x",n+"%"),i.style.setProperty("--y",e+"%"),i.style.animationDelay=-t*.13+"s",ne("#flames").append(i),i}),mx=gp(ne("#flames"),kh,np),kS=Ug(Ct),gx=ne("#breathLevel"),Qa=ne(".breath");N.air=ac();var Wd,pr=!1,zh=!1,Xd=!1;function Ss(){Wd?.(),Wd=null,pr=!1,N.air.mic=0,Qa.hidden=!0,gx.value=0,fr.setAttribute("aria-pressed","false"),fr.querySelector("span").textContent="Blow with mic"}function zn(n){if(N.phase=n,Ct.className="cake art "+n+(Ct.classList.contains("live")?" live":""),Ct.style.removeProperty("--still"),bn.dataset.cake=n,Bh.hidden=n!=="lit",fr.hidden=Bh.hidden||zh,px.hidden=!["ready","dragging"].includes(n),ne("#slice").hidden=n!=="served",n==="ready"&&(N.trayAt??=N.elapsed,!Ct.classList.contains("live")))for(let e of["cake-open","cake-bite","cake-gift","mochi-tasting","cocoa-tasting"]){let t=Zt("img");t.src=ln("stills/"+e+".webp")}ne("#replayCake").hidden=n!=="served",ne("#cake h2").textContent=n==="served"?"The first slice is yours":["ready","cutting","dragging"].includes(n)?"Time to cut the cake":"Make a wish",Ja.textContent={assembling:"A little something sweet for you\u2026",lit:zh?"Swipe across the flames or use the button below.":"Blow with your mic or swipe across the flames.",blowing:"May it come true, Bhargavi.",ready:"Slide your finger down through the cake.",dragging:"Keep sliding down\u2026",cutting:"Just a little more\u2026",served:"Happy birthday, Bhargavi. You get the first bite, always."}[n]}function xx(){Ss(),N.age=0,N.trayAt=null,N.cutTime=N.blowTime=0,Xd=!1,_t=null,N.air=ac(),N.shareTime=null,N.tool=null,N.resumeSharing=0,zh=!1,N.friends.cream=N.friends.mochiCream=N.friends.wiped=!1,kh.forEach(n=>n.classList.remove("ignited")),zn("assembling"),mx(N),Ga(!1),tp(N)}function Yh(){N.phase==="lit"&&(Ss(),zn("blowing"),N.blowTime=0,N.pulse(8),nn("puff"),_t=null,N.air.level=1,N.cheer=N.elapsed+1.72)}fr.onclick=()=>{if(N.phase==="lit"){if(pr){Ss(),zn("lit");return}N.air=ac(),fr.setAttribute("aria-pressed","true"),pr=!0,Ja.textContent="Allow your mic for this wish, or tap below.",fr.querySelector("span").textContent="Cancel mic",Wd=Bd({ready(){fr.querySelector("span").textContent="Listening \xB7 stop",Qa.hidden=!1,Ja.textContent="Take a breath, then gently blow towards your phone."},level(n,e){if(!pr)return;N.air.mic=n;let t=Qa.querySelector("span"),i=e?"Listening\u2026":"Your breath";t.textContent!==i&&(t.textContent=i)},blown:Yh,failed(){Ss(),zh=!0,zn("lit"),Ja.textContent="Mic unavailable. Swipe across the flames or tap below.",Bh.focus({preventScroll:!0})}})}};var _t;function ec(n){n?.pointerId!=null&&_t&&n.pointerId!==_t.id||(_t=null,N.air.swipe=0,N.phase==="dragging"&&(N.cutTime=0,N.tool=null,zn("ready")))}function yx(){["ready","dragging"].includes(N.phase)&&(_t=null,N.pulse(14),nn("cut"),zn("cutting"))}Bh.onclick=()=>{N.air.dir=1,Yh()};px.onclick=n=>{n.detail===0&&yx()};ne("#replayCake").onclick=xx;Ct.onpointerdown=n=>{if(_t||n.isPrimary===!1||n.button>0||!["lit","ready"].includes(N.phase))return;let e=Ct.getBoundingClientRect(),t=Math.max(1,e.width),i=(n.clientX-e.left)/t,s=(n.clientY-e.top)/t,r=i0(i,s,t,np);N.phase==="lit"&&!r&&(i<.095||i>.905||s<.07||s>.24)||N.phase==="ready"&&(i<.145||i>.855||s<.206||s>.755)||(_t={x:n.clientX,y:n.clientY,u:i,v:s,id:n.pointerId,hit:r,size:t,length:Math.max(40,t*.273),pass:0,farthest:0},Ct.setPointerCapture?.(n.pointerId))};Ct.onpointermove=n=>{if(!_t||n.pointerId!==_t.id)return;let e=n.clientX-_t.x,t=n.clientY-_t.y;if(_t.farthest=Math.max(_t.farthest,Math.hypot(e,t)),N.phase==="lit"){let s=pp(_t,{x:n.clientX,y:n.clientY},_t.size);if(s.cancel){ec();return}N.air.dir=s.dir,N.air.x=s.x,N.air.swipe=s.level,s.done&&Yh();return}let i=Pg(_t,n.clientX,n.clientY);if(i.across||t<-14){ec();return}if(N.phase==="ready"&&t>5&&zn("dragging"),N.phase==="dragging"){N.tool=i,N.cutTime=La*i.depth,Ct.style.setProperty("--tool-x",i.x*100+"%"),Ct.style.setProperty("--tool-y",i.y*100+"%");let s=Math.floor(i.depth*3);s>_t.pass&&s<3&&N.pulse(6),_t.pass=Math.max(s,_t.pass),i.done&&(N.cutTime=Math.min(N.cutTime,(N.lastDepth||0)+.079),yx())}};Ct.onpointercancel=Ct.onlostpointercapture=ec;Ct.onpointerup=n=>{!_t||_t.id!==n.pointerId||(N.phase==="lit"&&_t.hit&&_t.farthest<=10&&Math.hypot(n.clientX-_t.x,n.clientY-_t.y)<=10?Yh():Ct.onpointermove(n),ec())};function zS(n){let e=N.age;N.age+=n,N.phase==="assembling"?(ct&&(N.age=Tf),ct||Aa.forEach((t,i)=>{e<t&&N.age>=t&&nn("thump",[1.06,.96,.87][i])}),N.age>=$n[0]-er&&!Xd&&(Xd=!0,Ja.textContent="Four little lights, just for you."),kh.forEach((t,i)=>{N.age<$n[i]||(!ct&&e<$n[i]&&Fd(i),t.classList.add("ignited"))}),N.age>=Tf&&zn("lit")):N.phase==="blowing"?(N.blowTime+=n,(N.blowTime>=1.49||ct)&&(kh.forEach(t=>t.classList.remove("ignited")),zn("ready"),nn("chime"))):N.phase==="cutting"?(N.cutTime+=n,(N.cutTime>=3.53||ct)&&(N.cutTime=3.65,N.shareTime=ct?zi:0,zn("served"),Ki(Ct,35,"petal"),nn("sparkle"))):N.phase==="served"&&N.shareTime<zi&&N.elapsed>=(N.resumeSharing||0)&&!(N.crossing?.weight>.05)&&Math.abs(N.walk)<.1&&(N.shareTime=Math.min(zi,N.shareTime+n))}var Zh=up(N,qa),_x=ne(".env"),Kh=P0(ne("#dive"),_x),Hh=ne("#skipDive"),vx=[ne("main"),ne("header"),ne("nav"),ne("#companions")],bx=!1,qd=!1,Yd=!1,Zd;function ip(){if(Yd)return;Yd=!0,Kd=!1,N.albumUnlocked=!0,ne("#finale").inert=!1,Kt.inert=!1,ne("#finale").removeAttribute("inert"),Kt.removeAttribute("inert"),vi.length>1&&(ne("#another").textContent="Print another");for(let[e,t]of vi.entries())t.append(qh(e));if(ct)return;let n=ne(".crystal");gr(n,[{scale:".01"},{scale:".01",offset:.28},{scale:"1.08",offset:.88},{scale:"1"}],1550,"ease-in-out"),op(),XS(),N.photoArrival=N.elapsed+(Mn?.26:0)}function Mx(){qd||(qd=!0,ct||(N.photoArrival=1/0),ne("#finale").scrollIntoView({behavior:"instant",block:"start"}),ap("finale"),op())}function Do(){Mn&&(Mx(),ip(),Kh.end(),Zh.reset(),N.keepWish=!1,Zd?.(),Zd=null,N.letterPose=null,N.wishTime=0,N.overPool=!1,N.farewell=0,N.goodbye=0,bn.classList.remove("over-pool"),document.documentElement.classList.remove("in-dive"),vx.forEach(n=>n.inert=!1),Mn=!1,Hh.hidden=!0,ne("#finale h2").focus({preventScroll:!0}),Lo())}function sp(n=!1,e=!1){if(!Mn){if(document.activeElement?.blur(),N.keepWish=e,n||Zh.begin(e),Ms.close(),Mn=!0,bx=n,qd=!1,Yd=!1,N.wishTime=0,N.goodbye=n?0:rc+Math.max(0,1.59-(N.sceneAge??0)),N.farewell=0,ct){Do();return}document.documentElement.classList.add("in-dive"),vx.forEach(t=>t.inert=!0),Hh.hidden=!1,Hh.focus({preventScroll:!0}),N.goodbye||Sx()}}function Sx(){bn.classList.add("over-pool"),N.overPool=!0;try{Kh.start(),wx(0),Zd=Od()}catch{Do()}}function wx(n){if(N.goodbye>0){N.goodbye=Math.max(0,N.goodbye-n),N.farewell=G(1-N.goodbye/rc),N.goodbye||Sx();return}N.wishTime+=n;let e=N.wishTime;if(e<qf?(N.letterPose=I0(e,_x.getBoundingClientRect(),innerWidth,innerHeight,bx),N.letterPose.keep=N.keepWish):N.overPool&&(N.overPool=!1,N.letterPose=null,bn.classList.remove("over-pool")),e>=3.92&&Mx(),e>=ka&&ip(),e>=Yf){Do();return}Kh.paint(e,N.letterPose)}ne("#wish [data-next]").onclick=()=>sp(!1,!0);ne("#sendWish").onclick=()=>sp();Hh.onclick=Do;document.addEventListener("keydown",n=>{Mn&&n.key==="Escape"&&(n.preventDefault(),Do())});var $a=ne("#halo"),ax=ne("#halo path"),cx="",Hd=1,bs=ne("#gallery"),Po=ne("#letter"),Kt=ne("#cosmos"),Io=0,rp=0,Kd=!0,Nh=!1,vi=Dt.photos.map((n,e)=>{let t=Zt("button","memory");return t.setAttribute("aria-label","Open memory "+(e+1)),t.onclick=()=>{N.albumUnlocked&&Jh(e,!0)},Kt.append(t),t}),St=null,mr=0,ic=!1;Kt.onpointerdown=n=>{n.button!==0||n.isPrimary===!1||St||(nc=!1,mr=0,St={id:n.pointerId,time:n.timeStamp,x:n.clientX,y:n.clientY,start:n.clientX,active:!1},ic=!1)};Kt.onpointermove=n=>{if(!St){nc=n.pointerType==="mouse";return}if(n.pointerId!==St.id)return;let e=n.clientX-St.x;if(!St.active&&Math.abs(n.clientY-St.y)>Math.abs(n.clientX-St.start)+6){St=null;return}if(!St.active&&Math.abs(n.clientX-St.start)>9&&(St.active=!0,Kt.setPointerCapture(n.pointerId)),St.active){ic=!0;let t=-e/Math.max(1,Kt.offsetWidth)*4.25,i=t*1e3/Math.max(9,n.timeStamp-St.time);mr=.39*mr+.61*Math.max(-3.6,Math.min(3.6,i)),St.time=n.timeStamp,rp+=t,St.x=n.clientX}};Kt.onpointerup=Kt.onpointercancel=n=>{!St||n.pointerId!==St.id||((n.type==="pointercancel"||n.timeStamp-St?.time>95||ct)&&(mr=0),St=null,setTimeout(()=>ic=!1,225))};Kt.addEventListener("click",n=>{ic&&n.detail&&(n.preventDefault(),n.stopPropagation())},!0);Kt.addEventListener("click",n=>{n.target!==Kt||!n.detail||ic||!N.albumUnlocked||o0(vi,n.clientX,n.clientY)?.click()});N.memoryCards=vi;function op(){Kt.classList.add("placed");let n=Kt.offsetWidth,e=Kt.offsetHeight,t=Kt.getBoundingClientRect();$a.style.transform="translate3d("+t.left+"px,"+t.top+"px,0)",$a.style.width=n+"px",$a.style.height=e+"px",cx!==n+"x"+e&&(cx=n+"x"+e,ax.setAttribute("d",w0(n,e)));let i=N.reduced||N.photoArrival==null?10:N.elapsed-N.photoArrival;ax.style.strokeDashoffset=String(1-G(i/1.66)),vi.forEach((s,r)=>{let o=T0(r,vi.length,i,rp),a=Xf(o.a,n,e);a.scale*=o.scale,s.orbit=a,s.style.transform="translate(-50%,-50%) translate("+a.x+"px,"+a.y+"px) rotate("+a.angle+"rad) scale("+a.scale+")",s.style.zIndex=String(301+Math.round(230*a.z)),s.style.setProperty("--light",a.light.toFixed(3))})}Kt.onpointerleave=()=>{nc=!1,St?.active||(St=null)};function tc(n){Nh&&bs.open&&Jh(Io+n,!0)}function Jh(n,e=!1,t=""){Nh=!!(e&&N.albumUnlocked&&vi.length>1),ne(".prev").hidden=ne(".forward").hidden=ne("#gallery .count").hidden=!Nh,bs.setAttribute("aria-label",Nh?"Birthday memories":"Your birthday photo"),Io=(n+vi.length)%vi.length,ne("#gallery img").replaceWith(qh(Io)),HS(),ne("#gallery p").textContent=t||Dt.photos[Io][1],ne("#gallery .count").textContent=Io+1+" / "+vi.length,ne("#gallery .card-feedback").textContent="",bs.open||bs.showModal(),nn("chime",1.13)}ne(".save-photo").onclick=()=>Ld(ne("#gallery img").src,Dt.photos[Io][1],Dt.signature,ne("#gallery .card-feedback"));ne("#card").onclick=()=>Ld(ne(".portrait img").src,Dt.photos[0][1],Dt.signature,ne("#letter .card-feedback"));ne(".prev").onclick=()=>tc(-1);ne(".forward").onclick=()=>tc(1);var HS=l0(bs,tc);bs.onkeydown=n=>{n.key==="ArrowLeft"&&tc(-1),n.key==="ArrowRight"&&tc(1)};for(let n of Dt.letter)ne(".writing").append(Zt("p","",n));ne(".signature").textContent=Dt.signature;ne(".crystal").onclick=ne("#letterBtn").onclick=()=>{nn("sparkle"),Po.showModal(),Po.scrollTop=0};var Yi;Dt.voiceNote&&(Yi=new Audio,Yi.preload="none",Yi.src=ln(Dt.voiceNote),ne("#voice").hidden=!1,Yi.onplay=()=>{hr(!0),ne("#voice").textContent="Pause voice note"},Yi.onpause=()=>{hr(!1),ne("#voice").textContent="Listen to my message"},ne("#voice").onclick=()=>Yi.paused?Yi.play():Yi.pause(),Po.onclose=()=>Yi.pause());Zi("dialog").forEach(n=>{n.querySelector(".close").onclick=()=>n.close(),n.onclick=e=>{if(e.target!==n)return;let t=n.getBoundingClientRect();(e.clientX<t.left||e.clientX>t.right||e.clientY<t.top||e.clientY>t.bottom)&&n.close()}});ne(".closeLetter").onclick=()=>Po.close();ne(".restart").onclick=()=>{Ss(),window.scrollTo({top:0,behavior:"instant"}),location.reload()};function ap(n){if(!vs||Mn&&!n)return;let e=innerHeight*.5,t=ur.indexOf(N.chapter);if(!n&&t>=0&&Ka[t].getBoundingClientRect().bottom>e-12&&(t===0||Ka[t-1].getBoundingClientRect().bottom<e+12))return;let i=Ka.findIndex(o=>o.getBoundingClientRect().bottom>e),s=n||ur[i<0?ur.length-1:i];if(s===N.chapter)return;if(!n&&s==="finale"&&Kd&&N.chapter==="wish"&&!ct){sp(!0);return}pr&&(Ss(),zn("lit")),ec(),Ms.close(),N.chapter==="finale"&&(St=null,mr=0,nc=!1);let r=N.chapter==="cake"&&s!=="cake";N.chapter=s,Zh.place(s==="finale"),r&&(tp(N),Wa(-1)),Oh[s]&&ne(Oh[s]).classList.add("loaded"),BS.forEach((o,a)=>o.setAttribute("aria-current",ur[a]===s)),Ph(s),bn.classList.toggle("night-mode",s==="finale"),bn.classList.toggle("dusk",s==="wish"),bn.classList.toggle("twilight",s==="cake"),bn.dataset.chapter=s,s==="balloons"&&N.flightStart===null&&Dh.launch(),s==="portrait"&&!ct&&Ki(ne("#butterfly"),15,"petal"),s==="cake"&&N.phase==="idle"&&xx(),s==="cake"&&N.phase==="served"&&(N.resumeSharing=N.elapsed+1.23),s==="wish"&&!ct&&Kh.warm(),s==="finale"&&Kd&&!Mn&&ip()}window.addEventListener("pagehide",Ss);document.addEventListener("visibilitychange",()=>{document.hidden&&pr&&(Ss(),zn("lit")),document.hidden||(Ya=performance.now(),Lo())});function Tx(n){n.isPrimary!==!1&&(rr(N),!(ct||Mn||bs.open||Po.open||Uh.open||Fh.open)&&(N.attention={x:n.clientX,y:n.clientY,at:N.elapsed}))}document.addEventListener("pointerdown",Tx,{passive:!0});document.addEventListener("keydown",()=>rr(N));document.addEventListener("pointermove",n=>{Tx(n),vs&&n.pointerType==="mouse"&&(N.px=n.clientX/innerWidth*2-1,N.py=n.clientY/innerHeight*2-1)},{passive:!0});var dr=ne("#companions"),lx=b0(N,ne("#bloom"),Ka),VS=v0(N,Gh,{pair:dr,garden:ne("#gardenStage"),wishStage:ne("#wishStage"),booth:ne(".booth"),photoStage:ne("#photoStage"),print:ne("#pocketPrint"),secret:ne("#secret"),embrace:ne("#embrace"),lock:ne(".lock"),cake:Ct}),GS=Gh.map(n=>{let e=Zt("span","saucer"),t=Zt("span","tiny-slice");return n.append(e,t,Zt("i","bear-target")),n.append(Zt("i","icing-dot")),t});function WS(n){if(VS(n),Ms.frame(),Wh.frame(n),Zh.frame(),["wish","finale"].includes(N.chapter)){let t=N.cast.mochi;dr.style.setProperty("--lovers",t.y-t.width*.41+"px")}if(N.chapter!=="cake")return;let e=Ct.getBoundingClientRect();if(N.phase==="served"){if(N.friends.wiped&&!N.reduced&&N.cast.mochi.action==="taste"){let t=N.cast.mochi,i=N.shareTime;dr.dataset.mood="sharing",dr.style.setProperty("--lovers",t.y-t.width*(.17+.15*G((i-4.93)/1.34))+"px"),dr.style.setProperty("--bashful",String(G((i-4.97)/.52)*(1-G((i-6.03)/.58))))}return}for(let[t,i]of GS.entries()){let s=N.cast[t?"cocoa":"mochi"],r=G((N.cutTime-(t?2.59:2.25))/.88),o=((e.left+e.width*.5-s.x)*(1-r)+(t?-1:1)*s.width*.068*r)/Math.max(s.width,1),a=((e.top+e.height*.5-s.y)*(1-r)+s.width*.044*r-Math.sin(Math.PI*r)*e.width*.32)/Math.max(s.width,1);i.style.transform="translate("+o*100/.365+"%,"+a*100/.365+"%) scale("+r+")"}}var ja;try{ja=ix(N)}catch(n){console.warn("Using low power artwork",n)}ja?setTimeout(()=>dr.classList.remove("arriving"),1450):dr.classList.remove("arriving");var Vd=scrollY,Ya=performance.now(),hx=0;window.addEventListener("scroll",Lo,{passive:!0});window.addEventListener("resize",Lo);function Ax(n){if(requestAnimationFrame(Ax),document.hidden||bs.open||Po.open||Uh.open||Fh.open){Ya=n;return}let e=bi<Gi||Mi||Mn||Math.abs(N.walk)>.04||St||N.elapsed<(N.cheer||0)||N.elapsed-N.friends.cue?.at<2.36||N.sceneAge<2.55||N.chapter==="portrait"&&(N.sceneAge<10||Wh.flying())||N.chapter==="snapshot"&&(N.camera.prep<3||N.camera.step!=="idle"&&N.camera.t<ir)||N.chapter==="wish"&&(N.elapsed-(N.promiseWave??-10)<1.75||N.elapsed-(N.featherAt??-10)<1.02)||N.chapter==="cake"&&(["assembling","blowing","dragging","cutting"].includes(N.phase)||pr||_t||N.phase==="served"&&N.shareTime<zi)||N.chapter==="balloons"&&Dh.busy();if(N.frameInterval=ct?100:e&&!N.limited?15.8:N.limited&&!e?41:32,!Za&&scrollY===Vd&&n-Ya<N.frameInterval)return;let t=scrollY-Vd,i=Math.min(.125,Math.max(0,(n-Ya)/1e3));Ya=n,Vd=scrollY;let s=Za||t;s&&(ap(),Za=!1),Mn?N.crossing=null:vs&&s&&lx.measure(),N.elapsed+=i,t&&rr(N),US(i),Dh.frame(i),t&&!ct&&bn.style.setProperty("--wind",String(Math.sin(scrollY/Math.max(1,innerHeight)*1.71)));let r=N.chapter==="lock"?G((bi-.8)/1.12)*(1-G(N.opening/1.4)):0;if(N.charmScale=ct?r:N.charmScale+(r-N.charmScale)*Math.min(1,i*5.5),vs||DS(i),Mn)try{wx(i)}catch{Do()}if(N.steps+=t*.035,N.walk+=(Math.sign(t)*Pd(Math.abs(t)*.18)-N.walk)*Math.min(1,i*13),N.chapter==="cake"){let o=Ct.getBoundingClientRect(),a=N.phase==="assembling"&&(o.top>=innerHeight*.52||o.top+o.height*.17<0);a||zS(i);let c=N.phase==="assembling"&&!ct;Ga(c&&N.age>=3.18),Wa(c&&!a?N.age-$n[0]+er:-1),tp(N),N.lastDepth=N.phase==="dragging"?N.cutTime:0,(N.phase==="lit"||N.phase==="blowing"||N.phase==="ready")&&(mp(N,i),Qa.hidden||(gx.value=N.air.level,Qa.style.setProperty("--air",N.air.level.toFixed(3))),mx(N)),Ct.classList.contains("live")||kS(N)}if(N.albumUnlocked&&(N.chapter==="finale"||N.crossing?.index===ur.length-2)&&(!St&&!ct&&!(Kt.contains(document.activeElement)&&document.activeElement?.matches(":focus-visible"))&&(Hd+=((nc?.27:1)-Hd)*(1-Math.exp(-i*7)),rp+=i*(mr+Hd*Math.PI/20),mr*=Math.exp(-i*3.8)),op()),!(Mn&&!N.goodbye&&!N.overPool&&N.wishTime<ka-.19)){if(lx.draw(!!t),WS(Math.min(.095,(n-hx)/1e3)),hx=n,vs||Xh.paint(ct?0:N.elapsed,N.opening),ja)try{ja(ct?0:N.elapsed,n)}catch{ne("#scene").hidden=!0,ja=null,Zi(".live,.printed").forEach(o=>o.classList.remove("live","printed"))}Dh.glow()}}requestAnimationFrame(Ax);for(let n=0;n<38;n++){let e=Zt("i","shine"),t=n*2.4,i=.177+.18*(n*23%38/38);e.style.setProperty("--left",50+Math.sin(t)*i*100+"%"),e.style.setProperty("--top",50+Math.cos(t)*i*90+"%"),e.style.setProperty("--size",3+n%8+"px"),e.style.setProperty("--delay",-n*.44+"s"),$a.append(e)}function XS(){let n=$a,e=n.offsetWidth/Math.max(n.offsetHeight,1);for(let t=0;t<96;t++){let i=2*Math.PI*t/96,s=16*Math.sin(i)**3,r=-13*Math.cos(i)+5*Math.cos(2*i)+2*Math.cos(3*i)+Math.cos(4*i),o=Zt("i","heart-dust");o.style.left=50+s*.95+"%",o.style.top=50+(r-2)*.95*e+"%",n.append(o);let a=90+Math.random()*210,c=Math.round(a*Math.cos(i)),l=Math.round(a*Math.sin(i));gr(o,[{translate:c+"px "+l+"px",opacity:0,scale:".4"},{opacity:1,offset:.32},{translate:"0px 0px",offset:.61,scale:"1.3"},{opacity:1,offset:.78},{translate:"0px 0px",opacity:0,scale:"0"}],1820+Math.random()*380,"cubic-bezier(.25,.52,.45,1)").onfinish=()=>o.remove()}}
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
