import {readFileSync} from 'node:fs'
import {scrollMotion,boothMark,skirtBooth,nearFlames,nearestMemory,qualityBudget,regulator} from '../src/layout.js'
import {flamePosition} from '../src/world.js'
import assert from 'node:assert/strict'
import {choreography} from '../src/acting.js'
import {crossing} from '../src/bridges.js'
import {bubblePlacement,topic} from '../src/dialogue.js'
const scenes=['portrait','snapshot','balloons','cake','wish','finale']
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
  const cameraWidth=Math.min(w*.68,h*(h<=650?.38:.42),418)
  const booth=anchor(1,.445,cameraWidth)
  const play=choreography(state,actors,{pair:mock(),booth,cake:anchor(3,.49,Math.min(h*.5,w)),secret:anchor(4,.36,90),embrace:anchor(5,.73,90)})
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
      // Full square covers the painted bear, miniature camera and tap target.
      const rect=booth.getBoundingClientRect()
      for(const [from,to,half] of [[.014,.735,.5],[.57,1.19,.26],[1.19,1.19+64/cameraWidth,82/cameraWidth]]){
        const overlapY=y+width/2>rect.top+from*cameraWidth&&y-width/2<rect.top+to*cameraWidth
        if(overlapY&&pos>.1&&pos<1.9)assert(Math.abs(x-w/2)-width*.5>=half*cameraWidth,
          'bear in camera, paper or button at '+[w,h,pos,from,x,y,width].join(','))
      }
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
    for(let i=0;i<scenes.length-1;i++){
      const start=direction===1?i:scenes.length-1-i,mid=start+direction*.5
      for(let f=1;f<=45;f++)tick(start+direction*f/90)
      assert.equal(state.cast.mochi.action,Math.floor(mid)>=2?'together':'walk')
      const still=pause(mid,92)
      assert(['wave','listen'].includes(still.action))
      assert(Math.abs(still.y-h/2)<h*.08)
      const alive=pause(mid,11)
      assert(still.u!==alive.u||still.action!==alive.action)
      for(let f=1;f<=45;f++)tick(mid+direction*f/90)
      const end=pause(start+direction,174)
      if(state.chapter==='snapshot'){
        assert.equal(state.cast.cocoa.action,'shoot')
        assert(['cheeks','star','shy','kiss'].includes(end.action))
        assert(Math.abs(end.x-w/2)>cameraWidth*.255+end.width*.33)
        let last=end.action
        for(let shot=1;shot<=6;shot++){
          state.camera={step:'printing',t:.92,shot,pose:['kiss','shy','star','cheeks'][shot%4]}
          const frame=tick(start+direction)
          assert.notEqual(frame.action,last)
          assert.equal(state.cast.cocoa.u,1)
          last=frame.action
        }
        state.camera={step:'idle',shot:0}
      }
      if(state.chapter==='balloons'){
        state.popTime=state.elapsed
        pause(start+direction,16)
        for(const o of Object.values(state.cast)){assert.equal(o.action,'ears');assert.equal(o.u,1)}
        assert.notEqual(pause(start+direction,68).action,'ears')
      }
      if(state.chapter==='wish')assert.equal(end.action,'whisper')
      if(state.chapter==='finale')assert.equal(end.action,'hug')
    }
  }
  console.log(w+'×'+h,'paused and reversed at all five boundaries, largest single-frame displacement',Math.round(peak*1000)/10+'% of viewport height')
  assert(peak<.021)
}
for(const [w,h] of [[320,568],[390,844],[430,932],[768,1024],[1440,900]])checkMovement(w,h)
assert.equal(topic({chapter:'cake',phase:'served'}),'served')
assert.equal(topic({chapter:'wish'}),'wish')
assert.equal(topic({chapter:'finale'}),'finale')
assert.equal(topic({chapter:'balloons',popAt:[1,2,3,4]}),'popped')

