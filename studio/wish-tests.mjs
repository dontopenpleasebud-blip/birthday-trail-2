import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import * as T from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {drawObject} from '../src/world.js'
import {poseBear} from '../src/acting.js'
import {flower} from '../src/botany.js'
import {stationery,farewellDuration} from '../src/wishes.js'

globalThis.self=globalThis
globalThis.createImageBitmap=async()=>({width:128,height:128})
async function load(name){
  const data=readFileSync('dist/models/'+name+'.glb')
  const {scene:model}=await new GLTFLoader().parseAsync(data.buffer.slice(data.byteOffset,data.byteOffset+data.length),'')
  const node={},root=new T.Group()
  root.add(model)
  model.traverse(n=>{node[n.name]=n})
  return {name,model,root,node}
}

const desk=await load('desk')
desk.lamp=new T.PointLight()
assert(desk.node.Bureau&&desk.node.Quill)
assert(Math.abs(desk.node.Quill.position.x-1.411)<.01)
for(const [w,h] of [[320,568],[390,844],[430,932],[740,360],[768,1024],[1440,900]]){
  const width=desk.width=h<=680?Math.min(.90*w,.42*h,320):Math.min(.93*w,.46*h,476)
  desk.model.position.y=-.72
  desk.root.scale.setScalar(width/4.4)
  drawObject(desk,{featherAt:1},1.12)
  assert(desk.node.Quill.rotation.z>.12)
  assert(desk.lamp.intensity>0)
  const wick=desk.model.localToWorld(new T.Vector3(-1.45,1.427,-.01))
  assert(Math.abs(wick.x/width+.3295)<.004)
  assert(Math.abs(.341-wick.y/width-.273*.682)<.005)
  const bounds=new T.Box3().setFromObject(desk.root,true)
  assert(bounds.min.x>=-width/2&&bounds.max.x<width/2)
}
for(const name of ['mochi','cocoa']){
  const o=await load(name)
  poseBear(o,'idle',0,0)
  const height=o.model.position.y
  poseBear(o,'whisper',0,0)
  const first=o.node.Head.rotation.x
  assert(o.model.position.y<height)
  poseBear(o,'whisper',.38,0)
  if(name==='cocoa')assert(o.node.Head.rotation.x-first>.17)
  poseBear(o,'secret',1,0)
  assert(o.node.Head.rotation.x<first)
}
for(const keep of [true,false]){
  let last=stationery(0,keep)
  for(let i=1;i<=120;i++){
    const p=stationery(i*farewellDuration/120,keep)
    for(const k of Object.keys(last))assert(p[k]>=last[k]&&p[k]<=1)
    assert(!p.seal||p.insert===1)
    if(keep)assert.equal(p.seal,0)
    else assert.equal(p.heart+p.dissolve,0)
    last=p
  }
  assert.equal(last.heart,keep?1:0)
  assert.equal(last.seal,keep?0:1)
  assert.equal(last.lift,1)
}
for(const limited of [true,false]){
  const bloom=flower(3,limited)
  const bud=bloom.scale.x
  bloom.grow({time:2,open:1})
  assert(bloom.scale.x>bud)
}
console.log('Six desk layouts, quill, flame, seated whisper, listening nod, raised gaze, two private endings and bloom passed.')
