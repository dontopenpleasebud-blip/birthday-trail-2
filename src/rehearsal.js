import {birthday} from './content.js'
import {performanceCue,snap} from './aerostat.js'
import {drawBurst} from './wishLight.js'
import {prepare,expose,curtain,photoScore,smallPrint,optics} from './photography.js'
import {giftMark} from './acting.js'
import {bouquet} from './portrait.js'
// The studio uses the story rigs and falls back to the same baked frames
// on devices without WebGL. Time controls never advance the birthday story.
import * as T from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {poses,ease,columns} from './poses.js'
import {bear,linkPaws} from './acting.js'
import {expression,memory,downtime} from './personality.js'
const $=sel=>document.querySelector(sel)
const canvas=$('#actors'),ctx=canvas.getContext('2d')
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
const actions={
  together:['Holding paws','They match their steps on the way to the cake.'],
  rescue:['A helping paw','Cocoa trips. Mochi steadies him until he finds his feet.'],
  help:['A little favour','Mochi ducks down so Cocoa can straighten her ribbon.'],
  tidy:['Bow check','Mochi adjusts her ribbon. Cocoa checks his bow tie.'],
  idle:['Eye contact','Move a finger or mouse over the bears to catch their eye.'],
  offer:['Garden bouquet','Cocoa carries an armful of flowers to Mochi.'],
  watch:['Butterfly','Mochi spots a butterfly. Cocoa follows her gaze.'],
  proud:['Showing off','Cocoa puffs out his chest to impress Mochi.'],
  rosy:['Feeling shy','An awkward glance, warm cheeks and a little smile.'],
  sit:['Sit down','Their feet swing forward as they settle in.'],
  yawn:['Sleepyheads','One yawn is catching. They stretch their paws.'],
  nestle:['Side by side','A quiet moment under the stars.'],
  walk:['Walk','Watch their weight shift from paw to paw.'],
  sad:['Pout','Maybe try the lock one more time?'],
  jump:['Jump','The lock is open!'],
  clap:['Applause','A birthday welcome for '+birthday.name+'.'],
  shoot:['Photo shoot','Mochi strikes a pose while Cocoa frames the shot. Watch them share the print.'],
  ears:['Four wishes','Petals, butterflies, stars and hearts. Watch their paws after each pop.'],
  carry:['Share cake','A slice for each of them.'],
  whisper:['Whisper','Between them and the stars.'],
  hug:['Hug','Just a little longer.'],
  sleep:['Goodnight','Mochi leans closer. Cocoa holds her as they drift off.']
}
const s={cast:{},elapsed:0,friends:memory(),reduced:false}
const rigs=['mochi','cocoa'].map((name,i)=>({name,side:i?-1:1}))
let scene,camera,renderer,live=false,ready=false
let current='together',time=reduced?.8:0,playing=!reduced,visible=false,frame,previous
const buttons=[],offset={}
let idx=0
for(const [key,count] of Object.entries(poses)){offset[key]=idx;idx+=count}
const images=['mochi-poses','cocoa-poses','cake-bite','heart','mochi-sleep','cocoa-sleep','mochi-seated','cocoa-seated'].map(name=>{
  const img=new Image()
  img.src='stills/'+name+'.webp'
  return img
})
async function loadRigs(){
  if(!globalThis.WebGL2RenderingContext)return
  renderer=new T.WebGLRenderer({alpha:true,antialias:true,powerPreference:'low-power'})
  renderer.setSize(canvas.width,canvas.height,false)
  renderer.domElement.addEventListener('webglcontextlost',()=>{live=false;paint()})
  camera=new T.OrthographicCamera(-430,430,202,-202,1,3000)
  camera.position.z=1300
  scene=new T.Scene()
  const key=new T.DirectionalLight(0xfff1e8,1.75),rim=new T.DirectionalLight(0xffe5cc,1.54)
  key.position.set(-4,6,5);rim.position.set(4,2,-4)
  scene.add(key,rim,new T.HemisphereLight(0xfffaf7,0xffdbdb,1.89))
  const loader=new GLTFLoader()
  await Promise.all(rigs.map(async o=>{
    o.model=(await loader.loadAsync('models/'+o.name+'.glb')).scene
    o.node={}
    o.model.traverse(n=>{o.node[n.name]=n})
    o.root=new T.Group();o.root.add(o.model);scene.add(o.root)
    if(o.name==='cocoa'){
      o.mini=(await loader.loadAsync('models/camera.glb')).scene
      o.node.Bear.add(o.mini)
    }
  }))
  live=true
  paint()
}
let posy
function stage(t){
  const {sin,cos,PI,min}=Math
  const width=current==='shoot'?251:current==='ears'?234:354
  if(current==='ears'){
    const i=Math.floor(t/2.91)%4,age=t%2.91-.28
    const bodies=Array.from({length:4},(_,j)=>({age:j===i?age:-1,x:430,y:93,w:128,size:1}))
    s.sky={time:age,bodies,bursts:age>=snap?[{i,at:snap}]:[]}
  }
  const duration=prepare+curtain+.3
  const shot=Math.floor(t/duration)
  const clock=t%duration
  const camera={prep:clock,t:Math.max(0,clock-prepare),shot,
    step:clock<prepare?'idle':'focus',pose:['star','kiss','cheeks','shy'][shot%4]}
  const age=3.06+t%7.59
  const walk=ease((age-3.08)/2.96)
  const trip=min(1,t%4.25/2.94)
  for(const [i,o] of rigs.entries()){
    let action=current,u=t%1,gap=.426,y=200,x=430
    const stagger=Math.max(0,t-i*.32)
    switch(action){
      case 'offer':
        gap=.417+(i?.28:.1)*(1-walk)
        if(i&&age<6.04){action='haul';u=(walk*3.5)%1}
        else if(!i&&age<6.22){action='watch';u=ease((age-3.12)/1.3)*.83}
        else if(i&&age>=8.16){action='rosy';u=ease((age-8.16)/.73)}
        else u=i?ease((age-6.04)/.86)*(1-ease((age-7.6)/.56)):ease((age-6.22)/1.11)*(1-.71*ease((age-7.67)/.86))
        break
      case 'together':gap=.308;u=(t*1.12+i*.39)%1;break
      case 'help':u=min(1,t%3.65/2.87);gap=.315;break
      case 'rescue':u=trip;gap=.305;break
      case 'rosy':case 'tidy':u=min(1,stagger%3.3/2.45);break
      case 'watch':case 'proud':
        if(action==='proud'&&!i)action='cheeks'
        u=stagger%2.98/2.98;break
      case 'sit':u=ease(stagger/.96);break
      case 'yawn':({action,u}=downtime(12.4+t%9,i,false));break
      case 'nestle':gap=.266;u=ease(stagger/1.5);break
      case 'sleep':u=min(1,t/6.55);gap=.296-.015*ease(u/.35);break
      case 'hug':u=ease(t/1.1);gap=.209+.256*(1-u);break
      case 'sad':u=ease(t/.96);break
      case 'walk':u=(t*1.21+i*.4)%1;gap=.51-.096*sin(t*1.9);break
      case 'jump':u=min(1,stagger%1.88);y=227;break
      case 'whisper':gap=.268;break
      case 'clap':u=stagger*(i?1.8:2.11)%1;break
      case 'shoot':
        ({action,u,distance:gap}=photoScore(camera,o.side))
        y=215
        break
      case 'ears':{
        const reaction=performanceCue(s.sky,o.side)
        action=reaction?.action||'idle'
        u=reaction?.u??.3
        gap=1.03-.34*(reaction?.follow||0);y=272
        break
      }
    }
    const state=s.cast[o.name]={action,u,width,x:x-o.side*gap*width,y,depth:current==='help'?0:-i*.025}
    state.look=expression(s,o,state,Math.max(.001,s.dt))
  }
  if(current==='offer')s.gift=giftMark(s.cast,age,ease((age-6.07)/1.72),sin(PI*walk)*sin(walk*PI*7),0,false)
  if(current==='shoot'){
    s.print=smallPrint(camera,s.cast.mochi,s.cast.cocoa)
    s.light=camera.t>expose-.1?optics(camera.t).flash:0
  }
  linkPaws(s.cast,trip)
}
function paint(){
  if(!visible||!ready)return
  const t=time
  stage(t)
  ctx.clearRect(0,0,860,404)
  for(const o of rigs){
    const p=s.cast[o.name]
    const shade=ctx.createRadialGradient(0,0,0,0,0,107)
    shade.addColorStop(0,'#9a4f4855');shade.addColorStop(1,'#b1726400')
    ctx.save();ctx.translate(p.x,p.y+p.width*.415);ctx.scale(1,.165);ctx.fillStyle=shade
    ctx.fillRect(-107,-108,214,216);ctx.restore()
    if(live){
      o.width=p.width
      o.root.position.set(p.x-430,202-p.y,0)
      o.root.scale.setScalar(p.width/2.42)
      bear(o,s,s.elapsed)
    }
  }
  if(live){
    try{renderer.render(scene,camera);ctx.drawImage(renderer.domElement,0,0)}
    catch{live=false}
  }
  if(!live)for(const i of (current==='sleep'?[0,1]:[1,0])){
    const {x,y,width,action,u,look}=s.cast[rigs[i].name]
    if(['whisper','hug','nestle'].includes(action)){
      const k=action==='whisper'?Math.round(12*u):action==='hug'?20+Math.round(9*u):30+Math.round(4*u)
      ctx.drawImage(images[6+i],k%5*132,Math.floor(k/5)*132,132,132,x-width/2,y-width/2,width,width)
      continue
    }
    if(action==='sleep'){
      const k=Math.round(u*19)
      ctx.drawImage(images[4+i],k%5*120,Math.floor(k/5)*120,120,120,x-width/2,y-width/2,width,width)
      continue
    }
    const frame=(images[i].naturalWidth||images[i].width)/columns
    const blink=action==='idle'&&look.blink>.45
    const k=blink?offset.blink+2:offset[action]+Math.round(u*(poses[action]-1))
    ctx.save()
    ctx.translate(x,y-(action==='jump'?52*Math.sin(Math.PI*u):0))
    if(action==='idle')ctx.rotate(-look.hx*.073)
    ctx.drawImage(images[i],k%columns*frame,Math.floor(k/columns)*frame,frame,frame,-width/2,-width/2,width,width)
    ctx.restore()
  }
  if(current==='offer'){
    if(!posy){
      posy=document.createElement('canvas')
      posy.width=360;posy.height=400
      bouquet(posy.getContext('2d'))
    }
    const {x,y,size,angle}=s.gift
    ctx.save();ctx.translate(x,y);ctx.rotate(angle);ctx.scale(size/360,size/360)
    ctx.drawImage(posy,-180,-292);ctx.restore()
  }
  if(current==='shoot'){
    const {x,y,width:w,angle}=s.print
    if(w>1){
      ctx.save();ctx.translate(x,y);ctx.rotate(angle)
      ctx.fillStyle='white';ctx.fillRect(-w*.5,-w*.5,w,w*1.1)
      ctx.drawImage(images[3],-w*.5,-w*.5,w,w)
      ctx.restore()
    }
    if(s.light){
      ctx.fillStyle='rgba(255,248,225,'+.41*s.light+')'
      ctx.fillRect(0,0,860,404)
    }
  }
  if(current==='ears'&&s.sky.bursts.length)drawBurst(ctx,s.sky.bursts[0],s.sky,{left:0,top:0,width:860},s.cast)
  if(current==='carry')for(const o of rigs){
    const x=s.cast[o.name].x+o.side*24
    ctx.fillStyle='#d89b61';ctx.beginPath();ctx.ellipse(x,256,72,15,0,0,2*Math.PI);ctx.fill()
    ctx.fillStyle='#fffcf1';ctx.beginPath();ctx.ellipse(x,252,72,14,0,0,2*Math.PI);ctx.fill()
    ctx.drawImage(images[2],x-65,144,130,130)
  }
  if(['whisper','hug','nestle'].includes(current)&&t>.8){
    ctx.fillStyle='#dc457a';ctx.font='36px Georgia';ctx.textAlign='center'
    ctx.fillText('♥',430,42+Math.sin(t*3)*6)
  }
}
function tick(now){
  if(!visible||!playing||!ready||document.hidden)return
  frame=requestAnimationFrame(tick)
  const dt=Math.min(.09,(now-previous)/1000)
  if(dt<.03)return
  previous=now;s.dt=dt;time+=dt;s.elapsed+=dt;paint()
}
function refresh(){
  cancelAnimationFrame(frame)
  previous=performance.now();s.dt=.04
  $('#playPose').textContent=playing?'Pause':'Play'
  paint()
  if(visible&&playing&&ready)frame=requestAnimationFrame(tick)
}
function select(action){
  current=action
  time=playing?0:({sleep:6.55,shoot:6.49,offer:3.85,rescue:1.25,ears:1.24,yawn:2.1,jump:.51,together:.19}[action]??1.43)
  for(const o of rigs){o.lastAct=o.transition=null;o.tick=null}
  for(const b of buttons)b.setAttribute('aria-pressed',String(b.dataset.pose===current))
  canvas.setAttribute('aria-label','Mochi and Cocoa · '+actions[action][0])
  $('#sceneLine').textContent=actions[action][1]
  refresh()
}
for(const [action,[label]] of Object.entries(actions)){
  const b=document.createElement('button')
  b.textContent=label;b.dataset.pose=action
  b.onclick=()=>select(action)
  $('#poses').append(b);buttons.push(b)
}
canvas.onpointerdown=canvas.onpointermove=e=>{
  const r=canvas.getBoundingClientRect()
  s.attention={x:(e.clientX-r.left)*860/r.width,y:(e.clientY-r.top)*404/r.height,at:s.elapsed}
}
$('#playPose').onclick=()=>{playing=!playing;refresh()}
$('#againPose').onclick=()=>select(current)
select(current)
let started=false
new IntersectionObserver(([entry])=>{
  visible=entry.isIntersecting
  if(visible&&!started){started=true;loadRigs().catch(()=>{live=false})}
  refresh()
}).observe(canvas)
document.addEventListener('visibilitychange',refresh)
Promise.all(images.map(i=>i.decode())).then(()=>{ready=true;refresh()})
