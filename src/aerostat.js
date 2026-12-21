import {ease} from './poses.js'
const {hypot,cos,sin,exp,min,max,abs}=Math
export const delays=[.41,0,.78,.19]
export const snap=.255
const clamp=(x,a,b)=>max(a,min(b,x))
const mass=[1,.86,1.12,.95]
export function createSky(reduced=false){
  return {time:0,reduced,hits:0,bodies:[],bursts:[]}
}

// Coordinates are local to the bunch. Remap displacements, not rest
// positions, when a phone rotates or the browser changes its toolbar height.
export function layout(sky,anchors,width,height){
  sky.width=width
  sky.height=height
  anchors.forEach(({cx,cy,w},i)=>{
    let p=sky.bodies[i]
    if(!p){
      p=sky.bodies[i]={i,x:cx,y:cy+(sky.reduced?0:height*1.19),vx:0,vy:0,
        swing:0,spin:0,tail:0,tailSpeed:0,stretch:1,bounce:0,
        dent:0,nx:0,ny:0,squeeze:0,mass:mass[i],size:sky.reduced?1:.58}
    }else{
      const ratio=w/p.w
      p.x=cx+(p.x-p.cx)*ratio;p.y=cy+(p.y-p.cy)*ratio
      p.vx*=ratio;p.vy*=ratio
    }
    Object.assign(p,{cx,cy,w})
  })
}

function squeeze(p,nx,ny,impulse){
  if(impulse>p.dent){p.dent=min(.24,impulse);p.nx=nx;p.ny=ny}
}

// Solve contact in a vertically compressed plane matching the latex silhouette.
// Exchange normal momentum and damp only a little tangential motion.
export function collide(p,q){
  let dx=q.x-p.x,dy=(q.y-p.y)*.826
  const r=.446*(p.w*p.size+q.w*q.size)
  const d=hypot(dx,dy)
  if(d>=r)return false
  const nx=d?dx/d:1,ny=d?dy/d:0,inv=1/p.mass+1/q.mass
  const overlap=(r-d)/inv
  const impact=max(0,(p.vx-q.vx)*nx+(p.vy-q.vy)*.826*ny)
  const impulse=1.58*impact/inv
  for(const [b,k] of [[p,-1],[q,1]]){
    const a=k/b.mass
    b.x+=a*overlap*nx;b.y+=a*overlap*ny/.826
    b.vx+=a*impulse*nx;b.vy+=a*impulse*ny/.826
    b.spin+=a*nx*impact/b.w*.41
    squeeze(b,-k*nx,-k*ny,min(.22,(impact*.069+overlap*.53)/b.w))
  }
  return true
}

export function push(p,dx,dy){
  if(p.poppedAt!=null)return
  const force=hypot(dx,dy)
  if(force<.01)return
  p.vx+=dx;p.vy+=dy
  squeeze(p,-dx/force,-dy/force,min(.2,force/p.w*.1))
}
export function puncture(sky,i){
  const p=sky.bodies[i]
  if(!p||p.poppedAt!=null)return false
  p.poppedAt=sky.time
  // If several taps arrive before the first catch, finish bracing for
  // the entire volley first. Their gifts then land one after another.
  for(const e of sky.bursts)if(e.cue>sky.time)e.delay=sky.time+snap+.16
  // Early keyboard activation must never leave the wish below the screen.
  if(!p.active||p.y>sky.height){p.x=p.cx;p.y=p.cy;p.size=1}
  p.active=true
  p.vx=p.vy=0
  return true
}

