import {asset} from './resource.js'
import {transmission} from './depth.js'
// Local decoded music and effects. Only a tap starts sound.
let ctx, master, music, theme, seq=0, enabled=false, ducked=false
let finaleVolume=.31
let hushed=false,kindling,passageMix,stopPassage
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
// Only the wish score and the dive pass through the water. Keep a unity
// dry path at the desk, even on devices with no BiquadFilter support.
function waterBus(){
  if(!ctx.createBiquadFilter)return master
  if(passageMix)return passageMix.input
  const input=ctx.createGain(),dry=ctx.createGain(),wet=ctx.createGain()
  const filter=ctx.createBiquadFilter()
  filter.type='lowpass'
  filter.Q.value=-4.5
  wet.gain.value=0
  input.connect(dry);dry.connect(master)
  input.connect(filter);filter.connect(wet);wet.connect(master)
  let last=-1
  passageMix={input,sync(t){
    const {depth,cutoff}=transmission(t)
    if(depth===last)return
    last=depth
    const now=ctx.currentTime
    filter.frequency.setTargetAtTime(Math.min(cutoff,(ctx.sampleRate||44100)*.47),now,.043)
    dry.gain.setTargetAtTime(1-depth,now,.034)
    wet.gain.setTargetAtTime(depth*1.14,now,.048)
  }}
  passageMix.sync(0)
  return input
}
function track(buffer,gain,loop=false,offset=0,water=false){
  const node=ctx.createBufferSource(),volume=ctx.createGain()
  node.buffer=buffer;node.loop=loop;volume.gain.value=gain
  node.connect(volume);volume.connect(water?waterBus():master);node.start(0,offset)
  return {node,level:volume.gain}
}
export async function fx(name,rate=1){
  if(!enabled||ducked)return
  const buffer=await get(name)
  if(enabled&&buffer&&!ducked)track(buffer,['pop','puff'].includes(name)?.4:.55).node.playbackRate.value=rate
}
// Affect the instrumental loop only. Keep the manual mute, microphone
// controls and the visitor's optional recording independent of one another.
export function finaleMix(mode){
  const target={sky:.31,paper:.139,voice:.036,rest:0}[mode]
  if(target===undefined||target===finaleVolume)return
  finaleVolume=target
  if(music?.theme!=='finale')return
  const now=ctx.currentTime
  music.level.cancelScheduledValues?.(now)
  music.level.setTargetAtTime(target,now,mode==='rest'?1.42:mode==='voice'?.12:.32)
  if(mode==='rest')music.level.setValueAtTime?.(0,now+7.6)
}
export async function chapter(name){
  if(name==='snapshot'){if(enabled)get('shutter');name='portrait'}
  if(name!=='cake')quietCake(false)
  if(name!=='finale')finaleVolume=.31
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
  music=track(buf,0,true,0,name==='wish')
  music.theme=name
  const level=name==='finale' ? finaleVolume : name==='wish'&&stopPassage ? .10 : hushed&&name==='cake' ? .087 : .31
  music.level.setTargetAtTime(level,ctx.currentTime,.31)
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
  stopPassage?.()
  if(!enabled||ducked)return
  let cue,done=false
  waterBus()
  const bed=music,started=ctx.currentTime
  bed?.level.setTargetAtTime(.10,started,.31)
  get('dive').then(buffer=>{
    if(done||!buffer||!enabled)return
    const late=ctx.currentTime-started
    if(late>=buffer.duration)return
    cue=track(buffer,.49,false,late,true)
  })
  const stop=()=>{
    if(done)return
    done=true;stopPassage=null
    passageMix?.sync(0)
    if(cue){
      cue.level.setTargetAtTime(0,ctx.currentTime,.045)
      cue.node.stop(ctx.currentTime+.21)
    }
    if(music?.theme==='wish')music.level.setTargetAtTime(.31,ctx.currentTime,.18)
  }
  stop.sync=t=>{if(!done)passageMix?.sync(t)}
  stopPassage=stop
  return stop
}
export function setSound(value){
  enabled=value
  if(enabled){try{context();chapter(theme||'lock');get('unlock')}catch{enabled=false;value=false}}
  else {stopPassage?.();seq++;kindle(-1);if(music){music.node.stop(ctx.currentTime+.18);music=null}}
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
