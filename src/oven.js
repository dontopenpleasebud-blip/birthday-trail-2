import {pastry,berryPose,waxPose,flamePosition,project,crumbs,mood,ignition,flight,pitch} from './patisserie.js'
const {cos,sin,PI,min,max}=Math
const clamp=x=>min(1,max(0,x))
const pct=n=>n.toFixed(3)+'%'
const lift=h=>pct(-h*100*cos(pitch)/4.1)

// In the low-power version the front and back rows are separate renders.
// Clip one piece of fruit at a time, with its pivot at the tip.
function stills(layers){
  function part(cls){
    const el=document.createElement('i')
    el.className='part '+cls
    layers.append(el)
    return el.style
  }
  const plate=part('plate')
  const base=part('base'),one=part('filling1'),middle=part('middle'),two=part('filling2'),top=part('top')
  const glaze=part('syrup'),fruit=[],wax=[]
  function row(cls,ids){
    const cuts=[0,33,50,68,100]
    ids.forEach((i,k)=>{
      const style=part(cls)
      style.clipPath='inset(0 '+(100-cuts[k+1])+'% 0 '+cuts[k]+'%)'
      style.transformOrigin=[26,39,59,74][k]+'% '+(cls==='fruit'?43:31)+'%'
      fruit[i]=style
    })
  }
  row('orchard',[5,4,3,2])
  for(let i=0;i<4;i++){
    const style=part('wicks'),x=flamePosition(i)[0]
    style.clipPath='inset(0 '+pct(96-x)+' 0 '+pct(x-4)+')'
    wax.push(style)
  }
  row('fruit',[6,7,0,1])
  part('loose-piece')
  function move(style,visible,y,sx=1,sy=1,angle=0){
    style.opacity=clamp(visible)
    style.transform='translateY('+lift(y)+') rotate('+angle+'rad) scale('+sx+','+sy+')'
  }
  return age=>{
    const f=pastry(age)
    move(plate,age*3.4,f.plate,1,1,f.tilt*.077)
    f.layers.forEach((l,j)=>{
      move([base,middle,top][j],l.u*7,l.y-.16-.52*j,l.sx,l.sy,l.lean)
      if(j===2)return
      move([one,two][j],l.spread*6,l.fillingY-.52-.52*j,
        l.spread*(.856+.144*l.squeeze)*l.bulge,(1.4-.4*l.squeeze)*l.compression)
    })
    glaze.clipPath='ellipse('+pct(33*f.coat)+' '+pct(15*f.coat+12*f.pour)+' at 50% 39%)'
    glaze.transform='translateY('+lift(f.layers[2].y-1.2)+')'
    fruit.forEach((style,i)=>{
      const p=berryPose(age,i)
      move(style,p.drop*5,p.lift,1+p.squash*.5,1-p.squash,p.wobble)
    })
    wax.forEach((style,i)=>{
      const p=waxPose(age,i)
      move(style,p.u*5,p.lift)
    })
  }
}

