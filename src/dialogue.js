// Each pair has its own lines for Mochi and Cocoa. Never read the wish field.
const lines={
  bloom:[['Look, it’s opening!','A flower for you, Bhargavi.'],['I’ll wait here with you.','Let’s follow the petals!']],
  lock:[['I’m Mochi! Just one tiny peek…','Your birth year, birthday girl!'],['Cocoa here. This key is heavy!','Four digits and we’re in!']],
  sad:[['One more try?','Maybe a different year…'],['We can try again.','You’ve got this, Bhargavi!']],
  portrait:[['Happy birthday, Bhargavi!','A whole garden for you!'],['That smile deserves applause!','I think the butterfly likes you.']],
  snapshot:[['Do you like this pose?','How about a little twirl?'],['Look this way, Mochi!','Ready? Say strawberries!']],
  directing:[['Is my bow straight?','A little to the left?'],['One tiny step, Mochi…','Right there! Hold that pose.']],
  developing:[['Let me see!','Wait for me, Cocoa!'],['Look at that smile!','Come see, Mochi!']],
  printed:[['Look who’s in the picture! ♡','I’m keeping this one.'],['That smile is my favourite.','Tap the print for a closer look.']],
  roseCatch:[['A rose petal! I caught it!'],['Keep it safe, Mochi.']],
  moths:[['Over there, Cocoa!'],['Wait for me, little wings!']],
  goldCatch:[['I caught a shooting star!'],['One for each of us!']],
  blush:[['Why are my cheeks so warm?'],['Oh… you saw me blush.']],
  startled:[['Oh! My ears!','That tickled!'],['A little warning next time?','Was that the pink one?']],
  balloons:[['Pick a balloon, make it pop!','There’s a wish tucked inside.'],['Which colour first?','I’ll catch the little stars!']],
  popped:[['L, O, V, E. That’s for you!','Tap a letter to read it again.'],['Four wishes, one little word.','Next stop, birthday cake!']],
  assembling:[['I picked the strawberries!','Wait for the candles…'],['We baked it for you!','I helped with the cream!']],
  lit:[['Close your eyes and wish!','Ready to blow them out?'],['Take a big breath!','I’ll wish right along with you.']],
  blowing:[['May it come true!'],['I think the stars heard you.']],
  ready:[['Swipe down for the first slice!','I’ve got my plate!'],['A slice for me too?','I’m ready for cake!']],
  cutting:[['The first piece is yours!'],['Here come our slices!']],
  served:[['Mmm… delicious!','Happy birthday, Bhargavi!'],['Best cake ever!','Is there cream on my nose?']],
  wish:[['Psst…  • • •  ♡','Just between us…'],['I hear you, Mochi. ♡','Your secret is safe with me.']],
  finale:[['Can we stay like this? ♡','Home is right here.'],['Just a little longer. ♡','My favourite place is in your arms.']]
}
export function topic(s){
  if(s.crossing?.weight>.23&&!s.farewell)return 'bloom'
  if(s.chapter==='lock'&&s.elapsed-(s.sadAt??-99)<2.05)return 'sad'
  if(s.chapter==='snapshot'&&s.camera){
    if(s.camera.step==='ready')return 'printed'
    if(s.camera.step==='printing')return 'developing'
    if(s.camera.prep<2.48)return 'directing'
  }
  if(s.chapter==='balloons'&&s.sky?.reaction!=null&&s.popAt.filter(t=>t!=null).length<4)
    return ['roseCatch','moths','goldCatch','blush'][s.sky.reaction]
  if(s.chapter==='balloons'&&s.elapsed-s.popTime<.83&&s.popAt.filter(t=>t!=null).length<4)return 'startled'
  if(s.chapter==='balloons'&&s.popAt.filter(t=>t!=null).length===4)return 'popped'
  if(s.chapter==='cake')return s.phase==='dragging'?'ready':s.phase
  return s.chapter
}
export function bubblePlacement(x,y,size,bw,bh,w,h,right,paired){
  const pad=8
  // Point at the outer ear even when the two button bounds overlap.
  const ear=x+(right?1:-1)*size*(paired?.153:.04)
  const left=Math.max(pad,Math.min(w-bw-pad,ear-bw*(right?.68:.32)))
  const above=y-size*.44-bh-12
  const below=above<Math.min(61,h*.09)
  const top=Math.max(pad,Math.min(h-bh-pad,below?y+.4*size+10:above))
  return {left,top,below,tail:Math.max(16,Math.min(bw-16,ear-left))}
}
export function dialogue(s,note,buttons){
  const counts={}
  let speaker=-1,until=0,key,animation
  function close(){
    if(speaker<0)return
    speaker=-1;note.textContent='';note.removeAttribute('aria-label');animation?.cancel?.()
  }
  function frame(){
    if(speaker<0)return
    if(s.elapsed>=until||s.goodbye||s.overPool||key!==topic(s)){close();return}
    const r=buttons[speaker].getBoundingClientRect()
    const paired=s.chapter==='wish'||s.chapter==='finale'
    const p=bubblePlacement(r.left+r.width/2,r.top+r.height/2,r.width,note.offsetWidth,note.offsetHeight,innerWidth,innerHeight,speaker===1,paired)
    if(s.chapter==='snapshot'&&!s.crossing){
      // Use the reserved instruction line, keeping the lens and print visible.
      const hint=document.querySelector('#photoHint').getBoundingClientRect()
      p.top=Math.max(6,hint.top+(hint.height-note.offsetHeight)/2)
      p.below=false
    }
    note.style.transform='translate3d('+p.left+'px,'+p.top+'px,0)'
    note.style.setProperty('--tip',p.tail+'px')
    note.classList.toggle('below',p.below)
  }
  function say(i,custom){
    key=topic(s)
    const choices=(lines[key]||lines[s.chapter]||lines.assembling)[i]
    const id=key+i,n=counts[id]||0
    speaker=i;until=s.elapsed+2.85
    if(!custom)counts[id]=n+1
    const m=s.friends
    let remembered
    if(key==='served'&&m?.wiped)remembered=i?'She got it… now I’m blushing.':'You’re sweet enough, Cocoa.'
    else if(key==='served'&&m?.cream&&s.shareTime>2.22)remembered=i?'Where? On my nose?':'Hold still, Cocoa…'
    else if(key==='portrait'&&s.gift)remembered=i?'I picked these for you.':'For me? They’re beautiful!'
    else if(m&&n>0&&n%3===2){
      if(key==='portrait'&&m.petals)remembered=i?'She’s still watching those petals.':'Can we make it bloom again?'
      if(key==='printed'&&m.prints>1)remembered=i?'One more for the scrapbook?':'Did you catch my new pose?'
      if(key==='wish'&&m.cream&&i)remembered='Shh… and don’t tell her about the icing!'
      if(key==='finale'&&m.secret)remembered=i?'Our little note found you. ♡':'We kept it between our paws. ♡'
      if(key==='finale'&&!m.secret)remembered=i?'Three taps each, just between us.':'There’s something between our paws…'
      if(key==='lock'&&m.visits.lock)remembered=i?'A little help with the key?':'I see a garden in there!'
    }
    note.textContent=custom||remembered||choices[n%choices.length].replace('Bhargavi',()=>s.name||'Bhargavi')
    note.dataset.speaker=buttons[i].dataset.art
    note.setAttribute('aria-label',(i?'Cocoa':'Mochi')+' says '+note.textContent)
    animation?.cancel?.()
    frame()
    if(!s.reduced)animation=note.animate([{opacity:0,scale:'.76'},{opacity:1,scale:'1.035',offset:.7},{opacity:1,scale:'1'}],{duration:240,easing:'ease-out'})
  }
  return {frame,say,close}
}
