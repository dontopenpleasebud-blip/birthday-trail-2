import {taste,tastePose,stripFrames,lastBite} from './sharing.js'
import {performanceCue} from './aerostat.js'
import {photoScore,smallPrint,curtain,prepare} from './photography.js'
import {lockMark} from './lock.js'
import {memory,remember,reaction,downtime,expression} from './personality.js'
import {boothMark,skirtBooth} from './layout.js'
import * as T from 'three'
import {poses,ease,columns} from './poses.js'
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
const still={hx:0,hy:0,x:0,y:0,left:0,right:0}
export function poseBear(o,action,u,clock=0,look=still){
  const n=o.node,side=o.name==='mochi'?1:-1
  if(!n.Head)return
  const phase=u*2*PI,b=sin(phase),breath=sin(clock*(side>0?2.26:1.83)+side+.18*sin(clock*.71+side))
  const sad=action==='sad'?u:0
  const asleep=action==='sleep'
  const settle=asleep?ease((u-.045)/.391):0
  const wrap=asleep?ease((u-.282)/.333):0
  const tuck=asleep?ease((u-.545)/.384):0
  const eyelids=asleep?ease((u-(side>0?.378:.66))/.18):0
  const hug=action==='hug'?ease(u/.59):action==='nestle'?1:0
  const stargaze=action==='hug'?ease((u-.56)/.19)*(1-ease((u-.81)/.19)):0
  const whisper=action==='whisper'?1:action==='secret'?1-ease(u):0
  const talk=side===1?whisper:0
  const cover=action==='ears'?ease(u):0
  const cheeks=action==='cheeks',star=action==='star',shy=action==='shy'
  const shooting=action==='shoot',kiss=action==='kiss',swing=action==='sway'
  const raise=shooting?ease(u):0
  const close=cover>.51||shy&&u>.36||kiss&&u<.65||hug>.6&&stargaze<.35||(whisper>.8&&side<0&&cos(phase)>.08)
  const idle=action==='idle',go=action==='walk',plate=action==='carry'
  const dive=action==='dive'?u:0
  const up=action==='jump'?sin(PI*u):0
  const clap=action==='clap'?(.5-.5*cos(phase)):0
  let yaw=.28*side+.046*breath,lean=0,sway=-.029*breath
  let lift=.014*breath,headX=-.082+.026*breath,headY=.041*side,headZ=-.078*side+.038*breath
  // Larger gestures have a preparation, contact, hold and release. In
  // particular, the catching paw stays in contact as Cocoa finds his feet.
  const together=action==='together',rescue=action==='rescue'
  const dip=rescue?ease((u-.09)/.2)*(1-ease((u-.49)/.35)):0
  const reachOut=rescue?ease((u-.13)/.17)*(1-ease((u-.74)/.23)):0
  const late=rescue?ease((u-.67)/.22):0
  const sit=action==='hug'?ease(u/.49):action==='sit'?ease(u):['yawn','stretch','nestle','whisper','secret','sleep'].includes(action)?1:0
  const arc=sin(PI*u)**2
  const yawn=action==='yawn'?arc:0, stretch=action==='stretch'?arc:0
  const nest=action==='nestle'?ease(u):0
  const blush=action==='rosy'?ease(u/.41)*(1-ease((u-.71)/.29)):side<0?late:0
  const tidy=action==='tidy'?ease(u/.36)*(1-ease((u-.67)/.33)):0
  const watch=action==='watch'?sin(PI*u):0,brag=action==='proud'?sin(PI*u):0
  // Mochi ducks her head while Cocoa lifts a paw to straighten the
  // outside loop. They share a glance after the ribbon springs back.
  const helping=action==='help'
  const duck=helping?ease(u/.29)*(1-ease((u-.68)/.32)):0
  const fix=helping?ease((u-.16)/.25)*(1-ease((u-.61)/.21)):0
  const hauling=action==='haul',peeking=action==='peek',turning=action==='turn'
  const step=go||together||hauling
  if(helping){
    yaw=side*.145
    if(side>0){
      lift-=.145*duck
      headX+=.38*duck
      headZ=-.157-.22*duck
      headY=-.21*duck
      sway=.027*duck
    }else{
      headX-=.21*fix
      headY=-.29
      headZ=.13+.072*fix
      sway=.046*fix
    }
  }
  const weight=cos(phase-.13)
  if(step){
    // Press down just after each heel strike, rotate the pelvis into
    // the next step, and let the head counterbalance a beat behind it.
    yaw=side*(together?.09:.55)+.113*b
    sway=.072*weight
    lift=.033*cos(phase*2-.42)-.012
    headZ=-.057*cos(phase-.36)
    headY=-.069*b+side*(together?.27:-.093)
    headX+=.034*sin(phase*2-.62)
  }
  if(rescue){
    yaw=side*(.19+.21*reachOut)
    if(side<0){
      lift-=.26*dip
      lean=.39*dip
      sway=.27*dip-.09*late
      headX+=.23*dip-.14*reachOut
      headY=-.25*reachOut+.43*late
      headZ=.18*dip-.23*late
    }else{
      lift-=.088*reachOut
      lean=.08*reachOut
      sway=-.149*reachOut+.06*dip
      headX+=.18*reachOut
      headY+=.37*reachOut
      headZ-=.12*reachOut
    }
  }
  if(sit){
    lift-=.218*sit
    lean=-.09*sit
    yaw=side*(.25-.17*nest)
    headX+=.146*sit-.46*yawn-.36*stretch+.068*nest
    headY+=side*(.18*sit-.11*nest)
    headZ+=side*(.13*yawn-.21*nest)
    sway+=side*(.074*yawn-.085*nest)
  }
  if(action==='rosy'){
    headY-=side*.72*blush;headZ+=side*.3*blush
    headX+=.28*blush;sway+=side*.108*blush
    lift-=.064*blush
  }
  if(tidy){
    headX+=(side>0?.366:.214)*tidy
    headZ+=side*.27*tidy+.051*tidy*sin(6*phase)
    yaw-=side*.13*tidy
  }
  // Track the falling gift, rise on one foot, then bring the paw home.
  const catching=action==='catch'
  const reachUp=catching?ease(u/.52):0
  const cradle=catching?ease((u-.56)/.44):0
  const stretchUp=reachUp-.87*cradle
  if(catching){
    headX=-.12-.33*stretchUp+.42*cradle
    headZ=side*(.1-.22*reachUp+.21*cradle)
    yaw=side*(.34+.18*reachUp-.23*cradle)
    lift+=.112*stretchUp-.04*cradle
    sway=-side*.092*stretchUp
  }
  if(watch){
    headY+=side*.42*sin(phase-.3)*watch
    headX-=.391*watch
    sway-=side*.116*watch
    lift+=.062*watch
  }
  if(brag){
    headX-=.215*brag
    headZ+=.17*side*brag
    yaw+=side*.22*brag
    lift+=.082*brag
  }
  if(hauling){
    yaw=-.32+.07*b;lean=-.11+.055*cos(phase*2)
    headX=.13-.12*cos(phase*2-.47)
    headY=-.16;headZ=-.13*cos(phase-.31)
    lift-=.022
  }
  if(action==='offer'){
    yaw=side*(.43+.30*u)
    headX=.154-.312*u
    headY=side*.16
    headZ=-side*(.055+.149*u)
    lean=.06*u
    lift+=.044*u
    sway=-side*.064*u
  }
  if(peeking){
    yaw=.33+.61*u;headY=.44*u
    headX=-.04-.19*u;headZ=-.24*u
    sway=-.215*u;lean=.08*u;lift=.071*u
  }
  if(turning){
    yaw=-.41-.36*u;headY=-.24*u
    headX=.096-.26*u;headZ=.231*u
    sway=.134*u;lean=.12*u;lift=.028*u
  }
  if(sad){headX+=.48*sad;headZ+=.15*side*sad;lean=.11*sad;lift-=.10*sad}
  if(action==='jump'){lift=.36*up;headX-=.16*up;sway=side*.115*b}
  if(dive){lean=dive*1.26;headX=-.27*dive;sway=-side*.75*dive;yaw+=side*.56*dive}
  if(action==='clap'){headX=-.13+.096*clap;lift=.075*clap;yaw=.17*side;sway=.043*side*b}
  if(action==='listen'){headZ=-side*(.20+.035*b);headX=-.19}
  if(plate){yaw=.23*side;headX=.047+.08*b;sway=.014*b}
  if(shooting){
    yaw=-.86-.16*raise
    headY=-.13;headX=.16-.145*raise
    sway=.043*(1-raise);lift+=.05*raise
  }
  // The camera hangs low until Cocoa crouches and lifts it against his chest.
  const scoop=action==='scoop',direct=action==='direct',study=action==='study'
  const bend=scoop?sin(PI*ease(u/.82)):0
  const rise=scoop?ease((u-.37)/.63):1
  const cue=direct?sin(PI*u)**2:0
  const reading=study||action==='lookPrint'
  if(scoop||direct){
    yaw=-.55-.19*rise+.36*cue
    headX=.38*(1-rise)+.22*bend-.13*cue
    headZ=-.12*bend+.17*cue
    lean=.11*bend;lift-=.13*bend
    headY=-.24*cue
  }
  if(reading){
    yaw=side*(.42+.32*u)
    headX=.17+.29*u+.038*sin(clock*4)
    headY=side*.16
    headZ=-side*(.09+.15*u)
    lean=.044*u;sway=-side*.075*u
  }
  if(o.mini){
    o.mini.visible=shooting||scoop||direct
    o.mini.position.set(direct?.088*cue:0,.844+raise*.486-(1-rise)*.482+.12*bend,.662)
    o.mini.rotation.set(-.085*(1-raise),-.16,.16*cue-.134*bend)
    o.mini.scale.setScalar(.229)
  }
  if(cheeks||star||shy){
    const pose=cheeks?.34:star?-.31:.28
    headZ=side*(pose+.068*b)
    headX=shy?.25+.051*b:-.06-.045*b
    yaw=side*(star?.43:shy?.58:.38)
    headY=side*(shy?.25:.29)
    sway=side*(star?-.114:.058)+.025*b
    if(star)lift+=.06+.03*b
  }
  if(cover){
    lift-=.088*cover;headX+=.33*cover;lean=.034*cover
    headZ=side*(.05*cover-.03);sway=.024*sin(u*PI*3)
  }
  if(swing){sway=.132*b;headZ=.14*b;lift=.067*abs(b);yaw+=side*.23*cos(phase)}
  if(kiss){headX=-.147*u;headZ=-.22*side*(1-u);lift=.042*u}
  if(action==='gaze'){headX=-.33+.073*b;headY=side*.47;headZ=-.12*side}
  if(action==='secret'){
    const gaze=ease((u-.31)/.64)
    headX-=.54*gaze
    headY*=1-gaze
    headZ=-.083*side
  }
  if(whisper){
    const nod=side<0?sin(PI*ease((u-.29)/.18))+.58*sin(PI*ease((u-.494)/.13)):0
    yaw=mix(yaw,side===1?.92:.014,whisper)
    headY=mix(headY,side===1?.41:.11,whisper)
    headX=mix(headX,side===1?-.23+.079*sin(phase*3):-.065+.212*nod,whisper)
    headZ=mix(headZ,side===1?-.125:.238+.045*b,whisper)
    lift+=talk*(.157+.028*b)
    sway=-side*(.073+.034*nod)*whisper
  }
  if(hug){
    yaw=mix(yaw,side*(1.07-.22*stargaze),hug)
    headY=mix(headY,-side*(.65-.14*stargaze),hug)
    headX=mix(headX,-.065-.412*stargaze+.045*breath+.107*nest,hug)
    headZ=mix(headZ,-side*(.133+.065*nest),hug)
    sway=-side*.043*hug+.023*sin(clock*1.42)
    lift+=(.038+.037*stargaze)*hug
  }
  n.Head.position.set(0,1.015,0)
  if(asleep){
    // Mochi leans in first. Cocoa turns to her, reaches across, then
    // rests his cheek against her bow. Leave room for slow breathing.
    const mochi=side>0
    const breathe=sin(clock*1.42+(mochi?0:.47))
    yaw=side*(mochi?.64-.21*settle:.72+.245*wrap-.114*tuck)
    lean=-.078+.11*tuck
    headX=mochi?-.13+.225*settle+.08*tuck:-.18+.29*settle+.09*tuck
    headY=mochi?-.33+.06*settle:.35-.09*settle+.55*tuck
    headZ=mochi?-.13-.403*settle+.04*tuck:.09+.22*tuck
    n.Head.position.y+=mochi?-.21*settle-.045*tuck:.039*settle-.057*tuck
    n.Head.position.z+=mochi?.081*settle:-.025*settle
    sway=mochi?.017-.034*settle:.014+.023*tuck
    lift=.012*breathe-.177+(mochi?-.114*settle:.042*settle)
    headX+=.018*breathe
  }
  o.root.rotation.set(lean,yaw,sway,'ZXY')
  o.model.position.y=-1+lift
  n.Head.rotation.set(headX,headY,headZ,'YXZ')
  const resting=helping&&side>0&&fix>.4||nest>.62||yawn>.34||stretch>.6||blush>.74
  const shut=eyelids>.78||close||resting||action==='blink'&&u>.49||look.blink>.86
  const attention=asleep||peeking||hauling||turning?0:(look.focus??0)
  n.Head.rotation.y+=attention*.298*look.hx
  n.Head.rotation.x+=attention*.224*look.hy
  for(const d of [-1,1]){
    const eye=d<0?n.EyeL:n.EyeR
    const dx=attention*(.037*look.x-d*.003)
    eye.position.set(d*.279+dx,.422-.028*attention*look.y,.482-.38*d*dx)
    eye.scale.y=max(.08,1-max(eyelids,look.blink||0))
    eye.visible=!shut
    const ear=d<0?n.EarL:n.EarR
    if(ear)ear.rotation.z=d*(.045*breath+(.17*tidy-.23*sad)-.23*(d<0?look.left:look.right))
  }
  if(n.Ribbon){
    n.Ribbon.rotation.z=(side>0?duck*.32-fix*.33+.18*fix*sin(phase*3):0)+tidy*(side*.26*sin(phase*3-.9)+.154)+.033*breath+(step?.073*sin(phase-.43):0)
    n.Ribbon.rotation.x=tidy*.24
  }
  if(n.Flush){
    const heat=max(blush,shy?.68:0,look.heat||0)
    n.Flush.scale.setScalar(1)
    n.Flush.position.z=.352+.055*heat
    n.Flush.visible=heat>.09
  }
  if(n.Smile){
    n.Smile.visible=sad<.36
    n.Smile.scale.y=talk?1+.32*b:.98+.41*yawn
    n.Pout.visible=sad>=.36;n.Pout.scale.setScalar(1)
    n.Lids.visible=shut;n.Lids.scale.setScalar(1)
    n.BrowL.rotation.z=.52*sad-.17*watch+.25*dip;n.BrowR.rotation.z=-.52*sad+.12*brag-.25*dip
  }
  for(const d of [-1,1]){
    const arm=n[d===1?'ArmR':'ArmL'],leg=n[d===1?'LegR':'LegL']
    const inside=d===side
    arm.scale.setScalar(1)
    arm.position.x=d*.356
    arm.position.z=0
    arm.position.y=.906+.19*cover+.085*raise
    const stride=d*(side===1?.621:.58)*b
    leg.rotation.set(step?stride:up*(.32+d*.33)-.42*dive,.04*d,step?0:d*(.02+.22*up))
    leg.position.y=.464-.036*sad
    if(step){
      // Fit the bottom of the rotated paw ellipsoid to the floor on
      // the supporting side. Only the swinging paw clears the ground.
      const c=cos(stride),f=sin(stride)
      const sole=.285*c+.111*f+Math.hypot(.179*c,.234*f)
      const swing=max(0,-d*cos(phase))
      leg.position.y=sole-lift-.232*d*sin(sway)+.109*swing*swing
    }
    arm.rotation.set(step?-.12-d*.64*sin(phase-.18):-.195+.051*breath,0,d*(.13+.058*breath))
    if(catching){
      if(inside){
        arm.position.y+=.156*stretchUp
        reach(arm,d,d*(.48+.269*stretchUp-.259*cradle),.68+.714*stretchUp+.203*cradle,.25+.047*stretchUp+.319*cradle)
      }else{
        reach(arm,d,d*(.42+.251*stretchUp-.292*cradle),.69+.097*stretchUp+.257*cradle,.244+.297*cradle)
        leg.rotation.x+=.65*stretchUp;leg.position.y+=.048*stretchUp
      }
    }
    if(hauling)reach(arm,d,d*.318,.777+.064*cos(phase*2-.1)-.056*d,.498)
    if(peeking){
      if(inside)reach(arm,d,.49-.035*u,.597+.713*u,.255+.092*u)
      else reach(arm,d,-.49-.206*u,.588+.269*u,.164)
      if(!inside){leg.rotation.x=.72*u;leg.position.y+=.07*u}
    }
    if(action==='offer'){
      if(inside)reach(arm,d,d*(.39+.213*u),.728+.217*u,.391)
      else reach(arm,d,d*(.25-.156*u),.706+.146*u,.508)
    }
    if(turning)reach(arm,d,d*(.32-.14*u),.824+(.226-.129*d)*u,.485+.074*u)
    if(together&&inside)reach(arm,d,d*.765,.81-lift+.026*cos(2*phase),.235)
    if(rescue){
      leg.position.y+=side>0?.083*reachOut:.125*dip
      if(inside)reach(arm,d,d*(.489+.221*reachOut),.633+(.26-.19*dip)*reachOut-lift,.268)
      else if(side<0){
        reach(arm,d,.573+.14*dip,.617+.582*dip,.245)
        leg.rotation.x=.81*dip;leg.position.y+=.086*dip
      }else arm.rotation.z-=.77*reachOut
    }
    if(sit){
      leg.rotation.x=-1.29*sit
      leg.rotation.y=d*.354*sit
      leg.position.y-=.043*sit
      reach(arm,d,d*(.542+.086*stretch),.612+.811*stretch,.302-.135*stretch)
      if(yawn&&inside)reach(arm,d,d*(.542-.413*yawn),.612+.481*yawn,.302+.261*yawn)
      if(nest&&inside)reach(arm,d,d*.568,.625+nest*.166,.443)
    }
    if(action==='rosy')reach(arm,d,d*(.489-.193*blush),.632+.507*blush,.23+.235*blush)
    if(action==='tidy'&&inside){
      if(side>0){
        // Tilt her forehead down to meet the paw. Slide the plush shoulder
        // forward while reaching so the paw clears the cheek.
        arm.position.y+=.256*tidy
        arm.position.z+=.298*tidy
        reach(arm,d,.496-.041*tidy,.607+(.83+.037*sin(phase*3))*tidy,.168+.139*tidy)
      }else reach(arm,d,-.504+.38*tidy,.632+.328*tidy,.17+.334*tidy)
    }
    if(helping&&inside){
      if(side<0){
        arm.position.y+=.086*fix
        arm.position.z+=.392*fix
        reach(arm,d,-.535-.184*fix,.653+.664*fix,.225+.122*fix)
      }else reach(arm,d,.524-.29*duck,.631+.416*duck,.175+.29*duck)
    }
    if(watch&&inside)reach(arm,d,d*(.497+.153*watch),.621+.727*watch,.201+.1*watch)
    if(brag)reach(arm,d,d*(.498+.115*brag),.628+brag*(inside?.443:.161),.217+.164*brag)
    if(idle)arm.rotation.x-=.066*b
    if(sad)arm.rotation.set(.09*sad,0,-d*.32*sad)
    if(action==='wave'&&inside)arm.rotation.set(-.45,0,d*(2.02+.46*b))
    if(action==='jump')reach(arm,d,d*(.685+.041*up),.78+.454*up,.24+.069*up)
    if(action==='dive')arm.rotation.set(-.76,0,d*(1.25+u))
    if(action==='clap')reach(arm,d,d*mix(.50,.125,clap),.841+.062*clap,.44)
    if(action==='listen'&&inside)reach(arm,d,d*.619,1.21,.15)
    if(scoop)reach(arm,d,d*.322,.523+.305*rise-.082*bend,.484)
    if(direct){
      if(inside)reach(arm,d,-.31-.49*cue,.83+.36*cue+.12*cue*sin(phase*2),.55-.34*cue)
      else reach(arm,d,.359+.083*cue,.83,.596)
    }
    if(reading){
      if(inside)reach(arm,d,d*(.44+.17*u),.779+.108*u,.401)
      else if(study)reach(arm,d,.16,.753,.499)
      else arm.rotation.z=d*(.26+u*.34)
    }
    if(shooting)reach(arm,d,d*.366,.83+.382*raise,.582)
    if(cover){
      reach(arm,d,d*(.51+.042*cover),.64+.91*cover,.19+.03*cover)
      arm.scale.multiplyScalar(1+.096*cover)
    }
    if(cheeks)reach(arm,d,d*.348,1.17+.045*b,.415)
    if(star){
      if(inside)reach(arm,d,d*.68,1.32+.048*b,.224)
      else{reach(arm,d,d*.698,.928+.042*b,.216);leg.rotation.x=.874+.141*b;leg.position.y+=.081}
    }
    if(shy)reach(arm,d,d*.206,1.104+.042*b,.463)
    if(swing){
      reach(arm,d,d*.65,.826+d*.252*b,.206)
      leg.position.y+=.069*max(0,d*b)
    }
    if(kiss&&inside)reach(arm,d,d*(.144+.437*u),1.126+.161*u,.457-.118*u)
    if(action==='gaze'&&inside)reach(arm,d,d*.689,1.286+.067*b,.187)
    if(plate)reach(arm,d,d*.338,.707,.47)
    if(whisper&&side===1&&!inside)reach(arm,d,-.31,1.13,.522)
    if(whisper&&side===-1&&inside)reach(arm,d,-.57,1.18,.234)
    if(asleep){
      if(side<0&&!inside){
        const arc=sin(PI*wrap)
        arm.position.z=.08+.49*wrap
        arm.position.y+=.015*wrap
        reach(arm,d,.33-.176*wrap,.69-.006*wrap+.16*arc,.49-.061*wrap)
      }else if(inside){
        reach(arm,d,d*.53,.78+.164*settle,.53)
      }else reach(arm,d,-.27+.137*settle,.742-.068*tuck,.555)
    }
    if(hug){
      // One arm wraps behind the other bear. The camera-side paw
      // stretches across the chest so the embrace is readable in profile.
      const fore=!inside
      arm.position.z=.084*hug
      const pawY=fore?(side>0?.925:.73):.95
      reach(arm,d,d*(fore?.185:.49),mix(.58,pawY,hug),mix(.2,fore?.564:.51,hug))
    }
  }
  if(o.hat){
    o.hat.visible=o.kitchen
    o.hat.scale.setScalar(ease(o.hatAge/.59))
    o.hat.position.y=.932+.78*(1-ease(o.hatAge/.59))
    if(o.icing)o.icing.visible=o.fed
  }
  if(o.dish){
    o.dish.visible=plate
    o.dish.position.set(0,.744,.696)
    o.dish.rotation.x=.197
  }
  if(action==='taste')tastePose(o,u*lastBite,clock)
}
export function bear(o,s,t){
  const state=s.cast?.[o.name]||{action:'idle',u:0}
  o.kitchen=s.chapter==='cake'
  o.hatAge=s.age;o.fed=o.name==='mochi'?s.friends?.mochiCream:s.friends?.cream
  if(o.icing){
    const amount=state.action==='taste'?taste(state.u*lastBite,o.name==='mochi').cream:1
    o.icing.scale.setScalar(max(.001,amount))
  }
  o.inverse??=new T.Quaternion()
  const previous=o.inverse.copy(o.root.quaternion)
  // Carry the last pose across a change of gesture, then release the joints
  // into the live rig. Keep the legs planted during a walking stride.
  if(o.lastAct!==state.action){
    o.transition=null
    if(o.lastAct&&!s.reduced&&state.action!=='dive'){
      const parts=['Head','ArmL','ArmR','LegL','LegR'].map(key=>{
        const joint=o.node[key]
        return {joint,q:joint.quaternion.clone(),y:joint.position.y,z:joint.position.z,size:joint.scale.x}
      })
      o.transition={parts,start:t,lift:o.model.position.y,
        duration:state.action==='ears'?.065:['shoot','walk','together'].includes(state.action)?.14:
          ['sit','nestle','yawn','stretch'].includes(o.lastAct)?.43:.26}
    }
    o.lastAct=state.action
  }
  poseBear(o,state.action,state.u,t,state.look)
  if(o.transition){
    const {parts,start,duration}=o.transition
    const blend=ease((t-start)/duration)
    o.model.position.y=mix(o.transition.lift,o.model.position.y,blend)
    if(blend>=1)o.transition=null
    else for(const {joint,q,y,z,size} of parts){
      joint.quaternion.slerp(q,1-blend)
      joint.position.y=mix(y,joint.position.y,blend)
      joint.position.z=mix(z,joint.position.z,blend)
      joint.scale.setScalar(mix(size,joint.scale.x,blend))
    }
  }
  if(state.face&&state.action==='walk')o.root.rotation.y*=state.face
  if(!s.reduced&&o.tick!=null){
    const remaining=Math.exp(-14*max(0,t-o.tick))
    o.root.quaternion.slerp(previous,remaining)
  }
  o.tick=t
  if(state.depth)o.root.position.z=state.depth*o.width
  // IK after the torso has settled, so the inside paws still meet when
  // the heads and shoulders are counter-rotating on opposite steps.
  if(state.contact){
    const d=o.name==='mochi'?1:-1
    const {dx,dy,amount}=state.contact
    const arm=d===1?o.node.ArmR:o.node.ArmL
    const start=o.holdQ??=new T.Quaternion()
    start.copy(arm.quaternion)
    const size=arm.scale.x
    const local=o.holdV??=new T.Vector3()
    local.set(dx,dy,.282-(state.depth||0)*2.42).applyQuaternion(o.inverse.copy(o.root.quaternion).invert())
    reach(arm,d,local.x,local.y-o.model.position.y,local.z)
    arm.quaternion.slerp(start,1-amount)
    arm.scale.setScalar(mix(size,arm.scale.x,amount))
  }
  if(o.dish&&state.action!=='taste')o.dish.scale.setScalar(state.tray??1)
}

