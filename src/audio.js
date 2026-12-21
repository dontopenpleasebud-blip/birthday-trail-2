import {asset} from './resource.js'
// Local decoded music and effects. Only a tap starts sound.
let ctx, master, music, theme, seq=0, enabled=false, ducked=false
let hushed=false,kindling
const cache=new Map()
export function context(){
  if(!ctx){
    ctx=new (window.AudioContext||window.webkitAudioContext)()
    master=ctx.createGain(); master.gain.value=0; master.connect(ctx.destination)
  }
  if(ctx.state!=='running')ctx.resume().catch(()=>{})
  return ctx
}
function get(name){
  if(!cache.has(name))cache.set(name,fetch(asset('audio/'+name+'.mp3')).then(r=>r.arrayBuffer()).then(data=>ctx.decodeAudioData(data)).catch(()=>{cache.delete(name);return null}))
  return cache.get(name)
}
function track(buffer,gain,loop=false,offset=0){
  const node=ctx.createBufferSource(),volume=ctx.createGain()
  node.buffer=buffer;node.loop=loop;volume.gain.value=gain
  node.connect(volume);volume.connect(master);node.start(0,offset)
  return {node,level:volume.gain}
}
export async function fx(name,rate=1){
  if(!enabled||ducked)return
  const buffer=await get(name)
  if(enabled&&buffer&&!ducked)track(buffer,['pop','puff'].includes(name)?.4:.55).node.playbackRate.value=rate
}
export async function chapter(name){
  if(name==='snapshot'){if(enabled)get('shutter');name='portrait'}
  if(name!=='cake')quietCake(false)
  if(theme===name&&music)return
  theme=name
  let id=++seq
  if(!enabled)return
  if(name==='balloons')get('pop')
  if(name==='cake'){get('fire');get('thump')}
  if(name==='wish'){get('dive');get('finale')}
  const buf=await get(name)
  if(!buf||id!==seq||!enabled)return
  if(music){
    music.level.setTargetAtTime(0,ctx.currentTime,.19)
    music.node.stop(ctx.currentTime+1)
  }
  music=track(buf,0,true)
  music.theme=name
  music.level.setTargetAtTime(hushed&&name==='cake'?.087:.31,ctx.currentTime,.31)
}
// Dip only the score, leaving the master mute and mic ducking untouched.
export function quietCake(on){
  if(hushed===on)return
  hushed=on
  if(music?.theme==='cake')music.level.setTargetAtTime(on?.087:.31,ctx.currentTime,on?.35:.57)
}
// The fire recording is cued to scene time. Suppress late decodes and
// continue at the correct offset if the visitor scrolls away mid-flight.
export function kindle(offset){
  if(!enabled||ducked||offset<0||offset>=1.69){
    if(kindling?.track){
      kindling.track.level.setTargetAtTime(0,ctx.currentTime,.025)
      kindling.track.node.stop(ctx.currentTime+.13)
    }
    kindling=null
    return
  }
  if(!kindling){
    const cue=kindling={offset}
    get('fire').then(buf=>{
      if(kindling===cue&&enabled&&buf&&cue.offset<buf.duration)
        cue.track=track(buf,.47,false,cue.offset)
    })
  }else kindling.offset=offset
}
export function wickTone(i){
  if(!enabled||ducked||!ctx?.createOscillator)return
  const t=ctx.currentTime,osc=ctx.createOscillator(),env=ctx.createGain()
  osc.frequency.value=[587.33,659.25,880,1046.5][i]
  env.gain.setValueAtTime(0,t)
  env.gain.linearRampToValueAtTime(.042,t+.009)
  env.gain.exponentialRampToValueAtTime(.0001,t+.62)
  osc.connect(env);env.connect(master)
  osc.onended=()=>{osc.disconnect();env.disconnect()}
  osc.start(t);osc.stop(t+.65)
}
// Fade the wish music under a synchronized one-shot. Skip also cancels
// a late decode, so it can never play over the letter.
export function dive(){
  if(!enabled||ducked)return
  let cue,done=false
  const bed=music,started=ctx.currentTime
  bed?.level.setTargetAtTime(.052,started,.31)
  get('dive').then(buffer=>{
    if(done||!buffer||!enabled)return
    const late=ctx.currentTime-started
    if(late>=buffer.duration)return
    cue=track(buffer,.49,false,late)
  })
  return ()=>{
    done=true
    if(cue){
      cue.level.setTargetAtTime(0,ctx.currentTime,.045)
      cue.node.stop(ctx.currentTime+.21)
    }
    if(music===bed)bed?.level.setTargetAtTime(.31,ctx.currentTime,.18)
  }
}
export function setSound(value){
  enabled=value
  if(enabled){try{context();chapter(theme||'lock');get('unlock')}catch{enabled=false;value=false}}
  else {seq++;kindle(-1);if(music){music.node.stop(ctx.currentTime+.18);music=null}}
  duck(ducked)
  const btn=document.querySelector('.audio')
  btn.setAttribute('aria-pressed',value)
  btn.setAttribute('aria-label',value?'Turn sound off':'Turn sound on')
  btn.querySelector('span').textContent=value?'Sound on':'Sound off'
}
export function duck(on){
  ducked=on
  if(master)master.gain.setTargetAtTime(enabled&&!on?1:0,ctx.currentTime,.045)
}
document.addEventListener('visibilitychange',()=>{
  if(!ctx)return
  if(document.hidden)ctx.suspend().catch(()=>{})
  else if(enabled)ctx.resume().catch(()=>{})
})

