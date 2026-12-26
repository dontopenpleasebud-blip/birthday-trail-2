import {rubyBuild} from './ruby.js'
import {loveLetter} from './letter.js'
import {makeWish,farewellDuration} from './wishes.js'
import {freshAir,sweep,updateWind,candleEffects} from './breath.js'
import {lastBite} from './sharing.js'
import {dragStroke,drawing,firstCut} from './carving.js'
import {oven} from './oven.js'
import {impacts,ignition,flight,readyAt} from './patisserie.js'
import {curtain} from './photography.js'
import {lockPresentation,edits,introEnd,travelEnd} from './lock.js'
import {memory,wake,touchBear,notice} from './personality.js'
import {nearFlames,nearestMemory,scrollMotion} from './layout.js'
import {installCamera,zoomGallery,orbitZoom} from './camera.js'
import {dialogue} from './dialogue.js'
import {choreography,ease} from './acting.js'
import {crossings} from './bridges.js'
import {garden} from './portrait.js'
import {littleNotes,starMap,heartStar} from './sky.js'
import {orbitPoint,fan,orbitThread,favourites,orbitLayout} from './orbit.js'
import {pool,letterPath,impact,arrival,duration} from './pool.js'
import {memories} from './depth.js'
import {asset} from './resource.js'
import {balloonScene} from './balloons.js'
import {birthday} from './content.js'
import {world,flamePosition,clamp} from './world.js'
import {card} from './postcard.js'
import * as sound from './audio.js'