// Draw without replacement and stagger the two performers. A cue lasts for a
// whole gesture, so the frame rate never changes which action we pick.
const routines={
  portrait:['clap','kiss','star','sway','wave','cheeks'],
  balloons:['gaze','listen','sway','cheeks'],
  cake:['gaze','clap','listen','cheeks'],
  lit:['listen','shy','gaze'],
  happy:['wave','star','kiss','clap']
}
function nextGesture(a,scene,now,other){
  if(a.routine!==scene||!a.bag.length){
    a.routine=scene
    const extra=a.side===1?['tidy','watch','rosy']:['proud','listen','tidy']
    a.bag=[...new Set([...routines[scene],...extra])]
  }
  let choices=a.bag.filter(g=>g!==a.gesture&&g!==other)
  if(!choices.length)choices=a.bag.filter(g=>g!==a.gesture)
  if(!choices.length)choices=a.bag
  const act=choices[Math.floor(Math.random()*choices.length)]
  a.bag.splice(a.bag.indexOf(act),1)
  a.gesture=act
  a.since=now
  a.span=scene==='happy'?1.38:2.15+Math.random()*1.45
}
function phaseFor(a,now){
  const elapsed=now-a.since
  if(['watch','rosy','tidy','proud'].includes(a.gesture))return clamp(elapsed/a.span)
  if(a.gesture==='kiss')return ease(elapsed/.96)
  if(a.gesture==='shy')return ease(elapsed/.76)
  return elapsed*(a.gesture==='clap'?2.16:a.gesture==='wave'?1.35:.61)%1
}

