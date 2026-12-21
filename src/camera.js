import {ease} from './poses.js'

// The booth only ever reads the birthday album. Its clock is the story clock,
// so switching tabs won't make the print jump to the end.
export function installCamera(s,birthday,photo,openPhoto,sound){
  const scene=document.querySelector('#snapshot')
  const shutter=scene.querySelector('#shutter'),print=scene.querySelector('#keepsake')
  const again=scene.querySelector('#another'),hint=scene.querySelector('#photoHint')
  const camera=s.camera={step:'idle',t:0,press:0,rest:1,shot:0}
  const count=birthday.photos.length
  const first=Math.max(0,Math.min(count-1,Math.floor(Number(birthday.printPhoto)||2)-1))
  let index=first
  const set=(key,n)=>scene.style.setProperty('--'+key,n.toFixed(4))
  const step=name=>scene.dataset.step=camera.step=name
  again.textContent='Print again'
  function snap(){
    if(!['idle','ready'].includes(camera.step))return
    // The camera reveals the selected keepsake. The album is a finale reward.
    index=s.albumUnlocked?(first+camera.shot)%count:first
    camera.shot++
    s.pulse?.(9)
    camera.t=0
    camera.initial=camera.rest
    step('focus')
    again.hidden=true
    print.hidden=print.disabled=true
    shutter.setAttribute('aria-disabled','true')
    hint.textContent='Hold that pose, Mochi…'
    const image=photo(index)
    camera.failed=false
    image.onerror=()=>{
      if(image!==print.querySelector('img'))return
      camera.failed=true
      hint.textContent='That picture couldn’t load. Try another print.'
      print.hidden=true
    }
    print.querySelector('.exposure').replaceChildren(image)
    frame(s.reduced?3:0)
  }
  shutter.onclick=again.onclick=snap
  print.onclick=()=>{if(camera.step==='ready')openPhoto(index)}
  function frame(dt){
    if(camera.step==='idle'||camera.step==='ready')return
    if(s.chapter!=='snapshot'||s.crossing?.weight>.23){
      if(camera.flash){camera.flash=0;set('flash',0)}
      return
    }
    const t=camera.t+=dt
    camera.rest=camera.initial*(1-ease(t/.45))
    camera.press=ease((t-.19)/.2)*(1-ease((t-.44)/.17))
    set('rest',camera.rest)
    if(t>=.42&&camera.step==='focus'){
      step('printing')
      sound.fx('shutter')
      print.hidden=camera.failed
      hint.textContent='Your photo is developing…'
    }
    const light=s.reduced?0:ease((t-.42)/.055)*(1-ease((t-.475)/.31))
    set('flash',light)
    camera.flash=light
    const feed=Math.max(0,Math.min(1,(t-.66)/1.42))
    // Mostly steady motor speed with a soft start and stop.
    set('feed',feed*.64+ease(feed)*.36)
    set('develop',ease((t-1.29)/1.47))
    if(t>=2.82){
      step('ready')
      print.disabled=again.hidden=false
      shutter.removeAttribute('aria-disabled')
      if(document.activeElement===shutter&&!print.hidden)print.focus({preventScroll:true})
      hint.textContent=print.hidden?'Try another photo.':'Tap the print for a closer look.'
    }
  }
  return frame
}

export function zoomGallery(gallery,advance){
  const view=gallery.querySelector('.viewfinder')
  const plus=gallery.querySelector('#larger'),minus=gallery.querySelector('#smaller')
  const fit=gallery.querySelector('#fit')
  const fingers=new Map()
  let scale=1,x=0,y=0,start=null
  function paint(){
    const bound=(a,n)=>Math.max(-n,Math.min(n,a))
    x=bound(x,(scale-1)*view.clientWidth/2)
    y=bound(y,(scale-1)*view.clientHeight/2)
    view.querySelector('img').style.transform='translate('+x+'px,'+y+'px) scale('+scale+')'
    fit.textContent=Math.round(scale*100)+'%'
    minus.disabled=scale<=1
    plus.disabled=scale>=4
    view.classList.toggle('enlarged',scale>1)
  }
  function zoom(to){
    const old=scale
    scale=Math.min(4,Math.max(1,to))
    x*=scale/old;y*=scale/old
    paint()
  }
  function reset(){
    fingers.clear();start=null
    x=y=0;zoom(1)
  }
  fit.onclick=reset
  minus.onclick=()=>zoom(scale-.5)
  plus.onclick=()=>zoom(scale+.5)
  view.ondblclick=()=>zoom(scale>1?1:2)
  gallery.addEventListener('keydown',e=>{
    if(e.key==='+'||e.key==='=')plus.click()
    if(e.key==='-')minus.click()
    if(e.key==='0')reset()
  })
  const center=()=>{
    const [a,b=a]=fingers.values(),r=view.getBoundingClientRect()
    return {cx:(a.clientX+b.clientX-r.width)/2-r.left,cy:(a.clientY+b.clientY-r.height)/2-r.top,
      distance:Math.max(1,Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY))}
  }
  view.onpointerdown=e=>{
    if(e.button!==0||fingers.size===2)return
    view.setPointerCapture(e.pointerId)
    fingers.set(e.pointerId,e)
    start={...center(),scale,x,y,swipe:scale===1&&fingers.size===1}
  }
  view.onpointermove=e=>{
    if(!fingers.has(e.pointerId))return
    fingers.set(e.pointerId,e)
    const {cx,cy,distance}=center()
    const ratio=distance/start.distance
    scale=Math.min(4,Math.max(1,start.scale*ratio))
    x=cx+(start.x-start.cx)*scale/start.scale
    y=cy+(start.y-start.cy)*scale/start.scale
    paint()
  }
  view.onpointerup=view.onpointercancel=view.onlostpointercapture=e=>{
    if(!fingers.has(e.pointerId))return
    fingers.set(e.pointerId,e)
    const {cx,cy}=center()
    fingers.delete(e.pointerId)
    if(fingers.size)start={...center(),scale,x,y,swipe:false}
    else if(start.swipe&&e.type==='pointerup'&&Math.abs(start.cx-cx)>Math.max(47,Math.abs(start.cy-cy)*1.4))advance(Math.sign(start.cx-cx))
  }
  return reset
}
