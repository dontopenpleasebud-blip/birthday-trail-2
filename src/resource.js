// The offline edition maps the same paths to local in-memory URLs.
export const asset=path=>globalThis.__birthdayFiles?.[path]||path

// Share one request for repeated props. After a network interruption allow
// one retry, then leave the existing rendered artwork and controls in place.
export function modelCache(request,wait=()=>new Promise(done=>setTimeout(done,1250))){
  const cache=new Map()
  return name=>{
    if(!cache.has(name)){
      const pending=Promise.resolve().then(()=>request(name)).catch(async()=>{
        await wait()
        return request(name)
      }).catch(error=>{cache.delete(name);throw error})
      cache.set(name,pending)
    }
    return cache.get(name)
  }
}