// Project stage marks into the page. Button, shadow, model and lightweight
// frame all move together. Steps follow the distance travelled on screen.
export function choreography(s,buttons,dom){
  const actors=buttons.map((el,i)=>({el,side:i?-1:1,name:el.dataset.art,travel:i*.39}))
  const cast=s.cast={}
  const friends=s.friends??=memory()
  let chapter='',enter=0,settled=0
  const offset={}
  let k=0
  for(const [name,count] of Object.entries(poses)){offset[name]=k;k+=count}
  const rows=Math.ceil(k/columns)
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
    const stumble=remember(s,changed)
    const rescue=stumble>=0&&stumble<=1
    const stillFor=now-friends.lastInput
    const help=(now-(friends.helpAt??-100))/2.87
    const helping=help>=0&&help<1
    const space=ease(help/.24)*(1-ease((help-.82)/.18))
    const crossingTogether=crossing&&crossing.index>=2
    const lock=sc==='lock',wish=sc==='wish',final=sc==='finale',cake=sc==='cake'
    const pair=wish||final
    const bedtime=final&&s.goodnight!=null
    const anchor=pair?box(wish?dom.secret:dom.embrace):lock?box(dom.lock):null
    const rect=['portrait','snapshot','balloons'].includes(sc)?dom.booth?.getBoundingClientRect():null
    const wishes=sc==='balloons'&&s.sky&&dom.wishStage?.getBoundingClientRect()
    const garden=sc==='portrait'&&dom.garden?.getBoundingClientRect()
    const give=garden&&(s.reduced||age>3.06&&age<10.65)&&blend<.23
    const walkIn=ease((age-3.08)/2.96)
    const handOver=s.reduced?.74:ease((age-6.07)/1.72)
    const effort=sin(PI*walkIn)*sin(walkIn*PI*7)
    const row=rect&&dom.photoStage?.getBoundingClientRect()
    const booth=sc==='snapshot'&&rect?boothMark(rect,w,h):null
    if(row?.height&&booth){
      booth.size=min(w*.305,row.height*.91,166)
      booth.y=row.top+row.height/2
    }
    const resting=booth&&age>1.2&&blend<.03&&abs(s.walk)<.09
    settled=s.reduced?Number(!!resting):clamp(settled+dt*(resting?2.45:-4.6))
    const camera=s.camera||{step:'idle',shot:0}
    const focusing=booth&&(camera.step==='focus'||camera.step==='printing'||camera.step==='ready'&&camera.t<curtain)
    const bench=wish&&dom.secret?.id==='secret'?dom.secret.getBoundingClientRect():null
    const cakeCenter=cake?box(dom.cake):null
    const sharing=cake&&s.phase==='served'&&s.shareTime!=null
    const together=sharing?taste(s.shareTime,true).gather:0
    const finishing=s.farewell??0
    const meeting=final?ease((age-1.12)/1.27):ease((age-.15)/1.26)
    const walkTime=final?1.82:wish?1.37:1.04
    const slide=ease(age/(wish&&(!friends.stumbles||rescue)?.91:walkTime))
    const walking=age<walkTime&&(!final||age>.29)
    for(const a of actors){
      let {el,side,name}=a
      let size=wishes?min(w*.247,wishes.height*.94,156):garden?min(w*.294,garden.height*1.08,168):booth?booth.size:pair?min(w*.34,h*(wish?.18:.165),185):mobile?min(w*(lock?.286:cake?.303:.266),h*(lock?.16:.154)):min(w*.195,h*(cake?.255:.236),262)
      if(bench?.width)size=bench.width*.374
      let width=size,x,y
      if(changed){a.routine=null;a.movingUntil=0}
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
      const score=booth&&photoScore(camera,side,s.reduced)
      if(booth){
        stageX=rect.left+rect.width*.5-side*(row?.height?score.distance*size:booth.offset)
        stageY=booth.y
      }
      if(cake){
        const dist=mobile?w*.37:min(w*.369,dom.cake.offsetWidth*.537+size*.48)
        stageX=w*.5-side*dist
        stageY=mobile?min(floor-4,cakeCenter[1]+dom.cake.offsetWidth*.45):min(floor-9,cakeCenter[1]+h*.122)
        if(sharing){
          size=mix(size,min(dom.cake.offsetWidth*.344,w*.336),together)
          stageX=mix(stageX,cakeCenter[0]-side*.293*size,together)
          stageY=mix(stageY,cakeCenter[1]+dom.cake.offsetWidth*.315,together)
        }
      }
      if(pair){
        const embrace=mix(.47,.236,meeting)
        let gap=mix(.816,.268,meeting)+.037*finishing
        if(final)gap=bedtime?.296-.015*ease(s.goodnight/.35):mix(embrace,.315,space)
        else if(rescue||!friends.stumbles&&!finishing&&!s.reduced)gap=.305
        stageX=anchor[0]-side*size*gap
        stageY=bench?.width?bench.top+bench.width*.198:anchor[1]+(wish?.148:0)*size
      }
      if(garden){
        const approach=side<0?walkIn:ease((age-4.52)/1.67)
        const start=min(w*.5-size*.46,size*(side<0?1.51:.82))
        const space=mix(start,size*.417,approach)+size*.18*ease((age-10.65)/1.1)
        stageX=w*.5-side*space
        stageY=garden.top+garden.height*.49+(side<0?size*.048*effort:0)
      }
      const response=sc==='balloons'&&performanceCue(s.sky,side)
      if(wishes){
        const r=wishes
        const spacing=min(w*.5-size*.53,size*1.65)
        stageX=w*.5-side*spacing
        stageY=r.top+r.height*.52
        if(response?.follow){
          const control=dom.wishStage.querySelector('button:not([hidden])')
          const clearance=spacing-size*.5-(control?.offsetWidth||150)*.5-5
          stageX-=min(size*.46,max(0,clearance))*response.follow
          stageY-=size*.08*response.follow
        }
      }
      if(lock&&changed)a.from={x:side===1?-size*.13:w+size*.13,y:stageY+size*.085,width:size}
      if(final&&changed&&!crossing)a.from={x:anchor[0]-side*size*.84,y:anchor[1],width:size*.95}
      if(!a.from)a.from={x:stageX,y:stageY,width:size}
      let travel=slide
      if(final)travel=ease((age-.32)/1.43)
      if(sc==='portrait'&&s.unlockFlight){
        travel=ease(age/.849)
        a.from={x:stageX-side*size*.48,y:stageY+size*.48,width:size*.65}
      }
      x=mix(a.from.x,stageX,travel)
      y=mix(a.from.y,stageY,travel)-sin(PI*travel)*size*(lock?.045:s.unlockFlight?.11:pair?.098:mobile?.56:.41)
      width=mix(a.from.width,size,travel)
      const clock=s.reduced?0:now
      let action='idle',u=clock*.32%1
      let tray=0
      const sad=now-(s.sadAt??-99),success=s.opening
      const cheer=now<s.cheer
      if(crossing){
        const scale=min(w*.254,h*.158,170)
        const dx=min(w*.365,scale*.93+crossing.size*.42)
        const target=w*.5-side*(crossingTogether?scale*.308:dx)
        x=mix(x,target,blend)
        y=mix(y,crossing.y+scale*(.07+.106*sin(PI*crossing.progress*2)),blend)
        width=mix(width,scale,blend)
      }
      const takingSteps=!s.reduced&&!lock&&(abs(s.walk)>.085||walking&&a.end&&blend<.28)
      if(takingSteps)a.movingUntil=now+.17
      const settling=!s.reduced&&now<(a.movingUntil||0)
      if(lock&&s.lockCue){
        const c=s.lockCue
        const mark=lockMark(c,side,w,anchor,dom.lock.offsetWidth,size,success)
        x=mark.x;y=mark.y;width=mark.width
        if(success>0){
          if(success>=2.55){action='dive';u=ease((success-2.55)/.86)}
          else if(success>=1.86){action='jump';u=clamp((success-1.86)/.69)}
          else if(side<0){action='turn';u=c.reach*(1-.23*c.turn)}
          else{action='listen';u=success*.51}
        }else if(sad<2.05){
          action='sad';u=ease(sad/.29)*(1-ease((sad-1.56)/.49))
        }else if(c.walk<1){
          action=side>0?'walk':'haul';u=(c.walk*(side>0?2.32:1.75))%1
        }else if(side>0&&c.peek>0){
          action='peek';u=c.peek
        }else if(side<0){
          action='turn';u=s.reduced?.15:.13+.105*sin(clock*1.89)
        }
      }else if(blend>.23&&!finishing){
        if(takingSteps||settling)action=crossingTogether&&blend>.86?'together':'walk'
        else{
          // When scrolling pauses, alternate a little wave and a listening pose.
          const beat=(now+(side<0?2.1:0))%4.2
          action=beat<1.22?'wave':'listen'
          u=beat<1.22?beat/1.22*2%1:clock*.62%1
        }
      }else if(bedtime){
        action='sleep';u=s.goodnight
      }else if(rescue){
        action='rescue';u=stumble
      }else if(wish&&age>1.21){
        action=finishing?'secret':'whisper'
        u=finishing||((clock*.236)%1)
        if(finishing>.65) y-=sin((finishing-.65)/.35*PI)*size*.07
      }else if(helping){
        action='help';u=help
      }else if(final&&age>1.77){
        action='hug'
        // Settle into the hug, then alternate a skyward glance and a squeeze.
        const glance=(age-3.65-(side>0?0:.36))
        u=glance<=0?ease((age-1.77)/1.72):1-.25*(.5-.5*cos(glance*1.15))
      }else if(sharing){
        action='taste';u=clamp(s.shareTime/lastBite)
        tray=taste(s.shareTime,side>0).plate
      }else if(cake&&['ready','dragging','cutting','served'].includes(s.phase)){
        tray=s.reduced?1:ease((now-(s.trayAt??0))/.45)
        action='carry';u=clock*.41%1
      }else if(response){
        action=response.action;u=response.u
      }else if(sc==='balloons'&&!s.sky&&now-s.popTime<1.01){
        const since=now-s.popTime-(side===1?0:.052)
        action='ears'
        u=ease(since/.136)*(1-ease((since-(side===1?.54:.45))/.408))
      }else if(booth&&(focusing||camera.prep>.38&&camera.prep<prepare||!takingSteps&&!settling)){
        action=score.action
        u=score.u
        if(side<0)el.style.setProperty('--snap',String(camera.flash||0))
      }else if(give&&side<0&&age<6.04){
        action='haul';u=(walkIn*3.5)%1
      }else if(give&&side>0&&age<6.22){
        action='watch';u=ease((age-3.12)/1.3)*(.87+.13*cos(clock*4))
      }else if(give&&side<0&&age>=8.16&&!s.reduced){
        action='rosy';u=ease((age-8.16)/.73)*(1-ease((age-10.13)/.52))
      }else if(give){
        action='offer'
        u=side<0?ease((age-6.04)/.86)*(1-ease((age-7.6)/.56)):ease((age-6.22)/1.11)*(1-.71*ease((age-7.67)/.86))
      }else if(takingSteps||settling||lock&&walking&&a.end){
        action='walk'
      }else if(sc==='portrait'&&age<3.06&&!cheer){
        action='clap';u=(clock*2.19+(side<0?.16:0))%1
      }else if(!pair&&(cheer||cake||sc==='balloons'||sc==='portrait')){
        const routine=cheer?'happy':cake&&s.phase==='lit'?'lit':sc
        if(a.routine!==routine||!s.reduced&&now>=a.since+a.span)
          nextGesture(a,routine,now,actors[side===1?1:0].gesture)
        action=a.gesture
        u=phaseFor(a,now)
      }
      const available=!bedtime&&!response&&!give&&!s.reduced&&!success&&sad>=2.05&&!finishing&&!focusing&&!rescue&&
        !(cake&&s.phase!=='lit')&&!(booth&&camera.step==='printing')&&
        action!=='ears'&&action!=='walk'&&action!=='together'&&action!=='dive'
      if(available&&(!lock||s.lockCue?.ready===1)){
        const i=side===1?0:1
        const cue=!pair&&!booth&&!crossing&&!(lock&&side<0)?reaction(s,i):null
        const rest=!wish&&!cheer&&!(lock&&side<0)?downtime(stillFor,i,final&&!crossing):null
        if(cue||rest&&!(final&&rest.action==='sit'))({action,u}=cue||rest)
      }
      if(!lock&&action==='walk'&&!booth){
        x+=side*sin(PI*travel)*size*(1-blend)*(pair?.048:.165)
      }
      if(!pair&&!lock&&!s.reduced&&!booth)y+=size*.19*s.walk*(1-blend)
      if(!lock&&!s.unlockFlight&&!s.reduced&&a.end&&!finishing){
        // Ease out of the crossing as the next anchor comes into view.
        // Limit screen speed when the pointer reverses or the page jumps.
        const delta=Math.hypot(x-a.end.x,y-a.end.y)
        const byBooth=rect&&rect.top<h&&rect.top+rect.width*1.2>0
        const follow=min(1-Math.exp(-16*dt),h*(byBooth?.87:1.21)*dt/max(1,delta))
        x=mix(a.end.x,x,follow)
        y=mix(a.end.y,y,follow)
        width=mix(a.end.width,width,follow)
      }
      if(!lock&&!s.unlockFlight){
        y=max(.5*width+5,min(h-.49*width-4,y))
        x=max(.408*width,min(w-.408*width,x))
      }
      if(rect){
        if(booth&&settled>0){
          const follow=max(-h*dt,min(h*dt,booth.y-y))
          y=max(width*.5+5,min(h-width*.5-5,y+follow*ease(settled)))
        }
        const route=skirtBooth(rect,w,h,side,x,y,width,ease(settled),row)
        x=route.x;y=route.y;width=route.width
      }
      if((action==='walk'||action==='together')&&!lock&&!(booth&&focusing&&blend<.23)){
        // Drive step length with screen distance, easing onto both feet at rest.
        const distance=a.end?Math.hypot(x-a.end.x,y-a.end.y):0
        if(takingSteps)a.travel+=min(dt*(side===1?2.06:1.98),dt*.34+distance/max(width,1)*1.32)
        else a.travel+=((Math.ceil(a.travel*2-.5)+.5)/2-a.travel)*min(1,dt*21)
        u=a.travel%1
      }
      if(s.reduced&&action!=='taste'){u=['sleep','hug','sad','shoot','ears'].includes(action)?1:.5}
      if(action!=='walk'||pair||lock||blend>.2)a.face=1
      else if(a.end&&abs(x-a.end.x)>.36)a.face=(x-a.end.x)*side<0?-1:1
      const face=a.face||1
      a.end={x,y,width}
      cast[name]={action,u,face,tray,x,y,width,depth:pair?(side===1?.03:-.03)*(1-space):lock?1.12-(side<0?.6*(s.lockCue?.reach||0):0):0}
      const view=expression(s,a,cast[name],dt)
      cast[name].look=view
      const blink=view.blink>.38&&action==='idle'
      const sprite=blink?'blink':action
      const tasting=sprite==='taste'
      const cuddling=action==='hug'||action==='nestle'
      const telling=action==='whisper'||action==='secret'||cuddling
      const index=action==='sleep'?Math.round(19*u):cuddling?(action==='hug'?20+Math.round(9*u):30+Math.round(4*u)):telling?(action==='secret'?13+Math.round(6*u):Math.round(12*u)):tasting?Math.round(u*(stripFrames-1)):offset[sprite]+Math.round((blink?view.blink:u)*(poses[sprite]-1))
      const cream=(side>0?friends.mochiCream:friends.cream)?'yes':'no'
      if(el.dataset.cream!==cream)el.dataset.cream=cream
      if(!el.classList?.contains('live')){
        const lean=action==='idle'||action==='sit'?view.hx*view.focus*-4:0
        el.style.setProperty('--tiltHead',lean+'deg')
      }
      const cols=action==='sleep'?5:telling?5:tasting?8:columns
      const height=action==='sleep'?4:telling?7:tasting?stripFrames/8:rows
      el.style.setProperty('--poseX',((index%cols)/(cols-1)*100)+'%')
      el.style.setProperty('--poseY',(Math.floor(index/cols)/(height-1)*100)+'%')
      el.style.setProperty('--rows',height)
      el.style.setProperty('--face',String(face))
      el.style.setProperty('--tray',String(tray))
      el.style.width=width+'px'
      el.style.transform='translate3d('+(x-width/2)+'px,'+(y-width/2)+'px,0)'
      if(el.dataset.act!==action)el.dataset.act=action
    }
    if(dom.print){
      const show=booth&&blend<.05&&camera.step==='printing'&&camera.t>1.48&&camera.t<4.1&&!camera.failed
      dom.print.hidden=!show
      if(show){
        const p=smallPrint(camera,cast.mochi,cast.cocoa)
        dom.print.style.width=p.width+'px'
        dom.print.style.transform='translate3d('+p.x+'px,'+p.y+'px,0) translate(-50%,-50%) rotate('+p.angle+'rad)'
      }
    }
    s.gift=null
    if(give){
      // Track the two actual paws even when scroll damping moves the actors.
      s.gift=giftMark(cast,age,handOver,effort,blend,s.reduced)
    }
    linkPaws(cast,stumble)
    // A square hit area from one bear must never steal taps on the other's face.
    for(const a of actors){
      const edge=a.side===1?w*.5-a.end.x:a.end.x-w*.5
      a.el.style.setProperty('--overlap',100*clamp(.5-edge/max(1,a.end.width))+'%')
    }
    dom.pair.dataset.mood=blend>.23?'':bedtime?'sleep':wish&&!rescue&&age>1.22&&!finishing?'whisper':final&&age>2.23?'hug':''
    if(sc==='portrait'&&age>1)s.unlockFlight=false
    if(sc!=='portrait'&&!lock)s.unlockFlight=false
  }
}

