import * as T from 'three'
import {poses,ease} from './poses.js'
export {poses,ease}
const {sin,cos,PI,abs,max,min}=Math
const clamp=x=>max(0,min(1,x))
const mix=(a,b,u)=>a+(b-a)*u
const src=new T.Vector3(),dst=new T.Vector3()
function reach(arm,dir,x,y,z){
  // Rotate the shoulder towards a paw target, with a little give in the plush.
  src.set(dir*.147,-.274,.168)
  dst.set(x-dir*.356,y-.906,z)
  const length=dst.length()
  arm.scale.setScalar(min(1.58,max(.91,length/.36)))
  arm.quaternion.setFromUnitVectors(src.normalize(),dst.normalize())
}
export function poseBear(o,action,u,clock=0){
  const n=o.node,side=o.name==='mochi'?1:-1
  if(!n.Head)return
  const phase=u*2*PI,b=sin(phase),breath=sin(clock*2+side)
  const sad=action==='sad'?u:0
  const hug=action==='hug'?ease(u):0
  const whisper=action==='whisper'?1:action==='secret'?1-ease(u):0
  const talk=side===1?whisper:0
  const close=hug>.6||(whisper>.8&&side<0&&cos(phase)>.08)
  const idle=action==='idle',go=action==='walk',plate=action==='carry'
  const dive=action==='dive'?u:0
  const up=action==='jump'?sin(PI*u):0
  const clap=action==='clap'?(.5-.5*cos(phase)):0
  let yaw=.28*side+.046*breath,lean=0,sway=-.029*breath
  let lift=.014*breath,headX=-.082+.026*breath,headY=.041*side,headZ=-.078*side+.038*breath
  if(go){
    yaw=side*.68+.10*b
    lift=.021*cos(phase*2);sway=.058*cos(phase)
    headZ=-.043*cos(phase-.28);headY=-side*.12-.041*b
    headX+=.037*sin(phase*2-.49)
  }
  if(sad){headX+=.48*sad;headZ+=.15*side*sad;lean=.11*sad;lift-=.10*sad}
  if(action==='jump'){lift=.36*up;headX-=.16*up;sway=side*.115*b}
  if(dive){lean=dive*1.26;headX=-.27*dive;sway=-side*.75*dive;yaw+=side*.56*dive}
  if(action==='clap'){headX=-.13+.096*clap;lift=.075*clap;yaw=.17*side;sway=.043*side*b}
  if(action==='listen'){headZ=-side*(.20+.035*b);headX=-.19}
  if(plate){yaw=.23*side;headX=.047+.08*b;sway=.014*b}
  if(whisper){
    yaw=mix(yaw,side===1?.92:.014,whisper)
    headY=mix(headY,side===1?.41:.11,whisper)
    headX=mix(headX,side===1?-.29+.077*b:.02+.065*b,whisper)
    headZ=mix(headZ,side===1?-.125:.19,whisper)
    lift+=talk*(.157+.028*b)
    sway=-side*.074*whisper
  }
  if(hug){
    yaw=mix(yaw,side*1.07,hug)
    headY=mix(headY,-side*.66,hug)
    headX=mix(headX,.036+.033*breath,hug)
    headZ=mix(headZ,-side*.13,hug)
    sway=side*.063*hug+.025*sin(clock*2.17)
    lift+=.035*hug
  }
  o.root.rotation.set(lean,yaw,sway,'ZXY')
  o.model.position.y=-1+lift
  n.Head.rotation.set(headX,headY,headZ,'YXZ')
  const blink=clamp(1-abs((clock+.34*side+4.1)%4.1-2.05)*13)
  n.EyeL.scale.y=n.EyeR.scale.y=max(.08,1-blink)
  n.EyeL.visible=n.EyeR.visible=!close
  if(n.Smile){
    n.Smile.visible=sad<.36
    n.Smile.scale.y=talk?1+.32*b:.98
    n.Pout.visible=sad>=.36;n.Pout.scale.setScalar(1)
    n.Lids.visible=close;n.Lids.scale.setScalar(1)
    n.BrowL.rotation.z=.52*sad;n.BrowR.rotation.z=-.52*sad
  }
  for(const d of [-1,1]){
    const arm=n[d===1?'ArmR':'ArmL'],leg=n[d===1?'LegR':'LegL']
    const inside=d===side
    arm.scale.setScalar(1)
    const stride=d*.699*b
    leg.rotation.set(go?stride:up*(.32+d*.33)-.42*dive,.04*d,go?0:d*(.02+.22*up))
    leg.position.y=.464-.036*sad
    if(go){
      // Fit the bottom of the rotated paw ellipsoid to the floor on
      // the supporting side. Only the swinging paw clears the ground.
      const c=cos(stride),f=sin(stride)
      const sole=.285*c+.111*f+Math.hypot(.179*c,.234*f)
      const swing=max(0,-d*cos(phase))
      leg.position.y=sole-lift-.232*d*sin(sway)+.109*swing*swing
    }
    arm.rotation.set(go?-.12-d*.744*sin(phase-.18):-.195+.051*breath,0,d*(.13+.058*breath))
    if(idle)arm.rotation.x-=.066*b
    if(sad)arm.rotation.set(.09*sad,0,-d*.32*sad)
    if(action==='wave'&&inside)arm.rotation.set(-.45,0,d*(2.02+.46*b))
    if(action==='jump')reach(arm,d,d*(.685+.041*up),.78+.454*up,.24+.069*up)
    if(action==='dive')arm.rotation.set(-.76,0,d*(1.25+u))
    if(action==='clap')reach(arm,d,d*mix(.50,.125,clap),.841+.062*clap,.44)
    if(action==='listen'&&inside)reach(arm,d,d*.619,1.21,.15)
    if(plate)reach(arm,d,d*.338,.707,.47)
    if(whisper&&side===1&&!inside)reach(arm,d,-.31,1.13,.522)
    if(whisper&&side===-1&&inside)reach(arm,d,-.57,1.18,.234)
    if(hug){
      // One arm wraps behind the other bear. The camera-side paw
      // stretches across the chest so the embrace is readable in profile.
      const fore=!inside
      reach(arm,d,d*(fore?.39:.44),mix(.58,fore?.724:.878,hug),mix(.20,fore?.61:.52,hug))
    }
  }
  if(o.hat){
    o.hat.visible=o.kitchen
    o.hat.scale.setScalar(ease(o.hatAge/.59))
    o.hat.position.y=.932+.78*(1-ease(o.hatAge/.59))
    if(o.icing)o.icing.visible=plate&&o.fed
  }
  if(o.dish)o.dish.visible=plate
}
export function bear(o,s,t){
  const state=s.cast?.[o.name]||{action:'idle',u:0}
  o.kitchen=s.chapter==='cake'
  o.hatAge=s.age;o.fed=s.phase==='served'
  const previous=o.root.quaternion.clone()
  poseBear(o,state.action,state.u,t)
  if(state.face&&state.action==='walk')o.root.rotation.y*=state.face
  if(!s.reduced&&o.tick!=null){
    const remaining=Math.exp(-14*max(0,t-o.tick))
    o.root.quaternion.slerp(previous,remaining)
  }
  o.tick=t
  if(state.depth)o.root.position.z=state.depth*o.width
  if(o.dish)o.dish.scale.setScalar(state.tray??1)
}

