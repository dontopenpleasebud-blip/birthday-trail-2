import {arrival,impact,duration,smooth,clamp} from './depth.js'
export {arrival,impact,duration,letterPath} from './depth.js'
import {mirror,pearl,glimpses,beacon} from './waterlight.js'
import {asset} from './resource.js'
import tide from './tide.glsl?raw'

const {sin,cos,min,max,PI,exp}=Math
// A single triangle covers the screen. The camera ray and reflection
// calculations live in tide.glsl, also used by the fallback movie.
function surface(canvas){
  const gl=canvas.getContext('webgl2',{alpha:false,antialias:false,depth:false,powerPreference:'low-power'})
  if(!gl)return null
  const program=gl.createProgram()
  function add(type,src){
    const shader=gl.createShader(type)
    gl.shaderSource(shader,'#version 300 es\n'+src)
    gl.compileShader(shader)
    gl.attachShader(program,shader)
    gl.deleteShader(shader)
  }
  add(gl.VERTEX_SHADER,'void main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(p*2.-1.,0.,1.);}')
  add(gl.FRAGMENT_SHADER,tide)
  gl.linkProgram(program)
  if(!gl.getProgramParameter(program,gl.LINK_STATUS))return null
  gl.useProgram(program)
  const sec=gl.getUniformLocation(program,'sec'),size=gl.getUniformLocation(program,'size')
  function texture(name,i,wrap){
    gl.activeTexture(gl.TEXTURE0+i)
    gl.bindTexture(gl.TEXTURE_2D,gl.createTexture())
    for(const key of [gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER])gl.texParameteri(gl.TEXTURE_2D,key,gl.LINEAR)
    for(const key of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,key,wrap)
    gl.uniform1i(gl.getUniformLocation(program,name),i)
  }
  let seed=95431
  const noise=new Uint8Array(256*256*3)
  for(let i=0;i<noise.length;i++){
    seed=(Math.imul(1664525,seed)+1013904223)>>>0
    noise[i]=seed>>>24
  }
  texture('noiseMap',1,gl.REPEAT)
  gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,256,256,0,gl.RGB,gl.UNSIGNED_BYTE,noise)
  texture('skyMap',0,gl.CLAMP_TO_EDGE)
  const sky=new Image()
  const effect={
    ready:false,
    paint(time,w,h){
      const res=min(devicePixelRatio||1.0,Math.sqrt(1240000/(w*h)))
      const width=Math.round(w*res),height=Math.round(h*res)
      if(canvas.width!==width||canvas.height!==height||!effect.readySize){
        effect.readySize=true
        canvas.width=width;canvas.height=height
        gl.viewport(0,0,width,height)
        gl.uniform2f(size,width,height)
      }
      gl.uniform1f(sec,time)
      gl.drawArrays(gl.TRIANGLES,0,3)
    }
  }
  sky.onload=()=>{
    if(gl.isContextLost())return
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,true)
    gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,sky)
    effect.ready=true;effect.paint(0,160,96)
  }
  sky.src=asset('night.webp')
  canvas.addEventListener('webglcontextlost',()=>{effect.ready=false;canvas.hidden=true})
  return effect
}