export function giftMark(cast,age,handOver,effort,blend,reduced){
  const {cocoa:c,mochi:m}=cast
  const size=c.width,arc=sin(handOver*PI)
  const amount=reduced?1:ease((age-3.06)/.53)*(1-ease((age-9.88)/.77))*(1-ease(blend/.23))
  return {size:size*.525*amount,x:mix(c.x-size*.264,m.x+size*.264,handOver),
    y:mix(c.y,m.y,handOver)+size*(.165-.079*arc-.02*effort),
    angle:-.49+.97*handOver+.153*effort}
}

export function linkPaws(cast,stumble){
  const rescue=cast.mochi.action==='rescue'
  const left=cast.mochi,right=cast.cocoa
  if(left.action===right.action&&['together','rescue'].includes(left.action)){
    const contact=left.action==='together'?1:ease((stumble-.14)/.2)*(1-ease((stumble-.74)/.21))
    const mx=(left.x+right.x)/2,my=(left.y+right.y)/2+left.width*(.072+(rescue?.069*sin(PI*stumble):.017*cos(left.u*4*PI)))
    for(const actor of [left,right]){
      const dx=(mx-actor.x)*2.42/actor.width
      const dy=(actor.y-my)*2.42/actor.width
      actor.contact={dx,dy,amount:contact*ease((.95-abs(dx))/.14)}
    }
  }
}
