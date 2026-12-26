import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import * as T from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {drawObject} from '../src/world.js'
import {gardenCrop,edits,lockCue,lockMark,keyPose,introEnd,travelEnd} from '../src/lock.js'

const notes=[]
const parameter=()=>({setValueAtTime(){},setTargetAtTime(){},linearRampToValueAtTime(){},exponentialRampToValueAtTime(){}})
globalThis.document={addEventListener(){},querySelector(){return {setAttribute(){},querySelector:()=>({})}}}
globalThis.window={AudioContext:class{
  state='running'
  currentTime=1
  createOscillator(){
    const record={connect(){},frequency:{setValueAtTime(hz){record.hz=hz}},stop(){},start(t){record.at=t}}
    notes.push(record)
    return record
  }
  createGain(){return {gain:parameter(),connect(){}}}
}}
globalThis.fetch=()=>Promise.reject(Error('Offline audio test'))
const audio=await import('../src/audio.js')
for(let i=1900;i<=new Date().getFullYear();i++){
  const year=String(i),pitches=edits('',year).map(audio.yearPitch)
  assert.equal(new Set(pitches).size,4)
  for(let j=0;j<4;j++){
    const one=edits(year.slice(0,j),year.slice(0,j+1))
    assert.deepEqual(one.map(audio.yearPitch),[pitches[j]])
  }
}
assert.equal(edits('1998','1999').length,1)
assert.equal(edits('2000','2000').length,0)
const down=edits('2000','').map(audio.yearPitch)
assert(down.every((n,i)=>!i||down[i-1]>n))
audio.setSound(true)
audio.yearNotes(edits('','2000'))
assert.equal(notes.length,8)
assert(notes[6].at>notes[4].at&&notes[4].at>notes[2].at)
audio.setSound(false)
audio.yearNotes(edits('2000',''))
assert.equal(notes.length,8)
console.log('Every supported year plays four distinct pitches. Paste, replacement, descending deletion and mute passed.')

const data=readFileSync('dist/models/lock.glb')
const {scene:model}=await new GLTFLoader().parseAsync(data.buffer.slice(data.byteOffset,data.byteOffset+data.byteLength),'')
const root=new T.Group(),node={}
root.add(model);model.position.y=-.41
model.traverse(n=>{node[n.name]=n})
const o={root,model,node,name:'lock',goldKey:node.Key,gloss:new T.PointLight()}
node.Key.removeFromParent()
assert.equal(node.Shackle.parent,node.West)
assert.equal(node.WingR.parent,node.East)
const enter=lockCue(introEnd,0)
assert(enter.walk===1&&enter.ready===1&&enter.peek===0)
assert(lockCue(3).peek===1&&lockCue(.62).light===1)
for(const [w,h] of [[320,568],[390,844],[430,932],[768,1024],[1440,900],[844,390]]){
  for(const aspect of [.46,.65,1,1.8])for(let j=0;j<=100;j++){
    const crop=gardenCrop(w,h,aspect,j/100)
    assert(crop.x<=0&&crop.y<=0&&crop.x+crop.width>=w&&crop.y+crop.height>=h)
    assert(Math.abs(crop.width/crop.height-aspect)<1e-6)
  }
  globalThis.innerWidth=w;globalThis.innerHeight=h
  const r=Math.min(w*.72,h*.34,395),size=Math.min(w*.286,h*.16)
  const rect={width:r,height:r,top:80,left:(w-r)*.5}
  const anchor=[w*.5,80+r*.5]
  let split=0
  for(let i=0;i<=Math.ceil(60*travelEnd);i++){
    const t=i/60,c=lockCue(introEnd,t)
    const a=lockMark(c,1,w,anchor,r,size,t),b=lockMark(c,-1,w,anchor,r,size,t)
    assert(a.x>=size*.44&&b.x<=w-size*.44)
    assert(a.x<=b.x&&a.y<80+r)
    const key=keyPose(c,b,rect,t)
    root.position.set(0,h*.5-anchor[1],0);root.scale.setScalar(r/3.22)
    drawObject(o,{lockCue:c,opening:t,key,px:.52,py:-.22},t)
    root.updateMatrixWorld()
    assert(c.split>=split&&Number.isFinite(o.goldKey.position.z))
    split=c.split
    if(t<1.31)assert.equal(node.Shackle.position.y,.55)
    if(t<1.86)assert(node.West.position.x===0)
    if(t>.86&&t<1.5){
      assert(Math.abs(key.x-w*.5)<.01&&Math.abs(key.y-(80+.571*r))<.01)
      assert(key.depth<r*.16&&key.depth>r*.12)
    }
    if(t>2.8){
      assert(node.West.position.x<-1&&node.East.position.x>1)
      assert(node.Shackle.rotation.y>1.4)
      assert(!node.Key.visible)
    }
  }
  assert(!node.Locket.visible)
}
console.log('Lock assembly, keyhole alignment, turn, hinge, panel separation and dive verified at six sizes.')
