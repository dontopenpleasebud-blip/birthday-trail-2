import {icingMemory} from './sharing.js'
import {ease} from './poses.js'

const {sin,PI,min,max,abs}=Math
const clamp=x=>max(-1,min(1,x))
const approach=(x,dest,rate,dt)=>x+(dest-x)*(1-Math.exp(-rate*dt))

// Only transient story events live here. Never retain pointer paths, photos,
// form contents, or any data outside the current page.
export function memory(){
  return {lastInput:0,taps:[0,0],visits:{},petals:0,prints:0,cream:false,mochiCream:false,wiped:false,
    stumbles:0,helped:false,shared:[0,0],lastShared:-Infinity,secret:false}
}
export function wake(s){
  s.friends.lastInput=s.elapsed
}
export function notice(s,kind){
  const m=s.friends
  wake(s)
  if(kind==='flower'||kind==='butterfly')m.petals++
  m.cue={kind,at:s.elapsed,chapter:s.chapter}
}
export function touchBear(s,i){
  const m=s.friends
  notice(s,i?'cocoa':'mochi')
  m.taps[i]++
  const pair=s.chapter==='wish'||s.chapter==='finale'
  if(!pair||s.crossing?.weight>.23||s.farewell)return false
  if(s.cast?.mochi&&!['whisper','hug','help','nestle','sit'].includes(s.cast.mochi.action))return false
  if(s.elapsed-m.lastShared>8||m.place!==s.chapter)m.shared=[0,0]
  m.place=s.chapter
  m.lastShared=s.elapsed
  m.shared[i]++
  if(min(...m.shared)<3)return false
  m.shared=[0,0]
  m.secret=true
  return true
}
export function remember(s,changed){
  const m=s.friends
  if(changed){
    wake(s)
    m.visits[s.chapter]=(m.visits[s.chapter]||0)+1
    m.shared=[0,0]
    m.rescueAt=m.helpAt=null
    if(m.cue?.chapter!==s.chapter)m.cue=null
  }
  if(s.camera?.step==='ready')m.prints=max(m.prints,s.camera.shot||1)
  if(s.phase==='served'&&s.shareTime!=null)icingMemory(m,s.shareTime)
  if(s.phase==='assembling')m.cream=m.mochiCream=m.wiped=false
  if(abs(s.walk)>.045||s.opening||s.goodbye||s.farewell)wake(s)
  if(s.crossing?.weight>.23)m.shared=[0,0]
  if(m.rescueAt!=null&&(s.crossing?.weight>.26||s.farewell))m.rescueAt=null
  if(!s.reduced&&s.chapter==='wish'&&!m.stumbles&&s.sceneAge>.55&&
     !s.farewell&&!(s.crossing?.weight>.1)&&abs(s.walk)<.09){
    m.rescueAt=s.elapsed
    m.stumbles++
  }
  if(!s.reduced&&s.chapter==='finale'&&!m.helped&&!s.crossing&&s.elapsed-m.lastInput>5){
    m.helpAt=s.elapsed
    m.helped=true
  }
  if(s.crossing||abs(s.walk)>.09)m.helpAt=null
  return m.rescueAt==null?2:(s.elapsed-m.rescueAt)/1.58
}

// The two bears react on different beats. A repeat tap changes the response.
// Scripted moments (shutter, candles, whisper, etc.) always have priority.
const responses={
  flower:[['watch','star','cheeks'],['proud','wave','gaze']],
  butterfly:[['watch','gaze','star'],['gaze','watch','listen']],
  mochi:[['tidy','star','rosy','kiss'],['listen','proud','rosy']],
  cocoa:[['cheeks','watch','tidy'],['proud','tidy','rosy','wave']]
}
export function reaction(s,i){
  const m=s.friends,c=m.cue
  if(!c||c.chapter!==s.chapter||s.reduced)return
  const own=c.kind==='cocoa'?1:0
  const t=s.elapsed-c.at-(own===i?0:.28)
  if(t<0||t>2.06)return
  const options=responses[c.kind][i]
  const n=(c.kind==='flower'||c.kind==='butterfly'?m.petals:m.taps[own])-1
  return {action:options[n%options.length],u:t/2.06}
}
export function downtime(seconds,i,paired){
  const t=seconds-11-i*.61
  if(t<=0)return
  if(t<.87)return {action:'sit',u:t/.87}
  if(paired)return {action:'nestle',u:min(1,(t-.87)/1.37)}
  if(t>2.17+i*1.9&&t<4.37+i*1.9)return {action:i?'stretch':'yawn',u:(t-2.17-i*1.9)/2.2}
  if(t>7&&t<9.2)return {action:i?'yawn':'stretch',u:(t-7)/2.2}
  return {action:'sit',u:1}
}

export function expression(s,a,state,dt){
  const i=a.side<0?1:0,t=s.elapsed
  const view=a.look??={x:0,y:0,hx:0,hy:0,left:0,right:0,focus:0,blink:0,heat:0,
    blinkAt:1.28+.87*i,earAt:2.14+1.58*i,glanceAt:0}
  if(s.reduced)return view
  // Each performer keeps a separate clock. A blink shuts more quickly than
  // it releases. Sometimes the next blink follows in a little double beat.
  const blink=t-view.blinkAt
  view.blink=ease(blink/.079)*(1-ease((blink-.096)/.133))
  if(blink>.24){
    const double=!view.double&&Math.random()<.135
    view.double=double
    view.blinkAt=t+(double?.116:1.83+i*.57+Math.random()*3.32)
  }
  const tick=t-view.earAt
  if(tick>.56){
    view.earAt=t+2.5+i+.7*Math.random()+Math.random()*4
    view.ear=Math.random()>.5
  }
  const twitch=tick>0&&tick<.56?sin(PI*tick/.56)*sin(PI*tick/.221):0
  view.left=view.ear?0:twitch
  view.right=view.ear?twitch:0
  const m=s.friends,age=t-(m.cue?.at??-100)
  const ack=age>=0&&age<1.62
  const actor=i?'cocoa':'mochi'
  view.heat=approach(view.heat,ack&&m.cue.kind===actor?.94:0,age<.65?6:3,dt)
  if(t>=view.glanceAt){
    view.glanceAt=t+1.05+Math.random()*(i?3.27:2.08)
    view.gx=a.side*(Math.random()<.63?.76:-.56)
    view.gy=-Math.random()*.9
  }
  let dx=view.gx,dy=view.gy
  const paired=state.action==='whisper'||state.action==='hug'
  if(ack){dx=a.side;dy=-.06}
  if(state.action==='watch'||ack&&m.cue.kind==='butterfly'){dx=a.side*.8;dy=-.96}
  const pointer=s.attention
  if(pointer&&t-pointer.at<2.3){
    dx=clamp((pointer.x-state.x)/(state.width*1.43))
    dy=clamp((pointer.y-state.y+.17*state.width)/(state.width*1.35))
  }
  if(paired){dx=a.side;dy=i?-.29:.16}
  const fixed=['catch','sad','rosy','rescue','help','tidy','dive','jump','shoot','nestle','yawn','shy','ears','secret'].includes(state.action)
  view.focus=approach(view.focus,fixed?0:paired?.33:1,10,dt)
  view.x=approach(view.x,dx,25,dt)
  view.y=approach(view.y,dy,24,dt)
  // Eyes lead, head follows. Keep tracking while a finger is moving.
  view.hx=approach(view.hx,view.x,i?4.7:6.8,dt)
  view.hy=approach(view.hy,view.y,i?4.4:6,dt)
  return view
}
