import {blossom} from './garden.js'
import {ease} from './poses.js'
const {sin,cos,min,max,PI,hypot}=Math
const mix=(a,b,t)=>a+(b-a)*t
export const introEnd=4.16,travelEnd=4.64

// A single playhead drives the GLB, rendered backup, both bears and the garden.
// No independent timeouts to race a hidden tab, cancelled intro or slow device.
export function lockCue(t,u=0){
  const at=(a,d)=>ease((t-a)/d)
  const after=(a,d)=>ease((u-a)/d)
  const appear=at(.54,1.18)
  const fly=after(2.08,2.56)
  return {
    arrive:appear+.086*sin(PI*at(1.27,.82)),
    light:at(0,.62)*(1-at(1.31,1.03)),
    walk:at(1.35,1.29),peek:at(2.17,.74)*(1-at(3.34,.81)),
    ready:at(3.45,.71),turn:after(.78,.74),
    reach:after(0,.85)*(1-after(1.52,.63)),
    lift:after(1.32,.38),hinge:after(1.56,.62),
    split:after(1.86,1.38),fly,
    keyFade:1-after(1.55,.46),
    reveal:after(1.86,.39),flare:after(4.02,.62)
  }
}

const atmosphere=(t,u)=>ease((t-.96)/1.1)*(1-ease(u/1.52))
export function lockMark(c,side,w,anchor,r,size,u){
  const distance=min(w*.5-size*.45,r*.465+size*.43)
  const walk=side>0?ease(min(1,c.walk*1.16)):c.walk
  let x=mix(side>0?-size*.54:w+size*.54,anchor[0]-side*distance,walk)
  let y=anchor[1]+r*.274+.049*size*sin(walk*PI)
  const effort=side>0?c.peek:c.reach
  x=mix(x,anchor[0]-side*size*(side>0?.349:.645),effort)
  y=mix(y,anchor[1]+r*.064+size*(side>0?.211:.015),effort)
  if(u>2.55){
    const dive=ease((u-2.55)/.86)
    x=mix(x,anchor[0],dive)
    y=mix(y,anchor[1]+.093*r,dive)-sin(PI*dive)*r*.43
    size*=1-.999*dive
  }
  return {x,y,width:size}
}

export function keyPose(c,cocoa,rect,t){
  const {x,y,width:w,action,u}=cocoa
  const lift=action==='haul'?cos(4*PI*u):sin(t*1.72)*.34
  const aim=c.reach
  const angle=mix(-.24-.091*lift,.115,aim)
  const length=w*mix(.74,.81,aim)
  const tipX=x-w*.122-.65*length*cos(angle)
  const tipY=y+w*(action==='sad'?.186:.108)-.029*w*lift-.65*length*sin(angle)
  return {x:mix(tipX,rect.left+rect.width*.5,aim),
    y:mix(tipY,rect.top+rect.width*.571,aim),
    length,angle,twist:c.turn*PI,opacity:c.keyFade,
    pitch:-.81*aim,depth:mix(w*1.94,rect.width*.139,aim)}
}

// Find the changed run, including paste, overwrite, range deletion and undo.
export function edits(oldValue,value){
  let start=0,end=0
  while(start<min(oldValue.length,value.length)&&oldValue[start]===value[start])start++
  while(end<min(oldValue.length,value.length)-start&&oldValue.at(-1-end)===value.at(-1-end))end++
  const added=value.slice(start,value.length-end)
  if(added){
    // Resolve collisions against the prefix so typing, replacing and pasting
    // the same year produce the same four distinct notes, even for 2000.
    const heard=new Set()
    return Array.from(value,(digit,index)=>{
      let tone=(Number(digit)+[0,2,4,6][index])%10
      while(heard.has(tone))tone=(tone+1)%10
      heard.add(tone)
      return {tone,digit:+digit,index,erase:false}
    }).slice(start,start+added.length)
  }
  return Array.from(oldValue.slice(start,oldValue.length-end),(_,i)=>({index:oldValue.length-end-i-1,erase:true}))
}

