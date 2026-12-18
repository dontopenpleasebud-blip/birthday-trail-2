import {ease} from './poses.js'
const {sin,cos,PI,min,max}=Math
const tau=2*PI
const blend=(a,b,t)=>a+(b-a)*t
function colors(g,stops){
  for(const [p,c] of stops)g.addColorStop(p,c)
  return g
}
// The viewing angle changes as the flower turns to face its visitor.
// Each petal curls about its base. Its far rim drops last.
export function blossom(ctx,open,time=0,peach=false,stage=null){
  const w=ctx.canvas.width
  if(!stage){
    ctx.setTransform(w/400,0,0,w/400,0,0)
    ctx.clearRect(0,0,400,400)
    ctx.translate(200,213-16*open)
  }
  ctx.rotate((peach?-.23:.13)+.06*sin(time*1.08))
  const pitch=.93-.62*open+.042*cos(time*.93)
  const proj=(x,y,z)=>[x,cos(pitch)*y-sin(pitch)*z]
  const bud=.65+.35*open
  ctx.scale(bud,bud)
  ctx.save()
  const scatter=stage?.scatter||0
  ctx.globalAlpha*=1-ease(scatter*1.8)
  for(const a of [-.18,1,2.17,2.82,4.36,5.45]){
    ctx.save()
    ctx.rotate(a)
    const r=(166+19*sin(13*a))*(.61+.39*ease(open*1.65))
    const g=colors(ctx.createLinearGradient(0,-20,0,25),[[0,'#7db27c'],[.49,'#6a9c74'],[.51,'#4c7964'],[1,'#9eb674']])
    ctx.beginPath()
    ctx.moveTo(0,0);ctx.bezierCurveTo(58,-37,r-15,-28,r,-6)
    ctx.bezierCurveTo(r-40,12,r-54,53,0,0)
    ctx.fillStyle=g;ctx.fill()
    ctx.beginPath();ctx.moveTo(24,0);ctx.quadraticCurveTo(r*.75,6,r-3,-6)
    ctx.strokeStyle='#e6f3b095';ctx.lineWidth=2;ctx.stroke()
    ctx.restore()
  }
  ctx.restore()
  function heart(){
    const t=(.01+ease((open-.46)/.42))*(1-.995*ease(scatter*1.95))
    const [x,y]=proj(0,0,29)
    ctx.save();ctx.translate(x,y);ctx.scale(t,t*cos(pitch))
    const g=colors(ctx.createRadialGradient(-4,-3,2,0,0,36),[[0,'#ffdb6e'],[.56,'#ffad38'],[1,'#b64123']])
    ctx.fillStyle=g;ctx.beginPath();ctx.arc(0,0,35,0,tau);ctx.fill()
    for(let i=0;i<59;i++){
      const a=i*2.39996,r=Math.sqrt(i)*4.9
      ctx.beginPath();ctx.arc(cos(a)*r,sin(a)*r+3,3.6,0,tau)
      ctx.fillStyle='#b442169c';ctx.fill()
      ctx.beginPath();ctx.arc(cos(a)*r,sin(a)*r,3.6,0,tau)
      ctx.fillStyle=i%3?'#fff5a6':'#ffdf4f';ctx.fill()
    }
    ctx.restore()
  }
  const petals=[]
  for(let row=0;row<4;row++){
    const count=[10,9,8,7][row]
    for(let i=0;i<count;i++){
      const a=tau*i/count+.775*row+.035*sin(i*27)+.08*open
      const phase=ease((open-row*.132-.064*(.5+.5*sin(i*7+row)))/.536)
      const angle=blend(.12+row*.043,1.84-row*.232,phase)+.038*sin(i+time*1.5)
      const radius=(145-row*22)*(1+.074*sin(i*8+row))
      const length=radius*sin(angle)+8
      const rise=(radius*.75)*cos(angle)+16+row*5
      const width=(.45+.037*row)*radius*(.75+.25*phase)
      const depth=row*12+5*sin(a-.08*open)
      petals.push({a,phase,radius,length,rise,width,row,depth})
    }
  }
  petals.push({depth:42,center:true})
  petals.sort((a,b)=>a.depth-b.depth)
  for(const p of petals){
    if(p.center){heart();continue}
    const {a,phase,radius,length,rise,width,row}=p
    ctx.save()
    if(scatter){
      const f=ease((scatter-.069*row-.07*(1+sin(5*a)))/.645)
      const theta=a+1.09*f
      ctx.translate(f*(480+250*cos(a*3))*cos(theta),f*186*sin(theta)-f*f*96)
      ctx.rotate(f*(1.6+sin(3*a+time)))
      ctx.scale(1-.62*f,1-.48*f)
      ctx.globalAlpha*=1-ease((f-.42)/.57)
    }
    // Polar coordinates along a curved petal midrib, across the cup,
    // and away from its surface, projected into the camera plane.
    function pos(f,q,h=0){
      const r=length*f+radius*.135*sin(PI*f)
      const z=rise*f+radius*(.23*sin(PI*f)+q*q*.19+h)
      const d=width*(q+.09*f*f)
      return proj(cos(a)*r-sin(a)*d,sin(a)*r+cos(a)*d,z)
    }
    const base=pos(.02,0),tip=pos(1,0)
    const hue=(stage?.hue??(peach?8:333))+14*phase+3*sin(a)+2*row
    const lit=6*cos(a+1.1)-1.85*row
    const tint=(l)=>'hsl('+hue+',88%,'+min(98,l+lit)+'%)'
    const g=colors(ctx.createLinearGradient(...base,...tip),[
      [0,tint(32)],[.34,tint(46)],[.66,tint(66)],[.91,tint(83)],[1,tint(94)]
    ])
    ctx.beginPath();ctx.moveTo(...base)
    ctx.bezierCurveTo(...pos(.30,-.39),...pos(.48,-1.17),...pos(.80,-.91))
    ctx.bezierCurveTo(...pos(.97,-.79,.04),...pos(1.09,-.34,.02),...pos(.986,0,-.005))
    ctx.bezierCurveTo(...pos(1.12,.29),...pos(.95,.91,.035),...pos(.76,.96))
    ctx.bezierCurveTo(...pos(.44,1),...pos(.26,.29),...base)
    ctx.fillStyle=g;ctx.fill()
    const rim=colors(ctx.createLinearGradient(...pos(.7,-.84),...pos(.7,.92)),
      [[0,'#fff9df9e'],[.28,'#fecbad20'],[.56,'#bb003924'],[.89,'#fff5db4d'],[1,'#fff8ddaf']])
    ctx.fillStyle=rim;ctx.fill()
    ctx.strokeStyle='#fffbdb92';ctx.lineWidth=1.2;ctx.stroke()
    for(let j=-2;j<=2;j++){
      ctx.beginPath();ctx.moveTo(...pos(.31,j*.089))
      ctx.quadraticCurveTo(...pos(.53,j*.143),...pos(.86,j*.222))
      ctx.strokeStyle='#fff5db2b';ctx.lineWidth=1;ctx.stroke()
    }
    ctx.restore()
  }
}
export function garden(s,scene,buttons){
  let time=-10,active=false,last=-1
  const flowers=buttons.map(button=>button.querySelector('canvas').getContext('2d'))
  const open=()=>{time=s.elapsed;last=-1}
  const frame=()=>{
    if(s.chapter!=='portrait'){active=false;return}
    if(!active){active=true;open()}
    if(last>=0&&(s.reduced||s.elapsed-last<(s.elapsed-time>3?.10:.036)))return
    last=s.elapsed
    const leaving=ease((-scene.getBoundingClientRect().top/innerHeight-.07)/.52)
    flowers.forEach((ctx,i)=>{
      if(!ctx)return
      const amount=s.reduced?1:ease((s.elapsed-time-i*.33)/2.56)*(1-.89*leaving)
      blossom(ctx,amount,s.reduced?0:s.elapsed+i*3,!!i)
    })
  }
  return {frame,open}
}
