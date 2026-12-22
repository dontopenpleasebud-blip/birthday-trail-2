import {asset} from './resource.js'

const $=selector=>document.querySelector(selector)
const element=(tag,cls,text)=>{
  const node=document.createElement(tag)
  node.className=cls
  if(text)node.textContent=text
  return node
}
const stamp=seconds=>Math.floor(seconds/60)+':'+String(Math.floor(seconds%60)).padStart(2,'0')

// No media element, playback UI or audio request in the written-only edition.
export function recording(path,dialog,score){
  if(typeof path!=='string'||!path.trim())return null
  const source=asset(path.trim())
  if(!source)return null
  const audio=document.createElement('audio')
  audio.preload='metadata'
  let bar,button,seek,counter,failed=false,playing=false
  const reading=()=>dialog.open&&!dialog.classList.contains('openingMail')
  function progress(){
    if(!bar)return
    const length=Number.isFinite(audio.duration)?audio.duration:0
    const t=audio.currentTime||0
    seek.disabled=!length
    seek.max=length||1
    seek.value=t
    counter.textContent=stamp(t)+' / '+stamp(length)
    seek.setAttribute('aria-valuetext',counter.textContent)
  }
  function present(){
    if(!button)return
    button.textContent=playing?'Ⅱ  Pause':'▶  Play'
    button.setAttribute('aria-label',playing?'Pause voice note':'Play voice note')
    progress()
  }
  function pause(){
    if(!audio.paused)audio.pause()
    if(playing&&reading())score.finaleMix('paper')
    playing=false;present()
  }
  function unavailable(){
    failed=true;pause()
    bar?.remove();bar=null;button=null
  }
  function mount(){
    if(failed||bar)return
    bar=element('div','listenStrip')
    button=element('button','')
    button.type='button';button.id='voice'
    seek=element('input','')
    seek.type='range';seek.step=.1;seek.min=0
    seek.setAttribute('aria-label','Voice note position')
    counter=element('span','')
    bar.append(button,seek,counter)
    dialog.querySelector('#reader').prepend(bar)
    seek.oninput=()=>{audio.currentTime=Number(seek.value);progress()}
    button.onclick=async()=>{
      if(!reading())return
      if(playing||!audio.paused){pause();return}
      if(audio.ended)audio.currentTime=0
      try{await audio.play()}catch(err){
        if(err.name==='NotSupportedError')unavailable()
        else pause()
      }
    }
    present()
  }
  audio.onloadedmetadata=mount
  audio.oncanplay=mount
  audio.ontimeupdate=audio.ondurationchange=progress
  audio.onplaying=()=>{
    if(!reading()||document.hidden||failed||audio.paused){pause();return}
    playing=true;score.finaleMix('voice');present()
  }
  audio.onpause=audio.onended=()=>{if(audio.paused||audio.ended)pause()}
  audio.onerror=unavailable
  document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()})
  window.addEventListener('pagehide',pause)
  audio.src=source
  return {reset(){
    pause()
    if(audio.currentTime)audio.currentTime=0
    progress()
  }}
}

