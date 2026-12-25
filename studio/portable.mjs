import {readFileSync} from 'node:fs'
import {assets} from '../dist/assets.js'
import {portable} from '../src/portable.js'
import {birthday} from '../dist/content.js'
if(birthday.voiceNote&&!assets.includes(birthday.voiceNote))assets.push(birthday.voiceNote)
const files=Object.fromEntries(assets.map(path=>[path,readFileSync('dist/'+path)]))
// Compress binary models before base64. The local file includes its own
// small synchronous decoder and never needs a network request.
import {build} from 'esbuild'
import {deflateSync} from 'fflate'
const decoder=await build({stdin:{contents:"export {inflateSync} from 'fflate'",resolveDir:process.cwd()},bundle:true,write:false,format:'iife',globalName:'codec',minify:true})
const reader='(()=>{'+decoder.outputFiles[0].text+'return codec.inflateSync})()'
const page=portable(files,birthday,{reader,pack:bytes=>deflateSync(bytes,{level:9})})
process.stdout.write(Buffer.from(await page.arrayBuffer()))
