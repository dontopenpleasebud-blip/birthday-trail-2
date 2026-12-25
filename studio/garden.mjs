import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {Group} from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {flower} from '../src/botany.js'
import {handwriting} from '../src/ink.js'
import {choreography} from '../src/acting.js'
import {wingPose} from '../src/portrait.js'
import {drawObject} from '../src/world.js'

for(const economy of [false,true])for(let i=0;i<3;i++){
  const bloom=flower(i,economy)
  const attr=bloom.geometry.attributes
  const petals=attr.position.count-56*7-6*(economy?8*7:12*11)
  assert.equal(petals,34*(economy?8*7:12*11))
  bloom.grow({open:1,time:3})
  const before=attr.position.array.slice()
  for(const scatter of [.2,.55,.94,1,.56,0]){
    bloom.grow({open:1,scatter,time:3})
    assert(attr.position.array.every(Number.isFinite))
    assert(attr.color.array.every(Number.isFinite))
    if(scatter===1)assert.equal(bloom.scale.x,0)
  }
  assert.deepEqual(attr.position.array,before)
  bloom.grow({open:.21,time:3})
  assert.notDeepEqual(attr.position.array,before)
}

const bytes=readFileSync('dist/models/butterfly.glb')
const {scene}=await new GLTFLoader().parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.byteLength),'')
const node={},root=new Group()
scene.traverse(o=>node[o.name]=o)
root.add(scene)
for(let i=0;i<2;i++){
  const at=t=>wingPose(i,6,t,4,false)
  for(let j=0;j<=100;j++){
    const pose=at(4+3.2*j/100)
    root.scale.setScalar(1)
    drawObject({name:'butterfly',node,root,el:{dataset:{fly:0}}},{wings:[pose]},4)
    root.updateMatrixWorld()
    root.traverse(o=>assert(o.matrixWorld.elements.every(Number.isFinite)))
    assert.equal(node.Left.rotation.y,-node.Right.rotation.y)
  }
  assert(Math.abs(at(4).x-at(5.59).x)>.8)
  assert(Math.abs(at(4).x-at(7.2).x)<.0001)
  assert(Math.abs(at(4).y-at(7.2).y)<.0001)
  assert.equal(wingPose(i,0,5.59,4,true).lift,0)
}

let marks=0,pressure=new Set()
const context={setTransform(){},clearRect(){marks=0},createLinearGradient:()=>({addColorStop(){}}),
  beginPath(){},moveTo(){},lineTo(){},stroke(){marks++;pressure.add(this.lineWidth)}}
const write=handwriting({getContext:()=>context,width:480,parentElement:{classList:{add(){}}}})
write(0);assert.equal(marks,0)
write(.43);const first=marks
write(1);assert(first>0&&marks>first*1.5&&pressure.size>100)
const end=marks
write(1);assert.equal(marks,end)
write(.43);assert.equal(marks,first)
write(1);assert.equal(marks,end)

for(const [w,h] of [[320,568],[390,844],[430,932],[768,1024],[1440,900],[844,390]]){
  globalThis.innerWidth=w;globalThis.innerHeight=h
  const el=art=>({dataset:{art},style:{setProperty(){}},
    getBoundingClientRect:()=>({left:0,top:h*.71,width:w,height:Math.max(71,h*.133)})})
  const state={chapter:'portrait',elapsed:0,walk:0}
  const play=choreography(state,[el('mochi'),el('cocoa')],{garden:el(),pair:el()})
  let start
  for(let j=0;j<681;j++){
    state.elapsed=j/60;play(1/60)
    const {mochi:m,cocoa:c}=state.cast,g=state.gift
    if(g)assert(g.x>g.size*.5&&g.x<w-g.size*.5)
    if(j===240){assert.equal(c.action,'haul');start=c.x;assert(g.x>m.x)}
    if(j===420){assert.equal(m.action,'offer');assert.equal(c.action,'offer');assert(c.x<start)}
    if(j===540){assert.equal(c.action,'rosy');assert(g.x<m.x+.4*m.width)}
    if(j===660)assert(!g)
  }
  state.reduced=true;play(.1)
  assert(state.gift)
  state.chapter='snapshot';play(.1)
  assert(!state.gift)
}
console.log('Garden passed. Petals reverse, both visitors return, ink replays and the bouquet changes paws at six viewport sizes.')
