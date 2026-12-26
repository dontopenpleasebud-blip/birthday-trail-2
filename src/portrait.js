import {handwriting} from './ink.js'
import {blossom} from './garden.js'
import {ease} from './poses.js'
const {PI,sin,cos,min,max}=Math

export function bouquet(c){
  const path=(fill,points)=>{
    c.beginPath()
    for(const [x,y] of points)c.lineTo(x,y)
    c.closePath();c.fillStyle=fill;c.fill()
  }
  const satin=c.createLinearGradient(55,120,270,351)
  satin.addColorStop(0,'#ffdda8');satin.addColorStop(.48,'#fff7ef');satin.addColorStop(.76,'#f3ac85');satin.addColorStop(1,'#bb6249')
  path('#8d5350',[[13,142],[188,50],[335,144],[193,355],[160,369]])
  for(const [x,y,r,hue] of [[211,98,95,338],[91,134,83,8],[260,174,99,318],[154,186,104,339],[302,95,49,12],[129,76,58,310],[48,188,45,322],[214,210,58,9]]){
    c.save();c.translate(x,y);c.scale(r/172,r/172)
    blossom(c,1,x,false,{hue})
    c.restore()
  }
  path(satin,[[9,164],[218,271],[198,379],[143,373]])
  path(satin,[[342,169],[204,370],[132,391],[153,266]])
  path('#e3994e',[[333,176],[151,268],[151,274]])
  for(const d of [1,-1]){
    c.save();c.translate(179,293);c.scale(d,1)
    path('#b1234a',[[0,0],[76,53],[50,55],[46,72]])
    c.fillStyle='#d63855';c.beginPath();c.moveTo(0,0)
    c.bezierCurveTo(131,-97,119,65,0,0);c.fill()
    c.fillStyle='#901c39';c.beginPath();c.ellipse(55,2,33,9,.094,0,PI*2);c.fill()
    c.restore()
  }
  c.fillStyle='#ffd676';c.beginPath();c.arc(180,293,15,0,PI*2);c.fill()
}

export function wingPose(i,age,time,launch,reduced){
  const sign=i?-1:1,phase=time*(i?1.52:1.24)+i
  const arriving=reduced?0:1-ease((age-.51-i*.59)/2.9)
  const trip=reduced?0:ease((time-launch)/3.18)
  const circle=sin(PI*trip)**2
  const lift=max(arriving**.5,Math.sqrt(circle))
  const bank=sign*(.51+.09*sin(phase)+.62*lift*cos(phase*3))
  const flap=.27+.16*sin(phase*2)+lift*(.47+.44*sin(time*32+i))+.25*max(0,sin(phase*.9))**8
  const lag=.068*cos(phase*2)+lift*.16*cos(time*32+i)
  // Start and finish with zero velocity at the rim. Travel up around the
  // arch, then coast down to the exact same spot on the glass.
  return {
    x:(i?.02:.884)+sign*(arriving*(.49+.24*sin(phase*4))-.88*circle),
    y:(i?.345:.155)+arriving*(.41+.28*cos(phase*3))+circle*((i?-.25:.14)+.41*sin(trip*PI*2)),
    bank,flap,lag,lift
  }
}

function petals(canvas,s){
  const ctx=canvas.getContext('2d')
  if(!ctx||s.reduced)return ()=>{}
  const parts=Array.from({length:s.limited?13:24},(_,i)=>({i,x:0,y:0,vx:0,vy:0}))
  const tint=ctx.createLinearGradient(-1,0,1,1)
  tint.addColorStop(0,'#fffbdd');tint.addColorStop(.39,'#ffa9b3');tint.addColorStop(1,'#e63879')
  return (t,dt,finger)=>{
    const r=canvas.getBoundingClientRect(),w=r.width,h=r.height
    const ratio=min(s.limited?1:1.5,window.devicePixelRatio||1,1350/max(w,h))
    if(!w||!h)return
    if(canvas.width!==Math.round(w*ratio)||canvas.height!==Math.round(h*ratio)){
      canvas.width=Math.round(w*ratio);canvas.height=Math.round(h*ratio)
    }
    ctx.setTransform(ratio,0,0,ratio,0,0)
    ctx.clearRect(0,0,w,h)
    for(const p of parts){
      const {i}=p
      const u=(i*.618+t*(.031+.007*(i%4)))%1
      const x=w*(i%2?.93:.07)+min(w*.155,171)*sin(i*9+t*.51)
      const y=u*(h+64)-32
      const dx=x+p.x+r.left-finger?.x,dy=y+p.y+r.top-finger?.y
      const force=finger?28*ease(1-Math.hypot(dx,dy)/123):0
      p.vx=(p.vx+dt*((dx||0)*force-4*p.x))*Math.exp(-dt*2.7)
      p.vy=(p.vy+dt*((dy||0)*force-4*p.y))*Math.exp(-dt*2.7)
      p.x+=p.vx*dt;p.y+=p.vy*dt
      const rad=5+i%9
      ctx.save();ctx.translate(x+p.x,y+p.y);ctx.rotate(i+sin(t+i)+t*.67)
      ctx.scale(rad,rad*(.6+.36*sin(t*1.7+i)))
      ctx.globalAlpha=.44+.31*cos(i)
      ctx.fillStyle=tint;ctx.beginPath();ctx.moveTo(0,1)
      ctx.bezierCurveTo(-2,-.53,-.64,-1.46,0,-.83)
      ctx.bezierCurveTo(.69,-1.48,1.57,-.5,0,1);ctx.fill()
      ctx.restore()
    }
  }
}

