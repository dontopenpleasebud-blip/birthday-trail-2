import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import {varieties,rigBalloon,delays} from '../src/flight.js'
import { drawObject } from '../src/world.js'
import { Group,Box3,Vector3 } from 'three'
import { setTable,passSlices } from '../src/serving.js'
import { poseBear,poses } from '../src/acting.js'
import { orbitPoint,fan,orbitThread,orbitLayout } from '../src/orbit.js'
import { birthday } from '../dist/content.js'

globalThis.document={addEventListener(){}}
globalThis.self=globalThis
globalThis.window={innerHeight:844}
globalThis.createImageBitmap=async()=>({width:256,height:256})
const {detector,listen}=await import('../src/audio.js')
const test=detector()
const simulate=(t,energy)=>test(new Float32Array(256).fill(energy),t)
for(let t=0;t<980;t+=20)assert.equal(simulate(t,.012),false)
assert.equal(simulate(980,.15),false)
for(let t=1000;t<1230;t+=20)simulate(t,.005)
for(let t=1240;t<1460;t+=20)simulate(t,.13)
assert.equal(simulate(1460,.13),true)
console.log('Breath detector passes sustained puff after quiet input and ignores one transient.')
let loop,stopped=0,blown=0,energy=.006,ready=false
globalThis.requestAnimationFrame=fn=>{loop=fn}
globalThis.cancelAnimationFrame=()=>{loop=null}
window.AudioContext=class{
 state='running'
 createGain(){return {gain:{setTargetAtTime(){}},connect(){}}}
 createAnalyser(){return {getFloatTimeDomainData(data){data.fill(energy)}}}
 createMediaStreamSource(){return {connect(){},disconnect(){}}}
}
const stream={getTracks:()=>[{stop:()=>stopped++,addEventListener(){}}]}
const mic={getUserMedia:()=>Promise.resolve(stream)}
Object.defineProperty(globalThis,'navigator',{value:{mediaDevices:mic,userAgent:'Node'}})
const callbacks={ready(){ready=true},blown(){blown++},failed(){assert.fail()}}
const cancel=listen(callbacks)
await new Promise(ok=>setTimeout(ok,1))
assert(ready)
for(let t=0;t<760&&loop;t+=16){if(t>454)energy=.126;loop(t)}
assert.equal(stopped,1);assert.equal(blown,1);cancel()
const abort=listen(callbacks);abort()
await new Promise(ok=>setTimeout(ok,10))
assert.equal(stopped,2);assert.equal(blown,1)
console.log('Mock permission granted → puff → stream stopped. Late permission after cancellation also released.')
const load=new GLTFLoader()
const actors=[]
for(let name of ['camera','lock','posy','butterfly','mochi','cocoa','star',...varieties,'envelope','cake','heart']){
  const src=readFileSync('dist/models/'+name+'.glb')
  const glb=await load.parseAsync(src.buffer.slice(src.byteOffset,src.byteOffset+src.byteLength),'')
  const m=glb.scene.clone()
  m.animations=glb.animations
  let node={},slices=[],morphs=0
  m.traverse(x=>{
    node[x.name]=x
    if(x.name.startsWith('Slice')&&x.parent===m){x.userData.baseY=x.position.y;slices.push(x)}
    if(x.morphTargetInfluences)morphs++
  })
  if(name==='cake'){assert.equal(slices.length,5);assert(morphs>=4)}
  const root=new Group()
  root.add(m)
  let o={name,model:m,root,node,slices,tilt:0,width:350,light:{},el:{dataset:{},parentNode:{matches:()=>false},classList:{contains:()=>true}},index:1}
  if(name==='camera'){
    for(const id of ['Release','Strobe','FocusWheel','Instant'])assert(node[id],id)
    const z=node.Bellows.position.z
    drawObject(o,{camera:{move:1,wheel:.8,focus:1,aperture:.01}},1)
    assert(node.Bellows.position.z>z+.3)
    assert(node.LED.material.emissiveIntensity>1)
    assert.equal(node.FocusWheel.rotation.z,.8+.13*Math.sin(.81))
    for(let i=0;i<8;i++)assert(Math.abs(node['Leaf'+i].rotation.z-i*Math.PI/4+.01)<.001)
    const home=node.Release.position.z
    drawObject(o,{camera:{rest:0,press:1}},1)
    assert(node.Release.position.z<home)
    drawObject(o,{camera:{rest:0,press:0}},2)
    assert(Math.abs(node.Release.position.z-home)<.001)
    assert.equal(root.rotation.y,0)
  }
  if(['mochi','cocoa'].includes(name)){
    actors.push(o)
    for(const [action,n] of Object.entries(poses)){
      for(let i=0;i<n;i++){
        poseBear(o,action,i/(n-1),i*.15)
        root.updateMatrixWorld()
        root.traverse(x=>assert(x.matrixWorld.elements.every(Number.isFinite)))
      }
    }
    poseBear(o,'ears',1)
    assert(node.Lids.visible&&!node.EyeR.visible)
    poseBear(o,'sad',1)
    assert(node.Pout.visible&&!node.Smile.visible)
    poseBear(o,'hug',1)
    assert(node.Lids.visible&&!node.EyeR.visible&&node.Smile.visible)
  }
  if(name==='cake'){
    setTable(o,[])
    setTable(o,actors)
    const s={age:11,phase:'cutting',cutTime:2.47}
    drawObject(o,s,2)
    passSlices(o,actors,s)
    assert(actors[0].bite.visible&&!actors[1].bite.visible)
    s.phase='served';s.cutTime=3.65
    drawObject(o,s,3)
    passSlices(o,actors,s)
    assert(!o.model.visible&&o.focus.visible)
    root.updateMatrixWorld()
    const center=new Box3().setFromObject(o.focus,true).getCenter(new Vector3())
    assert(Math.abs(center.x)<.05&&Math.abs(center.y)<.05)
    for(const bear of actors){
      poseBear(bear,'carry',.5)
      assert(bear.dish.visible&&bear.bite.visible)
      assert(bear.bite.position.length()<.01)
      poseBear(bear,'whisper',.5)
      assert(!bear.dish.visible)
    }
    console.log('Both guests receive their cake. The large slice is centered.')
  }
  if(varieties.includes(name)){
    o.index=varieties.indexOf(name)
    o.name='balloon'
    o.el.parentNode.style={setProperty(){}}
    assert.deepEqual(m.animations.map(c=>c.name),['Rise','Float','Pop'])
    rigBalloon(o)
    const pose=(t,burst)=>{
      const s={elapsed:t+delays[o.index],flightStart:0,popAt:[]}
      if(burst!=null)s.popAt[o.index]=s.elapsed-burst
      drawObject(o,s,t)
    }
    pose(.05)
    assert(node.Flight.position.y<-8)
    pose(3.3)
    assert(Math.abs(node.Flight.position.y)<.01)
    const q=node.Tip.quaternion.clone()
    pose(4.5)
    assert(q.angleTo(node.Tip.quaternion)>.005)
    pose(4.61,.2)
    assert(node.Inflated.visible===false&&node.Shred3.visible&&node.Shred3.scale.y>.2)
    pose(5.22,.86)
    assert(!node.Shred3.visible&&node.Tie.position.y<-2.65)
    pose(6)
    assert(node.Inflated.visible&&node.Inflated.scale.y===1)
    assert(!node.Shred3.visible)
  }
  for(let i=0;i<140;i++){
    const t=i/10
    let s={elapsed:t,flightStart:0,popAt:[],waves:{},cheer:2,walk:0,steps:0,px:0,py:0,opening:t,wishTime:t,age:t,phase:t<5?'assembling':t<6?'lit':t<8?'blowing':t<9?'ready':t<12?'cutting':'served',blowTime:t-6,cutTime:t-9}
    root.scale.setScalar(1);drawObject(o,s,t);root.updateMatrixWorld()
    m.traverse(x=>assert(x.matrixWorld.elements.every(Number.isFinite)))
  }
  console.log('OK',name,Object.keys(node).length,'nodes',morphs,'morph meshes')
}
for(const [w,h] of [[312,170],[378,287],[734,333],[788,425]]){
  const sample=a=>orbitPoint(a,w,h)
  const tilt=Math.min(.104,.21*h/w),{size}=orbitLayout(w,h,10)
  assert(!orbitThread(w,h).includes('NaN'))
  for(const count of [1,4,5,10]){
    for(let i=0;i<count;i++){
      const start=fan(i,count,0,0),end=fan(i,count,2,0)
      assert(start.scale===0&&end.scale===1)
      assert(Math.abs(sample(start.a).x)<.001)
      assert(Math.abs(Math.sin(end.a)-Math.cos(2*Math.PI*i/count))<.001)
    }
  }
  for(const a of [0,Math.PI,2*Math.PI]){
    const before=sample(a-.0001),after=sample(a+.0001)
    for(const key of Object.keys(before))assert(Math.abs(before[key]-after[key])<.08)
  }
  for(let j=0;j<720;j++){
    const a=(j+.5)*Math.PI/360,p=sample(a)
    const r=sample(Math.PI-a)
    assert(Math.abs(r.x+p.x)<.001&&Math.abs((p.y+tilt*p.x)-(r.y+tilt*r.x))<.001&&Math.abs(p.depth-r.depth)<.001)
    if(Math.abs(p.x)<w*.25){
      // All prints that overlap the central heart are clear of its volume.
      assert(Math.abs(p.depth)>.23*w)
      assert.equal(p.depth<0,p.y<0)
    }
    assert(Math.abs(p.x)+.55*size*p.scale<w*.5)
  }
}
console.log('Smooth left and right turns and front/back depth verified at four gallery sizes.')
const html=readFileSync('dist/index.html','utf8')
const ids=[...html.matchAll(/ id="([^"]+)"/g)].map(x=>x[1])
assert.equal(new Set(ids).size,ids.length)
for(const [path] of birthday.photos)assert(readFileSync('dist/photos/'+path).length>0)
console.log('OK',birthday.photos.length,'photos. HTML IDs unique.')

