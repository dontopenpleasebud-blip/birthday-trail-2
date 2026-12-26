// Shared by the project packager and the local editor. All binary data is
// embedded, so a file:// launch does not need module requests or a server.
const mimes={mp4:'video/mp4',glb:'model/gltf-binary',webp:'image/webp',png:'image/png',jpg:'image/jpeg',jpeg:'image/jpeg',avif:'image/avif',woff2:'font/woff2',mp3:'audio/mpeg',m4a:'audio/mp4',ogg:'audio/ogg',webm:'audio/webm',wav:'audio/wav'}
function base64(bytes){
  if(bytes.toBase64)return bytes.toBase64()
  let parts=[]
  for(let j=0;j<bytes.length;j+=24576)
    parts.push(btoa(String.fromCharCode(...bytes.subarray(j,j+24576))))
  return parts.join('')
}
// This function is serialized into the offline HTML. Keep its scope local.
function installMedia(data,css,inflate){
  const links=globalThis.__birthdayFiles=Object.create(null)
  // Defer large models, audio and the fallback movie until the relevant
  // chapter requests them. Keep the balloon base for the three deltas.
  let base
  function resolve(name){
    const [type,encoded,zipped]=data[name]
    let bytes
    if(Uint8Array.fromBase64)bytes=Uint8Array.fromBase64(encoded)
    else{
      const bin=atob(encoded)
      bytes=new Uint8Array(bin.length)
      for(let j=0;j<bin.length;j++)bytes[j]=bin.charCodeAt(j)
    }
    const decoded=zipped?inflate(bytes):bytes
    if(zipped===2){
      if(!base)resolve('models/balloon.glb')
      const count=Math.min(decoded.length,base.length)
      for(let j=1;j<=count;j++)decoded[decoded.length-j]^=base[base.length-j]
    }
    if(name==='models/balloon.glb')base=decoded
    const value=URL.createObjectURL(new Blob([decoded],{type}))
    Object.defineProperty(links,name,{enumerable:true,value})
    delete data[name]
    return value
  }
  for(const name of Object.keys(data)){
    Object.defineProperty(links,name,{enumerable:true,configurable:true,get:()=>resolve(name)})
  }
  document.getElementById('media')?.remove()
  const style=document.createElement('style')
  style.textContent=css.replace(/url\(([^)]+)\)/g,(_,path)=>'url("'+links[path]+'")')
  document.head.append(style)
  document.querySelectorAll('img[data-local]').forEach(el=>{el.src=links[el.dataset.local]})
}
export function portable(files,gift,codec){
  const text=path=>new TextDecoder().decode(files[path])
  const html=text('index.html').replace(/<link [^>]+>/g,'')
     .replace(/<img src="([^"]+)"/g,'<img data-local="$1"')
     .replace(/<script type="module" src="(run|story)\.js(?:\?v=[\w.-]+)?"><\/script>/,'')
  const data={},credits=[]
  for(const [name,bytes] of Object.entries(files)){
    let type=mimes[name.split('.').pop().toLowerCase()]
    if(codec&&name.endsWith('.glb')){
      // Related GLBs share most geometry. Align from the end, after the
      // variable-length JSON headers, and store just the byte differences.
      const key='models/balloon.glb'
      const delta=data[key]&&/^models\/(honey|lilac|mint)\.glb$/.test(name)
      const payload=delta?bytes.map((b,i)=>b^files[key][i+files[key].length-bytes.length]):bytes
      data[name]=[type,base64(codec.pack(payload)),delta?2:1]
    }
    else if(type)data[name]=[type,base64(bytes)]
    else if(name.endsWith('LICENSE.txt'))credits.push(text(name))
  }
  for(const [,name] of text('birthday.css').matchAll(/url\(([^)]+)\)/g)){
    if(!data[name])throw Error('Missing art '+name)
  }
  const source=text('story.js')
  // Vite bundles every module except the editable birthday configuration.
  const script=source.replace(/import\{birthday as ([\w$]+)\}from"\.\/content\.js";/,(_,id)=>
    'const '+id+'='+JSON.stringify(gift).replaceAll('<','\\u003c')+';')
  if(source===script)throw Error('Missing story content import')
  const esc=s=>s.replace(/<\/script/gi,'<\\/script')
  return new Blob([html.split('</body>')[0],'<script id="media">(',
    installMedia.toString(),')(',esc(JSON.stringify(data)),',',esc(JSON.stringify(text('birthday.css'))),codec?','+esc(codec.reader):'',');</script>\n',
    '<script id="story-code">(()=>{"use strict";\n',esc(script),'\n})();</script>\n',
    '<script type="text/plain" id="licenses">',esc(credits.join('\n')),'</script>\n</body></html>'],{type:'text/html;charset=utf-8'})
}