// Perspective sprites. The film and live water use the same particle pass.
function sprite(bubble,plankton=false){
  const c=document.createElement('canvas')
  c.width=c.height=96
  const pen=c.getContext('2d')
  pen.translate(48,48)
  const light=pen.createRadialGradient(0,0,0,0,0,46)
  const stops=plankton?
    [[0,'#ebfff5'],[.07,'#7effea'],[.18,'#46fcf1bb'],[.33,'#14ddff52'],[1,'#428fff00']]:bubble?
    [[0,'#2040a200'],[.62,'#4786fc0d'],[.74,'#96f1ff38'],[.8,'#cffbffce'],[.83,'#b9d7ff61'],[.88,'#74a3fc00']]:
    [[0,'#ffffff'],[.11,'#fffdeb'],[.19,'#ffdfa0cc'],[.37,'#ff967052'],[1,'#ff78ce00']]
  for(let [ratio,color] of stops)light.addColorStop(ratio,color)
  pen.fillStyle=light;pen.fillRect(-48,-48,96,96)
  if(bubble){
    pen.strokeStyle='#e3ffffea';pen.lineWidth=5;pen.lineCap='round'
    pen.beginPath();pen.arc(0,0,31,3.82,4.63);pen.stroke()
    pen.strokeStyle='#f8b5ffb8';pen.lineWidth=3
    pen.beginPath();pen.arc(0,0,33,.7,1.39);pen.stroke()
  }
  return c
}
export function makeDust(canvas){
  const pen=canvas.getContext('2d')
  if(!pen)return null
  const air=sprite(true),sun=sprite(false),aqua=sprite(false,true),reflect=mirror(pen)
  let seed=104
  const random=()=>((seed=seed*16807%2147483647)/2147483647)
  const points=Array.from({length:610},(_,i)=>({
    a:random()*2*PI,r:.038+random()**.7*2.71,z:random()*7,sz:random(),rate:.58+random()*.57,
    bubble:i%6===0
  }))
  const mist=Array.from({length:87},()=>({
    v:.15+random()*.88,a:random()*PI*2,l:.34+random()*.83,k:random()
  }))
  function dot(x,y,r,opacity,img=sun){
    if(opacity<=.01)return
    pen.globalAlpha=clamp(opacity)
    pen.drawImage(img,x-r,y-r,2*r,2*r)
  }
  const plankton=Array.from({length:148},()=>({
    a:random()*2*PI,z:random(),phase:random()*PI*2,rate:.7+.44*random()
  }))
  return (t,w,h,pose,shot={},target)=>{
    const res=min(1.55,devicePixelRatio||1,Math.sqrt(1510000/(w*h)))
    if(canvas.width!==Math.round(w*res)||canvas.height!==Math.round(h*res)){
      canvas.width=Math.round(w*res);canvas.height=Math.round(h*res)
    }
    const W=canvas.width,H=canvas.height
    pen.setTransform(1,0,0,1,0,0);pen.clearRect(0,0,W,H)
    pen.setTransform(H,0,0,H,W/2,H/2)
    pen.globalCompositeOperation='lighter'
    reflect(t,w,h,pose,shot.letter)
    if(t<2.85){
      // Project the spray through the same descending camera as the water.
      const e=clamp((t-1.4)/1.45)**1.75,angle=.115*sin(e*PI)
      const y=1.5*(1-e*e),z=3.78*(1-e)**2
      const tilt=Math.atan2(1.5*(1+e),max(.001,3.78*(1-e)))-.1566*(1-smooth(1.4,2.64,t))
      const hit=.76*Math.tan(Math.atan2(y,z)-tilt),age=max(0,t-impact)
      const brightness=smooth(1.09,1.37,t)*(1-smooth(2.55,2.84,t))
      pen.rotate(angle)
      dot(0,hit,.068+.062*exp(-10*age),brightness*.68)
      for(let p of mist){
        const dx=cos(p.a)*p.l*age,dz=sin(p.a)*p.l*age
        const dy=p.v*age*2.24-2.79*age*age
        if(dy<0)continue
        const target=(y-dy)*sin(tilt)+(z-dz)*cos(tilt)
        const sy=(y-dy)*cos(tilt)-(z-dz)*sin(tilt)
        dot(.76*dx/target,.76*sy/target,(.003+p.k*.012),brightness*clamp(dy*13))
      }
      pen.rotate(-angle)
      if(t<1.4)return
    }
    // Currents draw small colonies of lights out toward the edges. These
    // linger under the surface, before the golden star streaks take over.
    const sea=smooth(2.54,3.08,t)*(1-smooth(3.78,4.43,t))
    if(sea>0)for(let p of plankton){
      const age=(t-2.54)*p.rate
      const depth=1.85+p.z*2.8-age*1.25
      if(depth<.26)continue
      const angle=p.a+.18*age+.062*sin(3*age+p.phase)
      const rad=(.21+p.z*.72+.12*sin(p.phase))/depth
      const x=cos(angle)*rad,y=sin(angle)*rad-.046*age
      if(Math.abs(y)>.58||Math.abs(x)>w/h*.5+.06)continue
      const blink=.38+.62*(.5+.5*sin(age*5.2+p.phase))**3
      const size=min(.038,(.009+.019*p.z)/depth)
      dot(x,y,size,blink*sea,aqua)
      dot(x+.43*size,y+.26*size,size*.44,blink*sea*.78,aqua)
    }
    const u=max(0,t-2.21)
    const distance=1.82*u*u
    const roll=sin(u*.99)*.27+smooth(3.4,5.2,t)*.57
    const opacity=smooth(2.48,3.07,t)*(1-smooth(4.56,arrival,t))
    const swim=smooth(2.6,3.03,t)*(1-smooth(3.47,4.24,t))
    const warp=smooth(3.43,4.7,t)*(1-smooth(4.88,5.48,t))
    for(let p of points){
      const depth=(p.z+35-distance*p.rate)%7
      if(depth<.06)continue
      const rad=p.r/depth,a=p.a+roll*p.rate+.24*warp/depth
      const x=rad*cos(a)
      const y=rad*sin(a)-(p.bubble?.13*swim*u/depth:0)
      if(Math.abs(y)>.57||Math.abs(x)>.5*w/h+.08)continue
      const strength=opacity*min(1,(7-depth)*1.2)*(.26+p.sz*.71)*(1-.48*swim)
      const scale=(.004+p.sz*.023)/depth
      if(p.bubble&&swim>.015){
        dot(x,y,min(.073,scale*2),strength*swim,air)
      }else{
        if(warp>.015){
          pen.globalAlpha=clamp(strength*warp*.74)
          pen.lineWidth=min(.0024,.0021/depth)
          pen.strokeStyle=p.bubble?'#abefff':'#ffd7b6'
          const trail=warp*min(.41,.38/depth)
          pen.beginPath();pen.moveTo(x,y)
          pen.lineTo(x*(1-trail)+y*.023*warp,y*(1-trail)-x*.023*warp);pen.stroke()
        }
        dot(x,y,min(.056,scale),strength,swim>.25?aqua:sun)
      }
    }
    glimpses(pen,shot.frames||[],t,w/h)
    beacon(pen,t,w,h,target,shot.gem)
  }
}

