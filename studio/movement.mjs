import assert from 'node:assert/strict'
import {choreography} from '../src/acting.js'
import {crossing} from '../src/bridges.js'
import {bubblePlacement,topic} from '../src/dialogue.js'
const scenes=['portrait','balloons','cake','wish','finale']
export function checkMovement(w,h){
  globalThis.innerWidth=w;globalThis.innerHeight=h
  const mock=()=>({style:{setProperty(){}},dataset:{}})
  const actors=['mochi','cocoa'].map(art=>({...mock(),dataset:{art}}))
  const state={elapsed:0,waves:{},phase:'lit',walk:0,cheer:0,popAt:[]}
  const dt=1/60
  let scroll=0,peak=0
  const anchor=(chapter,y,width)=>({offsetWidth:width,getBoundingClientRect(){
    return {left:(w-width)/2,top:(chapter-scroll+y)*h-width/2,width,height:width}
  }})
  const play=choreography(state,actors,{pair:mock(),cake:anchor(2,.49,Math.min(h*.5,w)),secret:anchor(3,.36,90),embrace:anchor(4,.73,90)})
  let last=null
  function tick(pos){
    const dir=Math.sign(pos-scroll)
    scroll=pos
    state.chapter=scenes[Math.round(pos)]
    state.crossing=crossing((Math.floor(pos)+1-pos)*h,135,w,h,Math.floor(pos))
    state.walk+=(dir-state.walk)*.21
    state.elapsed+=dt
    play(dt)
    for(const [i,o] of Object.values(state.cast).entries()){
      const {x,y,width}=o
      assert([x,y,width,o.u].every(Number.isFinite))
      assert(width>0&&o.u<=1&&o.u>=0)
      assert(x-width*.38>0&&x+width*.38<w)
      assert(y-width*.42>0&&y+width*.42<h)
      const bubble=bubblePlacement(x,y,width,Math.min(w*.64,225),54,w,h,i===1,true)
      assert(bubble.left>=7&&bubble.left+Math.min(w*.64,225)<=w-7)
      assert(bubble.top>=7&&bubble.top+54<h)
      assert(Math.abs(bubble.left+bubble.tail-x)<width*.25+5)
    }
    const center=state.cast.mochi
    if(last)peak=Math.max(peak,Math.hypot(center.x-last.x,center.y-last.y)/h)
    last=center
    return center
  }
  const pause=(pos,frames)=>{let o;for(let f=0;f<frames;f++)o=tick(pos);return o}
  pause(0,160)
  for(const direction of [1,-1]){
    for(let i=0;i<4;i++){
      const start=direction===1?i:4-i,mid=start+direction*.5
      for(let f=1;f<=45;f++)tick(start+direction*f/90)
      assert.equal(state.cast.mochi.action,'walk')
      const still=pause(mid,92)
      assert(['wave','listen'].includes(still.action))
      assert(Math.abs(still.y-h/2)<h*.08)
      const alive=pause(mid,11)
      assert(still.u!==alive.u||still.action!==alive.action)
      for(let f=1;f<=45;f++)tick(mid+direction*f/90)
      const end=pause(start+direction,174)
      if(state.chapter==='wish')assert.equal(end.action,'whisper')
      if(state.chapter==='finale')assert.equal(end.action,'hug')
    }
  }
  console.log(w+'×'+h,'paused and reversed at all four boundaries, largest single-frame displacement',Math.round(peak*1000)/10+'% of viewport height')
  assert(peak<.021)
}
for(const [w,h] of [[320,568],[390,844],[430,932],[768,1024],[1440,900]])checkMovement(w,h)
assert.equal(topic({chapter:'cake',phase:'served'}),'served')
assert.equal(topic({chapter:'wish'}),'wish')
assert.equal(topic({chapter:'finale'}),'finale')
assert.equal(topic({chapter:'balloons',popAt:[1,2,3,4]}),'popped')
