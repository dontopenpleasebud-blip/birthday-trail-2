import assert from 'node:assert/strict'
import {favourites,orbitPoint,fan} from '../src/orbit.js'
import {heartStar,starMap} from '../src/sky.js'
import {mountRuby,rubyBuild,fragment} from '../src/ruby.js'
import {personalise} from '../dist/personal.js'
import {birthday} from '../dist/content.js'
import * as T from 'three'
import {readFileSync} from 'node:fs'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'

const album=personalise(birthday,{pictures:Array.from({length:10},(_,i)=>({ext:'webp',favourite:i%2===1}))},false)
assert.deepEqual(favourites(album.photos.length,album.favourites),[1,3,5,7,9])
assert.deepEqual(favourites(6,[5,0,5,20,1.5]),[4,0,1,2,3])
assert.equal(birthday.notes.length,5)
for(let count=1;count<=10;count++){
  const active=favourites(count,[10,6,5,2,1])
  assert.equal(active.length,Math.min(count,5))
  assert.equal(new Set(active).size,active.length)
  assert(active.every(i=>i>=0&&i<count))
}

// Check the actual distributed GLB and the compiled bundle together.
const dist=name=>readFileSync('dist/'+name,'utf8')
const bytes=readFileSync('dist/models/heart.glb')
const {scene}=await new GLTFLoader().parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.byteLength),'')
const mesh=scene.getObjectByProperty('isMesh',true)
assert(mesh)
const story=dist('story.js')
assert(story.includes(rubyBuild)&&story.includes('vec4(col*coverage,coverage)'))
assert(!story.includes('.81+.16*rim+.03*bloom'))
assert(dist('index.html').includes('src="run.js?v=ruby3"'))
assert(dist('index.html').includes('href="story.js?v=ruby3"'))
assert(dist('run.js').includes("./story.js?v=ruby3"))

const time=mountRuby(mesh)
assert.equal(time,mesh.material.uniforms.time)
assert.equal(mesh.material.name,rubyBuild)
assert.equal(mesh.material.fragmentShader,fragment)
let drawn=0
scene.traverseVisible(node=>{if(node.isMesh)drawn++})
assert.equal(drawn,1,'one surface for the jewel, including its depth')
assert.equal(mesh.children.length,0,'no coplanar mask competing for depth')
assert.equal(mesh.material.blending,T.NoBlending)
assert(!mesh.material.transparent&&mesh.material.depthWrite&&mesh.material.depthTest&&mesh.material.colorWrite)
assert.match(mesh.material.fragmentShader,/vec4\(col\*coverage,coverage\)/)
for(let j=0;j<38;j++)assert(heartStar(j/38).every(p=>p>=0&&p<=100))

// Compare conservative boxes including the extra corner width from rotation.
for(const [width,height] of [[320,568],[390,844],[430,932],[844,390],[768,1024],[1440,900]]){
  const small=height<=720
  const w=Math.min(width*(small?.92:.96),height*(small?.51:.59),694)
  const h=Math.min(width*(small?.64:.69),height*(small?.27:.32),381)
  const map=starMap(w,h)
  assert(!map.heart.includes('NaN')&&map.heart.endsWith('Z')&&map.links.length)
  for(let frame=0;frame<1440;frame++){
    const boxes=[]
    for(let i=0;i<5;i++){
      const {a}=fan(i,5,3,Math.PI*frame/720)
      const p=orbitPoint(a,w,h)
      const r=w*.087*p.scale
      const dx=r*(1+1.1*Math.abs(Math.sin(p.angle)))
      const dy=r*(1.1+Math.abs(Math.sin(p.angle)))
      assert(Math.abs(p.x)+dx<w*.5&&Math.abs(p.y)+dy<h*.5)
      if(Math.abs(p.x)<.18*w+dx){
        assert(Math.abs(p.depth)>w*.125+dx*Math.abs(Math.sin(p.yaw)))
        assert.equal(p.y>0,p.depth>0)
      }
      for(const b of boxes)assert(Math.abs(b.x-p.x)>b.dx+dx||Math.abs(b.y-p.y)>b.dy+dy,
        'photo overlap at '+width+' frame '+frame)
      boxes.push({...p,dx,dy})
    }
  }
}
console.log('Orbit pins, six full rotations, rotated card clearance, glass depth and star maps passed.')
