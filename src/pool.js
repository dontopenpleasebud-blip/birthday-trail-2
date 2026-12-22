import {asset} from './resource.js'
import tide from './tide.glsl'

const {sin,cos,min,max,PI,exp}=Math
const clamp=x=>min(1,max(0,x))
function smooth(a,b,t){let x=clamp((t-a)/(b-a));return x*x*(3-2*x)}
const blend=(a,b,t)=>a+(b-a)*t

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
      if(canvas.width!==width||canvas.height!==height){
        canvas.width=width;canvas.height=height
        gl.viewport(0,0,width,height)
        gl.uniform2f(size,width,height)
      }
      gl.uniform1f(sec,time)
      gl.drawArrays(gl.TRIANGLES,0,3)
    }
  }
  sky.onload=()=>{
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,true)
    gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,sky)
    effect.ready=true;effect.paint(0,160,96)
  }
  sky.src=asset('night.webp')
  canvas.addEventListener('webglcontextlost',()=>{effect.ready=false;canvas.hidden=true})
  return effect
}

// Perspective sprites. The film and live water use the same particle pass.
function sprite(bubble){
  const c=document.createElement('canvas')
  c.width=c.height=96
  const pen=c.getContext('2d')
  pen.translate(48,48)
  const light=pen.createRadialGradient(0,0,0,0,0,46)
  const stops=bubble?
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
  if(!pen)return ()=>{}
  const air=sprite(true),sun=sprite(false)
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
  return (t,w,h)=>{
    const res=min(1.55,devicePixelRatio||1,Math.sqrt(1510000/(w*h)))
    if(canvas.width!==Math.round(w*res)||canvas.height!==Math.round(h*res)){
      canvas.width=Math.round(w*res);canvas.height=Math.round(h*res)
    }
    const W=canvas.width,H=canvas.height
    pen.setTransform(1,0,0,1,0,0);pen.clearRect(0,0,W,H)
    pen.setTransform(H,0,0,H,W/2,H/2)
    pen.globalCompositeOperation='lighter'
    if(t<2.85){
      // Project the spray through the same descending camera as the water.
      const e=clamp((t-1.4)/1.45)**1.75,angle=.115*sin(e*PI)
      const y=1.5*(1-e*e),z=3.78*(1-e)**2
      const tilt=Math.atan2(1.5*(1+e),max(.001,3.78*(1-e)))-.1566*(1-smooth(1.4,2.64,t))
      const hit=.76*Math.tan(Math.atan2(y,z)-tilt),age=max(0,t-1.36)
      const brightness=smooth(1.09,1.37,t)*(1-smooth(2.55,2.84,t))
      pen.rotate(angle)
      dot(0,hit,.085+.15*exp(-9*age),brightness*.93)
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
    const u=max(0,t-2.21)
    const distance=1.82*u*u
    const roll=sin(u*.99)*.27+smooth(3.4,5.2,t)*.57
    const opacity=smooth(1.5,2.84,t)*(1-smooth(4.56,arrival,t))
    const swim=smooth(2.6,3.03,t)*(1-smooth(3.47,4.24,t))
    const warp=smooth(3.43,4.7,t)*(1-smooth(4.88,5.48,t))
    for(let p of points){
      const depth=(p.z+35-distance*p.rate)%7
      if(depth<.06)continue
      const rad=p.r/depth,a=p.a+roll*p.rate+.24*warp/depth
      const x=rad*cos(a)
      const y=rad*sin(a)-(p.bubble?.13*swim*u/depth:0)
      if(Math.abs(y)>.57||Math.abs(x)>.5*w/h+.08)continue
      const strength=opacity*min(1,(7-depth)*1.2)*(.26+p.sz*.71)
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
        dot(x,y,min(.056,scale),strength)
      }
    }
  }
}

export const impact=1.36,arrival=4.96,duration=5.82
export function letterPath(t,rect,w,h,scrolling){
  const lift=smooth(0,.62,t),drop=clamp((t-.54)/.82)**2
  const originY=scrolling?h*.37:rect.top+rect.height*.5
  const width=rect.width||min(w*.61,h*.28)
  return {
    x:w*.5+sin(PI*t/impact)*min(.075*w,h*.059),
    y:blend(blend(originY,.345*h,lift),.62*h,drop),
    size:width*(1-.33*lift-.66*drop),
    xAngle:.12-.69*lift-1.16*drop,
    yAngle:.25*sin(t*6.13)+.64*drop,
    zAngle:-.09-.23*sin(3.71*t)+.38*drop
  }
}

export function pool(root,envelope){
  const canvas=root.querySelector('.water'),puffs=root.querySelector('.drift')
  const movie=root.querySelector('video'),seal=document.querySelector('#fallingLetter')
  let layer,particles,live,started=false
  function warm(){
    if(started)return
    started=true
    try{layer=surface(canvas)}catch{}
    try{particles=makeDust(puffs)}catch{}
    if(!layer){
      movie.muted=true;movie.preload='auto';movie.src=asset('tide.mp4')
    }
  }
  let lastPaint=-1
  function playFrom(t){
    live=false;movie.hidden=false;canvas.hidden=true
    if(!movie.src)movie.src=asset('tide.mp4')
    movie.muted=true
    try{movie.currentTime=t;movie.play()?.catch(()=>{})}catch{}
  }
  function start(){
    warm()
    live=Boolean(layer?.ready)
    root.style.opacity='0';root.hidden=false
    canvas.hidden=!live;movie.hidden=live
    lastPaint=-1
    if(!live)playFrom(0)
  }
  function paint(time,pose){
    if(time-lastPaint<.014&&time!==0&&pose)return
    if(!pose&&time-lastPaint<.014&&seal.hidden)return
    lastPaint=time
    if(live&&!layer.ready)playFrom(time)
    const w=innerWidth,h=innerHeight
    root.style.opacity=smooth(0,.59,time)*(1-smooth(arrival,duration,time))
    if(live)layer.paint(time,w,h)
    else if(movie.readyState>1&&Math.abs(movie.currentTime-time)>.2)movie.currentTime=time
    if(particles)particles(time,w,h)
    seal.hidden=!pose||(!pose.keep&&envelope.classList.contains('live'))
    seal.classList.toggle('kept',!!pose?.keep)
    if(!seal.hidden){
      seal.style.width=pose.size+'px'
      seal.style.transform='translate3d('+pose.x+'px,'+pose.y+'px,0) translate(-50%,-50%) rotate('+pose.zAngle+'rad) rotateX('+pose.xAngle+'rad)'
    }
  }
  function end(){
    if(!live)try{movie.pause()}catch{}
    seal.hidden=true;root.hidden=true
  }
  return {warm,start,paint,end}
}
