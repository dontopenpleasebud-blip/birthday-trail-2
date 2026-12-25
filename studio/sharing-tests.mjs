import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import * as T from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {freshAir,fireShape,sweep,updateWind} from '../src/breath.js'
import {pressure,dragStroke,firstCut,handoff} from '../src/carving.js'
import {memory} from '../src/personality.js'
import {cake} from '../src/cake.js'
import {setTable,passSlices} from '../src/serving.js'
import {drawObject,pastryCostume} from '../src/world.js'
import {choreography} from '../src/acting.js'
import {lastBite} from '../src/sharing.js'

globalThis.self=globalThis
globalThis.createImageBitmap=async()=>({width:128,height:128})
globalThis.document={addEventListener(){}}
let streamStops=0,loop,noise=.006,permitted=false
globalThis.requestAnimationFrame=fn=>{loop=fn}
globalThis.cancelAnimationFrame=()=>{loop=null}
globalThis.window={AudioContext:class{
  state='running'
  createGain(){return {gain:{setTargetAtTime(){}},connect(){}}}
  createAnalyser(){return {getFloatTimeDomainData:data=>data.fill(noise)}}
  createMediaStreamSource(){return {connect(){},disconnect(){}}}
}}
Object.defineProperty(globalThis,'navigator',{value:{userAgent:'Node',mediaDevices:{async getUserMedia(){
  if(!permitted)throw new Error('denied')
  return {getTracks:()=>[{stop(){streamStops++},addEventListener(){}}]}
}}}})
const audio=await import('../src/audio.js')
const timer=()=>new Promise(f=>setTimeout(f,0))
let failure=0,blown=0,ready=0
const s={chapter:'cake',age:6,phase:'lit',air:freshAir(),blowTime:0}
const options={level(value){s.air.mic=value},ready(){ready++},blown(){blown++},failed(){failure++}}
audio.listen(options);await timer()
assert.equal(failure,1)
assert(!loop&&!ready&&!blown)
permitted=true
audio.listen(options)()
await timer()
assert.equal(streamStops,1)
assert(!loop&&!ready)
audio.listen(options)
await timer()
assert.equal(ready,1)
for(let t=0;t<500;t+=20){loop(t);updateWind(s,.02)}
assert.equal(s.air.mic,0)
noise=.023
for(let t=500;t<620;t+=20){loop(t);updateWind(s,.02)}
assert(s.air.level>0&&s.air.level<1)
const lean=fireShape(s,1).lean
noise=.098
for(let t=620;t<780;t+=20){loop(t);updateWind(s,.02)}
assert(fireShape(s,1).lean>lean&&lean>0)
assert.equal(blown,0)
for(let t=780;t<980&&loop;t+=20)loop(t)
assert.equal(blown,1)
assert.equal(streamStops,2)
assert(!loop)
s.phase='blowing'
for(const dir of [-1,1]){
  s.air.dir=dir;s.blowTime=.27
  assert(fireShape(s,dir>0?0:3).strength<fireShape(s,dir>0?3:0).strength)
  s.blowTime=.54
  for(let i=0;i<4;i++)assert.equal(fireShape(s,i).strength,0)
}
console.log('Denied permission, late approval, noise calibration, breath meter, flame bend and directional extinction passed.')