export function garden(s,scene,buttons){
  const rim=scene.querySelector('.garden-frame'),gift=document.querySelector('#flowersForYou')
  const visitors=[...scene.querySelectorAll('.visitor')]
  const ink=handwriting(scene.querySelector('h2 canvas'),s.name)
  const drift=petals(scene.querySelector('#drift'),s)
  const flowers=buttons.map(b=>b.querySelector('canvas').getContext('2d'))
  const launch=[-10,-10],repeat=[],start=[]
  let made=false,active=false,shown=0,last=-10,tilt=0,shine=0
  const fly=i=>{
    if(s.reduced||s.elapsed-launch[i]<3.18)return
    launch[i]=s.elapsed
  }
  const open=i=>{
    if(s.reduced)return
    start[i]=s.elapsed
    repeat[i]=s.blooms?.[i]?.open||0
  }
  function frame(dt){
    if(s.chapter!=='portrait'){active=false;gift.hidden=true;return}
    // Resume the handwriting and bloom when she reverses a scroll.
    shown+=dt
    const age=shown,t=s.reduced?0:s.elapsed
    if(!active){
      active=true;last=-10;repeat.length=start.length=0
      launch.fill(-10)
    }
    ink(s.reduced?1:(age-.32)/4.38)
    const r=rim.getBoundingClientRect()
    const finger=s.attention&&t-s.attention.at<1.18?s.attention:null
    const dx=finger?(finger.x-r.left)/max(1,r.width)-.5:0
    const dy=finger?(finger.y-r.top)/max(1,r.height)-.5:0
    const follow=1-Math.exp(-dt*7)
    tilt+=(max(-.65,min(.65,dx))-tilt)*follow
    shine+=(max(-.65,min(.65,dy))-shine)*follow
    rim.style.setProperty('--tiltX',-shine*8+'deg')
    rim.style.setProperty('--tiltY',tilt*11+'deg')
    rim.style.setProperty('--gloss',23+tilt*49+sin(t*.82)*11+'%')
    const scatter=s.reduced?0:ease((-scene.getBoundingClientRect().top/innerHeight-.042)/.36)
    const redraw=t-last>(s.limited?.064:.035)||t<last
    s.blooms=flowers.map((ctx,i)=>{
      const elapsed=t-start[i]
      const open=s.reduced?1:start[i]!=null?repeat[i]*(1-ease(elapsed/.54))+ease((elapsed-.54)/1.94):ease((age-.18-i*.41)/2.84)
      const time=t+2*i
      if(ctx&&redraw&&!buttons[i].classList.contains('live')){
        const scale=ctx.canvas.width/400
        ctx.setTransform(scale,0,0,scale,0,0);ctx.clearRect(0,0,400,400)
        ctx.save();ctx.translate(200,200)
        blossom(ctx,open,time,i===1,{scatter,hue:[333,8,301][i]});ctx.restore()
      }
      return {open,time,scatter,sun:tilt}
    })
    if(redraw){drift(t,min(.08,t-last),finger);last=t}
    s.wings=visitors.map((b,i)=>{
      const pose=wingPose(i,age,t,launch[i],s.reduced)
      b.style.transform='translate(-50%,-50%) translate('+r.width*pose.x+'px,'+r.height*pose.y+'px)'
      b.style.setProperty('--bank',pose.bank+'rad')
      b.style.setProperty('--fold',max(.27,cos(pose.flap)))
      return pose
    })
    const g=s.gift
    gift.hidden=!g||g.size<1
    if(!gift.hidden){
      if(!made){
        const c=gift.getContext('2d')
        if(c)bouquet(c)
        made=true
      }
      gift.style.width=g.size+'px'
      gift.style.transform='translate3d('+g.x+'px,'+g.y+'px,0) translate(-50%,-73%) rotate('+g.angle+'rad)'
    }
  }
  return {frame,open,fly,flying:()=>launch.some(t=>s.elapsed-t<3.18)}
}
