var vy=Object.defineProperty;var by=(n,e)=>{for(var t in e)vy(n,t,{get:e[t],enumerable:!0})};var Ht=n=>globalThis.__birthdayFiles?.[n]||n;function Lp(n,e=()=>new Promise(t=>setTimeout(t,1250))){let t=new Map;return i=>{if(!t.has(i)){let s=Promise.resolve().then(()=>n(i)).catch(async()=>(await e(),n(i))).catch(r=>{throw t.delete(i),r});t.set(i,s)}return t.get(i)}}var En=n=>document.querySelector(n),Ns=(n,e,t)=>{let i=document.createElement(n);return i.className=e,t&&(i.textContent=t),i},Dp=n=>Math.floor(n/60)+":"+String(Math.floor(n%60)).padStart(2,"0");function My(n,e,t){if(typeof n!="string"||!n.trim())return null;let i=Ht(n.trim());if(!i)return null;let s=document.createElement("audio");s.preload="metadata";let r,o,a,l,c=!1,h=!1,u=()=>e.open&&!e.classList.contains("openingMail");function f(){if(!r)return;let m=Number.isFinite(s.duration)?s.duration:0,y=s.currentTime||0;a.disabled=!m,a.max=m||1,a.value=y,l.textContent=Dp(y)+" / "+Dp(m),a.setAttribute("aria-valuetext",l.textContent)}function d(){o&&(o.textContent=h?"\u2161  Pause":"\u25B6  Play",o.setAttribute("aria-label",h?"Pause voice note":"Play voice note"),f())}function p(){s.paused||s.pause(),h&&u()&&t.finaleMix("paper"),h=!1,d()}function x(){c=!0,p(),r?.remove(),r=null,o=null}function g(){c||r||(r=Ns("div","listenStrip"),o=Ns("button",""),o.type="button",o.id="voice",a=Ns("input",""),a.type="range",a.step=.1,a.min=0,a.setAttribute("aria-label","Voice note position"),l=Ns("span",""),r.append(o,a,l),e.querySelector("#reader").prepend(r),a.oninput=()=>{s.currentTime=Number(a.value),f()},o.onclick=async()=>{if(u()){if(h||!s.paused){p();return}s.ended&&(s.currentTime=0);try{await s.play()}catch(m){m.name==="NotSupportedError"?x():p()}}},d())}return s.onloadedmetadata=g,s.oncanplay=g,s.ontimeupdate=s.ondurationchange=f,s.onplaying=()=>{if(!u()||document.hidden||c||s.paused){p();return}h=!0,t.finaleMix("voice"),d()},s.onpause=s.onended=()=>{(s.paused||s.ended)&&p()},s.onerror=x,document.addEventListener("visibilitychange",()=>{document.hidden&&p()}),window.addEventListener("pagehide",p),s.src=i,{reset(){p(),s.currentTime&&(s.currentTime=0),f()}}}function Np(n,e,t,i){let s=En("#letter"),r=En("#reader"),o=En("#letter .unfold"),a=En("#post"),l=En("#letterBtn"),c=En("#lastLine"),h=En("#skyNotes");for(let b of e.letter)En(".writing").append(Ns("p","",b));En(".signature").textContent=e.signature;let u,f,d=!1,p=null;function x(){clearTimeout(f),o.replaceChildren(),s.classList.remove("openingMail"),r.inert=!1,r.scrollTop=0,s.open&&r.focus({preventScroll:!0})}function g(b){let M=a.firstElementChild.cloneNode(!0),A=Ns("div","paperFlight");o.replaceChildren(M,A);let C=M.getBoundingClientRect();b.width&&C.width&&b.bottom>0&&b.top<innerHeight&&(M.style.setProperty("--fromX",b.left+b.width/2-C.left-C.width/2+"px"),M.style.setProperty("--fromY",b.top+b.height/2-C.top-C.height/2+"px"),M.style.setProperty("--fromSize",Math.min(.55,b.width/C.width))),M.classList.add("flying");let S=r.clientHeight;for(let T=0;T<3;T++){let R=Ns("div","leaf"),P=r.querySelector(".paperInk").cloneNode(!0);P.style.top=-T*S/3+(r.querySelector(".listenStrip")?.offsetHeight||0)+"px",R.append(P),A.append(R)}A.onanimationend=T=>{T.target===A&&x()},f=setTimeout(x,3280)}function m(){if(!n.albumUnlocked||s.open||n.chapter!=="finale")return;let b=a.hidden?l.getBoundingClientRect():a.getBoundingClientRect();i.close(),u??=My(e.voiceNote,s,t),d=!0,a.hidden=!0,t.finaleMix("paper"),t.fx("sparkle"),n.pulse?.(14),s.classList.toggle("openingMail",!n.reduced),r.inert=!n.reduced,s.showModal(),s.scrollTop=r.scrollTop=0,n.reduced?x():g(b)}function y(){p=null,n.goodnight=null,c.hidden=!0,h.hidden=!1;for(let b of document.querySelectorAll(".bear"))b.disabled=!1;l.textContent="Open my letter",a.hidden=!0}function v(){if(!d||s.open)return;let b=s.classList.contains("openingMail");if(d=!1,u?.reset(),x(),b&&p===null)t.finaleMix("sky");else{y(),p=n.elapsed,n.goodnight=n.reduced?1:0,t.finaleMix("rest");for(let A of document.querySelectorAll(".bear"))A.disabled=!0;l.textContent="Read again";let M=En("#embrace").getBoundingClientRect();(M.bottom>innerHeight-36||M.top<0)&&En("#embrace").scrollIntoView({block:"center",behavior:n.reduced?"instant":"smooth"})}l.focus({preventScroll:!0})}o.onclick=x,s.addEventListener("close",v),En(".closeLetter").onclick=()=>{x(),s.close(),v()},a.onclick=l.onclick=En(".crystal").onclick=m;function _(b){if(n.chapter!=="finale"){p!==null&&y(),a.hidden=!0;return}if(p!==null){let T=n.reduced?10:n.elapsed-p;n.goodnight=Math.min(1,T/6.55),T>=6.05&&c.hidden&&(h.hidden=!0,c.hidden=!1,document.activeElement===l&&c.focus({preventScroll:!0}));return}let M=n.cast.mochi,A=n.cast.cocoa,C=!b&&n.albumUnlocked&&!s.open&&n.sceneAge>3.85&&!(n.crossing?.weight>.05)&&Math.abs(n.walk)<.08;if(a.hidden=!C,!C)return;let S=Math.min(M.width,A.width);a.style.width=Math.max(68,S*.63)+"px",a.style.left=(M.x+A.x)/2+"px",a.style.top=(M.y+A.y)/2+S*.204+"px"}return{frame:_}}var vu={idle:3,walk:18,sad:5,jump:5,dive:6,clap:8,wave:6,listen:4,carry:4,whisper:7,secret:5,hug:8,shoot:7,cheeks:5,star:6,shy:6,ears:7,sway:8,kiss:6,gaze:5,together:16,rescue:17,sit:6,yawn:9,stretch:8,rosy:7,tidy:10,nestle:6,watch:7,proud:7,blink:3,help:13,haul:14,peek:9,turn:9,offer:10,scoop:9,direct:10,study:9,lookPrint:4,catch:12},bu=12,z=n=>(n=Math.max(0,Math.min(1,n)),n*n*(3-2*n));var{sin:Pr,cos:Up,PI:Lr,min:Sy,max:Fp}=Math,bl=2.46;function wy(n,e){let t=(a,l)=>z((n-a)/l),i=t(.035,.61),s=t(.48,.63),r=t(.95,.5),o=t(1.37,.34);return{fold:i,insert:s,close:r,seal:e?0:o+.16*Pr(Lr*o),lift:t(1.67,.79),dissolve:e?t(1.04,.82):0,heart:e?t(1.41,.56):0}}function Op(n,e){let t=A=>document.getElementById(A),i=t("secret"),s=t("paper"),r=s.querySelector("textarea"),o=i.querySelector(".env"),a=t("plant"),l=t("promiseFlower"),c=t("wishDust"),h=[],u,f=-1,d=-1,p=(A,C,S)=>A.style.setProperty("--"+C,String(S));r.addEventListener("input",()=>{if(!(n.reduced||n.chapter!=="wish"||n.goodbye)){n.featherAt=n.elapsed;for(let A=0;A<5&&h.length<65;A++)h.push({at:n.elapsed+A*.032,seed:Math.random()*2*Lr})}});let x=()=>{r.value=""};window.addEventListener("pagehide",x),window.addEventListener("pageshow",A=>{A.persisted&&x()});let g=l.querySelector("span");for(let A=0;A<15;A++){let C=document.createElement("i");C.style.setProperty("--turn",A*137.51+"deg"),C.style.setProperty("--petal",1-A*.037),g.append(C)}a.append(l),a.onclick=()=>{n.goodbye||(f<0&&(f=n.elapsed,a.setAttribute("aria-pressed","true"),a.querySelector(".grow-label").textContent="Your promise will bloom among the stars",l.hidden=!1),n.promiseWave=n.elapsed,n.pulse?.(10),e.fx("chime",1.15))};function m(A){if(f<0)return;let C=A?t("embrace"):a;l.parentElement!==C&&C.append(l)}function y(A,C){if(n.reduced)return;let S=C&&A>1&&A<2.32;if(!h.length&&!S){c.hidden||(c.hidden=!0);return}if(u??=c.getContext("2d"),!u){h.length=0;return}c.hidden=!1;let T=t("wish").getBoundingClientRect(),R=T.width,P=T.height;if(R<=0||P<=0)return;let N=Sy(devicePixelRatio||1,n.limited?1:1.65,Math.sqrt(22e5/(R*P)));(c.width!==Math.round(R*N)||c.height!==Math.round(P*N))&&(c.width=Math.round(R*N),c.height=Math.round(P*N)),u.setTransform(N,0,0,N,-T.left*N,-T.top*N),u.clearRect(T.left,T.top,R,P);let B=s.getBoundingClientRect(),O=o.getBoundingClientRect(),D=O.left+O.width*.5,G=O.top+O.height*.44,k=(Y,ee,se,he)=>{u.globalAlpha=se,u.fillStyle="#ffc553",u.shadowColor="#ff9535",u.shadowBlur=6*N,u.beginPath(),u.arc(Y,ee,he,0,2*Lr),u.fill(),u.shadowBlur=0,u.fillStyle="#fff9df",u.fillRect(Y-.4,ee-he*1.92,.8,he*3.84),u.fillRect(Y-he*1.92,ee-.4,he*3.84,.8)};for(let Y=h.length-1;Y>=0;Y--){let{at:ee,seed:se}=h[Y],he=(n.elapsed-ee)/.86;if(he>=1){h.splice(Y,1);continue}if(he<0)continue;let ge=Pr(he*Lr),Ie=1-z(he);k(D+B.width*.38*Ie*Pr(se)+ge*26*Up(se+he*4),G+Ie*(B.top+B.height*.44-G)-ge*27,ge,1+ge)}if(S)for(let Y=0;Y<60;Y++){let ee=(A-1-.42*(Y%10)/10)/.91;if(ee<=0||ee>=1)continue;let se=Y*2.4;k(D+Up(se)*O.width*(.29+ee*.76),G+Pr(se)*O.width*(.18+ee*.64)-ee*26,Pr(ee*Lr),1+Y%3*.44)}}function v(A,C){let S=wy(A,C),T=s.getBoundingClientRect(),R=i.getBoundingClientRect(),P=R.width*.226/Fp(1,T.width);p(s,"fold",S.fold),p(s,"shrink",1+(P-1)*S.insert),p(s,"travel",(R.top+R.width*.39-T.top-T.height*.5)*S.insert+"px"),p(s,"fade",z((S.insert-.81)/.19)),p(i,"shut",S.close),p(i,"seal",S.seal),p(i,"rise",-R.width*.205*S.lift+"px"),p(i,"melt",S.dissolve),p(i,"love",S.heart)}function _(){h.length=0,c.hidden=!0,t("wish").removeAttribute("data-ending"),v(0,!1),d=-1}function b(A){x(),!n.reduced&&i.getBoundingClientRect().top<-8&&i.scrollIntoView({block:"center",behavior:"instant"}),t("wish").dataset.ending=A?"heart":"stars",e.fx("chime",A?.94:1.16)}function M(){if(f>=0&&(n.promiseOpen!==1||n.elapsed-n.promiseWave<1.55)){let C=n.reduced?4:n.elapsed-f,S=n.reduced?0:Pr(Lr*z((n.elapsed-n.promiseWave)/1.34));n.promiseOpen=z((C-.48)/1.13),p(l,"stem",z(C/.84)),p(l,"bloom",n.promiseOpen),p(l,"sway",-7*S+"deg")}if(n.chapter!=="wish"&&!n.goodbye){c.hidden||(c.hidden=!0),h.length=0;return}let A=n.goodbye?Fp(0,bl-n.goodbye):0;n.goodbye&&A!==d&&(v(A,n.keepWish),d<1.49&&A>=1.49&&(e.fx("sparkle"),n.pulse?.(9)),d=A),y(A,n.keepWish)}return{place:m,frame:M,begin:b,reset:_}}var{abs:Dr,min:Ml,max:Us,sin:ts,exp:Bp}=Math,Ty=n=>Ml(1,Us(0,n));function Sl(){return{level:0,mic:0,swipe:0,dir:1,x:.5}}function zp(n,e,t){let i=e.x-n.x,s=e.y-n.y,r=Dr(i)/t,o=n.v+s/t,a=n.u+i/t;if(o<.044||o>.27||Dr(s)>Us(17,Dr(i)*.64))return{cancel:!0};let l=Us(0,Ml(.672,Us(n.u,a))-Us(.328,Ml(n.u,a)));return{dir:i<0?-1:1,x:a,level:Ty(l/.16),done:l>=.102&&r>=.153&&Dr(i)>Dr(s)*1.5}}function Vp(n,e){let t=n.air,i=Us(t.mic,t.swipe);t.level+=(i-t.level)*(1-Bp(-e*(i>t.level?21:8))),t.swipe*=Bp(-e*3.7)}function Mu(n,e){let t=n.age,i=n.air||{},s=i.dir||1,r=n.phase==="blowing",o=r?n.blowTime-(s===1?e:3-e)*.067:-1,a=r?z((o-.038)/.254):0,l=(i.level||0)*(1-.37*Ml(1,Dr(.375+e*.083-(i.x??.5))*4)),c=n.reduced?0:Us(l,r?z((o+.073)/.182):0),h=ts(t*19+e*1.4)*.059+ts(t*31-e*1.27)*.031,u=s*(51+10*a)*c+c*ts(t*34+e)*5;return{offset:o,fade:a,push:c,lean:u,scaleX:(1-.43*a)*(1-.18*c),scaleY:(1-.98*a)*(1-c*(.32-h)),strength:(1-a)*(1-.36*c)}}var kp="http://www.w3.org/2000/svg";function Hp(n,e,t){let i=document.createElementNS(kp,"svg");i.setAttribute("viewBox","0 0 100 100"),i.setAttribute("class","wisps"),i.setAttribute("aria-hidden","true");let s=e.map(()=>[0,1].map(r=>{let o=document.createElementNS(kp,"path");return o.setAttribute("stroke-width",r?".29":".57"),i.append(o),o}));return n.append(i),r=>{for(let[o,a]of e.entries()){let l=Mu(r,o),c=l.offset;if(l.fade===1&&a.classList.remove("ignited"),!r.reduced&&l.offset<.34&&(r.phase==="blowing"||r.phase==="lit")&&(a.style.setProperty("--lean",l.lean.toFixed(2)+"deg"),a.style.setProperty("--bend",l.scaleY.toFixed(3)),a.style.setProperty("--thin",l.scaleX.toFixed(3)),a.style.setProperty("--heat",(1-l.fade).toFixed(3))),r.phase==="assembling"||r.phase==="ready")for(let h of["--lean","--bend","--thin","--heat"])a.style.removeProperty(h);for(let[h,u]of s[o].entries()){let f=(c-.206-h*.071)/1.02;if(r.reduced||f<0||f>1){u.style.opacity=0;continue}let[d,p]=t[o],x=r.air.dir,g=4.5*f+f*f*4,m=x*(1.9*f+.26*h),y=f*5.1+o*1.31+h,v=d+m,_=p-g,b=2+11*z(f);u.setAttribute("d",`M${v} ${_} c${x*2.4+ts(y)} ${-b*.39} ${-x*2.3+ts(y)*1.4} ${-b*.48} ${ts(y)*1.86} ${-b*.68} s${x*3.1+ts(y*1.61)} ${-b*.24} ${ts(y+1)*1.5} ${-b*.36}`),u.style.opacity=(h?.33:.58)*z(f/.15)*(1-z((f-.16)/.84))}}}}var Tm=0,rf=1,Am=2;var of=1,Em=2,gi=3,Kn=0,rn=1,Sn=2,Vi=0,Gs=1,af=2,lf=3,cf=4,Cm=5,cs=100,Rm=101,Im=102,Pm=103,Lm=104,Dm=200,Nm=201,Um=202,Fm=203,Kl=204,Jl=205,Om=206,Bm=207,km=208,zm=209,Vm=210,Hm=211,Gm=212,Wm=213,Xm=214,gc=0,xc=1,yc=2,Ws=3,_c=4,vc=5,bc=6,Mc=7,Sc=0,qm=1,Ym=2,Hi=0,Zm=1,Km=2,Jm=3,$m=4,jm=5,Qm=6,eg=7,Ju="attached",tg="detached",hf=300,tr=301,nr=302,wc=303,Tc=304,Fa=306,hs=1e3,ai=1001,Kr=1002,en=1003,Ac=1004;var ir=1005;var tn=1006,co=1007;var Jn=1008;var $n=1009,uf=1010,ff=1011,ho=1012,Ec=1013,ds=1014,kn=1015,uo=1016,Cc=1017,Rc=1018,fo=1020,df=35902,pf=35899,mf=1021,gf=1022,Dn=1023,Jr=1026,po=1027,Ic=1028,Pc=1029,xf=1030,Lc=1031;var Dc=1033,Oa=33776,Ba=33777,ka=33778,za=33779,Nc=35840,Uc=35841,Fc=35842,Oc=35843,Bc=36196,kc=37492,zc=37496,Vc=37808,Hc=37809,Gc=37810,Wc=37811,Xc=37812,qc=37813,Yc=37814,Zc=37815,Kc=37816,Jc=37817,$c=37818,jc=37819,Qc=37820,eh=37821,th=36492,nh=36494,ih=36495,sh=36283,rh=36284,oh=36285,ah=36286,ng=2200,ig=2201,sg=2202,Xs=2300,qs=2301,Zl=2302,Vs=2400,Hs=2401,ca=2402,lh=2500,rg=2501,yf=0,Va=1,mo=2,og=3200,ag=3201;var ch=0,lg=1,Gi="",Rt="srgb",nn="srgb-linear",ha="linear",dt="srgb";var zs=7680;var $u=519,cg=512,hg=513,ug=514,_f=515,fg=516,dg=517,pg=518,mg=519,$l=35044,vf=35048;var bf="300 es",Yn=2e3,ua=2001;var ci=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Gp=1234567,aa=Math.PI/180,Ys=180/Math.PI;function Zn(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ln[n&255]+ln[n>>8&255]+ln[n>>16&255]+ln[n>>24&255]+"-"+ln[e&255]+ln[e>>8&255]+"-"+ln[e>>16&15|64]+ln[e>>24&255]+"-"+ln[t&63|128]+ln[t>>8&255]+"-"+ln[t>>16&255]+ln[t>>24&255]+ln[i&255]+ln[i>>8&255]+ln[i>>16&255]+ln[i>>24&255]).toLowerCase()}function tt(n,e,t){return Math.max(e,Math.min(t,n))}function Mf(n,e){return(n%e+e)%e}function Ay(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function Ey(n,e,t){return n!==e?(t-n)/(e-n):0}function la(n,e,t){return(1-t)*n+t*e}function Cy(n,e,t,i){return la(n,e,1-Math.exp(-t*i))}function Ry(n,e=1){return e-Math.abs(Mf(n,e*2)-e)}function Iy(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Py(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Ly(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Dy(n,e){return n+Math.random()*(e-n)}function Ny(n){return n*(.5-Math.random())}function Uy(n){n!==void 0&&(Gp=n);let e=Gp+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Fy(n){return n*aa}function Oy(n){return n*Ys}function By(n){return(n&n-1)===0&&n!==0}function ky(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function zy(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Vy(n,e,t,i,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+i)/2),h=o((e+i)/2),u=r((e-i)/2),f=o((e-i)/2),d=r((i-e)/2),p=o((i-e)/2);switch(s){case"XYX":n.set(a*h,l*u,l*f,a*c);break;case"YZY":n.set(l*f,a*h,l*u,a*c);break;case"ZXZ":n.set(l*u,l*f,a*h,a*c);break;case"XZX":n.set(a*h,l*p,l*d,a*c);break;case"YXY":n.set(l*d,a*h,l*p,a*c);break;case"ZYZ":n.set(l*p,l*d,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function qn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function ft(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Sf={DEG2RAD:aa,RAD2DEG:Ys,generateUUID:Zn,clamp:tt,euclideanModulo:Mf,mapLinear:Ay,inverseLerp:Ey,lerp:la,damp:Cy,pingpong:Ry,smoothstep:Iy,smootherstep:Py,randInt:Ly,randFloat:Dy,randFloatSpread:Ny,seededRandom:Uy,degToRad:Fy,radToDeg:Oy,isPowerOfTwo:By,ceilPowerOfTwo:ky,floorPowerOfTwo:zy,setQuaternionFromProperEuler:Vy,normalize:ft,denormalize:qn},qe=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(tt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(tt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Nt=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],f=r[o+0],d=r[o+1],p=r[o+2],x=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=p,e[t+3]=x;return}if(u!==x||l!==f||c!==d||h!==p){let g=1-a,m=l*f+c*d+h*p+u*x,y=m>=0?1:-1,v=1-m*m;if(v>Number.EPSILON){let b=Math.sqrt(v),M=Math.atan2(b,m*y);g=Math.sin(g*M)/b,a=Math.sin(a*M)/b}let _=a*y;if(l=l*g+f*_,c=c*g+d*_,h=h*g+p*_,u=u*g+x*_,g===1-a){let b=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=b,c*=b,h*=b,u*=b}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[o],f=r[o+1],d=r[o+2],p=r[o+3];return e[t]=a*p+h*u+l*d-c*f,e[t+1]=l*p+h*f+c*u-a*d,e[t+2]=c*p+h*d+a*f-l*u,e[t+3]=h*p-a*u-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),u=a(r/2),f=l(i/2),d=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"YXZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"ZXY":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"ZYX":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"YZX":this._x=f*h*u+c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u-f*d*p;break;case"XZY":this._x=f*h*u-c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u+f*d*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=i+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(i>a&&i>u){let d=2*Math.sqrt(1+i-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-i-u);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-i-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(tt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+i*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*i+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-t)*h)/c,f=Math.sin(t*h)/c;return this._w=o*u+this._w*f,this._x=i*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Wp.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Wp.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*i),h=2*(a*t-r*s),u=2*(r*i-o*t);return this.x=t+l*c+o*u-a*h,this.y=i+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this.z=tt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this.z=tt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(tt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Su.copy(this).projectOnVector(e),this.sub(Su)}reflect(e){return this.sub(Su.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(tt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Su=new V,Wp=new Nt,Ye=class n{constructor(e,t,i,s,r,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c)}set(e,t,i,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],f=i[2],d=i[5],p=i[8],x=s[0],g=s[3],m=s[6],y=s[1],v=s[4],_=s[7],b=s[2],M=s[5],A=s[8];return r[0]=o*x+a*y+l*b,r[3]=o*g+a*v+l*M,r[6]=o*m+a*_+l*A,r[1]=c*x+h*y+u*b,r[4]=c*g+h*v+u*M,r[7]=c*m+h*_+u*A,r[2]=f*x+d*y+p*b,r[5]=f*g+d*v+p*M,r[8]=f*m+d*_+p*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,f=a*l-h*r,d=c*r-o*l,p=t*u+i*f+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return e[0]=u*x,e[1]=(s*c-h*i)*x,e[2]=(a*i-s*o)*x,e[3]=f*x,e[4]=(h*t-s*l)*x,e[5]=(s*r-a*t)*x,e[6]=d*x,e[7]=(i*l-c*t)*x,e[8]=(o*t-i*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(wu.makeScale(e,t)),this}rotate(e){return this.premultiply(wu.makeRotation(-e)),this}translate(e,t){return this.premultiply(wu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},wu=new Ye;function wf(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function $r(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function gg(){let n=$r("canvas");return n.style.display="block",n}var Xp={};function jr(n){n in Xp||(Xp[n]=!0,console.warn(n))}function xg(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var qp=new Ye().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Yp=new Ye().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Hy(){let n={enabled:!0,workingColorSpace:nn,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===dt&&(s.r=Di(s.r),s.g=Di(s.g),s.b=Di(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===dt&&(s.r=Zr(s.r),s.g=Zr(s.g),s.b=Zr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Gi?ha:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return jr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return jr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[nn]:{primaries:e,whitePoint:i,transfer:ha,toXYZ:qp,fromXYZ:Yp,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Rt},outputColorSpaceConfig:{drawingBufferColorSpace:Rt}},[Rt]:{primaries:e,whitePoint:i,transfer:dt,toXYZ:qp,fromXYZ:Yp,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Rt}}}),n}var rt=Hy();function Di(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Zr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Nr,jl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Nr===void 0&&(Nr=$r("canvas")),Nr.width=e.width,Nr.height=e.height;let s=Nr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Nr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=$r("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Di(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Di(t[i]/255)*255):t[i]=Di(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Gy=0,Qr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Gy++}),this.uuid=Zn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Tu(s[o].image)):r.push(Tu(s[o]))}else r=Tu(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Tu(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?jl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Wy=0,Au=new V,Gt=class n extends ci{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=ai,s=ai,r=tn,o=Jn,a=Dn,l=$n,c=n.DEFAULT_ANISOTROPY,h=Gi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Wy++}),this.uuid=Zn(),this.name="",this.source=new Qr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new qe(0,0),this.repeat=new qe(1,1),this.center=new qe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ye,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Au).x}get height(){return this.source.getSize(Au).y}get depth(){return this.source.getSize(Au).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==hf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case hs:e.x=e.x-Math.floor(e.x);break;case ai:e.x=e.x<0?0:1;break;case Kr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case hs:e.y=e.y-Math.floor(e.y);break;case ai:e.y=e.y<0?0:1;break;case Kr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Gt.DEFAULT_IMAGE=null;Gt.DEFAULT_MAPPING=hf;Gt.DEFAULT_ANISOTROPY=1;var ht=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],p=l[9],x=l[2],g=l[6],m=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(p+g)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(c+1)/2,_=(d+1)/2,b=(m+1)/2,M=(h+f)/4,A=(u+x)/4,C=(p+g)/4;return v>_&&v>b?v<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(v),s=M/i,r=A/i):_>b?_<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),i=M/s,r=C/s):b<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),i=A/r,s=C/r),this.set(i,s,r,t),this}let y=Math.sqrt((g-p)*(g-p)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(g-p)/y,this.y=(u-x)/y,this.z=(f-h)/y,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this.z=tt(this.z,e.z,t.z),this.w=tt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this.z=tt(this.z,e,t),this.w=tt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(tt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ql=class extends ci{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:tn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new ht(0,0,e,t),this.scissorTest=!1,this.viewport=new ht(0,0,e,t);let s={width:e,height:t,depth:i.depth},r=new Gt(s);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:tn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Qr(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},hi=class extends Ql{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},fa=class extends Gt{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=en,this.minFilter=en,this.wrapR=ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ec=class extends Gt{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=en,this.minFilter=en,this.wrapR=ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var In=class{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Gn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Gn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Gn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Gn):Gn.fromBufferAttribute(r,o),Gn.applyMatrix4(e.matrixWorld),this.expandByPoint(Gn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),wl.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),wl.copy(i.boundingBox)),wl.applyMatrix4(e.matrixWorld),this.union(wl)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Gn),Gn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Qo),Tl.subVectors(this.max,Qo),Ur.subVectors(e.a,Qo),Fr.subVectors(e.b,Qo),Or.subVectors(e.c,Qo),ns.subVectors(Fr,Ur),is.subVectors(Or,Fr),Fs.subVectors(Ur,Or);let t=[0,-ns.z,ns.y,0,-is.z,is.y,0,-Fs.z,Fs.y,ns.z,0,-ns.x,is.z,0,-is.x,Fs.z,0,-Fs.x,-ns.y,ns.x,0,-is.y,is.x,0,-Fs.y,Fs.x,0];return!Eu(t,Ur,Fr,Or,Tl)||(t=[1,0,0,0,1,0,0,0,1],!Eu(t,Ur,Fr,Or,Tl))?!1:(Al.crossVectors(ns,is),t=[Al.x,Al.y,Al.z],Eu(t,Ur,Fr,Or,Tl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Gn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Gn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ei[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ei[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ei[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ei[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ei[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ei[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ei[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ei[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ei),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ei=[new V,new V,new V,new V,new V,new V,new V,new V],Gn=new V,wl=new In,Ur=new V,Fr=new V,Or=new V,ns=new V,is=new V,Fs=new V,Qo=new V,Tl=new V,Al=new V,Os=new V;function Eu(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Os.fromArray(n,r);let a=s.x*Math.abs(Os.x)+s.y*Math.abs(Os.y)+s.z*Math.abs(Os.z),l=e.dot(Os),c=t.dot(Os),h=i.dot(Os);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Xy=new In,ea=new V,Cu=new V,vn=class{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Xy.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ea.subVectors(e,this.center);let t=ea.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(ea,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Cu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ea.copy(e.center).add(Cu)),this.expandByPoint(ea.copy(e.center).sub(Cu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ci=new V,Ru=new V,El=new V,ss=new V,Iu=new V,Cl=new V,Pu=new V,Zs=class{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ci)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ci.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ci.copy(this.origin).addScaledVector(this.direction,t),Ci.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Ru.copy(e).add(t).multiplyScalar(.5),El.copy(t).sub(e).normalize(),ss.copy(this.origin).sub(Ru);let r=e.distanceTo(t)*.5,o=-this.direction.dot(El),a=ss.dot(this.direction),l=-ss.dot(El),c=ss.lengthSq(),h=Math.abs(1-o*o),u,f,d,p;if(h>0)if(u=o*l-a,f=o*a-l,p=r*h,u>=0)if(f>=-p)if(f<=p){let x=1/h;u*=x,f*=x,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-p?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=p?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Ru).addScaledVector(El,f),d}intersectSphere(e,t){Ci.subVectors(e.center,this.origin);let i=Ci.dot(this.direction),s=Ci.dot(Ci)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(i=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(i=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Ci)!==null}intersectTriangle(e,t,i,s,r){Iu.subVectors(t,e),Cl.subVectors(i,e),Pu.crossVectors(Iu,Cl);let o=this.direction.dot(Pu),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ss.subVectors(this.origin,e);let l=a*this.direction.dot(Cl.crossVectors(ss,Cl));if(l<0)return null;let c=a*this.direction.dot(Iu.cross(ss));if(c<0||l+c>o)return null;let h=-a*ss.dot(Pu);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Je=class n{constructor(e,t,i,s,r,o,a,l,c,h,u,f,d,p,x,g){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c,h,u,f,d,p,x,g)}set(e,t,i,s,r,o,a,l,c,h,u,f,d,p,x,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=f,m[3]=d,m[7]=p,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/Br.setFromMatrixColumn(e,0).length(),r=1/Br.setFromMatrixColumn(e,1).length(),o=1/Br.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=o*h,d=o*u,p=a*h,x=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=d+p*c,t[5]=f-x*c,t[9]=-a*l,t[2]=x-f*c,t[6]=p+d*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*h,d=l*u,p=c*h,x=c*u;t[0]=f+x*a,t[4]=p*a-d,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=d*a-p,t[6]=x+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*h,d=l*u,p=c*h,x=c*u;t[0]=f-x*a,t[4]=-o*u,t[8]=p+d*a,t[1]=d+p*a,t[5]=o*h,t[9]=x-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*h,d=o*u,p=a*h,x=a*u;t[0]=l*h,t[4]=p*c-d,t[8]=f*c+x,t[1]=l*u,t[5]=x*c+f,t[9]=d*c-p,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,d=o*c,p=a*l,x=a*c;t[0]=l*h,t[4]=x-f*u,t[8]=p*u+d,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=d*u+p,t[10]=f-x*u}else if(e.order==="XZY"){let f=o*l,d=o*c,p=a*l,x=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+x,t[5]=o*h,t[9]=d*u-p,t[2]=p*u-d,t[6]=a*h,t[10]=x*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(qy,e,Yy)}lookAt(e,t,i){let s=this.elements;return Cn.subVectors(e,t),Cn.lengthSq()===0&&(Cn.z=1),Cn.normalize(),rs.crossVectors(i,Cn),rs.lengthSq()===0&&(Math.abs(i.z)===1?Cn.x+=1e-4:Cn.z+=1e-4,Cn.normalize(),rs.crossVectors(i,Cn)),rs.normalize(),Rl.crossVectors(Cn,rs),s[0]=rs.x,s[4]=Rl.x,s[8]=Cn.x,s[1]=rs.y,s[5]=Rl.y,s[9]=Cn.y,s[2]=rs.z,s[6]=Rl.z,s[10]=Cn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],f=i[9],d=i[13],p=i[2],x=i[6],g=i[10],m=i[14],y=i[3],v=i[7],_=i[11],b=i[15],M=s[0],A=s[4],C=s[8],S=s[12],T=s[1],R=s[5],P=s[9],N=s[13],B=s[2],O=s[6],D=s[10],G=s[14],k=s[3],Y=s[7],ee=s[11],se=s[15];return r[0]=o*M+a*T+l*B+c*k,r[4]=o*A+a*R+l*O+c*Y,r[8]=o*C+a*P+l*D+c*ee,r[12]=o*S+a*N+l*G+c*se,r[1]=h*M+u*T+f*B+d*k,r[5]=h*A+u*R+f*O+d*Y,r[9]=h*C+u*P+f*D+d*ee,r[13]=h*S+u*N+f*G+d*se,r[2]=p*M+x*T+g*B+m*k,r[6]=p*A+x*R+g*O+m*Y,r[10]=p*C+x*P+g*D+m*ee,r[14]=p*S+x*N+g*G+m*se,r[3]=y*M+v*T+_*B+b*k,r[7]=y*A+v*R+_*O+b*Y,r[11]=y*C+v*P+_*D+b*ee,r[15]=y*S+v*N+_*G+b*se,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],d=e[14],p=e[3],x=e[7],g=e[11],m=e[15];return p*(+r*l*u-s*c*u-r*a*f+i*c*f+s*a*d-i*l*d)+x*(+t*l*d-t*c*f+r*o*f-s*o*d+s*c*h-r*l*h)+g*(+t*c*u-t*a*d-r*o*u+i*o*d+r*a*h-i*c*h)+m*(-s*a*h-t*l*u+t*a*f+s*o*u-i*o*f+i*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],d=e[11],p=e[12],x=e[13],g=e[14],m=e[15],y=u*g*c-x*f*c+x*l*d-a*g*d-u*l*m+a*f*m,v=p*f*c-h*g*c-p*l*d+o*g*d+h*l*m-o*f*m,_=h*x*c-p*u*c+p*a*d-o*x*d-h*a*m+o*u*m,b=p*u*l-h*x*l-p*a*f+o*x*f+h*a*g-o*u*g,M=t*y+i*v+s*_+r*b;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/M;return e[0]=y*A,e[1]=(x*f*r-u*g*r-x*s*d+i*g*d+u*s*m-i*f*m)*A,e[2]=(a*g*r-x*l*r+x*s*c-i*g*c-a*s*m+i*l*m)*A,e[3]=(u*l*r-a*f*r-u*s*c+i*f*c+a*s*d-i*l*d)*A,e[4]=v*A,e[5]=(h*g*r-p*f*r+p*s*d-t*g*d-h*s*m+t*f*m)*A,e[6]=(p*l*r-o*g*r-p*s*c+t*g*c+o*s*m-t*l*m)*A,e[7]=(o*f*r-h*l*r+h*s*c-t*f*c-o*s*d+t*l*d)*A,e[8]=_*A,e[9]=(p*u*r-h*x*r-p*i*d+t*x*d+h*i*m-t*u*m)*A,e[10]=(o*x*r-p*a*r+p*i*c-t*x*c-o*i*m+t*a*m)*A,e[11]=(h*a*r-o*u*r-h*i*c+t*u*c+o*i*d-t*a*d)*A,e[12]=b*A,e[13]=(h*x*s-p*u*s+p*i*f-t*x*f-h*i*g+t*u*g)*A,e[14]=(p*a*s-o*x*s-p*i*l+t*x*l+o*i*g-t*a*g)*A,e[15]=(o*u*s-h*a*s+h*i*l-t*u*l-o*i*f+t*a*f)*A,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,f=r*c,d=r*h,p=r*u,x=o*h,g=o*u,m=a*u,y=l*c,v=l*h,_=l*u,b=i.x,M=i.y,A=i.z;return s[0]=(1-(x+m))*b,s[1]=(d+_)*b,s[2]=(p-v)*b,s[3]=0,s[4]=(d-_)*M,s[5]=(1-(f+m))*M,s[6]=(g+y)*M,s[7]=0,s[8]=(p+v)*A,s[9]=(g-y)*A,s[10]=(1-(f+x))*A,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=Br.set(s[0],s[1],s[2]).length(),o=Br.set(s[4],s[5],s[6]).length(),a=Br.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Wn.copy(this);let c=1/r,h=1/o,u=1/a;return Wn.elements[0]*=c,Wn.elements[1]*=c,Wn.elements[2]*=c,Wn.elements[4]*=h,Wn.elements[5]*=h,Wn.elements[6]*=h,Wn.elements[8]*=u,Wn.elements[9]*=u,Wn.elements[10]*=u,t.setFromRotationMatrix(Wn),i.x=r,i.y=o,i.z=a,this}makePerspective(e,t,i,s,r,o,a=Yn,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(i-s),f=(t+e)/(t-e),d=(i+s)/(i-s),p,x;if(l)p=r/(o-r),x=o*r/(o-r);else if(a===Yn)p=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===ua)p=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=Yn,l=!1){let c=this.elements,h=2/(t-e),u=2/(i-s),f=-(t+e)/(t-e),d=-(i+s)/(i-s),p,x;if(l)p=1/(o-r),x=o/(o-r);else if(a===Yn)p=-2/(o-r),x=-(o+r)/(o-r);else if(a===ua)p=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Br=new V,Wn=new Je,qy=new V(0,0,0),Yy=new V(1,1,1),rs=new V,Rl=new V,Cn=new V,Zp=new Je,Kp=new Nt,Bn=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(tt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-tt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(tt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-tt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(tt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-tt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Zp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Zp,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Kp.setFromEuler(this),this.setFromQuaternion(Kp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Bn.DEFAULT_ORDER="XYZ";var da=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Zy=0,Jp=new V,kr=new Nt,Ri=new Je,Il=new V,ta=new V,Ky=new V,Jy=new Nt,$p=new V(1,0,0),jp=new V(0,1,0),Qp=new V(0,0,1),em={type:"added"},$y={type:"removed"},zr={type:"childadded",child:null},Lu={type:"childremoved",child:null},gt=class n extends ci{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Zy++}),this.uuid=Zn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new V,t=new Bn,i=new Nt,s=new V(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Je},normalMatrix:{value:new Ye}}),this.matrix=new Je,this.matrixWorld=new Je,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new da,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return kr.setFromAxisAngle(e,t),this.quaternion.multiply(kr),this}rotateOnWorldAxis(e,t){return kr.setFromAxisAngle(e,t),this.quaternion.premultiply(kr),this}rotateX(e){return this.rotateOnAxis($p,e)}rotateY(e){return this.rotateOnAxis(jp,e)}rotateZ(e){return this.rotateOnAxis(Qp,e)}translateOnAxis(e,t){return Jp.copy(e).applyQuaternion(this.quaternion),this.position.add(Jp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis($p,e)}translateY(e){return this.translateOnAxis(jp,e)}translateZ(e){return this.translateOnAxis(Qp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ri.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Il.copy(e):Il.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),ta.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ri.lookAt(ta,Il,this.up):Ri.lookAt(Il,ta,this.up),this.quaternion.setFromRotationMatrix(Ri),s&&(Ri.extractRotation(s.matrixWorld),kr.setFromRotationMatrix(Ri),this.quaternion.premultiply(kr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(em),zr.child=e,this.dispatchEvent(zr),zr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent($y),Lu.child=e,this.dispatchEvent(Lu),Lu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ri.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ri.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ri),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(em),zr.child=e,this.dispatchEvent(zr),zr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ta,e,Ky),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ta,Jy,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),d=o(e.animations),p=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),p.length>0&&(i.nodes=p)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};gt.DEFAULT_UP=new V(0,1,0);gt.DEFAULT_MATRIX_AUTO_UPDATE=!0;gt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Xn=new V,Ii=new V,Du=new V,Pi=new V,Vr=new V,Hr=new V,tm=new V,Nu=new V,Uu=new V,Fu=new V,Ou=new ht,Bu=new ht,ku=new ht,ls=class n{constructor(e=new V,t=new V,i=new V){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Xn.subVectors(e,t),s.cross(Xn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Xn.subVectors(s,t),Ii.subVectors(i,t),Du.subVectors(e,t);let o=Xn.dot(Xn),a=Xn.dot(Ii),l=Xn.dot(Du),c=Ii.dot(Ii),h=Ii.dot(Du),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-a*h)*f,p=(o*h-a*l)*f;return r.set(1-d-p,p,d)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Pi)===null?!1:Pi.x>=0&&Pi.y>=0&&Pi.x+Pi.y<=1}static getInterpolation(e,t,i,s,r,o,a,l){return this.getBarycoord(e,t,i,s,Pi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Pi.x),l.addScaledVector(o,Pi.y),l.addScaledVector(a,Pi.z),l)}static getInterpolatedAttribute(e,t,i,s,r,o){return Ou.setScalar(0),Bu.setScalar(0),ku.setScalar(0),Ou.fromBufferAttribute(e,t),Bu.fromBufferAttribute(e,i),ku.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Ou,r.x),o.addScaledVector(Bu,r.y),o.addScaledVector(ku,r.z),o}static isFrontFacing(e,t,i,s){return Xn.subVectors(i,t),Ii.subVectors(e,t),Xn.cross(Ii).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Xn.subVectors(this.c,this.b),Ii.subVectors(this.a,this.b),Xn.cross(Ii).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;Vr.subVectors(s,i),Hr.subVectors(r,i),Nu.subVectors(e,i);let l=Vr.dot(Nu),c=Hr.dot(Nu);if(l<=0&&c<=0)return t.copy(i);Uu.subVectors(e,s);let h=Vr.dot(Uu),u=Hr.dot(Uu);if(h>=0&&u<=h)return t.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(i).addScaledVector(Vr,o);Fu.subVectors(e,r);let d=Vr.dot(Fu),p=Hr.dot(Fu);if(p>=0&&d<=p)return t.copy(r);let x=d*c-l*p;if(x<=0&&c>=0&&p<=0)return a=c/(c-p),t.copy(i).addScaledVector(Hr,a);let g=h*p-d*u;if(g<=0&&u-h>=0&&d-p>=0)return tm.subVectors(r,s),a=(u-h)/(u-h+(d-p)),t.copy(s).addScaledVector(tm,a);let m=1/(g+x+f);return o=x*m,a=f*m,t.copy(i).addScaledVector(Vr,o).addScaledVector(Hr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},yg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},os={h:0,s:0,l:0},Pl={h:0,s:0,l:0};function zu(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Oe=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Rt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,rt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=rt.workingColorSpace){return this.r=e,this.g=t,this.b=i,rt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=rt.workingColorSpace){if(e=Mf(e,1),t=tt(t,0,1),i=tt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=zu(o,r,e+1/3),this.g=zu(o,r,e),this.b=zu(o,r,e-1/3)}return rt.colorSpaceToWorking(this,s),this}setStyle(e,t=Rt){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Rt){let i=yg[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Di(e.r),this.g=Di(e.g),this.b=Di(e.b),this}copyLinearToSRGB(e){return this.r=Zr(e.r),this.g=Zr(e.g),this.b=Zr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Rt){return rt.workingToColorSpace(cn.copy(this),e),Math.round(tt(cn.r*255,0,255))*65536+Math.round(tt(cn.g*255,0,255))*256+Math.round(tt(cn.b*255,0,255))}getHexString(e=Rt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=rt.workingColorSpace){rt.workingToColorSpace(cn.copy(this),t);let i=cn.r,s=cn.g,r=cn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=rt.workingColorSpace){return rt.workingToColorSpace(cn.copy(this),t),e.r=cn.r,e.g=cn.g,e.b=cn.b,e}getStyle(e=Rt){rt.workingToColorSpace(cn.copy(this),e);let t=cn.r,i=cn.g,s=cn.b;return e!==Rt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(os),this.setHSL(os.h+e,os.s+t,os.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(os),e.getHSL(Pl);let i=la(os.h,Pl.h,t),s=la(os.s,Pl.s,t),r=la(os.l,Pl.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},cn=new Oe;Oe.NAMES=yg;var jy=0,xn=class extends ci{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:jy++}),this.uuid=Zn(),this.name="",this.type="Material",this.blending=Gs,this.side=Kn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Kl,this.blendDst=Jl,this.blendEquation=cs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Oe(0,0,0),this.blendAlpha=0,this.depthFunc=Ws,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=$u,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=zs,this.stencilZFail=zs,this.stencilZPass=zs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Gs&&(i.blending=this.blending),this.side!==Kn&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Kl&&(i.blendSrc=this.blendSrc),this.blendDst!==Jl&&(i.blendDst=this.blendDst),this.blendEquation!==cs&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Ws&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==$u&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==zs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==zs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==zs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Ut=class extends xn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bn,this.combine=Sc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Bt=new V,Ll=new qe,Qy=0,Lt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Qy++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=$l,this.updateRanges=[],this.gpuType=kn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Ll.fromBufferAttribute(this,t),Ll.applyMatrix3(e),this.setXY(t,Ll.x,Ll.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Bt.fromBufferAttribute(this,t),Bt.applyMatrix3(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Bt.fromBufferAttribute(this,t),Bt.applyMatrix4(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Bt.fromBufferAttribute(this,t),Bt.applyNormalMatrix(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Bt.fromBufferAttribute(this,t),Bt.transformDirection(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=qn(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=ft(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=qn(t,this.array)),t}setX(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=qn(t,this.array)),t}setY(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=qn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=qn(t,this.array)),t}setW(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=ft(t,this.array),i=ft(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=ft(t,this.array),i=ft(i,this.array),s=ft(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=ft(t,this.array),i=ft(i,this.array),s=ft(s,this.array),r=ft(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==$l&&(e.usage=this.usage),e}};var pa=class extends Lt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var ma=class extends Lt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Dt=class extends Lt{constructor(e,t,i){super(new Float32Array(e),t,i)}},e_=0,On=new Je,Vu=new gt,Gr=new V,Rn=new In,na=new In,Zt=new V,Jt=class n extends ci{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:e_++}),this.uuid=Zn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(wf(e)?ma:pa)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Ye().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return On.makeRotationFromQuaternion(e),this.applyMatrix4(On),this}rotateX(e){return On.makeRotationX(e),this.applyMatrix4(On),this}rotateY(e){return On.makeRotationY(e),this.applyMatrix4(On),this}rotateZ(e){return On.makeRotationZ(e),this.applyMatrix4(On),this}translate(e,t,i){return On.makeTranslation(e,t,i),this.applyMatrix4(On),this}scale(e,t,i){return On.makeScale(e,t,i),this.applyMatrix4(On),this}lookAt(e){return Vu.lookAt(e),Vu.updateMatrix(),this.applyMatrix4(Vu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Gr).negate(),this.translate(Gr.x,Gr.y,Gr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Dt(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new In);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Rn.setFromBufferAttribute(r),this.morphTargetsRelative?(Zt.addVectors(this.boundingBox.min,Rn.min),this.boundingBox.expandByPoint(Zt),Zt.addVectors(this.boundingBox.max,Rn.max),this.boundingBox.expandByPoint(Zt)):(this.boundingBox.expandByPoint(Rn.min),this.boundingBox.expandByPoint(Rn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new vn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(e){let i=this.boundingSphere.center;if(Rn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];na.setFromBufferAttribute(a),this.morphTargetsRelative?(Zt.addVectors(Rn.min,na.min),Rn.expandByPoint(Zt),Zt.addVectors(Rn.max,na.max),Rn.expandByPoint(Zt)):(Rn.expandByPoint(na.min),Rn.expandByPoint(na.max))}Rn.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)Zt.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Zt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Zt.fromBufferAttribute(a,c),l&&(Gr.fromBufferAttribute(e,c),Zt.add(Gr)),s=Math.max(s,i.distanceToSquared(Zt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Lt(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let C=0;C<i.count;C++)a[C]=new V,l[C]=new V;let c=new V,h=new V,u=new V,f=new qe,d=new qe,p=new qe,x=new V,g=new V;function m(C,S,T){c.fromBufferAttribute(i,C),h.fromBufferAttribute(i,S),u.fromBufferAttribute(i,T),f.fromBufferAttribute(r,C),d.fromBufferAttribute(r,S),p.fromBufferAttribute(r,T),h.sub(c),u.sub(c),d.sub(f),p.sub(f);let R=1/(d.x*p.y-p.x*d.y);isFinite(R)&&(x.copy(h).multiplyScalar(p.y).addScaledVector(u,-d.y).multiplyScalar(R),g.copy(u).multiplyScalar(d.x).addScaledVector(h,-p.x).multiplyScalar(R),a[C].add(x),a[S].add(x),a[T].add(x),l[C].add(g),l[S].add(g),l[T].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let C=0,S=y.length;C<S;++C){let T=y[C],R=T.start,P=T.count;for(let N=R,B=R+P;N<B;N+=3)m(e.getX(N+0),e.getX(N+1),e.getX(N+2))}let v=new V,_=new V,b=new V,M=new V;function A(C){b.fromBufferAttribute(s,C),M.copy(b);let S=a[C];v.copy(S),v.sub(b.multiplyScalar(b.dot(S))).normalize(),_.crossVectors(M,S);let R=_.dot(l[C])<0?-1:1;o.setXYZW(C,v.x,v.y,v.z,R)}for(let C=0,S=y.length;C<S;++C){let T=y[C],R=T.start,P=T.count;for(let N=R,B=R+P;N<B;N+=3)A(e.getX(N+0)),A(e.getX(N+1)),A(e.getX(N+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Lt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let s=new V,r=new V,o=new V,a=new V,l=new V,c=new V,h=new V,u=new V;if(e)for(let f=0,d=e.count;f<d;f+=3){let p=e.getX(f+0),x=e.getX(f+1),g=e.getX(f+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,g),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,p),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,g),a.add(h),l.add(h),c.add(h),i.setXYZ(p,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Zt.fromBufferAttribute(e,t),Zt.normalize(),e.setXYZ(t,Zt.x,Zt.y,Zt.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),d=0,p=0;for(let x=0,g=l.length;x<g;x++){a.isInterleavedBufferAttribute?d=l[x]*a.data.stride+a.offset:d=l[x]*h;for(let m=0;m<h;m++)f[p++]=c[d++]}return new Lt(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,i);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=e(f,i);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},nm=new Je,Bs=new Zs,Dl=new vn,im=new V,Nl=new V,Ul=new V,Fl=new V,Hu=new V,Ol=new V,sm=new V,Bl=new V,$e=class extends gt{constructor(e=new Jt,t=new Ut){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Ol.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(Hu.fromBufferAttribute(u,e),o?Ol.addScaledVector(Hu,h):Ol.addScaledVector(Hu.sub(t),h))}t.add(Ol)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Dl.copy(i.boundingSphere),Dl.applyMatrix4(r),Bs.copy(e.ray).recast(e.near),!(Dl.containsPoint(Bs.origin)===!1&&(Bs.intersectSphere(Dl,im)===null||Bs.origin.distanceToSquared(im)>(e.far-e.near)**2))&&(nm.copy(r).invert(),Bs.copy(e.ray).applyMatrix4(nm),!(i.boundingBox!==null&&Bs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Bs)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=f.length;p<x;p++){let g=f[p],m=o[g.materialIndex],y=Math.max(g.start,d.start),v=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let _=y,b=v;_<b;_+=3){let M=a.getX(_),A=a.getX(_+1),C=a.getX(_+2);s=kl(this,m,e,i,c,h,u,M,A,C),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let g=p,m=x;g<m;g+=3){let y=a.getX(g),v=a.getX(g+1),_=a.getX(g+2);s=kl(this,o,e,i,c,h,u,y,v,_),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,x=f.length;p<x;p++){let g=f[p],m=o[g.materialIndex],y=Math.max(g.start,d.start),v=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let _=y,b=v;_<b;_+=3){let M=_,A=_+1,C=_+2;s=kl(this,m,e,i,c,h,u,M,A,C),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let g=p,m=x;g<m;g+=3){let y=g,v=g+1,_=g+2;s=kl(this,o,e,i,c,h,u,y,v,_),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function t_(n,e,t,i,s,r,o,a){let l;if(e.side===rn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,e.side===Kn,a),l===null)return null;Bl.copy(a),Bl.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Bl);return c<t.near||c>t.far?null:{distance:c,point:Bl.clone(),object:n}}function kl(n,e,t,i,s,r,o,a,l,c){n.getVertexPosition(a,Nl),n.getVertexPosition(l,Ul),n.getVertexPosition(c,Fl);let h=t_(n,e,t,i,Nl,Ul,Fl,sm);if(h){let u=new V;ls.getBarycoord(sm,Nl,Ul,Fl,u),s&&(h.uv=ls.getInterpolatedAttribute(s,a,l,c,u,new qe)),r&&(h.uv1=ls.getInterpolatedAttribute(r,a,l,c,u,new qe)),o&&(h.normal=ls.getInterpolatedAttribute(o,a,l,c,u,new V),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new V,materialIndex:0};ls.getNormal(Nl,Ul,Fl,f.normal),h.face=f,h.barycoord=u}return h}var ui=class n extends Jt{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,d=0;p("z","y","x",-1,-1,i,t,e,o,r,0),p("z","y","x",1,-1,i,t,-e,o,r,1),p("x","z","y",1,1,e,i,t,s,o,2),p("x","z","y",1,-1,e,i,-t,s,o,3),p("x","y","z",1,-1,e,t,i,s,r,4),p("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Dt(c,3)),this.setAttribute("normal",new Dt(h,3)),this.setAttribute("uv",new Dt(u,2));function p(x,g,m,y,v,_,b,M,A,C,S){let T=_/A,R=b/C,P=_/2,N=b/2,B=M/2,O=A+1,D=C+1,G=0,k=0,Y=new V;for(let ee=0;ee<D;ee++){let se=ee*R-N;for(let he=0;he<O;he++){let ge=he*T-P;Y[x]=ge*y,Y[g]=se*v,Y[m]=B,c.push(Y.x,Y.y,Y.z),Y[x]=0,Y[g]=0,Y[m]=M>0?1:-1,h.push(Y.x,Y.y,Y.z),u.push(he/A),u.push(1-ee/C),G+=1}}for(let ee=0;ee<C;ee++)for(let se=0;se<A;se++){let he=f+se+O*ee,ge=f+se+O*(ee+1),Ie=f+(se+1)+O*(ee+1),_e=f+(se+1)+O*ee;l.push(he,ge,_e),l.push(ge,Ie,_e),k+=6}a.addGroup(d,k,S),d+=k,f+=G}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function sr(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function hn(n){let e={};for(let t=0;t<n.length;t++){let i=sr(n[t]);for(let s in i)e[s]=i[s]}return e}function n_(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Tf(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:rt.workingColorSpace}var _g={clone:sr,merge:hn},i_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,s_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Pn=class extends xn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=i_,this.fragmentShader=s_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=sr(e.uniforms),this.uniformsGroups=n_(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},ga=class extends gt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Je,this.projectionMatrix=new Je,this.projectionMatrixInverse=new Je,this.coordinateSystem=Yn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},as=new V,rm=new qe,om=new qe,Kt=class extends ga{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ys*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(aa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ys*2*Math.atan(Math.tan(aa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){as.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(as.x,as.y).multiplyScalar(-e/as.z),as.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(as.x,as.y).multiplyScalar(-e/as.z)}getViewSize(e,t){return this.getViewBounds(e,rm,om),t.subVectors(om,rm)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(aa*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Wr=-90,Xr=1,tc=class extends gt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Kt(Wr,Xr,e,t);s.layers=this.layers,this.add(s);let r=new Kt(Wr,Xr,e,t);r.layers=this.layers,this.add(r);let o=new Kt(Wr,Xr,e,t);o.layers=this.layers,this.add(o);let a=new Kt(Wr,Xr,e,t);a.layers=this.layers,this.add(a);let l=new Kt(Wr,Xr,e,t);l.layers=this.layers,this.add(l);let c=new Kt(Wr,Xr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Yn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ua)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,o),e.setRenderTarget(i,2,s),e.render(t,a),e.setRenderTarget(i,3,s),e.render(t,l),e.setRenderTarget(i,4,s),e.render(t,c),i.texture.generateMipmaps=x,e.setRenderTarget(i,5,s),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},xa=class extends Gt{constructor(e=[],t=tr,i,s,r,o,a,l,c,h){super(e,t,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},nc=class extends hi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new xa(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ui(5,5,5),r=new Pn({name:"CubemapFromEquirect",uniforms:sr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:rn,blending:Vi});r.uniforms.tEquirect.value=t;let o=new $e(s,r),a=t.minFilter;return t.minFilter===Jn&&(t.minFilter=tn),new tc(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},Tt=class extends gt{constructor(){super(),this.isGroup=!0,this.type="Group"}},r_={type:"move"},eo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Tt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Tt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Tt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let g=t.getJointPose(x,i),m=this._getHandJoint(c,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,p=.005;c.inputState.pinching&&f>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(r_)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Tt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}};var Ks=class extends gt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Bn,this.environmentIntensity=1,this.environmentRotation=new Bn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},to=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=$l,this.updateRanges=[],this.version=0,this.uuid=Zn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Zn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Zn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},gn=new V,no=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)gn.fromBufferAttribute(this,t),gn.applyMatrix4(e),this.setXYZ(t,gn.x,gn.y,gn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)gn.fromBufferAttribute(this,t),gn.applyNormalMatrix(e),this.setXYZ(t,gn.x,gn.y,gn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)gn.fromBufferAttribute(this,t),gn.transformDirection(e),this.setXYZ(t,gn.x,gn.y,gn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=qn(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=ft(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=ft(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=ft(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=ft(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=ft(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=qn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=qn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=qn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=qn(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=ft(t,this.array),i=ft(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=ft(t,this.array),i=ft(i,this.array),s=ft(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=ft(t,this.array),i=ft(i,this.array),s=ft(s,this.array),r=ft(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Lt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var am=new V,lm=new ht,cm=new ht,o_=new V,hm=new Je,zl=new V,Gu=new vn,um=new Je,Wu=new Zs,ya=class extends $e{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Ju,this.bindMatrix=new Je,this.bindMatrixInverse=new Je,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new In),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,zl),this.boundingBox.expandByPoint(zl)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new vn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,zl),this.boundingSphere.expandByPoint(zl)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Gu.copy(this.boundingSphere),Gu.applyMatrix4(s),e.ray.intersectsSphere(Gu)!==!1&&(um.copy(s).invert(),Wu.copy(e.ray).applyMatrix4(um),!(this.boundingBox!==null&&Wu.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Wu)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new ht,t=this.geometry.attributes.skinWeight;for(let i=0,s=t.count;i<s;i++){e.fromBufferAttribute(t,i);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Ju?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===tg?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,s=this.geometry;lm.fromBufferAttribute(s.attributes.skinIndex,e),cm.fromBufferAttribute(s.attributes.skinWeight,e),am.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=cm.getComponent(r);if(o!==0){let a=lm.getComponent(r);hm.multiplyMatrices(i.bones[a].matrixWorld,i.boneInverses[a]),t.addScaledVector(o_.copy(am).applyMatrix4(hm),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},io=class extends gt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Js=class extends Gt{constructor(e=null,t=1,i=1,s,r,o,a,l,c=en,h=en,u,f){super(null,o,a,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},fm=new Je,a_=new Je,_a=class n{constructor(e=[],t=[]){this.uuid=Zn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new Je)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new Je;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:a_;fm.multiplyMatrices(a,t[r]),fm.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new Js(t,e,e,Dn,kn);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,s=e.bones.length;i<s;i++){let r=e.bones[i],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new io),this.bones.push(o),this.boneInverses.push(new Je().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=i[s];e.boneInverses.push(a.toArray())}return e}},us=class extends Lt{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},qr=new Je,dm=new Je,Vl=[],pm=new In,l_=new Je,ia=new $e,sa=new vn,Ni=class extends $e{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new us(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,l_)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new In),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,qr),pm.copy(e.boundingBox).applyMatrix4(qr),this.boundingBox.union(pm)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new vn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,qr),sa.copy(e.boundingSphere).applyMatrix4(qr),this.boundingSphere.union(sa)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(ia.geometry=this.geometry,ia.material=this.material,ia.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),sa.copy(this.boundingSphere),sa.applyMatrix4(i),e.ray.intersectsSphere(sa)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,qr),dm.multiplyMatrices(i,qr),ia.matrixWorld=dm,ia.raycast(e,Vl);for(let o=0,a=Vl.length;o<a;o++){let l=Vl[o];l.instanceId=r,l.object=this,t.push(l)}Vl.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new us(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Js(new Float32Array(s*this.count),s,this.count,Ic,kn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;r[l]=a,r.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Xu=new V,c_=new V,h_=new Ye,oi=class{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Xu.subVectors(i,t).cross(c_.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Xu),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||h_.getNormalMatrix(e),s=this.coplanarPoint(Xu).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ks=new vn,u_=new qe(.5,.5),Hl=new V,so=class{constructor(e=new oi,t=new oi,i=new oi,s=new oi,r=new oi,o=new oi){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Yn,i=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],p=r[8],x=r[9],g=r[10],m=r[11],y=r[12],v=r[13],_=r[14],b=r[15];if(s[0].setComponents(c-o,d-h,m-p,b-y).normalize(),s[1].setComponents(c+o,d+h,m+p,b+y).normalize(),s[2].setComponents(c+a,d+u,m+x,b+v).normalize(),s[3].setComponents(c-a,d-u,m-x,b-v).normalize(),i)s[4].setComponents(l,f,g,_).normalize(),s[5].setComponents(c-l,d-f,m-g,b-_).normalize();else if(s[4].setComponents(c-l,d-f,m-g,b-_).normalize(),t===Yn)s[5].setComponents(c+l,d+f,m+g,b+_).normalize();else if(t===ua)s[5].setComponents(l,f,g,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ks.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ks.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ks)}intersectsSprite(e){ks.center.set(0,0,0);let t=u_.distanceTo(e.center);return ks.radius=.7071067811865476+t,ks.applyMatrix4(e.matrixWorld),this.intersectsSphere(ks)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Hl.x=s.normal.x>0?e.max.x:e.min.x,Hl.y=s.normal.y>0?e.max.y:e.min.y,Hl.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Hl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var ro=class extends xn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Oe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},ic=new V,sc=new V,mm=new Je,ra=new Zs,Gl=new vn,qu=new V,gm=new V,$s=class extends gt{constructor(e=new Jt,t=new ro){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)ic.fromBufferAttribute(t,s-1),sc.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=ic.distanceTo(sc);e.setAttribute("lineDistance",new Dt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Gl.copy(i.boundingSphere),Gl.applyMatrix4(s),Gl.radius+=r,e.ray.intersectsSphere(Gl)===!1)return;mm.copy(s).invert(),ra.copy(e.ray).applyMatrix4(mm);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=i.index,f=i.attributes.position;if(h!==null){let d=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let x=d,g=p-1;x<g;x+=c){let m=h.getX(x),y=h.getX(x+1),v=Wl(this,e,ra,l,m,y,x);v&&t.push(v)}if(this.isLineLoop){let x=h.getX(p-1),g=h.getX(d),m=Wl(this,e,ra,l,x,g,p-1);m&&t.push(m)}}else{let d=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let x=d,g=p-1;x<g;x+=c){let m=Wl(this,e,ra,l,x,x+1,x);m&&t.push(m)}if(this.isLineLoop){let x=Wl(this,e,ra,l,p-1,d,p-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Wl(n,e,t,i,s,r,o){let a=n.geometry.attributes.position;if(ic.fromBufferAttribute(a,s),sc.fromBufferAttribute(a,r),t.distanceSqToSegment(ic,sc,qu,gm)>i)return;qu.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(qu);if(!(c<e.near||c>e.far))return{distance:c,point:gm.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var xm=new V,ym=new V,va=class extends $s{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)xm.fromBufferAttribute(t,s),ym.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+xm.distanceTo(ym);e.setAttribute("lineDistance",new Dt(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},ba=class extends $s{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},oo=class extends xn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Oe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},_m=new Je,ju=new Zs,Xl=new vn,ql=new V,Ma=class extends gt{constructor(e=new Jt,t=new oo){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Xl.copy(i.boundingSphere),Xl.applyMatrix4(s),Xl.radius+=r,e.ray.intersectsSphere(Xl)===!1)return;_m.copy(s).invert(),ju.copy(e.ray).applyMatrix4(_m);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,u=i.attributes.position;if(c!==null){let f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let p=f,x=d;p<x;p++){let g=c.getX(p);ql.fromBufferAttribute(u,g),vm(ql,g,l,s,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let p=f,x=d;p<x;p++)ql.fromBufferAttribute(u,p),vm(ql,p,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function vm(n,e,t,i,s,r,o){let a=ju.distanceSqToPoint(n);if(a<t){let l=new V;ju.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Sa=class extends Gt{constructor(e,t,i,s,r,o,a,l,c){super(e,t,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},wa=class extends Gt{constructor(e,t,i=ds,s,r,o,a=en,l=en,c,h=Jr,u=1){if(h!==Jr&&h!==po)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Qr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Ta=class extends Gt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var ao=class n extends Jt{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],p=0,x=[],g=i/2,m=0;y(),o===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new Dt(u,3)),this.setAttribute("normal",new Dt(f,3)),this.setAttribute("uv",new Dt(d,2));function y(){let _=new V,b=new V,M=0,A=(t-e)/i;for(let C=0;C<=r;C++){let S=[],T=C/r,R=T*(t-e)+e;for(let P=0;P<=s;P++){let N=P/s,B=N*l+a,O=Math.sin(B),D=Math.cos(B);b.x=R*O,b.y=-T*i+g,b.z=R*D,u.push(b.x,b.y,b.z),_.set(O,A,D).normalize(),f.push(_.x,_.y,_.z),d.push(N,1-T),S.push(p++)}x.push(S)}for(let C=0;C<s;C++)for(let S=0;S<r;S++){let T=x[S][C],R=x[S+1][C],P=x[S+1][C+1],N=x[S][C+1];(e>0||S!==0)&&(h.push(T,R,N),M+=3),(t>0||S!==r-1)&&(h.push(R,P,N),M+=3)}c.addGroup(m,M,0),m+=M}function v(_){let b=p,M=new qe,A=new V,C=0,S=_===!0?e:t,T=_===!0?1:-1;for(let P=1;P<=s;P++)u.push(0,g*T,0),f.push(0,T,0),d.push(.5,.5),p++;let R=p;for(let P=0;P<=s;P++){let B=P/s*l+a,O=Math.cos(B),D=Math.sin(B);A.x=S*D,A.y=g*T,A.z=S*O,u.push(A.x,A.y,A.z),f.push(0,T,0),M.x=O*.5+.5,M.y=D*.5*T+.5,d.push(M.x,M.y),p++}for(let P=0;P<s;P++){let N=b+P,B=R+P;_===!0?h.push(B,B+1,N):h.push(B+1,B,N),C+=3}c.addGroup(m,C,_===!0?1:2),m+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var rc=class n extends Jt{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],o=[];a(s),c(i),h(),this.setAttribute("position",new Dt(r,3)),this.setAttribute("normal",new Dt(r.slice(),3)),this.setAttribute("uv",new Dt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let v=new V,_=new V,b=new V;for(let M=0;M<t.length;M+=3)d(t[M+0],v),d(t[M+1],_),d(t[M+2],b),l(v,_,b,y)}function l(y,v,_,b){let M=b+1,A=[];for(let C=0;C<=M;C++){A[C]=[];let S=y.clone().lerp(_,C/M),T=v.clone().lerp(_,C/M),R=M-C;for(let P=0;P<=R;P++)P===0&&C===M?A[C][P]=S:A[C][P]=S.clone().lerp(T,P/R)}for(let C=0;C<M;C++)for(let S=0;S<2*(M-C)-1;S++){let T=Math.floor(S/2);S%2===0?(f(A[C][T+1]),f(A[C+1][T]),f(A[C][T])):(f(A[C][T+1]),f(A[C+1][T+1]),f(A[C+1][T]))}}function c(y){let v=new V;for(let _=0;_<r.length;_+=3)v.x=r[_+0],v.y=r[_+1],v.z=r[_+2],v.normalize().multiplyScalar(y),r[_+0]=v.x,r[_+1]=v.y,r[_+2]=v.z}function h(){let y=new V;for(let v=0;v<r.length;v+=3){y.x=r[v+0],y.y=r[v+1],y.z=r[v+2];let _=g(y)/2/Math.PI+.5,b=m(y)/Math.PI+.5;o.push(_,1-b)}p(),u()}function u(){for(let y=0;y<o.length;y+=6){let v=o[y+0],_=o[y+2],b=o[y+4],M=Math.max(v,_,b),A=Math.min(v,_,b);M>.9&&A<.1&&(v<.2&&(o[y+0]+=1),_<.2&&(o[y+2]+=1),b<.2&&(o[y+4]+=1))}}function f(y){r.push(y.x,y.y,y.z)}function d(y,v){let _=y*3;v.x=e[_+0],v.y=e[_+1],v.z=e[_+2]}function p(){let y=new V,v=new V,_=new V,b=new V,M=new qe,A=new qe,C=new qe;for(let S=0,T=0;S<r.length;S+=9,T+=6){y.set(r[S+0],r[S+1],r[S+2]),v.set(r[S+3],r[S+4],r[S+5]),_.set(r[S+6],r[S+7],r[S+8]),M.set(o[T+0],o[T+1]),A.set(o[T+2],o[T+3]),C.set(o[T+4],o[T+5]),b.copy(y).add(v).add(_).divideScalar(3);let R=g(b);x(M,T+0,y,R),x(A,T+2,v,R),x(C,T+4,_,R)}}function x(y,v,_,b){b<0&&y.x===1&&(o[v]=y.x-1),_.x===0&&_.z===0&&(o[v]=b/2/Math.PI+.5)}function g(y){return Math.atan2(y.z,-y.x)}function m(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}};var Aa=class n extends rc{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var Ui=class n extends Jt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,u=e/a,f=t/l,d=[],p=[],x=[],g=[];for(let m=0;m<h;m++){let y=m*f-o;for(let v=0;v<c;v++){let _=v*u-r;p.push(_,-y,0),x.push(0,0,1),g.push(v/a),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let y=0;y<a;y++){let v=y+c*m,_=y+c*(m+1),b=y+1+c*(m+1),M=y+1+c*m;d.push(v,_,M),d.push(_,b,M)}this.setIndex(d),this.setAttribute("position",new Dt(p,3)),this.setAttribute("normal",new Dt(x,3)),this.setAttribute("uv",new Dt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var js=class n extends Jt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new V,f=new V,d=[],p=[],x=[],g=[];for(let m=0;m<=i;m++){let y=[],v=m/i,_=0;m===0&&o===0?_=.5/t:m===i&&l===Math.PI&&(_=-.5/t);for(let b=0;b<=t;b++){let M=b/t;u.x=-e*Math.cos(s+M*r)*Math.sin(o+v*a),u.y=e*Math.cos(o+v*a),u.z=e*Math.sin(s+M*r)*Math.sin(o+v*a),p.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),g.push(M+_,1-v),y.push(c++)}h.push(y)}for(let m=0;m<i;m++)for(let y=0;y<t;y++){let v=h[m][y+1],_=h[m][y],b=h[m+1][y],M=h[m+1][y+1];(m!==0||o>0)&&d.push(v,_,M),(m!==i-1||l<Math.PI)&&d.push(_,b,M)}this.setIndex(d),this.setAttribute("position",new Dt(p,3)),this.setAttribute("normal",new Dt(x,3)),this.setAttribute("uv",new Dt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var sn=class extends xn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Oe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Oe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ch,this.normalScale=new qe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},bn=class extends sn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new qe(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return tt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Oe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Oe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Oe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Ea=class extends xn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Oe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ch,this.normalScale=new qe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bn,this.combine=Sc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},oc=class extends xn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=og,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ac=class extends xn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Yl(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function f_(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function d_(n){function e(s,r){return n[s]-n[r]}let t=n.length,i=new Array(t);for(let s=0;s!==t;++s)i[s]=s;return i.sort(e),i}function bm(n,e,t){let i=n.length,s=new n.constructor(i);for(let r=0,o=0;o!==i;++r){let a=t[r]*e;for(let l=0;l!==e;++l)s[o++]=n[a+l]}return s}function vg(n,e,t,i){let s=1,r=n[0];for(;r!==void 0&&r[i]===void 0;)r=n[s++];if(r===void 0)return;let o=r[i];if(o!==void 0)if(Array.isArray(o))do o=r[i],o!==void 0&&(e.push(r.time),t.push(...o)),r=n[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[i],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=n[s++];while(r!==void 0);else do o=r[i],o!==void 0&&(e.push(r.time),t.push(o)),r=n[s++];while(r!==void 0)}var Fi=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];e:{t:{let o;n:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break t}o=t.length;break n}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break t}o=i,i=0;break n}break e}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},lc=class extends Fi{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Vs,endingEnd:Vs}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Hs:r=e,a=2*t-i;break;case ca:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Hs:o=e,l=2*i-t;break;case ca:o=1,l=i+s[1]-s[0];break;default:o=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(i-t)/(s-t),x=p*p,g=x*p,m=-f*g+2*f*x-f*p,y=(1+f)*g+(-1.5-2*f)*x+(-.5+f)*p+1,v=(-1-d)*g+(1.5+d)*x+.5*p,_=d*g-d*x;for(let b=0;b!==a;++b)r[b]=m*o[h+b]+y*o[c+b]+v*o[l+b]+_*o[u+b];return r}},Ca=class extends Fi{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(i-t)/(s-t),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},cc=class extends Fi{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Mn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Yl(t,this.TimeBufferType),this.values=Yl(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Yl(e.times,Array),values:Yl(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new cc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ca(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new lc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Xs:t=this.InterpolantFactoryMethodDiscrete;break;case qs:t=this.InterpolantFactoryMethodLinear;break;case Zl:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Xs;case this.InterpolantFactoryMethodLinear:return qs;case this.InterpolantFactoryMethodSmooth:return Zl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&f_(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Zl,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let u=a*i,f=u-i,d=u+i;for(let p=0;p!==i;++p){let x=t[u+p];if(x!==t[f+p]||x!==t[d+p]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*i,f=o*i;for(let d=0;d!==i;++d)t[f+d]=t[u+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Mn.prototype.ValueTypeName="";Mn.prototype.TimeBufferType=Float32Array;Mn.prototype.ValueBufferType=Float32Array;Mn.prototype.DefaultInterpolation=qs;var Oi=class extends Mn{constructor(e,t,i){super(e,t,i)}};Oi.prototype.ValueTypeName="bool";Oi.prototype.ValueBufferType=Array;Oi.prototype.DefaultInterpolation=Xs;Oi.prototype.InterpolantFactoryMethodLinear=void 0;Oi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ra=class extends Mn{constructor(e,t,i,s){super(e,t,i,s)}};Ra.prototype.ValueTypeName="color";var fi=class extends Mn{constructor(e,t,i,s){super(e,t,i,s)}};fi.prototype.ValueTypeName="number";var hc=class extends Fi{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)Nt.slerpFlat(r,0,o,c-a,o,c,l);return r}},di=class extends Mn{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new hc(this.times,this.values,this.getValueSize(),e)}};di.prototype.ValueTypeName="quaternion";di.prototype.InterpolantFactoryMethodSmooth=void 0;var Bi=class extends Mn{constructor(e,t,i){super(e,t,i)}};Bi.prototype.ValueTypeName="string";Bi.prototype.ValueBufferType=Array;Bi.prototype.DefaultInterpolation=Xs;Bi.prototype.InterpolantFactoryMethodLinear=void 0;Bi.prototype.InterpolantFactoryMethodSmooth=void 0;var pi=class extends Mn{constructor(e,t,i,s){super(e,t,i,s)}};pi.prototype.ValueTypeName="vector";var Qs=class{constructor(e="",t=-1,i=[],s=lh){this.name=e,this.tracks=i,this.duration=t,this.blendMode=s,this.uuid=Zn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],i=e.tracks,s=1/(e.fps||1);for(let o=0,a=i.length;o!==a;++o)t.push(m_(i[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],i=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=i.length;r!==o;++r)t.push(Mn.toJSON(i[r]));return s}static CreateFromMorphTargetSequence(e,t,i,s){let r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let h=d_(l);l=bm(l,1,h),c=bm(c,1,h),!s&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new fi(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/i))}return new this(e,-1,o)}static findByName(e,t){let i=e;if(!Array.isArray(e)){let s=e;i=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<i.length;s++)if(i[s].name===t)return i[s];return null}static CreateClipsFromMorphTargetSequences(e,t,i){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],h=c.name.match(r);if(h&&h.length>1){let u=h[1],f=s[u];f||(s[u]=f=[]),f.push(c)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,i));return o}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let i=function(u,f,d,p,x){if(d.length!==0){let g=[],m=[];vg(d,g,m,p),g.length!==0&&x.push(new u(f,g,m))}},s=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let u=0;u<c.length;u++){let f=c[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let d={},p;for(p=0;p<f.length;p++)if(f[p].morphTargets)for(let x=0;x<f[p].morphTargets.length;x++)d[f[p].morphTargets[x]]=-1;for(let x in d){let g=[],m=[];for(let y=0;y!==f[p].morphTargets.length;++y){let v=f[p];g.push(v.time),m.push(v.morphTarget===x?1:0)}s.push(new fi(".morphTargetInfluence["+x+"]",g,m))}l=d.length*o}else{let d=".bones["+t[u].name+"]";i(pi,d+".position",f,"pos",s),i(di,d+".quaternion",f,"rot",s),i(pi,d+".scale",f,"scl",s)}}return s.length===0?null:new this(r,l,s,a)}resetDuration(){let e=this.tracks,t=0;for(let i=0,s=e.length;i!==s;++i){let r=this.tracks[i];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let i=0;i<this.tracks.length;i++)e.push(this.tracks[i].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function p_(n){switch(n.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return fi;case"vector":case"vector2":case"vector3":case"vector4":return pi;case"color":return Ra;case"quaternion":return di;case"bool":case"boolean":return Oi;case"string":return Bi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+n)}function m_(n){if(n.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=p_(n.type);if(n.times===void 0){let t=[],i=[];vg(n.keys,t,i,"value"),n.times=t,n.values=i}return e.parse!==void 0?e.parse(n):new e(n.name,n.times,n.values,n.interpolation)}var li={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(this.files[n]=e)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},uc=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],p=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},bg=new uc,mi=class{constructor(e){this.manager=e!==void 0?e:bg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};mi.DEFAULT_MATERIAL_NAME="__DEFAULT";var Li={},Qu=class extends Error{constructor(e,t){super(e),this.response=t}},lo=class extends mi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=li.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Li[e]!==void 0){Li[e].push({onLoad:t,onProgress:i,onError:s});return}Li[e]=[],Li[e].push({onLoad:t,onProgress:i,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=Li[e],u=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=f?parseInt(f):0,p=d!==0,x=0,g=new ReadableStream({start(m){y();function y(){u.read().then(({done:v,value:_})=>{if(v)m.close();else{x+=_.byteLength;let b=new ProgressEvent("progress",{lengthComputable:p,loaded:x,total:d});for(let M=0,A=h.length;M<A;M++){let C=h[M];C.onProgress&&C.onProgress(b)}m.enqueue(_),y()}},v=>{m.error(v)})}}});return new Response(g)}else throw new Qu(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a==="")return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(p=>d.decode(p))}}}).then(c=>{li.add(`file:${e}`,c);let h=Li[e];delete Li[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onLoad&&d.onLoad(c)}}).catch(c=>{let h=Li[e];if(h===void 0)throw this.manager.itemError(e),c;delete Li[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Yr=new WeakMap,fc=class extends mi{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=li.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let u=Yr.get(o);u===void 0&&(u=[],Yr.set(o,u)),u.push({onLoad:t,onError:s})}return o}let a=$r("img");function l(){h(),t&&t(this);let u=Yr.get(this)||[];for(let f=0;f<u.length;f++){let d=u[f];d.onLoad&&d.onLoad(this)}Yr.delete(this),r.manager.itemEnd(e)}function c(u){h(),s&&s(u),li.remove(`image:${e}`);let f=Yr.get(this)||[];for(let d=0;d<f.length;d++){let p=f[d];p.onError&&p.onError(u)}Yr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),li.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}};var Ia=class extends mi{constructor(e){super(e)}load(e,t,i,s){let r=new Gt,o=new fc(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},i,s),r}},er=class extends gt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Oe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Pa=class extends er{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(gt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Oe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Yu=new Je,Mm=new V,Sm=new V,La=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new qe(512,512),this.mapType=$n,this.map=null,this.mapPass=null,this.matrix=new Je,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new so,this._frameExtents=new qe(1,1),this._viewportCount=1,this._viewports=[new ht(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;Mm.setFromMatrixPosition(e.matrixWorld),t.position.copy(Mm),Sm.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Sm),t.updateMatrixWorld(),Yu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Yu,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Yu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ef=class extends La{constructor(){super(new Kt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,i=Ys*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(i!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=i,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Da=class extends er{constructor(e,t,i=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(gt.DEFAULT_UP),this.updateMatrix(),this.target=new gt,this.distance=i,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new ef}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},wm=new Je,oa=new V,Zu=new V,tf=class extends La{constructor(){super(new Kt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new qe(4,2),this._viewportCount=6,this._viewports=[new ht(2,1,1,1),new ht(0,1,1,1),new ht(3,1,1,1),new ht(1,1,1,1),new ht(3,0,1,1),new ht(1,0,1,1)],this._cubeDirections=[new V(1,0,0),new V(-1,0,0),new V(0,0,1),new V(0,0,-1),new V(0,1,0),new V(0,-1,0)],this._cubeUps=[new V(0,1,0),new V(0,1,0),new V(0,1,0),new V(0,1,0),new V(0,0,1),new V(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,s=this.matrix,r=e.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),oa.setFromMatrixPosition(e.matrixWorld),i.position.copy(oa),Zu.copy(i.position),Zu.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(Zu),i.updateMatrixWorld(),s.makeTranslation(-oa.x,-oa.y,-oa.z),wm.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(wm,i.coordinateSystem,i.reversedDepth)}},Ln=class extends er{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new tf}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},ki=class extends ga{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},nf=class extends La{constructor(){super(new ki(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},fs=class extends er{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(gt.DEFAULT_UP),this.updateMatrix(),this.target=new gt,this.shadow=new nf}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var zi=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Ku=new WeakMap,Na=class extends mi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=li.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{if(Ku.has(o)===!0)s&&s(Ku.get(o)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(c),r.manager.itemEnd(e),c});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return li.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),Ku.set(l,c),li.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});li.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var dc=class extends Kt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var pc=class{constructor(e,t,i){this.binding=e,this.valueSize=i;let s,r,o;switch(t){case"quaternion":s=this._slerp,r=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(i*6),this._workIndex=5;break;case"string":case"bool":s=this._select,r=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(i*5);break;default:s=this._lerp,r=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(i*5)}this._mixBufferRegion=s,this._mixBufferRegionAdditive=r,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let i=this.buffer,s=this.valueSize,r=e*s+s,o=this.cumulativeWeight;if(o===0){for(let a=0;a!==s;++a)i[r+a]=i[a];o=t}else{o+=t;let a=t/o;this._mixBufferRegion(i,r,0,a,s)}this.cumulativeWeight=o}accumulateAdditive(e){let t=this.buffer,i=this.valueSize,s=i*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,s,0,e,i),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,i=this.buffer,s=e*t+t,r=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let l=t*this._origIndex;this._mixBufferRegion(i,s,l,1-r,t)}o>0&&this._mixBufferRegionAdditive(i,s,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(i[l]!==i[l+t]){a.setValue(i,s);break}}saveOriginalState(){let e=this.binding,t=this.buffer,i=this.valueSize,s=i*this._origIndex;e.getValue(t,s);for(let r=i,o=s;r!==o;++r)t[r]=t[s+r%i];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let i=e;i<t;i++)this.buffer[i]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let i=0;i<this.valueSize;i++)this.buffer[t+i]=this.buffer[e+i]}_select(e,t,i,s,r){if(s>=.5)for(let o=0;o!==r;++o)e[t+o]=e[i+o]}_slerp(e,t,i,s){Nt.slerpFlat(e,t,e,t,e,i,s)}_slerpAdditive(e,t,i,s,r){let o=this._workIndex*r;Nt.multiplyQuaternionsFlat(e,o,e,t,e,i),Nt.slerpFlat(e,t,e,t,e,o,s)}_lerp(e,t,i,s,r){let o=1-s;for(let a=0;a!==r;++a){let l=t+a;e[l]=e[l]*o+e[i+a]*s}}_lerpAdditive(e,t,i,s,r){for(let o=0;o!==r;++o){let a=t+o;e[a]=e[a]+e[i+o]*s}}},Af="\\[\\]\\.:\\/",g_=new RegExp("["+Af+"]","g"),Ef="[^"+Af+"]",x_="[^"+Af.replace("\\.","")+"]",y_=/((?:WC+[\/:])*)/.source.replace("WC",Ef),__=/(WCOD+)?/.source.replace("WCOD",x_),v_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ef),b_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ef),M_=new RegExp("^"+y_+__+v_+b_+"$"),S_=["material","materials","bones","map"],sf=class{constructor(e,t,i){let s=i||mt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},mt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(g_,"")}static parseTrackName(e){let t=M_.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);S_.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};mt.Composite=sf;mt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};mt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};mt.prototype.GetterByBindingType=[mt.prototype._getValue_direct,mt.prototype._getValue_array,mt.prototype._getValue_arrayElement,mt.prototype._getValue_toArray];mt.prototype.SetterByBindingTypeAndVersioning=[[mt.prototype._setValue_direct,mt.prototype._setValue_direct_setNeedsUpdate,mt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_array,mt.prototype._setValue_array_setNeedsUpdate,mt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_arrayElement,mt.prototype._setValue_arrayElement_setNeedsUpdate,mt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_fromArray,mt.prototype._setValue_fromArray_setNeedsUpdate,mt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var mc=class{constructor(e,t,i=null,s=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=i,this.blendMode=s;let r=t.tracks,o=r.length,a=new Array(o),l={endingStart:Vs,endingEnd:Vs};for(let c=0;c!==o;++c){let h=r[c].createInterpolant(null);a[c]=h,h.settings=l}this._interpolantSettings=l,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=ig,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,i=!1){if(e.fadeOut(t),this.fadeIn(t),i===!0){let s=this._clip.duration,r=e._clip.duration,o=r/s,a=s/r;e.warp(1,o,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,i=!1){return e.crossFadeFrom(this,t,i)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,i){let s=this._mixer,r=s.time,o=this.timeScale,a=this._timeScaleInterpolant;a===null&&(a=s._lendControlInterpolant(),this._timeScaleInterpolant=a);let l=a.parameterPositions,c=a.sampleValues;return l[0]=r,l[1]=r+i,c[0]=e/o,c[1]=t/o,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,i,s){if(!this.enabled){this._updateWeight(e);return}let r=this._startTime;if(r!==null){let l=(e-r)*i;l<0||i===0?t=0:(this._startTime=null,t=i*l)}t*=this._updateTimeScale(e);let o=this._updateTime(t),a=this._updateWeight(e);if(a>0){let l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case rg:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(o),c[h].accumulateAdditive(a);break;case lh:default:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(o),c[h].accumulate(s,a)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let i=this._weightInterpolant;if(i!==null){let s=i.evaluate(e)[0];t*=s,e>i.parameterPositions[1]&&(this.stopFading(),s===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let i=this._timeScaleInterpolant;if(i!==null){let s=i.evaluate(e)[0];t*=s,e>i.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t)}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,i=this.loop,s=this.time+e,r=this._loopCount,o=i===sg;if(e===0)return r===-1?s:o&&(r&1)===1?t-s:s;if(i===ng){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(s>=t)s=t;else if(s<0)s=0;else{this.time=s;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),s>=t||s<0){let a=Math.floor(s/t);s-=t*a,r+=Math.abs(a);let l=this.repetitions-r;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,s=e>0?t:0,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){let c=e<0;this._setEndings(c,!c,o)}else this._setEndings(!1,!1,o);this._loopCount=r,this.time=s,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this.time=s;if(o&&(r&1)===1)return t-s}return s}_setEndings(e,t,i){let s=this._interpolantSettings;i?(s.endingStart=Hs,s.endingEnd=Hs):(e?s.endingStart=this.zeroSlopeAtStart?Hs:Vs:s.endingStart=ca,t?s.endingEnd=this.zeroSlopeAtEnd?Hs:Vs:s.endingEnd=ca)}_scheduleFading(e,t,i){let s=this._mixer,r=s.time,o=this._weightInterpolant;o===null&&(o=s._lendControlInterpolant(),this._weightInterpolant=o);let a=o.parameterPositions,l=o.sampleValues;return a[0]=r,l[0]=t,a[1]=r+e,l[1]=i,this}},w_=new Float32Array(1),Ua=class extends ci{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(e,t){let i=e._localRoot||this._root,s=e._clip.tracks,r=s.length,o=e._propertyBindings,a=e._interpolants,l=i.uuid,c=this._bindingsByRootAndName,h=c[l];h===void 0&&(h={},c[l]=h);for(let u=0;u!==r;++u){let f=s[u],d=f.name,p=h[d];if(p!==void 0)++p.referenceCount,o[u]=p;else{if(p=o[u],p!==void 0){p._cacheIndex===null&&(++p.referenceCount,this._addInactiveBinding(p,l,d));continue}let x=t&&t._propertyBindings[u].binding.parsedPath;p=new pc(mt.create(i,d,x),f.ValueTypeName,f.getValueSize()),++p.referenceCount,this._addInactiveBinding(p,l,d),o[u]=p}a[u].resultBuffer=p.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let i=(e._localRoot||this._root).uuid,s=e._clip.uuid,r=this._actionsByClip[s];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,s,i)}let t=e._propertyBindings;for(let i=0,s=t.length;i!==s;++i){let r=t[i];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let i=0,s=t.length;i!==s;++i){let r=t[i];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,i){let s=this._actions,r=this._actionsByClip,o=r[t];if(o===void 0)o={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,r[t]=o;else{let a=o.knownActions;e._byClipCacheIndex=a.length,a.push(e)}e._cacheIndex=s.length,s.push(e),o.actionByRoot[i]=e}_removeInactiveAction(e){let t=this._actions,i=t[t.length-1],s=e._cacheIndex;i._cacheIndex=s,t[s]=i,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,o=this._actionsByClip,a=o[r],l=a.knownActions,c=l[l.length-1],h=e._byClipCacheIndex;c._byClipCacheIndex=h,l[h]=c,l.pop(),e._byClipCacheIndex=null;let u=a.actionByRoot,f=(e._localRoot||this._root).uuid;delete u[f],l.length===0&&delete o[r],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let i=0,s=t.length;i!==s;++i){let r=t[i];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,i=e._cacheIndex,s=this._nActiveActions++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=i,t[i]=r}_takeBackAction(e){let t=this._actions,i=e._cacheIndex,s=--this._nActiveActions,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=i,t[i]=r}_addInactiveBinding(e,t,i){let s=this._bindingsByRootAndName,r=this._bindings,o=s[t];o===void 0&&(o={},s[t]=o),o[i]=e,e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,i=e.binding,s=i.rootNode.uuid,r=i.path,o=this._bindingsByRootAndName,a=o[s],l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),delete a[r],Object.keys(a).length===0&&delete o[s]}_lendBinding(e){let t=this._bindings,i=e._cacheIndex,s=this._nActiveBindings++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=i,t[i]=r}_takeBackBinding(e){let t=this._bindings,i=e._cacheIndex,s=--this._nActiveBindings,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=i,t[i]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,i=e[t];return i===void 0&&(i=new Ca(new Float32Array(2),new Float32Array(2),1,w_),i.__cacheIndex=t,e[t]=i),i}_takeBackControlInterpolant(e){let t=this._controlInterpolants,i=e.__cacheIndex,s=--this._nActiveControlInterpolants,r=t[s];e.__cacheIndex=s,t[s]=e,r.__cacheIndex=i,t[i]=r}clipAction(e,t,i){let s=t||this._root,r=s.uuid,o=typeof e=="string"?Qs.findByName(s,e):e,a=o!==null?o.uuid:e,l=this._actionsByClip[a],c=null;if(i===void 0&&(o!==null?i=o.blendMode:i=lh),l!==void 0){let u=l.actionByRoot[r];if(u!==void 0&&u.blendMode===i)return u;c=l.knownActions[0],o===null&&(o=c._clip)}if(o===null)return null;let h=new mc(this,o,t,i);return this._bindAction(h,c),this._addInactiveAction(h,a,r),h}existingAction(e,t){let i=t||this._root,s=i.uuid,r=typeof e=="string"?Qs.findByName(i,e):e,o=r?r.uuid:e,a=this._actionsByClip[o];return a!==void 0&&a.actionByRoot[s]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let i=t-1;i>=0;--i)e[i].stop();return this}update(e){e*=this.timeScale;let t=this._actions,i=this._nActiveActions,s=this.time+=e,r=Math.sign(e),o=this._accuIndex^=1;for(let c=0;c!==i;++c)t[c]._update(s,e,r,o);let a=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)a[c].apply(o);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,i=e.uuid,s=this._actionsByClip,r=s[i];if(r!==void 0){let o=r.knownActions;for(let a=0,l=o.length;a!==l;++a){let c=o[a];this._deactivateAction(c);let h=c._cacheIndex,u=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,u._cacheIndex=h,t[h]=u,t.pop(),this._removeInactiveBindingsForAction(c)}delete s[i]}}uncacheRoot(e){let t=e.uuid,i=this._actionsByClip;for(let o in i){let a=i[o].actionByRoot,l=a[t];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}let s=this._bindingsByRootAndName,r=s[t];if(r!==void 0)for(let o in r){let a=r[o];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(e,t){let i=this.existingAction(e,t);i!==null&&(this._deactivateAction(i),this._removeInactiveAction(i))}};function Cf(n,e,t,i){let s=T_(i);switch(t){case mf:return n*e;case Ic:return n*e/s.components*s.byteLength;case Pc:return n*e/s.components*s.byteLength;case xf:return n*e*2/s.components*s.byteLength;case Lc:return n*e*2/s.components*s.byteLength;case gf:return n*e*3/s.components*s.byteLength;case Dn:return n*e*4/s.components*s.byteLength;case Dc:return n*e*4/s.components*s.byteLength;case Oa:case Ba:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ka:case za:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Uc:case Oc:return Math.max(n,16)*Math.max(e,8)/4;case Nc:case Fc:return Math.max(n,8)*Math.max(e,8)/2;case Bc:case kc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case zc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Vc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Hc:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Gc:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Wc:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Xc:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case qc:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Yc:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Zc:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Kc:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Jc:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case $c:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case jc:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Qc:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case eh:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case th:case nh:case ih:return Math.ceil(n/4)*Math.ceil(e/4)*16;case sh:case rh:return Math.ceil(n/4)*Math.ceil(e/4)*8;case oh:case ah:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function T_(n){switch(n){case $n:case uf:return{byteLength:1,components:1};case ho:case ff:case uo:return{byteLength:2,components:1};case Cc:case Rc:return{byteLength:2,components:4};case ds:case Ec:case kn:return{byteLength:4,components:1};case df:case pf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Xg(){let n=null,e=!1,t=null,i=null;function s(r,o){t(r,o),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function E_(n){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,u=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=n.SHORT;else if(c instanceof Uint32Array)d=n.UNSIGNED_INT;else if(c instanceof Int32Array)d=n.INT;else if(c instanceof Int8Array)d=n.BYTE;else if(c instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,l,c){let h=l.array,u=l.updateRanges;if(n.bindBuffer(c,a),u.length===0)n.bufferSubData(c,0,h);else{u.sort((d,p)=>d.start-p.start);let f=0;for(let d=1;d<u.length;d++){let p=u[f],x=u[d];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,p=u.length;d<p;d++){let x=u[d];n.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var C_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,R_=`#ifdef USE_ALPHAHASH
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
#endif`,I_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,P_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,L_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,D_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,N_=`#ifdef USE_AOMAP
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
#endif`,U_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,F_=`#ifdef USE_BATCHING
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
#endif`,O_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,B_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,k_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,z_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,V_=`#ifdef USE_IRIDESCENCE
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
#endif`,H_=`#ifdef USE_BUMPMAP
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
#endif`,G_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,W_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,X_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,q_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Y_=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Z_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,K_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,J_=`#if defined( USE_COLOR_ALPHA )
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
#endif`,$_=`#define PI 3.141592653589793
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
} // validated`,j_=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Q_=`vec3 transformedNormal = objectNormal;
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
#endif`,e1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,t1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,n1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,i1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,s1="gl_FragColor = linearToOutputTexel( gl_FragColor );",r1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,o1=`#ifdef USE_ENVMAP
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
#endif`,a1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif

#endif`,l1=`#ifdef USE_ENVMAP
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
#endif`,c1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS

		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,h1=`#ifdef USE_ENVMAP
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
#endif`,u1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,f1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,d1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,p1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,m1=`#ifdef USE_GRADIENTMAP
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
}`,g1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,x1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,y1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,_1=`uniform bool receiveShadow;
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
#endif`,v1=`#ifdef USE_ENVMAP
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
#endif`,b1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,M1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,S1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,w1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,T1=`PhysicalMaterial material;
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
#endif`,A1=`struct PhysicalMaterial {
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
}`,E1=`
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
#endif`,C1=`#if defined( RE_IndirectDiffuse )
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
#endif`,R1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,I1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,P1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,L1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,D1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,N1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,U1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,F1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,O1=`#if defined( USE_POINTS_UV )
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
#endif`,B1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,k1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,z1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,V1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,H1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,G1=`#ifdef USE_MORPHTARGETS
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
#endif`,W1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,X1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,q1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Y1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Z1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,K1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,J1=`#ifdef USE_NORMALMAP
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
#endif`,$1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,j1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Q1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ev=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,tv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,nv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,iv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,sv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,rv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ov=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,av=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,lv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,cv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,hv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,uv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,fv=`float getShadowMask() {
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
}`,dv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,pv=`#ifdef USE_SKINNING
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
#endif`,mv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,gv=`#ifdef USE_SKINNING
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
#endif`,xv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,yv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,_v=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,vv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,bv=`#ifdef USE_TRANSMISSION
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
#endif`,Mv=`#ifdef USE_TRANSMISSION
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
#endif`,Sv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Tv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Av=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ev=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Cv=`uniform sampler2D t2D;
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
}`,Rv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Iv=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Pv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Lv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Dv=`#include <common>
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
}`,Nv=`#if DEPTH_PACKING == 3200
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
}`,Uv=`#define DISTANCE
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
}`,Fv=`#define DISTANCE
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
}`,Ov=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Bv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,kv=`uniform float scale;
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
}`,zv=`uniform vec3 diffuse;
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
}`,Vv=`#include <common>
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
}`,Hv=`uniform vec3 diffuse;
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
}`,Gv=`#define LAMBERT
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
}`,Wv=`#define LAMBERT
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
}`,Xv=`#define MATCAP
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
}`,qv=`#define MATCAP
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
}`,Yv=`#define NORMAL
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
}`,Zv=`#define NORMAL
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
}`,Kv=`#define PHONG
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
}`,Jv=`#define PHONG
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
}`,$v=`#define STANDARD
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
}`,jv=`#define STANDARD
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
}`,Qv=`#define TOON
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
}`,eb=`#define TOON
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
}`,tb=`uniform float size;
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
}`,nb=`uniform vec3 diffuse;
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
}`,ib=`#include <common>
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
}`,sb=`uniform vec3 color;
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
}`,rb=`uniform float rotation;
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
}`,ob=`uniform vec3 diffuse;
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
}`,je={alphahash_fragment:C_,alphahash_pars_fragment:R_,alphamap_fragment:I_,alphamap_pars_fragment:P_,alphatest_fragment:L_,alphatest_pars_fragment:D_,aomap_fragment:N_,aomap_pars_fragment:U_,batching_pars_vertex:F_,batching_vertex:O_,begin_vertex:B_,beginnormal_vertex:k_,bsdfs:z_,iridescence_fragment:V_,bumpmap_pars_fragment:H_,clipping_planes_fragment:G_,clipping_planes_pars_fragment:W_,clipping_planes_pars_vertex:X_,clipping_planes_vertex:q_,color_fragment:Y_,color_pars_fragment:Z_,color_pars_vertex:K_,color_vertex:J_,common:$_,cube_uv_reflection_fragment:j_,defaultnormal_vertex:Q_,displacementmap_pars_vertex:e1,displacementmap_vertex:t1,emissivemap_fragment:n1,emissivemap_pars_fragment:i1,colorspace_fragment:s1,colorspace_pars_fragment:r1,envmap_fragment:o1,envmap_common_pars_fragment:a1,envmap_pars_fragment:l1,envmap_pars_vertex:c1,envmap_physical_pars_fragment:v1,envmap_vertex:h1,fog_vertex:u1,fog_pars_vertex:f1,fog_fragment:d1,fog_pars_fragment:p1,gradientmap_pars_fragment:m1,lightmap_pars_fragment:g1,lights_lambert_fragment:x1,lights_lambert_pars_fragment:y1,lights_pars_begin:_1,lights_toon_fragment:b1,lights_toon_pars_fragment:M1,lights_phong_fragment:S1,lights_phong_pars_fragment:w1,lights_physical_fragment:T1,lights_physical_pars_fragment:A1,lights_fragment_begin:E1,lights_fragment_maps:C1,lights_fragment_end:R1,logdepthbuf_fragment:I1,logdepthbuf_pars_fragment:P1,logdepthbuf_pars_vertex:L1,logdepthbuf_vertex:D1,map_fragment:N1,map_pars_fragment:U1,map_particle_fragment:F1,map_particle_pars_fragment:O1,metalnessmap_fragment:B1,metalnessmap_pars_fragment:k1,morphinstance_vertex:z1,morphcolor_vertex:V1,morphnormal_vertex:H1,morphtarget_pars_vertex:G1,morphtarget_vertex:W1,normal_fragment_begin:X1,normal_fragment_maps:q1,normal_pars_fragment:Y1,normal_pars_vertex:Z1,normal_vertex:K1,normalmap_pars_fragment:J1,clearcoat_normal_fragment_begin:$1,clearcoat_normal_fragment_maps:j1,clearcoat_pars_fragment:Q1,iridescence_pars_fragment:ev,opaque_fragment:tv,packing:nv,premultiplied_alpha_fragment:iv,project_vertex:sv,dithering_fragment:rv,dithering_pars_fragment:ov,roughnessmap_fragment:av,roughnessmap_pars_fragment:lv,shadowmap_pars_fragment:cv,shadowmap_pars_vertex:hv,shadowmap_vertex:uv,shadowmask_pars_fragment:fv,skinbase_vertex:dv,skinning_pars_vertex:pv,skinning_vertex:mv,skinnormal_vertex:gv,specularmap_fragment:xv,specularmap_pars_fragment:yv,tonemapping_fragment:_v,tonemapping_pars_fragment:vv,transmission_fragment:bv,transmission_pars_fragment:Mv,uv_pars_fragment:Sv,uv_pars_vertex:wv,uv_vertex:Tv,worldpos_vertex:Av,background_vert:Ev,background_frag:Cv,backgroundCube_vert:Rv,backgroundCube_frag:Iv,cube_vert:Pv,cube_frag:Lv,depth_vert:Dv,depth_frag:Nv,distanceRGBA_vert:Uv,distanceRGBA_frag:Fv,equirect_vert:Ov,equirect_frag:Bv,linedashed_vert:kv,linedashed_frag:zv,meshbasic_vert:Vv,meshbasic_frag:Hv,meshlambert_vert:Gv,meshlambert_frag:Wv,meshmatcap_vert:Xv,meshmatcap_frag:qv,meshnormal_vert:Yv,meshnormal_frag:Zv,meshphong_vert:Kv,meshphong_frag:Jv,meshphysical_vert:$v,meshphysical_frag:jv,meshtoon_vert:Qv,meshtoon_frag:eb,points_vert:tb,points_frag:nb,shadow_vert:ib,shadow_frag:sb,sprite_vert:rb,sprite_frag:ob},we={common:{diffuse:{value:new Oe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ye}},envmap:{envMap:{value:null},envMapRotation:{value:new Ye},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ye}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ye}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ye},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ye},normalScale:{value:new qe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ye},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ye}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ye}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ye}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Oe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Oe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0},uvTransform:{value:new Ye}},sprite:{diffuse:{value:new Oe(16777215)},opacity:{value:1},center:{value:new qe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}}},xi={basic:{uniforms:hn([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.fog]),vertexShader:je.meshbasic_vert,fragmentShader:je.meshbasic_frag},lambert:{uniforms:hn([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new Oe(0)}}]),vertexShader:je.meshlambert_vert,fragmentShader:je.meshlambert_frag},phong:{uniforms:hn([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new Oe(0)},specular:{value:new Oe(1118481)},shininess:{value:30}}]),vertexShader:je.meshphong_vert,fragmentShader:je.meshphong_frag},standard:{uniforms:hn([we.common,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.roughnessmap,we.metalnessmap,we.fog,we.lights,{emissive:{value:new Oe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag},toon:{uniforms:hn([we.common,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.gradientmap,we.fog,we.lights,{emissive:{value:new Oe(0)}}]),vertexShader:je.meshtoon_vert,fragmentShader:je.meshtoon_frag},matcap:{uniforms:hn([we.common,we.bumpmap,we.normalmap,we.displacementmap,we.fog,{matcap:{value:null}}]),vertexShader:je.meshmatcap_vert,fragmentShader:je.meshmatcap_frag},points:{uniforms:hn([we.points,we.fog]),vertexShader:je.points_vert,fragmentShader:je.points_frag},dashed:{uniforms:hn([we.common,we.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:je.linedashed_vert,fragmentShader:je.linedashed_frag},depth:{uniforms:hn([we.common,we.displacementmap]),vertexShader:je.depth_vert,fragmentShader:je.depth_frag},normal:{uniforms:hn([we.common,we.bumpmap,we.normalmap,we.displacementmap,{opacity:{value:1}}]),vertexShader:je.meshnormal_vert,fragmentShader:je.meshnormal_frag},sprite:{uniforms:hn([we.sprite,we.fog]),vertexShader:je.sprite_vert,fragmentShader:je.sprite_frag},background:{uniforms:{uvTransform:{value:new Ye},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:je.background_vert,fragmentShader:je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ye}},vertexShader:je.backgroundCube_vert,fragmentShader:je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:je.cube_vert,fragmentShader:je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:je.equirect_vert,fragmentShader:je.equirect_frag},distanceRGBA:{uniforms:hn([we.common,we.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:je.distanceRGBA_vert,fragmentShader:je.distanceRGBA_frag},shadow:{uniforms:hn([we.lights,we.fog,{color:{value:new Oe(0)},opacity:{value:1}}]),vertexShader:je.shadow_vert,fragmentShader:je.shadow_frag}};xi.physical={uniforms:hn([xi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ye},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ye},clearcoatNormalScale:{value:new qe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ye},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ye},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ye},sheen:{value:0},sheenColor:{value:new Oe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ye},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ye},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ye},transmissionSamplerSize:{value:new qe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ye},attenuationDistance:{value:0},attenuationColor:{value:new Oe(0)},specularColor:{value:new Oe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ye},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ye},anisotropyVector:{value:new qe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ye}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag};var hh={r:0,b:0,g:0},rr=new Bn,ab=new Je;function lb(n,e,t,i,s,r,o){let a=new Oe(0),l=r===!0?0:1,c,h,u=null,f=0,d=null;function p(v){let _=v.isScene===!0?v.background:null;return _&&_.isTexture&&(_=(v.backgroundBlurriness>0?t:e).get(_)),_}function x(v){let _=!1,b=p(v);b===null?m(a,l):b&&b.isColor&&(m(b,1),_=!0);let M=n.xr.getEnvironmentBlendMode();M==="additive"?i.buffers.color.setClear(0,0,0,1,o):M==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||_)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(v,_){let b=p(_);b&&(b.isCubeTexture||b.mapping===Fa)?(h===void 0&&(h=new $e(new ui(1,1,1),new Pn({name:"BackgroundCubeMaterial",uniforms:sr(xi.backgroundCube.uniforms),vertexShader:xi.backgroundCube.vertexShader,fragmentShader:xi.backgroundCube.fragmentShader,side:rn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(M,A,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),rr.copy(_.backgroundRotation),rr.x*=-1,rr.y*=-1,rr.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(rr.y*=-1,rr.z*=-1),h.material.uniforms.envMap.value=b,h.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(ab.makeRotationFromEuler(rr)),h.material.toneMapped=rt.getTransfer(b.colorSpace)!==dt,(u!==b||f!==b.version||d!==n.toneMapping)&&(h.material.needsUpdate=!0,u=b,f=b.version,d=n.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):b&&b.isTexture&&(c===void 0&&(c=new $e(new Ui(2,2),new Pn({name:"BackgroundMaterial",uniforms:sr(xi.background.uniforms),vertexShader:xi.background.vertexShader,fragmentShader:xi.background.fragmentShader,side:Kn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=b,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=rt.getTransfer(b.colorSpace)!==dt,b.matrixAutoUpdate===!0&&b.updateMatrix(),c.material.uniforms.uvTransform.value.copy(b.matrix),(u!==b||f!==b.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,u=b,f=b.version,d=n.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function m(v,_){v.getRGB(hh,Tf(n)),i.buffers.color.setClear(hh.r,hh.g,hh.b,_,o)}function y(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,_=1){a.set(v),l=_,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(v){l=v,m(a,l)},render:x,addToRenderList:g,dispose:y}}function cb(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,o=!1;function a(T,R,P,N,B){let O=!1,D=u(N,P,R);r!==D&&(r=D,c(r.object)),O=d(T,N,P,B),O&&p(T,N,P,B),B!==null&&e.update(B,n.ELEMENT_ARRAY_BUFFER),(O||o)&&(o=!1,_(T,R,P,N),B!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(B).buffer))}function l(){return n.createVertexArray()}function c(T){return n.bindVertexArray(T)}function h(T){return n.deleteVertexArray(T)}function u(T,R,P){let N=P.wireframe===!0,B=i[T.id];B===void 0&&(B={},i[T.id]=B);let O=B[R.id];O===void 0&&(O={},B[R.id]=O);let D=O[N];return D===void 0&&(D=f(l()),O[N]=D),D}function f(T){let R=[],P=[],N=[];for(let B=0;B<t;B++)R[B]=0,P[B]=0,N[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:P,attributeDivisors:N,object:T,attributes:{},index:null}}function d(T,R,P,N){let B=r.attributes,O=R.attributes,D=0,G=P.getAttributes();for(let k in G)if(G[k].location>=0){let ee=B[k],se=O[k];if(se===void 0&&(k==="instanceMatrix"&&T.instanceMatrix&&(se=T.instanceMatrix),k==="instanceColor"&&T.instanceColor&&(se=T.instanceColor)),ee===void 0||ee.attribute!==se||se&&ee.data!==se.data)return!0;D++}return r.attributesNum!==D||r.index!==N}function p(T,R,P,N){let B={},O=R.attributes,D=0,G=P.getAttributes();for(let k in G)if(G[k].location>=0){let ee=O[k];ee===void 0&&(k==="instanceMatrix"&&T.instanceMatrix&&(ee=T.instanceMatrix),k==="instanceColor"&&T.instanceColor&&(ee=T.instanceColor));let se={};se.attribute=ee,ee&&ee.data&&(se.data=ee.data),B[k]=se,D++}r.attributes=B,r.attributesNum=D,r.index=N}function x(){let T=r.newAttributes;for(let R=0,P=T.length;R<P;R++)T[R]=0}function g(T){m(T,0)}function m(T,R){let P=r.newAttributes,N=r.enabledAttributes,B=r.attributeDivisors;P[T]=1,N[T]===0&&(n.enableVertexAttribArray(T),N[T]=1),B[T]!==R&&(n.vertexAttribDivisor(T,R),B[T]=R)}function y(){let T=r.newAttributes,R=r.enabledAttributes;for(let P=0,N=R.length;P<N;P++)R[P]!==T[P]&&(n.disableVertexAttribArray(P),R[P]=0)}function v(T,R,P,N,B,O,D){D===!0?n.vertexAttribIPointer(T,R,P,B,O):n.vertexAttribPointer(T,R,P,N,B,O)}function _(T,R,P,N){x();let B=N.attributes,O=P.getAttributes(),D=R.defaultAttributeValues;for(let G in O){let k=O[G];if(k.location>=0){let Y=B[G];if(Y===void 0&&(G==="instanceMatrix"&&T.instanceMatrix&&(Y=T.instanceMatrix),G==="instanceColor"&&T.instanceColor&&(Y=T.instanceColor)),Y!==void 0){let ee=Y.normalized,se=Y.itemSize,he=e.get(Y);if(he===void 0)continue;let ge=he.buffer,Ie=he.type,_e=he.bytesPerElement,Q=Ie===n.INT||Ie===n.UNSIGNED_INT||Y.gpuType===Ec;if(Y.isInterleavedBufferAttribute){let re=Y.data,de=re.stride,pe=Y.offset;if(re.isInstancedInterleavedBuffer){for(let Re=0;Re<k.locationSize;Re++)m(k.location+Re,re.meshPerAttribute);T.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let Re=0;Re<k.locationSize;Re++)g(k.location+Re);n.bindBuffer(n.ARRAY_BUFFER,ge);for(let Re=0;Re<k.locationSize;Re++)v(k.location+Re,se/k.locationSize,Ie,ee,de*_e,(pe+se/k.locationSize*Re)*_e,Q)}else{if(Y.isInstancedBufferAttribute){for(let re=0;re<k.locationSize;re++)m(k.location+re,Y.meshPerAttribute);T.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let re=0;re<k.locationSize;re++)g(k.location+re);n.bindBuffer(n.ARRAY_BUFFER,ge);for(let re=0;re<k.locationSize;re++)v(k.location+re,se/k.locationSize,Ie,ee,se*_e,se/k.locationSize*re*_e,Q)}}else if(D!==void 0){let ee=D[G];if(ee!==void 0)switch(ee.length){case 2:n.vertexAttrib2fv(k.location,ee);break;case 3:n.vertexAttrib3fv(k.location,ee);break;case 4:n.vertexAttrib4fv(k.location,ee);break;default:n.vertexAttrib1fv(k.location,ee)}}}}y()}function b(){C();for(let T in i){let R=i[T];for(let P in R){let N=R[P];for(let B in N)h(N[B].object),delete N[B];delete R[P]}delete i[T]}}function M(T){if(i[T.id]===void 0)return;let R=i[T.id];for(let P in R){let N=R[P];for(let B in N)h(N[B].object),delete N[B];delete R[P]}delete i[T.id]}function A(T){for(let R in i){let P=i[R];if(P[T.id]===void 0)continue;let N=P[T.id];for(let B in N)h(N[B].object),delete N[B];delete P[T.id]}}function C(){S(),o=!0,r!==s&&(r=s,c(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:C,resetDefaultState:S,dispose:b,releaseStatesOfGeometry:M,releaseStatesOfProgram:A,initAttributes:x,enableAttribute:g,disableUnusedAttributes:y}}function hb(n,e,t){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),t.update(h,i,1)}function o(c,h,u){u!==0&&(n.drawArraysInstanced(i,c,h,u),t.update(h,i,u))}function a(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let d=0;for(let p=0;p<u;p++)d+=h[p];t.update(d,i,1)}function l(c,h,u,f){if(u===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let p=0;p<c.length;p++)o(c[p],h[p],f[p]);else{d.multiDrawArraysInstancedWEBGL(i,c,0,h,0,f,0,u);let p=0;for(let x=0;x<u;x++)p+=h[x]*f[x];t.update(p,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function ub(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let A=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(A){return!(A!==Dn&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){let C=A===uo&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==$n&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==kn&&!C)}function l(A){if(A==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),v=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),b=p>0,M=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:y,maxVaryings:v,maxFragmentUniforms:_,vertexTextures:b,maxSamples:M}}function fb(n){let e=this,t=null,i=0,s=!1,r=!1,o=new oi,a=new Ye,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||i!==0||s;return s=f,i=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let p=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,m=n.get(u);if(!s||p===null||p.length===0||r&&!g)r?h(null):c();else{let y=r?0:i,v=y*4,_=m.clippingState||null;l.value=_,_=h(p,f,v,d);for(let b=0;b!==v;++b)_[b]=t[b];m.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,f,d,p){let x=u!==null?u.length:0,g=null;if(x!==0){if(g=l.value,p!==!0||g===null){let m=d+x*4,y=f.matrixWorldInverse;a.getNormalMatrix(y),(g===null||g.length<m)&&(g=new Float32Array(m));for(let v=0,_=d;v!==x;++v,_+=4)o.copy(u[v]).applyMatrix4(y,a),o.normal.toArray(g,_),g[_+3]=o.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}function db(n){let e=new WeakMap;function t(o,a){return a===wc?o.mapping=tr:a===Tc&&(o.mapping=nr),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===wc||a===Tc)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new nc(l.height);return c.fromEquirectangularTexture(n,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var xo=4,Mg=[.125,.215,.35,.446,.526,.582],lr=20,Rf=new ki,Sg=new Oe,If=null,Pf=0,Lf=0,Df=!1,ar=(1+Math.sqrt(5))/2,go=1/ar,wg=[new V(-ar,go,0),new V(ar,go,0),new V(-go,0,ar),new V(go,0,ar),new V(0,ar,-go),new V(0,ar,go),new V(-1,1,-1),new V(1,1,-1),new V(-1,1,1),new V(1,1,1)],pb=new V,_o=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100,r={}){let{size:o=256,position:a=pb}=r;If=this._renderer.getRenderTarget(),Pf=this._renderer.getActiveCubeFace(),Lf=this._renderer.getActiveMipmapLevel(),Df=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,s,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Eg(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ag(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(If,Pf,Lf),this._renderer.xr.enabled=Df,e.scissorTest=!1,uh(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===tr||e.mapping===nr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),If=this._renderer.getRenderTarget(),Pf=this._renderer.getActiveCubeFace(),Lf=this._renderer.getActiveMipmapLevel(),Df=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:tn,minFilter:tn,generateMipmaps:!1,type:uo,format:Dn,colorSpace:nn,depthBuffer:!1},s=Tg(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Tg(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=mb(r)),this._blurMaterial=gb(r,e,t)}return s}_compileMaterial(e){let t=new $e(this._lodPlanes[0],e);this._renderer.compile(t,Rf)}_sceneToCubeUV(e,t,i,s,r){let l=new Kt(90,1,t,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(Sg),u.toneMapping=Hi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let x=new Ut({name:"PMREM.Background",side:rn,depthWrite:!1,depthTest:!1}),g=new $e(new ui,x),m=!1,y=e.background;y?y.isColor&&(x.color.copy(y),e.background=null,m=!0):(x.color.copy(Sg),m=!0);for(let v=0;v<6;v++){let _=v%3;_===0?(l.up.set(0,c[v],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[v],r.y,r.z)):_===1?(l.up.set(0,0,c[v]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[v],r.z)):(l.up.set(0,c[v],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[v]));let b=this._cubeSize;uh(s,_*b,v>2?b:0,b,b),u.setRenderTarget(s),m&&u.render(g,l),u.render(e,l)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=d,u.autoClear=f,e.background=y}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===tr||e.mapping===nr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Eg()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ag());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new $e(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;uh(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(o,Rf)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=wg[(s-r-1)%wg.length];this._blur(e,r-1,r,o,a)}t.autoClear=i}_blur(e,t,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,s,"latitudinal",r),this._halfBlur(o,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new $e(this._lodPlanes[s],c),f=c.uniforms,d=this._sizeLods[i]-1,p=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*lr-1),x=r/p,g=isFinite(r)?1+Math.floor(h*x):lr;g>lr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${lr}`);let m=[],y=0;for(let A=0;A<lr;++A){let C=A/x,S=Math.exp(-C*C/2);m.push(S),A===0?y+=S:A<g&&(y+=2*S)}for(let A=0;A<m.length;A++)m[A]=m[A]/y;f.envMap.value=e.texture,f.samples.value=g,f.weights.value=m,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:v}=this;f.dTheta.value=p,f.mipInt.value=v-i;let _=this._sizeLods[s],b=3*_*(s>v-xo?s-v+xo:0),M=4*(this._cubeSize-_);uh(t,b,M,3*_,2*_),l.setRenderTarget(t),l.render(u,Rf)}};function mb(n){let e=[],t=[],i=[],s=n,r=n-xo+1+Mg.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>n-xo?l=Mg[o-n+xo-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,p=6,x=3,g=2,m=1,y=new Float32Array(x*p*d),v=new Float32Array(g*p*d),_=new Float32Array(m*p*d);for(let M=0;M<d;M++){let A=M%3*2/3-1,C=M>2?0:-1,S=[A,C,0,A+2/3,C,0,A+2/3,C+1,0,A,C,0,A+2/3,C+1,0,A,C+1,0];y.set(S,x*p*M),v.set(f,g*p*M);let T=[M,M,M,M,M,M];_.set(T,m*p*M)}let b=new Jt;b.setAttribute("position",new Lt(y,x)),b.setAttribute("uv",new Lt(v,g)),b.setAttribute("faceIndex",new Lt(_,m)),e.push(b),s>xo&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Tg(n,e,t){let i=new hi(n,e,t);return i.texture.mapping=Fa,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function uh(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function gb(n,e,t){let i=new Float32Array(lr),s=new V(0,1,0);return new Pn({name:"SphericalGaussianBlur",defines:{n:lr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Gf(),fragmentShader:`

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
		`,blending:Vi,depthTest:!1,depthWrite:!1})}function Ag(){return new Pn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Gf(),fragmentShader:`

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
		`,blending:Vi,depthTest:!1,depthWrite:!1})}function Eg(){return new Pn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Gf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Vi,depthTest:!1,depthWrite:!1})}function Gf(){return`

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
	`}function xb(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===wc||l===Tc,h=l===tr||l===nr;if(c||h){let u=e.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new _o(n)),u=c?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return c&&d&&d.height>0||h&&d&&s(d)?(t===null&&(t=new _o(n)),u=c?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function yb(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&jr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function _b(n,e,t,i){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let p in f.attributes)e.remove(f.attributes[p]);f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(e.remove(d),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function l(u){let f=u.attributes;for(let d in f)e.update(f[d],n.ARRAY_BUFFER)}function c(u){let f=[],d=u.index,p=u.attributes.position,x=0;if(d!==null){let y=d.array;x=d.version;for(let v=0,_=y.length;v<_;v+=3){let b=y[v+0],M=y[v+1],A=y[v+2];f.push(b,M,M,A,A,b)}}else if(p!==void 0){let y=p.array;x=p.version;for(let v=0,_=y.length/3-1;v<_;v+=3){let b=v+0,M=v+1,A=v+2;f.push(b,M,M,A,A,b)}}else return;let g=new(wf(f)?ma:pa)(f,1);g.version=x;let m=r.get(u);m&&e.remove(m),r.set(u,g)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function vb(n,e,t){let i;function s(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,d){n.drawElements(i,d,r,f*o),t.update(d,i,1)}function c(f,d,p){p!==0&&(n.drawElementsInstanced(i,d,r,f*o,p),t.update(d,i,p))}function h(f,d,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,f,0,p);let g=0;for(let m=0;m<p;m++)g+=d[m];t.update(g,i,1)}function u(f,d,p,x){if(p===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<f.length;m++)c(f[m]/o,d[m],x[m]);else{g.multiDrawElementsInstancedWEBGL(i,d,0,r,f,0,x,0,p);let m=0;for(let y=0;y<p;y++)m+=d[y]*x[y];t.update(m,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function bb(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function Mb(n,e,t){let i=new WeakMap,s=new ht;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=i.get(a);if(f===void 0||f.count!==u){let S=function(){A.dispose(),i.delete(a),a.removeEventListener("dispose",S)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],v=0;d===!0&&(v=1),p===!0&&(v=2),x===!0&&(v=3);let _=a.attributes.position.count*v,b=1;_>e.maxTextureSize&&(b=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let M=new Float32Array(_*b*4*u),A=new fa(M,_,b,u);A.type=kn,A.needsUpdate=!0;let C=v*4;for(let T=0;T<u;T++){let R=g[T],P=m[T],N=y[T],B=_*b*4*T;for(let O=0;O<R.count;O++){let D=O*C;d===!0&&(s.fromBufferAttribute(R,O),M[B+D+0]=s.x,M[B+D+1]=s.y,M[B+D+2]=s.z,M[B+D+3]=0),p===!0&&(s.fromBufferAttribute(P,O),M[B+D+4]=s.x,M[B+D+5]=s.y,M[B+D+6]=s.z,M[B+D+7]=0),x===!0&&(s.fromBufferAttribute(N,O),M[B+D+8]=s.x,M[B+D+9]=s.y,M[B+D+10]=s.z,M[B+D+11]=N.itemSize===4?s.w:1)}}f={count:u,texture:A,size:new qe(_,b)},i.set(a,f),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let p=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",p),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function Sb(n,e,t,i){let s=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,u=e.get(l,h);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var qg=new Gt,Cg=new wa(1,1),Yg=new fa,Zg=new ec,Kg=new xa,Rg=[],Ig=[],Pg=new Float32Array(16),Lg=new Float32Array(9),Dg=new Float32Array(4);function vo(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Rg[s];if(r===void 0&&(r=new Float32Array(s),Rg[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function Wt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Xt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function ph(n,e){let t=Ig[e];t===void 0&&(t=new Int32Array(e),Ig[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function wb(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Tb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Wt(t,e))return;n.uniform2fv(this.addr,e),Xt(t,e)}}function Ab(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Wt(t,e))return;n.uniform3fv(this.addr,e),Xt(t,e)}}function Eb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Wt(t,e))return;n.uniform4fv(this.addr,e),Xt(t,e)}}function Cb(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Wt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Xt(t,e)}else{if(Wt(t,i))return;Dg.set(i),n.uniformMatrix2fv(this.addr,!1,Dg),Xt(t,i)}}function Rb(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Wt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Xt(t,e)}else{if(Wt(t,i))return;Lg.set(i),n.uniformMatrix3fv(this.addr,!1,Lg),Xt(t,i)}}function Ib(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Wt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Xt(t,e)}else{if(Wt(t,i))return;Pg.set(i),n.uniformMatrix4fv(this.addr,!1,Pg),Xt(t,i)}}function Pb(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Lb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Wt(t,e))return;n.uniform2iv(this.addr,e),Xt(t,e)}}function Db(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Wt(t,e))return;n.uniform3iv(this.addr,e),Xt(t,e)}}function Nb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Wt(t,e))return;n.uniform4iv(this.addr,e),Xt(t,e)}}function Ub(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Fb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Wt(t,e))return;n.uniform2uiv(this.addr,e),Xt(t,e)}}function Ob(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Wt(t,e))return;n.uniform3uiv(this.addr,e),Xt(t,e)}}function Bb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Wt(t,e))return;n.uniform4uiv(this.addr,e),Xt(t,e)}}function kb(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Cg.compareFunction=_f,r=Cg):r=qg,t.setTexture2D(e||r,s)}function zb(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Zg,s)}function Vb(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||Kg,s)}function Hb(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Yg,s)}function Gb(n){switch(n){case 5126:return wb;case 35664:return Tb;case 35665:return Ab;case 35666:return Eb;case 35674:return Cb;case 35675:return Rb;case 35676:return Ib;case 5124:case 35670:return Pb;case 35667:case 35671:return Lb;case 35668:case 35672:return Db;case 35669:case 35673:return Nb;case 5125:return Ub;case 36294:return Fb;case 36295:return Ob;case 36296:return Bb;case 35678:case 36198:case 36298:case 36306:case 35682:return kb;case 35679:case 36299:case 36307:return zb;case 35680:case 36300:case 36308:case 36293:return Vb;case 36289:case 36303:case 36311:case 36292:return Hb}}function Wb(n,e){n.uniform1fv(this.addr,e)}function Xb(n,e){let t=vo(e,this.size,2);n.uniform2fv(this.addr,t)}function qb(n,e){let t=vo(e,this.size,3);n.uniform3fv(this.addr,t)}function Yb(n,e){let t=vo(e,this.size,4);n.uniform4fv(this.addr,t)}function Zb(n,e){let t=vo(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Kb(n,e){let t=vo(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Jb(n,e){let t=vo(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function $b(n,e){n.uniform1iv(this.addr,e)}function jb(n,e){n.uniform2iv(this.addr,e)}function Qb(n,e){n.uniform3iv(this.addr,e)}function eM(n,e){n.uniform4iv(this.addr,e)}function tM(n,e){n.uniform1uiv(this.addr,e)}function nM(n,e){n.uniform2uiv(this.addr,e)}function iM(n,e){n.uniform3uiv(this.addr,e)}function sM(n,e){n.uniform4uiv(this.addr,e)}function rM(n,e,t){let i=this.cache,s=e.length,r=ph(t,s);Wt(i,r)||(n.uniform1iv(this.addr,r),Xt(i,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||qg,r[o])}function oM(n,e,t){let i=this.cache,s=e.length,r=ph(t,s);Wt(i,r)||(n.uniform1iv(this.addr,r),Xt(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Zg,r[o])}function aM(n,e,t){let i=this.cache,s=e.length,r=ph(t,s);Wt(i,r)||(n.uniform1iv(this.addr,r),Xt(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Kg,r[o])}function lM(n,e,t){let i=this.cache,s=e.length,r=ph(t,s);Wt(i,r)||(n.uniform1iv(this.addr,r),Xt(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Yg,r[o])}function cM(n){switch(n){case 5126:return Wb;case 35664:return Xb;case 35665:return qb;case 35666:return Yb;case 35674:return Zb;case 35675:return Kb;case 35676:return Jb;case 5124:case 35670:return $b;case 35667:case 35671:return jb;case 35668:case 35672:return Qb;case 35669:case 35673:return eM;case 5125:return tM;case 36294:return nM;case 36295:return iM;case 36296:return sM;case 35678:case 36198:case 36298:case 36306:case 35682:return rM;case 35679:case 36299:case 36307:return oM;case 35680:case 36300:case 36308:case 36293:return aM;case 36289:case 36303:case 36311:case 36292:return lM}}var Uf=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Gb(t.type)}},Ff=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=cM(t.type)}},Of=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},Nf=/(\w+)(\])?(\[|\.)?/g;function Ng(n,e){n.seq.push(e),n.map[e.id]=e}function hM(n,e,t){let i=n.name,s=i.length;for(Nf.lastIndex=0;;){let r=Nf.exec(i),o=Nf.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Ng(t,c===void 0?new Uf(a,n,e):new Ff(a,n,e));break}else{let u=t.map[a];u===void 0&&(u=new Of(a),Ng(t,u)),t=u}}}var yo=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);hM(r,o,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function Ug(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var uM=37297,fM=0;function dM(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var Fg=new Ye;function pM(n){rt._getMatrix(Fg,rt.workingColorSpace,n);let e=`mat3( ${Fg.elements.map(t=>t.toFixed(4))} )`;switch(rt.getTransfer(n)){case ha:return[e,"LinearTransferOETF"];case dt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Og(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+dM(n.getShaderSource(e),a)}else return r}function mM(n,e){let t=pM(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function gM(n,e){let t;switch(e){case Zm:t="Linear";break;case Km:t="Reinhard";break;case Jm:t="Cineon";break;case $m:t="ACESFilmic";break;case Qm:t="AgX";break;case eg:t="Neutral";break;case jm:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var fh=new V;function xM(){rt.getLuminanceCoefficients(fh);let n=fh.x.toFixed(4),e=fh.y.toFixed(4),t=fh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function yM(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ha).join(`
`)}function _M(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function vM(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Ha(n){return n!==""}function Bg(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function kg(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var bM=/^[ \t]*#include +<([\w\d./]+)>/gm;function Bf(n){return n.replace(bM,SM)}var MM=new Map;function SM(n,e){let t=je[e];if(t===void 0){let i=MM.get(e);if(i!==void 0)t=je[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Bf(t)}var wM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function zg(n){return n.replace(wM,TM)}function TM(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Vg(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function AM(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===of?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Em?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===gi&&(e="SHADOWMAP_TYPE_VSM"),e}function EM(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case tr:case nr:e="ENVMAP_TYPE_CUBE";break;case Fa:e="ENVMAP_TYPE_CUBE_UV";break}return e}function CM(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case nr:e="ENVMAP_MODE_REFRACTION";break}return e}function RM(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Sc:e="ENVMAP_BLENDING_MULTIPLY";break;case qm:e="ENVMAP_BLENDING_MIX";break;case Ym:e="ENVMAP_BLENDING_ADD";break}return e}function IM(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function PM(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=AM(t),c=EM(t),h=CM(t),u=RM(t),f=IM(t),d=yM(t),p=_M(r),x=s.createProgram(),g,m,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Ha).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Ha).join(`
`),m.length>0&&(m+=`
`)):(g=[Vg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ha).join(`
`),m=[Vg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Hi?"#define TONE_MAPPING":"",t.toneMapping!==Hi?je.tonemapping_pars_fragment:"",t.toneMapping!==Hi?gM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",je.colorspace_pars_fragment,mM("linearToOutputTexel",t.outputColorSpace),xM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ha).join(`
`)),o=Bf(o),o=Bg(o,t),o=kg(o,t),a=Bf(a),a=Bg(a,t),a=kg(a,t),o=zg(o),a=zg(a),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",t.glslVersion===bf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===bf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=y+g+o,_=y+m+a,b=Ug(s,s.VERTEX_SHADER,v),M=Ug(s,s.FRAGMENT_SHADER,_);s.attachShader(x,b),s.attachShader(x,M),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function A(R){if(n.debug.checkShaderErrors){let P=s.getProgramInfoLog(x)||"",N=s.getShaderInfoLog(b)||"",B=s.getShaderInfoLog(M)||"",O=P.trim(),D=N.trim(),G=B.trim(),k=!0,Y=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(k=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,b,M);else{let ee=Og(s,b,"vertex"),se=Og(s,M,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+O+`
`+ee+`
`+se)}else O!==""?console.warn("THREE.WebGLProgram: Program Info Log:",O):(D===""||G==="")&&(Y=!1);Y&&(R.diagnostics={runnable:k,programLog:O,vertexShader:{log:D,prefix:g},fragmentShader:{log:G,prefix:m}})}s.deleteShader(b),s.deleteShader(M),C=new yo(s,x),S=vM(s,x)}let C;this.getUniforms=function(){return C===void 0&&A(this),C};let S;this.getAttributes=function(){return S===void 0&&A(this),S};let T=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=s.getProgramParameter(x,uM)),T},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=fM++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=b,this.fragmentShader=M,this}var LM=0,kf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new zf(e),t.set(e,i)),i}},zf=class{constructor(e){this.id=LM++,this.code=e,this.usedTimes=0}};function DM(n,e,t,i,s,r,o){let a=new da,l=new kf,c=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(S){return c.add(S),S===0?"uv":`uv${S}`}function g(S,T,R,P,N){let B=P.fog,O=N.geometry,D=S.isMeshStandardMaterial?P.environment:null,G=(S.isMeshStandardMaterial?t:e).get(S.envMap||D),k=G&&G.mapping===Fa?G.image.height:null,Y=p[S.type];S.precision!==null&&(d=s.getMaxPrecision(S.precision),d!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",d,"instead."));let ee=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,se=ee!==void 0?ee.length:0,he=0;O.morphAttributes.position!==void 0&&(he=1),O.morphAttributes.normal!==void 0&&(he=2),O.morphAttributes.color!==void 0&&(he=3);let ge,Ie,_e,Q;if(Y){let Ke=xi[Y];ge=Ke.vertexShader,Ie=Ke.fragmentShader}else ge=S.vertexShader,Ie=S.fragmentShader,l.update(S),_e=l.getVertexShaderID(S),Q=l.getFragmentShaderID(S);let re=n.getRenderTarget(),de=n.state.buffers.depth.getReversed(),pe=N.isInstancedMesh===!0,Re=N.isBatchedMesh===!0,Pe=!!S.map,At=!!S.matcap,U=!!G,ot=!!S.aoMap,Fe=!!S.lightMap,Ne=!!S.bumpMap,ve=!!S.normalMap,Qe=!!S.displacementMap,Ae=!!S.emissiveMap,He=!!S.metalnessMap,ut=!!S.roughnessMap,xe=S.anisotropy>0,I=S.clearcoat>0,w=S.dispersion>0,K=S.iridescence>0,Z=S.sheen>0,ie=S.transmission>0,J=xe&&!!S.anisotropyMap,be=I&&!!S.clearcoatMap,le=I&&!!S.clearcoatNormalMap,Te=I&&!!S.clearcoatRoughnessMap,Me=K&&!!S.iridescenceMap,oe=K&&!!S.iridescenceThicknessMap,Se=Z&&!!S.sheenColorMap,De=Z&&!!S.sheenRoughnessMap,Ce=!!S.specularMap,ue=!!S.specularColorMap,ae=!!S.specularIntensityMap,F=ie&&!!S.transmissionMap,ce=ie&&!!S.thicknessMap,ye=!!S.gradientMap,H=!!S.alphaMap,X=S.alphaTest>0,te=!!S.alphaHash,fe=!!S.extensions,Ge=Hi;S.toneMapped&&(re===null||re.isXRRenderTarget===!0)&&(Ge=n.toneMapping);let et={shaderID:Y,shaderType:S.type,shaderName:S.name,vertexShader:ge,fragmentShader:Ie,defines:S.defines,customVertexShaderID:_e,customFragmentShaderID:Q,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:d,batching:Re,batchingColor:Re&&N._colorsTexture!==null,instancing:pe,instancingColor:pe&&N.instanceColor!==null,instancingMorph:pe&&N.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:re===null?n.outputColorSpace:re.isXRRenderTarget===!0?re.texture.colorSpace:nn,alphaToCoverage:!!S.alphaToCoverage,map:Pe,matcap:At,envMap:U,envMapMode:U&&G.mapping,envMapCubeUVHeight:k,aoMap:ot,lightMap:Fe,bumpMap:Ne,normalMap:ve,displacementMap:f&&Qe,emissiveMap:Ae,normalMapObjectSpace:ve&&S.normalMapType===lg,normalMapTangentSpace:ve&&S.normalMapType===ch,metalnessMap:He,roughnessMap:ut,anisotropy:xe,anisotropyMap:J,clearcoat:I,clearcoatMap:be,clearcoatNormalMap:le,clearcoatRoughnessMap:Te,dispersion:w,iridescence:K,iridescenceMap:Me,iridescenceThicknessMap:oe,sheen:Z,sheenColorMap:Se,sheenRoughnessMap:De,specularMap:Ce,specularColorMap:ue,specularIntensityMap:ae,transmission:ie,transmissionMap:F,thicknessMap:ce,gradientMap:ye,opaque:S.transparent===!1&&S.blending===Gs&&S.alphaToCoverage===!1,alphaMap:H,alphaTest:X,alphaHash:te,combine:S.combine,mapUv:Pe&&x(S.map.channel),aoMapUv:ot&&x(S.aoMap.channel),lightMapUv:Fe&&x(S.lightMap.channel),bumpMapUv:Ne&&x(S.bumpMap.channel),normalMapUv:ve&&x(S.normalMap.channel),displacementMapUv:Qe&&x(S.displacementMap.channel),emissiveMapUv:Ae&&x(S.emissiveMap.channel),metalnessMapUv:He&&x(S.metalnessMap.channel),roughnessMapUv:ut&&x(S.roughnessMap.channel),anisotropyMapUv:J&&x(S.anisotropyMap.channel),clearcoatMapUv:be&&x(S.clearcoatMap.channel),clearcoatNormalMapUv:le&&x(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Te&&x(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Me&&x(S.iridescenceMap.channel),iridescenceThicknessMapUv:oe&&x(S.iridescenceThicknessMap.channel),sheenColorMapUv:Se&&x(S.sheenColorMap.channel),sheenRoughnessMapUv:De&&x(S.sheenRoughnessMap.channel),specularMapUv:Ce&&x(S.specularMap.channel),specularColorMapUv:ue&&x(S.specularColorMap.channel),specularIntensityMapUv:ae&&x(S.specularIntensityMap.channel),transmissionMapUv:F&&x(S.transmissionMap.channel),thicknessMapUv:ce&&x(S.thicknessMap.channel),alphaMapUv:H&&x(S.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(ve||xe),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!O.attributes.uv&&(Pe||H),fog:!!B,useFog:S.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:de,skinning:N.isSkinnedMesh===!0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:se,morphTextureStride:he,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:n.shadowMap.enabled&&R.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ge,decodeVideoTexture:Pe&&S.map.isVideoTexture===!0&&rt.getTransfer(S.map.colorSpace)===dt,decodeVideoTextureEmissive:Ae&&S.emissiveMap.isVideoTexture===!0&&rt.getTransfer(S.emissiveMap.colorSpace)===dt,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Sn,flipSided:S.side===rn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:fe&&S.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(fe&&S.extensions.multiDraw===!0||Re)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return et.vertexUv1s=c.has(1),et.vertexUv2s=c.has(2),et.vertexUv3s=c.has(3),c.clear(),et}function m(S){let T=[];if(S.shaderID?T.push(S.shaderID):(T.push(S.customVertexShaderID),T.push(S.customFragmentShaderID)),S.defines!==void 0)for(let R in S.defines)T.push(R),T.push(S.defines[R]);return S.isRawShaderMaterial===!1&&(y(T,S),v(T,S),T.push(n.outputColorSpace)),T.push(S.customProgramCacheKey),T.join()}function y(S,T){S.push(T.precision),S.push(T.outputColorSpace),S.push(T.envMapMode),S.push(T.envMapCubeUVHeight),S.push(T.mapUv),S.push(T.alphaMapUv),S.push(T.lightMapUv),S.push(T.aoMapUv),S.push(T.bumpMapUv),S.push(T.normalMapUv),S.push(T.displacementMapUv),S.push(T.emissiveMapUv),S.push(T.metalnessMapUv),S.push(T.roughnessMapUv),S.push(T.anisotropyMapUv),S.push(T.clearcoatMapUv),S.push(T.clearcoatNormalMapUv),S.push(T.clearcoatRoughnessMapUv),S.push(T.iridescenceMapUv),S.push(T.iridescenceThicknessMapUv),S.push(T.sheenColorMapUv),S.push(T.sheenRoughnessMapUv),S.push(T.specularMapUv),S.push(T.specularColorMapUv),S.push(T.specularIntensityMapUv),S.push(T.transmissionMapUv),S.push(T.thicknessMapUv),S.push(T.combine),S.push(T.fogExp2),S.push(T.sizeAttenuation),S.push(T.morphTargetsCount),S.push(T.morphAttributeCount),S.push(T.numDirLights),S.push(T.numPointLights),S.push(T.numSpotLights),S.push(T.numSpotLightMaps),S.push(T.numHemiLights),S.push(T.numRectAreaLights),S.push(T.numDirLightShadows),S.push(T.numPointLightShadows),S.push(T.numSpotLightShadows),S.push(T.numSpotLightShadowsWithMaps),S.push(T.numLightProbes),S.push(T.shadowMapType),S.push(T.toneMapping),S.push(T.numClippingPlanes),S.push(T.numClipIntersection),S.push(T.depthPacking)}function v(S,T){a.disableAll(),T.supportsVertexTextures&&a.enable(0),T.instancing&&a.enable(1),T.instancingColor&&a.enable(2),T.instancingMorph&&a.enable(3),T.matcap&&a.enable(4),T.envMap&&a.enable(5),T.normalMapObjectSpace&&a.enable(6),T.normalMapTangentSpace&&a.enable(7),T.clearcoat&&a.enable(8),T.iridescence&&a.enable(9),T.alphaTest&&a.enable(10),T.vertexColors&&a.enable(11),T.vertexAlphas&&a.enable(12),T.vertexUv1s&&a.enable(13),T.vertexUv2s&&a.enable(14),T.vertexUv3s&&a.enable(15),T.vertexTangents&&a.enable(16),T.anisotropy&&a.enable(17),T.alphaHash&&a.enable(18),T.batching&&a.enable(19),T.dispersion&&a.enable(20),T.batchingColor&&a.enable(21),T.gradientMap&&a.enable(22),S.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reversedDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),S.push(a.mask)}function _(S){let T=p[S.type],R;if(T){let P=xi[T];R=_g.clone(P.uniforms)}else R=S.uniforms;return R}function b(S,T){let R;for(let P=0,N=h.length;P<N;P++){let B=h[P];if(B.cacheKey===T){R=B,++R.usedTimes;break}}return R===void 0&&(R=new PM(n,T,S,r),h.push(R)),R}function M(S){if(--S.usedTimes===0){let T=h.indexOf(S);h[T]=h[h.length-1],h.pop(),S.destroy()}}function A(S){l.remove(S)}function C(){l.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:_,acquireProgram:b,releaseProgram:M,releaseShaderCache:A,programs:h,dispose:C}}function NM(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function UM(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Hg(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Gg(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(u,f,d,p,x,g){let m=n[e];return m===void 0?(m={id:u.id,object:u,geometry:f,material:d,groupOrder:p,renderOrder:u.renderOrder,z:x,group:g},n[e]=m):(m.id=u.id,m.object=u,m.geometry=f,m.material=d,m.groupOrder=p,m.renderOrder=u.renderOrder,m.z=x,m.group=g),e++,m}function a(u,f,d,p,x,g){let m=o(u,f,d,p,x,g);d.transmission>0?i.push(m):d.transparent===!0?s.push(m):t.push(m)}function l(u,f,d,p,x,g){let m=o(u,f,d,p,x,g);d.transmission>0?i.unshift(m):d.transparent===!0?s.unshift(m):t.unshift(m)}function c(u,f){t.length>1&&t.sort(u||UM),i.length>1&&i.sort(f||Hg),s.length>1&&s.sort(f||Hg)}function h(){for(let u=e,f=n.length;u<f;u++){let d=n[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function FM(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new Gg,n.set(i,[o])):s>=r.length?(o=new Gg,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function OM(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new V,color:new Oe};break;case"SpotLight":t={position:new V,direction:new V,color:new Oe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new V,color:new Oe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new V,skyColor:new Oe,groundColor:new Oe};break;case"RectAreaLight":t={color:new Oe,position:new V,halfWidth:new V,halfHeight:new V};break}return n[e.id]=t,t}}}function BM(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var kM=0;function zM(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function VM(n){let e=new OM,t=BM(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new V);let s=new V,r=new Je,o=new Je;function a(c){let h=0,u=0,f=0;for(let S=0;S<9;S++)i.probe[S].set(0,0,0);let d=0,p=0,x=0,g=0,m=0,y=0,v=0,_=0,b=0,M=0,A=0;c.sort(zM);for(let S=0,T=c.length;S<T;S++){let R=c[S],P=R.color,N=R.intensity,B=R.distance,O=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=P.r*N,u+=P.g*N,f+=P.b*N;else if(R.isLightProbe){for(let D=0;D<9;D++)i.probe[D].addScaledVector(R.sh.coefficients[D],N);A++}else if(R.isDirectionalLight){let D=e.get(R);if(D.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let G=R.shadow,k=t.get(R);k.shadowIntensity=G.intensity,k.shadowBias=G.bias,k.shadowNormalBias=G.normalBias,k.shadowRadius=G.radius,k.shadowMapSize=G.mapSize,i.directionalShadow[d]=k,i.directionalShadowMap[d]=O,i.directionalShadowMatrix[d]=R.shadow.matrix,y++}i.directional[d]=D,d++}else if(R.isSpotLight){let D=e.get(R);D.position.setFromMatrixPosition(R.matrixWorld),D.color.copy(P).multiplyScalar(N),D.distance=B,D.coneCos=Math.cos(R.angle),D.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),D.decay=R.decay,i.spot[x]=D;let G=R.shadow;if(R.map&&(i.spotLightMap[b]=R.map,b++,G.updateMatrices(R),R.castShadow&&M++),i.spotLightMatrix[x]=G.matrix,R.castShadow){let k=t.get(R);k.shadowIntensity=G.intensity,k.shadowBias=G.bias,k.shadowNormalBias=G.normalBias,k.shadowRadius=G.radius,k.shadowMapSize=G.mapSize,i.spotShadow[x]=k,i.spotShadowMap[x]=O,_++}x++}else if(R.isRectAreaLight){let D=e.get(R);D.color.copy(P).multiplyScalar(N),D.halfWidth.set(R.width*.5,0,0),D.halfHeight.set(0,R.height*.5,0),i.rectArea[g]=D,g++}else if(R.isPointLight){let D=e.get(R);if(D.color.copy(R.color).multiplyScalar(R.intensity),D.distance=R.distance,D.decay=R.decay,R.castShadow){let G=R.shadow,k=t.get(R);k.shadowIntensity=G.intensity,k.shadowBias=G.bias,k.shadowNormalBias=G.normalBias,k.shadowRadius=G.radius,k.shadowMapSize=G.mapSize,k.shadowCameraNear=G.camera.near,k.shadowCameraFar=G.camera.far,i.pointShadow[p]=k,i.pointShadowMap[p]=O,i.pointShadowMatrix[p]=R.shadow.matrix,v++}i.point[p]=D,p++}else if(R.isHemisphereLight){let D=e.get(R);D.skyColor.copy(R.color).multiplyScalar(N),D.groundColor.copy(R.groundColor).multiplyScalar(N),i.hemi[m]=D,m++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=we.LTC_FLOAT_1,i.rectAreaLTC2=we.LTC_FLOAT_2):(i.rectAreaLTC1=we.LTC_HALF_1,i.rectAreaLTC2=we.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;let C=i.hash;(C.directionalLength!==d||C.pointLength!==p||C.spotLength!==x||C.rectAreaLength!==g||C.hemiLength!==m||C.numDirectionalShadows!==y||C.numPointShadows!==v||C.numSpotShadows!==_||C.numSpotMaps!==b||C.numLightProbes!==A)&&(i.directional.length=d,i.spot.length=x,i.rectArea.length=g,i.point.length=p,i.hemi.length=m,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.pointShadow.length=v,i.pointShadowMap.length=v,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=y,i.pointShadowMatrix.length=v,i.spotLightMatrix.length=_+b-M,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=M,i.numLightProbes=A,C.directionalLength=d,C.pointLength=p,C.spotLength=x,C.rectAreaLength=g,C.hemiLength=m,C.numDirectionalShadows=y,C.numPointShadows=v,C.numSpotShadows=_,C.numSpotMaps=b,C.numLightProbes=A,i.version=kM++)}function l(c,h){let u=0,f=0,d=0,p=0,x=0,g=h.matrixWorldInverse;for(let m=0,y=c.length;m<y;m++){let v=c[m];if(v.isDirectionalLight){let _=i.directional[u];_.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),u++}else if(v.isSpotLight){let _=i.spot[d];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(g),_.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),d++}else if(v.isRectAreaLight){let _=i.rectArea[p];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(g),o.identity(),r.copy(v.matrixWorld),r.premultiply(g),o.extractRotation(r),_.halfWidth.set(v.width*.5,0,0),_.halfHeight.set(0,v.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),p++}else if(v.isPointLight){let _=i.point[f];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(g),f++}else if(v.isHemisphereLight){let _=i.hemi[x];_.direction.setFromMatrixPosition(v.matrixWorld),_.direction.transformDirection(g),x++}}}return{setup:a,setupView:l,state:i}}function Wg(n){let e=new VM(n),t=[],i=[];function s(h){c.camera=h,t.length=0,i.length=0}function r(h){t.push(h)}function o(h){i.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function HM(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Wg(n),e.set(s,[a])):r>=o.length?(a=new Wg(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var GM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,WM=`uniform sampler2D shadow_pass;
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
}`;function XM(n,e,t){let i=new so,s=new qe,r=new qe,o=new ht,a=new oc({depthPacking:ag}),l=new ac,c={},h=t.maxTextureSize,u={[Kn]:rn,[rn]:Kn,[Sn]:Sn},f=new Pn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new qe},radius:{value:4}},vertexShader:GM,fragmentShader:WM}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new Jt;p.setAttribute("position",new Lt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new $e(p,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=of;let m=this.type;this.render=function(M,A,C){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||M.length===0)return;let S=n.getRenderTarget(),T=n.getActiveCubeFace(),R=n.getActiveMipmapLevel(),P=n.state;P.setBlending(Vi),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let N=m!==gi&&this.type===gi,B=m===gi&&this.type!==gi;for(let O=0,D=M.length;O<D;O++){let G=M[O],k=G.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",G,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let Y=k.getFrameExtents();if(s.multiply(Y),r.copy(k.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Y.x),s.x=r.x*Y.x,k.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Y.y),s.y=r.y*Y.y,k.mapSize.y=r.y)),k.map===null||N===!0||B===!0){let se=this.type!==gi?{minFilter:en,magFilter:en}:{};k.map!==null&&k.map.dispose(),k.map=new hi(s.x,s.y,se),k.map.texture.name=G.name+".shadowMap",k.camera.updateProjectionMatrix()}n.setRenderTarget(k.map),n.clear();let ee=k.getViewportCount();for(let se=0;se<ee;se++){let he=k.getViewport(se);o.set(r.x*he.x,r.y*he.y,r.x*he.z,r.y*he.w),P.viewport(o),k.updateMatrices(G,se),i=k.getFrustum(),_(A,C,k.camera,G,this.type)}k.isPointLightShadow!==!0&&this.type===gi&&y(k,C),k.needsUpdate=!1}m=this.type,g.needsUpdate=!1,n.setRenderTarget(S,T,R)};function y(M,A){let C=e.update(x);f.defines.VSM_SAMPLES!==M.blurSamples&&(f.defines.VSM_SAMPLES=M.blurSamples,d.defines.VSM_SAMPLES=M.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new hi(s.x,s.y)),f.uniforms.shadow_pass.value=M.map.texture,f.uniforms.resolution.value=M.mapSize,f.uniforms.radius.value=M.radius,n.setRenderTarget(M.mapPass),n.clear(),n.renderBufferDirect(A,null,C,f,x,null),d.uniforms.shadow_pass.value=M.mapPass.texture,d.uniforms.resolution.value=M.mapSize,d.uniforms.radius.value=M.radius,n.setRenderTarget(M.map),n.clear(),n.renderBufferDirect(A,null,C,d,x,null)}function v(M,A,C,S){let T=null,R=C.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(R!==void 0)T=R;else if(T=C.isPointLight===!0?l:a,n.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){let P=T.uuid,N=A.uuid,B=c[P];B===void 0&&(B={},c[P]=B);let O=B[N];O===void 0&&(O=T.clone(),B[N]=O,A.addEventListener("dispose",b)),T=O}if(T.visible=A.visible,T.wireframe=A.wireframe,S===gi?T.side=A.shadowSide!==null?A.shadowSide:A.side:T.side=A.shadowSide!==null?A.shadowSide:u[A.side],T.alphaMap=A.alphaMap,T.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,T.map=A.map,T.clipShadows=A.clipShadows,T.clippingPlanes=A.clippingPlanes,T.clipIntersection=A.clipIntersection,T.displacementMap=A.displacementMap,T.displacementScale=A.displacementScale,T.displacementBias=A.displacementBias,T.wireframeLinewidth=A.wireframeLinewidth,T.linewidth=A.linewidth,C.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let P=n.properties.get(T);P.light=C}return T}function _(M,A,C,S,T){if(M.visible===!1)return;if(M.layers.test(A.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&T===gi)&&(!M.frustumCulled||i.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,M.matrixWorld);let N=e.update(M),B=M.material;if(Array.isArray(B)){let O=N.groups;for(let D=0,G=O.length;D<G;D++){let k=O[D],Y=B[k.materialIndex];if(Y&&Y.visible){let ee=v(M,Y,S,T);M.onBeforeShadow(n,M,A,C,N,ee,k),n.renderBufferDirect(C,null,N,ee,M,k),M.onAfterShadow(n,M,A,C,N,ee,k)}}}else if(B.visible){let O=v(M,B,S,T);M.onBeforeShadow(n,M,A,C,N,O,null),n.renderBufferDirect(C,null,N,O,M,null),M.onAfterShadow(n,M,A,C,N,O,null)}}let P=M.children;for(let N=0,B=P.length;N<B;N++)_(P[N],A,C,S,T)}function b(M){M.target.removeEventListener("dispose",b);for(let C in c){let S=c[C],T=M.target.uuid;T in S&&(S[T].dispose(),delete S[T])}}}var qM={[gc]:xc,[yc]:bc,[_c]:Mc,[Ws]:vc,[xc]:gc,[bc]:yc,[Mc]:_c,[vc]:Ws};function YM(n,e){function t(){let F=!1,ce=new ht,ye=null,H=new ht(0,0,0,0);return{setMask:function(X){ye!==X&&!F&&(n.colorMask(X,X,X,X),ye=X)},setLocked:function(X){F=X},setClear:function(X,te,fe,Ge,et){et===!0&&(X*=Ge,te*=Ge,fe*=Ge),ce.set(X,te,fe,Ge),H.equals(ce)===!1&&(n.clearColor(X,te,fe,Ge),H.copy(ce))},reset:function(){F=!1,ye=null,H.set(-1,0,0,0)}}}function i(){let F=!1,ce=!1,ye=null,H=null,X=null;return{setReversed:function(te){if(ce!==te){let fe=e.get("EXT_clip_control");te?fe.clipControlEXT(fe.LOWER_LEFT_EXT,fe.ZERO_TO_ONE_EXT):fe.clipControlEXT(fe.LOWER_LEFT_EXT,fe.NEGATIVE_ONE_TO_ONE_EXT),ce=te;let Ge=X;X=null,this.setClear(Ge)}},getReversed:function(){return ce},setTest:function(te){te?re(n.DEPTH_TEST):de(n.DEPTH_TEST)},setMask:function(te){ye!==te&&!F&&(n.depthMask(te),ye=te)},setFunc:function(te){if(ce&&(te=qM[te]),H!==te){switch(te){case gc:n.depthFunc(n.NEVER);break;case xc:n.depthFunc(n.ALWAYS);break;case yc:n.depthFunc(n.LESS);break;case Ws:n.depthFunc(n.LEQUAL);break;case _c:n.depthFunc(n.EQUAL);break;case vc:n.depthFunc(n.GEQUAL);break;case bc:n.depthFunc(n.GREATER);break;case Mc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}H=te}},setLocked:function(te){F=te},setClear:function(te){X!==te&&(ce&&(te=1-te),n.clearDepth(te),X=te)},reset:function(){F=!1,ye=null,H=null,X=null,ce=!1}}}function s(){let F=!1,ce=null,ye=null,H=null,X=null,te=null,fe=null,Ge=null,et=null;return{setTest:function(Ke){F||(Ke?re(n.STENCIL_TEST):de(n.STENCIL_TEST))},setMask:function(Ke){ce!==Ke&&!F&&(n.stencilMask(Ke),ce=Ke)},setFunc:function(Ke,yn,Qt){(ye!==Ke||H!==yn||X!==Qt)&&(n.stencilFunc(Ke,yn,Qt),ye=Ke,H=yn,X=Qt)},setOp:function(Ke,yn,Qt){(te!==Ke||fe!==yn||Ge!==Qt)&&(n.stencilOp(Ke,yn,Qt),te=Ke,fe=yn,Ge=Qt)},setLocked:function(Ke){F=Ke},setClear:function(Ke){et!==Ke&&(n.clearStencil(Ke),et=Ke)},reset:function(){F=!1,ce=null,ye=null,H=null,X=null,te=null,fe=null,Ge=null,et=null}}}let r=new t,o=new i,a=new s,l=new WeakMap,c=new WeakMap,h={},u={},f=new WeakMap,d=[],p=null,x=!1,g=null,m=null,y=null,v=null,_=null,b=null,M=null,A=new Oe(0,0,0),C=0,S=!1,T=null,R=null,P=null,N=null,B=null,O=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),D=!1,G=0,k=n.getParameter(n.VERSION);k.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(k)[1]),D=G>=1):k.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),D=G>=2);let Y=null,ee={},se=n.getParameter(n.SCISSOR_BOX),he=n.getParameter(n.VIEWPORT),ge=new ht().fromArray(se),Ie=new ht().fromArray(he);function _e(F,ce,ye,H){let X=new Uint8Array(4),te=n.createTexture();n.bindTexture(F,te),n.texParameteri(F,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(F,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let fe=0;fe<ye;fe++)F===n.TEXTURE_3D||F===n.TEXTURE_2D_ARRAY?n.texImage3D(ce,0,n.RGBA,1,1,H,0,n.RGBA,n.UNSIGNED_BYTE,X):n.texImage2D(ce+fe,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,X);return te}let Q={};Q[n.TEXTURE_2D]=_e(n.TEXTURE_2D,n.TEXTURE_2D,1),Q[n.TEXTURE_CUBE_MAP]=_e(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Q[n.TEXTURE_2D_ARRAY]=_e(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Q[n.TEXTURE_3D]=_e(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),re(n.DEPTH_TEST),o.setFunc(Ws),Ne(!1),ve(rf),re(n.CULL_FACE),ot(Vi);function re(F){h[F]!==!0&&(n.enable(F),h[F]=!0)}function de(F){h[F]!==!1&&(n.disable(F),h[F]=!1)}function pe(F,ce){return u[F]!==ce?(n.bindFramebuffer(F,ce),u[F]=ce,F===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=ce),F===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=ce),!0):!1}function Re(F,ce){let ye=d,H=!1;if(F){ye=f.get(ce),ye===void 0&&(ye=[],f.set(ce,ye));let X=F.textures;if(ye.length!==X.length||ye[0]!==n.COLOR_ATTACHMENT0){for(let te=0,fe=X.length;te<fe;te++)ye[te]=n.COLOR_ATTACHMENT0+te;ye.length=X.length,H=!0}}else ye[0]!==n.BACK&&(ye[0]=n.BACK,H=!0);H&&n.drawBuffers(ye)}function Pe(F){return p!==F?(n.useProgram(F),p=F,!0):!1}let At={[cs]:n.FUNC_ADD,[Rm]:n.FUNC_SUBTRACT,[Im]:n.FUNC_REVERSE_SUBTRACT};At[Pm]=n.MIN,At[Lm]=n.MAX;let U={[Dm]:n.ZERO,[Nm]:n.ONE,[Um]:n.SRC_COLOR,[Kl]:n.SRC_ALPHA,[Vm]:n.SRC_ALPHA_SATURATE,[km]:n.DST_COLOR,[Om]:n.DST_ALPHA,[Fm]:n.ONE_MINUS_SRC_COLOR,[Jl]:n.ONE_MINUS_SRC_ALPHA,[zm]:n.ONE_MINUS_DST_COLOR,[Bm]:n.ONE_MINUS_DST_ALPHA,[Hm]:n.CONSTANT_COLOR,[Gm]:n.ONE_MINUS_CONSTANT_COLOR,[Wm]:n.CONSTANT_ALPHA,[Xm]:n.ONE_MINUS_CONSTANT_ALPHA};function ot(F,ce,ye,H,X,te,fe,Ge,et,Ke){if(F===Vi){x===!0&&(de(n.BLEND),x=!1);return}if(x===!1&&(re(n.BLEND),x=!0),F!==Cm){if(F!==g||Ke!==S){if((m!==cs||_!==cs)&&(n.blendEquation(n.FUNC_ADD),m=cs,_=cs),Ke)switch(F){case Gs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case af:n.blendFunc(n.ONE,n.ONE);break;case lf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case cf:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case Gs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case af:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case lf:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case cf:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}y=null,v=null,b=null,M=null,A.set(0,0,0),C=0,g=F,S=Ke}return}X=X||ce,te=te||ye,fe=fe||H,(ce!==m||X!==_)&&(n.blendEquationSeparate(At[ce],At[X]),m=ce,_=X),(ye!==y||H!==v||te!==b||fe!==M)&&(n.blendFuncSeparate(U[ye],U[H],U[te],U[fe]),y=ye,v=H,b=te,M=fe),(Ge.equals(A)===!1||et!==C)&&(n.blendColor(Ge.r,Ge.g,Ge.b,et),A.copy(Ge),C=et),g=F,S=!1}function Fe(F,ce){F.side===Sn?de(n.CULL_FACE):re(n.CULL_FACE);let ye=F.side===rn;ce&&(ye=!ye),Ne(ye),F.blending===Gs&&F.transparent===!1?ot(Vi):ot(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),r.setMask(F.colorWrite);let H=F.stencilWrite;a.setTest(H),H&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),Ae(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?re(n.SAMPLE_ALPHA_TO_COVERAGE):de(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ne(F){T!==F&&(F?n.frontFace(n.CW):n.frontFace(n.CCW),T=F)}function ve(F){F!==Tm?(re(n.CULL_FACE),F!==R&&(F===rf?n.cullFace(n.BACK):F===Am?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):de(n.CULL_FACE),R=F}function Qe(F){F!==P&&(D&&n.lineWidth(F),P=F)}function Ae(F,ce,ye){F?(re(n.POLYGON_OFFSET_FILL),(N!==ce||B!==ye)&&(n.polygonOffset(ce,ye),N=ce,B=ye)):de(n.POLYGON_OFFSET_FILL)}function He(F){F?re(n.SCISSOR_TEST):de(n.SCISSOR_TEST)}function ut(F){F===void 0&&(F=n.TEXTURE0+O-1),Y!==F&&(n.activeTexture(F),Y=F)}function xe(F,ce,ye){ye===void 0&&(Y===null?ye=n.TEXTURE0+O-1:ye=Y);let H=ee[ye];H===void 0&&(H={type:void 0,texture:void 0},ee[ye]=H),(H.type!==F||H.texture!==ce)&&(Y!==ye&&(n.activeTexture(ye),Y=ye),n.bindTexture(F,ce||Q[F]),H.type=F,H.texture=ce)}function I(){let F=ee[Y];F!==void 0&&F.type!==void 0&&(n.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function w(){try{n.compressedTexImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function K(){try{n.compressedTexImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Z(){try{n.texSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ie(){try{n.texSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function J(){try{n.compressedTexSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function be(){try{n.compressedTexSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function le(){try{n.texStorage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Te(){try{n.texStorage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Me(){try{n.texImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function oe(){try{n.texImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Se(F){ge.equals(F)===!1&&(n.scissor(F.x,F.y,F.z,F.w),ge.copy(F))}function De(F){Ie.equals(F)===!1&&(n.viewport(F.x,F.y,F.z,F.w),Ie.copy(F))}function Ce(F,ce){let ye=c.get(ce);ye===void 0&&(ye=new WeakMap,c.set(ce,ye));let H=ye.get(F);H===void 0&&(H=n.getUniformBlockIndex(ce,F.name),ye.set(F,H))}function ue(F,ce){let H=c.get(ce).get(F);l.get(ce)!==H&&(n.uniformBlockBinding(ce,H,F.__bindingPointIndex),l.set(ce,H))}function ae(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},Y=null,ee={},u={},f=new WeakMap,d=[],p=null,x=!1,g=null,m=null,y=null,v=null,_=null,b=null,M=null,A=new Oe(0,0,0),C=0,S=!1,T=null,R=null,P=null,N=null,B=null,ge.set(0,0,n.canvas.width,n.canvas.height),Ie.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:re,disable:de,bindFramebuffer:pe,drawBuffers:Re,useProgram:Pe,setBlending:ot,setMaterial:Fe,setFlipSided:Ne,setCullFace:ve,setLineWidth:Qe,setPolygonOffset:Ae,setScissorTest:He,activeTexture:ut,bindTexture:xe,unbindTexture:I,compressedTexImage2D:w,compressedTexImage3D:K,texImage2D:Me,texImage3D:oe,updateUBOMapping:Ce,uniformBlockBinding:ue,texStorage2D:le,texStorage3D:Te,texSubImage2D:Z,texSubImage3D:ie,compressedTexSubImage2D:J,compressedTexSubImage3D:be,scissor:Se,viewport:De,reset:ae}}function ZM(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new qe,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(I,w){return d?new OffscreenCanvas(I,w):$r("canvas")}function x(I,w,K){let Z=1,ie=xe(I);if((ie.width>K||ie.height>K)&&(Z=K/Math.max(ie.width,ie.height)),Z<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let J=Math.floor(Z*ie.width),be=Math.floor(Z*ie.height);u===void 0&&(u=p(J,be));let le=w?p(J,be):u;return le.width=J,le.height=be,le.getContext("2d").drawImage(I,0,0,J,be),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+J+"x"+be+")."),le}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+")."),I;return I}function g(I){return I.generateMipmaps}function m(I){n.generateMipmap(I)}function y(I){return I.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?n.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function v(I,w,K,Z,ie=!1){if(I!==null){if(n[I]!==void 0)return n[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let J=w;if(w===n.RED&&(K===n.FLOAT&&(J=n.R32F),K===n.HALF_FLOAT&&(J=n.R16F),K===n.UNSIGNED_BYTE&&(J=n.R8)),w===n.RED_INTEGER&&(K===n.UNSIGNED_BYTE&&(J=n.R8UI),K===n.UNSIGNED_SHORT&&(J=n.R16UI),K===n.UNSIGNED_INT&&(J=n.R32UI),K===n.BYTE&&(J=n.R8I),K===n.SHORT&&(J=n.R16I),K===n.INT&&(J=n.R32I)),w===n.RG&&(K===n.FLOAT&&(J=n.RG32F),K===n.HALF_FLOAT&&(J=n.RG16F),K===n.UNSIGNED_BYTE&&(J=n.RG8)),w===n.RG_INTEGER&&(K===n.UNSIGNED_BYTE&&(J=n.RG8UI),K===n.UNSIGNED_SHORT&&(J=n.RG16UI),K===n.UNSIGNED_INT&&(J=n.RG32UI),K===n.BYTE&&(J=n.RG8I),K===n.SHORT&&(J=n.RG16I),K===n.INT&&(J=n.RG32I)),w===n.RGB_INTEGER&&(K===n.UNSIGNED_BYTE&&(J=n.RGB8UI),K===n.UNSIGNED_SHORT&&(J=n.RGB16UI),K===n.UNSIGNED_INT&&(J=n.RGB32UI),K===n.BYTE&&(J=n.RGB8I),K===n.SHORT&&(J=n.RGB16I),K===n.INT&&(J=n.RGB32I)),w===n.RGBA_INTEGER&&(K===n.UNSIGNED_BYTE&&(J=n.RGBA8UI),K===n.UNSIGNED_SHORT&&(J=n.RGBA16UI),K===n.UNSIGNED_INT&&(J=n.RGBA32UI),K===n.BYTE&&(J=n.RGBA8I),K===n.SHORT&&(J=n.RGBA16I),K===n.INT&&(J=n.RGBA32I)),w===n.RGB&&(K===n.UNSIGNED_INT_5_9_9_9_REV&&(J=n.RGB9_E5),K===n.UNSIGNED_INT_10F_11F_11F_REV&&(J=n.R11F_G11F_B10F)),w===n.RGBA){let be=ie?ha:rt.getTransfer(Z);K===n.FLOAT&&(J=n.RGBA32F),K===n.HALF_FLOAT&&(J=n.RGBA16F),K===n.UNSIGNED_BYTE&&(J=be===dt?n.SRGB8_ALPHA8:n.RGBA8),K===n.UNSIGNED_SHORT_4_4_4_4&&(J=n.RGBA4),K===n.UNSIGNED_SHORT_5_5_5_1&&(J=n.RGB5_A1)}return(J===n.R16F||J===n.R32F||J===n.RG16F||J===n.RG32F||J===n.RGBA16F||J===n.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function _(I,w){let K;return I?w===null||w===ds||w===fo?K=n.DEPTH24_STENCIL8:w===kn?K=n.DEPTH32F_STENCIL8:w===ho&&(K=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===ds||w===fo?K=n.DEPTH_COMPONENT24:w===kn?K=n.DEPTH_COMPONENT32F:w===ho&&(K=n.DEPTH_COMPONENT16),K}function b(I,w){return g(I)===!0||I.isFramebufferTexture&&I.minFilter!==en&&I.minFilter!==tn?Math.log2(Math.max(w.width,w.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?w.mipmaps.length:1}function M(I){let w=I.target;w.removeEventListener("dispose",M),C(w),w.isVideoTexture&&h.delete(w)}function A(I){let w=I.target;w.removeEventListener("dispose",A),T(w)}function C(I){let w=i.get(I);if(w.__webglInit===void 0)return;let K=I.source,Z=f.get(K);if(Z){let ie=Z[w.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&S(I),Object.keys(Z).length===0&&f.delete(K)}i.remove(I)}function S(I){let w=i.get(I);n.deleteTexture(w.__webglTexture);let K=I.source,Z=f.get(K);delete Z[w.__cacheKey],o.memory.textures--}function T(I){let w=i.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),i.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(w.__webglFramebuffer[Z]))for(let ie=0;ie<w.__webglFramebuffer[Z].length;ie++)n.deleteFramebuffer(w.__webglFramebuffer[Z][ie]);else n.deleteFramebuffer(w.__webglFramebuffer[Z]);w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer[Z])}else{if(Array.isArray(w.__webglFramebuffer))for(let Z=0;Z<w.__webglFramebuffer.length;Z++)n.deleteFramebuffer(w.__webglFramebuffer[Z]);else n.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&n.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let Z=0;Z<w.__webglColorRenderbuffer.length;Z++)w.__webglColorRenderbuffer[Z]&&n.deleteRenderbuffer(w.__webglColorRenderbuffer[Z]);w.__webglDepthRenderbuffer&&n.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let K=I.textures;for(let Z=0,ie=K.length;Z<ie;Z++){let J=i.get(K[Z]);J.__webglTexture&&(n.deleteTexture(J.__webglTexture),o.memory.textures--),i.remove(K[Z])}i.remove(I)}let R=0;function P(){R=0}function N(){let I=R;return I>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),R+=1,I}function B(I){let w=[];return w.push(I.wrapS),w.push(I.wrapT),w.push(I.wrapR||0),w.push(I.magFilter),w.push(I.minFilter),w.push(I.anisotropy),w.push(I.internalFormat),w.push(I.format),w.push(I.type),w.push(I.generateMipmaps),w.push(I.premultiplyAlpha),w.push(I.flipY),w.push(I.unpackAlignment),w.push(I.colorSpace),w.join()}function O(I,w){let K=i.get(I);if(I.isVideoTexture&&He(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&K.__version!==I.version){let Z=I.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Q(K,I,w);return}}else I.isExternalTexture&&(K.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,K.__webglTexture,n.TEXTURE0+w)}function D(I,w){let K=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&K.__version!==I.version){Q(K,I,w);return}t.bindTexture(n.TEXTURE_2D_ARRAY,K.__webglTexture,n.TEXTURE0+w)}function G(I,w){let K=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&K.__version!==I.version){Q(K,I,w);return}t.bindTexture(n.TEXTURE_3D,K.__webglTexture,n.TEXTURE0+w)}function k(I,w){let K=i.get(I);if(I.version>0&&K.__version!==I.version){re(K,I,w);return}t.bindTexture(n.TEXTURE_CUBE_MAP,K.__webglTexture,n.TEXTURE0+w)}let Y={[hs]:n.REPEAT,[ai]:n.CLAMP_TO_EDGE,[Kr]:n.MIRRORED_REPEAT},ee={[en]:n.NEAREST,[Ac]:n.NEAREST_MIPMAP_NEAREST,[ir]:n.NEAREST_MIPMAP_LINEAR,[tn]:n.LINEAR,[co]:n.LINEAR_MIPMAP_NEAREST,[Jn]:n.LINEAR_MIPMAP_LINEAR},se={[cg]:n.NEVER,[mg]:n.ALWAYS,[hg]:n.LESS,[_f]:n.LEQUAL,[ug]:n.EQUAL,[pg]:n.GEQUAL,[fg]:n.GREATER,[dg]:n.NOTEQUAL};function he(I,w){if(w.type===kn&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===tn||w.magFilter===co||w.magFilter===ir||w.magFilter===Jn||w.minFilter===tn||w.minFilter===co||w.minFilter===ir||w.minFilter===Jn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(I,n.TEXTURE_WRAP_S,Y[w.wrapS]),n.texParameteri(I,n.TEXTURE_WRAP_T,Y[w.wrapT]),(I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY)&&n.texParameteri(I,n.TEXTURE_WRAP_R,Y[w.wrapR]),n.texParameteri(I,n.TEXTURE_MAG_FILTER,ee[w.magFilter]),n.texParameteri(I,n.TEXTURE_MIN_FILTER,ee[w.minFilter]),w.compareFunction&&(n.texParameteri(I,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(I,n.TEXTURE_COMPARE_FUNC,se[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===en||w.minFilter!==ir&&w.minFilter!==Jn||w.type===kn&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){let K=e.get("EXT_texture_filter_anisotropic");n.texParameterf(I,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function ge(I,w){let K=!1;I.__webglInit===void 0&&(I.__webglInit=!0,w.addEventListener("dispose",M));let Z=w.source,ie=f.get(Z);ie===void 0&&(ie={},f.set(Z,ie));let J=B(w);if(J!==I.__cacheKey){ie[J]===void 0&&(ie[J]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,K=!0),ie[J].usedTimes++;let be=ie[I.__cacheKey];be!==void 0&&(ie[I.__cacheKey].usedTimes--,be.usedTimes===0&&S(w)),I.__cacheKey=J,I.__webglTexture=ie[J].texture}return K}function Ie(I,w,K){return Math.floor(Math.floor(I/K)/w)}function _e(I,w,K,Z){let J=I.updateRanges;if(J.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,w.width,w.height,K,Z,w.data);else{J.sort((oe,Se)=>oe.start-Se.start);let be=0;for(let oe=1;oe<J.length;oe++){let Se=J[be],De=J[oe],Ce=Se.start+Se.count,ue=Ie(De.start,w.width,4),ae=Ie(Se.start,w.width,4);De.start<=Ce+1&&ue===ae&&Ie(De.start+De.count-1,w.width,4)===ue?Se.count=Math.max(Se.count,De.start+De.count-Se.start):(++be,J[be]=De)}J.length=be+1;let le=n.getParameter(n.UNPACK_ROW_LENGTH),Te=n.getParameter(n.UNPACK_SKIP_PIXELS),Me=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,w.width);for(let oe=0,Se=J.length;oe<Se;oe++){let De=J[oe],Ce=Math.floor(De.start/4),ue=Math.ceil(De.count/4),ae=Ce%w.width,F=Math.floor(Ce/w.width),ce=ue,ye=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,ae),n.pixelStorei(n.UNPACK_SKIP_ROWS,F),t.texSubImage2D(n.TEXTURE_2D,0,ae,F,ce,ye,K,Z,w.data)}I.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,le),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Te),n.pixelStorei(n.UNPACK_SKIP_ROWS,Me)}}function Q(I,w,K){let Z=n.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(Z=n.TEXTURE_2D_ARRAY),w.isData3DTexture&&(Z=n.TEXTURE_3D);let ie=ge(I,w),J=w.source;t.bindTexture(Z,I.__webglTexture,n.TEXTURE0+K);let be=i.get(J);if(J.version!==be.__version||ie===!0){t.activeTexture(n.TEXTURE0+K);let le=rt.getPrimaries(rt.workingColorSpace),Te=w.colorSpace===Gi?null:rt.getPrimaries(w.colorSpace),Me=w.colorSpace===Gi||le===Te?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Me);let oe=x(w.image,!1,s.maxTextureSize);oe=ut(w,oe);let Se=r.convert(w.format,w.colorSpace),De=r.convert(w.type),Ce=v(w.internalFormat,Se,De,w.colorSpace,w.isVideoTexture);he(Z,w);let ue,ae=w.mipmaps,F=w.isVideoTexture!==!0,ce=be.__version===void 0||ie===!0,ye=J.dataReady,H=b(w,oe);if(w.isDepthTexture)Ce=_(w.format===po,w.type),ce&&(F?t.texStorage2D(n.TEXTURE_2D,1,Ce,oe.width,oe.height):t.texImage2D(n.TEXTURE_2D,0,Ce,oe.width,oe.height,0,Se,De,null));else if(w.isDataTexture)if(ae.length>0){F&&ce&&t.texStorage2D(n.TEXTURE_2D,H,Ce,ae[0].width,ae[0].height);for(let X=0,te=ae.length;X<te;X++)ue=ae[X],F?ye&&t.texSubImage2D(n.TEXTURE_2D,X,0,0,ue.width,ue.height,Se,De,ue.data):t.texImage2D(n.TEXTURE_2D,X,Ce,ue.width,ue.height,0,Se,De,ue.data);w.generateMipmaps=!1}else F?(ce&&t.texStorage2D(n.TEXTURE_2D,H,Ce,oe.width,oe.height),ye&&_e(w,oe,Se,De)):t.texImage2D(n.TEXTURE_2D,0,Ce,oe.width,oe.height,0,Se,De,oe.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){F&&ce&&t.texStorage3D(n.TEXTURE_2D_ARRAY,H,Ce,ae[0].width,ae[0].height,oe.depth);for(let X=0,te=ae.length;X<te;X++)if(ue=ae[X],w.format!==Dn)if(Se!==null)if(F){if(ye)if(w.layerUpdates.size>0){let fe=Cf(ue.width,ue.height,w.format,w.type);for(let Ge of w.layerUpdates){let et=ue.data.subarray(Ge*fe/ue.data.BYTES_PER_ELEMENT,(Ge+1)*fe/ue.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,X,0,0,Ge,ue.width,ue.height,1,Se,et)}w.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,X,0,0,0,ue.width,ue.height,oe.depth,Se,ue.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,X,Ce,ue.width,ue.height,oe.depth,0,ue.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else F?ye&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,X,0,0,0,ue.width,ue.height,oe.depth,Se,De,ue.data):t.texImage3D(n.TEXTURE_2D_ARRAY,X,Ce,ue.width,ue.height,oe.depth,0,Se,De,ue.data)}else{F&&ce&&t.texStorage2D(n.TEXTURE_2D,H,Ce,ae[0].width,ae[0].height);for(let X=0,te=ae.length;X<te;X++)ue=ae[X],w.format!==Dn?Se!==null?F?ye&&t.compressedTexSubImage2D(n.TEXTURE_2D,X,0,0,ue.width,ue.height,Se,ue.data):t.compressedTexImage2D(n.TEXTURE_2D,X,Ce,ue.width,ue.height,0,ue.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):F?ye&&t.texSubImage2D(n.TEXTURE_2D,X,0,0,ue.width,ue.height,Se,De,ue.data):t.texImage2D(n.TEXTURE_2D,X,Ce,ue.width,ue.height,0,Se,De,ue.data)}else if(w.isDataArrayTexture)if(F){if(ce&&t.texStorage3D(n.TEXTURE_2D_ARRAY,H,Ce,oe.width,oe.height,oe.depth),ye)if(w.layerUpdates.size>0){let X=Cf(oe.width,oe.height,w.format,w.type);for(let te of w.layerUpdates){let fe=oe.data.subarray(te*X/oe.data.BYTES_PER_ELEMENT,(te+1)*X/oe.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,te,oe.width,oe.height,1,Se,De,fe)}w.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,oe.width,oe.height,oe.depth,Se,De,oe.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Ce,oe.width,oe.height,oe.depth,0,Se,De,oe.data);else if(w.isData3DTexture)F?(ce&&t.texStorage3D(n.TEXTURE_3D,H,Ce,oe.width,oe.height,oe.depth),ye&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,oe.width,oe.height,oe.depth,Se,De,oe.data)):t.texImage3D(n.TEXTURE_3D,0,Ce,oe.width,oe.height,oe.depth,0,Se,De,oe.data);else if(w.isFramebufferTexture){if(ce)if(F)t.texStorage2D(n.TEXTURE_2D,H,Ce,oe.width,oe.height);else{let X=oe.width,te=oe.height;for(let fe=0;fe<H;fe++)t.texImage2D(n.TEXTURE_2D,fe,Ce,X,te,0,Se,De,null),X>>=1,te>>=1}}else if(ae.length>0){if(F&&ce){let X=xe(ae[0]);t.texStorage2D(n.TEXTURE_2D,H,Ce,X.width,X.height)}for(let X=0,te=ae.length;X<te;X++)ue=ae[X],F?ye&&t.texSubImage2D(n.TEXTURE_2D,X,0,0,Se,De,ue):t.texImage2D(n.TEXTURE_2D,X,Ce,Se,De,ue);w.generateMipmaps=!1}else if(F){if(ce){let X=xe(oe);t.texStorage2D(n.TEXTURE_2D,H,Ce,X.width,X.height)}ye&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Se,De,oe)}else t.texImage2D(n.TEXTURE_2D,0,Ce,Se,De,oe);g(w)&&m(Z),be.__version=J.version,w.onUpdate&&w.onUpdate(w)}I.__version=w.version}function re(I,w,K){if(w.image.length!==6)return;let Z=ge(I,w),ie=w.source;t.bindTexture(n.TEXTURE_CUBE_MAP,I.__webglTexture,n.TEXTURE0+K);let J=i.get(ie);if(ie.version!==J.__version||Z===!0){t.activeTexture(n.TEXTURE0+K);let be=rt.getPrimaries(rt.workingColorSpace),le=w.colorSpace===Gi?null:rt.getPrimaries(w.colorSpace),Te=w.colorSpace===Gi||be===le?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Te);let Me=w.isCompressedTexture||w.image[0].isCompressedTexture,oe=w.image[0]&&w.image[0].isDataTexture,Se=[];for(let te=0;te<6;te++)!Me&&!oe?Se[te]=x(w.image[te],!0,s.maxCubemapSize):Se[te]=oe?w.image[te].image:w.image[te],Se[te]=ut(w,Se[te]);let De=Se[0],Ce=r.convert(w.format,w.colorSpace),ue=r.convert(w.type),ae=v(w.internalFormat,Ce,ue,w.colorSpace),F=w.isVideoTexture!==!0,ce=J.__version===void 0||Z===!0,ye=ie.dataReady,H=b(w,De);he(n.TEXTURE_CUBE_MAP,w);let X;if(Me){F&&ce&&t.texStorage2D(n.TEXTURE_CUBE_MAP,H,ae,De.width,De.height);for(let te=0;te<6;te++){X=Se[te].mipmaps;for(let fe=0;fe<X.length;fe++){let Ge=X[fe];w.format!==Dn?Ce!==null?F?ye&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,fe,0,0,Ge.width,Ge.height,Ce,Ge.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,fe,ae,Ge.width,Ge.height,0,Ge.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):F?ye&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,fe,0,0,Ge.width,Ge.height,Ce,ue,Ge.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,fe,ae,Ge.width,Ge.height,0,Ce,ue,Ge.data)}}}else{if(X=w.mipmaps,F&&ce){X.length>0&&H++;let te=xe(Se[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,H,ae,te.width,te.height)}for(let te=0;te<6;te++)if(oe){F?ye&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,Se[te].width,Se[te].height,Ce,ue,Se[te].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,ae,Se[te].width,Se[te].height,0,Ce,ue,Se[te].data);for(let fe=0;fe<X.length;fe++){let et=X[fe].image[te].image;F?ye&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,fe+1,0,0,et.width,et.height,Ce,ue,et.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,fe+1,ae,et.width,et.height,0,Ce,ue,et.data)}}else{F?ye&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,Ce,ue,Se[te]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,ae,Ce,ue,Se[te]);for(let fe=0;fe<X.length;fe++){let Ge=X[fe];F?ye&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,fe+1,0,0,Ce,ue,Ge.image[te]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,fe+1,ae,Ce,ue,Ge.image[te])}}}g(w)&&m(n.TEXTURE_CUBE_MAP),J.__version=ie.version,w.onUpdate&&w.onUpdate(w)}I.__version=w.version}function de(I,w,K,Z,ie,J){let be=r.convert(K.format,K.colorSpace),le=r.convert(K.type),Te=v(K.internalFormat,be,le,K.colorSpace),Me=i.get(w),oe=i.get(K);if(oe.__renderTarget=w,!Me.__hasExternalTextures){let Se=Math.max(1,w.width>>J),De=Math.max(1,w.height>>J);ie===n.TEXTURE_3D||ie===n.TEXTURE_2D_ARRAY?t.texImage3D(ie,J,Te,Se,De,w.depth,0,be,le,null):t.texImage2D(ie,J,Te,Se,De,0,be,le,null)}t.bindFramebuffer(n.FRAMEBUFFER,I),Ae(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Z,ie,oe.__webglTexture,0,Qe(w)):(ie===n.TEXTURE_2D||ie>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Z,ie,oe.__webglTexture,J),t.bindFramebuffer(n.FRAMEBUFFER,null)}function pe(I,w,K){if(n.bindRenderbuffer(n.RENDERBUFFER,I),w.depthBuffer){let Z=w.depthTexture,ie=Z&&Z.isDepthTexture?Z.type:null,J=_(w.stencilBuffer,ie),be=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,le=Qe(w);Ae(w)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,le,J,w.width,w.height):K?n.renderbufferStorageMultisample(n.RENDERBUFFER,le,J,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,J,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,be,n.RENDERBUFFER,I)}else{let Z=w.textures;for(let ie=0;ie<Z.length;ie++){let J=Z[ie],be=r.convert(J.format,J.colorSpace),le=r.convert(J.type),Te=v(J.internalFormat,be,le,J.colorSpace),Me=Qe(w);K&&Ae(w)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Me,Te,w.width,w.height):Ae(w)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Me,Te,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,Te,w.width,w.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Re(I,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,I),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Z=i.get(w.depthTexture);Z.__renderTarget=w,(!Z.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),O(w.depthTexture,0);let ie=Z.__webglTexture,J=Qe(w);if(w.depthTexture.format===Jr)Ae(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ie,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ie,0);else if(w.depthTexture.format===po)Ae(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ie,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ie,0);else throw new Error("Unknown depthTexture format")}function Pe(I){let w=i.get(I),K=I.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==I.depthTexture){let Z=I.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),Z){let ie=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,Z.removeEventListener("dispose",ie)};Z.addEventListener("dispose",ie),w.__depthDisposeCallback=ie}w.__boundDepthTexture=Z}if(I.depthTexture&&!w.__autoAllocateDepthBuffer){if(K)throw new Error("target.depthTexture not supported in Cube render targets");let Z=I.texture.mipmaps;Z&&Z.length>0?Re(w.__webglFramebuffer[0],I):Re(w.__webglFramebuffer,I)}else if(K){w.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[Z]),w.__webglDepthbuffer[Z]===void 0)w.__webglDepthbuffer[Z]=n.createRenderbuffer(),pe(w.__webglDepthbuffer[Z],I,!1);else{let ie=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,J=w.__webglDepthbuffer[Z];n.bindRenderbuffer(n.RENDERBUFFER,J),n.framebufferRenderbuffer(n.FRAMEBUFFER,ie,n.RENDERBUFFER,J)}}else{let Z=I.texture.mipmaps;if(Z&&Z.length>0?t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=n.createRenderbuffer(),pe(w.__webglDepthbuffer,I,!1);else{let ie=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,J=w.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,J),n.framebufferRenderbuffer(n.FRAMEBUFFER,ie,n.RENDERBUFFER,J)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function At(I,w,K){let Z=i.get(I);w!==void 0&&de(Z.__webglFramebuffer,I,I.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),K!==void 0&&Pe(I)}function U(I){let w=I.texture,K=i.get(I),Z=i.get(w);I.addEventListener("dispose",A);let ie=I.textures,J=I.isWebGLCubeRenderTarget===!0,be=ie.length>1;if(be||(Z.__webglTexture===void 0&&(Z.__webglTexture=n.createTexture()),Z.__version=w.version,o.memory.textures++),J){K.__webglFramebuffer=[];for(let le=0;le<6;le++)if(w.mipmaps&&w.mipmaps.length>0){K.__webglFramebuffer[le]=[];for(let Te=0;Te<w.mipmaps.length;Te++)K.__webglFramebuffer[le][Te]=n.createFramebuffer()}else K.__webglFramebuffer[le]=n.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){K.__webglFramebuffer=[];for(let le=0;le<w.mipmaps.length;le++)K.__webglFramebuffer[le]=n.createFramebuffer()}else K.__webglFramebuffer=n.createFramebuffer();if(be)for(let le=0,Te=ie.length;le<Te;le++){let Me=i.get(ie[le]);Me.__webglTexture===void 0&&(Me.__webglTexture=n.createTexture(),o.memory.textures++)}if(I.samples>0&&Ae(I)===!1){K.__webglMultisampledFramebuffer=n.createFramebuffer(),K.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let le=0;le<ie.length;le++){let Te=ie[le];K.__webglColorRenderbuffer[le]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,K.__webglColorRenderbuffer[le]);let Me=r.convert(Te.format,Te.colorSpace),oe=r.convert(Te.type),Se=v(Te.internalFormat,Me,oe,Te.colorSpace,I.isXRRenderTarget===!0),De=Qe(I);n.renderbufferStorageMultisample(n.RENDERBUFFER,De,Se,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+le,n.RENDERBUFFER,K.__webglColorRenderbuffer[le])}n.bindRenderbuffer(n.RENDERBUFFER,null),I.depthBuffer&&(K.__webglDepthRenderbuffer=n.createRenderbuffer(),pe(K.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(J){t.bindTexture(n.TEXTURE_CUBE_MAP,Z.__webglTexture),he(n.TEXTURE_CUBE_MAP,w);for(let le=0;le<6;le++)if(w.mipmaps&&w.mipmaps.length>0)for(let Te=0;Te<w.mipmaps.length;Te++)de(K.__webglFramebuffer[le][Te],I,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+le,Te);else de(K.__webglFramebuffer[le],I,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+le,0);g(w)&&m(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(be){for(let le=0,Te=ie.length;le<Te;le++){let Me=ie[le],oe=i.get(Me),Se=n.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(Se=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Se,oe.__webglTexture),he(Se,Me),de(K.__webglFramebuffer,I,Me,n.COLOR_ATTACHMENT0+le,Se,0),g(Me)&&m(Se)}t.unbindTexture()}else{let le=n.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(le=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(le,Z.__webglTexture),he(le,w),w.mipmaps&&w.mipmaps.length>0)for(let Te=0;Te<w.mipmaps.length;Te++)de(K.__webglFramebuffer[Te],I,w,n.COLOR_ATTACHMENT0,le,Te);else de(K.__webglFramebuffer,I,w,n.COLOR_ATTACHMENT0,le,0);g(w)&&m(le),t.unbindTexture()}I.depthBuffer&&Pe(I)}function ot(I){let w=I.textures;for(let K=0,Z=w.length;K<Z;K++){let ie=w[K];if(g(ie)){let J=y(I),be=i.get(ie).__webglTexture;t.bindTexture(J,be),m(J),t.unbindTexture()}}}let Fe=[],Ne=[];function ve(I){if(I.samples>0){if(Ae(I)===!1){let w=I.textures,K=I.width,Z=I.height,ie=n.COLOR_BUFFER_BIT,J=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,be=i.get(I),le=w.length>1;if(le)for(let Me=0;Me<w.length;Me++)t.bindFramebuffer(n.FRAMEBUFFER,be.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Me,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,be.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Me,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,be.__webglMultisampledFramebuffer);let Te=I.texture.mipmaps;Te&&Te.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,be.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,be.__webglFramebuffer);for(let Me=0;Me<w.length;Me++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(ie|=n.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(ie|=n.STENCIL_BUFFER_BIT)),le){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,be.__webglColorRenderbuffer[Me]);let oe=i.get(w[Me]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,oe,0)}n.blitFramebuffer(0,0,K,Z,0,0,K,Z,ie,n.NEAREST),l===!0&&(Fe.length=0,Ne.length=0,Fe.push(n.COLOR_ATTACHMENT0+Me),I.depthBuffer&&I.resolveDepthBuffer===!1&&(Fe.push(J),Ne.push(J),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Ne)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Fe))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),le)for(let Me=0;Me<w.length;Me++){t.bindFramebuffer(n.FRAMEBUFFER,be.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Me,n.RENDERBUFFER,be.__webglColorRenderbuffer[Me]);let oe=i.get(w[Me]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,be.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Me,n.TEXTURE_2D,oe,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,be.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&l){let w=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[w])}}}function Qe(I){return Math.min(s.maxSamples,I.samples)}function Ae(I){let w=i.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function He(I){let w=o.render.frame;h.get(I)!==w&&(h.set(I,w),I.update())}function ut(I,w){let K=I.colorSpace,Z=I.format,ie=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||K!==nn&&K!==Gi&&(rt.getTransfer(K)===dt?(Z!==Dn||ie!==$n)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",K)),w}function xe(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=N,this.resetTextureUnits=P,this.setTexture2D=O,this.setTexture2DArray=D,this.setTexture3D=G,this.setTextureCube=k,this.rebindTextures=At,this.setupRenderTarget=U,this.updateRenderTargetMipmap=ot,this.updateMultisampleRenderTarget=ve,this.setupDepthRenderbuffer=Pe,this.setupFrameBufferTexture=de,this.useMultisampledRTT=Ae}function KM(n,e){function t(i,s=Gi){let r,o=rt.getTransfer(s);if(i===$n)return n.UNSIGNED_BYTE;if(i===Cc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Rc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===df)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===pf)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===uf)return n.BYTE;if(i===ff)return n.SHORT;if(i===ho)return n.UNSIGNED_SHORT;if(i===Ec)return n.INT;if(i===ds)return n.UNSIGNED_INT;if(i===kn)return n.FLOAT;if(i===uo)return n.HALF_FLOAT;if(i===mf)return n.ALPHA;if(i===gf)return n.RGB;if(i===Dn)return n.RGBA;if(i===Jr)return n.DEPTH_COMPONENT;if(i===po)return n.DEPTH_STENCIL;if(i===Ic)return n.RED;if(i===Pc)return n.RED_INTEGER;if(i===xf)return n.RG;if(i===Lc)return n.RG_INTEGER;if(i===Dc)return n.RGBA_INTEGER;if(i===Oa||i===Ba||i===ka||i===za)if(o===dt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Oa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ba)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ka)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===za)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Oa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ba)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ka)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===za)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Nc||i===Uc||i===Fc||i===Oc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Nc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Uc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Fc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Oc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Bc||i===kc||i===zc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Bc||i===kc)return o===dt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===zc)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Vc||i===Hc||i===Gc||i===Wc||i===Xc||i===qc||i===Yc||i===Zc||i===Kc||i===Jc||i===$c||i===jc||i===Qc||i===eh)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Vc)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Hc)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Gc)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Wc)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Xc)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===qc)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Yc)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Zc)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Kc)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Jc)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===$c)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===jc)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Qc)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===eh)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===th||i===nh||i===ih)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===th)return o===dt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===nh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ih)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===sh||i===rh||i===oh||i===ah)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===sh)return r.COMPRESSED_RED_RGTC1_EXT;if(i===rh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===oh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ah)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===fo?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var JM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,$M=`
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

}`,Vf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Ta(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Pn({vertexShader:JM,fragmentShader:$M,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new $e(new Ui(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Hf=class extends ci{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,p=null,x=typeof XRWebGLBinding<"u",g=new Vf,m={},y=t.getContextAttributes(),v=null,_=null,b=[],M=[],A=new qe,C=null,S=new Kt;S.viewport=new ht;let T=new Kt;T.viewport=new ht;let R=[S,T],P=new dc,N=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let re=b[Q];return re===void 0&&(re=new eo,b[Q]=re),re.getTargetRaySpace()},this.getControllerGrip=function(Q){let re=b[Q];return re===void 0&&(re=new eo,b[Q]=re),re.getGripSpace()},this.getHand=function(Q){let re=b[Q];return re===void 0&&(re=new eo,b[Q]=re),re.getHandSpace()};function O(Q){let re=M.indexOf(Q.inputSource);if(re===-1)return;let de=b[re];de!==void 0&&(de.update(Q.inputSource,Q.frame,c||o),de.dispatchEvent({type:Q.type,data:Q.inputSource}))}function D(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",D),s.removeEventListener("inputsourceschange",G);for(let Q=0;Q<b.length;Q++){let re=M[Q];re!==null&&(M[Q]=null,b[Q].disconnect(re))}N=null,B=null,g.reset();for(let Q in m)delete m[Q];e.setRenderTarget(v),d=null,f=null,u=null,s=null,_=null,_e.stop(),i.isPresenting=!1,e.setPixelRatio(C),e.setSize(A.width,A.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){r=Q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){a=Q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Q){c=Q},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(Q){if(s=Q,s!==null){if(v=e.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",D),s.addEventListener("inputsourceschange",G),y.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(A),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let de=null,pe=null,Re=null;y.depth&&(Re=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,de=y.stencil?po:Jr,pe=y.stencil?fo:ds);let Pe={colorFormat:t.RGBA8,depthFormat:Re,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Pe),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),_=new hi(f.textureWidth,f.textureHeight,{format:Dn,type:$n,depthTexture:new wa(f.textureWidth,f.textureHeight,pe,void 0,void 0,void 0,void 0,void 0,void 0,de),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let de={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,de),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new hi(d.framebufferWidth,d.framebufferHeight,{format:Dn,type:$n,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),_e.setContext(s),_e.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function G(Q){for(let re=0;re<Q.removed.length;re++){let de=Q.removed[re],pe=M.indexOf(de);pe>=0&&(M[pe]=null,b[pe].disconnect(de))}for(let re=0;re<Q.added.length;re++){let de=Q.added[re],pe=M.indexOf(de);if(pe===-1){for(let Pe=0;Pe<b.length;Pe++)if(Pe>=M.length){M.push(de),pe=Pe;break}else if(M[Pe]===null){M[Pe]=de,pe=Pe;break}if(pe===-1)break}let Re=b[pe];Re&&Re.connect(de)}}let k=new V,Y=new V;function ee(Q,re,de){k.setFromMatrixPosition(re.matrixWorld),Y.setFromMatrixPosition(de.matrixWorld);let pe=k.distanceTo(Y),Re=re.projectionMatrix.elements,Pe=de.projectionMatrix.elements,At=Re[14]/(Re[10]-1),U=Re[14]/(Re[10]+1),ot=(Re[9]+1)/Re[5],Fe=(Re[9]-1)/Re[5],Ne=(Re[8]-1)/Re[0],ve=(Pe[8]+1)/Pe[0],Qe=At*Ne,Ae=At*ve,He=pe/(-Ne+ve),ut=He*-Ne;if(re.matrixWorld.decompose(Q.position,Q.quaternion,Q.scale),Q.translateX(ut),Q.translateZ(He),Q.matrixWorld.compose(Q.position,Q.quaternion,Q.scale),Q.matrixWorldInverse.copy(Q.matrixWorld).invert(),Re[10]===-1)Q.projectionMatrix.copy(re.projectionMatrix),Q.projectionMatrixInverse.copy(re.projectionMatrixInverse);else{let xe=At+He,I=U+He,w=Qe-ut,K=Ae+(pe-ut),Z=ot*U/I*xe,ie=Fe*U/I*xe;Q.projectionMatrix.makePerspective(w,K,Z,ie,xe,I),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert()}}function se(Q,re){re===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(re.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(s===null)return;let re=Q.near,de=Q.far;g.texture!==null&&(g.depthNear>0&&(re=g.depthNear),g.depthFar>0&&(de=g.depthFar)),P.near=T.near=S.near=re,P.far=T.far=S.far=de,(N!==P.near||B!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),N=P.near,B=P.far),P.layers.mask=Q.layers.mask|6,S.layers.mask=P.layers.mask&3,T.layers.mask=P.layers.mask&5;let pe=Q.parent,Re=P.cameras;se(P,pe);for(let Pe=0;Pe<Re.length;Pe++)se(Re[Pe],pe);Re.length===2?ee(P,S,T):P.projectionMatrix.copy(S.projectionMatrix),he(Q,P,pe)};function he(Q,re,de){de===null?Q.matrix.copy(re.matrixWorld):(Q.matrix.copy(de.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(re.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(re.projectionMatrix),Q.projectionMatrixInverse.copy(re.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=Ys*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(Q){l=Q,f!==null&&(f.fixedFoveation=Q),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Q)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(P)},this.getCameraTexture=function(Q){return m[Q]};let ge=null;function Ie(Q,re){if(h=re.getViewerPose(c||o),p=re,h!==null){let de=h.views;d!==null&&(e.setRenderTargetFramebuffer(_,d.framebuffer),e.setRenderTarget(_));let pe=!1;de.length!==P.cameras.length&&(P.cameras.length=0,pe=!0);for(let U=0;U<de.length;U++){let ot=de[U],Fe=null;if(d!==null)Fe=d.getViewport(ot);else{let ve=u.getViewSubImage(f,ot);Fe=ve.viewport,U===0&&(e.setRenderTargetTextures(_,ve.colorTexture,ve.depthStencilTexture),e.setRenderTarget(_))}let Ne=R[U];Ne===void 0&&(Ne=new Kt,Ne.layers.enable(U),Ne.viewport=new ht,R[U]=Ne),Ne.matrix.fromArray(ot.transform.matrix),Ne.matrix.decompose(Ne.position,Ne.quaternion,Ne.scale),Ne.projectionMatrix.fromArray(ot.projectionMatrix),Ne.projectionMatrixInverse.copy(Ne.projectionMatrix).invert(),Ne.viewport.set(Fe.x,Fe.y,Fe.width,Fe.height),U===0&&(P.matrix.copy(Ne.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),pe===!0&&P.cameras.push(Ne)}let Re=s.enabledFeatures;if(Re&&Re.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=i.getBinding();let U=u.getDepthInformation(de[0]);U&&U.isValid&&U.texture&&g.init(U,s.renderState)}if(Re&&Re.includes("camera-access")&&x){e.state.unbindTexture(),u=i.getBinding();for(let U=0;U<de.length;U++){let ot=de[U].camera;if(ot){let Fe=m[ot];Fe||(Fe=new Ta,m[ot]=Fe);let Ne=u.getCameraImage(ot);Fe.sourceTexture=Ne}}}}for(let de=0;de<b.length;de++){let pe=M[de],Re=b[de];pe!==null&&Re!==void 0&&Re.update(pe,re,c||o)}ge&&ge(Q,re),re.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:re}),p=null}let _e=new Xg;_e.setAnimationLoop(Ie),this.setAnimationLoop=function(Q){ge=Q},this.dispose=function(){}}},or=new Bn,jM=new Je;function QM(n,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,Tf(n)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,y,v,_){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(g,m):m.isMeshToonMaterial?(r(g,m),u(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m)):m.isMeshStandardMaterial?(r(g,m),f(g,m),m.isMeshPhysicalMaterial&&d(g,m,_)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),x(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?l(g,m,y,v):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===rn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===rn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let y=e.get(m),v=y.envMap,_=y.envMapRotation;v&&(g.envMap.value=v,or.copy(_),or.x*=-1,or.y*=-1,or.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(or.y*=-1,or.z*=-1),g.envMapRotation.value.setFromMatrix4(jM.makeRotationFromEuler(or)),g.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,y,v){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*y,g.scale.value=v*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function f(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function d(g,m,y){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===rn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){let y=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function eS(n,e,t,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,v){let _=v.program;i.uniformBlockBinding(y,_)}function c(y,v){let _=s[y.id];_===void 0&&(p(y),_=h(y),s[y.id]=_,y.addEventListener("dispose",g));let b=v.program;i.updateUBOMapping(y,b);let M=e.render.frame;r[y.id]!==M&&(f(y),r[y.id]=M)}function h(y){let v=u();y.__bindingPointIndex=v;let _=n.createBuffer(),b=y.__size,M=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,_),n.bufferData(n.UNIFORM_BUFFER,b,M),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,v,_),_}function u(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(y){let v=s[y.id],_=y.uniforms,b=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,v);for(let M=0,A=_.length;M<A;M++){let C=Array.isArray(_[M])?_[M]:[_[M]];for(let S=0,T=C.length;S<T;S++){let R=C[S];if(d(R,M,S,b)===!0){let P=R.__offset,N=Array.isArray(R.value)?R.value:[R.value],B=0;for(let O=0;O<N.length;O++){let D=N[O],G=x(D);typeof D=="number"||typeof D=="boolean"?(R.__data[0]=D,n.bufferSubData(n.UNIFORM_BUFFER,P+B,R.__data)):D.isMatrix3?(R.__data[0]=D.elements[0],R.__data[1]=D.elements[1],R.__data[2]=D.elements[2],R.__data[3]=0,R.__data[4]=D.elements[3],R.__data[5]=D.elements[4],R.__data[6]=D.elements[5],R.__data[7]=0,R.__data[8]=D.elements[6],R.__data[9]=D.elements[7],R.__data[10]=D.elements[8],R.__data[11]=0):(D.toArray(R.__data,B),B+=G.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,P,R.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(y,v,_,b){let M=y.value,A=v+"_"+_;if(b[A]===void 0)return typeof M=="number"||typeof M=="boolean"?b[A]=M:b[A]=M.clone(),!0;{let C=b[A];if(typeof M=="number"||typeof M=="boolean"){if(C!==M)return b[A]=M,!0}else if(C.equals(M)===!1)return C.copy(M),!0}return!1}function p(y){let v=y.uniforms,_=0,b=16;for(let A=0,C=v.length;A<C;A++){let S=Array.isArray(v[A])?v[A]:[v[A]];for(let T=0,R=S.length;T<R;T++){let P=S[T],N=Array.isArray(P.value)?P.value:[P.value];for(let B=0,O=N.length;B<O;B++){let D=N[B],G=x(D),k=_%b,Y=k%G.boundary,ee=k+Y;_+=Y,ee!==0&&b-ee<G.storage&&(_+=b-ee),P.__data=new Float32Array(G.storage/Float32Array.BYTES_PER_ELEMENT),P.__offset=_,_+=G.storage}}}let M=_%b;return M>0&&(_+=b-M),y.__size=_,y.__cache={},this}function x(y){let v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=48,v.storage=48):y.isMatrix4?(v.boundary=64,v.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),v}function g(y){let v=y.target;v.removeEventListener("dispose",g);let _=o.indexOf(v.__bindingPointIndex);o.splice(_,1),n.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function m(){for(let y in s)n.deleteBuffer(s[y]);o=[],s={},r={}}return{bind:l,update:c,dispose:m}}var dh=class{constructor(e={}){let{canvas:t=gg(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;let p=new Uint32Array(4),x=new Int32Array(4),g=null,m=null,y=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Hi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,b=!1;this._outputColorSpace=Rt;let M=0,A=0,C=null,S=-1,T=null,R=new ht,P=new ht,N=null,B=new Oe(0),O=0,D=t.width,G=t.height,k=1,Y=null,ee=null,se=new ht(0,0,D,G),he=new ht(0,0,D,G),ge=!1,Ie=new so,_e=!1,Q=!1,re=new Je,de=new V,pe=new ht,Re={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Pe=!1;function At(){return C===null?k:1}let U=i;function ot(E,W){return t.getContext(E,W)}try{let E={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",ye,!1),t.addEventListener("webglcontextrestored",H,!1),t.addEventListener("webglcontextcreationerror",X,!1),U===null){let W="webgl2";if(U=ot(W,E),U===null)throw ot(W)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let Fe,Ne,ve,Qe,Ae,He,ut,xe,I,w,K,Z,ie,J,be,le,Te,Me,oe,Se,De,Ce,ue,ae;function F(){Fe=new yb(U),Fe.init(),Ce=new KM(U,Fe),Ne=new ub(U,Fe,e,Ce),ve=new YM(U,Fe),Ne.reversedDepthBuffer&&f&&ve.buffers.depth.setReversed(!0),Qe=new bb(U),Ae=new NM,He=new ZM(U,Fe,ve,Ae,Ne,Ce,Qe),ut=new db(_),xe=new xb(_),I=new E_(U),ue=new cb(U,I),w=new _b(U,I,Qe,ue),K=new Sb(U,w,I,Qe),oe=new Mb(U,Ne,He),le=new fb(Ae),Z=new DM(_,ut,xe,Fe,Ne,ue,le),ie=new QM(_,Ae),J=new FM,be=new HM(Fe),Me=new lb(_,ut,xe,ve,K,d,l),Te=new XM(_,K,Ne),ae=new eS(U,Qe,Ne,ve),Se=new hb(U,Fe,Qe),De=new vb(U,Fe,Qe),Qe.programs=Z.programs,_.capabilities=Ne,_.extensions=Fe,_.properties=Ae,_.renderLists=J,_.shadowMap=Te,_.state=ve,_.info=Qe}F();let ce=new Hf(_,U);this.xr=ce,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let E=Fe.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=Fe.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(E){E!==void 0&&(k=E,this.setSize(D,G,!1))},this.getSize=function(E){return E.set(D,G)},this.setSize=function(E,W,$=!0){if(ce.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}D=E,G=W,t.width=Math.floor(E*k),t.height=Math.floor(W*k),$===!0&&(t.style.width=E+"px",t.style.height=W+"px"),this.setViewport(0,0,E,W)},this.getDrawingBufferSize=function(E){return E.set(D*k,G*k).floor()},this.setDrawingBufferSize=function(E,W,$){D=E,G=W,k=$,t.width=Math.floor(E*$),t.height=Math.floor(W*$),this.setViewport(0,0,E,W)},this.getCurrentViewport=function(E){return E.copy(R)},this.getViewport=function(E){return E.copy(se)},this.setViewport=function(E,W,$,j){E.isVector4?se.set(E.x,E.y,E.z,E.w):se.set(E,W,$,j),ve.viewport(R.copy(se).multiplyScalar(k).round())},this.getScissor=function(E){return E.copy(he)},this.setScissor=function(E,W,$,j){E.isVector4?he.set(E.x,E.y,E.z,E.w):he.set(E,W,$,j),ve.scissor(P.copy(he).multiplyScalar(k).round())},this.getScissorTest=function(){return ge},this.setScissorTest=function(E){ve.setScissorTest(ge=E)},this.setOpaqueSort=function(E){Y=E},this.setTransparentSort=function(E){ee=E},this.getClearColor=function(E){return E.copy(Me.getClearColor())},this.setClearColor=function(){Me.setClearColor(...arguments)},this.getClearAlpha=function(){return Me.getClearAlpha()},this.setClearAlpha=function(){Me.setClearAlpha(...arguments)},this.clear=function(E=!0,W=!0,$=!0){let j=0;if(E){let q=!1;if(C!==null){let me=C.texture.format;q=me===Dc||me===Lc||me===Pc}if(q){let me=C.texture.type,Ee=me===$n||me===ds||me===ho||me===fo||me===Cc||me===Rc,Ue=Me.getClearColor(),Le=Me.getClearAlpha(),Ve=Ue.r,We=Ue.g,ke=Ue.b;Ee?(p[0]=Ve,p[1]=We,p[2]=ke,p[3]=Le,U.clearBufferuiv(U.COLOR,0,p)):(x[0]=Ve,x[1]=We,x[2]=ke,x[3]=Le,U.clearBufferiv(U.COLOR,0,x))}else j|=U.COLOR_BUFFER_BIT}W&&(j|=U.DEPTH_BUFFER_BIT),$&&(j|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ye,!1),t.removeEventListener("webglcontextrestored",H,!1),t.removeEventListener("webglcontextcreationerror",X,!1),Me.dispose(),J.dispose(),be.dispose(),Ae.dispose(),ut.dispose(),xe.dispose(),K.dispose(),ue.dispose(),ae.dispose(),Z.dispose(),ce.dispose(),ce.removeEventListener("sessionstart",Qt),ce.removeEventListener("sessionend",Rr),ri.stop()};function ye(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function H(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;let E=Qe.autoReset,W=Te.enabled,$=Te.autoUpdate,j=Te.needsUpdate,q=Te.type;F(),Qe.autoReset=E,Te.enabled=W,Te.autoUpdate=$,Te.needsUpdate=j,Te.type=q}function X(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function te(E){let W=E.target;W.removeEventListener("dispose",te),fe(W)}function fe(E){Ge(E),Ae.remove(E)}function Ge(E){let W=Ae.get(E).programs;W!==void 0&&(W.forEach(function($){Z.releaseProgram($)}),E.isShaderMaterial&&Z.releaseShaderCache(E))}this.renderBufferDirect=function(E,W,$,j,q,me){W===null&&(W=Re);let Ee=q.isMesh&&q.matrixWorld.determinant()<0,Ue=yu(E,W,$,j,q);ve.setMaterial(j,Ee);let Le=$.index,Ve=1;if(j.wireframe===!0){if(Le=w.getWireframeAttribute($),Le===void 0)return;Ve=2}let We=$.drawRange,ke=$.attributes.position,st=We.start*Ve,pt=(We.start+We.count)*Ve;me!==null&&(st=Math.max(st,me.start*Ve),pt=Math.min(pt,(me.start+me.count)*Ve)),Le!==null?(st=Math.max(st,0),pt=Math.min(pt,Le.count)):ke!=null&&(st=Math.max(st,0),pt=Math.min(pt,ke.count));let Pt=pt-st;if(Pt<0||Pt===1/0)return;ue.setup(q,j,Ue,$,Le);let Mt,yt=Se;if(Le!==null&&(Mt=I.get(Le),yt=De,yt.setIndex(Mt)),q.isMesh)j.wireframe===!0?(ve.setLineWidth(j.wireframeLinewidth*At()),yt.setMode(U.LINES)):yt.setMode(U.TRIANGLES);else if(q.isLine){let ze=j.linewidth;ze===void 0&&(ze=1),ve.setLineWidth(ze*At()),q.isLineSegments?yt.setMode(U.LINES):q.isLineLoop?yt.setMode(U.LINE_LOOP):yt.setMode(U.LINE_STRIP)}else q.isPoints?yt.setMode(U.POINTS):q.isSprite&&yt.setMode(U.TRIANGLES);if(q.isBatchedMesh)if(q._multiDrawInstances!==null)jr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),yt.renderMultiDrawInstances(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount,q._multiDrawInstances);else if(Fe.get("WEBGL_multi_draw"))yt.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let ze=q._multiDrawStarts,Et=q._multiDrawCounts,ct=q._multiDrawCount,Tn=Le?I.get(Le).bytesPerElement:1,Ir=Ae.get(j).currentProgram.getUniforms();for(let An=0;An<ct;An++)Ir.setValue(U,"_gl_DrawID",An),yt.render(ze[An]/Tn,Et[An])}else if(q.isInstancedMesh)yt.renderInstances(st,Pt,q.count);else if($.isInstancedBufferGeometry){let ze=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Et=Math.min($.instanceCount,ze);yt.renderInstances(st,Pt,Et)}else yt.render(st,Pt)};function et(E,W,$){E.transparent===!0&&E.side===Sn&&E.forceSinglePass===!1?(E.side=rn,E.needsUpdate=!0,Be(E,W,$),E.side=Kn,E.needsUpdate=!0,Be(E,W,$),E.side=Sn):Be(E,W,$)}this.compile=function(E,W,$=null){$===null&&($=E),m=be.get($),m.init(W),v.push(m),$.traverseVisible(function(q){q.isLight&&q.layers.test(W.layers)&&(m.pushLight(q),q.castShadow&&m.pushShadow(q))}),E!==$&&E.traverseVisible(function(q){q.isLight&&q.layers.test(W.layers)&&(m.pushLight(q),q.castShadow&&m.pushShadow(q))}),m.setupLights();let j=new Set;return E.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let me=q.material;if(me)if(Array.isArray(me))for(let Ee=0;Ee<me.length;Ee++){let Ue=me[Ee];et(Ue,$,q),j.add(Ue)}else et(me,$,q),j.add(me)}),m=v.pop(),j},this.compileAsync=function(E,W,$=null){let j=this.compile(E,W,$);return new Promise(q=>{function me(){if(j.forEach(function(Ee){Ae.get(Ee).currentProgram.isReady()&&j.delete(Ee)}),j.size===0){q(E);return}setTimeout(me,10)}Fe.get("KHR_parallel_shader_compile")!==null?me():setTimeout(me,10)})};let Ke=null;function yn(E){Ke&&Ke(E)}function Qt(){ri.stop()}function Rr(){ri.start()}let ri=new Xg;ri.setAnimationLoop(yn),typeof self<"u"&&ri.setContext(self),this.setAnimationLoop=function(E){Ke=E,ce.setAnimationLoop(E),E===null?ri.stop():ri.start()},ce.addEventListener("sessionstart",Qt),ce.addEventListener("sessionend",Rr),this.render=function(E,W){if(W!==void 0&&W.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),ce.enabled===!0&&ce.isPresenting===!0&&(ce.cameraAutoUpdate===!0&&ce.updateCamera(W),W=ce.getCamera()),E.isScene===!0&&E.onBeforeRender(_,E,W,C),m=be.get(E,v.length),m.init(W),v.push(m),re.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),Ie.setFromProjectionMatrix(re,Yn,W.reversedDepth),Q=this.localClippingEnabled,_e=le.init(this.clippingPlanes,Q),g=J.get(E,y.length),g.init(),y.push(g),ce.enabled===!0&&ce.isPresenting===!0){let me=_.xr.getDepthSensingMesh();me!==null&&Ls(me,W,-1/0,_.sortObjects)}Ls(E,W,0,_.sortObjects),g.finish(),_.sortObjects===!0&&g.sort(Y,ee),Pe=ce.enabled===!1||ce.isPresenting===!1||ce.hasDepthSensing()===!1,Pe&&Me.addToRenderList(g,E),this.info.render.frame++,_e===!0&&le.beginShadows();let $=m.state.shadowsArray;Te.render($,E,W),_e===!0&&le.endShadows(),this.info.autoReset===!0&&this.info.reset();let j=g.opaque,q=g.transmissive;if(m.setupLights(),W.isArrayCamera){let me=W.cameras;if(q.length>0)for(let Ee=0,Ue=me.length;Ee<Ue;Ee++){let Le=me[Ee];Jo(j,q,E,Le)}Pe&&Me.render(E);for(let Ee=0,Ue=me.length;Ee<Ue;Ee++){let Le=me[Ee];Ko(g,E,Le,Le.viewport)}}else q.length>0&&Jo(j,q,E,W),Pe&&Me.render(E),Ko(g,E,W);C!==null&&A===0&&(He.updateMultisampleRenderTarget(C),He.updateRenderTargetMipmap(C)),E.isScene===!0&&E.onAfterRender(_,E,W),ue.resetDefaultState(),S=-1,T=null,v.pop(),v.length>0?(m=v[v.length-1],_e===!0&&le.setGlobalState(_.clippingPlanes,m.state.camera)):m=null,y.pop(),y.length>0?g=y[y.length-1]:g=null};function Ls(E,W,$,j){if(E.visible===!1)return;if(E.layers.test(W.layers)){if(E.isGroup)$=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(W);else if(E.isLight)m.pushLight(E),E.castShadow&&m.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||Ie.intersectsSprite(E)){j&&pe.setFromMatrixPosition(E.matrixWorld).applyMatrix4(re);let Ee=K.update(E),Ue=E.material;Ue.visible&&g.push(E,Ee,Ue,$,pe.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||Ie.intersectsObject(E))){let Ee=K.update(E),Ue=E.material;if(j&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),pe.copy(E.boundingSphere.center)):(Ee.boundingSphere===null&&Ee.computeBoundingSphere(),pe.copy(Ee.boundingSphere.center)),pe.applyMatrix4(E.matrixWorld).applyMatrix4(re)),Array.isArray(Ue)){let Le=Ee.groups;for(let Ve=0,We=Le.length;Ve<We;Ve++){let ke=Le[Ve],st=Ue[ke.materialIndex];st&&st.visible&&g.push(E,Ee,st,$,pe.z,ke)}}else Ue.visible&&g.push(E,Ee,Ue,$,pe.z,null)}}let me=E.children;for(let Ee=0,Ue=me.length;Ee<Ue;Ee++)Ls(me[Ee],W,$,j)}function Ko(E,W,$,j){let q=E.opaque,me=E.transmissive,Ee=E.transparent;m.setupLightsView($),_e===!0&&le.setGlobalState(_.clippingPlanes,$),j&&ve.viewport(R.copy(j)),q.length>0&&es(q,W,$),me.length>0&&es(me,W,$),Ee.length>0&&es(Ee,W,$),ve.buffers.depth.setTest(!0),ve.buffers.depth.setMask(!0),ve.buffers.color.setMask(!0),ve.setPolygonOffset(!1)}function Jo(E,W,$,j){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[j.id]===void 0&&(m.state.transmissionRenderTarget[j.id]=new hi(1,1,{generateMipmaps:!0,type:Fe.has("EXT_color_buffer_half_float")||Fe.has("EXT_color_buffer_float")?uo:$n,minFilter:Jn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:rt.workingColorSpace}));let me=m.state.transmissionRenderTarget[j.id],Ee=j.viewport||R;me.setSize(Ee.z*_.transmissionResolutionScale,Ee.w*_.transmissionResolutionScale);let Ue=_.getRenderTarget(),Le=_.getActiveCubeFace(),Ve=_.getActiveMipmapLevel();_.setRenderTarget(me),_.getClearColor(B),O=_.getClearAlpha(),O<1&&_.setClearColor(16777215,.5),_.clear(),Pe&&Me.render($);let We=_.toneMapping;_.toneMapping=Hi;let ke=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),m.setupLightsView(j),_e===!0&&le.setGlobalState(_.clippingPlanes,j),es(E,$,j),He.updateMultisampleRenderTarget(me),He.updateRenderTargetMipmap(me),Fe.has("WEBGL_multisampled_render_to_texture")===!1){let st=!1;for(let pt=0,Pt=W.length;pt<Pt;pt++){let Mt=W[pt],yt=Mt.object,ze=Mt.geometry,Et=Mt.material,ct=Mt.group;if(Et.side===Sn&&yt.layers.test(j.layers)){let Tn=Et.side;Et.side=rn,Et.needsUpdate=!0,$o(yt,$,j,ze,Et,ct),Et.side=Tn,Et.needsUpdate=!0,st=!0}}st===!0&&(He.updateMultisampleRenderTarget(me),He.updateRenderTargetMipmap(me))}_.setRenderTarget(Ue,Le,Ve),_.setClearColor(B,O),ke!==void 0&&(j.viewport=ke),_.toneMapping=We}function es(E,W,$){let j=W.isScene===!0?W.overrideMaterial:null;for(let q=0,me=E.length;q<me;q++){let Ee=E[q],Ue=Ee.object,Le=Ee.geometry,Ve=Ee.group,We=Ee.material;We.allowOverride===!0&&j!==null&&(We=j),Ue.layers.test($.layers)&&$o(Ue,W,$,Le,We,Ve)}}function $o(E,W,$,j,q,me){E.onBeforeRender(_,W,$,j,q,me),E.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),q.onBeforeRender(_,W,$,j,E,me),q.transparent===!0&&q.side===Sn&&q.forceSinglePass===!1?(q.side=rn,q.needsUpdate=!0,_.renderBufferDirect($,W,j,q,E,me),q.side=Kn,q.needsUpdate=!0,_.renderBufferDirect($,W,j,q,E,me),q.side=Sn):_.renderBufferDirect($,W,j,q,E,me),E.onAfterRender(_,W,$,j,q,me)}function Be(E,W,$){W.isScene!==!0&&(W=Re);let j=Ae.get(E),q=m.state.lights,me=m.state.shadowsArray,Ee=q.state.version,Ue=Z.getParameters(E,q.state,me,W,$),Le=Z.getProgramCacheKey(Ue),Ve=j.programs;j.environment=E.isMeshStandardMaterial?W.environment:null,j.fog=W.fog,j.envMap=(E.isMeshStandardMaterial?xe:ut).get(E.envMap||j.environment),j.envMapRotation=j.environment!==null&&E.envMap===null?W.environmentRotation:E.envMapRotation,Ve===void 0&&(E.addEventListener("dispose",te),Ve=new Map,j.programs=Ve);let We=Ve.get(Le);if(We!==void 0){if(j.currentProgram===We&&j.lightsStateVersion===Ee)return an(E,Ue),We}else Ue.uniforms=Z.getUniforms(E),E.onBeforeCompile(Ue,_),We=Z.acquireProgram(Ue,Le),Ve.set(Le,We),j.uniforms=Ue.uniforms;let ke=j.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(ke.clippingPlanes=le.uniform),an(E,Ue),j.needsLights=gy(E),j.lightsStateVersion=Ee,j.needsLights&&(ke.ambientLightColor.value=q.state.ambient,ke.lightProbe.value=q.state.probe,ke.directionalLights.value=q.state.directional,ke.directionalLightShadows.value=q.state.directionalShadow,ke.spotLights.value=q.state.spot,ke.spotLightShadows.value=q.state.spotShadow,ke.rectAreaLights.value=q.state.rectArea,ke.ltc_1.value=q.state.rectAreaLTC1,ke.ltc_2.value=q.state.rectAreaLTC2,ke.pointLights.value=q.state.point,ke.pointLightShadows.value=q.state.pointShadow,ke.hemisphereLights.value=q.state.hemi,ke.directionalShadowMap.value=q.state.directionalShadowMap,ke.directionalShadowMatrix.value=q.state.directionalShadowMatrix,ke.spotShadowMap.value=q.state.spotShadowMap,ke.spotLightMatrix.value=q.state.spotLightMatrix,ke.spotLightMap.value=q.state.spotLightMap,ke.pointShadowMap.value=q.state.pointShadowMap,ke.pointShadowMatrix.value=q.state.pointShadowMatrix),j.currentProgram=We,j.uniformsList=null,We}function bt(E){if(E.uniformsList===null){let W=E.currentProgram.getUniforms();E.uniformsList=yo.seqWithValue(W.seq,E.uniforms)}return E.uniformsList}function an(E,W){let $=Ae.get(E);$.outputColorSpace=W.outputColorSpace,$.batching=W.batching,$.batchingColor=W.batchingColor,$.instancing=W.instancing,$.instancingColor=W.instancingColor,$.instancingMorph=W.instancingMorph,$.skinning=W.skinning,$.morphTargets=W.morphTargets,$.morphNormals=W.morphNormals,$.morphColors=W.morphColors,$.morphTargetsCount=W.morphTargetsCount,$.numClippingPlanes=W.numClippingPlanes,$.numIntersection=W.numClipIntersection,$.vertexAlphas=W.vertexAlphas,$.vertexTangents=W.vertexTangents,$.toneMapping=W.toneMapping}function yu(E,W,$,j,q){W.isScene!==!0&&(W=Re),He.resetTextureUnits();let me=W.fog,Ee=j.isMeshStandardMaterial?W.environment:null,Ue=C===null?_.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:nn,Le=(j.isMeshStandardMaterial?xe:ut).get(j.envMap||Ee),Ve=j.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,We=!!$.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),ke=!!$.morphAttributes.position,st=!!$.morphAttributes.normal,pt=!!$.morphAttributes.color,Pt=Hi;j.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Pt=_.toneMapping);let Mt=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,yt=Mt!==void 0?Mt.length:0,ze=Ae.get(j),Et=m.state.lights;if(_e===!0&&(Q===!0||E!==T)){let mn=E===T&&j.id===S;le.setState(j,E,mn)}let ct=!1;j.version===ze.__version?(ze.needsLights&&ze.lightsStateVersion!==Et.state.version||ze.outputColorSpace!==Ue||q.isBatchedMesh&&ze.batching===!1||!q.isBatchedMesh&&ze.batching===!0||q.isBatchedMesh&&ze.batchingColor===!0&&q.colorTexture===null||q.isBatchedMesh&&ze.batchingColor===!1&&q.colorTexture!==null||q.isInstancedMesh&&ze.instancing===!1||!q.isInstancedMesh&&ze.instancing===!0||q.isSkinnedMesh&&ze.skinning===!1||!q.isSkinnedMesh&&ze.skinning===!0||q.isInstancedMesh&&ze.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&ze.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&ze.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&ze.instancingMorph===!1&&q.morphTexture!==null||ze.envMap!==Le||j.fog===!0&&ze.fog!==me||ze.numClippingPlanes!==void 0&&(ze.numClippingPlanes!==le.numPlanes||ze.numIntersection!==le.numIntersection)||ze.vertexAlphas!==Ve||ze.vertexTangents!==We||ze.morphTargets!==ke||ze.morphNormals!==st||ze.morphColors!==pt||ze.toneMapping!==Pt||ze.morphTargetsCount!==yt)&&(ct=!0):(ct=!0,ze.__version=j.version);let Tn=ze.currentProgram;ct===!0&&(Tn=Be(j,W,q));let Ir=!1,An=!1,jo=!1,Ct=Tn.getUniforms(),Un=ze.uniforms;if(ve.useProgram(Tn.program)&&(Ir=!0,An=!0,jo=!0),j.id!==S&&(S=j.id,An=!0),Ir||T!==E){ve.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),Ct.setValue(U,"projectionMatrix",E.projectionMatrix),Ct.setValue(U,"viewMatrix",E.matrixWorldInverse);let _n=Ct.map.cameraPosition;_n!==void 0&&_n.setValue(U,de.setFromMatrixPosition(E.matrixWorld)),Ne.logarithmicDepthBuffer&&Ct.setValue(U,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&Ct.setValue(U,"isOrthographic",E.isOrthographicCamera===!0),T!==E&&(T=E,An=!0,jo=!0)}if(q.isSkinnedMesh){Ct.setOptional(U,q,"bindMatrix"),Ct.setOptional(U,q,"bindMatrixInverse");let mn=q.skeleton;mn&&(mn.boneTexture===null&&mn.computeBoneTexture(),Ct.setValue(U,"boneTexture",mn.boneTexture,He))}q.isBatchedMesh&&(Ct.setOptional(U,q,"batchingTexture"),Ct.setValue(U,"batchingTexture",q._matricesTexture,He),Ct.setOptional(U,q,"batchingIdTexture"),Ct.setValue(U,"batchingIdTexture",q._indirectTexture,He),Ct.setOptional(U,q,"batchingColorTexture"),q._colorsTexture!==null&&Ct.setValue(U,"batchingColorTexture",q._colorsTexture,He));let Fn=$.morphAttributes;if((Fn.position!==void 0||Fn.normal!==void 0||Fn.color!==void 0)&&oe.update(q,$,Tn),(An||ze.receiveShadow!==q.receiveShadow)&&(ze.receiveShadow=q.receiveShadow,Ct.setValue(U,"receiveShadow",q.receiveShadow)),j.isMeshGouraudMaterial&&j.envMap!==null&&(Un.envMap.value=Le,Un.flipEnvMap.value=Le.isCubeTexture&&Le.isRenderTargetTexture===!1?-1:1),j.isMeshStandardMaterial&&j.envMap===null&&W.environment!==null&&(Un.envMapIntensity.value=W.environmentIntensity),An&&(Ct.setValue(U,"toneMappingExposure",_.toneMappingExposure),ze.needsLights&&my(Un,jo),me&&j.fog===!0&&ie.refreshFogUniforms(Un,me),ie.refreshMaterialUniforms(Un,j,k,G,m.state.transmissionRenderTarget[E.id]),yo.upload(U,bt(ze),Un,He)),j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(yo.upload(U,bt(ze),Un,He),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&Ct.setValue(U,"center",q.center),Ct.setValue(U,"modelViewMatrix",q.modelViewMatrix),Ct.setValue(U,"normalMatrix",q.normalMatrix),Ct.setValue(U,"modelMatrix",q.matrixWorld),j.isShaderMaterial||j.isRawShaderMaterial){let mn=j.uniformsGroups;for(let _n=0,_u=mn.length;_n<_u;_n++){let Ds=mn[_n];ae.update(Ds,Tn),ae.bind(Ds,Tn)}}return Tn}function my(E,W){E.ambientLightColor.needsUpdate=W,E.lightProbe.needsUpdate=W,E.directionalLights.needsUpdate=W,E.directionalLightShadows.needsUpdate=W,E.pointLights.needsUpdate=W,E.pointLightShadows.needsUpdate=W,E.spotLights.needsUpdate=W,E.spotLightShadows.needsUpdate=W,E.rectAreaLights.needsUpdate=W,E.hemisphereLights.needsUpdate=W}function gy(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return M},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(E,W,$){let j=Ae.get(E);j.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,j.__autoAllocateDepthBuffer===!1&&(j.__useRenderToTexture=!1),Ae.get(E.texture).__webglTexture=W,Ae.get(E.depthTexture).__webglTexture=j.__autoAllocateDepthBuffer?void 0:$,j.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,W){let $=Ae.get(E);$.__webglFramebuffer=W,$.__useDefaultFramebuffer=W===void 0};let xy=U.createFramebuffer();this.setRenderTarget=function(E,W=0,$=0){C=E,M=W,A=$;let j=!0,q=null,me=!1,Ee=!1;if(E){let Le=Ae.get(E);if(Le.__useDefaultFramebuffer!==void 0)ve.bindFramebuffer(U.FRAMEBUFFER,null),j=!1;else if(Le.__webglFramebuffer===void 0)He.setupRenderTarget(E);else if(Le.__hasExternalTextures)He.rebindTextures(E,Ae.get(E.texture).__webglTexture,Ae.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let ke=E.depthTexture;if(Le.__boundDepthTexture!==ke){if(ke!==null&&Ae.has(ke)&&(E.width!==ke.image.width||E.height!==ke.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");He.setupDepthRenderbuffer(E)}}let Ve=E.texture;(Ve.isData3DTexture||Ve.isDataArrayTexture||Ve.isCompressedArrayTexture)&&(Ee=!0);let We=Ae.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(We[W])?q=We[W][$]:q=We[W],me=!0):E.samples>0&&He.useMultisampledRTT(E)===!1?q=Ae.get(E).__webglMultisampledFramebuffer:Array.isArray(We)?q=We[$]:q=We,R.copy(E.viewport),P.copy(E.scissor),N=E.scissorTest}else R.copy(se).multiplyScalar(k).floor(),P.copy(he).multiplyScalar(k).floor(),N=ge;if($!==0&&(q=xy),ve.bindFramebuffer(U.FRAMEBUFFER,q)&&j&&ve.drawBuffers(E,q),ve.viewport(R),ve.scissor(P),ve.setScissorTest(N),me){let Le=Ae.get(E.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+W,Le.__webglTexture,$)}else if(Ee){let Le=W;for(let Ve=0;Ve<E.textures.length;Ve++){let We=Ae.get(E.textures[Ve]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Ve,We.__webglTexture,$,Le)}}else if(E!==null&&$!==0){let Le=Ae.get(E.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Le.__webglTexture,$)}S=-1},this.readRenderTargetPixels=function(E,W,$,j,q,me,Ee,Ue=0){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Le=Ae.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ee!==void 0&&(Le=Le[Ee]),Le){ve.bindFramebuffer(U.FRAMEBUFFER,Le);try{let Ve=E.textures[Ue],We=Ve.format,ke=Ve.type;if(!Ne.textureFormatReadable(We)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ne.textureTypeReadable(ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=E.width-j&&$>=0&&$<=E.height-q&&(E.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Ue),U.readPixels(W,$,j,q,Ce.convert(We),Ce.convert(ke),me))}finally{let Ve=C!==null?Ae.get(C).__webglFramebuffer:null;ve.bindFramebuffer(U.FRAMEBUFFER,Ve)}}},this.readRenderTargetPixelsAsync=async function(E,W,$,j,q,me,Ee,Ue=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Le=Ae.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ee!==void 0&&(Le=Le[Ee]),Le)if(W>=0&&W<=E.width-j&&$>=0&&$<=E.height-q){ve.bindFramebuffer(U.FRAMEBUFFER,Le);let Ve=E.textures[Ue],We=Ve.format,ke=Ve.type;if(!Ne.textureFormatReadable(We))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ne.textureTypeReadable(ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let st=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,st),U.bufferData(U.PIXEL_PACK_BUFFER,me.byteLength,U.STREAM_READ),E.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Ue),U.readPixels(W,$,j,q,Ce.convert(We),Ce.convert(ke),0);let pt=C!==null?Ae.get(C).__webglFramebuffer:null;ve.bindFramebuffer(U.FRAMEBUFFER,pt);let Pt=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await xg(U,Pt,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,st),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,me),U.deleteBuffer(st),U.deleteSync(Pt),me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,W=null,$=0){let j=Math.pow(2,-$),q=Math.floor(E.image.width*j),me=Math.floor(E.image.height*j),Ee=W!==null?W.x:0,Ue=W!==null?W.y:0;He.setTexture2D(E,0),U.copyTexSubImage2D(U.TEXTURE_2D,$,0,0,Ee,Ue,q,me),ve.unbindTexture()};let yy=U.createFramebuffer(),_y=U.createFramebuffer();this.copyTextureToTexture=function(E,W,$=null,j=null,q=0,me=null){me===null&&(q!==0?(jr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),me=q,q=0):me=0);let Ee,Ue,Le,Ve,We,ke,st,pt,Pt,Mt=E.isCompressedTexture?E.mipmaps[me]:E.image;if($!==null)Ee=$.max.x-$.min.x,Ue=$.max.y-$.min.y,Le=$.isBox3?$.max.z-$.min.z:1,Ve=$.min.x,We=$.min.y,ke=$.isBox3?$.min.z:0;else{let Fn=Math.pow(2,-q);Ee=Math.floor(Mt.width*Fn),Ue=Math.floor(Mt.height*Fn),E.isDataArrayTexture?Le=Mt.depth:E.isData3DTexture?Le=Math.floor(Mt.depth*Fn):Le=1,Ve=0,We=0,ke=0}j!==null?(st=j.x,pt=j.y,Pt=j.z):(st=0,pt=0,Pt=0);let yt=Ce.convert(W.format),ze=Ce.convert(W.type),Et;W.isData3DTexture?(He.setTexture3D(W,0),Et=U.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(He.setTexture2DArray(W,0),Et=U.TEXTURE_2D_ARRAY):(He.setTexture2D(W,0),Et=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,W.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,W.unpackAlignment);let ct=U.getParameter(U.UNPACK_ROW_LENGTH),Tn=U.getParameter(U.UNPACK_IMAGE_HEIGHT),Ir=U.getParameter(U.UNPACK_SKIP_PIXELS),An=U.getParameter(U.UNPACK_SKIP_ROWS),jo=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,Mt.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Mt.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Ve),U.pixelStorei(U.UNPACK_SKIP_ROWS,We),U.pixelStorei(U.UNPACK_SKIP_IMAGES,ke);let Ct=E.isDataArrayTexture||E.isData3DTexture,Un=W.isDataArrayTexture||W.isData3DTexture;if(E.isDepthTexture){let Fn=Ae.get(E),mn=Ae.get(W),_n=Ae.get(Fn.__renderTarget),_u=Ae.get(mn.__renderTarget);ve.bindFramebuffer(U.READ_FRAMEBUFFER,_n.__webglFramebuffer),ve.bindFramebuffer(U.DRAW_FRAMEBUFFER,_u.__webglFramebuffer);for(let Ds=0;Ds<Le;Ds++)Ct&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ae.get(E).__webglTexture,q,ke+Ds),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ae.get(W).__webglTexture,me,Pt+Ds)),U.blitFramebuffer(Ve,We,Ee,Ue,st,pt,Ee,Ue,U.DEPTH_BUFFER_BIT,U.NEAREST);ve.bindFramebuffer(U.READ_FRAMEBUFFER,null),ve.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(q!==0||E.isRenderTargetTexture||Ae.has(E)){let Fn=Ae.get(E),mn=Ae.get(W);ve.bindFramebuffer(U.READ_FRAMEBUFFER,yy),ve.bindFramebuffer(U.DRAW_FRAMEBUFFER,_y);for(let _n=0;_n<Le;_n++)Ct?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Fn.__webglTexture,q,ke+_n):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Fn.__webglTexture,q),Un?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,mn.__webglTexture,me,Pt+_n):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,mn.__webglTexture,me),q!==0?U.blitFramebuffer(Ve,We,Ee,Ue,st,pt,Ee,Ue,U.COLOR_BUFFER_BIT,U.NEAREST):Un?U.copyTexSubImage3D(Et,me,st,pt,Pt+_n,Ve,We,Ee,Ue):U.copyTexSubImage2D(Et,me,st,pt,Ve,We,Ee,Ue);ve.bindFramebuffer(U.READ_FRAMEBUFFER,null),ve.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Un?E.isDataTexture||E.isData3DTexture?U.texSubImage3D(Et,me,st,pt,Pt,Ee,Ue,Le,yt,ze,Mt.data):W.isCompressedArrayTexture?U.compressedTexSubImage3D(Et,me,st,pt,Pt,Ee,Ue,Le,yt,Mt.data):U.texSubImage3D(Et,me,st,pt,Pt,Ee,Ue,Le,yt,ze,Mt):E.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,me,st,pt,Ee,Ue,yt,ze,Mt.data):E.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,me,st,pt,Mt.width,Mt.height,yt,Mt.data):U.texSubImage2D(U.TEXTURE_2D,me,st,pt,Ee,Ue,yt,ze,Mt);U.pixelStorei(U.UNPACK_ROW_LENGTH,ct),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Tn),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Ir),U.pixelStorei(U.UNPACK_SKIP_ROWS,An),U.pixelStorei(U.UNPACK_SKIP_IMAGES,jo),me===0&&W.generateMipmaps&&U.generateMipmap(Et),ve.unbindTexture()},this.initRenderTarget=function(E){Ae.get(E).__webglFramebuffer===void 0&&He.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?He.setTextureCube(E,0):E.isData3DTexture?He.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?He.setTexture2DArray(E,0):He.setTexture2D(E,0),ve.unbindTexture()},this.resetState=function(){M=0,A=0,C=null,ve.reset(),ue.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Yn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=rt._getDrawingBufferColorSpace(e),t.unpackColorSpace=rt._getUnpackColorSpace()}};var{sin:Mo,PI:mh,min:Wf,max:bo}=Math,cr=(n,e,t,i,s)=>z((n-e)/t)*(1-z((n-i)/s)),Xi=6.72,Xf=48;function ps(n,e){let t=n-(e?0:.47),i=cr(t,.15,.53,.97,.42),s=cr(t,.78,.18,1.55,.31),r=z((n-2.49)/1.21),o=Mo(r*mh),a=e?cr(n,1.81,.31,2.27,.28):0,l=cr(n,3.78,.39,4.85,.46),c=cr(n,e?2.22:2.61,.76,5.02,.71),h=cr(n,e?5.22:5,.59,6.13,.8),u=z((t-.73)/.21),f=e?2.22:4.77,d=z((t-.68)/.12)*(1-z((n-f+.16)/.16)),p=1-z((t-1.47)/.39);return{u:t,raise:i,chew:s,gather:r,walk:o,dab:a,wipe:l,turn:c,shy:h,bitten:u,cream:d,plate:p}}function Jg(n,e){e>=.68&&(n.mochiCream=e<2.22),e>=1.15&&(n.cream=e<4.77),e>=4.77&&(n.wiped=!0)}function $g(n,e,t){let i=n.name==="mochi",s=i?1:-1,r=n.node,{u:o,raise:a,chew:l,gather:c,walk:h,dab:u,wipe:f,turn:d,shy:p,plate:x}=ps(e,i),g=Mo(t*2.26+s),m=Mo(mh*c*7)*h,y=Mo(13*o)*l,v=cr(o,.86,.23,1.35,.46);n.root.rotation.set(.035*a,s*(.23+.35*h-.07*f-.31*p),s*(-.036*d+.076*p)+.058*m+.016*g,"ZXY"),n.model.position.y=-1+.057*Math.abs(m)+.015*g+.018*y+.036*v-.033*p,r.Head.rotation.set(.028+.228*a-.206*v+.055*y+.192*p+(i?-.055:.074)*f,s*(.042+.51*d-.39*p+.08*c),s*(-.065-.155*d+.13*p+.04*g+.046*y),"YXZ");let _=a>.85||v>.68||!i&&f>.59||p>.74||u>.64;r.Lids.visible=_,r.EyeL.visible=r.EyeR.visible=!_,r.Flush.visible=p>.065||v>.54||!i&&f>.6,r.Flush.position.z=.366+.048*bo(p,v,f),r.Smile.scale.y=1+.39*a+.28*y,r.BrowL.rotation.z=i?d*.35:-p*.21,r.BrowR.rotation.z=-r.BrowL.rotation.z*.61;for(let b of[-1,1]){let M=b<0?r.LegL:r.LegR;M.rotation.x=b*.58*m,M.position.y=.464+.081*bo(0,b*m);let A=b<0?r.ArmL:r.ArmR;A.rotation.set(-.22-.11*g-b*.48*m,0,b*(.11+.09*h)),A.position.set(b*.356,.906,0),A.scale.setScalar(1);let C=i&&b>0?d*(1-h):0,S=bo(x,C,p);if(S>0){let T=p*.9,R=new V(b*(.345-.04*T),.713+a*.145+.29*C+.484*T,.445+T*.068);R.sub(A.position);let P=new Nt().setFromUnitVectors(new V(b*.147,-.274,.168).normalize(),R.clone().normalize());A.quaternion.slerp(P,S),A.scale.setScalar(1+(Wf(1.46,R.length()/.354)-1)*S)}}n.dish&&(n.dish.visible=x>.001,n.dish.scale.setScalar(bo(.001,x)),n.dish.position.set(0,.744+.137*a,.696-.107*a),n.dish.rotation.x=.197-.18*a)}function jg(n,e,t){let{dab:i,wipe:s}=ps(t,!0),r=bo(i,s);if(!r||!n||!e)return;let o=i>0,a=o?-1:1,l=o?n.node.ArmL:n.node.ArmR,c=o?n.node.Head:e.node.Head,h=o?(t-2.08)*5:(t-4.14)*2.35,u=.089*Mo(mh*h),f=c.localToWorld(new V(-.034+u,.394-.045*Mo(mh*h*2),.709)),p=l.parent.worldToLocal(f).sub(l.position),x=p.length(),g=Wf(.385,bo(0,x-.48));if(x>1.14)return;let m=new Nt().setFromUnitVectors(new V(.147*a,-.274,.168).normalize(),p.normalize());l.position.addScaledVector(p,r*g),l.scale.setScalar(l.scale.x+(Wf(1.48,(x-g)/.35387)-l.scale.x)*r),l.quaternion.slerp(m,r)}var{sin:Xa,cos:qf,PI:GA,max:yh,min:Qg,exp:e0}=Math,qa=n=>Qg(1,yh(0,n));function So(n){return n=qa(n),n*n*(3-2*n)}var xh=n=>1-(1-qa(n))**3,Ga=[.91,1.895,2.88],jn=[4.64,4.94,5.24,5.54],hr=.87,Yf=5.84,wo=.345,Wa=[[-.51,-.01],[-.17,-.11],[.17,-.11],[.51,-.01]];function Ya(n,e,t){return[50+n*100/4.1,50-((e-1.19)*qf(wo)-t*Xa(wo))*100/4.1]}function To(n){return Ya(Wa[n][0],2.47,Wa[n][1])}function Zf(n,e){let t=xh((n.age-jn[e])/.135),{strength:i}=Mu(n,e);if(!["assembling","lit","blowing"].includes(n.phase))return 0;if(n.reduced)return i;let s=n.age;return t*i*(1+.055*Xa(16*s+e*3.25)+.041*qf(23*s-e)+.45*e0(-yh(0,s-jn[e])*9))}function _h(n){if(n.chapter!=="cake"||!["assembling","lit","blowing"].includes(n.phase))return{shade:0,warmth:0};let e=So((n.age-3.18)/1.35)*(n.phase==="blowing"?1-So((n.blowTime-.16)/1.22):1),t=0;for(let i=0;i<4;i++)t+=Zf(n,i)*.25;return{shade:e,warmth:t}}function ms(n,e,t){return n<=0||n>.8?0:Xa(n*e)*e0(-n*t)}function vh(n){let e=-.41*(1-So(n/4.36)),t=-.88*(1-xh(n/.51))-Ga.reduce((a,l)=>a+.034*ms(n-l,26,13),0),i=.16+t,s=Ga.map((a,l)=>{let c=n-a,h=qa(1+c/.58),u=(2.06-.19*l)*(1-h*h),d=1-.158*(ms(c,24,11)+.25*ms(c-.985,23,13)),p=xh((c-.055)/.395),x=c-.985,g=xh(x/.174),m=ms(x,22,12),y=i+u,v=y+.36*d;return i=v+.16*(1.4-.4*g)*(1-m*.085),{u:h,height:u,y,sy:d,sx:1/Math.sqrt(d),lean:(l===1?-.068:.046)*(1-h),fillingY:v,spread:p,squeeze:g,bulge:1+m*.043,compression:1-m*.085}}),r=So((n-2.94)/.72),o=1-(1-So((n-3.66)/1.95))**1.45;return{plate:t,layers:s,tilt:e,coat:r,pour:o}}function bh(n,e){let t=n-3.39-[.47,.31,.14,0,.052,.203,.377,.533][e],i=qa(1+t/.39),s=l=>l<0||l>1?0:4*l*(1-l),r=1.36*(1-i*i)+.118*s(t/.22)+.022*s((t-.22)/.096),o=.245*ms(t,43,21)+.09*ms(t-.22,49,27),a=(e%2?1:-1)*(.34*(1-i)+.26*ms(t,23,8));return{lift:r,wobble:a,squash:o,drop:i}}function Mh(n,e){let t=n-4.07-e*.092,i=qa(1+t/.46);return{u:i,lift:.96*(1-i*i)-.047*ms(t,33,15)}}var gh=n=>{let e=Xa(n*19.34+1)*19864.7;return e-Math.floor(e)};function Sh(n,e,t){Ga.forEach((i,s)=>{let r=n-i;if(!(r<0||r>.93))for(let o=0;o<(e?16:30);o++){let a=181*s+o,l=(gh(a)-.5)*3.93,c=.36+gh(a+33)*1.37,h=.65+gh(a+72)*1.94,u=.058+s*.52,f=(h+Math.sqrt(h*h+30*u))/15,d=1.259+c*Qg(r,f)+c*.21*yh(0,r-f),p=r<=f?u+h*r-7.5*r*r:d<1.58?yh(0,(r-f)*(.96-7.5*(r-f))):-(r-f)*3,x=(.008+.018*gh(a+105))*(1-So((r-f-.042)/.205));x>5e-4&&t(Xa(l)*d,.18+p,qf(l)*d,x,a,r)}})}var{PI:qi,sin:fr,cos:tS,min:t0,max:ur,abs:nS}=Math,Za=n=>ur(0,t0(1,n)),Ka=.54,Qn=2.23;function n0(n){return n=Za(n),n-.029*fr(6*qi*n)-.021*fr(qi*n)}function i0(n,e,t){let i=e-n.x,s=t-n.y,r=Za(s/n.length),o=n0(r),a=nS(i)>ur(18,s*1.22),l=ur(-1,t0(1,(n.u-.5)*2.7+i/n.size*4.6));return{depth:o,across:a,grip:l,done:r>=1&&!a,x:Za(n.u+i/n.size),y:Za(n.v+s/n.size)}}function s0(n,e){let t=z((n-.717)/.204),i=n<Ka?n/Ka:1,s=n0((n-.897)/.404),r=i-z((n-Ka)/.275)+s-z((n-1.301)/.314),o=(e.tool?.grip||0)*(1-z((n-.525)/.22)),a=qi/4*t+o*.348,l=fr(qi*Za(r)),c=1.778-1.592*r+.194*fr(qi*t)+.295*z((n-1.54)/.148);return{angle:a,lift:c,travel:r,down:i,second:s,turn:t,x:.23*o,z:.033*l,rock:.086+.047*l+.047*(1-r),cream:z((n-.12)/.23),size:z(n/.082)*(1-z((n-1.526)/.164))}}function Kf(n){let e=z((n-1.545)/(Qn-1.545));return{slide:e,lift:.085*e+.14*fr(qi*e),gap:.036*z((n-.91)/.414)*(1-e)}}function Jf(n){let e=n.shareTime??0;return{tuck:z((e-1.89)/1.47),float:n.reduced?0:fr(e*2.53)*.029*z(e/.7)}}function r0(n,e){let t=new sn({color:16774875,roughness:.46}),i=new Tt,s=new js(1,11,7);for(let[l,c,h,u,f]of[[1.24,.072,.019,.126,.034],[1.32,.047,.025,.061,.045],[1.423,.028,.015,.048,.083],[.98,.046,.022,.087,.02],[1.19,.07,-.024,.108,.041],[1.375,.063,-.022,.079,.05]]){let d=new $e(s,t);d.position.set(l,c,h),d.scale.set(u,f,.03),i.add(d)}n.Knife.add(i);let r=new Ut({color:7090206}),o=new ui(1,1,1),a=[0,qi/4].map(l=>{let c=new Tt;c.rotation.y=l;let h=()=>{let u=new $e(o,r);return c.add(u),u};return e.add(c),{group:c,top:h(),face:h(),lip:h()}});return{dab:i,seams:a}}function o0(n,e,t){let{dab:i,seams:s}=n.bakery.tools,r=n.node.Knife;if(t<=0||t>=Qn){r.visible=!1;for(let{group:a}of s)a.visible=!1;return}let o=s0(t,e);r.visible=o.size>.001,r.position.set(o.x,o.lift,o.z),r.rotation.set(0,o.angle-qi/2,o.rock,"YXZ"),r.scale.setScalar(ur(.001,o.size)),i.visible=o.cream>0,i.scale.set(1,ur(.001,o.cream),ur(.001,o.cream));for(let[a,l]of s.entries()){let c=a?o.second:o.down,h=z(c/.23),u=ur(.001,(c-.078)*1.54),{group:f,top:d,face:p,lip:x}=l;f.visible=c>.026,d.scale.set(.025,.016,1.26*h),d.position.set(0,1.697,.63*h),x.scale.set(.024,.08*h,.117),x.position.set(0,1.65,1.267),x.visible=c>.21,p.visible=c>.09,p.scale.set(.027,u,.046),p.position.set(0,1.625-.5*u,1.318)}}function a0(n){let e=document.createElement("div");e.className="cut-art",e.setAttribute("aria-hidden","true"),e.innerHTML=`<svg viewBox="0 0 100 100">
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
  </svg>`,n.append(e);let t=e.querySelector(".steel"),i=e.querySelector(".clotted"),s=e.querySelectorAll("path[pathLength],path[pathlength]");return r=>{let o=r.cutTime,a=s0(o,r),{slide:l,lift:c}=Kf(o),{float:h,tuck:u}=Jf(r),f=z((o-Qn)/.69),d=n.style;if(d.setProperty("--rise",-u*16-h*23+"%"),d.setProperty("--gift-size",String(1-u*.24)),d.setProperty("--slice-x",9+l*11+"%"),d.setProperty("--slice-y",6+l*7-c*22+"%"),d.setProperty("--retire",String(f)),n.classList.toggle("open-slice",o>=1.55),e.hidden=o<=0||o>Qn,e.hidden)return;let[p,x]=Ya(a.x,a.lift,a.z),g=54*fr(a.angle),m=18*tS(a.angle)-22*a.rock;t.setAttribute("transform",`translate(${p} ${x}) rotate(${Math.atan2(m,g)*180/qi}) scale(${Math.hypot(g,m)/55} 1)`),t.style.opacity=a.size,i.style.opacity=a.cream,s.forEach((y,v)=>y.style.strokeDasharray=(v?a.second:a.down)+" 1")}}var{cos:wh,sin:Ao,PI:Eo,min:$f,max:iS}=Math,jf=n=>$f(1,iS(0,n)),Ja=n=>n.toFixed(3)+"%",l0=n=>Ja(-n*100*wh(wo)/4.1);function sS(n){function e(d){let p=document.createElement("i");return p.className="part "+d,n.append(p),p.style}let t=e("plate"),i=e("base"),s=e("filling1"),r=e("middle"),o=e("filling2"),a=e("top"),l=e("syrup"),c=[],h=[];function u(d,p){let x=[0,33,50,68,100];p.forEach((g,m)=>{let y=e(d);y.clipPath="inset(0 "+(100-x[m+1])+"% 0 "+x[m]+"%)",y.transformOrigin=[26,39,59,74][m]+"% "+(d==="fruit"?43:31)+"%",c[g]=y})}u("orchard",[5,4,3,2]);for(let d=0;d<4;d++){let p=e("wicks"),x=To(d)[0];p.clipPath="inset(0 "+Ja(96-x)+" 0 "+Ja(x-4)+")",h.push(p)}u("fruit",[6,7,0,1]),e("loose-piece");function f(d,p,x,g=1,m=1,y=0){d.opacity=jf(p),d.transform="translateY("+l0(x)+") rotate("+y+"rad) scale("+g+","+m+")"}return d=>{let p=vh(d);f(t,d*3.4,p.plate,1,1,p.tilt*.077),p.layers.forEach((x,g)=>{f([i,r,a][g],x.u*7,x.y-.16-.52*g,x.sx,x.sy,x.lean),g!==2&&f([s,o][g],x.spread*6,x.fillingY-.52-.52*g,x.spread*(.856+.144*x.squeeze)*x.bulge,(1.4-.4*x.squeeze)*x.compression)}),l.clipPath="ellipse("+Ja(33*p.coat)+" "+Ja(15*p.coat+12*p.pour)+" at 50% 39%)",l.transform="translateY("+l0(p.layers[2].y-1.2)+")",c.forEach((x,g)=>{let m=bh(d,g);f(x,m.drop*5,m.lift,1+m.squash*.5,1-m.squash,m.wobble)}),h.forEach((x,g)=>{let m=Mh(d,g);f(x,m.u*5,m.lift)})}}function rS(n,e,t,i,s){let r=jf(i),o=r*r*(3-2*r),a=t<2?-1:1,l=Ao(Eo*r)**2,c=(t===0||t===3?1:.6)*s;return[n[0]+(e[0]-n[0])*o+a*c*.077*Ao(2*Eo*r)*l,n[1]+(e[1]-n[1])*o-c*.176*l]}function oS(n,e,t,i,s){n.globalAlpha=s;let r=n.createRadialGradient(e,t,0,e,t,i);r.addColorStop(0,"#fffbe0"),r.addColorStop(.18,"#ffda5c"),r.addColorStop(.42,"#ff962667"),r.addColorStop(1,"#ff773000"),n.fillStyle=r,n.fillRect(e-i,t-i,i*2,i*2),n.beginPath();for(let o=0;o<8;o++){let a=o*Eo/4,l=i*(o%2?.09:.59);n.lineTo(e+l*Ao(a),t+l*wh(a))}n.fillStyle="#fffce3",n.fill()}function aS(n,e,t,i,s){let r=1+(s-jn[t])/hr;if(r<0||r>1.32)return;let[o,a]=To(t),l=[i.left+i.width*.5,i.top+i.height*.5],c=[e.left+o*e.width/100,e.top+a*e.height/100],h=$f(e.width,innerHeight*.5),u=x=>rS(l,c,t,x,h),f=jf(1-(r-1)*3.1);for(let x=29;x>=0;x--){let g=r-x*.011;if(g<0||g>1)continue;let[m,y]=u(g),v=(1-x/30)*f;n.globalAlpha=v*.9,n.fillStyle=x%3?"#ffcf65":"#fffdeb",n.beginPath(),n.arc(m,y,.32+2.55*v,0,Eo*2),n.fill();let _=47*x+14*t;n.fillRect(m+Ao(_)*x*.45,y+wh(_)*x*.66,1.6,1.6)}let[d,p]=u(r);if(oS(n,d,p,h*(r<1?.06:.11),f),r>=1)for(let x=0;x<10;x++){let g=2*Eo*x/10+t,m=(1-f)*h*(.053+.051*Ao(x*8)**2);n.globalAlpha=f,n.fillStyle="#ffe393",n.fillRect(d+wh(g)*m,p+Ao(g)*m,1.75,1.75)}}function c0(n,e){let t=sS(e),i=Array.from(document.querySelectorAll(".fireflies i")),s=document.createElement("canvas");s.className="candle-trails",s.setAttribute("aria-hidden","true"),s.hidden=!0,document.body.append(s);let r,o,a=-1;return l=>{let{age:c,reduced:h,phase:u}=l,f=l.chapter==="cake",d=f&&u==="assembling",p=!n.classList.contains("live"),{shade:x,warmth:g}=_h(l),m=[x.toFixed(3),g.toFixed(2),f].join("/");m!==o&&(o=m,document.body.style.setProperty("--evening",x.toFixed(3)),document.body.style.setProperty("--candlelight",g.toFixed(2))),d&&p&&t(c);let y=d?jn.reduce((C,S)=>C+ +(c>=S-hr),0):0;a!==y&&(i.forEach((C,S)=>C.classList.toggle("flying",S<y)),a=y);let v=c>=jn[0]-hr;if(!d||h||!(v||p&&c>.9)){s.hidden=!0;return}if(r??=s.getContext("2d"),!r)return;let _=n.getBoundingClientRect(),b=$f(devicePixelRatio||1,l.limited?1:1.75,Math.sqrt(25e5/(innerWidth*innerHeight))),M=Math.round(innerWidth*b),A=Math.round(innerHeight*b);(s.width!==M||s.height!==A)&&(s.width=M,s.height=A),s.hidden=!1,r.setTransform(b,0,0,b,0,0),r.clearRect(0,0,innerWidth,innerHeight),r.globalAlpha=1,p&&Sh(c,l.limited,(C,S,T,R,P,N)=>{let[B,O]=Ya(C,S,T),D=R*_.width/4.1;r.fillStyle=["#f1ac59","#ffce79","#ffdfaf"][P%3],r.beginPath(),r.ellipse(_.left+B*_.width/100,_.top+O*_.height/100,D*1.3,D,P+17*N,0,Eo*2),r.fill()}),v&&i.forEach((C,S)=>aS(r,_,S,C.getBoundingClientRect(),c))}}var{sin:gs,PI:Qf,max:lS,min:cS}=Math,xs=2.88,$a=.86,h0=4.09,dr=5.84;function u0(n){let e=(d,p)=>z((n-d)/(p-d)),t=e(0,.56)-e(1.24,1.92),i=e(.09,.55)-e(1.05,1.64),s=e(.54,.8)-e(.89,1.12),r=.59-.58*e(.36,.67)+.92*e(.68,.86)-.92*e(.9,1.08)+.58*e(1.18,1.57),o=e(.815,.91)*(1-e(.92,1.32)),a=e(1.15,1.35)-e(2.8,3.03),c=(n<$a?0:gs((n-$a)*52)*Math.exp(-13*(n-$a)))*1.62+a*(.34*gs(53*n)+.17*gs(36*n)),h=cS(1,lS(0,(n-1.19)/1.78)),u=h*.7+z(h)*.3,f=e(1.93,4.04);return{rest:1-e(0,.68),move:t,focus:i,press:s,aperture:r,flash:o,shake:c,feed:u,develop:f,wheel:t*.84+.19*gs(Qf*e(0,.48))-.11*gs(Qf*e(.4,.73))}}function f0(n,e,t=!1){let{pose:i="cheeks",shot:s=0,step:r}=n,o=r==="idle"?-1:n.t,a=n.prep??xs,l=e<0,c=l?.96:1.08,h=(x,g)=>({action:x,u:Math.max(0,Math.min(1,g)),distance:c});if(t)return h(r==="ready"?"clap":l?"shoot":i,.74);if(a<xs)return l?a<1.41?h("scoop",z((a-.47)/.94)):a<2.48?h("direct",(a-1.41)/1.07):h("shoot",z((a-2.48)/.4)*.49):a<1.12?h("listen",a):a<2.24?h("tidy",(a-1.12)/1.12):(c+=.15*gs(Qf*z((a-2.24)/.62)),h("sway",z((a-2.24)/.64)));if(r==="idle"){let x=a-xs;return h(l?"shoot":i,.49+.14*gs(x*(l?1.89:2.21)))}let u=z((o-2.03)/1.12),f=z((o-1.31)/.85),d=z((o-4.1)/.83);if(c=l?.96-.46*f+.048*d:1.08-.835*u+.215*d,o<1.43)return l?h("shoot",(.49+.51*z(o/.62))*(1-z((o-1)/.43))):h(i,.16+.71*z(o/.71));if(o<4.06)return l?h("study",z((o-1.43)/.74)):o<2.03?h("watch",(o-1.43)/.83):o<3.15?h("walk",u*2.75%1):h("lookPrint",z((o-3.15)/.52));let p=o-4.06-(l?.15:0);return p<.58?h("jump",p/.58):o<dr?h(l||s%2===0?"clap":"star",(p-.58)*2.2%1):h(l?"proud":"rosy",.48+.085*gs(o*1.9))}function d0(n,e,t){let i=n.t,s=z((i-1.48)/.6)*(1-z((i-3.82)/.28)),r=z((i-2.78)/.64);return{x:t.x-.253*t.width+r*((e.x+t.x)*.5-t.x+.253*t.width),y:t.y+(.166-.015*r)*t.width,width:t.width*.238*s,angle:-.22+.36*r}}var{sin:qt,cos:ei,PI:ed,min:hS,max:QA}=Math,Th=2*ed,uS=(n,e,t)=>n+(e-n)*t;function Ah(n,e){for(let[t,i]of e)n.addColorStop(t,i);return n}function pr(n,e,t=0,i=!1,s=null){let r=n.canvas.width;s||(n.setTransform(r/400,0,0,r/400,0,0),n.clearRect(0,0,400,400),n.translate(200,213-16*e)),n.rotate((i?-.23:.13)+.06*qt(t*1.08));let o=.93-.62*e+.042*ei(t*.93),a=(f,d,p)=>[f,ei(o)*d-qt(o)*p],l=.65+.35*e;n.scale(l,l),n.save();let c=s?.scatter||0;n.globalAlpha*=1-z(c*1.8);for(let f of[-.18,1,2.17,2.82,4.36,5.45]){n.save(),n.rotate(f);let d=(166+19*qt(13*f))*(.61+.39*z(e*1.65)),p=Ah(n.createLinearGradient(0,-20,0,25),[[0,"#7db27c"],[.49,"#6a9c74"],[.51,"#4c7964"],[1,"#9eb674"]]);n.beginPath(),n.moveTo(0,0),n.bezierCurveTo(58,-37,d-15,-28,d,-6),n.bezierCurveTo(d-40,12,d-54,53,0,0),n.fillStyle=p,n.fill(),n.beginPath(),n.moveTo(24,0),n.quadraticCurveTo(d*.75,6,d-3,-6),n.strokeStyle="#e6f3b095",n.lineWidth=2,n.stroke(),n.restore()}n.restore();function h(){let f=(.01+z((e-.46)/.42))*(1-.995*z(c*1.95)),[d,p]=a(0,0,29);n.save(),n.translate(d,p),n.scale(f,f*ei(o));let x=Ah(n.createRadialGradient(-4,-3,2,0,0,36),[[0,"#ffdb6e"],[.56,"#ffad38"],[1,"#b64123"]]);n.fillStyle=x,n.beginPath(),n.arc(0,0,35,0,Th),n.fill();for(let g=0;g<59;g++){let m=g*2.39996,y=Math.sqrt(g)*4.9;n.beginPath(),n.arc(ei(m)*y,qt(m)*y+3,3.6,0,Th),n.fillStyle="#b442169c",n.fill(),n.beginPath(),n.arc(ei(m)*y,qt(m)*y,3.6,0,Th),n.fillStyle=g%3?"#fff5a6":"#ffdf4f",n.fill()}n.restore()}let u=[];for(let f=0;f<4;f++){let d=[10,9,8,7][f];for(let p=0;p<d;p++){let x=Th*p/d+.775*f+.035*qt(p*27)+.08*e,g=z((e-f*.132-.064*(.5+.5*qt(p*7+f)))/.536),m=uS(.12+f*.043,1.84-f*.232,g)+.038*qt(p+t*1.5),y=(145-f*22)*(1+.074*qt(p*8+f)),v=y*qt(m)+8,_=y*.75*ei(m)+16+f*5,b=(.45+.037*f)*y*(.75+.25*g),M=f*12+5*qt(x-.08*e);u.push({a:x,phase:g,radius:y,length:v,rise:_,width:b,row:f,depth:M})}}u.push({depth:42,center:!0}),u.sort((f,d)=>f.depth-d.depth);for(let f of u){let _=function(P,N,B=0){let O=g*P+x*.135*qt(ed*P),D=m*P+x*(.23*qt(ed*P)+N*N*.19+B),G=y*(N+.09*P*P);return a(ei(d)*O-qt(d)*G,qt(d)*O+ei(d)*G,D)};if(f.center){h();continue}let{a:d,phase:p,radius:x,length:g,rise:m,width:y,row:v}=f;if(n.save(),c){let P=z((c-.069*v-.07*(1+qt(5*d)))/.645),N=d+1.09*P;n.translate(P*(480+250*ei(d*3))*ei(N),P*186*qt(N)-P*P*96),n.rotate(P*(1.6+qt(3*d+t))),n.scale(1-.62*P,1-.48*P),n.globalAlpha*=1-z((P-.42)/.57)}let b=_(.02,0),M=_(1,0),A=(s?.hue??(i?8:333))+14*p+3*qt(d)+2*v,C=6*ei(d+1.1)-1.85*v,S=P=>"hsl("+A+",88%,"+hS(98,P+C)+"%)",T=Ah(n.createLinearGradient(...b,...M),[[0,S(32)],[.34,S(46)],[.66,S(66)],[.91,S(83)],[1,S(94)]]);n.beginPath(),n.moveTo(...b),n.bezierCurveTo(..._(.3,-.39),..._(.48,-1.17),..._(.8,-.91)),n.bezierCurveTo(..._(.97,-.79,.04),..._(1.09,-.34,.02),..._(.986,0,-.005)),n.bezierCurveTo(..._(1.12,.29),..._(.95,.91,.035),..._(.76,.96)),n.bezierCurveTo(..._(.44,1),..._(.26,.29),...b),n.fillStyle=T,n.fill();let R=Ah(n.createLinearGradient(..._(.7,-.84),..._(.7,.92)),[[0,"#fff9df9e"],[.28,"#fecbad20"],[.56,"#bb003924"],[.89,"#fff5db4d"],[1,"#fff8ddaf"]]);n.fillStyle=R,n.fill(),n.strokeStyle="#fffbdb92",n.lineWidth=1.2,n.stroke();for(let P=-2;P<=2;P++)n.beginPath(),n.moveTo(..._(.31,P*.089)),n.quadraticCurveTo(..._(.53,P*.143),..._(.86,P*.222)),n.strokeStyle="#fff5db2b",n.lineWidth=1,n.stroke();n.restore()}}var{sin:ti,cos:Co,min:ys,max:ja,PI:Yi,hypot:fS}=Math,zn=(n,e,t)=>n+(e-n)*t,Zi=4.16,p0=4.64;function td(n,e=0){let t=(o,a)=>z((n-o)/a),i=(o,a)=>z((e-o)/a),s=t(.54,1.18),r=i(2.08,2.56);return{arrive:s+.086*ti(Yi*t(1.27,.82)),light:t(0,.62)*(1-t(1.31,1.03)),walk:t(1.35,1.29),peek:t(2.17,.74)*(1-t(3.34,.81)),ready:t(3.45,.71),turn:i(.78,.74),reach:i(0,.85)*(1-i(1.52,.63)),lift:i(1.32,.38),hinge:i(1.56,.62),split:i(1.86,1.38),fly:r,keyFade:1-i(1.55,.46),reveal:i(1.86,.39),flare:i(4.02,.62)}}var dS=(n,e)=>z((n-.96)/1.1)*(1-z(e/1.52));function m0(n,e,t,i,s,r,o){let a=ys(t*.5-r*.45,s*.465+r*.43),l=e>0?z(ys(1,n.walk*1.16)):n.walk,c=zn(e>0?-r*.54:t+r*.54,i[0]-e*a,l),h=i[1]+s*.274+.049*r*ti(l*Yi),u=e>0?n.peek:n.reach;if(c=zn(c,i[0]-e*r*(e>0?.349:.645),u),h=zn(h,i[1]+s*.064+r*(e>0?.211:.015),u),o>2.55){let f=z((o-2.55)/.86);c=zn(c,i[0],f),h=zn(h,i[1]+.093*s,f)-ti(Yi*f)*s*.43,r*=1-.999*f}return{x:c,y:h,width:r}}function pS(n,e,t,i){let{x:s,y:r,width:o,action:a,u:l}=e,c=a==="haul"?Co(4*Yi*l):ti(i*1.72)*.34,h=n.reach,u=zn(-.24-.091*c,.115,h),f=o*zn(.74,.81,h),d=s-o*.122-.65*f*Co(u),p=r+o*(a==="sad"?.186:.108)-.029*o*c-.65*f*ti(u);return{x:zn(d,t.left+t.width*.5,h),y:zn(p,t.top+t.width*.571,h),length:f,angle:u,twist:n.turn*Yi,opacity:n.keyFade,pitch:-.81*h,depth:zn(o*1.94,t.width*.139,h)}}function g0(n,e){let t=0,i=0;for(;t<ys(n.length,e.length)&&n[t]===e[t];)t++;for(;i<ys(n.length,e.length)-t&&n.at(-1-i)===e.at(-1-i);)i++;let s=e.slice(t,e.length-i);if(s){let r=new Set;return Array.from(e,(o,a)=>{let l=(Number(o)+[0,2,4,6][a])%10;for(;r.has(l);)l=(l+1)%10;return r.add(l),{tone:l,digit:+o,index:a,erase:!1}}).slice(t,t+s.length)}return Array.from(n.slice(t,n.length-i),(r,o)=>({index:n.length-i-o-1,erase:!0}))}function x0(n){let e=y=>document.querySelector(y),t=e(".lock"),i=e("#beacon"),s=e("#flatKey"),r=e("#threshold"),o=e("#skipIntro"),a=e("#lock form"),l=r.getContext("2d"),c=document.createElement("img"),h=!1,u=-1,f,d,p=(y,v,_)=>y.style.setProperty("--"+v,String(_));function x(y,v,_){let b=n.lockCue=td(y,v),M=n.attention,A=M&&n.elapsed-M.at<2.2&&!n.reduced?1:0,C=1-Math.exp(-_*8);if(n.px+=((A?M.x/innerWidth*2-1:0)-n.px)*C,n.py+=((A?M.y/innerHeight*2-1:0)-n.py)*C,p(t,"pan",n.px*22+"%"),p(t,"rise",n.py*19+"%"),p(t,"facing",n.px*8+"deg"),p(t,"lift",n.py*-7+"deg"),d===y&&!v)return;d=y;let S=b.ready*(1-z(v/.48));a.inert!==(!!v||!b.ready)&&(a.inert=!!v||!b.ready),p(a,"ready",S),o.hidden=!!n.reduced||!v&&y>=Zi,!o.hidden&&o.textContent!==(v?"Skip flight":"Skip intro")&&(o.textContent=v?"Skip flight":"Skip intro"),p(t,"approach",b.arrive),p(t,"halo",b.light),p(t,"part",b.split*121+"%"),p(t,"swing",b.split*40+"deg"),p(t,"openGlow",b.reveal),p(t,"catch",b.lift),document.body.style.setProperty("--sunrise",String(dS(y,v))),p(t,"bodyAlpha",1-z((v-2.65)/.44)),p(t,"beamScale",.044+z(y/1.54)*1.32),p(t,"beamY",(-1+z(y/1.54))*11+"vh"),t.classList.toggle("released",b.lift>.6),!h&&y>=1.6&&(c.src=n.gardenURL,h=!0),v>0&&l&&!f&&(f=mS(()=>document.createElement("canvas"))),v>0&&(e("#flare").style.opacity=String(b.flare*.88))}function g(y,v){let _=t.getBoundingClientRect(),b=n.lockCue,M=n.key=pS(b,n.cast.cocoa,_,y);if(s.style.width=M.length*1.32+"px",s.style.transform="translate3d("+M.x+"px,"+M.y+"px,0) rotate("+M.angle+"rad) rotateY("+M.pitch+"rad) rotateX("+M.twist+"rad) translate(-4.545%,-50%)",s.style.opacity=M.opacity,s.hidden=t.classList.contains("live")||M.opacity===0||!b.walk,i.hidden=b.light===0,!l||!b.reveal||u>=0&&v-u<.027)return;u=v,r.hidden=!1;let A=innerWidth,C=innerHeight,S=ys(window.devicePixelRatio||1,n.limited?1:1.5,1560/ja(A,C));(r.width!==Math.round(A*S)||r.height!==Math.round(C*S))&&(r.width=Math.round(A*S),r.height=Math.round(C*S)),l.setTransform(S,0,0,S,0,0),gS(l,A,C,b,_,c,v,f)}function m(){f=null,r.width=r.height=1,c.removeAttribute("src")}return{begin:x,paint:g,dispose:m}}function mS(n){return[0,1,2].map(e=>{let t=n();t.width=t.height=256;let i=t.getContext("2d");if(e<2)pr(i,e?.89:1,1.5,e===1);else{let s=i.createLinearGradient(0,76,0,180);for(let[r,o]of[[0,"#c7d887"],[.48,"#78a978"],[.51,"#578a70"],[1,"#a8bf7c"]])s.addColorStop(r,o);i.fillStyle=s,i.beginPath(),i.moveTo(0,128),i.bezierCurveTo(88,40,136,71,256,128),i.bezierCurveTo(163,191,86,206,0,128),i.fill()}return t})}function gS(n,e,t,i,s,r,o,a){let l=i.fly,c=ys(e,t),h=c*.54,u=zn(s.left+s.width/2,e/2,l),f=zn(s.top+s.width*.59,t*.5,l),d=i.reveal*(s.width*(.078+.415*i.split)+fS(e,t)*z((o-2.48)/1.06));if(n.clearRect(0,0,e,t),n.save(),n.beginPath(),n.arc(u,f,d,0,Yi*2),n.clip(),n.fillStyle="#ffecd4",n.fillRect(0,0,e,t),r?.naturalWidth){let g=ja(e*1.7,t)*(1+l*.18),m=g*r.naturalWidth/r.naturalHeight;n.drawImage(r,u-m*.5,f-g*(.61+.19*l),m,g)}let p=n.createRadialGradient(u,f,0,u,f,c*.6);p.addColorStop(0,"#fffce6"),p.addColorStop(.36,"#ffe7a589"),p.addColorStop(1,"#ffbf9300"),n.fillStyle=p,n.fillRect(0,0,e,t);let x=l*6.91;for(let g=6;g>=0;g--){let m=1.56+g*.83-x;if(m<.14)continue;let y=h/m;n.save(),n.globalAlpha=z((m-.14)/.45)*ys(1,1.92/m),n.translate(u+ti(l*Yi*2+g*.58)*y*.116,f+Co(l*5+g)*y*.082),n.scale(y,y),n.rotate(.096*ti(o*.6+g));for(let v of[-1,1]){n.save(),n.scale(v,1),n.strokeStyle="#ac954f",n.lineWidth=.012,n.beginPath(),n.moveTo(.88,2),n.bezierCurveTo(.81,.3,1.24,-1.08,-.012,-1.08),n.stroke();for(let _=0;_<24;_++){let b=ys(_/15,1)*1.57,M=.89*ti(b)+ti(2*_+g)*.027,A=-1.06*Co(b)+ja(_-15,0)*.16;if(!(ja(Math.abs(y*M)-e,Math.abs(y*A)-t)>y*.3)){if(n.save(),n.translate(M,A),n.rotate(b+_*.81+g),n.drawImage(a[2],-.08,-.155,.38,.31),_%3!==1){let C=.214+.126*(.5+.5*Co(_*3+g));n.rotate(ti(_*1.29+g)*.73),n.drawImage(a[(_+g)%2],-C*.5,-C*.5,C,C)}n.restore()}}n.restore()}n.restore()}for(let g=0;g<104;g++){let m=.42+(g*3.806+12-x)%10,y=h/m,v=g*2.4+o*.34,_=.5+g%10*.24;n.fillStyle=g%3?"#fffad6db":"#ff8fa9d9",n.beginPath(),n.ellipse(u+y*Co(v)*_,f+y*ti(v)*_,y*.019,y*.008,o*2+g,0,Yi*2),n.fill()}if(n.restore(),d<ja(e,t)){let g=n.createRadialGradient(u,f,d*.68,u,f,d*1.28);g.addColorStop(0,"#fff5cf00"),g.addColorStop(.51,"#fff2c6c4"),g.addColorStop(.55,"#fffadffc"),g.addColorStop(1,"#ffcd7700"),n.fillStyle=g,n.fillRect(0,0,e,t),n.strokeStyle="#fff5d9",n.lineWidth=1.7,n.shadowBlur=18,n.shadowColor="#ffbd40",n.beginPath(),n.arc(u,f,d,0,2*Yi),n.stroke(),n.shadowBlur=0}}var{sin:y0,PI:_0,min:id,max:b0,abs:nd}=Math,v0=n=>b0(-1,id(1,n)),Ro=(n,e,t,i)=>n+(e-n)*(1-Math.exp(-t*i));function Eh(){return{lastInput:0,taps:[0,0],visits:{},petals:0,prints:0,cream:!1,mochiCream:!1,wiped:!1,stumbles:0,helped:!1,shared:[0,0],lastShared:-1/0,secret:!1}}function mr(n){n.friends.lastInput=n.elapsed}function Ch(n,e){let t=n.friends;mr(n),(e==="flower"||e==="butterfly")&&t.petals++,t.cue={kind:e,at:n.elapsed,chapter:n.chapter}}function M0(n,e){let t=n.friends;return Ch(n,e?"cocoa":"mochi"),t.taps[e]++,!(n.chapter==="wish"||n.chapter==="finale")||n.crossing?.weight>.23||n.farewell||n.cast?.mochi&&!["whisper","hug","help","nestle","sit"].includes(n.cast.mochi.action)||((n.elapsed-t.lastShared>8||t.place!==n.chapter)&&(t.shared=[0,0]),t.place=n.chapter,t.lastShared=n.elapsed,t.shared[e]++,id(...t.shared)<3)?!1:(t.shared=[0,0],t.secret=!0,!0)}function S0(n,e){let t=n.friends;return e&&(mr(n),t.visits[n.chapter]=(t.visits[n.chapter]||0)+1,t.shared=[0,0],t.rescueAt=t.helpAt=null,t.cue?.chapter!==n.chapter&&(t.cue=null)),n.camera?.step==="ready"&&(t.prints=b0(t.prints,n.camera.shot||1)),n.phase==="served"&&n.shareTime!=null&&Jg(t,n.shareTime),n.phase==="assembling"&&(t.cream=t.mochiCream=t.wiped=!1),(nd(n.walk)>.045||n.opening||n.goodbye||n.farewell)&&mr(n),n.crossing?.weight>.23&&(t.shared=[0,0]),t.rescueAt!=null&&(n.crossing?.weight>.26||n.farewell)&&(t.rescueAt=null),!n.reduced&&n.chapter==="wish"&&!t.stumbles&&n.sceneAge>.55&&!n.farewell&&!(n.crossing?.weight>.1)&&nd(n.walk)<.09&&(t.rescueAt=n.elapsed,t.stumbles++),!n.reduced&&n.chapter==="finale"&&!t.helped&&!n.crossing&&n.elapsed-t.lastInput>5&&(t.helpAt=n.elapsed,t.helped=!0),(n.crossing||nd(n.walk)>.09)&&(t.helpAt=null),t.rescueAt==null?2:(n.elapsed-t.rescueAt)/1.58}var xS={flower:[["watch","star","cheeks"],["proud","wave","gaze"]],butterfly:[["watch","gaze","star"],["gaze","watch","listen"]],mochi:[["tidy","star","rosy","kiss"],["listen","proud","rosy"]],cocoa:[["cheeks","watch","tidy"],["proud","tidy","rosy","wave"]]};function w0(n,e){let t=n.friends,i=t.cue;if(!i||i.chapter!==n.chapter||n.reduced)return;let s=i.kind==="cocoa"?1:0,r=n.elapsed-i.at-(s===e?0:.28);if(r<0||r>2.06)return;let o=xS[i.kind][e],a=(i.kind==="flower"||i.kind==="butterfly"?t.petals:t.taps[s])-1;return{action:o[a%o.length],u:r/2.06}}function T0(n,e,t){let i=n-11-e*.61;if(!(i<=0))return i<.87?{action:"sit",u:i/.87}:t?{action:"nestle",u:id(1,(i-.87)/1.37)}:i>2.17+e*1.9&&i<4.37+e*1.9?{action:e?"stretch":"yawn",u:(i-2.17-e*1.9)/2.2}:i>7&&i<9.2?{action:e?"yawn":"stretch",u:(i-7)/2.2}:{action:"sit",u:1}}function A0(n,e,t,i){let s=e.side<0?1:0,r=n.elapsed,o=e.look??={x:0,y:0,hx:0,hy:0,left:0,right:0,focus:0,blink:0,heat:0,blinkAt:1.28+.87*s,earAt:2.14+1.58*s,glanceAt:0};if(n.reduced)return o;let a=r-o.blinkAt;if(o.blink=z(a/.079)*(1-z((a-.096)/.133)),a>.24){let v=!o.double&&Math.random()<.135;o.double=v,o.blinkAt=r+(v?.116:1.83+s*.57+Math.random()*3.32)}let l=r-o.earAt;l>.56&&(o.earAt=r+2.5+s+.7*Math.random()+Math.random()*4,o.ear=Math.random()>.5);let c=l>0&&l<.56?y0(_0*l/.56)*y0(_0*l/.221):0;o.left=o.ear?0:c,o.right=o.ear?c:0;let h=n.friends,u=r-(h.cue?.at??-100),f=u>=0&&u<1.62,d=s?"cocoa":"mochi";o.heat=Ro(o.heat,f&&h.cue.kind===d?.94:0,u<.65?6:3,i),r>=o.glanceAt&&(o.glanceAt=r+1.05+Math.random()*(s?3.27:2.08),o.gx=e.side*(Math.random()<.63?.76:-.56),o.gy=-Math.random()*.9);let p=o.gx,x=o.gy,g=t.action==="whisper"||t.action==="hug";f&&(p=e.side,x=-.06),(t.action==="watch"||f&&h.cue.kind==="butterfly")&&(p=e.side*.8,x=-.96);let m=n.attention;m&&r-m.at<2.3&&(p=v0((m.x-t.x)/(t.width*1.43)),x=v0((m.y-t.y+.17*t.width)/(t.width*1.35))),g&&(p=e.side,x=s?-.29:.16);let y=["catch","sad","rosy","rescue","help","tidy","dive","jump","shoot","nestle","yawn","shy","ears","secret"].includes(t.action);return o.focus=Ro(o.focus,y?0:g?.33:1,10,i),o.x=Ro(o.x,p,25,i),o.y=Ro(o.y,x,24,i),o.hx=Ro(o.hx,o.x,s?4.7:6.8,i),o.hy=Ro(o.hy,o.y,s?4.4:6,i),o}var{min:Ki,max:Nn,abs:yS}=Math;function E0(n,e,t){let{top:i,width:s,left:r}=n,o=r+s/2,a=Ki(o,e-o)-.26*s,l=Nn(44,Ki(a-22,s*.365,t*.16,e*.26));return{size:l,offset:.26*s+l*.5+Nn(8,Ki(42,(a-l)/2)),y:i+s}}function C0(n,e,t,i,s,r,o,a=0,l=null){if(!n?.width||n.top>t*1.34||n.top+n.width*1.2+64<-t*.35)return{x:s,y:r,width:o};let c=n.width,h=n.left+c*.5,u=Ki(h,e-h),f=[[n.top+.014*c,n.top+.735*c,.5*c],[n.top+.57*c,n.top+1.19*c,.26*c],[n.top+1.19*c,n.top+1.19*c+64,82]];if(l?.height&&(f[1][1]=n.top+1.19*c,f[2]=[l.top+l.height+4,l.top+l.height+58,82],r-o*.5>=f[1][1]+2&&r+o*.5<=f[2][0]-2))return{x:s,y:r,width:o};let d=0;for(let[x,g,m]of f){let y=Nn(x-r,r-g,0),v=Nn(0,y-.5*o-3),_=r>g&&m===.5*c?.47+a*2.6:.47;d=Nn(d,m+6-v*_)}if(!d)return{x:s,y:r,width:o};o=Ki(o,Nn(1,u-d-2));let p=Nn(d+o*.5,Ki(u-o*.5-2,(h-s)*i));return{x:h-i*p,y:r,width:o}}function R0(n,e,t,i){let s=Nn(16/t,.045);return i.some(([r,o])=>yS(n-r/100)<=s+.016&&e>=o/100-.076-s&&e<=o/100+s)}function I0(n,e,t,i=!1){let s=Nn(1,n*e),r=i?1.2:n<=650?1.85:1.5;return Nn(.75,Ki(t||1,r,Math.sqrt((i?9e5:22e5)/s)))}function P0(n){let e=n,t=0,i=0;return(s,r)=>(s<1||s>190||(t=s>Nn(38,r*1.45)?t+1:Nn(0,t-1),i=s<r+4?i+1:0,(t>=16||i>=240)&&(e=t>=16?Nn(Ki(n,1),e-.25):Ki(n,e+.125),t=i=0)),e)}function L0(n,e,t){let i=null,s=1/0;for(let r of n){let o=r.getBoundingClientRect();if(o.width<18||o.height<18)continue;let a=Math.abs(e-o.left-o.width/2),l=Math.abs(t-o.top-o.height/2);if(a>Math.max(22,o.width/2)||l>Math.max(22,o.height/2))continue;let c=a*a+l*l;c<s&&(s=c,i=r)}return i}function _S(n,e,t=42){let i=[{x:0,y:0,width:1,shade:0}],s=Math.max(0,e-2.97),r=Math.cos(13*s)*Math.exp(-4.8*s),o=0;for(let a=1;a<=t;a++){let l=a/t,c=.58*Math.exp(-n*2.08)*Math.sin(Math.PI*l)+(.25+.1*Math.sin(e*8))*r*l*l+.11*l;o+=n*Math.cos(c)/t,i.push({x:.009*l*l*n*r,y:o,width:1+.018*Math.sin(c)*l,shade:.18*Math.exp(-l*n*33)+.126*Math.abs(Math.sin(c))})}return i}function D0(n){let e=n?.getContext?.("2d");if(!e)return()=>!1;let t=document.createElement("canvas"),i=t.width=n.width,s=t.height=n.height,r=document.createElement("canvas");r.width=i,r.height=s;let o=r.getContext("2d"),a=t.getContext("2d");if(!a||!o)return()=>!1;let l,c;function h(u,f,d){let p=a.createLinearGradient(0,0,i,s);for(let[y,v]of[[0,"#fcf4e7"],[.54,"#fffefa"],[1,"#ffeeda"]])p.addColorStop(y,v);a.fillStyle=p,a.fillRect(0,0,i,s);let x=u.naturalWidth,g=u.naturalHeight,m=Math.min(x,g);a.drawImage(u,(x-m)/2,(g-m)*.31,m,m,28,28,i-56,i-56),a.save(),a.translate(i/2,s-66),a.rotate(-.035),a.fillStyle="#752847",a.textAlign="center",a.textBaseline="middle",a.font="700 62px Corinthia, cursive",a.fillText(f,0,d?-13:0,i-62),d&&(a.font="32px Delius, cursive",a.fillStyle="#935a44",a.fillText(d,0,39,i-50)),a.restore(),l=u,c=document.fonts?.status}return(u,f,d,p)=>{if(!u?.naturalWidth||!u.naturalHeight||!p.feed)return!1;(u!==l||c!==document.fonts?.status)&&h(u,f,d);let{feed:x,develop:g,t:m}=p,y=_S(x,m);o.drawImage(t,0,0),g<1&&(o.fillStyle="rgba(173,125,99,"+(1-g)+")",o.fillRect(28,28,i-56,i-56),o.fillStyle="rgba(248,217,183,"+.92*(1-g)**2+")",o.fillRect(28,28,i-56,i-56));let v=o.createLinearGradient(0,s*(1-x),0,s);for(let _=1;_<y.length;_++)v.addColorStop((_-1)/(y.length-2),"rgba(65,25,12,"+y[_].shade+")");o.fillStyle=v,o.fillRect(0,0,i,s),e.clearRect(0,0,i,s);for(let _=1;_<y.length;_++){let b=y[_-1],M=y[_],A=s*(1-x+x*(_-1)/(y.length-1)),C=s*x/(y.length-1),S=(i-10)*b.width,T=(i-S)/2+b.x*i,R=b.y*s,P=(M.y-b.y)*s+.94;e.drawImage(r,0,A,i,C,T,R,S,P)}return!0}}function N0(n,e,t,i,s){let r=document.querySelector("#snapshot"),o=r.querySelector("#shutter"),a=r.querySelector("#keepsake"),l=r.querySelector("#another"),c=r.querySelector("#photoHint"),h=D0(a.querySelector("canvas")),u=n.camera={step:"idle",prep:0,t:0,press:0,rest:1,shot:0,pose:"cheeks"},f=e.photos.length,d=Math.max(0,Math.min(f-1,Math.floor(Number(e.printPhoto)||2)-1)),p=["star","kiss","shy","cheeks"],x=[],g=d,m,y,v,_=!1,b=(R,P)=>r.style.setProperty("--"+R,P.toFixed(4)),M=R=>r.dataset.step=u.step=R;l.textContent="Print again";function A(){!u.failed&&m?.complete&&m.naturalWidth&&(u.developedImage=m)}function C(){if(!m||u.failed)return;let R=h(m,y,v,u);a.classList.toggle("curved",R),_=!R&&!m.naturalWidth}function S(){if(!["idle","ready"].includes(u.step))return;u.step==="ready"&&(u.prep=.5,document.activeElement===l&&o.focus({preventScroll:!0})),x.length||(x=p.filter(N=>N!==u.pose)),u.pose=x.splice(Math.floor(Math.random()*x.length),1)[0],g=n.albumUnlocked?(d+u.shot)%f:d,u.shot++,u.t=0,u.feed=0,u.initial=u.rest,u.flash=0,M("focus"),l.hidden=!0,a.hidden=a.disabled=!0,o.setAttribute("aria-disabled","true"),c.textContent="Hold that pose, Mochi\u2026";let R=m=t(g,!1),P=e.photos[g];y=P[3]||e.printCaption||"Bhargavi \u2661",v=P[2]||(e.printDate??""),a.querySelector(".ink").textContent=y,a.querySelector(".when").textContent=v,a.setAttribute("aria-label","Enlarge your print. "+[y,v].filter(Boolean).join(", ")),u.failed=!1,R.onerror=()=>{R===m&&(u.failed=!0,c.textContent="That picture couldn\u2019t load. Try again.",a.hidden=!0)},R.onload=()=>{R===m&&(_=!0,u.step==="ready"&&(c.textContent="Tap the print for a closer look."))},a.querySelector(".exposure").replaceChildren(R),document.querySelector("#pocketPrint img").src=R.src,_=!0,document.fonts?.ready?.then(()=>{_=!0}),T(0)}o.onclick=l.onclick=S,a.onclick=()=>{u.step==="ready"&&!u.failed&&i(g,!1,[y,v].filter(Boolean).join(" \xB7 "))};function T(R){if(n.chapter!=="snapshot"||n.crossing?.weight>.23){u.flash&&(u.flash=0,b("flash",0));return}let P=Math.max(0,xs-u.prep);if(u.prep=n.reduced?xs:u.prep+R,u.step==="idle")return;u.t=n.reduced?dr:u.t+Math.max(0,R-P);let N=u.t;if(u.step==="ready"){A(),_&&C();return}let B=u0(N);B.rest*=u.initial,Object.assign(u,B);for(let O of["rest","flash","feed","develop","focus","move","aperture","wheel","shake"])b(O,u[O]);N>=$a&&u.step==="focus"&&(M("printing"),s.fx("shutter"),n.reduced||n.pulse?.(12),a.hidden=u.failed,u.failed||(c.textContent="Your photo is developing\u2026")),u.feed>0&&C(),N>=h0&&(M("ready"),A(),a.disabled=l.hidden=!1,o.removeAttribute("aria-disabled"),document.activeElement===o&&!a.hidden&&a.focus({preventScroll:!0}),u.failed||(c.textContent=m.naturalWidth?"Tap the print for a closer look.":"Waiting for your photo\u2026"))}return T}function U0(n,e){let t=n.querySelector(".viewfinder"),i=n.querySelector("#larger"),s=n.querySelector("#smaller"),r=n.querySelector("#fit"),o=new Map,a=1,l=0,c=0,h=null;function u(){let x=(g,m)=>Math.max(-m,Math.min(m,g));l=x(l,(a-1)*t.clientWidth/2),c=x(c,(a-1)*t.clientHeight/2),t.querySelector("img").style.transform="translate("+l+"px,"+c+"px) scale("+a+")",r.textContent=Math.round(a*100)+"%",s.disabled=a<=1,i.disabled=a>=4,t.classList.toggle("enlarged",a>1)}function f(x){let g=a;a=Math.min(4,Math.max(1,x)),l*=a/g,c*=a/g,u()}function d(){o.clear(),h=null,l=c=0,f(1)}r.onclick=d,s.onclick=()=>f(a-.5),i.onclick=()=>f(a+.5),t.ondblclick=()=>f(a>1?1:2),n.addEventListener("keydown",x=>{(x.key==="+"||x.key==="=")&&i.click(),x.key==="-"&&s.click(),x.key==="0"&&d()});let p=()=>{let[x,g=x]=o.values(),m=t.getBoundingClientRect();return{cx:(x.clientX+g.clientX-m.width)/2-m.left,cy:(x.clientY+g.clientY-m.height)/2-m.top,distance:Math.max(1,Math.hypot(x.clientX-g.clientX,x.clientY-g.clientY))}};return t.onpointerdown=x=>{x.button!==0||o.size===2||(t.setPointerCapture(x.pointerId),o.set(x.pointerId,x),h={...p(),scale:a,x:l,y:c,swipe:a===1&&o.size===1})},t.onpointermove=x=>{if(!o.has(x.pointerId))return;o.set(x.pointerId,x);let{cx:g,cy:m,distance:y}=p(),v=y/h.distance;a=Math.min(4,Math.max(1,h.scale*v)),l=g+(h.x-h.cx)*a/h.scale,c=m+(h.y-h.cy)*a/h.scale,u()},t.onpointerup=t.onpointercancel=t.onlostpointercapture=x=>{if(!o.has(x.pointerId))return;o.set(x.pointerId,x);let{cx:g,cy:m}=p();o.delete(x.pointerId),o.size?h={...p(),scale:a,x:l,y:c,swipe:!1}:h.swipe&&x.type==="pointerup"&&Math.abs(h.cx-g)>Math.max(47,Math.abs(h.cy-m)*1.4)&&e(Math.sign(h.cx-g))},d}var sd={bloom:[["Look, it\u2019s opening!","A flower for you, Bhargavi."],["I\u2019ll wait here with you.","Let\u2019s follow the petals!"]],lock:[["I\u2019m Mochi! Just one tiny peek\u2026","Your birth year, birthday girl!"],["Cocoa here. This key is heavy!","Four digits and we\u2019re in!"]],sad:[["One more try?","Maybe a different year\u2026"],["We can try again.","You\u2019ve got this, Bhargavi!"]],portrait:[["Happy birthday, Bhargavi!","A whole garden for you!"],["That smile deserves applause!","I think the butterfly likes you."]],snapshot:[["Do you like this pose?","How about a little twirl?"],["Look this way, Mochi!","Ready? Say strawberries!"]],directing:[["Is my bow straight?","A little to the left?"],["One tiny step, Mochi\u2026","Right there! Hold that pose."]],developing:[["Let me see!","Wait for me, Cocoa!"],["Look at that smile!","Come see, Mochi!"]],printed:[["Look who\u2019s in the picture! \u2661","I\u2019m keeping this one."],["That smile is my favourite.","Tap the print for a closer look."]],roseCatch:[["A rose petal! I caught it!"],["Keep it safe, Mochi."]],moths:[["Over there, Cocoa!"],["Wait for me, little wings!"]],goldCatch:[["I caught a shooting star!"],["One for each of us!"]],blush:[["Why are my cheeks so warm?"],["Oh\u2026 you saw me blush."]],startled:[["Oh! My ears!","That tickled!"],["A little warning next time?","Was that the pink one?"]],balloons:[["Pick a balloon, make it pop!","There\u2019s a wish tucked inside."],["Which colour first?","I\u2019ll catch the little stars!"]],popped:[["L, O, V, E. That\u2019s for you!","Tap a letter to read it again."],["Four wishes, one little word.","Next stop, birthday cake!"]],assembling:[["I picked the strawberries!","Wait for the candles\u2026"],["We baked it for you!","I helped with the cream!"]],lit:[["Close your eyes and wish!","Ready to blow them out?"],["Take a big breath!","I\u2019ll wish right along with you."]],blowing:[["May it come true!"],["I think the stars heard you."]],ready:[["Swipe down for the first slice!","I\u2019ve got my plate!"],["A slice for me too?","I\u2019m ready for cake!"]],cutting:[["The first piece is yours!"],["Here come our slices!"]],served:[["Mmm\u2026 delicious!","Happy birthday, Bhargavi!"],["Best cake ever!","Is there cream on my nose?"]],wish:[["Psst\u2026  \u2022 \u2022 \u2022  \u2661","Just between us\u2026"],["I hear you, Mochi. \u2661","Your secret is safe with me."]],finale:[["Can we stay like this? \u2661","Home is right here."],["Just a little longer. \u2661","My favourite place is in your arms."]]};function F0(n){if(n.crossing?.weight>.23&&!n.farewell)return"bloom";if(n.chapter==="lock"&&n.elapsed-(n.sadAt??-99)<2.05)return"sad";if(n.chapter==="snapshot"&&n.camera){if(n.camera.step==="ready")return"printed";if(n.camera.step==="printing")return"developing";if(n.camera.prep<2.48)return"directing"}return n.chapter==="balloons"&&n.sky?.reaction!=null&&n.popAt.filter(e=>e!=null).length<4?["roseCatch","moths","goldCatch","blush"][n.sky.reaction]:n.chapter==="balloons"&&n.elapsed-n.popTime<.83&&n.popAt.filter(e=>e!=null).length<4?"startled":n.chapter==="balloons"&&n.popAt.filter(e=>e!=null).length===4?"popped":n.chapter==="cake"?n.phase==="dragging"?"ready":n.phase:n.chapter}function vS(n,e,t,i,s,r,o,a,l){let h=n+(a?1:-1)*t*(l?.153:.04),u=Math.max(8,Math.min(r-i-8,h-i*(a?.68:.32))),f=e-t*.44-s-12,d=f<Math.min(61,o*.09),p=Math.max(8,Math.min(o-s-8,d?e+.4*t+10:f));return{left:u,top:p,below:d,tail:Math.max(16,Math.min(i-16,h-u))}}function O0(n,e,t){let i={},s=-1,r=0,o,a;function l(){s<0||(s=-1,e.textContent="",e.removeAttribute("aria-label"),a?.cancel?.())}function c(){if(s<0)return;if(n.elapsed>=r||n.goodbye||n.overPool||o!==F0(n)){l();return}let u=t[s].getBoundingClientRect(),f=n.chapter==="wish"||n.chapter==="finale",d=vS(u.left+u.width/2,u.top+u.height/2,u.width,e.offsetWidth,e.offsetHeight,innerWidth,innerHeight,s===1,f);if(n.chapter==="snapshot"&&!n.crossing){let p=document.querySelector("#photoHint").getBoundingClientRect();d.top=Math.max(6,p.top+(p.height-e.offsetHeight)/2),d.below=!1}e.style.transform="translate3d("+d.left+"px,"+d.top+"px,0)",e.style.setProperty("--tip",d.tail+"px"),e.classList.toggle("below",d.below)}function h(u,f){o=F0(n);let d=(sd[o]||sd[n.chapter]||sd.assembling)[u],p=o+u,x=i[p]||0;s=u,r=n.elapsed+2.85,f||(i[p]=x+1);let g=n.friends,m;o==="served"&&g?.wiped?m=u?"She got it\u2026 now I\u2019m blushing.":"You\u2019re sweet enough, Cocoa.":o==="served"&&g?.cream&&n.shareTime>2.22?m=u?"Where? On my nose?":"Hold still, Cocoa\u2026":o==="portrait"&&n.gift?m=u?"I picked these for you.":"For me? They\u2019re beautiful!":g&&x>0&&x%3===2&&(o==="portrait"&&g.petals&&(m=u?"She\u2019s still watching those petals.":"Can we make it bloom again?"),o==="printed"&&g.prints>1&&(m=u?"One more for the scrapbook?":"Did you catch my new pose?"),o==="wish"&&g.cream&&u&&(m="Shh\u2026 and don\u2019t tell her about the icing!"),o==="finale"&&g.secret&&(m=u?"Our little note found you. \u2661":"We kept it between our paws. \u2661"),o==="finale"&&!g.secret&&(m=u?"Three taps each, just between us.":"There\u2019s something between our paws\u2026"),o==="lock"&&g.visits.lock&&(m=u?"A little help with the key?":"I see a garden in there!")),e.textContent=f||m||d[x%d.length],e.dataset.speaker=t[u].dataset.art,e.setAttribute("aria-label",(u?"Cocoa":"Mochi")+" says "+e.textContent),a?.cancel?.(),c(),n.reduced||(a=e.animate([{opacity:0,scale:".76"},{opacity:1,scale:"1.035",offset:.7},{opacity:1,scale:"1"}],{duration:240,easing:"ease-out"}))}return{frame:c,say:h,close:l}}var{hypot:ad,cos:B0,sin:Io,exp:Rh,min:Po,max:Ih,abs:rd}=Math,Qa=[.41,0,.78,.19],yi=.255,od=(n,e,t)=>Ih(e,Po(t,n)),bS=[1,.86,1.12,.95];function k0(n=!1){return{time:0,reduced:n,hits:0,bodies:[],bursts:[]}}function z0(n,e,t,i){n.width=t,n.height=i,e.forEach(({cx:s,cy:r,w:o},a)=>{let l=n.bodies[a];if(!l)l=n.bodies[a]={i:a,x:s,y:r+(n.reduced?0:i*1.19),vx:0,vy:0,swing:0,spin:0,tail:0,tailSpeed:0,stretch:1,bounce:0,dent:0,nx:0,ny:0,squeeze:0,mass:bS[a],size:n.reduced?1:.58};else{let c=o/l.w;l.x=s+(l.x-l.cx)*c,l.y=r+(l.y-l.cy)*c,l.vx*=c,l.vy*=c}Object.assign(l,{cx:s,cy:r,w:o})})}function ld(n,e,t,i){i>n.dent&&(n.dent=Po(.24,i),n.nx=e,n.ny=t)}function MS(n,e){let t=e.x-n.x,i=(e.y-n.y)*.826,s=.446*(n.w*n.size+e.w*e.size),r=ad(t,i);if(r>=s)return!1;let o=r?t/r:1,a=r?i/r:0,l=1/n.mass+1/e.mass,c=(s-r)/l,h=Ih(0,(n.vx-e.vx)*o+(n.vy-e.vy)*.826*a),u=1.58*h/l;for(let[f,d]of[[n,-1],[e,1]]){let p=d/f.mass;f.x+=p*c*o,f.y+=p*c*a/.826,f.vx+=p*u*o,f.vy+=p*u*a/.826,f.spin+=p*o*h/f.w*.41,ld(f,-d*o,-d*a,Po(.22,(h*.069+c*.53)/f.w))}return!0}function cd(n,e,t){if(n.poppedAt!=null)return;let i=ad(e,t);i<.01||(n.vx+=e,n.vy+=t,ld(n,-e/i,-t/i,Po(.2,i/n.w*.1)))}function V0(n,e){let t=n.bodies[e];if(!t||t.poppedAt!=null)return!1;t.poppedAt=n.time;for(let i of n.bursts)i.cue>n.time&&(i.delay=n.time+yi+.16);return(!t.active||t.y>n.height)&&(t.x=t.cx,t.y=t.cy,t.size=1),t.active=!0,t.vx=t.vy=0,!0}function SS(n,e){let{bodies:t,width:i}=n;n.time+=e;for(let s of t){let{i:r,w:o}=s,a=n.time-Qa[r];if(s.active=n.reduced||a>=0||s.poppedAt!=null,!s.active||n.reduced)continue;if(s.poppedAt!=null){let d=n.time-s.poppedAt;s.squeeze=.166*Io(Math.PI*Po(1,d/yi));continue}s.size=.58+.42*z(a/1.13);let l=a*(1.41+.14*r)+r*1.51,c=.163*Io(l)+.074*B0(a*2.05+r)+.18*Io(2.76*a+r*.43)*Rh(-.7*a),h=s.cx+o*c,u=s.cy+o*(.071*Io(l*1.29)+.055*B0(l*.86)),f=[10,8.8,11,8][r];s.vx+=((h-s.x)*15/s.mass-4.2*s.vx)*e,s.vy+=((u-s.y)*f-4.1*s.vy)*e,s.x+=s.vx*e,s.y+=s.vy*e,s.dent*=Rh(-e*7.8),s.squeeze+=(+!!s.held*.105-s.squeeze)*(1-Rh(-e*16))}if(!n.reduced){for(let s=0;s<3;s++)for(let r of t){if(!r.active||r.poppedAt!=null)continue;for(let a of t)a.i>r.i&&a.active&&a.poppedAt==null&&MS(r,a)&&!s&&n.hits++;let o=r.w*r.size*.455;if(r.x<o||r.x>i-o){r.x=od(r.x,o,i-o);let a=r.x===o?-1:1;r.vx*a>0&&(ld(r,a,0,rd(r.vx/r.w)*.09),r.vx*=-.57)}r.y<o*1.12&&(r.y=o*1.12,r.vy=rd(r.vy)*.53),r.y>r.cy+r.w*.25&&n.time-Qa[r.i]>1.6&&(r.y=r.cy+r.w*.25,r.vy=-rd(r.vy)*.45)}for(let s of t){if(!s.active)continue;let r=od(-s.vx/s.w*.52+.082*Io(3*n.time+s.i),-.63,.63);s.spin+=e*(35*(r-s.swing)-5.4*s.spin),s.swing+=e*s.spin,s.tailSpeed+=e*(39*(s.swing-s.tail)-4.2*s.tailSpeed),s.tail+=s.tailSpeed*e;let o=1+od(-s.vy/s.w*.061,-.14,.16)-.62*s.squeeze;s.bounce+=e*(81*(o-s.stretch)-7*s.bounce),s.stretch+=e*s.bounce}}}function H0(n,e){let t=Ih(1,Math.ceil(e*120));for(let i=0;i<t;i++)SS(n,e/t);for(let i of n.bodies){let s=i.poppedAt==null?-1:n.time-i.poppedAt;if(i.age=s,s>=yi&&!i.split&&(i.split=!0,n.bursts.push({i:i.i,at:i.poppedAt+yi}),!n.reduced))for(let r of n.bodies){let o=r.x-i.x,a=r.y-i.y,l=ad(o,a)||1,c=1.86*Rh(-l/i.w*.69)*i.w/l;cd(r,o*c,a*c)}}}function hd(n){let e=-10;for(let t of n.bursts){let i=Ih(t.at+.16,e+1.07,t.delay||0);t.cue=i,e=i}return n.bursts.find(t=>t.cue<=n.time&&n.time<t.cue+1.07)}function G0(n,e){if(!n||n.reduced)return null;let t=hd(n);if(n.bodies.some(o=>o.age>=0&&o.age<.405)&&(!t||n.time-t.cue<.29)){let o=Po(...n.bodies.filter(a=>a.age>=0).map(a=>a.age))-(e<0?.035:0);return{action:"ears",u:z(o/.16)*(1-z((o-.29)/.122))}}if(!t)return null;let s=t.i,r=(n.time-t.cue)/1.07;return s===3?{action:"rosy",u:e>0?r:z(r)}:s===2||s===0&&e>0?{action:"catch",u:z(r*1.18)}:s===1&&e<0?{action:"watch",u:r,follow:Io(r*Math.PI)}:{action:s===0?"proud":"gaze",u:r}}var{sin:nt,cos:un,PI:kt,abs:el,max:on,min:St}=Math,Lo=n=>on(0,St(1,n)),lt=(n,e,t)=>n+(e-n)*t,W0=new V,ud=new V;function Xe(n,e,t,i,s){W0.set(e*.147,-.274,.168),ud.set(t-e*.356,i-.906,s);let r=ud.length();n.scale.setScalar(St(1.58,on(.91,r/.36))),n.quaternion.setFromUnitVectors(W0.normalize(),ud.normalize())}var wS={hx:0,hy:0,x:0,y:0,left:0,right:0};function TS(n,e,t,i=0,s=wS){let r=n.node,o=n.name==="mochi"?1:-1;if(!r.Head)return;let a=t*2*kt,l=nt(a),c=nt(i*(o>0?2.26:1.83)+o+.18*nt(i*.71+o)),h=e==="sad"?t:0,u=e==="sleep",f=u?z((t-.045)/.391):0,d=u?z((t-.282)/.333):0,p=u?z((t-.545)/.384):0,x=u?z((t-(o>0?.378:.66))/.18):0,g=e==="hug"?z(t/.59):e==="nestle"?1:0,m=e==="hug"?z((t-.56)/.19)*(1-z((t-.81)/.19)):0,y=e==="whisper"?1:e==="secret"?1-z(t):0,v=o===1?y:0,_=e==="ears"?z(t):0,b=e==="cheeks",M=e==="star",A=e==="shy",C=e==="shoot",S=e==="kiss",T=e==="sway",R=C?z(t):0,P=_>.51||A&&t>.36||S&&t<.65||g>.6&&m<.35||y>.8&&o<0&&un(a)>.08,N=e==="idle",B=e==="walk",O=e==="carry",D=e==="dive"?t:0,G=e==="jump"?nt(kt*t):0,k=e==="clap"?.5-.5*un(a):0,Y=.28*o+.046*c,ee=0,se=-.029*c,he=.014*c,ge=-.082+.026*c,Ie=.041*o,_e=-.078*o+.038*c,Q=e==="together",re=e==="rescue",de=re?z((t-.09)/.2)*(1-z((t-.49)/.35)):0,pe=re?z((t-.13)/.17)*(1-z((t-.74)/.23)):0,Re=re?z((t-.67)/.22):0,Pe=e==="hug"?z(t/.49):e==="sit"?z(t):["yawn","stretch","nestle","whisper","secret","sleep"].includes(e)?1:0,At=nt(kt*t)**2,U=e==="yawn"?At:0,ot=e==="stretch"?At:0,Fe=e==="nestle"?z(t):0,Ne=e==="rosy"?z(t/.41)*(1-z((t-.71)/.29)):o<0?Re:0,ve=e==="tidy"?z(t/.36)*(1-z((t-.67)/.33)):0,Qe=e==="watch"?nt(kt*t):0,Ae=e==="proud"?nt(kt*t):0,He=e==="help",ut=He?z(t/.29)*(1-z((t-.68)/.32)):0,xe=He?z((t-.16)/.25)*(1-z((t-.61)/.21)):0,I=e==="haul",w=e==="peek",K=e==="turn",Z=B||Q||I;He&&(Y=o*.145,o>0?(he-=.145*ut,ge+=.38*ut,_e=-.157-.22*ut,Ie=-.21*ut,se=.027*ut):(ge-=.21*xe,Ie=-.29,_e=.13+.072*xe,se=.046*xe));let ie=un(a-.13);Z&&(Y=o*(Q?.09:.55)+.113*l,se=.072*ie,he=.033*un(a*2-.42)-.012,_e=-.057*un(a-.36),Ie=-.069*l+o*(Q?.27:-.093),ge+=.034*nt(a*2-.62)),re&&(Y=o*(.19+.21*pe),o<0?(he-=.26*de,ee=.39*de,se=.27*de-.09*Re,ge+=.23*de-.14*pe,Ie=-.25*pe+.43*Re,_e=.18*de-.23*Re):(he-=.088*pe,ee=.08*pe,se=-.149*pe+.06*de,ge+=.18*pe,Ie+=.37*pe,_e-=.12*pe)),Pe&&(he-=.218*Pe,ee=-.09*Pe,Y=o*(.25-.17*Fe),ge+=.146*Pe-.46*U-.36*ot+.068*Fe,Ie+=o*(.18*Pe-.11*Fe),_e+=o*(.13*U-.21*Fe),se+=o*(.074*U-.085*Fe)),e==="rosy"&&(Ie-=o*.72*Ne,_e+=o*.3*Ne,ge+=.28*Ne,se+=o*.108*Ne,he-=.064*Ne),ve&&(ge+=(o>0?.366:.214)*ve,_e+=o*.27*ve+.051*ve*nt(6*a),Y-=o*.13*ve);let J=e==="catch",be=J?z(t/.52):0,le=J?z((t-.56)/.44):0,Te=be-.87*le;J&&(ge=-.12-.33*Te+.42*le,_e=o*(.1-.22*be+.21*le),Y=o*(.34+.18*be-.23*le),he+=.112*Te-.04*le,se=-o*.092*Te),Qe&&(Ie+=o*.42*nt(a-.3)*Qe,ge-=.391*Qe,se-=o*.116*Qe,he+=.062*Qe),Ae&&(ge-=.215*Ae,_e+=.17*o*Ae,Y+=o*.22*Ae,he+=.082*Ae),I&&(Y=-.32+.07*l,ee=-.11+.055*un(a*2),ge=.13-.12*un(a*2-.47),Ie=-.16,_e=-.13*un(a-.31),he-=.022),e==="offer"&&(Y=o*(.43+.3*t),ge=.154-.312*t,Ie=o*.16,_e=-o*(.055+.149*t),ee=.06*t,he+=.044*t,se=-o*.064*t),w&&(Y=.33+.61*t,Ie=.44*t,ge=-.04-.19*t,_e=-.24*t,se=-.215*t,ee=.08*t,he=.071*t),K&&(Y=-.41-.36*t,Ie=-.24*t,ge=.096-.26*t,_e=.231*t,se=.134*t,ee=.12*t,he=.028*t),h&&(ge+=.48*h,_e+=.15*o*h,ee=.11*h,he-=.1*h),e==="jump"&&(he=.36*G,ge-=.16*G,se=o*.115*l),D&&(ee=D*1.26,ge=-.27*D,se=-o*.75*D,Y+=o*.56*D),e==="clap"&&(ge=-.13+.096*k,he=.075*k,Y=.17*o,se=.043*o*l),e==="listen"&&(_e=-o*(.2+.035*l),ge=-.19),O&&(Y=.23*o,ge=.047+.08*l,se=.014*l),C&&(Y=-.86-.16*R,Ie=-.13,ge=.16-.145*R,se=.043*(1-R),he+=.05*R);let Me=e==="scoop",oe=e==="direct",Se=e==="study",De=Me?nt(kt*z(t/.82)):0,Ce=Me?z((t-.37)/.63):1,ue=oe?nt(kt*t)**2:0,ae=Se||e==="lookPrint";if((Me||oe)&&(Y=-.55-.19*Ce+.36*ue,ge=.38*(1-Ce)+.22*De-.13*ue,_e=-.12*De+.17*ue,ee=.11*De,he-=.13*De,Ie=-.24*ue),ae&&(Y=o*(.42+.32*t),ge=.17+.29*t+.038*nt(i*4),Ie=o*.16,_e=-o*(.09+.15*t),ee=.044*t,se=-o*.075*t),n.mini&&(n.mini.visible=C||Me||oe,n.mini.position.set(oe?.088*ue:0,.844+R*.486-(1-Ce)*.482+.12*De,.662),n.mini.rotation.set(-.085*(1-R),-.16,.16*ue-.134*De),n.mini.scale.setScalar(.229)),(b||M||A)&&(_e=o*((b?.34:M?-.31:.28)+.068*l),ge=A?.25+.051*l:-.06-.045*l,Y=o*(M?.43:A?.58:.38),Ie=o*(A?.25:.29),se=o*(M?-.114:.058)+.025*l,M&&(he+=.06+.03*l)),_&&(he-=.088*_,ge+=.33*_,ee=.034*_,_e=o*(.05*_-.03),se=.024*nt(t*kt*3)),T&&(se=.132*l,_e=.14*l,he=.067*el(l),Y+=o*.23*un(a)),S&&(ge=-.147*t,_e=-.22*o*(1-t),he=.042*t),e==="gaze"&&(ge=-.33+.073*l,Ie=o*.47,_e=-.12*o),e==="secret"){let H=z((t-.31)/.64);ge-=.54*H,Ie*=1-H,_e=-.083*o}if(y){let H=o<0?nt(kt*z((t-.29)/.18))+.58*nt(kt*z((t-.494)/.13)):0;Y=lt(Y,o===1?.92:.014,y),Ie=lt(Ie,o===1?.41:.11,y),ge=lt(ge,o===1?-.23+.079*nt(a*3):-.065+.212*H,y),_e=lt(_e,o===1?-.125:.238+.045*l,y),he+=v*(.157+.028*l),se=-o*(.073+.034*H)*y}if(g&&(Y=lt(Y,o*(1.07-.22*m),g),Ie=lt(Ie,-o*(.65-.14*m),g),ge=lt(ge,-.065-.412*m+.045*c+.107*Fe,g),_e=lt(_e,-o*(.133+.065*Fe),g),se=-o*.043*g+.023*nt(i*1.42),he+=(.038+.037*m)*g),r.Head.position.set(0,1.015,0),u){let H=o>0,X=nt(i*1.42+(H?0:.47));Y=o*(H?.64-.21*f:.72+.245*d-.114*p),ee=-.078+.11*p,ge=H?-.13+.225*f+.08*p:-.18+.29*f+.09*p,Ie=H?-.33+.06*f:.35-.09*f+.55*p,_e=H?-.13-.403*f+.04*p:.09+.22*p,r.Head.position.y+=H?-.21*f-.045*p:.039*f-.057*p,r.Head.position.z+=H?.081*f:-.025*f,se=H?.017-.034*f:.014+.023*p,he=.012*X-.177+(H?-.114*f:.042*f),ge+=.018*X}n.root.rotation.set(ee,Y,se,"ZXY"),n.model.position.y=-1+he,r.Head.rotation.set(ge,Ie,_e,"YXZ");let F=He&&o>0&&xe>.4||Fe>.62||U>.34||ot>.6||Ne>.74,ce=x>.78||P||F||e==="blink"&&t>.49||s.blink>.86,ye=u||w||I||K?0:s.focus??0;r.Head.rotation.y+=ye*.298*s.hx,r.Head.rotation.x+=ye*.224*s.hy;for(let H of[-1,1]){let X=H<0?r.EyeL:r.EyeR,te=ye*(.037*s.x-H*.003);X.position.set(H*.279+te,.422-.028*ye*s.y,.482-.38*H*te),X.scale.y=on(.08,1-on(x,s.blink||0)),X.visible=!ce;let fe=H<0?r.EarL:r.EarR;fe&&(fe.rotation.z=H*(.045*c+(.17*ve-.23*h)-.23*(H<0?s.left:s.right)))}if(r.Ribbon&&(r.Ribbon.rotation.z=(o>0?ut*.32-xe*.33+.18*xe*nt(a*3):0)+ve*(o*.26*nt(a*3-.9)+.154)+.033*c+(Z?.073*nt(a-.43):0),r.Ribbon.rotation.x=ve*.24),r.Flush){let H=on(Ne,A?.68:0,s.heat||0);r.Flush.scale.setScalar(1),r.Flush.position.z=.352+.055*H,r.Flush.visible=H>.09}r.Smile&&(r.Smile.visible=h<.36,r.Smile.scale.y=v?1+.32*l:.98+.41*U,r.Pout.visible=h>=.36,r.Pout.scale.setScalar(1),r.Lids.visible=ce,r.Lids.scale.setScalar(1),r.BrowL.rotation.z=.52*h-.17*Qe+.25*de,r.BrowR.rotation.z=-.52*h+.12*Ae-.25*de);for(let H of[-1,1]){let X=r[H===1?"ArmR":"ArmL"],te=r[H===1?"LegR":"LegL"],fe=H===o;X.scale.setScalar(1),X.position.x=H*.356,X.position.z=0,X.position.y=.906+.19*_+.085*R;let Ge=H*(o===1?.621:.58)*l;if(te.rotation.set(Z?Ge:G*(.32+H*.33)-.42*D,.04*H,Z?0:H*(.02+.22*G)),te.position.y=.464-.036*h,Z){let et=un(Ge),Ke=nt(Ge),yn=.285*et+.111*Ke+Math.hypot(.179*et,.234*Ke),Qt=on(0,-H*un(a));te.position.y=yn-he-.232*H*nt(se)+.109*Qt*Qt}if(X.rotation.set(Z?-.12-H*.64*nt(a-.18):-.195+.051*c,0,H*(.13+.058*c)),J&&(fe?(X.position.y+=.156*Te,Xe(X,H,H*(.48+.269*Te-.259*le),.68+.714*Te+.203*le,.25+.047*Te+.319*le)):(Xe(X,H,H*(.42+.251*Te-.292*le),.69+.097*Te+.257*le,.244+.297*le),te.rotation.x+=.65*Te,te.position.y+=.048*Te)),I&&Xe(X,H,H*.318,.777+.064*un(a*2-.1)-.056*H,.498),w&&(fe?Xe(X,H,.49-.035*t,.597+.713*t,.255+.092*t):Xe(X,H,-.49-.206*t,.588+.269*t,.164),fe||(te.rotation.x=.72*t,te.position.y+=.07*t)),e==="offer"&&(fe?Xe(X,H,H*(.39+.213*t),.728+.217*t,.391):Xe(X,H,H*(.25-.156*t),.706+.146*t,.508)),K&&Xe(X,H,H*(.32-.14*t),.824+(.226-.129*H)*t,.485+.074*t),Q&&fe&&Xe(X,H,H*.765,.81-he+.026*un(2*a),.235),re&&(te.position.y+=o>0?.083*pe:.125*de,fe?Xe(X,H,H*(.489+.221*pe),.633+(.26-.19*de)*pe-he,.268):o<0?(Xe(X,H,.573+.14*de,.617+.582*de,.245),te.rotation.x=.81*de,te.position.y+=.086*de):X.rotation.z-=.77*pe),Pe&&(te.rotation.x=-1.29*Pe,te.rotation.y=H*.354*Pe,te.position.y-=.043*Pe,Xe(X,H,H*(.542+.086*ot),.612+.811*ot,.302-.135*ot),U&&fe&&Xe(X,H,H*(.542-.413*U),.612+.481*U,.302+.261*U),Fe&&fe&&Xe(X,H,H*.568,.625+Fe*.166,.443)),e==="rosy"&&Xe(X,H,H*(.489-.193*Ne),.632+.507*Ne,.23+.235*Ne),e==="tidy"&&fe&&(o>0?(X.position.y+=.256*ve,X.position.z+=.298*ve,Xe(X,H,.496-.041*ve,.607+(.83+.037*nt(a*3))*ve,.168+.139*ve)):Xe(X,H,-.504+.38*ve,.632+.328*ve,.17+.334*ve)),He&&fe&&(o<0?(X.position.y+=.086*xe,X.position.z+=.392*xe,Xe(X,H,-.535-.184*xe,.653+.664*xe,.225+.122*xe)):Xe(X,H,.524-.29*ut,.631+.416*ut,.175+.29*ut)),Qe&&fe&&Xe(X,H,H*(.497+.153*Qe),.621+.727*Qe,.201+.1*Qe),Ae&&Xe(X,H,H*(.498+.115*Ae),.628+Ae*(fe?.443:.161),.217+.164*Ae),N&&(X.rotation.x-=.066*l),h&&X.rotation.set(.09*h,0,-H*.32*h),e==="wave"&&fe&&X.rotation.set(-.45,0,H*(2.02+.46*l)),e==="jump"&&Xe(X,H,H*(.685+.041*G),.78+.454*G,.24+.069*G),e==="dive"&&X.rotation.set(-.76,0,H*(1.25+t)),e==="clap"&&Xe(X,H,H*lt(.5,.125,k),.841+.062*k,.44),e==="listen"&&fe&&Xe(X,H,H*.619,1.21,.15),Me&&Xe(X,H,H*.322,.523+.305*Ce-.082*De,.484),oe&&(fe?Xe(X,H,-.31-.49*ue,.83+.36*ue+.12*ue*nt(a*2),.55-.34*ue):Xe(X,H,.359+.083*ue,.83,.596)),ae&&(fe?Xe(X,H,H*(.44+.17*t),.779+.108*t,.401):Se?Xe(X,H,.16,.753,.499):X.rotation.z=H*(.26+t*.34)),C&&Xe(X,H,H*.366,.83+.382*R,.582),_&&(Xe(X,H,H*(.51+.042*_),.64+.91*_,.19+.03*_),X.scale.multiplyScalar(1+.096*_)),b&&Xe(X,H,H*.348,1.17+.045*l,.415),M&&(fe?Xe(X,H,H*.68,1.32+.048*l,.224):(Xe(X,H,H*.698,.928+.042*l,.216),te.rotation.x=.874+.141*l,te.position.y+=.081)),A&&Xe(X,H,H*.206,1.104+.042*l,.463),T&&(Xe(X,H,H*.65,.826+H*.252*l,.206),te.position.y+=.069*on(0,H*l)),S&&fe&&Xe(X,H,H*(.144+.437*t),1.126+.161*t,.457-.118*t),e==="gaze"&&fe&&Xe(X,H,H*.689,1.286+.067*l,.187),O&&Xe(X,H,H*.338,.707,.47),y&&o===1&&!fe&&Xe(X,H,-.31,1.13,.522),y&&o===-1&&fe&&Xe(X,H,-.57,1.18,.234),u)if(o<0&&!fe){let et=nt(kt*d);X.position.z=.08+.49*d,X.position.y+=.015*d,Xe(X,H,.33-.176*d,.69-.006*d+.16*et,.49-.061*d)}else fe?Xe(X,H,H*.53,.78+.164*f,.53):Xe(X,H,-.27+.137*f,.742-.068*p,.555);if(g){let et=!fe;X.position.z=.084*g;let Ke=et?o>0?.925:.73:.95;Xe(X,H,H*(et?.185:.49),lt(.58,Ke,g),lt(.2,et?.564:.51,g))}}n.hat&&(n.hat.visible=n.kitchen,n.hat.scale.setScalar(z(n.hatAge/.59)),n.hat.position.y=.932+.78*(1-z(n.hatAge/.59)),n.icing&&(n.icing.visible=n.fed)),n.dish&&(n.dish.visible=O,n.dish.position.set(0,.744,.696),n.dish.rotation.x=.197),e==="taste"&&$g(n,t*Xi,i)}function X0(n,e,t){let i=e.cast?.[n.name]||{action:"idle",u:0};if(n.kitchen=e.chapter==="cake",n.hatAge=e.age,n.fed=n.name==="mochi"?e.friends?.mochiCream:e.friends?.cream,n.icing){let r=i.action==="taste"?ps(i.u*Xi,n.name==="mochi").cream:1;n.icing.scale.setScalar(on(.001,r))}n.inverse??=new Nt;let s=n.inverse.copy(n.root.quaternion);if(n.lastAct!==i.action){if(n.transition=null,n.lastAct&&!e.reduced&&i.action!=="dive"){let r=["Head","ArmL","ArmR","LegL","LegR"].map(o=>{let a=n.node[o];return{joint:a,q:a.quaternion.clone(),y:a.position.y,z:a.position.z,size:a.scale.x}});n.transition={parts:r,start:t,lift:n.model.position.y,duration:i.action==="ears"?.065:["shoot","walk","together"].includes(i.action)?.14:["sit","nestle","yawn","stretch"].includes(n.lastAct)?.43:.26}}n.lastAct=i.action}if(TS(n,i.action,i.u,t,i.look),n.transition){let{parts:r,start:o,duration:a}=n.transition,l=z((t-o)/a);if(n.model.position.y=lt(n.transition.lift,n.model.position.y,l),l>=1)n.transition=null;else for(let{joint:c,q:h,y:u,z:f,size:d}of r)c.quaternion.slerp(h,1-l),c.position.y=lt(u,c.position.y,l),c.position.z=lt(f,c.position.z,l),c.scale.setScalar(lt(d,c.scale.x,l))}if(i.face&&i.action==="walk"&&(n.root.rotation.y*=i.face),!e.reduced&&n.tick!=null){let r=Math.exp(-14*on(0,t-n.tick));n.root.quaternion.slerp(s,r)}if(n.tick=t,i.depth&&(n.root.position.z=i.depth*n.width),i.contact){let r=n.name==="mochi"?1:-1,{dx:o,dy:a,amount:l}=i.contact,c=r===1?n.node.ArmR:n.node.ArmL,h=n.holdQ??=new Nt;h.copy(c.quaternion);let u=c.scale.x,f=n.holdV??=new V;f.set(o,a,.282-(i.depth||0)*2.42).applyQuaternion(n.inverse.copy(n.root.quaternion).invert()),Xe(c,r,f.x,f.y-n.model.position.y,f.z),c.quaternion.slerp(h,1-l),c.scale.setScalar(lt(u,c.scale.x,l))}n.dish&&i.action!=="taste"&&n.dish.scale.setScalar(i.tray??1)}var AS={portrait:["clap","kiss","star","sway","wave","cheeks"],balloons:["gaze","listen","sway","cheeks"],cake:["gaze","clap","listen","cheeks"],lit:["listen","shy","gaze"],happy:["wave","star","kiss","clap"]};function ES(n,e,t,i){if(n.routine!==e||!n.bag.length){n.routine=e;let o=n.side===1?["tidy","watch","rosy"]:["proud","listen","tidy"];n.bag=[...new Set([...AS[e],...o])]}let s=n.bag.filter(o=>o!==n.gesture&&o!==i);s.length||(s=n.bag.filter(o=>o!==n.gesture)),s.length||(s=n.bag);let r=s[Math.floor(Math.random()*s.length)];n.bag.splice(n.bag.indexOf(r),1),n.gesture=r,n.since=t,n.span=e==="happy"?1.38:2.15+Math.random()*1.45}function CS(n,e){let t=e-n.since;return["watch","rosy","tidy","proud"].includes(n.gesture)?Lo(t/n.span):n.gesture==="kiss"?z(t/.96):n.gesture==="shy"?z(t/.76):t*(n.gesture==="clap"?2.16:n.gesture==="wave"?1.35:.61)%1}function q0(n,e,t){let i=e.map((d,p)=>({el:d,side:p?-1:1,name:d.dataset.art,travel:p*.39})),s=n.cast={},r=n.friends??=Eh(),o="",a=0,l=0,c={},h=0;for(let[d,p]of Object.entries(vu))c[d]=h,h+=p;let u=Math.ceil(h/bu),f=d=>{let p=d.getBoundingClientRect();return[p.left+p.width/2,p.top+p.height/2]};return d=>{let p=innerWidth,x=innerHeight,g=p<650||p/x<.93,m=n.elapsed,y=n.chapter,v=n.crossing,_=v?.weight||0,b=o!==y;if(b){o=y,a=m;for(let xe of i)xe.from=_>.95?null:xe.end||null}let M=n.reduced?99:m-a;n.sceneAge=M;let A=S0(n,b),C=A>=0&&A<=1,S=m-r.lastInput,T=(m-(r.helpAt??-100))/2.87,R=T>=0&&T<1,P=z(T/.24)*(1-z((T-.82)/.18)),N=v&&v.index>=2,B=y==="lock",O=y==="wish",D=y==="finale",G=y==="cake",k=O||D,Y=D&&n.goodnight!=null,ee=k?f(O?t.secret:t.embrace):B?f(t.lock):null,se=["portrait","snapshot","balloons"].includes(y)?t.booth?.getBoundingClientRect():null,he=y==="balloons"&&n.sky&&t.wishStage?.getBoundingClientRect(),ge=y==="portrait"&&t.garden?.getBoundingClientRect(),Ie=ge&&(n.reduced||M>3.06&&M<10.65)&&_<.23,_e=z((M-3.08)/2.96),Q=n.reduced?.74:z((M-6.07)/1.72),re=nt(kt*_e)*nt(_e*kt*7),de=se&&t.photoStage?.getBoundingClientRect(),pe=y==="snapshot"&&se?E0(se,p,x):null;de?.height&&pe&&(pe.size=St(p*.305,de.height*.91,166),pe.y=de.top+de.height/2);let Re=pe&&M>1.2&&_<.03&&el(n.walk)<.09;l=n.reduced?+!!Re:Lo(l+d*(Re?2.45:-4.6));let Pe=n.camera||{step:"idle",shot:0},At=pe&&(Pe.step==="focus"||Pe.step==="printing"||Pe.step==="ready"&&Pe.t<dr),U=O&&t.secret?.id==="secret"?t.secret.getBoundingClientRect():null,ot=G?f(t.cake):null,Fe=G&&n.phase==="served"&&n.shareTime!=null,Ne=Fe?ps(n.shareTime,!0).gather:0,ve=n.farewell??0,Qe=D?z((M-1.12)/1.27):z((M-.15)/1.26),Ae=D?1.82:O?1.37:1.04,He=z(M/(O&&(!r.stumbles||C)?.91:Ae)),ut=M<Ae&&(!D||M>.29);for(let xe of i){let{el:I,side:w,name:K}=xe,Z=he?St(p*.247,he.height*.94,156):ge?St(p*.294,ge.height*1.08,168):pe?pe.size:k?St(p*.34,x*(O?.18:.165),185):g?St(p*(B?.286:G?.303:.266),x*(B?.16:.154)):St(p*.195,x*(G?.255:.236),262);U?.width&&(Z=U.width*.374);let ie=Z,J,be;b&&(xe.routine=null,xe.movingUntil=0);let le=g?Z*.471:Lo((p-620)/1100)*p*.14+Z*.63,Te=x-Z*(g?.563:.659)-(g?4:10);J=w===1?le:p-le,be=Te;let Me=J,oe=be;if(!g&&!k?(y==="portrait"&&(Me+=w*p*.036,oe-=x*.107),y==="balloons"&&(Me-=w*p*.032,oe-=x*.04)):k||(y==="portrait"&&(Me+=w*p*.027,oe-=x*.01),y==="balloons"&&(oe-=x*.043)),B){let Be=t.lock.offsetWidth,bt=St(p*.5-Z*.48,Be*.43+Z*.61);Me=p*.5-w*bt,oe=ee[1]+Be*.29}let Se=pe&&f0(Pe,w,n.reduced);if(pe&&(Me=se.left+se.width*.5-w*(de?.height?Se.distance*Z:pe.offset),oe=pe.y),G){let Be=g?p*.37:St(p*.369,t.cake.offsetWidth*.537+Z*.48);Me=p*.5-w*Be,oe=g?St(Te-4,ot[1]+t.cake.offsetWidth*.45):St(Te-9,ot[1]+x*.122),Fe&&(Z=lt(Z,St(t.cake.offsetWidth*.344,p*.336),Ne),Me=lt(Me,ot[0]-w*.293*Z,Ne),oe=lt(oe,ot[1]+t.cake.offsetWidth*.315,Ne))}if(k){let Be=lt(.47,.236,Qe),bt=lt(.816,.268,Qe)+.037*ve;D?bt=Y?.296-.015*z(n.goodnight/.35):lt(Be,.315,P):(C||!r.stumbles&&!ve&&!n.reduced)&&(bt=.305),Me=ee[0]-w*Z*bt,oe=U?.width?U.top+U.width*.198:ee[1]+(O?.148:0)*Z}if(ge){let Be=w<0?_e:z((M-4.52)/1.67),bt=St(p*.5-Z*.46,Z*(w<0?1.51:.82)),an=lt(bt,Z*.417,Be)+Z*.18*z((M-10.65)/1.1);Me=p*.5-w*an,oe=ge.top+ge.height*.49+(w<0?Z*.048*re:0)}let De=y==="balloons"&&G0(n.sky,w);if(he){let Be=he,bt=St(p*.5-Z*.53,Z*1.65);if(Me=p*.5-w*bt,oe=Be.top+Be.height*.52,De?.follow){let an=t.wishStage.querySelector("button:not([hidden])"),yu=bt-Z*.5-(an?.offsetWidth||150)*.5-5;Me-=St(Z*.46,on(0,yu))*De.follow,oe-=Z*.08*De.follow}}B&&b&&(xe.from={x:w===1?-Z*.13:p+Z*.13,y:oe+Z*.085,width:Z}),D&&b&&!v&&(xe.from={x:ee[0]-w*Z*.84,y:ee[1],width:Z*.95}),xe.from||(xe.from={x:Me,y:oe,width:Z});let Ce=He;D&&(Ce=z((M-.32)/1.43)),y==="portrait"&&n.unlockFlight&&(Ce=z(M/.849),xe.from={x:p*.5-w*Z*.21,y:x*.28,width:Z*.02}),J=lt(xe.from.x,Me,Ce),be=lt(xe.from.y,oe,Ce)-nt(kt*Ce)*Z*(B?.045:k?.098:g?.56:.41),ie=lt(xe.from.width,Z,Ce);let ue=n.reduced?0:m,ae="idle",F=ue*.32%1,ce=0,ye=m-(n.sadAt??-99),H=n.opening,X=m<n.cheer;if(v){let Be=St(p*.254,x*.158,170),bt=St(p*.365,Be*.93+v.size*.42),an=p*.5-w*(N?Be*.308:bt);J=lt(J,an,_),be=lt(be,v.y+Be*(.07+.106*nt(kt*v.progress*2)),_),ie=lt(ie,Be,_)}let te=!n.reduced&&!B&&(el(n.walk)>.085||ut&&xe.end&&_<.28);te&&(xe.movingUntil=m+.17);let fe=!n.reduced&&m<(xe.movingUntil||0);if(B&&n.lockCue){let Be=n.lockCue,bt=m0(Be,w,p,ee,t.lock.offsetWidth,Z,H);J=bt.x,be=bt.y,ie=bt.width,H>0?H>=2.55?(ae="dive",F=z((H-2.55)/.86)):H>=1.86?(ae="jump",F=Lo((H-1.86)/.69)):w<0?(ae="turn",F=Be.reach*(1-.23*Be.turn)):(ae="listen",F=H*.51):ye<2.05?(ae="sad",F=z(ye/.29)*(1-z((ye-1.56)/.49))):Be.walk<1?(ae=w>0?"walk":"haul",F=Be.walk*(w>0?2.32:1.75)%1):w>0&&Be.peek>0?(ae="peek",F=Be.peek):w<0&&(ae="turn",F=n.reduced?.15:.13+.105*nt(ue*1.89))}else if(_>.23&&!ve)if(te||fe)ae=N&&_>.86?"together":"walk";else{let Be=(m+(w<0?2.1:0))%4.2;ae=Be<1.22?"wave":"listen",F=Be<1.22?Be/1.22*2%1:ue*.62%1}else if(Y)ae="sleep",F=n.goodnight;else if(C)ae="rescue",F=A;else if(O&&M>1.21)ae=ve?"secret":"whisper",F=ve||ue*.236%1,ve>.65&&(be-=nt((ve-.65)/.35*kt)*Z*.07);else if(R)ae="help",F=T;else if(D&&M>1.77){ae="hug";let Be=M-3.65-(w>0?0:.36);F=Be<=0?z((M-1.77)/1.72):1-.25*(.5-.5*un(Be*1.15))}else if(Fe)ae="taste",F=Lo(n.shareTime/Xi),ce=ps(n.shareTime,w>0).plate;else if(G&&["ready","dragging","cutting","served"].includes(n.phase))ce=n.reduced?1:z((m-(n.trayAt??0))/.45),ae="carry",F=ue*.41%1;else if(De)ae=De.action,F=De.u;else if(y==="balloons"&&!n.sky&&m-n.popTime<1.01){let Be=m-n.popTime-(w===1?0:.052);ae="ears",F=z(Be/.136)*(1-z((Be-(w===1?.54:.45))/.408))}else if(pe&&(At||Pe.prep>.38&&Pe.prep<xs||!te&&!fe))ae=Se.action,F=Se.u,w<0&&I.style.setProperty("--snap",String(Pe.flash||0));else if(Ie&&w<0&&M<6.04)ae="haul",F=_e*3.5%1;else if(Ie&&w>0&&M<6.22)ae="watch",F=z((M-3.12)/1.3)*(.87+.13*un(ue*4));else if(Ie&&w<0&&M>=8.16&&!n.reduced)ae="rosy",F=z((M-8.16)/.73)*(1-z((M-10.13)/.52));else if(Ie)ae="offer",F=w<0?z((M-6.04)/.86)*(1-z((M-7.6)/.56)):z((M-6.22)/1.11)*(1-.71*z((M-7.67)/.86));else if(te||fe||B&&ut&&xe.end)ae="walk";else if(y==="portrait"&&M<3.06&&!X)ae="clap",F=(ue*2.19+(w<0?.16:0))%1;else if(!k&&(X||G||y==="balloons"||y==="portrait")){let Be=X?"happy":G&&n.phase==="lit"?"lit":y;(xe.routine!==Be||!n.reduced&&m>=xe.since+xe.span)&&ES(xe,Be,m,i[w===1?1:0].gesture),ae=xe.gesture,F=CS(xe,m)}if(!Y&&!De&&!Ie&&!n.reduced&&!H&&ye>=2.05&&!ve&&!At&&!C&&!(G&&n.phase!=="lit")&&!(pe&&Pe.step==="printing")&&ae!=="ears"&&ae!=="walk"&&ae!=="together"&&ae!=="dive"&&(!B||n.lockCue?.ready===1)){let Be=w===1?0:1,bt=!k&&!pe&&!v&&!(B&&w<0)?w0(n,Be):null,an=!O&&!X&&!(B&&w<0)?T0(S,Be,D&&!v):null;(bt||an&&!(D&&an.action==="sit"))&&({action:ae,u:F}=bt||an)}if(!B&&ae==="walk"&&!pe&&(J+=w*nt(kt*Ce)*Z*(1-_)*(k?.048:.165)),!k&&!B&&!n.reduced&&!pe&&(be+=Z*.19*n.walk*(1-_)),!B&&!n.unlockFlight&&!n.reduced&&xe.end&&!ve){let Be=Math.hypot(J-xe.end.x,be-xe.end.y),bt=se&&se.top<x&&se.top+se.width*1.2>0,an=St(1-Math.exp(-16*d),x*(bt?.87:1.21)*d/on(1,Be));J=lt(xe.end.x,J,an),be=lt(xe.end.y,be,an),ie=lt(xe.end.width,ie,an)}if(!B&&!n.unlockFlight&&(be=on(.5*ie+5,St(x-.49*ie-4,be)),J=on(.408*ie,St(p-.408*ie,J))),se){if(pe&&l>0){let bt=on(-x*d,St(x*d,pe.y-be));be=on(ie*.5+5,St(x-ie*.5-5,be+bt*z(l)))}let Be=C0(se,p,x,w,J,be,ie,z(l),de);J=Be.x,be=Be.y,ie=Be.width}if((ae==="walk"||ae==="together")&&!B&&!(pe&&At&&_<.23)){let Be=xe.end?Math.hypot(J-xe.end.x,be-xe.end.y):0;te?xe.travel+=St(d*(w===1?2.06:1.98),d*.34+Be/on(ie,1)*1.32):xe.travel+=((Math.ceil(xe.travel*2-.5)+.5)/2-xe.travel)*St(1,d*21),F=xe.travel%1}n.reduced&&ae!=="taste"&&(F=["sleep","hug","sad","shoot","ears"].includes(ae)?1:.5),ae!=="walk"||k||B||_>.2?xe.face=1:xe.end&&el(J-xe.end.x)>.36&&(xe.face=(J-xe.end.x)*w<0?-1:1);let et=xe.face||1;xe.end={x:J,y:be,width:ie},s[K]={action:ae,u:F,face:et,tray:ce,x:J,y:be,width:ie,depth:k?(w===1?.03:-.03)*(1-P):B?1.12-(w<0?.6*(n.lockCue?.reach||0):0):0};let Ke=A0(n,xe,s[K],d);s[K].look=Ke;let yn=Ke.blink>.38&&ae==="idle",Qt=yn?"blink":ae,Rr=Qt==="taste",ri=ae==="hug"||ae==="nestle",Ls=ae==="whisper"||ae==="secret"||ri,Ko=ae==="sleep"?Math.round(19*F):ri?ae==="hug"?20+Math.round(9*F):30+Math.round(4*F):Ls?ae==="secret"?13+Math.round(6*F):Math.round(12*F):Rr?Math.round(F*(Xf-1)):c[Qt]+Math.round((yn?Ke.blink:F)*(vu[Qt]-1)),Jo=(w>0?r.mochiCream:r.cream)?"yes":"no";if(I.dataset.cream!==Jo&&(I.dataset.cream=Jo),!I.classList?.contains("live")){let Be=ae==="idle"||ae==="sit"?Ke.hx*Ke.focus*-4:0;I.style.setProperty("--tiltHead",Be+"deg")}let es=ae==="sleep"||Ls?5:Rr?8:bu,$o=ae==="sleep"?4:Ls?7:Rr?Xf/8:u;I.style.setProperty("--poseX",Ko%es/(es-1)*100+"%"),I.style.setProperty("--poseY",Math.floor(Ko/es)/($o-1)*100+"%"),I.style.setProperty("--rows",$o),I.style.setProperty("--face",String(et)),I.style.setProperty("--tray",String(ce)),I.style.width=ie+"px",I.style.transform="translate3d("+(J-ie/2)+"px,"+(be-ie/2)+"px,0)",I.dataset.act!==ae&&(I.dataset.act=ae)}if(t.print){let xe=pe&&_<.05&&Pe.step==="printing"&&Pe.t>1.48&&Pe.t<4.1&&!Pe.failed;if(t.print.hidden=!xe,xe){let I=d0(Pe,s.mochi,s.cocoa);t.print.style.width=I.width+"px",t.print.style.transform="translate3d("+I.x+"px,"+I.y+"px,0) translate(-50%,-50%) rotate("+I.angle+"rad)"}}n.gift=null,Ie&&(n.gift=RS(s,M,Q,re,_,n.reduced)),IS(s,A);for(let xe of i){let I=xe.side===1?p*.5-xe.end.x:xe.end.x-p*.5;xe.el.style.setProperty("--overlap",100*Lo(.5-I/on(1,xe.end.width))+"%")}t.pair.dataset.mood=_>.23?"":Y?"sleep":O&&!C&&M>1.22&&!ve?"whisper":D&&M>2.23?"hug":"",y==="portrait"&&M>1&&(n.unlockFlight=!1),y!=="portrait"&&!B&&(n.unlockFlight=!1)}}function RS(n,e,t,i,s,r){let{cocoa:o,mochi:a}=n,l=o.width,c=nt(t*kt),h=r?1:z((e-3.06)/.53)*(1-z((e-9.88)/.77))*(1-z(s/.23));return{size:l*.525*h,x:lt(o.x-l*.264,a.x+l*.264,t),y:lt(o.y,a.y,t)+l*(.165-.079*c-.02*i),angle:-.49+.97*t+.153*i}}function IS(n,e){let t=n.mochi.action==="rescue",i=n.mochi,s=n.cocoa;if(i.action===s.action&&["together","rescue"].includes(i.action)){let r=i.action==="together"?1:z((e-.14)/.2)*(1-z((e-.74)/.21)),o=(i.x+s.x)/2,a=(i.y+s.y)/2+i.width*(.072+(t?.069*nt(kt*e):.017*un(i.u*4*kt)));for(let l of[i,s]){let c=(o-l.x)*2.42/l.width,h=(l.y-a)*2.42/l.width;l.contact={dx:c,dy:h,amount:r*z((.95-el(c))/.14)}}}}var{sin:gr,cos:PS,min:xr,max:LS,abs:EE,PI:fd}=Math;function DS(n,e,t,i,s){let r=1-n/i,o=z((r-.115)/.245)*z((.885-r)/.245);return o?{index:s,y:n,weight:o,progress:r,size:xr(198,t*.419,i*.205,LS(69,e*.988))}:null}function NS(n,e,t,i,s){let{progress:r,size:o,index:a}=e,l=z((r-.135)/.322),c=z((r-.546)/.331),h=[329,2,22,300,340][a],u=n.canvas.width/i;if(n.setTransform(u,0,0,u,0,0),n.clearRect(0,0,i,s),n.translate(i/2,s/2),a>=2){n.translate((a===3?-1:1)*i*.318,0);let p=xr(.81,i*.278/o);n.scale(p,p)}n.save(),n.globalAlpha=e.weight*(1-.95*c);let f=xr(i*.435,o*2.06);for(let p of[-1,1]){n.save(),n.scale(p,1);let x=g=>o*(.062+.113*gr(6*g+t*.57)*gr(fd*g));n.lineWidth=1.5,n.strokeStyle="#b87641ba",n.beginPath();for(let g=0;g<=44;g++){let m=g/44*l;n.lineTo(f*m,x(m))}n.stroke();for(let g=0;g<7;g++){let m=.24+g*.107,y=z((l-m)*5.9);if(!y)continue;let v=xr(o*.21,f*.16)*y;n.save(),n.translate(f*m,x(m)),n.rotate((g%2?1:-1)*(.69+.19*gr(t*1.2+g*1.7)));let _=n.createLinearGradient(0,0,v,.21*v);_.addColorStop(0,"#a66c37"),_.addColorStop(.52,"#f8c677"),_.addColorStop(1,"#fff8ce"),n.fillStyle=_,n.beginPath(),n.moveTo(0,0),n.quadraticCurveTo(.42*v,-.42*v,v,0),n.quadraticCurveTo(.47*v,.38*v,0,0),n.fill(),n.restore()}n.restore()}n.restore(),n.save(),n.globalAlpha=e.weight;let d=o/400*(1+.027*gr(t*1.92));n.scale(d,d),pr(n,l,t,!1,{scatter:c,hue:h}),n.restore();for(let p=0;p<16;p++){let x=(p*.618+t*.14)%1,g=p*2.4+gr(t*.75+p)*.18;n.globalAlpha=e.weight*.78*gr(x*fd),n.fillStyle="#fffee2",n.beginPath(),n.arc(PS(g)*(.36+x*.83)*o,gr(g)*.27*o-x*o*.23,1.15+p%3*.48,0,fd*2),n.fill()}n.globalAlpha=1}function Y0(n,e,t){let i=e.getContext("2d"),s=-1;function r(){let a=innerHeight,l=innerWidth;if(n.crossing=null,!(n.chapter==="lock"||n.reduced))for(let c=1;c<t.length;c++){let h=t[c],u=t[c-1],f=h.getBoundingClientRect().top;if(f<a*.055||f>a*.945)continue;let p=(u.querySelector(".next:not([hidden])")||u.querySelector(".actions")||u.lastElementChild).getBoundingClientRect().bottom,x=h.firstElementChild.getBoundingClientRect().top,g=x-p;if(g>32&&(n.crossing=DS((x+p)/2,g,l,a,c-1)),n.crossing)break}}function o(a){let l=n.crossing;if(!i||!l){e.hidden=!0;return}let c=xr(innerWidth,900),h=xr(innerHeight*.42,430),u=xr(1.65,window.devicePixelRatio||1),f=Math.round(c*u),d=Math.round(h*u);(e.width!==f||e.height!==d)&&(e.width=f,e.height=d,e.style.width=c+"px",e.style.height=h+"px"),e.style.transform="translate3d(-50%,"+(l.y-h/2)+"px,0)",!(!a&&!e.hidden&&n.elapsed-s<.046)&&(e.hidden=!1,s=n.elapsed,NS(i,l,n.elapsed,c,h))}return{measure:r,draw:o}}var US=[[14,78,1,46,78,5,80,24,82,34,34,124,25,117,13,107,84,122,100,82,108,61,73,60,58,69,95,64,144,13,85,17,57,19,35,47,48,48],[84,108,110,97,174,5,154,12,142,15,114,88,101,114,111,96,131,67,141,72,152,78,109,140,156,99],[189,80,187,53,139,90,154,110,164,123,189,76,192,71,184,86,162,137,203,99,213,88,231,60,220,66,209,73,216,83,235,73,231,86,205,137,247,99],[281,80,279,53,231,90,246,110,256,123,280,76,284,71,272,96,248,173,225,154,211,142,269,118,296,97],[330,79,328,52,280,90,295,110,305,123,329,76,333,71,325,86,303,137,344,99,354,90,361,72,359,72,352,83,340,124,362,111,380,101,397,61,385,69,374,77,386,95,406,78],[410,72,389,112,384,138,456,85],[419,52,419,52,416,57,416,57],[288,133,338,112,455,140,470,93]];function Z0(n){let e=n?.getContext("2d");if(!e)return()=>{};let t=[],i=0;for(let[a,l]of US.entries()){let[c,h]=l,u=.35,f=i,d=[];for(let p=2;p<l.length;p+=6){let x=c,g=h,[m,y,v,_,b,M]=l.slice(p,p+6);for(let A=1;A<=92;A++){let C=A/92,S=1-C,T=(D,G,k,Y)=>S*S*S*D+3*S*S*C*G+3*S*C*C*k+C*C*C*Y,R=T(x,m,v,b),P=T(g,y,_,M),N=Math.hypot(R-c,P-h)||1e-5,B=Math.max(0,(P-h)/N*.9-(R-c)/N*.28),O=a===6?8:a===7?1.8:1.88+B*(a===0?8.4:6.5);u+=(O-u)*.24,i+=N*(.93+.45*B+.17*Math.sin(i*.033)),d.push({a:c,b:h,x:R,y:P,at:i,width:u}),c=R,h=P}}for(let p of d)a!==6&&(p.width*=Math.min(1,.14+(i-p.at)/13,.18+(p.at-f)/12));t.push(d),i+=a===5?135:46}n.parentElement.classList.add("inked");let s=n.width/480;e.setTransform(s,0,0,s,0,0);let r=e.createLinearGradient(0,0,32,162);r.addColorStop(0,"#64133b"),r.addColorStop(.53,"#98234b"),r.addColorStop(1,"#cb4563");let o=-1;return a=>{let l=Math.min(1,Math.max(0,a))*i;if(o!==l){o>l&&(e.clearRect(0,0,480,170),o=-1),e.strokeStyle=r,e.lineCap="round";for(let c of t)for(let h of c){if(h.at>l)break;h.at<=o||(e.lineWidth=h.width,e.beginPath(),e.moveTo(h.a,h.b),e.lineTo(h.x,h.y),e.stroke())}o=l}}}var{PI:Ph,sin:ni,cos:Do,min:tl,max:_s}=Math;function FS(n){let e=(i,s)=>{n.beginPath();for(let[r,o]of s)n.lineTo(r,o);n.closePath(),n.fillStyle=i,n.fill()},t=n.createLinearGradient(55,120,270,351);t.addColorStop(0,"#ffdda8"),t.addColorStop(.48,"#fff7ef"),t.addColorStop(.76,"#f3ac85"),t.addColorStop(1,"#bb6249"),e("#8d5350",[[13,142],[188,50],[335,144],[193,355],[160,369]]);for(let[i,s,r,o]of[[211,98,95,338],[91,134,83,8],[260,174,99,318],[154,186,104,339],[302,95,49,12],[129,76,58,310],[48,188,45,322],[214,210,58,9]])n.save(),n.translate(i,s),n.scale(r/172,r/172),pr(n,1,i,!1,{hue:o}),n.restore();e(t,[[9,164],[218,271],[198,379],[143,373]]),e(t,[[342,169],[204,370],[132,391],[153,266]]),e("#e3994e",[[333,176],[151,268],[151,274]]);for(let i of[1,-1])n.save(),n.translate(179,293),n.scale(i,1),e("#b1234a",[[0,0],[76,53],[50,55],[46,72]]),n.fillStyle="#d63855",n.beginPath(),n.moveTo(0,0),n.bezierCurveTo(131,-97,119,65,0,0),n.fill(),n.fillStyle="#901c39",n.beginPath(),n.ellipse(55,2,33,9,.094,0,Ph*2),n.fill(),n.restore();n.fillStyle="#ffd676",n.beginPath(),n.arc(180,293,15,0,Ph*2),n.fill()}function OS(n,e,t,i,s){let r=n?-1:1,o=t*(n?1.52:1.24)+n,a=s?0:1-z((e-.51-n*.59)/2.9),l=s?0:z((t-i)/3.18),c=ni(Ph*l)**2,h=_s(a**.5,Math.sqrt(c)),u=r*(.51+.09*ni(o)+.62*h*Do(o*3)),f=.27+.16*ni(o*2)+h*(.47+.44*ni(t*32+n))+.25*_s(0,ni(o*.9))**8,d=.068*Do(o*2)+h*.16*Do(t*32+n);return{x:(n?.02:.884)+r*(a*(.49+.24*ni(o*4))-.88*c),y:(n?.345:.155)+a*(.41+.28*Do(o*3))+c*((n?-.25:.14)+.41*ni(l*Ph*2)),bank:u,flap:f,lag:d,lift:h}}function BS(n,e){let t=n.getContext("2d");if(!t||e.reduced)return()=>{};let i=Array.from({length:e.limited?13:24},(r,o)=>({i:o,x:0,y:0,vx:0,vy:0})),s=t.createLinearGradient(-1,0,1,1);return s.addColorStop(0,"#fffbdd"),s.addColorStop(.39,"#ffa9b3"),s.addColorStop(1,"#e63879"),(r,o,a)=>{let l=n.getBoundingClientRect(),c=l.width,h=l.height,u=tl(e.limited?1:1.5,window.devicePixelRatio||1,1350/_s(c,h));if(!(!c||!h)){(n.width!==Math.round(c*u)||n.height!==Math.round(h*u))&&(n.width=Math.round(c*u),n.height=Math.round(h*u)),t.setTransform(u,0,0,u,0,0),t.clearRect(0,0,c,h);for(let f of i){let{i:d}=f,p=(d*.618+r*(.031+.007*(d%4)))%1,x=c*(d%2?.93:.07)+tl(c*.155,171)*ni(d*9+r*.51),g=p*(h+64)-32,m=x+f.x+l.left-a?.x,y=g+f.y+l.top-a?.y,v=a?28*z(1-Math.hypot(m,y)/123):0;f.vx=(f.vx+o*((m||0)*v-4*f.x))*Math.exp(-o*2.7),f.vy=(f.vy+o*((y||0)*v-4*f.y))*Math.exp(-o*2.7),f.x+=f.vx*o,f.y+=f.vy*o;let _=5+d%9;t.save(),t.translate(x+f.x,g+f.y),t.rotate(d+ni(r+d)+r*.67),t.scale(_,_*(.6+.36*ni(r*1.7+d))),t.globalAlpha=.44+.31*Do(d),t.fillStyle=s,t.beginPath(),t.moveTo(0,1),t.bezierCurveTo(-2,-.53,-.64,-1.46,0,-.83),t.bezierCurveTo(.69,-1.48,1.57,-.5,0,1),t.fill(),t.restore()}}}}function K0(n,e,t){let i=e.querySelector(".garden-frame"),s=document.querySelector("#flowersForYou"),r=[...e.querySelectorAll(".visitor")],o=Z0(e.querySelector("h2 canvas")),a=BS(e.querySelector("#drift"),n),l=t.map(_=>_.querySelector("canvas").getContext("2d")),c=[-10,-10],h=[],u=[],f=!1,d=!1,p=-10,x=0,g=0,m=_=>{n.reduced||n.elapsed-c[_]<3.18||(c[_]=n.elapsed)},y=_=>{n.reduced||(u[_]=n.elapsed,h[_]=n.blooms?.[_]?.open||0)};function v(_){if(n.chapter!=="portrait"){d=!1,s.hidden=!0;return}let b=n.sceneAge,M=n.reduced?0:n.elapsed;d||(d=!0,p=-10,h.length=u.length=0,c.fill(-10)),o(n.reduced?1:(b-.32)/4.38);let A=i.getBoundingClientRect(),C=n.attention&&M-n.attention.at<1.18?n.attention:null,S=C?(C.x-A.left)/_s(1,A.width)-.5:0,T=C?(C.y-A.top)/_s(1,A.height)-.5:0,R=1-Math.exp(-_*7);x+=(_s(-.65,tl(.65,S))-x)*R,g+=(_s(-.65,tl(.65,T))-g)*R,i.style.setProperty("--tiltX",-g*8+"deg"),i.style.setProperty("--tiltY",x*11+"deg"),i.style.setProperty("--gloss",23+x*49+ni(M*.82)*11+"%");let P=n.reduced?0:z((-e.getBoundingClientRect().top/innerHeight-.042)/.36),N=M-p>(n.limited?.064:.035)||M<p;n.blooms=l.map((O,D)=>{let G=M-u[D],k=n.reduced?1:u[D]!=null?h[D]*(1-z(G/.54))+z((G-.54)/1.94):z((b-.18-D*.41)/2.84),Y=M+2*D;if(O&&N&&!t[D].classList.contains("live")){let ee=O.canvas.width/400;O.setTransform(ee,0,0,ee,0,0),O.clearRect(0,0,400,400),O.save(),O.translate(200,200),pr(O,k,Y,D===1,{scatter:P,hue:[333,8,301][D]}),O.restore()}return{open:k,time:Y,scatter:P,sun:x}}),N&&(a(M,tl(.08,M-p),C),p=M),n.wings=r.map((O,D)=>{let G=OS(D,b,M,c[D],n.reduced);return O.style.transform="translate(-50%,-50%) translate("+A.width*G.x+"px,"+A.height*G.y+"px)",O.style.setProperty("--bank",G.bank+"rad"),O.style.setProperty("--fold",_s(.27,Do(G.flap))),G});let B=n.gift;if(s.hidden=!B||B.size<1,!s.hidden){if(!f){let O=s.getContext("2d");O&&FS(O),f=!0}s.style.width=B.size+"px",s.style.transform="translate3d("+B.x+"px,"+B.y+"px,0) translate(-50%,-73%) rotate("+B.angle+"rad)"}}return{frame:v,open:y,fly:m,flying:()=>c.some(_=>n.elapsed-_<3.18)}}function Lh(n){let e=2*Math.PI*n,t=-13*Math.cos(e)+5*Math.cos(2*e)+2*Math.cos(3*e)+Math.cos(4*e);return[50+48*Math.sin(e)**3,50+(t-2.55)*3.19]}function J0(n,e){let t=r=>r.map(([o,a],l)=>(l?"L":"M")+(o*n/100).toFixed(2)+" "+(a*e/100).toFixed(2)).join(""),i=Array.from({length:38},(r,o)=>Lh(o/38)),s=[[2,5,7,2],[6,9,11,6],[11,13,17,11],[25,28,32,25],[29,32,35,29],[33,35,37,33]];return{heart:t(i)+"Z",links:s.map(r=>t(r.map(o=>i[o]))).join("")}}function $0(n,e,t){let i=0,s=n.querySelector("p"),r=n.querySelector("small"),[o,a]=n.querySelectorAll("button");function l(c){i=(c+e.length)%e.length,r.textContent="A note for you  \xB7  "+(i+1)+" / "+e.length,s.textContent=e[i],t||s.animate([{opacity:.28,translate:"0 4px"},{opacity:1,translate:"0 0"}],{duration:360,easing:"ease-out"})}o.onclick=()=>l(i-1),a.onclick=()=>l(i+1),n.onkeydown=c=>{(c.key==="ArrowLeft"||c.key==="ArrowRight")&&(c.preventDefault(),l(i+(c.key==="ArrowRight"?1:-1)))},l(0)}function j0(n,e=[]){let t=[...Array(n).keys()],i=Array.isArray(e)?e.filter(Number.isInteger).map(s=>s-1):[];return[...new Set([...i,...t])].filter(s=>s>=0&&s<n).slice(0,5)}function dd(n,e,t){let i=n+.128*Math.sin(2*n),s=Math.sin(i),r=.391*e*Math.cos(i),o=Math.min(t*.294,e*.194)*s*(1+.035*s)-r*.104;return{x:r,y:o,z:s,depth:.365*e*s,scale:.867+.133*s,angle:.071*Math.cos(i)+.023*Math.sin(2*i),yaw:-.24*Math.cos(i),light:.85+.15*s}}function Q0(n,e){let t=[];for(let i=0;i<=144;i++){let s=dd(Math.PI*(.5+i/72),n,e);t.push((i?"L":"M")+(n*.5+s.x).toFixed(2)+" "+(e*.5+s.y).toFixed(2))}return t.join("")+"Z"}function ex(n,e,t,i){let s=(n>e/2?n-e:n)*2*Math.PI/e,r=Math.max(0,Math.min(1,(t-.1)/1.64)),o=r*r*(3-2*r),a=Math.PI/2+i+s*o,l=Math.max(0,Math.min(1,(t-.25-.3*Math.abs(s))/.77));return{a,scale:l*l*(3-2*l),spread:o}}function tx(n,e){let t=[],i=new Ui(1,1),s=document.querySelector("#cosmos");function r(a){let l=a.querySelector("img");if(!l?.complete||!l.naturalWidth)return;let c=document.createElement("canvas");c.width=320,c.height=352;let h=c.getContext("2d");if(!h)return;function u(v,_,b,M,A){h.beginPath(),h.roundRect?h.roundRect(v,_,b,M,A):(h.moveTo(v+A,_),h.arcTo(v+b,_,v+b,_+M,A),h.arcTo(v+b,_+M,v,_+M,A),h.arcTo(v,_+M,v,_,A),h.arcTo(v,_,v+b,_,A),h.closePath())}let f=h.createLinearGradient(0,0,300,362);for(let[v,_]of[[0,"#ffdd79"],[.31,"#fffaf1"],[.58,"#e99039"],[.83,"#ffea92"],[1,"#da8844"]])f.addColorStop(v,_);h.fillStyle=f,u(0,0,320,352,51),h.fill(),u(11,11,298,330,40),h.clip();let d=Math.max(298/l.naturalWidth,330/l.naturalHeight),p=l.naturalWidth*d,x=l.naturalHeight*d;h.drawImage(l,(320-p)*.5,11+(330-x)*.3,p,x);let g=new Sa(c);g.colorSpace=Rt,g.anisotropy=2;let m=new Ut({map:g,alphaTest:.5,toneMapped:!1}),y=new $e(i,m);return y.visible=!1,n.add(y),y.userData.missing=!!l.dataset.missing,y}function o(a,l,c){if(e.overPool||!c){t.forEach((d,p)=>{d&&(d.visible=!1,e.memoryCards[p].classList.remove("printed"))});return}let h=e.memoryCards||[],u=s.getBoundingClientRect(),f=h[0]?.offsetWidth||0;h.forEach((d,p)=>{let x=d.orbit;if(!x||!f)return;if(t[p]?.userData.missing&&!d.querySelector("img")?.dataset.missing){let y=t[p];n.remove(y),y.material.map.dispose(),y.material.dispose(),t[p]=null,d.classList.remove("printed")}let g=t[p]??=r(d);if(!g)return;d.classList.add("printed");let m=f*x.scale;g.scale.set(m,1.1*m,1),g.rotation.set(0,x.yaw,-x.angle,"ZYX"),g.visible=m>.25,g.position.set(u.left+u.width*.5-a*.5+x.x,l*.5-u.top-u.height*.5-x.y,x.depth),g.material.color.setScalar(x.light)})}return o}var _i=n=>Math.min(1,Math.max(0,n));function xt(n,e,t){let i=_i((t-n)/(e-n));return i*i*(3-2*i)}var No=(n,e,t)=>n+(e-n)*t,{sin:vs,cos:kS,atan2:zS,PI:VS,min:bs,max:HS}=Math,pd=.76,Uh=1.5,Fh=3.78,nx=zS(Uh,Fh)-.1566,Dh=kS(nx),Nh=vs(nx),GS=.5+pd*Math.tan(.1566);function md(n,e,t,i,s){let r=xt(0,.62,n),o=_i((n-.54)/(1.36-.54))**2,a=s?i*.37:e.top+e.height*.5,l=e.width||bs(t*.26,i*.14);return{x:t*.5+vs(VS*n/1.36)*bs(.075*t,i*.059),y:No(No(a,.398*i,r),GS*i,o),size:No(l,bs(t*.29,i*.18),r)*(1-.34*o)*(1-.68*xt(1.293,1.36,n)),xAngle:.12-.43*r-.99*o,yAngle:.25*vs(n*6.13)+.64*o,zAngle:-.09-.23*vs(3.71*n)+.38*o}}function ix(n,e,t){let i=(.5-n.y/t)/pd,s=Fh/(Dh+i*Nh),r=HS(0,Uh+s*(i*Dh-Nh)),o=Fh*Dh+(Uh+r)*Nh,a=s/o;return{x:e/2+(n.x-e/2)*a,y:t*(.5+pd*((Uh+r)*Dh-Fh*Nh)/o),width:n.size*a,height:n.size*a*a,distance:r}}function sx(n,e){let t=[];for(let i of[n,e?.developedImage])i?.complete&&i.naturalWidth&&i.naturalHeight&&!t.some(s=>s.src===i.src)&&t.push(i);return t}function rx(n,e,t){let i=_i((n-2.85-e*.17)/1.22),s=e?1:-1,r=bs(.098,t*.156)*(.45+.79*i);return{x:s*bs(.24,t*.246)*(.68+.39*i)+bs(.012,.022*t)*vs(5*i+2*e),y:.256-.525*i+.048*e+.022*vs(3.8*i+2*e),radius:r,alpha:xt(.01,.28,i)*(1-xt(.72,1,i))}}function ox(n,e,t,i){let s=xt(4.06,5.14,n),r=e?.width||bs(.36*t,.27*i),o=bs(t,i)*(.062+.017*vs(11.3*n));return{x:No(t/2,e?e.left+r/2:t/2,s),y:No(i/2,e?e.top+e.height/2:i/2,s),size:No(o,r,xt(3.91,5.24,n)**1.55),glow:xt(3.45,4.05,n),tilt:(1-s)*.18*vs(n*4.8)}}function ax(n){let e=xt(2.62,3.04,n)*(1-xt(3.52,4.74,n));return{cutoff:2e4*.044**e,depth:e}}var{sin:xd,cos:gd,min:lx,max:WS,PI:XS}=Math;function cx(n){let e=document.createElement("canvas");return e.width=e.height=n,e}function hx(n){let e=cx(192),t=e.getContext("2d");return(i,s,r,o,a)=>{if(!o||i<.11||i>=1.36)return;let l=ix(o,s,r),c=l.distance,h=xt(.11,.51,i)*(1-xt(1.31,1.36,i)),u=192;t.clearRect(0,0,u,u),t.save(),t.translate(96,96),t.rotate(o.zAngle),t.scale(gd(o.yAngle),gd(o.xAngle)),o.keep?(t.fillStyle="#ffbdcf",t.shadowColor="#ff86b9",t.shadowBlur=12,t.textAlign="center",t.textBaseline="middle",t.font="125px Georgia,serif",t.fillText("\u2665",0,12)):a?.naturalWidth&&t.drawImage(a,-96,-96,192,192),t.restore();let f=(l.x-s*.5)/r,d=l.y/r-.5,p=l.width/r,x=l.height/r;n.save(),n.translate(f,d),n.scale(p,-x);let g=n.createRadialGradient(0,0,0,0,0,.82);g.addColorStop(0,o.keep?"#ff76b4b5":"#ffc67684"),g.addColorStop(1,"#d2327d00"),n.globalAlpha=h*.76,n.fillStyle=g,n.fillRect(-1,-.78,2,1.56),n.globalCompositeOperation="source-over";let m=lx(64,WS(16,Math.round(l.height*.56)));for(let y=0;y<m;y++){let v=(l.y-y*l.height/m)*.29,_=xd(v+i*8)+.52*xd(v*2.46-i*7.81),b=(.019+.017*c)*_;n.globalAlpha=_i(h*(.6+.12*_+.08*gd(v*.5-i*3))),n.drawImage(e,0,y*u/m,u,u/m,b-.5,y/m-.5,1,1.07/m)}n.restore()}}function ux(n){let e=cx(224),t=e.getContext("2d");t.translate(112,112),t.beginPath(),t.arc(0,0,94,0,2*XS),t.clip();let i=n.naturalWidth,s=n.naturalHeight,r=lx(i,s);t.globalAlpha=.37,t.drawImage(n,(i-r)*.5,(s-r)*.3,r,r,-94,-94,188,188),t.globalAlpha=1;let o=t.createRadialGradient(-8,-7,4,0,0,95);for(let[a,l]of[[0,"#86dfff08"],[.68,"#67c3fa21"],[.88,"#1658b058"],[.956,"#9aedff83"],[.99,"#fce6ffc4"],[1,"#5e89f4a8"]])o.addColorStop(a,l);t.fillStyle=o,t.fillRect(-95,-95,190,190),t.lineCap="round";for(let[a,l,c,h,u]of[[87,3.5,4.83,3,"#9adfff"],[80,3.88,4.35,7,"#fffaffeb"],[88,.24,1.51,3,"#ffbfe6"],[83,.56,.84,4,"#ffedfa"]])t.lineWidth=h,t.strokeStyle=u,t.beginPath(),t.arc(0,0,a,l,c),t.stroke();return e}function fx(n,e,t,i){if(!(t<2.85||t>4.26)){n.save(),n.globalCompositeOperation="source-over";for(let[s,r]of e.entries()){let{x:o,y:a,radius:l,alpha:c}=rx(t,s,i);if(c<=0)continue;n.save(),n.translate(o,a);let h=1+.034*xd(t*11+s*3);n.scale(h,1/h);let u=l*1.19;n.globalAlpha=c*.91,n.drawImage(r,-u,-u,2*u,2*u),n.restore()}n.restore()}}function dx(n,e,t,i,s,r){if(e<3.45)return;let{x:o,y:a,size:l,glow:c,tilt:h}=ox(e,s,t,i),u=l/i,f=1-xt(4.64,5.72,e);n.save(),n.translate((o-t/2)/i,(a-i/2)/i),n.rotate(h);let d=n.createRadialGradient(0,0,0,0,0,u*1.53);d.addColorStop(0,"#ffe2ab"),d.addColorStop(.23,"#ff689fb8"),d.addColorStop(.54,"#ff3aae47"),d.addColorStop(1,"#a636c900"),n.globalAlpha=c*f*.91,n.fillStyle=d,n.fillRect(-u*1.54,-u*1.54,u*3.08,u*3.08),n.globalCompositeOperation="source-over",n.globalAlpha=c,r?.naturalWidth?n.drawImage(r,-u/2,-u/2,u,u):(n.font=.97*u+"px Georgia,serif",n.fillStyle="#ff809e",n.textAlign="center",n.textBaseline="middle",n.fillText("\u2665",0,0)),n.globalCompositeOperation="lighter",n.globalAlpha=c*f*.55,n.fillRect(-u*1.54,-u*1.54,u*3.08,u*3.08),n.restore()}var px=`// Linear camera coordinates. +Y is up and the pool lies in the XZ plane.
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
`;var{sin:vi,cos:nl,min:Ms,max:Oh,PI:il,exp:YS}=Math;function ZS(n){let e=n.getContext("webgl2",{alpha:!1,antialias:!1,depth:!1,powerPreference:"low-power"});if(!e)return null;let t=e.createProgram();function i(u,f){let d=e.createShader(u);e.shaderSource(d,`#version 300 es
`+f),e.compileShader(d),e.attachShader(t,d),e.deleteShader(d)}if(i(e.VERTEX_SHADER,"void main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(p*2.-1.,0.,1.);}"),i(e.FRAGMENT_SHADER,px),e.linkProgram(t),!e.getProgramParameter(t,e.LINK_STATUS))return null;e.useProgram(t);let s=e.getUniformLocation(t,"sec"),r=e.getUniformLocation(t,"size");function o(u,f,d){e.activeTexture(e.TEXTURE0+f),e.bindTexture(e.TEXTURE_2D,e.createTexture());for(let p of[e.TEXTURE_MIN_FILTER,e.TEXTURE_MAG_FILTER])e.texParameteri(e.TEXTURE_2D,p,e.LINEAR);for(let p of[e.TEXTURE_WRAP_S,e.TEXTURE_WRAP_T])e.texParameteri(e.TEXTURE_2D,p,d);e.uniform1i(e.getUniformLocation(t,u),f)}let a=95431,l=new Uint8Array(256*256*3);for(let u=0;u<l.length;u++)a=Math.imul(1664525,a)+1013904223>>>0,l[u]=a>>>24;o("noiseMap",1,e.REPEAT),e.texImage2D(e.TEXTURE_2D,0,e.RGB,256,256,0,e.RGB,e.UNSIGNED_BYTE,l),o("skyMap",0,e.CLAMP_TO_EDGE);let c=new Image,h={ready:!1,paint(u,f,d){let p=Ms(devicePixelRatio||1,Math.sqrt(124e4/(f*d))),x=Math.round(f*p),g=Math.round(d*p);(n.width!==x||n.height!==g||!h.readySize)&&(h.readySize=!0,n.width=x,n.height=g,e.viewport(0,0,x,g),e.uniform2f(r,x,g)),e.uniform1f(s,u),e.drawArrays(e.TRIANGLES,0,3)}};return c.onload=()=>{e.isContextLost()||(e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!0),e.texImage2D(e.TEXTURE_2D,0,e.RGB,e.RGB,e.UNSIGNED_BYTE,c),h.ready=!0,h.paint(0,160,96))},c.src=Ht("night.webp"),n.addEventListener("webglcontextlost",()=>{h.ready=!1,n.hidden=!0}),h}function yd(n,e=!1){let t=document.createElement("canvas");t.width=t.height=96;let i=t.getContext("2d");i.translate(48,48);let s=i.createRadialGradient(0,0,0,0,0,46),r=e?[[0,"#ebfff5"],[.07,"#7effea"],[.18,"#46fcf1bb"],[.33,"#14ddff52"],[1,"#428fff00"]]:n?[[0,"#2040a200"],[.62,"#4786fc0d"],[.74,"#96f1ff38"],[.8,"#cffbffce"],[.83,"#b9d7ff61"],[.88,"#74a3fc00"]]:[[0,"#ffffff"],[.11,"#fffdeb"],[.19,"#ffdfa0cc"],[.37,"#ff967052"],[1,"#ff78ce00"]];for(let[o,a]of r)s.addColorStop(o,a);return i.fillStyle=s,i.fillRect(-48,-48,96,96),n&&(i.strokeStyle="#e3ffffea",i.lineWidth=5,i.lineCap="round",i.beginPath(),i.arc(0,0,31,3.82,4.63),i.stroke(),i.strokeStyle="#f8b5ffb8",i.lineWidth=3,i.beginPath(),i.arc(0,0,33,.7,1.39),i.stroke()),t}function KS(n){let e=n.getContext("2d");if(!e)return null;let t=yd(!0),i=yd(!1),s=yd(!1,!0),r=hx(e),o=104,a=()=>(o=o*16807%2147483647)/2147483647,l=Array.from({length:610},(f,d)=>({a:a()*2*il,r:.038+a()**.7*2.71,z:a()*7,sz:a(),rate:.58+a()*.57,bubble:d%6===0})),c=Array.from({length:87},()=>({v:.15+a()*.88,a:a()*il*2,l:.34+a()*.83,k:a()}));function h(f,d,p,x,g=i){x<=.01||(e.globalAlpha=_i(x),e.drawImage(g,f-p,d-p,2*p,2*p))}let u=Array.from({length:148},()=>({a:a()*2*il,z:a(),phase:a()*il*2,rate:.7+.44*a()}));return(f,d,p,x,g={},m)=>{let y=Ms(1.55,devicePixelRatio||1,Math.sqrt(151e4/(d*p)));(n.width!==Math.round(d*y)||n.height!==Math.round(p*y))&&(n.width=Math.round(d*y),n.height=Math.round(p*y));let v=n.width,_=n.height;if(e.setTransform(1,0,0,1,0,0),e.clearRect(0,0,v,_),e.setTransform(_,0,0,_,v/2,_/2),e.globalCompositeOperation="lighter",r(f,d,p,x,g.letter),f<2.85){let P=_i((f-1.4)/1.45)**1.75,N=.115*vi(P*il),B=1.5*(1-P*P),O=3.78*(1-P)**2,D=Math.atan2(1.5*(1+P),Oh(.001,3.78*(1-P)))-.1566*(1-xt(1.4,2.64,f)),G=.76*Math.tan(Math.atan2(B,O)-D),k=Oh(0,f-1.36),Y=xt(1.09,1.37,f)*(1-xt(2.55,2.84,f));e.rotate(N),h(0,G,.068+.062*YS(-10*k),Y*.68);for(let ee of c){let se=nl(ee.a)*ee.l*k,he=vi(ee.a)*ee.l*k,ge=ee.v*k*2.24-2.79*k*k;if(ge<0)continue;let Ie=(B-ge)*vi(D)+(O-he)*nl(D),_e=(B-ge)*nl(D)-(O-he)*vi(D);h(.76*se/Ie,.76*_e/Ie,.003+ee.k*.012,Y*_i(ge*13))}if(e.rotate(-N),f<1.4)return}let b=xt(2.54,3.08,f)*(1-xt(3.78,4.43,f));if(b>0)for(let P of u){let N=(f-2.54)*P.rate,B=1.85+P.z*2.8-N*1.25;if(B<.26)continue;let O=P.a+.18*N+.062*vi(3*N+P.phase),D=(.21+P.z*.72+.12*vi(P.phase))/B,G=nl(O)*D,k=vi(O)*D-.046*N;if(Math.abs(k)>.58||Math.abs(G)>d/p*.5+.06)continue;let Y=.38+.62*(.5+.5*vi(N*5.2+P.phase))**3,ee=Ms(.038,(.009+.019*P.z)/B);h(G,k,ee,Y*b,s),h(G+.43*ee,k+.26*ee,ee*.44,Y*b*.78,s)}let M=Oh(0,f-2.21),A=1.82*M*M,C=vi(M*.99)*.27+xt(3.4,5.2,f)*.57,S=xt(2.48,3.07,f)*(1-xt(4.56,4.96,f)),T=xt(2.6,3.03,f)*(1-xt(3.47,4.24,f)),R=xt(3.43,4.7,f)*(1-xt(4.88,5.48,f));for(let P of l){let N=(P.z+35-A*P.rate)%7;if(N<.06)continue;let B=P.r/N,O=P.a+C*P.rate+.24*R/N,D=B*nl(O),G=B*vi(O)-(P.bubble?.13*T*M/N:0);if(Math.abs(G)>.57||Math.abs(D)>.5*d/p+.08)continue;let k=S*Ms(1,(7-N)*1.2)*(.26+P.sz*.71)*(1-.48*T),Y=(.004+P.sz*.023)/N;if(P.bubble&&T>.015)h(D,G,Ms(.073,Y*2),k*T,t);else{if(R>.015){e.globalAlpha=_i(k*R*.74),e.lineWidth=Ms(.0024,.0021/N),e.strokeStyle=P.bubble?"#abefff":"#ffd7b6";let ee=R*Ms(.41,.38/N);e.beginPath(),e.moveTo(D,G),e.lineTo(D*(1-ee)+G*.023*R,G*(1-ee)-D*.023*R),e.stroke()}h(D,G,Ms(.056,Y),k,T>.25?s:i)}}fx(e,g.frames||[],f,d/p),dx(e,f,d,p,m,g.gem)}}function mx(n,e){let t=n.querySelector(".water"),i=n.querySelector(".drift"),s=n.querySelector("video"),r=document.querySelector("#fallingLetter"),o,a,l,c=!1,h={frames:[]},u=document.querySelector("#cosmos .crystal");function f(){if(!c){c=!0;try{o=ZS(t)}catch{}try{a=KS(i)}catch{}if(a)for(let[y,v]of[["letter","envelope"],["gem","heart"]]){let _=h[y]=document.createElement("img");_.decoding="async",_.src=Ht("stills/"+v+".webp")}o||(s.muted=!0,s.preload="auto",s.src=Ht("tide.mp4"))}}let d=-1;document.addEventListener("visibilitychange",()=>{l||n.hidden||(document.hidden?s.pause():p(Oh(d,0)))});function p(y){l=!1,s.hidden=!1,t.hidden=!0,s.src||(s.src=Ht("tide.mp4")),s.muted=!0;try{s.currentTime=y,s.play()?.catch(()=>{})}catch{}}function x(y=[]){if(f(),h.frames=[],a)for(let v of y)try{h.frames.push(ux(v))}catch{}l=!!o?.ready,n.style.opacity="0",n.hidden=!1,t.hidden=!l,s.hidden=l,d=-1,l||p(0)}function g(y,v){if(y-d<.014&&y!==0&&(v||r.hidden))return;d=y,l&&!o.ready&&p(y);let _=innerWidth,b=innerHeight;if(n.style.opacity=xt(0,.59,y)*(1-xt(4.96,5.82,y)),l?o.paint(y,_,b):s.readyState>1&&!s.seeking&&Math.abs(s.currentTime-y)>(s.paused?.036:.15)&&(s.currentTime=y),a)try{a(y,_,b,v,h,y>4.06?u.getBoundingClientRect():null)}catch{i.hidden=!0,a=null}r.hidden=!v||!v.keep&&e.classList.contains("live"),r.classList.toggle("kept",!!v?.keep),r.hidden||(r.style.width=v.size+"px",r.style.transform="translate3d("+v.x+"px,"+v.y+"px,0) translate(-50%,-50%) rotate("+v.zAngle+"rad) rotateX("+v.xAngle+"rad)")}function m(){if(!l)try{s.pause()}catch{}h.frames=[],r.hidden=!0,n.hidden=!0}return{warm:f,start:x,paint:g,end:m}}var{PI:Bh,sin:zt,cos:Ji,max:vd,min:bd}=Math,Md=Bh*2,gx=(n,e,t)=>n+(e-n)*t,_d=[["#ff9fac","#b5134d"],["#ecd7ff","#7641be"],["#fff1a0","#da7421"],["#a1ffed","#16969c"]];function rl(n,e){let t=n.createLinearGradient(-.7,-1,.55,1);e.forEach((i,s)=>t.addColorStop(s/(e.length-1),i)),n.fillStyle=t,n.fill()}function wd(n,e){let t=n.createRadialGradient(0,0,0,0,0,2.18);t.addColorStop(0,"#fffddc"),t.addColorStop(.31,e+"99"),t.addColorStop(1,e+"00"),n.fillStyle=t,n.fillRect(-2.18,-2.18,4.36,4.36)}function Sd(n,e,t,i,s,r){n.beginPath(),n.ellipse(e,t,i,s,0,0,Md),n.fillStyle=r,n.fill()}function JS(n,e){n.scale(.26+.74*Math.abs(Ji(e*4)),1),n.beginPath(),n.moveTo(-.21,1),n.bezierCurveTo(-1.3,.08,-.86,-1.19,-.12,-.82),n.bezierCurveTo(.87,-1.42,1.42,.11,-.21,1),rl(n,["#fff7dd","#ff98a9","#e92e65","#bb1242"]),n.beginPath(),n.moveTo(-.21,1),n.quadraticCurveTo(.73,-.33,-.12,-.82),n.quadraticCurveTo(.15,-.11,-.21,1),n.fillStyle="#fff4db60",n.fill()}function $S(n,e){wd(n,"#dea2ff");let t=.27+.73*Math.abs(Ji(12*e+.66*zt(5*e)));for(let i of[1,-1]){n.save(),n.scale(t*i,1),n.beginPath(),n.moveTo(.04,.08),n.bezierCurveTo(.11,-.6,1.12,-1.26,1.15,-.8),n.bezierCurveTo(1.14,-.18,.91,.01,.62,.12),n.bezierCurveTo(1.16,.66,.35,1.27,.04,.08),rl(n,["#67379a","#9f5be0","#edcbff","#aa52d0"]),n.lineWidth=.052,n.strokeStyle="#5c367e",n.stroke();for(let[s,r]of[[.9,-.73],[.91,-.43],[.79,-.21],[.56,.45]])n.beginPath(),n.moveTo(0,0),n.lineTo(s,r),n.strokeStyle="#713fa881",n.lineWidth=.029,n.stroke(),Sd(n,s,r,.058,.074,"#fff9dd");n.restore()}Sd(n,0,-.04,.067,.43,"#522156");for(let i of[-.19,.19])n.beginPath(),n.moveTo(0,-.35),n.quadraticCurveTo(i,-.72,i,-.52),n.lineWidth=.032,n.strokeStyle="#632460",n.stroke()}function jS(n){wd(n,"#ffcb40"),n.beginPath();for(let e=0;e<10;e++){let t=Bh*e/5-Bh/2,i=e%2?.49:1.13;n.lineTo(Ji(t)*i,zt(t)*i)}n.closePath(),rl(n,["#fffde3","#ffe76f","#f5ac20","#dd6419"]),n.lineWidth=.067,n.lineJoin="round",n.strokeStyle="#fff6b2",n.stroke(),n.beginPath(),n.moveTo(0,-1.04),n.lineTo(.276,-.39),n.lineTo(0,.19),n.fillStyle="#fff6c1",n.fill()}function QS(n){wd(n,"#ff92b3"),n.beginPath(),n.moveTo(0,1),n.bezierCurveTo(-2.1,-.51,-.46,-1.5,0,-.52),n.bezierCurveTo(.53,-1.53,2.06,-.47,0,1),rl(n,["#fff5f1","#ff84a4","#f23b78","#c81352"]),Sd(n,-.49,-.55,.13,.097,"#fffbe9")}var ew=[JS,$S,jS,QS];function xx(n,e,t,i,s,r,o){s<.24||(n.save(),n.translate(t,i),n.rotate(r),n.scale(s,s),ew[e](n,o),n.restore())}function tw(n,e,t,i,s,r){if(t<0||t>=.91)return;n.save(),n.translate(i,s);let o=1-Math.exp(-t*7.5);n.lineWidth=2.1*(1-o)+.48,n.strokeStyle="#fff8d8",n.globalAlpha=(1-z(t/.37))*.95,n.beginPath(),n.ellipse(0,0,r*(1+o),1.15*r*(1+o),0,0,Md),n.stroke();for(let a=0;a<16;a++){let l=Md*a/16+.092*zt(8*a),c=r*(.85+o*(.84+.65*zt(13*a)));n.save(),n.translate(Ji(l)*c,zt(l)*c*1.17+r*4.58*t*t),n.rotate(l+t*(a%2?14:-11));let h=r*(.31+.09*Ji(3*a))*(1-z(t/.91));n.scale(h*(.48+.5*zt(16*t+a)),h),n.globalAlpha=1-z((t-.32)/.53),n.beginPath(),n.moveTo(-.53,-1),n.quadraticCurveTo(.45*zt(t*19+a),-.3,.41,-.77),n.lineTo(.36,.28),n.lineTo(.14,.15),n.lineTo(.11,.96),n.quadraticCurveTo(-.82,.52,-.53,-1),rl(n,[_d[e][1],_d[e][0],"#fff1ca",_d[e][1]]),n.restore()}n.restore()}function nw(n,e,t,i,s,r=!1){let o=t.bodies[e.i],a=e.i,l=t.time-e.at,c=i.left+o.x,h=i.top+o.y,u=.443*o.w*o.size,f=t.time-e.cue;if(l<0||f>1.25&&l>2.24)return;tw(n,a,l,c,h,u);let d=(r?7:13)-(a===1?2:0);if(l<2.24)for(let p=0;p<d;p++){let x=p*2.39996+a,g=z(l/.94),m=1-Math.exp(-l*3.6),y=p*2.42+l*1.86,v=Ji(x)*u*(1.36+.92*zt(p*4))*m,_=c+v,b=h+u*zt(x)*m*1.78;a===0&&(_+=zt(y)*l*29,b+=u*(1.95*l*l-.48*m)),a===1&&(_+=g*u*1.4*zt(3*l+p),b-=l*(51+13*p)+19*zt(y*3)*g),a===2&&(b+=u*(2.7*l*l-1.05*m),_+=l*27*Ji(x)),a===3&&(b-=l*(52+8*p),_+=24*g*zt(y));let M=1-z((l-1.02-.15*zt(p))/.99);n.globalAlpha=M;let A=(a===1?13:8)+p%4*2;xx(n,a,_,b,A*z(l/.14),a===1?.34*zt(y):a===3?.22*Ji(y):y,l+.29*p),n.globalAlpha=1}if(!(!s?.mochi||f>1.23))for(let p of[1,-1]){if(a===0&&p<0||a===1&&p>0)continue;let x=p===1?s.mochi:s.cocoa;if(!x)continue;let g=x.width,m=a===0||a===2,y=z((f-.48)/.42),v=x.paw||{x:x.x+p*g*(.354-.19*y),y:x.y+g*(-.23+.26*y)},_=m?v.x:a===1?x.x-g*(.37+.41*zt(3*f)):x.x+p*g*.13,b=m?v.y-g*.085:a===1?x.y-g*(.54+.16*Ji(9*f)):x.y-g*.59,M=z((f+.16)/(m?.71:.74)),A=zt(M*Bh),C=vd(0,-f-.16),S=gx(c,_,M)+p*A*bd(98,i.width*.15)+35*zt(C*4),T=gx(h,b,M)-A*71-40*zt(C*2),R=bd(18,vd(10,g*(m?.126:.151)))*z(l/.14)*(1-z((f-.85)/.37));xx(n,a,S,T,R,a===1?.38*zt(6*f):A*2+p*.22,l*(1-M)+(a===1?f:0))}}function yx(n,e,t){let i;return()=>{let s=e.sky;if(e.reduced||e.chapter!=="balloons"||!s?.bursts.length||e.crossing?.weight>.23||s.bursts.every(c=>s.time-c.at>2.24&&s.time-c.cue>1.25)){n.hidden=!0;return}if(i??=n.getContext("2d"),!i)return;let r=bd(e.limited?1:1.5,devicePixelRatio||1,1600/vd(innerWidth,innerHeight)),o=Math.round(innerWidth*r),a=Math.round(innerHeight*r);(n.width!==o||n.height!==a)&&(n.width=o,n.height=a),n.hidden=!1,i.setTransform(r,0,0,r,0,0),i.clearRect(0,0,innerWidth,innerHeight);let l=t.getBoundingClientRect();for(let c of s.bursts)nw(i,c,s,l,e.cast,e.limited)}}var _x=["pink","lavender","gold","mint"];function vx(n,e,t,i,s){let r=document.querySelector("#balloons"),o=N=>r.querySelector(N),a=N=>[...r.querySelectorAll(N)],l=o(".bunch"),c=a(".ball"),h=o(".current-wish"),u=o("#cakeNext"),f=o("#skipBalloons"),d=o("#againBalloons"),p=o("#hint"),x=p.textContent,g=a(".fireflies i"),m=yx(document.querySelector("#wishLight"),n,l),y,v=!1,_=null,b="",M=!1,A=N=>{C.forEach((B,O)=>B.setAttribute("aria-pressed",String(N===O))),h.textContent=e[N],s(h,[{opacity:0,transform:"translateY(-6px)"},{opacity:1,transform:"none"}],445)},C=e.map((N,B)=>{let O=document.createElement("button");return O.setAttribute("aria-label","Read the "+_x[B]+" wish"),O.onclick=()=>A(B),o(".initials").append(O),O});function S(){let N=l.offsetWidth||l.getBoundingClientRect().width,B=l.offsetHeight||l.getBoundingClientRect().height;!N||!B||b===N+":"+B||(b=N+":"+B,z0(y,c.map(O=>{let D=O.offsetWidth||N*.26;return{w:D,cx:O.offsetLeft+D/2,cy:O.offsetTop+(O.offsetHeight||D/.77)/2}}),N,B))}function T(){y=n.sky=k0(n.reduced),n.flightStart=n.elapsed,n.popAt=[],n.popTime=-99,_=null,v=!1,M=!1,b="",p.textContent=x,u.hidden=o(".afterglow").hidden=!0,f.hidden=!1,h.textContent="",g.forEach(N=>N.classList.remove("saved")),C.forEach(N=>{N.disabled=!0,N.textContent="",N.removeAttribute("aria-pressed")}),c.forEach(N=>{N.disabled=!1,N.style.transform="",N.style.visibility="hidden",N.classList.remove("burst","pinched","torn")}),l.classList.remove("empty"),l.classList.add("risen"),S(),P(0)}function R(N){let B=c[N],O=C[N];n.pulse(11),t.fx("pop",[.93,1.12,.84,1.04][N]),g[N].classList.add("saved"),O.disabled=!1,O.textContent="LOVE"[N],O.setAttribute("aria-label","LOVE"[N]+" \u2014 read the "+_x[N]+" wish"),s(O,[{scale:".5",opacity:0},{scale:"1.18",opacity:1,offset:.76},{scale:"1",opacity:1}],490),n.reduced||i(B,O,470),A(N);let D=C.filter(G=>G.disabled).length;p.textContent=D?D===1?"One more wish to find.":D+" wishes still floating.":"Four wishes, one word. Tap a letter to read it again.",D||(u.hidden=!1,f===document.activeElement&&u.focus({preventScroll:!0}),f.hidden=!0,M&&u.focus({preventScroll:!0}),M=!1)}function P(N){if(!y||n.chapter!=="balloons"||n.crossing?.weight>.23||(v||S(),!y.bodies.length))return;let B=y.bursts.length;if(v&&y.time-y.bursts.at(-1).cue>2.4)return;H0(y,N);let O=hd(y);y.reaction=O?.i;for(let D of y.bodies){let G=c[D.i];if(G.classList.contains("burst"))continue;if(D.split&&(n.reduced||D.age>yi+.8)){G.classList.add("burst"),G.style.visibility="hidden";continue}G.style.visibility="visible";let k=D.active&&D.y<=y.height;G.dataset.airborne!==String(k)&&(G.dataset.airborne=String(k)),G.style.opacity=D.active?"1":"0",G.style.transform="translate3d("+(D.x-D.cx).toFixed(2)+"px,"+(D.y-D.cy).toFixed(2)+"px,0) scale("+D.size.toFixed(4)+")",G.querySelector("span").classList.contains("live")||(G.classList.toggle("torn",!!D.split),G.style.setProperty("--press",String(D.squeeze+D.dent*.46)),G.style.setProperty("--lean",D.swing*.24+"rad"),G.style.setProperty("--cord",D.swing+.32*D.tail+"rad"),G.style.setProperty("--tension",String(D.stretch)))}for(let D=B;D<y.bursts.length;D++)R(y.bursts[D].i);!v&&y.bursts.length===4&&y.bodies.every(D=>D.age>yi+.8)&&(v=!0,l.classList.add("empty"),o(".afterglow").hidden=!1,t.fx("sparkle"))}return d.onclick=()=>{T(),r.querySelector("h2").focus({preventScroll:!0})},c.forEach((N,B)=>{let O=!1;N.onpointerdown=D=>{if(!y||D.isPrimary===!1||D.button!==0||n.reduced)return;O=!1;let G=y.bodies[B];!G||G.split||(G.held=!0,_={b:N,p:G,id:D.pointerId,x:D.clientX,y:D.clientY,last:D.clientX},N.setPointerCapture?.(D.pointerId))},N.onpointermove=D=>{if(_?.b!==N||_.id!==D.pointerId)return;let G=D.clientX-_.x,k=D.clientY-_.y;if(Math.hypot(G,k)>10&&(O=!0),O&&Math.abs(G)>Math.abs(k)){let Y=_.p.w*1.38;cd(_.p,Math.max(-Y,Math.min(Y,(D.clientX-_.last)*6)),0)}_.last=D.clientX},N.onpointercancel=N.onpointerup=N.onlostpointercapture=D=>{_?.b!==N||_.id!==D.pointerId||(D.type==="pointercancel"&&(O=!0),_.p.held=!1,_=null)},N.onclick=D=>{if(O&&D.detail){O=!1;return}if(!y||!V0(y,B))return;n.reduced&&(y.bodies[B].poppedAt-=1.1),n.popAt[B]=n.popTime=n.elapsed;let G=D.detail===0&&document.activeElement===N;if(N.disabled=!0,N.classList.add("pinched"),G){let k=c.slice(B+1).concat(c.slice(0,B)).find(Y=>!Y.disabled);k?k.focus({preventScroll:!0}):M=!0}P(0)}}),{frame:P,launch:T,glow:m,busy:()=>!!y&&(y.time<4||y.bodies.some(N=>N.held||N.dent>.015)||y.bursts.some(N=>y.time-N.cue<1.26||y.time-N.at<2.24)||y.bodies.some(N=>N.poppedAt!=null&&!N.split))}}import{birthday as Ot}from"./content.js";var iw=`
varying vec3 nView;
varying vec3 localPoint;
void main(){
  nView=normalMatrix*normal;
  localPoint=position;
  gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
}`,sw=`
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
}`;function bx(n){let e=new $e(n.geometry,new Ut({colorWrite:!1}));e.renderOrder=-5,n.add(e);let t={value:0};return n.material=new Pn({uniforms:{time:t},vertexShader:iw,fragmentShader:sw,transparent:!0,depthWrite:!1}),t}var{min:rw,max:ow,PI:Sx,sin:zh}=Math;function Mx(n){let e=new Tt,t=new Tt;for(let i of n.slices){let s=i.clone();s.position.x=-.29,s.position.z=-.69,s.position.y=i.userData.baseY,s.scale.setScalar(1),s.rotation.set(0,0,0),s.visible=!0,s.traverse(r=>{r.morphTargetInfluences&&(r.morphTargetInfluences[0]=1);let o=r.userData.ripe;o&&(r.position.y=o.y,r.rotation.z=o.z,r.scale.fromArray(o.scale),r.visible=!0),r.name==="GlazePiece"&&(r.visible=!0,r.morphTargetInfluences[1]=0)}),t.add(s)}return t.rotation.y=.78,e.add(t),e}function wx(n,e){if(!n.focus){let t=n.focus=new Tt,i=n.node.Plate.clone();n.giftPlate=i,i.position.y=0,i.scale.set(.68,1,.68);let s=Mx(n),r=new Tt;r.position.y=-1.03,r.add(i,s),t.add(r),n.root.add(t),t.visible=!1}for(let t of e){if(t.dish)continue;let i=t.dish=new Tt,s=n.node.Plate.clone();s.position.y=0,s.scale.set(.306,.33,.306),i.add(s),i.position.set(0,.744,.696),i.rotation.x=.197,i.visible=!1,t.node.Bear.add(i);let r=t.bite=Mx(n);r.visible=!1,i.add(r)}}var Uo=new V,kh=new V;function Tx(n,e,t){for(let i of e){if(!i.dish||!i.bite)continue;let s=i.bite,r=i.name==="cocoa",o=ps(t.shareTime??0,!r),a=z((t.cutTime-(r?2.59:2.25))/.88);if(s.visible=a>0&&o.plate>0&&["cutting","served"].includes(t.phase),!s.visible)continue;kh.set(0,-.001,0),s.scale.setScalar(.245*(.23+.77*a)*(1-.28*o.bitten));let l=s.getObjectByName("Berry0");l&&(l.visible=o.bitten<.45),s.rotation.set(0,(r?-1:1)*(1-a)*2.65,0),a<1&&(Uo.set(0,0,0),n.root.localToWorld(Uo),Uo.y+=zh(a*Sx)*rw(n.width*.39,145),Uo.z+=n.width*.38,i.dish.worldToLocal(Uo),kh.lerpVectors(Uo,kh,a)),s.position.copy(kh)}t.phase==="served"&&t.shareTime>0&&t.cast?.mochi?.action==="taste"&&t.cast.cocoa?.action==="taste"&&jg(e.find(i=>i.name==="mochi"),e.find(i=>i.name==="cocoa"),t.shareTime)}function Ax(n,e,t){if(!n.focus)return;let i=z((e-Qn)/.83),s=z((e-Qn)/.72);if(n.model.scale.setScalar(ow(1e-4,1-s)),n.model.position.y=-1.19*(1-s)-.43*s,n.model.visible=s<.997,n.focus.visible=e>=Qn,!n.focus.visible)return;let{tuck:r,float:o}=Jf(t),a=.125,l=.47+.29*Math.cos(a)+.69*zh(a),c=1.105+.69*Math.cos(a)-.29*zh(a);n.focus.position.set(l*(1-i),.23*zh(i*Sx)-.075*(1-i)+.85*i+o+.7*r,c*(1-i)+1.75*i),n.focus.rotation.y=(1-i)*(a-.78)+.024*i+o*1.37,n.focus.rotation.x=-.082*i,n.focus.scale.setScalar(1+.36*i-.33*r);let h=z((e-Qn)/.52);n.giftPlate.position.y=-.39*(1-h),n.giftPlate.scale.set(.68*h,.94+.06*h,.68*h),n.giftPlate.visible=h>.005}var{PI:aw,sin:o3,min:lw,max:Ex,abs:a3}=Math,Cx=n=>1-(1-lw(1,Ex(0,n)))**3;function cw(n){let t=new Uint8Array(36864);for(let r=0;r<9216;r++){let o=Math.hypot(r%96-47.5,Math.floor(r/96)-47.5)/47.5;t.set([255,255,255,255*Cx((1-o)/.31)],r*4)}let i=new Js(t,96,96);i.magFilter=i.minFilter=tn,i.needsUpdate=!0;let s=new Ui(1,1);return[0,1,2].map(()=>{let r=new $e(s,new Ut({map:i,color:5710356,transparent:!0,depthWrite:!1}));return r.rotation.x=-aw/2,n.add(r),r})}function hw(n){let{model:e,node:t}=n,i=new Ni(new Aa(1,0),new sn({roughness:.95}),30);i.frustumCulled=!1;let s=[13005105,16763761,16770729,14915920].map(l=>new Oe(l));for(let l=0;l<30;l++)i.setColorAt(l,s[l%4]);e.add(i);let r=Wa.map(([l,c])=>{let h=new Ln(16753476,0,1,2);return h.position.set(l,2.565,c+.04),e.add(h),h}),o=Array.from({length:8},(l,c)=>{let h=t["Berry"+c];return h.userData.ripe={y:h.position.y,z:h.rotation.z,scale:h.scale.toArray()},h}),a=cw(e);return e.traverse(l=>{if(!l.isMesh)return;let c=l.material;!c.bumpMap&&c.map&&["Butter sponge","Toasted sponge","Wild strawberries"].includes(c.name)&&(c.bumpMap=c.map,c.bumpScale=c.name==="Wild strawberries"?.56:1.15,c.needsUpdate=!0),c.name==="Strawberry coulis"&&(c.envMapIntensity=1.18)}),{grain:i,fruit:o,lights:r,shadows:a,toss:new gt,tools:r0(t,e)}}function uw(n,e){n.traverse(t=>{t.morphTargetInfluences&&(t.morphTargetInfluences[0]=e)})}function Rx(n,e){let{age:t,phase:i}=e,{grain:s,fruit:r,lights:o,shadows:a,toss:l}=n.bakery??=hw(n),c=i==="cutting"||i==="dragging"?e.cutTime:i==="served"?3.65:0,{slide:h,lift:u,gap:f}=Kf(c),d=vh(t),p=e.reduced?0:i==="blowing"?z((e.blowTime-1.04)/.45):["ready","dragging","cutting"].includes(i)?1-z((c-1.42)/.79):0;n.root.rotation.x=wo+h*.058+p*.083,n.root.rotation.y=d.tilt-p*(.485-.158*z((c-.64)/.36));let x=n.node;o0(n,e,c),x.Plate.position.y=d.plate,x.Plate.visible=t>0;for(let y=0;y<3;y++){let v=d.layers[y],_=a[y];_.visible=v.u>0&&(y===0||v.height>.001)&&h===0,_.position.y=v.y-v.height+.003,_.scale.setScalar((y===0?2.93:2.58)+v.height*.24),_.material.opacity=(y===0?.48:.28)*v.u/(1+v.height*2);for(let b of["","Slice"]){let M=x[b+"Layer"+(y+1)];if(M.visible=v.u>0,M.position.y=v.y,M.rotation.z=v.lean,M.scale.set(v.sx,v.sy,v.sx),y===2)continue;let A=x[b+"Cream"+(y+1)];A.visible=v.spread>.01,A.position.y=v.fillingY;let C=Ex(.001,v.spread*v.bulge);A.scale.set(C,v.compression,C),uw(A,v.squeeze)}}for(let y of[x.Glaze,x.GlazePiece])y.visible=d.coat>0,y.morphTargetInfluences[0]=d.pour,y.morphTargetInfluences[1]=d.coat-d.pour;r.forEach((y,v)=>{let _=bh(t,v),b=y.userData.ripe;y.visible=_.drop>0,y.position.y=b.y+_.lift,y.rotation.z=b.z+_.wobble;let M=1+_.squash*.5;y.scale.set(b.scale[0]*M,b.scale[1]*(1-_.squash),b.scale[2]*M)});let g=0;e.reduced||Sh(t,e.limited,(y,v,_,b,M,A)=>{l.position.set(y,v,_),l.rotation.set(M+A*12,17*A-M,M*.5),l.scale.set(b*1.32,b*.78,b),l.updateMatrix(),s.setMatrixAt(g++,l.matrix)}),s.visible=g>0,s.count=g,g&&(s.instanceMatrix.needsUpdate=!0);for(let y of n.slices)c>=Qn&&(y.visible=!1),y.position.x=.47*h+f,y.position.z=1.105*h,y.position.y+=u,y.rotation.y=h*.125;let m=n.width/4.1;for(let y=0;y<4;y++){let v=x["Candle"+(y+1)],_=Mh(t,y),b=i==="lit"||i==="assembling"?0:i==="blowing"?Cx((e.blowTime-.62)/.71):1;v.visible=_.u>0&&b<1,v.position.y=1.68+_.lift+b*1.67,v.scale.setScalar(1-b),o[y].distance=m*3.85;let M=e.air;o[y].position.x=Wa[y][0]+(i==="lit"&&M?M.level*M.dir*.078:0),o[y].intensity=.28*Zf(e,y)*m*m,o[y].visible=e.chapter==="cake"&&["assembling","lit","blowing"].includes(i)}Ax(n,c,e)}function Ix(n,e,t,i,s,r){let{shade:o,warmth:a}=_h(r);e.intensity=1.55-1.04*o,t.intensity=1.54-.62*o,i.intensity=1.27-.85*o,n.environmentIntensity=.58-.32*o;for(let l of s){let c=r.chapter==="cake"&&["assembling","lit","blowing"].includes(r.phase);!l.reflector&&c&&(l.reflector=new Ln(16752197,0,1,2),n.add(l.reflector));let h=l.reflector;if(!h||(h.visible=c&&l.root.visible,!h.visible))continue;let u=l.width/l.size,f=l.name==="mochi"?1:-1;h.position.copy(l.root.position),h.position.x+=f*.76*u,h.position.y+=.45*u,h.position.z+=1.32*u,h.distance=2.65*u,h.intensity=a*1.32*u*u}}var{PI:vr,sin:Ft,cos:bi,pow:fw,max:dw,min:h3}=Math;function Px(n,e=!1){let t=e?7:11,i=e?6:10,s=[],r=[],o=[];for(let g=-1;g<=3;g++){let m=g<0?6:10-g;for(let y=0;y<m;y++){let v=2*vr*y/m+.772*g+.043*Ft(y*23)+n*1.1,_=g<0,b=(.82-.131*g)*(1+.054*Ft(y*8+g)),M=s.length;for(let A=0;A<=t;A++){let C=A/t,S=_?.21*Ft(vr*C):(.39+.04*g)*fw(Ft(vr*C*.87),.8)*(.55+.85*C);for(let T=0;T<=i;T++){let R=2*T/i-1,P=R*R,N=C+(_?0:C**4*(.074*Ft(vr*P)-.13*P**3)),B=S*R+.072*C*C,O=.026*bi(R*25)*C,D=n===1?.022:n===2?.868:.935,G=.28+.4*N+.093*P+.082*C**7+O-.021*g+.038*bi(2*v+C),k=new Oe().setHSL(_?.381+.052*C:D+.048*C,_?.32:.92,_?.22+.212*C-.08*R:G,Rt),Y=s.length;A&&T&&r.push(Y-i-2,Y-i-1,Y,Y-i-2,Y,Y-1),s.push({f:N,r:B,rise:.118*Ft(vr*N)+P*S*.33+.025*C*Ft(8*R+v),col:k,transmission:_?.035:(.13+.62*N**3+.25*P)*(.74+.26*Ft(R*16))})}}o.push({a:v,first:M,last:s.length,length:b,row:g})}}let a=s.length;for(let g=0;g<56;g++){let m=2.39996*g,y=.023*Math.sqrt(g),v=y*bi(m),_=y*Ft(m),b=.44-y*.43,M=s.length;s.push({x:v,y:_,z:b,col:new Oe(16776930)});for(let A=0;A<6;A++){let C=A*vr/3;s.push({x:v+.031*bi(C),y:_+.031*Ft(C),z:b-.038,col:new Oe(g%3?16755228:15231517)}),r.push(M,M+A+1,M+1+(A+1)%6)}}let l=new Jt,c=()=>new Lt(new Float32Array(s.length*3),3).setUsage(vf),h=c(),u=c();l.setIndex(r),l.setAttribute("position",h),l.setAttribute("color",u);let f=new $e(l,new Ut({vertexColors:!0,side:Sn,toneMapped:!1}));f.frustumCulled=!1;let d=-10,p=-1,x=-1;return f.grow=({open:g=1,scatter:m=0,time:y=0,sun:v=0}={})=>{if(p===g&&x===m&&Math.abs(y-d)<(e?.11:.055))return;d=y,p=g,x=m;for(let{a:b,first:M,last:A,length:C,row:S}of o){let T=S<0,R=z((g-S*.125-.04*(1+Ft(8*b)))/.54),P=z((m-.043*(S+1)-.06*(1+Ft(3*b)))/.69),N=.14+S*.023+(T?1.76:1.64-.256*S)*R+.032*Ft(b*3+y),B=b+.09*R+P*(1.1+Ft(5*b)),O=bi(B),D=Ft(B),G=Ft(N),k=bi(N),Y=C*(1-.97*P)*(T?.46+.54*R:1),ee=P*(2.55+.89*bi(5*b))*bi(b+P),se=P*(1.59*Ft(b+P)+.55),he=(.42+.28*Ft(y*.84+b)+.76*dw(0,bi(b-2.25+v)))*(.56+.44*R);for(let ge=M;ge<A;ge++){let{f:Ie,r:_e,rise:Q,col:re,transmission:de}=s[ge],pe=Y*(Ie*G+.138*Ft(vr*Ie))+.047,Re=Y*_e*(.55+.45*R);h.setXYZ(ge,ee+O*pe-D*Re,se+D*pe+O*Re,Y*(Ie*k+Q)+S*.057);let Pe=he*de;u.setXYZ(ge,re.r+Pe,re.g+Pe*.62,re.b+Pe*.33)}}let _=z((g-.55)/.38)*(1-z(m*2));for(let b=a;b<s.length;b++){let{x:M,y:A,z:C,col:S}=s[b];h.setXYZ(b,M*_,A*_,C*_),u.setXYZ(b,S.r,S.g,S.b)}h.needsUpdate=u.needsUpdate=!0,f.rotation.set(-.68+.52*g+.07*Ft(y*.78),.21*bi(n+y*.41),.13*Ft(y*.64)),f.scale.setScalar((.68+.32*g)*(1-z((m-.77)/.23)))},f.grow({open:0}),f}var Dx=["balloon","lilac","honey","mint"],Lx=[1.04,.91,1.07,.87],Td=new V;function Nx(n){let e=n.mixer=new Ua(n.model);for(let i of n.model.animations){let s=e.clipAction(i).play();s.paused=!0,n[i.name]=s}let t=n.node;n.samples=[t.Flight.quaternion,t.Trail.quaternion,t.Tip.quaternion,t.Inflated.scale,t.Tie.position].map(i=>({value:i,sample:i.clone()})),n.skin=[n.node.Shell,n.node.Stardust].map(i=>{i.geometry=i.geometry.clone();let s=i.geometry.attributes.position;return{part:i,pos:s,rest:s.array.slice()}}),n.shreds=Array.from({length:10},(i,s)=>n.node["Shred"+s])}function Ux(n,e){let t=n.index,i=n.el.parentNode;if(e.sky){let f=e.sky,d=f.bodies[t];if(!d?.active||d.age>=yi+.79||f.reduced&&d.split){n.root.visible=!1;return}let p=f.reduced?0:Math.max(0,f.time-Qa[t]),x=Math.max(0,d.age-yi+.131);n.Rise.time=Math.min(p*Lx[t],2.779),n.Float.time=p%n.Float.getClip().duration,n.Pop.time=Math.min(.909,x);for(let{value:b,sample:M}of n.samples)b.copy(M);n.mixer.update(0);for(let{value:b,sample:M}of n.samples)M.copy(b);let{Flight:g,Drift:m,Inflated:y,Trail:v,Tip:_}=n.node;g.position.set(0,0,0),g.scale.setScalar(1),m.position.set(0,0,.12*Math.cos(p+t)),g.rotation.z+=d.swing*.22,v.rotation.z+=d.swing,_.rotation.z+=d.tail-d.swing,v.scale.y=d.stretch,y.visible=!d.split,y.scale.x*=1+d.squeeze*.46,y.scale.y*=1-d.squeeze,y.scale.z*=1+d.squeeze*.5,n.node.Tie.position.y+=.97*d.squeeze;for(let b of n.shreds)b.visible=d.split&&x<.79;if(!d.split&&(d.dent>.001||n.pressed)){n.pressed=d.dent>.001;for(let{part:b,pos:M,rest:A}of n.skin){for(let C=0;C<A.length;C+=3){let S=A[C],T=A[C+1],R=A[C+2],P=Math.max(0,S*d.nx/.91-T*d.ny/1.07),N=n.pressed?1-d.dent*P**5:1;M.setXYZ(C/3,S*N,T*N,R*N)}M.needsUpdate=!0,!e.limited&&b===n.node.Shell&&b.geometry.computeVertexNormals()}}return}let s=e.flightStart===null?-1:e.elapsed-e.flightStart-Qa[t],r=e.popAt[t],o=r==null?0:e.elapsed-r;if(s<0&&!e.reduced||e.flightStart===null||o>=.91){n.root.visible=!1;return}let a=Math.max(0,s-o);n.Rise.time=e.reduced?2.77:Math.min(a*Lx[t],n.Rise.getClip().duration-1e-5),n.Float.time=e.reduced?0:a%n.Float.getClip().duration,n.Pop.time=Math.min(.909,Math.max(0,o)),n.mixer.update(0),n.node.Inflated.visible=o<.135;for(let f of n.shreds)f.visible=o>.115&&o<.79;let l=n.node.Flight,c=n.node.Drift;Td.copy(c.position).multiply(l.scale).applyQuaternion(l.quaternion).add(l.position);let h=Td.x*n.width/4.2,u=-Td.y*n.width/4.2;i.bubble={dx:h,dy:u},i.style.setProperty("--hit","translate("+h.toFixed(2)+"px,"+u.toFixed(2)+"px) scale("+l.scale.x.toFixed(3)+")")}function Ad(n,e){if(e===yf)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),n;if(e===mo||e===Va){let t=n.getIndex();if(t===null){let o=[],a=n.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);n.setIndex(o),t=n.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),n}let i=t.count-2,s=[];if(e===mo)for(let o=1;o<=i;o++)s.push(t.getX(0)),s.push(t.getX(o)),s.push(t.getX(o+1));else for(let o=0;o<i;o++)o%2===0?(s.push(t.getX(o)),s.push(t.getX(o+1)),s.push(t.getX(o+2))):(s.push(t.getX(o+2)),s.push(t.getX(o+1)),s.push(t.getX(o)));s.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=n.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),n}var Vh=class extends mi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Dd(t)}),this.register(function(t){return new Nd(t)}),this.register(function(t){return new Gd(t)}),this.register(function(t){return new Wd(t)}),this.register(function(t){return new Xd(t)}),this.register(function(t){return new Fd(t)}),this.register(function(t){return new Od(t)}),this.register(function(t){return new Bd(t)}),this.register(function(t){return new kd(t)}),this.register(function(t){return new Ld(t)}),this.register(function(t){return new zd(t)}),this.register(function(t){return new Ud(t)}),this.register(function(t){return new Hd(t)}),this.register(function(t){return new Vd(t)}),this.register(function(t){return new Id(t)}),this.register(function(t){return new qd(t)}),this.register(function(t){return new Yd(t)})}load(e,t,i,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=zi.extractUrlBase(e);o=zi.resolveURL(c,this.path)}else o=zi.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new lo(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},i,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,i,s){let r,o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===zx){try{o[it.KHR_BINARY_GLTF]=new Zd(e)}catch(u){s&&s(u);return}r=JSON.parse(o[it.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new tp(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],f=r.extensionsRequired||[];switch(u){case it.KHR_MATERIALS_UNLIT:o[u]=new Pd;break;case it.KHR_DRACO_MESH_COMPRESSION:o[u]=new Kd(r,this.dracoLoader);break;case it.KHR_TEXTURE_TRANSFORM:o[u]=new Jd;break;case it.KHR_MESH_QUANTIZATION:o[u]=new $d;break;default:f.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(i,s)}parseAsync(e,t){let i=this;return new Promise(function(s,r){i.parse(e,t,s,r)})}};function pw(){let n={};return{get:function(e){return n[e]},add:function(e,t){n[e]=t},remove:function(e){delete n[e]},removeAll:function(){n={}}}}var it={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Id=class{constructor(e){this.parser=e,this.name=it.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let i=0,s=t.length;i<s;i++){let r=t[i];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,i="light:"+e,s=t.cache.get(i);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,h=new Oe(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],nn);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new fs(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Ln(h),c.distance=u;break;case"spot":c=new Da(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Mi(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(i,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,i=this.parser,r=i.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return i._getNodeRef(t.cache,a,l)})}},Pd=class{constructor(){this.name=it.KHR_MATERIALS_UNLIT}getMaterialType(){return Ut}extendParams(e,t,i){let s=[];e.color=new Oe(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],nn),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(i.assignTexture(e,"map",r.baseColorTexture,Rt))}return Promise.all(s)}},Ld=class{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},Dd=class{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:bn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(i.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(i.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(i.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new qe(a,a)}return Promise.all(r)}},Nd=class{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_DISPERSION}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:bn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},Ud=class{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:bn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(i.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(i.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},Fd=class{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_SHEEN}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:bn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new Oe(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=s.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],nn)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(i.assignTexture(t,"sheenColorMap",o.sheenColorTexture,Rt)),o.sheenRoughnessTexture!==void 0&&r.push(i.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},Od=class{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:bn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(i.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},Bd=class{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_VOLUME}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:bn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(i.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new Oe().setRGB(a[0],a[1],a[2],nn),Promise.all(r)}},kd=class{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_IOR}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:bn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},zd=class{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_SPECULAR}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:bn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(i.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new Oe().setRGB(a[0],a[1],a[2],nn),o.specularColorTexture!==void 0&&r.push(i.assignTexture(t,"specularColorMap",o.specularColorTexture,Rt)),Promise.all(r)}},Vd=class{constructor(e){this.parser=e,this.name=it.EXT_MATERIALS_BUMP}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:bn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(i.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},Hd=class{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:bn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(i.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},Gd=class{constructor(e){this.parser=e,this.name=it.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,i=t.json,s=i.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},Wd=class{constructor(e){this.parser=e,this.name=it.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,i=this.parser,s=i.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=i.textureLoader;if(a.uri){let c=i.options.manager.getHandler(a.uri);c!==null&&(l=c)}return i.loadTextureImage(e,o.source,l)}},Xd=class{constructor(e){this.parser=e,this.name=it.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,i=this.parser,s=i.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=i.textureLoader;if(a.uri){let c=i.options.manager.getHandler(a.uri);c!==null&&(l=c)}return i.loadTextureImage(e,o.source,l)}},qd=class{constructor(e){this.name=it.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,i=t.bufferViews[e];if(i.extensions&&i.extensions[this.name]){let s=i.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let l=s.byteOffset||0,c=s.byteLength||0,h=s.count,u=s.byteStride,f=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,f,s.mode,s.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(d),h,u,f,s.mode,s.filter),d})})}else return null}},Yd=class{constructor(e){this.name=it.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,i=t.nodes[e];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;let s=t.meshes[i.mesh];for(let c of s.primitives)if(c.mode!==Vn.TRIANGLES&&c.mode!==Vn.TRIANGLE_STRIP&&c.mode!==Vn.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=i.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(h=>(l[c]=h,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],f=c[0].count,d=[];for(let p of u){let x=new Je,g=new V,m=new Nt,y=new V(1,1,1),v=new Ni(p.geometry,p.material,f);for(let _=0;_<f;_++)l.TRANSLATION&&g.fromBufferAttribute(l.TRANSLATION,_),l.ROTATION&&m.fromBufferAttribute(l.ROTATION,_),l.SCALE&&y.fromBufferAttribute(l.SCALE,_),v.setMatrixAt(_,x.compose(g,m,y));for(let _ in l)if(_==="_COLOR_0"){let b=l[_];v.instanceColor=new us(b.array,b.itemSize,b.normalized)}else _!=="TRANSLATION"&&_!=="ROTATION"&&_!=="SCALE"&&p.geometry.setAttribute(_,l[_]);gt.prototype.copy.call(v,p),this.parser.assignFinalMaterial(v),d.push(v)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}},zx="glTF",ol=12,Fx={JSON:1313821514,BIN:5130562},Zd=class{constructor(e){this.name=it.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,ol),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==zx)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-ol,r=new DataView(e,ol),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let l=r.getUint32(o,!0);if(o+=4,l===Fx.JSON){let c=new Uint8Array(e,ol+o,a);this.content=i.decode(c)}else if(l===Fx.BIN){let c=ol+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Kd=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=it.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let i=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let h in o){let u=Qd[h]||h.toLowerCase();a[u]=o[h]}for(let h in e.attributes){let u=Qd[h]||h.toLowerCase();if(o[h]!==void 0){let f=i.accessors[e.attributes[h]],d=Fo[f.componentType];c[u]=d.name,l[u]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,f){s.decodeDracoFile(h,function(d){for(let p in d.attributes){let x=d.attributes[p],g=l[p];g!==void 0&&(x.normalized=g)}u(d)},a,c,nn,f)})})}},Jd=class{constructor(){this.name=it.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},$d=class{constructor(){this.name=it.KHR_MESH_QUANTIZATION}},Hh=class extends Fi{constructor(e,t,i,s){super(e,t,i,s)}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=i[r+o];return t}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,h=s-t,u=(i-t)/h,f=u*u,d=f*u,p=e*c,x=p-c,g=-2*d+3*f,m=d-f,y=1-g,v=m-f+u;for(let _=0;_!==a;_++){let b=o[x+_+a],M=o[x+_+l]*h,A=o[p+_+a],C=o[p+_]*h;r[_]=y*b+v*M+g*A+m*C}return r}},mw=new Nt,jd=class extends Hh{interpolate_(e,t,i,s){let r=super.interpolate_(e,t,i,s);return mw.fromArray(r).normalize().toArray(r),r}},Vn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Fo={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Ox={9728:en,9729:tn,9984:Ac,9985:co,9986:ir,9987:Jn},Bx={33071:ai,33648:Kr,10497:hs},Ed={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Qd={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Ss={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},gw={CUBICSPLINE:void 0,LINEAR:qs,STEP:Xs},Cd={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function xw(n){return n.DefaultMaterial===void 0&&(n.DefaultMaterial=new sn({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Kn})),n.DefaultMaterial}function br(n,e,t){for(let i in t.extensions)n[i]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[i]=t.extensions[i])}function Mi(n,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(n.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function yw(n,e,t){let i=!1,s=!1,r=!1;for(let c=0,h=e.length;c<h;c++){let u=e[c];if(u.POSITION!==void 0&&(i=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),i&&s&&r)break}if(!i&&!s&&!r)return Promise.resolve(n);let o=[],a=[],l=[];for(let c=0,h=e.length;c<h;c++){let u=e[c];if(i){let f=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):n.attributes.position;o.push(f)}if(s){let f=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):n.attributes.normal;a.push(f)}if(r){let f=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):n.attributes.color;l.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],f=c[2];return i&&(n.morphAttributes.position=h),s&&(n.morphAttributes.normal=u),r&&(n.morphAttributes.color=f),n.morphTargetsRelative=!0,n})}function _w(n,e){if(n.updateMorphTargets(),e.weights!==void 0)for(let t=0,i=e.weights.length;t<i;t++)n.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(n.morphTargetInfluences.length===t.length){n.morphTargetDictionary={};for(let i=0,s=t.length;i<s;i++)n.morphTargetDictionary[t[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function vw(n){let e,t=n.extensions&&n.extensions[it.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Rd(t.attributes):e=n.indices+":"+Rd(n.attributes)+":"+n.mode,n.targets!==void 0)for(let i=0,s=n.targets.length;i<s;i++)e+=":"+Rd(n.targets[i]);return e}function Rd(n){let e="",t=Object.keys(n).sort();for(let i=0,s=t.length;i<s;i++)e+=t[i]+":"+n[t[i]]+";";return e}function ep(n){switch(n){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function bw(n){return n.search(/\.jpe?g($|\?)/i)>0||n.search(/^data\:image\/jpeg/)===0?"image/jpeg":n.search(/\.webp($|\?)/i)>0||n.search(/^data\:image\/webp/)===0?"image/webp":n.search(/\.ktx2($|\?)/i)>0||n.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var Mw=new Je,tp=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new pw,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let i=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;i=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);s=i&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||i&&s<17||r&&o<98?this.textureLoader=new Ia(this.options.manager):this.textureLoader=new Na(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new lo(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let i=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:i,userData:{}};return br(r,a,s),Mi(a,s),Promise.all(i._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],i=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(i[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,i){if(e.refs[t]<=1)return i;let s=i.clone(),r=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,h]of o.children.entries())r(h,a.children[c])};return r(i,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let i=0;i<t.length;i++){let s=e(t[i]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let i=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&i.push(r)}return i}getDependency(e,t){let i=e+":"+t,s=this.cache.get(i);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(i,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let i=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return i.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],i=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[it.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){i.load(zi.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(i){let s=t.byteLength||0,r=t.byteOffset||0;return i.slice(r,r+s)})}loadAccessor(e){let t=this,i=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=Ed[s.type],a=Fo[s.componentType],l=s.normalized===!0,c=new a(s.count*o);return Promise.resolve(new Lt(c,o,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],l=Ed[s.type],c=Fo[s.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,f=s.byteOffset||0,d=s.bufferView!==void 0?i.bufferViews[s.bufferView].byteStride:void 0,p=s.normalized===!0,x,g;if(d&&d!==u){let m=Math.floor(f/d),y="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+m+":"+s.count,v=t.cache.get(y);v||(x=new c(a,m*d,s.count*d/h),v=new to(x,d/h),t.cache.add(y,v)),g=new no(v,l,f%d/h,p)}else a===null?x=new c(s.count*l):x=new c(a,f,s.count*l),g=new Lt(x,l,p);if(s.sparse!==void 0){let m=Ed.SCALAR,y=Fo[s.sparse.indices.componentType],v=s.sparse.indices.byteOffset||0,_=s.sparse.values.byteOffset||0,b=new y(o[1],v,s.sparse.count*m),M=new c(o[2],_,s.sparse.count*l);a!==null&&(g=new Lt(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let A=0,C=b.length;A<C;A++){let S=b[A];if(g.setX(S,M[A*l]),l>=2&&g.setY(S,M[A*l+1]),l>=3&&g.setZ(S,M[A*l+2]),l>=4&&g.setW(S,M[A*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=p}return g})}loadTexture(e){let t=this.json,i=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let l=i.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,i){let s=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,i).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let f=(r.samplers||{})[o.sampler]||{};return h.magFilter=Ox[f.magFilter]||tn,h.minFilter=Ox[f.minFilter]||Jn,h.wrapS=Bx[f.wrapS]||hs,h.wrapT=Bx[f.wrapT]||hs,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==en&&h.minFilter!==tn,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let i=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let o=s.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=i.getDependency("bufferView",o.bufferView).then(function(u){c=!0;let f=new Blob([u],{type:o.mimeType});return l=a.createObjectURL(f),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(l).then(function(u){return new Promise(function(f,d){let p=f;t.isImageBitmapLoader===!0&&(p=function(x){let g=new Gt(x);g.needsUpdate=!0,f(g)}),t.load(zi.resolveURL(u,r.path),p,void 0,d)})}).then(function(u){return c===!0&&a.revokeObjectURL(l),Mi(u,o),u.userData.mimeType=o.mimeType||bw(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[e]=h,h}assignTexture(e,t,i,s){let r=this;return this.getDependency("texture",i.index).then(function(o){if(!o)return null;if(i.texCoord!==void 0&&i.texCoord>0&&(o=o.clone(),o.channel=i.texCoord),r.extensions[it.KHR_TEXTURE_TRANSFORM]){let a=i.extensions!==void 0?i.extensions[it.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=r.associations.get(o);o=r.extensions[it.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,i=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+i.uuid,l=this.cache.get(a);l||(l=new oo,xn.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,l.sizeAttenuation=!1,this.cache.add(a,l)),i=l}else if(e.isLine){let a="LineBasicMaterial:"+i.uuid,l=this.cache.get(a);l||(l=new ro,xn.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,this.cache.add(a,l)),i=l}if(s||r||o){let a="ClonedMaterial:"+i.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=i.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(i))),i=l}e.material=i}getMaterialType(){return sn}loadMaterial(e){let t=this,i=this.json,s=this.extensions,r=i.materials[e],o,a={},l=r.extensions||{},c=[];if(l[it.KHR_MATERIALS_UNLIT]){let u=s[it.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),c.push(u.extendParams(a,r,t))}else{let u=r.pbrMetallicRoughness||{};if(a.color=new Oe(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let f=u.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],nn),a.opacity=f[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",u.baseColorTexture,Rt)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=Sn);let h=r.alphaMode||Cd.OPAQUE;if(h===Cd.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===Cd.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Ut&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new qe(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==Ut&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Ut){let u=r.emissiveFactor;a.emissive=new Oe().setRGB(u[0],u[1],u[2],nn)}return r.emissiveTexture!==void 0&&o!==Ut&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,Rt)),Promise.all(c).then(function(){let u=new o(a);return r.name&&(u.name=r.name),Mi(u,r),t.associations.set(u,{materials:e}),r.extensions&&br(s,u,r),u})}createUniqueName(e){let t=mt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,i=this.extensions,s=this.primitiveCache;function r(a){return i[it.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return kx(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],h=vw(c),u=s[h];if(u)o.push(u.promise);else{let f;c.extensions&&c.extensions[it.KHR_DRACO_MESH_COMPRESSION]?f=r(c):f=kx(new Jt,c,t),s[h]={primitive:c,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){let t=this,i=this.json,s=this.extensions,r=i.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let h=o[l].material===void 0?xw(this.cache):this.getDependency("material",o[l].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let d=0,p=h.length;d<p;d++){let x=h[d],g=o[d],m,y=c[d];if(g.mode===Vn.TRIANGLES||g.mode===Vn.TRIANGLE_STRIP||g.mode===Vn.TRIANGLE_FAN||g.mode===void 0)m=r.isSkinnedMesh===!0?new ya(x,y):new $e(x,y),m.isSkinnedMesh===!0&&m.normalizeSkinWeights(),g.mode===Vn.TRIANGLE_STRIP?m.geometry=Ad(m.geometry,Va):g.mode===Vn.TRIANGLE_FAN&&(m.geometry=Ad(m.geometry,mo));else if(g.mode===Vn.LINES)m=new va(x,y);else if(g.mode===Vn.LINE_STRIP)m=new $s(x,y);else if(g.mode===Vn.LINE_LOOP)m=new ba(x,y);else if(g.mode===Vn.POINTS)m=new Ma(x,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(m.geometry.morphAttributes).length>0&&_w(m,r),m.name=t.createUniqueName(r.name||"mesh_"+e),Mi(m,r),g.extensions&&br(s,m,g),t.assignFinalMaterial(m),u.push(m)}for(let d=0,p=u.length;d<p;d++)t.associations.set(u[d],{meshes:e,primitives:d});if(u.length===1)return r.extensions&&br(s,u[0],r),u[0];let f=new Tt;r.extensions&&br(s,f,r),t.associations.set(f,{meshes:e});for(let d=0,p=u.length;d<p;d++)f.add(u[d]);return f})}loadCamera(e){let t,i=this.json.cameras[e],s=i[i.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return i.type==="perspective"?t=new Kt(Sf.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):i.type==="orthographic"&&(t=new ki(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),i.name&&(t.name=this.createUniqueName(i.name)),Mi(t,i),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],i=[];for(let s=0,r=t.joints.length;s<r;s++)i.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?i.push(this.getDependency("accessor",t.inverseBindMatrices)):i.push(null),Promise.all(i).then(function(s){let r=s.pop(),o=s,a=[],l=[];for(let c=0,h=o.length;c<h;c++){let u=o[c];if(u){a.push(u);let f=new Je;r!==null&&f.fromArray(r.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new _a(a,l)})}loadAnimation(e){let t=this.json,i=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],l=[],c=[],h=[];for(let u=0,f=s.channels.length;u<f;u++){let d=s.channels[u],p=s.samplers[d.sampler],x=d.target,g=x.node,m=s.parameters!==void 0?s.parameters[p.input]:p.input,y=s.parameters!==void 0?s.parameters[p.output]:p.output;x.node!==void 0&&(o.push(this.getDependency("node",g)),a.push(this.getDependency("accessor",m)),l.push(this.getDependency("accessor",y)),c.push(p),h.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let f=u[0],d=u[1],p=u[2],x=u[3],g=u[4],m=[];for(let v=0,_=f.length;v<_;v++){let b=f[v],M=d[v],A=p[v],C=x[v],S=g[v];if(b===void 0)continue;b.updateMatrix&&b.updateMatrix();let T=i._createAnimationTracks(b,M,A,C,S);if(T)for(let R=0;R<T.length;R++)m.push(T[R])}let y=new Qs(r,void 0,m);return Mi(y,s),y})}createNodeMesh(e){let t=this.json,i=this,s=t.nodes[e];return s.mesh===void 0?null:i.getDependency("mesh",s.mesh).then(function(r){let o=i._getNodeRef(i.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=s.weights.length;l<c;l++)a.morphTargetInfluences[l]=s.weights[l]}),o})}loadNode(e){let t=this.json,i=this,s=t.nodes[e],r=i._loadNodeShallow(e),o=[],a=s.children||[];for(let c=0,h=a.length;c<h;c++)o.push(i.getDependency("node",a[c]));let l=s.skin===void 0?Promise.resolve(null):i.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){let h=c[0],u=c[1],f=c[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,Mw)});for(let d=0,p=u.length;d<p;d++)h.add(u[d]);return h})}_loadNodeShallow(e){let t=this.json,i=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let h;if(r.isBone===!0?h=new io:c.length>1?h=new Tt:c.length===1?h=c[0]:h=new gt,h!==c[0])for(let u=0,f=c.length;u<f;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=o),Mi(h,r),r.extensions&&br(i,h,r),r.matrix!==void 0){let u=new Je;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!s.associations.has(h))s.associations.set(h,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let u=s.associations.get(h);s.associations.set(h,{...u})}return s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,i=this.json.scenes[e],s=this,r=new Tt;i.name&&(r.name=s.createUniqueName(i.name)),Mi(r,i),i.extensions&&br(t,r,i);let o=i.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(s.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let h=0,u=l.length;h<u;h++)r.add(l[h]);let c=h=>{let u=new Map;for(let[f,d]of s.associations)(f instanceof xn||f instanceof Gt)&&u.set(f,d);return h.traverse(f=>{let d=s.associations.get(f);d!=null&&u.set(f,d)}),u};return s.associations=c(r),r})}_createAnimationTracks(e,t,i,s,r){let o=[],a=e.name?e.name:e.uuid,l=[];Ss[r.path]===Ss.weights?e.traverse(function(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}):l.push(a);let c;switch(Ss[r.path]){case Ss.weights:c=fi;break;case Ss.rotation:c=di;break;case Ss.translation:case Ss.scale:c=pi;break;default:switch(i.itemSize){case 1:c=fi;break;case 2:case 3:default:c=pi;break}break}let h=s.interpolation!==void 0?gw[s.interpolation]:qs,u=this._getArrayFromAccessor(i);for(let f=0,d=l.length;f<d;f++){let p=new c(l[f]+"."+Ss[r.path],t.array,u,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(p),o.push(p)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let i=ep(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*i;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(i){let s=this instanceof di?jd:Hh;return new s(this.times,this.values,this.getValueSize()/3,i)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function Sw(n,e,t){let i=e.attributes,s=new In;if(i.POSITION!==void 0){let a=t.json.accessors[i.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(s.set(new V(l[0],l[1],l[2]),new V(c[0],c[1],c[2])),a.normalized){let h=ep(Fo[a.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new V,l=new V;for(let c=0,h=r.length;c<h;c++){let u=r[c];if(u.POSITION!==void 0){let f=t.json.accessors[u.POSITION],d=f.min,p=f.max;if(d!==void 0&&p!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(p[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(p[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(p[2]))),f.normalized){let x=ep(Fo[f.componentType]);l.multiplyScalar(x)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}n.boundingBox=s;let o=new vn;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,n.boundingSphere=o}function kx(n,e,t){let i=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){n.setAttribute(a,l)})}for(let o in i){let a=Qd[o]||o.toLowerCase();a in n.attributes||s.push(r(i[o],a))}if(e.indices!==void 0&&!n.index){let o=t.getDependency("accessor",e.indices).then(function(a){n.setIndex(a)});s.push(o)}return rt.workingColorSpace!==nn&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${rt.workingColorSpace}" not supported.`),Mi(n,e),Sw(n,e,t),Promise.all(s).then(function(){return e.targets!==void 0?yw(n,e.targets,t):n})}var Gh=class extends Ks{constructor(){super();let e=new ui;e.deleteAttribute("uv");let t=new sn({side:rn}),i=new sn,s=new Ln(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new $e(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new Ni(e,i,6),a=new gt;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let l=new $e(e,Oo(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new $e(e,Oo(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new $e(e,Oo(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let u=new $e(e,Oo(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let f=new $e(e,Oo(20));f.position.set(3.235,11.486,-12.541),f.scale.set(2.5,2,.1),this.add(f);let d=new $e(e,Oo(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Oo(n){return new Ea({color:0,emissive:16777215,emissiveIntensity:n})}var{PI:Xh,sin:Vt,cos:Wh,max:qh,min:Vx}=Math,Yh=n=>qh(0,Vx(1,n)),ww={desk:[4.4,.72],flower:[2,0],camera:[3.8,0],butterfly:[2.42,0],posy:[2.42,0],cake:[4.1,1.19],lock:[3.22,.41],heart:[2.4,-.046],star:[2.1,0],balloon:[4.2,-.758],mochi:[2.42,1],cocoa:[2.42,1],envelope:[2.42,0]};function Tw(n){let e=new sn({color:16775399,roughness:.73}),t=new sn({color:n.name==="mochi"?16471936:15968813,roughness:.38}),i=new Tt,s=n.name==="mochi"?1:-1,r=new $e(new ao(.34,.31,.245,28),e);i.add(r);let o=new $e(new ao(.329,.324,.057,28),t);o.position.y=-.04,i.add(o);let a=new js(1,13,9);function l(c,h,u,f,d,p,x){let g=new $e(a,e);g.scale.set(d,p,x),g.position.set(h,u,f),c.add(g)}for(let c=-1;c<=1;c++)l(i,c*.235,.194+.078*(1-Math.abs(c)),0,.229,.2,.315);i.position.set(-s*.065,.932,.044),i.rotation.z=s*.105,n.node.Head.add(i),n.hat=i,n.icing=new Tt,l(n.icing,-.037,.401,.618,.079,.057,.055),l(n.icing,-.077,.37,.603,.038,.06,.051),l(n.icing,-.11,.319,.577,.022,.02,.016),n.node.Head.add(n.icing)}function Aw(n,e,t){let{name:i,root:s,node:r}=n;if(i==="lock"){let o=e.lockCue||td(5,e.opening),a=1-o.reach,l=.115*Vt(t*2.8)+.062*Wh(t*1.4)+.19*o.lift*Vt(t*15);r.WingL.rotation.z=-l,r.WingR.rotation.z=l,r.WingL.rotation.y=.12+.08*Vt(t*3),r.WingR.rotation.y=-r.WingL.rotation.y,r.Shackle.position.y=.55+.39*o.lift,r.Shackle.rotation.y=o.hinge*1.52;for(let c of[-1,1]){let h=c>0?r.East:r.West;h.position.set(c*2.03*o.split,.119*Vt(o.split*Xh),0),h.rotation.set(0,-c*o.split*.94,c*o.split*.172)}if(s.rotation.set((.044+.115*e.py)*a,(-.092+.092*Vt(t*.8)+e.px*.255)*a,(-.04+.026*Vt(t))*a),s.scale.multiplyScalar(qh(1e-4,o.arrive)*(1+.087*Vt(o.lift*Xh)+1.4*o.split)),r.Locket.visible=e.opening<3.18,n.gloss){n.gloss.position.set(e.px*1.16,e.py*-1.12+.34,1.3);let c=s.scale.x;n.gloss.distance=3*c,n.gloss.intensity=(.44+o.lift*1.25)*c**1.55}if(e.key&&n.goldKey){let c=e.key;n.goldKey.visible=c.opacity>.005&&o.walk>0,n.goldKey.position.set(c.x-innerWidth/2,innerHeight/2-c.y,c.depth),n.goldKey.rotation.set(c.twist,c.pitch,-c.angle,"ZYX"),n.goldKey.scale.setScalar(c.length*c.opacity)}else r.Key.visible=!1}else if(i==="flower")n.el.dataset.promise?(n.model.grow({open:e.promiseOpen??0,time:t}),s.rotation.set(.19,.13*Vt(t*.9),-.11),s.position.z=170):n.model.grow(e.blooms?.[n.el.dataset.flower]);else if(i==="desk"){let o=t-(e.featherAt??-3),a=e.reduced?0:.055*Vt(t*1.23)+.18*Vt(o*12)*Math.exp(-qh(0,o)*4);r.Quill.rotation.z=a,s.rotation.x=Math.atan(.3),s.position.z=-n.width*.42;let l=n.width/4.4;n.lamp.distance=2.96*l,n.lamp.intensity=(.61+.047*Vt(t*10)+.033*Vt(t*17))*l*l}else if(i==="butterfly"){let{bank:o=-.47,flap:a=.46,lag:l=.04,lift:c=0}=e.wings?.[n.el.dataset.fly]||{};s.rotation.set(-.16-c*.39,.15*Wh(o*3),-o),s.position.z=120+c*48,s.scale.multiplyScalar(1+.19*c),r.Left.rotation.y=a,r.Right.rotation.y=-a,r.LowerLeft.rotation.y=r.LowerRight.rotation.y=-l}else if(i==="posy")s.rotation.set(.04,.1*Wh(t),.35*Vt(t*.65+n.index));else if(i==="camera"){let{rest:o=1,press:a=0,move:l=0,wheel:c=0,focus:h=0,aperture:u=.59,flash:f=0}=e.camera||{};s.rotation.set(.015+.08*o,.18*Vt(t*.79)*o,-.03*o),r.Release.position.z=.746-.055*a,r.Bellows.position.z=.315*l,r.Bellows.scale.set(1+.087*l,1+.087*l,1),r.FocusWheel.rotation.z=.13*Vt(t*.81)*o+c;for(let d=0;d<8;d++)r["Leaf"+d].rotation.z=d*Xh/4-u;n.meter||(n.meter=r.LED.material=r.LED.material.clone(),n.bulb=r.Strobe.material=r.Strobe.material.clone(),n.meter.emissive.set(1572820),n.bulb.emissive.set(16771780)),n.meter.emissiveIntensity=h*2,n.bulb.emissiveIntensity=f*3}else if(i==="mochi"||i==="cocoa")X0(n,e,t);else if(i==="cake")Rx(n,e,t);else if(i==="heart"&&n.el.classList.contains("crystal")){n.ruby&&(n.ruby.value=t);let o=Yh((t-(e.heartAt??-2)+.34)/1.18),a=o*o*(3-2*o);s.rotation.set(.08*a,.39*a*Vt(t*.61),.05*a*Vt(t)),s.scale.multiplyScalar(1+.072*a*qh(0,Vt(4*t))**4)}else if(i==="balloon")Ux(n,e);else if(i==="envelope"){let o=e.letterPose;r.Flap.rotation.x=0,o?(s.position.set(o.x-window.innerWidth*.5,window.innerHeight*.5-o.y,0),s.scale.setScalar(o.size/n.size),s.rotation.set(o.xAngle,o.yAngle,-o.zAngle)):s.rotation.set(.12,-.15*Vt(t*1.8),-.09)}else s.rotation.set(.12,.4*Vt(t*.87+n.index),n.tilt+.046*Wh(t+n.index))}function Hx(n){let e=document.querySelector("#scene"),t,i=new Ks,s=new ki(-1,1,1,-1,1,6500);s.position.z=3050;try{t=new dh({canvas:e,antialias:!n.limited,alpha:!0,powerPreference:"low-power"})}catch{return e.hidden=!0,null}let r=new _o(t),o=new Gh;i.environment=r.fromScene(o,.015).texture,r.dispose(),o.dispose(),i.environmentIntensity=.58;let a=new fs(16773608,1.55),l=new fs(16770508,1.54);a.position.set(-4,6,5),l.position.set(4,2,-4);let c=new Pa(16775927,16767963,1.27);i.add(a,l,c);let h,u,f,d;function p(){h=innerWidth,u=innerHeight,f=I0(h,u,devicePixelRatio,n.limited),d=P0(f),Object.assign(s,{left:-h/2,right:h/2,top:u/2,bottom:-u/2}),s.updateProjectionMatrix(),t.setPixelRatio(f),t.setSize(h,u,!1)}p();let x=new Vh,g=[],m=Lp(async O=>{let D=await x.loadAsync(Ht("models/"+O+".glb"));return D.scene.animations=D.animations,D.scene}),y=tx(i,n),v=new V,_,b,M,A=[];function C(){if(!b||!M||b.mini)return;let O=b.mini=M.clone();O.visible=!1,b.node.Bear.add(O)}let S=!0;e.addEventListener("webglcontextlost",O=>{O.preventDefault(),S=!1,document.querySelectorAll(".printed").forEach(D=>D.classList.remove("printed")),g.forEach(D=>D.el.classList.remove("live")),e.hidden=!0}),e.addEventListener("webglcontextrestored",()=>{S=!0,e.hidden=!1,g.forEach(O=>{O.activate=!0})});async function T(O,D){let G=O.dataset.art;G==="balloon"&&(D=[...document.querySelectorAll(".ball span")].indexOf(O));let k=G==="flower"?null:await m(G==="balloon"?Dx[D]:G),Y=G==="flower"?Px(O.dataset.promise?3:+O.dataset.flower,n.limited):k.clone(),ee=new Tt,se={},[he,ge]=ww[G],Ie=parseFloat(getComputedStyle(O).getPropertyValue("--tilt")||0)*Xh/180;Y.position.y=-ge,ee.add(Y),ee.visible=!1;let _e={name:G,el:O,model:Y,root:ee,node:se,size:he,index:D,tilt:Ie,slices:[]};Y.traverse(Q=>{if(Q.name&&(se[Q.name]=Q),Q.name.startsWith("Slice")&&Q.parent===Y&&(Q.userData.baseY=Q.position.y,_e.slices.push(Q)),Q.isMesh){if(G==="butterfly"&&O.dataset.fly==="1"&&Q.geometry.attributes.color){let re=Q.geometry=Q.geometry.clone(),de=re.attributes.color;for(let pe=0;pe<de.count;pe++){let Re=de.getX(pe),Pe=de.getZ(pe);Pe>Re*1.6&&de.setXYZ(pe,Vx(1,Pe*1.32),de.getY(pe)*.87,Re+.018)}}Q.material?.metalness>.6&&(Q.material.envMapIntensity=1.86),G==="lock"&&["Enamel","Lacquer"].includes(Q.material.name)&&(Q.material.envMapIntensity=.94)}}),G==="heart"&&O.classList.contains("crystal")&&(_e.ruby=bx(Y.getObjectByProperty("isMesh",!0))),G==="lock"&&(_e.goldKey=se.Key,_e.goldKey.visible=!1,i.add(_e.goldKey),_e.gloss=new Ln(16772297,.52,3,1.55),Y.add(_e.gloss)),G==="desk"&&(_e.lamp=new Ln(16752960,0,1,2),_e.lamp.position.set(-1.45,1.56,.06),Y.add(_e.lamp)),G==="balloon"&&Nx(_e),(G==="mochi"||G==="cocoa")&&Tw(_e),i.add(ee),g.push(_e),_e.activate=!0,G==="cocoa"&&(b=_e),G==="camera"&&(M=k),C(),G==="cake"&&(_=_e),(G==="cocoa"||G==="mochi")&&A.push(_e),_&&wx(_,A)}let R=new WeakSet,P=new WeakSet,N=new IntersectionObserver(O=>{for(let{target:D,isIntersecting:G}of O){if(!G){R.delete(D);continue}R.add(D),!P.has(D)&&(P.add(D),T(D,g.length).catch(k=>console.warn("Using rendered artwork",D.dataset.art,k)))}},{rootMargin:n.limited?"15% 0px":"38% 0px"});document.querySelectorAll("[data-art]").forEach(O=>N.observe(O));let B=0;return(O,D)=>{if(!S)return;(h!==innerWidth||u!==innerHeight)&&p();let G=B&&!n.reduced?d(D-B,n.frameInterval||16):f;G!==f&&(f=G,t.setPixelRatio(f),document.body.classList.toggle("economy",n.limited||f<=1)),B=D;for(let k of g){let{el:Y,root:ee}=k;if(k.goldKey&&(k.goldKey.visible=!1),!R.has(Y)&&!(k.name==="envelope"&&n.letterPose)||n.charmScale<.012&&Y.classList.contains("trinket")||k.name==="heart"&&Y.classList.contains("crystal")&&!n.albumUnlocked){ee.visible=!1;continue}let se=Y.getBoundingClientRect();if(ee.visible=se.width>0&&se.top<u+45&&se.bottom>-45&&!Y.parentElement.classList.contains("burst"),k.name==="envelope"&&(ee.visible=!1),n.overPool&&(ee.visible=k.name==="envelope"&&!!n.letterPose&&!n.keepWish),!!ee.visible){if(k.activate&&(Y.classList.add("live"),k.activate=!1),k.width=se.width,ee.position.set(se.left+se.width/2-h/2,u/2-se.top-se.height/2,0),ee.scale.setScalar(se.width/k.size),Aw(k,n,O),n.chapter==="balloons"&&n.cast?.[k.name]?.action==="catch"){let he=k.name==="mochi"?1:-1;(he===1?k.node.ArmR:k.node.ArmL).localToWorld(v.set(he*.147,-.274,.168)),n.cast[k.name].paw={x:v.x+h/2,y:u/2-v.y}}Y.classList.contains("trinket")&&ee.scale.multiplyScalar(n.charmScale??1)}}Ix(i,a,l,c,A,n),_?.focus&&n.chapter==="cake"&&Tx(_,A,n),y(h,u,g.some(k=>k.name==="heart"&&k.el.classList.contains("crystal")&&k.root.visible)),t.render(i,s)}}function al(n){return new Promise((e,t)=>{let i=new Image;i.onload=()=>e(i),i.onerror=t,i.src=Ht(n)})}async function np(n,e,t,i){if(!i.dataset.working){i.dataset.working="true",i.textContent="Making your card\u2026";try{let[s,r,o,a,l]=await Promise.all([al("mobile.webp"),al(n),al("stills/mochi.webp"),al("stills/cocoa.webp"),al("stills/heart.webp"),document.fonts.load("700 178px Corinthia"),document.fonts.load("44px Delius")]),c=document.createElement("canvas");c.width=1200,c.height=1660;let h=c.getContext("2d");h.drawImage(s,0,0,1200,1660),h.fillStyle="#fff8ed30",h.fillRect(0,0,1200,1660),h.strokeStyle="#fff6d8",h.lineWidth=4,h.beginPath(),h.roundRect(35,35,1130,1590,55),h.stroke(),h.fillStyle="#9b2654",h.textAlign="center",h.font="44px Delius",h.fillText("Happy Birthday",600,135),h.font="700 182px Corinthia",h.fillText("Bhargavi",600,273,975);for(let b of[337,863])h.drawImage(l,b-24,91,48,48);let u=724,f=785,d=(1200-u)/2,p=365;h.save(),h.translate(600,p+f/2),h.rotate(-.04),h.translate(-600,-p-f/2),h.shadowColor="#951c4b55",h.shadowBlur=46,h.shadowOffsetY=21,h.fillStyle="#fff9ef",h.fillRect(d-26,p-26,u+52,f+68),h.shadowColor="transparent",h.strokeStyle="#f4c282",h.lineWidth=3,h.strokeRect(d-15,p-15,u+30,f+30);let x=Math.max(u/r.naturalWidth,f/r.naturalHeight),g=u/x,m=f/x;h.drawImage(r,(r.naturalWidth-g)*.5,(r.naturalHeight-m)*.3,g,m,d,p,u,f),h.restore(),h.drawImage(o,45,960,310,310),h.drawImage(a,846,960,310,310),h.fillStyle="#682139",h.font="43px Delius";let y=[""];for(let b of e.trim().split(/\s+/)){let M=(y.at(-1)+" "+b).trim();h.measureText(M).width>930&&y.at(-1)?y.push(b):y[y.length-1]=M}y.forEach((b,M)=>h.fillText(b,600,1354+(M-(y.length-1)/2)*53,960)),h.font="700 89px Corinthia",h.fillStyle="#9b2254",h.fillText(t,600,1537,902);let v=await new Promise(b=>c.toBlob(b,"image/jpeg",.95));if(!v)throw Error();let _=document.createElement("a");_.download="Bhargavi-birthday-card.jpg",_.href=URL.createObjectURL(v),_.textContent="Download your card",i.replaceChildren(_),_.click(),setTimeout(()=>URL.revokeObjectURL(_.href),12e4)}catch{i.textContent="Couldn\u2019t make the card. Try again once your photo loads."}finally{delete i.dataset.working}}}var zo={};by(zo,{chapter:()=>Qh,context:()=>ko,detector:()=>Wx,dive:()=>ap,duck:()=>$h,finaleMix:()=>Ew,fx:()=>dn,kindle:()=>hl,listen:()=>lp,quietCake:()=>cl,setSound:()=>ul,wickTone:()=>op,yearNotes:()=>cp,yearPitch:()=>Xx});var Ze,si,Yt,ip,sp=0,fn=!1,Ts=!1,Jh=.31,rp=!1,ws,Bo,ll,Zh=new Map;function ko(){return Ze||(Ze=new(window.AudioContext||window.webkitAudioContext),si=Ze.createGain(),si.gain.value=0,si.connect(Ze.destination)),Ze.state!=="running"&&Ze.resume().catch(()=>{}),Ze}function ii(n){return Zh.has(n)||Zh.set(n,fetch(Ht("audio/"+n+".mp3")).then(e=>e.arrayBuffer()).then(e=>Ze.decodeAudioData(e)).catch(()=>(Zh.delete(n),null))),Zh.get(n)}function Gx(){if(!Ze.createBiquadFilter)return si;if(Bo)return Bo.input;let n=Ze.createGain(),e=Ze.createGain(),t=Ze.createGain(),i=Ze.createBiquadFilter();i.type="lowpass",i.Q.value=-4.5,t.gain.value=0,n.connect(e),e.connect(si),n.connect(i),i.connect(t),t.connect(si);let s=-1;return Bo={input:n,sync(r){let{depth:o,cutoff:a}=ax(r);if(o===s)return;s=o;let l=Ze.currentTime;i.frequency.setTargetAtTime(Math.min(a,(Ze.sampleRate||44100)*.47),l,.043),e.gain.setTargetAtTime(1-o,l,.034),t.gain.setTargetAtTime(o*1.14,l,.048)}},Bo.sync(0),n}function jh(n,e,t=!1,i=0,s=!1){let r=Ze.createBufferSource(),o=Ze.createGain();return r.buffer=n,r.loop=t,o.gain.value=e,r.connect(o),o.connect(s?Gx():si),r.start(0,i),{node:r,level:o.gain}}async function dn(n,e=1){if(!fn||Ts)return;let t=await ii(n);fn&&t&&!Ts&&(jh(t,["pop","puff"].includes(n)?.4:.55).node.playbackRate.value=e)}function Ew(n){let e={sky:.31,paper:.139,voice:.036,rest:0}[n];if(e===void 0||e===Jh||(Jh=e,Yt?.theme!=="finale"))return;let t=Ze.currentTime;Yt.level.cancelScheduledValues?.(t),Yt.level.setTargetAtTime(e,t,n==="rest"?1.42:n==="voice"?.12:.32),n==="rest"&&Yt.level.setValueAtTime?.(0,t+7.6)}async function Qh(n){if(n==="snapshot"&&(fn&&ii("shutter"),n="portrait"),n!=="cake"&&cl(!1),n!=="finale"&&(Jh=.31),ip===n&&Yt)return;ip=n;let e=++sp;if(!fn)return;n==="balloons"&&ii("pop"),n==="cake"&&(ii("fire"),ii("thump")),n==="wish"&&(ii("dive"),ii("finale"));let t=await ii(n);if(!t||e!==sp||!fn)return;Yt&&(Yt.level.setTargetAtTime(0,Ze.currentTime,.19),Yt.node.stop(Ze.currentTime+1)),Yt=jh(t,0,!0,0,n==="wish"),Yt.theme=n;let i=n==="finale"?Jh:n==="wish"&&ll?.1:rp&&n==="cake"?.087:.31;Yt.level.setTargetAtTime(i,Ze.currentTime,.31)}function cl(n){rp!==n&&(rp=n,Yt?.theme==="cake"&&Yt.level.setTargetAtTime(n?.087:.31,Ze.currentTime,n?.35:.57))}function hl(n){if(!fn||Ts||n<0||n>=1.69){ws?.track&&(ws.track.level.setTargetAtTime(0,Ze.currentTime,.025),ws.track.node.stop(Ze.currentTime+.13)),ws=null;return}if(ws)ws.offset=n;else{let e=ws={offset:n};ii("fire").then(t=>{ws===e&&fn&&t&&e.offset<t.duration&&(e.track=jh(t,.47,!1,e.offset))})}}function op(n){if(!fn||Ts||!Ze?.createOscillator)return;let e=Ze.currentTime,t=Ze.createOscillator(),i=Ze.createGain();t.frequency.value=[587.33,659.25,880,1046.5][n],i.gain.setValueAtTime(0,e),i.gain.linearRampToValueAtTime(.042,e+.009),i.gain.exponentialRampToValueAtTime(1e-4,e+.62),t.connect(i),i.connect(si),t.onended=()=>{t.disconnect(),i.disconnect()},t.start(e),t.stop(e+.65)}function ap(){if(ll?.(),!fn||Ts)return;let n,e=!1;Gx();let t=Yt,i=Ze.currentTime;t?.level.setTargetAtTime(.1,i,.31),ii("dive").then(r=>{if(e||!r||!fn)return;let o=Ze.currentTime-i;o>=r.duration||(n=jh(r,.49,!1,o,!0))});let s=()=>{e||(e=!0,ll=null,Bo?.sync(0),n&&(n.level.setTargetAtTime(0,Ze.currentTime,.045),n.node.stop(Ze.currentTime+.21)),Yt?.theme==="wish"&&Yt.level.setTargetAtTime(.31,Ze.currentTime,.18))};return s.sync=r=>{e||Bo?.sync(r)},ll=s,s}function ul(n){if(fn=n,fn)try{ko(),Qh(ip||"lock"),ii("unlock")}catch{fn=!1,n=!1}else ll?.(),sp++,hl(-1),Yt&&(Yt.node.stop(Ze.currentTime+.18),Yt=null);$h(Ts);let e=document.querySelector(".audio");e.setAttribute("aria-pressed",n),e.setAttribute("aria-label",n?"Turn sound off":"Turn sound on"),e.querySelector("span").textContent=n?"Sound on":"Sound off"}function $h(n){Ts=n,si&&si.gain.setTargetAtTime(fn&&!n?1:0,Ze.currentTime,.045)}document.addEventListener("visibilitychange",()=>{Ze&&(document.hidden?Ze.suspend().catch(()=>{}):fn&&Ze.resume().catch(()=>{}))});function Wx(n){let e,t=0,i=0,s;return(r,o)=>{e??=o;let a=Math.min(o-(s??o),60);s=o;let l=0;for(let d of r)l+=d*d;let c=Math.sqrt(l/r.length);if(o-e<410)return t=t*.86+c*.14,n?.(0,!0),!1;let h=Math.min(t,.064),u=Math.max(.032,Math.min(h*2.5,.14));return n?.(Math.min(1,Math.max(0,(c-h*1.12)/(u*1.4-h))),!1),i=c>u?i+a:Math.max(0,i-a*1.5),i>185}}function lp({ready:n,level:e,blown:t,failed:i}){let s=!0,r,o,a,l;function c(){s&&(s=!1,clearTimeout(l),cancelAnimationFrame(a),o?.disconnect(),r?.getTracks().forEach(f=>f.stop()),$h(!1))}function h(){s&&(c(),i())}async function u(){$h(!0),l=setTimeout(h,18e3);let f=ko(),d=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:!1,noiseSuppression:!1,autoGainControl:!1}});if(!s){d.getTracks().forEach(y=>y.stop());return}r=d;let p=f.createAnalyser();p.fftSize=1024;let x=new Float32Array(p.fftSize),g=Wx(e);o=f.createMediaStreamSource(d),o.connect(p),d.getTracks().forEach(y=>y.addEventListener("ended",h)),n();function m(y){if(s){try{p.getFloatTimeDomainData(x)}catch{return h()}if(g(x,y)){c(),t();return}a=requestAnimationFrame(m)}}a=requestAnimationFrame(m)}return u().catch(h),c}var Cw=[0,2,4,7,9,12,14,16,19,21];function Xx(n){return 261.6256*2**((n.erase?[-7,-3,0,4][n.index]:Cw[n.tone])/12)}var Kh=new Set;function cp(n){if(!fn||Ts||!Ze?.createOscillator)return;ko();let e=Ze.currentTime;for(let t of Kh)t.at>e&&(t.osc.stop(e),Kh.delete(t));n.forEach((t,i)=>{let s=e+i*.094,r=t.erase?.037:.076,o=t.erase?.29:.79;for(let a of[1,2.009]){let l=Ze.createOscillator(),c=Ze.createGain(),h={osc:l,at:s};l.type="sine",l.frequency.setValueAtTime(Xx(t)*a,s),c.gain.setValueAtTime(0,s),c.gain.linearRampToValueAtTime(r*(a===1?1:.214),s+.012),c.gain.exponentialRampToValueAtTime(1e-4,s+o/a),l.connect(c),c.connect(si),l.onended=()=>{Kh.delete(h),l.disconnect(),c.disconnect()},Kh.add(h),l.start(s),l.stop(s+o+.02)}})}var ne=n=>document.querySelector(n),Ai=n=>[...document.querySelectorAll(n)],at=matchMedia("(prefers-reduced-motion: reduce)").matches,$t=(n,e,t)=>{let i=document.createElement(n);return e&&(i.className=e),t&&(i.textContent=t),i},Cr=(n,e,t,i="ease-out")=>n.animate(e,{duration:at?1:t,easing:i});var $x=n=>{let e=ne("#"+n),t=e.querySelector("h2");t&&!e.inert&&(t.tabIndex=-1,t.focus({preventScroll:!0})),e.scrollIntoView({behavior:at?"instant":"smooth",block:"center"})},L={friends:Eh(),reduced:at,flightStart:null,popAt:[],chapter:"lock",elapsed:0,opening:0,px:0,py:0,cheer:0,walk:0,steps:0,age:0,phase:"idle",cutTime:0,blowTime:0,wishTime:0,charmScale:at?1:0},wn=document.body,hp=ne(".haptics"),eu=!1;!at&&typeof navigator.vibrate=="function"&&(hp.hidden=!1,hp.onclick=()=>{eu=!eu,hp.setAttribute("aria-pressed",String(eu)),L.pulse(10)});L.pulse=n=>{if(eu&&!document.hidden)try{navigator.vibrate(n)}catch{}};L.limited=!!navigator.connection?.saveData||["slow-2g","2g","3g"].includes(navigator.connection?.effectiveType)||navigator.deviceMemory<=4||navigator.hardwareConcurrency<=4;L.limited&&wn.classList.add("economy");if(new URLSearchParams(window.location.search).has("draft")){let n=$t("a","draft","Edit draft");n.href="personalise.html",ne("header").append(n)}var Sr=["portrait","snapshot","balloons","cake","wish","finale"],Cs=!1,Ti=!1,pn=!1,uu=!1,dl=!0,Is=!1,wt=ne("#year"),jx=ne("nav"),Yo=()=>{dl=!0};history.scrollRestoration="manual";window.scrollTo({top:0,behavior:"instant"});ne(".audio").onclick=()=>{let n=ne(".audio").getAttribute("aria-pressed")!=="true";uu=!n,ul(n)};function fp(n){let e=n.getBoundingClientRect();return{x:e.left+e.width*.5+(n.bubble?.dx||0),y:e.top+e.height*.5+(n.bubble?.dy||0)}}function Rw(){let n=17,e=()=>(n=n*16807%2147483647)/2147483647;for(let t=0;t<(at?20:L.limited?46:98);t++){let i=t>27,s=$t("i",i?"dust":""),r=e();Object.assign(s.style,{width:(i?e()*4+1:e()*15+6)+"px",left:r*100+"%",top:e()*98+"%",animationDelay:-e()*5+"s",animationDuration:e()*3+1.6+"s"}),ne(".glints").append(s)}}Rw();function Qi(n,e=28,t="burst",i){if(at)return;let{x:s,y:r}=fp(n),o=[i||"#ff638f","#ffe697","#ffeeec","#ffaa97","#ffefff"];for(let a=0;a<e;a++){let l=a%3!==0,c=t==="petal",h=t==="smoke",u=$t("i","particle"),f=a*6.283/e,d=55+Math.random()*Math.min(innerWidth*.43,245),p=Math.cos(f)*d,x=Math.sin(f)*d,g=h?12:l?6+Math.random()*7:13;Object.assign(u.style,{left:s+"px",top:r+"px",width:g+"px",height:(l?g*.65:g)+"px",background:h?"#fffbf0b0":o[a%5],borderRadius:c?"90% 0 90% 0":l&&!h?"2px":"50%",boxShadow:l?"none":"0 0 8px #fffcce",filter:h?"blur(4px)":""}),wn.append(u);let m=h?[{transform:"scale(.5)"},{transform:"translate("+p*.08+"px,-78px) scale(2.7)",opacity:0}]:[{transform:"scale(.25)"},{transform:"translate("+p*.68+"px,"+(x*.68-45)+"px) rotate(140deg)",opacity:1,offset:.42},{transform:"translate("+p+"px,"+(x+105)+"px) rotate(410deg) scale(.62)",opacity:0}];Cr(u,m,(c?1480:800)+Math.random()*650).onfinish=()=>u.remove()}}function Iw(n,e,t=1080,i=0){if(at)return;let s=fp(n),r=fp(e),o=$t("i","particle");Object.assign(o.style,{width:"26px",height:"26px",borderRadius:"100%",background:"radial-gradient(white,#fff59c 20%,#ffae36 48%,transparent 70%)",boxShadow:"0 0 22px #ffee7d",left:s.x-13+"px",top:s.y-13+"px"}),wn.append(o);let a=r.x-s.x,l=r.y-s.y,c=(h,u)=>"translate("+h+"px,"+u+"px)";o.animate([{transform:"scale(.2)"},{transform:c(a*.42+68,l*.5-98)+" scale(1.25)",offset:.48},{transform:c(a,l)+" scale(.47)"}],{duration:t,delay:i,easing:"ease-in-out",fill:"both"}).onfinish=()=>o.remove()}var fu=Ai(".bear"),iu=ne("#pocketNote");ne("#pocketWords").textContent=Ot.bearNote;ne("#pocketSign").textContent=Ot.signature;var $i=O0(L,ne(".speech"),fu),du=K0(L,ne("#portrait"),Ai(".bouquet"));for(let n of Ai(".bouquet"))n.onclick=()=>{Ch(L,"flower"),du.open(+n.dataset.flower),Qi(n,12,"petal"),dn("sparkle")};for(let n of Ai(".visitor"))n.onclick=()=>{Ch(L,"butterfly"),du.fly(+n.dataset.fly),Qi(n,10,"petal"),dn("sparkle"),$i.say(0,"Look who came to wish you!")};var su=ne("#constellation"),Vo=new Set;function yp(n,e,t){let i=!Vo.has(e);Vo.add(e),n.dataset.found="yes",n.setAttribute("aria-label","Read your golden star again"),ne("#reason").textContent=t,ne("#starTrail").textContent="\u2605".repeat(Vo.size)+"\u2606".repeat(5-Vo.size),ne("#starCount").textContent=Vo.size+" of 5 stars found";let s=Vo.size===5,r=ne("#fiveNote");r.hidden=!s,s&&(r.querySelector("p").textContent=Ot.fiveMessage,i&&Qi(n,26,"petal")),$i.close(),su.showModal(),su.scrollTop=0,dn("sparkle"),L.pulse(12)}ne("#balloonStar").onclick=n=>yp(n.currentTarget,"balloons",Ot.balloonReason);for(let n of["photo","cake","wish"]){let e=ne("#"+n+"Star");e.onclick=t=>yp(t.currentTarget,n,Ot[n+"Reason"])}ne("#gardenStar").onclick=n=>yp(n.currentTarget,"garden",Ot.gardenReason);fu.forEach((n,e)=>{n.onclick=()=>{if(!(Ti||pn||L.goodnight!=null)){if(M0(L,e)){$i.close(),iu.showModal(),iu.scrollTop=0,dn("sparkle"),L.pulse?.(16);return}!L.crossing&&L.chapter!=="wish"&&L.chapter!=="finale"&&Qi(n,5),dn("chime",e?.92:1.1),$i.say(e)}}});var qx="",wi=at?Zi:0;L.gardenURL=Ht("garden.webp");var pu=x0(L);function _p(){wi=Zi,pu.begin(wi,0,0),Yo()}ne("#skipIntro").onclick=()=>{if(Ti){vp();return}_p(),wt.focus({preventScroll:!0})};document.addEventListener("keydown",n=>{n.key==="Escape"&&!Cs&&(Ti||wi<Zi)&&(n.preventDefault(),ne("#skipIntro").click())});function Qx(n){if(wt.value=wt.value.replace(/[^0-9]/g,"").slice(0,4),n&&!Ti){wi<Zi&&_p();let e=g0(qx,wt.value);e.length&&!uu&&(ne(".audio").getAttribute("aria-pressed")!=="true"&&ul(!0),cp(e))}qx=wt.value,Ai(".boxes span").forEach((e,t)=>{let i=wt.value[t]||"";i&&i!==e.textContent&&Cr(e,[{transform:"perspective(200px) rotateX(-40deg) translateY(-5px)"},{transform:"perspective(200px) rotateX(6deg) translateY(1px)"},{transform:"none"}],275),e.textContent=i,e.classList.toggle("cursor",t===Math.min(wt.value.length,3))}),ne("#error").textContent="",wt.removeAttribute("aria-invalid")}wt.oninput=Qx;Qx();wt.onclick=n=>{if(wt.value.length<4){wt.setSelectionRange(wt.value.length,wt.value.length);return}let e=wt.getBoundingClientRect(),t=Math.floor(Yh((n.clientX-e.left)/e.width)*3.99);wt.setSelectionRange(t,t+1),Ai(".boxes span").forEach((i,s)=>i.classList.toggle("cursor",s===t))};wt.onpointerdown=()=>{if(!uu)try{ko()}catch{}};wt.onfocus=()=>{!at&&window.visualViewport&&innerWidth<650&&setTimeout(()=>{document.activeElement===wt&&visualViewport.height<innerHeight*.75&&wt.scrollIntoView({block:"center",behavior:"smooth"})},340)};ne("form").onsubmit=n=>{if(n.preventDefault(),Ti||Cs)return;wi<Zi&&_p();let e=wt.value;if(!/^\d{4}$/.test(e)||+e<1900||+e>new Date().getFullYear()||Ot.birthYear!=null&&String(Ot.birthYear)!==e){wt.focus(),ne("#error").textContent=e.length!==4?"Enter all four digits.":"That year didn\u2019t fit. Try again?",wt.setAttribute("aria-invalid","true"),e.length===4&&wt.select(),Cr(ne(".digits"),[0,-9,8,-6,4,0].map(t=>({transform:"translateX("+t+"px)"})),390),L.sadAt=L.elapsed;return}if(!uu&&ne(".audio").getAttribute("aria-pressed")!=="true"&&ul(!0),$i.close(),L.sadAt=-100,L.unlockFlight=!0,wt.blur(),Ti=!0,ne(".unlock").disabled=!0,L.cheer=L.elapsed+2.2,wn.classList.add("opening"),Lw(),L.pulse(12),at){vp();return}ne("#skipIntro").hidden=!1,ne("#skipIntro").textContent="Skip flight",ne("#skipIntro").focus({preventScroll:!0}),ne("form").inert=!0,window.scrollTo({top:0,behavior:"instant"})};function Pw(n){if(Ti){let e=L.opening;if(L.opening+=n,e<1.19&&L.opening>=1.19&&(dn("unlock"),L.pulse(15)),e<1.95&&L.opening>=1.95&&(Qi(ne(".lock"),28,"petal"),dn("sparkle")),L.opening>=p0){vp();return}}else wi=Math.min(Zi,wi+n);pu.begin(wi,L.opening,n)}function vp(){Ti&&(ne("#flatKey").hidden=ne("#threshold").hidden=ne("#skipIntro").hidden=!0,L.key=null,pu.dispose(),at&&(L.unlockFlight=!1,dn("unlock")),ne("#story").hidden=!1,ne("#lock").hidden=!0,wn.classList.remove("locked","opening"),ne("#flare").style.opacity="0",Ti=!1,Cs=!0,jx.hidden=!1,dl=!0,L.opening=0,L.cheer=0,Pp("portrait"),window.scrollTo({top:0,behavior:"instant"}),ne("#portrait h2").focus({preventScroll:!0}),Cr(ne(".portrait"),[{scale:".5",opacity:0},{scale:"1",opacity:1}],1260),Qi(ne(".portrait"),32,"petal"))}ne(".copy").textContent=Ot.portraitMessage;function Xo(n,e=!0){let t=$t("img");t.alt="Birthday memory "+(n+1),e&&(t.onerror=()=>{t.onerror=null,t.dataset.missing="true",t.alt="Photo unavailable",t.src=Ht("stills/heart.webp")}),t.dataset.photo=String(n);let i=Ot.photos[n][0];return t.src=i.startsWith("blob:")?i:Ht("photos/"+i),t.decoding="async",t}var bp=$t("img");bp.src=Ht("stills/heart.webp");bp.alt="";function Lw(){if(!ne(".portrait img")){let n=Xo(0);n.fetchPriority="high",ne(".portrait").append(n,bp)}ne(".garden").classList.add("loaded")}ne(".portrait").onclick=()=>{Qi(ne(".portrait"),17,"petal"),Er(0)};var Dw=N0(L,Ot,Xo,Er,zo),pl=Sr.map(n=>ne("#"+n)),ru={portrait:".garden",balloons:".sunset",cake:".party",wish:".night",finale:".night"},Nw=new IntersectionObserver(n=>{for(let{target:e,isIntersecting:t}of n)e.classList.toggle("near",t),t&&ru[e.id]&&ne(ru[e.id]).classList.add("loaded")},{rootMargin:"25% 0px"}),Uw=typeof ResizeObserver=="function"?new ResizeObserver(Yo):null;for(let n of pl)Nw.observe(n),Uw?.observe(n);var Fw=Sr.map((n,e)=>{let t=$t("button");return t.setAttribute("aria-label",["Birthday portrait","Instant camera","Four wishes","Birthday cake","Secret wish","Your universe"][e]),t.setAttribute("aria-controls",n),t.onclick=()=>$x(n),jx.append(t),t});Ai("[data-next]").forEach(n=>n.onclick=()=>{document.activeElement?.blur(),$x(n.dataset.next)});var tu=vx(L,Ot.wishes,zo,Iw,Cr),It=ne(".cake"),wr=ne("#mic"),ou=ne("#tap"),ey=ne("#cut"),ml=ne("#cakeText"),Mp=$t("div","baked");Mp.setAttribute("aria-hidden","true");It.classList.add("idle");var Sp=c0(It,Mp);It.prepend(Mp);var wp=Array.from({length:4},(n,e)=>To(e)),au=wp.map(([n,e],t)=>{let i=$t("i","fire");return i.style.setProperty("--x",n+"%"),i.style.setProperty("--y",e+"%"),i.style.animationDelay=-t*.13+"s",ne("#flames").append(i),i}),ty=Hp(ne("#flames"),au,wp),Ow=a0(It),ny=ne("#breathLevel"),xl=ne(".breath");L.air=Sl();var dp,Ar=!1,lu=!1,pp=!1;function Ps(){dp?.(),dp=null,Ar=!1,L.air.mic=0,xl.hidden=!0,ny.value=0,wr.setAttribute("aria-pressed","false"),wr.querySelector("span").textContent="Blow with mic"}function Hn(n){if(L.phase=n,It.className="cake art "+n+(It.classList.contains("live")?" live":""),It.style.removeProperty("--still"),wn.dataset.cake=n,ou.hidden=n!=="lit",wr.hidden=ou.hidden||lu,ey.hidden=!["ready","dragging"].includes(n),ne("#slice").hidden=n!=="served",n==="ready"&&(L.trayAt??=L.elapsed,!It.classList.contains("live")))for(let e of["cake-open","cake-bite","cake-gift","mochi-tasting","cocoa-tasting"]){let t=$t("img");t.src=Ht("stills/"+e+".webp")}ne("#replayCake").hidden=n!=="served",ne("#cake h2").textContent=n==="served"?"The first slice is yours":["ready","cutting","dragging"].includes(n)?"Time to cut the cake":"Make a wish",ml.textContent={assembling:"A little something sweet for you\u2026",lit:lu?"Swipe across the flames or use the button below.":"Blow with your mic or swipe across the flames.",blowing:"May it come true, Bhargavi.",ready:"Slide your finger down through the cake.",dragging:"Keep sliding down\u2026",cutting:"Just a little more\u2026",served:"Happy birthday, Bhargavi. You get the first bite, always."}[n]}function iy(){Ps(),L.age=0,L.trayAt=null,L.cutTime=L.blowTime=0,pp=!1,vt=null,L.air=Sl(),L.shareTime=null,L.tool=null,L.resumeSharing=0,lu=!1,L.friends.cream=L.friends.mochiCream=L.friends.wiped=!1,au.forEach(n=>n.classList.remove("ignited")),Hn("assembling"),ty(L),cl(!1),Sp(L)}function mu(){L.phase==="lit"&&(Ps(),Hn("blowing"),L.blowTime=0,L.pulse(8),dn("puff"),vt=null,L.air.level=1,L.cheer=L.elapsed+1.72)}wr.onclick=()=>{if(L.phase==="lit"){if(Ar){Ps(),Hn("lit");return}L.air=Sl(),wr.setAttribute("aria-pressed","true"),Ar=!0,ml.textContent="Allow your mic for this wish, or tap below.",wr.querySelector("span").textContent="Cancel mic",dp=lp({ready(){wr.querySelector("span").textContent="Listening \xB7 stop",xl.hidden=!1,ml.textContent="Take a breath, then gently blow towards your phone."},level(n,e){if(!Ar)return;L.air.mic=n;let t=xl.querySelector("span"),i=e?"Listening\u2026":"Your breath";t.textContent!==i&&(t.textContent=i)},blown:mu,failed(){Ps(),lu=!0,Hn("lit"),ml.textContent="Mic unavailable. Swipe across the flames or tap below.",ou.focus({preventScroll:!0})}})}};var vt;function yl(n){n?.pointerId!=null&&vt&&n.pointerId!==vt.id||(vt=null,L.air.swipe=0,L.phase==="dragging"&&(L.cutTime=0,L.tool=null,Hn("ready")))}function sy(){["ready","dragging"].includes(L.phase)&&(vt=null,L.pulse(14),dn("cut"),Hn("cutting"))}ou.onclick=()=>{L.air.dir=1,mu()};ey.onclick=n=>{n.detail===0&&sy()};ne("#replayCake").onclick=iy;It.onpointerdown=n=>{if(vt||n.isPrimary===!1||n.button>0||!["lit","ready"].includes(L.phase))return;let e=It.getBoundingClientRect(),t=Math.max(1,e.width),i=(n.clientX-e.left)/t,s=(n.clientY-e.top)/t,r=R0(i,s,t,wp);L.phase==="lit"&&!r&&(i<.095||i>.905||s<.07||s>.24)||L.phase==="ready"&&(i<.145||i>.855||s<.206||s>.755)||(vt={x:n.clientX,y:n.clientY,u:i,v:s,id:n.pointerId,hit:r,size:t,length:Math.max(40,t*.273),pass:0,farthest:0},It.setPointerCapture?.(n.pointerId))};It.onpointermove=n=>{if(!vt||n.pointerId!==vt.id)return;let e=n.clientX-vt.x,t=n.clientY-vt.y;if(vt.farthest=Math.max(vt.farthest,Math.hypot(e,t)),L.phase==="lit"){let s=zp(vt,{x:n.clientX,y:n.clientY},vt.size);if(s.cancel){yl();return}L.air.dir=s.dir,L.air.x=s.x,L.air.swipe=s.level,s.done&&mu();return}let i=i0(vt,n.clientX,n.clientY);if(i.across||t<-14){yl();return}if(L.phase==="ready"&&t>5&&Hn("dragging"),L.phase==="dragging"){L.tool=i,L.cutTime=Ka*i.depth,It.style.setProperty("--tool-x",i.x*100+"%"),It.style.setProperty("--tool-y",i.y*100+"%");let s=Math.floor(i.depth*3);s>vt.pass&&s<3&&L.pulse(6),vt.pass=Math.max(s,vt.pass),i.done&&(L.cutTime=Math.min(L.cutTime,(L.lastDepth||0)+.079),sy())}};It.onpointercancel=It.onlostpointercapture=yl;It.onpointerup=n=>{!vt||vt.id!==n.pointerId||(L.phase==="lit"&&vt.hit&&vt.farthest<=10&&Math.hypot(n.clientX-vt.x,n.clientY-vt.y)<=10?mu():It.onpointermove(n),yl())};function Bw(n){let e=L.age;L.age+=n,L.phase==="assembling"?(at&&(L.age=Yf),at||Ga.forEach((t,i)=>{e<t&&L.age>=t&&dn("thump",[1.06,.96,.87][i])}),L.age>=jn[0]-hr&&!pp&&(pp=!0,ml.textContent="Four little lights, just for you."),au.forEach((t,i)=>{L.age<jn[i]||(!at&&e<jn[i]&&op(i),t.classList.add("ignited"))}),L.age>=Yf&&Hn("lit")):L.phase==="blowing"?(L.blowTime+=n,(L.blowTime>=1.49||at)&&(au.forEach(t=>t.classList.remove("ignited")),Hn("ready"),dn("chime"))):L.phase==="cutting"?(L.cutTime+=n,(L.cutTime>=3.53||at)&&(L.cutTime=3.65,L.shareTime=at?Xi:0,Hn("served"),Qi(It,35,"petal"),dn("sparkle"))):L.phase==="served"&&L.shareTime<Xi&&L.elapsed>=(L.resumeSharing||0)&&!(L.crossing?.weight>.05)&&Math.abs(L.walk)<.1&&(L.shareTime=Math.min(Xi,L.shareTime+n))}var gu=Op(L,zo),ry=ne(".env"),xu=mx(ne("#dive"),ry),cu=ne("#skipDive"),oy=[ne("main"),ne("header"),ne("nav"),ne("#companions")],ay=!1,mp=!1,gp=!1,hu;function Tp(){if(gp)return;gp=!0,xp=!1,L.albumUnlocked=!0,ne("#finale").inert=!1,jt.inert=!1,ne("#finale").removeAttribute("inert"),jt.removeAttribute("inert"),qo.length>1&&(ne("#another").textContent="Print another");for(let[e,t]of qo.entries())t.querySelector("img")||t.append(Xo(fy[e]));if(at)return;let n=ne(".crystal");pn&&L.wishTime>=4.96?L.heartAt=L.elapsed+5.82-L.wishTime:Cr(n,[{scale:".01"},{scale:".01",offset:.28},{scale:"1.08",offset:.88},{scale:"1"}],1550,"ease-in-out"),Ip(),Ww(),L.photoArrival=L.elapsed+(pn?.26:0)}function ly(){mp||(mp=!0,at||(L.photoArrival=1/0),ne("#finale").scrollIntoView({behavior:"instant",block:"start"}),Pp("finale"),Ip())}function Zo(){pn&&(ly(),Tp(),xu.end(),gu.reset(),L.keepWish=!1,hu?.(),hu=null,L.letterPose=null,L.wishTime=0,L.overPool=!1,L.farewell=0,L.goodbye=0,wn.classList.remove("over-pool"),document.documentElement.classList.remove("in-dive"),oy.forEach(n=>n.inert=!1),pn=!1,cu.hidden=!0,ne("#finale h2").focus({preventScroll:!0}),Yo())}function Ap(n=!1,e=!1){if(!pn){if(document.activeElement?.blur(),L.keepWish=e,n||gu.begin(e),$i.close(),pn=!0,ay=n,mp=!1,gp=!1,L.wishTime=0,L.goodbye=n?0:bl+Math.max(0,1.59-(L.sceneAge??0)),L.farewell=0,at){Zo();return}document.documentElement.classList.add("in-dive"),oy.forEach(t=>t.inert=!0),cu.hidden=!1,cu.focus({preventScroll:!0}),L.goodbye||cy()}}function cy(){wn.classList.add("over-pool"),L.overPool=!0;try{xu.start(sx(ne(".portrait img"),L.camera)),hy(0),hu=ap()}catch{Zo()}}function hy(n){if(L.goodbye>0){L.goodbye=Math.max(0,L.goodbye-n),L.farewell=z(1-L.goodbye/bl),L.goodbye||cy();return}L.wishTime+=n;let e=L.wishTime;if(hu?.sync?.(e),e<1.36?(L.letterPose=md(e,ry.getBoundingClientRect(),innerWidth,innerHeight,ay),L.letterPose.keep=L.keepWish):L.overPool&&(L.overPool=!1,L.letterPose=null,wn.classList.remove("over-pool")),e>=3.92&&ly(),e>=4.96&&Tp(),e>=5.82){Zo();return}xu.paint(e,L.letterPose)}ne("#wish [data-next]").onclick=()=>Ap(!1,!0);ne("#sendWish").onclick=()=>Ap();cu.onclick=Zo;document.addEventListener("keydown",n=>{pn&&n.key==="Escape"&&(n.preventDefault(),Zo())});var Ho=ne("#halo"),Yx=ne("#halo path"),Zx="",Wo=1,Rs=ne("#gallery"),uy=ne("#letter"),jt=ne("#cosmos"),Si=0,Ep=0,xp=!0,As=!1,Es=Ot.photos.length,fy=j0(Es,Ot.favourites);$0(ne("#skyNotes"),Ot.notes,at);var Mr=ne("#reel"),nu=ne("#orbitToggle"),Go=!1,Cp=0;nu.hidden=at;nu.onclick=()=>{Go=!Go,ji=0,Wo=0,Cp=0,Is=!1,nu.querySelector("span").textContent=Go?"Play":"Pause",nu.querySelector("path").setAttribute("d",Go?"M6 4l13 8-13 8Z":"M8 5v14M16 5v14")};ne("#allPhotos span").textContent="All photos ("+Es+")";ne("#allPhotos").onclick=()=>{L.albumUnlocked&&Er(0,!0)};var qo=fy.map(n=>{let e=$t("button","memory");return e.setAttribute("aria-label","Open favourite photo "+(n+1)+" of "+Es),e.setAttribute("aria-haspopup","dialog"),e.onclick=()=>{L.albumUnlocked&&Er(n,!0)},jt.append(e),e}),_t=null,ji=0,vl=!1;jt.onpointerdown=n=>{n.button!==0||n.isPrimary===!1||_t||(Is=!1,ji=0,Wo=0,_t={id:n.pointerId,time:n.timeStamp,x:n.clientX,y:n.clientY,start:n.clientX,active:!1},vl=!1)};jt.onpointermove=n=>{if(!_t){Is=n.pointerType==="mouse"&&!!n.target.closest?.(".memory"),Is&&(Wo=0);return}if(n.pointerId!==_t.id)return;let e=n.clientX-_t.x;if(!_t.active&&Math.abs(n.clientY-_t.y)>Math.abs(n.clientX-_t.start)+6){_t=null;return}if(!_t.active&&Math.abs(n.clientX-_t.start)>9&&(_t.active=!0,jt.setPointerCapture(n.pointerId)),_t.active){vl=!0;let t=-e/Math.max(1,jt.offsetWidth)*4.25,i=t*1e3/Math.max(9,n.timeStamp-_t.time);ji=.39*ji+.61*Math.max(-3.6,Math.min(3.6,i)),_t.time=n.timeStamp,Ep+=t,_t.x=n.clientX}};jt.ondragstart=n=>n.preventDefault();function Rp(n){!_t||n.pointerId!==_t.id||((n.type==="pointercancel"||n.timeStamp-_t.time>95||Go||at)&&(ji=0),Cp=L.elapsed+1.24,_t=null,setTimeout(()=>vl=!1,225))}window.addEventListener("pointerup",Rp);window.addEventListener("pointercancel",Rp);jt.onlostpointercapture=Rp;jt.addEventListener("click",n=>{vl&&n.detail&&(n.preventDefault(),n.stopPropagation())},!0);jt.addEventListener("click",n=>{n.target!==jt||!n.detail||vl||!L.albumUnlocked||L0(qo,n.clientX,n.clientY)?.click()});L.memoryCards=qo;function Ip(){jt.classList.add("placed");let n=jt.offsetWidth,e=jt.offsetHeight,t=jt.getBoundingClientRect();if(Ho.style.transform="translate3d("+t.left+"px,"+t.top+"px,0)",Ho.style.width=n+"px",Ho.style.height=e+"px",Zx!==n+"x"+e){Zx=n+"x"+e,Yx.setAttribute("d",Q0(n,e));let s=J0(n,e);ne("#starHeart").setAttribute("d",s.heart),ne("#starLinks").setAttribute("d",s.links)}let i=L.reduced||L.photoArrival==null?10:L.elapsed-L.photoArrival;Yx.style.strokeDashoffset=String(1-z(i/1.66)),Ho.style.setProperty("--trace",1-z((i-.33)/2.28)),qo.forEach((s,r)=>{let o=ex(r,qo.length,i,Ep),a=dd(o.a,n,e);a.scale*=o.scale,s.orbit=a,s.style.transform="translate(-50%,-50%) translate("+a.x+"px,"+a.y+"px) rotate("+a.angle+"rad) scale("+a.scale+") scaleX("+Math.cos(a.yaw)+")",s.style.zIndex=String(301+Math.round(230*a.z)),s.style.setProperty("--light",a.light.toFixed(3))})}jt.onpointerleave=()=>{Is=!1,_t&&!_t.active&&_t.id!=null&&(ji=0,_t=null)};function _l(n){As&&Rs.open&&Er(Si+n,!0)}function Er(n,e=!1,t=""){As=!!(e&&L.albumUnlocked&&Es>1),ne(".prev").hidden=ne(".forward").hidden=ne("#gallery .count").hidden=!As,Rs.setAttribute("aria-label",As?"Birthday memories":"Your birthday photo"),Si=(n+Es)%Es;let i=Xo(Si,!1),s=ne("#retryPhoto"),r=ne("#gallery .magnify"),o=ne(".save-photo");if(s.hidden=!0,r.hidden=o.hidden=!1,i.onerror=()=>{i===ne("#gallery .viewfinder img")&&(r.hidden=o.hidden=!0,i.hidden=!0,s.hidden=!1,ne("#gallery .card-feedback").textContent="This photo couldn\u2019t load.",(r.contains(document.activeElement)||document.activeElement===o)&&s.focus())},i.onload=()=>{if(i===ne("#gallery .viewfinder img"))for(let a of Ai(".portrait img:first-child, .memory img, #reel img"))a.dataset.missing&&a.alt==="Photo unavailable"&&a.dataset.photo===String(Si)&&(delete a.dataset.missing,a.alt=i.alt,a.src=i.src)},s.onclick=()=>{Er(Si,As,t),ne("#gallery .close").focus()},ne("#gallery img").replaceWith(i),kw(),ne("#gallery p").textContent=t||Ot.photos[Si][1],ne("#gallery .count").textContent=Si+1+" / "+Es,ne("#gallery .card-feedback").textContent="",Mr.hidden=!As,As&&!Mr.children.length)for(let a=0;a<Es;a++){let l=$t("button");l.setAttribute("aria-label","View photo "+(a+1)),l.append(Xo(a)),l.onclick=()=>Er(a,!0),Mr.append(l)}if(Rs.open||Rs.showModal(),As){Array.from(Mr.children).forEach((l,c)=>l.setAttribute("aria-current",String(Si===c)));let a=Mr.children[Si];Mr.scrollLeft=a.offsetLeft+(a.offsetWidth-Mr.clientWidth)/2}dn("chime",1.13)}ne(".save-photo").onclick=()=>np(ne("#gallery img").src,Ot.photos[Si][1],Ot.signature,ne("#gallery .card-feedback"));ne("#card").onclick=()=>np(Xo(0,!1).src,Ot.photos[0][1],Ot.signature,ne("#letter .card-feedback"));ne(".prev").onclick=()=>_l(-1);ne(".forward").onclick=()=>_l(1);var kw=U0(Rs,_l);Rs.onkeydown=n=>{n.key==="ArrowLeft"&&_l(-1),n.key==="ArrowRight"&&_l(1)};var zw=Np(L,Ot,zo,$i);Ai("dialog").forEach(n=>{n.querySelector(".close").onclick=()=>n.close(),n.onclick=e=>{if(e.target!==n)return;let t=n.getBoundingClientRect();(e.clientX<t.left||e.clientX>t.right||e.clientY<t.top||e.clientY>t.bottom)&&n.close()}});ne(".restart").onclick=()=>{Ps(),window.scrollTo({top:0,behavior:"instant"}),location.reload()};function Pp(n){if(!Cs||pn&&!n)return;let e=innerHeight*.5,t=Sr.indexOf(L.chapter);if(!n&&t>=0&&pl[t].getBoundingClientRect().bottom>e-12&&(t===0||pl[t-1].getBoundingClientRect().bottom<e+12))return;let i=pl.findIndex(o=>o.getBoundingClientRect().bottom>e),s=n||Sr[i<0?Sr.length-1:i];if(s===L.chapter)return;if(!n&&s==="finale"&&xp&&L.chapter==="wish"&&!at){Ap(!0);return}Ar&&(Ps(),Hn("lit")),yl(),$i.close(),L.chapter==="finale"&&(_t=null,ji=0,Is=!1);let r=L.chapter==="cake"&&s!=="cake";L.chapter=s,gu.place(s==="finale"),r&&(Sp(L),hl(-1)),ru[s]&&ne(ru[s]).classList.add("loaded"),Fw.forEach((o,a)=>o.setAttribute("aria-current",Sr[a]===s)),Qh(s),wn.classList.toggle("night-mode",s==="finale"),wn.classList.toggle("dusk",s==="wish"),wn.classList.toggle("twilight",s==="cake"),wn.dataset.chapter=s,s==="balloons"&&L.flightStart===null&&tu.launch(),s==="portrait"&&!at&&Qi(ne("#butterfly"),15,"petal"),s==="cake"&&L.phase==="idle"&&iy(),s==="cake"&&L.phase==="served"&&(L.resumeSharing=L.elapsed+1.23),s==="wish"&&!at&&xu.warm(),s==="finale"&&xp&&!pn&&Tp()}window.addEventListener("pagehide",Ps);document.addEventListener("visibilitychange",()=>{document.hidden&&Ar&&(Ps(),Hn("lit")),document.hidden||(fl=performance.now(),Yo())});function dy(n){n.isPrimary!==!1&&(mr(L),!(at||pn||Rs.open||uy.open||iu.open||su.open)&&(L.attention={x:n.clientX,y:n.clientY,at:L.elapsed}))}document.addEventListener("pointerdown",dy,{passive:!0});document.addEventListener("keydown",()=>mr(L));document.addEventListener("pointermove",n=>{dy(n),Cs&&n.pointerType==="mouse"&&(L.px=n.clientX/innerWidth*2-1,L.py=n.clientY/innerHeight*2-1)},{passive:!0});var Tr=ne("#companions"),Kx=Y0(L,ne("#bloom"),pl),Vw=q0(L,fu,{pair:Tr,garden:ne("#gardenStage"),wishStage:ne("#wishStage"),booth:ne(".booth"),photoStage:ne("#photoStage"),print:ne("#pocketPrint"),secret:ne("#secret"),embrace:ne("#embrace"),lock:ne(".lock"),cake:It}),Hw=fu.map(n=>{let e=$t("span","saucer"),t=$t("span","tiny-slice");return n.append(e,t,$t("i","bear-target")),n.append($t("i","icing-dot")),t});function Gw(n){if(Vw(n),$i.frame(),du.frame(n),gu.frame(),zw.frame(pn),["wish","finale"].includes(L.chapter)){let t=L.cast.mochi;Tr.style.setProperty("--lovers",t.y-t.width*.41+"px")}if(L.chapter!=="cake")return;let e=It.getBoundingClientRect();if(L.phase==="served"){if(L.friends.wiped&&!L.reduced&&L.cast.mochi.action==="taste"){let t=L.cast.mochi,i=L.shareTime;Tr.dataset.mood="sharing",Tr.style.setProperty("--lovers",t.y-t.width*(.17+.15*z((i-4.93)/1.34))+"px"),Tr.style.setProperty("--bashful",String(z((i-4.97)/.52)*(1-z((i-6.03)/.58))))}return}for(let[t,i]of Hw.entries()){let s=L.cast[t?"cocoa":"mochi"],r=z((L.cutTime-(t?2.59:2.25))/.88),o=((e.left+e.width*.5-s.x)*(1-r)+(t?-1:1)*s.width*.068*r)/Math.max(s.width,1),a=((e.top+e.height*.5-s.y)*(1-r)+s.width*.044*r-Math.sin(Math.PI*r)*e.width*.32)/Math.max(s.width,1);i.style.transform="translate("+o*100/.365+"%,"+a*100/.365+"%) scale("+r+")"}}var gl;try{gl=Hx(L)}catch(n){console.warn("Using low power artwork",n)}gl?setTimeout(()=>Tr.classList.remove("arriving"),1450):Tr.classList.remove("arriving");var up=scrollY,fl=performance.now(),Jx=0;window.addEventListener("scroll",Yo,{passive:!0});window.addEventListener("resize",Yo);function py(n){if(requestAnimationFrame(py),document.hidden||Rs.open||uy.open||iu.open||su.open){fl=n;return}let e=L.goodnight!=null&&L.goodnight<1||wi<Zi||Ti||pn||Math.abs(L.walk)>.04||_t||L.elapsed<(L.cheer||0)||L.elapsed-L.friends.cue?.at<2.36||L.sceneAge<2.55||L.chapter==="portrait"&&(L.sceneAge<10||du.flying())||L.chapter==="snapshot"&&(L.camera.prep<3||L.camera.step!=="idle"&&L.camera.t<dr)||L.chapter==="wish"&&(L.elapsed-(L.promiseWave??-10)<1.75||L.elapsed-(L.featherAt??-10)<1.02)||L.chapter==="cake"&&(["assembling","blowing","dragging","cutting"].includes(L.phase)||Ar||vt||L.phase==="served"&&L.shareTime<Xi)||L.chapter==="balloons"&&tu.busy();if(L.frameInterval=at?100:e&&!L.limited?15.8:L.limited&&!e?41:32,!dl&&scrollY===up&&n-fl<L.frameInterval)return;let t=scrollY-up,i=Math.min(.125,Math.max(0,(n-fl)/1e3));fl=n,up=scrollY;let s=dl||t;s&&(Pp(),dl=!1),pn?L.crossing=null:Cs&&s&&Kx.measure(),L.elapsed+=i,t&&mr(L),Dw(i),tu.frame(i),t&&!at&&wn.style.setProperty("--wind",String(Math.sin(scrollY/Math.max(1,innerHeight)*1.71)));let r=L.chapter==="lock"?z((wi-.8)/1.12)*(1-z(L.opening/1.4)):0;if(L.charmScale=at?r:L.charmScale+(r-L.charmScale)*Math.min(1,i*5.5),Cs||Pw(i),pn)try{hy(i)}catch{Zo()}if(L.steps+=t*.035,L.walk+=(Math.sign(t)*Yh(Math.abs(t)*.18)-L.walk)*Math.min(1,i*13),L.chapter==="cake"){let o=It.getBoundingClientRect(),a=L.phase==="assembling"&&(o.top>=innerHeight*.52||o.top+o.height*.17<0);a||Bw(i);let l=L.phase==="assembling"&&!at;cl(l&&L.age>=3.18),hl(l&&!a?L.age-jn[0]+hr:-1),Sp(L),L.lastDepth=L.phase==="dragging"?L.cutTime:0,(L.phase==="lit"||L.phase==="blowing"||L.phase==="ready")&&(Vp(L,i),xl.hidden||(ny.value=L.air.level,xl.style.setProperty("--air",L.air.level.toFixed(3))),ty(L)),It.classList.contains("live")||Ow(L)}if(L.albumUnlocked&&(L.chapter==="finale"||L.crossing?.index===Sr.length-2)){if(!Go&&!_t&&!Is&&!at&&!(jt.contains(document.activeElement)&&document.activeElement?.matches(":focus-visible"))){let o=Is||L.elapsed<Cp?0:1-.77*(L.goodnight||0);Wo+=(o-Wo)*(1-Math.exp(-i*7)),Ep+=i*(ji+Wo*Math.PI/27),ji*=Math.exp(-i*3.8)}Ip()}if(!(pn&&!L.goodbye&&!L.overPool&&L.wishTime<4.96-.19)){if(Kx.draw(!!t),Gw(Math.min(.095,(n-Jx)/1e3)),Jx=n,Cs||pu.paint(at?0:L.elapsed,L.opening),gl)try{gl(at?0:L.elapsed,n)}catch{ne("#scene").hidden=!0,gl=null,Ai(".live,.printed").forEach(o=>o.classList.remove("live","printed"))}tu.glow()}}requestAnimationFrame(py);for(let n=0;n<38;n++){let e=$t("i","shine"),[t,i]=Lh(n/38);e.style.setProperty("--left",t+"%"),e.style.setProperty("--top",i+"%"),e.style.setProperty("--size",(n%4===0?12:5+n%4)+"px"),e.style.setProperty("--delay",-n*.44+"s"),Ho.append(e)}function Ww(){let n=Ho;n.querySelectorAll(".heart-dust").forEach(e=>e.remove());for(let e=0;e<96;e++){let t=2*Math.PI*e/96,[i,s]=Lh(e/96),r=$t("i","heart-dust");r.style.left=i+"%",r.style.top=s+"%",n.append(r);let o=90+Math.random()*210,a=Math.round(o*Math.cos(t)),l=Math.round(o*Math.sin(t));Cr(r,[{translate:a+"px "+l+"px",opacity:0,scale:".4"},{opacity:1,offset:.32},{translate:"0px 0px",offset:.61,scale:"1.3"},{opacity:1,offset:.78},{translate:"0px 0px",opacity:0,scale:"0"}],1820+Math.random()*380,"cubic-bezier(.25,.52,.45,1)").onfinish=()=>r.remove()}}ne("#slowStart")?.remove();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
