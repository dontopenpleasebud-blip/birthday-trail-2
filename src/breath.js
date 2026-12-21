import {ease} from './poses.js'
const {abs,min,max,sin,exp}=Math
const clamp=x=>min(1,max(0,x))
export function freshAir(){
  return {level:0,mic:0,swipe:0,dir:1,x:.5}
}
// A swipe can begin beside the wicks. Only horizontal travel actually
// crossing the flame band counts, so scrolling and corner taps are safe.
export function sweep(from,to,size){
  const dx=to.x-from.x,dy=to.y-from.y
  const pass=abs(dx)/size
  const v=from.v+dy/size,u=from.u+dx/size
  if(v<.044||v>.27||abs(dy)>max(17,abs(dx)*.64))return {cancel:true}
  const travel=max(0,min(.672,max(from.u,u))-max(.328,min(from.u,u)))
  return {dir:dx<0?-1:1,x:u,level:clamp(travel/.16),done:travel>=.102&&pass>=.153&&abs(dx)>abs(dy)*1.5}
}
export function updateWind(s,dt){
  const a=s.air
  const target=max(a.mic,a.swipe)
  a.level+=(target-a.level)*(1-exp(-dt*(target>a.level?21:8)))
  a.swipe*=exp(-dt*3.7)
}
export function fireShape(s,i){
  const t=s.age,wind=s.air||{},dir=wind.dir||1
  const out=s.phase==='blowing'
  const offset=out?s.blowTime-(dir===1?i:3-i)*.067:-1
  const fade=out?ease((offset-.038)/.254):0
  const gust=(wind.level||0)*(1-.37*min(1,abs(.375+i*.083-(wind.x??.5))*4))
  const push=s.reduced?0:max(gust,out?ease((offset+.073)/.182):0)
  const pulse=sin(t*19+i*1.4)*.059+sin(t*31-i*1.27)*.031
  const lean=dir*(51+10*fade)*push+push*sin(t*34+i)*5
  return {offset,fade,push,lean,scaleX:(1-.43*fade)*(1-.18*push),
    scaleY:(1-.98*fade)*(1-push*(.32-pulse)),strength:(1-fade)*(1-.36*push)}
}
const ns='http://www.w3.org/2000/svg'
export function candleEffects(container,flames,wicks){
  const svg=document.createElementNS(ns,'svg')
  svg.setAttribute('viewBox','0 0 100 100')
  svg.setAttribute('class','wisps')
  svg.setAttribute('aria-hidden','true')
  const paths=flames.map(()=>[0,1].map(k=>{
    const path=document.createElementNS(ns,'path')
    path.setAttribute('stroke-width',k?'.29':'.57')
    svg.append(path)
    return path
  }))
  container.append(svg)
  return s=>{
    for(const [i,f] of flames.entries()){
      const a=fireShape(s,i),v=a.offset
      if(a.fade===1)f.classList.remove('ignited')
      if(!s.reduced&&a.offset<.34&&(s.phase==='blowing'||s.phase==='lit')){
        f.style.setProperty('--lean',a.lean.toFixed(2)+'deg')
        f.style.setProperty('--bend',a.scaleY.toFixed(3))
        f.style.setProperty('--thin',a.scaleX.toFixed(3))
        f.style.setProperty('--heat',(1-a.fade).toFixed(3))
      }
      if(s.phase==='assembling'||s.phase==='ready'){
        for(const prop of ['--lean','--bend','--thin','--heat'])f.style.removeProperty(prop)
      }
      for(const [k,path] of paths[i].entries()){
        const u=(v-.206-k*.071)/1.02
        if(s.reduced||u<0||u>1){path.style.opacity=0;continue}
        const [x,y]=wicks[i],dir=s.air.dir
        const rise=4.5*u+u*u*4,drift=dir*(1.9*u+.26*k),p=u*5.1+i*1.31+k
        const base=x+drift,top=y-rise,l=2+11*ease(u)
        // An S-shaped wisp uncoils, drifts up and thins behind each flame.
        path.setAttribute('d',`M${base} ${top} c${dir*2.4+sin(p)} ${-l*.39} ${-dir*2.3+sin(p)*1.4} ${-l*.48} ${sin(p)*1.86} ${-l*.68} s${dir*3.1+sin(p*1.61)} ${-l*.24} ${sin(p+1)*1.5} ${-l*.36}`)
        path.style.opacity=(k?.33:.58)*ease(u/.15)*(1-ease((u-.16)/.84))
      }
    }
  }
}
