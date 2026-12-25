import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {recording} from '../src/letter.js'
import {birthday} from '../dist/content.js'
import {assets} from '../dist/assets.js'

// No DOM access (including an audio element) is possible in this branch.
for(const value of [undefined,null,'','   '])assert.equal(recording(value),null)
const html=readFileSync('dist/index.html','utf8')
assert.doesNotMatch(html,/id="voice"|listenStrip|voice note/i)
assert(html.replace(/<[^>]+>/g,'').includes("Of all the little universes I could have found myself in, I'm glad I found the one with you in it."))
assert(birthday.letter.length)
for(const name of ['mochi','cocoa'])assert(assets.includes('stills/'+name+'-sleep.webp'))

const mix=[],events={}
let audio,bar
const reader={prepend(node){bar=node}}
const dialog={open:true,classList:{contains(){return false}},querySelector:()=>reader}
const score={finaleMix:mode=>mix.push(mode)}
const element=()=>({
  append(...children){this.children=children},
  setAttribute(key,val){this[key]=val},
  remove(){if(this===bar)bar=null}
})
globalThis.window={addEventListener(){}}
globalThis.document={
  addEventListener(name,cb){events[name]=cb},
  querySelector:()=>({setAttribute(){},querySelector:()=>({})}),
  createElement(tag){
    if(tag!=='audio')return element()
    return audio={
      paused:true,duration:80,currentTime:0,
      async play(){this.paused=false;this.onplaying()},
      pause(){this.paused=true;this.onpause()}
    }
  }
}
const player=recording('audio/message.mp3',dialog,score)
assert(!bar)
audio.onloadedmetadata()
const [play,seek,time]=bar.children
assert.equal(time.textContent,'0:00 / 1:20')
assert(audio.paused)
await play.onclick()
assert.equal(play['aria-label'],'Pause voice note')
seek.value='23.5';seek.oninput()
assert.equal(audio.currentTime,23.5)
assert.equal(time.textContent,'0:23 / 1:20')
await play.onclick()
assert(audio.paused)
assert.deepEqual(mix,['voice','paper'])
await play.onclick()
document.hidden=true;events.visibilitychange()
assert(audio.paused);assert.equal(mix.at(-1),'paper')
document.hidden=false
await play.onclick()
audio.ended=audio.paused=true;audio.onended()
assert.equal(play['aria-label'],'Play voice note')
await play.onclick()
assert.equal(audio.currentTime,0)
audio.currentTime=11;dialog.open=false;player.reset()
assert(audio.paused);assert.equal(audio.currentTime,0)
audio.onerror();audio.oncanplay();assert(!bar)
recording('audio/missing.mp3',dialog,score)
audio.onerror();assert(!bar)
console.log('Written only, load error, pause, seek, end, visibility and replay passed.')

const gains=[]
window.AudioContext=class {
  state='running'
  currentTime=1
  decodeAudioData(){return {}}
  createBufferSource(){return {connect(){},start(){},stop(){}}}
  createGain(){
    const gain={
      setTargetAtTime(value,t,rate){this.value=value;this.rate=rate},
      setValueAtTime(value,t){this.stopAt=t},
      cancelScheduledValues(){delete this.stopAt}
    }
    gains.push(gain)
    return {gain,connect(){}}
  }
}
globalThis.fetch=async()=>({arrayBuffer(){return new ArrayBuffer(0)}})
const sound=await import('../src/audio.js')
await sound.chapter('finale')
sound.setSound(true)
sound.finaleMix('paper')
await new Promise(resolve=>setImmediate(resolve))
const [master,music]=gains
const paper=music.value
assert(paper>0&&paper<.31)
sound.finaleMix('voice')
assert(music.value>0&&music.value<paper);assert.equal(master.value,1)
sound.finaleMix('paper');assert.equal(music.value,paper)
sound.finaleMix('rest')
assert.equal(music.value,0);assert(music.rate>1);assert(music.stopAt>7)
sound.finaleMix('paper')
assert.equal(music.stopAt,undefined)
assert.equal(music.value,paper)
sound.finaleMix('sky');assert.equal(music.value,.31)
sound.setSound(false)
sound.finaleMix('voice');assert.equal(master.value,0)
console.log('Music ducking, mute, fade to silence, interrupted fade and late decode passed.')
