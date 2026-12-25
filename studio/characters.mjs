import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import * as T from 'three'
import {choreography,bear,linkPaws,poseBear,poses} from '../src/acting.js'
import {memory,wake,notice,touchBear,expression} from '../src/personality.js'

globalThis.self=globalThis
globalThis.createImageBitmap=async()=>({width:160,height:160})
const rigs=await Promise.all(['mochi','cocoa'].map(async (name,i)=>{
  const b=readFileSync('dist/models/'+name+'.glb')
  const {scene:model}=await new GLTFLoader().parseAsync(b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength),'')
  const node={},root=new T.Group()
  root.add(model)
  model.traverse(n=>{node[n.name]=n})
  for(const key of ['EarL','EarR','EyeL','EyeR','Flush','Ribbon'])assert(node[key],key)
  return {name,node,root,model,width:2.42,side:i?-1:1}
}))
const [mochi,cocoa]=rigs
const point=(obj,...xyz)=>obj.localToWorld(new T.Vector3(...xyz))
poseBear(mochi,'tidy',.5)
assert(point(mochi.node.ArmR,.147,-.274,.168).distanceTo(point(mochi.node.Ribbon,.151,-.08,.04))<.1)
poseBear(cocoa,'rosy',.5)
assert(cocoa.node.Flush.visible&&cocoa.node.Lids.visible)
for(const o of rigs)for(let j=0;j<36;j++){
  poseBear(o,'walk',j/36)
  o.root.updateMatrixWorld()
  const soles=['LegL','LegR'].map(k=>new T.Box3().setFromObject(o.node[k],true).min.y)
  assert(Math.abs(Math.min(...soles)+1)<.027,'planted paw height '+soles)
}
const s={elapsed:0,age:0,cast:{},chapter:'portrait',friends:memory(),walk:0,phase:'lit',waves:{},popAt:[]}
const dt=1/60
const laps={mochi:[],cocoa:[]}
let maxSeparation=0
for(let f=0;f<480;f++){
  s.elapsed+=dt
  if(f===30)s.attention={x:9,y:-9,at:s.elapsed}
  for(const o of rigs){
    const state=s.cast[o.name]={x:-o.side*.308*o.width,y:0,width:o.width,action:'together',u:(f/54+(o.side>0?0:.39))%1}
    o.root.position.x=state.x
    state.look=expression(s,o,state,dt)
    if(state.look.blink>.86)laps[o.name].push(f)
    if(f===71)assert(state.look.hx>.8&&state.look.hy<-.8,'responsive gaze')
  }
  linkPaws(s.cast,2)
  for(const o of rigs){
    bear(o,s,s.elapsed)
    if(f===71)assert(o.node.EyeL.position.x>-.265&&o.node.EyeR.position.x>.296)
  }
  const left=point(mochi.node.ArmR,.147,-.274,.168)
  const right=point(cocoa.node.ArmL,-.147,-.274,.168)
  maxSeparation=Math.max(maxSeparation,left.distanceTo(right))
}
assert(maxSeparation<.118,'walking paw distance '+maxSeparation)
assert(laps.mochi.length&&laps.cocoa.length&&laps.mochi[0]!==laps.cocoa[0])
console.log('Independent blinks and gaze, grounded steps, bow contact and linked paws. Maximum offset',maxSeparation.toFixed(3))

globalThis.innerWidth=390
globalThis.innerHeight=844
const el=art=>({dataset:{art},style:{setProperty(){}},offsetWidth:108,
  getBoundingClientRect(){return {left:141,top:314,width:108,height:108}}})
