import {handoff,presentation} from './carving.js'
import {taste,wipeNose} from './sharing.js'
import * as T from 'three'
import {ease} from './poses.js'
const {min,max,PI,sin}=Math
function portion(cake){
  const pivot=new T.Group(),piece=new T.Group()
  for(const part of cake.slices){
    const m=part.clone()
    m.position.x=-.29
    m.position.z=-.69
    m.position.y=part.userData.baseY
    m.scale.setScalar(1)
    m.rotation.set(0,0,0);m.visible=true
    // A late-loading bear can arrive mid-bounce or before the syrup pours.
    m.traverse(child=>{
      if(child.morphTargetInfluences)child.morphTargetInfluences[0]=1
      const rest=child.userData.ripe
      if(rest){
        child.position.y=rest.y
        child.rotation.z=rest.z
        child.scale.fromArray(rest.scale)
        child.visible=true
      }
      if(child.name==='GlazePiece'){child.visible=true;child.morphTargetInfluences[1]=0}
    })
    piece.add(m)
  }
  piece.rotation.y=.78
  pivot.add(piece)
  return pivot
}
export function setTable(cake,bears){
  if(!cake.focus){
    const focus=cake.focus=new T.Group()
    const plate=cake.node.Plate.clone()
    cake.giftPlate=plate
    plate.position.y=0;plate.scale.set(.68,1,.68)
    const hero=portion(cake)
    const base=new T.Group()
    base.position.y=-1.03
    base.add(plate,hero);focus.add(base);cake.root.add(focus)
    focus.visible=false
  }
  for(const o of bears){
    if(o.dish)continue
    const tray=o.dish=new T.Group()
    const saucer=cake.node.Plate.clone()
    saucer.position.y=0;saucer.scale.set(.306,.33,.306)
    tray.add(saucer)
    tray.position.set(0,.744,.696)
    tray.rotation.x=.197
    tray.visible=false
    o.node.Bear.add(tray)
    const bite=o.bite=portion(cake)
    bite.visible=false;tray.add(bite)
  }
}
const start=new T.Vector3(),target=new T.Vector3()
export function passSlices(cake,bears,s){
  for(const o of bears){
    if(!o.dish||!o.bite)continue
    const part=o.bite
    const right=o.name==='cocoa'
    const score=taste(s.shareTime??0,!right)
    const t=ease((s.cutTime-(right?2.59:2.25))/.88)
    part.visible=t>0&&score.plate>0&&['cutting','served'].includes(s.phase)
    if(!part.visible)continue
    // Bake the flight in camera space, then transform back to the
    // moving saucer so the cake stays planted on it after landing.
    target.set(0,-.001,0)
    part.scale.setScalar(.245*(.23+.77*t)*(1-.28*score.bitten))
    const fruit=part.getObjectByName('Berry0')
    if(fruit)fruit.visible=score.bitten<.45
    part.rotation.set(0,(right?-1:1)*(1-t)*2.65,0)
    if(t<1){
      start.set(0,0,0)
      cake.root.localToWorld(start)
      start.y+=sin(t*PI)*min(cake.width*.39,145)
      start.z+=cake.width*.38
      o.dish.worldToLocal(start)
      target.lerpVectors(start,target,t)
    }
    part.position.copy(target)
  }
  if(s.phase==='served'&&s.shareTime>0&&s.cast?.mochi?.action==='taste'&&s.cast.cocoa?.action==='taste')
    wipeNose(bears.find(b=>b.name==='mochi'),bears.find(b=>b.name==='cocoa'),s.shareTime)
}
export function presentSlice(o,cut,s){
  if(!o.focus)return
  // At handoff the loose wedge and its presentation copy have identical
  // world transforms. Only then can the rest of the cake recede.
  const t=ease((cut-handoff)/.83),away=ease((cut-handoff)/.72)
  o.model.scale.setScalar(max(.0001,1-away))
  o.model.position.y=-1.19*(1-away)-.43*away
  o.model.visible=away<.997
  o.focus.visible=cut>=handoff
  if(!o.focus.visible)return
  const {tuck,float}=presentation(s)
  const a=.125,b=.47+.29*Math.cos(a)+.69*sin(a),z=1.105+.69*Math.cos(a)-.29*sin(a)
  o.focus.position.set(b*(1-t),.23*sin(t*PI)-.075*(1-t)+.85*t+float+.70*tuck,z*(1-t)+1.75*t)
  o.focus.rotation.y=(1-t)*(a-.78)+.024*t+float*1.37
  o.focus.rotation.x=-.082*t
  o.focus.scale.setScalar(1+.36*t-.33*tuck)
  const catchPlate=ease((cut-handoff)/.52)
  o.giftPlate.position.y=-.39*(1-catchPlate)
  o.giftPlate.scale.set(.68*catchPlate,.94+.06*catchPlate,.68*catchPlate)
  o.giftPlate.visible=catchPlate>.005
}
