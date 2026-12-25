import assert from 'node:assert/strict'
import {impact,entry,arrival,duration,letterPath,reflectionOf,memories,bubblePath,heartbeat,transmission} from '../src/depth.js'

const near=(a,b)=>assert(Math.abs(a-b)<1e-5,a+' ≠ '+b)
assert.equal(impact,1.36)
assert.equal(entry,2.85)
assert.equal(arrival,4.96)
assert.equal(duration,5.82)
for(const [w,h] of [[320,568],[390,844],[430,932],[768,1024],[844,390],[1440,900]]){
  const width=Math.min(.275*w,.172*h),box={width,height:width,top:.23*h}
  const landing={width,height:width,top:.39*h-width*.5,left:(w-width)*.5}
  for(const scrolling of [false,true]){
    let distance=Infinity
    for(let i=0;i<=80;i++){
      const t=i*impact/80
      const pose=letterPath(t,box,w,h,scrolling)
      const echo=reflectionOf(pose,w,h)
      assert(echo.width>0&&echo.height>0)
      assert(echo.y>=pose.y-.001)
      if(t>.62)assert(echo.distance<=distance+.00001)
      distance=echo.distance
      if(t>.5)assert(echo.y<h&&echo.x>0&&echo.x<w)
      if(i===80){
        near(echo.y,pose.y);near(echo.x,pose.x);near(distance,0)
      }
    }
  }
  for(let i=0;i<=60;i++){
    const t=2.7+i*.03
    const [a,b]=[0,1].map(j=>bubblePath(t,j,w/h))
    if(a.alpha*b.alpha>0)assert(a.x+a.radius<b.x-b.radius)
    for(const p of [a,b])if(p.alpha>.05)assert(Math.abs(p.x)+p.radius<w/h*.5)
  }
  const start=heartbeat(3.9,null,w,h),end=heartbeat(5.55,landing,w,h)
  near(start.x,w/2);near(start.y,h/2)
  near(end.x,w/2);near(end.y,.39*h);near(end.size,width)
}
console.log('Six layouts matched at water contact and heart handoff, with separate memory bubbles.')

const portrait={complete:true,naturalWidth:512,naturalHeight:768,src:'portrait'}
const printed={...portrait,src:'print'}
assert.deepEqual(memories(null,{}),[])
assert.deepEqual(memories(portrait,{image:printed}),[portrait])
for(const img of [{...portrait},{...printed,complete:false},{...printed,naturalWidth:0}]){
  assert.deepEqual(memories(portrait,{developedImage:img}),[portrait])
}
assert.deepEqual(memories(portrait,{developedImage:printed}),[portrait,printed])
console.log('Only decoded portrait and completed, distinct print accepted.')

const gains=[],sources=[],filters=[]
const param=()=>({value:1,setTargetAtTime(value){this.value=value}})
class Unit {
  outputs=[]
  connect(node){this.outputs.push(node)}
}
class MockAudio{
  state='running'
  sampleRate=44100
  currentTime=0
  destination=new Unit()
  createGain(){
    const node=Object.assign(new Unit(),{gain:param()})
    gains.push(node)
    return node
  }
  createBufferSource(){
    const node=Object.assign(new Unit(),{start(){this.started=true},stop(){this.stopped=true}})
    sources.push(node)
    return node
  }
  createBiquadFilter(){
    const node=Object.assign(new Unit(),{frequency:param(),Q:param()})
    filters.push(node)
    return node
  }
  decodeAudioData(){return {duration:7}}
}
globalThis.window={AudioContext:MockAudio}
globalThis.document={addEventListener(){},querySelector(){return {setAttribute(){},querySelector(){return {}}}}}
globalThis.fetch=async()=>({arrayBuffer:async()=>new ArrayBuffer(0)})
const tick=()=>new Promise(resolve=>setImmediate(resolve))
const sound=await import('../src/audio.js')
assert.equal(sound.dive(),undefined)
await sound.chapter('wish')
sound.setSound(true);await tick()
const [master,score,bus,dry,wet]=gains
assert.equal(score.outputs[0],bus)
const [filter]=filters
assert.equal(filter.type,'lowpass')
assert(bus.outputs.includes(filter)&&bus.outputs.includes(dry))
assert.equal(filter.outputs[0],wet)
assert.equal(wet.outputs[0],master)
assert.equal(dry.outputs[0],master)

for(const when of [.24,2.9,3.22,4.08,duration]){
  const stop=sound.dive()
  await tick()
  const cue=sources.at(-1)
  assert.equal(cue.outputs[0].outputs[0],bus)
  for(let t=0;t<=when;t+=1/30){
    stop.sync(t)
    const {depth,cutoff}=transmission(t)
    near(filter.frequency.value,cutoff)
    near(wet.gain.value,depth*1.14)
    near(dry.gain.value,1-depth)
    if(t>3.06&&t<3.48)assert(cutoff<900)
    if(t>4.75||t<2.6)near(cutoff,20000)
  }
  stop();stop();stop.sync(3.3)
  assert(cue.stopped)
  near(score.gain.value,.31);near(dry.gain.value,1);near(wet.gain.value,0)
}
const n=sources.length
sound.dive()()
await tick()
assert.equal(sources.length,n)
const cancel=sound.dive()
await tick();cancel.sync(3.22)
sound.setSound(false)
near(master.gain.value,0);near(wet.gain.value,0)
assert.equal(sound.dive(),undefined)
sound.setSound(true);await tick()
const stop=sound.dive()
await tick();stop.sync(3.3)
await sound.chapter('finale')
assert.equal(sources.at(-1).outputs[0].outputs[0],master)
stop()
near(wet.gain.value,0)
console.log('Underwater low-pass, clear finale, mute, late cue cancellation, Skip and replay passed.')