const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)]
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
const el=(tag,cls,text)=>{const x=document.createElement(tag);if(cls)x.className=cls;if(text)x.textContent=text;return x}
const anim=(x,frames,ms,easing='ease-out')=>x.animate(frames,{duration:reduced?1:ms,easing})
const later=(fn,ms)=>setTimeout(fn,reduced?1:ms)
const go=id=>{
  const target=$('#'+id)
  const heading=target.querySelector('h2')
  if(heading&&!target.inert){
    heading.tabIndex=-1
    heading.focus({preventScroll:true})
  }
  const tall=target.getBoundingClientRect().height>innerHeight+4
  target.scrollIntoView({behavior:reduced?'instant':'smooth',block:tall?'start':'center'})
}
const s={name:birthday.name,friends:memory(),reduced,flightStart:null,popAt:[],chapter:'lock',elapsed:0,opening:0,px:0,py:0,cheer:0,walk:0,steps:0,age:0,phase:'idle',cutTime:0,blowTime:0,wishTime:0,charmScale:reduced?1:0}
const body=document.body
// Check a published build without opening a console. The label comes
// from the same module as the active material, never from a URL value.
if(new URLSearchParams(location.search).get('version')==='1'){
  $('.brand span:last-child').textContent=rubyBuild
  document.title=rubyBuild+' · '+document.title
}
const buzz=$('.haptics')
let vibration=false
if(!reduced&&typeof navigator.vibrate==='function'){
  buzz.hidden=false
  buzz.onclick=()=>{
    vibration=!vibration
    buzz.setAttribute('aria-pressed',String(vibration))
    s.pulse(10)
  }
}
s.pulse=ms=>{
  if(vibration&&!document.hidden)try{navigator.vibrate(ms)}catch{}
}
s.limited=!!navigator.connection?.saveData||['slow-2g','2g','3g'].includes(navigator.connection?.effectiveType)||navigator.deviceMemory<=4||navigator.hardwareConcurrency<=4
if(s.limited)body.classList.add('economy')
if(new URLSearchParams(window.location.search).has('draft')){
  const back=el('a','draft','Edit draft')
  back.href='personalise.html';$('header').append(back)
}
const scenes=['portrait','snapshot','balloons','cake','wish','finale']
let unlocked=false,opening=false,leaving=false,forcedMute=false,needsScene=true,hoverPause=false
const year=$('#year'),nav=$('nav')
const paint=()=>{needsScene=true}
history.scrollRestoration='manual'
window.scrollTo({top:0,behavior:'instant'})
$('.audio').onclick=()=>{
  const enabled=$('.audio').getAttribute('aria-pressed')!=='true'
  forcedMute=!enabled
  sound.setSound(enabled)
}
function point(node){
  const r=node.getBoundingClientRect()
  return {x:r.left+r.width*.5+(node.bubble?.dx||0),y:r.top+r.height*.5+(node.bubble?.dy||0)}
}
function starfield(){
  let random=17
  const rand=()=>((random=(random*16807)%2147483647)/2147483647)
  for(let i=0;i<(reduced?20:s.limited?46:98);i++){
    const dust=i>27
    const a=el('i',dust?'dust':'')
    const p=rand()
    Object.assign(a.style,{width:(dust?rand()*4+1:rand()*15+6)+'px',left:p*100+'%',top:rand()*98+'%',animationDelay:-rand()*5+'s',animationDuration:rand()*3+1.6+'s'})
    $('.glints').append(a)
  }
}
starfield()
function particles(node,n=28,kind='burst',color){
  if(reduced)return
  const {x,y}=point(node)
  const colors=[color||'#ff638f','#ffe697','#ffeeec','#ffaa97','#ffefff']
  for(let i=0;i<n;i++){
    const confetti=i%3!==0, petal=kind==='petal', smoke=kind==='smoke'
    const p=el('i','particle')
    const angle=i*6.283/n,reach=55+Math.random()*Math.min(innerWidth*.43,245)
    const dx=Math.cos(angle)*reach,dy=Math.sin(angle)*reach
    const size=smoke?12:confetti?6+Math.random()*7:13
    Object.assign(p.style,{left:x+'px',top:y+'px',width:size+'px',height:(confetti?size*.65:size)+'px',background:smoke?'#fffbf0b0':colors[i%5],borderRadius:petal?'90% 0 90% 0':confetti&&!smoke?'2px':'50%',boxShadow:confetti?'none':'0 0 8px #fffcce',filter:smoke?'blur(4px)':''})
    body.append(p)
    const frames=smoke?[{transform:'scale(.5)'},{transform:'translate('+dx*.08+'px,-78px) scale(2.7)',opacity:0}]
     :[{transform:'scale(.25)'},{transform:'translate('+dx*.68+'px,'+(dy*.68-45)+'px) rotate(140deg)',opacity:1,offset:.42},{transform:'translate('+dx+'px,'+(dy+105)+'px) rotate(410deg) scale(.62)',opacity:0}]
    anim(p,frames,(petal?1480:800)+Math.random()*650).onfinish=()=>p.remove()
  }
}
function flyStar(from,to,duration=1080,delay=0){
  if(reduced)return
  const a=point(from),b=point(to)
  const star=el('i','particle')
  Object.assign(star.style,{width:'26px',height:'26px',borderRadius:'100%',background:'radial-gradient(white,#fff59c 20%,#ffae36 48%,transparent 70%)',boxShadow:'0 0 22px #ffee7d',left:(a.x-13)+'px',top:(a.y-13)+'px'})
  body.append(star)
  const dx=b.x-a.x,dy=b.y-a.y
  const translate=(x,y)=>'translate('+x+'px,'+y+'px)'
  star.animate([{transform:'scale(.2)'},{transform:translate(dx*.42+68,dy*.5-98)+' scale(1.25)',offset:.48},{transform:translate(dx,dy)+' scale(.47)'}],{duration,delay,easing:'ease-in-out',fill:'both'}).onfinish=()=>star.remove()
}
const castButtons=$$('.bear')
const keepsake=$('#pocketNote')
$('#pocketWords').textContent=birthday.bearNote
$('#pocketSign').textContent=birthday.signature
const speech=dialogue(s,$('.speech'),castButtons)
const roses=garden(s,$('#portrait'),$$('.bouquet'))
for(const button of $$('.bouquet')){
  button.onclick=()=>{
    notice(s,'flower')
    roses.open(+button.dataset.flower);particles(button,12,'petal');sound.fx('sparkle')
  }
}
for(const x of $$('.visitor'))x.onclick=()=>{
  notice(s,'butterfly')
  roses.fly(+x.dataset.fly)
  particles(x,10,'petal');sound.fx('sparkle')
  speech.say(0,'Look who came to wish you!')
}
const starNote=$('#constellation')
const discoveries=new Set()
function discover(button,id,words){
  const fresh=!discoveries.has(id)
  discoveries.add(id)
  button.dataset.found='yes'
  button.setAttribute('aria-label','Read your golden star again')
  $('#reason').textContent=words
  $('#starTrail').textContent='★'.repeat(discoveries.size)+'☆'.repeat(5-discoveries.size)
  $('#starCount').textContent=discoveries.size+' of 5 stars found'
  const complete=discoveries.size===5
  const bonus=$('#fiveNote')
  bonus.hidden=!complete
  if(complete){
    bonus.querySelector('p').textContent=birthday.fiveMessage
    if(fresh)particles(button,26,'petal')
  }
  speech.close()
  starNote.showModal();starNote.scrollTop=0
  sound.fx('sparkle');s.pulse(12)
}
$('#balloonStar').onclick=e=>discover(e.currentTarget,'balloons',birthday.balloonReason)
for(const id of ['photo','cake','wish']){
  const star=$('#'+id+'Star')
  star.onclick=e=>discover(e.currentTarget,id,birthday[id+'Reason'])
}
$('#gardenStar').onclick=e=>discover(e.currentTarget,'garden',birthday.gardenReason)
castButtons.forEach((bear,i)=>{
  bear.onclick=()=>{
    if(opening||leaving||s.goodnight!=null)return
    if(touchBear(s,i)){
      speech.close()
      keepsake.showModal()
      keepsake.scrollTop=0
      sound.fx('sparkle')
      s.pulse?.(16)
      return
    }
    if(!s.crossing&&s.chapter!=='wish'&&s.chapter!=='finale')particles(bear,5)
    sound.fx('chime',i?.92:1.1)
    speech.say(i)
  }
})
// One native field keeps numeric keyboards, pasting and accessibility predictable.
let previousDigits='',intro=reduced?introEnd:0
s.gardenURL=asset('garden.webp')
const morning=lockPresentation(s)
function showForm(){
  intro=introEnd
  morning.begin(intro,0,0)
  paint()
}
$('#skipIntro').onclick=()=>{
  if(opening){finishLock(true);return}
  showForm()
  year.focus({preventScroll:true})
}
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&!unlocked&&(opening||intro<introEnd)){
    e.preventDefault();$('#skipIntro').click()
  }
})
function updateDigits(event){
  year.value=year.value.replace(/[^0-9]/g,'').slice(0,4)
  if(event&&!opening){
    if(intro<introEnd)showForm()
    const notes=edits(previousDigits,year.value)
    if(notes.length&&!forcedMute){
      if($('.audio').getAttribute('aria-pressed')!=='true')sound.setSound(true)
      sound.yearNotes(notes)
    }
  }
  previousDigits=year.value
  $$('.boxes span').forEach((box,i)=>{
    const next=year.value[i]||''
    if(next&&next!==box.textContent){
      anim(box,[{transform:'perspective(200px) rotateX(-40deg) translateY(-5px)'},{transform:'perspective(200px) rotateX(6deg) translateY(1px)'},{transform:'none'}],275)
    }
    box.textContent=next
    box.classList.toggle('cursor',i===Math.min(year.value.length,3))
  })
  $('#error').textContent=''
  year.removeAttribute('aria-invalid')
}
year.oninput=updateDigits;updateDigits()
year.onclick=e=>{
  if(year.value.length<4){year.setSelectionRange(year.value.length,year.value.length);return}
  const rect=year.getBoundingClientRect()
  const index=Math.floor(clamp((e.clientX-rect.left)/rect.width)*3.99)
  year.setSelectionRange(index,index+1)
  $$('.boxes span').forEach((v,i)=>v.classList.toggle('cursor',i===index))
}
// Touch can unlock Web Audio on mobile before the software keyboard sends input.
year.onpointerdown=()=>{
  if(!forcedMute)try{sound.context()}catch{}
}
year.onfocus=()=>{
  if(!reduced&&window.visualViewport&&innerWidth<650){
    setTimeout(()=>{if(document.activeElement===year&&visualViewport.height<innerHeight*.75)year.scrollIntoView({block:'center',behavior:'smooth'})},340)
  }
}
$('form').onsubmit=e=>{
  e.preventDefault()
  if(opening||unlocked)return
  if(intro<introEnd)showForm()
  const val=year.value
  if(!/^\d{4}$/.test(val)||+val<1900||+val>new Date().getFullYear()||birthday.birthYear!=null&&String(birthday.birthYear)!==val){
    year.focus()
    $('#error').textContent=val.length!==4?'Enter all four digits.':'That year didn’t fit. Try again?'
    year.setAttribute('aria-invalid','true')
    if(val.length===4)year.select()
    anim($('.digits'),[0,-9,8,-6,4,0].map(x=>({transform:'translateX('+x+'px)'})),390)
    s.sadAt=s.elapsed
    return
  }
  if(!forcedMute&&$('.audio').getAttribute('aria-pressed')!=='true')sound.setSound(true)
  speech.close()
  s.sadAt=-100;s.unlockFlight=true
  year.blur();opening=true;$('.unlock').disabled=true
  s.cheer=s.elapsed+2.2
  body.classList.add('opening')
  preparePortrait()
  s.pulse(12)
  if(reduced){finishLock();return}
  $('#skipIntro').hidden=false
  $('#skipIntro').textContent='Skip flight'
  $('#skipIntro').focus({preventScroll:true})
  $('form').inert=true
  window.scrollTo({top:0,behavior:'instant'})
}
function advanceLock(dt){
  if(opening){
    const before=s.opening
    s.opening+=dt
    if(before<1.19&&s.opening>=1.19){sound.fx('unlock');s.pulse(15)}
    if(before<1.95&&s.opening>=1.95){
      particles($('.lock'),28,'petal');sound.fx('sparkle')
    }
    if(s.opening>=travelEnd){finishLock();return}
  }else intro=Math.min(introEnd,intro+dt)
  morning.begin(intro,s.opening,dt)
}
function finishLock(skip=false){
    if(!opening)return
    const portal=$('#threshold'),flare=$('#flare')
    const arrive=!skip&&!reduced&&!portal.hidden
    $('#flatKey').hidden=$('#skipIntro').hidden=true
    s.key=null
    const clear=()=>{portal.hidden=true;morning.dispose()}
    if(arrive){
      // Hold the last garden frame over the first portrait frame so GPU
      // warm-up or a late photo decode cannot expose a blank cut.
      portal.style.zIndex='9'
      const dissolve=anim(portal,[{opacity:1,transform:'scale(1)'},{opacity:0,transform:'scale(1.06)'}],740,'ease-in-out')
      dissolve.onfinish=dissolve.oncancel=clear
      anim(flare,[{opacity:.25},{opacity:0}],680)
    }else clear()
    if(reduced){
      s.unlockFlight=false
      sound.fx('unlock')
    }
    $('#story').hidden=false
    $('#lock').hidden=true
    body.classList.remove('locked','opening')
    flare.style.opacity='0'
    opening=false;unlocked=true;nav.hidden=false;needsScene=true
    s.opening=0;s.cheer=0
    selectChapter('portrait')
    window.scrollTo({top:0,behavior:'instant'})
    $('#portrait h2').focus({preventScroll:true})
    if(arrive){
      anim($('.garden-frame'),[{scale:'.924',opacity:0},{scale:'1',opacity:1}],1120,'cubic-bezier(.2,.65,.23,1)')
      particles($('.portrait'),14,'petal')
    }
}
$('.copy').textContent=birthday.portraitMessage
function photo(i,fallback=true){
  // No substitution with a different portrait. A heart keeps a failed
  // orbit position selectable so opening it can request the original again.
  const img=el('img')
  img.alt='Birthday memory '+(i+1)
  if(fallback)img.onerror=()=>{
    img.onerror=null
    img.dataset.missing='true'
    img.alt='Photo unavailable'
    img.src=asset('stills/heart.webp')
  }
  img.dataset.photo=String(i)
  const path=birthday.photos[i][0]
  img.src=path.startsWith('blob:')?path:asset('photos/'+path)
  img.decoding='async'
  return img
}
const charm=el('img');charm.src=asset('stills/heart.webp');charm.alt=''
function preparePortrait(){
  if(!$('.portrait img')){
    const portrait=photo(0)
    portrait.fetchPriority='high'
    $('.portrait').append(portrait,charm)
  }
  $('.garden').classList.add('loaded')
}
$('.portrait').onclick=()=>{particles($('.portrait'),17,'petal');openPhoto(0)}
const advancePrint=installCamera(s,birthday,photo,openPhoto,sound)
// Only request each chapter's art as it approaches. A resize observer also
// catches font swaps, changes to a wish and the on-screen keyboard.
const chapters=scenes.map(id=>$('#'+id))
const backgrounds={portrait:'.garden',balloons:'.sunset',cake:'.party',wish:'.night',finale:'.night'}
const nearChapter=new IntersectionObserver(entries=>{
  for(const {target,isIntersecting} of entries){
    target.classList.toggle('near',isIntersecting)
    if(isIntersecting&&backgrounds[target.id])$(backgrounds[target.id]).classList.add('loaded')
  }
},{rootMargin:'25% 0px'})
const layoutWatch=typeof ResizeObserver==='function'?new ResizeObserver(paint):null
for(const section of chapters){
  nearChapter.observe(section)
  layoutWatch?.observe(section)
}
const dots=scenes.map((id,i)=>{
  let btn=el('button')
  btn.setAttribute('aria-label',['Birthday portrait','Instant camera','Four wishes','Birthday cake','Secret wish','Your universe'][i])
  btn.setAttribute('aria-controls',id)
  btn.onclick=()=>go(id);nav.append(btn)
  return btn
})
$$('[data-next]').forEach(btn=>btn.onclick=()=>{document.activeElement?.blur();go(btn.dataset.next)})
const balloons=balloonScene(s,birthday.wishes,sound,flyStar,anim)
const cake=$('.cake'),mic=$('#mic'),tap=$('#tap'),cut=$('#cut'),status=$('#cakeText')
// A second version of the same choreography for browsers with WebGL disabled.
const layers=el('div','baked')
layers.setAttribute('aria-hidden','true')
cake.classList.add('idle')
const paintCake=oven(cake,layers)
cake.prepend(layers)
const wicks=Array.from({length:4},(_,i)=>flamePosition(i))
const flames=wicks.map(([x,y],i)=>{
  const f=el('i','fire')
  f.style.setProperty('--x',x+'%');f.style.setProperty('--y',y+'%')
  f.style.animationDelay=(-i*.13)+'s'
  $('#flames').append(f);return f
})
const breathe=candleEffects($('#flames'),flames,wicks)
const drawCut=drawing(cake)
const meter=$('#breathLevel'),breath=$('.breath')
s.air=freshAir()
let cancelListening, listening=false, disableMic=false, announced=false
function releaseMic(){
  cancelListening?.()
  cancelListening=null;listening=false
  s.air.mic=0
  breath.hidden=true
  meter.value=0
  mic.setAttribute('aria-pressed','false')
  mic.querySelector('span').textContent='Blow with mic'
}
function phase(p){
  s.phase=p
  cake.className='cake art '+p+(cake.classList.contains('live')?' live':'')
  cake.style.removeProperty('--still')
  body.dataset.cake=p
  tap.hidden=p!=='lit'
  mic.hidden=tap.hidden||disableMic
  cut.hidden=!['ready','dragging'].includes(p)
  $('#slice').hidden=p!=='served'
  if(p==='ready'){
    s.trayAt??=s.elapsed
    if(!cake.classList.contains('live')){
      for(const name of ['cake-open','cake-bite','cake-gift','mochi-tasting','cocoa-tasting']){
        const art=el('img')
        art.src=asset('stills/'+name+'.webp')
      }
    }
  }
  $('#replayCake').hidden=p!=='served'
  $('#cake h2').textContent=p==='served'?'The first slice is yours':['ready','cutting','dragging'].includes(p)?'Time to cut the cake':'Make a wish'
  status.textContent=({
    assembling:'A little something sweet for you…',
    lit:disableMic?'Swipe across the flames or use the button below.':'Blow with your mic or swipe across the flames.',
    blowing:'May it come true, '+birthday.name+'.',
    ready:'Slide your finger down through the cake.',
    dragging:'Keep sliding down…',
    cutting:'Just a little more…',
    served:'Happy birthday, '+birthday.name+'. You get the first bite, always.'
  })[p]

}
function startCake(){
  releaseMic()
  s.age=0;s.trayAt=null;s.cutTime=s.blowTime=0;announced=false;pressed=null
  s.air=freshAir();s.shareTime=null;s.tool=null;s.resumeSharing=0
  disableMic=false
  s.friends.cream=s.friends.mochiCream=s.friends.wiped=false
  flames.forEach(f=>f.classList.remove('ignited'))
  phase('assembling')
  breathe(s)
  sound.quietCake(false)
  paintCake(s)
}
function blow(){
  if(s.phase!=='lit')return
  releaseMic()
  phase('blowing')
  s.blowTime=0
  s.pulse(8)
  sound.fx('puff')
  pressed=null
  s.air.level=1
  s.cheer=s.elapsed+1.72
}
mic.onclick=()=>{
  if(s.phase!=='lit')return
  if(listening){releaseMic();phase('lit');return}
  s.air=freshAir()
  mic.setAttribute('aria-pressed','true')
  listening=true;status.textContent='Allow your mic for this wish, or tap below.'
  mic.querySelector('span').textContent='Cancel mic'
  cancelListening=sound.listen({
    ready(){
      mic.querySelector('span').textContent='Listening · stop'
      breath.hidden=false
      status.textContent='Take a breath, then gently blow towards your phone.'
    },
    level(value,calibrating){
      if(!listening)return
      s.air.mic=value
      const label=breath.querySelector('span')
      const hint=calibrating?'Listening…':'Your breath'
      if(label.textContent!==hint)label.textContent=hint
    },
    blown:blow,
    failed(){
      releaseMic();disableMic=true;phase('lit')
      status.textContent='Mic unavailable. Swipe across the flames or tap below.'
      tap.focus({preventScroll:true})
    }
  })
}
let pressed
function releaseKnife(e){
  if(e?.pointerId!=null&&pressed&&e.pointerId!==pressed.id)return
  pressed=null
  s.air.swipe=0
  if(s.phase==='dragging'){
    s.cutTime=0;s.tool=null
    phase('ready')
  }
}
function cutCake(){
  if(!['ready','dragging'].includes(s.phase))return
  pressed=null
  s.pulse(14)
  sound.fx('cut')
  phase('cutting')
}
tap.onclick=()=>{s.air.dir=1;blow()}
cut.onclick=e=>{if(e.detail===0)cutCake()}
$('#replayCake').onclick=startCake
cake.onpointerdown=e=>{
  if(pressed||e.isPrimary===false||e.button>0||!['lit','ready'].includes(s.phase))return
  const area=cake.getBoundingClientRect(),size=Math.max(1,area.width)
  const u=(e.clientX-area.left)/size,v=(e.clientY-area.top)/size
  const hit=nearFlames(u,v,size,wicks)
  if(s.phase==='lit'&&!hit&&(u<.095||u>.905||v<.07||v>.24))return
  if(s.phase==='ready'&&(u<.145||u>.855||v<.206||v>.755))return
  pressed={x:e.clientX,y:e.clientY,u,v,id:e.pointerId,hit,size,length:Math.max(40,size*.273),pass:0,farthest:0}
  cake.setPointerCapture?.(e.pointerId)
}
cake.onpointermove=e=>{
  if(!pressed||e.pointerId!==pressed.id)return
  const dx=e.clientX-pressed.x,dy=e.clientY-pressed.y
  pressed.farthest=Math.max(pressed.farthest,Math.hypot(dx,dy))
  if(s.phase==='lit'){
    const pass=sweep(pressed,{x:e.clientX,y:e.clientY},pressed.size)
    if(pass.cancel){releaseKnife();return}
    s.air.dir=pass.dir;s.air.x=pass.x;s.air.swipe=pass.level
    if(pass.done)blow()
    return
  }
  const stroke=dragStroke(pressed,e.clientX,e.clientY)
  if(stroke.across||dy< -14){releaseKnife();return}
  if(s.phase==='ready'&&dy>5)phase('dragging')
  if(s.phase==='dragging'){
    s.tool=stroke
    s.cutTime=firstCut*stroke.depth
    cake.style.setProperty('--tool-x',stroke.x*100+'%')
    cake.style.setProperty('--tool-y',stroke.y*100+'%')
    const pass=Math.floor(stroke.depth*3)
    if(pass>pressed.pass&&pass<3)s.pulse(6)
    pressed.pass=Math.max(pass,pressed.pass)
    if(stroke.done){
      // Preserve a visible plunge even on a single-frame flick.
      s.cutTime=Math.min(s.cutTime,(s.lastDepth||0)+.079)
      cutCake()
    }
  }
}
cake.onpointercancel=cake.onlostpointercapture=releaseKnife
cake.onpointerup=e=>{
  if(!pressed||pressed.id!==e.pointerId)return
  if(s.phase==='lit'&&pressed.hit&&pressed.farthest<=10&&Math.hypot(e.clientX-pressed.x,e.clientY-pressed.y)<=10)blow()
  else cake.onpointermove(e)
  releaseKnife()
}
function progressCake(dt){
  const prev=s.age
  s.age+=dt
  if(s.phase==='assembling'){
    if(reduced)s.age=readyAt
    if(!reduced)impacts.forEach((time,j)=>{
      if(prev<time&&s.age>=time)sound.fx('thump',[1.06,.96,.87][j])
    })
    if(s.age>=ignition[0]-flight&&!announced){
      announced=true;status.textContent='Four little lights, just for you.'
    }
    flames.forEach((f,i)=>{
      if(s.age<ignition[i])return
      if(!reduced&&prev<ignition[i])sound.wickTone(i)
      f.classList.add('ignited')
    })
    if(s.age>=readyAt)phase('lit')
  }else if(s.phase==='blowing'){
    s.blowTime+=dt
    if(s.blowTime>=1.49||reduced){
      flames.forEach(f=>f.classList.remove('ignited'))
      phase('ready');sound.fx('chime')
    }
  }else if(s.phase==='cutting'){
    s.cutTime+=dt
    if(s.cutTime>=3.53||reduced){
      s.cutTime=3.65
      s.shareTime=reduced?lastBite:0
      phase('served');particles(cake,35,'petal')
      sound.fx('sparkle')
    }
  }else if(s.phase==='served'&&s.shareTime<lastBite&&s.elapsed>=(s.resumeSharing||0)&&
    !(s.crossing?.weight>.05)&&Math.abs(s.walk)<.1){
    s.shareTime=Math.min(lastBite,s.shareTime+dt)
  }
}
// A single clock keeps the 3D seal, water contact, spray and final
// constellation aligned. A skip may finish the shot at any frame.
const writing=makeWish(s,sound)
const envelope=$('.env'),passage=pool($('#dive'),envelope)
const skipDive=$('#skipDive')
const below=[$('main'),$('header'),$('nav'),$('#companions')]
let scrollingIn=false,landed=false,revealed=false,endCue
function reveal(){
  if(revealed)return
  revealed=true;firstArrival=false
  s.albumUnlocked=true
  $('#finale').inert=false;cosmos.inert=false
  $('#finale').removeAttribute('inert');cosmos.removeAttribute('inert')
  if(albumCount>1)$('#another').textContent='Print another'
  if(reduced)return
  const heart=$('.crystal')
  // The incoming ruby already grows to the final letter button's bounds.
  // Only play the original entrance when there was no underwater approach.
  if(leaving&&s.wishTime>=arrival)s.heartAt=s.elapsed+duration-s.wishTime
  else anim(heart,[{scale:'.01'},{scale:'.01',offset:.28},{scale:'1.08',offset:.88},{scale:'1'}],1550,'ease-in-out')
  showOrbit()
  constellation()
  s.photoArrival=s.elapsed+(leaving?.26:0)
}
function land(){
  if(landed)return
  landed=true
  if(!reduced)s.photoArrival=Infinity
  $('#finale').scrollIntoView({behavior:'instant',block:'start'})
  selectChapter('finale')
  showOrbit()
}
function finishDive(){
  if(!leaving)return
  land()
  reveal()
  passage.end()
  writing.reset();s.keepWish=false
  endCue?.();endCue=null
  s.letterPose=null;s.wishTime=0;s.overPool=false;s.farewell=0;s.goodbye=0
  body.classList.remove('over-pool')
  document.documentElement.classList.remove('in-dive')
  below.forEach(node=>node.inert=false)
  leaving=false
  skipDive.hidden=true
  $('#finale h2').focus({preventScroll:true})
  paint()
}
function startDive(scrolling=false,keep=false){
  if(leaving)return
  document.activeElement?.blur()
  s.keepWish=keep
  if(!scrolling)writing.begin(keep)
  speech.close()
  leaving=true
  scrollingIn=scrolling
  landed=false;revealed=false
  s.wishTime=0;s.goodbye=scrolling?0:farewellDuration+Math.max(0,1.59-(s.sceneAge??0));s.farewell=0
  if(reduced){finishDive();return}
  document.documentElement.classList.add('in-dive')
  below.forEach(node=>node.inert=true)
  skipDive.hidden=false
  skipDive.focus({preventScroll:true})
  if(!s.goodbye)runPool()
}
function runPool(){
  body.classList.add('over-pool')
  s.overPool=true
  try{
    passage.start(memories($('.portrait img'),s.camera))
    stepDive(0)
    endCue=sound.dive()
  }catch{finishDive()}
}
function stepDive(dt){
  if(s.goodbye>0){
    s.goodbye=Math.max(0,s.goodbye-dt)
    s.farewell=ease(1-s.goodbye/farewellDuration)
    if(!s.goodbye)runPool()
    return
  }
  s.wishTime+=dt
  const t=s.wishTime
  endCue?.sync?.(t)
  if(t<impact){
    s.letterPose=letterPath(t,envelope.getBoundingClientRect(),innerWidth,innerHeight,scrollingIn)
    s.letterPose.keep=s.keepWish
  }else if(s.overPool){
    s.overPool=false;s.letterPose=null;body.classList.remove('over-pool')
  }
  if(t>=3.92)land()
  if(t>=arrival)reveal()
  if(t>=duration){finishDive();return}
  passage.paint(t,s.letterPose)
}
$('#wish [data-next]').onclick=()=>startDive(false,true)
$('#sendWish').onclick=()=>startDive()
skipDive.onclick=finishDive
document.addEventListener('keydown',event=>{
  if(leaving&&event.key==='Escape'){event.preventDefault();finishDive()}
})
const halo=$('#halo'),thread=$('#halo path')
let threadSize='',pace=1
const gallery=$('#gallery'),letter=$('#letter'),cosmos=$('#cosmos')
let index=0,orbit=0,firstArrival=true,browse=false
const albumCount=birthday.photos.length
const chosen=favourites(albumCount,birthday.favourites,10)
littleNotes($('#skyNotes'),birthday.notes,reduced)
const reel=$('#reel'),toggle=$('#orbitToggle')
let paused=false,resumeAt=0
toggle.hidden=reduced
toggle.onclick=()=>{
  paused=!paused
  inertia=0;pace=0;resumeAt=0;hoverPause=false
  toggle.querySelector('span').textContent=paused?'Play':'Pause'
  toggle.querySelector('path').setAttribute('d',paused?'M6 4l13 8-13 8Z':'M8 5v14M16 5v14')
}
$('#allPhotos span').textContent='All photos ('+albumCount+')'
$('#allPhotos').onclick=()=>{if(s.albumUnlocked)openPhoto(0,true)}
const photos=[]
function fitOrbit(w,h){
  const {count,size}=orbitLayout(w,h,chosen.length)
  cosmos.style.setProperty('--photo-width',size+'px')
  while(photos.length>count){
    const b=photos.pop()
    if(b===document.activeElement)$('#allPhotos').focus({preventScroll:true})
    b.remove()
  }
  while(photos.length<count){
    const i=chosen[photos.length]
    const b=el('button','memory')
    b.setAttribute('aria-label','Open photo '+(i+1)+' of '+albumCount)
    b.setAttribute('aria-haspopup','dialog')
    b.onclick=()=>{if(s.albumUnlocked)openPhoto(i,true,'',b)}
    b.append(photo(i));cosmos.append(b);photos.push(b)
  }
}
let drag=null,inertia=0,suppressPhoto=false
cosmos.onpointerdown=e=>{
  if(e.button!==0||e.isPrimary===false||drag)return
  hoverPause=false;inertia=0;pace=0
  drag={id:e.pointerId,time:e.timeStamp,x:e.clientX,y:e.clientY,start:e.clientX,active:false}
  suppressPhoto=false
}
cosmos.onpointermove=e=>{
  if(!drag){hoverPause=e.pointerType==='mouse'&&!!e.target.closest?.('.memory');if(hoverPause)pace=0;return}
  if(e.pointerId!==drag.id)return
  const dx=e.clientX-drag.x
  if(!drag.active&&Math.abs(e.clientY-drag.y)>Math.abs(e.clientX-drag.start)+6){drag=null;return}
  if(!drag.active&&Math.abs(e.clientX-drag.start)>9){
    drag.active=true
    cosmos.setPointerCapture(e.pointerId)
  }
  if(drag.active){
    suppressPhoto=true
    const delta=-dx/Math.max(1,cosmos.offsetWidth)*4.25
    const speed=delta*1000/Math.max(9,e.timeStamp-drag.time)
    inertia=.39*inertia+.61*Math.max(-3.6,Math.min(3.6,speed))
    drag.time=e.timeStamp
    orbit+=delta
    drag.x=e.clientX
  }
}
cosmos.ondragstart=e=>e.preventDefault()
function releaseOrbit(e){
  if(!drag||e.pointerId!==drag.id)return
  if(e.type==='pointercancel'||e.timeStamp-drag.time>95||paused||reduced)inertia=0
  resumeAt=s.elapsed+1.24
  drag=null
  setTimeout(()=>suppressPhoto=false,225)
}
window.addEventListener('pointerup',releaseOrbit)
window.addEventListener('pointercancel',releaseOrbit)
cosmos.onlostpointercapture=releaseOrbit
cosmos.addEventListener('click',e=>{
  if(suppressPhoto&&e.detail){e.preventDefault();e.stopPropagation()}
},true)
cosmos.addEventListener('click',e=>{
  if(e.target!==cosmos||!e.detail||suppressPhoto||!s.albumUnlocked)return
  nearestMemory(photos,e.clientX,e.clientY)?.click()
})
s.memoryCards=photos
function showOrbit(){
  cosmos.classList.add('placed')
  const w=cosmos.offsetWidth,h=cosmos.offsetHeight
  const rect=cosmos.getBoundingClientRect()
  halo.style.transform='translate3d('+rect.left+'px,'+rect.top+'px,0)'
  halo.style.width=w+'px';halo.style.height=h+'px'
  if(threadSize!==w+'x'+h){
    fitOrbit(w,h)
    threadSize=w+'x'+h
    thread.setAttribute('d',orbitThread(w,h))
    const map=starMap(w,h)
    $('#starHeart').setAttribute('d',map.heart)
    $('#starLinks').setAttribute('d',map.links)
  }
  const age=s.reduced||s.photoArrival==null?10:s.elapsed-s.photoArrival
  thread.style.strokeDashoffset=String(1-ease(age/1.66))
  halo.style.setProperty('--trace',1-ease((age-.33)/2.28))
  photos.forEach((photo,i)=>{
    const pose=fan(i,photos.length,age,orbit)
    const point=orbitPoint(pose.a,w,h)
    point.scale*=pose.scale
    photo.orbit=point
    photo.style.transform='translate(-50%,-50%) translate('+point.x+'px,'+point.y+'px) rotate('+point.angle+'rad) scale('+point.scale+') scaleX('+Math.cos(point.yaw)+')'
    photo.style.zIndex=String(301+Math.round(230*point.z))
    photo.style.setProperty('--light',point.light.toFixed(3))
  })
}
cosmos.onpointerleave=()=>{
  hoverPause=false
  if(drag&&!drag.active&&drag.id!=null){inertia=0;drag=null}
}
function turnPage(delta){
  if(browse&&gallery.open)openPhoto(index+delta,true)
}
const galleryFlight=orbitZoom(gallery,reduced)
function openPhoto(i,album=false,label='',source=null){
  galleryFlight.begin(source)
  browse=!!(album&&s.albumUnlocked&&albumCount>1)
  $('.prev').hidden=$('.forward').hidden=$('#gallery .count').hidden=!browse
  gallery.setAttribute('aria-label',browse?'Birthday memories':'Your birthday photo')
  index=(i+albumCount)%albumCount
  const image=photo(index,false)
  const thumb=source?.querySelector('img')
  if(thumb?.naturalWidth)image.style.aspectRatio=thumb.naturalWidth+' / '+thumb.naturalHeight
  const retry=$('#retryPhoto')
  const controls=$('#gallery .magnify')
  const save=$('.save-photo')
  retry.hidden=true
  controls.hidden=save.hidden=false
  image.onerror=()=>{
    if(image!==$('#gallery .viewfinder img'))return
    controls.hidden=save.hidden=true
    image.hidden=true
    retry.hidden=false
    $('#gallery .card-feedback').textContent='This photo couldn’t load.'
    if(controls.contains(document.activeElement)||document.activeElement===save)retry.focus()
  }
  image.onload=()=>{
    if(image!==$('#gallery .viewfinder img'))return
    for(const preview of $$('.portrait img:first-child, .memory img, #reel img')){
      if(preview.dataset.missing&&preview.alt==='Photo unavailable'&&preview.dataset.photo===String(index)){
        delete preview.dataset.missing
        preview.alt=image.alt;preview.src=image.src
      }
    }
  }
  retry.onclick=()=>{openPhoto(index,browse,label);$('#gallery .close').focus()}
  $('#gallery img').replaceWith(image)
  resetZoom()
  $('#gallery p').textContent=label||birthday.photos[index][1]
  $('#gallery .count').textContent=(index+1)+' / '+albumCount
  $('#gallery .card-feedback').textContent=''
  reel.hidden=!browse
  if(browse&&!reel.children.length){
    for(let j=0;j<albumCount;j++){
      const b=el('button')
      b.setAttribute('aria-label','View photo '+(j+1))
      b.append(photo(j));b.onclick=()=>openPhoto(j,true)
      reel.append(b)
    }
  }
  const openingGallery=!gallery.open
  if(openingGallery){gallery.showModal();gallery.scrollTop=0}
  if(browse){
    Array.from(reel.children).forEach((b,j)=>b.setAttribute('aria-current',String(index===j)))
    const item=reel.children[index]
    reel.scrollLeft=item.offsetLeft+(item.offsetWidth-reel.clientWidth)/2
  }
  if(openingGallery&&source)galleryFlight.open()
  sound.fx('chime',1.13)
}

