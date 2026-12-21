import * as T from 'three'
import {ease} from './poses.js'
import {project} from './patisserie.js'
const {PI,sin,cos,min,max,abs}=Math
const clamp=x=>max(0,min(1,x))
export const firstCut=.54
export const handoff=2.23
export function pressure(p){
  p=clamp(p)
  // Shallow pauses for the three sponges, faster travel through the fillings.
  return p-.029*sin(6*PI*p)-.021*sin(PI*p)
}
export function dragStroke(press,x,y){
  const dx=x-press.x,dy=y-press.y
  const p=clamp(dy/press.length),depth=pressure(p)
  const across=abs(dx)>max(18,dy*1.22)
  const grip=max(-1,min(1,(press.u-.5)*2.7+dx/press.size*4.6))
  return {depth,across,grip,done:p>=1&&!across,
    x:clamp(press.u+dx/press.size),y:clamp(press.v+dy/press.size)}
}
export function stroke(t,s){
  const turn=ease((t-.717)/.204)
  const down=t<firstCut?t/firstCut:1
  const second=pressure((t-.897)/.404)
  const travel=down-ease((t-firstCut)/.275)+second-ease((t-1.301)/.314)
  const grip=(s.tool?.grip||0)*(1-ease((t-.525)/.22))
  const angle=PI/4*turn+grip*.348
  const dip=sin(PI*clamp(travel))
  const lift=1.778-1.592*travel+.194*sin(PI*turn)+.295*ease((t-1.54)/.148)
  return {angle,lift,travel,down,second,turn,
    x:.23*grip,z:.033*dip,rock:.086+.047*dip+.047*(1-travel),
    cream:ease((t-.12)/.23),size:ease(t/.082)*(1-ease((t-1.526)/.164))}
}
export function separation(t){
  const u=ease((t-1.545)/(handoff-1.545))
  // Release from the jam first, then glide out along the slice bisector.
  return {slide:u,lift:.085*u+.14*sin(PI*u),gap:.036*ease((t-.91)/.414)*(1-u)}
}
export function presentation(s){
  const t=s.shareTime??0
  const tuck=ease((t-1.89)/1.47)
  return {tuck,float:s.reduced?0:sin(t*2.53)*.029*ease(t/.7)}
}
export function equip(node,model){
  const butter=new T.MeshStandardMaterial({color:0xfff6db,roughness:.46})
  const dab=new T.Group(),bead=new T.SphereGeometry(1,11,7)
  for(const [x,y,z,w,h] of [[1.24,.072,.019,.126,.034],[1.32,.047,.025,.061,.045],[1.423,.028,.015,.048,.083],[.98,.046,.022,.087,.02],[1.19,.07,-.024,.108,.041],[1.375,.063,-.022,.079,.05]]){
    const bit=new T.Mesh(bead,butter)
    bit.position.set(x,y,z)
    bit.scale.set(w,h,.03)
    dab.add(bit)
  }
  node.Knife.add(dab)
  const trench=new T.MeshBasicMaterial({color:0x6c301e})
  const box=new T.BoxGeometry(1,1,1)
  const seams=[0,PI/4].map(yaw=>{
    const group=new T.Group()
    group.rotation.y=yaw
    const line=()=>{const m=new T.Mesh(box,trench);group.add(m);return m}
    model.add(group)
    return {group,top:line(),face:line(),lip:line()}
  })
  return {dab,seams}
}
export function carve(o,s,t){
  const {dab,seams}=o.bakery.tools,blade=o.node.Knife
  if(t<=0||t>=handoff){
    blade.visible=false
    for(const {group} of seams)group.visible=false
    return
  }
  const c=stroke(t,s)
  blade.visible=c.size>.001
  blade.position.set(c.x,c.lift,c.z)
  blade.rotation.set(0,c.angle-PI/2,c.rock,'YXZ')
  blade.scale.setScalar(max(.001,c.size))
  dab.visible=c.cream>0
  dab.scale.set(1,max(.001,c.cream),max(.001,c.cream))
  for(const [i,seam] of seams.entries()){
    const depth=i?c.second:c.down
    const cap=ease(depth/.23)
    const h=max(.001,(depth-.078)*1.54)
    const {group,top,face,lip}=seam
    group.visible=depth>.026
    top.scale.set(.025,.016,1.26*cap)
    top.position.set(0,1.697,.63*cap)
    lip.scale.set(.024,.08*cap,.117)
    lip.position.set(0,1.65,1.267)
    lip.visible=depth>.21
    face.visible=depth>.09
    face.scale.set(.027,h,.046)
    face.position.set(0,1.625-.5*h,1.318)
  }
}

