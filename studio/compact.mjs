// Preserve view indices, strides, targets and every referenced byte. Repeated
// immutable payloads can share a byte offset without a decoder on the phone.
import {readFileSync,writeFileSync,readdirSync} from 'node:fs'
import assert from 'node:assert/strict'

function readGlb(bytes){
  assert.equal(bytes.toString('ascii',0,4),'glTF')
  assert.equal(bytes.readUInt32LE(4),2)
  assert.equal(bytes.readUInt32LE(8),bytes.length)
  const end=20+bytes.readUInt32LE(12)
  const json=JSON.parse(bytes.toString('utf8',20,end))
  assert.equal(json.buffers.length,1)
  assert.equal(bytes.readUInt32LE(end+4),0x004e4942)
  assert.equal(end+8+bytes.readUInt32LE(end),bytes.length)
  const bin=bytes.subarray(end+8)
  const views=json.bufferViews.map(v=>{
    const start=v.byteOffset||0
    assert(v.buffer===0&&start+v.byteLength<=bin.length)
    return bin.subarray(start,start+v.byteLength)
  })
  return {json,views}
}
function compact(bytes){
  const {json,views}=readGlb(bytes)
  const seen=new Map(),chunks=[]
  let length=0
  for(const [i,v] of views.entries()){
    const key=v.toString('base64')
    if(!seen.has(key)){
      seen.set(key,length)
      const padding=(4-v.length%4)%4
      chunks.push(v,Buffer.alloc(padding))
      length+=v.length+padding
    }
    json.bufferViews[i].byteOffset=seen.get(key)
  }
  if(length>=json.buffers[0].byteLength)return bytes
  json.buffers[0].byteLength=length
  const metadata=Buffer.from(JSON.stringify(json,(_,value)=>Object.is(value,-0)?JSON.rawJSON('-0'):value))
  const size=Math.ceil(metadata.length/4)*4
  const header=Buffer.alloc(28+size,32)
  bytes.copy(header,0,0,20)
  header.writeUInt32LE(header.length+length,8)
  header.writeUInt32LE(size,12)
  metadata.copy(header,20)
  header.writeUInt32LE(length,20+size)
  header.writeUInt32LE(0x004e4942,24+size)
  const result=Buffer.concat([header,...chunks])
  const checked=readGlb(result)
  assert.deepEqual(checked.json,json)
  assert(checked.views.every((v,i)=>v.equals(views[i])))
  return result.length<bytes.length?result:bytes
}
let saved=0
for(const file of readdirSync('site/models').filter(f=>f.endsWith('.glb'))){
  const path='site/models/'+file
  const original=readFileSync(path),result=compact(original)
  if(result===original)continue
  assert.equal(compact(result),result)
  writeFileSync(path,result)
  saved+=original.length-result.length
}
console.log('Verified model payloads. Removed '+saved+' duplicate bytes.')