const actors=await Promise.all(['mochi','cocoa','cake'].map(async name=>{
  const bytes=readFileSync('dist/models/'+name+'.glb')
  const {scene:model}=await new GLTFLoader().parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.byteLength),'')
  const root=new T.Group(),node={},slices=[]
  root.add(model)
  model.traverse(mesh=>{
    node[mesh.name]=mesh
    if(mesh.parent===model&&mesh.name.startsWith('Slice')){
      mesh.userData.baseY=mesh.position.y
      slices.push(mesh)
    }
  })
  const o={root,model,node,slices,name,width:390}
  if(name!=='cake')pastryCostume(o)
  return o
}))
const cakeRig=actors.pop()
setTable(cakeRig,actors)
const point=(mesh,...xyz)=>mesh.localToWorld(new T.Vector3(...xyz))
Object.assign(s,{phase:'dragging',cutTime:0,tool:{grip:.4}})
for(let i=1;i<=300;i++){
  assert(pressure(i/300)>pressure((i-1)/300))
}
assert(pressure(.333)-pressure(.324)<pressure(.166)-pressure(.157))
s.cutTime=firstCut*.52
cake(cakeRig,s)
const {tools}=cakeRig.bakery
assert(tools.dab.visible&&tools.seams[0].face.visible&&!tools.seams[1].group.visible)
const x=cakeRig.node.Knife.position.x
s.tool.grip=-.4;cake(cakeRig,s)
assert(x>0&&cakeRig.node.Knife.position.x<0)
s.phase='cutting'
const points=[]
for(const t of [handoff-.00001,handoff]){
  s.cutTime=t
  cake(cakeRig,s)
  const berry=t<handoff?cakeRig.node.Berry0:cakeRig.focus.getObjectByName('Berry0')
  points.push(point(berry,0,.13,0))
}
assert(points[0].distanceTo(points[1])<.001)
assert(cakeRig.focus.visible&&!cakeRig.node.SliceLayer3.visible)
console.log('Three resistance bands, tracking, incisions, icing and exact slice transfer passed.')

let worst=0
for(const [w,h] of [[320,568],[390,844],[430,932],[768,1024],[1440,900],[844,390]]){
  globalThis.innerWidth=w;globalThis.innerHeight=h
  const size=Math.min(w*.95,h*.48,530)
  const press={x:size*.21,y:size*.17,size,u:.21,v:.17,length:size*.273}
  assert(sweep(press,{x:.72*size,y:.16*size},size).done)
  assert(sweep(press,{x:.24*size,y:.64*size},size).cancel)
  assert(!sweep(press,{x:.323*size,y:.17*size},size).done)
  assert(!dragStroke(press,press.x+.59*size,press.y+.31*size).done)
  assert(dragStroke(press,press.x+3,press.y+.31*size).done)
  const el=art=>({dataset:{art},style:{setProperty(){}},offsetWidth:size,
    getBoundingClientRect(){return {left:(w-size)/2,top:(h-size)/2,width:size,height:size}}})
  const state={friends:memory(),phase:'cutting',chapter:'cake',walk:0,age:9,cutTime:3.65,elapsed:0}
  const act=choreography(state,[el('mochi'),el('cocoa')],{cake:el(),pair:el()})
  const dt=1/30
  for(let frame=-45;frame<=207;frame++){
    const t=frame*dt
    state.elapsed+=dt
    if(frame>=0){state.phase='served';state.shareTime=Math.min(lastBite,t)}
    act(dt)
    for(const o of actors){
      const a=state.cast[o.name]
      o.width=a.width
      o.root.position.set(a.x-w/2,h/2-a.y,0)
      o.root.scale.setScalar(a.width/2.42)
      drawObject(o,state,state.elapsed)
      assert(a.x>=.4*a.width&&a.x<=w-.4*a.width)
      assert(a.y>=.42*a.width&&a.y<=h-.42*a.width)
    }
    passSlices(cakeRig,actors,state)
    const [left,right]=actors
    if(t<.68)assert(!left.icing.visible&&!right.icing.visible)
    if(t>1.22&&t<2.1)assert(left.icing.visible&&right.icing.visible)
    if(t>2.23&&t<4.7)assert(!left.icing.visible&&right.icing.visible)
    const self=t>=2.13&&t<2.22
    if(self||t>=4.2&&t<4.78){
      const hand=self?left.node.ArmL:left.node.ArmR
      const tip=point(hand,self?-.147:.147,-.274,.168)
      const nose=point((self?left:right).node.Head,-.037,.401,.618)
      const gap=tip.distanceTo(nose)/(left.width/2.42)
      worst=Math.max(worst,gap)
      assert(gap<.196,`missed at ${w}px and ${t}s by ${gap}`)
    }
    if(t>4.79)assert(!state.friends.cream&&state.friends.wiped&&!right.icing.visible)
    if(t>5.89&&t<6.08)assert(left.node.Flush.visible&&right.node.Flush.visible)
  }
  state.phase='assembling'
  act(dt)
  assert(!state.friends.wiped&&!state.friends.cream&&!state.friends.mochiCream)
}
console.log('Six layouts passed for swipes, bites, nose contact, blushing and replay. Largest paw-to-icing distance',worst.toFixed(3))
