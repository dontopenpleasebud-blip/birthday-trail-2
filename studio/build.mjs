import {build} from 'esbuild'
import {readdirSync,writeFileSync,readFileSync} from 'node:fs'
const common={loader:{'.glsl':'text'},bundle:true,format:'esm',minify:true}
await build({...common,entryPoints:['src/main.js'],external:['./content.js'],outfile:'dist/story.js'})
const assets=readdirSync('dist',{recursive:true,withFileTypes:true})
 .filter(f=>f.isFile())
 .map(f=>(f.parentPath+'/'+f.name).replaceAll('\\','/').replace(/^dist\//,''))
 .filter(f=>/^(audio|photos|models|stills|fonts)\/|^(index\.html|story\.js|birthday\.css|three-LICENSE\.txt|tide\.mp4|.*\.webp)$/.test(f))
 // Alternate slice and studio posy stay in the source kit. The garden grows flowers at runtime.
 .filter(f=>!['stills/cake-slice.webp','stills/posy.webp','models/posy.glb'].includes(f))
 .sort()
if(!assets.includes('story.js')||!assets.includes('models/lock.glb'))throw Error('Asset manifest incomplete')
writeFileSync('src/assets.js','export const assets='+JSON.stringify(assets,null,2)+'\n')
await build({...common,entryPoints:['src/package.js'],external:['./personal.js'],outfile:'dist/gift-zip.js'})
await build({...common,entryPoints:['src/rehearsal.js'],outfile:'dist/rehearsal.js'})

// Drop trailing shader whitespace from the studio's generated Three.js bundle.
const studio='dist/rehearsal.js'
writeFileSync(studio,readFileSync(studio,'utf8').replace(/[ \t]+$/gm,''))