$('.save-photo').onclick=()=>card($('#gallery img').src,birthday.photos[index][1],birthday.signature,$('#gallery .card-feedback'),birthday.name)
$('#card').onclick=()=>card(photo(0,false).src,birthday.photos[0][1],birthday.signature,$('#letter .card-feedback'),birthday.name)
$('.prev').onclick=()=>turnPage(-1)
$('.forward').onclick=()=>turnPage(1)
const resetZoom=zoomGallery(gallery,turnPage)
gallery.onkeydown=e=>{if(e.key==='ArrowLeft')turnPage(-1);if(e.key==='ArrowRight')turnPage(1)}
const ending=loveLetter(s,birthday,sound,speech)
$$('dialog').forEach(d=>{
  const close=d===gallery?galleryFlight.close:()=>d.close()
  d.querySelector('.close').onclick=close
  d.onclick=e=>{
    if(e.target!==d)return
    const r=d.getBoundingClientRect()
    if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)close()
  }
})
$('.restart').onclick=()=>{releaseMic();window.scrollTo({top:0,behavior:'instant'});location.reload()}

function selectChapter(forced){
  if(!unlocked||(leaving&&!forced))return
  const center=innerHeight*.5
  const current=scenes.indexOf(s.chapter)
  if(!forced&&current>=0){
    const active=chapters[current].getBoundingClientRect()
    if(active.bottom>center-12&&(current===0||chapters[current-1].getBoundingClientRect().bottom<center+12))return
  }
  const i=chapters.findIndex(section=>section.getBoundingClientRect().bottom>center)
  const name=forced||scenes[i<0?scenes.length-1:i]
  if(name===s.chapter)return
  if(!forced&&name==='finale'&&firstArrival&&s.chapter==='wish'&&!reduced){
    startDive(true);return
  }
  if(listening){releaseMic();phase('lit')}
  releaseKnife()
  speech.close()
  if(s.chapter==='finale'){drag=null;inertia=0;hoverPause=false}
  const leftCake=s.chapter==='cake'&&name!=='cake'
  s.chapter=name
  writing.place(name==='finale')
  if(leftCake){paintCake(s);sound.kindle(-1)}
  if(backgrounds[name])$(backgrounds[name]).classList.add('loaded')
  dots.forEach((b,j)=>b.setAttribute('aria-current',scenes[j]===name))
  sound.chapter(name)
  body.classList.toggle('night-mode',name==='finale')
  body.classList.toggle('dusk',name==='wish')
  body.classList.toggle('twilight',name==='cake')
  body.dataset.chapter=name
  if(name==='balloons'&&s.flightStart===null)balloons.launch()
  if(name==='portrait'&&!reduced)particles($('#butterfly'),15,'petal')
  if(name==='cake'&&s.phase==='idle')startCake()
  if(name==='cake'&&s.phase==='served')s.resumeSharing=s.elapsed+1.23
  if(name==='wish'&&!reduced)passage.warm()
  if(name==='finale'&&firstArrival&&!leaving)reveal()
}
window.addEventListener('pagehide',releaseMic)
document.addEventListener('visibilitychange',()=>{
  if(document.hidden&&listening){releaseMic();phase('lit')}
  if(!document.hidden){prev=performance.now();paint()}
})
function followFinger(e){
  if(e.isPrimary===false)return
  wake(s)
  if(reduced||leaving||gallery.open||letter.open||keepsake.open||starNote.open)return
  s.attention={x:e.clientX,y:e.clientY,at:s.elapsed}
}
document.addEventListener('pointerdown',followFinger,{passive:true})
document.addEventListener('keydown',()=>wake(s))
document.addEventListener('pointermove',e=>{
  followFinger(e)
  if(unlocked&&e.pointerType==='mouse'){s.px=e.clientX/innerWidth*2-1;s.py=e.clientY/innerHeight*2-1}
},{passive:true})
const pair=$('#companions')
const bridge=crossings(s,$('#bloom'),chapters)
const perform=choreography(s,castButtons,{pair,garden:$('#gardenStage'),wishStage:$('#wishStage'),booth:$('.booth'),photoStage:$('#photoStage'),print:$('#pocketPrint'),secret:$('#secret'),embrace:$('#embrace'),lock:$('.lock'),cake})
const flying=castButtons.map(b=>{
  const saucer=el('span','saucer')
  const bite=el('span','tiny-slice')
  b.append(saucer,bite,el('i','bear-target'))
  b.append(el('i','icing-dot'))
  return bite
})
function performStory(dt){
  perform(dt)
  speech.frame()
  roses.frame(dt)
  writing.frame()
  ending.frame(leaving)
  if(['wish','finale'].includes(s.chapter)){
    const c=s.cast.mochi
    pair.style.setProperty('--lovers',(c.y-c.width*.41)+'px')
  }
  if(s.chapter!=='cake')return
  const r=cake.getBoundingClientRect()
  if(s.phase==='served'){
    if(s.friends.wiped&&!s.reduced&&s.cast.mochi.action==='taste'){
      const a=s.cast.mochi,j=s.shareTime
      pair.dataset.mood='sharing'
      pair.style.setProperty('--lovers',(a.y-a.width*(.17+.15*ease((j-4.93)/1.34)))+'px')
      pair.style.setProperty('--bashful',String(ease((j-4.97)/.52)*(1-ease((j-6.03)/.58))))
    }
    return
  }
  for(const [i,bite] of flying.entries()){
    const actor=s.cast[i?'cocoa':'mochi']
    const f=ease((s.cutTime-(i?2.59:2.25))/.88)
    const x=((r.left+r.width*.5-actor.x)*(1-f)+(i?-1:1)*actor.width*.068*f)/Math.max(actor.width,1)
    const y=((r.top+r.height*.5-actor.y)*(1-f)+actor.width*.044*f-Math.sin(Math.PI*f)*r.width*.32)/Math.max(actor.width,1)
    bite.style.transform='translate('+x*100/.365+'%,'+y*100/.365+'%) scale('+f+')'
  }
}
let render
try{render=world(s)}catch(e){console.warn('Using low power artwork',e)}
if(!render)pair.classList.remove('arriving')
else setTimeout(()=>pair.classList.remove('arriving'),1450)
const motion=scrollMotion(),windLayers=[$('.skies'),$('.glints')]
let oldY=scrollY,prev=performance.now(),last=0
window.addEventListener('scroll',paint,{passive:true})
window.addEventListener('resize',paint)
function tick(now){
  requestAnimationFrame(tick)
  if(document.hidden||gallery.open||letter.open||keepsake.open||starNote.open){prev=now;return}
  // Coalesce idle frames before doing layout, rigging or updating the GPU.
  const busy=s.goodnight!=null&&s.goodnight<1||intro<introEnd||opening||leaving||Math.abs(s.walk)>.04||drag||s.elapsed<(s.cheer||0)||
    s.elapsed-s.friends.cue?.at<2.36||s.sceneAge<2.55||s.chapter==='portrait'&&(s.sceneAge<10||roses.flying())||s.chapter==='snapshot'&&(s.camera.prep<3||s.camera.step!=='idle'&&s.camera.t<curtain)||
    s.chapter==='wish'&&(s.elapsed-(s.promiseWave??-10)<1.75||s.elapsed-(s.featherAt??-10)<1.02)||s.chapter==='cake'&&(['assembling','blowing','dragging','cutting'].includes(s.phase)||listening||pressed||s.phase==='served'&&s.shareTime<lastBite)||
    s.chapter==='balloons'&&balloons.busy()
  const y=scrollY,diff=y-oldY,dt=Math.min(.125,Math.max(0,(now-prev)/1000))
  const movement=motion(now,diff,dt)
  s.scrolling=movement.active
  const fullRate=s.scrolling||(!reduced&&busy&&!s.limited)
  s.frameInterval=fullRate?1000/60:reduced?100:s.limited&&!busy?41:32
  if(!fullRate&&!needsScene&&now-prev<s.frameInterval)return
  prev=now;oldY=y
  const moving=needsScene||diff
  if(moving){selectChapter();needsScene=false}
  if(leaving)s.crossing=null
  else if(unlocked&&moving)bridge.measure()
  s.elapsed+=dt
  if(diff)wake(s)
  advancePrint(dt)
  balloons.frame(dt)
  if(diff&&!reduced){
    const wind=Math.sin(y/Math.max(1,innerHeight)*1.71).toFixed(4)
    for(const layer of windLayers)layer.style.setProperty('--wind',wind)
  }
  const charms=s.chapter==='lock'?ease((intro-.8)/1.12)*(1-ease(s.opening/1.4)):0
  s.charmScale=reduced?charms:s.charmScale+(charms-s.charmScale)*Math.min(1,dt*5.5)
  if(!unlocked)advanceLock(dt)
  if(leaving){
    try{stepDive(dt)}catch{finishDive()}
  }
  s.steps+=diff*.035
  s.walk+=(movement.velocity-s.walk)*movement.blend
  // Let the layers land where the visitor can see them.
  if(s.chapter==='cake'){
    const rect=cake.getBoundingClientRect()
    const paused=s.phase==='assembling'&&(rect.top>=innerHeight*.52||rect.top+rect.height*.17<0)
    if(!paused)progressCake(dt)
    const assembling=s.phase==='assembling'&&!reduced
    sound.quietCake(assembling&&s.age>=3.18)
    sound.kindle(assembling&&!paused?s.age-ignition[0]+flight:-1)
    paintCake(s)
    s.lastDepth=s.phase==='dragging'?s.cutTime:0
    if(s.phase==='lit'||s.phase==='blowing'||s.phase==='ready'){
      updateWind(s,dt)
      if(!breath.hidden){
        meter.value=s.air.level
        breath.style.setProperty('--air',s.air.level.toFixed(3))
      }
      breathe(s)
    }
    if(!cake.classList.contains('live'))drawCut(s)
  }
  if(s.albumUnlocked&&(s.chapter==='finale'||s.crossing?.index===scenes.length-2)){
    if(!paused&&!drag&&!hoverPause&&!reduced&&!(cosmos.contains(document.activeElement)&&document.activeElement?.matches(':focus-visible'))){
      const target=hoverPause||s.elapsed<resumeAt?0:1-.77*(s.goodnight||0)
      pace+=(target-pace)*(1-Math.exp(-dt*7))
      orbit+=dt*(inertia+pace*Math.PI/27)
      inertia*=Math.exp(-dt*3.8)
    }
    showOrbit()
  }
  // While the water is fully opaque, let the page's 3D scene rest.
  if(leaving&&!s.goodbye&&!s.overPool&&s.wishTime<arrival-.19)return
  bridge.draw(!!diff)
  performStory(Math.min(.095,(now-last)/1000))
  last=now
  if(!unlocked)morning.paint(reduced?0:s.elapsed,s.opening)
  if(render){
    try{render(reduced?0:s.elapsed,now)}
    catch{
      $('#scene').hidden=true;render=null
      $$('.live,.printed').forEach(x=>x.classList.remove('live','printed'))
    }
  }
  balloons.glow()
}
requestAnimationFrame(tick)