export function loveLetter(s,birthday,score,speech){
  const dialog=$('#letter'),reader=$('#reader'),stage=$('#letter .unfold')
  const post=$('#post'),button=$('#letterBtn'),line=$('#lastLine'),notes=$('#skyNotes')
  for(const paragraph of birthday.letter)
    $('.writing').append(element('p','',paragraph))
  $('.signature').textContent=birthday.signature
  let voice
  let timer,active=false,finishedAt=null
  function showPaper(){
    clearTimeout(timer)
    stage.replaceChildren()
    dialog.classList.remove('openingMail')
    reader.inert=false
    reader.scrollTop=0
    if(dialog.open)reader.focus({preventScroll:true})
  }
  function unfold(rect){
    const mail=post.firstElementChild.cloneNode(true)
    const sheet=element('div','paperFlight')
    stage.replaceChildren(mail,sheet)
    const to=mail.getBoundingClientRect()
    if(rect.width&&to.width&&rect.bottom>0&&rect.top<innerHeight){
      mail.style.setProperty('--fromX',rect.left+rect.width/2-to.left-to.width/2+'px')
      mail.style.setProperty('--fromY',rect.top+rect.height/2-to.top-to.height/2+'px')
      mail.style.setProperty('--fromSize',Math.min(.55,rect.width/to.width))
    }
    mail.classList.add('flying')
    // Three cropped views of the same ink line up at their hinges.
    // Only inert artwork is copied. The actual sheet remains scrollable.
    const height=reader.clientHeight
    for(let i=0;i<3;i++){
      const panel=element('div','leaf')
      const ink=reader.querySelector('.paperInk').cloneNode(true)
      ink.style.top=(-i*height/3+(reader.querySelector('.listenStrip')?.offsetHeight||0))+'px'
      panel.append(ink);sheet.append(panel)
    }
    sheet.onanimationend=e=>{if(e.target===sheet)showPaper()}
    timer=setTimeout(showPaper,3280)
  }
  function open(){
    if(!s.albumUnlocked||dialog.open||s.chapter!=='finale')return
    const origin=post.hidden?button.getBoundingClientRect():post.getBoundingClientRect()
    speech.close()
    voice??=recording(birthday.voiceNote,dialog,score)
    active=true
    post.hidden=true
    score.finaleMix('paper')
    score.fx('sparkle')
    s.pulse?.(14)
    dialog.classList.toggle('openingMail',!s.reduced)
    reader.inert=!s.reduced
    dialog.showModal()
    dialog.scrollTop=reader.scrollTop=0
    if(s.reduced)showPaper()
    else unfold(origin)
  }
  function reset(){
    finishedAt=null;s.goodnight=null
    line.hidden=true;notes.hidden=false
    for(const bear of document.querySelectorAll('.bear'))bear.disabled=false
    button.textContent='Open my letter'
    post.hidden=true
  }
  function close(){
    if(!active||dialog.open)return
    const cancelled=dialog.classList.contains('openingMail')
    active=false
    voice?.reset()
    showPaper()
    if(cancelled&&finishedAt===null){
      score.finaleMix('sky')
    }else{
      reset()
      finishedAt=s.elapsed
      s.goodnight=s.reduced?1:0
      score.finaleMix('rest')
      for(const bear of document.querySelectorAll('.bear'))bear.disabled=true
      button.textContent='Read again'
      const r=$('#embrace').getBoundingClientRect()
      if(r.bottom>innerHeight-36||r.top<0)
        $('#embrace').scrollIntoView({block:'center',behavior:s.reduced?'instant':'smooth'})
    }
    button.focus({preventScroll:true})
  }
  stage.onclick=showPaper
  dialog.addEventListener('close',close)
  $('.closeLetter').onclick=()=>{showPaper();dialog.close();close()}
  post.onclick=button.onclick=$('.crystal').onclick=open
  function frame(leaving){
    if(s.chapter!=='finale'){
      if(finishedAt!==null)reset()
      post.hidden=true
      return
    }
    if(finishedAt!==null){
      const t=s.reduced?10:s.elapsed-finishedAt
      s.goodnight=Math.min(1,t/6.55)
      if(t>=6.05&&line.hidden){
        notes.hidden=true;line.hidden=false
        if(document.activeElement===button)line.focus({preventScroll:true})
      }
      return
    }
    const m=s.cast.mochi,c=s.cast.cocoa
    const show=!leaving&&s.albumUnlocked&&!dialog.open&&s.sceneAge>3.85&&
      !(s.crossing?.weight>.05)&&Math.abs(s.walk)<.08
    post.hidden=!show
    if(!show)return
    const size=Math.min(m.width,c.width)
    post.style.width=Math.max(68,size*.63)+'px'
    post.style.left=(m.x+c.x)/2+'px'
    post.style.top=((m.y+c.y)/2+size*.204)+'px'
  }
  return {frame}
}
