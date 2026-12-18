// A quick way to review the rendered poses without replaying the full story.
import {poses,ease} from './poses.js'
const canvas=document.querySelector('#actors'),ctx=canvas.getContext('2d')
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
const actions={walk:'Walk',sad:'Pout',jump:'Jump',clap:'Clap',shoot:'Photo shoot',ears:'Balloon pop',carry:'Share cake',whisper:'Whisper',hug:'Hug'}
let current='whisper',start=0,onScreen=false,request,last=-1,ready=false
const buttons=[],offset={}
let cursor=0
for(const [name,count] of Object.entries(poses)){offset[name]=cursor;cursor+=count}
const images=['mochi-poses','cocoa-poses','cake-bite'].map(name=>{
  const img=new Image()
  img.src='stills/'+name+'.webp'
  return img
})
function paint(now){
  if(!ready||!onScreen)return
  if(!reduced)request=requestAnimationFrame(paint)
  if(last>=0&&now-last<45)return
  last=now
  ctx.clearRect(0,0,860,404)
  const t=reduced?1:(now-start)*.001
  let u=t%1,gap=.41,y=37,x=430
  if(current==='hug'||current==='sad'){
    u=ease(t/.96)
    if(current==='hug')gap=.209+.256*(1-u)
  }else if(current==='walk'){u=(t*1.21)%1;gap=.56-.13*Math.sin(t*2.2)}
  else if(current==='jump'){u=Math.min(1,t%1.65);y-=36*Math.sin(Math.PI*u)}
  else if(current==='whisper'){gap=.268}
  else if(current==='clap')u=(t*1.96)%1
  if(reduced&&current!=='hug'&&current!=='sad')u=.5
  for(const i of [1,0]){
    let action=current,phase=u
    if(current==='shoot'){
      gap=.54
      if(i)phase=.5-.5*Math.cos(t*Math.PI/1.2)
      else action=['cheeks','star','shy','kiss'][Math.floor(t/2.4)%4]
    }else if(current==='ears'){
      const pop=t%2.38-.46-i*.05
      phase=ease(pop/.145)*(1-ease((pop-.59)/.46))
    }
    const idx=offset[action]+Math.round(phase*(poses[action]-1))
    const dir=i?1:-1,cx=x+dir*350*gap
    ctx.drawImage(images[i],idx%8*188,Math.floor(idx/8)*188,188,188,cx-175,y,350,350)
    if(current==='carry'){
      const saucer=cx-dir*24
      ctx.fillStyle='#d89b61';ctx.beginPath();ctx.ellipse(saucer,y+232,72,15,0,0,2*Math.PI);ctx.fill()
      ctx.fillStyle='#fffcf1';ctx.beginPath();ctx.ellipse(saucer,y+228,72,14,0,0,2*Math.PI);ctx.fill()
      ctx.drawImage(images[2],saucer-65,y+122,130,130)
    }
  }
  if(current==='whisper'||current==='hug'&&u>.74){
    ctx.fillStyle='#ee4d7f';ctx.font='40px Georgia';ctx.textAlign='center'
    ctx.fillText('♥',430,51+Math.sin(t*3)*7)
  }
}
function play(){
  cancelAnimationFrame(request)
  last=-1;start=performance.now()
  buttons.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.pose===current)))
  canvas.setAttribute('aria-label','Mochi and Cocoa · '+actions[current])
  paint(start)
}
for(const [action,label] of Object.entries(actions)){
  const b=document.createElement('button')
  b.textContent=label;b.dataset.pose=action
  b.onclick=()=>{current=action;play()}
  document.querySelector('#poses').append(b)
  buttons.push(b)
}
new IntersectionObserver(([entry])=>{onScreen=entry.isIntersecting;play()}).observe(canvas)
Promise.all(images.map(i=>i.decode())).then(()=>{ready=true;play()})
