import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {Group} from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {createSky,layout,push,stepSky,collide,puncture,reactionAt,performanceCue,snap} from '../src/aerostat.js'
import {varieties,rigBalloon,balloonPose} from '../src/flight.js'

function fit(sky,w,h){
  const wide=w>=650&&h>520
  const width=wide?Math.min(.8*w,.75*h,807):Math.min(.92*w,.43*h,480)
  const height=wide?Math.min(.43*w,.38*h,410):Math.min(.74*w,.35*h,396)
  const anchors=wide?[[.05,.17,.20],[.27,0,.19],[.51,.12,.21],[.74,.01,.19]]:
    [[.01,.27,.272],[.234,.01,.257],[.503,.02,.265],[.72,.28,.27]]
  layout(sky,anchors.map(([x,y,k])=>({cx:(x+k/2)*width,cy:y*height+width*k/1.54,w:k*width})),width,height)
}
const minGap=sky=>Math.min(...sky.bodies.flatMap((p,i)=>sky.bodies.slice(i+1).map(q=>
  Math.hypot(q.x-p.x,(q.y-p.y)*.826)-.446*(p.w*p.size+q.w*q.size))))
for(const [w,h] of [[320,568],[360,640],[390,844],[430,932],[768,1024],[1440,900]]){
  const s=createSky()
  fit(s,w,h)
  for(let f=0;f<640;f++){
    stepSky(s,1/60)
    if(f===280)push(s.bodies[1],s.width*.81,0)
    if(f===410){fit(s,390,844);fit(s,w,h)}
    if(f>120)assert(minGap(s)>-1,'unresolved collision '+[w,f,minGap(s)])
    for(const p of s.bodies){
      assert([p.x,p.y,p.vx,p.vy,p.stretch,p.swing,p.tail].every(Number.isFinite))
      assert(p.x>=p.size*p.w*.44&&p.x<=s.width-p.size*p.w*.44)
      assert(p.stretch>.71&&p.stretch<1.3)
    }
  }
  assert(s.hits>0)
}

const pair=createSky()
fit(pair,390,844)
const [a,b]=pair.bodies
Object.assign(a,{x:28,y:130,vx:142})
Object.assign(b,{x:66,y:130,vx:-79})
const momentum=()=>a.vx*a.mass+b.vx*b.mass
const initial=momentum()
assert(collide(a,b)&&a.vx<0&&b.vx>0)
assert(Math.abs(momentum()-initial)<1e-6)
assert(a.dent>0&&b.dent>0)
console.log('Six responsive layouts, impulse separation, momentum, elastic strings and resizing passed.')

for(const [i,name] of varieties.entries()){
  const b=readFileSync('dist/models/'+name+'.glb')
  const glb=await new GLTFLoader().parseAsync(b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength),'')
  const model=glb.scene.clone(),root=new Group(),node={}
  model.animations=glb.animations
  root.add(model)
  model.traverse(v=>node[v.name]=v)
  const o={index:i,model,node,root,el:{}}
  rigBalloon(o)
  const sky=createSky()
  fit(sky,390,844)
  const p=sky.bodies[i]
  const frame=dt=>{stepSky(sky,dt);root.visible=true;balloonPose(o,{sky})}
  frame(3.4);p.held=true
  for(let j=0;j<300;j++){
    frame(1/30)
    assert(node.Inflated.scale.x<=1.06&&node.Inflated.scale.y>.88)
    assert(Math.abs(node.Tie.position.y+1)<.1)
    assert(Math.abs(node.Flight.rotation.z)<.4)
  }
  p.held=false
  frame(.6)
  push(p,-149,7);frame(.02)
  assert.notDeepEqual(o.skin[0].pos.array,o.skin[0].rest)
  assert(puncture(sky,i))
  assert(!puncture(sky,i))
  frame(snap-.09)
  assert.equal(performanceCue(sky,1).action,'ears')
  assert(!p.split&&node.Inflated.visible)
  frame(.128)
  assert(p.split&&!node.Inflated.visible&&o.shreds.every(j=>j.visible))
  frame(.52)
  const acts=[1,-1].map(side=>performanceCue(sky,side).action)
  assert.deepEqual(acts,[['catch','proud'],['gaze','watch'],['catch','catch'],['rosy','rosy']][i])
  frame(.48);assert(!root.visible)
  const replay=createSky(true)
  fit(replay,320,568);stepSky(replay,0)
  root.visible=true
  balloonPose(o,{sky:replay,reduced:true})
  assert(node.Inflated.visible&&node.Inflated.scale.x===1&&node.Tie.position.y<-.99)
  assert(o.shreds.every(j=>!j.visible))
}
const volley=createSky()
fit(volley,390,844)
stepSky(volley,4)
for(const i of [3,1,2,0]){
  puncture(volley,i);stepSky(volley,.28);reactionAt(volley)
}
assert.deepEqual(volley.bursts.map(e=>e.i),[3,1,2,0])
for(const [i,e] of volley.bursts.entries())if(i)assert(e.cue-volley.bursts[i-1].cue>1)
console.log('All four GLB rigs pass a 10-second hold, local dent, anticipation, rupture, matching gesture, rapid taps and replay.')
