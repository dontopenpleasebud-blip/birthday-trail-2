var V0=Object.defineProperty;var G0=(n,e)=>{for(var t in e)V0(n,t,{get:e[t],enumerable:!0})};var{sin:ho,cos:Th,PI:$b,max:Fa,min:Ud,exp:Nd}=Math,uo=n=>Ud(1,Fa(0,n));function xs(n){return n=uo(n),n*n*(3-2*n)}var Na=n=>1-(1-uo(n))**3,lo=[.91,1.895,2.88],Bn=[4.64,4.94,5.24,5.54],ys=.87,Ah=5.84,nr=.345,Oa=[[-.51,-.01],[-.17,-.11],[.17,-.11],[.51,-.01]];function Eh(n,e,t){return[50+n*100/4.1,50-((e-1.19)*Th(nr)-t*ho(nr))*100/4.1]}function ir(n){return Eh(Oa[n][0],2.47,Oa[n][1])}function Rh(n,e){let t=Na((n.age-Bn[e])/.135),i=n.phase==="blowing"?xs((n.blowTime-e*.074)/.235):0;if(!["assembling","lit","blowing"].includes(n.phase))return 0;if(n.reduced)return 1-i;let s=n.age;return t*(1-i)*(1+.055*ho(16*s+e*3.25)+.041*Th(23*s-e)+.45*Nd(-Fa(0,s-Bn[e])*9))}function Ba(n){if(n.chapter!=="cake"||!["assembling","lit","blowing"].includes(n.phase))return{shade:0,warmth:0};let e=xs((n.age-3.18)/1.35)*(n.phase==="blowing"?1-xs(n.blowTime/.95):1),t=0;for(let i=0;i<4;i++)t+=Rh(n,i)*.25;return{shade:e,warmth:t}}function Vi(n,e,t){return n<=0||n>.8?0:ho(n*e)*Nd(-n*t)}function ka(n){let e=-.41*(1-xs(n/4.36)),t=-.88*(1-Na(n/.51))-lo.reduce((a,c)=>a+.034*Vi(n-c,26,13),0),i=.16+t,s=lo.map((a,c)=>{let l=n-a,h=uo(1+l/.58),u=(2.06-.19*c)*(1-h*h),d=1-.158*(Vi(l,24,11)+.25*Vi(l-.985,23,13)),g=Na((l-.055)/.395),x=l-.985,m=Na(x/.174),p=Vi(x,22,12),_=i+u,v=_+.36*d;return i=v+.16*(1.4-.4*m)*(1-p*.085),{u:h,height:u,y:_,sy:d,sx:1/Math.sqrt(d),lean:(c===1?-.068:.046)*(1-h),fillingY:v,spread:g,squeeze:m,bulge:1+p*.043,compression:1-p*.085}}),r=xs((n-2.94)/.72),o=1-(1-xs((n-3.66)/1.95))**1.45;return{plate:t,layers:s,tilt:e,coat:r,pour:o}}function za(n,e){let t=n-3.39-[.47,.31,.14,0,.052,.203,.377,.533][e],i=uo(1+t/.39),s=c=>c<0||c>1?0:4*c*(1-c),r=1.36*(1-i*i)+.118*s(t/.22)+.022*s((t-.22)/.096),o=.245*Vi(t,43,21)+.09*Vi(t-.22,49,27),a=(e%2?1:-1)*(.34*(1-i)+.26*Vi(t,23,8));return{lift:r,wobble:a,squash:o,drop:i}}function Ha(n,e){let t=n-4.07-e*.092,i=uo(1+t/.46);return{u:i,lift:.96*(1-i*i)-.047*Vi(t,33,15)}}var Ua=n=>{let e=ho(n*19.34+1)*19864.7;return e-Math.floor(e)};function Va(n,e,t){lo.forEach((i,s)=>{let r=n-i;if(!(r<0||r>.93))for(let o=0;o<(e?16:30);o++){let a=181*s+o,c=(Ua(a)-.5)*3.93,l=.36+Ua(a+33)*1.37,h=.65+Ua(a+72)*1.94,u=.058+s*.52,f=(h+Math.sqrt(h*h+30*u))/15,d=1.259+l*Ud(r,f)+l*.21*Fa(0,r-f),g=r<=f?u+h*r-7.5*r*r:d<1.58?Fa(0,(r-f)*(.96-7.5*(r-f))):-(r-f)*3,x=(.008+.018*Ua(a+105))*(1-xs((r-f-.042)/.205));x>5e-4&&t(ho(c)*d,.18+g,Th(c)*d,x,a,r)}})}var{cos:Ga,sin:sr,PI:rr,min:Ch,max:W0}=Math,Ih=n=>Ch(1,W0(0,n)),fo=n=>n.toFixed(3)+"%",Fd=n=>fo(-n*100*Ga(nr)/4.1);function X0(n){function e(d){let g=document.createElement("i");return g.className="part "+d,n.append(g),g.style}let t=e("plate"),i=e("base"),s=e("filling1"),r=e("middle"),o=e("filling2"),a=e("top"),c=e("syrup"),l=[],h=[];function u(d,g){let x=[0,33,50,68,100];g.forEach((m,p)=>{let _=e(d);_.clipPath="inset(0 "+(100-x[p+1])+"% 0 "+x[p]+"%)",_.transformOrigin=[26,39,59,74][p]+"% "+(d==="fruit"?43:31)+"%",l[m]=_})}u("orchard",[5,4,3,2]);for(let d=0;d<4;d++){let g=e("wicks"),x=ir(d)[0];g.clipPath="inset(0 "+fo(96-x)+" 0 "+fo(x-4)+")",h.push(g)}u("fruit",[6,7,0,1]),e("knife");function f(d,g,x,m=1,p=1,_=0){d.opacity=Ih(g),d.transform="translateY("+Fd(x)+") rotate("+_+"rad) scale("+m+","+p+")"}return d=>{let g=ka(d);f(t,d*3.4,g.plate,1,1,g.tilt*.077),g.layers.forEach((x,m)=>{f([i,r,a][m],x.u*7,x.y-.16-.52*m,x.sx,x.sy,x.lean),m!==2&&f([s,o][m],x.spread*6,x.fillingY-.52-.52*m,x.spread*(.856+.144*x.squeeze)*x.bulge,(1.4-.4*x.squeeze)*x.compression)}),c.clipPath="ellipse("+fo(33*g.coat)+" "+fo(15*g.coat+12*g.pour)+" at 50% 39%)",c.transform="translateY("+Fd(g.layers[2].y-1.2)+")",l.forEach((x,m)=>{let p=za(d,m);f(x,p.drop*5,p.lift,1+p.squash*.5,1-p.squash,p.wobble)}),h.forEach((x,m)=>{let p=Ha(d,m);f(x,p.u*5,p.lift)})}}function q0(n,e,t,i,s){let r=Ih(i),o=r*r*(3-2*r),a=t<2?-1:1,c=sr(rr*r)**2,l=(t===0||t===3?1:.6)*s;return[n[0]+(e[0]-n[0])*o+a*l*.077*sr(2*rr*r)*c,n[1]+(e[1]-n[1])*o-l*.176*c]}function Y0(n,e,t,i,s){n.globalAlpha=s;let r=n.createRadialGradient(e,t,0,e,t,i);r.addColorStop(0,"#fffbe0"),r.addColorStop(.18,"#ffda5c"),r.addColorStop(.42,"#ff962667"),r.addColorStop(1,"#ff773000"),n.fillStyle=r,n.fillRect(e-i,t-i,i*2,i*2),n.beginPath();for(let o=0;o<8;o++){let a=o*rr/4,c=i*(o%2?.09:.59);n.lineTo(e+c*sr(a),t+c*Ga(a))}n.fillStyle="#fffce3",n.fill()}function Z0(n,e,t,i,s){let r=1+(s-Bn[t])/ys;if(r<0||r>1.32)return;let[o,a]=ir(t),c=[i.left+i.width*.5,i.top+i.height*.5],l=[e.left+o*e.width/100,e.top+a*e.height/100],h=Ch(e.width,innerHeight*.5),u=x=>q0(c,l,t,x,h),f=Ih(1-(r-1)*3.1);for(let x=29;x>=0;x--){let m=r-x*.011;if(m<0||m>1)continue;let[p,_]=u(m),v=(1-x/30)*f;n.globalAlpha=v*.9,n.fillStyle=x%3?"#ffcf65":"#fffdeb",n.beginPath(),n.arc(p,_,.32+2.55*v,0,rr*2),n.fill();let y=47*x+14*t;n.fillRect(p+sr(y)*x*.45,_+Ga(y)*x*.66,1.6,1.6)}let[d,g]=u(r);if(Y0(n,d,g,h*(r<1?.06:.11),f),r>=1)for(let x=0;x<10;x++){let m=2*rr*x/10+t,p=(1-f)*h*(.053+.051*sr(x*8)**2);n.globalAlpha=f,n.fillStyle="#ffe393",n.fillRect(d+Ga(m)*p,g+sr(m)*p,1.75,1.75)}}function Od(n,e){let t=X0(e),i=Array.from(document.querySelectorAll(".fireflies i")),s=document.createElement("canvas");s.className="candle-trails",s.setAttribute("aria-hidden","true"),s.hidden=!0,document.body.append(s);let r,o,a=-1;return c=>{let{age:l,reduced:h,phase:u}=c,f=c.chapter==="cake",d=f&&u==="assembling",g=!n.classList.contains("live"),{shade:x,warmth:m}=Ba(c),p=[x.toFixed(3),m.toFixed(2),f].join("/");p!==o&&(o=p,document.body.style.setProperty("--evening",x.toFixed(3)),document.body.style.setProperty("--candlelight",m.toFixed(2))),d&&g&&t(l);let _=d?Bn.reduce((R,M)=>R+ +(l>=M-ys),0):0;a!==_&&(i.forEach((R,M)=>R.classList.toggle("flying",M<_)),a=_);let v=l>=Bn[0]-ys;if(!d||h||!(v||g&&l>.9)){s.hidden=!0;return}if(r??=s.getContext("2d"),!r)return;let y=n.getBoundingClientRect(),w=Ch(devicePixelRatio||1,c.limited?1:1.75,Math.sqrt(25e5/(innerWidth*innerHeight))),T=Math.round(innerWidth*w),E=Math.round(innerHeight*w);(s.width!==T||s.height!==E)&&(s.width=T,s.height=E),s.hidden=!1,r.setTransform(w,0,0,w,0,0),r.clearRect(0,0,innerWidth,innerHeight),r.globalAlpha=1,g&&Va(l,c.limited,(R,M,b,P,U,L)=>{let[B,F]=Eh(R,M,b),I=P*y.width/4.1;r.fillStyle=["#f1ac59","#ffce79","#ffdfaf"][U%3],r.beginPath(),r.ellipse(y.left+B*y.width/100,y.top+F*y.height/100,I*1.3,I,U+17*L,0,rr*2),r.fill()}),v&&i.forEach((R,M)=>Z0(r,y,M,R.getBoundingClientRect(),l))}}var Ph={idle:3,walk:18,sad:5,jump:5,dive:6,clap:8,wave:6,listen:4,carry:4,whisper:7,secret:5,hug:8,shoot:7,cheeks:5,star:6,shy:6,ears:7,sway:8,kiss:6,gaze:5,together:16,rescue:17,sit:6,yawn:9,stretch:8,rosy:7,tidy:10,nestle:6,watch:7,proud:7,blink:3,help:13,haul:14,peek:9,turn:9,offer:10,scoop:9,direct:10,study:9,lookPrint:4,catch:12},po=12,Y=n=>(n=Math.max(0,Math.min(1,n)),n*n*(3-2*n));var{sin:Gi,PI:Lh,max:K0,min:J0}=Math,Wi=2.88,mo=.86,Bd=4.09,_s=5.84;function kd(n){let e=(d,g)=>Y((n-d)/(g-d)),t=e(0,.56)-e(1.24,1.92),i=e(.09,.55)-e(1.05,1.64),s=e(.54,.8)-e(.89,1.12),r=.59-.58*e(.36,.67)+.92*e(.68,.86)-.92*e(.9,1.08)+.58*e(1.18,1.57),o=e(.815,.91)*(1-e(.92,1.32)),a=e(1.15,1.35)-e(2.8,3.03),l=(n<mo?0:Gi((n-mo)*52)*Math.exp(-13*(n-mo)))*1.62+a*(.34*Gi(53*n)+.17*Gi(36*n)),h=J0(1,K0(0,(n-1.19)/1.78)),u=h*.7+Y(h)*.3,f=e(1.93,4.04);return{rest:1-e(0,.68),move:t,focus:i,press:s,aperture:r,flash:o,shake:l,feed:u,develop:f,wheel:t*.84+.19*Gi(Lh*e(0,.48))-.11*Gi(Lh*e(.4,.73))}}function zd(n,e,t=!1){let{pose:i="cheeks",shot:s=0,step:r}=n,o=r==="idle"?-1:n.t,a=n.prep??Wi,c=e<0,l=c?.96:1.08,h=(x,m)=>({action:x,u:Math.max(0,Math.min(1,m)),distance:l});if(t)return h(r==="ready"?"clap":c?"shoot":i,.74);if(a<Wi)return c?a<1.41?h("scoop",Y((a-.47)/.94)):a<2.48?h("direct",(a-1.41)/1.07):h("shoot",Y((a-2.48)/.4)*.49):a<1.12?h("listen",a):a<2.24?h("tidy",(a-1.12)/1.12):(l+=.15*Gi(Lh*Y((a-2.24)/.62)),h("sway",Y((a-2.24)/.64)));if(r==="idle"){let x=a-Wi;return h(c?"shoot":i,.49+.14*Gi(x*(c?1.89:2.21)))}let u=Y((o-2.03)/1.12),f=Y((o-1.31)/.85),d=Y((o-4.1)/.83);if(l=c?.96-.46*f+.048*d:1.08-.835*u+.215*d,o<1.43)return c?h("shoot",(.49+.51*Y(o/.62))*(1-Y((o-1)/.43))):h(i,.16+.71*Y(o/.71));if(o<4.06)return c?h("study",Y((o-1.43)/.74)):o<2.03?h("watch",(o-1.43)/.83):o<3.15?h("walk",u*2.75%1):h("lookPrint",Y((o-3.15)/.52));let g=o-4.06-(c?.15:0);return g<.58?h("jump",g/.58):o<_s?h(c||s%2===0?"clap":"star",(g-.58)*2.2%1):h(c?"proud":"rosy",.48+.085*Gi(o*1.9))}function Hd(n,e,t){let i=n.t,s=Y((i-1.48)/.6)*(1-Y((i-3.82)/.28)),r=Y((i-2.78)/.64);return{x:t.x-.253*t.width+r*((e.x+t.x)*.5-t.x+.253*t.width),y:t.y+(.166-.015*r)*t.width,width:t.width*.238*s,angle:-.22+.36*r}}var{sin:Ft,cos:kn,PI:Dh,min:$0,max:rS}=Math,Wa=2*Dh,j0=(n,e,t)=>n+(e-n)*t;function Xa(n,e){for(let[t,i]of e)n.addColorStop(t,i);return n}function vs(n,e,t=0,i=!1,s=null){let r=n.canvas.width;s||(n.setTransform(r/400,0,0,r/400,0,0),n.clearRect(0,0,400,400),n.translate(200,213-16*e)),n.rotate((i?-.23:.13)+.06*Ft(t*1.08));let o=.93-.62*e+.042*kn(t*.93),a=(f,d,g)=>[f,kn(o)*d-Ft(o)*g],c=.65+.35*e;n.scale(c,c),n.save();let l=s?.scatter||0;n.globalAlpha*=1-Y(l*1.8);for(let f of[-.18,1,2.17,2.82,4.36,5.45]){n.save(),n.rotate(f);let d=(166+19*Ft(13*f))*(.61+.39*Y(e*1.65)),g=Xa(n.createLinearGradient(0,-20,0,25),[[0,"#7db27c"],[.49,"#6a9c74"],[.51,"#4c7964"],[1,"#9eb674"]]);n.beginPath(),n.moveTo(0,0),n.bezierCurveTo(58,-37,d-15,-28,d,-6),n.bezierCurveTo(d-40,12,d-54,53,0,0),n.fillStyle=g,n.fill(),n.beginPath(),n.moveTo(24,0),n.quadraticCurveTo(d*.75,6,d-3,-6),n.strokeStyle="#e6f3b095",n.lineWidth=2,n.stroke(),n.restore()}n.restore();function h(){let f=(.01+Y((e-.46)/.42))*(1-.995*Y(l*1.95)),[d,g]=a(0,0,29);n.save(),n.translate(d,g),n.scale(f,f*kn(o));let x=Xa(n.createRadialGradient(-4,-3,2,0,0,36),[[0,"#ffdb6e"],[.56,"#ffad38"],[1,"#b64123"]]);n.fillStyle=x,n.beginPath(),n.arc(0,0,35,0,Wa),n.fill();for(let m=0;m<59;m++){let p=m*2.39996,_=Math.sqrt(m)*4.9;n.beginPath(),n.arc(kn(p)*_,Ft(p)*_+3,3.6,0,Wa),n.fillStyle="#b442169c",n.fill(),n.beginPath(),n.arc(kn(p)*_,Ft(p)*_,3.6,0,Wa),n.fillStyle=m%3?"#fff5a6":"#ffdf4f",n.fill()}n.restore()}let u=[];for(let f=0;f<4;f++){let d=[10,9,8,7][f];for(let g=0;g<d;g++){let x=Wa*g/d+.775*f+.035*Ft(g*27)+.08*e,m=Y((e-f*.132-.064*(.5+.5*Ft(g*7+f)))/.536),p=j0(.12+f*.043,1.84-f*.232,m)+.038*Ft(g+t*1.5),_=(145-f*22)*(1+.074*Ft(g*8+f)),v=_*Ft(p)+8,y=_*.75*kn(p)+16+f*5,w=(.45+.037*f)*_*(.75+.25*m),T=f*12+5*Ft(x-.08*e);u.push({a:x,phase:m,radius:_,length:v,rise:y,width:w,row:f,depth:T})}}u.push({depth:42,center:!0}),u.sort((f,d)=>f.depth-d.depth);for(let f of u){let y=function(U,L,B=0){let F=m*U+x*.135*Ft(Dh*U),I=p*U+x*(.23*Ft(Dh*U)+L*L*.19+B),z=_*(L+.09*U*U);return a(kn(d)*F-Ft(d)*z,Ft(d)*F+kn(d)*z,I)};if(f.center){h();continue}let{a:d,phase:g,radius:x,length:m,rise:p,width:_,row:v}=f;if(n.save(),l){let U=Y((l-.069*v-.07*(1+Ft(5*d)))/.645),L=d+1.09*U;n.translate(U*(480+250*kn(d*3))*kn(L),U*186*Ft(L)-U*U*96),n.rotate(U*(1.6+Ft(3*d+t))),n.scale(1-.62*U,1-.48*U),n.globalAlpha*=1-Y((U-.42)/.57)}let w=y(.02,0),T=y(1,0),E=(s?.hue??(i?8:333))+14*g+3*Ft(d)+2*v,R=6*kn(d+1.1)-1.85*v,M=U=>"hsl("+E+",88%,"+$0(98,U+R)+"%)",b=Xa(n.createLinearGradient(...w,...T),[[0,M(32)],[.34,M(46)],[.66,M(66)],[.91,M(83)],[1,M(94)]]);n.beginPath(),n.moveTo(...w),n.bezierCurveTo(...y(.3,-.39),...y(.48,-1.17),...y(.8,-.91)),n.bezierCurveTo(...y(.97,-.79,.04),...y(1.09,-.34,.02),...y(.986,0,-.005)),n.bezierCurveTo(...y(1.12,.29),...y(.95,.91,.035),...y(.76,.96)),n.bezierCurveTo(...y(.44,1),...y(.26,.29),...w),n.fillStyle=b,n.fill();let P=Xa(n.createLinearGradient(...y(.7,-.84),...y(.7,.92)),[[0,"#fff9df9e"],[.28,"#fecbad20"],[.56,"#bb003924"],[.89,"#fff5db4d"],[1,"#fff8ddaf"]]);n.fillStyle=P,n.fill(),n.strokeStyle="#fffbdb92",n.lineWidth=1.2,n.stroke();for(let U=-2;U<=2;U++)n.beginPath(),n.moveTo(...y(.31,U*.089)),n.quadraticCurveTo(...y(.53,U*.143),...y(.86,U*.222)),n.strokeStyle="#fff5db2b",n.lineWidth=1,n.stroke();n.restore()}}var{sin:zn,cos:or,min:Xi,max:go,PI:xi,hypot:Q0}=Math,Pn=(n,e,t)=>n+(e-n)*t,yi=4.16,Vd=4.64;function Uh(n,e=0){let t=(o,a)=>Y((n-o)/a),i=(o,a)=>Y((e-o)/a),s=t(.54,1.18),r=i(2.08,2.56);return{arrive:s+.086*zn(xi*t(1.27,.82)),light:t(0,.62)*(1-t(1.31,1.03)),walk:t(1.35,1.29),peek:t(2.17,.74)*(1-t(3.34,.81)),ready:t(3.45,.71),turn:i(.78,.74),reach:i(0,.85)*(1-i(1.52,.63)),lift:i(1.32,.38),hinge:i(1.56,.62),split:i(1.86,1.38),fly:r,keyFade:1-i(1.55,.46),reveal:i(1.86,.39),flare:i(4.02,.62)}}var ex=(n,e)=>Y((n-.96)/1.1)*(1-Y(e/1.52));function Gd(n,e,t,i,s,r,o){let a=Xi(t*.5-r*.45,s*.465+r*.43),c=e>0?Y(Xi(1,n.walk*1.16)):n.walk,l=Pn(e>0?-r*.54:t+r*.54,i[0]-e*a,c),h=i[1]+s*.274+.049*r*zn(c*xi),u=e>0?n.peek:n.reach;if(l=Pn(l,i[0]-e*r*(e>0?.349:.645),u),h=Pn(h,i[1]+s*.064+r*(e>0?.211:.015),u),o>2.55){let f=Y((o-2.55)/.86);l=Pn(l,i[0],f),h=Pn(h,i[1]+.093*s,f)-zn(xi*f)*s*.43,r*=1-.999*f}return{x:l,y:h,width:r}}function tx(n,e,t,i){let{x:s,y:r,width:o,action:a,u:c}=e,l=a==="haul"?or(4*xi*c):zn(i*1.72)*.34,h=n.reach,u=Pn(-.24-.091*l,.115,h),f=o*Pn(.74,.81,h),d=s-o*.122-.65*f*or(u),g=r+o*(a==="sad"?.186:.108)-.029*o*l-.65*f*zn(u);return{x:Pn(d,t.left+t.width*.5,h),y:Pn(g,t.top+t.width*.571,h),length:f,angle:u,twist:n.turn*xi,opacity:n.keyFade,pitch:-.81*h,depth:Pn(o*1.94,t.width*.139,h)}}function Wd(n,e){let t=0,i=0;for(;t<Xi(n.length,e.length)&&n[t]===e[t];)t++;for(;i<Xi(n.length,e.length)-t&&n.at(-1-i)===e.at(-1-i);)i++;let s=e.slice(t,e.length-i);if(s){let r=new Set;return Array.from(e,(o,a)=>{let c=(Number(o)+[0,2,4,6][a])%10;for(;r.has(c);)c=(c+1)%10;return r.add(c),{tone:c,digit:+o,index:a,erase:!1}}).slice(t,t+s.length)}return Array.from(n.slice(t,n.length-i),(r,o)=>({index:n.length-i-o-1,erase:!0}))}function Xd(n){let e=_=>document.querySelector(_),t=e(".lock"),i=e("#beacon"),s=e("#flatKey"),r=e("#threshold"),o=e("#skipIntro"),a=e("#lock form"),c=r.getContext("2d"),l=document.createElement("img"),h=!1,u=-1,f,d,g=(_,v,y)=>_.style.setProperty("--"+v,String(y));function x(_,v,y){let w=n.lockCue=Uh(_,v),T=n.attention,E=T&&n.elapsed-T.at<2.2&&!n.reduced?1:0,R=1-Math.exp(-y*8);if(n.px+=((E?T.x/innerWidth*2-1:0)-n.px)*R,n.py+=((E?T.y/innerHeight*2-1:0)-n.py)*R,g(t,"pan",n.px*22+"%"),g(t,"rise",n.py*19+"%"),g(t,"facing",n.px*8+"deg"),g(t,"lift",n.py*-7+"deg"),d===_&&!v)return;d=_;let M=w.ready*(1-Y(v/.48));a.inert!==(!!v||!w.ready)&&(a.inert=!!v||!w.ready),g(a,"ready",M),o.hidden=!!n.reduced||!v&&_>=yi,!o.hidden&&o.textContent!==(v?"Skip flight":"Skip intro")&&(o.textContent=v?"Skip flight":"Skip intro"),g(t,"approach",w.arrive),g(t,"halo",w.light),g(t,"part",w.split*121+"%"),g(t,"swing",w.split*40+"deg"),g(t,"openGlow",w.reveal),g(t,"catch",w.lift),document.body.style.setProperty("--sunrise",String(ex(_,v))),g(t,"bodyAlpha",1-Y((v-2.65)/.44)),g(t,"beamScale",.044+Y(_/1.54)*1.32),g(t,"beamY",(-1+Y(_/1.54))*11+"vh"),t.classList.toggle("released",w.lift>.6),!h&&_>=1.6&&(l.src=n.gardenURL,h=!0),v>0&&c&&!f&&(f=nx(()=>document.createElement("canvas"))),v>0&&(e("#flare").style.opacity=String(w.flare*.88))}function m(_,v){let y=t.getBoundingClientRect(),w=n.lockCue,T=n.key=tx(w,n.cast.cocoa,y,_);if(s.style.width=T.length*1.32+"px",s.style.transform="translate3d("+T.x+"px,"+T.y+"px,0) rotate("+T.angle+"rad) rotateY("+T.pitch+"rad) rotateX("+T.twist+"rad) translate(-4.545%,-50%)",s.style.opacity=T.opacity,s.hidden=t.classList.contains("live")||T.opacity===0||!w.walk,i.hidden=w.light===0,!c||!w.reveal||u>=0&&v-u<.027)return;u=v,r.hidden=!1;let E=innerWidth,R=innerHeight,M=Xi(window.devicePixelRatio||1,n.limited?1:1.5,1560/go(E,R));(r.width!==Math.round(E*M)||r.height!==Math.round(R*M))&&(r.width=Math.round(E*M),r.height=Math.round(R*M)),c.setTransform(M,0,0,M,0,0),ix(c,E,R,w,y,l,v,f)}function p(){f=null,r.width=r.height=1,l.removeAttribute("src")}return{begin:x,paint:m,dispose:p}}function nx(n){return[0,1,2].map(e=>{let t=n();t.width=t.height=256;let i=t.getContext("2d");if(e<2)vs(i,e?.89:1,1.5,e===1);else{let s=i.createLinearGradient(0,76,0,180);for(let[r,o]of[[0,"#c7d887"],[.48,"#78a978"],[.51,"#578a70"],[1,"#a8bf7c"]])s.addColorStop(r,o);i.fillStyle=s,i.beginPath(),i.moveTo(0,128),i.bezierCurveTo(88,40,136,71,256,128),i.bezierCurveTo(163,191,86,206,0,128),i.fill()}return t})}function ix(n,e,t,i,s,r,o,a){let c=i.fly,l=Xi(e,t),h=l*.54,u=Pn(s.left+s.width/2,e/2,c),f=Pn(s.top+s.width*.59,t*.5,c),d=i.reveal*(s.width*(.078+.415*i.split)+Q0(e,t)*Y((o-2.48)/1.06));if(n.clearRect(0,0,e,t),n.save(),n.beginPath(),n.arc(u,f,d,0,xi*2),n.clip(),n.fillStyle="#ffecd4",n.fillRect(0,0,e,t),r?.naturalWidth){let m=go(e*1.7,t)*(1+c*.18),p=m*r.naturalWidth/r.naturalHeight;n.drawImage(r,u-p*.5,f-m*(.61+.19*c),p,m)}let g=n.createRadialGradient(u,f,0,u,f,l*.6);g.addColorStop(0,"#fffce6"),g.addColorStop(.36,"#ffe7a589"),g.addColorStop(1,"#ffbf9300"),n.fillStyle=g,n.fillRect(0,0,e,t);let x=c*6.91;for(let m=6;m>=0;m--){let p=1.56+m*.83-x;if(p<.14)continue;let _=h/p;n.save(),n.globalAlpha=Y((p-.14)/.45)*Xi(1,1.92/p),n.translate(u+zn(c*xi*2+m*.58)*_*.116,f+or(c*5+m)*_*.082),n.scale(_,_),n.rotate(.096*zn(o*.6+m));for(let v of[-1,1]){n.save(),n.scale(v,1),n.strokeStyle="#ac954f",n.lineWidth=.012,n.beginPath(),n.moveTo(.88,2),n.bezierCurveTo(.81,.3,1.24,-1.08,-.012,-1.08),n.stroke();for(let y=0;y<24;y++){let w=Xi(y/15,1)*1.57,T=.89*zn(w)+zn(2*y+m)*.027,E=-1.06*or(w)+go(y-15,0)*.16;if(!(go(Math.abs(_*T)-e,Math.abs(_*E)-t)>_*.3)){if(n.save(),n.translate(T,E),n.rotate(w+y*.81+m),n.drawImage(a[2],-.08,-.155,.38,.31),y%3!==1){let R=.214+.126*(.5+.5*or(y*3+m));n.rotate(zn(y*1.29+m)*.73),n.drawImage(a[(y+m)%2],-R*.5,-R*.5,R,R)}n.restore()}}n.restore()}n.restore()}for(let m=0;m<104;m++){let p=.42+(m*3.806+12-x)%10,_=h/p,v=m*2.4+o*.34,y=.5+m%10*.24;n.fillStyle=m%3?"#fffad6db":"#ff8fa9d9",n.beginPath(),n.ellipse(u+_*or(v)*y,f+_*zn(v)*y,_*.019,_*.008,o*2+m,0,xi*2),n.fill()}if(n.restore(),d<go(e,t)){let m=n.createRadialGradient(u,f,d*.68,u,f,d*1.28);m.addColorStop(0,"#fff5cf00"),m.addColorStop(.51,"#fff2c6c4"),m.addColorStop(.55,"#fffadffc"),m.addColorStop(1,"#ffcd7700"),n.fillStyle=m,n.fillRect(0,0,e,t),n.strokeStyle="#fff5d9",n.lineWidth=1.7,n.shadowBlur=18,n.shadowColor="#ffbd40",n.beginPath(),n.arc(u,f,d,0,2*xi),n.stroke(),n.shadowBlur=0}}var{sin:qd,PI:Yd,min:Fh,max:Kd,abs:Nh}=Math,Zd=n=>Kd(-1,Fh(1,n)),ar=(n,e,t,i)=>n+(e-n)*(1-Math.exp(-t*i));function qa(){return{lastInput:0,taps:[0,0],visits:{},petals:0,prints:0,cream:!1,stumbles:0,helped:!1,shared:[0,0],lastShared:-1/0,secret:!1}}function Ms(n){n.friends.lastInput=n.elapsed}function Ya(n,e){let t=n.friends;Ms(n),(e==="flower"||e==="butterfly")&&t.petals++,t.cue={kind:e,at:n.elapsed,chapter:n.chapter}}function Jd(n,e){let t=n.friends;return Ya(n,e?"cocoa":"mochi"),t.taps[e]++,!(n.chapter==="wish"||n.chapter==="finale")||n.crossing?.weight>.23||n.farewell||n.cast?.mochi&&!["whisper","hug","help","nestle","sit"].includes(n.cast.mochi.action)||((n.elapsed-t.lastShared>8||t.place!==n.chapter)&&(t.shared=[0,0]),t.place=n.chapter,t.lastShared=n.elapsed,t.shared[e]++,Fh(...t.shared)<3)?!1:(t.shared=[0,0],t.secret=!0,!0)}function $d(n,e){let t=n.friends;return e&&(Ms(n),t.visits[n.chapter]=(t.visits[n.chapter]||0)+1,t.shared=[0,0],t.rescueAt=t.helpAt=null,t.cue?.chapter!==n.chapter&&(t.cue=null)),n.camera?.step==="ready"&&(t.prints=Kd(t.prints,n.camera.shot||1)),n.phase==="served"&&(t.cream=!0),n.phase==="assembling"&&(t.cream=!1),(Nh(n.walk)>.045||n.opening||n.goodbye||n.farewell)&&Ms(n),n.crossing?.weight>.23&&(t.shared=[0,0]),t.rescueAt!=null&&(n.crossing?.weight>.26||n.farewell)&&(t.rescueAt=null),!n.reduced&&n.chapter==="wish"&&!t.stumbles&&n.sceneAge>.55&&!n.farewell&&!(n.crossing?.weight>.1)&&Nh(n.walk)<.09&&(t.rescueAt=n.elapsed,t.stumbles++),!n.reduced&&n.chapter==="finale"&&!t.helped&&!n.crossing&&n.elapsed-t.lastInput>5&&(t.helpAt=n.elapsed,t.helped=!0),(n.crossing||Nh(n.walk)>.09)&&(t.helpAt=null),t.rescueAt==null?2:(n.elapsed-t.rescueAt)/1.58}var sx={flower:[["watch","star","cheeks"],["proud","wave","gaze"]],butterfly:[["watch","gaze","star"],["gaze","watch","listen"]],mochi:[["tidy","star","rosy","kiss"],["listen","proud","rosy"]],cocoa:[["cheeks","watch","tidy"],["proud","tidy","rosy","wave"]]};function jd(n,e){let t=n.friends,i=t.cue;if(!i||i.chapter!==n.chapter||n.reduced)return;let s=i.kind==="cocoa"?1:0,r=n.elapsed-i.at-(s===e?0:.28);if(r<0||r>2.06)return;let o=sx[i.kind][e],a=(i.kind==="flower"||i.kind==="butterfly"?t.petals:t.taps[s])-1;return{action:o[a%o.length],u:r/2.06}}function Qd(n,e,t){let i=n-11-e*.61;if(!(i<=0))return i<.87?{action:"sit",u:i/.87}:t?{action:"nestle",u:Fh(1,(i-.87)/1.37)}:i>2.17+e*1.9&&i<4.37+e*1.9?{action:e?"stretch":"yawn",u:(i-2.17-e*1.9)/2.2}:i>7&&i<9.2?{action:e?"yawn":"stretch",u:(i-7)/2.2}:{action:"sit",u:1}}function ep(n,e,t,i){let s=e.side<0?1:0,r=n.elapsed,o=e.look??={x:0,y:0,hx:0,hy:0,left:0,right:0,focus:0,blink:0,heat:0,blinkAt:1.28+.87*s,earAt:2.14+1.58*s,glanceAt:0};if(n.reduced)return o;let a=r-o.blinkAt;if(o.blink=Y(a/.079)*(1-Y((a-.096)/.133)),a>.24){let v=!o.double&&Math.random()<.135;o.double=v,o.blinkAt=r+(v?.116:1.83+s*.57+Math.random()*3.32)}let c=r-o.earAt;c>.56&&(o.earAt=r+2.5+s+.7*Math.random()+Math.random()*4,o.ear=Math.random()>.5);let l=c>0&&c<.56?qd(Yd*c/.56)*qd(Yd*c/.221):0;o.left=o.ear?0:l,o.right=o.ear?l:0;let h=n.friends,u=r-(h.cue?.at??-100),f=u>=0&&u<1.62,d=s?"cocoa":"mochi";o.heat=ar(o.heat,f&&h.cue.kind===d?.94:0,u<.65?6:3,i),r>=o.glanceAt&&(o.glanceAt=r+1.05+Math.random()*(s?3.27:2.08),o.gx=e.side*(Math.random()<.63?.76:-.56),o.gy=-Math.random()*.9);let g=o.gx,x=o.gy,m=t.action==="whisper"||t.action==="hug";f&&(g=e.side,x=-.06),(t.action==="watch"||f&&h.cue.kind==="butterfly")&&(g=e.side*.8,x=-.96);let p=n.attention;p&&r-p.at<2.3&&(g=Zd((p.x-t.x)/(t.width*1.43)),x=Zd((p.y-t.y+.17*t.width)/(t.width*1.35))),m&&(g=e.side,x=s?-.29:.16);let _=["catch","sad","rosy","rescue","help","tidy","dive","jump","shoot","nestle","yawn","shy","ears","secret"].includes(t.action);return o.focus=ar(o.focus,_?0:m?.33:1,10,i),o.x=ar(o.x,g,25,i),o.y=ar(o.y,x,24,i),o.hx=ar(o.hx,o.x,s?4.7:6.8,i),o.hy=ar(o.hy,o.y,s?4.4:6,i),o}var{min:_i,max:Sn,abs:rx}=Math;function tp(n,e,t){let{top:i,width:s,left:r}=n,o=r+s/2,a=_i(o,e-o)-.26*s,c=Sn(44,_i(a-22,s*.365,t*.16,e*.26));return{size:c,offset:.26*s+c*.5+Sn(8,_i(42,(a-c)/2)),y:i+s}}function np(n,e,t,i,s,r,o,a=0,c=null){if(!n?.width||n.top>t*1.34||n.top+n.width*1.2+64<-t*.35)return{x:s,y:r,width:o};let l=n.width,h=n.left+l*.5,u=_i(h,e-h),f=[[n.top+.014*l,n.top+.735*l,.5*l],[n.top+.57*l,n.top+1.19*l,.26*l],[n.top+1.19*l,n.top+1.19*l+64,82]];if(c?.height&&(f[1][1]=n.top+1.19*l,f[2]=[c.top+c.height+4,c.top+c.height+58,82],r-o*.5>=f[1][1]+2&&r+o*.5<=f[2][0]-2))return{x:s,y:r,width:o};let d=0;for(let[x,m,p]of f){let _=Sn(x-r,r-m,0),v=Sn(0,_-.5*o-3),y=r>m&&p===.5*l?.47+a*2.6:.47;d=Sn(d,p+6-v*y)}if(!d)return{x:s,y:r,width:o};o=_i(o,Sn(1,u-d-2));let g=Sn(d+o*.5,_i(u-o*.5-2,(h-s)*i));return{x:h-i*g,y:r,width:o}}function ip(n,e,t,i){let s=Sn(16/t,.045);return i.some(([r,o])=>rx(n-r/100)<=s+.016&&e>=o/100-.076-s&&e<=o/100+s)}function sp(n,e,t,i=!1){let s=Sn(1,n*e),r=i?1.2:n<=650?1.85:1.5;return Sn(.75,_i(t||1,r,Math.sqrt((i?9e5:22e5)/s)))}function rp(n){let e=n,t=0,i=0;return(s,r)=>(s<1||s>190||(t=s>Sn(38,r*1.45)?t+1:Sn(0,t-1),i=s<r+4?i+1:0,(t>=16||i>=240)&&(e=t>=16?Sn(_i(n,1),e-.25):_i(n,e+.125),t=i=0)),e)}function op(n,e,t){let i=null,s=1/0;for(let r of n){let o=r.getBoundingClientRect();if(o.width<18||o.height<18)continue;let a=Math.abs(e-o.left-o.width/2),c=Math.abs(t-o.top-o.height/2);if(a>Math.max(22,o.width/2)||c>Math.max(22,o.height/2))continue;let l=a*a+c*c;l<s&&(s=l,i=r)}return i}function ox(n,e,t=42){let i=[{x:0,y:0,width:1,shade:0}],s=Math.max(0,e-2.97),r=Math.cos(13*s)*Math.exp(-4.8*s),o=0;for(let a=1;a<=t;a++){let c=a/t,l=.58*Math.exp(-n*2.08)*Math.sin(Math.PI*c)+(.25+.1*Math.sin(e*8))*r*c*c+.11*c;o+=n*Math.cos(l)/t,i.push({x:.009*c*c*n*r,y:o,width:1+.018*Math.sin(l)*c,shade:.18*Math.exp(-c*n*33)+.126*Math.abs(Math.sin(l))})}return i}function ap(n){let e=n?.getContext?.("2d");if(!e)return()=>!1;let t=document.createElement("canvas"),i=t.width=n.width,s=t.height=n.height,r=document.createElement("canvas");r.width=i,r.height=s;let o=r.getContext("2d"),a=t.getContext("2d");if(!a||!o)return()=>!1;let c,l;function h(u,f,d){let g=a.createLinearGradient(0,0,i,s);for(let[_,v]of[[0,"#fcf4e7"],[.54,"#fffefa"],[1,"#ffeeda"]])g.addColorStop(_,v);a.fillStyle=g,a.fillRect(0,0,i,s);let x=u.naturalWidth,m=u.naturalHeight,p=Math.min(x,m);a.drawImage(u,(x-p)/2,(m-p)*.31,p,p,28,28,i-56,i-56),a.save(),a.translate(i/2,s-66),a.rotate(-.035),a.fillStyle="#752847",a.textAlign="center",a.textBaseline="middle",a.font="700 62px Corinthia, cursive",a.fillText(f,0,d?-13:0,i-62),d&&(a.font="32px Delius, cursive",a.fillStyle="#935a44",a.fillText(d,0,39,i-50)),a.restore(),c=u,l=document.fonts?.status}return(u,f,d,g)=>{if(!u?.naturalWidth||!u.naturalHeight||!g.feed)return!1;(u!==c||l!==document.fonts?.status)&&h(u,f,d);let{feed:x,develop:m,t:p}=g,_=ox(x,p);o.drawImage(t,0,0),m<1&&(o.fillStyle="rgba(173,125,99,"+(1-m)+")",o.fillRect(28,28,i-56,i-56),o.fillStyle="rgba(248,217,183,"+.92*(1-m)**2+")",o.fillRect(28,28,i-56,i-56));let v=o.createLinearGradient(0,s*(1-x),0,s);for(let y=1;y<_.length;y++)v.addColorStop((y-1)/(_.length-2),"rgba(65,25,12,"+_[y].shade+")");o.fillStyle=v,o.fillRect(0,0,i,s),e.clearRect(0,0,i,s);for(let y=1;y<_.length;y++){let w=_[y-1],T=_[y],E=s*(1-x+x*(y-1)/(_.length-1)),R=s*x/(_.length-1),M=(i-10)*w.width,b=(i-M)/2+w.x*i,P=w.y*s,U=(T.y-w.y)*s+.94;e.drawImage(r,0,E,i,R,b,P,M,U)}return!0}}function cp(n,e,t,i,s){let r=document.querySelector("#snapshot"),o=r.querySelector("#shutter"),a=r.querySelector("#keepsake"),c=r.querySelector("#another"),l=r.querySelector("#photoHint"),h=ap(a.querySelector("canvas")),u=n.camera={step:"idle",prep:0,t:0,press:0,rest:1,shot:0,pose:"cheeks"},f=e.photos.length,d=Math.max(0,Math.min(f-1,Math.floor(Number(e.printPhoto)||2)-1)),g=["star","kiss","shy","cheeks"],x=[],m=d,p,_,v,y=!1,w=(b,P)=>r.style.setProperty("--"+b,P.toFixed(4)),T=b=>r.dataset.step=u.step=b;c.textContent="Print again";function E(){if(!p||u.failed)return;let b=h(p,_,v,u);a.classList.toggle("curved",b),y=!b&&!p.naturalWidth}function R(){if(!["idle","ready"].includes(u.step))return;u.step==="ready"&&(u.prep=.5,document.activeElement===c&&o.focus({preventScroll:!0})),x.length||(x=g.filter(U=>U!==u.pose)),u.pose=x.splice(Math.floor(Math.random()*x.length),1)[0],m=n.albumUnlocked?(d+u.shot)%f:d,u.shot++,u.t=0,u.feed=0,u.initial=u.rest,u.flash=0,T("focus"),c.hidden=!0,a.hidden=a.disabled=!0,o.setAttribute("aria-disabled","true"),l.textContent="Hold that pose, Mochi\u2026";let b=p=t(m),P=e.photos[m];_=P[3]||e.printCaption||"Bhargavi \u2661",v=P[2]||(e.printDate??""),a.querySelector(".ink").textContent=_,a.querySelector(".when").textContent=v,a.setAttribute("aria-label","Enlarge your print. "+[_,v].filter(Boolean).join(", ")),u.failed=!1,b.onerror=()=>{b===p&&(u.failed=!0,l.textContent="That picture couldn\u2019t load. Try again.",a.hidden=!0)},b.onload=()=>{b===p&&(y=!0)},a.querySelector(".exposure").replaceChildren(b),document.querySelector("#pocketPrint img").src=b.src,y=!0,document.fonts?.ready?.then(()=>{y=!0}),M(0)}o.onclick=c.onclick=R,a.onclick=()=>{u.step==="ready"&&!u.failed&&i(m,!1,[_,v].filter(Boolean).join(" \xB7 "))};function M(b){if(n.chapter!=="snapshot"||n.crossing?.weight>.23){u.flash&&(u.flash=0,w("flash",0));return}let P=Math.max(0,Wi-u.prep);if(u.prep=n.reduced?Wi:u.prep+b,u.step==="idle")return;u.t=n.reduced?_s:u.t+Math.max(0,b-P);let U=u.t;if(u.step==="ready"){y&&E();return}let L=kd(U);L.rest*=u.initial,Object.assign(u,L);for(let B of["rest","flash","feed","develop","focus","move","aperture","wheel","shake"])w(B,u[B]);U>=mo&&u.step==="focus"&&(T("printing"),s.fx("shutter"),n.reduced||n.pulse?.(12),a.hidden=u.failed,u.failed||(l.textContent="Your photo is developing\u2026")),u.feed>0&&E(),U>=Bd&&(T("ready"),a.disabled=c.hidden=!1,o.removeAttribute("aria-disabled"),document.activeElement===o&&!a.hidden&&a.focus({preventScroll:!0}),u.failed||(l.textContent="Tap the print for a closer look."))}return M}function lp(n,e){let t=n.querySelector(".viewfinder"),i=n.querySelector("#larger"),s=n.querySelector("#smaller"),r=n.querySelector("#fit"),o=new Map,a=1,c=0,l=0,h=null;function u(){let x=(m,p)=>Math.max(-p,Math.min(p,m));c=x(c,(a-1)*t.clientWidth/2),l=x(l,(a-1)*t.clientHeight/2),t.querySelector("img").style.transform="translate("+c+"px,"+l+"px) scale("+a+")",r.textContent=Math.round(a*100)+"%",s.disabled=a<=1,i.disabled=a>=4,t.classList.toggle("enlarged",a>1)}function f(x){let m=a;a=Math.min(4,Math.max(1,x)),c*=a/m,l*=a/m,u()}function d(){o.clear(),h=null,c=l=0,f(1)}r.onclick=d,s.onclick=()=>f(a-.5),i.onclick=()=>f(a+.5),t.ondblclick=()=>f(a>1?1:2),n.addEventListener("keydown",x=>{(x.key==="+"||x.key==="=")&&i.click(),x.key==="-"&&s.click(),x.key==="0"&&d()});let g=()=>{let[x,m=x]=o.values(),p=t.getBoundingClientRect();return{cx:(x.clientX+m.clientX-p.width)/2-p.left,cy:(x.clientY+m.clientY-p.height)/2-p.top,distance:Math.max(1,Math.hypot(x.clientX-m.clientX,x.clientY-m.clientY))}};return t.onpointerdown=x=>{x.button!==0||o.size===2||(t.setPointerCapture(x.pointerId),o.set(x.pointerId,x),h={...g(),scale:a,x:c,y:l,swipe:a===1&&o.size===1})},t.onpointermove=x=>{if(!o.has(x.pointerId))return;o.set(x.pointerId,x);let{cx:m,cy:p,distance:_}=g(),v=_/h.distance;a=Math.min(4,Math.max(1,h.scale*v)),c=m+(h.x-h.cx)*a/h.scale,l=p+(h.y-h.cy)*a/h.scale,u()},t.onpointerup=t.onpointercancel=t.onlostpointercapture=x=>{if(!o.has(x.pointerId))return;o.set(x.pointerId,x);let{cx:m,cy:p}=g();o.delete(x.pointerId),o.size?h={...g(),scale:a,x:c,y:l,swipe:!1}:h.swipe&&x.type==="pointerup"&&Math.abs(h.cx-m)>Math.max(47,Math.abs(h.cy-p)*1.4)&&e(Math.sign(h.cx-m))},d}var Oh={bloom:[["Look, it\u2019s opening!","A flower for you, Bhargavi."],["I\u2019ll wait here with you.","Let\u2019s follow the petals!"]],lock:[["I\u2019m Mochi! Just one tiny peek\u2026","Your birth year, birthday girl!"],["Cocoa here. This key is heavy!","Four digits and we\u2019re in!"]],sad:[["One more try?","Maybe a different year\u2026"],["We can try again.","You\u2019ve got this, Bhargavi!"]],portrait:[["Happy birthday, Bhargavi!","A whole garden for you!"],["That smile deserves applause!","I think the butterfly likes you."]],snapshot:[["Do you like this pose?","How about a little twirl?"],["Look this way, Mochi!","Ready? Say strawberries!"]],directing:[["Is my bow straight?","A little to the left?"],["One tiny step, Mochi\u2026","Right there! Hold that pose."]],developing:[["Let me see!","Wait for me, Cocoa!"],["Look at that smile!","Come see, Mochi!"]],printed:[["Look who\u2019s in the picture! \u2661","I\u2019m keeping this one."],["That smile is my favourite.","Tap the print for a closer look."]],roseCatch:[["A rose petal! I caught it!"],["Keep it safe, Mochi."]],moths:[["Over there, Cocoa!"],["Wait for me, little wings!"]],goldCatch:[["I caught a shooting star!"],["One for each of us!"]],blush:[["Why are my cheeks so warm?"],["Oh\u2026 you saw me blush."]],startled:[["Oh! My ears!","That tickled!"],["A little warning next time?","Was that the pink one?"]],balloons:[["Pick a balloon, make it pop!","There\u2019s a wish tucked inside."],["Which colour first?","I\u2019ll catch the little stars!"]],popped:[["L, O, V, E. That\u2019s for you!","Tap a letter to read it again."],["Four wishes, one little word.","Next stop, birthday cake!"]],assembling:[["I picked the strawberries!","Wait for the candles\u2026"],["We baked it for you!","I helped with the cream!"]],lit:[["Close your eyes and wish!","Ready to blow them out?"],["Take a big breath!","I\u2019ll wish right along with you."]],blowing:[["May it come true!"],["I think the stars heard you."]],ready:[["Swipe down for the first slice!","I\u2019ve got my plate!"],["A slice for me too?","I\u2019m ready for cake!"]],cutting:[["The first piece is yours!"],["Here come our slices!"]],served:[["Mmm\u2026 delicious!","Happy birthday, Bhargavi!"],["Best cake ever!","Is there cream on my nose?"]],wish:[["Psst\u2026  \u2022 \u2022 \u2022  \u2661","Just between us\u2026"],["I hear you, Mochi. \u2661","Your secret is safe with me."]],finale:[["Can we stay like this? \u2661","Home is right here."],["Just a little longer. \u2661","My favourite place is in your arms."]]};function hp(n){if(n.crossing?.weight>.23&&!n.farewell)return"bloom";if(n.chapter==="lock"&&n.elapsed-(n.sadAt??-99)<2.05)return"sad";if(n.chapter==="snapshot"&&n.camera){if(n.camera.step==="ready")return"printed";if(n.camera.step==="printing")return"developing";if(n.camera.prep<2.48)return"directing"}return n.chapter==="balloons"&&n.sky?.reaction!=null&&n.popAt.filter(e=>e!=null).length<4?["roseCatch","moths","goldCatch","blush"][n.sky.reaction]:n.chapter==="balloons"&&n.elapsed-n.popTime<.83&&n.popAt.filter(e=>e!=null).length<4?"startled":n.chapter==="balloons"&&n.popAt.filter(e=>e!=null).length===4?"popped":n.chapter==="cake"?n.phase==="dragging"?"ready":n.phase:n.chapter}function ax(n,e,t,i,s,r,o,a,c){let h=n+(a?1:-1)*t*(c?.153:.04),u=Math.max(8,Math.min(r-i-8,h-i*(a?.68:.32))),f=e-t*.44-s-12,d=f<Math.min(61,o*.09),g=Math.max(8,Math.min(o-s-8,d?e+.4*t+10:f));return{left:u,top:g,below:d,tail:Math.max(16,Math.min(i-16,h-u))}}function up(n,e,t){let i={},s=-1,r=0,o,a;function c(){s<0||(s=-1,e.textContent="",e.removeAttribute("aria-label"),a?.cancel?.())}function l(){if(s<0)return;if(n.elapsed>=r||n.goodbye||n.overPool||o!==hp(n)){c();return}let u=t[s].getBoundingClientRect(),f=n.chapter==="wish"||n.chapter==="finale",d=ax(u.left+u.width/2,u.top+u.height/2,u.width,e.offsetWidth,e.offsetHeight,innerWidth,innerHeight,s===1,f);if(n.chapter==="snapshot"&&!n.crossing){let g=document.querySelector("#photoHint").getBoundingClientRect();d.top=Math.max(6,g.top+(g.height-e.offsetHeight)/2),d.below=!1}e.style.transform="translate3d("+d.left+"px,"+d.top+"px,0)",e.style.setProperty("--tip",d.tail+"px"),e.classList.toggle("below",d.below)}function h(u,f){o=hp(n);let d=(Oh[o]||Oh[n.chapter]||Oh.assembling)[u],g=o+u,x=i[g]||0;s=u,r=n.elapsed+2.85,f||(i[g]=x+1);let m=n.friends,p;o==="portrait"&&n.gift?p=u?"I picked these for you.":"For me? They\u2019re beautiful!":m&&x>0&&x%3===2&&(o==="portrait"&&m.petals&&(p=u?"She\u2019s still watching those petals.":"Can we make it bloom again?"),o==="printed"&&m.prints>1&&(p=u?"One more for the scrapbook?":"Did you catch my new pose?"),o==="wish"&&m.cream&&u&&(p="Shh\u2026 and don\u2019t tell her about the icing!"),o==="finale"&&m.secret&&(p=u?"Our little note found you. \u2661":"We kept it between our paws. \u2661"),o==="finale"&&!m.secret&&(p=u?"Three taps each, just between us.":"There\u2019s something between our paws\u2026"),o==="lock"&&m.visits.lock&&(p=u?"A little help with the key?":"I see a garden in there!")),e.textContent=f||p||d[x%d.length],e.dataset.speaker=t[u].dataset.art,e.setAttribute("aria-label",(u?"Cocoa":"Mochi")+" says "+e.textContent),a?.cancel?.(),l(),n.reduced||(a=e.animate([{opacity:0,scale:".76"},{opacity:1,scale:"1.035",offset:.7},{opacity:1,scale:"1"}],{duration:240,easing:"ease-out"}))}return{frame:l,say:h,close:c}}var{hypot:zh,cos:fp,sin:cr,exp:Za,min:lr,max:Ka,abs:Bh}=Math,xo=[.41,0,.78,.19],Qn=.255,kh=(n,e,t)=>Ka(e,lr(t,n)),cx=[1,.86,1.12,.95];function dp(n=!1){return{time:0,reduced:n,hits:0,bodies:[],bursts:[]}}function pp(n,e,t,i){n.width=t,n.height=i,e.forEach(({cx:s,cy:r,w:o},a)=>{let c=n.bodies[a];if(!c)c=n.bodies[a]={i:a,x:s,y:r+(n.reduced?0:i*1.19),vx:0,vy:0,swing:0,spin:0,tail:0,tailSpeed:0,stretch:1,bounce:0,dent:0,nx:0,ny:0,squeeze:0,mass:cx[a],size:n.reduced?1:.58};else{let l=o/c.w;c.x=s+(c.x-c.cx)*l,c.y=r+(c.y-c.cy)*l,c.vx*=l,c.vy*=l}Object.assign(c,{cx:s,cy:r,w:o})})}function Hh(n,e,t,i){i>n.dent&&(n.dent=lr(.24,i),n.nx=e,n.ny=t)}function lx(n,e){let t=e.x-n.x,i=(e.y-n.y)*.826,s=.446*(n.w*n.size+e.w*e.size),r=zh(t,i);if(r>=s)return!1;let o=r?t/r:1,a=r?i/r:0,c=1/n.mass+1/e.mass,l=(s-r)/c,h=Ka(0,(n.vx-e.vx)*o+(n.vy-e.vy)*.826*a),u=1.58*h/c;for(let[f,d]of[[n,-1],[e,1]]){let g=d/f.mass;f.x+=g*l*o,f.y+=g*l*a/.826,f.vx+=g*u*o,f.vy+=g*u*a/.826,f.spin+=g*o*h/f.w*.41,Hh(f,-d*o,-d*a,lr(.22,(h*.069+l*.53)/f.w))}return!0}function Vh(n,e,t){if(n.poppedAt!=null)return;let i=zh(e,t);i<.01||(n.vx+=e,n.vy+=t,Hh(n,-e/i,-t/i,lr(.2,i/n.w*.1)))}function mp(n,e){let t=n.bodies[e];if(!t||t.poppedAt!=null)return!1;t.poppedAt=n.time;for(let i of n.bursts)i.cue>n.time&&(i.delay=n.time+Qn+.16);return(!t.active||t.y>n.height)&&(t.x=t.cx,t.y=t.cy,t.size=1),t.active=!0,t.vx=t.vy=0,!0}function hx(n,e){let{bodies:t,width:i}=n;n.time+=e;for(let s of t){let{i:r,w:o}=s,a=n.time-xo[r];if(s.active=n.reduced||a>=0||s.poppedAt!=null,!s.active||n.reduced)continue;if(s.poppedAt!=null){let d=n.time-s.poppedAt;s.squeeze=.166*cr(Math.PI*lr(1,d/Qn));continue}s.size=.58+.42*Y(a/1.13);let c=a*(1.41+.14*r)+r*1.51,l=.163*cr(c)+.074*fp(a*2.05+r)+.18*cr(2.76*a+r*.43)*Za(-.7*a),h=s.cx+o*l,u=s.cy+o*(.071*cr(c*1.29)+.055*fp(c*.86)),f=[10,8.8,11,8][r];s.vx+=((h-s.x)*15/s.mass-4.2*s.vx)*e,s.vy+=((u-s.y)*f-4.1*s.vy)*e,s.x+=s.vx*e,s.y+=s.vy*e,s.dent*=Za(-e*7.8),s.squeeze+=(+!!s.held*.105-s.squeeze)*(1-Za(-e*16))}if(!n.reduced){for(let s=0;s<3;s++)for(let r of t){if(!r.active||r.poppedAt!=null)continue;for(let a of t)a.i>r.i&&a.active&&a.poppedAt==null&&lx(r,a)&&!s&&n.hits++;let o=r.w*r.size*.455;if(r.x<o||r.x>i-o){r.x=kh(r.x,o,i-o);let a=r.x===o?-1:1;r.vx*a>0&&(Hh(r,a,0,Bh(r.vx/r.w)*.09),r.vx*=-.57)}r.y<o*1.12&&(r.y=o*1.12,r.vy=Bh(r.vy)*.53),r.y>r.cy+r.w*.25&&n.time-xo[r.i]>1.6&&(r.y=r.cy+r.w*.25,r.vy=-Bh(r.vy)*.45)}for(let s of t){if(!s.active)continue;let r=kh(-s.vx/s.w*.52+.082*cr(3*n.time+s.i),-.63,.63);s.spin+=e*(35*(r-s.swing)-5.4*s.spin),s.swing+=e*s.spin,s.tailSpeed+=e*(39*(s.swing-s.tail)-4.2*s.tailSpeed),s.tail+=s.tailSpeed*e;let o=1+kh(-s.vy/s.w*.061,-.14,.16)-.62*s.squeeze;s.bounce+=e*(81*(o-s.stretch)-7*s.bounce),s.stretch+=e*s.bounce}}}function gp(n,e){let t=Ka(1,Math.ceil(e*120));for(let i=0;i<t;i++)hx(n,e/t);for(let i of n.bodies){let s=i.poppedAt==null?-1:n.time-i.poppedAt;if(i.age=s,s>=Qn&&!i.split&&(i.split=!0,n.bursts.push({i:i.i,at:i.poppedAt+Qn}),!n.reduced))for(let r of n.bodies){let o=r.x-i.x,a=r.y-i.y,c=zh(o,a)||1,l=1.86*Za(-c/i.w*.69)*i.w/c;Vh(r,o*l,a*l)}}}function Gh(n){let e=-10;for(let t of n.bursts){let i=Ka(t.at+.16,e+1.07,t.delay||0);t.cue=i,e=i}return n.bursts.find(t=>t.cue<=n.time&&n.time<t.cue+1.07)}function xp(n,e){if(!n||n.reduced)return null;let t=Gh(n);if(n.bodies.some(o=>o.age>=0&&o.age<.405)&&(!t||n.time-t.cue<.29)){let o=lr(...n.bodies.filter(a=>a.age>=0).map(a=>a.age))-(e<0?.035:0);return{action:"ears",u:Y(o/.16)*(1-Y((o-.29)/.122))}}if(!t)return null;let s=t.i,r=(n.time-t.cue)/1.07;return s===3?{action:"rosy",u:e>0?r:Y(r)}:s===2||s===0&&e>0?{action:"catch",u:Y(r*1.18)}:s===1&&e<0?{action:"watch",u:r,follow:cr(r*Math.PI)}:{action:s===0?"proud":"gaze",u:r}}var em=0,Tu=1,tm=2;var Au=1,nm=2,li=3,Yn=0,Kt=1,gn=2,Ui=0,Cs=1,Eu=2,Ru=3,Cu=4,im=5,Qi=100,sm=101,rm=102,om=103,am=104,cm=200,lm=201,hm=202,um=203,Mc=204,bc=205,fm=206,dm=207,pm=208,mm=209,gm=210,xm=211,ym=212,_m=213,vm=214,Vc=0,Gc=1,Wc=2,Is=3,Xc=4,qc=5,Yc=6,Zc=7,Kc=0,Mm=1,bm=2,Ni=0,Sm=1,wm=2,Tm=3,Am=4,Em=5,Rm=6,Cm=7,xu="attached",Im="detached",Iu=300,zs=301,Hs=302,Jc=303,$c=304,na=306,es=1e3,ti=1001,Tr=1002,Xt=1003,jc=1004;var Vs=1005;var qt=1006,kr=1007;var Kn=1008;var Jn=1009,Pu=1010,Lu=1011,zr=1012,Qc=1013,ss=1014,Nn=1015,Hr=1016,el=1017,tl=1018,Vr=1020,Du=35902,Uu=35899,Nu=1021,Fu=1022,En=1023,Ar=1026,Gr=1027,nl=1028,il=1029,Ou=1030,sl=1031;var rl=1033,ia=33776,sa=33777,ra=33778,oa=33779,ol=35840,al=35841,cl=35842,ll=35843,hl=36196,ul=37492,fl=37496,dl=37808,pl=37809,ml=37810,gl=37811,xl=37812,yl=37813,_l=37814,vl=37815,Ml=37816,bl=37817,Sl=37818,wl=37819,Tl=37820,Al=37821,El=36492,Rl=36494,Cl=36495,Il=36283,Pl=36284,Ll=36285,Dl=36286,Pm=2200,Lm=2201,Dm=2202,Ps=2300,Ls=2301,vc=2302,Es=2400,Rs=2401,Ro=2402,Ul=2500,Um=2501,Bu=0,aa=1,Wr=2,Nm=3200,Fm=3201;var Nl=0,Om=1,Fi="",At="srgb",Yt="srgb-linear",Co="linear",dt="srgb";var As=7680;var yu=519,Bm=512,km=513,zm=514,ku=515,Hm=516,Vm=517,Gm=518,Wm=519,Sc=35044,zu=35048;var Hu="300 es",Xn=2e3,Io=2001;var ii=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Qt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],yp=1234567,Ao=Math.PI/180,Ds=180/Math.PI;function qn(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Qt[n&255]+Qt[n>>8&255]+Qt[n>>16&255]+Qt[n>>24&255]+"-"+Qt[e&255]+Qt[e>>8&255]+"-"+Qt[e>>16&15|64]+Qt[e>>24&255]+"-"+Qt[t&63|128]+Qt[t>>8&255]+"-"+Qt[t>>16&255]+Qt[t>>24&255]+Qt[i&255]+Qt[i>>8&255]+Qt[i>>16&255]+Qt[i>>24&255]).toLowerCase()}function $e(n,e,t){return Math.max(e,Math.min(t,n))}function Vu(n,e){return(n%e+e)%e}function ux(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function fx(n,e,t){return n!==e?(t-n)/(e-n):0}function Eo(n,e,t){return(1-t)*n+t*e}function dx(n,e,t,i){return Eo(n,e,1-Math.exp(-t*i))}function px(n,e=1){return e-Math.abs(Vu(n,e*2)-e)}function mx(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function gx(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function xx(n,e){return n+Math.floor(Math.random()*(e-n+1))}function yx(n,e){return n+Math.random()*(e-n)}function _x(n){return n*(.5-Math.random())}function vx(n){n!==void 0&&(yp=n);let e=yp+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Mx(n){return n*Ao}function bx(n){return n*Ds}function Sx(n){return(n&n-1)===0&&n!==0}function wx(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Tx(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Ax(n,e,t,i,s){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+i)/2),h=o((e+i)/2),u=r((e-i)/2),f=o((e-i)/2),d=r((i-e)/2),g=o((i-e)/2);switch(s){case"XYX":n.set(a*h,c*u,c*f,a*l);break;case"YZY":n.set(c*f,a*h,c*u,a*l);break;case"ZXZ":n.set(c*u,c*f,a*h,a*l);break;case"XZX":n.set(a*h,c*g,c*d,a*l);break;case"YXY":n.set(c*d,a*h,c*g,a*l);break;case"ZYZ":n.set(c*g,c*d,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Wn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function ft(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Gu={DEG2RAD:Ao,RAD2DEG:Ds,generateUUID:qn,clamp:$e,euclideanModulo:Vu,mapLinear:ux,inverseLerp:fx,lerp:Eo,damp:dx,pingpong:px,smoothstep:mx,smootherstep:gx,randInt:xx,randFloat:yx,randFloatSpread:_x,seededRandom:vx,degToRad:Mx,radToDeg:bx,isPowerOfTwo:Sx,ceilPowerOfTwo:wx,floorPowerOfTwo:Tx,setQuaternionFromProperEuler:Ax,normalize:ft,denormalize:Wn},qe=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar($e(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos($e(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Vt=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let c=i[s+0],l=i[s+1],h=i[s+2],u=i[s+3],f=r[o+0],d=r[o+1],g=r[o+2],x=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=g,e[t+3]=x;return}if(u!==x||c!==f||l!==d||h!==g){let m=1-a,p=c*f+l*d+h*g+u*x,_=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){let w=Math.sqrt(v),T=Math.atan2(w,p*_);m=Math.sin(m*T)/w,a=Math.sin(a*T)/w}let y=a*_;if(c=c*m+f*y,l=l*m+d*y,h=h*m+g*y,u=u*m+x*y,m===1-a){let w=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=w,l*=w,h*=w,u*=w}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],c=i[s+1],l=i[s+2],h=i[s+3],u=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return e[t]=a*g+h*u+c*d-l*f,e[t+1]=c*g+h*f+l*u-a*d,e[t+2]=l*g+h*d+a*f-c*u,e[t+3]=h*g-a*u-c*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(i/2),h=a(s/2),u=a(r/2),f=c(i/2),d=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"YZX":this._x=f*h*u+l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u-f*d*g;break;case"XZY":this._x=f*h*u-l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],u=t[10],f=i+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(i>a&&i>u){let d=2*Math.sqrt(1+i-a-u);this._w=(h-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>u){let d=2*Math.sqrt(1+a-i-u);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+u-i-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs($e(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=i*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-i*l,this._z=r*h+o*l+i*c-s*a,this._w=o*h-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+i*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*i+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-t)*h)/l,f=Math.sin(t*h)/l;return this._w=o*u+this._w*f,this._x=i*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},k=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(_p.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(_p.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*i),h=2*(a*t-r*s),u=2*(r*i-o*t);return this.x=t+c*l+o*u-a*h,this.y=i+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this.z=$e(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this.z=$e(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar($e(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Wh.copy(this).projectOnVector(e),this.sub(Wh)}reflect(e){return this.sub(Wh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos($e(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Wh=new k,_p=new Vt,Ye=class n{constructor(e,t,i,s,r,o,a,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,c,l)}set(e,t,i,s,r,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=i,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],h=i[4],u=i[7],f=i[2],d=i[5],g=i[8],x=s[0],m=s[3],p=s[6],_=s[1],v=s[4],y=s[7],w=s[2],T=s[5],E=s[8];return r[0]=o*x+a*_+c*w,r[3]=o*m+a*v+c*T,r[6]=o*p+a*y+c*E,r[1]=l*x+h*_+u*w,r[4]=l*m+h*v+u*T,r[7]=l*p+h*y+u*E,r[2]=f*x+d*_+g*w,r[5]=f*m+d*v+g*T,r[8]=f*p+d*y+g*E,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-i*r*h+i*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=h*o-a*l,f=a*c-h*r,d=l*r-o*c,g=t*u+i*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=u*x,e[1]=(s*l-h*i)*x,e[2]=(a*i-s*o)*x,e[3]=f*x,e[4]=(h*t-s*c)*x,e[5]=(s*r-a*t)*x,e[6]=d*x,e[7]=(i*c-l*t)*x,e[8]=(o*t-i*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Xh.makeScale(e,t)),this}rotate(e){return this.premultiply(Xh.makeRotation(-e)),this}translate(e,t){return this.premultiply(Xh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Xh=new Ye;function Wu(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Er(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Xm(){let n=Er("canvas");return n.style.display="block",n}var vp={};function Rr(n){n in vp||(vp[n]=!0,console.warn(n))}function qm(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var Mp=new Ye().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),bp=new Ye().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ex(){let n={enabled:!0,workingColorSpace:Yt,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===dt&&(s.r=Ai(s.r),s.g=Ai(s.g),s.b=Ai(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===dt&&(s.r=wr(s.r),s.g=wr(s.g),s.b=wr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Fi?Co:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Rr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Rr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Yt]:{primaries:e,whitePoint:i,transfer:Co,toXYZ:Mp,fromXYZ:bp,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:At},outputColorSpaceConfig:{drawingBufferColorSpace:At}},[At]:{primaries:e,whitePoint:i,transfer:dt,toXYZ:Mp,fromXYZ:bp,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:At}}}),n}var et=Ex();function Ai(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function wr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var hr,wc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{hr===void 0&&(hr=Er("canvas")),hr.width=e.width,hr.height=e.height;let s=hr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=hr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Er("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ai(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Ai(t[i]/255)*255):t[i]=Ai(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Rx=0,Cr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Rx++}),this.uuid=qn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(qh(s[o].image)):r.push(qh(s[o]))}else r=qh(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function qh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?wc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Cx=0,Yh=new k,Ot=class n extends ii{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=ti,s=ti,r=qt,o=Kn,a=En,c=Jn,l=n.DEFAULT_ANISOTROPY,h=Fi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Cx++}),this.uuid=qn(),this.name="",this.source=new Cr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new qe(0,0),this.repeat=new qe(1,1),this.center=new qe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ye,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Yh).x}get height(){return this.source.getSize(Yh).y}get depth(){return this.source.getSize(Yh).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Iu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case es:e.x=e.x-Math.floor(e.x);break;case ti:e.x=e.x<0?0:1;break;case Tr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case es:e.y=e.y-Math.floor(e.y);break;case ti:e.y=e.y<0?0:1;break;case Tr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ot.DEFAULT_IMAGE=null;Ot.DEFAULT_MAPPING=Iu;Ot.DEFAULT_ANISOTROPY=1;var ct=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,c=e.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],g=c[9],x=c[2],m=c[6],p=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(l+1)/2,y=(d+1)/2,w=(p+1)/2,T=(h+f)/4,E=(u+x)/4,R=(g+m)/4;return v>y&&v>w?v<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(v),s=T/i,r=E/i):y>w?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=T/s,r=R/s):w<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),i=E/r,s=R/r),this.set(i,s,r,t),this}let _=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(_)<.001&&(_=1),this.x=(m-g)/_,this.y=(u-x)/_,this.z=(f-h)/_,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this.z=$e(this.z,e.z,t.z),this.w=$e(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this.z=$e(this.z,e,t),this.w=$e(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar($e(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Tc=class extends ii{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:qt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new ct(0,0,e,t),this.scissorTest=!1,this.viewport=new ct(0,0,e,t);let s={width:e,height:t,depth:i.depth},r=new Ot(s);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:qt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Cr(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},si=class extends Tc{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Po=class extends Ot{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Xt,this.minFilter=Xt,this.wrapR=ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ac=class extends Ot{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Xt,this.minFilter=Xt,this.wrapR=ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var An=class{constructor(e=new k(1/0,1/0,1/0),t=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Hn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Hn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Hn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Hn):Hn.fromBufferAttribute(r,o),Hn.applyMatrix4(e.matrixWorld),this.expandByPoint(Hn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ja.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ja.copy(i.boundingBox)),Ja.applyMatrix4(e.matrixWorld),this.union(Ja)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Hn),Hn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(yo),$a.subVectors(this.max,yo),ur.subVectors(e.a,yo),fr.subVectors(e.b,yo),dr.subVectors(e.c,yo),qi.subVectors(fr,ur),Yi.subVectors(dr,fr),bs.subVectors(ur,dr);let t=[0,-qi.z,qi.y,0,-Yi.z,Yi.y,0,-bs.z,bs.y,qi.z,0,-qi.x,Yi.z,0,-Yi.x,bs.z,0,-bs.x,-qi.y,qi.x,0,-Yi.y,Yi.x,0,-bs.y,bs.x,0];return!Zh(t,ur,fr,dr,$a)||(t=[1,0,0,0,1,0,0,0,1],!Zh(t,ur,fr,dr,$a))?!1:(ja.crossVectors(qi,Yi),t=[ja.x,ja.y,ja.z],Zh(t,ur,fr,dr,$a))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Hn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Hn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(vi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),vi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),vi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),vi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),vi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),vi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),vi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),vi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(vi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},vi=[new k,new k,new k,new k,new k,new k,new k,new k],Hn=new k,Ja=new An,ur=new k,fr=new k,dr=new k,qi=new k,Yi=new k,bs=new k,yo=new k,$a=new k,ja=new k,Ss=new k;function Zh(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Ss.fromArray(n,r);let a=s.x*Math.abs(Ss.x)+s.y*Math.abs(Ss.y)+s.z*Math.abs(Ss.z),c=e.dot(Ss),l=t.dot(Ss),h=i.dot(Ss);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var Ix=new An,_o=new k,Kh=new k,pn=class{constructor(e=new k,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Ix.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;_o.subVectors(e,this.center);let t=_o.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(_o,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Kh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(_o.copy(e.center).add(Kh)),this.expandByPoint(_o.copy(e.center).sub(Kh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Mi=new k,Jh=new k,Qa=new k,Zi=new k,$h=new k,ec=new k,jh=new k,Us=class{constructor(e=new k,t=new k(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Mi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Mi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Mi.copy(this.origin).addScaledVector(this.direction,t),Mi.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Jh.copy(e).add(t).multiplyScalar(.5),Qa.copy(t).sub(e).normalize(),Zi.copy(this.origin).sub(Jh);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Qa),a=Zi.dot(this.direction),c=-Zi.dot(Qa),l=Zi.lengthSq(),h=Math.abs(1-o*o),u,f,d,g;if(h>0)if(u=o*c-a,f=o*a-c,g=r*h,u>=0)if(f>=-g)if(f<=g){let x=1/h;u*=x,f*=x,d=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=g?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Jh).addScaledVector(Qa,f),d}intersectSphere(e,t){Mi.subVectors(e.center,this.origin);let i=Mi.dot(this.direction),s=Mi.dot(Mi)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(i=(e.min.x-f.x)*l,s=(e.max.x-f.x)*l):(i=(e.max.x-f.x)*l,s=(e.min.x-f.x)*l),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-f.z)*u,c=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,c=(e.min.z-f.z)*u),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Mi)!==null}intersectTriangle(e,t,i,s,r){$h.subVectors(t,e),ec.subVectors(i,e),jh.crossVectors($h,ec);let o=this.direction.dot(jh),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Zi.subVectors(this.origin,e);let c=a*this.direction.dot(ec.crossVectors(Zi,ec));if(c<0)return null;let l=a*this.direction.dot($h.cross(Zi));if(l<0||c+l>o)return null;let h=-a*Zi.dot(jh);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ke=class n{constructor(e,t,i,s,r,o,a,c,l,h,u,f,d,g,x,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,c,l,h,u,f,d,g,x,m)}set(e,t,i,s,r,o,a,c,l,h,u,f,d,g,x,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/pr.setFromMatrixColumn(e,0).length(),r=1/pr.setFromMatrixColumn(e,1).length(),o=1/pr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=o*h,d=o*u,g=a*h,x=a*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=d+g*l,t[5]=f-x*l,t[9]=-a*c,t[2]=x-f*l,t[6]=g+d*l,t[10]=o*c}else if(e.order==="YXZ"){let f=c*h,d=c*u,g=l*h,x=l*u;t[0]=f+x*a,t[4]=g*a-d,t[8]=o*l,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=d*a-g,t[6]=x+f*a,t[10]=o*c}else if(e.order==="ZXY"){let f=c*h,d=c*u,g=l*h,x=l*u;t[0]=f-x*a,t[4]=-o*u,t[8]=g+d*a,t[1]=d+g*a,t[5]=o*h,t[9]=x-f*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let f=o*h,d=o*u,g=a*h,x=a*u;t[0]=c*h,t[4]=g*l-d,t[8]=f*l+x,t[1]=c*u,t[5]=x*l+f,t[9]=d*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let f=o*c,d=o*l,g=a*c,x=a*l;t[0]=c*h,t[4]=x-f*u,t[8]=g*u+d,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=d*u+g,t[10]=f-x*u}else if(e.order==="XZY"){let f=o*c,d=o*l,g=a*c,x=a*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=f*u+x,t[5]=o*h,t[9]=d*u-g,t[2]=g*u-d,t[6]=a*h,t[10]=x*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Px,e,Lx)}lookAt(e,t,i){let s=this.elements;return wn.subVectors(e,t),wn.lengthSq()===0&&(wn.z=1),wn.normalize(),Ki.crossVectors(i,wn),Ki.lengthSq()===0&&(Math.abs(i.z)===1?wn.x+=1e-4:wn.z+=1e-4,wn.normalize(),Ki.crossVectors(i,wn)),Ki.normalize(),tc.crossVectors(wn,Ki),s[0]=Ki.x,s[4]=tc.x,s[8]=wn.x,s[1]=Ki.y,s[5]=tc.y,s[9]=wn.y,s[2]=Ki.z,s[6]=tc.z,s[10]=wn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],h=i[1],u=i[5],f=i[9],d=i[13],g=i[2],x=i[6],m=i[10],p=i[14],_=i[3],v=i[7],y=i[11],w=i[15],T=s[0],E=s[4],R=s[8],M=s[12],b=s[1],P=s[5],U=s[9],L=s[13],B=s[2],F=s[6],I=s[10],z=s[14],O=s[3],q=s[7],re=s[11],ye=s[15];return r[0]=o*T+a*b+c*B+l*O,r[4]=o*E+a*P+c*F+l*q,r[8]=o*R+a*U+c*I+l*re,r[12]=o*M+a*L+c*z+l*ye,r[1]=h*T+u*b+f*B+d*O,r[5]=h*E+u*P+f*F+d*q,r[9]=h*R+u*U+f*I+d*re,r[13]=h*M+u*L+f*z+d*ye,r[2]=g*T+x*b+m*B+p*O,r[6]=g*E+x*P+m*F+p*q,r[10]=g*R+x*U+m*I+p*re,r[14]=g*M+x*L+m*z+p*ye,r[3]=_*T+v*b+y*B+w*O,r[7]=_*E+v*P+y*F+w*q,r[11]=_*R+v*U+y*I+w*re,r[15]=_*M+v*L+y*z+w*ye,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],u=e[6],f=e[10],d=e[14],g=e[3],x=e[7],m=e[11],p=e[15];return g*(+r*c*u-s*l*u-r*a*f+i*l*f+s*a*d-i*c*d)+x*(+t*c*d-t*l*f+r*o*f-s*o*d+s*l*h-r*c*h)+m*(+t*l*u-t*a*d-r*o*u+i*o*d+r*a*h-i*l*h)+p*(-s*a*h-t*c*u+t*a*f+s*o*u-i*o*f+i*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=e[9],f=e[10],d=e[11],g=e[12],x=e[13],m=e[14],p=e[15],_=u*m*l-x*f*l+x*c*d-a*m*d-u*c*p+a*f*p,v=g*f*l-h*m*l-g*c*d+o*m*d+h*c*p-o*f*p,y=h*x*l-g*u*l+g*a*d-o*x*d-h*a*p+o*u*p,w=g*u*c-h*x*c-g*a*f+o*x*f+h*a*m-o*u*m,T=t*_+i*v+s*y+r*w;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/T;return e[0]=_*E,e[1]=(x*f*r-u*m*r-x*s*d+i*m*d+u*s*p-i*f*p)*E,e[2]=(a*m*r-x*c*r+x*s*l-i*m*l-a*s*p+i*c*p)*E,e[3]=(u*c*r-a*f*r-u*s*l+i*f*l+a*s*d-i*c*d)*E,e[4]=v*E,e[5]=(h*m*r-g*f*r+g*s*d-t*m*d-h*s*p+t*f*p)*E,e[6]=(g*c*r-o*m*r-g*s*l+t*m*l+o*s*p-t*c*p)*E,e[7]=(o*f*r-h*c*r+h*s*l-t*f*l-o*s*d+t*c*d)*E,e[8]=y*E,e[9]=(g*u*r-h*x*r-g*i*d+t*x*d+h*i*p-t*u*p)*E,e[10]=(o*x*r-g*a*r+g*i*l-t*x*l-o*i*p+t*a*p)*E,e[11]=(h*a*r-o*u*r-h*i*l+t*u*l+o*i*d-t*a*d)*E,e[12]=w*E,e[13]=(h*x*s-g*u*s+g*i*f-t*x*f-h*i*m+t*u*m)*E,e[14]=(g*a*s-o*x*s-g*i*c+t*x*c+o*i*m-t*a*m)*E,e[15]=(o*u*s-h*a*s+h*i*c-t*u*c-o*i*f+t*a*f)*E,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,c=e.z,l=r*o,h=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+i,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,h=o+o,u=a+a,f=r*l,d=r*h,g=r*u,x=o*h,m=o*u,p=a*u,_=c*l,v=c*h,y=c*u,w=i.x,T=i.y,E=i.z;return s[0]=(1-(x+p))*w,s[1]=(d+y)*w,s[2]=(g-v)*w,s[3]=0,s[4]=(d-y)*T,s[5]=(1-(f+p))*T,s[6]=(m+_)*T,s[7]=0,s[8]=(g+v)*E,s[9]=(m-_)*E,s[10]=(1-(f+x))*E,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=pr.set(s[0],s[1],s[2]).length(),o=pr.set(s[4],s[5],s[6]).length(),a=pr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Vn.copy(this);let l=1/r,h=1/o,u=1/a;return Vn.elements[0]*=l,Vn.elements[1]*=l,Vn.elements[2]*=l,Vn.elements[4]*=h,Vn.elements[5]*=h,Vn.elements[6]*=h,Vn.elements[8]*=u,Vn.elements[9]*=u,Vn.elements[10]*=u,t.setFromRotationMatrix(Vn),i.x=r,i.y=o,i.z=a,this}makePerspective(e,t,i,s,r,o,a=Xn,c=!1){let l=this.elements,h=2*r/(t-e),u=2*r/(i-s),f=(t+e)/(t-e),d=(i+s)/(i-s),g,x;if(c)g=r/(o-r),x=o*r/(o-r);else if(a===Xn)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Io)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=Xn,c=!1){let l=this.elements,h=2/(t-e),u=2/(i-s),f=-(t+e)/(t-e),d=-(i+s)/(i-s),g,x;if(c)g=1/(o-r),x=o/(o-r);else if(a===Xn)g=-2/(o-r),x=-(o+r)/(o-r);else if(a===Io)g=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},pr=new k,Vn=new Ke,Px=new k(0,0,0),Lx=new k(1,1,1),Ki=new k,tc=new k,wn=new k,Sp=new Ke,wp=new Vt,Dn=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin($e(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-$e(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin($e(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-$e(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin($e(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-$e(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Sp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Sp,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return wp.setFromEuler(this),this.setFromQuaternion(wp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Dn.DEFAULT_ORDER="XYZ";var Lo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Dx=0,Tp=new k,mr=new Vt,bi=new Ke,nc=new k,vo=new k,Ux=new k,Nx=new Vt,Ap=new k(1,0,0),Ep=new k(0,1,0),Rp=new k(0,0,1),Cp={type:"added"},Fx={type:"removed"},gr={type:"childadded",child:null},Qh={type:"childremoved",child:null},gt=class n extends ii{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Dx++}),this.uuid=qn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new k,t=new Dn,i=new Vt,s=new k(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ke},normalMatrix:{value:new Ye}}),this.matrix=new Ke,this.matrixWorld=new Ke,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Lo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return mr.setFromAxisAngle(e,t),this.quaternion.multiply(mr),this}rotateOnWorldAxis(e,t){return mr.setFromAxisAngle(e,t),this.quaternion.premultiply(mr),this}rotateX(e){return this.rotateOnAxis(Ap,e)}rotateY(e){return this.rotateOnAxis(Ep,e)}rotateZ(e){return this.rotateOnAxis(Rp,e)}translateOnAxis(e,t){return Tp.copy(e).applyQuaternion(this.quaternion),this.position.add(Tp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ap,e)}translateY(e){return this.translateOnAxis(Ep,e)}translateZ(e){return this.translateOnAxis(Rp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(bi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?nc.copy(e):nc.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),vo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?bi.lookAt(vo,nc,this.up):bi.lookAt(nc,vo,this.up),this.quaternion.setFromRotationMatrix(bi),s&&(bi.extractRotation(s.matrixWorld),mr.setFromRotationMatrix(bi),this.quaternion.premultiply(mr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Cp),gr.child=e,this.dispatchEvent(gr),gr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Fx),Qh.child=e,this.dispatchEvent(Qh),Qh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),bi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),bi.multiply(e.parent.matrixWorld)),e.applyMatrix4(bi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Cp),gr.child=e,this.dispatchEvent(gr),gr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vo,e,Ux),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vo,Nx,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),d=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};gt.DEFAULT_UP=new k(0,1,0);gt.DEFAULT_MATRIX_AUTO_UPDATE=!0;gt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Gn=new k,Si=new k,eu=new k,wi=new k,xr=new k,yr=new k,Ip=new k,tu=new k,nu=new k,iu=new k,su=new ct,ru=new ct,ou=new ct,ji=class n{constructor(e=new k,t=new k,i=new k){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Gn.subVectors(e,t),s.cross(Gn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Gn.subVectors(s,t),Si.subVectors(i,t),eu.subVectors(e,t);let o=Gn.dot(Gn),a=Gn.dot(Si),c=Gn.dot(eu),l=Si.dot(Si),h=Si.dot(eu),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(l*c-a*h)*f,g=(o*h-a*c)*f;return r.set(1-d-g,g,d)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,wi)===null?!1:wi.x>=0&&wi.y>=0&&wi.x+wi.y<=1}static getInterpolation(e,t,i,s,r,o,a,c){return this.getBarycoord(e,t,i,s,wi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,wi.x),c.addScaledVector(o,wi.y),c.addScaledVector(a,wi.z),c)}static getInterpolatedAttribute(e,t,i,s,r,o){return su.setScalar(0),ru.setScalar(0),ou.setScalar(0),su.fromBufferAttribute(e,t),ru.fromBufferAttribute(e,i),ou.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(su,r.x),o.addScaledVector(ru,r.y),o.addScaledVector(ou,r.z),o}static isFrontFacing(e,t,i,s){return Gn.subVectors(i,t),Si.subVectors(e,t),Gn.cross(Si).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Gn.subVectors(this.c,this.b),Si.subVectors(this.a,this.b),Gn.cross(Si).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;xr.subVectors(s,i),yr.subVectors(r,i),tu.subVectors(e,i);let c=xr.dot(tu),l=yr.dot(tu);if(c<=0&&l<=0)return t.copy(i);nu.subVectors(e,s);let h=xr.dot(nu),u=yr.dot(nu);if(h>=0&&u<=h)return t.copy(s);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(i).addScaledVector(xr,o);iu.subVectors(e,r);let d=xr.dot(iu),g=yr.dot(iu);if(g>=0&&d<=g)return t.copy(r);let x=d*l-c*g;if(x<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(i).addScaledVector(yr,a);let m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return Ip.subVectors(r,s),a=(u-h)/(u-h+(d-g)),t.copy(s).addScaledVector(Ip,a);let p=1/(m+x+f);return o=x*p,a=f*p,t.copy(i).addScaledVector(xr,o).addScaledVector(yr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ym={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ji={h:0,s:0,l:0},ic={h:0,s:0,l:0};function au(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Oe=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=At){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,et.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=et.workingColorSpace){return this.r=e,this.g=t,this.b=i,et.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=et.workingColorSpace){if(e=Vu(e,1),t=$e(t,0,1),i=$e(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=au(o,r,e+1/3),this.g=au(o,r,e),this.b=au(o,r,e-1/3)}return et.colorSpaceToWorking(this,s),this}setStyle(e,t=At){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=At){let i=Ym[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ai(e.r),this.g=Ai(e.g),this.b=Ai(e.b),this}copyLinearToSRGB(e){return this.r=wr(e.r),this.g=wr(e.g),this.b=wr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=At){return et.workingToColorSpace(en.copy(this),e),Math.round($e(en.r*255,0,255))*65536+Math.round($e(en.g*255,0,255))*256+Math.round($e(en.b*255,0,255))}getHexString(e=At){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=et.workingColorSpace){et.workingToColorSpace(en.copy(this),t);let i=en.r,s=en.g,r=en.b,o=Math.max(i,s,r),a=Math.min(i,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case i:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-i)/u+2;break;case r:c=(i-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=et.workingColorSpace){return et.workingToColorSpace(en.copy(this),t),e.r=en.r,e.g=en.g,e.b=en.b,e}getStyle(e=At){et.workingToColorSpace(en.copy(this),e);let t=en.r,i=en.g,s=en.b;return e!==At?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Ji),this.setHSL(Ji.h+e,Ji.s+t,Ji.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Ji),e.getHSL(ic);let i=Eo(Ji.h,ic.h,t),s=Eo(Ji.s,ic.s,t),r=Eo(Ji.l,ic.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},en=new Oe;Oe.NAMES=Ym;var Ox=0,an=class extends ii{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ox++}),this.uuid=qn(),this.name="",this.type="Material",this.blending=Cs,this.side=Yn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Mc,this.blendDst=bc,this.blendEquation=Qi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Oe(0,0,0),this.blendAlpha=0,this.depthFunc=Is,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=yu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=As,this.stencilZFail=As,this.stencilZPass=As,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Cs&&(i.blending=this.blending),this.side!==Yn&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Mc&&(i.blendSrc=this.blendSrc),this.blendDst!==bc&&(i.blendDst=this.blendDst),this.blendEquation!==Qi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Is&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==yu&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==As&&(i.stencilFail=this.stencilFail),this.stencilZFail!==As&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==As&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Zt=class extends an{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Dn,this.combine=Kc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Dt=new k,sc=new qe,Bx=0,Rt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Bx++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Sc,this.updateRanges=[],this.gpuType=Nn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)sc.fromBufferAttribute(this,t),sc.applyMatrix3(e),this.setXY(t,sc.x,sc.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Dt.fromBufferAttribute(this,t),Dt.applyMatrix3(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Dt.fromBufferAttribute(this,t),Dt.applyMatrix4(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Dt.fromBufferAttribute(this,t),Dt.applyNormalMatrix(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Dt.fromBufferAttribute(this,t),Dt.transformDirection(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Wn(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=ft(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Wn(t,this.array)),t}setX(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Wn(t,this.array)),t}setY(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Wn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Wn(t,this.array)),t}setW(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=ft(t,this.array),i=ft(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=ft(t,this.array),i=ft(i,this.array),s=ft(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=ft(t,this.array),i=ft(i,this.array),s=ft(s,this.array),r=ft(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Sc&&(e.usage=this.usage),e}};var Do=class extends Rt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Uo=class extends Rt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Ct=class extends Rt{constructor(e,t,i){super(new Float32Array(e),t,i)}},kx=0,Ln=new Ke,cu=new gt,_r=new k,Tn=new An,Mo=new An,zt=new k,Gt=class n extends ii{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:kx++}),this.uuid=qn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Wu(e)?Uo:Do)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Ye().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Ln.makeRotationFromQuaternion(e),this.applyMatrix4(Ln),this}rotateX(e){return Ln.makeRotationX(e),this.applyMatrix4(Ln),this}rotateY(e){return Ln.makeRotationY(e),this.applyMatrix4(Ln),this}rotateZ(e){return Ln.makeRotationZ(e),this.applyMatrix4(Ln),this}translate(e,t,i){return Ln.makeTranslation(e,t,i),this.applyMatrix4(Ln),this}scale(e,t,i){return Ln.makeScale(e,t,i),this.applyMatrix4(Ln),this}lookAt(e){return cu.lookAt(e),cu.updateMatrix(),this.applyMatrix4(cu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(_r).negate(),this.translate(_r.x,_r.y,_r.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ct(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new An);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Tn.setFromBufferAttribute(r),this.morphTargetsRelative?(zt.addVectors(this.boundingBox.min,Tn.min),this.boundingBox.expandByPoint(zt),zt.addVectors(this.boundingBox.max,Tn.max),this.boundingBox.expandByPoint(zt)):(this.boundingBox.expandByPoint(Tn.min),this.boundingBox.expandByPoint(Tn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new pn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(e){let i=this.boundingSphere.center;if(Tn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Mo.setFromBufferAttribute(a),this.morphTargetsRelative?(zt.addVectors(Tn.min,Mo.min),Tn.expandByPoint(zt),zt.addVectors(Tn.max,Mo.max),Tn.expandByPoint(zt)):(Tn.expandByPoint(Mo.min),Tn.expandByPoint(Mo.max))}Tn.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)zt.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(zt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)zt.fromBufferAttribute(a,l),c&&(_r.fromBufferAttribute(e,l),zt.add(_r)),s=Math.max(s,i.distanceToSquared(zt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Rt(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let R=0;R<i.count;R++)a[R]=new k,c[R]=new k;let l=new k,h=new k,u=new k,f=new qe,d=new qe,g=new qe,x=new k,m=new k;function p(R,M,b){l.fromBufferAttribute(i,R),h.fromBufferAttribute(i,M),u.fromBufferAttribute(i,b),f.fromBufferAttribute(r,R),d.fromBufferAttribute(r,M),g.fromBufferAttribute(r,b),h.sub(l),u.sub(l),d.sub(f),g.sub(f);let P=1/(d.x*g.y-g.x*d.y);isFinite(P)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(P),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(P),a[R].add(x),a[M].add(x),a[b].add(x),c[R].add(m),c[M].add(m),c[b].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let R=0,M=_.length;R<M;++R){let b=_[R],P=b.start,U=b.count;for(let L=P,B=P+U;L<B;L+=3)p(e.getX(L+0),e.getX(L+1),e.getX(L+2))}let v=new k,y=new k,w=new k,T=new k;function E(R){w.fromBufferAttribute(s,R),T.copy(w);let M=a[R];v.copy(M),v.sub(w.multiplyScalar(w.dot(M))).normalize(),y.crossVectors(T,M);let P=y.dot(c[R])<0?-1:1;o.setXYZW(R,v.x,v.y,v.z,P)}for(let R=0,M=_.length;R<M;++R){let b=_[R],P=b.start,U=b.count;for(let L=P,B=P+U;L<B;L+=3)E(e.getX(L+0)),E(e.getX(L+1)),E(e.getX(L+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Rt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let s=new k,r=new k,o=new k,a=new k,c=new k,l=new k,h=new k,u=new k;if(e)for(let f=0,d=e.count;f<d;f+=3){let g=e.getX(f+0),x=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,g),c.fromBufferAttribute(i,x),l.fromBufferAttribute(i,m),a.add(h),c.add(h),l.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(x,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)zt.fromBufferAttribute(e,t),zt.normalize(),e.setXYZ(t,zt.x,zt.y,zt.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h),d=0,g=0;for(let x=0,m=c.length;x<m;x++){a.isInterleavedBufferAttribute?d=c[x]*a.data.stride+a.offset:d=c[x]*h;for(let p=0;p<h;p++)f[g++]=l[d++]}return new Rt(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,i);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let f=l[h],d=e(f,i);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let d=l[u];h.push(d.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Pp=new Ke,ws=new Us,rc=new pn,Lp=new k,oc=new k,ac=new k,cc=new k,lu=new k,lc=new k,Dp=new k,hc=new k,tt=class extends gt{constructor(e=new Gt,t=new Zt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){lc.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(lu.fromBufferAttribute(u,e),o?lc.addScaledVector(lu,h):lc.addScaledVector(lu.sub(t),h))}t.add(lc)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),rc.copy(i.boundingSphere),rc.applyMatrix4(r),ws.copy(e.ray).recast(e.near),!(rc.containsPoint(ws.origin)===!1&&(ws.intersectSphere(rc,Lp)===null||ws.origin.distanceToSquared(Lp)>(e.far-e.near)**2))&&(Pp.copy(r).invert(),ws.copy(e.ray).applyMatrix4(Pp),!(i.boundingBox!==null&&ws.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,ws)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],p=o[m.materialIndex],_=Math.max(m.start,d.start),v=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let y=_,w=v;y<w;y+=3){let T=a.getX(y),E=a.getX(y+1),R=a.getX(y+2);s=uc(this,p,e,i,l,h,u,T,E,R),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let _=a.getX(m),v=a.getX(m+1),y=a.getX(m+2);s=uc(this,o,e,i,l,h,u,_,v,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],p=o[m.materialIndex],_=Math.max(m.start,d.start),v=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let y=_,w=v;y<w;y+=3){let T=y,E=y+1,R=y+2;s=uc(this,p,e,i,l,h,u,T,E,R),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let _=m,v=m+1,y=m+2;s=uc(this,o,e,i,l,h,u,_,v,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function zx(n,e,t,i,s,r,o,a){let c;if(e.side===Kt?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,e.side===Yn,a),c===null)return null;hc.copy(a),hc.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(hc);return l<t.near||l>t.far?null:{distance:l,point:hc.clone(),object:n}}function uc(n,e,t,i,s,r,o,a,c,l){n.getVertexPosition(a,oc),n.getVertexPosition(c,ac),n.getVertexPosition(l,cc);let h=zx(n,e,t,i,oc,ac,cc,Dp);if(h){let u=new k;ji.getBarycoord(Dp,oc,ac,cc,u),s&&(h.uv=ji.getInterpolatedAttribute(s,a,c,l,u,new qe)),r&&(h.uv1=ji.getInterpolatedAttribute(r,a,c,l,u,new qe)),o&&(h.normal=ji.getInterpolatedAttribute(o,a,c,l,u,new k),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new k,materialIndex:0};ji.getNormal(oc,ac,cc,f.normal),h.face=f,h.barycoord=u}return h}var ts=class n extends Gt{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],f=0,d=0;g("z","y","x",-1,-1,i,t,e,o,r,0),g("z","y","x",1,-1,i,t,-e,o,r,1),g("x","z","y",1,1,e,i,t,s,o,2),g("x","z","y",1,-1,e,i,-t,s,o,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new Ct(l,3)),this.setAttribute("normal",new Ct(h,3)),this.setAttribute("uv",new Ct(u,2));function g(x,m,p,_,v,y,w,T,E,R,M){let b=y/E,P=w/R,U=y/2,L=w/2,B=T/2,F=E+1,I=R+1,z=0,O=0,q=new k;for(let re=0;re<I;re++){let ye=re*P-L;for(let be=0;be<F;be++){let Fe=be*b-U;q[x]=Fe*_,q[m]=ye*v,q[p]=B,l.push(q.x,q.y,q.z),q[x]=0,q[m]=0,q[p]=T>0?1:-1,h.push(q.x,q.y,q.z),u.push(be/E),u.push(1-re/R),z+=1}}for(let re=0;re<R;re++)for(let ye=0;ye<E;ye++){let be=f+ye+F*re,Fe=f+ye+F*(re+1),Ze=f+(ye+1)+F*(re+1),Ge=f+(ye+1)+F*re;c.push(be,Fe,Ge),c.push(Fe,Ze,Ge),O+=6}a.addGroup(d,O,M),d+=O,f+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Gs(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function nn(n){let e={};for(let t=0;t<n.length;t++){let i=Gs(n[t]);for(let s in i)e[s]=i[s]}return e}function Hx(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Xu(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:et.workingColorSpace}var Zm={clone:Gs,merge:nn},Vx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Gx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Zn=class extends an{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Vx,this.fragmentShader=Gx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Gs(e.uniforms),this.uniformsGroups=Hx(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},No=class extends gt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ke,this.projectionMatrix=new Ke,this.projectionMatrixInverse=new Ke,this.coordinateSystem=Xn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},$i=new k,Up=new qe,Np=new qe,Ht=class extends No{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ds*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ao*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ds*2*Math.atan(Math.tan(Ao*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){$i.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set($i.x,$i.y).multiplyScalar(-e/$i.z),$i.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set($i.x,$i.y).multiplyScalar(-e/$i.z)}getViewSize(e,t){return this.getViewBounds(e,Up,Np),t.subVectors(Np,Up)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ao*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},vr=-90,Mr=1,Ec=class extends gt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ht(vr,Mr,e,t);s.layers=this.layers,this.add(s);let r=new Ht(vr,Mr,e,t);r.layers=this.layers,this.add(r);let o=new Ht(vr,Mr,e,t);o.layers=this.layers,this.add(o);let a=new Ht(vr,Mr,e,t);a.layers=this.layers,this.add(a);let c=new Ht(vr,Mr,e,t);c.layers=this.layers,this.add(c);let l=new Ht(vr,Mr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===Xn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Io)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,o),e.setRenderTarget(i,2,s),e.render(t,a),e.setRenderTarget(i,3,s),e.render(t,c),e.setRenderTarget(i,4,s),e.render(t,l),i.texture.generateMipmaps=x,e.setRenderTarget(i,5,s),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Fo=class extends Ot{constructor(e=[],t=zs,i,s,r,o,a,c,l,h){super(e,t,i,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Rc=class extends si{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Fo(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ts(5,5,5),r=new Zn({name:"CubemapFromEquirect",uniforms:Gs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Kt,blending:Ui});r.uniforms.tEquirect.value=t;let o=new tt(s,r),a=t.minFilter;return t.minFilter===Kn&&(t.minFilter=qt),new Ec(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},Pt=class extends gt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Wx={type:"move"},Ir=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Pt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Pt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Pt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,i),p=this._getHandJoint(l,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;l.inputState.pinching&&f>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Wx)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Pt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}};var Ns=class extends gt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Dn,this.environmentIntensity=1,this.environmentRotation=new Dn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Pr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Sc,this.updateRanges=[],this.version=0,this.uuid=qn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=qn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=qn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},on=new k,Lr=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)on.fromBufferAttribute(this,t),on.applyMatrix4(e),this.setXYZ(t,on.x,on.y,on.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)on.fromBufferAttribute(this,t),on.applyNormalMatrix(e),this.setXYZ(t,on.x,on.y,on.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)on.fromBufferAttribute(this,t),on.transformDirection(e),this.setXYZ(t,on.x,on.y,on.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=Wn(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=ft(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=ft(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=ft(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=ft(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=ft(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Wn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Wn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Wn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Wn(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=ft(t,this.array),i=ft(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=ft(t,this.array),i=ft(i,this.array),s=ft(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=ft(t,this.array),i=ft(i,this.array),s=ft(s,this.array),r=ft(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Rt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var Fp=new k,Op=new ct,Bp=new ct,Xx=new k,kp=new Ke,fc=new k,hu=new pn,zp=new Ke,uu=new Us,Oo=class extends tt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=xu,this.bindMatrix=new Ke,this.bindMatrixInverse=new Ke,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new An),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,fc),this.boundingBox.expandByPoint(fc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new pn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,fc),this.boundingSphere.expandByPoint(fc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),hu.copy(this.boundingSphere),hu.applyMatrix4(s),e.ray.intersectsSphere(hu)!==!1&&(zp.copy(s).invert(),uu.copy(e.ray).applyMatrix4(zp),!(this.boundingBox!==null&&uu.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,uu)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new ct,t=this.geometry.attributes.skinWeight;for(let i=0,s=t.count;i<s;i++){e.fromBufferAttribute(t,i);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===xu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Im?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,s=this.geometry;Op.fromBufferAttribute(s.attributes.skinIndex,e),Bp.fromBufferAttribute(s.attributes.skinWeight,e),Fp.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=Bp.getComponent(r);if(o!==0){let a=Op.getComponent(r);kp.multiplyMatrices(i.bones[a].matrixWorld,i.boneInverses[a]),t.addScaledVector(Xx.copy(Fp).applyMatrix4(kp),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},Dr=class extends gt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Fs=class extends Ot{constructor(e=null,t=1,i=1,s,r,o,a,c,l=Xt,h=Xt,u,f){super(null,o,a,c,l,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Hp=new Ke,qx=new Ke,Bo=class n{constructor(e=[],t=[]){this.uuid=qn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new Ke)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new Ke;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:qx;Hp.multiplyMatrices(a,t[r]),Hp.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new Fs(t,e,e,En,Nn);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,s=e.bones.length;i<s;i++){let r=e.bones[i],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Dr),this.bones.push(o),this.boneInverses.push(new Ke().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=i[s];e.boneInverses.push(a.toArray())}return e}},ns=class extends Rt{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},br=new Ke,Vp=new Ke,dc=[],Gp=new An,Yx=new Ke,bo=new tt,So=new pn,Ei=class extends tt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ns(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Yx)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new An),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,br),Gp.copy(e.boundingBox).applyMatrix4(br),this.boundingBox.union(Gp)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new pn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,br),So.copy(e.boundingSphere).applyMatrix4(br),this.boundingSphere.union(So)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(bo.geometry=this.geometry,bo.material=this.material,bo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),So.copy(this.boundingSphere),So.applyMatrix4(i),e.ray.intersectsSphere(So)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,br),Vp.multiplyMatrices(i,br),bo.matrixWorld=Vp,bo.raycast(e,dc);for(let o=0,a=dc.length;o<a;o++){let c=dc[o];c.instanceId=r,c.object=this,t.push(c)}dc.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new ns(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Fs(new Float32Array(s*this.count),s,this.count,nl,Nn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<i.length;l++)o+=i[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;r[c]=a,r.set(i,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},fu=new k,Zx=new k,Kx=new Ye,ei=class{constructor(e=new k(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=fu.subVectors(i,t).cross(Zx.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(fu),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Kx.getNormalMatrix(e),s=this.coplanarPoint(fu).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ts=new pn,Jx=new qe(.5,.5),pc=new k,Ur=class{constructor(e=new ei,t=new ei,i=new ei,s=new ei,r=new ei,o=new ei){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Xn,i=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],f=r[6],d=r[7],g=r[8],x=r[9],m=r[10],p=r[11],_=r[12],v=r[13],y=r[14],w=r[15];if(s[0].setComponents(l-o,d-h,p-g,w-_).normalize(),s[1].setComponents(l+o,d+h,p+g,w+_).normalize(),s[2].setComponents(l+a,d+u,p+x,w+v).normalize(),s[3].setComponents(l-a,d-u,p-x,w-v).normalize(),i)s[4].setComponents(c,f,m,y).normalize(),s[5].setComponents(l-c,d-f,p-m,w-y).normalize();else if(s[4].setComponents(l-c,d-f,p-m,w-y).normalize(),t===Xn)s[5].setComponents(l+c,d+f,p+m,w+y).normalize();else if(t===Io)s[5].setComponents(c,f,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ts.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ts.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ts)}intersectsSprite(e){Ts.center.set(0,0,0);let t=Jx.distanceTo(e.center);return Ts.radius=.7071067811865476+t,Ts.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ts)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(pc.x=s.normal.x>0?e.max.x:e.min.x,pc.y=s.normal.y>0?e.max.y:e.min.y,pc.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(pc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Nr=class extends an{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Oe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Cc=new k,Ic=new k,Wp=new Ke,wo=new Us,mc=new pn,du=new k,Xp=new k,Os=class extends gt{constructor(e=new Gt,t=new Nr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)Cc.fromBufferAttribute(t,s-1),Ic.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=Cc.distanceTo(Ic);e.setAttribute("lineDistance",new Ct(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),mc.copy(i.boundingSphere),mc.applyMatrix4(s),mc.radius+=r,e.ray.intersectsSphere(mc)===!1)return;Wp.copy(s).invert(),wo.copy(e.ray).applyMatrix4(Wp);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=i.index,f=i.attributes.position;if(h!==null){let d=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let x=d,m=g-1;x<m;x+=l){let p=h.getX(x),_=h.getX(x+1),v=gc(this,e,wo,c,p,_,x);v&&t.push(v)}if(this.isLineLoop){let x=h.getX(g-1),m=h.getX(d),p=gc(this,e,wo,c,x,m,g-1);p&&t.push(p)}}else{let d=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let x=d,m=g-1;x<m;x+=l){let p=gc(this,e,wo,c,x,x+1,x);p&&t.push(p)}if(this.isLineLoop){let x=gc(this,e,wo,c,g-1,d,g-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function gc(n,e,t,i,s,r,o){let a=n.geometry.attributes.position;if(Cc.fromBufferAttribute(a,s),Ic.fromBufferAttribute(a,r),t.distanceSqToSegment(Cc,Ic,du,Xp)>i)return;du.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(du);if(!(l<e.near||l>e.far))return{distance:l,point:Xp.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var qp=new k,Yp=new k,ko=class extends Os{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)qp.fromBufferAttribute(t,s),Yp.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+qp.distanceTo(Yp);e.setAttribute("lineDistance",new Ct(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},zo=class extends Os{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Fr=class extends an{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Oe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Zp=new Ke,_u=new Us,xc=new pn,yc=new k,Ho=class extends gt{constructor(e=new Gt,t=new Fr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),xc.copy(i.boundingSphere),xc.applyMatrix4(s),xc.radius+=r,e.ray.intersectsSphere(xc)===!1)return;Zp.copy(s).invert(),_u.copy(e.ray).applyMatrix4(Zp);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=i.index,u=i.attributes.position;if(l!==null){let f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let g=f,x=d;g<x;g++){let m=l.getX(g);yc.fromBufferAttribute(u,m),Kp(yc,m,c,s,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let g=f,x=d;g<x;g++)yc.fromBufferAttribute(u,g),Kp(yc,g,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Kp(n,e,t,i,s,r,o){let a=_u.distanceSqToPoint(n);if(a<t){let c=new k;_u.closestPointToPoint(n,c),c.applyMatrix4(i);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Vo=class extends Ot{constructor(e,t,i,s,r,o,a,c,l){super(e,t,i,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Go=class extends Ot{constructor(e,t,i=ss,s,r,o,a=Xt,c=Xt,l,h=Ar,u=1){if(h!==Ar&&h!==Gr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,s,r,o,a,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Cr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Wo=class extends Ot{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Or=class n extends Gt{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],g=0,x=[],m=i/2,p=0;_(),o===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new Ct(u,3)),this.setAttribute("normal",new Ct(f,3)),this.setAttribute("uv",new Ct(d,2));function _(){let y=new k,w=new k,T=0,E=(t-e)/i;for(let R=0;R<=r;R++){let M=[],b=R/r,P=b*(t-e)+e;for(let U=0;U<=s;U++){let L=U/s,B=L*c+a,F=Math.sin(B),I=Math.cos(B);w.x=P*F,w.y=-b*i+m,w.z=P*I,u.push(w.x,w.y,w.z),y.set(F,E,I).normalize(),f.push(y.x,y.y,y.z),d.push(L,1-b),M.push(g++)}x.push(M)}for(let R=0;R<s;R++)for(let M=0;M<r;M++){let b=x[M][R],P=x[M+1][R],U=x[M+1][R+1],L=x[M][R+1];(e>0||M!==0)&&(h.push(b,P,L),T+=3),(t>0||M!==r-1)&&(h.push(P,U,L),T+=3)}l.addGroup(p,T,0),p+=T}function v(y){let w=g,T=new qe,E=new k,R=0,M=y===!0?e:t,b=y===!0?1:-1;for(let U=1;U<=s;U++)u.push(0,m*b,0),f.push(0,b,0),d.push(.5,.5),g++;let P=g;for(let U=0;U<=s;U++){let B=U/s*c+a,F=Math.cos(B),I=Math.sin(B);E.x=M*I,E.y=m*b,E.z=M*F,u.push(E.x,E.y,E.z),f.push(0,b,0),T.x=F*.5+.5,T.y=I*.5*b+.5,d.push(T.x,T.y),g++}for(let U=0;U<s;U++){let L=w+U,B=P+U;y===!0?h.push(B,B+1,L):h.push(B+1,B,L),R+=3}l.addGroup(p,R,y===!0?1:2),p+=R}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Pc=class n extends Gt{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],o=[];a(s),l(i),h(),this.setAttribute("position",new Ct(r,3)),this.setAttribute("normal",new Ct(r.slice(),3)),this.setAttribute("uv",new Ct(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let v=new k,y=new k,w=new k;for(let T=0;T<t.length;T+=3)d(t[T+0],v),d(t[T+1],y),d(t[T+2],w),c(v,y,w,_)}function c(_,v,y,w){let T=w+1,E=[];for(let R=0;R<=T;R++){E[R]=[];let M=_.clone().lerp(y,R/T),b=v.clone().lerp(y,R/T),P=T-R;for(let U=0;U<=P;U++)U===0&&R===T?E[R][U]=M:E[R][U]=M.clone().lerp(b,U/P)}for(let R=0;R<T;R++)for(let M=0;M<2*(T-R)-1;M++){let b=Math.floor(M/2);M%2===0?(f(E[R][b+1]),f(E[R+1][b]),f(E[R][b])):(f(E[R][b+1]),f(E[R+1][b+1]),f(E[R+1][b]))}}function l(_){let v=new k;for(let y=0;y<r.length;y+=3)v.x=r[y+0],v.y=r[y+1],v.z=r[y+2],v.normalize().multiplyScalar(_),r[y+0]=v.x,r[y+1]=v.y,r[y+2]=v.z}function h(){let _=new k;for(let v=0;v<r.length;v+=3){_.x=r[v+0],_.y=r[v+1],_.z=r[v+2];let y=m(_)/2/Math.PI+.5,w=p(_)/Math.PI+.5;o.push(y,1-w)}g(),u()}function u(){for(let _=0;_<o.length;_+=6){let v=o[_+0],y=o[_+2],w=o[_+4],T=Math.max(v,y,w),E=Math.min(v,y,w);T>.9&&E<.1&&(v<.2&&(o[_+0]+=1),y<.2&&(o[_+2]+=1),w<.2&&(o[_+4]+=1))}}function f(_){r.push(_.x,_.y,_.z)}function d(_,v){let y=_*3;v.x=e[y+0],v.y=e[y+1],v.z=e[y+2]}function g(){let _=new k,v=new k,y=new k,w=new k,T=new qe,E=new qe,R=new qe;for(let M=0,b=0;M<r.length;M+=9,b+=6){_.set(r[M+0],r[M+1],r[M+2]),v.set(r[M+3],r[M+4],r[M+5]),y.set(r[M+6],r[M+7],r[M+8]),T.set(o[b+0],o[b+1]),E.set(o[b+2],o[b+3]),R.set(o[b+4],o[b+5]),w.copy(_).add(v).add(y).divideScalar(3);let P=m(w);x(T,b+0,_,P),x(E,b+2,v,P),x(R,b+4,y,P)}}function x(_,v,y,w){w<0&&_.x===1&&(o[v]=_.x-1),y.x===0&&y.z===0&&(o[v]=w/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function p(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}};var Xo=class n extends Pc{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var Ri=class n extends Gt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),c=Math.floor(s),l=a+1,h=c+1,u=e/a,f=t/c,d=[],g=[],x=[],m=[];for(let p=0;p<h;p++){let _=p*f-o;for(let v=0;v<l;v++){let y=v*u-r;g.push(y,-_,0),x.push(0,0,1),m.push(v/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let _=0;_<a;_++){let v=_+l*p,y=_+l*(p+1),w=_+1+l*(p+1),T=_+1+l*p;d.push(v,y,T),d.push(y,w,T)}this.setIndex(d),this.setAttribute("position",new Ct(g,3)),this.setAttribute("normal",new Ct(x,3)),this.setAttribute("uv",new Ct(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var qo=class n extends Gt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new k,f=new k,d=[],g=[],x=[],m=[];for(let p=0;p<=i;p++){let _=[],v=p/i,y=0;p===0&&o===0?y=.5/t:p===i&&c===Math.PI&&(y=-.5/t);for(let w=0;w<=t;w++){let T=w/t;u.x=-e*Math.cos(s+T*r)*Math.sin(o+v*a),u.y=e*Math.cos(o+v*a),u.z=e*Math.sin(s+T*r)*Math.sin(o+v*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),m.push(T+y,1-v),_.push(l++)}h.push(_)}for(let p=0;p<i;p++)for(let _=0;_<t;_++){let v=h[p][_+1],y=h[p][_],w=h[p+1][_],T=h[p+1][_+1];(p!==0||o>0)&&d.push(v,y,T),(p!==i-1||c<Math.PI)&&d.push(y,w,T)}this.setIndex(d),this.setAttribute("position",new Ct(g,3)),this.setAttribute("normal",new Ct(x,3)),this.setAttribute("uv",new Ct(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var cn=class extends an{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Oe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Oe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Nl,this.normalScale=new qe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Dn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},tn=class extends cn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new qe(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return $e(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Oe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Oe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Oe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Yo=class extends an{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Oe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Nl,this.normalScale=new qe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Dn,this.combine=Kc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Lc=class extends an{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Nm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Dc=class extends an{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function _c(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function $x(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function jx(n){function e(s,r){return n[s]-n[r]}let t=n.length,i=new Array(t);for(let s=0;s!==t;++s)i[s]=s;return i.sort(e),i}function Jp(n,e,t){let i=n.length,s=new n.constructor(i);for(let r=0,o=0;o!==i;++r){let a=t[r]*e;for(let c=0;c!==e;++c)s[o++]=n[a+c]}return s}function Km(n,e,t,i){let s=1,r=n[0];for(;r!==void 0&&r[i]===void 0;)r=n[s++];if(r===void 0)return;let o=r[i];if(o!==void 0)if(Array.isArray(o))do o=r[i],o!==void 0&&(e.push(r.time),t.push(...o)),r=n[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[i],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=n[s++];while(r!==void 0);else do o=r[i],o!==void 0&&(e.push(r.time),t.push(o)),r=n[s++];while(r!==void 0)}var Ci=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];e:{t:{let o;n:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break t}o=t.length;break n}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=t[--i-1],e>=r)break t}o=i,i=0;break n}break e}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Uc=class extends Ci{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Es,endingEnd:Es}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Rs:r=e,a=2*t-i;break;case Ro:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Rs:o=e,c=2*i-t;break;case Ro:o=1,c=i+s[1]-s[0];break;default:o=e-1,c=t}let l=(i-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(i-t)/(s-t),x=g*g,m=x*g,p=-f*m+2*f*x-f*g,_=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*g+1,v=(-1-d)*m+(1.5+d)*x+.5*g,y=d*m-d*x;for(let w=0;w!==a;++w)r[w]=p*o[h+w]+_*o[l+w]+v*o[c+w]+y*o[u+w];return r}},Zo=class extends Ci{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(i-t)/(s-t),u=1-h;for(let f=0;f!==a;++f)r[f]=o[l+f]*u+o[c+f]*h;return r}},Nc=class extends Ci{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},mn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=_c(t,this.TimeBufferType),this.values=_c(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:_c(e.times,Array),values:_c(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Nc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Zo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Uc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ps:t=this.InterpolantFactoryMethodDiscrete;break;case Ls:t=this.InterpolantFactoryMethodLinear;break;case vc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ps;case this.InterpolantFactoryMethodLinear:return Ls;case this.InterpolantFactoryMethodSmooth:return vc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&$x(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===vc,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(s)c=!0;else{let u=a*i,f=u-i,d=u+i;for(let g=0;g!==i;++g){let x=t[u+g];if(x!==t[f+g]||x!==t[d+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let u=a*i,f=o*i;for(let d=0;d!==i;++d)t[f+d]=t[u+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,c=o*i,l=0;l!==i;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};mn.prototype.ValueTypeName="";mn.prototype.TimeBufferType=Float32Array;mn.prototype.ValueBufferType=Float32Array;mn.prototype.DefaultInterpolation=Ls;var Ii=class extends mn{constructor(e,t,i){super(e,t,i)}};Ii.prototype.ValueTypeName="bool";Ii.prototype.ValueBufferType=Array;Ii.prototype.DefaultInterpolation=Ps;Ii.prototype.InterpolantFactoryMethodLinear=void 0;Ii.prototype.InterpolantFactoryMethodSmooth=void 0;var Ko=class extends mn{constructor(e,t,i,s){super(e,t,i,s)}};Ko.prototype.ValueTypeName="color";var ri=class extends mn{constructor(e,t,i,s){super(e,t,i,s)}};ri.prototype.ValueTypeName="number";var Fc=class extends Ci{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-t)/(s-t),l=e*a;for(let h=l+a;l!==h;l+=4)Vt.slerpFlat(r,0,o,l-a,o,l,c);return r}},oi=class extends mn{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new Fc(this.times,this.values,this.getValueSize(),e)}};oi.prototype.ValueTypeName="quaternion";oi.prototype.InterpolantFactoryMethodSmooth=void 0;var Pi=class extends mn{constructor(e,t,i){super(e,t,i)}};Pi.prototype.ValueTypeName="string";Pi.prototype.ValueBufferType=Array;Pi.prototype.DefaultInterpolation=Ps;Pi.prototype.InterpolantFactoryMethodLinear=void 0;Pi.prototype.InterpolantFactoryMethodSmooth=void 0;var ai=class extends mn{constructor(e,t,i,s){super(e,t,i,s)}};ai.prototype.ValueTypeName="vector";var Bs=class{constructor(e="",t=-1,i=[],s=Ul){this.name=e,this.tracks=i,this.duration=t,this.blendMode=s,this.uuid=qn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],i=e.tracks,s=1/(e.fps||1);for(let o=0,a=i.length;o!==a;++o)t.push(ey(i[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],i=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=i.length;r!==o;++r)t.push(mn.toJSON(i[r]));return s}static CreateFromMorphTargetSequence(e,t,i,s){let r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);let h=jx(c);c=Jp(c,1,h),l=Jp(l,1,h),!s&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new ri(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/i))}return new this(e,-1,o)}static findByName(e,t){let i=e;if(!Array.isArray(e)){let s=e;i=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<i.length;s++)if(i[s].name===t)return i[s];return null}static CreateClipsFromMorphTargetSequences(e,t,i){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){let l=e[a],h=l.name.match(r);if(h&&h.length>1){let u=h[1],f=s[u];f||(s[u]=f=[]),f.push(l)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,i));return o}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let i=function(u,f,d,g,x){if(d.length!==0){let m=[],p=[];Km(d,m,p,g),m.length!==0&&x.push(new u(f,m,p))}},s=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let u=0;u<l.length;u++){let f=l[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let d={},g;for(g=0;g<f.length;g++)if(f[g].morphTargets)for(let x=0;x<f[g].morphTargets.length;x++)d[f[g].morphTargets[x]]=-1;for(let x in d){let m=[],p=[];for(let _=0;_!==f[g].morphTargets.length;++_){let v=f[g];m.push(v.time),p.push(v.morphTarget===x?1:0)}s.push(new ri(".morphTargetInfluence["+x+"]",m,p))}c=d.length*o}else{let d=".bones["+t[u].name+"]";i(ai,d+".position",f,"pos",s),i(oi,d+".quaternion",f,"rot",s),i(ai,d+".scale",f,"scl",s)}}return s.length===0?null:new this(r,c,s,a)}resetDuration(){let e=this.tracks,t=0;for(let i=0,s=e.length;i!==s;++i){let r=this.tracks[i];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let i=0;i<this.tracks.length;i++)e.push(this.tracks[i].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Qx(n){switch(n.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ri;case"vector":case"vector2":case"vector3":case"vector4":return ai;case"color":return Ko;case"quaternion":return oi;case"bool":case"boolean":return Ii;case"string":return Pi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+n)}function ey(n){if(n.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Qx(n.type);if(n.times===void 0){let t=[],i=[];Km(n.keys,t,i,"value"),n.times=t,n.values=i}return e.parse!==void 0?e.parse(n):new e(n.name,n.times,n.values,n.interpolation)}var ni={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(this.files[n]=e)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},Oc=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let d=l[u],g=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Jm=new Oc,ci=class{constructor(e){this.manager=e!==void 0?e:Jm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};ci.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ti={},vu=class extends Error{constructor(e,t){super(e),this.response=t}},Br=class extends ci{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=ni.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Ti[e]!==void 0){Ti[e].push({onLoad:t,onProgress:i,onError:s});return}Ti[e]=[],Ti[e].push({onLoad:t,onProgress:i,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=Ti[e],u=l.body.getReader(),f=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=f?parseInt(f):0,g=d!==0,x=0,m=new ReadableStream({start(p){_();function _(){u.read().then(({done:v,value:y})=>{if(v)p.close();else{x+=y.byteLength;let w=new ProgressEvent("progress",{lengthComputable:g,loaded:x,total:d});for(let T=0,E=h.length;T<E;T++){let R=h[T];R.onProgress&&R.onProgress(w)}p.enqueue(y),_()}},v=>{p.error(v)})}}});return new Response(m)}else throw new vu(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return l.json();default:if(a==="")return l.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return l.arrayBuffer().then(g=>d.decode(g))}}}).then(l=>{ni.add(`file:${e}`,l);let h=Ti[e];delete Ti[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onLoad&&d.onLoad(l)}}).catch(l=>{let h=Ti[e];if(h===void 0)throw this.manager.itemError(e),l;delete Ti[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onError&&d.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Sr=new WeakMap,Bc=class extends ci{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=ni.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let u=Sr.get(o);u===void 0&&(u=[],Sr.set(o,u)),u.push({onLoad:t,onError:s})}return o}let a=Er("img");function c(){h(),t&&t(this);let u=Sr.get(this)||[];for(let f=0;f<u.length;f++){let d=u[f];d.onLoad&&d.onLoad(this)}Sr.delete(this),r.manager.itemEnd(e)}function l(u){h(),s&&s(u),ni.remove(`image:${e}`);let f=Sr.get(this)||[];for(let d=0;d<f.length;d++){let g=f[d];g.onError&&g.onError(u)}Sr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),ni.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}};var Jo=class extends ci{constructor(e){super(e)}load(e,t,i,s){let r=new Ot,o=new Bc(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},i,s),r}},ks=class extends gt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Oe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},$o=class extends ks{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(gt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Oe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},pu=new Ke,$p=new k,jp=new k,jo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new qe(512,512),this.mapType=Jn,this.map=null,this.mapPass=null,this.matrix=new Ke,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ur,this._frameExtents=new qe(1,1),this._viewportCount=1,this._viewports=[new ct(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;$p.setFromMatrixPosition(e.matrixWorld),t.position.copy($p),jp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(jp),t.updateMatrixWorld(),pu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(pu,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(pu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Mu=class extends jo{constructor(){super(new Ht(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,i=Ds*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(i!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=i,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Qo=class extends ks{constructor(e,t,i=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(gt.DEFAULT_UP),this.updateMatrix(),this.target=new gt,this.distance=i,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Mu}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Qp=new Ke,To=new k,mu=new k,bu=class extends jo{constructor(){super(new Ht(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new qe(4,2),this._viewportCount=6,this._viewports=[new ct(2,1,1,1),new ct(0,1,1,1),new ct(3,1,1,1),new ct(1,1,1,1),new ct(3,0,1,1),new ct(1,0,1,1)],this._cubeDirections=[new k(1,0,0),new k(-1,0,0),new k(0,0,1),new k(0,0,-1),new k(0,1,0),new k(0,-1,0)],this._cubeUps=[new k(0,1,0),new k(0,1,0),new k(0,1,0),new k(0,1,0),new k(0,0,1),new k(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,s=this.matrix,r=e.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),To.setFromMatrixPosition(e.matrixWorld),i.position.copy(To),mu.copy(i.position),mu.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(mu),i.updateMatrixWorld(),s.makeTranslation(-To.x,-To.y,-To.z),Qp.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Qp,i.coordinateSystem,i.reversedDepth)}},Un=class extends ks{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new bu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Li=class extends No{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Su=class extends jo{constructor(){super(new Li(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},is=class extends ks{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(gt.DEFAULT_UP),this.updateMatrix(),this.target=new gt,this.shadow=new Su}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Di=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var gu=new WeakMap,ea=class extends ci{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=ni.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(l=>{if(gu.has(o)===!0)s&&s(gu.get(o)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(l),r.manager.itemEnd(e),l});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return ni.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),gu.set(c,l),ni.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});ni.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var kc=class extends Ht{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var zc=class{constructor(e,t,i){this.binding=e,this.valueSize=i;let s,r,o;switch(t){case"quaternion":s=this._slerp,r=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(i*6),this._workIndex=5;break;case"string":case"bool":s=this._select,r=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(i*5);break;default:s=this._lerp,r=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(i*5)}this._mixBufferRegion=s,this._mixBufferRegionAdditive=r,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let i=this.buffer,s=this.valueSize,r=e*s+s,o=this.cumulativeWeight;if(o===0){for(let a=0;a!==s;++a)i[r+a]=i[a];o=t}else{o+=t;let a=t/o;this._mixBufferRegion(i,r,0,a,s)}this.cumulativeWeight=o}accumulateAdditive(e){let t=this.buffer,i=this.valueSize,s=i*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,s,0,e,i),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,i=this.buffer,s=e*t+t,r=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let c=t*this._origIndex;this._mixBufferRegion(i,s,c,1-r,t)}o>0&&this._mixBufferRegionAdditive(i,s,this._addIndex*t,1,t);for(let c=t,l=t+t;c!==l;++c)if(i[c]!==i[c+t]){a.setValue(i,s);break}}saveOriginalState(){let e=this.binding,t=this.buffer,i=this.valueSize,s=i*this._origIndex;e.getValue(t,s);for(let r=i,o=s;r!==o;++r)t[r]=t[s+r%i];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let i=e;i<t;i++)this.buffer[i]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let i=0;i<this.valueSize;i++)this.buffer[t+i]=this.buffer[e+i]}_select(e,t,i,s,r){if(s>=.5)for(let o=0;o!==r;++o)e[t+o]=e[i+o]}_slerp(e,t,i,s){Vt.slerpFlat(e,t,e,t,e,i,s)}_slerpAdditive(e,t,i,s,r){let o=this._workIndex*r;Vt.multiplyQuaternionsFlat(e,o,e,t,e,i),Vt.slerpFlat(e,t,e,t,e,o,s)}_lerp(e,t,i,s,r){let o=1-s;for(let a=0;a!==r;++a){let c=t+a;e[c]=e[c]*o+e[i+a]*s}}_lerpAdditive(e,t,i,s,r){for(let o=0;o!==r;++o){let a=t+o;e[a]=e[a]+e[i+o]*s}}},qu="\\[\\]\\.:\\/",ty=new RegExp("["+qu+"]","g"),Yu="[^"+qu+"]",ny="[^"+qu.replace("\\.","")+"]",iy=/((?:WC+[\/:])*)/.source.replace("WC",Yu),sy=/(WCOD+)?/.source.replace("WCOD",ny),ry=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Yu),oy=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Yu),ay=new RegExp("^"+iy+sy+ry+oy+"$"),cy=["material","materials","bones","map"],wu=class{constructor(e,t,i){let s=i||mt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},mt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(ty,"")}static parseTrackName(e){let t=ay.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);cy.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=i(a.children);if(c)return c}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};mt.Composite=wu;mt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};mt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};mt.prototype.GetterByBindingType=[mt.prototype._getValue_direct,mt.prototype._getValue_array,mt.prototype._getValue_arrayElement,mt.prototype._getValue_toArray];mt.prototype.SetterByBindingTypeAndVersioning=[[mt.prototype._setValue_direct,mt.prototype._setValue_direct_setNeedsUpdate,mt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_array,mt.prototype._setValue_array_setNeedsUpdate,mt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_arrayElement,mt.prototype._setValue_arrayElement_setNeedsUpdate,mt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_fromArray,mt.prototype._setValue_fromArray_setNeedsUpdate,mt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Hc=class{constructor(e,t,i=null,s=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=i,this.blendMode=s;let r=t.tracks,o=r.length,a=new Array(o),c={endingStart:Es,endingEnd:Es};for(let l=0;l!==o;++l){let h=r[l].createInterpolant(null);a[l]=h,h.settings=c}this._interpolantSettings=c,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=Lm,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,i=!1){if(e.fadeOut(t),this.fadeIn(t),i===!0){let s=this._clip.duration,r=e._clip.duration,o=r/s,a=s/r;e.warp(1,o,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,i=!1){return e.crossFadeFrom(this,t,i)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,i){let s=this._mixer,r=s.time,o=this.timeScale,a=this._timeScaleInterpolant;a===null&&(a=s._lendControlInterpolant(),this._timeScaleInterpolant=a);let c=a.parameterPositions,l=a.sampleValues;return c[0]=r,c[1]=r+i,l[0]=e/o,l[1]=t/o,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,i,s){if(!this.enabled){this._updateWeight(e);return}let r=this._startTime;if(r!==null){let c=(e-r)*i;c<0||i===0?t=0:(this._startTime=null,t=i*c)}t*=this._updateTimeScale(e);let o=this._updateTime(t),a=this._updateWeight(e);if(a>0){let c=this._interpolants,l=this._propertyBindings;switch(this.blendMode){case Um:for(let h=0,u=c.length;h!==u;++h)c[h].evaluate(o),l[h].accumulateAdditive(a);break;case Ul:default:for(let h=0,u=c.length;h!==u;++h)c[h].evaluate(o),l[h].accumulate(s,a)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let i=this._weightInterpolant;if(i!==null){let s=i.evaluate(e)[0];t*=s,e>i.parameterPositions[1]&&(this.stopFading(),s===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let i=this._timeScaleInterpolant;if(i!==null){let s=i.evaluate(e)[0];t*=s,e>i.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t)}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,i=this.loop,s=this.time+e,r=this._loopCount,o=i===Dm;if(e===0)return r===-1?s:o&&(r&1)===1?t-s:s;if(i===Pm){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(s>=t)s=t;else if(s<0)s=0;else{this.time=s;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),s>=t||s<0){let a=Math.floor(s/t);s-=t*a,r+=Math.abs(a);let c=this.repetitions-r;if(c<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,s=e>0?t:0,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(c===1){let l=e<0;this._setEndings(l,!l,o)}else this._setEndings(!1,!1,o);this._loopCount=r,this.time=s,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this.time=s;if(o&&(r&1)===1)return t-s}return s}_setEndings(e,t,i){let s=this._interpolantSettings;i?(s.endingStart=Rs,s.endingEnd=Rs):(e?s.endingStart=this.zeroSlopeAtStart?Rs:Es:s.endingStart=Ro,t?s.endingEnd=this.zeroSlopeAtEnd?Rs:Es:s.endingEnd=Ro)}_scheduleFading(e,t,i){let s=this._mixer,r=s.time,o=this._weightInterpolant;o===null&&(o=s._lendControlInterpolant(),this._weightInterpolant=o);let a=o.parameterPositions,c=o.sampleValues;return a[0]=r,c[0]=t,a[1]=r+e,c[1]=i,this}},ly=new Float32Array(1),ta=class extends ii{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(e,t){let i=e._localRoot||this._root,s=e._clip.tracks,r=s.length,o=e._propertyBindings,a=e._interpolants,c=i.uuid,l=this._bindingsByRootAndName,h=l[c];h===void 0&&(h={},l[c]=h);for(let u=0;u!==r;++u){let f=s[u],d=f.name,g=h[d];if(g!==void 0)++g.referenceCount,o[u]=g;else{if(g=o[u],g!==void 0){g._cacheIndex===null&&(++g.referenceCount,this._addInactiveBinding(g,c,d));continue}let x=t&&t._propertyBindings[u].binding.parsedPath;g=new zc(mt.create(i,d,x),f.ValueTypeName,f.getValueSize()),++g.referenceCount,this._addInactiveBinding(g,c,d),o[u]=g}a[u].resultBuffer=g.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let i=(e._localRoot||this._root).uuid,s=e._clip.uuid,r=this._actionsByClip[s];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,s,i)}let t=e._propertyBindings;for(let i=0,s=t.length;i!==s;++i){let r=t[i];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let i=0,s=t.length;i!==s;++i){let r=t[i];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,i){let s=this._actions,r=this._actionsByClip,o=r[t];if(o===void 0)o={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,r[t]=o;else{let a=o.knownActions;e._byClipCacheIndex=a.length,a.push(e)}e._cacheIndex=s.length,s.push(e),o.actionByRoot[i]=e}_removeInactiveAction(e){let t=this._actions,i=t[t.length-1],s=e._cacheIndex;i._cacheIndex=s,t[s]=i,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,o=this._actionsByClip,a=o[r],c=a.knownActions,l=c[c.length-1],h=e._byClipCacheIndex;l._byClipCacheIndex=h,c[h]=l,c.pop(),e._byClipCacheIndex=null;let u=a.actionByRoot,f=(e._localRoot||this._root).uuid;delete u[f],c.length===0&&delete o[r],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let i=0,s=t.length;i!==s;++i){let r=t[i];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,i=e._cacheIndex,s=this._nActiveActions++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=i,t[i]=r}_takeBackAction(e){let t=this._actions,i=e._cacheIndex,s=--this._nActiveActions,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=i,t[i]=r}_addInactiveBinding(e,t,i){let s=this._bindingsByRootAndName,r=this._bindings,o=s[t];o===void 0&&(o={},s[t]=o),o[i]=e,e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,i=e.binding,s=i.rootNode.uuid,r=i.path,o=this._bindingsByRootAndName,a=o[s],c=t[t.length-1],l=e._cacheIndex;c._cacheIndex=l,t[l]=c,t.pop(),delete a[r],Object.keys(a).length===0&&delete o[s]}_lendBinding(e){let t=this._bindings,i=e._cacheIndex,s=this._nActiveBindings++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=i,t[i]=r}_takeBackBinding(e){let t=this._bindings,i=e._cacheIndex,s=--this._nActiveBindings,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=i,t[i]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,i=e[t];return i===void 0&&(i=new Zo(new Float32Array(2),new Float32Array(2),1,ly),i.__cacheIndex=t,e[t]=i),i}_takeBackControlInterpolant(e){let t=this._controlInterpolants,i=e.__cacheIndex,s=--this._nActiveControlInterpolants,r=t[s];e.__cacheIndex=s,t[s]=e,r.__cacheIndex=i,t[i]=r}clipAction(e,t,i){let s=t||this._root,r=s.uuid,o=typeof e=="string"?Bs.findByName(s,e):e,a=o!==null?o.uuid:e,c=this._actionsByClip[a],l=null;if(i===void 0&&(o!==null?i=o.blendMode:i=Ul),c!==void 0){let u=c.actionByRoot[r];if(u!==void 0&&u.blendMode===i)return u;l=c.knownActions[0],o===null&&(o=l._clip)}if(o===null)return null;let h=new Hc(this,o,t,i);return this._bindAction(h,l),this._addInactiveAction(h,a,r),h}existingAction(e,t){let i=t||this._root,s=i.uuid,r=typeof e=="string"?Bs.findByName(i,e):e,o=r?r.uuid:e,a=this._actionsByClip[o];return a!==void 0&&a.actionByRoot[s]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let i=t-1;i>=0;--i)e[i].stop();return this}update(e){e*=this.timeScale;let t=this._actions,i=this._nActiveActions,s=this.time+=e,r=Math.sign(e),o=this._accuIndex^=1;for(let l=0;l!==i;++l)t[l]._update(s,e,r,o);let a=this._bindings,c=this._nActiveBindings;for(let l=0;l!==c;++l)a[l].apply(o);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,i=e.uuid,s=this._actionsByClip,r=s[i];if(r!==void 0){let o=r.knownActions;for(let a=0,c=o.length;a!==c;++a){let l=o[a];this._deactivateAction(l);let h=l._cacheIndex,u=t[t.length-1];l._cacheIndex=null,l._byClipCacheIndex=null,u._cacheIndex=h,t[h]=u,t.pop(),this._removeInactiveBindingsForAction(l)}delete s[i]}}uncacheRoot(e){let t=e.uuid,i=this._actionsByClip;for(let o in i){let a=i[o].actionByRoot,c=a[t];c!==void 0&&(this._deactivateAction(c),this._removeInactiveAction(c))}let s=this._bindingsByRootAndName,r=s[t];if(r!==void 0)for(let o in r){let a=r[o];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(e,t){let i=this.existingAction(e,t);i!==null&&(this._deactivateAction(i),this._removeInactiveAction(i))}};function Zu(n,e,t,i){let s=hy(i);switch(t){case Nu:return n*e;case nl:return n*e/s.components*s.byteLength;case il:return n*e/s.components*s.byteLength;case Ou:return n*e*2/s.components*s.byteLength;case sl:return n*e*2/s.components*s.byteLength;case Fu:return n*e*3/s.components*s.byteLength;case En:return n*e*4/s.components*s.byteLength;case rl:return n*e*4/s.components*s.byteLength;case ia:case sa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ra:case oa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case al:case ll:return Math.max(n,16)*Math.max(e,8)/4;case ol:case cl:return Math.max(n,8)*Math.max(e,8)/2;case hl:case ul:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case fl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case dl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case pl:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case ml:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case gl:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case xl:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case yl:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case _l:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case vl:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Ml:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case bl:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Sl:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case wl:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Tl:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Al:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case El:case Rl:case Cl:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Il:case Pl:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Ll:case Dl:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function hy(n){switch(n){case Jn:case Pu:return{byteLength:1,components:1};case zr:case Lu:case Hr:return{byteLength:2,components:1};case el:case tl:return{byteLength:2,components:4};case ss:case Qc:case Nn:return{byteLength:4,components:1};case Du:case Uu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function vg(){let n=null,e=!1,t=null,i=null;function s(r,o){t(r,o),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function fy(n){let e=new WeakMap;function t(a,c){let l=a.array,h=a.usage,u=l.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=n.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=n.SHORT;else if(l instanceof Uint32Array)d=n.UNSIGNED_INT;else if(l instanceof Int32Array)d=n.INT;else if(l instanceof Int8Array)d=n.BYTE;else if(l instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,c,l){let h=c.array,u=c.updateRanges;if(n.bindBuffer(l,a),u.length===0)n.bufferSubData(l,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){let g=u[f],x=u[d];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){let x=u[d];n.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(n.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var dy=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,py=`#ifdef USE_ALPHAHASH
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
#endif`,my=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,gy=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,xy=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,yy=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,_y=`#ifdef USE_AOMAP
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
#endif`,vy=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,My=`#ifdef USE_BATCHING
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
#endif`,by=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Sy=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,wy=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ty=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ay=`#ifdef USE_IRIDESCENCE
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
#endif`,Ey=`#ifdef USE_BUMPMAP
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
#endif`,Ry=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Cy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Iy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Py=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ly=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Dy=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Uy=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Ny=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Fy=`#define PI 3.141592653589793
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
} // validated`,Oy=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,By=`vec3 transformedNormal = objectNormal;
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
#endif`,ky=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,zy=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Hy=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Vy=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Gy="gl_FragColor = linearToOutputTexel( gl_FragColor );",Wy=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Xy=`#ifdef USE_ENVMAP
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
#endif`,qy=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Yy=`#ifdef USE_ENVMAP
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
#endif`,Zy=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ky=`#ifdef USE_ENVMAP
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
#endif`,Jy=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,$y=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,jy=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Qy=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,e_=`#ifdef USE_GRADIENTMAP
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
}`,t_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,n_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,i_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,s_=`uniform bool receiveShadow;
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
#endif`,r_=`#ifdef USE_ENVMAP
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
#endif`,o_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,a_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,c_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,l_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,h_=`PhysicalMaterial material;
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
#endif`,u_=`struct PhysicalMaterial {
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
}`,f_=`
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
#endif`,d_=`#if defined( RE_IndirectDiffuse )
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
#endif`,p_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,m_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,g_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,x_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,y_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,__=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,v_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,M_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,b_=`#if defined( USE_POINTS_UV )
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
#endif`,S_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,w_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,T_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,A_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,E_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,R_=`#ifdef USE_MORPHTARGETS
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
#endif`,C_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,I_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,P_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,L_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,D_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,U_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,N_=`#ifdef USE_NORMALMAP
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
#endif`,F_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,O_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,B_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,k_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,z_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,H_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,V_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,G_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,W_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,X_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,q_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Y_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Z_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,K_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,J_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,$_=`float getShadowMask() {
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
}`,j_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Q_=`#ifdef USE_SKINNING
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
#endif`,ev=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,tv=`#ifdef USE_SKINNING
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
#endif`,nv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,iv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,sv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,rv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ov=`#ifdef USE_TRANSMISSION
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
#endif`,av=`#ifdef USE_TRANSMISSION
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
#endif`,cv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,fv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,dv=`uniform sampler2D t2D;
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
}`,pv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mv=`#ifdef ENVMAP_TYPE_CUBE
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
}`,gv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yv=`#include <common>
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
}`,_v=`#if DEPTH_PACKING == 3200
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
}`,vv=`#define DISTANCE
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
}`,Mv=`#define DISTANCE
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
}`,bv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Sv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wv=`uniform float scale;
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
}`,Tv=`uniform vec3 diffuse;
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
}`,Av=`#include <common>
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
}`,Ev=`uniform vec3 diffuse;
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
}`,Rv=`#define LAMBERT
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
}`,Cv=`#define LAMBERT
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
}`,Iv=`#define MATCAP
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
}`,Pv=`#define MATCAP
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
}`,Lv=`#define NORMAL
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
}`,Dv=`#define NORMAL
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
}`,Uv=`#define PHONG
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
}`,Nv=`#define PHONG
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
}`,Fv=`#define STANDARD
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
}`,Ov=`#define STANDARD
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
}`,Bv=`#define TOON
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
}`,kv=`#define TOON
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
}`,zv=`uniform float size;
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
}`,Hv=`uniform vec3 diffuse;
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
}`,Vv=`#include <common>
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
}`,Gv=`uniform vec3 color;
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
}`,Wv=`uniform float rotation;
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
}`,Xv=`uniform vec3 diffuse;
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
}`,Je={alphahash_fragment:dy,alphahash_pars_fragment:py,alphamap_fragment:my,alphamap_pars_fragment:gy,alphatest_fragment:xy,alphatest_pars_fragment:yy,aomap_fragment:_y,aomap_pars_fragment:vy,batching_pars_vertex:My,batching_vertex:by,begin_vertex:Sy,beginnormal_vertex:wy,bsdfs:Ty,iridescence_fragment:Ay,bumpmap_pars_fragment:Ey,clipping_planes_fragment:Ry,clipping_planes_pars_fragment:Cy,clipping_planes_pars_vertex:Iy,clipping_planes_vertex:Py,color_fragment:Ly,color_pars_fragment:Dy,color_pars_vertex:Uy,color_vertex:Ny,common:Fy,cube_uv_reflection_fragment:Oy,defaultnormal_vertex:By,displacementmap_pars_vertex:ky,displacementmap_vertex:zy,emissivemap_fragment:Hy,emissivemap_pars_fragment:Vy,colorspace_fragment:Gy,colorspace_pars_fragment:Wy,envmap_fragment:Xy,envmap_common_pars_fragment:qy,envmap_pars_fragment:Yy,envmap_pars_vertex:Zy,envmap_physical_pars_fragment:r_,envmap_vertex:Ky,fog_vertex:Jy,fog_pars_vertex:$y,fog_fragment:jy,fog_pars_fragment:Qy,gradientmap_pars_fragment:e_,lightmap_pars_fragment:t_,lights_lambert_fragment:n_,lights_lambert_pars_fragment:i_,lights_pars_begin:s_,lights_toon_fragment:o_,lights_toon_pars_fragment:a_,lights_phong_fragment:c_,lights_phong_pars_fragment:l_,lights_physical_fragment:h_,lights_physical_pars_fragment:u_,lights_fragment_begin:f_,lights_fragment_maps:d_,lights_fragment_end:p_,logdepthbuf_fragment:m_,logdepthbuf_pars_fragment:g_,logdepthbuf_pars_vertex:x_,logdepthbuf_vertex:y_,map_fragment:__,map_pars_fragment:v_,map_particle_fragment:M_,map_particle_pars_fragment:b_,metalnessmap_fragment:S_,metalnessmap_pars_fragment:w_,morphinstance_vertex:T_,morphcolor_vertex:A_,morphnormal_vertex:E_,morphtarget_pars_vertex:R_,morphtarget_vertex:C_,normal_fragment_begin:I_,normal_fragment_maps:P_,normal_pars_fragment:L_,normal_pars_vertex:D_,normal_vertex:U_,normalmap_pars_fragment:N_,clearcoat_normal_fragment_begin:F_,clearcoat_normal_fragment_maps:O_,clearcoat_pars_fragment:B_,iridescence_pars_fragment:k_,opaque_fragment:z_,packing:H_,premultiplied_alpha_fragment:V_,project_vertex:G_,dithering_fragment:W_,dithering_pars_fragment:X_,roughnessmap_fragment:q_,roughnessmap_pars_fragment:Y_,shadowmap_pars_fragment:Z_,shadowmap_pars_vertex:K_,shadowmap_vertex:J_,shadowmask_pars_fragment:$_,skinbase_vertex:j_,skinning_pars_vertex:Q_,skinning_vertex:ev,skinnormal_vertex:tv,specularmap_fragment:nv,specularmap_pars_fragment:iv,tonemapping_fragment:sv,tonemapping_pars_fragment:rv,transmission_fragment:ov,transmission_pars_fragment:av,uv_pars_fragment:cv,uv_pars_vertex:lv,uv_vertex:hv,worldpos_vertex:uv,background_vert:fv,background_frag:dv,backgroundCube_vert:pv,backgroundCube_frag:mv,cube_vert:gv,cube_frag:xv,depth_vert:yv,depth_frag:_v,distanceRGBA_vert:vv,distanceRGBA_frag:Mv,equirect_vert:bv,equirect_frag:Sv,linedashed_vert:wv,linedashed_frag:Tv,meshbasic_vert:Av,meshbasic_frag:Ev,meshlambert_vert:Rv,meshlambert_frag:Cv,meshmatcap_vert:Iv,meshmatcap_frag:Pv,meshnormal_vert:Lv,meshnormal_frag:Dv,meshphong_vert:Uv,meshphong_frag:Nv,meshphysical_vert:Fv,meshphysical_frag:Ov,meshtoon_vert:Bv,meshtoon_frag:kv,points_vert:zv,points_frag:Hv,shadow_vert:Vv,shadow_frag:Gv,sprite_vert:Wv,sprite_frag:Xv},Se={common:{diffuse:{value:new Oe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ye}},envmap:{envMap:{value:null},envMapRotation:{value:new Ye},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ye}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ye}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ye},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ye},normalScale:{value:new qe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ye},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ye}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ye}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ye}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Oe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Oe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0},uvTransform:{value:new Ye}},sprite:{diffuse:{value:new Oe(16777215)},opacity:{value:1},center:{value:new qe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}}},hi={basic:{uniforms:nn([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.fog]),vertexShader:Je.meshbasic_vert,fragmentShader:Je.meshbasic_frag},lambert:{uniforms:nn([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new Oe(0)}}]),vertexShader:Je.meshlambert_vert,fragmentShader:Je.meshlambert_frag},phong:{uniforms:nn([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new Oe(0)},specular:{value:new Oe(1118481)},shininess:{value:30}}]),vertexShader:Je.meshphong_vert,fragmentShader:Je.meshphong_frag},standard:{uniforms:nn([Se.common,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.roughnessmap,Se.metalnessmap,Se.fog,Se.lights,{emissive:{value:new Oe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag},toon:{uniforms:nn([Se.common,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.gradientmap,Se.fog,Se.lights,{emissive:{value:new Oe(0)}}]),vertexShader:Je.meshtoon_vert,fragmentShader:Je.meshtoon_frag},matcap:{uniforms:nn([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,{matcap:{value:null}}]),vertexShader:Je.meshmatcap_vert,fragmentShader:Je.meshmatcap_frag},points:{uniforms:nn([Se.points,Se.fog]),vertexShader:Je.points_vert,fragmentShader:Je.points_frag},dashed:{uniforms:nn([Se.common,Se.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Je.linedashed_vert,fragmentShader:Je.linedashed_frag},depth:{uniforms:nn([Se.common,Se.displacementmap]),vertexShader:Je.depth_vert,fragmentShader:Je.depth_frag},normal:{uniforms:nn([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,{opacity:{value:1}}]),vertexShader:Je.meshnormal_vert,fragmentShader:Je.meshnormal_frag},sprite:{uniforms:nn([Se.sprite,Se.fog]),vertexShader:Je.sprite_vert,fragmentShader:Je.sprite_frag},background:{uniforms:{uvTransform:{value:new Ye},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Je.background_vert,fragmentShader:Je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ye}},vertexShader:Je.backgroundCube_vert,fragmentShader:Je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Je.cube_vert,fragmentShader:Je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Je.equirect_vert,fragmentShader:Je.equirect_frag},distanceRGBA:{uniforms:nn([Se.common,Se.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Je.distanceRGBA_vert,fragmentShader:Je.distanceRGBA_frag},shadow:{uniforms:nn([Se.lights,Se.fog,{color:{value:new Oe(0)},opacity:{value:1}}]),vertexShader:Je.shadow_vert,fragmentShader:Je.shadow_frag}};hi.physical={uniforms:nn([hi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ye},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ye},clearcoatNormalScale:{value:new qe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ye},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ye},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ye},sheen:{value:0},sheenColor:{value:new Oe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ye},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ye},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ye},transmissionSamplerSize:{value:new qe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ye},attenuationDistance:{value:0},attenuationColor:{value:new Oe(0)},specularColor:{value:new Oe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ye},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ye},anisotropyVector:{value:new qe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ye}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag};var Fl={r:0,b:0,g:0},Ws=new Dn,qv=new Ke;function Yv(n,e,t,i,s,r,o){let a=new Oe(0),c=r===!0?0:1,l,h,u=null,f=0,d=null;function g(v){let y=v.isScene===!0?v.background:null;return y&&y.isTexture&&(y=(v.backgroundBlurriness>0?t:e).get(y)),y}function x(v){let y=!1,w=g(v);w===null?p(a,c):w&&w.isColor&&(p(w,1),y=!0);let T=n.xr.getEnvironmentBlendMode();T==="additive"?i.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(v,y){let w=g(y);w&&(w.isCubeTexture||w.mapping===na)?(h===void 0&&(h=new tt(new ts(1,1,1),new Zn({name:"BackgroundCubeMaterial",uniforms:Gs(hi.backgroundCube.uniforms),vertexShader:hi.backgroundCube.vertexShader,fragmentShader:hi.backgroundCube.fragmentShader,side:Kt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,E,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Ws.copy(y.backgroundRotation),Ws.x*=-1,Ws.y*=-1,Ws.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(Ws.y*=-1,Ws.z*=-1),h.material.uniforms.envMap.value=w,h.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(qv.makeRotationFromEuler(Ws)),h.material.toneMapped=et.getTransfer(w.colorSpace)!==dt,(u!==w||f!==w.version||d!==n.toneMapping)&&(h.material.needsUpdate=!0,u=w,f=w.version,d=n.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):w&&w.isTexture&&(l===void 0&&(l=new tt(new Ri(2,2),new Zn({name:"BackgroundMaterial",uniforms:Gs(hi.background.uniforms),vertexShader:hi.background.vertexShader,fragmentShader:hi.background.fragmentShader,side:Yn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=w,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=et.getTransfer(w.colorSpace)!==dt,w.matrixAutoUpdate===!0&&w.updateMatrix(),l.material.uniforms.uvTransform.value.copy(w.matrix),(u!==w||f!==w.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,u=w,f=w.version,d=n.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function p(v,y){v.getRGB(Fl,Xu(n)),i.buffers.color.setClear(Fl.r,Fl.g,Fl.b,y,o)}function _(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,y=1){a.set(v),c=y,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,p(a,c)},render:x,addToRenderList:m,dispose:_}}function Zv(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,o=!1;function a(b,P,U,L,B){let F=!1,I=u(L,U,P);r!==I&&(r=I,l(r.object)),F=d(b,L,U,B),F&&g(b,L,U,B),B!==null&&e.update(B,n.ELEMENT_ARRAY_BUFFER),(F||o)&&(o=!1,y(b,P,U,L),B!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(B).buffer))}function c(){return n.createVertexArray()}function l(b){return n.bindVertexArray(b)}function h(b){return n.deleteVertexArray(b)}function u(b,P,U){let L=U.wireframe===!0,B=i[b.id];B===void 0&&(B={},i[b.id]=B);let F=B[P.id];F===void 0&&(F={},B[P.id]=F);let I=F[L];return I===void 0&&(I=f(c()),F[L]=I),I}function f(b){let P=[],U=[],L=[];for(let B=0;B<t;B++)P[B]=0,U[B]=0,L[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:U,attributeDivisors:L,object:b,attributes:{},index:null}}function d(b,P,U,L){let B=r.attributes,F=P.attributes,I=0,z=U.getAttributes();for(let O in z)if(z[O].location>=0){let re=B[O],ye=F[O];if(ye===void 0&&(O==="instanceMatrix"&&b.instanceMatrix&&(ye=b.instanceMatrix),O==="instanceColor"&&b.instanceColor&&(ye=b.instanceColor)),re===void 0||re.attribute!==ye||ye&&re.data!==ye.data)return!0;I++}return r.attributesNum!==I||r.index!==L}function g(b,P,U,L){let B={},F=P.attributes,I=0,z=U.getAttributes();for(let O in z)if(z[O].location>=0){let re=F[O];re===void 0&&(O==="instanceMatrix"&&b.instanceMatrix&&(re=b.instanceMatrix),O==="instanceColor"&&b.instanceColor&&(re=b.instanceColor));let ye={};ye.attribute=re,re&&re.data&&(ye.data=re.data),B[O]=ye,I++}r.attributes=B,r.attributesNum=I,r.index=L}function x(){let b=r.newAttributes;for(let P=0,U=b.length;P<U;P++)b[P]=0}function m(b){p(b,0)}function p(b,P){let U=r.newAttributes,L=r.enabledAttributes,B=r.attributeDivisors;U[b]=1,L[b]===0&&(n.enableVertexAttribArray(b),L[b]=1),B[b]!==P&&(n.vertexAttribDivisor(b,P),B[b]=P)}function _(){let b=r.newAttributes,P=r.enabledAttributes;for(let U=0,L=P.length;U<L;U++)P[U]!==b[U]&&(n.disableVertexAttribArray(U),P[U]=0)}function v(b,P,U,L,B,F,I){I===!0?n.vertexAttribIPointer(b,P,U,B,F):n.vertexAttribPointer(b,P,U,L,B,F)}function y(b,P,U,L){x();let B=L.attributes,F=U.getAttributes(),I=P.defaultAttributeValues;for(let z in F){let O=F[z];if(O.location>=0){let q=B[z];if(q===void 0&&(z==="instanceMatrix"&&b.instanceMatrix&&(q=b.instanceMatrix),z==="instanceColor"&&b.instanceColor&&(q=b.instanceColor)),q!==void 0){let re=q.normalized,ye=q.itemSize,be=e.get(q);if(be===void 0)continue;let Fe=be.buffer,Ze=be.type,Ge=be.bytesPerElement,Q=Ze===n.INT||Ze===n.UNSIGNED_INT||q.gpuType===Qc;if(q.isInterleavedBufferAttribute){let j=q.data,le=j.stride,Ce=q.offset;if(j.isInstancedInterleavedBuffer){for(let ue=0;ue<O.locationSize;ue++)p(O.location+ue,j.meshPerAttribute);b.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let ue=0;ue<O.locationSize;ue++)m(O.location+ue);n.bindBuffer(n.ARRAY_BUFFER,Fe);for(let ue=0;ue<O.locationSize;ue++)v(O.location+ue,ye/O.locationSize,Ze,re,le*Ge,(Ce+ye/O.locationSize*ue)*Ge,Q)}else{if(q.isInstancedBufferAttribute){for(let j=0;j<O.locationSize;j++)p(O.location+j,q.meshPerAttribute);b.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let j=0;j<O.locationSize;j++)m(O.location+j);n.bindBuffer(n.ARRAY_BUFFER,Fe);for(let j=0;j<O.locationSize;j++)v(O.location+j,ye/O.locationSize,Ze,re,ye*Ge,ye/O.locationSize*j*Ge,Q)}}else if(I!==void 0){let re=I[z];if(re!==void 0)switch(re.length){case 2:n.vertexAttrib2fv(O.location,re);break;case 3:n.vertexAttrib3fv(O.location,re);break;case 4:n.vertexAttrib4fv(O.location,re);break;default:n.vertexAttrib1fv(O.location,re)}}}}_()}function w(){R();for(let b in i){let P=i[b];for(let U in P){let L=P[U];for(let B in L)h(L[B].object),delete L[B];delete P[U]}delete i[b]}}function T(b){if(i[b.id]===void 0)return;let P=i[b.id];for(let U in P){let L=P[U];for(let B in L)h(L[B].object),delete L[B];delete P[U]}delete i[b.id]}function E(b){for(let P in i){let U=i[P];if(U[b.id]===void 0)continue;let L=U[b.id];for(let B in L)h(L[B].object),delete L[B];delete U[b.id]}}function R(){M(),o=!0,r!==s&&(r=s,l(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:M,dispose:w,releaseStatesOfGeometry:T,releaseStatesOfProgram:E,initAttributes:x,enableAttribute:m,disableUnusedAttributes:_}}function Kv(n,e,t){let i;function s(l){i=l}function r(l,h){n.drawArrays(i,l,h),t.update(h,i,1)}function o(l,h,u){u!==0&&(n.drawArraysInstanced(i,l,h,u),t.update(h,i,u))}function a(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];t.update(d,i,1)}function c(l,h,u,f){if(u===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<l.length;g++)o(l[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(i,l,0,h,0,f,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*f[x];t.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Jv(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let E=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(E){return!(E!==En&&i.convert(E)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){let R=E===Hr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(E!==Jn&&i.convert(E)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==Nn&&!R)}function c(E){if(E==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),v=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),w=g>0,T=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:_,maxVaryings:v,maxFragmentUniforms:y,vertexTextures:w,maxSamples:T}}function $v(n){let e=this,t=null,i=0,s=!1,r=!1,o=new ei,a=new Ye,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||i!==0||s;return s=f,i=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,p=n.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{let _=r?0:i,v=_*4,y=p.clippingState||null;c.value=y,y=h(g,f,v,d);for(let w=0;w!==v;++w)y[w]=t[w];p.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,f,d,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=c.value,g!==!0||m===null){let p=d+x*4,_=f.matrixWorldInverse;a.getNormalMatrix(_),(m===null||m.length<p)&&(m=new Float32Array(p));for(let v=0,y=d;v!==x;++v,y+=4)o.copy(u[v]).applyMatrix4(_,a),o.normal.toArray(m,y),m[y+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function jv(n){let e=new WeakMap;function t(o,a){return a===Jc?o.mapping=zs:a===$c&&(o.mapping=Hs),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Jc||a===$c)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Rc(c.height);return l.fromEquirectangularTexture(n,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var qr=4,$m=[.125,.215,.35,.446,.526,.582],Ys=20,Ku=new Li,jm=new Oe,Ju=null,$u=0,ju=0,Qu=!1,qs=(1+Math.sqrt(5))/2,Xr=1/qs,Qm=[new k(-qs,Xr,0),new k(qs,Xr,0),new k(-Xr,0,qs),new k(Xr,0,qs),new k(0,qs,-Xr),new k(0,qs,Xr),new k(-1,1,-1),new k(1,1,-1),new k(-1,1,1),new k(1,1,1)],Qv=new k,Zr=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100,r={}){let{size:o=256,position:a=Qv}=r;Ju=this._renderer.getRenderTarget(),$u=this._renderer.getActiveCubeFace(),ju=this._renderer.getActiveMipmapLevel(),Qu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,i,s,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ng(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=tg(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ju,$u,ju),this._renderer.xr.enabled=Qu,e.scissorTest=!1,Ol(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===zs||e.mapping===Hs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ju=this._renderer.getRenderTarget(),$u=this._renderer.getActiveCubeFace(),ju=this._renderer.getActiveMipmapLevel(),Qu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:qt,minFilter:qt,generateMipmaps:!1,type:Hr,format:En,colorSpace:Yt,depthBuffer:!1},s=eg(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=eg(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=e1(r)),this._blurMaterial=t1(r,e,t)}return s}_compileMaterial(e){let t=new tt(this._lodPlanes[0],e);this._renderer.compile(t,Ku)}_sceneToCubeUV(e,t,i,s,r){let c=new Ht(90,1,t,i),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(jm),u.toneMapping=Ni,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let x=new Zt({name:"PMREM.Background",side:Kt,depthWrite:!1,depthTest:!1}),m=new tt(new ts,x),p=!1,_=e.background;_?_.isColor&&(x.color.copy(_),e.background=null,p=!0):(x.color.copy(jm),p=!0);for(let v=0;v<6;v++){let y=v%3;y===0?(c.up.set(0,l[v],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[v],r.y,r.z)):y===1?(c.up.set(0,0,l[v]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[v],r.z)):(c.up.set(0,l[v],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[v]));let w=this._cubeSize;Ol(s,y*w,v>2?w:0,w,w),u.setRenderTarget(s),p&&u.render(m,c),u.render(e,c)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=d,u.autoClear=f,e.background=_}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===zs||e.mapping===Hs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=ng()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=tg());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new tt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;Ol(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(o,Ku)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Qm[(s-r-1)%Qm.length];this._blur(e,r-1,r,o,a)}t.autoClear=i}_blur(e,t,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,s,"latitudinal",r),this._halfBlur(o,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new tt(this._lodPlanes[s],l),f=l.uniforms,d=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Ys-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):Ys;m>Ys&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ys}`);let p=[],_=0;for(let E=0;E<Ys;++E){let R=E/x,M=Math.exp(-R*R/2);p.push(M),E===0?_+=M:E<m&&(_+=2*M)}for(let E=0;E<p.length;E++)p[E]=p[E]/_;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:v}=this;f.dTheta.value=g,f.mipInt.value=v-i;let y=this._sizeLods[s],w=3*y*(s>v-qr?s-v+qr:0),T=4*(this._cubeSize-y);Ol(t,w,T,3*y,2*y),c.setRenderTarget(t),c.render(u,Ku)}};function e1(n){let e=[],t=[],i=[],s=n,r=n-qr+1+$m.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let c=1/a;o>n-qr?c=$m[o-n+qr-1]:o===0&&(c=0),i.push(c);let l=1/(a-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,x=3,m=2,p=1,_=new Float32Array(x*g*d),v=new Float32Array(m*g*d),y=new Float32Array(p*g*d);for(let T=0;T<d;T++){let E=T%3*2/3-1,R=T>2?0:-1,M=[E,R,0,E+2/3,R,0,E+2/3,R+1,0,E,R,0,E+2/3,R+1,0,E,R+1,0];_.set(M,x*g*T),v.set(f,m*g*T);let b=[T,T,T,T,T,T];y.set(b,p*g*T)}let w=new Gt;w.setAttribute("position",new Rt(_,x)),w.setAttribute("uv",new Rt(v,m)),w.setAttribute("faceIndex",new Rt(y,p)),e.push(w),s>qr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function eg(n,e,t){let i=new si(n,e,t);return i.texture.mapping=na,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Ol(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function t1(n,e,t){let i=new Float32Array(Ys),s=new k(0,1,0);return new Zn({name:"SphericalGaussianBlur",defines:{n:Ys,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:hf(),fragmentShader:`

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
		`,blending:Ui,depthTest:!1,depthWrite:!1})}function tg(){return new Zn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:hf(),fragmentShader:`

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
		`,blending:Ui,depthTest:!1,depthWrite:!1})}function ng(){return new Zn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:hf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ui,depthTest:!1,depthWrite:!1})}function hf(){return`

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
	`}function n1(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let c=a.mapping,l=c===Jc||c===$c,h=c===zs||c===Hs;if(l||h){let u=e.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new Zr(n)),u=l?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return l&&d&&d.height>0||h&&d&&s(d)?(t===null&&(t=new Zr(n)),u=l?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function i1(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Rr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function s1(n,e,t,i){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(e.remove(d),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function c(u){let f=u.attributes;for(let d in f)e.update(f[d],n.ARRAY_BUFFER)}function l(u){let f=[],d=u.index,g=u.attributes.position,x=0;if(d!==null){let _=d.array;x=d.version;for(let v=0,y=_.length;v<y;v+=3){let w=_[v+0],T=_[v+1],E=_[v+2];f.push(w,T,T,E,E,w)}}else if(g!==void 0){let _=g.array;x=g.version;for(let v=0,y=_.length/3-1;v<y;v+=3){let w=v+0,T=v+1,E=v+2;f.push(w,T,T,E,E,w)}}else return;let m=new(Wu(f)?Uo:Do)(f,1);m.version=x;let p=r.get(u);p&&e.remove(p),r.set(u,m)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function r1(n,e,t){let i;function s(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,d){n.drawElements(i,d,r,f*o),t.update(d,i,1)}function l(f,d,g){g!==0&&(n.drawElementsInstanced(i,d,r,f*o,g),t.update(d,i,g))}function h(f,d,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];t.update(m,i,1)}function u(f,d,g,x){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)l(f[p]/o,d[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(i,d,0,r,f,0,x,0,g);let p=0;for(let _=0;_<g;_++)p+=d[_]*x[_];t.update(p,i,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function o1(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function a1(n,e,t){let i=new WeakMap,s=new ct;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=i.get(a);if(f===void 0||f.count!==u){let M=function(){E.dispose(),i.delete(a),a.removeEventListener("dispose",M)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],v=0;d===!0&&(v=1),g===!0&&(v=2),x===!0&&(v=3);let y=a.attributes.position.count*v,w=1;y>e.maxTextureSize&&(w=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let T=new Float32Array(y*w*4*u),E=new Po(T,y,w,u);E.type=Nn,E.needsUpdate=!0;let R=v*4;for(let b=0;b<u;b++){let P=m[b],U=p[b],L=_[b],B=y*w*4*b;for(let F=0;F<P.count;F++){let I=F*R;d===!0&&(s.fromBufferAttribute(P,F),T[B+I+0]=s.x,T[B+I+1]=s.y,T[B+I+2]=s.z,T[B+I+3]=0),g===!0&&(s.fromBufferAttribute(U,F),T[B+I+4]=s.x,T[B+I+5]=s.y,T[B+I+6]=s.z,T[B+I+7]=0),x===!0&&(s.fromBufferAttribute(L,F),T[B+I+8]=s.x,T[B+I+9]=s.y,T[B+I+10]=s.z,T[B+I+11]=L.itemSize===4?s.w:1)}}f={count:u,texture:E,size:new qe(y,w)},i.set(a,f),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let d=0;for(let x=0;x<l.length;x++)d+=l[x];let g=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(n,"morphTargetBaseInfluence",g),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function c1(n,e,t,i){let s=new WeakMap;function r(c){let l=i.render.frame,h=c.geometry,u=e.get(c,h);if(s.get(u)!==l&&(e.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return u}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var Mg=new Ot,ig=new Go(1,1),bg=new Po,Sg=new Ac,wg=new Fo,sg=[],rg=[],og=new Float32Array(16),ag=new Float32Array(9),cg=new Float32Array(4);function Kr(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=sg[s];if(r===void 0&&(r=new Float32Array(s),sg[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function Bt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function kt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function zl(n,e){let t=rg[e];t===void 0&&(t=new Int32Array(e),rg[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function l1(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function h1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bt(t,e))return;n.uniform2fv(this.addr,e),kt(t,e)}}function u1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Bt(t,e))return;n.uniform3fv(this.addr,e),kt(t,e)}}function f1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bt(t,e))return;n.uniform4fv(this.addr,e),kt(t,e)}}function d1(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Bt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),kt(t,e)}else{if(Bt(t,i))return;cg.set(i),n.uniformMatrix2fv(this.addr,!1,cg),kt(t,i)}}function p1(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Bt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),kt(t,e)}else{if(Bt(t,i))return;ag.set(i),n.uniformMatrix3fv(this.addr,!1,ag),kt(t,i)}}function m1(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Bt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),kt(t,e)}else{if(Bt(t,i))return;og.set(i),n.uniformMatrix4fv(this.addr,!1,og),kt(t,i)}}function g1(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function x1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bt(t,e))return;n.uniform2iv(this.addr,e),kt(t,e)}}function y1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Bt(t,e))return;n.uniform3iv(this.addr,e),kt(t,e)}}function _1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bt(t,e))return;n.uniform4iv(this.addr,e),kt(t,e)}}function v1(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function M1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bt(t,e))return;n.uniform2uiv(this.addr,e),kt(t,e)}}function b1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Bt(t,e))return;n.uniform3uiv(this.addr,e),kt(t,e)}}function S1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bt(t,e))return;n.uniform4uiv(this.addr,e),kt(t,e)}}function w1(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(ig.compareFunction=ku,r=ig):r=Mg,t.setTexture2D(e||r,s)}function T1(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Sg,s)}function A1(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||wg,s)}function E1(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||bg,s)}function R1(n){switch(n){case 5126:return l1;case 35664:return h1;case 35665:return u1;case 35666:return f1;case 35674:return d1;case 35675:return p1;case 35676:return m1;case 5124:case 35670:return g1;case 35667:case 35671:return x1;case 35668:case 35672:return y1;case 35669:case 35673:return _1;case 5125:return v1;case 36294:return M1;case 36295:return b1;case 36296:return S1;case 35678:case 36198:case 36298:case 36306:case 35682:return w1;case 35679:case 36299:case 36307:return T1;case 35680:case 36300:case 36308:case 36293:return A1;case 36289:case 36303:case 36311:case 36292:return E1}}function C1(n,e){n.uniform1fv(this.addr,e)}function I1(n,e){let t=Kr(e,this.size,2);n.uniform2fv(this.addr,t)}function P1(n,e){let t=Kr(e,this.size,3);n.uniform3fv(this.addr,t)}function L1(n,e){let t=Kr(e,this.size,4);n.uniform4fv(this.addr,t)}function D1(n,e){let t=Kr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function U1(n,e){let t=Kr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function N1(n,e){let t=Kr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function F1(n,e){n.uniform1iv(this.addr,e)}function O1(n,e){n.uniform2iv(this.addr,e)}function B1(n,e){n.uniform3iv(this.addr,e)}function k1(n,e){n.uniform4iv(this.addr,e)}function z1(n,e){n.uniform1uiv(this.addr,e)}function H1(n,e){n.uniform2uiv(this.addr,e)}function V1(n,e){n.uniform3uiv(this.addr,e)}function G1(n,e){n.uniform4uiv(this.addr,e)}function W1(n,e,t){let i=this.cache,s=e.length,r=zl(t,s);Bt(i,r)||(n.uniform1iv(this.addr,r),kt(i,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Mg,r[o])}function X1(n,e,t){let i=this.cache,s=e.length,r=zl(t,s);Bt(i,r)||(n.uniform1iv(this.addr,r),kt(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Sg,r[o])}function q1(n,e,t){let i=this.cache,s=e.length,r=zl(t,s);Bt(i,r)||(n.uniform1iv(this.addr,r),kt(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||wg,r[o])}function Y1(n,e,t){let i=this.cache,s=e.length,r=zl(t,s);Bt(i,r)||(n.uniform1iv(this.addr,r),kt(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||bg,r[o])}function Z1(n){switch(n){case 5126:return C1;case 35664:return I1;case 35665:return P1;case 35666:return L1;case 35674:return D1;case 35675:return U1;case 35676:return N1;case 5124:case 35670:return F1;case 35667:case 35671:return O1;case 35668:case 35672:return B1;case 35669:case 35673:return k1;case 5125:return z1;case 36294:return H1;case 36295:return V1;case 36296:return G1;case 35678:case 36198:case 36298:case 36306:case 35682:return W1;case 35679:case 36299:case 36307:return X1;case 35680:case 36300:case 36308:case 36293:return q1;case 36289:case 36303:case 36311:case 36292:return Y1}}var tf=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=R1(t.type)}},nf=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Z1(t.type)}},sf=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},ef=/(\w+)(\])?(\[|\.)?/g;function lg(n,e){n.seq.push(e),n.map[e.id]=e}function K1(n,e,t){let i=n.name,s=i.length;for(ef.lastIndex=0;;){let r=ef.exec(i),o=ef.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){lg(t,l===void 0?new tf(a,n,e):new nf(a,n,e));break}else{let u=t.map[a];u===void 0&&(u=new sf(a),lg(t,u)),t=u}}}var Yr=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);K1(r,o,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function hg(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var J1=37297,$1=0;function j1(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var ug=new Ye;function Q1(n){et._getMatrix(ug,et.workingColorSpace,n);let e=`mat3( ${ug.elements.map(t=>t.toFixed(4))} )`;switch(et.getTransfer(n)){case Co:return[e,"LinearTransferOETF"];case dt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function fg(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+j1(n.getShaderSource(e),a)}else return r}function eM(n,e){let t=Q1(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function tM(n,e){let t;switch(e){case Sm:t="Linear";break;case wm:t="Reinhard";break;case Tm:t="Cineon";break;case Am:t="ACESFilmic";break;case Rm:t="AgX";break;case Cm:t="Neutral";break;case Em:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Bl=new k;function nM(){et.getLuminanceCoefficients(Bl);let n=Bl.x.toFixed(4),e=Bl.y.toFixed(4),t=Bl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function iM(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ca).join(`
`)}function sM(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function rM(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function ca(n){return n!==""}function dg(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function pg(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var oM=/^[ \t]*#include +<([\w\d./]+)>/gm;function rf(n){return n.replace(oM,cM)}var aM=new Map;function cM(n,e){let t=Je[e];if(t===void 0){let i=aM.get(e);if(i!==void 0)t=Je[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return rf(t)}var lM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function mg(n){return n.replace(lM,hM)}function hM(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function gg(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function uM(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Au?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===nm?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===li&&(e="SHADOWMAP_TYPE_VSM"),e}function fM(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case zs:case Hs:e="ENVMAP_TYPE_CUBE";break;case na:e="ENVMAP_TYPE_CUBE_UV";break}return e}function dM(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Hs:e="ENVMAP_MODE_REFRACTION";break}return e}function pM(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Kc:e="ENVMAP_BLENDING_MULTIPLY";break;case Mm:e="ENVMAP_BLENDING_MIX";break;case bm:e="ENVMAP_BLENDING_ADD";break}return e}function mM(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function gM(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=uM(t),l=fM(t),h=dM(t),u=pM(t),f=mM(t),d=iM(t),g=sM(r),x=s.createProgram(),m,p,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ca).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ca).join(`
`),p.length>0&&(p+=`
`)):(m=[gg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ca).join(`
`),p=[gg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ni?"#define TONE_MAPPING":"",t.toneMapping!==Ni?Je.tonemapping_pars_fragment:"",t.toneMapping!==Ni?tM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Je.colorspace_pars_fragment,eM("linearToOutputTexel",t.outputColorSpace),nM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ca).join(`
`)),o=rf(o),o=dg(o,t),o=pg(o,t),a=rf(a),a=dg(a,t),a=pg(a,t),o=mg(o),a=mg(a),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Hu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Hu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=_+m+o,y=_+p+a,w=hg(s,s.VERTEX_SHADER,v),T=hg(s,s.FRAGMENT_SHADER,y);s.attachShader(x,w),s.attachShader(x,T),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function E(P){if(n.debug.checkShaderErrors){let U=s.getProgramInfoLog(x)||"",L=s.getShaderInfoLog(w)||"",B=s.getShaderInfoLog(T)||"",F=U.trim(),I=L.trim(),z=B.trim(),O=!0,q=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(O=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,w,T);else{let re=fg(s,w,"vertex"),ye=fg(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+F+`
`+re+`
`+ye)}else F!==""?console.warn("THREE.WebGLProgram: Program Info Log:",F):(I===""||z==="")&&(q=!1);q&&(P.diagnostics={runnable:O,programLog:F,vertexShader:{log:I,prefix:m},fragmentShader:{log:z,prefix:p}})}s.deleteShader(w),s.deleteShader(T),R=new Yr(s,x),M=rM(s,x)}let R;this.getUniforms=function(){return R===void 0&&E(this),R};let M;this.getAttributes=function(){return M===void 0&&E(this),M};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(x,J1)),b},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=$1++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=w,this.fragmentShader=T,this}var xM=0,of=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new af(e),t.set(e,i)),i}},af=class{constructor(e){this.id=xM++,this.code=e,this.usedTimes=0}};function yM(n,e,t,i,s,r,o){let a=new Lo,c=new of,l=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(M){return l.add(M),M===0?"uv":`uv${M}`}function m(M,b,P,U,L){let B=U.fog,F=L.geometry,I=M.isMeshStandardMaterial?U.environment:null,z=(M.isMeshStandardMaterial?t:e).get(M.envMap||I),O=z&&z.mapping===na?z.image.height:null,q=g[M.type];M.precision!==null&&(d=s.getMaxPrecision(M.precision),d!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",d,"instead."));let re=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,ye=re!==void 0?re.length:0,be=0;F.morphAttributes.position!==void 0&&(be=1),F.morphAttributes.normal!==void 0&&(be=2),F.morphAttributes.color!==void 0&&(be=3);let Fe,Ze,Ge,Q;if(q){let Me=hi[q];Fe=Me.vertexShader,Ze=Me.fragmentShader}else Fe=M.vertexShader,Ze=M.fragmentShader,c.update(M),Ge=c.getVertexShaderID(M),Q=c.getFragmentShaderID(M);let j=n.getRenderTarget(),le=n.state.buffers.depth.getReversed(),Ce=L.isInstancedMesh===!0,ue=L.isBatchedMesh===!0,Le=!!M.map,it=!!M.matcap,D=!!z,st=!!M.aoMap,Be=!!M.lightMap,Ue=!!M.bumpMap,Ee=!!M.normalMap,ge=!!M.displacementMap,me=!!M.emissiveMap,he=!!M.metalnessMap,yt=!!M.roughnessMap,De=M.anisotropy>0,C=M.clearcoat>0,S=M.dispersion>0,H=M.iridescence>0,ee=M.sheen>0,se=M.transmission>0,J=De&&!!M.anisotropyMap,_e=C&&!!M.clearcoatMap,fe=C&&!!M.clearcoatNormalMap,ve=C&&!!M.clearcoatRoughnessMap,Ae=H&&!!M.iridescenceMap,oe=H&&!!M.iridescenceThicknessMap,ne=ee&&!!M.sheenColorMap,xe=ee&&!!M.sheenRoughnessMap,X=!!M.specularMap,Z=!!M.specularColorMap,Te=!!M.specularIntensityMap,N=se&&!!M.transmissionMap,ae=se&&!!M.thicknessMap,de=!!M.gradientMap,Re=!!M.alphaMap,ce=M.alphaTest>0,ie=!!M.alphaHash,Pe=!!M.extensions,We=Ni;M.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(We=n.toneMapping);let ut={shaderID:q,shaderType:M.type,shaderName:M.name,vertexShader:Fe,fragmentShader:Ze,defines:M.defines,customVertexShaderID:Ge,customFragmentShaderID:Q,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:d,batching:ue,batchingColor:ue&&L._colorsTexture!==null,instancing:Ce,instancingColor:Ce&&L.instanceColor!==null,instancingMorph:Ce&&L.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:j===null?n.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:Yt,alphaToCoverage:!!M.alphaToCoverage,map:Le,matcap:it,envMap:D,envMapMode:D&&z.mapping,envMapCubeUVHeight:O,aoMap:st,lightMap:Be,bumpMap:Ue,normalMap:Ee,displacementMap:f&&ge,emissiveMap:me,normalMapObjectSpace:Ee&&M.normalMapType===Om,normalMapTangentSpace:Ee&&M.normalMapType===Nl,metalnessMap:he,roughnessMap:yt,anisotropy:De,anisotropyMap:J,clearcoat:C,clearcoatMap:_e,clearcoatNormalMap:fe,clearcoatRoughnessMap:ve,dispersion:S,iridescence:H,iridescenceMap:Ae,iridescenceThicknessMap:oe,sheen:ee,sheenColorMap:ne,sheenRoughnessMap:xe,specularMap:X,specularColorMap:Z,specularIntensityMap:Te,transmission:se,transmissionMap:N,thicknessMap:ae,gradientMap:de,opaque:M.transparent===!1&&M.blending===Cs&&M.alphaToCoverage===!1,alphaMap:Re,alphaTest:ce,alphaHash:ie,combine:M.combine,mapUv:Le&&x(M.map.channel),aoMapUv:st&&x(M.aoMap.channel),lightMapUv:Be&&x(M.lightMap.channel),bumpMapUv:Ue&&x(M.bumpMap.channel),normalMapUv:Ee&&x(M.normalMap.channel),displacementMapUv:ge&&x(M.displacementMap.channel),emissiveMapUv:me&&x(M.emissiveMap.channel),metalnessMapUv:he&&x(M.metalnessMap.channel),roughnessMapUv:yt&&x(M.roughnessMap.channel),anisotropyMapUv:J&&x(M.anisotropyMap.channel),clearcoatMapUv:_e&&x(M.clearcoatMap.channel),clearcoatNormalMapUv:fe&&x(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ve&&x(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Ae&&x(M.iridescenceMap.channel),iridescenceThicknessMapUv:oe&&x(M.iridescenceThicknessMap.channel),sheenColorMapUv:ne&&x(M.sheenColorMap.channel),sheenRoughnessMapUv:xe&&x(M.sheenRoughnessMap.channel),specularMapUv:X&&x(M.specularMap.channel),specularColorMapUv:Z&&x(M.specularColorMap.channel),specularIntensityMapUv:Te&&x(M.specularIntensityMap.channel),transmissionMapUv:N&&x(M.transmissionMap.channel),thicknessMapUv:ae&&x(M.thicknessMap.channel),alphaMapUv:Re&&x(M.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(Ee||De),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!F.attributes.uv&&(Le||Re),fog:!!B,useFog:M.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:le,skinning:L.isSkinnedMesh===!0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:ye,morphTextureStride:be,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:We,decodeVideoTexture:Le&&M.map.isVideoTexture===!0&&et.getTransfer(M.map.colorSpace)===dt,decodeVideoTextureEmissive:me&&M.emissiveMap.isVideoTexture===!0&&et.getTransfer(M.emissiveMap.colorSpace)===dt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===gn,flipSided:M.side===Kt,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Pe&&M.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Pe&&M.extensions.multiDraw===!0||ue)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return ut.vertexUv1s=l.has(1),ut.vertexUv2s=l.has(2),ut.vertexUv3s=l.has(3),l.clear(),ut}function p(M){let b=[];if(M.shaderID?b.push(M.shaderID):(b.push(M.customVertexShaderID),b.push(M.customFragmentShaderID)),M.defines!==void 0)for(let P in M.defines)b.push(P),b.push(M.defines[P]);return M.isRawShaderMaterial===!1&&(_(b,M),v(b,M),b.push(n.outputColorSpace)),b.push(M.customProgramCacheKey),b.join()}function _(M,b){M.push(b.precision),M.push(b.outputColorSpace),M.push(b.envMapMode),M.push(b.envMapCubeUVHeight),M.push(b.mapUv),M.push(b.alphaMapUv),M.push(b.lightMapUv),M.push(b.aoMapUv),M.push(b.bumpMapUv),M.push(b.normalMapUv),M.push(b.displacementMapUv),M.push(b.emissiveMapUv),M.push(b.metalnessMapUv),M.push(b.roughnessMapUv),M.push(b.anisotropyMapUv),M.push(b.clearcoatMapUv),M.push(b.clearcoatNormalMapUv),M.push(b.clearcoatRoughnessMapUv),M.push(b.iridescenceMapUv),M.push(b.iridescenceThicknessMapUv),M.push(b.sheenColorMapUv),M.push(b.sheenRoughnessMapUv),M.push(b.specularMapUv),M.push(b.specularColorMapUv),M.push(b.specularIntensityMapUv),M.push(b.transmissionMapUv),M.push(b.thicknessMapUv),M.push(b.combine),M.push(b.fogExp2),M.push(b.sizeAttenuation),M.push(b.morphTargetsCount),M.push(b.morphAttributeCount),M.push(b.numDirLights),M.push(b.numPointLights),M.push(b.numSpotLights),M.push(b.numSpotLightMaps),M.push(b.numHemiLights),M.push(b.numRectAreaLights),M.push(b.numDirLightShadows),M.push(b.numPointLightShadows),M.push(b.numSpotLightShadows),M.push(b.numSpotLightShadowsWithMaps),M.push(b.numLightProbes),M.push(b.shadowMapType),M.push(b.toneMapping),M.push(b.numClippingPlanes),M.push(b.numClipIntersection),M.push(b.depthPacking)}function v(M,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),b.gradientMap&&a.enable(22),M.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),M.push(a.mask)}function y(M){let b=g[M.type],P;if(b){let U=hi[b];P=Zm.clone(U.uniforms)}else P=M.uniforms;return P}function w(M,b){let P;for(let U=0,L=h.length;U<L;U++){let B=h[U];if(B.cacheKey===b){P=B,++P.usedTimes;break}}return P===void 0&&(P=new gM(n,b,M,r),h.push(P)),P}function T(M){if(--M.usedTimes===0){let b=h.indexOf(M);h[b]=h[h.length-1],h.pop(),M.destroy()}}function E(M){c.remove(M)}function R(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:y,acquireProgram:w,releaseProgram:T,releaseShaderCache:E,programs:h,dispose:R}}function _M(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function vM(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function xg(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function yg(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(u,f,d,g,x,m){let p=n[e];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},n[e]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=x,p.group=m),e++,p}function a(u,f,d,g,x,m){let p=o(u,f,d,g,x,m);d.transmission>0?i.push(p):d.transparent===!0?s.push(p):t.push(p)}function c(u,f,d,g,x,m){let p=o(u,f,d,g,x,m);d.transmission>0?i.unshift(p):d.transparent===!0?s.unshift(p):t.unshift(p)}function l(u,f){t.length>1&&t.sort(u||vM),i.length>1&&i.sort(f||xg),s.length>1&&s.sort(f||xg)}function h(){for(let u=e,f=n.length;u<f;u++){let d=n[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function MM(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new yg,n.set(i,[o])):s>=r.length?(o=new yg,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function bM(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new k,color:new Oe};break;case"SpotLight":t={position:new k,direction:new k,color:new Oe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new k,color:new Oe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new k,skyColor:new Oe,groundColor:new Oe};break;case"RectAreaLight":t={color:new Oe,position:new k,halfWidth:new k,halfHeight:new k};break}return n[e.id]=t,t}}}function SM(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var wM=0;function TM(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function AM(n){let e=new bM,t=SM(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new k);let s=new k,r=new Ke,o=new Ke;function a(l){let h=0,u=0,f=0;for(let M=0;M<9;M++)i.probe[M].set(0,0,0);let d=0,g=0,x=0,m=0,p=0,_=0,v=0,y=0,w=0,T=0,E=0;l.sort(TM);for(let M=0,b=l.length;M<b;M++){let P=l[M],U=P.color,L=P.intensity,B=P.distance,F=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=U.r*L,u+=U.g*L,f+=U.b*L;else if(P.isLightProbe){for(let I=0;I<9;I++)i.probe[I].addScaledVector(P.sh.coefficients[I],L);E++}else if(P.isDirectionalLight){let I=e.get(P);if(I.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let z=P.shadow,O=t.get(P);O.shadowIntensity=z.intensity,O.shadowBias=z.bias,O.shadowNormalBias=z.normalBias,O.shadowRadius=z.radius,O.shadowMapSize=z.mapSize,i.directionalShadow[d]=O,i.directionalShadowMap[d]=F,i.directionalShadowMatrix[d]=P.shadow.matrix,_++}i.directional[d]=I,d++}else if(P.isSpotLight){let I=e.get(P);I.position.setFromMatrixPosition(P.matrixWorld),I.color.copy(U).multiplyScalar(L),I.distance=B,I.coneCos=Math.cos(P.angle),I.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),I.decay=P.decay,i.spot[x]=I;let z=P.shadow;if(P.map&&(i.spotLightMap[w]=P.map,w++,z.updateMatrices(P),P.castShadow&&T++),i.spotLightMatrix[x]=z.matrix,P.castShadow){let O=t.get(P);O.shadowIntensity=z.intensity,O.shadowBias=z.bias,O.shadowNormalBias=z.normalBias,O.shadowRadius=z.radius,O.shadowMapSize=z.mapSize,i.spotShadow[x]=O,i.spotShadowMap[x]=F,y++}x++}else if(P.isRectAreaLight){let I=e.get(P);I.color.copy(U).multiplyScalar(L),I.halfWidth.set(P.width*.5,0,0),I.halfHeight.set(0,P.height*.5,0),i.rectArea[m]=I,m++}else if(P.isPointLight){let I=e.get(P);if(I.color.copy(P.color).multiplyScalar(P.intensity),I.distance=P.distance,I.decay=P.decay,P.castShadow){let z=P.shadow,O=t.get(P);O.shadowIntensity=z.intensity,O.shadowBias=z.bias,O.shadowNormalBias=z.normalBias,O.shadowRadius=z.radius,O.shadowMapSize=z.mapSize,O.shadowCameraNear=z.camera.near,O.shadowCameraFar=z.camera.far,i.pointShadow[g]=O,i.pointShadowMap[g]=F,i.pointShadowMatrix[g]=P.shadow.matrix,v++}i.point[g]=I,g++}else if(P.isHemisphereLight){let I=e.get(P);I.skyColor.copy(P.color).multiplyScalar(L),I.groundColor.copy(P.groundColor).multiplyScalar(L),i.hemi[p]=I,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Se.LTC_FLOAT_1,i.rectAreaLTC2=Se.LTC_FLOAT_2):(i.rectAreaLTC1=Se.LTC_HALF_1,i.rectAreaLTC2=Se.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;let R=i.hash;(R.directionalLength!==d||R.pointLength!==g||R.spotLength!==x||R.rectAreaLength!==m||R.hemiLength!==p||R.numDirectionalShadows!==_||R.numPointShadows!==v||R.numSpotShadows!==y||R.numSpotMaps!==w||R.numLightProbes!==E)&&(i.directional.length=d,i.spot.length=x,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=_,i.directionalShadowMap.length=_,i.pointShadow.length=v,i.pointShadowMap.length=v,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=_,i.pointShadowMatrix.length=v,i.spotLightMatrix.length=y+w-T,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=T,i.numLightProbes=E,R.directionalLength=d,R.pointLength=g,R.spotLength=x,R.rectAreaLength=m,R.hemiLength=p,R.numDirectionalShadows=_,R.numPointShadows=v,R.numSpotShadows=y,R.numSpotMaps=w,R.numLightProbes=E,i.version=wM++)}function c(l,h){let u=0,f=0,d=0,g=0,x=0,m=h.matrixWorldInverse;for(let p=0,_=l.length;p<_;p++){let v=l[p];if(v.isDirectionalLight){let y=i.directional[u];y.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),u++}else if(v.isSpotLight){let y=i.spot[d];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),d++}else if(v.isRectAreaLight){let y=i.rectArea[g];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(m),o.identity(),r.copy(v.matrixWorld),r.premultiply(m),o.extractRotation(r),y.halfWidth.set(v.width*.5,0,0),y.halfHeight.set(0,v.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),g++}else if(v.isPointLight){let y=i.point[f];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(m),f++}else if(v.isHemisphereLight){let y=i.hemi[x];y.direction.setFromMatrixPosition(v.matrixWorld),y.direction.transformDirection(m),x++}}}return{setup:a,setupView:c,state:i}}function _g(n){let e=new AM(n),t=[],i=[];function s(h){l.camera=h,t.length=0,i.length=0}function r(h){t.push(h)}function o(h){i.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function EM(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new _g(n),e.set(s,[a])):r>=o.length?(a=new _g(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var RM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,CM=`uniform sampler2D shadow_pass;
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
}`;function IM(n,e,t){let i=new Ur,s=new qe,r=new qe,o=new ct,a=new Lc({depthPacking:Fm}),c=new Dc,l={},h=t.maxTextureSize,u={[Yn]:Kt,[Kt]:Yn,[gn]:gn},f=new Zn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new qe},radius:{value:4}},vertexShader:RM,fragmentShader:CM}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new Gt;g.setAttribute("position",new Rt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new tt(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Au;let p=this.type;this.render=function(T,E,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;let M=n.getRenderTarget(),b=n.getActiveCubeFace(),P=n.getActiveMipmapLevel(),U=n.state;U.setBlending(Ui),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let L=p!==li&&this.type===li,B=p===li&&this.type!==li;for(let F=0,I=T.length;F<I;F++){let z=T[F],O=z.shadow;if(O===void 0){console.warn("THREE.WebGLShadowMap:",z,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);let q=O.getFrameExtents();if(s.multiply(q),r.copy(O.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/q.x),s.x=r.x*q.x,O.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/q.y),s.y=r.y*q.y,O.mapSize.y=r.y)),O.map===null||L===!0||B===!0){let ye=this.type!==li?{minFilter:Xt,magFilter:Xt}:{};O.map!==null&&O.map.dispose(),O.map=new si(s.x,s.y,ye),O.map.texture.name=z.name+".shadowMap",O.camera.updateProjectionMatrix()}n.setRenderTarget(O.map),n.clear();let re=O.getViewportCount();for(let ye=0;ye<re;ye++){let be=O.getViewport(ye);o.set(r.x*be.x,r.y*be.y,r.x*be.z,r.y*be.w),U.viewport(o),O.updateMatrices(z,ye),i=O.getFrustum(),y(E,R,O.camera,z,this.type)}O.isPointLightShadow!==!0&&this.type===li&&_(O,R),O.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(M,b,P)};function _(T,E){let R=e.update(x);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new si(s.x,s.y)),f.uniforms.shadow_pass.value=T.map.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(E,null,R,f,x,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(E,null,R,d,x,null)}function v(T,E,R,M){let b=null,P=R.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(P!==void 0)b=P;else if(b=R.isPointLight===!0?c:a,n.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){let U=b.uuid,L=E.uuid,B=l[U];B===void 0&&(B={},l[U]=B);let F=B[L];F===void 0&&(F=b.clone(),B[L]=F,E.addEventListener("dispose",w)),b=F}if(b.visible=E.visible,b.wireframe=E.wireframe,M===li?b.side=E.shadowSide!==null?E.shadowSide:E.side:b.side=E.shadowSide!==null?E.shadowSide:u[E.side],b.alphaMap=E.alphaMap,b.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,b.map=E.map,b.clipShadows=E.clipShadows,b.clippingPlanes=E.clippingPlanes,b.clipIntersection=E.clipIntersection,b.displacementMap=E.displacementMap,b.displacementScale=E.displacementScale,b.displacementBias=E.displacementBias,b.wireframeLinewidth=E.wireframeLinewidth,b.linewidth=E.linewidth,R.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let U=n.properties.get(b);U.light=R}return b}function y(T,E,R,M,b){if(T.visible===!1)return;if(T.layers.test(E.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&b===li)&&(!T.frustumCulled||i.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,T.matrixWorld);let L=e.update(T),B=T.material;if(Array.isArray(B)){let F=L.groups;for(let I=0,z=F.length;I<z;I++){let O=F[I],q=B[O.materialIndex];if(q&&q.visible){let re=v(T,q,M,b);T.onBeforeShadow(n,T,E,R,L,re,O),n.renderBufferDirect(R,null,L,re,T,O),T.onAfterShadow(n,T,E,R,L,re,O)}}}else if(B.visible){let F=v(T,B,M,b);T.onBeforeShadow(n,T,E,R,L,F,null),n.renderBufferDirect(R,null,L,F,T,null),T.onAfterShadow(n,T,E,R,L,F,null)}}let U=T.children;for(let L=0,B=U.length;L<B;L++)y(U[L],E,R,M,b)}function w(T){T.target.removeEventListener("dispose",w);for(let R in l){let M=l[R],b=T.target.uuid;b in M&&(M[b].dispose(),delete M[b])}}}var PM={[Vc]:Gc,[Wc]:Yc,[Xc]:Zc,[Is]:qc,[Gc]:Vc,[Yc]:Wc,[Zc]:Xc,[qc]:Is};function LM(n,e){function t(){let N=!1,ae=new ct,de=null,Re=new ct(0,0,0,0);return{setMask:function(ce){de!==ce&&!N&&(n.colorMask(ce,ce,ce,ce),de=ce)},setLocked:function(ce){N=ce},setClear:function(ce,ie,Pe,We,ut){ut===!0&&(ce*=We,ie*=We,Pe*=We),ae.set(ce,ie,Pe,We),Re.equals(ae)===!1&&(n.clearColor(ce,ie,Pe,We),Re.copy(ae))},reset:function(){N=!1,de=null,Re.set(-1,0,0,0)}}}function i(){let N=!1,ae=!1,de=null,Re=null,ce=null;return{setReversed:function(ie){if(ae!==ie){let Pe=e.get("EXT_clip_control");ie?Pe.clipControlEXT(Pe.LOWER_LEFT_EXT,Pe.ZERO_TO_ONE_EXT):Pe.clipControlEXT(Pe.LOWER_LEFT_EXT,Pe.NEGATIVE_ONE_TO_ONE_EXT),ae=ie;let We=ce;ce=null,this.setClear(We)}},getReversed:function(){return ae},setTest:function(ie){ie?j(n.DEPTH_TEST):le(n.DEPTH_TEST)},setMask:function(ie){de!==ie&&!N&&(n.depthMask(ie),de=ie)},setFunc:function(ie){if(ae&&(ie=PM[ie]),Re!==ie){switch(ie){case Vc:n.depthFunc(n.NEVER);break;case Gc:n.depthFunc(n.ALWAYS);break;case Wc:n.depthFunc(n.LESS);break;case Is:n.depthFunc(n.LEQUAL);break;case Xc:n.depthFunc(n.EQUAL);break;case qc:n.depthFunc(n.GEQUAL);break;case Yc:n.depthFunc(n.GREATER);break;case Zc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Re=ie}},setLocked:function(ie){N=ie},setClear:function(ie){ce!==ie&&(ae&&(ie=1-ie),n.clearDepth(ie),ce=ie)},reset:function(){N=!1,de=null,Re=null,ce=null,ae=!1}}}function s(){let N=!1,ae=null,de=null,Re=null,ce=null,ie=null,Pe=null,We=null,ut=null;return{setTest:function(Me){N||(Me?j(n.STENCIL_TEST):le(n.STENCIL_TEST))},setMask:function(Me){ae!==Me&&!N&&(n.stencilMask(Me),ae=Me)},setFunc:function(Me,rt,St){(de!==Me||Re!==rt||ce!==St)&&(n.stencilFunc(Me,rt,St),de=Me,Re=rt,ce=St)},setOp:function(Me,rt,St){(ie!==Me||Pe!==rt||We!==St)&&(n.stencilOp(Me,rt,St),ie=Me,Pe=rt,We=St)},setLocked:function(Me){N=Me},setClear:function(Me){ut!==Me&&(n.clearStencil(Me),ut=Me)},reset:function(){N=!1,ae=null,de=null,Re=null,ce=null,ie=null,Pe=null,We=null,ut=null}}}let r=new t,o=new i,a=new s,c=new WeakMap,l=new WeakMap,h={},u={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,_=null,v=null,y=null,w=null,T=null,E=new Oe(0,0,0),R=0,M=!1,b=null,P=null,U=null,L=null,B=null,F=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),I=!1,z=0,O=n.getParameter(n.VERSION);O.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(O)[1]),I=z>=1):O.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),I=z>=2);let q=null,re={},ye=n.getParameter(n.SCISSOR_BOX),be=n.getParameter(n.VIEWPORT),Fe=new ct().fromArray(ye),Ze=new ct().fromArray(be);function Ge(N,ae,de,Re){let ce=new Uint8Array(4),ie=n.createTexture();n.bindTexture(N,ie),n.texParameteri(N,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(N,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Pe=0;Pe<de;Pe++)N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY?n.texImage3D(ae,0,n.RGBA,1,1,Re,0,n.RGBA,n.UNSIGNED_BYTE,ce):n.texImage2D(ae+Pe,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ce);return ie}let Q={};Q[n.TEXTURE_2D]=Ge(n.TEXTURE_2D,n.TEXTURE_2D,1),Q[n.TEXTURE_CUBE_MAP]=Ge(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Q[n.TEXTURE_2D_ARRAY]=Ge(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Q[n.TEXTURE_3D]=Ge(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),j(n.DEPTH_TEST),o.setFunc(Is),Ue(!1),Ee(Tu),j(n.CULL_FACE),st(Ui);function j(N){h[N]!==!0&&(n.enable(N),h[N]=!0)}function le(N){h[N]!==!1&&(n.disable(N),h[N]=!1)}function Ce(N,ae){return u[N]!==ae?(n.bindFramebuffer(N,ae),u[N]=ae,N===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=ae),N===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=ae),!0):!1}function ue(N,ae){let de=d,Re=!1;if(N){de=f.get(ae),de===void 0&&(de=[],f.set(ae,de));let ce=N.textures;if(de.length!==ce.length||de[0]!==n.COLOR_ATTACHMENT0){for(let ie=0,Pe=ce.length;ie<Pe;ie++)de[ie]=n.COLOR_ATTACHMENT0+ie;de.length=ce.length,Re=!0}}else de[0]!==n.BACK&&(de[0]=n.BACK,Re=!0);Re&&n.drawBuffers(de)}function Le(N){return g!==N?(n.useProgram(N),g=N,!0):!1}let it={[Qi]:n.FUNC_ADD,[sm]:n.FUNC_SUBTRACT,[rm]:n.FUNC_REVERSE_SUBTRACT};it[om]=n.MIN,it[am]=n.MAX;let D={[cm]:n.ZERO,[lm]:n.ONE,[hm]:n.SRC_COLOR,[Mc]:n.SRC_ALPHA,[gm]:n.SRC_ALPHA_SATURATE,[pm]:n.DST_COLOR,[fm]:n.DST_ALPHA,[um]:n.ONE_MINUS_SRC_COLOR,[bc]:n.ONE_MINUS_SRC_ALPHA,[mm]:n.ONE_MINUS_DST_COLOR,[dm]:n.ONE_MINUS_DST_ALPHA,[xm]:n.CONSTANT_COLOR,[ym]:n.ONE_MINUS_CONSTANT_COLOR,[_m]:n.CONSTANT_ALPHA,[vm]:n.ONE_MINUS_CONSTANT_ALPHA};function st(N,ae,de,Re,ce,ie,Pe,We,ut,Me){if(N===Ui){x===!0&&(le(n.BLEND),x=!1);return}if(x===!1&&(j(n.BLEND),x=!0),N!==im){if(N!==m||Me!==M){if((p!==Qi||y!==Qi)&&(n.blendEquation(n.FUNC_ADD),p=Qi,y=Qi),Me)switch(N){case Cs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Eu:n.blendFunc(n.ONE,n.ONE);break;case Ru:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Cu:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case Cs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Eu:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Ru:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Cu:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}_=null,v=null,w=null,T=null,E.set(0,0,0),R=0,m=N,M=Me}return}ce=ce||ae,ie=ie||de,Pe=Pe||Re,(ae!==p||ce!==y)&&(n.blendEquationSeparate(it[ae],it[ce]),p=ae,y=ce),(de!==_||Re!==v||ie!==w||Pe!==T)&&(n.blendFuncSeparate(D[de],D[Re],D[ie],D[Pe]),_=de,v=Re,w=ie,T=Pe),(We.equals(E)===!1||ut!==R)&&(n.blendColor(We.r,We.g,We.b,ut),E.copy(We),R=ut),m=N,M=!1}function Be(N,ae){N.side===gn?le(n.CULL_FACE):j(n.CULL_FACE);let de=N.side===Kt;ae&&(de=!de),Ue(de),N.blending===Cs&&N.transparent===!1?st(Ui):st(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),r.setMask(N.colorWrite);let Re=N.stencilWrite;a.setTest(Re),Re&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),me(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?j(n.SAMPLE_ALPHA_TO_COVERAGE):le(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ue(N){b!==N&&(N?n.frontFace(n.CW):n.frontFace(n.CCW),b=N)}function Ee(N){N!==em?(j(n.CULL_FACE),N!==P&&(N===Tu?n.cullFace(n.BACK):N===tm?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):le(n.CULL_FACE),P=N}function ge(N){N!==U&&(I&&n.lineWidth(N),U=N)}function me(N,ae,de){N?(j(n.POLYGON_OFFSET_FILL),(L!==ae||B!==de)&&(n.polygonOffset(ae,de),L=ae,B=de)):le(n.POLYGON_OFFSET_FILL)}function he(N){N?j(n.SCISSOR_TEST):le(n.SCISSOR_TEST)}function yt(N){N===void 0&&(N=n.TEXTURE0+F-1),q!==N&&(n.activeTexture(N),q=N)}function De(N,ae,de){de===void 0&&(q===null?de=n.TEXTURE0+F-1:de=q);let Re=re[de];Re===void 0&&(Re={type:void 0,texture:void 0},re[de]=Re),(Re.type!==N||Re.texture!==ae)&&(q!==de&&(n.activeTexture(de),q=de),n.bindTexture(N,ae||Q[N]),Re.type=N,Re.texture=ae)}function C(){let N=re[q];N!==void 0&&N.type!==void 0&&(n.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function S(){try{n.compressedTexImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function H(){try{n.compressedTexImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ee(){try{n.texSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function se(){try{n.texSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function J(){try{n.compressedTexSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function _e(){try{n.compressedTexSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function fe(){try{n.texStorage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ve(){try{n.texStorage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ae(){try{n.texImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function oe(){try{n.texImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ne(N){Fe.equals(N)===!1&&(n.scissor(N.x,N.y,N.z,N.w),Fe.copy(N))}function xe(N){Ze.equals(N)===!1&&(n.viewport(N.x,N.y,N.z,N.w),Ze.copy(N))}function X(N,ae){let de=l.get(ae);de===void 0&&(de=new WeakMap,l.set(ae,de));let Re=de.get(N);Re===void 0&&(Re=n.getUniformBlockIndex(ae,N.name),de.set(N,Re))}function Z(N,ae){let Re=l.get(ae).get(N);c.get(ae)!==Re&&(n.uniformBlockBinding(ae,Re,N.__bindingPointIndex),c.set(ae,Re))}function Te(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},q=null,re={},u={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,_=null,v=null,y=null,w=null,T=null,E=new Oe(0,0,0),R=0,M=!1,b=null,P=null,U=null,L=null,B=null,Fe.set(0,0,n.canvas.width,n.canvas.height),Ze.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:j,disable:le,bindFramebuffer:Ce,drawBuffers:ue,useProgram:Le,setBlending:st,setMaterial:Be,setFlipSided:Ue,setCullFace:Ee,setLineWidth:ge,setPolygonOffset:me,setScissorTest:he,activeTexture:yt,bindTexture:De,unbindTexture:C,compressedTexImage2D:S,compressedTexImage3D:H,texImage2D:Ae,texImage3D:oe,updateUBOMapping:X,uniformBlockBinding:Z,texStorage2D:fe,texStorage3D:ve,texSubImage2D:ee,texSubImage3D:se,compressedTexSubImage2D:J,compressedTexSubImage3D:_e,scissor:ne,viewport:xe,reset:Te}}function DM(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new qe,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,S){return d?new OffscreenCanvas(C,S):Er("canvas")}function x(C,S,H){let ee=1,se=De(C);if((se.width>H||se.height>H)&&(ee=H/Math.max(se.width,se.height)),ee<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let J=Math.floor(ee*se.width),_e=Math.floor(ee*se.height);u===void 0&&(u=g(J,_e));let fe=S?g(J,_e):u;return fe.width=J,fe.height=_e,fe.getContext("2d").drawImage(C,0,0,J,_e),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+se.width+"x"+se.height+") to ("+J+"x"+_e+")."),fe}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+se.width+"x"+se.height+")."),C;return C}function m(C){return C.generateMipmaps}function p(C){n.generateMipmap(C)}function _(C){return C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?n.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function v(C,S,H,ee,se=!1){if(C!==null){if(n[C]!==void 0)return n[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let J=S;if(S===n.RED&&(H===n.FLOAT&&(J=n.R32F),H===n.HALF_FLOAT&&(J=n.R16F),H===n.UNSIGNED_BYTE&&(J=n.R8)),S===n.RED_INTEGER&&(H===n.UNSIGNED_BYTE&&(J=n.R8UI),H===n.UNSIGNED_SHORT&&(J=n.R16UI),H===n.UNSIGNED_INT&&(J=n.R32UI),H===n.BYTE&&(J=n.R8I),H===n.SHORT&&(J=n.R16I),H===n.INT&&(J=n.R32I)),S===n.RG&&(H===n.FLOAT&&(J=n.RG32F),H===n.HALF_FLOAT&&(J=n.RG16F),H===n.UNSIGNED_BYTE&&(J=n.RG8)),S===n.RG_INTEGER&&(H===n.UNSIGNED_BYTE&&(J=n.RG8UI),H===n.UNSIGNED_SHORT&&(J=n.RG16UI),H===n.UNSIGNED_INT&&(J=n.RG32UI),H===n.BYTE&&(J=n.RG8I),H===n.SHORT&&(J=n.RG16I),H===n.INT&&(J=n.RG32I)),S===n.RGB_INTEGER&&(H===n.UNSIGNED_BYTE&&(J=n.RGB8UI),H===n.UNSIGNED_SHORT&&(J=n.RGB16UI),H===n.UNSIGNED_INT&&(J=n.RGB32UI),H===n.BYTE&&(J=n.RGB8I),H===n.SHORT&&(J=n.RGB16I),H===n.INT&&(J=n.RGB32I)),S===n.RGBA_INTEGER&&(H===n.UNSIGNED_BYTE&&(J=n.RGBA8UI),H===n.UNSIGNED_SHORT&&(J=n.RGBA16UI),H===n.UNSIGNED_INT&&(J=n.RGBA32UI),H===n.BYTE&&(J=n.RGBA8I),H===n.SHORT&&(J=n.RGBA16I),H===n.INT&&(J=n.RGBA32I)),S===n.RGB&&(H===n.UNSIGNED_INT_5_9_9_9_REV&&(J=n.RGB9_E5),H===n.UNSIGNED_INT_10F_11F_11F_REV&&(J=n.R11F_G11F_B10F)),S===n.RGBA){let _e=se?Co:et.getTransfer(ee);H===n.FLOAT&&(J=n.RGBA32F),H===n.HALF_FLOAT&&(J=n.RGBA16F),H===n.UNSIGNED_BYTE&&(J=_e===dt?n.SRGB8_ALPHA8:n.RGBA8),H===n.UNSIGNED_SHORT_4_4_4_4&&(J=n.RGBA4),H===n.UNSIGNED_SHORT_5_5_5_1&&(J=n.RGB5_A1)}return(J===n.R16F||J===n.R32F||J===n.RG16F||J===n.RG32F||J===n.RGBA16F||J===n.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function y(C,S){let H;return C?S===null||S===ss||S===Vr?H=n.DEPTH24_STENCIL8:S===Nn?H=n.DEPTH32F_STENCIL8:S===zr&&(H=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===ss||S===Vr?H=n.DEPTH_COMPONENT24:S===Nn?H=n.DEPTH_COMPONENT32F:S===zr&&(H=n.DEPTH_COMPONENT16),H}function w(C,S){return m(C)===!0||C.isFramebufferTexture&&C.minFilter!==Xt&&C.minFilter!==qt?Math.log2(Math.max(S.width,S.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?S.mipmaps.length:1}function T(C){let S=C.target;S.removeEventListener("dispose",T),R(S),S.isVideoTexture&&h.delete(S)}function E(C){let S=C.target;S.removeEventListener("dispose",E),b(S)}function R(C){let S=i.get(C);if(S.__webglInit===void 0)return;let H=C.source,ee=f.get(H);if(ee){let se=ee[S.__cacheKey];se.usedTimes--,se.usedTimes===0&&M(C),Object.keys(ee).length===0&&f.delete(H)}i.remove(C)}function M(C){let S=i.get(C);n.deleteTexture(S.__webglTexture);let H=C.source,ee=f.get(H);delete ee[S.__cacheKey],o.memory.textures--}function b(C){let S=i.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),i.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(S.__webglFramebuffer[ee]))for(let se=0;se<S.__webglFramebuffer[ee].length;se++)n.deleteFramebuffer(S.__webglFramebuffer[ee][se]);else n.deleteFramebuffer(S.__webglFramebuffer[ee]);S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer[ee])}else{if(Array.isArray(S.__webglFramebuffer))for(let ee=0;ee<S.__webglFramebuffer.length;ee++)n.deleteFramebuffer(S.__webglFramebuffer[ee]);else n.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&n.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let ee=0;ee<S.__webglColorRenderbuffer.length;ee++)S.__webglColorRenderbuffer[ee]&&n.deleteRenderbuffer(S.__webglColorRenderbuffer[ee]);S.__webglDepthRenderbuffer&&n.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let H=C.textures;for(let ee=0,se=H.length;ee<se;ee++){let J=i.get(H[ee]);J.__webglTexture&&(n.deleteTexture(J.__webglTexture),o.memory.textures--),i.remove(H[ee])}i.remove(C)}let P=0;function U(){P=0}function L(){let C=P;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),P+=1,C}function B(C){let S=[];return S.push(C.wrapS),S.push(C.wrapT),S.push(C.wrapR||0),S.push(C.magFilter),S.push(C.minFilter),S.push(C.anisotropy),S.push(C.internalFormat),S.push(C.format),S.push(C.type),S.push(C.generateMipmaps),S.push(C.premultiplyAlpha),S.push(C.flipY),S.push(C.unpackAlignment),S.push(C.colorSpace),S.join()}function F(C,S){let H=i.get(C);if(C.isVideoTexture&&he(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&H.__version!==C.version){let ee=C.image;if(ee===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ee.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Q(H,C,S);return}}else C.isExternalTexture&&(H.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,H.__webglTexture,n.TEXTURE0+S)}function I(C,S){let H=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&H.__version!==C.version){Q(H,C,S);return}t.bindTexture(n.TEXTURE_2D_ARRAY,H.__webglTexture,n.TEXTURE0+S)}function z(C,S){let H=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&H.__version!==C.version){Q(H,C,S);return}t.bindTexture(n.TEXTURE_3D,H.__webglTexture,n.TEXTURE0+S)}function O(C,S){let H=i.get(C);if(C.version>0&&H.__version!==C.version){j(H,C,S);return}t.bindTexture(n.TEXTURE_CUBE_MAP,H.__webglTexture,n.TEXTURE0+S)}let q={[es]:n.REPEAT,[ti]:n.CLAMP_TO_EDGE,[Tr]:n.MIRRORED_REPEAT},re={[Xt]:n.NEAREST,[jc]:n.NEAREST_MIPMAP_NEAREST,[Vs]:n.NEAREST_MIPMAP_LINEAR,[qt]:n.LINEAR,[kr]:n.LINEAR_MIPMAP_NEAREST,[Kn]:n.LINEAR_MIPMAP_LINEAR},ye={[Bm]:n.NEVER,[Wm]:n.ALWAYS,[km]:n.LESS,[ku]:n.LEQUAL,[zm]:n.EQUAL,[Gm]:n.GEQUAL,[Hm]:n.GREATER,[Vm]:n.NOTEQUAL};function be(C,S){if(S.type===Nn&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===qt||S.magFilter===kr||S.magFilter===Vs||S.magFilter===Kn||S.minFilter===qt||S.minFilter===kr||S.minFilter===Vs||S.minFilter===Kn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(C,n.TEXTURE_WRAP_S,q[S.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,q[S.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,q[S.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,re[S.magFilter]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,re[S.minFilter]),S.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,ye[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Xt||S.minFilter!==Vs&&S.minFilter!==Kn||S.type===Nn&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){let H=e.get("EXT_texture_filter_anisotropic");n.texParameterf(C,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function Fe(C,S){let H=!1;C.__webglInit===void 0&&(C.__webglInit=!0,S.addEventListener("dispose",T));let ee=S.source,se=f.get(ee);se===void 0&&(se={},f.set(ee,se));let J=B(S);if(J!==C.__cacheKey){se[J]===void 0&&(se[J]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,H=!0),se[J].usedTimes++;let _e=se[C.__cacheKey];_e!==void 0&&(se[C.__cacheKey].usedTimes--,_e.usedTimes===0&&M(S)),C.__cacheKey=J,C.__webglTexture=se[J].texture}return H}function Ze(C,S,H){return Math.floor(Math.floor(C/H)/S)}function Ge(C,S,H,ee){let J=C.updateRanges;if(J.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,S.width,S.height,H,ee,S.data);else{J.sort((oe,ne)=>oe.start-ne.start);let _e=0;for(let oe=1;oe<J.length;oe++){let ne=J[_e],xe=J[oe],X=ne.start+ne.count,Z=Ze(xe.start,S.width,4),Te=Ze(ne.start,S.width,4);xe.start<=X+1&&Z===Te&&Ze(xe.start+xe.count-1,S.width,4)===Z?ne.count=Math.max(ne.count,xe.start+xe.count-ne.start):(++_e,J[_e]=xe)}J.length=_e+1;let fe=n.getParameter(n.UNPACK_ROW_LENGTH),ve=n.getParameter(n.UNPACK_SKIP_PIXELS),Ae=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,S.width);for(let oe=0,ne=J.length;oe<ne;oe++){let xe=J[oe],X=Math.floor(xe.start/4),Z=Math.ceil(xe.count/4),Te=X%S.width,N=Math.floor(X/S.width),ae=Z,de=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Te),n.pixelStorei(n.UNPACK_SKIP_ROWS,N),t.texSubImage2D(n.TEXTURE_2D,0,Te,N,ae,de,H,ee,S.data)}C.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,fe),n.pixelStorei(n.UNPACK_SKIP_PIXELS,ve),n.pixelStorei(n.UNPACK_SKIP_ROWS,Ae)}}function Q(C,S,H){let ee=n.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(ee=n.TEXTURE_2D_ARRAY),S.isData3DTexture&&(ee=n.TEXTURE_3D);let se=Fe(C,S),J=S.source;t.bindTexture(ee,C.__webglTexture,n.TEXTURE0+H);let _e=i.get(J);if(J.version!==_e.__version||se===!0){t.activeTexture(n.TEXTURE0+H);let fe=et.getPrimaries(et.workingColorSpace),ve=S.colorSpace===Fi?null:et.getPrimaries(S.colorSpace),Ae=S.colorSpace===Fi||fe===ve?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ae);let oe=x(S.image,!1,s.maxTextureSize);oe=yt(S,oe);let ne=r.convert(S.format,S.colorSpace),xe=r.convert(S.type),X=v(S.internalFormat,ne,xe,S.colorSpace,S.isVideoTexture);be(ee,S);let Z,Te=S.mipmaps,N=S.isVideoTexture!==!0,ae=_e.__version===void 0||se===!0,de=J.dataReady,Re=w(S,oe);if(S.isDepthTexture)X=y(S.format===Gr,S.type),ae&&(N?t.texStorage2D(n.TEXTURE_2D,1,X,oe.width,oe.height):t.texImage2D(n.TEXTURE_2D,0,X,oe.width,oe.height,0,ne,xe,null));else if(S.isDataTexture)if(Te.length>0){N&&ae&&t.texStorage2D(n.TEXTURE_2D,Re,X,Te[0].width,Te[0].height);for(let ce=0,ie=Te.length;ce<ie;ce++)Z=Te[ce],N?de&&t.texSubImage2D(n.TEXTURE_2D,ce,0,0,Z.width,Z.height,ne,xe,Z.data):t.texImage2D(n.TEXTURE_2D,ce,X,Z.width,Z.height,0,ne,xe,Z.data);S.generateMipmaps=!1}else N?(ae&&t.texStorage2D(n.TEXTURE_2D,Re,X,oe.width,oe.height),de&&Ge(S,oe,ne,xe)):t.texImage2D(n.TEXTURE_2D,0,X,oe.width,oe.height,0,ne,xe,oe.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){N&&ae&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Re,X,Te[0].width,Te[0].height,oe.depth);for(let ce=0,ie=Te.length;ce<ie;ce++)if(Z=Te[ce],S.format!==En)if(ne!==null)if(N){if(de)if(S.layerUpdates.size>0){let Pe=Zu(Z.width,Z.height,S.format,S.type);for(let We of S.layerUpdates){let ut=Z.data.subarray(We*Pe/Z.data.BYTES_PER_ELEMENT,(We+1)*Pe/Z.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ce,0,0,We,Z.width,Z.height,1,ne,ut)}S.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ce,0,0,0,Z.width,Z.height,oe.depth,ne,Z.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ce,X,Z.width,Z.height,oe.depth,0,Z.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else N?de&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ce,0,0,0,Z.width,Z.height,oe.depth,ne,xe,Z.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ce,X,Z.width,Z.height,oe.depth,0,ne,xe,Z.data)}else{N&&ae&&t.texStorage2D(n.TEXTURE_2D,Re,X,Te[0].width,Te[0].height);for(let ce=0,ie=Te.length;ce<ie;ce++)Z=Te[ce],S.format!==En?ne!==null?N?de&&t.compressedTexSubImage2D(n.TEXTURE_2D,ce,0,0,Z.width,Z.height,ne,Z.data):t.compressedTexImage2D(n.TEXTURE_2D,ce,X,Z.width,Z.height,0,Z.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):N?de&&t.texSubImage2D(n.TEXTURE_2D,ce,0,0,Z.width,Z.height,ne,xe,Z.data):t.texImage2D(n.TEXTURE_2D,ce,X,Z.width,Z.height,0,ne,xe,Z.data)}else if(S.isDataArrayTexture)if(N){if(ae&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Re,X,oe.width,oe.height,oe.depth),de)if(S.layerUpdates.size>0){let ce=Zu(oe.width,oe.height,S.format,S.type);for(let ie of S.layerUpdates){let Pe=oe.data.subarray(ie*ce/oe.data.BYTES_PER_ELEMENT,(ie+1)*ce/oe.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ie,oe.width,oe.height,1,ne,xe,Pe)}S.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,oe.width,oe.height,oe.depth,ne,xe,oe.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,X,oe.width,oe.height,oe.depth,0,ne,xe,oe.data);else if(S.isData3DTexture)N?(ae&&t.texStorage3D(n.TEXTURE_3D,Re,X,oe.width,oe.height,oe.depth),de&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,oe.width,oe.height,oe.depth,ne,xe,oe.data)):t.texImage3D(n.TEXTURE_3D,0,X,oe.width,oe.height,oe.depth,0,ne,xe,oe.data);else if(S.isFramebufferTexture){if(ae)if(N)t.texStorage2D(n.TEXTURE_2D,Re,X,oe.width,oe.height);else{let ce=oe.width,ie=oe.height;for(let Pe=0;Pe<Re;Pe++)t.texImage2D(n.TEXTURE_2D,Pe,X,ce,ie,0,ne,xe,null),ce>>=1,ie>>=1}}else if(Te.length>0){if(N&&ae){let ce=De(Te[0]);t.texStorage2D(n.TEXTURE_2D,Re,X,ce.width,ce.height)}for(let ce=0,ie=Te.length;ce<ie;ce++)Z=Te[ce],N?de&&t.texSubImage2D(n.TEXTURE_2D,ce,0,0,ne,xe,Z):t.texImage2D(n.TEXTURE_2D,ce,X,ne,xe,Z);S.generateMipmaps=!1}else if(N){if(ae){let ce=De(oe);t.texStorage2D(n.TEXTURE_2D,Re,X,ce.width,ce.height)}de&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ne,xe,oe)}else t.texImage2D(n.TEXTURE_2D,0,X,ne,xe,oe);m(S)&&p(ee),_e.__version=J.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function j(C,S,H){if(S.image.length!==6)return;let ee=Fe(C,S),se=S.source;t.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+H);let J=i.get(se);if(se.version!==J.__version||ee===!0){t.activeTexture(n.TEXTURE0+H);let _e=et.getPrimaries(et.workingColorSpace),fe=S.colorSpace===Fi?null:et.getPrimaries(S.colorSpace),ve=S.colorSpace===Fi||_e===fe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ve);let Ae=S.isCompressedTexture||S.image[0].isCompressedTexture,oe=S.image[0]&&S.image[0].isDataTexture,ne=[];for(let ie=0;ie<6;ie++)!Ae&&!oe?ne[ie]=x(S.image[ie],!0,s.maxCubemapSize):ne[ie]=oe?S.image[ie].image:S.image[ie],ne[ie]=yt(S,ne[ie]);let xe=ne[0],X=r.convert(S.format,S.colorSpace),Z=r.convert(S.type),Te=v(S.internalFormat,X,Z,S.colorSpace),N=S.isVideoTexture!==!0,ae=J.__version===void 0||ee===!0,de=se.dataReady,Re=w(S,xe);be(n.TEXTURE_CUBE_MAP,S);let ce;if(Ae){N&&ae&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Re,Te,xe.width,xe.height);for(let ie=0;ie<6;ie++){ce=ne[ie].mipmaps;for(let Pe=0;Pe<ce.length;Pe++){let We=ce[Pe];S.format!==En?X!==null?N?de&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Pe,0,0,We.width,We.height,X,We.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Pe,Te,We.width,We.height,0,We.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):N?de&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Pe,0,0,We.width,We.height,X,Z,We.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Pe,Te,We.width,We.height,0,X,Z,We.data)}}}else{if(ce=S.mipmaps,N&&ae){ce.length>0&&Re++;let ie=De(ne[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Re,Te,ie.width,ie.height)}for(let ie=0;ie<6;ie++)if(oe){N?de&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,0,0,ne[ie].width,ne[ie].height,X,Z,ne[ie].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,Te,ne[ie].width,ne[ie].height,0,X,Z,ne[ie].data);for(let Pe=0;Pe<ce.length;Pe++){let ut=ce[Pe].image[ie].image;N?de&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Pe+1,0,0,ut.width,ut.height,X,Z,ut.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Pe+1,Te,ut.width,ut.height,0,X,Z,ut.data)}}else{N?de&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,0,0,X,Z,ne[ie]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,Te,X,Z,ne[ie]);for(let Pe=0;Pe<ce.length;Pe++){let We=ce[Pe];N?de&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Pe+1,0,0,X,Z,We.image[ie]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Pe+1,Te,X,Z,We.image[ie])}}}m(S)&&p(n.TEXTURE_CUBE_MAP),J.__version=se.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function le(C,S,H,ee,se,J){let _e=r.convert(H.format,H.colorSpace),fe=r.convert(H.type),ve=v(H.internalFormat,_e,fe,H.colorSpace),Ae=i.get(S),oe=i.get(H);if(oe.__renderTarget=S,!Ae.__hasExternalTextures){let ne=Math.max(1,S.width>>J),xe=Math.max(1,S.height>>J);se===n.TEXTURE_3D||se===n.TEXTURE_2D_ARRAY?t.texImage3D(se,J,ve,ne,xe,S.depth,0,_e,fe,null):t.texImage2D(se,J,ve,ne,xe,0,_e,fe,null)}t.bindFramebuffer(n.FRAMEBUFFER,C),me(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ee,se,oe.__webglTexture,0,ge(S)):(se===n.TEXTURE_2D||se>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&se<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ee,se,oe.__webglTexture,J),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ce(C,S,H){if(n.bindRenderbuffer(n.RENDERBUFFER,C),S.depthBuffer){let ee=S.depthTexture,se=ee&&ee.isDepthTexture?ee.type:null,J=y(S.stencilBuffer,se),_e=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,fe=ge(S);me(S)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,fe,J,S.width,S.height):H?n.renderbufferStorageMultisample(n.RENDERBUFFER,fe,J,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,J,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,_e,n.RENDERBUFFER,C)}else{let ee=S.textures;for(let se=0;se<ee.length;se++){let J=ee[se],_e=r.convert(J.format,J.colorSpace),fe=r.convert(J.type),ve=v(J.internalFormat,_e,fe,J.colorSpace),Ae=ge(S);H&&me(S)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ae,ve,S.width,S.height):me(S)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ae,ve,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,ve,S.width,S.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ue(C,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,C),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ee=i.get(S.depthTexture);ee.__renderTarget=S,(!ee.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),F(S.depthTexture,0);let se=ee.__webglTexture,J=ge(S);if(S.depthTexture.format===Ar)me(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,se,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,se,0);else if(S.depthTexture.format===Gr)me(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,se,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,se,0);else throw new Error("Unknown depthTexture format")}function Le(C){let S=i.get(C),H=C.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==C.depthTexture){let ee=C.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),ee){let se=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,ee.removeEventListener("dispose",se)};ee.addEventListener("dispose",se),S.__depthDisposeCallback=se}S.__boundDepthTexture=ee}if(C.depthTexture&&!S.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");let ee=C.texture.mipmaps;ee&&ee.length>0?ue(S.__webglFramebuffer[0],C):ue(S.__webglFramebuffer,C)}else if(H){S.__webglDepthbuffer=[];for(let ee=0;ee<6;ee++)if(t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[ee]),S.__webglDepthbuffer[ee]===void 0)S.__webglDepthbuffer[ee]=n.createRenderbuffer(),Ce(S.__webglDepthbuffer[ee],C,!1);else{let se=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,J=S.__webglDepthbuffer[ee];n.bindRenderbuffer(n.RENDERBUFFER,J),n.framebufferRenderbuffer(n.FRAMEBUFFER,se,n.RENDERBUFFER,J)}}else{let ee=C.texture.mipmaps;if(ee&&ee.length>0?t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=n.createRenderbuffer(),Ce(S.__webglDepthbuffer,C,!1);else{let se=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,J=S.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,J),n.framebufferRenderbuffer(n.FRAMEBUFFER,se,n.RENDERBUFFER,J)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function it(C,S,H){let ee=i.get(C);S!==void 0&&le(ee.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),H!==void 0&&Le(C)}function D(C){let S=C.texture,H=i.get(C),ee=i.get(S);C.addEventListener("dispose",E);let se=C.textures,J=C.isWebGLCubeRenderTarget===!0,_e=se.length>1;if(_e||(ee.__webglTexture===void 0&&(ee.__webglTexture=n.createTexture()),ee.__version=S.version,o.memory.textures++),J){H.__webglFramebuffer=[];for(let fe=0;fe<6;fe++)if(S.mipmaps&&S.mipmaps.length>0){H.__webglFramebuffer[fe]=[];for(let ve=0;ve<S.mipmaps.length;ve++)H.__webglFramebuffer[fe][ve]=n.createFramebuffer()}else H.__webglFramebuffer[fe]=n.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){H.__webglFramebuffer=[];for(let fe=0;fe<S.mipmaps.length;fe++)H.__webglFramebuffer[fe]=n.createFramebuffer()}else H.__webglFramebuffer=n.createFramebuffer();if(_e)for(let fe=0,ve=se.length;fe<ve;fe++){let Ae=i.get(se[fe]);Ae.__webglTexture===void 0&&(Ae.__webglTexture=n.createTexture(),o.memory.textures++)}if(C.samples>0&&me(C)===!1){H.__webglMultisampledFramebuffer=n.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let fe=0;fe<se.length;fe++){let ve=se[fe];H.__webglColorRenderbuffer[fe]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,H.__webglColorRenderbuffer[fe]);let Ae=r.convert(ve.format,ve.colorSpace),oe=r.convert(ve.type),ne=v(ve.internalFormat,Ae,oe,ve.colorSpace,C.isXRRenderTarget===!0),xe=ge(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,xe,ne,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+fe,n.RENDERBUFFER,H.__webglColorRenderbuffer[fe])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&(H.__webglDepthRenderbuffer=n.createRenderbuffer(),Ce(H.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(J){t.bindTexture(n.TEXTURE_CUBE_MAP,ee.__webglTexture),be(n.TEXTURE_CUBE_MAP,S);for(let fe=0;fe<6;fe++)if(S.mipmaps&&S.mipmaps.length>0)for(let ve=0;ve<S.mipmaps.length;ve++)le(H.__webglFramebuffer[fe][ve],C,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,ve);else le(H.__webglFramebuffer[fe],C,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0);m(S)&&p(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(_e){for(let fe=0,ve=se.length;fe<ve;fe++){let Ae=se[fe],oe=i.get(Ae),ne=n.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ne=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ne,oe.__webglTexture),be(ne,Ae),le(H.__webglFramebuffer,C,Ae,n.COLOR_ATTACHMENT0+fe,ne,0),m(Ae)&&p(ne)}t.unbindTexture()}else{let fe=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(fe=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(fe,ee.__webglTexture),be(fe,S),S.mipmaps&&S.mipmaps.length>0)for(let ve=0;ve<S.mipmaps.length;ve++)le(H.__webglFramebuffer[ve],C,S,n.COLOR_ATTACHMENT0,fe,ve);else le(H.__webglFramebuffer,C,S,n.COLOR_ATTACHMENT0,fe,0);m(S)&&p(fe),t.unbindTexture()}C.depthBuffer&&Le(C)}function st(C){let S=C.textures;for(let H=0,ee=S.length;H<ee;H++){let se=S[H];if(m(se)){let J=_(C),_e=i.get(se).__webglTexture;t.bindTexture(J,_e),p(J),t.unbindTexture()}}}let Be=[],Ue=[];function Ee(C){if(C.samples>0){if(me(C)===!1){let S=C.textures,H=C.width,ee=C.height,se=n.COLOR_BUFFER_BIT,J=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,_e=i.get(C),fe=S.length>1;if(fe)for(let Ae=0;Ae<S.length;Ae++)t.bindFramebuffer(n.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ae,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,_e.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ae,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,_e.__webglMultisampledFramebuffer);let ve=C.texture.mipmaps;ve&&ve.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,_e.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,_e.__webglFramebuffer);for(let Ae=0;Ae<S.length;Ae++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(se|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(se|=n.STENCIL_BUFFER_BIT)),fe){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,_e.__webglColorRenderbuffer[Ae]);let oe=i.get(S[Ae]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,oe,0)}n.blitFramebuffer(0,0,H,ee,0,0,H,ee,se,n.NEAREST),c===!0&&(Be.length=0,Ue.length=0,Be.push(n.COLOR_ATTACHMENT0+Ae),C.depthBuffer&&C.resolveDepthBuffer===!1&&(Be.push(J),Ue.push(J),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Ue)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Be))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),fe)for(let Ae=0;Ae<S.length;Ae++){t.bindFramebuffer(n.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ae,n.RENDERBUFFER,_e.__webglColorRenderbuffer[Ae]);let oe=i.get(S[Ae]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,_e.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ae,n.TEXTURE_2D,oe,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,_e.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&c){let S=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[S])}}}function ge(C){return Math.min(s.maxSamples,C.samples)}function me(C){let S=i.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function he(C){let S=o.render.frame;h.get(C)!==S&&(h.set(C,S),C.update())}function yt(C,S){let H=C.colorSpace,ee=C.format,se=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||H!==Yt&&H!==Fi&&(et.getTransfer(H)===dt?(ee!==En||se!==Jn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),S}function De(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=L,this.resetTextureUnits=U,this.setTexture2D=F,this.setTexture2DArray=I,this.setTexture3D=z,this.setTextureCube=O,this.rebindTextures=it,this.setupRenderTarget=D,this.updateRenderTargetMipmap=st,this.updateMultisampleRenderTarget=Ee,this.setupDepthRenderbuffer=Le,this.setupFrameBufferTexture=le,this.useMultisampledRTT=me}function UM(n,e){function t(i,s=Fi){let r,o=et.getTransfer(s);if(i===Jn)return n.UNSIGNED_BYTE;if(i===el)return n.UNSIGNED_SHORT_4_4_4_4;if(i===tl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Du)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Uu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Pu)return n.BYTE;if(i===Lu)return n.SHORT;if(i===zr)return n.UNSIGNED_SHORT;if(i===Qc)return n.INT;if(i===ss)return n.UNSIGNED_INT;if(i===Nn)return n.FLOAT;if(i===Hr)return n.HALF_FLOAT;if(i===Nu)return n.ALPHA;if(i===Fu)return n.RGB;if(i===En)return n.RGBA;if(i===Ar)return n.DEPTH_COMPONENT;if(i===Gr)return n.DEPTH_STENCIL;if(i===nl)return n.RED;if(i===il)return n.RED_INTEGER;if(i===Ou)return n.RG;if(i===sl)return n.RG_INTEGER;if(i===rl)return n.RGBA_INTEGER;if(i===ia||i===sa||i===ra||i===oa)if(o===dt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ia)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===sa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ra)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===oa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ia)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===sa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ra)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===oa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ol||i===al||i===cl||i===ll)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===ol)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===al)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===cl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ll)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===hl||i===ul||i===fl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===hl||i===ul)return o===dt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===fl)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===dl||i===pl||i===ml||i===gl||i===xl||i===yl||i===_l||i===vl||i===Ml||i===bl||i===Sl||i===wl||i===Tl||i===Al)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===dl)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===pl)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ml)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===gl)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===xl)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===yl)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===_l)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===vl)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ml)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===bl)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Sl)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===wl)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Tl)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Al)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===El||i===Rl||i===Cl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===El)return o===dt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Rl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Cl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Il||i===Pl||i===Ll||i===Dl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Il)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Pl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ll)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Dl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Vr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var NM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,FM=`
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

}`,cf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Wo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Zn({vertexShader:NM,fragmentShader:FM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new tt(new Ri(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},lf=class extends ii{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,g=null,x=typeof XRWebGLBinding<"u",m=new cf,p={},_=t.getContextAttributes(),v=null,y=null,w=[],T=[],E=new qe,R=null,M=new Ht;M.viewport=new ct;let b=new Ht;b.viewport=new ct;let P=[M,b],U=new kc,L=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let j=w[Q];return j===void 0&&(j=new Ir,w[Q]=j),j.getTargetRaySpace()},this.getControllerGrip=function(Q){let j=w[Q];return j===void 0&&(j=new Ir,w[Q]=j),j.getGripSpace()},this.getHand=function(Q){let j=w[Q];return j===void 0&&(j=new Ir,w[Q]=j),j.getHandSpace()};function F(Q){let j=T.indexOf(Q.inputSource);if(j===-1)return;let le=w[j];le!==void 0&&(le.update(Q.inputSource,Q.frame,l||o),le.dispatchEvent({type:Q.type,data:Q.inputSource}))}function I(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",I),s.removeEventListener("inputsourceschange",z);for(let Q=0;Q<w.length;Q++){let j=T[Q];j!==null&&(T[Q]=null,w[Q].disconnect(j))}L=null,B=null,m.reset();for(let Q in p)delete p[Q];e.setRenderTarget(v),d=null,f=null,u=null,s=null,y=null,Ge.stop(),i.isPresenting=!1,e.setPixelRatio(R),e.setSize(E.width,E.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){r=Q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){a=Q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Q){l=Q},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Q){if(s=Q,s!==null){if(v=e.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",I),s.addEventListener("inputsourceschange",z),_.xrCompatible!==!0&&await t.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(E),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let le=null,Ce=null,ue=null;_.depth&&(ue=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,le=_.stencil?Gr:Ar,Ce=_.stencil?Vr:ss);let Le={colorFormat:t.RGBA8,depthFormat:ue,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Le),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),y=new si(f.textureWidth,f.textureHeight,{format:En,type:Jn,depthTexture:new Go(f.textureWidth,f.textureHeight,Ce,void 0,void 0,void 0,void 0,void 0,void 0,le),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let le={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,le),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new si(d.framebufferWidth,d.framebufferHeight,{format:En,type:Jn,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Ge.setContext(s),Ge.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function z(Q){for(let j=0;j<Q.removed.length;j++){let le=Q.removed[j],Ce=T.indexOf(le);Ce>=0&&(T[Ce]=null,w[Ce].disconnect(le))}for(let j=0;j<Q.added.length;j++){let le=Q.added[j],Ce=T.indexOf(le);if(Ce===-1){for(let Le=0;Le<w.length;Le++)if(Le>=T.length){T.push(le),Ce=Le;break}else if(T[Le]===null){T[Le]=le,Ce=Le;break}if(Ce===-1)break}let ue=w[Ce];ue&&ue.connect(le)}}let O=new k,q=new k;function re(Q,j,le){O.setFromMatrixPosition(j.matrixWorld),q.setFromMatrixPosition(le.matrixWorld);let Ce=O.distanceTo(q),ue=j.projectionMatrix.elements,Le=le.projectionMatrix.elements,it=ue[14]/(ue[10]-1),D=ue[14]/(ue[10]+1),st=(ue[9]+1)/ue[5],Be=(ue[9]-1)/ue[5],Ue=(ue[8]-1)/ue[0],Ee=(Le[8]+1)/Le[0],ge=it*Ue,me=it*Ee,he=Ce/(-Ue+Ee),yt=he*-Ue;if(j.matrixWorld.decompose(Q.position,Q.quaternion,Q.scale),Q.translateX(yt),Q.translateZ(he),Q.matrixWorld.compose(Q.position,Q.quaternion,Q.scale),Q.matrixWorldInverse.copy(Q.matrixWorld).invert(),ue[10]===-1)Q.projectionMatrix.copy(j.projectionMatrix),Q.projectionMatrixInverse.copy(j.projectionMatrixInverse);else{let De=it+he,C=D+he,S=ge-yt,H=me+(Ce-yt),ee=st*D/C*De,se=Be*D/C*De;Q.projectionMatrix.makePerspective(S,H,ee,se,De,C),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert()}}function ye(Q,j){j===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(j.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(s===null)return;let j=Q.near,le=Q.far;m.texture!==null&&(m.depthNear>0&&(j=m.depthNear),m.depthFar>0&&(le=m.depthFar)),U.near=b.near=M.near=j,U.far=b.far=M.far=le,(L!==U.near||B!==U.far)&&(s.updateRenderState({depthNear:U.near,depthFar:U.far}),L=U.near,B=U.far),U.layers.mask=Q.layers.mask|6,M.layers.mask=U.layers.mask&3,b.layers.mask=U.layers.mask&5;let Ce=Q.parent,ue=U.cameras;ye(U,Ce);for(let Le=0;Le<ue.length;Le++)ye(ue[Le],Ce);ue.length===2?re(U,M,b):U.projectionMatrix.copy(M.projectionMatrix),be(Q,U,Ce)};function be(Q,j,le){le===null?Q.matrix.copy(j.matrixWorld):(Q.matrix.copy(le.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(j.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(j.projectionMatrix),Q.projectionMatrixInverse.copy(j.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=Ds*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(Q){c=Q,f!==null&&(f.fixedFoveation=Q),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Q)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(U)},this.getCameraTexture=function(Q){return p[Q]};let Fe=null;function Ze(Q,j){if(h=j.getViewerPose(l||o),g=j,h!==null){let le=h.views;d!==null&&(e.setRenderTargetFramebuffer(y,d.framebuffer),e.setRenderTarget(y));let Ce=!1;le.length!==U.cameras.length&&(U.cameras.length=0,Ce=!0);for(let D=0;D<le.length;D++){let st=le[D],Be=null;if(d!==null)Be=d.getViewport(st);else{let Ee=u.getViewSubImage(f,st);Be=Ee.viewport,D===0&&(e.setRenderTargetTextures(y,Ee.colorTexture,Ee.depthStencilTexture),e.setRenderTarget(y))}let Ue=P[D];Ue===void 0&&(Ue=new Ht,Ue.layers.enable(D),Ue.viewport=new ct,P[D]=Ue),Ue.matrix.fromArray(st.transform.matrix),Ue.matrix.decompose(Ue.position,Ue.quaternion,Ue.scale),Ue.projectionMatrix.fromArray(st.projectionMatrix),Ue.projectionMatrixInverse.copy(Ue.projectionMatrix).invert(),Ue.viewport.set(Be.x,Be.y,Be.width,Be.height),D===0&&(U.matrix.copy(Ue.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),Ce===!0&&U.cameras.push(Ue)}let ue=s.enabledFeatures;if(ue&&ue.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=i.getBinding();let D=u.getDepthInformation(le[0]);D&&D.isValid&&D.texture&&m.init(D,s.renderState)}if(ue&&ue.includes("camera-access")&&x){e.state.unbindTexture(),u=i.getBinding();for(let D=0;D<le.length;D++){let st=le[D].camera;if(st){let Be=p[st];Be||(Be=new Wo,p[st]=Be);let Ue=u.getCameraImage(st);Be.sourceTexture=Ue}}}}for(let le=0;le<w.length;le++){let Ce=T[le],ue=w[le];Ce!==null&&ue!==void 0&&ue.update(Ce,j,l||o)}Fe&&Fe(Q,j),j.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:j}),g=null}let Ge=new vg;Ge.setAnimationLoop(Ze),this.setAnimationLoop=function(Q){Fe=Q},this.dispose=function(){}}},Xs=new Dn,OM=new Ke;function BM(n,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,Xu(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,_,v,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,y)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,_,v):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Kt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Kt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let _=e.get(p),v=_.envMap,y=_.envMapRotation;v&&(m.envMap.value=v,Xs.copy(y),Xs.x*=-1,Xs.y*=-1,Xs.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Xs.y*=-1,Xs.z*=-1),m.envMapRotation.value.setFromMatrix4(OM.makeRotationFromEuler(Xs)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,_,v){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*_,m.scale.value=v*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,_){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Kt&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let _=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function kM(n,e,t,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(_,v){let y=v.program;i.uniformBlockBinding(_,y)}function l(_,v){let y=s[_.id];y===void 0&&(g(_),y=h(_),s[_.id]=y,_.addEventListener("dispose",m));let w=v.program;i.updateUBOMapping(_,w);let T=e.render.frame;r[_.id]!==T&&(f(_),r[_.id]=T)}function h(_){let v=u();_.__bindingPointIndex=v;let y=n.createBuffer(),w=_.__size,T=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,w,T),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,v,y),y}function u(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(_){let v=s[_.id],y=_.uniforms,w=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,v);for(let T=0,E=y.length;T<E;T++){let R=Array.isArray(y[T])?y[T]:[y[T]];for(let M=0,b=R.length;M<b;M++){let P=R[M];if(d(P,T,M,w)===!0){let U=P.__offset,L=Array.isArray(P.value)?P.value:[P.value],B=0;for(let F=0;F<L.length;F++){let I=L[F],z=x(I);typeof I=="number"||typeof I=="boolean"?(P.__data[0]=I,n.bufferSubData(n.UNIFORM_BUFFER,U+B,P.__data)):I.isMatrix3?(P.__data[0]=I.elements[0],P.__data[1]=I.elements[1],P.__data[2]=I.elements[2],P.__data[3]=0,P.__data[4]=I.elements[3],P.__data[5]=I.elements[4],P.__data[6]=I.elements[5],P.__data[7]=0,P.__data[8]=I.elements[6],P.__data[9]=I.elements[7],P.__data[10]=I.elements[8],P.__data[11]=0):(I.toArray(P.__data,B),B+=z.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,U,P.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(_,v,y,w){let T=_.value,E=v+"_"+y;if(w[E]===void 0)return typeof T=="number"||typeof T=="boolean"?w[E]=T:w[E]=T.clone(),!0;{let R=w[E];if(typeof T=="number"||typeof T=="boolean"){if(R!==T)return w[E]=T,!0}else if(R.equals(T)===!1)return R.copy(T),!0}return!1}function g(_){let v=_.uniforms,y=0,w=16;for(let E=0,R=v.length;E<R;E++){let M=Array.isArray(v[E])?v[E]:[v[E]];for(let b=0,P=M.length;b<P;b++){let U=M[b],L=Array.isArray(U.value)?U.value:[U.value];for(let B=0,F=L.length;B<F;B++){let I=L[B],z=x(I),O=y%w,q=O%z.boundary,re=O+q;y+=q,re!==0&&w-re<z.storage&&(y+=w-re),U.__data=new Float32Array(z.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=y,y+=z.storage}}}let T=y%w;return T>0&&(y+=w-T),_.__size=y,_.__cache={},this}function x(_){let v={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(v.boundary=4,v.storage=4):_.isVector2?(v.boundary=8,v.storage=8):_.isVector3||_.isColor?(v.boundary=16,v.storage=12):_.isVector4?(v.boundary=16,v.storage=16):_.isMatrix3?(v.boundary=48,v.storage=48):_.isMatrix4?(v.boundary=64,v.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),v}function m(_){let v=_.target;v.removeEventListener("dispose",m);let y=o.indexOf(v.__bindingPointIndex);o.splice(y,1),n.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function p(){for(let _ in s)n.deleteBuffer(s[_]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}var kl=class{constructor(e={}){let{canvas:t=Xm(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,_=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ni,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,w=!1;this._outputColorSpace=At;let T=0,E=0,R=null,M=-1,b=null,P=new ct,U=new ct,L=null,B=new Oe(0),F=0,I=t.width,z=t.height,O=1,q=null,re=null,ye=new ct(0,0,I,z),be=new ct(0,0,I,z),Fe=!1,Ze=new Ur,Ge=!1,Q=!1,j=new Ke,le=new k,Ce=new ct,ue={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Le=!1;function it(){return R===null?O:1}let D=i;function st(A,G){return t.getContext(A,G)}try{let A={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",de,!1),t.addEventListener("webglcontextrestored",Re,!1),t.addEventListener("webglcontextcreationerror",ce,!1),D===null){let G="webgl2";if(D=st(G,A),D===null)throw st(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let Be,Ue,Ee,ge,me,he,yt,De,C,S,H,ee,se,J,_e,fe,ve,Ae,oe,ne,xe,X,Z,Te;function N(){Be=new i1(D),Be.init(),X=new UM(D,Be),Ue=new Jv(D,Be,e,X),Ee=new LM(D,Be),Ue.reversedDepthBuffer&&f&&Ee.buffers.depth.setReversed(!0),ge=new o1(D),me=new _M,he=new DM(D,Be,Ee,me,Ue,X,ge),yt=new jv(y),De=new n1(y),C=new fy(D),Z=new Zv(D,C),S=new s1(D,C,ge,Z),H=new c1(D,S,C,ge),oe=new a1(D,Ue,he),fe=new $v(me),ee=new yM(y,yt,De,Be,Ue,Z,fe),se=new BM(y,me),J=new MM,_e=new EM(Be),Ae=new Yv(y,yt,De,Ee,H,d,c),ve=new IM(y,H,Ue),Te=new kM(D,ge,Ue,Ee),ne=new Kv(D,Be,ge),xe=new r1(D,Be,ge),ge.programs=ee.programs,y.capabilities=Ue,y.extensions=Be,y.properties=me,y.renderLists=J,y.shadowMap=ve,y.state=Ee,y.info=ge}N();let ae=new lf(y,D);this.xr=ae,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let A=Be.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=Be.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return O},this.setPixelRatio=function(A){A!==void 0&&(O=A,this.setSize(I,z,!1))},this.getSize=function(A){return A.set(I,z)},this.setSize=function(A,G,K=!0){if(ae.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}I=A,z=G,t.width=Math.floor(A*O),t.height=Math.floor(G*O),K===!0&&(t.style.width=A+"px",t.style.height=G+"px"),this.setViewport(0,0,A,G)},this.getDrawingBufferSize=function(A){return A.set(I*O,z*O).floor()},this.setDrawingBufferSize=function(A,G,K){I=A,z=G,O=K,t.width=Math.floor(A*K),t.height=Math.floor(G*K),this.setViewport(0,0,A,G)},this.getCurrentViewport=function(A){return A.copy(P)},this.getViewport=function(A){return A.copy(ye)},this.setViewport=function(A,G,K,$){A.isVector4?ye.set(A.x,A.y,A.z,A.w):ye.set(A,G,K,$),Ee.viewport(P.copy(ye).multiplyScalar(O).round())},this.getScissor=function(A){return A.copy(be)},this.setScissor=function(A,G,K,$){A.isVector4?be.set(A.x,A.y,A.z,A.w):be.set(A,G,K,$),Ee.scissor(U.copy(be).multiplyScalar(O).round())},this.getScissorTest=function(){return Fe},this.setScissorTest=function(A){Ee.setScissorTest(Fe=A)},this.setOpaqueSort=function(A){q=A},this.setTransparentSort=function(A){re=A},this.getClearColor=function(A){return A.copy(Ae.getClearColor())},this.setClearColor=function(){Ae.setClearColor(...arguments)},this.getClearAlpha=function(){return Ae.getClearAlpha()},this.setClearAlpha=function(){Ae.setClearAlpha(...arguments)},this.clear=function(A=!0,G=!0,K=!0){let $=0;if(A){let W=!1;if(R!==null){let pe=R.texture.format;W=pe===rl||pe===sl||pe===il}if(W){let pe=R.texture.type,we=pe===Jn||pe===ss||pe===zr||pe===Vr||pe===el||pe===tl,Ne=Ae.getClearColor(),Ie=Ae.getClearAlpha(),He=Ne.r,Ve=Ne.g,ke=Ne.b;we?(g[0]=He,g[1]=Ve,g[2]=ke,g[3]=Ie,D.clearBufferuiv(D.COLOR,0,g)):(x[0]=He,x[1]=Ve,x[2]=ke,x[3]=Ie,D.clearBufferiv(D.COLOR,0,x))}else $|=D.COLOR_BUFFER_BIT}G&&($|=D.DEPTH_BUFFER_BIT),K&&($|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",de,!1),t.removeEventListener("webglcontextrestored",Re,!1),t.removeEventListener("webglcontextcreationerror",ce,!1),Ae.dispose(),J.dispose(),_e.dispose(),me.dispose(),yt.dispose(),De.dispose(),H.dispose(),Z.dispose(),Te.dispose(),ee.dispose(),ae.dispose(),ae.removeEventListener("sessionstart",St),ae.removeEventListener("sessionend",Pa),ms.stop()};function de(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function Re(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;let A=ge.autoReset,G=ve.enabled,K=ve.autoUpdate,$=ve.needsUpdate,W=ve.type;N(),ge.autoReset=A,ve.enabled=G,ve.autoUpdate=K,ve.needsUpdate=$,ve.type=W}function ce(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function ie(A){let G=A.target;G.removeEventListener("dispose",ie),Pe(G)}function Pe(A){We(A),me.remove(A)}function We(A){let G=me.get(A).programs;G!==void 0&&(G.forEach(function(K){ee.releaseProgram(K)}),A.isShaderMaterial&&ee.releaseShaderCache(A))}this.renderBufferDirect=function(A,G,K,$,W,pe){G===null&&(G=ue);let we=W.isMesh&&W.matrixWorld.determinant()<0,Ne=F0(A,G,K,$,W);Ee.setMaterial($,we);let Ie=K.index,He=1;if($.wireframe===!0){if(Ie=S.getWireframeAttribute(K),Ie===void 0)return;He=2}let Ve=K.drawRange,ke=K.attributes.position,Qe=Ve.start*He,pt=(Ve.start+Ve.count)*He;pe!==null&&(Qe=Math.max(Qe,pe.start*He),pt=Math.min(pt,(pe.start+pe.count)*He)),Ie!==null?(Qe=Math.max(Qe,0),pt=Math.min(pt,Ie.count)):ke!=null&&(Qe=Math.max(Qe,0),pt=Math.min(pt,ke.count));let Et=pt-Qe;if(Et<0||Et===1/0)return;Z.setup(W,$,Ne,K,Ie);let _t,xt=ne;if(Ie!==null&&(_t=C.get(Ie),xt=xe,xt.setIndex(_t)),W.isMesh)$.wireframe===!0?(Ee.setLineWidth($.wireframeLinewidth*it()),xt.setMode(D.LINES)):xt.setMode(D.TRIANGLES);else if(W.isLine){let ze=$.linewidth;ze===void 0&&(ze=1),Ee.setLineWidth(ze*it()),W.isLineSegments?xt.setMode(D.LINES):W.isLineLoop?xt.setMode(D.LINE_LOOP):xt.setMode(D.LINE_STRIP)}else W.isPoints?xt.setMode(D.POINTS):W.isSprite&&xt.setMode(D.TRIANGLES);if(W.isBatchedMesh)if(W._multiDrawInstances!==null)Rr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),xt.renderMultiDrawInstances(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount,W._multiDrawInstances);else if(Be.get("WEBGL_multi_draw"))xt.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let ze=W._multiDrawStarts,wt=W._multiDrawCounts,at=W._multiDrawCount,Mn=Ie?C.get(Ie).bytesPerElement:1,tr=me.get($).currentProgram.getUniforms();for(let bn=0;bn<at;bn++)tr.setValue(D,"_gl_DrawID",bn),xt.render(ze[bn]/Mn,wt[bn])}else if(W.isInstancedMesh)xt.renderInstances(Qe,Et,W.count);else if(K.isInstancedBufferGeometry){let ze=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,wt=Math.min(K.instanceCount,ze);xt.renderInstances(Qe,Et,wt)}else xt.render(Qe,Et)};function ut(A,G,K){A.transparent===!0&&A.side===gn&&A.forceSinglePass===!1?(A.side=Kt,A.needsUpdate=!0,Da(A,G,K),A.side=Yn,A.needsUpdate=!0,Da(A,G,K),A.side=gn):Da(A,G,K)}this.compile=function(A,G,K=null){K===null&&(K=A),p=_e.get(K),p.init(G),v.push(p),K.traverseVisible(function(W){W.isLight&&W.layers.test(G.layers)&&(p.pushLight(W),W.castShadow&&p.pushShadow(W))}),A!==K&&A.traverseVisible(function(W){W.isLight&&W.layers.test(G.layers)&&(p.pushLight(W),W.castShadow&&p.pushShadow(W))}),p.setupLights();let $=new Set;return A.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let pe=W.material;if(pe)if(Array.isArray(pe))for(let we=0;we<pe.length;we++){let Ne=pe[we];ut(Ne,K,W),$.add(Ne)}else ut(pe,K,W),$.add(pe)}),p=v.pop(),$},this.compileAsync=function(A,G,K=null){let $=this.compile(A,G,K);return new Promise(W=>{function pe(){if($.forEach(function(we){me.get(we).currentProgram.isReady()&&$.delete(we)}),$.size===0){W(A);return}setTimeout(pe,10)}Be.get("KHR_parallel_shader_compile")!==null?pe():setTimeout(pe,10)})};let Me=null;function rt(A){Me&&Me(A)}function St(){ms.stop()}function Pa(){ms.start()}let ms=new vg;ms.setAnimationLoop(rt),typeof self<"u"&&ms.setContext(self),this.setAnimationLoop=function(A){Me=A,ae.setAnimationLoop(A),A===null?ms.stop():ms.start()},ae.addEventListener("sessionstart",St),ae.addEventListener("sessionend",Pa),this.render=function(A,G){if(G!==void 0&&G.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),ae.enabled===!0&&ae.isPresenting===!0&&(ae.cameraAutoUpdate===!0&&ae.updateCamera(G),G=ae.getCamera()),A.isScene===!0&&A.onBeforeRender(y,A,G,R),p=_e.get(A,v.length),p.init(G),v.push(p),j.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),Ze.setFromProjectionMatrix(j,Xn,G.reversedDepth),Q=this.localClippingEnabled,Ge=fe.init(this.clippingPlanes,Q),m=J.get(A,_.length),m.init(),_.push(m),ae.enabled===!0&&ae.isPresenting===!0){let pe=y.xr.getDepthSensingMesh();pe!==null&&Sh(pe,G,-1/0,y.sortObjects)}Sh(A,G,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(q,re),Le=ae.enabled===!1||ae.isPresenting===!1||ae.hasDepthSensing()===!1,Le&&Ae.addToRenderList(m,A),this.info.render.frame++,Ge===!0&&fe.beginShadows();let K=p.state.shadowsArray;ve.render(K,A,G),Ge===!0&&fe.endShadows(),this.info.autoReset===!0&&this.info.reset();let $=m.opaque,W=m.transmissive;if(p.setupLights(),G.isArrayCamera){let pe=G.cameras;if(W.length>0)for(let we=0,Ne=pe.length;we<Ne;we++){let Ie=pe[we];Id($,W,A,Ie)}Le&&Ae.render(A);for(let we=0,Ne=pe.length;we<Ne;we++){let Ie=pe[we];Cd(m,A,Ie,Ie.viewport)}}else W.length>0&&Id($,W,A,G),Le&&Ae.render(A),Cd(m,A,G);R!==null&&E===0&&(he.updateMultisampleRenderTarget(R),he.updateRenderTargetMipmap(R)),A.isScene===!0&&A.onAfterRender(y,A,G),Z.resetDefaultState(),M=-1,b=null,v.pop(),v.length>0?(p=v[v.length-1],Ge===!0&&fe.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,_.pop(),_.length>0?m=_[_.length-1]:m=null};function Sh(A,G,K,$){if(A.visible===!1)return;if(A.layers.test(G.layers)){if(A.isGroup)K=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(G);else if(A.isLight)p.pushLight(A),A.castShadow&&p.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||Ze.intersectsSprite(A)){$&&Ce.setFromMatrixPosition(A.matrixWorld).applyMatrix4(j);let we=H.update(A),Ne=A.material;Ne.visible&&m.push(A,we,Ne,K,Ce.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||Ze.intersectsObject(A))){let we=H.update(A),Ne=A.material;if($&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Ce.copy(A.boundingSphere.center)):(we.boundingSphere===null&&we.computeBoundingSphere(),Ce.copy(we.boundingSphere.center)),Ce.applyMatrix4(A.matrixWorld).applyMatrix4(j)),Array.isArray(Ne)){let Ie=we.groups;for(let He=0,Ve=Ie.length;He<Ve;He++){let ke=Ie[He],Qe=Ne[ke.materialIndex];Qe&&Qe.visible&&m.push(A,we,Qe,K,Ce.z,ke)}}else Ne.visible&&m.push(A,we,Ne,K,Ce.z,null)}}let pe=A.children;for(let we=0,Ne=pe.length;we<Ne;we++)Sh(pe[we],G,K,$)}function Cd(A,G,K,$){let W=A.opaque,pe=A.transmissive,we=A.transparent;p.setupLightsView(K),Ge===!0&&fe.setGlobalState(y.clippingPlanes,K),$&&Ee.viewport(P.copy($)),W.length>0&&La(W,G,K),pe.length>0&&La(pe,G,K),we.length>0&&La(we,G,K),Ee.buffers.depth.setTest(!0),Ee.buffers.depth.setMask(!0),Ee.buffers.color.setMask(!0),Ee.setPolygonOffset(!1)}function Id(A,G,K,$){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[$.id]===void 0&&(p.state.transmissionRenderTarget[$.id]=new si(1,1,{generateMipmaps:!0,type:Be.has("EXT_color_buffer_half_float")||Be.has("EXT_color_buffer_float")?Hr:Jn,minFilter:Kn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:et.workingColorSpace}));let pe=p.state.transmissionRenderTarget[$.id],we=$.viewport||P;pe.setSize(we.z*y.transmissionResolutionScale,we.w*y.transmissionResolutionScale);let Ne=y.getRenderTarget(),Ie=y.getActiveCubeFace(),He=y.getActiveMipmapLevel();y.setRenderTarget(pe),y.getClearColor(B),F=y.getClearAlpha(),F<1&&y.setClearColor(16777215,.5),y.clear(),Le&&Ae.render(K);let Ve=y.toneMapping;y.toneMapping=Ni;let ke=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),p.setupLightsView($),Ge===!0&&fe.setGlobalState(y.clippingPlanes,$),La(A,K,$),he.updateMultisampleRenderTarget(pe),he.updateRenderTargetMipmap(pe),Be.has("WEBGL_multisampled_render_to_texture")===!1){let Qe=!1;for(let pt=0,Et=G.length;pt<Et;pt++){let _t=G[pt],xt=_t.object,ze=_t.geometry,wt=_t.material,at=_t.group;if(wt.side===gn&&xt.layers.test($.layers)){let Mn=wt.side;wt.side=Kt,wt.needsUpdate=!0,Pd(xt,K,$,ze,wt,at),wt.side=Mn,wt.needsUpdate=!0,Qe=!0}}Qe===!0&&(he.updateMultisampleRenderTarget(pe),he.updateRenderTargetMipmap(pe))}y.setRenderTarget(Ne,Ie,He),y.setClearColor(B,F),ke!==void 0&&($.viewport=ke),y.toneMapping=Ve}function La(A,G,K){let $=G.isScene===!0?G.overrideMaterial:null;for(let W=0,pe=A.length;W<pe;W++){let we=A[W],Ne=we.object,Ie=we.geometry,He=we.group,Ve=we.material;Ve.allowOverride===!0&&$!==null&&(Ve=$),Ne.layers.test(K.layers)&&Pd(Ne,G,K,Ie,Ve,He)}}function Pd(A,G,K,$,W,pe){A.onBeforeRender(y,G,K,$,W,pe),A.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),W.onBeforeRender(y,G,K,$,A,pe),W.transparent===!0&&W.side===gn&&W.forceSinglePass===!1?(W.side=Kt,W.needsUpdate=!0,y.renderBufferDirect(K,G,$,W,A,pe),W.side=Yn,W.needsUpdate=!0,y.renderBufferDirect(K,G,$,W,A,pe),W.side=gn):y.renderBufferDirect(K,G,$,W,A,pe),A.onAfterRender(y,G,K,$,W,pe)}function Da(A,G,K){G.isScene!==!0&&(G=ue);let $=me.get(A),W=p.state.lights,pe=p.state.shadowsArray,we=W.state.version,Ne=ee.getParameters(A,W.state,pe,G,K),Ie=ee.getProgramCacheKey(Ne),He=$.programs;$.environment=A.isMeshStandardMaterial?G.environment:null,$.fog=G.fog,$.envMap=(A.isMeshStandardMaterial?De:yt).get(A.envMap||$.environment),$.envMapRotation=$.environment!==null&&A.envMap===null?G.environmentRotation:A.envMapRotation,He===void 0&&(A.addEventListener("dispose",ie),He=new Map,$.programs=He);let Ve=He.get(Ie);if(Ve!==void 0){if($.currentProgram===Ve&&$.lightsStateVersion===we)return Dd(A,Ne),Ve}else Ne.uniforms=ee.getUniforms(A),A.onBeforeCompile(Ne,y),Ve=ee.acquireProgram(Ne,Ie),He.set(Ie,Ve),$.uniforms=Ne.uniforms;let ke=$.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(ke.clippingPlanes=fe.uniform),Dd(A,Ne),$.needsLights=B0(A),$.lightsStateVersion=we,$.needsLights&&(ke.ambientLightColor.value=W.state.ambient,ke.lightProbe.value=W.state.probe,ke.directionalLights.value=W.state.directional,ke.directionalLightShadows.value=W.state.directionalShadow,ke.spotLights.value=W.state.spot,ke.spotLightShadows.value=W.state.spotShadow,ke.rectAreaLights.value=W.state.rectArea,ke.ltc_1.value=W.state.rectAreaLTC1,ke.ltc_2.value=W.state.rectAreaLTC2,ke.pointLights.value=W.state.point,ke.pointLightShadows.value=W.state.pointShadow,ke.hemisphereLights.value=W.state.hemi,ke.directionalShadowMap.value=W.state.directionalShadowMap,ke.directionalShadowMatrix.value=W.state.directionalShadowMatrix,ke.spotShadowMap.value=W.state.spotShadowMap,ke.spotLightMatrix.value=W.state.spotLightMatrix,ke.spotLightMap.value=W.state.spotLightMap,ke.pointShadowMap.value=W.state.pointShadowMap,ke.pointShadowMatrix.value=W.state.pointShadowMatrix),$.currentProgram=Ve,$.uniformsList=null,Ve}function Ld(A){if(A.uniformsList===null){let G=A.currentProgram.getUniforms();A.uniformsList=Yr.seqWithValue(G.seq,A.uniforms)}return A.uniformsList}function Dd(A,G){let K=me.get(A);K.outputColorSpace=G.outputColorSpace,K.batching=G.batching,K.batchingColor=G.batchingColor,K.instancing=G.instancing,K.instancingColor=G.instancingColor,K.instancingMorph=G.instancingMorph,K.skinning=G.skinning,K.morphTargets=G.morphTargets,K.morphNormals=G.morphNormals,K.morphColors=G.morphColors,K.morphTargetsCount=G.morphTargetsCount,K.numClippingPlanes=G.numClippingPlanes,K.numIntersection=G.numClipIntersection,K.vertexAlphas=G.vertexAlphas,K.vertexTangents=G.vertexTangents,K.toneMapping=G.toneMapping}function F0(A,G,K,$,W){G.isScene!==!0&&(G=ue),he.resetTextureUnits();let pe=G.fog,we=$.isMeshStandardMaterial?G.environment:null,Ne=R===null?y.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Yt,Ie=($.isMeshStandardMaterial?De:yt).get($.envMap||we),He=$.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,Ve=!!K.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),ke=!!K.morphAttributes.position,Qe=!!K.morphAttributes.normal,pt=!!K.morphAttributes.color,Et=Ni;$.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(Et=y.toneMapping);let _t=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,xt=_t!==void 0?_t.length:0,ze=me.get($),wt=p.state.lights;if(Ge===!0&&(Q===!0||A!==b)){let rn=A===b&&$.id===M;fe.setState($,A,rn)}let at=!1;$.version===ze.__version?(ze.needsLights&&ze.lightsStateVersion!==wt.state.version||ze.outputColorSpace!==Ne||W.isBatchedMesh&&ze.batching===!1||!W.isBatchedMesh&&ze.batching===!0||W.isBatchedMesh&&ze.batchingColor===!0&&W.colorTexture===null||W.isBatchedMesh&&ze.batchingColor===!1&&W.colorTexture!==null||W.isInstancedMesh&&ze.instancing===!1||!W.isInstancedMesh&&ze.instancing===!0||W.isSkinnedMesh&&ze.skinning===!1||!W.isSkinnedMesh&&ze.skinning===!0||W.isInstancedMesh&&ze.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&ze.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&ze.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&ze.instancingMorph===!1&&W.morphTexture!==null||ze.envMap!==Ie||$.fog===!0&&ze.fog!==pe||ze.numClippingPlanes!==void 0&&(ze.numClippingPlanes!==fe.numPlanes||ze.numIntersection!==fe.numIntersection)||ze.vertexAlphas!==He||ze.vertexTangents!==Ve||ze.morphTargets!==ke||ze.morphNormals!==Qe||ze.morphColors!==pt||ze.toneMapping!==Et||ze.morphTargetsCount!==xt)&&(at=!0):(at=!0,ze.__version=$.version);let Mn=ze.currentProgram;at===!0&&(Mn=Da($,G,W));let tr=!1,bn=!1,co=!1,Tt=Mn.getUniforms(),Cn=ze.uniforms;if(Ee.useProgram(Mn.program)&&(tr=!0,bn=!0,co=!0),$.id!==M&&(M=$.id,bn=!0),tr||b!==A){Ee.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),Tt.setValue(D,"projectionMatrix",A.projectionMatrix),Tt.setValue(D,"viewMatrix",A.matrixWorldInverse);let dn=Tt.map.cameraPosition;dn!==void 0&&dn.setValue(D,le.setFromMatrixPosition(A.matrixWorld)),Ue.logarithmicDepthBuffer&&Tt.setValue(D,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&Tt.setValue(D,"isOrthographic",A.isOrthographicCamera===!0),b!==A&&(b=A,bn=!0,co=!0)}if(W.isSkinnedMesh){Tt.setOptional(D,W,"bindMatrix"),Tt.setOptional(D,W,"bindMatrixInverse");let rn=W.skeleton;rn&&(rn.boneTexture===null&&rn.computeBoneTexture(),Tt.setValue(D,"boneTexture",rn.boneTexture,he))}W.isBatchedMesh&&(Tt.setOptional(D,W,"batchingTexture"),Tt.setValue(D,"batchingTexture",W._matricesTexture,he),Tt.setOptional(D,W,"batchingIdTexture"),Tt.setValue(D,"batchingIdTexture",W._indirectTexture,he),Tt.setOptional(D,W,"batchingColorTexture"),W._colorsTexture!==null&&Tt.setValue(D,"batchingColorTexture",W._colorsTexture,he));let In=K.morphAttributes;if((In.position!==void 0||In.normal!==void 0||In.color!==void 0)&&oe.update(W,K,Mn),(bn||ze.receiveShadow!==W.receiveShadow)&&(ze.receiveShadow=W.receiveShadow,Tt.setValue(D,"receiveShadow",W.receiveShadow)),$.isMeshGouraudMaterial&&$.envMap!==null&&(Cn.envMap.value=Ie,Cn.flipEnvMap.value=Ie.isCubeTexture&&Ie.isRenderTargetTexture===!1?-1:1),$.isMeshStandardMaterial&&$.envMap===null&&G.environment!==null&&(Cn.envMapIntensity.value=G.environmentIntensity),bn&&(Tt.setValue(D,"toneMappingExposure",y.toneMappingExposure),ze.needsLights&&O0(Cn,co),pe&&$.fog===!0&&se.refreshFogUniforms(Cn,pe),se.refreshMaterialUniforms(Cn,$,O,z,p.state.transmissionRenderTarget[A.id]),Yr.upload(D,Ld(ze),Cn,he)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(Yr.upload(D,Ld(ze),Cn,he),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&Tt.setValue(D,"center",W.center),Tt.setValue(D,"modelViewMatrix",W.modelViewMatrix),Tt.setValue(D,"normalMatrix",W.normalMatrix),Tt.setValue(D,"modelMatrix",W.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){let rn=$.uniformsGroups;for(let dn=0,wh=rn.length;dn<wh;dn++){let gs=rn[dn];Te.update(gs,Mn),Te.bind(gs,Mn)}}return Mn}function O0(A,G){A.ambientLightColor.needsUpdate=G,A.lightProbe.needsUpdate=G,A.directionalLights.needsUpdate=G,A.directionalLightShadows.needsUpdate=G,A.pointLights.needsUpdate=G,A.pointLightShadows.needsUpdate=G,A.spotLights.needsUpdate=G,A.spotLightShadows.needsUpdate=G,A.rectAreaLights.needsUpdate=G,A.hemisphereLights.needsUpdate=G}function B0(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(A,G,K){let $=me.get(A);$.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),me.get(A.texture).__webglTexture=G,me.get(A.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:K,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,G){let K=me.get(A);K.__webglFramebuffer=G,K.__useDefaultFramebuffer=G===void 0};let k0=D.createFramebuffer();this.setRenderTarget=function(A,G=0,K=0){R=A,T=G,E=K;let $=!0,W=null,pe=!1,we=!1;if(A){let Ie=me.get(A);if(Ie.__useDefaultFramebuffer!==void 0)Ee.bindFramebuffer(D.FRAMEBUFFER,null),$=!1;else if(Ie.__webglFramebuffer===void 0)he.setupRenderTarget(A);else if(Ie.__hasExternalTextures)he.rebindTextures(A,me.get(A.texture).__webglTexture,me.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let ke=A.depthTexture;if(Ie.__boundDepthTexture!==ke){if(ke!==null&&me.has(ke)&&(A.width!==ke.image.width||A.height!==ke.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");he.setupDepthRenderbuffer(A)}}let He=A.texture;(He.isData3DTexture||He.isDataArrayTexture||He.isCompressedArrayTexture)&&(we=!0);let Ve=me.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Ve[G])?W=Ve[G][K]:W=Ve[G],pe=!0):A.samples>0&&he.useMultisampledRTT(A)===!1?W=me.get(A).__webglMultisampledFramebuffer:Array.isArray(Ve)?W=Ve[K]:W=Ve,P.copy(A.viewport),U.copy(A.scissor),L=A.scissorTest}else P.copy(ye).multiplyScalar(O).floor(),U.copy(be).multiplyScalar(O).floor(),L=Fe;if(K!==0&&(W=k0),Ee.bindFramebuffer(D.FRAMEBUFFER,W)&&$&&Ee.drawBuffers(A,W),Ee.viewport(P),Ee.scissor(U),Ee.setScissorTest(L),pe){let Ie=me.get(A.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+G,Ie.__webglTexture,K)}else if(we){let Ie=G;for(let He=0;He<A.textures.length;He++){let Ve=me.get(A.textures[He]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+He,Ve.__webglTexture,K,Ie)}}else if(A!==null&&K!==0){let Ie=me.get(A.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Ie.__webglTexture,K)}M=-1},this.readRenderTargetPixels=function(A,G,K,$,W,pe,we,Ne=0){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ie=me.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&we!==void 0&&(Ie=Ie[we]),Ie){Ee.bindFramebuffer(D.FRAMEBUFFER,Ie);try{let He=A.textures[Ne],Ve=He.format,ke=He.type;if(!Ue.textureFormatReadable(Ve)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ue.textureTypeReadable(ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=A.width-$&&K>=0&&K<=A.height-W&&(A.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Ne),D.readPixels(G,K,$,W,X.convert(Ve),X.convert(ke),pe))}finally{let He=R!==null?me.get(R).__webglFramebuffer:null;Ee.bindFramebuffer(D.FRAMEBUFFER,He)}}},this.readRenderTargetPixelsAsync=async function(A,G,K,$,W,pe,we,Ne=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ie=me.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&we!==void 0&&(Ie=Ie[we]),Ie)if(G>=0&&G<=A.width-$&&K>=0&&K<=A.height-W){Ee.bindFramebuffer(D.FRAMEBUFFER,Ie);let He=A.textures[Ne],Ve=He.format,ke=He.type;if(!Ue.textureFormatReadable(Ve))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ue.textureTypeReadable(ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Qe=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Qe),D.bufferData(D.PIXEL_PACK_BUFFER,pe.byteLength,D.STREAM_READ),A.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Ne),D.readPixels(G,K,$,W,X.convert(Ve),X.convert(ke),0);let pt=R!==null?me.get(R).__webglFramebuffer:null;Ee.bindFramebuffer(D.FRAMEBUFFER,pt);let Et=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await qm(D,Et,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,Qe),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,pe),D.deleteBuffer(Qe),D.deleteSync(Et),pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,G=null,K=0){let $=Math.pow(2,-K),W=Math.floor(A.image.width*$),pe=Math.floor(A.image.height*$),we=G!==null?G.x:0,Ne=G!==null?G.y:0;he.setTexture2D(A,0),D.copyTexSubImage2D(D.TEXTURE_2D,K,0,0,we,Ne,W,pe),Ee.unbindTexture()};let z0=D.createFramebuffer(),H0=D.createFramebuffer();this.copyTextureToTexture=function(A,G,K=null,$=null,W=0,pe=null){pe===null&&(W!==0?(Rr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),pe=W,W=0):pe=0);let we,Ne,Ie,He,Ve,ke,Qe,pt,Et,_t=A.isCompressedTexture?A.mipmaps[pe]:A.image;if(K!==null)we=K.max.x-K.min.x,Ne=K.max.y-K.min.y,Ie=K.isBox3?K.max.z-K.min.z:1,He=K.min.x,Ve=K.min.y,ke=K.isBox3?K.min.z:0;else{let In=Math.pow(2,-W);we=Math.floor(_t.width*In),Ne=Math.floor(_t.height*In),A.isDataArrayTexture?Ie=_t.depth:A.isData3DTexture?Ie=Math.floor(_t.depth*In):Ie=1,He=0,Ve=0,ke=0}$!==null?(Qe=$.x,pt=$.y,Et=$.z):(Qe=0,pt=0,Et=0);let xt=X.convert(G.format),ze=X.convert(G.type),wt;G.isData3DTexture?(he.setTexture3D(G,0),wt=D.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(he.setTexture2DArray(G,0),wt=D.TEXTURE_2D_ARRAY):(he.setTexture2D(G,0),wt=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,G.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,G.unpackAlignment);let at=D.getParameter(D.UNPACK_ROW_LENGTH),Mn=D.getParameter(D.UNPACK_IMAGE_HEIGHT),tr=D.getParameter(D.UNPACK_SKIP_PIXELS),bn=D.getParameter(D.UNPACK_SKIP_ROWS),co=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,_t.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,_t.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,He),D.pixelStorei(D.UNPACK_SKIP_ROWS,Ve),D.pixelStorei(D.UNPACK_SKIP_IMAGES,ke);let Tt=A.isDataArrayTexture||A.isData3DTexture,Cn=G.isDataArrayTexture||G.isData3DTexture;if(A.isDepthTexture){let In=me.get(A),rn=me.get(G),dn=me.get(In.__renderTarget),wh=me.get(rn.__renderTarget);Ee.bindFramebuffer(D.READ_FRAMEBUFFER,dn.__webglFramebuffer),Ee.bindFramebuffer(D.DRAW_FRAMEBUFFER,wh.__webglFramebuffer);for(let gs=0;gs<Ie;gs++)Tt&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,me.get(A).__webglTexture,W,ke+gs),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,me.get(G).__webglTexture,pe,Et+gs)),D.blitFramebuffer(He,Ve,we,Ne,Qe,pt,we,Ne,D.DEPTH_BUFFER_BIT,D.NEAREST);Ee.bindFramebuffer(D.READ_FRAMEBUFFER,null),Ee.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(W!==0||A.isRenderTargetTexture||me.has(A)){let In=me.get(A),rn=me.get(G);Ee.bindFramebuffer(D.READ_FRAMEBUFFER,z0),Ee.bindFramebuffer(D.DRAW_FRAMEBUFFER,H0);for(let dn=0;dn<Ie;dn++)Tt?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,In.__webglTexture,W,ke+dn):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,In.__webglTexture,W),Cn?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,rn.__webglTexture,pe,Et+dn):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,rn.__webglTexture,pe),W!==0?D.blitFramebuffer(He,Ve,we,Ne,Qe,pt,we,Ne,D.COLOR_BUFFER_BIT,D.NEAREST):Cn?D.copyTexSubImage3D(wt,pe,Qe,pt,Et+dn,He,Ve,we,Ne):D.copyTexSubImage2D(wt,pe,Qe,pt,He,Ve,we,Ne);Ee.bindFramebuffer(D.READ_FRAMEBUFFER,null),Ee.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else Cn?A.isDataTexture||A.isData3DTexture?D.texSubImage3D(wt,pe,Qe,pt,Et,we,Ne,Ie,xt,ze,_t.data):G.isCompressedArrayTexture?D.compressedTexSubImage3D(wt,pe,Qe,pt,Et,we,Ne,Ie,xt,_t.data):D.texSubImage3D(wt,pe,Qe,pt,Et,we,Ne,Ie,xt,ze,_t):A.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,pe,Qe,pt,we,Ne,xt,ze,_t.data):A.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,pe,Qe,pt,_t.width,_t.height,xt,_t.data):D.texSubImage2D(D.TEXTURE_2D,pe,Qe,pt,we,Ne,xt,ze,_t);D.pixelStorei(D.UNPACK_ROW_LENGTH,at),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Mn),D.pixelStorei(D.UNPACK_SKIP_PIXELS,tr),D.pixelStorei(D.UNPACK_SKIP_ROWS,bn),D.pixelStorei(D.UNPACK_SKIP_IMAGES,co),pe===0&&G.generateMipmaps&&D.generateMipmap(wt),Ee.unbindTexture()},this.initRenderTarget=function(A){me.get(A).__webglFramebuffer===void 0&&he.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?he.setTextureCube(A,0):A.isData3DTexture?he.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?he.setTexture2DArray(A,0):he.setTexture2D(A,0),Ee.unbindTexture()},this.resetState=function(){T=0,E=0,R=null,Ee.reset(),Z.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Xn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=et._getDrawingBufferColorSpace(e),t.unpackColorSpace=et._getUnpackColorSpace()}};var{sin:lt,cos:ln,PI:Jt,abs:ha,max:hn,min:bt}=Math,la=n=>hn(0,bt(1,n)),ht=(n,e,t)=>n+(e-n)*t,Tg=new k,uf=new k;function Xe(n,e,t,i,s){Tg.set(e*.147,-.274,.168),uf.set(t-e*.356,i-.906,s);let r=uf.length();n.scale.setScalar(bt(1.58,hn(.91,r/.36))),n.quaternion.setFromUnitVectors(Tg.normalize(),uf.normalize())}var zM={hx:0,hy:0,x:0,y:0,left:0,right:0};function HM(n,e,t,i=0,s=zM){let r=n.node,o=n.name==="mochi"?1:-1;if(!r.Head)return;let a=t*2*Jt,c=lt(a),l=lt(i*(o>0?2.26:1.83)+o+.18*lt(i*.71+o)),h=e==="sad"?t:0,u=e==="hug"?Y(t):0,f=e==="whisper"?1:e==="secret"?1-Y(t):0,d=o===1?f:0,g=e==="ears"?Y(t):0,x=e==="cheeks",m=e==="star",p=e==="shy",_=e==="shoot",v=e==="kiss",y=e==="sway",w=_?Y(t):0,T=g>.51||p&&t>.36||v&&t<.65||u>.6||f>.8&&o<0&&ln(a)>.08,E=e==="idle",R=e==="walk",M=e==="carry",b=e==="dive"?t:0,P=e==="jump"?lt(Jt*t):0,U=e==="clap"?.5-.5*ln(a):0,L=.28*o+.046*l,B=0,F=-.029*l,I=.014*l,z=-.082+.026*l,O=.041*o,q=-.078*o+.038*l,re=e==="together",ye=e==="rescue",be=ye?Y((t-.09)/.2)*(1-Y((t-.49)/.35)):0,Fe=ye?Y((t-.13)/.17)*(1-Y((t-.74)/.23)):0,Ze=ye?Y((t-.67)/.22):0,Ge=e==="sit"?Y(t):["yawn","stretch","nestle"].includes(e)?1:0,Q=lt(Jt*t)**2,j=e==="yawn"?Q:0,le=e==="stretch"?Q:0,Ce=e==="nestle"?Y(t):0,ue=e==="rosy"?Y(t/.41)*(1-Y((t-.71)/.29)):o<0?Ze:0,Le=e==="tidy"?Y(t/.36)*(1-Y((t-.67)/.33)):0,it=e==="watch"?lt(Jt*t):0,D=e==="proud"?lt(Jt*t):0,st=e==="help",Be=st?Y(t/.29)*(1-Y((t-.68)/.32)):0,Ue=st?Y((t-.16)/.25)*(1-Y((t-.61)/.21)):0,Ee=e==="haul",ge=e==="peek",me=e==="turn",he=R||re||Ee;st&&(L=o*.145,o>0?(I-=.145*Be,z+=.38*Be,q=-.157-.22*Be,O=-.21*Be,F=.027*Be):(z-=.21*Ue,O=-.29,q=.13+.072*Ue,F=.046*Ue));let yt=ln(a-.13);he&&(L=o*(re?.09:.55)+.113*c,F=.072*yt,I=.033*ln(a*2-.42)-.012,q=-.057*ln(a-.36),O=-.069*c+o*(re?.27:-.093),z+=.034*lt(a*2-.62)),ye&&(L=o*(.19+.21*Fe),o<0?(I-=.26*be,B=.39*be,F=.27*be-.09*Ze,z+=.23*be-.14*Fe,O=-.25*Fe+.43*Ze,q=.18*be-.23*Ze):(I-=.088*Fe,B=.08*Fe,F=-.149*Fe+.06*be,z+=.18*Fe,O+=.37*Fe,q-=.12*Fe)),Ge&&(I-=.218*Ge,B=-.09*Ge,L=o*(.25-.17*Ce),z+=.146*Ge-.46*j-.36*le+.068*Ce,O+=o*(.18*Ge-.11*Ce),q+=o*(.13*j-.21*Ce),F+=o*(.074*j-.085*Ce)),e==="rosy"&&(O-=o*.72*ue,q+=o*.3*ue,z+=.28*ue,F+=o*.108*ue,I-=.064*ue),Le&&(z+=(o>0?.366:.214)*Le,q+=o*.27*Le+.051*Le*lt(6*a),L-=o*.13*Le);let De=e==="catch",C=De?Y(t/.52):0,S=De?Y((t-.56)/.44):0,H=C-.87*S;De&&(z=-.12-.33*H+.42*S,q=o*(.1-.22*C+.21*S),L=o*(.34+.18*C-.23*S),I+=.112*H-.04*S,F=-o*.092*H),it&&(O+=o*.42*lt(a-.3)*it,z-=.391*it,F-=o*.116*it,I+=.062*it),D&&(z-=.215*D,q+=.17*o*D,L+=o*.22*D,I+=.082*D),Ee&&(L=-.32+.07*c,B=-.11+.055*ln(a*2),z=.13-.12*ln(a*2-.47),O=-.16,q=-.13*ln(a-.31),I-=.022),e==="offer"&&(L=o*(.43+.3*t),z=.154-.312*t,O=o*.16,q=-o*(.055+.149*t),B=.06*t,I+=.044*t,F=-o*.064*t),ge&&(L=.33+.61*t,O=.44*t,z=-.04-.19*t,q=-.24*t,F=-.215*t,B=.08*t,I=.071*t),me&&(L=-.41-.36*t,O=-.24*t,z=.096-.26*t,q=.231*t,F=.134*t,B=.12*t,I=.028*t),h&&(z+=.48*h,q+=.15*o*h,B=.11*h,I-=.1*h),e==="jump"&&(I=.36*P,z-=.16*P,F=o*.115*c),b&&(B=b*1.26,z=-.27*b,F=-o*.75*b,L+=o*.56*b),e==="clap"&&(z=-.13+.096*U,I=.075*U,L=.17*o,F=.043*o*c),e==="listen"&&(q=-o*(.2+.035*c),z=-.19),M&&(L=.23*o,z=.047+.08*c,F=.014*c),_&&(L=-.86-.16*w,O=-.13,z=.16-.145*w,F=.043*(1-w),I+=.05*w);let ee=e==="scoop",se=e==="direct",J=e==="study",_e=ee?lt(Jt*Y(t/.82)):0,fe=ee?Y((t-.37)/.63):1,ve=se?lt(Jt*t)**2:0,Ae=J||e==="lookPrint";(ee||se)&&(L=-.55-.19*fe+.36*ve,z=.38*(1-fe)+.22*_e-.13*ve,q=-.12*_e+.17*ve,B=.11*_e,I-=.13*_e,O=-.24*ve),Ae&&(L=o*(.42+.32*t),z=.17+.29*t+.038*lt(i*4),O=o*.16,q=-o*(.09+.15*t),B=.044*t,F=-o*.075*t),n.mini&&(n.mini.visible=_||ee||se,n.mini.position.set(se?.088*ve:0,.844+w*.486-(1-fe)*.482+.12*_e,.662),n.mini.rotation.set(-.085*(1-w),-.16,.16*ve-.134*_e),n.mini.scale.setScalar(.229)),(x||m||p)&&(q=o*((x?.34:m?-.31:.28)+.068*c),z=p?.25+.051*c:-.06-.045*c,L=o*(m?.43:p?.58:.38),O=o*(p?.25:.29),F=o*(m?-.114:.058)+.025*c,m&&(I+=.06+.03*c)),g&&(I-=.088*g,z+=.33*g,B=.034*g,q=o*(.05*g-.03),F=.024*lt(t*Jt*3)),y&&(F=.132*c,q=.14*c,I=.067*ha(c),L+=o*.23*ln(a)),v&&(z=-.147*t,q=-.22*o*(1-t),I=.042*t),e==="gaze"&&(z=-.33+.073*c,O=o*.47,q=-.12*o),f&&(L=ht(L,o===1?.92:.014,f),O=ht(O,o===1?.41:.11,f),z=ht(z,o===1?-.29+.077*c:.02+.065*c,f),q=ht(q,o===1?-.125:.19,f),I+=d*(.157+.028*c),F=-o*.074*f),u&&(L=ht(L,o*1.07,u),O=ht(O,-o*.66,u),z=ht(z,.036+.033*l,u),q=ht(q,-o*.13,u),F=o*.063*u+.025*lt(i*2.17),I+=.035*u),n.root.rotation.set(B,L,F,"ZXY"),n.model.position.y=-1+I,r.Head.rotation.set(z,O,q,"YXZ");let oe=st&&o>0&&Ue>.4||Ce>.62||j>.34||le>.6||ue>.74,ne=T||oe||e==="blink"&&t>.49||s.blink>.86,xe=ge||Ee||me?0:s.focus??0;r.Head.rotation.y+=xe*.298*s.hx,r.Head.rotation.x+=xe*.224*s.hy;for(let X of[-1,1]){let Z=X<0?r.EyeL:r.EyeR,Te=xe*(.037*s.x-X*.003);Z.position.set(X*.279+Te,.422-.028*xe*s.y,.482-.38*X*Te),Z.scale.y=hn(.08,1-(s.blink||0)),Z.visible=!ne;let N=X<0?r.EarL:r.EarR;N&&(N.rotation.z=X*(.045*l+(.17*Le-.23*h)-.23*(X<0?s.left:s.right)))}if(r.Ribbon&&(r.Ribbon.rotation.z=(o>0?Be*.32-Ue*.33+.18*Ue*lt(a*3):0)+Le*(o*.26*lt(a*3-.9)+.154)+.033*l+(he?.073*lt(a-.43):0),r.Ribbon.rotation.x=Le*.24),r.Flush){let X=hn(ue,p?.68:0,s.heat||0);r.Flush.scale.setScalar(1),r.Flush.position.z=.352+.055*X,r.Flush.visible=X>.09}r.Smile&&(r.Smile.visible=h<.36,r.Smile.scale.y=d?1+.32*c:.98+.41*j,r.Pout.visible=h>=.36,r.Pout.scale.setScalar(1),r.Lids.visible=ne,r.Lids.scale.setScalar(1),r.BrowL.rotation.z=.52*h-.17*it+.25*be,r.BrowR.rotation.z=-.52*h+.12*D-.25*be);for(let X of[-1,1]){let Z=r[X===1?"ArmR":"ArmL"],Te=r[X===1?"LegR":"LegL"],N=X===o;Z.scale.setScalar(1),Z.position.z=0,Z.position.y=.906+.19*g+.085*w;let ae=X*(o===1?.621:.58)*c;if(Te.rotation.set(he?ae:P*(.32+X*.33)-.42*b,.04*X,he?0:X*(.02+.22*P)),Te.position.y=.464-.036*h,he){let de=ln(ae),Re=lt(ae),ce=.285*de+.111*Re+Math.hypot(.179*de,.234*Re),ie=hn(0,-X*ln(a));Te.position.y=ce-I-.232*X*lt(F)+.109*ie*ie}if(Z.rotation.set(he?-.12-X*.64*lt(a-.18):-.195+.051*l,0,X*(.13+.058*l)),De&&(N?(Z.position.y+=.156*H,Xe(Z,X,X*(.48+.269*H-.259*S),.68+.714*H+.203*S,.25+.047*H+.319*S)):(Xe(Z,X,X*(.42+.251*H-.292*S),.69+.097*H+.257*S,.244+.297*S),Te.rotation.x+=.65*H,Te.position.y+=.048*H)),Ee&&Xe(Z,X,X*.318,.777+.064*ln(a*2-.1)-.056*X,.498),ge&&(N?Xe(Z,X,.49-.035*t,.597+.713*t,.255+.092*t):Xe(Z,X,-.49-.206*t,.588+.269*t,.164),N||(Te.rotation.x=.72*t,Te.position.y+=.07*t)),e==="offer"&&(N?Xe(Z,X,X*(.39+.213*t),.728+.217*t,.391):Xe(Z,X,X*(.25-.156*t),.706+.146*t,.508)),me&&Xe(Z,X,X*(.32-.14*t),.824+(.226-.129*X)*t,.485+.074*t),re&&N&&Xe(Z,X,X*.765,.81-I+.026*ln(2*a),.235),ye&&(Te.position.y+=o>0?.083*Fe:.125*be,N?Xe(Z,X,X*(.489+.221*Fe),.633+(.26-.19*be)*Fe-I,.268):o<0?(Xe(Z,X,.573+.14*be,.617+.582*be,.245),Te.rotation.x=.81*be,Te.position.y+=.086*be):Z.rotation.z-=.77*Fe),Ge&&(Te.rotation.x=-1.29*Ge,Te.rotation.y=X*.354*Ge,Te.position.y-=.043*Ge,Xe(Z,X,X*(.542+.086*le),.612+.811*le,.302-.135*le),j&&N&&Xe(Z,X,X*(.542-.413*j),.612+.481*j,.302+.261*j),Ce&&N&&Xe(Z,X,X*.568,.625+Ce*.166,.443)),e==="rosy"&&Xe(Z,X,X*(.489-.193*ue),.632+.507*ue,.23+.235*ue),e==="tidy"&&N&&(o>0?(Z.position.y+=.256*Le,Z.position.z+=.298*Le,Xe(Z,X,.496-.041*Le,.607+(.83+.037*lt(a*3))*Le,.168+.139*Le)):Xe(Z,X,-.504+.38*Le,.632+.328*Le,.17+.334*Le)),st&&N&&(o<0?(Z.position.y+=.086*Ue,Z.position.z+=.392*Ue,Xe(Z,X,-.535-.184*Ue,.653+.664*Ue,.225+.122*Ue)):Xe(Z,X,.524-.29*Be,.631+.416*Be,.175+.29*Be)),it&&N&&Xe(Z,X,X*(.497+.153*it),.621+.727*it,.201+.1*it),D&&Xe(Z,X,X*(.498+.115*D),.628+D*(N?.443:.161),.217+.164*D),E&&(Z.rotation.x-=.066*c),h&&Z.rotation.set(.09*h,0,-X*.32*h),e==="wave"&&N&&Z.rotation.set(-.45,0,X*(2.02+.46*c)),e==="jump"&&Xe(Z,X,X*(.685+.041*P),.78+.454*P,.24+.069*P),e==="dive"&&Z.rotation.set(-.76,0,X*(1.25+t)),e==="clap"&&Xe(Z,X,X*ht(.5,.125,U),.841+.062*U,.44),e==="listen"&&N&&Xe(Z,X,X*.619,1.21,.15),ee&&Xe(Z,X,X*.322,.523+.305*fe-.082*_e,.484),se&&(N?Xe(Z,X,-.31-.49*ve,.83+.36*ve+.12*ve*lt(a*2),.55-.34*ve):Xe(Z,X,.359+.083*ve,.83,.596)),Ae&&(N?Xe(Z,X,X*(.44+.17*t),.779+.108*t,.401):J?Xe(Z,X,.16,.753,.499):Z.rotation.z=X*(.26+t*.34)),_&&Xe(Z,X,X*.366,.83+.382*w,.582),g&&(Xe(Z,X,X*(.51+.042*g),.64+.91*g,.19+.03*g),Z.scale.multiplyScalar(1+.096*g)),x&&Xe(Z,X,X*.348,1.17+.045*c,.415),m&&(N?Xe(Z,X,X*.68,1.32+.048*c,.224):(Xe(Z,X,X*.698,.928+.042*c,.216),Te.rotation.x=.874+.141*c,Te.position.y+=.081)),p&&Xe(Z,X,X*.206,1.104+.042*c,.463),y&&(Xe(Z,X,X*.65,.826+X*.252*c,.206),Te.position.y+=.069*hn(0,X*c)),v&&N&&Xe(Z,X,X*(.144+.437*t),1.126+.161*t,.457-.118*t),e==="gaze"&&N&&Xe(Z,X,X*.689,1.286+.067*c,.187),M&&Xe(Z,X,X*.338,.707,.47),f&&o===1&&!N&&Xe(Z,X,-.31,1.13,.522),f&&o===-1&&N&&Xe(Z,X,-.57,1.18,.234),u){let de=!N;Xe(Z,X,X*(de?.39:.44),ht(.58,de?.724:.878,u),ht(.2,de?.61:.52,u))}}n.hat&&(n.hat.visible=n.kitchen,n.hat.scale.setScalar(Y(n.hatAge/.59)),n.hat.position.y=.932+.78*(1-Y(n.hatAge/.59)),n.icing&&(n.icing.visible=n.fed)),n.dish&&(n.dish.visible=M)}function Ag(n,e,t){let i=e.cast?.[n.name]||{action:"idle",u:0};n.kitchen=e.chapter==="cake",n.hatAge=e.age,n.fed=e.friends?.cream??e.phase==="served",n.inverse??=new Vt;let s=n.inverse.copy(n.root.quaternion);if(n.lastAct!==i.action){if(n.transition=null,n.lastAct&&!e.reduced&&i.action!=="dive"){let r=["Head","ArmL","ArmR","LegL","LegR"].map(o=>{let a=n.node[o];return{joint:a,q:a.quaternion.clone(),y:a.position.y,z:a.position.z,size:a.scale.x}});n.transition={parts:r,start:t,lift:n.model.position.y,duration:i.action==="ears"?.065:["shoot","walk","together"].includes(i.action)?.14:["sit","nestle","yawn","stretch"].includes(n.lastAct)?.43:.26}}n.lastAct=i.action}if(HM(n,i.action,i.u,t,i.look),n.transition){let{parts:r,start:o,duration:a}=n.transition,c=Y((t-o)/a);if(n.model.position.y=ht(n.transition.lift,n.model.position.y,c),c>=1)n.transition=null;else for(let{joint:l,q:h,y:u,z:f,size:d}of r)l.quaternion.slerp(h,1-c),l.position.y=ht(u,l.position.y,c),l.position.z=ht(f,l.position.z,c),l.scale.setScalar(ht(d,l.scale.x,c))}if(i.face&&i.action==="walk"&&(n.root.rotation.y*=i.face),!e.reduced&&n.tick!=null){let r=Math.exp(-14*hn(0,t-n.tick));n.root.quaternion.slerp(s,r)}if(n.tick=t,i.depth&&(n.root.position.z=i.depth*n.width),i.contact){let r=n.name==="mochi"?1:-1,{dx:o,dy:a,amount:c}=i.contact,l=r===1?n.node.ArmR:n.node.ArmL,h=n.holdQ??=new Vt;h.copy(l.quaternion);let u=l.scale.x,f=n.holdV??=new k;f.set(o,a,.282-(i.depth||0)*2.42).applyQuaternion(n.inverse.copy(n.root.quaternion).invert()),Xe(l,r,f.x,f.y-n.model.position.y,f.z),l.quaternion.slerp(h,1-c),l.scale.setScalar(ht(u,l.scale.x,c))}n.dish&&n.dish.scale.setScalar(i.tray??1)}var VM={portrait:["clap","kiss","star","sway","wave","cheeks"],balloons:["gaze","listen","sway","cheeks"],cake:["gaze","clap","listen","cheeks"],lit:["listen","shy","gaze"],happy:["wave","star","kiss","clap"]};function GM(n,e,t,i){if(n.routine!==e||!n.bag.length){n.routine=e;let o=n.side===1?["tidy","watch","rosy"]:["proud","listen","tidy"];n.bag=[...new Set([...VM[e],...o])]}let s=n.bag.filter(o=>o!==n.gesture&&o!==i);s.length||(s=n.bag.filter(o=>o!==n.gesture)),s.length||(s=n.bag);let r=s[Math.floor(Math.random()*s.length)];n.bag.splice(n.bag.indexOf(r),1),n.gesture=r,n.since=t,n.span=e==="happy"?1.38:2.15+Math.random()*1.45}function WM(n,e){let t=e-n.since;return["watch","rosy","tidy","proud"].includes(n.gesture)?la(t/n.span):n.gesture==="kiss"?Y(t/.96):n.gesture==="shy"?Y(t/.76):t*(n.gesture==="clap"?2.16:n.gesture==="wave"?1.35:.61)%1}function Eg(n,e,t){let i=e.map((d,g)=>({el:d,side:g?-1:1,name:d.dataset.art,travel:g*.39})),s=n.cast={},r=n.friends??=qa(),o="",a=0,c=0,l={},h=0;for(let[d,g]of Object.entries(Ph))l[d]=h,h+=g;let u=Math.ceil(h/po),f=d=>{let g=d.getBoundingClientRect();return[g.left+g.width/2,g.top+g.height/2]};return d=>{let g=innerWidth,x=innerHeight,m=g<650||g/x<.93,p=n.elapsed,_=n.chapter,v=n.crossing,y=v?.weight||0,w=o!==_;if(w){o=_,a=p;for(let ge of i)ge.from=y>.95?null:ge.end||null}let T=n.reduced?99:p-a;n.sceneAge=T;let E=$d(n,w),R=E>=0&&E<=1,M=p-r.lastInput,b=(p-(r.helpAt??-100))/2.87,P=b>=0&&b<1,U=Y(b/.24)*(1-Y((b-.82)/.18)),L=v&&v.index>=2,B=_==="lock",F=_==="wish",I=_==="finale",z=_==="cake",O=F||I,q=O?f(F?t.secret:t.embrace):B?f(t.lock):null,re=["portrait","snapshot","balloons"].includes(_)?t.booth?.getBoundingClientRect():null,ye=_==="balloons"&&n.sky&&t.wishStage?.getBoundingClientRect(),be=_==="portrait"&&t.garden?.getBoundingClientRect(),Fe=be&&(n.reduced||T>3.06&&T<10.65)&&y<.23,Ze=Y((T-3.08)/2.96),Ge=n.reduced?.74:Y((T-6.07)/1.72),Q=lt(Jt*Ze)*lt(Ze*Jt*7),j=re&&t.photoStage?.getBoundingClientRect(),le=_==="snapshot"&&re?tp(re,g,x):null;j?.height&&le&&(le.size=bt(g*.305,j.height*.91,166),le.y=j.top+j.height/2);let Ce=le&&T>1.2&&y<.03&&ha(n.walk)<.09;c=n.reduced?+!!Ce:la(c+d*(Ce?2.45:-4.6));let ue=n.camera||{step:"idle",shot:0},Le=le&&(ue.step==="focus"||ue.step==="printing"||ue.step==="ready"&&ue.t<_s),it=z?f(t.cake):null,D=n.farewell??0,st=I?Y((T-1.12)/1.27):Y((T-.15)/1.26),Be=I?1.82:F?1.37:1.04,Ue=Y(T/(F&&(!r.stumbles||R)?.91:Be)),Ee=T<Be&&(!I||T>.29);for(let ge of i){let{el:me,side:he,name:yt}=ge,De=ye?bt(g*.247,ye.height*.94,156):be?bt(g*.294,be.height*1.08,168):le?le.size:O?bt(g*.34,x*(F?.18:.165),185):m?bt(g*(B?.286:z?.303:.266),x*(B?.16:.154)):bt(g*.195,x*(z?.255:.236),262),C=De,S,H;w&&(ge.routine=null,ge.movingUntil=0);let ee=m?De*.471:la((g-620)/1100)*g*.14+De*.63,se=x-De*(m?.563:.659)-(m?4:10);S=he===1?ee:g-ee,H=se;let J=S,_e=H;if(!m&&!O?(_==="portrait"&&(J+=he*g*.036,_e-=x*.107),_==="balloons"&&(J-=he*g*.032,_e-=x*.04)):O||(_==="portrait"&&(J+=he*g*.027,_e-=x*.01),_==="balloons"&&(_e-=x*.043)),B){let Me=t.lock.offsetWidth,rt=bt(g*.5-De*.48,Me*.43+De*.61);J=g*.5-he*rt,_e=q[1]+Me*.29}let fe=le&&zd(ue,he,n.reduced);if(le&&(J=re.left+re.width*.5-he*(j?.height?fe.distance*De:le.offset),_e=le.y),z){let Me=m?g*.37:bt(g*.369,t.cake.offsetWidth*.537+De*.48);J=g*.5-he*Me,_e=m?bt(se-4,it[1]+t.cake.offsetWidth*.45):bt(se-9,it[1]+x*.122)}if(O){let Me=ht(ht(.47,.209,st),.266,Y((M-10.9)/1.45)),rt=ht(.816,.268,st)+.037*D;I?rt=ht(Me,.315,U):(R||!r.stumbles&&!D&&!n.reduced)&&(rt=.305),J=q[0]-he*De*rt,_e=q[1]+(F?.148:0)*De}if(be){let Me=he<0?Ze:Y((T-4.52)/1.67),rt=bt(g*.5-De*.46,De*(he<0?1.51:.82)),St=ht(rt,De*.417,Me)+De*.18*Y((T-10.65)/1.1);J=g*.5-he*St,_e=be.top+be.height*.49+(he<0?De*.048*Q:0)}let ve=_==="balloons"&&xp(n.sky,he);if(ye){let Me=ye,rt=bt(g*.5-De*.53,De*1.65);if(J=g*.5-he*rt,_e=Me.top+Me.height*.52,ve?.follow){let St=t.wishStage.querySelector("button:not([hidden])"),Pa=rt-De*.5-(St?.offsetWidth||150)*.5-5;J-=bt(De*.46,hn(0,Pa))*ve.follow,_e-=De*.08*ve.follow}}B&&w&&(ge.from={x:he===1?-De*.13:g+De*.13,y:_e+De*.085,width:De}),I&&w&&!v&&(ge.from={x:q[0]-he*De*.84,y:q[1],width:De*.95}),ge.from||(ge.from={x:J,y:_e,width:De});let Ae=Ue;I&&(Ae=Y((T-.32)/1.43)),_==="portrait"&&n.unlockFlight&&(Ae=Y(T/.849),ge.from={x:g*.5-he*De*.21,y:x*.28,width:De*.02}),S=ht(ge.from.x,J,Ae),H=ht(ge.from.y,_e,Ae)-lt(Jt*Ae)*De*(B?.045:O?.098:m?.56:.41),C=ht(ge.from.width,De,Ae);let oe=n.reduced?0:p,ne="idle",xe=oe*.32%1,X=0,Z=p-(n.sadAt??-99),Te=n.opening,N=p<n.cheer;if(v){let Me=bt(g*.254,x*.158,170),rt=bt(g*.365,Me*.93+v.size*.42),St=g*.5-he*(L?Me*.308:rt);S=ht(S,St,y),H=ht(H,v.y+Me*(.07+.106*lt(Jt*v.progress*2)),y),C=ht(C,Me,y)}let ae=!n.reduced&&!B&&(ha(n.walk)>.085||Ee&&ge.end&&y<.28);ae&&(ge.movingUntil=p+.17);let de=!n.reduced&&p<(ge.movingUntil||0);if(B&&n.lockCue){let Me=n.lockCue,rt=Gd(Me,he,g,q,t.lock.offsetWidth,De,Te);S=rt.x,H=rt.y,C=rt.width,Te>0?Te>=2.55?(ne="dive",xe=Y((Te-2.55)/.86)):Te>=1.86?(ne="jump",xe=la((Te-1.86)/.69)):he<0?(ne="turn",xe=Me.reach*(1-.23*Me.turn)):(ne="listen",xe=Te*.51):Z<2.05?(ne="sad",xe=Y(Z/.29)*(1-Y((Z-1.56)/.49))):Me.walk<1?(ne=he>0?"walk":"haul",xe=Me.walk*(he>0?2.32:1.75)%1):he>0&&Me.peek>0?(ne="peek",xe=Me.peek):he<0&&(ne="turn",xe=n.reduced?.15:.13+.105*lt(oe*1.89))}else if(y>.23&&!D)if(ae||de)ne=L&&y>.86?"together":"walk";else{let Me=(p+(he<0?2.1:0))%4.2;ne=Me<1.22?"wave":"listen",xe=Me<1.22?Me/1.22*2%1:oe*.62%1}else if(R)ne="rescue",xe=E;else if(F&&T>1.21)ne=D?"secret":"whisper",xe=D||oe*.945%1,D>.65&&(H-=lt((D-.65)/.35*Jt)*De*.07);else if(P)ne="help",xe=b;else if(I&&T>1.77)ne="hug",xe=Y((T-1.77)/.866);else if(z&&["ready","dragging","cutting","served"].includes(n.phase))X=n.reduced?1:Y((p-(n.trayAt??0))/.45),ne="carry",xe=oe*.41%1;else if(ve)ne=ve.action,xe=ve.u;else if(_==="balloons"&&!n.sky&&p-n.popTime<1.01){let Me=p-n.popTime-(he===1?0:.052);ne="ears",xe=Y(Me/.136)*(1-Y((Me-(he===1?.54:.45))/.408))}else if(le&&(Le||ue.prep>.38&&ue.prep<Wi||!ae&&!de))ne=fe.action,xe=fe.u,he<0&&me.style.setProperty("--snap",String(ue.flash||0));else if(Fe&&he<0&&T<6.04)ne="haul",xe=Ze*3.5%1;else if(Fe&&he>0&&T<6.22)ne="watch",xe=Y((T-3.12)/1.3)*(.87+.13*ln(oe*4));else if(Fe&&he<0&&T>=8.16&&!n.reduced)ne="rosy",xe=Y((T-8.16)/.73)*(1-Y((T-10.13)/.52));else if(Fe)ne="offer",xe=he<0?Y((T-6.04)/.86)*(1-Y((T-7.6)/.56)):Y((T-6.22)/1.11)*(1-.71*Y((T-7.67)/.86));else if(ae||de||B&&Ee&&ge.end)ne="walk";else if(_==="portrait"&&T<3.06&&!N)ne="clap",xe=(oe*2.19+(he<0?.16:0))%1;else if(!O&&(N||z||_==="balloons"||_==="portrait")){let Me=N?"happy":z&&n.phase==="lit"?"lit":_;(ge.routine!==Me||!n.reduced&&p>=ge.since+ge.span)&&GM(ge,Me,p,i[he===1?1:0].gesture),ne=ge.gesture,xe=WM(ge,p)}if(!ve&&!Fe&&!n.reduced&&!Te&&Z>=2.05&&!D&&!Le&&!R&&!(z&&n.phase!=="lit")&&!(le&&ue.step==="printing")&&ne!=="ears"&&ne!=="walk"&&ne!=="together"&&ne!=="dive"&&(!B||n.lockCue?.ready===1)){let Me=he===1?0:1,rt=!O&&!le&&!v&&!(B&&he<0)?jd(n,Me):null,St=!F&&!N&&!(B&&he<0)?Qd(M,Me,I&&!v):null;(rt||St)&&({action:ne,u:xe}=rt||St)}if(!B&&ne==="walk"&&!le&&(S+=he*lt(Jt*Ae)*De*(1-y)*(O?.048:.165)),!O&&!B&&!n.reduced&&!le&&(H+=De*.19*n.walk*(1-y)),!B&&!n.unlockFlight&&!n.reduced&&ge.end&&!D){let Me=Math.hypot(S-ge.end.x,H-ge.end.y),rt=re&&re.top<x&&re.top+re.width*1.2>0,St=bt(1-Math.exp(-16*d),x*(rt?.87:1.21)*d/hn(1,Me));S=ht(ge.end.x,S,St),H=ht(ge.end.y,H,St),C=ht(ge.end.width,C,St)}if(!B&&!n.unlockFlight&&(H=hn(.5*C+5,bt(x-.49*C-4,H)),S=hn(.408*C,bt(g-.408*C,S))),re){if(le&&c>0){let rt=hn(-x*d,bt(x*d,le.y-H));H=hn(C*.5+5,bt(x-C*.5-5,H+rt*Y(c)))}let Me=np(re,g,x,he,S,H,C,Y(c),j);S=Me.x,H=Me.y,C=Me.width}if((ne==="walk"||ne==="together")&&!B&&!(le&&Le&&y<.23)){let Me=ge.end?Math.hypot(S-ge.end.x,H-ge.end.y):0;ae?ge.travel+=bt(d*(he===1?2.06:1.98),d*.34+Me/hn(C,1)*1.32):ge.travel+=((Math.ceil(ge.travel*2-.5)+.5)/2-ge.travel)*bt(1,d*21),xe=ge.travel%1}n.reduced&&(xe=["hug","sad","shoot","ears"].includes(ne)?1:.5),ne!=="walk"||O||B||y>.2?ge.face=1:ge.end&&ha(S-ge.end.x)>.36&&(ge.face=(S-ge.end.x)*he<0?-1:1);let ce=ge.face||1;ge.end={x:S,y:H,width:C},s[yt]={action:ne,u:xe,face:ce,tray:X,x:S,y:H,width:C,depth:O?(he===1?.03:-.03)*(1-U):B?1.12-(he<0?.6*(n.lockCue?.reach||0):0):0};let ie=ep(n,ge,s[yt],d);s[yt].look=ie;let Pe=ie.blink>.38&&ne==="idle",We=Pe?"blink":ne,ut=l[We]+Math.round((Pe?ie.blink:xe)*(Ph[We]-1));if(yt==="cocoa"&&me.dataset.cream!==(r.cream?"yes":"no")&&(me.dataset.cream=r.cream?"yes":"no"),!me.classList?.contains("live")){let Me=ne==="idle"||ne==="sit"?ie.hx*ie.focus*-4:0;me.style.setProperty("--tiltHead",Me+"deg")}me.style.setProperty("--poseX",ut%po/(po-1)*100+"%"),me.style.setProperty("--poseY",Math.floor(ut/po)/(u-1)*100+"%"),me.style.setProperty("--rows",u),me.style.setProperty("--face",String(ce)),me.style.setProperty("--tray",String(X)),me.style.width=C+"px",me.style.transform="translate3d("+(S-C/2)+"px,"+(H-C/2)+"px,0)",me.dataset.act!==ne&&(me.dataset.act=ne)}if(t.print){let ge=le&&y<.05&&ue.step==="printing"&&ue.t>1.48&&ue.t<4.1&&!ue.failed;if(t.print.hidden=!ge,ge){let me=Hd(ue,s.mochi,s.cocoa);t.print.style.width=me.width+"px",t.print.style.transform="translate3d("+me.x+"px,"+me.y+"px,0) translate(-50%,-50%) rotate("+me.angle+"rad)"}}n.gift=null,Fe&&(n.gift=XM(s,T,Ge,Q,y,n.reduced)),qM(s,E);for(let ge of i){let me=ge.side===1?g*.5-ge.end.x:ge.end.x-g*.5;ge.el.style.setProperty("--overlap",100*la(.5-me/hn(1,ge.end.width))+"%")}t.pair.dataset.mood=y>.23?"":F&&!R&&T>1.22&&!D?"whisper":I&&T>2.23?"hug":"",_==="portrait"&&T>1&&(n.unlockFlight=!1),_!=="portrait"&&!B&&(n.unlockFlight=!1)}}function XM(n,e,t,i,s,r){let{cocoa:o,mochi:a}=n,c=o.width,l=lt(t*Jt),h=r?1:Y((e-3.06)/.53)*(1-Y((e-9.88)/.77))*(1-Y(s/.23));return{size:c*.525*h,x:ht(o.x-c*.264,a.x+c*.264,t),y:ht(o.y,a.y,t)+c*(.165-.079*l-.02*i),angle:-.49+.97*t+.153*i}}function qM(n,e){let t=n.mochi.action==="rescue",i=n.mochi,s=n.cocoa;if(i.action===s.action&&["together","rescue"].includes(i.action)){let r=i.action==="together"?1:Y((e-.14)/.2)*(1-Y((e-.74)/.21)),o=(i.x+s.x)/2,a=(i.y+s.y)/2+i.width*(.072+(t?.069*lt(Jt*e):.017*ln(i.u*4*Jt)));for(let c of[i,s]){let l=(o-c.x)*2.42/c.width,h=(c.y-a)*2.42/c.width;c.contact={dx:l,dy:h,amount:r*Y((.95-ha(l))/.14)}}}}var{sin:Zs,cos:YM,min:Ks,max:ZM,abs:xA,PI:ff}=Math;function KM(n,e,t,i,s){let r=1-n/i,o=Y((r-.115)/.245)*Y((.885-r)/.245);return o?{index:s,y:n,weight:o,progress:r,size:Ks(198,t*.419,i*.205,ZM(69,e*.988))}:null}function JM(n,e,t,i,s){let{progress:r,size:o,index:a}=e,c=Y((r-.135)/.322),l=Y((r-.546)/.331),h=[329,2,22,300,340][a],u=n.canvas.width/i;if(n.setTransform(u,0,0,u,0,0),n.clearRect(0,0,i,s),n.translate(i/2,s/2),a>=2){n.translate((a===3?-1:1)*i*.318,0);let g=Ks(.81,i*.278/o);n.scale(g,g)}n.save(),n.globalAlpha=e.weight*(1-.95*l);let f=Ks(i*.435,o*2.06);for(let g of[-1,1]){n.save(),n.scale(g,1);let x=m=>o*(.062+.113*Zs(6*m+t*.57)*Zs(ff*m));n.lineWidth=1.5,n.strokeStyle="#b87641ba",n.beginPath();for(let m=0;m<=44;m++){let p=m/44*c;n.lineTo(f*p,x(p))}n.stroke();for(let m=0;m<7;m++){let p=.24+m*.107,_=Y((c-p)*5.9);if(!_)continue;let v=Ks(o*.21,f*.16)*_;n.save(),n.translate(f*p,x(p)),n.rotate((m%2?1:-1)*(.69+.19*Zs(t*1.2+m*1.7)));let y=n.createLinearGradient(0,0,v,.21*v);y.addColorStop(0,"#a66c37"),y.addColorStop(.52,"#f8c677"),y.addColorStop(1,"#fff8ce"),n.fillStyle=y,n.beginPath(),n.moveTo(0,0),n.quadraticCurveTo(.42*v,-.42*v,v,0),n.quadraticCurveTo(.47*v,.38*v,0,0),n.fill(),n.restore()}n.restore()}n.restore(),n.save(),n.globalAlpha=e.weight;let d=o/400*(1+.027*Zs(t*1.92));n.scale(d,d),vs(n,c,t,!1,{scatter:l,hue:h}),n.restore();for(let g=0;g<16;g++){let x=(g*.618+t*.14)%1,m=g*2.4+Zs(t*.75+g)*.18;n.globalAlpha=e.weight*.78*Zs(x*ff),n.fillStyle="#fffee2",n.beginPath(),n.arc(YM(m)*(.36+x*.83)*o,Zs(m)*.27*o-x*o*.23,1.15+g%3*.48,0,ff*2),n.fill()}n.globalAlpha=1}function Rg(n,e,t){let i=e.getContext("2d"),s=-1;function r(){let a=innerHeight,c=innerWidth;if(n.crossing=null,!(n.chapter==="lock"||n.reduced))for(let l=1;l<t.length;l++){let h=t[l],u=t[l-1],f=h.getBoundingClientRect().top;if(f<a*.055||f>a*.945)continue;let g=(u.querySelector(".next:not([hidden])")||u.querySelector(".actions")||u.lastElementChild).getBoundingClientRect().bottom,x=h.firstElementChild.getBoundingClientRect().top,m=x-g;if(m>32&&(n.crossing=KM((x+g)/2,m,c,a,l-1)),n.crossing)break}}function o(a){let c=n.crossing;if(!i||!c){e.hidden=!0;return}let l=Ks(innerWidth,900),h=Ks(innerHeight*.42,430),u=Ks(1.65,window.devicePixelRatio||1),f=Math.round(l*u),d=Math.round(h*u);(e.width!==f||e.height!==d)&&(e.width=f,e.height=d,e.style.width=l+"px",e.style.height=h+"px"),e.style.transform="translate3d(-50%,"+(c.y-h/2)+"px,0)",!(!a&&!e.hidden&&n.elapsed-s<.046)&&(e.hidden=!1,s=n.elapsed,JM(i,c,n.elapsed,l,h))}return{measure:r,draw:o}}var $M=[[14,78,1,46,78,5,80,24,82,34,34,124,25,117,13,107,84,122,100,82,108,61,73,60,58,69,95,64,144,13,85,17,57,19,35,47,48,48],[84,108,110,97,174,5,154,12,142,15,114,88,101,114,111,96,131,67,141,72,152,78,109,140,156,99],[189,80,187,53,139,90,154,110,164,123,189,76,192,71,184,86,162,137,203,99,213,88,231,60,220,66,209,73,216,83,235,73,231,86,205,137,247,99],[281,80,279,53,231,90,246,110,256,123,280,76,284,71,272,96,248,173,225,154,211,142,269,118,296,97],[330,79,328,52,280,90,295,110,305,123,329,76,333,71,325,86,303,137,344,99,354,90,361,72,359,72,352,83,340,124,362,111,380,101,397,61,385,69,374,77,386,95,406,78],[410,72,389,112,384,138,456,85],[419,52,419,52,416,57,416,57],[288,133,338,112,455,140,470,93]];function Cg(n){let e=n?.getContext("2d");if(!e)return()=>{};let t=[],i=0;for(let[a,c]of $M.entries()){let[l,h]=c,u=.35,f=i,d=[];for(let g=2;g<c.length;g+=6){let x=l,m=h,[p,_,v,y,w,T]=c.slice(g,g+6);for(let E=1;E<=92;E++){let R=E/92,M=1-R,b=(I,z,O,q)=>M*M*M*I+3*M*M*R*z+3*M*R*R*O+R*R*R*q,P=b(x,p,v,w),U=b(m,_,y,T),L=Math.hypot(P-l,U-h)||1e-5,B=Math.max(0,(U-h)/L*.9-(P-l)/L*.28),F=a===6?8:a===7?1.8:1.88+B*(a===0?8.4:6.5);u+=(F-u)*.24,i+=L*(.93+.45*B+.17*Math.sin(i*.033)),d.push({a:l,b:h,x:P,y:U,at:i,width:u}),l=P,h=U}}for(let g of d)a!==6&&(g.width*=Math.min(1,.14+(i-g.at)/13,.18+(g.at-f)/12));t.push(d),i+=a===5?135:46}n.parentElement.classList.add("inked");let s=n.width/480;e.setTransform(s,0,0,s,0,0);let r=e.createLinearGradient(0,0,32,162);r.addColorStop(0,"#64133b"),r.addColorStop(.53,"#98234b"),r.addColorStop(1,"#cb4563");let o=-1;return a=>{let c=Math.min(1,Math.max(0,a))*i;if(o!==c){o>c&&(e.clearRect(0,0,480,170),o=-1),e.strokeStyle=r,e.lineCap="round";for(let l of t)for(let h of l){if(h.at>c)break;h.at<=o||(e.lineWidth=h.width,e.beginPath(),e.moveTo(h.a,h.b),e.lineTo(h.x,h.y),e.stroke())}o=c}}}var{PI:Hl,sin:$n,cos:$r,min:ua,max:rs}=Math;function jM(n){let e=(i,s)=>{n.beginPath();for(let[r,o]of s)n.lineTo(r,o);n.closePath(),n.fillStyle=i,n.fill()},t=n.createLinearGradient(55,120,270,351);t.addColorStop(0,"#ffdda8"),t.addColorStop(.48,"#fff7ef"),t.addColorStop(.76,"#f3ac85"),t.addColorStop(1,"#bb6249"),e("#8d5350",[[13,142],[188,50],[335,144],[193,355],[160,369]]);for(let[i,s,r,o]of[[211,98,95,338],[91,134,83,8],[260,174,99,318],[154,186,104,339],[302,95,49,12],[129,76,58,310],[48,188,45,322],[214,210,58,9]])n.save(),n.translate(i,s),n.scale(r/172,r/172),vs(n,1,i,!1,{hue:o}),n.restore();e(t,[[9,164],[218,271],[198,379],[143,373]]),e(t,[[342,169],[204,370],[132,391],[153,266]]),e("#e3994e",[[333,176],[151,268],[151,274]]);for(let i of[1,-1])n.save(),n.translate(179,293),n.scale(i,1),e("#b1234a",[[0,0],[76,53],[50,55],[46,72]]),n.fillStyle="#d63855",n.beginPath(),n.moveTo(0,0),n.bezierCurveTo(131,-97,119,65,0,0),n.fill(),n.fillStyle="#901c39",n.beginPath(),n.ellipse(55,2,33,9,.094,0,Hl*2),n.fill(),n.restore();n.fillStyle="#ffd676",n.beginPath(),n.arc(180,293,15,0,Hl*2),n.fill()}function QM(n,e,t,i,s){let r=n?-1:1,o=t*(n?1.52:1.24)+n,a=s?0:1-Y((e-.51-n*.59)/2.9),c=s?0:Y((t-i)/3.18),l=$n(Hl*c)**2,h=rs(a**.5,Math.sqrt(l)),u=r*(.51+.09*$n(o)+.62*h*$r(o*3)),f=.27+.16*$n(o*2)+h*(.47+.44*$n(t*32+n))+.25*rs(0,$n(o*.9))**8,d=.068*$r(o*2)+h*.16*$r(t*32+n);return{x:(n?.02:.884)+r*(a*(.49+.24*$n(o*4))-.88*l),y:(n?.345:.155)+a*(.41+.28*$r(o*3))+l*((n?-.25:.14)+.41*$n(c*Hl*2)),bank:u,flap:f,lag:d,lift:h}}function eb(n,e){let t=n.getContext("2d");if(!t||e.reduced)return()=>{};let i=Array.from({length:e.limited?13:24},(r,o)=>({i:o,x:0,y:0,vx:0,vy:0})),s=t.createLinearGradient(-1,0,1,1);return s.addColorStop(0,"#fffbdd"),s.addColorStop(.39,"#ffa9b3"),s.addColorStop(1,"#e63879"),(r,o,a)=>{let c=n.getBoundingClientRect(),l=c.width,h=c.height,u=ua(e.limited?1:1.5,window.devicePixelRatio||1,1350/rs(l,h));if(!(!l||!h)){(n.width!==Math.round(l*u)||n.height!==Math.round(h*u))&&(n.width=Math.round(l*u),n.height=Math.round(h*u)),t.setTransform(u,0,0,u,0,0),t.clearRect(0,0,l,h);for(let f of i){let{i:d}=f,g=(d*.618+r*(.031+.007*(d%4)))%1,x=l*(d%2?.93:.07)+ua(l*.155,171)*$n(d*9+r*.51),m=g*(h+64)-32,p=x+f.x+c.left-a?.x,_=m+f.y+c.top-a?.y,v=a?28*Y(1-Math.hypot(p,_)/123):0;f.vx=(f.vx+o*((p||0)*v-4*f.x))*Math.exp(-o*2.7),f.vy=(f.vy+o*((_||0)*v-4*f.y))*Math.exp(-o*2.7),f.x+=f.vx*o,f.y+=f.vy*o;let y=5+d%9;t.save(),t.translate(x+f.x,m+f.y),t.rotate(d+$n(r+d)+r*.67),t.scale(y,y*(.6+.36*$n(r*1.7+d))),t.globalAlpha=.44+.31*$r(d),t.fillStyle=s,t.beginPath(),t.moveTo(0,1),t.bezierCurveTo(-2,-.53,-.64,-1.46,0,-.83),t.bezierCurveTo(.69,-1.48,1.57,-.5,0,1),t.fill(),t.restore()}}}}function Ig(n,e,t){let i=e.querySelector(".garden-frame"),s=document.querySelector("#flowersForYou"),r=[...e.querySelectorAll(".visitor")],o=Cg(e.querySelector("h2 canvas")),a=eb(e.querySelector("#drift"),n),c=t.map(y=>y.querySelector("canvas").getContext("2d")),l=[-10,-10],h=[],u=[],f=!1,d=!1,g=-10,x=0,m=0,p=y=>{n.reduced||n.elapsed-l[y]<3.18||(l[y]=n.elapsed)},_=y=>{n.reduced||(u[y]=n.elapsed,h[y]=n.blooms?.[y]?.open||0)};function v(y){if(n.chapter!=="portrait"){d=!1,s.hidden=!0;return}let w=n.sceneAge,T=n.reduced?0:n.elapsed;d||(d=!0,g=-10,h.length=u.length=0,l.fill(-10)),o(n.reduced?1:(w-.32)/4.38);let E=i.getBoundingClientRect(),R=n.attention&&T-n.attention.at<1.18?n.attention:null,M=R?(R.x-E.left)/rs(1,E.width)-.5:0,b=R?(R.y-E.top)/rs(1,E.height)-.5:0,P=1-Math.exp(-y*7);x+=(rs(-.65,ua(.65,M))-x)*P,m+=(rs(-.65,ua(.65,b))-m)*P,i.style.setProperty("--tiltX",-m*8+"deg"),i.style.setProperty("--tiltY",x*11+"deg"),i.style.setProperty("--gloss",23+x*49+$n(T*.82)*11+"%");let U=n.reduced?0:Y((-e.getBoundingClientRect().top/innerHeight-.042)/.36),L=T-g>(n.limited?.064:.035)||T<g;n.blooms=c.map((F,I)=>{let z=T-u[I],O=n.reduced?1:u[I]!=null?h[I]*(1-Y(z/.54))+Y((z-.54)/1.94):Y((w-.18-I*.41)/2.84),q=T+2*I;if(F&&L&&!t[I].classList.contains("live")){let re=F.canvas.width/400;F.setTransform(re,0,0,re,0,0),F.clearRect(0,0,400,400),F.save(),F.translate(200,200),vs(F,O,q,I===1,{scatter:U,hue:[333,8,301][I]}),F.restore()}return{open:O,time:q,scatter:U,sun:x}}),L&&(a(T,ua(.08,T-g),R),g=T),n.wings=r.map((F,I)=>{let z=QM(I,w,T,l[I],n.reduced);return F.style.transform="translate(-50%,-50%) translate("+E.width*z.x+"px,"+E.height*z.y+"px)",F.style.setProperty("--bank",z.bank+"rad"),F.style.setProperty("--fold",rs(.27,$r(z.flap))),z});let B=n.gift;if(s.hidden=!B||B.size<1,!s.hidden){if(!f){let F=s.getContext("2d");F&&jM(F),f=!0}s.style.width=B.size+"px",s.style.transform="translate3d("+B.x+"px,"+B.y+"px,0) translate(-50%,-73%) rotate("+B.angle+"rad)"}}return{frame:v,open:_,fly:p,flying:()=>l.some(y=>n.elapsed-y<3.18)}}function df(n,e,t){let i=n+.128*Math.sin(2*n),s=Math.sin(i),r=.402*e*Math.cos(i),o=Math.min(t*.246,e*.17)*s*(1+.105*s)-r*.104;return{x:r,y:o,z:s,depth:.365*e*s,scale:.822+.178*s,angle:.036*Math.cos(i),light:.856+.144*s}}function Pg(n,e){let t=[];for(let i=0;i<=144;i++){let s=df(Math.PI*(.5+i/72),n,e);t.push((i?"L":"M")+(n*.5+s.x).toFixed(2)+" "+(e*.5+s.y).toFixed(2))}return t.join("")+"Z"}function Lg(n,e,t,i){let s=(n>e/2?n-e:n)*2*Math.PI/e,r=Math.max(0,Math.min(1,(t-.1)/1.64)),o=r*r*(3-2*r),a=Math.PI/2+i+s*o,c=Math.max(0,Math.min(1,(t-.12-.113*Math.abs(s))/.64));return{a,scale:c*c*(3-2*c),spread:o}}function Dg(n,e){let t=[],i=new Ri(1,1),s=document.querySelector("#cosmos");function r(a){let c=a.querySelector("img");if(!c?.complete||!c.naturalWidth)return;let l=document.createElement("canvas");l.width=320,l.height=352;let h=l.getContext("2d");if(!h||!h.roundRect)return;let u=h.createLinearGradient(0,0,300,362);for(let[_,v]of[[0,"#ffdd79"],[.31,"#fffaf1"],[.58,"#e99039"],[.83,"#ffea92"],[1,"#da8844"]])u.addColorStop(_,v);h.fillStyle=u,h.beginPath(),h.roundRect(0,0,320,352,51),h.fill(),h.beginPath(),h.roundRect(11,11,298,330,40),h.clip();let f=Math.max(298/c.naturalWidth,330/c.naturalHeight),d=c.naturalWidth*f,g=c.naturalHeight*f;h.drawImage(c,(320-d)*.5,11+(330-g)*.3,d,g);let x=new Vo(l);x.colorSpace=At,x.anisotropy=2;let m=new Zt({map:x,alphaTest:.5,toneMapped:!1}),p=new tt(i,m);return p.visible=!1,n.add(p),p}function o(a,c,l){if(e.overPool||!l){t.forEach((d,g)=>{d&&(d.visible=!1,e.memoryCards[g].classList.remove("printed"))});return}let h=e.memoryCards||[],u=s.getBoundingClientRect(),f=h[0]?.offsetWidth||0;h.forEach((d,g)=>{let x=d.orbit;if(!x||!f)return;let m=t[g]??=r(d);if(!m)return;d.classList.add("printed");let p=f*x.scale;m.scale.set(p,1.1*p,1),m.rotation.z=-x.angle,m.visible=p>.25,m.position.set(u.left+u.width*.5-a*.5+x.x,c*.5-u.top-u.height*.5-x.y,x.depth),m.material.color.setScalar(x.light)})}return o}var un=n=>globalThis.__birthdayFiles?.[n]||n;var Ug=`// Linear camera coordinates. +Y is up and the pool lies in the XZ plane.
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
`;var{sin:Oi,cos:Vl,min:ui,max:Gl,PI:Wl,exp:nb}=Math,jr=n=>ui(1,Gl(0,n));function Rn(n,e,t){let i=jr((t-n)/(e-n));return i*i*(3-2*i)}var Ng=(n,e,t)=>n+(e-n)*t;function ib(n){let e=n.getContext("webgl2",{alpha:!1,antialias:!1,depth:!1,powerPreference:"low-power"});if(!e)return null;let t=e.createProgram();function i(u,f){let d=e.createShader(u);e.shaderSource(d,`#version 300 es
`+f),e.compileShader(d),e.attachShader(t,d),e.deleteShader(d)}if(i(e.VERTEX_SHADER,"void main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(p*2.-1.,0.,1.);}"),i(e.FRAGMENT_SHADER,Ug),e.linkProgram(t),!e.getProgramParameter(t,e.LINK_STATUS))return null;e.useProgram(t);let s=e.getUniformLocation(t,"sec"),r=e.getUniformLocation(t,"size");function o(u,f,d){e.activeTexture(e.TEXTURE0+f),e.bindTexture(e.TEXTURE_2D,e.createTexture());for(let g of[e.TEXTURE_MIN_FILTER,e.TEXTURE_MAG_FILTER])e.texParameteri(e.TEXTURE_2D,g,e.LINEAR);for(let g of[e.TEXTURE_WRAP_S,e.TEXTURE_WRAP_T])e.texParameteri(e.TEXTURE_2D,g,d);e.uniform1i(e.getUniformLocation(t,u),f)}let a=95431,c=new Uint8Array(256*256*3);for(let u=0;u<c.length;u++)a=Math.imul(1664525,a)+1013904223>>>0,c[u]=a>>>24;o("noiseMap",1,e.REPEAT),e.texImage2D(e.TEXTURE_2D,0,e.RGB,256,256,0,e.RGB,e.UNSIGNED_BYTE,c),o("skyMap",0,e.CLAMP_TO_EDGE);let l=new Image,h={ready:!1,paint(u,f,d){let g=ui(devicePixelRatio||1,Math.sqrt(124e4/(f*d))),x=Math.round(f*g),m=Math.round(d*g);(n.width!==x||n.height!==m)&&(n.width=x,n.height=m,e.viewport(0,0,x,m),e.uniform2f(r,x,m)),e.uniform1f(s,u),e.drawArrays(e.TRIANGLES,0,3)}};return l.onload=()=>{e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!0),e.texImage2D(e.TEXTURE_2D,0,e.RGB,e.RGB,e.UNSIGNED_BYTE,l),h.ready=!0,h.paint(0,160,96)},l.src=un("night.webp"),n.addEventListener("webglcontextlost",()=>{h.ready=!1,n.hidden=!0}),h}function Fg(n){let e=document.createElement("canvas");e.width=e.height=96;let t=e.getContext("2d");t.translate(48,48);let i=t.createRadialGradient(0,0,0,0,0,46),s=n?[[0,"#2040a200"],[.62,"#4786fc0d"],[.74,"#96f1ff38"],[.8,"#cffbffce"],[.83,"#b9d7ff61"],[.88,"#74a3fc00"]]:[[0,"#ffffff"],[.11,"#fffdeb"],[.19,"#ffdfa0cc"],[.37,"#ff967052"],[1,"#ff78ce00"]];for(let[r,o]of s)i.addColorStop(r,o);return t.fillStyle=i,t.fillRect(-48,-48,96,96),n&&(t.strokeStyle="#e3ffffea",t.lineWidth=5,t.lineCap="round",t.beginPath(),t.arc(0,0,31,3.82,4.63),t.stroke(),t.strokeStyle="#f8b5ffb8",t.lineWidth=3,t.beginPath(),t.arc(0,0,33,.7,1.39),t.stroke()),e}function sb(n){let e=n.getContext("2d");if(!e)return()=>{};let t=Fg(!0),i=Fg(!1),s=104,r=()=>(s=s*16807%2147483647)/2147483647,o=Array.from({length:610},(l,h)=>({a:r()*2*Wl,r:.038+r()**.7*2.71,z:r()*7,sz:r(),rate:.58+r()*.57,bubble:h%6===0})),a=Array.from({length:87},()=>({v:.15+r()*.88,a:r()*Wl*2,l:.34+r()*.83,k:r()}));function c(l,h,u,f,d=i){f<=.01||(e.globalAlpha=jr(f),e.drawImage(d,l-u,h-u,2*u,2*u))}return(l,h,u)=>{let f=ui(1.55,devicePixelRatio||1,Math.sqrt(151e4/(h*u)));(n.width!==Math.round(h*f)||n.height!==Math.round(u*f))&&(n.width=Math.round(h*f),n.height=Math.round(u*f));let d=n.width,g=n.height;if(e.setTransform(1,0,0,1,0,0),e.clearRect(0,0,d,g),e.setTransform(g,0,0,g,d/2,g/2),e.globalCompositeOperation="lighter",l<2.85){let w=jr((l-1.4)/1.45)**1.75,T=.115*Oi(w*Wl),E=1.5*(1-w*w),R=3.78*(1-w)**2,M=Math.atan2(1.5*(1+w),Gl(.001,3.78*(1-w)))-.1566*(1-Rn(1.4,2.64,l)),b=.76*Math.tan(Math.atan2(E,R)-M),P=Gl(0,l-1.36),U=Rn(1.09,1.37,l)*(1-Rn(2.55,2.84,l));e.rotate(T),c(0,b,.085+.15*nb(-9*P),U*.93);for(let L of a){let B=Vl(L.a)*L.l*P,F=Oi(L.a)*L.l*P,I=L.v*P*2.24-2.79*P*P;if(I<0)continue;let z=(E-I)*Oi(M)+(R-F)*Vl(M),O=(E-I)*Vl(M)-(R-F)*Oi(M);c(.76*B/z,.76*O/z,.003+L.k*.012,U*jr(I*13))}if(e.rotate(-T),l<1.4)return}let x=Gl(0,l-2.21),m=1.82*x*x,p=Oi(x*.99)*.27+Rn(3.4,5.2,l)*.57,_=Rn(1.5,2.84,l)*(1-Rn(4.56,fa,l)),v=Rn(2.6,3.03,l)*(1-Rn(3.47,4.24,l)),y=Rn(3.43,4.7,l)*(1-Rn(4.88,5.48,l));for(let w of o){let T=(w.z+35-m*w.rate)%7;if(T<.06)continue;let E=w.r/T,R=w.a+p*w.rate+.24*y/T,M=E*Vl(R),b=E*Oi(R)-(w.bubble?.13*v*x/T:0);if(Math.abs(b)>.57||Math.abs(M)>.5*h/u+.08)continue;let P=_*ui(1,(7-T)*1.2)*(.26+w.sz*.71),U=(.004+w.sz*.023)/T;if(w.bubble&&v>.015)c(M,b,ui(.073,U*2),P*v,t);else{if(y>.015){e.globalAlpha=jr(P*y*.74),e.lineWidth=ui(.0024,.0021/T),e.strokeStyle=w.bubble?"#abefff":"#ffd7b6";let L=y*ui(.41,.38/T);e.beginPath(),e.moveTo(M,b),e.lineTo(M*(1-L)+b*.023*y,b*(1-L)-M*.023*y),e.stroke()}c(M,b,ui(.056,U),P)}}}}var pf=1.36,fa=4.96,mf=5.82;function Og(n,e,t,i,s){let r=Rn(0,.62,n),o=jr((n-.54)/.82)**2,a=s?i*.37:e.top+e.height*.5,c=e.width||ui(t*.61,i*.28);return{x:t*.5+Oi(Wl*n/pf)*ui(.075*t,i*.059),y:Ng(Ng(a,.345*i,r),.62*i,o),size:c*(1-.33*r-.66*o),xAngle:.12-.69*r-1.16*o,yAngle:.25*Oi(n*6.13)+.64*o,zAngle:-.09-.23*Oi(3.71*n)+.38*o}}function Bg(n,e){let t=n.querySelector(".water"),i=n.querySelector(".drift"),s=n.querySelector("video"),r=document.querySelector("#fallingLetter"),o,a,c,l=!1;function h(){if(!l){l=!0;try{o=ib(t)}catch{}try{a=sb(i)}catch{}o||(s.muted=!0,s.preload="auto",s.src=un("tide.mp4"))}}let u=-1;function f(m){c=!1,s.hidden=!1,t.hidden=!0,s.src||(s.src=un("tide.mp4")),s.muted=!0;try{s.currentTime=m,s.play()?.catch(()=>{})}catch{}}function d(){h(),c=!!o?.ready,n.style.opacity="0",n.hidden=!1,t.hidden=!c,s.hidden=c,u=-1,c||f(0)}function g(m,p){if(m-u<.014&&m!==0&&p||!p&&m-u<.014&&r.hidden)return;u=m,c&&!o.ready&&f(m);let _=innerWidth,v=innerHeight;n.style.opacity=Rn(0,.59,m)*(1-Rn(fa,mf,m)),c?o.paint(m,_,v):s.readyState>1&&Math.abs(s.currentTime-m)>.2&&(s.currentTime=m),a&&a(m,_,v),r.hidden=!p||e.classList.contains("live"),r.hidden||(r.style.width=p.size+"px",r.style.transform="translate3d("+p.x+"px,"+p.y+"px,0) translate(-50%,-50%) rotate("+p.zAngle+"rad) rotateX("+p.xAngle+"rad)")}function x(){if(!c)try{s.pause()}catch{}r.hidden=!0,n.hidden=!0}return{warm:h,start:d,paint:g,end:x}}var{PI:Xl,sin:Ut,cos:Bi,max:xf,min:yf}=Math,_f=Xl*2,kg=(n,e,t)=>n+(e-n)*t,gf=[["#ff9fac","#b5134d"],["#ecd7ff","#7641be"],["#fff1a0","#da7421"],["#a1ffed","#16969c"]];function da(n,e){let t=n.createLinearGradient(-.7,-1,.55,1);e.forEach((i,s)=>t.addColorStop(s/(e.length-1),i)),n.fillStyle=t,n.fill()}function Mf(n,e){let t=n.createRadialGradient(0,0,0,0,0,2.18);t.addColorStop(0,"#fffddc"),t.addColorStop(.31,e+"99"),t.addColorStop(1,e+"00"),n.fillStyle=t,n.fillRect(-2.18,-2.18,4.36,4.36)}function vf(n,e,t,i,s,r){n.beginPath(),n.ellipse(e,t,i,s,0,0,_f),n.fillStyle=r,n.fill()}function rb(n,e){n.scale(.26+.74*Math.abs(Bi(e*4)),1),n.beginPath(),n.moveTo(-.21,1),n.bezierCurveTo(-1.3,.08,-.86,-1.19,-.12,-.82),n.bezierCurveTo(.87,-1.42,1.42,.11,-.21,1),da(n,["#fff7dd","#ff98a9","#e92e65","#bb1242"]),n.beginPath(),n.moveTo(-.21,1),n.quadraticCurveTo(.73,-.33,-.12,-.82),n.quadraticCurveTo(.15,-.11,-.21,1),n.fillStyle="#fff4db60",n.fill()}function ob(n,e){Mf(n,"#dea2ff");let t=.27+.73*Math.abs(Bi(12*e+.66*Ut(5*e)));for(let i of[1,-1]){n.save(),n.scale(t*i,1),n.beginPath(),n.moveTo(.04,.08),n.bezierCurveTo(.11,-.6,1.12,-1.26,1.15,-.8),n.bezierCurveTo(1.14,-.18,.91,.01,.62,.12),n.bezierCurveTo(1.16,.66,.35,1.27,.04,.08),da(n,["#67379a","#9f5be0","#edcbff","#aa52d0"]),n.lineWidth=.052,n.strokeStyle="#5c367e",n.stroke();for(let[s,r]of[[.9,-.73],[.91,-.43],[.79,-.21],[.56,.45]])n.beginPath(),n.moveTo(0,0),n.lineTo(s,r),n.strokeStyle="#713fa881",n.lineWidth=.029,n.stroke(),vf(n,s,r,.058,.074,"#fff9dd");n.restore()}vf(n,0,-.04,.067,.43,"#522156");for(let i of[-.19,.19])n.beginPath(),n.moveTo(0,-.35),n.quadraticCurveTo(i,-.72,i,-.52),n.lineWidth=.032,n.strokeStyle="#632460",n.stroke()}function ab(n){Mf(n,"#ffcb40"),n.beginPath();for(let e=0;e<10;e++){let t=Xl*e/5-Xl/2,i=e%2?.49:1.13;n.lineTo(Bi(t)*i,Ut(t)*i)}n.closePath(),da(n,["#fffde3","#ffe76f","#f5ac20","#dd6419"]),n.lineWidth=.067,n.lineJoin="round",n.strokeStyle="#fff6b2",n.stroke(),n.beginPath(),n.moveTo(0,-1.04),n.lineTo(.276,-.39),n.lineTo(0,.19),n.fillStyle="#fff6c1",n.fill()}function cb(n){Mf(n,"#ff92b3"),n.beginPath(),n.moveTo(0,1),n.bezierCurveTo(-2.1,-.51,-.46,-1.5,0,-.52),n.bezierCurveTo(.53,-1.53,2.06,-.47,0,1),da(n,["#fff5f1","#ff84a4","#f23b78","#c81352"]),vf(n,-.49,-.55,.13,.097,"#fffbe9")}var lb=[rb,ob,ab,cb];function zg(n,e,t,i,s,r,o){s<.24||(n.save(),n.translate(t,i),n.rotate(r),n.scale(s,s),lb[e](n,o),n.restore())}function hb(n,e,t,i,s,r){if(t<0||t>=.91)return;n.save(),n.translate(i,s);let o=1-Math.exp(-t*7.5);n.lineWidth=2.1*(1-o)+.48,n.strokeStyle="#fff8d8",n.globalAlpha=(1-Y(t/.37))*.95,n.beginPath(),n.ellipse(0,0,r*(1+o),1.15*r*(1+o),0,0,_f),n.stroke();for(let a=0;a<16;a++){let c=_f*a/16+.092*Ut(8*a),l=r*(.85+o*(.84+.65*Ut(13*a)));n.save(),n.translate(Bi(c)*l,Ut(c)*l*1.17+r*4.58*t*t),n.rotate(c+t*(a%2?14:-11));let h=r*(.31+.09*Bi(3*a))*(1-Y(t/.91));n.scale(h*(.48+.5*Ut(16*t+a)),h),n.globalAlpha=1-Y((t-.32)/.53),n.beginPath(),n.moveTo(-.53,-1),n.quadraticCurveTo(.45*Ut(t*19+a),-.3,.41,-.77),n.lineTo(.36,.28),n.lineTo(.14,.15),n.lineTo(.11,.96),n.quadraticCurveTo(-.82,.52,-.53,-1),da(n,[gf[e][1],gf[e][0],"#fff1ca",gf[e][1]]),n.restore()}n.restore()}function ub(n,e,t,i,s,r=!1){let o=t.bodies[e.i],a=e.i,c=t.time-e.at,l=i.left+o.x,h=i.top+o.y,u=.443*o.w*o.size,f=t.time-e.cue;if(c<0||f>1.25&&c>2.24)return;hb(n,a,c,l,h,u);let d=(r?7:13)-(a===1?2:0);if(c<2.24)for(let g=0;g<d;g++){let x=g*2.39996+a,m=Y(c/.94),p=1-Math.exp(-c*3.6),_=g*2.42+c*1.86,v=Bi(x)*u*(1.36+.92*Ut(g*4))*p,y=l+v,w=h+u*Ut(x)*p*1.78;a===0&&(y+=Ut(_)*c*29,w+=u*(1.95*c*c-.48*p)),a===1&&(y+=m*u*1.4*Ut(3*c+g),w-=c*(51+13*g)+19*Ut(_*3)*m),a===2&&(w+=u*(2.7*c*c-1.05*p),y+=c*27*Bi(x)),a===3&&(w-=c*(52+8*g),y+=24*m*Ut(_));let T=1-Y((c-1.02-.15*Ut(g))/.99);n.globalAlpha=T;let E=(a===1?13:8)+g%4*2;zg(n,a,y,w,E*Y(c/.14),a===1?.34*Ut(_):a===3?.22*Bi(_):_,c+.29*g),n.globalAlpha=1}if(!(!s?.mochi||f>1.23))for(let g of[1,-1]){if(a===0&&g<0||a===1&&g>0)continue;let x=g===1?s.mochi:s.cocoa;if(!x)continue;let m=x.width,p=a===0||a===2,_=Y((f-.48)/.42),v=x.paw||{x:x.x+g*m*(.354-.19*_),y:x.y+m*(-.23+.26*_)},y=p?v.x:a===1?x.x-m*(.37+.41*Ut(3*f)):x.x+g*m*.13,w=p?v.y-m*.085:a===1?x.y-m*(.54+.16*Bi(9*f)):x.y-m*.59,T=Y((f+.16)/(p?.71:.74)),E=Ut(T*Xl),R=xf(0,-f-.16),M=kg(l,y,T)+g*E*yf(98,i.width*.15)+35*Ut(R*4),b=kg(h,w,T)-E*71-40*Ut(R*2),P=yf(18,xf(10,m*(p?.126:.151)))*Y(c/.14)*(1-Y((f-.85)/.37));zg(n,a,M,b,P,a===1?.38*Ut(6*f):E*2+g*.22,c*(1-T)+(a===1?f:0))}}function Hg(n,e,t){let i;return()=>{let s=e.sky;if(e.reduced||e.chapter!=="balloons"||!s?.bursts.length||e.crossing?.weight>.23||s.bursts.every(l=>s.time-l.at>2.24&&s.time-l.cue>1.25)){n.hidden=!0;return}if(i??=n.getContext("2d"),!i)return;let r=yf(e.limited?1:1.5,devicePixelRatio||1,1600/xf(innerWidth,innerHeight)),o=Math.round(innerWidth*r),a=Math.round(innerHeight*r);(n.width!==o||n.height!==a)&&(n.width=o,n.height=a),n.hidden=!1,i.setTransform(r,0,0,r,0,0),i.clearRect(0,0,innerWidth,innerHeight);let c=t.getBoundingClientRect();for(let l of s.bursts)ub(i,l,s,c,e.cast,e.limited)}}var Vg=["pink","lavender","gold","mint"];function Gg(n,e,t,i,s){let r=document.querySelector("#balloons"),o=L=>r.querySelector(L),a=L=>[...r.querySelectorAll(L)],c=o(".bunch"),l=a(".ball"),h=o(".current-wish"),u=o("#cakeNext"),f=o("#skipBalloons"),d=o("#againBalloons"),g=o("#hint"),x=g.textContent,m=a(".fireflies i"),p=Hg(document.querySelector("#wishLight"),n,c),_,v=!1,y=null,w="",T=!1,E=L=>{R.forEach((B,F)=>B.setAttribute("aria-pressed",String(L===F))),h.textContent=e[L],s(h,[{opacity:0,transform:"translateY(-6px)"},{opacity:1,transform:"none"}],445)},R=e.map((L,B)=>{let F=document.createElement("button");return F.setAttribute("aria-label","Read the "+Vg[B]+" wish"),F.onclick=()=>E(B),o(".initials").append(F),F});function M(){let L=c.offsetWidth||c.getBoundingClientRect().width,B=c.offsetHeight||c.getBoundingClientRect().height;!L||!B||w===L+":"+B||(w=L+":"+B,pp(_,l.map(F=>{let I=F.offsetWidth||L*.26;return{w:I,cx:F.offsetLeft+I/2,cy:F.offsetTop+(F.offsetHeight||I/.77)/2}}),L,B))}function b(){_=n.sky=dp(n.reduced),n.flightStart=n.elapsed,n.popAt=[],n.popTime=-99,y=null,v=!1,T=!1,w="",g.textContent=x,u.hidden=o(".afterglow").hidden=!0,f.hidden=!1,h.textContent="",m.forEach(L=>L.classList.remove("saved")),R.forEach(L=>{L.disabled=!0,L.textContent="",L.removeAttribute("aria-pressed")}),l.forEach(L=>{L.disabled=!1,L.style.transform="",L.style.visibility="hidden",L.classList.remove("burst","pinched","torn")}),c.classList.remove("empty"),c.classList.add("risen"),M(),U(0)}function P(L){let B=l[L],F=R[L];n.pulse(11),t.fx("pop",[.93,1.12,.84,1.04][L]),m[L].classList.add("saved"),F.disabled=!1,F.textContent="LOVE"[L],F.setAttribute("aria-label","LOVE"[L]+" \u2014 read the "+Vg[L]+" wish"),s(F,[{scale:".5",opacity:0},{scale:"1.18",opacity:1,offset:.76},{scale:"1",opacity:1}],490),n.reduced||i(B,F,470),E(L);let I=R.filter(z=>z.disabled).length;g.textContent=I?I===1?"One more wish to find.":I+" wishes still floating.":"Four wishes, one word. Tap a letter to read it again.",I||(u.hidden=!1,f===document.activeElement&&u.focus({preventScroll:!0}),f.hidden=!0,T&&u.focus({preventScroll:!0}),T=!1)}function U(L){if(!_||n.chapter!=="balloons"||n.crossing?.weight>.23||(v||M(),!_.bodies.length))return;let B=_.bursts.length;if(v&&_.time-_.bursts.at(-1).cue>2.4)return;gp(_,L);let F=Gh(_);_.reaction=F?.i;for(let I of _.bodies){let z=l[I.i];if(z.classList.contains("burst"))continue;if(I.split&&(n.reduced||I.age>Qn+.8)){z.classList.add("burst"),z.style.visibility="hidden";continue}z.style.visibility="visible";let O=I.active&&I.y<=_.height;z.dataset.airborne!==String(O)&&(z.dataset.airborne=String(O)),z.style.opacity=I.active?"1":"0",z.style.transform="translate3d("+(I.x-I.cx).toFixed(2)+"px,"+(I.y-I.cy).toFixed(2)+"px,0) scale("+I.size.toFixed(4)+")",z.querySelector("span").classList.contains("live")||(z.classList.toggle("torn",!!I.split),z.style.setProperty("--press",String(I.squeeze+I.dent*.46)),z.style.setProperty("--lean",I.swing*.24+"rad"),z.style.setProperty("--cord",I.swing+.32*I.tail+"rad"),z.style.setProperty("--tension",String(I.stretch)))}for(let I=B;I<_.bursts.length;I++)P(_.bursts[I].i);!v&&_.bursts.length===4&&_.bodies.every(I=>I.age>Qn+.8)&&(v=!0,c.classList.add("empty"),o(".afterglow").hidden=!1,t.fx("sparkle"))}return d.onclick=()=>{b(),r.querySelector("h2").focus({preventScroll:!0})},l.forEach((L,B)=>{let F=!1;L.onpointerdown=I=>{if(!_||I.isPrimary===!1||I.button!==0||n.reduced)return;F=!1;let z=_.bodies[B];!z||z.split||(z.held=!0,y={b:L,p:z,id:I.pointerId,x:I.clientX,y:I.clientY,last:I.clientX},L.setPointerCapture?.(I.pointerId))},L.onpointermove=I=>{if(y?.b!==L||y.id!==I.pointerId)return;let z=I.clientX-y.x,O=I.clientY-y.y;if(Math.hypot(z,O)>10&&(F=!0),F&&Math.abs(z)>Math.abs(O)){let q=y.p.w*1.38;Vh(y.p,Math.max(-q,Math.min(q,(I.clientX-y.last)*6)),0)}y.last=I.clientX},L.onpointercancel=L.onpointerup=L.onlostpointercapture=I=>{y?.b!==L||y.id!==I.pointerId||(I.type==="pointercancel"&&(F=!0),y.p.held=!1,y=null)},L.onclick=I=>{if(F&&I.detail){F=!1;return}if(!_||!mp(_,B))return;n.reduced&&(_.bodies[B].poppedAt-=1.1),n.popAt[B]=n.popTime=n.elapsed;let z=I.detail===0&&document.activeElement===L;if(L.disabled=!0,L.classList.add("pinched"),z){let O=l.slice(B+1).concat(l.slice(0,B)).find(q=>!q.disabled);O?O.focus({preventScroll:!0}):T=!0}U(0)}}),{frame:U,launch:b,glow:p,busy:()=>!!_&&(_.time<4||_.bodies.some(L=>L.held||L.dent>.015)||_.bursts.some(L=>_.time-L.cue<1.26||_.time-L.at<2.24)||_.bodies.some(L=>L.poppedAt!=null&&!L.split))}}import{birthday as Nt}from"./content.js";var{min:fb,max:Wg,PI:db,sin:qg}=Math;function Xg(n){let e=new Pt,t=new Pt;for(let i of n.slices){let s=i.clone();s.position.x=-.29,s.position.z=-.69,s.position.y=i.userData.baseY,s.scale.setScalar(1),s.rotation.set(0,0,0),s.visible=!0,s.traverse(r=>{r.morphTargetInfluences&&(r.morphTargetInfluences[0]=1);let o=r.userData.ripe;o&&(r.position.y=o.y,r.rotation.z=o.z,r.scale.fromArray(o.scale),r.visible=!0),r.name==="GlazePiece"&&(r.visible=!0,r.morphTargetInfluences[1]=0)}),t.add(s)}return t.rotation.y=.78,e.add(t),e}function Yg(n,e){if(!n.focus){let t=n.focus=new Pt,i=n.node.Plate.clone();i.position.y=0,i.scale.set(.68,1,.68);let s=Xg(n),r=new Pt;r.position.y=-1.03,r.add(i,s),t.add(r),n.root.add(t),t.visible=!1}for(let t of e){if(t.dish)continue;let i=t.dish=new Pt,s=n.node.Plate.clone();s.position.y=0,s.scale.set(.306,.33,.306),i.add(s),i.position.set(0,.744,.696),i.rotation.x=.197,i.visible=!1,t.node.Bear.add(i);let r=t.bite=Xg(n);r.visible=!1,i.add(r)}}var Qr=new k,ql=new k;function Zg(n,e,t){for(let i of e){if(!i.dish||!i.bite)continue;let s=i.bite,r=i.name==="cocoa",o=Y((t.cutTime-(r?2.59:2.25))/.88);s.visible=o>0&&["cutting","served"].includes(t.phase),s.visible&&(ql.set(0,-.001,0),s.scale.setScalar(.245*(.23+.77*o)),s.rotation.set(0,(r?-1:1)*(1-o)*2.65,0),o<1&&(Qr.set(0,0,0),n.root.localToWorld(Qr),Qr.y+=qg(o*db)*fb(n.width*.39,145),Qr.z+=n.width*.38,i.dish.worldToLocal(Qr),ql.lerpVectors(Qr,ql,o)),s.position.copy(ql))}}function Kg(n,e){if(!n.focus)return;let t=Y((e-1.87)/1.03),i=Y((e-2.19)/.26);n.model.scale.setScalar(Wg(1e-4,1-t)),n.model.position.y=-1.19*(1-t)-.43*t,n.model.visible=t<.997,n.focus.visible=i>0,n.focus.position.set(.64*(1-t)+.16*t,.25*qg(t*Math.PI)+.85*t,1.75),n.focus.rotation.y=(1-t)*-.63+.024,n.focus.rotation.x=-.082,n.focus.scale.setScalar(Wg(.001,i*(.72+t*.64)))}var{PI:pa,sin:Jg,min:pb,max:$g,abs:mb}=Math,bf=n=>1-(1-pb(1,$g(0,n)))**3;function gb(n){let t=new Uint8Array(36864);for(let r=0;r<9216;r++){let o=Math.hypot(r%96-47.5,Math.floor(r/96)-47.5)/47.5;t.set([255,255,255,255*bf((1-o)/.31)],r*4)}let i=new Fs(t,96,96);i.magFilter=i.minFilter=qt,i.needsUpdate=!0;let s=new Ri(1,1);return[0,1,2].map(()=>{let r=new tt(s,new Zt({map:i,color:5710356,transparent:!0,depthWrite:!1}));return r.rotation.x=-pa/2,n.add(r),r})}function xb(n){let{model:e,node:t}=n,i=new Ei(new Xo(1,0),new cn({roughness:.95}),30);i.frustumCulled=!1;let s=[13005105,16763761,16770729,14915920].map(c=>new Oe(c));for(let c=0;c<30;c++)i.setColorAt(c,s[c%4]);e.add(i);let r=Oa.map(([c,l])=>{let h=new Un(16753476,0,1,2);return h.position.set(c,2.565,l+.04),e.add(h),h}),o=Array.from({length:8},(c,l)=>{let h=t["Berry"+l];return h.userData.ripe={y:h.position.y,z:h.rotation.z,scale:h.scale.toArray()},h}),a=gb(e);return e.traverse(c=>{if(!c.isMesh)return;let l=c.material;!l.bumpMap&&l.map&&["Butter sponge","Toasted sponge","Wild strawberries"].includes(l.name)&&(l.bumpMap=l.map,l.bumpScale=l.name==="Wild strawberries"?.56:1.15,l.needsUpdate=!0),l.name==="Strawberry coulis"&&(l.envMapIntensity=1.18)}),{grain:i,fruit:o,lights:r,shadows:a,toss:new gt}}function yb(n,e){n.traverse(t=>{t.morphTargetInfluences&&(t.morphTargetInfluences[0]=e)})}function jg(n,e){let{age:t,phase:i}=e,{grain:s,fruit:r,lights:o,shadows:a,toss:c}=n.bakery??=xb(n),l=i==="cutting"||i==="dragging"?e.cutTime:i==="served"?3.65:0,h=bf((l-1.58)/.92),u=ka(t);n.root.rotation.x=nr+h*.058,n.root.rotation.y=-.09*h+u.tilt;let f=n.node,d=f.Knife;if(d.visible=l>0&&l<1.62,d.visible){let m=l<.81?0:1,p=(l-.81*m)/.81;d.rotation.y=-pa/2+m*pa/4,d.rotation.z=.04+.22*mb(p-.5),d.position.set(0,1.93-1.93*Jg(p*pa),0)}f.Plate.position.y=u.plate,f.Plate.visible=t>0;for(let m=0;m<3;m++){let p=u.layers[m],_=a[m];_.visible=p.u>0&&(m===0||p.height>.001)&&h===0,_.position.y=p.y-p.height+.003,_.scale.setScalar((m===0?2.93:2.58)+p.height*.24),_.material.opacity=(m===0?.48:.28)*p.u/(1+p.height*2);for(let v of["","Slice"]){let y=f[v+"Layer"+(m+1)];if(y.visible=p.u>0,y.position.y=p.y,y.rotation.z=p.lean,y.scale.set(p.sx,p.sy,p.sx),m===2)continue;let w=f[v+"Cream"+(m+1)];w.visible=p.spread>.01,w.position.y=p.fillingY;let T=$g(.001,p.spread*p.bulge);w.scale.set(T,p.compression,T),yb(w,p.squeeze)}}for(let m of[f.Glaze,f.GlazePiece])m.visible=u.coat>0,m.morphTargetInfluences[0]=u.pour,m.morphTargetInfluences[1]=u.coat-u.pour;r.forEach((m,p)=>{let _=za(t,p),v=m.userData.ripe;m.visible=_.drop>0,m.position.y=v.y+_.lift,m.rotation.z=v.z+_.wobble;let y=1+_.squash*.5;m.scale.set(v.scale[0]*y,v.scale[1]*(1-_.squash),v.scale[2]*y)});let g=0;e.reduced||Va(t,e.limited,(m,p,_,v,y,w)=>{c.position.set(m,p,_),c.rotation.set(y+w*12,17*w-y,y*.5),c.scale.set(v*1.32,v*.78,v),c.updateMatrix(),s.setMatrixAt(g++,c.matrix)}),s.visible=g>0,s.count=g,g&&(s.instanceMatrix.needsUpdate=!0);for(let m of n.slices)m.position.x=.47*h,m.position.z=1.105*h,m.position.y+=h*.085+Jg(h*pa)*.16,m.rotation.y=h*.125;let x=n.width/4.1;for(let m=0;m<4;m++){let p=f["Candle"+(m+1)],_=Ha(t,m),v=i==="lit"||i==="assembling"?0:i==="blowing"?bf((e.blowTime-.33)/.66):1;p.visible=_.u>0&&v<1,p.position.y=1.68+_.lift+v*1.67,p.scale.setScalar(1-v),o[m].distance=x*3.85,o[m].intensity=.28*Rh(e,m)*x*x,o[m].visible=e.chapter==="cake"&&["assembling","lit","blowing"].includes(i)}Kg(n,l)}function Qg(n,e,t,i,s,r){let{shade:o,warmth:a}=Ba(r);e.intensity=1.55-1.04*o,t.intensity=1.54-.62*o,i.intensity=1.27-.85*o,n.environmentIntensity=.58-.32*o;for(let c of s){let l=r.chapter==="cake"&&["assembling","lit","blowing"].includes(r.phase);!c.reflector&&l&&(c.reflector=new Un(16752197,0,1,2),n.add(c.reflector));let h=c.reflector;if(!h||(h.visible=l&&c.root.visible,!h.visible))continue;let u=c.width/c.size,f=c.name==="mochi"?1:-1;h.position.copy(c.root.position),h.position.x+=f*.76*u,h.position.y+=.45*u,h.position.z+=1.32*u,h.distance=2.65*u,h.intensity=a*1.32*u*u}}var{PI:Js,sin:Lt,cos:fi,pow:_b,max:vb,min:HA}=Math;function e0(n,e=!1){let t=e?7:11,i=e?6:10,s=[],r=[],o=[];for(let m=-1;m<=3;m++){let p=m<0?6:10-m;for(let _=0;_<p;_++){let v=2*Js*_/p+.772*m+.043*Lt(_*23)+n*1.1,y=m<0,w=(.82-.131*m)*(1+.054*Lt(_*8+m)),T=s.length;for(let E=0;E<=t;E++){let R=E/t,M=y?.21*Lt(Js*R):(.39+.04*m)*_b(Lt(Js*R*.87),.8)*(.55+.85*R);for(let b=0;b<=i;b++){let P=2*b/i-1,U=P*P,L=R+(y?0:R**4*(.074*Lt(Js*U)-.13*U**3)),B=M*P+.072*R*R,F=.026*fi(P*25)*R,I=n===1?.022:n===2?.868:.935,z=.28+.4*L+.093*U+.082*R**7+F-.021*m+.038*fi(2*v+R),O=new Oe().setHSL(y?.381+.052*R:I+.048*R,y?.32:.92,y?.22+.212*R-.08*P:z,At),q=s.length;E&&b&&r.push(q-i-2,q-i-1,q,q-i-2,q,q-1),s.push({f:L,r:B,rise:.118*Lt(Js*L)+U*M*.33+.025*R*Lt(8*P+v),col:O,transmission:y?.035:(.13+.62*L**3+.25*U)*(.74+.26*Lt(P*16))})}}o.push({a:v,first:T,last:s.length,length:w,row:m})}}let a=s.length;for(let m=0;m<56;m++){let p=2.39996*m,_=.023*Math.sqrt(m),v=_*fi(p),y=_*Lt(p),w=.44-_*.43,T=s.length;s.push({x:v,y,z:w,col:new Oe(16776930)});for(let E=0;E<6;E++){let R=E*Js/3;s.push({x:v+.031*fi(R),y:y+.031*Lt(R),z:w-.038,col:new Oe(m%3?16755228:15231517)}),r.push(T,T+E+1,T+1+(E+1)%6)}}let c=new Gt,l=()=>new Rt(new Float32Array(s.length*3),3).setUsage(zu),h=l(),u=l();c.setIndex(r),c.setAttribute("position",h),c.setAttribute("color",u);let f=new tt(c,new Zt({vertexColors:!0,side:gn,toneMapped:!1}));f.frustumCulled=!1;let d=-10,g=-1,x=-1;return f.grow=({open:m=1,scatter:p=0,time:_=0,sun:v=0}={})=>{if(g===m&&x===p&&Math.abs(_-d)<(e?.11:.055))return;d=_,g=m,x=p;for(let{a:w,first:T,last:E,length:R,row:M}of o){let b=M<0,P=Y((m-M*.125-.04*(1+Lt(8*w)))/.54),U=Y((p-.043*(M+1)-.06*(1+Lt(3*w)))/.69),L=.14+M*.023+(b?1.76:1.64-.256*M)*P+.032*Lt(w*3+_),B=w+.09*P+U*(1.1+Lt(5*w)),F=fi(B),I=Lt(B),z=Lt(L),O=fi(L),q=R*(1-.97*U)*(b?.46+.54*P:1),re=U*(2.55+.89*fi(5*w))*fi(w+U),ye=U*(1.59*Lt(w+U)+.55),be=(.42+.28*Lt(_*.84+w)+.76*vb(0,fi(w-2.25+v)))*(.56+.44*P);for(let Fe=T;Fe<E;Fe++){let{f:Ze,r:Ge,rise:Q,col:j,transmission:le}=s[Fe],Ce=q*(Ze*z+.138*Lt(Js*Ze))+.047,ue=q*Ge*(.55+.45*P);h.setXYZ(Fe,re+F*Ce-I*ue,ye+I*Ce+F*ue,q*(Ze*O+Q)+M*.057);let Le=be*le;u.setXYZ(Fe,j.r+Le,j.g+Le*.62,j.b+Le*.33)}}let y=Y((m-.55)/.38)*(1-Y(p*2));for(let w=a;w<s.length;w++){let{x:T,y:E,z:R,col:M}=s[w];h.setXYZ(w,T*y,E*y,R*y),u.setXYZ(w,M.r,M.g,M.b)}h.needsUpdate=u.needsUpdate=!0,f.rotation.set(-.68+.52*m+.07*Lt(_*.78),.21*fi(n+_*.41),.13*Lt(_*.64)),f.scale.setScalar((.68+.32*m)*(1-Y((p-.77)/.23)))},f.grow({open:0}),f}var n0=["balloon","lilac","honey","mint"],t0=[1.04,.91,1.07,.87],Sf=new k;function i0(n){let e=n.mixer=new ta(n.model);for(let i of n.model.animations){let s=e.clipAction(i).play();s.paused=!0,n[i.name]=s}let t=n.node;n.samples=[t.Flight.quaternion,t.Trail.quaternion,t.Tip.quaternion,t.Inflated.scale,t.Tie.position].map(i=>({value:i,sample:i.clone()})),n.skin=[n.node.Shell,n.node.Stardust].map(i=>{i.geometry=i.geometry.clone();let s=i.geometry.attributes.position;return{part:i,pos:s,rest:s.array.slice()}}),n.shreds=Array.from({length:10},(i,s)=>n.node["Shred"+s])}function s0(n,e){let t=n.index,i=n.el.parentNode;if(e.sky){let f=e.sky,d=f.bodies[t];if(!d?.active||d.age>=Qn+.79||f.reduced&&d.split){n.root.visible=!1;return}let g=f.reduced?0:Math.max(0,f.time-xo[t]),x=Math.max(0,d.age-Qn+.131);n.Rise.time=Math.min(g*t0[t],2.779),n.Float.time=g%n.Float.getClip().duration,n.Pop.time=Math.min(.909,x);for(let{value:w,sample:T}of n.samples)w.copy(T);n.mixer.update(0);for(let{value:w,sample:T}of n.samples)T.copy(w);let{Flight:m,Drift:p,Inflated:_,Trail:v,Tip:y}=n.node;m.position.set(0,0,0),m.scale.setScalar(1),p.position.set(0,0,.12*Math.cos(g+t)),m.rotation.z+=d.swing*.22,v.rotation.z+=d.swing,y.rotation.z+=d.tail-d.swing,v.scale.y=d.stretch,_.visible=!d.split,_.scale.x*=1+d.squeeze*.46,_.scale.y*=1-d.squeeze,_.scale.z*=1+d.squeeze*.5,n.node.Tie.position.y+=.97*d.squeeze;for(let w of n.shreds)w.visible=d.split&&x<.79;if(!d.split&&(d.dent>.001||n.pressed)){n.pressed=d.dent>.001;for(let{part:w,pos:T,rest:E}of n.skin){for(let R=0;R<E.length;R+=3){let M=E[R],b=E[R+1],P=E[R+2],U=Math.max(0,M*d.nx/.91-b*d.ny/1.07),L=n.pressed?1-d.dent*U**5:1;T.setXYZ(R/3,M*L,b*L,P*L)}T.needsUpdate=!0,!e.limited&&w===n.node.Shell&&w.geometry.computeVertexNormals()}}return}let s=e.flightStart===null?-1:e.elapsed-e.flightStart-xo[t],r=e.popAt[t],o=r==null?0:e.elapsed-r;if(s<0&&!e.reduced||e.flightStart===null||o>=.91){n.root.visible=!1;return}let a=Math.max(0,s-o);n.Rise.time=e.reduced?2.77:Math.min(a*t0[t],n.Rise.getClip().duration-1e-5),n.Float.time=e.reduced?0:a%n.Float.getClip().duration,n.Pop.time=Math.min(.909,Math.max(0,o)),n.mixer.update(0),n.node.Inflated.visible=o<.135;for(let f of n.shreds)f.visible=o>.115&&o<.79;let c=n.node.Flight,l=n.node.Drift;Sf.copy(l.position).multiply(c.scale).applyQuaternion(c.quaternion).add(c.position);let h=Sf.x*n.width/4.2,u=-Sf.y*n.width/4.2;i.bubble={dx:h,dy:u},i.style.setProperty("--hit","translate("+h.toFixed(2)+"px,"+u.toFixed(2)+"px) scale("+c.scale.x.toFixed(3)+")")}function wf(n,e){if(e===Bu)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),n;if(e===Wr||e===aa){let t=n.getIndex();if(t===null){let o=[],a=n.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);n.setIndex(o),t=n.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),n}let i=t.count-2,s=[];if(e===Wr)for(let o=1;o<=i;o++)s.push(t.getX(0)),s.push(t.getX(o)),s.push(t.getX(o+1));else for(let o=0;o<i;o++)o%2===0?(s.push(t.getX(o)),s.push(t.getX(o+1)),s.push(t.getX(o+2))):(s.push(t.getX(o+2)),s.push(t.getX(o+1)),s.push(t.getX(o)));s.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=n.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),n}var Yl=class extends ci{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Pf(t)}),this.register(function(t){return new Lf(t)}),this.register(function(t){return new Hf(t)}),this.register(function(t){return new Vf(t)}),this.register(function(t){return new Gf(t)}),this.register(function(t){return new Uf(t)}),this.register(function(t){return new Nf(t)}),this.register(function(t){return new Ff(t)}),this.register(function(t){return new Of(t)}),this.register(function(t){return new If(t)}),this.register(function(t){return new Bf(t)}),this.register(function(t){return new Df(t)}),this.register(function(t){return new zf(t)}),this.register(function(t){return new kf(t)}),this.register(function(t){return new Rf(t)}),this.register(function(t){return new Wf(t)}),this.register(function(t){return new Xf(t)})}load(e,t,i,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let l=Di.extractUrlBase(e);o=Di.resolveURL(l,this.path)}else o=Di.extractUrlBase(e);this.manager.itemStart(e);let a=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new Br(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},i,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,i,s){let r,o={},a={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===l0){try{o[je.KHR_BINARY_GLTF]=new qf(e)}catch(u){s&&s(u);return}r=JSON.parse(o[je.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new Qf(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],f=r.extensionsRequired||[];switch(u){case je.KHR_MATERIALS_UNLIT:o[u]=new Cf;break;case je.KHR_DRACO_MESH_COMPRESSION:o[u]=new Yf(r,this.dracoLoader);break;case je.KHR_TEXTURE_TRANSFORM:o[u]=new Zf;break;case je.KHR_MESH_QUANTIZATION:o[u]=new Kf;break;default:f.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(i,s)}parseAsync(e,t){let i=this;return new Promise(function(s,r){i.parse(e,t,s,r)})}};function Mb(){let n={};return{get:function(e){return n[e]},add:function(e,t){n[e]=t},remove:function(e){delete n[e]},removeAll:function(){n={}}}}var je={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Rf=class{constructor(e){this.parser=e,this.name=je.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let i=0,s=t.length;i<s;i++){let r=t[i];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,i="light:"+e,s=t.cache.get(i);if(s)return s;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,h=new Oe(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],Yt);let u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new is(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Un(h),l.distance=u;break;case"spot":l=new Qo(h),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),di(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(i,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,i=this.parser,r=i.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return i._getNodeRef(t.cache,a,c)})}},Cf=class{constructor(){this.name=je.KHR_MATERIALS_UNLIT}getMaterialType(){return Zt}extendParams(e,t,i){let s=[];e.color=new Oe(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Yt),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(i.assignTexture(e,"map",r.baseColorTexture,At))}return Promise.all(s)}},If=class{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},Pf=class{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:tn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(i.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(i.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(i.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new qe(a,a)}return Promise.all(r)}},Lf=class{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_DISPERSION}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:tn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},Df=class{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:tn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(i.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(i.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},Uf=class{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_SHEEN}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:tn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new Oe(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=s.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],Yt)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(i.assignTexture(t,"sheenColorMap",o.sheenColorTexture,At)),o.sheenRoughnessTexture!==void 0&&r.push(i.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},Nf=class{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:tn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(i.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},Ff=class{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_VOLUME}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:tn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(i.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new Oe().setRGB(a[0],a[1],a[2],Yt),Promise.all(r)}},Of=class{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_IOR}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:tn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},Bf=class{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_SPECULAR}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:tn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(i.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new Oe().setRGB(a[0],a[1],a[2],Yt),o.specularColorTexture!==void 0&&r.push(i.assignTexture(t,"specularColorMap",o.specularColorTexture,At)),Promise.all(r)}},kf=class{constructor(e){this.parser=e,this.name=je.EXT_MATERIALS_BUMP}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:tn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(i.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},zf=class{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:tn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(i.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},Hf=class{constructor(e){this.parser=e,this.name=je.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,i=t.json,s=i.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},Vf=class{constructor(e){this.parser=e,this.name=je.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,i=this.parser,s=i.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],c=i.textureLoader;if(a.uri){let l=i.options.manager.getHandler(a.uri);l!==null&&(c=l)}return i.loadTextureImage(e,o.source,c)}},Gf=class{constructor(e){this.parser=e,this.name=je.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,i=this.parser,s=i.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],c=i.textureLoader;if(a.uri){let l=i.options.manager.getHandler(a.uri);l!==null&&(c=l)}return i.loadTextureImage(e,o.source,c)}},Wf=class{constructor(e){this.name=je.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,i=t.bufferViews[e];if(i.extensions&&i.extensions[this.name]){let s=i.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let c=s.byteOffset||0,l=s.byteLength||0,h=s.count,u=s.byteStride,f=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,f,s.mode,s.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(d),h,u,f,s.mode,s.filter),d})})}else return null}},Xf=class{constructor(e){this.name=je.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,i=t.nodes[e];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;let s=t.meshes[i.mesh];for(let l of s.primitives)if(l.mode!==Fn.TRIANGLES&&l.mode!==Fn.TRIANGLE_STRIP&&l.mode!==Fn.TRIANGLE_FAN&&l.mode!==void 0)return null;let o=i.extensions[this.name].attributes,a=[],c={};for(let l in o)a.push(this.parser.getDependency("accessor",o[l]).then(h=>(c[l]=h,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{let h=l.pop(),u=h.isGroup?h.children:[h],f=l[0].count,d=[];for(let g of u){let x=new Ke,m=new k,p=new Vt,_=new k(1,1,1),v=new Ei(g.geometry,g.material,f);for(let y=0;y<f;y++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,y),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,y),c.SCALE&&_.fromBufferAttribute(c.SCALE,y),v.setMatrixAt(y,x.compose(m,p,_));for(let y in c)if(y==="_COLOR_0"){let w=c[y];v.instanceColor=new ns(w.array,w.itemSize,w.normalized)}else y!=="TRANSLATION"&&y!=="ROTATION"&&y!=="SCALE"&&g.geometry.setAttribute(y,c[y]);gt.prototype.copy.call(v,g),this.parser.assignFinalMaterial(v),d.push(v)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}},l0="glTF",ma=12,r0={JSON:1313821514,BIN:5130562},qf=class{constructor(e){this.name=je.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,ma),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==l0)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-ma,r=new DataView(e,ma),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let c=r.getUint32(o,!0);if(o+=4,c===r0.JSON){let l=new Uint8Array(e,ma+o,a);this.content=i.decode(l)}else if(c===r0.BIN){let l=ma+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Yf=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=je.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let i=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(let h in o){let u=$f[h]||h.toLowerCase();a[u]=o[h]}for(let h in e.attributes){let u=$f[h]||h.toLowerCase();if(o[h]!==void 0){let f=i.accessors[e.attributes[h]],d=eo[f.componentType];l[u]=d.name,c[u]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,f){s.decodeDracoFile(h,function(d){for(let g in d.attributes){let x=d.attributes[g],m=c[g];m!==void 0&&(x.normalized=m)}u(d)},a,l,Yt,f)})})}},Zf=class{constructor(){this.name=je.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Kf=class{constructor(){this.name=je.KHR_MESH_QUANTIZATION}},Zl=class extends Ci{constructor(e,t,i,s){super(e,t,i,s)}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=i[r+o];return t}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,h=s-t,u=(i-t)/h,f=u*u,d=f*u,g=e*l,x=g-l,m=-2*d+3*f,p=d-f,_=1-m,v=p-f+u;for(let y=0;y!==a;y++){let w=o[x+y+a],T=o[x+y+c]*h,E=o[g+y+a],R=o[g+y]*h;r[y]=_*w+v*T+m*E+p*R}return r}},bb=new Vt,Jf=class extends Zl{interpolate_(e,t,i,s){let r=super.interpolate_(e,t,i,s);return bb.fromArray(r).normalize().toArray(r),r}},Fn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},eo={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},o0={9728:Xt,9729:qt,9984:jc,9985:kr,9986:Vs,9987:Kn},a0={33071:ti,33648:Tr,10497:es},Tf={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},$f={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},os={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Sb={CUBICSPLINE:void 0,LINEAR:Ls,STEP:Ps},Af={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function wb(n){return n.DefaultMaterial===void 0&&(n.DefaultMaterial=new cn({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Yn})),n.DefaultMaterial}function $s(n,e,t){for(let i in t.extensions)n[i]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[i]=t.extensions[i])}function di(n,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(n.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Tb(n,e,t){let i=!1,s=!1,r=!1;for(let l=0,h=e.length;l<h;l++){let u=e[l];if(u.POSITION!==void 0&&(i=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),i&&s&&r)break}if(!i&&!s&&!r)return Promise.resolve(n);let o=[],a=[],c=[];for(let l=0,h=e.length;l<h;l++){let u=e[l];if(i){let f=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):n.attributes.position;o.push(f)}if(s){let f=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):n.attributes.normal;a.push(f)}if(r){let f=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):n.attributes.color;c.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){let h=l[0],u=l[1],f=l[2];return i&&(n.morphAttributes.position=h),s&&(n.morphAttributes.normal=u),r&&(n.morphAttributes.color=f),n.morphTargetsRelative=!0,n})}function Ab(n,e){if(n.updateMorphTargets(),e.weights!==void 0)for(let t=0,i=e.weights.length;t<i;t++)n.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(n.morphTargetInfluences.length===t.length){n.morphTargetDictionary={};for(let i=0,s=t.length;i<s;i++)n.morphTargetDictionary[t[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Eb(n){let e,t=n.extensions&&n.extensions[je.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Ef(t.attributes):e=n.indices+":"+Ef(n.attributes)+":"+n.mode,n.targets!==void 0)for(let i=0,s=n.targets.length;i<s;i++)e+=":"+Ef(n.targets[i]);return e}function Ef(n){let e="",t=Object.keys(n).sort();for(let i=0,s=t.length;i<s;i++)e+=t[i]+":"+n[t[i]]+";";return e}function jf(n){switch(n){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Rb(n){return n.search(/\.jpe?g($|\?)/i)>0||n.search(/^data\:image\/jpeg/)===0?"image/jpeg":n.search(/\.webp($|\?)/i)>0||n.search(/^data\:image\/webp/)===0?"image/webp":n.search(/\.ktx2($|\?)/i)>0||n.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var Cb=new Ke,Qf=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Mb,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let i=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;i=/^((?!chrome|android).)*safari/i.test(a)===!0;let c=a.match(/Version\/(\d+)/);s=i&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||i&&s<17||r&&o<98?this.textureLoader=new Jo(this.options.manager):this.textureLoader=new ea(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Br(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let i=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:i,userData:{}};return $s(r,a,s),di(a,s),Promise.all(i._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(let c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],i=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(i[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,i){if(e.refs[t]<=1)return i;let s=i.clone(),r=(o,a)=>{let c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(let[l,h]of o.children.entries())r(h,a.children[l])};return r(i,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let i=0;i<t.length;i++){let s=e(t[i]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let i=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&i.push(r)}return i}getDependency(e,t){let i=e+":"+t,s=this.cache.get(i);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(i,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let i=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return i.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],i=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[je.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){i.load(Di.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(i){let s=t.byteLength||0,r=t.byteOffset||0;return i.slice(r,r+s)})}loadAccessor(e){let t=this,i=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=Tf[s.type],a=eo[s.componentType],c=s.normalized===!0,l=new a(s.count*o);return Promise.resolve(new Rt(l,o,c))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],c=Tf[s.type],l=eo[s.componentType],h=l.BYTES_PER_ELEMENT,u=h*c,f=s.byteOffset||0,d=s.bufferView!==void 0?i.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0,x,m;if(d&&d!==u){let p=Math.floor(f/d),_="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count,v=t.cache.get(_);v||(x=new l(a,p*d,s.count*d/h),v=new Pr(x,d/h),t.cache.add(_,v)),m=new Lr(v,c,f%d/h,g)}else a===null?x=new l(s.count*c):x=new l(a,f,s.count*c),m=new Rt(x,c,g);if(s.sparse!==void 0){let p=Tf.SCALAR,_=eo[s.sparse.indices.componentType],v=s.sparse.indices.byteOffset||0,y=s.sparse.values.byteOffset||0,w=new _(o[1],v,s.sparse.count*p),T=new l(o[2],y,s.sparse.count*c);a!==null&&(m=new Rt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let E=0,R=w.length;E<R;E++){let M=w[E];if(m.setX(M,T[E*c]),c>=2&&m.setY(M,T[E*c+1]),c>=3&&m.setZ(M,T[E*c+2]),c>=4&&m.setW(M,T[E*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){let t=this.json,i=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let c=i.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,i){let s=this,r=this.json,o=r.textures[e],a=r.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,i).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let f=(r.samplers||{})[o.sampler]||{};return h.magFilter=o0[f.magFilter]||qt,h.minFilter=o0[f.minFilter]||Kn,h.wrapS=a0[f.wrapS]||es,h.wrapT=a0[f.wrapT]||es,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Xt&&h.minFilter!==qt,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let i=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let o=s.images[e],a=self.URL||self.webkitURL,c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=i.getDependency("bufferView",o.bufferView).then(function(u){l=!0;let f=new Blob([u],{type:o.mimeType});return c=a.createObjectURL(f),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(c).then(function(u){return new Promise(function(f,d){let g=f;t.isImageBitmapLoader===!0&&(g=function(x){let m=new Ot(x);m.needsUpdate=!0,f(m)}),t.load(Di.resolveURL(u,r.path),g,void 0,d)})}).then(function(u){return l===!0&&a.revokeObjectURL(c),di(u,o),u.userData.mimeType=o.mimeType||Rb(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),u});return this.sourceCache[e]=h,h}assignTexture(e,t,i,s){let r=this;return this.getDependency("texture",i.index).then(function(o){if(!o)return null;if(i.texCoord!==void 0&&i.texCoord>0&&(o=o.clone(),o.channel=i.texCoord),r.extensions[je.KHR_TEXTURE_TRANSFORM]){let a=i.extensions!==void 0?i.extensions[je.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let c=r.associations.get(o);o=r.extensions[je.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,i=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+i.uuid,c=this.cache.get(a);c||(c=new Fr,an.prototype.copy.call(c,i),c.color.copy(i.color),c.map=i.map,c.sizeAttenuation=!1,this.cache.add(a,c)),i=c}else if(e.isLine){let a="LineBasicMaterial:"+i.uuid,c=this.cache.get(a);c||(c=new Nr,an.prototype.copy.call(c,i),c.color.copy(i.color),c.map=i.map,this.cache.add(a,c)),i=c}if(s||r||o){let a="ClonedMaterial:"+i.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=i.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(i))),i=c}e.material=i}getMaterialType(){return cn}loadMaterial(e){let t=this,i=this.json,s=this.extensions,r=i.materials[e],o,a={},c=r.extensions||{},l=[];if(c[je.KHR_MATERIALS_UNLIT]){let u=s[je.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),l.push(u.extendParams(a,r,t))}else{let u=r.pbrMetallicRoughness||{};if(a.color=new Oe(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let f=u.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],Yt),a.opacity=f[3]}u.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",u.baseColorTexture,At)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=gn);let h=r.alphaMode||Af.OPAQUE;if(h===Af.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===Af.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Zt&&(l.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new qe(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==Zt&&(l.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Zt){let u=r.emissiveFactor;a.emissive=new Oe().setRGB(u[0],u[1],u[2],Yt)}return r.emissiveTexture!==void 0&&o!==Zt&&l.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,At)),Promise.all(l).then(function(){let u=new o(a);return r.name&&(u.name=r.name),di(u,r),t.associations.set(u,{materials:e}),r.extensions&&$s(s,u,r),u})}createUniqueName(e){let t=mt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,i=this.extensions,s=this.primitiveCache;function r(a){return i[je.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return c0(c,a,t)})}let o=[];for(let a=0,c=e.length;a<c;a++){let l=e[a],h=Eb(l),u=s[h];if(u)o.push(u.promise);else{let f;l.extensions&&l.extensions[je.KHR_DRACO_MESH_COMPRESSION]?f=r(l):f=c0(new Gt,l,t),s[h]={primitive:l,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){let t=this,i=this.json,s=this.extensions,r=i.meshes[e],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){let h=o[c].material===void 0?wb(this.cache):this.getDependency("material",o[c].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(c){let l=c.slice(0,c.length-1),h=c[c.length-1],u=[];for(let d=0,g=h.length;d<g;d++){let x=h[d],m=o[d],p,_=l[d];if(m.mode===Fn.TRIANGLES||m.mode===Fn.TRIANGLE_STRIP||m.mode===Fn.TRIANGLE_FAN||m.mode===void 0)p=r.isSkinnedMesh===!0?new Oo(x,_):new tt(x,_),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===Fn.TRIANGLE_STRIP?p.geometry=wf(p.geometry,aa):m.mode===Fn.TRIANGLE_FAN&&(p.geometry=wf(p.geometry,Wr));else if(m.mode===Fn.LINES)p=new ko(x,_);else if(m.mode===Fn.LINE_STRIP)p=new Os(x,_);else if(m.mode===Fn.LINE_LOOP)p=new zo(x,_);else if(m.mode===Fn.POINTS)p=new Ho(x,_);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&Ab(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),di(p,r),m.extensions&&$s(s,p,m),t.assignFinalMaterial(p),u.push(p)}for(let d=0,g=u.length;d<g;d++)t.associations.set(u[d],{meshes:e,primitives:d});if(u.length===1)return r.extensions&&$s(s,u[0],r),u[0];let f=new Pt;r.extensions&&$s(s,f,r),t.associations.set(f,{meshes:e});for(let d=0,g=u.length;d<g;d++)f.add(u[d]);return f})}loadCamera(e){let t,i=this.json.cameras[e],s=i[i.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return i.type==="perspective"?t=new Ht(Gu.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):i.type==="orthographic"&&(t=new Li(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),i.name&&(t.name=this.createUniqueName(i.name)),di(t,i),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],i=[];for(let s=0,r=t.joints.length;s<r;s++)i.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?i.push(this.getDependency("accessor",t.inverseBindMatrices)):i.push(null),Promise.all(i).then(function(s){let r=s.pop(),o=s,a=[],c=[];for(let l=0,h=o.length;l<h;l++){let u=o[l];if(u){a.push(u);let f=new Ke;r!==null&&f.fromArray(r.array,l*16),c.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Bo(a,c)})}loadAnimation(e){let t=this.json,i=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],c=[],l=[],h=[];for(let u=0,f=s.channels.length;u<f;u++){let d=s.channels[u],g=s.samplers[d.sampler],x=d.target,m=x.node,p=s.parameters!==void 0?s.parameters[g.input]:g.input,_=s.parameters!==void 0?s.parameters[g.output]:g.output;x.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",_)),l.push(g),h.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(u){let f=u[0],d=u[1],g=u[2],x=u[3],m=u[4],p=[];for(let v=0,y=f.length;v<y;v++){let w=f[v],T=d[v],E=g[v],R=x[v],M=m[v];if(w===void 0)continue;w.updateMatrix&&w.updateMatrix();let b=i._createAnimationTracks(w,T,E,R,M);if(b)for(let P=0;P<b.length;P++)p.push(b[P])}let _=new Bs(r,void 0,p);return di(_,s),_})}createNodeMesh(e){let t=this.json,i=this,s=t.nodes[e];return s.mesh===void 0?null:i.getDependency("mesh",s.mesh).then(function(r){let o=i._getNodeRef(i.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=s.weights.length;c<l;c++)a.morphTargetInfluences[c]=s.weights[c]}),o})}loadNode(e){let t=this.json,i=this,s=t.nodes[e],r=i._loadNodeShallow(e),o=[],a=s.children||[];for(let l=0,h=a.length;l<h;l++)o.push(i.getDependency("node",a[l]));let c=s.skin===void 0?Promise.resolve(null):i.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){let h=l[0],u=l[1],f=l[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,Cb)});for(let d=0,g=u.length;d<g;d++)h.add(u[d]);return h})}_loadNodeShallow(e){let t=this.json,i=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let h;if(r.isBone===!0?h=new Dr:l.length>1?h=new Pt:l.length===1?h=l[0]:h=new gt,h!==l[0])for(let u=0,f=l.length;u<f;u++)h.add(l[u]);if(r.name&&(h.userData.name=r.name,h.name=o),di(h,r),r.extensions&&$s(i,h,r),r.matrix!==void 0){let u=new Ke;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!s.associations.has(h))s.associations.set(h,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let u=s.associations.get(h);s.associations.set(h,{...u})}return s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,i=this.json.scenes[e],s=this,r=new Pt;i.name&&(r.name=s.createUniqueName(i.name)),di(r,i),i.extensions&&$s(t,r,i);let o=i.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(s.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let h=0,u=c.length;h<u;h++)r.add(c[h]);let l=h=>{let u=new Map;for(let[f,d]of s.associations)(f instanceof an||f instanceof Ot)&&u.set(f,d);return h.traverse(f=>{let d=s.associations.get(f);d!=null&&u.set(f,d)}),u};return s.associations=l(r),r})}_createAnimationTracks(e,t,i,s,r){let o=[],a=e.name?e.name:e.uuid,c=[];os[r.path]===os.weights?e.traverse(function(f){f.morphTargetInfluences&&c.push(f.name?f.name:f.uuid)}):c.push(a);let l;switch(os[r.path]){case os.weights:l=ri;break;case os.rotation:l=oi;break;case os.translation:case os.scale:l=ai;break;default:switch(i.itemSize){case 1:l=ri;break;case 2:case 3:default:l=ai;break}break}let h=s.interpolation!==void 0?Sb[s.interpolation]:Ls,u=this._getArrayFromAccessor(i);for(let f=0,d=c.length;f<d;f++){let g=new l(c[f]+"."+os[r.path],t.array,u,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let i=jf(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*i;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(i){let s=this instanceof oi?Jf:Zl;return new s(this.times,this.values,this.getValueSize()/3,i)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function Ib(n,e,t){let i=e.attributes,s=new An;if(i.POSITION!==void 0){let a=t.json.accessors[i.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(s.set(new k(c[0],c[1],c[2]),new k(l[0],l[1],l[2])),a.normalized){let h=jf(eo[a.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new k,c=new k;for(let l=0,h=r.length;l<h;l++){let u=r[l];if(u.POSITION!==void 0){let f=t.json.accessors[u.POSITION],d=f.min,g=f.max;if(d!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(d[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(d[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(d[2]),Math.abs(g[2]))),f.normalized){let x=jf(eo[f.componentType]);c.multiplyScalar(x)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}n.boundingBox=s;let o=new pn;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,n.boundingSphere=o}function c0(n,e,t){let i=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(c){n.setAttribute(a,c)})}for(let o in i){let a=$f[o]||o.toLowerCase();a in n.attributes||s.push(r(i[o],a))}if(e.indices!==void 0&&!n.index){let o=t.getDependency("accessor",e.indices).then(function(a){n.setIndex(a)});s.push(o)}return et.workingColorSpace!==Yt&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${et.workingColorSpace}" not supported.`),di(n,e),Ib(n,e,t),Promise.all(s).then(function(){return e.targets!==void 0?Tb(n,e.targets,t):n})}var Kl=class extends Ns{constructor(){super();let e=new ts;e.deleteAttribute("uv");let t=new cn({side:Kt}),i=new cn,s=new Un(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new tt(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new Ei(e,i,6),a=new gt;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let c=new tt(e,to(50));c.position.set(-16.116,14.37,8.208),c.scale.set(.1,2.428,2.739),this.add(c);let l=new tt(e,to(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(.1,2.425,2.751),this.add(l);let h=new tt(e,to(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let u=new tt(e,to(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let f=new tt(e,to(20));f.position.set(3.235,11.486,-12.541),f.scale.set(2.5,2,.1),this.add(f);let d=new tt(e,to(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function to(n){return new Yo({color:0,emissive:16777215,emissiveIntensity:n})}var{PI:$l,sin:fn,cos:Jl,max:ed,min:h0}=Math,jl=n=>ed(0,h0(1,n)),Pb={flower:[2,0],camera:[3.8,0],butterfly:[2.42,0],posy:[2.42,0],cake:[4.1,1.19],lock:[3.22,.41],heart:[2.4,-.046],star:[2.1,0],balloon:[4.2,-.758],mochi:[2.42,1],cocoa:[2.42,1],envelope:[2.42,0]};function Lb(n){let e=new cn({color:16775399,roughness:.73}),t=new cn({color:n.name==="mochi"?16471936:15968813,roughness:.38}),i=new Pt,s=n.name==="mochi"?1:-1,r=new tt(new Or(.34,.31,.245,28),e);i.add(r);let o=new tt(new Or(.329,.324,.057,28),t);o.position.y=-.04,i.add(o);let a=new qo(1,13,9);function c(l,h,u,f,d,g,x){let m=new tt(a,e);m.scale.set(d,g,x),m.position.set(h,u,f),l.add(m)}for(let l=-1;l<=1;l++)c(i,l*.235,.194+.078*(1-Math.abs(l)),0,.229,.2,.315);i.position.set(-s*.065,.932,.044),i.rotation.z=s*.105,n.node.Head.add(i),n.hat=i,s<0&&(n.icing=new Pt,c(n.icing,-.037,.407,.6,.068,.053,.048),c(n.icing,-.071,.373,.585,.032,.053,.043),c(n.icing,-.11,.319,.577,.022,.02,.016),n.node.Head.add(n.icing))}function Db(n,e,t){let{name:i,root:s,node:r}=n;if(i==="lock"){let o=e.lockCue||Uh(5,e.opening),a=1-o.reach,c=.115*fn(t*2.8)+.062*Jl(t*1.4)+.19*o.lift*fn(t*15);r.WingL.rotation.z=-c,r.WingR.rotation.z=c,r.WingL.rotation.y=.12+.08*fn(t*3),r.WingR.rotation.y=-r.WingL.rotation.y,r.Shackle.position.y=.55+.39*o.lift,r.Shackle.rotation.y=o.hinge*1.52;for(let l of[-1,1]){let h=l>0?r.East:r.West;h.position.set(l*2.03*o.split,.119*fn(o.split*$l),0),h.rotation.set(0,-l*o.split*.94,l*o.split*.172)}if(s.rotation.set((.044+.115*e.py)*a,(-.092+.092*fn(t*.8)+e.px*.255)*a,(-.04+.026*fn(t))*a),s.scale.multiplyScalar(ed(1e-4,o.arrive)*(1+.087*fn(o.lift*$l)+1.4*o.split)),r.Locket.visible=e.opening<3.18,n.gloss){n.gloss.position.set(e.px*1.16,e.py*-1.12+.34,1.3);let l=s.scale.x;n.gloss.distance=3*l,n.gloss.intensity=(.44+o.lift*1.25)*l**1.55}if(e.key&&n.goldKey){let l=e.key;n.goldKey.visible=l.opacity>.005&&o.walk>0,n.goldKey.position.set(l.x-innerWidth/2,innerHeight/2-l.y,l.depth),n.goldKey.rotation.set(l.twist,l.pitch,-l.angle,"ZYX"),n.goldKey.scale.setScalar(l.length*l.opacity)}else r.Key.visible=!1}else if(i==="flower")n.model.grow(e.blooms?.[n.el.dataset.flower]);else if(i==="butterfly"){let{bank:o=-.47,flap:a=.46,lag:c=.04,lift:l=0}=e.wings?.[n.el.dataset.fly]||{};s.rotation.set(-.16-l*.39,.15*Jl(o*3),-o),s.position.z=120+l*48,s.scale.multiplyScalar(1+.19*l),r.Left.rotation.y=a,r.Right.rotation.y=-a,r.LowerLeft.rotation.y=r.LowerRight.rotation.y=-c}else if(i==="posy")s.rotation.set(.04,.1*Jl(t),.35*fn(t*.65+n.index));else if(i==="camera"){let{rest:o=1,press:a=0,move:c=0,wheel:l=0,focus:h=0,aperture:u=.59,flash:f=0}=e.camera||{};s.rotation.set(.015+.08*o,.18*fn(t*.79)*o,-.03*o),r.Release.position.z=.746-.055*a,r.Bellows.position.z=.315*c,r.Bellows.scale.set(1+.087*c,1+.087*c,1),r.FocusWheel.rotation.z=.13*fn(t*.81)*o+l;for(let d=0;d<8;d++)r["Leaf"+d].rotation.z=d*$l/4-u;n.meter||(n.meter=r.LED.material=r.LED.material.clone(),n.bulb=r.Strobe.material=r.Strobe.material.clone(),n.meter.emissive.set(1572820),n.bulb.emissive.set(16771780)),n.meter.emissiveIntensity=h*2,n.bulb.emissiveIntensity=f*3}else if(i==="mochi"||i==="cocoa")Ag(n,e,t);else if(i==="cake")jg(n,e,t);else if(i==="heart"&&n.el.classList.contains("crystal"))s.rotation.set(.08,.65*fn(t*.69),.05*fn(t)),s.scale.multiplyScalar(1+.072*ed(0,fn(4*t))**4);else if(i==="balloon")s0(n,e);else if(i==="envelope"){let o=e.letterPose;r.Flap.rotation.x=0,o?(s.position.set(o.x-window.innerWidth*.5,window.innerHeight*.5-o.y,0),s.scale.setScalar(o.size/n.size),s.rotation.set(o.xAngle,o.yAngle,-o.zAngle)):s.rotation.set(.12,-.15*fn(t*1.8),-.09)}else s.rotation.set(.12,.4*fn(t*.87+n.index),n.tilt+.046*Jl(t+n.index))}function u0(n){let e=document.querySelector("#scene"),t,i=new Ns,s=new Li(-1,1,1,-1,1,6500);s.position.z=3050;try{t=new kl({canvas:e,antialias:!n.limited,alpha:!0,powerPreference:"low-power"})}catch{return e.hidden=!0,null}let r=new Zr(t),o=new Kl;i.environment=r.fromScene(o,.015).texture,r.dispose(),o.dispose(),i.environmentIntensity=.58;let a=new is(16773608,1.55),c=new is(16770508,1.54);a.position.set(-4,6,5),c.position.set(4,2,-4);let l=new $o(16775927,16767963,1.27);i.add(a,c,l);let h,u,f,d;function g(){h=innerWidth,u=innerHeight,f=sp(h,u,devicePixelRatio,n.limited),d=rp(f),Object.assign(s,{left:-h/2,right:h/2,top:u/2,bottom:-u/2}),s.updateProjectionMatrix(),t.setPixelRatio(f),t.setSize(h,u,!1)}g();let x=new Yl,m=new Map,p=[],_=I=>(m.has(I)||m.set(I,x.loadAsync(un("models/"+I+".glb")).then(z=>(z.scene.animations=z.animations,z.scene))),m.get(I)),v=Dg(i,n),y=new k,w,T,E,R=[];function M(){if(!T||!E||T.mini)return;let I=T.mini=E.clone();I.visible=!1,T.node.Bear.add(I)}let b=!0;e.addEventListener("webglcontextlost",I=>{I.preventDefault(),b=!1,document.querySelectorAll(".printed").forEach(z=>z.classList.remove("printed")),p.forEach(z=>z.el.classList.remove("live")),e.hidden=!0}),e.addEventListener("webglcontextrestored",()=>{b=!0,e.hidden=!1,p.forEach(I=>I.el.classList.add("live"))});async function P(I,z){let O=I.dataset.art;O==="balloon"&&(z=[...document.querySelectorAll(".ball span")].indexOf(I));let q=O==="flower"?null:await _(O==="balloon"?n0[z]:O),re=O==="flower"?e0(+I.dataset.flower,n.limited):q.clone(),ye=new Pt,be={},[Fe,Ze]=Pb[O],Ge=parseFloat(getComputedStyle(I).getPropertyValue("--tilt")||0)*$l/180;re.position.y=-Ze,ye.add(re),ye.visible=!1;let Q={name:O,el:I,model:re,root:ye,node:be,size:Fe,index:z,tilt:Ge,slices:[]};re.traverse(j=>{if(j.name&&(be[j.name]=j),j.name.startsWith("Slice")&&j.parent===re&&(j.userData.baseY=j.position.y,Q.slices.push(j)),j.isMesh){if(O==="heart"&&I.classList.contains("crystal")&&(j.material=new tn({color:16726901,metalness:.48,roughness:.14,emissive:10159406,emissiveIntensity:.52,clearcoat:1,clearcoatRoughness:.07,iridescence:.32,iridescenceThicknessRange:[200,480]})),O==="butterfly"&&I.dataset.fly==="1"&&j.geometry.attributes.color){let le=j.geometry=j.geometry.clone(),Ce=le.attributes.color;for(let ue=0;ue<Ce.count;ue++){let Le=Ce.getX(ue),it=Ce.getZ(ue);it>Le*1.6&&Ce.setXYZ(ue,h0(1,it*1.32),Ce.getY(ue)*.87,Le+.018)}}j.material?.metalness>.6&&(j.material.envMapIntensity=1.86),O==="lock"&&["Enamel","Lacquer"].includes(j.material.name)&&(j.material.envMapIntensity=.94)}}),O==="lock"&&(Q.goldKey=be.Key,Q.goldKey.visible=!1,i.add(Q.goldKey),Q.gloss=new Un(16772297,.52,3,1.55),re.add(Q.gloss)),O==="balloon"&&i0(Q),(O==="mochi"||O==="cocoa")&&Lb(Q),i.add(ye),p.push(Q),Q.activate=!0,O==="cocoa"&&(T=Q),O==="camera"&&(E=q),M(),O==="cake"&&(w=Q),(O==="cocoa"||O==="mochi")&&R.push(Q),w&&Yg(w,R)}let U=new WeakSet,L=new WeakSet,B=new IntersectionObserver(I=>{for(let{target:z,isIntersecting:O}of I){if(!O){U.delete(z);continue}U.add(z),!L.has(z)&&(L.add(z),P(z,p.length).catch(q=>console.warn("Using rendered artwork",z.dataset.art,q)))}},{rootMargin:n.limited?"15% 0px":"38% 0px"});document.querySelectorAll("[data-art]").forEach(I=>B.observe(I));let F=0;return(I,z)=>{if(!b)return;(h!==innerWidth||u!==innerHeight)&&g();let O=F&&!n.reduced?d(z-F,n.frameInterval||16):f;O!==f&&(f=O,t.setPixelRatio(f),document.body.classList.toggle("economy",n.limited||f<=1)),F=z;for(let q of p){let{el:re,root:ye}=q;if(q.goldKey&&(q.goldKey.visible=!1),!U.has(re)&&!(q.name==="envelope"&&n.letterPose)||n.charmScale<.012&&re.classList.contains("trinket")||q.name==="heart"&&re.classList.contains("crystal")&&!n.albumUnlocked){ye.visible=!1;continue}let be=re.getBoundingClientRect();if(ye.visible=be.width>0&&be.top<u+45&&be.bottom>-45&&!re.parentElement.classList.contains("burst"),n.overPool&&(ye.visible=q.name==="envelope"&&!!n.letterPose),!!ye.visible){if(q.activate&&(re.classList.add("live"),q.activate=!1),q.width=be.width,ye.position.set(be.left+be.width/2-h/2,u/2-be.top-be.height/2,0),ye.scale.setScalar(be.width/q.size),Db(q,n,I),n.chapter==="balloons"&&n.cast?.[q.name]?.action==="catch"){let Fe=q.name==="mochi"?1:-1;(Fe===1?q.node.ArmR:q.node.ArmL).localToWorld(y.set(Fe*.147,-.274,.168)),n.cast[q.name].paw={x:y.x+h/2,y:u/2-y.y}}re.classList.contains("trinket")&&ye.scale.multiplyScalar(n.charmScale??1)}}Qg(i,a,c,l,R,n),w?.focus&&n.chapter==="cake"&&Zg(w,R,n),v(h,u,p.some(q=>q.name==="heart"&&q.el.classList.contains("crystal")&&q.root.visible)),t.render(i,s)}}function ga(n){return new Promise((e,t)=>{let i=new Image;i.onload=()=>e(i),i.onerror=t,i.src=un(n)})}async function td(n,e,t,i){if(!i.dataset.working){i.dataset.working="true",i.textContent="Making your card\u2026";try{let[s,r,o,a,c]=await Promise.all([ga("mobile.webp"),ga(n),ga("stills/mochi.webp"),ga("stills/cocoa.webp"),ga("stills/heart.webp"),document.fonts.load("700 178px Corinthia"),document.fonts.load("44px Delius")]),l=document.createElement("canvas");l.width=1200,l.height=1660;let h=l.getContext("2d");h.drawImage(s,0,0,1200,1660),h.fillStyle="#fff8ed30",h.fillRect(0,0,1200,1660),h.strokeStyle="#fff6d8",h.lineWidth=4,h.beginPath(),h.roundRect(35,35,1130,1590,55),h.stroke(),h.fillStyle="#9b2654",h.textAlign="center",h.font="44px Delius",h.fillText("Happy Birthday",600,135),h.font="700 182px Corinthia",h.fillText("Bhargavi",600,273,975);for(let w of[337,863])h.drawImage(c,w-24,91,48,48);let u=724,f=785,d=(1200-u)/2,g=365;h.save(),h.translate(600,g+f/2),h.rotate(-.04),h.translate(-600,-g-f/2),h.shadowColor="#951c4b55",h.shadowBlur=46,h.shadowOffsetY=21,h.fillStyle="#fff9ef",h.fillRect(d-26,g-26,u+52,f+68),h.shadowColor="transparent",h.strokeStyle="#f4c282",h.lineWidth=3,h.strokeRect(d-15,g-15,u+30,f+30);let x=Math.max(u/r.naturalWidth,f/r.naturalHeight),m=u/x,p=f/x;h.drawImage(r,(r.naturalWidth-m)*.5,(r.naturalHeight-p)*.3,m,p,d,g,u,f),h.restore(),h.drawImage(o,45,960,310,310),h.drawImage(a,846,960,310,310),h.fillStyle="#682139",h.font="43px Delius";let _=[""];for(let w of e.trim().split(/\s+/)){let T=(_.at(-1)+" "+w).trim();h.measureText(T).width>930&&_.at(-1)?_.push(w):_[_.length-1]=T}_.forEach((w,T)=>h.fillText(w,600,1354+(T-(_.length-1)/2)*53,960)),h.font="700 89px Corinthia",h.fillStyle="#9b2254",h.fillText(t,600,1537,902);let v=await new Promise(w=>l.toBlob(w,"image/jpeg",.95));if(!v)throw Error();let y=document.createElement("a");y.download="Bhargavi-birthday-card.jpg",y.href=URL.createObjectURL(v),y.textContent="Download your card",i.replaceChildren(y),y.click(),setTimeout(()=>URL.revokeObjectURL(y.href),12e4)}catch{i.textContent="Couldn\u2019t make the card. Try again once your photo loads."}finally{delete i.dataset.working}}}var ih={};G0(ih,{chapter:()=>nh,context:()=>no,detector:()=>f0,dive:()=>od,duck:()=>js,fx:()=>$t,kindle:()=>ya,listen:()=>ad,quietCake:()=>xa,setSound:()=>_a,wickTone:()=>rd,yearNotes:()=>cd,yearPitch:()=>d0});var nt,cs,xn,nd,id=0,sn=!1,ls=!1,sd=!1,as,Ql=new Map;function no(){return nt||(nt=new(window.AudioContext||window.webkitAudioContext),cs=nt.createGain(),cs.gain.value=0,cs.connect(nt.destination)),nt.state!=="running"&&nt.resume().catch(()=>{}),nt}function jn(n){return Ql.has(n)||Ql.set(n,fetch(un("audio/"+n+".mp3")).then(e=>e.arrayBuffer()).then(e=>nt.decodeAudioData(e)).catch(()=>(Ql.delete(n),null))),Ql.get(n)}function th(n,e,t=!1,i=0){let s=nt.createBufferSource(),r=nt.createGain();return s.buffer=n,s.loop=t,r.gain.value=e,s.connect(r),r.connect(cs),s.start(0,i),{node:s,level:r.gain}}async function $t(n,e=1){if(!sn||ls)return;let t=await jn(n);sn&&t&&!ls&&(th(t,["pop","puff"].includes(n)?.4:.55).node.playbackRate.value=e)}async function nh(n){if(n==="snapshot"&&(sn&&jn("shutter"),n="portrait"),n!=="cake"&&xa(!1),nd===n&&xn)return;nd=n;let e=++id;if(!sn)return;n==="balloons"&&jn("pop"),n==="cake"&&(jn("fire"),jn("thump")),n==="wish"&&(jn("dive"),jn("finale"));let t=await jn(n);!t||e!==id||!sn||(xn&&(xn.level.setTargetAtTime(0,nt.currentTime,.19),xn.node.stop(nt.currentTime+1)),xn=th(t,0,!0),xn.theme=n,xn.level.setTargetAtTime(sd&&n==="cake"?.087:.31,nt.currentTime,.31))}function xa(n){sd!==n&&(sd=n,xn?.theme==="cake"&&xn.level.setTargetAtTime(n?.087:.31,nt.currentTime,n?.35:.57))}function ya(n){if(!sn||ls||n<0||n>=1.69){as?.track&&(as.track.level.setTargetAtTime(0,nt.currentTime,.025),as.track.node.stop(nt.currentTime+.13)),as=null;return}if(as)as.offset=n;else{let e=as={offset:n};jn("fire").then(t=>{as===e&&sn&&t&&e.offset<t.duration&&(e.track=th(t,.47,!1,e.offset))})}}function rd(n){if(!sn||ls||!nt?.createOscillator)return;let e=nt.currentTime,t=nt.createOscillator(),i=nt.createGain();t.frequency.value=[587.33,659.25,880,1046.5][n],i.gain.setValueAtTime(0,e),i.gain.linearRampToValueAtTime(.042,e+.009),i.gain.exponentialRampToValueAtTime(1e-4,e+.62),t.connect(i),i.connect(cs),t.onended=()=>{t.disconnect(),i.disconnect()},t.start(e),t.stop(e+.65)}function od(){if(!sn||ls)return;let n,e=!1,t=xn,i=nt.currentTime;return t?.level.setTargetAtTime(.052,i,.31),jn("dive").then(s=>{if(e||!s||!sn)return;let r=nt.currentTime-i;r>=s.duration||(n=th(s,.49,!1,r))}),()=>{e=!0,n&&(n.level.setTargetAtTime(0,nt.currentTime,.045),n.node.stop(nt.currentTime+.21)),xn===t&&t?.level.setTargetAtTime(.31,nt.currentTime,.18)}}function _a(n){if(sn=n,sn)try{no(),nh(nd||"lock"),jn("unlock")}catch{sn=!1,n=!1}else id++,ya(-1),xn&&(xn.node.stop(nt.currentTime+.18),xn=null);js(ls);let e=document.querySelector(".audio");e.setAttribute("aria-pressed",n),e.setAttribute("aria-label",n?"Turn sound off":"Turn sound on"),e.querySelector("span").textContent=n?"Sound on":"Sound off"}function js(n){ls=n,cs&&cs.gain.setTargetAtTime(sn&&!n?1:0,nt.currentTime,.045)}document.addEventListener("visibilitychange",()=>{nt&&(document.hidden?nt.suspend().catch(()=>{}):sn&&nt.resume().catch(()=>{}))});function f0(){let n,e=0,t=0,i;return(s,r)=>{n??=r;let o=Math.min(r-(i??r),60);i=r;let a=0;for(let h of s)a+=h*h;let c=Math.sqrt(a/s.length);return r-n<410?(e=e*.86+c*.14,!1):(t=c>Math.max(.032,Math.min(e*2.5,.14))?t+o:Math.max(0,t-o*1.5),t>185)}}function ad({ready:n,blown:e,failed:t}){let i=!0,s,r,o,a;function c(){i&&(i=!1,clearTimeout(a),cancelAnimationFrame(o),r?.disconnect(),s?.getTracks().forEach(u=>u.stop()),js(!1))}function l(){i&&(c(),t())}async function h(){js(!0),a=setTimeout(l,18e3);let u=no(),f=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:!1,noiseSuppression:!1,autoGainControl:!1}});if(!i){f.getTracks().forEach(p=>p.stop());return}s=f;let d=u.createAnalyser();d.fftSize=1024;let g=new Float32Array(d.fftSize),x=f0();r=u.createMediaStreamSource(f),r.connect(d),f.getTracks().forEach(p=>p.addEventListener("ended",l)),n();function m(p){if(i){if(d.getFloatTimeDomainData(g),x(g,p)){c(),e();return}o=requestAnimationFrame(m)}}o=requestAnimationFrame(m)}return h().catch(l),c}var Ub=[0,2,4,7,9,12,14,16,19,21];function d0(n){return 261.6256*2**((n.erase?[-7,-3,0,4][n.index]:Ub[n.tone])/12)}var eh=new Set;function cd(n){if(!sn||ls||!nt?.createOscillator)return;no();let e=nt.currentTime;for(let t of eh)t.at>e&&(t.osc.stop(e),eh.delete(t));n.forEach((t,i)=>{let s=e+i*.094,r=t.erase?.037:.076,o=t.erase?.29:.79;for(let a of[1,2.009]){let c=nt.createOscillator(),l=nt.createGain(),h={osc:c,at:s};c.type="sine",c.frequency.setValueAtTime(d0(t)*a,s),l.gain.setValueAtTime(0,s),l.gain.linearRampToValueAtTime(r*(a===1?1:.214),s+.012),l.gain.exponentialRampToValueAtTime(1e-4,s+o/a),c.connect(l),l.connect(cs),c.onended=()=>{eh.delete(h),c.disconnect(),l.disconnect()},eh.add(h),c.start(s),c.stop(s+o+.02)}})}var te=n=>document.querySelector(n),zi=n=>[...document.querySelectorAll(n)],ot=matchMedia("(prefers-reduced-motion: reduce)").matches,jt=(n,e,t)=>{let i=document.createElement(n);return e&&(i.className=e),t&&(i.textContent=t),i},ps=(n,e,t,i="ease-out")=>n.animate(e,{duration:ot?1:t,easing:i}),Nb=(n,e)=>setTimeout(n,ot?1:e),_0=n=>{let e=te("#"+n),t=e.querySelector("h2");t&&!e.inert&&(t.tabIndex=-1,t.focus({preventScroll:!0})),e.scrollIntoView({behavior:ot?"instant":"smooth",block:"center"})},V={friends:qa(),reduced:ot,flightStart:null,popAt:[],chapter:"lock",elapsed:0,opening:0,px:0,py:0,cheer:0,walk:0,steps:0,age:0,phase:"idle",cutTime:0,blowTime:0,wishTime:0,charmScale:ot?1:0},_n=document.body,ld=te(".haptics"),rh=!1;!ot&&typeof navigator.vibrate=="function"&&(ld.hidden=!1,ld.onclick=()=>{rh=!rh,ld.setAttribute("aria-pressed",String(rh)),V.pulse(10)});V.pulse=n=>{if(rh&&!document.hidden)try{navigator.vibrate(n)}catch{}};V.limited=!!navigator.connection?.saveData||navigator.deviceMemory<=4||navigator.hardwareConcurrency<=4;V.limited&&_n.classList.add("economy");if(new URLSearchParams(window.location.search).has("draft")){let n=jt("a","draft","Edit draft");n.href="personalise.html",te("header").append(n)}var Qs=["portrait","snapshot","balloons","cake","wish","finale"],hs=!1,gi=!1,vn=!1,ph=!1,Ma=!0,Ca=!1,Mt=te("#year"),v0=te("nav"),oo=()=>{Ma=!0};history.scrollRestoration="manual";window.scrollTo({top:0,behavior:"instant"});te(".audio").onclick=()=>{let n=te(".audio").getAttribute("aria-pressed")!=="true";ph=!n,_a(n)};function fd(n){let e=n.getBoundingClientRect();return{x:e.left+e.width*.5+(n.bubble?.dx||0),y:e.top+e.height*.5+(n.bubble?.dy||0)}}function Fb(){let n=17,e=()=>(n=n*16807%2147483647)/2147483647;for(let t=0;t<(ot?20:V.limited?46:98);t++){let i=t>27,s=jt("i",i?"dust":""),r=e();Object.assign(s.style,{width:(i?e()*4+1:e()*15+6)+"px",left:r*100+"%",top:e()*98+"%",animationDelay:-e()*5+"s",animationDuration:e()*3+1.6+"s"}),te(".glints").append(s)}}Fb();function Hi(n,e=28,t="burst",i){if(ot)return;let{x:s,y:r}=fd(n),o=[i||"#ff638f","#ffe697","#ffeeec","#ffaa97","#ffefff"];for(let a=0;a<e;a++){let c=a%3!==0,l=t==="petal",h=t==="smoke",u=jt("i","particle"),f=a*6.283/e,d=55+Math.random()*Math.min(innerWidth*.43,245),g=Math.cos(f)*d,x=Math.sin(f)*d,m=h?12:c?6+Math.random()*7:13;Object.assign(u.style,{left:s+"px",top:r+"px",width:m+"px",height:(c?m*.65:m)+"px",background:h?"#fffbf0b0":o[a%5],borderRadius:l?"90% 0 90% 0":c&&!h?"2px":"50%",boxShadow:c?"none":"0 0 8px #fffcce",filter:h?"blur(4px)":""}),_n.append(u);let p=h?[{transform:"scale(.5)"},{transform:"translate("+g*.08+"px,-78px) scale(2.7)",opacity:0}]:[{transform:"scale(.25)"},{transform:"translate("+g*.68+"px,"+(x*.68-45)+"px) rotate(140deg)",opacity:1,offset:.42},{transform:"translate("+g+"px,"+(x+105)+"px) rotate(410deg) scale(.62)",opacity:0}];ps(u,p,(l?1480:800)+Math.random()*650).onfinish=()=>u.remove()}}function Ob(n,e,t=1080,i=0){if(ot)return;let s=fd(n),r=fd(e),o=jt("i","particle");Object.assign(o.style,{width:"26px",height:"26px",borderRadius:"100%",background:"radial-gradient(white,#fff59c 20%,#ffae36 48%,transparent 70%)",boxShadow:"0 0 22px #ffee7d",left:s.x-13+"px",top:s.y-13+"px"}),_n.append(o);let a=r.x-s.x,c=r.y-s.y,l=(h,u)=>"translate("+h+"px,"+u+"px)";o.animate([{transform:"scale(.2)"},{transform:l(a*.42+68,c*.5-98)+" scale(1.25)",offset:.48},{transform:l(a,c)+" scale(.47)"}],{duration:t,delay:i,easing:"ease-in-out",fill:"both"}).onfinish=()=>o.remove()}var mh=zi(".bear"),ch=te("#pocketNote");te("#pocketWords").textContent=Nt.bearNote;te("#pocketSign").textContent=Nt.signature;var fs=up(V,te(".speech"),mh),gh=Ig(V,te("#portrait"),zi(".bouquet"));for(let n of zi(".bouquet"))n.onclick=()=>{Ya(V,"flower"),gh.open(+n.dataset.flower),Hi(n,12,"petal"),$t("sparkle")};for(let n of zi(".visitor"))n.onclick=()=>{Ya(V,"butterfly"),gh.fly(+n.dataset.fly),Hi(n,10,"petal"),$t("sparkle"),fs.say(0,"Look who came to wish you!")};var lh=te("#constellation"),sh=new Set;function M0(n,e,t){sh.add(e),n.dataset.found="yes",n.setAttribute("aria-label","Read your golden star again"),te("#reason").textContent=t,te("#starTrail").textContent="\u2605".repeat(sh.size)+"\u2606".repeat(5-sh.size),te("#starCount").textContent=sh.size+" of 5 stars found",fs.close(),lh.showModal(),lh.scrollTop=0,$t("sparkle"),V.pulse(12)}te("#balloonStar").onclick=n=>M0(n.currentTarget,"balloons",Nt.balloonReason);te("#gardenStar").onclick=n=>M0(n.currentTarget,"garden",Nt.gardenReason);mh.forEach((n,e)=>{n.onclick=()=>{if(!(gi||vn)){if(Jd(V,e)){fs.close(),ch.showModal(),ch.scrollTop=0,$t("sparkle"),V.pulse?.(16);return}!V.crossing&&V.chapter!=="wish"&&V.chapter!=="finale"&&Hi(n,5),$t("chime",e?.92:1.1),fs.say(e)}}});var p0="",mi=ot?yi:0;V.gardenURL=un("garden.webp");var xh=Xd(V);function vd(){mi=yi,xh.begin(mi,0,0),oo()}te("#skipIntro").onclick=()=>{if(gi){Md();return}vd(),Mt.focus({preventScroll:!0})};document.addEventListener("keydown",n=>{n.key==="Escape"&&!hs&&(gi||mi<yi)&&(n.preventDefault(),te("#skipIntro").click())});function b0(n){if(Mt.value=Mt.value.replace(/[^0-9]/g,"").slice(0,4),n&&!gi){mi<yi&&vd();let e=Wd(p0,Mt.value);e.length&&!ph&&(te(".audio").getAttribute("aria-pressed")!=="true"&&_a(!0),cd(e))}p0=Mt.value,zi(".boxes span").forEach((e,t)=>{let i=Mt.value[t]||"";i&&i!==e.textContent&&ps(e,[{transform:"perspective(200px) rotateX(-40deg) translateY(-5px)"},{transform:"perspective(200px) rotateX(6deg) translateY(1px)"},{transform:"none"}],275),e.textContent=i,e.classList.toggle("cursor",t===Math.min(Mt.value.length,3))}),te("#error").textContent="",Mt.removeAttribute("aria-invalid")}Mt.oninput=b0;b0();Mt.onclick=n=>{if(Mt.value.length<4){Mt.setSelectionRange(Mt.value.length,Mt.value.length);return}let e=Mt.getBoundingClientRect(),t=Math.floor(jl((n.clientX-e.left)/e.width)*3.99);Mt.setSelectionRange(t,t+1),zi(".boxes span").forEach((i,s)=>i.classList.toggle("cursor",s===t))};Mt.onpointerdown=()=>{if(!ph)try{no()}catch{}};Mt.onfocus=()=>{!ot&&window.visualViewport&&innerWidth<650&&setTimeout(()=>{document.activeElement===Mt&&visualViewport.height<innerHeight*.75&&Mt.scrollIntoView({block:"center",behavior:"smooth"})},340)};te("form").onsubmit=n=>{if(n.preventDefault(),gi||hs)return;mi<yi&&vd();let e=Mt.value;if(!/^\d{4}$/.test(e)||+e<1900||+e>new Date().getFullYear()||Nt.birthYear!=null&&String(Nt.birthYear)!==e){Mt.focus(),te("#error").textContent=e.length!==4?"Enter all four digits.":"That year didn\u2019t fit. Try again?",Mt.setAttribute("aria-invalid","true"),e.length===4&&Mt.select(),ps(te(".digits"),[0,-9,8,-6,4,0].map(t=>({transform:"translateX("+t+"px)"})),390),V.sadAt=V.elapsed;return}if(!ph&&te(".audio").getAttribute("aria-pressed")!=="true"&&_a(!0),fs.close(),V.sadAt=-100,V.unlockFlight=!0,Mt.blur(),gi=!0,te(".unlock").disabled=!0,V.cheer=V.elapsed+2.2,_n.classList.add("opening"),kb(),V.pulse(12),ot){Md();return}te("#skipIntro").hidden=!1,te("#skipIntro").textContent="Skip flight",te("#skipIntro").focus({preventScroll:!0}),te("form").inert=!0,window.scrollTo({top:0,behavior:"instant"})};function Bb(n){if(gi){let e=V.opening;if(V.opening+=n,e<1.19&&V.opening>=1.19&&($t("unlock"),V.pulse(15)),e<1.95&&V.opening>=1.95&&(Hi(te(".lock"),28,"petal"),$t("sparkle")),V.opening>=Vd){Md();return}}else mi=Math.min(yi,mi+n);xh.begin(mi,V.opening,n)}function Md(){gi&&(te("#flatKey").hidden=te("#threshold").hidden=te("#skipIntro").hidden=!0,V.key=null,xh.dispose(),ot&&(V.unlockFlight=!1,$t("unlock")),te("#story").hidden=!1,te("#lock").hidden=!0,_n.classList.remove("locked","opening"),te("#flare").style.opacity="0",gi=!1,hs=!0,v0.hidden=!1,Ma=!0,V.opening=0,V.cheer=0,Rd("portrait"),window.scrollTo({top:0,behavior:"instant"}),te("#portrait h2").focus({preventScroll:!0}),ps(te(".portrait"),[{scale:".5",opacity:0},{scale:"1",opacity:1}],1260),Hi(te(".portrait"),32,"petal"))}te(".copy").textContent=Nt.portraitMessage;function yh(n){let e=jt("img");e.alt="Birthday memory "+(n+1);let t=Nt.photos[n][0];return e.src=t.startsWith("blob:")?t:un("photos/"+t),e.decoding="async",e}var bd=jt("img");bd.src=un("stills/heart.webp");bd.alt="";function kb(){te(".portrait img")||te(".portrait").append(yh(0),bd),te(".garden").classList.add("loaded")}te(".portrait").onclick=()=>{Hi(te(".portrait"),17,"petal"),bh(0)};var zb=cp(V,Nt,yh,bh,ih),ba=Qs.map(n=>te("#"+n)),hh={portrait:".garden",balloons:".sunset",cake:".party",wish:".night",finale:".night"},Hb=new IntersectionObserver(n=>{for(let{target:e,isIntersecting:t}of n)e.classList.toggle("near",t),t&&hh[e.id]&&te(hh[e.id]).classList.add("loaded")},{rootMargin:"25% 0px"}),Vb=typeof ResizeObserver=="function"?new ResizeObserver(oo):null;for(let n of ba)Hb.observe(n),Vb?.observe(n);var Gb=Qs.map((n,e)=>{let t=jt("button");return t.setAttribute("aria-label",["Birthday portrait","Instant camera","Four wishes","Birthday cake","Secret wish","Your universe"][e]),t.setAttribute("aria-controls",n),t.onclick=()=>_0(n),v0.append(t),t});zi("[data-next]").forEach(n=>n.onclick=()=>{document.activeElement?.blur(),_0(n.dataset.next)});var oh=Gg(V,Nt.wishes,ih,Ob,ps),It=te(".cake"),Sa=te("#mic"),uh=te("#tap"),S0=te("#cut"),wa=te("#cakeText"),so=jt("div","baked");so.setAttribute("aria-hidden","true");It.classList.add("idle");var Sd=Od(It,so);It.prepend(so);var w0=Array.from({length:4},(n,e)=>ir(e)),wd=w0.map(([n,e],t)=>{let i=jt("i","fire");return i.style.setProperty("--x",n+"%"),i.style.setProperty("--y",e+"%"),i.style.animationDelay=-t*.13+"s",te("#flames").append(i),i}),dd,Ea=!1,pd=!1,md=!1;function ds(){dd?.(),dd=null,Ea=!1,Sa.querySelector("span").textContent="Blow with mic"}function On(n){V.phase=n,It.className="cake art "+n+(It.classList.contains("live")?" live":""),It.style.removeProperty("--still"),_n.dataset.cake=n,uh.hidden=n!=="lit",Sa.hidden=uh.hidden||pd,S0.hidden=!["ready","dragging"].includes(n),te("#slice").hidden=n!=="served",n==="ready"&&(V.trayAt??=V.elapsed,It.style.setProperty("--progress","0%")),te("#replayCake").hidden=n!=="served",te("#cake h2").textContent=n==="served"?"The first slice is yours":["ready","cutting","dragging"].includes(n)?"Time to cut the cake":"Make a wish",wa.textContent={assembling:"A little something sweet for you\u2026",lit:pd?"Tap a flame or use the button below.":"Use your mic to blow, or swipe across the flames.",blowing:"May it come true, Bhargavi.",ready:"Swipe down through the cake to cut your slice.",dragging:"A little further\u2026",cutting:"Just a little more\u2026",served:"Happy birthday, Bhargavi. You get the first bite, always."}[n]}function T0(){ds(),V.age=0,V.trayAt=null,V.cutTime=V.blowTime=0,md=!1,yn=null,wd.forEach(n=>n.classList.remove("ignited")),On("assembling"),xa(!1),Sd(V)}function _h(){V.phase==="lit"&&(ds(),On("blowing"),V.blowTime=0,V.pulse(8),$t("puff"),wd.forEach((n,e)=>{Nb(()=>{n.classList.remove("ignited"),Hi(n,6,"smoke"),ps(n,[{opacity:1,transform:"rotate(0)"},{opacity:.7,transform:"skewX(-34deg) scaleY(.78)"},{opacity:0,transform:"skewX(-50deg) scaleY(.08)"}],245)},e*74)}),V.cheer=V.elapsed+1.72)}Sa.onclick=()=>{if(Ea){ds(),On("lit");return}Ea=!0,wa.textContent="Allow your mic for this wish, or tap below.",Sa.querySelector("span").textContent="Cancel mic",dd=ad({ready(){Sa.querySelector("span").textContent="Listening \xB7 stop",wa.textContent="Take a breath, then gently blow towards your phone."},blown:_h,failed(){ds(),pd=!0,On("lit"),wa.textContent="Mic unavailable. Tap a flame or use the button below.",uh.focus({preventScroll:!0})}})};var yn;function vh(){yn=null,V.phase==="dragging"&&(V.cutTime=0,On("ready"))}function A0(){["ready","dragging"].includes(V.phase)&&(yn=null,V.pulse(14),$t("cut"),On("cutting"))}uh.onclick=_h;S0.onclick=n=>{n.detail===0&&A0()};te("#replayCake").onclick=T0;It.onpointerdown=n=>{if(n.isPrimary===!1||n.button>0||!["lit","ready"].includes(V.phase))return;let e=It.getBoundingClientRect(),t=Math.max(1,e.width),i=(n.clientX-e.left)/t,s=(n.clientY-e.top)/t;V.phase==="lit"&&!ip(i,s,t,w0)||V.phase==="ready"&&(i<.145||i>.855||s<.06||s>.78)||(yn={x:n.clientX,y:n.clientY,id:n.pointerId,length:Math.max(45,t*.225)},It.setPointerCapture?.(n.pointerId))};It.onpointermove=n=>{if(!yn||n.pointerId!==yn.id)return;let e=n.clientX-yn.x,t=n.clientY-yn.y;if(V.phase==="lit"){if(Math.abs(t)>20&&Math.abs(t)>Math.abs(e)){vh();return}Math.abs(e)>30&&Math.abs(e)>Math.abs(t)*1.3&&(_h(),yn=null);return}if(V.phase==="ready"&&t>6&&On("dragging"),V.phase==="dragging"){let i=jl(t/yn.length);V.cutTime=.404*i,It.style.setProperty("--progress",i*100+"%"),i>=1&&Math.abs(e)<t*1.55&&A0()}};It.onpointercancel=It.onlostpointercapture=vh;It.onpointerup=n=>{!yn||yn.id!==n.pointerId||(V.phase==="lit"&&Math.hypot(n.clientX-yn.x,n.clientY-yn.y)<=12?_h():It.onpointermove(n),vh())};function Wb(n){let e=V.age;V.age+=n,V.phase==="assembling"?(ot&&(V.age=Ah),ot||lo.forEach((t,i)=>{e<t&&V.age>=t&&$t("thump",[1.06,.96,.87][i])}),V.age>=Bn[0]-ys&&!md&&(md=!0,wa.textContent="Four little lights, just for you."),wd.forEach((t,i)=>{V.age<Bn[i]||(!ot&&e<Bn[i]&&rd(i),t.classList.add("ignited"))}),V.age>=Ah&&On("lit")):V.phase==="blowing"?(V.blowTime+=n,(V.blowTime>=1.44||ot)&&(On("ready"),$t("chime"))):V.phase==="cutting"&&(V.cutTime+=n,(V.cutTime>=3.53||ot)&&(V.cutTime=3.65,On("served"),Hi(It,35,"petal"),$t("sparkle"),V.cheer=V.elapsed+2))}var E0=te(".env"),Mh=Bg(te("#dive"),E0),fh=te("#skipDive"),R0=[te("main"),te("header"),te("nav"),te("#companions")],C0=!1,gd=!1,xd=!1,yd;function Td(){if(xd)return;xd=!0,_d=!1,V.albumUnlocked=!0,te("#finale").inert=!1,Wt.inert=!1,te("#finale").removeAttribute("inert"),Wt.removeAttribute("inert"),pi.length>1&&(te("#another").textContent="Print another");for(let[e,t]of pi.entries())t.append(yh(e));if(ot)return;let n=te(".crystal");ps(n,[{scale:".01"},{scale:".01",offset:.28},{scale:"1.08",offset:.88},{scale:"1"}],1550,"ease-in-out"),Ed(),Kb(),V.photoArrival=V.elapsed+(vn?.26:0)}function I0(){gd||(gd=!0,ot||(V.photoArrival=1/0),te("#finale").scrollIntoView({behavior:"instant",block:"start"}),Rd("finale"),Ed())}function ao(){vn&&(I0(),Td(),Mh.end(),yd?.(),yd=null,V.letterPose=null,V.wishTime=0,V.overPool=!1,V.farewell=0,V.goodbye=0,_n.classList.remove("over-pool"),document.documentElement.classList.remove("in-dive"),R0.forEach(n=>n.inert=!1),vn=!1,fh.hidden=!0,te("#finale h2").focus({preventScroll:!0}),oo())}function P0(n=!1){if(!vn){if(document.activeElement?.blur(),n||(te("#wish textarea").value=""),fs.close(),vn=!0,C0=n,gd=!1,xd=!1,V.wishTime=0,V.goodbye=n?0:1.06+Math.max(0,1.59-(V.sceneAge??0)),V.farewell=0,ot){ao();return}document.documentElement.classList.add("in-dive"),R0.forEach(e=>e.inert=!0),fh.hidden=!1,fh.focus({preventScroll:!0}),V.goodbye||L0()}}function L0(){_n.classList.add("over-pool"),V.overPool=!0;try{Mh.start(),D0(0),yd=od()}catch{ao()}}function D0(n){if(V.goodbye>0){V.goodbye=Math.max(0,V.goodbye-n),V.farewell=Y(1-V.goodbye/1.06),V.goodbye||L0();return}V.wishTime+=n;let e=V.wishTime;if(e<pf?V.letterPose=Og(e,E0.getBoundingClientRect(),innerWidth,innerHeight,C0):V.overPool&&(V.overPool=!1,V.letterPose=null,_n.classList.remove("over-pool")),e>=3.92&&I0(),e>=fa&&Td(),e>=mf){ao();return}Mh.paint(e,V.letterPose)}te("#wish [data-next]").onclick=te("#sendWish").onclick=()=>P0();fh.onclick=ao;document.addEventListener("keydown",n=>{vn&&n.key==="Escape"&&(n.preventDefault(),ao())});var Ta=te("#halo"),m0=te("#halo path"),g0="",hd=1,us=te("#gallery"),ro=te("#letter"),Wt=te("#cosmos"),io=0,Ad=0,_d=!0,ah=!1,pi=Nt.photos.map((n,e)=>{let t=jt("button","memory");return t.setAttribute("aria-label","Open memory "+(e+1)),t.onclick=()=>{V.albumUnlocked&&bh(e,!0)},Wt.append(t),t}),vt=null,er=0,Ia=!1;Wt.onpointerdown=n=>{n.button!==0||n.isPrimary===!1||vt||(Ca=!1,er=0,vt={id:n.pointerId,time:n.timeStamp,x:n.clientX,y:n.clientY,start:n.clientX,active:!1},Ia=!1)};Wt.onpointermove=n=>{if(!vt){Ca=n.pointerType==="mouse";return}if(n.pointerId!==vt.id)return;let e=n.clientX-vt.x;if(!vt.active&&Math.abs(n.clientY-vt.y)>Math.abs(n.clientX-vt.start)+6){vt=null;return}if(!vt.active&&Math.abs(n.clientX-vt.start)>9&&(vt.active=!0,Wt.setPointerCapture(n.pointerId)),vt.active){Ia=!0;let t=-e/Math.max(1,Wt.offsetWidth)*4.25,i=t*1e3/Math.max(9,n.timeStamp-vt.time);er=.39*er+.61*Math.max(-3.6,Math.min(3.6,i)),vt.time=n.timeStamp,Ad+=t,vt.x=n.clientX}};Wt.onpointerup=Wt.onpointercancel=n=>{!vt||n.pointerId!==vt.id||((n.type==="pointercancel"||n.timeStamp-vt?.time>95||ot)&&(er=0),vt=null,setTimeout(()=>Ia=!1,225))};Wt.addEventListener("click",n=>{Ia&&n.detail&&(n.preventDefault(),n.stopPropagation())},!0);Wt.addEventListener("click",n=>{n.target!==Wt||!n.detail||Ia||!V.albumUnlocked||op(pi,n.clientX,n.clientY)?.click()});V.memoryCards=pi;function Ed(){Wt.classList.add("placed");let n=Wt.offsetWidth,e=Wt.offsetHeight,t=Wt.getBoundingClientRect();Ta.style.transform="translate3d("+t.left+"px,"+t.top+"px,0)",Ta.style.width=n+"px",Ta.style.height=e+"px",g0!==n+"x"+e&&(g0=n+"x"+e,m0.setAttribute("d",Pg(n,e)));let i=V.reduced||V.photoArrival==null?10:V.elapsed-V.photoArrival;m0.style.strokeDashoffset=String(1-Y(i/1.66)),pi.forEach((s,r)=>{let o=Lg(r,pi.length,i,Ad),a=df(o.a,n,e);a.scale*=o.scale,s.orbit=a,s.style.transform="translate(-50%,-50%) translate("+a.x+"px,"+a.y+"px) rotate("+a.angle+"rad) scale("+a.scale+")",s.style.zIndex=String(301+Math.round(230*a.z)),s.style.setProperty("--light",a.light.toFixed(3))})}Wt.onpointerleave=()=>{Ca=!1,vt?.active||(vt=null)};function Ra(n){ah&&us.open&&bh(io+n,!0)}function bh(n,e=!1,t=""){ah=!!(e&&V.albumUnlocked&&pi.length>1),te(".prev").hidden=te(".forward").hidden=te("#gallery .count").hidden=!ah,us.setAttribute("aria-label",ah?"Birthday memories":"Your birthday photo"),io=(n+pi.length)%pi.length,te("#gallery img").replaceWith(yh(io)),Xb(),te("#gallery p").textContent=t||Nt.photos[io][1],te("#gallery .count").textContent=io+1+" / "+pi.length,te("#gallery .card-feedback").textContent="",us.open||us.showModal(),$t("chime",1.13)}te(".save-photo").onclick=()=>td(te("#gallery img").src,Nt.photos[io][1],Nt.signature,te("#gallery .card-feedback"));te("#card").onclick=()=>td(te(".portrait img").src,Nt.photos[0][1],Nt.signature,te("#letter .card-feedback"));te(".prev").onclick=()=>Ra(-1);te(".forward").onclick=()=>Ra(1);var Xb=lp(us,Ra);us.onkeydown=n=>{n.key==="ArrowLeft"&&Ra(-1),n.key==="ArrowRight"&&Ra(1)};for(let n of Nt.letter)te(".writing").append(jt("p","",n));te(".signature").textContent=Nt.signature;te(".crystal").onclick=te("#letterBtn").onclick=()=>{$t("sparkle"),ro.showModal(),ro.scrollTop=0};var ki;Nt.voiceNote&&(ki=new Audio,ki.preload="none",ki.src=un(Nt.voiceNote),te("#voice").hidden=!1,ki.onplay=()=>{js(!0),te("#voice").textContent="Pause voice note"},ki.onpause=()=>{js(!1),te("#voice").textContent="Listen to my message"},te("#voice").onclick=()=>ki.paused?ki.play():ki.pause(),ro.onclose=()=>ki.pause());zi("dialog").forEach(n=>{n.querySelector(".close").onclick=()=>n.close(),n.onclick=e=>{if(e.target!==n)return;let t=n.getBoundingClientRect();(e.clientX<t.left||e.clientX>t.right||e.clientY<t.top||e.clientY>t.bottom)&&n.close()}});te(".closeLetter").onclick=()=>ro.close();te(".restart").onclick=()=>{ds(),window.scrollTo({top:0,behavior:"instant"}),location.reload()};function Rd(n){if(!hs||vn&&!n)return;let e=innerHeight*.5,t=Qs.indexOf(V.chapter);if(!n&&t>=0&&ba[t].getBoundingClientRect().bottom>e-12&&(t===0||ba[t-1].getBoundingClientRect().bottom<e+12))return;let i=ba.findIndex(o=>o.getBoundingClientRect().bottom>e),s=n||Qs[i<0?Qs.length-1:i];if(s===V.chapter)return;if(!n&&s==="finale"&&_d&&V.chapter==="wish"&&!ot){P0(!0);return}Ea&&(ds(),On("lit")),vh(),fs.close(),V.chapter==="finale"&&(vt=null,er=0,Ca=!1);let r=V.chapter==="cake"&&s!=="cake";V.chapter=s,r&&(Sd(V),ya(-1)),hh[s]&&te(hh[s]).classList.add("loaded"),Gb.forEach((o,a)=>o.setAttribute("aria-current",Qs[a]===s)),nh(s),_n.classList.toggle("night-mode",s==="finale"),_n.classList.toggle("dusk",s==="wish"),_n.classList.toggle("twilight",s==="cake"),_n.dataset.chapter=s,s==="balloons"&&V.flightStart===null&&oh.launch(),s==="portrait"&&!ot&&Hi(te("#butterfly"),15,"petal"),s==="cake"&&V.phase==="idle"&&T0(),s==="wish"&&!ot&&Mh.warm(),s==="finale"&&_d&&!vn&&Td()}window.addEventListener("pagehide",ds);document.addEventListener("visibilitychange",()=>{document.hidden&&Ea&&(ds(),On("lit")),document.hidden||(va=performance.now(),oo())});function U0(n){n.isPrimary!==!1&&(Ms(V),!(ot||vn||us.open||ro.open||ch.open||lh.open)&&(V.attention={x:n.clientX,y:n.clientY,at:V.elapsed}))}document.addEventListener("pointerdown",U0,{passive:!0});document.addEventListener("keydown",()=>Ms(V));document.addEventListener("pointermove",n=>{U0(n),hs&&n.pointerType==="mouse"&&(V.px=n.clientX/innerWidth*2-1,V.py=n.clientY/innerHeight*2-1)},{passive:!0});var dh=te("#companions"),x0=Rg(V,te("#bloom"),ba),qb=Eg(V,mh,{pair:dh,garden:te("#gardenStage"),wishStage:te("#wishStage"),booth:te(".booth"),photoStage:te("#photoStage"),print:te("#pocketPrint"),secret:te("#secret"),embrace:te("#embrace"),lock:te(".lock"),cake:It}),Yb=mh.map(n=>{let e=jt("span","saucer"),t=jt("span","tiny-slice");return n.append(e,t,jt("i","bear-target")),n.dataset.art==="cocoa"&&n.append(jt("i","icing-dot")),t});function Zb(n){if(qb(n),fs.frame(),gh.frame(n),["wish","finale"].includes(V.chapter)){let i=V.cast.mochi;dh.style.setProperty("--lovers",i.y-i.width*.41+"px")}if(V.chapter!=="cake")return;let e=It.getBoundingClientRect(),t=Y((V.cutTime-1.87)/1.03);It.style.setProperty("--serve",String(t));for(let[i,s]of Yb.entries()){let r=V.cast[i?"cocoa":"mochi"],o=Y((V.cutTime-(i?2.59:2.25))/.88),a=((e.left+e.width*.5-r.x)*(1-o)+(i?-1:1)*r.width*.068*o)/Math.max(r.width,1),c=((e.top+e.height*.5-r.y)*(1-o)+r.width*.044*o-Math.sin(Math.PI*o)*e.width*.32)/Math.max(r.width,1);s.style.transform="translate("+a*100/.365+"%,"+c*100/.365+"%) scale("+o+")"}}var Aa;try{Aa=u0(V)}catch(n){console.warn("Using low power artwork",n)}Aa?setTimeout(()=>dh.classList.remove("arriving"),1450):dh.classList.remove("arriving");var ud=scrollY,va=performance.now(),y0=0;window.addEventListener("scroll",oo,{passive:!0});window.addEventListener("resize",oo);function N0(n){if(requestAnimationFrame(N0),document.hidden||us.open||ro.open||ch.open||lh.open){va=n;return}let e=mi<yi||gi||vn||Math.abs(V.walk)>.04||vt||V.elapsed<(V.cheer||0)||V.elapsed-V.friends.cue?.at<2.36||V.sceneAge<2.55||V.chapter==="portrait"&&(V.sceneAge<10||gh.flying())||V.chapter==="snapshot"&&(V.camera.prep<3||V.camera.step!=="idle"&&V.camera.t<_s)||V.chapter==="cake"&&["assembling","blowing","dragging","cutting"].includes(V.phase)||V.chapter==="balloons"&&oh.busy();if(V.frameInterval=ot?100:e&&!V.limited?15.8:V.limited&&!e?41:32,!Ma&&scrollY===ud&&n-va<V.frameInterval)return;let t=scrollY-ud,i=Math.min(.125,Math.max(0,(n-va)/1e3));va=n,ud=scrollY;let s=Ma||t;s&&(Rd(),Ma=!1),vn?V.crossing=null:hs&&s&&x0.measure(),V.elapsed+=i,t&&Ms(V),zb(i),oh.frame(i),t&&!ot&&_n.style.setProperty("--wind",String(Math.sin(scrollY/Math.max(1,innerHeight)*1.71)));let r=V.chapter==="lock"?Y((mi-.8)/1.12)*(1-Y(V.opening/1.4)):0;if(V.charmScale=ot?r:V.charmScale+(r-V.charmScale)*Math.min(1,i*5.5),hs||Bb(i),vn)try{D0(i)}catch{ao()}if(V.steps+=t*.035,V.walk+=(Math.sign(t)*jl(Math.abs(t)*.18)-V.walk)*Math.min(1,i*13),V.chapter==="cake"){let o=It.getBoundingClientRect(),a=V.phase==="assembling"&&(o.top>=innerHeight*.52||o.top+o.height*.17<0);a||Wb(i);let c=V.phase==="assembling"&&!ot;xa(c&&V.age>=3.18),ya(c&&!a?V.age-Bn[0]+ys:-1),Sd(V)}if(V.chapter==="cake"&&!It.classList.contains("live")&&["dragging","cutting"].includes(V.phase)){let o=V.cutTime/.81;so.style.setProperty("--press",Math.abs(Math.sin(o*Math.PI))*29+"%"),so.style.setProperty("--angle",o>1?"20deg":"0deg"),so.style.setProperty("--knife-opacity",o>2?"0":"1")}if(V.albumUnlocked&&(V.chapter==="finale"||V.crossing?.index===Qs.length-2)&&(!vt&&!ot&&!(Wt.contains(document.activeElement)&&document.activeElement?.matches(":focus-visible"))&&(hd+=((Ca?.27:1)-hd)*(1-Math.exp(-i*7)),Ad+=i*(er+hd*Math.PI/20),er*=Math.exp(-i*3.8)),Ed()),!(vn&&!V.goodbye&&!V.overPool&&V.wishTime<fa-.19)){if(x0.draw(!!t),Zb(Math.min(.095,(n-y0)/1e3)),y0=n,hs||xh.paint(ot?0:V.elapsed,V.opening),Aa)try{Aa(ot?0:V.elapsed,n)}catch{te("#scene").hidden=!0,Aa=null,zi(".live,.printed").forEach(o=>o.classList.remove("live","printed"))}oh.glow()}}requestAnimationFrame(N0);for(let n=0;n<38;n++){let e=jt("i","shine"),t=n*2.4,i=.177+.18*(n*23%38/38);e.style.setProperty("--left",50+Math.sin(t)*i*100+"%"),e.style.setProperty("--top",50+Math.cos(t)*i*90+"%"),e.style.setProperty("--size",3+n%8+"px"),e.style.setProperty("--delay",-n*.44+"s"),Ta.append(e)}function Kb(){let n=Ta,e=n.offsetWidth/Math.max(n.offsetHeight,1);for(let t=0;t<96;t++){let i=2*Math.PI*t/96,s=16*Math.sin(i)**3,r=-13*Math.cos(i)+5*Math.cos(2*i)+2*Math.cos(3*i)+Math.cos(4*i),o=jt("i","heart-dust");o.style.left=50+s*.95+"%",o.style.top=50+(r-2)*.95*e+"%",n.append(o);let a=90+Math.random()*210,c=Math.round(a*Math.cos(i)),l=Math.round(a*Math.sin(i));ps(o,[{translate:c+"px "+l+"px",opacity:0,scale:".4"},{opacity:1,offset:.32},{translate:"0px 0px",offset:.61,scale:"1.3"},{opacity:1,offset:.78},{translate:"0px 0px",opacity:0,scale:"0"}],1820+Math.random()*380,"cubic-bezier(.25,.52,.45,1)").onfinish=()=>o.remove()}}
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
