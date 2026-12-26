import {mountRuby} from './ruby.js'
import {cake,lightTable} from './cake.js'
export {flamePosition} from './patisserie.js'
import {flower} from './botany.js'
import {lockCue} from './lock.js'
import {qualityBudget,regulator} from './layout.js'
import {bear} from './acting.js'
import {setTable,passSlices} from './serving.js'
import {orbitGallery} from './orbit.js'
import {asset,modelCache} from './resource.js'
import {varieties,rigBalloon,balloonPose} from './flight.js'
import * as T from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js'

const {PI,sin,cos,max,min}=Math
export const clamp=x=>max(0,min(1,x))
const dims={desk:[4.4,.72],flower:[2,0],camera:[3.8,0],butterfly:[2.42,0],posy:[2.42,0],cake:[4.1,1.19],lock:[3.22,.41],heart:[2.4,-.046],star:[2.1,0],balloon:[4.2,-.758],mochi:[2.42,1],cocoa:[2.42,1],envelope:[2.42,0]}
// Costume pieces use local head coordinates so they follow the neck rig.
export function pastryCostume(a){
  const whites=new T.MeshStandardMaterial({color:0xfff8e7,roughness:.73})
  const ribbon=new T.MeshStandardMaterial({color:a.name==='mochi'?0xfb5780:0xf3aa2d,roughness:.38})
  const hat=new T.Group(),side=a.name==='mochi'?1:-1
  const rim=new T.Mesh(new T.CylinderGeometry(.34,.31,.245,28),whites)
  hat.add(rim)
  const stripe=new T.Mesh(new T.CylinderGeometry(.329,.324,.057,28),ribbon)
  stripe.position.y=-.04;hat.add(stripe)
  const puff=new T.SphereGeometry(1,13,9)
  function bun(parent,x,y,z,w,h,d){
    let m=new T.Mesh(puff,whites)
    m.scale.set(w,h,d);m.position.set(x,y,z);parent.add(m)
  }
  for(let i=-1;i<=1;i++)bun(hat,i*.235,.194+.078*(1-Math.abs(i)),0,.229,.20,.315)
  hat.position.set(-side*.065,.932,.044)
  hat.rotation.z=side*.105
  a.node.Head.add(hat)
  a.hat=hat
  a.icing=new T.Group()
  bun(a.icing,-.037,.401,.618,.079,.057,.055)
  bun(a.icing,-.077,.37,.603,.038,.06,.051)
  bun(a.icing,-.11,.319,.577,.022,.02,.016)
  a.node.Head.add(a.icing)
}
export function drawObject(o,s,t){
  let {name,root,node}=o
  if(name==='lock'){
    const c=s.lockCue||lockCue(5,s.opening)
    const rest=1-c.reach
    const beat=.115*sin(t*2.8)+.062*cos(t*1.4)+.19*c.lift*sin(t*15)
    node.WingL.rotation.z=-beat;node.WingR.rotation.z=beat
    node.WingL.rotation.y=.12+.08*sin(t*3);node.WingR.rotation.y=-node.WingL.rotation.y
    node.Shackle.position.y=.55+.39*c.lift
    node.Shackle.rotation.y=c.hinge*1.52
    for(const d of [-1,1]){
      const panel=d>0?node.East:node.West
      panel.position.set(d*2.03*c.split,.119*sin(c.split*PI),0)
      panel.rotation.set(0,-d*c.split*.94,d*c.split*.172)
    }
    root.rotation.set((.044+.115*s.py)*rest,(-.092+.092*sin(t*.8)+s.px*.255)*rest,(-.04+.026*sin(t))*rest)
    root.scale.multiplyScalar(max(.0001,c.arrive)*(1+.087*sin(c.lift*PI)+1.4*c.split))
    node.Locket.visible=s.opening<3.18
    if(o.gloss){
      o.gloss.position.set(s.px*1.16,s.py*-1.12+.34,1.3)
      const worldUnit=root.scale.x
      o.gloss.distance=3*worldUnit
      o.gloss.intensity=(.44+c.lift*1.25)*worldUnit**1.55
    }
    if(s.key&&o.goldKey){
      const k=s.key
      o.goldKey.visible=k.opacity>.005&&c.walk>0
      o.goldKey.position.set(k.x-innerWidth/2,innerHeight/2-k.y,k.depth)
      o.goldKey.rotation.set(k.twist,k.pitch,-k.angle,'ZYX')
      o.goldKey.scale.setScalar(k.length*k.opacity)
    }else node.Key.visible=false
  }else if(name==='flower'){
    if(o.el.dataset.promise){
      o.model.grow({open:s.promiseOpen??0,time:t})
      root.rotation.set(.19,.13*sin(t*.9),-.11)
      root.position.z=170
    }else o.model.grow(s.blooms?.[o.el.dataset.flower])
  }else if(name==='desk'){
    const beat=t-(s.featherAt??-3)
    const flutter=s.reduced?0:.055*sin(t*1.23)+.18*sin(beat*12)*Math.exp(-max(0,beat)*4)
    node.Quill.rotation.z=flutter
    root.rotation.x=Math.atan(.3)
    root.position.z=-o.width*.42
    const u=o.width/4.4
    o.lamp.distance=2.96*u
    o.lamp.intensity=(.61+.047*sin(t*10)+.033*sin(t*17))*u*u
  }else if(name==='butterfly'){
    const {bank=-.47,flap=.46,lag=.04,lift=0}=s.wings?.[o.el.dataset.fly]||{}
    root.rotation.set(-.16-lift*.39,.15*cos(bank*3),-bank)
    root.position.z=120+lift*48
    root.scale.multiplyScalar(1+.19*lift)
    // The left and right frames are mirrored at the hinge.
    node.Left.rotation.y=flap
    node.Right.rotation.y=-flap
    node.LowerLeft.rotation.y=node.LowerRight.rotation.y=-lag
  }else if(name==='posy'){
    root.rotation.set(.04,.1*cos(t),.35*sin(t*.65+o.index))
  }else if(name==='camera'){
    const {rest=1,press=0,move=0,wheel=0,focus=0,aperture=.59,flash=0}=s.camera||{}
    root.rotation.set(.015+.08*rest,.18*sin(t*.79)*rest,-.03*rest)
    node.Release.position.z=.746-.055*press
    node.Bellows.position.z=.315*move
    node.Bellows.scale.set(1+.087*move,1+.087*move,1)
    node.FocusWheel.rotation.z=.13*sin(t*.81)*rest+wheel
    for(let j=0;j<8;j++)node['Leaf'+j].rotation.z=j*PI/4-aperture
    if(!o.meter){
      o.meter=node.LED.material=node.LED.material.clone()
      o.bulb=node.Strobe.material=node.Strobe.material.clone()
      o.meter.emissive.set(0x17ffd4)
      o.bulb.emissive.set(0xffeac4)
    }
    o.meter.emissiveIntensity=focus*2
    o.bulb.emissiveIntensity=flash*3
  }else if(name==='mochi'||name==='cocoa')bear(o,s,t)
  else if(name==='cake')cake(o,s,t)
  else if(name==='heart'&&o.el.classList.contains('crystal')){
    if(o.ruby)o.ruby.value=t
    const fade=clamp((t-(s.heartAt??-2)+.34)/1.18)
    const turn=fade*fade*(3-2*fade)
    root.rotation.set(.08*turn,.39*turn*sin(t*.61),.05*turn*sin(t))
    root.scale.multiplyScalar(1+.072*turn*max(0,sin(4*t))**4)
  }else if(name==='balloon'){
    balloonPose(o,s)
  }else if(name==='envelope'){
    const pose=s.letterPose
    node.Flap.rotation.x=0
    if(pose){
      root.position.set(pose.x-window.innerWidth*.5,window.innerHeight*.5-pose.y,0)
      root.scale.setScalar(pose.size/o.size)
      root.rotation.set(pose.xAngle,pose.yAngle,-pose.zAngle)
    }else root.rotation.set(.12,-.15*sin(t*1.8),-.09)
  }else{
    root.rotation.set(.12,.4*sin(t*.87+o.index),o.tilt+.046*cos(t+o.index))
  }
}
export function world(s){
  const canvas=document.querySelector('#scene')
  let renderer
  const scene=new T.Scene()
  const camera=new T.OrthographicCamera(-1,1,1,-1,1,6500)
  camera.position.z=3050
  try{
    renderer=new T.WebGLRenderer({canvas,antialias:!s.limited,alpha:true,powerPreference:'low-power'})
  }catch{canvas.hidden=true;return null}
  const pmrem=new T.PMREMGenerator(renderer)
  const room=new RoomEnvironment()
  scene.environment=pmrem.fromScene(room,.015).texture
  pmrem.dispose();room.dispose()
  scene.environmentIntensity=.58
  const key=new T.DirectionalLight(0xfff1e8,1.55), edge=new T.DirectionalLight(0xffe5cc,1.54)
  key.position.set(-4,6,5)
  edge.position.set(4,2,-4)
  const sky=new T.HemisphereLight(0xfffaf7,0xffdbdb,1.27)
  scene.add(key,edge,sky)
  let w,h,ratio,adapt,pendingSize=false
  function resize(){
    w=innerWidth;h=innerHeight
    Object.assign(camera,{left:-w/2,right:w/2,top:h/2,bottom:-h/2})
    camera.updateProjectionMatrix()
    // Browser toolbars resize the viewport on almost every scroll tick.
    // Reproject immediately but let CSS stretch the backing store briefly.
    pendingSize=!!(s.scrolling&&ratio)
    if(pendingSize)return
    ratio=qualityBudget(w,h,devicePixelRatio,s.limited)
    adapt=regulator(ratio)
    renderer.setDrawingBufferSize(w,h,ratio)
  }
  resize()
  const loader=new GLTFLoader(),actors=[]
  const load=modelCache(async name=>{
    const model=await loader.loadAsync(asset('models/'+name+'.glb'))
    model.scene.animations=model.animations
    return model.scene
  })
  const drawCards=orbitGallery(scene,s)
  const paw=new T.Vector3()
  let dessert,photographer,cameraProp,guests=[]
  function pairCamera(){
    if(!photographer||!cameraProp||photographer.mini)return
    const mini=photographer.mini=cameraProp.clone()
    mini.visible=false
    photographer.node.Bear.add(mini)
  }
  let healthy=true
  canvas.addEventListener('webglcontextlost',event=>{
    event.preventDefault();healthy=false
    document.querySelectorAll(".printed").forEach(x=>x.classList.remove("printed"))
    actors.forEach(o=>o.el.classList.remove('live'));canvas.hidden=true
  })
  canvas.addEventListener('webglcontextrestored',()=>{
    healthy=true;canvas.hidden=false
    actors.forEach(o=>{o.activate=true})
  })
  async function attach(el,index){
    const name=el.dataset.art
    if(name==='balloon')index=[...document.querySelectorAll('.ball span')].indexOf(el)
    const original=name==='flower'?null:await load(name==='balloon'?varieties[index]:name)
    const model=name==='flower'?flower(el.dataset.promise?3:+el.dataset.flower,s.limited):original.clone()
    const root=new T.Group(),node={}
    const [size,center]=dims[name]
    const tilt=parseFloat(getComputedStyle(el).getPropertyValue('--tilt')||0)*PI/180
    model.position.y=-center
    root.add(model);root.visible=false
    let a={name,el,model,root,node,size,index,tilt,slices:[]}
    model.traverse(x=>{
      if(x.name)node[x.name]=x
      if(x.name.startsWith('Slice')&&x.parent===model){
        x.userData.baseY=x.position.y;a.slices.push(x)
      }
      if(x.isMesh){
        if(name==='butterfly'&&el.dataset.fly==='1'&&x.geometry.attributes.color){
          const g=x.geometry=x.geometry.clone(),c=g.attributes.color
          for(let i=0;i<c.count;i++){
            const r=c.getX(i),b=c.getZ(i)
            if(b>r*1.6)c.setXYZ(i,min(1,b*1.32),c.getY(i)*.87,r+.018)
          }
        }
        if(x.material?.metalness>.6)x.material.envMapIntensity=1.86
        if(name==='lock'&&['Enamel','Lacquer'].includes(x.material.name)){
          x.material.envMapIntensity=.94
        }
      }
    })
    if(name==='heart'&&el.classList.contains('crystal'))a.ruby=mountRuby(model.getObjectByProperty('isMesh',true))
    if(name==='lock'){
      a.goldKey=node.Key
      a.goldKey.visible=false
      scene.add(a.goldKey)
      a.gloss=new T.PointLight(0xffecc9,.52,3,1.55)
      model.add(a.gloss)
    }
    if(name==='desk'){
      a.lamp=new T.PointLight(0xffa140,0,1,2)
      a.lamp.position.set(-1.45,1.56,.06)
      model.add(a.lamp)
    }
    if(name==='balloon')rigBalloon(a)
    if(name==='mochi'||name==='cocoa')pastryCostume(a)
    actors.push(a)
    a.activate=true
    if(name==='cocoa')photographer=a
    if(name==='camera')cameraProp=original
    pairCamera()
    if(name==='cake')dessert=a
    if(name==='cocoa'||name==='mochi')guests.push(a)
    if(dessert)setTable(dessert,guests)
  }
  const nearby=new WeakSet(),pending=new WeakSet()
  const observer=new IntersectionObserver(entries=>{
    for(let {target,isIntersecting} of entries){
      if(!isIntersecting){nearby.delete(target);continue}
      nearby.add(target)
      if(pending.has(target))continue
      pending.add(target)
      attach(target,actors.length).catch(e=>console.warn('Using rendered artwork',target.dataset.art,e))
    }
  },{rootMargin:s.limited?'15% 0px':'38% 0px'})
  document.querySelectorAll('[data-art]').forEach(x=>observer.observe(x))
  let last=0
  return (t,now)=>{
    if(!healthy)return
    if(w!==innerWidth||h!==innerHeight||pendingSize&&!s.scrolling)resize()
    const next=last&&!s.reduced&&!pendingSize?adapt(now-last,s.frameInterval||16):ratio
    if(next!==ratio){
      ratio=next
      renderer.setPixelRatio(ratio)
      document.body.classList.toggle('economy',s.limited||ratio<=1)
    }
    last=now
    for(let a of actors){
      let {el,root}=a
      a.bounds=null
      if(a.goldKey)a.goldKey.visible=false
      if(!nearby.has(el)&&!(a.name==='envelope'&&s.letterPose)||
         s.charmScale<.012&&el.classList.contains('trinket')||
         a.name==='heart'&&el.classList.contains('crystal')&&!s.albumUnlocked){
        root.visible=false;continue
      }
      const r=el.getBoundingClientRect()
      root.visible=r.width>0&&r.top<h+45&&r.bottom>-45&&!el.parentElement.classList.contains('burst')
      if(a.name==='envelope')root.visible=false
      if(s.overPool)root.visible=a.name==='envelope'&&!!s.letterPose&&!s.keepWish
      if(root.visible)a.bounds=r
    }
    // Complete all layout reads before activation writes. Detached actors
    // also skip Three's recursive world-matrix updates while offscreen.
    for(const a of actors){
      const {el,root,bounds:r}=a
      if(!r){
        if(root.parent)scene.remove(root)
        continue
      }
      if(!root.parent)scene.add(root)
      if(a.activate){el.classList.add('live');a.activate=false}
      a.width=r.width
      root.position.set(r.left+r.width/2-w/2,h/2-r.top-r.height/2,0)
      root.scale.setScalar(r.width/a.size)
      drawObject(a,s,t)
      if(s.chapter==='balloons'&&s.cast?.[a.name]?.action==='catch'){
        const side=a.name==='mochi'?1:-1
        const arm=side===1?a.node.ArmR:a.node.ArmL
        arm.localToWorld(paw.set(side*.147,-.274,.168))
        s.cast[a.name].paw={x:paw.x+w/2,y:h/2-paw.y}
      }
      if(el.classList.contains('trinket')){
        // Moving between chapters brings the foreground charms out of the frame.
        root.scale.multiplyScalar(s.charmScale??1)
      }
    }
    lightTable(scene,key,edge,sky,guests,s)
    if(dessert?.focus&&s.chapter==='cake')passSlices(dessert,guests,s)
    drawCards(w,h,actors.some(a=>a.name==='heart'&&a.el.classList.contains('crystal')&&a.root.visible))
    renderer.render(scene,camera)
  }
}