// Project stage marks into the page. Button, shadow, model and lightweight
// frame all move together. Steps follow the distance travelled on screen.
export function choreography(s,buttons,dom){
  const actors=buttons.map((el,i)=>({el,side:i?-1:1,name:el.dataset.art,travel:i*.39}))
  const cast=s.cast={}
  let chapter='',enter=0
  const offset={}
  let k=0
  for(const [name,count] of Object.entries(poses)){offset[name]=k;k+=count}
  const rows=Math.ceil(k/8)
  const box=(el)=>{let a=el.getBoundingClientRect();return [a.left+a.width/2,a.top+a.height/2]}
  return dt=>{
    const w=innerWidth,h=innerHeight,mobile=w<650||w/h<.93
    const now=s.elapsed,sc=s.chapter
    const crossing=s.crossing,blend=crossing?.weight||0
    const changed=chapter!==sc
    if(changed){
      chapter=sc;enter=now
      for(const a of actors){a.from=blend>.95?null:a.end||null}
    }
    const age=s.reduced?99:now-enter
    s.sceneAge=age
    const lock=sc==='lock',wish=sc==='wish',final=sc==='finale',cake=sc==='cake'
    const pair=wish||final
    const anchor=pair?box(wish?dom.secret:dom.embrace):lock?box(dom.lock):null
    const cakeCenter=cake?box(dom.cake):null
    const finishing=s.farewell??0
    const meeting=final?ease((age-1.12)/1.27):ease((age-.15)/1.26)
    const walkTime=final?1.82:wish?1.37:1.04
    const slide=ease(age/walkTime)
    const walking=age<walkTime&&(!final||age>.29)
    for(const a of actors){
      let {el,side,name}=a
      const size=pair?min(w*.34,h*(wish?.18:.165),185):mobile?min(w*(lock?.286:cake?.303:.266),h*(lock?.16:.154)):min(w*.195,h*(cake?.255:.236),262)
      let width=size,x,y
      const margin=mobile?size*.471:clamp((w-620)/1100)*w*.14+size*.63
      const floor=h-size*(mobile?.563:.659)-(mobile?4:10)
      x=side===1?margin:w-margin
      y=floor
      let stageX=x,stageY=y
      if(!mobile&&!pair){
        if(sc==='portrait'){stageX+=side*w*.036;stageY-=h*.107}
        if(sc==='balloons'){stageX-=side*w*.032;stageY-=h*.04}
      }else if(!pair){
        if(sc==='portrait'){stageX+=side*w*.027;stageY-=h*.01}
        if(sc==='balloons')stageY-=h*.043
      }
      if(lock){
        const r=dom.lock.offsetWidth
        const distance=min(w*.5-size*.48,r*.43+size*.61)
        stageX=w*.5-side*distance
        stageY=anchor[1]+r*.29
      }
      if(cake){
        const dist=mobile?w*.37:min(w*.369,dom.cake.offsetWidth*.537+size*.48)
        stageX=w*.5-side*dist
        stageY=mobile?min(floor-4,cakeCenter[1]+dom.cake.offsetWidth*.45):min(floor-9,cakeCenter[1]+h*.122)
      }
      if(pair){
        const gap=final?mix(.47,.209,meeting):mix(.816,.268,meeting)+.037*finishing
        stageX=anchor[0]-side*size*gap
        stageY=anchor[1]+(wish?.148:0)*size
      }
      if(lock&&changed)a.from={x:side===1?-size*.13:w+size*.13,y:stageY+size*.085,width:size}
      if(final&&changed&&!crossing)a.from={x:anchor[0]-side*size*.84,y:anchor[1],width:size*.95}
      if(!a.from)a.from={x:stageX,y:stageY,width:size}
      let travel=slide
      if(final)travel=ease((age-.32)/1.43)
      if(sc==='portrait'&&s.unlockFlight){
        travel=ease(age/.849)
        a.from={x:w*.5-side*size*.21,y:h*.28,width:size*.02}
      }
      x=mix(a.from.x,stageX,travel)
      y=mix(a.from.y,stageY,travel)-sin(PI*travel)*size*(lock?.045:pair?.098:mobile?.56:.41)
      width=mix(a.from.width,size,travel)
      const clock=s.reduced?0:now
      let action='idle',u=clock*.32%1
      let tray=0
      const sad=now-(s.sadAt??-99),success=s.opening
      const cheer=now<s.cheer||now<(s.waves[name]??0)
      if(crossing){
        const scale=min(w*.254,h*.158,170)
        const dx=min(w*.365,scale*.93+crossing.size*.42)
        const target=w*.5-side*dx
        x=mix(x,target,blend)
        y=mix(y,crossing.y+scale*(.07+.106*sin(PI*crossing.progress*2)),blend)
        width=mix(width,scale,blend)
      }
      const takingSteps=!s.reduced&&!lock&&(abs(s.walk)>.085||walking&&a.end&&blend<.28)
      if(takingSteps)a.movingUntil=now+.17
      const settling=!s.reduced&&now<(a.movingUntil||0)
      if(lock&&success>0){
        if(success<.92){action='jump';u=success/.92}
        else{
          action='dive';u=ease((success-.92)/.882)
          x=mix(x,anchor[0],u);y=mix(y,anchor[1],u)-sin(PI*u)*h*.213
          width*=1-.995*u
        }
      }else if(lock&&sad<2.05){
        action='sad';u=ease(sad/.29)*(1-ease((sad-1.56)/.49))
      }else if(blend>.23&&!finishing){
        if(takingSteps||settling)action='walk'
        else{
          // When scrolling pauses, alternate a little wave and a listening pose.
          const beat=(now+(side<0?2.1:0))%4.2
          action=beat<1.22?'wave':'listen'
          u=beat<1.22?beat/1.22*2%1:clock*.62%1
        }
      }else if(wish&&age>1.21){
        action=finishing?'secret':'whisper'
        u=finishing||((clock*.945)%1)
        if(finishing>.65) y-=sin((finishing-.65)/.35*PI)*size*.07
      }else if(final&&age>1.77){
        action='hug';u=ease((age-1.77)/.866)
      }else if(cake&&['ready','dragging','cutting','served'].includes(s.phase)){
        tray=s.reduced?1:ease((now-(s.trayAt??0))/.45)
        action='carry';u=clock*.41%1
      }else if(takingSteps||settling||lock&&walking&&a.end){
        action='walk'
      }else if(cheer&&(!final||age>1.22)){action='wave';u=clock*1.9%1}
      else if(sc==='portrait'&&age%6<4.65){action='clap';u=(clock*2.19+(side<0?.16:0))%1}
      else if(sc==='balloons'||cake&&s.phase==='lit'){action='listen';u=clock*.69%1}
      if(action==='walk'||lock&&action==='idle'){
        const pace=lock?sin(clock*1.17+side*.86)*slide:sin(PI*travel)
        x+=side*pace*size*(lock?(mobile?.074:.143):(1-blend)*(pair?.048:.165))
        if(lock&&age>1.04&&abs(cos(clock*1.17+side*.86))>.73&&!s.reduced){action='walk';u=(clock*1.13)%1}
      }
      if(!pair&&!lock&&!s.reduced)y+=size*.19*s.walk*(1-blend)
      if(!lock&&!s.unlockFlight&&!s.reduced&&a.end&&!finishing){
        // Ease out of the crossing as the next anchor comes into view.
        // Limit screen speed when the pointer reverses or the page jumps.
        const delta=Math.hypot(x-a.end.x,y-a.end.y)
        const follow=min(1-Math.exp(-16*dt),h*1.21*dt/max(1,delta))
        x=mix(a.end.x,x,follow)
        y=mix(a.end.y,y,follow)
        width=mix(a.end.width,width,follow)
      }
      if(!lock&&!s.unlockFlight){
        y=max(.5*width+5,min(h-.49*width-4,y))
        x=max(.408*width,min(w-.408*width,x))
      }
      if(action==='walk'&&!lock){
        // Drive step length with screen distance, easing onto both feet at rest.
        const distance=a.end?Math.hypot(x-a.end.x,y-a.end.y):0
        if(takingSteps)a.travel+=min(.14,dt*.81+distance/max(width,1)*.83)
        else a.travel+=((Math.ceil(a.travel*2-.5)+.5)/2-a.travel)*min(1,dt*21)
        u=a.travel%1
      }else if(action==='walk')u=clock*1.21%1
      if(s.reduced){u=action==='hug'||action==='sad'?1:.5}
      if(action!=='walk'||pair||lock||blend>.2)a.face=1
      else if(a.end&&abs(x-a.end.x)>.36)a.face=(x-a.end.x)*side<0?-1:1
      const face=a.face||1
      a.end={x,y,width}
      cast[name]={action,u,face,tray,x,y,width,depth:pair?(side===1?.03:-.03):lock?.34:0}
      const index=offset[action]+Math.round(u*(poses[action]-1))
      el.style.setProperty('--poseX',((index%8)/7*100)+'%')
      el.style.setProperty('--poseY',(Math.floor(index/8)/(rows-1)*100)+'%')
      el.style.setProperty('--rows',rows)
      el.style.setProperty('--face',String(face))
      el.style.setProperty('--tray',String(tray))
      el.style.width=width+'px'
      el.style.transform='translate3d('+(x-width/2)+'px,'+(y-width/2)+'px,0)'
      if(el.dataset.act!==action)el.dataset.act=action
    }
    // A square hit area from one bear must never steal taps on the other's face.
    for(const a of actors){
      const edge=a.side===1?w*.5-a.end.x:a.end.x-w*.5
      a.el.style.setProperty('--overlap',100*clamp(.5-edge/max(1,a.end.width))+'%')
    }
    dom.pair.dataset.mood=blend>.23?'':wish&&age>1.22&&!finishing?'whisper':final&&age>2.23?'hug':''
    if(sc==='portrait'&&age>1)s.unlockFlight=false
    if(sc!=='portrait'&&!lock)s.unlockFlight=false
  }
}
