import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import * as T from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {cake,lightTable} from '../src/cake.js'
import {setTable} from '../src/serving.js'
import {pastry,impacts,ignition,flight,berryPose,flamePosition,readyAt,candlelight,mood,crumbs} from '../src/patisserie.js'
import {sparkPath} from '../src/oven.js'

const near=(v,w,e=1e-5)=>assert(Math.abs(v-w)<e,`${v} is not within ${e} of ${w}`)
const mock=(age,phase='assembling')=>({age,chapter:'cake',phase,cutTime:0,blowTime:0})
for(let j=0;j<3;j++){
  const t=impacts[j],frame=dt=>pastry(t+dt).layers[j]
  assert(frame(-.1).height-frame(0).height>frame(-.5).height-frame(-.4).height)
  assert(frame(.05).sy<1&&frame(.05).sx>1)
  near(frame(.05).sy*frame(.05).sx**2,1)
  if(j<2){
    assert(frame(.8).spread===1&&frame(.8).squeeze===0)
    assert(frame(1.04).squeeze>0&&frame(1.04).bulge>1)
    assert.equal(frame(1.23).squeeze,1)
  }
  let count=0
  crumbs(t+.09,false,(...data)=>{assert(data.every(Number.isFinite));count++})
  assert.equal(count,30)
}
for(let i=0;i<8;i++){
  const land=Array.from({length:1301},(_,j)=>3+j*.001).find(t=>berryPose(t,i).lift<1e-7)
  assert(land>3.3&&land<4)
  near(berryPose(land+.11,i).lift,.118)
  near(berryPose(land+.268,i).lift,.022)
  near(berryPose(land+.4,i).lift,0)
}
assert.equal(pastry(3.67).coat,1)
assert(pastry(4.4).pour>0&&pastry(4.4).pour<.5)
assert.equal(pastry(readyAt).pour,1)
console.log('Gravity, cream displacement, crumbs, two rebound arcs per berry and two-stage syrup flow passed.')

