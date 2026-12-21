import assert from 'node:assert/strict'
import {installCamera,zoomGallery} from '../src/camera.js'
import {personalise} from '../dist/personal.js'

// Deterministic controls and pointer input without browser or sensor access.
const nodes=new Map()
function find(key){
  if(!nodes.has(key))nodes.set(key,{
    style:{setProperty(name,value){this[name]=Number(value)}},dataset:{},
    querySelector:find,classList:{toggle(){}},setAttribute(){},removeAttribute(){},
    clientWidth:300,clientHeight:400,addEventListener(){},setPointerCapture(){},
    replaceChildren(image){nodes.set('img',image)},
    getBoundingClientRect:()=>({left:0,top:0,width:300,height:400})
  })
  return nodes.get(key)
}
globalThis.document={querySelector:find}
const pictures=[1,2,3].map(i=>({ext:'webp',firstPrint:i===3}))
const album=personalise({}, {pictures},false)
assert.equal(album.printPhoto,3)
const s={chapter:'snapshot'},audio=[],opened=[]
const frame=installCamera(s,album,i=>({style:{},i}),i=>opened.push(i),{fx:name=>audio.push(name)})
const print=find('#keepsake'),shutter=find('#shutter')
shutter.onclick()
frame(.16)
s.chapter='portrait'
frame(5)
assert.equal(s.camera.t,.16)
s.chapter='snapshot'
frame(.32)
assert.equal(s.camera.step,'printing')
assert(s.camera.flash>.99)
shutter.onclick()
s.chapter='balloons'
frame(5)
assert.equal(s.camera.t,.48)
assert.equal(s.camera.flash,0)
s.chapter='snapshot'
frame(.82)
assert(find('#snapshot').style['--feed']>0&&find('#snapshot').style['--feed']<1)
print.onclick()
assert.equal(opened.length,0)
frame(1.6)
assert.equal(find('#snapshot').style['--develop'],1)
print.onclick()
assert.deepEqual(opened,[2])
find('#another').onclick()
frame(3)
print.onclick()
assert.deepEqual(opened,[2,2])
assert.equal(find('#another').textContent,'Print again')
assert.deepEqual(audio,['shutter','shutter'])
s.reduced=true
installCamera(s,personalise({}, {pictures:pictures.slice(0,1)},false),i=>({style:{},i}),i=>opened.push(i),{fx(){}})
shutter.onclick()
assert.equal(s.camera.flash,0)
print.onclick()
assert.equal(opened.at(-1),0)
assert.equal(find('#another').textContent,'Print again')

const slides=[],reset=zoomGallery(find('#gallery'),delta=>slides.push(delta))
const view=find('.viewfinder')
const pointer=(type,id,x,y)=>view['onpointer'+type]({type:'pointer'+type,pointerId:id,button:0,clientX:x,clientY:y})
reset()
pointer('down',1,100,200)
pointer('down',2,200,200)
pointer('move',2,300,200)
assert.equal(find('#fit').textContent,'200%')
pointer('up',2,300,200)
pointer('move',1,120,210)
assert.match(find('img').style.transform,/70px,10px/)
pointer('up',1,120,210)
assert.equal(slides.length,0)
find('#fit').onclick()
pointer('down',1,280,100)
pointer('up',1,40,100)
assert.deepEqual(slides,[1])
console.log('Camera passes first print, reprint, one photo, reduced motion, pinch, drag and swipe.')
