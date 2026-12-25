import {fireShape} from './breath.js'
// Model units, seconds, and the same paused clock for WebGL and the cutouts.
const {sin,cos,PI,max,min,exp}=Math
const clamp=x=>min(1,max(0,x))
function ease(x){x=clamp(x);return x*x*(3-2*x)}
const release=x=>1-(1-clamp(x))**3
export const impacts=[.91,1.895,2.88]
export const ignition=[4.64,4.94,5.24,5.54],flight=.87,readyAt=5.84
export const pitch=.345
export const wicks=[[-.51,-.01],[-.17,-.11],[.17,-.11],[.51,-.01]]
export function project(x,y,z){
  return [50+x*100/4.1,50-((y-1.19)*cos(pitch)-z*sin(pitch))*100/4.1]
}
export function flamePosition(i){
  return project(wicks[i][0],2.47,wicks[i][1])
}
export function candlelight(s,i){
  const strike=release((s.age-ignition[i])/.135)
  const {strength}=fireShape(s,i)
  if(!['assembling','lit','blowing'].includes(s.phase))return 0
  if(s.reduced)return strength
  const t=s.age
  return strike*strength*(1+.055*sin(16*t+i*3.25)+.041*cos(23*t-i)+.45*exp(-max(0,t-ignition[i])*9))
}
export function mood(s){
  if(s.chapter!=='cake'||!['assembling','lit','blowing'].includes(s.phase))return {shade:0,warmth:0}
  const shade=ease((s.age-3.18)/1.35)*(s.phase==='blowing'?1-ease((s.blowTime-.16)/1.22):1)
  let warmth=0
  for(let i=0;i<4;i++)warmth+=candlelight(s,i)*.25
  return {shade,warmth}
}
function recoil(dt,rate,decay){
  return dt<=0||dt>.8?0:sin(dt*rate)*exp(-dt*decay)
}
export function pastry(age){
  // Each part sits on the actual deformed surface of the one below.
  const tilt=-.41*(1-ease(age/4.36))
  const plate=-.88*(1-release(age/.51))-impacts.reduce((d,t)=>d+.034*recoil(age-t,26,13),0)
  let base=.16+plate
  const layers=impacts.map((time,j)=>{
    const dt=age-time,u=clamp(1+dt/.58)
    const height=(2.06-.19*j)*(1-u*u)
    const squash=recoil(dt,24,11)+.25*recoil(dt-.985,23,13)
    const sy=1-.158*squash
    const spread=release((dt-.055)/.395)
    const press=dt-.985
    const squeeze=release(press/.174)
    const wave=recoil(press,22,12)
    const y=base+height
    const fillingY=y+.36*sy
    base=fillingY+.16*(1.4-.4*squeeze)*(1-wave*.085)
    return {u,height,y,sy,sx:1/Math.sqrt(sy),lean:(j===1?-.068:.046)*(1-u),
      fillingY,spread,squeeze,bulge:1+wave*.043,compression:1-wave*.085}
  })
  // Surface tension carries the syrup out to the rim before it hangs down.
  const coat=ease((age-2.94)/.72)
  const pour=1-(1-ease((age-3.66)/1.95))**1.45
  return {plate,layers,tilt,coat,pour}
}
export function berryPose(age,i){
  // Stagger from the back of the cake towards the viewer. The second
  // bounce loses both height and duration (free fall time scales as sqrt(h)).
  const t=age-3.39-[.47,.31,.14,0,.052,.203,.377,.533][i]
  const drop=clamp(1+t/.39)
  const arc=u=>u<0||u>1?0:4*u*(1-u)
  const lift=1.36*(1-drop*drop)+.118*arc(t/.22)+.022*arc((t-.22)/.096)
  const squash=.245*recoil(t,43,21)+.09*recoil(t-.22,49,27)
  const wobble=(i%2?1:-1)*(.34*(1-drop)+.26*recoil(t,23,8))
  return {lift,wobble,squash,drop}
}
export function waxPose(age,i){
  const dt=age-4.07-i*.092
  const u=clamp(1+dt/.46)
  return {u,lift:.96*(1-u*u)-.047*recoil(dt,33,15)}
}
// A ballistic spray with one low bounce on the porcelain. Sample by time
// instead of emitting per frame so 30 Hz, 60 Hz and replay all agree.
const random=n=>{const q=sin(n*19.34+1)*19864.7;return q-Math.floor(q)}
export function crumbs(age,small,draw){
  impacts.forEach((time,j)=>{
    const t=age-time
    if(t<0||t>.93)return
    for(let k=0;k<(small?16:30);k++){
      const n=181*j+k,a=(random(n)-.5)*3.93
      const speed=.36+random(n+33)*1.37,vy=.65+random(n+72)*1.94
      const height=.058+j*.52,hit=(vy+Math.sqrt(vy*vy+30*height))/15
      const radius=1.259+speed*min(t,hit)+speed*.21*max(0,t-hit)
      const h=t<=hit?height+vy*t-7.5*t*t:radius<1.58?max(0,(t-hit)*(.96-7.5*(t-hit))):-(t-hit)*3
      const r=(.008+.018*random(n+105))*(1-ease((t-hit-.042)/.205))
      if(r>.0005)draw(sin(a)*radius,.18+h,cos(a)*radius,r,n,t)
    }
  })
}
