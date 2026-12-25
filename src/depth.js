// All passage cues use the same clock, in seconds from the start of the water shot.
export const impact=1.36,entry=2.85,arrival=4.96,duration=5.82
export const clamp=x=>Math.min(1,Math.max(0,x))
export function smooth(a,b,t){const x=clamp((t-a)/(b-a));return x*x*(3-2*x)}
export const blend=(a,b,t)=>a+(b-a)*t

const {sin,cos,atan2,PI,min,max}=Math
const lens=.76,eyeY=1.5,eyeZ=3.78
const pitch=atan2(eyeY,eyeZ)-.1566,cp=cos(pitch),sp=sin(pitch)
const contact=.5+lens*Math.tan(.1566)

export function letterPath(t,rect,w,h,scrolling){
  const lift=smooth(0,.62,t),drop=clamp((t-.54)/(impact-.54))**2
  const originY=scrolling?h*.37:rect.top+rect.height*.5
  const width=rect.width||min(w*.26,h*.14)
  return {
    x:w*.5+sin(PI*t/impact)*min(.075*w,h*.059),
    y:blend(blend(originY,.398*h,lift),contact*h,drop),
    size:blend(width,min(w*.29,h*.18),lift)*(1-.34*drop)*(1-.68*smooth(1.293,impact,t)),
    xAngle:.12-.43*lift-.99*drop,
    yAngle:.25*sin(t*6.13)+.64*drop,
    zAngle:-.09-.23*sin(3.71*t)+.38*drop
  }
}

// Recover a point above the contact site from its screen ray. Mirror it
// across Y=0 and project again through the camera in tide.glsl.
export function reflectionOf(pose,w,h){
  const v=(.5-pose.y/h)/lens
  const depth=eyeZ/(cp+v*sp)
  const height=max(0,eyeY+depth*(v*cp-sp))
  const reflectedDepth=eyeZ*cp+(eyeY+height)*sp
  const ratio=depth/reflectedDepth
  return {
    x:w/2+(pose.x-w/2)*ratio,
    y:h*(.5+lens*((eyeY+height)*cp-eyeZ*sp)/reflectedDepth),
    width:pose.size*ratio, height:pose.size*ratio*ratio,
    distance:height
  }
}

// A developed print and the portrait are the only allowed sources. Reuse
// their existing elements, including local blob URLs in personalised gifts.
export function memories(portrait,camera){
  const frames=[]
  for(const img of [portrait,camera?.developedImage]){
    if(img?.complete&&img.naturalWidth&&img.naturalHeight&&!frames.some(f=>f.src===img.src))
      frames.push(img)
  }
  return frames
}

export function bubblePath(t,i,aspect){
  const age=clamp((t-2.85-i*.17)/1.22),side=i?1:-1
  const radius=min(.098,aspect*.156)*(.45+.79*age)
  const x=side*min(.24,aspect*.246)*(.68+.39*age)+min(.012,.022*aspect)*sin(5*age+2*i)
  return {x,y:.256-.525*age+.048*i+.022*sin(3.8*age+2*i),radius,
    alpha:smooth(.01,.28,age)*(1-smooth(.72,1,age))}
}

export function heartbeat(t,target,w,h){
  const link=smooth(4.06,5.14,t)
  const width=target?.width||min(.36*w,.27*h)
  const far=min(w,h)*(.062+.017*sin(11.3*t))
  return {x:blend(w/2,target?target.left+width/2:w/2,link),
    y:blend(h/2,target?target.top+target.height/2:h/2,link),
    size:blend(far,width,smooth(3.91,5.24,t)**1.55),
    glow:smooth(3.45,4.05,t),tilt:(1-link)*.18*sin(t*4.8)}
}

// Log-frequency motion feels even to the ear. Return to full bandwidth
// before the final music starts.
export function transmission(t){
  const depth=smooth(entry-.23,entry+.19,t)*(1-smooth(3.52,4.74,t))
  return {cutoff:20000*(.044**depth),depth}
}
