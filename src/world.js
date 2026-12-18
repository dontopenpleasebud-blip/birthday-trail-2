import * as T from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js'

const {PI,sin,cos,max,min,abs}=Math
export const clamp=x=>max(0,min(1,x))
const out=x=>1-(1-clamp(x))**3
const dims={cake:[4.1,1.19],lock:[3.22,.41],heart:[2.4,-.046],star:[2.1,0],balloon:[4.2,-.758],mochi:[2.42,1],cocoa:[2.42,1],envelope:[2.42,0]}
const balloons=[0xff6694,0xba92ff,0xffc74d,0x53dbcd]
const candleX=[-.51,-.17,.17,.51],candleZ=[-.01,-.11,-.11,-.01]
const angle=.345
function cake(o,s,t){
  const {age,phase}=s
  const cut=phase==='cutting'?s.cutTime:phase==='served'?3:0
  const slide=out((cut-1.58)/.92)
  o.root.rotation.x=angle+slide*.058
  o.root.rotation.y=-.09*slide+sin(min(age/4,1)*PI)*.20
  const node=o.node
  const knife=node.Knife
  knife.visible=cut>0&&cut<1.62
  if(knife.visible){
    const step=cut<.81?0:1,f=(cut-.81*step)/.81
    knife.rotation.y=-PI/2+step*PI/4
    knife.rotation.z=.04+.22*abs(f-.5)
    knife.position.set(0,1.93-1.93*sin(f*PI),0)
  }
  node.Plate.position.y=-1.3*(1-out(age/.55))
  for(let j=0;j<3;j++){
    const delay=.35+j*.985,ratio=clamp((age-delay)/.56)
    const landed=age-delay-.56
    const y=.16+.52*j+3.85*(1-ratio*ratio)+.061*max(0,1-landed/.15)*(j>0&&landed>=0?1:0)
    const squish=landed<0?0:sin(landed*19)*Math.exp(-landed*7)
    for(let half of ['','Slice']){
      const l=node[half+'Layer'+(j+1)]
      l.visible=ratio>0
      l.position.y=y
      l.scale.set(1+squish*.04,1-squish*.118,1+squish*.04)
      if(j===2)continue
      let c=node[half+'Cream'+(j+1)]
      const spread=out((landed-.035)/.405)
      c.visible=spread>.01
      c.scale.set(spread,1-.23*(1-spread),spread)
      c.traverse(m=>{if(m.morphTargetInfluences)m.morphTargetInfluences[0]=out((landed-.985)/.155)})
    }
  }
  for(let part of o.slices){
    part.position.x=.47*slide
    part.position.z=1.105*slide
    part.position.y=part.userData.baseY+(part.name.includes('Cream')?0:part.position.y-part.userData.baseY)+slide*.085+sin(slide*PI)*.16
    part.rotation.y=slide*.125
  }
  for(let i=0;i<4;i++){
    const candle=node['Candle'+(i+1)]
    const entry=out((age-3.24-.115*i)/.52)
    const lift=phase==='lit'||phase==='assembling'?0:phase==='blowing'?out((s.blowTime-.33)/.66):1
    candle.visible=entry>0&&lift<1
    candle.position.y=1.68+1.88*(1-entry)+lift*1.67
    candle.scale.setScalar(1-lift)
  }
  o.light.intensity=phase==='lit'?4.9+.24*sin(t*22):0
}
function bear(o,s,t){
  const side=o.name==='mochi'?1:-1
  const n=o.node,waveUntil=s.waves[o.name]||-10
  const cheering=s.elapsed<s.cheer||waveUntil>s.elapsed
  const walk=abs(s.walk), step=sin(s.steps+side*1.22)
  const idle=t*1.85+side*.8
  const jump=cheering?max(0,sin(9*t))*.20:0
  o.root.rotation.y=side*.30+sin(idle)*.065+walk*.12*step
  o.root.rotation.z=-.022*cos(idle)+.056*walk*step
  o.model.position.y=-1+jump+.02*sin(idle)+walk*abs(step)*.1
  o.root.position.y-=s.walk*o.width*.14
  n.Head.rotation.z=.07*sin(idle*.76)-side*.075
  n.Head.rotation.x=.052*cos(idle*1.05)-.075
  const blink=1-.95*max(0,1-abs((t+side*.46)%4.2-2.1)*13)
  n.EyeL.scale.y=n.EyeR.scale.y=blink
  for(let dir of [-1,1]){
    const arm=n[dir===1?'ArmR':'ArmL']
    const leg=n[dir===1?'LegR':'LegL']
    const wave=cheering||s.chapter==='portrait'&&dir===side
    arm.rotation.z=dir*(wave?1.94+.34*cos(t*9):.15+.12*sin(idle))
    arm.rotation.x=-.24+dir*walk*.69*step
    leg.rotation.x=walk*dir*step*.73-.09
    leg.rotation.z=-dir*walk*.11
  }
}
export function drawObject(o,s,t){
  let {name,root,node}=o
  if(name==='lock'){
    let unlock=s.opening
    node.Shackle.position.y=.55+.34*out(unlock/.38)
    node.Shackle.rotation.y=out((unlock-.31)/.46)*1.32
    root.rotation.set(.08+.065*s.py,-.16+.13*sin(t*.8)+s.px*.21+out((unlock-.82)/1.3)*PI*2,-.075+.026*sin(t))
    root.scale.multiplyScalar(1+.08*sin(clamp(unlock/.67)*PI)+out((unlock-1.23)/.86)*2.4)
  }else if(name==='mochi'||name==='cocoa')bear(o,s,t)
  else if(name==='cake')cake(o,s,t)
  else if(name==='heart'&&o.el.classList.contains('crystal')){
    root.rotation.set(.08,.65*sin(t*.69),.05*sin(t))
    root.scale.multiplyScalar(1+.055*max(0,sin(4*t))**4)
  }else if(name==='balloon'){
    root.rotation.z=.067*sin(t*1.4+o.index)
    root.rotation.y=.22*cos(t*.9+o.index)
    const touch=o.el.parentNode.matches(':active')?.93:1
    root.scale.multiplyScalar(touch)
  }else if(name==='envelope'){
    root.rotation.set(.12,-.15*sin(t*1.8),-.09)
    node.Flap.rotation.x=-PI*.86*out(s.wishTime/.43)
    const fly=out((s.wishTime-.38)/1.2)
    root.rotation.z+=2*PI*fly
    root.position.y+=fly*window.innerHeight*.48
    root.scale.multiplyScalar(1-fly*.99)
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
    renderer=new T.WebGLRenderer({canvas,antialias:true,alpha:true,powerPreference:'low-power'})
  }catch{canvas.hidden=true;return null}
  const pmrem=new T.PMREMGenerator(renderer)
  const room=new RoomEnvironment()
  scene.environment=pmrem.fromScene(room,.015).texture
  pmrem.dispose();room.dispose()
  scene.environmentIntensity=.58
  const key=new T.DirectionalLight(0xfff1e8,1.55), edge=new T.DirectionalLight(0xffe5cc,1.54)
  key.position.set(-4,6,5)
  edge.position.set(4,2,-4)
  scene.add(key,edge,new T.HemisphereLight(0xfffaf7,0xffdbdb,1.27))
  let w,h,ratio=Math.min(devicePixelRatio,innerWidth<=660?1.85:1.5)
  function resize(){
    w=innerWidth;h=innerHeight
    Object.assign(camera,{left:-w/2,right:w/2,top:h/2,bottom:-h/2})
    camera.updateProjectionMatrix()
    renderer.setPixelRatio(ratio);renderer.setSize(w,h,false)
  }
  resize()
  const loader=new GLTFLoader(),cache=new Map(),actors=[]
  const load=name=>{
    if(!cache.has(name))cache.set(name,loader.loadAsync('models/'+name+'.glb').then(x=>x.scene))
    return cache.get(name)
  }
  let healthy=true
  canvas.addEventListener('webglcontextlost',event=>{
    event.preventDefault();healthy=false
    actors.forEach(o=>o.el.classList.remove('live'));canvas.hidden=true
  })
  canvas.addEventListener('webglcontextrestored',()=>{
    healthy=true;canvas.hidden=false
    actors.forEach(o=>o.el.classList.add('live'))
  })
  async function attach(el,index){
    const name=el.dataset.art
    const model=(await load(name)).clone()
    const root=new T.Group(),node={}
    const [size,center]=dims[name]
    const tilt=parseFloat(getComputedStyle(el).getPropertyValue('--tilt')||0)*PI/180
    model.position.y=-center
    root.add(model);root.visible=false
    let a={name,el,model,root,node,size,index,tilt,slices:[]}
    if(name==='balloon')a.index=[...document.querySelectorAll('.ball span')].indexOf(el)
    model.traverse(x=>{
      if(x.name)node[x.name]=x
      if(x.name.startsWith('Slice')&&x.parent===model){
        x.userData.baseY=x.position.y;a.slices.push(x)
      }
      if(x.isMesh){
        if(name==='balloon'&&x.material.name==='Latex'){
          x.material=x.material.clone()
          x.material.color.setHex(balloons[a.index])
        }
        if(x.material?.metalness>.6)x.material.envMapIntensity=1.86
        if(name==='lock'&&['Enamel','Lacquer'].includes(x.material.name)){
          x.material.envMapIntensity=.94
        }
      }
    })
    if(name==='cake'){
      a.light=new T.PointLight(0xffb13f,0,3,1.5)
      a.light.position.set(0,2.65,.41)
      model.add(a.light)
    }
    scene.add(root)
    actors.push(a)
    if(healthy)el.classList.add('live')
  }
  const observer=new IntersectionObserver(entries=>{
    for(let {target,isIntersecting} of entries){
      if(!isIntersecting)continue
      observer.unobserve(target)
      attach(target,actors.length).catch(e=>console.warn('Using rendered artwork',target.dataset.art,e))
    }
  },{rootMargin:'65% 0px'})
  document.querySelectorAll('[data-art]').forEach(x=>observer.observe(x))
  let slow=0,last=0
  return (t,now)=>{
    if(!healthy)return
    if(w!==innerWidth||h!==innerHeight)resize()
    if(last&&now-last>48&&now-last<260)slow++;else slow=Math.max(0,slow-.28)
    if(slow>23&&ratio>1){ratio=Math.max(1,ratio-.33);resize();slow=0}
    last=now
    for(let a of actors){
      let {el,root}=a
      const r=el.getBoundingClientRect()
      root.visible=r.width>0&&r.top<h+45&&r.bottom>-45&&!el.parentElement.classList.contains('burst')
      if(!root.visible)continue
      a.width=r.width
      root.position.set(r.left+r.width/2-w/2,h/2-r.top-r.height/2,0)
      root.scale.setScalar(r.width/a.size)
      drawObject(a,s,t)
    }
    renderer.render(scene,camera)
  }
}
export function flamePosition(i){
  return [50+candleX[i]/4.1*100,50-((2.47-1.19)*cos(angle)-candleZ[i]*sin(angle))/4.1*100]
}
