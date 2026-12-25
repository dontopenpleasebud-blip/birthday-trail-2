// The editor exports the same static bytes that Vercel receives. Rebuild
// those bytes on edits and keep the preview server alive.
import {spawn} from 'node:child_process'
import {watch} from 'node:fs'
import {preview} from 'vite'
let building=false,again=false,timer,server
const args=process.argv.slice(2)
const option=key=>args.includes(key)?args[args.indexOf(key)+1]:undefined
async function refresh(){
  if(building){again=true;return}
  building=true
  const status=await new Promise(resolve=>{
    const job=spawn(process.execPath,['node_modules/vite/bin/vite.js','build'],{stdio:'inherit'})
    job.once('exit',resolve)
  })
  if(status===0){
    if(!server){
      const port=Number(option('--port')||process.env.PORT||5173)
      server=await preview({preview:{port,host:option('--host')||'127.0.0.1'}})
      server.printUrls()
    }else console.log('Ready. Refresh the page to see your changes.')
  }else if(!server)process.exit(1)
  building=false
  if(again){again=false;refresh()}
}
await refresh()
for(const path of ['.','src','site']){
  watch(path,{recursive:path!=='.'},(_,file)=>{
    if(path==='.'&&!['birthday.js','vite.config.js'].includes(file))return
    clearTimeout(timer)
    timer=setTimeout(refresh,240)
  })
}