// Rotate the screen and reverse at different points in the print cycle.
for(const [w,h] of [[320,568],[390,844],[430,932],[768,1024],[1440,900],[844,390],[568,320]]){
  const d=Math.min(.68*w,h*(h<=520?.47:h<=650?.38:.42),h<=520?220:418)
  const rect={left:(w-d)/2,top:h*.5-d*.5,width:d}
  const mark=boothMark(rect,w,h)
  for(const side of [-1,1]){
    for(let n=0;n<=100;n++){
      const y=mark.y+Math.sin(n/100*Math.PI*2)*d
      const r=skirtBooth(rect,w,h,side,w*.5,y,mark.size,n/100)
      assert(r.width>=44-1e-6)
      const dx=Math.abs(r.x-w*.5)-r.width*.5
      const top=y-r.width*.5-rect.top,bottom=y+r.width*.5-rect.top
      if(top<.735*d&&bottom>.014*d)assert(dx>=.5*d)
      if(top<1.19*d&&bottom>.57*d)assert(dx>=.26*d)
      if(top<1.19*d+64&&bottom>1.19*d)assert(dx>=82)
    }
  }
  for(const size of [Math.min(.95*w,.48*h),Math.min(w,.54*h)]){
    const wicks=Array.from({length:4},(_,i)=>flamePosition(i))
    for(const [x,y] of wicks)assert(nearFlames(x/100,y/100-.035,size,wicks))
    for(const [u,v] of [[.05,.05],[.5,.48],[.5,.89],[.965,.91],[.98,.1]])assert(!nearFlames(u,v,size,wicks))
  }
  const normal=qualityBudget(w,h,3),limited=qualityBudget(w,h,3,true)
  assert(normal>=limited&&limited<=1.2)
}
const rate=regulator(1.85)
assert.equal(rate(95,16),1.85)
for(let i=0;i<18;i++)rate(58,16)
assert(rate(16,16)<1.85)
for(let i=0;i<550;i++)rate(16,16)
assert.equal(rate(16,16),1.85)
const card={getBoundingClientRect:()=>({left:0,top:0,width:32,height:36})}
assert.equal(nearestMemory([card],-4,20),card)
assert.equal(nearestMemory([card],-9,20),null)
console.log('Camera and print clearance, flame hit zones, small card targets and adaptive quality verified.')

// The print and actors now have their own rows. Check both paths through
// every beat, including a direction reversal while the motor is running.
for(const [w,h] of [[320,568],[360,640],[390,844],[430,932],[768,1024],[1440,900],[844,390],[568,320]]){
  globalThis.innerWidth=w;globalThis.innerHeight=h
  const d=h<=520?155:h<=690?Math.min(.65*w,.32*h):Math.min(.68*w,.38*h,394)
  const height=Math.max(75,Math.min(h*(h<=690?.133:.15),180))
  let shift=0
  const booth={getBoundingClientRect:()=>({top:h*.23-shift,width:d,left:(w-d)*.5,height:1.19*d})}
  const photoStage={getBoundingClientRect:()=>({top:booth.getBoundingClientRect().top+d*1.19+4,height})}
  const mock=art=>({style:{setProperty(){}},dataset:{art}})
  const state={elapsed:0,walk:0,chapter:'snapshot'}
  const play=choreography(state,[mock('mochi'),mock('cocoa')],{pair:mock(),booth,photoStage})
  const frames=60
  for(let j=0;j<frames*12;j++){
    const time=j/frames
    const clock=time-2.88
    state.elapsed=time
    state.camera={step:clock<0?'idle':clock<.86?'focus':clock<4.09?'printing':'ready',
      t:Math.max(clock,0),prep:time,shot:1,pose:'kiss'}
    shift=(time>9?Math.sin((time-9)*Math.PI*2)*.41*h:0)
    play(1/frames)
    const top=booth.getBoundingClientRect().top
    const row=photoStage.getBoundingClientRect()
    for(const {x,y,width} of Object.values(state.cast)){
      const left=Math.abs(x-w/2)-width/2
      for(const [a,b,breadth] of [[top+.014*d,top+.735*d,.50*d],[top+.57*d,top+1.19*d,.26*d],[row.top+height+6,row.top+height+50,82]]){
        if(y+width/2>a&&y-width/2<b)assert(left>=breadth-.01,'collision '+[w,h,time,x,y,width,a,b,breadth].join(','))
      }
      if(time>1.3&&time<9&&row.top+height<h){
        assert(width>=44)
        assert(y-width*.5>=top+d*1.19&&y+width*.5<row.top+height+6,'row '+[w,h,time,x,y,width].join(','))
      }
    }
  }
}
console.log('Camera, paper, print button and full bear bounds clear through eight sizes, including reversed scroll.')

const css=readFileSync('dist/birthday.css','utf8')
assert.doesNotMatch(css,/scroll-snap-(?:type|align):\s*(?!none)[a-z]/i)
for(const hz of [60,90,120,144]){
  const step=scrollMotion(),dt=1/hz
  let walk=0
  for(let i=0;i<2*hz;i++){
    const direction=i<hz?1:-1
    // Wheel events only on alternate frames, then a direction change.
    const sample=step(i*dt*1000,i%2?0:direction*660*dt,dt)
    assert(sample.active)
    walk+=(sample.velocity-walk)*sample.blend
    if((i%hz)>hz*.3)assert(walk*direction>.85)
  }
  assert(step(2100,0,dt).active)
  const settled=step(2260,0,dt)
  assert(!settled.active&&Math.abs(settled.velocity)<.01)
}
console.log('Free scroll, input gaps, reversal and settling at 60/90/120/144 Hz passed.')
