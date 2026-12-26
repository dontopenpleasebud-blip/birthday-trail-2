import {zipSync,strToU8} from 'fflate'
import {personalise} from './personal.js'
import {portable} from './portable.js'
import {assets} from '../dist/assets.js'

// Build a static website locally. Only packaged, original artwork is fetched.
// No request ever contains personal data or a path supplied by the visitor.
export async function packageSite(base, data, loader=fetch, offline=false){
  const gift=personalise(base,data,false)
  const paths=assets.filter(p=>!(data.pictures.length&&p.startsWith('photos/')))
  if(gift.voiceNote&&!data.recording&&!paths.includes(gift.voiceNote))paths.push(gift.voiceNote)
  const files={}
  let cursor=0
  async function worker(){
    while(cursor<paths.length){
      const name=paths[cursor++]
      const r=await loader(name,{cache:'no-cache'})
      if(!r.ok)throw Error('Missing '+name)
      if(name==='index.html'){
        let html=await r.text()
        const entry=/src="run\.js(?:\?v=[\w.-]+)?"/
        if(!html.includes('id="story"')||!entry.test(html))throw Error('Missing story page')
        // Static exports contain exactly one story entry, with no draft loader.
        html=html.replace(entry,'src="story.js"').replace(/href="story\.js\?v=[\w.-]+"/,'href="story.js"')
        files[name]=strToU8(html)
      }else{
        if(r.headers.get('content-type')?.includes('text/html'))throw Error('Missing '+name)
        files[name]=new Uint8Array(await r.arrayBuffer())
        if(!files[name].length)throw Error('Missing '+name)
      }
    }
  }
  await Promise.all(Array.from({length:4},worker))
  files['content.js']=strToU8('export const birthday = '+JSON.stringify(gift,null,2)+'\n')
  for(let i=0;i<data.pictures.length;i++){
    files['photos/'+gift.photos[i][0]]=new Uint8Array(await data.pictures[i].file.arrayBuffer())
  }
  if(data.recording) files[gift.voiceNote]=new Uint8Array(await data.recording.file.arrayBuffer())
  if(offline)return portable(files,gift)
  return new Blob([zipSync(files,{level:0})],{type:'application/zip'})
}
