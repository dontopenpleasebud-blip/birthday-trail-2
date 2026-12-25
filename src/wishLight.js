import {ease} from './poses.js'
const {PI,sin,cos,max,min}=Math
const tau=PI*2
const mix=(a,b,t)=>a+(b-a)*t
const hues=[['#ff9fac','#b5134d'],['#ecd7ff','#7641be'],['#fff1a0','#da7421'],['#a1ffed','#16969c']]
function fill(c,colors){
  const gradient=c.createLinearGradient(-.7,-1,.55,1)
  colors.forEach((color,i)=>gradient.addColorStop(i/(colors.length-1),color))
  c.fillStyle=gradient;c.fill()
}
function halo(c,color){
  const g=c.createRadialGradient(0,0,0,0,0,2.18)
  g.addColorStop(0,'#fffddc');g.addColorStop(.31,color+'99');g.addColorStop(1,color+'00')
  c.fillStyle=g;c.fillRect(-2.18,-2.18,4.36,4.36)
}
function oval(c,x,y,w,h,color){
  c.beginPath();c.ellipse(x,y,w,h,0,0,tau);c.fillStyle=color;c.fill()
}
function petal(c,t){
  c.scale(.26+.74*Math.abs(cos(t*4)),1)
  c.beginPath();c.moveTo(-.21,1)
  c.bezierCurveTo(-1.3,.08,-.86,-1.19,-.12,-.82)
  c.bezierCurveTo(.87,-1.42,1.42,.11,-.21,1)
  fill(c,['#fff7dd','#ff98a9','#e92e65','#bb1242'])
  c.beginPath();c.moveTo(-.21,1);c.quadraticCurveTo(.73,-.33,-.12,-.82)
  c.quadraticCurveTo(.15,-.11,-.21,1);c.fillStyle='#fff4db60';c.fill()
}
function butterfly(c,t){
  halo(c,'#dea2ff')
  const flap=.27+.73*Math.abs(cos(12*t+.66*sin(5*t)))
  for(const d of [1,-1]){
    c.save();c.scale(flap*d,1)
    c.beginPath();c.moveTo(.04,.08)
    c.bezierCurveTo(.11,-.6,1.12,-1.26,1.15,-.8)
    c.bezierCurveTo(1.14,-.18,.91,.01,.62,.12)
    c.bezierCurveTo(1.16,.66,.35,1.27,.04,.08)
    fill(c,['#67379a','#9f5be0','#edcbff','#aa52d0'])
    c.lineWidth=.052;c.strokeStyle='#5c367e';c.stroke()
    for(const [x,y] of [[.9,-.73],[.91,-.43],[.79,-.21],[.56,.45]]){
      c.beginPath();c.moveTo(0,0);c.lineTo(x,y);c.strokeStyle='#713fa881';c.lineWidth=.029;c.stroke()
      oval(c,x,y,.058,.074,'#fff9dd')
    }
    c.restore()
  }
  oval(c,0,-.04,.067,.43,'#522156')
  for(const a of [-.19,.19]){
    c.beginPath();c.moveTo(0,-.35);c.quadraticCurveTo(a,-.72,a,-.52)
    c.lineWidth=.032;c.strokeStyle='#632460';c.stroke()
  }
}
function star(c){
  halo(c,'#ffcb40')
  c.beginPath()
  for(let j=0;j<10;j++){
    const angle=PI*j/5-PI/2,r=j%2?.49:1.13
    c.lineTo(cos(angle)*r,sin(angle)*r)
  }
  c.closePath();fill(c,['#fffde3','#ffe76f','#f5ac20','#dd6419'])
  c.lineWidth=.067;c.lineJoin='round';c.strokeStyle='#fff6b2';c.stroke()
  c.beginPath();c.moveTo(0,-1.04);c.lineTo(.276,-.39);c.lineTo(0,.19)
  c.fillStyle='#fff6c1';c.fill()
}
function heart(c){
  halo(c,'#ff92b3')
  c.beginPath();c.moveTo(0,1)
  c.bezierCurveTo(-2.1,-.51,-.46,-1.5,0,-.52)
  c.bezierCurveTo(.53,-1.53,2.06,-.47,0,1)
  fill(c,['#fff5f1','#ff84a4','#f23b78','#c81352'])
  oval(c,-.49,-.55,.13,.097,'#fffbe9')
}
const icons=[petal,butterfly,star,heart]
function glyph(c,i,x,y,r,angle,t){
  if(r<.24)return
  c.save();c.translate(x,y);c.rotate(angle);c.scale(r,r)
  icons[i](c,t)
  c.restore()
}
function debris(c,i,t,x,y,r){
  if(t<0||t>=.91)return
  c.save();c.translate(x,y)
  const impulse=1-Math.exp(-t*7.5)
  c.lineWidth=2.1*(1-impulse)+.48
  c.strokeStyle='#fff8d8'
  c.globalAlpha=(1-ease(t/.37))*.95
  c.beginPath();c.ellipse(0,0,r*(1+impulse),1.15*r*(1+impulse),0,0,tau);c.stroke()
  for(let j=0;j<16;j++){
    const a=tau*j/16+.092*sin(8*j),dist=r*(.85+impulse*(.84+.65*sin(13*j)))
    c.save()
    c.translate(cos(a)*dist,sin(a)*dist*1.17+r*4.58*t*t)
    c.rotate(a+t*(j%2?14:-11))
    const size=r*(.31+.09*cos(3*j))*(1-ease(t/.91))
    c.scale(size*(.48+.5*sin(16*t+j)),size)
    c.globalAlpha=1-ease((t-.32)/.53)
    c.beginPath();c.moveTo(-.53,-1)
    c.quadraticCurveTo(.45*sin(t*19+j),-.3,.41,-.77)
    c.lineTo(.36,.28);c.lineTo(.14,.15);c.lineTo(.11,.96)
    c.quadraticCurveTo(-.82,.52,-.53,-1)
    fill(c,[hues[i][1],hues[i][0],'#fff1ca',hues[i][1]])
    c.restore()
  }
  c.restore()
}

