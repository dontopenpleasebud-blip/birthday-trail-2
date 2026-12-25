import {ease} from './poses.js'
const {sin,cos,PI,min,max}=Math
export const farewellDuration=2.46
export function stationery(time,keep){
  const step=(start,duration)=>ease((time-start)/duration)
  const fold=step(.035,.61)
  const insert=step(.48,.63)
  const close=step(.95,.5)
  const seal=step(1.37,.34)
  return {fold,insert,close,seal:keep?0:seal+.16*sin(PI*seal),
    lift:step(1.67,.79),dissolve:keep?step(1.04,.82):0,heart:keep?step(1.41,.56):0}
}
export function makeWish(s,sound){
  const find=id=>document.getElementById(id)
  const desk=find('secret'),paper=find('paper'),field=paper.querySelector('textarea')
  const pocket=desk.querySelector('.env'),plant=find('plant'),flower=find('promiseFlower')
  const canvas=find('wishDust'),sparks=[]
  let ctx,started=-1,previous=-1
  const set=(el,name,value)=>el.style.setProperty('--'+name,String(value))
  // Only the fact of an edit affects the scene. No characters, input data
  // or lengths enter the animation, audio, editor, storage or requests.
  field.addEventListener('input',()=>{
    if(s.reduced||s.chapter!=='wish'||s.goodbye)return
    s.featherAt=s.elapsed
    for(let j=0;j<5&&sparks.length<65;j++)
      sparks.push({at:s.elapsed+j*.032,seed:Math.random()*2*PI})
  })
  const clear=()=>{field.value=''}
  window.addEventListener('pagehide',clear)
  window.addEventListener('pageshow',e=>{if(e.persisted)clear()})
  const blossom=flower.querySelector('span')
  for(let i=0;i<15;i++){
    const petal=document.createElement('i')
    petal.style.setProperty('--turn',i*137.51+'deg')
    petal.style.setProperty('--petal',1-i*.037)
    blossom.append(petal)
  }
  plant.append(flower)
  plant.onclick=()=>{
    if(s.goodbye)return
    if(started<0){
      started=s.elapsed
      plant.setAttribute('aria-pressed','true')
      plant.querySelector('.grow-label').textContent='Your promise will bloom among the stars'
      flower.hidden=false
    }
    s.promiseWave=s.elapsed
    s.pulse?.(10);sound.fx('chime',1.15)
  }
  function place(final){
    if(started<0)return
    const parent=final?find('embrace'):plant
    if(flower.parentElement!==parent)parent.append(flower)
  }
  function dust(t,keep){
    if(s.reduced)return
    const scatter=keep&&t>1&&t<2.32
    if(!sparks.length&&!scatter){if(!canvas.hidden)canvas.hidden=true;return}
    ctx??=canvas.getContext('2d')
    if(!ctx){sparks.length=0;return}
    canvas.hidden=false
    const rect=find('wish').getBoundingClientRect(),w=rect.width,h=rect.height
    if(w<=0||h<=0)return
    const d=min(devicePixelRatio||1,s.limited?1:1.65,Math.sqrt(2200000/(w*h)))
    if(canvas.width!==Math.round(w*d)||canvas.height!==Math.round(h*d)){
      canvas.width=Math.round(w*d);canvas.height=Math.round(h*d)
    }
    ctx.setTransform(d,0,0,d,-rect.left*d,-rect.top*d)
    ctx.clearRect(rect.left,rect.top,w,h)
    const r=paper.getBoundingClientRect(),e=pocket.getBoundingClientRect()
    const x=e.left+e.width*.5,y=e.top+e.height*.44
    const dot=(x,y,a,size)=>{
      ctx.globalAlpha=a
      ctx.fillStyle='#ffc553';ctx.shadowColor='#ff9535';ctx.shadowBlur=6*d
      ctx.beginPath();ctx.arc(x,y,size,0,2*PI);ctx.fill()
      ctx.shadowBlur=0;ctx.fillStyle='#fff9df'
      ctx.fillRect(x-.4,y-size*1.92,.8,size*3.84)
      ctx.fillRect(x-size*1.92,y-.4,size*3.84,.8)
    }
    for(let j=sparks.length-1;j>=0;j--){
      const {at,seed}=sparks[j],p=(s.elapsed-at)/.86
      if(p>=1){sparks.splice(j,1);continue}
      if(p<0)continue
      const wave=sin(p*PI),q=1-ease(p)
      dot(x+r.width*.38*q*sin(seed)+wave*26*cos(seed+p*4),y+q*(r.top+r.height*.44-y)-wave*27,wave,1+wave)
    }
    if(scatter)for(let i=0;i<60;i++){
      const p=(t-1-.42*(i%10)/10)/.91
      if(p<=0||p>=1)continue
      const a=i*2.4
      dot(x+cos(a)*e.width*(.29+p*.76),y+sin(a)*e.width*(.18+p*.64)-p*26,sin(p*PI),1+i%3*.44)
    }
  }
  function pose(t,keep){
    const p=stationery(t,keep)
    const a=paper.getBoundingClientRect(),b=desk.getBoundingClientRect()
    // The folded centre third comes to rest just inside the envelope.
    const shrink=b.width*.226/max(1,a.width)
    set(paper,'fold',p.fold)
    set(paper,'shrink',1+(shrink-1)*p.insert)
    set(paper,'travel',(b.top+b.width*.39-a.top-a.height*.5)*p.insert+'px')
    set(paper,'fade',ease((p.insert-.81)/.19))
    set(desk,'shut',p.close)
    set(desk,'seal',p.seal)
    set(desk,'rise',-b.width*.205*p.lift+'px')
    set(desk,'melt',p.dissolve)
    set(desk,'love',p.heart)
  }
  function reset(){
    sparks.length=0;canvas.hidden=true
    find('wish').removeAttribute('data-ending')
    pose(0,false)
    previous=-1
  }
  function begin(keep){
    clear()
    // Keep the envelope on screen after a software keyboard or a short
    // landscape viewport has scrolled the writing surface above the fold.
    if(!s.reduced&&desk.getBoundingClientRect().top < -8)
      desk.scrollIntoView({block:'center',behavior:'instant'})
    find('wish').dataset.ending=keep?'heart':'stars'
    sound.fx('chime',keep?.94:1.16)
  }
  function frame(){
    if(started>=0&&(s.promiseOpen!==1||s.elapsed-s.promiseWave<1.55)){
      const t=s.reduced?4:s.elapsed-started
      const wave=s.reduced?0:sin(PI*ease((s.elapsed-s.promiseWave)/1.34))
      s.promiseOpen=ease((t-.48)/1.13)
      set(flower,'stem',ease(t/.84))
      set(flower,'bloom',s.promiseOpen)
      set(flower,'sway',(-7*wave)+'deg')
    }
    if(s.chapter!=='wish'&&!s.goodbye){
      if(!canvas.hidden)canvas.hidden=true
      sparks.length=0;return
    }
    const t=s.goodbye?max(0,farewellDuration-s.goodbye):0
    if(s.goodbye&&t!==previous){
      pose(t,s.keepWish)
      if(previous<1.49&&t>=1.49){sound.fx('sparkle');s.pulse?.(9)}
      previous=t
    }
    dust(t,s.keepWish)
  }
  return {place,frame,begin,reset}
}
