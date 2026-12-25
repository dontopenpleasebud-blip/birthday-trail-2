import {reflectionOf,bubblePath,heartbeat,smooth,clamp,impact} from './depth.js'
const {sin,cos,min,max,PI}=Math

function surface(size){
  const c=document.createElement('canvas')
  c.width=c.height=size
  return c
}

// A small offscreen image of the rotating seal is sampled in horizontal
// bands. Each band follows two travelling waves at the water surface.
export function mirror(pen){
  const c=surface(192),p=c.getContext('2d')
  return (time,w,h,pose,letter)=>{
    if(!pose||time<.11||time>=impact)return
    const echo=reflectionOf(pose,w,h)
    const d=echo.distance
    const strength=smooth(.11,.51,time)*(1-smooth(1.31,impact,time))
    const size=192
    p.clearRect(0,0,size,size)
    p.save()
    p.translate(96,96)
    p.rotate(pose.zAngle)
    p.scale(cos(pose.yAngle),cos(pose.xAngle))
    if(pose.keep){
      p.fillStyle='#ffbdcf'
      p.shadowColor='#ff86b9';p.shadowBlur=12
      p.textAlign='center';p.textBaseline='middle'
      p.font='125px Georgia,serif';p.fillText('♥',0,12)
    }else if(letter?.naturalWidth)p.drawImage(letter,-96,-96,192,192)
    p.restore()
    const x=(echo.x-w*.5)/h,y=echo.y/h-.5
    const width=echo.width/h,height=echo.height/h
    pen.save()
    pen.translate(x,y)
    pen.scale(width,-height)
    const halo=pen.createRadialGradient(0,0,0,0,0,.82)
    halo.addColorStop(0,pose.keep?'#ff76b4b5':'#ffc67684')
    halo.addColorStop(1,'#d2327d00')
    pen.globalAlpha=strength*.76;pen.fillStyle=halo
    pen.fillRect(-1,-.78,2,1.56)
    pen.globalCompositeOperation='source-over'
    const bands=min(64,max(16,Math.round(echo.height*.56)))
    for(let j=0;j<bands;j++){
      const phase=(echo.y-j*echo.height/bands)*.29
      const ripple=sin(phase+time*8)+.52*sin(phase*2.46-time*7.81)
      const bend=(.019+.017*d)*ripple
      pen.globalAlpha=clamp(strength*(.60+.12*ripple+.08*cos(phase*.5-time*3)))
      pen.drawImage(c,0,j*size/bands,size,size/bands,bend-.5,j/bands-.5,1,1.07/bands)
    }
    pen.restore()
  }
}

// Clip the already-visible photograph to a pearl, then add a thin-film rim,
// two glints and a tinted, translucent meniscus. Cache only for this shot.
export function pearl(img){
  const c=surface(224),g=c.getContext('2d')
  g.translate(112,112)
  g.beginPath();g.arc(0,0,94,0,2*PI);g.clip()
  const w=img.naturalWidth,h=img.naturalHeight,crop=min(w,h)
  g.globalAlpha=.37
  g.drawImage(img,(w-crop)*.5,(h-crop)*.30,crop,crop,-94,-94,188,188)
  g.globalAlpha=1
  const lens=g.createRadialGradient(-8,-7,4,0,0,95)
  for(const [stop,color] of [[0,'#86dfff08'],[.68,'#67c3fa21'],[.88,'#1658b058'],[.956,'#9aedff83'],[.99,'#fce6ffc4'],[1,'#5e89f4a8']])
    lens.addColorStop(stop,color)
  g.fillStyle=lens;g.fillRect(-95,-95,190,190)
  g.lineCap='round'
  for(const [radius,a,b,width,color] of [[87,3.5,4.83,3,'#9adfff'],[80,3.88,4.35,7,'#fffaffeb'],[88,.24,1.51,3,'#ffbfe6'],[83,.56,.84,4,'#ffedfa']]){
    g.lineWidth=width;g.strokeStyle=color;g.beginPath();g.arc(0,0,radius,a,b);g.stroke()
  }
  return c
}

export function glimpses(pen,frames,t,aspect){
  if(t<2.85||t>4.26)return
  pen.save()
  pen.globalCompositeOperation='source-over'
  for(const [i,image] of frames.entries()){
    const {x,y,radius,alpha}=bubblePath(t,i,aspect)
    if(alpha<=0)continue
    pen.save()
    pen.translate(x,y)
    const squeeze=1+.034*sin(t*11+i*3)
    pen.scale(squeeze,1/squeeze)
    const r=radius*1.19
    pen.globalAlpha=alpha*.91
    pen.drawImage(image,-r,-r,2*r,2*r)
    pen.restore()
  }
  pen.restore()
}

export function beacon(pen,t,w,h,target,gem){
  if(t<3.45)return
  const {x,y,size,glow,tilt}=heartbeat(t,target,w,h)
  const r=size/h,soft=1-smooth(4.64,5.72,t)
  pen.save()
  pen.translate((x-w/2)/h,(y-h/2)/h)
  pen.rotate(tilt)
  const aura=pen.createRadialGradient(0,0,0,0,0,r*1.53)
  aura.addColorStop(0,'#ffe2ab')
  aura.addColorStop(.23,'#ff689fb8')
  aura.addColorStop(.54,'#ff3aae47')
  aura.addColorStop(1,'#a636c900')
  pen.globalAlpha=glow*soft*.91
  pen.fillStyle=aura
  pen.fillRect(-r*1.54,-r*1.54,r*3.08,r*3.08)
  pen.globalCompositeOperation='source-over'
  pen.globalAlpha=glow
  if(gem?.naturalWidth)pen.drawImage(gem,-r/2,-r/2,r,r)
  else{
    pen.font=(.97*r)+'px Georgia,serif'
    pen.fillStyle='#ff809e';pen.textAlign='center';pen.textBaseline='middle'
    pen.fillText('♥',0,0)
  }
  pen.globalCompositeOperation='lighter'
  pen.globalAlpha=glow*soft*.55
  pen.fillRect(-r*1.54,-r*1.54,r*3.08,r*3.08)
  pen.restore()
}
