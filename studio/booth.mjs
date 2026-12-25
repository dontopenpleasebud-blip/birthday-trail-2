import assert from 'node:assert/strict'
import {installCamera,zoomGallery} from '../src/camera.js'
import {prepare,expose,photoScore,curtain,optics} from '../src/photography.js'
import {paperCurve} from '../src/film.js'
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
pictures[2].printCaption='My first print'
pictures[2].printDate='12 May'
const album=personalise({}, {pictures},false)
assert.equal(album.printPhoto,3)
const s={chapter:'snapshot'},audio=[],opened=[]
const frame=installCamera(s,album,i=>({style:{},i,complete:true,naturalWidth:640,naturalHeight:768,src:'print'+i}),i=>opened.push(i),{fx:name=>audio.push(name)})
const print=find('#keepsake'),shutter=find('#shutter')
shutter.onclick()
assert.equal(find('.ink').textContent,'My first print')
assert.equal(find('.when').textContent,'12 May')
frame(.16)
s.chapter='portrait'
frame(5)
assert.equal(s.camera.prep,.16);assert.equal(s.camera.t,0)
s.chapter='snapshot'
frame(prepare-.16+.54)
assert.equal(s.camera.step,'focus')
assert(s.camera.focus>.99&&s.camera.move>.98)
frame(.37)
assert.equal(s.camera.step,'printing')
assert(s.camera.flash>.99)
shutter.onclick()
s.chapter='balloons'
frame(5)
assert(Math.abs(s.camera.t-.91)<.001)
assert.equal(s.camera.flash,0)
s.chapter='snapshot'
frame(.82)
assert(find('#snapshot').style['--feed']>0&&find('#snapshot').style['--feed']<1)
print.onclick()
assert.equal(opened.length,0)
assert.equal(s.camera.developedImage,undefined)
frame(2.46)
assert.equal(find('#snapshot').style['--develop'],1)
print.onclick()
assert.deepEqual(opened,[2])
assert.equal(s.camera.developedImage,find('img'))
find('#another').onclick()
frame(7)
print.onclick()
assert.deepEqual(opened,[2,2])
assert.equal(find('#another').textContent,'Print again')
assert.deepEqual(audio,['shutter','shutter'])
let last=s.camera.pose
for(let j=0;j<9;j++){
  shutter.onclick()
  assert.notEqual(s.camera.pose,last)
  last=s.camera.pose
  frame(9)
}
assert(optics(expose).aperture>.9&&optics(.67).aperture<.02&&optics(1.09).aperture<.02)
let feed=0
for(let i=0;i<490;i++){
  const o=optics(i/100)
  assert(o.feed>=feed&&o.feed<=1)
  feed=o.feed
  const rows=paperCurve(feed,i/100)
  assert.equal(rows[0].y,0)
  for(let k=1;k<rows.length;k++)assert(rows[k].y>=rows[k-1].y)
  assert(rows.at(-1).y<=1)
}
const story=new Set()
for(let i=0;i<(prepare+curtain)*60;i++){
  const time=i/60
  const camera={prep:time,t:Math.max(0,time-prepare),step:'focus',pose:'kiss'}
  for(const side of [-1,1])story.add(photoScore(camera,side).action)
}
for(const act of ['scoop','tidy','direct','kiss','shoot','study','walk','lookPrint','jump','clap'])assert(story.has(act),act)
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