// Require sustained air energy above the ambient baseline. No recording or network IO.
export function detector(level){
  let start,noise=0,above=0,last
  return (data,t)=>{
    start??=t
    const delta=Math.min(t-(last??t),60)
    last=t
    let sum=0
    for(let v of data)sum+=v*v
    let rms=Math.sqrt(sum/data.length)
    if(t-start<410){
      noise=noise*.86+rms*.14
      level?.(0,true)
      return false
    }
    const floor=Math.min(noise,.064)
    const threshold=Math.max(.032,Math.min(floor*2.5,.14))
    level?.(Math.min(1,Math.max(0,(rms-floor*1.12)/(threshold*1.4-floor))),false)
    const strong=rms>threshold
    above=strong?above+delta:Math.max(0,above-delta*1.5)
    return above>185
  }
}
export function listen({ready,level,blown,failed}){
  let running=true,stream,source,frame,limit
  function stop(){
    if(!running)return
    running=false;clearTimeout(limit);cancelAnimationFrame(frame)
    source?.disconnect()
    stream?.getTracks().forEach(track=>track.stop())
    duck(false)
  }
  function fail(){if(running){stop();failed()}}
  async function request(){
    duck(true)
    limit=setTimeout(fail,18000)
    const ac=context()
    const input=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:false,noiseSuppression:false,autoGainControl:false}})
    if(!running){input.getTracks().forEach(track=>track.stop());return}
    stream=input
    const meter=ac.createAnalyser()
    meter.fftSize=1024
    const samples=new Float32Array(meter.fftSize),test=detector(level)
    source=ac.createMediaStreamSource(input)
    source.connect(meter)
    input.getTracks().forEach(track=>track.addEventListener('ended',fail))
    ready()
    function read(time){
      if(!running)return
      try{meter.getFloatTimeDomainData(samples)}catch{return fail()}
      if(test(samples,time)){stop();blown();return}
      frame=requestAnimationFrame(read)
    }
    frame=requestAnimationFrame(read)
  }
  request().catch(fail)
  return stop
}

// A felt mallet attack followed by a quieter, slightly inharmonic overtone.
// Ten pitches share a pentatonic scale. Each digit position has its own starting note.
const scale=[0,2,4,7,9,12,14,16,19,21]
export function yearPitch(note){
  const semitones=note.erase?[-7,-3,0,4][note.index]:scale[note.tone]
  return 261.6256*2**(semitones/12)
}
const ringing=new Set()
export function yearNotes(changes){
  if(!enabled||ducked||!ctx?.createOscillator)return
  context()
  const when=ctx.currentTime
  for(const tone of ringing)if(tone.at>when){
    tone.osc.stop(when);ringing.delete(tone)
  }
  changes.forEach((note,i)=>{
    const at=when+i*.094,level=note.erase?.037:.076,duration=note.erase?.29:.79
    for(const ratio of [1,2.009]){
      const osc=ctx.createOscillator(),env=ctx.createGain()
      const tone={osc,at}
      osc.type='sine'
      osc.frequency.setValueAtTime(yearPitch(note)*ratio,at)
      env.gain.setValueAtTime(0,at)
      env.gain.linearRampToValueAtTime(level*(ratio===1?1:.214),at+.012)
      env.gain.exponentialRampToValueAtTime(.0001,at+duration/ratio)
      osc.connect(env);env.connect(master)
      osc.onended=()=>{ringing.delete(tone);osc.disconnect();env.disconnect()}
      ringing.add(tone)
      osc.start(at);osc.stop(at+duration+.02)
    }
  })
}
