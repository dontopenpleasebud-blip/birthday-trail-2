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
    const t=ease((s.cutTime-(right?2.59:2.25))/.88)
    part.visible=t>0&&['cutting','served'].includes(s.phase)
    if(!part.visible)continue
    // Bake the flight in camera space, then transform back to the
    // moving saucer so the cake stays planted on it after landing.
    target.set(0,-.001,0)
    part.scale.setScalar(.245*(.23+.77*t))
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
}
export function presentSlice(o,cut){
  if(!o.focus)return
  const t=ease((cut-1.87)/1.03),take=ease((cut-2.19)/.26)
  o.model.scale.setScalar(max(.0001,1-t))
  o.model.position.y=-1.19*(1-t)-.43*t
  o.model.visible=t<.997
  o.focus.visible=take>0
  o.focus.position.set(.64*(1-t)+.16*t,.25*sin(t*Math.PI)+.85*t,1.75)
  o.focus.rotation.y=(1-t)*-.63+.024
  o.focus.rotation.x=-.082
  o.focus.scale.setScalar(max(.001,take*(.72+t*.64)))
}
