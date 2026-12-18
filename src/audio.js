import {asset} from './resource.js'
// Local decoded music and effects. Only a tap starts sound.
let ctx, master, music, theme, seq=0, enabled=false, ducked=false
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
function track(buffer,gain,loop=false){
  const node=ctx.createBufferSource(),volume=ctx.createGain()
  node.buffer=buffer;node.loop=loop;volume.gain.value=gain
  node.connect(volume);volume.connect(master);node.start()
  return {node,level:volume.gain}
}
export async function fx(name,rate=1){
  if(!enabled||ducked)return
  const buffer=await get(name)
  if(enabled&&buffer&&!ducked)track(buffer,['pop','puff'].includes(name)?.4:.55).node.playbackRate.value=rate
}
export async function chapter(name){
  if(theme===name&&music)return
  theme=name
  let id=++seq
  if(!enabled)return
  if(name==='balloons')get('pop')
  const buf=await get(name)
  if(!buf||id!==seq||!enabled)return
  if(music){
    music.level.setTargetAtTime(0,ctx.currentTime,.19)
    music.node.stop(ctx.currentTime+1)
  }
  music=track(buf,0,true)
  music.level.setTargetAtTime(.31,ctx.currentTime,.31)
}
export function setSound(value){
  enabled=value
  if(enabled){try{context();chapter(theme||'lock');get('unlock')}catch{enabled=false;value=false}}
  else {seq++;if(music){music.node.stop(ctx.currentTime+.18);music=null}}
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
export function detector(){
  let start,noise=0,above=0,last
  return (data,t)=>{
    start??=t
    const delta=Math.min(t-(last??t),60)
    last=t
    let sum=0
    for(let v of data)sum+=v*v
    let rms=Math.sqrt(sum/data.length)
    if(t-start<410){noise=noise*.86+rms*.14;return false}
    const strong=rms>Math.max(.032,Math.min(noise*2.5,.14))
    above=strong?above+delta:Math.max(0,above-delta*1.5)
    return above>185
  }
}
export function listen({ready,blown,failed}){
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
    const samples=new Float32Array(meter.fftSize),test=detector()
    source=ac.createMediaStreamSource(input)
    source.connect(meter)
    input.getTracks().forEach(track=>track.addEventListener('ended',fail))
    ready()
    function read(time){
      if(!running)return
      meter.getFloatTimeDomainData(samples)
      if(test(samples,time)){stop();blown();return}
      frame=requestAnimationFrame(read)
    }
    frame=requestAnimationFrame(read)
  }
  request().catch(fail)
  return stop
}
