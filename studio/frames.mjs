// Bake the same arm, eyelid and head poses for phones with WebGL turned off.
import {poseBear,poses} from '../src/acting.js'
import * as T from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {readFileSync,writeFileSync} from 'node:fs'
globalThis.self=globalThis
globalThis.createImageBitmap=async()=>({width:128,height:128})
const result={}
for(const name of ['mochi','cocoa']){
  const buffer=readFileSync('dist/models/'+name+'.glb')
  const {scene:model}=await new GLTFLoader().parseAsync(buffer.buffer.slice(buffer.byteOffset,buffer.byteOffset+buffer.length),'')
  const node={},root=new T.Group()
  root.add(model)
  model.traverse(n=>{node[n.name]=n})
  const o={name,model,node,root}
  if(name==='cocoa'){
    o.mini=new T.Group()
    node.Bear.add(o.mini)
  }
  const data=result[name]=[]
  const gestures=process.argv.includes('--sleep')?{sleep:20}:process.argv.includes('--seated')?{whisper:13,secret:7,hug:10,nestle:5}:poses
  for(let [act,count] of Object.entries(gestures))for(let i=0;i<count;i++){
    poseBear(o,act,i/(count-1),1)
    // CSS moves the whole fallback sprite up during a jump.
    if(act==='jump')model.position.y=-1
    root.updateMatrixWorld(true)
    const all={}
    for(let key of ['Bear','Head','EarL','EarR','Flush','Ribbon','Smile','Pout','Lids','BrowR','BrowL','EyeR','EyeL','ArmL','ArmR','LegL','LegR']){
      const m=node[key]
      all[key]=[key==='Bear'?m.matrixWorld.elements.slice():m.matrix.elements.slice(),m.visible]
    }
    if(o.mini)all.Instant=[o.mini.matrix.elements.slice(),o.mini.visible]
    data.push({act,i,all})
  }
}
writeFileSync(process.argv[2],JSON.stringify(result))