// Concentric arcs turn the four balloon wishes into the four ignition points.
// Both ends are reprojected on resize and scroll, even during a flight.
export function sparkPath(start,end,i,u,span){
  const t=clamp(u),k=t*t*(3-2*t),side=i<2?-1:1
  const bow=sin(PI*t)**2
  const sweep=(i===0||i===3?1:.6)*span
  return [start[0]+(end[0]-start[0])*k+side*sweep*.077*sin(2*PI*t)*bow,
    start[1]+(end[1]-start[1])*k-sweep*.176*bow]
}
function star(ctx,x,y,r,alpha){
  ctx.globalAlpha=alpha
  const aura=ctx.createRadialGradient(x,y,0,x,y,r)
  aura.addColorStop(0,'#fffbe0')
  aura.addColorStop(.18,'#ffda5c')
  aura.addColorStop(.42,'#ff962667')
  aura.addColorStop(1,'#ff773000')
  ctx.fillStyle=aura
  ctx.fillRect(x-r,y-r,r*2,r*2)
  ctx.beginPath()
  for(let k=0;k<8;k++){
    const a=k*PI/4,l=r*(k%2?.09:.59)
    ctx.lineTo(x+l*sin(a),y+l*cos(a))
  }
  ctx.fillStyle='#fffce3';ctx.fill()
}
function comet(ctx,r,i,source,age){
  const u=1+(age-ignition[i])/flight
  if(u<0||u>1.32)return
  const [x,y]=flamePosition(i)
  const start=[source.left+source.width*.5,source.top+source.height*.5]
  const end=[r.left+x*r.width/100,r.top+y*r.height/100]
  const span=min(r.width,innerHeight*.5)
  const point=v=>sparkPath(start,end,i,v,span)
  const fade=clamp(1-(u-1)*3.1)
  for(let k=29;k>=0;k--){
    const t=u-k*.011
    if(t<0||t>1)continue
    const [cx,cy]=point(t)
    const a=(1-k/30)*fade
    ctx.globalAlpha=a*.9
    ctx.fillStyle=k%3?'#ffcf65':'#fffdeb'
    ctx.beginPath();ctx.arc(cx,cy,.32+2.55*a,0,PI*2);ctx.fill()
    const seed=47*k+14*i
    ctx.fillRect(cx+sin(seed)*k*.45,cy+cos(seed)*k*.66,1.6,1.6)
  }
  const [cx,cy]=point(u)
  star(ctx,cx,cy,span*(u<1?.06:.11),fade)
  if(u>=1){
    for(let j=0;j<10;j++){
      const a=2*PI*j/10+i,d=(1-fade)*span*(.053+.051*sin(j*8)**2)
      ctx.globalAlpha=fade;ctx.fillStyle='#ffe393'
      ctx.fillRect(cx+cos(a)*d,cy+sin(a)*d,1.75,1.75)
    }
  }
}
export function oven(cake,layers){
  const drawStills=stills(layers)
  const sources=Array.from(document.querySelectorAll('.fireflies i'))
  const canvas=document.createElement('canvas')
  canvas.className='candle-trails'
  canvas.setAttribute('aria-hidden','true')
  canvas.hidden=true
  document.body.append(canvas)
  let ctx,last,previousStep=-1
  return s=>{
    const {age,reduced,phase}=s
    const active=s.chapter==='cake'
    const baking=active&&phase==='assembling'
    const cheap=!cake.classList.contains('live')
    const {shade,warmth}=mood(s)
    const key=[shade.toFixed(3),warmth.toFixed(2),active].join('/')
    if(key!==last){
      last=key
      document.body.style.setProperty('--evening',shade.toFixed(3))
      document.body.style.setProperty('--candlelight',warmth.toFixed(2))
    }
    if(baking&&cheap)drawStills(age)
    const step=baking?ignition.reduce((n,t)=>n+Number(age>=t-flight),0):0
    if(previousStep!==step){
      sources.forEach((source,i)=>source.classList.toggle('flying',i<step))
      previousStep=step
    }
    const inFlight=age>=ignition[0]-flight
    if(!baking||reduced||!(inFlight||cheap&&age>.9)){
      canvas.hidden=true
      return
    }
    ctx??=canvas.getContext('2d')
    if(!ctx)return
    const r=cake.getBoundingClientRect()
    const scale=min(devicePixelRatio||1,s.limited?1:1.75,Math.sqrt(2500000/(innerWidth*innerHeight)))
    const w=Math.round(innerWidth*scale),h=Math.round(innerHeight*scale)
    if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h}
    canvas.hidden=false
    ctx.setTransform(scale,0,0,scale,0,0)
    ctx.clearRect(0,0,innerWidth,innerHeight)
    ctx.globalAlpha=1
    if(cheap)crumbs(age,s.limited,(x,y,z,radius,n,t)=>{
      const [u,v]=project(x,y,z),size=radius*r.width/4.1
      ctx.fillStyle=['#f1ac59','#ffce79','#ffdfaf'][n%3]
      ctx.beginPath()
      ctx.ellipse(r.left+u*r.width/100,r.top+v*r.height/100,size*1.3,size,n+17*t,0,PI*2)
      ctx.fill()
    })
    if(inFlight)sources.forEach((src,i)=>comet(ctx,r,i,src.getBoundingClientRect(),age))
  }
}
