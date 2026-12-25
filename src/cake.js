import {ease} from './poses.js'
import {carve,equip,separation,handoff} from './carving.js'
import * as T from 'three'
import {pastry,berryPose,waxPose,candlelight,wicks,crumbs,pitch,mood} from './patisserie.js'
import {presentSlice} from './serving.js'
const {PI,sin,min,max,abs}=Math
const out=x=>1-(1-min(1,max(0,x)))**3

// Soft contact under a falling sponge without a shadow-map render pass.
function contactShadows(model){
  const size=96,pixels=new Uint8Array(size*size*4)
  for(let i=0;i<size*size;i++){
    const r=Math.hypot(i%size-47.5,Math.floor(i/size)-47.5)/47.5
    pixels.set([255,255,255,255*out((1-r)/.31)],i*4)
  }
  const mask=new T.DataTexture(pixels,size,size)
  mask.magFilter=mask.minFilter=T.LinearFilter
  mask.needsUpdate=true
  const geometry=new T.PlaneGeometry(1,1)
  return [0,1,2].map(()=>{
    const m=new T.Mesh(geometry,new T.MeshBasicMaterial({map:mask,color:0x572214,transparent:true,depthWrite:false}))
    m.rotation.x=-PI/2
    model.add(m)
    return m
  })
}
function prepare(o){
  const {model,node}=o
  const grain=new T.InstancedMesh(new T.IcosahedronGeometry(1,0),new T.MeshStandardMaterial({roughness:.95}),30)
  grain.frustumCulled=false
  const palette=[0xc67131,0xffcb71,0xffe6a9,0xe39950].map(c=>new T.Color(c))
  for(let i=0;i<30;i++)grain.setColorAt(i,palette[i%4])
  model.add(grain)
  const lights=wicks.map(([x,z])=>{
    const lamp=new T.PointLight(0xffa344,0,1,2)
    lamp.position.set(x,2.565,z+.04)
    model.add(lamp)
    return lamp
  })
  const fruit=Array.from({length:8},(_,i)=>{
    const b=node['Berry'+i]
    b.userData.ripe={y:b.position.y,z:b.rotation.z,scale:b.scale.toArray()}
    return b
  })
  const shadows=contactShadows(model)
  model.traverse(m=>{
    if(!m.isMesh)return
    const mat=m.material
    if(!mat.bumpMap&&mat.map&&['Butter sponge','Toasted sponge','Wild strawberries'].includes(mat.name)){
      mat.bumpMap=mat.map
      mat.bumpScale=mat.name==='Wild strawberries'?.56:1.15
      mat.needsUpdate=true
    }
    if(mat.name==='Strawberry coulis')mat.envMapIntensity=1.18
  })
  return {grain,fruit,lights,shadows,toss:new T.Object3D(),tools:equip(node,model)}
}
function setMorph(part,value){
  part.traverse(m=>{if(m.morphTargetInfluences)m.morphTargetInfluences[0]=value})
}
export function cake(o,s){
  const {age,phase}=s
  const {grain,fruit,lights,shadows,toss}=o.bakery??=prepare(o)
  const cut=phase==='cutting'||phase==='dragging'?s.cutTime:phase==='served'?3.65:0
  const {slide,lift:clearance,gap}=separation(cut)
  const frame=pastry(age)
  // Present the cutting lanes at a three-quarter angle. A knife pointing
  // straight at the camera would hide its entire blade behind the handle.
  const turn=s.reduced?0:phase==='blowing'?ease((s.blowTime-1.04)/.45):
    ['ready','dragging','cutting'].includes(phase)?1-ease((cut-1.42)/.79):0
  o.root.rotation.x=pitch+slide*.058+turn*.083
  o.root.rotation.y=frame.tilt-turn*(.485-.158*ease((cut-.64)/.36))
  const node=o.node
  carve(o,s,cut)
  node.Plate.position.y=frame.plate
  node.Plate.visible=age>0
  for(let j=0;j<3;j++){
    const p=frame.layers[j]
    const shadow=shadows[j]
    shadow.visible=p.u>0&&(j===0||p.height>.001)&&slide===0
    shadow.position.y=p.y-p.height+.003
    shadow.scale.setScalar((j===0?2.93:2.58)+p.height*.24)
    shadow.material.opacity=(j===0?.48:.28)*p.u/(1+p.height*2)
    for(const half of ['','Slice']){
      const l=node[half+'Layer'+(j+1)]
      l.visible=p.u>0
      l.position.y=p.y
      l.rotation.z=p.lean
      l.scale.set(p.sx,p.sy,p.sx)
      if(j===2)continue
      const c=node[half+'Cream'+(j+1)]
      c.visible=p.spread>.01
      c.position.y=p.fillingY
      const r=max(.001,p.spread*p.bulge)
      c.scale.set(r,p.compression,r)
      setMorph(c,p.squeeze)
    }
  }
  for(const b of [node.Glaze,node.GlazePiece]){
    b.visible=frame.coat>0
    b.morphTargetInfluences[0]=frame.pour
    b.morphTargetInfluences[1]=frame.coat-frame.pour
  }
  fruit.forEach((b,i)=>{
    const p=berryPose(age,i),rest=b.userData.ripe
    b.visible=p.drop>0
    b.position.y=rest.y+p.lift
    b.rotation.z=rest.z+p.wobble
    const w=1+p.squash*.5
    b.scale.set(rest.scale[0]*w,rest.scale[1]*(1-p.squash),rest.scale[2]*w)
  })
  let count=0
  if(!s.reduced)crumbs(age,s.limited,(x,y,z,r,n,t)=>{
    toss.position.set(x,y,z)
    toss.rotation.set(n+t*12,17*t-n,n*.5)
    toss.scale.set(r*1.32,r*.78,r)
    toss.updateMatrix()
    grain.setMatrixAt(count++,toss.matrix)
  })
  grain.visible=count>0
  grain.count=count
  if(count)grain.instanceMatrix.needsUpdate=true
  for(let part of o.slices){
    if(cut>=handoff)part.visible=false
    part.position.x=.47*slide+gap
    part.position.z=1.105*slide
    part.position.y+=clearance
    part.rotation.y=slide*.125
  }
  const unit=o.width/4.1
  for(let i=0;i<4;i++){
    const candle=node['Candle'+(i+1)],wax=waxPose(age,i)
    const lift=phase==='lit'||phase==='assembling'?0:phase==='blowing'?out((s.blowTime-.62)/.71):1
    candle.visible=wax.u>0&&lift<1
    candle.position.y=1.68+wax.lift+lift*1.67
    candle.scale.setScalar(1-lift)
    lights[i].distance=unit*3.85
    const wind=s.air
    lights[i].position.x=wicks[i][0]+(phase==='lit'&&wind?wind.level*wind.dir*.078:0)
    lights[i].intensity=.28*candlelight(s,i)*unit*unit
    lights[i].visible=s.chapter==='cake'&&['assembling','lit','blowing'].includes(phase)
  }
  presentSlice(o,cut,s)
}

// Keep the warm bounce on the cheek facing the cake even when the bears
// are far apart on a wide display. All light values return to day on exit.
export function lightTable(scene,key,edge,sky,guests,s){
  const {shade,warmth}=mood(s)
  key.intensity=1.55-1.04*shade
  edge.intensity=1.54-.62*shade
  sky.intensity=1.27-.85*shade
  scene.environmentIntensity=.58-.32*shade
  for(const bear of guests){
    const active=s.chapter==='cake'&&['assembling','lit','blowing'].includes(s.phase)
    if(!bear.reflector&&active){
      bear.reflector=new T.PointLight(0xff9e45,0,1,2)
      scene.add(bear.reflector)
    }
    const light=bear.reflector
    if(!light)continue
    light.visible=active&&bear.root.visible
    if(!light.visible)continue
    const unit=bear.width/bear.size
    const side=bear.name==='mochi'?1:-1
    light.position.copy(bear.root.position)
    light.position.x+=side*.76*unit
    light.position.y+=.45*unit
    light.position.z+=1.32*unit
    light.distance=2.65*unit
    light.intensity=warmth*1.32*unit*unit
  }
}