// A drawn projection for phones without WebGL. The blade, seams and icing
// follow the same depth and grip used by the GLB.
export function drawing(cake){
  const wrap=document.createElement('div')
  wrap.className='cut-art'
  wrap.setAttribute('aria-hidden','true')
  wrap.innerHTML=`<svg viewBox="0 0 100 100">
   <defs>
    <linearGradient id="goldEdge" x2="0" y2="1">
      <stop stop-color="#97512a"/><stop offset=".35" stop-color="#ffeb94"/>
      <stop offset=".75" stop-color="#c5782b"/><stop offset="1" stop-color="#fff4c7"/>
    </linearGradient>
    <linearGradient id="enamel" x2="0" y2="1">
      <stop stop-color="#ad284d"/><stop offset=".25" stop-color="#ffafbb"/>
      <stop offset=".6" stop-color="#ed4a70"/><stop offset="1" stop-color="#972643"/>
    </linearGradient>
   </defs>
   <g fill="none" stroke="#74321c" stroke-linecap="round" stroke-width=".69">
    <path pathLength="1" d="M50 38.5 L50 84"/>
    <path pathLength="1" d="M50 38.5 L72.6 46.2 L72.6 80"/>
   </g>
   <g class="steel" fill="url(#goldEdge)">
    <path d="M0 0Q2 -4 9 -4.4H35V0Z"/><rect x="34" y="-5" width="3" height="5.8" rx="1"/>
    <rect x="36" y="-4.7" width="17" height="5" rx="2.2" fill="url(#enamel)"/>
    <rect x="52" y="-4.8" width="3" height="5.4" rx="1.5"/>
    <path class="clotted" d="M23 -.8Q26 -2 29 -.7Q31 -2 33 0Q32 2 31 1Q28 0 23 .3Z" fill="#fff7da"/>
   </g>
  </svg>`
  cake.append(wrap)
  const knife=wrap.querySelector('.steel'),cream=wrap.querySelector('.clotted')
  const cuts=wrap.querySelectorAll('path[pathLength],path[pathlength]')
  return s=>{
    const t=s.cutTime
    const c=stroke(t,s)
    const {slide,lift}=separation(t)
    const {float,tuck}=presentation(s)
    const reveal=ease((t-handoff)/.69)
    const st=cake.style
    st.setProperty('--rise',(-tuck*16-float*23)+'%')
    st.setProperty('--gift-size',String(1-tuck*.24))
    st.setProperty('--slice-x',(9+slide*11)+'%')
    st.setProperty('--slice-y',(6+slide*7-lift*22)+'%')
    st.setProperty('--retire',String(reveal))
    cake.classList.toggle('open-slice',t>=1.55)
    wrap.hidden=t<=0||t>handoff
    if(wrap.hidden)return
    const [x,y]=project(c.x,c.lift,c.z)
    const dx=54*sin(c.angle),dy=18*cos(c.angle)-22*c.rock
    knife.setAttribute('transform',`translate(${x} ${y}) rotate(${Math.atan2(dy,dx)*180/PI}) scale(${Math.hypot(dx,dy)/55} 1)`)
    knife.style.opacity=c.size
    cream.style.opacity=c.cream
    cuts.forEach((path,i)=>path.style.strokeDasharray=(i?c.second:c.down)+' 1')
  }
}