function advance(sky,dt){
  const {bodies,width}=sky
  sky.time+=dt
  for(const p of bodies){
    const {i,w}=p,t=sky.time-delays[i]
    p.active=sky.reduced||t>=0||p.poppedAt!=null
    if(!p.active||sky.reduced)continue
    if(p.poppedAt!=null){
      const u=sky.time-p.poppedAt
      p.squeeze=.166*sin(Math.PI*min(1,u/snap))
      continue
    }
    p.size=.58+.42*ease(t/1.13)
    const phase=t*(1.41+.14*i)+i*1.51
    const wind=.163*sin(phase)+.074*cos(t*2.05+i)+.18*sin(2.76*t+i*.43)*exp(-.7*t)
    const aimX=p.cx+w*wind,aimY=p.cy+w*(.071*sin(phase*1.29)+.055*cos(phase*.86))
    const lift=[10,8.8,11,8][i]
    p.vx+=((aimX-p.x)*15/p.mass-4.2*p.vx)*dt
    p.vy+=((aimY-p.y)*lift-4.1*p.vy)*dt
    p.x+=p.vx*dt;p.y+=p.vy*dt
    p.dent*=exp(-dt*7.8)
    p.squeeze+=(Number(!!p.held)*.105-p.squeeze)*(1-exp(-dt*16))
  }
  if(sky.reduced)return
  for(let k=0;k<3;k++){
    for(const p of bodies){
      if(!p.active||p.poppedAt!=null)continue
      for(const q of bodies)if(q.i>p.i&&q.active&&q.poppedAt==null&&collide(p,q)&&!k)sky.hits++
      const r=p.w*p.size*.455
      if(p.x<r||p.x>width-r){
        p.x=clamp(p.x,r,width-r)
        const side=p.x===r?-1:1
        if(p.vx*side>0){squeeze(p,side,0,abs(p.vx/p.w)*.09);p.vx*=-.57}
      }
      if(p.y<r*1.12){p.y=r*1.12;p.vy=abs(p.vy)*.53}
      if(p.y>p.cy+p.w*.25&&sky.time-delays[p.i]>1.6){
        p.y=p.cy+p.w*.25;p.vy=-abs(p.vy)*.45
      }
    }
  }
  // Two damped pendulums and a spring along the string. The tip lags
  // the knot, then overshoots when a collision reverses direction.
  for(const p of bodies){
    if(!p.active)continue
    const angle=clamp(-p.vx/p.w*.52+.082*sin(3*sky.time+p.i),-.63,.63)
    p.spin+=dt*(35*(angle-p.swing)-5.4*p.spin)
    p.swing+=dt*p.spin
    p.tailSpeed+=dt*(39*(p.swing-p.tail)-4.2*p.tailSpeed)
    p.tail+=p.tailSpeed*dt
    const length=1+clamp(-p.vy/p.w*.061,-.14,.16)-.62*p.squeeze
    p.bounce+=dt*(81*(length-p.stretch)-7*p.bounce)
    p.stretch+=dt*p.bounce
  }
}
export function stepSky(sky,dt){
  const n=max(1,Math.ceil(dt*120))
  for(let j=0;j<n;j++)advance(sky,dt/n)
  for(const p of sky.bodies){
    const age=p.poppedAt==null?-1:sky.time-p.poppedAt
    p.age=age
    if(age>=snap&&!p.split){
      p.split=true
      sky.bursts.push({i:p.i,at:p.poppedAt+snap})
      if(!sky.reduced)for(const q of sky.bodies){
        const x=q.x-p.x,y=q.y-p.y,d=hypot(x,y)||1
        const kick=1.86*exp(-d/p.w*.69)*p.w/d
        push(q,x*kick,y*kick)
      }
    }
  }
}

// A fast sequence of taps can launch four effects at once. Reserve a
// separate catch for each, without delaying the wishes or navigation.
export function reactionAt(sky){
  let prev=-10
  for(const event of sky.bursts){
    const at=max(event.at+.16,prev+1.07,event.delay||0)
    event.cue=at;prev=at
  }
  return sky.bursts.find(e=>e.cue<=sky.time&&sky.time<e.cue+1.07)
}
export function performanceCue(sky,side){
  if(!sky||sky.reduced)return null
  const event=reactionAt(sky)
  const latest=sky.bodies.some(p=>p.age>=0&&p.age<.405)
  if(latest&&(!event||sky.time-event.cue<.29)){
    const t=min(...sky.bodies.filter(p=>p.age>=0).map(p=>p.age))-(side<0?.035:0)
    return {action:'ears',u:ease(t/.16)*(1-ease((t-.29)/.122))}
  }
  if(!event)return null
  const i=event.i,u=(sky.time-event.cue)/1.07
  if(i===3)return {action:'rosy',u:side>0?u:ease(u)}
  if(i===2||i===0&&side>0)return {action:'catch',u:ease(u*1.18)}
  if(i===1&&side<0)return {action:'watch',u,follow:sin(u*Math.PI)}
  return {action:i===0?'proud':'gaze',u}
}
