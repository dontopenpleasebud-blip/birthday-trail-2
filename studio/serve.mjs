// Local preview for the extracted project. Only dist is public to localhost.
import {createServer} from 'node:http'
import {createReadStream} from 'node:fs'
import {stat,realpath} from 'node:fs/promises'
import {fileURLToPath} from 'node:url'
import {resolve,sep,extname} from 'node:path'
const port=Number(process.env.PORT||3000)
const root=await realpath(fileURLToPath(new URL('../dist/',import.meta.url)))
const media={html:'text/html; charset=utf-8',js:'text/javascript; charset=utf-8',css:'text/css; charset=utf-8',webp:'image/webp',glb:'model/gltf-binary',woff2:'font/woff2',mp3:'audio/mpeg',mp4:'video/mp4',wav:'audio/wav',ogg:'audio/ogg',webm:'audio/webm',m4a:'audio/mp4',zip:'application/zip',txt:'text/plain',jpg:'image/jpeg',jpeg:'image/jpeg',png:'image/png',avif:'image/avif'}
createServer(async(req,res)=>{
  const reject=code=>{res.writeHead(code);res.end()}
  if(!['GET','HEAD'].includes(req.method))return reject(405)
  try{
    let url=decodeURIComponent(new URL(req.url,'http://localhost').pathname)
    if(url.endsWith('/'))url+='index.html'
    const path=await realpath(resolve(root,'.'+url))
    if(!path.startsWith(root+sep))return reject(404)
    const info=await stat(path)
    if(!info.isFile())return reject(404)
    const type=media[extname(path).slice(1).toLowerCase()]||'application/octet-stream'
    const headers={'Content-Type':type,'Cache-Control':'no-cache','Accept-Ranges':'bytes'}
    let start=0,end=info.size-1
    const range=req.headers.range?.match(/^bytes=(\d+)-(\d*)$/)
    if(range){
      start=Number(range[1])
      if(range[2])end=Math.min(end,Number(range[2]))
      if(start>end){res.setHeader('Content-Range','bytes */'+info.size);return reject(416)}
      headers['Content-Range']='bytes '+start+'-'+end+'/'+info.size
    }
    headers['Content-Length']=end+1-start
    res.writeHead(range?206:200,headers)
    if(req.method==='HEAD'||!info.size)return res.end()
    const file=createReadStream(path,{start,end})
    res.on('close',()=>file.destroy())
    file.on('error',()=>res.destroy()).pipe(res)
  }catch{reject(404)}
}).listen(port,'127.0.0.1',()=>console.log('Open http://127.0.0.1:'+port+'/ or visit /personalise.html to edit the gift.'))
