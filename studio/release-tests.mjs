import {readFileSync as read} from 'node:fs'
import {unzipSync,strFromU8} from 'fflate'
import {Script,runInNewContext} from 'node:vm'
import assert from 'node:assert/strict'
import {birthday} from '../dist/content.js'
import {packageSite} from '../dist/gift-zip.js'
import {modelCache} from '../src/resource.js'
import {assets} from '../src/assets.js'
import {favourites} from '../src/orbit.js'

// Hold the first load, interrupt it and release a later retry.
let attempts=0,retry
const request=modelCache(async name=>{
  attempts++
  if(attempts===1)throw Error('interrupted')
  return name
},()=>new Promise(ok=>{retry=ok}))
const first=request('heart')
assert.equal(request('heart'),first)
await new Promise(ok=>setImmediate(ok))
assert.equal(attempts,1)
retry()
assert.equal(await first,'heart')
assert.equal(request('heart'),first)
assert.equal(attempts,2)
let failures=0
const rejected=modelCache(async()=>{failures++;throw Error('unavailable')},async()=>{})
await assert.rejects(rejected('mochi'),/unavailable/)
assert.equal(failures,2)
console.log('Shared model load, recovery and bounded failure passed.')

const file=name=>read('dist/'+name)
const base={...birthday,voiceNote:''}
const slow=async name=>{
  await new Promise(ok=>setTimeout(ok,6))
  return new Response(file(name))
}
const offline=(text)=>{
  const scripts=[...text.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/g)].map(match=>match[1])
  assert.equal(scripts.length,3)
  new Script(scripts[1])
  const context={URL,Blob,atob,document:{
    head:{append(style){assert(!style.textContent.includes('undefined'))}},
    getElementById(){},createElement(){return {}},querySelectorAll(){return []}
  }}
  runInNewContext(scripts[0],context)
  return context.__birthdayFiles
}
assert.equal(assets.filter(n=>n.endsWith('.glb')).length,14) // Studio posy is replaced with procedural flowers.
for(const count of [3,5,10]){
  for(const voice of [false,true]){
    const pictures=Array.from({length:count},(_,i)=>({
      file:new Blob([file('photos/'+String(i+1).padStart(2,'0')+'.webp')]),
      ext:'webp',caption:'Picture '+(i+1),favourite:i%2===1,firstPrint:i===count-1
    }))
    const data={pictures,content:{birthYear:'2000',letter:['A little <star> & a heart ♡','Hello </script>']}}
    if(voice)data.recording={file:new Blob([file('audio/chime.mp3')]),ext:'mp3'}
    const zip=await packageSite(base,data,slow)
    const files=unzipSync(new Uint8Array(await zip.arrayBuffer()))
    const gift=JSON.parse(strFromU8(files['content.js']).split('export const birthday = ')[1])
    assert.equal(gift.photos.length,count)
    assert.equal(gift.printPhoto,count)
    assert.equal(favourites(count,gift.favourites).length,Math.min(5,count))
    assert.equal(Object.keys(files).filter(n=>n.startsWith('photos/')).length,count)
    assert(!files['photos/01.webp']&&!files['editor.js']&&!files['studio.html'])
    assert.equal(!!files['audio/message.mp3'],voice)
    assert.equal(!!gift.voiceNote,voice)
    const page=await packageSite(base,data,slow,true)
    const text=await page.text()
    assert(!text.includes('photos/01.webp'))
    const urls=offline(text)
    assert(Object.getOwnPropertyDescriptor(urls,'models/cake.glb').get)
    assert.equal(!!urls['audio/message.mp3'],voice)
    for(const name of Object.keys(urls)){
      const url=urls[name]
      assert(url.startsWith('blob:'))
      const bytes=Buffer.from(await (await fetch(url)).arrayBuffer())
      assert(bytes.equals(files[name]),name)
      URL.revokeObjectURL(url)
    }
    console.log(count+' pictures, '+(voice?'with':'without')+' recording. ZIP and offline media match.')
  }
}
await assert.rejects(packageSite(base,{pictures:[],content:{}},async()=>new Response('',{status:503})),/Missing/)
await assert.rejects(packageSite(base,{pictures:[],content:{}},async()=>new Response('<html>',{headers:{'content-type':'text/html'}})),/Missing/)
await assert.rejects(packageSite(base,{pictures:[],content:{}},async name=>name==='index.html'?new Response('<html>unavailable</html>'):slow(name)),/Missing story page/)
console.log('Unavailable or substituted assets rejected during export.')
