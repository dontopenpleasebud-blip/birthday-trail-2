import * as T from 'three'
import {ease} from './poses.js'
const {sin,PI,min,max}=Math
const band=(t,start,inTime,stop,outTime)=>ease((t-start)/inTime)*(1-ease((t-stop)/outTime))
export const lastBite=6.72
export const stripFrames=48
// Measured from the second slice reaching its plate. The pair take turns,
// then Mochi dabs her own nose before she reaches across to Cocoa.
export function taste(t,mochi){
  const u=t-(mochi?0:.47)
  const raise=band(u,.15,.53,.97,.42)
  const chew=band(u,.78,.18,1.55,.31)
  const gather=ease((t-2.49)/1.21)
  const walk=sin(gather*PI)
  const dab=mochi?band(t,1.81,.31,2.27,.28):0
  const wipe=band(t,3.78,.39,4.85,.46)
  const turn=band(t,mochi?2.22:2.61,.76,5.02,.71)
  const shy=band(t,mochi?5.22:5,.59,6.13,.8)
  const bitten=ease((u-.73)/.21)
  const clean=mochi?2.22:4.77
  const cream=ease((u-.68)/.12)*(1-ease((t-clean+.16)/.16))
  const plate=1-ease((u-1.47)/.39)
  return {u,raise,chew,gather,walk,dab,wipe,turn,shy,bitten,cream,plate}
}
export function icingMemory(friends,t){
  if(t>=.68)friends.mochiCream=t<2.22
  if(t>=1.15)friends.cream=t<4.77
  if(t>=4.77)friends.wiped=true
}
export function tastePose(o,t,clock){
  const mochi=o.name==='mochi',side=mochi?1:-1
  const n=o.node,{u,raise,chew,gather,walk,dab,wipe,turn,shy,plate}=taste(t,mochi)
  const breath=sin(clock*2.26+side),step=sin(PI*gather*7)*walk
  const munch=sin(13*u)*chew,delight=band(u,.86,.23,1.35,.46)
  o.root.rotation.set(.035*raise,side*(.23+.35*walk-.07*wipe-.31*shy),
    side*(-.036*turn+.076*shy)+.058*step+.016*breath,'ZXY')
  o.model.position.y=-1+.057*Math.abs(step)+.015*breath+.018*munch+.036*delight-.033*shy
  n.Head.rotation.set(.028+.228*raise-.206*delight+.055*munch+.192*shy+(mochi?-.055:.074)*wipe,
    side*(.042+.51*turn-.39*shy+.08*gather),
    side*(-.065-.155*turn+.13*shy+.04*breath+.046*munch),'YXZ')
  const eyes=raise>.85||delight>.68||!mochi&&wipe>.59||shy>.74||dab>.64
  n.Lids.visible=eyes
  n.EyeL.visible=n.EyeR.visible=!eyes
  n.Flush.visible=shy>.065||delight>.54||!mochi&&wipe>.6
  n.Flush.position.z=.366+.048*max(shy,delight,wipe)
  n.Smile.scale.y=1+.39*raise+.28*munch
  n.BrowL.rotation.z=mochi?turn*.35:-shy*.21
  n.BrowR.rotation.z=-n.BrowL.rotation.z*.61
  for(const d of [-1,1]){
    const leg=d<0?n.LegL:n.LegR
    leg.rotation.x=d*.58*step
    leg.position.y=.464+.081*max(0,d*step)
    const arm=d<0?n.ArmL:n.ArmR
    arm.rotation.set(-.22-.11*breath-d*.48*step,0,d*(.11+.09*walk))
    arm.position.set(d*.356,.906,0)
    arm.scale.setScalar(1)
    const attention=mochi&&d>0?turn*(1-walk):0
    const cover=max(plate,attention,shy)
    if(cover>0){
      const near=shy*.9
      const point=new T.Vector3(d*(.345-.04*near),.713+raise*.145+.29*attention+.484*near,.445+near*.068)
      point.sub(arm.position)
      const q=new T.Quaternion().setFromUnitVectors(new T.Vector3(d*.147,-.274,.168).normalize(),point.clone().normalize())
      arm.quaternion.slerp(q,cover)
      arm.scale.setScalar(1+(min(1.46,point.length()/.354)-1)*cover)
    }
  }
  if(o.dish){
    o.dish.visible=plate>.001
    o.dish.scale.setScalar(max(.001,plate))
    o.dish.position.set(0,.744+.137*raise,.696-.107*raise)
    o.dish.rotation.x=.197-.18*raise
  }
}
// Solve after both heads are posed. Map the actual nose through world
// space into Mochi's shoulder rig, including the mobile stage offsets.
export function wipeNose(mochi,cocoa,t){
  const {dab,wipe}=taste(t,true)
  const amount=max(dab,wipe)
  if(!amount||!mochi||!cocoa)return
  const own=dab>0,d=own?-1:1
  const arm=own?mochi.node.ArmL:mochi.node.ArmR
  const head=own?mochi.node.Head:cocoa.node.Head
  const run=own?(t-2.08)*5:(t-4.14)*2.35
  const dx=.089*sin(PI*run)
  const pos=head.localToWorld(new T.Vector3(-.034+dx,.394-.045*sin(PI*run*2),.709))
  const target=arm.parent.worldToLocal(pos)
  const delta=target.sub(arm.position)
  const length=delta.length()
  const extension=min(.385,max(0,length-.48))
  if(length>1.14)return
  const q=new T.Quaternion().setFromUnitVectors(new T.Vector3(.147*d,-.274,.168).normalize(),delta.normalize())
  arm.position.addScaledVector(delta,amount*extension)
  arm.scale.setScalar(arm.scale.x+(min(1.48,(length-extension)/.35387)-arm.scale.x)*amount)
  arm.quaternion.slerp(q,amount)
}
