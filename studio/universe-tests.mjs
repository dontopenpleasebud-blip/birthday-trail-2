import assert from 'node:assert/strict'
import {favourites,orbitPoint,fan,orbitLayout} from '../src/orbit.js'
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
assert(dist('index.html').includes('src="run.js?v=ruby4"'))
assert(dist('index.html').includes('href="story.js?v=ruby4"'))
assert(dist('run.js').includes("./story.js?v=ruby4"))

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
assert.deepEqual(favourites(10,[7,6,5,4,2],10),[6,5,4,3,1,0,2,7,8,9])
const stages=[[301,164,5],[374,269,5],[413,297,6],[476,183,5],[550,259,7],[670,300,8],[737,338,9],[753,253,9],[882,297,10],[1058,356,10]]
for(const [w,h,expected] of stages){
  assert.equal(orbitLayout(w,h,10).count,expected)
  for(const available of new Set([1,3,5,expected-1,10])){
    const {count,size}=orbitLayout(w,h,available)
    assert.equal(count,Math.min(available,expected))
    assert(size>=44)
    const map=starMap(w,h)
    assert(!map.heart.includes('NaN')&&map.heart.endsWith('Z')&&map.links.length)
    for(let frame=0;frame<1440;frame++){
      const boxes=[]
      for(let i=0;i<count;i++){
        const {a}=fan(i,count,3,Math.PI*frame/720)
        const p=orbitPoint(a,w,h)
        const r=size*.5*p.scale
        const dx=r*(1+1.1*Math.abs(Math.sin(p.angle)))
        const dy=r*(1.1+Math.abs(Math.sin(p.angle)))
        assert(Math.abs(p.x)+dx<w*.5&&Math.abs(p.y)+dy<h*.5)
        if(Math.abs(p.x)<.18*w+dx){
          assert(Math.abs(p.depth)>w*.125+dx*Math.abs(Math.sin(p.yaw)))
          assert.equal(p.y>0,p.depth>0)
        }
        for(const b of boxes)assert(Math.abs(b.x-p.x)>b.dx+dx||Math.abs(b.y-p.y)>b.dy+dy,
          'photo overlap at '+w+' frame '+frame)
        boxes.push({...p,dx,dy})
      }
    }
  }
}
console.log('Verified favourite order, responsive loops, tilted frames, front/rear depth and single-pass glass.')