// A halo of little lights in the last chapter.
for(let i=0;i<38;i++){
  const spark=el('i','shine')
  const [x,y]=heartStar(i/38)
  spark.style.setProperty('--left',x+'%')
  spark.style.setProperty('--top',y+'%')
  spark.style.setProperty('--size',(i%4===0?12:5+i%4)+'px')
  spark.style.setProperty('--delay',(-i*.44)+'s')
  halo.append(spark)
}

// Form the finale's heart in the same plane as the dimensional jewel.
function constellation(){
  const box=halo
  box.querySelectorAll('.heart-dust').forEach(node=>node.remove())
  for(let j=0;j<96;j++){
    const a=2*Math.PI*j/96
    const [x,y]=heartStar(j/96)
    const sparkle=el('i','heart-dust')
    sparkle.style.left =x+'%'
    sparkle.style.top =y+'%'
    box.append(sparkle)
    const start=(90+Math.random()*210)
    const drift=Math.round(start*Math.cos(a))
    const rise=Math.round(start*Math.sin(a))
    anim(sparkle,[
      {translate:drift+'px '+rise+'px',opacity:0,scale:'.4'},
      {opacity:1,offset:.32},
      {translate:'0px 0px',offset:.61,scale:'1.3'},
      {opacity:1,offset:.78},
      {translate:'0px 0px',opacity:0,scale:'0'}
    ],1820+Math.random()*380,'cubic-bezier(.25,.52,.45,1)').onfinish=()=>sparkle.remove()
  }
}

$('#slowStart')?.remove()