export function pool(root,envelope){
  const canvas=root.querySelector('.water'),puffs=root.querySelector('.drift')
  const movie=root.querySelector('video'),seal=document.querySelector('#fallingLetter')
  let layer,particles,live,started=false
  const shot={frames:[]}
  const crystal=document.querySelector('#cosmos .crystal')
  function warm(){
    if(started)return
    started=true
    try{layer=surface(canvas)}catch{}
    try{particles=makeDust(puffs)}catch{}
    if(particles){
      for(const [key,file] of [['letter','envelope'],['gem','heart']]){
        const img=shot[key]=document.createElement('img')
        img.decoding='async';img.src=asset('stills/'+file+'.webp')
      }
    }
    if(!layer){
      movie.muted=true;movie.preload='auto';movie.src=asset('tide.mp4')
    }
  }
  let lastPaint=-1
  document.addEventListener('visibilitychange',()=>{
    if(live||root.hidden)return
    if(document.hidden)movie.pause()
    else playFrom(max(lastPaint,0))
  })
  function playFrom(t){
    live=false;movie.hidden=false;canvas.hidden=true
    if(!movie.src)movie.src=asset('tide.mp4')
    movie.muted=true
    try{movie.currentTime=t;movie.play()?.catch(()=>{})}catch{}
  }
  function start(sources=[]){
    warm()
    shot.frames=[]
    // A failed picture must never interrupt the dive.
    if(particles)for(const img of sources){
      try{shot.frames.push(pearl(img))}catch{}
    }
    live=Boolean(layer?.ready)
    root.style.opacity='0';root.hidden=false
    canvas.hidden=!live;movie.hidden=live
    lastPaint=-1
    if(!live)playFrom(0)
  }
  function paint(time,pose){
    if(time-lastPaint<.014&&time!==0&&(pose||seal.hidden))return
    lastPaint=time
    if(live&&!layer.ready)playFrom(time)
    const w=innerWidth,h=innerHeight
    root.style.opacity=smooth(0,.59,time)*(1-smooth(arrival,duration,time))
    if(live)layer.paint(time,w,h)
    else if(movie.readyState>1&&!movie.seeking&&Math.abs(movie.currentTime-time)>(movie.paused ? .036 : .15))
      movie.currentTime=time
    if(particles){
      try{particles(time,w,h,pose,shot,time>4.06?crystal.getBoundingClientRect():null)}
      catch{puffs.hidden=true;particles=null}
    }
    seal.hidden=!pose||(!pose.keep&&envelope.classList.contains('live'))
    seal.classList.toggle('kept',!!pose?.keep)
    if(!seal.hidden){
      seal.style.width=pose.size+'px'
      seal.style.transform='translate3d('+pose.x+'px,'+pose.y+'px,0) translate(-50%,-50%) rotate('+pose.zAngle+'rad) rotateX('+pose.xAngle+'rad)'
    }
  }
  function end(){
    if(!live)try{movie.pause()}catch{}
    shot.frames=[];seal.hidden=true;root.hidden=true
  }
  return {warm,start,paint,end}
}
