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
const go=id=>$('#'+id).scrollIntoView({behavior:reduced?'instant':'smooth',block:'start'})
const s={reduced,flightStart:null,popAt:[],chapter:'lock',elapsed:0,opening:0,px:0,py:0,cheer:0,waves:{},walk:0,steps:0,age:0,phase:'idle',cutTime:0,blowTime:0,wishTime:0,charmScale:1}
const body=document.body
if(new URLSearchParams(window.location.search).has('draft')){
  const back=el('a','draft','Edit draft')
  back.href='personalise.html';$('header').append(back)
}
const scenes=['portrait','balloons','cake','wish','finale']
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
  for(let i=0;i<98;i++){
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
let speechTimeout
function say(message,right=false){
  clearTimeout(speechTimeout)
  const note=$('.speech');note.classList.toggle('right',right);note.textContent=message
  speechTimeout=setTimeout(()=>note.textContent='',2850)
}
let taps=[0,0]
$('#butterfly').onclick=()=>{
  const x=$('#butterfly'),w=$('.portrait').offsetWidth
  const curve=[[0,0],[-.3,-.23],[-.76,-.14],[-1.06,.27],[-.81,.85],[-.3,.98],[.18,.58],[0,0]]
  anim(x,curve.map(([a,b])=>({translate:(a*w)+'px '+(b*w)+'px'})),2850,'ease-in-out')
  particles(x,10,'petal');sound.fx('sparkle')
  say('Look who came to wish you!')
}
$$('.bear').forEach((bear,i)=>{
  const lines=i?['I’m Cocoa!','Did someone say cake?','I saved you a slice.','Okay, one tiny bite…','He really loves you, you know? ♡']:['Hi, I’m Mochi!','You’re my favourite human.','A bear hug for you!','Make a wish, birthday girl.']
  bear.onclick=()=>{
    say(lines[taps[i]++%lines.length],!!i)
    s.waves[bear.dataset.art]=s.elapsed+1.55
    particles(bear,9);sound.fx('chime',i?.92:1.1)
    anim(bear,[{translate:'0 0'},{translate:'0 -9px'},{translate:'0 0'}],560)
  }
})
// One native field keeps numeric keyboards, pasting and accessibility predictable.
function updateDigits(){
  year.value=year.value.replace(/[^0-9]/g,'').slice(0,4)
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
year.onfocus=()=>{
  if(!reduced&&window.visualViewport&&innerWidth<650){
    setTimeout(()=>{if(document.activeElement===year&&visualViewport.height<innerHeight*.75)year.scrollIntoView({block:'center',behavior:'smooth'})},340)
  }
}
$('form').onsubmit=e=>{
  e.preventDefault()
  if(opening)return
  const val=year.value
  if(!/^\d{4}$/.test(val)||+val<1900||+val>new Date().getFullYear()||birthday.birthYear!=null&&String(birthday.birthYear)!==val){
    year.focus()
    $('#error').textContent=val.length!==4?'Enter all four digits.':'That year didn’t fit. Try again?'
    year.setAttribute('aria-invalid','true')
    if(val.length===4)year.select()
    anim($('.digits'),[0,-9,8,-6,4,0].map(x=>({transform:'translateX('+x+'px)'})),390)
    s.waves.mochi=s.elapsed+1
    return
  }
  if(!forcedMute&&$('.audio').getAttribute('aria-pressed')!=='true')sound.setSound(true)
  year.blur();opening=true;$('.unlock').disabled=true
  s.cheer=s.elapsed+2.2
  body.classList.add('opening')
  sound.fx('unlock')
  later(()=>{particles($('.lock'),48,'petal');sound.fx('sparkle')},620)
  later(()=>{$('#flare').style.opacity='1'},1360)
  later(()=>{
    $('#story').hidden=false
    $('#lock').hidden=true
    body.classList.remove('locked','opening')
    $('#flare').style.opacity='0'
    opening=false;unlocked=true;nav.hidden=false;needsScene=true
    s.opening=0;s.cheer=s.elapsed+1.15
    window.scrollTo({top:0,behavior:'instant'})
    $('#portrait h2').focus({preventScroll:true})
    $('#portrait h2').animate([{clipPath:'inset(0 100% -30% 0)'},{clipPath:'inset(0 0 -30% 0)'}],{duration:reduced?1:1740,easing:'ease-out'})
    anim($('.portrait'),[{scale:'.5',opacity:0},{scale:'1',opacity:1}],1260)
    particles($('.portrait'),32,'petal')
  },2070)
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
$('.portrait').append(photo(0),charm)
$('.portrait').onclick=()=>{particles($('.portrait'),17,'petal');openPhoto(0)}
const dots=scenes.map((id,i)=>{
  let btn=el('button')
  btn.setAttribute('aria-label',['Birthday portrait','Four wishes','Birthday cake','Secret wish','Your universe'][i])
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
  s.flightStart=s.elapsed
  s.popAt=[]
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
    const n=round
    const color=['#ff6594','#b789fe','#ffc236','#64ddd4'][i]
    s.popAt[i]=s.elapsed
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
const flames=Array.from({length:4},(_,i)=>{
  const f=el('i','fire'),[x,y]=flamePosition(i)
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
  $('#skip').hidden=p==='served'
  $('#replayCake').hidden=p!=='served'
  $('#cake h2').textContent=p==='served'?'The first slice is yours':['ready','cutting','dragging'].includes(p)?'Time to cut the cake':'Make a wish'
  status.textContent=({
    assembling:'A little something sweet for you…',
    lit:disableMic?'Tap or swipe across the cake to blow out the candles.':'Use your mic to blow, or swipe across the flames.',
    blowing:'May it come true, Bhargavi.',
    ready:'Drag down through the cake, or tap to cut a slice.',
    dragging:'A little further…',
    cutting:'Just a little more…',
    served:'Happy birthday, beautiful. I’m stealing one little bite!'
  })[p]
  if(p==='served')cake.style.setProperty('--still','url('+asset('stills/cake-slice.webp')+')')
}
function startCake(){
  releaseMic()
  s.age=0;s.cutTime=s.blowTime=0;announced=false
  flames.forEach(f=>f.classList.remove('ignited'))
  phase('assembling')

}
function blow(){
  if(s.phase!=='lit')return
  releaseMic()
  phase('blowing')
  s.blowTime=0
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
      status.textContent='Mic unavailable. Tap below or swipe across the cake.'
      tap.focus({preventScroll:true})
    }
  })
}
function cutCake(){
  if(!['ready','dragging'].includes(s.phase))return
  if(s.phase==='ready'){s.cutTime=0;sound.fx('cut')}
  phase('cutting')
}
tap.onclick=blow
cut.onclick=cutCake
$('#replayCake').onclick=startCake
let pressed
cake.onpointerdown=e=>{pressed={x:e.clientX,y:e.clientY};if(s.phase==='ready')cake.setPointerCapture(e.pointerId)}
cake.onpointermove=e=>{
  if(!pressed)return
  const dist=Math.hypot(e.clientX-pressed.x,e.clientY-pressed.y)
  if(s.phase==='lit'&&dist>38){blow();pressed=null;return}
  if(s.phase==='ready'&&dist>7){
    phase('dragging');sound.fx('cut')
  }
  if(s.phase==='dragging'){
    s.cutTime=Math.max(.035,Math.min(.5,dist/(Math.max(1,cake.offsetWidth||cake.getBoundingClientRect().width)*.67)))
    if(s.cutTime>=.49){cutCake();pressed=null}
  }
}
cake.onpointercancel=()=>{pressed=null;if(s.phase==='dragging')cutCake()}
cake.onpointerup=()=>{if(pressed){if(s.phase==='lit')blow();else if(['ready','dragging'].includes(s.phase))cutCake()}pressed=null}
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
    if(s.cutTime>=2.55||reduced){
      phase('served');particles(cake,35,'petal')
      sound.fx('sparkle');s.cheer=s.elapsed+2
      say('Just one bite?',true)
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
  if(reduced)return
  const heart=$('.crystal')
  anim(heart,[{scale:'.01'},{scale:'.01',offset:.28},{scale:'1.08',offset:.88},{scale:'1'}],1550,'ease-in-out')
  constellation()
  photos.forEach((photo,i)=>{
    anim(photo,[{opacity:0,scale:'.16'},{opacity:0,scale:'.2',offset:.2+i*.024},{opacity:1,scale:'1'}],1440,'ease-in-out')
  })
}
function land(){
  if(landed)return
  landed=true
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
  s.letterPose=null;s.wishTime=0;s.overPool=false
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
  leaving=true
  scrollingIn=scrolling
  landed=false;revealed=false
  s.wishTime=0
  if(reduced){finishDive();return}
  document.documentElement.classList.add('in-dive')
  below.forEach(node=>node.inert=true)
  skipDive.hidden=false
  skipDive.focus({preventScroll:true})
  body.classList.add('over-pool')
  s.overPool=true
  try{
    passage.start()
    stepDive(0)
    endCue=sound.dive()
  }catch{finishDive()}
}
function stepDive(dt){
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
const gallery=$('#gallery'),letter=$('#letter'),cosmos=$('#cosmos')
let index=0,orbit=0,firstArrival=true
const photos=birthday.photos.map((entry,i)=>{
  const b=el('button','memory')
  b.setAttribute('aria-label','Open memory '+(i+1))
  b.onclick=()=>openPhoto(i)
  const image=photo(i);image.loading='lazy'
  b.append(image);cosmos.append(b)
  return b
})
let drag=null,inertia=0,suppressPhoto=false
cosmos.onpointerdown=e=>{
  if(e.button!==0)return
  drag={x:e.clientX,y:e.clientY,start:e.clientX,active:false}
  suppressPhoto=false
}
cosmos.onpointermove=e=>{
  if(!drag)return
  const dx=e.clientX-drag.x
  if(!drag.active&&Math.abs(e.clientY-drag.y)>Math.abs(e.clientX-drag.start)+6){drag=null;return}
  if(!drag.active&&Math.abs(e.clientX-drag.start)>9){
    drag.active=true
    cosmos.setPointerCapture(e.pointerId)
  }
  if(drag.active){
    suppressPhoto=true
    inertia=clamp(Math.abs(dx)*.022)*Math.sign(dx)*-2
    orbit-=dx/cosmos.offsetWidth*4.6
    drag.x=e.clientX
  }
}
cosmos.onpointerup=cosmos.onpointercancel=()=>{
  drag=null
  setTimeout(()=>suppressPhoto=false,225)
}
cosmos.addEventListener('click',e=>{
  if(suppressPhoto&&e.detail){e.preventDefault();e.stopPropagation()}
},true)
function showOrbit(){
  const w=cosmos.offsetWidth,h=cosmos.offsetHeight
  photos.forEach((photo,i)=>{
    const a=orbit+2*Math.PI*i/photos.length
    const dx=.39*w*Math.cos(a),dy=.357*h*Math.sin(a)
    const size=.831+.14*Math.sin(a)+.06*Math.cos(2*a)
    photo.style.transform='translate(-50%,-50%) translate('+dx+'px,'+dy+'px) rotate('+(Math.cos(a)*11)+'deg) scale('+size+')'
    photo.style.zIndex=Math.sin(a)>0?3:1
  })
}
cosmos.onpointerenter=e=>{if(e.pointerType==='mouse')hoverPause=true}
cosmos.onpointerleave=()=>hoverPause=false
function openPhoto(i){
  index=(i+photos.length)%photos.length
  $('#gallery img').replaceWith(photo(index))
  $('#gallery p').textContent=birthday.photos[index][1]
  $('#gallery .count').textContent=(index+1)+' / '+photos.length
  $('#gallery .card-feedback').textContent=''
  if(!gallery.open)gallery.showModal()
  sound.fx('chime',1.13)
}
if(photos.length===1){
  $('.prev').hidden=$('.forward').hidden=true
  $('#gallery .count').hidden=true
}
$('.save-photo').onclick=()=>card($('#gallery img').src,birthday.photos[index][1],birthday.signature,$('#gallery .card-feedback'))
$('#card').onclick=()=>card($('.portrait img').src,birthday.photos[0][1],birthday.signature,$('#letter .card-feedback'))
$('.prev').onclick=()=>openPhoto(index-1)
$('.forward').onclick=()=>openPhoto(index+1)
let swipe
gallery.ontouchstart=e=>swipe=e.touches[0].clientX
gallery.ontouchend=e=>{const diff=swipe-e.changedTouches[0].clientX;if(Math.abs(diff)>47)openPhoto(index+Math.sign(diff))}
gallery.onkeydown=e=>{if(e.key==='ArrowLeft')openPhoto(index-1);if(e.key==='ArrowRight')openPhoto(index+1)}
for(const line of birthday.letter)$('.writing').append(el('p','',line))
$('.signature').textContent=birthday.signature
$('.crystal').onclick=$('#letterBtn').onclick=()=>{
  particles($('.crystal'),44,'petal')
  sound.fx('sparkle');letter.showModal();letter.scrollTop=0
}
let voice
if(birthday.voiceNote){
  voice=new Audio(asset(birthday.voiceNote))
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
  const i=scenes.findIndex(id=>$('#'+id).getBoundingClientRect().bottom>innerHeight*.5)
  const name=forced||scenes[i<0?scenes.length-1:i]
  if(name===s.chapter)return
  if(!forced&&name==='finale'&&firstArrival&&s.chapter==='wish'&&!reduced){
    startDive(true);return
  }
  if(listening){releaseMic();phase('lit')}
  if(s.phase==='dragging')cutCake()
  s.chapter=name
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
})
document.addEventListener('pointermove',e=>{
  if(e.pointerType==='mouse'){s.px=e.clientX/innerWidth*2-1;s.py=e.clientY/innerHeight*2-1}
},{passive:true})
let render
try{render=world(s)}catch(e){console.warn('Using low power artwork',e)}
let oldY=scrollY,prev=performance.now(),last=0
window.addEventListener('scroll',paint,{passive:true})
window.addEventListener('resize',paint)
function tick(now){
  requestAnimationFrame(tick)
  if(document.hidden||gallery.open||letter.open){prev=now;return}
  const diff=scrollY-oldY,dt=Math.min(.125,Math.max(0,(now-prev)/1000))
  prev=now;oldY=scrollY
  if(needsScene){selectChapter();needsScene=false}
  s.elapsed+=dt
  const charms=s.chapter==='lock'?1:0
  s.charmScale=reduced?charms:s.charmScale+(charms-s.charmScale)*Math.min(1,dt*5.5)
  if(opening)s.opening+=dt
  if(leaving){
    try{stepDive(dt)}catch{finishDive()}
  }
  s.steps+=diff*.035
  s.walk+=(Math.sign(diff)*clamp(Math.abs(diff)*.18)-s.walk)*Math.min(1,dt*13)
  if(s.chapter==='cake')progressCake(dt)
  if(s.chapter==='cake'&&!cake.classList.contains('live')&&['dragging','cutting'].includes(s.phase)){
    const depth=s.cutTime/.81
    layers.style.setProperty('--press',Math.abs(Math.sin(depth*Math.PI))*29+'%')
    layers.style.setProperty('--angle',depth>1?'20deg':'0deg')
    layers.style.setProperty('--knife-opacity',depth>2?'0':'1')
  }
  if(s.chapter==='finale'){
    if(!drag&&!reduced){
      orbit+=dt*(inertia+(hoverPause?0:.091))
      inertia*=Math.exp(-dt*3.8)
    }
    showOrbit()
  }
  const interval=reduced?110:15.8
  // While the water is fully opaque, let the page's 3D scene rest.
  if(leaving&&!s.overPool&&s.wishTime<arrival-.19)return
  if(diff||now-last>=interval){
    last=now
    if(render){
      try{render(reduced?0:s.elapsed,now)}
      catch{
        $('#scene').hidden=true;render=null
        $$('.live').forEach(x=>x.classList.remove('live'))
      }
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
  cosmos.append(spark)
}

// Form the finale's heart in the same plane as the dimensional jewel.
function constellation(){
  const box=$('#cosmos')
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