export function lockPresentation(s){
  const $=x=>document.querySelector(x)
  const jewel=$('.lock'),spark=$('#beacon'),flat=$('#flatKey'),portal=$('#threshold')
  const skip=$('#skipIntro'),form=$('#lock form')
  const ctx=portal.getContext('2d')
  const garden=document.createElement('img')
  let loaded=false,prev=-1,flowers,lastT
  const set=(el,name,x)=>el.style.setProperty('--'+name,String(x))
  function begin(t,u,dt){
    const c=s.lockCue=lockCue(t,u)
    const p=s.attention,follow=p&&s.elapsed-p.at<2.2&&!s.reduced?1:0
    const speed=1-Math.exp(-dt*8)
    s.px+=((follow?p.x/innerWidth*2-1:0)-s.px)*speed
    s.py+=((follow?p.y/innerHeight*2-1:0)-s.py)*speed
    set(jewel,'pan',s.px*22+'%')
    set(jewel,'rise',s.py*19+'%')
    set(jewel,'facing',s.px*8+'deg')
    set(jewel,'lift',s.py*-7+'deg')
    if(lastT===t&&!u)return
    lastT=t
    const opacity=c.ready*(1-ease(u/.48))
    if(form.inert!==(!!u||!c.ready))form.inert=!!u||!c.ready
    set(form,'ready',opacity)
    skip.hidden=!!s.reduced||(!u&&t>=introEnd)
    if(!skip.hidden&&skip.textContent!==(u?'Skip flight':'Skip intro'))skip.textContent=u?'Skip flight':'Skip intro'
    set(jewel,'approach',c.arrive)
    set(jewel,'halo',c.light)
    set(jewel,'part',c.split*121+'%')
    set(jewel,'swing',c.split*40+'deg')
    set(jewel,'openGlow',c.reveal)
    set(jewel,'catch',c.lift)
    document.body.style.setProperty('--sunrise',String(atmosphere(t,u)))
    set(jewel,'bodyAlpha',1-ease((u-2.65)/.44))
    set(jewel,'beamScale',.044+ease(t/1.54)*1.32)
    set(jewel,'beamY',(-1+ease(t/1.54))*11+'vh')
    jewel.classList.toggle('released',c.lift>.6)
    if(!loaded&&t>=1.6){garden.src=s.gardenURL;loaded=true}
    if(u>0&&ctx&&!flowers)flowers=gardenSprites(()=>document.createElement('canvas'))
    if(u>0)$('#flare').style.opacity=String(c.flare*.25)
  }
  function paint(t,u){
    const rect=jewel.getBoundingClientRect(),c=s.lockCue
    const k=s.key=keyPose(c,s.cast.cocoa,rect,t)
    flat.style.width=k.length*1.32+'px'
    flat.style.transform='translate3d('+k.x+'px,'+k.y+'px,0) rotate('+k.angle+'rad) rotateY('+k.pitch+'rad) rotateX('+k.twist+'rad) translate(-4.545%,-50%)'
    flat.style.opacity=k.opacity
    flat.hidden=jewel.classList.contains('live')||k.opacity===0||!c.walk
    spark.hidden=c.light===0
    if(!ctx||!c.reveal)return
    if(s.limited&&prev>=0&&u-prev<.025&&u<4.51)return
    prev=u
    portal.hidden=false
    const w=innerWidth,h=innerHeight,dpr=min(window.devicePixelRatio||1,s.limited?1:1.5,1560/max(w,h))
    if(portal.width!==Math.round(w*dpr)||portal.height!==Math.round(h*dpr)){
      portal.width=Math.round(w*dpr);portal.height=Math.round(h*dpr)
    }
    ctx.setTransform(dpr,0,0,dpr,0,0)
    drawGarden(ctx,w,h,c,rect,garden,u,flowers)
  }
  function dispose(){
    flowers=null
    portal.width=portal.height=1
    garden.removeAttribute('src')
  }
  return {begin,paint,dispose}
}

// Prepaint two layered flowers and a leaf for the near and far vines.
export function gardenSprites(canvas){
  return [0,1,2].map(i=>{
    const image=canvas()
    image.width=image.height=256
    const g=image.getContext('2d')
    if(i<2)blossom(g,i?.89:1,1.5,i===1)
    else{
      const grad=g.createLinearGradient(0,76,0,180)
      for(const [stop,col] of [[0,'#c7d887'],[.48,'#78a978'],[.51,'#578a70'],[1,'#a8bf7c']])grad.addColorStop(stop,col)
      g.fillStyle=grad;g.beginPath();g.moveTo(0,128)
      g.bezierCurveTo(88,40,136,71,256,128)
      g.bezierCurveTo(163,191,86,206,0,128);g.fill()
    }
    return image
  })
}

// Keep the artwork covering the entire view even when the keyhole is
// off-centre. Move the focus only within the extra crop of the photograph.
export function gardenCrop(w,h,aspect,flight){
  const height=max(h,w/aspect)*(1.035+.075*flight)
  const width=height*aspect
  return {x:(w-width)/2,y:(h-height)*(.38+.24*flight),width,height}
}

