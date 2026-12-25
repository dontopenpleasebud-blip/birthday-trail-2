import {ease} from './poses.js'
import {filmWriter} from './film.js'
import {prepare,expose,developed,curtain,optics} from './photography.js'

// The whole booth runs on story time, including the countdown and celebration.
export function installCamera(s,birthday,photo,openPhoto,sound){
  const scene=document.querySelector('#snapshot')
  const shutter=scene.querySelector('#shutter'),print=scene.querySelector('#keepsake')
  const again=scene.querySelector('#another'),hint=scene.querySelector('#photoHint')
  const paint=filmWriter(print.querySelector('canvas'))
  const camera=s.camera={step:'idle',prep:0,t:0,press:0,rest:1,shot:0,pose:'cheeks'}
  const count=birthday.photos.length
  const first=Math.max(0,Math.min(count-1,Math.floor(Number(birthday.printPhoto)||2)-1))
  const poses=['star','kiss','shy','cheeks']
  let bag=[],index=first,image,caption,date,dirty=false
  const set=(key,n)=>scene.style.setProperty('--'+key,n.toFixed(4))
  const step=name=>scene.dataset.step=camera.step=name
  again.textContent='Print again'
  // Store a reference only after development and a successful display.
  // A half-ejected print stays private if she scrolls past the camera.
  function remember(){
    if(!camera.failed&&image?.complete&&image.naturalWidth)camera.developedImage=image
  }
  function draw(){
    if(!image||camera.failed)return
    const ready=paint(image,caption,date,camera)
    print.classList.toggle('curved',ready)
    dirty=!ready&&!image.naturalWidth
  }
  function snap(){
    if(!['idle','ready'].includes(camera.step))return
    if(camera.step==='ready'){
      camera.prep=.5
      if(document.activeElement===again)shutter.focus({preventScroll:true})
    }
    if(!bag.length)bag=poses.filter(p=>p!==camera.pose)
    camera.pose=bag.splice(Math.floor(Math.random()*bag.length),1)[0]
    // Only the chosen keepsake is available before the finale.
    index=s.albumUnlocked?(first+camera.shot)%count:first
    camera.shot++
    camera.t=0
    camera.feed=0
    camera.initial=camera.rest
    camera.flash=0
    step('focus')
    again.hidden=true
    print.hidden=print.disabled=true
    shutter.setAttribute('aria-disabled','true')
    hint.textContent='Hold that pose, Mochi…'
    const next=image=photo(index,false)
    const row=birthday.photos[index]
    caption=row[3]||birthday.printCaption||birthday.name+' ♡'
    date=row[2]||(birthday.printDate??'')
    print.querySelector('.ink').textContent=caption
    print.querySelector('.when').textContent=date
    print.setAttribute('aria-label','Enlarge your print. '+[caption,date].filter(Boolean).join(', '))
    camera.failed=false
    next.onerror=()=>{
      if(next!==image)return
      camera.failed=true
      hint.textContent='That picture couldn’t load. Try again.'
      print.hidden=true
    }
    next.onload=()=>{
      if(next!==image)return
      dirty=true
      if(camera.step==='ready')hint.textContent='Tap the print for a closer look.'
    }
    print.querySelector('.exposure').replaceChildren(next)
    document.querySelector('#pocketPrint img').src=next.src
    dirty=true
    document.fonts?.ready?.then(()=>{dirty=true})
    frame(0)
  }
  shutter.onclick=again.onclick=snap
  print.onclick=()=>{if(camera.step==='ready'&&!camera.failed)openPhoto(index,false,[caption,date].filter(Boolean).join(' · '))}
  function frame(dt){
    if(s.chapter!=='snapshot'||s.crossing?.weight>.23){
      if(camera.flash){camera.flash=0;set('flash',0)}
      return
    }
    const remaining=Math.max(0,prepare-camera.prep)
    camera.prep=s.reduced?prepare:camera.prep+dt
    if(camera.step==='idle')return
    camera.t=s.reduced?curtain:camera.t+Math.max(0,dt-remaining)
    const t=camera.t
    if(camera.step==='ready'){
      remember()
      if(dirty)draw()
      return
    }
    const motion=optics(t)
    motion.rest*=camera.initial
    Object.assign(camera,motion)
    for(const key of ['rest','flash','feed','develop','focus','move','aperture','wheel','shake'])set(key,camera[key])
    if(t>=expose&&camera.step==='focus'){
      step('printing')
      sound.fx('shutter')
      if(!s.reduced)s.pulse?.(12)
      print.hidden=camera.failed
      if(!camera.failed)hint.textContent='Your photo is developing…'
    }
    if(camera.feed>0)draw()
    if(t>=developed){
      step('ready')
      remember()
      print.disabled=again.hidden=false
      shutter.removeAttribute('aria-disabled')
      if(document.activeElement===shutter&&!print.hidden)print.focus({preventScroll:true})
      if(!camera.failed)hint.textContent=image.naturalWidth?'Tap the print for a closer look.':'Waiting for your photo…'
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
