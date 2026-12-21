import {curtain} from './photography.js'
import {lockPresentation,edits,introEnd,travelEnd} from './lock.js'
import {memory,wake,touchBear,notice} from './personality.js'
import {nearFlames,nearestMemory} from './layout.js'
import {installCamera,zoomGallery} from './camera.js'
import {dialogue} from './dialogue.js'
import {choreography,ease} from './acting.js'
import {crossings} from './bridges.js'
import {garden} from './portrait.js'
import {orbitPoint,fan,orbitThread} from './orbit.js'
import {pool,letterPath,impact,arrival,duration} from './pool.js'
import {asset} from './resource.js'
import {delays} from './flight.js'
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
  target.scrollIntoView({behavior:reduced?'instant':'smooth',block:'center'})
}
const s={friends:memory(),reduced,flightStart:null,popAt:[],chapter:'lock',elapsed:0,opening:0,px:0,py:0,cheer:0,walk:0,steps:0,age:0,phase:'idle',cutTime:0,blowTime:0,wishTime:0,charmScale:reduced?1:0}
const body=document.body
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
s.limited=!!navigator.connection?.saveData||navigator.deviceMemory<=4||navigator.hardwareConcurrency<=4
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
  discoveries.add(id)
  button.dataset.found='yes'
  button.setAttribute('aria-label','Read your golden star again')
  $('#reason').textContent=words
  $('#starTrail').textContent='★'.repeat(discoveries.size)+'☆'.repeat(5-discoveries.size)
  $('#starCount').textContent=discoveries.size+' of 5 stars found'
  speech.close()
  starNote.showModal();starNote.scrollTop=0
  sound.fx('sparkle');s.pulse(12)
}
$('#gardenStar').onclick=e=>discover(e.currentTarget,'garden',birthday.gardenReason)
castButtons.forEach((bear,i)=>{
  bear.onclick=()=>{
    if(opening||leaving)return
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
  if(opening){finishLock();return}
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
function finishLock(){
    if(!opening)return
    $('#flatKey').hidden=$('#threshold').hidden=$('#skipIntro').hidden=true
    s.key=null
    morning.dispose()
    if(reduced){
      s.unlockFlight=false
      sound.fx('unlock')
    }
    $('#story').hidden=false
    $('#lock').hidden=true
    body.classList.remove('locked','opening')
    $('#flare').style.opacity='0'
    opening=false;unlocked=true;nav.hidden=false;needsScene=true
    s.opening=0;s.cheer=0
    selectChapter('portrait')
    window.scrollTo({top:0,behavior:'instant'})
    $('#portrait h2').focus({preventScroll:true})
    anim($('.portrait'),[{scale:'.5',opacity:0},{scale:'1',opacity:1}],1260)
    particles($('.portrait'),32,'petal')
}
$('.copy').textContent=birthday.portraitMessage
function photo(i){
  const img=el('img')
  img.alt='Birthday memory '+(i+1)
  const path=birthday.photos[i][0]
  img.src=path.startsWith('blob:')?path:asset('photos/'+path)
  img.decoding='async'
  return img
}
const charm=el('img');charm.src=asset('stills/heart.webp');charm.alt=''
function preparePortrait(){
  if(!$('.portrait img'))$('.portrait').append(photo(0),charm)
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
const popped=new Set()
function latex(button,color){
  const {x,y}=point(button)
  const dist=button.offsetWidth*.44
  for(let i=0;i<12;i++){
    const a=Math.PI*i/6
    const dx=dist*Math.cos(a),dy=dist*Math.sin(a)
    const piece=el('div','particle latex')
    Object.assign(piece.style,{left:x+dx+'px',top:y+dy+'px',background:'linear-gradient(100deg,#fff4,'+color+' 62%)',rotate:(a+Math.PI/2)+'rad'})
    body.append(piece)
    anim(piece,[{transform:'translate(0,0) scale(1)'},{translate:dx*.85+'px '+dy*.85+'px',scale:'.55',offset:.3},{translate:dx*1.24+'px '+(dy*1.24+120)+'px',scale:'.12',rotate:'2turn',opacity:0}],640+Math.random()*310).onfinish=()=>piece.remove()
  }
}
function showWish(i){
  initials.forEach((btn,j)=>btn.setAttribute('aria-pressed',String(i===j)))

  $('.current-wish').textContent=birthday.wishes[i]
  anim($('.current-wish'),[{opacity:0,transform:'perspective(300px) rotateX(-70deg)'},{opacity:1,transform:'none'}],640)
}
const initials=birthday.wishes.map((wish,i)=>{
  const b=el('button');b.disabled=true
  b.setAttribute('aria-label','Read wish '+(i+1))
  b.onclick=()=>showWish(i)
  $('.initials').append(b)
  return b
})
const bunch=$('.bunch'),balls=$$('.ball'),hint=$('#hint'),ending=$('.afterglow')
const defaultHint=hint.textContent
let round=0
function launch(){
  round++
  $('#balloons .next span').textContent='Skip to the cake'
  s.flightStart=s.elapsed
  s.popAt=[];s.popTime=-99
  popped.clear()
  hint.textContent=defaultHint
  ending.hidden=true
  $('.current-wish').textContent=''
  $$('.fireflies i').forEach(x=>x.classList.remove('saved'))
  initials.forEach(b=>{b.disabled=true;b.textContent='';b.removeAttribute('aria-pressed')})
  bunch.classList.remove('risen','empty')
  balls.forEach((button,i)=>{
    button.disabled=false
    button.style.setProperty('--delay',delays[i]+'s')
    button.style.removeProperty('--hit')
    button.bubble=null
    button.classList.remove('burst','pinched')
  })
  void bunch.offsetWidth
  bunch.classList.add('risen')
}
$('#againBalloons').onclick=()=>{
  launch()
  balls[0].focus({preventScroll:true})
}
balls.forEach((button,i)=>{
  button.onclick=()=>{
    if(popped.has(i)||s.flightStart===null)return
    popped.add(i)
    s.pulse(11)
    const n=round
    const color=['#ff6594','#b789fe','#ffc236','#64ddd4'][i]
    s.popAt[i]=s.popTime=s.elapsed
    s.cheer=s.elapsed+.9
    button.disabled=true
    button.classList.add('pinched')
    const last=popped.size===4
    $$('.fireflies i')[i].classList.add('saved')
    initials[i].disabled=false
    initials[i].textContent=birthday.wishes[i][0]
    anim(initials[i],[{scale:'.2',opacity:0},{scale:'.22',opacity:0,offset:.42},{scale:'1.17',opacity:1,offset:.8},{scale:'1',opacity:1}],900)
    showWish(i)
    later(()=>{
      if(n!==round||s.chapter!=='balloons')return
      sound.fx('pop',.91+.06*i)
      particles(button,21,'burst',color)
      flyStar(button,initials[i],540)
      if(!reduced&&!button.querySelector('span').classList.contains('live'))latex(button,color)
    },124)
    later(()=>{
      if(n!==round)return
      button.classList.add('burst')
      if(!last)return
      bunch.classList.add('empty')
      $('#balloons .next span').textContent='On to the cake'
      ending.hidden=false
      hint.textContent='Four wishes, one word. Tap a letter to read it again.'
      if(s.chapter==='balloons'){
        sound.fx('sparkle');particles($('.initials'),30,'petal')
        s.cheer=s.elapsed+1.85
      }
    },925)
  }
})
const cake=$('.cake'),mic=$('#mic'),tap=$('#tap'),cut=$('#cut'),status=$('#cakeText')
// A second version of the same choreography for browsers with WebGL disabled.
const layers=el('div','baked')
layers.setAttribute('aria-hidden','true')
for(const part of ['plate','base','filling1','middle','filling2','top','wicks','knife']){
  layers.append(el('i','part '+part))
}
cake.prepend(layers)
const wicks=Array.from({length:4},(_,i)=>flamePosition(i))
const flames=wicks.map(([x,y],i)=>{
  const f=el('i','fire')
  f.style.setProperty('--x',x+'%');f.style.setProperty('--y',y+'%')
  f.style.animationDelay=(-i*.13)+'s'
  $('#flames').append(f);return f
})
let cancelListening, listening=false, disableMic=false, announced=false
function releaseMic(){
  cancelListening?.()
  cancelListening=null;listening=false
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
  if(p==='ready'){s.trayAt??=s.elapsed;cake.style.setProperty('--progress','0%')}
  $('#replayCake').hidden=p!=='served'
  $('#cake h2').textContent=p==='served'?'The first slice is yours':['ready','cutting','dragging'].includes(p)?'Time to cut the cake':'Make a wish'
  status.textContent=({
    assembling:'A little something sweet for you…',
    lit:disableMic?'Tap a flame or use the button below.':'Use your mic to blow, or swipe across the flames.',
    blowing:'May it come true, Bhargavi.',
    ready:'Swipe down through the cake to cut your slice.',
    dragging:'A little further…',
    cutting:'Just a little more…',
    served:'Happy birthday, Bhargavi. You get the first bite, always.'
  })[p]

}
function startCake(){
  releaseMic()
  s.age=0;s.trayAt=null;s.cutTime=s.blowTime=0;announced=false;pressed=null
  flames.forEach(f=>f.classList.remove('ignited'))
  phase('assembling')

}
function blow(){
  if(s.phase!=='lit')return
  releaseMic()
  phase('blowing')
  s.blowTime=0
  s.pulse(8)
  sound.fx('puff')
  flames.forEach((f,i)=>{
    const extinguish=()=>{
      f.classList.remove('ignited');particles(f,6,'smoke')
      anim(f,[{opacity:1,transform:'rotate(0)'},{opacity:.7,transform:'skewX(-34deg) scaleY(.78)'},{opacity:0,transform:'skewX(-50deg) scaleY(.08)'}],245)
    }
    later(extinguish,i*74)
  })
  s.cheer=s.elapsed+1.72
}
mic.onclick=()=>{
  if(listening){releaseMic();phase('lit');return}
  listening=true;status.textContent='Allow your mic for this wish, or tap below.'
  mic.querySelector('span').textContent='Cancel mic'
  cancelListening=sound.listen({
    ready(){
      mic.querySelector('span').textContent='Listening · stop'
      status.textContent='Take a breath, then gently blow towards your phone.'
    },
    blown:blow,
    failed(){
      releaseMic();disableMic=true;phase('lit')
      status.textContent='Mic unavailable. Tap a flame or use the button below.'
      tap.focus({preventScroll:true})
    }
  })
}
let pressed
function releaseKnife(){
  pressed=null
  if(s.phase==='dragging'){
    s.cutTime=0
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
tap.onclick=blow
cut.onclick=e=>{if(e.detail===0)cutCake()}
$('#replayCake').onclick=startCake
cake.onpointerdown=e=>{
  if(e.isPrimary===false||e.button>0||!['lit','ready'].includes(s.phase))return
  const area=cake.getBoundingClientRect(),size=Math.max(1,area.width)
  const u=(e.clientX-area.left)/size,v=(e.clientY-area.top)/size
  if(s.phase==='lit'&&!nearFlames(u,v,size,wicks))return
  if(s.phase==='ready'&&(u<.145||u>.855||v<.06||v>.78))return
  pressed={x:e.clientX,y:e.clientY,id:e.pointerId,length:Math.max(45,size*.225)}
  cake.setPointerCapture?.(e.pointerId)
}
cake.onpointermove=e=>{
  if(!pressed||e.pointerId!==pressed.id)return
  const dx=e.clientX-pressed.x,dy=e.clientY-pressed.y
  if(s.phase==='lit'){
    if(Math.abs(dy)>20&&Math.abs(dy)>Math.abs(dx)){releaseKnife();return}
    if(Math.abs(dx)>30&&Math.abs(dx)>Math.abs(dy)*1.3){blow();pressed=null}
    return
  }
  if(s.phase==='ready'&&dy>6)phase('dragging')
  if(s.phase==='dragging'){
    const filled=clamp(dy/pressed.length)
    s.cutTime=.404*filled
    cake.style.setProperty('--progress',filled*100+'%')
    if(filled>=1&&Math.abs(dx)<dy*1.55)cutCake()
  }
}
cake.onpointercancel=cake.onlostpointercapture=releaseKnife
cake.onpointerup=e=>{
  if(!pressed||pressed.id!==e.pointerId)return
  if(s.phase==='lit'&&Math.hypot(e.clientX-pressed.x,e.clientY-pressed.y)<=12)blow()
  else cake.onpointermove(e)
  releaseKnife()
}
function progressCake(dt){
  const prev=s.age
  s.age+=dt
  if(s.phase==='assembling'){
    if(reduced)s.age=5.55
    for(const time of [.91,1.895,2.88])if(prev<time&&s.age>=time&&!reduced)sound.fx('thump')
    if(s.age>3.9&&!announced){
      announced=true;status.textContent='Four little lights, just for you.'
      sound.fx('fire')
      flames.forEach((f,i)=>flyStar($$('.fireflies i')[i],f,590,i*155))
    }
    flames.forEach((f,i)=>{if(s.age>=4.49+i*.155)f.classList.add('ignited')})
    if(s.age>=5.24)phase('lit')
  }else if(s.phase==='blowing'){
    s.blowTime+=dt
    if(s.blowTime>=1.44||reduced){phase('ready');sound.fx('chime')}
  }else if(s.phase==='cutting'){
    s.cutTime+=dt
    if(s.cutTime>=3.53||reduced){
      s.cutTime=3.65
      phase('served');particles(cake,35,'petal')
      sound.fx('sparkle');s.cheer=s.elapsed+2

    }
  }
}
// A single clock keeps the 3D seal, water contact, spray and final
// constellation aligned. A skip may finish the shot at any frame.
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
  if(photos.length>1)$('#another').textContent='Print another'
  for(const [i,button] of photos.entries())button.append(photo(i))
  if(reduced)return
  const heart=$('.crystal')
  anim(heart,[{scale:'.01'},{scale:'.01',offset:.28},{scale:'1.08',offset:.88},{scale:'1'}],1550,'ease-in-out')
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
function startDive(scrolling=false){
  if(leaving)return
  document.activeElement?.blur()
  if(!scrolling)$('#wish textarea').value=''
  speech.close()
  leaving=true
  scrollingIn=scrolling
  landed=false;revealed=false
  s.wishTime=0;s.goodbye=scrolling?0:1.06+Math.max(0,1.59-(s.sceneAge??0));s.farewell=0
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
    passage.start()
    stepDive(0)
    endCue=sound.dive()
  }catch{finishDive()}
}
function stepDive(dt){
  if(s.goodbye>0){
    s.goodbye=Math.max(0,s.goodbye-dt)
    s.farewell=ease(1-s.goodbye/1.06)
    if(!s.goodbye)runPool()
    return
  }
  s.wishTime+=dt
  const t=s.wishTime
  if(t<impact){
    s.letterPose=letterPath(t,envelope.getBoundingClientRect(),innerWidth,innerHeight,scrollingIn)
  }else if(s.overPool){
    s.overPool=false;s.letterPose=null;body.classList.remove('over-pool')
  }
  if(t>=3.92)land()
  if(t>=arrival)reveal()
  if(t>=duration){finishDive();return}
  passage.paint(t,s.letterPose)
}
$('#wish [data-next]').onclick=$('#sendWish').onclick=()=>startDive()
skipDive.onclick=finishDive
document.addEventListener('keydown',event=>{
  if(leaving&&event.key==='Escape'){event.preventDefault();finishDive()}
})
const halo=$('#halo'),thread=$('#halo path')
let threadSize='',pace=1
const gallery=$('#gallery'),letter=$('#letter'),cosmos=$('#cosmos')
let index=0,orbit=0,firstArrival=true,browse=false
const photos=birthday.photos.map((entry,i)=>{
  const b=el('button','memory')
  b.setAttribute('aria-label','Open memory '+(i+1))
  b.onclick=()=>{if(s.albumUnlocked)openPhoto(i,true)}
  cosmos.append(b)
  return b
})
let drag=null,inertia=0,suppressPhoto=false
cosmos.onpointerdown=e=>{
  if(e.button!==0||e.isPrimary===false||drag)return
  hoverPause=false;inertia=0
  drag={id:e.pointerId,time:e.timeStamp,x:e.clientX,y:e.clientY,start:e.clientX,active:false}
  suppressPhoto=false
}
cosmos.onpointermove=e=>{
  if(!drag){hoverPause=e.pointerType==='mouse';return}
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
cosmos.onpointerup=cosmos.onpointercancel=e=>{
  if(!drag||e.pointerId!==drag.id)return
  if(e.type==='pointercancel'||e.timeStamp-drag?.time>95||reduced)inertia=0
  drag=null
  setTimeout(()=>suppressPhoto=false,225)
}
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
    threadSize=w+'x'+h
    thread.setAttribute('d',orbitThread(w,h))
  }
  const age=s.reduced||s.photoArrival==null?10:s.elapsed-s.photoArrival
  thread.style.strokeDashoffset=String(1-ease(age/1.66))
  photos.forEach((photo,i)=>{
    const pose=fan(i,photos.length,age,orbit)
    const point=orbitPoint(pose.a,w,h)
    point.scale*=pose.scale
    photo.orbit=point
    photo.style.transform='translate(-50%,-50%) translate('+point.x+'px,'+point.y+'px) rotate('+point.angle+'rad) scale('+point.scale+')'
    photo.style.zIndex=String(301+Math.round(230*point.z))
    photo.style.setProperty('--light',point.light.toFixed(3))
  })
}
cosmos.onpointerleave=()=>{
  hoverPause=false
  if(!drag?.active)drag=null
}
function turnPage(delta){
  if(browse&&gallery.open)openPhoto(index+delta,true)
}
function openPhoto(i,album=false,label=''){
  browse=!!(album&&s.albumUnlocked&&photos.length>1)
  $('.prev').hidden=$('.forward').hidden=$('#gallery .count').hidden=!browse
  gallery.setAttribute('aria-label',browse?'Birthday memories':'Your birthday photo')
  index=(i+photos.length)%photos.length
  $('#gallery img').replaceWith(photo(index))
  resetZoom()
  $('#gallery p').textContent=label||birthday.photos[index][1]
  $('#gallery .count').textContent=(index+1)+' / '+photos.length
  $('#gallery .card-feedback').textContent=''
  if(!gallery.open)gallery.showModal()
  sound.fx('chime',1.13)
}

$('.save-photo').onclick=()=>card($('#gallery img').src,birthday.photos[index][1],birthday.signature,$('#gallery .card-feedback'))
$('#card').onclick=()=>card($('.portrait img').src,birthday.photos[0][1],birthday.signature,$('#letter .card-feedback'))
$('.prev').onclick=()=>turnPage(-1)
$('.forward').onclick=()=>turnPage(1)
const resetZoom=zoomGallery(gallery,turnPage)
gallery.onkeydown=e=>{if(e.key==='ArrowLeft')turnPage(-1);if(e.key==='ArrowRight')turnPage(1)}
for(const line of birthday.letter)$('.writing').append(el('p','',line))
$('.signature').textContent=birthday.signature
$('.crystal').onclick=$('#letterBtn').onclick=()=>{
  sound.fx('sparkle');letter.showModal();letter.scrollTop=0
}
let voice
if(birthday.voiceNote){
  voice=new Audio()
  voice.preload='none';voice.src=asset(birthday.voiceNote)
  $('#voice').hidden=false
  voice.onplay=()=>{sound.duck(true);$('#voice').textContent='Pause voice note'}
  voice.onpause=()=>{sound.duck(false);$('#voice').textContent='Listen to my message'}
  $('#voice').onclick=()=>voice.paused?voice.play():voice.pause()
  letter.onclose=()=>voice.pause()
}
$$('dialog').forEach(d=>{
  d.querySelector('.close').onclick=()=>d.close()
  d.onclick=e=>{
    if(e.target!==d)return
    const r=d.getBoundingClientRect()
    if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()
  }
})
$('.closeLetter').onclick=()=>letter.close()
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
  s.chapter=name
  if(backgrounds[name])$(backgrounds[name]).classList.add('loaded')
  dots.forEach((b,j)=>b.setAttribute('aria-current',scenes[j]===name))
  sound.chapter(name)
  body.classList.toggle('night-mode',name==='finale')
  body.classList.toggle('dusk',name==='wish')
  body.classList.toggle('twilight',name==='cake')
  body.dataset.chapter=name
  if(name==='balloons'&&s.flightStart===null)launch()
  if(name==='portrait'&&!reduced)particles($('#butterfly'),15,'petal')
  if(name==='cake'&&s.phase==='idle')startCake()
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
const perform=choreography(s,castButtons,{pair,garden:$('#gardenStage'),booth:$('.booth'),photoStage:$('#photoStage'),print:$('#pocketPrint'),secret:$('#secret'),embrace:$('#embrace'),lock:$('.lock'),cake})
const flying=castButtons.map(b=>{
  const saucer=el('span','saucer')
  const bite=el('span','tiny-slice')
  b.append(saucer,bite,el('i','bear-target'))
  if(b.dataset.art==='cocoa')b.append(el('i','icing-dot'))
  return bite
})
function performStory(dt){
  perform(dt)
  speech.frame()
  roses.frame(dt)
  if(['wish','finale'].includes(s.chapter)){
    const c=s.cast.mochi
    pair.style.setProperty('--lovers',(c.y-c.width*.41)+'px')
  }
  if(s.chapter!=='cake')return
  const r=cake.getBoundingClientRect()
  const fly=ease((s.cutTime-1.87)/1.03)
  cake.style.setProperty('--serve',String(fly))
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
let oldY=scrollY,prev=performance.now(),last=0
window.addEventListener('scroll',paint,{passive:true})
window.addEventListener('resize',paint)
function tick(now){
  requestAnimationFrame(tick)
  if(document.hidden||gallery.open||letter.open||keepsake.open||starNote.open){prev=now;return}
  // Coalesce idle frames before doing layout, rigging or updating the GPU.
  const busy=intro<introEnd||opening||leaving||Math.abs(s.walk)>.04||drag||s.elapsed<(s.cheer||0)||
    s.elapsed-s.friends.cue?.at<2.36||s.sceneAge<2.55||s.chapter==='portrait'&&(s.sceneAge<10||roses.flying())||s.chapter==='snapshot'&&(s.camera.prep<3||s.camera.step!=='idle'&&s.camera.t<curtain)||
    s.chapter==='cake'&&['assembling','blowing','dragging','cutting'].includes(s.phase)||
    s.chapter==='balloons'&&(s.elapsed-s.flightStart<3.9||s.elapsed-s.popTime<1.2)
  s.frameInterval=reduced?100:busy&&!s.limited?15.8:s.limited&&!busy?41:32
  if(!needsScene&&scrollY===oldY&&now-prev<s.frameInterval)return
  const diff=scrollY-oldY,dt=Math.min(.125,Math.max(0,(now-prev)/1000))
  prev=now;oldY=scrollY
  const moving=needsScene||diff
  if(moving){selectChapter();needsScene=false}
  if(leaving)s.crossing=null
  else if(unlocked&&moving)bridge.measure()
  s.elapsed+=dt
  if(diff)wake(s)
  advancePrint(dt)
  if(diff&&!reduced)body.style.setProperty('--wind',String(Math.sin(scrollY/Math.max(1,innerHeight)*1.71)))
  const charms=s.chapter==='lock'?ease((intro-.8)/1.12)*(1-ease(s.opening/1.4)):0
  s.charmScale=reduced?charms:s.charmScale+(charms-s.charmScale)*Math.min(1,dt*5.5)
  if(!unlocked)advanceLock(dt)
  if(leaving){
    try{stepDive(dt)}catch{finishDive()}
  }
  s.steps+=diff*.035
  s.walk+=(Math.sign(diff)*clamp(Math.abs(diff)*.18)-s.walk)*Math.min(1,dt*13)
  // Let the layers land where the visitor can see them.
  if(s.phase==='assembling'){
    const pause=s.chapter!=='cake'||cake.getBoundingClientRect().top>=innerHeight*.52
    layers.classList.toggle('paused',pause)
    if(!pause)progressCake(dt)
  }else if(s.chapter==='cake')progressCake(dt)
  if(s.chapter==='cake'&&!cake.classList.contains('live')&&['dragging','cutting'].includes(s.phase)){
    const depth=s.cutTime/.81
    layers.style.setProperty('--press',Math.abs(Math.sin(depth*Math.PI))*29+'%')
    layers.style.setProperty('--angle',depth>1?'20deg':'0deg')
    layers.style.setProperty('--knife-opacity',depth>2?'0':'1')
  }
  if(s.albumUnlocked&&(s.chapter==='finale'||s.crossing?.index===scenes.length-2)){
    if(!drag&&!reduced&&!(cosmos.contains(document.activeElement)&&document.activeElement?.matches(':focus-visible'))){
      const target=hoverPause?.27:1
      pace+=(target-pace)*(1-Math.exp(-dt*7))
      orbit+=dt*(inertia+pace*Math.PI/20)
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
}
requestAnimationFrame(tick)

// A halo of little lights in the last chapter.
for(let i=0;i<38;i++){
  const spark=el('i','shine')
  const a=i*2.4,r=.177+.18*((i*23%38)/38)
  spark.style.setProperty('--left',(50+Math.sin(a)*r*100)+'%')
  spark.style.setProperty('--top',(50+Math.cos(a)*r*90)+'%')
  spark.style.setProperty('--size',(3+i%8)+'px')
  spark.style.setProperty('--delay',(-i*.44)+'s')
  halo.append(spark)
}

// Form the finale's heart in the same plane as the dimensional jewel.
function constellation(){
  const box=halo
  const ratio=box.offsetWidth/Math.max(box.offsetHeight,1)
  for(let j=0;j<96;j++){
    const a=2*Math.PI*j/96
    const x=16*Math.sin(a)**3
    const y=-13*Math.cos(a)+5*Math.cos(2*a)+2*Math.cos(3*a)+Math.cos(4*a)
    const sparkle=el('i','heart-dust')
    sparkle.style.left=(50+x*.95)+'%'
    sparkle.style.top=(50+(y-2)*.95*ratio)+'%'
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