globalThis.self=globalThis
globalThis.createImageBitmap=async()=>({width:256,height:256})
const bytes=readFileSync('dist/models/cake.glb')
const model=(await new GLTFLoader().parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.byteLength),'')).scene
const node={},root=new T.Group(),slices=[]
model.position.y=-1.19
root.add(model)
model.traverse(x=>{
  node[x.name]=x
  if(x.parent===model&&x.name.startsWith('Slice')){slices.push(x);x.userData.baseY=x.position.y}
})
const o={model,node,root,slices,width:390}
const draw=t=>{cake(o,mock(t));root.updateMatrixWorld(true)}
draw(3.66)
assert.deepEqual(node.Glaze.morphTargetDictionary,{Pour:0,Coat:1})
assert.deepEqual(node.Glaze.morphTargetInfluences,[0,1])
assert.equal(node.Berry0.parent,node.SliceLayer3)
assert.equal(node.GlazePiece.parent,node.SliceLayer3)
assert(node.Berry1.visible&&node.Berry1.position.y>.565)
setTable(o,[])
const gift=o.focus.getObjectByName('Berry0')
near(gift.position.y,.565)
assert(gift.visible)
assert.deepEqual(o.focus.getObjectByName('GlazePiece').morphTargetInfluences,[1,0])
for(const [w,h] of [[320,568],[390,844],[430,932],[768,1024],[1440,900],[844,390]]){
  const size=Math.min(w*.95,h*.48,530)
  o.width=size
  root.scale.setScalar(size/4.1)
  const offset=[(w-size)/2,(h-size)*.44]
  for(let i=0;i<4;i++){
    const landing=ignition[i]
    draw(landing-.005)
    assert.equal(o.bakery.lights.filter(l=>l.intensity>0).length,i)
    draw(landing+.066)
    assert.equal(o.bakery.lights.filter(l=>l.intensity>0).length,i+1)
    const wick=node['Candle'+(i+1)].localToWorld(new T.Vector3(0,.79,0))
    const target=flamePosition(i).map((p,k)=>offset[k]+p*.01*size)
    const start=[w*[.17,.3,.68,.82][i],h*[.47,.3,.31,.5][i]]
    const path=u=>sparkPath(start,target,i,u,size)
    assert.deepEqual(path(0),start)
    near(path(1)[0],offset[0]+size/2+wick.x,.05)
    near(path(1)[1],offset[1]+size/2-wick.y,.05)
    for(let n=0;n<=100;n++){
      const [x,y]=path(n/100)
      assert(x>=0&&x<=w&&y>=0&&y<=h)
    }
    assert.equal(candlelight(mock(landing-flight),i),0)
  }
}
draw(readyAt)
assert.equal(o.bakery.grain.visible,false)
assert.deepEqual(node.Glaze.morphTargetInfluences,[1,0])
for(const k of ['Layer1','Layer2','Layer3','Cream1','Cream2']){
  near(node[k].position.y,node['Slice'+k].position.y)
}
for(const t of [4.998,2.183,3.55,.975,0,readyAt,3.55,0]){
  draw(t)
  const before=o.bakery.lights.map(l=>l.intensity)
  const pose=node.Berry3.matrixWorld.clone()
  draw(t)
  assert.deepEqual(o.bakery.lights.map(l=>l.intensity),before)
  assert(pose.equals(node.Berry3.matrixWorld))
}
assert(!node.Plate.visible&&o.bakery.lights.every(l=>!l.intensity))
const scene=new T.Scene(),lamps=[new T.DirectionalLight(),new T.DirectionalLight(),new T.HemisphereLight()]
const bears=['mochi','cocoa'].map(name=>({name,root:new T.Group(),width:127,size:2.42}))
const light=s=>lightTable(scene,...lamps,bears,s)
light(mock(4.52))
assert(lamps[0].intensity<.65&&bears.every(b=>!b.reflector.intensity))
light(mock(5.8))
assert(bears.every(b=>b.reflector.intensity>0))
assert(bears[0].reflector.position.x>0&&bears[1].reflector.position.x<0)
const off={...mock(6,'lit'),chapter:'wish'}
light(off)
assert.equal(mood(off).shade,0)
assert.equal(lamps[0].intensity,1.55)
assert(bears.every(b=>!b.reflector.visible))
console.log('Wick projections, six screen sizes, sequential lights, face reflections, chapter exit, late slice cloning and replay passed.')

// Web Audio routing and timing without a loudspeaker or a microphone.
globalThis.document={addEventListener(){},querySelector(){return {setAttribute(){},querySelector:()=>({})}}}
const channels=[],notes=[]
globalThis.window={AudioContext:class{
  state='running'
  currentTime=0
  createGain(){
    const channel={events:[],setTargetAtTime(v){this.events.push(v)},setValueAtTime(){},linearRampToValueAtTime(){},exponentialRampToValueAtTime(){}}
    channels.push(channel)
    return {gain:channel,connect(){}}
  }
  createBufferSource(){return {connect(){},start(){},stop(){}}}
  createOscillator(){
    const freq={}
    return {connect(){},frequency:freq,start(){notes.push(freq.value)},stop(){}}
  }
  decodeAudioData(){return {duration:2}}
}}
globalThis.fetch=async()=>({arrayBuffer:async()=>new ArrayBuffer(1)})
const sound=await import('../src/audio.js')
sound.setSound(true)
await sound.chapter('cake')
const score=channels.at(-1)
sound.quietCake(true)
sound.quietCake(true)
for(let i=0;i<4;i++)sound.wickTone(i)
sound.quietCake(false)
assert.deepEqual(score.events,[.31,.087,.31])
assert.equal(new Set(notes).size,4)
sound.setSound(false)
sound.wickTone(0)
assert.equal(notes.length,4)
console.log('Music dip, restoration, four chimes and mute passed.')
