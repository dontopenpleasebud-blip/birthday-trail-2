import {createSky,layout,push,stepSky,puncture,reactionAt,snap} from './aerostat.js'
import {wishLight} from './wishLight.js'

const names=['pink','lavender','gold','mint']
export function balloonScene(s,wishes,sound,flyStar,animate){
  const scene=document.querySelector('#balloons')
  const find=sel=>scene.querySelector(sel)
  const list=sel=>[...scene.querySelectorAll(sel)]
  const bunch=find('.bunch'),buttons=list('.ball'),message=find('.current-wish')
  const next=find('#cakeNext'),skip=find('#skipBalloons'),replay=find('#againBalloons')
  const hint=find('#hint'),original=hint.textContent,lights=list('.fireflies i')
  const glow=wishLight(document.querySelector('#wishLight'),s,bunch)
  let sky,completed=false,drag=null,measured='',pendingFocus=false
  const read=i=>{
    letters.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)))
    message.textContent=wishes[i]
    animate(message,[{opacity:0,transform:'translateY(-6px)'},{opacity:1,transform:'none'}],445)
  }
  const letters=wishes.map((_,i)=>{
    const b=document.createElement('button')
    b.setAttribute('aria-label','Read the '+names[i]+' wish')
    b.onclick=()=>read(i)
    find('.initials').append(b)
    return b
  })
  function measure(){
    const w=bunch.offsetWidth||bunch.getBoundingClientRect().width
    const h=bunch.offsetHeight||bunch.getBoundingClientRect().height
    if(!w||!h||measured===w+':'+h)return
    measured=w+':'+h
    layout(sky,buttons.map(b=>{
      const width=b.offsetWidth||w*.26
      return {w:width,cx:b.offsetLeft+width/2,cy:b.offsetTop+(b.offsetHeight||width/.77)/2}
    }),w,h)
  }
  function launch(){
    sky=s.sky=createSky(s.reduced)
    s.flightStart=s.elapsed;s.popAt=[];s.popTime=-99
    drag=null;completed=false;pendingFocus=false;measured=''
    hint.textContent=original
    next.hidden=find('.afterglow').hidden=true;skip.hidden=false
    message.textContent=''
    lights.forEach(l=>l.classList.remove('saved'))
    letters.forEach(b=>{b.disabled=true;b.textContent='';b.removeAttribute('aria-pressed')})
    buttons.forEach(b=>{
      b.disabled=false;b.style.transform='';b.style.visibility='hidden'
      b.classList.remove('burst','pinched','torn')
    })
    bunch.classList.remove('empty')
    bunch.classList.add('risen')
    measure()
    frame(0)
  }
  function reveal(i){
    const b=buttons[i],letter=letters[i]
    s.pulse(11)
    sound.fx('pop',[.93,1.12,.84,1.04][i])
    lights[i].classList.add('saved')
    letter.disabled=false
    letter.textContent='LOVE'[i]
    letter.setAttribute('aria-label','LOVE'[i]+' — read the '+names[i]+' wish')
    animate(letter,[{scale:'.5',opacity:0},{scale:'1.18',opacity:1,offset:.76},{scale:'1',opacity:1}],490)
    if(!s.reduced)flyStar(b,letter,470)
    read(i)
    const left=letters.filter(x=>x.disabled).length
    hint.textContent=left?left===1?'One more wish to find.':left+' wishes still floating.':'Four wishes, one word. Tap a letter to read it again.'
    if(!left){
      next.hidden=false
      if(skip===document.activeElement)next.focus({preventScroll:true})
      skip.hidden=true
      if(pendingFocus)next.focus({preventScroll:true})
      pendingFocus=false
    }
  }
  function frame(dt){
    if(!sky||s.chapter!=='balloons'||s.crossing?.weight>.23)return
    if(!completed)measure()
    if(!sky.bodies.length)return
    const from=sky.bursts.length
    if(completed&&sky.time-sky.bursts.at(-1).cue>2.4)return
    stepSky(sky,dt)
    const event=reactionAt(sky)
    sky.reaction=event?.i
    for(const p of sky.bodies){
      const b=buttons[p.i]
      if(b.classList.contains('burst'))continue
      if(p.split&&(s.reduced||p.age>snap+.8)){
        b.classList.add('burst');b.style.visibility='hidden'
        continue
      }
      b.style.visibility='visible'
      const airborne=p.active&&p.y<=sky.height
      if(b.dataset.airborne!==String(airborne))b.dataset.airborne=String(airborne)
      b.style.opacity=p.active?'1':'0'
      b.style.transform='translate3d('+(p.x-p.cx).toFixed(2)+'px,'+(p.y-p.cy).toFixed(2)+'px,0) scale('+p.size.toFixed(4)+')'
      if(!b.querySelector('span').classList.contains('live')){
        b.classList.toggle('torn',!!p.split)
        b.style.setProperty('--press',String(p.squeeze+p.dent*.46))
        b.style.setProperty('--lean',(p.swing*.24)+'rad')
        b.style.setProperty('--cord',(p.swing+.32*p.tail)+'rad')
        b.style.setProperty('--tension',String(p.stretch))
      }
    }
    for(let j=from;j<sky.bursts.length;j++)reveal(sky.bursts[j].i)
    if(!completed&&sky.bursts.length===4&&sky.bodies.every(p=>p.age>snap+.8)){
      completed=true
      bunch.classList.add('empty')
      find('.afterglow').hidden=false
      sound.fx('sparkle')
    }
  }
  replay.onclick=()=>{
    launch()
    // Keep keyboard focus at the start of the new round, even during ascent.
    scene.querySelector('h2').focus({preventScroll:true})
  }
  buttons.forEach((b,i)=>{
    let cancelled=false
    b.onpointerdown=e=>{
      if(!sky||e.isPrimary===false||e.button!==0||s.reduced)return
      cancelled=false
      const p=sky.bodies[i]
      if(!p||p.split)return
      p.held=true
      drag={b,p,id:e.pointerId,x:e.clientX,y:e.clientY,last:e.clientX}
      b.setPointerCapture?.(e.pointerId)
    }
    b.onpointermove=e=>{
      if(drag?.b!==b||drag.id!==e.pointerId)return
      const dx=e.clientX-drag.x,dy=e.clientY-drag.y
      if(Math.hypot(dx,dy)>10)cancelled=true
      if(cancelled&&Math.abs(dx)>Math.abs(dy)){
        const max=drag.p.w*1.38
        push(drag.p,Math.max(-max,Math.min(max,(e.clientX-drag.last)*6)),0)
      }
      drag.last=e.clientX
    }
    b.onpointercancel=b.onpointerup=b.onlostpointercapture=e=>{
      if(drag?.b!==b||drag.id!==e.pointerId)return
      if(e.type==='pointercancel')cancelled=true
      drag.p.held=false;drag=null
    }
    b.onclick=e=>{
      if(cancelled&&e.detail){cancelled=false;return}
      if(!sky||!puncture(sky,i))return
      if(s.reduced)sky.bodies[i].poppedAt-=1.1
      s.popAt[i]=s.popTime=s.elapsed
      const keyboard=e.detail===0&&document.activeElement===b
      b.disabled=true
      b.classList.add('pinched')
      if(keyboard){
        const other=buttons.slice(i+1).concat(buttons.slice(0,i)).find(x=>!x.disabled)
        if(other)other.focus({preventScroll:true})
        else pendingFocus=true
      }
      frame(0)
    }
  })
  return {frame,launch,glow,busy:()=>!!sky&&(sky.time<4||sky.bodies.some(p=>p.held||p.dent>.015)||
    sky.bursts.some(e=>sky.time-e.cue<1.26||sky.time-e.at<2.24)||sky.bodies.some(p=>p.poppedAt!=null&&!p.split))}
}
