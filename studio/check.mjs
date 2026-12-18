import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import {varieties,rigBalloon,delays} from '../src/flight.js'
import { drawObject } from '../src/world.js'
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
for(let name of ['lock','posy','butterfly','mochi','cocoa','star',...varieties,'envelope','cake','heart']){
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
  let o={name,model:m,root:m,node,slices,tilt:0,width:350,light:{},el:{dataset:{},parentNode:{matches:()=>false},classList:{contains:()=>true}},index:1}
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
    drawObject(o,s,t);m.updateMatrixWorld()
    m.traverse(x=>assert(x.matrixWorld.elements.every(Number.isFinite)))
  }
  console.log('OK',name,Object.keys(node).length,'nodes',morphs,'morph meshes')
}
const html=readFileSync('dist/index.html','utf8')
const ids=[...html.matchAll(/ id="([^"]+)"/g)].map(x=>x[1])
assert.equal(new Set(ids).size,ids.length)
for(const [path] of birthday.photos)assert(readFileSync('dist/photos/'+path).length>5000)
console.log('OK',birthday.photos.length,'photos. HTML IDs unique.')

