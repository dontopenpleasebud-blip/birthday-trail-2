import {AnimationMixer,Vector3} from 'three'
import {delays,snap} from './aerostat.js'
export {delays}

export const varieties=['balloon','lilac','honey','mint']
const speeds=[1.04,.91,1.07,.87]
const center=new Vector3()
export function rigBalloon(actor){
  const mixer=actor.mixer=new AnimationMixer(actor.model)
  for(const clip of actor.model.animations){
    const action=mixer.clipAction(clip).play()
    action.paused=true
    actor[clip.name]=action
  }
  // Three skips unchanged tracks. Restore the last unmodified samples
  // before evaluating, so a long hold cannot multiply scale each frame.
  const n=actor.node
  actor.samples=[n.Flight.quaternion,n.Trail.quaternion,n.Tip.quaternion,n.Inflated.scale,n.Tie.position]
    .map(value=>({value,sample:value.clone()}))
  actor.skin=[actor.node.Shell,actor.node.Stardust].map(part=>{
    part.geometry=part.geometry.clone()
    const pos=part.geometry.attributes.position
    return {part,pos,rest:pos.array.slice()}
  })
  actor.shreds=Array.from({length:10},(_,i)=>actor.node['Shred'+i])
}
export function balloonPose(o,s){
  const i=o.index, button=o.el.parentNode
  if(s.sky){
    const sky=s.sky,p=sky.bodies[i]
    if(!p?.active||p.age>=snap+.79||sky.reduced&&p.split){o.root.visible=false;return}
    const t=sky.reduced?0:Math.max(0,sky.time-delays[i])
    const rupture=Math.max(0,p.age-snap+.131)
    o.Rise.time=Math.min(t*speeds[i],2.779)
    o.Float.time=t%o.Float.getClip().duration
    o.Pop.time=Math.min(.909,rupture)
    for(const {value,sample} of o.samples)value.copy(sample)
    o.mixer.update(0)
    for(const {value,sample} of o.samples)sample.copy(value)
    const {Flight,Drift,Inflated,Trail,Tip}=o.node
    // Button and mesh travel together. The GLB still controls orientation,
    // late ribbon flutter, the knot and each recoiling panel.
    Flight.position.set(0,0,0);Flight.scale.setScalar(1)
    Drift.position.set(0,0,.12*Math.cos(t+i))
    Flight.rotation.z+=p.swing*.22
    Trail.rotation.z+=p.swing
    Tip.rotation.z+=p.tail-p.swing
    Trail.scale.y=p.stretch
    Inflated.visible=!p.split
    Inflated.scale.x*=1+p.squeeze*.46
    Inflated.scale.y*=1-p.squeeze
    Inflated.scale.z*=1+p.squeeze*.5
    o.node.Tie.position.y+=.97*p.squeeze
    for(const panel of o.shreds)panel.visible=p.split&&rupture<.79
    // Press the local contact patch inward, keeping the gold stamping
    // attached to the membrane. Recompute from the original surface.
    if(!p.split&&(p.dent>.001||o.pressed)){
      o.pressed=p.dent>.001
      for(const {part,pos,rest} of o.skin){
        for(let j=0;j<rest.length;j+=3){
          const x=rest[j],y=rest[j+1],z=rest[j+2]
          const edge=Math.max(0,x*p.nx/.91-y*p.ny/1.07)
          const scale=o.pressed?1-p.dent*edge**5:1
          pos.setXYZ(j/3,x*scale,y*scale,z*scale)
        }
        pos.needsUpdate=true
        if(!s.limited&&part===o.node.Shell)part.geometry.computeVertexNormals()
      }
    }
    return
  }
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