// Project each arch, blossom and drifting petal from a separate position in
// depth. The entrance is at the keyhole. The last arch passes over the lens.
export function drawGarden(g,w,h,c,r,garden,t,flowers){
  const f=c.fly,unit=min(w,h),near=unit*.54
  const cx=mix(r.left+r.width/2,w/2,f),cy=mix(r.top+r.width*.59,h*.5,f)
  const radius=c.reveal*(r.width*(.078+.415*c.split)+hypot(w,h)*ease((t-2.48)/1.06))
  g.clearRect(0,0,w,h)
  g.save();g.beginPath();g.arc(cx,cy,radius,0,PI*2);g.clip()
  // Let the matching wide-screen floral borders come into view at
  // the end of the flight, while the last arch passes the camera.
  g.globalAlpha=1-ease((f-.6)/.4)*ease((w/h-.59)/.23)
  g.fillStyle='#ffecd4';g.fillRect(0,0,w,h)
  if(garden?.naturalWidth&&garden.naturalHeight){
    const crop=gardenCrop(w,h,garden.naturalWidth/garden.naturalHeight,f)
    g.drawImage(garden,crop.x,crop.y,crop.width,crop.height)
  }
  const glow=g.createRadialGradient(cx,cy,0,cx,cy,unit*.6)
  glow.addColorStop(0,'#fffce6');glow.addColorStop(.36,'#ffe7a589');glow.addColorStop(1,'#ffbf9300')
  g.globalAlpha=1-.83*c.flare;g.fillStyle=glow;g.fillRect(0,0,w,h);g.globalAlpha=1
  const zCamera=f*6.91
  for(let j=4;j>=0;j--){
    const z=1.56+j*1.24-zCamera
    if(z<.14)continue
    const k=near/z
    g.save()
    g.globalAlpha=ease((z-.14)/.45)*min(1,2.1/z)
    g.translate(cx+sin(f*PI*2+j*.58)*k*.116,cy+cos(f*5+j)*k*.082)
    g.scale(k,k)
    g.rotate(.045*sin(t*.6+j))
    for(let side of [-1,1]){
      g.save();g.scale(side,1)
      const vine=g.createLinearGradient(0,.12,0,1.43)
      vine.addColorStop(0,'#ae9559');vine.addColorStop(1,'#b8a67200')
      g.strokeStyle=vine;g.lineWidth=.013
      g.beginPath();g.moveTo(.88,2);g.bezierCurveTo(.81,.3,1.24,-1.08,-.012,-1.08);g.stroke()
      for(let a=0;a<24;a++){
        const theta=min(a/15,1)*1.57
        const x=.89*sin(theta)+sin(2*a+j)*.027
        const y=-1.06*cos(theta)+max(a-15,0)*.16
        if(max(Math.abs(k*x)-w,Math.abs(k*y)-h)>k*.3)continue
        g.save()
        g.translate(x,y);g.rotate(theta+a*.81+j)
        g.drawImage(flowers[2],-.06,-.087,.25,.175)
        if(a%3!==1){
          const d=.248+.125*(.5+.5*cos(a*3+j))
          g.rotate(sin(a*1.29+j)*.73)
          g.drawImage(flowers[(a+j)%2],-d*.5,-d*.5,d,d)
        }
        g.restore()
      }
      g.restore()
    }
    g.restore()
  }
  for(let j=0;j<104;j++){
    const z=.42+(j*3.806+12-zCamera)%10
    const k=near/z,a=j*2.4+t*.34
    const distance=.5+j%10*.24
    g.fillStyle=j%3?'#fffad6db':'#ff8fa9d9'
    g.beginPath();g.ellipse(cx+k*cos(a)*distance,cy+k*sin(a)*distance,k*.019,k*.008,t*2+j,0,PI*2);g.fill()
  }
  g.restore()
  if(radius<max(w,h)){
    const edge=g.createRadialGradient(cx,cy,radius*.68,cx,cy,radius*1.28)
    edge.addColorStop(0,'#fff5cf00');edge.addColorStop(.51,'#fff2c6c4');edge.addColorStop(.55,'#fffadffc');edge.addColorStop(1,'#ffcd7700')
    g.fillStyle=edge;g.fillRect(0,0,w,h)
    g.strokeStyle='#fff5d9';g.lineWidth=1.7;g.shadowBlur=18;g.shadowColor='#ffbd40'
    g.beginPath();g.arc(cx,cy,radius,0,2*PI);g.stroke();g.shadowBlur=0
  }
}
