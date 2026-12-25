// Sample the same joint, nose, saucer and portion transforms as the page.
import {readFileSync,writeFileSync} from 'node:fs'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import * as T from 'three'
import {poseBear} from '../src/acting.js'
import {taste,stripFrames,lastBite} from '../src/sharing.js'
import {setTable,passSlices} from '../src/serving.js'
import {pastryCostume} from '../src/world.js'
globalThis.self=globalThis
globalThis.createImageBitmap=async()=>({width:256,height:256})
const actors=await Promise.all(['mochi','cocoa','cake'].map(async name=>{
  const bytes=readFileSync('site/models/'+name+'.glb')
  const {scene:model}=await new GLTFLoader().parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.byteLength),'')
  const root=new T.Group(),node={},slices=[]
  root.add(model)
  model.traverse(mesh=>{
    node[mesh.name]=mesh
    if(mesh.parent===model&&mesh.name.startsWith('Slice')){
      mesh.userData.baseY=mesh.position.y
      slices.push(mesh)
    }
  })
  return {root,model,node,slices,name,width:2.42}
}))
const cake=actors.pop()
for(const o of actors)pastryCostume(o)
setTable(cake,actors)
const frames={mochi:[],cocoa:[]}
for(let i=0;i<stripFrames;i++){
  const u=i/(stripFrames-1),t=lastBite*u
  for(const o of actors){
    const score=taste(t,o.name==='mochi')
    o.root.position.x=(o.name==='mochi'?-1:1)*(.293*2.42+1.83*(1-score.gather))
    poseBear(o,'taste',u,t)
    o.icing.scale.setScalar(Math.max(.001,score.cream))
  }
  const shared={action:'taste'}
  passSlices(cake,actors,{phase:'served',cutTime:3.65,shareTime:t,cast:{mochi:shared,cocoa:shared}})
  for(const o of actors){
    o.root.updateMatrixWorld(true)
    const all={}
    const copy=(id,obj,show,world=true)=>{
      const matrix=world?obj.matrixWorld.clone():obj.matrix
      if(world)matrix.elements[12]-=o.root.position.x
      all[id]=[matrix.toArray(),show]
    }
    for(const id of ['Bear','Head','EarL','EarR','Flush','Ribbon','Smile','Pout','Lids','BrowR','BrowL','EyeR','EyeL','ArmL','ArmR','LegL','LegR']){
      const m=o.node[id]
      copy(id,m,m.visible,id==='Bear')
    }
    copy('Plate',o.dish.children[0],o.dish.visible)
    for(const {name} of cake.slices)copy(name,o.bite.getObjectByName(name),o.bite.visible)
    for(const name of ['Berry0','GlazePiece']){
      const m=o.bite.getObjectByName(name)
      copy(name,m,m.visible&&o.bite.visible,false)
    }
    o.icing.children.forEach((part,k)=>copy('Dab'+k,part,o.icing.scale.x>.01))
    frames[o.name].push({i,all})
  }
}
writeFileSync(process.argv[2],JSON.stringify(frames))
