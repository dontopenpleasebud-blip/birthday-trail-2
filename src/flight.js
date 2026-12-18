import {AnimationMixer,Vector3} from 'three'

export const varieties=['balloon','lilac','honey','mint']
export const delays=[.41,0,.78,.19]
const speeds=[1.04,.91,1.07,.87]
const center=new Vector3()
export function rigBalloon(actor){
  const mixer=actor.mixer=new AnimationMixer(actor.model)
  for(const clip of actor.model.animations){
    const action=mixer.clipAction(clip).play()
    action.paused=true
    actor[clip.name]=action
  }
  actor.shreds=Array.from({length:10},(_,i)=>actor.node['Shred'+i])
}
export function balloonPose(o,s){
  const i=o.index, button=o.el.parentNode
  const wait=s.flightStart===null?-1:s.elapsed-s.flightStart-delays[i]
  const moment=s.popAt[i]
  const burst=moment==null?0:s.elapsed-moment
  if(wait<0&&!s.reduced||s.flightStart===null||burst>=.91){
    o.root.visible=false
    return
  }
  // Sample absolute time so slow frames and late GLB downloads stay in sync.
  // The instant of a tap fixes the rupture position, even on the way up.
  const t=Math.max(0,wait-burst)
  o.Rise.time=s.reduced?2.77:Math.min(t*speeds[i],o.Rise.getClip().duration-.00001)
  o.Float.time=s.reduced?0:t%o.Float.getClip().duration
  o.Pop.time=Math.min(.909,Math.max(0,burst))
  o.mixer.update(0)
  o.node.Inflated.visible=burst<.135
  for(let panel of o.shreds)panel.visible=burst>.115&&burst<.79
  // The DOM marker stays still so measuring it does not feed back into the
  // camera. Move just the transparent touch surface along the GLB path.
  const f=o.node.Flight, d=o.node.Drift
  center.copy(d.position).multiply(f.scale).applyQuaternion(f.quaternion).add(f.position)
  const dx=center.x*o.width/4.2,dy=-center.y*o.width/4.2
  button.bubble={dx,dy}
  button.style.setProperty('--hit','translate('+dx.toFixed(2)+'px,'+dy.toFixed(2)+'px) scale('+f.scale.x.toFixed(3)+')')
}