export function drawBurst(c,e,sky,rect,cast,limited=false){
  const p=sky.bodies[e.i],i=e.i,t=sky.time-e.at
  const x=rect.left+p.x,y=rect.top+p.y,r=.443*p.w*p.size
  const u=sky.time-e.cue
  if(t<0||u>1.25&&t>2.24)return
  debris(c,i,t,x,y,r)
  const n=(limited?7:13)-(i===1?2:0)
  if(t<2.24)for(let j=0;j<n;j++){
    const a=j*2.39996+i,m=ease(t/.94),f=1-Math.exp(-t*3.6)
    const theta=j*2.42+t*1.86
    const dx=cos(a)*r*(1.36+.92*sin(j*4))*f
    let X=x+dx,Y=y+r*sin(a)*f*1.78
    if(i===0){X+=sin(theta)*t*29;Y+=r*(1.95*t*t-.48*f)}
    if(i===1){X+=m*r*1.4*sin(3*t+j);Y-=t*(51+13*j)+19*sin(theta*3)*m}
    if(i===2){Y+=r*(2.7*t*t-1.05*f);X+=t*27*cos(a)}
    if(i===3){Y-=t*(52+8*j);X+=24*m*sin(theta)}
    const fade=1-ease((t-1.02-.15*sin(j))/.99)
    c.globalAlpha=fade
    const size=(i===1?13:8)+j%4*2
    glyph(c,i,X,Y,size*ease(t/.14),i===1?.34*sin(theta):i===3?.22*cos(theta):theta,t+.29*j)
    c.globalAlpha=1
  }
  // Hero motes keep moving with the live hand rather than a fixed target.
  if(!cast?.mochi||u>1.23)return
  for(const side of [1,-1]){
    if(i===0&&side<0||i===1&&side>0)continue
    const b=side===1?cast.mochi:cast.cocoa
    if(!b)continue
    const h=b.width,catching=i===0||i===2
    const close=ease((u-.48)/.42)
    const palm=b.paw||{x:b.x+side*h*(.354-.19*close),y:b.y+h*(-.23+.26*close)}
    const tx=catching?palm.x:i===1?b.x-h*(.37+.41*sin(3*u)):b.x+side*h*.13
    const ty=catching?palm.y-h*.085:i===1?b.y-h*(.54+.16*cos(9*u)):b.y-h*.59
    const f=ease((u+.16)/(catching?.71:.74))
    const drift=sin(f*PI)
    const wait=max(0,-u-.16)
    const X=mix(x,tx,f)+side*drift*min(98,rect.width*.15)+35*sin(wait*4)
    const Y=mix(y,ty,f)-drift*71-40*sin(wait*2)
    const sz=min(18,max(10,h*(catching?.126:.151)))*ease(t/.14)*(1-ease((u-.85)/.37))
    glyph(c,i,X,Y,sz,i===1?.38*sin(6*u):drift*2+side*.22,t*(1-f)+(i===1?u:0))
  }
}
export function wishLight(canvas,s,bunch){
  let ctx
  return ()=>{
    const sky=s.sky
    if(s.reduced||s.chapter!=='balloons'||!sky?.bursts.length||s.crossing?.weight>.23||
      sky.bursts.every(e=>sky.time-e.at>2.24&&sky.time-e.cue>1.25)){
      canvas.hidden=true;return
    }
    ctx??=canvas.getContext('2d')
    if(!ctx)return
    const dpr=min(s.limited?1:1.5,devicePixelRatio||1,1600/max(innerWidth,innerHeight))
    const w=Math.round(innerWidth*dpr),h=Math.round(innerHeight*dpr)
    if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h}
    canvas.hidden=false
    ctx.setTransform(dpr,0,0,dpr,0,0)
    ctx.clearRect(0,0,innerWidth,innerHeight)
    const rect=bunch.getBoundingClientRect()
    for(const event of sky.bursts)drawBurst(ctx,event,sky,rect,s.cast,s.limited)
  }
}
