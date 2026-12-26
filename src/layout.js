// Camera silhouette in the orthographic 3.8-unit frame, including tilt.
// Model, fallback, pointer target and a raised paw must clear the same space.
const {min,max,abs}=Math
export function boothMark(rect,w,h){
  const {top,width:d,left}=rect
  const cx=left+d/2
  const room=min(cx,w-cx)-.26*d
  const size=max(44,min(room-22,d*.365,h*.16,w*.26))
  return {size,offset:.26*d+size*.5+max(8,min(42,(room-size)/2)),y:top+d}
}

// Walk around the camera during scroll reversals. Smoothly shrink through
// the narrow side lanes, then expand on either side of the photograph.
export function skirtBooth(rect,w,h,side,x,y,width,settled=0,stage=null){
  if(!rect?.width||rect.top>h*1.34||rect.top+rect.width*1.2+64<-h*.35)return {x,y,width}
  const d=rect.width,cx=rect.left+d*.5,outer=min(cx,w-cx)
  const zones=[
    [rect.top+.014*d,rect.top+.735*d,.5*d],
    [rect.top+.57*d,rect.top+1.19*d,.26*d],
    [rect.top+1.19*d,rect.top+1.19*d+64,82]
  ]
  if(stage?.height){
    // Reserve the entire landing strip, then the button below it.
    zones[1][1]=rect.top+1.19*d
    zones[2]=[stage.top+stage.height+4,stage.top+stage.height+58,82]
    if(y-width*.5>=zones[1][1]+2&&y+width*.5<=zones[2][0]-2)return {x,y,width}
  }
  let inset=0
  for(const [a,b,radius] of zones){
    const vertical=max(a-y,y-b,0)
    const delta=max(0,vertical-.5*width-3)
    // As both feet settle below the lens the actors can lean closer to
    // the print. Keep the full exclusion width whenever boxes intersect.
    const slope=y>b&&radius===.5*d ? .47+settled*2.6 : .47
    inset=max(inset,radius+6-delta*slope)
  }
  if(!inset)return {x,y,width}
  width=min(width,max(1,outer-inset-2))
  const dx=max(inset+width*.5,min(outer-width*.5-2,(cx-x)*side))
  return {x:cx-side*dx,y,width}
}

export function nearFlames(u,v,size,locations){
  // The flames grow up from the wick. Pad on both sides for a fingertip.
  const pad=max(16/size,.045)
  return locations.some(([x,y])=>abs(u-x/100)<=pad+.016&&v>=y/100-.076-pad&&v<=y/100+pad)
}

// Avoid treating a one-frame hitch as a slow device. Change resolution only
// after sustained samples, with a longer cooldown for raising it again.
export function qualityBudget(w,h,dpr,limited=false){
  const area=max(1,w*h)
  const cap=limited?1.2:w<=650?1.85:1.5
  return max(.75,min(dpr||1,cap,Math.sqrt((limited?900000:2200000)/area)))
}
export function regulator(limit){
  let ratio=limit,bad=0,good=0
  return (ms,interval)=>{
    if(ms<1||ms>190)return ratio
    const slow=ms>max(38,interval*1.45)
    bad=slow?bad+1:max(0,bad-1)
    good=ms<interval+4?good+1:0
    if(bad>=16||good>=240){
      ratio=bad>=16?max(min(limit,1),ratio-.25):min(limit,ratio+.125)
      bad=good=0
    }
    return ratio
  }
}

// Only fill the small gaps just outside a moving frame. A real hit on the
// heart or another picture is always handled by its native button.
export function nearestMemory(buttons,x,y){
  let found=null,best=Infinity
  for(const b of buttons){
    const r=b.getBoundingClientRect()
    if(r.width<18||r.height<18)continue
    const dx=Math.abs(x-r.left-r.width/2),dy=Math.abs(y-r.top-r.height/2)
    if(dx>Math.max(22,r.width/2)||dy>Math.max(22,r.height/2))continue
    const distance=dx*dx+dy*dy
    if(distance<best){best=distance;found=b}
  }
  return found
}

// Wheel and touch input can arrive less often than display refreshes.
// Keep rendering through the gaps, without changing native scroll position.
export function scrollMotion(){
  let last=-Infinity,pace=0
  return (now,dy,dt)=>{
    if(dy){
      pace=Math.max(-1,Math.min(1,dy/Math.max(1,Math.min(48,now-last))*3))
      last=now
    }
    const age=now-last
    return {active:age<220,velocity:pace*Math.exp(-Math.max(0,age-38)/46),
      blend:1-Math.exp(-dt*14)}
  }
}