const play=choreography(s,[el('mochi'),el('cocoa')],{secret:el(),embrace:el(),cake:el(),pair:el()})
const wait=t=>{
  const actions=[]
  for(let j=0;j<Math.round(t/dt);j++){
    s.elapsed+=dt;play(dt)
    for(const {action,u} of Object.values(s.cast))assert((action in poses||action==='taste')&&u>=0&&u<=1)
    const act=s.cast.mochi.action
    if(actions.at(-1)!==act)actions.push(act)
  }
  return actions
}
wait(4)
notice(s,'butterfly');wait(.42)
assert.equal(s.cast.mochi.action,'watch')
assert.equal(s.cast.cocoa.action,'gaze')
const taps=[]
for(let i=0;i<8;i++){
  assert(!touchBear(s,0))
  wait(.31)
  const act=s.cast.mochi.action
  assert.notEqual(taps.at(-1),act)
  taps.push(act)
}
const sleepy=wait(21)
for(const act of ['sit','yawn','stretch'])assert(sleepy.includes(act))
wake(s);wait(.2)
assert.notEqual(s.cast.mochi.action,'sit')
s.chapter='cake';s.phase='served';s.shareTime=.36;wait(.2)
assert(!s.friends.cream)
s.shareTime=1.46;wait(.2)
assert(s.friends.mochiCream)
assert(s.friends.cream)
s.chapter='wish'
const first=wait(3)
assert(first.includes('rescue')&&s.cast.mochi.action==='whisper')
assert(s.friends.cream)
for(let i=0;i<8;i++)assert(!touchBear(s,0))
assert(!touchBear(s,1))
wait(8.2)
for(const i of [0,1,0,1,1])assert(!touchBear(s,i))
assert(touchBear(s,0))
assert(s.friends.secret)
s.chapter='finale';wait(15)
for(const actor of Object.values(s.cast))assert.equal(actor.action,'nestle')
s.chapter='wish';assert(!wait(3).includes('rescue'))
s.chapter='cake';s.phase='assembling';wait(.1)
assert(!s.friends.cream)
s.reduced=true
s.friends=memory()
s.chapter='wish';assert.deepEqual(wait(16),['whisper'])
assert(!s.friends.secret)
for(const i of [1,0,0,1,0])assert(!touchBear(s,i))
assert(touchBear(s,1))
console.log('Passed distinct reactions, idle gestures and wake, first visit, cream, six taps, expiry, replay and reduced motion.')

// A jump straight from the cake bypasses the hand-in-hand walk. Test the
// actual hand targets in that path too, including the wide desktop approach.
for(const [w,h] of [[320,568],[390,844],[430,932],[768,1024],[1440,900]]){
  globalThis.innerWidth=w;globalThis.innerHeight=h
  const model={friends:memory(),chapter:'cake',elapsed:0,phase:'served',walk:0}
  const mark=()=>({...el(),offsetWidth:Math.min(w,h*.5),getBoundingClientRect(){
    return {left:w/2-54,top:h/2-54,width:108,height:108}
  }})
  const move=choreography(model,[el('mochi'),el('cocoa')],{cake:mark(),secret:mark(),pair:el(),embrace:mark()})
  let rescueFrames=0,helpFrames=0
  for(let j=-110;j<690;j++){
    if(j===0)model.chapter='wish'
    if(j===146)model.chapter='finale'
    model.elapsed+=dt
    move(dt)
    const {mochi:left,cocoa:right}=model.cast
    if(left.action==='rescue'&&left.u>.36&&left.u<.72){
      assert(left.contact.amount>.95&&right.contact.amount>.95,[w,left.u,left.contact.dx].join(' '))
      rescueFrames++
    }
    if(left.action==='help'&&left.u>.41&&left.u<.62){
      assert(Math.abs((right.x-left.x)/left.width-.63)<.01)
      helpFrames++
    }
  }
  assert(rescueFrames>28&&helpFrames>30)
}
console.log('All five direct approaches passed the catch and the ribbon handoff.')

// Follow the actual GLB joints through the last embrace.
const paw=o=>point(o.node.ArmR,.147,-.274,.168)
for(const u of [0,.6,1]){
  for(const o of rigs){
    o.root.position.set(-o.side*2.42*.281,0,o.side*2.42*.03)
    poseBear(o,'sleep',u,6.55*u)
    o.root.updateMatrixWorld()
    const awake=u<(o===mochi?.56:.84)
    assert.equal(o.node.EyeL.visible,awake)
    assert.equal(o.node.Lids.visible,!awake)
  }
  if(u===0)assert(paw(cocoa).x>.45)
  else {
    const contact=paw(cocoa).sub(paw(mochi))
    assert(contact.z>0 && contact.length()<.43)
    assert(point(mochi.node.Head,0,.37,0).y<point(cocoa.node.Head,0,.37,0).y-.32)
  }
}
console.log('Mochi leans in, Cocoa reaches around her, and they close their eyes in turn.')
