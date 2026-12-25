import {defineConfig} from 'vite'
import {build as bundle} from 'esbuild'
import {readFileSync,writeFileSync,copyFileSync,readdirSync,mkdirSync,statSync} from 'node:fs'
import {dirname} from 'node:path'
import {birthday} from './birthday.js'

// Keep the original story and editor URLs stable for offline/ZIP exports.
function verify(){
  if(!birthday.name?.trim())throw Error('Enter the recipient name in birthday.js.')
  if(birthday.birthYear!=null&&(!/^\d{4}$/.test(birthday.birthYear)||birthday.birthYear<1900||birthday.birthYear>new Date().getFullYear()))
    throw Error('Use a four-digit birth year or null.')
  if(!Array.isArray(birthday.photos)||birthday.photos.length<1||birthday.photos.length>10)
    throw Error('Keep 1–10 photo rows in birthday.js.')
  function check(dir,file,pattern){
    if(typeof file!=='string'||!pattern.test(file)||/[\\/#?%<>:"|\x00-\x1f]/.test(file)||file.startsWith('.')||
      !readdirSync('site/'+dir).includes(file)||!statSync('site/'+dir+'/'+file).isFile())
      throw Error('Check filename, format and capitalization in birthday.js for site/'+dir+'/'+file)
  }
  for(const [file,caption] of birthday.photos){
    check('photos',file,/\.(webp|png|jpg|jpeg|avif)$/i)
    if(typeof caption!=='string')throw Error('Add a caption in quotes for '+file)
  }
  if(birthday.voiceNote){
    if(!birthday.voiceNote.startsWith('audio/'))throw Error('voiceNote should start with audio/')
    check('audio',birthday.voiceNote.slice(6),/\.(mp3|wav|m4a|ogg|webm)$/i)
  }
}
function html(text){
  const escape=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
  const letters=Array.from(birthday.name)
  const fit=Math.max(6,Math.min(20,150/letters.length))
  return text.replaceAll('Bhargavi',()=>escape(birthday.name)).replace('{{initial}}',()=>escape(letters[0].toUpperCase()))
    .replace('<html lang="en">',letters.length>8?'<html lang="en" class="long-name" style="--fit:'+fit+'vw">':'<html lang="en">')
}
const score=new Set('balloons cake chime cut dive finale fire lock pop portrait puff shutter sparkle thump unlock wish'.split(' ').map(a=>'audio/'+a+'.mp3'))
async function copySite(){
  const photos=new Set(birthday.photos.map(([file])=>'photos/'+file))
  const assets=['story.js']
  for(const entry of readdirSync('site',{recursive:true,withFileTypes:true})){
    if(!entry.isFile())continue
    const path=(entry.parentPath+'/'+entry.name).replaceAll('\\','/').replace(/^site\//,'')
    if(path.split('/').some(p=>p.startsWith('.')))continue
    if(path.startsWith('photos/')&&!photos.has(path))continue
    if(path.startsWith('audio/')&&!score.has(path)&&path!==birthday.voiceNote)continue
    const output='dist/'+path
    mkdirSync(dirname(output),{recursive:true})
    if(path.endsWith('.html'))writeFileSync(output,html(readFileSync('site/'+path,'utf8')))
    else copyFileSync('site/'+path,output)
    if(path.startsWith('audio/')&&!score.has(path))continue
    if(/^(audio|photos|models|stills|fonts)\/|^(index\.html|birthday\.css|.*-LICENSE\.txt|tide\.mp4|.*\.webp)$/.test(path)&&
        !['stills/cake-slice.webp','stills/posy.webp','models/posy.glb'].includes(path))assets.push(path)
  }
  writeFileSync('dist/content.js','export const birthday = '+JSON.stringify(birthday,null,2)+'\n')
  const manifest='export const assets='+JSON.stringify(assets.sort(),null,2)+'\n'
  writeFileSync('dist/assets.js',manifest)
  const common={bundle:true,format:'esm',minify:true,loader:{'.glsl':'text'}}
  await bundle({...common,entryPoints:['src/package.js'],external:['./personal.js'],outfile:'dist/gift-zip.js'})
  await bundle({...common,entryPoints:['src/rehearsal.js'],external:['./content.js'],outfile:'dist/rehearsal.js'})
}
export default defineConfig({
  publicDir:false,
  build:{target:'es2022',outDir:'dist',emptyOutDir:true,modulePreload:false,chunkSizeWarningLimit:1100,
    rollupOptions:{input:'src/main.js',external:['./content.js'],
      output:{format:'es',entryFileNames:'story.js',inlineDynamicImports:true}}},
  plugins:[{name:'birthday-story',apply:'build',buildStart:verify,writeBundle:copySite}],
  preview:{host:'127.0.0.1',port:5173,strictPort:true}
})
