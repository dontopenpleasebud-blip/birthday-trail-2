import {blossom} from './garden.js'
import {ease} from './poses.js'
const {sin,cos,min,max,abs,PI}=Math

// Track the actual gap, so lines wrapping on a narrow phone never shift
// the blossom into a heading. A continuous parameter also plays backwards.
export function crossing(y,gap,w,h,index){
  const progress=1-y/h
  const weight=ease((progress-.115)/.245)*ease((.885-progress)/.245)
  if(!weight)return null
  return {index,y,weight,progress,size:min(198,w*.419,h*.205,max(69,gap*.988))}
}
export function drawVine(c,stage,t,w,h){
  const {progress,size,index}=stage
  const opened=ease((progress-.135)/.322)
  const scatter=ease((progress-.546)/.331)
  const hue=[329,2,22,300,340][index]
  const unit=c.canvas.width/w
  c.setTransform(unit,0,0,unit,0,0)
  c.clearRect(0,0,w,h)
  c.translate(w/2,h/2)
  // Make room for the joined paws. Keep the bloom beside them on the
  // late crossings, inside the same canvas on narrow screens.
  if(index>=2){
    c.translate((index===3?-1:1)*w*.318,0)
    const shrink=min(.81,w*.278/size)
    c.scale(shrink,shrink)
  }
  c.save()
  c.globalAlpha=stage.weight*(1-.95*scatter)
  const span=min(w*.435,size*2.06)
  for(const side of [-1,1]){
    c.save();c.scale(side,1)
    const y=u=>size*(.062+.113*sin(6*u+t*.57)*sin(PI*u))
    c.lineWidth=1.5;c.strokeStyle='#b87641ba'
    c.beginPath()
    for(let j=0;j<=44;j++){
      const u=j/44*opened
      c.lineTo(span*u,y(u))
    }
    c.stroke()
    for(let k=0;k<7;k++){
      const u=.24+k*.107
      const amount=ease((opened-u)*5.9)
      if(!amount)continue
      const l=min(size*.21,span*.16)*amount
      c.save()
      c.translate(span*u,y(u))
      c.rotate((k%2?1:-1)*(.69+.19*sin(t*1.2+k*1.7)))
      const g=c.createLinearGradient(0,0,l,.21*l)
      g.addColorStop(0,'#a66c37');g.addColorStop(.52,'#f8c677');g.addColorStop(1,'#fff8ce')
      c.fillStyle=g
      c.beginPath();c.moveTo(0,0)
      c.quadraticCurveTo(.42*l,-.42*l,l,0);c.quadraticCurveTo(.47*l,.38*l,0,0);c.fill()
      c.restore()
    }
    c.restore()
  }
  c.restore()
  c.save()
  c.globalAlpha=stage.weight
  const scale=size/400*(1+.027*sin(t*1.92))
  c.scale(scale,scale)
  blossom(c,opened,t,false,{scatter,hue})
  c.restore()
  for(let i=0;i<16;i++){
    const phase=(i*.618+t*.14)%1,angle=i*2.4+sin(t*.75+i)*.18
    c.globalAlpha=stage.weight*.78*sin(phase*PI)
    c.fillStyle='#fffee2'
    c.beginPath()
    c.arc(cos(angle)*(.36+phase*.83)*size,sin(angle)*.27*size-phase*size*.23,1.15+i%3*.48,0,PI*2)
    c.fill()
  }
  c.globalAlpha=1
}

export function crossings(s,canvas,chapters){
  const ctx=canvas.getContext('2d')
  let last=-1
  function measure(){
    const h=innerHeight,w=innerWidth
    s.crossing=null
    if(s.chapter==='lock'||s.reduced)return
    for(let i=1;i<chapters.length;i++){
      const next=chapters[i],prev=chapters[i-1]
      const seam=next.getBoundingClientRect().top
      if(seam<h*.055||seam>h*.945)continue
      const last=prev.querySelector('.next:not([hidden])')||prev.querySelector('.actions')||prev.lastElementChild
      const bottom=last.getBoundingClientRect().bottom
      const top=next.firstElementChild.getBoundingClientRect().top
      const gap=top-bottom
      if(gap>32)s.crossing=crossing((top+bottom)/2,gap,w,h,i-1)
      if(s.crossing)break
    }
  }
  function draw(force){
    const stage=s.crossing
    if(!ctx||!stage){canvas.hidden=true;return}
    const w=min(innerWidth,900),h=min(innerHeight*.42,430)
    const dpr=min(1.65,window.devicePixelRatio||1)
    const width=Math.round(w*dpr),height=Math.round(h*dpr)
    if(canvas.width!==width||canvas.height!==height){
      canvas.width=width;canvas.height=height
      canvas.style.width=w+'px';canvas.style.height=h+'px'
    }
    canvas.style.transform='translate3d(-50%,'+(stage.y-h/2)+'px,0)'
    // Move the canvas with every frame. Repaint its fine petal detail
    // independently, particularly on high-refresh displays.
    if(!canvas.hidden&&s.elapsed-last<(force?(s.limited?.04:.022):.046))return
    canvas.hidden=false
    last=s.elapsed
    drawVine(ctx,stage,s.elapsed,w,h)
  }
  return {measure,draw}
}
